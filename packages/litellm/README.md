# LiteLLM for Corsair

Run your own LiteLLM proxy: virtual keys, teams, users, customers, models, budgets, tags, access groups, fallbacks, guardrails and prompts, and see what is spent, by whom and on which model.

## Connect

Use the master key of your LiteLLM proxy, or a virtual key of a user with the role Proxy Admin. The server address is the one your apps call, such as https://llm.example.org. Corsair has to reach it over HTTPS from the internet.

Install `@corsair-dev/litellm` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { litellm } from '@corsair-dev/litellm';

const corsair = createCorsair({
  plugins: [
    litellm({
      baseUrl: process.env.LITELLM_BASE_URL,
      key: process.env.LITELLM_API_KEY,
    }),
  ],
});

const result = await corsair.litellm.api.spend.getDaily({"start_date": "2026-12-14", "end_date": "2026-12-20"});
```

## Good to know

Tested with LiteLLM 1.115.1. The proxy needs a database for all of this, and STORE_MODEL_IN_DB for models, guardrails, prompts and fallbacks. A key without an admin role sees only its own data. Secrets never come back: a virtual key goes by its id, the hash that keys.list gives, and provider keys, passwords and headers are left out of every reply. Money is in US dollars. Limits left at null mean no limit, and an empty list of models means every model, so the operations here ask for both. Actions that need a LiteLLM Enterprise licence, such as organizations, projects, spend reports, audit logs and key rotation, are not covered.

[LiteLLM API reference](https://docs.litellm.ai/docs/simple_proxy)
