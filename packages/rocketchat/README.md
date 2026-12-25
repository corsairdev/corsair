# Rocket.Chat for Corsair

Send and read messages, run channels, teams and users, and handle customer conversations on your Rocket.Chat server.

## Connect

In Rocket.Chat, open your avatar, then **Profile > Personal Access Tokens**. Turn on **Ignore Two Factor Authentication**, add a token, and copy the token and the user ID.

Install `@corsair-dev/rocketchat` and `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { rocketchat } from '@corsair-dev/rocketchat';

const app = createCorsair({
  plugins: [
    rocketchat({
      key: process.env.ROCKETCHAT_TOKEN,
      userId: process.env.ROCKETCHAT_USER_ID,
      baseUrl: 'https://chat.example.com',
    }),
  ],
});
await app.rocketchat.api.channels.list({ count: 20 });
```

In Rocket.Chat, open your avatar, then **Profile > Personal Access Tokens**. Turn on **Ignore Two Factor Authentication**, add a token, and copy the token and the user ID. They are shown once. Without that option, admin operations ask for a second factor and fail with `totp-required`. If the page is missing, an admin has to give your role the `create-personal-access-tokens` permission.

For the workspace address, use the address you open Rocket.Chat with. It needs `https`. This plugin follows the API of Rocket.Chat 9. An older server can answer `not found` for the newest operations.

Everything runs as the user of the token, with that user's permissions. For a bot, create a user with the `bot` role and make the token there.

`messages.post` takes `#channel`, `@username` or a room ID. Everything that sends a message to people, rings them, changes what a website visitor sees or replaces a whole list is destructive. Reactions, pins, drafts and your own settings are not.

To answer a website visitor, take the conversation with `livechatInquiries.take` and write with `messages.send` to its room ID.

Two operations send a file: `files.upload` puts it on the server, then `files.send` shows it in the room.

`channels.create` and `groups.create` only add you. Invite people, or add the room to a team, in a second call.

Rocket.Chat allows about 10 calls a minute for each operation unless an admin raises the limit. Lists take `count` and `offset`.

End-to-end encrypted rooms are not readable here. Sign-in codes, passwords, access tokens, private workspace settings and mass emails are left out. Outgoing webhooks of Rocket.Chat carry no signature, so this plugin has no events.

In your own code, no call needs approval by default. With `permissions: { mode: 'cautious' }` on the plugin, a destructive call throws `PermissionRequiredError` until someone approves it. The mode `strict` does that for every write and refuses destructive calls. To make a call wait for the answer instead, set `mode: 'synchronous'` in the `permissions` of `createCorsair`. Approvals are kept in its `database`. Without one, a call that needs approval is refused.

[API reference](https://developer.rocket.chat/apidocs)
