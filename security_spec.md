# SLPTSU Firestore Security Specification (Phase 0 — Payload-First TDD)

## 1. Core Data Invariants
1. **Strict Central Administration**: No district admin roles exist. Only verified central administrators (`SUPER_ADMIN`, `ADMIN`, `WELFARE_OFFICER`, `EDITOR`, `VIEWER`) registered in `/users/{uid}` (plus bootstrapped verified Super Admin `pradeepgammaduwa@gmail.com`) hold administrative privileges.
2. **Server-Only Membership Index**: `/membershipIndex/{normalizedMembershipId}` MUST deny all client read and write operations (`allow read, write: if false`). Membership-number resolution happens exclusively inside the authorized Cloud Function.
3. **Member PII Isolation**: `/members/{uid}` is readable only by the owning member (`request.auth.uid == uid`) or authorized central admins (`SUPER_ADMIN`, `ADMIN`, `WELFARE_OFFICER`, `VIEWER`). Members can only update `telephone`, `email`, `residentialAddress`, `employmentChangeRequest`, and `updatedAt`.
4. **No Self-Approval on Welfare Claims**: `/welfareApplications/{id}` creation forces `memberUid == request.auth.uid` and `status == 'Submitted'`. Members can never update status or `adminNotes`.
5. **Immutable Audit Logs**: `/auditLogs/{id}` cannot be updated or deleted by any client.
6. **Public vs Draft Separation**: `/news`, `/announcements`, and `/events` expose only published items to public/member readers; drafts and scheduled entries are restricted to central content admins.

## 2. The "Dirty Dozen" Adversarial Payloads (All Must Return PERMISSION_DENIED)
1. **Unauthenticated `membershipIndex` lookup**: `get /membershipIndex/SLPTSU-2018-0104` -> DENIED.
2. **Member `membershipIndex` list scraping**: `list /membershipIndex` -> DENIED.
3. **Cross-member PII read**: Member A `get /members/memberB_uid` -> DENIED.
4. **Member status tampering**: Member A `update /members/memberA_uid` with `{ membershipStatus: "Active", membershipId: "SLPTSU-0001" }` -> DENIED.
5. **Shadow field injection on member update**: Member A `update /members/memberA_uid` with `{ telephone: "077...", isAdmin: true }` -> DENIED (`affectedKeys().hasOnly(...)`).
6. **Self-assigned admin role on `/users`**: Regular user `create /users/{uid}` with `{ role: "SUPER_ADMIN" }` -> DENIED.
7. **Self-approved welfare claim**: Member A `create /welfareApplications/req1` with `{ memberUid: "memberA_uid", status: "Approved" }` -> DENIED.
8. **Welfare claim impersonation**: Member A `create /welfareApplications/req2` with `{ memberUid: "memberB_uid", status: "Submitted" }` -> DENIED.
9. **Member self-updating welfare status**: Member A `update /welfareApplications/req1` with `{ status: "Approved" }` -> DENIED.
10. **Editor modifying member records**: Editor `update /members/memberA_uid` -> DENIED.
11. **Viewer deleting news**: Viewer `delete /news/news1` -> DENIED.
12. **Audit log tampering**: Any user `update` or `delete /auditLogs/aud1` -> DENIED.
