# Plane for Corsair

Plan projects, update work items, manage cycles and receive signed workspace events with Plane REST API v2.

## Connect

Copy a personal access token from Profile Settings and paste your Plane address. Use https://app.plane.so for Cloud or a self-hosted server with REST API v2. Keep the workspace slug from the URL, for example engineering in /engineering/projects/.

Install `@corsair-dev/plane` and `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { plane } from '@corsair-dev/plane';

const app = createCorsair({ plugins: [plane({
  key: process.env.PLANE_API_KEY,
  baseUrl: process.env.PLANE_BASE_URL,
})] });
const result = await app.plane.api.users.getCurrent({});
```

Verify your connection with users.getCurrent. Pass slug to projects.list, then project_id to workItems.list. Use offset or cursor from the next field and keep the same pagination mode. Use Workspace settings → Webhooks to add a v2 webhook. Use roles.list, audiences.list, workspaceStates.list and workspaceWorkItemTypes.list for workspace IDs. Attachment uploads support same-site and Amazon S3 form targets. Deduplicate by event_id across retries. Automatic subscription requires a workspace slug as resource. For OAuth, set baseUrl to the server registered with your app. The read and write scopes cover reads and changes respectively. Project worklog summaries also need projects.work_items.worklogs:read.

[API reference](https://developers.plane.so/api-reference/v2/introduction)

Paste your installation URL or a Plane workspace page, with or without a trailing slash. For example, https://tracker.example.org/tools/ and https://tracker.example.org/tools/acme/browse/WEB-12/ both use https://tracker.example.org/tools as the server root.
