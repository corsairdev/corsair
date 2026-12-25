# Windmill for Corsair

Run scripts and flows on your Windmill server, follow their runs, read logs and results, answer approvals, and manage schedules, HTTP routes, variables, resources, folders and members of a workspace.

## Connect

In Windmill, open your user menu > Account settings > Tokens and create a token. It has no admin rights unless you give it those there; managing members, the trash and some settings needs them. The workspace is its id, the short name under Workspace settings. The server address is the one you open Windmill at, such as https://windmill.example.org; for Windmill Cloud it is https://app.windmill.dev. Corsair has to reach it over HTTPS from the internet.

Install `@corsair-dev/windmill` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { windmill } from '@corsair-dev/windmill';

const corsair = createCorsair({
  plugins: [
    windmill({
      baseUrl: process.env.WINDMILL_BASE_URL,
      workspace: process.env.WINDMILL_WORKSPACE,
      key: process.env.WINDMILL_API_KEY,
    }),
  ],
});

const result = await corsair.windmill.api.jobs.list({"status": "failure", "per_page": 10});
```

## Good to know

Tested with Windmill 1.920.0, Community Edition. The token acts as the person who made it, in one workspace; connect again for another workspace. Scripts, flows, schedules, routes, variables, resources and apps have a path: u/<user>/<name> or f/<folder>/<name>. Starting a run gives its id at once: read the outcome with jobs.waitForResult. A deleted script, flow, schedule, route, variable, resource or app stays in the trash for 3 days, where an admin can restore it; folders, groups, resource types, saved inputs, tokens and members are gone for good. Who a script, flow, schedule, route or AI agent runs as stays the same: when it is someone else, only an admin or a member of the group wm_deployers can change it, and others are refused. Values of secrets come back only from variables.getSecret and resources.getWithSecrets. Elsewhere [hidden] stands for passwords, tokens and keys, for fields a resource type calls a password, for logins in addresses, and for links that approve a run without a sign-in; also in arguments, results, logs and code. This is a best effort: a secret under an ordinary name, or in the middle of a text, is shown. [hidden] is refused as a value. An update of a flow, schedule, resource or HTTP route sends the whole item again, so do not change the same one from two places at once. Times are in UTC.

[Windmill API reference](https://app.windmill.dev/openapi.html)
