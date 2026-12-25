# Vikunja for Corsair

Work with projects and tasks on your own Vikunja server or on Vikunja Cloud: create, find, assign, label, move and comment on tasks, and manage projects, kanban boards, sharing, teams and webhooks.

## Connect

In Vikunja, open Settings > API Tokens, make a token, and choose the permissions it should have. The server address is the one you open Vikunja at, such as https://vikunja.example.org, or https://app.vikunja.cloud for Vikunja Cloud. Corsair has to reach your own server over HTTPS, from the internet unless you run Corsair yourself.

Install `@corsair-dev/vikunja` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { vikunja } from '@corsair-dev/vikunja';

const corsair = createCorsair({
  plugins: [
    vikunja({
      baseUrl: process.env.VIKUNJA_BASE_URL,
      key: process.env.VIKUNJA_API_KEY,
    }),
  ],
});

const result = await corsair.vikunja.api.tasks.list({"filter": "done = false && due_date < now+7d", "sort_by": ["due_date"], "per_page": 20});
```

## Good to know

Made for Vikunja 2.9 and later. An older server has no trash, so deleting there is final. The token acts as the person who made it and only where its permissions allow; Vikunja answers a missing permission the same way as a wrong token. A date of 0001-01-01T00:00:00Z in a reply means no date. Descriptions and comments are HTML; set format to markdown to read or write Markdown. A saved filter also appears as a project with a negative id. Time entries, subscriptions and personal settings are not covered, because Vikunja does not let API tokens reach them. To receive events, make a webhook for a project with webhooks.create or in the project settings, give it a secret, and enter the same secret as webhook_signature.

[Vikunja API reference](https://vikunja.io/docs/api-documentation/)
