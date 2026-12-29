# @corsair-dev/jenkins

Manage Jenkins jobs, folders, views, agents and build queues. Download artifacts, inspect console output and control scheduling.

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

Paste the dashboard URL, including a context path such as /jenkins. Use HTTPS unless testing on loopback. Pass a nested job as `folder/job-name`. Build lists return the recent builds exposed by Jenkins. Poll `queue.get` with the returned queue ID to find the build number. Check the queue and recent builds before retrying an interrupted launch. Only pass non-sensitive build parameters. Use the FromXml variants for full XML definitions. jobs.get lists available build parameters. Rebuild queues the current job configuration using default parameters. Only download trusted artifacts. Redirect receipts indicate that Jenkins handled the request, not that a running build stopped. Recheck job or queue state after each action.  The response limit is 256 MiB. Inline files have a maximum size of 680,000 bytes. The host can set a lower limit. Larger files use a file ID when the host provides storage, or contentOmitted otherwise. A queue receipt without a location returns status accepted. Check queue.list and builds.list before retrying. An accepted build may already have left the queue.

[API reference](https://www.jenkins.io/doc/book/using/remote-access-api/)

| Operation | Risk | Purpose |
| --- | --- | --- |
| `account.current` | read | Verify the authenticated Jenkins user. |
| `jobs.list` | read | List top-level jobs and folders. |
| `jobs.get` | read | Read job status, the next build number and parameter definitions, including names and choices. |
| `jobs.children` | read | List jobs in a folder. |
| `builds.list` | read | List recent builds for a job. |
| `builds.get` | read | Read parameters, causes and commits for a freestyle or Pipeline build. |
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
| `jobs.build` | destructive | Start an unparameterized job or scan a multibranch project. A redirect can mean Jenkins refused the build. Check queue.list and builds.list before retrying. For parameters use jobs.buildWithParameters. |
| `jobs.buildWithParameters` | destructive | Queue a parameterized build and return its queue ID. |
| `jobs.create` | destructive | Create a top-level job from Jenkins XML. |
| `jobs.createInFolder` | destructive | Create a child job under an existing folder. |
| `jobs.configure` | destructive | Replace the entire configuration. Supply the full XML from your own trusted copy. |
| `jobs.rename` | write | Rename a job. |
| `jobs.remove` | destructive | Delete a job and its contents. |
| `jobs.copy` | destructive | Copy an existing job to a new top-level item. |
| `folders.create` | write | Create an empty folder by name. |
| `folders.createInFolder` | write | Create an empty folder by name. |
| `folders.configure` | destructive | Replace the entire configuration. Supply the full XML from your own trusted copy. |
| `folders.rename` | write | Rename a folder. |
| `folders.remove` | destructive | Delete a folder and its contents. |
| `folders.copy` | destructive | Copy an existing folder to a new top-level item. |
| `jobs.enable` | destructive | Enable scheduling for a job. |
| `jobs.disable` | destructive | Disable scheduling for a job. |
| `builds.rebuild` | destructive | Queue a parameterized build using the current default values. |
| `builds.stop` | destructive | Stop a build by number. |
| `builds.remove` | destructive | Remove a build by number. |
| `builds.artifacts` | read | List archived artifacts for a build. |
| `builds.download` | read | Download a build artifact up to 256 MiB. Returns a file. |
| `builds.console` | read | Read the console log as a text file. Jenkins controls which secrets it masks in the log. |
| `queue.cancel` | destructive | Cancel an item that has not started. |
| `agents.create` | destructive | Register an agent with Jenkins form JSON. |
| `agents.toggleOffline` | destructive | Flip the temporary offline state. Pass offlineMessage to explain the change. |
| `agents.remove` | destructive | Remove a Jenkins agent. |
| `agents.launch` | destructive | Launch a Jenkins agent. |
| `agents.disconnect` | destructive | Disconnect a Jenkins agent. |
| `agents.configure` | destructive | Replace the entire configuration. Supply the full XML from your own trusted copy. |
| `views.create` | write | Create an empty list view by name. |
| `views.configure` | destructive | Replace the entire configuration. Supply the full XML from your own trusted copy. |
| `views.remove` | destructive | Delete a view. |
| `views.addJob` | write | Add job to view. |
| `views.removeJob` | write | Remove job from view. |
| `plugins.list` | read | List installed plugins and versions. |
| `plugins.install` | destructive | Install the plugins requested in the XML document. |
| `controller.status` | read | Read the controller scheduling state. |
| `controller.quietDown` | destructive | Suspend new build starts. |
| `controller.cancelQuietDown` | destructive | Resume build scheduling. |
| `credentials.list` | read | List IDs and types in the system credentials domain. |
| `folders.createFromXml` | destructive | Create from a complete XML definition. Use folders.create to create an empty item by name. |
| `folders.createInFolderFromXml` | destructive | Create from a complete XML definition. Use folders.createInFolder to create an empty item by name. |
| `views.createFromXml` | destructive | Create from a complete XML definition. Use views.create to create an empty item by name. |
