# Plunk for Corsair

Send emails and campaigns, keep contacts and segments, and build email workflows with Plunk.

## Connect

In Plunk, open Settings, then API Keys, and create a secret key. Give it only the permissions you need. Leave the server address empty for useplunk.com. For your own Plunk server, enter the address of its API, such as https://api.mail.example.org. Corsair has to be able to reach it over HTTPS.

Install `@corsair-dev/plunk` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { plunk } from '@corsair-dev/plunk';

const corsair = createCorsair({
  plugins: [
    plunk({
      baseUrl: process.env.PLUNK_BASE_URL,
      key: process.env.PLUNK_API_KEY,
    }),
  ],
});

const result = await corsair.plunk.api.contacts.list({"search": "example.org", "status": "subscribed"});
```

## Good to know

A key belongs to one project. A key with limited permissions is told which one is missing. The sender of an email has to be on a verified domain. Plunk forbids cold email, so write only to people who agreed to it. Changing contacts can move them in and out of segments, and workflows that listen to that start. Plunk does not sign the webhooks its workflows send, so this plugin has no triggers.

[Plunk API reference](https://docs.useplunk.com/api-reference)
