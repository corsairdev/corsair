# Zammad for Corsair

Work on support tickets in Zammad: search, create, answer and merge them, and manage customers, organizations, time, checklists, automations and the knowledge base.

## Connect

In Zammad, open your profile (bottom left), then Token Access, then Create. Choose the permissions the token may use, such as ticket.agent, and copy it. An administrator may first have to turn on Token Access under System > API. The server address is the one you open Zammad at, such as https://example.zammad.com.

Install `@corsair-dev/zammad` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { zammad } from '@corsair-dev/zammad';

const corsair = createCorsair({
  plugins: [
    zammad({
      baseUrl: process.env.ZAMMAD_BASE_URL,
      key: process.env.ZAMMAD_API_KEY,
    }),
  ],
});

const result = await corsair.zammad.api.tickets.search({"query": "state.name:open", "per_page": 20});
```

## Good to know

Made for Zammad 7.3 and later. A token acts as the person who made it, within the permissions chosen for it. A ticket has an id and a number, and nearly every operation wants the id. Entries added with articles.addNote stay internal, articles.addPublic shows them to the customer, and articles.sendEmail and tickets.createWithEmail send email. Triggers of the account can still email the customer after any change. Your own fields go into custom_fields by their internal name, which objects.list shows. To receive events, create a webhook with a signature token under Manage > Webhook, use it in a trigger, and enter the same token as webhook_signature. Your own Zammad server can also sign people in with OAuth: add an application under System > API and set authType to oauth_2, with the address of that server as baseUrl.

[Zammad API reference](https://docs.zammad.org/en/latest/api/intro.html)
