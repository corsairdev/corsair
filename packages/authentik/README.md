# authentik for Corsair

Run your authentik: find, add and lock users, end sessions, manage groups, roles and access to applications, set up OpenID Connect, SAML and proxy sign-ins, invite people, and look into events, tasks and certificates.

## Connect

You need the address you open authentik at, such as https://auth.example.org, and an API token. In authentik, open the admin interface, then Directory, Tokens and App passwords, and make a new token. Pick a user and API Token as the intent. So that it keeps working, turn Expiring off, or remember the day it ends. Then copy the token with the button in its row. An app password does not work here. The token can do what its user can: one of a user in authentik Admins may do everything. A service account of its own with a role that has only the rights you want keeps it smaller. Corsair has to reach the server over HTTPS, and Corsair Cloud reaches it from the internet.

Install `@corsair-dev/authentik` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { authentik } from '@corsair-dev/authentik';

const corsair = createCorsair({
  plugins: [
    authentik({
      baseUrl: process.env.AUTHENTIK_BASE_URL,
      key: process.env.AUTHENTIK_API_KEY,
    }),
  ],
});

const result = await corsair.authentik.api.users.list({"search": "kim", "limit": 10});
```

## Good to know

Made for authentik 2026.5 and later on your own server. The user the token belongs to is protected: it cannot be disabled, deleted or taken out of its groups and roles here, since that could end the connection. A group or user that is all that keeps an application closed is not deleted, because authentik would then let everybody in. applications.create opens an application to everybody until applications.addAccess names who may. Tokens, client secrets, private keys, recovery links and the ids of invitations never come back; invitations.getLink gives the link of one. Policies and mappings can be read and tested but not written, since they are Python that runs on the server. authentik does not sign the notifications it sends to webhooks, so there are no triggers.

[authentik API reference](https://api.goauthentik.io/)
