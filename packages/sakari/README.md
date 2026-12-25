# Sakari for Corsair

Text customers with Sakari: contacts, messages, campaigns, automatic replies, drip campaigns, workflows, forms, meetings and calls.

## Connect

In Sakari Hub (hub.sakari.io), click the cog at the top right to open Account Details and go to API Credentials. If there are none yet, click Request Credentials. Copy the account id, the Client ID and the Client Secret.

Install `@corsair-dev/sakari` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { sakari } from '@corsair-dev/sakari';

const corsair = createCorsair({
  plugins: [
    sakari({
      key: process.env.SAKARI_API_KEY,
      clientId: process.env.SAKARI_CLIENT_ID,
      accountId: process.env.SAKARI_ACCOUNT_ID,
    }),
  ],
});

const result = await corsair.sakari.api.contacts.list({"firstName": "Chris", "limit": 25});
```

## Good to know

Give the account id with the credentials, or leave it out when they reach one account only; accounts.list shows the ids. Write mobile numbers in the international form, such as +13125550123. Lists return a part at a time: go on with offset while pagination.hasNext is true. A contact is texted with messages.send, everyone with a tag with messages.sendToTags, and everyone on a list with campaigns.createAndSend. Lists and groups are made in Sakari; the ids are in the contacts, conversations and campaigns that use them. Drip campaigns and event types are created switched off, and each has an operation that starts it. A workflow starts with workflows.publish. Sending uses the balance, which accounts.getBalance shows.

[Sakari API reference](https://developer.sakari.io)
