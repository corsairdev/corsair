# Tidio for Corsair

Read chats, look after contacts and tickets, write help center articles, tune the Lyro AI agent and pull support reports from Tidio.

## Connect

In Tidio, open **Settings > Developer > OpenAPI** and choose **Generate API Key**. You need the client ID and the client secret.

Install `@corsair-dev/tidio` and `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { tidio } from '@corsair-dev/tidio';

const app = createCorsair({
  plugins: [
    tidio({
      clientId: process.env.TIDIO_CLIENT_ID,
      key: process.env.TIDIO_CLIENT_SECRET,
    }),
  ],
});
const { tickets } = await app.tidio.api.tickets.list({});
```

In Tidio, open **Settings > Developer > OpenAPI** as the owner or an admin and choose **Generate API Key**. Copy both parts: the client ID starts with `ci_` and the secret with `cs_`. All plans include this API. The free plan allows 2,000 requests in 30 days.

Two APIs share these keys. Live records such as contacts, tickets, help center articles and Lyro settings work right away. The `analytics` operations read daily reports. They need a paid plan and the **Analytics data access** switch on the same settings page. Their data is a day old and starts the day after you turn it on.

Tidio's API cannot answer a live chat as an operator. `contacts.sendMessage` posts a message in the name of the visitor. To answer a customer, use `tickets.reply`. Use `tickets.addNote` for a note only your team sees.

`articles.create`, `articles.addTranslation` and `articles.saveDraft` keep articles as drafts. `articles.updateTranslation` publishes them. Changes to Lyro take effect with visitors at once.

Lists of live records return `meta.cursor`. Pass it back as `cursor`; null means there are no more pages. Analytics lists take `offset` and `limit` instead, with `order` so rows keep their place. Analytics filters take an operator and a value, such as `created_at: ["gte.2026-12-01", "lt.2026-12-08"]` or `status: "eq.open"`. Long analytics IDs come back as text so they stay exact.

Corsair checks 12 signed events. Add the webhook in Tidio under **Settings > Developer > Webhooks** and store its secret as `webhook_signature`. Tidio sends no events for changes made through the API. It can send one twice, so skip a `deliveryId` you have handled.

In your own code, no call needs approval by default. With `permissions: { mode: 'cautious' }` on the plugin, a destructive call throws `PermissionRequiredError` until someone approves it. The mode `strict` does that for every write and refuses destructive calls. To make a call wait for the answer instead, set `mode: 'synchronous'` in the `permissions` of `createCorsair`. Approvals are kept in its `database`. Without one, a call that needs approval is refused.

[API reference](https://developers.tidio.com/reference)
