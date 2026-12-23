# Strapi for Corsair

Read, publish and update Strapi documents and manage files and folders in the Media Library.

On Strapi 5.68 or later, open Settings > API Tokens and create a Content API token. Grant the upload plugin permission to list files for the connection check, plus the actions you want on each content type. Use the default /api prefix. Paste your site or admin URL, including any installation subpath. Use the plural API ID for collections and the singular ID for single types. Collection operations take documentId, not the numeric database id. Writes publish by default. Use status draft only with Draft & Publish enabled. Populate relations explicitly. Replacing a component array or a relation set drops omitted items. Use media.listPage for large libraries.

Install with `pnpm add corsair @corsair-dev/strapi zod`.

```ts
import { createCorsair } from 'corsair/core';
import { strapi } from '@corsair-dev/strapi';

const client = createCorsair({
  plugins: [strapi({ key: process.env.STRAPI_API_KEY, baseUrl: process.env.STRAPI_BASE_URL })],
});
const result = await client.strapi.api.media.listPage({"pagination":{"page":1,"pageSize":1}});
```

Store credentials on the account for multi-tenant use. Factory options apply only to the implicit default account.

[API reference](https://docs.strapi.io/cms/api/rest)
