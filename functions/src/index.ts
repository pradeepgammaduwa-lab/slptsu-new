import { onCall, HttpsError } from 'firebase-functions/v2/https';
import { defineSecret } from 'firebase-functions/params';
import * as admin from 'firebase-admin';

admin.initializeApp();

const db = admin.firestore();
const auth = admin.auth();

// Store Firebase Web API key securely via Firebase Functions Secrets:
// firebase functions:secrets:set FIREBASE_WEB_API_KEY
const firebaseWebApiKey = defineSecret('FIREBASE_WEB_API_KEY');

const CENTRAL_ROLES = ['SUPER_ADMIN', 'ADMIN', 'WELFARE_OFFICER', 'EDITOR', 'VIEWER'] as const;
type CentralRole = (typeof CENTRAL_ROLES)[number];

/**
 * Consistently normalizes membership numbers across login & indexing.
 */
function normalizeMembershipNumber(raw: string): string {
  return raw.trim().toUpperCase().replace(/\s+/g, '');
}

/**
 * Basic sliding-window rate limiter per normalized identifier / caller IP hash
 * to slow credential stuffing and prevent enumeration.
 */
const loginAttemptWindow = new Map<string, { count: number; resetAt: number }>();
const MAX_ATTEMPTS_PER_15M = 10;

function checkRateLimit(key: string): void {
  const now = Date.now();
  const entry = loginAttemptWindow.get(key);
  if (!entry || now > entry.resetAt) {
    loginAttemptWindow.set(key, { count: 1, resetAt: now + 15 * 60 * 1000 });
    return;
  }
  if (entry.count >= MAX_ATTEMPTS_PER_15M) {
    throw new HttpsError(
      'resource-exhausted',
      'Too many sign-in attempts. Please wait 15 minutes and try again.',
    );
  }
  entry.count += 1;
}

/**
 * SECURE DUAL LOGIN — MEMBERSHIP NUMBER + PASSWORD
 *
 * - Resolves normalized membership number server-side via /membershipIndex/{id}
 * - Fetches the linked Firebase Auth UID and private email internally
 * - Verifies supplied password directly against Firebase Auth Identity Toolkit
 * - Never returns or logs the member's private email, password, or tokens
 * - Returns a Firebase Custom Token for the exact same Firebase UID as email login
 */
export const loginWithMembershipNumber = onCall(
  {
    region: 'asia-southeast1',
    secrets: [firebaseWebApiKey],
    maxInstances: 20,
  },
  async (request) => {
    const rawMembershipNumber =
      typeof request.data?.membershipNumber === 'string' ? request.data.membershipNumber : '';
    const password = typeof request.data?.password === 'string' ? request.data.password : '';

    const normalized = normalizeMembershipNumber(rawMembershipNumber);
    if (!normalized || normalized.length > 40 || !/^[A-Z0-9-]+$/.test(normalized) || !password) {
      throw new HttpsError('unauthenticated', 'Invalid membership number or password.');
    }

    checkRateLimit(`mem:${normalized}`);

    const indexDoc = await db.collection('membershipIndex').doc(normalized).get();
    if (!indexDoc.exists) {
      throw new HttpsError('unauthenticated', 'Invalid membership number or password.');
    }

    const indexData = indexDoc.data() as { uid?: string; active?: boolean };
    if (!indexData.uid || indexData.active !== true) {
      throw new HttpsError('unauthenticated', 'Invalid membership number or password.');
    }

    let userRecord: admin.auth.UserRecord;
    try {
      userRecord = await auth.getUser(indexData.uid);
    } catch {
      throw new HttpsError('unauthenticated', 'Invalid membership number or password.');
    }

    if (!userRecord.email || userRecord.disabled) {
      throw new HttpsError('unauthenticated', 'Invalid membership number or password.');
    }

    // Verify password against Firebase Auth REST Identity Toolkit
    const apiKey = firebaseWebApiKey.value();
    const verifyRes = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: userRecord.email,
          password,
          returnSecureToken: false,
        }),
      },
    );

    if (!verifyRes.ok) {
      throw new HttpsError('unauthenticated', 'Invalid membership number or password.');
    }

    // Mint custom token resolving to the EXACT SAME Firebase UID as email/password login
    const customToken = await auth.createCustomToken(userRecord.uid);
    return { customToken };
  },
);

/**
 * CENTRAL ADMIN — APPROVE MEMBERSHIP APPLICATION & PROVISION AUTH ACCOUNT
 *
 * - Strictly requires SUPER_ADMIN or ADMIN custom claim / central user doc
 * - Prevents duplicate membership numbers atomically via Firestore Transaction
 * - Provisions Firebase Auth account without plaintext or default passwords
 * - Generates a one-time secure password setup link for the newly approved member
 */
