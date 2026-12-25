# Windmill for Corsair

Run scripts and flows on your Windmill server, follow their runs, read logs and results, answer approvals, and manage schedules, HTTP routes, variables, resources, folders and members of a workspace.

## Connect

In Windmill, open your user menu > Account settings > Tokens and create a token. The workspace is its id, the short name under Workspace settings. The server address is the one you open Windmill at, such as https://windmill.example.org; for Windmill Cloud it is https://app.windmill.dev. Corsair has to reach it over HTTPS from the internet.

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

Tested with Windmill 1.920.0, Community Edition. The token acts as the person who made it, in one workspace; connect again for another workspace. Everything has a path: u/<user>/<name> or f/<folder>/<name>. Starting a run gives its id at once: read the outcome with jobs.waitForResult. What is deleted goes to the trash for 3 days, where an admin can restore it. Values of secrets come back only from variables.getSecret and resources.getWithSecrets; elsewhere fields and texts with names such as password or token are hidden, also in arguments, results and logs of runs. This is a best effort: a secret without such a name, or written in another way than name=value or name: value, is shown, also inside code. An update of a flow, schedule, resource or HTTP route sends the whole item again, so do not change the same one from two places at once. Times are in UTC.

[Windmill API reference](https://app.windmill.dev/openapi.html)
