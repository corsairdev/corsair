# Aiven for Corsair

Manage Aiven projects, services, Kafka topics, private networks, integrations and organization access.

In the Aiven console, open your profile, select Authentication, and create an expiring token with the required project permissions. Start with organizations.list, then call organizations.listProjects and pass project_name as project to services.list. Service creation and scaling can start billing. Use services.get to check state before retrying. Reads keep nonsecret tuning settings. They omit connection strings, credentials and endpoint_config. Save the password returned when creating a service user. Later reads omit it. Use the tag PATCH operations for partial edits.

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
