# Bitrise for Corsair

Manage Bitrise apps and pipelines, trigger builds, inspect logs and artifacts, and maintain workspace permissions and secret names.

Create a personal access token under Account settings or use a workspace API token with app listing permission. Supply the token alone without a Bearer prefix. Use apps.list to find an app slug. For paginated responses pass paging.next as next. A build or rebuild can consume credits. Use builds.get and builds.getLog to inspect a run before trying again. Secret operations expose names and flags only. Use builds.downloadLog and artifacts.download to fetch files without exposing the temporary URLs. Credentials and private signing files stay outside replies.

The archived build endpoint returns the first 1,000 results in a time range. Use narrower after and before windows to retrieve more records.

Install with `pnpm add corsair @corsair-dev/bitrise zod`.

```ts
import { createCorsair } from 'corsair/core';
import { bitrise } from '@corsair-dev/bitrise';

const client = createCorsair({
  plugins: [bitrise({ key: process.env.BITRISE_API_KEY })],
});
const result = await client.bitrise.api.apps.list({});
```

Store credentials on the account for multi-tenant use. Factory options apply only to the implicit default account.

[API reference](https://api-docs.bitrise.io/docs/swagger.json)
