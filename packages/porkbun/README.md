# Porkbun for Corsair

Manage Porkbun domains, DNS, hosting, mail, marketplace listings, Cloudflare connections, agent registrations and signed events.

Create an API key pair in Account → API Access. Enter the matching secret key and enable API access on each domain. Connect lists your domains. Sandbox keys beginning with pk1_sb_ use the same host. Verify email and phone before purchasing. Registration costs at most $100 per order and needs prepaid credit unless paying separately by card or USDC. PAYMENT_REQUIRED means nothing has been charged. Review the checkout URL or payment terms and complete payment outside the plugin. Use the start parameter to move through results. Use cautious permissions with an approval database to request approval for DNS changes and purchases. Store a separate webhook signing secret as webhook_signature. The receiver checks the timestamp and HMAC-SHA256 signature. Deduplicate events by ID. Supply a unique idempotencyKey for each purchase. Reuse it with the identical body for a retry within 24 hours.

Install with `pnpm add corsair @corsair-dev/porkbun zod`.

```ts
import { createCorsair } from 'corsair/core';
import { porkbun } from '@corsair-dev/porkbun';

const client = createCorsair({
  plugins: [porkbun({ key: process.env.PORKBUN_API_KEY, secretApiKey: process.env.PORKBUN_SECRET_API_KEY })],
});
const result = await client.porkbun.api.domain.list({});
```

Store credentials on the account for multi-tenant use. The factory options apply only to the implicit default account.

[API reference](https://porkbun.com/api/json/v3/spec)
