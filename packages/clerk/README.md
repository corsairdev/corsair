# @corsair-dev/clerk

Audit Clerk organizations, member roles, role sets and permissions.

## Install

```bash
pnpm add @corsair-dev/clerk
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `memberships.list` | `clerk.api.memberships.list` | `read` | Inspect user IDs, roles and permissions within an organization. Date filters use Unix milliseconds. |
| `organizations.get` | `clerk.api.organizations.get` | `read` | Read organization limits and its assigned role set. |
| `organizations.list` | `clerk.api.organizations.list` | `read` | List organizations and optionally include member counts. |
| `permissions.get` | `clerk.api.permissions.get` | `read` | Read a single organization permission by ID. |
| `permissions.list` | `clerk.api.permissions.list` | `read` | Search the instance for organization permissions. |
| `roles.get` | `clerk.api.roles.get` | `read` | Read a single organization role by ID. |
| `roles.list` | `clerk.api.roles.list` | `read` | Search the instance for organization roles. |
| `roleSets.get` | `clerk.api.roleSets.get` | `read` | Read a single organization role set by ID or key. |
| `roleSets.list` | `clerk.api.roleSets.list` | `read` | Search the instance for organization role sets. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/clerk

## License

Apache-2.0
