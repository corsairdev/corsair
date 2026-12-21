# @corsair-dev/octopusdeploy

Inspect Octopus Deploy spaces, projects, releases, targets and tasks. Create releases and deploy them to an environment.

Install with `pnpm add corsair @corsair-dev/octopusdeploy zod`.

Use Octopus Server 2027.1 or later or Octopus Cloud. In Profile, open My API Keys and create a scoped key. Paste the server root including any virtual directory.

```ts
import { createCorsair } from 'corsair/core';
import { octopusdeploy } from '@corsair-dev/octopusdeploy';

const app = createCorsair({
  plugins: [octopusdeploy({
    key: process.env.OCTOPUSDEPLOY_API_KEY,
    baseUrl: process.env.OCTOPUSDEPLOY_BASE_URL,
  })],
});
const result = await app.octopusdeploy.api.users.current({});
```

Use HTTPS or loopback HTTP. Call `spaces.list` to find the space ID. For paginated resources, advance skip by take. Supply IDs from the same space when deploying. A deployment can run production scripts. Inspect tasks before retrying a timed-out deployment.

[API reference](https://octopus.com/docs/api-and-integration/api/how-to-create-an-api-key)

| Operation | Risk | Purpose |
| --- | --- | --- |
| `users.current` | read | Read the current user. |
| `actiontemplates.list` | read | Get a list of Action Templates. |
| `actiontemplates.get` | read | Get an Action Template by ID. |
| `artifacts.list` | read | List artifacts. |
| `artifacts.get` | read | Get an Artifact by ID. |
| `certificates.list` | read | List X.509 certificates managed by Octopus. |
| `certificates.get` | read | Get a Certificate by ID or Thumbprint. |
| `deploymentprocesses.list` | read | List all the deployment processes. |
| `deploymentprocesses.get` | read | Get a specific snapshotted version of a deployment process. |
| `deployments.list` | read | Get a list of Deployments. |
| `deployments.get` | read | Get a Deployment by ID. |
| `machines.list` | read | List machines. |
| `machines.get` | read | Get an existing Deployment Target. |
| `environments.list` | read | Get a list of Environments. |
| `environments.get` | read | Get a specific Deployment Environment. |
| `feeds.list` | read | Get a list of feeds. |
| `feeds.get` | read | Get a feed resource by ID. |
| `interruptions.list` | read | List interruptions for user attention. The results will be sorted by date from most recently to least recently created. |
| `interruptions.get` | read | Get an Interruption by ID. |
| `libraryvariablesets.list` | read | List Library Variable Sets. |
| `libraryvariablesets.get` | read | Get a Library Variable Set by ID. |
| `lifecycles.list` | read | List Lifecycles. |
| `lifecycles.get` | read | Get a specific Lifecycle. |
| `machinepolicies.list` | read | List Machine Policies. |
| `machinepolicies.get` | read | Get a Machine Policy by ID. |
| `packages.list` | read | Get the built in packages. |
| `packages.get` | read | Return package information for the specified package id. |
| `projectgroups.list` | read | List Project Groups. |
| `projectgroups.get` | read | Get a Project Group by ID. |
| `projects.list` | read | List Projects. |
| `projects.get` | read | Get a Project by ID or slug. |
| `projecttriggers.list` | read | Get a list of Project Triggers. |
| `projecttriggers.get` | read | Get a Project Trigger by ID. |
| `releases.list` | read | Get a list of Releases for the given Space. |
| `releases.get` | read | Get a Release by ID. |
| `runbookRuns.list` | read | Get a list of Runbook Runs. |
| `runbookRuns.get` | read | Get a Runbook Run by ID. |
| `runbooks.list` | read | Get a list of Runbooks. |
| `runbooks.get` | read | Get a Runbook by ID. |
| `runbookSnapshots.list` | read | Get a paginated list of Runbook Snapshots. |
| `runbookSnapshots.get` | read | Get a Runbook Snapshot by ID. |
| `spaces.list` | read | Get a list of Spaces. |
| `spaces.get` | read | Get a Space by ID. |
| `tagsets.list` | read | Get a list of Tag Sets. |
| `tagsets.get` | read | Get a Tag Set by ID. |
| `tasks.list` | read | List all of the tasks in the supplied Octopus Deploy Space. The results will be sorted from newest to oldest. |
| `tasks.get` | read | Get a single Task by ID. |
| `teams.list` | read | Get a list of Teams. |
| `teams.get` | read | Get a Team by ID. |
| `tenants.list` | read | Get a list of tenants. |
| `tenants.get` | read | Get a tenant by it's Id. |
| `users.list` | read | Get a list of Users. |
| `users.get` | read | Get a User by ID. |
| `workerpools.list` | read | Get a list of Worker Pools. |
| `workerpools.get` | read | Get a Worker Pool by ID. |
| `workers.list` | read | List Workers. |
| `workers.get` | read | Get a Worker by ID. |
| `deployments.create` | destructive | Create a deployment in the selected space. |
| `releases.create` | destructive | Create a release in the selected space. |
