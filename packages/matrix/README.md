# Matrix for Corsair

Read and send messages, run rooms and spaces, and find people on any Matrix homeserver.

## Connect

Give Corsair a session of its own. This signs in and prints an access token:

```sh
curl https://matrix-client.matrix.org/_matrix/client/v3/login \
  -d '{"type":"m.login.password","identifier":{"type":"m.id.user","user":"alice"},"password":"...","initial_device_display_name":"Corsair"}'
```

Copy `access_token` from the answer. For another homeserver, change the address.

Install `@corsair-dev/matrix` and `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { matrix } from '@corsair-dev/matrix';

const app = createCorsair({
  plugins: [
    matrix({
      key: process.env.MATRIX_ACCESS_TOKEN,
      baseUrl: 'https://matrix-client.matrix.org',
    }),
  ],
});
await app.matrix.api.rooms.listJoined({});
```

For the homeserver address, look in Element under **Settings > Help & About > Homeserver is**. For matrix.org it is `https://matrix-client.matrix.org`.

For the access token, sign in once with the [login call](https://spec.matrix.org/latest/client-server-api/#post_matrixclientv3login) and copy `access_token` from the answer. The token under **Help & About** in Element also works, but it belongs to that Element session: it ends when you sign out there, and on matrix.org it can expire after a few minutes. Don't call `sync.get` with it: Element can then miss the keys of encrypted messages. If your homeserver only allows sign-in through a browser, ask its admin for a token.

Everything runs as that user. For a bot, make an account for it first.

Encrypted rooms don't work here. This plugin can't read their messages, and it refuses to send to them, because the server would show the text to everyone unencrypted. New direct messages are encrypted in most apps, so use rooms without encryption.

Messages, invitations, bans, reports and changes to permissions are destructive. Reactions, room names and read receipts are not. A new room starts with you as its only member and admin: `rooms.invite` adds people and `rooms.setPowerLevels` gives them rights.

`messages.send` takes `m.relates_to` for a reply, a thread or an edit. To send a file, upload it with `media.upload` and pass its `mxc://` address as `url`.

To follow new messages, call `sync.get` and pass `next_batch` as `since` the next time. Matrix has no webhooks for a normal account, so this plugin has no events.

This plugin needs version 1.11 of the Matrix API or later. Lists take `limit` and `from`. How many calls you can make is up to the homeserver.

Encryption keys, passwords, sign-in calls and closing an account are left out.

In your own code, no call needs approval by default. With `permissions: { mode: 'cautious' }` on the plugin, a destructive call throws `PermissionRequiredError` until someone approves it. The mode `strict` does that for every write and refuses destructive calls. To make a call wait for the answer instead, set `mode: 'synchronous'` in the `permissions` of `createCorsair`. Approvals are kept in its `database`. Without one, a call that needs approval is refused.

[API reference](https://spec.matrix.org/latest/client-server-api/)
