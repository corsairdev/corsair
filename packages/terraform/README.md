# @corsair-dev/terraform

Manage HCP Terraform projects and workspaces and inspect runs.

## Install

```bash
pnpm add @corsair-dev/terraform
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `applies.get` | `terraform.api.applies.get` | `read` | Inspect the apply status and resource counts. |
| `organizations.get` | `terraform.api.organizations.get` | `read` | Read an organization by name. |
| `organizations.list` | `terraform.api.organizations.list` | `read` | List organizations visible to the token. Supply a page number to request pagination. |
| `plans.get` | `terraform.api.plans.get` | `read` | Inspect planned resource counts without downloading the plan. |
| `projects.create` | `terraform.api.projects.create` | `write` | Create a project in an organization. |
| `projects.delete` | `terraform.api.projects.delete` | `destructive` | Delete a project containing no workspaces or stacks. |
| `projects.get` | `terraform.api.projects.get` | `read` | Read project counts and default execution mode. |
| `projects.list` | `terraform.api.projects.list` | `read` | Search projects by name in an organization. |
| `projects.update` | `terraform.api.projects.update` | `write` | Change a project name or description by ID. |
| `runs.byOrganization` | `terraform.api.runs.byOrganization` | `read` | List organization runs by comma-separated statuses or operations. Pagination omits totals. |
| `runs.get` | `terraform.api.runs.get` | `read` | Inspect a run and its plan and apply references. |
| `runs.list` | `terraform.api.runs.list` | `read` | List workspace runs. Pass comma-separated statuses or operations. The default excludes plan_only runs. |
| `workspaces.byName` | `terraform.api.workspaces.byName` | `read` | Look up a workspace by organization and workspace names. |
| `workspaces.create` | `terraform.api.workspaces.create` | `write` | Create a workspace in an organization. |
| `workspaces.get` | `terraform.api.workspaces.get` | `read` | Read workspace settings and the current run reference. |
| `workspaces.list` | `terraform.api.workspaces.list` | `read` | Find workspaces by name, project ID or current run status. |
| `workspaces.safeDelete` | `terraform.api.workspaces.safeDelete` | `destructive` | Delete an empty workspace. HCP Terraform refuses this action when the workspace still manages resources. |
| `workspaces.update` | `terraform.api.workspaces.update` | `write` | Change a workspace name or description by ID. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Handles 5 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/terraform

## License

Apache-2.0
