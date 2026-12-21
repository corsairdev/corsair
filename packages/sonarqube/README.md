# @corsair-dev/sonarqube

Read SonarQube issues, measures, analyses and quality profiles. Update issue assignments and comments and receive signed analysis results.

Install with `pnpm add corsair @corsair-dev/sonarqube zod`.

Create a user token under My Account, Security. Set the base URL to https://sonarcloud.io, your regional Cloud URL or a SonarQube Server 2025.1 LTA or later instance.

```ts
import { createCorsair } from 'corsair/core';
import { sonarqube } from '@corsair-dev/sonarqube';

const app = createCorsair({
  plugins: [sonarqube({
    key: process.env.SONARQUBE_API_KEY,
    baseUrl: process.env.SONARQUBE_BASE_URL,
  })],
});
const result = await app.sonarqube.api.favorites.search({"p": 1, "ps": 10});
```

The connection reads your favorites. For Cloud, supply the organization key where required. Server editions can omit it. Each edition exposes a different subset of the Web API. Check /web_api on your instance for supported filters. Pages start at 1. Pass comma-separated lists for multi-value filters. Under Administration, Webhooks, add a receiver with a unique secret. Set `webhook_signature` on the account or use `webhookSecret` for local development. Corsair verifies X-Sonar-Webhook-HMAC-SHA256 against the exact request bytes. Deduplicate by task ID.

[API reference](https://sonarcloud.io/web_api)

| Operation | Risk | Purpose |
| --- | --- | --- |
| `favorites.search` | read | Search for the authenticated user favorites. |
| `ce.activity` | read | Search for tasks. |
| `ce.activityStatus` | read | Returns CE activity related metrics. |
| `ce.component` | read | Get the pending tasks, in-progress tasks and the last executed task of a given component (usually a project). |
| `ce.task` | read | Give Compute Engine task details such as type, status, duration and associated component. |
| `components.search` | read | Search for projects. |
| `components.show` | read | Returns a component (file, directory, project) and its ancestors. |
| `components.tree` | read | Navigate through components based on the chosen strategy. |
| `duplications.show` | read | Get duplications. |
| `issues.addComment` | destructive | Add a comment. |
| `issues.assign` | write | Assign/Unassign an issue. |
| `issues.authors` | read | Search SCM accounts which match a given query. |
| `issues.changelog` | read | Display changelog of an issue. |
| `issues.deleteComment` | destructive | Delete a comment. |
| `issues.doTransition` | destructive | Do workflow transition on an issue. |
| `issues.editComment` | write | Edit a comment. |
| `issues.search` | read | Search for issues. |
| `issues.setTags` | write | Set tags on an issue. |
| `issues.tags` | read | List tags matching a given query. |
| `languages.list` | read | List supported programming languages. |
| `measures.component` | read | Return component with specified measures. |
| `measures.componentTree` | read | Navigate through components based on the chosen strategy with specified measures. |
| `measures.searchHistory` | read | Search measures history of a component. |
| `metrics.search` | read | Search for metrics. |
| `metrics.types` | read | List all available metric types. |
| `projectAnalyses.search` | read | Search a project analyses and attached events. |
| `projectBranches.list` | read | List the branches of a project. |
| `projectPullRequests.list` | read | List the pull requests of a project. |
| `projectTags.search` | read | Search tags. |
| `projects.search` | read | Search for projects. |
| `qualityprofiles.changelog` | read | Get the history of changes on a quality profile: rule activation/deactivation, change in parameters/severity. |
| `qualityprofiles.inheritance` | read | Show a quality profile's ancestors and children. |
| `qualityprofiles.projects` | read | List projects with their association status regarding a quality profile. |
| `qualityprofiles.search` | read | Search quality profiles. |
| `rules.repositories` | read | List available rule repositories. |
| `rules.search` | read | Search for a collection of relevant rules matching a specified query. |
| `rules.show` | read | Get detailed information about a rule Since 5. |
| `rules.tags` | read | List rule tags. |
