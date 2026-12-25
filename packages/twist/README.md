# Twist for Corsair

Find discussions, manage workspace members, post threads and direct messages, and update notification preferences in Twist.

## Install

```sh
pnpm add corsair @corsair-dev/twist
```

## Connect

For public use, [create a general integration](https://twist.com/app_console/create_app) with a registered OAuth redirect. For development only, choose api_key with the integration's test token. Twist documents no refresh grant. Reconnect after revocation.

The full integration requests user:write for profile and presence, workspaces:write for teams and members, notifications:write for preferences, attachments:write for files and search:read for search. The channels:remove, threads:remove, comments:remove, messages:remove, groups:remove and reactions:remove permissions include reading, editing and deletion in their respective areas.

Start with workspaces.list and pass the chosen workspace_id to channels.list. Workspace membership uses the replacement v4 endpoints in the [v3 reference](https://developer.twist.com/v3/#workspace-users). Pass recipients explicitly before posting. Use comments.add with thread_action set to close or reopen. After an interrupted send, check the thread before sending again. Temporary IDs do not guarantee safe retries.

Upload an attachment with a fresh UUID as attachment_id and pass the result in attachments when posting. Avatars support up to 10 MiB and attachments up to 100 MiB. Use hooks.subscribe only with your own HTTPS receiver. Twist does not document signed delivery. Treat invitation links and loop-in addresses as credentials.

## Find teams

For the default account, use the database and encryption key that store its grant. If Hub holds your client secret, include the same Hub configuration you used to connect. For a named tenant, call the API on the client returned by withTenant for that tenant.

```ts
import { createCorsair } from 'corsair/core';
import { twist } from '@corsair-dev/twist';

const client = createCorsair({
  database,
  hub, // Omit for locally stored OAuth app credentials.
  kek,
  plugins: [twist({ authType: 'oauth_2' })],
});
const teams = await client.twist.api.workspaces.list({});
const team = teams[0];
if (team?.id) {
  const channels = await client.twist.api.channels.list({ workspace_id: Number(team.id) });
  console.log(channels.length);
}
```

See the [Twist API reference](https://developer.twist.com/v3/) and [Corsair operation examples](https://docs.corsair.dev/plugins/twist/api).
