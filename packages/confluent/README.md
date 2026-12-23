# Confluent Cloud for Corsair

Manage Confluent Cloud environments, Kafka clusters, compute pools, service accounts, role bindings and private networks.

In Confluent Cloud, open API keys and create a Cloud management key for a service account with access to list environments. Save the key ID and secret separately. Begin with environments.list. Use page_token from the metadata.next URL for another page. Cloud management credentials do not grant access to Kafka data, Schema Registry subjects or SQL sessions. Creating or scaling clusters, networks and compute pools can incur charges. Use connectors.list with the environment and Kafka cluster IDs. Connector reads omit masked fields and credentials entirely. Do not send the read result back as a replacement. Start from a complete configuration and supply every required secret again. Check the resource status before retrying a change.

Install with `pnpm add corsair @corsair-dev/confluent zod`.

```ts
import { createCorsair } from 'corsair/core';
import { confluent } from '@corsair-dev/confluent';

const client = createCorsair({
  plugins: [confluent({ key: process.env.CONFLUENT_API_KEY, apiSecret: process.env.CONFLUENT_API_SECRET })],
});
const result = await client.confluent.api.environments.list({});
```

Store credentials on the account for multi-tenant use. Factory options apply only to the implicit default account.

[API reference](https://docs.confluent.io/cloud/current/openapi.yaml)
