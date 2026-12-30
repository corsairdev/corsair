# PushPress for Corsair

Run a gym with PushPress: look up members, classes, events, reservations, check-ins and plans, add leads, invite people to events, and follow what happens as events.

## Connect

In PushPress Core, go to Settings > Security & Access, click Add API Key and copy the key.

Install `@corsair-dev/pushpress` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { pushpress } from '@corsair-dev/pushpress';

const corsair = createCorsair({
  plugins: [
    pushpress({
      key: process.env.PUSHPRESS_API_KEY,
      companyId: process.env.PUSHPRESS_COMPANY_ID,
    }),
  ],
});

const result = await corsair.pushpress.api.classes.list({"startsAfter": 1796083200, "order": "ascending", "limit": 25});
```

## Good to know

The API shows most of the gym and changes little: it adds leads and event invitations. Members, plans, classes, bookings and payments are changed in PushPress itself.

customers.create is not silent. PushPress emails the admins of the gym, the lead, and the staff member you assign. If the gym uses PushPress Grow, automatic emails and texts to the lead can follow. For a child, use the phone and the email of a parent.

Dates are seconds since 1970. Lists come in pages of 10 unless you give limit. Go on with page until a page comes back shorter than limit. checkins.listAppointments goes on with next.

Lists of check-ins show the ones that worked. Give result failure for people who were refused at the door.

The people in the replies have a birthday, an address and an emergency contact. Ask only for what you need.

A key that reaches several gyms needs the company ID of one of them.

Sending email, SMS and push messages is not in this plugin, because PushPress keeps that for its own apps.

To receive events on your own server, make the webhook with webhooks.create and save the signing secret from its reply as webhook_signature. Without a database, pass it to the plugin as webhookSecret instead, which works for the default tenant only, and not for calls that name an account. Deliveries without a valid signature are refused.

PushPress signs what an event holds, not its type or its time. Before you act on the type alone, look the record up.

[PushPress API reference](https://www.npmjs.com/package/@pushpress/pushpress)
