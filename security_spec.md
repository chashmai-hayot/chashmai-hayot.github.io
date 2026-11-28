# Security Specification — PO Chashmai Hayot Firestore Rules

## 1. Data Invariants
1. All Firestore collections default-deny unless explicitly matched.
2. Only verified admins (bootstrapped admin email with `email_verified == true` or `/admins/{uid}` document) may create, edit, or delete `/news/{newsId}`.
3. Public `list` queries on `/news` must strictly filter for `resource.data.published == true` unless the caller is an admin.
4. Feedback submissions in `/feedback/{feedbackId}` contain PII (`email`, `phone`, `name`) and are readable only by the owning `authorUid` or an admin.
5. Users creating `/users/{userId}` can only assign themselves `role: "supporter"` and cannot escalate to `"editor"` or admin.
6. Immutable fields (`id`, `authorUid`, `uid`, `createdAt`) cannot be modified on update; timestamps must equal `request.time`.

## 2. The "Dirty Dozen" Payloads
1. Unauthenticated news creation (`authorUid: "anon"`).
2. Unverified-email admin spoof (`email: "abdulloevhasan965@gmail.com"`, `email_verified: false`).
3. Shadow field injection on news (`isFeaturedHack: true`).
4. Oversized document ID poisoning (`newsId` > 128 chars or containing invalid symbols).
5. Cross-user feedback read (`get /feedback/otherUserDoc` by non-admin).
6. Blanket list query on `/feedback` without `authorUid == request.auth.uid`.
7. Feedback status spoofing on creation (`status: "resolved"` instead of `"new"`).
8. Post-resolution mutation on feedback (`update` when existing `status == "resolved"` by non-admin).
9. Role escalation on user registration (`role: "editor"`).
10. Role escalation on user profile update (`affectedKeys` includes `role`).
11. Timestamp tampering (`createdAt: "2020-01-01"` instead of `request.time`).
12. Unauthorized admin self-registration (`create /admins/{uid}` by non-bootstrapped user).
