# EZ Texting for Corsair

Send and schedule texts, read replies and delivery reports, and manage contacts, groups, templates and keywords in EZ Texting.

## Connect

In EZ Texting, open **My Account > API** and create an API key with the scopes you need. Copy its ID and secret.

Install `@corsair-dev/eztexting` and `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { eztexting } from '@corsair-dev/eztexting';

const app = createCorsair({
  plugins: [
    eztexting({
      keyId: process.env.EZTEXTING_KEY_ID,
      key: process.env.EZTEXTING_KEY_SECRET,
    }),
  ],
});
const { content } = await app.eztexting.api.conversations.list({ unread: true });
```

In EZ Texting, open **My Account > API**, create an API key and copy its ID and secret. The secret is shown once. A key only reaches what its scopes allow, so tick **Read** for credits, which the connection check uses, and read or write for each part you want to use. For events, tick read and write for webhooks.

`messages.send` texts `toNumbers`, `groupIds` or both, now or at `sendAt`. It costs credits: 1 for each part of a text and 3 for an MMS. Write numbers as 11 digits, such as 15551234567. EZ Texting reaches the US and Canada.

An answer means the message was accepted. Read `messageReports.get` a minute later to see whether it arrived. If a send ends in an unclear error, look for it with `messages.list` before you send again.

Texts, purchases, blocks, deletes and keyword changes are destructive. Adding a contact to a group is not, though it can start a workflow you built in EZ Texting.

Pages start at 0. EZ Texting allows 200 calls a minute.

Three signed events are checked: a text someone sent you, a keyword opt-in and a new contact. Delivery results have no event. Corsair Cloud adds the webhooks itself. In your own code, add your address with `webhooks.create` for each event, always with the same secret, and store that secret as `webhook_signature`.

In your own code, no call needs approval by default. With `permissions: { mode: 'cautious' }` on the plugin, a destructive call throws `PermissionRequiredError` until someone approves it. The mode `strict` does that for every write and refuses destructive calls. To make a call wait for the answer instead, set `mode: 'synchronous'` in the `permissions` of `createCorsair`. Approvals are kept in its `database`. Without one, a call that needs approval is refused.

[API reference](https://developers.eztexting.com/reference)
