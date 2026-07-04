# ads-server - build checklist (new service)
- [ ] Modules: campaigns (CRUD, flight dates, impression goals), decision (GET /ads/decision?slot=preroll&content=...), tracking (POST /ads/track: impression, q1, q2, q3, complete, click), advertisers (footer "Advertise with us" inquiry intake)
- [ ] Mongo collections: campaigns, creatives, impressions, advertiser_inquiries
- [ ] Creatives in Cloudflare R2, served via CDN; frequency capping per user/device
- [ ] Later: Google Ad Manager account + IMA SDK on player + ads.txt at houselevi.com root
- [ ] CORS: houselevi.com (player), admin.houselevi.com (campaign management)