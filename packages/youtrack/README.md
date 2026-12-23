# YouTrack for Corsair

Search issues, add comments, track time, apply commands and manage YouTrack projects.

## Connect

Use a permanent token from Profile → Account Security. Paste your YouTrack Cloud or self-hosted 2026.4 address, including any installation prefix. Use users.me to verify the connection.

Install `@corsair-dev/youtrack` and `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { youtrack } from '@corsair-dev/youtrack';

const app = createCorsair({ plugins: [youtrack({
  key: process.env.YOUTRACK_API_KEY,
  baseUrl: process.env.YOUTRACK_BASE_URL,
})] });
const result = await app.youtrack.api.users.me({});
```

Use issues.list with a query and fields such as id,idReadable,summary. Without fields, YouTrack often returns only an ID. Use $skip and $top for pages. Use projects.list to find the project ID before issues.create. An edit can notify subscribers. For a confidential OAuth client set baseUrl and serviceId to your installation root and YouTrack service ID from Hub. Use the embedded Hub and register the exact callback. The Webhook Triggers app sends a static token without a body signature, so incoming webhooks are omitted.

[API reference](https://www.jetbrains.com/help/youtrack/devportal/youtrack-rest-api.html)
