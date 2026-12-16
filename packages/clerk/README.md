# @corsair-dev/clerk

Manage Clerk organizations and memberships and audit roles and permissions.

## Install

```bash
pnpm add @corsair-dev/clerk
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `memberships.create` | `clerk.api.memberships.create` | `destructive` | Grant an existing user membership and a role. |
| `memberships.delete` | `clerk.api.memberships.delete` | `destructive` | Remove a user from an organization. |
| `memberships.list` | `clerk.api.memberships.list` | `read` | Inspect user IDs, roles and permissions within an organization. Date filters use Unix milliseconds. |
| `memberships.update` | `clerk.api.memberships.update` | `destructive` | Change the role of an organization member. |
| `organizations.create` | `clerk.api.organizations.create` | `write` | Create an organization with an optional founding member. |
| `organizations.delete` | `clerk.api.organizations.delete` | `destructive` | Permanently delete an organization and remove its memberships and invitations. |
| `organizations.get` | `clerk.api.organizations.get` | `read` | Read organization limits and its assigned role set. |
| `organizations.list` | `clerk.api.organizations.list` | `read` | List organizations and optionally include member counts. |
| `organizations.update` | `clerk.api.organizations.update` | `write` | Update the name, slug or membership limit. |
| `permissions.get` | `clerk.api.permissions.get` | `read` | Read a single organization permission by ID. |
| `permissions.list` | `clerk.api.permissions.list` | `read` | Search the instance for organization permissions. |
| `roles.get` | `clerk.api.roles.get` | `read` | Read a single organization role by ID. |
| `roles.list` | `clerk.api.roles.list` | `read` | Search the instance for organization roles. |
| `roleSets.get` | `clerk.api.roleSets.get` | `read` | Read a single organization role set by ID or key. |
| `roleSets.list` | `clerk.api.roleSets.list` | `read` | Search the instance for organization role sets. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Handles 6 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/clerk

## License

Apache-2.0
