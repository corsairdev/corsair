# GLPI for Corsair

Run the help desk and the inventory on your own GLPI server: work on tickets, changes and problems, look up computers, software, contracts and people, manage projects and the knowledge base, and get events when tickets change.

## Connect

An administrator first switches the API on under Setup > General > API ("Enable API"), then adds a client under Setup > OAuth Clients with the grant type Password and the scope api. Enter its client ID and client secret with the username and password of the GLPI account Corsair should act as. The server address is the one you open GLPI at, such as https://glpi.example.org. Corsair has to reach it over HTTPS, from the internet unless you run Corsair yourself.

Install `@corsair-dev/glpi` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { glpi } from '@corsair-dev/glpi';

const corsair = createCorsair({
  plugins: [
    glpi({
      baseUrl: process.env.GLPI_BASE_URL,
      clientId: process.env.GLPI_CLIENT_ID,
      clientSecret: process.env.GLPI_CLIENT_SECRET,
      username: process.env.GLPI_USERNAME,
      key: process.env.GLPI_API_KEY,
    }),
  ],
});

const result = await corsair.glpi.api.tickets.list({"filter": [{"field": "status.id", "op": "eq", "value": 1}, {"field": "urgency", "op": "gte", "value": 4}], "sort": "date_creation", "order": "desc", "limit": 20});
```

## Good to know

Made for GLPI 11.0.7 and later. Corsair sees and changes what the GLPI account may, so an account of its own with a fitting profile is best. If your GLPI refuses passwords for people with a second factor, that account must not have one.

The API works in the default entity and profile of that account, in the entities below that one, and lists leave out the rest without a word. active_entities in session.get names them.

Records point to each other by id. Lists leave out what is in the trash and templates. Changes to tickets, changes, problems and projects can send emails, as the notifications of your GLPI are set up, so those operations are marked as destructive.

Times are in the time zone of the server, which session.get shows. GLPI takes them without a zone. A time or date that is set cannot be emptied over the API, only changed.

For events, Corsair adds the webhooks in GLPI itself, for which the account needs the right to change the setup. GLPI sends them about once a minute.

The API has no upload of files, does not say which tickets a person is assigned to in a filter, and does not show group members. In your own code you can also sign people in with OAuth: add the grant type Authorization code and your redirect URL to the client, and set authType to oauth_2.

[GLPI API reference](https://help.glpi-project.org/documentation/modules/configuration/general/api)
