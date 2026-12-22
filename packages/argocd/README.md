# @corsair-dev/argocd

Manage Argo CD applications, projects, ApplicationSets, clusters and repositories. Deploy revisions and inspect resource trees, events and logs.

Install with `pnpm add corsair @corsair-dev/argocd zod`.

Use Argo CD 3.4 or later. Generate a token in User Info for an account with apiKey capability. Enter the server URL, including any reverse proxy prefix.

```ts
import { createCorsair } from 'corsair/core';
import { argocd } from '@corsair-dev/argocd';

const app = createCorsair({
  plugins: [argocd({
    key: process.env.ARGOCD_API_KEY,
    baseUrl: process.env.ARGOCD_BASE_URL,
  })],
});
const result = await app.argocd.api.session.current({});
```

Use HTTPS or loopback HTTP. Limit RBAC to the applications you manage. Start with `applications.list` and check the target project and namespace before a sync. Check the current operation after a timeout. A rollback requires a deployment history ID.  File inputs accept public URLs or base64 content with an optional filename up to 256 MiB. The response limit is 256 MiB. File content is inline up to 680,000 bytes. Larger files use a file ID when the host provides storage, or contentOmitted otherwise. Paste the deployment root, or the Applications page with its display filters. The Applications page and account settings links are accepted.

[API reference](https://argo-cd.readthedocs.io/en/stable/developer-guide/api-docs/)

| Operation | Risk | Purpose |
| --- | --- | --- |
| `session.current` | read | Get the current user's info. |
| `applications.list` | read | Returns list of applications. |
| `applications.get` | read | Returns an application by name. |
| `applications.events` | read | Returns a list of event resources. |
| `applications.resources` | read | Returns resource tree. |
| `projects.list` | read | Returns list of projects. |
| `projects.get` | read | Returns a project by name. |
| `projects.events` | read | Returns a list of project events. |
| `applicationSets.list` | read | Returns list of applicationset. |
| `applicationSets.get` | read | Returns an applicationset by name. |
| `applicationSets.events` | read | Returns a list of event resources. |
| `applicationSets.resources` | read | Returns resource tree. |
| `accounts.list` | read | Returns the list of accounts. |
| `accounts.get` | read | Returns an account. |
| `clusters.list` | read | Returns list of clusters. |
| `accounts.canI` | read | CanI checks if the current account has permission to perform an action. |
| `applications.sync` | destructive | Sync syncs an application to its target state. |
| `applications.rollback` | destructive | Roll back an application to a history ID. Disable automated sync first. |
| `applications.create` | destructive | Creates an application. |
| `applications.getManifestsWithFiles` | read | Returns application manifests using provided files to generate them. |
| `applications.update` | destructive | Updates an application. |
| `applications.delete` | destructive | Deletes an application. |
| `applications.patch` | destructive | Patch patch an application. |
| `applications.listLinks` | read | Returns the list of all application deep links. |
| `applications.getLogs` | read | Download a snapshot of application logs as a file. Optionally select a pod and container. |
| `applications.getManifests` | read | Returns application manifests. |
| `applications.terminateOperation` | destructive | TerminateOperation terminates the currently running operation. |
| `applications.getPodLogs` | read | Download a snapshot of log entries for the selected pod as a file. |
| `applications.patchResource` | destructive | PatchResource patch single application resource. |
| `applications.deleteResource` | destructive | Deletes a single application resource. |
| `applications.listResourceActions` | read | Returns list of resource actions. |
| `applications.runResourceAction` | destructive | Runs a resource action with parameters. |
| `applications.listResourceLinks` | read | Returns the list of all resource deep links. |
| `applications.revisionChartDetails` | read | Get the chart metadata (description, maintainers, home) for a specific revision of the application. |
| `applications.revisionMetadata` | read | Get revision metadata. Use a commit SHA from application status or history, especially for branches with slashes. |
| `applications.getOciMetadata` | read | Get the chart metadata (description, maintainers, home) for a specific revision of the application. |
| `applications.updateSpec` | destructive | Updates an application spec. |
| `applications.getSyncWindows` | read | Read the configured sync windows and current sync restrictions. |
| `applicationSets.create` | destructive | Creates an applicationset. |
| `applicationSets.generate` | read | Generate generates. |
| `applicationSets.delete` | destructive | Deletes an application set. |
| `certificates.list` | read | List all available repository certificates. |
| `certificates.create` | write | Create a new set of repository certificates. Use certificates.delete followed by certificates.create to replace an existing record. Omit upsert on create. |
| `certificates.delete` | destructive | Delete the certificates that match the RepositoryCertificateQuery. |
| `clusters.create` | destructive | Creates a cluster. |
| `clusters.get` | read | Returns a cluster by server address. |
| `clusters.update` | destructive | Update a cluster. Reads omit config. Set updatedFields to change only the fields you supply. |
| `clusters.delete` | destructive | Deletes a cluster. |
| `clusters.invalidateCache` | write | InvalidateCache invalidates cluster cache. |
| `clusters.rotateAuth` | destructive | RotateAuth rotates the bearer token used for a cluster. |
| `gpgkeys.list` | read | List GnuPG public keys. |
| `gpgkeys.create` | destructive | Create one or more GPG public keys in the server's configuration. |
| `gpgkeys.delete` | destructive | Delete specified GPG public key from the server's configuration. |
| `gpgkeys.get` | read | Get information about specified GPG public key from the server. |
| `notifications.listServices` | read | Returns list of services. |
| `notifications.listTemplates` | read | Returns list of templates. |
| `notifications.listTriggers` | read | Returns list of triggers. |
| `projects.create` | write | Create a new project. Use projects.update to replace an existing record. Omit upsert on create. |
| `projects.delete` | destructive | Deletes a project. |
| `projects.getDetailedProject` | read | Returns a project that include project, global project and scoped resources by name. |
| `projects.getGlobalProjects` | read | Returns a virtual project by name. |
| `projects.listLinks` | read | Returns all deep links for the particular project. |
| `projects.getSyncWindowsState` | read | Read the configured sync windows and current sync restrictions. |
| `projects.update` | destructive | Updates a project. |
| `repositories.list` | read | Gets a list of all configured repositories. |
| `repositories.create` | write | Create a new repository configuration. Use repositories.update to replace an existing record. Omit upsert on create. |
| `repositories.update` | destructive | Updates a repository configuration. |
| `repositories.get` | read | Returns a repository or its credentials. |
| `repositories.delete` | destructive | Deletes a repository from the configuration. |
| `repositories.listApps` | read | Returns list of apps in the repo. |
| `repositories.getHelmCharts` | read | Returns list of helm charts in the specified repository. |
| `repositories.listOciTags` | read | List ocitags. |
| `repositories.listRefs` | read | List refs. |
| `repositories.getAppDetails` | read | Returns application details by given path. |
| `settings.get` | read | Returns Argo CD settings. |
| `settings.getPlugins` | read | Returns Argo CD plugins. |
| `writeRepositories.list` | read | Gets a list of all configured write repositories. |
| `writeRepositories.create` | destructive | Creates a new write repository configuration. |
| `writeRepositories.update` | destructive | Updates a write repository configuration. |
| `writeRepositories.getWrite` | read | Returns a repository or its write credentials. |
| `writeRepositories.delete` | destructive | Deletes a write repository from the configuration. |
| `server.version` | read | Returns version information of the API server. |
