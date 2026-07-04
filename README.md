# House Levi+ Platform (Cloud Run monorepo)

services/
  authorization-server            (local 4000)  auth, users, roles, SSO for houselevi + oldmoney + lifestyle
  gopremium-server                (local 4100)  billing, subscriptions, M-Coop till (Pesapal during transition), legal
  content-delivery-server         (local 4200)  free content, home  -> houselevi.com/watch
  premium-content-delivery-server (local 4300)  premium catalogue + playback -> houselevi.com/all-access
  hltv-server                     (local 4400)  linear tv -> houselevi.com/live
  ads-server                      (local 4500)  ad decisioning + tracking (new)
  upload-server                   (local 4600)  uploads + Stream webhook (dedicated)
packages/
  shared                          guards, decorators, strategies, config, filters, templates

Messaging: SendGrid (noreply.messaging@houselevi.com, reply-to support@houselevi.com) + Twilio SMS OTP
Database:  MongoDB Atlas (allowlist 0.0.0.0/0 - TLS + SCRAM enforced)
Storage:   Cloudflare R2 + Stream
Deploy order: authorization -> gopremium -> upload -> content -> premium -> hltv -> ads
Cloud Run injects PORT=8080; local ports are dev-only.