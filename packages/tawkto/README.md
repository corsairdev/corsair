# tawk.to for Corsair

Read chats and tickets, look after contacts and knowledge base articles, and manage chat widgets and team members in tawk.to.

## Connect

Ask for API access in the [request form](https://help.tawk.to/article/rest-api). Then open **Edit Profile > REST API Keys** in tawk.to and create one. If you have your own tawk.to OAuth client, set `authType: 'oauth_2'` instead.

Install `@corsair-dev/tawkto` and `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { tawkto } from '@corsair-dev/tawkto';

const app = createCorsair({
  plugins: [tawkto({ key: process.env.TAWKTO_API_KEY })],
});
const { data } = await app.tawkto.api.properties.list({});
```

tawk.to gives API access on request. Fill in its [request form](https://help.tawk.to/article/rest-api); the answer usually takes a business day. Then open your profile picture, **Edit Profile**, **REST API Keys** and choose **Create Key**. The API is an alpha release, so tawk.to can still change it.

Start with `properties.list`: almost every other operation takes a `propertyId`. `chats.list` and `tickets.list` return up to 1,000 items at once; move `startDate` or `endDate` to read further back. Contact lists return `next` and `previous` cursors. Pass one of them back unchanged, never both.

The API reads chats and tickets but cannot send a chat message or answer a ticket. It has no call that deletes a person or an organization, so check before you create one. Tags must exist already.

To add a photo, call `contacts.uploadImage` and pass the returned name to `people.update` or `organizations.update`. Set `status` to `draft` on an article to keep it off your public help center.

Every call costs points: 20 a second, 240 a minute and 1,200 an hour for each agent. Most calls cost one, chat and ticket lists and metrics cost five.

Four signed webhooks are supported: chat started, chat ended, transcript ready and ticket created. With one property, Corsair Cloud adds the webhook itself. With several, or in your own code, add the address under **Administration > Webhooks** in tawk.to and store the secret key as `webhook_signature`. tawk.to retries a delivery with the same ID, so skip a `deliveryId` you have handled.

In your own code, no call needs approval by default. With `permissions: { mode: 'cautious' }` on the plugin, a destructive call throws `PermissionRequiredError` until someone approves it. The mode `strict` does that for every write and refuses destructive calls. To make a call wait for the answer instead, set `mode: 'synchronous'` in the `permissions` of `createCorsair`. Approvals are kept in its `database`. Without one, a call that needs approval is refused.

[API reference](https://docs.tawk.to/)
