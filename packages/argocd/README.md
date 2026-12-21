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

Use HTTPS or loopback HTTP. Limit RBAC to the applications you manage. Start with `applications.list` and check the target project and namespace before a sync. Check the current operation after a timeout. A rollback requires a deployment history ID.

[API reference](https://argo-cd.readthedocs.io/en/stable/developer-guide/api-docs/)

| Operation | Risk | Purpose |
| --- | --- | --- |
| `session.current` | read | Verify the signed-in account. |
| `applications.list` | read | List applications. |
| `applications.get` | read | Read one application by name. |
| `applications.events` | read | List application events. |
| `applications.resources` | read | List application resources. |
| `projects.list` | read | List projects. |
| `projects.get` | read | Read one project by name. |
| `projects.events` | read | List project events. |
| `applicationSets.list` | read | List applicationSets. |
| `applicationSets.get` | read | Read one applicationSet by name. |
| `applicationSets.events` | read | List applicationSet events. |
| `applicationSets.resources` | read | List applicationSet resources. |
| `accounts.list` | read | List accounts. |
| `accounts.get` | read | Read one account by name. |
| `clusters.list` | read | List cluster names, addresses and versions. |
| `accounts.canI` | read | Check an RBAC decision. |
| `applications.sync` | destructive | Start an application sync. |
| `applications.rollback` | destructive | Start an application rollback. |
| `applications.create` | destructive | Create creates an application. |
| `applications.getManifestsWithFiles` | destructive | GetManifestsWithFiles returns application manifests using provided files to generate them. |
| `applications.update` | destructive | Update updates an application. |
| `applications.delete` | destructive | Delete deletes an application. |
| `applications.patch` | destructive | Patch patch an application. |
| `applications.listLinks` | read | ListLinks returns the list of all application deep links. |
| `applications.podLogs2` | read | PodLogs returns stream of log entries for the specified pod. Pod. |
| `applications.getManifests` | read | GetManifests returns application manifests. |
| `applications.terminateOperation` | destructive | TerminateOperation terminates the currently running operation. |
| `applications.podLogs` | read | PodLogs returns stream of log entries for the specified pod. Pod. |
| `applications.patchResource` | destructive | PatchResource patch single application resource. |
| `applications.deleteResource` | destructive | DeleteResource deletes a single application resource. |
| `applications.listResourceActions` | read | ListResourceActions returns list of resource actions. |
| `applications.runResourceAction` | destructive | RunResourceAction runs a resource action. |
| `applications.runResourceActionV2` | destructive | RunResourceActionV2 runs a resource action with parameters. |
| `applications.listResourceLinks` | read | ListResourceLinks returns the list of all resource deep links. |
| `applications.revisionChartDetails` | read | Get the chart metadata (description, maintainers, home) for a specific revision of the application. |
| `applications.revisionMetadata` | read | Get the meta-data (author, date, tags, message) for a specific revision of the application. |
| `applications.getOCIMetadata` | read | Get the chart metadata (description, maintainers, home) for a specific revision of the application. |
| `applications.updateSpec` | destructive | UpdateSpec updates an application spec. |
| `applications.getApplicationSyncWindows` | read | Get returns sync windows of the application. |
| `applicationsets.create` | destructive | Create creates an applicationset. |
| `applicationsets.generate` | destructive | Generate generates. |
| `applicationsets.delete` | destructive | Delete deletes an application set. |
| `certificates.listCertificates` | read | List all available repository certificates. |
| `certificates.createCertificate` | destructive | Creates repository certificates on the server. |
| `certificates.deleteCertificate` | destructive | Delete the certificates that match the RepositoryCertificateQuery. |
| `clusters.create` | destructive | Create creates a cluster. |
| `clusters.get` | read | Get returns a cluster by server address. |
| `clusters.update` | destructive | Update updates a cluster. |
| `clusters.delete` | destructive | Delete deletes a cluster. |
| `clusters.invalidateCache` | destructive | InvalidateCache invalidates cluster cache. |
| `clusters.rotateAuth` | destructive | RotateAuth rotates the bearer token used for a cluster. |
| `gpgkeys.list` | read | List all available repository certificates. |
| `gpgkeys.create` | destructive | Create one or more GPG public keys in the server's configuration. |
| `gpgkeys.delete` | destructive | Delete specified GPG public key from the server's configuration. |
| `gpgkeys.get` | read | Get information about specified GPG public key from the server. |
| `notifications.listServices` | read | List returns list of services. |
| `notifications.listTemplates` | read | List returns list of templates. |
| `notifications.listTriggers` | read | List returns list of triggers. |
| `projects.create` | destructive | Create a new project. |
| `projects.delete` | destructive | Delete deletes a project. |
| `projects.getDetailedProject` | read | GetDetailedProject returns a project that include project, global project and scoped resources by name. |
| `projects.getGlobalProjects` | read | Get returns a virtual project by name. |
| `projects.listLinks` | read | ListLinks returns all deep links for the particular project. |
| `projects.getSyncWindowsState` | read | GetSchedulesState returns true if there are any active sync syncWindows. |
| `projects.update` | destructive | Update updates a project. |
| `repositories.listRepositories` | read | ListRepositories gets a list of all configured repositories. |
| `repositories.createRepository` | destructive | CreateRepository creates a new repository configuration. |
| `repositories.updateRepository` | destructive | UpdateRepository updates a repository configuration. |
| `repositories.get` | read | Get returns a repository or its credentials. |
| `repositories.deleteRepository` | destructive | DeleteRepository deletes a repository from the configuration. |
| `repositories.listApps` | read | ListApps returns list of apps in the repo. |
| `repositories.getHelmCharts` | read | GetHelmCharts returns list of helm charts in the specified repository. |
| `repositories.listOCITags` | read | List ocitags. |
| `repositories.listRefs` | read | List refs. |
| `repositories.getAppDetails` | destructive | GetAppDetails returns application details by given path. |
| `settings.get` | read | Get returns Argo CD settings. |
| `settings.getPlugins` | read | Get returns Argo CD plugins. |
| `writeRepositories.listWriteRepositories` | read | ListWriteRepositories gets a list of all configured write repositories. |
| `writeRepositories.createWriteRepository` | destructive | CreateWriteRepository creates a new write repository configuration. |
| `writeRepositories.updateWriteRepository` | destructive | UpdateWriteRepository updates a write repository configuration. |
| `writeRepositories.getWrite` | read | GetWrite returns a repository or its write credentials. |
| `writeRepositories.deleteWriteRepository` | destructive | DeleteWriteRepository deletes a write repository from the configuration. |
| `server.version` | read | Version returns version information of the API server. |
