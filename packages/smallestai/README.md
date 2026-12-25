# Smallest AI for Corsair

Build AI voice agents that phone people: change what they say, start calls and campaigns, read transcripts and recordings, manage numbers and knowledge bases, and turn text into speech and speech into text.

## Connect

In Smallest AI, open API Keys, click Create API key and keep Full access. A restricted key works for the products you tick. The key can do what the person who made it may do: phone lines and limits need an Owner or Admin.

Install `@corsair-dev/smallestai` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { smallestai } from '@corsair-dev/smallestai';

const corsair = createCorsair({
  plugins: [
    smallestai({
      key: process.env.SMALLESTAI_API_KEY,
    }),
  ],
});

const result = await corsair.smallestai.api.calls.list({"limit": 20});
```

## Good to know

calls.start, calls.startTest and campaigns phone real people and spend credits: check the numbers, and that these people agreed to be called by an AI voice and to be recorded. Smallest AI keeps no calling hours: a campaign calls at whatever time it is there, and its retries follow by themselves. Numbers in calls.listDoNotCall are not to be called. What an agent says is kept on branches: drafts.save writes a draft, drafts.publish makes it a revision, and on the live branch that changes the next calls. Header values and signing secrets are left out of replies, and of the addresses that tools, agents and webhooks call only the server is shown. To receive events, open Configure > Webhooks in Smallest AI, add the address of your server as an endpoint, subscribe your agents to it, and save its signing secret as webhookSecret. Use the id of an event to drop repeats: the older X-Signature carries no time. The [Prohibited Use Policy](https://smallest.ai/prohibited-use-policy) of Smallest AI says that its service and what it makes, such as transcripts and audio, may not be used as input for AI from anybody else, so check with Smallest AI before you give them to another AI.

[Smallest AI API reference](https://docs.smallest.ai/api-reference/voice-agents)
