# Genesys for Corsair

Manage Genesys Cloud users, queues, interactions, routing, workforce schedules and analytics with the regional Platform API.

## Install

```sh
pnpm add corsair @corsair-dev/genesys
```

## Connect

[Create a confidential OAuth client](https://help.genesys.cloud/articles/create-an-oauth-client/) with the Code Authorization grant. Register the exact HTTPS callback and save the client ID and secret. Set the plugin region to the SDK code for your organization before starting OAuth. Store the same region on the account with set_region, for example eu_west_1 for Ireland. The default is us_east_1. Government and sovereign organizations need the matching environment and app.

Start with users.current. Each operation names its scope where the [Platform API](https://api.mypurecloud.com/api/v2/docs/swagger) specifies one. Enable only the scopes you intend to use. The signed-in user also needs the corresponding roles, divisions and licenses. Use pageNumber and pageSize on entity listings and the returned cursor on cursor-based resources. Pass quoted SCIM versions unchanged in If-Match. Treat one-time secrets and signed download links as confidential.

Calling, sending, recording and publishing can affect real customers and incur charges. HTTP 202 means the job was accepted. Use its ID to check status before resubmitting. The package covers the Platform API. Guest and password flows, network diagnostics and standalone binary data warehouse downloads are excluded.

For outgoing [Open Messaging](https://help.genesys.cloud/articles/configure-an-open-messaging-integration/) notifications, use a unique HTTPS endpoint on port 443 and a signing secret longer than 15 characters. Store webhook_secret for direct verification. Automatic setup creates a dedicated integration and requires Messaging Integration view, add and delete permissions and a Digital license. Route messages to that integration. This does not subscribe to general WebSocket notifications.

## Identify the signed-in user

After authorizing the account, use the same Corsair database and encryption key that store its grant.

```ts
import { createCorsair } from 'corsair/core';
import { genesys } from '@corsair-dev/genesys';

const client = createCorsair({
  database,
  kek,
  plugins: [genesys({ authType: 'oauth_2' })],
});
await client.genesys.api.users.current({});
```

See the [Genesys API reference](https://developer.genesys.cloud/platform/api/) and [Corsair operation examples](https://docs.corsair.dev/plugins/genesys/api).
