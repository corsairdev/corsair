# @corsair-dev/lovable

Manage Lovable projects and publishing, read workspace members, groups, and folders, security scans and insights, personal data findings, and site analytics, and receive signed project events and the before-message hook.

## Install

```bash
pnpm add @corsair-dev/lovable
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `analytics.getProject` | `lovable.api.analytics.getProject` | `read` | Read visitors, pageviews, pageviews per visit, session duration, and bounce rate for a published project as daily or hourly series. |
| `analytics.getProjectBreakdowns` | `lovable.api.analytics.getProjectBreakdowns` | `read` | Read the top 10 pages, referring domains, devices, and countries for a published project over whole UTC days. |
| `analytics.getProjectRealtime` | `lovable.api.analytics.getProjectRealtime` | `read` | Read visitors per minute for the last 30 minutes and the number active in the last 5 minutes. |
| `analytics.getWorkspace` | `lovable.api.analytics.getWorkspace` | `read` | Read traffic series for the whole workspace, including projects deleted since. Daily or hourly buckets. |
| `deployments.get` | `lovable.api.deployments.get` | `read` | Read one publish started by deployments.publish. Poll no more than once every 2 seconds. status unknown means the result is not known yet. |
| `deployments.publish` | `lovable.api.deployments.publish` | `write` | Build and deploy a project. Returns immediately with status running. Poll deployments.get until status is completed or error. Sending the same publish again can start another deployment. |
| `deployments.unpublish` | `lovable.api.deployments.unpublish` | `destructive` | Take a published app offline for every visitor. Publishing again brings the latest saved version back online, which may differ from the one that was live. |
| `deployments.update` | `lovable.api.deployments.update` | `write` | Change who can open the published app without rebuilding it. Where a workspace policy requires a publish to make an app public, this returns 409 and deployments.publish must be used instead. |
| `identity.get` | `lovable.api.identity.get` | `read` | Read the API key that authenticated this call, its scopes, and the person it acts as. The secret is not returned. |
| `projects.createEmbedUrl` | `lovable.api.projects.createEmbedUrl` | `write` | Create a one-hour preview URL that loads in an iframe on one HTTPS origin. It does not grant editor or published-app access. |
| `projects.delete` | `lovable.api.projects.delete` | `destructive` | Delete a project. Where trash is available it can be restored in the editor. Otherwise the delete is permanent and custom domains disconnect immediately. |
| `projects.get` | `lovable.api.projects.get` | `read` | Read one project, including visibility, publish audience, preview URL, and latest commit. |
| `projects.list` | `lovable.api.projects.list` | `read` | List projects in up to 10 workspaces, most recently edited first. The list can lag a recent create or delete. |
| `projects.listCollaborators` | `lovable.api.projects.listCollaborators` | `read` | List users with an explicit grant on this project and their access level. Group, folder, and workspace-role access is not included. |
| `projects.listPiiLabels` | `lovable.api.projects.listPiiLabels` | `read` | List personal data findings in a project, newest first, including ignored and fixed ones. Each quote can contain the detected data unmasked. Enterprise plan with personal data detection on. |
| `projects.update` | `lovable.api.projects.update` | `write` | Rename a project or change who can open it in the editor. Omitted fields stay as they are. This does not change who can open the published app. |
| `security.getInsights` | `lovable.api.security.getInsights` | `read` | Read Security Center totals for a workspace and each finding type with its project count. Needs Security Center access. |
| `security.getScan` | `lovable.api.security.getScan` | `read` | Read one security scan. A completed scan can still have findings; read them with security.listScanFindings. |
| `security.listInsightProjects` | `lovable.api.security.listInsightProjects` | `read` | List workspace projects with review priority, finding counts, activity, connectors, and publish details. Enterprise plan. Filter by finding type, folder, audience, and more. |
| `security.listScanFindings` | `lovable.api.security.listScanFindings` | `read` | List the findings in one scan snapshot, including reused, fixed, ignored, and suppressed ones, ordered by scanner. |
| `security.listScans` | `lovable.api.security.listScans` | `read` | List security scans for a project, newest first, with status, commit, and requested checks. |
| `workspaces.get` | `lovable.api.workspaces.get` | `read` | Read one workspace, including plan, project count, SSO, and publishing policy. Usage fields are null without permission to view usage. |
| `workspaces.getMember` | `lovable.api.workspaces.getMember` | `read` | Read one active workspace member by the user id from workspaces.listMembers. Unknown or inactive members answer 404. |
| `workspaces.list` | `lovable.api.workspaces.list` | `read` | List workspaces this key can access, oldest membership first. A workspace-scoped key returns only its own workspace. |
| `workspaces.listFolders` | `lovable.api.workspaces.listFolders` | `read` | List folders in a workspace, sorted by name. Match a folder id against the folder_id of projects. Restricted folders appear only to people who can see them. |
| `workspaces.listGroups` | `lovable.api.workspaces.listGroups` | `read` | List groups in a workspace with member counts. A group id is the target id for a custom publish audience. |
| `workspaces.listMembers` | `lovable.api.workspaces.listMembers` | `read` | List accepted workspace members with role, name, email, and join date. Filter by role, SCIM provisioning, or a name or email search. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 5 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/lovable

## License

Apache-2.0
