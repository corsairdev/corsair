# @corsair-dev/lovable

Manage Lovable projects and workspaces. List and update projects, publish and unpublish them, create preview embed URLs, and receive signed project events.

## Install

```bash
pnpm add @corsair-dev/lovable
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `deployments.get` | `lovable.api.deployments.get` | `read` | Read one publish started by deployments.publish. Poll no more than once every 2 seconds. status unknown means the result is not known yet. |
| `deployments.publish` | `lovable.api.deployments.publish` | `write` | Build and deploy a project. Returns immediately with status running. Poll deployments.get until status is completed or error. Sending the same publish again can start another deployment. |
| `deployments.unpublish` | `lovable.api.deployments.unpublish` | `write` | Take a published app offline. Publishing again brings the latest saved version back online. |
| `deployments.update` | `lovable.api.deployments.update` | `write` | Change who can open the published app without rebuilding it. Where a workspace policy requires a publish to make an app public, this returns 409 and deployments.publish must be used instead. |
| `identity.get` | `lovable.api.identity.get` | `read` | Read the API key that authenticated this call, its scopes, and the person it acts as. The secret is not returned. |
| `projects.createEmbedUrl` | `lovable.api.projects.createEmbedUrl` | `write` | Create a one-hour preview URL that loads in an iframe on one HTTPS origin. It does not grant editor or published-app access. |
| `projects.delete` | `lovable.api.projects.delete` | `destructive` | Delete a project. Where trash is available it can be restored in the editor. Otherwise the delete is permanent and custom domains disconnect immediately. |
| `projects.get` | `lovable.api.projects.get` | `read` | Read one project, including visibility, publish audience, preview URL, and latest commit. |
| `projects.list` | `lovable.api.projects.list` | `read` | List projects in up to 10 workspaces, most recently edited first. The list can lag a recent create or delete. |
| `projects.listCollaborators` | `lovable.api.projects.listCollaborators` | `read` | List users with an explicit grant on this project and their access level. Group, folder, and workspace-role access is not included. |
| `projects.update` | `lovable.api.projects.update` | `write` | Rename a project or change who can open it in the editor. Omitted fields stay as they are. This does not change who can open the published app. |
| `workspaces.get` | `lovable.api.workspaces.get` | `read` | Read one workspace, including plan, project count, SSO, and publishing policy. Usage fields are null without permission to view usage. |
| `workspaces.list` | `lovable.api.workspaces.list` | `read` | List workspaces this key can access, oldest membership first. A workspace-scoped key returns only its own workspace. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 4 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/lovable

## License

Apache-2.0
