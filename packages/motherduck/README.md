# @corsair-dev/motherduck

Manage MotherDuck service accounts, access tokens, and Duckling configuration through the Admin REST API.

## Install

```bash
pnpm add @corsair-dev/motherduck
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.listActive` | `motherduck.api.accounts.listActive` | `read` | List active accounts and their active or cooling-down Ducklings. Requires an organization Admin. |
| `dives.createEmbedSession` | `motherduck.api.dives.createEmbedSession` | `destructive` | Create an embed session for a Dive readable by the specified service account. The response contains the opaque session credential. |
| `ducklings.get` | `motherduck.api.ducklings.get` | `read` | Read the current compute configuration for the named user or service account. |
| `ducklings.update` | `motherduck.api.ducklings.update` | `destructive` | Set read/write and read-scaling compute settings. Instance size, replica count and cooldown can change compute costs. |
| `tokens.create` | `motherduck.api.tokens.create` | `destructive` | Mint a bearer token for your own user or a service account. The response contains the newly issued credential. |
| `tokens.createShortLived` | `motherduck.api.tokens.createShortLived` | `destructive` | Mint a read-scaling credential valid for up to one day. Secure views can use the optional session context. |
| `tokens.list` | `motherduck.api.tokens.list` | `read` | List access token metadata for a user or service account. |
| `tokens.revoke` | `motherduck.api.tokens.revoke` | `destructive` | Invalidate an existing access token using its ID. Applications using it lose access. |
| `users.createServiceAccount` | `motherduck.api.users.createServiceAccount` | `destructive` | Create a service account with the Member role. This uses one service-account allocation for the organization. |
| `users.delete` | `motherduck.api.users.delete` | `destructive` | Permanently delete an organization user and their data. The deletion cannot be undone. |
| `users.list` | `motherduck.api.users.list` | `read` | List organization users by username. Pass a returned next_page_token as page_token to continue. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/motherduck

## License

Apache-2.0
