# @corsair-dev/deepgram

Transcribe audio, synthesize speech, analyze text, and manage Deepgram projects across 45 operations.

## Install

```bash
pnpm add @corsair-dev/deepgram
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `audio.generate` | `deepgram.api.audio.generate` | `destructive` | Flux Text to Speech (batch). |
| `audio.generateLegacy` | `deepgram.api.audio.generateLegacy` | `destructive` | Text to Speech transformation. |
| `balances.get` | `deepgram.api.balances.get` | `read` | Get a Project Balance. |
| `balances.list` | `deepgram.api.balances.list` | `read` | Get Project Balances. |
| `billing.listBreakdowns` | `deepgram.api.billing.listBreakdowns` | `read` | Get Project Billing Breakdown. |
| `configurations.create` | `deepgram.api.configurations.create` | `write` | Create an Agent Configuration. |
| `configurations.delete` | `deepgram.api.configurations.delete` | `destructive` | Delete an Agent Configuration. |
| `configurations.get` | `deepgram.api.configurations.get` | `read` | Get an Agent Configuration. |
| `configurations.list` | `deepgram.api.configurations.list` | `read` | List Agent Configurations. |
| `configurations.update` | `deepgram.api.configurations.update` | `write` | Update Agent Metadata. |
| `fields.listForBilling` | `deepgram.api.fields.listForBilling` | `read` | List Project Billing Fields. |
| `fields.listForUsage` | `deepgram.api.fields.listForUsage` | `read` | List Project Usage Fields. |
| `invites.create` | `deepgram.api.invites.create` | `destructive` | Create a Project Invite. |
| `invites.delete` | `deepgram.api.invites.delete` | `destructive` | Delete a Project Invite. |
| `invites.list` | `deepgram.api.invites.list` | `read` | List Project Invites. |
| `keys.create` | `deepgram.api.keys.create` | `write` | Create a Project Key. |
| `keys.delete` | `deepgram.api.keys.delete` | `destructive` | Delete a Project Key. |
| `keys.get` | `deepgram.api.keys.get` | `read` | Retrieves information about a specified API key. |
| `keys.list` | `deepgram.api.keys.list` | `read` | Retrieves all API keys associated with the specified project. |
| `media.transcribe` | `deepgram.api.media.transcribe` | `destructive` | Transcribe and analyze pre-recorded audio and video. |
| `members.delete` | `deepgram.api.members.delete` | `destructive` | Delete a Project Member. |
| `members.list` | `deepgram.api.members.list` | `read` | List Project Members. |
| `models.get` | `deepgram.api.models.get` | `read` | Get a specific Model. |
| `models.getForProject` | `deepgram.api.models.getForProject` | `read` | Returns metadata for a specific model. |
| `models.list` | `deepgram.api.models.list` | `read` | Returns metadata on all the latest public models. |
| `models.listForAgents` | `deepgram.api.models.listForAgents` | `read` | List Agent Think Models. |
| `models.listForProject` | `deepgram.api.models.listForProject` | `read` | Returns metadata on all the latest models that a specific project has access to, including non-public models. |
| `projects.delete` | `deepgram.api.projects.delete` | `destructive` | Deletes the specified project. |
| `projects.get` | `deepgram.api.projects.get` | `read` | Retrieves information about the specified project. |
| `projects.leave` | `deepgram.api.projects.leave` | `destructive` | Removes the authenticated account from the specific project. |
| `projects.list` | `deepgram.api.projects.list` | `read` | Retrieves basic information about the projects associated with the API key. |
| `projects.update` | `deepgram.api.projects.update` | `write` | Updates the name or other properties of an existing project. |
| `purchases.list` | `deepgram.api.purchases.list` | `read` | List Project Purchases. |
| `requests.get` | `deepgram.api.requests.get` | `read` | Get a Project Request. |
| `requests.list` | `deepgram.api.requests.list` | `read` | List Project Requests. |
| `scopes.list` | `deepgram.api.scopes.list` | `read` | List Project Member Scopes. |
| `scopes.update` | `deepgram.api.scopes.update` | `write` | Update Project Member Scopes. |
| `text.analyze` | `deepgram.api.text.analyze` | `destructive` | Analyze text content. |
| `tokens.grant` | `deepgram.api.tokens.grant` | `destructive` | Token-based Authentication. |
| `usage.getBreakdown` | `deepgram.api.usage.getBreakdown` | `read` | Get Project Usage Breakdown. |
| `variables.create` | `deepgram.api.variables.create` | `write` | Create an Agent Variable. |
| `variables.delete` | `deepgram.api.variables.delete` | `destructive` | Delete an Agent Variable. |
| `variables.get` | `deepgram.api.variables.get` | `read` | Get an Agent Variable. |
| `variables.list` | `deepgram.api.variables.list` | `read` | List Agent Variables. |
| `variables.update` | `deepgram.api.variables.update` | `write` | Update an Agent Variable. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/deepgram

## License

Apache-2.0
