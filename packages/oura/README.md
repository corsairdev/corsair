# @corsair-dev/oura

Oura plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/oura
```

## Try the sandbox

```ts
import { createCorsair } from 'corsair'
import { oura } from '@corsair-dev/oura'

const corsair = createCorsair({ plugins: [oura()] })
const sample = await corsair.oura.api.sandbox.listDailySleep({})
```

## API coverage

The [V2 reference](https://docs.corsair.dev/plugins/oura/api) covers 35 user data operations, 34 sandbox operations and six subscription operations. Pass a list response’s `next_token` to read another page. Use `document_id` for individual records.

## Authentication

Use `oura({ authType: 'oauth_2' })` with your own OAuth client and registered callback. The SDK requests `email`, `personal` and `daily` by default. Pass `scopes` to select the permissions you need from `OURA_SCOPES`. The SDK uses PKCE and saves rotated refresh tokens.

OAuth mode skips local entity and event writes. Managed sign-in is disabled. Keep responses out of AI prompts and tools. See the [Oura API agreement](https://cloud.ouraring.com/legal/api-agreement).

Legacy `api_key` mode accepts an existing bearer token. Oura retired personal access tokens in December 2025.

## Webhooks

The plugin handles 16 types of records, each with create, update and delete events. Configure `webhookVerificationToken` for the initial GET challenge. The app’s client secret verifies signed POST requests. Subscription management affects the entire app and requires `allowSubscriptionManagement: true` on the local default OAuth account.

## License

Apache-2.0
