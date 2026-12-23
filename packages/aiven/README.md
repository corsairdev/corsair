# Aiven for Corsair

Manage Aiven projects, services, Kafka topics, private networks, integrations and organization access.

In the Aiven console, open your profile, select Authentication, and create an expiring token with the required project permissions. Start with organizations.list, then call organizations.listProjects and pass project_name as project to services.list. Service creation and scaling can start billing. Use services.get to check state before retrying. Reads omit connection strings, user_config and integration configuration because they can contain secrets. Use the tag PATCH operations for partial edits. For your own registered OAuth client, check the scopes in each operation. The public MCP registration profile does not advertise the full REST scope set.

Install with `pnpm add corsair @corsair-dev/aiven zod`.

```ts
import { createCorsair } from 'corsair/core';
import { aiven } from '@corsair-dev/aiven';

const client = createCorsair({
  plugins: [aiven({ key: process.env.AIVEN_API_KEY })],
});
const result = await client.aiven.api.organizations.list({});
```

Store credentials on the account for multi-tenant use. Factory options apply only to the implicit default account.

[API reference](https://api.aiven.io/doc/openapi.json)
