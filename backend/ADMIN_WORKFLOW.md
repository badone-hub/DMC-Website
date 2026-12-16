# DMC member administration

The first administrator account is created at API startup when `ADMIN_EMAIL` and `ADMIN_PASSWORD` are both configured. Use a unique password of at least 16 characters. Do not publish the values.

After signing in as administrator, use the returned bearer token:

- List pending registrations: `GET /api/admin/users?status_filter=pending`
- Approve a member: `POST /api/admin/users/{id}/approve`
- Reject a member: `POST /api/admin/users/{id}/reject`

The `account_type` selected by the applicant is retained:
- `dmc_member` — general DMC member access.
- `ia_bi_user` — request for IA & BI Churn simulation access.

Only approved members can sign in. The IA & BI Churn protected routes must also use the supplied `require_ia_bi_user` dependency to enforce the second account type.
