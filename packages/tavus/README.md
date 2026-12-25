# Tavus for Corsair

Build AI people who talk on video: give them a face, a voice, knowledge and tools, start live conversations or send them into a meeting, read the transcripts, and make videos from a script.

## Connect

In the PAL Maker of Tavus (maker.tavus.io/dev), open API Key, click Create New Key and copy the key. Leave the allowed IP addresses empty.

Install `@corsair-dev/tavus` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { tavus } from '@corsair-dev/tavus';

const corsair = createCorsair({
  plugins: [
    tavus({
      key: process.env.TAVUS_API_KEY,
    }),
  ],
});

const result = await corsair.tavus.api.conversations.get({"conversation_id": "c123456", "verbose": true});
```

## Good to know

A PAL is an AI person: a prompt, a voice, knowledge and tools. Conversations and videos spend the minutes of your plan, and what goes beyond it can be charged on top by itself. conversations.create starts one that is live at once, unless test_mode is true, and conversations.joinMeeting sends the PAL into a real meeting. Making a face or a voice copies a real person: Tavus asks for the explicit, informed consent of that person and allows nobody under 18. It also wants people to be told clearly that they talk to an AI. Keys, header values and the paths of addresses that PALs and tools hold are left out of replies. To receive events, the address of your server is saved on one PAL, which has room for one address. The signature of an event carries no time, so use event, conversationId and timestamp together to drop repeats.

[Tavus API reference](https://docs.tavus.io/api-reference/overview)
