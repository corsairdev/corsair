# Corsair: Connect your users to their apps

<div align="center">

[Website](https://corsair.dev) · [Discord](https://discord.gg/uNgCP3mSzU) · [X](https://x.com/corsairdotdev) 

</div>

Corsair is a fully-featured product integration platform with a seamless DX. Build anything, from an agent working across all your integrations to a multi-tenant dashboard for your users to connect to anything.


```
import { createCorsair } from 'corsair';
import { github } from '@corsair-dev/github';
import { slack } from '@corsair-dev/slack';

export const corsair = createCorsair({
  plugins: [github(), slack()],
  database: db,
  kek: process.env.CORSAIR_KEK!,
  hub: {
    projectApiKey: process.env.CORSAIR_API_KEY!,
    signingSecret: process.env.CORSAIR_SIGNING_SECRET!,
  },
});
```

## Why does this exist?

### More than MCP

Most agent integration tools are MCP-only. Corsair is built on a REST API, so the same integration layer works for agents, backend services, and the dashboards your customers use.

### One syntax for every integration

The more third-party APIs your agent touches, the more glue code you write. Corsair gives every integration the same syntax, and we maintain the adapters behind it. Connect once instead of rewriting plumbing for each new tool.

### Open source, your data

Closed integration platforms keep your users' tokens and data on infrastructure you can't inspect or leave. Corsair is open source. Self-host it, or use Hub if you want us to handle OAuth refresh and webhooks. Your data remains yours either way.

## Upgrading OAuth key managers

The built-in database manager coordinates refreshes across workers sharing one account database. Upgrade every worker that uses the same credentials together. The SDK stores the lease in the encrypted account config. No schema change is needed.

If your custom manager returns an ID from `getManagedAccountId()`, implement `saveManagedTokens(tokens, expiresAt, expectedGrant)` before upgrading. Managed and BYO OAuth now require this method on refresh, even if cached reads still work. In one transaction, check the account, original credentials and any lease against `expectedGrant`, then save the new pair and expiry together. Reject a stale write. A login delivery without `expectedGrant` can replace the grant.

Managers that only provide individual setters need exclusive access during refresh. Without shared leases, calls coordinate only through the same manager object or its `single_flight` implementation. To coordinate workers, implement `claimOAuthRefresh` and `failOAuthRefresh` alongside the atomic save.

`failOAuthRefresh` receives one of two outcomes. After `failed`, Hub or the provider refused the exchange and the next request can claim a new lease at once. After `unknown`, no reply arrived because of a timeout or a dropped connection. Reject new claims until that lease expires, then allow another exchange. Neither outcome asks the user to reconnect. If the provider did rotate the token, it refuses the retry and the SDK reports that refusal as a reconnect.

## Contributing

We welcome PRs for the core library, docs, tooling, and new integration plugins. Read [CONTRIBUTING.md](CONTRIBUTING.md) for the full workflow.

For a new integration, claim it on the [OSS Integrations page](https://corsair.dev/oss) before you start, then open an issue with the API you want to add. Questions? Ask in [Discord](https://discord.gg/uNgCP3mSzU).

---
## License

Licensed under the Apache License, Version 2.0. See [LICENSE](https://github.com/corsairdev/corsair/blob/main/LICENSE) for details.