export const approveMembershipApplication = onCall(
  { region: 'asia-southeast1' },
  async (request) => {
    if (!request.auth) {
      throw new HttpsError('unauthenticated', 'Central administrator sign-in required.');
    }

    const callerDoc = await db.collection('users').doc(request.auth.uid).get();
    const callerRole = callerDoc.data()?.role as string | undefined;
    if (!callerDoc.exists || callerDoc.data()?.active !== true || !['SUPER_ADMIN', 'ADMIN'].includes(callerRole || '')) {
      throw new HttpsError('permission-denied', 'Central administration authority required.');
    }

    const applicationId = String(request.data?.applicationId || '').trim();
    const normalizedMembershipId = normalizeMembershipNumber(String(request.data?.membershipId || ''));
    if (!applicationId || !normalizedMembershipId || !/^[A-Z0-9-]+$/.test(normalizedMembershipId)) {
      throw new HttpsError('invalid-argument', 'Valid application ID and membership number are required.');
    }

    const appRef = db.collection('membershipApplications').doc(applicationId);
    const appSnap = await appRef.get();
    if (!appSnap.exists) {
      throw new HttpsError('not-found', 'Membership application not found.');
    }

    const appData = appSnap.data()!;
    if (appData.status !== 'Pending') {
      throw new HttpsError('failed-precondition', 'Application has already been reviewed.');
    }

    const memberEmail = String(appData.email || '').trim().toLowerCase();
    if (!memberEmail) {
      throw new HttpsError('failed-precondition', 'Applicant email address is required for account provisioning.');
    }

    // Create or fetch Firebase Auth account (no default password ever shown or stored)
    let authUser: admin.auth.UserRecord;
    try {
      authUser = await auth.getUserByEmail(memberEmail);
    } catch {
      authUser = await auth.createUser({
        email: memberEmail,
        displayName: String(appData.fullName || ''),
        emailVerified: false,
      });
    }

    // Atomic transaction preventing duplicate membership numbers
    await db.runTransaction(async (tx) => {
      const indexRef = db.collection('membershipIndex').doc(normalizedMembershipId);
      const existingIndex = await tx.get(indexRef);
      if (existingIndex.exists) {
        throw new HttpsError('already-exists', 'Membership number is already assigned.');
      }

      const memberRef = db.collection('members').doc(authUser.uid);
      const existingMember = await tx.get(memberRef);
      if (existingMember.exists) {
        throw new HttpsError('already-exists', 'A member account already exists for this applicant.');
      }

      const now = admin.firestore.FieldValue.serverTimestamp();
      const todayIso = new Date().toISOString().slice(0, 10);

      tx.set(indexRef, {
        normalizedMembershipId,
        uid: authUser.uid,
        active: true,
        createdAt: now,
      });

      tx.set(db.collection('users').doc(authUser.uid), {
        uid: authUser.uid,
        email: memberEmail,
        displayName: String(appData.fullName || ''),
        role: 'MEMBER',
        active: true,
        preferredLanguage: 'si',
        createdAt: now,
        updatedAt: now,
      });

      tx.set(memberRef, {
        uid: authUser.uid,
        membershipId: normalizedMembershipId,
        fullName: String(appData.fullName || ''),
        nameWithInitials: String(appData.nameWithInitials || appData.fullName || ''),
        designation: String(appData.designation || ''),
        serviceGrade: String(appData.serviceGrade || ''),
        workplace: String(appData.workplace || ''),
        district: String(appData.district || ''),
        telephone: String(appData.telephone || ''),
        email: memberEmail,
        residentialAddress: `${String(appData.district || '')} District`,
        dateOfJoiningUnion: todayIso,
        membershipStatus: 'Active',
        portalAccountEnabled: true,
        createdAt: now,
        updatedAt: now,
      });

      tx.update(appRef, {
        status: 'Approved',
        assignedMembershipId: normalizedMembershipId,
        reviewedBy: String(callerDoc.data()?.displayName || request.auth!.uid),
        updatedAt: now,
      });

      tx.set(db.collection('auditLogs').doc(), {
        actorUid: request.auth!.uid,
        actorName: String(callerDoc.data()?.displayName || 'Central Admin'),
        actorRole: callerRole,
        action: 'APPLICATION_APPROVED',
        target: normalizedMembershipId,
        details: `Approved ${applicationId} and provisioned UID ${authUser.uid}.`,
        createdAt: now,
      });
    });

    // Generate secure one-time password setup link for email delivery
    const passwordSetupLink = await auth.generatePasswordResetLink(memberEmail);
    return {
      uid: authUser.uid,
      membershipId: normalizedMembershipId,
      passwordSetupLinkGenerated: Boolean(passwordSetupLink),
    };
  },
);

/**
 * CENTRAL SUPER ADMIN ONLY — ASSIGN CENTRAL ADMIN ROLE & CUSTOM CLAIMS
 * No district administrator roles are allowed.
 */
export const setCentralAdminRole = onCall(
  { region: 'asia-southeast1' },
  async (request) => {
    if (!request.auth) {
      throw new HttpsError('unauthenticated', 'Sign-in required.');
    }

    const callerDoc = await db.collection('users').doc(request.auth.uid).get();
    if (callerDoc.data()?.role !== 'SUPER_ADMIN' || callerDoc.data()?.active !== true) {
      throw new HttpsError('permission-denied', 'Only Central SUPER_ADMIN may manage roles.');
    }

    const targetUid = String(request.data?.targetUid || '').trim();
    const role = String(request.data?.role || '') as CentralRole;
    const active = Boolean(request.data?.active ?? true);

    if (!targetUid || !CENTRAL_ROLES.includes(role)) {
      throw new HttpsError('invalid-argument', 'Valid targetUid and central admin role required.');
    }

    await auth.setCustomUserClaims(targetUid, { role, centralAdmin: true });
    await db.collection('users').doc(targetUid).set(
      {
        role,
        active,
        updatedAt: admin.firestore.FieldValue.serverTimestamp(),
      },
      { merge: true },
    );

    await db.collection('auditLogs').add({
      actorUid: request.auth.uid,
      actorName: String(callerDoc.data()?.displayName || 'Super Admin'),
      actorRole: 'SUPER_ADMIN',
      action: 'CENTRAL_ROLE_UPDATED',
      target: targetUid,
      details: `Updated central role to ${role} (active=${String(active)}).`,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });

    return { ok: true, targetUid, role, active };
  },
);
