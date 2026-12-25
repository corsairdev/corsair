# Krisp for Corsair

Read meeting transcripts, notes and action items from Krisp, and send recordings in for transcription.

## Connect

In Krisp, open Settings > Integrations, find API and click Create. Give the key Read and Write access and copy it, as Krisp shows it once. API keys need a Core, Advanced or Trial plan.

Install `@corsair-dev/krisp` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { krisp } from '@corsair-dev/krisp';

const corsair = createCorsair({
  plugins: [
    krisp({
      key: process.env.KRISP_API_KEY,
    }),
  ],
});

const result = await corsair.krisp.api.meetings.list({"limit": 10});
```

## Good to know

meetings.list gives titles and times. Ask meetings.get for `fields: "title,transcript,notes"` to read what was said. A meeting that is still being processed answers 409, so try again later. recordings.import takes an audio or video file, and recordings.getImportStatus tells when its meeting is ready. A key sees only what its owner sees in Krisp. Krisp Work webhooks carry no signature, so this plugin does not receive them.

[Krisp API reference](https://meeting-api-docs.krisp.ai/docs/getting-started)
