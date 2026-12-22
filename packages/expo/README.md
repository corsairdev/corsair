# @corsair-dev/expo

Dispatch Expo workflows, manage simulator sessions, inspect EAS builds, send push notifications and receive signed Build and Submit events.

Install with `pnpm add corsair @corsair-dev/expo zod`.

Create an Expo access token under account settings, Access Tokens. Use a robot account with the roles needed for your projects.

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

Enable enhanced push security for each project. Send up to 100 messages for one project per request. A ticket means Expo accepted a message. Save successful ticket IDs, check receipts later and stop sending to devices reported as unregistered. The GraphQL reads use the queries in [EAS CLI](https://github.com/expo/eas-cli/tree/main/packages/eas-cli/src/graphql/queries). [Dispatch a workflow](https://docs.expo.dev/eas/workflows/rest-api/) with its file name and Git ref. [Simulator sessions](https://docs.expo.dev/eas/simulators/reference/rest-api/) consume usage until stopped. Set a duration limit and always call simulators.stop in cleanup. For simulator sessions, pass data.nextCursor as cursor on the next request. For builds, advance offset by the number returned. Configure [EAS webhooks](https://docs.expo.dev/eas/webhooks/) with a unique secret per receiver. Save it as `webhook_signature` or use `webhookSecret` locally. Expo signs the raw body with HMAC-SHA1. Deduplicate by ID. Events exclude artifact links and submission details.

[API reference](https://docs.expo.dev/push-notifications/sending-notifications/)

| Operation | Risk | Purpose |
| --- | --- | --- |
| `account.current` | read | Verify the account or robot behind the token. |
| `projects.get` | read | Read a project by EAS project ID. |
| `builds.get` | read | Read the state of a build. |
| `builds.list` | read | List builds by project with a zero-based offset. |
| `push.send` | destructive | Send a batch of notifications for a single project. |
| `push.receipts` | read | Check receipt status for up to 1,000 ticket IDs. |
| `workflows.dispatch` | destructive | Dispatch a workflow at a Git ref. |
| `workflows.get` | read | Check the status and jobs of one workflow run. |
| `simulators.create` | destructive | Create a metered simulator session. |
| `simulators.get` | read | Inspect a session without remote connection credentials. |
| `simulators.list` | read | List sessions for one project. Pass data.nextCursor as cursor on the next request. |
| `simulators.stop` | destructive | Stop a simulator session. |
