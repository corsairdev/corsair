# Sendblue for Corsair

Send and read iMessage, SMS and RCS messages, and manage contacts, groups, lines and phone checks in Sendblue.

## Connect

Copy the API key ID and the API secret key from your Sendblue dashboard, or run `sendblue show-keys` in its command line tool.

Install `@corsair-dev/sendblue` and `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { sendblue } from '@corsair-dev/sendblue';

const app = createCorsair({
  plugins: [
    sendblue({
      keyId: process.env.SENDBLUE_API_KEY_ID,
      key: process.env.SENDBLUE_API_SECRET_KEY,
    }),
  ],
});
const { data } = await app.sendblue.api.messages.list({ limit: 10 });
```

Copy the API key ID and the secret from your Sendblue dashboard, or run `sendblue show-keys` in Sendblue's command line tool. A free account comes with a shared line. On it, a person has to text your number before you can text them. A line of your own is a paid plan.

`lines.listStates` returns your numbers. Use one as `from_number`. Write phone numbers with a plus sign and the country code. Sending, tapbacks, typing dots, read receipts and group changes all show up for the other person, so they are destructive.

Sendblue refuses links, phone numbers, email addresses and media in a message to someone who has not replied yet, and stops after six such messages. The error then carries a code such as `PRE_REPLY_CONTENT_BLOCKED`. Text only people who agreed to it. Sendblue's terms ask you to say when a person is talking to an AI. Pass `idempotency_key` when you send, so a repeat cannot send twice.

To send a file, call `media.upload` and pass `media_url` to `messages.send`. To read new messages, use the webhook or `messages.list` with `is_outbound: "false"`.

`lines.add` buys a line and `lines.remove` gives one up. Each needs a token from its preview call. Cloud sandboxes cost $0.33 an hour while awake.

Seven signed events are checked: a message received, a sent message changed status, typing, a call from the dashboard, a call that came in, and a name and photo update that worked or failed. Corsair Cloud adds the webhook itself. In your own code, add your address with `webhooks.create` for each type, always with the same secret: `receive`, `outbound`, `typing_indicator`, `call_log`, `inbound_call` and `contact_profile`, which covers both profile events. Store that secret as `webhook_signature` for each tenant or account. With only the default account you can pass it to the plugin as `webhookSecret` instead. Sendblue can send an event twice, so skip a `deliveryId` you have handled. Typing events have none.

The plugin checks the `X-Sendblue-Signature` header, which signs the whole body. For older setups, Sendblue also sends the secret itself as `sb-signing-secret`. The plugin does not use that one.

In your own code, no call needs approval by default. With `permissions: { mode: 'cautious' }` on the plugin, a destructive call throws `PermissionRequiredError` until someone approves it. The mode `strict` does that for every write and refuses destructive calls. To make a call wait for the answer instead, set `mode: 'synchronous'` in the `permissions` of `createCorsair`. Approvals are kept in its `database`. Without one, a call that needs approval is refused.

[API reference](https://docs.sendblue.com/api-v2/)
