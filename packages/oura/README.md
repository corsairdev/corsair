# @corsair-dev/oura

Oura plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/oura
```

## API coverage

The [V2 reference](https://docs.corsair.dev/plugins/oura/api) covers 35 user data operations and six subscription operations. Pass a list response’s `next_token` to read another page. Use `document_id` for individual records.

## Authentication

Use `oura({ authType: 'oauth_2' })` with your own OAuth client and registered callback. The SDK requests all 11 Oura scopes by default. Pass `scopes` to select the permissions you need from `OURA_SCOPES`. The SDK uses PKCE and saves rotated refresh tokens.

For managed sign-in, use `oura({ authType: 'managed' })` with a Hub project that has Oura enabled. Hub controls the managed scopes separately. Both OAuth modes skip local entity and event writes. Keep responses out of AI prompts and tools. See the [Oura API agreement](https://cloud.ouraring.com/legal/api-agreement).

Legacy `api_key` mode accepts an existing bearer token. Oura retired personal access tokens in December 2025. Plugin-level `key` and `webhookSecret` apply only to the unscoped default account. Store credentials separately for each tenant or explicitly selected account.

## Webhooks

The plugin handles 16 types of records, each with create, update and delete events. Configure `webhookVerificationToken` for the initial GET challenge. The app’s client secret verifies signed POST requests. [Link each stored account](https://docs.corsair.dev/plugins/oura/webhooks) using `keys.set_user_id` before accepting deliveries. Subscription management affects the entire app and requires `allowSubscriptionManagement: true` on the local default OAuth account.

## License

Apache-2.0
