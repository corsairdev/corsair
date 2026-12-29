# @corsair-dev/patreon

Read Patreon campaigns, members and posts, manage live streams and subscribe to signed events.

## Install

```bash
pnpm add @corsair-dev/patreon
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `campaigns.get` | `patreon.api.campaigns.get` | `read` | Read a campaign by ID and request its related resources. |
| `campaigns.list` | `patreon.api.campaigns.list` | `read` | List campaigns owned by this account, with optional tiers, benefits and goals. |
| `identity.get` | `patreon.api.identity.get` | `read` | Read the signed-in user, optionally including memberships, entitled tiers and their campaign. |
| `lives.create` | `patreon.api.lives.create` | `destructive` | Set scheduled_for for pre_live and omit it for live. Requires early access and w:campaigns.lives. |
| `lives.get` | `patreon.api.lives.get` | `read` | Read a livestream without streaming credentials. Requires early access and campaigns.lives. |
| `lives.update` | `patreon.api.lives.update` | `destructive` | Start a scheduled livestream or end an active one. Requires early access and w:campaigns.lives. |
| `members.get` | `patreon.api.members.get` | `read` | Read one membership by member ID, which differs from a user ID. |
| `members.list` | `patreon.api.members.list` | `read` | Page through campaign members and optionally include their tiers, pledge history or addresses. |
| `posts.get` | `patreon.api.posts.get` | `read` | Read one Patreon post by ID. |
| `posts.list` | `patreon.api.posts.list` | `read` | List campaign posts, optionally requesting content and embeds. |
| `webhooks.create` | `patreon.api.webhooks.create` | `destructive` | Send selected campaign events to an HTTPS receiver. Store the signing secret from the creation response. |
| `webhooks.delete` | `patreon.api.webhooks.delete` | `destructive` | Permanently delete a webhook registered by this client. |
| `webhooks.list` | `patreon.api.webhooks.list` | `read` | List this client’s webhook IDs, triggers, pause status and delivery failures. Secrets and receiver URLs are omitted. |
| `webhooks.update` | `patreon.api.webhooks.update` | `destructive` | Change the receiver or triggers, pause delivery or resume and replay missed events. |

## Auth

Auth: a creator's access token (`api_key`, the default), OAuth 2.0 with your own Patreon client (`oauth_2`), or sign-in through Corsair Hub (`managed`). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 9 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/patreon

## License

Apache-2.0
