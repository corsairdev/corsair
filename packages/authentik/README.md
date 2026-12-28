# authentik for Corsair

Run your authentik: find, add and lock users, end sessions, manage groups, roles and access to applications, set up OpenID Connect, SAML and proxy sign-ins, invite people, and look into events, tasks and certificates.

## Connect

You need the address you open authentik at, such as https://auth.example.org, and an API token. The token can do what its user can, so make a user for it: in the admin interface of authentik, under Directory, Users, add a service account. To look things up, put it in the group authentik Read-only, which comes with authentik. For changes, give it a role with the rights for just these. The token of a full administrator, such as one of the group authentik Admins, gives the AI control over every login of your company: use one only if you mean that. Then open Directory, Tokens and App passwords, and make a new token with this user and API Token as the intent. So that it keeps working, turn Expiring off, or remember the day it ends. Copy the token with the button in its row. An app password does not work here. Corsair has to reach the server over HTTPS, and Corsair Cloud reaches it from the internet.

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

Made for authentik 2026.5 and later on your own server. 2026.5.9, 2026.8.7 or later is better: they fix critical security holes in authentik itself. The user the token belongs to is protected: it cannot be disabled, deleted or taken out of its groups and roles here, since that could end the connection. So is the last person with full rights. A group or user that is all that keeps an application closed is not deleted, because authentik would then let everybody in. For that the token has to see access rules, and one that sees only some of them can miss others. A user or group that authentik syncs to Google Workspace, Entra or a SCIM app is deleted there too, and so is the account of whoever loses access to an application with a SCIM provider. These ask first, with deleteSyncedAccounts: users.delete, groups.delete, taking parents away in groups.update, the change to match all in applications.update, and applications.addAccess, updateAccess and removeAccess. Nothing else asks: groups.addMember and groups.removeMember do not, and neither does giving a group new parents. With an access rule that is turned around (negate), coming into a group can take access too. applications.create opens an application to everybody until applications.addAccess names who may. Tokens, client secrets, private keys, recovery links and the ids of invitations never come back; invitations.getLink gives the link of one. Attributes are hidden by their names, such as password or api_key: a secret under another name is shown, and so is one that a policy or mapping cuts up or encodes. Policies and mappings can be read and tested but not written, since they are Python that runs on the server. authentik does not sign the notifications it sends to webhooks, so there are no triggers.

[authentik API reference](https://api.goauthentik.io/)
