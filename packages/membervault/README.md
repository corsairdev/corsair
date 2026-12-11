# @corsair-dev/membervault

MemberVault plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/membervault
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `courses.list` | `membervault.api.courses.list` | `read` | List course ids and names |
| `users.add` | `membervault.api.users.add` | `write` | Add a user to a course |
| `users.delete` | `membervault.api.users.delete` | `destructive` | Delete a user from the site |
| `users.remove` | `membervault.api.users.remove` | `write` | Remove a user from one course |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/membervault

## License

Apache-2.0
