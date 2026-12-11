// Generated from Bland's OpenAPI spec (https://docs.bland.ai/llms.txt (API reference pages, source github.com/CINTELLILABS/docs api-v1/ and api-v2/ at e2d8363) + Bland connector OpenAPI (connector/openapi.json),
// fetched 2026-12-08); blandai-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type BlandaiJsonValue =
	| null
	| boolean
	| number
	| string
	| BlandaiJsonValue[]
	| { [key: string]: BlandaiJsonValue | undefined };

export const BLANDAI_OPERATION_IDS = [
	'account.get',
	'agentBranches.create',
	'agentBranches.delete',
	'agentBranches.list',
	'agentBranches.merge',
	'agentBranches.previewRebase',
	'agentBranches.rebase',
	'agentChecks.cancelRun',
	'agentChecks.delete',
	'agentChecks.get',
	'agentChecks.getRun',
	'agentChecks.listRuns',
	'agentChecks.removeEval',
	'agentChecks.set',
	'agentChecks.startRun',
	'agentExperiments.create',
	'agentExperiments.get',
	'agentExperiments.list',
	'agentExperiments.stop',
	'agentExperiments.update',
	'agentIdentity.downloadContactCard',
	'agentIdentity.get',
	'agentIdentity.sendTestContactCard',
	'agentIdentity.update',
	'agentIdentity.uploadLogo',
	'agentLibrary.archiveNode',
	'agentLibrary.deleteArchivedNode',
	'agentLibrary.fileScenario',
	'agentLibrary.listArchivedNodes',
	'agentLibrary.listScenarioFolders',
	'agentLibrary.listScenarios',
	'agentMigrations.cancelTranslation',
	'agentMigrations.getTranslation',
	'agentMigrations.migratePathway',
	'agentMigrations.migratePathways',
	'agentMigrations.migratePersona',
	'agentMigrations.startTranslation',
	'agentOnboarding.approve',
	'agentVariables.delete',
	'agentVariables.list',
	'agentVariables.set',
	'agentVersions.create',
	'agentVersions.get',
	'agentVersions.getLatest',
	'agentVersions.list',
	'agents.attachNumbers',
	'agents.create',
	'agents.delete',
	'agents.detachNumbers',
	'agents.get',
	'agents.getMemorySchema',
	'agents.getNumberBinding',
	'agents.getScenarioHistory',
	'agents.inferMemorySchema',
	'agents.list',
	'agents.listDeployments',
	'agents.listEnvironments',
	'agents.promote',
	'agents.publish',
	'agents.rollback',
	'agents.update',
	'alarms.create',
	'alarms.delete',
	'alarms.get',
	'alarms.list',
	'alarms.listEvents',
	'alarms.testNotifications',
	'alarms.toggle',
	'alarms.trigger',
	'alarms.update',
	'apiKeys.create',
	'apiKeys.delete',
	'apiKeys.list',
	'apiKeys.rename',
	'auditLogs.list',
	'batches.create',
	'batches.get',
	'batches.getLogs',
	'batches.list',
	'batches.stop',
	'billing.cancelAgentPhonePlan',
	'billing.submitCancellationFeedback',
	'blockedNumbers.create',
	'blockedNumbers.delete',
	'blockedNumbers.get',
	'blockedNumbers.list',
	'blockedNumbers.update',
	'calls.analyze',
	'calls.get',
	'calls.getCorrectedTranscript',
	'calls.getRecording',
	'calls.getTranscriptStreamUrl',
	'calls.list',
	'calls.listActive',
	'calls.listEvents',
	'calls.listPathwayEvents',
	'calls.listen',
	'calls.send',
	'calls.stop',
	'calls.stopAll',
	'calls.transfer',
	'citationSchemas.backfill',
	'citationSchemas.create',
	'citationSchemas.get',
	'citationSchemas.list',
	'citationSchemas.update',
	'contactMemory.create',
	'contactMemory.get',
	'contactMemory.listMessages',
	'contactMemory.reset',
	'contactMemory.updateFacts',
	'contactMemory.updateSummary',
	'contacts.find',
	'contacts.get',
	'contacts.list',
	'contacts.merge',
	'contacts.resolve',
	'contacts.update',
	'customTools.create',
	'customTools.delete',
	'customTools.get',
	'customTools.list',
	'customTools.update',
	'dialingPools.create',
	'dialingPools.get',
	'dialingPools.list',
	'dialingPools.update',
	'dispositionBackfills.cancel',
	'dispositionBackfills.create',
	'dispositionBackfills.get',
	'dispositionBackfills.getActive',
	'dispositionExtractors.create',
	'dispositionExtractors.get',
	'dispositionExtractors.getVersion',
	'dispositionExtractors.list',
	'dispositionExtractors.publish',
	'dispositionExtractors.updateDraft',
	'dispositionRuns.align',
	'dispositionRuns.correctValue',
	'dispositionRuns.create',
	'dispositionRuns.exportCsv',
	'dispositionRuns.get',
	'dispositionRuns.list',
	'dispositionRuns.listCorrections',
	'dispositionRuns.listRows',
	'dispositions.create',
	'dispositions.delete',
	'dispositions.disable',
	'dispositions.estimate',
	'dispositions.get',
	'dispositions.getDraft',
	'dispositions.getExtractorCatalog',
	'dispositions.getJudgeCatalog',
	'dispositions.getJudgeVersion',
	'dispositions.getModelProfileCatalog',
	'dispositions.getVariableCatalog',
	'dispositions.getVersion',
	'dispositions.list',
	'dispositions.listCallRuns',
	'dispositions.listVersions',
	'dispositions.publish',
	'dispositions.updateDraft',
	'evalAgentTemplates.get',
	'evalAgentTemplates.list',
	'evalAgents.create',
	'evalAgents.createVersion',
	'evalAgents.delete',
	'evalAgents.get',
	'evalAgents.getVersion',
	'evalAgents.list',
	'evalAgents.listVersions',
	'evalAgents.publish',
	'evalAgents.update',
	'evalAgents.updateVersion',
	'evalRuns.cancel',
	'evalRuns.create',
	'evalRuns.estimate',
	'evalRuns.get',
	'evalRuns.getStatus',
	'evalRuns.list',
	'evalRuns.listAgentResults',
	'evalRuns.listAgentSnapshots',
	'evalRuns.listCallResults',
	'evalTemplates.create',
	'evalTemplates.delete',
	'evalTemplates.get',
	'evalTemplates.list',
	'evalTemplates.update',
	'guardRails.create',
	'guardRails.delete',
	'guardRails.get',
	'guardRails.list',
	'guardRails.update',
	'knowledge.chat',
	'knowledge.createSuggestion',
	'knowledge.delete',
	'knowledge.discoverUrls',
	'knowledge.get',
	'knowledge.learn',
	'knowledge.list',
	'knowledge.update',
	'memory.addCall',
	'memory.addUser',
	'memory.create',
	'memory.delete',
	'memory.get',
	'memory.getContext',
	'memory.getUser',
	'memory.list',
	'memory.listChanges',
	'memory.removeCall',
	'memory.removeUser',
	'memory.searchUserCalls',
	'memory.setEnabled',
	'memory.update',
	'memory.updateUser',
	'migrationSplits.delete',
	'migrationSplits.get',
	'migrationSplits.set',
	'migrationSplits.updatePolicy',
	'models.list',
	'models.listTts',
	'models.listVoiceModels',
	'nodeTests.get',
	'nodeTests.run',
	'numberPorts.cancel',
	'numberPorts.checkPortability',
	'numberPorts.initiate',
	'numberPorts.list',
	'numberPorts.uploadDocument',
	'numbers.createInboundSession',
	'numbers.delete',
	'numbers.get',
	'numbers.getVoicePool',
	'numbers.import',
	'numbers.list',
	'numbers.purchase',
	'numbers.setVoicePool',
	'numbers.update',
	'numbers.updateLabel',
	'orgs.create',
	'orgs.delete',
	'orgs.get',
	'orgs.getBilling',
	'orgs.getRefill',
	'orgs.getServiceVersion',
	'orgs.leave',
	'orgs.listMembers',
	'orgs.listMemberships',
	'orgs.listServiceVersions',
	'orgs.setServiceVersion',
	'orgs.updateMemberPermissions',
	'orgs.updateMembers',
	'orgs.updateProperties',
	'outcomes.create',
	'outcomes.delete',
	'outcomes.get',
	'outcomes.getRun',
	'outcomes.list',
	'outcomes.listRuns',
	'outcomes.run',
	'outcomes.update',
	'pathwayChats.create',
	'pathwayChats.get',
	'pathwayChats.send',
	'pathwayFolders.create',
	'pathwayFolders.delete',
	'pathwayFolders.list',
	'pathwayFolders.listPathways',
	'pathwayFolders.movePathway',
	'pathwayFolders.update',
	'pathwayVersions.create',
	'pathwayVersions.delete',
	'pathwayVersions.get',
	'pathwayVersions.list',
	'pathwayVersions.update',
	'pathways.create',
	'pathways.delete',
	'pathways.generate',
	'pathways.get',
	'pathways.getGenerationStatus',
	'pathways.getSessionToken',
	'pathways.list',
	'pathways.promote',
	'pathways.update',
	'personas.attachNumbers',
	'personas.create',
	'personas.delete',
	'personas.detachNumbers',
	'personas.get',
	'personas.getVersion',
	'personas.list',
	'personas.listVersions',
	'personas.promoteVersion',
	'personas.update',
	'personas.updateNumberSettings',
	'postCallWebhooks.create',
	'postCallWebhooks.get',
	'postCallWebhooks.resend',
	'prompts.create',
	'prompts.get',
	'prompts.list',
	'simulationSets.create',
	'simulationSets.get',
	'sip.attach',
	'sip.detach',
	'sip.discover',
	'sip.generatePassword',
	'sip.getConfig',
	'sip.getDiscoveryStatus',
	'sip.getOutboundSetup',
	'sip.getTestCallStatus',
	'sip.getTrunkHealth',
	'sip.listCalls',
	'sip.listFirewallIps',
	'sip.listNumbers',
	'sip.parseDestination',
	'sip.sendTestCall',
	'sip.updateConfig',
	'sip.updateDirection',
	'sms.analyze',
	'sms.clearConversation',
	'sms.getA2pStatus',
	'sms.listMessages',
	'sms.listNumbers',
	'sms.registerA2p',
	'sms.send',
	'sms.sendBatch',
	'sms.updateConfig',
	'sms.updateNumber',
	'sms.updateWebhook',
	'smsConversations.create',
	'smsConversations.delete',
	'smsConversations.deleteMessages',
	'smsConversations.end',
	'smsConversations.get',
	'smsConversations.getWebhook',
	'smsConversations.handOff',
	'smsConversations.list',
	'smsConversations.resume',
	'smsConversations.sendMessage',
	'smsConversations.update',
	'testAnalytics.get',
	'testAnalytics.getEnhanced',
	'testRuns.analyze',
	'testRuns.get',
	'testRuns.list',
	'testScenarios.create',
	'testScenarios.delete',
	'testScenarios.generateFromCall',
	'testScenarios.get',
	'testScenarios.getBatch',
	'testScenarios.list',
	'testScenarios.run',
	'testScenarios.runBatch',
	'testScenarios.update',
	'testTemplates.clone',
	'testTemplates.list',
	'tools.create',
	'tools.getLogStats',
	'tools.list',
	'tools.listLogs',
	'tools.update',
	'tornado.cancel',
	'tornado.getActive',
	'tornado.getStatus',
	'tornado.start',
	'translationSessions.create',
	'translationSessions.end',
	'translationSessions.get',
	'triage.createCategory',
	'triage.listAgents',
	'triage.listCategories',
	'triage.listFlagTypes',
	'triageIssues.addComment',
	'triageIssues.addFlag',
	'triageIssues.addRelation',
	'triageIssues.attachCall',
	'triageIssues.attachResource',
	'triageIssues.create',
	'triageIssues.createAgentSession',
	'triageIssues.delete',
	'triageIssues.detachCall',
	'triageIssues.get',
	'triageIssues.getAffected',
	'triageIssues.list',
	'triageIssues.listActivity',
	'triageIssues.listFlags',
	'triageIssues.listRelations',
	'triageIssues.listResources',
	'triageIssues.markViewed',
	'triageIssues.promptAgentSession',
	'triageIssues.removeFlag',
	'triageIssues.removeRelation',
	'triageIssues.removeResource',
	'triageIssues.update',
	'tts.createSpeech',
	'tts.createStreamInputToken',
	'tts.getGeneration',
	'tts.listGenerations',
	'tts.synthesize',
	'twilioAccounts.create',
	'twilioAccounts.delete',
	'vectorStores.create',
	'vectorStores.delete',
	'vectorStores.get',
	'vectorStores.list',
	'vectorStores.update',
	'vectorStores.uploadMedia',
	'vectorStores.uploadText',
	'voices.addFromLibrary',
	'voices.addSample',
	'voices.checkNameAvailability',
	'voices.clone',
	'voices.delete',
	'voices.deleteSamples',
	'voices.get',
	'voices.getSample',
	'voices.getSettings',
	'voices.list',
	'voices.listSamples',
	'voices.listShared',
	'voices.rate',
	'voices.rename',
	'voices.updateConfig',
	'voices.updateSamples',
	'voices.updateSettings',
	'webAgents.authorize',
	'webAgents.create',
	'webAgents.delete',
	'webAgents.list',
	'webAgents.update',
	'widgetComponents.create',
	'widgetComponents.delete',
	'widgetComponents.list',
	'widgetComponents.update',
	'widgets.create',
	'widgets.get',
	'widgets.list',
	'widgets.listThreads',
	'widgets.sendLiveAgentMessage',
	'widgets.update',
	'workbenchSetups.create',
	'workbenchSetups.createVersion',
	'workbenchSetups.delete',
	'workbenchSetups.get',
	'workbenchSetups.getVersion',
	'workbenchSetups.list',
	'workbenchSetups.listVersions',
	'workbenchSetups.publish',
	'workbenchSetups.update',
	'workbenchSetups.updateVersion',
] as const;

export type BlandaiOperationId = (typeof BLANDAI_OPERATION_IDS)[number];

export type BlandaiOperationInputs = {
	'account.get': Record<string, never>;
	'agentBranches.create': {
		/** The agent's unique identifier. */
		agent_id: string;
		/** The branch name. Trimmed, then must be 1 to 64 characters using only letters, numbers, dots, underscores, and dashes. The names `dev`, `latest`, `staging`, and `production` (any casing) and anything shaped like a version number (for example `1.2.0`) are reserved for version selectors. Any of… */
		name: string;
	};
	'agentBranches.delete': {
		/** The agent's unique identifier. */
		agent_id: string;
		/** The branch's unique identifier. Returns `404 BRANCH_NOT_FOUND` if the branch does not belong to this agent or has already been merged or deleted. */
		branch_id: string;
	};
	'agentBranches.list': {
		/** The agent's unique identifier. */
		agent_id: string;
	};
	'agentBranches.merge': {
		/** The agent's unique identifier. */
		agent_id: string;
		/** The branch's unique identifier. Must be an open branch on this agent, and must have at least one version saved to it; a branch with no saves of its own returns `400 NO_CHANGES`. */
		branch_id: string;
	};
	'agentBranches.previewRebase': {
		/** The agent's unique identifier. */
		agent_id: string;
		/** The branch's unique identifier. Must be an open branch on this agent. */
		branch_id: string;
	};
	'agentBranches.rebase': {
		/** The agent's unique identifier. */
		agent_id: string;
		/** The branch's unique identifier. Must be an open branch on this agent. */
		branch_id: string;
		/** The `dev_head_version_id` returned by the preview, passed unchanged (including `null` when the preview returned `null`). If dev has gained a version since, the request returns `409 REBASE_STALE`; preview again and retry. Omitting the field is treated as `null` and fails the same way whenever dev… */
		dev_head_version_id: string | null;
		/** Map from conflict `id` (as reported by the preview) to how to settle it. Each value is one of: - `"ours"`: keep the branch's value. - `"theirs"`: take dev's value. - `{ "value": ... }`: write this value in place of both. Any JSON value is accepted; the merged configuration is validated as a… */
		resolutions?: Record<string, BlandaiJsonValue>;
	};
	'agentChecks.cancelRun': {
		/** The agent's unique identifier. */
		agent_id: string;
		/** The check run's unique identifier. */
		run_id: string;
	};
	'agentChecks.delete': {
		/** The agent's unique identifier. */
		agent_id: string;
		/** `staging` or `production`. Any other value returns `400 BAD_REQUEST`. */
		env: string;
	};
	'agentChecks.get': {
		/** The agent's unique identifier. */
		agent_id: string;
		/** `staging` or `production`. Checks do not attach to `dev`. Any other value returns `400 BAD_REQUEST`. */
		env: string;
	};
	'agentChecks.getRun': {
		/** The agent's unique identifier. */
		agent_id: string;
		/** The check run's unique identifier, from the `id` returned by [Start Check Run](https://docs.bland.ai/api-v2/post/agents-id-environments-env-check-runs). */
		run_id: string;
	};
	'agentChecks.listRuns': {
		/** The agent's unique identifier. */
		agent_id: string;
		/** The environment to list runs for: `staging` or `production`. Any other value falls back to `production`. */
		env?: string;
		/** Maximum number of runs to return. Minimum `1`, maximum `100`. Values outside that range are clamped. */
		limit?: number;
	};
	'agentChecks.removeEval': {
		/** The agent's unique identifier. */
		agent_id: string;
		/** Which environment's checks to change. Must be `staging` or `production`; `dev` is not gated and returns `400 BAD_REQUEST`. */
		env: string;
		/** The eval to remove. */
		eval_agent_id: string;
	};
	'agentChecks.set': {
		/** The agent's unique identifier. */
		agent_id: string;
		/** `staging` or `production`. Checks do not attach to `dev`. Any other value returns `400 BAD_REQUEST`. */
		env: string;
		/** IDs of this agent's test scenarios, 1 to 5 after duplicates are removed. Every ID must belong to this agent and must target the agent rather than a pathway. Returns `400 BAD_REQUEST` otherwise. */
		scenario_ids: Array<BlandaiJsonValue>;
		/** The judges to attach. At least one, and each judge may appear once. Returns `400 BAD_REQUEST` when a judge or judge version is not found in your organization, the version does not belong to the judge, or the version is not runnable. */
		evals: Array<{
			/** The judge's unique identifier. */
			eval_agent_id: string;
			/** The judge version to pin. Must belong to `eval_agent_id`. Runs keep using this version until you replace the config. */
			eval_agent_version_id: string;
			/** For graded judges, the level keys counted as passing. At least one is required, and each must be a level defined on the pinned version. For pass/fail judges, omit it or pass an empty array; any level key returns `400 BAD_REQUEST`. */
			target_level_keys?: Array<BlandaiJsonValue>;
			/** `true` makes the judge blocking: a run fails when this judge fails. `false` makes it informational; its verdict is reported but never fails the run. */
			required?: boolean;
		}>;
		/** Whether check runs can be started for this environment. Because this endpoint replaces the whole config, omitting it re-enables a disabled config. */
		enabled?: boolean;
		/** Conversations to generate per scenario on each run. Fractional values are floored and the result is clamped to 1 to 50, then rejected with `400 BAD_REQUEST` if it exceeds your organization's per-scenario limit (10 unless raised for your account). */
		simulations_count?: number;
	};
	'agentChecks.startRun': {
		/** The agent's unique identifier. */
		agent_id: string;
		/** `staging` or `production`. Any other value returns `400 BAD_REQUEST`. */
		env: string;
		/** The version to score. Must be a version of this agent; any version qualifies, so you can re-check an older one. Omit it (or pass an empty string) to score what a promotion into this environment would deploy: for `production`, the version pinned to `staging`; for `staging`, the newest version… */
		version_id?: string;
	};
	'agentExperiments.create': {
		/** The agent's unique identifier. */
		agent_id: string;
		/** The version to test. Must be a UUID, a version of this agent, and different from the baseline environment's current pin. The variant is prepared for live calls before the experiment is created, so a version that cannot run returns `400 BAD_REQUEST` here rather than failing on calls. */
		variant_version_id: string;
		/** Share of eligible calls routed to the variant, `1` to `100`. The remainder runs the baseline pin. */
		traffic_percentage: number;
		/** `production` or `staging`. The environment whose pinned version is the control arm. Returns `400 BAD_REQUEST` if that environment has no pinned version. Default: production. */
		baseline_env?: string;
		/** Weekly schedule during which the variant receives traffic, evaluated in `timezone` at each call so daylight-saving changes are handled automatically. Outside the schedule every eligible call runs the baseline. `null` means the variant is always eligible. */
		run_hours?: {
			/** An IANA timezone name such as `America/Chicago`. Returns `400 BAD_REQUEST` for an unknown name. */
			timezone: string;
			/** Keyed by `mon`, `tue`, `wed`, `thu`, `fri`, `sat`, `sun`, with at least one day. Each value is `{ "start": "HH:mm", "end": "HH:mm" }` in 24-hour time, and `start` and `end` must differ. A day that is absent never routes to the variant. */
			days: Record<string, BlandaiJsonValue>;
		} | null;
		/** ISO 8601 datetime. The variant receives no traffic before this time. `null` starts immediately. Default: null. */
		starts_at?: string | null;
		/** ISO 8601 datetime. The experiment completes with `completed_reason: "date_ended"` once this time passes. Must be in the future and, when `starts_at` is set, after it. `null` means no end date. Default: null. */
		ends_at?: string | null;
		/** Maximum connected variant calls, `1` to `1000000`. The experiment completes with `completed_reason: "quota_reached"` when the count is reached. Only calls that connect count, so unanswered outbound calls never consume quota. An outbound call answered by voicemail or an answering machine counts.… */
		variant_call_quota?: number | null;
	};
	'agentExperiments.get': {
		/** The agent's unique identifier. */
		agent_id: string;
		/** The experiment's unique identifier. Must be a valid UUID; returns `400 BAD_REQUEST` otherwise. */
		experiment_id: string;
	};
	'agentExperiments.list': {
		/** The agent's unique identifier. */
		agent_id: string;
	};
	'agentExperiments.stop': {
		/** The agent's unique identifier. */
		agent_id: string;
		/** The experiment's unique identifier. Must be a valid UUID; returns `400 BAD_REQUEST` otherwise. */
		experiment_id: string;
	};
	'agentExperiments.update': {
		/** The agent's unique identifier. */
		agent_id: string;
		/** The experiment's unique identifier. Must be a valid UUID; returns `400 BAD_REQUEST` otherwise. */
		experiment_id: string;
		/** New share of eligible calls routed to the variant, `1` to `100`. Use this to ramp the variant up or down. */
		traffic_percentage?: number;
		/** New weekly schedule, with the same shape and rules as on [Create Experiment](https://docs.bland.ai/api-v2/post/agents-id-experiments): an IANA `timezone` and a `days` object keyed `mon` through `sun` whose values are `{ "start": "HH:mm", "end": "HH:mm" }` windows. Pass `null` to remove the… */
		run_hours?: Record<string, BlandaiJsonValue> | null;
		/** ISO 8601 datetime before which the variant receives no traffic. Pass `null` to clear it. */
		starts_at?: string | null;
		/** ISO 8601 datetime at which the experiment completes with `date_ended`. Must be in the future and after the effective `starts_at` (the one in this request, or the stored one if not sent). Pass `null` to remove the end date. */
		ends_at?: string | null;
		/** New cap on connected variant calls, `1` to `1000000`, or `null` for no cap. Lowering it to or below the current `variant_calls_routed` completes the experiment immediately with `quota_reached`, and the response reflects that. */
		variant_call_quota?: number | null;
	};
	'agentIdentity.downloadContactCard': {
		/** The agent's unique identifier. */
		agent_id: string;
	};
	'agentIdentity.get': {
		/** The agent's unique identifier. */
		agent_id: string;
	};
	'agentIdentity.sendTestContactCard': {
		/** The agent's unique identifier. */
		agent_id: string;
		/** Destination number in E.164, for example `+15550000000`. Anything that does not normalize to E.164 returns `400 BAD_REQUEST`. */
		to: string;
		/** One of `sms`, `imessage`, or `rcs`. Any other value returns `400 BAD_REQUEST` listing the accepted values. */
		channel: string;
	};
	'agentIdentity.update': {
		/** The agent's unique identifier. */
		agent_id: string;
		/** The name shown to the recipient. At most 80 characters, and it cannot be set to an empty value once you send the key. */
		display_name?: string;
		/** Short line describing the agent. At most 140 characters. */
		tagline?: string;
		/** Contact email. At most 254 characters and must be a valid address. */
		support_email?: string;
		/** Website. At most 2048 characters and must be a valid `http` or `https` URL. */
		website?: string;
		/** Postal address. At most 300 characters. */
		address?: string;
		/** Whether to deliver the contact card automatically. */
		vcf_delivery_enabled?: boolean;
		/** Whether rich messaging is allowed for this agent. */
		rcs_enabled?: boolean;
		/** Whether verified caller display is switched on. */
		bcid_enabled?: boolean;
	};
	'agentIdentity.uploadLogo': {
		/** The agent's unique identifier. */
		agent_id: string;
		/** The logo image. PNG or JPEG only, at most 2 MB, one file per request. A request with no file returns `400 BAD_REQUEST`, and any other image type is rejected with `Logo must be a PNG or JPEG image`. */
		file: FileInput;
	};
	'agentLibrary.archiveNode': {
		/** The agent the node is being archived from. Returns `404 NOT_FOUND` if the agent does not exist in your organization. */
		agent_id: string;
		/** The node to archive, exactly as it appears in a version snapshot's `behavior.nodes`. Must have a non-empty string `id`, a non-empty string `type`, a `position` object with finite numeric `x` and `y`, and an object `data`. A container node's `data.flow` is validated too: every nested node needs… */
		node: Record<string, BlandaiJsonValue>;
	};
	'agentLibrary.deleteArchivedNode': {
		/** The archive entry's unique identifier. Returns `404 NOT_FOUND` if no entry with that ID exists in your organization. */
		archived_node_id: string;
	};
	'agentLibrary.fileScenario': {
		/** The agent the scenario belongs to. Returns `404 NOT_FOUND` if the agent isn't in your organization or has been deleted. */
		agent_id: string;
		/** The scenario's node ID: the `id` of a scenario from [List Library Scenarios](https://docs.bland.ai/api-v2/get/agents-library-scenarios). 1 to 200 characters. Bland doesn't check that the agent has a node with this ID, so check it before you send it. */
		node_id: string;
		/** The folder to file the scenario in, or `null` to take it out of its folder. Returns `404 NOT_FOUND` if the folder isn't in your organization. */
		folder_id: string | null;
	};
	'agentLibrary.listArchivedNodes': Record<string, never>;
	'agentLibrary.listScenarioFolders': Record<string, never>;
	'agentLibrary.listScenarios': {
		/** Skip this agent's scenarios, typically the agent you are currently editing. An empty value is ignored. */
		exclude_agent_id?: string;
		/** Set to `true` to receive `{ groups, next_cursor }` instead of the bounded legacy array. Each page returns up to 50 agents. */
		paginate?: boolean;
		/** Agent UUID cursor for the next page. Pass the `next_cursor` from the previous paginated response. Only used when `paginate=true`. Invalid UUIDs return `400 INVALID_CURSOR`. */
		after?: string;
	};
	'agentMigrations.cancelTranslation': {
		/** The run's unique identifier. Returns `400 INVALID_RUN_ID` if it is not a UUID and `404 TRANSLATION_RUN_NOT_FOUND` if no run with that ID exists in your organization. */
		run_id: string;
	};
	'agentMigrations.getTranslation': {
		/** The run's unique identifier. Returns `400 INVALID_RUN_ID` if it is not a UUID and `404 TRANSLATION_RUN_NOT_FOUND` if no run with that ID exists in your organization. */
		run_id: string;
	};
	'agentMigrations.migratePathway': {
		/** The legacy pathway graph, in the shape the pathway editor exports. Returns `400 INVALID_PATHWAY` if `nodes` or `edges` is missing or `nodes` is empty, and `400 PATHWAY_TOO_LARGE` beyond 500 nodes, 2,000 edges, or 2 MB serialized. */
		pathway: {
			/** The pathway's nodes. Each has a string `id` and, typically, `type` and `data`. Must be non-empty. */
			nodes: Array<BlandaiJsonValue>;
			/** The pathway's edges. Each has `source` and `target` node IDs and optional `data`. May be empty. */
			edges: Array<BlandaiJsonValue>;
			/** The pathway's name. Used to label the run and as the basis for the default agent name. */
			name?: string;
			/** The pathway's global prompt, if it had one. */
			globalPrompt?: string;
		};
		/** Display name for the new agent when `create` is `true`. Whitespace is trimmed. Defaults to `<pathway.name> (migrated)`, or `unnamed pathway (migrated)` when the pathway has no name. */
		name?: string;
		/** When `true`, the migrated snapshot is saved as a new agent with its first version and the response is `201`. Any other value is treated as `false` (dry run, `200`). Default: false. */
		create?: boolean;
		/** UUID of the stored pathway the export came from, when there is one. With create, it is recorded as the new agent's source and that pathway's widgets move to the agent. */
		pathway_id?: string;
	};
	'agentMigrations.migratePathways': {
		/** One to 20 entries. Each entry must contain exactly one of `pathway_id` or `pathway`. Returns `400 INVALID_PATHWAYS` for an empty array or a malformed entry, and `400 TOO_MANY_PATHWAYS` beyond 20. */
		pathways: Array<{
			/** UUID of a pathway your organization owns. Returns `422 PATHWAYS_MIGRATION_FAILED` if the pathway is not found in your organization. */
			pathway_id?: string;
			/** Stored pathways only. Pin a specific version number (a positive integer). Defaults to the pathway's published production version, or its live graph when nothing is published. */
			version?: number;
			/** `one_to_one` or `translate`. This endpoint only performs `one_to_one`; a `translate` entry returns `400 TRANSLATE_NOT_SUPPORTED`. Inline entries must be `one_to_one`. Default: one_to_one. */
			mode?: string;
			/** An exported pathway graph sent inline. Accepts both the legacy export (`nodes`, `edges`) and the current builder export (`nodes`, `edges`, `globalPrompt`, `memoryEnabled`, `startNodeId`, `analysisOptions`; the last two are ignored). */
			pathway?: Record<string, BlandaiJsonValue>;
		}>;
		/** Display name for the new agent. Whitespace is trimmed. Defaults to the pathway's name when exactly one pathway is given, otherwise `Migrated pathways`. */
		name?: string;
		/** When `false`, no agent is created; the response carries the converted scenario nodes instead, ready to add to an existing agent's `behavior.nodes` with [Create Agent Version](https://docs.bland.ai/api-v2/post/agents-id-versions). */
		create?: boolean;
		/** When `true`, runs the same import as **Migrate as is** in the dashboard: the new agent runs the pathway as it ran before, its End Call nodes still hang up, and it takes the call settings of the phone numbers bound to the pathway. Without it, each End Call node becomes a step that returns to the… */
		parity?: boolean;
	};
	'agentMigrations.migratePersona': {
		/** UUID of a persona in your organization. Returns `400 INVALID_PERSONA_ID` if it is not a UUID, `404 PERSONA_NOT_FOUND` if no such persona exists in your organization, and `422 PERSONA_HAS_NO_VERSION` if the persona has neither a published nor a draft version. */
		persona_id: string;
		/** Display name for the new agent. Whitespace is trimmed. Defaults to the persona's name. */
		name?: string;
		/** One entry per pathway attached to the persona, in the persona's order, each `one_to_one` or `translate`. The length must match the persona's pathway count or the request returns `400 INVALID_PATHWAY_MODES`. This endpoint only performs `one_to_one`; any `translate` entry returns `400… */
		pathway_modes?: Array<BlandaiJsonValue>;
	};
	'agentMigrations.startTranslation': {
		/** One to 20 entries, each referencing a stored pathway. Returns `400 INVALID_PATHWAYS` for an empty array or a malformed entry, `400 TOO_MANY_PATHWAYS` beyond 20, `400 INLINE_PATHWAY_NOT_SUPPORTED` if any entry carries an inline `pathway` graph, and `400 TOO_MANY_TRANSLATIONS` if more than 5… */
		pathways: Array<{
			/** UUID of a pathway your organization owns. */
			pathway_id: string;
			/** Pin a specific version number (a positive integer). Defaults to the pathway's published production version, or its live graph when nothing is published. */
			version?: number;
			/** `translate` to have the planner re-architect the pathway into scenarios, or `one_to_one` for the deterministic conversion. Any mix is accepted within one job. Default: one_to_one. */
			mode?: string;
		}>;
		/** Display name for the new agent when `create` is `true`. Whitespace is trimmed. Defaults to the pathway's name when exactly one pathway is given, otherwise `Migrated pathways`. */
		name?: string;
		/** When `false`, the job produces scenario nodes only (returned in the run's `result.scenarios`) instead of creating an agent. Default: true. */
		create?: boolean;
		/** UUID of a persona in your organization. Its attached pathways become the job's items and its prompts and settings become the agent shell, so a persona run always creates an agent. Returns `400 INVALID_PERSONA_ID` if not a UUID, `404 PERSONA_NOT_FOUND` if no such persona exists in your… */
		persona_id: string;
		/** One entry per attached pathway, in the persona's order, each `one_to_one` or `translate`. The length must match the persona's pathway count or the request returns `400 INVALID_PATHWAY_MODES`. Defaults to `translate` for every pathway. More than 5 `translate` entries returns `400… */
		pathway_modes?: Array<BlandaiJsonValue>;
	};
	'agentOnboarding.approve': {
		/** The short code shown to the owner by `/v1/agent/onboarding/start`. */
		user_code: string;
		/** Pass `true` to connect the bot without an Agent Phone Plan, on the org's free credits. Strictly a boolean; `"true"` as a string is rejected. Without it, an org that has no active plan gets `402 PLAN_REQUIRED`. An org that already has an active plan ignores `skip_plan` entirely: the plan payload… */
		skip_plan?: boolean;
	};
	'agentVariables.delete': {
		/** The agent's unique identifier. */
		agent_id: string;
		/** One of `dev`, `staging`, `production`. Any other value returns `400 INVALID_ENV`. */
		env: string;
		/** The variable key to remove, matched exactly after trimming surrounding whitespace. */
		key: string;
	};
	'agentVariables.list': {
		/** The agent's unique identifier. */
		agent_id: string;
		/** One of `dev`, `staging`, `production`. Any other value returns `400 INVALID_ENV`. */
		env: string;
	};
	'agentVariables.set': {
		/** The agent's unique identifier. */
		agent_id: string;
		/** One of `dev`, `staging`, `production`. Any other value returns `400 INVALID_ENV`. */
		env: string;
		/** The variable key. Letters, numbers, and underscores only (`A-Z`, `a-z`, `0-9`, `_`); anything else, including dots and dashes, returns `400 INVALID_KEY`. Surrounding whitespace is trimmed. Keys are case-sensitive as stored, so `Api_Host` and `api_host` are separate variables. */
		key: string;
		/** The value to store. Any JSON value is accepted, including objects, arrays, and `null`; the field itself must be present or the request returns `400 MISSING_VALUE`. A string that is exactly `{{SECRET.NAME}}` references an existing secret in your organization's secret store and is expanded at call… */
		value: BlandaiJsonValue;
		/** When `true`, `value` is converted to a string, stored in your organization's secret store under a name derived from the agent, environment, and key, and the variable holds only the resulting `{{SECRET.NAME}}` reference. Reads return that reference, never the raw value. Saving the same key again… */
		is_secret?: boolean;
	};
	'agentVersions.create': {
		/** The agent's unique identifier. */
		agent_id: string;
		/** The complete agent configuration: `behavior`, `settings`, `contact`, and optionally `knowledge`. Structural problems return `400 INVALID_SNAPSHOT` with one error entry per problem (up to 20). A snapshot larger than 2,097,152 bytes when serialized is rejected outright. The root behavior graph,… */
		snapshot: Record<string, BlandaiJsonValue>;
		/** Display name for the version. Leading and trailing whitespace is trimmed; an empty or whitespace-only value is treated as no name. A named version is always written as a new row and is never pruned. */
		name?: string;
		/** Save onto an open branch instead of the dev timeline. Returns `404 BRANCH_NOT_FOUND` if the branch is not open or does not belong to this agent. */
		branch_id?: string;
		/** Mark this as an editor background save. While the timeline's head is an unnamed autosave that nothing references (no environment pin, deployment, branch base, experiment, or check run), the save rewrites that head in place and increments its `revision` instead of appending. The response then… */
		autosave?: boolean;
		/** Compare-and-set guard. The version ID you believe is the current head of the timeline you are saving onto; send `null` to assert the timeline is empty. On a branch with no saves of its own, the head is the branch's base version. If the real head differs, nothing is written and the response is… */
		parent_version_id?: string | null;
		/** Second half of the compare-and-set: the head's `revision` as you last saw it. An in-place autosave keeps the head's ID stable, so `parent_version_id` alone cannot detect a concurrent autosave from another editor; the revision can. Checked only when `parent_version_id` matches. Non-integer values… */
		parent_revision?: number;
	};
	'agentVersions.get': {
		/** The agent's unique identifier. */
		agent_id: string;
		/** The version's semantic version in strict `MAJOR.MINOR.PATCH` form with numeric components, for example `1.2.0`. No `v` prefix and no prerelease or build suffix. Any other format returns `400 INVALID_VERSION`. A well-formed semver that was never minted for this agent returns `404 NOT_FOUND`. */
		semver: string;
	};
	'agentVersions.getLatest': {
		/** The agent's unique identifier. A fresh agent with no saved versions returns `404 NO_VERSIONS`. */
		agent_id: string;
		/** An open branch's ID. Returns that branch's newest save, falling back to its base version when the branch has none. Returns `404 BRANCH_NOT_FOUND` if the branch is not open or does not belong to this agent. */
		branch?: string;
	};
	'agentVersions.list': {
		/** The agent's unique identifier. */
		agent_id: string;
		/** Maximum number of versions to return. Minimum `1`, maximum `200`. Values outside that range are clamped; a non-numeric value falls back to the default. */
		limit?: number;
		/** A branch ID. When set, only that branch's own saves are listed (its base version is not included). When omitted, only dev-timeline versions are listed and branch saves are excluded. An unknown branch ID returns an empty array. */
		branch?: string;
	};
	'agents.attachNumbers': {
		/** The agent's unique identifier. */
		agent_id: string;
		/** Phone numbers to attach, each exactly as it appears on your account (for example `+18005551234`). Must be a non-empty array of non-empty strings; surrounding whitespace is trimmed. Returns `400 INVALID_BODY` if the array is missing, empty, or contains a non-string. Returns `400… */
		inbound_numbers: Array<string>;
		/** Which environment calls to these numbers run: `production` or `staging`. When you omit it, a number already attached to this agent on staging stays on staging, and every other number answers on production. Pass `production` to move a staging number back. Any other value returns `400… */
		environment?: string;
		/** When `true`, attaches only numbers that have no persona and no pathway assigned. If any number in `inbound_numbers` is already assigned, the request returns `409 NUMBER_ALREADY_ASSIGNED` and attaches nothing. Any value other than a boolean returns `400 INVALID_BODY`. */
		only_if_unassigned?: boolean;
		/** When `true`, writes only numbers that are still attached to this agent. Use it with `environment` to move a number between `production` and `staging` without taking back a number that another request moved. If any number is no longer attached to this agent, the request returns `409… */
		only_if_bound?: boolean;
	};
	'agents.create': {
		/** Display name for the agent. Must be non-empty after trimming whitespace. Returns `400 INVALID_NAME` otherwise. */
		name: string;
	};
	'agents.delete': {
		/** The agent's unique identifier. */
		agent_id: string;
	};
	'agents.detachNumbers': {
		/** The agent's unique identifier. */
		agent_id: string;
		/** Phone numbers to detach, each exactly as it appears on your account (for example `+18005551234`). Must be a non-empty array of non-empty strings; surrounding whitespace is trimmed. Returns `400 INVALID_BODY` otherwise. */
		inbound_numbers: Array<string>;
	};
	'agents.get': {
		/** The agent's unique identifier. */
		agent_id: string;
	};
	'agents.getMemorySchema': {
		/** The agent's unique identifier. */
		agent_id: string;
	};
	'agents.getNumberBinding': {
		/** The agent's unique identifier. */
		agent_id: string;
	};
	'agents.getScenarioHistory': {
		/** The agent's unique identifier. Must be a UUID; otherwise the request returns `400 BAD_REQUEST`. */
		agent_id: string;
		/** The scenario node's `id` within its flow. 1 to 200 characters and not blank. Pass the literal value `agent` to read the agent's hub prompt instead of a scenario; the hub lives in the root flow, so `path` must be omitted or empty for that value. */
		node_id: string;
		/** An open branch's ID (UUID). Lists that branch's own saves followed by the dev version it was cut from. Returns `404 NOT_FOUND` if the branch is not open or does not belong to this agent. Omit to read the dev timeline. */
		branch?: string;
		/** JSON-encoded array of container node IDs leading from the root flow to the flow that holds `node_id`, outermost first, for example `["76c53696-04da-4dfa-be12-ebd286070549"]`. At most 10 IDs of 1 to 200 characters each, and the raw string may not exceed 12,500 characters. Omit for a node in the… */
		path?: string;
		/** Pagination cursor: the `next_cursor` from the previous page (a version ID). Returns the versions saved before it. A cursor that is not in the requested timeline returns `400 BAD_REQUEST`. */
		before?: string;
	};
	'agents.inferMemorySchema': {
		/** The agent's unique identifier. */
		agent_id: string;
		/** A full agent configuration to read instead of the saved dev version, in the same shape [Create Agent Version](https://docs.bland.ai/api-v2/post/agents-id-versions) accepts. Validated before use: structural problems return `400 INVALID_SNAPSHOT` with one entry per problem. Omit the field entirely… */
		snapshot?: Record<string, BlandaiJsonValue>;
	};
	'agents.list': {
		/** Maximum number of agents to return. Minimum `1`, maximum `500`. Values outside that range are clamped. When omitted or not a number, every agent is returned. There is no offset or cursor. */
		limit?: number;
	};
	'agents.listDeployments': {
		/** The agent's unique identifier. */
		agent_id: string;
		/** Environment to list: `dev`, `staging`, or `production`. Any other value falls back to `production`. */
		env?: string;
		/** Maximum number of deployments to return. Minimum `1`, maximum `200`. Values outside that range are clamped; a non-numeric value falls back to `50`. */
		limit?: number;
	};
	'agents.listEnvironments': {
		/** The agent's unique identifier. */
		agent_id: string;
	};
	'agents.promote': {
		/** The agent's unique identifier. */
		agent_id: string;
		/** ID of a version of this agent to promote instead of the staging pin. It can be on the dev timeline or on an open branch. Returns `404 VERSION_NOT_FOUND` if the ID is not one of this agent's versions, and `409 BRANCH_CLOSED` if its branch was merged or archived. */
		version_id?: string;
		/** The branch you are promoting from. When set, `version_id` must be a version saved on that branch, or the request returns `404 VERSION_NOT_FOUND`. Sending `branch_id` without `version_id` returns `400 INVALID_BRANCH`. */
		branch_id?: string;
		/** Which component to increment when `version_id` names a version that was never published: `patch`, `minor`, or `major`. Ignored otherwise. Returns `400 INVALID_BUMP` for any other value. */
		bump?: string;
		/** Skip the required-evaluation check for this one promote. Also promotes while a migration rollout from a V1 pathway to this agent is live, which otherwise returns `409 ROLLOUT_IN_PROGRESS`. The audit log records the bypass; the deployment does not. Does not skip the variable check. A non-boolean… */
		force?: boolean;
		/** The staging version you reviewed. Applies only without `version_id`. If staging points at a different version when the promote runs, nothing changes and the request returns `409 STAGING_CHANGED`. Sending it with `version_id`, or as an empty or non-string value, returns `400… */
		expected_staging_version_id?: string;
	};
	'agents.publish': {
		/** The agent's unique identifier. */
		agent_id: string;
		/** A full agent configuration to save as a new version and publish, the same object accepted by [Create Agent Version](https://docs.bland.ai/api-v2/post/agents-id-versions). Top-level keys: `behavior` (`{ nodes, edges }`), `settings` (`displayName` and `systemPrompt` strings, optional `guardrails`… */
		snapshot?: Record<string, BlandaiJsonValue>;
		/** ID of an existing version of this agent to publish without saving anything new. It can be on the dev timeline or on an open branch; a branch version publishes without merging the branch, and the branch stays open. Returns `404 VERSION_NOT_FOUND` if the ID is not one of this agent's versions, and… */
		version_id?: string;
		/** The branch you are publishing from. Optional. When set, `version_id` must be a version saved on that branch, or the request returns `404 VERSION_NOT_FOUND`. Sending `branch_id` without `version_id` returns `400 INVALID_BRANCH`. Ignored when `snapshot` is present. */
		branch_id?: string;
		/** Which component to increment when this publish mints a new version number: `patch`, `minor`, or `major`. The increment is applied to the highest number ever minted for the agent, so a first publish yields `0.0.1`, `0.1.0`, or `1.0.0`. Ignored when the version already has a number. Returns `400… */
		bump?: string;
	};
	'agents.rollback': {
		/** The agent's unique identifier. */
		agent_id: string;
		/** ID of the version to restore. It must belong to this agent, have at least one production deployment on record, and not be the current production pin. Missing or empty returns `400 BAD_REQUEST`. A version never deployed to production, or one that is already live, also returns `400 BAD_REQUEST`… */
		version_id: string;
	};
	'agents.update': {
		/** The agent's unique identifier. */
		agent_id: string;
		/** New display name. Must be non-empty after trimming whitespace. Returns `400 INVALID_NAME` otherwise. */
		name: string;
	};
	'alarms.create': {
		/** Metric to monitor. Allowed values: `latency`, `api_errors`, `call_length`. */
		metric_type: string;
		/** Positive numeric threshold used for alarm trigger evaluation. Notes: - `threshold` is a sensitivity scalar (higher values are less sensitive; lower values are more sensitive). - The Dashboard may display an approximate "% change" visualization for this value. Treat that UI percentage as a… */
		threshold: number;
		/** Optional webhook destination for alarm notifications. `webhook_config` should be a JSON object with: - `url` (string, required) - `headers` (object, optional) Example: */
		webhook_config?: Record<string, BlandaiJsonValue>;
		/** Optional email recipients for notifications. */
		email_addresses?: Array<string>;
		/** Optional SMS recipients for notifications. */
		sms_numbers?: Array<string>;
	};
	'alarms.delete': {
		/** Alarm configuration ID. */
		id: string;
	};
	'alarms.get': {
		/** Alarm configuration ID. */
		id: string;
	};
	'alarms.list': {
		/** Optional metric filter. Allowed values: `latency`, `api_errors`, `call_length`. */
		metric_type?: string;
	};
	'alarms.listEvents': {
		/** Optional metric filter. Allowed values: `latency`, `api_errors`, `call_length`. */
		metric_type?: string;
		/** Number of events to return. Must be between `1` and `200`. */
		limit?: number;
	};
	'alarms.testNotifications': {
		/** Alarm configuration ID. */
		id: string;
		/** Notification type to test. Allowed values: `alarm`, `recovery`. */
		type: string;
	};
	'alarms.toggle': {
		/** Alarm configuration ID. */
		id: string;
		/** - `true`: Alarm is active. The system will evaluate this metric on scheduled runs and can generate alarm/recovery events and notifications. - `false`: Alarm is paused. The config is retained, but scheduled evaluation and notifications for this alarm are disabled until re-enabled. */
		enabled: boolean;
	};
	'alarms.trigger': {
		/** Alarm configuration ID. */
		id: string;
	};
	'alarms.update': {
		/** Alarm configuration ID. */
		id: string;
		/** Updated positive numeric threshold. Notes: - `threshold` is a sensitivity scalar (higher values are less sensitive; lower values are more sensitive). - The Dashboard may display an approximate "% change" visualization for this value. Treat that UI percentage as a directional aid, not an exact… */
		threshold?: number;
		/** Controls whether this alarm is actively evaluated. - `true`: Alarm is active. The system will evaluate this metric on scheduled runs and can generate alarm/recovery events and notifications. - `false`: Alarm is paused. The config is retained, but scheduled evaluation and notifications for this… */
		enabled?: boolean;
		/** Updated webhook settings. Set to `null` to clear. `webhook_config` should be a JSON object with: - `url` (string, required when object is provided) - `headers` (object, optional) Example: */
		webhook_config?: Record<string, BlandaiJsonValue> | null;
		/** Updated email recipients. */
		email_addresses?: Array<string>;
		/** Updated SMS recipients. */
		sms_numbers?: Array<string>;
	};
	'apiKeys.create': {
		/** The kind of key to create. Use `org` for an organization key. Restricted keys require `org`. */
		type: string;
		/** The ID of your organization. Required when `type` is `org`. The key is created for the organization your credentials belong to, and you must be an owner or admin of it. */
		target_id?: string;
		/** A label for the key, up to 64 characters. Omit it or pass `null` to leave the key unnamed. */
		name?: string;
		/** The permissions for a restricted key. Omit it to create a full-access key. When present, it must be a non-empty list of the permissions in [Restricted keys](#restricted-keys), which also says what each one allows. Restricted key creation is rolling out by organization. When it is not enabled for… */
		scopes?: Array<string>;
	};
	'apiKeys.delete': {
		/** The first 14 characters of the key, as returned by [List API Keys](https://docs.bland.ai/api-v1/post/keys-list). Works for full-access and restricted keys. */
		key: string;
	};
	'apiKeys.list': {
		/** The kind of keys to list. Use `org` for organization keys. */
		type: string;
		/** The ID of your organization. Required when `type` is `org`. You must be an owner or admin of it. */
		target_id?: string;
	};
	'apiKeys.rename': {
		/** The first 14 characters of the key, as returned by [List API Keys](https://docs.bland.ai/api-v1/post/keys-list). Works for full-access and restricted keys. */
		key: string;
		/** The new name, up to 64 characters after trimming whitespace. It cannot be blank. */
		name: string;
	};
	'auditLogs.list': {
		/** Filter by exact event type (e.g. `pathway.created`, `auth.sso_login`). */
		event_type?: string;
		/** Filter by the user ID that performed the action. */
		actor_id?: string;
		/** ISO 8601 timestamp. Only return events created after this time. Example: `2025-01-01T00:00:00Z` */
		created_after?: string;
		/** ISO 8601 timestamp. Only return events created before this time. Example: `2025-02-01T00:00:00Z` */
		created_before?: string;
		/** Page number (1-indexed). */
		page?: number;
		/** Results per page. Min `1`, max `100`. */
		page_size?: number;
	};
	'batches.create': {
		/** Optional encrypted key used for securing batch payloads. Learn more about BYOT [here](https://docs.bland.ai/tutorials/custom-twilio). */
		encrypted_key?: string;
		/** A list of individual call objects to include in the batch. Each object follows the same schema as `/v1/calls`. */
		call_objects?: Array<BlandaiJsonValue>;
		/** Global call properties to apply to all `call_objects`, unless overridden per entry. \ \ **Required keys:** - Must include at least one of: `"task"` or `"pathway_id"`. \ \ **Forbidden keys:** - `"phone_number"` is **not allowed** in the global object. Example: */
		global: Record<string, BlandaiJsonValue>;
		/** A short label for the batch shown in the dashboard. Maximum 60 characters. Defaults to `"Untitled Batch"` if not provided. */
		description?: string;
		/** Optional URL to receive batch status updates. We send a single POST per lifecycle phase and one final POST when the batch completes or fails. Payload is JSON with `batch_id`, `status`, and `timestamp`; final events include `calls_total` / `calls_successful` / `calls_failed` or `code` and… */
		status_webhook?: string;
	};
	'batches.get': {
		/** The unique identifier of the batch you want to fetch. */
		batch_id: string;
	};
	'batches.getLogs': {
		/** The unique identifier of the batch whose logs you want to fetch. */
		batch_id: string;
		/** Optional. The number of log entries to return. */
		take?: number;
		/** Optional. The number of log entries to skip (used for pagination). */
		skip?: number;
		/** Optional. Sort order of logs. <br/>Valid values: `"asc"` or `"desc"` (default is `"desc"`). */
		direction?: string;
	};
	'batches.list': {
		/** Optional. The number of results to return. */
		take?: number;
		/** Optional. The number of results to skip (used for pagination). */
		skip?: number;
	};
	'batches.stop': {
		/** The unique identifier of the batch to stop. */
		batch_id: string;
	};
	'billing.cancelAgentPhonePlan': {
		/** Optional answers to the offboarding survey. Every field is optional, and blank answers count as no answer. An invalid survey gets `400 BAD_REQUEST` and nothing is canceled. */
		feedback?: {
			/** What the plan was mainly used for. Any of `answering_calls`, `booking_appointments`, `outbound_calls`, `texting`, `testing`, `other`. */
			use_cases?: Array<string>;
			/** What else it was used for, when `use_cases` includes `other`. Up to 500 characters. */
			use_case_other?: string;
			/** The main reason for canceling. One of `too_expensive`, `not_used_enough`, `did_not_work`, `switching_service`, `short_term`, `other`. */
			reason?: string;
			/** The service you're switching to (with `switching_service`), or the reason (with `other`). Up to 500 characters. */
			reason_detail?: string;
			/** What would have made you stay. Up to 500 characters. */
			stay_suggestion?: string;
		};
	};
	'billing.submitCancellationFeedback': {
		/** Your answers. Every field is optional, but at least one must have an answer. */
		feedback: {
			/** What the plan was mainly used for. Any of `answering_calls`, `booking_appointments`, `outbound_calls`, `texting`, `testing`, `other`. */
			use_cases?: Array<string>;
			/** What else it was used for, when `use_cases` includes `other`. Up to 500 characters. */
			use_case_other?: string;
			/** The main reason for canceling. One of `too_expensive`, `not_used_enough`, `did_not_work`, `switching_service`, `short_term`, `other`. */
			reason?: string;
			/** The service you're switching to (with `switching_service`), or the reason (with `other`). Up to 500 characters. */
			reason_detail?: string;
			/** What would have made you stay. Up to 500 characters. */
			stay_suggestion?: string;
		};
	};
	'blockedNumbers.create': {
		/** A list of phone numbers to block, formatted in E.164 (e.g., `+14155551234`). Maximum 10 numbers per request. */
		numbers: Array<string>;
		/** Set to `true` to block the numbers globally across all inbound numbers. Set to `false` to scope the block to a specific `inbound_number`. You cannot enable both `is_global` and `inbound_number` in the same request. */
		is_global: boolean;
		/** The E.164 formatted inbound number to associate the block with. Required when `is_global` is `false`. */
		inbound_number?: string;
		/** Optional text to describe the reason for blocking. */
		reason?: string;
	};
	'blockedNumbers.delete': {
		/** The unique ID of the block rule to delete. */
		block_id: string;
	};
	'blockedNumbers.get': {
		/** The unique ID of the block rule you wish to retrieve. */
		block_id: string;
	};
	'blockedNumbers.list': {
		/** The E.164 formatted inbound number to filter results by. If omitted, returns only global block rules. */
		inbound_number?: string;
		/** Whether to only return currently active block rules. Default is `true`. Set to `false` to include deleted or inactive rules. */
		active_only?: boolean;
	};
	'blockedNumbers.update': {
		/** The unique ID of the block rule to update. */
		block_id: string;
		/** Optional reason for blocking. Set to `null` to remove an existing reason. */
		reason?: string;
		/** Controls whether the block rule is currently enforced. Set to `false` to disable or `true` to re-enable. Use `null` to leave unchanged. */
		is_active: boolean;
	};
	'calls.analyze': {
		/** The unique identifier for the call to be analyzed. */
		call_id: string;
		/** This is the overall purpose of the call. Provides context for the analysis to guide how the questions/transcripts are interpreted. */
		goal: string;
		/** An array of questions to be analyzed for the call. Each question should be an array with two elements: the question text and the expected answer type (e.g., "string", "boolean"). Fairly flexible in terms of the expected answer type, and unanswerable questions will default to `null`. Examples: */
		questions: Array<Array<string>>;
	};
	'calls.get': {
		/** Use your own Twilio account and only return inbound numbers associated with that account sid (optional). Learn more about BYOT [here](https://docs.bland.ai/tutorials/custom-twilio). */
		encrypted_key?: string;
		/** The unique identifier of the call for which you want to retrieve detailed information. You can also pass the call's `external_id` here instead. If several calls share the same `external_id`, Bland returns the most recent one. */
		call_id: string;
		/** A comma-separated list of response fields to return, such as `fields=status,summary,variables`. You can also repeat the parameter: `fields=status&fields=summary`. Use this when your integration can only accept a small payload, such as an IVR or contact center action node. Bland always includes… */
		fields?: string;
	};
	'calls.getCorrectedTranscript': {
		/** The unique identifier for the call to be corrected. */
		call_id: string;
	};
	'calls.getRecording': {
		/** The unique identifier of the call for which you want to retrieve its recording. */
		call_id: string;
	};
	'calls.getTranscriptStreamUrl': {
		/** The call whose post-transfer transcript you want to stream. The call must have been created with `stream_post_transfer_transcript: true`. */
		call_id: string;
	};
	'calls.list': {
		/** Use your own Twilio account and only return inbound numbers associated with that account sid (optional). Learn more about BYOT [here](https://docs.bland.ai/tutorials/custom-twilio). */
		encrypted_key?: string;
		/** Filter calls by the number they were dispatched from. The number that initiated the call - the user's phone number for inbound calls, or the number your AI Agent called from for outbound calls. */
		from_number?: string;
		/** Filter calls by the number they were dispatched to. The number that answered the call - the user's phone number for outbound calls, or your AI Agent's number for inbound calls. */
		to_number?: string;
		/** The starting index (inclusive) for the range of calls to retrieve. For example, from=0 starts at the very first call in the result set, while from=100 starts at the 101st call. */
		from?: number;
		/** The ending index for the range of calls to retrieve. This tells the API where to stop returning data. For example, from=150 and to=200 returns 50 results, starting from the 101st result and ending just before the 151st. */
		to?: number;
		/** The maximum number of calls to return in the response. */
		limit?: number;
		/** Whether to sort the calls in ascending order of their creation time. */
		ascending?: boolean;
		/** Field to sort the results by. Available options are `created_at` (default) and `updated_at`. */
		sort_by?: string;
		/** Get calls including and after a specific date. Accepts either a date (`YYYY-MM-DD`) or a full ISO 8601 datetime with timezone offset (e.g. `2026-02-19T00:00:00-05:00`). When using a date-only value, dates are interpreted as UTC unless the `timezone` parameter is provided. */
		start_date?: string;
		/** Get calls including and before a specific date. Accepts either a date (`YYYY-MM-DD`) or a full ISO 8601 datetime with timezone offset (e.g. `2026-02-19T23:59:59-05:00`). When using a date-only value, dates are interpreted as UTC unless the `timezone` parameter is provided. */
		end_date?: string;
		/** Get calls for a specific date. Can't be used with `end_date` or `start_date`. Format: `YYYY-MM-DD`. Dates are interpreted as UTC unless the `timezone` parameter is provided. */
		created_at?: string;
		/** IANA timezone name (e.g. `America/Toronto`, `America/Los_Angeles`, `UTC`). When provided, date-only values in `start_date`, `end_date`, and `created_at` are interpreted in this timezone instead of UTC. This ensures calls are attributed to the correct local calendar day. Has no effect on… */
		timezone?: string;
		/** Get calls updated including and after a specific date. Format: YYYY-MM-DD */
		update_start_date?: string;
		/** Get calls updated including and before a specific date. Format: YYYY-MM-DD */
		update_end_date?: string;
		/** Whether to filter calls by complete status. */
		completed?: boolean;
		/** Get calls from a specific batch. */
		batch_id?: string;
		/** Filter by answered_by type. Example: human */
		answered_by?: string;
		/** Whether to filter based on inbound or not. */
		inbound?: boolean;
		/** Duration (Call Length) greater than the value provided. Example: 0.5 (This would be equal to half a minute) */
		duration_gt?: number;
		/** Duration (Call Length) less than the value provided. Example: 0.5 (This would be equal to half a minute) */
		duration_lt?: number;
		/** Get calls for a specific campaign id. */
		campaign_id?: string;
		/** Get calls with a specific `external_id`. This is the ID you set when [sending the call](https://docs.bland.ai/api-v1/post/calls), or the inbound SIP header you flagged as the external ID in [`POST /v1/sip/attach`](https://docs.bland.ai/api-v1/post/sip-attach). */
		external_id?: string;
	};
	'calls.listActive': {
		/** The unique organization ID. */
		org_id?: string;
	};
	'calls.listEvents': {
		/** The unique identifier of the call for which you want to retrieve detailed information. */
		call_id: string;
	};
	'calls.listPathwayEvents': {
		/** The unique identifier of the call whose pathway events you want to retrieve. */
		call_id: string;
		/** Set to `2` to receive the pathway events format documented here. Omitting it returns the deprecated legacy log format, which is being phased out — always pass `v=2`. */
		v: string;
	};
	'calls.listen': {
		/** The unique identifier of the call to listen to */
		call_id: string;
	};
	'calls.send': {
		/** A special key for using a BYOT (Bring Your Own Twilio) account. Only required for sending calls from your own Twilio account. Learn more about BYOT [here](https://docs.bland.ai/tutorials/custom-twilio). */
		encrypted_key?: string;
		/** The phone number to call. Must be a valid phone number in [E.164](https://en.wikipedia.org/wiki/E.164) format. */
		phone_number: string;
		/** The voice of the AI agent to use. Accepts any form of voice ID, including custom voice clones and voice presets. If you omit it, the call uses the agent's voice, or Karen when the agent has none. Default voices can be referenced directly by their name instead of an id. Usage example: voice:… */
		voice?: string;
		/** The agent to call, as a UUID from [List Agents](https://docs.bland.ai/api-v2/get/agents). The agent's published version supplies the prompt, scenarios, nodes and tools that run the conversation. Requires an organization API key. A key that is not an organization key is rejected with… */
		agent_id?: string;
		/** Which version of the agent runs the call. Omit it and the call runs the version pinned to production. Requires `agent_id`, and must be a string: a bare number is rejected. | Value | Runs | | --- | --- | | `"production"` | The version pinned to production. The default. | | `"staging"` | The… */
		agent_version?: string;
		/** Select a supported language of your choice. Optimizes every part of our API for that language - transcription, speech, and other inner workings. The available language options are as follows: - `babel` - Babel (All Languages) - Experimental<sup>1</sup> - `fluent` - Fluent… */
		language?: string;
		/** By default, the agent starts talking as soon as the call connects. When wait_for_greeting is set to true, the agent will wait for the call recipient to speak first before responding. */
		wait_for_greeting?: boolean;
		/** The pronunciation guide is an `array` of `objects` that guides the agent on how to say specific words. Use this to improve clarity for acronyms, names, brand terms, or jargon. - `word`: the word you want to guide the LLM on how to pronounce - `pronunciation`: how the AI should pronounce the… */
		pronunciation_guide?: Array<BlandaiJsonValue>;
		/** A value between 0 and 1 that controls the randomness of the LLM. 0 will cause more deterministic outputs while 1 will cause more random. Example Values: "0.9", "0.3", "0.5" Default: 0.7. */
		temperature?: number;
		/** Controls how readily the AI stops speaking when the caller talks over it. A higher value yields more easily; a lower value holds the turn through more of the caller's speech. - `0`: Block. The AI ignores interruptions and finishes speaking (same as `block_interruptions: true`). - `1`: Difficult.… */
		interruptibility?: number;
		/** Specify a phone number to call from that you own or have uploaded from your Twilio account. Country code is required, spaces or parentheses must be excluded. By default, calls are initiated from a separate pool of numbers owned by Bland. If you are using your own twilio numbers, you must specify… */
		from?: string;
		/** Controls how the caller number (`from`) is selected when placing an outbound call. Use this field to influence how the system chooses a number that appears local or relevant to the callee, improving pickup rates. There are two supported strategies: #### 1. `local` Automatically selects a `from`… */
		dialing_strategy?: Record<string, BlandaiJsonValue>;
		/** Set the timezone for the call. Handled automatically for calls in the US. This helps significantly with use cases that rely on appointment setting, scheduling, or behaving differently based on the time of day. Timezone options are here in the TZ identifier column. */
		timezone?: string;
		/** The time you want the call to start. If you don't specify a time (or the time is in the past), the call will send immediately. Set your time in the format YYYY-MM-DD HH:MM:SS -HH:MM (ex. 2021-01-01 12:00:00 -05:00). The timezone is optional, and defaults to UTC if not specified. Note: Scheduled… */
		start_time?: string;
		/** A phone number that the agent can transfer to under specific conditions - such as being asked to speak to a human or supervisor. For best results: - Specify conditions that the agent should transfer to a human under (examples are great!) - In the agent's prompt, refer to the action solely as… */
		transfer_phone_number?: string;
		/** Give your agent the ability to transfer calls to a set of phone numbers. Overrides transfer_phone_number if a transfer_list.default is specified. Will default to transfer_list.default, or the chosen phone number. Example usage to route calls to different departments: */
		transfer_list?: Record<string, BlandaiJsonValue>;
		/** When the call starts, a timer is set for the `max_duration` minutes. At the end of that timer, if the call is still active it will be automatically ended. Example Values: 20, 2 Default: 30. */
		max_duration?: number;
		/** Select an audio track that you'd like to play in the background during the call. The audio will play continuously when the agent isn't speaking, and is incorporated into it's speech as well. Use this to provide a more natural, seamless, engaging experience for the conversation. We've found this… */
		background_track?: string;
		/** Toggles noise filtering or suppression in the audio stream to filter out background noise. This parameter was previously documented as defaulting to `false`. The server has been applying `true` when the field is omitted, so send it explicitly whenever the behavior matters to you. */
		noise_cancellation?: boolean;
		/** When set to `true`, the AI will not respond or process interruptions from the user. Default: false. */
		block_interruptions?: boolean;
		/** To record your phone call, set `record` to true. When your call completes, you can access through the `recording_url` field in the call details or your webhook. Default: false. */
		record?: boolean;
		/** Set to `true` when the number you are calling answers with a phone menu rather than a person. IVR mode changes two things. The agent stops responding on the conversational timing it uses with a human, so it does not talk over a menu's prompts or fill its pauses. And voicemail handling is… */
		ivr_mode?: boolean;
		/** Configuration for handling voicemails during outbound calls. This object controls how the AI behaves when it encounters a voicemail, including whether to leave a message, send an SMS notification, or detect voicemails more intelligently using AI. It has the following parameters: - `message`… */
		voicemail?: Record<string, BlandaiJsonValue>;
		/** When `true` and the call is transferred to a human, Bland transcribes the conversation after the transfer live and streams it over the [Post-Transfer Transcript Stream](https://docs.bland.ai/api-v1/post/calls-id-transcript-stream) WebSocket while the transferred conversation is happening. Works… */
		stream_post_transfer_transcript?: boolean;
		/** Attach an [evals workbench](https://docs.bland.ai/agents/evaluations#score-calls-after-they-end) to this call. When the call completes, Bland automatically runs the workbench's eval configuration against the call, no separate eval-run submission needed. Provide at least one of: -… */
		post_call_evals?: Record<string, BlandaiJsonValue>;
		/** (Optional) Custom instructions for how the call summary should be generated after the call completes. Use this to provide specific guidance or context for the AI when writing the post-call summary. Maximum length: 2000 characters. Example: */
		summary_prompt?: string;
		/** If the call goes to voicemail, you can set up the call to retry, after a configurable delay. You can also update the voicemail_action, and voicemail_message in the retry object, for the re-tried call. Takes in the following parameters: - `wait` (integer): The delay in seconds before the call is… */
		retry?: Record<string, BlandaiJsonValue>;
		/** Custom key-value data you send with the call. The runtime interpolates these as `{{variable}}` inside the agent's prompt, scenarios, nodes and tools. This is separate from the agent's environment variables, which are written as `{{env.KEY}}` and resolve from the environment the call runs as. A… */
		request_data?: Record<string, BlandaiJsonValue>;
		/** Add any additional information you want to associate with the call. This data is accessible for all calls, regardless of if they are picked up or not. This can be used to track calls or add custom data to the call. Anything that you put here will be returned in the post call webhook under… */
		metadata?: Record<string, BlandaiJsonValue>;
		/** Your own identifier for the call, such as a CRM interaction ID or a contact center session ID. Use it to look the call up later without storing Bland's `call_id`. Must be a non-empty string of at most 256 printable characters. The call is returned in [Call… */
		external_id?: string;
		/** When the call ends, call information is sent to this webhook URL. If you omit it, the call reports to your organization's default webhook, when one is set. */
		webhook?: string;
		/** Specify which events you want to stream to the webhook, during the call. V1 citation schemas don't run on agent calls, so an agent call sends no `citations` webhook. Use the agent's [Dispositions](https://docs.bland.ai/agents/dispositions) for post-call results. Options: - `queue` - `call` -… */
		webhook_events?: Array<BlandaiJsonValue>;
		/** Integrate data from external APIs into your agent's knowledge. Set to `null` or an empty string to clear dynamic data settings. */
		dynamic_data?: Array<Record<string, BlandaiJsonValue>>;
		/** These words will be boosted in the transcription engine - recommended for proper nouns or words that are frequently mis-transcribed. For example, if the word Blandy is frequently transcribed as a homonym like "Reese" you could do this: For stronger keyword boosts, you can place a colon then a… */
		keywords?: Array<string>;
		/** When `true`, the system will ignore DTMF input (Dual-Tone Multi-Frequency), the tones generated when a user presses keys on their phone keypad (e.g., 0-9, \*, #).\ This disables any in-call actions triggered by keypad input, such as menu navigation or transfers.\ Useful when your agent should… */
		ignore_button_press?: boolean;
		/** A sequence of DTMF digits that will be played before the call starts. Acceptable characters are 0-9, \*, #, and w, where w is a pause of 0.5 seconds. Only available on calls that leave over Twilio, and rejected with a 400 on any other platform. Example: */
		precall_dtmf_sequence?: string;
		/** Configure guard rails to monitor the call for compliance violations and trigger actions automatically. Guard rails continuously analyze AI and user responses during the call. Learn more about guard rails in the [Guard Rails documentation](https://docs.bland.ai/tutorials/guard-rails). Each item… */
		guard_rails?: Array<BlandaiJsonValue>;
		/** Follows the conversational pathway you created to guide the conversation. You can access your pathway_id by clicking on the 'Copy ID' button on your pathways [here](https://app.bland.ai/home?page=convo-pathways). If you don't have any pathways, click the 'Create Pathway' button to create one!… */
		pathway_id?: string;
		/** Required when you do not supply `agent_id`, `persona_id`, or `pathway_id`. Do not specify it for agent or pathway dispatch. Provide instructions, relevant information, and examples of the ideal conversation flow. */
		task?: string;
		/** Select a numeric pathway version, `"production"`, or `"staging"`. Omitted, `0`, and `"production"` select production. A missing numeric version can fall back to production, so verify the resolved version when an exact version matters. */
		pathway_version?: number | string;
		/** Makes your agent say a specific phrase or sentence for it's first response. */
		first_sentence?: string;
		/** The ID of the persona to use for the call. Personas act as pre-configured templates that automatically apply a configuration when you pass a persona_id to an outbound call. Think of them as "call presets" that you can reuse across multiple calls. Check the selected persona's stored configuration… */
		persona_id?: string;
		/** For versioned personas, selects `"production"` or `"draft"`. If `"draft"` is requested but no draft exists, the server uses production when available. Verify that the intended version exists before sending. Default: production. */
		persona_version?: string;
		/** Add custom tools and knowledge base items to your call for your agent to call upon. Example: Read more about custom tools [here](https://docs.bland.ai/tutorials/custom-tools#custom-tools) Rejected on agent calls (`agent_id`). The agent's own tools drive the call. */
		tools?: Array<BlandaiJsonValue>;
		/** The citation schema is an incredibly powerful tool for running **_post call analysis_**, including specific variable extractions, conditional logic, and more. You can build a citation schema [here](https://app.bland.ai/dashboard/analytics?tab=citations). After building the citation schema (or… */
		citation_schema_ids?: Array<string>;
		/** Outcome IDs to run after the call ends. Create outcomes with [Create Outcome](https://docs.bland.ai/api-v1/post/dispositions). Results appear in the `dispositions` field of [Call Details](https://docs.bland.ai/api-v1/get/calls-id). See [Outcomes](https://docs.bland.ai/tutorials/outcomes) for… */
		disposition_ids?: Array<string>;
		/** A list of possible outcome tags (dispositions) you define. After the call ends, the AI reviews the transcript and picks **one** of these tags to describe how the call went. Tag selection is based **only** on the transcript, no metadata or external inputs are used. The chosen tag will appear in… */
		dispositions?: Array<string>;
		/** Legacy. Sets a fixed wait, in milliseconds, after the caller stops speaking before the AI responds. We recommend leaving this unset: response timing adapts to each caller automatically (see Agent Speech). Default: 500. */
		interruption_threshold?: number;
		/** With pathway_id, the ID of the pathway node the call starts at instead of the pathway's start node. An unknown ID returns 400. */
		start_node_id?: string;
	};
	'calls.stop': {
		/** The unique identifier for the call you want to end. */
		call_id: string;
	};
	'calls.stopAll': Record<string, never>;
	'calls.transfer': {
		/** ID of the active call to transfer. Must currently be in progress. */
		call_id: string;
		/** Destination phone number in [E.164](https://en.wikipedia.org/wiki/E.164) format (for example `+12223334444`). Parsed against the US region by default, so 10-digit US numbers also work. */
		transfer_number: string;
	};
	'citationSchemas.backfill': {
		/** A single citation schema ID from your organization to apply to the call(s). */
		schema_id?: string;
		/** An array of citation schema IDs to apply to the call(s). All schemas will be processed for each call. **Note**: Cannot be combined with `schema` (inline schema). */
		schema_ids?: Array<string>;
		/** An inline citation schema definition. Useful for one-time analysis without creating a schema in your account. Can be combined with `call_id`/`call_ids` or `conversation_id`/`conversation_ids` for multi-call or multi-conversation analysis. **Note**: Cannot be combined with `schema_ids`. */
		schema?: Record<string, BlandaiJsonValue>;
		/** A single call ID to analyze with the specified schema(s). */
		call_id?: string;
		/** An array of call IDs to analyze with the specified schema(s). All schemas will be applied to each call. */
		call_ids?: Array<string>;
		/** A single SMS conversation ID to analyze with the specified schema(s). Processed synchronously. */
		conversation_id?: string;
		/** An array of SMS conversation IDs to analyze. Maximum 50 conversations per request. All schemas will be applied to each conversation. Processed synchronously. */
		conversation_ids?: Array<string>;
	};
	'citationSchemas.create': {
		/** The name of the citation schema. This should be descriptive and help you identify the schema's purpose. */
		name: string;
		/** An optional description explaining what this schema extracts and its intended use case. */
		description?: string;
		/** The JSON schema configuration that defines variables, groupings, and conditions for citation extraction. If not provided, an empty schema will be created that can be configured later. The schema object can contain: - `variables`: Array of variable definitions for data extraction - `groupings`:… */
		schema?: Record<string, BlandaiJsonValue>;
	};
	'citationSchemas.get': {
		/** The unique identifier of the citation schema to retrieve. */
		id: string;
	};
	'citationSchemas.list': Record<string, never>;
	'citationSchemas.update': {
		/** The unique identifier of the citation schema to update. */
		id: string;
		/** The updated name for the citation schema. */
		name?: string;
		/** The updated description for the citation schema. */
		description?: string;
		/** The updated JSON schema configuration for citation extraction. This completely replaces the existing schema configuration. The schema object can contain: - `variables`: Array of variable definitions for data extraction - `groupings`: Array of related variable collections - `conditions`: Array of… */
		schema?: Record<string, BlandaiJsonValue>;
	};
	'contactMemory.create': {
		/** The unique identifier of the contact. */
		contact_id: string;
		/** The persona ID for memory scoping. Either `persona_id` or `agent_number` is required. */
		persona_id?: string;
		/** The agent phone number for memory scoping. Either `persona_id` or `agent_number` is required. */
		agent_number?: string;
	};
	'contactMemory.get': {
		/** The unique identifier of the contact memory record. */
		memory_id: string;
	};
	'contactMemory.listMessages': {
		/** The unique identifier of the contact memory record. */
		memory_id: string;
	};
	'contactMemory.reset': {
		/** The unique identifier of the contact whose memory should be reset. */
		contact_id: string;
		/** The persona ID for memory scoping. Either `persona_id` or `agent_number` is required. */
		persona_id?: string;
		/** The agent phone number for memory scoping. Either `persona_id` or `agent_number` is required. */
		agent_number?: string;
	};
	'contactMemory.updateFacts': {
		/** The unique identifier of the contact memory record. */
		memory_id: string;
		/** Key-value pairs to merge with existing facts. New keys are added, existing keys are updated. */
		facts: Record<string, BlandaiJsonValue>;
	};
	'contactMemory.updateSummary': {
		/** The unique identifier of the contact memory record. */
		memory_id: string;
		/** The new summary text. This replaces the existing summary. */
		summary: string;
	};
	'contacts.find': {
		/** Phone number to search for. At least one identifier is required. */
		phone_number?: string;
		/** Email address to search for. At least one identifier is required. */
		email?: string;
		/** External ID to search for. At least one identifier is required. */
		external_id?: string;
	};
	'contacts.get': {
		/** The unique identifier of the contact. */
		contact_id: string;
	};
	'contacts.list': {
		/** Maximum number of contacts to return. Default 50, max 200. */
		limit?: number;
		/** Number of contacts to skip (for pagination). Default 0. */
		offset?: number;
	};
	'contacts.merge': {
		/** The ID of the contact that will remain after the merge. Data from the duplicate will be merged into this contact. */
		primary_contact_id: string;
		/** The ID of the contact to merge and delete. All associated data (calls, conversations, memory) will be transferred to the primary contact. */
		duplicate_contact_id: string;
	};
	'contacts.resolve': {
		/** Phone number for the contact. At least one identifier is required. */
		phone_number?: string;
		/** Email address for the contact. At least one identifier is required. */
		email?: string;
		/** External ID for the contact. At least one identifier is required. */
		external_id?: string;
		/** Name of the contact. */
		name?: string;
		/** Persona ID for memory scoping. Either `persona_id` or `agent_number` should be provided for memory creation. */
		persona_id?: string;
		/** Agent phone number for memory scoping. Either `persona_id` or `agent_number` should be provided for memory creation. */
		agent_number?: string;
		/** Custom metadata to associate with the contact. */
		metadata?: Record<string, BlandaiJsonValue>;
	};
	'contacts.update': {
		/** The unique identifier of the contact to update. */
		contact_id: string;
		/** Updated name for the contact. */
		name?: string;
		/** Email address to add or update for the contact. */
		email?: string;
		/** External ID to add or update for the contact. */
		external_id?: string;
		/** Custom metadata to merge with existing metadata. New keys are added, existing keys are updated. */
		metadata?: Record<string, BlandaiJsonValue>;
	};
	'customTools.create': {
		/** This is the name that the AI using the tool will see. Some other internal tools are named `Speak`, `Wait`, `Transfer` and `Finish` - Custom Tools cannot share these names. We've made a list of reserved words that can confuse the AI that cannot be included: - `input` - `speak` - `transfer` -… */
		name: string;
		/** This is the description that the AI using the tool will see. Describe the effect of what the tool does or any special instructions. For reference, here are the default tools' descriptions: - `Speak`: Talk to the person on the other end of the line - `Press Buttons`: Presses buttons on phone.… */
		description: string;
		/** This is the text that the AI will say while it uses the tool. For example, if the tool is a "GenerateQuote" tool, the speech might be "Please wait while I get you your quote." Since tools can be verbally interrupted, shorter messages that tell the user what the tool/AI are doing are best.… */
		speech?: string;
		/** This is the endpoint of the external API that the tool will call. It must begin with `https://` and be a valid URL. */
		url: string;
		/** This is the HTTP method that the tool will use to call the external API. Valid options are `GET` and `POST`. */
		method?: string;
		/** `SUPPORTS PROMPT VARIABLES` These are the headers that the tool will send to the external API. The headers must be in JSON format. Since prompt variables are supported, you can use them in the headers to send dynamic information to the external API. */
		headers?: Record<string, BlandaiJsonValue>;
		/** `SUPPORTS PROMPT VARIABLES` This is the body that the tool will send to the external API. The body must be in JSON format. This is the most common place to use Prompt Variables with AI input. Note: `GET` requests do not have a body. */
		body?: Record<string, BlandaiJsonValue>;
		/** `SUPPORTS PROMPT VARIABLES` Append query parameters to the URL. The query must be in JSON format. This is generally used with GET requests and built-in Prompt Variables like `"{{phone_number}}"` or `"{{call_id}}"`. */
		query?: Record<string, BlandaiJsonValue>;
		/** This is the schema that the AI input must match for the tool to be used. The schema must be in JSON format. The schema is used to validate the AI input before the tool is used. If the AI input does not match the schema, the tool will not be used and the AI will move on to the next tool.… */
		input_schema?: Record<string, BlandaiJsonValue>;
		/** Define how you would like to extract data from the response. By default, the entire response body is stored in the `{{data}}` Prompt Variable. The path to the data you want must be in JSON Path format. Generally this means using dot notation to traverse the JSON object and is only required if… */
		response?: Record<string, BlandaiJsonValue>;
		/** This is the maximum time in milliseconds that the tool will wait for a response from the external API. If the external API does not respond within this time, the tool will fail and the AI will move on to the next tool. The default timeout is 10 seconds (10000 milliseconds). To always wait for a… */
		timeout?: number;
	};
	'customTools.delete': {
		/** The ID of the Custom Tool you want to update. */
		tool_id: string;
	};
	'customTools.get': {
		/** The ID of the tool you want to retrieve (starting with `TL-`). */
		tool_id: string;
	};
	'customTools.list': Record<string, never>;
	'customTools.update': {
		/** The ID of the Custom Tool you want to update. */
		tool_id: string;
		/** This is the name that the AI using the tool will see. Some other internal tools are named `Speak`, `Wait`, `Transfer` and `Finish` - Custom Tools cannot share these names. We've made a list of reserved words that can confuse the AI that cannot be included: - `input` - `speak` - `transfer` -… */
		name: string;
		/** This is the description that the AI using the tool will see. Describe the effect of what the tool does or any special instructions. For reference, here are the default tools' descriptions: - `Speak`: Talk to the person on the other end of the line - `Press Buttons`: Presses buttons on phone.… */
		description: string;
		/** This is the text that the AI will say while it uses the tool. For example, if the tool is a "GenerateQuote" tool, the speech might be "Please wait while I get you your quote." Since tools can be verbally interrupted, shorter messages that tell the user what the tool/AI are doing are best.… */
		speech?: string;
		/** This is the endpoint of the external API that the tool will call. It must begin with `https://` and be a valid URL. */
		url: string;
		/** This is the HTTP method that the tool will use to call the external API. Valid options are `GET` and `POST`. */
		method?: string;
		/** `SUPPORTS PROMPT VARIABLES` These are the headers that the tool will send to the external API. The headers must be in JSON format. Since prompt variables are supported, you can use them in the headers to send dynamic information to the external API. */
		headers?: Record<string, BlandaiJsonValue>;
		/** `SUPPORTS PROMPT VARIABLES` This is the body that the tool will send to the external API. The body must be in JSON format. This is the most common place to use Prompt Variables with AI input. Note: `GET` requests do not have a body. */
		body?: Record<string, BlandaiJsonValue>;
		/** `SUPPORTS PROMPT VARIABLES` Append query parameters to the URL. The query must be in JSON format. This is generally used with GET requests and built-in Prompt Variables like `"{{phone_number}}"` or `"{{call_id}}"`. */
		query?: Record<string, BlandaiJsonValue>;
		/** This is the schema that the AI input must match for the tool to be used. The schema must be in JSON format. The schema is used to validate the AI input before the tool is used. If the AI input does not match the schema, the tool will not be used and the AI will move on to the next tool.… */
		input_schema?: Record<string, BlandaiJsonValue>;
		/** Define how you would like to extract data from the response. By default, the entire response body is stored in the `{{data}}` Prompt Variable. The path to the data you want must be in JSON Path format. Generally this means using dot notation to traverse the JSON object and is only required if… */
		response?: Record<string, BlandaiJsonValue>;
		/** This is the maximum time in milliseconds that the tool will wait for a response from the external API. If the external API does not respond within this time, the tool will fail and the AI will move on to the next tool. The default timeout is 10 seconds (10000 milliseconds). To always wait for a… */
		timeout?: number;
	};
	'dialingPools.create': {
		/** Array of phone numbers to include in the pool. All numbers must be valid US phone numbers with +1 prefix. **Format**: Each phone number must be exactly 12 characters: `+1` followed by 10 digits. **Example**: `["+12345678901", "+19876543210"]` */
		phone_numbers: Array<BlandaiJsonValue>;
		/** Optional UUID of Twilio credentials to associate with this pool. If provided, must be valid credentials that belong to your account. **Format**: UUID format (e.g., `550e8400-e29b-41d4-a716-446655440000`) Learn more about BYOT [here](https://docs.bland.ai/tutorials/custom-twilio). */
		encrypted_key?: string;
	};
	'dialingPools.get': {
		/** The unique identifier of the custom dialing pool to retrieve. **Format**: UUID format (e.g., `550e8400-e29b-41d4-a716-446655440000`) */
		pool_id: string;
	};
	'dialingPools.list': Record<string, never>;
	'dialingPools.update': {
		/** The unique identifier of the custom dialing pool to update. **Format**: UUID format (e.g., `550e8400-e29b-41d4-a716-446655440000`) */
		pool_id: string;
		/** Array of phone numbers to replace the existing numbers in the pool. All numbers must be valid US phone numbers with +1 prefix. **Format**: Each phone number must be exactly 12 characters: `+1` followed by 10 digits. **Example**: `["+12345678901", "+19876543210"]` This will completely replace all… */
		phone_numbers: Array<BlandaiJsonValue>;
		/** Optional UUID of Twilio credentials to associate with this pool. If provided, must be valid credentials that belong to your account. To remove credentials, pass `null`. **Format**: UUID format (e.g., `550e8400-e29b-41d4-a716-446655440000`) or `null` Learn more about BYOT… */
		encrypted_key?: string;
	};
	'dispositionBackfills.cancel': {
		/** The agent's unique identifier. Must be a UUID; otherwise returns `400` with the message `agentId must be a valid UUID`. Returns `404 Agent not found` if the agent is not in your organization. */
		agent_id: string;
		/** The disposition's unique identifier. Must be a UUID; otherwise returns `400` with the message `dispositionId must be a valid UUID`. */
		disposition_id: string;
		/** The backfill's `id`. Must be a UUID; otherwise returns `400` with the message `jobId must be a valid UUID`. Returns `404 Backfill not found` if it does not belong to this disposition. */
		job_id: string;
	};
	'dispositionBackfills.create': {
		/** The agent's unique identifier. Must be a UUID; otherwise returns `400` with the message `agentId must be a valid UUID`. Returns `404 Agent not found` if the agent is not in your organization. */
		agent_id: string;
		/** The disposition's unique identifier. Must be a UUID; otherwise returns `400` with the message `dispositionId must be a valid UUID`. Returns `404 Disposition not found` if it does not belong to this agent. */
		disposition_id: string;
		/** The version to run. Defaults to the published version, and returns `409 CONFLICT` if the disposition has never been published. Older published versions work; a draft returns `400`. Returns `404 Disposition version not found` if it does not belong to this disposition. */
		versionId?: string;
		/** The date range to cover, as `{ "start", "end" }`. Both are ISO 8601 timestamps with a time zone, such as `2026-08-01T00:00:00Z`. `start` is included and `end` is not. The range can span at most 92 days and start at most 400 days ago. Completed calls of this agent with a non-zero duration are… */
		window?: Record<string, BlandaiJsonValue>;
		/** Fraction of the eligible calls in `window` to run, from `0.0001` to `1`, with at most five decimals. The same calls are picked each time. */
		sampling?: number;
		/** 1 to 500 unique call UUIDs. Every call must belong to this agent and be a completed production call with non-zero duration, otherwise `400` with the message `One or more selected calls are not eligible completed production calls for this agent`. Calls excluded for compliance reasons return `400`… */
		callIds?: Array<BlandaiJsonValue>;
	};
	'dispositionBackfills.get': {
		/** The agent's unique identifier. Must be a UUID; otherwise returns `400` with the message `agentId must be a valid UUID`. Returns `404 Agent not found` if the agent is not in your organization. */
		agent_id: string;
		/** The disposition's unique identifier. Must be a UUID; otherwise returns `400` with the message `dispositionId must be a valid UUID`. Returns `404 Disposition not found` if it does not belong to this agent. */
		disposition_id: string;
		/** The backfill's `id`. Must be a UUID; otherwise returns `400` with the message `jobId must be a valid UUID`. Returns `404 Backfill not found` if it does not belong to this disposition. */
		job_id: string;
	};
	'dispositionBackfills.getActive': {
		/** The agent's unique identifier. Must be a UUID; otherwise returns `400` with the message `agentId must be a valid UUID`. Returns `404 Agent not found` if the agent is not in your organization. */
		agent_id: string;
		/** The disposition's unique identifier. Must be a UUID; otherwise returns `400` with the message `dispositionId must be a valid UUID`. Returns `404 Disposition not found` if it does not belong to this agent. */
		disposition_id: string;
		/** The version to check. Defaults to the published version, so pass this to find a backfill of an older one. Must be a UUID; otherwise returns `400` with the message `versionId must be a valid UUID`. A draft returns `400` with the message `Only a published or archived version can have a backfill`.… */
		versionId?: string;
	};
	'dispositionExtractors.create': {
		/** The agent's unique identifier. A malformed id returns `400` with the message `agentId must be a valid UUID`. */
		agent_id: string;
		/** Stable machine key for the extractor. 1 to 64 characters matching `^[a-z][a-z0-9_]*$`. Must be unique within your organization; a duplicate returns `409 CONFLICT`. */
		key: string;
		/** Display name. 1 to 120 characters. */
		name: string;
		/** Optional description, up to 2000 characters. */
		description?: string | null;
		/** `true` limits the extractor to this agent. When `false` or omitted, the extractor is organization-wide and available to every agent's dispositions. Default: false. */
		scopedToAgent?: boolean;
		/** Optional system prompt in Markdown. Up to 8000 characters and 8000 UTF-8 bytes. */
		systemPromptMd?: string;
		/** The extraction prompt in Markdown. 1 to 8000 characters, up to 8000 UTF-8 bytes, and must contain non-whitespace text. `systemPromptMd` and `promptMd` together may not exceed 16000 UTF-8 bytes. */
		promptMd: string;
		/** The shape of the value the extractor produces. A schema node is an object with a `kind` plus kind-specific fields; `array` and `object` nodes nest further schema nodes. The whole schema may nest at most 8 levels deep, contain at most 200 nodes, and serialize to at most 64 KB. */
		outputSchema: {
			/** One of `boolean`, `string`, `number`, `enum`, `array`, `object`. */
			kind: string;
			/** Optional guidance for the model, up to 2000 characters. Allowed on every kind. */
			description?: string;
			/** `string` only. The single accepted value is `date-time`. */
			format?: string;
			/** `enum` only, required for that kind. 1 to 24 objects of the form `{ "key": "booked", "label": "Booked" }`. `key` is 1 to 64 characters and must be unique within the enum; `label` is 1 to 120 characters. */
			options?: Array<BlandaiJsonValue>;
			/** `array` only, required for that kind. A nested schema node describing each element. */
			items?: Record<string, BlandaiJsonValue>;
			/** `array` only. Minimum `0`, at most 1000, and not greater than `maxItems`. */
			minItems?: number;
			/** `array` only. Minimum `1`, at most 1000. */
			maxItems?: number;
			/** `object` only, required for that kind. Map of property names (up to 64 characters each, at most 64 properties) to nested schema nodes. `__proto__`, `constructor`, and `prototype` are not allowed as names. */
			properties?: Record<string, BlandaiJsonValue>;
			/** `object` only, required for that kind. Property names that must be present in the produced value. Each must be declared in `properties`, with no duplicates. Pass `[]` when nothing is required. */
			required?: Array<BlandaiJsonValue>;
		};
		/** How the extractor runs. Unknown fields are rejected. */
		inferenceConfig: {
			/** Evidence the extractor reads. 1 to 8 unique values from `transcript`, `audio_recording`, `call_metadata`, `pathway_logs`, `tool_logs`, `variables`, `agent_config`, `call_config`. */
			contextSources: Array<BlandaiJsonValue>;
			/** One of the `key` values returned by Get Model Profile Catalog. 1 to 120 characters. A key that is not in the catalog returns `400` with the message `Extractor model profile is not available`. Default: balanced. */
			modelProfileKey?: string;
			/** Sampling temperature between `0` and `2`. */
			temperature?: number | null;
			/** Output token cap between `1` and `64000`. */
			maxOutputTokens?: number | null;
			/** Reasoning effort: `low`, `medium`, or `high`. */
			thinking?: string | null;
		};
	};
	'dispositionExtractors.get': {
		/** The agent's unique identifier. A malformed id returns `400` with the message `agentId must be a valid UUID`. */
		agent_id: string;
		/** The extractor's unique identifier. Must be organization-wide or scoped to this agent; otherwise returns `404`. A malformed id returns `400` with the message `extractorId must be a valid UUID`. */
		extractor_id: string;
	};
	'dispositionExtractors.getVersion': {
		/** The agent's unique identifier. A malformed id returns `400` with the message `agentId must be a valid UUID`. */
		agent_id: string;
		/** The extractor's unique identifier. Must be organization-wide or scoped to this agent; otherwise returns `404` with the message `Disposition extractor not found`. A malformed id returns `400` with the message `extractorId must be a valid UUID`. */
		extractor_id: string;
		/** The version's unique identifier. Must belong to `extractor_id`; otherwise returns `404` with the message `Disposition extractor version not found`. A malformed id returns `400` with the message `versionId must be a valid UUID`. */
		version_id: string;
	};
	'dispositionExtractors.list': {
		/** The agent's unique identifier. A malformed id returns `400` with the message `agentId must be a valid UUID`. */
		agent_id: string;
	};
	'dispositionExtractors.publish': {
		/** The agent's unique identifier. A malformed id returns `400` with the message `agentId must be a valid UUID`. */
		agent_id: string;
		/** The extractor's unique identifier. Must be organization-wide or scoped to this agent; otherwise returns `404` with the message `Disposition extractor not found`. A malformed id returns `400` with the message `extractorId must be a valid UUID`. */
		extractor_id: string;
		/** The extractor's current `currentVersionId`, the draft being published. If another update or publish has moved it, the request returns `409 CONFLICT` with the message `Extractor draft changed; refresh and try again`. */
		expectedVersionId: string;
		/** The extractor's current `draftRevision`. Minimum `1`. A stale value returns the same `409 CONFLICT`. */
		expectedDraftRevision: number;
	};
	'dispositionExtractors.updateDraft': {
		/** The agent's unique identifier. A malformed id returns `400` with the message `agentId must be a valid UUID`. */
		agent_id: string;
		/** The extractor's unique identifier. Must be organization-wide or scoped to this agent; otherwise returns `404` with the message `Disposition extractor not found`. A malformed id returns `400` with the message `extractorId must be a valid UUID`. */
		extractor_id: string;
		/** The extractor's current `currentVersionId`. If another update or publish has moved it, the request returns `409 CONFLICT` with the message `Extractor draft changed; refresh and try again`. */
		expectedVersionId: string;
		/** The extractor's current `draftRevision`. Minimum `1`. A stale value returns the same `409 CONFLICT`. */
		expectedDraftRevision: number;
		/** New display name, 1 to 120 characters. Updates both the extractor record and the draft version. */
		name?: string;
		/** New description, up to 2000 characters. Send `null` to clear it. Updates both the extractor record and the draft version. */
		description?: string | null;
		/** New system prompt in Markdown. Up to 8000 characters and 8000 UTF-8 bytes. */
		systemPromptMd?: string;
		/** New extraction prompt in Markdown. 1 to 8000 characters, up to 8000 UTF-8 bytes, and must contain non-whitespace text. `systemPromptMd` and `promptMd` together may not exceed 16000 UTF-8 bytes. */
		promptMd?: string;
		/** Replaces the whole output schema. Same shape and limits as on [Create Disposition Extractor](https://docs.bland.ai/api-v2/post/agents-id-dispositions-extractors). */
		outputSchema?: Record<string, BlandaiJsonValue>;
		/** Replaces the whole inference configuration, so `contextSources` is required inside it. Same fields and limits as on [Create Disposition Extractor](https://docs.bland.ai/api-v2/post/agents-id-dispositions-extractors). `modelProfileKey` defaults to `balanced` when omitted. */
		inferenceConfig?: Record<string, BlandaiJsonValue>;
	};
	'dispositionRuns.align': {
		/** The agent's unique identifier. Must be a UUID; otherwise returns `400` with the message `agentId must be a valid UUID`. Returns `404 Agent not found` if the agent is not in your organization. */
		agent_id: string;
		/** The disposition's unique identifier. Must be a UUID; otherwise returns `400` with the message `dispositionId must be a valid UUID`. Returns `404 Disposition not found` if it does not belong to this agent. */
		disposition_id: string;
		/** The test run's unique identifier. Must be a UUID; otherwise returns `400` with the message `runId must be a valid UUID`. Returns `404 Test run not found` if it does not belong to this disposition. */
		run_id: string;
		/** Restrict alignment to these value ids: 1 to 50 UUIDs. Every id must exist in the run's definition snapshot, otherwise `404` with the message `Disposition value not found in this run`. Values in the list that have no corrections are silently ignored. */
		valueIds?: Array<BlandaiJsonValue>;
		/** Free-text guidance added to every value's proposal request, up to 2000 characters after trimming. Use it to steer tone or emphasis (for example, "keep prompts under 80 words"). */
		instructions?: string;
	};
	'dispositionRuns.correctValue': {
		/** The agent's unique identifier. Must be a UUID; otherwise returns `400` with the message `agentId must be a valid UUID`. Returns `404 Agent not found` if the agent is not in your organization. */
		agent_id: string;
		/** The disposition's unique identifier. Must be a UUID; otherwise returns `400` with the message `dispositionId must be a valid UUID`. Returns `404 Disposition not found` if it does not belong to this agent. */
		disposition_id: string;
		/** The test run's unique identifier. Must be a UUID; otherwise returns `400` with the message `runId must be a valid UUID`. Returns `404 Test run not found` if it does not belong to this disposition, and `409 CONFLICT` with the message `Corrections require a terminal test run` if the run is still… */
		run_id: string;
		/** The call whose result you are correcting. Must be a UUID; otherwise returns `400` with the message `callId must be a valid UUID`. Returns `404` with the message `Test run case not found` if the call is not part of this run. */
		call_id: string;
		/** The definition value you are correcting. Must be a UUID; otherwise returns `400` with the message `valueId must be a valid UUID`. Returns `404` with the message `Disposition value not found in this run` if the run's definition snapshot has no such value, or `Run result not found for this value`… */
		value_id: string;
		/** `produced` when you are supplying the right value, or `no_value` when the call genuinely offers no answer for this value. */
		state: string;
		/** Required when `state` is `produced`; must be omitted when `state` is `no_value`. Must match the value's frozen `schema` exactly (a boolean for `boolean`, one of the option keys for `enum`, and so on), otherwise `400` with a message such as `Corrected value does not match the frozen boolean… */
		value?: BlandaiJsonValue;
		/** Why the engine's result was wrong, 40 to 4000 characters after trimming. Stored verbatim and used as training context by Align Disposition Test Run. */
		explanation: string;
	};
	'dispositionRuns.create': {
		/** The agent's unique identifier. Must be a UUID; otherwise returns `400` with the message `agentId must be a valid UUID`. Returns `404 Agent not found` if the agent is not in your organization. */
		agent_id: string;
		/** The disposition's unique identifier. Must be a UUID; otherwise returns `400` with the message `dispositionId must be a valid UUID`. Returns `404 Disposition not found` if it does not belong to this agent. */
		disposition_id: string;
		/** Required for a current-definition run. `draft` runs the live draft, which is first validated as strictly as publish (every value must pin a runnable judge or extractor version, though an editable pin is allowed); failures return `400` with the message `Definition failed validation`. `published`… */
		target?: string;
		/** `realtime` or `queued`. Defaults from the definition's `timing`: `immediate` gives `realtime`, `within_24h` gives `queued`. */
		executionSla?: string;
		/** Required for a current-definition run. Which completed, non-simulated production calls of this agent to run against. Two shapes: Recent sample: `{ "environment": "production", "requestedSize": 25 }`, optionally with `"mode": "recent"`. `requestedSize` is an integer from 1 to 250; the newest… */
		population?: Record<string, BlandaiJsonValue>;
		/** Alternative body: `{ "replayRunId": "..." }` with no other fields. Re-executes the frozen call cohort and definition snapshot of a finished run (`complete`, `partial`, `failed`, or `cancelled`) on this disposition, with `configurationSource: "frozen_run"`. Returns `404` with the message `Replay… */
		replayRunId?: string;
	};
	'dispositionRuns.exportCsv': {
		/** The agent's unique identifier. Must be a UUID; otherwise returns `400` with the message `agentId must be a valid UUID`. Returns `404 Agent not found` if the agent is not in your organization. */
		agent_id: string;
		/** The disposition's unique identifier. Must be a UUID; otherwise returns `400` with the message `dispositionId must be a valid UUID`. Returns `404 Disposition not found` if it does not belong to this agent. */
		disposition_id: string;
		/** The test run's unique identifier. Must be a UUID; otherwise returns `400` with the message `runId must be a valid UUID`. Returns `404 Test run not found` if it does not belong to this disposition. */
		run_id: string;
	};
	'dispositionRuns.get': {
		/** The agent's unique identifier. Must be a UUID; otherwise returns `400` with the message `agentId must be a valid UUID`. Returns `404 Agent not found` if the agent is not in your organization. */
		agent_id: string;
		/** The disposition's unique identifier. Must be a UUID; otherwise returns `400` with the message `dispositionId must be a valid UUID`. Returns `404 Disposition not found` if it does not belong to this agent. */
		disposition_id: string;
		/** The test run's unique identifier. Must be a UUID; otherwise returns `400` with the message `runId must be a valid UUID`. Returns `404 Test run not found` if it does not belong to this disposition. */
		run_id: string;
	};
	'dispositionRuns.list': {
		/** The agent's unique identifier. Must be a UUID; otherwise returns `400` with the message `agentId must be a valid UUID`. Returns `404 Agent not found` if the agent is not in your organization. */
		agent_id: string;
		/** The disposition's unique identifier. Must be a UUID; otherwise returns `400` with the message `dispositionId must be a valid UUID`. Returns `404 Disposition not found` if it does not belong to this agent. */
		disposition_id: string;
		/** Maximum number of runs to return. Minimum `1`, maximum `100`. Values outside that range are clamped; a non-numeric value falls back to `25`. There is no cursor: the newest `limit` runs are returned. */
		limit?: number;
	};
	'dispositionRuns.listCorrections': {
		/** The agent's unique identifier. Must be a UUID; otherwise returns `400` with the message `agentId must be a valid UUID`. Returns `404 Agent not found` if the agent is not in your organization. */
		agent_id: string;
		/** The disposition's unique identifier. Must be a UUID; otherwise returns `400` with the message `dispositionId must be a valid UUID`. Returns `404 Disposition not found` if it does not belong to this agent. */
		disposition_id: string;
		/** The test run's unique identifier. Must be a UUID; otherwise returns `400` with the message `runId must be a valid UUID`. Returns `404 Test run not found` if it does not belong to this disposition. */
		run_id: string;
		/** The call. Must be a UUID; otherwise returns `400` with the message `callId must be a valid UUID`. Returns `404` with the message `Test run case not found` if the call is not part of this run. */
		call_id: string;
		/** The definition value. Must be a UUID; otherwise returns `400` with the message `valueId must be a valid UUID`. Returns `404` with the message `Disposition value not found in this run` if the run's definition snapshot has no such value. */
		value_id: string;
	};
	'dispositionRuns.listRows': {
		/** The agent's unique identifier. Must be a UUID; otherwise returns `400` with the message `agentId must be a valid UUID`. Returns `404 Agent not found` if the agent is not in your organization. */
		agent_id: string;
		/** The disposition's unique identifier. Must be a UUID; otherwise returns `400` with the message `dispositionId must be a valid UUID`. Returns `404 Disposition not found` if it does not belong to this agent. */
		disposition_id: string;
		/** The test run's unique identifier. Must be a UUID; otherwise returns `400` with the message `runId must be a valid UUID`. Returns `404 Test run not found` if it does not belong to this disposition. */
		run_id: string;
		/** Rows per page. Minimum `1`, maximum `250`. Values outside that range are clamped; a non-numeric value falls back to `50`. */
		limit?: number;
		/** Number of rows to skip. Negative or non-numeric values are treated as `0`. */
		offset?: number;
	};
	'dispositions.create': {
		/** The agent's unique identifier. Must be a UUID; otherwise returns `400` with the message `agentId must be a valid UUID`. Returns `404 Agent not found` if the agent is not in your organization. */
		agent_id: string;
		/** Stable slug for the disposition, 1 to 64 characters matching `^[a-z][a-z0-9_]*$`. Unique per agent; returns `409 CONFLICT` if another live disposition on this agent already uses it. Cannot be changed after creation. */
		key: string;
		/** The full disposition definition. Schema violations return `400 BAD_REQUEST` with message `Invalid request body` and an `ext` string listing each failing path. Rule violations (a judge pin that does not exist, a duplicate value key, a transformation that references an unknown value id) return… */
		definition: {
			/** Display name, 1 to 120 characters. */
			name: string;
			/** Free-text description, up to 2000 characters. May be empty. */
			description: string;
			/** `immediate` runs within 30 minutes of call completion. `within_24h` queues the run with a 24-hour deadline. */
			timing: string;
			/** Up to 50 value objects. Each value produces one field of the result. Value `id`s and `key`s must be unique within the definition. A definition with no values can be saved but not published or tested. */
			values: Array<{
				/** A UUID you generate. It is the value's permanent identity: results, corrections, and the transformation all refer to it. Keep it stable across draft edits. */
				id: string;
				/** Payload field name, 1 to 64 characters matching `^[a-z][a-z0-9_]*$`. May change between drafts. */
				key: string;
				/** Human-readable label, 1 to 120 characters. */
				label: string;
				/** The value's output shape. `kind` is one of `boolean`, `string`, `number`, `enum`, `array`, or `object`; every kind accepts an optional `description` up to 2000 characters. `string` accepts `format: "date-time"`. */
				schema: Record<string, BlandaiJsonValue>;
				/** How the value is produced. `kind` selects one of four shapes; the fields for each kind are listed below. A `judge` value's schema must be `boolean` or an `enum` whose keys exactly match the judge's level keys (a pass/fail judge maps to… */
				source: {
					/** One of `variable_extraction`, `structured_extraction`, `judge`, or `custom_code`. */
					kind: string;
					/** `variable_extraction` only, required. Key of an existing variable on the agent, 1 to 128 characters matching `^[A-Za-z_][A-Za-z0-9_.-]{0,127}$`. The variable's extraction is re-run against the corrected post-call transcript. */
					variableKey?: string;
					/** For `variable_extraction`, optional `{ "reasoningEffort" }` defaulting to `auto`. For `structured_extraction` and `judge`, required `{ "reasoningEffort", "inputSourceIds" }`. `reasoningEffort` is `auto`, `low`, `medium`, or `high`. */
					execution?: Record<string, BlandaiJsonValue>;
					/** `structured_extraction` only, required. UUID of an extractor from List Extractors that is org-wide or scoped to this agent. */
					extractorId?: string;
					/** `structured_extraction` only. UUID of a version of that extractor. Optional while drafting; required to publish or run a test, and publish requires a published (archived) version. */
					extractorVersionId?: string;
					/** `structured_extraction` only. Written by the server at publish time with a copy of the pinned extractor's prompt, output schema, and inference configuration. Omit it. */
					frozen?: Record<string, BlandaiJsonValue>;
					/** `judge` only, required. UUID of a judge from Get Judge Catalog that is org-wide or scoped to this agent. */
					judgeId?: string;
					/** `judge` only, required. UUID of a version of that judge. Publish and test runs require a published (archived) version; a draft may temporarily reference an editable one. */
					judgeVersionId?: string;
					/** `custom_code` only, required. UUID of a code snippet owned by your organization. The snippet must be JavaScript. */
					snippetId?: string;
					/** `custom_code` only, required. Snippet version number, at least `1`. */
					snippetVersion?: number;
					/** `custom_code` only, required. 1 to 60. */
					timeoutSeconds?: number;
					/** `custom_code` only, required (may be `{}`). Up to 20 entries keyed by an alias matching `^[A-Za-z_][A-Za-z0-9_]{0,63}$`, each `{ "resourceId": "uuid", "integration": "optional string" }`. Resources must belong to your organization. */
					connections?: Record<string, BlandaiJsonValue>;
					/** `custom_code` only, required (may be `{}`). Up to 20 entries keyed by an alias with the same pattern, each `{ "secretId": "uuid" }`. */
					secrets?: Record<string, BlandaiJsonValue>;
					/** `custom_code` only, required (may be `[]`). Up to 20 unique value ids whose results are passed to the code. Only `variable_extraction`, `structured_extraction`, and `judge` values may be referenced; a code value cannot depend on itself or… */
					dependencyValueIds?: Array<BlandaiJsonValue>;
				};
			}>;
			/** `{ "version": 1, "root": node }`. A node is one of `{ "kind": "value", "valueId" }`, `{ "kind": "literal", "value" }`, `{ "kind": "object", "fields": { name: node } }` with names up to 64 characters, or `{ "kind": "array", "items": [node]… */
			transformation: Record<string, BlandaiJsonValue>;
			/** `{ "mode": "hold" }` or `{ "mode": "emit_followup" }`. `hold` delays the call's post-call webhook until this disposition's results are ready and is only valid with `timing: "immediate"`. */
			postCallWebhook: Record<string, BlandaiJsonValue>;
		};
		values?: Array<{
			/** A UUID you generate. It is the value's permanent identity: results, corrections, and the transformation all refer to it. Keep it stable across draft edits. */
			id: string;
			/** Payload field name, 1 to 64 characters matching `^[a-z][a-z0-9_]*$`. May change between drafts. */
			key: string;
			/** Human-readable label, 1 to 120 characters. */
			label: string;
			/** The value's output shape. `kind` is one of `boolean`, `string`, `number`, `enum`, `array`, or `object`; every kind accepts an optional `description` up to 2000 characters. `string` accepts `format: "date-time"`. `enum` requires `options`: 1 to 24 entries of `{ "key", "label" }` with `key` 1 to… */
			schema: Record<string, BlandaiJsonValue>;
			/** How the value is produced. `kind` selects one of five shapes; the fields for each kind are listed below. A `judge` value's schema must be `boolean` or an `enum` whose keys exactly match the judge's level keys (a pass/fail judge maps to `boolean` or a two-option `pass` and `fail` enum). A… */
			source: {
				/** One of `variable_extraction`, `structured_extraction`, `judge`, `custom_code`, or `custom_logic`. `custom_logic` is switched on per organization; without it, a definition that uses it returns `403` with the message `Custom logic is not available for this organization yet`. See [Custom… */
				kind: string;
				/** `variable_extraction` only, required. Key of an existing variable on the agent, 1 to 128 characters matching `^[A-Za-z_][A-Za-z0-9_.-]{0,127}$`. The variable's extraction is re-run against the corrected post-call transcript. The variable must exist in the agent's current configuration. */
				variableKey?: string;
				/** For `variable_extraction`, optional `{ "reasoningEffort" }` defaulting to `auto`. For `structured_extraction` and `judge`, required `{ "reasoningEffort", "inputSourceIds" }`. `reasoningEffort` is `auto`, `low`, `medium`, or `high`. `inputSourceIds` is 1 to 8 of `transcript`, `audio_recording`,… */
				execution?: Record<string, BlandaiJsonValue>;
				/** `structured_extraction` only, required. UUID of an extractor from [List Extractors](https://docs.bland.ai/api-v2/get/agents-id-dispositions-extractors) that is org-wide or scoped to this agent. */
				extractorId?: string;
				/** `structured_extraction` only. UUID of a version of that extractor. Optional while drafting; required to publish or run a test, and publish requires a published (archived) version. */
				extractorVersionId?: string;
				/** `structured_extraction` only. Written by the server at publish time with a copy of the pinned extractor's prompt, output schema, and inference configuration. Omit it. */
				frozen?: Record<string, BlandaiJsonValue>;
				/** `judge` only, required. UUID of a judge from [Get Judge Catalog](https://docs.bland.ai/api-v2/get/agents-id-dispositions-judge-catalog) that is org-wide or scoped to this agent. */
				judgeId?: string;
				/** `judge` only, required. UUID of a version of that judge. Publish and test runs require a published (archived) version; a draft may temporarily reference an editable one. */
				judgeVersionId?: string;
				/** `custom_code` only, required. UUID of a code snippet owned by your organization. The snippet must be JavaScript. */
				snippetId?: string;
				/** `custom_code` only, required. Snippet version number, at least `1`. */
				snippetVersion?: number;
				/** `custom_code` only, required. 1 to 60. */
				timeoutSeconds?: number;
				/** `custom_code` only, required (may be `{}`). Up to 20 entries keyed by an alias matching `^[A-Za-z_][A-Za-z0-9_]{0,63}$`, each `{ "resourceId": "uuid", "integration": "optional string" }`. Resources must belong to your organization. */
				connections?: Record<string, BlandaiJsonValue>;
				/** `custom_code` only, required (may be `{}`). Up to 20 entries keyed by an alias with the same pattern, each `{ "secretId": "uuid" }`. */
				secrets?: Record<string, BlandaiJsonValue>;
				/** `custom_code` only, required (may be `[]`). Up to 20 unique value ids whose results are passed to the code. Only `variable_extraction`, `structured_extraction`, and `judge` values may be referenced; a code value cannot depend on itself or on another code value. */
				dependencyValueIds?: Array<BlandaiJsonValue>;
				/** `custom_logic` only, required. Up to 23 rules, checked in order after every other value in the disposition. The first rule that matches gives the call its result; when none matches, the result is Unclassified. Each rule is `{ "id", "key", "name", "description", "classification", "match",… */
				rules?: Array<BlandaiJsonValue>;
			};
		}>;
	};
	'dispositions.delete': {
		/** The agent's unique identifier. Must be a UUID. */
		agent_id: string;
		/** The disposition's unique identifier. Must be a UUID, and must belong to this agent. Returns `404 NOT_FOUND` otherwise. */
		disposition_id: string;
	};
	'dispositions.disable': {
		/** The agent's unique identifier. Must be a UUID; otherwise returns `400` with the message `agentId must be a valid UUID`. Returns `404 Agent not found` if the agent is not in your organization. */
		agent_id: string;
		/** The disposition's unique identifier. Must be a UUID; otherwise returns `400` with the message `dispositionId must be a valid UUID`. Returns `404 Disposition not found` if it does not belong to this agent. */
		disposition_id: string;
	};
	'dispositions.estimate': {
		/** The agent's unique identifier. Must be a UUID; otherwise returns `400` with the message `agentId must be a valid UUID`. Returns `404 Agent not found` if the agent is not in your organization. */
		agent_id: string;
		/** The disposition's unique identifier. Must be a UUID; otherwise returns `400` with the message `dispositionId must be a valid UUID`. Returns `404 Disposition not found` if it does not belong to this agent. */
		disposition_id: string;
		/** The backfill to price. Takes the same fields as the body of [Create Disposition Backfill](https://docs.bland.ai/api-v2/post/agents-id-dispositions-disposition-id-backfills), with the same limits and errors. It prices the version the backfill would run, not the draft. Returns `403 FORBIDDEN` if… */
		backfill?: Record<string, BlandaiJsonValue>;
	};
	'dispositions.get': {
		/** The agent's unique identifier. Must be a UUID; otherwise returns `400` with the message `agentId must be a valid UUID`. Returns `404 Agent not found` if the agent is not in your organization. */
		agent_id: string;
		/** The disposition's unique identifier. Must be a UUID; otherwise returns `400` with the message `dispositionId must be a valid UUID`. Returns `404 Disposition not found` if it does not belong to this agent. */
		disposition_id: string;
	};
	'dispositions.getDraft': {
		/** The agent's unique identifier. Must be a UUID; otherwise returns `400` with the message `agentId must be a valid UUID`. Returns `404 Agent not found` if the agent is not in your organization. */
		agent_id: string;
		/** The disposition's unique identifier. Must be a UUID; otherwise returns `400` with the message `dispositionId must be a valid UUID`. Returns `404 Disposition not found` if it does not belong to this agent. */
		disposition_id: string;
	};
	'dispositions.getExtractorCatalog': {
		/** The agent's unique identifier. A malformed id returns `400` with the message `agentId must be a valid UUID`. */
		agent_id: string;
	};
	'dispositions.getJudgeCatalog': {
		/** The agent's unique identifier. A malformed id returns `400` with the message `agentId must be a valid UUID`. */
		agent_id: string;
	};
	'dispositions.getJudgeVersion': {
		/** The agent's unique identifier. A malformed id returns `400` with the message `agentId must be a valid UUID`. */
		agent_id: string;
		/** The judge's unique identifier. Must be organization-wide or scoped to this agent; otherwise returns `404` with the message `Judge not found`. A malformed id returns `400` with the message `judgeId must be a valid UUID`. */
		judge_id: string;
		/** The version's unique identifier. Must belong to `judge_id`; otherwise returns `404` with the message `Judge version not found`. A malformed id returns `400` with the message `versionId must be a valid UUID`. */
		version_id: string;
	};
	'dispositions.getModelProfileCatalog': {
		/** The agent's unique identifier. A malformed id returns `400` with the message `agentId must be a valid UUID`. */
		agent_id: string;
	};
	'dispositions.getVariableCatalog': {
		/** The agent's unique identifier. A malformed id returns `400` with the message `agentId must be a valid UUID`. */
		agent_id: string;
	};
	'dispositions.getVersion': {
		/** The agent's unique identifier. Must be a UUID; otherwise returns `400` with the message `agentId must be a valid UUID`. Returns `404 Agent not found` if the agent is not in your organization. */
		agent_id: string;
		/** The disposition's unique identifier. Must be a UUID; otherwise returns `400` with the message `dispositionId must be a valid UUID`. Returns `404 Disposition not found` if it does not belong to this agent. */
		disposition_id: string;
		/** The version's unique identifier. Must be a UUID; otherwise returns `400` with the message `versionId must be a valid UUID`. Returns `404 Disposition version not found` if it does not belong to this disposition. */
		version_id: string;
	};
	'dispositions.list': {
		/** The agent's unique identifier. Must be a UUID; otherwise returns `400` with the message `agentId must be a valid UUID`. Returns `404 Agent not found` if the agent is not in your organization. */
		agent_id: string;
	};
	'dispositions.listCallRuns': {
		/** The agent's unique identifier. Must be a UUID; otherwise returns `400` with the message `agentId must be a valid UUID`. Returns `404 Agent not found` if the agent is not in your organization. */
		agent_id: string;
		/** Comma-separated call IDs, up to 100. Duplicates are ignored. Returns `400` with `callIds is required` when empty, `callIds accepts at most 100 ids` when over the limit, or `callIds must be valid UUIDs` when any ID is not a UUID. Calls that belong to another agent, or that have no disposition… */
		callIds: string;
	};
	'dispositions.listVersions': {
		/** The agent's unique identifier. Must be a UUID; otherwise returns `400` with the message `agentId must be a valid UUID`. Returns `404 Agent not found` if the agent is not in your organization. */
		agent_id: string;
		/** The disposition's unique identifier. Must be a UUID; otherwise returns `400` with the message `dispositionId must be a valid UUID`. Returns `404 Disposition not found` if it does not belong to this agent. */
		disposition_id: string;
		/** Cursor for the next page: return only versions with `versionNumber` strictly less than this value. Use the `nextCursor` from the previous response. Must be a positive integer; otherwise returns `400` with the message `beforeVersion must be a positive safe integer`. */
		beforeVersion?: number;
	};
	'dispositions.publish': {
		/** The agent's unique identifier. Must be a UUID; otherwise returns `400` with the message `agentId must be a valid UUID`. Returns `404 Agent not found` if the agent is not in your organization. */
		agent_id: string;
		/** The disposition's unique identifier. Must be a UUID; otherwise returns `400` with the message `dispositionId must be a valid UUID`. Returns `404 Disposition not found` if it does not belong to this agent. */
		disposition_id: string;
		/** The draft revision you estimated, at least `1`. Returns `409 CONFLICT` if the live revision differs. On success the draft revision becomes `expectedDraftRevision + 1` and the draft is kept in sync with the published snapshot, so `hasUnpublishedChanges` reads `false`. */
		expectedDraftRevision: number;
		/** The `id` returned by Estimate Disposition Cost for this exact draft revision. Publish recomputes the estimate against fresh dependency reads and returns `409 CONFLICT` if the id no longer matches. */
		estimateId: string;
		/** Must be exactly `true` when the estimate's `totalUsdPerCall.expected` is greater than `0.0000`; omitting it in that case returns `400 BAD_REQUEST` with the message `Acknowledge the estimated recurring cost before publishing`. Any value other than `true` is rejected as an invalid body. Optional… */
		acknowledgeEstimate?: boolean;
	};
	'dispositions.updateDraft': {
		/** The agent's unique identifier. Must be a UUID; otherwise returns `400` with the message `agentId must be a valid UUID`. Returns `404 Agent not found` if the agent is not in your organization. */
		agent_id: string;
		/** The disposition's unique identifier. Must be a UUID; otherwise returns `400` with the message `dispositionId must be a valid UUID`. Returns `404 Disposition not found` if it does not belong to this agent. */
		disposition_id: string;
		/** The draft revision you last read, at least `1`. If the live revision differs, nothing is written and the call returns `409 CONFLICT`. On success the revision becomes `expectedDraftRevision + 1`. */
		expectedDraftRevision: number;
		/** The complete replacement definition. Schema violations return `400 BAD_REQUEST` with message `Invalid request body` and an `ext` string listing each failing path. Rule violations return `400 BAD_REQUEST` with message `Definition failed validation` and an `ext` string carrying `problems`, each… */
		definition: {
			/** Display name, 1 to 120 characters. */
			name: string;
			/** Free-text description, up to 2000 characters. May be empty. */
			description: string;
			/** `immediate` runs within 30 minutes of call completion. `within_24h` queues the run with a 24-hour deadline. */
			timing: string;
			/** Up to 50 value objects. Each value produces one field of the result. Value `id`s and `key`s must be unique within the definition. A definition with no values can be saved but not published or tested. */
			values: Array<{
				/** A UUID you generate. It is the value's permanent identity: results, corrections, and the transformation all refer to it. Keep existing ids stable when editing so history stays attached. */
				id: string;
				/** Payload field name, 1 to 64 characters matching `^[a-z][a-z0-9_]*$`. May change between drafts. */
				key: string;
				/** Human-readable label, 1 to 120 characters. */
				label: string;
				/** The value's output shape. `kind` is one of `boolean`, `string`, `number`, `enum`, `array`, or `object`; every kind accepts an optional `description` up to 2000 characters. `string` accepts `format: "date-time"`. */
				schema: Record<string, BlandaiJsonValue>;
				/** How the value is produced. `kind` selects one of four shapes; the fields for each kind are listed below. A `judge` value's schema must be `boolean` or an `enum` whose keys exactly match the judge's level keys (a pass/fail judge maps to… */
				source: {
					/** One of `variable_extraction`, `structured_extraction`, `judge`, or `custom_code`. */
					kind: string;
					/** `variable_extraction` only, required. Key of an existing variable on the agent, 1 to 128 characters matching `^[A-Za-z_][A-Za-z0-9_.-]{0,127}$`. The variable must exist in the agent's current configuration. */
					variableKey?: string;
					/** For `variable_extraction`, optional `{ "reasoningEffort" }` defaulting to `auto`. For `structured_extraction` and `judge`, required `{ "reasoningEffort", "inputSourceIds" }`. `reasoningEffort` is `auto`, `low`, `medium`, or `high`. */
					execution?: Record<string, BlandaiJsonValue>;
					/** `structured_extraction` only, required. UUID of an extractor from List Extractors that is org-wide or scoped to this agent. */
					extractorId?: string;
					/** `structured_extraction` only. UUID of a version of that extractor. Optional while drafting; required to publish or run a test, and publish requires a published (archived) version. */
					extractorVersionId?: string;
					/** `structured_extraction` only. Written by the server at publish time with a copy of the pinned extractor's prompt, output schema, and inference configuration. */
					frozen?: Record<string, BlandaiJsonValue>;
					/** `judge` only, required. UUID of a judge from Get Judge Catalog that is org-wide or scoped to this agent. */
					judgeId?: string;
					/** `judge` only, required. UUID of a version of that judge. Publish and test runs require a published (archived) version; a draft may temporarily reference an editable one. */
					judgeVersionId?: string;
					/** `custom_code` only, required. UUID of a code snippet owned by your organization. The snippet must be JavaScript. */
					snippetId?: string;
					/** `custom_code` only, required. Snippet version number, at least `1`. */
					snippetVersion?: number;
					/** `custom_code` only, required. 1 to 60. */
					timeoutSeconds?: number;
					/** `custom_code` only, required (may be `{}`). Up to 20 entries keyed by an alias matching `^[A-Za-z_][A-Za-z0-9_]{0,63}$`, each `{ "resourceId": "uuid", "integration": "optional string" }`. Resources must belong to your organization. */
					connections?: Record<string, BlandaiJsonValue>;
					/** `custom_code` only, required (may be `{}`). Up to 20 entries keyed by an alias with the same pattern, each `{ "secretId": "uuid" }`. */
					secrets?: Record<string, BlandaiJsonValue>;
					/** `custom_code` only, required (may be `[]`). Up to 20 unique value ids whose results are passed to the code. Only `variable_extraction`, `structured_extraction`, and `judge` values may be referenced; a code value cannot depend on itself or… */
					dependencyValueIds?: Array<BlandaiJsonValue>;
				};
			}>;
			/** `{ "version": 1, "root": node }`. A node is one of `{ "kind": "value", "valueId" }`, `{ "kind": "literal", "value" }`, `{ "kind": "object", "fields": { name: node } }` with names up to 64 characters, or `{ "kind": "array", "items": [node]… */
			transformation: Record<string, BlandaiJsonValue>;
			/** `{ "mode": "hold" }` or `{ "mode": "emit_followup" }`. `hold` is only valid with `timing: "immediate"`. */
			postCallWebhook: Record<string, BlandaiJsonValue>;
		};
		values?: Array<{
			/** A UUID you generate. It is the value's permanent identity: results, corrections, and the transformation all refer to it. Keep existing ids stable when editing so history stays attached. */
			id: string;
			/** Payload field name, 1 to 64 characters matching `^[a-z][a-z0-9_]*$`. May change between drafts. */
			key: string;
			/** Human-readable label, 1 to 120 characters. */
			label: string;
			/** The value's output shape. `kind` is one of `boolean`, `string`, `number`, `enum`, `array`, or `object`; every kind accepts an optional `description` up to 2000 characters. `string` accepts `format: "date-time"`. `enum` requires `options`: 1 to 24 entries of `{ "key", "label" }` with `key` 1 to… */
			schema: Record<string, BlandaiJsonValue>;
			/** How the value is produced. `kind` selects one of five shapes; the fields for each kind are listed below. A `judge` value's schema must be `boolean` or an `enum` whose keys exactly match the judge's level keys (a pass/fail judge maps to `boolean` or a two-option `pass` and `fail` enum). A… */
			source: {
				/** One of `variable_extraction`, `structured_extraction`, `judge`, `custom_code`, or `custom_logic`. `custom_logic` is switched on per organization; without it, a definition that uses it returns `403` with the message `Custom logic is not available for this organization yet`. See [Custom… */
				kind: string;
				/** `variable_extraction` only, required. Key of an existing variable on the agent, 1 to 128 characters matching `^[A-Za-z_][A-Za-z0-9_.-]{0,127}$`. The variable must exist in the agent's current configuration. */
				variableKey?: string;
				/** For `variable_extraction`, optional `{ "reasoningEffort" }` defaulting to `auto`. For `structured_extraction` and `judge`, required `{ "reasoningEffort", "inputSourceIds" }`. `reasoningEffort` is `auto`, `low`, `medium`, or `high`. `inputSourceIds` is 1 to 8 of `transcript`, `audio_recording`,… */
				execution?: Record<string, BlandaiJsonValue>;
				/** `structured_extraction` only, required. UUID of an extractor from [List Extractors](https://docs.bland.ai/api-v2/get/agents-id-dispositions-extractors) that is org-wide or scoped to this agent. */
				extractorId?: string;
				/** `structured_extraction` only. UUID of a version of that extractor. Optional while drafting; required to publish or run a test, and publish requires a published (archived) version. */
				extractorVersionId?: string;
				/** `structured_extraction` only. Written by the server at publish time with a copy of the pinned extractor's prompt, output schema, and inference configuration. You may echo back the copy you read from the draft or omit it; publish rewrites it either way. */
				frozen?: Record<string, BlandaiJsonValue>;
				/** `judge` only, required. UUID of a judge from [Get Judge Catalog](https://docs.bland.ai/api-v2/get/agents-id-dispositions-judge-catalog) that is org-wide or scoped to this agent. */
				judgeId?: string;
				/** `judge` only, required. UUID of a version of that judge. Publish and test runs require a published (archived) version; a draft may temporarily reference an editable one. */
				judgeVersionId?: string;
				/** `custom_code` only, required. UUID of a code snippet owned by your organization. The snippet must be JavaScript. */
				snippetId?: string;
				/** `custom_code` only, required. Snippet version number, at least `1`. */
				snippetVersion?: number;
				/** `custom_code` only, required. 1 to 60. */
				timeoutSeconds?: number;
				/** `custom_code` only, required (may be `{}`). Up to 20 entries keyed by an alias matching `^[A-Za-z_][A-Za-z0-9_]{0,63}$`, each `{ "resourceId": "uuid", "integration": "optional string" }`. Resources must belong to your organization. */
				connections?: Record<string, BlandaiJsonValue>;
				/** `custom_code` only, required (may be `{}`). Up to 20 entries keyed by an alias with the same pattern, each `{ "secretId": "uuid" }`. */
				secrets?: Record<string, BlandaiJsonValue>;
				/** `custom_code` only, required (may be `[]`). Up to 20 unique value ids whose results are passed to the code. Only `variable_extraction`, `structured_extraction`, and `judge` values may be referenced; a code value cannot depend on itself or on another code value. */
				dependencyValueIds?: Array<BlandaiJsonValue>;
				/** `custom_logic` only, required. Up to 23 rules, checked in order after every other value in the disposition. The first rule that matches gives the call its result; when none matches, the result is Unclassified. Each rule is `{ "id", "key", "name", "description", "classification", "match",… */
				rules?: Array<BlandaiJsonValue>;
			};
		}>;
	};
	'evalAgentTemplates.get': {
		/** The template's key, for example `hallucination_detection`. */
		template_key: string;
	};
	'evalAgentTemplates.list': Record<string, never>;
	'evalAgents.create': {
		/** Display name for the eval agent. Between 1 and 200 characters. */
		name?: string;
		/** Optional description of what the eval agent grades. */
		description?: string | null;
		/** Key of a shipped template to seed the agent from. */
		template_key?: string | null;
		/** ID of a saved user template to seed the agent from. */
		user_template_id?: string | null;
		/** The modality for the eval agent. One of `text` or `audio`. */
		modality?: string;
	};
	'evalAgents.createVersion': {
		/** The unique identifier of the eval agent. */
		eval_agent_id: string;
		/** Display name for the new version. Between 1 and 200 characters. */
		name?: string;
		/** Optional description for the new version. */
		description?: string | null;
		/** ID of the version to fork from. Defaults to the current draft if not provided. */
		from_version_id?: string;
	};
	'evalAgents.delete': {
		/** The unique identifier of the eval agent to delete. */
		eval_agent_id: string;
	};
	'evalAgents.get': {
		/** The unique identifier of the eval agent. */
		eval_agent_id: string;
	};
	'evalAgents.getVersion': {
		/** The unique identifier of the eval agent. */
		eval_agent_id: string;
		/** The unique identifier of the version to fetch. */
		version_id: string;
	};
	'evalAgents.list': {
		/** Number of results to return. Between 1 and 100. */
		limit?: number;
		/** Cursor: return results after this object ID. */
		starting_after?: string;
		/** Cursor: return results before this object ID. Cannot be combined with `starting_after`. */
		ending_before?: string;
	};
	'evalAgents.listVersions': {
		/** The unique identifier of the eval agent. */
		eval_agent_id: string;
		/** Number of results to return. Between 1 and 100. */
		limit?: number;
		/** Cursor: return results after this object ID. */
		starting_after?: string;
		/** Cursor: return results before this object ID. Cannot be combined with `starting_after`. */
		ending_before?: string;
	};
	'evalAgents.publish': {
		/** The unique identifier of the eval agent to publish. */
		eval_agent_id: string;
	};
	'evalAgents.update': {
		/** The unique identifier of the eval agent to update. */
		eval_agent_id: string;
		/** New display name for the eval agent. Between 1 and 200 characters. */
		name?: string;
		/** Updated description, or `null` to clear it. */
		description?: string | null;
		/** Repoint the published version to this version ID. Pass `null` to unpublish the agent. */
		active_version_id?: string | null;
		/** Key-value metadata to associate with the eval agent. Values must be strings. Replaces the existing metadata object. */
		metadata?: Record<string, BlandaiJsonValue>;
	};
	'evalAgents.updateVersion': {
		/** The unique identifier of the eval agent. */
		eval_agent_id: string;
		/** The unique identifier of the version to update. Must be in the `editable` state. */
		version_id: string;
		/** Updated display name for this version. Between 1 and 200 characters. */
		name?: string;
		/** Updated description, or `null` to clear it. */
		description?: string | null;
		/** The modality for this version. One of `text` or `audio`. */
		modality?: string;
		/** Updated system prompt for the judge LLM, in Markdown. Maximum 8000 characters. */
		system_prompt_md?: string;
		/** Updated grading prompt for the judge LLM, in Markdown. Maximum 8000 characters. */
		prompt_md?: string;
		/** Verdict levels for graded mode. Pass an empty array for pass/fail mode. Maximum 5 levels. Each level object requires: - `level_key` (string, 1-64 characters): unique key within this version. - `label` (string, 1-80 characters): display label shown in results. - `prompt_md` (string): description… */
		levels?: Array<Record<string, BlandaiJsonValue>>;
		/** Which level keys count as a target match. Must be empty for pass/fail agents. Every key listed must match a defined level. */
		target_level_keys?: Array<string>;
		/** Relative weight of this agent in aggregate scoring. Between 0 and 100. */
		weight?: number;
	};
	'evalRuns.cancel': {
		/** The ID of the eval run to cancel. The run must be in the `PENDING`, `QUEUED`, or `RUNNING` status. */
		run_id: string;
	};
	'evalRuns.create': {
		/** The call IDs to score. Between 1 and 5000 calls. */
		call_ids: Array<string>;
		/** The eval agents to score with. Maximum 50 agents. Each object: */
		attached_agents?: Array<{
			/** The UUID of the eval agent. */
			eval_agent_id: string;
			/** Pin a specific version of the agent. Omit to use the latest published version. */
			eval_agent_version_id?: string;
			/** Relative weight of this agent in the overall score, 0-100. */
			weight?: number;
			/** Level keys considered a passing result for this agent. */
			target_level_keys?: Array<string>;
		}>;
		/** The scoring modality. One of `text`, `audio`, or `full`. Defaults to `text`. */
		run_mode?: string;
		/** Percentage of evaluations that must pass for the run to be marked passing overall, 0-100. Omit to run without a threshold. */
		pass_threshold_pct?: number;
		/** UUID of a workbench setup to associate with this run. Must be provided together with `workbench_setup_version_id`. */
		workbench_setup_id?: string;
		/** UUID of the pinned workbench setup version. The version's agent roster is used when `attached_agents` is omitted. Must be provided together with `workbench_setup_id`. */
		workbench_setup_version_id?: string;
		/** How this run was initiated. One of `manual`, `auto`, or `backfill`. Defaults to `manual`. */
		triggered_by?: string;
		/** Key-value metadata to attach to the run. Keys and values must be strings. */
		metadata?: Record<string, BlandaiJsonValue>;
	};
	'evalRuns.estimate': {
		/** The call IDs to include in the estimate. Between 1 and 5000 calls. */
		call_ids: Array<string>;
		/** The eval agents to score with. Required when `workbench_setup_version_id` is not provided. */
		attached_agents?: Array<Record<string, BlandaiJsonValue>>;
		/** Pinned workbench setup version whose agent roster supplies the agents. Required when `attached_agents` is not provided. Must be provided together with `workbench_setup_id`. */
		workbench_setup_version_id?: string;
	};
	'evalRuns.get': {
		/** The ID of the eval run to retrieve. */
		run_id: string;
	};
	'evalRuns.getStatus': Record<string, never>;
	'evalRuns.list': {
		/** Filter to runs that included this eval agent. */
		eval_agent_id?: string;
		/** Filter to runs started from this workbench setup. */
		workbench_setup_id?: string;
		/** Filter by run status. Possible values: `PENDING`, `QUEUED`, `RUNNING`, `COMPLETE`, `PARTIAL`, `FAILED`, `CANCELLED`. */
		status?: string;
		/** Filter by how the run was triggered. Possible values: `manual`, `auto`, `backfill`. */
		triggered_by?: string;
		/** Number of results to return. Between 1 and 100. */
		limit?: number;
		/** Cursor: return results after this object ID. */
		starting_after?: string;
		/** Cursor: return results before this object ID. Cannot be combined with `starting_after`. */
		ending_before?: string;
	};
	'evalRuns.listAgentResults': {
		/** The ID of the eval run. */
		run_id: string;
		/** Number of results to return. Between 1 and 100. */
		limit?: number;
		/** Cursor: return results after this object ID. */
		starting_after?: string;
		/** Cursor: return results before this object ID. Cannot be combined with `starting_after`. */
		ending_before?: string;
	};
	'evalRuns.listAgentSnapshots': {
		/** The ID of the eval run. */
		run_id: string;
	};
	'evalRuns.listCallResults': {
		/** The ID of the eval run. */
		run_id: string;
		/** Embed each call's per-agent verdicts inline in the `agent_results` field. When `false`, `agent_results` is an empty array. */
		include_agent_results?: boolean;
		/** Number of results to return. Between 1 and 100. */
		limit?: number;
		/** Cursor: return results after this object ID. */
		starting_after?: string;
		/** Cursor: return results before this object ID. Cannot be combined with `starting_after`. */
		ending_before?: string;
	};
	'evalTemplates.create': {
		/** Display name for the template. Maximum 120 characters. */
		name?: string;
		/** Description of the template. Maximum 4000 characters. Pass `null` to leave blank. */
		description?: string;
		/** Category label for the template. Maximum 64 characters. Pass `null` to leave blank. */
		category?: string;
		/** Evaluation modality. Either `text` or `audio`. */
		modality?: string;
		/** System prompt for the eval agent, in Markdown. Maximum 50000 characters. */
		system_prompt_md?: string;
		/** Evaluation prompt, in Markdown. Maximum 50000 characters. */
		prompt_md?: string;
		/** Ordered scoring levels. Each level object requires `level_key` (string, 1-64 chars), `label` (string, 1-80 chars), and `prompt_md` (string). The `color` field is optional: one of `rose`, `amber`, `gold`, `emerald`, `blue`, `indigo`, `violet`, or `fog`. */
		levels?: Array<BlandaiJsonValue>;
		/** Array of `level_key` strings that represent the passing threshold. */
		target_level_keys?: Array<BlandaiJsonValue>;
		/** Access scope for the template. One of `private`, `org`, or `public`. */
		visibility?: string;
		/** UUID of an existing eval agent to snapshot content from. */
		from_agent_id?: string;
		/** UUID of a specific version of the eval agent to snapshot. Only used when `from_agent_id` is provided. Defaults to the agent's current version if omitted. */
		from_version_id?: string;
	};
	'evalTemplates.delete': {
		/** The UUID of the user template to delete. */
		id: string;
	};
	'evalTemplates.get': {
		/** The UUID of the user template to retrieve. */
		id: string;
	};
	'evalTemplates.list': {
		/** Number of results to return. Between 1 and 100. */
		limit?: number;
		/** Cursor: return results after this object ID. */
		starting_after?: string;
		/** Cursor: return results before this object ID. Cannot be combined with `starting_after`. */
		ending_before?: string;
	};
	'evalTemplates.update': {
		/** The UUID of the user template to update. */
		id: string;
		/** Display name for the template. Maximum 120 characters. */
		name?: string;
		/** Description of the template. Maximum 4000 characters. Pass `null` to clear. */
		description?: string;
		/** Category label for the template. Maximum 64 characters. Pass `null` to clear. */
		category?: string;
		/** System prompt for the eval agent, in Markdown. Maximum 50000 characters. */
		system_prompt_md?: string;
		/** Evaluation prompt, in Markdown. Maximum 50000 characters. */
		prompt_md?: string;
		/** Ordered scoring levels. Each level object requires `level_key` (string, 1-64 chars), `label` (string, 1-80 chars), and `prompt_md` (string). The `color` field is optional: one of `rose`, `amber`, `gold`, `emerald`, `blue`, `indigo`, `violet`, or `fog`. */
		levels?: Array<BlandaiJsonValue>;
		/** Array of `level_key` strings that represent the passing threshold. */
		target_level_keys?: Array<BlandaiJsonValue>;
		/** Access scope for the template. One of `private`, `org`, or `public`. */
		visibility?: string;
	};
	'guardRails.create': {
		/** The type of TCPA guard rail: - `tcpa:ai_disclosure` - AI must disclose it's an AI - `tcpa:recording_disclosure` - Must disclose the call is being recorded - `tcpa:self_introduction` - Must identify who is calling - `tcpa:opt_out` - Monitors for user opt-out requests The `tcpa:opt_out` type is… */
		type: string;
		/** Configuration object. Required for time-based TCPA guard rails (`tcpa:ai_disclosure`, `tcpa:recording_disclosure`, `tcpa:self_introduction`). - `end_seconds` (number) - Time window in seconds. If the required disclosure is not made within this time, the configured actions will trigger. */
		config?: Record<string, BlandaiJsonValue>;
		/** Array of sources to attach this guard rail to. - `source_type` (string, required) - Type of source: `PERSONA`, `PATHWAY`, or `INBOUND` - `source_id` (string, required) - ID of the source to attach to - `actions` (array, required) - Actions to take when the guard rail triggers */
		attachments?: Array<BlandaiJsonValue>;
		/** Display name for the guard rail. This doesn't affect the behaviour and is only for your reference. */
		name: string;
		/** Description of what this guard rail detects. This doesn't affect the behaviour and is only for your reference. */
		description: string;
		/** Detection prompt that describes what to flag. */
		prompt: string;
	};
	'guardRails.delete': {
		/** The unique identifier of the guard rail to delete. */
		guard_rail_id: string;
	};
	'guardRails.get': {
		/** The unique identifier of the guard rail to retrieve. */
		guard_rail_id: string;
	};
	'guardRails.list': {
		/** Filter guard rails by the type of source they're attached to. Options: `PERSONA`, `PATHWAY`, `INBOUND` */
		source_type?: string;
		/** Filter guard rails by a specific source ID (must be a valid UUID). */
		source_id?: string;
	};
	'guardRails.update': {
		/** The unique identifier of the guard rail to update. */
		guard_rail_id: string;
		/** Updated name for the guard rail (custom guard rails only). */
		name?: string;
		/** Updated description (custom guard rails only). */
		description?: string;
		/** Updated detection prompt (custom guard rails only). */
		prompt?: string;
		/** Updated configuration object. For TCPA time-based guard rails, set `end_seconds` to change the time window. */
		config?: Record<string, BlandaiJsonValue>;
		/** Updated array of sources to attach this guard rail to. This replaces all existing attachments. Each attachment requires: - `source_type` (string) - Type of source: `PERSONA`, `PATHWAY`, or `INBOUND` - `source_id` (string) - ID of the source to attach to - `actions` (array) - Actions to take when… */
		attachments?: Array<BlandaiJsonValue>;
	};
	'knowledge.chat': {
		/** Array of chat messages for conversational context. Use this for multi-turn conversations. */
		messages?: Array<{
			/** The role of the message sender (e.g., "user", "assistant", "system"). */
			role: string;
			/** The content of the message. */
			content: string;
		}>;
		/** The ID of the knowledge base item to query against. */
		knowledge_base_id: string;
	};
	'knowledge.createSuggestion': {
		/** The unique identifier of the knowledge base item to add the suggestion to. */
		knowledge_base_id: string;
		/** The question that should trigger this response. */
		question: string;
		/** The answer that should be provided when this question is asked. */
		answer: string;
	};
	'knowledge.delete': {
		/** The unique identifier of the knowledge base item to delete. */
		knowledge_base_id: string;
	};
	'knowledge.discoverUrls': {
		/** The base URL of the website to discover sitemap URLs from. */
		url: string;
	};
	'knowledge.get': {
		/** The unique identifier of the knowledge base item to retrieve. */
		knowledge_base_id: string;
	};
	'knowledge.learn': {
		/** Must be `"web"` for web scraping knowledge base items. Default: web. */
		type: string;
		/** Name for the knowledge base item. */
		name: string;
		/** Optional description of the knowledge base item content. */
		description?: string;
		/** Text content to be stored in the knowledge base item (maximum 1MB). */
		text?: string;
		/** Array of URLs to scrape (maximum 100 URLs). */
		urls: Array<string>;
	};
	'knowledge.list': {
		/** Page number for pagination. */
		page?: number;
		/** Number of items per page (maximum 100). */
		limit?: number;
	};
	'knowledge.update': {
		/** The unique identifier of the knowledge base item to update. */
		knowledge_base_id: string;
		/** New name for the knowledge base item. If not provided, the current name is retained. */
		name?: string;
		/** New description for the knowledge base item. Pass `null` to remove the description entirely. */
		description?: string | null;
	};
	'memory.addCall': {
		/** The unique identifier of the memory to add the call to. */
		memory_id: string;
		/** The unique identifier of the call to add to the memory. Must be an existing call in your account. */
		call_id: string;
		/** Optional external key for additional memory validation or cross-referencing. */
		external_memory_key?: string;
	};
	'memory.addUser': {
		/** The unique identifier of the memory to add the user to. */
		memory_id: string;
		/** The phone number of the user to add to the memory. */
		phone_number: string;
		/** Custom metadata text to associate with this user in the memory. */
		metadata?: string;
		/** Initial summary text for this user's interactions. */
		summary?: string;
		/** Optional external key for additional memory validation or cross-referencing. */
		external_memory_key?: string;
	};
	'memory.create': {
		/** The name for the new memory. Used to identify and organize your memories. */
		name: string;
	};
	'memory.delete': {
		/** The unique identifier of the memory to delete. */
		memory_id: string;
	};
	'memory.get': {
		/** The unique identifier of the memory to retrieve. */
		memory_id: string;
	};
	'memory.getContext': {
		/** The unique identifier of the contact. */
		contact_id: string;
		/** The persona ID for memory scoping. Either `persona_id` or `agent_number` is required. */
		persona_id?: string;
		/** The agent phone number for memory scoping. Either `persona_id` or `agent_number` is required. */
		agent_number?: string;
	};
	'memory.getUser': {
		/** The unique identifier of the memory. */
		memory_id: string;
		/** The phone number of the user to retrieve memory details for. */
		phone_number: string;
		/** Optional external key for additional memory validation or cross-referencing. */
		external_memory_key?: string;
	};
	'memory.list': Record<string, never>;
	'memory.listChanges': {
		/** The call ID to get memory changes for. Either `call_id` or `conversation_id` is required. */
		call_id?: string;
		/** The SMS conversation ID to get memory changes for. Either `call_id` or `conversation_id` is required. */
		conversation_id?: string;
	};
	'memory.removeCall': {
		/** The unique identifier of the memory containing the call. */
		memory_id: string;
		/** The unique identifier of the call to remove from the memory. */
		call_id: string;
		/** The phone number associated with the call to be removed. */
		phone_number: string;
		/** Optional external key for additional memory validation or cross-referencing. */
		external_memory_key?: string;
	};
	'memory.removeUser': {
		/** The unique identifier of the memory to remove the user from. */
		memory_id: string;
		/** The phone number of the user to remove from the memory. */
		phone_number: string;
		/** Optional external key for additional memory validation or cross-referencing. */
		external_memory_key?: string;
	};
	'memory.searchUserCalls': {
		/** The unique identifier of the memory to search within. */
		memory_id: string;
		/** The phone number of the user to search for calls. */
		phone_number: string;
		/** Optional external key for additional memory validation or cross-referencing. */
		external_memory_key?: string;
	};
	'memory.setEnabled': {
		/** Pathway ID. Use with `version_number` and `memory_enabled`. */
		pathway_id?: string;
		/** Pathway version number. Required when `pathway_id` is provided. */
		version_number?: number;
		/** Persona ID. Use with `version_id` and `memory_enabled`. */
		persona_id?: string;
		/** Persona version ID (UUID). Required when `persona_id` is provided. */
		version_id?: string;
		/** Set to `true` to enable memory, `false` to disable. */
		memory_enabled: boolean;
	};
	'memory.update': {
		/** The unique identifier of the memory to update. */
		memory_id: string;
		/** The new name for the memory. Cannot be null or undefined. */
		name: string;
	};
	'memory.updateUser': {
		/** The unique identifier of the memory containing the user to update. */
		memory_id: string;
		/** The phone number of the user to update within the memory. */
		phone_number: string;
		/** Updated metadata to associate with this user. Can include any key-value pairs relevant to your use case. */
		metadata?: string;
		/** Updated summary text for this user's interactions. */
		summary?: string;
		/** Optional external key for additional memory validation or cross-referencing. */
		external_memory_key?: string;
	};
	'migrationSplits.delete': {
		/** The V1 pathway. Must be a UUID of a pathway in your organization. Returns `400 BAD_REQUEST` for an invalid UUID, `404 NOT_FOUND` for a pathway outside your organization, and `400 BAD_REQUEST` for a pathway that Bland compiled from a V2 agent. */
		pathway_id: string;
	};
	'migrationSplits.get': {
		/** The V1 pathway. Must be a UUID of a pathway in your organization. Returns `400 BAD_REQUEST` for an invalid UUID, `404 NOT_FOUND` for a pathway outside your organization, and `400 BAD_REQUEST` for a pathway that Bland compiled from a V2 agent. */
		pathway_id: string;
	};
	'migrationSplits.set': {
		/** The V1 pathway to split. Must be a UUID of a pathway in your organization. Returns `400 BAD_REQUEST` for an invalid UUID, `404 NOT_FOUND` for a pathway outside your organization, and `400 BAD_REQUEST` for a pathway that Bland compiled from a V2 agent. */
		pathway_id: string;
		/** The V2 agent that receives the split traffic. Must be a UUID. When `v2_percentage` is above `0`, the request also checks the following: - `404 NOT_FOUND` if the agent isn't in your organization. - `409 FLEET_NOT_ELIGIBLE` if your organization runs on dedicated infrastructure that can't run V2… */
		agent_id: string;
		/** Percentage of the pathway's traffic sent to the agent, `0` to `100`. Returns `400 BAD_REQUEST` for any other value. While a rollout is moving this pathway's share (`rollout_id` is set on [Get Migration Split](https://docs.bland.ai/api-v1/get/convo-pathway-id-migration-split)), a value above `0`… */
		v2_percentage: number;
		/** Which values win on a Send Call request that the split sends to the agent: `honor` or `agent_owned`. Omit it to keep an existing split's policy. A new split without it starts on `honor`. Any other value returns `400 BAD_REQUEST`. The policy also decides whether a Send SMS Message request that… */
		request_policy?: string;
	};
	'migrationSplits.updatePolicy': {
		/** The V1 pathway. Must be a UUID of a pathway in your organization. Returns `400 BAD_REQUEST` for an invalid UUID, `404 NOT_FOUND` for a pathway outside your organization, and `400 BAD_REQUEST` for a pathway that Bland compiled from a V2 agent. */
		pathway_id: string;
		/** `honor` (the request's call settings win) or `agent_owned` (the agent's settings win). Any other value, or a missing value, returns `400 BAD_REQUEST`. */
		request_policy: string;
	};
	'models.list': Record<string, never>;
	'models.listTts': Record<string, never>;
	'models.listVoiceModels': Record<string, never>;
	'nodeTests.get': {
		/** The ID of the node test run to retrieve. */
		id: string;
	};
	'nodeTests.run': {
		/** The new prompt to test for this node. This will be used to simulate the agent's responses against the pinned and auto-selected conversations. Either `new_prompt` or `static_text` can be provided, but not both. */
		new_prompt?: string;
		/** Static text that the agent will always reply with. Either `static_text` or `new_prompt` can be provided, but not both. This is useful to test variable extractions on static text nodes. */
		static_text?: string;
		/** The judge prompt to evaluate the test results. If not provided, the default judge prompt will be used. The default judge prompt will evaluate the agent responses against the node prompt. */
		judge_prompt?: string;
		/** The prompt for the node loop condition. */
		loop_prompt?: string;
		/** Array of variables to extract from the conversation. */
		extract_variables?: Array<{
			/** The name of the variable to extract. */
			name: string;
			/** The type of the variable. Must be one of: `"string"`, `"integer"`, or `"boolean"`. */
			type: string;
			/** A description of what the variable represents. */
			description: string;
			/** Whether spelling precision should be enforced for this variable. */
			spelling_precision: boolean;
		}>;
		/** Array of conversation references to include in the test. The system may automatically add up to 4 additional recent completed calls for the same node and pathway. */
		conversations: Array<{
			/** Unique identifier of a call to include in the test run. */
			id: string;
			/** Type of the conversation. We only support <code>"call"</code> for now. */
			type: string;
		}>;
		/** Identifier of the node to test within the specified pathway. */
		node_id: string;
		/** Identifier of the pathway that the node and conversations belong to. */
		pathway_id: string;
		/** The version of the pathway to test against. */
		pathway_version?: string;
		/** Optional number of permutations to generate for each conversation. If omitted, this defaults to <code>5</code>. The total generations per conversation will be <code>n_permutations + 1</code> (one for the original user messages plus one per permutation). */
		n_permutations?: number;
	};
	'numberPorts.cancel': {
		/** The port request ID to cancel. */
		id: string;
	};
	'numberPorts.checkPortability': {
		/** Array of phone numbers to check. Must be in E.164 format. */
		phone_numbers: Array<string>;
	};
	'numberPorts.initiate': {
		/** Array of phone numbers to port. Each must be in E.164 format. You should verify portability first using `GET /v1/sip/port/check`. */
		phone_numbers: Array<BlandaiJsonValue>;
		/** Information about the account with the current carrier. It must match the carrier's records exactly. - `customer_type` (string, required): `"Business"` or `"Individual"`. Values are case-sensitive. - `customer_name` (string, required): Name on the carrier account. - `account_number` (string):… */
		losing_carrier_information: Record<string, BlandaiJsonValue>;
		/** Requested port date in `YYYY-MM-DD` format. Must be at least 4 days from today. */
		target_port_in_date: string;
		/** Array of document SIDs returned from `POST /v1/sip/port/document`. At least one is required. */
		documents: Array<BlandaiJsonValue>;
		/** Map of phone number to its account PIN with the losing carrier, for example `{"+14150000000": "1234"}`. Required for numbers where the portability check returns `pin_required`. */
		phone_number_pins?: Record<string, BlandaiJsonValue>;
		/** Emails that receive port status updates. Defaults to `authorized_representative_email`. */
		notification_emails?: Array<BlandaiJsonValue>;
	};
	'numberPorts.list': Record<string, never>;
	'numberPorts.uploadDocument': {
		/** The document file to upload. Accepted formats: PDF, JPEG, PNG, GIF, WebP. Maximum file size: 10MB. This should be a utility bill or carrier invoice dated within the last 30 days that shows the account name, owner/authorized user name, and service address. */
		file: FileInput;
	};
	'numbers.createInboundSession': {
		/** The inbound phone number that this session will be associated with. This should be a phone number you own and have configured for inbound calls. Example format: `"+12223334444"` */
		phone_number: string;
		/** Optional variables that will be available in your pathway when a call is made using this session token. These variables can include any data you want to pass to the call context. Example: */
		request_data?: Record<string, BlandaiJsonValue>;
		/** The voice of the agent to use for the call. This can be the name, or the ID of the voice. Example: */
		voice?: string;
	};
	'numbers.delete': {
		/** The `encrypted_key` for the Twilio account that owns the phone number you want to delete. Learn more about BYOT [here](https://docs.bland.ai/tutorials/custom-twilio). */
		encrypted_key?: string;
		/** The phone number you want to remove from Bland's system. */
		phone_number: string;
	};
	'numbers.get': {
		/** The inbound phone number to update. Formatting notes: - The `'+'` or `'%2B'` prefix is optional. - Will assume a US country code if no country code is provided. Valid Examples for `+13334445555`: - `%2B13334445555` - `13334445555` - `3334445555` */
		phone_number: string;
	};
	'numbers.getVoicePool': {
		/** The inbound number to read, in E.164 format (for example `+15551234567`). SIP DIDs are matched in the form they are stored, so a numeric DID such as `9994221001` also resolves. */
		phone_number: string;
	};
	'numbers.import': {
		/** The encrypted_key of the Twilio account you want to upload numbers from. Learn more about BYOT [here](https://docs.bland.ai/tutorials/custom-twilio). */
		encrypted_key?: string;
		/** An array of phone numbers you want to upload to Bland. Include the leading `'+'`, country code and the phone number without any special characters. Example: `["+12223334444", "+13334445555"]` */
		numbers: Array<string>;
	};
	'numbers.list': {
		/** Use your own Twilio account and only return inbound numbers associated with that account sid (optional). Learn more about BYOT [here](https://docs.bland.ai/tutorials/custom-twilio). */
		encrypted_key?: string;
	};
	'numbers.purchase': {
		/** Choose a three-digit area code for your phone number. If set as a parameter, a number will only be purchased by exact match if available. Default: 415. */
		area_code?: string;
		/** Choose a country code for your phone number. Options: `"US"` or `"CA"` for Canada. For others, please contact support. Default: US. */
		country_code?: string;
		/** Specify an exact phone number you'd like to use. If provided, will override the `area_code` parameter and does not fall back to any other number. Example of the correct format (Note the `"+1"` is mandatory): `"+12223334444"` */
		phone_number?: string;
	};
	'numbers.setVoicePool': {
		/** The inbound number to configure, in E.164 format (for example `+15551234567`). SIP DIDs are matched in the form they are stored, so a numeric DID such as `9994221001` also resolves. */
		phone_number: string;
		/** The voices to put in the pool. At most 20, or the request is rejected with a 400. Each must be a voice `id` from [List Voices](https://docs.bland.ai/api-v1/get/voices), which is a UUID, not the provider-facing `voice_id` string on the same object. You can use any public voice, plus the cloned… */
		voice_ids: Array<BlandaiJsonValue>;
	};
	'numbers.update': {
		/** The `encrypted_key` for the Twilio account that owns the phone number you want to modify. Not required if you are using a Bland phone number. Learn more about BYOT [here](https://docs.bland.ai/tutorials/custom-twilio). */
		encrypted_key?: string;
		/** The inbound phone number you wish to update. Formatting Notes: - The `'+'` or `'%2B'` prefix is optional. - Will assume a US country code if no country code is provided. Valid Examples for `+13334445555`: - `%2B13334445555` - `13334445555` - `3334445555` */
		phone_number: string;
		/** Provide instructions, relevant information, and examples of the ideal conversation flow. For inbound numbers, consider including additional context about the purpose of the call, and what types of callers to expect. #### Out-of-the-Box Behaviors (Summarized): - Speech pattern: Direct, concise,… */
		prompt: string;
		/** Set the pathway that your agent will follow. This will override the `prompt` field, so there is no need to pass the 'prompt' field if you are setting a pathway. Warning: Setting a pathway will set the following fields to `null` / their default value - `prompt`, `first_sentence`, `model`,… */
		pathway_id?: string;
		/** The version number of the pathway to use for the call. Defaults to the production version. */
		pathway_version?: number;
		/** Set your agent's voice - all available voices can be found with the [List Voices](https://docs.bland.ai/api-v1/get/voices) endpoint. */
		voice?: string;
		/** Select an audio track that you'd like to play in the background during the call. The audio will play continuously when the agent isn't speaking, and is incorporated into it's speech as well. Use this to provide a more natural, seamless, engaging experience for the conversation. We've found this… */
		background_track?: string;
		/** Makes your agent say a specific phrase or sentence for its first response. */
		first_sentence?: string;
		/** (Optional) Custom instructions for how the call summary should be generated after the call completes. Use this to provide specific guidance or context for the AI when writing the post-call summary. Maximum length: 2000 characters. Example: */
		summary_prompt?: string;
		/** When set to `true`, the AI will not respond or process interruptions from the user. Default: false. */
		block_interruptions?: boolean;
		/** Select a model to use for your call. Options: `base` or `turbo`. In nearly all cases, `base` is the best choice for now. There are two different ways to use Bland: - `model: base` - The original, follows scripts/procedures most effectively. - Supports all features and capabilities. - Best for… */
		model?: string;
		/** Request data fields are available to the AI agent during the call when referenced in the associated pathway or task. This data is accessible in variables if the call is answered. For example, let's say in your app you want to programmatically set the name of the person you're calling. You could… */
		request_data?: Record<string, BlandaiJsonValue>;
		/** Interact with the real world through API calls. Detailed tutorial here: [Custom Tools](https://docs.bland.ai/tutorials/custom-tools) */
		tools?: Array<BlandaiJsonValue>;
		/** Select a supported language of your choice. Optimizes every part of our API for that language - transcription, speech, and other inner workings. The available language options are as follows: - `auto` - Auto Detect - `en` - English - `en-US` - English (US) - `en-GB` - English (UK) - `en-AU` -… */
		language?: string;
		/** Set the timezone for the call. Handled automatically for calls in the US. This helps significantly with use cases that rely on appointment setting, scheduling, or behaving differently based on the time of day. Timezone options are… */
		timezone?: string;
		/** A phone number that the agent can transfer to under specific conditions - such as being asked to speak to a human or supervisor. Set to `null` to remove. For best results: - Specify conditions that the agent should transfer to a human under (examples are great!) - In the `task`, refer to the… */
		transfer_phone_number?: string;
		/** A phone number to forward inbound calls to during Bland maintenance windows. Configure this ahead of any announced maintenance period. Setting this field does not affect normal call routing, your agent will continue to handle calls as usual. Bland activates the redirect only during maintenance,… */
		fallback_number?: string;
		/** Attach a [memory store](https://docs.bland.ai/api-v1/post/memory-create) to the inbound agent so calls to this number share context across sessions. Pass the `memory_id` returned by [Create Memory](https://docs.bland.ai/api-v1/post/memory-create). Set to `null` or an empty string to detach. */
		memory_id?: string;
		/** Array of objects that guides the agent on how to say specific words. Use this to improve clarity for acronyms, names, brand terms, or jargon. - `word`: the word you want to guide the LLM on how to pronounce - `pronunciation`: how the AI should pronounce the word, using syllables or… */
		pronunciation_guide?: Array<BlandaiJsonValue>;
		/** Give your agent the ability to transfer calls to a set of phone numbers. Overrides `transfer_phone_number` if a `transfer_list.default` is specified. Will default to `transfer_list.default`, or the chosen phone number. Example usage to route calls to different departments: */
		transfer_list?: Record<string, BlandaiJsonValue>;
		/** Integrate data from external APIs into your agent's knowledge. Set to `null` or an empty string to clear dynamic data settings. Detailed usage in the [Send Call](https://docs.bland.ai/api-v1/post/calls#param-dynamic-data) endpoint. */
		dynamic_data?: (Array<Record<string, BlandaiJsonValue>> | string) | null;
		/** These words will be boosted in the transcription engine - recommended for proper nouns or words that are frequently mis-transcribed. For example, if the word "Reece" is frequently transcribed as a homonym like "Reese" you could do this: For stronger keyword boosts, you can place a colon then a… */
		keywords?: Array<string>;
		/** Toggles noise filtering or suppression in the audio stream to filter out background noise. Default: false. */
		noise_cancellation?: boolean;
		/** When `true`, DTMF (digit) presses are ignored, disabling menu navigation or call transfers triggered by keypad input. Default: false. */
		ignore_button_press?: boolean;
		/** When the call starts, a timer is set for the `max_duration` minutes. At the end of that timer, if the call is still active it will be automatically ended. Example Values: Default: 30. */
		max_duration?: number;
		/** When the call ends, we'll send the call details in a POST request to the URL you specify here. The request body will match the response from the [GET /v1/calls/:call_id](https://docs.bland.ai/api-v1/get/calls-id) endpoint. */
		webhook?: string;
		/** Specify which events you want to stream to the webhook, during the call. Options: - `queue` - `call` - `latency` - `webhook` - `tool` - `dynamic_data` - `citations` (Sent separately, Enterprise only) Example payloads: */
		webhook_events?: Array<BlandaiJsonValue>;
		/** Add any additional information you want to associate with the call. This can be useful for tracking or categorizing calls. */
		metadata?: Record<string, BlandaiJsonValue>;
		/** Controls whether inbound calls to this number are recorded. New phone numbers have recording enabled by default. Set `record` to `false` to turn recording off for this number. When a call completes, you can access the recording through the `recording_url` field in the call details or your webhook. */
		record?: boolean;
		/** The citation schema is an incredibly powerful tool for running **_post call analysis_**, including specific variable extractions, conditional logic, and more. You can build a citation schema [here](https://app.bland.ai/dashboard/analytics?tab=citations). > Note: Citation schemas are very… */
		citation_schema_ids?: Array<string>;
		/** Adjusts how patient the AI is when waiting for the user to finish speaking. Lower values mean the AI will respond more quickly, while higher values mean the AI will wait longer before responding. Default: 500. */
		interruption_threshold?: number;
	};
	'numbers.updateLabel': {
		/** The inbound phone number whose label you want to update. Required format: E.164 (for example, `+12223334444`). */
		phoneNumber: string;
		/** The new label to assign to this inbound number. Constraints: - Max length: `150` characters - Set to an empty string (`""`) to clear the label */
		newLabel: string;
	};
	'orgs.create': {
		/** The name of the organization. */
		name: string;
	};
	'orgs.delete': {
		/** The unique identifier of the organization you want to delete. */
		org_id: string;
		/** The slug of the organization to confirm deletion. */
		delete_confirm: string;
	};
	'orgs.get': {
		/** The unique identifier of the organization to retrieve. */
		org_id: string;
	};
	'orgs.getBilling': {
		/** The unique identifier of the organization. */
		org_id: string;
	};
	'orgs.getRefill': {
		/** The unique identifier of the organization. */
		org_id: string;
	};
	'orgs.getServiceVersion': {
		/** The unique identifier of the organization. */
		org_id: string;
		/** The name of the service whose version you want to retrieve. <br/>Valid values: `"api_server"`, `"ws_server"` */
		service: string;
	};
	'orgs.leave': {
		/** The unique identifier of the organization the user wants to leave. */
		org_id: string;
	};
	'orgs.listMembers': {
		/** The unique identifier of the organization whose members you want to retrieve. */
		org_id: string;
	};
	'orgs.listMemberships': Record<string, never>;
	'orgs.listServiceVersions': {
		/** The unique identifier of the organization. */
		org_id: string;
		/** The name of the service whose versions you want to retrieve. <br/>Valid values: `"api_server"`, `"ws_server"` */
		service: string;
	};
	'orgs.setServiceVersion': {
		/** The unique identifier of the organization. */
		org_id: string;
		/** The name of the service whose version you want to update. <br/>Valid values: `"api_server"`, `"ws_server"` */
		service: string;
		/** The new version identifier to set for the specified service. */
		version: string;
	};
	'orgs.updateMemberPermissions': {
		/** The unique identifier of the organization. */
		org_id: string;
		/** The action to perform on the member's permissions. <br/>Valid values: `"add"`, `"remove"`, `"reset"`, `"set"` */
		action: string;
		/** The user ID of the member whose permissions are being modified. */
		target: string;
		/** A list of permissions to update. <br/>Valid values: `"admin"`, `"operator"`, `"prompter"`, `"viewer"`. You can't set or change the owner role. See [Roles and permissions](https://docs.bland.ai/platform/roles-and-permissions) for what each role can do. */
		permissions: Array<string>;
	};
	'orgs.updateMembers': {
		/** The unique identifier of the organization. */
		org_id: string;
		/** The action to perform. <br/>Valid values: `"add"`, `"remove"` */
		action: string;
		/** Who to add or remove. Accepts an existing user ID, a phone number (E.164 format, e.g. `+14155550123`), or an email address. <br/>When you pass a phone number or email that doesn't match an existing user, an invitation is created. Phone number invitees receive an SMS, and email invitees receive a… */
		target: string;
		/** A list of permissions to assign when adding a member. <br/>Optional. If you leave it out, the member gets the organization's default member role. <br/>Valid values: `"admin"`, `"operator"`, `"prompter"`, `"viewer"`. See [Roles and… */
		permissions?: Array<string>;
		/** Whether the removal applies to an invite instead of a full member. <br/>Required only when `action` is `"remove"`. */
		is_invite?: boolean;
	};
	'orgs.updateProperties': {
		/** The unique identifier of the organization. */
		org_id: string;
		/** An object containing the properties to update. <br/><br/>**Valid keys:** - `"org_display_name"` (string) - The display name of the organization. Must be between **1 and 30 characters**. - `"preferences"` (object) - Preference settings for the organization. This replaces the whole object, so… */
		updates: Record<string, BlandaiJsonValue>;
	};
	'outcomes.create': {
		/** A name for the outcome. 1 to 100 characters, letters and underscores only (for example, `appointment_outcome`). */
		name: string;
		/** The JavaScript source, up to 200,000 characters. The script exports a `fetch` handler, reads the call from the request body and returns a JSON response: The request body is the same JSON that [Call Details](https://docs.bland.ai/api-v1/get/calls-id) returns for that call. Scripts can't make… */
		script: string;
		/** Any key-value data you want stored with the outcome. */
		metadata?: Record<string, BlandaiJsonValue>;
	};
	'outcomes.delete': {
		/** The outcome ID. */
		id: string;
	};
	'outcomes.get': {
		/** The outcome ID. */
		id: string;
	};
	'outcomes.getRun': {
		/** The outcome ID. */
		id: string;
		/** The run ID, from [List Outcome Runs](https://docs.bland.ai/api-v1/get/dispositions-id-run). */
		run_id: string;
	};
	'outcomes.list': {
		/** The page to return, starting at 1. */
		page?: number;
		/** Outcomes per page, from 1 to 100. */
		limit?: number;
	};
	'outcomes.listRuns': {
		/** The outcome ID. */
		id: string;
		/** The page to return, starting at 1. */
		page?: number;
		/** Runs per page, from 1 to 100. */
		limit?: number;
	};
	'outcomes.run': {
		/** The outcome ID. */
		id: string;
		/** The call ID or SMS conversation ID to run the outcome on. */
		conversation_id: string;
		/** One of `CALL`, `CALL_TEST`, `PATHWAY` or `PERSONA`. Use `CALL_TEST` to mark the run as a test. The other values save the run as `CALL`, or as `SMS` for an SMS conversation. */
		reference_type: string;
	};
	'outcomes.update': {
		/** The outcome ID. */
		id: string;
		/** A new name. 1 to 100 characters, letters and underscores only. */
		name?: string;
		/** The new JavaScript source, up to 200,000 characters. It follows the same rules as [Create Outcome](https://docs.bland.ai/api-v1/post/dispositions). */
		script?: string;
		/** Replaces the stored metadata. */
		metadata?: Record<string, BlandaiJsonValue>;
	};
	'pathwayChats.create': {
		/** Pathway ID of the pathway to create a chat instance for. */
		pathway_id: string;
		/** The start node ID of the pathway. If not provided, the pathway will start from the node marked as the start node in the pathway configuration. */
		start_node_id?: string;
		/** Custom key-value data to initialize the pathway chat with. This object will be stored as the pathway's initial variables and can be referenced within pathway nodes. The `request_data` must be a valid JSON object (not an array or null). This works the same as [request_data in… */
		request_data?: Record<string, BlandaiJsonValue>;
		/** Whether to use the candidate model for this pathway chat. When enabled, the pathway will use an experimental model version for enhanced performance and capabilities. */
		use_candidate_model?: boolean;
		/** The specific version number of the pathway to use for this chat instance. If not provided, the production version will be used. */
		pathway_version?: number;
	};
	'pathwayChats.get': {
		/** The chat ID created from the /pathway/chat/create endpoint. */
		id: string;
	};
	'pathwayChats.send': {
		/** The chat ID created from the /pathway/chat/create endpoint. */
		id: string;
		/** The message to send to the pathway (optional) */
		message?: string;
	};
	'pathwayFolders.create': {
		/** The name of the new folder. */
		name: string;
		/** The ID of the parent folder, if creating a subfolder. */
		parent_folder_id?: string;
	};
	'pathwayFolders.delete': {
		/** The ID of the folder to delete. */
		folder_id: string;
	};
	'pathwayFolders.list': Record<string, never>;
	'pathwayFolders.listPathways': {
		/** The ID of the folder to retrieve pathways from. */
		folder_id: string;
	};
	'pathwayFolders.movePathway': {
		/** The ID of the pathway to move. */
		pathway_id: string;
		/** The ID of the destination folder. If null, the pathway will be moved to the root level. */
		folder_id?: string;
	};
	'pathwayFolders.update': {
		/** The ID of the folder to update. */
		folder_id: string;
		/** The new name for the folder. */
		name: string;
	};
	'pathwayVersions.create': {
		/** The ID of the pathway for which to create a new version. */
		pathway_id: string;
		/** The name of the new pathway version. */
		name: string;
		/** An array of node objects defining the structure of the pathway. - `id` — Unique identifier of the node - `type` — Type of the node (e.g., "Default", "End Call", "Webhook") - `data` — Object containing node-specific data - `name` — Name of the node - `text` or `prompt` — Text or prompt associated… */
		nodes: Array<Record<string, BlandaiJsonValue>>;
		/** An array of edge objects defining the connections between nodes. - `id` — Unique identifier of the edge - `source` — ID of the source node - `target` — ID of the target node - `label` — Label for this edge */
		edges: Array<Record<string, BlandaiJsonValue>>;
	};
	'pathwayVersions.delete': {
		/** The ID of the pathway containing the version to be deleted. */
		pathway_id: string;
		/** The ID of the version to be deleted. */
		version_id: string;
	};
	'pathwayVersions.get': {
		/** The ID of the pathway. */
		pathway_id: string;
		/** The ID of the version to retrieve. Use 0 for the live pathway. */
		version_id: string;
	};
	'pathwayVersions.list': {
		/** The ID of the pathway for which to retrieve versions. */
		pathway_id: string;
	};
	'pathwayVersions.update': {
		/** The ID of the pathway for which to create a new version. */
		pathway_id: string;
		/** The version number of the pathway to update. */
		version_number: number;
		/** The name of the new pathway version. */
		name: string;
		/** An array of node objects defining the structure of the pathway. - `id` — Unique identifier of the node - `type` — Type of the node (e.g., "Default", "End Call", "Webhook") - `data` — Object containing node-specific data - `name` — Name of the node - `text` or `prompt` — Text or prompt associated… */
		nodes: Array<Record<string, BlandaiJsonValue>>;
		/** An array of edge objects defining the connections between nodes. - `id` — Unique identifier of the edge - `source` — ID of the source node - `target` — ID of the target node - `label` — Label for this edge */
		edges: Array<Record<string, BlandaiJsonValue>>;
	};
	'pathways.create': {
		/** The name of the conversational pathway you want to create */
		name: string;
		/** A description of the conversational pathway you want to create */
		description?: string;
	};
	'pathways.delete': {
		/** The unique identifier of the conversational pathway you want to delete. */
		pathway_id: string;
	};
	'pathways.generate': {
		/** A detailed pathway generation prompt. Server-side requirements: - Must be at least 100 characters - Must be 8000 characters or fewer for non-enterprise organizations */
		input_prompt: string;
		/** Optional name to use for the generated pathway */
		input_name?: string;
	};
	'pathways.get': {
		/** The unique identifier of the conversational pathway for which you want to retrieve detailed information. */
		pathway_id: string;
	};
	'pathways.getGenerationStatus': {
		/** The `jobId` returned by `POST /v1/pathway/generate`. */
		job_id: string;
	};
	'pathways.getSessionToken': Record<string, never>;
	'pathways.list': Record<string, never>;
	'pathways.promote': {
		/** The ID of the pathway you want to promote */
		pathway_id: string;
		/** The version number of the pathway you want to promote */
		version_id: number;
		/** The environment you want to promote the pathway to. Can be `production` or `staging`. Default is `production`. */
		environment?: string;
	};
	'pathways.update': {
		/** The unique identifier of the conversational pathway you want to update. */
		pathway_id: string;
		/** The name of the conversational pathway */
		name?: string;
		/** A description of the pathway */
		description?: string;
		/** An array of node objects representing the conversation flow points in your pathway. Each node contains: **Common Node Structure:** **Available Node Types:** `Default`, `End Call`, `Transfer Call`, `Webhook`, `Knowledge Base`, `SMS`, `Custom Code`, `Press Button`, `Wait for Response`, `Transfer… */
		nodes?: Array<Record<string, BlandaiJsonValue>>;
		/** An array of edge objects that define the connections and flow between nodes in your pathway. Each edge contains: **Common Edge Structure:** - `id` — unique id of the edge - `source` — id of the source node - `target` — id of the target node - `label` — Label for this edge. This is what the agent… */
		edges?: Array<Record<string, BlandaiJsonValue>>;
	};
	'personas.attachNumbers': {
		/** The unique identifier of the persona to attach numbers to. */
		persona_id: string;
		/** Array of E.164 formatted phone numbers to attach to this persona. All numbers must already belong to your account. */
		inbound_numbers: Array<string>;
	};
	'personas.create': {
		/** Display name for the persona. */
		name: string;
		/** Role assigned to the persona. */
		role?: string;
		/** Description of the persona's purpose and use case. */
		description?: string;
		/** Array of tags to associate with the persona. */
		tags?: Array<BlandaiJsonValue>;
		/** URL of the persona's profile image. */
		image_url?: string;
		/** Call configuration settings for the persona. */
		call_config?: {
			/** Voice identifier to use for calls. */
			voice?: string;
			/** Whether to record calls. */
			record?: boolean;
			/** Language code for the persona. */
			language?: string;
			/** Background audio setting. */
			background?: string;
			/** Maximum call duration in minutes. */
			max_duration?: number;
			/** Whether to wait for greeting before starting. */
			wait_for_greeting?: boolean;
		};
		/** Orchestration prompt for the persona (optional). */
		orchestration_prompt?: string;
		/** Personality and behavior prompt for the persona. */
		personality_prompt?: string;
		/** Array of default tools enabled for the persona. */
		default_tools?: Array<BlandaiJsonValue>;
		/** Array of pathway routing conditions for the persona. */
		pathway_conditions?: Array<{
			/** Name of the pathway condition. */
			name: string;
			/** Prompt that triggers this pathway condition. */
			prompt: string;
			/** ID of the pathway to route to. */
			pathway_id: string;
			/** Version of the pathway to use. */
			pathway_version: string;
			/** Starting node ID within the pathway. */
			start_node_id: string;
		}>;
		/** Array of knowledge base item IDs to connect to the persona. */
		kb_ids?: Array<BlandaiJsonValue>;
	};
	'personas.delete': {
		/** The unique identifier of the persona to delete. */
		persona_id: string;
		/** Force deletion even if persona is currently in use by phone numbers. When false, deletion will fail if persona is actively being used. */
		force?: boolean;
	};
	'personas.detachNumbers': {
		/** The unique identifier of the persona to detach numbers from. */
		persona_id: string;
		/** Array of E.164 formatted phone numbers to detach from this persona. Only numbers currently attached to this persona will be affected. */
		inbound_numbers: Array<string>;
	};
	'personas.get': {
		/** The unique identifier of the persona to retrieve. */
		persona_id: string;
	};
	'personas.getVersion': {
		/** The unique identifier of the persona. */
		persona_id: string;
		/** The specific version identifier to retrieve (e.g., "v1.2", "draft", "production"). */
		version_id: string;
	};
	'personas.list': {
		/** Page number for pagination. */
		page?: number;
		/** Number of personas to return per page (max 100). */
		limit?: number;
	};
	'personas.listVersions': {
		/** The unique identifier of the persona whose versions to retrieve. */
		persona_id: string;
	};
	'personas.promoteVersion': {
		/** The unique identifier of the persona whose draft version should be promoted. */
		persona_id: string;
	};
	'personas.update': {
		/** The unique identifier of the persona to update. */
		persona_id: string;
		/** Updated display name for the persona. */
		name: string;
		/** Updated role assigned to the persona. */
		role?: string;
		/** Updated description of the persona's purpose and use case. */
		description?: string;
		/** Updated array of tags to associate with the persona. */
		tags?: Array<BlandaiJsonValue>;
		/** Updated URL of the persona's profile image. */
		image_url?: string;
		/** Updated call configuration settings for the persona. */
		call_config?: {
			/** Voice identifier to use for calls. */
			voice?: string;
			/** Whether to record calls. */
			record?: boolean;
			/** Language code for the persona. */
			language?: string;
			/** Background audio setting. */
			background?: string;
			/** Maximum call duration in minutes. */
			max_duration?: number;
			/** Whether to wait for greeting before starting. */
			wait_for_greeting?: boolean;
		};
		/** Updated orchestration prompt for the persona. */
		orchestration_prompt?: string;
		/** Updated personality and behavior prompt for the persona. */
		personality_prompt?: string;
		/** Updated array of default tools enabled for the persona. */
		default_tools?: Array<BlandaiJsonValue>;
		/** Updated array of pathway routing conditions for the persona. */
		pathway_conditions?: Array<{
			/** Name of the pathway condition. */
			name: string;
			/** Prompt that triggers this pathway condition. */
			prompt: string;
			/** ID of the pathway to route to. */
			pathway_id: string;
			/** Version of the pathway to use. */
			pathway_version: string;
			/** Starting node ID within the pathway. */
			start_node_id: string;
		}>;
		/** Updated array of knowledge base item IDs to connect to the persona. */
		kb_ids?: Array<BlandaiJsonValue>;
	};
	'personas.updateNumberSettings': {
		/** The unique identifier of the persona the phone number is attached to. */
		persona_id: string;
		/** The E.164 formatted phone number to update settings for. This number must currently be attached to the specified persona. */
		phone_number: string;
		/** Persona-specific settings for this phone number. Pass `null` to clear all per-number settings and fall back to the persona's defaults. */
		persona_settings: {
			/** Override the persona's default pathway with a specific pathway for calls/messages on this number. */
			pathway_id?: string;
			/** Specific version of the pathway to use. */
			pathway_version?: number;
			/** Specific node within the pathway to start from. */
			start_node_id?: string;
		} | null;
	};
	'postCallWebhooks.create': {
		/** Array of call IDs to create and send webhooks for. Each call ID must be unique within the array. */
		call_ids: Array<string>;
		/** The URL where the webhook payloads should be sent. */
		webhook_url: string;
	};
	'postCallWebhooks.get': {
		/** The unique identifier of the call to get the webhook data for. */
		call_id: string;
	};
	'postCallWebhooks.resend': {
		/** Array of call IDs to resend webhooks for. Each call ID must be unique within the array. */
		call_ids: Array<string>;
	};
	'prompts.create': {
		/** Prompt to store. */
		prompt: string;
		/** Name of prompt you want to store as reference. */
		name?: string;
	};
	'prompts.get': {
		/** The unique identifier for the prompt you want to retrieve. */
		prompt_id: string;
	};
	'prompts.list': Record<string, never>;
	'simulationSets.create': {
		/** Scenario IDs to include. All scenario IDs must belong to your organization. */
		scenario_ids: Array<string>;
		/** Number of times to run each scenario. Must be >= 1. */
		simulations_per_scenario: number;
		/** The pathway ID. */
		pathway_id?: string;
		/** The persona ID. */
		persona_id?: string;
		/** Pathway version to test. */
		version_number?: number;
		/** Exact immutable agent version to test for every simulation in the set. Unnamed autosaves are rejected; save with autosave: false and use the new version ID. */
		agent_version_id?: string;
	};
	'simulationSets.get': {
		/** The simulation set ID. */
		id: string;
	};
	'sip.attach': {
		/** A single phone number to configure. PSTN numbers are normalized to E.164 (e.g., `+14150000000`); when bound to a trunk (`trunk_id`), non-E.164 SIP identities such as DIDs and extensions are also accepted. Use either `phone_number` or `phone_numbers`, not both. */
		phone_number?: string;
		/** An array of phone numbers or DIDs to configure (up to 100). PSTN numbers are normalized to E.164; trunk-bound numbers also accept DIDs and extensions. Use either `phone_number` or `phone_numbers`, not both. */
		phone_numbers?: Array<string>;
		/** An array of direction objects. Each specifies either `inbound` or `outbound` routing configuration. */
		directions: Array<{
			/** Set to `"outbound"`. */
			type: string;
			/** Authentication mode: `"ip"` (default) or `"register"`. When set to `"register"`, you must also provide `register_auth`. */
			auth_mode?: string;
			/** Required when `auth_mode` is `"register"`. Contains `username` (string) and `password` (string, min 8 characters). */
			register_auth?: Record<string, BlandaiJsonValue>;
			/** Your SIP provider's endpoint, as a valid SIP URI (e.g., `sip:your.provider.com`). Required for outbound unless the numbers are bound to a `trunk_id`, in which case it is inherited from the trunk. */
			sip_endpoint?: string;
			/** Custom SIP header mappings. */
			headers?: Record<string, BlandaiJsonValue>;
			/** Connection options: `port` (number), `transport` (`"udp"`, `"tcp"`, or `"tls"`), `secure_media` (boolean), `sip_username` (string), `sip_password` (string). */
			options?: Record<string, BlandaiJsonValue>;
		}>;
		/** Must be set to `"sip"`. */
		service: string;
		/** Bind the numbers to a reusable trunk. When set, outbound endpoint and authentication are inherited from the trunk (no need to repeat `sip_endpoint`/auth per number), and non-E.164 DIDs and extensions are accepted. */
		trunk_id?: string;
	};
	'sip.detach': {
		/** The phone number to detach SIP routing from. Must be in E.164 format. */
		phone_number: string;
		/** Direction(s) to remove. Each object must have a `type` field set to `"inbound"` or `"outbound"`. */
		directions: Array<BlandaiJsonValue>;
		/** Must be set to `"sip"`. */
		service: string;
	};
	'sip.discover': {
		/** The hostname or IP address of your SIP endpoint. */
		host: string;
		/** Specific port to probe. If omitted, ports 5060, 5061, and 5080 are tested. */
		port?: number;
		/** Specific transport to test: `"udp"`, `"tcp"`, or `"tls"`. If omitted, both UDP and TCP are tested. */
		transport?: string;
	};
	'sip.generatePassword': {
		/** Explicit password length, between **8 and 256**. Values outside the range are clamped. */
		length?: number;
		/** A length preset instead of an explicit value: `"standard"` (16 characters) or `"long"` (32 characters). Defaults to `"standard"` when neither `length` nor `strength` is provided. */
		strength?: string;
	};
	'sip.getConfig': {
		/** The phone number to fetch SIP configuration for. Must be in E.164 format. */
		phone_number: string;
	};
	'sip.getDiscoveryStatus': {
		/** The discovery session ID returned from `POST /v1/sip/discover`. */
		discovery_id: string;
	};
	'sip.getOutboundSetup': {
		/** Optional. If provided, includes per-number credentials (redacted) in the response. */
		phone_number?: string;
	};
	'sip.getTestCallStatus': {
		/** The call ID returned from `POST /v1/sip/test-call`. */
		call_id: string;
	};
	'sip.getTrunkHealth': {
		/** The phone number to check health for. Must be in E.164 format. */
		phone_number: string;
	};
	'sip.listCalls': {
		/** The phone number to fetch call logs for. Must be in E.164 format. */
		phone_number: string;
		/** Maximum number of calls to return. Default: 50. */
		limit?: number;
		/** Cursor for pagination. Pass the `call_id` of the last call from the previous page to fetch the next page. */
		before?: string;
	};
	'sip.listFirewallIps': Record<string, never>;
	'sip.listNumbers': Record<string, never>;
	'sip.parseDestination': {
		/** The SIP destination to parse. Accepts flexible formats — a hostname or IP (`sip.provider.com`, `203.0.113.10`), a full SIP URI (`sip:user@host:5061;transport=tls`), or shorthand (`tls://host`, `host:5061`). */
		input: string;
	};
	'sip.sendTestCall': {
		/** The phone number with an outbound SIP configuration to test. Must be in E.164 format. */
		phone_number: string;
	};
	'sip.updateConfig': {
		/** The phone number to update configuration for. Must be in E.164 format. */
		phone_number: string;
		/** The direction to update: `"inbound"` or `"outbound"`. */
		direction: string;
		/** Failover configuration: - `enabled` (boolean) — Enable/disable failover - `endpoints` (array) — Failover SIP servers, each with `host`, `port`, `transport`, and `priority` - `triggers` (array) — Conditions that trigger failover: `"unreachable"`, `"auth_failure"`, `"timeout"` - `failback`… */
		failover_config?: Record<string, BlandaiJsonValue>;
		/** Codec configuration: - `codecs` (array) — Ordered list of codec names: `"PCMU"`, `"PCMA"`, `"G.729"`, `"Opus"`, `"G.722"` - `transcode` (boolean) — Enable transcoding between codecs */
		codec_config?: Record<string, BlandaiJsonValue>;
		/** Alert configuration: - `enabled` (boolean) — Enable/disable alerts - `thresholds` — `unreachable_minutes` (number), `failure_rate_percent` (number), `failure_rate_window_minutes` (number), `response_time_ms` (number) - `channels` — `email` (boolean), `sms` (boolean), `webhook` (string, URL) */
		alert_config?: Record<string, BlandaiJsonValue>;
	};
	'sip.updateDirection': {
		/** The phone number to update. Must be in E.164 format. */
		phone_number: string;
		/** The updated direction object. Must include `type` (`"inbound"` or `"outbound"`). */
		updates: Record<string, BlandaiJsonValue>;
	};
	'sms.analyze': {
		/** The ID of the citation schema to use for extracting variables from the SMS conversation. */
		schema_id: string;
		/** The ID of the SMS conversation to analyze. */
		conversation_id: string;
	};
	'sms.clearConversation': {
		/** One of the phone numbers in the conversation. */
		to: string;
		/** The other phone number in the conversation. */
		from: string;
	};
	'sms.getA2pStatus': {
		/** The `registration_id` for the a2p registration. */
		registration_id?: string;
	};
	'sms.listMessages': {
		/** The `to` number in the conversation. This is the number you *do not* own. */
		to?: string;
		/** The `from` number in the conversation. This is the number you *do* own. **Please note any ordering of numbers will work** */
		from?: string;
	};
	'sms.listNumbers': Record<string, never>;
	'sms.registerA2p': Record<string, never>;
	'sms.send': {
		/** A unique key to prevent duplicate message sends. When provided, repeated requests with the same key will return successfully but will not send an additional message or incur extra charges. Useful for safely retrying failed requests without risk of double-sending. */
		idempotency_key?: string;
		/** The E.164 formatted phone number of the user receiving the message. */
		user_number: string;
		/** The E.164 formatted phone number used to send the message (must belong to the authenticated account). */
		agent_number: string;
		/** The content of the SMS message to send. If not passed in, the message is generated from the conversation's pathway, persona, or `objective`, or from the number's prompt. */
		agent_message?: string;
		/** The goal of this conversation, for example "Book a haircut for Tuesday afternoon and confirm the price." Replies in the conversation are generated from it instead of the number's prompt, and so is the first message when you omit `agent_message`. Up to 20,000 characters. A later send to the same… */
		objective?: string;
		/** Optional metadata to associate with the conversation or message. Used for custom routing or analytics. */
		request_data?: Record<string, BlandaiJsonValue>;
		/** Allows you to create a new conversation, archiving the existing conversation and ignores existing sms messages. */
		new_conversation?: boolean;
		/** UUID of a persona to use for this conversation. When provided, the persona's configuration is applied instead of the number's SMS config. Use `persona_version` to select which version to use. Cannot be used as a substitute for `agent_number`. The agent number must still belong to your account.… */
		persona_id?: string;
		/** Which version of the persona to use. Allowed values: `"production"` (default), `"draft"`. */
		persona_version?: string;
		/** Per-dispatch persona overrides. Takes priority over any pathway settings on the persona version or the `pathway_id` field below. */
		persona_settings?: {
			/** Override the persona's pathway for this dispatch. */
			pathway_id?: string;
			/** Specific version of the override pathway to use. */
			pathway_version?: number;
			/** Specific node to start from within the override pathway. */
			start_node_id?: string;
		};
		/** ID of the pathway to use for generating the SMS response. If `persona_id` is provided, this is used as a pathway override within the persona context (lower priority than `persona_settings`). On a number attached to a V2 agent, replies run the agent, not this pathway. If this pathway has a… */
		pathway_id?: string;
		/** Version of the pathway to use. */
		pathway_version?: number;
		/** ID of the specific node within the pathway to start from. */
		start_node_id?: string;
		/** This overrides the webhook for the conversation, instead of using the webhook attached to the phone number. */
		webhook?: string;
		/** Custom metadata to attach to the conversation. This data is returned in all webhook payloads (message and status webhooks), making it useful for correlating conversations with your internal systems. */
		metadata?: Record<string, BlandaiJsonValue>;
		/** An array of outcome IDs to run when the conversation ends. If omitted, the outcomes configured on the SMS number are used. If provided, overrides the number's configuration. See [Outcomes](https://docs.bland.ai/tutorials/outcomes) for details. Not applied on a conversation that runs a V2 agent:… */
		disposition_ids?: Array<string>;
		/** An array of citation schema IDs to extract when the conversation ends. If omitted, the citation schemas configured on the SMS number are used. If provided, overrides the number's configuration. See [Citations](https://docs.bland.ai/enterprise-features/citations) for details. Not applied on a… */
		citation_schema_ids?: Array<string>;
		/** The channel to send the message on. Defaults to "sms". Allowed values: "sms", "whatsapp", "imessage". For numbers provisioned for iMessage, the channel is auto-derived from the number's configuration, so you don't need to set this explicitly. See… */
		channel?: string;
		/** The Twilio SID of the content to send, usually in HXXXX format. */
		content_sid?: string;
		/** The variables to send with the content. Example: */
		content_variables?: Record<string, BlandaiJsonValue>;
		/** Per-conversation timeout override, in seconds. When the user goes silent for this long after an agent message, the timeout flow fires (warning message and/or conversation end). Takes priority over the `time_out` on the number's sms_config/whatsapp_config. Persists on the conversation, so… */
		time_out?: number;
		/** Per-conversation override for the message sent when the timeout fires. Takes priority over `timeout_message` on sms_config/whatsapp_config. */
		timeout_message?: string;
		/** Per-conversation override for how long, in seconds, to wait before sending the warning message. Must be less than `time_out`; the request is rejected with `INVALID_TIMEOUT_CONFIG` otherwise. Takes priority over `warning_time` on sms_config/whatsapp_config. */
		warning_time?: number;
		/** Per-conversation override for the warning message sent at `warning_time`. Takes priority over `warning_message` on sms_config/whatsapp_config. */
		warning_message?: string;
	};
	'sms.sendBatch': {
		/** The ID of a previously uploaded CSV file containing recipient phone numbers. The file must have been uploaded with `file_type: "batches"`. See [Before You Begin](#before-you-begin-upload-your-csv) above. */
		file_id: string;
		/** Default SMS parameters applied to every message in the batch. */
		global: {
			/** The E.164 formatted phone number to send messages from. Must be an SMS-enabled inbound number configured on your account. */
			agent_number: string;
			/** The initial outbound message to send to each recipient. If omitted, the pathway configured on the number will handle the opening message. */
			agent_message?: string;
			/** Default request data to associate with each conversation. Per-recipient `request_data` from the CSV is merged on top of this, with recipient values taking precedence. */
			request_data?: Record<string, BlandaiJsonValue>;
			/** Custom metadata to attach to each conversation. Returned in all webhook payloads for correlating conversations with your internal systems. */
			metadata?: Record<string, BlandaiJsonValue>;
			/** An array of outcome IDs to run when each conversation ends. If omitted, the outcomes configured on the SMS number are used. See Outcomes. */
			disposition_ids?: Array<string>;
			/** An array of citation schema IDs to extract when each conversation ends. If omitted, the citation schemas configured on the SMS number are used. See Citations. */
			citation_schema_ids?: Array<string>;
		};
		/** Maps column names in your CSV to SMS send parameter names. Use this when your CSV column names don't match the expected field names. Use this to map non-phone columns to `request_data` or other SMS parameters. **Note:** `phone_number` cannot be used as a target. The phone number column in your… */
		column_mapping?: Record<string, BlandaiJsonValue>;
	};
	'sms.updateConfig': {
		/** The E.164 formatted phone number to update (must belong to the authenticated user). */
		phone_number: string;
		/** When the agent sends a response, we’ll send the message details in a POST request to the URL you specify here, along with chat history. */
		webhook?: string;
		/** Request data fields are available to the AI agent during the call when referenced in the associated pathway or task. */
		request_data?: Record<string, BlandaiJsonValue> | Array<BlandaiJsonValue>;
		/** Maximum time to wait for a user response, in seconds, before the timeout flow fires. Default is no timeout. Can be overridden per-conversation via `/v1/sms/send` or `/v1/sms/create`. */
		time_out?: number;
		/** What to do when the timeout fires. Allowed values depend on your configuration (e.g. `"send_sms"` to send `timeout_message`). */
		timeout_action?: string;
		/** Message sent when the timeout fires. Can be overridden per-conversation via `/v1/sms/send` or `/v1/sms/create`. */
		timeout_message?: string;
		/** Seconds to wait before sending the warning message. Must be less than `time_out`, otherwise the update is rejected. Can be overridden per-conversation via `/v1/sms/send` or `/v1/sms/create`. */
		warning_time?: number;
		/** Message sent at `warning_time`. Can be overridden per-conversation via `/v1/sms/send` or `/v1/sms/create`. */
		warning_message?: string;
		/** Twilio Messaging Service SID, if set. */
		messaging_service_sid?: string;
		/** Assistant system prompt or conversational goal. */
		objective?: string;
		/** List of tools available to the assistant. */
		tools?: Array<BlandaiJsonValue>;
		/** The model’s temperature setting, controlling creativity. */
		temperature?: number;
		/** The ID of the linked conversational pathway (if any). */
		pathway_id?: string;
		/** The specific version of the pathway to use. */
		pathway_version?: string;
		/** Entry point node ID for the pathway. */
		start_node_id?: string;
		/** When `true`, a new conversation is automatically started if the user texts after the current conversation has ended. When `false`, subsequent messages are stored in the ended conversation without triggering a new reply. */
		restart_after_end_call?: boolean;
		/** The timezone used for time-based variables in the conversation (e.g. `"America/New_York"`). */
		timezone?: string;
		/** Custom prompt used to generate a conversation summary when the conversation ends. When set, an AI-generated summary is included in the status webhook and stored on the conversation. */
		summary_prompt?: string;
		/** An array of outcome IDs to run when conversations end on this number. See [Outcomes](https://docs.bland.ai/tutorials/outcomes). */
		disposition_ids?: Array<string>;
		/** An array of citation schema IDs to extract when conversations end on this number. See [Citations](https://docs.bland.ai/enterprise-features/citations). */
		citation_schema_ids?: Array<string>;
		/** For SMS, true enables inbound auto-replies; false stores incoming messages without replying. Omit to keep the setting. REST callers can target WhatsApp with `channel="whatsapp"`; the `update_sms_number_config` MCP tool cannot target WhatsApp. iMessage (including Linq numbers) ignores this field… */
		auto_reply_enabled?: boolean;
	};
	'sms.updateNumber': {
		/** The phone number to update. */
		phone_number?: string;
		/** The channel whose configuration to update. Defaults to `"sms"`. Allowed values: `"sms"`, `"whatsapp"`, `"imessage"`. For numbers provisioned for iMessage, the channel is auto-derived from the number's configuration, so you don't have to pass it. See… */
		channel?: string;
		/** The prompt for the AI to use when replying. */
		prompt?: string;
		/** Pass in an array of strings, that if present, the AI should not respond to. Set to `null` to disable. */
		ignore_keywords?: Array<BlandaiJsonValue>;
		/** The temperature for prompt and underlying model. */
		temperature?: number;
	};
	'sms.updateWebhook': {
		/** The phone number to update. */
		phone_number?: string;
		/** The webhook URL to receive SMS events. Webhooks fire for incoming messages, outgoing agent responses, and conversation status changes (ended, timeout, opt-out, read receipts). */
		webhook?: string;
	};
	'smsConversations.create': {
		/** The E.164 formatted phone number of the user in the conversation. */
		user_number: string;
		/** The E.164 formatted phone number used by the agent (must belong to the authenticated account). */
		agent_number: string;
		/** The content of the message to be stored in the conversation history. */
		message: string;
		/** Twilio message SID for tracking and correlation purposes. A request without it fails with `400` and error code `MISSING_REQUIRED_FIELDS`. */
		message_sid: string;
		/** The UUID of the current pathway being used in this conversation. On a number attached to a V2 agent, replies run the agent, not this pathway. */
		curr_pathway_id?: string;
		/** The specific version of the pathway to use (e.g., "latest", "v1.0"). */
		curr_pathway_version?: string;
		/** The ID of the current node in the conversational pathway where this conversation is positioned. */
		current_node_id?: string;
		/** Optional metadata to associate with the conversation. Used for custom routing or analytics. */
		request_data?: Record<string, BlandaiJsonValue>;
		/** When set to true, forces creation of a new conversation, archiving any existing active conversation between these numbers. */
		new_conversation?: boolean;
		/** Specifies who sent this message. Allowed values: "USER" or "AGENT". Defaults to "USER" if not specified. */
		sender?: string;
		/** Per-conversation timeout override, in seconds. When the user goes silent for this long after an agent message, the timeout flow fires (warning message and/or conversation end). Takes priority over the `time_out` on the number's sms_config/whatsapp_config. Persists on the conversation, so… */
		time_out?: number;
		/** Per-conversation override for the message sent when the timeout fires. Takes priority over `timeout_message` on sms_config/whatsapp_config. */
		timeout_message?: string;
		/** Per-conversation override for how long, in seconds, to wait before sending the warning message. Must be less than `time_out`; the request is rejected with `INVALID_TIMEOUT_CONFIG` otherwise. Takes priority over `warning_time` on sms_config/whatsapp_config. */
		warning_time?: number;
		/** Per-conversation override for the warning message sent at `warning_time`. Takes priority over `warning_message` on sms_config/whatsapp_config. */
		warning_message?: string;
	};
	'smsConversations.delete': {
		/** The ID of the conversation to delete. */
		id: string;
	};
	'smsConversations.deleteMessages': {
		/** The ID of the conversation deleted. */
		id: string;
		/** The ID of the conversation containing the messages to clear. */
		conversation_id: string;
		/** A nonempty list of message IDs to mark as cleared in this conversation. */
		message_ids: Array<string>;
	};
	'smsConversations.end': {
		/** The conversation to end. */
		conversation_id: string;
		/** Surfaced as `status_reason` on the `ended` webhook. Max 500 characters. Defaults to "Conversation ended by the human rep" when a handoff was active, otherwise "Conversation ended via API". */
		reason?: string;
		/** Who ended the thread, for the audit trail. */
		actor?: string;
	};
	'smsConversations.get': {
		/** The unique ID of the conversation to retrieve. */
		id: string;
	};
	'smsConversations.getWebhook': {
		/** The unique ID of the conversation to retrieve webhook logs for. */
		conversationId: string;
	};
	'smsConversations.handOff': {
		/** The conversation to hand off. */
		conversation_id: string;
		/** Why the thread was handed off. Returned as `reason` on the `human_handoff` status webhook and shown in the dashboard. */
		reason?: string;
		/** Free-form data about the handoff (rep id, ticket, lane, and so on). Merged into `metadata.human_handoff` on every webhook for this conversation while the handoff is active. */
		metadata?: Record<string, BlandaiJsonValue>;
		/** Who took the thread, for the audit trail (an email, a rep id). */
		actor?: string;
		/** Replace the conversation's webhook URL at handoff time, for example to route relayed messages to your live-agent service. */
		webhook?: string;
		/** E.164 number to text a heads-up to, from the agent number, with the conversation ID and reason. */
		notify_number?: string;
	};
	'smsConversations.list': {
		/** The number of conversations to return, from `0` to `1000`. Defaults to `1000`. */
		limit?: number;
		/** The number of conversations to skip before the first one returned. Use it with `limit` to page through results. Defaults to `0`. */
		from?: number;
		/** Field to sort by. Allowed values: `created_at`, `updated_at`, `last_message_at`, `message_count`. Defaults to `created_at`. */
		sort_by?: string;
		/** Sort in ascending order when `true`. Defaults to `false` (newest first). */
		ascending?: boolean;
		/** A JSON-encoded array of filter objects. Each object should contain: - `field`: one of `created_at`, `updated_at`, `user_number`, `agent_number`, `is_active`, `message_count`, `variables`, `current_node_id`, `curr_pathway_id`, `curr_pathway_version`, `timed_out_at`, `agent_id`, `agent` -… */
		filters?: Array<Record<string, BlandaiJsonValue>>;
	};
	'smsConversations.resume': {
		/** The conversation to resume. */
		conversation_id: string;
		/** Pathway node to continue from. */
		node_id?: string;
		/** A fixed message to send from the agent as it takes the thread back. Cannot be combined with `generate_reply`. */
		message?: string;
		/** Have the agent generate and send its next turn immediately from the current (or `node_id`) node, rather than waiting for the user to text. */
		generate_reply?: boolean;
		/** Who returned the thread, for the audit trail. */
		actor?: string;
	};
	'smsConversations.sendMessage': {
		/** Safe retries: repeated requests with the same key do not send a second message. */
		idempotency_key?: string;
		/** The conversation to send on. */
		conversation_id: string;
		/** The text to send. Up to 1600 characters. */
		message: string;
		/** `"HUMAN"` (default) attributes the message to a human rep in the transcript and webhooks. `"AGENT"` attributes it to the agent, the same as `agent_message` on Send SMS. */
		sender?: string;
	};
	'smsConversations.update': {
		/** The unique identifier of the SMS conversation to update. */
		conversation_id: string;
		/** The unique identifier of the SMS conversation to update. */
		id: string;
		/** Sets the active status of the conversation. When set to `false`, the conversation will be marked as inactive. */
		is_active?: boolean;
	};
	'testAnalytics.get': {
		/** The pathway ID. */
		pathwayId: string;
		/** Number of days to look back. Maximum value is 365. */
		days?: number;
	};
	'testAnalytics.getEnhanced': {
		/** The pathway ID. */
		pathwayId: string;
		/** Number of days to look back. Maximum value is 365. */
		days?: number;
	};
	'testRuns.analyze': {
		/** The run ID to analyze. */
		id: string;
	};
	'testRuns.get': {
		/** The unique identifier of the test run. */
		id: string;
	};
	'testRuns.list': {
		/** Filter runs by scenario ID. */
		scenario_id?: string;
		/** Filter runs by pathway ID. */
		pathway_id?: string;
		/** Filter runs by persona ID. */
		persona_id?: string;
		/** Filter runs by batch ID. */
		batch_id?: string;
		/** Filter runs by status. Possible values: `PENDING`, `RUNNING`, `PASSED`, `FAILED`, `ERROR`, `CANCELLED`. */
		status?: string;
		/** Maximum number of results to return. Must be between 1 and 100. */
		limit?: number;
		/** Offset for pagination. Use in combination with `limit` to page through results. */
		offset?: number;
	};
	'testScenarios.create': {
		/** The pathway to test. Exactly one of `pathway_id`, `persona_id`, or `agent_id` is required. */
		pathway_id?: string;
		/** The persona to test. Exactly one of `pathway_id`, `persona_id`, or `agent_id` is required. */
		persona_id?: string;
		/** Name of the scenario. Must be unique within the pathway/persona. */
		name: string;
		/** Description of what the scenario tests. */
		description?: string;
		/** One of: `CUSTOM`, `VOICEMAIL`, `VOICEMAIL_SCREENER`, `ANGRY_CALLER`, `BELLIGERENT_CALLER`, `CONFUSED_CALLER`, `CALL_SCREENER`, `HAPPY_PATH`, `EDGE_CASE`. Default: CUSTOM. */
		category?: string;
		/** One of: `AGENT`, `REPLAY`, `HISTORICAL`. Default: AGENT. */
		scenario_type?: string;
		/** Prompt instructing the simulated caller how to behave. */
		tester_persona_prompt?: string;
		/** Display name for the tester persona. */
		tester_persona_name?: string;
		/** Max conversation turns before the test ends. Maximum value is 50. Default: 20. */
		max_turns?: number;
		/** Custom request data to pass to the pathway (e.g., variables). */
		request_data?: Record<string, BlandaiJsonValue>;
		/** ID of the pathway node where the simulated conversation should begin. Use this to test a specific branch of a pathway without rewiring the flow. When omitted (or `null`), the test runs from the pathway's default start node. If the ID does not match a node in the current pathway version, the run… */
		start_node_id?: string;
		/** Enable Bland Tone naturalness scoring. Default: false. */
		bland_tone_enabled?: boolean;
		/** If true, this scenario must pass before the pathway can be promoted to production. Default: false. */
		is_required_for_promotion?: boolean;
		/** Pre-seeded messages for `REPLAY` scenarios. */
		input_messages?: Array<BlandaiJsonValue>;
		/** Additional instructions for test execution. */
		advanced_instructions?: string;
		/** Arbitrary metadata to attach to the scenario. */
		metadata?: Record<string, BlandaiJsonValue>;
		/** Array of assertion definitions. */
		assertions?: Array<{
			/** The assertion type. One of: `LLM_JUDGE`, `BLAND_TONE`, `VARIABLE_EXTRACTED`, `NODE_REACHED`, `NODES_VISITED`, `WEBHOOK_TRIGGERED`, `REGEX_MATCH`, `STRING_CHECK`, `CUSTOM_LLM`, `TRAVERSAL_MATCH`. */
			type: string;
			/** Type-specific configuration for the assertion. */
			config: Record<string, BlandaiJsonValue>;
			/** Display name for the assertion. */
			name?: string;
			/** Whether this assertion must pass for the scenario to pass. Default: true. */
			is_required?: boolean;
			/** Weight of this assertion in the overall score. Default: 1.0. */
			weight?: number;
			/** Order in which the assertion is evaluated. */
			order?: number;
		}>;
		/** The agent to test. Exactly one of `pathway_id`, `persona_id`, or `agent_id` is required. A simulation set with `agent_version_id` accepts only scenarios owned by that agent. */
		agent_id?: string;
	};
	'testScenarios.delete': {
		/** The scenario ID. */
		id: string;
	};
	'testScenarios.generateFromCall': {
		/** The ID of the historical call to generate a scenario from. The call transcript will be analyzed by AI to extract a realistic test scenario. */
		call_id: string;
		/** The pathway to bind the generated scenario to. One of `pathway_id`, `persona_id`, or `agent_id` is required. */
		pathway_id?: string;
		/** The persona to bind the generated scenario to. One of `pathway_id`, `persona_id`, or `agent_id` is required. */
		persona_id?: string;
		/** The agent to bind the generated scenario to. One of `pathway_id`, `persona_id`, or `agent_id` is required. */
		agent_id?: string;
	};
	'testScenarios.get': {
		/** The scenario ID. */
		id: string;
	};
	'testScenarios.getBatch': {
		/** The unique identifier of the test batch. */
		id: string;
	};
	'testScenarios.list': {
		/** Filter by pathway ID. */
		pathway_id?: string;
		/** Filter by persona ID. */
		persona_id?: string;
		/** Filter by scenario category. */
		category?: string;
		/** Filter by enabled status. Pass `"true"` or `"false"`. */
		enabled?: string;
	};
	'testScenarios.run': {
		/** The scenario ID to run. */
		id: string;
		/** Pathway version to test. Defaults to the current production version. */
		version_number?: number;
		/** Override the scenario's `request_data` for this run. Any keys provided here will replace the corresponding keys in the scenario's default request data. */
		request_data_override?: Record<string, BlandaiJsonValue>;
		/** URL to receive a webhook when the run completes. The webhook payload will include the full run result. */
		webhook_url?: string;
	};
	'testScenarios.runBatch': {
		/** Array of scenario IDs to run. All scenario IDs must belong to your organization. */
		scenario_ids: Array<string>;
		/** Pathway version to test. Defaults to the current production version. */
		version_number?: number;
		/** URL to receive a webhook when the entire batch completes. The webhook payload will include the batch result summary. */
		webhook_url?: string;
	};
	'testScenarios.update': {
		/** The scenario ID. */
		id: string;
		/** Name of the scenario. Must be unique within the pathway/persona. */
		name?: string;
		/** Description of what the scenario tests. */
		description?: string;
		/** One of: `CUSTOM`, `VOICEMAIL`, `VOICEMAIL_SCREENER`, `ANGRY_CALLER`, `BELLIGERENT_CALLER`, `CONFUSED_CALLER`, `CALL_SCREENER`, `HAPPY_PATH`, `EDGE_CASE`. */
		category?: string;
		/** One of: `AGENT`, `REPLAY`, `HISTORICAL`. */
		scenario_type?: string;
		/** Prompt instructing the simulated caller how to behave. */
		tester_persona_prompt?: string;
		/** Display name for the tester persona. */
		tester_persona_name?: string;
		/** Max conversation turns before the test ends. Maximum value is 50. */
		max_turns?: number;
		/** Custom request data to pass to the pathway (e.g., variables). */
		request_data?: Record<string, BlandaiJsonValue>;
		/** ID of the pathway node where the simulated conversation should begin. Use this to test a specific branch of a pathway without rewiring the flow. Set to `null` to fall back to the pathway's default start node. If the ID does not match a node in the current pathway version, the run fails with an… */
		start_node_id?: string | null;
		/** Enable Bland Tone naturalness scoring. */
		bland_tone_enabled?: boolean;
		/** If true, this scenario must pass before the pathway can be promoted to production. */
		is_required_for_promotion?: boolean;
		/** Whether the scenario is enabled. */
		enabled?: boolean;
		/** Pre-seeded messages for `REPLAY` scenarios. */
		input_messages?: Array<BlandaiJsonValue>;
		/** Additional instructions for test execution. */
		advanced_instructions?: string;
		/** Arbitrary metadata to attach to the scenario. */
		metadata?: Record<string, BlandaiJsonValue>;
		/** Array of assertion definitions. If provided, replaces all existing assertions. */
		assertions?: Array<{
			/** The assertion type. One of: `LLM_JUDGE`, `BLAND_TONE`, `VARIABLE_EXTRACTED`, `NODE_REACHED`, `NODES_VISITED`, `WEBHOOK_TRIGGERED`, `REGEX_MATCH`, `STRING_CHECK`, `CUSTOM_LLM`, `TRAVERSAL_MATCH`. */
			type: string;
			/** Type-specific configuration for the assertion. */
			config: Record<string, BlandaiJsonValue>;
			/** Display name for the assertion. */
			name?: string;
			/** Whether this assertion must pass for the scenario to pass. Default: true. */
			is_required?: boolean;
			/** Weight of this assertion in the overall score. Default: 1.0. */
			weight?: number;
			/** Order in which the assertion is evaluated. */
			order?: number;
		}>;
	};
	'testTemplates.clone': {
		/** The template ID to clone. */
		id: string;
		/** The pathway to bind the cloned scenario to. Exactly one of `pathway_id`, `persona_id`, or `agent_id` is required. */
		pathway_id?: string;
		/** The persona to bind the cloned scenario to. Exactly one of `pathway_id`, `persona_id`, or `agent_id` is required. */
		persona_id?: string;
		/** Override the template name. Defaults to the template's original name. */
		name?: string;
		/** Override the template description. */
		description?: string;
		/** Override the tester persona prompt that drives the simulated caller's behavior. */
		tester_persona_prompt?: string;
		/** Override the maximum number of conversational turns before the test ends. */
		max_turns?: number;
		/** Override the request data passed to the agent during the test call. */
		request_data?: Record<string, BlandaiJsonValue>;
		/** Override the starting node for pathway-based scenarios. */
		start_node_id?: string;
		/** Override the Bland Tone setting for the test call. */
		bland_tone_enabled?: boolean;
		/** Whether to require this scenario to pass before a pathway can be promoted. Default `false`. */
		is_required_for_promotion?: boolean;
		/** The agent to bind the cloned scenario to. Exactly one of `pathway_id`, `persona_id`, or `agent_id` is required. */
		agent_id?: string;
	};
	'testTemplates.list': {
		/** Filter by category (e.g., `VOICEMAIL`, `ANGRY_CALLER`, `HAPPY_PATH`, `EDGE_CASE`, `TRANSFER`). */
		category?: string;
	};
	'tools.create': {
		/** The name the AI will see when deciding to use this tool. Must be at least 1 character. Avoid names that conflict with reserved internal tools: `input`, `speak`, `transfer`, `switch`, `wait`, `finish`, `press`, `button`, `say`, `pause`, `record`, `play`, `dial`, `hang`. */
		name: string;
		/** Description of what the tool does. Shown to the AI to help it decide when to use this tool. */
		description: string;
		/** The integration key to use. Must be one of: `bland-sms`, `custom-code`, `slack`, `salesforce`, `rest_api`, `hubspot`, `calendly`, `cal-com-v2`, `notion`. */
		integration: string;
		/** The action key to invoke within the integration. To discover available action keys, call `GET /v1/integrations/{integration}/actions`. Returns `400 ACTION_NOT_FOUND` with the list of valid actions if the key is invalid. */
		action: string;
		/** Must be a valid OpenAI function calling parameter schema. Defines the parameters the AI will fill in when invoking this tool. */
		input_schema?: Record<string, BlandaiJsonValue>;
		/** Request body template sent to the integration. Supports prompt variables from `input_schema` (e.g. `"{{input.channel}}"`). */
		body?: string | Record<string, BlandaiJsonValue>;
		/** Text the AI says aloud while executing this tool (e.g. `"One moment while I send that message."`). */
		speech?: string;
		/** Maximum time in milliseconds to wait for the integration to respond. Minimum `1000`, maximum `60000`. */
		timeout?: number;
		/** Whether to cache the tool's response. Accepts `true`, `false`, `"true"`, or `"false"`. */
		cache?: boolean;
		/** Defines which fields to extract from the integration response and make available as prompt variables. */
		response_data?: Array<{
			/** Variable name to assign the extracted value. */
			name: string;
			/** JSON path to the value in the response (e.g. `"$.message_id"`). */
			data: string;
			/** Optional description of what this data represents. */
			context?: string;
		}>;
		/** Number of times to retry the tool on failure. Minimum `0`, maximum `4`. */
		max_retries?: number;
		/** Seconds to wait between retries. Minimum `1`, maximum `30`. */
		cooldown?: number;
		/** UUID of a connected resource (e.g. a Slack workspace or Salesforce org) to scope this tool to. The resource must be active and belong to your account. Returns `404` if the ID is invalid or inactive. To list available resource IDs for an integration, call `GET… */
		resource_id?: string;
		/** Whether this tool is publicly visible. Defaults to `false`. */
		public?: boolean;
		/** Optional human-readable label for this tool. */
		label?: string;
	};
	'tools.getLogStats': {
		/** Comma-separated list of fields to group results by. Supported values: `integration`, `action`, `status`, `tool_id`, `resource_id`, `error_type`, `date`. Example: `group_by=integration,status` */
		group_by?: string;
		/** Comma-separated list of metrics to compute. Use `"count"` for total execution count, or `"field:avg"` for averages. Supported aggregate fields: `execution_time_ms`, `input_size_kb`, `output_size_kb`. Defaults to `"count"`. Example: `metrics=count,execution_time_ms:avg` */
		metrics?: string;
		/** Preset time period. Allowed values: `"today"`, `"week"`, `"month"`. Overridden by `start_date`/`end_date` if both are provided. */
		period?: string;
		/** Start of the date range (ISO 8601). Maximum range is 90 days from `end_date`. */
		start_date?: string;
		/** End of the date range (ISO 8601). Maximum range is 90 days from `start_date`. */
		end_date?: string;
		/** Filter stats to a specific tool ID. */
		tool_id?: string;
		/** Filter stats to a specific resource ID. */
		resource_id?: string;
		/** Filter by integration key. */
		integration?: string;
		/** Filter by action name. */
		action?: string;
		/** Filter by execution status. Allowed values: `"success"`, `"error"`. */
		status?: string;
		/** Filter by error type. */
		error_type?: string;
		/** Filter to a specific call ID. */
		call_id?: string;
		/** Maximum number of groups to return. Minimum `1`, maximum `1000`. Defaults to `50`. */
		limit?: number;
	};
	'tools.list': {
		/** Page number for pagination. Minimum `1`. Defaults to `1`. */
		page?: number;
		/** Number of results per page. Minimum `1`, maximum `1000`. Defaults to `50`. */
		limit?: number;
		/** Filter results by searching the tool's `name` and `description` fields. */
		search?: string;
		/** Field to sort results by. Currently only `"created_at"` is supported. */
		orderBy?: string;
		/** Sort direction. Allowed values: `"asc"`, `"desc"`. Defaults to `"desc"`. */
		orderDirection?: string;
	};
	'tools.listLogs': {
		/** Page number. Defaults to `1`. */
		page?: number;
		/** Results per page. Maximum `100`. Defaults to `50`. */
		pageSize?: number;
		/** Filter logs by a specific tool ID. */
		tool_id?: string;
		/** Filter logs by a specific resource ID. */
		resource_id?: string;
		/** Filter logs by integration key (e.g. `"slack"`). */
		integration?: string;
		/** Filter logs by action name. */
		action?: string;
		/** Filter by execution status. Allowed values: `"success"`, `"error"`. */
		status?: string;
		/** Filter logs by the call ID that triggered the tool execution. */
		call_id?: string;
		/** Filter logs by error type (only applies to failed executions). */
		error_type?: string;
		/** ISO 8601 date string. Only return logs created after this timestamp. */
		created_after?: string;
		/** ISO 8601 date string. Only return logs created before this timestamp. */
		created_before?: string;
		/** Only return logs where execution time is greater than this value (in ms). */
		execution_time_ms_gt?: number;
		/** Only return logs where execution time is less than this value (in ms). */
		execution_time_ms_lt?: number;
		/** Only return logs where input payload size is greater than this value (in KB). */
		input_size_kb_gt?: number;
		/** Only return logs where input payload size is less than this value (in KB). */
		input_size_kb_lt?: number;
		/** Only return logs where output payload size is greater than this value (in KB). */
		output_size_kb_gt?: number;
		/** Only return logs where output payload size is less than this value (in KB). */
		output_size_kb_lt?: number;
	};
	'tools.update': {
		/** The unique identifier of the tool to update. */
		tool_id: string;
		/** The name the AI will see when deciding to use this tool. */
		name?: string;
		/** Description of what the tool does. */
		description?: string;
		/** The integration key to update. Must be one of: `bland-sms`, `custom-code`, `slack`, `salesforce`, `rest_api`, `hubspot`, `calendly`, `cal-com-v2`, `notion`. */
		integration?: string;
		/** The action key to invoke within the integration. To discover available action keys, call `GET /v1/integrations/{integration}/actions`. Returns `400 ACTION_NOT_FOUND` with the list of valid actions if the key is invalid. */
		action?: string;
		/** Must be a valid OpenAI function calling parameter schema. Defines the parameters the AI will fill in when invoking this tool. */
		input_schema?: Record<string, BlandaiJsonValue>;
		/** Request body template sent to the integration. */
		body?: string | Record<string, BlandaiJsonValue>;
		/** Text the AI says aloud while executing this tool. */
		speech?: string;
		/** Maximum time in milliseconds to wait for the integration. Minimum `1000`, maximum `60000`. */
		timeout?: number;
		/** Whether to cache the tool's response. */
		cache?: boolean;
		/** Defines which fields to extract from the integration response. */
		response_data?: Array<{
			/** Variable name to assign the extracted value. */
			name: string;
			/** JSON path to the value in the response. */
			data: string;
			/** Optional description of what this data represents. */
			context?: string;
		}>;
		/** Number of times to retry the tool on failure. Minimum `0`, maximum `4`. */
		max_retries?: number;
		/** Seconds to wait between retries. Minimum `1`, maximum `30`. */
		cooldown?: number;
		/** UUID of a connected resource (e.g. a Slack workspace or Salesforce org) to scope this tool to. The resource must be active and belong to your account. Returns `404` if the ID is invalid or inactive. To list available resource IDs for an integration, call `GET… */
		resource_id?: string;
		/** Whether this tool is publicly visible. */
		public?: boolean;
		/** Human-readable label for this tool. */
		label?: string;
	};
	'tornado.cancel': {
		/** The tornado session ID. */
		id: string;
	};
	'tornado.getActive': {
		/** Filter by pathway. Either `pathway_id` or `persona_id` is required. */
		pathway_id?: string;
		/** Filter by persona. Either `pathway_id` or `persona_id` is required. */
		persona_id?: string;
	};
	'tornado.getStatus': {
		/** The tornado session ID. */
		id: string;
	};
	'tornado.start': {
		/** The pathway to fix. */
		pathway_id: string;
		/** The persona ID. */
		persona_id?: string;
		/** Specific scenarios to test. If omitted, runs all enabled scenarios for the pathway. Maximum 50 scenarios. */
		scenario_ids?: Array<string>;
		/** Pathway version to start from. */
		version_number?: number;
		/** Maximum fix iterations. Default `5`. */
		max_iterations?: number;
		/** Timeout in milliseconds. Default `900000` (15 minutes). */
		timeout_ms?: number;
	};
	'translationSessions.create': {
		/** Language the inbound audio is spoken in. Supported codes: `en`, `es`, `fr`, `de`, `it`, `pt`, `nl`, `pl`, `sv`, `fi`, `da`, `cs`, `el`, `ro`, `ru`, `tr`, `ar`, `hi`, `id`, `tl`, `zh`, `ja`, `ko` */
		source_language: string;
		/** Language to translate into. Same supported codes as `source_language`. */
		target_language: string;
		/** UUID of a Bland voice to use for the translated speech. Must belong to your organization. Defaults to a standard voice for the target language. */
		voice_id?: string;
		/** Wire format for audio on the WebSocket. One of: `pcm16` — raw PCM-16 little-endian binary frames `twilio_ulaw` — Twilio Media Streams JSON envelopes carrying 8kHz μ-law audio, for direct interop with Twilio ` ` Default: pcm16. */
		audio_protocol?: string;
		/** Sample rate of the audio you will send, in Hz. `pcm16` mode only — integer between `8000` and `48000`. `16000` is recommended. Do not set this for `twilio_ulaw` (Twilio audio is always 8kHz). Default: 16000. */
		sample_rate?: number;
		/** Maximum session length in seconds, between `30` and `1800`. The session ends automatically when this limit is reached. Default: 1800. */
		max_duration_seconds?: number;
	};
	'translationSessions.end': {
		/** The session UUID returned by `POST /v1/translation/sessions` */
		session_id: string;
		/** Optional context (max 200 characters) recorded with the session's `end_reason` as `api_terminated:<reason>`. */
		reason?: string;
	};
	'translationSessions.get': {
		/** The session UUID returned by `POST /v1/translation/sessions` */
		session_id: string;
	};
	'triage.createCategory': {
		/** Category name. 1-64 characters. Case is preserved. */
		name: string;
	};
	'triage.listAgents': {
		/** Number of agents to return. Minimum 1, maximum 100. */
		limit?: number;
		/** Opaque cursor returned as `next_cursor` from a previous page. */
		cursor?: string;
	};
	'triage.listCategories': {
		/** Number of categories to return. Minimum 1, maximum 100. */
		limit?: number;
		/** Opaque cursor returned as `next_cursor` from a previous page. For categories, this is the name of the last item from the previous page. */
		cursor?: string;
	};
	'triage.listFlagTypes': {
		/** Number of types to return. Minimum 1, maximum 100. */
		limit?: number;
		/** Opaque cursor returned as `next_cursor` from a previous page. */
		cursor?: string;
	};
	'triageIssues.addComment': {
		/** Internal UUID of the issue. */
		id: string;
		/** Comment body. 1-4000 characters. Include `@norm` anywhere in the body to also dispatch a Norm investigation. */
		detail: string;
		/** Optional array of resource link IDs (from [List Resources](https://docs.bland.ai/api-v1/get/triage-issues-id-resources)) to attach to this comment as inline references. The dashboard renders these as chips alongside the comment. */
		resource_link_ids?: Array<string>;
	};
	'triageIssues.addFlag': {
		/** Internal UUID of the issue. */
		id: string;
		/** ID of the attached call this flag points at. Must already be attached as a resource on this issue. */
		call_id: string;
		/** Flag type. Free-form, but normalized to lower_snake_case before storage. Reusing a type increments its `usage_count` in [List Flag Types](https://docs.bland.ai/api-v1/get/triage-flag-types). */
		type: string;
		/** Free-text note explaining why this moment was flagged. 1-4000 characters. */
		note?: string;
		/** ID of the pathway node the flag is attached to, if known. */
		node_id?: string;
		/** Display name of the pathway node, captured at flag time so the dashboard can render the node name even if the pathway later changes. */
		node_name?: string;
		/** Zero-based index of the message turn in the call transcript that this flag points at. */
		message_index?: number;
		/** Verbatim text of the flagged message, captured at flag time. */
		message_text?: string;
	};
	'triageIssues.addRelation': {
		/** Internal UUID of the source issue. */
		id: string;
		/** Internal UUID of the target issue. */
		related_issue_id: string;
		/** Relationship type. Must be one of: - `related_to` - `blocks` - `duplicate_of` */
		relation_type: string;
	};
	'triageIssues.attachCall': {
		/** Internal UUID of the issue. */
		id: string;
		/** The `call_id` returned by [Send Call](https://docs.bland.ai/api-v1/post/calls). */
		call_id: string;
	};
	'triageIssues.attachResource': {
		/** Internal UUID of the issue. */
		id: string;
		/** Type of resource to attach. One of `call`, `sms_conversation`, or `file`. */
		resource_type: string;
		/** ID of the resource. For calls, this is the `call_id` returned by [Send Call](https://docs.bland.ai/api-v1/post/calls). */
		resource_id: string;
	};
	'triageIssues.create': {
		/** Short, human-readable summary of the issue. 1-200 characters. */
		title: string;
		/** How urgent the issue is. Must be one of: - `critical` - `high` - `medium` - `low` */
		severity: string;
		/** Free-form category label, 1-64 characters. Categories are scoped to your org and reused across issues. The dashboard ships with these defaults out of the box, but you can add your own with [Create Category](https://docs.bland.ai/api-v1/post/triage-categories): - `Transcription` - `Speech` -… */
		category: string;
		/** Longer explanation of the problem. Maximum 10,000 characters. Shown to Norm as part of the evidence snapshot when you prompt the agent. */
		description?: string;
		/** Initial status. Defaults to `todo` if omitted. Must be one of: - `backlog` - `todo` - `in_progress` - `in_review` - `done` - `closed` - `duplicate` */
		status?: string;
		/** Where the issue originated. Must be one of: - `manual`, created by a user from the dashboard or API (default) - `automated`, created by an automated rule (e.g. an alert binding) - `client`, created by a client integration on the user's behalf */
		source?: string;
		/** User ID of the person ultimately accountable for the issue. */
		owner_id?: string;
		/** User ID of the person currently working on the issue. */
		assignee_id?: string;
		/** Evidence to attach to the issue at creation. Each entry links the issue to a call, SMS conversation, or uploaded file. If you attach a call, the issue belongs to the agent that handled that call. It then appears on that agent's Issues page in the dashboard. - `resource_type`, one of `call`,… */
		resource_links?: Array<BlandaiJsonValue>;
	};
	'triageIssues.createAgentSession': {
		/** Internal UUID of the issue. */
		id: string;
	};
	'triageIssues.delete': {
		/** Internal UUID of the issue to delete. */
		id: string;
	};
	'triageIssues.detachCall': {
		/** Internal UUID of the issue. */
		id: string;
		/** The `call_id` of the call to detach. */
		call_id: string;
	};
	'triageIssues.get': {
		/** Internal UUID of the issue. This is the `id` field returned from [Create Issue](https://docs.bland.ai/api-v1/post/triage-issues), not the `triage_id` short code. */
		id: string;
	};
	'triageIssues.getAffected': {
		/** Internal UUID of the issue. */
		id: string;
	};
	'triageIssues.list': {
		/** Number of issues to return. Minimum 1, maximum 100. */
		limit?: number;
		/** Opaque cursor returned as `next_cursor` from a previous page. Omit on the first request. */
		cursor?: string;
		/** Field to sort by. Must be one of: - `last_activity_at` (default) - `created_at` - `severity` - `status` All sorts include a stable secondary sort by `id` so keyset pagination is deterministic. */
		sort?: string;
		/** Sort direction. `asc` or `desc`. */
		order?: string;
		/** Free-text search across issue title and description. */
		search?: string;
		/** Filter by status. Pass a single value, or repeat the parameter for multiple. Allowed values: `backlog`, `todo`, `in_progress`, `in_review`, `done`, `closed`, `duplicate`. */
		status?: string | Array<string>;
		/** Filter by severity. Allowed values: `critical`, `high`, `medium`, `low`. Repeatable. */
		severity?: string | Array<string>;
		/** Filter by category name. Repeatable. */
		category?: string | Array<string>;
		/** Only return issues that have at least one resource of this type. One of `call`, `sms_conversation`, `file`. */
		resource_type?: string;
		/** Only return issues with this owner. */
		owner_id?: string;
		/** Only return issues with this assignee. */
		assignee_id?: string;
		/** Which date field the `date_range` filter applies to. One of `last_activity_at` or `created_at`. */
		date_field?: string;
		/** Relative window from now. One of: - `24h` - `7d` - `30d` - `90d` */
		date_range?: string;
	};
	'triageIssues.listActivity': {
		/** Internal UUID of the issue. */
		id: string;
		/** Number of entries to return. Minimum 1, maximum 100. */
		limit?: number;
		/** Opaque cursor returned as `next_cursor` from a previous page. */
		cursor?: string;
	};
	'triageIssues.listFlags': {
		/** Internal UUID of the issue. */
		id: string;
		/** Number of flags to return. Minimum 1, maximum 100. */
		limit?: number;
		/** Opaque cursor returned as `next_cursor` from a previous page. */
		cursor?: string;
	};
	'triageIssues.listRelations': {
		/** Internal UUID of the issue. */
		id: string;
		/** Number of relations to return. Minimum 1, maximum 100. */
		limit?: number;
		/** Opaque cursor returned as `next_cursor` from a previous page. */
		cursor?: string;
	};
	'triageIssues.listResources': {
		/** Internal UUID of the issue. */
		id: string;
		/** Number of resources to return. Minimum 1, maximum 100. */
		limit?: number;
		/** Opaque cursor returned as `next_cursor` from a previous page. */
		cursor?: string;
	};
	'triageIssues.markViewed': {
		/** Internal UUID of the issue. */
		id: string;
	};
	'triageIssues.promptAgentSession': {
		/** Internal UUID of the issue. */
		id: string;
		/** Internal UUID of the agent session, from [Create Agent Session](https://docs.bland.ai/api-v1/post/triage-issues-id-agent-sessions) or the `latest_agent_session.id` field on the issue. */
		session_id: string;
		/** The prompt to send to Norm. 1-4000 characters. Begin with `/fix`, `/verify`, `/status`, or `/debug` to set the intent. The intent prefix is stripped before the message reaches Norm. */
		detail: string;
	};
	'triageIssues.removeFlag': {
		/** Internal UUID of the issue. */
		id: string;
		/** Internal UUID of the flag to remove. */
		flag_id: string;
	};
	'triageIssues.removeRelation': {
		/** Internal UUID of the issue. */
		id: string;
		/** Internal UUID of the relation. */
		relation_id: string;
	};
	'triageIssues.removeResource': {
		/** Internal UUID of the issue. */
		id: string;
		/** Internal UUID of the resource link (the `id` field on a resource link object). */
		resource_link_id: string;
	};
	'triageIssues.update': {
		/** Internal UUID of the issue. */
		id: string;
		/** New title. 1-200 characters. */
		title?: string;
		/** New description. Maximum 10,000 characters. */
		description?: string;
		/** New status. One of `backlog`, `todo`, `in_progress`, `in_review`, `done`, `closed`, `duplicate`. */
		status?: string;
		/** New severity. One of `critical`, `high`, `medium`, `low`. */
		severity?: string;
		/** New category. 1-64 characters. The category does not need to exist in the [Categories](https://docs.bland.ai/api-v1/get/triage-categories) catalog beforehand, freely-typed values are accepted. */
		category?: string;
		/** New owner. Pass a user ID to assign, or `null` to clear. */
		owner_id?: string | null;
		/** New assignee. Pass a user ID to assign, or `null` to clear. */
		assignee_id?: string | null;
	};
	'tts.createSpeech': {
		/** `btts-3` or `btts-2`. OpenAI model IDs such as `tts-1` and `gpt-4o-mini-tts` are not aliased. Unknown IDs return `400` with code `model_not_found`. The model must match the selected Bland voice. A mismatch returns `400` with code `model_voice_mismatch`. */
		model: string;
		/** Non-empty text to speak. Maximum 4,096 characters. */
		input: string;
		/** A recognized OpenAI voice name, mapped to a Bland core voice, or a Bland voice UUID for the full catalog. | OpenAI name | Bland voice | | --- | --- | | `alloy`, `ash`, `coral`, `fable` | River | | `amber`, `august`, `lily`, `nova`, `shimmer` | Karen | | `ballad`, `blue`, `echo`, `onyx`, `sage`,… */
		voice: string;
		/** `mp3`, `opus`, `aac`, `flac`, `wav`, or `pcm`. `pcm` is raw 24 kHz signed 16-bit little-endian mono audio. The other formats use a 48 kHz render and include their normal file or stream framing. */
		response_format?: string;
		/** Only `1.0` is accepted. Other values return `400` because Bland does not currently expose speed control on this endpoint. */
		speed?: number;
		/** Only `audio` is supported. `sse` returns `400`. */
		stream_format?: string;
		/** Accepted and ignored. This OpenAI field has no Bland equivalent. */
		instructions?: string;
	};
	'tts.createStreamInputToken': Record<string, never>;
	'tts.getGeneration': {
		/** The ID of the generation to retrieve. */
		id: string;
		/** Pass `audio` to receive the raw WAV binary instead of the metadata JSON. */
		format?: string;
	};
	'tts.listGenerations': {
		/** Number of generations to return. */
		limit?: number;
		/** Number of generations to skip for pagination. */
		offset?: number;
		/** Filter results to a specific voice. */
		voice_id?: string;
	};
	'tts.synthesize': {
		/** The text to speak. Maximum 5,000 characters. Insert a pause with `<|N|>`, where N is a positive number of seconds: `"Welcome to Bland. <|0.8|> How can I help?"` */
		text: string;
		/** Voice UUID. Names are not accepted. Get a UUID from [List Voices](https://docs.bland.ai/api-v1/get/voices). */
		voice: string;
		/** Output format. All fields optional. */
		audio?: {
			/** Audio codec. - `pcm_s16le`: 16-bit signed little-endian PCM. - `mulaw`: 8-bit mu-law, 8 kHz only. For telephony. */
			encoding?: string;
			/** Output sample rate in Hz: `8000`, `16000`, `24000`, `44100`, or `48000`. 48 kHz is what `BTTS_V3` renders natively, so it is the fastest path. With `mulaw`, the rate is fixed at `8000` and any other value returns a `400`. */
			sample_rate?: number;
			/** How the bytes are framed. - `raw`: bare audio frames. For streaming and voice agents. - `wav`: one RIFF/WAVE file with a correct-length header. The full render is buffered before the first byte goes out, since a valid header needs the final size. For downloads. Trying the endpoint by hand? Use… */
			container?: string;
		};
		/** How the voice performs. Both are optional and range from `0.0` to `1.0`. */
		controls?: {
			/** Higher is more varied intonation; lower is flatter and more monotone. */
			expressiveness?: number;
			/** Higher is more consistent between renders; lower is more creative and varied. */
			stability?: number;
		};
	};
	'twilioAccounts.create': {
		/** Your Twilio account SID. */
		account_sid: string;
		/** Your Twilio auth token. */
		auth_token: string;
	};
	'twilioAccounts.delete': {
		/** The `encrypted_key` to delete. Learn more about BYOT [here](https://docs.bland.ai/tutorials/custom-twilio). */
		encrypted_key?: string;
	};
	'vectorStores.create': {
		/** The name of the knowledge base item. Make this a clear name that describes the contents of the store. */
		name: string;
		/** A description of the knowledge base item. This can be a longer description of the contents of the store, or what terms to use to search for vectors in the store. This is visible to the AI, so making it descriptive can help the AI understand when to use it or not. */
		description: string;
		/** The full text document to be stored and vectorized. */
		text: string;
	};
	'vectorStores.delete': {
		/** The `vector_id` of the knowledge base item to delete. */
		vector_id: string;
	};
	'vectorStores.get': {
		/** Include the full text of the documents stored in the knowledge base item. This can be useful for debugging, but may return large amounts of data. */
		include_text?: boolean;
		/** The `vector_id` of the knowledge base item to view. */
		vector_id: string;
	};
	'vectorStores.list': {
		/** Include the full text of the documents stored in the knowledge base item. This can be useful for debugging, but may return large amounts of data. */
		include_text?: boolean;
	};
	'vectorStores.update': {
		/** The `vector_id` of the knowledge base item to update. */
		vector_id: string;
		/** The name of the knowledge base item. Make this a clear name that describes the contents of the store. */
		name: string;
		/** A description of the knowledge base item. This can be a longer description of the contents of the knowledge base item, or what terms to use to search for vectors in the knowledge base item. This is visible to the AI, so making it descriptive can help the AI understand when to use it or not. */
		description: string;
		/** The full text document to be stored and vectorized. */
		text: string;
	};
	'vectorStores.uploadMedia': {
		/** The media file to be uploaded. Must be an .mp3 or .mp4 file. */
		file: FileInput;
		/** Name for the uploaded media file */
		name?: string;
		/** Description for the uploaded media file */
		description?: string;
	};
	'vectorStores.uploadText': {
		/** The text file to be uploaded. Must be a .pdf, .txt, .doc, or .docx file. */
		file: FileInput;
		/** Name for the uploaded text file */
		name?: string;
		/** Description for the uploaded text file */
		description?: string;
	};
	'voices.addFromLibrary': {
		/** UUID of the shared voice to add. */
		id: string;
	};
	'voices.addSample': {
		/** UUID of the voice to add samples to. Must be a voice your org owns. */
		voice_id: string;
		/** WAV files to append. Each file 1-60 seconds, max 10 MB. The combined sample count after this call cannot exceed 5 for a V1 voice. */
		audio_samples: Array<FileInput>;
	};
	'voices.checkNameAvailability': {
		/** Voice name to check. 1-30 characters. */
		name: string;
	};
	'voices.clone': {
		/** Display name for the voice clone. 1-30 characters. Must be unique in your library. */
		name: string;
		/** Audio file or files. Constraints depend on the engine flag (see below). WAV format recommended. */
		audio_samples: Array<FileInput>;
		/** `male` or `female`. Optional but recommended; helps the underlying model. */
		gender?: string;
		/** Free-text description. Surfaced as additional context to the model for tone and style. */
		description?: string;
		/** Use the V3 engine. Default if no engine flag is set. Pass `"true"` as a multipart string. */
		isBTTS_V3?: boolean;
		/** Use the V2 engine instead of V3. Pass `"true"` as a multipart string. */
		isBTTS_V2?: boolean;
	};
	'voices.delete': {
		/** UUID of the voice to delete. */
		id: string;
	};
	'voices.deleteSamples': {
		/** UUID of the parent voice. */
		id: string;
		/** Array of sample UUIDs to delete. */
		sample_ids: Array<string>;
	};
	'voices.get': {
		/** Voice UUID or curated voice name. For example: - `GET /v1/voices/d4610ec1-933d-44c9-a05f-53df2437808d` - `GET /v1/voices/Karen` */
		id: string;
	};
	'voices.getSample': {
		/** UUID of the parent voice. */
		id: string;
		/** UUID of the sample to fetch. */
		sample_id: string;
		/** Response format. `audio` returns the raw WAV binary, `json` returns sample metadata with base64-encoded audio under `data`. */
		format?: string;
	};
	'voices.getSettings': {
		/** UUID of the voice. */
		id: string;
	};
	'voices.list': Record<string, never>;
	'voices.listSamples': {
		/** UUID of the voice. */
		id: string;
		/** When `true`, includes base64-encoded audio data with each sample. Increases response size significantly. Use [Get Voice Sample](https://docs.bland.ai/api-v1/get/voices-id-samples-sample-id) for a single sample with audio instead. */
		include_audio?: boolean;
	};
	'voices.listShared': {
		/** Number of voices to return. */
		limit?: number;
		/** Pagination offset. */
		offset?: number;
		/** Free-text search across voice name, description, and tags. */
		search?: string;
		/** Filter to voices tagged for a specific language (for example `en`, `es`, `ja`). */
		language?: string;
	};
	'voices.rate': {
		/** UUID of the voice to rate. */
		id: string;
		/** Rating value, 1 to 5. */
		rating: number;
	};
	'voices.rename': {
		/** UUID of the voice to rename. */
		id: string;
		/** New display name. 1-30 characters. Must be unique within your library. */
		name: string;
	};
	'voices.updateConfig': {
		/** UUID of the voice to configure. */
		id: string;
		/** Default consistency for this voice. Float 0.0-1.0 for V1 voices; integer 1-32 for V2/V3 voices (lower is more consistent). */
		consistency?: number;
		/** Default expressiveness for V1 voices only. Float 0.0-1.0. */
		expressiveness?: number;
		/** Expressiveness boost for V2 and V3 voices only. `0` or `1`. */
		boost?: number;
	};
	'voices.updateSamples': {
		/** UUID of the parent voice. */
		id: string;
		/** Array of sample updates. Each entry must include `id` and `transcription`. */
		samples: Array<BlandaiJsonValue>;
	};
	'voices.updateSettings': {
		/** UUID of the voice. */
		id: string;
		/** Default consistency for V1 and V2 voices. V1: 0-1 float (higher is more consistent). V2: 0-64 integer (lower is more consistent). Reject values outside that range. */
		consistency?: number;
		/** Default expressiveness for V1 and V2 voices. 0-1 float. */
		expressiveness?: number;
		/** Boost flag for V3 voices only. `true` adds language-consistency prompting at the cost of some flexibility for code-switching. Disable if your agent needs to speak languages outside the source sample. */
		boost_language_consistency?: boolean;
	};
	'webAgents.authorize': {
		/** The web agent to authorize a call for. Special note: While in Beta, this request must be made to the `api.bland.ai` domain. */
		agent_id: string;
		/** Variables to be passed to this session. Example: */
		request_data?: Record<string, BlandaiJsonValue>;
	};
	'webAgents.create': {
		/** Provide instructions, relevant information, and examples of the ideal conversation flow. #### Out-of-the-Box Behaviors (Summarized): - Speech pattern: Direct, concise, casual - Spells out symbols, acronyms, abbreviations, percentages, etc. ($4,000,000 -> "four million dollars") - Asks clarifying… */
		prompt: string;
		/** Set your agent's voice - all available voices can be found with the [List Voices](https://docs.bland.ai/api-v1/get/voices) endpoint. */
		voice?: string;
		/** Set a webhook URL to receive call data after the web call completes. */
		webhook?: string;
		/** Add any additional information you want to associate with the call. This can be useful for tracking or categorizing calls. */
		metadata?: Record<string, BlandaiJsonValue>;
		/** Set the pathway that your agent will follow. This will override the `prompt` field, so there is no need to pass the 'prompt' field if you are setting a pathway. Warning: Setting a pathway will set the following fields to `null` / their default value - `prompt`, `first_sentence`, `dynamic_data`,… */
		pathway_id?: string;
		/** Select a supported language of your choice. Optimizes every part of our API for that language - transcription, speech, and other inner workings. Supported Languages and their codes can be found [here](https://docs.bland.ai/api-v1/post/calls#param-language). */
		language?: string;
		/** A phrase that your call will start with instead of a generating one on the fly. This works both with and without `wait_for_greeting`. Can be more than one sentence, but must be less than 200 characters. To remove, set to `null` or an empty string. */
		first_sentence?: string;
		/** Interact with the real world through API calls. Detailed tutorial here: [Custom Tools](https://docs.bland.ai/tutorials/custom-tools) */
		tools?: Array<BlandaiJsonValue>;
		/** Integrate data from external APIs into your agent's knowledge. Set to `null` or an empty string to clear dynamic data settings. Detailed usage in the [Send Call](https://docs.bland.ai/api-v1/post/calls) endpoint. */
		dynamic_data?: Record<string, BlandaiJsonValue>;
		/** Controls how readily the AI stops speaking when the caller talks over it. A higher value yields more easily; a lower value holds the turn through more of the caller's speech. - `0`: Block. The AI ignores interruptions and finishes speaking (same as `block_interruptions: true`). - `1`: Difficult.… */
		interruptibility?: number;
		/** These words will be boosted in the transcription engine - recommended for proper nouns or words that are frequently mis-transcribed. For example, if the word "Reece" is frequently transcribed as a homonym like "Reese" you could do this: For stronger keyword boosts, you can place a colon then a… */
		keywords?: Array<string>;
		/** The maximum duration that calls to your agent can last before being automatically terminated. Set to `null` to reset to default. */
		max_duration?: number;
	};
	'webAgents.delete': {
		/** The web agent to delete. */
		agent_id: string;
	};
	'webAgents.list': Record<string, never>;
	'webAgents.update': {
		/** The web agent you'll be updating. */
		agent_id: string;
		/** Provide instructions, relevant information, and examples of the ideal conversation flow. #### Out-of-the-Box Behaviors (Summarized): - Speech pattern: Direct, concise, casual - Spells out symbols, acronyms, abbreviations, percentages, etc. ($4,000,000 -> "four million dollars") - Asks clarifying… */
		prompt: string;
		/** Set your agent's voice - all available voices can be found with the [List Voices](https://docs.bland.ai/api-v1/get/voices) endpoint. */
		voice?: string;
		/** Set a webhook URL to receive call data after the web call completes. */
		webhook?: string;
		/** Add any additional information you want to associate with the call. This can be useful for tracking or categorizing calls. */
		metadata?: Record<string, BlandaiJsonValue>;
		/** Set the pathway that your agent will follow. This will override the `prompt` field, so there is no need to pass the 'prompt' field if you are setting a pathway. Warning: Setting a pathway will set the following fields to `null` / their default value - `prompt`, `first_sentence`, `model`,… */
		pathway_id?: string;
		/** Select a supported language of your choice. Optimizes every part of our API for that language - transcription, speech, and other inner workings. Supported Languages and their codes can be found [here](https://docs.bland.ai/api-v1/post/calls#param-language). */
		language?: string;
		/** Select a model to use for your call. Options: `base` or `turbo`. In nearly all cases, `base` is the best choice for now. There are two different ways to use Bland: - `model: base` - The original, follows scripts/procedures most effectively. - Supports all features and capabilities. - Best for… */
		model?: string;
		/** A phrase that your call will start with instead of a generating one on the fly. This works both with and without `wait_for_greeting`. Can be more than one sentence, but must be less than 200 characters. To remove, set to `null` or an empty string. */
		first_sentence?: string;
		/** Interact with the real world through API calls. Detailed tutorial here: [Custom Tools](https://docs.bland.ai/tutorials/custom-tools) */
		tools?: Array<BlandaiJsonValue>;
		/** Integrate data from external APIs into your agent's knowledge. Set to `null` or an empty string to clear dynamic data settings. Detailed usage in the [Send Call](https://docs.bland.ai/api-v1/post/calls) endpoint. */
		dynamic_data?: Record<string, BlandaiJsonValue>;
		/** Controls how readily the AI stops speaking when the caller talks over it. A higher value yields more easily; a lower value holds the turn through more of the caller's speech. - `0`: Block. The AI ignores interruptions and finishes speaking (same as `block_interruptions: true`). - `1`: Difficult.… */
		interruptibility?: number;
		/** The maximum duration that calls to your agent can last before being automatically terminated. Set to `null` to reset to default. */
		max_duration?: number;
	};
	'widgetComponents.create': {
		/** Widget identifier UUID to associate with the custom component. */
		widget_id: string;
		/** Pathway UUID to associate with the custom component. */
		pathway_id: string;
		/** Pathway node ID to display the custom component on. */
		pathway_node: string;
		/** Widget width dimension (e.g., "100%", "500px"). */
		width: string;
		/** Widget height dimension (e.g., "300px", "100%"). */
		height: string;
		/** Array of available agent variable names to pass into the custom component iframe URL as query params. */
		variables: Array<string>;
		/** URL for the iframe source. */
		iframe_url: string;
	};
	'widgetComponents.delete': {
		/** UUID of the custom component to update. */
		id: string;
	};
	'widgetComponents.list': Record<string, never>;
	'widgetComponents.update': {
		/** UUID of the custom component to update. */
		id: string;
		/** Widget identifier UUID to associate with the custom component. */
		widget_id?: string;
		/** Pathway UUID to associate with the custom component. */
		pathway_id?: string;
		/** Pathway node ID to display the custom component on. */
		pathway_node?: string;
		/** Widget width dimension (e.g., "100%", "500px"). */
		width?: string;
		/** Widget height dimension (e.g., "300px", "100%"). */
		height?: string;
		/** Array of available agent variable names to pass into the custom component iframe URL as query params. */
		variables?: Array<string>;
		/** URL for the iframe source. */
		iframe_url?: string;
	};
	'widgets.create': {
		/** UUID of the pathway to associate with the widget. Must be defined if `agent_prompt` is null. */
		pathway_id?: string;
		/** Prompt to use for the widget agent. Must be defined if `pathway_id` is null. */
		agent_prompt?: string;
		/** Array of domains where the widget can be embedded. */
		allowed_domains: Array<string>;
		/** Rate limit for messages (minimum: 0). */
		messages_per_minute: number;
		/** Widget configuration object (flexible JSON). Supports `timeoutSeconds` to configure conversation timeout (default: 86400 seconds / 24 hours). */
		config: BlandaiJsonValue;
		/** Optional UUID of agent to associate with widget. */
		agent_id?: string;
		/** Optional URL to receive post-conversation webhook payloads when conversations end. See [Post-Conversation Webhooks](https://docs.bland.ai/tutorials/chat-widget#post-conversation-webhooks) for payload details. */
		webhook_url?: string;
	};
	'widgets.get': {
		/** UUID of the widget to retrieve. */
		id: string;
	};
	'widgets.list': Record<string, never>;
	'widgets.listThreads': {
		/** UUID of the widget to retrieve threads for. */
		id: string;
		/** Page number for pagination (minimum 1). */
		page?: number;
		/** Number of threads per page (minimum 1, maximum 100). */
		limit?: number;
		/** Filter results to a specific thread by its UUID. */
		thread_id?: string;
	};
	'widgets.sendLiveAgentMessage': {
		/** The widget ID. */
		id: string;
		/** The thread ID from the `INITIAL_CONVERSATION` webhook payload. */
		thread_id: string;
		/** Must be `"END_CONVERSATION"`. */
		type: string;
		/** The message content to display to the user. */
		content: string;
		/** Identifier for the live agent sending the message. This can be used to distinguish between different agents in the conversation. */
		sender_id: string;
		/** Optional ISO 8601 timestamp for the message. Defaults to the current time if not provided. */
		created_at?: string;
	};
	'widgets.update': {
		/** UUID of the widget to update. */
		id: string;
		/** New pathway UUID to associate with the widget. Must be defined if `agent_prompt` is null. */
		pathway_id?: string;
		/** New pathway UUID to associate with the widget. Must be defined if `pathway_id` is null. */
		agent_prompt?: string;
		/** New array of allowed domains where the widget can be embedded. */
		allowed_domains?: Array<string>;
		/** New rate limit for messages (minimum: 0). */
		messages_per_minute?: number;
		/** New widget configuration object (flexible JSON). Supports `timeoutSeconds` to configure conversation timeout (default: 86400 seconds / 24 hours). */
		config?: BlandaiJsonValue;
		/** New agent UUID to associate with the widget. */
		agent_id?: string;
		/** New URL to receive post-conversation webhook payloads when conversations end. See [Post-Conversation Webhooks](https://docs.bland.ai/tutorials/chat-widget#post-conversation-webhooks) for payload details. */
		webhook_url?: string;
	};
	'workbenchSetups.create': {
		/** Display name for the setup. Between 1 and 200 characters. */
		name?: string;
		/** Optional description of the setup. */
		description?: string | null;
	};
	'workbenchSetups.createVersion': {
		/** The ID of the workbench setup to fork a new version from. */
		setup_id: string;
		/** Display name for the new version. Between 1 and 200 characters. Defaults to the source version's name. */
		name?: string;
		/** Optional description for the new version. */
		description?: string | null;
		/** ID of the version to fork from. Defaults to the current draft if not provided. */
		from_version_id?: string;
	};
	'workbenchSetups.delete': {
		/** The ID of the workbench setup to delete. */
		setup_id: string;
	};
	'workbenchSetups.get': {
		/** The ID of the workbench setup to retrieve. */
		setup_id: string;
	};
	'workbenchSetups.getVersion': {
		/** The ID of the workbench setup. */
		setup_id: string;
		/** The ID of the version to retrieve. */
		version_id: string;
	};
	'workbenchSetups.list': {
		/** Number of results to return. Between 1 and 100. */
		limit?: number;
		/** Cursor: return results after this object ID. */
		starting_after?: string;
		/** Cursor: return results before this object ID. Cannot be combined with `starting_after`. */
		ending_before?: string;
	};
	'workbenchSetups.listVersions': {
		/** The ID of the workbench setup whose versions you want to list. */
		setup_id: string;
		/** Number of results to return. Between 1 and 100. */
		limit?: number;
		/** Cursor: return results after this object ID. */
		starting_after?: string;
		/** Cursor: return results before this object ID. Cannot be combined with `starting_after`. */
		ending_before?: string;
	};
	'workbenchSetups.publish': {
		/** The ID of the workbench setup to publish. */
		setup_id: string;
	};
	'workbenchSetups.update': {
		/** The ID of the workbench setup to update. */
		setup_id: string;
		/** Updated display name for the setup. Between 1 and 200 characters. */
		name?: string;
		/** Updated description, or `null` to clear it. */
		description?: string | null;
		/** Repoint the published version to a different archived version ID. Set to `null` to unpublish the setup. */
		active_version_id?: string | null;
		/** Key-value metadata to associate with the setup. Values must be strings. */
		metadata?: Record<string, BlandaiJsonValue>;
	};
	'workbenchSetups.updateVersion': {
		/** The ID of the workbench setup. */
		setup_id: string;
		/** The ID of the draft version to update. */
		version_id: string;
		/** Updated display name for the version. Between 1 and 200 characters. */
		name?: string;
		/** Updated description, or `null` to clear it. */
		description?: string | null;
		/** Replaces the full list of attached eval agents. Up to 20 agents. Each item requires: - `eval_agent_id` (string, required) - ID of the eval agent to attach. - `eval_agent_version_id` (string, required) - Version of the eval agent to use. - `weight` (number, required) - Relative weight for this… */
		attached_agents?: Array<BlandaiJsonValue>;
		/** Percentage of calls that must pass for a run to be considered passing. Between 0 and 100, or `null` to clear. */
		pass_threshold_pct?: number | null;
		/** How calls are evaluated. One of `text`, `audio`, or `full`. */
		run_mode?: string;
		/** ID of the default test configuration to use for runs, or `null` to clear. */
		default_test_config_id?: string | null;
		/** Default call IDs to evaluate against when no explicit call list is provided at run time. Replaces the existing list. Up to 5000 entries. */
		default_call_ids?: Array<string>;
	};
};

export type BlandaiOperationOutputs = {
	'account.get': {
		/** An object containing your billing data. Contains `current_balance` (number of credits), and `refill_to` if you have auto refill enabled. */
		billing?: {
			current_balance?: number | null;
			refill_to?: BlandaiJsonValue | null;
		} | null;
		/** The status of your account. */
		status?: string | null;
		/** The total number of calls you've made. */
		total_calls?: number | null;
	};
	'agentBranches.create': {
		/** The new branch. */
		data?: {
			/** Unique identifier for the branch. Pass it as `{branch_id}` on the other branch endpoints. */
			id?: string | null;
			/** The agent the branch belongs to. */
			agent_id?: string | null;
			/** The trimmed branch name. */
			name?: string | null;
			/** The dev version the branch was cut from. `null` when the agent has no saved versions yet. */
			base_version_id?: string | null;
			/** ID of the user who created the branch. With an API key, this is the user the key belongs to. `null` when no user was recorded. */
			created_by?: string | null;
			/** ISO 8601 timestamp of creation. */
			created_at?: string | null;
			/** Always `false` on a newly created branch. */
			behind?: boolean | null;
		} | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'agentBranches.delete': {
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** Always `true` on success. */
			deleted?: boolean | null;
		} | null;
	};
	'agentBranches.list': {
		/** Array of branch objects ordered by `created_at` ascending. Empty when the agent has no open branches. */
		data?: Array<{
			/** Unique identifier for the branch. */
			id?: string | null;
			/** The agent the branch belongs to. */
			agent_id?: string | null;
			/** The branch name. */
			name?: string | null;
			/** The dev version the branch was cut from, or last rebased onto. `null` when the branch was cut from an agent with no saved versions. */
			base_version_id?: string | null;
			/** ID of the user who created the branch. With an API key, this is the user the key belongs to. `null` when no user was recorded. */
			created_by?: string | null;
			/** ISO 8601 timestamp of creation. */
			created_at?: string | null;
			/** `true` when dev's newest version is no longer the branch's base. A merge returns `409 BRANCH_BEHIND` until the branch is rebased. */
			behind?: boolean | null;
		}> | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'agentBranches.merge': {
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<{
			error?: string | null;
			message?: string | null;
		}> | null;
		data?: {
			/** The new dev version. Its `snapshot` is the branch head's configuration. The branch no longer appears in [List Agent Branches](https://docs.bland.ai/api-v2/get/agents-id-branches). */
			version?: {
				/** Unique identifier for the version. This is now dev's newest version. */
				id?: string | null;
				/** The organization that owns the agent. */
				org_id?: string | null;
				/** The agent the version belongs to. */
				agent_id?: string | null;
				/** Always `null`; the merged version lives on dev, not on the branch. */
				branch_id?: BlandaiJsonValue | null;
				/** The agent configuration: `behavior` (nodes and edges), `settings`, `contact`, and `knowledge` when present. Same shape as the `snapshot` on any saved version. */
				snapshot?: {
					behavior?: {
						nodes?: Array<{
							id?: string | null;
							position?: {
								x?: number | null;
								y?: number | null;
							} | null;
							data?: {
								name?: string | null;
								rule?: string | null;
							} | null;
						}> | null;
						edges?: Array<BlandaiJsonValue> | null;
					} | null;
					settings?: {
						displayName?: string | null;
						systemPrompt?: string | null;
						voice?: string | null;
						languages?: Array<string> | null;
					} | null;
					contact?: {
						inboundNumbers?: Array<BlandaiJsonValue> | null;
					} | null;
				} | null;
				/** Always `null`; merge versions are unnamed. */
				name?: BlandaiJsonValue | null;
				/** Always `manual` for a merge version. */
				created_via?: string | null;
				/** Rewrite counter for the row. `0` on a newly written version. */
				revision?: number | null;
				/** ID of the user who merged. With an API key, this is the user the key belongs to. `null` when no user was recorded. */
				created_by?: string | null;
				/** ISO 8601 timestamp of creation. */
				created_at?: string | null;
			} | null;
		} | null;
	};
	'agentBranches.previewRebase': {
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** The dev version the preview ran against. Pass this unchanged to Rebase Agent Branch. `null` when the agent has no dev versions. */
			dev_head_version_id?: string | null;
			/** `true` when the branch's base is already dev's head (or the agent has no dev versions), so there is nothing to rebase and a merge would fast-forward. `changes` and `conflicts` are empty in that case. */
			up_to_date?: boolean | null;
			/** Number of entries in `changes`. */
			auto_merged?: number | null;
			/** Dev-side edits the branch did not touch. They merge in automatically on rebase; nothing is required from you. */
			changes?: Array<{
				/** Stable identifier, `kind:key` or `kind:key#path`. */
				id?: string | null;
				/** One of `node`, `edge`, `setting`, `contact`, `knowledge`. */
				kind?: string | null;
				/** The node or edge ID, or the `settings`, `contact`, or `knowledge` field name. */
				key?: string | null;
				/** Dot path to the changed value inside that unit. Empty string when the whole unit changed, such as an added or deleted node. */
				path?: string | null;
				/** Display labels aligned with `path`, with element IDs replaced by names where available. */
				path_labels?: Array<string> | null;
				/** Human-readable name of the unit, such as a node's name or a setting's field name. */
				label?: string | null;
				/** The value at `path` on the branch's base. Omitted when dev added the value. */
				base?: string | null;
				/** Dev's current value at `path`. Omitted when dev deleted the value. */
				theirs?: string | null;
			}> | null;
			/** Values changed differently on both sides. Each needs a resolution before the rebase succeeds; key your `resolutions` map by the conflict's `id`. */
			conflicts?: Array<{
				/** Stable identifier, `kind:key` or `kind:key#path`. Use it as the key in the `resolutions` body of Rebase Agent Branch. */
				id?: string | null;
				/** One of `node`, `edge`, `setting`, `contact`, `knowledge`. */
				kind?: string | null;
				/** The node or edge ID, or the `settings`, `contact`, or `knowledge` field name. */
				key?: string | null;
				/** Dot path to the conflicting value inside that unit. Empty string when the whole unit conflicts, such as one side deleting a node the other edited. */
				path?: string | null;
				/** Display labels aligned with `path`. */
				path_labels?: Array<BlandaiJsonValue> | null;
				/** Human-readable name of the unit. */
				label?: string | null;
				/** The value on the branch's base. Omitted when both sides added the value. */
				base?: string | null;
				/** Dev's value. Omitted when dev deleted it. */
				theirs?: string | null;
				/** The branch's value. Omitted when the branch deleted it. */
				ours?: string | null;
			}> | null;
		} | null;
	};
	'agentBranches.rebase': {
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<{
			error?: string | null;
			message?: string | null;
		}> | null;
		data?: {
			/** The new branch version holding the merged configuration. When the branch is already based on dev's head, nothing is written and the branch's current head version is returned instead. */
			version?: {
				/** Unique identifier for the version. */
				id?: string | null;
				/** The organization that owns the agent. */
				org_id?: string | null;
				/** The agent the version belongs to. */
				agent_id?: string | null;
				/** The branch the version was saved to. Matches `{branch_id}`. */
				branch_id?: string | null;
				/** The merged agent configuration: `behavior` (nodes and edges), `settings`, `contact`, and `knowledge` when present. Same shape as the `snapshot` on any saved version. */
				snapshot?: {
					behavior?: {
						nodes?: Array<{
							id?: string | null;
							position?: {
								x?: number | null;
								y?: number | null;
							} | null;
							data?: {
								name?: string | null;
								rule?: string | null;
							} | null;
						}> | null;
						edges?: Array<BlandaiJsonValue> | null;
					} | null;
					settings?: {
						displayName?: string | null;
						systemPrompt?: string | null;
						voice?: string | null;
						languages?: Array<string> | null;
					} | null;
					contact?: {
						inboundNumbers?: Array<BlandaiJsonValue> | null;
					} | null;
				} | null;
				/** Always `null`; rebase versions are unnamed. */
				name?: BlandaiJsonValue | null;
				/** Always `manual` for a rebase version. */
				created_via?: string | null;
				/** Rewrite counter for the row. `0` on a newly written version. */
				revision?: number | null;
				/** ID of the user who ran the rebase. With an API key, this is the user the key belongs to. `null` when no user was recorded. */
				created_by?: string | null;
				/** ISO 8601 timestamp of creation. */
				created_at?: string | null;
			} | null;
		} | null;
	};
	'agentChecks.cancelRun': {
		/** The cancelled run, with `status` set to `CANCELLED` and `completed_at` set to the cancellation time. */
		data?: {
			/** Unique identifier for the check run. */
			id?: string | null;
			/** The agent the run belongs to. */
			agent_id?: string | null;
			/** The environment whose checks were run: `staging` or `production`. */
			env_type?: string | null;
			/** The candidate version the run was scoring. */
			agent_version_id?: string | null;
			/** The candidate's published version number, or `null` if it has never been published. */
			semver?: string | null;
			/** The candidate's saved name, or `null` if it has none. */
			version_name?: string | null;
			/** Always `CANCELLED` on success. */
			status?: string | null;
			/** Display names of the judges frozen into the run when it started. */
			judge_names?: Array<string> | null;
			/** Number of scenarios the run was driving conversations from. */
			scenario_count?: number | null;
			/** Conversations generated per scenario. */
			simulations_count?: number | null;
			/** `null` for a cancelled run. */
			overall_passed?: boolean | null;
			/** `null` for a cancelled run. See [Get Check Run](https://docs.bland.ai/api-v2/get/agents-id-check-runs-run-id) for the verdict object. */
			verdicts?: Array<BlandaiJsonValue> | null;
			/** ID of the generated conversation set, if generation had started. */
			simulation_set_id?: string | null;
			/** ID of the scoring run, if scoring had started. */
			eval_run_id?: string | null;
			/** `null` unless the run had already hit an error. */
			error_message?: string | null;
			/** ID of the user who started the run. With an API key, this is the user the key belongs to. `null` when no user was recorded. */
			triggered_by?: string | null;
			/** ISO 8601 timestamp the run was created. */
			created_at?: string | null;
			/** When scoring began, or `null` if the run was cancelled while `PENDING`. */
			started_at?: string | null;
			/** The cancellation time. */
			completed_at?: string | null;
		} | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<{
			error?: string | null;
			message?: string | null;
		}> | null;
	};
	'agentChecks.delete': {
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** `true` when a config was removed, `false` when the environment had none. */
			deleted?: boolean | null;
		} | null;
	};
	'agentChecks.get': {
		/** The environment's check config, or `null` when no checks are configured. */
		data?: {
			/** Unique identifier for the check config. */
			id?: string | null;
			/** The agent the config belongs to. */
			agent_id?: string | null;
			/** The environment the config gates: `staging` or `production`. */
			env_type?: string | null;
			/** Whether check runs can be started for this environment. A disabled config is kept but cannot be run. */
			enabled?: boolean | null;
			/** IDs of the agent's test scenarios that each run drives conversations from. */
			scenario_ids?: Array<string> | null;
			/** Display names for `scenario_ids`, in the same order. Falls back to the ID when a scenario's name cannot be resolved. */
			scenario_names?: Array<string> | null;
			/** Conversations generated per scenario on each run. */
			simulations_count?: number | null;
			/** The judges attached to the config. See `data.evals` below. */
			evals?: Array<{
				/** The judge's unique identifier. */
				eval_agent_id?: string | null;
				/** The judge version pinned when the config was saved. */
				eval_agent_version_id?: string | null;
				/** The judge's display name. Omitted when the name cannot be resolved. */
				name?: string | null;
				/** The grade levels counted as passing. Empty for pass/fail judges. */
				target_level_keys?: Array<string> | null;
				/** `true` when a failing verdict from this judge fails the run. `false` makes the judge informational only. */
				required?: boolean | null;
			}> | null;
			/** ISO 8601 timestamp of creation. */
			created_at?: string | null;
			/** ISO 8601 timestamp of the last update. */
			updated_at?: string | null;
		} | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'agentChecks.getRun': {
		/** The check run. */
		data?: {
			/** Unique identifier for the check run. */
			id?: string | null;
			/** The agent the run belongs to. */
			agent_id?: string | null;
			/** The environment whose checks were run: `staging` or `production`. */
			env_type?: string | null;
			/** The candidate version the run scored. */
			agent_version_id?: string | null;
			/** The candidate's published version number. `null` when the candidate has never been published, which is the normal case for a `staging` run. */
			semver?: string | null;
			/** The candidate's saved name, or `null` if it has none. */
			version_name?: string | null;
			/** `PENDING` (created, scoring not yet started), `RUNNING` (generating and scoring conversations), then one of the terminal states `PASSED`, `FAILED`, `ERROR`, or `CANCELLED`. A run that stays `PENDING` or `RUNNING` for 45 minutes is marked `ERROR` with the message `Check run timed out`. */
			status?: string | null;
			/** Display names of the judges frozen into the run when it started. Present while the run is in flight, before any verdicts exist. */
			judge_names?: Array<string> | null;
			/** Number of scenarios the run drove conversations from. */
			scenario_count?: number | null;
			/** Conversations generated per scenario. */
			simulations_count?: number | null;
			/** `true` when the run `PASSED`, meaning every judge with `required: true` passed. `false` when it `FAILED`. `null` while in flight, or when the run ended in `ERROR` or `CANCELLED` without a verdict. Informational judges (`required: false`) never affect this value. */
			overall_passed?: boolean | null;
			/** Per-judge results, or `null` until the run completes. See `data.verdicts` below. */
			verdicts?: Array<{
				/** The judge's unique identifier. */
				eval_agent_id?: string | null;
				/** The judge version the run used. */
				eval_agent_version_id?: string | null;
				/** The judge's display name. */
				name?: string | null;
				/** Whether a failing verdict from this judge fails the run. */
				required?: boolean | null;
				/** The grade levels counted as passing. Empty for pass/fail judges. */
				target_level_keys?: Array<string> | null;
				/** Fraction of scored conversations, `0` to `1`, that landed on a passing level. `null` when no conversation produced a determinable result. */
				match_rate?: number | null;
				/** Mean judge score across scored conversations on a `0` to `100` scale, rounded to one decimal. `null` when none were scored. */
				score?: number | null;
				/** `true` when `match_rate` is at least `0.5`, `false` when it is lower, `null` when `match_rate` is `null`. */
				passed?: boolean | null;
			}> | null;
			/** ID of the generated conversation set. `null` until generation starts. */
			simulation_set_id?: string | null;
			/** ID of the scoring run. `null` until scoring starts. */
			eval_run_id?: string | null;
			/** Why the run ended in `ERROR`, or `null`. */
			error_message?: string | null;
			/** ID of the user who started the run. With an API key, this is the user the key belongs to. `null` when no user was recorded. */
			triggered_by?: string | null;
			/** ISO 8601 timestamp the run was created. */
			created_at?: string | null;
			/** When scoring began. `null` while `PENDING`. */
			started_at?: string | null;
			/** When the run reached a terminal status. `null` while in flight. */
			completed_at?: string | null;
		} | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'agentChecks.listRuns': {
		/** Array of check run objects, newest first. */
		data?: Array<{
			/** Unique identifier for the check run. */
			id?: string | null;
			/** The agent the run belongs to. */
			agent_id?: string | null;
			/** The environment whose checks were run: `staging` or `production`. */
			env_type?: string | null;
			/** The candidate version the run scored. */
			agent_version_id?: string | null;
			/** The candidate's published version number, or `null` if it has never been published. */
			semver?: string | null;
			/** The candidate's saved name, or `null` if it has none. */
			version_name?: string | null;
			/** `PENDING`, `RUNNING`, `PASSED`, `FAILED`, `ERROR`, or `CANCELLED`. The last four are terminal. */
			status?: string | null;
			/** Display names of the judges frozen into the run when it started. */
			judge_names?: Array<string> | null;
			/** Number of scenarios the run drove conversations from. */
			scenario_count?: number | null;
			/** Conversations generated per scenario. */
			simulations_count?: number | null;
			/** `true` when the run `PASSED`, `false` when it `FAILED`, `null` otherwise. */
			overall_passed?: boolean | null;
			/** Per-judge results, or `null` until the run completes. Each has `eval_agent_id`, `eval_agent_version_id`, `name`, `required`, `target_level_keys`, `match_rate`, `score`, and `passed`. See [Get Check Run](https://docs.bland.ai/api-v2/get/agents-id-check-runs-run-id) for field details. */
			verdicts?: Array<{
				eval_agent_id?: string | null;
				eval_agent_version_id?: string | null;
				name?: string | null;
				required?: boolean | null;
				target_level_keys?: Array<string> | null;
				match_rate?: number | null;
				score?: number | null;
				passed?: boolean | null;
			}> | null;
			/** ID of the generated conversation set. `null` until generation starts. */
			simulation_set_id?: string | null;
			/** ID of the scoring run. `null` until scoring starts. */
			eval_run_id?: string | null;
			/** Why the run ended in `ERROR`, or `null`. */
			error_message?: string | null;
			/** ID of the user who started the run. With an API key, this is the user the key belongs to. `null` when no user was recorded. */
			triggered_by?: string | null;
			/** ISO 8601 timestamp the run was created. */
			created_at?: string | null;
			/** When scoring began. `null` while `PENDING`. */
			started_at?: string | null;
			/** When the run reached a terminal status. `null` while in flight. */
			completed_at?: string | null;
		}> | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'agentChecks.removeEval': {
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** `true` when an eval was taken off the roster, `false` when there was nothing to remove. */
			removed?: boolean | null;
			/** The environment's remaining check configuration, in the same shape as [Get Agent Checks](https://docs.bland.ai/api-v2/get/agents-id-environments-env-checks). `null` when removing the last eval deleted the configuration. */
			config?: {
				env_type?: string | null;
				simulations_count?: number | null;
				evals?: Array<{
					eval_agent_id?: string | null;
					eval_agent_version_id?: string | null;
					passing_level?: string | null;
				}> | null;
			} | null;
		} | null;
	};
	'agentChecks.set': {
		/** The saved check config. */
		data?: {
			/** Unique identifier for the check config. Stable across replacements for the same environment. */
			id?: string | null;
			/** The agent the config belongs to. */
			agent_id?: string | null;
			/** The environment the config gates: `staging` or `production`. */
			env_type?: string | null;
			/** Whether check runs can be started for this environment. */
			enabled?: boolean | null;
			/** The saved scenario IDs, duplicates removed. */
			scenario_ids?: Array<string> | null;
			/** Display names for `scenario_ids`, in the same order. */
			scenario_names?: Array<string> | null;
			/** The saved conversations-per-scenario count, after clamping. */
			simulations_count?: number | null;
			/** The judges attached to the config. See `data.evals` below. */
			evals?: Array<{
				/** The judge's unique identifier. */
				eval_agent_id?: string | null;
				/** The pinned judge version. */
				eval_agent_version_id?: string | null;
				/** The judge's display name. Omitted when the name cannot be resolved. */
				name?: string | null;
				/** The grade levels counted as passing. Empty for pass/fail judges. */
				target_level_keys?: Array<string> | null;
				/** Whether a failing verdict from this judge fails the run. */
				required?: boolean | null;
			}> | null;
			/** ISO 8601 timestamp the config was first created. */
			created_at?: string | null;
			/** ISO 8601 timestamp of this update. */
			updated_at?: string | null;
		} | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'agentChecks.startRun': {
		/** The new check run. */
		data?: {
			/** Unique identifier for the check run. Pass it as `{run_id}` when polling. */
			id?: string | null;
			/** The agent the run belongs to. */
			agent_id?: string | null;
			/** The environment whose checks were run: `staging` or `production`. */
			env_type?: string | null;
			/** The candidate version the run scores. */
			agent_version_id?: string | null;
			/** The candidate's published version number. `null` when the candidate has not been published yet, which is the normal case for a `staging` run. */
			semver?: string | null;
			/** The candidate's saved name, or `null` if it has none. */
			version_name?: string | null;
			/** `PENDING` on a successful start, or `ERROR` if the run could not be scheduled. Later values are `RUNNING`, `PASSED`, `FAILED`, `ERROR`, and `CANCELLED`. */
			status?: string | null;
			/** Display names of the judges frozen into the run. */
			judge_names?: Array<string> | null;
			/** Number of scenarios the run drives conversations from. */
			scenario_count?: number | null;
			/** Conversations generated per scenario. */
			simulations_count?: number | null;
			/** `null` until the run completes. `true` when every `required` judge passed, `false` otherwise. */
			overall_passed?: boolean | null;
			/** `null` until the run completes. See [Get Check Run](https://docs.bland.ai/api-v2/get/agents-id-check-runs-run-id) for the verdict object. */
			verdicts?: Array<BlandaiJsonValue> | null;
			/** ID of the generated conversation set. `null` until generation starts. */
			simulation_set_id?: string | null;
			/** ID of the scoring run. `null` until scoring starts. */
			eval_run_id?: string | null;
			/** Why the run ended in `ERROR`, or `null`. */
			error_message?: string | null;
			/** ID of the user who started the run. With an API key, this is the user the key belongs to. `null` when no user was recorded. */
			triggered_by?: string | null;
			/** ISO 8601 timestamp the run was created. */
			created_at?: string | null;
			/** When scoring began. `null` while `PENDING`. */
			started_at?: string | null;
			/** When the run reached a terminal status. `null` while in flight. */
			completed_at?: string | null;
		} | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<{
			error?: string | null;
			message?: string | null;
		}> | null;
	};
	'agentExperiments.create': {
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<{
			message?: string | null;
			error?: string | null;
		}> | null;
		data?: {
			/** The new experiment, in `active` status. */
			experiment?: {
				/** Unique identifier for the experiment. Pass it as `{experiment_id}` on the other experiment endpoints. */
				id?: string | null;
				/** The agent the experiment belongs to. */
				agent_id?: string | null;
				/** `active` on creation. Becomes `completed` when the experiment ends; completion is terminal. */
				status?: string | null;
				/** `null` while active. On completion, one of `manual` (stopped through the API), `date_ended`, `quota_reached`, or `baseline_changed` (the baseline environment was repointed). */
				completed_reason?: string | null;
				/** The control environment: `production` or `staging`. */
				baseline_env?: string | null;
				/** The version currently pinned to `baseline_env`, read at request time. While the experiment is active this is the control arm. */
				baseline_current_version_id?: string | null;
				/** The version under test. */
				variant_version_id?: string | null;
				/** Share of eligible calls routed to the variant. */
				traffic_percentage?: number | null;
				/** The weekly schedule as submitted, or `null` when the variant is always eligible. */
				run_hours?: {
					timezone?: string | null;
					days?: {
						mon?: {
							start?: string | null;
							end?: string | null;
						} | null;
						tue?: {
							start?: string | null;
							end?: string | null;
						} | null;
						wed?: {
							start?: string | null;
							end?: string | null;
						} | null;
						thu?: {
							start?: string | null;
							end?: string | null;
						} | null;
						fri?: {
							start?: string | null;
							end?: string | null;
						} | null;
					} | null;
				} | null;
				/** When variant traffic begins, or `null` for immediately. */
				starts_at?: string | null;
				/** When the experiment completes on its own, or `null` for no end date. */
				ends_at?: string | null;
				/** Maximum connected variant calls, or `null` for no cap. */
				variant_call_quota?: number | null;
				/** Connected calls and new text conversations routed to the variant so far. Always `0` on creation; live while active, frozen at completion. */
				variant_calls_routed?: number | null;
				/** ID of the user who created the experiment, or `null` when no user is recorded. For a request made with an API key, this is the user who created the key. */
				created_by?: string | null;
				/** ISO 8601 timestamp of creation. */
				created_at?: string | null;
				/** `null` while active. */
				completed_at?: string | null;
			} | null;
		} | null;
	};
	'agentExperiments.get': {
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** The experiment. */
			experiment?: {
				/** Unique identifier for the experiment. */
				id?: string | null;
				/** The agent the experiment belongs to. */
				agent_id?: string | null;
				/** `active` or `completed`. Completion is terminal. */
				status?: string | null;
				/** `null` while active. On completion, one of `manual` (stopped through the API), `date_ended`, `quota_reached`, or `baseline_changed` (the baseline environment was repointed). */
				completed_reason?: string | null;
				/** The control environment: `production` or `staging`. */
				baseline_env?: string | null;
				/** The version currently pinned to `baseline_env`, read at request time. While the experiment is active this is the control arm; for a completed experiment it may no longer be the version it ran against. */
				baseline_current_version_id?: string | null;
				/** The version under test. */
				variant_version_id?: string | null;
				/** Share of eligible calls routed to the variant, `1` to `100`. */
				traffic_percentage?: number | null;
				/** Weekly schedule during which the variant receives traffic, or `null` when always eligible. `timezone` is an IANA name; `days` maps `mon` through `sun` to `{ "start": "HH:mm", "end": "HH:mm" }` windows in that timezone. A window whose `end` is earlier than its `start` wraps past midnight. */
				run_hours?: {
					timezone?: string | null;
					days?: {
						mon?: {
							start?: string | null;
							end?: string | null;
						} | null;
						tue?: {
							start?: string | null;
							end?: string | null;
						} | null;
						wed?: {
							start?: string | null;
							end?: string | null;
						} | null;
						thu?: {
							start?: string | null;
							end?: string | null;
						} | null;
						fri?: {
							start?: string | null;
							end?: string | null;
						} | null;
					} | null;
				} | null;
				/** When variant traffic begins, or `null` for immediately. */
				starts_at?: string | null;
				/** When the experiment completes on its own, or `null` for no end date. */
				ends_at?: string | null;
				/** Maximum connected variant calls, or `null` for no cap. */
				variant_call_quota?: number | null;
				/** Connected calls and new text conversations routed to the variant. Live while active, frozen at completion. */
				variant_calls_routed?: number | null;
				/** ID of the user who created the experiment, or `null` when no user is recorded. For a request made with an API key, this is the user who created the key. */
				created_by?: string | null;
				/** ISO 8601 timestamp of creation. */
				created_at?: string | null;
				/** ISO 8601 timestamp of completion, or `null` while active. */
				completed_at?: string | null;
				/** ID of the rollout that opened and drives this experiment, or `null` for an experiment created with [Create Experiment](https://docs.bland.ai/api-v2/post/agents-id-experiments). */
				rollout_id?: string | null;
			} | null;
		} | null;
	};
	'agentExperiments.list': {
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** Array of experiment objects, newest first. */
			experiments?: Array<{
				/** Unique identifier for the experiment. */
				id?: string | null;
				/** The agent the experiment belongs to. */
				agent_id?: string | null;
				/** `active` or `completed`. Completion is terminal. */
				status?: string | null;
				/** `null` while active. On completion, one of `manual` (stopped through the API), `date_ended`, `quota_reached`, or `baseline_changed` (the baseline environment was repointed). */
				completed_reason?: string | null;
				/** The control environment: `production` or `staging`. */
				baseline_env?: string | null;
				/** The version currently pinned to `baseline_env`, read at request time. For a completed experiment this may no longer be the version it ran against. */
				baseline_current_version_id?: string | null;
				/** The version under test. */
				variant_version_id?: string | null;
				/** Share of eligible calls routed to the variant, `1` to `100`. */
				traffic_percentage?: number | null;
				/** Weekly schedule (`timezone` plus per-day `{ start, end }` windows) during which the variant receives traffic, or `null` when always eligible. */
				run_hours?: Record<string, BlandaiJsonValue> | null;
				/** When variant traffic begins, or `null` for immediately. */
				starts_at?: string | null;
				/** When the experiment completes on its own, or `null` for no end date. */
				ends_at?: string | null;
				/** Maximum connected variant calls, or `null` for no cap. */
				variant_call_quota?: number | null;
				/** Connected calls and new text conversations routed to the variant. Live while active, frozen at completion. */
				variant_calls_routed?: number | null;
				/** ID of the user who created the experiment, or `null` when no user is recorded. For a request made with an API key, this is the user who created the key. */
				created_by?: string | null;
				/** ISO 8601 timestamp of creation. */
				created_at?: string | null;
				/** ISO 8601 timestamp of completion, or `null` while active. */
				completed_at?: string | null;
				/** ID of the rollout that opened and drives this experiment, or `null` for an experiment created with [Create Experiment](https://docs.bland.ai/api-v2/post/agents-id-experiments). */
				rollout_id?: string | null;
			}> | null;
		} | null;
	};
	'agentExperiments.stop': {
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** The stopped experiment. */
			experiment?: {
				/** Unique identifier for the experiment. */
				id?: string | null;
				/** The agent the experiment belonged to. */
				agent_id?: string | null;
				/** Always `completed` on success. */
				status?: string | null;
				/** Always `manual` on success. */
				completed_reason?: string | null;
				/** The control environment: `production` or `staging`. */
				baseline_env?: string | null;
				/** The version currently pinned to `baseline_env`, which all eligible traffic now runs. */
				baseline_current_version_id?: string | null;
				/** The version that was under test. */
				variant_version_id?: string | null;
				/** The share of eligible calls the variant was receiving when stopped. */
				traffic_percentage?: number | null;
				/** The weekly schedule that was in effect, or `null`. */
				run_hours?: Record<string, BlandaiJsonValue> | null;
				/** The configured start, or `null`. */
				starts_at?: string | null;
				/** The configured end date, or `null`. */
				ends_at?: string | null;
				/** The configured cap, or `null`. */
				variant_call_quota?: number | null;
				/** Final count of connected calls and new text conversations routed to the variant. */
				variant_calls_routed?: number | null;
				/** ID of the user who created the experiment, or `null` when no user is recorded. For a request made with an API key, this is the user who created the key. */
				created_by?: string | null;
				/** ISO 8601 timestamp of creation. */
				created_at?: string | null;
				/** ISO 8601 timestamp of this stop. */
				completed_at?: string | null;
			} | null;
		} | null;
	};
	'agentExperiments.update': {
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<{
			error?: string | null;
			message?: string | null;
		}> | null;
		data?: {
			/** The experiment after the update. */
			experiment?: {
				/** Unique identifier for the experiment. */
				id?: string | null;
				/** The agent the experiment belongs to. */
				agent_id?: string | null;
				/** `active`, or `completed` if the update lowered the quota below the routed count. */
				status?: string | null;
				/** `null` while active; `quota_reached` if this update completed the experiment. */
				completed_reason?: string | null;
				/** The control environment: `production` or `staging`. Not editable. */
				baseline_env?: string | null;
				/** The version currently pinned to `baseline_env`, read at request time. */
				baseline_current_version_id?: string | null;
				/** The version under test. Not editable. */
				variant_version_id?: string | null;
				/** The current share of eligible calls routed to the variant. */
				traffic_percentage?: number | null;
				/** The current weekly schedule, or `null` when always eligible. */
				run_hours?: Record<string, BlandaiJsonValue> | null;
				/** When variant traffic begins, or `null` for immediately. */
				starts_at?: string | null;
				/** When the experiment completes on its own, or `null` for no end date. */
				ends_at?: string | null;
				/** The current cap on connected variant calls, or `null` for no cap. */
				variant_call_quota?: number | null;
				/** Connected calls and new text conversations routed to the variant so far. */
				variant_calls_routed?: number | null;
				/** ID of the user who created the experiment, or `null` when no user is recorded. For a request made with an API key, this is the user who created the key. */
				created_by?: string | null;
				/** ISO 8601 timestamp of creation. */
				created_at?: string | null;
				/** `null` while active. */
				completed_at?: string | null;
			} | null;
		} | null;
	};
	'agentIdentity.downloadContactCard': FileOutput;
	'agentIdentity.get': {
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** Unique identifier for the identity record. Distinct from the agent ID. */
			id?: string | null;
			/** The organization that owns the agent. */
			org_id?: string | null;
			/** The agent the identity belongs to. */
			agent_id?: string | null;
			/** The name shown to the recipient. Seeded from the agent's name on first read. */
			display_name?: string | null;
			/** Short line describing the agent. Empty string when unset. */
			tagline?: string | null;
			/** Contact email on the card. Empty string when unset. */
			support_email?: string | null;
			/** Website on the card. Empty string when unset. */
			website?: string | null;
			/** Postal address on the card. Empty string when unset. */
			address?: string | null;
			/** ID of the stored logo, or `null` when no logo has been uploaded. */
			logo_file_id?: string | null;
			/** ID of the generated contact card file. Rebuilt whenever a card field changes, so this value moves after an update. */
			vcf_file_id?: string | null;
			/** Whether the contact card is delivered automatically. Defaults to `false`. */
			vcf_delivery_enabled?: boolean | null;
			/** Whether rich messaging is allowed for this agent. Defaults to `true`. */
			rcs_enabled?: boolean | null;
			/** Whether verified caller display is switched on for this agent. */
			bcid_enabled?: boolean | null;
			/** Registration state of the verified caller display: `not_submitted`, `submitted`, `pending_review`, `approved`, or `rejected`. */
			bcid_status?: string | null;
			/** The stored registration payload, or `null` when nothing has been submitted. */
			bcid_submission?: Record<string, BlandaiJsonValue> | null;
			/** The agent's bound numbers in E.164, as returned by [Get Agent Inbound Numbers](https://docs.bland.ai/api-v2/get/agents-id-inbound). Empty when no number is attached. */
			phone_numbers?: Array<string> | null;
			/** Short-lived signed URL for the logo, or `null` when there is no logo. */
			logo_url?: string | null;
			/** Short-lived signed URL for the contact card file, or `null` when none exists. */
			vcf_url?: string | null;
			/** ISO 8601 timestamp of when the identity was created. */
			created_at?: string | null;
			/** ISO 8601 timestamp of the last change. */
			updated_at?: string | null;
		} | null;
	};
	'agentIdentity.sendTestContactCard': {
		/** `null` on success, or a list of error objects if the request failed. Returns `402 PAYMENT_REQUIRED` when the organization's balance will not cover a message. Returns `409` when the channel cannot carry the card, with `error` set to `NO_BOUND_NUMBER`, `NO_RCS_SENDER`, `RCS_SENDER_NOT_READY`, or… */
		errors?: Array<{
			error?: string | null;
			message?: string | null;
		}> | null;
		data?: {
			/** The channel you requested. */
			channel?: string | null;
			/** The destination number, normalized to E.164. */
			to?: string | null;
			/** The agent number the card was sent from. */
			from?: string | null;
			/** How it was actually delivered: `mms`, `imessage`, or `rcs`. This can differ from `channel` when the requested channel falls back. */
			delivered_via?: string | null;
			/** Provider identifier for the sent message, or `null` when the channel does not return one. */
			message_sid?: string | null;
			/** Present only when there is something worth saying about how the send was handled. */
			note?: string | null;
		} | null;
	};
	'agentIdentity.update': {
		/** The updated identity. See [Get Agent Identity](https://docs.bland.ai/api-v2/get/agents-id-identity) for every field. */
		data?: {
			id?: string | null;
			org_id?: string | null;
			agent_id?: string | null;
			display_name?: string | null;
			tagline?: string | null;
			support_email?: string | null;
			website?: string | null;
			address?: string | null;
			logo_file_id?: BlandaiJsonValue | null;
			vcf_file_id?: string | null;
			vcf_delivery_enabled?: boolean | null;
			rcs_enabled?: boolean | null;
			bcid_enabled?: boolean | null;
			bcid_status?: string | null;
			bcid_submission?: BlandaiJsonValue | null;
			phone_numbers?: Array<BlandaiJsonValue> | null;
			logo_url?: BlandaiJsonValue | null;
			vcf_url?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		/** `null` on success, or a list of error objects if the request failed. Validation failures return `400 BAD_REQUEST` with a message naming the field. */
		errors?: Array<{
			error?: string | null;
			message?: string | null;
		}> | null;
	};
	'agentIdentity.uploadLogo': {
		/** The updated identity. See [Get Agent Identity](https://docs.bland.ai/api-v2/get/agents-id-identity) for every field. */
		data?: {
			id?: string | null;
			org_id?: string | null;
			agent_id?: string | null;
			display_name?: string | null;
			tagline?: string | null;
			support_email?: string | null;
			website?: string | null;
			address?: string | null;
			logo_file_id?: string | null;
			vcf_file_id?: string | null;
			vcf_delivery_enabled?: boolean | null;
			rcs_enabled?: boolean | null;
			bcid_enabled?: boolean | null;
			bcid_status?: string | null;
			bcid_submission?: BlandaiJsonValue | null;
			phone_numbers?: Array<BlandaiJsonValue> | null;
			logo_url?: string | null;
			vcf_url?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<{
			error?: string | null;
			message?: string | null;
		}> | null;
	};
	'agentLibrary.archiveNode': {
		/** The new archive entry. */
		data?: {
			/** Unique identifier for the archive entry. Use it with [Delete Archived Node](https://docs.bland.ai/api-v2/delete/agents-library-archived-nodes-archived-node-id). */
			id?: string | null;
			/** The agent the node was archived from. */
			agent_id?: string | null;
			/** The agent's name at archive time. */
			agent_name?: string | null;
			/** Taken from `node.data.name`, or `Untitled node` when absent. */
			name?: string | null;
			/** The value of `node.type`. */
			kind?: string | null;
			/** The first 160 characters of `node.data.rule`, or of `node.data.prompt` when there is no rule. `null` when the node has neither. */
			description?: string | null;
			/** The node payload as submitted. */
			node?: {
				id?: string | null;
				type?: string | null;
				position?: {
					x?: number | null;
					y?: number | null;
				} | null;
				data?: {
					name?: string | null;
					rule?: string | null;
					target?: {
						kind?: string | null;
						label?: string | null;
					} | null;
					loopWhile?: string | null;
					variables?: Array<{
						id?: string | null;
						key?: string | null;
						value?: string | null;
						type?: string | null;
						accurateSpelling?: boolean | null;
					}> | null;
					entry?: {
						mode?: string | null;
						label?: string | null;
						description?: string | null;
						alwaysPick?: boolean | null;
						conditions?: Array<BlandaiJsonValue> | null;
					} | null;
				} | null;
			} | null;
			/** ISO 8601 timestamp of when the node was archived. */
			created_at?: string | null;
		} | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'agentLibrary.deleteArchivedNode': {
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** The deleted entry's ID. */
			id?: string | null;
		} | null;
	};
	'agentLibrary.fileScenario': {
		/** The saved filing. */
		data?: {
			/** The agent the scenario belongs to. */
			agent_id?: string | null;
			/** The scenario's node ID. */
			node_id?: string | null;
			/** The folder the scenario is now in, or `null` if it was taken out. */
			folder_id?: string | null;
		} | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'agentLibrary.listArchivedNodes': {
		/** Array of archived node objects, most recently archived first. */
		data?: Array<{
			/** Unique identifier for the archive entry. */
			id?: string | null;
			/** The agent the node was archived from. May reference an agent that has since been deleted. */
			agent_id?: string | null;
			/** The source agent's name as it was at archive time. Kept even if the agent is later renamed or deleted. */
			agent_name?: string | null;
			/** The node's name at archive time, or `Untitled node` when it had none. */
			name?: string | null;
			/** The archived node's type, for example `scenario`, `complex-scenario`, or `auth-zone`. */
			kind?: string | null;
			/** The first 160 characters of the node's rule or prompt at archive time. `null` when the node had neither. */
			description?: string | null;
			/** The complete node payload (`id`, `type`, `position`, `data`, and for containers `data.flow`). Re-insertable into any agent's graph. */
			node?: {
				id?: string | null;
				type?: string | null;
				position?: {
					x?: number | null;
					y?: number | null;
				} | null;
				data?: {
					name?: string | null;
					rule?: string | null;
					target?: {
						kind?: string | null;
						label?: string | null;
					} | null;
					loopWhile?: string | null;
					variables?: Array<BlandaiJsonValue> | null;
					entry?: {
						mode?: string | null;
						label?: string | null;
						description?: string | null;
						alwaysPick?: boolean | null;
						conditions?: Array<BlandaiJsonValue> | null;
					} | null;
				} | null;
			} | null;
			/** ISO 8601 timestamp of when the node was archived. */
			created_at?: string | null;
		}> | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'agentLibrary.listScenarioFolders': {
		/** One entry per filed scenario. */
		data?: Array<{
			/** The agent the scenario belongs to. */
			agent_id?: string | null;
			/** The scenario's node ID: the `id` of a scenario from [List Library Scenarios](https://docs.bland.ai/api-v2/get/agents-library-scenarios). */
			node_id?: string | null;
			/** The folder the scenario is filed in. */
			folder_id?: string | null;
		}> | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'agentLibrary.listScenarios': {
		data?: Array<{
			/** Scenario objects within a group. */
			scenarios?: Array<{
				/** The node's ID inside its source agent. Remap IDs before inserting the node into another graph. */
				id?: string | null;
				/** The node's name, or `Untitled node` when it has none. */
				name?: string | null;
				/** The node type. One of `scenario`, `complex-scenario`, `auth`, `complex-auth`, `auth-zone`. */
				kind?: string | null;
				/** The first 160 characters of the node's rule or prompt, whitespace collapsed. `null` when the node has neither. */
				description?: string | null;
				/** Present only for container nodes (those with a nested `data.flow`). Each entry has `id`, `name`, and `kind` (the child step's node type). Start and end pills are excluded. */
				children?: Array<{
					id?: string | null;
					name?: string | null;
					kind?: string | null;
				}> | null;
				/** The complete node as stored in the source agent's version snapshot (`id`, `type`, `position`, `data`, and for containers `data.flow`). Insertable as-is. */
				node?: {
					id?: string | null;
					type?: string | null;
					position?: {
						x?: number | null;
						y?: number | null;
					} | null;
					data?: {
						name?: string | null;
						rule?: string | null;
						target?: {
							kind?: string | null;
							label?: string | null;
						} | null;
						loopWhile?: string | null;
						variables?: Array<{
							id?: string | null;
							key?: string | null;
							value?: string | null;
							type?: string | null;
							accurateSpelling?: boolean | null;
						}> | null;
						entry?: {
							mode?: string | null;
							label?: string | null;
							description?: string | null;
							alwaysPick?: boolean | null;
							conditions?: Array<BlandaiJsonValue> | null;
						} | null;
						flow?: {
							nodes?: Array<{
								id?: string | null;
								type?: string | null;
								position?: {
									x?: number | null;
									y?: number | null;
								} | null;
								data?: {
									name?: string | null;
									prompt?: string | null;
									useStaticText?: boolean | null;
									loopWhile?: string | null;
									variables?: Array<BlandaiJsonValue> | null;
									useAudioExtraction?: boolean | null;
									ignorePreviousExtractions?: boolean | null;
									settings?: Record<string, BlandaiJsonValue> | null;
								} | null;
							}> | null;
							edges?: Array<{
								id?: string | null;
								source?: string | null;
								target?: string | null;
							}> | null;
						} | null;
					} | null;
				} | null;
			}> | null;
			agent_id?: string | null;
			agent_name?: string | null;
		}> | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'agentMigrations.cancelTranslation': {
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<{
			error?: string | null;
			message?: string | null;
		}> | null;
		data?: {
			/** The cancelled run's ID. */
			id?: string | null;
			/** Always `CANCELLED`. */
			status?: string | null;
		} | null;
	};
	'agentMigrations.getTranslation': {
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** The run record. */
			run?: {
				/** Unique identifier for the run. */
				id?: string | null;
				/** One of `PENDING` (queued), `RUNNING` (pathways being processed), `FINALIZING` (all pathways done, agent being created; can no longer be cancelled), `COMPLETE`, `FAILED`, `CANCELLED`. The last three are terminal. */
				status?: string | null;
				/** Number of pathways in the job. */
				total_pathways?: number | null;
				/** Pathways processed so far. */
				completed_pathways?: number | null;
				/** `null` until the run is terminal. On `COMPLETE`, see the result object below. Also `null` on `FAILED` or `CANCELLED` unless a result had already been written. */
				result?: {
					/** One entry per pathway, in job order. Each has `pathway_id`, `mode` (`one_to_one` or `translate`), `pathway_name`, `scenario_names` (the scenarios produced from it), `warnings` (strings), and, for `translate` entries only, `report` (the planner's accounting: `architectureSummary`, `dispositions`,… */
					per_pathway?: Array<{
						pathway_id?: string | null;
						mode?: string | null;
						pathway_name?: string | null;
						scenario_names?: Array<string> | null;
						warnings?: Array<BlandaiJsonValue> | null;
						report?: {
							architectureSummary?: string | null;
							dispositions?: Array<{
								nodeIds?: Array<string> | null;
								disposition?: string | null;
								rationale?: string | null;
							}> | null;
							droppedOrApproximated?: Array<BlandaiJsonValue> | null;
							openQuestions?: Array<BlandaiJsonValue> | null;
						} | null;
					}> | null;
					/** Present when the job was started with `create: false`. The combined scenario nodes from every pathway, each with `id`, `type` (`scenario` or `complex-scenario`), `position`, and `data`, ready to add to an existing agent with [Create Agent… */
					scenarios?: Array<BlandaiJsonValue> | null;
					/** All pathways' warnings combined, plus job-level notes such as a global prompt that was not carried over. */
					warnings?: Array<BlandaiJsonValue> | null;
					/** Structural checks on the combined result: `errors` and `warnings` (arrays of strings). */
					lint?: {
						errors?: Array<BlandaiJsonValue> | null;
						warnings?: Array<BlandaiJsonValue> | null;
					} | null;
					/** Present when the job created an agent. The agent record: `id`, `org_id`, `name`, `created_by` (`string | null`), `created_at`, `updated_at`, `deleted_at` (`null`). */
					agent?: {
						id?: string | null;
						org_id?: string | null;
						name?: string | null;
						created_by?: string | null;
						created_at?: string | null;
						updated_at?: string | null;
						deleted_at?: BlandaiJsonValue | null;
					} | null;
					/** Present when the job created an agent. Its first version: `id`, `org_id`, `agent_id`, `branch_id` (`null`), `snapshot` (the full agent configuration, abbreviated in the example below), `name`, `created_via` (`manual`), `revision` (`0`), `created_by`, `created_at`. */
					version?: {
						id?: string | null;
						org_id?: string | null;
						agent_id?: string | null;
						branch_id?: BlandaiJsonValue | null;
						snapshot?: {
							behavior?: {
								nodes?: Array<{
									id?: string | null;
									type?: string | null;
									position?: {
										x?: number | null;
										y?: number | null;
									} | null;
									data?: {
										number?: string | null;
										prompt?: string | null;
										loopWhile?: string | null;
										variables?: Array<BlandaiJsonValue> | null;
										name?: string | null;
										rule?: string | null;
										target?: {
											kind?: string | null;
											label?: string | null;
										} | null;
										entry?: {
											mode?: string | null;
											label?: string | null;
											description?: string | null;
											alwaysPick?: boolean | null;
											conditions?: Array<BlandaiJsonValue> | null;
										} | null;
										flow?: {
											nodes?: Array<{
												id?: string | null;
												type?: string | null;
												position?: {
													x?: number | null;
													y?: number | null;
												} | null;
												data?: {
													name?: string | null;
													prompt?: string | null;
													useStaticText?: boolean | null;
													loopWhile?: string | null;
													variables?: Array<BlandaiJsonValue> | null;
													useAudioExtraction?: boolean | null;
													ignorePreviousExtractions?: boolean | null;
													settings?: Record<string, BlandaiJsonValue> | null;
												} | null;
											}> | null;
											edges?: Array<{
												id?: string | null;
												source?: string | null;
												target?: string | null;
											}> | null;
										} | null;
									} | null;
								}> | null;
								edges?: Array<{
									id?: string | null;
									source?: string | null;
									target?: string | null;
									data?: {
										mode?: string | null;
										label?: string | null;
										description?: string | null;
										alwaysPick?: boolean | null;
										conditions?: Array<BlandaiJsonValue> | null;
									} | null;
								}> | null;
							} | null;
							settings?: {
								displayName?: string | null;
								systemPrompt?: string | null;
								voice?: string | null;
								languages?: Array<string> | null;
								enableMemory?: boolean | null;
								interruptionSensitivity?: number | null;
								backgroundNoise?: string | null;
							} | null;
							contact?: {
								inboundNumbers?: Array<BlandaiJsonValue> | null;
							} | null;
						} | null;
						name?: string | null;
						created_via?: string | null;
						revision?: number | null;
						created_by?: string | null;
						created_at?: string | null;
					} | null;
				} | null;
				/** Set on `FAILED` or `CANCELLED`, for example `TRANSLATION_CANCELLED`, `TRANSLATION_TIMED_OUT`, or `TRANSLATION_START_FAILED`. `null` otherwise. */
				error_code?: string | null;
				/** Human-readable failure reason, safe to show to users. `null` unless `error_code` is set. */
				error_message?: string | null;
				/** ISO 8601 timestamp of when the run was created. */
				created_at?: string | null;
				/** ISO 8601 timestamp of when the run reached a terminal state, or `null` while it is still active. */
				completed_at?: string | null;
			} | null;
		} | null;
	};
	'agentMigrations.migratePathway': {
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<{
			error?: string | null;
			message?: string | null;
		}> | null;
		data?: {
			/** The planner's migration plan. It references legacy nodes by ID rather than repeating their content. */
			plan?: {
				/** Proposed agent display name. */
				displayName?: string | null;
				/** The prompt for the agent's central hub node, including a routing directory naming every scenario. */
				hubPrompt?: string | null;
				/** Spoken languages detected for the agent. Omitted when the planner did not set any. */
				languages?: Array<string> | null;
				/** Request-data keys the pathway relied on, as `{ key, value }` pairs. Omitted when none. */
				requestData?: Array<BlandaiJsonValue> | null;
				/** Planned scenarios. Each has `kind` (`simple`, `complex`, or `auth-zone`), `name`, and `entry` (`mode` of `llm` or `deterministic`, `label`, and optional `description`, `alwaysPick`, `conditions`). A `simple` scenario carries `ruleParts` (text pieces, each either `{ text }` or `{ legacyPromptOf:… */
				scenarios?: Array<{
					kind?: string | null;
					name?: string | null;
					entry?: {
						mode?: string | null;
						label?: string | null;
						description?: string | null;
					} | null;
					ruleParts?: Array<{
						legacyPromptOf?: string | null;
					}> | null;
					variablesFrom?: Array<string> | null;
					settingsFrom?: string | null;
				}> | null;
				/** Planned end-call nodes, each with `name`, `entry`, `promptParts`, and optional `variablesFrom` and `extraVariables`. */
				endCalls?: Array<BlandaiJsonValue> | null;
				/** The planner's accounting: `architectureSummary` (string), `dispositions` (one entry per legacy node group with `nodeIds`, `disposition`, `rationale`), `droppedOrApproximated` (entries with `item`, `severity` of `blocking`, `behavioral`, or `cosmetic`, and `note`), and `openQuestions` (strings). */
				report?: {
					architectureSummary?: string | null;
					dispositions?: Array<{
						nodeIds?: Array<string> | null;
						disposition?: string | null;
						rationale?: string | null;
					}> | null;
					droppedOrApproximated?: Array<BlandaiJsonValue> | null;
					openQuestions?: Array<BlandaiJsonValue> | null;
				} | null;
			} | null;
			/** The proposed agent configuration: `behavior` (`nodes` and `edges`), `settings`, `contact`, and optionally `knowledge`. This is the same shape [Create Agent Version](https://docs.bland.ai/api-v2/post/agents-id-versions) accepts, so you can edit it and save it to any agent. Abbreviated in the… */
			snapshot?: {
				behavior?: {
					nodes?: Array<{
						id?: string | null;
						type?: string | null;
						position?: {
							x?: number | null;
							y?: number | null;
						} | null;
						data?: {
							number?: string | null;
							prompt?: string | null;
							loopWhile?: string | null;
							variables?: Array<{
								id?: string | null;
								key?: string | null;
								value?: string | null;
								type?: string | null;
								accurateSpelling?: boolean | null;
							}> | null;
							name?: string | null;
							rule?: string | null;
							target?: {
								kind?: string | null;
								label?: string | null;
							} | null;
							entry?: {
								mode?: string | null;
								label?: string | null;
								description?: string | null;
								alwaysPick?: boolean | null;
								conditions?: Array<BlandaiJsonValue> | null;
							} | null;
						} | null;
					}> | null;
					edges?: Array<{
						id?: string | null;
						source?: string | null;
						target?: string | null;
						data?: {
							mode?: string | null;
							label?: string | null;
							description?: string | null;
							alwaysPick?: boolean | null;
							conditions?: Array<BlandaiJsonValue> | null;
						} | null;
					}> | null;
				} | null;
				settings?: {
					displayName?: string | null;
					systemPrompt?: string | null;
					voice?: string | null;
					languages?: Array<string> | null;
					enableMemory?: boolean | null;
					interruptionSensitivity?: number | null;
					backgroundNoise?: string | null;
				} | null;
				contact?: {
					inboundNumbers?: Array<BlandaiJsonValue> | null;
				} | null;
			} | null;
			/** Structural checks on the snapshot: `errors` (array of strings; non-empty blocks creation) and `warnings` (array of strings). */
			lint?: {
				errors?: Array<BlandaiJsonValue> | null;
				warnings?: Array<BlandaiJsonValue> | null;
			} | null;
			/** Planner usage for the run: `inputTokens`, `outputTokens`, and `iterations`. */
			usage?: {
				inputTokens?: number | null;
				outputTokens?: number | null;
				iterations?: number | null;
			} | null;
			/** `false` for a dry run, `true` when an agent and first version were saved. */
			created?: boolean | null;
			/** Present only when `created` is `true`. The new agent record: `id`, `org_id`, `name`, `created_by` (`string | null`), `created_at`, `updated_at`, and `deleted_at` (`null`). Its `dev`, `staging`, and `production` environments are created unpinned; see [Get… */
			agent?: Record<string, BlandaiJsonValue> | null;
			/** Present only when `created` is `true`. The agent's first version: `id`, `org_id`, `agent_id`, `branch_id` (`null`), `snapshot` (identical to `data.snapshot`), `name` (`Migrated from pathway: <pathway name>`), `created_via` (`manual`), `revision` (`0`), `created_by` (`string | null`), and… */
			version?: Record<string, BlandaiJsonValue> | null;
		} | null;
	};
	'agentMigrations.migratePathways': {
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<{
			error?: string | null;
			message?: string | null;
		}> | null;
		data?: {
			/** `true` when an agent and first version were saved, `false` in convert-only mode. */
			created?: boolean | null;
			/** Present when `created` is `true`. The new agent record: `id`, `org_id`, `name`, `created_by` (`string | null`), `created_at`, `updated_at`, and `deleted_at` (`null`). See [Get Agent](https://docs.bland.ai/api-v2/get/agents-id) for its environments. */
			agent?: {
				id?: string | null;
				org_id?: string | null;
				name?: string | null;
				created_by?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
				deleted_at?: BlandaiJsonValue | null;
			} | null;
			/** Present when `created` is `true`. The agent's first version: `id`, `org_id`, `agent_id`, `branch_id` (`null`), `snapshot` (the full agent configuration, abbreviated in the example below), `name` (`Migrated from N pathway(s)`), `created_via` (`manual`), `revision` (`0`), `created_by` (`string |… */
			version?: {
				id?: string | null;
				org_id?: string | null;
				agent_id?: string | null;
				branch_id?: BlandaiJsonValue | null;
				snapshot?: {
					behavior?: {
						nodes?: Array<{
							id?: string | null;
							type?: string | null;
							position?: {
								x?: number | null;
								y?: number | null;
							} | null;
							data?: {
								number?: string | null;
								prompt?: string | null;
								loopWhile?: string | null;
								variables?: Array<BlandaiJsonValue> | null;
								name?: string | null;
								rule?: string | null;
								target?: {
									kind?: string | null;
									label?: string | null;
								} | null;
								entry?: {
									mode?: string | null;
									label?: string | null;
									description?: string | null;
									alwaysPick?: boolean | null;
									conditions?: Array<BlandaiJsonValue> | null;
								} | null;
								flow?: {
									nodes?: Array<{
										id?: string | null;
										type?: string | null;
										position?: {
											x?: number | null;
											y?: number | null;
										} | null;
										data?: {
											name?: string | null;
											prompt?: string | null;
											useStaticText?: boolean | null;
											loopWhile?: string | null;
											variables?: Array<BlandaiJsonValue> | null;
											useAudioExtraction?: boolean | null;
											ignorePreviousExtractions?: boolean | null;
											settings?: Record<string, BlandaiJsonValue> | null;
										} | null;
									}> | null;
									edges?: Array<{
										id?: string | null;
										source?: string | null;
										target?: string | null;
									}> | null;
								} | null;
							} | null;
						}> | null;
						edges?: Array<{
							id?: string | null;
							source?: string | null;
							target?: string | null;
							data?: {
								mode?: string | null;
								label?: string | null;
								description?: string | null;
								alwaysPick?: boolean | null;
								conditions?: Array<BlandaiJsonValue> | null;
							} | null;
						}> | null;
					} | null;
					settings?: {
						displayName?: string | null;
						systemPrompt?: string | null;
						voice?: string | null;
						languages?: Array<string> | null;
						enableMemory?: boolean | null;
						interruptionSensitivity?: number | null;
						backgroundNoise?: string | null;
					} | null;
					contact?: {
						inboundNumbers?: Array<BlandaiJsonValue> | null;
					} | null;
				} | null;
				name?: string | null;
				created_via?: string | null;
				revision?: number | null;
				created_by?: string | null;
				created_at?: string | null;
			} | null;
			/** Present when `created` is `false`. One `complex-scenario` node per pathway, each with `id`, `type`, `position`, and `data` (including the nested `data.flow`). IDs are unique within the response; remap them if they collide with nodes already in your agent. */
			scenarios?: Array<BlandaiJsonValue> | null;
			/** Human-readable notes about constructs the conversion could not carry faithfully. In convert-only mode this also notes each pathway whose global prompt or memory setting was not carried, since those belong to the agent rather than a scenario. When several pathways have global prompts in create… */
			warnings?: Array<BlandaiJsonValue> | null;
			/** Structural checks on the converted result: `errors` (always empty on success) and `warnings` (array of strings). */
			lint?: {
				errors?: Array<BlandaiJsonValue> | null;
				warnings?: Array<BlandaiJsonValue> | null;
			} | null;
		} | null;
	};
	'agentMigrations.migratePersona': {
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<{
			error?: string | null;
			message?: string | null;
		}> | null;
		data?: {
			/** The new agent record. */
			agent?: {
				/** Unique identifier for the agent. */
				id?: string | null;
				/** The organization that owns the agent. */
				org_id?: string | null;
				/** The agent's display name. */
				name?: string | null;
				/** ID of the user who ran the migration. With an API key, this is the user the key belongs to. `null` when no user was recorded. */
				created_by?: string | null;
				/** ISO 8601 timestamp of creation. */
				created_at?: string | null;
				/** ISO 8601 timestamp of the last update. */
				updated_at?: string | null;
				/** Always `null` on a live agent. */
				deleted_at?: BlandaiJsonValue | null;
			} | null;
			/** The agent's first version, saved on the dev timeline. */
			version?: {
				/** Unique identifier for the version. */
				id?: string | null;
				/** The organization that owns the version. */
				org_id?: string | null;
				/** The agent this version belongs to. */
				agent_id?: string | null;
				/** Always `null`; migrations save to the dev timeline, not a branch. */
				branch_id?: BlandaiJsonValue | null;
				/** The full agent configuration (`behavior`, `settings`, `contact`, and `knowledge` when the persona had knowledge base items). Same shape as [Create Agent Version](https://docs.bland.ai/api-v2/post/agents-id-versions) accepts. Abbreviated in the example below. */
				snapshot?: {
					behavior?: {
						nodes?: Array<{
							id?: string | null;
							type?: string | null;
							position?: {
								x?: number | null;
								y?: number | null;
							} | null;
							data?: {
								number?: string | null;
								prompt?: string | null;
								loopWhile?: string | null;
								variables?: Array<BlandaiJsonValue> | null;
								name?: string | null;
								rule?: string | null;
								target?: {
									kind?: string | null;
									label?: string | null;
								} | null;
								entry?: {
									mode?: string | null;
									label?: string | null;
									description?: string | null;
									alwaysPick?: boolean | null;
									conditions?: Array<BlandaiJsonValue> | null;
								} | null;
								flow?: {
									nodes?: Array<{
										id?: string | null;
										type?: string | null;
										position?: {
											x?: number | null;
											y?: number | null;
										} | null;
										data?: {
											name?: string | null;
											prompt?: string | null;
											useStaticText?: boolean | null;
											loopWhile?: string | null;
											variables?: Array<BlandaiJsonValue> | null;
											useAudioExtraction?: boolean | null;
											ignorePreviousExtractions?: boolean | null;
											settings?: Record<string, BlandaiJsonValue> | null;
										} | null;
									}> | null;
									edges?: Array<{
										id?: string | null;
										source?: string | null;
										target?: string | null;
									}> | null;
								} | null;
							} | null;
						}> | null;
						edges?: Array<{
							id?: string | null;
							source?: string | null;
							target?: string | null;
							data?: {
								mode?: string | null;
								label?: string | null;
								description?: string | null;
								alwaysPick?: boolean | null;
								conditions?: Array<BlandaiJsonValue> | null;
							} | null;
						}> | null;
					} | null;
					settings?: {
						displayName?: string | null;
						systemPrompt?: string | null;
						voice?: string | null;
						languages?: Array<string> | null;
						enableMemory?: boolean | null;
						interruptionSensitivity?: number | null;
						backgroundNoise?: string | null;
					} | null;
					contact?: {
						inboundNumbers?: Array<BlandaiJsonValue> | null;
					} | null;
					knowledge?: {
						kbIds?: Array<string> | null;
					} | null;
				} | null;
				/** `Migrated from persona: <persona name>`. */
				name?: string | null;
				/** Always `manual`. */
				created_via?: string | null;
				/** Always `0` on a new version. */
				revision?: number | null;
				/** ID of the user who ran the migration. With an API key, this is the user the key belongs to. `null` when no user was recorded. */
				created_by?: string | null;
				/** ISO 8601 timestamp of creation. */
				created_at?: string | null;
			} | null;
			/** Human-readable notes about constructs the one-to-one conversion could not carry faithfully. Review each before publishing the agent. */
			warnings?: Array<BlandaiJsonValue> | null;
			/** Structural checks on the saved snapshot: `errors` (always empty on a `201`) and `warnings` (array of strings). */
			lint?: {
				errors?: Array<BlandaiJsonValue> | null;
				warnings?: Array<BlandaiJsonValue> | null;
			} | null;
		} | null;
	};
	'agentMigrations.startTranslation': {
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<{
			error?: string | null;
			message?: string | null;
		}> | null;
		data?: {
			/** The new run, always in `PENDING` status. */
			run?: {
				/** Unique identifier for the run. Pass it as `{run_id}` when polling or cancelling. */
				id?: string | null;
				/** `PENDING` on creation. Later one of `RUNNING`, `FINALIZING`, `COMPLETE`, `FAILED`, `CANCELLED`. */
				status?: string | null;
				/** Number of pathways in the job. */
				total_pathways?: number | null;
				/** Pathways processed so far. `0` on creation. */
				completed_pathways?: number | null;
				/** Always `null` until the run reaches a terminal state. */
				result?: BlandaiJsonValue | null;
				/** `null` on creation. */
				error_code?: string | null;
				/** `null` on creation. */
				error_message?: string | null;
				/** ISO 8601 timestamp of when the run was created. */
				created_at?: string | null;
				/** Always `null` until the run reaches a terminal state. */
				completed_at?: BlandaiJsonValue | null;
			} | null;
		} | null;
	};
	'agentOnboarding.approve': {
		/** Confirmation that the code was claimed for this org. */
		data?: {
			/** `approved`. */
			status?: string | null;
			/** The org the code was claimed for. */
			org_id?: string | null;
			/** The number provisioned for this org's Agent Phone Plan, or `null` when the code was approved with `skip_plan: true` and the org has no plan. */
			phone_number?: string | null;
			/** The `client_name` the bot passed to `/start`, if any. */
			client_name?: string | null;
			/** The first 14 characters of the API key that will be issued to the bot, the same handle Settings > API Keys shows. Display only, never the key itself. */
			key_prefix?: string | null;
		} | null;
		/** `null` on success. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'agentVariables.delete': {
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** Always `true` on success, whether or not a variable with that key existed. */
			deleted?: boolean | null;
		} | null;
	};
	'agentVariables.list': {
		/** Array of variable objects ordered by `variable_key` ascending. Empty when the environment has no variables. */
		data?: Array<{
			/** The variable's key, as referenced by `{{env.KEY}}`. */
			variable_key?: string | null;
			/** The stored value: any JSON value. For a variable saved with `is_secret`, this is the `{{SECRET.NAME}}` reference the server stored in place of the raw value; the secret itself is never returned. */
			value?:
				| (
						| string
						| {
								open?: string | null;
								close?: string | null;
								timezone?: string | null;
						  }
				  )
				| null;
			/** ISO 8601 timestamp of the last write. */
			updated_at?: string | null;
		}> | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'agentVariables.set': {
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** The key that was written, as trimmed. */
			variable_key?: string | null;
		} | null;
	};
	'agentVersions.create': {
		/** The saved version. */
		data?: {
			/** Unique identifier for the version. Send it back as `parent_version_id` on your next save. */
			id?: string | null;
			/** The organization that owns the agent. Omitted on autosave responses. */
			org_id?: string | null;
			/** The agent this version belongs to. */
			agent_id?: string | null;
			/** The branch the version was saved onto, or `null` on the dev timeline. */
			branch_id?: string | null;
			/** The configuration as saved: `behavior`, `settings`, `contact`, and `knowledge` when supplied. Omitted on autosave responses. */
			snapshot?: {
				behavior?: {
					nodes?: Array<{
						id?: string | null;
						type?: string | null;
						position?: {
							x?: number | null;
							y?: number | null;
						} | null;
						data?: {
							name?: string | null;
							rule?: string | null;
							target?: {
								kind?: string | null;
								label?: string | null;
							} | null;
							loopWhile?: string | null;
							variables?: Array<BlandaiJsonValue> | null;
							entry?: {
								mode?: string | null;
								label?: string | null;
								description?: string | null;
								alwaysPick?: boolean | null;
								conditions?: Array<BlandaiJsonValue> | null;
							} | null;
						} | null;
					}> | null;
					edges?: Array<{
						id?: string | null;
						source?: string | null;
						target?: string | null;
					}> | null;
				} | null;
				settings?: {
					displayName?: string | null;
					systemPrompt?: string | null;
					languages?: Array<string> | null;
					enableMemory?: boolean | null;
					backgroundNoise?: string | null;
				} | null;
				contact?: {
					inboundNumbers?: Array<string> | null;
				} | null;
				knowledge?: {
					kbIds?: Array<BlandaiJsonValue> | null;
				} | null;
			} | null;
			/** The version's display name, or `null` if none was given. */
			name?: string | null;
			/** `manual` or `autosave`. */
			created_via?: string | null;
			/** Starts at `0` and increments each time an autosave rewrites this row in place. Send it back as `parent_revision` on your next save. */
			revision?: number | null;
			/** ID of the user who saved the version. With an API key, this is the user the key belongs to. `null` when no user was recorded. */
			created_by?: string | null;
			/** ISO 8601 timestamp of the first write. Not updated when an autosave rewrites the row. */
			created_at?: string | null;
			/** A signature the dashboard's collaborative editor uses to merge concurrent edits. You can ignore it. */
			collaboration_baseline?: string | null;
			/** Non-blocking advisories about the saved configuration (for example a transfer step with no target). Present only when there are any. */
			warnings?: Array<BlandaiJsonValue> | null;
			/** The same advisories as objects with `message` and, when the advisory is about one step, `nodeId`. Present only when `warnings` is. */
			warning_details?: Array<BlandaiJsonValue> | null;
		} | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<{
			error?: string | null;
			message?: string | null;
		}> | null;
		head_version_id?: string | null;
		head_revision?: number | null;
	};
	'agentVersions.get': {
		/** The published version, with its snapshot. */
		data?: {
			/** Unique identifier for the version. */
			id?: string | null;
			/** The organization that owns the agent. */
			org_id?: string | null;
			/** The agent this version belongs to. */
			agent_id?: string | null;
			/** The branch the version was saved onto, or `null` on the dev timeline. */
			branch_id?: string | null;
			/** The saved configuration: `behavior` (the node and edge graph), `settings` (agent-wide options), `contact` (`inboundNumbers`), and `knowledge` (`kbIds`) when present. */
			snapshot?: {
				behavior?: {
					nodes?: Array<{
						id?: string | null;
						type?: string | null;
						position?: {
							x?: number | null;
							y?: number | null;
						} | null;
						data?: {
							name?: string | null;
							rule?: string | null;
							target?: {
								kind?: string | null;
								label?: string | null;
							} | null;
							loopWhile?: string | null;
							variables?: Array<BlandaiJsonValue> | null;
							entry?: {
								mode?: string | null;
								label?: string | null;
								description?: string | null;
								alwaysPick?: boolean | null;
								conditions?: Array<BlandaiJsonValue> | null;
							} | null;
						} | null;
					}> | null;
					edges?: Array<{
						id?: string | null;
						source?: string | null;
						target?: string | null;
					}> | null;
				} | null;
				settings?: {
					displayName?: string | null;
					systemPrompt?: string | null;
					languages?: Array<string> | null;
					enableMemory?: boolean | null;
					backgroundNoise?: string | null;
				} | null;
				contact?: {
					inboundNumbers?: Array<string> | null;
				} | null;
				knowledge?: {
					kbIds?: Array<BlandaiJsonValue> | null;
				} | null;
			} | null;
			/** The version's display name, or `null` if none was given. */
			name?: string | null;
			/** `manual` or `autosave`. */
			created_via?: string | null;
			/** Number of times an autosave rewrote this row in place before it was published. */
			revision?: number | null;
			/** ID of the user who saved the version. With an API key, this is the user the key belongs to. `null` when no user was recorded. */
			created_by?: string | null;
			/** ISO 8601 timestamp of the save. */
			created_at?: string | null;
		} | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'agentVersions.getLatest': {
		/** The newest version, with its snapshot. */
		data?: {
			/** Unique identifier for the version. */
			id?: string | null;
			/** The organization that owns the agent. */
			org_id?: string | null;
			/** The agent this version belongs to. */
			agent_id?: string | null;
			/** The branch the version was saved onto, or `null` on the dev timeline. When `branch` falls back to the base version, this is `null` because the base lives on the dev timeline. */
			branch_id?: string | null;
			/** The saved configuration: `behavior` (the node and edge graph), `settings` (agent-wide options), `contact` (`inboundNumbers`), and `knowledge` (`kbIds`) when present. */
			snapshot?: {
				behavior?: {
					nodes?: Array<{
						id?: string | null;
						type?: string | null;
						position?: {
							x?: number | null;
							y?: number | null;
						} | null;
						data?: {
							name?: string | null;
							rule?: string | null;
							target?: {
								kind?: string | null;
								label?: string | null;
							} | null;
							loopWhile?: string | null;
							variables?: Array<BlandaiJsonValue> | null;
							entry?: {
								mode?: string | null;
								label?: string | null;
								description?: string | null;
								alwaysPick?: boolean | null;
								conditions?: Array<BlandaiJsonValue> | null;
							} | null;
						} | null;
					}> | null;
					edges?: Array<{
						id?: string | null;
						source?: string | null;
						target?: string | null;
					}> | null;
				} | null;
				settings?: {
					displayName?: string | null;
					systemPrompt?: string | null;
					languages?: Array<string> | null;
					enableMemory?: boolean | null;
					backgroundNoise?: string | null;
				} | null;
				contact?: {
					inboundNumbers?: Array<string> | null;
				} | null;
				knowledge?: {
					kbIds?: Array<BlandaiJsonValue> | null;
				} | null;
			} | null;
			/** The version's display name, or `null` if none was given. */
			name?: string | null;
			/** `manual` or `autosave`. */
			created_via?: string | null;
			/** Incremented each time an autosave rewrites this row in place. Send it back as `parent_revision` when saving. */
			revision?: number | null;
			/** ID of the user who saved the version. With an API key, this is the user the key belongs to. `null` when no user was recorded. */
			created_by?: string | null;
			/** ISO 8601 timestamp of the first write. */
			created_at?: string | null;
			/** A signature the dashboard's collaborative editor uses to merge concurrent edits. You can ignore it. */
			collaboration_baseline?: string | null;
		} | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<{
			error?: string | null;
			message?: string | null;
		}> | null;
	};
	'agentVersions.list': {
		/** Array of version metadata objects. */
		data?: Array<{
			/** Unique identifier for the version. */
			id?: string | null;
			/** The agent this version belongs to. */
			agent_id?: string | null;
			/** The version's display name, or `null` if none was given. */
			name?: string | null;
			/** `manual` or `autosave`. */
			created_via?: string | null;
			/** ID of the user who saved the version. With an API key, this is the user the key belongs to. `null` when no user was recorded. */
			created_by?: string | null;
			/** ISO 8601 timestamp of the save. */
			created_at?: string | null;
			/** The semantic version minted when this version was first published (for example `1.2.0`), or `null` if it has never been published. */
			semver?: string | null;
		}> | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'agents.attachNumbers': {
		/** `null` on success, or a list of error objects if the request failed. Returns `404 NOT_FOUND` for an unknown agent, `400 NO_VERSIONS` when the agent has no saved versions, `422 COMPILE_FAILED` when the version to compile cannot be compiled, and `409 MIGRATION_EXPERIMENT_NUMBER` when a number's… */
		errors?: Array<{
			error?: string | null;
			message?: string | null;
		}> | null;
		data?: {
			/** The agent ID from the request path. */
			agent_id?: string | null;
			/** ID of the persona the attached numbers route through. Created on the agent's first attach and reused afterwards. */
			persona_id?: string | null;
			/** ID of the pathway compiled from the agent for this binding. The ID stays the same across attaches. An attach that compiles a version (see `compiled_from_version`) replaces this pathway's graph. */
			pathway_id?: string | null;
			/** ID of the agent version this attach compiled the binding from: the newest version on the dev timeline. Versions saved on branches are ignored. `null` when the attach kept the existing binding as it was. That happens on a `staging` attach, and when you pass `environment` and every number is… */
			compiled_from_version?: string | null;
			/** The numbers that were attached, after trimming. */
			attached?: Array<string> | null;
		} | null;
	};
	'agents.create': {
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** The new agent. */
			agent?: {
				/** Unique identifier for the agent. */
				id?: string | null;
				/** The organization that owns the agent. */
				org_id?: string | null;
				/** The agent's display name. */
				name?: string | null;
				/** ID of the user who created the agent. With an API key, this is the user the key belongs to. `null` when no user was recorded. */
				created_by?: string | null;
				/** ISO 8601 timestamp of creation. */
				created_at?: string | null;
				/** ISO 8601 timestamp of the last update. */
				updated_at?: string | null;
				/** Always `null` on a live agent. */
				deleted_at?: BlandaiJsonValue | null;
			} | null;
			/** The agent's three environments, all unpinned. */
			environments?: Array<{
				/** Unique identifier for the environment. */
				id?: string | null;
				/** One of `dev`, `staging`, `production`. */
				env_type?: string | null;
				/** The version this environment is pinned to. `null` until a version is published or promoted into it. */
				current_version_id?: string | null;
			}> | null;
		} | null;
	};
	'agents.delete': {
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<{
			error?: string | null;
			message?: string | null;
		}> | null;
		data?: {
			/** The deleted agent's ID. */
			id?: string | null;
			/** Always `true` on success. */
			deleted?: boolean | null;
		} | null;
	};
	'agents.detachNumbers': {
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** The agent ID from the request path. */
			agent_id?: string | null;
			/** How many of the given numbers were attached to this agent and are now detached. `0` when none were, including when the agent has never had numbers attached or the agent ID is unknown. This endpoint does not return `404` for an unknown agent. */
			detached_count?: number | null;
		} | null;
	};
	'agents.get': {
		/** The agent with its environments. */
		data?: {
			/** Unique identifier for the agent. */
			id?: string | null;
			/** The organization that owns the agent. */
			org_id?: string | null;
			/** The agent's display name. */
			name?: string | null;
			/** ID of the user who created the agent. With an API key, this is the user the key belongs to. `null` when no user was recorded. */
			created_by?: string | null;
			/** ISO 8601 timestamp of creation. */
			created_at?: string | null;
			/** ISO 8601 timestamp of the last update. */
			updated_at?: string | null;
			/** Always `null` on a live agent. */
			deleted_at?: BlandaiJsonValue | null;
			/** The pathway this agent was migrated from, or `null`. When one migration combined several pathways, this is the first. */
			source_pathway_id?: string | null;
			/** The persona this agent was migrated from, or `null`. At most one of `source_pathway_id` and `source_persona_id` is set. */
			source_persona_id?: string | null;
			/** ISO 8601 timestamp of the migration that created the agent, or `null` for an agent built from scratch. */
			migrated_at?: string | null;
			/** The agent's three environments. Each has `id`, `env_type` (`dev`, `staging`, or `production`), and `current_version_id` (the pinned version, or `null` if unpinned). */
			environments?: Array<{
				id?: string | null;
				env_type?: string | null;
				current_version_id?: string | null;
			}> | null;
		} | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'agents.getMemorySchema': {
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** The entity types the agent tracks per contact. Empty when nothing is known yet. */
			entity_schemas?: Array<{
				/** Name of the entity, for example `trip`, `order`, or `quote`. */
				entity_type?: string | null;
				/** What this entity represents. */
				description?: string | null;
				/** The field used to tell one instance from another, for example `confirmation_number`. */
				identifier_field?: string | null;
				/** Field definitions. Each has `name`, `description`, and `type`, plus optional `enum_values`, `required`, `array_item_type`, `array_item_schema`, `type_conversion`, and `conversational_format`. */
				fields?: Array<{
					name?: string | null;
					description?: string | null;
					type?: string | null;
					required?: boolean | null;
					type_conversion?: {
						natural_language_examples?: Array<string> | null;
						target_format?: string | null;
					} | null;
				}> | null;
				/** Which field tracks the entity's lifecycle. Present only when one is set. */
				status_field?: string | null;
				/** Possible end states for this entity. Present only when any are set. */
				outcomes?: Array<string> | null;
				/** Extra context about the entity type. Present only when set. */
				metadata?: Record<string, BlandaiJsonValue> | null;
			}> | null;
			/** Where the schema came from: `settings` when it is saved on the agent's newest dev version, `cached_version` when it was inferred by the runtime, or `null` when `entity_schemas` is empty. */
			source?: string | null;
		} | null;
	};
	'agents.getNumberBinding': {
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** The agent ID from the request path, echoed back. */
			agent_id?: string | null;
			/** ID of the persona that attached numbers route through. Bland creates it on the first attach and keeps it afterwards, so it stays set even after every number is detached. `null` if numbers have never been attached to this agent. */
			persona_id?: string | null;
			/** ID of the pathway Bland compiles from the agent for its attached numbers. Text conversations that the agent handles on these numbers record this ID as their pathway ID. Like `persona_id`, it stays set after every number is detached. Setting a [migration… */
			pathway_id?: string | null;
			/** The numbers attached to the agent, newest first. Empty when no number is attached. */
			numbers?: Array<{
				/** The attached phone number. */
				phone_number?: string | null;
				/** `staging` when calls to the number run the staging version. `null` when they run production. */
				agent_env_type?: string | null;
			}> | null;
			/** `false` when your account runs on dedicated infrastructure, where numbers can't be attached to staging. Attaching to staging also requires an enterprise plan, which this field does not check. */
			staging_attach_supported?: boolean | null;
		} | null;
	};
	'agents.getScenarioHistory': {
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** Up to 25 versions, newest first. */
			versions?: Array<{
				/** The version's unique identifier. */
				id?: string | null;
				/** The version's display name, or `null` if none was given. */
				name?: string | null;
				/** ISO 8601 timestamp of the save. */
				created_at?: string | null;
				/** Display name of the user who saved the version. With an API key, this is the user the key belongs to. `null` when the name is unavailable. */
				author?: string | null;
				/** The scenario as saved in that version: its `type` and full `data` object (for example `name`, `rule`, `target`, `loopWhile`, `variables`, `entry`, and for container types `flow`). For `node_id` `agent` the `type` is `agent` and `data` carries the hub's `prompt`, `variables`, and `tools`, with no… */
				node?: {
					type?: string | null;
					data?: {
						name?: string | null;
						rule?: string | null;
						target?: {
							kind?: string | null;
							label?: string | null;
						} | null;
						loopWhile?: string | null;
						variables?: Array<{
							id?: string | null;
							key?: string | null;
							value?: string | null;
							type?: string | null;
							accurateSpelling?: boolean | null;
						}> | null;
						entry?: {
							mode?: string | null;
							label?: string | null;
							description?: string | null;
							alwaysPick?: boolean | null;
							conditions?: Array<BlandaiJsonValue> | null;
						} | null;
					} | null;
				} | null;
			}> | null;
			/** Pass as `before` to fetch the next page. `null` when there are no older versions. */
			next_cursor?: string | null;
			/** Always two entries, one for `staging` and one for `production`, independent of the requested page. */
			environments?: Array<{
				/** `staging` or `production`. */
				env?: string | null;
				/** The scenario as it exists in the version that environment is pinned to, in the same shape as `versions[].node`. `null` when the environment is unpinned or the node is absent from the pinned version. */
				node?: {
					type?: string | null;
					data?: {
						name?: string | null;
						rule?: string | null;
						target?: {
							kind?: string | null;
							label?: string | null;
						} | null;
						loopWhile?: string | null;
						variables?: Array<BlandaiJsonValue> | null;
						entry?: {
							mode?: string | null;
							label?: string | null;
							description?: string | null;
							alwaysPick?: boolean | null;
							conditions?: Array<BlandaiJsonValue> | null;
						} | null;
					} | null;
				} | null;
			}> | null;
		} | null;
	};
	'agents.inferMemorySchema': {
		/** `null` on success, or a list of error objects if the request failed. An agent with no saved version returns `404 AGENT_VERSION_NOT_FOUND`, and a configuration that cannot be compiled returns `400 AGENT_SNAPSHOT_INVALID`. */
		errors?: Array<{
			error?: string | null;
			message?: string | null;
		}> | null;
		data?: {
			/** The proposed entity types, in the same shape as [Get Agent Memory Schema](https://docs.bland.ai/api-v2/get/agents-id-memory-schema). Nothing is persisted. */
			entity_schemas?: Array<{
				entity_type?: string | null;
				description?: string | null;
				identifier_field?: string | null;
				fields?: Array<{
					name?: string | null;
					description?: string | null;
					type?: string | null;
					required?: boolean | null;
				}> | null;
				outcomes?: Array<string> | null;
			}> | null;
		} | null;
	};
	'agents.list': {
		/** Array of agent objects. */
		data?: Array<{
			/** Unique identifier for the agent. */
			id?: string | null;
			/** The organization that owns the agent. */
			org_id?: string | null;
			/** The agent's display name. */
			name?: string | null;
			/** ID of the user who created the agent. With an API key, this is the user the key belongs to. `null` when no user was recorded. */
			created_by?: string | null;
			/** ISO 8601 timestamp of creation. */
			created_at?: string | null;
			/** ISO 8601 timestamp of the last update. */
			updated_at?: string | null;
			/** Always `null` on a live agent. */
			deleted_at?: BlandaiJsonValue | null;
			/** The agent's chosen identity color, read from its newest saved version. Omitted when no color has been picked. */
			color?: string | null;
			/** The pathway this agent was migrated from, or `null`. When one migration combined several pathways, this is the first. */
			source_pathway_id?: string | null;
			/** The persona this agent was migrated from, or `null`. At most one of `source_pathway_id` and `source_persona_id` is set. */
			source_persona_id?: string | null;
			/** ISO 8601 timestamp of the migration that created the agent, or `null` for an agent built from scratch. */
			migrated_at?: string | null;
		}> | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'agents.listDeployments': {
		/** Deployments for the requested environment, newest first. */
		data?: Array<{
			/** Unique identifier for the deployment. */
			id?: string | null;
			/** The environment this deployment was made to. Matches the `env` query parameter. */
			env_type?: string | null;
			/** The action that recorded the deployment: `publish`, `promote`, or `rollback`. `null` on deployments recorded before this field existed. */
			kind?: string | null;
			/** ID of the version that was deployed. */
			agent_version_id?: string | null;
			/** The version's saved name, or `null` if it was never named. */
			version_name?: string | null;
			/** The version number recorded on this deployment. A version keeps the number minted the first time it was published or promoted; later deployments of it re-record that number. */
			semver?: string | null;
			/** ID of the user who made the deployment. With an API key, this is the user the key belongs to. `null` when no user was recorded. */
			deployed_by?: string | null;
			/** ISO 8601 timestamp of the deployment. */
			deployed_at?: string | null;
			/** The newest check run that scored this deployment's version, regardless of the environment the run targeted. `null` if the version has never been checked. See `data[].check_run` below. */
			check_run?: {
				/** Unique identifier for the check run. */
				id?: string | null;
				/** The agent the run belongs to. */
				agent_id?: string | null;
				/** The environment the run was started for: `staging` or `production`. */
				env_type?: string | null;
				/** The version the run scored. */
				agent_version_id?: string | null;
				/** The scored version's number, or `null` if it had not been published when the run was read. */
				semver?: string | null;
				/** The scored version's saved name, or `null`. */
				version_name?: string | null;
				/** One of `PENDING`, `RUNNING`, `PASSED`, `FAILED`, `ERROR`, `CANCELLED`. */
				status?: string | null;
				/** Display names of the judges configured when the run started. */
				judge_names?: Array<string> | null;
				/** IDs of the test scenarios in the run. */
				scenario_ids?: Array<string> | null;
				/** Number of test scenarios in the run. */
				scenario_count?: number | null;
				/** The evaluations configured when the run started. Each has `eval_agent_id`, `eval_agent_version_id`, `name` (omitted when unknown), `target_level_keys`, and `required`. */
				config_evals?: Array<{
					eval_agent_id?: string | null;
					eval_agent_version_id?: string | null;
					name?: string | null;
					target_level_keys?: Array<BlandaiJsonValue> | null;
					required?: boolean | null;
				}> | null;
				/** Conversations generated per scenario. */
				simulations_count?: number | null;
				/** `true` when every required judge passed, `false` when one failed, `null` while the run has no verdict. */
				overall_passed?: boolean | null;
				/** One entry per judge once the run finishes, otherwise `null`. Each has `eval_agent_id`, `eval_agent_version_id`, `name`, `required`, `target_level_keys` (string array, empty for pass/fail judges), `match_rate` (number or `null`), `score` (0 to 100, or `null`), and `passed` (boolean or `null`). */
				verdicts?: Array<{
					eval_agent_id?: string | null;
					eval_agent_version_id?: string | null;
					name?: string | null;
					required?: boolean | null;
					target_level_keys?: Array<BlandaiJsonValue> | null;
					match_rate?: number | null;
					score?: number | null;
					passed?: boolean | null;
				}> | null;
				/** ID of the simulated conversation set, once created. */
				simulation_set_id?: string | null;
				/** ID of the evaluation run that scored the simulations, once started. */
				eval_run_id?: string | null;
				/** Failure detail when `status` is `ERROR`. */
				error_message?: string | null;
				/** ID of the user who started the run, or `null`. */
				triggered_by?: string | null;
				/** ISO 8601 timestamp the run was created. */
				created_at?: string | null;
				/** ISO 8601 timestamp the run began executing, or `null`. */
				started_at?: string | null;
				/** ISO 8601 timestamp the run reached a terminal status, or `null`. */
				completed_at?: string | null;
			} | null;
			/** `true` for `production` deployments whose version is not the current production pin. Always `false` for `dev` and `staging`. */
			is_rollback_eligible?: boolean | null;
		}> | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'agents.listEnvironments': {
		/** The agent's three environments. */
		data?: Array<{
			/** Unique identifier for the environment. */
			id?: string | null;
			/** One of `dev`, `staging`, `production`. */
			env_type?: string | null;
			/** ID of the version this environment is pinned to. `null` when unpinned. Always `null` for `dev`. */
			current_version_id?: string | null;
			/** Details of the pinned version, or `null` when unpinned. Contains `name` (the version's saved name, or `null` if it was never named) and `semver` (the version number minted when it was first published, or `null` if it has never been published). */
			current_version?: {
				name?: string | null;
				semver?: string | null;
			} | null;
			/** ISO 8601 timestamp of the last change to the environment row. */
			updated_at?: string | null;
		}> | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'agents.promote': {
		/** `null` on success, or a list of error objects if the request failed. Besides the errors above, returns `400 STAGING_UNPINNED` when the body has no `version_id` and nothing has been published to staging, `400 ALREADY_IN_PRODUCTION` when production and staging already pin the version, and `409… */
		errors?: Array<{
			error?: string | null;
			message?: string | null;
		}> | null;
		data?: {
			/** The promoted version's number, for example `1.4.0`. */
			semver?: string | null;
			/** The agent's three environments after the promote. Each has `id`, `env_type` (`dev`, `staging`, or `production`), and `current_version_id` (the pinned version, or `null` if unpinned). `staging` and `production` now point at the same version. */
			environments?: Array<{
				id?: string | null;
				env_type?: string | null;
				current_version_id?: string | null;
			}> | null;
			/** `false` when production already pinned the version named by `version_id` and only `staging` moved to match it. `true` otherwise. */
			production_moved?: boolean | null;
		} | null;
	};
	'agents.publish': {
		/** `null` on success, or a list of error objects if the request failed. Returns `404 NOT_FOUND` for an unknown agent, `400 NO_VERSIONS` when the body has neither `snapshot` nor `version_id` and the agent has no saved dev versions, and `409 PUBLISH_IN_PROGRESS` when another publish for the same… */
		errors?: Array<{
			error?: string | null;
			message?: string | null;
		}> | null;
		data?: {
			/** The published version, including its full `snapshot`. */
			version?: {
				/** Unique identifier for the version. */
				id?: string | null;
				/** The organization that owns the version. */
				org_id?: string | null;
				/** The agent the version belongs to. */
				agent_id?: string | null;
				/** The branch the version was saved on, or `null` for a dev-timeline version. Always `null` in `snapshot` mode. */
				branch_id?: string | null;
				/** The agent configuration stored in this version. */
				snapshot?: {
					behavior?: {
						nodes?: Array<BlandaiJsonValue> | null;
						edges?: Array<BlandaiJsonValue> | null;
					} | null;
					settings?: {
						displayName?: string | null;
						systemPrompt?: string | null;
					} | null;
					contact?: {
						inboundNumbers?: Array<BlandaiJsonValue> | null;
					} | null;
				} | null;
				/** The version's saved name, or `null`. */
				name?: string | null;
				/** `manual` or `autosave`, depending on how the version was originally saved. A version created by this call is `manual`. */
				created_via?: string | null;
				/** Rewrite counter for autosaved versions. `0` for a version created by this call. */
				revision?: number | null;
				/** ID of the user who saved the version. With an API key, this is the user the key belongs to. `null` when no user was recorded. */
				created_by?: string | null;
				/** ISO 8601 timestamp the version was saved. */
				created_at?: string | null;
			} | null;
			/** The version number recorded on this deployment, for example `1.4.0`. */
			semver?: string | null;
			/** The agent's three environments after the publish. Each has `id`, `env_type` (`dev`, `staging`, or `production`), and `current_version_id` (the pinned version, or `null` if unpinned). */
			environments?: Array<{
				id?: string | null;
				env_type?: string | null;
				current_version_id?: string | null;
			}> | null;
			/** Non-blocking advisories about the saved snapshot (for example a transfer step with no target). Only present in `snapshot` mode and only when there is at least one. */
			warnings?: Array<string> | null;
			/** Present alongside `warnings`. Each entry has `message` and, when the advisory concerns a single step, `nodeId`. */
			warning_details?: Array<BlandaiJsonValue> | null;
		} | null;
	};
	'agents.rollback': {
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<{
			error?: string | null;
			message?: string | null;
		}> | null;
		data?: {
			/** The restored version's number, for example `1.3.1`. */
			semver?: string | null;
			/** The agent's three environments after the rollback. Each has `id`, `env_type` (`dev`, `staging`, or `production`), and `current_version_id` (the pinned version, or `null` if unpinned). */
			environments?: Array<{
				id?: string | null;
				env_type?: string | null;
				current_version_id?: string | null;
			}> | null;
		} | null;
	};
	'agents.update': {
		/** The updated agent record. Environments are not included; use [Get Agent](https://docs.bland.ai/api-v2/get/agents-id) for those. */
		data?: {
			/** Unique identifier for the agent. */
			id?: string | null;
			/** The organization that owns the agent. */
			org_id?: string | null;
			/** The agent's new display name. */
			name?: string | null;
			/** ID of the user who created the agent. With an API key, this is the user the key belongs to. `null` when no user was recorded. */
			created_by?: string | null;
			/** ISO 8601 timestamp of creation. */
			created_at?: string | null;
			/** ISO 8601 timestamp of this update. */
			updated_at?: string | null;
			/** Always `null` on a live agent. */
			deleted_at?: BlandaiJsonValue | null;
		} | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'alarms.create': {
		/** `null` on success, otherwise an array of error objects. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** Created alarm configuration object. */
			alarm?: {
				/** Alarm configuration ID. */
				id?: string | null;
				/** Metric tracked by this alarm. */
				metric_type?: string | null;
				/** Configured trigger threshold. */
				threshold?: number | null;
				/** Whether this alarm is enabled. */
				enabled?: boolean | null;
				webhook_config?: {
					url?: string | null;
					headers?: {
						'Content-Type'?: string | null;
					} | null;
				} | null;
				email_addresses?: Array<string> | null;
				sms_numbers?: Array<string> | null;
				created_at?: string | null;
				updated_at?: string | null;
			} | null;
		} | null;
	};
	'alarms.delete': {
		/** Bland accepted the call; it answered with no body. */
		success: true;
	};
	'alarms.get': {
		data?: {
			/** Alarm configuration object. */
			alarm?: {
				/** Alarm configuration ID. */
				id?: string | null;
				/** Metric this alarm tracks. */
				metric_type?: string | null;
				/** Trigger threshold for this metric. */
				threshold?: number | null;
				/** Whether this alarm is enabled. */
				enabled?: boolean | null;
				/** Webhook settings object. Header values may be masked in API responses. */
				webhook_config?: {
					url?: string | null;
					headers?: {
						'Content-Type'?: string | null;
					} | null;
				} | null;
				/** Email recipients for notifications. Can be an empty array if none are configured. */
				email_addresses?: Array<string> | null;
				/** SMS recipients for notifications. Can be an empty array if none are configured. */
				sms_numbers?: Array<string> | null;
				/** ISO creation timestamp. */
				created_at?: string | null;
				/** ISO update timestamp. */
				updated_at?: string | null;
			} | null;
		} | null;
		errors?: BlandaiJsonValue | null;
	};
	'alarms.list': {
		/** `null` on success, otherwise an array of error objects. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** Alarm configuration objects for your organization. */
			alarms?: Array<{
				/** Alarm configuration ID. */
				id?: string | null;
				/** Metric this alarm tracks. One of: `latency`, `api_errors`, `call_length`. */
				metric_type?: string | null;
				/** Trigger threshold for this metric. */
				threshold?: number | null;
				/** Whether this alarm is enabled. */
				enabled?: boolean | null;
				/** Webhook settings object, including `url` and optional masked `headers`. */
				webhook_config?: {
					url?: string | null;
					headers?: {
						'Content-Type'?: string | null;
					} | null;
				} | null;
				/** Email recipients for notifications. */
				email_addresses?: Array<string> | null;
				/** SMS recipients for notifications. */
				sms_numbers?: Array<string> | null;
				/** ISO timestamp for when the alarm was created. */
				created_at?: string | null;
				/** ISO timestamp for when the alarm was last updated. */
				updated_at?: string | null;
			}> | null;
		} | null;
	};
	'alarms.listEvents': {
		data?: {
			/** Recent alarm event entries. */
			events?: Array<{
				/** Alarm event ID. */
				id?: string | null;
				/** Metric associated with this event. */
				metric_type?: string | null;
				/** Previous alarm state before transition. */
				previous_state?: string | null;
				/** New alarm state after transition. */
				new_state?: string | null;
				/** Deviation from baseline at evaluation time. */
				deviation?: number | null;
				/** Threshold in effect for this event. */
				threshold?: number | null;
				/** Correlation ID for alarm/recovery pairing when present. */
				alarm_id?: string | null;
				/** Event type when a notification/state event was recorded (for example `deviation_detected` or `deviation_recovered`). */
				event_type?: string | null;
				/** ISO timestamp when the event was recorded. */
				created_at?: string | null;
			}> | null;
		} | null;
		errors?: BlandaiJsonValue | null;
	};
	'alarms.testNotifications': {
		/** `null` on success response, or an array with `NOTIFICATION_TEST_FAILED`. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** Whether at least one configured delivery method succeeded. */
			success?: boolean | null;
			/** Summary of the test result. */
			message?: string | null;
			/** Delivery results by channel (`webhook`, `email`, `sms`). */
			results?: {
				webhook?: {
					/** Whether webhook delivery succeeded. */
					success?: boolean | null;
					/** HTTP status returned by the webhook endpoint, when available. */
					statusCode?: number | null;
				} | null;
				email?: {
					/** Whether email delivery succeeded. */
					success?: boolean | null;
					/** Recipient list used for the test email. */
					sentTo?: Array<string> | null;
				} | null;
			} | null;
		} | null;
	};
	'alarms.toggle': {
		/** `null` on success, otherwise an array of error objects. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** Updated alarm configuration object. */
			alarm?: {
				/** Updated enabled state. */
				enabled?: boolean | null;
				/** Alarm configuration ID. */
				id?: string | null;
				/** Metric this alarm tracks. */
				metric_type?: string | null;
				/** Configured threshold for this alarm. */
				threshold?: number | null;
				/** Webhook settings object. Header values may be masked in responses. */
				webhook_config?: {
					url?: string | null;
					headers?: {
						'Content-Type'?: string | null;
					} | null;
				} | null;
				/** Email recipients for notifications. Can be an empty array. */
				email_addresses?: Array<string> | null;
				/** SMS recipients for notifications. Can be an empty array. */
				sms_numbers?: Array<string> | null;
				/** ISO timestamp when the alarm was created. */
				created_at?: string | null;
				/** ISO timestamp when the alarm was last updated. */
				updated_at?: string | null;
			} | null;
		} | null;
	};
	'alarms.trigger': {
		data?: {
			/** Whether the evaluation completed with enough data. */
			success?: boolean | null;
			/** Human-readable result message. */
			message?: string | null;
			/** Current metric snapshot, when available. */
			currentMetrics?: {
				/** Current metric value. */
				value?: number | null;
				/** Number of samples used in evaluation. */
				sampleCount?: number | null;
				/** Deviation from baseline. */
				deviation?: number | null;
				/** Configured threshold for comparison. */
				threshold?: number | null;
			} | null;
		} | null;
		errors?: BlandaiJsonValue | null;
	};
	'alarms.update': {
		/** `null` on success, otherwise an array of error objects. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** Updated alarm configuration object. */
			alarm?: {
				/** Updated webhook settings object. Header values may be masked in API responses. */
				webhook_config?: {
					url?: string | null;
					headers?: {
						'Content-Type'?: string | null;
					} | null;
				} | null;
				/** Updated email recipients. Can be an empty array if none are configured. */
				email_addresses?: Array<string> | null;
				/** Updated SMS recipients. Can be an empty array if none are configured. */
				sms_numbers?: Array<string> | null;
				id?: string | null;
				metric_type?: string | null;
				enabled?: boolean | null;
				threshold?: number | null;
				created_at?: string | null;
				updated_at?: string | null;
			} | null;
		} | null;
	};
	'apiKeys.create': {
		/** The created key. */
		data?: {
			/** The full API key. This is the only time the full value is returned, so store it securely. Restricted keys start with `org_s_`. */
			key?: string | null;
			/** The key's name, or `null` if it has none. */
			name?: string | null;
			/** The permissions the key holds, with implied permissions included. `null` means the key has full access. */
			scopes?: Array<string> | null;
		} | null;
		/** `null` on success, or a list of errors. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'apiKeys.delete': {
		/** `null` on success. */
		data?: BlandaiJsonValue | null;
		/** `null` on success, or a list of errors. */
		errors?: Array<{
			error?: string | null;
			message?: string | null;
		}> | null;
	};
	'apiKeys.list': {
		/** `null` on success, or a list of errors. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** The organization's keys. Each entry identifies a key by its first 14 characters and never includes the full value. */
			keys?: Array<{
				/** The first 14 characters of the key. Pass this value to [Rename API Key](https://docs.bland.ai/api-v1/patch/keys-rename) and [Delete API Key](https://docs.bland.ai/api-v1/delete/keys-delete). */
				key?: string | null;
				/** The ID of the user who created the key, when known. A restricted key belongs to the organization and keeps working after its creator leaves. */
				owner?: string | null;
				/** The key's name, or `null` if it has none. */
				name?: string | null;
				/** The permissions the key holds, with implied permissions included. `null` means the key has full access. See [Restricted keys](https://docs.bland.ai/api-v1/post/keys-create#restricted-keys). */
				scopes?: Array<string> | null;
			}> | null;
			/** Whether your organization can create restricted keys. When `false`, `POST /keys/create` with `scopes` returns `403` with the error `SCOPED_KEYS_NOT_ENABLED`. */
			scoped_keys_enabled?: boolean | null;
			/** Whether restricted key creation is currently available for your organization. This is `false` when the rollout is not enabled, your organization runs on a pinned deployment, or the availability check fails. `POST /keys/create` checks again: it returns `403` with `SCOPED_KEYS_NOT_ENABLED` when… */
			restricted_keys_available?: boolean | null;
		} | null;
	};
	'apiKeys.rename': {
		/** `null` on success. */
		data?: BlandaiJsonValue | null;
		/** `null` on success. Returns `404` when the key is not found and `403` when you are not allowed to rename it. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'auditLogs.list': {
		data?: {
			/** Array of audit event objects, ordered by `created_at` descending (newest first). */
			events?: Array<{
				/** Unique identifier for the audit event. */
				id?: string | null;
				/** The organization this event belongs to. */
				org_id?: string | null;
				/** The user ID that performed the action. */
				actor_id?: string | null;
				/** The type of event (see supported event types above). */
				event_type?: string | null;
				/** The type of resource affected (e.g. `convo_pathway`, `kb`). `null` for events like login/logout that don't target a specific resource. */
				resource_type?: string | null;
				/** The ID of the affected resource. `null` when no specific resource is involved. */
				resource_id?: string | null;
				/** Additional context about the event. Contents vary by event type — may include fields like `version_id`, `name`, `environment`, `filename`, `email`, etc. */
				metadata?: {
					version_number?: number | null;
					environment?: string | null;
					provider_id?: string | null;
					email?: string | null;
				} | null;
				/** ISO 8601 timestamp of when the event occurred. */
				created_at?: string | null;
			}> | null;
			/** Total number of events matching the query. */
			total?: number | null;
			/** Total number of pages. */
			total_pages?: number | null;
			/** The current page number. */
			current_page?: number | null;
			/** The number of results per page. */
			page_size?: number | null;
		} | null;
		/** Always `null` on success. */
		errors?: BlandaiJsonValue | null;
	};
	'batches.create': {
		/** The response includes the `batch_id` of the newly created batch. */
		data?: {
			/** The unique identifier for the batch. */
			batch_id?: string | null;
		} | null;
		/** Always `null` on success. */
		errors?: BlandaiJsonValue | null;
	};
	'batches.get': {
		/** Metadata and configuration details of the batch. */
		data?: {
			/** The unique identifier of the batch. */
			id?: string | null;
			/** The ID of the org that created the batch. */
			user_id?: string | null;
			/** A JSON string representing shared call properties such as `task` or `record`. */
			base_prompt?: string | null;
			/** The timestamp of when the batch was created. */
			created_at?: string | null;
			/** A preview of call objects in the batch. */
			call_objects?: Array<{
				task?: string | null;
				phone_number?: string | null;
			}> | null;
			/** A human-readable label or description for the batch. */
			description?: string | null;
		} | null;
		/** Always `null` on success. */
		errors?: BlandaiJsonValue | null;
	};
	'batches.getLogs': {
		/** A list of log entries related to the batch's lifecycle and execution. */
		data?: Array<{
			/** The unique identifier for the log entry. */
			id?: string | null;
			/** The ID of the batch associated with the log. */
			batch_id?: string | null;
			/** The organization ID tied to the batch. */
			org_id?: string | null;
			/** The type of log event. <br/>Examples: `"lifecycle"`, `"complete"` */
			event_type?: string | null;
			/** The time the log was generated. */
			timestamp?: string | null;
			/** Additional information related to the event. Contents vary depending on the `event_type`. */
			payload?: {
				calls_total?: number | null;
				calls_failed?: number | null;
				calls_successful?: number | null;
				message?: string | null;
				state_change?: string | null;
			} | null;
		}> | null;
		/** Always `null` on success. */
		errors?: BlandaiJsonValue | null;
	};
	'batches.list': {
		/** A list of batches created by your organization. */
		data?: Array<{
			/** The unique identifier of the batch. */
			id?: string | null;
			/** The ID of the org that created the batch. */
			user_id?: string | null;
			/** A JSON string representing the global call properties used in the batch. */
			base_prompt?: string | null;
			/** The timestamp when the batch was created. */
			created_at?: string | null;
			/** A preview of the call objects included in the batch. */
			call_objects?: Array<{
				task?: string | null;
				phone_number?: string | null;
			}> | null;
			/** A human-readable description of the batch. */
			description?: string | null;
		}> | null;
		/** Always `null` on success. */
		errors?: BlandaiJsonValue | null;
	};
	'batches.stop': {
		/** Always `null` on success. */
		data?: BlandaiJsonValue | null;
		/** `null` if the batch was successfully stopped. */
		errors?: BlandaiJsonValue | null;
	};
	'billing.cancelAgentPhonePlan': {
		/** Your plan after the cancel. `status` stays `active` until the period ends, at `current_period_end`, and then becomes `canceled`. `phone_number` is the number you keep. */
		data?: {
			/** Present only when you canceled without `feedback`. It lists the survey questions (`questions[]`, each with a `field`, `type`, `question`, and `options` for the select questions) and where to send the answers (`submit`). Text answers can be up to 500 characters. */
			cancellation_survey?: {
				submit?: {
					method?: string | null;
					path?: string | null;
				} | null;
				questions?: Array<{
					field?: string | null;
					type?: string | null;
					question?: string | null;
					options?: Array<{
						value?: string | null;
						label?: string | null;
					}> | null;
				}> | null;
			} | null;
			name?: string | null;
			display_name?: string | null;
			status?: string | null;
			phone_number?: string | null;
			current_period_end?: string | null;
		} | null;
		/** `null` on success. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'billing.submitCancellationFeedback': {
		/** `null` on success. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** `true` once your answers are saved. */
			submitted?: boolean | null;
		} | null;
	};
	'blockedNumbers.create': {
		/** Contains the number of rules created and the list of created blocks. */
		data?: {
			/** Number of block rules successfully created. */
			created_count?: number | null;
			/** List of block rule objects that were created. */
			blocks?: Array<{
				id?: string | null;
				blocked_number?: string | null;
				is_global?: boolean | null;
				inbound_number?: BlandaiJsonValue | null;
				org_id?: string | null;
				reason?: BlandaiJsonValue | null;
				is_active?: boolean | null;
				created_at?: string | null;
				updated_at?: string | null;
			}> | null;
		} | null;
		/** `null` on success, or an array of error objects if validation fails. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'blockedNumbers.delete': {
		/** Confirmation message and ID of the deleted rule. */
		data?: {
			/** Success message indicating the block rule was deleted. */
			message?: string | null;
			/** The ID of the block rule that was removed. */
			deleted_block_id?: string | null;
		} | null;
		/** `null` on success, or a list of error objects if the rule was not found or deletion failed. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'blockedNumbers.get': {
		/** The block rule object if found. */
		data?: {
			/** The unique ID of the block rule. */
			id?: string | null;
			/** The E.164 formatted phone number that is blocked. */
			blocked_number?: string | null;
			/** Whether the block is applied globally across all inbound numbers. */
			is_global?: boolean | null;
			/** The specific inbound number the block applies to (if not global). */
			inbound_number?: string | null;
			/** The UUID of the organization that owns the rule. */
			org_id?: string | null;
			/** An optional reason for the block. */
			reason?: string | null;
			/** Indicates whether the block is currently active. */
			is_active?: boolean | null;
			/** ISO timestamp for when the rule was created. */
			created_at?: string | null;
			/** ISO timestamp for when the rule was last updated. */
			updated_at?: string | null;
		} | null;
		/** `null` on success, or a list of error objects if the block ID is invalid or not found. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'blockedNumbers.list': {
		/** Returns a list of block rules that match the provided filters. */
		data?: {
			/** Array of block rule objects. */
			blocks?: Array<{
				id?: string | null;
				blocked_number?: string | null;
				is_global?: boolean | null;
				inbound_number?: string | null;
				org_id?: string | null;
				reason?: BlandaiJsonValue | null;
				is_active?: boolean | null;
				created_at?: string | null;
				updated_at?: string | null;
			}> | null;
			/** The number of block rules returned by this request. */
			total_count?: number | null;
			/** Echoes the filters used in the request (`inbound_number`, `active_only`). */
			filters?: {
				inbound_number?: string | null;
				active_only?: boolean | null;
			} | null;
		} | null;
		/** `null` on success, or a list of error objects if validation fails. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'blockedNumbers.update': {
		/** The updated block rule object. */
		data?: {
			/** Unique ID of the block rule. */
			id?: string | null;
			/** The phone number being blocked. */
			blocked_number?: string | null;
			/** Indicates if the block applies globally. */
			is_global?: boolean | null;
			/** The specific inbound number the block applies to (if not global). */
			inbound_number?: string | null;
			/** UUID of the owning organization. */
			org_id?: string | null;
			/** Reason for the block, if present. */
			reason?: string | null;
			/** Whether the block rule is currently active. */
			is_active?: boolean | null;
			/** ISO timestamp when the rule was created. */
			created_at?: string | null;
			/** ISO timestamp of the last update. */
			updated_at?: string | null;
		} | null;
		/** `null` on success, or a list of validation or lookup errors. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'calls.analyze': {
		/** Will be `success` if the request was successful. */
		status?: (Record<string, BlandaiJsonValue> | string) | null;
		/** Confirms the request was successful, or provides an error message if the request failed. */
		message?: string | null;
		/** Contains the analyzed answers for the call in an array. */
		answers?: Array<string | boolean> | null;
		/** Token-based price for the analysis request. As a rough estimate, the base cost is `0.003` credits with an additional `0.0015` credits per call in the call. Longer call transcripts and higher numbers of questions can increase the cost, however the cost scales very effectively with calls vs.… */
		credits_used?: number | null;
	};
	'calls.get': {
		/** An array of phrases spoken during the call. Each index includes: - `id` - `created_at` - `text` - `user` (can be `user`, `assistant`, `robot`, or `agent-action`) */
		transcripts?: Array<{
			id?: number | null;
			created_at?: string | null;
			text?: string | null;
			user?: string | null;
			c_id?: string | null;
			status?: BlandaiJsonValue | null;
			transcript_id?: string | null;
		}> | null;
		/** The unique identifier for the call. */
		call_id?: (number | string) | null;
		/** The length of the call in minutes. */
		call_length?: number | null;
		/** Number that the person was transferred to. */
		transferred_to?: string | null;
		/** The timestamp when the call was transferred to another number. */
		transferred_at?: string | null;
		/** If the call is part of a batch, it's `batch_id` will be here. */
		batch_id?: string | null;
		/** The phone number that received the call. */
		to?: string | null;
		/** The phone number that made the call. */
		from?: string | null;
		/** Details about parameters in the original api request. */
		request_data?: {
			phone_number?: string | null;
			wait?: boolean | null;
			language?: string | null;
		} | null;
		/** Whether the call has been completed. If it differs from the value of 'queue_status', this will be the most up-to-date status. */
		completed?: boolean | null;
		/** Whether the call was inbound or outbound. Will be `false` for outbound calls. */
		inbound?: boolean | null;
		/** The timestamp for when the call request was created. */
		created_at?: string | null;
		/** The time the call was connected. */
		started_at?: string | null;
		/** The time that the call will automatically be ended at if it's still connected (because of `max_duration`). */
		end_at?: string | null;
		/** The status of the call. During extremely high volume periods, calls may be queued for a short period of time before being dispatched. Progresses through the following stages: - `new`: An API request has been received. - `queued`: Call pararameters have been validated and authentication… */
		queue_status?: string | null;
		/** The url of the deployment that the call was handled on. Will always be "api.prod.bland.ai" unless the call was handled on a custom Enterprise deployment. */
		endpoint_url?: string | null;
		/** The maximum length of time the call was allowed to last. If the call would exceed this length, it's ended early. */
		max_duration?: number | null;
		/** If an error occurs, this will contain a description of the error. Otherwise, it will be null. */
		error_message?: string | null;
		/** Variables created during the call - both system variables as well as generated with `dynamic_data` or Custom Tools. For example, if you used a `dynamic_data` API request to generate a variable called `appointment_time`, you would see it here (both the agent's inputs and the response variables). */
		variables?: {
			now?: string | null;
			now_utc?: string | null;
			short_from?: string | null;
			short_to?: string | null;
			from?: string | null;
			to?: string | null;
			call_id?: string | null;
			phone_number?: string | null;
			city?: string | null;
			country?: string | null;
			state?: string | null;
			zip?: string | null;
			input?: {
				date?: string | null;
				rooms?: number | null;
			} | null;
		} | null;
		/** This field contains one of the following values: - `human`: The call was answered by a human. - `voicemail`: The call was answered by an answering machine or voicemail. - `unknown`: There was not enough audio at the start of the call to make a determination. - `no-answer`: The call was not… */
		answered_by?: string | null;
		/** Whether the call audio was recorded. */
		record?: boolean | null;
		/** The URL of the recording of the call. Only available if `record` was set to `true` in the original API request. */
		recording_url?: string | null;
		/** Your own identifier for the call, set with `external_id` when sending the call or from a flagged inbound SIP header. `null` if not set. */
		external_id?: string | null;
		/** Metadata about the call. This can include information about the client, customer, or any other data you want to include. This is identical to the `metadata` that was set in the original API request to send the call. */
		metadata?: Record<string, BlandaiJsonValue> | null;
		/** A short summary of the call based off of the transcript that's generated when the call ends. */
		summary?: string | null;
		/** The cost of the call in USD. */
		price?: number | null;
		/** Whether Local Dialing was enabled for your account at the time of the call. */
		local_dialing?: boolean | null;
		/** Whether the call was ended by Bland's system or the other end of the line. - `ASSISTANT`: The agent ended the call. - `USER`: The user ended the call. */
		call_ended_by?: string | null;
		/** The unique identifier for a conversational pathway. */
		pathway_id?: string | null;
		/** Pathways calls will have extra logs here that have much more detailed information about the chosen nodes and internal reasoning throughout the flow. */
		pathway_logs?: string | null;
		/** The version number of the pathway used for this call, if the call used a pathway. Returns `null` if no pathway was used for the call. */
		pathway_version?: number | null;
		/** The structured data extracted from the call during post-call analysis. */
		analysis?: Record<string, BlandaiJsonValue> | null;
		/** A single string containing all of the text from the call. Excludes system messages and auto-generated data. */
		concatenated_transcript?: string | null;
		/** The status of the call. This is the most up-to-date status of the call, but is only present for calls that have been successfully created. **Possible status values:** - `completed` - Call was successfully completed, this can be both human or voicemail answered (see… */
		status?: string | null;
		/** The corrected duration of the call in seconds. This is the actual length of the call, not the `max_duration`. */
		corrected_duration?: string | null;
		/** Citations extracted from the transcript if a citation schema was attached to the call. You can build a citation schema [here](https://app.bland.ai/dashboard/analytics?tab=citations). > Note: Citation schemas are very powerful and accurate, but also are more resource intensive to run. As such,… */
		citations?: Array<Record<string, BlandaiJsonValue>> | null;
		/** Information about warm transfer calls if the call was part of a warm transfer. Contains details about proxy agent calls and transfer state. */
		warm_transfer_call?: {
			proxy_agent_calls?: Array<{
				state?: string | null;
				call_id?: string | null;
				phone_number?: string | null;
			}> | null;
			state?: string | null;
		} | null;
		/** Whether this call is a proxy agent call (part of a warm transfer process). Returns `true` if this call was created as part of a warm transfer to connect with an agent, `false` otherwise. */
		is_proxy_agent_call?: boolean | null;
		/** Whether the call ran through a canary deployment. Returns `true` if the call was routed through a canary deployment, `false` for production, and `null` if the deployment could not be determined. Use this to programmatically distinguish canary traffic from production when ingesting call data. */
		is_canary?: boolean | null;
		/** The unique identifier of the voice used by the agent during the call. */
		voice_id?: string | null;
		c_id?: string | null;
	};
	'calls.getCorrectedTranscript': {
		/** Will be `success` if the request was successful. */
		status?: (Record<string, BlandaiJsonValue> | string) | null;
		/** Confirms the request was successful, or provides an error message if the request failed. */
		message?: string | null;
		/** This will contain an array of objects with enhanced speaker information and confidence scores. Each object will be constructed as the following. */
		corrected?: Array<{
			start?: number | null;
			end?: number | null;
			text?: string | null;
			speaker?: number | null;
			speaker_label?: string | null;
			confidence?: number | null;
		}> | null;
		/** **⚠️ DEPRECATED**: The `aligned` field is deprecated and will be removed in a future version. Please use the enhanced `corrected` field instead, which now includes `speaker_label` and `confidence` information. Legacy description: This field provides a version of an 'aligned' transcript where the… */
		aligned?: Array<{
			start?: number | null;
			end?: number | null;
			text?: string | null;
			speaker?: string | null;
			similarity?: number | null;
		}> | null;
		original?: Array<{
			id?: number | null;
			created_at?: string | null;
			text?: string | null;
			user?: string | null;
			c_id?: string | null;
		}> | null;
	};
	'calls.getRecording': FileOutput;
	'calls.getTranscriptStreamUrl': {
		/** `null` on success. `401` when the call belongs to a different organization, `403` when the feature is not enabled for your organization, `404` with `CALL_NOT_FOUND` when the call does not exist or has no active transcript stream (not created with `stream_post_transfer_transcript`, not yet… */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** Opaque WebSocket URL. Connect to it as returned, within 5 minutes. */
			url?: string | null;
			/** Lifetime of the URL's embedded credential. Currently `300` (5 minutes). The TTL gates the connection handshake only; an established stream is not closed when it expires. */
			expires_in_seconds?: number | null;
		} | null;
	};
	'calls.list': {
		/** The total number of calls that match the query filters. This number may be greater than the number of calls returned in the response. For example: - If you have 10,000 calls, and don't include any filters, the `total_count` will be 10,000. - If you have 10,000 calls and 9,000 of them match the… */
		total_count?: number | null;
		/** The number of calls returned in the response. */
		count?: number | null;
		/** An array of call data objects. See the [Call](https://docs.bland.ai/api-v1/get/calls-id) section for details. Note: Individual call transcripts are not included due to their size. */
		calls?: Array<BlandaiJsonValue> | null;
	};
	'calls.listActive': {
		/** An array of active call objects. Each object represents one ongoing or queued call. */
		data?: Array<{
			/** Unique identifier for the call. */
			call_id?: string | null;
			/** The organization/user ID that initiated the call. */
			user_id?: string | null;
			/** The originating phone number. */
			from?: string | null;
			/** The destination phone number. */
			to?: string | null;
			/** The agent prompt or objective that was used to initiate the call. */
			objective?: string | null;
			/** The pathway ID associated with the call, if any. */
			pathway_id?: string | null;
			/** The call start time (ISO 8601 string). May be empty if the call has not started. */
			start_time?: string | null;
			/** `"true"` if the call is international, `"false"` otherwise. */
			international?: string | null;
			/** `true` if the call is inbound to one of your numbers, `false` if it is outbound. */
			inbound?: boolean | null;
			/** The ID of the agent handling the call. `null` if the call is not linked to an agent. */
			agent_id?: string | null;
			/** When the call started (ISO 8601, UTC). `null` if the call has not started yet. */
			started_at?: string | null;
			/** Current call status (e.g., `QUEUED`, `IN_PROGRESS`). */
			status?: string | null;
			/** Unix epoch (milliseconds) when the call record was created. */
			timestamp?: string | null;
		}> | null;
		/** Always `null` on success. */
		errors?: BlandaiJsonValue | null;
	};
	'calls.listEvents': {
		/** The level of the event - `queue` or `call` */
		level?: string | null;
		/** The message of the event. */
		message?: string | null;
		/** The category of the event - `info`, `performance` or `error`. */
		category?: string | null;
		/** The unique identifier for the call. */
		call_id?: string | null;
		/** When the event occurred. */
		timestamp?: string | null;
	};
	'calls.listPathwayEvents':
		| {
				/** The call id. All events for one call share it. */
				conversation_id?: string | null;
				/** The ordering key within the call. Always sort by `sequence`, not `created_at`. Gaps are normal and do not indicate missing data. */
				sequence?: number | null;
				/** What happened. Either a standalone event (`conversation.init`, `node.transition`, `transcript.user`, `transcript.assistant`, `node.tag`, `interrupt.early`, `interrupt.late`, `button.press`, `llm.action`) or an operation event of the form `operation.phase`, where the operation is one of… */
				event_type?: string | null;
				/** The pathway node that was active when the event fired. `null` before the first node is entered. */
				node_id?: string | null;
				/** Correlation key for multi-event operations: a `result`, `error`, `warning`, or `mapping` event carries the `sequence` of the `invoke` event it belongs to. `null` when there's nothing to correlate. */
				operation_id?: number | null;
				/** Event-type-specific data. Payload shapes for every event type are documented in [Pathway Call Events](https://docs.bland.ai/tutorials/pathway-call-events). */
				payload?: Record<string, BlandaiJsonValue> | null;
				/** ISO 8601 timestamp of the event. Use for timing display; use `sequence` for ordering. */
				created_at?: string | null;
		  }
		| Array<{
				conversation_id?: string | null;
				sequence?: number | null;
				event_type?: string | null;
				node_id?: string | null;
				operation_id?: number | null;
				payload?: {
					pathway_id?: string | null;
					start_node_id?: string | null;
					version?: string | null;
					initial_variables?: {
						customer_name?: string | null;
					} | null;
					url?: string | null;
					method?: string | null;
					tool_name?: string | null;
					response_mappings?: Array<{
						name?: string | null;
						path?: string | null;
					}> | null;
					status?: number | null;
					body?: {
						status?: string | null;
					} | null;
					duration_ms?: number | null;
				} | null;
				created_at?: string | null;
		  }>;
	'calls.listen': {
		/** Response status indicator */
		status?: string | null;
		data?: {
			/** WebSocket URL for connecting to the live audio stream */
			url?: string | null;
		} | null;
		/** Array of error objects if request failed */
		errors?: Array<{
			error?: string | null;
			message?: string | null;
		}> | null;
	};
	'calls.send': {
		/** Can be `success` or `error`. */
		status?: string | null;
		/** A message explaining the status of the call. */
		message?: string | null;
		/** A unique identifier for the call (present only if status is `success`). */
		call_id?: string | null;
		/** The batch ID of the call (present only if status is `success`). */
		batch_id?: string | null;
		/** For validation errors, a detailed list of each field with an error and it's error message. Example: */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'calls.stop': {
		/** Can be `success` or `error`. */
		status?: string | null;
		/** If the status is `success`, the message will say "Call ended successfully." Otherwise, if the status is `error`, the message will say "SID not found for the given c\_id." or "Internal server error." */
		message?: string | null;
	};
	'calls.stopAll': {
		/** Can be `success` or `error`. */
		status?: string | null;
		/** If the status is `success`, the message will say "Call ended successfully." Otherwise, if the status is `error`, the message will say "SID not found for the given c_id." or "Internal server error." */
		message?: string | null;
		/** The number of active calls that will be cancelled. */
		num_calls?: number | null;
	};
	'calls.transfer': {
		/** `null` on success. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** Confirmation message including the `call_id` and the destination number. */
			message?: string | null;
		} | null;
	};
	'citationSchemas.backfill': {
		/** `"processing"` when calls are being processed asynchronously, or `"complete"` when only SMS conversations were processed. */
		status?: string | null;
		/** Unique identifier for the call backfill workflow. Only present when calls are included. Use this to check status and retrieve results. */
		workflow_id?: string | null;
		/** Number of calls being processed. */
		call_count?: number | null;
		/** Number of SMS conversations processed. */
		conversation_count?: number | null;
		/** Number of schemas being applied. */
		schema_count?: number | null;
		/** Total number of call+schema extractions that will be performed (`call_count × schema_count`). Only present when calls are included. */
		total_combinations?: number | null;
		/** Results for SMS conversation backfill. Only present when conversations are included. Each entry contains: - `conversation_id` — the conversation that was analyzed - `status` — `"success"`, `"skipped"`, or `"error"` - `variables_extracted` — count of unique variable names extracted across all… */
		conversations?: Array<BlandaiJsonValue> | null;
		/** Instructions on how to check the status of the call workflow. */
		message?: string | null;
		/** Only present when `status` is `COMPLETED`. Contains the full backfill results. */
		result?: {
			/** Overall result status: - `success`: All extractions succeeded - `partial`: Some extractions succeeded, some failed - `failed`: All extractions failed */
			status?: string | null;
			/** Array of results, one entry per call processed. */
			calls?: Array<{
				/** The call that was analyzed. */
				call_id?: string | null;
				/** Status for this call: `success`, `partial`, or `failed`. */
				status?: string | null;
				/** Details about each schema extraction for this call. */
				schemas_processed?: Array<BlandaiJsonValue> | null;
				/** Total number of unique variables extracted across all schemas for this call. */
				variables_extracted_count?: number | null;
				/** The call's citation variables **before** this backfill operation. */
				previous_variables?: Record<string, BlandaiJsonValue> | null;
				/** Variables that were extracted or updated by **this backfill** operation. */
				newly_extracted_variables?: Record<string, BlandaiJsonValue> | null;
				/** The call's citation variables **after** this backfill operation (complete state). */
				final_variables?: Record<string, BlandaiJsonValue> | null;
			}> | null;
			/** Aggregate statistics across all calls and schemas: - `total_calls`: Number of calls processed - `successful_calls`: Calls where all schemas succeeded - `partial_calls`: Calls where some schemas failed - `failed_calls`: Calls where all schemas failed - `total_schemas_processed`: Total schema… */
			summary?: Record<string, BlandaiJsonValue> | null;
		} | null;
	};
	'citationSchemas.create': {
		/** HTTP status code (200 for success). */
		status?: number | null;
		/** The created citation schema object. */
		data?: {
			/** The unique identifier for the created citation schema (UUID format). */
			id?: string | null;
			/** The name of the citation schema. */
			name?: string | null;
			/** The description of the citation schema. */
			description?: string | null;
			/** The organization ID that owns this schema. */
			org_id?: string | null;
			/** The JSON schema configuration for citation extraction. */
			schema?: {
				variables?: Array<{
					name?: string | null;
					description?: string | null;
					type?: string | null;
				}> | null;
				groupings?: Array<{
					name?: string | null;
					variables?: Array<string> | null;
				}> | null;
				conditions?: Array<{
					condition?: {
						value?: string | null;
						operator?: string | null;
						variable?: string | null;
					} | null;
					variables?: Array<{
						name?: string | null;
						type?: string | null;
						description?: string | null;
					}> | null;
				}> | null;
			} | null;
			/** The timestamp when the citation schema was created (ISO 8601 format). */
			created_at?: string | null;
		} | null;
		/** Will be null for successful requests. */
		errors?: BlandaiJsonValue | null;
	};
	'citationSchemas.get': {
		/** HTTP status code (200 for success). */
		status?: number | null;
		/** The citation schema object. */
		data?: {
			id?: string | null;
			name?: string | null;
			description?: string | null;
			org_id?: string | null;
			schema?: {
				variables?: Array<{
					name?: string | null;
					description?: string | null;
					type?: string | null;
				}> | null;
				groupings?: Array<{
					name?: string | null;
					variables?: Array<string> | null;
				}> | null;
				conditions?: Array<{
					condition?: {
						value?: string | null;
						operator?: string | null;
						variable?: string | null;
					} | null;
					variables?: Array<{
						name?: string | null;
						type?: string | null;
						description?: string | null;
					}> | null;
				}> | null;
			} | null;
			created_at?: string | null;
		} | null;
		/** The unique identifier for the citation schema (UUID format). */
		id?: string | null;
		/** The name of the citation schema. */
		name?: string | null;
		/** The description of the citation schema. */
		description?: string | null;
		/** The organization ID that owns this schema. */
		org_id?: string | null;
		/** The JSON schema configuration containing variables, groupings, and conditions for citation extraction. */
		schema?: Record<string, BlandaiJsonValue> | null;
		/** The timestamp when the citation schema was created (ISO 8601 format). */
		created_at?: string | null;
		/** Will be null for successful requests. */
		errors?: BlandaiJsonValue | null;
	};
	'citationSchemas.list': {
		/** HTTP status code (200 for success). */
		status?: number | null;
		/** An array of citation schema objects. */
		data?: Array<{
			/** The unique identifier for the citation schema (UUID format). */
			id?: string | null;
			/** The name of the citation schema. */
			name?: string | null;
			/** The description of the citation schema. */
			description?: string | null;
			/** The JSON schema configuration containing variables, groupings, and conditions for citation extraction. Returned inline so you can enumerate fields without a follow-up request per schema. */
			schema?: {
				variables?: Array<{
					name?: string | null;
					description?: string | null;
					type?: string | null;
				}> | null;
				groupings?: Array<{
					name?: string | null;
					variables?: Array<string> | null;
				}> | null;
				conditions?: Array<BlandaiJsonValue> | null;
			} | null;
			/** The timestamp when the citation schema was created (ISO 8601 format). */
			created_at?: string | null;
		}> | null;
		/** Will be null for successful requests. */
		errors?: BlandaiJsonValue | null;
	};
	'citationSchemas.update': {
		/** HTTP status code (200 for success). */
		status?: number | null;
		/** The updated citation schema object. */
		data?: {
			/** The unique identifier for the citation schema (UUID format). */
			id?: string | null;
			/** The updated name of the citation schema. */
			name?: string | null;
			/** The updated description of the citation schema. */
			description?: string | null;
			/** The organization ID that owns this schema. */
			org_id?: string | null;
			/** The updated JSON schema configuration for citation extraction. */
			schema?: {
				variables?: Array<{
					name?: string | null;
					description?: string | null;
					type?: string | null;
				}> | null;
				groupings?: Array<{
					name?: string | null;
					variables?: Array<string> | null;
				}> | null;
				conditions?: Array<{
					condition?: {
						value?: string | null;
						operator?: string | null;
						variable?: string | null;
					} | null;
					variables?: Array<{
						name?: string | null;
						type?: string | null;
						description?: string | null;
					}> | null;
				}> | null;
			} | null;
			/** The timestamp when the citation schema was originally created (ISO 8601 format). */
			created_at?: string | null;
		} | null;
		/** Will be null for successful requests. */
		errors?: BlandaiJsonValue | null;
	};
	'contactMemory.create': {
		/** Response containing the memory and creation status. */
		data?: {
			/** The contact memory object. */
			memory?: {
				/** Unique identifier for the contact memory. */
				id?: string | null;
				/** Organization ID this memory belongs to. */
				org_id?: string | null;
				/** Contact ID this memory is associated with. */
				contact_id?: string | null;
				/** Persona ID this memory is scoped to (null if agent-based). */
				persona_id?: string | null;
				/** Agent phone number this memory is scoped to (null if persona-based). */
				agent_number?: string | null;
				/** Rolling summary (empty for new memories). */
				summary?: string | null;
				/** Structured facts (empty object for new memories). */
				facts?: {
					name?: string | null;
					phone?: string | null;
					preferred_contact?: string | null;
				} | null;
				/** Recent messages array (empty for new memories). */
				recent_messages?: Array<{
					role?: string | null;
					content?: string | null;
					channel?: string | null;
					timestamp?: string | null;
				}> | null;
				open_items?: Array<{
					type?: string | null;
					description?: string | null;
					created_at?: string | null;
					priority?: string | null;
					related_to?: {
						entity_type?: string | null;
						entity_id?: string | null;
					} | null;
				}> | null;
				memory_history?: Array<BlandaiJsonValue> | null;
				created_at?: string | null;
				updated_at?: string | null;
			} | null;
			/** Whether a new memory was created (true) or an existing one was returned (false). */
			created?: boolean | null;
		} | null;
		/** Error array (null on success). */
		errors?: BlandaiJsonValue | null;
	};
	'contactMemory.get': {
		/** The contact memory object. */
		data?: {
			/** Unique identifier for the contact memory. */
			id?: string | null;
			/** Organization ID this memory belongs to. */
			org_id?: string | null;
			/** Contact ID this memory is associated with. */
			contact_id?: string | null;
			/** Persona ID this memory is scoped to (null if agent-based). */
			persona_id?: string | null;
			/** Agent phone number this memory is scoped to (null if persona-based). */
			agent_number?: string | null;
			/** Rolling summary of interactions with this contact. */
			summary?: string | null;
			/** Structured facts about the contact (key-value pairs). */
			facts?: {
				name?: string | null;
				phone?: string | null;
				preferred_contact?: string | null;
				timezone?: string | null;
			} | null;
			/** Array of recent messages from the sliding window. */
			recent_messages?: Array<{
				role?: string | null;
				content?: string | null;
				channel?: string | null;
				timestamp?: string | null;
			}> | null;
			/** Array of open items or pending tasks. */
			open_items?: Array<{
				type?: string | null;
				description?: string | null;
				created_at?: string | null;
				priority?: string | null;
				related_to?: {
					entity_type?: string | null;
					entity_id?: string | null;
				} | null;
			}> | null;
			/** Historical record of memory updates. */
			memory_history?: Array<BlandaiJsonValue> | null;
			/** ISO timestamp when the memory was created. */
			created_at?: string | null;
			/** ISO timestamp when the memory was last updated. */
			updated_at?: string | null;
		} | null;
		/** Error array (null on success). */
		errors?: BlandaiJsonValue | null;
	};
	'contactMemory.listMessages': {
		/** Array of recent messages. */
		data?: Array<{
			/** Message role: "user" or "assistant". */
			role?: string | null;
			/** Message content. */
			content?: string | null;
			/** Channel the message came from: "call" or "sms". */
			channel?: string | null;
			/** ISO timestamp when the message was recorded. */
			timestamp?: string | null;
		}> | null;
		/** Error array (null on success). */
		errors?: BlandaiJsonValue | null;
	};
	'contactMemory.reset': {
		/** Success confirmation. */
		data?: {
			/** Whether the reset was successful. */
			success?: boolean | null;
		} | null;
		/** Error array (null on success). */
		errors?: BlandaiJsonValue | null;
	};
	'contactMemory.updateFacts': {
		/** The updated contact memory object. */
		data?: {
			/** Unique identifier for the contact memory. */
			id?: string | null;
			/** The merged facts object. */
			facts?: Record<string, BlandaiJsonValue> | null;
		} | null;
		/** Error array (null on success). */
		errors?: BlandaiJsonValue | null;
	};
	'contactMemory.updateSummary': {
		/** The updated contact memory object. */
		data?: {
			/** Unique identifier for the contact memory. */
			id?: string | null;
			/** The updated summary. */
			summary?: string | null;
			/** ISO timestamp when the summary was last updated. */
			summary_updated_at?: string | null;
		} | null;
		/** Error array (null on success). */
		errors?: BlandaiJsonValue | null;
	};
	'contacts.find': {
		/** The contact object with identifiers, memories, and entities. Null if no contact found. */
		data?: {
			/** Unique identifier for the contact. */
			id?: string | null;
			/** Organization ID the contact belongs to. */
			org_id?: string | null;
			/** Contact's name (if set). */
			name?: string | null;
			/** Custom metadata associated with the contact. */
			metadata?: {
				source?: string | null;
			} | null;
			/** Contact identifiers (phone_number, email, external_id) for this contact. */
			identifiers?: Array<{
				id?: string | null;
				contact_id?: string | null;
				identifier_type?: string | null;
				identifier_value?: string | null;
				is_primary?: boolean | null;
			}> | null;
			/** Contact memory objects, one per persona or agent. Each includes summary, facts, recent_messages, open_items, and entities (memory_entity records). */
			memories?: Array<{
				/** Entity-scoped facts (e.g. bookings, orders) for that memory. */
				entities?: Array<{
					entity_type?: string | null;
					entity_id?: string | null;
					facts?: {
						order_number?: string | null;
						status?: string | null;
						carrier?: string | null;
						expected_delivery?: string | null;
					} | null;
					status?: string | null;
					last_discussed_at?: string | null;
					notes?: BlandaiJsonValue | null;
				}> | null;
				id?: string | null;
				contact_id?: string | null;
				persona_id?: string | null;
				agent_number?: BlandaiJsonValue | null;
				summary?: string | null;
				facts?: {
					name?: string | null;
					phone?: string | null;
					preferred_contact?: string | null;
					timezone?: string | null;
				} | null;
				recent_messages?: Array<{
					role?: string | null;
					content?: string | null;
					channel?: string | null;
					timestamp?: string | null;
				}> | null;
				open_items?: Array<{
					type?: string | null;
					description?: string | null;
					created_at?: string | null;
					priority?: string | null;
					related_to?: {
						entity_type?: string | null;
						entity_id?: string | null;
					} | null;
				}> | null;
			}> | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		/** Error array (null on success). */
		errors?: BlandaiJsonValue | null;
	};
	'contacts.get': {
		/** The contact object with identifiers, memories, and entities. */
		data?: {
			/** Unique identifier for the contact. */
			id?: string | null;
			/** Organization ID the contact belongs to. */
			org_id?: string | null;
			/** Contact's name (if set). */
			name?: string | null;
			/** Custom metadata associated with the contact. */
			metadata?: {
				source?: string | null;
			} | null;
			/** Contact identifiers (phone_number, email, external_id) for this contact. */
			identifiers?: Array<{
				id?: string | null;
				contact_id?: string | null;
				identifier_type?: string | null;
				identifier_value?: string | null;
				is_primary?: boolean | null;
			}> | null;
			/** Contact memory objects, one per persona or agent. Each includes summary, facts, recent_messages, open_items, and entities (memory_entity records). */
			memories?: Array<{
				/** Entity-scoped facts (e.g. bookings, orders) for that memory. */
				entities?: Array<{
					entity_type?: string | null;
					entity_id?: string | null;
					facts?: {
						order_number?: string | null;
						status?: string | null;
						carrier?: string | null;
						expected_delivery?: string | null;
					} | null;
					status?: string | null;
					last_discussed_at?: string | null;
					notes?: BlandaiJsonValue | null;
				}> | null;
				id?: string | null;
				contact_id?: string | null;
				persona_id?: string | null;
				agent_number?: BlandaiJsonValue | null;
				summary?: string | null;
				facts?: {
					name?: string | null;
					phone?: string | null;
					preferred_contact?: string | null;
					timezone?: string | null;
				} | null;
				recent_messages?: Array<{
					role?: string | null;
					content?: string | null;
					channel?: string | null;
					timestamp?: string | null;
				}> | null;
				open_items?: Array<{
					type?: string | null;
					description?: string | null;
					created_at?: string | null;
					priority?: string | null;
					related_to?: {
						entity_type?: string | null;
						entity_id?: string | null;
					} | null;
				}> | null;
			}> | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		/** Error array (null on success). */
		errors?: BlandaiJsonValue | null;
	};
	'contacts.list': {
		/** Array of contact objects. Each includes identifiers, memories (with entities). */
		data?: Array<{
			id?: string | null;
			org_id?: string | null;
			name?: string | null;
			metadata?: {
				source?: string | null;
			} | null;
			created_at?: string | null;
			updated_at?: string | null;
			identifiers?: Array<{
				id?: string | null;
				contact_id?: string | null;
				identifier_type?: string | null;
				identifier_value?: string | null;
				is_primary?: boolean | null;
			}> | null;
			memories?: Array<{
				id?: string | null;
				contact_id?: string | null;
				persona_id?: string | null;
				agent_number?: BlandaiJsonValue | null;
				summary?: string | null;
				facts?: {
					name?: string | null;
					phone?: string | null;
					preferred_contact?: string | null;
					timezone?: string | null;
				} | null;
				recent_messages?: Array<{
					role?: string | null;
					content?: string | null;
					channel?: string | null;
					timestamp?: string | null;
				}> | null;
				open_items?: Array<{
					type?: string | null;
					description?: string | null;
					created_at?: string | null;
					priority?: string | null;
					related_to?: {
						entity_type?: string | null;
						entity_id?: string | null;
					} | null;
				}> | null;
				entities?: Array<{
					entity_type?: string | null;
					entity_id?: string | null;
					facts?: {
						order_number?: string | null;
						status?: string | null;
						carrier?: string | null;
						expected_delivery?: string | null;
					} | null;
					status?: string | null;
					last_discussed_at?: string | null;
					notes?: BlandaiJsonValue | null;
				}> | null;
			}> | null;
		}> | null;
		/** Pagination metadata (total, limit, offset, has_more). */
		pagination?: {
			/** Total number of contacts in the org. */
			total?: number | null;
			/** Limit used for this request. */
			limit?: number | null;
			/** Offset used for this request. */
			offset?: number | null;
			/** Whether more contacts exist after this page. */
			has_more?: boolean | null;
		} | null;
		/** Error array (null on success). */
		errors?: BlandaiJsonValue | null;
	};
	'contacts.merge': {
		/** The merged contact object. */
		data?: {
			/** Unique identifier for the merged contact (same as primary_contact_id). */
			id?: string | null;
			/** Organization ID the contact belongs to. */
			org_id?: string | null;
			/** Contact's name (prefers primary, falls back to duplicate if primary is empty). */
			name?: string | null;
			/** Merged metadata from both contacts (primary takes precedence for conflicting keys). */
			metadata?: {
				source?: string | null;
				phone_verified?: boolean | null;
				email_verified?: boolean | null;
			} | null;
			/** ISO timestamp when the contact was created. */
			created_at?: string | null;
			/** ISO timestamp when the contact was last updated. */
			updated_at?: string | null;
		} | null;
		/** Error array (null on success). */
		errors?: BlandaiJsonValue | null;
	};
	'contacts.resolve': {
		/** Response containing the contact and creation status. */
		data?: {
			/** The resolved contact object. */
			contact?: {
				/** Unique identifier for the contact. */
				id?: string | null;
				/** Organization ID the contact belongs to. */
				org_id?: string | null;
				/** Contact's name (if set). */
				name?: string | null;
				/** Custom metadata associated with the contact. */
				metadata?: {
					source?: string | null;
				} | null;
				/** ISO timestamp when the contact was created. */
				created_at?: string | null;
				/** ISO timestamp when the contact was last updated. */
				updated_at?: string | null;
			} | null;
			/** Whether a new contact was created (true) or an existing one was found (false). */
			created?: boolean | null;
		} | null;
		/** Error array (null on success). */
		errors?: BlandaiJsonValue | null;
	};
	'contacts.update': {
		/** The updated contact object. */
		data?: {
			/** Unique identifier for the contact. */
			id?: string | null;
			/** Organization ID the contact belongs to. */
			org_id?: string | null;
			/** Contact's name. */
			name?: string | null;
			/** Custom metadata associated with the contact. */
			metadata?: {
				source?: string | null;
				preferences?: {
					language?: string | null;
				} | null;
				verified?: boolean | null;
			} | null;
			/** ISO timestamp when the contact was created. */
			created_at?: string | null;
			/** ISO timestamp when the contact was last updated. */
			updated_at?: string | null;
		} | null;
		/** Error array (null on success). */
		errors?: BlandaiJsonValue | null;
	};
	'customTools.create': {
		/** Whether the tool creation succeeded. */
		status?: string | null;
		/** A tool id that you can use to reference the tool in the future. In a Send Call request, you could pass this tool id in instead of the full Custom Tool object like so: */
		tool_id?: string | null;
	};
	'customTools.delete': {
		/** Whether the tool creation succeeded. */
		status?: string | null;
		message?: string | null;
	};
	'customTools.get': {
		/** Whether the requet succeeded or failed. */
		status?: string | null;
		/** The tool you've created. */
		tool?:
			| (
					| Array<BlandaiJsonValue>
					| {
							tool_id?: string | null;
							label?: BlandaiJsonValue | null;
							tool?: {
								name?: string | null;
								description?: string | null;
								speech?: string | null;
								method?: string | null;
								timeout?: number | null;
								url?: string | null;
								body?: {
									slot?: string | null;
								} | null;
								input_schema?: {
									type?: string | null;
									example?: {
										date?: string | null;
										time?: string | null;
									} | null;
									required?: Array<string> | null;
									properties?: {
										date?: string | null;
										time?: string | null;
									} | null;
								} | null;
								response?: {
									confirmation_message?: string | null;
								} | null;
							} | null;
							public?: boolean | null;
					  }
			  )
			| null;
	};
	'customTools.list': {
		/** Whether the requet succeeded or failed. */
		status?: string | null;
		/** An array of your available tools. */
		tools?: Array<BlandaiJsonValue> | null;
	};
	'customTools.update': {
		/** Whether the tool creation succeeded. */
		status?: string | null;
		/** A tool id that you can use to reference the tool in the future. In a Send Call request, you could pass this tool id in instead of the full Custom Tool object like so: */
		tool_id?: string | null;
	};
	'dialingPools.create': {
		/** Can be `success` or `error`. */
		status?: string | null;
		/** The created custom dialing pool object (present only if status is `success`). */
		data?: {
			/** Unique identifier for the pool. */
			id?: string | null;
			/** Organization ID that owns this pool. */
			owner_id?: string | null;
			/** Array of phone numbers in the pool. */
			phone_numbers?: Array<string> | null;
			/** UUID of associated Twilio credentials (or null if none). */
			encrypted_key?: string | null;
			/** Timestamp when the pool was created. */
			created_at?: string | null;
		} | null;
		/** Array of error objects (present only if status is `error`). */
		errors?: Array<{
			/** Error code indicating the type of error. */
			error?: string | null;
			/** Human-readable error message. */
			message?: string | null;
		}> | null;
	};
	'dialingPools.get': {
		/** Can be `success` or `error`. */
		status?: string | null;
		/** The custom dialing pool object (present only if status is `success`). */
		data?: {
			/** Unique identifier for the pool. */
			id?: string | null;
			/** Organization ID that owns this pool. */
			owner_id?: string | null;
			/** Array of phone numbers in the pool. */
			phone_numbers?: Array<string> | null;
			/** UUID of associated Twilio credentials (or null if none). */
			encrypted_key?: string | null;
			/** Timestamp when the pool was created. */
			created_at?: string | null;
		} | null;
		/** Array of error objects (present only if status is `error`). */
		errors?: Array<{
			/** Error code indicating the type of error. */
			error?: string | null;
			/** Human-readable error message. */
			message?: string | null;
		}> | null;
	};
	'dialingPools.list': {
		/** Can be `success` or `error`. */
		status?: string | null;
		/** Array of custom dialing pool objects (present only if status is `success`). */
		data?: Array<{
			/** Unique identifier for the pool. */
			id?: string | null;
			/** Organization ID that owns this pool. */
			owner_id?: string | null;
			/** Array of phone numbers in the pool. */
			phone_numbers?: Array<string> | null;
			/** UUID of associated Twilio credentials (or null if none). */
			encrypted_key?: string | null;
			/** Timestamp when the pool was created. */
			created_at?: string | null;
		}> | null;
		/** Array of error objects (present only if status is `error`). */
		errors?: Array<{
			/** Error code indicating the type of error. */
			error?: string | null;
			/** Human-readable error message. */
			message?: string | null;
		}> | null;
	};
	'dialingPools.update': {
		/** Can be `success` or `error`. */
		status?: string | null;
		/** The updated custom dialing pool object (present only if status is `success`). */
		data?: {
			/** Unique identifier for the pool. */
			id?: string | null;
			/** Organization ID that owns this pool. */
			owner_id?: string | null;
			/** Array of phone numbers in the pool (updated). */
			phone_numbers?: Array<string> | null;
			/** UUID of associated Twilio credentials (or null if none). */
			encrypted_key?: string | null;
			/** Timestamp when the pool was created. */
			created_at?: string | null;
		} | null;
		/** Array of error objects (present only if status is `error`). */
		errors?: Array<{
			/** Error code indicating the type of error. */
			error?: string | null;
			/** Human-readable error message. */
			message?: string | null;
		}> | null;
	};
	'dispositionBackfills.cancel': {
		/** The backfill. */
		data?: {
			/** Unique identifier for the backfill. Pass it as `{job_id}` to the other backfill endpoints. */
			id?: string | null;
			/** The disposition being backfilled. */
			dispositionId?: string | null;
			/** The version that runs on the calls. */
			versionId?: string | null;
			/** `queued`, `running`, `complete`, `partial`, `failed`, or `cancelled`. `complete` means no call failed. `partial` means some calls failed, or the backfill reached its 24 hour deadline. `failed` means every call failed, or the backfill could not run. */
			status?: string | null;
			/** `{ "start", "end" }` as ISO 8601 timestamps. For a `callIds` backfill, the range that covers the selected calls. */
			window?: {
				start?: string | null;
				end?: string | null;
			} | null;
			/** Fraction of eligible calls selected. Always `1` for a `callIds` backfill. */
			sampling?: number | null;
			/** Eligible calls counted when the backfill was created. */
			requestedSize?: number | null;
			/** Calls the backfill selected, before exclusions. `0` until it finishes. */
			resolvedSize?: number | null;
			/** Calls that completed. Counted live while the backfill is `queued` or `running`. */
			completedSize?: number | null;
			/** Calls that failed or were cancelled. Counted live while the backfill is `queued` or `running`. */
			failedSize?: number | null;
			/** Selected calls that were skipped, counted by reason. Empty until the backfill starts. - `already_scored`: this version already has a completed run on the call. - `in_flight`: this version is already running on the call. - `sensitive`: the call is excluded for compliance reasons. - `fenced`: the… */
			excluded?: {
				malformed?: number | null;
				fenced?: number | null;
				sensitive?: number | null;
				already_scored?: number | null;
				in_flight?: number | null;
			} | null;
			/** Progress counters. The shape can change. */
			progress?: {
				next_ord?: number | null;
				counts?: {
					members?: number | null;
					excluded?: {
						malformed?: number | null;
						fenced?: number | null;
						sensitive?: number | null;
						already_scored?: number | null;
						in_flight?: number | null;
					} | null;
					started?: number | null;
					skipped?: number | null;
				} | null;
				inflight_call_ids?: Array<BlandaiJsonValue> | null;
			} | null;
			/** Expected cost in USD when the backfill was created, as a decimal string. */
			estimatedCostUsd?: string | null;
			/** What the backfill cost in USD, as a decimal string. `null` until it finishes. */
			actualCostUsd?: string | null;
			/** ISO 8601 time the backfill stops, 24 hours after it starts. `null` until it starts. */
			deadlineAt?: string | null;
			/** Why the backfill stopped early, for example `backfill_cancelled`, `backfill_deadline`, `backfill_execution_failed`, `billing_not_allowed`, or `credit_limit_reached`. `null` otherwise. */
			errorCode?: string | null;
			/** Human-readable version of `errorCode`. */
			errorMessage?: string | null;
			/** ISO 8601 timestamp of creation. */
			createdAt?: string | null;
			/** ISO 8601 timestamp of when it started running. */
			startedAt?: string | null;
			/** ISO 8601 timestamp of when it finished. */
			completedAt?: string | null;
			/** Identifier for the selected calls. */
			cohortId?: string | null;
			/** Status of the analytics update for the covered days. The shape can change. */
			rollupDays?: Record<string, BlandaiJsonValue> | null;
		} | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'dispositionBackfills.create': {
		/** The new backfill. */
		data?: {
			/** Unique identifier for the backfill. Pass it as `{job_id}` to the other backfill endpoints. */
			id?: string | null;
			/** The disposition being backfilled. */
			dispositionId?: string | null;
			/** The version that runs on the calls. */
			versionId?: string | null;
			/** `queued`, `running`, `complete`, `partial`, `failed`, or `cancelled`. `complete` means no call failed. `partial` means some calls failed, or the backfill reached its 24 hour deadline. `failed` means every call failed, or the backfill could not run. */
			status?: string | null;
			/** `{ "start", "end" }` as ISO 8601 timestamps. For a `callIds` backfill, the range that covers the selected calls. */
			window?: {
				start?: string | null;
				end?: string | null;
			} | null;
			/** Fraction of eligible calls selected. Always `1` for a `callIds` backfill. */
			sampling?: number | null;
			/** Eligible calls counted when the backfill was created. */
			requestedSize?: number | null;
			/** Calls the backfill selected, before exclusions. `0` until it finishes. */
			resolvedSize?: number | null;
			/** Calls that completed. Counted live while the backfill is `queued` or `running`. */
			completedSize?: number | null;
			/** Calls that failed or were cancelled. Counted live while the backfill is `queued` or `running`. */
			failedSize?: number | null;
			/** Selected calls that were skipped, counted by reason. Empty until the backfill starts. - `already_scored`: this version already has a completed run on the call. - `in_flight`: this version is already running on the call. - `sensitive`: the call is excluded for compliance reasons. - `fenced`: the… */
			excluded?: Record<string, BlandaiJsonValue> | null;
			/** Progress counters. The shape can change. */
			progress?: Record<string, BlandaiJsonValue> | null;
			/** Expected cost in USD when the backfill was created, as a decimal string. */
			estimatedCostUsd?: string | null;
			/** What the backfill cost in USD, as a decimal string. `null` until it finishes. */
			actualCostUsd?: string | null;
			/** ISO 8601 time the backfill stops, 24 hours after it starts. `null` until it starts. */
			deadlineAt?: string | null;
			/** Why the backfill stopped early, for example `backfill_cancelled`, `backfill_deadline`, `backfill_execution_failed`, `billing_not_allowed`, or `credit_limit_reached`. `null` otherwise. */
			errorCode?: string | null;
			/** Human-readable version of `errorCode`. */
			errorMessage?: string | null;
			/** ISO 8601 timestamp of creation. */
			createdAt?: string | null;
			/** ISO 8601 timestamp of when it started running. */
			startedAt?: string | null;
			/** ISO 8601 timestamp of when it finished. */
			completedAt?: string | null;
			/** Identifier for the selected calls. */
			cohortId?: string | null;
			/** Status of the analytics update for the covered days. The shape can change. */
			rollupDays?: Record<string, BlandaiJsonValue> | null;
		} | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<{
			error?: string | null;
			message?: string | null;
		}> | null;
	};
	'dispositionBackfills.get': {
		/** The backfill. */
		data?: {
			/** Unique identifier for the backfill. Pass it as `{job_id}` to the other backfill endpoints. */
			id?: string | null;
			/** The disposition being backfilled. */
			dispositionId?: string | null;
			/** The version that runs on the calls. */
			versionId?: string | null;
			/** `queued`, `running`, `complete`, `partial`, `failed`, or `cancelled`. `complete` means no call failed. `partial` means some calls failed, or the backfill reached its 24 hour deadline. `failed` means every call failed, or the backfill could not run. */
			status?: string | null;
			/** `{ "start", "end" }` as ISO 8601 timestamps. For a `callIds` backfill, the range that covers the selected calls. */
			window?: {
				start?: string | null;
				end?: string | null;
			} | null;
			/** Fraction of eligible calls selected. Always `1` for a `callIds` backfill. */
			sampling?: number | null;
			/** Eligible calls counted when the backfill was created. */
			requestedSize?: number | null;
			/** Calls the backfill selected, before exclusions. `0` until it finishes. */
			resolvedSize?: number | null;
			/** Calls that completed. Counted live while the backfill is `queued` or `running`. */
			completedSize?: number | null;
			/** Calls that failed or were cancelled. Counted live while the backfill is `queued` or `running`. */
			failedSize?: number | null;
			/** Selected calls that were skipped, counted by reason. Empty until the backfill starts. - `already_scored`: this version already has a completed run on the call. - `in_flight`: this version is already running on the call. - `sensitive`: the call is excluded for compliance reasons. - `fenced`: the… */
			excluded?: {
				malformed?: number | null;
				fenced?: number | null;
				sensitive?: number | null;
				already_scored?: number | null;
				in_flight?: number | null;
			} | null;
			/** Progress counters. The shape can change. */
			progress?: {
				next_ord?: number | null;
				counts?: {
					members?: number | null;
					excluded?: {
						malformed?: number | null;
						fenced?: number | null;
						sensitive?: number | null;
						already_scored?: number | null;
						in_flight?: number | null;
					} | null;
					started?: number | null;
					skipped?: number | null;
				} | null;
				inflight_call_ids?: Array<BlandaiJsonValue> | null;
			} | null;
			/** Expected cost in USD when the backfill was created, as a decimal string. */
			estimatedCostUsd?: string | null;
			/** What the backfill cost in USD, as a decimal string. `null` until it finishes. */
			actualCostUsd?: string | null;
			/** ISO 8601 time the backfill stops, 24 hours after it starts. `null` until it starts. */
			deadlineAt?: string | null;
			/** Why the backfill stopped early, for example `backfill_cancelled`, `backfill_deadline`, `backfill_execution_failed`, `billing_not_allowed`, or `credit_limit_reached`. `null` otherwise. */
			errorCode?: string | null;
			/** Human-readable version of `errorCode`. */
			errorMessage?: string | null;
			/** ISO 8601 timestamp of creation. */
			createdAt?: string | null;
			/** ISO 8601 timestamp of when it started running. */
			startedAt?: string | null;
			/** ISO 8601 timestamp of when it finished. */
			completedAt?: string | null;
			/** Identifier for the selected calls. */
			cohortId?: string | null;
			/** Status of the analytics update for the covered days. The shape can change. */
			rollupDays?: Record<string, BlandaiJsonValue> | null;
		} | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'dispositionBackfills.getActive': {
		/** The backfill, or `null` if there is none. */
		data?: {
			/** Unique identifier for the backfill. Pass it as `{job_id}` to the other backfill endpoints. */
			id?: string | null;
			/** The disposition being backfilled. */
			dispositionId?: string | null;
			/** The version that runs on the calls. */
			versionId?: string | null;
			/** `queued`, `running`, `complete`, `partial`, `failed`, or `cancelled`. `complete` means no call failed. `partial` means some calls failed, or the backfill reached its 24 hour deadline. `failed` means every call failed, or the backfill could not run. */
			status?: string | null;
			/** `{ "start", "end" }` as ISO 8601 timestamps. For a `callIds` backfill, the range that covers the selected calls. */
			window?: {
				start?: string | null;
				end?: string | null;
			} | null;
			/** Fraction of eligible calls selected. Always `1` for a `callIds` backfill. */
			sampling?: number | null;
			/** Eligible calls counted when the backfill was created. */
			requestedSize?: number | null;
			/** Calls the backfill selected, before exclusions. `0` until it finishes. */
			resolvedSize?: number | null;
			/** Calls that completed. Counted live while the backfill is `queued` or `running`. */
			completedSize?: number | null;
			/** Calls that failed or were cancelled. Counted live while the backfill is `queued` or `running`. */
			failedSize?: number | null;
			/** Selected calls that were skipped, counted by reason. Empty until the backfill starts. - `already_scored`: this version already has a completed run on the call. - `in_flight`: this version is already running on the call. - `sensitive`: the call is excluded for compliance reasons. - `fenced`: the… */
			excluded?: {
				malformed?: number | null;
				fenced?: number | null;
				sensitive?: number | null;
				already_scored?: number | null;
				in_flight?: number | null;
			} | null;
			/** Progress counters. The shape can change. */
			progress?: {
				next_ord?: number | null;
				counts?: {
					members?: number | null;
					excluded?: {
						malformed?: number | null;
						fenced?: number | null;
						sensitive?: number | null;
						already_scored?: number | null;
						in_flight?: number | null;
					} | null;
					started?: number | null;
					skipped?: number | null;
				} | null;
				inflight_call_ids?: Array<BlandaiJsonValue> | null;
			} | null;
			/** Expected cost in USD when the backfill was created, as a decimal string. */
			estimatedCostUsd?: string | null;
			/** What the backfill cost in USD, as a decimal string. `null` until it finishes. */
			actualCostUsd?: string | null;
			/** ISO 8601 time the backfill stops, 24 hours after it starts. `null` until it starts. */
			deadlineAt?: string | null;
			/** Why the backfill stopped early, for example `backfill_cancelled`, `backfill_deadline`, `backfill_execution_failed`, `billing_not_allowed`, or `credit_limit_reached`. `null` otherwise. */
			errorCode?: string | null;
			/** Human-readable version of `errorCode`. */
			errorMessage?: string | null;
			/** ISO 8601 timestamp of creation. */
			createdAt?: string | null;
			/** ISO 8601 timestamp of when it started running. */
			startedAt?: string | null;
			/** ISO 8601 timestamp of when it finished. */
			completedAt?: string | null;
			/** Identifier for the selected calls. */
			cohortId?: string | null;
			/** Status of the analytics update for the covered days. The shape can change. */
			rollupDays?: Record<string, BlandaiJsonValue> | null;
		} | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'dispositionExtractors.create': {
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** The new extractor. */
			extractor?: {
				/** Unique identifier for the extractor. */
				id?: string | null;
				/** `null` for an organization-wide extractor. Otherwise this agent's id. */
				agentId?: string | null;
				/** The `key` you supplied. */
				key?: string | null;
				/** The extractor's display name. */
				name?: string | null;
				/** Optional description. */
				description?: string | null;
				/** The `editable` draft version, the same id as `data.currentVersion.id`. Pass it as `expectedVersionId` when updating or publishing. */
				currentVersionId?: string | null;
				/** Always `null` on a new extractor; set by the first publish. */
				activeVersionId?: BlandaiJsonValue | null;
				/** Always `1` on a new extractor. Pass it as `expectedDraftRevision` when updating or publishing. */
				draftRevision?: number | null;
				/** ISO 8601 timestamp of creation. */
				createdAt?: string | null;
				/** ISO 8601 timestamp of the last update. */
				updatedAt?: string | null;
			} | null;
			/** Version `1`, in the `editable` state. */
			currentVersion?: {
				/** Unique identifier for the version. */
				id?: string | null;
				/** The extractor this version belongs to. */
				extractorId?: string | null;
				/** `1` for a new extractor. Increments on each publish. */
				versionNumber?: number | null;
				/** `editable` for the live draft, `archived` once published. */
				state?: string | null;
				/** Display name at this version. */
				name?: string | null;
				/** Description at this version. */
				description?: string | null;
				/** The system prompt. Empty string when none was supplied. */
				systemPromptMd?: string | null;
				/** The extraction prompt. */
				promptMd?: string | null;
				/** The schema you supplied. */
				outputSchema?: {
					kind?: string | null;
					description?: string | null;
					options?: Array<{
						key?: string | null;
						label?: string | null;
					}> | null;
				} | null;
				/** The configuration you supplied, with `modelProfileKey` always populated (defaulted to `balanced` when omitted). `temperature`, `maxOutputTokens`, and `thinking` are omitted when you did not send them. */
				inferenceConfig?: {
					modelProfileKey?: string | null;
					thinking?: string | null;
					contextSources?: Array<string> | null;
				} | null;
				/** ISO 8601 timestamp of creation. */
				createdAt?: string | null;
				/** ISO 8601 timestamp of the last update. */
				updatedAt?: string | null;
			} | null;
		} | null;
	};
	'dispositionExtractors.get': {
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** The extractor record. */
			extractor?: {
				/** Unique identifier for the extractor. */
				id?: string | null;
				/** `null` for an organization-wide extractor available to every agent. Otherwise the id of the one agent it is scoped to. */
				agentId?: string | null;
				/** Stable machine key, unique within your organization. */
				key?: string | null;
				/** The extractor's display name. */
				name?: string | null;
				/** Optional description. */
				description?: string | null;
				/** The `editable` draft version, the same id as `data.currentVersion.id`. Pass it as `expectedVersionId` when updating or publishing. */
				currentVersionId?: string | null;
				/** The most recently published version, the same id as `data.activeVersion.id`, or `null` if the extractor has never been published. */
				activeVersionId?: string | null;
				/** Concurrency counter. Starts at `1` and increments on every draft update and publish. Pass it as `expectedDraftRevision` when updating or publishing. */
				draftRevision?: number | null;
				/** ISO 8601 timestamp of creation. */
				createdAt?: string | null;
				/** ISO 8601 timestamp of the last update. */
				updatedAt?: string | null;
			} | null;
			/** The `editable` draft version. */
			currentVersion?: {
				/** Unique identifier for the version. */
				id?: string | null;
				/** The extractor this version belongs to. */
				extractorId?: string | null;
				/** Starts at `1` and increments on each publish. */
				versionNumber?: number | null;
				/** `editable` for the live draft, `archived` for a published version. */
				state?: string | null;
				/** Display name at this version. */
				name?: string | null;
				/** Description at this version. */
				description?: string | null;
				/** The system prompt. Empty string when none was set. */
				systemPromptMd?: string | null;
				/** The extraction prompt. */
				promptMd?: string | null;
				/** The value schema the extractor produces: a `kind` of `boolean`, `string`, `number`, `enum`, `array`, or `object` plus kind-specific fields. See [Create Disposition Extractor](https://docs.bland.ai/api-v2/post/agents-id-dispositions-extractors) for the full shape. */
				outputSchema?: {
					kind?: string | null;
					description?: string | null;
					options?: Array<{
						key?: string | null;
						label?: string | null;
					}> | null;
				} | null;
				/** `modelProfileKey` (a `key` from [Get Model Profile Catalog](https://docs.bland.ai/api-v2/get/agents-id-dispositions-model-profile-catalog)), `contextSources` (the evidence the extractor reads), and, when set, `temperature`, `maxOutputTokens`, and `thinking`. */
				inferenceConfig?: {
					modelProfileKey?: string | null;
					thinking?: string | null;
					contextSources?: Array<string> | null;
				} | null;
				/** ISO 8601 timestamp of creation. */
				createdAt?: string | null;
				/** ISO 8601 timestamp of the last update. */
				updatedAt?: string | null;
			} | null;
			/** The most recently published version, with the same fields as `data.currentVersion` and `state` set to `archived`. `null` if the extractor has never been published. */
			activeVersion?: {
				id?: string | null;
				extractorId?: string | null;
				versionNumber?: number | null;
				state?: string | null;
				name?: string | null;
				description?: string | null;
				systemPromptMd?: string | null;
				promptMd?: string | null;
				outputSchema?: {
					kind?: string | null;
					description?: string | null;
					options?: Array<{
						key?: string | null;
						label?: string | null;
					}> | null;
				} | null;
				inferenceConfig?: {
					modelProfileKey?: string | null;
					thinking?: string | null;
					contextSources?: Array<string> | null;
				} | null;
				createdAt?: string | null;
				updatedAt?: string | null;
			} | null;
		} | null;
	};
	'dispositionExtractors.getVersion': {
		/** The extractor version. */
		data?: {
			/** Unique identifier for the version. */
			id?: string | null;
			/** The extractor this version belongs to. */
			extractorId?: string | null;
			/** Starts at `1` and increments on each publish. */
			versionNumber?: number | null;
			/** `editable` for the live draft, `archived` for a published version. */
			state?: string | null;
			/** Display name at this version. */
			name?: string | null;
			/** Description at this version. */
			description?: string | null;
			/** The system prompt. Empty string when none was set. */
			systemPromptMd?: string | null;
			/** The extraction prompt. */
			promptMd?: string | null;
			/** The value schema the extractor produces: a `kind` of `boolean`, `string`, `number`, `enum`, `array`, or `object` plus kind-specific fields. See [Create Disposition Extractor](https://docs.bland.ai/api-v2/post/agents-id-dispositions-extractors) for the full shape. */
			outputSchema?: {
				kind?: string | null;
				properties?: {
					requested?: {
						kind?: string | null;
						description?: string | null;
					} | null;
					window_start?: {
						kind?: string | null;
						format?: string | null;
					} | null;
					window_end?: {
						kind?: string | null;
						format?: string | null;
					} | null;
				} | null;
				required?: Array<string> | null;
			} | null;
			/** `modelProfileKey` (a `key` from [Get Model Profile Catalog](https://docs.bland.ai/api-v2/get/agents-id-dispositions-model-profile-catalog)), `contextSources` (the evidence the extractor reads), and, when set, `temperature`, `maxOutputTokens`, and `thinking`. */
			inferenceConfig?: {
				modelProfileKey?: string | null;
				temperature?: number | null;
				maxOutputTokens?: number | null;
				thinking?: string | null;
				contextSources?: Array<string> | null;
			} | null;
			/** ISO 8601 timestamp of creation. */
			createdAt?: string | null;
			/** ISO 8601 timestamp of the last update. */
			updatedAt?: string | null;
		} | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'dispositionExtractors.list': {
		/** Array of extractor objects. */
		data?: Array<{
			/** Unique identifier for the extractor. */
			id?: string | null;
			/** `null` for an organization-wide extractor available to every agent. Otherwise the id of the one agent it is scoped to. */
			agentId?: string | null;
			/** Stable machine key, unique within your organization. */
			key?: string | null;
			/** The extractor's display name. */
			name?: string | null;
			/** Optional description. */
			description?: string | null;
			/** The `editable` draft version. Pass it as `expectedVersionId` when updating or publishing. */
			currentVersionId?: string | null;
			/** The most recently published version, or `null` if the extractor has never been published. Only published extractors appear in the extractor catalog. */
			activeVersionId?: string | null;
			/** Concurrency counter. Starts at `1` and increments on every draft update and publish. Pass it as `expectedDraftRevision` when updating or publishing. */
			draftRevision?: number | null;
			/** ISO 8601 timestamp of creation. */
			createdAt?: string | null;
			/** ISO 8601 timestamp of the last update. */
			updatedAt?: string | null;
		}> | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'dispositionExtractors.publish': {
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** The extractor record after publishing. `activeVersionId` now points at `data.publishedVersion.id`, `currentVersionId` at `data.currentVersion.id`, and `draftRevision` has incremented by `1`. */
			extractor?: {
				/** Unique identifier for the extractor. */
				id?: string | null;
				/** `null` for an organization-wide extractor. Otherwise the id of the one agent it is scoped to. */
				agentId?: string | null;
				/** Stable machine key, unique within your organization. */
				key?: string | null;
				/** The extractor's display name. */
				name?: string | null;
				/** Optional description. */
				description?: string | null;
				/** The new `editable` version, the same id as `data.currentVersion.id`. */
				currentVersionId?: string | null;
				/** The version just published, the same id as `data.publishedVersion.id`. */
				activeVersionId?: string | null;
				/** The new revision. Pass it as `expectedDraftRevision` on your next update or publish. */
				draftRevision?: number | null;
				/** ISO 8601 timestamp of creation. */
				createdAt?: string | null;
				/** ISO 8601 timestamp of this publish. */
				updatedAt?: string | null;
			} | null;
			/** The version that was just published, now `archived` and immutable. */
			publishedVersion?: {
				/** Unique identifier for the version. This is the id a disposition value pins. */
				id?: string | null;
				/** The extractor this version belongs to. */
				extractorId?: string | null;
				/** The published version number. */
				versionNumber?: number | null;
				/** Always `archived` here. */
				state?: string | null;
				/** Display name at this version. */
				name?: string | null;
				/** Description at this version. */
				description?: string | null;
				/** The frozen system prompt. Empty string when none is set. */
				systemPromptMd?: string | null;
				/** The frozen extraction prompt. */
				promptMd?: string | null;
				/** The frozen output schema. */
				outputSchema?: {
					kind?: string | null;
					description?: string | null;
					options?: Array<{
						key?: string | null;
						label?: string | null;
					}> | null;
				} | null;
				/** The frozen inference configuration: `modelProfileKey`, `contextSources`, and, when set, `temperature`, `maxOutputTokens`, and `thinking`. */
				inferenceConfig?: {
					modelProfileKey?: string | null;
					thinking?: string | null;
					contextSources?: Array<string> | null;
				} | null;
				/** ISO 8601 timestamp of creation. */
				createdAt?: string | null;
				/** ISO 8601 timestamp of the last draft edit before publishing. */
				updatedAt?: string | null;
			} | null;
			/** The new `editable` draft, a copy of the published version with `versionNumber` incremented by `1`. Same fields as `data.publishedVersion`, with `state` set to `editable`. */
			currentVersion?: {
				id?: string | null;
				extractorId?: string | null;
				versionNumber?: number | null;
				state?: string | null;
				name?: string | null;
				description?: string | null;
				systemPromptMd?: string | null;
				promptMd?: string | null;
				outputSchema?: {
					kind?: string | null;
					description?: string | null;
					options?: Array<{
						key?: string | null;
						label?: string | null;
					}> | null;
				} | null;
				inferenceConfig?: {
					modelProfileKey?: string | null;
					thinking?: string | null;
					contextSources?: Array<string> | null;
				} | null;
				createdAt?: string | null;
				updatedAt?: string | null;
			} | null;
		} | null;
	};
	'dispositionExtractors.updateDraft': {
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** The extractor record after the update, with `draftRevision` incremented by `1`. */
			extractor?: {
				/** Unique identifier for the extractor. */
				id?: string | null;
				/** `null` for an organization-wide extractor. Otherwise the id of the one agent it is scoped to. */
				agentId?: string | null;
				/** Stable machine key, unique within your organization. */
				key?: string | null;
				/** The extractor's display name. */
				name?: string | null;
				/** Optional description. */
				description?: string | null;
				/** Unchanged by this call; the same id as `data.currentVersion.id`. */
				currentVersionId?: string | null;
				/** The most recently published version, or `null` if never published. Unchanged by this call. */
				activeVersionId?: string | null;
				/** The new revision. Pass it as `expectedDraftRevision` on your next update or publish. */
				draftRevision?: number | null;
				/** ISO 8601 timestamp of creation. */
				createdAt?: string | null;
				/** ISO 8601 timestamp of this update. */
				updatedAt?: string | null;
			} | null;
			/** The updated `editable` version. */
			currentVersion?: {
				/** Unique identifier for the version. */
				id?: string | null;
				/** The extractor this version belongs to. */
				extractorId?: string | null;
				/** Unchanged by this call. */
				versionNumber?: number | null;
				/** Always `editable` here. */
				state?: string | null;
				/** Display name after the update. */
				name?: string | null;
				/** Description after the update. */
				description?: string | null;
				/** System prompt after the update. Empty string when none is set. */
				systemPromptMd?: string | null;
				/** Extraction prompt after the update. */
				promptMd?: string | null;
				/** Output schema after the update. */
				outputSchema?: {
					kind?: string | null;
					properties?: {
						requested?: {
							kind?: string | null;
							description?: string | null;
						} | null;
						window_start?: {
							kind?: string | null;
							format?: string | null;
						} | null;
						window_end?: {
							kind?: string | null;
							format?: string | null;
						} | null;
					} | null;
					required?: Array<string> | null;
				} | null;
				/** Inference configuration after the update: `modelProfileKey`, `contextSources`, and, when set, `temperature`, `maxOutputTokens`, and `thinking`. */
				inferenceConfig?: {
					modelProfileKey?: string | null;
					temperature?: number | null;
					thinking?: string | null;
					contextSources?: Array<string> | null;
				} | null;
				/** ISO 8601 timestamp of creation. */
				createdAt?: string | null;
				/** ISO 8601 timestamp of this update. */
				updatedAt?: string | null;
			} | null;
		} | null;
	};
	'dispositionRuns.align': {
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<{
			error?: string | null;
			message?: string | null;
		}> | null;
		data?: {
			/** One entry per corrected value that produced a usable proposal. A value whose corrections suggest no change appears with an empty `changes` array. */
			proposals?: Array<{
				/** The definition value. */
				valueId?: string | null;
				/** The value's `key`. */
				key?: string | null;
				/** `structured_extraction`, `variable_extraction`, or `judge`. `custom_code` values are never proposed against. */
				kind?: string | null;
				/** Up to 12 field-level edits, each `{ "field", "before", "after", "rationale" }`. `field` is `promptMd` or `systemPromptMd` (structured extraction and judge), `description` (variable extraction, the value schema's description), or `levels.` followed by an existing judge level key and `.promptMd`… */
				changes?: Array<{
					field?: string | null;
					before?: string | null;
					after?: string | null;
					rationale?: string | null;
				}> | null;
			}> | null;
			/** Corrected values that received no proposal, each `{ "valueId", "reason" }`. `reason` is `custom_code` (code values have no editable text), `no_editable_fields` (an unfrozen extraction source or a judge whose pinned version is gone), `proposal_invalid` (no usable proposal after two attempts), or… */
			skipped?: Array<{
				valueId?: string | null;
				reason?: string | null;
			}> | null;
			/** How many corrections were dropped, oldest first, to fit the request within its size budget. `0` when every correction was considered. */
			truncatedCorrections?: number | null;
		} | null;
	};
	'dispositionRuns.correctValue': {
		/** The new correction revision. */
		data?: {
			/** Unique identifier for this revision. */
			id?: string | null;
			/** The test run. */
			testRunId?: string | null;
			/** Identifier of this call's execution within the run. Matches the `run_id` column of the CSV export. */
			testRunCaseId?: string | null;
			/** The call. */
			callId?: string | null;
			/** The definition value. */
			valueId?: string | null;
			/** `1` for the first correction of this call and value, incrementing with each further correction. */
			revision?: number | null;
			/** The engine's result as it stood when you corrected it: `valueId`, `state`, and, when present, `value`, `error`, `rationale`, `evidence`, and `executedVia`, in the same shape as `results[]` on Get Test Run Rows. */
			originalResult?: {
				valueId?: string | null;
				state?: string | null;
				value?: boolean | null;
				rationale?: string | null;
				executedVia?: {
					lane?: string | null;
					priceMultiplier?: number | null;
				} | null;
			} | null;
			/** `{ "valueId", "state" }` plus `value` when `state` is `produced`. */
			correctedResult?: {
				valueId?: string | null;
				state?: string | null;
				value?: boolean | null;
			} | null;
			/** The trimmed explanation you supplied. */
			explanation?: string | null;
			/** ID of the user who saved the correction. With an API key, this is the user the key belongs to. `null` when no user was recorded. */
			createdBy?: string | null;
			/** ISO 8601 timestamp of the correction. */
			createdAt?: string | null;
		} | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'dispositionRuns.create': {
		/** The new test run. Same shape as the entries of [List Disposition Test Runs](https://docs.bland.ai/api-v2/get/agents-id-dispositions-disposition-id-runs); the fields that matter on creation are listed here. */
		data?: {
			/** Unique identifier for the test run. Pass it as `{run_id}` to the run endpoints. */
			id?: string | null;
			/** The disposition this run belongs to. */
			dispositionId?: string | null;
			/** `draft` or `published`. */
			target?: string | null;
			/** `draft`, `published`, or `frozen_run` for a replay. */
			configurationSource?: string | null;
			/** `realtime` or `queued`, as requested or defaulted. */
			executionSla?: string | null;
			/** The `replayRunId` you passed, or `null`. */
			replaySourceRunId?: string | null;
			/** The frozen definition snapshot this run executes. For a `draft` target, `structured_extraction` sources are frozen the same way publish freezes them. */
			definition?: {
				name?: string | null;
				description?: string | null;
				timing?: string | null;
				values?: Array<{
					id?: string | null;
					key?: string | null;
					label?: string | null;
					schema?: {
						kind?: string | null;
					} | null;
					source?: {
						kind?: string | null;
						variableKey?: string | null;
						execution?: {
							reasoningEffort?: string | null;
						} | null;
					} | null;
				}> | null;
				transformation?: {
					version?: number | null;
					root?: {
						kind?: string | null;
						valueId?: string | null;
					} | null;
				} | null;
				postCallWebhook?: {
					mode?: string | null;
				} | null;
			} | null;
			/** `{ "environment": "production", "requestedSize" }`. */
			population?: {
				environment?: string | null;
				requestedSize?: number | null;
			} | null;
			/** Always `queued` on creation. Later `running`, then `complete`, `partial`, `failed`, or `cancelled`. */
			status?: string | null;
			/** The sample size requested, or the number of call ids supplied. */
			requestedSize?: number | null;
			/** Always `0` on creation. */
			resolvedSize?: number | null;
			/** Always `0` on creation. */
			completedSize?: number | null;
			/** Always `0` on creation. */
			failedSize?: number | null;
			/** Always `null`. */
			evalRunId?: BlandaiJsonValue | null;
			/** `recent` or `calls`. */
			mode?: string | null;
			/** Always `null`. */
			inputSetHash?: BlandaiJsonValue | null;
			/** SHA-256 hex digest of the definition snapshot. */
			definitionHash?: string | null;
			/** The draft revision executed, or `null` for a published target. */
			draftRevision?: number | null;
			/** The published version executed, or `null` for a draft target. */
			dispositionVersionId?: string | null;
			/** All zeros on creation: `caseCount`, `failedCaseCount`, `producedValueCount`, `totalValueCount`. `correctionCount` is omitted here and appears on later reads. */
			summary?: {
				caseCount?: number | null;
				failedCaseCount?: number | null;
				producedValueCount?: number | null;
				totalValueCount?: number | null;
			} | null;
			/** Always `null` on creation. */
			error?: BlandaiJsonValue | null;
			/** ISO 8601 timestamp of creation. */
			createdAt?: string | null;
			/** Always `null` on creation. */
			startedAt?: BlandaiJsonValue | null;
			/** Always `null` on creation. */
			completedAt?: BlandaiJsonValue | null;
		} | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<{
			error?: string | null;
			message?: string | null;
		}> | null;
	};
	'dispositionRuns.exportCsv': FileOutput;
	'dispositionRuns.get': {
		/** The test run. */
		data?: {
			/** Unique identifier for the test run. */
			id?: string | null;
			/** The disposition this run belongs to. */
			dispositionId?: string | null;
			/** `draft` or `published`: which definition the run was started from. A replay keeps its source run's target. */
			target?: string | null;
			/** `draft`, `published`, or `frozen_run` (a replay of an earlier run's frozen snapshot). */
			configurationSource?: string | null;
			/** `realtime` or `queued`. */
			executionSla?: string | null;
			/** The run this one replays, or `null`. */
			replaySourceRunId?: string | null;
			/** The immutable definition snapshot this run executes. Same shape as the `definition` body parameter of [Create Disposition](https://docs.bland.ai/api-v2/post/agents-id-dispositions). */
			definition?: {
				name?: string | null;
				description?: string | null;
				timing?: string | null;
				values?: Array<{
					id?: string | null;
					key?: string | null;
					label?: string | null;
					schema?: {
						kind?: string | null;
					} | null;
					source?: {
						kind?: string | null;
						variableKey?: string | null;
						execution?: {
							reasoningEffort?: string | null;
						} | null;
					} | null;
				}> | null;
				transformation?: {
					version?: number | null;
					root?: {
						kind?: string | null;
						fields?: {
							booked?: {
								kind?: string | null;
								valueId?: string | null;
							} | null;
						} | null;
					} | null;
				} | null;
				postCallWebhook?: {
					mode?: string | null;
				} | null;
			} | null;
			/** `{ "environment": "production", "requestedSize" }`. */
			population?: {
				environment?: string | null;
				requestedSize?: number | null;
			} | null;
			/** `queued`, `running`, `complete`, `partial` (finished with some failed calls), `failed`, or `cancelled`. Corrections and alignment require `complete`, `partial`, or `failed`. */
			status?: string | null;
			/** Calls requested. */
			requestedSize?: number | null;
			/** Calls admitted once the cohort resolved. `0` until execution starts. */
			resolvedSize?: number | null;
			/** Calls that finished successfully. Counted live while `running`. */
			completedSize?: number | null;
			/** Calls that failed or were cancelled. Counted live while `running`. */
			failedSize?: number | null;
			/** Always `null`. Retained for compatibility. */
			evalRunId?: BlandaiJsonValue | null;
			/** `recent` (sampled) or `calls` (explicit call ids). */
			mode?: string | null;
			/** Always `null`. Retained for compatibility. */
			inputSetHash?: BlandaiJsonValue | null;
			/** SHA-256 hex digest of the definition snapshot. */
			definitionHash?: string | null;
			/** The draft revision the run was started from, or `null` for a published target. */
			draftRevision?: number | null;
			/** The published version the run was started from, or `null` for a draft target. */
			dispositionVersionId?: string | null;
			/** Counts computed from the per-call rows: `caseCount`, `failedCaseCount`, `producedValueCount`, `totalValueCount`, and `correctionCount` (correction revisions saved against the run). */
			summary?: {
				caseCount?: number | null;
				failedCaseCount?: number | null;
				producedValueCount?: number | null;
				totalValueCount?: number | null;
				correctionCount?: number | null;
			} | null;
			/** `{ "code", "message" }` when the run as a whole failed, otherwise `null`. Codes include `test_run_cancelled`, `test_run_stale`, `in_flight_cap_exceeded`, `empty_cohort`, `billing_not_allowed`, `test_run_execution_failed`, and `disposition_failed`. */
			error?: Record<string, BlandaiJsonValue> | null;
			/** ISO 8601 timestamp of creation. */
			createdAt?: string | null;
			/** When execution began, or `null` while queued. */
			startedAt?: string | null;
			/** When the run reached a final status, or `null`. */
			completedAt?: string | null;
		} | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'dispositionRuns.list': {
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** Test run objects ordered by `createdAt` descending. */
			runs?: Array<{
				/** Unique identifier for the test run. */
				id?: string | null;
				/** The disposition this run belongs to. */
				dispositionId?: string | null;
				/** `draft` or `published`: which definition the run was started from. A replay keeps its source run's target. */
				target?: string | null;
				/** `draft`, `published`, or `frozen_run` (a replay of an earlier run's frozen snapshot). */
				configurationSource?: string | null;
				/** `realtime` or `queued`. */
				executionSla?: string | null;
				/** The run this one replays, or `null`. */
				replaySourceRunId?: string | null;
				/** The immutable definition snapshot this run executes. Same shape as the `definition` body parameter of [Create Disposition](https://docs.bland.ai/api-v2/post/agents-id-dispositions). */
				definition?: {
					name?: string | null;
					description?: string | null;
					timing?: string | null;
					values?: Array<{
						id?: string | null;
						key?: string | null;
						label?: string | null;
						schema?: {
							kind?: string | null;
						} | null;
						source?: {
							kind?: string | null;
							variableKey?: string | null;
							execution?: {
								reasoningEffort?: string | null;
							} | null;
						} | null;
					}> | null;
					transformation?: {
						version?: number | null;
						root?: {
							kind?: string | null;
							valueId?: string | null;
						} | null;
					} | null;
					postCallWebhook?: {
						mode?: string | null;
					} | null;
				} | null;
				/** `{ "environment": "production", "requestedSize" }`. `requestedSize` is the sample size asked for, or the number of explicit call ids. */
				population?: {
					environment?: string | null;
					requestedSize?: number | null;
				} | null;
				/** `queued`, `running`, `complete`, `partial` (finished with some failed calls), `failed`, or `cancelled`. */
				status?: string | null;
				/** Calls requested. */
				requestedSize?: number | null;
				/** Calls admitted once the cohort resolved. `0` until execution starts. */
				resolvedSize?: number | null;
				/** Calls that finished successfully. Counted live from the per-call rows while `running`; the final tally afterwards. */
				completedSize?: number | null;
				/** Calls that failed or were cancelled. Counted live while `running`. */
				failedSize?: number | null;
				/** Always `null`. Retained for compatibility. */
				evalRunId?: BlandaiJsonValue | null;
				/** `recent` (sampled) or `calls` (explicit call ids). */
				mode?: string | null;
				/** Always `null`. Retained for compatibility. */
				inputSetHash?: BlandaiJsonValue | null;
				/** SHA-256 hex digest of the definition snapshot. Runs with equal hashes executed identical definitions. */
				definitionHash?: string | null;
				/** The draft revision the run was started from, or `null` for a published target. */
				draftRevision?: number | null;
				/** The published version the run was started from, or `null` for a draft target. */
				dispositionVersionId?: string | null;
				/** Counts computed from the per-call rows: `caseCount` (calls with a row), `failedCaseCount`, `producedValueCount` (value results in state `produced`), `totalValueCount` (all value results), and `correctionCount` (correction revisions saved against the run). */
				summary?: {
					caseCount?: number | null;
					failedCaseCount?: number | null;
					producedValueCount?: number | null;
					totalValueCount?: number | null;
					correctionCount?: number | null;
				} | null;
				/** `{ "code", "message" }` when the run as a whole failed, otherwise `null`. Codes include `test_run_cancelled`, `test_run_stale`, `in_flight_cap_exceeded`, `empty_cohort`, `billing_not_allowed`, `test_run_execution_failed`, and `disposition_failed`. */
				error?: Record<string, BlandaiJsonValue> | null;
				/** ISO 8601 timestamp of creation. */
				createdAt?: string | null;
				/** When execution began, or `null` while queued. */
				startedAt?: string | null;
				/** When the run reached a final status, or `null`. */
				completedAt?: string | null;
			}> | null;
		} | null;
	};
	'dispositionRuns.listCorrections': {
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** Correction revisions ordered by `revision` descending, at most 50. Empty if the cell was never corrected. */
			annotations?: Array<{
				/** Unique identifier for this revision. */
				id?: string | null;
				/** The test run. */
				testRunId?: string | null;
				/** Identifier of this call's execution within the run. Matches the `run_id` column of the CSV export. */
				testRunCaseId?: string | null;
				/** The call. */
				callId?: string | null;
				/** The definition value. */
				valueId?: string | null;
				/** `1` for the first correction, incrementing with each later one. */
				revision?: number | null;
				/** The engine's result as it stood when the correction was saved: `valueId`, `state`, and, when present, `value`, `error`, `rationale`, `evidence`, and `executedVia`. */
				originalResult?: {
					valueId?: string | null;
					state?: string | null;
					value?: boolean | null;
					rationale?: string | null;
				} | null;
				/** `{ "valueId", "state" }` plus `value` when `state` is `produced`. */
				correctedResult?: {
					valueId?: string | null;
					state?: string | null;
					value?: boolean | null;
				} | null;
				/** The explanation supplied with the correction. */
				explanation?: string | null;
				/** ID of the user who saved the correction. With an API key, this is the user the key belongs to. `null` when no user was recorded. */
				createdBy?: string | null;
				/** ISO 8601 timestamp of the correction. */
				createdAt?: string | null;
			}> | null;
			/** `true` when more than 50 revisions exist and older ones were cut from the list. */
			truncated?: boolean | null;
		} | null;
	};
	'dispositionRuns.listRows': {
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** One row per call in this page, in the order the calls were admitted to the run. */
			rows?: Array<{
				/** The call this row executed against. */
				callId?: string | null;
				/** The call's recorded length in seconds, or `null` if unknown. */
				durationSeconds?: number | null;
				/** `queued`, `running`, `complete`, or `failed`. A cancelled execution reports `failed`. */
				status?: string | null;
				/** One result per value the engine has produced for this call. Empty until the row runs. */
				results?: Array<{
					valueId?: string | null;
					state?: string | null;
					value?: boolean | null;
					rationale?: string | null;
					evidence?: Array<{
						source?: string | null;
						speaker?: string | null;
						start_ms?: number | null;
						end_ms?: number | null;
						text?: string | null;
					}> | null;
					executedVia?: {
						lane?: string | null;
						priceMultiplier?: number | null;
					} | null;
				}> | null;
				/** The transformed payload the disposition would deliver for this call. Omitted until the row completes. */
				payload?: {
					booked?: boolean | null;
				} | null;
				/** The latest correction for each value on this call. Same shape as the response of Correct Test Run Value: `id`, `testRunId`, `testRunCaseId`, `callId`, `valueId`, `revision`, `originalResult`, `correctedResult`, `explanation`, `createdBy`, `createdAt`. Empty when nothing has been corrected. */
				annotations?: Array<{
					id?: string | null;
					testRunId?: string | null;
					testRunCaseId?: string | null;
					callId?: string | null;
					valueId?: string | null;
					revision?: number | null;
					originalResult?: {
						valueId?: string | null;
						state?: string | null;
						value?: boolean | null;
						rationale?: string | null;
						executedVia?: {
							lane?: string | null;
							priceMultiplier?: number | null;
						} | null;
					} | null;
					correctedResult?: {
						valueId?: string | null;
						state?: string | null;
						value?: boolean | null;
					} | null;
					explanation?: string | null;
					createdBy?: string | null;
					createdAt?: string | null;
				}> | null;
			}> | null;
			/** Total number of rows in the run, regardless of paging. */
			total?: number | null;
			/** The offset applied. */
			offset?: number | null;
			/** The limit applied, after clamping. */
			limit?: number | null;
		} | null;
		results?: Array<{
			/** The definition value this result belongs to. */
			valueId?: string | null;
			/** `produced`, `no_value` (the value could not be determined from the call), or `error`. */
			state?: string | null;
			/** Present when `state` is `produced`. Shaped by the value's `schema`. */
			value?: BlandaiJsonValue | null;
			/** Present when `state` is `error`: `{ "code", "message" }`. `message` is always `This value could not be produced.` and `code` is one of `billing_not_allowed`, `custom_code_execution_failed`, `custom_code_output_too_large`, `custom_code_pin_mismatch`, `custom_code_pin_unavailable`,… */
			error?: Record<string, BlandaiJsonValue> | null;
			/** Explanation recorded for model-backed values, up to 2000 characters. Omitted when none was recorded. */
			rationale?: string | null;
			/** Up to 8 quotes supporting the result, each `{ "source", "speaker", "start_ms", "end_ms", "text" }`. `source` is `transcript` or `audio`; `speaker` is `agent`, `representative`, `customer`, `unknown`, or `null`; `start_ms` and `end_ms` are non-negative integers or `null`; `text` is at most 1000… */
			evidence?: Array<BlandaiJsonValue> | null;
			/** `custom_logic` values only: why the call got its result. `{ "position", "match", "conditions" }`. `position` is the 1-based position of the rule that matched, or `null` when no rule matched and the result is Unclassified. `match` is `all` or `any`, omitted when the rule didn't set it.… */
			logicMatch?: Record<string, BlandaiJsonValue> | null;
			/** How the value was executed: `{ "lane", "priceMultiplier", "durationMs" }`. `lane` is `sync`, `batch`, `deterministic`, or `custom_code`; the other two are optional numbers. Omitted when not recorded. */
			executedVia?: Record<string, BlandaiJsonValue> | null;
		}> | null;
	};
	'dispositions.create': {
		/** The new disposition summary. */
		data?: {
			/** Unique identifier for the disposition. */
			id?: string | null;
			/** The agent this disposition belongs to. */
			agentId?: string | null;
			/** The slug you supplied. */
			key?: string | null;
			/** Always `disabled` on a new disposition. */
			state?: string | null;
			/** Always `null` on a new disposition. */
			publishedVersionId?: BlandaiJsonValue | null;
			/** Always `null` on a new disposition. */
			publishedVersionNumber?: BlandaiJsonValue | null;
			/** Always `1` on a new disposition. Pass it as `expectedDraftRevision` on the first draft update. */
			draftRevision?: number | null;
			/** Number of values in the definition you supplied. */
			draftValueCount?: number | null;
			/** Always `true` on a new disposition. */
			hasUnpublishedChanges?: boolean | null;
			/** The definition's name. */
			name?: string | null;
			/** The definition's description. */
			description?: string | null;
			/** ISO 8601 timestamp of creation. */
			createdAt?: string | null;
			/** ISO 8601 timestamp of creation. */
			updatedAt?: string | null;
		} | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'dispositions.delete': {
		/** `null` on success, or a list of error objects if the request failed. Returns `409 CONFLICT` when the disposition changed while the delete was in flight; read it again and retry. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** The disposition that was deleted. Matches `{disposition_id}`. */
			id?: string | null;
		} | null;
	};
	'dispositions.disable': {
		/** The updated disposition summary. */
		data?: {
			/** Unique identifier for the disposition. */
			id?: string | null;
			/** The agent this disposition belongs to. */
			agentId?: string | null;
			/** Stable slug, unique per agent. */
			key?: string | null;
			/** Always `disabled` after this call. */
			state?: string | null;
			/** Unchanged: the most recently published version, or `null` if never published. */
			publishedVersionId?: string | null;
			/** Unchanged. */
			publishedVersionNumber?: number | null;
			/** Unchanged. Disabling is not a draft write. */
			draftRevision?: number | null;
			/** Number of values in the current draft definition. */
			draftValueCount?: number | null;
			/** `true` when the draft differs from the published version. */
			hasUnpublishedChanges?: boolean | null;
			/** The draft definition's name. */
			name?: string | null;
			/** The draft definition's description. */
			description?: string | null;
			/** ISO 8601 timestamp of creation. */
			createdAt?: string | null;
			/** ISO 8601 timestamp of this update. */
			updatedAt?: string | null;
		} | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'dispositions.estimate': {
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** Deterministic estimate id, UUID-shaped. Identical for identical inputs. Pass it as `estimateId` when publishing. */
			id?: string | null;
			/** The disposition that was priced. */
			dispositionId?: string | null;
			/** The draft revision that was priced. Pass the same value as `expectedDraftRevision` when publishing. */
			draftRevision?: number | null;
			/** One entry per value in the draft, in definition order. */
			perValue?: Array<{
				/** The value's id. */
				valueId?: string | null;
				/** Human-readable label of how the value is produced and billed, for example `Judge · Automatic Intelligence`, `Structured extraction · Medium Intelligence`, `Variable extraction · High Intelligence`, or `Custom code · metered invocation`. When two values share one judge invocation, the second… */
				executionPath?: string | null;
				/** `{ "min", "expected", "max" }` in USD per call for this value alone. */
				usdPerCall?: {
					min?: string | null;
					expected?: string | null;
					max?: string | null;
				} | null;
			}> | null;
			/** `{ "min", "expected", "max" }` in USD per call, the sum across `perValue`. */
			totalUsdPerCall?: {
				min?: string | null;
				expected?: string | null;
				max?: string | null;
			} | null;
			/** The fixed inputs behind the forecast. */
			assumptions?: {
				/** Assumed call length in seconds, currently `254`. Drives audio input volume and the corrected transcript charge. */
				averageDurationSeconds?: number | null;
				/** The draft's `timing`: `immediate` or `within_24h`. */
				timing?: string | null;
				/** Always `usage_scenarios`: `min`, `expected`, and `max` are 0.6x, 1x, and 1.6x of the assumed token volumes. */
				modelCostRange?: string | null;
				/** How `custom_code` values are billed. `billingPolicy` is `monthly_free_tier` (metered at list price after a free monthly allowance) or `enterprise_included` (included, quoted at zero). `monthlyFreeInvocations` is the allowance, currently `1000`. `listPriceUsdPerInvocation` is the list price as a… */
				customCode?: {
					billingPolicy?: string | null;
					monthlyFreeInvocations?: number | null;
					listPriceUsdPerInvocation?: string | null;
					freeTierScope?: string | null;
				} | null;
			} | null;
			/** Version tag of the pricing assumptions, currently `v3-intelligence-routing`. Changes when the forecast model changes. */
			quoteConfigVersion?: string | null;
			/** Only present when you send `backfill`. */
			backfill?: {
				/** The version priced. */
				versionId?: string | null;
				/** The selected call IDs. Only present when you sent `callIds`. */
				callIds?: Array<BlandaiJsonValue> | null;
				/** `{ "start", "end" }` as ISO 8601 timestamps. */
				window?: {
					start?: string | null;
					end?: string | null;
				} | null;
				/** Fraction of eligible calls selected. */
				sampling?: number | null;
				/** Calls the backfill would select, before any are skipped. */
				eligibleCalls?: number | null;
				/** `{ "min", "expected", "max" }` in USD for the whole backfill, as decimal strings. */
				estimatedCostUsd?: {
					min?: string | null;
					expected?: string | null;
					max?: string | null;
				} | null;
				/** Your credit balance in USD, minus `committedByRunningJobsUsd`. `null` if your organization does not pay from a credit balance. */
				availableBalanceUsd?: number | null;
				/** Estimated cost in USD of your other queued and running backfills. `null` if your organization does not pay from a credit balance. */
				committedByRunningJobsUsd?: number | null;
			} | null;
			estimate?: {
				id?: string | null;
				dispositionId?: string | null;
				draftRevision?: number | null;
				perValue?: Array<{
					valueId?: string | null;
					executionPath?: string | null;
					usdPerCall?: {
						min?: string | null;
						expected?: string | null;
						max?: string | null;
					} | null;
				}> | null;
				totalUsdPerCall?: {
					min?: string | null;
					expected?: string | null;
					max?: string | null;
				} | null;
				assumptions?: {
					averageDurationSeconds?: number | null;
					timing?: string | null;
					modelCostRange?: string | null;
					customCode?: {
						billingPolicy?: string | null;
						monthlyFreeInvocations?: number | null;
						listPriceUsdPerInvocation?: string | null;
						freeTierScope?: string | null;
					} | null;
				} | null;
				quoteConfigVersion?: string | null;
			} | null;
		} | null;
	};
	'dispositions.get': {
		/** The disposition summary. */
		data?: {
			/** Unique identifier for the disposition. */
			id?: string | null;
			/** The agent this disposition belongs to. */
			agentId?: string | null;
			/** Stable slug, unique per agent. Set at creation and never changes. */
			key?: string | null;
			/** `disabled` or `enabled`. Only `enabled` dispositions run on new calls. */
			state?: string | null;
			/** The most recently published version, or `null` if never published. Disabling does not clear it. */
			publishedVersionId?: string | null;
			/** Sequential number of that version, starting at `1`, or `null` if never published. */
			publishedVersionNumber?: number | null;
			/** Optimistic-concurrency counter for the draft. Starts at `1` and increments on every draft update and publish. Pass it back as `expectedDraftRevision` when writing. */
			draftRevision?: number | null;
			/** Number of values in the current draft definition. */
			draftValueCount?: number | null;
			/** `true` when the draft differs from the published version, or when nothing has been published yet. */
			hasUnpublishedChanges?: boolean | null;
			/** The draft definition's name. */
			name?: string | null;
			/** The draft definition's description. May be an empty string. */
			description?: string | null;
			/** ISO 8601 timestamp of creation. */
			createdAt?: string | null;
			/** ISO 8601 timestamp of the last update. */
			updatedAt?: string | null;
		} | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'dispositions.getDraft': {
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** The disposition this draft belongs to. */
			dispositionId?: string | null;
			/** The draft's current revision. Every draft update and publish increments it. */
			revision?: number | null;
			/** The most recently published version, which is the base this draft is edited against. `null` if the disposition has never been published. */
			baseVersionId?: string | null;
			/** The draft definition. Same shape as the `definition` body parameter of [Create Disposition](https://docs.bland.ai/api-v2/post/agents-id-dispositions). */
			definition?: {
				/** Display name, 1 to 120 characters. */
				name?: string | null;
				/** Free-text description, up to 2000 characters. May be empty. */
				description?: string | null;
				/** `immediate` or `within_24h`. */
				timing?: string | null;
				/** Up to 50 value objects, each with `id`, `key`, `label`, `schema`, and `source`. A `structured_extraction` source that has been through publish also carries a server-written `frozen` copy of the extractor's prompt, output schema, and inference configuration; its `inferenceConfig.modelProfileKey`,… */
				values?: Array<{
					id?: string | null;
					key?: string | null;
					label?: string | null;
					schema?: {
						kind?: string | null;
						description?: string | null;
					} | null;
					source?: {
						kind?: string | null;
						judgeId?: string | null;
						judgeVersionId?: string | null;
						execution?: {
							reasoningEffort?: string | null;
							inputSourceIds?: Array<string> | null;
						} | null;
						variableKey?: string | null;
					} | null;
				}> | null;
				/** `{ "version": 1, "root": node }`, where the root node assembles the delivered payload from value ids and literals. */
				transformation?: {
					version?: number | null;
					root?: {
						kind?: string | null;
						fields?: {
							booked?: {
								kind?: string | null;
								valueId?: string | null;
							} | null;
							callback_time?: {
								kind?: string | null;
								valueId?: string | null;
							} | null;
						} | null;
					} | null;
				} | null;
				/** `{ "mode": "hold" }` or `{ "mode": "emit_followup" }`. */
				postCallWebhook?: {
					mode?: string | null;
				} | null;
			} | null;
		} | null;
	};
	'dispositions.getExtractorCatalog': {
		/** Array of extractor catalog entries. Empty when no extractor has been published. */
		data?: Array<{
			/** Unique identifier for the extractor. Use it as `extractorId` in a disposition value's `structured_extraction` source. */
			extractorId?: string | null;
			/** The published version to pin as `extractorVersionId`. Read its full body with [Get Disposition Extractor Version](https://docs.bland.ai/api-v2/get/agents-id-dispositions-extractors-extractor-id-versions-version-id). */
			extractorVersionId?: string | null;
			/** Stable machine key, unique within your organization. */
			key?: string | null;
			/** Display name of the published version. */
			name?: string | null;
			/** Description of the published version. */
			description?: string | null;
			/** The value schema the published version produces: a `kind` of `boolean`, `string`, `number`, `enum`, `array`, or `object` plus kind-specific fields. A disposition value pinning this extractor uses this as its schema. */
			outputSchema?: {
				kind?: string | null;
				description?: string | null;
				options?: Array<{
					key?: string | null;
					label?: string | null;
				}> | null;
				properties?: {
					requested?: {
						kind?: string | null;
						description?: string | null;
					} | null;
					window_start?: {
						kind?: string | null;
						format?: string | null;
					} | null;
					window_end?: {
						kind?: string | null;
						format?: string | null;
					} | null;
				} | null;
				required?: Array<string> | null;
			} | null;
			/** The evidence the published version reads, from `transcript`, `audio_recording`, `call_metadata`, `pathway_logs`, `tool_logs`, `variables`, `agent_config`, `call_config`. */
			inputSourceIds?: Array<string> | null;
			/** `true` when the extractor is scoped to this agent, `false` when it is organization-wide. */
			scopedToAgent?: boolean | null;
		}> | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'dispositions.getJudgeCatalog': {
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** Array of judge catalog entries. Empty when no judge has a published version. */
			judges?: Array<{
				/** Unique identifier for the judge. */
				judgeId?: string | null;
				/** The published version a disposition pins. Use it together with `judgeId` in a disposition value's `judge` source. */
				judgeVersionId?: string | null;
				/** Stable machine key, unique within your organization. */
				key?: string | null;
				/** The judge's display name. */
				name?: string | null;
				/** Optional description. */
				description?: string | null;
				/** `text` when the judge reads the transcript, `audio` when it listens to the call recording. Audio judges require a recording to run. */
				modality?: string | null;
				/** The rubric's outcome levels, in rubric order. The judge selects one of them per call, or none when the evidence is insufficient. */
				levelKeys?: Array<string> | null;
				/** The subset of `levelKeys` the judge treats as a target (passing) outcome. Empty for a rubric with no target. */
				targetLevelKeys?: Array<string> | null;
				/** `true` when the judge is scoped to this agent, `false` when it is organization-wide. */
				scopedToAgent?: boolean | null;
			}> | null;
		} | null;
	};
	'dispositions.getJudgeVersion': {
		/** The judge version. */
		data?: {
			/** Unique identifier for the version. */
			id?: string | null;
			/** The judge this version belongs to. */
			judgeId?: string | null;
			/** Sequential version number within the judge. */
			versionNumber?: number | null;
			/** Display name at this version. */
			name?: string | null;
			/** Description at this version. */
			description?: string | null;
			/** `text` when the judge reads the transcript, `audio` when it listens to the call recording. */
			modality?: string | null;
			/** The rubric's system prompt in Markdown. May be empty. */
			systemPromptMd?: string | null;
			/** The rubric's task prompt in Markdown. May be empty on an unpublished draft. */
			promptMd?: string | null;
			/** The outcome levels the judge chooses from, in rubric order. Each has `key` (the level's stable key), `label` (display name), `promptMd` (the criteria for selecting this level), and `target` (`true` when this level counts as a passing outcome). */
			levels?: Array<{
				key?: string | null;
				label?: string | null;
				promptMd?: string | null;
				target?: boolean | null;
			}> | null;
		} | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'dispositions.getModelProfileCatalog': {
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** Array of model profile entries. */
			profiles?: Array<{
				/** The value to pass as `modelProfileKey`. `balanced` is the default when an extractor omits the key. */
				key?: string | null;
				/** Human-readable name for the profile. */
				label?: string | null;
				/** One sentence on when to choose this profile. */
				description?: string | null;
				/** `true` when an extractor using this profile may include `audio_recording` in `contextSources`. Profiles with `false` reject that source with a `400`. */
				supportsAudio?: boolean | null;
				/** Reserved. Currently always `false`. */
				supportsBatch?: boolean | null;
			}> | null;
		} | null;
	};
	'dispositions.getVariableCatalog': {
		/** Array of variable catalog entries. */
		data?: Array<{
			/** The variable name as defined on the agent. Use it as `variableKey` in a disposition value's `variable_extraction` source. */
			key?: string | null;
			/** The extraction prompt configured on the agent, trimmed. Empty string when the variable has no prompt. */
			prompt?: string | null;
			/** `true` when the variable is configured for exact character-by-character spelling. */
			accurateSpelling?: boolean | null;
			/** The schema a disposition value should use for this variable. `kind` mirrors the variable's type (`string`, `number`, or `boolean`). `description` is the prompt, with the sentence `Preserve exact character-by-character spelling.` appended when `accurateSpelling` is `true`; it is omitted when both… */
			outputSchema?: {
				kind?: string | null;
				description?: string | null;
			} | null;
		}> | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'dispositions.getVersion': {
		/** The version. */
		data?: {
			/** Unique identifier for the version. */
			id?: string | null;
			/** The disposition this version belongs to. */
			dispositionId?: string | null;
			/** Sequential number starting at `1`, unique per disposition. */
			versionNumber?: number | null;
			/** The frozen definition, same shape as the `definition` body parameter of [Create Disposition](https://docs.bland.ai/api-v2/post/agents-id-dispositions). `structured_extraction` sources carry the server-written `frozen` copy of the extractor prompt, output schema, and inference configuration that… */
			definition?: {
				name?: string | null;
				description?: string | null;
				timing?: string | null;
				values?: Array<{
					id?: string | null;
					key?: string | null;
					label?: string | null;
					schema?: {
						kind?: string | null;
						description?: string | null;
					} | null;
					source?: {
						kind?: string | null;
						variableKey?: string | null;
						execution?: {
							reasoningEffort?: string | null;
						} | null;
					} | null;
				}> | null;
				transformation?: {
					version?: number | null;
					root?: {
						kind?: string | null;
						fields?: {
							callback_time?: {
								kind?: string | null;
								valueId?: string | null;
							} | null;
						} | null;
					} | null;
				} | null;
				postCallWebhook?: {
					mode?: string | null;
				} | null;
			} | null;
			/** ISO 8601 timestamp of publication. */
			publishedAt?: string | null;
		} | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'dispositions.list': {
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** Disposition summaries ordered by `createdAt` ascending. */
			dispositions?: Array<{
				/** Unique identifier for the disposition. */
				id?: string | null;
				/** The agent this disposition belongs to. */
				agentId?: string | null;
				/** Stable slug, unique per agent. Set at creation and never changes. */
				key?: string | null;
				/** `disabled` or `enabled`. A new disposition starts `disabled`. [Publish Disposition](https://docs.bland.ai/api-v2/post/agents-id-dispositions-disposition-id-publish) sets `enabled`; [Disable Disposition](https://docs.bland.ai/api-v2/post/agents-id-dispositions-disposition-id-disable) sets… */
				state?: string | null;
				/** The most recently published version, or `null` if never published. */
				publishedVersionId?: string | null;
				/** Sequential number of that version, starting at `1`, or `null` if never published. */
				publishedVersionNumber?: number | null;
				/** Optimistic-concurrency counter for the draft. Starts at `1` and increments on every draft update and publish. Pass it back as `expectedDraftRevision` when writing. */
				draftRevision?: number | null;
				/** Number of values in the current draft definition. */
				draftValueCount?: number | null;
				/** `true` when the draft differs from the published version, or when nothing has been published yet. */
				hasUnpublishedChanges?: boolean | null;
				/** The draft definition's name. */
				name?: string | null;
				/** The draft definition's description. May be an empty string. */
				description?: string | null;
				/** ISO 8601 timestamp of creation. */
				createdAt?: string | null;
				/** ISO 8601 timestamp of the last update. */
				updatedAt?: string | null;
			}> | null;
		} | null;
	};
	'dispositions.listCallRuns': {
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** One entry per call and disposition, oldest first. Empty when none of the calls have runs. */
			runs?: Array<{
				/** The run's unique identifier. */
				id?: string | null;
				/** The call the run executed against. */
				callId?: string | null;
				/** The disposition that ran. */
				dispositionId?: string | null;
				/** The disposition's key. */
				dispositionKey?: string | null;
				/** The disposition's name as of the executed version. */
				name?: string | null;
				/** The published version that ran, or `null` if unknown. */
				versionNumber?: number | null;
				/** `pending`, `queued`, or `running` while in progress. `complete`, `failed`, or `cancelled` once finished. */
				status?: string | null;
				/** The executed version's delivery timing: `immediate` or `within_24h`. `null` when the version is unknown. */
				timing?: string | null;
				/** The values defined on the executed version. */
				values?: Array<{
					id?: string | null;
					key?: string | null;
					label?: string | null;
					kind?: string | null;
					reasoningEffort?: string | null;
				}> | null;
				/** One result per value produced so far. Empty until the run produces values. */
				results?: Array<{
					valueId?: string | null;
					state?: string | null;
					value?: boolean | null;
					executedVia?: {
						lane?: string | null;
						priceMultiplier?: number | null;
					} | null;
				}> | null;
				/** Set when `status` is `failed` or `cancelled`: `{ "code", "message" }`. `message` is `Disposition execution could not be completed.` Otherwise `null`. */
				error?: Record<string, BlandaiJsonValue> | null;
				/** When the run was created, as an ISO 8601 timestamp. */
				createdAt?: string | null;
				/** When the run finished, or `null` while it is in progress. */
				completedAt?: string | null;
			}> | null;
		} | null;
		values?: Array<{
			/** The value's identifier. Matches `results[].valueId`. */
			id?: string | null;
			/** The value's key. */
			key?: string | null;
			/** The value's label, or its key when it has none. */
			label?: string | null;
			/** The value's source: `variable_extraction`, `structured_extraction`, `judge`, `custom_code`, or `custom_logic`. */
			kind?: string | null;
			/** The reasoning effort the value ran at: `auto`, `low`, `medium`, or `high`. `null` for `custom_code` and `custom_logic`, which run no model. */
			reasoningEffort?: string | null;
		}> | null;
		results?: Array<{
			/** The value this result belongs to. */
			valueId?: string | null;
			/** `produced`, `no_value` (the value could not be determined from the call), or `error`. */
			state?: string | null;
			/** Present when `state` is `produced`. Shaped by the value's `schema`. */
			value?: BlandaiJsonValue | null;
			/** Present when `state` is `error`: `{ "code", "message" }`. Uses the same codes as [Get Test Run Rows](https://docs.bland.ai/api-v2/get/agents-id-dispositions-disposition-id-runs-run-id-rows). */
			error?: Record<string, BlandaiJsonValue> | null;
			/** `custom_logic` values only: why the call got its result. `{ "position", "match", "conditions" }`. `position` is the 1-based position of the rule that matched, or `null` when no rule matched and the result is Unclassified. `match` is `all` or `any`, omitted when the rule didn't set it.… */
			logicMatch?: Record<string, BlandaiJsonValue> | null;
			/** How the value was executed: `{ "lane", "priceMultiplier", "durationMs" }`. Omitted when not recorded. */
			executedVia?: Record<string, BlandaiJsonValue> | null;
		}> | null;
	};
	'dispositions.listVersions': {
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** Up to 25 version objects, ordered by `versionNumber` descending. */
			versions?: Array<{
				/** Unique identifier for the version. Pass it as `{version_id}` to Get Disposition Version. */
				id?: string | null;
				/** The disposition this version belongs to. */
				dispositionId?: string | null;
				/** Sequential number starting at `1`, unique per disposition. */
				versionNumber?: number | null;
				/** The frozen definition, same shape as the `definition` body parameter of [Create Disposition](https://docs.bland.ai/api-v2/post/agents-id-dispositions). `structured_extraction` sources carry the server-written `frozen` copy of the extractor prompt, output schema, and inference configuration that… */
				definition?: {
					name?: string | null;
					description?: string | null;
					timing?: string | null;
					values?: Array<{
						id?: string | null;
						key?: string | null;
						label?: string | null;
						schema?: {
							kind?: string | null;
						} | null;
						source?: {
							kind?: string | null;
							judgeId?: string | null;
							judgeVersionId?: string | null;
							execution?: {
								reasoningEffort?: string | null;
								inputSourceIds?: Array<string> | null;
							} | null;
						} | null;
					}> | null;
					transformation?: {
						version?: number | null;
						root?: {
							kind?: string | null;
							fields?: {
								booked?: {
									kind?: string | null;
									valueId?: string | null;
								} | null;
							} | null;
							valueId?: string | null;
						} | null;
					} | null;
					postCallWebhook?: {
						mode?: string | null;
					} | null;
				} | null;
				/** ISO 8601 timestamp of publication. */
				publishedAt?: string | null;
			}> | null;
			/** The `versionNumber` to pass as `beforeVersion` for the next page, or `null` when there are no older versions. */
			nextCursor?: number | null;
		} | null;
	};
	'dispositions.publish': {
		/** The newly created version. */
		data?: {
			/** Unique identifier for the version. It is now the disposition's `publishedVersionId`. */
			id?: string | null;
			/** The disposition this version belongs to. */
			dispositionId?: string | null;
			/** Sequential number, one higher than the previous version, or `1` for a first publish. */
			versionNumber?: number | null;
			/** The frozen definition this version executes. `structured_extraction` sources carry the server-written `frozen` copy of the extractor prompt, output schema, and inference configuration. */
			definition?: {
				name?: string | null;
				description?: string | null;
				timing?: string | null;
				values?: Array<{
					id?: string | null;
					key?: string | null;
					label?: string | null;
					schema?: {
						kind?: string | null;
					} | null;
					source?: {
						kind?: string | null;
						judgeId?: string | null;
						judgeVersionId?: string | null;
						execution?: {
							reasoningEffort?: string | null;
							inputSourceIds?: Array<string> | null;
						} | null;
					} | null;
				}> | null;
				transformation?: {
					version?: number | null;
					root?: {
						kind?: string | null;
						fields?: {
							booked?: {
								kind?: string | null;
								valueId?: string | null;
							} | null;
						} | null;
					} | null;
				} | null;
				postCallWebhook?: {
					mode?: string | null;
				} | null;
			} | null;
			/** ISO 8601 timestamp of publication. */
			publishedAt?: string | null;
		} | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<{
			error?: string | null;
			message?: string | null;
		}> | null;
	};
	'dispositions.updateDraft': {
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** The disposition this draft belongs to. */
			dispositionId?: string | null;
			/** The new draft revision, `expectedDraftRevision + 1`. */
			revision?: number | null;
			/** The most recently published version, or `null` if never published. */
			baseVersionId?: string | null;
			/** The saved definition, as stored. */
			definition?: {
				name?: string | null;
				description?: string | null;
				timing?: string | null;
				values?: Array<{
					id?: string | null;
					key?: string | null;
					label?: string | null;
					schema?: {
						kind?: string | null;
						description?: string | null;
					} | null;
					source?: {
						kind?: string | null;
						extractorId?: string | null;
						extractorVersionId?: string | null;
						execution?: {
							reasoningEffort?: string | null;
							inputSourceIds?: Array<string> | null;
						} | null;
					} | null;
				}> | null;
				transformation?: {
					version?: number | null;
					root?: {
						kind?: string | null;
						fields?: {
							callback_window?: {
								kind?: string | null;
								valueId?: string | null;
							} | null;
						} | null;
					} | null;
				} | null;
				postCallWebhook?: {
					mode?: string | null;
				} | null;
			} | null;
		} | null;
	};
	'evalAgentTemplates.get': {
		/** Unique identifier key for the template. */
		key?: string | null;
		/** Human-readable display name. */
		name?: string | null;
		/** Brief description of what the template evaluates. */
		description?: string | null;
		/** Template category. One of `voice`, `sales`, `support`, `scheduling`, `compliance`, or `quality`. */
		category?: string | null;
		/** Evaluation modality. Either `text` or `audio`. */
		modality?: string | null;
		/** The system prompt used for this eval agent, in Markdown. */
		system_prompt_md?: string | null;
		/** The evaluation prompt, in Markdown. */
		prompt_md?: string | null;
		/** Ordered scoring levels for this template. */
		levels?: Array<{
			/** Short identifier for the level, 1-64 characters. */
			level_key?: string | null;
			/** Display label for the level, 1-80 characters. */
			label?: string | null;
			/** Prompt describing this level's criteria, in Markdown. */
			prompt_md?: string | null;
			/** Optional display color. One of `rose`, `amber`, `gold`, `emerald`, `blue`, `indigo`, `violet`, or `fog`. */
			color?: string | null;
		}> | null;
		/** Array of `level_key` strings that represent the passing threshold for this template. */
		target_level_keys?: Array<BlandaiJsonValue> | null;
		data?: {
			key?: string | null;
			name?: string | null;
			description?: string | null;
			category?: string | null;
			modality?: string | null;
			system_prompt_md?: string | null;
			prompt_md?: string | null;
			levels?: Array<{
				level_key?: string | null;
				label?: string | null;
				prompt_md?: string | null;
				color?: string | null;
			}> | null;
			target_level_keys?: Array<string> | null;
		} | null;
		errors?: BlandaiJsonValue | null;
	};
	'evalAgentTemplates.list': {
		/** Always `list`. */
		object?: string | null;
		/** Array of eval agent template objects. */
		data?:
			| (
					| Array<{
							/** Unique identifier key for the template, for example `hallucination_detection`. */
							key?: string | null;
							/** Human-readable display name. */
							name?: string | null;
							/** Brief description of what the template evaluates. */
							description?: string | null;
							/** Template category. One of `voice`, `sales`, `support`, `scheduling`, `compliance`, or `quality`. */
							category?: string | null;
							/** Evaluation modality. Either `text` or `audio`. */
							modality?: string | null;
							/** The system prompt used for this eval agent, in Markdown. */
							system_prompt_md?: string | null;
							/** The evaluation prompt, in Markdown. */
							prompt_md?: string | null;
							/** Ordered scoring levels for this template. */
							levels?: Array<{
								/** Short identifier for the level, 1-64 characters. */
								level_key?: string | null;
								/** Display label for the level, 1-80 characters. */
								label?: string | null;
								/** Prompt describing this level's criteria, in Markdown. */
								prompt_md?: string | null;
								/** Optional display color. One of `rose`, `amber`, `gold`, `emerald`, `blue`, `indigo`, `violet`, or `fog`. */
								color?: string | null;
							}> | null;
							/** Array of `level_key` strings that represent the passing threshold for this template. */
							target_level_keys?: Array<BlandaiJsonValue> | null;
					  }>
					| {
							object?: string | null;
							data?: Array<{
								key?: string | null;
								name?: string | null;
								description?: string | null;
								category?: string | null;
								modality?: string | null;
								system_prompt_md?: string | null;
								prompt_md?: string | null;
								levels?: Array<{
									level_key?: string | null;
									label?: string | null;
									prompt_md?: string | null;
									color?: string | null;
								}> | null;
								target_level_keys?: Array<string> | null;
							}> | null;
							has_more?: boolean | null;
							next_cursor?: BlandaiJsonValue | null;
					  }
			  )
			| null;
		/** Always `false`. This endpoint returns the full library in a single page. */
		has_more?: boolean | null;
		/** Always `null` for this endpoint. */
		next_cursor?: string | null;
		errors?: BlandaiJsonValue | null;
	};
	'evalAgents.create': {
		data?: {
			/** The newly created eval agent. */
			agent?: {
				/** Unique identifier for the eval agent. */
				id?: string | null;
				/** ID of the organization that owns this eval agent. */
				org_id?: string | null;
				/** Unique slug key for the eval agent within the organization. */
				key?: string | null;
				/** Display name of the eval agent. */
				name?: string | null;
				/** Optional description of what the eval agent grades. */
				description?: string | null;
				/** ID of the current editable draft version. */
				current_version_id?: string | null;
				/** ID of the published version, or `null` if never published. */
				active_version_id?: string | null;
				/** Key-value metadata associated with the eval agent. Values are strings. */
				metadata?: Record<string, BlandaiJsonValue> | null;
				/** ISO 8601 timestamp for when the eval agent was created. */
				created_at?: string | null;
				/** ISO 8601 timestamp for when the eval agent was last updated. */
				updated_at?: string | null;
				/** ISO 8601 timestamp if the eval agent has been soft-deleted, otherwise `null`. */
				deleted_at?: string | null;
			} | null;
			/** The editable draft version created alongside the agent. */
			current_version?: {
				/** Unique identifier for this version. */
				id?: string | null;
				/** ID of the organization that owns this version. */
				org_id?: string | null;
				/** ID of the parent eval agent. */
				eval_agent_id?: string | null;
				/** Sequential version number. */
				version_number?: number | null;
				/** Name of this version. */
				name?: string | null;
				/** Optional description of this version. */
				description?: string | null;
				/** Always `"editable"` for a newly created draft. */
				state?: string | null;
				/** One of `text` or `audio`. */
				modality?: string | null;
				/** The system prompt for the judge LLM, in Markdown. */
				system_prompt_md?: string | null;
				/** The grading prompt for the judge LLM, in Markdown. */
				prompt_md?: string | null;
				/** Verdict levels for graded mode. Empty array for pass/fail mode. Each level contains `level_key`, `label`, `prompt_md`, and optionally `color`. */
				levels?: Array<{
					level_key?: string | null;
					label?: string | null;
					prompt_md?: string | null;
					color?: string | null;
				}> | null;
				/** Which level keys count as a target match. Empty array for pass/fail agents. */
				target_level_keys?: Array<string> | null;
				/** Relative weight of this agent in aggregate scoring. Between 0 and 100. */
				weight?: number | null;
				/** ID of the version this was forked from, or `null` if this is the first version. */
				created_from_version_id?: string | null;
				/** Identifier of the user who created this version, or `null`. */
				created_by?: string | null;
				/** ISO 8601 timestamp for when this version was created. */
				created_at?: string | null;
				/** ISO 8601 timestamp for when this version was last updated. */
				updated_at?: string | null;
			} | null;
		} | null;
		errors?: BlandaiJsonValue | null;
	};
	'evalAgents.createVersion': {
		data?: {
			/** Unique identifier for the new version. */
			id?: string | null;
			/** ID of the organization that owns this version. */
			org_id?: string | null;
			/** ID of the parent eval agent. */
			eval_agent_id?: string | null;
			/** Sequential version number assigned to the new draft. */
			version_number?: number | null;
			/** Name of the new version. */
			name?: string | null;
			/** Description of the new version, or `null`. */
			description?: string | null;
			/** Always `"editable"` for a newly forked draft. */
			state?: string | null;
			/** One of `text` or `audio`, inherited from the source version. */
			modality?: string | null;
			/** The system prompt for the judge LLM, in Markdown. */
			system_prompt_md?: string | null;
			/** The grading prompt for the judge LLM, in Markdown. */
			prompt_md?: string | null;
			/** Verdict levels copied from the source version. Each level contains `level_key`, `label`, `prompt_md`, and optionally `color`. */
			levels?: Array<{
				level_key?: string | null;
				label?: string | null;
				prompt_md?: string | null;
				color?: string | null;
			}> | null;
			/** Target level keys copied from the source version. */
			target_level_keys?: Array<string> | null;
			/** Relative weight copied from the source version. Between 0 and 100. */
			weight?: number | null;
			/** ID of the version this was forked from. */
			created_from_version_id?: string | null;
			/** Identifier of the user who created this version, or `null`. */
			created_by?: string | null;
			/** ISO 8601 timestamp for when this version was created. */
			created_at?: string | null;
			/** ISO 8601 timestamp for when this version was last updated. */
			updated_at?: string | null;
		} | null;
		errors?: BlandaiJsonValue | null;
	};
	'evalAgents.delete': {
		/** Bland accepted the call; it answered with no body. */
		success: true;
	};
	'evalAgents.get': {
		data?: {
			/** The requested eval agent. */
			agent?: {
				/** Unique identifier for the eval agent. */
				id?: string | null;
				/** ID of the organization that owns this eval agent. */
				org_id?: string | null;
				/** Unique slug key for the eval agent within the organization. */
				key?: string | null;
				/** Display name of the eval agent. */
				name?: string | null;
				/** Optional description of what the eval agent grades. */
				description?: string | null;
				/** ID of the current editable draft version. */
				current_version_id?: string | null;
				/** ID of the published version experiments run against, or `null` if never published. */
				active_version_id?: string | null;
				/** Key-value metadata associated with the eval agent. Values are strings. */
				metadata?: Record<string, BlandaiJsonValue> | null;
				/** ISO 8601 timestamp for when the eval agent was created. */
				created_at?: string | null;
				/** ISO 8601 timestamp for when the eval agent was last updated. */
				updated_at?: string | null;
				/** ISO 8601 timestamp if the eval agent has been soft-deleted, otherwise `null`. */
				deleted_at?: string | null;
			} | null;
			/** The current editable draft version of the eval agent. */
			current_version?: {
				/** Unique identifier for this version. */
				id?: string | null;
				/** ID of the organization that owns this version. */
				org_id?: string | null;
				/** ID of the parent eval agent. */
				eval_agent_id?: string | null;
				/** Sequential version number. */
				version_number?: number | null;
				/** Name of this version. */
				name?: string | null;
				/** Optional description of this version. */
				description?: string | null;
				/** State of this version. One of `editable` or `archived`. */
				state?: string | null;
				/** One of `text` or `audio`. */
				modality?: string | null;
				/** The system prompt for the judge LLM, in Markdown. */
				system_prompt_md?: string | null;
				/** The grading prompt for the judge LLM, in Markdown. */
				prompt_md?: string | null;
				/** Verdict levels for graded mode. Empty array for pass/fail mode. Each level contains `level_key`, `label`, `prompt_md`, and optionally `color`. */
				levels?: Array<{
					level_key?: string | null;
					label?: string | null;
					prompt_md?: string | null;
					color?: string | null;
				}> | null;
				/** Which level keys count as a target match. Empty array for pass/fail agents. */
				target_level_keys?: Array<string> | null;
				/** Relative weight of this agent in aggregate scoring. Between 0 and 100. */
				weight?: number | null;
				/** ID of the version this was forked from, or `null` if this is the first version. */
				created_from_version_id?: string | null;
				/** Identifier of the user who created this version, or `null`. */
				created_by?: string | null;
				/** ISO 8601 timestamp for when this version was created. */
				created_at?: string | null;
				/** ISO 8601 timestamp for when this version was last updated. */
				updated_at?: string | null;
			} | null;
		} | null;
		errors?: BlandaiJsonValue | null;
	};
	'evalAgents.getVersion': {
		data?: {
			/** Unique identifier for this version. */
			id?: string | null;
			/** ID of the organization that owns this version. */
			org_id?: string | null;
			/** ID of the parent eval agent. */
			eval_agent_id?: string | null;
			/** Sequential version number. */
			version_number?: number | null;
			/** Name of this version. */
			name?: string | null;
			/** Optional description of this version. */
			description?: string | null;
			/** State of this version. One of `editable` or `archived`. */
			state?: string | null;
			/** One of `text` or `audio`. */
			modality?: string | null;
			/** The system prompt for the judge LLM, in Markdown. */
			system_prompt_md?: string | null;
			/** The grading prompt for the judge LLM, in Markdown. */
			prompt_md?: string | null;
			/** Verdict levels for graded mode. Empty array for pass/fail mode. Each level contains `level_key`, `label`, `prompt_md`, and optionally `color`. */
			levels?: Array<{
				level_key?: string | null;
				label?: string | null;
				prompt_md?: string | null;
				color?: string | null;
			}> | null;
			/** Which level keys count as a target match. Empty array for pass/fail agents. */
			target_level_keys?: Array<string> | null;
			/** Relative weight of this version in aggregate scoring. Between 0 and 100. */
			weight?: number | null;
			/** ID of the version this was forked from, or `null` if this is the first version. */
			created_from_version_id?: string | null;
			/** Identifier of the user who created this version, or `null`. */
			created_by?: string | null;
			/** ISO 8601 timestamp for when this version was created. */
			created_at?: string | null;
			/** ISO 8601 timestamp for when this version was last updated. */
			updated_at?: string | null;
		} | null;
		errors?: BlandaiJsonValue | null;
	};
	'evalAgents.list': {
		/** Always `"list"`. */
		object?: string | null;
		/** The list of eval agents. Each item contains the fields below. */
		data?:
			| (
					| Array<{
							/** Unique identifier for the eval agent. */
							id?: string | null;
							/** Display name of the eval agent. */
							name?: string | null;
							/** Optional description of what the eval agent grades. */
							description?: string | null;
							/** ID of the current editable draft version. */
							current_version_id?: string | null;
							/** ID of the published version experiments run against, or `null` if never published. */
							active_version_id?: string | null;
							/** Version number of the published version, or `null` if never published. */
							active_version_number?: number | null;
							/** Whether the eval agent is enabled. */
							enabled?: boolean | null;
							/** The modality of the eval agent. One of `text` or `audio`. */
							modality?: string | null;
							/** Summary of the most recent run against this agent, or `null` if no runs exist. - `id` - Run ID. - `status` - Status of the run. - `created_at` - ISO 8601 timestamp. - `call_count` - Number of calls evaluated. - `target_hit_count` - Number of calls that hit a target level. - `graded_count` -… */
							latest_run?: Record<string, BlandaiJsonValue> | null;
							/** Key-value metadata associated with the eval agent. Values are strings. */
							metadata?: Record<string, BlandaiJsonValue> | null;
							/** ISO 8601 timestamp for when the eval agent was created. */
							created_at?: string | null;
							/** ISO 8601 timestamp for when the eval agent was last updated. */
							updated_at?: string | null;
					  }>
					| {
							object?: string | null;
							data?: Array<{
								id?: string | null;
								name?: string | null;
								description?: string | null;
								current_version_id?: string | null;
								active_version_id?: string | null;
								active_version_number?: number | null;
								enabled?: boolean | null;
								modality?: string | null;
								latest_run?: {
									id?: string | null;
									status?: string | null;
									created_at?: string | null;
									call_count?: number | null;
									target_hit_count?: number | null;
									graded_count?: number | null;
								} | null;
								metadata?: Record<string, BlandaiJsonValue> | null;
								created_at?: string | null;
								updated_at?: string | null;
							}> | null;
							has_more?: boolean | null;
							next_cursor?: BlandaiJsonValue | null;
					  }
			  )
			| null;
		/** Whether more results exist beyond this page. */
		has_more?: boolean | null;
		/** Cursor to pass as `starting_after` to fetch the next page, or `null` if there are no more results. */
		next_cursor?: string | null;
		errors?: BlandaiJsonValue | null;
	};
	'evalAgents.listVersions': {
		/** Always `"list"`. */
		object?: string | null;
		/** The list of versions. Each item contains the fields below. */
		data?:
			| (
					| Array<{
							/** Unique identifier for this version. */
							id?: string | null;
							/** ID of the parent eval agent. */
							eval_agent_id?: string | null;
							/** Sequential version number. */
							version_number?: number | null;
							/** Name of this version. */
							name?: string | null;
							/** State of this version. One of `editable` or `archived`. */
							state?: string | null;
							/** Identifier of the user who created this version, or `null`. */
							created_by?: string | null;
							/** ISO 8601 timestamp for when this version was created. */
							created_at?: string | null;
							/** Summary of the most recent run against this version, or `null` if no runs exist. - `id` - Run ID. - `status` - Status of the run. - `created_at` - ISO 8601 timestamp. */
							latest_run?: Record<string, BlandaiJsonValue> | null;
					  }>
					| {
							object?: string | null;
							data?: Array<{
								id?: string | null;
								eval_agent_id?: string | null;
								version_number?: number | null;
								name?: string | null;
								state?: string | null;
								created_by?: string | null;
								created_at?: string | null;
								latest_run?: {
									id?: string | null;
									status?: string | null;
									created_at?: string | null;
								} | null;
							}> | null;
							has_more?: boolean | null;
							next_cursor?: BlandaiJsonValue | null;
					  }
			  )
			| null;
		/** Whether more results exist beyond this page. */
		has_more?: boolean | null;
		/** Cursor to pass as `starting_after` to fetch the next page, or `null` if there are no more results. */
		next_cursor?: string | null;
		errors?: BlandaiJsonValue | null;
	};
	'evalAgents.publish': {
		data?: {
			/** ID of the eval agent that was published. */
			eval_agent_id?: string | null;
			/** ID of the new editable draft created after publishing. */
			current_version_id?: string | null;
			/** ID of the newly published (archived) version. */
			active_version_id?: string | null;
			/** Summary of the version that was published. */
			published_version?: {
				/** Unique identifier of the published version. */
				id?: string | null;
				/** ID of the parent eval agent. */
				eval_agent_id?: string | null;
				/** Sequential version number of the published version. */
				version_number?: number | null;
				/** Name of the published version. */
				name?: string | null;
				/** Always `"archived"` for a published version. */
				state?: string | null;
				/** Identifier of the user who created this version, or `null`. */
				created_by?: string | null;
				/** ISO 8601 timestamp for when this version was created. */
				created_at?: string | null;
				/** Summary of the most recent run against this version, or `null` if no runs exist. */
				latest_run?: Record<string, BlandaiJsonValue> | null;
			} | null;
		} | null;
		errors?: BlandaiJsonValue | null;
	};
	'evalAgents.update': {
		data?: {
			/** The updated eval agent. */
			agent?: {
				/** Unique identifier for the eval agent. */
				id?: string | null;
				/** ID of the organization that owns this eval agent. */
				org_id?: string | null;
				/** Unique slug key for the eval agent within the organization. */
				key?: string | null;
				/** Display name of the eval agent. */
				name?: string | null;
				/** Description of what the eval agent grades, or `null`. */
				description?: string | null;
				/** ID of the current editable draft version. */
				current_version_id?: string | null;
				/** ID of the published version, or `null` if unpublished. */
				active_version_id?: string | null;
				/** Updated key-value metadata. Values are strings. */
				metadata?: {
					team?: string | null;
				} | null;
				/** ISO 8601 timestamp for when the eval agent was created. */
				created_at?: string | null;
				/** ISO 8601 timestamp for when the eval agent was last updated. */
				updated_at?: string | null;
				/** ISO 8601 timestamp if the eval agent has been soft-deleted, otherwise `null`. */
				deleted_at?: string | null;
			} | null;
			/** The current editable draft version of the eval agent. */
			current_version?: {
				/** Unique identifier for this version. */
				id?: string | null;
				/** ID of the organization that owns this version. */
				org_id?: string | null;
				/** ID of the parent eval agent. */
				eval_agent_id?: string | null;
				/** Sequential version number. */
				version_number?: number | null;
				/** Name of this version. */
				name?: string | null;
				/** Optional description of this version. */
				description?: string | null;
				/** State of this version. One of `editable` or `archived`. */
				state?: string | null;
				/** One of `text` or `audio`. */
				modality?: string | null;
				/** The system prompt for the judge LLM, in Markdown. */
				system_prompt_md?: string | null;
				/** The grading prompt for the judge LLM, in Markdown. */
				prompt_md?: string | null;
				/** Verdict levels for graded mode. Empty array for pass/fail mode. */
				levels?: Array<{
					level_key?: string | null;
					label?: string | null;
					prompt_md?: string | null;
					color?: string | null;
				}> | null;
				/** Which level keys count as a target match. */
				target_level_keys?: Array<string> | null;
				/** Relative weight of this agent in aggregate scoring. Between 0 and 100. */
				weight?: number | null;
				/** ID of the version this was forked from, or `null`. */
				created_from_version_id?: string | null;
				/** Identifier of the user who created this version, or `null`. */
				created_by?: string | null;
				/** ISO 8601 timestamp for when this version was created. */
				created_at?: string | null;
				/** ISO 8601 timestamp for when this version was last updated. */
				updated_at?: string | null;
			} | null;
		} | null;
		errors?: BlandaiJsonValue | null;
	};
	'evalAgents.updateVersion': {
		data?: {
			/** Unique identifier for this version. */
			id?: string | null;
			/** ID of the organization that owns this version. */
			org_id?: string | null;
			/** ID of the parent eval agent. */
			eval_agent_id?: string | null;
			/** Sequential version number. */
			version_number?: number | null;
			/** Name of this version. */
			name?: string | null;
			/** Description of this version, or `null`. */
			description?: string | null;
			/** State of this version. One of `editable` or `archived`. */
			state?: string | null;
			/** One of `text` or `audio`. */
			modality?: string | null;
			/** The system prompt for the judge LLM, in Markdown. */
			system_prompt_md?: string | null;
			/** The grading prompt for the judge LLM, in Markdown. */
			prompt_md?: string | null;
			/** Updated verdict levels. Each level contains `level_key`, `label`, `prompt_md`, and optionally `color`. */
			levels?: Array<{
				level_key?: string | null;
				label?: string | null;
				prompt_md?: string | null;
				color?: string | null;
			}> | null;
			/** Updated target level keys. */
			target_level_keys?: Array<string> | null;
			/** Updated weight. Between 0 and 100. */
			weight?: number | null;
			/** ID of the version this was forked from, or `null`. */
			created_from_version_id?: string | null;
			/** Identifier of the user who created this version, or `null`. */
			created_by?: string | null;
			/** ISO 8601 timestamp for when this version was created. */
			created_at?: string | null;
			/** ISO 8601 timestamp for when this version was last updated. */
			updated_at?: string | null;
		} | null;
		errors?: BlandaiJsonValue | null;
	};
	'evalRuns.cancel': {
		/** Unique identifier for the eval run. */
		id?: string | null;
		/** The organization that owns this run. */
		org_id?: string | null;
		/** Updated status of the run. Will be `CANCELLED`. */
		status?: string | null;
		/** How the run was triggered. One of `manual`, `auto`, `backfill`. */
		triggered_by?: string | null;
		/** The scoring modality. One of `text`, `audio`, `full`. */
		run_mode?: string | null;
		/** The call IDs that were submitted for scoring. */
		submitted_call_ids?: Array<string> | null;
		/** The agent attachments submitted with the run. */
		submitted_attached_agents?: Array<Record<string, BlandaiJsonValue>> | null;
		/** The associated workbench setup, if any. */
		workbench_setup_id?: string | null;
		/** The pinned workbench setup version, if any. */
		workbench_setup_version_id?: string | null;
		/** Number of calls resolved for the run. */
		resolved_call_count?: number | null;
		/** Number of eval agents resolved for the run. */
		resolved_agent_count?: number | null;
		/** Total call-by-agent evaluations in the run. */
		resolved_atom_count?: number | null;
		/** Number of evaluations completed before cancellation. */
		completed_atom_count?: number | null;
		/** Partial scoring summary if any atoms completed before cancellation, otherwise `null`. */
		summary?: Record<string, BlandaiJsonValue> | null;
		/** Billable cost for evaluations completed before cancellation, or `null` if not yet finalized. */
		billable_cost_usd?: number | null;
		/** Error code if applicable, otherwise `null`. */
		error_code?: string | null;
		/** Human-readable error message if applicable, otherwise `null`. */
		error_message?: string | null;
		/** Internal workflow identifier, if applicable. */
		workflow_id?: string | null;
		/** Key-value metadata attached to the run. */
		metadata?: Record<string, BlandaiJsonValue> | null;
		/** ISO 8601 timestamp when the run was created. */
		created_at?: string | null;
		/** ISO 8601 timestamp when the run started, or `null` if it never started. */
		started_at?: string | null;
		/** ISO 8601 timestamp when the run was cancelled. */
		completed_at?: string | null;
		data?: {
			id?: string | null;
			org_id?: string | null;
			status?: string | null;
			triggered_by?: string | null;
			run_mode?: string | null;
			submitted_call_ids?: Array<string> | null;
			submitted_attached_agents?: Array<{
				eval_agent_id?: string | null;
				eval_agent_version_id?: string | null;
				weight?: number | null;
				target_level_keys?: Array<string> | null;
			}> | null;
			workbench_setup_id?: BlandaiJsonValue | null;
			workbench_setup_version_id?: BlandaiJsonValue | null;
			resolved_call_count?: number | null;
			resolved_agent_count?: number | null;
			resolved_atom_count?: number | null;
			completed_atom_count?: number | null;
			summary?: BlandaiJsonValue | null;
			billable_cost_usd?: number | null;
			error_code?: BlandaiJsonValue | null;
			error_message?: BlandaiJsonValue | null;
			workflow_id?: BlandaiJsonValue | null;
			metadata?: Record<string, BlandaiJsonValue> | null;
			created_at?: string | null;
			started_at?: string | null;
			completed_at?: string | null;
		} | null;
		errors?: BlandaiJsonValue | null;
	};
	'evalRuns.create': {
		/** Unique identifier for the newly created eval run. */
		id?: string | null;
		/** The organization that owns this run. */
		org_id?: string | null;
		/** Initial status of the run. Will be `PENDING` immediately after creation. */
		status?: string | null;
		/** How the run was triggered. */
		triggered_by?: string | null;
		/** The scoring modality for this run. */
		run_mode?: string | null;
		/** The call IDs submitted for scoring. */
		submitted_call_ids?: Array<string> | null;
		/** The agent attachments submitted with the run. Each object contains `eval_agent_id`, `eval_agent_version_id`, `weight`, and `target_level_keys`. */
		submitted_attached_agents?: Array<Record<string, BlandaiJsonValue>> | null;
		/** The associated workbench setup, if provided. */
		workbench_setup_id?: string | null;
		/** The pinned workbench setup version, if provided. */
		workbench_setup_version_id?: string | null;
		/** Number of calls resolved for the run. */
		resolved_call_count?: number | null;
		/** Number of eval agents resolved for the run. */
		resolved_agent_count?: number | null;
		/** Total call-by-agent evaluations to perform. */
		resolved_atom_count?: number | null;
		/** Number of evaluations completed so far. */
		completed_atom_count?: number | null;
		/** Always `null` at creation time. */
		summary?: BlandaiJsonValue | null;
		/** Always `null` at creation time. */
		billable_cost_usd?: BlandaiJsonValue | null;
		/** Error code if the run failed, otherwise `null`. */
		error_code?: string | null;
		/** Human-readable error message if the run failed, otherwise `null`. */
		error_message?: string | null;
		/** Internal workflow identifier, if applicable. */
		workflow_id?: string | null;
		/** Key-value metadata attached to the run. */
		metadata?: Record<string, BlandaiJsonValue> | null;
		/** ISO 8601 timestamp when the run was created. */
		created_at?: string | null;
		/** Always `null` at creation time. */
		started_at?: BlandaiJsonValue | null;
		/** Always `null` at creation time. */
		completed_at?: BlandaiJsonValue | null;
		data?: {
			id?: string | null;
			org_id?: string | null;
			status?: string | null;
			triggered_by?: string | null;
			run_mode?: string | null;
			submitted_call_ids?: Array<string> | null;
			submitted_attached_agents?: Array<{
				eval_agent_id?: string | null;
				eval_agent_version_id?: string | null;
				weight?: number | null;
				target_level_keys?: Array<string> | null;
			}> | null;
			workbench_setup_id?: BlandaiJsonValue | null;
			workbench_setup_version_id?: BlandaiJsonValue | null;
			resolved_call_count?: number | null;
			resolved_agent_count?: number | null;
			resolved_atom_count?: number | null;
			completed_atom_count?: number | null;
			summary?: BlandaiJsonValue | null;
			billable_cost_usd?: BlandaiJsonValue | null;
			error_code?: BlandaiJsonValue | null;
			error_message?: BlandaiJsonValue | null;
			workflow_id?: BlandaiJsonValue | null;
			metadata?: Record<string, BlandaiJsonValue> | null;
			created_at?: string | null;
			started_at?: BlandaiJsonValue | null;
			completed_at?: BlandaiJsonValue | null;
		} | null;
		errors?: BlandaiJsonValue | null;
	};
	'evalRuns.estimate': {
		/** Number of call-by-agent evaluations the run will perform. */
		resolved_atom_count?: number | null;
		/** Estimated number of input tokens consumed by judge calls. */
		estimated_input_tokens?: number | null;
		/** Estimated number of output tokens produced by judge calls. */
		estimated_output_tokens?: number | null;
		/** Estimated billable cost in USD cents. */
		estimated_cost_usd_cents?: number | null;
		data?: {
			resolved_atom_count?: number | null;
			estimated_input_tokens?: number | null;
			estimated_output_tokens?: number | null;
			estimated_cost_usd_cents?: number | null;
		} | null;
		errors?: BlandaiJsonValue | null;
	};
	'evalRuns.get': {
		/** Unique identifier for the eval run. */
		id?: string | null;
		/** The organization that owns this run. */
		org_id?: string | null;
		/** Current status. One of `PENDING`, `QUEUED`, `RUNNING`, `COMPLETE`, `PARTIAL`, `FAILED`, `CANCELLED`. */
		status?: string | null;
		/** How the run was triggered. One of `manual`, `auto`, `backfill`. */
		triggered_by?: string | null;
		/** The scoring modality. One of `text`, `audio`, `full`. */
		run_mode?: string | null;
		/** The call IDs submitted for scoring. */
		submitted_call_ids?: Array<string> | null;
		/** The agent attachments submitted with the run. Each object contains `eval_agent_id`, `eval_agent_version_id`, `weight`, and `target_level_keys`. */
		submitted_attached_agents?: Array<Record<string, BlandaiJsonValue>> | null;
		/** The associated workbench setup, if any. */
		workbench_setup_id?: string | null;
		/** The pinned workbench setup version, if any. */
		workbench_setup_version_id?: string | null;
		/** Number of calls resolved for the run. */
		resolved_call_count?: number | null;
		/** Number of eval agents resolved for the run. */
		resolved_agent_count?: number | null;
		/** Total call-by-agent evaluations in the run. */
		resolved_atom_count?: number | null;
		/** Number of evaluations completed so far. */
		completed_atom_count?: number | null;
		/** Aggregate scoring summary, or `null` if not yet available. */
		summary?: {
			/** Mean overall score across all completed evaluations, normalized 0-100. */
			overall_score_mean?: number | null;
			/** Mean text-modality score, normalized 0-100. */
			text_score_mean?: number | null;
			/** Mean audio-modality score, normalized 0-100. */
			audio_score_mean?: number | null;
			/** Number of calls graded successfully. */
			successful_call_count?: number | null;
			/** Number of calls that failed to grade. */
			failed_call_count?: number | null;
			/** Number of evaluations where evidence was insufficient to produce a verdict. */
			insufficient_evidence_count?: number | null;
			/** Number of evaluations where the selected level matched a target level. */
			target_match_count?: number | null;
			/** The pass threshold configured for the run, 0-100. */
			pass_threshold_pct?: number | null;
			/** Whether the run met its pass threshold, or `null` if no threshold was set. */
			overall_pass?: boolean | null;
		} | null;
		/** Billable cost for this run in USD, or `null` if not yet finalized. */
		billable_cost_usd?: number | null;
		/** Error code if the run failed, otherwise `null`. */
		error_code?: string | null;
		/** Human-readable error message if the run failed, otherwise `null`. */
		error_message?: string | null;
		/** Internal workflow identifier, if applicable. */
		workflow_id?: string | null;
		/** Key-value metadata attached to the run. */
		metadata?: Record<string, BlandaiJsonValue> | null;
		/** ISO 8601 timestamp when the run was created. */
		created_at?: string | null;
		/** ISO 8601 timestamp when the run started, or `null` if not yet started. */
		started_at?: string | null;
		/** ISO 8601 timestamp when the run completed, or `null` if not yet complete. */
		completed_at?: string | null;
		data?: {
			id?: string | null;
			org_id?: string | null;
			status?: string | null;
			triggered_by?: string | null;
			run_mode?: string | null;
			submitted_call_ids?: Array<string> | null;
			submitted_attached_agents?: Array<{
				eval_agent_id?: string | null;
				eval_agent_version_id?: string | null;
				weight?: number | null;
				target_level_keys?: Array<string> | null;
			}> | null;
			workbench_setup_id?: BlandaiJsonValue | null;
			workbench_setup_version_id?: BlandaiJsonValue | null;
			resolved_call_count?: number | null;
			resolved_agent_count?: number | null;
			resolved_atom_count?: number | null;
			completed_atom_count?: number | null;
			summary?: {
				overall_score_mean?: number | null;
				text_score_mean?: number | null;
				audio_score_mean?: BlandaiJsonValue | null;
				successful_call_count?: number | null;
				failed_call_count?: number | null;
				insufficient_evidence_count?: number | null;
				target_match_count?: number | null;
				pass_threshold_pct?: number | null;
				overall_pass?: boolean | null;
			} | null;
			billable_cost_usd?: number | null;
			error_code?: BlandaiJsonValue | null;
			error_message?: BlandaiJsonValue | null;
			workflow_id?: BlandaiJsonValue | null;
			metadata?: Record<string, BlandaiJsonValue> | null;
			created_at?: string | null;
			started_at?: string | null;
			completed_at?: string | null;
		} | null;
		errors?: BlandaiJsonValue | null;
	};
	'evalRuns.getStatus': {
		/** Whether Evals is enabled for your organization. */
		enabled?: boolean | null;
		/** The feature gate key. Always `evals_enabled`. */
		gate?: string | null;
		/** Why the feature is unavailable, or `null` when enabled. */
		reason?: string | null;
		data?: {
			enabled?: boolean | null;
			gate?: string | null;
			reason?: BlandaiJsonValue | null;
		} | null;
		errors?: BlandaiJsonValue | null;
	};
	'evalRuns.list': {
		/** Always `"list"`. */
		object?: string | null;
		/** The list of eval run objects. */
		data?:
			| (
					| Array<{
							/** Unique identifier for the eval run. */
							id?: string | null;
							/** Current status of the run. One of `PENDING`, `QUEUED`, `RUNNING`, `COMPLETE`, `PARTIAL`, `FAILED`, `CANCELLED`. */
							status?: string | null;
							/** How the run was triggered. One of `manual`, `auto`, `backfill`. */
							triggered_by?: string | null;
							/** The scoring modality used. One of `text`, `audio`, `full`. */
							run_mode?: string | null;
							/** Number of calls resolved for the run. */
							resolved_call_count?: number | null;
							/** Number of eval agents resolved for the run. */
							resolved_agent_count?: number | null;
							/** Total number of call-by-agent evaluations in the run. */
							resolved_atom_count?: number | null;
							/** Number of evaluations that have completed. */
							completed_atom_count?: number | null;
							/** Aggregate scoring summary for the run, or `null` if not yet available. */
							summary?: {
								/** Mean overall score across all completed evaluations, normalized 0-100. */
								overall_score_mean?: number | null;
								/** Mean text-modality score, normalized 0-100. */
								text_score_mean?: number | null;
								/** Mean audio-modality score, normalized 0-100. */
								audio_score_mean?: number | null;
								/** Number of calls that were graded successfully. */
								successful_call_count?: number | null;
								/** Number of calls that failed to grade. */
								failed_call_count?: number | null;
								/** Number of evaluations where evidence was insufficient to produce a verdict. */
								insufficient_evidence_count?: number | null;
								/** Number of evaluations where the selected level matched a target level. */
								target_match_count?: number | null;
								/** The pass threshold percentage configured for the run, 0-100. */
								pass_threshold_pct?: number | null;
								/** Whether the run met its pass threshold, or `null` if no threshold was set. */
								overall_pass?: boolean | null;
							} | null;
							/** Billable cost for this run in USD. */
							billable_cost_usd?: number | null;
							/** The workbench setup the run was started from, if any. */
							workbench_setup_id?: string | null;
							/** The pinned workbench setup version used, if any. */
							workbench_setup_version_id?: string | null;
							/** Key-value metadata attached to the run. */
							metadata?: Record<string, BlandaiJsonValue> | null;
							/** ISO 8601 timestamp when the run was created. */
							created_at?: string | null;
							/** ISO 8601 timestamp when the run started, or `null` if not yet started. */
							started_at?: string | null;
							/** ISO 8601 timestamp when the run completed, or `null` if not yet complete. */
							completed_at?: string | null;
					  }>
					| {
							object?: string | null;
							data?: Array<{
								id?: string | null;
								status?: string | null;
								triggered_by?: string | null;
								run_mode?: string | null;
								resolved_call_count?: number | null;
								resolved_agent_count?: number | null;
								resolved_atom_count?: number | null;
								completed_atom_count?: number | null;
								summary?: {
									overall_score_mean?: number | null;
									text_score_mean?: number | null;
									audio_score_mean?: BlandaiJsonValue | null;
									successful_call_count?: number | null;
									failed_call_count?: number | null;
									insufficient_evidence_count?: number | null;
									target_match_count?: number | null;
									pass_threshold_pct?: number | null;
									overall_pass?: boolean | null;
								} | null;
								billable_cost_usd?: number | null;
								workbench_setup_id?: string | null;
								workbench_setup_version_id?: string | null;
								metadata?: {
									pipeline?: string | null;
								} | null;
								created_at?: string | null;
								started_at?: string | null;
								completed_at?: string | null;
							}> | null;
							has_more?: boolean | null;
							next_cursor?: BlandaiJsonValue | null;
					  }
			  )
			| null;
		/** Whether more results exist beyond this page. */
		has_more?: boolean | null;
		/** Cursor to use in `starting_after` to retrieve the next page, or `null` if there are no more results. */
		next_cursor?: string | null;
		errors?: BlandaiJsonValue | null;
	};
	'evalRuns.listAgentResults': {
		/** Always `"list"`. */
		object?: string | null;
		/** The list of agent result objects, one per call-by-agent evaluation. */
		data?:
			| (
					| Array<{
							/** Unique identifier for this agent result. */
							id?: string | null;
							/** The organization that owns this result. */
							org_id?: string | null;
							/** The eval run this result belongs to. */
							eval_run_id?: string | null;
							/** The call result this agent verdict is part of. */
							eval_run_call_result_id?: string | null;
							/** The frozen agent snapshot used to produce this verdict. */
							eval_run_agent_snapshot_id?: string | null;
							/** The eval agent that produced this verdict. */
							eval_agent_id?: string | null;
							/** The specific version of the eval agent used. */
							eval_agent_version_id?: string | null;
							/** The call that was scored. */
							call_id?: string | null;
							/** The level key the judge selected, or `null` if scoring failed or evidence was insufficient. */
							selected_level_key?: string | null;
							/** Human-readable label for the selected level. */
							selected_level_label?: string | null;
							/** Normalized score for this verdict, 0-100. */
							score_normalized_0_100?: number | null;
							/** Whether the selected level is one of the configured target levels. */
							is_target_match?: boolean | null;
							/** Whether the judge determined there was not enough evidence to produce a verdict. */
							is_insufficient_evidence?: boolean | null;
							/** Judge confidence in the verdict, 0-1. */
							confidence?: number | null;
							/** Markdown-formatted reasoning from the judge. */
							reasoning_md?: string | null;
							/** Transcript or audio quotes the judge cited as evidence. */
							evidence?: Array<{
								/** Where the evidence came from. One of `transcript` or `audio`. */
								source?: string | null;
								/** Who spoke this quote. One of `agent`, `customer`, `unknown`, or `null`. */
								speaker?: string | null;
								/** Start time of the quote in milliseconds, if available. */
								start_ms?: number | null;
								/** End time of the quote in milliseconds, if available. */
								end_ms?: number | null;
								/** The quoted text. */
								text?: string | null;
							}> | null;
							/** Whether this evaluation failed to complete. */
							failed?: boolean | null;
							/** Machine-readable failure code, if `failed` is `true`. */
							failure_code?: string | null;
							/** Human-readable failure description, if `failed` is `true`. */
							failure_message?: string | null;
							/** Billable cost for this individual verdict in USD. */
							billable_cost_usd?: number | null;
							/** Audit metadata for the judge call. */
							audit?: {
								/** Version of the judge prompt used. */
								prompt_version?: string | null;
								/** Number of input tokens consumed. */
								input_tokens?: number | null;
								/** Number of output tokens produced. */
								output_tokens?: number | null;
								/** Latency of the judge call in milliseconds. */
								latency_ms?: number | null;
							} | null;
							/** ISO 8601 timestamp when this result was created. */
							created_at?: string | null;
					  }>
					| {
							object?: string | null;
							data?: Array<{
								id?: string | null;
								org_id?: string | null;
								eval_run_id?: string | null;
								eval_run_call_result_id?: string | null;
								eval_run_agent_snapshot_id?: string | null;
								eval_agent_id?: string | null;
								eval_agent_version_id?: string | null;
								call_id?: string | null;
								selected_level_key?: string | null;
								selected_level_label?: string | null;
								score_normalized_0_100?: number | null;
								is_target_match?: boolean | null;
								is_insufficient_evidence?: boolean | null;
								confidence?: number | null;
								reasoning_md?: string | null;
								evidence?: Array<{
									source?: string | null;
									speaker?: string | null;
									start_ms?: number | null;
									end_ms?: number | null;
									text?: string | null;
								}> | null;
								failed?: boolean | null;
								failure_code?: BlandaiJsonValue | null;
								failure_message?: BlandaiJsonValue | null;
								billable_cost_usd?: number | null;
								audit?: {
									prompt_version?: string | null;
									input_tokens?: number | null;
									output_tokens?: number | null;
									latency_ms?: number | null;
								} | null;
								created_at?: string | null;
							}> | null;
							has_more?: boolean | null;
							next_cursor?: BlandaiJsonValue | null;
					  }
			  )
			| null;
		/** Whether more results exist beyond this page. */
		has_more?: boolean | null;
		/** Cursor to use in `starting_after` to retrieve the next page, or `null` if there are no more results. */
		next_cursor?: string | null;
		errors?: BlandaiJsonValue | null;
	};
	'evalRuns.listAgentSnapshots': {
		/** Always `"list"`. */
		object?: string | null;
		/** All agent snapshots for the run. Returns all snapshots in a single page. */
		data?:
			| (
					| Array<{
							/** Unique identifier for this snapshot. */
							id?: string | null;
							/** The organization that owns this snapshot. */
							org_id?: string | null;
							/** The eval run this snapshot belongs to. */
							eval_run_id?: string | null;
							/** The source eval agent. */
							eval_agent_id?: string | null;
							/** The specific version of the eval agent that was frozen. */
							eval_agent_version_id?: string | null;
							/** The ordering position of this agent within the run's agent roster. */
							position?: number | null;
							/** Machine-readable key identifying this agent in the run. */
							key?: string | null;
							/** Human-readable name of the agent at snapshot time. */
							name?: string | null;
							/** Scoring modality for this agent. One of `text` or `audio`. */
							modality?: string | null;
							/** The system prompt used by the judge, frozen at submission time. */
							system_prompt_md?: string | null;
							/** The evaluation prompt, frozen at submission time. */
							prompt_md?: string | null;
							/** Version identifier for the prompt. */
							prompt_version?: string | null;
							/** The scoring levels defined for this agent, frozen at submission time. */
							levels?: Array<{
								/** Machine-readable key for this level. */
								level_key?: string | null;
								/** Human-readable label for this level. */
								label?: string | null;
								/** Description of what qualifies a call for this level. */
								prompt_md?: string | null;
								/** Optional display color for this level. */
								color?: string | null;
							}> | null;
							/** Level keys that are considered a passing result, frozen at submission time. */
							target_level_keys?: Array<string> | null;
							/** Relative weight of this agent in the overall score, 0-100. */
							weight?: number | null;
							/** ISO 8601 timestamp when this snapshot was created. */
							created_at?: string | null;
					  }>
					| {
							object?: string | null;
							data?: Array<{
								id?: string | null;
								org_id?: string | null;
								eval_run_id?: string | null;
								eval_agent_id?: string | null;
								eval_agent_version_id?: string | null;
								position?: number | null;
								key?: string | null;
								name?: string | null;
								modality?: string | null;
								system_prompt_md?: string | null;
								prompt_md?: string | null;
								prompt_version?: string | null;
								levels?: Array<{
									level_key?: string | null;
									label?: string | null;
									prompt_md?: string | null;
									color?: string | null;
								}> | null;
								target_level_keys?: Array<string> | null;
								weight?: number | null;
								created_at?: string | null;
							}> | null;
							has_more?: boolean | null;
							next_cursor?: BlandaiJsonValue | null;
					  }
			  )
			| null;
		/** Always `false`. All snapshots are returned in a single page. */
		has_more?: boolean | null;
		/** Always `null`. */
		next_cursor?: BlandaiJsonValue | null;
		errors?: BlandaiJsonValue | null;
	};
	'evalRuns.listCallResults': {
		/** Always `"list"`. */
		object?: string | null;
		/** The list of call result objects. */
		data?:
			| (
					| Array<{
							/** Unique identifier for this call result. */
							id?: string | null;
							/** The organization that owns this result. */
							org_id?: string | null;
							/** The eval run this result belongs to. */
							eval_run_id?: string | null;
							/** The ID of the call that was scored. */
							call_id?: string | null;
							/** Display name of the call, if available. */
							call_display_name?: string | null;
							/** ISO 8601 timestamp when the call started. */
							call_started_at?: string | null;
							/** Duration of the call in seconds. */
							call_duration_seconds?: number | null;
							/** Which party ended the call. */
							call_ended_by?: string | null;
							/** Reference to the transcript snapshot used for scoring. */
							transcript_snapshot_ref?: string | null;
							/** ISO 8601 timestamp when the transcript snapshot expires. */
							transcript_snapshot_expires_at?: string | null;
							/** Status of this call's evaluation. One of `PENDING`, `QUEUED`, `RUNNING`, `COMPLETE`, `FAILED`, `INSUFFICIENT_EVIDENCE`. */
							status?: string | null;
							/** ISO 8601 timestamp when scoring started for this call. */
							started_at?: string | null;
							/** ISO 8601 timestamp when scoring completed for this call. */
							completed_at?: string | null;
							/** Overall weighted score for this call, normalized 0-100. */
							overall_score_normalized_0_100?: number | null;
							/** Text-modality score for this call, normalized 0-100. */
							text_score_normalized_0_100?: number | null;
							/** Audio-modality score for this call, normalized 0-100. */
							audio_score_normalized_0_100?: number | null;
							/** Number of agent evaluations that failed for this call. */
							failed_agent_count?: number | null;
							/** Number of agent evaluations that returned insufficient evidence for this call. */
							insufficient_evidence_agent_count?: number | null;
							/** Per-agent verdicts for this call. Populated only when `include_agent_results=true`; otherwise an empty array. See [List Agent Results](https://docs.bland.ai/api-v1/get/evals-runs-id-agent-results) for the full field reference. */
							agent_results?: Array<Record<string, BlandaiJsonValue>> | null;
							/** ISO 8601 timestamp when this call result was created. */
							created_at?: string | null;
					  }>
					| {
							object?: string | null;
							data?: Array<{
								id?: string | null;
								org_id?: string | null;
								eval_run_id?: string | null;
								call_id?: string | null;
								call_display_name?: string | null;
								call_started_at?: string | null;
								call_duration_seconds?: number | null;
								call_ended_by?: string | null;
								transcript_snapshot_ref?: string | null;
								transcript_snapshot_expires_at?: string | null;
								status?: string | null;
								started_at?: string | null;
								completed_at?: string | null;
								overall_score_normalized_0_100?: number | null;
								text_score_normalized_0_100?: number | null;
								audio_score_normalized_0_100?: BlandaiJsonValue | null;
								failed_agent_count?: number | null;
								insufficient_evidence_agent_count?: number | null;
								agent_results?: Array<BlandaiJsonValue> | null;
								created_at?: string | null;
							}> | null;
							has_more?: boolean | null;
							next_cursor?: string | null;
					  }
			  )
			| null;
		/** Whether more results exist beyond this page. */
		has_more?: boolean | null;
		/** Cursor to use in `starting_after` to retrieve the next page, or `null` if there are no more results. */
		next_cursor?: string | null;
		/** The eval run's current status. */
		run_status?: string | null;
		/** Total number of calls resolved for the run. */
		run_resolved_call_count?: number | null;
		errors?: BlandaiJsonValue | null;
	};
	'evalTemplates.create': {
		/** Unique identifier (UUID) for the new template. */
		id?: string | null;
		/** UUID of the organization that owns this template. */
		org_id?: string | null;
		/** Short key used to reference the template. */
		key?: string | null;
		/** Display name of the template. */
		name?: string | null;
		/** Description of the template, or `null`. */
		description?: string | null;
		/** Category of the template, or `null`. */
		category?: string | null;
		/** Evaluation modality. Either `text` or `audio`. */
		modality?: string | null;
		/** System prompt for the eval agent, in Markdown. */
		system_prompt_md?: string | null;
		/** Evaluation prompt, in Markdown. */
		prompt_md?: string | null;
		/** Ordered scoring levels. */
		levels?: Array<BlandaiJsonValue> | null;
		/** Array of `level_key` strings that represent the passing threshold. */
		target_level_keys?: Array<BlandaiJsonValue> | null;
		/** Access scope. One of `private`, `org`, or `public`. */
		visibility?: string | null;
		/** UUID of the eval agent this template was snapshotted from, or `null`. */
		source_agent_id?: string | null;
		/** UUID of the specific version snapshotted, or `null`. */
		source_version_id?: string | null;
		/** UUID of the user who created the template, or `null`. */
		created_by?: string | null;
		/** ISO 8601 timestamp of when the template was created. */
		created_at?: string | null;
		/** ISO 8601 timestamp of when the template was last updated. */
		updated_at?: string | null;
		data?: {
			id?: string | null;
			org_id?: string | null;
			key?: string | null;
			name?: string | null;
			description?: string | null;
			category?: string | null;
			modality?: string | null;
			system_prompt_md?: string | null;
			prompt_md?: string | null;
			levels?: Array<{
				level_key?: string | null;
				label?: string | null;
				prompt_md?: string | null;
				color?: string | null;
			}> | null;
			target_level_keys?: Array<string> | null;
			visibility?: string | null;
			source_agent_id?: BlandaiJsonValue | null;
			source_version_id?: BlandaiJsonValue | null;
			created_by?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		errors?: BlandaiJsonValue | null;
	};
	'evalTemplates.delete': {
		/** Bland accepted the call; it answered with no body. */
		success: true;
	};
	'evalTemplates.get': {
		/** Unique identifier (UUID) for the template. */
		id?: string | null;
		/** UUID of the organization that owns this template. */
		org_id?: string | null;
		/** Short key used to reference the template. */
		key?: string | null;
		/** Display name of the template. */
		name?: string | null;
		/** Description of the template, or `null`. */
		description?: string | null;
		/** Category of the template, or `null`. */
		category?: string | null;
		/** Evaluation modality. Either `text` or `audio`. */
		modality?: string | null;
		/** System prompt for the eval agent, in Markdown. */
		system_prompt_md?: string | null;
		/** Evaluation prompt, in Markdown. */
		prompt_md?: string | null;
		/** Ordered scoring levels. */
		levels?: Array<{
			/** Short identifier for the level, 1-64 characters. */
			level_key?: string | null;
			/** Display label for the level, 1-80 characters. */
			label?: string | null;
			/** Prompt describing this level's criteria, in Markdown. */
			prompt_md?: string | null;
			/** Optional display color. One of `rose`, `amber`, `gold`, `emerald`, `blue`, `indigo`, `violet`, or `fog`. */
			color?: string | null;
		}> | null;
		/** Array of `level_key` strings that represent the passing threshold. */
		target_level_keys?: Array<BlandaiJsonValue> | null;
		/** Access scope. One of `private`, `org`, or `public`. */
		visibility?: string | null;
		/** UUID of the eval agent this template was snapshotted from, or `null`. */
		source_agent_id?: string | null;
		/** UUID of the specific version snapshotted, or `null`. */
		source_version_id?: string | null;
		/** UUID of the user who created the template, or `null`. */
		created_by?: string | null;
		/** ISO 8601 timestamp of when the template was created. */
		created_at?: string | null;
		/** ISO 8601 timestamp of when the template was last updated. */
		updated_at?: string | null;
		data?: {
			id?: string | null;
			org_id?: string | null;
			key?: string | null;
			name?: string | null;
			description?: string | null;
			category?: string | null;
			modality?: string | null;
			system_prompt_md?: string | null;
			prompt_md?: string | null;
			levels?: Array<{
				level_key?: string | null;
				label?: string | null;
				prompt_md?: string | null;
				color?: string | null;
			}> | null;
			target_level_keys?: Array<string> | null;
			visibility?: string | null;
			source_agent_id?: BlandaiJsonValue | null;
			source_version_id?: BlandaiJsonValue | null;
			created_by?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		errors?: BlandaiJsonValue | null;
	};
	'evalTemplates.list': {
		/** Always `list`. */
		object?: string | null;
		/** Array of user template summary objects. */
		data?:
			| (
					| Array<{
							/** Unique identifier (UUID) for the template. */
							id?: string | null;
							/** Short key used to reference the template. */
							key?: string | null;
							/** Display name of the template. */
							name?: string | null;
							/** Description of the template, or `null`. */
							description?: string | null;
							/** Category of the template, or `null`. */
							category?: string | null;
							/** Evaluation modality. Either `text` or `audio`. */
							modality?: string | null;
							/** Who can access this template. One of `private`, `org`, or `public`. */
							visibility?: string | null;
							/** Number of scoring levels defined on this template. */
							level_count?: number | null;
							/** UUID of the eval agent this template was snapshotted from, or `null`. */
							source_agent_id?: string | null;
							/** UUID of the user who created the template, or `null`. */
							created_by?: string | null;
							/** ISO 8601 timestamp of when the template was created. */
							created_at?: string | null;
							/** ISO 8601 timestamp of when the template was last updated. */
							updated_at?: string | null;
					  }>
					| {
							object?: string | null;
							data?: Array<{
								id?: string | null;
								key?: string | null;
								name?: string | null;
								description?: string | null;
								category?: string | null;
								modality?: string | null;
								visibility?: string | null;
								level_count?: number | null;
								source_agent_id?: string | null;
								created_by?: string | null;
								created_at?: string | null;
								updated_at?: string | null;
							}> | null;
							has_more?: boolean | null;
							next_cursor?: BlandaiJsonValue | null;
					  }
			  )
			| null;
		/** Whether additional results exist beyond this page. */
		has_more?: boolean | null;
		/** Cursor to pass as `starting_after` to fetch the next page, or `null` when there are no more results. */
		next_cursor?: string | null;
		errors?: BlandaiJsonValue | null;
	};
	'evalTemplates.update': {
		/** Unique identifier (UUID) for the template. */
		id?: string | null;
		/** UUID of the organization that owns this template. */
		org_id?: string | null;
		/** Short key used to reference the template. */
		key?: string | null;
		/** Display name of the template. */
		name?: string | null;
		/** Description of the template, or `null`. */
		description?: string | null;
		/** Category of the template, or `null`. */
		category?: string | null;
		/** Evaluation modality. Either `text` or `audio`. */
		modality?: string | null;
		/** System prompt for the eval agent, in Markdown. */
		system_prompt_md?: string | null;
		/** Evaluation prompt, in Markdown. */
		prompt_md?: string | null;
		/** Ordered scoring levels. */
		levels?: Array<{
			/** Short identifier for the level, 1-64 characters. */
			level_key?: string | null;
			/** Display label for the level, 1-80 characters. */
			label?: string | null;
			/** Prompt describing this level's criteria, in Markdown. */
			prompt_md?: string | null;
			/** Optional display color. One of `rose`, `amber`, `gold`, `emerald`, `blue`, `indigo`, `violet`, or `fog`. */
			color?: string | null;
		}> | null;
		/** Array of `level_key` strings that represent the passing threshold. */
		target_level_keys?: Array<BlandaiJsonValue> | null;
		/** Access scope. One of `private`, `org`, or `public`. */
		visibility?: string | null;
		/** UUID of the eval agent this template was snapshotted from, or `null`. */
		source_agent_id?: string | null;
		/** UUID of the specific version snapshotted, or `null`. */
		source_version_id?: string | null;
		/** UUID of the user who created the template, or `null`. */
		created_by?: string | null;
		/** ISO 8601 timestamp of when the template was created. */
		created_at?: string | null;
		/** ISO 8601 timestamp of when the template was last updated. */
		updated_at?: string | null;
		data?: {
			id?: string | null;
			org_id?: string | null;
			key?: string | null;
			name?: string | null;
			description?: string | null;
			category?: string | null;
			modality?: string | null;
			system_prompt_md?: string | null;
			prompt_md?: string | null;
			levels?: Array<{
				level_key?: string | null;
				label?: string | null;
				prompt_md?: string | null;
				color?: string | null;
			}> | null;
			target_level_keys?: Array<string> | null;
			visibility?: string | null;
			source_agent_id?: BlandaiJsonValue | null;
			source_version_id?: BlandaiJsonValue | null;
			created_by?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		errors?: BlandaiJsonValue | null;
	};
	'guardRails.create': {
		/** The created guard rail object containing `id`, `org_id`, `type`, `name`, `description`, `prompt`, `config`, `attachments`, `created_at`, and `updated_at`. */
		data?: {
			id?: string | null;
			org_id?: string | null;
			type?: string | null;
			name?: BlandaiJsonValue | null;
			description?: BlandaiJsonValue | null;
			prompt?: BlandaiJsonValue | null;
			config?: {
				end_seconds?: number | null;
			} | null;
			attachments?: Array<{
				source_type?: string | null;
				source_id?: string | null;
				actions?: Array<{
					type?: string | null;
				}> | null;
			}> | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		/** Any errors that occurred (null if none). */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'guardRails.delete': {
		/** Bland accepted the call; it answered with no body. */
		success: true;
	};
	'guardRails.get': {
		/** The guard rail object. */
		data?: {
			/** Unique identifier for the guard rail. */
			id?: string | null;
			/** Organization ID that owns this guard rail. */
			org_id?: string | null;
			/** Type of guard rail. One of: `tcpa:ai_disclosure`, `tcpa:recording_disclosure`, `tcpa:self_introduction`, `tcpa:opt_out`, or `custom`. */
			type?: string | null;
			/** Name of the guard rail (for custom guard rails). */
			name?: string | null;
			/** Description of the guard rail (for custom guard rails). */
			description?: string | null;
			/** Detection prompt (only for custom guard rails). */
			prompt?: string | null;
			/** Configuration object. For TCPA time-based guard rails, contains `end_seconds`. */
			config?: Record<string, BlandaiJsonValue> | null;
			/** Array of sources this guard rail is attached to. Each attachment contains `source_type` (`PERSONA`, `PATHWAY`, or `INBOUND`), `source_id`, and `actions`. */
			attachments?: Array<{
				source_type?: string | null;
				source_id?: string | null;
				actions?: Array<{
					type?: string | null;
					config?: {
						phone_number?: string | null;
					} | null;
				}> | null;
			}> | null;
			/** ISO 8601 timestamp of when the guard rail was created. */
			created_at?: string | null;
			/** ISO 8601 timestamp of when the guard rail was last modified. */
			updated_at?: string | null;
		} | null;
		/** Any errors that occurred (null if none). */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'guardRails.list': {
		/** Array of guard rail objects. */
		data?: Array<{
			/** Unique identifier for the guard rail. */
			id?: string | null;
			/** Organization ID that owns this guard rail. */
			org_id?: string | null;
			/** Type of guard rail. One of: `tcpa:ai_disclosure`, `tcpa:recording_disclosure`, `tcpa:self_introduction`, `tcpa:opt_out`, or `custom`. */
			type?: string | null;
			/** Name of the guard rail (for custom guard rails). */
			name?: string | null;
			/** Description of the guard rail (for custom guard rails). */
			description?: string | null;
			/** Detection prompt (only for custom guard rails). */
			prompt?: string | null;
			/** Configuration object. For TCPA time-based guard rails, contains `end_seconds`. */
			config?: {
				end_seconds?: number | null;
			} | null;
			/** Array of sources this guard rail is attached to. Each attachment contains `source_type` (`PERSONA`, `PATHWAY`, or `INBOUND`), `source_id`, and `actions`. */
			attachments?: Array<{
				source_type?: string | null;
				source_id?: string | null;
				actions?: Array<{
					type?: string | null;
					config?: {
						phone_number?: string | null;
					} | null;
				}> | null;
			}> | null;
			/** ISO 8601 timestamp of when the guard rail was created. */
			created_at?: string | null;
			/** ISO 8601 timestamp of when the guard rail was last modified. */
			updated_at?: string | null;
		}> | null;
		/** Any errors that occurred (null if none). */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'guardRails.update': {
		/** The updated guard rail object containing `id`, `org_id`, `type`, `name`, `description`, `prompt`, `config`, `attachments`, `created_at`, and `updated_at`. */
		data?: {
			id?: string | null;
			org_id?: string | null;
			type?: string | null;
			name?: BlandaiJsonValue | null;
			description?: BlandaiJsonValue | null;
			prompt?: BlandaiJsonValue | null;
			config?: {
				end_seconds?: number | null;
			} | null;
			attachments?: Array<{
				source_type?: string | null;
				source_id?: string | null;
				actions?: Array<{
					type?: string | null;
				}> | null;
			}> | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		/** Any errors that occurred (null if none). */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'knowledge.chat': {
		/** Chat response with contextual information. */
		data?: {
			/** The AI-generated response based on the knowledge base item content. */
			response?: string | null;
			/** Additional context information used to generate the response. */
			context?: string | null;
			/** Array of source documents that were used to generate the response. */
			sources?: Array<{
				/** Unique identifier of the source document. */
				id?: string | null;
				/** Relevant content from the source document. */
				content?: string | null;
				/** Additional metadata about the source document. */
				metadata?: {
					document_type?: string | null;
					section?: string | null;
					last_updated?: string | null;
				} | null;
			}> | null;
		} | null;
		/** Will be `null` on successful query. */
		errors?: BlandaiJsonValue | null;
	};
	'knowledge.createSuggestion': {
		/** Creation confirmation and suggestion details. */
		data?: {
			/** Always `true` when the suggestion is successfully created. */
			success?: boolean | null;
			/** Confirmation message about the suggestion creation. */
			message?: string | null;
			/** The created suggestion object. */
			suggestion?: {
				/** Unique identifier for the suggestion. */
				id?: string | null;
				/** The ID of the knowledge base item this suggestion belongs to. */
				knowledge_base_id?: string | null;
				/** The question part of the suggestion. */
				question?: string | null;
				/** The answer part of the suggestion. */
				answer?: string | null;
				/** ISO timestamp of creation. */
				created_at?: string | null;
				/** ISO timestamp of last update. */
				updated_at?: string | null;
			} | null;
		} | null;
		/** Will be `null` on successful creation. */
		errors?: BlandaiJsonValue | null;
	};
	'knowledge.delete': {
		/** Deletion confirmation object. */
		data?: {
			/** Always `true` when the deletion is successful. */
			success?: boolean | null;
			/** Confirmation message about the deletion. */
			message?: string | null;
			/** The ID of the deleted knowledge base item. */
			knowledge_base_id?: string | null;
		} | null;
		/** Will be `null` on successful deletion. */
		errors?: BlandaiJsonValue | null;
	};
	'knowledge.discoverUrls': {
		/** Discovered URLs and sitemap information. */
		data?: {
			/** Array of discovered URLs from the website's sitemap. */
			urls?: Array<string> | null;
			/** The sitemap URL that was found and processed (if any). */
			sitemap_url?: string | null;
		} | null;
		/** Will be `null` on successful discovery. */
		errors?: BlandaiJsonValue | null;
	};
	'knowledge.get': {
		/** The knowledge base item object. */
		data?: {
			/** Unique identifier for the knowledge base item. */
			id?: string | null;
			/** Name of the knowledge base item. */
			name?: string | null;
			/** Description of the knowledge base item (if provided). */
			description?: string | null;
			/** Current status: `"PROCESSING"`, `"COMPLETED"`, `"FAILED"`, or `"DELETED"`. */
			status?: string | null;
			/** Type of knowledge base item: `"FILE"`, `"WEB_SCRAPE"`, or `"TEXT"`. */
			type?: string | null;
			/** Source URLs for web scrape type (comma-separated). */
			source_urls?: string | null;
			/** Base URL for web scrape type. */
			base_url?: string | null;
			/** ISO timestamp of creation. */
			created_at?: string | null;
			/** ISO timestamp of last update. */
			updated_at?: string | null;
			/** Error message if status is `"FAILED"`. */
			error_message?: string | null;
			/** File information for file-type knowledge base items. */
			file?: {
				/** Original filename. */
				file_name?: string | null;
				/** File size in bytes. */
				file_size?: number | null;
				/** MIME type of the file. */
				file_type?: string | null;
			} | null;
		} | null;
		/** Will be `null` on successful request. */
		errors?: BlandaiJsonValue | null;
	};
	'knowledge.learn': {
		/** The created knowledge base item object. */
		data?: {
			/** Unique identifier for the knowledge base item. */
			id?: string | null;
			/** Name of the knowledge base item. */
			name?: string | null;
			/** Description of the knowledge base item (if provided). */
			description?: string | null;
			/** Current status: `"PROCESSING"`, `"COMPLETED"`, `"FAILED"`, or `"DELETED"`. */
			status?: string | null;
			/** Will be `"FILE"` for file-based knowledge base items. */
			type?: string | null;
			/** ISO timestamp of creation. */
			created_at?: string | null;
			/** ISO timestamp of last update. */
			updated_at?: string | null;
			/** Error message if status is `"FAILED"`. */
			error_message?: string | null;
			/** File information for the uploaded file. */
			file?: {
				/** Original filename. */
				file_name?: string | null;
				/** File size in bytes. */
				file_size?: number | null;
				/** MIME type of the file. */
				file_type?: string | null;
			} | null;
			/** Source URLs that were scraped (comma-separated). */
			source_urls?: string | null;
			/** Base URL derived from the provided URLs. */
			base_url?: string | null;
		} | null;
		/** Will be `null` on successful creation. */
		errors?: BlandaiJsonValue | null;
	};
	'knowledge.list': {
		/** Paginated list of knowledge base items. */
		data?: {
			/** Array of knowledge base item objects. */
			kbs?: Array<{
				/** Unique identifier for the knowledge base item. */
				id?: string | null;
				/** Name of the knowledge base item. */
				name?: string | null;
				/** Description of the knowledge base item (if provided). */
				description?: string | null;
				/** Current status: `"PROCESSING"`, `"COMPLETED"`, `"FAILED"`, or `"DELETED"`. */
				status?: string | null;
				/** Type of knowledge base item: `"FILE"`, `"WEB_SCRAPE"`, or `"TEXT"`. */
				type?: string | null;
				/** Source URLs for web scrape type (comma-separated). */
				source_urls?: string | null;
				/** Base URL for web scrape type. */
				base_url?: string | null;
				/** ISO timestamp of creation. */
				created_at?: string | null;
				/** ISO timestamp of last update. */
				updated_at?: string | null;
				/** Error message if status is `"FAILED"`. */
				error_message?: string | null;
				/** File information for file-type knowledge base items. */
				file?: {
					/** Original filename. */
					file_name?: string | null;
					/** File size in bytes. */
					file_size?: number | null;
					/** MIME type of the file. */
					file_type?: string | null;
				} | null;
			}> | null;
			/** Total number of knowledge base items in the organization. */
			total?: number | null;
		} | null;
		/** Will be `null` on successful request. */
		errors?: BlandaiJsonValue | null;
	};
	'knowledge.update': {
		/** The updated knowledge base item object. */
		data?: {
			/** Unique identifier for the knowledge base item. */
			id?: string | null;
			/** Updated name of the knowledge base item. */
			name?: string | null;
			/** Updated description of the knowledge base item. */
			description?: string | null;
			/** Current status: `"PROCESSING"`, `"COMPLETED"`, `"FAILED"`, or `"DELETED"`. */
			status?: string | null;
			/** Type of knowledge base item: `"FILE"`, `"WEB_SCRAPE"`, or `"TEXT"`. */
			type?: string | null;
			/** Source URLs for web scrape type (comma-separated). */
			source_urls?: string | null;
			/** Base URL for web scrape type. */
			base_url?: string | null;
			/** ISO timestamp of creation. */
			created_at?: string | null;
			/** ISO timestamp of last update. */
			updated_at?: string | null;
			/** Error message if status is `"FAILED"`. */
			error_message?: string | null;
			/** File information for file-type knowledge base items. */
			file?: {
				/** Original filename. */
				file_name?: string | null;
				/** File size in bytes. */
				file_size?: number | null;
				/** MIME type of the file. */
				file_type?: string | null;
			} | null;
		} | null;
		/** Will be `null` on successful update. */
		errors?: BlandaiJsonValue | null;
	};
	'memory.addCall': {
		/** Response data confirming call addition. */
		data?: {
			/** Success message confirming call was added to memory. */
			message?: string | null;
			/** Information about the call that was added. */
			call?: {
				/** The call identifier that was added. */
				call_id?: string | null;
				/** The memory identifier the call was added to. */
				memory_id?: string | null;
			} | null;
		} | null;
		/** Error array (null on success). */
		errors?: BlandaiJsonValue | null;
	};
	'memory.addUser': {
		/** Response data confirming user addition. */
		data?: {
			/** Success message confirming user was added to memory. */
			message?: string | null;
			/** The user object that was added to the memory. */
			user?: {
				/** Unique identifier for the user entry in the memory. */
				id?: string | null;
				/** The memory identifier this user was added to. */
				memory_id?: string | null;
				/** The phone number that was added. */
				phone_number?: string | null;
				/** The metadata text associated with this user. */
				metadata?: string | null;
				/** The summary text for this user. */
				summary?: string | null;
				/** ISO timestamp when this user was added to the memory. */
				created_at?: string | null;
				/** Number of calls associated with this user. */
				call_count?: number | null;
				/** ISO timestamp of the most recent call, or null if no calls yet. */
				last_call_at?: string | null;
			} | null;
		} | null;
		/** Error array (null on success). */
		errors?: BlandaiJsonValue | null;
		phone_number?: string | null;
		metadata?: string | null;
		summary?: string | null;
	};
	'memory.create': {
		/** The created memory object. */
		data?: {
			/** Unique identifier for the newly created memory. */
			id?: string | null;
			/** ISO timestamp when the memory was created. */
			created_at?: string | null;
			/** Unique identifier for the user who owns the memory. */
			user_id?: string | null;
			/** Name of the created memory. */
			name?: string | null;
			/** Duration setting for the memory (null indicates no duration limit). */
			memory_duration?: BlandaiJsonValue | null;
		} | null;
		/** Error array (null on success). */
		errors?: BlandaiJsonValue | null;
	};
	'memory.delete': {
		/** Response data confirming memory deletion. */
		data?: {
			/** Success message confirming memory was deleted. */
			message?: string | null;
		} | null;
		/** Error array (null on success). */
		errors?: BlandaiJsonValue | null;
	};
	'memory.get': {
		/** Detailed memory data organized by users. */
		data?: {
			/** Unique identifier for the memory. */
			memory_id?: string | null;
			/** Name of the memory. */
			name?: string | null;
			/** ISO timestamp when the memory was created. */
			created_at?: string | null;
			/** Array of user objects with their associated data. */
			users?: Array<{
				/** The phone number associated with this memory entry. */
				phone_number?: string | null;
				/** ISO timestamp when this user was added to the memory. */
				created_at?: string | null;
				/** Total number of calls with this phone number. */
				call_count?: number | null;
				/** Custom metadata text associated with this phone number. */
				metadata?: string | null;
				/** ISO timestamp of the most recent call with this phone number, or null if no calls yet. */
				last_call_at?: string | null;
				/** AI-generated summary of interactions with this phone number. */
				summary?: string | null;
			}> | null;
		} | null;
		errors?: BlandaiJsonValue | null;
	};
	'memory.getContext': {
		/** The memory context object. */
		data?: {
			/** The contact ID this memory belongs to. */
			contact_id?: string | null;
			/** Array of recent messages from the sliding window (cross-channel). */
			recentMessages?: Array<{
				/** Message role: "user" or "assistant". */
				role?: string | null;
				/** Message content. */
				content?: string | null;
				/** Channel the message came from: "call" or "sms". */
				channel?: string | null;
				/** ISO timestamp when the message was recorded. */
				timestamp?: string | null;
			}> | null;
			/** Rolling summary of interactions with this contact. */
			summary?: string | null;
			/** Structured facts about the contact (key-value pairs). */
			contactFacts?: {
				name?: string | null;
				phone?: string | null;
				preferred_contact?: string | null;
				timezone?: string | null;
			} | null;
			/** Array of extracted entities associated with this contact. */
			entities?: Array<{
				entity_type?: string | null;
				entity_id?: string | null;
				facts?: {
					order_number?: string | null;
					status?: string | null;
					carrier?: string | null;
					expected_delivery?: string | null;
				} | null;
				status?: string | null;
				last_discussed_at?: string | null;
				notes?: BlandaiJsonValue | null;
			}> | null;
			/** Array of open items or pending tasks for this contact. */
			openItems?: Array<{
				type?: string | null;
				description?: string | null;
				created_at?: string | null;
				priority?: string | null;
				related_to?: {
					entity_type?: string | null;
					entity_id?: string | null;
				} | null;
			}> | null;
		} | null;
		/** Error array (null on success). */
		errors?: BlandaiJsonValue | null;
	};
	'memory.getUser': {
		/** User memory data. */
		data?: {
			/** Custom metadata text associated with this user's memory entry. */
			metadata?: string | null;
			/** AI-generated summary of interactions with this user. */
			summary?: string | null;
			/** ISO timestamp of the most recent call with this user. */
			last_call_at?: string | null;
			/** Total number of calls with this user. */
			call_count?: number | null;
			/** Array of call objects associated with this user. */
			calls?: Array<{
				/** Unique identifier for the call. */
				c_id?: string | null;
				/** ISO timestamp when the call was made. */
				created_at?: string | null;
				/** AI-generated summary of this specific call. */
				summary?: string | null;
				/** Who answered the call (e.g., "human", "ai"). */
				answered_by?: string | null;
				/** Call duration in minutes. */
				call_length?: number | null;
				/** Whether this was an inbound call (true) or outbound call (false). */
				inbound?: boolean | null;
			}> | null;
		} | null;
		/** Error array (null on success). */
		errors?: BlandaiJsonValue | null;
	};
	'memory.list': {
		/** Response data containing memories array. */
		data?: {
			/** Array of memory objects. */
			memories?: Array<{
				/** Unique identifier for the memory. */
				id?: string | null;
				/** Name of the memory. */
				name?: string | null;
				/** ISO timestamp when the memory was created. */
				created_at?: string | null;
				/** User ID that owns this memory. */
				user_id?: string | null;
				/** Memory duration setting (currently null). */
				memory_duration?: BlandaiJsonValue | null;
			}> | null;
		} | null;
		errors?: BlandaiJsonValue | null;
	};
	'memory.listChanges': {
		/** Memory changes data. */
		data?: {
			/** The memory context at the start of the interaction. */
			initial_memory?: {
				summary?: string | null;
				facts?: {
					name?: string | null;
				} | null;
			} | null;
			/** Changes made to memory during the interaction. */
			changes?: {
				summary?: string | null;
				facts?: {
					name?: string | null;
					plan?: string | null;
					order_id?: string | null;
				} | null;
			} | null;
			/** Historical record of memory updates. */
			memory_history?: Array<{
				timestamp?: string | null;
				type?: string | null;
				value?: string | null;
			}> | null;
		} | null;
		/** Error array (null on success). */
		errors?: BlandaiJsonValue | null;
	};
	'memory.removeCall': {
		/** Response data confirming call removal and updated summary. */
		data?: {
			/** Success message confirming call was removed and summary updated. */
			message?: string | null;
			/** The updated AI-generated summary for the user after call removal. */
			summary?: string | null;
			/** The updated call count for the user after removal. */
			call_count?: number | null;
		} | null;
		/** Error array (null on success). */
		errors?: BlandaiJsonValue | null;
	};
	'memory.removeUser': {
		/** Response data confirming user removal. */
		data?: {
			/** Success message confirming user was removed from memory. */
			message?: string | null;
		} | null;
		/** Error array (null on success). */
		errors?: BlandaiJsonValue | null;
	};
	'memory.searchUserCalls': {
		/** Array of call objects for this user within the memory. */
		data?: Array<{
			/** Unique identifier for the call. */
			c_id?: string | null;
			/** ISO timestamp when the call was made. */
			created_at?: string | null;
			/** AI-generated summary of this specific call. */
			summary?: string | null;
			/** Who answered the call (e.g., "human", "ai"). */
			answered_by?: string | null;
			/** Call duration in minutes. */
			call_length?: number | null;
			/** Whether this was an inbound call (true) or outbound call (false). */
			inbound?: boolean | null;
		}> | null;
		/** Error array (null on success). */
		errors?: BlandaiJsonValue | null;
	};
	'memory.setEnabled': {
		/** Success response data. */
		data?: {
			/** Success message. */
			message?: string | null;
		} | null;
		/** Error array (null on success). */
		errors?: Array<{
			error?: string | null;
			message?: string | null;
		}> | null;
	};
	'memory.update': {
		/** The updated memory object. */
		data?: {
			/** Unique identifier for the memory. */
			id?: string | null;
			/** Updated name of the memory. */
			name?: string | null;
			/** ISO timestamp when the memory was originally created. */
			created_at?: string | null;
			/** Unique identifier for the organization that owns the memory. */
			user_id?: string | null;
			/** Currently under development. */
			memory_duration?: number | null;
		} | null;
		/** Error array (null on success). */
		errors?: BlandaiJsonValue | null;
	};
	'memory.updateUser': {
		/** Response data confirming user update. */
		data?: {
			/** Success message confirming user memory data was updated. */
			message?: string | null;
			/** The updated user object. */
			user?: {
				/** Unique identifier for the user entry in the memory. */
				id?: string | null;
				/** The memory identifier this user belongs to. */
				memory_id?: string | null;
				/** The phone number that was updated. */
				phone_number?: string | null;
				/** The updated metadata text associated with this user. */
				metadata?: string | null;
				/** The updated summary text for this user. */
				summary?: string | null;
				/** ISO timestamp when this user was originally added to the memory. */
				created_at?: string | null;
				/** Number of calls associated with this user. */
				call_count?: number | null;
				/** ISO timestamp of the most recent call, or null if no calls yet. */
				last_call_at?: string | null;
			} | null;
		} | null;
		/** Error array (null on success). */
		errors?: BlandaiJsonValue | null;
	};
	'migrationSplits.delete': {
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** Always `true` on success. */
			deleted?: boolean | null;
		} | null;
	};
	'migrationSplits.get': {
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** The pathway's split, or `null` when it has none. */
			migration_split?: {
				/** The agent that receives the split traffic. */
				agent_id?: string | null;
				/** Percentage of the pathway's traffic sent to the agent, `0` to `100`. */
				v2_percentage?: number | null;
				/** `honor` (the request's call settings win) or `agent_owned` (the agent's settings win). See [Set Migration Split](https://docs.bland.ai/api-v1/put/convo-pathway-id-migration-split). */
				request_policy?: string | null;
				/** ISO 8601 timestamp of the last change. */
				updated_at?: string | null;
				/** ID of the rollout that is moving this pathway's share, or `null` when no rollout is in progress. A paused rollout still counts as in progress. While it is set, a [Set Migration Split](https://docs.bland.ai/api-v1/put/convo-pathway-id-migration-split) request with a share above `0` returns `409… */
				rollout_id?: string | null;
			} | null;
		} | null;
	};
	'migrationSplits.set': {
		/** `null` on success, or a list of error objects if the request failed. Returns `409 SOURCE_CHANGED` and writes nothing if a number bound to the pathway changed while the request ran, for example because another request attached it to an agent. Retry it. */
		errors?: Array<{
			error?: string | null;
			message?: string | null;
		}> | null;
		data?: {
			/** The split as saved. */
			migration_split?: {
				/** The agent that receives the split traffic. */
				agent_id?: string | null;
				/** Percentage of the pathway's traffic sent to the agent. */
				v2_percentage?: number | null;
				/** `honor` or `agent_owned`. */
				request_policy?: string | null;
				/** ISO 8601 timestamp of the last change. */
				updated_at?: string | null;
				/** Always `null` here, because a share that a rollout moves can't be set with this endpoint. */
				rollout_id?: string | null;
			} | null;
		} | null;
		agent_id?: string | null;
		v2_percentage?: number | null;
		request_policy?: string | null;
	};
	'migrationSplits.updatePolicy': {
		/** `null` on success, or a list of error objects if the request failed. Returns `404 NOT_FOUND` when the pathway has no split. Create one with [Set Migration Split](https://docs.bland.ai/api-v1/put/convo-pathway-id-migration-split). */
		errors?: Array<{
			error?: string | null;
			message?: string | null;
		}> | null;
		data?: {
			/** The split after the change. */
			migration_split?: {
				/** The agent that receives the split traffic. */
				agent_id?: string | null;
				/** Percentage of the pathway's traffic sent to the agent. */
				v2_percentage?: number | null;
				/** The new policy. */
				request_policy?: string | null;
				/** ISO 8601 timestamp of the last change. */
				updated_at?: string | null;
				/** ID of the rollout that is moving this pathway's share, or `null` when no rollout is in progress. */
				rollout_id?: string | null;
			} | null;
		} | null;
		request_policy?: string | null;
	};
	'models.list': {
		/** Always `list`. */
		object?: string | null;
		/** Array of model entries. */
		data?: Array<{
			/** Model identifier, for example `btts-3`. Same value as the `x-model` header on [Synthesize Speech](https://docs.bland.ai/api-v2/post/tts). */
			id?: string | null;
			/** Always `model`. */
			object?: string | null;
			/** Always `0`. Present for OpenAI compatibility. */
			created?: number | null;
			/** Always `bland`. */
			owned_by?: string | null;
			/** Human-readable name. Currently matches `id`. */
			name?: string | null;
			/** Always `text-to-speech`. */
			modality?: string | null;
			/** The model's capabilities manifest. */
			capabilities?: {
				/** Supported audio codecs. Pass one as `audio.encoding`. */
				encodings?: Array<string> | null;
				/** Supported PCM sample rates in Hz. `mulaw` is fixed at 8000 regardless of this list. */
				sample_rates?: Array<number> | null;
				/** Supported byte framings (`raw`, `wav`). */
				containers?: Array<string> | null;
				/** Supported voice controls and their allowed ranges. Each entry is an object with `min` and `max`. */
				controls?: {
					expressiveness?: {
						min?: number | null;
						max?: number | null;
					} | null;
					stability?: {
						min?: number | null;
						max?: number | null;
					} | null;
				} | null;
			} | null;
		}> | null;
	};
	'models.listTts': {
		/** Array of model manifests. */
		models?: Array<{
			/** Model identifier, for example `btts-3`. Same value as the `x-model` header. */
			id?: string | null;
			/** Supported audio codecs. Pass one as `audio.encoding`. */
			encodings?: Array<string> | null;
			/** Supported PCM sample rates in Hz. `mulaw` is fixed at 8000 regardless of this list. */
			sample_rates?: Array<number> | null;
			/** Supported byte framings (`raw`, `wav`). */
			containers?: Array<string> | null;
			/** Supported voice controls and their allowed ranges. Each entry is an object with `min` and `max`. */
			controls?: {
				expressiveness?: {
					min?: number | null;
					max?: number | null;
				} | null;
				stability?: {
					min?: number | null;
					max?: number | null;
				} | null;
			} | null;
		}> | null;
	};
	'models.listVoiceModels': {
		/** Array of available models. */
		models?: Array<{
			/** Engine identifier. Use this to map a voice's `service` field back to its model. */
			model_id?: string | null;
			/** Human-readable name suitable for UI (for example `V1`, `V2`). */
			display_name?: string | null;
			/** Short description of the model's positioning. */
			description?: string | null;
			/** Sample rates the legacy v1 speak endpoints support for this model. */
			sample_rates?: Array<number> | null;
			/** Maximum characters per synthesis request supported by the model. */
			max_characters?: number | null;
			/** Whether [Clone Voice](https://docs.bland.ai/api-v1/post/clone) can produce voices on this model. */
			can_clone?: boolean | null;
			/** Language codes supported for synthesis. */
			languages?: Array<string> | null;
			/** `true` for the model Bland currently recommends for new integrations. */
			is_recommended?: boolean | null;
		}> | null;
	};
	'nodeTests.get': {
		data?: {
			/** Unique identifier for the node test run. */
			id?: string | null;
			/** Organization ID that owns this node test run. */
			org_id?: string | null;
			/** ISO timestamp when the node test run was created. */
			created_at?: string | null;
			/** ISO timestamp when the node test run finished. */
			finished_at?: string | null;
			/** Current status of the node test run. Possible values are <code>"COMPLETED"</code>, <code>"PENDING"</code>, <code>"CANCELLED"</code>, and <code>"ERROR"</code>. */
			status?: string | null;
			/** Identifier of the pathway this node belongs to. */
			pathway_id?: string | null;
			/** Identifier of the node that was tested within the pathway. */
			node_id?: string | null;
			/** Input configuration used for this node test run. */
			input?: {
				/** The instruction or system prompt used when testing the node. */
				prompt?: string | null;
				/** Array of conversation references used as context for the node test. */
				conversations?: Array<{
					/** Unique identifier of a conversation used in the test. */
					id?: string | null;
					/** The type of conversation (for example, <code>"call"</code>). */
					type?: string | null;
				}> | null;
			} | null;
			/** Array of result objects, one per evaluated conversation. */
			result?: Array<{
				/** ID of the conversation this result corresponds to. */
				conversation_id?: string | null;
				/** Total number of generations produced for this conversation during the test run. For example, if I invoke the test with 5 permutations, then this value will be 6, since we need to generate 5 simulations for the permutations and one generation for the original user messages. */
				total_generations?: number | null;
				/** Array of generation batches for this conversation. */
				data?: Array<{
					/** If true, then this result is the original user and agent interaction on the node. */
					is_original?: boolean | null;
					/** If true, then this result is a generation using a permutation/variant of the original user inputs. */
					is_permutation?: boolean | null;
					/** Ordered list of message turns (user/assistant) in this generated interaction. */
					output?: Array<{
						/** Role of the message author (<code>"user"</code> or <code>"assistant"</code>). */
						role?: string | null;
						/** Node identifier associated with this message turn. */
						node_id?: string | null;
						/** Text content of the message. */
						content?: string | null;
						nodeId?: string | null;
					}> | null;
				}> | null;
				/** An indicator to show if the system is in the process of simulating the agent response with the new prompt and original user inputs. */
				generating_new_prompt?: boolean | null;
				/** An indicator to show if the system is in the process of simulating the agent response with the new prompt and user permutations. */
				generating_permutations?: boolean | null;
			}> | null;
		} | null;
		errors?: BlandaiJsonValue | null;
	};
	'nodeTests.run': {
		data?: {
			/** Identifier of the created node test run. Use this ID with <code>GET /v1/node_tests/run/:id</code> to retrieve the full results. */
			run_id?: string | null;
		} | null;
		errors?: BlandaiJsonValue | null;
	};
	'numberPorts.cancel': {
		/** `true` if the port request was successfully canceled. */
		canceled?: boolean | null;
		data?: {
			canceled?: boolean | null;
		} | null;
		errors?: BlandaiJsonValue | null;
	};
	'numberPorts.checkPortability': {
		/** Array of portability check results. Each includes: - `phone_number` (string) — The phone number checked - `portable` (boolean) — Whether the number can be ported - `number_type` (string) — Type of number: `"mobile"`, `"landline"`, `"toll-free"`, etc. - `pin_required` (boolean) — Whether a PIN… */
		results?: Array<BlandaiJsonValue> | null;
		data?: {
			results?: Array<{
				phone_number?: string | null;
				portable?: boolean | null;
				number_type?: string | null;
				pin_required?: boolean | null;
			}> | null;
		} | null;
		errors?: BlandaiJsonValue | null;
	};
	'numberPorts.initiate': {
		/** Unique identifier for the port request. */
		port_request_id?: string | null;
		/** Initial status: `"waiting_for_signature"`. */
		status?: string | null;
		/** URL for electronically signing the Letter of Authorization. */
		signature_url?: string | null;
		/** Array of phone numbers included in the port request. */
		phone_numbers?: Array<BlandaiJsonValue> | null;
		data?: {
			port_request_id?: string | null;
			status?: string | null;
			signature_url?: string | null;
			phone_numbers?: Array<string> | null;
		} | null;
		errors?: BlandaiJsonValue | null;
	};
	'numberPorts.list': {
		/** Array of port request objects. Each includes: - `id` (string) — Port request ID - `status` (string) — Current status: `"waiting_for_signature"`, `"submitted"`, `"in_progress"`, `"completed"`, `"canceled"`, `"failed"` - `phone_numbers` (array) — Numbers included in the port, each with individual… */
		port_requests?: Array<BlandaiJsonValue> | null;
		data?: {
			port_requests?: Array<{
				id?: string | null;
				status?: string | null;
				phone_numbers?: Array<{
					number?: string | null;
					status?: string | null;
				}> | null;
				authorized_rep_email?: string | null;
				notification_emails?: Array<string> | null;
				created_at?: string | null;
				updated_at?: string | null;
			}> | null;
		} | null;
		errors?: BlandaiJsonValue | null;
	};
	'numberPorts.uploadDocument': {
		/** A unique document identifier to reference when initiating the port request. */
		document_sid?: string | null;
		data?: {
			document_sid?: string | null;
		} | null;
		errors?: BlandaiJsonValue | null;
	};
	'numbers.createInboundSession': {
		/** The session token that should be passed as the `x-bland-session-id` SIP header when making the inbound call. */
		token?: string | null;
		/** ISO 8601 timestamp indicating when this session token expires. Sessions have a limited lifetime for security purposes. The default is 1 hour. */
		expires_at?: string | null;
	};
	'numbers.delete': {
		/** Can be `success` or `error`. */
		status?: string | null;
		/** A message saying whether the deletion succeeded, or a helpful message describing why it failed. */
		message?: string | null;
	};
	'numbers.get': {
		/** The timestamp when the inbound number was configured. */
		created_at?: string | null;
		/** The specific inbound phone number. */
		phone_number?: string | null;
		/** The prompt your agent is using. */
		prompt?: string | null;
		/** The webhook URL, if any, where transcripts are sent after each call to the number completes. */
		webhook?: string | null;
		/** The `voice` your agent is currently using. For more information, see [List Voices](https://docs.bland.ai/api-v1/get/voices). */
		voice?: number | null;
		/** The background track your agent is using. Will be `null` by default, until an option such as `office`, `cafe`, `restaurant`, or `none` is applied. */
		background_track?: string | null;
		/** The `pathway_id` your agent is using. */
		pathway_id?: string | null;
		/** Any dynamic data associated with the inbound number, if applicable. */
		dynamic_data?: string | null;
		/** The maximum duration of a call to the inbound number, in minutes. */
		max_duration?: number | null;
		/** A pre-configured phone number used as a forwarding destination during Bland maintenance windows. Does not affect normal call routing. Returns `null` if no fallback is configured. */
		fallback_number?: string | null;
		voice_id?: number | null;
	};
	'numbers.getVoicePool': {
		data?: {
			/** One entry per voice in the pool, empty when no pool is set. */
			voice_pool?: Array<{
				/** The pool entry's own ID. This identifies the membership, not the voice. */
				id?: string | null;
				/** The voice itself. */
				voice?: {
					/** The voice ID you pass in `voice_ids` when setting a pool. */
					id?: string | null;
					/** The voice's display name. */
					name?: string | null;
					/** The provider's own identifier for the voice. Not interchangeable with `id`. */
					voice_id?: string | null;
					/** The speech service behind the voice. */
					service?: string | null;
				} | null;
				/** When the voice was added to the pool, ISO 8601. */
				created_at?: string | null;
			}> | null;
		} | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'numbers.import': {
		/** Can be `success` or `error`. */
		status?: string | null;
		/** A message saying whether the insertion succeeded, or a helpful message describing why it failed. */
		message?: string | null;
		/** An array of phone numbers that were successfully inserted. Any phone numbers that failed to be inserted will not be included in this array - for example if they are already in your account or not associated with the sepcified Twilio account. */
		inserted?: Array<string> | null;
	};
	'numbers.list': {
		/** An array of objects, each representing an inbound phone number and its configuration. */
		inbound_numbers?: Array<BlandaiJsonValue> | null;
	};
	'numbers.purchase': Record<string, BlandaiJsonValue>;
	'numbers.setVoicePool': {
		data?: {
			/** How many voices are now in the pool. Lower than the number of IDs you sent if any were dropped or duplicated. */
			count?: number | null;
		} | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<{
			error?: string | null;
			message?: string | null;
		}> | null;
	};
	'numbers.update': {
		/** Whether the update was successful or not - will be `success` or `error`. */
		status?: string | null;
		/** A message describing the status of the update. */
		message?: string | null;
		/** An object containing the updated settings for the inbound number. */
		updates?: {
			prompt?: string | null;
			voice?: string | null;
			webhook?: BlandaiJsonValue | null;
			first_sentence?: string | null;
			record?: boolean | null;
			max_duration?: number | null;
			model?: string | null;
		} | null;
		/** If the update was unsuccessful, this will contain the settings that failed to update. Useful to determine how your request is being interpreted on our end. */
		failed_updates?: Record<string, BlandaiJsonValue> | null;
	};
	'numbers.updateLabel': {
		/** Success response data. */
		data?: {
			/** Success message. */
			message?: string | null;
			/** The inbound phone number that was updated. */
			phone_number?: string | null;
			/** The updated label value. */
			label?: string | null;
		} | null;
		/** Error array (null on success). */
		errors?: BlandaiJsonValue | null;
	};
	'orgs.create': {
		/** The created organization details. */
		data?: {
			/** A unique identifier for the organization. */
			id?: string | null;
			/** A randomly generated unique slug for the organization. */
			org_slug?: string | null;
			/** The display name of the organization. */
			org_display_name?: string | null;
			/** URL of the organization's image (if set). */
			org_image_url?: string | null;
			/** The organization's plan. Default: `"starter"`. */
			org_plan?: string | null;
			/** The timestamp of when the organization was created. */
			org_creation_date?: string | null;
			/** The KYC (Know Your Customer) verification level. Default: `0`. */
			kyc_level?: number | null;
			/** The placement group of the organization. Default: `"blandshared"`. */
			placement_group?: string | null;
			/** Whether the organization is deleted. Default: `false`. */
			is_deleted?: boolean | null;
			/** Whether the organization has overdue Stripe payments. Default: `false`. */
			is_stripe_overdue?: boolean | null;
			/** Whether the organization is suspended. Default: `false`. */
			is_suspended?: boolean | null;
			/** The organization's request rate limit. Default: `5`. */
			org_rate_limit?: number | null;
			/** The type of the organization. Default: `"normal"`. */
			org_type?: string | null;
			/** A list of entitlements granted to the organization. Default: `[]`. */
			entitlements?: Array<BlandaiJsonValue> | null;
			preferences?: {
				/** Whether the organization prefers to use the Bland URL. Default: `true`. */
				use_bland_url?: boolean | null;
			} | null;
		} | null;
		/** Contains error details if the request fails. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'orgs.delete': {
		/** Always `null` upon successful deletion. */
		data?: BlandaiJsonValue | null;
		/** `null` if successful; contains error details if the request fails. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'orgs.get': {
		/** The details of the organization. */
		data?: {
			/** The unique identifier of the organization. */
			id?: string | null;
			/** The unique slug identifier of the organization. */
			org_slug?: string | null;
			/** The display name of the organization. */
			org_display_name?: string | null;
			/** URL of the organization's image (if set). */
			org_image_url?: string | null;
			/** The organization's plan. Default: `"starter"`. */
			org_plan?: string | null;
			/** The timestamp of when the organization was created. */
			org_creation_date?: string | null;
			/** The KYC (Know Your Customer) verification level. Default: `0`. */
			kyc_level?: number | null;
			/** The placement group of the organization. Default: `"blandshared"`. */
			placement_group?: string | null;
			/** Whether the organization is deleted. Default: `false`. */
			is_deleted?: boolean | null;
			/** Whether the organization has overdue Stripe payments. Default: `false`. */
			is_stripe_overdue?: boolean | null;
			/** Whether the organization is suspended. Default: `false`. */
			is_suspended?: boolean | null;
			/** The organization's request rate limit. Default: `5`. */
			org_rate_limit?: number | null;
			/** The type of the organization. Default: `"normal"`. */
			org_type?: string | null;
			/** A list of entitlements granted to the organization. Default: `[]`. */
			entitlements?: Array<BlandaiJsonValue> | null;
			preferences?: {
				/** Whether the organization prefers to use the Bland URL. Default: `true`. */
				use_bland_url?: boolean | null;
			} | null;
		} | null;
		/** Always `null` on success. */
		errors?: BlandaiJsonValue | null;
	};
	'orgs.getBilling': {
		/** The billing details of the organization. */
		data?: {
			/** The current account balance of the organization. */
			current_balance?: number | null;
			/** The amount to which the balance will be refilled, or `null` if refilling is not enabled. */
			refill_amount?: number | null;
			/** The threshold at which the account will be refilled, or `null` if refilling is not enabled. */
			refill_at?: number | null;
		} | null;
		/** Always `null` on success. */
		errors?: BlandaiJsonValue | null;
	};
	'orgs.getRefill': {
		/** The amount to which the balance will be recharged, or `null` if refilling is not enabled. */
		data?: number | null;
		/** Always `null` on success. */
		errors?: BlandaiJsonValue | null;
	};
	'orgs.getServiceVersion': {
		/** Contains the current version of the requested service. */
		data?: {
			/** The current version identifier of the service. */
			version?: string | null;
		} | null;
		/** Always `null` on success. */
		errors?: BlandaiJsonValue | null;
	};
	'orgs.leave': {
		/** Always `null` upon successful removal. */
		data?: BlandaiJsonValue | null;
		/** Always `null` on success. */
		errors?: BlandaiJsonValue | null;
	};
	'orgs.listMembers': {
		/** A list of members in the organization. */
		data?:
			| (
					| {
							/** The unique identifier of the organization. */
							org_id?: string | null;
							/** The unique identifier of the user. */
							user_id?: string | null;
							/** The permissions assigned to the user within the organization. */
							permissions?: Array<BlandaiJsonValue> | null;
							/** Indicates whether the user is the owner of the organization. */
							is_owner?: boolean | null;
							/** Indicates whether the user originally created the organization. */
							is_org_creator?: boolean | null;
							/** The timestamp of when the user joined the organization. */
							joined_at?: string | null;
							/** The first name of the organization member. */
							first_name?: string | null;
							/** The last name of the organization member. */
							last_name?: string | null;
							/** A unique identifier combining the organization and user ID. */
							combo_id?: string | null;
							/** The unique slug identifier of the organization. */
							org_slug?: string | null;
							/** The display name of the organization. */
							org_display_name?: string | null;
							/** The email address of the organization member. */
							member_email?: string | null;
							/** The phone number of the organization member. */
							member_phone_number?: string | null;
					  }
					| Array<{
							org_id?: string | null;
							user_id?: string | null;
							permissions?: Array<string> | null;
							is_owner?: boolean | null;
							is_org_creator?: boolean | null;
							joined_at?: string | null;
							first_name?: string | null;
							last_name?: string | null;
							combo_id?: string | null;
							org_slug?: string | null;
							org_display_name?: string | null;
							member_email?: string | null;
							member_phone_number?: string | null;
					  }>
			  )
			| null;
		/** Always `null` on success. */
		errors?: BlandaiJsonValue | null;
	};
	'orgs.listMemberships': {
		/** A list of organizations the user belongs to. */
		data?: Array<{
			/** The unique identifier of the organization. */
			org_id?: string | null;
			/** The unique slug identifier of the organization. */
			org_slug?: string | null;
			/** The display name of the organization. */
			org_display_name?: string | null;
			/** The permissions assigned to the user within the organization. <br/>Valid values: `"owner"`, `"admin"`, `"operator"`, `"prompter"`, `"viewer"`. See [Roles and permissions](https://docs.bland.ai/platform/roles-and-permissions) for what each role can do. */
			permissions?: Array<string> | null;
			/** Whether the user is the owner of the organization. */
			is_owner?: boolean | null;
			/** Whether the user originally created the organization. */
			is_org_creator?: boolean | null;
			/** The timestamp of when the user joined the organization. */
			joined_at?: string | null;
		}> | null;
		/** Always `null` on success. */
		errors?: BlandaiJsonValue | null;
	};
	'orgs.listServiceVersions': {
		/** Contains the list of available versions for the requested service. */
		data?: {
			/** An array of available versions. */
			versions?: Array<{
				/** The unique identifier of the version. */
				id?: string | null;
				/** A human-readable name for the version. */
				friendly_name?: string | null;
				/** The timestamp when the version was created. */
				created_at?: string | null;
				/** The Git SHA hash of the version. */
				git_sha?: string | null;
				/** Tags categorizing the version, e.g., `["latest"]`, `["stable"]`. */
				tags?: Array<string> | null;
				/** Whether this version is currently supported. */
				currently_supported?: boolean | null;
				/** The recommended version to upgrade to, if applicable. */
				recommended_upgrade_to?: string | null;
				/** The name of the service this version belongs to. */
				service?: string | null;
				/** The placement group of this version. */
				placement_group?: string | null;
			}> | null;
		} | null;
		/** Always `null` on success. */
		errors?: BlandaiJsonValue | null;
	};
	'orgs.setServiceVersion': {
		/** Always `null` upon successful update. */
		data?: BlandaiJsonValue | null;
		/** Always `null` on success. */
		errors?: BlandaiJsonValue | null;
	};
	'orgs.updateMemberPermissions': {
		/** Contains the updated permissions for the user. */
		data?: {
			/** The updated list of permissions assigned to the user. */
			newPermissions?: Array<string> | null;
		} | null;
		/** Always `null` on success. */
		errors?: BlandaiJsonValue | null;
	};
	'orgs.updateMembers': {
		/** Always `null` upon successful update. */
		data?: BlandaiJsonValue | null;
		/** Always `null` on success. */
		errors?: BlandaiJsonValue | null;
	};
	'orgs.updateProperties': {
		/** The updated organization properties. */
		data?: {
			/** The unique identifier of the organization. */
			id?: string | null;
			/** The unique slug identifier of the organization. */
			org_slug?: string | null;
			/** The updated display name of the organization. */
			org_display_name?: string | null;
			/** URL of the organization's image (if set). */
			org_image_url?: string | null;
			/** The organization's plan. Default: `"starter"`. */
			org_plan?: string | null;
			/** The timestamp of when the organization was created. */
			org_creation_date?: string | null;
			/** The KYC (Know Your Customer) verification level. Default: `0`. */
			kyc_level?: number | null;
			/** The placement group of the organization. Default: `"blandshared"`. */
			placement_group?: string | null;
			/** Whether the organization is deleted. Default: `false`. */
			is_deleted?: boolean | null;
			/** Whether the organization has overdue Stripe payments. Default: `false`. */
			is_stripe_overdue?: boolean | null;
			/** Whether the organization is suspended. Default: `false`. */
			is_suspended?: boolean | null;
			/** The organization's request rate limit. Default: `5`. */
			org_rate_limit?: number | null;
			/** The type of the organization. Default: `"normal"`. */
			org_type?: string | null;
			/** A list of entitlements granted to the organization. Default: `[]`. */
			entitlements?: Array<BlandaiJsonValue> | null;
			/** The updated preferences for the organization. */
			preferences?: {
				/** Whether the organization prefers to use the Bland URL. */
				use_bland_url?: boolean | null;
			} | null;
		} | null;
		/** Always `null` on success. */
		errors?: BlandaiJsonValue | null;
	};
	'outcomes.create': {
		/** The new outcome. */
		data?: {
			/** The outcome ID. */
			id?: string | null;
			/** The organization that owns the outcome. */
			org_id?: string | null;
			/** The outcome name. */
			name?: string | null;
			/** The metadata you stored with the outcome. */
			metadata?: Record<string, BlandaiJsonValue> | null;
			/** The ID of the stored script. */
			snippet_id?: string | null;
			/** The script version. Starts at `1` and goes up each time you update the script. */
			snippet_version?: number | null;
			/** When the outcome was created (ISO 8601). */
			created_at?: string | null;
			/** When the outcome was last updated (ISO 8601). */
			updated_at?: string | null;
		} | null;
		/** `null` on success, otherwise an array of error objects. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'outcomes.delete': {
		/** `null` on success, otherwise an array of error objects. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** `true` when the outcome was deleted. */
			deleted?: boolean | null;
		} | null;
	};
	'outcomes.get': {
		/** The outcome. It has the same fields as [Create Outcome](https://docs.bland.ai/api-v1/post/dispositions) returns, plus `script`. */
		data?: {
			/** The JavaScript source for the current `snippet_version`. */
			script?: string | null;
			id?: string | null;
			org_id?: string | null;
			name?: string | null;
			metadata?: Record<string, BlandaiJsonValue> | null;
			snippet_id?: string | null;
			snippet_version?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		/** `null` on success, otherwise an array of error objects. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'outcomes.getRun': {
		/** The run. */
		data?: {
			/** The run ID. */
			id?: string | null;
			/** The organization that owns the run. */
			org_id?: string | null;
			/** The outcome that ran. */
			disposition_id?: string | null;
			/** The call or SMS conversation the outcome ran on. */
			conversation_id?: string | null;
			/** `CALL`, `SMS` or `CALL_TEST`. */
			reference_type?: string | null;
			/** The script version that ran. */
			snippet_version?: number | null;
			/** `PENDING`, `COMPLETE` or `FAILED`. */
			status?: string | null;
			/** What the script returned. `null` until the run completes, and on a failed run. */
			result?: {
				booked?: boolean | null;
				minutes?: number | null;
			} | null;
			/** What the script logged: `logs` holds the console output and `truncated` says whether it was cut short. `null` when nothing was captured. */
			console?: {
				logs?: Array<BlandaiJsonValue> | null;
				truncated?: boolean | null;
			} | null;
			/** Why the run failed. `null` when it succeeded. */
			error?: string | null;
			/** How long the script ran, in milliseconds. */
			exec_time?: number | null;
			/** The conversation data the script received. */
			input?: {
				call_id?: string | null;
				call_length?: number | null;
			} | null;
			/** When the run started (ISO 8601). */
			created_at?: string | null;
			/** When the run finished (ISO 8601). */
			finished_at?: string | null;
		} | null;
		/** `null` on success, otherwise an array of error objects. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'outcomes.list': {
		/** `null` on success, otherwise an array of error objects. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** The outcomes on this page. Each has the same fields as [Create Outcome](https://docs.bland.ai/api-v1/post/dispositions) returns. */
			dispositions?: Array<{
				id?: string | null;
				org_id?: string | null;
				name?: string | null;
				metadata?: Record<string, BlandaiJsonValue> | null;
				snippet_id?: string | null;
				snippet_version?: number | null;
				created_at?: string | null;
				updated_at?: string | null;
			}> | null;
			pagination?: {
				/** The current page. */
				page?: number | null;
				/** Outcomes per page. */
				limit?: number | null;
				/** Total outcomes across all pages. */
				total?: number | null;
				/** Total number of pages. */
				total_pages?: number | null;
			} | null;
		} | null;
	};
	'outcomes.listRuns': {
		/** `null` on success, otherwise an array of error objects. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** The runs on this page. Each has the same fields as [Get Outcome Run](https://docs.bland.ai/api-v1/get/dispositions-id-run-run-id) returns. */
			runs?: Array<{
				id?: string | null;
				org_id?: string | null;
				disposition_id?: string | null;
				conversation_id?: string | null;
				reference_type?: string | null;
				snippet_version?: number | null;
				status?: string | null;
				result?: {
					booked?: boolean | null;
					minutes?: number | null;
				} | null;
				console?: {
					logs?: Array<BlandaiJsonValue> | null;
					truncated?: boolean | null;
				} | null;
				error?: BlandaiJsonValue | null;
				exec_time?: number | null;
				input?: {
					call_id?: string | null;
					call_length?: number | null;
				} | null;
				created_at?: string | null;
				finished_at?: string | null;
			}> | null;
			pagination?: {
				/** The current page. */
				page?: number | null;
				/** Runs per page. */
				limit?: number | null;
				/** Total runs across all pages. */
				total?: number | null;
				/** Total number of pages. */
				total_pages?: number | null;
			} | null;
		} | null;
	};
	'outcomes.run': {
		/** The run result. `null` when no call or SMS conversation with that ID exists in your organization. */
		data?: {
			/** The outcome that ran. */
			disposition_id?: string | null;
			/** The script version that ran. */
			snippet_version?: number | null;
			/** `COMPLETE` or `FAILED`. */
			status?: string | null;
			/** What the script returned. `null` when the run failed. */
			result?: {
				booked?: boolean | null;
				minutes?: number | null;
			} | null;
			/** Why the run failed. `null` when it succeeded. */
			error?: string | null;
			/** How long the script ran, in milliseconds. */
			exec_time?: number | null;
		} | null;
		/** `null` on success, otherwise an array of error objects. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'outcomes.update': {
		/** The updated outcome, with the same fields as [Create Outcome](https://docs.bland.ai/api-v1/post/dispositions) returns. */
		data?: {
			id?: string | null;
			org_id?: string | null;
			name?: string | null;
			metadata?: Record<string, BlandaiJsonValue> | null;
			snippet_id?: string | null;
			snippet_version?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		/** `null` on success, otherwise an array of error objects. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'pathwayChats.create': {
		/** Contains the response data for the created pathway chat instance. */
		data?: {
			/** The ID of the chat instance created. This will be used to send and receive messages to the pathway via the `/v1/pathway/chat/:id` endpoint. */
			chat_id?: string | null;
			/** A confirmation message. Will say "Chat instance created successfully" on success. */
			message?: string | null;
			/** The initial variables that were set for this pathway chat instance. This will contain the `request_data` object if it was provided in the request, otherwise it will be `null`. */
			variables?: {
				user_name?: string | null;
				account_id?: string | null;
				preference?: string | null;
			} | null;
		} | null;
		/** Will be `null` on success. Contains error details if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'pathwayChats.get': {
		/** List of errors or null. */
		errors?: Array<BlandaiJsonValue> | null;
		/** Message objects for the conversation history. */
		data?: Array<BlandaiJsonValue> | null;
	};
	'pathwayChats.send': {
		/** Contains the response data for the pathway chat message. */
		data?: {
			/** The ID of the chat instance. */
			chat_id?: string | null;
			/** An array of strings containing the assistant's responses to the message sent. */
			assistant_responses?: Array<string> | null;
			/** The ID of the current node in the pathway after processing the message. */
			current_node_id?: string | null;
			/** The name of the current node in the pathway. */
			current_node_name?: string | null;
			/** An array of objects containing the role and content of each message in the external chat history. */
			chat_history?: Array<{
				role?: string | null;
				content?: string | null;
			}> | null;
			/** The ID of the pathway the chat is associated with. */
			pathway_id?: string | null;
			/** The version of the pathway being used, or null if not specified. */
			pathway_version?: string | null;
			/** Whether the candidate model is being used for this pathway chat. */
			use_candidate_model?: boolean | null;
			/** The current state of variables in the pathway execution. */
			variables?: {
				callID?: string | null;
			} | null;
			/** Whether the pathway has completed execution. */
			completed?: boolean | null;
		} | null;
		/** Will be `null` on success. Contains error details if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'pathwayFolders.create': {
		/** The unique identifier of the newly created folder. */
		folder_id?: string | null;
		/** The name of the newly created folder. */
		name?: string | null;
		/** The ID of the parent folder, if applicable. */
		parent_folder_id?: string | null;
	};
	'pathwayFolders.delete': {
		/** The ID of the deleted folder. */
		folder_id?: string | null;
	};
	'pathwayFolders.list': {
		/** An array of folder objects. */
		folders?: Array<{
			/** The unique identifier of the folder. */
			id?: string | null;
			/** The name of the folder. */
			name?: string | null;
			/** The ID of the parent folder, if applicable. */
			parent_folder_id?: string | null;
		}> | null;
	};
	'pathwayFolders.listPathways': {
		/** An array of pathway objects within the specified folder. */
		pathways?: Array<{
			/** The unique identifier of the pathway. */
			id?: string | null;
			/** The name of the pathway. */
			name?: string | null;
			/** The description of the pathway. */
			description?: string | null;
			/** The creation date and time of the pathway. */
			created_at?: string | null;
		}> | null;
	};
	'pathwayFolders.movePathway': {
		/** The ID of the moved pathway. */
		pathway_id?: string | null;
		/** The ID of the original folder. */
		old_folder_id?: string | null;
		/** The ID of the new folder, or null if moved to root level. */
		new_folder_id?: string | null;
	};
	'pathwayFolders.update': {
		/** The unique identifier of the updated folder. */
		folder_id?: string | null;
		/** The updated name of the folder. */
		name?: string | null;
		/** The ID of the parent folder, if applicable. */
		parent_folder_id?: string | null;
	};
	'pathwayVersions.create': {
		/** The status of the operation (e.g., "success"). */
		status?: string | null;
		/** A message describing the result of the operation. */
		message?: string | null;
		data?: {
			/** The timestamp when the new version was created. */
			created_at?: string | null;
			/** The unique identifier of the newly created version. */
			id?: string | null;
			/** The name of the newly created version. */
			name?: string | null;
			/** The version number of the newly created version. */
			version_number?: number | null;
		} | null;
	};
	'pathwayVersions.delete': {
		/** The status of the operation (e.g., "success"). */
		status?: string | null;
		/** A message describing the result of the operation. */
		message?: string | null;
	};
	'pathwayVersions.get': {
		/** The name of the pathway version. */
		name?: string | null;
		/** Data about all the nodes in the pathway version. - `id` — Unique identifier of the node - `type` — Type of the node (e.g., "Default", "End Call", "Webhook") - `data` — Object containing node-specific data - `name` — Name of the node - `text` or `prompt` — Text or prompt associated with the node… */
		nodes?: Array<{
			id?: string | null;
			type?: string | null;
			data?: {
				name?: string | null;
				text?: string | null;
				isStart?: boolean | null;
				prompt?: string | null;
			} | null;
		}> | null;
		/** Data about all the edges in the pathway version. - `id` — Unique identifier of the edge - `source` — ID of the source node - `target` — ID of the target node - `label` — Label for this edge */
		edges?: Array<{
			id?: string | null;
			source?: string | null;
			target?: string | null;
			label?: string | null;
		}> | null;
		/** The version number of this pathway version. */
		version_number?: number | null;
		/** Indicates whether this is the latest version of the pathway. */
		is_latest?: boolean | null;
	};
	'pathwayVersions.list':
		| {
				/** The unique identifier of the pathway version. */
				id?: string | null;
				/** The version number of this pathway version. */
				version_number?: number | null;
				/** The timestamp when this version was created. */
				created_at?: string | null;
				/** The name of this pathway version. */
				name?: string | null;
				/** Indicates whether this is the latest version of the pathway. */
				is_latest?: boolean | null;
		  }
		| Array<{
				id?: string | null;
				version_number?: number | null;
				created_at?: string | null;
				name?: string | null;
				is_latest?: boolean | null;
		  }>;
	'pathwayVersions.update': {
		/** The status of the operation (e.g., "success"). */
		status?: string | null;
		/** A message describing the result of the operation. */
		message?: string | null;
	};
	'pathways.create': {
		/** Can be `success` or `error`. */
		status?: string | null;
		/** A unique identifier for the pathway (present only if status is `success`). */
		pathway_id?: string | null;
	};
	'pathways.delete': {
		/** Can be `success` or `error`. */
		status?: string | null;
		/** A unique identifier for the pathway (present only if status is `success`). */
		pathway_id?: string | null;
		message?: string | null;
	};
	'pathways.generate': {
		/** Response object containing the generation job identifier. */
		data?: {
			/** The job ID for this pathway generation request. */
			jobId?: string | null;
		} | null;
		/** `null` on success, or a list of errors. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'pathways.get': {
		/** The name of the conversational pathway. */
		name?: string | null;
		/** A description of the conversational pathway. */
		description?: string | null;
		/** Data about all the nodes in the pathway. Examples of JSON objects for nodes (Horizontal scroll the tab bar to see more examples) - `name` — name of the node - `isStart` — whether the node is the start node. There can only be 1 start node in a pathway. Either `true` or `false`. - `isGlobal` —… */
		nodes?: Array<{
			id?: string | null;
			data?: {
				name?: string | null;
				text?: string | null;
				isStart?: boolean | null;
				prompt?: string | null;
			} | null;
			type?: string | null;
		}> | null;
		/** Data about all the edges in the pathway. - `id` — unique id of the edge - `source` — id of the source node - `target` — id of the target node - `label` — Label for this edge. This is what the agent will use to decide which path to take. */
		edges?: Array<{
			id?: string | null;
			label?: string | null;
			source?: string | null;
			target?: string | null;
		}> | null;
	};
	'pathways.getGenerationStatus': {
		/** Generation state object. */
		data?: {
			/** `false` while generation is still in progress, `true` when processing is complete. */
			ready?: boolean | null;
			/** Present when generation succeeds and `ready` is `true`. */
			pathway_id?: string | null;
			/** Present when generation fails and `ready` is `true`. */
			error?: string | null;
		} | null;
		/** `null` on success responses, or a list of errors for invalid/unauthorized requests. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'pathways.getSessionToken': {
		/** The generated pathway session token. */
		token?: string | null;
		/** ISO 8601 timestamp indicating when the token expires (1 hour from creation). */
		expires_at?: string | null;
	};
	'pathways.list': Array<{
		/** The name of the conversational pathway. */
		name?: string | null;
		/** A description of the conversational pathway. */
		description?: string | null;
		/** Data about all the nodes in the pathway. Examples of JSON objects for nodes (Horizontal scroll the tab bar to see more examples) - `name` — name of the node - `isStart` — whether the node is the start node. There can only be 1 start node in a pathway. Either `true` or `false`. - `isGlobal` —… */
		nodes?: Array<{
			id?: string | null;
			data?: {
				name?: string | null;
				text?: string | null;
				isStart?: boolean | null;
				prompt?: string | null;
			} | null;
			type?: string | null;
		}> | null;
		/** Data about all the edges in the pathway. - `id` — unique id of the edge - `source` — id of the source node - `target` — id of the target node - `label` — Label for this edge. This is what the agent will use to decide which path to take. */
		edges?: Array<{
			id?: string | null;
			label?: string | null;
			source?: string | null;
			target?: string | null;
		}> | null;
	}>;
	'pathways.promote': {
		/** A message indicating the status of the request. */
		message?: string | null;
	};
	'pathways.update': {
		/** Can be `success` or `error`. */
		status?: string | null;
		/** A unique identifier for the pathway (present only if status is `success`). */
		pathway_id?: string | null;
		/** Data about all the nodes in the pathway. */
		nodes?: Array<Record<string, BlandaiJsonValue>> | null;
		/** Data about all the edges in the pathway. */
		edges?: Array<Record<string, BlandaiJsonValue>> | null;
		message?: string | null;
		pathway_data?: {
			pathway_id?: string | null;
			name?: string | null;
			description?: string | null;
			nodes?: Array<{
				id?: string | null;
				data?: {
					name?: string | null;
					text?: string | null;
					isStart?: boolean | null;
					prompt?: string | null;
				} | null;
				type?: string | null;
			}> | null;
			edges?: Array<{
				id?: string | null;
				source?: string | null;
				target?: string | null;
				data?: {
					name?: string | null;
					prompt?: string | null;
				} | null;
			}> | null;
		} | null;
	};
	'personas.attachNumbers': {
		/** The updated persona object with the newly attached inbound numbers. */
		data?: {
			/** Unique identifier for the persona. */
			id?: string | null;
			/** Display name of the persona. */
			name?: string | null;
			/** ID of the user who owns this persona. */
			user_id?: string | null;
			/** Array of inbound number objects now attached to this persona. */
			inbound_numbers?: Array<{
				/** The E.164 formatted phone number. */
				phone_number?: string | null;
				/** Display label for the number, if set. */
				label?: string | null;
				/** The persona this number is attached to. */
				persona_id?: string | null;
				/** Per-number persona settings (e.g. pathway overrides), if configured. */
				persona_settings?: Record<string, BlandaiJsonValue> | null;
			}> | null;
			/** ISO 8601 timestamp of when the persona was created. */
			created_at?: string | null;
			/** ISO 8601 timestamp of when the persona was last modified. */
			updated_at?: string | null;
		} | null;
		/** `null` on success, or a list of error objects if the request failed. A number bound to a pathway that has a [migration split](https://docs.bland.ai/api-v1/get/convo-pathway-id-migration-split) returns `409` with `MIGRATION_EXPERIMENT_NUMBER`. Delete the split first. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'personas.create': {
		/** The created persona object. */
		data?: {
			/** Unique identifier for the persona. */
			id?: string | null;
			/** Display name of the persona. */
			name?: string | null;
			/** Role assigned to the persona. */
			role?: string | null;
			/** Description of the persona's purpose. */
			description?: string | null;
			/** Array of tags associated with the persona. */
			tags?: Array<BlandaiJsonValue> | null;
			/** URL of the persona's profile image (null if none). */
			image_url?: string | null;
			/** ISO 8601 timestamp of when the persona was created. */
			created_at?: string | null;
			/** ISO 8601 timestamp of when the persona was last modified. */
			updated_at?: string | null;
			/** ISO 8601 timestamp of when the persona was deleted (null if active). */
			deleted_at?: string | null;
			/** ID of the user who owns this persona. */
			user_id?: string | null;
			/** ID of the current production version. */
			current_production_version_id?: string | null;
			/** ID of the current draft version. */
			current_draft_version_id?: string | null;
			/** Complete production version object. */
			current_production_version?: {
				id?: string | null;
				persona_id?: string | null;
				version_type?: string | null;
				version_number?: number | null;
				orchestration_prompt?: BlandaiJsonValue | null;
				personality_prompt?: string | null;
				pathway_conditions?: BlandaiJsonValue | null;
				kb_ids?: Array<BlandaiJsonValue> | null;
				call_config?: BlandaiJsonValue | null;
				default_tools?: Array<BlandaiJsonValue> | null;
				promoted_from_version_id?: BlandaiJsonValue | null;
				promoted_at?: string | null;
				promoted_by?: BlandaiJsonValue | null;
				created_at?: string | null;
				updated_at?: string | null;
			} | null;
			/** Complete draft version object. */
			current_draft_version?: {
				id?: string | null;
				persona_id?: string | null;
				version_type?: string | null;
				version_number?: number | null;
				orchestration_prompt?: BlandaiJsonValue | null;
				personality_prompt?: string | null;
				pathway_conditions?: BlandaiJsonValue | null;
				kb_ids?: Array<BlandaiJsonValue> | null;
				call_config?: BlandaiJsonValue | null;
				default_tools?: Array<BlandaiJsonValue> | null;
				promoted_from_version_id?: string | null;
				promoted_at?: BlandaiJsonValue | null;
				promoted_by?: BlandaiJsonValue | null;
				created_at?: string | null;
				updated_at?: string | null;
			} | null;
		} | null;
		/** Any errors that occurred (null if none). */
		errors?: string | null;
	};
	'personas.delete': {
		/** The deletion result object. */
		data?: {
			/** Whether the deletion was successful. */
			success?: boolean | null;
			/** Confirmation message about the deletion. */
			message?: string | null;
		} | null;
		/** Any errors that occurred (null if none). */
		errors?: string | null;
	};
	'personas.detachNumbers': {
		/** The updated persona object after detaching the specified numbers. */
		data?: {
			/** Unique identifier for the persona. */
			id?: string | null;
			/** Display name of the persona. */
			name?: string | null;
			/** Array of inbound number objects still attached to this persona (after detaching the specified ones). */
			inbound_numbers?: Array<BlandaiJsonValue> | null;
			/** ISO 8601 timestamp of when the persona was last modified. */
			updated_at?: string | null;
			user_id?: string | null;
			created_at?: string | null;
		} | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'personas.get': {
		/** The persona object. */
		data?: {
			/** Unique identifier for the persona. */
			id?: string | null;
			/** Display name of the persona. */
			name?: string | null;
			/** Role assigned to the persona. */
			role?: string | null;
			/** Description of the persona's purpose. */
			description?: string | null;
			/** Array of tags associated with the persona. */
			tags?: Array<string> | null;
			/** URL of the persona's profile image (null if none). */
			image_url?: string | null;
			/** ISO 8601 timestamp of when the persona was created. */
			created_at?: string | null;
			/** ISO 8601 timestamp of when the persona was last modified. */
			updated_at?: string | null;
			/** ISO 8601 timestamp of when the persona was deleted (null if active). */
			deleted_at?: string | null;
			/** ID of the user who owns this persona. */
			user_id?: string | null;
			/** ID of the current production version. */
			current_production_version_id?: string | null;
			/** ID of the current draft version. */
			current_draft_version_id?: string | null;
			/** Array of inbound phone numbers using this persona. */
			inbound_numbers?: Array<BlandaiJsonValue> | null;
			/** Complete production version object. */
			current_production_version?: {
				/** Version identifier. */
				id?: string | null;
				/** Parent persona identifier. */
				persona_id?: string | null;
				/** Type of version: `production` or `draft`. */
				version_type?: string | null;
				/** Sequential version number. */
				version_number?: number | null;
				/** Orchestration prompt (null if none). */
				orchestration_prompt?: string | null;
				/** Personality and behavior prompt. */
				personality_prompt?: string | null;
				/** Array of pathway routing conditions. */
				pathway_conditions?: Array<BlandaiJsonValue> | null;
				/** Array of knowledge base item IDs. */
				kb_ids?: Array<BlandaiJsonValue> | null;
				/** Call configuration settings. */
				call_config?: {
					voice?: string | null;
					record?: boolean | null;
					language?: string | null;
					background?: string | null;
					max_duration?: number | null;
					wait_for_greeting?: boolean | null;
					interruption_threshold?: number | null;
				} | null;
				/** Array of default tools enabled. */
				default_tools?: Array<BlandaiJsonValue> | null;
				/** Version ID this was promoted from (null if initial). */
				promoted_from_version_id?: string | null;
				/** When this version was promoted to production. */
				promoted_at?: string | null;
				/** User who promoted this version (null if auto). */
				promoted_by?: string | null;
				/** When this version was created. */
				created_at?: string | null;
				/** When this version was last updated. */
				updated_at?: string | null;
			} | null;
			/** Complete draft version object (same structure as production version). */
			current_draft_version?: {
				id?: string | null;
				persona_id?: string | null;
				version_type?: string | null;
				version_number?: number | null;
				orchestration_prompt?: BlandaiJsonValue | null;
				personality_prompt?: string | null;
				pathway_conditions?: Array<{
					name?: string | null;
					prompt?: string | null;
					pathway_id?: string | null;
					start_node_id?: string | null;
					pathway_version?: string | null;
				}> | null;
				kb_ids?: Array<BlandaiJsonValue> | null;
				call_config?: {
					voice?: string | null;
					record?: boolean | null;
					language?: string | null;
					background?: string | null;
					max_duration?: number | null;
					wait_for_greeting?: boolean | null;
					interruption_threshold?: number | null;
				} | null;
				default_tools?: Array<BlandaiJsonValue> | null;
				promoted_from_version_id?: string | null;
				promoted_at?: BlandaiJsonValue | null;
				promoted_by?: BlandaiJsonValue | null;
				created_at?: string | null;
				updated_at?: string | null;
			} | null;
		} | null;
		/** Any errors that occurred (null if none). */
		errors?: string | null;
	};
	'personas.getVersion': {
		/** The specific version object. */
		data?: {
			/** Unique identifier for this version. */
			id?: string | null;
			/** ID of the parent persona. */
			persona_id?: string | null;
			/** Version type: `production`, `draft`, or `archived`. */
			version_type?: string | null;
			/** Sequential version number. */
			version_number?: number | null;
			/** Orchestration prompt for this version (null if none). */
			orchestration_prompt?: string | null;
			/** Personality and behavior prompt for this version. */
			personality_prompt?: string | null;
			/** Array of pathway routing conditions (null if none). */
			pathway_conditions?: Array<BlandaiJsonValue> | null;
			/** Array of knowledge base item IDs connected to this version. */
			kb_ids?: Array<BlandaiJsonValue> | null;
			/** Call configuration settings (null if none). */
			call_config?: Record<string, BlandaiJsonValue> | null;
			/** Array of default tools enabled for this version. */
			default_tools?: Array<BlandaiJsonValue> | null;
			/** Version ID this was promoted from (null if initial). */
			promoted_from_version_id?: string | null;
			/** When this version was promoted to production (null if not promoted). */
			promoted_at?: string | null;
			/** User who promoted this version (null if auto or not promoted). */
			promoted_by?: string | null;
			/** When this version was created. */
			created_at?: string | null;
			/** When this version was last updated. */
			updated_at?: string | null;
		} | null;
		/** Any errors that occurred (null if none). */
		errors?: string | null;
	};
	'personas.list': {
		/** Array of persona objects. */
		data?: Array<{
			/** Unique identifier for the persona. */
			id?: string | null;
			/** Display name of the persona. */
			name?: string | null;
			/** Role assigned to the persona. */
			role?: string | null;
			/** Description of the persona's purpose. */
			description?: string | null;
			/** Array of tags associated with the persona. */
			tags?: Array<string> | null;
			/** URL of the persona's profile image (null if none). */
			image_url?: string | null;
			/** ISO 8601 timestamp of when the persona was created. */
			created_at?: string | null;
			/** ISO 8601 timestamp of when the persona was last modified. */
			updated_at?: string | null;
			/** ISO 8601 timestamp of when the persona was deleted (null if active). */
			deleted_at?: string | null;
			/** ID of the user who owns this persona. */
			user_id?: string | null;
			/** ID of the current production version. */
			current_production_version_id?: string | null;
			/** ID of the current draft version. */
			current_draft_version_id?: string | null;
			/** Array of inbound phone numbers using this persona. */
			inbound_numbers?: Array<BlandaiJsonValue> | null;
			/** Complete production version object. */
			current_production_version?: {
				/** Version identifier. */
				id?: string | null;
				/** Parent persona identifier. */
				persona_id?: string | null;
				/** Type of version: `production` or `draft`. */
				version_type?: string | null;
				/** Sequential version number. */
				version_number?: number | null;
				/** Orchestration prompt (null if none). */
				orchestration_prompt?: string | null;
				/** Personality and behavior prompt. */
				personality_prompt?: string | null;
				/** Array of pathway routing conditions. */
				pathway_conditions?: Array<BlandaiJsonValue> | null;
				/** Array of knowledge base item IDs. */
				kb_ids?: Array<BlandaiJsonValue> | null;
				/** Call configuration settings. */
				call_config?: {
					voice?: string | null;
					record?: boolean | null;
					language?: string | null;
					background?: string | null;
					max_duration?: number | null;
					wait_for_greeting?: boolean | null;
					interruption_threshold?: number | null;
				} | null;
				/** Array of default tools enabled. */
				default_tools?: Array<BlandaiJsonValue> | null;
				/** Version ID this was promoted from (null if initial). */
				promoted_from_version_id?: string | null;
				/** When this version was promoted to production. */
				promoted_at?: string | null;
				/** User who promoted this version (null if auto). */
				promoted_by?: string | null;
				/** When this version was created. */
				created_at?: string | null;
				/** When this version was last updated. */
				updated_at?: string | null;
			} | null;
			/** Complete draft version object (same structure as production version). */
			current_draft_version?: {
				id?: string | null;
				persona_id?: string | null;
				version_type?: string | null;
				version_number?: number | null;
				orchestration_prompt?: BlandaiJsonValue | null;
				personality_prompt?: string | null;
				pathway_conditions?: Array<{
					name?: string | null;
					prompt?: string | null;
					pathway_id?: string | null;
					start_node_id?: string | null;
					pathway_version?: string | null;
				}> | null;
				kb_ids?: Array<BlandaiJsonValue> | null;
				call_config?: {
					voice?: string | null;
					record?: boolean | null;
					language?: string | null;
					background?: string | null;
					max_duration?: number | null;
					wait_for_greeting?: boolean | null;
					interruption_threshold?: number | null;
				} | null;
				default_tools?: Array<BlandaiJsonValue> | null;
				promoted_from_version_id?: string | null;
				promoted_at?: BlandaiJsonValue | null;
				promoted_by?: BlandaiJsonValue | null;
				created_at?: string | null;
				updated_at?: string | null;
			} | null;
		}> | null;
		/** Any errors that occurred (null if none). */
		errors?: string | null;
	};
	'personas.listVersions': {
		/** Array of version objects ordered by version number (newest first). */
		data?: Array<{
			/** Unique identifier for this version. */
			id?: string | null;
			/** ID of the parent persona. */
			persona_id?: string | null;
			/** Version type: `production`, `draft`, or `archived`. */
			version_type?: string | null;
			/** Sequential version number. */
			version_number?: number | null;
			/** Orchestration prompt for this version (null if none). */
			orchestration_prompt?: string | null;
			/** Personality and behavior prompt for this version. */
			personality_prompt?: string | null;
			/** Array of pathway routing conditions (null if none). */
			pathway_conditions?: Array<BlandaiJsonValue> | null;
			/** Array of knowledge base item IDs connected to this version. */
			kb_ids?: Array<BlandaiJsonValue> | null;
			/** Call configuration settings (null if none). */
			call_config?: Record<string, BlandaiJsonValue> | null;
			/** Array of default tools enabled for this version. */
			default_tools?: Array<BlandaiJsonValue> | null;
			/** Version ID this was promoted from (null if initial). */
			promoted_from_version_id?: string | null;
			/** When this version was promoted to production (null if not promoted). */
			promoted_at?: string | null;
			/** User who promoted this version (null if auto or not promoted). */
			promoted_by?: string | null;
			/** When this version was created. */
			created_at?: string | null;
			/** When this version was last updated. */
			updated_at?: string | null;
		}> | null;
		/** Any errors that occurred (null if none). */
		errors?: string | null;
	};
	'personas.promoteVersion': {
		/** The updated persona object after promotion. */
		data?: {
			/** Unique identifier for the persona. */
			id?: string | null;
			/** Display name of the persona. */
			name?: string | null;
			/** Role assigned to the persona. */
			role?: string | null;
			/** Description of the persona's purpose. */
			description?: string | null;
			/** Array of tags associated with the persona. */
			tags?: Array<BlandaiJsonValue> | null;
			/** URL of the persona's profile image (null if none). */
			image_url?: string | null;
			/** ISO 8601 timestamp of when the persona was created. */
			created_at?: string | null;
			/** ISO 8601 timestamp of when the persona was last modified. */
			updated_at?: string | null;
			/** ISO 8601 timestamp of when the persona was deleted (null if active). */
			deleted_at?: string | null;
			/** ID of the user who owns this persona. */
			user_id?: string | null;
			/** ID of the current production version (updated after promotion). */
			current_production_version_id?: string | null;
			/** ID of the current draft version. */
			current_draft_version_id?: string | null;
			/** Complete production version object (the newly promoted version). */
			current_production_version?: {
				id?: string | null;
				persona_id?: string | null;
				version_type?: string | null;
				version_number?: number | null;
				orchestration_prompt?: BlandaiJsonValue | null;
				personality_prompt?: string | null;
				pathway_conditions?: BlandaiJsonValue | null;
				kb_ids?: Array<BlandaiJsonValue> | null;
				call_config?: BlandaiJsonValue | null;
				default_tools?: Array<BlandaiJsonValue> | null;
				promoted_from_version_id?: string | null;
				promoted_at?: string | null;
				promoted_by?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			} | null;
			/** Complete draft version object (same as before promotion). */
			current_draft_version?: {
				id?: string | null;
				persona_id?: string | null;
				version_type?: string | null;
				version_number?: number | null;
				orchestration_prompt?: BlandaiJsonValue | null;
				personality_prompt?: string | null;
				pathway_conditions?: BlandaiJsonValue | null;
				kb_ids?: Array<BlandaiJsonValue> | null;
				call_config?: BlandaiJsonValue | null;
				default_tools?: Array<BlandaiJsonValue> | null;
				promoted_from_version_id?: string | null;
				promoted_at?: BlandaiJsonValue | null;
				promoted_by?: BlandaiJsonValue | null;
				created_at?: string | null;
				updated_at?: string | null;
			} | null;
		} | null;
		/** Any errors that occurred (null if none). */
		errors?: string | null;
	};
	'personas.update': {
		/** The updated persona object. */
		data?: {
			/** Unique identifier for the persona. */
			id?: string | null;
			/** Display name of the persona. */
			name?: string | null;
			/** Role assigned to the persona. */
			role?: string | null;
			/** Description of the persona's purpose. */
			description?: string | null;
			/** Array of tags associated with the persona. */
			tags?: Array<BlandaiJsonValue> | null;
			/** URL of the persona's profile image (null if none). */
			image_url?: string | null;
			/** ISO 8601 timestamp of when the persona was created. */
			created_at?: string | null;
			/** ISO 8601 timestamp of when the persona was last modified. */
			updated_at?: string | null;
			/** ISO 8601 timestamp of when the persona was deleted (null if active). */
			deleted_at?: string | null;
			/** ID of the user who owns this persona. */
			user_id?: string | null;
			/** ID of the current production version. */
			current_production_version_id?: string | null;
			/** ID of the current draft version. */
			current_draft_version_id?: string | null;
			/** Array of inbound phone numbers using this persona. */
			inbound_numbers?: Array<BlandaiJsonValue> | null;
			/** Complete production version object. */
			current_production_version?: {
				id?: string | null;
				persona_id?: string | null;
				version_type?: string | null;
				version_number?: number | null;
				orchestration_prompt?: BlandaiJsonValue | null;
				personality_prompt?: string | null;
				pathway_conditions?: BlandaiJsonValue | null;
				kb_ids?: Array<BlandaiJsonValue> | null;
				call_config?: BlandaiJsonValue | null;
				default_tools?: Array<BlandaiJsonValue> | null;
				promoted_from_version_id?: BlandaiJsonValue | null;
				promoted_at?: string | null;
				promoted_by?: BlandaiJsonValue | null;
				created_at?: string | null;
				updated_at?: string | null;
			} | null;
			/** Complete draft version object with updated configuration. */
			current_draft_version?: {
				id?: string | null;
				persona_id?: string | null;
				version_type?: string | null;
				version_number?: number | null;
				orchestration_prompt?: BlandaiJsonValue | null;
				personality_prompt?: string | null;
				pathway_conditions?: BlandaiJsonValue | null;
				kb_ids?: Array<BlandaiJsonValue> | null;
				call_config?: BlandaiJsonValue | null;
				default_tools?: Array<BlandaiJsonValue> | null;
				promoted_from_version_id?: string | null;
				promoted_at?: BlandaiJsonValue | null;
				promoted_by?: BlandaiJsonValue | null;
				created_at?: string | null;
				updated_at?: string | null;
			} | null;
		} | null;
		/** Any errors that occurred (null if none). */
		errors?: string | null;
	};
	'personas.updateNumberSettings': {
		/** The updated inbound number record. */
		data?: {
			/** Internal ID of the inbound number record. */
			id?: number | null;
			/** The E.164 formatted phone number. */
			phone_number?: string | null;
			/** The persona this number is attached to. */
			persona_id?: string | null;
			/** The updated persona settings for this number, or `null` if cleared. */
			persona_settings?: {
				pathway_id?: string | null;
				pathway_version?: number | null;
				start_node_id?: string | null;
			} | null;
			/** ISO 8601 timestamp of when the record was last modified. */
			updated_at?: string | null;
		} | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
		persona_settings?: {
			pathway_id?: string | null;
			pathway_version?: number | null;
			start_node_id?: string | null;
		} | null;
	};
	'postCallWebhooks.create': {
		/** Array of webhook objects for each created webhook. */
		data?: Array<{
			/** The unique identifier of the call this webhook is for. */
			call_id?: string | null;
			/** The webhook payload data that was sent. */
			payload?: Record<string, BlandaiJsonValue> | null;
			/** The URL the webhook was sent to. */
			url?: string | null;
			/** The ID of the user/org that owns this webhook. */
			user_id?: string | null;
			/** Timestamp of when the webhook was created. */
			created_at?: string | null;
			/** Array of metadata objects about webhook send attempts. */
			metadata?: Array<{
				/** Timestamp of when this webhook attempt was sent. */
				sent_at?: string | null;
				/** HTTP response code received from the webhook endpoint. */
				response_code?: number | null;
				/** Time taken to receive a response from the webhook endpoint. */
				response_time?: string | null;
				/** How this webhook was triggered (will be "create" in this case). */
				send_type?: string | null;
			}> | null;
		}> | null;
		/** Array of error objects if any errors occurred. */
		errors?: Array<{
			/** The error code. Possible values: - "invalid_parameter": Invalid request parameters - "INTERNAL_SERVER_ERROR": Server error occurred */
			error?: string | null;
			/** Detailed error message. */
			message?: string | null;
		}> | null;
	};
	'postCallWebhooks.get': {
		/** The post call webhook and send history for this call. */
		data?: {
			/** The post call webhook payload, contains information about the call. */
			payload?: Record<string, BlandaiJsonValue> | null;
			/** The URL the payload inforamtion was sent to */
			url?: string | null;
			/** Timestamp of when the webhook was first sent */
			created_at?: string | null;
			/** The call ID associated with this webhook */
			call_id?: string | null;
			/** The ID of the org this webhook was sent from */
			user_id?: string | null;
			/** Array of objects containing metadata about webhook spawns, creates, and resends. Each object has the following properties: */
			metadata?: Array<{
				/** Timestamp of when this webhook attempt was sent */
				sent_at?: string | null;
				/** HTTP response code received from the webhook endpoint. `null` when the request got no response, for example when the endpoint couldn't be reached */
				response_code?: number | null;
				/** Time taken to receive a response from the webhook endpoint, appended with "ms" */
				response_time?: string | null;
				/** How this webhook was triggered. Can be: - "resend": Webhook was manually resent - "create": Webhook was recreated outside normal flow - "spawn": Webhook was created by normal call flow - "eval": A post-call eval result was sent for this call */
				send_type?: string | null;
				/** Why the request failed, present only when it got no response */
				error_message?: string | null;
			}> | null;
		} | null;
		/** Array of error objects if returned. */
		errors?: Array<{
			/** The error code. */
			error?: string | null;
			/** The error message. */
			message?: string | null;
		}> | null;
	};
	'postCallWebhooks.resend': {
		/** Array of webhook log objects for each resent webhook. */
		data?: Array<{
			/** The unique identifier of the call this webhook is for. */
			call_id?: string | null;
			/** The webhook payload data that was resent. */
			payload?: Record<string, BlandaiJsonValue> | null;
			/** The URL the webhook was resent to. */
			url?: string | null;
			/** The ID of the user/org that owns this webhook. */
			user_id?: string | null;
			/** Timestamp of when the webhook was originally created. */
			created_at?: string | null;
			/** Array of metadata objects about webhook send attempts. */
			metadata?: Array<{
				/** Timestamp of when this webhook attempt was sent. */
				sent_at?: string | null;
				/** HTTP response code received from the webhook endpoint. */
				response_code?: number | null;
				/** Time taken to receive a response from the webhook endpoint. */
				response_time?: string | null;
				/** How this webhook was triggered (will be "resend" in this case). */
				send_type?: string | null;
			}> | null;
		}> | null;
		/** Array of error objects if any errors occurred. */
		errors?: Array<{
			/** The error code. Possible values: - "invalid_parameter": Invalid request parameters, including duplicate call IDs - "WEBHOOK_PAYLOAD_EXPIRED": Returned with HTTP 410 when your data retention policy cleared a call's stored payload - "INTERNAL_SERVER_ERROR": Server error occurred, including a call… */
			error?: string | null;
			/** Detailed error message. */
			message?: string | null;
		}> | null;
	};
	'prompts.create': {
		/** Prompt object. */
		prompt?: {
			/** Prompt to store. */
			prompt?: string | null;
			/** Name of prompt you want to store as reference. */
			name?: string | null;
			id?: string | null;
		} | null;
		status?: string | null;
	};
	'prompts.get': {
		/** Response status of the request. */
		status?: string | null;
		/** An object containing parameters for the prompt. */
		prompt?: {
			/** The unique identifier of the prompt. */
			id?: string | null;
			/** The prompt of the specific prompt_id. */
			prompt?: string | null;
			/** The name of the specific prompt_id. */
			name?: string | null;
			/** The time of last update for the specific prompt_id. */
			last_updated?: string | null;
		} | null;
	};
	'prompts.list': {
		/** Response status of the request. */
		status?: string | null;
		/** An array of prompt objects. */
		prompts?: Array<{
			prompt?: string | null;
			last_updated?: string | null;
			id?: string | null;
			name?: string | null;
		}> | null;
	};
	'simulationSets.create': {
		/** The unique identifier for the newly created simulation set. */
		simulation_set_id?: string | null;
		/** The initial status of the simulation set. Will be `PENDING` upon creation. */
		status?: string | null;
		/** The number of simulations that will be run per scenario. */
		simulations_per_scenario?: number | null;
		/** The total number of scenarios included in this set. */
		total_scenarios?: number | null;
		/** ISO 8601 timestamp of when the simulation set was created. */
		created_at?: string | null;
	};
	'simulationSets.get': {
		/** Unique identifier for the simulation set. */
		id?: string | null;
		/** Current status of the simulation set. One of `PENDING`, `RUNNING`, `PASSED`, `FAILED`, or `ERROR`. */
		status?: string | null;
		/** Number of times each scenario is run. */
		simulations_per_scenario?: number | null;
		/** Total number of scenarios in this set. */
		total_scenarios?: number | null;
		/** Aggregated statistics for the simulation set. */
		statistics?: {
			/** A map of scenario IDs to per-scenario statistics. */
			per_scenario?: {
				/** The scenario ID. */
				scenario_id?: string | null;
				/** The scenario name. */
				scenario_name?: string | null;
				/** Total number of simulation runs for this scenario. */
				total_runs?: number | null;
				/** Number of runs that passed. */
				passed?: number | null;
				/** Number of runs that failed. */
				failed?: number | null;
				/** Pass rate as a decimal between 0 and 1. */
				pass_rate?: number | null;
				/** Whether the scenario exhibited flaky behavior (some runs passed, some failed). */
				is_flaky?: boolean | null;
				/** Score distribution statistics including `mean`, `median`, `stddev`, `min`, and `max`. */
				scores?: Record<string, BlandaiJsonValue> | null;
				/** The ID of the worst-performing run. */
				worst_run_id?: string | null;
				/** Most common failure reasons observed across runs. */
				common_failure_modes?: Array<string> | null;
				/** Statistical confidence level. One of `low`, `medium`, or `high`. */
				confidence?: string | null;
			} | null;
			/** Overall aggregated statistics across all scenarios. */
			overall?: {
				/** Average pass rate across all scenarios. */
				avg_pass_rate?: number | null;
				/** Number of scenarios detected as flaky. */
				flaky_count?: number | null;
				/** Number of scenarios that are reliably passing or failing. */
				reliable_count?: number | null;
				/** Total simulation runs across all scenarios. */
				total_runs?: number | null;
			} | null;
		} | null;
		/** ISO 8601 timestamp of when the simulation set was created. */
		created_at?: string | null;
		/** ISO 8601 timestamp of when the simulation set completed (null if still running). */
		completed_at?: string | null;
	};
	'sip.attach': {
		/** Array of successfully configured phone numbers. */
		configured?: Array<BlandaiJsonValue> | null;
		/** Array of phone numbers that failed to configure, with error reasons. */
		failed?: Array<BlandaiJsonValue> | null;
		/** Only returned when using registration-based auth. This is the derived password you must configure in your PBX. */
		register_password_for_pbx?: string | null;
		data?: {
			configured?: Array<string> | null;
			failed?: Array<BlandaiJsonValue> | null;
		} | null;
		errors?: BlandaiJsonValue | null;
	};
	'sip.detach': Record<string, BlandaiJsonValue>;
	'sip.discover': {
		/** Unique identifier for this discovery session. */
		discovery_id?: string | null;
		/** Discovery status: `"running"`, `"completed"`, or `"failed"`. */
		status?: string | null;
		/** The host that was probed. */
		host?: string | null;
		/** IP addresses resolved from DNS A/AAAA lookups. */
		resolved_addresses?: Array<BlandaiJsonValue> | null;
		/** SRV records found for `_sip._udp`, `_sip._tcp`, `_sips._tcp`. */
		srv_records?: Array<BlandaiJsonValue> | null;
		/** Details of each probe attempt including port, transport, response time, response code, and user agent. */
		attempts?: Array<BlandaiJsonValue> | null;
		/** Recommended connection settings: `port`, `transport`, `user_agent`, `detected_system` (e.g., "Asterisk", "FreeSWITCH", "Kamailio"), `codecs`, and `methods`. */
		recommended?: Record<string, BlandaiJsonValue> | null;
		data?: {
			discovery_id?: string | null;
			status?: string | null;
			host?: string | null;
			resolved_addresses?: Array<string> | null;
			srv_records?: Array<BlandaiJsonValue> | null;
			attempts?: Array<{
				port?: number | null;
				transport?: string | null;
				response_time_ms?: number | null;
				response_code?: number | null;
				user_agent?: string | null;
			}> | null;
			recommended?: {
				port?: number | null;
				transport?: string | null;
				detected_system?: string | null;
				codecs?: Array<string> | null;
				methods?: Array<string> | null;
			} | null;
			started_at?: string | null;
			completed_at?: string | null;
		} | null;
		errors?: BlandaiJsonValue | null;
	};
	'sip.generatePassword': {
		/** The generated password. */
		password?: string | null;
		/** The actual length of the generated password (after clamping / preset resolution). */
		length?: number | null;
		data?: {
			password?: string | null;
			length?: number | null;
		} | null;
		errors?: BlandaiJsonValue | null;
	};
	'sip.getConfig': {
		data?: {
			/** Inbound SIP configuration, or `null` if not configured. Includes `number`, `id`, `org_id`, `direction`, `sip_endpoint`, `headers`, `options`, `created_at`, and `updated_at`. Sensitive fields (credentials) are redacted. */
			inbound?: {
				number?: string | null;
				id?: string | null;
				org_id?: string | null;
				direction?: string | null;
				sip_endpoint?: BlandaiJsonValue | null;
				created_at?: string | null;
				updated_at?: string | null;
				headers?: BlandaiJsonValue | null;
				options?: {
					auth_mode?: string | null;
				} | null;
			} | null;
			/** Outbound SIP configuration, or `null` if not configured. Same fields as inbound. */
			outbound?: {
				number?: string | null;
				id?: string | null;
				org_id?: string | null;
				direction?: string | null;
				sip_endpoint?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
				headers?: BlandaiJsonValue | null;
				options?: {
					port?: number | null;
					transport?: string | null;
					secure_media?: boolean | null;
				} | null;
			} | null;
		} | null;
		errors?: BlandaiJsonValue | null;
	};
	'sip.getDiscoveryStatus': Record<string, BlandaiJsonValue>;
	'sip.getOutboundSetup': {
		/** Bland's SIP server hostname for your region (e.g., `us1.sip.bland.ai`). */
		sip_server?: string | null;
		/** SIP signaling port (e.g., `5061`). */
		port?: number | null;
		/** Human-readable setup instructions for configuring your PBX. */
		instructions?: string | null;
		/** Per-number registration credentials (only if `phone_number` is provided and registration auth is configured). Sensitive values are redacted. */
		credentials?: Record<string, BlandaiJsonValue> | null;
		data?: {
			sip_server?: string | null;
			port?: number | null;
			instructions?: string | null;
		} | null;
		errors?: BlandaiJsonValue | null;
	};
	'sip.getTestCallStatus': {
		/** Call status: `"queued"`, `"initiated"`, `"ringing"`, `"in-progress"`, `"completed"`, `"failed"`, `"busy"`, `"no-answer"`. */
		status?: string | null;
		/** Final result enum: `"connected"`, `"failed"`, `"busy"`, `"no_answer"`, `"pending"`. */
		result?: string | null;
		/** Call duration in seconds. */
		duration_seconds?: number | null;
		/** Array of timeline events with `event` (string), `at` (timestamp), and `detail` (string) fields. */
		timeline?: Array<BlandaiJsonValue> | null;
		data?: {
			status?: string | null;
			result?: string | null;
			duration_seconds?: number | null;
			timeline?: Array<{
				event?: string | null;
				at?: string | null;
				detail?: string | null;
			}> | null;
		} | null;
		errors?: BlandaiJsonValue | null;
	};
	'sip.getTrunkHealth': {
		/** Health status: `"healthy"`, `"unreachable"`, or `"unchecked"`. Inbound-only trunks show `"unchecked"` since there is no outbound endpoint to probe. */
		status?: string | null;
		/** Response time of the SIP OPTIONS probe in milliseconds. `null` if unreachable or unchecked. */
		response_time_ms?: number | null;
		/** ISO 8601 timestamp of when the health check was performed. */
		checked_at?: string | null;
		data?: {
			status?: string | null;
			response_time_ms?: number | null;
			checked_at?: string | null;
		} | null;
		errors?: BlandaiJsonValue | null;
	};
	'sip.listCalls': {
		/** Array of call records. Each includes: - `call_id` (string) — Unique SIP Call-ID - `direction` (string) — `"inbound"` or `"outbound"` - `from` (string) — Caller number - `to` (string) — Callee number - `status` (string) — Final SIP status (e.g., `"200 OK"`, `"486 Busy"`) - `sip_code` (number) —… */
		calls?: Array<BlandaiJsonValue> | null;
		data?: {
			calls?: Array<{
				call_id?: string | null;
				direction?: string | null;
				from?: string | null;
				to?: string | null;
				status?: string | null;
				sip_code?: number | null;
				duration_seconds?: number | null;
				started_at?: string | null;
				ended_at?: string | null;
				source_ip?: string | null;
			}> | null;
		} | null;
		errors?: BlandaiJsonValue | null;
	};
	'sip.listFirewallIps': {
		/** Array of static IP addresses for your region: the two signaling IPs first, then the four media IPs. Allow-list all of them and trust all of them as SIP peers. Calls you send to Bland go to the signaling IPs. Transfers and warm transfer consult calls that Bland sends to your SBC connect from the… */
		ip_addresses?: Array<string> | null;
		ports?: {
			/** SIP signaling port and transport (e.g., `"5061 TLS"`). */
			sip?: string | null;
			/** RTP media port range (e.g., `"16384-32768 UDP"`). */
			rtp?: string | null;
		} | null;
		data?: {
			ip_addresses?: Array<string> | null;
			ports?: {
				sip?: string | null;
				rtp?: string | null;
			} | null;
		} | null;
		errors?: BlandaiJsonValue | null;
	};
	'sip.listNumbers': {
		data?: {
			/** Array of SIP number summaries. Each entry includes: - `phone_number` (string) — The phone number in E.164 format - `directions` (array) — List of configured directions (`"inbound"`, `"outbound"`) - `sip_endpoint` (string) — The SIP endpoint (for outbound) - `health_status` (string) — Current… */
			numbers?: Array<{
				phone_number?: string | null;
				directions?: Array<string> | null;
				sip_endpoint?: string | null;
				health_status?: string | null;
			}> | null;
		} | null;
		errors?: BlandaiJsonValue | null;
	};
	'sip.parseDestination': {
		/** Whether the input could be parsed into a usable SIP destination. */
		valid?: boolean | null;
		/** The parsed destination when `valid` is `true`, otherwise `null`. */
		parsed?: {
			/** The resolved host or IP address. */
			host?: string | null;
			/** The port, when present in the input. */
			port?: number | null;
			/** The user part of the SIP URI, when present. */
			user?: string | null;
			/** The transport: `"udp"`, `"tcp"`, or `"tls"`, when present. */
			transport?: string | null;
			/** `true` if the host is a private/non-routable IP address. */
			is_private_ip?: boolean | null;
			/** The normalized SIP destination string. */
			normalized?: string | null;
		} | null;
		data?: {
			valid?: boolean | null;
			parsed?: {
				host?: string | null;
				port?: number | null;
				transport?: string | null;
				is_private_ip?: boolean | null;
				normalized?: string | null;
			} | null;
		} | null;
		errors?: BlandaiJsonValue | null;
	};
	'sip.sendTestCall': {
		/** A unique call identifier. Use this to poll the test call status. */
		call_id?: string | null;
		/** Confirmation message. */
		message?: string | null;
		data?: {
			call_id?: string | null;
			message?: string | null;
		} | null;
		errors?: BlandaiJsonValue | null;
	};
	'sip.updateConfig': Record<string, BlandaiJsonValue>;
	'sip.updateDirection': {
		/** Returned when switching to or updating registration-based auth. Configure this password in your PBX. */
		register_password_for_pbx?: string | null;
	};
	'sms.analyze': {
		/** The response data containing analysis results. */
		data?: {
			/** The status of the analysis operation. Returns "success" on successful completion. */
			status?: string | null;
			/** The ID of the SMS conversation that was analyzed. */
			conversation_id?: string | null;
			/** The ID of the citation schema that was used for analysis. */
			schema_id?: string | null;
			/** The name of the citation schema that was used. */
			schema_name?: string | null;
			/** The total number of variables that were successfully extracted from the conversation. */
			variables_extracted?: number | null;
			/** An object containing the extracted variables as key-value pairs, where keys are variable names and values are the extracted data. */
			extracted_variables?: {
				customer_name?: string | null;
				preferred_time?: string | null;
				service_type?: string | null;
				urgency?: string | null;
				budget_range?: string | null;
			} | null;
			/** An array of citation objects that reference where each variable was found in the conversation. */
			citations?: Array<{
				/** The name of the variable this citation references. */
				variable?: string | null;
				/** The message text where the variable was found. */
				message?: string | null;
				/** The confidence score (0-1) for this extraction. */
				confidence?: number | null;
			}> | null;
			/** The total number of messages in the conversation that were processed. */
			messages_processed?: number | null;
		} | null;
		/** An array of error objects. Empty array when the request is successful. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'sms.clearConversation': Record<string, BlandaiJsonValue>;
	'sms.getA2pStatus': Record<string, BlandaiJsonValue>;
	'sms.listMessages': {
		messages?: string | null;
	};
	'sms.listNumbers': {
		/** A list of phone numbers with SMS configurations. */
		data?: Array<{
			/** The E.164 formatted phone number assigned to the user. */
			phone_number?: string | null;
			/** The configuration used when handling inbound SMS messages. */
			sms_config?: {
				/** When the agent sends a response, we’ll send the message details in a POST request to the URL you specify here, along with chat history. */
				webhook?: string | null;
				/** Request data fields are available to the AI agent during the call when referenced in the associated pathway or task. */
				request_data?: {
					ref?: string | null;
				} | null;
				/** Maximum time to wait for a response. Default is no timeout. */
				time_out?: number | null;
				/** Message sent when the timeout fires, if set. */
				timeout_message?: string | null;
				/** Seconds to wait before sending the warning message, if set. Always less than `time_out`. */
				warning_time?: number | null;
				/** Message sent at `warning_time`, if set. */
				warning_message?: string | null;
				/** Twilio Messaging Service SID, if set. */
				messaging_service_sid?: string | null;
				/** The assistant’s objective or system instruction. */
				objective?: string | null;
				/** A list of tools available to the assistant. */
				tools?: Array<string> | null;
				/** The model’s temperature setting, controlling creativity. */
				temperature?: number | null;
				/** The ID of the linked conversational pathway (if any). On a number attached to a V2 agent, replies run the agent whatever this field holds. It's usually an ID that Bland manages for the agent, but a pathway you set before the attach stays here. This response doesn't name the agent. Use [Get Agent… */
				pathway_id?: string | null;
				/** The specific version of the pathway to use. */
				pathway_version?: string | null;
				/** The ID of the first node to enter in the pathway. */
				start_node_id?: string | null;
				/** When `true`, a new conversation is automatically started if the user texts after the current conversation has ended. When `false`, subsequent messages are stored in the ended conversation without triggering a new reply. */
				restart_after_end_call?: boolean | null;
				/** The timezone used for time-based variables in the conversation (e.g. `"America/New_York"`). */
				timezone?: string | null;
				/** IDs of citation schemas configured for this number. Citations are extracted when conversations end. See [Citations](https://docs.bland.ai/enterprise-features/citations). */
				citation_schema_ids?: Array<string> | null;
				/** IDs of outcomes configured for this number. Outcomes are evaluated when conversations end. See [Outcomes](https://docs.bland.ai/tutorials/outcomes). */
				disposition_ids?: Array<string> | null;
				/** Custom prompt used to generate a conversation summary when the conversation ends. */
				summary_prompt?: string | null;
			} | null;
			/** The number of SMS conversations handled by this number. */
			conversation_count?: number | null;
		}> | null;
		/** Always `null` on success. */
		errors?: BlandaiJsonValue | null;
	};
	'sms.registerA2p': Record<string, BlandaiJsonValue>;
	'sms.send': {
		/** An object confirming the message was accepted for delivery. */
		data?: {
			/** `"processing"`. The message is sent asynchronously after the response. */
			status?: string | null;
			/** Confirmation text for the accepted send. */
			message?: string | null;
			/** ID of the conversation that was created or resumed. */
			conversation_id?: string | null;
			/** ID of the message, to track its delivery and status. Returned only when the request includes `agent_message` or `content_sid`. */
			message_id?: string | null;
		} | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'sms.sendBatch': {
		/** Confirmation that the batch was accepted for processing. */
		data?: {
			/** Confirmation message indicating the batch was queued. */
			message?: string | null;
			/** The `file_id` used for this batch, for reference. */
			batch_id?: string | null;
			/** The ID of the background workflow processing this batch. */
			workflow_id?: string | null;
		} | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
		file_id?: string | null;
		global?: {
			agent_number?: string | null;
			agent_message?: string | null;
		} | null;
		column_mapping?: {
			customer_name?: string | null;
		} | null;
	};
	'sms.updateConfig': {
		/** Contains a confirmation message and the updated SMS configuration. */
		data?: {
			/** Success message confirming the update. */
			message?: string | null;
			/** The updated and sanitized SMS configuration object. */
			sms_config?: {
				webhook?: BlandaiJsonValue | null;
				request_data?: Array<BlandaiJsonValue> | null;
				time_out?: BlandaiJsonValue | null;
				timeout_action?: BlandaiJsonValue | null;
				timeout_message?: BlandaiJsonValue | null;
				warning_time?: BlandaiJsonValue | null;
				warning_message?: BlandaiJsonValue | null;
				messaging_service_sid?: BlandaiJsonValue | null;
				objective?: string | null;
				tools?: Array<BlandaiJsonValue> | null;
				temperature?: number | null;
				pathway_id?: BlandaiJsonValue | null;
				pathway_version?: BlandaiJsonValue | null;
				start_node_id?: BlandaiJsonValue | null;
				restart_after_end_call?: boolean | null;
				timezone?: BlandaiJsonValue | null;
				summary_prompt?: BlandaiJsonValue | null;
				disposition_ids?: BlandaiJsonValue | null;
				citation_schema_ids?: BlandaiJsonValue | null;
			} | null;
		} | null;
		/** `null` on success. If an error occurs, this will be an array of error objects. */
		errors?: Array<{
			/** A human-readable description of the error. */
			message?: string | null;
			/** A machine-readable error code. */
			error?: string | null;
		}> | null;
	};
	'sms.updateNumber': {
		status?: string | null;
	};
	'sms.updateWebhook': {
		status?: string | null;
	};
	'smsConversations.create': {
		/** An object confirming the conversation was created successfully. */
		data?: {
			/** Confirmation text for the successful conversation creation. */
			message?: string | null;
			/** ID of the conversation that was created. */
			conversation_id?: string | null;
		} | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'smsConversations.delete': {
		/** Confirmation message indicating the conversation and messages were deleted. */
		data?: {
			/** A human-readable success message. */
			message?: string | null;
		} | null;
		/** `null` on success, or a list of error objects on failure. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'smsConversations.deleteMessages': {
		/** Object containing confirmation and the count of messages deleted. */
		data?: {
			/** A success message indicating how many messages were marked as deleted. */
			message?: string | null;
			/** The number of messages successfully marked as deleted. */
			deleted_count?: number | null;
		} | null;
		/** `null` on success, or a list of error objects on failure. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'smsConversations.end': {
		data?: {
			/** `false` when the conversation was already over. Nothing is changed and no webhook fires in that case; whatever ended it already sent one. */
			was_active?: boolean | null;
			/** `true` when a human owned the thread at the moment it was ended. */
			was_handed_off?: boolean | null;
			message?: string | null;
			conversation?: {
				id?: string | null;
				is_active?: boolean | null;
				current_node_id?: string | null;
				human_handoff_at?: BlandaiJsonValue | null;
				human_handoff_reason?: BlandaiJsonValue | null;
				human_handoff_metadata?: BlandaiJsonValue | null;
				updated_at?: string | null;
			} | null;
			workflow_id?: string | null;
		} | null;
		errors?: BlandaiJsonValue | null;
	};
	'smsConversations.get': {
		/** The full conversation object, including its messages. */
		data?: {
			/** The unique ID of the conversation. */
			id?: string | null;
			/** ISO timestamp for when the conversation was created. */
			created_at?: string | null;
			/** ISO timestamp for when the conversation was last updated. */
			updated_at?: string | null;
			/** The user's phone number in the conversation. */
			user_number?: string | null;
			/** The assistant's phone number in the conversation. */
			agent_number?: string | null;
			/** Variables stored on the conversation, or `null` if none. */
			variables?: Record<string, BlandaiJsonValue> | null;
			/** The current node ID in the pathway, if any. */
			current_node_id?: string | null;
			/** The UUID of the current pathway being used in this conversation. */
			curr_pathway_id?: string | null;
			/** The specific version of the pathway being used (e.g., "latest", "v1.0"). */
			curr_pathway_version?: string | null;
			/** ISO timestamp when the conversation timed out due to inactivity, if applicable. When set, the conversation will not respond to new user messages but will store them. */
			timed_out_at?: string | null;
			/** Whether the conversation is still active. */
			is_active?: boolean | null;
			/** ISO timestamp set while a human owns the thread. The agent does not reply until the conversation is [resumed](https://docs.bland.ai/api-v1/post/sms-conversations-resume). Messages sent by the rep have `sender: "HUMAN"`. */
			human_handoff_at?: string | null;
			/** Reason supplied at handoff, if any. */
			human_handoff_reason?: string | null;
			/** `source` (`"api"`, `"node"`, or `"dashboard"`), optional `actor`, plus any metadata passed at handoff. */
			human_handoff_metadata?: Record<string, BlandaiJsonValue> | null;
			/** The resolved delivery channel for this conversation: `"sms"`, `"rcs"`, or `"whatsapp"`. Determined based on the input channel and whether the messaging service supports RCS. */
			effective_channel?: string | null;
			/** AI-generated conversation summary, produced when the conversation ends and a summary prompt is configured on the SMS number. */
			summary?: string | null;
			/** Extracted citation variable values from the conversation transcript. Keys are variable names, values are the extracted data. Only populated when citation schemas are configured. */
			citation_variables?: Record<string, BlandaiJsonValue> | null;
			/** The first successful outcome result tag. Provides a quick classification of the conversation outcome without needing to inspect the full `disposition_logs`. */
			disposition_tag?: string | null;
			/** The V2 agent the conversation ran, or `null` for a pathway or persona conversation. Bland records it when the conversation is created. On an agent conversation, `citation_variables`, `disposition_tag`, and `disposition_logs` stay empty, because V1 citations and outcomes don't run.… */
			agent_id?: string | null;
			/** The agent version the conversation ran, when Bland can tell which one. `null` otherwise. */
			agent_version_id?: string | null;
			/** The agent's [Dispositions](https://docs.bland.ai/agents/dispositions#read-the-results) results for the conversation. Present only on an agent conversation, and only when your organization has Dispositions enabled. */
			agent_dispositions?: Array<BlandaiJsonValue> | null;
			/** An array of message objects in the conversation, sorted chronologically. */
			messages?: Array<{
				/** Unique ID of the message. */
				id?: string | null;
				/** ISO timestamp of when the message was created. */
				created_at?: string | null;
				/** The message body. */
				message?: string | null;
				/** Sender phone number. */
				from?: string | null;
				/** Receiver phone number. */
				to?: string | null;
				/** Either `"USER"` or `"AGENT"` to indicate who sent the message. */
				sender?: string | null;
				/** Delivery status of the message. Possible values: `"pending"`, `"queued"`, `"sent"`, `"delivered"`, `"read"`, `"failed"`, `"undelivered"`. The `"read"` status is available for RCS and WhatsApp channels. */
				status?: string | null;
				/** Twilio error code if the message failed, otherwise `null`. */
				error_code?: string | null;
			}> | null;
			/** An array of outcome run results for this conversation. Each entry represents one outcome that was evaluated when the conversation ended. */
			disposition_logs?: Array<{
				/** The ID of the outcome that was run. */
				disposition_id?: string | null;
				/** The version of the outcome's transformation code that was executed. */
				snippet_version?: number | null;
				/** The execution status. `"COMPLETE"` indicates the outcome ran successfully, `"ERROR"` indicates a failure. */
				status?: string | null;
				/** The extracted outcome values, or `null` if the run failed. */
				result?: {
					appointmentBooked?: boolean | null;
					callDisposition?: string | null;
				} | null;
				/** Error message if the outcome run failed, otherwise `null`. */
				error?: string | null;
				/** Execution time in milliseconds. */
				exec_time?: number | null;
			}> | null;
			user_id?: string | null;
			inbound_id?: number | null;
			last_message_at?: string | null;
		} | null;
		/** `null` on success, or a list of error objects if a failure occurred. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'smsConversations.getWebhook': {
		/** The webhook log for this conversation, or `null` if no webhook has been sent. */
		data?: {
			/** The conversation this webhook log belongs to. */
			conversation_id?: string | null;
			/** The webhook URL that was called. */
			url?: string | null;
			/** The full webhook payload that was sent. If the conversation ran a V2 agent, the status payload sent when it ended carries `agent_id`, `agent_version_id`, and `agent_dispositions` instead of `citations` and `dispositions`. See [SMS Conversation… */
			payload?: {
				type?: string | null;
				conversation_id?: string | null;
				status?: string | null;
				phone_number?: string | null;
				agent_number?: string | null;
				channel?: string | null;
				message_count?: number | null;
			} | null;
			/** ISO timestamp for when the webhook log was created. */
			created_at?: string | null;
			/** The organization ID that owns this conversation. */
			user_id?: string | null;
			/** An array of delivery attempt records. Each entry contains: - `sent_at`: ISO timestamp of the delivery attempt - `response_code`: HTTP status code returned by your endpoint, or `null` if the request failed - `response_time`: how long the request took - `send_type`: delivery method (e.g.… */
			metadata?: Array<{
				sent_at?: string | null;
				response_code?: number | null;
				response_time?: string | null;
				send_type?: string | null;
			}> | null;
		} | null;
		/** `null` on success, or a list of error objects if a failure occurred. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'smsConversations.handOff': {
		data?: {
			/** `true` when the conversation was already handed off. The call is idempotent. */
			already_active?: boolean | null;
			/** `id`, `is_active`, `current_node_id`, `human_handoff_at`, `human_handoff_reason`, `human_handoff_metadata`, `updated_at`. */
			conversation?: {
				id?: string | null;
				is_active?: boolean | null;
				current_node_id?: string | null;
				human_handoff_at?: string | null;
				human_handoff_reason?: string | null;
				human_handoff_metadata?: {
					source?: string | null;
					actor?: string | null;
					load_id?: string | null;
				} | null;
				updated_at?: string | null;
			} | null;
			message?: string | null;
		} | null;
		errors?: BlandaiJsonValue | null;
	};
	'smsConversations.list': {
		/** A list of conversations matching the query. */
		data?: Array<{
			/** Unique ID of the conversation. */
			id?: string | null;
			/** ISO timestamp when the conversation was created. */
			created_at?: string | null;
			/** ISO timestamp when the conversation was last updated. */
			updated_at?: string | null;
			/** The user-facing phone number in the conversation. */
			user_number?: string | null;
			/** The assistant's phone number in the conversation. */
			agent_number?: string | null;
			/** Arbitrary variables associated with the conversation. */
			variables?: {
				campaign_id?: string | null;
			} | null;
			/** ID of the current node in the conversational pathway. */
			current_node_id?: string | null;
			/** The UUID of the current pathway being used in this conversation. */
			curr_pathway_id?: string | null;
			/** Indicates whether the conversation is still active. */
			is_active?: boolean | null;
			/** Number of messages in the conversation. */
			message_count?: number | null;
			/** The content of the most recent message, if available. */
			last_message?: string | null;
			/** The timestamp of the most recent message. */
			last_message_at?: string | null;
			/** Tags from pathway nodes visited during the conversation. */
			pathway_tags?: Array<{
				name?: string | null;
				color?: string | null;
			}> | null;
			/** The resolved delivery channel: `"sms"`, `"rcs"`, or `"whatsapp"`. */
			effective_channel?: string | null;
			/** AI-generated conversation summary, if available. */
			summary?: string | null;
			/** Extracted citation variable values, if citation schemas were configured. */
			citation_variables?: Record<string, BlandaiJsonValue> | null;
			/** The first successful outcome result tag, if outcomes were configured. */
			disposition_tag?: string | null;
			/** The V2 agent the conversation ran, or `null` for a pathway or persona conversation. On an agent conversation, `citation_variables` and `disposition_tag` stay empty, and `curr_pathway_id` can be an ID that Bland manages for the agent rather than a pathway you created. */
			agent_id?: string | null;
			/** The agent version the conversation ran, when Bland can tell which one. `null` otherwise. */
			agent_version_id?: string | null;
			/** The agent's [Dispositions](https://docs.bland.ai/agents/dispositions#read-the-results) results for the conversation. Present only when your organization has Dispositions enabled and the page includes an agent conversation. Empty on a conversation that ran no agent. */
			agent_dispositions?: Array<BlandaiJsonValue> | null;
		}> | null;
		/** `null` on success, or a list of errors on failure. */
		errors?: Array<BlandaiJsonValue> | null;
		extra?: {
			pagination?: {
				/** Total number of conversations matching the query. */
				totalItems?: number | null;
				/** Total number of pages available. */
				totalPages?: number | null;
				/** The current page of the response. */
				currentPage?: number | null;
				/** Number of items per page in the current response. */
				pageSize?: number | null;
			} | null;
		} | null;
	};
	'smsConversations.resume': {
		data?: {
			/** `false` when no handoff was active (the node jump still applies). */
			was_active?: boolean | null;
			message?: string | null;
			conversation?: {
				id?: string | null;
				is_active?: boolean | null;
				current_node_id?: string | null;
				human_handoff_at?: BlandaiJsonValue | null;
				human_handoff_reason?: BlandaiJsonValue | null;
				human_handoff_metadata?: BlandaiJsonValue | null;
				updated_at?: string | null;
			} | null;
			status?: string | null;
			message_id?: string | null;
		} | null;
		errors?: BlandaiJsonValue | null;
	};
	'smsConversations.sendMessage': {
		data?: {
			/** Use with delivery status webhooks. */
			message_id?: string | null;
			/** Whether the conversation is currently handed off. */
			human_handoff_active?: boolean | null;
			status?: string | null;
			message?: string | null;
			conversation_id?: string | null;
			sender?: string | null;
		} | null;
		errors?: BlandaiJsonValue | null;
	};
	'smsConversations.update': {
		data?: {
			/** Confirmation message indicating the conversation was updated successfully. */
			message?: string | null;
			/** The updated conversation object containing the new values. */
			conversation?: {
				/** The unique identifier of the conversation. */
				id?: string | null;
				/** The current active status of the conversation. */
				is_active?: boolean | null;
				/** ISO 8601 timestamp of when the conversation was last updated. */
				updated_at?: string | null;
			} | null;
		} | null;
		errors?: BlandaiJsonValue | null;
	};
	'testAnalytics.get': {
		/** Total number of test runs in the time window. */
		total_runs?: number | null;
		/** Number of test runs that passed. */
		passed?: number | null;
		/** Number of test runs that failed. */
		failed?: number | null;
		/** Pass rate as a decimal from 0 to 1. */
		pass_rate?: number | null;
		/** Average score across all runs, from 0 to 1. */
		avg_score?: number | null;
		/** Individual run summaries for the time window. */
		runs?: Array<{
			id?: string | null;
			scenario_id?: string | null;
			scenario_name?: string | null;
			status?: string | null;
			score?: number | null;
			created_at?: string | null;
		}> | null;
	};
	'testAnalytics.getEnhanced': {
		/** Total number of test runs in the time window. */
		total_runs?: number | null;
		/** Number of test runs that passed. */
		passed?: number | null;
		/** Number of test runs that failed. */
		failed?: number | null;
		/** Pass rate as a decimal from 0 to 1. */
		pass_rate?: number | null;
		/** Average score across all runs, from 0 to 1. */
		avg_score?: number | null;
		/** Overall health score for the pathway, from 0 to 1. Combines pass rate, trend direction, and reliability. */
		health_score?: number | null;
		/** Reliability score measuring consistency of results over time, from 0 to 1. */
		reliability_score?: number | null;
		/** Trend analysis for the time window. */
		trend?: {
			/** Weekly trend direction. One of: `improving`, `declining`, `stable`. */
			weekly?: string | null;
			/** Daily pass rate data points. */
			daily_pass_rates?: Array<{
				/** The date in ISO 8601 format. */
				date?: string | null;
				/** Pass rate for that date, from 0 to 1. */
				rate?: number | null;
				/** Number of runs on that date. */
				count?: number | null;
			}> | null;
		} | null;
		/** Failure data per node for building a heatmap visualization. */
		node_failure_heatmap?: Array<{
			/** The node ID. */
			node_id?: string | null;
			/** The display name of the node. */
			node_name?: string | null;
			/** Number of times a test failed at or through this node. */
			failure_count?: number | null;
			/** Total number of times this node was traversed across all runs. */
			total_traversals?: number | null;
			/** Failure rate for this node, from 0 to 1. */
			failure_rate?: number | null;
		}> | null;
		/** The node with the highest failure rate, or `null` if no failures exist. */
		weakest_link?: {
			/** The node ID. */
			node_id?: string | null;
			/** The display name of the node. */
			node_name?: string | null;
			/** Failure rate for this node, from 0 to 1. */
			failure_rate?: number | null;
		} | null;
		/** Flow data for building a Sankey diagram of test run traversals. */
		sankey_data?: {
			/** Array of nodes in the flow. */
			nodes?: Array<{
				/** The node ID. */
				id?: string | null;
				/** The display name of the node. */
				name?: string | null;
				/** The node type (e.g., `Default`, `Transfer`, `End Call`). */
				type?: string | null;
				/** The node category for coloring (e.g., `start`, `middle`, `end`, `error`). */
				category?: string | null;
			}> | null;
			/** Array of links (edges) between nodes. */
			links?: Array<{
				/** The source node ID. */
				source?: string | null;
				/** The target node ID. */
				target?: string | null;
				/** Total number of traversals along this link. */
				value?: number | null;
				/** Number of traversals from passing runs. */
				pass_count?: number | null;
				/** Number of traversals from failing runs. */
				fail_count?: number | null;
			}> | null;
		} | null;
	};
	'testRuns.analyze': {
		/** The AI-generated analysis of the failed test run. */
		analysis?: {
			/** Description of why the test failed. */
			root_cause?: string | null;
			/** An array of suggested fixes for the failure. */
			suggestions?: Array<{
				/** The type of suggested change. One of: `prompt_change`, `node_config`, `flow_change`, `tone_improvement`. */
				type?: string | null;
				/** The ID of the node the suggestion applies to. */
				target_node_id?: string | null;
				/** The display name of the node the suggestion applies to. */
				target_node_name?: string | null;
				/** A human-readable description of the issue and what should change. */
				description?: string | null;
				/** The specific change to make (e.g., updated prompt text or configuration value). */
				suggested_change?: string | null;
				/** Confidence score for this suggestion, from 0 to 1. */
				confidence?: number | null;
			}> | null;
			/** A map of node IDs to their display names, covering all nodes referenced in the analysis. */
			node_id_to_name?: {
				node_8f3a2b1c?: string | null;
				node_4d7e9f0a?: string | null;
				node_1a2b3c4d?: string | null;
				node_5e6f7a8b?: string | null;
			} | null;
		} | null;
	};
	'testRuns.get': {
		/** The unique identifier for the test run. */
		id?: string | null;
		/** The ID of the scenario that was executed. */
		scenario_id?: string | null;
		/** The current status of the run. One of: `PENDING`, `RUNNING`, `PASSED`, `FAILED`, `ERROR`, `CANCELLED`. */
		status?: string | null;
		/** The full conversation history between the simulated persona and the agent. Each entry contains: - `role` - Either `user` (the persona) or `assistant` (the agent). - `content` - The text spoken in that turn. */
		chat_history?: Array<{
			role?: string | null;
			content?: string | null;
		}> | null;
		/** Variables that were extracted or set during the test run. Keys are variable names, values are the extracted values. */
		variables_extracted?: {
			appointment_date?: string | null;
			appointment_time?: string | null;
			service_type?: string | null;
		} | null;
		/** An ordered list of pathway node IDs that were visited during the test run. */
		nodes_visited?: Array<string> | null;
		/** The node ID where the conversation ended. */
		current_node_id?: string | null;
		/** The total number of conversational turns in the test run. */
		turn_count?: number | null;
		/** The total duration of the test run in milliseconds. */
		duration_ms?: number | null;
		/** A score between 0 and 1 representing how well the agent performed across all assertions and evaluations. */
		overall_score?: number | null;
		/** A detailed tone analysis of the agent's responses. Contains: - `naturalness` - Score (0-1) for how natural the agent sounded. - `conciseness` - Score (0-1) for response brevity and clarity. - `empathy` - Score (0-1) for empathetic responses. - `flow_preservation` - Score (0-1) for maintaining… */
		bland_tone_score?: {
			naturalness?: number | null;
			conciseness?: number | null;
			empathy?: number | null;
			flow_preservation?: number | null;
			back_channeling?: number | null;
			topic_transitions?: number | null;
			overall_tone_score?: number | null;
			issues?: Array<BlandaiJsonValue> | null;
			examples?: Array<{
				turn?: number | null;
				category?: string | null;
				text?: string | null;
				sentiment?: string | null;
			}> | null;
		} | null;
		/** Results for each assertion defined in the scenario. Each entry includes the assertion configuration and whether it passed or failed. */
		assertion_results?: Array<{
			assertion_id?: string | null;
			type?: string | null;
			target?: string | null;
			expected?: string | null;
			passed?: boolean | null;
			field?: string | null;
		}> | null;
		/** If the run status is `ERROR`, this contains a description of what went wrong. Otherwise `null`. */
		error_message?: string | null;
		/** ISO 8601 timestamp for when the run was created. */
		created_at?: string | null;
		pathway_id?: string | null;
		persona_id?: string | null;
		batch_id?: BlandaiJsonValue | null;
	};
	'testRuns.list': {
		/** An array of test run objects. Each run includes scenario information and assertion results. */
		runs?: Array<{
			id?: string | null;
			scenario_id?: string | null;
			pathway_id?: string | null;
			persona_id?: string | null;
			batch_id?: BlandaiJsonValue | null;
			status?: string | null;
			overall_score?: number | null;
			turn_count?: number | null;
			duration_ms?: number | null;
			created_at?: string | null;
			scenario?: {
				id?: string | null;
				name?: string | null;
			} | null;
			assertion_results?: Array<{
				assertion_id?: string | null;
				type?: string | null;
				target?: string | null;
				expected?: string | null;
				passed?: boolean | null;
			}> | null;
		}> | null;
		/** The total number of runs matching the applied filters. */
		total_count?: number | null;
	};
	'testScenarios.create': {
		/** Unique identifier for the created scenario. */
		id?: string | null;
		/** Organization ID that owns this scenario. */
		org_id?: string | null;
		/** The pathway ID being tested (null if testing a persona). */
		pathway_id?: string | null;
		/** The persona ID being tested (null if testing a pathway). */
		persona_id?: string | null;
		/** Name of the scenario. */
		name?: string | null;
		/** Description of the scenario. */
		description?: string | null;
		/** Scenario category. */
		category?: string | null;
		/** Type of scenario. */
		scenario_type?: string | null;
		/** Prompt for the simulated caller. */
		tester_persona_prompt?: string | null;
		/** Display name for the tester persona. */
		tester_persona_name?: string | null;
		/** Maximum conversation turns. */
		max_turns?: number | null;
		/** Custom request data. */
		request_data?: Record<string, BlandaiJsonValue> | null;
		/** Starting node ID. */
		start_node_id?: string | null;
		/** Whether Bland Tone scoring is enabled. */
		bland_tone_enabled?: boolean | null;
		/** Whether this scenario is required for promotion. */
		is_required_for_promotion?: boolean | null;
		/** Whether the scenario is enabled. */
		enabled?: boolean | null;
		/** Pre-seeded messages for replay scenarios. */
		input_messages?: Array<BlandaiJsonValue> | null;
		/** Additional instructions for test execution. */
		advanced_instructions?: string | null;
		/** Arbitrary metadata. */
		metadata?: Record<string, BlandaiJsonValue> | null;
		/** Array of assertion objects. */
		assertions?: Array<{
			/** Unique identifier for the assertion. */
			id?: string | null;
			/** The assertion type. */
			type?: string | null;
			/** Display name for the assertion. */
			name?: string | null;
			/** Type-specific configuration. */
			config?: {
				prompt?: string | null;
				output_type?: string | null;
				threshold?: number | null;
			} | null;
			/** Whether this assertion must pass. */
			is_required?: boolean | null;
			/** Weight of this assertion in the overall score. */
			weight?: number | null;
			/** Evaluation order. */
			order?: number | null;
		}> | null;
		/** ISO 8601 timestamp of when the scenario was created. */
		created_at?: string | null;
	};
	'testScenarios.delete': {
		/** Whether the scenario was successfully deleted. */
		deleted?: boolean | null;
	};
	'testScenarios.generateFromCall': {
		/** An AI-generated name summarizing the scenario. */
		name?: string | null;
		/** An AI-generated description of what the scenario tests based on the call transcript. */
		description?: string | null;
		/** The inferred category for the scenario (e.g., `HAPPY_PATH`, `EDGE_CASE`, `ANGRY_CALLER`). */
		category?: string | null;
		/** An AI-generated prompt that instructs the simulated caller to replicate the behavior observed in the original call. */
		tester_persona_prompt?: string | null;
		/** A name for the simulated caller persona derived from the call. */
		tester_persona_name?: string | null;
		/** The pathway the scenario is bound to (if provided). */
		pathway_id?: string | null;
		/** The persona the scenario is bound to (if provided). */
		persona_id?: string | null;
		/** Request data extracted from the call with sensitive fields automatically removed. */
		request_data?: {
			customer_name?: string | null;
			account_id?: string | null;
			appointment_type?: string | null;
		} | null;
	};
	'testScenarios.get': {
		/** Unique identifier for the scenario. */
		id?: string | null;
		/** Organization ID that owns this scenario. */
		org_id?: string | null;
		/** The pathway ID being tested (null if testing a persona). */
		pathway_id?: string | null;
		/** The persona ID being tested (null if testing a pathway). */
		persona_id?: string | null;
		/** Name of the scenario. */
		name?: string | null;
		/** Description of the scenario. */
		description?: string | null;
		/** Scenario category. */
		category?: string | null;
		/** Type of scenario. */
		scenario_type?: string | null;
		/** Prompt for the simulated caller. */
		tester_persona_prompt?: string | null;
		/** Display name for the tester persona. */
		tester_persona_name?: string | null;
		/** Maximum conversation turns. */
		max_turns?: number | null;
		/** Custom request data. */
		request_data?: Record<string, BlandaiJsonValue> | null;
		/** Starting node ID. */
		start_node_id?: string | null;
		/** Whether Bland Tone scoring is enabled. */
		bland_tone_enabled?: boolean | null;
		/** Whether this scenario is required for promotion. */
		is_required_for_promotion?: boolean | null;
		/** Whether the scenario is enabled. */
		enabled?: boolean | null;
		/** Pre-seeded messages for replay scenarios. */
		input_messages?: Array<BlandaiJsonValue> | null;
		/** Additional instructions for test execution. */
		advanced_instructions?: string | null;
		/** Arbitrary metadata. */
		metadata?: Record<string, BlandaiJsonValue> | null;
		/** Array of assertion objects. */
		assertions?: Array<{
			/** Unique identifier for the assertion. */
			id?: string | null;
			/** The assertion type. */
			type?: string | null;
			/** Display name for the assertion. */
			name?: string | null;
			/** Type-specific configuration. */
			config?: {
				prompt?: string | null;
				output_type?: string | null;
				threshold?: number | null;
			} | null;
			/** Whether this assertion must pass. */
			is_required?: boolean | null;
			/** Weight of this assertion in the overall score. */
			weight?: number | null;
			/** Evaluation order. */
			order?: number | null;
		}> | null;
		/** ISO 8601 timestamp of when the scenario was created. */
		created_at?: string | null;
		/** ISO 8601 timestamp of when the scenario was last updated. */
		updated_at?: string | null;
	};
	'testScenarios.getBatch': {
		/** The unique identifier for the test batch. */
		id?: string | null;
		/** The overall status of the batch. One of: `PENDING`, `RUNNING`, `PASSED`, `FAILED`, `ERROR`, `CANCELLED`. */
		status?: string | null;
		/** The total number of scenarios included in the batch. */
		total_scenarios?: number | null;
		/** The number of scenarios that passed all assertions. */
		passed_scenarios?: number | null;
		/** The number of scenarios that failed one or more assertions. */
		failed_scenarios?: number | null;
		/** How the batch was triggered. For example, `api`, `dashboard`, or `ci`. */
		trigger_source?: string | null;
		/** Whether the pathway version should be automatically promoted to production if all scenarios pass. */
		publish_on_pass?: boolean | null;
		/** An array of test run objects with scenario information. Each run includes the run details and the associated scenario metadata. */
		runs?: Array<{
			id?: string | null;
			scenario_id?: string | null;
			status?: string | null;
			overall_score?: number | null;
			turn_count?: number | null;
			duration_ms?: number | null;
			created_at?: string | null;
			scenario?: {
				id?: string | null;
				name?: string | null;
			} | null;
			assertion_results?: Array<{
				assertion_id?: string | null;
				type?: string | null;
				target?: string | null;
				expected?: string | null;
				passed?: boolean | null;
			}> | null;
		}> | null;
		created_at?: string | null;
	};
	'testScenarios.list': {
		/** Array of scenario objects, each including assertions and the most recent run. */
		scenarios?: Array<{
			/** Unique identifier for the scenario. */
			id?: string | null;
			/** Organization ID that owns this scenario. */
			org_id?: string | null;
			/** The pathway ID being tested (null if testing a persona). */
			pathway_id?: string | null;
			/** The persona ID being tested (null if testing a pathway). */
			persona_id?: string | null;
			/** Name of the scenario. */
			name?: string | null;
			/** Description of the scenario. */
			description?: string | null;
			/** Scenario category. */
			category?: string | null;
			/** Type of scenario. */
			scenario_type?: string | null;
			/** Prompt for the simulated caller. */
			tester_persona_prompt?: string | null;
			/** Display name for the tester persona. */
			tester_persona_name?: string | null;
			/** Maximum conversation turns. */
			max_turns?: number | null;
			/** Whether Bland Tone scoring is enabled. */
			bland_tone_enabled?: boolean | null;
			/** Whether this scenario is required for promotion. */
			is_required_for_promotion?: boolean | null;
			/** Whether the scenario is enabled. */
			enabled?: boolean | null;
			/** Array of assertion objects. */
			assertions?: Array<{
				id?: string | null;
				type?: string | null;
				name?: string | null;
				config?: {
					prompt?: string | null;
					output_type?: string | null;
					threshold?: number | null;
					node_id?: string | null;
				} | null;
				is_required?: boolean | null;
				weight?: number | null;
				order?: number | null;
			}> | null;
			/** The most recent test run for this scenario (null if never run). */
			most_recent_run?: {
				id?: string | null;
				status?: string | null;
				score?: number | null;
				completed_at?: string | null;
			} | null;
			/** ISO 8601 timestamp of when the scenario was created. */
			created_at?: string | null;
			/** ISO 8601 timestamp of when the scenario was last updated. */
			updated_at?: string | null;
		}> | null;
	};
	'testScenarios.run': {
		/** The unique identifier for the test run. */
		run_id?: string | null;
		/** The current status of the run. Will be `RUNNING` immediately after creation. */
		status?: string | null;
	};
	'testScenarios.runBatch': {
		/** The unique identifier for the test batch. */
		batch_id?: string | null;
		/** An array of run entries, one per scenario. Each entry contains: - `run_id` - The unique identifier for the individual test run. - `scenario_id` - The scenario ID associated with this run. */
		runs?: Array<{
			run_id?: string | null;
			scenario_id?: string | null;
		}> | null;
	};
	'testScenarios.update': {
		/** Unique identifier for the scenario. */
		id?: string | null;
		/** Organization ID that owns this scenario. */
		org_id?: string | null;
		/** The pathway ID being tested (null if testing a persona). */
		pathway_id?: string | null;
		/** The persona ID being tested (null if testing a pathway). */
		persona_id?: string | null;
		/** Name of the scenario. */
		name?: string | null;
		/** Description of the scenario. */
		description?: string | null;
		/** Scenario category. */
		category?: string | null;
		/** Type of scenario. */
		scenario_type?: string | null;
		/** Prompt for the simulated caller. */
		tester_persona_prompt?: string | null;
		/** Display name for the tester persona. */
		tester_persona_name?: string | null;
		/** Maximum conversation turns. */
		max_turns?: number | null;
		/** Custom request data. */
		request_data?: Record<string, BlandaiJsonValue> | null;
		/** Starting node ID. */
		start_node_id?: string | null;
		/** Whether Bland Tone scoring is enabled. */
		bland_tone_enabled?: boolean | null;
		/** Whether this scenario is required for promotion. */
		is_required_for_promotion?: boolean | null;
		/** Whether the scenario is enabled. */
		enabled?: boolean | null;
		/** Pre-seeded messages for replay scenarios. */
		input_messages?: Array<BlandaiJsonValue> | null;
		/** Additional instructions for test execution. */
		advanced_instructions?: string | null;
		/** Arbitrary metadata. */
		metadata?: Record<string, BlandaiJsonValue> | null;
		/** Array of assertion objects. */
		assertions?: Array<{
			/** Unique identifier for the assertion. */
			id?: string | null;
			/** The assertion type. */
			type?: string | null;
			/** Display name for the assertion. */
			name?: string | null;
			/** Type-specific configuration. */
			config?: {
				prompt?: string | null;
				output_type?: string | null;
				threshold?: number | null;
				node_id?: string | null;
			} | null;
			/** Whether this assertion must pass. */
			is_required?: boolean | null;
			/** Weight of this assertion in the overall score. */
			weight?: number | null;
			/** Evaluation order. */
			order?: number | null;
		}> | null;
		/** ISO 8601 timestamp of when the scenario was created. */
		created_at?: string | null;
		/** ISO 8601 timestamp of when the scenario was last updated. */
		updated_at?: string | null;
	};
	'testTemplates.clone': {
		/** The newly created scenario object cloned from the template. - `id` (string): The unique identifier for the new scenario. - `name` (string): The scenario name. - `description` (string): The scenario description. - `category` (string): The category inherited from the template. -… */
		scenario?: {
			id?: string | null;
			name?: string | null;
			description?: string | null;
			category?: string | null;
			tester_persona_prompt?: string | null;
			tester_persona_name?: string | null;
			pathway_id?: string | null;
			persona_id?: BlandaiJsonValue | null;
			max_turns?: number | null;
			request_data?: Record<string, BlandaiJsonValue> | null;
			start_node_id?: BlandaiJsonValue | null;
			bland_tone_enabled?: boolean | null;
			is_required_for_promotion?: boolean | null;
			assertions?: Array<{
				type?: string | null;
				config?: {
					max_ms?: number | null;
				} | null;
				description?: string | null;
			}> | null;
			created_at?: string | null;
		} | null;
	};
	'testTemplates.list': {
		/** An array of template scenario objects. Each template contains the following fields: - `id` (string): The unique identifier for the template. - `name` (string): The display name of the template. - `description` (string): A description of what the template tests. - `category` (string): The… */
		templates?: Array<{
			id?: string | null;
			name?: string | null;
			description?: string | null;
			category?: string | null;
			tester_persona_prompt?: string | null;
			tester_persona_name?: string | null;
			max_turns?: number | null;
			assertions?: Array<{
				type?: string | null;
				config?: {
					max_ms?: number | null;
					tone?: string | null;
					node_name?: string | null;
				} | null;
				description?: string | null;
			}> | null;
		}> | null;
	};
	'tools.create': {
		/** `"success"` on success, `"error"` on failure. */
		status?: string | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** The ID of the newly created tool. */
			id?: string | null;
		} | null;
		name?: string | null;
		description?: string | null;
		integration?: string | null;
		action?: string | null;
		input_schema?: {
			type?: string | null;
			properties?: {
				channel?: {
					type?: string | null;
				} | null;
				message?: {
					type?: string | null;
				} | null;
			} | null;
			required?: Array<string> | null;
		} | null;
		speech?: string | null;
		timeout?: number | null;
	};
	'tools.getLogStats': {
		/** Array of aggregated result objects. Each entry contains the grouped dimensions and the requested metric values. */
		results?: Array<{
			/** Integration key (present when grouped by `integration`). */
			integration?: string | null;
			/** Action name (present when grouped by `action`). */
			action?: string | null;
			/** Execution status (present when grouped by `status`). */
			status?: string | null;
			/** Tool ID (present when grouped by `tool_id`). */
			tool_id?: string | null;
			/** Date string (present when grouped by `date`). */
			date?: string | null;
			/** Total execution count (present when `count` is in `metrics`). */
			count?: number | null;
			/** Average execution time in ms (present when `execution_time_ms:avg` is in `metrics`). */
			execution_time_ms_avg?: number | null;
			/** Average input size in KB (present when `input_size_kb:avg` is in `metrics`). */
			input_size_kb_avg?: number | null;
			/** Average output size in KB (present when `output_size_kb:avg` is in `metrics`). */
			output_size_kb_avg?: number | null;
		}> | null;
		/** Metadata about the query that was executed. */
		meta?: {
			group_by?: Array<string> | null;
			metrics?: Array<string> | null;
			period?: string | null;
		} | null;
	};
	'tools.list': {
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** Array of integration tool objects. */
			tools?: Array<{
				/** Unique identifier for the tool (prefixed with `TL-`). */
				id?: string | null;
				/** The tool's name. */
				name?: string | null;
				/** The tool's description. */
				description?: string | null;
				/** The integration key (e.g. `"slack"`). */
				integration?: string | null;
				/** The action within the integration. */
				action?: string | null;
				/** JSON Schema for the tool's input parameters. */
				input_schema?: {
					type?: string | null;
					properties?: {
						channel?: {
							type?: string | null;
						} | null;
						message?: {
							type?: string | null;
						} | null;
					} | null;
					required?: Array<string> | null;
				} | null;
				/** Text the AI says while using this tool. */
				speech?: string | null;
				/** Timeout in milliseconds. */
				timeout?: number | null;
				/** Whether response caching is enabled. */
				cache?: boolean | null;
				/** Maximum retry attempts. */
				max_retries?: number | null;
				/** Seconds between retries. */
				cooldown?: number | null;
				/** Human-readable label, if set. */
				label?: string | null;
				/** Whether the tool is active and available for use. */
				is_active?: boolean | null;
				/** Whether the tool is in draft state. */
				is_draft?: boolean | null;
				/** Whether the tool is publicly visible. */
				public?: boolean | null;
				/** ISO 8601 timestamp of when the tool was created. */
				created_at?: string | null;
			}> | null;
			/** Pagination metadata. */
			pagination?: {
				/** The current page number. */
				page?: number | null;
				/** Number of results per page. */
				limit?: number | null;
				/** Whether there are additional pages of results. */
				hasMore?: boolean | null;
				/** The next page number, or `null` if there are no more pages. */
				nextPage?: number | null;
			} | null;
		} | null;
	};
	'tools.listLogs': {
		/** Array of tool execution log entries. */
		logs?: Array<{
			/** Unique log entry identifier. */
			id?: string | null;
			/** ID of the tool that was executed. */
			tool_id?: string | null;
			/** ID of the resource used, if any. */
			resource_id?: string | null;
			/** Integration key that was invoked. */
			integration?: string | null;
			/** Action that was invoked. */
			action?: string | null;
			/** Execution result: `"success"` or `"error"`. */
			status?: string | null;
			/** ID of the call that triggered this execution. */
			call_id?: string | null;
			/** Time taken to execute the tool in milliseconds. */
			execution_time_ms?: number | null;
			/** Size of the input payload in KB. */
			input_size_kb?: number | null;
			/** Size of the output payload in KB. */
			output_size_kb?: number | null;
			/** Error category if the execution failed. */
			error_type?: string | null;
			/** ISO 8601 timestamp of when the execution occurred. */
			created_at?: string | null;
		}> | null;
		/** Total number of logs matching the filters. */
		totalLogs?: number | null;
		/** Total number of pages. */
		totalPages?: number | null;
		/** The current page number. */
		currentPage?: number | null;
		/** Number of results per page. */
		pageSize?: number | null;
	};
	'tools.update': {
		/** `"success"` on success, `"error"` on failure. */
		status?: string | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** The ID of the updated tool. */
			id?: string | null;
		} | null;
		description?: string | null;
		timeout?: number | null;
	};
	'tornado.cancel': {
		/** Whether the session was successfully cancelled. */
		cancelled?: boolean | null;
	};
	'tornado.getActive': {
		/** The unique identifier for the tornado session. */
		session_id?: string | null;
		/** Current status of the session. Will be `RUNNING` for active sessions. */
		status?: string | null;
		/** The pathway being tested and fixed. */
		pathway_id?: string | null;
		/** The persona ID (null if testing a pathway directly). */
		persona_id?: string | null;
		/** The current fix iteration number. */
		current_iteration?: number | null;
		/** The maximum number of fix iterations configured. */
		max_iterations?: number | null;
		/** Total number of scenarios being tested. */
		total_scenarios?: number | null;
		/** Number of scenarios currently passing. */
		passed_scenarios?: number | null;
		/** Number of scenarios currently failing. */
		failed_scenarios?: number | null;
		/** ISO 8601 timestamp of when the session was created. */
		created_at?: string | null;
	};
	'tornado.getStatus': {
		/** The unique identifier for the tornado session. */
		session_id?: string | null;
		/** Current status of the session. One of `RUNNING`, `COMPLETED_ALL_PASSED`, `COMPLETED_PARTIAL`, `TIMEOUT`, `STUCK`, `CANCELLED`, or `ERROR`. */
		status?: string | null;
		/** The current or final iteration number. */
		current_iteration?: number | null;
		/** The maximum number of fix iterations configured. */
		max_iterations?: number | null;
		/** Total number of scenarios being tested. */
		total_scenarios?: number | null;
		/** Number of scenarios currently passing. */
		passed_scenarios?: number | null;
		/** Number of scenarios currently failing. */
		failed_scenarios?: number | null;
		/** Number of scenarios that failed across multiple iterations with the same root cause. */
		unfixable_count?: number | null;
		/** IDs of scenarios deemed unfixable. */
		unfixable_ids?: Array<string> | null;
		/** Array of iteration objects describing each fix cycle. */
		iterations?: Array<{
			/** The iteration number. */
			iteration?: number | null;
			/** The test batch ID for this iteration. */
			batch_id?: string | null;
			/** ISO 8601 timestamp of when the iteration started. */
			started_at?: string | null;
			/** ISO 8601 timestamp of when the iteration completed. */
			completed_at?: string | null;
			/** Scenario IDs that passed in this iteration. */
			passed_ids?: Array<string> | null;
			/** Scenario IDs that failed in this iteration. */
			failed_ids?: Array<string> | null;
			/** Scenario IDs newly marked as unfixable in this iteration. */
			newly_unfixable_ids?: Array<string> | null;
			/** The fix plan generated for this iteration. */
			fix_plan?: {
				/** Array of individual fixes to be applied. */
				fixes?: Array<{
					id?: string | null;
					target_node?: string | null;
					description?: string | null;
					type?: string | null;
				}> | null;
				/** Ordered list of fix IDs by priority. */
				priority_order?: Array<string> | null;
			} | null;
			/** An excerpt of the normalized prompt after fixes were applied. */
			norm_prompt_excerpt?: string | null;
		}> | null;
		/** Time elapsed since the session started in milliseconds. */
		elapsed_ms?: number | null;
		/** The timeout configured for this session in milliseconds. */
		timeout_ms?: number | null;
		/** The pathway version created from the applied fixes. */
		forked_version?: number | null;
	};
	'tornado.start': {
		/** The unique identifier for the tornado session. */
		session_id?: string | null;
		/** The initial status of the session. Will be `RUNNING` upon creation. */
		status?: string | null;
		/** The pathway being tested and fixed. */
		pathway_id?: string | null;
		/** The maximum number of fix iterations configured. */
		max_iterations?: number | null;
		/** The timeout configured for this session in milliseconds. */
		timeout_ms?: number | null;
		/** ISO 8601 timestamp of when the session was created. */
		created_at?: string | null;
	};
	'translationSessions.create': {
		data?: {
			/** Unique identifier for the session. Use it with the GET and DELETE endpoints. */
			session_id?: string | null;
			/** WebSocket URL to connect to. **Treat this as opaque** — connect to it exactly as returned. Do not parse or reconstruct it. */
			ws_url?: string | null;
			/** Session token. Already embedded in `ws_url`; returned separately for reference. */
			token?: string | null;
			/** ISO timestamp. Connect to `ws_url` before this time (10 minutes after creation) or the session is abandoned. */
			expires_at?: string | null;
			/** The resolved maximum session length. */
			max_duration_seconds?: number | null;
		} | null;
		/** Array of error objects if the request failed */
		errors?: Array<{
			error?: string | null;
			message?: string | null;
		}> | null;
	};
	'translationSessions.end': {
		data?: {
			session_id?: string | null;
			status?: string | null;
			source_language?: string | null;
			target_language?: string | null;
			voice_id?: BlandaiJsonValue | null;
			audio_protocol?: string | null;
			sample_rate?: number | null;
			max_duration_seconds?: number | null;
			end_reason?: string | null;
			session_seconds?: BlandaiJsonValue | null;
			billable_minutes?: BlandaiJsonValue | null;
			created_at?: string | null;
			started_at?: BlandaiJsonValue | null;
			ended_at?: string | null;
		} | null;
		errors?: BlandaiJsonValue | null;
	};
	'translationSessions.get': {
		data?: {
			/** Unique identifier for the session */
			session_id?: string | null;
			/** One of `PENDING` (created, WebSocket not yet connected), `ACTIVE` (audio flowing), `ENDED`, `FAILED`, `EXPIRED` (hit max duration), `ABANDONED` (never connected before token expiry) */
			status?: string | null;
			/** Source language code */
			source_language?: string | null;
			/** Target language code */
			target_language?: string | null;
			/** Voice used for translated speech, or `null` for the default */
			voice_id?: string | null;
			/** `pcm16` or `twilio_ulaw` */
			audio_protocol?: string | null;
			/** Inbound sample rate for `pcm16` sessions; `null` for `twilio_ulaw` */
			sample_rate?: number | null;
			/** Configured maximum session length */
			max_duration_seconds?: number | null;
			/** Why the session ended: `client_disconnect`, `max_duration`, `error`, or `api_terminated`. `null` while the session is pending or active. */
			end_reason?: string | null;
			/** Connected duration in seconds. `null` until the session ends. */
			session_seconds?: number | null;
			/** Billed minutes (`session_seconds` rounded up to the next minute). `null` until the session ends. */
			billable_minutes?: number | null;
			/** ISO timestamp of session creation */
			created_at?: string | null;
			/** ISO timestamp of the WebSocket connection, or `null` if it never connected */
			started_at?: string | null;
			/** ISO timestamp of session end, or `null` while pending or active */
			ended_at?: string | null;
		} | null;
		/** Array of error objects if the request failed */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'triage.createCategory': {
		data?: {
			/** UUID of the new category. */
			id?: string | null;
			org_id?: string | null;
			name?: string | null;
			created_at?: string | null;
		} | null;
		/** `null` on success. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'triage.listAgents': {
		/** `null` on success. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** Array of agent profiles. */
			items?: Array<{
				/** Internal UUID of the agent profile. Sessions on an issue carry this ID as `agent_profile_id`. */
				id?: string | null;
				/** Backing provider for this agent. Currently `blandcode` for Norm. */
				provider_type?: string | null;
				/** Human-readable name shown in the dashboard. Always `Norm` for the built-in profile. */
				display_name?: string | null;
				description?: string | null;
				/** Whether this agent is available for new sessions. */
				is_active?: boolean | null;
			}> | null;
			/** Cursor for the next page, or `null`. */
			next_cursor?: string | null;
		} | null;
	};
	'triage.listCategories': {
		/** `null` on success. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** Array of categories. */
			items?: Array<{
				/** `built-in:<name>` for default categories, UUID for custom categories. */
				id?: string | null;
				org_id?: string | null;
				/** Display name. 1-64 characters. */
				name?: string | null;
				created_at?: string | null;
			}> | null;
			/** Cursor for the next page, or `null`. */
			next_cursor?: string | null;
		} | null;
	};
	'triage.listFlagTypes': {
		/** `null` on success. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** Array of flag types. */
			items?: Array<{
				/** The normalized flag type (lower_snake_case). */
				type?: string | null;
				/** The note from the most recently filed flag of this type. Empty string if none of the flags carried a note. */
				description?: string | null;
				/** How many flags of this type currently exist in your org. */
				usage_count?: number | null;
				/** ISO 8601 timestamp of the most recent flag of this type. */
				last_used_at?: string | null;
			}> | null;
			/** Cursor for the next page, or `null`. */
			next_cursor?: string | null;
		} | null;
	};
	'triageIssues.addComment': {
		/** An `IssueTimelineEntry` with `entry_kind: "issue"` and `type: "comment"`. */
		data?: {
			entry_kind?: string | null;
			id?: string | null;
			issue_id?: string | null;
			type?: string | null;
			actor?: {
				kind?: string | null;
				id?: string | null;
				label?: string | null;
				avatar_url?: BlandaiJsonValue | null;
			} | null;
			detail?: string | null;
			from_status?: BlandaiJsonValue | null;
			to_status?: BlandaiJsonValue | null;
			metadata?: BlandaiJsonValue | null;
			resources?: Array<BlandaiJsonValue> | null;
			referenced_issues?: Array<BlandaiJsonValue> | null;
			created_at?: string | null;
		} | null;
		/** `null` on success. Returns 404 if the issue does not exist. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'triageIssues.addFlag': {
		data?: {
			/** Internal UUID of the flag. */
			id?: string | null;
			org_id?: string | null;
			issue_id?: string | null;
			call_id?: string | null;
			/** The normalized flag type (lower_snake_case). */
			type?: string | null;
			/** Empty string if no note was provided. */
			note?: string | null;
			node_id?: string | null;
			node_name?: string | null;
			message_index?: number | null;
			message_text?: string | null;
			/** User ID of the caller that filed the flag. */
			author_id?: string | null;
			created_at?: string | null;
		} | null;
		/** `null` on success. */
		errors?: Array<{
			error?: string | null;
			message?: string | null;
		}> | null;
	};
	'triageIssues.addRelation': {
		data?: {
			/** Internal UUID of the relation. */
			id?: string | null;
			org_id?: string | null;
			/** Source issue UUID. */
			issue_id?: string | null;
			/** Target issue UUID. */
			related_issue_id?: string | null;
			/** Short identifier of the target issue (e.g. `T-1004`), denormalized for display. */
			related_triage_id?: string | null;
			/** Title of the target issue, denormalized for display. */
			related_title?: string | null;
			/** `related_to`, `blocks`, or `duplicate_of`. */
			relation_type?: string | null;
			/** Always `outgoing` on creation, since the relation lives on the source issue. */
			direction?: string | null;
			/** User ID of the caller that created the relation. */
			created_by_id?: string | null;
			created_at?: string | null;
		} | null;
		/** `null` on success. Returns 404 if either issue does not exist or is not in your org. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'triageIssues.attachCall': {
		/** The updated issue. See [Create Issue](https://docs.bland.ai/api-v1/post/triage-issues#response) for the full field list. */
		data?: {
			id?: string | null;
			triage_id?: string | null;
			org_id?: string | null;
			number?: number | null;
			title?: string | null;
			description?: string | null;
			status?: string | null;
			severity?: string | null;
			source?: string | null;
			category?: string | null;
			owner_id?: BlandaiJsonValue | null;
			assignee_id?: BlandaiJsonValue | null;
			author_id?: string | null;
			external_link?: BlandaiJsonValue | null;
			created_at?: string | null;
			updated_at?: string | null;
			last_activity_at?: string | null;
			resource_count?: number | null;
			flag_count?: number | null;
			relation_count?: number | null;
			latest_agent_session?: BlandaiJsonValue | null;
			is_processing?: boolean | null;
			has_unread_activity?: boolean | null;
		} | null;
		/** `null` on success. Returns 404 if the issue or the call cannot be found in your org. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'triageIssues.attachResource': {
		data?: {
			/** Internal UUID of the resource link. Use this to detach with [Remove Resource](https://docs.bland.ai/api-v1/delete/triage-issues-id-resources-resource-link-id). */
			id?: string | null;
			issue_id?: string | null;
			org_id?: string | null;
			/** `call`, `sms_conversation`, or `file`. */
			resource_type?: string | null;
			/** The original resource ID you attached. */
			resource_id?: string | null;
			/** Display title resolved from the resource itself. For calls this is typically a one-line summary of the conversation. */
			title?: string | null;
			/** `available` if the underlying resource still exists and is readable, or `unavailable` if it has been deleted or is not accessible. */
			status?: string | null;
			/** Extra metadata snapshotted from the resource at attach time, for example the call's `created_at`. */
			metadata?: {
				created_at?: string | null;
			} | null;
			/** User ID of the caller that attached the resource. */
			attached_by_id?: string | null;
			/** ISO 8601 timestamp. */
			created_at?: string | null;
		} | null;
		/** `null` on success. Returns 404 if the issue or the underlying resource cannot be found in your org. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'triageIssues.create': {
		/** The created issue. */
		data?: {
			/** Internal UUID of the issue. Use this in all `/v1/triage/issues/{id}/...` endpoints. */
			id?: string | null;
			/** Short, human-friendly issue identifier (for example `T-1001`) shown in the dashboard. */
			triage_id?: string | null;
			/** The org that owns this issue. */
			org_id?: string | null;
			/** Sequential issue number within your org. Matches the numeric portion of `triage_id`. */
			number?: number | null;
			title?: string | null;
			description?: string | null;
			/** One of `backlog`, `todo`, `in_progress`, `in_review`, `done`, `closed`, `duplicate`. */
			status?: string | null;
			/** One of `critical`, `high`, `medium`, `low`. */
			severity?: string | null;
			/** One of `manual`, `automated`, `client`. */
			source?: string | null;
			category?: string | null;
			owner_id?: string | null;
			assignee_id?: string | null;
			/** User ID of the caller that created the issue. */
			author_id?: string | null;
			/** External system link (for example a GitHub issue) bound to this triage issue, if any. */
			external_link?: Record<string, BlandaiJsonValue> | null;
			/** Number of attached resources (calls, SMS, files). */
			resource_count?: number | null;
			/** Number of flags raised against attached calls. */
			flag_count?: number | null;
			/** Number of related issues linked to this one. */
			relation_count?: number | null;
			/** The most recent Norm session bound to this issue, including its run state and any draft pathway version Norm is working against. `null` if Norm has never been prompted for this issue. */
			latest_agent_session?: Record<string, BlandaiJsonValue> | null;
			/** `true` while Norm is actively running against the issue. */
			is_processing?: boolean | null;
			/** `true` if there is activity since the caller last viewed the issue. */
			has_unread_activity?: boolean | null;
			/** ISO 8601 timestamp. */
			created_at?: string | null;
			/** ISO 8601 timestamp. */
			updated_at?: string | null;
			/** ISO 8601 timestamp of the most recent activity entry. */
			last_activity_at?: string | null;
		} | null;
		/** `null` on success, or a list of error objects if the request failed. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'triageIssues.createAgentSession': {
		data?: {
			/** Internal UUID of the session. Pass this as `{session_id}` to [Prompt Norm](https://docs.bland.ai/api-v1/post/triage-issues-id-agent-sessions-session-id-prompts). */
			id?: string | null;
			/** ID of the agent profile backing this session, from [List Agents](https://docs.bland.ai/api-v1/get/triage-agents). */
			agent_profile_id?: string | null;
			/** Always `Norm`. */
			agent_name?: string | null;
			/** Lifecycle status. New sessions are returned with `status: "active"`. The full set of values that can appear on a session (for example via the issue's `latest_agent_session.status` field) is: `pending`, `active`, `awaiting_input`, `complete`, `error`, `cancelled`. */
			status?: string | null;
		} | null;
		/** `null` on success. Returns 404 if the issue does not exist. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'triageIssues.delete': {
		/** Bland accepted the call; it answered with no body. */
		success: true;
	};
	'triageIssues.detachCall': {
		/** Bland accepted the call; it answered with no body. */
		success: true;
	};
	'triageIssues.get': {
		/** The issue. See [Create Issue](https://docs.bland.ai/api-v1/post/triage-issues#response) for the full field list. */
		data?: {
			id?: string | null;
			triage_id?: string | null;
			org_id?: string | null;
			number?: number | null;
			title?: string | null;
			description?: string | null;
			status?: string | null;
			severity?: string | null;
			source?: string | null;
			category?: string | null;
			owner_id?: BlandaiJsonValue | null;
			assignee_id?: string | null;
			author_id?: string | null;
			external_link?: BlandaiJsonValue | null;
			created_at?: string | null;
			updated_at?: string | null;
			last_activity_at?: string | null;
			resource_count?: number | null;
			flag_count?: number | null;
			relation_count?: number | null;
			latest_agent_session?: BlandaiJsonValue | null;
			is_processing?: boolean | null;
			has_unread_activity?: boolean | null;
		} | null;
		/** `null` on success. Returns 404 with `{ error: "not_found", message: "Issue not found" }` if the ID does not exist or is not in your org. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'triageIssues.getAffected': {
		/** `null` on success. Returns 404 if the issue does not exist. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** The issue this context belongs to. */
			issue_id?: string | null;
			/** Every attached call, with the pathway and persona it ran against. */
			calls?: Array<{
				call_id?: string | null;
				/** Display title for the call. Falls back to a short ID if no pathway or persona name is available. */
				title?: string | null;
				/** ISO 8601 timestamp. */
				started_at?: string | null;
				pathway_id?: string | null;
				pathway_name?: string | null;
				pathway_version_id?: string | null;
				version_number?: number | null;
				version_label?: string | null;
				persona_id?: string | null;
				persona_name?: string | null;
			}> | null;
			/** One entry per distinct pathway across the attached calls, with `call_count` and `call_ids` so you can deep-link. */
			pathways?: Array<{
				pathway_id?: string | null;
				pathway_name?: string | null;
				pathway_version_id?: string | null;
				version_number?: number | null;
				version_label?: string | null;
				call_count?: number | null;
				call_ids?: Array<string> | null;
			}> | null;
			/** One entry per distinct persona, with `call_count` and `call_ids`. */
			personas?: Array<{
				persona_id?: string | null;
				persona_name?: string | null;
				call_count?: number | null;
				call_ids?: Array<string> | null;
			}> | null;
		} | null;
	};
	'triageIssues.list': {
		/** `null` on success. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** Array of issues. Each issue has the same shape as the response from [Create Issue](https://docs.bland.ai/api-v1/post/triage-issues). */
			items?: Array<{
				id?: string | null;
				triage_id?: string | null;
				org_id?: string | null;
				number?: number | null;
				title?: string | null;
				description?: string | null;
				status?: string | null;
				severity?: string | null;
				source?: string | null;
				category?: string | null;
				owner_id?: BlandaiJsonValue | null;
				assignee_id?: string | null;
				author_id?: string | null;
				external_link?: BlandaiJsonValue | null;
				created_at?: string | null;
				updated_at?: string | null;
				last_activity_at?: string | null;
				resource_count?: number | null;
				flag_count?: number | null;
				relation_count?: number | null;
				latest_agent_session?: BlandaiJsonValue | null;
				is_processing?: boolean | null;
				has_unread_activity?: boolean | null;
			}> | null;
			/** Cursor to pass back as the `cursor` query parameter for the next page. `null` when there are no more pages. */
			next_cursor?: string | null;
		} | null;
	};
	'triageIssues.listActivity': {
		/** `null` on success. Returns 404 if the issue does not exist. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** Mixed array of `IssueTimelineEntry` and `AgentTimelineEntry` objects. */
			items?: Array<{
				/** `issue` or `agent`. */
				entry_kind?: string | null;
				id?: string | null;
				issue_id?: string | null;
				/** Specific event type. For `issue` entries, one of: `created`, `status_changed`, `severity_changed`, `category_changed`, `assignee_changed`, `owner_changed`, `comment`, `resource_added`, `resource_removed`, `flag_added`, `flag_removed`, `relation_added`, `relation_removed`, `alert_transition`,… */
				type?: string | null;
				/** Who or what produced the event. `actor.kind` is `user`, `system`, or `agent`. For agent entries, `actor.label` is normalized to `Norm` even when the underlying record stores `blandcode`. */
				actor?: {
					kind?: string | null;
					id?: string | null;
					label?: string | null;
					avatar_url?: BlandaiJsonValue | null;
				} | null;
				/** Short, human-readable description rendered in the UI. */
				detail?: string | null;
				/** Optional structured metadata for this entry. Shape varies by `type`. */
				metadata?: Record<string, BlandaiJsonValue> | null;
				created_at?: string | null;
				/** Previous status, when the entry is `status_changed`. */
				from_status?: string | null;
				/** New status, when the entry is `status_changed`. */
				to_status?: string | null;
				/** Resource link snapshots referenced by this entry, for example the resource that was attached or removed. */
				resources?: Array<{
					id?: string | null;
					issue_id?: string | null;
					org_id?: string | null;
					resource_type?: string | null;
					resource_id?: string | null;
					title?: string | null;
					status?: string | null;
					metadata?: {
						created_at?: string | null;
					} | null;
					attached_by_id?: string | null;
					created_at?: string | null;
				}> | null;
				/** Other issues referenced by this entry, for example the related issue when a relation was added. */
				referenced_issues?: Array<BlandaiJsonValue> | null;
				/** Reference to the Norm session this entry belongs to. - `id` (string) - `agent_profile_id` (string) - `agent_name` (string), always `Norm` - `status` (string) */
				agent_session?: Record<string, BlandaiJsonValue> | null;
				/** An artifact Norm produced (for example a draft pathway version, a snippet, or a verification report). Contains `id`, `type`, `title`, `renderer`, `status` (`pending`, `ready`, or `error`), `payload`, and `external_urls` for deep-linking. */
				artifact?: Record<string, BlandaiJsonValue> | null;
			}> | null;
			/** Cursor for the next page, or `null`. */
			next_cursor?: string | null;
		} | null;
	};
	'triageIssues.listFlags': {
		/** `null` on success. Returns 404 if the issue does not exist. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** Array of flags. See [Add Flag](https://docs.bland.ai/api-v1/post/triage-issues-id-flags#response) for the field list. */
			items?: Array<{
				id?: string | null;
				org_id?: string | null;
				issue_id?: string | null;
				call_id?: string | null;
				type?: string | null;
				note?: string | null;
				node_id?: BlandaiJsonValue | null;
				node_name?: BlandaiJsonValue | null;
				message_index?: number | null;
				message_text?: string | null;
				author_id?: string | null;
				created_at?: string | null;
			}> | null;
			/** Cursor for the next page, or `null`. */
			next_cursor?: string | null;
		} | null;
	};
	'triageIssues.listRelations': {
		/** `null` on success. Returns 404 if the issue does not exist. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** Array of relations. See [Link Related Issue](https://docs.bland.ai/api-v1/post/triage-issues-id-relations#response) for the field list. */
			items?: Array<{
				id?: string | null;
				org_id?: string | null;
				issue_id?: string | null;
				related_issue_id?: string | null;
				related_triage_id?: string | null;
				related_title?: string | null;
				relation_type?: string | null;
				direction?: string | null;
				created_by_id?: string | null;
				created_at?: string | null;
			}> | null;
			/** Cursor for the next page, or `null`. */
			next_cursor?: string | null;
		} | null;
	};
	'triageIssues.listResources': {
		/** `null` on success. Returns 404 if the issue does not exist. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** Array of resource links. See [Attach Resource](https://docs.bland.ai/api-v1/post/triage-issues-id-resources#response) for the field list. */
			items?: Array<{
				id?: string | null;
				issue_id?: string | null;
				org_id?: string | null;
				resource_type?: string | null;
				resource_id?: string | null;
				title?: string | null;
				status?: string | null;
				metadata?: {
					created_at?: string | null;
				} | null;
				attached_by_id?: string | null;
				created_at?: string | null;
			}> | null;
			/** Cursor for the next page, or `null`. */
			next_cursor?: string | null;
		} | null;
	};
	'triageIssues.markViewed': {
		/** `null` on success. Returns 404 if the issue does not exist. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** The issue that was marked viewed. */
			issue_id?: string | null;
			/** ISO 8601 timestamp the view was recorded at. */
			last_viewed_at?: string | null;
		} | null;
	};
	'triageIssues.promptAgentSession': {
		/** `null` on success. Returns 404 if the issue or session does not exist, or if the session does not belong to the named issue. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** ID of the session the prompt was dispatched to. Matches the `{session_id}` in the URL. */
			session_id?: string | null;
			/** ID of the Norm run created for this prompt. Each prompt produces one run; multi-turn conversations on the same session produce multiple runs. */
			run_id?: string | null;
			/** The parsed intent. One of `fix`, `verify`, or `status`. `/debug` is normalized to `fix`. */
			intent?: string | null;
		} | null;
	};
	'triageIssues.removeFlag': {
		/** Bland accepted the call; it answered with no body. */
		success: true;
	};
	'triageIssues.removeRelation': {
		/** Bland accepted the call; it answered with no body. */
		success: true;
	};
	'triageIssues.removeResource': {
		/** Bland accepted the call; it answered with no body. */
		success: true;
	};
	'triageIssues.update': {
		/** The updated issue. See [Create Issue](https://docs.bland.ai/api-v1/post/triage-issues#response) for the full field list. */
		data?: {
			id?: string | null;
			triage_id?: string | null;
			org_id?: string | null;
			number?: number | null;
			title?: string | null;
			description?: string | null;
			status?: string | null;
			severity?: string | null;
			source?: string | null;
			category?: string | null;
			owner_id?: BlandaiJsonValue | null;
			assignee_id?: string | null;
			author_id?: string | null;
			external_link?: BlandaiJsonValue | null;
			created_at?: string | null;
			updated_at?: string | null;
			last_activity_at?: string | null;
			resource_count?: number | null;
			flag_count?: number | null;
			relation_count?: number | null;
			latest_agent_session?: BlandaiJsonValue | null;
			is_processing?: boolean | null;
			has_unread_activity?: boolean | null;
		} | null;
		/** `null` on success. Returns 404 if the issue does not exist or is not in your org. Returns 400 with `{ error: "bad_request" }` if any field fails validation, the message lists each invalid path. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'tts.createSpeech': FileOutput;
	'tts.createStreamInputToken': {
		/** `null` on success. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** JWT to pass as `?token=<token>` on `wss://api.bland.ai/v2/tts/ws`. */
			token?: string | null;
			/** Lifetime of the token. Currently `300` (5 minutes). */
			expires_in_seconds?: number | null;
		} | null;
	};
	'tts.getGeneration': {
		/** Unique identifier for the generation. */
		id?: string | null;
		/** The organization that created the generation. */
		org_id?: string | null;
		/** The user that created the generation. */
		user_id?: string | null;
		/** The text that was synthesized. */
		text?: string | null;
		/** The voice used for synthesis. */
		voice_id?: string | null;
		/** The audio format of the generation (e.g. `pcm_44100`). */
		output_format?: string | null;
		/** Base64-encoded audio data. Only present in the JSON response (not when using `?format=audio`). */
		audio_data?: string | null;
		/** Time in milliseconds from request to first audio. */
		latency_ms?: number | null;
		/** Cost in USD for this generation. */
		cost?: number | null;
		/** ISO 8601 timestamp of when the generation was created. */
		created_at?: string | null;
		data?: {
			id?: string | null;
			org_id?: string | null;
			user_id?: string | null;
			text?: string | null;
			voice_id?: string | null;
			output_format?: string | null;
			audio_data?: string | null;
			latency_ms?: number | null;
			cost?: number | null;
			created_at?: string | null;
		} | null;
		errors?: BlandaiJsonValue | null;
	};
	'tts.listGenerations': {
		/** List of stored TTS generation objects. */
		data?: Array<{
			/** Unique identifier for the generation. */
			id?: string | null;
			/** The organization that created the generation. */
			org_id?: string | null;
			/** The user that created the generation. */
			user_id?: string | null;
			/** The text that was synthesized. */
			text?: string | null;
			/** The voice used for synthesis. */
			voice_id?: string | null;
			/** The audio format of the generation (e.g. `pcm_44100`). */
			output_format?: string | null;
			/** Time in milliseconds from request to first audio. */
			latency_ms?: number | null;
			/** Cost in USD for this generation. */
			cost?: number | null;
			/** ISO 8601 timestamp of when the generation was created. */
			created_at?: string | null;
		}> | null;
		/** Total number of generations matching the query. */
		total?: number | null;
		/** The limit applied to this request. */
		limit?: number | null;
		/** The offset applied to this request. */
		offset?: number | null;
		/** Any errors encountered, or `null` if successful. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'tts.synthesize': FileOutput;
	'twilioAccounts.create': {
		/** Your `encrypted_key` to store and use in future requests. */
		encrypted_key?: string | null;
		status?: string | null;
	};
	'twilioAccounts.delete': {
		/** The status of the request. - `success` - The encrypted key was successfully deleted. - `error` - There was an error deleting the encrypted key. */
		status?: string | null;
		/** Special messages: - `Error deleting Twilio credentials` - The encrypted key could not be deleted or already has been deleted. - `Missing encrypted key` - The `encrypted_key` parameter is missing. - none - The encrypted key was successfully deleted. */
		message?: string | null;
	};
	'vectorStores.create': {
		/** The unique identifier for the knowledge base item. Will start with "KB-". */
		vector_id?: string | null;
	};
	'vectorStores.delete': {
		message?: string | null;
	};
	'vectorStores.get': {
		/** The unique identifier for the knowledge base item. */
		vector_id?: string | null;
		/** The name of the knowledge base item. */
		name?: string | null;
		/** A description of the knowledge base item. */
		description?: string | null;
	};
	'vectorStores.list': {
		/** An array of objects, for each knowledge base item in your account. */
		vectors?: Array<{
			/** The unique identifier for the knowledge base item. */
			vector_id?: string | null;
			/** The name of the knowledge base item. */
			name?: string | null;
			/** A description of the knowledge base item. */
			description?: string | null;
		}> | null;
	};
	'vectorStores.update': {
		/** The unique identifier for the knowledge base item. Will start with "KB-". */
		vector_id?: string | null;
	};
	'vectorStores.uploadMedia': Record<string, BlandaiJsonValue>;
	'vectorStores.uploadText': Record<string, BlandaiJsonValue>;
	'voices.addFromLibrary': {
		/** `success` on success. */
		status?: string | null;
		/** Human-readable confirmation. */
		message?: string | null;
		/** The newly added voice in your org. See [Get Voice](https://docs.bland.ai/api-v1/get/voices-id#response) for the field list. The `id` is unique to your org, the `voice_id` field points at the underlying model. */
		voice?: {
			id?: string | null;
			name?: string | null;
			description?: BlandaiJsonValue | null;
			public?: boolean | null;
			ratings?: number | null;
			tags?: Array<string> | null;
			user_id?: string | null;
			voice_id?: string | null;
			service?: string | null;
			finetuned?: boolean | null;
			consistency?: BlandaiJsonValue | null;
			expressiveness?: BlandaiJsonValue | null;
			voice_meta?: BlandaiJsonValue | null;
			is_creator_voice?: boolean | null;
		} | null;
	};
	'voices.addSample': {
		/** `success` on success. */
		status?: string | null;
		/** The samples currently attached to the voice after the update. See [List Voice Samples](https://docs.bland.ai/api-v1/get/voices-id-samples#response) for field shape. */
		samples?: Array<{
			id?: string | null;
			voice_id?: string | null;
			transcription?: BlandaiJsonValue | null;
			duration_seconds?: number | null;
			created_at?: string | null;
		}> | null;
		data?: BlandaiJsonValue | null;
		errors?: Array<{
			error?: string | null;
			message?: string | null;
		}> | null;
	};
	'voices.checkNameAvailability': {
		/** `success` on success. */
		status?: string | null;
		/** `true` if the name is available, `false` if it is already in use. */
		result?: boolean | null;
		/** Human-readable confirmation. */
		message?: string | null;
	};
	'voices.clone': {
		/** `null` on success. */
		errors?: Array<BlandaiJsonValue> | null;
		data?: {
			/** UUID of the new voice clone. Use it as `voice_id` in [Speak](https://docs.bland.ai/api-v2/post/tts). */
			voice_id?: string | null;
			/** The display name you provided. */
			name?: string | null;
		} | null;
		status?: number | null;
	};
	'voices.delete': {
		/** Confirmation that the voice was deleted. */
		data?: {
			/** `success` on success. */
			status?: string | null;
			/** Human-readable confirmation, for example `"Voice deleted successfully"`. */
			message?: string | null;
		} | null;
		/** `null` on success. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'voices.deleteSamples': {
		/** `success` on success. */
		status?: string | null;
		/** The samples remaining on the voice after the deletion. */
		samples?: Array<BlandaiJsonValue> | null;
	};
	'voices.get': {
		/** The voice record. See [List Voices](https://docs.bland.ai/api-v1/get/voices#response) for the full field list. */
		voice?: {
			id?: string | null;
			name?: string | null;
			description?: string | null;
			public?: boolean | null;
			tags?: Array<string> | null;
			user_id?: BlandaiJsonValue | null;
			voice_id?: string | null;
			service?: string | null;
			finetuned?: boolean | null;
			is_creator_voice?: boolean | null;
			ratings?: number | null;
			total_ratings?: number | null;
			average_rating?: number | null;
			my_rating?: BlandaiJsonValue | null;
			creator_display_name?: BlandaiJsonValue | null;
		} | null;
	};
	'voices.getSample': {
		/** Only present in JSON mode. */
		sample?: {
			id?: string | null;
			voice_id?: string | null;
			transcription?: string | null;
			duration_seconds?: number | null;
			/** Base64-encoded WAV audio. */
			audio_data?: string | null;
			created_at?: string | null;
		} | null;
	};
	'voices.getSettings': {
		consistency?:
			| (
					| {
							min?: number | null;
							/** `1` for V1, `64` for V2. */
							max?: number | null;
					  }
					| number
			  )
			| null;
		expressiveness?:
			| (
					| {
							min?: number | null;
							max?: number | null;
					  }
					| number
			  )
			| null;
		/** The engine identifier, e.g. `BTTS_V2`. */
		service?: string | null;
		/** Valid ranges for the tunables. */
		limits?: {
			consistency?: {
				min?: number | null;
				max?: number | null;
			} | null;
			expressiveness?: {
				min?: number | null;
				max?: number | null;
			} | null;
		} | null;
		boost_language_consistency?: boolean | null;
		data?: BlandaiJsonValue | null;
		errors?: Array<{
			error?: string | null;
			message?: string | null;
		}> | null;
	};
	'voices.list': {
		/** Array of voices. */
		voices?: Array<{
			/** UUID of the voice. Pass this as `voice_id` to [Speak](https://docs.bland.ai/api-v2/post/tts) or any voice management endpoint. */
			id?: string | null;
			/** Display name. For curated default voices this can also be used in the `voice` field when sending calls. */
			name?: string | null;
			/** Short human-readable description of the voice. */
			description?: string | null;
			/** `true` for shared library voices and Bland curated voices, `false` for voices private to your org. */
			public?: boolean | null;
			/** Labels describing the voice (language, style, source). Bland's recommended curated voices carry the `"Bland Curated"` tag. */
			tags?: Array<string> | null;
			/** Owner UUID. `null` for curated default voices. */
			user_id?: string | null;
			/** Underlying model identifier. Format varies by engine; treat as opaque. */
			voice_id?: string | null;
			/** Engine identifier. One of `BTTS`, `BTTS_V2`, `BTTS_V3`, or `LEGACY`. */
			service?: string | null;
			/** `true` if the voice has been fine-tuned past the base clone. */
			finetuned?: boolean | null;
			/** `true` for voices in the Bland creator program. Creator voices may carry a per-character fee in addition to synthesis cost. */
			is_creator_voice?: boolean | null;
			/** Total number of ratings the voice has received. */
			ratings?: number | null;
			/** Alias of `ratings` returned for backwards compatibility. */
			total_ratings?: number | null;
			/** Average rating, 0-5. */
			average_rating?: number | null;
			/** The calling user's rating for this voice, if any. `null` when the caller has not rated it. Submit via [Rate Voice](https://docs.bland.ai/api-v1/post/voices-id-rate). */
			my_rating?: number | null;
			/** Creator name for voices in the creator program. `null` otherwise. */
			creator_display_name?: string | null;
		}> | null;
	};
	'voices.listSamples': {
		/** Array of training sample records. Empty array for V3 voices. */
		samples?: Array<{
			/** UUID of the sample. */
			id?: string | null;
			/** UUID of the parent voice. */
			voice_id?: string | null;
			/** Transcribed text for the sample. `null` if transcription has not been generated yet. */
			transcription?: string | null;
			/** Length of the sample audio. */
			duration_seconds?: number | null;
			/** Base64-encoded audio. Only present when `include_audio=true`. */
			audio_data?: string | null;
			/** ISO 8601 timestamp. */
			created_at?: string | null;
		}> | null;
		data?: BlandaiJsonValue | null;
		errors?: Array<{
			error?: string | null;
			message?: string | null;
		}> | null;
	};
	'voices.listShared': {
		/** Array of shared voices. */
		voices?: Array<{
			/** UUID of the shared voice. Pass to [Add Library Voice](https://docs.bland.ai/api-v1/post/voices-library-add-id) to add it to your org. */
			id?: string | null;
			/** Display name in the public library. */
			name?: string | null;
			description?: string | null;
			/** The voice's underlying TTS service. Examples: `BTTS_V2`, `BTTS_V3`. */
			service?: string | null;
			/** `true` if the voice is part of the creator program. Creator voices may carry a per-character fee in addition to the synthesis cost. */
			is_creator_voice?: boolean | null;
			/** Total number of ratings the voice has received. */
			ratings?: number | null;
			/** Alias of `ratings` returned for backwards compatibility. */
			rating_count?: number | null;
			/** Average rating, 0-5. */
			rating_avg?: number | null;
			/** Internal score used to surface trending voices in the dashboard. */
			trending_score?: number | null;
			tags?: Array<string> | null;
			/** ISO 8601 timestamp. */
			created_at?: string | null;
			/** Always `true` for entries in the shared library. */
			public?: boolean | null;
			/** Name of the creator who published the voice, if applicable. */
			creator_display_name?: string | null;
			/** Per-character creator fee in cents per 1,000 characters. `null` for non-creator voices. */
			creator_fee_cents_per_1k?: number | null;
			/** Per-character creator fee in cents per 10,000 characters. `null` for non-creator voices. */
			creator_fee_cents_per_10k?: number | null;
		}> | null;
	};
	'voices.rate': {
		/** `success` on success. */
		status?: string | null;
		/** The voice's new total rating count. */
		total_ratings?: number | null;
		/** The voice's new average rating. */
		average_rating?: number | null;
	};
	'voices.rename': {
		/** `null` on success. */
		errors?: Array<{
			error?: string | null;
			message?: string | null;
		}> | null;
		data?: {
			/** The updated display name. */
			name?: string | null;
			/** UUID of the renamed voice. */
			voice_id?: string | null;
		} | null;
	};
	'voices.updateConfig': {
		/** `success` on success. */
		status?: string | null;
		/** Human-readable confirmation, for example `"Voice configuration updated successfully"`. */
		message?: string | null;
		/** The updated voice. See [Get Voice](https://docs.bland.ai/api-v1/get/voices-id#response) for the full field list. */
		voice?: {
			id?: string | null;
			name?: string | null;
			description?: BlandaiJsonValue | null;
			public?: boolean | null;
			ratings?: number | null;
			tags?: Array<string> | null;
			user_id?: string | null;
			voice_id?: string | null;
			service?: string | null;
			finetuned?: boolean | null;
			consistency?: number | null;
			expressiveness?: BlandaiJsonValue | null;
			voice_meta?: {
				per_decode?: number | null;
			} | null;
			is_creator_voice?: boolean | null;
		} | null;
	};
	'voices.updateSamples': {
		/** `success` on success. */
		status?: string | null;
		/** The updated samples. See [List Voice Samples](https://docs.bland.ai/api-v1/get/voices-id-samples#response) for field shape. */
		samples?: Array<{
			id?: string | null;
			voice_id?: string | null;
			transcription?: string | null;
			duration_seconds?: number | null;
			created_at?: string | null;
		}> | null;
	};
	'voices.updateSettings': {
		consistency?: number | null;
		expressiveness?: number | null;
		/** The engine identifier of the voice. */
		service?: string | null;
		boost_language_consistency?: boolean | null;
		data?: BlandaiJsonValue | null;
		errors?: Array<{
			error?: string | null;
			message?: string | null;
		}> | null;
	};
	'webAgents.authorize': {
		/** The single-use session token that can be sent to the client. */
		token?: string | null;
		/** Can be `success` or `error`. */
		status?: string | null;
		/** A message saying whether the token creation succeeded, or a helpful message describing why it failed. */
		message?: string | null;
	};
	'webAgents.create': {
		/** Can be `success` or `error`. */
		status?: string | null;
		/** A unique identifier for the call (present only if status is `success`). */
		call_id?: string | null;
		agent?: {
			agent_id?: string | null;
			dynamic_data?: BlandaiJsonValue | null;
			interruption_threshold?: BlandaiJsonValue | null;
			first_sentence?: BlandaiJsonValue | null;
			voice_settings?: BlandaiJsonValue | null;
			voice?: string | null;
			prompt?: string | null;
			temperature?: BlandaiJsonValue | null;
			max_duration?: number | null;
			language?: string | null;
			tools?: BlandaiJsonValue | null;
		} | null;
	};
	'webAgents.delete': {
		/** Can be `success` or `error`. */
		status?: string | null;
		/** A message saying whether the deletion succeeded, or a helpful message describing why it failed. */
		message?: string | null;
	};
	'webAgents.list': {
		/** Each agent object, containing the following fields: - `agent_id` (string): The unique identifier for the agent. - `webhook` (string): The webhook URL for the agent. - `dynamic_data` (array): An array of dynamic data objects. - `interruption_threshold` (number): The threshold for agent… */
		agents?: Array<{
			agent_id?: string | null;
			webhook?: BlandaiJsonValue | null;
			dynamic_data?: BlandaiJsonValue | null;
			interruption_threshold?: BlandaiJsonValue | null;
			first_sentence?: BlandaiJsonValue | null;
			model?: string | null;
			voice_settings?: BlandaiJsonValue | null;
			voice?: string | null;
			prompt?: string | null;
			temperature?: BlandaiJsonValue | null;
			max_duration?: number | null;
			language?: string | null;
			tools?: BlandaiJsonValue | null;
		}> | null;
	};
	'webAgents.update': {
		/** Whether the update was successful or not - will be `success` or `error`. */
		status?: string | null;
		/** A message describing the status of the update. */
		message?: string | null;
		/** An object containing the updated settings for the agent. */
		updates?: {
			model?: string | null;
		} | null;
		/** If the update was unsuccessful, this will contain the settings that failed to update. Useful to determine how your request is being interpreted on our end. */
		failed_updates?: Record<string, BlandaiJsonValue> | null;
	};
	'widgetComponents.create': {
		/** HTTP status code (200 for success). */
		status?: number | null;
		/** - `id` (string): Custom component UUID - `org_id` (string): Organization UUID - `widget_id` (string): Widget identifier UUID - `pathway_id` (string): Associated pathway UUID - `pathway_node` (string): Pathway node ID to display the custom component on - `width` (string): Widget width dimension -… */
		data?:
			| (
					| Record<string, BlandaiJsonValue>
					| Array<{
							created_at?: string | null;
							updated_at?: string | null;
							id?: string | null;
							org_id?: string | null;
							widget_id?: string | null;
							pathway_id?: string | null;
							pathway_node?: string | null;
							width?: string | null;
							height?: string | null;
							variables?: Array<string> | null;
							iframe_url?: string | null;
					  }>
			  )
			| null;
		/** Always null on successful response. */
		errors?: BlandaiJsonValue | null;
	};
	'widgetComponents.delete': {
		/** HTTP status code (204 for success). */
		status?: number | null;
	};
	'widgetComponents.list': {
		/** HTTP status code (200 for success). */
		status?: number | null;
		/** - `id` (string): Custom component UUID - `org_id` (string): Organization UUID - `widget_id` (string): Widget identifier UUID - `pathway_id` (string): Associated pathway UUID - `pathway_node` (string): Pathway node ID to display the custom component on - `width` (string): Widget width dimension -… */
		data?:
			| (
					| Record<string, BlandaiJsonValue>
					| Array<{
							created_at?: string | null;
							updated_at?: string | null;
							id?: string | null;
							org_id?: string | null;
							widget_id?: string | null;
							pathway_id?: string | null;
							pathway_node?: string | null;
							width?: string | null;
							height?: string | null;
							variables?: Array<string> | null;
							iframe_url?: string | null;
					  }>
			  )
			| null;
		/** Always null on successful response. */
		errors?: BlandaiJsonValue | null;
	};
	'widgetComponents.update': {
		/** HTTP status code (200 for success). */
		status?: number | null;
		/** - `id` (string): Custom component UUID - `org_id` (string): Organization UUID - `widget_id` (string): Widget identifier UUID - `pathway_id` (string): Associated pathway UUID - `pathway_node` (string): Pathway node ID to display the custom component on - `width` (string): Widget width dimension -… */
		data?:
			| (
					| Record<string, BlandaiJsonValue>
					| Array<{
							created_at?: string | null;
							updated_at?: string | null;
							id?: string | null;
							org_id?: string | null;
							widget_id?: string | null;
							pathway_id?: string | null;
							pathway_node?: string | null;
							width?: string | null;
							height?: string | null;
							variables?: Array<string> | null;
							iframe_url?: string | null;
					  }>
			  )
			| null;
		/** Always null on successful response. */
		errors?: BlandaiJsonValue | null;
	};
	'widgets.create': {
		/** HTTP status code (200 for success). */
		status?: number | null;
		/** The created widget object containing: - `id` (string): Generated widget UUID - `pathway_id` (string): Associated pathway UUID - `agent_id` (string | null): Associated agent UUID or null - `allowed_domains` (string[]): Array of allowed domains - `messages_per_minute` (number): Rate limit for… */
		data?: {
			id?: string | null;
			pathway_id?: string | null;
			agent_id?: BlandaiJsonValue | null;
			allowed_domains?: Array<string> | null;
			messages_per_minute?: number | null;
			config?: {
				theme?: string | null;
				position?: string | null;
				timeoutSeconds?: number | null;
			} | null;
			webhook_url?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		/** Always null on successful response. */
		errors?: BlandaiJsonValue | null;
	};
	'widgets.get': {
		/** HTTP status code (200 for success). */
		status?: number | null;
		/** The widget object containing: - `id` (string): Widget UUID - `pathway_id` (string | null): Associated pathway UUID - `agent_id` (string | null): Associated agent UUID or null - `agent_prompt` (string | null): Agent prompt used instead of pathway - `allowed_domains` (string[]): Array of allowed… */
		data?: {
			id?: string | null;
			pathway_id?: string | null;
			agent_id?: string | null;
			allowed_domains?: Array<string> | null;
			messages_per_minute?: number | null;
			config?: {
				theme?: string | null;
				position?: string | null;
				greeting?: string | null;
			} | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		/** Always null on successful response. */
		errors?: BlandaiJsonValue | null;
	};
	'widgets.list': {
		/** HTTP status code (200 for success). */
		status?: number | null;
		/** The widget object containing: - `id` (string): Widget UUID - `pathway_id` (string | null): Associated pathway UUID - `agent_id` (string | null): Associated agent UUID or null - `agent_prompt` (string | null): Agent prompt used instead of pathway - `allowed_domains` (string[]): Array of allowed… */
		data?: Array<{
			id?: string | null;
			pathway_id?: string | null;
			agent_id?: string | null;
			allowed_domains?: Array<string> | null;
			messages_per_minute?: number | null;
			config?: {
				theme?: string | null;
				position?: string | null;
				greeting?: string | null;
			} | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		/** Always null on successful response. */
		errors?: BlandaiJsonValue | null;
	};
	'widgets.listThreads': {
		/** HTTP status code (200 for success). */
		status?: number | null;
		/** - `threads` (array): Array of thread objects, each containing: - `id` (string): Thread UUID - `created_at` (string): ISO timestamp - `ended_at` (string | null): ISO timestamp of when the thread ended - `live_agent_handoff_at` (string | null): ISO timestamp of when the thread was handed off to a… */
		data?: {
			threads?: Array<{
				id?: string | null;
				created_at?: string | null;
				ended_at?: string | null;
				live_agent_handoff_at?: BlandaiJsonValue | null;
				visitor_id?: string | null;
				messages?: Array<{
					id?: string | null;
					sender_type?: string | null;
					created_at?: string | null;
					content?: string | null;
					original_content?: BlandaiJsonValue | null;
				}> | null;
			}> | null;
			total?: number | null;
		} | null;
		errors?: BlandaiJsonValue | null;
	};
	'widgets.sendLiveAgentMessage': {
		/** HTTP status code (200 for success). */
		status?: number | null;
		/** For `MESSAGE` requests, returns the created message object. For `END_CONVERSATION` requests, returns the updated thread object with `ended_at` timestamp. */
		data?: {
			created_at?: string | null;
			updated_at?: string | null;
			id?: string | null;
			org_id?: string | null;
			widget_id?: string | null;
			thread_id?: string | null;
			pathway_session_id?: BlandaiJsonValue | null;
			sender_type?: string | null;
			sender_id?: string | null;
			content?: string | null;
			ended_at?: string | null;
			live_agent_handoff_at?: string | null;
			visitor_id?: string | null;
			live_agent_endpoint_url?: string | null;
			language?: string | null;
		} | null;
		/** Array of error objects if the request failed, otherwise null. */
		errors?: Array<BlandaiJsonValue> | null;
	};
	'widgets.update': {
		/** HTTP status code (200 for success). */
		status?: number | null;
		/** The updated widget object containing: - `id` (string): Widget UUID - `pathway_id` (string): Associated pathway UUID - `agent_id` (string | null): Associated agent UUID or null - `allowed_domains` (string[]): Array of allowed domains - `messages_per_minute` (number): Rate limit for messages -… */
		data?: {
			id?: string | null;
			pathway_id?: string | null;
			agent_id?: string | null;
			allowed_domains?: Array<string> | null;
			messages_per_minute?: number | null;
			config?: {
				theme?: string | null;
				position?: string | null;
				greeting?: string | null;
				timeoutSeconds?: number | null;
			} | null;
			webhook_url?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		/** Always null on successful response. */
		errors?: BlandaiJsonValue | null;
	};
	'workbenchSetups.create': {
		/** An object containing the new setup and its draft version. */
		data?: {
			setup?: {
				/** Unique identifier for the workbench setup. */
				id?: string | null;
				/** ID of the organization that owns this setup. */
				org_id?: string | null;
				/** Stable slug key for the setup. */
				key?: string | null;
				/** Display name of the setup. */
				name?: string | null;
				/** Description of the setup, or `null` if not set. */
				description?: string | null;
				/** ID of the current editable draft version. */
				current_version_id?: string | null;
				/** ID of the published version, or `null` if never published. */
				active_version_id?: string | null;
				/** Key-value metadata. Values are strings. */
				metadata?: Record<string, BlandaiJsonValue> | null;
				/** ISO 8601 timestamp for when the setup was created. */
				created_at?: string | null;
				/** ISO 8601 timestamp for when the setup was last updated. */
				updated_at?: string | null;
				/** ISO 8601 timestamp for when the setup was deleted, or `null` if not deleted. */
				deleted_at?: string | null;
			} | null;
			current_version?: {
				/** Unique identifier for this version. */
				id?: string | null;
				/** ID of the organization that owns this version. */
				org_id?: string | null;
				/** ID of the parent workbench setup. */
				workbench_setup_id?: string | null;
				/** Monotonically increasing version number. */
				version_number?: number | null;
				/** Display name of this version. */
				name?: string | null;
				/** Description of this version, or `null` if not set. */
				description?: string | null;
				/** `"editable"` for a draft, `"archived"` for a published snapshot. */
				state?: string | null;
				/** Eval agents attached to this version. Each item contains `eval_agent_id`, `eval_agent_version_id`, `weight` (0-100), and `target_level_keys` (array of strings). */
				attached_agents?: Array<BlandaiJsonValue> | null;
				/** Percentage of calls that must pass for a run to be considered passing (0-100), or `null` if not set. */
				pass_threshold_pct?: number | null;
				/** How calls are evaluated. One of `text`, `audio`, or `full`. */
				run_mode?: string | null;
				/** ID of the default test configuration, or `null` if not set. */
				default_test_config_id?: string | null;
				/** Default call IDs to evaluate against. Up to 5000 entries. */
				default_call_ids?: Array<string> | null;
				/** ID of the version this was forked from, or `null` if it is the first version. */
				created_from_version_id?: string | null;
				/** Identifier of the user who created this version, or `null`. */
				created_by?: string | null;
				/** ISO 8601 timestamp for when this version was created. */
				created_at?: string | null;
				/** ISO 8601 timestamp for when this version was last updated. */
				updated_at?: string | null;
			} | null;
		} | null;
		/** `null` on success. */
		errors?: BlandaiJsonValue | null;
	};
	'workbenchSetups.createVersion': {
		/** The full newly created version object. */
		data?: {
			/** Unique identifier for this version. */
			id?: string | null;
			/** ID of the organization that owns this version. */
			org_id?: string | null;
			/** ID of the parent workbench setup. */
			workbench_setup_id?: string | null;
			/** Monotonically increasing version number. */
			version_number?: number | null;
			/** Display name of this version. */
			name?: string | null;
			/** Description of this version, or `null` if not set. */
			description?: string | null;
			/** Always `"editable"` for a newly created version. */
			state?: string | null;
			/** Eval agents inherited from the source version. Each item contains `eval_agent_id`, `eval_agent_version_id`, `weight` (0-100), and `target_level_keys` (array of strings). */
			attached_agents?: Array<{
				eval_agent_id?: string | null;
				eval_agent_version_id?: string | null;
				weight?: number | null;
				target_level_keys?: Array<string> | null;
			}> | null;
			/** Inherited pass threshold percentage (0-100), or `null` if not set. */
			pass_threshold_pct?: number | null;
			/** Inherited run mode. One of `text`, `audio`, or `full`. */
			run_mode?: string | null;
			/** Inherited default test configuration ID, or `null` if not set. */
			default_test_config_id?: string | null;
			/** Inherited default call IDs. Up to 5000 entries. */
			default_call_ids?: Array<string> | null;
			/** ID of the version this was forked from. */
			created_from_version_id?: string | null;
			/** Identifier of the user who created this version, or `null`. */
			created_by?: string | null;
			/** ISO 8601 timestamp for when this version was created. */
			created_at?: string | null;
			/** ISO 8601 timestamp for when this version was last updated. */
			updated_at?: string | null;
		} | null;
		/** `null` on success. */
		errors?: BlandaiJsonValue | null;
	};
	'workbenchSetups.delete': {
		/** Bland accepted the call; it answered with no body. */
		success: true;
	};
	'workbenchSetups.get': {
		/** An object containing the setup and its current draft version. */
		data?: {
			setup?: {
				/** Unique identifier for the workbench setup. */
				id?: string | null;
				/** ID of the organization that owns this setup. */
				org_id?: string | null;
				/** Stable slug key for the setup. */
				key?: string | null;
				/** Display name of the setup. */
				name?: string | null;
				/** Description of the setup, or `null` if not set. */
				description?: string | null;
				/** ID of the current editable draft version. */
				current_version_id?: string | null;
				/** ID of the published version, or `null` if never published. */
				active_version_id?: string | null;
				/** Key-value metadata. Values are strings. */
				metadata?: Record<string, BlandaiJsonValue> | null;
				/** ISO 8601 timestamp for when the setup was created. */
				created_at?: string | null;
				/** ISO 8601 timestamp for when the setup was last updated. */
				updated_at?: string | null;
				/** ISO 8601 timestamp for when the setup was deleted, or `null` if not deleted. */
				deleted_at?: string | null;
			} | null;
			current_version?: {
				/** Unique identifier for this version. */
				id?: string | null;
				/** ID of the organization that owns this version. */
				org_id?: string | null;
				/** ID of the parent workbench setup. */
				workbench_setup_id?: string | null;
				/** Monotonically increasing version number. */
				version_number?: number | null;
				/** Display name of this version. */
				name?: string | null;
				/** Description of this version, or `null` if not set. */
				description?: string | null;
				/** `"editable"` for a draft, `"archived"` for a published snapshot. */
				state?: string | null;
				/** Eval agents attached to this version. Each item contains `eval_agent_id`, `eval_agent_version_id`, `weight` (0-100), and `target_level_keys` (array of strings). */
				attached_agents?: Array<{
					eval_agent_id?: string | null;
					eval_agent_version_id?: string | null;
					weight?: number | null;
					target_level_keys?: Array<string> | null;
				}> | null;
				/** Percentage of calls that must pass for a run to be considered passing (0-100), or `null` if not set. */
				pass_threshold_pct?: number | null;
				/** How calls are evaluated. One of `text`, `audio`, or `full`. */
				run_mode?: string | null;
				/** ID of the default test configuration, or `null` if not set. */
				default_test_config_id?: string | null;
				/** Default call IDs to evaluate against. Up to 5000 entries. */
				default_call_ids?: Array<string> | null;
				/** ID of the version this was forked from, or `null` if it is the first version. */
				created_from_version_id?: string | null;
				/** Identifier of the user who created this version, or `null`. */
				created_by?: string | null;
				/** ISO 8601 timestamp for when this version was created. */
				created_at?: string | null;
				/** ISO 8601 timestamp for when this version was last updated. */
				updated_at?: string | null;
			} | null;
		} | null;
		/** `null` on success. */
		errors?: BlandaiJsonValue | null;
	};
	'workbenchSetups.getVersion': {
		/** The full version object. */
		data?: {
			/** Unique identifier for this version. */
			id?: string | null;
			/** ID of the organization that owns this version. */
			org_id?: string | null;
			/** ID of the parent workbench setup. */
			workbench_setup_id?: string | null;
			/** Monotonically increasing version number. */
			version_number?: number | null;
			/** Display name of this version. */
			name?: string | null;
			/** Description of this version, or `null` if not set. */
			description?: string | null;
			/** `"editable"` for a draft, `"archived"` for a published snapshot. */
			state?: string | null;
			/** Eval agents attached to this version. Each item contains `eval_agent_id`, `eval_agent_version_id`, `weight` (0-100), and `target_level_keys` (array of strings). */
			attached_agents?: Array<{
				eval_agent_id?: string | null;
				eval_agent_version_id?: string | null;
				weight?: number | null;
				target_level_keys?: Array<string> | null;
			}> | null;
			/** Percentage of calls that must pass for a run to be considered passing (0-100), or `null` if not set. */
			pass_threshold_pct?: number | null;
			/** How calls are evaluated. One of `text`, `audio`, or `full`. */
			run_mode?: string | null;
			/** ID of the default test configuration, or `null` if not set. */
			default_test_config_id?: string | null;
			/** Default call IDs to evaluate against. Up to 5000 entries. */
			default_call_ids?: Array<string> | null;
			/** ID of the version this was forked from, or `null` if it is the first version. */
			created_from_version_id?: string | null;
			/** Identifier of the user who created this version, or `null`. */
			created_by?: string | null;
			/** ISO 8601 timestamp for when this version was created. */
			created_at?: string | null;
			/** ISO 8601 timestamp for when this version was last updated. */
			updated_at?: string | null;
		} | null;
		/** `null` on success. */
		errors?: BlandaiJsonValue | null;
	};
	'workbenchSetups.list': {
		/** Always `"list"`. */
		object?: string | null;
		/** The list of workbench setups. Each item contains the fields below. */
		data?:
			| (
					| Array<{
							/** Unique identifier for the workbench setup. */
							id?: string | null;
							/** Display name of the workbench setup. */
							name?: string | null;
							/** Optional description of the workbench setup. */
							description?: string | null;
							/** ID of the current editable draft version. */
							current_version_id?: string | null;
							/** ID of the published version, or `null` if never published. */
							active_version_id?: string | null;
							/** Version number of the published version, or `null` if never published. */
							active_version_number?: number | null;
							/** Number of eval agents currently attached to the draft version. */
							attached_agent_count?: number | null;
							/** Summary of the most recent run against this setup, or `null` if no runs exist. - `id` - Run ID. - `status` - Status of the run. - `created_at` - ISO 8601 timestamp. - `call_count` - Number of calls evaluated. */
							latest_run?: Record<string, BlandaiJsonValue> | null;
							/** Key-value metadata associated with the setup. Values are strings. */
							metadata?: Record<string, BlandaiJsonValue> | null;
							/** ISO 8601 timestamp for when the setup was created. */
							created_at?: string | null;
							/** ISO 8601 timestamp for when the setup was last updated. */
							updated_at?: string | null;
					  }>
					| {
							object?: string | null;
							data?: Array<{
								id?: string | null;
								name?: string | null;
								description?: string | null;
								current_version_id?: string | null;
								active_version_id?: string | null;
								active_version_number?: number | null;
								attached_agent_count?: number | null;
								latest_run?: {
									id?: string | null;
									status?: string | null;
									created_at?: string | null;
									call_count?: number | null;
								} | null;
								metadata?: Record<string, BlandaiJsonValue> | null;
								created_at?: string | null;
								updated_at?: string | null;
							}> | null;
							has_more?: boolean | null;
							next_cursor?: BlandaiJsonValue | null;
					  }
			  )
			| null;
		/** Whether more results exist beyond this page. */
		has_more?: boolean | null;
		/** Cursor to pass as `starting_after` to fetch the next page, or `null` if there are no more results. */
		next_cursor?: string | null;
		errors?: BlandaiJsonValue | null;
	};
	'workbenchSetups.listVersions': {
		/** Always `"list"`. */
		object?: string | null;
		/** The list of versions. Each item contains the fields below. */
		data?:
			| (
					| Array<{
							/** Unique identifier for this version. */
							id?: string | null;
							/** ID of the parent workbench setup. */
							workbench_setup_id?: string | null;
							/** Monotonically increasing version number. */
							version_number?: number | null;
							/** Display name of this version. */
							name?: string | null;
							/** `"editable"` for a draft, `"archived"` for a published snapshot. */
							state?: string | null;
							/** Number of eval agents attached to this version. */
							attached_agent_count?: number | null;
							/** Identifier of the user who created this version, or `null`. */
							created_by?: string | null;
							/** ISO 8601 timestamp for when this version was created. */
							created_at?: string | null;
							/** Summary of the most recent run against this version, or `null` if none exist. - `id` - Run ID. - `status` - Status of the run. - `created_at` - ISO 8601 timestamp. */
							latest_run?: Record<string, BlandaiJsonValue> | null;
					  }>
					| {
							object?: string | null;
							data?: Array<{
								id?: string | null;
								workbench_setup_id?: string | null;
								version_number?: number | null;
								name?: string | null;
								state?: string | null;
								attached_agent_count?: number | null;
								created_by?: string | null;
								created_at?: string | null;
								latest_run?: {
									id?: string | null;
									status?: string | null;
									created_at?: string | null;
								} | null;
							}> | null;
							has_more?: boolean | null;
							next_cursor?: BlandaiJsonValue | null;
					  }
			  )
			| null;
		/** Whether more results exist beyond this page. */
		has_more?: boolean | null;
		/** Cursor to pass as `starting_after` to fetch the next page, or `null` if there are no more results. */
		next_cursor?: string | null;
		errors?: BlandaiJsonValue | null;
	};
	'workbenchSetups.publish': {
		/** `null` on success. */
		errors?: BlandaiJsonValue | null;
		data?: {
			/** ID of the workbench setup that was published. */
			workbench_setup_id?: string | null;
			/** ID of the new editable draft version created after publishing. */
			current_version_id?: string | null;
			/** ID of the newly published (archived) version. This is now the active version. */
			active_version_id?: string | null;
			/** Summary of the version that was published. */
			published_version?: {
				/** Unique identifier for the published version. */
				id?: string | null;
				/** ID of the parent workbench setup. */
				workbench_setup_id?: string | null;
				/** Version number of the published snapshot. */
				version_number?: number | null;
				/** Display name of the version. */
				name?: string | null;
				/** Always `"archived"` for a published version. */
				state?: string | null;
				/** Number of eval agents in this version. */
				attached_agent_count?: number | null;
				/** Identifier of the user who created this version, or `null`. */
				created_by?: string | null;
				/** ISO 8601 timestamp for when this version was created. */
				created_at?: string | null;
				/** The most recent run against this version, or `null` if none exist. */
				latest_run?: Record<string, BlandaiJsonValue> | null;
			} | null;
		} | null;
	};
	'workbenchSetups.update': {
		/** An object containing the updated setup and its current draft version. */
		data?: {
			setup?: {
				/** Unique identifier for the workbench setup. */
				id?: string | null;
				/** ID of the organization that owns this setup. */
				org_id?: string | null;
				/** Stable slug key for the setup. */
				key?: string | null;
				/** Display name of the setup. */
				name?: string | null;
				/** Description of the setup, or `null` if not set. */
				description?: string | null;
				/** ID of the current editable draft version. */
				current_version_id?: string | null;
				/** ID of the published version, or `null` if unpublished. */
				active_version_id?: string | null;
				/** Key-value metadata. Values are strings. */
				metadata?: {
					team?: string | null;
				} | null;
				/** ISO 8601 timestamp for when the setup was created. */
				created_at?: string | null;
				/** ISO 8601 timestamp for when the setup was last updated. */
				updated_at?: string | null;
				/** ISO 8601 timestamp for when the setup was deleted, or `null` if not deleted. */
				deleted_at?: string | null;
			} | null;
			current_version?: {
				/** Unique identifier for this version. */
				id?: string | null;
				/** ID of the organization that owns this version. */
				org_id?: string | null;
				/** ID of the parent workbench setup. */
				workbench_setup_id?: string | null;
				/** Monotonically increasing version number. */
				version_number?: number | null;
				/** Display name of this version. */
				name?: string | null;
				/** Description of this version, or `null` if not set. */
				description?: string | null;
				/** `"editable"` for a draft, `"archived"` for a published snapshot. */
				state?: string | null;
				/** Eval agents attached to this version. Each item contains `eval_agent_id`, `eval_agent_version_id`, `weight` (0-100), and `target_level_keys` (array of strings). */
				attached_agents?: Array<{
					eval_agent_id?: string | null;
					eval_agent_version_id?: string | null;
					weight?: number | null;
					target_level_keys?: Array<string> | null;
				}> | null;
				/** Percentage of calls that must pass for a run to be considered passing (0-100), or `null` if not set. */
				pass_threshold_pct?: number | null;
				/** How calls are evaluated. One of `text`, `audio`, or `full`. */
				run_mode?: string | null;
				/** ID of the default test configuration, or `null` if not set. */
				default_test_config_id?: string | null;
				/** Default call IDs to evaluate against. Up to 5000 entries. */
				default_call_ids?: Array<string> | null;
				/** ID of the version this was forked from, or `null` if it is the first version. */
				created_from_version_id?: string | null;
				/** Identifier of the user who created this version, or `null`. */
				created_by?: string | null;
				/** ISO 8601 timestamp for when this version was created. */
				created_at?: string | null;
				/** ISO 8601 timestamp for when this version was last updated. */
				updated_at?: string | null;
			} | null;
		} | null;
		/** `null` on success. */
		errors?: BlandaiJsonValue | null;
	};
	'workbenchSetups.updateVersion': {
		/** The full updated version object. */
		data?: {
			/** Unique identifier for this version. */
			id?: string | null;
			/** ID of the organization that owns this version. */
			org_id?: string | null;
			/** ID of the parent workbench setup. */
			workbench_setup_id?: string | null;
			/** Monotonically increasing version number. */
			version_number?: number | null;
			/** Display name of this version. */
			name?: string | null;
			/** Description of this version, or `null` if not set. */
			description?: string | null;
			/** `"editable"` for a draft, `"archived"` for a published snapshot. */
			state?: string | null;
			/** Updated list of eval agents. Each item contains `eval_agent_id`, `eval_agent_version_id`, `weight` (0-100), and `target_level_keys` (array of strings). */
			attached_agents?: Array<{
				eval_agent_id?: string | null;
				eval_agent_version_id?: string | null;
				weight?: number | null;
				target_level_keys?: Array<string> | null;
			}> | null;
			/** Updated pass threshold percentage (0-100), or `null` if not set. */
			pass_threshold_pct?: number | null;
			/** Updated run mode. One of `text`, `audio`, or `full`. */
			run_mode?: string | null;
			/** Updated default test configuration ID, or `null` if not set. */
			default_test_config_id?: string | null;
			/** Updated default call IDs. Up to 5000 entries. */
			default_call_ids?: Array<string> | null;
			/** ID of the version this was forked from, or `null` if it is the first version. */
			created_from_version_id?: string | null;
			/** Identifier of the user who created this version, or `null`. */
			created_by?: string | null;
			/** ISO 8601 timestamp for when this version was created. */
			created_at?: string | null;
			/** ISO 8601 timestamp for when this version was last updated. */
			updated_at?: string | null;
		} | null;
		/** `null` on success. */
		errors?: BlandaiJsonValue | null;
	};
};
