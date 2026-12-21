# @corsair-dev/jenkins

Inspect Jenkins jobs, build results, queue entries and agents. Queue builds and follow them to completion.

Install with `pnpm add corsair @corsair-dev/jenkins zod`.

Use Jenkins 2.479.3 LTS or later. Open your profile, select Security and create an API token. Set the user ID, token and server URL on the same account.

```ts
import { createCorsair } from 'corsair/core';
import { jenkins } from '@corsair-dev/jenkins';

const app = createCorsair({
  plugins: [jenkins({
    key: process.env.JENKINS_API_KEY,
    username: process.env.JENKINS_USERNAME,
    baseUrl: process.env.JENKINS_BASE_URL,
  })],
});
const result = await app.jenkins.api.account.current({});
```

Paste the dashboard URL, including a context path such as /jenkins. Use HTTPS unless testing on loopback. Pass a nested job as `folder/job-name`. Build lists return the recent builds exposed by Jenkins. Poll `queue.get` with the returned queue ID to find the build number. Check the queue before retrying an interrupted launch. Only pass non-sensitive build parameters.

[API reference](https://www.jenkins.io/doc/book/using/remote-access-api/)

| Operation | Risk | Purpose |
| --- | --- | --- |
| `account.current` | read | Verify the authenticated Jenkins user. |
| `jobs.list` | read | List top-level jobs and folders. |
| `jobs.get` | read | Read job status and the next build number. |
| `jobs.children` | read | List jobs in a folder. |
| `builds.list` | read | List recent builds for a job. |
| `builds.get` | read | Read one build by number. |
| `builds.lastBuild` | read | Get the last build for a job. |
| `builds.lastSuccessfulBuild` | read | Get the last successful build for a job. |
| `builds.lastFailedBuild` | read | Get the last failed build for a job. |
| `builds.lastCompletedBuild` | read | Get the last completed build for a job. |
| `queue.list` | read | List queued tasks. |
| `queue.get` | read | Find the build assigned to a queue item. |
| `agents.list` | read | List agents and executor counts. |
| `agents.get` | read | Check whether an agent is online. |
| `views.list` | read | List dashboard views. |
| `views.jobs` | read | List jobs in a dashboard view. |
| `jobs.build` | destructive | Queue a build and return its queue ID. |
| `jobs.buildWithParameters` | destructive | Queue a parameterized build and return its queue ID. |
