# Vast.ai for Corsair

Rent GPUs on Vast.ai: search offers, run and stop instances, move files, manage templates, volumes, serverless endpoints and billing, and offer your own machines.

## Connect

Open cloud.vast.ai/manage-keys, choose New, give the key a name and copy it. Vast.ai shows a key only once. A key can be limited to parts of the account.

Install `@corsair-dev/vastai` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { vastai } from '@corsair-dev/vastai';

const corsair = createCorsair({
  plugins: [
    vastai({
      key: process.env.VASTAI_API_KEY,
    }),
  ],
});

const result = await corsair.vastai.api.offers.search({"gpu_name": {"eq": "RTX 4090"}, "verified": {"eq": true}, "order": [["dph_total", "asc"]], "limit": 5});
```

## Good to know

Rentals cost money until they are destroyed, and a stopped instance still pays for its disk. GPU names have a space, such as RTX 4090. Times are Unix seconds unless a field says otherwise. Operations of machines are for people who offer machines on Vast.ai. If you receive events at your own address without Hub, make the webhook in Vast.ai, which shows its signing secret once, and store that secret as webhook_signature. Without it every event is refused.

[Vast.ai API reference](https://docs.vast.ai/api-reference/introduction)
