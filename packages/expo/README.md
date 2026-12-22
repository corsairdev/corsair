# @corsair-dev/expo

Dispatch Expo workflows, manage simulator sessions, inspect EAS builds, send push notifications and receive signed Build and Submit events.

Install with `pnpm add corsair @corsair-dev/expo zod`.

Create an Expo access token under account settings, Access Tokens. Use a robot account with the roles needed for your projects. The project, build, workflow history, submission and channel operations use the EAS CLI GraphQL schema. Expo does not publish it as a stable API.

```ts
import { createCorsair } from 'corsair/core';
import { expo } from '@corsair-dev/expo';

const app = createCorsair({
  plugins: [expo({
    key: process.env.EXPO_API_KEY,
  })],
});
const result = await app.expo.api.account.current({});
```

Enable enhanced push security for each project. Send up to 100 messages for one project per request. A ticket means Expo accepted a message. Save successful ticket IDs, check receipts later and stop sending to devices reported as unregistered. The GraphQL reads use the queries in [EAS CLI](https://github.com/expo/eas-cli/tree/main/packages/eas-cli/src/graphql/queries). [Dispatch a workflow](https://docs.expo.dev/eas/workflows/rest-api/) with its file name and Git ref. [Simulator sessions](https://docs.expo.dev/eas/simulators/reference/rest-api/) consume usage until stopped. Set a duration limit and always call simulators.stop in cleanup. For simulator sessions, pass data.nextCursor as cursor on the next request. For builds, advance offset by the number returned. Open the build in the Expo dashboard for logs and artifacts. Links may grant access, so this integration omits them. Deduplicate Build and Submit events by ID and status. Configure [EAS webhooks](https://docs.expo.dev/eas/webhooks/) with a unique secret per receiver. Save it as `webhook_signature` or use `webhookSecret` locally. Expo signs the raw body with HMAC-SHA1. Deduplicate by ID. Events exclude artifact links and submission details.

[API reference](https://docs.expo.dev/push-notifications/sending-notifications/)

| Operation | Risk | Purpose |
| --- | --- | --- |
| `account.current` | read | Read the current actor and the account names to use with projects.list. |
| `projects.get` | read | Read a project by EAS project ID. |
| `builds.get` | read | Read the state of a build. Includes failure details and the build profile. Open the Expo project dashboard for logs and artifacts. |
| `builds.list` | read | List builds by project with a zero-based offset. Includes failure details and the build profile. Open the Expo project dashboard for logs and artifacts. |
| `push.send` | destructive | Send up to 100 push notifications, counting each recipient. Check each ticket for delivery errors. |
| `push.receipts` | read | Check receipt status for up to 1,000 ticket IDs. |
| `workflows.dispatch` | destructive | Dispatch a workflow at a Git ref. |
| `workflows.get` | read | Check the status and jobs of one workflow run. |
| `simulators.create` | destructive | Create a metered simulator session. For iOS only, network capture can record sensitive request data. Open the returned url with /preview appended. |
| `simulators.get` | read | Inspect a session without remote connection credentials. |
| `simulators.list` | read | List sessions for one project. Pass data.nextCursor as cursor on the next request. |
| `simulators.stop` | destructive | Stop a simulator session. |
| `projects.list` | read | Find project IDs using the account name, offset and limit. |
| `channels.list` | read | List recent update channels for a project. |
| `submissions.list` | read | List recent submissions for a project. |
| `workflows.listRuns` | read | List workflow runs. If pageInfo.hasNextPage is true, pass pageInfo.endCursor as after. |
| `builds.cancel` | destructive | Cancel a running build. |
| `workflows.cancel` | destructive | Cancel a running workflow run. |
