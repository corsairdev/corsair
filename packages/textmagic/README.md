# Textmagic for Corsair

Send, schedule and read text messages, and manage contacts, lists, templates, chats, numbers and email campaigns in Textmagic.

## Connect

In Textmagic, open **Services > API > REST API keys** and choose **Add new API key**. You need that key and your username.

Install `@corsair-dev/textmagic` and `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { textmagic } from '@corsair-dev/textmagic';

const app = createCorsair({
  plugins: [
    textmagic({
      username: process.env.TEXTMAGIC_USERNAME,
      key: process.env.TEXTMAGIC_API_KEY,
    }),
  ],
});
const { resources } = await app.textmagic.api.replies.list({ limit: 10 });
```

Create an API key in Textmagic under [Services > API > REST API keys](https://my.textmagic.com/online/api/rest-api/keys) and copy it together with your username. A key can do what its user can. Only parent and administrator accounts see invoices and sub-accounts.

`messages.send` sends to `phones`, `contacts` or `lists`, now or at `sendingDateTime`. It costs money for each person and each part of the message, so it asks for approval. `messages.getPrice` and `messages.preview` show the cost and the text first, without sending. Write numbers with the country code, such as 447860021130. Textmagic allows 50 calls a second.

The reply to a send usually names a `type`. It is null when Textmagic takes the message in without an answer; `messages.list` and `schedules.list` then show it. A `message` went to one person, a `session` to several, a `schedule` waits, and a `bulk` of more than 1,000 people is still being worked through. Read it with `bulks.get`.

To add a picture, call `messages.uploadMms` and pass the returned `resource` as `resources` with `destination: "mms"`. To link a file, use `messages.uploadAttachment`.

Many calls with `ids` also take `all: true`, which covers the whole account.

Textmagic doesn't sign its callbacks, so this plugin has no events. Read new messages with `replies.list`, or set your own address with `callbacks.update`.

In your own code, no call needs approval by default. With `permissions: { mode: 'cautious' }` on the plugin, a destructive call throws `PermissionRequiredError` until someone approves it. The mode `strict` does that for every write and refuses destructive calls. Approvals are kept in the `database` of `createCorsair`. Without one, a call that needs approval is refused.

[API reference](https://docs.textmagic.com/)
