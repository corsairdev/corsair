# Dokploy for Corsair

Run your own Dokploy server: deploy, start, stop and roll back applications, Docker Compose services and databases, set domains and environment variables, read logs, and manage schedules, backups and projects.

## Connect

In Dokploy, open Settings > Profile > API/CLI Keys and make a key. The server address is the one you open your own Dokploy at, such as https://dokploy.example.org. Corsair has to reach it over HTTPS from the internet. The hosted Dokploy at app.dokploy.com is refused, because its terms do not allow this use.

Install `@corsair-dev/dokploy` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { dokploy } from '@corsair-dev/dokploy';

const corsair = createCorsair({
  plugins: [
    dokploy({
      baseUrl: process.env.DOKPLOY_BASE_URL,
      key: process.env.DOKPLOY_API_KEY,
    }),
  ],
});

const result = await corsair.dokploy.api.applications.search({"name": "shop", "limit": 10});
```

## Good to know

Tested with Dokploy 0.32.0. The key acts as the person who made it, in the organization it was made for. Passwords, tokens and keys come back as [hidden], and an environment variable shows its name but not its value. Secrets are also taken out of commands, logs and errors as far as they can be recognised, but a log can hold one that looks like any other word. compose.readFile shows its file as it is, secrets included. The operations called setVariables change single variables and keep the others. Dokploy saves all variables of a service together, so do not change them from two places at once. Most settings are only stored and count from the next deploy, while domains, redirects, logins and external database ports work at once. A deploy is queued: read the result with deployments.listByApplication and deployments.readLogs. A name in Dokploy (name) differs from the name of its container (appName). Repositories of GitLab, Gitea and Bitbucket can be used through their Git address.

[Dokploy API reference](https://docs.dokploy.com/docs/api)
