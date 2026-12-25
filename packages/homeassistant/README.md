# Home Assistant for Corsair

Read device states and history, run actions and fire events on your Home Assistant instance.

```sh
pnpm add corsair @corsair-dev/homeassistant
```

Use Home Assistant Core 2026.10 or later with the [REST API](https://contributors.home-assistant.io/core/internals/rest-api/) enabled. The default configuration includes history and logbook. Set `baseUrl` to the address reachable from Corsair, such as `https://home.example.org:8123`. Use HTTPS except on loopback. Only connect an instance you trust. Dashboard and profile links work too. If a proxy path resembles a dashboard path, enter the full API URL, for example `https://gateway.example/home/ha/api/`.

**Connect with a long-lived access token.** In Home Assistant, open Profile → Security and create a long-lived access token. Choose API Key in Corsair and enter the token as `api_key` together with the instance address as `base_url`. In a local SDK app, use `homeassistant({baseUrl: process.env.HA_URL, key: process.env.HA_TOKEN})`. The token has the permissions of the user who made it.

**Custom SDK [OAuth](https://contributors.home-assistant.io/core/internals/auth-api/) only.** Corsair’s standard OAuth connect link and callback require a client secret. Home Assistant uses a public client. To implement your own sign-in, use `homeassistant({authType: 'oauth_2', baseUrl})` with a fixed instance. Redirect to that instance’s `/auth/authorize` with the app’s website URL as client ID, a same-origin callback, state and an S256 PKCE challenge. Verify state in your callback and call `exchangeHomeAssistantCode(baseUrl, clientId, code, verifier)` from `@corsair-dev/homeassistant`. Store `client_id` on the integration. Save `base_url`, `access_token`, `refresh_token` and `expires_at` (current Unix seconds plus `expires_in`) on the account. Keep that account bound to the issuing instance. Use a new account to switch servers.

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

