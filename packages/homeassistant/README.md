# Home Assistant for Corsair

Read device states and history, run actions and fire events on your Home Assistant instance.

```sh
pnpm add corsair @corsair-dev/homeassistant
```

Use Home Assistant Core 2026.10 or later with the [REST API](https://contributors.home-assistant.io/core/internals/rest-api/) enabled. The default configuration includes history and logbook. Set `baseUrl` to the address reachable from Corsair, such as `https://home.example.org:8123`. Use HTTPS except on loopback. Only connect an instance you trust. Dashboard and profile links work too.

For a personal connection, create a long-lived access token in your profile under Security and pass it as `key`. For example, use `homeassistant({baseUrl: process.env.HA_URL, key: process.env.HA_TOKEN})`. The token has the permissions of the user who made it.

For [OAuth](https://contributors.home-assistant.io/core/internals/auth-api/), supply the instance as `baseUrl` when constructing the plugin. Use the app’s website URL as client ID with a callback on the same origin. Use S256 PKCE, verify state and call `exchangeHomeAssistantCode(baseUrl, clientId, code, verifier)`. Save the integration client ID, account `base_url`, access token, refresh token and absolute expiry in seconds. No client secret or scopes are needed. Each account must point to the instance that issued its token.

Start with `states.list` to find entity IDs and `services.list` to check action names and parameters. State edits replace attributes and can trigger automations. To change a physical device, call its service. Camera, image and media player access tokens and picture URLs are omitted from state records. No signed REST webhooks are documented.

## Examples

**Read the position of the sun**

```ts
await corsair.homeassistant.api.states.get({"entity_id": "sun.sun"})
```

**Turn on the kitchen light**

```ts
await corsair.homeassistant.api.services.call({"domain": "light", "service": "turn_on", "data": {"entity_id": "light.kitchen"}})
```

