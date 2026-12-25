# Firefly III for Corsair

Work with the money you keep track of in your own Firefly III: record and correct withdrawals, deposits and transfers, see what was spent on what, and look after budgets, bills, piggy banks, categories, tags, rules and recurring transactions.

## Connect

In Firefly III, open Options > Profile > OAuth and create a personal access token for Corsair. The server address is the one you open Firefly III at, such as https://firefly.example.org. Corsair has to reach your own server over HTTPS, with a certificate it can check. For Corsair Cloud, that means from the internet, so a server at home or inside a company network needs a tunnel or an HTTPS proxy.

Install `@corsair-dev/fireflyiii` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { fireflyiii } from '@corsair-dev/fireflyiii';

const corsair = createCorsair({
  plugins: [
    fireflyiii({
      baseUrl: process.env.FIREFLYIII_BASE_URL,
      key: process.env.FIREFLYIII_API_KEY,
    }),
  ],
});

const result = await corsair.fireflyiii.api.insights.expenses({"by": "category", "start": "2027-01-01", "end": "2027-01-31"});
```

## Good to know

Made for Firefly III 6.7 and later. The token can do what its user can. Firefly III only keeps the books: nothing here moves money at a bank. Amounts are text such as 12.50, in the currency that currency_code names. A transaction (transactionId) holds one or more splits (transaction_journal_id), and the two kinds of id are not the same. Fields without a value are left out of a reply. A change of splits, piggy bank accounts or a recurring transaction reads the record first and sends it back whole, so a change someone else makes at that very moment can be undone. Users, settings of the server, bulk moves and the deletion of all data are not offered. Triggers need webhooks to be switched on in the server (ALLOW_WEBHOOKS).

[Firefly III API reference](https://docs.firefly-iii.org/)
