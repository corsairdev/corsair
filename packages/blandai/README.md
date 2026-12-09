# @corsair-dev/blandai

Run Bland AI phone agents: send AI phone calls and batches, read call details, transcripts, recordings and analyses, text by SMS, build agents with versions, branches, checks, experiments and dispositions, edit conversational pathways and personas, manage phone numbers, SIP trunks, voices, knowledge bases, memory, contacts, tests and evals, and administer organizations and API keys, through the Bland API.

## Install

```bash
pnpm add @corsair-dev/blandai
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `blandai.api.account.get` | `read` | Returns call data for your account. |
| `agentBranches.create` | `blandai.api.agentBranches.create` | `write` | Create a branch off the agent's dev head. |
| `agentBranches.delete` | `blandai.api.agentBranches.delete` | `destructive` | Abandon an open branch without merging it. |
| `agentBranches.list` | `blandai.api.agentBranches.list` | `read` | List an agent's open branches. |
| `agentBranches.merge` | `blandai.api.agentBranches.merge` | `write` | Fast-forward a branch into the agent's dev timeline. |
| `agentBranches.previewRebase` | `blandai.api.agentBranches.previewRebase` | `read` | Preview a branch rebase onto the current dev head. |
| `agentBranches.rebase` | `blandai.api.agentBranches.rebase` | `write` | Rebase a branch onto the dev head with resolutions. |
| `agentChecks.cancelRun` | `blandai.api.agentChecks.cancelRun` | `write` | Cancel a pending or running check run. |
| `agentChecks.delete` | `blandai.api.agentChecks.delete` | `destructive` | Remove an environment's check config. |
| `agentChecks.get` | `blandai.api.agentChecks.get` | `read` | Retrieve an environment's check config. |
| `agentChecks.getRun` | `blandai.api.agentChecks.getRun` | `read` | Retrieve a check run and its verdicts. |
| `agentChecks.listRuns` | `blandai.api.agentChecks.listRuns` | `read` | List an agent's check runs for one environment. |
| `agentChecks.removeEval` | `blandai.api.agentChecks.removeEval` | `destructive` | Drop one eval from an environment's promotion checks. |
| `agentChecks.set` | `blandai.api.agentChecks.set` | `write` | Replace an environment's check config. |
| `agentChecks.startRun` | `blandai.api.agentChecks.startRun` | `destructive` | Start a check run against a candidate version. Runs the environment's eval checks, billed like an eval run. |
| `agentExperiments.create` | `blandai.api.agentExperiments.create` | `destructive` | Start an A/B experiment on a variant version. |
| `agentExperiments.get` | `blandai.api.agentExperiments.get` | `read` | Retrieve one experiment and its live progress. |
| `agentExperiments.list` | `blandai.api.agentExperiments.list` | `read` | List an agent's experiments, newest first. |
| `agentExperiments.stop` | `blandai.api.agentExperiments.stop` | `destructive` | End an active experiment and return traffic to baseline. |
| `agentExperiments.update` | `blandai.api.agentExperiments.update` | `destructive` | Adjust an active experiment's split or conditions. |
| `agentIdentity.downloadContactCard` | `blandai.api.agentIdentity.downloadContactCard` | `read` | Download the agent's contact card as a vCard file. Returns the contact card as a vCard file. |
| `agentIdentity.get` | `blandai.api.agentIdentity.get` | `read` | Read the agent's branded contact card and its delivery settings. |
| `agentIdentity.sendTestContactCard` | `blandai.api.agentIdentity.sendTestContactCard` | `destructive` | Send the agent's contact card to one number to check how it arrives. Sends the contact card to one phone number as a real message, billed like any outbound message. |
| `agentIdentity.update` | `blandai.api.agentIdentity.update` | `destructive` | Change the agent's contact card fields and delivery settings. Marked destructive (X24): `vcf_delivery_enabled` sends the contact card to callers automatically, like agentIdentity.sendTestContactCard. |
| `agentIdentity.uploadLogo` | `blandai.api.agentIdentity.uploadLogo` | `write` | Upload the logo shown on the agent's contact card. |
| `agentLibrary.archiveNode` | `blandai.api.agentLibrary.archiveNode` | `write` | Copy a node from an agent into the organization archive. |
| `agentLibrary.deleteArchivedNode` | `blandai.api.agentLibrary.deleteArchivedNode` | `destructive` | Permanently remove an entry from the node archive. |
| `agentLibrary.fileScenario` | `blandai.api.agentLibrary.fileScenario` | `write` | Move one of your agents' scenarios into a folder, or take it out. |
| `agentLibrary.listArchivedNodes` | `blandai.api.agentLibrary.listArchivedNodes` | `read` | List nodes archived from your organization's agents. |
| `agentLibrary.listScenarioFolders` | `blandai.api.agentLibrary.listScenarioFolders` | `read` | See which folder each of your agents' scenarios is filed in. |
| `agentLibrary.listScenarios` | `blandai.api.agentLibrary.listScenarios` | `read` | List reusable scenarios from your other agents. |
| `agentMigrations.cancelTranslation` | `blandai.api.agentMigrations.cancelTranslation` | `write` | Cancel a pending or running translation job. |
| `agentMigrations.getTranslation` | `blandai.api.agentMigrations.getTranslation` | `read` | Poll the status and result of a translation job. |
| `agentMigrations.migratePathway` | `blandai.api.agentMigrations.migratePathway` | `write` | Plan and build an agent from a legacy pathway graph. |
| `agentMigrations.migratePathways` | `blandai.api.agentMigrations.migratePathways` | `write` | Convert stored or inline pathways into agent scenarios. |
| `agentMigrations.migratePersona` | `blandai.api.agentMigrations.migratePersona` | `write` | Build an agent from a persona and its attached pathways. |
| `agentMigrations.startTranslation` | `blandai.api.agentMigrations.startTranslation` | `write` | Start an async job translating pathways into scenarios. |
| `agentOnboarding.approve` | `blandai.api.agentOnboarding.approve` | `destructive` | Claim a device-authorization code after the owner signs up in the browser. Called by the Bland dashboard, not by the bot. |
| `agents.attachNumbers` | `blandai.api.agents.attachNumbers` | `destructive` | Route inbound calls on your phone numbers to an agent. Marked destructive: live calls to these numbers reach this agent from now on, like agents.promote. |
| `agents.create` | `blandai.api.agents.create` | `write` | Create an agent with empty dev, staging, and production environments. |
| `agents.delete` | `blandai.api.agents.delete` | `destructive` | Soft-delete an agent. Versions and history are kept. |
| `agents.detachNumbers` | `blandai.api.agents.detachNumbers` | `destructive` | Stop routing inbound calls on phone numbers to an agent. Marked destructive: live calls to these numbers stop reaching this agent. |
| `agents.get` | `blandai.api.agents.get` | `read` | Retrieve an agent and its environment pointers. |
| `agents.getMemorySchema` | `blandai.api.agents.getMemorySchema` | `read` | Read what the agent remembers about each contact between calls. |
| `agents.getNumberBinding` | `blandai.api.agents.getNumberBinding` | `read` | Check which phone numbers are attached to an agent and whether each one answers on the production or staging environment. |
| `agents.getScenarioHistory` | `blandai.api.agents.getScenarioHistory` | `read` | List how one scenario changed across saved versions. |
| `agents.inferMemorySchema` | `blandai.api.agents.inferMemorySchema` | `write` | Generate a suggested memory schema by reading the agent. |
| `agents.list` | `blandai.api.agents.list` | `read` | List the agents in your organization, most recently updated first. |
| `agents.listDeployments` | `blandai.api.agents.listDeployments` | `read` | List an environment's deployment history, newest first. |
| `agents.listEnvironments` | `blandai.api.agents.listEnvironments` | `read` | List an agent's environments with their pinned versions. |
| `agents.promote` | `blandai.api.agents.promote` | `destructive` | Pin production to the version in staging, or to a version you name. Moves a version to production, where real calls use it. |
| `agents.publish` | `blandai.api.agents.publish` | `write` | Publish a version to the staging environment. |
| `agents.rollback` | `blandai.api.agents.rollback` | `destructive` | Repoint production at a previously deployed version. |
| `agents.update` | `blandai.api.agents.update` | `write` | Change an agent's display name. |
| `agentVariables.delete` | `blandai.api.agentVariables.delete` | `destructive` | Delete an environment variable from an agent. |
| `agentVariables.list` | `blandai.api.agentVariables.list` | `read` | List an environment's variables for an agent. |
| `agentVariables.set` | `blandai.api.agentVariables.set` | `destructive` | Set an environment variable on an agent. Marked destructive (X45): with `is_secret` it replaces a stored secret. |
| `agentVersions.create` | `blandai.api.agentVersions.create` | `write` | Save an agent configuration snapshot as a new version. |
| `agentVersions.get` | `blandai.api.agentVersions.get` | `read` | Retrieve a published version by its semantic version. |
| `agentVersions.getLatest` | `blandai.api.agentVersions.getLatest` | `read` | Retrieve the newest saved version with its full snapshot. |
| `agentVersions.list` | `blandai.api.agentVersions.list` | `read` | List an agent's saved versions, newest first. |
| `alarms.create` | `blandai.api.alarms.create` | `destructive` | Create an alarm configuration for your organization. Marked destructive (X63): when the alarm fires it posts to `webhook_config.url` (with its `headers`) and texts or emails everyone in `sms_numbers` and `email_addresses`. |
| `alarms.delete` | `blandai.api.alarms.delete` | `destructive` | Delete an alarm configuration. |
| `alarms.get` | `blandai.api.alarms.get` | `destructive` | Get a single alarm configuration by ID. Marked destructive (X6): `webhook_config.headers` is returned as set, and can carry a token. |
| `alarms.list` | `blandai.api.alarms.list` | `destructive` | List alarm configurations for your organization. Marked destructive (X6): each alarm's `webhook_config.headers` is returned as set, and can carry a token. |
| `alarms.listEvents` | `blandai.api.alarms.listEvents` | `read` | Get recent alarm events across all alarms in your organization. |
| `alarms.testNotifications` | `blandai.api.alarms.testNotifications` | `destructive` | Send a test alarm or recovery notification. |
| `alarms.toggle` | `blandai.api.alarms.toggle` | `write` | Enable or disable an alarm. |
| `alarms.trigger` | `blandai.api.alarms.trigger` | `destructive` | Manually trigger alarm evaluation with current data. |
| `alarms.update` | `blandai.api.alarms.update` | `destructive` | Update an alarm configuration. Marked destructive (X63): changes who the alarm texts, emails or posts to when it fires. |
| `apiKeys.create` | `blandai.api.apiKeys.create` | `destructive` | Create a full-access or restricted API key for your organization. Returns the new key once. |
| `apiKeys.delete` | `blandai.api.apiKeys.delete` | `destructive` | Revoke an API key. Deleting a key revokes it immediately. Any request still using it will fail. |
| `apiKeys.list` | `blandai.api.apiKeys.list` | `read` | List your organization's API keys and the permissions each one holds. Each `key` is the key's first 14 characters, never the key (live 2026-12-08). `type: org` needs `target_id`, the organization id (orgs.listMemberships). |
| `apiKeys.rename` | `blandai.api.apiKeys.rename` | `write` | Change the name of an API key. |
| `auditLogs.list` | `blandai.api.auditLogs.list` | `read` | Retrieve a paginated, filterable list of audit events for your organization. Designed for SIEM integration and compliance workflows. Audit logs are an enterprise feature and not yet available for all accounts. To enable audit logging for your organization, contact your Bland representative or reach out to sales (https://www.bland.ai/book-a-demo). |
| `batches.create` | `blandai.api.batches.create` | `destructive` | Create a new batch of calls using direct input. Dispatches one call per entry in `call_objects`, billed per connected minute. |
| `batches.get` | `blandai.api.batches.get` | `read` | Retrieve metadata for a specific batch. This does not include logs, use the logs endpoint for that. |
| `batches.getLogs` | `blandai.api.batches.getLogs` | `read` | Retrieve logs for a specific batch. |
| `batches.list` | `blandai.api.batches.list` | `read` | Retrieve a list of all batches created by your organization. |
| `batches.stop` | `blandai.api.batches.stop` | `destructive` | Stop a batch that is currently running or scheduled. |
| `billing.cancelAgentPhonePlan` | `blandai.api.billing.cancelAgentPhonePlan` | `destructive` | Cancel your organization's Agent Phone Plan at the end of its billing period, with an optional offboarding survey. |
| `billing.submitCancellationFeedback` | `blandai.api.billing.submitCancellationFeedback` | `write` | Answer the optional Agent Phone Plan offboarding survey after you've canceled. |
| `blockedNumbers.create` | `blandai.api.blockedNumbers.create` | `write` | Create one or more block rules to prevent specific phone numbers from reaching your inbound numbers. Call Blocking – Blocked numbers will be rejected before reaching any agent. Blocking can apply globally or to specific inbound lines. |
| `blockedNumbers.delete` | `blandai.api.blockedNumbers.delete` | `destructive` | Permanently delete a block rule. |
| `blockedNumbers.get` | `blandai.api.blockedNumbers.get` | `read` | Retrieve the details of a specific block rule. |
| `blockedNumbers.list` | `blandai.api.blockedNumbers.list` | `read` | Retrieve block rules associated with your inbound numbers. Block Rule Management – This endpoint returns block rules for either all global blocks or a specific inbound number, depending on the query parameters. |
| `blockedNumbers.update` | `blandai.api.blockedNumbers.update` | `write` | Update attributes of an existing block rule. You can only update fields like `reason` or `is_active`. Phone numbers and scope (global/inbound) are immutable after creation. |
| `calls.analyze` | `blandai.api.calls.analyze` | `destructive` | Analyzes a call of calls based using questions and goals. Runs a billed AI analysis over the call transcript. |
| `calls.get` | `blandai.api.calls.get` | `read` | Retrieve detailed information, metadata and transcripts for a call. Returns the call's transcript, recording link, summary, variables and price once the call ends (`completed` true); poll a few seconds apart while it runs. |
| `calls.getCorrectedTranscript` | `blandai.api.calls.getCorrectedTranscript` | `read` | Get the corrected transcript from your call's recording. |
| `calls.getRecording` | `blandai.api.calls.getRecording` | `read` | Retrieve an audio stream for a call recording. Returns the recording as a WAV file. |
| `calls.getTranscriptStreamUrl` | `blandai.api.calls.getTranscriptStreamUrl` | `destructive` | Get a short-lived, ready-to-connect WebSocket URL for a call's live post-transfer transcript stream. Returns a short-lived WebSocket URL (a bearer token in the URL) for the live transcript after a transfer to a human. |
| `calls.list` | `blandai.api.calls.list` | `read` | Returns a set of metadata for each call dispatched by your account. |
| `calls.listActive` | `blandai.api.calls.listActive` | `read` | Retrieve all currently active calls for your organization. Active calls include both queued and in-progress calls that have not yet completed. Needs `org_id` (the `x-bland-org-id` header): your organization id (orgs.listMemberships lists them). |
| `calls.listen` | `blandai.api.calls.listen` | `destructive` | Initiate a live listen session for an active call. Starts a live listen session for an active call, returning a WebSocket URL for real-time audio streaming. Returns a WebSocket URL that streams the live audio of an active call to whoever opens it. |
| `calls.listEvents` | `blandai.api.calls.listEvents` | `read` | Retrieve stream of events that occurred during the call. |
| `calls.listPathwayEvents` | `blandai.api.calls.listPathwayEvents` | `read` | Retrieve the pathway event timeline for a call — transcripts, node transitions, webhooks, tools, variable extraction, and every other side effect. |
| `calls.send` | `blandai.api.calls.send` | `destructive` | Send an AI phone call with a custom objective and actions. Places a real phone call to `phone_number`, billed per connected minute (Start plan $0.14/min). Run it through exactly one of `agent_id`, `persona_id`, `pathway_id` or `task`; `from` (the caller ID) never selects an agent. The response carries `call_id`; read the outcome with calls.get. One attempt only: Bland answers 429 for calls to one number less than 10 seconds apart, for a blacklisted number and at the plan's daily call cap. |
| `calls.stop` | `blandai.api.calls.stop` | `destructive` | "End an active phone call by call_id. This endpoint can also be used to cancel scheduled calls. |
| `calls.stopAll` | `blandai.api.calls.stopAll` | `destructive` | End all active phone calls on your account. |
| `calls.transfer` | `blandai.api.calls.transfer` | `destructive` | Transfer an in-progress call to a different phone number. Transfers a live call to another phone number, which then rings. |
| `citationSchemas.backfill` | `blandai.api.citationSchemas.backfill` | `destructive` | Retroactively apply one or more citation schemas to extract data from existing call transcripts. |
| `citationSchemas.create` | `blandai.api.citationSchemas.create` | `write` | Create a new citation schema for extracting structured data from call transcripts. |
| `citationSchemas.get` | `blandai.api.citationSchemas.get` | `read` | Retrieve a specific citation schema by ID. |
| `citationSchemas.list` | `blandai.api.citationSchemas.list` | `read` | Retrieve all citation schemas for your organization, including each schema's variables, groupings, and conditions. |
| `citationSchemas.update` | `blandai.api.citationSchemas.update` | `write` | Update an existing citation schema's name, description, or schema configuration. |
| `contactMemory.create` | `blandai.api.contactMemory.create` | `write` | Create a memory record for a contact scoped to a persona or agent number. If a record already exists for that pair, it is returned instead of creating a duplicate. |
| `contactMemory.get` | `blandai.api.contactMemory.get` | `read` | Retrieve a contact's full memory record by ID, including their conversation summary, structured facts, recent messages, and open items. |
| `contactMemory.listMessages` | `blandai.api.contactMemory.listMessages` | `read` | Retrieve the recent message history for a contact memory. Returns cross-channel messages (voice and SMS) in chronological order. |
| `contactMemory.reset` | `blandai.api.contactMemory.reset` | `destructive` | Permanently delete all memory for a contact scoped to a specific persona or agent number. All conversation history, facts, summaries, and entities for that pair are removed. This cannot be undone. This action is irreversible. All memory data (recent messages, summary, facts, entities) for this contact/persona pair will be permanently deleted. |
| `contactMemory.updateFacts` | `blandai.api.contactMemory.updateFacts` | `write` | Merge new facts into a contact's memory record. Existing keys are updated and new keys are added, but no keys are deleted. Facts are structured key-value pairs (e.g. name, plan, timezone) that persist across all conversations. |
| `contactMemory.updateSummary` | `blandai.api.contactMemory.updateSummary` | `write` | Overwrite the conversation summary for a contact memory. The summary is a plain-text overview of past interactions that the agent uses for context at the start of each conversation. |
| `contacts.find` | `blandai.api.contacts.find` | `read` | Find a contact by phone number, email, or external ID. Returns the contact with all identifiers, contact_memories (per persona/agent), and memory entities. |
| `contacts.get` | `blandai.api.contacts.get` | `read` | Retrieve a contact by its unique ID, including all identifiers, contact_memories (per persona/agent), and memory entities. |
| `contacts.list` | `blandai.api.contacts.list` | `read` | List all contacts for your organization. Each contact includes identifiers, contact_memories (per persona/agent), and memory entities. Paginated. |
| `contacts.merge` | `blandai.api.contacts.merge` | `destructive` | Merge two contacts into one. All data from the duplicate contact is moved to the primary contact, and the duplicate is deleted. |
| `contacts.resolve` | `blandai.api.contacts.resolve` | `write` | Find an existing contact or create a new one. |
| `contacts.update` | `blandai.api.contacts.update` | `write` | Update an existing contact's information. |
| `customTools.create` | `blandai.api.customTools.create` | `destructive` | Create a Custom Tool that can take AI input and call external APIs. Marked destructive (X45): `headers` stores a credential for the API the tool calls, and the agent sends call data to `url`. |
| `customTools.delete` | `blandai.api.customTools.delete` | `destructive` | Delete your Custom Tool. |
| `customTools.get` | `blandai.api.customTools.get` | `destructive` | Retrieve a Custom Tool you've created. Marked destructive (X6): the tool's request `headers` are returned as set, and can carry a token for the API it calls. |
| `customTools.list` | `blandai.api.customTools.list` | `destructive` | Retrieve Custom Tools you've created. Marked destructive (X6): each tool's request `headers` are returned as set, and can carry a token for the API it calls. |
| `customTools.update` | `blandai.api.customTools.update` | `destructive` | Change your Custom Tool's parameters and characteristics. Marked destructive (X45): `headers` replaces a stored credential, and the agent sends call data to `url`. |
| `dialingPools.create` | `blandai.api.dialingPools.create` | `destructive` | Create a new custom dialing pool with phone numbers for optimized call routing. Enterprise Feature - Custom dialing is only available on Enterprise plans. Contact your Bland representative for access. Custom dialing pools allow you to create collections of phone numbers that will be automatically selected based on geographic proximity to optimize call pickup rates. |
| `dialingPools.get` | `blandai.api.dialingPools.get` | `destructive` | Retrieve a specific custom dialing pool by its ID. Enterprise Feature - Custom dialing is only available on Enterprise plans. Contact your Bland representative for access. Retrieve details for a specific custom dialing pool using its unique identifier. Marked destructive: the response carries the pool's Twilio `encrypted_key`. |
| `dialingPools.list` | `blandai.api.dialingPools.list` | `destructive` | Retrieve all custom dialing pools for your organization. Enterprise Feature - Custom dialing is only available on Enterprise plans. Retrieve a list of all custom dialing pools that belong to your organization. Marked destructive: each pool carries the `encrypted_key` of the Twilio account it dials from. |
| `dialingPools.update` | `blandai.api.dialingPools.update` | `destructive` | Update an existing custom dialing pool with new phone numbers or credentials. Enterprise Feature - Custom dialing is only available on Enterprise plans. Contact your Bland representative for access. Update an existing custom dialing pool by replacing its phone numbers and/or Twilio credentials. This operation will completely replace the existing phone numbers with the new ones provided. |
| `dispositionBackfills.cancel` | `blandai.api.dispositionBackfills.cancel` | `write` | Stop a queued or running backfill. |
| `dispositionBackfills.create` | `blandai.api.dispositionBackfills.create` | `destructive` | Run a published disposition on an agent's past calls. |
| `dispositionBackfills.get` | `blandai.api.dispositionBackfills.get` | `read` | Check a backfill's status, progress, and cost. |
| `dispositionBackfills.getActive` | `blandai.api.dispositionBackfills.getActive` | `read` | Find the newest backfill of a disposition version without its ID. |
| `dispositionExtractors.create` | `blandai.api.dispositionExtractors.create` | `write` | Create an extractor with its first editable version. |
| `dispositionExtractors.get` | `blandai.api.dispositionExtractors.get` | `read` | Retrieve an extractor with its draft and published versions. |
| `dispositionExtractors.getVersion` | `blandai.api.dispositionExtractors.getVersion` | `read` | Retrieve one version of an extractor. |
| `dispositionExtractors.list` | `blandai.api.dispositionExtractors.list` | `read` | List the extractors available to an agent's dispositions. |
| `dispositionExtractors.publish` | `blandai.api.dispositionExtractors.publish` | `destructive` | Publish an extractor draft as an immutable version. |
| `dispositionExtractors.updateDraft` | `blandai.api.dispositionExtractors.updateDraft` | `write` | Edit an extractor's editable draft version. |
| `dispositionRuns.align` | `blandai.api.dispositionRuns.align` | `destructive` | Propose definition edits from a test run's corrections. |
| `dispositionRuns.correctValue` | `blandai.api.dispositionRuns.correctValue` | `write` | Record a corrected value for one call in a test run. |
| `dispositionRuns.create` | `blandai.api.dispositionRuns.create` | `destructive` | Run a disposition against completed production calls. |
| `dispositionRuns.exportCsv` | `blandai.api.dispositionRuns.exportCsv` | `read` | Download a test run's results as CSV. Returns the whole test run as a CSV file. |
| `dispositionRuns.get` | `blandai.api.dispositionRuns.get` | `read` | Retrieve a test run with live progress counts. |
| `dispositionRuns.list` | `blandai.api.dispositionRuns.list` | `read` | List test runs for a disposition. |
| `dispositionRuns.listCorrections` | `blandai.api.dispositionRuns.listCorrections` | `read` | List correction revisions for one call and value. |
| `dispositionRuns.listRows` | `blandai.api.dispositionRuns.listRows` | `read` | Page through a test run's per-call results. |
| `dispositions.create` | `blandai.api.dispositions.create` | `destructive` | Create a disposition with an initial draft definition. Marked destructive (X45): `values[].source.secrets` stores credentials the extractor uses. |
| `dispositions.delete` | `blandai.api.dispositions.delete` | `destructive` | Retire a disposition so it stops classifying new calls. Dispositions are enabled per organization. If your organization does not have them, every route under `/dispositions` returns `404`. |
| `dispositions.disable` | `blandai.api.dispositions.disable` | `write` | Stop a disposition from running on new calls. |
| `dispositions.estimate` | `blandai.api.dispositions.estimate` | `read` | Estimate a disposition's cost before publishing it or backfilling past calls. |
| `dispositions.get` | `blandai.api.dispositions.get` | `read` | Retrieve a disposition's summary and lifecycle state. |
| `dispositions.getDraft` | `blandai.api.dispositions.getDraft` | `read` | Retrieve a disposition's live draft definition. |
| `dispositions.getExtractorCatalog` | `blandai.api.dispositions.getExtractorCatalog` | `read` | List the published extractors a disposition can pin. |
| `dispositions.getJudgeCatalog` | `blandai.api.dispositions.getJudgeCatalog` | `read` | List the judges a disposition can pin for this agent. |
| `dispositions.getJudgeVersion` | `blandai.api.dispositions.getJudgeVersion` | `read` | Retrieve one version of a judge's rubric. |
| `dispositions.getModelProfileCatalog` | `blandai.api.dispositions.getModelProfileCatalog` | `read` | List the model profiles available to extractors. |
| `dispositions.getVariableCatalog` | `blandai.api.dispositions.getVariableCatalog` | `read` | List the agent variables a disposition can re-extract. |
| `dispositions.getVersion` | `blandai.api.dispositions.getVersion` | `read` | Retrieve one published disposition version. |
| `dispositions.list` | `blandai.api.dispositions.list` | `read` | List the dispositions defined on an agent. |
| `dispositions.listCallRuns` | `blandai.api.dispositions.listCallRuns` | `read` | Get the latest production disposition results for up to 100 of an agent's calls, with each run's values, status, and delivery timing. |
| `dispositions.listVersions` | `blandai.api.dispositions.listVersions` | `read` | List a disposition's published versions, newest first. |
| `dispositions.publish` | `blandai.api.dispositions.publish` | `destructive` | Publish a disposition draft as an immutable version. Publishes the draft; it then runs after every call at a recurring cost. Pass the `id` from dispositions.estimate to acknowledge that cost. |
| `dispositions.updateDraft` | `blandai.api.dispositions.updateDraft` | `destructive` | Replace a disposition's draft definition. Marked destructive (X45): `values[].source.secrets` replaces stored credentials. |
| `evalAgents.create` | `blandai.api.evalAgents.create` | `write` | Create a new eval agent, optionally seeded from a template. |
| `evalAgents.createVersion` | `blandai.api.evalAgents.createVersion` | `write` | Fork a new editable draft version of an eval agent. |
| `evalAgents.delete` | `blandai.api.evalAgents.delete` | `destructive` | Soft-delete an eval agent. |
| `evalAgents.get` | `blandai.api.evalAgents.get` | `read` | Fetch one eval agent and its current draft version. |
| `evalAgents.getVersion` | `blandai.api.evalAgents.getVersion` | `read` | Fetch one version of an eval agent. |
| `evalAgents.list` | `blandai.api.evalAgents.list` | `read` | List the eval agents in your organization. |
| `evalAgents.listVersions` | `blandai.api.evalAgents.listVersions` | `read` | List all versions of an eval agent. |
| `evalAgents.publish` | `blandai.api.evalAgents.publish` | `write` | Publish the agent's current draft as a new active version. |
| `evalAgents.update` | `blandai.api.evalAgents.update` | `write` | Update an eval agent's metadata or repoint its active version. |
| `evalAgents.updateVersion` | `blandai.api.evalAgents.updateVersion` | `write` | Edit a draft version's prompt, levels, targets, or weight. |
| `evalAgentTemplates.get` | `blandai.api.evalAgentTemplates.get` | `read` | Fetch a single shipped eval agent template by its key. |
| `evalAgentTemplates.list` | `blandai.api.evalAgentTemplates.list` | `read` | List the read-only library of shipped eval agent templates. |
| `evalRuns.cancel` | `blandai.api.evalRuns.cancel` | `write` | Cancel a pending, queued, or running eval run. Cancels an eval run in the `PENDING`, `QUEUED`, or `RUNNING` status. Runs in a terminal status return a `409` error. |
| `evalRuns.create` | `blandai.api.evalRuns.create` | `destructive` | Start a new eval run over a batch of calls. Runs the eval agents over the selected calls, billed per token; check the price first with evalRuns.estimate. |
| `evalRuns.estimate` | `blandai.api.evalRuns.estimate` | `read` | Preview the size and cost of a run before starting it. |
| `evalRuns.get` | `blandai.api.evalRuns.get` | `read` | Fetch one eval run and its current status and summary. |
| `evalRuns.getStatus` | `blandai.api.evalRuns.getStatus` | `read` | Check whether the Evals feature is enabled for your organization. |
| `evalRuns.list` | `blandai.api.evalRuns.list` | `read` | List eval runs in your organization, with optional filters. |
| `evalRuns.listAgentResults` | `blandai.api.evalRuns.listAgentResults` | `read` | List every individual judge verdict in an eval run. |
| `evalRuns.listAgentSnapshots` | `blandai.api.evalRuns.listAgentSnapshots` | `read` | List the frozen agent configurations a run scored against. |
| `evalRuns.listCallResults` | `blandai.api.evalRuns.listCallResults` | `read` | List the per-call results for an eval run. |
| `evalTemplates.create` | `blandai.api.evalTemplates.create` | `destructive` | Save a new eval agent template, from scratch or by snapshotting an existing eval agent. Marked destructive (X50): `visibility: public` makes the template visible to everyone. |
| `evalTemplates.delete` | `blandai.api.evalTemplates.delete` | `destructive` | Soft-delete a saved eval agent template. |
| `evalTemplates.get` | `blandai.api.evalTemplates.get` | `read` | Fetch one of your organization's saved eval agent templates. |
| `evalTemplates.list` | `blandai.api.evalTemplates.list` | `read` | List your organization's saved eval agent templates. |
| `evalTemplates.update` | `blandai.api.evalTemplates.update` | `destructive` | Update a saved eval agent template. The source pointers cannot be changed. Marked destructive (X50): `visibility: public` makes the template visible to everyone. |
| `guardRails.create` | `blandai.api.guardRails.create` | `write` | Create a new guard rail for compliance monitoring. Guard rails monitor AI responses during calls to catch compliance violations and trigger automated actions. Learn more in the Guard Rails documentation (https://docs.bland.ai/tutorials/guard-rails). |
| `guardRails.delete` | `blandai.api.guardRails.delete` | `destructive` | Delete a guard rail. Deleting a guard rail will remove it from all attached sources (personas, pathways, inbound numbers). Calls using those sources will no longer be monitored by this guard rail. |
| `guardRails.get` | `blandai.api.guardRails.get` | `read` | Retrieve a specific guard rail by ID. |
| `guardRails.list` | `blandai.api.guardRails.list` | `read` | Retrieve a list of all guard rails in your organization. |
| `guardRails.update` | `blandai.api.guardRails.update` | `write` | Update an existing guard rail configuration. The `type` field cannot be changed after creation. To change the type, delete the guard rail and create a new one. |
| `knowledge.chat` | `blandai.api.knowledge.chat` | `destructive` | Performs a conversational query against knowledge base items with context. Query a knowledge base item using natural language and receive contextual responses. This endpoint supports both direct queries and conversational context through message history. |
| `knowledge.createSuggestion` | `blandai.api.knowledge.createSuggestion` | `write` | Creates a new suggestion (Q&A pair) for a knowledge base item. Add a question and answer pair to improve a knowledge base item. These suggestions help enhance the knowledge base item's ability to respond to specific queries that may not be well-covered by the existing content. |
| `knowledge.delete` | `blandai.api.knowledge.delete` | `destructive` | Soft deletes a knowledge base item by setting its status to 'DELETED'. Marks a knowledge base item as deleted by setting its status to `"DELETED"`. This is a soft delete operation - the knowledge base item data is retained but becomes inaccessible for normal operations. |
| `knowledge.discoverUrls` | `blandai.api.knowledge.discoverUrls` | `read` | Discovers URLs from a website's sitemap for web scraping. Analyzes a website to discover available URLs from its sitemap. This is useful for finding all the pages available on a website before creating a web scraping knowledge base item. |
| `knowledge.get` | `blandai.api.knowledge.get` | `read` | Retrieves a specific knowledge base item by ID. Returns detailed information about a specific knowledge base item, including its current status, metadata, and file information (if applicable). |
| `knowledge.learn` | `blandai.api.knowledge.learn` | `write` | Creates a new knowledge base item by uploading a file. Upload a file to create a knowledge base item that can be used to provide contextual information to your AI agents. Supported file formats include PDF, Word documents, text files, and more. |
| `knowledge.list` | `blandai.api.knowledge.list` | `read` | Retrieves a paginated list of knowledge base items for the authenticated organization. Returns all knowledge base items in your organization with pagination support. Use this endpoint to browse your available knowledge base items and their current status. |
| `knowledge.update` | `blandai.api.knowledge.update` | `write` | Updates a knowledge base item's name and/or description. Updates the metadata (name and description) of an existing knowledge base item. This endpoint does not modify the content of the knowledge base item, only its descriptive information. |
| `memory.addCall` | `blandai.api.memory.addCall` | `write` | Add an existing call to a memory. |
| `memory.addUser` | `blandai.api.memory.addUser` | `write` | Add a new user/phone number to an existing memory. |
| `memory.create` | `blandai.api.memory.create` | `write` | Create a new memory to organize and track call interactions by phone numbers. |
| `memory.delete` | `blandai.api.memory.delete` | `destructive` | Permanently delete an entire memory and all associated data including users, calls, and metadata. |
| `memory.get` | `blandai.api.memory.get` | `read` | Retrieve detailed information about a specific memory store and its users. |
| `memory.getContext` | `blandai.api.memory.getContext` | `read` | Retrieve the full memory context for a contact scoped to a persona or agent number. Returns everything the agent sees at the start of a conversation: summary, facts, recent messages, entities, and open items. |
| `memory.getUser` | `blandai.api.memory.getUser` | `read` | Retrieve detailed memory information for a specific user or phone number in a memory store. |
| `memory.list` | `blandai.api.memory.list` | `read` | Retrieve all memory stores associated with your account. |
| `memory.listChanges` | `blandai.api.memory.listChanges` | `read` | Retrieve what memory was captured or updated during a specific call or SMS conversation. Shows the memory state before and after the interaction. |
| `memory.removeCall` | `blandai.api.memory.removeCall` | `destructive` | Remove a specific call from a memory. |
| `memory.removeUser` | `blandai.api.memory.removeUser` | `destructive` | Remove a specific user/phone number and all their associated data from a memory. |
| `memory.searchUserCalls` | `blandai.api.memory.searchUserCalls` | `read` | Retrieve call history and data for a specific user/phone number within a memory. |
| `memory.setEnabled` | `blandai.api.memory.setEnabled` | `write` | Enable or disable memory for a pathway or persona version. |
| `memory.update` | `blandai.api.memory.update` | `write` | Update the name of an existing memory. |
| `memory.updateUser` | `blandai.api.memory.updateUser` | `write` | Update the metadata and summary information for a specific user within a memory. |
| `migrationSplits.delete` | `blandai.api.migrationSplits.delete` | `destructive` | Remove a pathway's migration split so all its traffic runs on the pathway. Removes the migration split from a V1 pathway. From the next call, all of the pathway's traffic runs on the pathway. A rollout over the split never blocks this request, and the rollout ends. The request succeeds even when the pathway has no split. Delete the split before you attach the pathway's numbers to an agent or a persona: while a split exists, even at `0%`, Attach Numbers to Agent (https://docs.bland.ai/api-v2/post/agents-id-inbound-attach) and Attach Phone Numbers to Persona (https://docs.bland.ai/api-v1/post/personas-id-inbound-attach) return `409 MIGRATION_EXPERIMENT_NUMBER` for those numbers. To keep the split but send no traffic, use Set Migration Split (https://docs.bland.ai/api-v1/put/convo-pathway-id-migration-split) with `v2_percentage` set to `0`. Requires an admin, owner, or operator role. |
| `migrationSplits.get` | `blandai.api.migrationSplits.get` | `read` | Check how much of a V1 pathway's traffic goes to a V2 agent. Returns the migration split on a V1 pathway, or `null` when the pathway has none. A split sends a share of the pathway's inbound calls, Send Call (https://docs.bland.ai/api-v1/post/calls) requests, and new text conversations to a V2 agent. Set Migration Split (https://docs.bland.ai/api-v1/put/convo-pathway-id-migration-split) describes exactly which traffic it routes. A split at `0%` still exists and is returned. |
| `migrationSplits.set` | `blandai.api.migrationSplits.set` | `destructive` | Send a share of a V1 pathway's calls and texts to a V2 agent. Creates or replaces the migration split on a V1 pathway. A split sends `v2_percentage` percent of the pathway's traffic to a V2 agent, which runs its `production` version. The rest runs on the pathway exactly as before. Your requests and phone numbers keep naming the pathway. A pathway has at most one split, so a `PUT` to a pathway that already has one replaces its agent and share. Changes apply from the next call. Set `v2_percentage` to `0` to roll back. A rollback skips every agent check below and is accepted while a rollout is running. To remove the split entirely, use Delete Migration Split (https://docs.bland.ai/api-v1/delete/convo-pathway-id-migration-split). For a walkthrough, see Migrate an API integration without changing its request (https://docs.bland.ai/platform/migrate-api-integrations). |
| `migrationSplits.updatePolicy` | `blandai.api.migrationSplits.updatePolicy` | `destructive` | Change whether the request's call settings or the agent's win on traffic a migration split sends to an agent. Changes only the `request_policy` of an existing migration split. The share of traffic and the agent stay as they are, so this request is accepted while a rollout is moving the pathway's share. The new policy applies from the next call. Set Migration Split (https://docs.bland.ai/api-v1/put/convo-pathway-id-migration-split) describes what each policy does. Requires an admin, owner, or operator role. |
| `models.list` | `blandai.api.models.list` | `read` | List Bland's TTS models in an OpenAI-compatible catalog. No API key required, so tooling can discover models before authenticating. |
| `models.listTts` | `blandai.api.models.listTts` | `read` | List what each TTS model supports. |
| `models.listVoiceModels` | `blandai.api.models.listVoiceModels` | `read` | List the voice model generations used for cloning and the v1 voice catalog. |
| `nodeTests.get` | `blandai.api.nodeTests.get` | `read` | Retrieve a node test run. |
| `nodeTests.run` | `blandai.api.nodeTests.run` | `destructive` | Start a node test run for a given node and pathway with a new prompt and sample conversations. |
| `numberPorts.cancel` | `blandai.api.numberPorts.cancel` | `destructive` | Cancel an in-progress number porting request. |
| `numberPorts.checkPortability` | `blandai.api.numberPorts.checkPortability` | `read` | Check whether phone numbers are eligible for porting to Bland. |
| `numberPorts.initiate` | `blandai.api.numberPorts.initiate` | `destructive` | Submit a number porting request to transfer phone numbers from another carrier to Bland. |
| `numberPorts.list` | `blandai.api.numberPorts.list` | `read` | List all number porting requests for your organization. |
| `numberPorts.uploadDocument` | `blandai.api.numberPorts.uploadDocument` | `write` | Upload a Letter of Authorization (LOA) or proof of ownership document for number porting. |
| `numbers.createInboundSession` | `blandai.api.numbers.createInboundSession` | `destructive` | Create a session token that can be used to pass variables to inbound calls via SIP headers. This allows you to tie specific data to a call session before the call is initiated. This endpoint creates a session token that can be used to pass variables to inbound calls when connecting via SIP. When you create a session using this endpoint, you receive a token that can be passed as the `x-bland-session-id` SIP header. Any call made to your inbound number with this header will automatically include the variables you specified when creating the session. Use Case: This is particularly useful when you need to pass context or variables to an inbound call before the caller connects. For example, you might want to include customer information, campaign data, or other relevant context that your pathway can access during the call. |
| `numbers.delete` | `blandai.api.numbers.delete` | `destructive` | Remove an inbound number that was uploaded through your own Twilio account. See Custom Twilio Integration for more information. |
| `numbers.get` | `blandai.api.numbers.get` | `read` | Retrieve settings for your inbound phone number. |
| `numbers.getVoicePool` | `blandai.api.numbers.getVoicePool` | `read` | List the voices in an inbound number's voice pool. |
| `numbers.import` | `blandai.api.numbers.import` | `write` | Add inbound numbers to Bland from your own Twilio account. See Custom Twilio Integration for more information. |
| `numbers.list` | `blandai.api.numbers.list` | `read` | Retrieves a list of all inbound phone numbers configured for your account, along with their associated settings. |
| `numbers.purchase` | `blandai.api.numbers.purchase` | `destructive` | Purchase a new phone number (inbound/outbound). ($15/mo. subscription using your stored payment method). Buys a phone number, billed to the organization. |
| `numbers.setVoicePool` | `blandai.api.numbers.setVoicePool` | `destructive` | Replace the voice pool on an inbound number. Marked destructive: changes the voices live callers on the number hear. |
| `numbers.update` | `blandai.api.numbers.update` | `destructive` | Update your inbound agent's settings, prompt and other details. Marked destructive (X63): `webhook` sends every inbound call's transcript and details on this number to that URL. |
| `numbers.updateLabel` | `blandai.api.numbers.updateLabel` | `write` | Update the label shown for one of your inbound phone numbers. |
| `orgs.create` | `blandai.api.orgs.create` | `write` | Create a new organization. |
| `orgs.delete` | `blandai.api.orgs.delete` | `destructive` | Delete an organization. |
| `orgs.get` | `blandai.api.orgs.get` | `read` | Retrieve details of an organization. |
| `orgs.getBilling` | `blandai.api.orgs.getBilling` | `read` | Retrieve the current billing details for an organization. |
| `orgs.getRefill` | `blandai.api.orgs.getRefill` | `read` | Retrieve the recharge amount for an organization's billing. |
| `orgs.getServiceVersion` | `blandai.api.orgs.getServiceVersion` | `read` | Retrieve the current version of a specified service for an organization. |
| `orgs.leave` | `blandai.api.orgs.leave` | `destructive` | Remove the authenticated user from an organization. |
| `orgs.listMembers` | `blandai.api.orgs.listMembers` | `read` | Retrieve the list of members in an organization. |
| `orgs.listMemberships` | `blandai.api.orgs.listMemberships` | `read` | Retrieve a list of organizations the authenticated user is a member of. |
| `orgs.listServiceVersions` | `blandai.api.orgs.listServiceVersions` | `read` | Retrieve a list of available versions for a specified service within an organization. |
| `orgs.setServiceVersion` | `blandai.api.orgs.setServiceVersion` | `write` | Update the current version of a specified service for an organization. |
| `orgs.updateMemberPermissions` | `blandai.api.orgs.updateMemberPermissions` | `destructive` | Modify the permissions of an existing member within an organization. |
| `orgs.updateMembers` | `blandai.api.orgs.updateMembers` | `destructive` | Add or remove members from an organization. |
| `orgs.updateProperties` | `blandai.api.orgs.updateProperties` | `write` | Modify specific properties of an organization. |
| `outcomes.create` | `blandai.api.outcomes.create` | `write` | Create an outcome script for your organization. An outcome is a JavaScript script that reads a finished call or SMS conversation and returns structured data. The API calls outcomes dispositions. Pass outcome IDs in `disposition_ids` on Send Call (https://docs.bland.ai/api-v1/post/calls) or Send SMS (https://docs.bland.ai/api-v1/post/sms-send), and they run when the conversation ends. See Outcomes (https://docs.bland.ai/tutorials/outcomes) for how they work. Outcomes are available on enterprise plans. Creating, updating, deleting and running an outcome requires the Owner, Admin or Operator role. Dispositions on V2 agents are a separate feature with their own endpoints (https://docs.bland.ai/api-v2/get/agents-id-dispositions). |
| `outcomes.delete` | `blandai.api.outcomes.delete` | `destructive` | Delete an outcome. A deleted outcome stops running and no longer appears in List Outcomes (https://docs.bland.ai/api-v1/get/dispositions). |
| `outcomes.get` | `blandai.api.outcomes.get` | `read` | Get an outcome and its current script. |
| `outcomes.getRun` | `blandai.api.outcomes.getRun` | `read` | Get one saved run of an outcome. |
| `outcomes.list` | `blandai.api.outcomes.list` | `read` | List your organization's outcomes. Returns your outcomes, newest first. Deleted outcomes aren't included. |
| `outcomes.listRuns` | `blandai.api.outcomes.listRuns` | `read` | List the saved runs of an outcome. Returns the outcome's runs, newest first. |
| `outcomes.run` | `blandai.api.outcomes.run` | `destructive` | Run an outcome on one call or SMS conversation. Runs the outcome's current script on a single conversation and returns the result. Use it to test a script, or to re-run an outcome on a past call. To run it on more conversations, send one request per conversation. Each run is saved, so you can read it back later with List Outcome Runs (https://docs.bland.ai/api-v1/get/dispositions-id-run). |
| `outcomes.update` | `blandai.api.outcomes.update` | `write` | Rename an outcome, replace its script or change its metadata. Send only the fields you want to change. Updating `script` saves a new version and increases `snippet_version` by 1. Runs after that use the new version. |
| `pathwayChats.create` | `blandai.api.pathwayChats.create` | `write` | Create an instance of a pathway chat, which can be used to send and receive messages to the pathway. |
| `pathwayChats.get` | `blandai.api.pathwayChats.get` | `read` | Get conversation history for a pathway chat. |
| `pathwayChats.send` | `blandai.api.pathwayChats.send` | `destructive` | Send a message to a pathway and receive a response. |
| `pathwayFolders.create` | `blandai.api.pathwayFolders.create` | `write` | Creates a new folder for the authenticated user. |
| `pathwayFolders.delete` | `blandai.api.pathwayFolders.delete` | `destructive` | Deletes a specific folder for the authenticated user. The folder must be empty to be deleted. |
| `pathwayFolders.list` | `blandai.api.pathwayFolders.list` | `read` | Retrieves all folders for the authenticated user, including folder ID, name, and parent folder ID. |
| `pathwayFolders.listPathways` | `blandai.api.pathwayFolders.listPathways` | `read` | Retrieves all pathways within a specific folder for the authenticated user. |
| `pathwayFolders.movePathway` | `blandai.api.pathwayFolders.movePathway` | `write` | Moves a pathway to a different folder or to the root level. |
| `pathwayFolders.update` | `blandai.api.pathwayFolders.update` | `write` | Updates the name of a specific folder for the authenticated user. |
| `pathways.create` | `blandai.api.pathways.create` | `write` | Create a new conversational pathway. |
| `pathways.delete` | `blandai.api.pathways.delete` | `destructive` | Delete your conversational pathway. |
| `pathways.generate` | `blandai.api.pathways.generate` | `destructive` | Create an asynchronous pathway generation job from a detailed prompt. |
| `pathways.get` | `blandai.api.pathways.get` | `read` | Returns a set of information about the conversational pathway in your account - including the name, description, nodes and edges. |
| `pathways.getGenerationStatus` | `blandai.api.pathways.getGenerationStatus` | `read` | Poll pathway generation status and retrieve the generated pathway ID when ready. |
| `pathways.getSessionToken` | `blandai.api.pathways.getSessionToken` | `destructive` | Creates a new pathway session token for the authenticated user. This token can be used to access pathway chat and expires after 1 hour. Marked destructive: it returns a session token for pathway chat (valid 1 hour). |
| `pathways.list` | `blandai.api.pathways.list` | `read` | Returns a set of information about all the conversational pathways in your account - including the name, description, nodes and edges. |
| `pathways.promote` | `blandai.api.pathways.promote` | `destructive` | Promote a pathway version for a pathway ID to either staging or production environment. |
| `pathways.update` | `blandai.api.pathways.update` | `write` | Update a conversational pathway's fields - including name, description, nodes and edges. |
| `pathwayVersions.create` | `blandai.api.pathwayVersions.create` | `write` | Creates a new version of a specific pathway, including its name, nodes, and edges. |
| `pathwayVersions.delete` | `blandai.api.pathwayVersions.delete` | `destructive` | Marks a specific version of a pathway as archived, effectively deleting it from active use. |
| `pathwayVersions.get` | `blandai.api.pathwayVersions.get` | `read` | Retrieves a specific version of a pathway, including its name, nodes, edges, version number, and latest status. |
| `pathwayVersions.list` | `blandai.api.pathwayVersions.list` | `read` | Retrieves all versions of a specific pathway, including version number, creation date, name, and latest status. |
| `pathwayVersions.update` | `blandai.api.pathwayVersions.update` | `write` | Updates a specific version of a pathway, including its version name, nodes, and edges. |
| `personas.attachNumbers` | `blandai.api.personas.attachNumbers` | `destructive` | Attach one or more inbound phone numbers to a persona. The same endpoint handles voice, SMS, and WhatsApp numbers — channel capability is determined by the number's own configuration, not by this call. Marked destructive: live calls to these numbers reach this persona from now on. |
| `personas.create` | `blandai.api.personas.create` | `write` | Create a new persona. |
| `personas.delete` | `blandai.api.personas.delete` | `destructive` | Delete a persona. Deleting a persona will remove all versions and configuration data permanently. Any phone numbers currently using this persona will need to be reconfigured with a different persona or direct configuration. |
| `personas.detachNumbers` | `blandai.api.personas.detachNumbers` | `destructive` | Detach one or more inbound phone numbers from a persona. Detached numbers will no longer use the persona's configuration and will have their persona settings cleared. Marked destructive: live calls to these numbers stop reaching this persona. |
| `personas.get` | `blandai.api.personas.get` | `read` | Retrieve a specific persona. |
| `personas.getVersion` | `blandai.api.personas.getVersion` | `read` | Retrieve a specific persona version. |
| `personas.list` | `blandai.api.personas.list` | `read` | Retrieve a list of all personas in your organization. |
| `personas.listVersions` | `blandai.api.personas.listVersions` | `read` | Retrieve all versions of a specific persona. |
| `personas.promoteVersion` | `blandai.api.personas.promoteVersion` | `destructive` | Promote a persona's draft version to production. |
| `personas.update` | `blandai.api.personas.update` | `write` | Update an existing persona configuration. |
| `personas.updateNumberSettings` | `blandai.api.personas.updateNumberSettings` | `write` | Update persona-specific settings for a phone number attached to a persona. Use this to configure per-number pathway overrides while still using the persona's base configuration. |
| `postCallWebhooks.create` | `blandai.api.postCallWebhooks.create` | `destructive` | Create and send post call webhooks for specified calls. Sends the post-call webhook for the given calls now, to the webhook URL in the request. |
| `postCallWebhooks.get` | `blandai.api.postCallWebhooks.get` | `read` | Get the post call webhook data for a specific call. |
| `postCallWebhooks.resend` | `blandai.api.postCallWebhooks.resend` | `destructive` | Resend post call webhooks for specified calls. Sends the post-call webhook for the given calls again, to the URL each call has. |
| `prompts.create` | `blandai.api.prompts.create` | `write` | Create and store a prompt for future use. |
| `prompts.get` | `blandai.api.prompts.get` | `read` | Retrieves data for a specific prompt_id. |
| `prompts.list` | `blandai.api.prompts.list` | `read` | Retrieves all your saved prompts. |
| `simulationSets.create` | `blandai.api.simulationSets.create` | `write` | Create a simulation set that runs each scenario multiple times to detect flaky behavior. Returns immediately while simulations execute asynchronously. |
| `simulationSets.get` | `blandai.api.simulationSets.get` | `read` | Retrieve a simulation set with its statistics including pass rates, flakiness detection, and score distributions. |
| `sip.attach` | `blandai.api.sip.attach` | `destructive` | Attach SIP configuration to one or more phone numbers for inbound and/or outbound routing. Marked destructive: live calls on the number go through this SIP trunk, with its auth and headers. |
| `sip.detach` | `blandai.api.sip.detach` | `destructive` | Remove SIP configuration from a phone number for specified directions. Marked destructive: live calls on the number stop going through the SIP trunk. |
| `sip.discover` | `blandai.api.sip.discover` | `read` | Auto-discover optimal SIP connection settings by probing your endpoint with DNS resolution and SIP OPTIONS. |
| `sip.generatePassword` | `blandai.api.sip.generatePassword` | `destructive` | Generate a strong, PBX-safe SIP password for register-based authentication, at a configurable length. Generates a cryptographically-random password suitable for a trunk's `register_auth.password`. The character set is unambiguous (no `0`/`O`/`1`/`l`/`I`) and avoids characters that need escaping in PBX configs or SIP URIs, so it pastes safely into Asterisk / FreeSWITCH / 3CX. The result always satisfies the 8–256 length bounds the attach (https://docs.bland.ai/api-v1/post/sip-attach) schema enforces. Marked destructive: it returns a new SIP password. |
| `sip.getConfig` | `blandai.api.sip.getConfig` | `destructive` | Retrieve the current SIP configuration for a phone number. Marked destructive (X6): the trunk's custom SIP `headers` are returned as set, and can carry a token. |
| `sip.getDiscoveryStatus` | `blandai.api.sip.getDiscoveryStatus` | `read` | Poll the status and results of a SIP endpoint discovery session. |
| `sip.getOutboundSetup` | `blandai.api.sip.getOutboundSetup` | `read` | Get Bland's SIP server details and PBX configuration instructions for outbound call routing. |
| `sip.getTestCallStatus` | `blandai.api.sip.getTestCallStatus` | `read` | Poll the status and trace of a SIP test call. |
| `sip.getTrunkHealth` | `blandai.api.sip.getTrunkHealth` | `read` | Get the health status of a SIP trunk by probing the endpoint with SIP OPTIONS. |
| `sip.listCalls` | `blandai.api.sip.listCalls` | `read` | Retrieve SIP call logs for a phone number with cursor-based pagination. |
| `sip.listFirewallIps` | `blandai.api.sip.listFirewallIps` | `read` | Get Bland's static SIP signaling and media IP addresses and ports for your region. Use these to configure your firewall and SBC. |
| `sip.listNumbers` | `blandai.api.sip.listNumbers` | `read` | List all phone numbers with SIP configurations for your organization. |
| `sip.parseDestination` | `blandai.api.sip.parseDestination` | `read` | Parse and validate a raw SIP destination string into its host, port, user, and transport before attaching it to a trunk. |
| `sip.sendTestCall` | `blandai.api.sip.sendTestCall` | `destructive` | Place a live test call to your SIP endpoint to verify connectivity. Rate limited to 10 calls per 15 minutes. |
| `sip.updateConfig` | `blandai.api.sip.updateConfig` | `write` | Update advanced SIP configuration including failover, codecs, and alerts. |
| `sip.updateDirection` | `blandai.api.sip.updateDirection` | `write` | Update an existing SIP routing direction for a phone number. |
| `sms.analyze` | `blandai.api.sms.analyze` | `destructive` | Answer questions and extract information from an SMS conversation. |
| `sms.clearConversation` | `blandai.api.sms.clearConversation` | `destructive` | Hides all messages in an SMS conversation from the AI's future responses (without permanently deleting them). For development/debugging. Enterprise Feature - SMS is only available on Enterprise plans. Contact your Bland representative for access. |
| `sms.getA2pStatus` | `blandai.api.sms.getA2pStatus` | `read` | Check the status of an A2P registration. Enterprise Feature - SMS is only available on Enterprise plans. Contact your Bland representative for access. |
| `sms.listMessages` | `blandai.api.sms.listMessages` | `read` | Get the list of SMS messages for a given conversation. Enterprise Feature - SMS is only available on Enterprise plans. Contact your Bland representative for access. |
| `sms.listNumbers` | `blandai.api.sms.listNumbers` | `read` | Retrieve all phone numbers configured for SMS, along with their configuration and conversation counts. Pass `?channel=whatsapp` or `?channel=imessage` to return WhatsApp or iMessage configurations instead of SMS. Enterprise Feature - SMS is only available on Enterprise plans. Contact your Bland representative for access. |
| `sms.registerA2p` | `blandai.api.sms.registerA2p` | `destructive` | Learn how to register your A2P brand using our API. This guide covers all you need to know about making a POST request, including required parameters, error handling, and response expectations. Enterprise Feature - SMS is only available on Enterprise plans. Contact your Bland representative for access. # Registering an A2P Brand via API. This documentation provides detailed information on how to register an Application-to-Person (A2P) brand by making a POST request to our API. The process involves submitting your brand's details for registration and verification purposes. |
| `sms.send` | `blandai.api.sms.send` | `destructive` | Send an SMS message from an agent to a user. This creates or resumes a conversation and triggers processing workflows. SMS is available on Enterprise plans and on the Agent Phone Plan (https://docs.bland.ai/platform/agent-phone-plan). WhatsApp and iMessage are Enterprise only. Contact your Bland representative for Enterprise access. Sends a real text message from one of your Bland numbers. Send `idempotency_key` (the `idempotency-key` header) to make a retry safe. One attempt only. |
| `sms.sendBatch` | `blandai.api.sms.sendBatch` | `destructive` | Send SMS messages to a large list of recipients from a pre-uploaded CSV file. Processing is handled asynchronously via a background workflow. Enterprise Feature - SMS batch sending is only available on Enterprise plans. Contact your Bland representative for access. Each conversation runs whatever `agent_number` is assigned to. A batch takes no pathway, persona, or agent of its own, and migration splits don't apply to it. To send a batch from a V2 agent, attach `agent_number` to the agent with Attach Numbers to Agent (https://docs.bland.ai/api-v2/post/agents-id-inbound-attach). If that agent's Messages channel is turned off, for the agent or for this number, the request fails with `403` and error code `CHANNEL_DISABLED`. Sends a real text message to every recipient. |
| `sms.updateConfig` | `blandai.api.sms.updateConfig` | `destructive` | Update the SMS configuration for a phone number owned by the authenticated user. Updating a number's messaging settings requires an Enterprise plan or an Agent Phone Plan. This endpoint doesn't attach a number to a V2 agent. It has no `agent_id` parameter and drops one without an error. To run an agent on the number, use Attach Numbers to Agent (https://docs.bland.ai/api-v2/post/agents-id-inbound-attach). On a number attached to an agent or a persona, replies don't use `objective`, `tools`, `temperature`, `pathway_id`, `pathway_version`, or `start_node_id`. `webhook`, the timeout fields, and `summary_prompt` still apply. `disposition_ids` and `citation_schema_ids` don't run on a conversation that runs an agent. The agent's Dispositions (https://docs.bland.ai/agents/dispositions) run instead. Marked destructive (X63): `webhook` receives every agent reply on the number with the chat history. |
| `sms.updateNumber` | `blandai.api.sms.updateNumber` | `write` | Update your SMS agent's configuration. Enterprise Feature - SMS is only available on Enterprise plans. Contact your Bland representative for access. |
| `sms.updateWebhook` | `blandai.api.sms.updateWebhook` | `destructive` | Update the webhook for a given phone number. Enterprise Feature - SMS is only available on Enterprise plans. Contact your Bland representative for access. Marked destructive (X63): the URL receives every SMS event on the number (incoming messages, agent replies, status changes). |
| `smsConversations.create` | `blandai.api.smsConversations.create` | `write` | Create an SMS conversation with specific pathway state without triggering immediate message sending. Creates the conversation without sending a message. |
| `smsConversations.delete` | `blandai.api.smsConversations.delete` | `destructive` | Delete a specific conversation and all of its associated messages. This action is permanent. Enterprise Feature - SMS is only available on Enterprise plans. Contact your Bland representative for access. |
| `smsConversations.deleteMessages` | `blandai.api.smsConversations.deleteMessages` | `destructive` | Delete SMS conversations by their IDs. Enterprise Feature - SMS is only available on Enterprise plans. Contact your Bland representative for access. |
| `smsConversations.end` | `blandai.api.smsConversations.end` | `destructive` | Close a conversation for good, typically when a human rep is done with it. Enterprise Feature - SMS is only available on Enterprise plans. Ends the conversation without handing it back to the agent. Use it when a human rep has finished a thread they took over (https://docs.bland.ai/api-v1/post/sms-conversations-handoff) and the agent should not resume, or whenever your platform wants to close an active thread cleanly. It also works on threads that were never handed off. |
| `smsConversations.get` | `blandai.api.smsConversations.get` | `read` | Retrieve a single SMS conversation and its messages by its ID. Enterprise Feature - SMS is only available on Enterprise plans. Contact your Bland representative for access. |
| `smsConversations.getWebhook` | `blandai.api.smsConversations.getWebhook` | `read` | Retrieve the webhook delivery log for an SMS conversation, including the payload, URL, response codes, and timing. Enterprise Feature - SMS is only available on Enterprise plans. Contact your Bland representative for access. |
| `smsConversations.handOff` | `blandai.api.smsConversations.handOff` | `destructive` | Pause the agent on a conversation so a human can take over the thread. Enterprise Feature - SMS is only available on Enterprise plans. Hands a live messaging thread to a human. After this call:. - The agent stops replying on this conversation. Inbound messages are still stored, and each one still fires the message webhook (https://docs.bland.ai/tutorials/post-call-webhooks#sms-webhooks) with `sender: "USER"`, so your system sees every reply in real time. - The inactivity timeout is suspended. - Your human replies on the same thread, from the same number, with Send Message on Conversation (https://docs.bland.ai/api-v1/post/sms-conversations-messages). - A `status: "human_handoff"` webhook fires once at the transition. Marked destructive (X63): the agent stops answering, and `webhook` replaces where the conversation's messages go. |
| `smsConversations.list` | `blandai.api.smsConversations.list` | `read` | Retrieve a paginated list of SMS conversations for the authenticated user, with filtering, sorting, and metadata. Enterprise Feature - SMS is only available on Enterprise plans. Contact your Bland representative for access. |
| `smsConversations.resume` | `blandai.api.smsConversations.resume` | `destructive` | Hand a conversation back to the agent after a human handoff. Enterprise Feature - SMS is only available on Enterprise plans. Clears the human handoff so the agent replies again on the next inbound message. Optionally moves the pathway to a specific node first, and optionally sends a message or generates one right away. A `status: "human_handoff_ended"` webhook fires. If the pathway is still sitting on the Transfer to Human node, pass `node_id` so the agent continues somewhere useful. Otherwise the next inbound message re-enters that node and hands the thread off again. Hands the conversation back to the agent, which then answers incoming texts again. |
| `smsConversations.sendMessage` | `blandai.api.smsConversations.sendMessage` | `destructive` | Send a message on an existing conversation from the agent number, as a human rep or as the agent. Enterprise Feature - SMS is only available on Enterprise plans. Sends a fixed message on a specific conversation. The message goes out from the conversation's agent number to the user's number, is stored on the thread, and fires the message webhook with `sender` set to `"HUMAN"` (default) or `"AGENT"`. Unlike Send SMS (https://docs.bland.ai/api-v1/post/sms-send), this is keyed on the conversation ID rather than the number pair, so it always lands on this thread, including while the conversation is handed off to a human. Sends a real text message in the conversation. Send `idempotency_key` (the `idempotency-key` header) to make a retry safe. One attempt only. |
| `smsConversations.update` | `blandai.api.smsConversations.update` | `write` | Updates properties of an existing SMS conversation. Enterprise Feature - This endpoint is available for enterprise customers only. |
| `testAnalytics.get` | `blandai.api.testAnalytics.get` | `read` | Get basic testing analytics for a pathway over a time window. |
| `testAnalytics.getEnhanced` | `blandai.api.testAnalytics.getEnhanced` | `read` | Get enhanced testing analytics including node failure heatmap, weakest link, trend analysis, and Sankey flow data. |
| `testRuns.analyze` | `blandai.api.testRuns.analyze` | `destructive` | Run AI-powered analysis on a failed test run to get root cause and fix suggestions. |
| `testRuns.get` | `blandai.api.testRuns.get` | `read` | Retrieve detailed results for a specific test run including chat history, assertion results, and scores. |
| `testRuns.list` | `blandai.api.testRuns.list` | `read` | List test runs with optional filtering and pagination. |
| `testScenarios.create` | `blandai.api.testScenarios.create` | `write` | Create a new test scenario with assertions for a pathway or persona. |
| `testScenarios.delete` | `blandai.api.testScenarios.delete` | `destructive` | Delete a test scenario and all related data. |
| `testScenarios.generateFromCall` | `blandai.api.testScenarios.generateFromCall` | `destructive` | Generate a test scenario from a historical call transcript using AI analysis. |
| `testScenarios.get` | `blandai.api.testScenarios.get` | `read` | Retrieve a specific test scenario with its assertions. |
| `testScenarios.getBatch` | `blandai.api.testScenarios.getBatch` | `read` | Retrieve a test batch and all its runs. |
| `testScenarios.list` | `blandai.api.testScenarios.list` | `read` | List all test scenarios for your organization. |
| `testScenarios.run` | `blandai.api.testScenarios.run` | `destructive` | Execute a single test scenario. Returns immediately with a run ID while the test executes asynchronously. |
| `testScenarios.runBatch` | `blandai.api.testScenarios.runBatch` | `destructive` | Execute multiple test scenarios as a batch. Returns immediately with a batch ID while tests execute asynchronously. |
| `testScenarios.update` | `blandai.api.testScenarios.update` | `write` | Update an existing test scenario. If assertions are provided, they replace all existing assertions. |
| `testTemplates.clone` | `blandai.api.testTemplates.clone` | `write` | Clone a template to create a new scenario bound to your pathway or persona. |
| `testTemplates.list` | `blandai.api.testTemplates.list` | `read` | List out-of-box test scenario templates. Templates are automatically seeded on first access. |
| `tools.create` | `blandai.api.tools.create` | `destructive` | Create a new tool. Tools connect to built-in integrations (e.g. Slack, OpenAPI) and are invoked automatically by your agent during calls and SMS conversations. Marked destructive (X50): `public` makes the tool visible to everyone. |
| `tools.getLogStats` | `blandai.api.tools.getLogStats` | `read` | Retrieve aggregated execution statistics for your tools, grouped and filtered by integration, status, date, and more. Maximum date range is 90 days. |
| `tools.list` | `blandai.api.tools.list` | `read` | Retrieve a paginated list of your tools. Returns tools that are not tied to a specific resource connection. |
| `tools.listLogs` | `blandai.api.tools.listLogs` | `read` | Retrieve per-execution logs for your tools with optional filtering and pagination. |
| `tools.update` | `blandai.api.tools.update` | `destructive` | Update an existing tool. All fields are optional. Only the fields you provide will be updated. Marked destructive (X50): `public` makes the tool visible to everyone. |
| `tornado.cancel` | `blandai.api.tornado.cancel` | `write` | Cancel a running tornado session. |
| `tornado.getActive` | `blandai.api.tornado.getActive` | `read` | Get the currently active tornado session for a pathway. |
| `tornado.getStatus` | `blandai.api.tornado.getStatus` | `read` | Get detailed progress for a tornado session including iteration data and fix plans. |
| `tornado.start` | `blandai.api.tornado.start` | `destructive` | Start an iterative fix loop that runs tests, analyzes failures, applies fixes, and retests until all scenarios pass. Returns immediately while the loop executes asynchronously. |
| `translationSessions.create` | `blandai.api.translationSessions.create` | `destructive` | Create a real-time translation session and receive a WebSocket URL for streaming audio. Creates a translation session and returns a single-use WebSocket URL. Stream audio in your source language and receive translated speech back in real time — along with transcript events for every translated utterance. See the Live Translation API tutorial (https://docs.bland.ai/tutorials/translation) for the full streaming protocol, audio formats, and integration walkthrough. Billed per connected minute; returns a WebSocket URL with its token. |
| `translationSessions.end` | `blandai.api.translationSessions.end` | `destructive` | Terminate a translation session from the server side. Ends a translation session. If the WebSocket is connected, it receives a final `session_ended` control message and is closed. Pending sessions (created but never connected) are also cleaned up — useful for releasing a concurrency slot you no longer need. Terminating an already-ended session is a no-op and returns the session's final state. |
| `translationSessions.get` | `blandai.api.translationSessions.get` | `read` | Retrieve the status, duration, and billing details of a translation session. Returns the current state of a translation session — useful for checking whether a session connected, how long it ran, and how many minutes were billed. |
| `triage.createCategory` | `blandai.api.triage.createCategory` | `write` | Create a custom issue category. |
| `triage.listAgents` | `blandai.api.triage.listAgents` | `read` | List triage agent profiles. |
| `triage.listCategories` | `blandai.api.triage.listCategories` | `read` | List issue categories. |
| `triage.listFlagTypes` | `blandai.api.triage.listFlagTypes` | `read` | List reusable flag types in your org. |
| `triageIssues.addComment` | `blandai.api.triageIssues.addComment` | `write` | Comment on an issue. Mention @norm to dispatch a Norm investigation. |
| `triageIssues.addFlag` | `blandai.api.triageIssues.addFlag` | `write` | Flag a moment on an attached call. |
| `triageIssues.addRelation` | `blandai.api.triageIssues.addRelation` | `write` | Link an issue to another issue. |
| `triageIssues.attachCall` | `blandai.api.triageIssues.attachCall` | `write` | Attach a call to an issue. |
| `triageIssues.attachResource` | `blandai.api.triageIssues.attachResource` | `write` | Attach a call, SMS conversation, or file to an issue. |
| `triageIssues.create` | `blandai.api.triageIssues.create` | `write` | Create a triage issue. |
| `triageIssues.createAgentSession` | `blandai.api.triageIssues.createAgentSession` | `destructive` | Create a Norm agent session on an issue. |
| `triageIssues.delete` | `blandai.api.triageIssues.delete` | `destructive` | Permanently delete a triage issue. |
| `triageIssues.detachCall` | `blandai.api.triageIssues.detachCall` | `destructive` | Detach a call from an issue. |
| `triageIssues.get` | `blandai.api.triageIssues.get` | `read` | Get a triage issue by ID. |
| `triageIssues.getAffected` | `blandai.api.triageIssues.getAffected` | `read` | Calls, pathways, and personas affected by an issue. |
| `triageIssues.list` | `blandai.api.triageIssues.list` | `read` | List triage issues with filters and keyset pagination. |
| `triageIssues.listActivity` | `blandai.api.triageIssues.listActivity` | `read` | Activity feed for an issue. |
| `triageIssues.listFlags` | `blandai.api.triageIssues.listFlags` | `read` | List flags on an issue. |
| `triageIssues.listRelations` | `blandai.api.triageIssues.listRelations` | `read` | List relations on an issue. |
| `triageIssues.listResources` | `blandai.api.triageIssues.listResources` | `read` | List resources attached to an issue. |
| `triageIssues.markViewed` | `blandai.api.triageIssues.markViewed` | `write` | Mark an issue as viewed by the calling user. |
| `triageIssues.promptAgentSession` | `blandai.api.triageIssues.promptAgentSession` | `destructive` | Send a prompt to Norm. Returns 202 with a run ID. |
| `triageIssues.removeFlag` | `blandai.api.triageIssues.removeFlag` | `destructive` | Remove a flag from an issue. |
| `triageIssues.removeRelation` | `blandai.api.triageIssues.removeRelation` | `destructive` | Remove a link between two triage issues (the relation, by its id). The issues themselves stay. |
| `triageIssues.removeResource` | `blandai.api.triageIssues.removeResource` | `destructive` | Detach a resource from an issue. |
| `triageIssues.update` | `blandai.api.triageIssues.update` | `write` | Update a triage issue. All fields optional. |
| `tts.createSpeech` | `blandai.api.tts.createSpeech` | `destructive` | Use Bland voices through the OpenAI text-to-speech request and error shapes. OpenAI-compatible speech endpoint; returns audio, billed per character. |
| `tts.createStreamInputToken` | `blandai.api.tts.createStreamInputToken` | `destructive` | Mint a short-lived JWT for browser clients connecting to the streaming WebSocket. |
| `tts.getGeneration` | `blandai.api.tts.getGeneration` | `read` | Retrieve a single stored text-to-speech generation. |
| `tts.listGenerations` | `blandai.api.tts.listGenerations` | `read` | List your stored text-to-speech generations. |
| `tts.synthesize` | `blandai.api.tts.synthesize` | `destructive` | Generate speech from a complete input string over HTTP. Returns WAV audio (or raw frames with `output: raw`), billed per character. |
| `twilioAccounts.create` | `blandai.api.twilioAccounts.create` | `destructive` | Integrate your own Twilio account with Bland. See Custom Twilio Integration for more information. |
| `twilioAccounts.delete` | `blandai.api.twilioAccounts.delete` | `destructive` | Disable an encrypted key for a Twilio account integration. See Custom Twilio Integration for more information. |
| `vectorStores.create` | `blandai.api.vectorStores.create` | `write` | Create a new knowledge base item. Usage: Pass the `vector_id` into your agent's `tools` to enable the agent to use the vector store. |
| `vectorStores.delete` | `blandai.api.vectorStores.delete` | `destructive` | Remove a knowledge base item from your account. |
| `vectorStores.get` | `blandai.api.vectorStores.get` | `read` | View the details for a specific knowledge base item. |
| `vectorStores.list` | `blandai.api.vectorStores.list` | `read` | List all knowledge base items in your account. |
| `vectorStores.update` | `blandai.api.vectorStores.update` | `write` | Update a knowledge base item. Usage: Pass the `vector_id` into your agent's `tools` to enable the agent to use the knowledge base item. |
| `vectorStores.uploadMedia` | `blandai.api.vectorStores.uploadMedia` | `write` | Upload a media file as a new knowledge base item. Upload media files along with optional metadata like name and description. |
| `vectorStores.uploadText` | `blandai.api.vectorStores.uploadText` | `write` | Upload a text file as a new knowledge base item. Upload text files along with optional metadata like name and description. |
| `voices.addFromLibrary` | `blandai.api.voices.addFromLibrary` | `write` | Add a shared library voice to your org so it can be used in your calls and TTS. |
| `voices.addSample` | `blandai.api.voices.addSample` | `destructive` | Append training samples to an existing voice clone you own. Marked destructive (X70): uploads a recording of a person's voice. |
| `voices.checkNameAvailability` | `blandai.api.voices.checkNameAvailability` | `read` | Check whether a voice name is available before cloning. |
| `voices.clone` | `blandai.api.voices.clone` | `destructive` | Create a custom voice clone from audio samples. Marked destructive (X70): uploads recordings of a person's voice and makes a voice from them. |
| `voices.delete` | `blandai.api.voices.delete` | `destructive` | Permanently delete a voice you own. |
| `voices.deleteSamples` | `blandai.api.voices.deleteSamples` | `destructive` | Remove one or more training samples from a voice clone you own. |
| `voices.get` | `blandai.api.voices.get` | `read` | Get details on a single voice. |
| `voices.getSample` | `blandai.api.voices.getSample` | `read` | Download a single training sample as audio or JSON metadata. |
| `voices.getSettings` | `blandai.api.voices.getSettings` | `read` | Get the current consistency/expressiveness defaults on a voice you own. |
| `voices.list` | `blandai.api.voices.list` | `read` | List all voices available to your account. |
| `voices.listSamples` | `blandai.api.voices.listSamples` | `read` | List the training samples attached to a voice clone you own. |
| `voices.listShared` | `blandai.api.voices.listShared` | `read` | Browse the public Bland voice library. |
| `voices.rate` | `blandai.api.voices.rate` | `write` | Give a public library voice a 1-5 star rating. |
| `voices.rename` | `blandai.api.voices.rename` | `write` | Change the display name of a cloned voice you own. |
| `voices.updateConfig` | `blandai.api.voices.updateConfig` | `write` | Update default synthesis settings on a voice you own. |
| `voices.updateSamples` | `blandai.api.voices.updateSamples` | `write` | Update the transcription text on one or more training samples. |
| `voices.updateSettings` | `blandai.api.voices.updateSettings` | `write` | Update the consistency/expressiveness defaults on a voice you own. |
| `webAgents.authorize` | `blandai.api.webAgents.authorize` | `destructive` | Create a single-use session token for a client to talk with your web agent. |
| `webAgents.create` | `blandai.api.webAgents.create` | `destructive` | Configure all of the settings for a new web agent. Marked destructive (X63): `webhook` receives the data of every web call the agent takes. |
| `webAgents.delete` | `blandai.api.webAgents.delete` | `destructive` | Delete a web agent (v1). Web calls that use it stop working. |
| `webAgents.list` | `blandai.api.webAgents.list` | `read` | Retrieves each web agent you've created, along with their settings. |
| `webAgents.update` | `blandai.api.webAgents.update` | `destructive` | Update your web agent's settings, prompt and other details. Marked destructive (X63): `webhook` receives the data of every web call the agent takes. |
| `widgetComponents.create` | `blandai.api.widgetComponents.create` | `write` | Create a new custom component. |
| `widgetComponents.delete` | `blandai.api.widgetComponents.delete` | `destructive` | Deletes a specific custom component by ID. |
| `widgetComponents.list` | `blandai.api.widgetComponents.list` | `read` | Retrieves a specific custom component by ID. |
| `widgetComponents.update` | `blandai.api.widgetComponents.update` | `write` | Retrieves a specific custom component by ID. |
| `widgets.create` | `blandai.api.widgets.create` | `destructive` | Creates a new widget. Marked destructive (X63): `webhook_url` receives the widget's conversations. |
| `widgets.get` | `blandai.api.widgets.get` | `read` | Retrieves a specific widget by ID. |
| `widgets.list` | `blandai.api.widgets.list` | `read` | Retrieves all widgets associated with your account. |
| `widgets.listThreads` | `blandai.api.widgets.listThreads` | `read` | Retrieves all conversation threads for a specific widget. Returns threads ordered by creation date (newest first) with associated messages ordered chronologically. |
| `widgets.sendLiveAgentMessage` | `blandai.api.widgets.sendLiveAgentMessage` | `destructive` | Send a message from a live agent to the user, or end the conversation. Use this endpoint to send messages from your live agent platform back to the user in the widget. This is the counterpart to the webhooks Bland sends to your system during a live agent escalation (https://docs.bland.ai/tutorials/chat-widget#escalate-to-live-agents). |
| `widgets.update` | `blandai.api.widgets.update` | `destructive` | Updates an existing widget. All fields in the request body are optional. Marked destructive (X63): `webhook_url` receives the widget's conversations. |
| `workbenchSetups.create` | `blandai.api.workbenchSetups.create` | `write` | Create a new workbench setup with an empty draft version. |
| `workbenchSetups.createVersion` | `blandai.api.workbenchSetups.createVersion` | `write` | Fork a new editable draft version of a workbench setup. |
| `workbenchSetups.delete` | `blandai.api.workbenchSetups.delete` | `destructive` | Soft-delete a workbench setup. |
| `workbenchSetups.get` | `blandai.api.workbenchSetups.get` | `read` | Fetch one workbench setup and its current draft version. |
| `workbenchSetups.getVersion` | `blandai.api.workbenchSetups.getVersion` | `read` | Fetch one version of a workbench setup. |
| `workbenchSetups.list` | `blandai.api.workbenchSetups.list` | `read` | List the workbench setups in your organization. |
| `workbenchSetups.listVersions` | `blandai.api.workbenchSetups.listVersions` | `read` | List all versions of a workbench setup. |
| `workbenchSetups.publish` | `blandai.api.workbenchSetups.publish` | `write` | Publish the setup's current draft as a new active version. A setup must have at least one attached agent before it can be published. Each attached agent must also have at least one target level key assigned. |
| `workbenchSetups.update` | `blandai.api.workbenchSetups.update` | `write` | Update a workbench setup's metadata or repoint its active version. This endpoint updates setup-level fields only. To edit attached agents, the pass threshold, or run mode, update the setup's draft version using the Update Workbench Setup Version endpoint. |
| `workbenchSetups.updateVersion` | `blandai.api.workbenchSetups.updateVersion` | `write` | Edit a draft version's attached agents, threshold, run mode, or default calls. Only versions in the `editable` state can be updated. To make changes to a published (`archived`) version, fork a new draft from it first using the Create Workbench Setup Version endpoint. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 3 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/blandai

## License

Apache-2.0
