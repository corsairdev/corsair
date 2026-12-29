# Strapi for Corsair

Read, publish and update Strapi documents and manage files and folders in the Media Library.

On Strapi 5, open Settings > API Tokens. Create a Content API token with permission to list Media Library files for the connection check. Grant content-type-builder read access for schema discovery and draft checks. Use the default /api prefix. Paste your site or admin URL, including any installation subpath. Use the plural API ID for collections and the singular ID for single types. Collection operations take documentId, not the numeric database id. Writes publish by default. Use status draft only with Draft & Publish enabled. Populate relations explicitly. Replacing a component array or a relation set drops omitted items. Use media.listPage for large libraries.

Use contentTypes.list to find the plural or singular API ID and field names. Paged file lists require 5.49 or later. Folder reads require 5.63 or later. For uploads into a selected folder use 5.68 or later. Earlier versions may ignore the folder.

Uploads and replacements accept up to 25 MiB per file. Draft writes check Draft & Publish before saving. If an administrator changes that setting during the request, inspect publicationWarning and the returned document before retrying.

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
