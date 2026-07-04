# upload-server - wiring checklist (NEW dedicated service)
- [ ] app.module.ts: import UploadsModule + Cloudflare
- [ ] Cloudflare Stream webhook now points HERE: https://<cloud-run-url>/api/uploads/webhook/stream
- [ ] AUDIT /api/uploads/image and /api/uploads/media: Cloud Run rejects bodies > 32MB - convert to presigned direct-to-R2 where possible
- [ ] Multipart flow (init/part-url/complete) is already presigned direct to R2 - OK
- [ ] Set Cloud Run request timeout explicitly (up to 3600s) - do NOT rely on Node server timeout
- [ ] Admin-only guards on all upload routes; CORS: admin.houselevi.com (+ houselevi.com only if user-facing uploads exist)
- [ ] Higher memory allocation than other services (1Gi) if any server-side file processing remains