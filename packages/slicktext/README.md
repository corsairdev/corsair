# SlickText for Corsair

Run text message marketing with SlickText: contacts, lists, campaigns, keywords, links, workflows and the shared inbox.

## Connect

In SlickText, click the dots beside your name at the bottom left, then Settings > API & Webhooks > API Keys > Create API Key. SlickText shows the key only once, so copy it right away.

Install `@corsair-dev/slicktext` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { slicktext } from '@corsair-dev/slicktext';

const corsair = createCorsair({
  plugins: [
    slicktext({
      key: process.env.SLICKTEXT_API_KEY,
    }),
  ],
});

const result = await corsair.slicktext.api.contacts.list({"opt_in_status": "subscribed", "limit": 50});
```

## Good to know

A key belongs to one brand, and brand_id can be left out: the plugin then looks it up with one more request. Accounts at www.slicktext.com/dashboard use the old API and do not work here. Lists give 50 entries at a time; go on with offset while pagingData.hasMore is true or, when a reply has no pagingData, until a page is empty. Filters match exactly. Contacts have one of four opt-in statuses, and only subscribed ones get campaigns, so subscribing has operations of its own. A campaign goes to lists and segments. campaigns.createDraft only saves it, and campaigns.send texts everyone at once. Values of your own contact fields go into custom_fields by internal_name. To receive events, create a webhook under Settings > API & Webhooks > Webhooks, choose the events, and enter the secret of that webhook as webhook_signature.

[SlickText API reference](https://api.slicktext.com/docs/v2/overview)
