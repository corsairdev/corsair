# @corsair-dev/redirectpizza

Manage redirects, DNS settings, forwarding addresses and team access. Inspect traffic and test redirect chains.

## Install

```bash
pnpm add @corsair-dev/redirectpizza
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `analytics.dimensions` | `redirectpizza.api.analytics.dimensions` | `read` | Break down traffic by a named dimension. |
| `analytics.hits` | `redirectpizza.api.analytics.hits` | `read` | Get total hits. |
| `analytics.raw` | `redirectpizza.api.analytics.raw` | `read` | Read individual hits with cursor pagination. |
| `analytics.timeSeries` | `redirectpizza.api.analytics.timeSeries` | `read` | Get time series data. |
| `domains.checkDns` | `redirectpizza.api.domains.checkDns` | `write` | Check DNS Propagation. |
| `domains.configureDns` | `redirectpizza.api.domains.configureDns` | `destructive` | Apply DNS changes at the connected provider. |
| `domains.delete` | `redirectpizza.api.domains.delete` | `destructive` | Delete a domain. |
| `domains.get` | `redirectpizza.api.domains.get` | `read` | Retrieve a domain. |
| `domains.list` | `redirectpizza.api.domains.list` | `read` | List all domains. |
| `domains.update` | `redirectpizza.api.domains.update` | `destructive` | Update a domain. |
| `emailForwards.create` | `redirectpizza.api.emailForwards.create` | `destructive` | Create an email forward. |
| `emailForwards.delete` | `redirectpizza.api.emailForwards.delete` | `destructive` | Delete an email forward. |
| `emailForwards.get` | `redirectpizza.api.emailForwards.get` | `read` | Retrieve an email forward. |
| `emailForwards.list` | `redirectpizza.api.emailForwards.list` | `read` | List all email forwards. |
| `emailForwards.logs` | `redirectpizza.api.emailForwards.logs` | `read` | List email forward logs. |
| `emailForwards.update` | `redirectpizza.api.emailForwards.update` | `destructive` | Update an email forward. |
| `redirects.create` | `redirectpizza.api.redirects.create` | `destructive` | Create a redirect. |
| `redirects.delete` | `redirectpizza.api.redirects.delete` | `destructive` | Delete redirect. |
| `redirects.get` | `redirectpizza.api.redirects.get` | `read` | Retrieve a redirect. |
| `redirects.getImport` | `redirectpizza.api.redirects.getImport` | `read` | Retrieve an import. |
| `redirects.importRows` | `redirectpizza.api.redirects.importRows` | `destructive` | Import redirect rows or CSV and overwrite matching sources. |
| `redirects.list` | `redirectpizza.api.redirects.list` | `read` | List all redirects. |
| `redirects.pause` | `redirectpizza.api.redirects.pause` | `write` | Pause a redirect. |
| `redirects.pauseSource` | `redirectpizza.api.redirects.pauseSource` | `write` | Pause a source URL. |
| `redirects.resume` | `redirectpizza.api.redirects.resume` | `write` | Resume a redirect. |
| `redirects.resumeSource` | `redirectpizza.api.redirects.resumeSource` | `write` | Resume a source URL. |
| `redirects.update` | `redirectpizza.api.redirects.update` | `destructive` | Update a redirect. |
| `team.get` | `redirectpizza.api.team.get` | `read` | Get team details. |
| `team.update` | `redirectpizza.api.team.update` | `destructive` | Update team settings. |
| `tools.qr` | `redirectpizza.api.tools.qr` | `read` | Generate a QR code as JSON. |
| `tools.test` | `redirectpizza.api.tools.test` | `read` | Test one redirect hop and return the next URL. |
| `users.delete` | `redirectpizza.api.users.delete` | `destructive` | Delete a team member. |
| `users.invite` | `redirectpizza.api.users.invite` | `destructive` | Invite a team member. |
| `users.list` | `redirectpizza.api.users.list` | `read` | List team members. |
| `users.update` | `redirectpizza.api.users.update` | `destructive` | Update a team member. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/redirectpizza

## License

Apache-2.0
