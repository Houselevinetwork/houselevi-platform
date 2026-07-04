# content-delivery-server - wiring checklist
- [ ] app.module.ts: import Content (FREE routes), Cloudflare, Home - NO uploads module (moved to upload-server)
- [ ] DELETE content-premium.controller.ts + playback.controller.ts (premium server owns them)
- [ ] CORS: houselevi.com, www.houselevi.com, admin.houselevi.com
- [ ] Ad slots attach here later (free tier /watch) - leave hook points in play responses