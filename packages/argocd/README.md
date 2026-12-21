# @corsair-dev/argocd

Check application health and sync status, inspect projects and clusters, and start or roll back a deployment.

Install with `pnpm add corsair @corsair-dev/argocd zod`.

Use Argo CD 3.2 or later. Generate a token in User Info for an account with apiKey capability. Enter the server URL, including any reverse proxy prefix.

```ts
import { createCorsair } from 'corsair/core';
import { argocd } from '@corsair-dev/argocd';

const app = createCorsair({
  plugins: [argocd({
    key: process.env.ARGOCD_API_KEY,
    baseUrl: process.env.ARGOCD_BASE_URL,
  })],
});
const result = await app.argocd.api.session.current({});
```

Use HTTPS or loopback HTTP. Limit RBAC to the applications you manage. Start with `applications.list` and check the target project and namespace before a sync. Check the current operation after a timeout. A rollback requires a deployment history ID.

[API reference](https://argo-cd.readthedocs.io/en/stable/developer-guide/api-docs/)

| Operation | Risk | Purpose |
| --- | --- | --- |
| `session.current` | read | Verify the signed-in account. |
| `applications.list` | read | List applications. |
| `applications.get` | read | Read one application by name. |
| `applications.events` | read | List application events. |
| `applications.resources` | read | List application resources. |
| `projects.list` | read | List projects. |
| `projects.get` | read | Read one project by name. |
| `projects.events` | read | List project events. |
| `applicationSets.list` | read | List applicationSets. |
| `applicationSets.get` | read | Read one applicationSet by name. |
| `applicationSets.events` | read | List applicationSet events. |
| `applicationSets.resources` | read | List applicationSet resources. |
| `accounts.list` | read | List accounts. |
| `accounts.get` | read | Read one account by name. |
| `clusters.list` | read | List cluster names, addresses and versions. |
| `accounts.canI` | read | Check an RBAC decision. |
| `applications.sync` | destructive | Start an application sync. |
| `applications.rollback` | destructive | Start an application rollback. |
