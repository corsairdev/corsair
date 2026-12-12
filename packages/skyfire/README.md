# @corsair-dev/skyfire

Skyfire plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/skyfire
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `agent.getBalance` | `skyfire.api.agent.getBalance` | `read` | Get available, held, pending charge, and pending deposit wallet balances for the agent |
| `agent.getSourceIps` | `skyfire.api.agent.getSourceIps` | `read` | Get the configured source IP allowlist for the agent |
| `agent.setSourceIps` | `skyfire.api.agent.setSourceIps` | `write` | Set the source IP allowlist for the authenticated agent |
| `agentApiKeys.activate` | `skyfire.api.agentApiKeys.activate` | `write` | Re-enable a deactivated API key for an organization user agent |
| `agentApiKeys.create` | `skyfire.api.agentApiKeys.create` | `write` | Create a new API key for an active organization user agent |
| `agentApiKeys.deactivate` | `skyfire.api.agentApiKeys.deactivate` | `write` | Disable an API key for an organization user agent without deleting it |
| `agentApiKeys.list` | `skyfire.api.agentApiKeys.list` | `read` | List active and inactive API keys for an organization user’s agent with cursor pagination |
| `agentGroups.create` | `skyfire.api.agentGroups.create` | `write` | Create a new active agent group in the organization |
| `agentGroups.enrollUser` | `skyfire.api.agentGroups.enrollUser` | `write` | Enroll an organization user in an agent group, minting a buyer agent instance and API key |
| `agentGroups.get` | `skyfire.api.agentGroups.get` | `read` | Fetch a single organization agent group by ID |
| `agentGroups.list` | `skyfire.api.agentGroups.list` | `read` | List organization agent groups with optional inactive filter and cursor pagination |
| `agentGroups.listAgents` | `skyfire.api.agentGroups.listAgents` | `read` | List enrolled (and optionally unenrolled) user agent instances in an agent group |
| `agentGroups.unenrollUser` | `skyfire.api.agentGroups.unenrollUser` | `destructive` | Unenroll a user from an agent group, permanently deactivating the instance agent and removing its cards |
| `agentGroups.update` | `skyfire.api.agentGroups.update` | `write` | Rename, update description, pause, or reactivate an organization agent group |
| `directory.getService` | `skyfire.api.directory.getService` | `read` | Get details for a single directory service by service ID |
| `directory.getServicesByAgent` | `skyfire.api.directory.getServicesByAgent` | `read` | List directory services belonging to a specific seller agent |
| `directory.listServices` | `skyfire.api.directory.listServices` | `read` | List all approved and active services in the Skyfire Directory |
| `directory.listTags` | `skyfire.api.directory.listTags` | `read` | List all tags available for searching directory services |
| `directory.searchServicesByTags` | `skyfire.api.directory.searchServicesByTags` | `read` | Search directory services matching comma-delimited tags |
| `organizationAgents.createBuyer` | `skyfire.api.organizationAgents.createBuyer` | `write` | Create an ungrouped buyer agent with a wallet and initial API key for an organization user |
| `organizationAgents.createSeller` | `skyfire.api.organizationAgents.createSeller` | `write` | Create a seller agent with a wallet and initial API key for an organization user |
| `organizationAgents.list` | `skyfire.api.organizationAgents.list` | `read` | List an organization user’s agents and their enrolled payment cards |
| `organizationAgents.update` | `skyfire.api.organizationAgents.update` | `write` | Rename, deactivate, or reactivate an ungrouped agent owned by an organization user |
| `organizationUsers.activate` | `skyfire.api.organizationUsers.activate` | `write` | Reactivate a deactivated organization user and their agents |
| `organizationUsers.create` | `skyfire.api.organizationUsers.create` | `write` | Create an organization user with a buyer agent, wallet, and API key (and admin key if ADMIN) |
| `organizationUsers.createSessionToken` | `skyfire.api.organizationUsers.createSessionToken` | `write` | Create a short-lived 5-minute session token for a user in the organization |
| `organizationUsers.deactivate` | `skyfire.api.organizationUsers.deactivate` | `write` | Deactivate an organization user and revoke access for their agents |
| `organizationUsers.get` | `skyfire.api.organizationUsers.get` | `read` | Fetch a single organization user by user ID |
| `organizationUsers.getByEmail` | `skyfire.api.organizationUsers.getByEmail` | `read` | Fetch a single organization user by exact case-insensitive email address |
| `organizationUsers.list` | `skyfire.api.organizationUsers.list` | `read` | List organization users with cursor pagination and optional JSON filter criteria |
| `organizationUsers.setPersonalData` | `skyfire.api.organizationUsers.setPersonalData` | `write` | Set verified personal identity data for an active organization user |
| `sellerServices.activate` | `skyfire.api.sellerServices.activate` | `write` | Activate an approved seller service belonging to the agent |
| `sellerServices.create` | `skyfire.api.sellerServices.create` | `write` | Create a new seller service belonging to the authenticated agent |
| `sellerServices.deactivate` | `skyfire.api.sellerServices.deactivate` | `write` | Deactivate a seller service belonging to the agent |
| `sellerServices.get` | `skyfire.api.sellerServices.get` | `read` | Get details for a single seller service owned by the agent |
| `sellerServices.list` | `skyfire.api.sellerServices.list` | `read` | List all seller services belonging to the authenticated agent |
| `sellerServices.update` | `skyfire.api.sellerServices.update` | `write` | Update metadata, pricing, terms, or accepted tokens on a seller service |
| `tokens.charge` | `skyfire.api.tokens.charge` | `destructive` | Charge a buyer-issued pay or kya-pay token to collect payment as a seller agent |
| `tokens.create` | `skyfire.api.tokens.create` | `destructive` | Create a kya, pay, or kya-pay token for an onboarded or external seller as a buyer agent |
| `tokens.getCharges` | `skyfire.api.tokens.getCharges` | `read` | List paginated charges recorded against a pay or kya-pay token |
| `tokens.introspect` | `skyfire.api.tokens.introspect` | `read` | Check whether a kya, pay, or kya-pay token is valid and retrieve its remaining balance |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/skyfire

## License

Apache-2.0
