# Optimizely for Corsair

Manage Optimizely Web Experimentation projects, test variations, audiences, custom events and results with REST API v2.

## Install

```sh
pnpm add corsair @corsair-dev/optimizely
```

## Connect

Copy an active token from your Optimizely API Access settings. Use a [personal access token](https://docs.optimizely.com/web-experimentation/docs/personal-access-token) for your own account. For third-party connections, [register a confidential OAuth application](https://docs.optimizely.com/web-experimentation/docs/oauth-20) with an exact HTTPS redirect URI. The single all scope grants the signed-in user's permissions for every operation. Access expires after two hours. Keep the refresh token to renew it.

Start with projects.list and pass a returned id to experiments.list as project_id. Lists take page and per_page, up to 100 records per page. Use the description-only updates to leave live delivery untouched. The general update operations can change traffic and targeting. Sharing results creates a link usable by anyone who has it.

A pending results computation or a test with no data returns null. Check whether the test has started before retrying. Classic Web redirects return classicResultsUrl without forwarding authorization. CSV downloads use Corsair file outputs up to 128 MiB. Environment and webhook management are beta. Feature operations apply to legacy Full Stack projects.

For [Feature Experimentation webhooks](https://docs.optimizely.com/feature-experimentation/docs/configure-webhooks), choose Default format and save the one-time signing secret as webhook_secret. Automatic setup uses the project ID as resource and requests only datafile updates. The beta API does not document a signing secret in its response. If creation omits it, Corsair removes the attempted registration and reports that dashboard setup is required. Change history deliveries can also be configured in the dashboard.

## List accessible projects

```ts
import { createCorsair } from 'corsair/core';
import { optimizely } from '@corsair-dev/optimizely';

const client = createCorsair({
  plugins: [optimizely({ key: process.env.OPTIMIZELY_API_KEY })],
});
await client.optimizely.api.projects.list({"page": 1, "per_page": 25});
```

See the [Optimizely API reference](https://docs.optimizely.com/web-experimentation/api/get-started) and [Corsair operation examples](https://docs.corsair.dev/plugins/optimizely/api).
