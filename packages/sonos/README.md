# Sonos for Corsair

Discover Sonos players, group rooms, adjust volume and control playback through the Sonos Cloud Control API.

## Install

```sh
pnpm add corsair @corsair-dev/sonos
```

## Connect

[Create a control integration](https://developer.sonos.com/) and register a public HTTPS redirect URI. Use the client ID and secret with OAuth. The single [playback-control-all scope](https://docs.sonos.com/docs/authorize) covers discovery, player control and subscriptions. Access expires after 24 hours. Corsair uses the refresh token to renew it.

Start with households.list and pass a householdId to groups.getGroups. Group IDs can change when rooms regroup. Check player capabilities before playing clips or changing theater settings. Playback sessions need a cooperating music service. Send media credentials only to your own service over HTTPS. Don't record content or listening history.

For [notifications](https://docs.sonos.com/docs/subscribe), set a separate HTTPS callback on the developer integration. For direct verification store the client ID immediately followed by the client secret as webhook_signature. Call subscribe on the namespace and target you need. Renew before three days and unsubscribe when finished. Route events to the account that subscribed to the signed target. Only the sequence, namespace, type and target are signed. Ignore the unsigned body and read current state through the API. Deduplicate by target, namespace and sequence.

## Find connected households

For the default account, use the database and encryption key that store its grant. If Hub holds your client secret, include the same Hub configuration you used to connect. For a named tenant, call the API on the client returned by withTenant for that tenant.

```ts
import { createCorsair } from 'corsair/core';
import { sonos } from '@corsair-dev/sonos';

const client = createCorsair({
  database,
  hub, // Omit for locally stored OAuth app credentials.
  kek,
  plugins: [sonos({ authType: 'oauth_2' })],
});
const { households } = await client.sonos.api.households.list({ connectedOnly: true });
const home = households[0];
if (home?.id) {
  const rooms = await client.sonos.api.groups.getGroups({ householdId: String(home.id) });
  console.log(rooms.groups?.length);
}
```

See the [Sonos API reference](https://docs.sonos.com/reference/about-control-api) and [Corsair operation examples](https://docs.corsair.dev/plugins/sonos/api).
