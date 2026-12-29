# Ride with GPS for Corsair

Use the [Ride with GPS v1 API](https://ridewithgps.com/api/v1/doc) to plan routes, work with recorded rides, upload tracks and manage events, collections and tours.

Install `corsair` and `@corsair-dev/ridewithgps`. For other riders use `ridewithgps({ authType: 'managed' })`: they sign in through Corsair Hub and there is no app to register. For your own app use `ridewithgps({ authType: 'oauth_2' })` and [register a client](https://ridewithgps.com/api/api_clients) with the exact redirect URL. The user grant allows reads and edits. If the rider revokes access, reconnect. The documented token response has no refresh token.

Personal scripts can use the API key and its matching user authentication token from the [Basic authentication flow](https://ridewithgps.com/api/v1/doc/authentication). An organization administrator can create the pair directly on the client page. Never put a password in the plugin.

```ts
import { createCorsair } from 'corsair/core';
import { ridewithgps } from '@corsair-dev/ridewithgps';

const client = createCorsair({
  plugins: [ridewithgps({
    key: process.env.RIDEWITHGPS_API_KEY,
    authToken: process.env.RIDEWITHGPS_AUTH_TOKEN,
  })],
});
const api = client.ridewithgps.api;
const { user } = await api.users.current({});
const { routes } = await api.routes.list({ page: 1, page_size: 20 });
const id = routes[0]?.id;
if (id) await api.routes.download({ id, format: 'gpx' });
```

Page sizes range from 20 to 200. Pass a file URL or file object in `body.file` for uploads. Poll `tasks.get` with the returned task ID after track uploads, track replacements and package builds. Replacing a track discards the previous track. Publishing a route or event can expose location data. Use `editDetails` for name and description changes without changing visibility.

Club members, points of interest and experiences require an organization. Save any new invitation link or guest code when creating it. Reads omit those values.

## Changes

Register one [webhook URL](https://ridewithgps.com/api/v1/doc/webhooks) per client and select the notification groups. Use the API secret as `webhookSecret` and the ID from `users.current` as `userId` on a single-user backend. Store `webhook_secret` and `rwgps_user_id` per account in a database. The signing secret is separate from the OAuth secret.

Pass raw signed deliveries to each applicable account. The `changes.received` handler filters mixed batches by user before invoking hooks. Acknowledge within a second. Notifications can be lost. Periodically call `sync.changes` with the previous `meta.rwgps_datetime` as `since`.

For a shared multi-tenant callback, call processRideWithGPSBatch(client, headers, rawBody, signingSecret). It checks the signature and repeats the original delivery once per distinct rider so the SDK can resolve saved account links. Each account also verifies its stored webhook_secret and filters by rwgps_user_id.

Local OAuth disconnect uses the client ID and secret to revoke the token. For Hub-held grants also disconnect the app in Ride with GPS settings. The plugin cannot retrieve a hosted client secret.
