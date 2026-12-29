# Onfleet for Corsair

Run deliveries with Onfleet: create and assign tasks, plan routes, follow drivers, and manage orders, recipients, teams and hubs.

## Connect

In the Onfleet dashboard, open Configuration > API & Webhooks and create an API key. Only an administrator with full access can do that.

Install `@corsair-dev/onfleet` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { onfleet } from '@corsair-dev/onfleet';

const corsair = createCorsair({
  plugins: [
    onfleet({
      key: process.env.ONFLEET_API_KEY,
    }),
  ],
});

const result = await corsair.onfleet.api.tasks.list({"from": 1455072025000});
```

## Good to know

A task is one stop: a pickup or a dropoff at a destination, for at most one recipient. It sits in the container of a driver, a team or the organization, and assigning it means moving it there. Drivers are called workers in the API. Times are Unix times in milliseconds unless a field says seconds, and a location is longitude first, then latitude. Task lists give a lastId as long as there may be more: send it back to get the next page. Route optimization takes four steps: optimizations.schedule, optimizations.start, optimizations.getStatus and optimizations.apply. To receive events, copy the webhook secret from Configuration > API & Webhooks > Show Secret into webhook_signature, then add one webhook per trigger there or with webhooks.create. All of them can use the same address. Onfleet first sends a GET request to a new address and expects the value of its check parameter back as plain text, so a handler in your own app must answer that too.

[Onfleet API reference](https://docs.onfleet.com/reference/introduction)
