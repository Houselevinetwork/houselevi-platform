# gopremium-server - wiring checklist
- [ ] app.module.ts: import Billing, Subscription, Webhook, Listeners, Legal + payments module
- [ ] PAYMENTS ARCHITECTURE: create src/payments/ with a PaymentProvider interface (initiate, verifyCallback, queryStatus, reconcile). Implement McoopProvider (Co-op Bank till). Keep PesapalProvider behind the SAME interface during transition - zero revenue gap while M-Coop is certified. Retire Pesapal only after M-Coop verified end-to-end in production.
- [ ] M-COOP: get exact API terms from Co-op Bank developer docs / relationship manager (direct API vs aggregator, callback payload format, settlement timing). Do NOT guess payload shapes. Register callback URL: https://<cloud-run-url>/billing/payment-webhook
- [ ] Subscription check: embed plan + expiry claim in JWT on renewal (preferred)
- [ ] Secrets: MCOOP_*, PESAPAL_* (transition), JWT_SECRET, MONGODB_URI, SERVICE_SECRET, SENDGRID_API_KEY