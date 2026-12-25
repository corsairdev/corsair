# Invoice Ninja for Corsair

Create and send invoices and quotes, record payments, and track clients, expenses and time in Invoice Ninja.

## Connect

In Invoice Ninja, open Settings, then Account Management, then Integrations, then API Tokens, and create a token. Leave the server address empty for invoicing.co. For your own server, enter the address you open it at, such as https://billing.example.org. Corsair has to be able to reach it over HTTPS.

Install `@corsair-dev/invoiceninja` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { invoiceninja } from '@corsair-dev/invoiceninja';

const corsair = createCorsair({
  plugins: [
    invoiceninja({
      baseUrl: process.env.INVOICENINJA_BASE_URL,
      key: process.env.INVOICENINJA_API_KEY,
    }),
  ],
});

const result = await corsair.invoiceninja.api.invoices.list({"client_status": ["overdue"], "per_page": 20});
```

## Good to know

Made for Invoice Ninja 5.14. The hosted service only answers API calls on a paid plan. A token acts as the user who made it, with the permissions of that user. New invoices, quotes and credit notes are drafts: markSent makes them count, and email sends them. Operations on several records say in notFound and unchanged which ones they could not change. Times are Unix times in seconds, and dates look like 2026-12-31. Invoice Ninja does not sign its webhooks, so this plugin has no triggers, but it can set up webhooks to an address of yours.

[Invoice Ninja API reference](https://api-docs.invoicing.co/)
