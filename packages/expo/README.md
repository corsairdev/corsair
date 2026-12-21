# @corsair-dev/expo

Read Expo projects and EAS builds, send push notifications, check delivery receipts and verify signed EAS Build and Submit events.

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

Enable enhanced push security for each project. Send up to 100 messages for one project per request. A ticket means Expo accepted a message. Save successful ticket IDs, check receipts later and stop sending to devices reported as unregistered. The GraphQL reads use the queries in [EAS CLI](https://github.com/expo/eas-cli/tree/main/packages/eas-cli/src/graphql/queries). Configure [EAS webhooks](https://docs.expo.dev/eas/webhooks/) with a unique secret per receiver. Save it as `webhook_signature` or use `webhookSecret` locally. Expo signs the raw body with HMAC-SHA1. Deduplicate by ID. Events exclude artifact links and submission details.

[API reference](https://docs.expo.dev/push-notifications/sending-notifications/)

| Operation | Risk | Purpose |
| --- | --- | --- |
| `account.current` | read | Verify the account or robot behind the token. |
| `projects.get` | read | Read a project by EAS project ID. |
| `builds.get` | read | Read the state of a build. |
| `builds.list` | read | List builds by project with a zero-based offset. |
| `push.send` | destructive | Send a batch of notifications for a single project. |
| `push.receipts` | read | Check receipt status for up to 1,000 ticket IDs. |
