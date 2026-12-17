# @corsair-dev/plivo

Send Plivo messages, place and control calls, manage numbers and campaigns, verify recipients and review recordings.

## Install

```bash
pnpm add @corsair-dev/plivo
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `plivo.api.account.get` | `read` | Retrieve Account Details |
| `account.update` | `plivo.api.account.update` | `destructive` | Update Account Details |
| `applications.create` | `plivo.api.applications.create` | `write` | Create an Application |
| `applications.delete` | `plivo.api.applications.delete` | `destructive` | Delete an Application |
| `applications.get` | `plivo.api.applications.get` | `read` | Retrieve an Application |
| `applications.list` | `plivo.api.applications.list` | `read` | List All Applications |
| `applications.update` | `plivo.api.applications.update` | `write` | Update an Application |
| `brands.authplus` | `plivo.api.brands.authplus` | `destructive` | Auth+ |
| `brands.create` | `plivo.api.brands.create` | `destructive` | Register a Standard Brand |
| `brands.delete` | `plivo.api.brands.delete` | `destructive` | Delete a Brand |
| `brands.get` | `plivo.api.brands.get` | `read` | Retrieve a Brand |
| `brands.list` | `plivo.api.brands.list` | `read` | List All Brands |
| `brands.usecases` | `plivo.api.brands.usecases` | `read` | Get Brand Use Cases |
| `calls.create` | `plivo.api.calls.create` | `destructive` | Create a Call |
| `calls.delete` | `plivo.api.calls.delete` | `destructive` | Hang Up a Call |
| `calls.dtmf` | `plivo.api.calls.dtmf` | `destructive` | Send DTMF |
| `calls.get` | `plivo.api.calls.get` | `read` | Retrieve a Call |
| `calls.getLive` | `plivo.api.calls.getLive` | `read` | Retrieve a Live Call |
| `calls.list` | `plivo.api.calls.list` | `read` | List All Calls |
| `calls.listLive` | `plivo.api.calls.listLive` | `read` | List All Live Calls |
| `calls.listQueued` | `plivo.api.calls.listQueued` | `read` | List All Queued Calls |
| `calls.transfer` | `plivo.api.calls.transfer` | `destructive` | Transfer a Call |
| `campaignNumbers.create` | `plivo.api.campaignNumbers.create` | `destructive` | Link Number to Campaign |
| `campaignNumbers.delete` | `plivo.api.campaignNumbers.delete` | `destructive` | Unlink Number from Campaign |
| `campaignNumbers.get` | `plivo.api.campaignNumbers.get` | `read` | Retrieve Number Status |
| `campaignNumbers.list` | `plivo.api.campaignNumbers.list` | `read` | Retrieve All Numbers Linked to a Campaign |
| `campaigns.create` | `plivo.api.campaigns.create` | `destructive` | Register a Campaign |
| `campaigns.delete` | `plivo.api.campaigns.delete` | `destructive` | Delete a Campaign |
| `campaigns.get` | `plivo.api.campaigns.get` | `read` | Retrieve a Campaign |
| `campaigns.import` | `plivo.api.campaigns.import` | `destructive` | Import a Campaign (Beta) |
| `campaigns.list` | `plivo.api.campaigns.list` | `read` | List All Campaigns |
| `campaigns.update` | `plivo.api.campaigns.update` | `destructive` | Update a Campaign |
| `compliance.create` | `plivo.api.compliance.create` | `destructive` | Create a Compliance Application |
| `compliance.delete` | `plivo.api.compliance.delete` | `destructive` | Delete a Compliance Application |
| `compliance.get` | `plivo.api.compliance.get` | `read` | Get a Compliance Application |
| `compliance.link` | `plivo.api.compliance.link` | `destructive` | Bulk Link Numbers to Compliance |
| `compliance.list` | `plivo.api.compliance.list` | `read` | List Compliance Applications |
| `compliance.requirements` | `plivo.api.compliance.requirements` | `read` | The Requirements Object |
| `compliance.update` | `plivo.api.compliance.update` | `destructive` | Update a Compliance Application |
| `conferences.delete` | `plivo.api.conferences.delete` | `destructive` | Hang Up a Conference |
| `conferences.deleteAll` | `plivo.api.conferences.deleteAll` | `destructive` | Hang Up All Conferences |
| `conferences.get` | `plivo.api.conferences.get` | `read` | Retrieve a Conference |
| `conferences.kick` | `plivo.api.conferences.kick` | `destructive` | Member Operations |
| `conferences.list` | `plivo.api.conferences.list` | `read` | List All Conferences |
| `endpoints.create` | `plivo.api.endpoints.create` | `write` | Create an Endpoint |
| `endpoints.delete` | `plivo.api.endpoints.delete` | `destructive` | Delete an Endpoint |
| `endpoints.get` | `plivo.api.endpoints.get` | `read` | Retrieve an Endpoint |
| `endpoints.list` | `plivo.api.endpoints.list` | `read` | List All Endpoints |
| `endpoints.update` | `plivo.api.endpoints.update` | `write` | Update an Endpoint |
| `inventory.buy` | `plivo.api.inventory.buy` | `destructive` | Buy a Phone Number |
| `inventory.list` | `plivo.api.inventory.list` | `read` | Search Phone Numbers |
| `masking.create` | `plivo.api.masking.create` | `destructive` | Create a Session |
| `masking.get` | `plivo.api.masking.get` | `read` | Retrieve a Session |
| `masking.list` | `plivo.api.masking.list` | `read` | List All Sessions |
| `masking.update` | `plivo.api.masking.update` | `destructive` | Update a Session |
| `messages.get` | `plivo.api.messages.get` | `read` | Retrieve a Message |
| `messages.list` | `plivo.api.messages.list` | `read` | List All Messages |
| `messages.media` | `plivo.api.messages.media` | `read` | List MMS Media |
| `messages.send` | `plivo.api.messages.send` | `destructive` | Send a Message |
| `multiparty.delete` | `plivo.api.multiparty.delete` | `destructive` | End a Multiparty Call |
| `multiparty.get` | `plivo.api.multiparty.get` | `read` | Retrieve a Multiparty Call |
| `multiparty.list` | `plivo.api.multiparty.list` | `read` | List All Multiparty Calls |
| `multiparty.update` | `plivo.api.multiparty.update` | `destructive` | Activate a Multiparty Call |
| `numberPool.addANumber` | `plivo.api.numberPool.addANumber` | `write` | Add a Number |
| `numberPool.addATollFreeNumber` | `plivo.api.numberPool.addATollFreeNumber` | `write` | Add a Toll-Free Number |
| `numberPool.listAllNumbers` | `plivo.api.numberPool.listAllNumbers` | `read` | List All Numbers |
| `numberPool.listAllShortcodes` | `plivo.api.numberPool.listAllShortcodes` | `read` | List All Shortcodes |
| `numberPool.listAllTollFreeNumbers` | `plivo.api.numberPool.listAllTollFreeNumbers` | `read` | List All Toll-Free Numbers |
| `numberPool.removeANumber` | `plivo.api.numberPool.removeANumber` | `destructive` | Remove a Number |
| `numberPool.removeAShortcode` | `plivo.api.numberPool.removeAShortcode` | `destructive` | Remove a Shortcode |
| `numberPool.removeATollFreeNumber` | `plivo.api.numberPool.removeATollFreeNumber` | `destructive` | Remove a Toll-Free Number |
| `numberPool.retrieveANumber` | `plivo.api.numberPool.retrieveANumber` | `read` | Retrieve a Number |
| `numberPool.retrieveAShortcode` | `plivo.api.numberPool.retrieveAShortcode` | `read` | Retrieve a Shortcode |
| `numberPool.retrieveATollFreeNumber` | `plivo.api.numberPool.retrieveATollFreeNumber` | `read` | Retrieve a Toll-Free Number |
| `numbers.delete` | `plivo.api.numbers.delete` | `destructive` | Unrent a Number |
| `numbers.get` | `plivo.api.numbers.get` | `read` | Get an Account Phone Number |
| `numbers.list` | `plivo.api.numbers.list` | `read` | List Account Phone Numbers |
| `numbers.update` | `plivo.api.numbers.update` | `destructive` | Update an Account Phone Number |
| `participants.delete` | `plivo.api.participants.delete` | `destructive` | Kick a Participant |
| `participants.get` | `plivo.api.participants.get` | `read` | Retrieve a Participant |
| `participants.list` | `plivo.api.participants.list` | `read` | List All Participants |
| `participants.update` | `plivo.api.participants.update` | `destructive` | Update a Participant |
| `powerpacks.create` | `plivo.api.powerpacks.create` | `write` | Create a Powerpack |
| `powerpacks.delete` | `plivo.api.powerpacks.delete` | `destructive` | Delete a Powerpack |
| `powerpacks.get` | `plivo.api.powerpacks.get` | `read` | Retrieve a Powerpack |
| `powerpacks.list` | `plivo.api.powerpacks.list` | `read` | List All Powerpacks |
| `powerpacks.update` | `plivo.api.powerpacks.update` | `write` | Update a Powerpack |
| `recordings.delete` | `plivo.api.recordings.delete` | `destructive` | Delete a Recording |
| `recordings.get` | `plivo.api.recordings.get` | `read` | Retrieve a Recording |
| `recordings.list` | `plivo.api.recordings.list` | `read` | List All Recordings |
| `requests.delete` | `plivo.api.requests.delete` | `destructive` | Cancel a Request |
| `streams.create` | `plivo.api.streams.create` | `destructive` | Start an Audio Stream |
| `streams.delete` | `plivo.api.streams.delete` | `destructive` | Stop a Specific Audio Stream |
| `streams.get` | `plivo.api.streams.get` | `read` | Retrieve an Audio Stream |
| `streams.list` | `plivo.api.streams.list` | `read` | List All Audio Streams |
| `subaccounts.delete` | `plivo.api.subaccounts.delete` | `destructive` | Delete a Subaccount |
| `subaccounts.get` | `plivo.api.subaccounts.get` | `read` | Retrieve a Subaccount |
| `subaccounts.list` | `plivo.api.subaccounts.list` | `read` | List All Subaccounts |
| `subaccounts.update` | `plivo.api.subaccounts.update` | `write` | Update a Subaccount |
| `tollFree.create` | `plivo.api.tollFree.create` | `destructive` | Create a Verification Request |
| `tollFree.delete` | `plivo.api.tollFree.delete` | `destructive` | Delete a Verification Request |
| `tollFree.get` | `plivo.api.tollFree.get` | `read` | Retrieve a Verification Request |
| `tollFree.list` | `plivo.api.tollFree.list` | `read` | List All Verification Requests |
| `tollFree.update` | `plivo.api.tollFree.update` | `destructive` | Update a Verification Request |
| `trunkCalls.get` | `plivo.api.trunkCalls.get` | `read` | Retrieve a Call |
| `trunkCalls.insights` | `plivo.api.trunkCalls.insights` | `read` | Retrieve Call Insights |
| `trunkCalls.list` | `plivo.api.trunkCalls.list` | `read` | List All Calls |
| `verification.create` | `plivo.api.verification.create` | `destructive` | Create a Session |
| `verification.get` | `plivo.api.verification.get` | `read` | Retrieve a Session |
| `verification.list` | `plivo.api.verification.list` | `read` | List All Sessions |
| `verification.validate` | `plivo.api.verification.validate` | `destructive` | Validate a Session |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 2 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/plivo

## License

Apache-2.0
