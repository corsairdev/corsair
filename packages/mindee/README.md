# Mindee for Corsair

Read invoices, receipts, identity papers and other documents with your Mindee models: fields, text, kinds of document, crops and splits.

## Connect

In Mindee, open Settings, then API Keys, and create a key. Copy it right away, as Mindee shows it once. The key works for all models of the organization.

Install `@corsair-dev/mindee` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { mindee } from '@corsair-dev/mindee';

const corsair = createCorsair({
  plugins: [
    mindee({
      key: process.env.MINDEE_API_KEY,
    }),
  ],
});

const result = await corsair.mindee.api.models.list({"model_type": "extraction", "name": "invoice"});
```

## Good to know

Works with models made on app.mindee.com, the current platform. Sending a file answers at once with a job. Ask jobs.get until it is Processed, then read the result, or let Mindee send the result to a webhook. A webhook is made on the page of the model in Mindee, where you also copy its signing secret. With one Mindee account for everyone, give it to the plugin as webhookSecret. With an account for each of your customers, save it with the key of that customer as webhook_signature. Then give the id of the webhook in webhook_ids when you send a file. A webhook belongs to one model and has a secret of its own, and a connection holds one secret. So a connection gets the events of one model, and the results of other models are read with the results operations. Mindee sends a result again when your server does not answer with 200, so skip an inferenceId you have seen.

[Mindee API reference](https://docs.mindee.com/integrations/api-reference)
