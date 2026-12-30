# @corsair-dev/xata

Manage Xata organizations, projects, Postgres branches, backups, roles, invitations, SSO, billing and GitHub mappings.

## Install

```bash
pnpm add @corsair-dev/xata
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `backups.get` | `xata.api.backups.get` | `read` | Get project backup by ID. |
| `backups.list` | `xata.api.backups.list` | `read` | List project backups. |
| `backups.restore` | `xata.api.backups.restore` | `destructive` | Restore a backup into a new billable branch. The source branch remains unchanged. |
| `billing.createCheckoutSession` | `xata.api.billing.createCheckoutSession` | `destructive` | Create a billing checkout session. |
| `billing.createPaymentMethodSession` | `xata.api.billing.createPaymentMethodSession` | `destructive` | Create a billing payment method session. |
| `billing.getCustomer` | `xata.api.billing.getCustomer` | `read` | Get billing customer details. |
| `billing.listInvoices` | `xata.api.billing.listInvoices` | `read` | List billing invoices. |
| `billing.upcomingInvoice` | `xata.api.billing.upcomingInvoice` | `read` | Get upcoming billing invoice. |
| `billing.updateCustomer` | `xata.api.billing.updateCustomer` | `destructive` | Update billing customer details. |
| `branches.create` | `xata.api.branches.create` | `destructive` | Create a Postgres branch by copying a parent or provisioning a new configuration. This may incur charges. |
| `branches.delete` | `xata.api.branches.delete` | `destructive` | Permanently delete this branch and its data. |
| `branches.get` | `xata.api.branches.get` | `read` | Read branch metadata and configuration without database connection strings. |
| `branches.list` | `xata.api.branches.list` | `read` | List all branches. |
| `branches.logs` | `xata.api.branches.logs` | `read` | Query branch logs for a time interval. Pass nextCursor as cursor to continue. |
| `branches.metrics` | `xata.api.branches.metrics` | `read` | Read metrics for the requested time interval and aggregations. |
| `branches.postgresConfig` | `xata.api.branches.postgresConfig` | `read` | Inspect PostgreSQL parameters. The replication connection string is omitted. |
| `branches.rotateCredentials` | `xata.api.branches.rotateCredentials` | `destructive` | Rotate the selected database user’s credentials. Existing connection strings stop working. |
| `branches.update` | `xata.api.branches.update` | `destructive` | Change a branch’s resources, availability, backup schedule or Postgres configuration. This may restart instances or change costs. |
| `catalog.extensions` | `xata.api.catalog.extensions` | `read` | Get available extensions for image. |
| `catalog.images` | `xata.api.catalog.images` | `read` | Get available images. |
| `catalog.instanceTypes` | `xata.api.catalog.instanceTypes` | `read` | Get available instance types. |
| `catalog.regions` | `xata.api.catalog.regions` | `read` | Get available regions. |
| `github.addInstallation` | `xata.api.github.addInstallation` | `destructive` | Create GitHub App installation. |
| `github.getRepository` | `xata.api.github.getRepository` | `read` | Get GitHub repository for branch. |
| `github.linkRepository` | `xata.api.github.linkRepository` | `destructive` | Link a GitHub repository to a branch to configure automated workflows. |
| `github.listInstallations` | `xata.api.github.listInstallations` | `read` | List GitHub App installations for organization. |
| `github.unlinkRepository` | `xata.api.github.unlinkRepository` | `destructive` | Delete GitHub repository mapping. |
| `github.updateInstallation` | `xata.api.github.updateInstallation` | `destructive` | Update GitHub App installation. |
| `github.updateRepository` | `xata.api.github.updateRepository` | `destructive` | Update GitHub repository mapping. |
| `invitations.create` | `xata.api.invitations.create` | `destructive` | Send an invitation to join an organization. |
| `invitations.delete` | `xata.api.invitations.delete` | `destructive` | Delete an invitation. |
| `invitations.get` | `xata.api.invitations.get` | `read` | Get details of a specific invitation. |
| `invitations.list` | `xata.api.invitations.list` | `read` | List invitations for an organization. |
| `invitations.resend` | `xata.api.invitations.resend` | `destructive` | Resend an invitation. |
| `keys.create` | `xata.api.keys.create` | `destructive` | Issue a personal API key. Save the token from this response. |
| `keys.delete` | `xata.api.keys.delete` | `destructive` | Bulk delete API Keys for the authenticated user. |
| `keys.list` | `xata.api.keys.list` | `read` | List API Keys for the authenticated user. |
| `members.list` | `xata.api.members.list` | `read` | List members of an organization. |
| `members.listRoles` | `xata.api.members.listRoles` | `read` | List the roles assignable in an organization. |
| `members.remove` | `xata.api.members.remove` | `destructive` | Remove a member from an organization. |
| `members.setRole` | `xata.api.members.setRole` | `destructive` | Set the role of an organization member. |
| `organizations.create` | `xata.api.organizations.create` | `write` | Create a new organization. |
| `organizations.createKey` | `xata.api.organizations.createKey` | `destructive` | Issue an organization API key. Save the token from this response. |
| `organizations.deleteKeys` | `xata.api.organizations.deleteKeys` | `destructive` | Bulk delete API Keys for an organization. |
| `organizations.get` | `xata.api.organizations.get` | `read` | Get organization details. |
| `organizations.getLimits` | `xata.api.organizations.getLimits` | `read` | Get organization resource limits. |
| `organizations.keys` | `xata.api.organizations.keys` | `read` | List API Keys for an organization. |
| `organizations.limits` | `xata.api.organizations.limits` | `read` | Get project resource limits. |
| `organizations.list` | `xata.api.organizations.list` | `read` | Get list of organizations. |
| `organizations.membershipLimits` | `xata.api.organizations.membershipLimits` | `read` | Get organization membership limits. |
| `organizations.requestDeletion` | `xata.api.organizations.requestDeletion` | `destructive` | Request deletion only after removing active projects. Xata cancels the subscription immediately, collects outstanding invoices after a grace period, then deletes the organization asynchronously. |
| `organizations.update` | `xata.api.organizations.update` | `write` | Update organization details. |
| `projects.create` | `xata.api.projects.create` | `write` | Create an empty project in the organization. |
| `projects.delete` | `xata.api.projects.delete` | `destructive` | Delete this project and all of its branches. |
| `projects.get` | `xata.api.projects.get` | `read` | Get project details. |
| `projects.list` | `xata.api.projects.list` | `read` | List all projects. |
| `projects.update` | `xata.api.projects.update` | `destructive` | Edit project settings, including network access and scale-to-zero behavior. |
| `sso.claimDomain` | `xata.api.sso.claimDomain` | `destructive` | Claim an email domain for SSO. |
| `sso.createProvider` | `xata.api.sso.createProvider` | `destructive` | Register an identity provider for a verified domain. |
| `sso.get` | `xata.api.sso.get` | `read` | Get the organization's SSO configuration. |
| `sso.removeDomain` | `xata.api.sso.removeDomain` | `destructive` | Release a claimed or verified domain. |
| `sso.removeProvider` | `xata.api.sso.removeProvider` | `destructive` | Remove an identity provider. |
| `sso.setEnforcement` | `xata.api.sso.setEnforcement` | `destructive` | Require or relax single sign-on for the selected identity provider. |
| `sso.updateProvider` | `xata.api.sso.updateProvider` | `destructive` | Update an identity provider's credentials. |
| `sso.verifyDomain` | `xata.api.sso.verifyDomain` | `destructive` | Check the DNS record for a claimed domain. |

## Auth

API key from the Xata console with organization read access.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/xata

## License

Apache-2.0
