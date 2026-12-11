# @corsair-dev/cloud66

Inspect Cloud 66 stacks, deployments, servers and backups, and manage deployment operations.

## Install

```bash
pnpm add @corsair-dev/cloud66
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `cloud66.api.account.get` | `read` | Get Account through the authorised Cloud 66 account. The response carries the resource metadata. |
| `account.list` | `cloud66.api.account.list` | `read` | List Accounts through the authorised Cloud 66 account. The response includes pagination metadata. |
| `account.verify` | `cloud66.api.account.verify` | `read` | Test the bearer token and read the ID of its authenticated user and account. |
| `backups.create` | `cloud66.api.backups.create` | `destructive` | Schedule a database backup task. The schedule and retention settings affect ongoing storage usage. |
| `backups.get` | `cloud66.api.backups.get` | `read` | Get Backup through the authorised Cloud 66 account. The response carries the resource metadata. |
| `backups.list` | `cloud66.api.backups.list` | `read` | List Backups through the authorised Cloud 66 account. The response includes pagination metadata. |
| `certificates.list` | `cloud66.api.certificates.list` | `read` | SSL Certificates through the authorised Cloud 66 account. The response includes pagination metadata. |
| `clouds.get` | `cloud66.api.clouds.get` | `read` | Get Cloud through the authorised Cloud 66 account. The response carries the resource metadata. |
| `clouds.list` | `cloud66.api.clouds.list` | `read` | List Clouds through the authorised Cloud 66 account. The response carries the resource metadata. |
| `clusters.get` | `cloud66.api.clusters.get` | `read` | Get Cluster through the authorised Cloud 66 account. The response carries the resource metadata. |
| `clusters.list` | `cloud66.api.clusters.list` | `read` | List Clusters through the authorised Cloud 66 account. The response includes pagination metadata. |
| `deployments.cancel` | `cloud66.api.deployments.cancel` | `destructive` | Cancel an existing Cloud 66 deployment for one stack. |
| `deployments.get` | `cloud66.api.deployments.get` | `read` | Get Deployment through the authorised Cloud 66 account. The response carries the resource metadata. |
| `deployments.list` | `cloud66.api.deployments.list` | `read` | List Deployments through the authorised Cloud 66 account. The response includes pagination metadata. |
| `deployments.start` | `cloud66.api.deployments.start` | `destructive` | Schedule a deployment using a Git reference, deployment profile or service names. This can change the running application. |
| `jobs.list` | `cloud66.api.jobs.list` | `read` | List Jobs through the authorised Cloud 66 account. The response includes pagination metadata. |
| `serverGroups.list` | `cloud66.api.serverGroups.list` | `read` | List Server Groups through the authorised Cloud 66 account. The response includes pagination metadata. |
| `servers.get` | `cloud66.api.servers.get` | `read` | Get Server through the authorised Cloud 66 account. The response carries the resource metadata. |
| `servers.list` | `cloud66.api.servers.list` | `read` | List Servers through the authorised Cloud 66 account. The response includes pagination metadata. |
| `servers.reboot` | `cloud66.api.servers.reboot` | `destructive` | Reboot one server and interrupt services running on it until it restarts. |
| `services.list` | `cloud66.api.services.list` | `read` | List Services through the authorised Cloud 66 account. The response includes pagination metadata. |
| `stackActions.get` | `cloud66.api.stackActions.get` | `read` | Get Stack Action through the authorised Cloud 66 account. The response carries the resource metadata. |
| `stackActions.list` | `cloud66.api.stackActions.list` | `read` | Stack Actions List through the authorised Cloud 66 account. The response includes pagination metadata. |
| `stacks.get` | `cloud66.api.stacks.get` | `read` | Get Stack through the authorised Cloud 66 account. The response carries the resource metadata. |
| `stacks.list` | `cloud66.api.stacks.list` | `read` | List accessible stacks. Follow pagination.next with the page input to continue. |
| `stacks.reboot` | `cloud66.api.stacks.reboot` | `destructive` | Reboot a stack’s servers in parallel or serial order. Use the group input to target a specific server group. |
| `tags.deleteAll` | `cloud66.api.tags.deleteAll` | `destructive` | Remove all tags attached to the specified server or load balancer. |
| `tags.list` | `cloud66.api.tags.list` | `read` | List Tags through the authorised Cloud 66 account. The response includes pagination metadata. |
| `tags.replace` | `cloud66.api.tags.replace` | `destructive` | Replace all tags on a server or load balancer with the supplied tag list. |
| `tags.update` | `cloud66.api.tags.update` | `destructive` | Apply tag deletions and additions to one server or load balancer. |
| `variants.delete` | `cloud66.api.variants.delete` | `destructive` | Delete Preview Variant through the authorised Cloud 66 account. The response carries the resource metadata. |
| `variants.list` | `cloud66.api.variants.list` | `read` | List Application Variants through the authorised Cloud 66 account. The response carries the resource metadata. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/cloud66

## License

Apache-2.0
