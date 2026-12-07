# @corsair-dev/upstash

Manage Redis databases and backups, Vector and Search indexes, QStash accounts and teams with the Upstash Developer API.

## Install

```bash
pnpm add @corsair-dev/upstash
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `auditLogs.list` | `upstash.api.auditLogs.list` | `read` | Read the account audit log |
| `backups.analyze` | `upstash.api.backups.analyze` | `destructive` | Start the offline analysis of a completed Redis backup |
| `backups.create` | `upstash.api.backups.create` | `destructive` | Create a named backup of a Redis database |
| `backups.delete` | `upstash.api.backups.delete` | `destructive` | Delete a Redis backup |
| `backups.disableDaily` | `upstash.api.backups.disableDaily` | `destructive` | Stop daily backups for a Redis database |
| `backups.enableDaily` | `upstash.api.backups.enableDaily` | `destructive` | Enable daily backups for a Redis database |
| `backups.getAnalysis` | `upstash.api.backups.getAnalysis` | `read` | Get the status and report of a Redis backup analysis |
| `backups.list` | `upstash.api.backups.list` | `read` | List backups for a Redis database |
| `backups.restore` | `upstash.api.backups.restore` | `destructive` | Restore data from a Redis backup into a database |
| `qstash.disableProdPack` | `upstash.api.qstash.disableProdPack` | `destructive` | Disable the QStash production pack |
| `qstash.enableProdPack` | `upstash.api.qstash.enableProdPack` | `destructive` | Enable the QStash production pack |
| `qstash.get` | `upstash.api.qstash.get` | `read` | Get the configuration and limits for one QStash account |
| `qstash.ipv4` | `upstash.api.qstash.ipv4` | `read` | List QStash outbound IPv4 address ranges |
| `qstash.list` | `upstash.api.qstash.list` | `read` | List QStash accounts and their limits |
| `qstash.moveToTeam` | `upstash.api.qstash.moveToTeam` | `destructive` | Transfer a QStash account to a team |
| `qstash.nextToken` | `upstash.api.qstash.nextToken` | `destructive` | Create or retrieve the next QStash token pair for rotation |
| `qstash.resetToken` | `upstash.api.qstash.resetToken` | `destructive` | Immediately replace the current QStash tokens |
| `qstash.rollToken` | `upstash.api.qstash.rollToken` | `destructive` | Activate the next QStash token pair and invalidate the current tokens |
| `qstash.setPlan` | `upstash.api.qstash.setPlan` | `destructive` | Change the pricing plan for a QStash account |
| `qstash.stats` | `upstash.api.qstash.stats` | `read` | Read usage statistics for a QStash account over a time period |
| `qstash.updateBudget` | `upstash.api.qstash.updateBudget` | `destructive` | Set the monthly spending limit for a QStash account |
| `redis.changePlan` | `upstash.api.redis.changePlan` | `destructive` | Change the pricing plan for a Redis database |
| `redis.create` | `upstash.api.redis.create` | `destructive` | Provision a Redis database in the selected region and plan |
| `redis.delete` | `upstash.api.redis.delete` | `destructive` | Delete a Redis database and its data |
| `redis.disableAutoUpgrade` | `upstash.api.redis.disableAutoUpgrade` | `write` | Turn off automatic Redis database plan upgrades |
| `redis.disableEviction` | `upstash.api.redis.disableEviction` | `write` | Disable key eviction when the Redis database reaches its memory limit |
| `redis.enableAutoUpgrade` | `upstash.api.redis.enableAutoUpgrade` | `destructive` | Allow Upstash to upgrade the Redis database plan automatically |
| `redis.enableEviction` | `upstash.api.redis.enableEviction` | `destructive` | Enable Redis eviction, allowing keys to be removed at the memory limit |
| `redis.enableTls` | `upstash.api.redis.enableTls` | `write` | Enable TLS for connections to a Redis database |
| `redis.get` | `upstash.api.redis.get` | `read` | Get Redis database details with credentials hidden |
| `redis.insights` | `upstash.api.redis.insights` | `read` | Read Redis latency, throughput and replication metrics |
| `redis.list` | `upstash.api.redis.list` | `read` | List the account’s Redis databases and their metadata |
| `redis.moveToTeam` | `upstash.api.redis.moveToTeam` | `destructive` | Transfer a Redis database to a team |
| `redis.rename` | `upstash.api.redis.rename` | `write` | Rename a Redis database |
| `redis.resetPassword` | `upstash.api.redis.resetPassword` | `destructive` | Reset a Redis database password and return the credentials Upstash makes available |
| `redis.stats` | `upstash.api.redis.stats` | `read` | Read Redis usage and performance statistics for a period |
| `redis.traffic` | `upstash.api.redis.traffic` | `read` | Read traffic by source and destination for a Redis database |
| `redis.updateBudget` | `upstash.api.redis.updateBudget` | `destructive` | Set the monthly spending limit for a Redis database |
| `redis.updateRegions` | `upstash.api.redis.updateRegions` | `destructive` | Replace the read regions for a Redis database |
| `search.create` | `upstash.api.search.create` | `destructive` | Provision a Search index in the selected region and plan |
| `search.delete` | `upstash.api.search.delete` | `destructive` | Delete a Search index and its data |
| `search.get` | `upstash.api.search.get` | `read` | Get a Search index’s configuration and limits |
| `search.globalStats` | `upstash.api.search.globalStats` | `read` | Read account-wide Search usage statistics |
| `search.list` | `upstash.api.search.list` | `read` | List the account’s Search indexes |
| `search.rename` | `upstash.api.search.rename` | `write` | Rename a Search index |
| `search.resetPassword` | `upstash.api.search.resetPassword` | `destructive` | Reset the regular and read-only tokens for a Search index |
| `search.stats` | `upstash.api.search.stats` | `read` | Read usage and performance statistics for one Search index |
| `search.transfer` | `upstash.api.search.transfer` | `destructive` | Transfer a Search index to a team |
| `teams.addMember` | `upstash.api.teams.addMember` | `destructive` | Add a team member with the specified role |
| `teams.create` | `upstash.api.teams.create` | `write` | Create a team and choose whether to copy the account’s billing information |
| `teams.delete` | `upstash.api.teams.delete` | `destructive` | Delete a team |
| `teams.list` | `upstash.api.teams.list` | `read` | List the teams accessible to the connected account |
| `teams.members` | `upstash.api.teams.members` | `read` | List a team’s members and their roles |
| `teams.removeMember` | `upstash.api.teams.removeMember` | `destructive` | Remove a member from a team |
| `vector.create` | `upstash.api.vector.create` | `destructive` | Provision a Vector index with a region, dimension count and similarity function |
| `vector.delete` | `upstash.api.vector.delete` | `destructive` | Delete a Vector index and its data |
| `vector.get` | `upstash.api.vector.get` | `read` | Get a Vector index’s configuration and limits |
| `vector.globalStats` | `upstash.api.vector.globalStats` | `read` | Read account-wide Vector usage statistics |
| `vector.list` | `upstash.api.vector.list` | `read` | List the account’s Vector indexes |
| `vector.rename` | `upstash.api.vector.rename` | `write` | Rename a Vector index |
| `vector.resetPasswords` | `upstash.api.vector.resetPasswords` | `destructive` | Reset the regular and read-only tokens for a Vector index |
| `vector.setPlan` | `upstash.api.vector.setPlan` | `destructive` | Change the pricing plan for a Vector index |
| `vector.stats` | `upstash.api.vector.stats` | `read` | Read usage and performance statistics for one Vector index |
| `vector.transfer` | `upstash.api.vector.transfer` | `destructive` | Transfer a Vector index to another team |

## Auth

Each connection needs the Upstash account email (`email`) and Developer API key (`api_key`). For a standalone SDK client without a credential store, pass both in `upstash({ email, key })`.

A call with missing credentials raises `AuthMissingError`. With Hub configured and connect links enabled, the error can include a setup link for the tenant. [Connection setup](https://docs.corsair.dev/plugins/upstash/overview)

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/upstash

## License

Apache-2.0
