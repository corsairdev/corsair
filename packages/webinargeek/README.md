# WebinarGeek for Corsair

Run webinars with WebinarGeek: register people, plan broadcasts, and read attendance, questions, polls and results.

## Connect

In WebinarGeek, open Account > Integrations > API and copy the API key. During a free trial, ask WebinarGeek support to switch the API on.

Install `@corsair-dev/webinargeek` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { webinargeek } from '@corsair-dev/webinargeek';

const corsair = createCorsair({
  plugins: [
    webinargeek({
      key: process.env.WEBINARGEEK_API_KEY,
    }),
  ],
});

const result = await corsair.webinargeek.api.webinars.list({"per_page": 10});
```

## Good to know

A webinar has episodes, an episode has broadcasts, and a person registers for a broadcast. Find a broadcast with broadcasts.list, then register someone with broadcasts.subscribe. Lists take page and per_page (up to 1000) and say in pages.total_pages how many there are. To receive events, add a webhook under Account > Integrations > Webhooks, give it a secret, add the triggers you want, and store the same secret as webhook_signature. WebinarGeek first checks the address with a HEAD request, so a route of your own has to answer HEAD with 200 besides taking the POST. WebinarGeek documents only two event names, so every other trigger arrives as activity.received with the name WebinarGeek gave it. Events carry ids only: read the person with subscriptions.get and a question with questionRequests.list. Each delivery has its own id; use it to skip repeats.

[WebinarGeek API reference](https://docs.webinargeek.com/reference/list-all-webinars)
