import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';
import {
  getFirestore,
  initializeFirestore,
  Firestore,
  doc,
  getDocFromServer,
} from 'firebase/firestore';
import { getStorage, FirebaseStorage } from 'firebase/storage';
import { getFunctions, Functions } from 'firebase/functions';
import firebaseConfigJson from '../firebase-applet-config.json';

export interface FirebaseAppletConfig {
  projectId: string;
  appId: string;
  apiKey: string;
  authDomain: string;
  firestoreDatabaseId?: string;
  storageBucket?: string;
  messagingSenderId?: string;
  measurementId?: string;
}

export const firebaseConfig: FirebaseAppletConfig = {
  projectId: firebaseConfigJson.projectId,
  appId: firebaseConfigJson.appId,
  apiKey: firebaseConfigJson.apiKey,
  authDomain: firebaseConfigJson.authDomain,
  firestoreDatabaseId: firebaseConfigJson.firestoreDatabaseId,
  storageBucket: firebaseConfigJson.storageBucket,
  messagingSenderId: firebaseConfigJson.messagingSenderId,
  measurementId: firebaseConfigJson.measurementId,
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
    firebaseConfig.projectId &&
    firebaseConfig.appId &&
    firebaseConfig.authDomain
);

export const firebaseRegion =
  import.meta.env.VITE_FIREBASE_FUNCTIONS_REGION || 'asia-southeast1';

export let app: FirebaseApp | null = null;
export let auth: Auth | null = null;
export let db: Firestore | null = null;
export let storage: FirebaseStorage | null = null;
export let functions: Functions | null = null;
export let firebaseInitError: string | null = null;

if (isFirebaseConfigured) {
  try {
    app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
    auth = getAuth(app);
    // CRITICAL: Use provisioned named Firestore databaseId when present.
    // Force HTTPS long-polling so browsers behind proxies, strict tracking protection,
    // or embedded preview iframes do not hang on WebChannel and report "the client is offline".
    const dbSettings = {
      experimentalForceLongPolling: true,
      useFetchStreams: false,
    };
    try {
      db = firebaseConfig.firestoreDatabaseId
        ? initializeFirestore(app, dbSettings, firebaseConfig.firestoreDatabaseId)
        : initializeFirestore(app, dbSettings);
    } catch {
      db = firebaseConfig.firestoreDatabaseId
        ? getFirestore(app, firebaseConfig.firestoreDatabaseId)
        : getFirestore(app);
    }
    storage = getStorage(app);
    functions = getFunctions(app, firebaseRegion);
  } catch (err) {
    firebaseInitError =
      err instanceof Error
        ? err.message
        : 'Firebase services could not initialize in this browser environment.';
    console.error('Firebase initialization compatibility error:', err);
  }
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId: string | undefined;
    email: string | null | undefined;
    emailVerified: boolean | undefined;
    isAnonymous: boolean | undefined;
    tenantId: string | null | undefined;
    providerInfo: {
      providerId: string;
      displayName: string | null;
      email: string | null;
      photoUrl: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth?.currentUser?.uid,
      email: auth?.currentUser?.email,
      emailVerified: auth?.currentUser?.emailVerified,
      isAnonymous: auth?.currentUser?.isAnonymous,
      tenantId: auth?.currentUser?.tenantId,
      providerInfo:
        auth?.currentUser?.providerData.map((provider) => ({
          providerId: provider.providerId,
          displayName: provider.displayName,
          email: provider.email,
          photoUrl: provider.photoURL,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

let connectionCheckPromise: Promise<boolean> | null = null;

async function probeFirestoreOnce(): Promise<'ok' | 'offline'> {
  if (!db) return 'offline';
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    return 'ok';
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      return 'offline';
    }
    // Permission-denied or not-found still confirms live Firestore connectivity
    return 'ok';
  }
}

export async function testFirestoreConnection(): Promise<boolean> {
  if (!db) return false;
  if (connectionCheckPromise) return connectionCheckPromise;

  connectionCheckPromise = (async () => {
    // Do not misreport a Firebase configuration error when the device itself has no network
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      return false;
    }

    const first = await probeFirestoreOnce();
    if (first === 'ok') return true;

    // Retry once after a brief backoff for transient initial browser/iframe handshake delays
    await new Promise((resolve) => setTimeout(resolve, 1200));
    const retry = await probeFirestoreOnce();
    if (retry === 'ok') return true;

    console.error('Please check your Firebase configuration.');
    return false;
  })().finally(() => {
    connectionCheckPromise = null;
  });

  return connectionCheckPromise;
}

void testFirestoreConnection();
