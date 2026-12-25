# e-conomic for Corsair

Work in e-conomic, the accounting system from Visma: customers, suppliers and products, draft and booked invoices, orders, quotes, journals, ledger entries, projects, time and subscriptions.

## Connect

Two tokens are needed. The app secret token belongs to your app: sign in at e-conomic.com/developer and create an app with the roles it needs, such as Sales or Bookkeeping. The agreement grant token belongs to the company whose books you open: use the installation URL of the app, sign in to e-conomic, allow the app and copy the token that is shown.

Install `@corsair-dev/economic` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { economic } from '@corsair-dev/economic';

const corsair = createCorsair({
  plugins: [
    economic({
      key: process.env.ECONOMIC_API_KEY,
      appSecretToken: process.env.ECONOMIC_APP_SECRET_TOKEN,
    }),
  ],
});

const result = await corsair.economic.api.customers.list({"filter": "name$like:Joe"});
```

## Good to know

A draft can be changed; booking puts it in the ledger for good. draftInvoices.book gives an invoice its final number and can send it to the customer, journals.book books a whole journal. Most updates replace the record, so read it first and send all of it back: a value that is left out is emptied. Records of the newer API carry objectVersion, and an update is refused when somebody changed the record since. A list gives a cursor for the next page; the older lists count pages with skippages and pagesize. An app sees only what its roles allow. The API terms allow passing data to third parties only with the consent of the user, and no training of AI models with it.

[e-conomic API reference](https://apis.e-conomic.com)
