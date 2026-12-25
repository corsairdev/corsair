# Dolibarr for Corsair

Run your own Dolibarr ERP and CRM: look up customers, contacts, products and stock, write proposals, orders and invoices, book payments, plan projects and tasks, and follow tickets, expense reports, leave requests and members.

## Connect

An administrator first switches the API on in Dolibarr under Home > Setup > Modules ("API / Web services (REST server)"). Then open the user Corsair should act as, choose Modify, generate a key in the field "Key for API" and save. The server address is the one you open Dolibarr at, such as https://erp.example.org. Corsair has to reach it over HTTPS, from the internet unless you run Corsair yourself.

Install `@corsair-dev/dolibarr` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { dolibarr } from '@corsair-dev/dolibarr';

const corsair = createCorsair({
  plugins: [
    dolibarr({
      baseUrl: process.env.DOLIBARR_BASE_URL,
      key: process.env.DOLIBARR_API_KEY,
    }),
  ],
});

const result = await corsair.dolibarr.api.invoices.list({"filter": [{"field": "status", "op": "eq", "value": 1}, {"field": "date_lim_reglement", "op": "lt", "value": "2026-12-25"}], "sort": "date_lim_reglement", "limit": 20});
```

## Good to know

Made for Dolibarr 24.0.2 and later; the files of interventions can be listed from 24.0.4 on. Older versions lack a part of it. Corsair sees and changes what the user of the key may, so a user of its own with fitting permissions is best. Only the parts of Dolibarr whose modules are switched on answer.

Proposals, orders and invoices start as drafts. A draft can be changed and has a number such as (PROV12); validating it gives the final number. Each change of state reads the record first: when it is in that state already nothing is sent and changed is false, and from any other state than the text names it is refused. Prices are without tax unless the field says otherwise, and in the main currency of your Dolibarr. A document in another currency has its totals in that currency too, in the fields that start with multicurrency.

Dolibarr does not hold back a second call: two at the same moment can both be booked, and changes of one line at the same time overwrite each other. Your Dolibarr can also be set up so that one step starts another, such as an order from a signed proposal; the operations say where.

Records name each other by id. Replies show the fields that hold something. Dolibarr removes HTML and double quotes from most texts, but keeps simple HTML in notes and descriptions.

Dolibarr can email people about what happens to a record, as your notifications are set up. Operations that can cause such an email are marked as destructive.

Days are read for a server in a time zone from UTC-10 to UTC+13. A few fields give a time as text in the time zone of the server, which their descriptions say.

The webhooks of Dolibarr are not signed, so there are no events. Setup, permissions, passwords and salaries are left out on purpose.

[Dolibarr API reference](https://wiki.dolibarr.org/index.php?title=Module_Web_Services_API_REST_(developer))
