# premium-content-delivery-server - wiring checklist
- [ ] app.module.ts: import ONLY ContentPremiumController, PlaybackController + their services, Cloudflare
- [ ] DELETE free/admin/upload controllers copied alongside (content module copied whole - prune)
- [ ] Enforce subscription guard on /api/content/premium and /api/content/:id/play
- [ ] Signed playback URLs short-lived; frontend: houselevi.com/all-access
- [ ] CORS: houselevi.com, admin.houselevi.com