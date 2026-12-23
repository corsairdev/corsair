# OpenProject for Corsair

Plan projects, change work packages, upload attachments and log time on an OpenProject server.

## Connect

Use OpenProject Cloud or your own server with API v3. Some operations require a newer server. The API reference targets 17.9. Copy your token from My account → Access tokens. Paste the site URL, including any installation prefix. For OAuth, register a confidential application with the api_v3 scope on the same server and pass its baseUrl to the plugin.

Install `@corsair-dev/openproject` and `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { openproject } from '@corsair-dev/openproject';

const app = createCorsair({ plugins: [openproject({
  key: process.env.OPENPROJECT_API_KEY,
  baseUrl: process.env.OPENPROJECT_BASE_URL,
})] });
const result = await app.openproject.api.users.get({"id":"me"});
```

The connection reads users.get with id me. List projects with projects.list. Use offset (page number) and pageSize to paginate, and JSON strings for filters and sortBy. A work package needs a subject and links for its project and type. Read lockVersion before editing. Changes can email watchers. Configure webhooks with a signing secret in Administration → API and webhooks. The signature has no timestamp. Deduplicate updates by resource ID and version.

[API reference](https://www.openproject.org/docs/api/)

A trailing slash marks the exact installation root. For example, https://example.org/home/ keeps the /home path. When pasting a browser page, omit its final slash so the plugin can remove the page suffix.

Register a separate OAuth app configuration for each installation. A saved account address must match that configured server, including its installation path.
