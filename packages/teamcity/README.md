# @corsair-dev/teamcity

Find TeamCity projects, builds and test results. Queue a build or cancel a running one.

Install with `pnpm add corsair @corsair-dev/teamcity zod`.

Use TeamCity 2026.1 or later. Create a personal access token under My Settings & Tools, Access Tokens. Supply the server root, including any context path.

```ts
import { createCorsair } from 'corsair/core';
import { teamcity } from '@corsair-dev/teamcity';

const app = createCorsair({
  plugins: [teamcity({
    key: process.env.TEAMCITY_API_KEY,
    baseUrl: process.env.TEAMCITY_BASE_URL,
  })],
});
const result = await app.teamcity.api.account.current({});
```

Use HTTPS or loopback HTTP. Start with `projects.list`. Pass a TeamCity locator such as `id:27` for one build. On collections that accept a locator, set `start:0,count:20` and advance start by count. Some resource types support different locator dimensions. The plugin returns nextHref where available. Queuing a build can run deployment steps.

[API reference](https://www.jetbrains.com/help/teamcity/rest/quick-start.html)

| Operation | Risk | Purpose |
| --- | --- | --- |
| `account.current` | read | Identify the user behind the access token. |
| `agentPools.list` | read | Get all agent pools. |
| `agentPools.get` | read | Get the agent pool matching the locator. |
| `agentPools.agents` | read | Get the agent of the matching agent pool. |
| `agentPools.projects` | read | Get all projects of the matching agent pool. |
| `agentTypes.get` | read | Get agent type matching the locator. |
| `agents.list` | read | Get all known agents. |
| `agents.get` | read | Get agent matching the locator. |
| `agents.compatibleBuildTypes` | read | Get build types compatible with the matching agent. |
| `agents.pool` | read | Get the agent pool of the matching agent. |
| `buildQueue.list` | read | Get all queued builds. |
| `buildQueue.get` | read | Get a queued matching build. |
| `buildQueue.compatibleAgents` | read | Get compatible agents for a queued matching build. |
| `buildTypes.list` | read | Get all build configurations. |
| `buildTypes.get` | read | Get build configuration matching the locator. |
| `buildTypes.builds` | read | Get builds of the matching build configuration. |
| `buildTypes.investigations` | read | Get all investigations of the matching build configuration. |
| `buildTypes.templates` | read | Get all build templates of the matching build configuration. |
| `builds.list` | read | Get all builds. |
| `builds.get` | read | Get build matching the locator. |
| `changes.list` | read | Get all changes. |
| `changes.get` | read | Get change matching the locator. |
| `investigations.list` | read | Get all investigations. |
| `investigations.get` | read | Get investigation matching the locator. |
| `mutes.list` | read | Get all muted tests. |
| `mutes.get` | read | Get a muted test. |
| `problemOccurrences.list` | read | Get all build problem occurrences. |
| `problemOccurrences.get` | read | Get a matching build problem occurrence. |
| `problems.list` | read | Get all build problems. |
| `problems.get` | read | Get a matching build problem. |
| `projects.list` | read | Get all projects. |
| `projects.get` | read | Get project matching the locator. |
| `projects.parentProject` | read | Get the parent project of the matching project. |
| `projects.templates` | read | Get all templates of the matching project. |
| `roles.list` | read | Get all roles. |
| `roles.get` | read | Get a role with specified id. |
| `server.get` | read | Get the server info. |
| `server.nodes` | read | Get all TeamCity nodes. |
| `server.plugins` | read | Get all plugins. |
| `testOccurrences.list` | read | Get all test occurrences. |
| `testOccurrences.get` | read | Get a matching test occurrence. |
| `tests.list` | read | Get all tests. |
| `tests.get` | read | Get a matching test. |
| `userGroups.list` | read | Get all user groups. |
| `userGroups.get` | read | Get user group matching the locator. |
| `userGroups.roles` | read | Get all roles of the matching user group. |
| `users.list` | read | Get all users. |
| `users.get` | read | Get user matching the locator. |
| `users.groups` | read | Get all groups of the matching user. |
| `users.roles` | read | Get all user roles of the matching user. |
| `vcsRootInstances.list` | read | Get all VCS root instances. |
| `vcsRootInstances.get` | read | Get VCS root instance matching the locator. |
| `vcsRoots.list` | read | Get all VCS roots. |
| `vcsRoots.get` | read | Get root endpoints. |
| `vcsRoots.instances` | read | Get all VCS root instances of the matching VCS root. |
| `buildQueue.add` | destructive | Queue a build by build configuration ID. |
| `builds.cancel` | destructive | Cancel a build and optionally queue it again. |
