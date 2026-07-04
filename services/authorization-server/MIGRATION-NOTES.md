# authorization-server - wiring checklist
- [ ] app.module.ts: import AuthModule, UserModule, RoleModule, UsersModule
- [ ] Decide: modules/users vs user-and-monetization/user overlap - merge or drop one
- [ ] Email: SendGrid (domain-auth houselevi.com via Cloudflare CNAMEs); From: noreply.messaging@houselevi.com, Reply-To: support@houselevi.com
- [ ] SMS OTP: Twilio (prefer Twilio Verify - handles code lifecycle). Secrets: TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_VERIFY_SID or TWILIO_FROM
- [ ] CORS: houselevi.com, www.houselevi.com, authorize.houselevi.com, gopremium.houselevi.com, admin.houselevi.com, oldmoney.houselevi.com, lifestyle.houselevi.com (+ localhost dev). NOTE: store.houselevi.com REMOVED.
- [ ] JWT_SECRET in Secret Manager - IDENTICAL across ALL services (oldmoney + lifestyle apps authenticate here too = single sign-on)
- [ ] Cloud Run: deploy FIRST; set min-instances=1 once real users arrive