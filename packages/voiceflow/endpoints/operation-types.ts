// Generated from Voiceflow's OpenAPI spec (https://www.voiceflow.com/docs/specs/realtime/openapi.stable.json,
// fetched 2026-12-08); voiceflow-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput } from 'corsair/http';

export type VoiceflowJsonValue =
	| null
	| boolean
	| number
	| string
	| VoiceflowJsonValue[]
	| { [key: string]: VoiceflowJsonValue | undefined };

export const VOICEFLOW_OPERATION_IDS = [
	'agent.addToolMessage',
	'agent.deleteToolMessage',
	'agent.get',
	'agent.getInitializationWorkflow',
	'agent.getInstructions',
	'agent.getPrompt',
	'agent.searchInstructions',
	'agent.searchPrompt',
	'agent.searchVoices',
	'agent.setInitializationWorkflow',
	'agent.update',
	'agent.updateInstructions',
	'agent.updatePrompt',
	'agent.updatePronunciation',
	'agent.updateToolMessage',
	'agent.updateVoices',
	'analytics.queryApiToolUsage',
	'analytics.queryCallCount',
	'analytics.queryCallDuration',
	'analytics.queryDailyTokenUsage',
	'analytics.queryFunctionUsage',
	'analytics.queryHourlyTokenUsageByOrganization',
	'analytics.queryHourlyTokenUsageByProject',
	'analytics.queryIntegrationUsage',
	'analytics.queryIntentUsage',
	'analytics.queryInteractionCountByWorkspace',
	'analytics.queryInteractionsByProject',
	'analytics.queryKnowledgeBaseDocumentUsage',
	'analytics.queryMcpToolUsage',
	'analytics.queryObjectiveMetrics',
	'analytics.queryPlaybookUsage',
	'analytics.queryPromptUsage',
	'analytics.queryTokenUsageByCategory',
	'analytics.queryTokenUsageByEntity',
	'analytics.queryTokenUsageByOrganization',
	'analytics.queryTokenUsageByProject',
	'analytics.queryTokenUsageByWorkspace',
	'analytics.queryTranscriptCost',
	'analytics.queryTranscriptCountByProject',
	'analytics.queryTranscriptCountByWorkspace',
	'analytics.queryUniqueUserCount',
	'analytics.queryWorkflowUsage',
	'apiToolVariables.create',
	'apiToolVariables.createMany',
	'apiToolVariables.delete',
	'apiToolVariables.get',
	'apiToolVariables.list',
	'apiToolVariables.update',
	'apiTools.create',
	'apiTools.createMany',
	'apiTools.delete',
	'apiTools.execute',
	'apiTools.get',
	'apiTools.getSchema',
	'apiTools.list',
	'apiTools.update',
	'conversationState.delete',
	'conversationState.get',
	'conversationState.update',
	'conversationState.updateVariables',
	'conversations.runScript',
	'conversations.send',
	'documentFolders.create',
	'documentFolders.delete',
	'documentFolders.list',
	'documentFolders.update',
	'documents.createManagedSitemap',
	'documents.createSitemap',
	'documents.createTable',
	'documents.createText',
	'documents.createUrl',
	'documents.delete',
	'documents.get',
	'documents.list',
	'documents.listChanges',
	'documents.previewSitemap',
	'documents.update',
	'documents.updateManagedSitemap',
	'environments.auditWiring',
	'environments.clone',
	'environments.compile',
	'environments.delete',
	'environments.diff',
	'environments.export',
	'environments.get',
	'environments.list',
	'environments.merge',
	'environments.publish',
	'environments.searchText',
	'environments.update',
	'environments.updateTrafficSplit',
	'evaluations.create',
	'evaluations.delete',
	'evaluations.get',
	'evaluations.list',
	'evaluations.queueRuns',
	'evaluations.run',
	'evaluations.update',
	'events.create',
	'events.delete',
	'events.get',
	'events.list',
	'events.update',
	'functionPaths.create',
	'functionPaths.createMany',
	'functionPaths.delete',
	'functionPaths.get',
	'functionPaths.list',
	'functionPaths.update',
	'functionVariables.create',
	'functionVariables.createMany',
	'functionVariables.delete',
	'functionVariables.get',
	'functionVariables.list',
	'functionVariables.update',
	'functions.check',
	'functions.create',
	'functions.createMany',
	'functions.delete',
	'functions.execute',
	'functions.get',
	'functions.getSchema',
	'functions.list',
	'functions.update',
	'integrations.addTool',
	'integrations.connect',
	'integrations.disconnect',
	'integrations.execute',
	'integrations.getSchema',
	'integrations.list',
	'knowledgeBase.query',
	'mcpServers.create',
	'mcpServers.delete',
	'mcpServers.get',
	'mcpServers.list',
	'mcpServers.sync',
	'mcpServers.update',
	'mcpTools.execute',
	'mcpTools.get',
	'mcpTools.getSchema',
	'mcpTools.list',
	'messages.addVariant',
	'messages.create',
	'messages.createMany',
	'messages.delete',
	'messages.deleteVariant',
	'messages.get',
	'messages.getMany',
	'messages.update',
	'messages.updateVariant',
	'personas.create',
	'personas.delete',
	'personas.get',
	'personas.list',
	'personas.update',
	'phoneNumbers.assign',
	'phoneNumbers.create',
	'phoneNumbers.delete',
	'phoneNumbers.get',
	'phoneNumbers.list',
	'phoneNumbers.unassign',
	'phoneNumbers.update',
	'playbookPaths.create',
	'playbookPaths.delete',
	'playbookPaths.list',
	'playbookPaths.update',
	'playbooks.addToolMessage',
	'playbooks.create',
	'playbooks.createMany',
	'playbooks.delete',
	'playbooks.deleteToolMessage',
	'playbooks.duplicate',
	'playbooks.get',
	'playbooks.getInstructions',
	'playbooks.list',
	'playbooks.searchInstructions',
	'playbooks.update',
	'playbooks.updateInstructions',
	'playbooks.updateToolMessage',
	'projects.create',
	'projects.delete',
	'projects.get',
	'projects.list',
	'projects.update',
	'prompts.create',
	'prompts.delete',
	'prompts.get',
	'prompts.getMany',
	'prompts.update',
	'prompts.updateSettings',
	'secrets.create',
	'secrets.delete',
	'secrets.list',
	'secrets.listOverrides',
	'secrets.setValue',
	'testChecks.create',
	'testChecks.createMany',
	'testChecks.delete',
	'testChecks.get',
	'testChecks.list',
	'testChecks.update',
	'testRuns.cancel',
	'testRuns.create',
	'testRuns.createMany',
	'testRuns.get',
	'testRuns.queryLogs',
	'testRuns.search',
	'testRuns.wait',
	'testTurns.create',
	'testTurns.createMany',
	'testTurns.delete',
	'testTurns.get',
	'testTurns.list',
	'testTurns.update',
	'tests.create',
	'tests.createMany',
	'tests.delete',
	'tests.get',
	'tests.list',
	'tests.update',
	'tools.create',
	'tools.createMany',
	'tools.delete',
	'tools.get',
	'tools.list',
	'tools.move',
	'tools.update',
	'transcriptProperties.create',
	'transcriptProperties.delete',
	'transcriptProperties.get',
	'transcriptProperties.list',
	'transcriptProperties.setValue',
	'transcriptProperties.update',
	'transcripts.get',
	'transcripts.grep',
	'transcripts.listFiles',
	'transcripts.queryLogs',
	'transcripts.search',
	'variables.create',
	'variables.createMany',
	'variables.delete',
	'variables.get',
	'variables.list',
	'variables.update',
	'widget.get',
	'widget.getSnippet',
	'widget.update',
	'workflows.addActions',
	'workflows.addBlocks',
	'workflows.addBranch',
	'workflows.arrangeBlocks',
	'workflows.create',
	'workflows.createBlock',
	'workflows.delete',
	'workflows.deleteBlock',
	'workflows.deleteBranch',
	'workflows.deleteStep',
	'workflows.duplicate',
	'workflows.get',
	'workflows.getRaw',
	'workflows.getStep',
	'workflows.insertStep',
	'workflows.link',
	'workflows.linkMany',
	'workflows.list',
	'workflows.reorderActions',
	'workflows.replaceAction',
	'workflows.splitBlock',
	'workflows.unlink',
	'workflows.update',
	'workflows.updateBlock',
	'workflows.updateBranch',
	'workflows.updateStep',
	'workspaces.create',
	'workspaces.delete',
	'workspaces.get',
	'workspaces.list',
	'workspaces.update',
] as const;

export type VoiceflowOperationId = (typeof VOICEFLOW_OPERATION_IDS)[number];

export type VoiceflowAIModelInput =
	| 'gpt-3.5-turbo-1106'
	| 'gpt-3.5-turbo'
	| 'gpt-4'
	| 'gpt-4o'
	| 'gpt-4o-mini'
	| 'gpt-4.1-2025-04-14'
	| 'gpt-4.1-mini-2025-04-14'
	| 'gpt-4.1-nano-2025-04-14'
	| 'gpt-o3-mini'
	| 'o3-2025-04-16'
	| 'o4-mini-2025-04-16'
	| 'gpt-5'
	| 'gpt-5-mini'
	| 'gpt-5-nano'
	| 'gpt-5.2'
	| 'gpt-5.4'
	| 'gpt-5.4-mini'
	| 'gpt-5.5'
	| 'gpt-5.6-sol'
	| 'gpt-5.6-terra'
	| 'gpt-5.6-luna'
	| 'gpt-6-sol'
	| 'gpt-6-luna'
	| 'gpt-6.1-sol'
	| 'gpt-realtime'
	| 'gpt-live-1'
	| 'claude-4-opus'
	| 'claude-4-sonnet'
	| 'claude-4.5-sonnet'
	| 'claude-4.6-sonnet'
	| 'claude-4.5-haiku'
	| 'claude-4.5-opus'
	| 'claude-4.7-opus'
	| 'bedrock-claude-4-sonnet'
	| 'bedrock-claude-4.5-sonnet'
	| 'bedrock-claude-4.6-sonnet'
	| 'bedrock-claude-5-sonnet'
	| 'bedrock-claude-5.5-sonnet'
	| 'bedrock-claude-4.5-haiku'
	| 'bedrock-claude-5.5-haiku'
	| 'bedrock-claude-4.5-opus'
	| 'bedrock-claude-4.7-opus'
	| 'bedrock-claude-4.8-opus'
	| 'voiceflow-core-4.0'
	| 'voiceflow-core-4.1'
	| 'voiceflow-core-4.2'
	| 'voiceflow-flash-4.2'
	| 'gemini-2.5-pro'
	| 'gemini-2.5-flash'
	| 'gemini-live-2.5-flash'
	| 'gemini-3-flash'
	| 'gemini-3.5-flash'
	| 'gemini-3.1-pro'
	| 'gpt-oss-20b'
	| 'gpt-oss-120b'
	| 'llama-guard-4'
	| 'llama-3.1-instant'
	| 'llama-3.3-versatile'
	| 'qwen3.6-27b'
	| 'grok-4.6'
	| 'voiceflow-flash-4.1'
	| 'kimi-k3'
	| 'gemini-flash-2'
	| 'gpt-4-turbo'
	| 'claude-3.5-haiku'
	| 'claude-3-opus'
	| 'claude-3.7-sonnet'
	| 'claude-v2'
	| 'llama-3.2-1b-preview'
	| 'gemini-pro-1.5'
	| 'claude-3-haiku'
	| 'claude-3-sonnet'
	| 'text-davinci-003'
	| 'claude-v1'
	| 'claude-instant-v1'
	| 'deep-seek-r1-distill-llama-70B'
	| 'claude-3.5-sonnet';

export type VoiceflowAIParamsServiceTierInput = 'default' | 'flex' | 'priority';

export type VoiceflowAIReasoningEffortInput =
	| 'off'
	| 'adaptive'
	| 'minimal'
	| 'low'
	| 'medium'
	| 'high';

export type VoiceflowAPIToolContentTypeInput = 'text' | 'json' | 'xml';

export type VoiceflowAPIToolHTTPMethodTypeInput =
	| 'get'
	| 'put'
	| 'post'
	| 'patch'
	| 'delete';

export type VoiceflowAPIToolSettingsInput = {
	timeoutMs?: number;
};

/** Actions are self-describing operations with an associated payload. */
export type VoiceflowActionRequestInput = {
	type: 'action';
	payload?: {
		actions?: Array<VoiceflowBaseActionInput>;
		label?: string;
	};
	diagramID?: string;
	time?: number;
	metadata?: Record<string, VoiceflowJsonValue>;
};

export type VoiceflowAgentKnowledgeBaseToolQueryModeInput =
	| 'custom'
	| 'rewriting';

export type VoiceflowAgentSettingsInput = {
	model?: VoiceflowAIModelInput;
	realtime?: {
		voice?: string;
		eagerness?: string;
	};
	maxTokens?: number;
	temperature?: number;
	reasoningEffort?: VoiceflowAIReasoningEffortInput | null;
	/** The service tier to request from models that support it. `priority` is faster processing: faster responses at a higher credit cost. When unset, the deprecated project-level `priorityProcessing` setting applies. */
	serviceTier?: VoiceflowAIParamsServiceTierInput | null;
};

export type VoiceflowAgentSkipTurnToolInput = {
	enabled: boolean;
	description: string;
};

export type VoiceflowAgentToolCaptureInputVariableInput = {
	variableOrEntityID: string | null;
	captureType?: VoiceflowToolNodeCaptureTypeInput;
};

/** Legacy intent request type that `general-runtime` expects Alexa to send */
export type VoiceflowAlexaIntentRequestInput = {
	type: 'intent';
	payload: {
		actions?: Array<VoiceflowBaseActionInput>;
		label?: string;
		data: Record<string, VoiceflowJsonValue>;
		query?: string;
		intent: {
			name: string;
		};
		entities: Array<VoiceflowIntentRequestEntityInput>;
		confidence?: number;
	};
	diagramID?: string;
	time?: number;
	metadata?: Record<string, VoiceflowJsonValue>;
};

export type VoiceflowAmazonVoiceSettingsInput = {
	provider: 'amazon';
	voice: string;
};

export type VoiceflowAnyRequestInput =
	| VoiceflowLaunchRequestInput
	| VoiceflowTextRequestInput
	| VoiceflowFileRequestInput
	| VoiceflowActionRequestInput
	| VoiceflowIntentRequestInput
	| VoiceflowEventRequestInput
	| VoiceflowPathRequestInput
	| VoiceflowNoReplyRequestInput
	| VoiceflowMessageRequestInput
	| VoiceflowEndRequestInput
	| VoiceflowDTMFRequestInput
	| VoiceflowLiveAgentHandoffRequestInput
	| VoiceflowGeneralRequestInput
	| VoiceflowAlexaIntentRequestInput
	| VoiceflowLegacyIntentRequestInput;

export type VoiceflowApiCallToolSimulationTurnTestPayloadInput = {
	type: 'api-call';
	toolID: string;
};

export type VoiceflowAssemblyAISTTLanguageInput =
	| 'multi'
	| 'en'
	| 'ar'
	| 'da'
	| 'nl'
	| 'fi'
	| 'fr'
	| 'de'
	| 'he'
	| 'hi'
	| 'it'
	| 'ja'
	| 'zh'
	| 'no'
	| 'pt'
	| 'es'
	| 'sv'
	| 'tr'
	| 'vi';

export type VoiceflowAssemblyAISTTModeInput =
	| 'min_latency'
	| 'balanced'
	| 'max_accuracy';

export type VoiceflowAssemblyAISTTModelInput =
	| 'universal-streaming-english'
	| 'universal-3-5-pro';

export type VoiceflowAssemblyAISTTSettingsInput = {
	provider: 'assemblyai';
	model?: VoiceflowAssemblyAISTTModelInput;
	mode?: VoiceflowAssemblyAISTTModeInput;
	language?: VoiceflowAssemblyAISTTLanguageInput;
	keyterms?: string;
	confidenceThreshold?: number;
	maxTurnSilence?: number;
	minTurnSilence?: number;
};

export type VoiceflowBackgroundAudioSettingsInput = {
	volume?: number;
};

export type VoiceflowBaseActionInput = {
	type: string;
	payload: VoiceflowJsonValue;
};

export type VoiceflowCallForwardAddressTypeInput = 'phone' | 'sip';

export type VoiceflowCarouselV2NodeLayoutInput = 'List' | 'Carousel';

export type VoiceflowCartesiaSTTLanguageInput =
	| 'en'
	| 'af'
	| 'ar'
	| 'hy'
	| 'az'
	| 'be'
	| 'bs'
	| 'bg'
	| 'ca'
	| 'zh'
	| 'hr'
	| 'cs'
	| 'da'
	| 'nl'
	| 'et'
	| 'fi'
	| 'fr'
	| 'gl'
	| 'de'
	| 'el'
	| 'he'
	| 'hi'
	| 'hu'
	| 'is'
	| 'id'
	| 'it'
	| 'ja'
	| 'kn'
	| 'kk'
	| 'ko'
	| 'lv'
	| 'lt'
	| 'mk'
	| 'ms'
	| 'mr'
	| 'mi'
	| 'ne'
	| 'no'
	| 'fa'
	| 'pl'
	| 'pt'
	| 'ro'
	| 'ru'
	| 'sr'
	| 'sk'
	| 'sl'
	| 'es'
	| 'sw'
	| 'sv'
	| 'tl'
	| 'ta'
	| 'th'
	| 'tr'
	| 'uk'
	| 'ur'
	| 'vi'
	| 'cy';

export type VoiceflowCartesiaSTTModelInput = 'ink-whisper' | 'ink-2';

export type VoiceflowCartesiaSTTSettingsInput = {
	provider: 'cartesia';
	model: VoiceflowCartesiaSTTModelInput;
	language: VoiceflowCartesiaSTTLanguageInput;
};

export type VoiceflowCartesiaVoiceSettingsInput = {
	provider: 'cartesia';
	model: string;
	voice: string;
	settings?: {
		speed?: number;
	};
};

export type VoiceflowConditionAssertionLhsInput = {
	variableID: string | null;
	path?: string;
};

export type VoiceflowConditionOperationInput =
	| 'is'
	| 'is_not'
	| 'greater_than'
	| 'greater_or_equal'
	| 'less_than'
	| 'less_or_equal'
	| 'contains'
	| 'not_contains'
	| 'starts_with'
	| 'ends_with'
	| 'is_empty'
	| 'is_not_empty';

export type VoiceflowCustomHandoffIntegrationCredentialsValueInput = {
	/** Middleware root; we append the fixed paths. */
	baseUrl: string;
	/** Sent verbatim, opaque to us. */
	authHeaderValue: string;
	/** HMAC-SHA256 key for inbound events. */
	webhookSecret: string;
	authHeaderName?: string;
};

export type VoiceflowDTMFDelimiterInput = '#' | '*';

/** Represents the result of a dial-tone input, used for phone calls. */
export type VoiceflowDTMFRequestInput = {
	type: 'dtmf';
	payload: string;
	diagramID?: string;
	time?: number;
	metadata?: Record<string, VoiceflowJsonValue>;
};

export type VoiceflowDeepgramSTTLanguageInput =
	| 'multi'
	| 'ar'
	| 'ar-AE'
	| 'ar-DZ'
	| 'ar-EG'
	| 'ar-IQ'
	| 'ar-IR'
	| 'ar-JO'
	| 'ar-KW'
	| 'ar-LB'
	| 'ar-MA'
	| 'ar-PS'
	| 'ar-QA'
	| 'ar-SA'
	| 'ar-SD'
	| 'ar-SY'
	| 'ar-TD'
	| 'ar-TN'
	| 'be'
	| 'bg'
	| 'bn'
	| 'bs'
	| 'ca'
	| 'cs'
	| 'da'
	| 'da-DK'
	| 'de'
	| 'de-CH'
	| 'el'
	| 'en'
	| 'en-AU'
	| 'en-GB'
	| 'en-IN'
	| 'en-NZ'
	| 'en-US'
	| 'es'
	| 'es-419'
	| 'et'
	| 'fa'
	| 'fi'
	| 'fr'
	| 'fr-CA'
	| 'he'
	| 'hi'
	| 'hr'
	| 'hu'
	| 'id'
	| 'it'
	| 'ja'
	| 'kn'
	| 'ko'
	| 'ko-KR'
	| 'lt'
	| 'lv'
	| 'mk'
	| 'mr'
	| 'ms'
	| 'nl'
	| 'nl-BE'
	| 'no'
	| 'pl'
	| 'pt'
	| 'pt-BR'
	| 'pt-PT'
	| 'ro'
	| 'ru'
	| 'sk'
	| 'sl'
	| 'sr'
	| 'sv'
	| 'sv-SE'
	| 'ta'
	| 'te'
	| 'th'
	| 'tl'
	| 'tr'
	| 'uk'
	| 'ur'
	| 'vi'
	| 'zh'
	| 'zh-HK'
	| 'zh-TW';

export type VoiceflowDeepgramSTTModelInput =
	| 'nova-2'
	| 'nova-3'
	| 'nova-3-medical'
	| 'flux';

export type VoiceflowDeepgramSTTSettingsInput = {
	provider: 'deepgram';
	model?: VoiceflowDeepgramSTTModelInput;
	locale?: VoiceflowDeepgramSTTLanguageInput;
	keywords?: string;
	partialWaitMS?: number;
	silenceWaitMS?: number;
	punctuationWaitMS?: number;
	interruptionWaitWords?: number;
	EOTTimeout?: number;
	EOTThreshold?: number;
	languageHints?: Array<VoiceflowDeepgramSTTLanguageInput>;
};

/** Plain text resolved at runtime and never shown to a model. {variable_name} inserts a variable or entity, {secret_name} a project secret, {variable_name.path} a field of a variable. Escape a literal { or \ with a backslash. When a name is both a variable and a secret, the secret wins. A name… */
export type VoiceflowDefaultValueStringInput = string;

export type VoiceflowDixaIntegrationCredentialsValueInput = {
	/** Dixa domain. */
	domain?: string;
	/** Dixa API key. */
	apiKey: string;
	/** Dixa webhook secret key. */
	webhookSecretKey: string;
};

export type VoiceflowElevenLabsSTTLanguageInput =
	| 'afr'
	| 'amh'
	| 'ara'
	| 'hye'
	| 'asm'
	| 'ast'
	| 'aze'
	| 'bel'
	| 'ben'
	| 'bos'
	| 'bul'
	| 'mya'
	| 'yue'
	| 'cat'
	| 'ceb'
	| 'nya'
	| 'hrv'
	| 'ces'
	| 'dan'
	| 'nld'
	| 'eng'
	| 'est'
	| 'fil'
	| 'fin'
	| 'fra'
	| 'ful'
	| 'glg'
	| 'lug'
	| 'kat'
	| 'deu'
	| 'ell'
	| 'guj'
	| 'hau'
	| 'heb'
	| 'hin'
	| 'hun'
	| 'isl'
	| 'ibo'
	| 'ind'
	| 'gle'
	| 'ita'
	| 'jpn'
	| 'jav'
	| 'kea'
	| 'kan'
	| 'kaz'
	| 'khm'
	| 'kor'
	| 'kur'
	| 'kir'
	| 'lao'
	| 'lav'
	| 'lin'
	| 'lit'
	| 'luo'
	| 'ltz'
	| 'mkd'
	| 'msa'
	| 'mal'
	| 'mlt'
	| 'zho'
	| 'mri'
	| 'mar'
	| 'mon'
	| 'nep'
	| 'nso'
	| 'nor'
	| 'oci'
	| 'ori'
	| 'pus'
	| 'fas'
	| 'pol'
	| 'por'
	| 'pan'
	| 'ron'
	| 'rus'
	| 'srp'
	| 'sna'
	| 'snd'
	| 'slk'
	| 'slv'
	| 'som'
	| 'spa'
	| 'swa'
	| 'swe'
	| 'tam'
	| 'tgk'
	| 'tel'
	| 'tha'
	| 'tur'
	| 'ukr'
	| 'umb'
	| 'urd'
	| 'uzb'
	| 'vie'
	| 'cym'
	| 'wol'
	| 'xho'
	| 'zul';

export type VoiceflowElevenLabsSTTModelInput = 'scribe_v2_realtime';

export type VoiceflowElevenLabsSTTSettingsInput = {
	provider: 'elevenlabs';
	model: VoiceflowElevenLabsSTTModelInput;
	language: VoiceflowElevenLabsSTTLanguageInput;
	commitStrategy?: 'vad' | 'manual';
	vadSilenceThresholdSecs?: number;
	vadThreshold?: number;
	minSpeechDurationMS?: number;
	minSilenceDurationMS?: number;
};

export type VoiceflowElevenLabsVoiceSettingsInput = {
	provider: 'elevenlabs';
	model: string;
	voice: string;
	useCustomVoice?: boolean;
	settings: {
		speed?: number;
		style?: number;
		stability?: number;
		speaker_boost?: boolean;
		similarity_boost?: number;
	};
	pronunciation_dictionaries?: Array<{
		pronunciation_dictionary_id: string;
		version_id?: string;
	}>;
};

/** Sent to indicate the conversation has been ended. */
export type VoiceflowEndRequestInput = {
	type: 'end';
	payload?: {
		reason: string;
		message?: string;
	};
	diagramID?: string;
	time?: number;
	metadata?: Record<string, VoiceflowJsonValue>;
};

/** Events are triggers with an associated payload. */
export type VoiceflowEventRequestInput = {
	type: 'event';
	payload: VoiceflowEventRequestPayloadInput;
	diagramID?: string;
	time?: number;
	metadata?: Record<string, VoiceflowJsonValue>;
};

export type VoiceflowEventRequestPayloadInput = {
	actions?: Array<VoiceflowBaseActionInput>;
	label?: string;
	event: {
		name: string;
	};
};

/** A value sent to a tool for one run, never stored. Plain text. {secret_name} inserts a project secret: the server fills in the value this environment would use in a conversation, and the value reads [secret] wherever it appears in the result. Brace text is a token when the text between the braces… */
export type VoiceflowExecuteInputStringInput = string;

/** Send one or more file attachments, with an optional text message. */
export type VoiceflowFileRequestInput = {
	type: 'file';
	payload: {
		text?: string;
		files: Array<{
			url?: string;
			mimeType: string;
			filename?: string;
			size?: number;
			s3Key?: string;
		}>;
	};
	diagramID?: string;
	time?: number;
	metadata?: Record<string, VoiceflowJsonValue>;
};

export type VoiceflowFunctionSettingsInput = {
	timeoutMs?: number;
};

export type VoiceflowFunctionToolSimulationTurnTestPayloadInput = {
	type: 'function';
	toolID: string;
};

export type VoiceflowFunctionVariableKindInput = 'input' | 'output';

/** Represents an non-system-defined action. */
export type VoiceflowGeneralRequestInput = {
	type: string;
	payload?: {
		actions?: Array<VoiceflowBaseActionInput>;
		label?: string;
	};
	diagramID?: string;
	time?: number;
	metadata?: Record<string, VoiceflowJsonValue>;
};

export type VoiceflowGenesysIntegrationCredentialsValueInput = {
	/** Genesys domain. */
	domain: string;
	/** Genesys client ID. */
	clientId: string;
	/** Genesys webhook secret. */
	secretKey: string;
	/** Genesys OAuth secret key. */
	oauthSecretKey: string;
};

export type VoiceflowGladiaSTTLanguageInput =
	| 'af'
	| 'am'
	| 'ar'
	| 'as'
	| 'az'
	| 'ba'
	| 'be'
	| 'bg'
	| 'bn'
	| 'bo'
	| 'br'
	| 'bs'
	| 'ca'
	| 'cs'
	| 'cy'
	| 'da'
	| 'de'
	| 'el'
	| 'en'
	| 'es'
	| 'et'
	| 'eu'
	| 'fa'
	| 'fi'
	| 'fo'
	| 'fr'
	| 'gl'
	| 'gu'
	| 'ha'
	| 'haw'
	| 'he'
	| 'hi'
	| 'hr'
	| 'ht'
	| 'hu'
	| 'hy'
	| 'id'
	| 'is'
	| 'it'
	| 'ja'
	| 'jw'
	| 'ka'
	| 'kk'
	| 'km'
	| 'kn'
	| 'ko'
	| 'la'
	| 'lb'
	| 'ln'
	| 'lo'
	| 'lt'
	| 'lv'
	| 'mg'
	| 'mi'
	| 'mk'
	| 'ml'
	| 'mn'
	| 'mr'
	| 'ms'
	| 'mt'
	| 'my'
	| 'ne'
	| 'nl'
	| 'nn'
	| 'no'
	| 'oc'
	| 'pa'
	| 'pl'
	| 'ps'
	| 'pt'
	| 'ro'
	| 'ru'
	| 'sa'
	| 'sd'
	| 'si'
	| 'sk'
	| 'sl'
	| 'sn'
	| 'so'
	| 'sq'
	| 'sr'
	| 'su'
	| 'sv'
	| 'sw'
	| 'ta'
	| 'te'
	| 'tg'
	| 'th'
	| 'tk'
	| 'tl'
	| 'tr'
	| 'tt'
	| 'uk'
	| 'ur'
	| 'uz'
	| 'vi'
	| 'yi'
	| 'yo'
	| 'zh';

export type VoiceflowGladiaSTTModelInput = 'solaria-1';

export type VoiceflowGladiaSTTSettingsInput = {
	provider: 'gladia';
	model: VoiceflowGladiaSTTModelInput;
	endpointing: number;
	maxDurationWithoutEndpointing: number;
	languages: Array<VoiceflowGladiaSTTLanguageInput>;
};

export type VoiceflowGoogleSTTLanguageInput =
	| 'auto'
	| 'ca-ES'
	| 'cmn-Hans-CN'
	| 'hr-HR'
	| 'da-DK'
	| 'nl-NL'
	| 'en-AU'
	| 'en-GB'
	| 'en-IN'
	| 'en-US'
	| 'fi-FI'
	| 'fr-CA'
	| 'fr-FR'
	| 'de-DE'
	| 'el-GR'
	| 'hi-IN'
	| 'it-IT'
	| 'ja-JP'
	| 'ko-KR'
	| 'pl-PL'
	| 'pt-BR'
	| 'pt-PT'
	| 'ro-RO'
	| 'ru-RU'
	| 'es-ES'
	| 'es-US'
	| 'sv-SE'
	| 'tr-TR'
	| 'uk-UA'
	| 'vi-VN'
	| 'ar-XA'
	| 'ar-DZ'
	| 'ar-BH'
	| 'ar-EG'
	| 'ar-IL'
	| 'ar-JO'
	| 'ar-KW'
	| 'ar-LB'
	| 'ar-MR'
	| 'ar-MA'
	| 'ar-OM'
	| 'ar-QA'
	| 'ar-SA'
	| 'ar-PS'
	| 'ar-SY'
	| 'ar-TN'
	| 'ar-AE'
	| 'ar-YE'
	| 'hy-AM'
	| 'bn-BD'
	| 'bn-IN'
	| 'bg-BG'
	| 'my-MM'
	| 'ar-IQ'
	| 'yue-Hant-HK'
	| 'cmn-Hant-TW'
	| 'cs-CZ'
	| 'en-PH'
	| 'et-EE'
	| 'fil-PH'
	| 'gu-IN'
	| 'iw-IL'
	| 'hu-HU'
	| 'id-ID'
	| 'kn-IN'
	| 'km-KH'
	| 'lo-LA'
	| 'lv-LV'
	| 'lt-LT'
	| 'ms-MY'
	| 'ml-IN'
	| 'mr-IN'
	| 'ne-NP'
	| 'no-NO'
	| 'fa-IR'
	| 'pa-Guru-IN'
	| 'sr-RS'
	| 'sk-SK'
	| 'sl-SI'
	| 'es-MX'
	| 'sw'
	| 'ta-IN'
	| 'te-IN'
	| 'th-TH'
	| 'uz-UZ';

export type VoiceflowGoogleSTTModelInput = 'chirp_3';

export type VoiceflowGoogleSTTSettingsInput = {
	provider: 'google';
	model: VoiceflowGoogleSTTModelInput;
	languages: Array<VoiceflowGoogleSTTLanguageInput>;
};

export type VoiceflowGoogleTTSModelIDInput =
	| 'standard'
	| 'wavenet'
	| 'neural2'
	| 'polyglot'
	| 'studio'
	| 'Chirp3-HD'
	| 'gemini-2.5-flash';

export type VoiceflowGoogleVoiceSettingsInput = {
	provider: 'google';
	model?: VoiceflowGoogleTTSModelIDInput;
	languageCode?: string;
	voice: string;
	settings?: {
		prompt?: string;
	};
};

export type VoiceflowIntegrationToolNameInput =
	| 'example_dynamic_schema'
	| 'zendesk_find_user'
	| 'zendesk_find_group'
	| 'zendesk_find_ticket'
	| 'zendesk_create_ticket'
	| 'zendesk_update_ticket'
	| 'zendesk_add_ticket_comment'
	| 'zendesk_update_organization'
	| 'zendesk_find_latest_comment'
	| 'salesforce_create_lead'
	| 'salesforce_update_lead'
	| 'salesforce_create_contact'
	| 'salesforce_update_contact'
	| 'salesforce_create_case'
	| 'salesforce_update_case'
	| 'salesforce_add_comment_to_case'
	| 'shopify_get_products'
	| 'shopify_get_order'
	| 'shopify_cancel_order'
	| 'shopify_update_order'
	| 'google_sheets_create_spreadsheet'
	| 'google_sheets_update_spreadsheet'
	| 'google_sheets_read_spreadsheet'
	| 'google_sheets_append_spreadsheet'
	| 'google_sheets_read_row'
	| 'google_gmail_send_email'
	| 'airtable_create_records'
	| 'airtable_delete_records'
	| 'airtable_get_record'
	| 'airtable_list_records'
	| 'airtable_update_records'
	| 'make_run_scenario'
	| 'twilio_send_sms'
	| 'hubspot_create_contact'
	| 'hubspot_create_lead'
	| 'hubspot_create_ticket'
	| 'kustomer_find_customer'
	| 'kustomer_create_customer'
	| 'kustomer_update_customer'
	| 'kustomer_find_conversation'
	| 'kustomer_find_customer_conversations'
	| 'kustomer_create_conversation'
	| 'kustomer_update_conversation'
	| 'kustomer_add_conversation_note'
	| 'kustomer_add_conversation_tags'
	| 'kustomer_find_latest_message'
	| 'kustomer_find_team'
	| 'kustomer_update_company';

export type VoiceflowIntegrationToolSimulationTurnTestPayloadInput = {
	type: 'integration';
	toolID: string;
};

/** Trigger a specific intent from your conversation model. */
export type VoiceflowIntentRequestInput = {
	type: 'intent';
	payload: VoiceflowIntentRequestPayloadInput;
	diagramID?: string;
	time?: number;
	metadata?: Record<string, VoiceflowJsonValue>;
};

export type VoiceflowIntentRequestEntityInput = {
	name: string;
	value: string;
	query?: string;
	verboseValue?: Array<VoiceflowVerboseValueInput>;
};

export type VoiceflowIntentRequestPayloadInput = {
	actions?: Array<VoiceflowBaseActionInput>;
	label?: string;
	data?: Record<string, VoiceflowJsonValue>;
	query?: string;
	intent: {
		name: string;
	};
	entities?: Array<VoiceflowIntentRequestEntityInput>;
	confidence?: number;
};

export type VoiceflowKnowledgeBaseDocumentChangeTypeInput =
	| 'added'
	| 'updated'
	| 'removed';

export type VoiceflowKustomerIntegrationCredentialsValueInput = {
	/** Kustomer org slug */
	orgName: string;
	/** Kustomer org-level Bearer API key. */
	apiKey: string;
	/** Kustomer outbound webhook signing secret. Only required for live agent handoff. */
	secretKey?: string;
};

/** Send a launch request to start a new conversation. */
export type VoiceflowLaunchRequestInput = {
	type: 'launch';
	payload?: {
		persona?: string;
	};
	diagramID?: string;
	time?: number;
	metadata?: Record<string, VoiceflowJsonValue>;
};

/** The legacy intent request type that `general-runtime` expects from its clients. */
export type VoiceflowLegacyIntentRequestInput = {
	type: 'intent';
	payload: {
		actions?: Array<VoiceflowBaseActionInput>;
		label?: string;
		query?: string;
		intent: {
			name: string;
		};
		entities: Array<VoiceflowIntentRequestEntityInput>;
		confidence?: number;
	};
	diagramID?: string;
	time?: number;
	metadata?: Record<string, VoiceflowJsonValue>;
};

export type VoiceflowLiveAgentHandoffContextTypeInput =
	| 'full'
	| 'none'
	| 'custom';

export type VoiceflowLiveAgentHandoffContinueConversationPayloadInput = {
	type: 'continue_conversation';
};

export type VoiceflowLiveAgentHandoffFileUploadPayloadInput = {
	type: 'file_upload';
	files: Array<{
		id: string;
		name: string;
		size: number;
		type: string;
		status?: 'uploaded' | 'failed';
		metadata?: Record<string, VoiceflowJsonValue>;
	}>;
};

export type VoiceflowLiveAgentHandoffMessagePayloadInput = {
	type: 'message';
	message: string;
};

/** Sent to interact with a connected live agent. */
export type VoiceflowLiveAgentHandoffRequestInput = {
	type: 'live-agent-handoff';
	payload:
		| VoiceflowLiveAgentHandoffMessagePayloadInput
		| VoiceflowLiveAgentHandoffFileUploadPayloadInput
		| VoiceflowLiveAgentHandoffContinueConversationPayloadInput
		| VoiceflowLiveAgentHandoffReturnToVoiceflowPayloadInput;
	diagramID?: string;
	time?: number;
	metadata?: Record<string, VoiceflowJsonValue>;
};

export type VoiceflowLiveAgentHandoffReturnToVoiceflowPayloadInput = {
	type: 'return_to_voiceflow';
};

/** Message text shown to the end user. Limited markdown: **bold**, _italic_, <u>underline</u>, ~~strikethrough~~, [label](url). {variable_name} inserts a variable or entity, {variable_name.path} a field of a variable. Escape a literal { or \ with a backslash. A name matching neither is stored as… */
export type VoiceflowMarkdownLikeStringInput = string;

/** Markdown text. Backticked `Name` resolves to a tool, playbook, or workflow reference, and a system tool is written as its field name, such as `webSearchTool`; braced {name} resolves to a variable or entity reference. A name that resolves to nothing is stored as literal text and reported back in… */
export type VoiceflowMarkdownTextInput = string;

export type VoiceflowMcpIntegrationToolSimulationTurnTestPayloadInput = {
	type: 'mcp-integration';
	toolID: string;
};

export type VoiceflowMcpServerSpecificationInput = '2025-03-26' | '2025-06-18';

/** Similar to the `text` action. */
export type VoiceflowMessageRequestInput = {
	type: 'message';
	payload: {
		message: string;
	};
	diagramID?: string;
	time?: number;
	metadata?: Record<string, VoiceflowJsonValue>;
};

export type VoiceflowMicrosoftVoiceSettingsInput = {
	provider: 'microsoft';
	voice: string;
};

export type VoiceflowNativeToolSimulationTurnTestPayloadInput = {
	type: 'native';
	kind: VoiceflowSimulationTurnTestToolNativeKindInput;
};

/** Represents the user failing to reply, typically sent after a reasonable timeout. */
export type VoiceflowNoReplyRequestInput = {
	type: 'no-reply';
	diagramID?: string;
	time?: number;
	metadata?: Record<string, VoiceflowJsonValue>;
};

/** Continue the conversation by traveling down the specified path. */
export type VoiceflowPathRequestInput = {
	type: string;
	payload: {
		actions?: Array<VoiceflowBaseActionInput>;
		label: string;
	};
	diagramID?: string;
	time?: number;
	metadata?: Record<string, VoiceflowJsonValue>;
};

export type VoiceflowPersonaItemInput = {
	id: string;
	variableID: string | null;
	value: string | null;
};

export type VoiceflowPronunciationDictionaryEntryInput = {
	from: string;
	to: string;
};

export type VoiceflowResponseSimulationTurnTestPayloadInput =
	| VoiceflowSimulationTurnTestJudgeEqualInput
	| VoiceflowSimulationTurnTestJudgeLLMEvalInput;

export type VoiceflowRimelabsVoiceSettingsInput = {
	provider: 'rimelabs';
	model?: string;
	voice: string;
	language?: string;
};

export type VoiceflowSTTSettingsInput =
	| VoiceflowElevenLabsSTTSettingsInput
	| VoiceflowDeepgramSTTSettingsInput
	| VoiceflowAssemblyAISTTSettingsInput
	| VoiceflowCartesiaSTTSettingsInput
	| VoiceflowGladiaSTTSettingsInput
	| VoiceflowGoogleSTTSettingsInput
	| VoiceflowSonioxSTTSettingsInput;

export type VoiceflowSecretVisibilityInput = 'restricted' | 'masked';

export type VoiceflowSetV3NodePropertyItemOperationTypeInput =
	| 'append'
	| 'replace';

export type VoiceflowSimulationSettingsInput = {
	launchEvent: string | null;
	variableStates?: string | Array<VoiceflowPersonaItemInput>;
};

export type VoiceflowSimulationTurnTestJudgeEqualInput = {
	type: 'equal';
	value: string;
};

export type VoiceflowSimulationTurnTestJudgeLLMEvalInput = {
	type: 'llm_eval';
	prompt: string;
};

export type VoiceflowSimulationTurnTestToolNativeKindInput =
	| 'end'
	| 'card'
	| 'button'
	| 'carousel'
	| 'skip-turn'
	| 'web-search'
	| 'call-forward'
	| 'knowledge-base';

export type VoiceflowSonioxSTTLanguageInput =
	| 'auto'
	| 'af'
	| 'sq'
	| 'ar'
	| 'az'
	| 'eu'
	| 'be'
	| 'bn'
	| 'bs'
	| 'bg'
	| 'ca'
	| 'zh'
	| 'hr'
	| 'cs'
	| 'da'
	| 'nl'
	| 'en'
	| 'et'
	| 'fi'
	| 'fr'
	| 'gl'
	| 'de'
	| 'el'
	| 'gu'
	| 'he'
	| 'hi'
	| 'hu'
	| 'id'
	| 'it'
	| 'ja'
	| 'kn'
	| 'kk'
	| 'ko'
	| 'lv'
	| 'lt'
	| 'mk'
	| 'ms'
	| 'ml'
	| 'mr'
	| 'no'
	| 'fa'
	| 'pl'
	| 'pt'
	| 'pa'
	| 'ro'
	| 'ru'
	| 'sr'
	| 'sk'
	| 'sl'
	| 'es'
	| 'sw'
	| 'sv'
	| 'tl'
	| 'ta'
	| 'te'
	| 'th'
	| 'tr'
	| 'uk'
	| 'ur'
	| 'vi'
	| 'cy';

export type VoiceflowSonioxSTTModelInput = 'stt-rt-v5';

export type VoiceflowSonioxSTTSettingsInput = {
	provider: 'soniox';
	model: VoiceflowSonioxSTTModelInput;
	maxEndpointDelayMS?: number;
	endpointSensitivity?: number;
	keyterms?: string;
	languages: Array<VoiceflowSonioxSTTLanguageInput>;
};

export type VoiceflowSonioxVoiceSettingsInput = {
	provider: 'soniox';
	model?: string;
	voice: string;
	language?: string;
};

export type VoiceflowStableAPIHeaderV2Input = {
	/** The name of the HTTP header to send with the request. */
	key: string | null;
	value: VoiceflowToolInputReferenceStringInput | null;
};

export type VoiceflowStableAPIQueryParameterV2Input = {
	/** The name of the query parameter to append to the request URL. */
	key: string | null;
	value: VoiceflowToolInputReferenceStringInput | null;
};

export type VoiceflowStableAPIToolBodyInput =
	| VoiceflowStableAPIToolRawBodyInput
	| VoiceflowStableAPIToolFormDataBodyInput
	| VoiceflowStableAPIToolURLEncodedBodyInput;

export type VoiceflowStableAPIToolCreateRequestV2Input = {
	url?: VoiceflowToolInputReferenceStringInput | null;
	name: string;
	body?: VoiceflowStableAPIToolBodyInput | null;
	settings?: VoiceflowAPIToolSettingsInput | null;
	httpMethod: VoiceflowAPIToolHTTPMethodTypeInput;
	/** A description of what the API tool does, used by the agent to decide when to call it. */
	description?: string | null;
	headers?: Array<VoiceflowStableAPIHeaderV2Input>;
	queryParameters?: Array<VoiceflowStableAPIQueryParameterV2Input>;
};

export type VoiceflowStableAPIToolFormDataBodyInput = {
	type: 'form-data';
	formData: Array<VoiceflowStableAPIToolKeyValueInput>;
};

export type VoiceflowStableAPIToolKeyValueInput = {
	id: string;
	key: string | null;
	value: VoiceflowToolInputReferenceStringInput | null;
};

export type VoiceflowStableAPIToolRawBodyInput = {
	type: 'raw-input';
	contentType?: VoiceflowAPIToolContentTypeInput;
	content: VoiceflowToolInputReferenceStringInput;
};

export type VoiceflowStableAPIToolURLEncodedBodyInput = {
	type: 'url-encoded';
	params: Array<VoiceflowStableAPIToolKeyValueInput>;
};

export type VoiceflowStableButtonToolInput = {
	enabled: boolean;
	messages?: VoiceflowStableToolMessagesInput | null;
	description: string;
};

export type VoiceflowStableCallForwardToolInput = {
	enabled: boolean;
	address: VoiceflowVariableReferenceStringInput;
	messages?: VoiceflowStableToolMessagesInput | null;
	extension?: VoiceflowVariableReferenceStringInput;
	toolSound?: VoiceflowToolNodeDataToolSoundInput | null;
	description: string;
	addressType: VoiceflowCallForwardAddressTypeInput;
	callerIDPassthrough?: boolean;
};

export type VoiceflowStableCardToolInput = {
	enabled: boolean;
	messages?: VoiceflowStableToolMessagesInput | null;
	description: string;
};

/** How the vendor describes the voice. */
export type VoiceflowStableCatalogVoiceGenderInput =
	| 'male'
	| 'female'
	| 'neutral';

/** A TTS provider whose voices are in the voice catalog. */
export type VoiceflowStableCatalogVoiceProviderInput =
	| 'elevenlabs'
	| 'cartesia';

export type VoiceflowStableConditionAssertionInput = {
	key: string;
	lhs: VoiceflowConditionAssertionLhsInput;
	rhs: VoiceflowVariableReferenceStringInput;
	operation?: VoiceflowConditionOperationInput;
};

export type VoiceflowStableConversationScriptButtonStepInput = {
	type?: 'button';
	/** The label of a button the turn before offered, pressed the way the user would press it. */
	button: string;
};

export type VoiceflowStableConversationScriptTextStepInput = {
	type?: 'text';
	/** The message the user types. */
	text: string;
};

export type VoiceflowStableConversationSendConfigInput = {
	/** Trace types to drop from the response. Opt-in — when omitted, every trace is returned. */
	excludeTypes?: Array<VoiceflowTraceTypeInput>;
};

export type VoiceflowStableDocumentSitemapPatternsInput = {
	/** Patterns a page must match at least one of to be kept. Empty keeps every page the sitemap lists. */
	include?: Array<string>;
	/** Patterns that drop a page when any one of them matches, even one an `include` pattern kept. */
	exclude?: Array<string>;
};

export type VoiceflowStableEndToolInput = {
	enabled: boolean;
	messages?: VoiceflowStableToolMessagesInput | null;
	toolSound?: VoiceflowToolNodeDataToolSoundInput | null;
	description: string;
};

/** What the agent does when the event arrives. `flow` runs the workflow named by workflowID. `global_agent` hands the conversation back to the agent to decide what to do next, and is only valid in an agent project. `continue` carries on the conversation where it was, for an event that only updates… */
export type VoiceflowStableEventGoesToInput =
	| 'flow'
	| 'global_agent'
	| 'continue';

export type VoiceflowStableExpressionConditionInput = {
	type: 'value-variable';
	matchAll: boolean;
	assertions: Array<VoiceflowStableConditionAssertionInput>;
};

export type VoiceflowStableFunctionCreateRequestInput = {
	name: string;
	/** The JavaScript source code executed when the function runs. */
	code: string;
	settings?: VoiceflowFunctionSettingsInput | null;
	/** A human-readable description of what the function does. */
	description?: string | null;
};

export type VoiceflowStableIntegrationExecuteExtendedInputInput = {
	/** The provider IDs behind each field name, such as a Zendesk custom field ID and its option IDs. */
	metadata?: Record<string, VoiceflowJsonValue>;
	/** The same metadata, fetched from the Draft connection. */
	draft?: VoiceflowStableIntegrationExecuteExtendedInputSlotInput;
};

export type VoiceflowStableIntegrationExecuteExtendedInputSlotInput = {
	/** The provider IDs behind each field name, such as a Zendesk custom field ID and its option IDs. */
	metadata?: Record<string, VoiceflowJsonValue>;
};

export type VoiceflowStableKBFilterInput = {
	description?: string | null;
	defaultValue?: VoiceflowDefaultValueStringInput | null;
	key: string;
};

export type VoiceflowStableKnowledgeBaseQuerySettingsInput = {
	/** The AI model used to synthesize the answer. */
	model?:
		| 'gpt-3.5-turbo-1106'
		| 'gpt-3.5-turbo'
		| 'gpt-4'
		| 'gpt-4o'
		| 'gpt-4o-mini'
		| 'gpt-4.1-2025-04-14'
		| 'gpt-4.1-mini-2025-04-14'
		| 'gpt-4.1-nano-2025-04-14'
		| 'gpt-o3-mini'
		| 'o3-2025-04-16'
		| 'o4-mini-2025-04-16'
		| 'gpt-5'
		| 'gpt-5-mini'
		| 'gpt-5-nano'
		| 'gpt-5.2'
		| 'gpt-5.4'
		| 'gpt-5.4-mini'
		| 'gpt-5.5'
		| 'gpt-5.6-sol'
		| 'gpt-5.6-terra'
		| 'gpt-5.6-luna'
		| 'gpt-6-sol'
		| 'gpt-6-luna'
		| 'gpt-6.1-sol'
		| 'gpt-realtime'
		| 'gpt-live-1'
		| 'claude-4-opus'
		| 'claude-4-sonnet'
		| 'claude-4.5-sonnet'
		| 'claude-4.6-sonnet'
		| 'claude-4.5-haiku'
		| 'claude-4.5-opus'
		| 'claude-4.7-opus'
		| 'bedrock-claude-4-sonnet'
		| 'bedrock-claude-4.5-sonnet'
		| 'bedrock-claude-4.6-sonnet'
		| 'bedrock-claude-5-sonnet'
		| 'bedrock-claude-5.5-sonnet'
		| 'bedrock-claude-4.5-haiku'
		| 'bedrock-claude-5.5-haiku'
		| 'bedrock-claude-4.5-opus'
		| 'bedrock-claude-4.7-opus'
		| 'bedrock-claude-4.8-opus'
		| 'voiceflow-core-4.0'
		| 'voiceflow-core-4.1'
		| 'voiceflow-core-4.2'
		| 'voiceflow-flash-4.2'
		| 'gemini-2.5-pro'
		| 'gemini-2.5-flash'
		| 'gemini-live-2.5-flash'
		| 'gemini-3-flash'
		| 'gemini-3.5-flash'
		| 'gemini-3.1-pro'
		| 'gpt-oss-20b'
		| 'gpt-oss-120b'
		| 'llama-guard-4'
		| 'llama-3.1-instant'
		| 'llama-3.3-versatile'
		| 'qwen3.6-27b'
		| 'grok-4.6'
		| 'voiceflow-flash-4.1'
		| 'kimi-k3'
		| 'gemini-flash-2'
		| 'gpt-4-turbo'
		| 'claude-3.5-haiku'
		| 'claude-3-opus'
		| 'claude-3.7-sonnet'
		| 'claude-v2'
		| 'llama-3.2-1b-preview'
		| 'gemini-pro-1.5'
		| 'claude-3-haiku'
		| 'claude-3-sonnet'
		| 'text-davinci-003'
		| 'claude-v1'
		| 'claude-instant-v1'
		| 'deep-seek-r1-distill-llama-70B'
		| 'claude-3.5-sonnet';
	/** The system prompt applied to the model when synthesizing the answer. */
	system?: string;
	/** Deprecated. The model's default output limit applies when this is lower or unset, and the model's maximum caps it. */
	maxTokens?: number;
	/** The sampling temperature applied to the model when synthesizing the answer. */
	temperature?: number;
	/** The reasoning effort applied to the model when synthesizing the answer. */
	reasoningEffort?: 'off' | 'adaptive' | 'minimal' | 'low' | 'medium' | 'high';
};

export type VoiceflowStableKnowledgeBaseToolInput = {
	query?: VoiceflowVariableReferenceStringInput | null;
	enabled: boolean;
	filters?: Array<VoiceflowStableKBFilterInput>;
	messages?: VoiceflowStableToolMessagesInput | null;
	toolSound?: VoiceflowToolNodeDataToolSoundInput | null;
	chunkLimit?: number | null;
	description: string;
	queryMode?: VoiceflowAgentKnowledgeBaseToolQueryModeInput;
	sourceUrlsCount?: number | null;
};

/** llm: a model call and its result. tokens: token and credit use of one model call. tool: a tool call or its result (functions, API tools, integrations, MCP tools). agent: an agent or playbook starting, ending or handing over. kb: a knowledge base search. variables: variable changes. node: a… */
export type VoiceflowStableLogDebugKindInput =
	| 'llm'
	| 'tokens'
	| 'tool'
	| 'agent'
	| 'kb'
	| 'variables'
	| 'node'
	| 'other';

/** summary: each entry with a one-line message and its small recorded values. full: also the entry as recorded, with strings cut at 4,000 characters and lists at 50 items. */
export type VoiceflowStableLogDetailInput = 'summary' | 'full';

/** user: what the user sent. agent: what the agent said or showed. debug: a runtime debug log. check: a test check result, test runs only. system: any other event, such as a block, a workflow or the end. */
export type VoiceflowStableLogEntryKindInput =
	| 'user'
	| 'agent'
	| 'debug'
	| 'check'
	| 'system';

/** A debug log carries its own level. A failed check is error. Every other entry is info. */
export type VoiceflowStableLogLevelInput =
	| 'fatal'
	| 'error'
	| 'warn'
	| 'info'
	| 'debug';

/** asc: oldest first. desc: newest first. */
export type VoiceflowStableLogOrderInput = 'asc' | 'desc';

export type VoiceflowStableMessageCreateRequestInput = {
	/** The variants, in stored order. They are alternatives: the runtime says one of them each time. The first variant cannot carry a condition. */
	variants: Array<VoiceflowStableMessageVariantCreateRequestInput>;
};

/** When the runtime may use this variant. `value-variable` compares variables with values; `script` runs code in which {variable_name} reads a variable. */
export type VoiceflowStableMessageVariantConditionInput =
	| VoiceflowStableExpressionConditionInput
	| VoiceflowStableScriptConditionInput;

export type VoiceflowStableMessageVariantCreateRequestInput = {
	text: VoiceflowMarkdownLikeStringInput;
	/** Milliseconds to wait before this variant is sent. */
	delay?: number | null;
	condition?: VoiceflowStableMessageVariantConditionInput | null;
};

/** One of the built-in tools on this agent or playbook, under the same key it is read back at. skipTurnTool is absent because it carries no messages. The Voiceflow editor offers only the execution message on endTool, cardTool, buttonTool, carouselTool and callForwardTool; webSearchTool and… */
export type VoiceflowStableNativeToolKeyInput =
	| 'endTool'
	| 'cardTool'
	| 'buttonTool'
	| 'carouselTool'
	| 'webSearchTool'
	| 'callForwardTool'
	| 'knowledgeBaseTool';

export type VoiceflowStablePersonaItemInputInput = {
	/** The exact name of an existing variable in this environment. Each variable may appear at most once in a persona. */
	variable: string;
	/** The value the variable is set to when a test runs with this persona. Null leaves it unset. */
	value: string | null;
};

export type VoiceflowStablePlaybookCreateRequestV2Input = {
	name: string;
	/** A human-readable description of what the playbook does. */
	description?: string | null;
	instructions?: VoiceflowMarkdownTextInput | null;
	endTool?: VoiceflowStableEndToolInput | null;
	cardTool?: VoiceflowStableCardToolInput | null;
	buttonTool?: VoiceflowStableButtonToolInput | null;
	carouselTool?: VoiceflowStableCardToolInput | null;
	skipTurnTool?: VoiceflowAgentSkipTurnToolInput | null;
	webSearchTool?: VoiceflowStableWebSearchToolInput | null;
	callForwardTool?: VoiceflowStableCallForwardToolInput | null;
	knowledgeBaseTool?: VoiceflowStableKnowledgeBaseToolInput | null;
	settings?: VoiceflowAgentSettingsInput;
};

export type VoiceflowStablePromptSettingsRequestInput = {
	model?: VoiceflowAIModelInput;
	maxTokens?: number;
	temperature?: number;
	responseFormat?: string;
	reasoningEffort?: VoiceflowAIReasoningEffortInput | null;
	/** The service tier to request from models that support it. `priority` is faster processing: faster responses at a higher credit cost. When unset, the deprecated project-level `priorityProcessing` setting applies. */
	serviceTier?: VoiceflowAIParamsServiceTierInput | null;
	useStructuredOutput?: boolean;
};

export type VoiceflowStableRequiredVariableInputInput = {
	/** The ID of a variable or an entity in this environment. List each one once. */
	variableOrEntityID: string;
	/** What the model is told to collect. Leave it out for none. */
	description?: string | null;
};

export type VoiceflowStableRoutingRequiredVariableInputInput = {
	/** Keep it as read for a variable already on the entry. Leave it out for a new one: the system gives it. */
	id?: string;
	description: string | null;
	variableOrEntityID: string | null;
};

export type VoiceflowStableScriptConditionInput = {
	type: 'script';
	code: VoiceflowVariableReferenceStringInput;
};

export type VoiceflowStableSearchResourceTypeInput =
	| 'agent'
	| 'playbook'
	| 'workflow'
	| 'message'
	| 'prompt'
	| 'agent_tool'
	| 'function'
	| 'api_tool'
	| 'integration_tool'
	| 'mcp_tool'
	| 'mcp_server'
	| 'variable'
	| 'entity'
	| 'intent'
	| 'event'
	| 'test'
	| 'evaluation'
	| 'persona'
	| 'attachment'
	| 'folder'
	| 'initialization_workflow'
	| 'canvas'
	| 'project';

export type VoiceflowStableTestCreateRequestInput = {
	name: string;
	settings?: VoiceflowSimulationSettingsInput;
};

export type VoiceflowStableToolMessageGenerativeInput = {
	enabled: boolean;
	examples?: Array<VoiceflowMarkdownLikeStringInput>;
};

/** A tool message in one of its two forms. Writing one form switches the slot to it and leaves the other form stored but inactive, exactly as the editor does — so switching back does not have to be retyped. */
export type VoiceflowStableToolMessageRequestInput =
	| {
			/** Discriminator: the model writes this message itself, guided by the examples below. */
			type: 'generative';
			/** Example phrasings the model writes from. Replaces every example the slot holds today. */
			examples: Array<VoiceflowMarkdownLikeStringInput>;
	  }
	| {
			/** Discriminator: this message is a fixed response, said verbatim. */
			type: 'scripted';
			/** The ID of an existing response in this environment — the same ID this slot reports as <slot>MessageID on a read. */
			messageID: string;
	  };

/** Which of the tool's four messages to write. `execution` is said when the tool starts (the editor labels it Start), `completion` when it finishes (Complete), `failure` when it errors (Failed), `delay` when it is taking a while (Delayed). */
export type VoiceflowStableToolMessageSlotInput =
	| 'delay'
	| 'failure'
	| 'execution'
	| 'completion';

export type VoiceflowStableToolMessagesInput = {
	generative?: {
		execution?: VoiceflowStableToolMessageGenerativeInput;
		failure?: VoiceflowStableToolMessageGenerativeInput;
		delay?: VoiceflowStableToolMessageGenerativeInput;
		completion?: VoiceflowStableToolMessageGenerativeInput;
	};
	delayMessageID: string | null;
	failureMessageID: string | null;
	executionMessageID: string | null;
	completionMessageID: string | null;
	delayMessageSeconds: number | null;
};

export type VoiceflowStableToolTargetInput = {
	/** Target the agent. Cannot be used with playbookID. */
	global?: boolean;
	/** Target a specific playbook. Cannot be used with global. */
	playbookID?: string;
};

export type VoiceflowStableVariableCreateRequestV2Input = {
	/** The name of the variable. Letters, digits and underscores only, at most 64 characters — this is what a {token} in a text field binds to. Must not already be used by a variable or an entity in this environment. When updating, omit this field unless you are renaming: a variable stored before this… */
	name: string;
	/** The display color of the variable in the Voiceflow editor, as a hex code from the editor's color picker. Use #515A63 (the editor's default) unless the user asks for a color; otherwise pick the closest of #5B9FD7, #CB627B, #56B365, #DC8879, #9A63BC. Do not invent other hex codes. */
	color: string;
	/** A short description of what the variable stores. */
	description?: string | null;
	/** The initial value of the variable at the start of a conversation. */
	defaultValue?: string | null;
};

export type VoiceflowStableVoiceOverridePickInput = {
	/** A language ("fr") or a language and region ("fr-CA"), as the conversation's `locale` variable holds it. */
	locale: string;
	provider: VoiceflowStableCatalogVoiceProviderInput;
	/** The voiceID a voice search returned. Never a guessed or made-up ID. */
	voiceID: string;
	/** The TTS model. Leave it out to keep the current model, or to use the provider's default model when the provider changes. */
	model?: string;
};

export type VoiceflowStableVoicePickInput = {
	provider: VoiceflowStableCatalogVoiceProviderInput;
	/** The voiceID a voice search returned. Never a guessed or made-up ID. */
	voiceID: string;
	/** The TTS model. Leave it out to keep the current model, or to use the provider's default model when the provider changes. */
	model?: string;
};

export type VoiceflowStableWebSearchToolInput = {
	enabled: boolean;
	messages?: VoiceflowStableToolMessagesInput | null;
	toolSound?: VoiceflowToolNodeDataToolSoundInput | null;
	description?: string;
	allowedDomains?: Array<string> | null;
	sourceUrlsCount?: number | null;
};

export type VoiceflowStableWorkflowButtonInputInput = {
	key?: VoiceflowStableWorkflowSeedKeyInput;
	label: VoiceflowVariableReferenceStringInput;
	url?: VoiceflowVariableReferenceStringInput | null;
	/** The block this branch leads to. In create, a block key from this request; in add_blocks, a block key from this request or an existing block ID; everywhere else, an existing block ID. */
	to?: string;
};

export type VoiceflowStableWorkflowCarouselCardInputInput = {
	title?: VoiceflowVariableReferenceStringInput | null;
	description?: VoiceflowMarkdownLikeStringInput | null;
	imageUrl?: VoiceflowVariableReferenceStringInput | null;
	buttons?: Array<VoiceflowStableWorkflowButtonInputInput>;
};

export type VoiceflowStableWorkflowCodePathInputInput = {
	key?: VoiceflowStableWorkflowSeedKeyInput;
	label: string;
	/** The block this branch leads to. In create, a block key from this request; in add_blocks, a block key from this request or an existing block ID; everywhere else, an existing block ID. */
	to?: string;
};

export type VoiceflowStableWorkflowConditionItemInputInput = {
	key?: VoiceflowStableWorkflowSeedKeyInput;
	label?: string | null;
	matchAll?: boolean;
	assertions: Array<{
		/** The assertion's ID. Send the id a read returned to keep it; leave it out for a new assertion. */
		id?: string;
		lhs: {
			variableID: string | null;
			/** A property path inside the variable, as stored: .status compares {order.status}, [0] the first item. A path without a leading dot or bracket gets a dot. */
			path?: string | null;
		};
		operation?: VoiceflowConditionOperationInput;
		rhs: VoiceflowVariableReferenceStringInput;
	}>;
	/** The block this branch leads to. In create, a block key from this request; in add_blocks, a block key from this request or an existing block ID; everywhere else, an existing block ID. */
	to?: string;
};

export type VoiceflowStableWorkflowCrewExitPathInputInput = {
	key?: VoiceflowStableWorkflowSeedKeyInput;
	name: string;
	description?: string | null;
	requiredVariables?: Array<{
		description?: string | null;
		variableOrEntityID: string | null;
	}>;
	/** One message per slot. null clears the slot; a slot you leave out keeps its message. */
	messages?: {
		execution?: VoiceflowStableToolMessageRequestInput | null;
		failure?: VoiceflowStableToolMessageRequestInput | null;
		delay?: VoiceflowStableToolMessageRequestInput | null;
		completion?: VoiceflowStableToolMessageRequestInput | null;
	};
	delayMessageSeconds?: number | null;
	/** The block this branch leads to. In create, a block key from this request; in add_blocks, a block key from this request or an existing block ID; everywhere else, an existing block ID. */
	to?: string;
};

export type VoiceflowStableWorkflowHandoffConfigInputInput =
	| {
			provider: 'ujet';
			metadata?: VoiceflowVariableReferenceStringInput | null;
			menuID: VoiceflowVariableReferenceStringInput;
			userID: VoiceflowVariableReferenceStringInput;
			userEmail: VoiceflowVariableReferenceStringInput;
			userLanguage: VoiceflowVariableReferenceStringInput;
	  }
	| {
			provider: 'genesys';
			metadata?: VoiceflowVariableReferenceStringInput | null;
			integrationId: VoiceflowVariableReferenceStringInput;
			userEmail: VoiceflowVariableReferenceStringInput;
			customerName: VoiceflowVariableReferenceStringInput;
			customerAccountId: VoiceflowVariableReferenceStringInput;
			queueName: VoiceflowVariableReferenceStringInput;
			queueId: VoiceflowVariableReferenceStringInput;
			inactivityTimeout?: VoiceflowVariableReferenceStringInput | null;
	  }
	| {
			provider: 'kustomer';
			metadata?: VoiceflowVariableReferenceStringInput | null;
			endUserId: VoiceflowVariableReferenceStringInput;
			userEmail: VoiceflowVariableReferenceStringInput;
			customerName: VoiceflowVariableReferenceStringInput;
			userLanguage: VoiceflowVariableReferenceStringInput;
			assignedTeamId: VoiceflowVariableReferenceStringInput;
			brand: VoiceflowVariableReferenceStringInput;
			title: VoiceflowVariableReferenceStringInput;
	  }
	| {
			provider: 'dixa';
			metadata?: VoiceflowVariableReferenceStringInput | null;
			endUserId: VoiceflowVariableReferenceStringInput;
			userEmail: VoiceflowVariableReferenceStringInput;
			customerName: VoiceflowVariableReferenceStringInput;
			userLanguage: VoiceflowVariableReferenceStringInput;
			queueId: VoiceflowVariableReferenceStringInput;
	  }
	| {
			provider: 'sunshine';
			metadata?: VoiceflowVariableReferenceStringInput | null;
			endUserId: VoiceflowVariableReferenceStringInput;
			userEmail: VoiceflowVariableReferenceStringInput;
			customerName: VoiceflowVariableReferenceStringInput;
			userLanguage: VoiceflowVariableReferenceStringInput;
			groupId: VoiceflowVariableReferenceStringInput;
			brandId: VoiceflowVariableReferenceStringInput;
			priority: VoiceflowVariableReferenceStringInput;
	  }
	| {
			provider: 'custom';
			metadata?: VoiceflowVariableReferenceStringInput | null;
			endUserId: VoiceflowVariableReferenceStringInput;
			userEmail: VoiceflowVariableReferenceStringInput;
			userPhone: VoiceflowVariableReferenceStringInput;
			customerName: VoiceflowVariableReferenceStringInput;
			userLanguage: VoiceflowVariableReferenceStringInput;
			queueId: VoiceflowVariableReferenceStringInput;
	  };

export type VoiceflowStableWorkflowNoMatchInput = {
	/** Whether the no-match path is on: the step then leaves through its else port. */
	enabled: boolean;
	/** The message said when the reply matches nothing, or null. */
	repromptID: string | null;
};

export type VoiceflowStableWorkflowNoReplyInput = {
	/** Whether the no-reply path is on: the step then leaves through its no-reply port. */
	enabled: boolean;
	/** The message said when the user does not reply, or null. */
	repromptID: string | null;
	/** Seconds to wait for a reply, or null for the default. */
	inactivityTime: number | null;
};

export type VoiceflowStableWorkflowPortActionInputInput =
	| {
			kind: 'goToBlock';
			content: VoiceflowStableWorkflowStepGoToBlockContentInputInput;
	  }
	| {
			kind: 'set';
			content: VoiceflowStableWorkflowStepSetContentInputInput;
	  }
	| {
			kind: 'api';
			content: VoiceflowStableWorkflowStepApiContentInputInput;
	  }
	| {
			kind: 'function';
			content: VoiceflowStableWorkflowStepFunctionContentInputInput;
	  }
	| {
			kind: 'integration';
			content: VoiceflowStableWorkflowStepIntegrationContentInputInput;
	  }
	| {
			kind: 'mcp';
			content: VoiceflowStableWorkflowStepMcpContentInputInput;
	  }
	| {
			kind: 'code';
			content: VoiceflowStableWorkflowStepCodeContentInputInput;
	  }
	| {
			kind: 'workflow';
			content: VoiceflowStableWorkflowStepWorkflowContentInputInput;
	  }
	| {
			kind: 'callForward';
			content: VoiceflowStableWorkflowStepCallForwardContentInputInput;
	  }
	| {
			kind: 'handoff';
			content: VoiceflowStableWorkflowStepHandoffContentInputInput;
	  }
	| {
			kind: 'end';
			content?: VoiceflowStableWorkflowStepEndContentInputInput;
	  };

export type VoiceflowStableWorkflowSeedBlockInput = {
	key: VoiceflowStableWorkflowSeedKeyInput;
	name: string;
	color?: string;
	steps: Array<VoiceflowStableWorkflowStepInputInput>;
};

/** A name you choose for something this call creates, so the response can map it to the ID the server creates. Letters, digits and underscores, at most 64 characters, unique in the request. */
export type VoiceflowStableWorkflowSeedKeyInput = string;

export type VoiceflowStableWorkflowStepApiContentInputInput = {
	apiToolID: string;
	description?: string | null;
	inputs?: Array<{
		description?: string | null;
		defaultValue?: VoiceflowDefaultValueStringInput | null;
		apiToolInputVariableID: string;
		captureType?: VoiceflowToolNodeCaptureTypeInput;
		/** Whether the agent must supply a value for this input. Omit it and the API infers: false when defaultValue holds a secret reference (the secret is injected and the model is never asked for it), true otherwise. Sending true together with a secret defaultValue is rejected. */
		required?: boolean;
		/** The id a read returned for this entry, to keep it; omit it for a new entry. */
		id?: string;
	}>;
	captureResponse?: Array<{
		/** A dot path from the top of the JSON response body, because the step already reads inside the body: "order.status" reads "shipped" from { "order": { "status": "shipped" } }. Add no wrapper the body does not have, such as data., body. or output. */
		path: string;
		variableOrEntityID: string | null;
		captureType?: VoiceflowToolNodeCaptureTypeInput;
		/** The id a read returned for this entry, to keep it; omit it for a new entry. */
		id?: string;
	}>;
	/** Adds the fail port, taken when the tool fails. */
	failPath?: boolean;
};

export type VoiceflowStableWorkflowStepApiContentPatchInput = {
	apiToolID?: string;
	description?: string | null;
	inputs?: Array<{
		description?: string | null;
		defaultValue?: VoiceflowDefaultValueStringInput | null;
		apiToolInputVariableID: string;
		captureType?: VoiceflowToolNodeCaptureTypeInput;
		/** Whether the agent must supply a value for this input. Omit it and the API infers: false when defaultValue holds a secret reference (the secret is injected and the model is never asked for it), true otherwise. Sending true together with a secret defaultValue is rejected. */
		required?: boolean;
		/** The id a read returned for this entry, to keep it; omit it for a new entry. */
		id?: string;
	}>;
	captureResponse?: Array<{
		/** A dot path from the top of the JSON response body, because the step already reads inside the body: "order.status" reads "shipped" from { "order": { "status": "shipped" } }. Add no wrapper the body does not have, such as data., body. or output. */
		path: string;
		variableOrEntityID: string | null;
		captureType?: VoiceflowToolNodeCaptureTypeInput;
		/** The id a read returned for this entry, to keep it; omit it for a new entry. */
		id?: string;
	}>;
	failPath?: boolean;
};

export type VoiceflowStableWorkflowStepButtonsContentInputInput = {
	items: Array<VoiceflowStableWorkflowButtonInputInput>;
	noMatch?: VoiceflowStableWorkflowNoMatchInput | null;
	noReply?: VoiceflowStableWorkflowNoReplyInput | null;
	listenForOtherTriggers?: boolean;
};

export type VoiceflowStableWorkflowStepButtonsContentPatchInput = {
	noMatch?: VoiceflowStableWorkflowNoMatchInput | null;
	noReply?: VoiceflowStableWorkflowNoReplyInput | null;
	listenForOtherTriggers?: boolean;
};

/** Call forward works only in a phone project. In a chat project, do not add it as a step or an action: tell the user it needs a phone project. */
export type VoiceflowStableWorkflowStepCallForwardContentInputInput = {
	/** phone (the default) or sip. */
	addressType?: 'phone' | 'sip';
	address: VoiceflowVariableReferenceStringInput;
	extension?: VoiceflowVariableReferenceStringInput | null;
	callerIDPassthrough?: boolean;
};

export type VoiceflowStableWorkflowStepCallForwardContentPatchInput = {
	addressType?: 'phone' | 'sip';
	address?: VoiceflowVariableReferenceStringInput;
	extension?: VoiceflowVariableReferenceStringInput | null;
	callerIDPassthrough?: boolean;
};

export type VoiceflowStableWorkflowStepCardContentInputInput = {
	title?: VoiceflowVariableReferenceStringInput | null;
	description?: VoiceflowMarkdownLikeStringInput | null;
	imageUrl?: VoiceflowVariableReferenceStringInput | null;
	buttons?: Array<VoiceflowStableWorkflowButtonInputInput>;
	noMatch?: VoiceflowStableWorkflowNoMatchInput | null;
	noReply?: VoiceflowStableWorkflowNoReplyInput | null;
};

export type VoiceflowStableWorkflowStepCardContentPatchInput = {
	title?: VoiceflowVariableReferenceStringInput | null;
	description?: VoiceflowMarkdownLikeStringInput | null;
	imageUrl?: VoiceflowVariableReferenceStringInput | null;
	noMatch?: VoiceflowStableWorkflowNoMatchInput | null;
	noReply?: VoiceflowStableWorkflowNoReplyInput | null;
};

export type VoiceflowStableWorkflowStepCarouselContentInputInput = {
	layout?: VoiceflowCarouselV2NodeLayoutInput;
	cards: Array<VoiceflowStableWorkflowCarouselCardInputInput>;
	noMatch?: VoiceflowStableWorkflowNoMatchInput | null;
	noReply?: VoiceflowStableWorkflowNoReplyInput | null;
};

export type VoiceflowStableWorkflowStepCarouselContentPatchInput = {
	layout?: VoiceflowCarouselV2NodeLayoutInput;
	/** Text changes for existing cards, by card ID. Cards not listed keep their text. */
	cards?: Array<{
		/** The ID of an existing card. */
		id: string;
		title?: VoiceflowVariableReferenceStringInput | null;
		description?: VoiceflowMarkdownLikeStringInput | null;
		imageUrl?: VoiceflowVariableReferenceStringInput | null;
	}>;
	noMatch?: VoiceflowStableWorkflowNoMatchInput | null;
	noReply?: VoiceflowStableWorkflowNoReplyInput | null;
};

export type VoiceflowStableWorkflowStepCodeContentInputInput = {
	code: VoiceflowVariableReferenceStringInput | null;
	paths?: Array<VoiceflowStableWorkflowCodePathInputInput>;
	/** Adds the fail port, taken when the code throws. */
	fallback?: boolean;
};

export type VoiceflowStableWorkflowStepCodeContentPatchInput = {
	code?: VoiceflowVariableReferenceStringInput | null;
	fallback?: boolean;
};

export type VoiceflowStableWorkflowStepConditionContentInputInput = {
	items: Array<VoiceflowStableWorkflowConditionItemInputInput>;
	elsePath?: boolean;
	elseReprompt?: {
		repromptID: string | null;
	} | null;
};

export type VoiceflowStableWorkflowStepConditionContentPatchInput = {
	elsePath?: boolean;
	elseReprompt?: {
		repromptID: string | null;
	} | null;
};

export type VoiceflowStableWorkflowStepCrewContentInputInput = {
	rootAgent: {
		agentID: string;
		description?: string | null;
		condition?: VoiceflowStableExpressionConditionInput | null;
		/** Replaces the stored list. Leave it out to keep the stored required variables. */
		requiredVariables?: Array<{
			description?: string | null;
			variableOrEntityID: string | null;
		}>;
	} | null;
	subAgents?: Array<{
		agentID: string;
		description?: string | null;
		condition?: VoiceflowStableExpressionConditionInput | null;
		/** Replaces the stored list. Leave it out to keep the stored required variables. */
		requiredVariables?: Array<{
			description?: string | null;
			variableOrEntityID: string | null;
		}>;
	}>;
	subFlows?: Array<{
		flowID: string;
		description?: string | null;
		condition?: VoiceflowStableExpressionConditionInput | null;
		/** Replaces the stored list. Leave it out to keep the stored required variables. */
		requiredVariables?: Array<{
			description?: string | null;
			variableOrEntityID: string | null;
		}>;
	}>;
	exitPaths?: Array<VoiceflowStableWorkflowCrewExitPathInputInput>;
	listenForOtherTriggers?: boolean;
	waitForUserResponse?: boolean;
};

export type VoiceflowStableWorkflowStepCrewContentPatchInput = {
	rootAgent?: {
		agentID: string;
		description?: string | null;
		condition?: VoiceflowStableExpressionConditionInput | null;
		/** Replaces the stored list. Leave it out to keep the stored required variables. */
		requiredVariables?: Array<{
			description?: string | null;
			variableOrEntityID: string | null;
		}>;
	} | null;
	subAgents?: Array<{
		agentID: string;
		description?: string | null;
		condition?: VoiceflowStableExpressionConditionInput | null;
		/** Replaces the stored list. Leave it out to keep the stored required variables. */
		requiredVariables?: Array<{
			description?: string | null;
			variableOrEntityID: string | null;
		}>;
	}>;
	subFlows?: Array<{
		flowID: string;
		description?: string | null;
		condition?: VoiceflowStableExpressionConditionInput | null;
		/** Replaces the stored list. Leave it out to keep the stored required variables. */
		requiredVariables?: Array<{
			description?: string | null;
			variableOrEntityID: string | null;
		}>;
	}>;
	/** Message and delay changes for existing exit paths, by ID. */
	exitPaths?: Array<{
		/** The ID of an existing exit path. */
		id: string;
		/** One message per slot. null clears the slot; a slot you leave out keeps its message. */
		messages?: {
			execution?: VoiceflowStableToolMessageRequestInput | null;
			failure?: VoiceflowStableToolMessageRequestInput | null;
			delay?: VoiceflowStableToolMessageRequestInput | null;
			completion?: VoiceflowStableToolMessageRequestInput | null;
		};
		delayMessageSeconds?: number | null;
	}>;
	listenForOtherTriggers?: boolean;
	waitForUserResponse?: boolean;
};

/** Leave out content for an End that says nothing: { "kind": "end" }. In a block, say something first with a Message step before the End. An End action on an exit can speak itself: send one messageID or promptID. */
export type VoiceflowStableWorkflowStepEndContentInputInput = {
	/** message or prompt. Defaults to the kind of ID you send. */
	responseType?: 'message' | 'prompt';
	/** A message ID from voiceflow_message.create_many, said before the conversation ends. */
	messageID?: string | null;
	/** A prompt ID from voiceflow_prompt.create, run before the conversation ends. */
	promptID?: string | null;
	/** Whether the End says its message or prompt. Defaults to true when you send an ID. */
	responseEnabled?: boolean;
};

export type VoiceflowStableWorkflowStepEndContentPatchInput = {
	responseType?: 'message' | 'prompt';
	messageID?: string | null;
	promptID?: string | null;
	responseEnabled?: boolean;
};

export type VoiceflowStableWorkflowStepFunctionContentInputInput = {
	functionID: string;
	description?: string | null;
	inputs?: Array<{
		description?: string | null;
		defaultValue?: VoiceflowDefaultValueStringInput | null;
		functionInputVariableID: string;
		captureType?: VoiceflowToolNodeCaptureTypeInput;
		/** Whether the agent must supply a value for this input. Omit it and the API infers: false when defaultValue holds a secret reference (the secret is injected and the model is never asked for it), true otherwise. Sending true together with a secret defaultValue is rejected. */
		required?: boolean;
		/** The id a read returned for this entry, to keep it; omit it for a new entry. */
		id?: string;
	}>;
	captureResponse?: Array<{
		variableOrEntityID: string | null;
		functionOutputVariableID: string;
		captureType?: VoiceflowToolNodeCaptureTypeInput;
		/** The id a read returned for this entry, to keep it; omit it for a new entry. */
		id?: string;
	}>;
	/** Adds the fail port, taken when the tool fails. */
	failPath?: boolean;
};

export type VoiceflowStableWorkflowStepFunctionContentPatchInput = {
	functionID?: string;
	description?: string | null;
	inputs?: Array<{
		description?: string | null;
		defaultValue?: VoiceflowDefaultValueStringInput | null;
		functionInputVariableID: string;
		captureType?: VoiceflowToolNodeCaptureTypeInput;
		/** Whether the agent must supply a value for this input. Omit it and the API infers: false when defaultValue holds a secret reference (the secret is injected and the model is never asked for it), true otherwise. Sending true together with a secret defaultValue is rejected. */
		required?: boolean;
		/** The id a read returned for this entry, to keep it; omit it for a new entry. */
		id?: string;
	}>;
	captureResponse?: Array<{
		variableOrEntityID: string | null;
		functionOutputVariableID: string;
		captureType?: VoiceflowToolNodeCaptureTypeInput;
		/** The id a read returned for this entry, to keep it; omit it for a new entry. */
		id?: string;
	}>;
	failPath?: boolean;
};

export type VoiceflowStableWorkflowStepGoToBlockContentInputInput = {
	/** A block ID, or the Start step ID of the target workflow. Never a step inside a block. */
	targetBlockID: string;
	/** The workflow that holds the block, from voiceflow_workflow.list. Leave it out for this workflow. */
	targetWorkflowID?: string;
};

export type VoiceflowStableWorkflowStepGoToBlockContentPatchInput = {
	targetBlockID?: string;
	/** Send targetBlockID with it: a block ID belongs to one workflow. A targetBlockID sent without it names a block of this workflow. */
	targetWorkflowID?: string;
};

export type VoiceflowStableWorkflowStepHandoffContentInputInput = {
	config?: VoiceflowStableWorkflowHandoffConfigInputInput | null;
	handoffContext?: {
		type: VoiceflowLiveAgentHandoffContextTypeInput;
		variableID?: string | null;
	};
	/** Adds the next port, taken when the conversation returns from the agent. */
	returnPath?: boolean;
	/** Adds a fail port, taken when the handoff cannot start. Set it only when the user says what happens then. Link the port in the same call to the block that runs then, or leave it unlinked to hand the conversation back to the agent. */
	failPath?: boolean;
};

export type VoiceflowStableWorkflowStepHandoffContentPatchInput = {
	config?: VoiceflowStableWorkflowHandoffConfigInputInput | null;
	handoffContext?: {
		type: VoiceflowLiveAgentHandoffContextTypeInput;
		variableID?: string | null;
	};
	returnPath?: boolean;
	failPath?: boolean;
};

export type VoiceflowStableWorkflowStepInputInput =
	| {
			kind: 'message';
			key?: VoiceflowStableWorkflowSeedKeyInput;
			content: VoiceflowStableWorkflowStepMessageContentInputInput;
			/** Ports to link, keyed by port: next, else, fail, no-reply, conversation-turn, or a function or playbook path ID. In create, values are block keys from this request; in add_blocks, block keys from this request or existing block IDs; everywhere else, existing block IDs. A branch you create links… */
			links?: Record<string, string>;
	  }
	| {
			kind: 'end';
			key?: VoiceflowStableWorkflowSeedKeyInput;
			content?: VoiceflowStableWorkflowStepEndContentInputInput;
			/** Ports to link, keyed by port: next, else, fail, no-reply, conversation-turn, or a function or playbook path ID. In create, values are block keys from this request; in add_blocks, block keys from this request or existing block IDs; everywhere else, existing block IDs. A branch you create links… */
			links?: Record<string, string>;
	  }
	| {
			kind: 'set';
			key?: VoiceflowStableWorkflowSeedKeyInput;
			content: VoiceflowStableWorkflowStepSetContentInputInput;
			/** Ports to link, keyed by port: next, else, fail, no-reply, conversation-turn, or a function or playbook path ID. In create, values are block keys from this request; in add_blocks, block keys from this request or existing block IDs; everywhere else, existing block IDs. A branch you create links… */
			links?: Record<string, string>;
	  }
	| {
			kind: 'workflow';
			key?: VoiceflowStableWorkflowSeedKeyInput;
			content: VoiceflowStableWorkflowStepWorkflowContentInputInput;
			/** Ports to link, keyed by port: next, else, fail, no-reply, conversation-turn, or a function or playbook path ID. In create, values are block keys from this request; in add_blocks, block keys from this request or existing block IDs; everywhere else, existing block IDs. A branch you create links… */
			links?: Record<string, string>;
	  }
	| {
			kind: 'listen';
			key?: VoiceflowStableWorkflowSeedKeyInput;
			content: VoiceflowStableWorkflowStepListenContentInputInput;
			/** Ports to link, keyed by port: next, else, fail, no-reply, conversation-turn, or a function or playbook path ID. In create, values are block keys from this request; in add_blocks, block keys from this request or existing block IDs; everywhere else, existing block IDs. A branch you create links… */
			links?: Record<string, string>;
	  }
	| {
			kind: 'condition';
			key?: VoiceflowStableWorkflowSeedKeyInput;
			content: VoiceflowStableWorkflowStepConditionContentInputInput;
			/** Ports to link, keyed by port: next, else, fail, no-reply, conversation-turn, or a function or playbook path ID. In create, values are block keys from this request; in add_blocks, block keys from this request or existing block IDs; everywhere else, existing block IDs. A branch you create links… */
			links?: Record<string, string>;
	  }
	| {
			kind: 'buttons';
			key?: VoiceflowStableWorkflowSeedKeyInput;
			content: VoiceflowStableWorkflowStepButtonsContentInputInput;
			/** Ports to link, keyed by port: next, else, fail, no-reply, conversation-turn, or a function or playbook path ID. In create, values are block keys from this request; in add_blocks, block keys from this request or existing block IDs; everywhere else, existing block IDs. A branch you create links… */
			links?: Record<string, string>;
	  }
	| {
			kind: 'card';
			key?: VoiceflowStableWorkflowSeedKeyInput;
			content: VoiceflowStableWorkflowStepCardContentInputInput;
			/** Ports to link, keyed by port: next, else, fail, no-reply, conversation-turn, or a function or playbook path ID. In create, values are block keys from this request; in add_blocks, block keys from this request or existing block IDs; everywhere else, existing block IDs. A branch you create links… */
			links?: Record<string, string>;
	  }
	| {
			kind: 'carousel';
			key?: VoiceflowStableWorkflowSeedKeyInput;
			content: VoiceflowStableWorkflowStepCarouselContentInputInput;
			/** Ports to link, keyed by port: next, else, fail, no-reply, conversation-turn, or a function or playbook path ID. In create, values are block keys from this request; in add_blocks, block keys from this request or existing block IDs; everywhere else, existing block IDs. A branch you create links… */
			links?: Record<string, string>;
	  }
	| {
			kind: 'code';
			key?: VoiceflowStableWorkflowSeedKeyInput;
			content: VoiceflowStableWorkflowStepCodeContentInputInput;
			/** Ports to link, keyed by port: next, else, fail, no-reply, conversation-turn, or a function or playbook path ID. In create, values are block keys from this request; in add_blocks, block keys from this request or existing block IDs; everywhere else, existing block IDs. A branch you create links… */
			links?: Record<string, string>;
	  }
	| {
			kind: 'api';
			key?: VoiceflowStableWorkflowSeedKeyInput;
			content: VoiceflowStableWorkflowStepApiContentInputInput;
			/** Ports to link, keyed by port: next, else, fail, no-reply, conversation-turn, or a function or playbook path ID. In create, values are block keys from this request; in add_blocks, block keys from this request or existing block IDs; everywhere else, existing block IDs. A branch you create links… */
			links?: Record<string, string>;
	  }
	| {
			kind: 'function';
			key?: VoiceflowStableWorkflowSeedKeyInput;
			content: VoiceflowStableWorkflowStepFunctionContentInputInput;
			/** Ports to link, keyed by port: next, else, fail, no-reply, conversation-turn, or a function or playbook path ID. In create, values are block keys from this request; in add_blocks, block keys from this request or existing block IDs; everywhere else, existing block IDs. A branch you create links… */
			links?: Record<string, string>;
	  }
	| {
			kind: 'integration';
			key?: VoiceflowStableWorkflowSeedKeyInput;
			content: VoiceflowStableWorkflowStepIntegrationContentInputInput;
			/** Ports to link, keyed by port: next, else, fail, no-reply, conversation-turn, or a function or playbook path ID. In create, values are block keys from this request; in add_blocks, block keys from this request or existing block IDs; everywhere else, existing block IDs. A branch you create links… */
			links?: Record<string, string>;
	  }
	| {
			kind: 'mcp';
			key?: VoiceflowStableWorkflowSeedKeyInput;
			content: VoiceflowStableWorkflowStepMcpContentInputInput;
			/** Ports to link, keyed by port: next, else, fail, no-reply, conversation-turn, or a function or playbook path ID. In create, values are block keys from this request; in add_blocks, block keys from this request or existing block IDs; everywhere else, existing block IDs. A branch you create links… */
			links?: Record<string, string>;
	  }
	| {
			kind: 'playbook';
			key?: VoiceflowStableWorkflowSeedKeyInput;
			content: VoiceflowStableWorkflowStepPlaybookContentInputInput;
			/** Ports to link, keyed by port: next, else, fail, no-reply, conversation-turn, or a function or playbook path ID. In create, values are block keys from this request; in add_blocks, block keys from this request or existing block IDs; everywhere else, existing block IDs. A branch you create links… */
			links?: Record<string, string>;
	  }
	| {
			kind: 'operator';
			key?: VoiceflowStableWorkflowSeedKeyInput;
			content: VoiceflowStableWorkflowStepOperatorContentInputInput;
			/** Ports to link, keyed by port: next, else, fail, no-reply, conversation-turn, or a function or playbook path ID. In create, values are block keys from this request; in add_blocks, block keys from this request or existing block IDs; everywhere else, existing block IDs. A branch you create links… */
			links?: Record<string, string>;
	  }
	| {
			kind: 'crew';
			key?: VoiceflowStableWorkflowSeedKeyInput;
			content: VoiceflowStableWorkflowStepCrewContentInputInput;
			/** Ports to link, keyed by port: next, else, fail, no-reply, conversation-turn, or a function or playbook path ID. In create, values are block keys from this request; in add_blocks, block keys from this request or existing block IDs; everywhere else, existing block IDs. A branch you create links… */
			links?: Record<string, string>;
	  }
	| {
			kind: 'handoff';
			key?: VoiceflowStableWorkflowSeedKeyInput;
			content: VoiceflowStableWorkflowStepHandoffContentInputInput;
			/** Ports to link, keyed by port: next, else, fail, no-reply, conversation-turn, or a function or playbook path ID. In create, values are block keys from this request; in add_blocks, block keys from this request or existing block IDs; everywhere else, existing block IDs. A branch you create links… */
			links?: Record<string, string>;
	  }
	| {
			kind: 'callForward';
			key?: VoiceflowStableWorkflowSeedKeyInput;
			content: VoiceflowStableWorkflowStepCallForwardContentInputInput;
			/** Ports to link, keyed by port: next, else, fail, no-reply, conversation-turn, or a function or playbook path ID. In create, values are block keys from this request; in add_blocks, block keys from this request or existing block IDs; everywhere else, existing block IDs. A branch you create links… */
			links?: Record<string, string>;
	  };

export type VoiceflowStableWorkflowStepIntegrationContentInputInput = {
	integrationToolID: string;
	description?: string | null;
	inputs?: Array<{
		description?: string | null;
		defaultValue?: VoiceflowDefaultValueStringInput | null;
		integrationToolVariableName: string;
		captureType?: VoiceflowToolNodeCaptureTypeInput;
		/** Whether the agent must supply a value for this input. Omit it and the API infers: false when defaultValue holds a secret reference (the secret is injected and the model is never asked for it), true otherwise. Sending true together with a secret defaultValue is rejected. */
		required?: boolean;
		/** The id a read returned for this entry, to keep it; omit it for a new entry. */
		id?: string;
	}>;
	captureResponse?: Array<{
		/** A dot path from the top of what the tool returns, because the step already reads inside it: "order.status" reads "shipped" from { "order": { "status": "shipped" } }. Add no wrapper it does not have, such as data., body. or output. */
		path: string;
		variableOrEntityID: string | null;
		captureType?: VoiceflowToolNodeCaptureTypeInput;
		/** The id a read returned for this entry, to keep it; omit it for a new entry. */
		id?: string;
	}>;
};

export type VoiceflowStableWorkflowStepIntegrationContentPatchInput = {
	integrationToolID?: string;
	description?: string | null;
	inputs?: Array<{
		description?: string | null;
		defaultValue?: VoiceflowDefaultValueStringInput | null;
		integrationToolVariableName: string;
		captureType?: VoiceflowToolNodeCaptureTypeInput;
		/** Whether the agent must supply a value for this input. Omit it and the API infers: false when defaultValue holds a secret reference (the secret is injected and the model is never asked for it), true otherwise. Sending true together with a secret defaultValue is rejected. */
		required?: boolean;
		/** The id a read returned for this entry, to keep it; omit it for a new entry. */
		id?: string;
	}>;
	captureResponse?: Array<{
		/** A dot path from the top of what the tool returns, because the step already reads inside it: "order.status" reads "shipped" from { "order": { "status": "shipped" } }. Add no wrapper it does not have, such as data., body. or output. */
		path: string;
		variableOrEntityID: string | null;
		captureType?: VoiceflowToolNodeCaptureTypeInput;
		/** The id a read returned for this entry, to keep it; omit it for a new entry. */
		id?: string;
	}>;
};

export type VoiceflowStableWorkflowStepListenContentInputInput = {
	variableID: string | null;
	noReply?: VoiceflowStableWorkflowNoReplyInput | null;
	listenForOtherTriggers?: boolean;
};

export type VoiceflowStableWorkflowStepListenContentPatchInput = {
	variableID?: string | null;
	noReply?: VoiceflowStableWorkflowNoReplyInput | null;
	listenForOtherTriggers?: boolean;
};

export type VoiceflowStableWorkflowStepMcpContentInputInput = {
	mcpToolID: string;
	description?: string | null;
	inputs?: Array<{
		description?: string | null;
		defaultValue?: VoiceflowDefaultValueStringInput | null;
		mcpIntegrationVariableName: string;
		captureType?: VoiceflowToolNodeCaptureTypeInput;
		/** Whether the agent must supply a value for this input. Omit it and the API infers: false when defaultValue holds a secret reference (the secret is injected and the model is never asked for it), true otherwise. Sending true together with a secret defaultValue is rejected. */
		required?: boolean;
		/** The id a read returned for this entry, to keep it; omit it for a new entry. */
		id?: string;
	}>;
	captureResponse?: Array<{
		path: string;
		variableOrEntityID: string | null;
		captureType?: VoiceflowToolNodeCaptureTypeInput;
		/** The id a read returned for this entry, to keep it; omit it for a new entry. */
		id?: string;
	}>;
};

export type VoiceflowStableWorkflowStepMcpContentPatchInput = {
	mcpToolID?: string;
	description?: string | null;
	inputs?: Array<{
		description?: string | null;
		defaultValue?: VoiceflowDefaultValueStringInput | null;
		mcpIntegrationVariableName: string;
		captureType?: VoiceflowToolNodeCaptureTypeInput;
		/** Whether the agent must supply a value for this input. Omit it and the API infers: false when defaultValue holds a secret reference (the secret is injected and the model is never asked for it), true otherwise. Sending true together with a secret defaultValue is rejected. */
		required?: boolean;
		/** The id a read returned for this entry, to keep it; omit it for a new entry. */
		id?: string;
	}>;
	captureResponse?: Array<{
		path: string;
		variableOrEntityID: string | null;
		captureType?: VoiceflowToolNodeCaptureTypeInput;
		/** The id a read returned for this entry, to keep it; omit it for a new entry. */
		id?: string;
	}>;
};

export type VoiceflowStableWorkflowStepMessageContentInputInput =
	| {
			responseType: 'message';
			/** A message ID from voiceflow_message.create_many. Give every step its own message. */
			messageID: string | null;
			/** Default false. Leave it false when a Listen or Buttons step comes next, because that step waits for the reply and saves it. True pauses until the user says anything and does not save the reply, so before a Listen the user must answer twice. */
			waitForUserResponse?: boolean;
	  }
	| {
			responseType: 'prompt';
			/** A prompt ID from voiceflow_prompt.create. Give every step its own prompt. */
			promptID: string | null;
			/** Default false. Leave it false when a Listen or Buttons step comes next, because that step waits for the reply and saves it. True pauses until the user says anything and does not save the reply, so before a Listen the user must answer twice. */
			waitForUserResponse?: boolean;
	  };

export type VoiceflowStableWorkflowStepMessageContentPatchInput = {
	responseType?: 'message' | 'prompt';
	messageID?: string | null;
	promptID?: string | null;
	/** Default false. Leave it false when a Listen or Buttons step comes next, because that step waits for the reply and saves it. True pauses until the user says anything and does not save the reply, so before a Listen the user must answer twice. */
	waitForUserResponse?: boolean;
};

export type VoiceflowStableWorkflowStepOperatorContentInputInput = {
	agentID: string;
	listenForOtherTriggers?: boolean;
};

export type VoiceflowStableWorkflowStepOperatorContentPatchInput = {
	agentID?: string;
	listenForOtherTriggers?: boolean;
};

export type VoiceflowStableWorkflowStepPlaybookContentInputInput = {
	agentID: string;
	exitEveryConversationalTurn?: boolean;
	listenForOtherTriggers?: boolean;
	/** True: the Playbook also gets the global prompt's persona and guidelines, before its own instructions. False: only its own instructions, the canvas default. */
	includeGlobalPrompt?: boolean;
};

export type VoiceflowStableWorkflowStepPlaybookContentPatchInput = {
	agentID?: string;
	exitEveryConversationalTurn?: boolean;
	listenForOtherTriggers?: boolean;
	/** True: the Playbook also gets the global prompt's persona and guidelines, before its own instructions. False: only its own instructions, the canvas default. */
	includeGlobalPrompt?: boolean;
};

export type VoiceflowStableWorkflowStepSetContentInputInput = {
	assignments: Array<
		| {
				/** The id a read returned for this entry, to keep it; omit it for a new entry. */
				id?: string;
				type: 'value';
				variableID: string | null;
				label?: string | null;
				/** Stored as text with each {variable} filled in, and never calculated: "{attempts} + 1" stores "0 + 1". A value that is only a number is stored as a number. For math, use a Code step. */
				value: VoiceflowVariableReferenceStringInput | null;
		  }
		| {
				/** The id a read returned for this entry, to keep it; omit it for a new entry. */
				id?: string;
				type: 'prompt';
				variableID: string | null;
				label?: string | null;
				promptID: string | null;
		  }
	>;
	parallelExecution?: boolean;
	transcriptProperties?: Array<{
		/** The id a read returned for this entry, to keep it; omit it for a new entry. */
		id?: string;
		operationType: VoiceflowSetV3NodePropertyItemOperationTypeInput;
		propertyID: string | null;
		label?: string | null;
		value: VoiceflowVariableReferenceStringInput | null;
	}>;
};

export type VoiceflowStableWorkflowStepSetContentPatchInput = {
	/** Replaces every assignment. */
	assignments?: Array<
		| {
				/** The id a read returned for this entry, to keep it; omit it for a new entry. */
				id?: string;
				type: 'value';
				variableID: string | null;
				label?: string | null;
				/** Stored as text with each {variable} filled in, and never calculated: "{attempts} + 1" stores "0 + 1". A value that is only a number is stored as a number. For math, use a Code step. */
				value: VoiceflowVariableReferenceStringInput | null;
		  }
		| {
				/** The id a read returned for this entry, to keep it; omit it for a new entry. */
				id?: string;
				type: 'prompt';
				variableID: string | null;
				label?: string | null;
				promptID: string | null;
		  }
	>;
	parallelExecution?: boolean;
	/** Replaces every transcript property. */
	transcriptProperties?: Array<{
		/** The id a read returned for this entry, to keep it; omit it for a new entry. */
		id?: string;
		operationType: VoiceflowSetV3NodePropertyItemOperationTypeInput;
		propertyID: string | null;
		label?: string | null;
		value: VoiceflowVariableReferenceStringInput | null;
	}>;
};

export type VoiceflowStableWorkflowStepWorkflowContentInputInput = {
	/** A workflow ID from voiceflow_workflow.list, not a diagram ID. */
	targetWorkflowID: string | null;
	variableMap?: {
		inputs: Array<Array<string | null>>;
		outputs: Array<Array<string | null>>;
	} | null;
};

export type VoiceflowStableWorkflowStepWorkflowContentPatchInput = {
	targetWorkflowID?: string | null;
	variableMap?: {
		inputs: Array<Array<string | null>>;
		outputs: Array<Array<string | null>>;
	} | null;
};

export type VoiceflowSunshineIntegrationCredentialsValueInput = {
	/** Zendesk subdomain, base of the Sunshine Conversations API. */
	subdomain: string;
	/** Sunshine Conversations app ID. */
	appId: string;
	/** Sunshine API key ID, the Basic auth username. */
	keyId: string;
	/** Sunshine API key secret, the Basic auth password. */
	keySecret: string;
	/** Sunshine webhook secret. */
	webhookSecret: string;
};

/** Send the user response as a raw text payload. */
export type VoiceflowTextRequestInput = {
	type: 'text';
	payload: string;
	diagramID?: string;
	time?: number;
	metadata?: {
		source?: string;
	};
};

export type VoiceflowToolExtendedInputVariableInput = {
	schema?: VoiceflowJsonValue;
	metadata?: Record<string, VoiceflowJsonValue>;
	draft?: VoiceflowToolExtendedInputVariableSlotInput;
};

export type VoiceflowToolExtendedInputVariableSlotInput = {
	schema?: VoiceflowJsonValue;
	metadata?: Record<string, VoiceflowJsonValue>;
};

/** Plain text. {input_name} inserts one of THIS API tool's declared input variables — not a project variable and not a secret. {input_name.path} reads a field of that input; the declared input is the base name, so {order.id} declares an input named order. Escape a literal { or \ with a backslash. A… */
export type VoiceflowToolInputReferenceStringInput = string;

export type VoiceflowToolNodeCaptureTypeInput = 'variable' | 'property';

export type VoiceflowToolNodeDataAPICaptureResponseInput = {
	path: string;
	variableOrEntityID: string | null;
	captureType?: VoiceflowToolNodeCaptureTypeInput;
};

export type VoiceflowToolNodeDataFunctionCaptureResponseInput = {
	variableOrEntityID: string | null;
	functionOutputVariableID: string;
	captureType?: VoiceflowToolNodeCaptureTypeInput;
};

export type VoiceflowToolNodeDataIntegrationCaptureResponseInput = {
	path: string;
	variableOrEntityID: string | null;
	captureType?: VoiceflowToolNodeCaptureTypeInput;
};

export type VoiceflowToolNodeDataMcpIntegrationCaptureResponseInput = {
	path: string;
	variableOrEntityID: string | null;
	captureType?: VoiceflowToolNodeCaptureTypeInput;
};

export type VoiceflowToolNodeDataToolSoundInput = {
	ref: string | null;
	volume?: number;
};

export type VoiceflowToolSimulationTurnTestPayloadInput = {
	tool: VoiceflowToolSimulationTurnTestPayloadToolInput | null;
	shouldCall: boolean;
};

export type VoiceflowToolSimulationTurnTestPayloadToolInput =
	| VoiceflowNativeToolSimulationTurnTestPayloadInput
	| VoiceflowApiCallToolSimulationTurnTestPayloadInput
	| VoiceflowFunctionToolSimulationTurnTestPayloadInput
	| VoiceflowIntegrationToolSimulationTurnTestPayloadInput
	| VoiceflowMcpIntegrationToolSimulationTurnTestPayloadInput;

export type VoiceflowTraceTypeInput =
	| 'log'
	| 'end'
	| 'text'
	| 'path'
	| 'flow'
	| 'goto'
	| 'speak'
	| 'block'
	| 'debug'
	| 'choice'
	| 'stream'
	| 'visual'
	| 'cardV2'
	| 'carousel'
	| 'no-reply'
	| 'reasoning'
	| 'completion'
	| 'audio'
	| 'call-forward'
	| 'live-agent-handoff'
	| 'entity-filling'
	| 'channel-action'
	| 'knowledgeBase'
	| 'realtime-agent'
	| 'dtmf'
	| 'tool-call'
	| 'simulation-test-result';

export type VoiceflowTranscriptFilterInput =
	| {
			id: string;
			op: 'gt' | 'gte' | 'lt' | 'lte';
			value: number;
	  }
	| {
			id: string;
			op: 'eq' | 'neq';
			value: (string | number) | boolean;
	  }
	| {
			id: string;
			op: 'between';
			value: Array<number>;
	  }
	| {
			id: string;
			op: 'in' | 'nin';
			value: Array<string | number>;
	  }
	| {
			id: string;
			op: 'contains';
			value: string;
	  }
	| {
			id: string;
			op: 'exists' | 'not_exists';
	  }
	| {
			id: string;
			op: 'json_contains';
			value: Array<Record<string, VoiceflowJsonValue>>;
	  };

export type VoiceflowTranscriptFilterArrayInput =
	Array<VoiceflowTranscriptFilterInput>;

export type VoiceflowTwilioIntegrationAPIKeyValueInput = {
	/** Sid associated with the API key. */
	apiKeySid: string;
	/** Twilio API key secret value. */
	apiKeySecret: string;
	/** Sid associated with the Twilio account. */
	accountSid: string;
	/** Twilio region the API key belongs to, detected on connect; missing means US1. */
	region?: VoiceflowTwilioRegionInput;
};

export type VoiceflowTwilioRegionInput = 'us1' | 'ie1' | 'au1';

export type VoiceflowUjetIntegrationCredentialsValueInput = {
	/** UJET domain. */
	domain: string;
	/** UJET subdomain. */
	subdomain: string;
	/** UJET API key. */
	apiKey: string;
	/** UJET secret key. */
	secretKey: string;
};

/** Plain text; markdown is not interpreted. {variable_name} inserts a variable or entity, {variable_name.path} a field of a variable. Escape a literal { or \ with a backslash. A name matching neither is stored as literal text and reported in unresolvedReferences; secrets are not available here. */
export type VoiceflowVariableReferenceStringInput = string;

export type VoiceflowVerboseValueInput = {
	rawText: string;
	canonicalText: string;
	startIndex: number;
};

export type VoiceflowVersionSettingsVoiceCallerIdentityInput =
	| 'phone-number'
	| 'call';

export type VoiceflowVersionVariantInput = 'draft' | 'published';

export type VoiceflowVoiceKeypadSettingsInput = {
	enabled: boolean;
	delimiter: Array<VoiceflowDTMFDelimiterInput>;
	timeoutInSeconds: number;
};

export type VoiceflowVoiceLocaleOverrideInput = {
	locale: string;
	tts: VoiceflowVoiceSettingsInput;
};

export type VoiceflowVoiceMaxDurationSettingsInput = {
	enabled: boolean;
	seconds: number | null;
	message: string | null;
};

export type VoiceflowVoiceSettingsInput =
	| VoiceflowAmazonVoiceSettingsInput
	| VoiceflowGoogleVoiceSettingsInput
	| VoiceflowCartesiaVoiceSettingsInput
	| VoiceflowRimelabsVoiceSettingsInput
	| VoiceflowSonioxVoiceSettingsInput
	| VoiceflowMicrosoftVoiceSettingsInput
	| VoiceflowElevenLabsVoiceSettingsInput;

export type VoiceflowWidgetSettingsChatDisclaimerInput = {
	enabled: boolean;
	title: string;
	description: string;
	primaryButtonText: string;
	secondaryButtonText: string;
	secondaryButtonURL: string;
};

export type VoiceflowWidgetSettingsChatPersistenceInput =
	| 'memory'
	| 'localStorage'
	| 'sessionStorage';

export type VoiceflowWidgetSettingsChatRenderModeInput =
	| 'embed'
	| 'widget'
	| 'popover';

export type VoiceflowWidgetSettingsChatSettingsAIDisclaimerInput = {
	text: string;
	enabled: boolean;
};

export type VoiceflowWidgetSettingsChatSettingsAgentImageInput = {
	enabled: boolean;
	url?: string | null;
};

export type VoiceflowWidgetSettingsChatSettingsBannerInput = {
	title: string;
	description: string;
	enabled: boolean;
	imageURL?: string | null;
};

export type VoiceflowWidgetSettingsChatSettingsCSATInput = {
	enabled: boolean;
	promptText?: string;
	includeFreetextFeedback: boolean;
};

export type VoiceflowWidgetSettingsChatSettingsFileUploadInput = {
	enabled: boolean;
	maxFilesPerConversation?: number | null;
	model?: string;
};

export type VoiceflowWidgetSettingsChatSettingsHeaderImageInput = {
	enabled: boolean;
	url?: string | null;
};

export type VoiceflowWidgetSettingsChatSettingsResponseLoaderInput =
	| VoiceflowWidgetSettingsChatSettingsResponseLoaderDotsInput
	| VoiceflowWidgetSettingsChatSettingsResponseLoaderSpinnerWithTextInput;

export type VoiceflowWidgetSettingsChatSettingsResponseLoaderDotsInput = {
	type: 'dots';
};

export type VoiceflowWidgetSettingsChatSettingsResponseLoaderSpinnerWithTextInput =
	{
		type: 'spinner-with-text';
		text: string;
	};

export type VoiceflowWidgetSettingsColorPaletteInput = {
	'50': string;
	'100': string;
	'200': string;
	'300': string;
	'400': string;
	'500': string;
	'600': string;
	'700': string;
	'800': string;
	'900': string;
};

export type VoiceflowWidgetSettingsCommonSettingsFeatureFlagsInput = Record<
	string,
	boolean
>;

export type VoiceflowWidgetSettingsCommonSettingsFooterLinkInput = {
	enabled: boolean;
	text?: string;
	url?: string;
};

export type VoiceflowWidgetSettingsCommonSettingsLauncherInput = {
	type: VoiceflowWidgetSettingsLauncherTypeInput;
	text?: string;
	imageURL?: string | null;
};

export type VoiceflowWidgetSettingsLauncherTypeInput =
	| 'icon'
	| 'label'
	| 'both';

export type VoiceflowWidgetSettingsSecuritySettingsInput = {
	approvedDomains: VoiceflowWidgetSettingsSecuritySettingsApprovedDomainsInput;
	disableTranscript: boolean;
	isTranscriptDownloadEnabled?: boolean;
};

export type VoiceflowWidgetSettingsSecuritySettingsApprovedDomainsInput = {
	enabled: boolean;
	domains: string;
};

export type VoiceflowWidgetSettingsVoiceRenderModeInput =
	| 'full'
	| 'compact'
	| 'expand';

export type VoiceflowWidgetSettingsVoiceSettingsContentInput = {
	imageURL?: string | null;
	talkingText: string;
	endButtonText: string;
	listeningText: string;
	startButtonText: string;
	callToActionText: string;
};

export type VoiceflowWidgetSettingsWidgetPositionInput = 'right' | 'left';

export type VoiceflowWidgetSettingsWidgetTypeInput = 'chat' | 'voice';

export type VoiceflowAIMessageSimple = {
	cachePoint?: {
		type?: string | null;
	} | null;
	role?: VoiceflowAIMessageSimpleRole | null;
	content?: (string | Array<VoiceflowContentPart>) | null;
	attachments?: Array<VoiceflowFileAttachmentMetadata> | null;
};

export type VoiceflowAIMessageSimpleRole = string;

export type VoiceflowAIModel = string;

export type VoiceflowAIParams = {
	stop?: Array<string> | null;
	model?: VoiceflowAIModel | null;
	system?: string | null;
	maxTokens?: number | null;
	temperature?: number | null;
	responseFormat?: string | null;
	reasoningEffort?: VoiceflowAIReasoningEffort | null;
	/** The service tier to request from models that support it. `priority` is faster processing: faster responses at a higher credit cost. When unset, the deprecated project-level `priorityProcessing` setting applies. */
	serviceTier?: VoiceflowAIParamsServiceTier | null;
	realtime?: {
		voice?: string | null;
		eagerness?: string | null;
	} | null;
	webSearch?: {
		allowedDomains?: Array<string> | null;
	} | null;
};

export type VoiceflowAIParamsServiceTier = string;

export type VoiceflowAIPromptWrapper = {
	content?: string | null;
};

export type VoiceflowAIProvider = string;

export type VoiceflowAIReasoningEffort = string;

export type VoiceflowAPINodeActionType = string;

export type VoiceflowAPINodeBodyType = string;

export type VoiceflowAPINodeMethodType = string;

export type VoiceflowAPIToolContentType = string;

export type VoiceflowAPIToolHTTPMethodType = string;

export type VoiceflowAPIToolInputVariable = {
	id?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	updatedByID?: number | null;
	assistantID?: string | null;
	environmentID?: string | null;
	name?: string | null;
	apiToolID?: string | null;
	description?: string | null;
};

export type VoiceflowAPIToolSettings = {
	timeoutMs?: number | null;
};

export type VoiceflowAgentFlowTool = {
	id?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	updatedByID?: number | null;
	assistantID?: string | null;
	environmentID?: string | null;
	flowID?: string | null;
	agentID?: string | null;
	description?: string | null;
};

export type VoiceflowAgentFlowToolVariable = {
	id?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	updatedByID?: number | null;
	assistantID?: string | null;
	environmentID?: string | null;
	kind?: VoiceflowAgentToolVariableKind | null;
	entityID?: string | null;
	variableID?: string | null;
	description?: string | null;
	agentFlowToolID?: string | null;
};

export type VoiceflowAgentKnowledgeBaseToolQueryMode = string;

export type VoiceflowAgentPathToolVariable = {
	id?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	updatedByID?: number | null;
	assistantID?: string | null;
	environmentID?: string | null;
	kind?: VoiceflowAgentToolVariableKind | null;
	entityID?: string | null;
	variableID?: string | null;
	description?: string | null;
	agentPathToolID?: string | null;
};

export type VoiceflowAgentSettings = {
	model?: VoiceflowAIModel | null;
	realtime?: {
		voice?: string | null;
		eagerness?: string | null;
	} | null;
	maxTokens?: number | null;
	temperature?: number | null;
	reasoningEffort?: VoiceflowAIReasoningEffort | null;
	/** The service tier to request from models that support it. `priority` is faster processing: faster responses at a higher credit cost. When unset, the deprecated project-level `priorityProcessing` setting applies. */
	serviceTier?: VoiceflowAIParamsServiceTier | null;
};

export type VoiceflowAgentSimulationTurn = {
	id?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	updatedByID?: number | null;
	environmentID?: string | null;
	type?: string | null;
	payload?: VoiceflowAgentSimulationTurnPayload | null;
	testOrder?: Array<string> | null;
	simulationID?: string | null;
};

export type VoiceflowAgentSimulationTurnPayload = {
	testOrderMatters?: boolean | null;
};

export type VoiceflowAgentSkipTurnTool = {
	enabled?: boolean | null;
	description?: string | null;
};

export type VoiceflowAgentToolCaptureInputVariable = {
	variableOrEntityID?: string | null;
	captureType?: VoiceflowToolNodeCaptureType | null;
};

export type VoiceflowAgentToolVariableKind = string;

export type VoiceflowAmazonVoiceSettings = {
	provider?: string | null;
	voice?: string | null;
};

export type VoiceflowAnyCompiledCondition =
	| VoiceflowCompiledScriptCondition
	| VoiceflowCompiledPromptCondition
	| VoiceflowCompiledValueVariableCondition;

export type VoiceflowAnyJumpProgramCommand =
	| VoiceflowEventJumpProgramCommand
	| VoiceflowOnJumpProgramCommand;

export type VoiceflowAnyProgramCommand =
	| VoiceflowAnyJumpProgramCommand
	| VoiceflowAnyPushProgramCommand;

export type VoiceflowAnyProgramEvent =
	| VoiceflowIntentProgramEvent
	| VoiceflowEventProgramEvent
	| VoiceflowGeneralProgramEvent;

export type VoiceflowAnyPushProgramCommand =
	| VoiceflowEventPushProgramCommand
	| VoiceflowOnPushProgramCommand;

export type VoiceflowAnyTrace =
	| VoiceflowAudioTrace
	| VoiceflowSpeakTrace
	| VoiceflowStreamTrace
	| VoiceflowBlockTrace
	| VoiceflowCardTrace
	| VoiceflowCarouselTrace
	| VoiceflowChannelActionTrace
	| VoiceflowChoiceTrace
	| VoiceflowCompletionTrace
	| VoiceflowDebugTrace
	| VoiceflowDTMFTrace
	| VoiceflowEntityFillingTrace
	| VoiceflowExitTrace
	| VoiceflowFlowTrace
	| VoiceflowGoToTrace
	| VoiceflowLogTrace
	| VoiceflowNoReplyTrace
	| VoiceflowPathTrace
	| VoiceflowTextTrace
	| VoiceflowReasoningTrace
	| VoiceflowVisualTrace
	| VoiceflowKnowledgeBaseTrace
	| VoiceflowCallForwardTrace
	| VoiceflowRealtimeAgentTrace
	| VoiceflowLiveAgentHandoffTrace
	| VoiceflowToolCallTrace;

export type VoiceflowApiCallToolSimulationTurnTestPayload = {
	type?: string | null;
	toolID?: string | null;
};

export type VoiceflowApiNodeDataKeyValue = {
	key?: string | null;
	val?: string | null;
};

export type VoiceflowAssemblyAISTTLanguage = string;

export type VoiceflowAssemblyAISTTMode = string;

export type VoiceflowAssemblyAISTTModel = string;

export type VoiceflowAssemblyAISTTSettings = {
	provider?: string | null;
	model?: VoiceflowAssemblyAISTTModel | null;
	mode?: VoiceflowAssemblyAISTTMode | null;
	language?: VoiceflowAssemblyAISTTLanguage | null;
	keyterms?: string | null;
	confidenceThreshold?: number | null;
	maxTurnSilence?: number | null;
	minTurnSilence?: number | null;
};

export type VoiceflowAssistant = {
	id?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	updatedByID?: number | null;
	assistantID?: string | null;
	environmentID?: string | null;
	name?: string | null;
	version?: number | null;
	folderID?: number | null;
	isDeleted?: boolean | null;
	description?: string | null;
	workspaceID?: string | null;
	/** @deprecated use project.environments instead with environments projects */
	activeEnvironmentID?: string | null;
};

export type VoiceflowAudioEncoding = string;

/** An audio response event. The payload's `state` field selects the shape: `start` announces a `messageID`, `content` carries base64-encoded audio in `content` with its `encoding`, and `end` carries the state alone. */
export type VoiceflowAudioTrace = {
	type?: string | null;
	paths?: Array<VoiceflowTracePath> | null;
	defaultPath?: number | null;
	time?: number | null;
	turnID?: string | null;
	handleID?: string | null;
	payload?:
		| (
				| {
						state?: string | null;
						messageID?: string | null;
						delay?: number | null;
				  }
				| {
						state?: string | null;
						content?: string | null;
						encoding?: VoiceflowAudioEncoding | null;
						duration?: number | null;
				  }
				| {
						state?: string | null;
				  }
		  )
		| null;
};

export type VoiceflowAutomaticReprompt = {
	params?: VoiceflowAutomaticRepromptParams | null;
};

export type VoiceflowAutomaticRepromptParams = {
	model?: VoiceflowAIModel | null;
	system?: string | null;
	maxTokens?: number | null;
	temperature?: number | null;
	reasoningEffort?: VoiceflowAIReasoningEffort | null;
};

export type VoiceflowBackgroundAudioSettings = {
	volume?: number | null;
};

export type VoiceflowBaseAction = {
	type?: string | null;
	payload?: VoiceflowJsonValue | null;
};

export type VoiceflowBaseRequest = {
	type?: string | null;
	payload?: VoiceflowJsonValue | null;
	diagramID?: string | null;
	time?: number | null;
	metadata?: Record<string, VoiceflowJsonValue> | null;
};

/** Marks the conversation entering a block, identified by its block ID. */
export type VoiceflowBlockTrace = {
	type?: string | null;
	paths?: Array<VoiceflowTracePath> | null;
	defaultPath?: number | null;
	time?: number | null;
	turnID?: string | null;
	handleID?: string | null;
	payload?: {
		blockID?: string | null;
	} | null;
};

export type VoiceflowButton = {
	name?: string | null;
	request?: VoiceflowBaseRequest | null;
};

export type VoiceflowCallForwardAddressType = string;

export type VoiceflowCallForwardPhone = {
	addressType?: string | null;
	address?: string | null;
	extension?: string | null;
	callerIDPassthrough?: boolean | null;
};

export type VoiceflowCallForwardSIP = {
	addressType?: string | null;
	address?: string | null;
};

/** Signals that the call is being forwarded. The payload always carries the destination in `address` and its kind in `addressType`; a `phone` forward may also carry an `extension` and a `callerIDPassthrough` flag. See the call forward step for configuration. */
export type VoiceflowCallForwardTrace = {
	type?: string | null;
	paths?: Array<VoiceflowTracePath> | null;
	defaultPath?: number | null;
	time?: number | null;
	turnID?: string | null;
	handleID?: string | null;
	payload?: (VoiceflowCallForwardPhone | VoiceflowCallForwardSIP) | null;
};

export type VoiceflowCanvasVisibility = string;

export type VoiceflowCardTrace = {
	type?: string | null;
	paths?: Array<VoiceflowTracePath> | null;
	defaultPath?: number | null;
	time?: number | null;
	turnID?: string | null;
	handleID?: string | null;
	payload?: VoiceflowCardTraceCard | null;
};

export type VoiceflowCardTraceCard = {
	ref?: VoiceflowDebugTraceRef | null;
	title?: string | null;
	buttons?: Array<VoiceflowButton> | null;
	imageUrl?: string | null;
	messageID?: string | null;
	description?: {
		text?: string | null;
		slate?: Array<VoiceflowJsonValue> | null;
	} | null;
};

export type VoiceflowCarouselLayout = string;

export type VoiceflowCarouselTrace = {
	type?: string | null;
	paths?: Array<VoiceflowTracePath> | null;
	defaultPath?: number | null;
	time?: number | null;
	turnID?: string | null;
	handleID?: string | null;
	payload?: {
		ref?: VoiceflowDebugTraceRef | null;
		cards?: Array<VoiceflowTraceCarouselCard> | null;
		layout?: VoiceflowCarouselLayout | null;
		messageID?: string | null;
	} | null;
};

export type VoiceflowCartesiaSTTLanguage = string;

export type VoiceflowCartesiaSTTModel = string;

export type VoiceflowCartesiaSTTSettings = {
	provider?: string | null;
	model?: VoiceflowCartesiaSTTModel | null;
	language?: VoiceflowCartesiaSTTLanguage | null;
};

export type VoiceflowCartesiaVoiceSettings = {
	provider?: string | null;
	model?: string | null;
	voice?: string | null;
	settings?: {
		speed?: number | null;
	} | null;
};

/** A channel-specific action, named by the channel integration, with an action-defined payload. */
export type VoiceflowChannelActionTrace = {
	type?: string | null;
	paths?: Array<VoiceflowTracePath> | null;
	defaultPath?: number | null;
	time?: number | null;
	turnID?: string | null;
	handleID?: string | null;
	payload?: {
		name?: string | null;
		payload?: Record<string, VoiceflowJsonValue> | null;
	} | null;
};

export type VoiceflowChoiceTrace = {
	type?: string | null;
	paths?: Array<VoiceflowTracePath> | null;
	defaultPath?: number | null;
	time?: number | null;
	turnID?: string | null;
	handleID?: string | null;
	payload?: {
		ref?: VoiceflowDebugTraceRef | null;
		buttons?: Array<VoiceflowButton> | null;
		messageID?: string | null;
	} | null;
};

export type VoiceflowCompiledAPITool = {
	name?: string | null;
	description?: string | null;
	apiCall?: {
		url?: string | null;
		body?: Array<VoiceflowApiNodeDataKeyValue> | null;
		method?: VoiceflowAPINodeMethodType | null;
		params?: Array<VoiceflowApiNodeDataKeyValue> | null;
		headers?: Array<VoiceflowApiNodeDataKeyValue> | null;
		content?: string | null;
		bodyInputType?: VoiceflowAPINodeBodyType | null;
		selected_action?: VoiceflowAPINodeActionType | null;
	} | null;
	toolName?: string | null;
	timeoutMs?: number | null;
	inputVariables?: Record<string, VoiceflowCompiledAPIToolInputVariable> | null;
	hasToolNameWarning?: boolean | null;
};

export type VoiceflowCompiledAPIToolInputVariable = {
	description?: string | null;
};

export type VoiceflowCompiledAgentFlowTool = {
	id?: string | null;
	flowID?: string | null;
	description?: string | null;
	variables?: Array<VoiceflowCompiledAgentFlowToolVariable> | null;
};

export type VoiceflowCompiledAgentFlowToolVariable = {
	name?: string | null;
	required?: boolean | null;
	description?: string | null;
};

export type VoiceflowCompiledAgentKnowledgeBaseMetadataKeyFilter = {
	description?: string | null;
	defaultValue?: string | null;
	key?: string | null;
};

export type VoiceflowCompiledAgentPathToolVariable = {
	name?: string | null;
	required?: boolean | null;
	description?: string | null;
};

export type VoiceflowCompiledAgentSkipTurnTool = {
	enabled?: boolean | null;
	description?: string | null;
};

export type VoiceflowCompiledConditionAssertion = {
	lhs?: string | null;
	rhs?: string | null;
	operation?: VoiceflowConditionOperation | null;
};

export type VoiceflowCompiledCrewNodeDataAgent = {
	agentID?: string | null;
	description?: string | null;
	requiredVariables?: Array<VoiceflowCompiledCrewNodeDataRequiredVariable> | null;
	condition?: VoiceflowCompiledValueVariableCondition | null;
};

export type VoiceflowCompiledCrewNodeDataFlow = {
	flowID?: string | null;
	description?: string | null;
	requiredVariables?: Array<VoiceflowCompiledCrewNodeDataRequiredVariable> | null;
	condition?: VoiceflowCompiledValueVariableCondition | null;
};

export type VoiceflowCompiledCrewNodeDataRequiredVariable = {
	name?: string | null;
	description?: string | null;
};

export type VoiceflowCompiledEntity = {
	variants?: Array<VoiceflowCompiledEntityVariant> | null;
	classifier?: string | null;
	description?: string | null;
};

export type VoiceflowCompiledEntityVariant = {
	value?: string | null;
	synonyms?: Array<string> | null;
};

export type VoiceflowCompiledFlow = {
	name?: string | null;
	diagramID?: string | null;
	description?: string | null;
	toolName?: string | null;
	hasToolNameWarning?: boolean | null;
};

export type VoiceflowCompiledFunctionDefinition = {
	name?: string | null;
	toolName?: string | null;
	hasToolNameWarning?: boolean | null;
	/** Amazon S3 bucket key of the .js file containing this Function's code */
	codeId?: string | null;
	description?: string | null;
	/** Mapping of input variable name to its variable declaration. */
	inputVars?: Record<
		string,
		VoiceflowCompiledFunctionVariableDeclaration
	> | null;
	/** Mapping of output variable name to its variable declaration. */
	outputVars?: Record<
		string,
		VoiceflowCompiledFunctionVariableDeclaration
	> | null;
	/** List of valid return codes for a function */
	pathCodes?: Array<string> | null;
	timeoutMs?: number | null;
};

export type VoiceflowCompiledFunctionVariableDeclaration = {
	/** The type of the Function variable. Used to render suitable UI and perform data validation. */
	type?: string | null;
	description?: string | null;
};

export type VoiceflowCompiledIntegrationTool = {
	name?: string | null;
	toolName?: VoiceflowIntegrationToolName | null;
	description?: string | null;
	toolProvider?: VoiceflowIntegrationToolProvider | null;
};

export type VoiceflowCompiledMcpIntegrationTool = {
	description?: string | null;
	toolName?: string | null;
	inputSchema?: VoiceflowJsonSchema | null;
	mcpServerID?: string | null;
};

export type VoiceflowCompiledMcpServer = {
	specification?: VoiceflowMcpServerSpecification | null;
	id?: string | null;
	name?: string | null;
	url?: string | null;
	headers?: Record<string, string> | null;
	authType?: VoiceflowMcpServerAuthType | null;
};

export type VoiceflowCompiledMcpServerTool = {
	id?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	updatedByID?: number | null;
	assistantID?: string | null;
	environmentID?: string | null;
	folderID?: string | null;
	createdByID?: number | null;
	toolName?: string | null;
	description?: string | null;
	inputSchema?: VoiceflowJsonSchema | null;
	mcpServerID?: string | null;
};

export type VoiceflowCompiledMessage = {
	variants?: Record<string, Array<VoiceflowCompiledResponseMessage>> | null;
};

export type VoiceflowCompiledPrompt = {
	settings?: VoiceflowPromptSettings | null;
	system?: string | null;
	messages?: Array<VoiceflowAIMessageSimple> | null;
};

export type VoiceflowCompiledPromptCondition = {
	type?: string | null;
	data?: VoiceflowCompiledPromptConditionData | null;
};

export type VoiceflowCompiledPromptConditionData = {
	matchAll?: boolean | null;
	assertions?: Array<VoiceflowCompiledConditionAssertion> | null;
};

export type VoiceflowCompiledResponseMessage = {
	condition?: VoiceflowAnyCompiledCondition | null;
	data?: VoiceflowCompiledResponseMessageData | null;
};

export type VoiceflowCompiledResponseMessageData = {
	text?: Array<VoiceflowJsonValue> | null;
	delay?: number | null;
};

export type VoiceflowCompiledScriptCondition = {
	type?: string | null;
	data?: VoiceflowCompiledScriptConditionData | null;
};

export type VoiceflowCompiledScriptConditionData = {
	code?: string | null;
};

export type VoiceflowCompiledSystemVariable = {
	isSystem?: boolean | null;
	description?: string | null;
	defaultValue?: string | null;
	resetAfter?: string | null;
};

export type VoiceflowCompiledToolNodeDataVariable = {
	description?: string | null;
	/** If true, then LLM will never ask user to fulfill an input variable. If false, then LLM will decide for itself whether user needs to provide a value for the input variable. */
	shouldFulfill?: boolean | null;
	defaultValue?: string | null;
	draftDefaultValue?: string | null;
};

export type VoiceflowCompiledUserVariable = {
	isSystem?: boolean | null;
	description?: string | null;
	defaultValue?: string | null;
	resetAfter?: string | null;
	datatype?: VoiceflowVariableDatatype | null;
	isArray?: boolean | null;
};

export type VoiceflowCompiledValueVariableCondition = {
	type?: string | null;
	data?: VoiceflowCompiledValueVariableConditionData | null;
};

export type VoiceflowCompiledValueVariableConditionData = {
	matchAll?: boolean | null;
	assertions?: Array<VoiceflowCompiledConditionAssertion> | null;
};

export type VoiceflowCompiledVariable =
	| VoiceflowCompiledSystemVariable
	| VoiceflowCompiledUserVariable;

/** Marks a model completion event during the turn. Streaming clients receive the completion lifecycle described under completion event traces. */
export type VoiceflowCompletionTrace = {
	type?: string | null;
	paths?: Array<VoiceflowTracePath> | null;
	defaultPath?: number | null;
	time?: number | null;
	turnID?: string | null;
	handleID?: string | null;
	payload?:
		| (
				| {
						state?: string | null;
						ai?: boolean | null;
						sourceUrls?: Array<{
							url?: string | null;
							name?: string | null;
						}> | null;
						delay?: number | null;
						messageID?: string | null;
						ref?: VoiceflowDebugTraceRef | null;
				  }
				| {
						state?: string | null;
						content?: string | null;
						messageID?: string | null;
				  }
				| {
						state?: string | null;
						ref?: VoiceflowDebugTraceRef | null;
						sourceUrls?: Array<{
							url?: string | null;
							name?: string | null;
						}> | null;
						messageID?: string | null;
				  }
		  )
		| null;
};

export type VoiceflowConditionAssertionLhs = {
	variableID?: string | null;
	path?: string | null;
};

export type VoiceflowConditionOperation = string;

export type VoiceflowContentPart =
	| VoiceflowTextContentPart
	| VoiceflowImageContentPart
	| VoiceflowDocumentContentPart;

export type VoiceflowCrewNodeDataRequiredVariable = {
	id?: string | null;
	description?: string | null;
	variableOrEntityID?: string | null;
};

export type VoiceflowDTMFDelimiter = string;

/** Configures keypad (DTMF) input collection on a call: whether it is enabled, the timeout, the ending delimiter, and the digit cap. */
export type VoiceflowDTMFTrace = {
	type?: string | null;
	paths?: Array<VoiceflowTracePath> | null;
	defaultPath?: number | null;
	time?: number | null;
	turnID?: string | null;
	handleID?: string | null;
	payload?: VoiceflowDTMFTracePayload | null;
};

export type VoiceflowDTMFTracePayload = {
	/** Enables the new DTMF collection and configuration */
	enabled?: boolean | null;
	/** How long to wait before processing the DTMF input. Set to 0 to process only after a delimiter is provided. */
	timeoutInSeconds?: number | null;
	/** Which key to use to end DTMF input. Defaults to '#' */
	delimiter?: Array<VoiceflowDTMFDelimiter> | null;
	/** The maximum number of digits before we finish their input */
	maxDigits?: number | null;
};

/** Debug output for the turn, with a message and optional level, context, and metadata. Surfaced in agent logs rather than to end users. */
export type VoiceflowDebugTrace = {
	type?: string | null;
	paths?: Array<VoiceflowTracePath> | null;
	defaultPath?: number | null;
	time?: number | null;
	turnID?: string | null;
	handleID?: string | null;
	payload?: {
		ref?: VoiceflowDebugTraceRef | null;
		type?: string | null;
		level?: VoiceflowDebugTraceLevel | null;
		message?: string | null;
		context?: string | null;
		metadata?: Record<string, VoiceflowJsonValue> | null;
	} | null;
};

export type VoiceflowDebugTraceAPIToolRef = {
	type?: string | null;
	nodeID?: string | null;
	diagramID?: string | null;
	apiToolID?: string | null;
	apiToolName?: string | null;
	diagramName?: string | null;
};

export type VoiceflowDebugTraceAgentRef = {
	type?: string | null;
	nodeID?: string | null;
	agentID?: string | null;
	diagramID?: string | null;
	agentName?: string | null;
	diagramName?: string | null;
};

export type VoiceflowDebugTraceFunctionRef = {
	type?: string | null;
	nodeID?: string | null;
	diagramID?: string | null;
	functionID?: string | null;
	functionName?: string | null;
	diagramName?: string | null;
};

export type VoiceflowDebugTraceIntegrationToolRef = {
	type?: string | null;
	nodeID?: string | null;
	diagramID?: string | null;
	diagramName?: string | null;
	integrationToolName?: string | null;
};

export type VoiceflowDebugTraceLevel = string;

export type VoiceflowDebugTraceMcpIntegrationToolRef = {
	type?: string | null;
	nodeID?: string | null;
	diagramID?: string | null;
	mcpToolName?: string | null;
	diagramName?: string | null;
};

export type VoiceflowDebugTraceNodeRef = {
	type?: string | null;
	nodeID?: string | null;
	nodeType?: string | null;
	diagramID?: string | null;
	diagramName?: string | null;
};

export type VoiceflowDebugTracePromptRef = {
	type?: string | null;
	nodeID?: string | null;
	promptID?: string | null;
	diagramID?: string | null;
	diagramName?: string | null;
};

export type VoiceflowDebugTraceRef =
	| VoiceflowDebugTraceNodeRef
	| VoiceflowDebugTraceAgentRef
	| VoiceflowDebugTracePromptRef
	| VoiceflowDebugTraceAPIToolRef
	| VoiceflowDebugTraceFunctionRef
	| VoiceflowDebugTraceIntegrationToolRef
	| VoiceflowDebugTraceMcpIntegrationToolRef;

export type VoiceflowDeepgramASRSettings = {
	punctuationWaitMS?: number | null;
	partialWaitMS?: number | null;
	silenceWaitMS?: number | null;
	interruptionWaitWords?: number | null;
	audioCue?: number | null;
	backgroundAudio?: string | null;
	locale?: VoiceflowDeepgramSTTLanguage | null;
	keywords?: string | null;
};

export type VoiceflowDeepgramSTTLanguage = string;

export type VoiceflowDeepgramSTTModel = string;

export type VoiceflowDeepgramSTTSettings = {
	provider?: string | null;
	model?: VoiceflowDeepgramSTTModel | null;
	locale?: VoiceflowDeepgramSTTLanguage | null;
	keywords?: string | null;
	partialWaitMS?: number | null;
	silenceWaitMS?: number | null;
	punctuationWaitMS?: number | null;
	interruptionWaitWords?: number | null;
	EOTTimeout?: number | null;
	EOTThreshold?: number | null;
	languageHints?: Array<VoiceflowDeepgramSTTLanguage> | null;
};

/** Plain text resolved at runtime and never shown to a model. {variable_name} inserts a variable or entity, {secret_name} a project secret, {variable_name.path} a field of a variable. Escape a literal { or \ with a backslash. When a name is both a variable and a secret, the secret wins. A name… */
export type VoiceflowDefaultValueString = string;

export type VoiceflowDiagramMenuItem = {
	type?: string | null;
	sourceID?: string | null;
};

export type VoiceflowDiagramNode = {
	type?: string | null;
	data?: Record<string, VoiceflowJsonValue> | null;
	nodeID?: string | null;
	coords?: Array<number> | null;
};

export type VoiceflowDiagramType = string;

export type VoiceflowDocumentContentPart = {
	type?: string | null;
	url?: string | null;
	data?: string | null;
	mimeType?: string | null;
};

export type VoiceflowDocumentMetadataEntry = {
	key?: string | null;
	values?: Array<VoiceflowDocumentMetadataValue> | null;
};

export type VoiceflowDocumentMetadataValue = {
	value?: string | null;
	id?: string | null;
};

export type VoiceflowElevenLabsSTTLanguage = string;

export type VoiceflowElevenLabsSTTModel = string;

export type VoiceflowElevenLabsSTTSettings = {
	provider?: string | null;
	model?: VoiceflowElevenLabsSTTModel | null;
	language?: VoiceflowElevenLabsSTTLanguage | null;
	commitStrategy?: string | null;
	vadSilenceThresholdSecs?: number | null;
	vadThreshold?: number | null;
	minSpeechDurationMS?: number | null;
	minSilenceDurationMS?: number | null;
};

export type VoiceflowElevenLabsVoiceSettings = {
	provider?: string | null;
	model?: string | null;
	voice?: string | null;
	useCustomVoice?: boolean | null;
	settings?: {
		speed?: number | null;
		style?: number | null;
		stability?: number | null;
		speaker_boost?: boolean | null;
		similarity_boost?: number | null;
	} | null;
	pronunciation_dictionaries?: Array<{
		pronunciation_dictionary_id?: string | null;
		version_id?: string | null;
	}> | null;
};

export type VoiceflowEntity = {
	id?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	updatedByID?: number | null;
	assistantID?: string | null;
	environmentID?: string | null;
	name?: string | null;
	folderID?: string | null;
	createdByID?: number | null;
	color?: string | null;
	isArray?: boolean | null;
	classifier?: string | null;
	description?: string | null;
};

/** Requests a value for a named entity, wrapping the intent request being filled. */
export type VoiceflowEntityFillingTrace = {
	type?: string | null;
	paths?: Array<VoiceflowTracePath> | null;
	defaultPath?: number | null;
	time?: number | null;
	turnID?: string | null;
	handleID?: string | null;
	payload?: {
		entityToFill?: string | null;
		intent?: VoiceflowIntentRequest | null;
	} | null;
};

export type VoiceflowEntityVariant = {
	id?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	updatedByID?: number | null;
	assistantID?: string | null;
	environmentID?: string | null;
	value?: string | null;
	language?: VoiceflowLanguage | null;
	synonyms?: Array<string> | null;
	entityID?: string | null;
};

export type VoiceflowEvent = {
	id?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	updatedByID?: number | null;
	assistantID?: string | null;
	environmentID?: string | null;
	folderID?: string | null;
	createdByID?: number | null;
	name?: string | null;
	flowID?: string | null;
	goesTo?: VoiceflowEventGoesToType | null;
	isSystem?: boolean | null;
	requestName?: string | null;
	description?: string | null;
};

export type VoiceflowEventGoesToType = string;

export type VoiceflowEventJumpProgramCommand = {
	type?: string | null;
	nextID?: string | null;
	platform?: string | null;
	diagramID?: string | null;
	event?: VoiceflowAnyProgramEvent | null;
};

export type VoiceflowEventProgramEvent = {
	type?: string | null;
	event?: string | null;
};

export type VoiceflowEventPushProgramCommand = {
	type?: string | null;
	platform?: string | null;
	diagramID?: string | null;
	event?: VoiceflowAnyProgramEvent | null;
};

export type VoiceflowExitTrace = {
	type?: string | null;
	paths?: Array<VoiceflowTracePath> | null;
	defaultPath?: number | null;
	time?: number | null;
	turnID?: string | null;
	handleID?: string | null;
	payload?: VoiceflowJsonValue | null;
};

/** Rich text rendered as a string, with {name} for a variable, entity or secret reference and `name` for a tool, playbook or workflow reference. A chat-text leaf (a tool message example, a card or attachment description, a static no-match or no-reply prompt) carries markdown marks and escapes a… */
export type VoiceflowExportTextString = string;

export type VoiceflowFallbackMapping = Record<
	string,
	Record<
		string,
		{
			provider?: VoiceflowAIProvider | null;
			model?: VoiceflowAIModel | null;
		}
	>
>;

export type VoiceflowFileAttachmentMetadata = {
	filename?: string | null;
	mimeType?: string | null;
	description?: string | null;
};

export type VoiceflowFlow = {
	id?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	updatedByID?: number | null;
	assistantID?: string | null;
	environmentID?: string | null;
	folderID?: string | null;
	createdByID?: number | null;
	name?: string | null;
	diagramID?: string | null;
	description?: string | null;
};

/** Marks the conversation entering a flow, identified by its diagram ID. */
export type VoiceflowFlowTrace = {
	type?: string | null;
	paths?: Array<VoiceflowTracePath> | null;
	defaultPath?: number | null;
	time?: number | null;
	turnID?: string | null;
	handleID?: string | null;
	payload?: {
		name?: string | null;
		diagramID?: string | null;
	} | null;
};

export type VoiceflowFolder = {
	id?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	updatedByID?: number | null;
	assistantID?: string | null;
	environmentID?: string | null;
	name?: string | null;
	scope?: VoiceflowFolderScope | null;
	parentID?: string | null;
};

export type VoiceflowFolderScope = string;

export type VoiceflowFunction = {
	id?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	updatedByID?: number | null;
	assistantID?: string | null;
	environmentID?: string | null;
	name?: string | null;
	folderID?: string | null;
	createdByID?: number | null;
	code?: string | null;
	image?: string | null;
	pathOrder?: Array<string> | null;
	description?: string | null;
	settings?: VoiceflowFunctionSettings | null;
};

export type VoiceflowFunctionPath = {
	id?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	updatedByID?: number | null;
	assistantID?: string | null;
	environmentID?: string | null;
	name?: string | null;
	label?: string | null;
	functionID?: string | null;
};

export type VoiceflowFunctionSettings = {
	timeoutMs?: number | null;
};

export type VoiceflowFunctionToolSimulationTurnTestPayload = {
	type?: string | null;
	toolID?: string | null;
};

export type VoiceflowFunctionVariable = {
	id?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	updatedByID?: number | null;
	assistantID?: string | null;
	environmentID?: string | null;
	name?: string | null;
	type?: VoiceflowFunctionVariableKind | null;
	functionID?: string | null;
	description?: string | null;
};

export type VoiceflowFunctionVariableKind = string;

export type VoiceflowGeneralProgramEvent = {
	type?: string | null;
	name?: string | null;
};

export type VoiceflowGladiaSTTLanguage = string;

export type VoiceflowGladiaSTTModel = string;

export type VoiceflowGladiaSTTSettings = {
	provider?: string | null;
	model?: VoiceflowGladiaSTTModel | null;
	endpointing?: number | null;
	maxDurationWithoutEndpointing?: number | null;
	languages?: Array<VoiceflowGladiaSTTLanguage> | null;
};

/** Instructs the client to re-send the wrapped request on the next turn. */
export type VoiceflowGoToTrace = {
	type?: string | null;
	paths?: Array<VoiceflowTracePath> | null;
	defaultPath?: number | null;
	time?: number | null;
	turnID?: string | null;
	handleID?: string | null;
	payload?: {
		request?: VoiceflowBaseRequest | null;
	} | null;
};

export type VoiceflowGoogleSTTLanguage = string;

export type VoiceflowGoogleSTTModel = string;

export type VoiceflowGoogleSTTSettings = {
	provider?: string | null;
	model?: VoiceflowGoogleSTTModel | null;
	languages?: Array<VoiceflowGoogleSTTLanguage> | null;
};

export type VoiceflowGoogleTTSModelID = string;

export type VoiceflowGoogleVoiceSettings = {
	provider?: string | null;
	model?: VoiceflowGoogleTTSModelID | null;
	languageCode?: string | null;
	voice?: string | null;
	settings?: {
		prompt?: string | null;
	} | null;
};

export type VoiceflowImageContentPart = {
	type?: string | null;
	url?: string | null;
	data?: string | null;
	mimeType?: VoiceflowImageMimeType | null;
};

export type VoiceflowImageMimeType = string;

export type VoiceflowIntegrationConnectionType = string;

export type VoiceflowIntegrationTool = {
	id?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	updatedByID?: number | null;
	assistantID?: string | null;
	environmentID?: string | null;
	name?: string | null;
	folderID?: string | null;
	createdByID?: number | null;
	toolName?: VoiceflowIntegrationToolName | null;
	description?: string | null;
	toolProvider?: VoiceflowIntegrationToolProvider | null;
};

export type VoiceflowIntegrationToolName = string;

export type VoiceflowIntegrationToolProvider = string;

export type VoiceflowIntegrationToolSimulationTurnTestPayload = {
	type?: string | null;
	toolID?: string | null;
};

export type VoiceflowIntent = {
	id?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	updatedByID?: number | null;
	assistantID?: string | null;
	environmentID?: string | null;
	name?: string | null;
	folderID?: string | null;
	createdByID?: number | null;
	description?: string | null;
	entityOrder?: Array<string> | null;
	automaticReprompt?: boolean | null;
	automaticRepromptSettings?: VoiceflowAutomaticReprompt | null;
};

export type VoiceflowIntentAIParams = {
	model?: VoiceflowAIModel | null;
	temperature?: number | null;
	reasoningEffort?: VoiceflowAIReasoningEffort | null;
};

export type VoiceflowIntentClassificationLLMSettings = {
	type?: string | null;
	params?: VoiceflowIntentAIParams | null;
	promptWrapper?: VoiceflowAIPromptWrapper | null;
};

export type VoiceflowIntentClassificationNLUSettings = {
	type?: string | null;
	params?: {
		confidence?: number | null;
	} | null;
};

export type VoiceflowIntentClassificationRAGSettings = {
	type?: string | null;
	params?: VoiceflowIntentAIParams | null;
	promptWrapper?: VoiceflowAIPromptWrapper | null;
};

export type VoiceflowIntentClassificationSettings =
	| VoiceflowIntentClassificationLLMSettings
	| VoiceflowIntentClassificationNLUSettings
	| VoiceflowIntentClassificationRAGSettings
	| VoiceflowIntentClassificationSystemOneSettings;

export type VoiceflowIntentClassificationSystemOneSettings = {
	type?: string | null;
	params?: {
		confidence?: number | null;
		model?: VoiceflowSystemOneModel | null;
	} | null;
};

export type VoiceflowIntentProgramEvent = {
	type?: string | null;
	intent?: string | null;
	mappings?: Array<VoiceflowIntentProgramEventMapping> | null;
};

export type VoiceflowIntentProgramEventMapping = {
	slot?: string | null;
	variable?: string | null;
};

/** Trigger a specific intent from your conversation model. */
export type VoiceflowIntentRequest = {
	type?: string | null;
	payload?: VoiceflowIntentRequestPayload | null;
	diagramID?: string | null;
	time?: number | null;
	metadata?: Record<string, VoiceflowJsonValue> | null;
};

export type VoiceflowIntentRequestEntity = {
	name?: string | null;
	value?: string | null;
	query?: string | null;
	verboseValue?: Array<VoiceflowVerboseValue> | null;
};

export type VoiceflowIntentRequestPayload = {
	actions?: Array<VoiceflowBaseAction> | null;
	label?: string | null;
	data?: Record<string, VoiceflowJsonValue> | null;
	query?: string | null;
	intent?: {
		name?: string | null;
	} | null;
	entities?: Array<VoiceflowIntentRequestEntity> | null;
	confidence?: number | null;
};

export type VoiceflowInterfaceConfig = {
	layout?: VoiceflowInterfaceConfigLayout | null;
	theme?: VoiceflowInterfaceConfigTheme | null;
	launcher?: VoiceflowInterfaceConfigLauncher | null;
	header?: VoiceflowInterfaceConfigHeader | null;
	buttons?: VoiceflowInterfaceConfigButtons | null;
	menu?: VoiceflowInterfaceConfigMenu | null;
	start?: VoiceflowInterfaceConfigStart | null;
	messages?: VoiceflowInterfaceConfigMessages | null;
	composer?: VoiceflowInterfaceConfigComposer | null;
	end?: VoiceflowInterfaceConfigEnd | null;
	footer?: VoiceflowInterfaceConfigFooter | null;
	history?: VoiceflowInterfaceConfigHistory | null;
	transcript?: VoiceflowInterfaceConfigTranscript | null;
	sounds?: VoiceflowInterfaceConfigSounds | null;
	locale?: VoiceflowInterfaceConfigLocale | null;
	voice?: VoiceflowInterfaceConfigVoice | null;
	consent?: VoiceflowInterfaceConfigConsent | null;
	site?: VoiceflowInterfaceConfigSite | null;
	css?: string | null;
};

export type VoiceflowInterfaceConfigButton = {
	id?: string | null;
	action?: string | null;
	args?: Record<string, VoiceflowJsonValue> | null;
	label?: VoiceflowInterfaceConfigLocalizedText | null;
	icon?: VoiceflowInterfaceConfigButtonIcon | null;
	when?: VoiceflowInterfaceConfigButtonWhen | null;
	emphasis?: VoiceflowInterfaceConfigButtonEmphasis | null;
	enabled?: boolean | null;
};

export type VoiceflowInterfaceConfigButtonEmphasis = string;

export type VoiceflowInterfaceConfigButtonIcon = {
	kind?: VoiceflowInterfaceConfigButtonIconKind | null;
	name?: VoiceflowInterfaceConfigIcon | null;
	url?: string | null;
	tint?: boolean | null;
	assetId?: string | null;
};

export type VoiceflowInterfaceConfigButtonIconKind = string;

export type VoiceflowInterfaceConfigButtonPhase = string;

export type VoiceflowInterfaceConfigButtonView = string;

export type VoiceflowInterfaceConfigButtonWhen = {
	views?: Array<VoiceflowInterfaceConfigButtonView> | null;
	phases?: Array<VoiceflowInterfaceConfigButtonPhase> | null;
};

export type VoiceflowInterfaceConfigButtons = {
	header?: Array<VoiceflowInterfaceConfigButton> | null;
	menu?: Array<VoiceflowInterfaceConfigButton> | null;
	composer?: Array<VoiceflowInterfaceConfigButton> | null;
	footer?: Array<VoiceflowInterfaceConfigButton> | null;
	handoff?: Array<VoiceflowInterfaceConfigButton> | null;
	'handoff-end'?: Array<VoiceflowInterfaceConfigButton> | null;
	'conversation-end'?: Array<VoiceflowInterfaceConfigButton> | null;
};

export type VoiceflowInterfaceConfigComposer = {
	layout?: VoiceflowInterfaceConfigComposerLayout | null;
	dictation?: boolean | null;
	attachments?: VoiceflowInterfaceConfigComposerAttachments | null;
	placeholder?: VoiceflowInterfaceConfigLocalizedText | null;
	shape?: VoiceflowInterfaceConfigComposerShape | null;
	sendButton?: VoiceflowInterfaceConfigComposerSendButton | null;
	maxLines?: number | null;
	emptySize?: VoiceflowInterfaceConfigComposerEmptySize | null;
};

export type VoiceflowInterfaceConfigComposerAttachments = {
	enabled?: boolean | null;
	maxFiles?: number | null;
};

export type VoiceflowInterfaceConfigComposerEmptySize = string;

export type VoiceflowInterfaceConfigComposerLayout = string;

export type VoiceflowInterfaceConfigComposerSendButton = {
	shape?: VoiceflowInterfaceConfigComposerSendButtonShape | null;
	icon?: VoiceflowInterfaceConfigIcon | null;
};

export type VoiceflowInterfaceConfigComposerSendButtonShape = string;

export type VoiceflowInterfaceConfigComposerShape = string;

export type VoiceflowInterfaceConfigConsent = {
	chat?: VoiceflowInterfaceConfigConsentChat | null;
};

export type VoiceflowInterfaceConfigConsentChat = {
	enabled?: boolean | null;
	title?: VoiceflowInterfaceConfigLocalizedText | null;
	text?: VoiceflowInterfaceConfigLocalizedText | null;
	acceptLabel?: VoiceflowInterfaceConfigLocalizedText | null;
	declineLabel?: VoiceflowInterfaceConfigLocalizedText | null;
	linkUrl?: string | null;
	linkLabel?: VoiceflowInterfaceConfigLocalizedText | null;
	revision?: string | null;
};

export type VoiceflowInterfaceConfigEnd = {
	survey?: VoiceflowInterfaceConfigEndSurvey | null;
};

export type VoiceflowInterfaceConfigEndSurvey = {
	enabled?: boolean | null;
	comment?: boolean | null;
};

export type VoiceflowInterfaceConfigFooter = {
	note?: boolean | null;
	noteText?: VoiceflowInterfaceConfigLocalizedText | null;
	poweredBy?: boolean | null;
};

export type VoiceflowInterfaceConfigHeader = {
	layout?: VoiceflowInterfaceConfigHeaderLayout | null;
	appearance?: VoiceflowInterfaceConfigHeaderAppearance | null;
	buttonFill?: VoiceflowInterfaceConfigHeaderButtonFill | null;
	imageUrl?: string | null;
	maxButtons?: number | null;
};

export type VoiceflowInterfaceConfigHeaderAppearance = string;

export type VoiceflowInterfaceConfigHeaderButtonFill = string;

export type VoiceflowInterfaceConfigHeaderLayout = string;

export type VoiceflowInterfaceConfigHistory = {
	enabled?: boolean | null;
	persistence?: VoiceflowInterfaceConfigHistoryPersistence | null;
	allowDelete?: boolean | null;
	listStyle?: VoiceflowInterfaceConfigHistoryListStyle | null;
};

export type VoiceflowInterfaceConfigHistoryListStyle = string;

export type VoiceflowInterfaceConfigHistoryPersistence = string;

export type VoiceflowInterfaceConfigIcon = string;

export type VoiceflowInterfaceConfigLauncher = {
	content?: VoiceflowInterfaceConfigLauncherContent | null;
	label?: VoiceflowInterfaceConfigLocalizedText | null;
	visual?: VoiceflowInterfaceConfigLauncherVisual | null;
	entry?: VoiceflowInterfaceConfigLauncherEntry | null;
	imageUrl?: string | null;
	hidden?: boolean | null;
	unreadBadge?: boolean | null;
	callEntry?: boolean | null;
	shape?: VoiceflowInterfaceConfigLauncherShape | null;
	size?: string | null;
	openIcon?: VoiceflowInterfaceConfigLauncherOpenIcon | null;
};

export type VoiceflowInterfaceConfigLauncherContent = string;

export type VoiceflowInterfaceConfigLauncherEntry = string;

export type VoiceflowInterfaceConfigLauncherOpenIcon = string;

export type VoiceflowInterfaceConfigLauncherShape = string;

export type VoiceflowInterfaceConfigLauncherVisual = string;

export type VoiceflowInterfaceConfigLayout = {
	mode?: VoiceflowInterfaceConfigLayoutMode | null;
	side?: VoiceflowInterfaceConfigLayoutSide | null;
	offset?: VoiceflowInterfaceConfigLayoutOffset | null;
	width?: string | null;
	height?: string | null;
	expandable?: boolean | null;
	resizable?: boolean | null;
	floating?: VoiceflowInterfaceConfigLayoutFloating | null;
	sidebar?: VoiceflowInterfaceConfigLayoutSidebar | null;
	sidebarInset?: string | null;
	embedded?: VoiceflowInterfaceConfigLayoutEmbedded | null;
	zIndex?: number | null;
};

export type VoiceflowInterfaceConfigLayoutEmbedded = {
	fill?: VoiceflowInterfaceConfigLayoutEmbeddedFill | null;
};

export type VoiceflowInterfaceConfigLayoutEmbeddedFill = string;

export type VoiceflowInterfaceConfigLayoutFloating = {
	anchor?: VoiceflowInterfaceConfigLayoutFloatingAnchor | null;
	backdrop?: VoiceflowInterfaceConfigLayoutFloatingBackdrop | null;
	coversLauncher?: boolean | null;
};

export type VoiceflowInterfaceConfigLayoutFloatingAnchor = string;

export type VoiceflowInterfaceConfigLayoutFloatingBackdrop = string;

export type VoiceflowInterfaceConfigLayoutMode = string;

export type VoiceflowInterfaceConfigLayoutOffset = {
	x?: string | null;
	y?: string | null;
};

export type VoiceflowInterfaceConfigLayoutSide = string;

export type VoiceflowInterfaceConfigLayoutSidebar = {
	behavior?: VoiceflowInterfaceConfigLayoutSidebarBehavior | null;
	style?: VoiceflowInterfaceConfigLayoutSidebarStyle | null;
	backdrop?: VoiceflowInterfaceConfigLayoutSidebarBackdrop | null;
};

export type VoiceflowInterfaceConfigLayoutSidebarBackdrop = string;

export type VoiceflowInterfaceConfigLayoutSidebarBehavior = string;

export type VoiceflowInterfaceConfigLayoutSidebarStyle = string;

export type VoiceflowInterfaceConfigLocale = {
	default?: string | null;
	enabled?: Array<string> | null;
	strings?: Array<VoiceflowInterfaceConfigLocaleString> | null;
	timeFormat?: VoiceflowInterfaceConfigLocaleTimeFormat | null;
	dateFormat?: VoiceflowInterfaceConfigLocaleDateFormat | null;
};

export type VoiceflowInterfaceConfigLocaleDateFormat = string;

export type VoiceflowInterfaceConfigLocaleString = {
	text?: string | null;
	translations?: Record<string, string> | null;
	key?: string | null;
};

export type VoiceflowInterfaceConfigLocaleTimeFormat = string;

export type VoiceflowInterfaceConfigLocalizedText = {
	text?: string | null;
	translations?: Record<string, string> | null;
};

export type VoiceflowInterfaceConfigMenu = {
	presentation?: VoiceflowInterfaceConfigMenuPresentation | null;
	restartConfirmation?: VoiceflowInterfaceConfigMenuRestartConfirmation | null;
};

export type VoiceflowInterfaceConfigMenuPresentation = string;

export type VoiceflowInterfaceConfigMenuRestartConfirmation = string;

export type VoiceflowInterfaceConfigMessages = {
	agentStyle?: VoiceflowInterfaceConfigMessagesAgentStyle | null;
	avatar?: VoiceflowInterfaceConfigMessagesAvatar | null;
	timestamps?: boolean | null;
	aiDisclaimer?: boolean | null;
	feedback?: boolean | null;
	streaming?: boolean | null;
	choiceStyle?: VoiceflowInterfaceConfigMessagesChoiceStyle | null;
	loader?: VoiceflowInterfaceConfigMessagesLoader | null;
	html?: VoiceflowInterfaceConfigMessagesHtml | null;
	linkHosts?: Array<string> | null;
	scrollToBottom?: boolean | null;
	avatarImageUrl?: string | null;
	citations?: VoiceflowInterfaceConfigMessagesCitations | null;
};

export type VoiceflowInterfaceConfigMessagesAgentStyle = string;

export type VoiceflowInterfaceConfigMessagesAvatar = string;

export type VoiceflowInterfaceConfigMessagesChoiceStyle = string;

export type VoiceflowInterfaceConfigMessagesCitations = string;

export type VoiceflowInterfaceConfigMessagesHtml = string;

export type VoiceflowInterfaceConfigMessagesLoader = string;

export type VoiceflowInterfaceConfigSite = {
	url?: string | null;
};

export type VoiceflowInterfaceConfigSounds = {
	chime?: boolean | null;
};

export type VoiceflowInterfaceConfigStart = {
	firstTurn?: VoiceflowInterfaceConfigStartFirstTurn | null;
	welcomeBanner?: VoiceflowInterfaceConfigStartWelcomeBanner | null;
	homeScreen?: boolean | null;
	starters?: Array<VoiceflowInterfaceConfigStartStarter> | null;
	starterDisplay?: VoiceflowInterfaceConfigStartStarterDisplay | null;
	teaser?: VoiceflowInterfaceConfigStartTeaser | null;
	autoOpen?: boolean | null;
	headline?: VoiceflowInterfaceConfigLocalizedText | null;
};

export type VoiceflowInterfaceConfigStartFirstTurn = string;

export type VoiceflowInterfaceConfigStartStarter = {
	text?: string | null;
	translations?: Record<string, string> | null;
	id?: string | null;
	icon?: VoiceflowInterfaceConfigIcon | null;
	description?: VoiceflowInterfaceConfigLocalizedText | null;
};

export type VoiceflowInterfaceConfigStartStarterDisplay = string;

export type VoiceflowInterfaceConfigStartTeaser = {
	enabled?: boolean | null;
};

export type VoiceflowInterfaceConfigStartWelcomeBanner = {
	enabled?: boolean | null;
	imageUrl?: string | null;
	description?: VoiceflowInterfaceConfigLocalizedText | null;
};

export type VoiceflowInterfaceConfigTheme = {
	mode?: VoiceflowInterfaceConfigThemeMode | null;
	glass?: VoiceflowInterfaceConfigThemeGlass | null;
	tokens?: VoiceflowInterfaceConfigThemeTokens | null;
	dark?: VoiceflowInterfaceConfigThemeDark | null;
	fontUrl?: string | null;
	background?: VoiceflowInterfaceConfigThemeBackground | null;
};

export type VoiceflowInterfaceConfigThemeBackground = {
	imageUrl?: string | null;
	fit?: VoiceflowInterfaceConfigThemeBackgroundFit | null;
	opacity?: number | null;
	scope?: VoiceflowInterfaceConfigThemeBackgroundScope | null;
};

export type VoiceflowInterfaceConfigThemeBackgroundFit = string;

export type VoiceflowInterfaceConfigThemeBackgroundScope = string;

export type VoiceflowInterfaceConfigThemeColors = {
	brand?: string | null;
	surface?: string | null;
	text?: string | null;
	textMuted?: string | null;
	border?: string | null;
	link?: string | null;
	focus?: string | null;
	headerBg?: string | null;
	headerText?: string | null;
	launcherBg?: string | null;
	launcherIcon?: string | null;
	userBubble?: string | null;
	userText?: string | null;
	agentBubble?: string | null;
	agentText?: string | null;
	error?: string | null;
	success?: string | null;
	warning?: string | null;
};

export type VoiceflowInterfaceConfigThemeDark = {
	color?: VoiceflowInterfaceConfigThemeColors | null;
};

export type VoiceflowInterfaceConfigThemeFont = {
	family?: string | null;
	sizeBase?: string | null;
	baselineOffset?: string | null;
};

export type VoiceflowInterfaceConfigThemeGlass = string;

export type VoiceflowInterfaceConfigThemeMode = string;

export type VoiceflowInterfaceConfigThemeMotion = {
	scale?: string | null;
};

export type VoiceflowInterfaceConfigThemeRadius = {
	panel?: string | null;
};

export type VoiceflowInterfaceConfigThemeShadow = {
	panel?: string | null;
};

export type VoiceflowInterfaceConfigThemeSize = {
	messageMaxWidth?: string | null;
};

export type VoiceflowInterfaceConfigThemeSpace = {
	scale?: string | null;
};

export type VoiceflowInterfaceConfigThemeTokenColors = {
	brand?: string | null;
	surface?: string | null;
	text?: string | null;
	textMuted?: string | null;
	border?: string | null;
	link?: string | null;
	focus?: string | null;
	headerBg?: string | null;
	headerText?: string | null;
	launcherBg?: string | null;
	launcherIcon?: string | null;
	userBubble?: string | null;
	userText?: string | null;
	agentBubble?: string | null;
	agentText?: string | null;
	error?: string | null;
	success?: string | null;
	warning?: string | null;
	brandGradient?: string | null;
	sendButton?: string | null;
};

export type VoiceflowInterfaceConfigThemeTokens = {
	color?: VoiceflowInterfaceConfigThemeTokenColors | null;
	font?: VoiceflowInterfaceConfigThemeFont | null;
	radius?: VoiceflowInterfaceConfigThemeRadius | null;
	space?: VoiceflowInterfaceConfigThemeSpace | null;
	shadow?: VoiceflowInterfaceConfigThemeShadow | null;
	motion?: VoiceflowInterfaceConfigThemeMotion | null;
	size?: VoiceflowInterfaceConfigThemeSize | null;
};

export type VoiceflowInterfaceConfigTranscript = {
	download?: boolean | null;
};

export type VoiceflowInterfaceConfigVoice = {
	enabled?: boolean | null;
	callToAction?: VoiceflowInterfaceConfigLocalizedText | null;
	orb?: VoiceflowInterfaceConfigVoiceOrb | null;
	status?: VoiceflowInterfaceConfigVoiceStatus | null;
	interrupt?: VoiceflowInterfaceConfigVoiceInterrupt | null;
	microphoneDenied?: VoiceflowInterfaceConfigVoiceMicrophoneDenied | null;
	connectionError?: VoiceflowInterfaceConfigVoiceConnectionError | null;
};

export type VoiceflowInterfaceConfigVoiceConnectionError = {
	title?: VoiceflowInterfaceConfigLocalizedText | null;
	text?: VoiceflowInterfaceConfigLocalizedText | null;
	retryLabel?: VoiceflowInterfaceConfigLocalizedText | null;
};

export type VoiceflowInterfaceConfigVoiceInterrupt = {
	enabled?: boolean | null;
	label?: VoiceflowInterfaceConfigLocalizedText | null;
};

export type VoiceflowInterfaceConfigVoiceMicrophoneDenied = {
	title?: VoiceflowInterfaceConfigLocalizedText | null;
	text?: VoiceflowInterfaceConfigLocalizedText | null;
	retryLabel?: VoiceflowInterfaceConfigLocalizedText | null;
	continueInChatLabel?: VoiceflowInterfaceConfigLocalizedText | null;
};

export type VoiceflowInterfaceConfigVoiceOrb = {
	preset?: string | null;
	colors?: Array<string> | null;
	imageUrl?: string | null;
};

export type VoiceflowInterfaceConfigVoiceStatus = {
	connecting?: VoiceflowInterfaceConfigLocalizedText | null;
	listening?: VoiceflowInterfaceConfigLocalizedText | null;
	thinking?: VoiceflowInterfaceConfigLocalizedText | null;
	speaking?: VoiceflowInterfaceConfigLocalizedText | null;
	reconnecting?: VoiceflowInterfaceConfigLocalizedText | null;
};

export type VoiceflowJsonSchema = Record<string, VoiceflowJsonValue>;

export type VoiceflowKBDocumentCSVData = {
	type?: string | null;
	name?: string | null;
	rowsCount?: number | null;
	url?: string | null;
};

export type VoiceflowKBDocumentChunk = {
	chunkID?: string | null;
	content?: string | null;
	metadata?: Record<string, VoiceflowJsonValue> | null;
};

export type VoiceflowKBDocumentChunkSmartChunking = {
	markdownConversion?: boolean | null;
	llmBasedChunks?: boolean | null;
	llmGeneratedQ?: boolean | null;
	llmContentSummarization?: boolean | null;
	llmPrependContext?: boolean | null;
	singleChunk?: boolean | null;
};

export type VoiceflowKBDocumentData =
	| VoiceflowKBDocumentUrlData
	| VoiceflowKBDocumentDocxData
	| VoiceflowKBDocumentPDFData
	| VoiceflowKBDocumentTextData
	| VoiceflowKBDocumentMarkdownData
	| VoiceflowKBDocumentCSVData
	| VoiceflowKBDocumentXLSXData
	| VoiceflowKBDocumentTableData
	| VoiceflowKBDocumentSitemapData
	| VoiceflowKBDocumentIntegrationData;

export type VoiceflowKBDocumentDocxData = {
	type?: string | null;
	name?: string | null;
	url?: string | null;
};

export type VoiceflowKBDocumentIntegrationConfig = {
	filters?: Record<string, VoiceflowJsonValue> | null;
	preserveStructure?: boolean | null;
	importMetadata?: boolean | null;
	connection?: {
		fingerprint?: string | null;
	} | null;
	exclude?: Array<{
		key?: string | null;
		name?: string | null;
	}> | null;
};

export type VoiceflowKBDocumentIntegrationData = {
	type?: string | null;
	name?: string | null;
	source?: VoiceflowKnowledgeBaseDocumentIntegrationType | null;
	config?: VoiceflowKBDocumentIntegrationConfig | null;
	refreshRate?: VoiceflowKnowledgeBaseDocumentRefreshRate | null;
	lastSuccessUpdate?: string | null;
	sync?: VoiceflowKBDocumentSitemapSync | null;
};

export type VoiceflowKBDocumentMarkdownData = {
	type?: string | null;
	name?: string | null;
	url?: string | null;
};

export type VoiceflowKBDocumentMetadataM2MBackup = {
	id?: string | null;
	metadataFieldID?: string | null;
	documentID?: string | null;
	versionID?: string | null;
};

export type VoiceflowKBDocumentPDFData = {
	type?: string | null;
	name?: string | null;
	url?: string | null;
};

export type VoiceflowKBDocumentSitemapData = {
	type?: string | null;
	name?: string | null;
	url?: string | null;
	refreshRate?: VoiceflowKnowledgeBaseDocumentRefreshRate | null;
	refreshTime?: string | null;
	refreshTimezone?: string | null;
	lastSuccessUpdate?: string | null;
	lastRefreshScheduledFor?: string | null;
	patterns?: VoiceflowKBDocumentSitemapPatterns | null;
	sync?: VoiceflowKBDocumentSitemapSync | null;
};

export type VoiceflowKBDocumentSitemapPatterns = {
	include?: Array<string> | null;
	exclude?: Array<string> | null;
};

export type VoiceflowKBDocumentSitemapSync = {
	syncedAt?: string | null;
	startedAt?: string | null;
	addedCount?: number | null;
	removedCount?: number | null;
	failure?: {
		message?: string | null;
		at?: string | null;
		code?: VoiceflowKBDocumentSitemapSyncFailureCode | null;
	} | null;
};

export type VoiceflowKBDocumentSitemapSyncFailureCode = string;

export type VoiceflowKBDocumentStatus = {
	type?: VoiceflowKnowledgeBaseDocumentStatus | null;
	data?: VoiceflowJsonValue | null;
};

export type VoiceflowKBDocumentTableData = {
	type?: string | null;
	name?: string | null;
	rowsCount?: number | null;
	url?: string | null;
};

export type VoiceflowKBDocumentTextData = {
	type?: string | null;
	name?: string | null;
	canEdit?: boolean | null;
	url?: string | null;
};

export type VoiceflowKBDocumentUrlData = {
	type?: string | null;
	name?: string | null;
	url?: string | null;
	title?: string | null;
	refreshRate?: VoiceflowKnowledgeBaseDocumentRefreshRate | null;
	refreshTime?: string | null;
	refreshTimezone?: string | null;
	lastSuccessUpdate?: string | null;
	lastRefreshScheduledFor?: string | null;
	contentChangedAt?: string | null;
	accessTokenID?: number | null;
	integrationExternalID?: string | null;
	source?: VoiceflowKnowledgeBaseDocumentIntegrationType | null;
	sitemapDocumentID?: string | null;
	integrationDocumentID?: string | null;
	integrationPath?: Array<string> | null;
};

export type VoiceflowKBDocumentVersionBackup = {
	id?: string | null;
	documentID?: string | null;
	versionID?: string | null;
	folderID?: string | null;
};

export type VoiceflowKBDocumentXLSXData = {
	type?: string | null;
	name?: string | null;
	rowsCount?: number | null;
	url?: string | null;
};

export type VoiceflowKBSettingsBackup = {
	id?: string | null;
	versionID?: string | null;
	summarization?: VoiceflowKnowledgeBaseSummarization | null;
	chunkStrategy?: VoiceflowKnowledgeBaseChunkStrategy | null;
	search?: VoiceflowKnowledgeBaseSearch | null;
	embeddingModel?: VoiceflowKnowledgeBaseEmbeddingModel | null;
};

export type VoiceflowKBSettingsChunkStrategy = string;

export type VoiceflowKBSettingsPromptMode = string;

export type VoiceflowKnowledgeBaseChunkStrategy = {
	type?: VoiceflowKBSettingsChunkStrategy | null;
	size?: number | null;
	overlap?: number | null;
};

export type VoiceflowKnowledgeBaseDocument = {
	updatedAt?: string | null;
	createdAt?: string | null;
	creatorID?: number | null;
	documentID?: string | null;
	s3ObjectRef?: string | null;
	version?: number | null;
	status?: VoiceflowKBDocumentStatus | null;
	folderID?: string | null;
	data?: VoiceflowKBDocumentData | null;
	chunks?: Array<VoiceflowKBDocumentChunk> | null;
	smartChunking?: VoiceflowKBDocumentChunkSmartChunking | null;
	metadata?: Array<VoiceflowDocumentMetadataEntry> | null;
};

export type VoiceflowKnowledgeBaseDocumentChangeType = string;

export type VoiceflowKnowledgeBaseDocumentIntegrationType = string;

export type VoiceflowKnowledgeBaseDocumentRefreshRate = string;

export type VoiceflowKnowledgeBaseDocumentStatus = string;

export type VoiceflowKnowledgeBaseEmbeddingModel = {
	model?: string | null;
	size?: number | null;
};

export type VoiceflowKnowledgeBaseSearch = {
	limit?: number | null;
	metric?: string | null;
};

export type VoiceflowKnowledgeBaseSettings = {
	summarization?: VoiceflowKnowledgeBaseSummarization | null;
	chunkStrategy?: VoiceflowKnowledgeBaseChunkStrategy | null;
	search?: VoiceflowKnowledgeBaseSearch | null;
	embeddingModel?: VoiceflowKnowledgeBaseEmbeddingModel | null;
};

export type VoiceflowKnowledgeBaseSummarization = {
	model?: VoiceflowAIModel | null;
	system?: string | null;
	maxTokens?: number | null;
	temperature?: number | null;
	reasoningEffort?: VoiceflowAIReasoningEffort | null;
	mode?: VoiceflowKBSettingsPromptMode | null;
	prompt?: string | null;
};

/** Reports a knowledge base retrieval: the chunks returned and the query that produced them. */
export type VoiceflowKnowledgeBaseTrace = {
	type?: string | null;
	paths?: Array<VoiceflowTracePath> | null;
	defaultPath?: number | null;
	time?: number | null;
	turnID?: string | null;
	handleID?: string | null;
	payload?: {
		chunks?: Array<{
			score?: number | null;
			documentID?: string | null;
			documentData?: VoiceflowJsonValue | null;
		}> | null;
		query?: {
			messages?: Array<{
				role?: string | null;
				content?: string | null;
			}> | null;
			output?: string | null;
		} | null;
	} | null;
};

export type VoiceflowLLMFallbackSettings = {
	models?: VoiceflowFallbackMapping | null;
};

export type VoiceflowLanguage = string;

export type VoiceflowLegacyCanvasNodeVisibility = string;

export type VoiceflowLiveAgentHandoffProvider = string;

/** Signals a handoff of the conversation to a live agent platform. Every shape of the payload carries `conversationID`, `message`, and `event`; the remaining fields vary by shape, and some carry a `provider` naming the platform. */
export type VoiceflowLiveAgentHandoffTrace = {
	type?: string | null;
	paths?: Array<VoiceflowTracePath> | null;
	defaultPath?: number | null;
	time?: number | null;
	turnID?: string | null;
	handleID?: string | null;
	payload?:
		| (
				| {
						conversationID?: string | null;
						message?: string | null;
						translationKey?: string | null;
						translationParams?: Record<string, string> | null;
						agent?: {
							name?: string | null;
							imageUrl?: string | null;
						} | null;
						event?: string | null;
						provider?: VoiceflowLiveAgentHandoffProvider | null;
						config?: VoiceflowLiveAgentHandoffWidgetConfig | null;
				  }
				| {
						conversationID?: string | null;
						message?: string | null;
						translationKey?: string | null;
						translationParams?: Record<string, string> | null;
						agent?: {
							name?: string | null;
							imageUrl?: string | null;
						} | null;
						event?: string | null;
						downloadMessage?: string | null;
						continueMessage?: string | null;
						newConversationMessage?: string | null;
				  }
				| {
						conversationID?: string | null;
						message?: string | null;
						translationKey?: string | null;
						translationParams?: Record<string, string> | null;
						agent?: {
							name?: string | null;
							imageUrl?: string | null;
						} | null;
						event?: string | null;
						file?: {
							url?: string | null;
							name?: string | null;
							type?: string | null;
						} | null;
				  }
				| {
						conversationID?: string | null;
						message?: string | null;
						translationKey?: string | null;
						translationParams?: Record<string, string> | null;
						agent?: {
							name?: string | null;
							imageUrl?: string | null;
						} | null;
						event?: string | null;
				  }
		  )
		| null;
};

export type VoiceflowLiveAgentHandoffWidgetConfig = {
	returnToAI?: boolean | null;
	disableFileUpload?: boolean | null;
};

/** Diagnostic log output attached to the turn. The `payload` is always present and is a free-form object: the spec declares no named fields on it and permits any. */
export type VoiceflowLogTrace = {
	type?: string | null;
	paths?: Array<VoiceflowTracePath> | null;
	defaultPath?: number | null;
	time?: number | null;
	turnID?: string | null;
	handleID?: string | null;
	payload?: Record<string, VoiceflowJsonValue> | null;
};

/** Message text shown to the end user. Limited markdown: **bold**, _italic_, <u>underline</u>, ~~strikethrough~~, [label](url). {variable_name} inserts a variable or entity, {variable_name.path} a field of a variable. Escape a literal { or \ with a backslash. A name matching neither is stored as… */
export type VoiceflowMarkdownLikeString = string;

/** Markdown text. Backticked `Name` resolves to a tool, playbook, or workflow reference, and a system tool is written as its field name, such as `webSearchTool`; braced {name} resolves to a variable or entity reference. A name that resolves to nothing is stored as literal text and reported back in… */
export type VoiceflowMarkdownText = string;

export type VoiceflowMcpIntegrationTool = {
	id?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	updatedByID?: number | null;
	assistantID?: string | null;
	environmentID?: string | null;
	name?: string | null;
	folderID?: string | null;
	createdByID?: number | null;
	description?: string | null;
	mcpServerToolID?: string | null;
};

export type VoiceflowMcpIntegrationToolSimulationTurnTestPayload = {
	type?: string | null;
	toolID?: string | null;
};

export type VoiceflowMcpServerAuthType = string;

export type VoiceflowMcpServerOAuthMetadata = {
	connected?: boolean | null;
	expiresAt?: string | null;
	scope?: string | null;
	authServerUrl?: string | null;
};

export type VoiceflowMcpServerSpecification = string;

export type VoiceflowMcpServerTool = {
	id?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	updatedByID?: number | null;
	assistantID?: string | null;
	environmentID?: string | null;
	name?: string | null;
	folderID?: string | null;
	createdByID?: number | null;
	toolName?: string | null;
	description?: string | null;
	inputSchema?: VoiceflowJsonSchema | null;
	mcpServerID?: string | null;
};

export type VoiceflowMediaDatatype = string;

export type VoiceflowMicrosoftVoiceSettings = {
	provider?: string | null;
	voice?: string | null;
};

export type VoiceflowNativeToolSimulationTurnTestPayload = {
	type?: string | null;
	kind?: VoiceflowSimulationTurnTestToolNativeKind | null;
};

export type VoiceflowNoReplyTrace = {
	type?: string | null;
	paths?: Array<VoiceflowTracePath> | null;
	defaultPath?: number | null;
	time?: number | null;
	turnID?: string | null;
	handleID?: string | null;
	payload?: {
		timeout?: number | null;
	} | null;
};

export type VoiceflowObjectiveMetrics = {
	/** Percentage (0-100) of evaluated sessions that met the objective, rounded to one decimal. Null when no session was evaluated; never report a null as 0%. */
	rate?: number | null;
	/** Sessions that met the objective. The numerator of the rate. */
	matchedSessions?: number | null;
	/** Sessions evaluated against the objective. The denominator of the rate. */
	evaluatedSessions?: number | null;
	/** The bucket size of every `buckets` entry, derived from the requested range: hour up to a day, day up to 31 days, week up to 56 days, month beyond that. */
	interval?: string | null;
	/** Counts per `interval` bucket, not percentages. `date` is the start of the bucket. Divide within a bucket to get that bucket's rate. */
	buckets?: Array<{
		date?: string | null;
		matchedSessions?: number | null;
		evaluatedSessions?: number | null;
	}> | null;
};

export type VoiceflowOnJumpProgramCommand = {
	type?: string | null;
	nextID?: string | null;
	platform?: string | null;
	diagramID?: string | null;
	on?: Record<string, VoiceflowJsonValue> | null;
};

export type VoiceflowOnPushProgramCommand = {
	type?: string | null;
	platform?: string | null;
	diagramID?: string | null;
	on?: Record<string, VoiceflowJsonValue> | null;
};

/** Reports which path the conversation took out of a step. */
export type VoiceflowPathTrace = {
	type?: string | null;
	paths?: Array<VoiceflowTracePath> | null;
	defaultPath?: number | null;
	time?: number | null;
	turnID?: string | null;
	handleID?: string | null;
	payload?: {
		path?: string | null;
	} | null;
};

export type VoiceflowPersona = {
	id?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	updatedByID?: number | null;
	assistantID?: string | null;
	environmentID?: string | null;
	name?: string | null;
	items?: Array<VoiceflowPersonaItem> | null;
};

export type VoiceflowPersonaItem = {
	id?: string | null;
	variableID?: string | null;
	value?: string | null;
};

export type VoiceflowPhoneNumberProvider = string;

export type VoiceflowProgram = {
	_id?: string | null;
	name?: string | null;
	lines?: Record<string, VoiceflowProgramLine> | null;
	startId?: string | null;
	legacyID?: string | null;
	commands?: Array<VoiceflowAnyProgramCommand> | null;
	diagramID?: string | null;
	versionID?: string | null;
	variables?: Array<string> | null;
	updatedAt?: VoiceflowJsonValue | null;
};

export type VoiceflowProgramLine = {
	id?: string | null;
	type?: string | null;
};

export type VoiceflowProject = {
	_id?: string | null;
	nlu?: string | null;
	type?: string | null;
	name?: string | null;
	image?: string | null;
	teamID?: string | null;
	members?: Array<VoiceflowProjectMember> | null;
	privacy?: VoiceflowProjectPrivacy | null;
	platform?: string | null;
	_version?: number | null;
	linkType?: string | null;
	stickers?: Array<VoiceflowProjectSticker> | null;
	creatorID?: number | null;
	updatedBy?: number | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	prototype?: VoiceflowProjectPrototype | null;
	apiPrivacy?: VoiceflowProjectPrivacy | null;
	reportTags?: Record<string, VoiceflowProjectReportTag> | null;
	nluSettings?: VoiceflowProjectNLUSettings | null;
	environments?: Record<string, VoiceflowProjectEnvironment> | null;
	platformData?: Record<string, VoiceflowJsonValue> | null;
	customThemes?: Array<VoiceflowProjectCustomTheme> | null;
	aiAssistSettings?: VoiceflowProjectAIAssistSettings | null;
	transcriptSettings?: VoiceflowProjectTranscriptSettings | null;
	analyticsSettings?: VoiceflowProjectAnalyticsSettings | null;
	objective?: VoiceflowProjectObjective | null;
	/** @deprecated use environments instead with environments projects */
	devVersion?: string | null;
	/** @deprecated use environments instead with environments projects */
	liveVersion?: string | null;
	/** @deprecated use environments instead with environments projects */
	stagingVersion?: string | null;
	/** @deprecated won't be used anymore with environments projects */
	previewVersion?: string | null;
	/** @deprecated not used anymore */
	knowledgeBase?: VoiceflowVersionKnowledgeBase | null;
};

export type VoiceflowProjectAIAssistSettings = {
	aiPlayground?: boolean | null;
	generateStep?: boolean | null;
	generativeTasks?: boolean | null;
	generateNoMatch?: boolean | null;
};

export type VoiceflowProjectAnalyticsSettings = {
	topics?: {
		enabled?: boolean | null;
		enabledAt?: string | null;
	} | null;
};

export type VoiceflowProjectCustomTheme = {
	name?: string | null;
	palette?: VoiceflowProjectCustomThemePalette | null;
	standardColor?: string | null;
};

export type VoiceflowProjectCustomThemePalette = {
	'50'?: string | null;
	'100'?: string | null;
	'200'?: string | null;
	'300'?: string | null;
	'400'?: string | null;
	'500'?: string | null;
	'600'?: string | null;
	'700'?: string | null;
	'800'?: string | null;
	'900'?: string | null;
};

export type VoiceflowProjectEnvironment = {
	id?: string | null;
	name?: string | null;
	alias?: string | null;
	isMain?: boolean | null;
	releases?: Array<VoiceflowProjectEnvironmentRelease> | null;
	createdAt?: string | null;
	draftVersionID?: string | null;
	createdByUserID?: number | null;
	clonedFromMainAt?: string | null;
	pullBase?: VoiceflowProjectEnvironmentPullBase | null;
	pullStatus?: VoiceflowProjectEnvironmentPullStatus | null;
	trafficPercentage?: number | null;
	nextReleaseNumber?: number | null;
	publishedVersionID?: string | null;
	draftVersionIDsHistory?: Array<string> | null;
	protected?: boolean | null;
};

export type VoiceflowProjectEnvironmentPullBase = {
	backupID?: number | null;
	versionID?: string | null;
	sourceName?: string | null;
	createdAt?: string | null;
};

export type VoiceflowProjectEnvironmentPullConflict = {
	collection?: string | null;
	id?: string | null;
	name?: string | null;
};

export type VoiceflowProjectEnvironmentPullStatus = {
	status?: string | null;
	actionID?: string | null;
	error?: string | null;
	startedAt?: string | null;
	finishedAt?: string | null;
	startedByUserID?: number | null;
	sourceBackupID?: number | null;
	sourceVersionID?: string | null;
	sourceName?: string | null;
	draftVersionID?: string | null;
	summary?: VoiceflowProjectEnvironmentPullSummary | null;
	conflicts?: Array<VoiceflowProjectEnvironmentPullConflict> | null;
};

export type VoiceflowProjectEnvironmentPullSummary = {
	added?: number | null;
	overwritten?: number | null;
	deleted?: number | null;
	conflicted?: number | null;
	retained?: number | null;
	dropped?: number | null;
	renamed?: number | null;
};

export type VoiceflowProjectEnvironmentRelease = {
	name?: string | null;
	backupID?: number | null;
	createdAt?: string | null;
	versionID?: string | null;
	description?: string | null;
	autogenerated?: boolean | null;
	createdByUserID?: number | null;
	pullBase?: VoiceflowProjectEnvironmentPullBase | null;
};

export type VoiceflowProjectFramework = string;

export type VoiceflowProjectIntegration = string;

export type VoiceflowProjectMember = {
	creatorID?: number | null;
	platformData?: Record<string, VoiceflowJsonValue> | null;
};

export type VoiceflowProjectNLUSettings = {
	classifyStrategy?: string | null;
};

export type VoiceflowProjectObjective = string;

export type VoiceflowProjectPrivacy = string;

export type VoiceflowProjectPrototype = {
	nlp?:
		| (
				| {
						type?: string | null;
						appID?: string | null;
						resourceID?: string | null;
				  }
				| {
						type?: string | null;
				  }
		  )
		| null;
	data?: VoiceflowJsonValue | null;
	trainedModel?: VoiceflowPrototypeModel | null;
	lastTrainedTime?: number | null;
};

export type VoiceflowProjectReportTag = {
	label?: string | null;
	tagID?: string | null;
};

export type VoiceflowProjectSticker = {
	id?: string | null;
	url?: string | null;
};

export type VoiceflowProjectTranscriptSettings = {
	inactiveTimeout?: number | null;
	saveTestTranscripts?: boolean | null;
	saveTranscriptsWithNoInteraction?: boolean | null;
};

export type VoiceflowPromptSettings = {
	model?: VoiceflowAIModel | null;
	maxTokens?: number | null;
	temperature?: number | null;
	responseFormat?: string | null;
	reasoningEffort?: VoiceflowAIReasoningEffort | null;
	/** The service tier to request from models that support it. `priority` is faster processing: faster responses at a higher credit cost. When unset, the deprecated project-level `priorityProcessing` setting applies. */
	serviceTier?: VoiceflowAIParamsServiceTier | null;
	useStructuredOutput?: boolean | null;
};

export type VoiceflowPronunciationDictionaryEntry = {
	from?: string | null;
	to?: string | null;
};

export type VoiceflowPrototypeIntent = {
	key?: string | null;
	name?: string | null;
	slots?: Array<VoiceflowPrototypeIntentSlot> | null;
	inputs?: Array<VoiceflowPrototypeIntentInput> | null;
	noteID?: string | null;
	description?: string | null;
};

export type VoiceflowPrototypeIntentInput = {
	text?: string | null;
	slots?: Array<string> | null;
};

export type VoiceflowPrototypeIntentSlot = {
	id?: string | null;
	dialog?: VoiceflowPrototypeIntentSlotDialog | null;
	required?: boolean | null;
};

export type VoiceflowPrototypeIntentSlotDialog = {
	prompt?: Array<VoiceflowJsonValue> | null;
	confirm?: Array<VoiceflowJsonValue> | null;
	utterances?: Array<VoiceflowPrototypeIntentInput> | null;
	confirmEnabled?: boolean | null;
};

export type VoiceflowPrototypeModel = {
	slots?: Array<VoiceflowPrototypeSlot> | null;
	intents?: Array<VoiceflowPrototypeIntent> | null;
};

export type VoiceflowPrototypeSlot = {
	key?: string | null;
	name?: string | null;
	type?: {
		value?: string | null;
	} | null;
	color?: string | null;
	inputs?: Array<string> | null;
	description?: string | null;
};

/** Marks realtime agent activity on the turn. The payload's `action` field selects the shape: `START` carries `input` and `output`, while `END` and `INTERRUPTED` carry the action alone. */
export type VoiceflowRealtimeAgentTrace = {
	type?: string | null;
	paths?: Array<VoiceflowTracePath> | null;
	defaultPath?: number | null;
	time?: number | null;
	turnID?: string | null;
	handleID?: string | null;
	payload?:
		| (
				| {
						action?: string | null;
						input?: {
							encoding?: VoiceflowAudioEncoding | null;
							sampleRate?: number | null;
						} | null;
						output?: {
							encoding?: VoiceflowAudioEncoding | null;
							sampleRate?: number | null;
						} | null;
				  }
				| {
						action?: string | null;
				  }
		  )
		| null;
};

/** Marks model reasoning activity during the turn. The payload's `state` field selects the shape: `content` carries a `content` string, `final` carries a `message`, and `start` and `end` carry the state alone. */
export type VoiceflowReasoningTrace = {
	type?: string | null;
	paths?: Array<VoiceflowTracePath> | null;
	defaultPath?: number | null;
	time?: number | null;
	turnID?: string | null;
	handleID?: string | null;
	payload?:
		| (
				| {
						state?: string | null;
				  }
				| {
						state?: string | null;
						content?: string | null;
				  }
				| {
						state?: string | null;
						message?: string | null;
				  }
		  )
		| null;
};

export type VoiceflowRequiredEntity = {
	id?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	updatedByID?: number | null;
	assistantID?: string | null;
	environmentID?: string | null;
	intentID?: string | null;
	entityID?: string | null;
	repromptID?: string | null;
};

export type VoiceflowResponseSimulationTurnTest = {
	id?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	updatedByID?: number | null;
	environmentID?: string | null;
	type?: string | null;
	turnID?: string | null;
	payload?: VoiceflowResponseSimulationTurnTestPayload | null;
};

export type VoiceflowResponseSimulationTurnTestPayload =
	| VoiceflowSimulationTurnTestJudgeEqual
	| VoiceflowSimulationTurnTestJudgeLLMEval;

export type VoiceflowRimelabsVoiceSettings = {
	provider?: string | null;
	model?: string | null;
	voice?: string | null;
	language?: string | null;
};

export type VoiceflowRoutingSimulationTurnTest = {
	id?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	updatedByID?: number | null;
	environmentID?: string | null;
	type?: string | null;
	turnID?: string | null;
	payload?: VoiceflowRoutingSimulationTurnTestPayload | null;
};

export type VoiceflowRoutingSimulationTurnTestPayload = {
	routeTo?: {
		resourceID?: string | null;
		resourceType?: VoiceflowSimulationTurnTestResourceType | null;
	} | null;
	shouldRoute?: boolean | null;
};

export type VoiceflowSTTSettings =
	| VoiceflowElevenLabsSTTSettings
	| VoiceflowDeepgramSTTSettings
	| VoiceflowAssemblyAISTTSettings
	| VoiceflowCartesiaSTTSettings
	| VoiceflowGladiaSTTSettings
	| VoiceflowGoogleSTTSettings
	| VoiceflowSonioxSTTSettings;

export type VoiceflowSecret = {
	id?: string | null;
	name?: string | null;
	visibility?: VoiceflowSecretVisibility | null;
	hasValue?: boolean | null;
	assistantID?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	updatedByID?: number | null;
};

export type VoiceflowSecretVisibility = string;

export type VoiceflowSimulation = {
	id?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	updatedByID?: number | null;
	assistantID?: string | null;
	environmentID?: string | null;
	name?: string | null;
	folderID?: string | null;
	createdByID?: number | null;
	settings?: VoiceflowSimulationSettings | null;
	turnOrder?: Array<string> | null;
};

export type VoiceflowSimulationRunActionLog = {
	id?: string | null;
	type?: string | null;
	payload?: {
		type?: string | null;
		payload?: VoiceflowJsonValue | null;
		diagramID?: string | null;
		time?: number | null;
		metadata?: Record<string, VoiceflowJsonValue> | null;
	} | null;
	createdAt?: string | null;
	seq?: number | null;
};

export type VoiceflowSimulationRunEndLog = {
	id?: string | null;
	type?: string | null;
	payload?: {
		reason?: string | null;
	} | null;
	createdAt?: string | null;
	seq?: number | null;
};

export type VoiceflowSimulationRunLog =
	| VoiceflowSimulationRunEndLog
	| VoiceflowSimulationRunTraceLog
	| VoiceflowSimulationRunActionLog;

export type VoiceflowSimulationRunTraceLog = {
	id?: string | null;
	type?: string | null;
	payload?: {
		type?: string | null;
		paths?: Array<VoiceflowTracePath> | null;
		defaultPath?: number | null;
		time?: number | null;
		turnID?: string | null;
		handleID?: string | null;
	} | null;
	createdAt?: string | null;
	seq?: number | null;
};

export type VoiceflowSimulationSettings = {
	launchEvent?: string | null;
	variableStates?: (string | Array<VoiceflowPersonaItem>) | null;
};

export type VoiceflowSimulationSimulationTurn = {
	id?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	updatedByID?: number | null;
	environmentID?: string | null;
	type?: string | null;
	payload?: VoiceflowSimulationSimulationTurnPayload | null;
	testOrder?: Array<string> | null;
	simulationID?: string | null;
};

export type VoiceflowSimulationSimulationTurnPayload = {
	scenario?: string | null;
	maxTurns?: number | null;
	variableStates?: (string | Array<VoiceflowPersonaItem>) | null;
	successCriteria?: string | null;
};

export type VoiceflowSimulationTurn =
	| VoiceflowUserSimulationTurn
	| VoiceflowAgentSimulationTurn
	| VoiceflowSimulationSimulationTurn;

export type VoiceflowSimulationTurnTest =
	| VoiceflowToolSimulationTurnTest
	| VoiceflowRoutingSimulationTurnTest
	| VoiceflowResponseSimulationTurnTest;

export type VoiceflowSimulationTurnTestJudgeEqual = {
	type?: string | null;
	value?: string | null;
};

export type VoiceflowSimulationTurnTestJudgeLLMEval = {
	type?: string | null;
	prompt?: string | null;
};

export type VoiceflowSimulationTurnTestResourceType = string;

export type VoiceflowSimulationTurnTestToolNativeKind = string;

export type VoiceflowSmartChunking = {
	/** When enabled, HTML is automatically converted to markdown to generate better chunks. */
	markdownConversion?: (boolean | string) | null;
	llmBasedChunks?: (boolean | string) | null;
	/** When enabled, an LLM will be used to generate a question based on the document context and specific chunk, then prepend it to the chunk. This enhances retrieval by aligning chunks with potential user queries. */
	llmGeneratedQ?: (boolean | string) | null;
	/** When enabled, an LLM summarizes and rewrites the content, removing unnecessary information and focusing on important parts to optimize for retrieval. Limited to 15 rows per table upload. */
	llmContentSummarization?: (boolean | string) | null;
	/** When enabled, an LLM generates a context summary based on the document and chunk context, and prepends it to each chunk. This improves retrieval by providing additional context to each chunk. Note: If both llmGeneratedQ and llmPrependContext are set to true, llmGeneratedQ takes precedence, and… */
	llmPrependContext?: (boolean | string) | null;
	/** When enabled, the whole document is stored as a single chunk, so retrieval returns it in full. Documents above the embedding model input limit (about 30,000 characters) are split into chunks as usual. Takes precedence over llmBasedChunks. */
	singleChunk?: (boolean | string) | null;
};

export type VoiceflowSonioxSTTLanguage = string;

export type VoiceflowSonioxSTTModel = string;

export type VoiceflowSonioxSTTSettings = {
	provider?: string | null;
	model?: VoiceflowSonioxSTTModel | null;
	maxEndpointDelayMS?: number | null;
	endpointSensitivity?: number | null;
	keyterms?: string | null;
	languages?: Array<VoiceflowSonioxSTTLanguage> | null;
};

export type VoiceflowSonioxVoiceSettings = {
	provider?: string | null;
	model?: string | null;
	voice?: string | null;
	language?: string | null;
};

/** A spoken response for voice channels, carrying the message text and optionally a synthesized audio source and voice name. */
export type VoiceflowSpeakTrace = {
	type?: string | null;
	paths?: Array<VoiceflowTracePath> | null;
	defaultPath?: number | null;
	time?: number | null;
	turnID?: string | null;
	handleID?: string | null;
	payload?: {
		ai?: boolean | null;
		message?: string | null;
		type?: VoiceflowTraceSpeakType | null;
		src?: string | null;
		voice?: string | null;
		isPrompt?: boolean | null;
	} | null;
};

export type VoiceflowStableAPIHeaderV2 = {
	/** The name of the HTTP header to send with the request. */
	key?: string | null;
	value?: VoiceflowToolInputReferenceString | null;
};

export type VoiceflowStableAPIQueryParameterV2 = {
	/** The name of the query parameter to append to the request URL. */
	key?: string | null;
	value?: VoiceflowToolInputReferenceString | null;
};

export type VoiceflowStableAPIToolBody =
	| VoiceflowStableAPIToolRawBody
	| VoiceflowStableAPIToolFormDataBody
	| VoiceflowStableAPIToolURLEncodedBody;

export type VoiceflowStableAPIToolExecuteOutput = {
	/** The HTTP status the endpoint returned. 408 when it did not answer within the tool's timeout or 18 seconds, whichever is shorter. */
	status?: number | null;
	/** The HTTP status text the endpoint returned. */
	statusText?: string | null;
	/** The response headers. Secret values read `[secret]`. */
	headers?: Record<string, string> | null;
	/** The response body, parsed as JSON when the endpoint returned JSON. Secret values read `[secret]`. */
	body?: VoiceflowJsonValue | null;
};

export type VoiceflowStableAPIToolExecuteResponse = {
	/** Whether the tool ran and reported no error. */
	success?: boolean | null;
	/** How long the run took, in milliseconds, measured by this API around the call. */
	latencyMs?: number | null;
	/** Why the run failed when `success` is false, otherwise null. Secret values read `[secret]`. */
	error?: string | null;
	/** Whether a returned payload was over 64 KB and was cut to its first 64 KB of JSON text, which then arrives as a string. */
	truncated?: boolean | null;
	/** What the endpoint returned. Null only when general-runtime did not answer in time. */
	output?: VoiceflowStableAPIToolExecuteOutput | null;
};

export type VoiceflowStableAPIToolFormDataBody = {
	type?: string | null;
	formData?: Array<VoiceflowStableAPIToolKeyValue> | null;
};

export type VoiceflowStableAPIToolKeyValue = {
	id?: string | null;
	key?: string | null;
	value?: VoiceflowToolInputReferenceString | null;
};

export type VoiceflowStableAPIToolListResponseV2 = {
	apiTools?: Array<VoiceflowStableAPIToolV2> | null;
	/** References this write kept as literal text instead of binding, each with the reason. The write still succeeded. */
	unresolvedReferences?: Array<VoiceflowStableUnresolvedReference> | null;
};

export type VoiceflowStableAPIToolRawBody = {
	type?: string | null;
	contentType?: VoiceflowAPIToolContentType | null;
	content?: VoiceflowToolInputReferenceString | null;
};

export type VoiceflowStableAPIToolReadListResponse = {
	apiTools?: Array<VoiceflowStableAPIToolV2> | null;
};

export type VoiceflowStableAPIToolReadResponse = {
	apiTool?: VoiceflowStableAPIToolV2 | null;
};

export type VoiceflowStableAPIToolResponseV2 = {
	apiTool?: VoiceflowStableAPIToolV2 | null;
	/** References this write kept as literal text instead of binding, each with the reason. The write still succeeded. */
	unresolvedReferences?: Array<VoiceflowStableUnresolvedReference> | null;
};

export type VoiceflowStableAPIToolSchemaReadResponse = {
	/** The inputs execute takes, one per input variable, sorted by name. Every one is a required string. A credential input usually gets its secret from the attachment's default; write that secret's name as {secret_name} in the value. */
	inputs?: Array<VoiceflowStableExecuteInput> | null;
};

export type VoiceflowStableAPIToolURLEncodedBody = {
	type?: string | null;
	params?: Array<VoiceflowStableAPIToolKeyValue> | null;
};

export type VoiceflowStableAPIToolV2 = {
	id?: string | null;
	name?: string | null;
	url?: VoiceflowToolInputReferenceString | null;
	body?: VoiceflowStableAPIToolBody | null;
	/** The URL of the image displayed for the API tool in the UI. */
	image?: string | null;
	headers?: Array<VoiceflowStableAPIHeaderV2> | null;
	settings?: VoiceflowAPIToolSettings | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	httpMethod?: VoiceflowAPIToolHTTPMethodType | null;
	/** A description of what the API tool does, used by the agent to decide when to call it. */
	description?: string | null;
	queryParameters?: Array<VoiceflowStableAPIQueryParameterV2> | null;
};

export type VoiceflowStableAPIToolVariableListResponseV2 = {
	variables?: Array<VoiceflowStableAPIToolVariableV2> | null;
};

export type VoiceflowStableAPIToolVariableResponseV2 = {
	variable?: VoiceflowStableAPIToolVariableV2 | null;
};

export type VoiceflowStableAPIToolVariableV2 = {
	id?: string | null;
	/** The name of the variable, referenced within the API tool request as {name}. A name outside letters, digits and underscores can never be referenced. */
	name?: string | null;
	/** The ID of the API tool this variable belongs to. */
	apiToolID?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	/** A description of the variable, used by the agent to determine what value to provide. */
	description?: string | null;
};

export type VoiceflowStableAgentInitializationWorkflowResponse = {
	/** The workflow that runs before the user's first turn, or null when none is set or this project has no initialization workflow setting. */
	workflowID?: string | null;
	/** That workflow's name. Null when none is set, or when the stored ID names a workflow that no longer exists. */
	name?: string | null;
};

export type VoiceflowStableAgentPronunciationPatchResponse = {
	/** A human-readable message confirming the update. */
	message?: string | null;
	/** How many new words the dictionary gained. */
	added?: number | null;
	/** How many stored words got the pronunciation this call sent. */
	replaced?: number | null;
	/** How many entries were deleted. */
	removed?: number | null;
	/** Words in `remove` the dictionary did not have. Nothing was deleted for them. */
	notFound?: Array<string> | null;
	/** How many entries the dictionary holds now. */
	totalEntries?: number | null;
};

export type VoiceflowStableAgentReadV2 = {
	llm?: {
		/** @deprecated Faster processing is set per model: use `serviceTier: 'priority'` in each model's settings. This project-level flag still applies to any model setting that leaves `serviceTier` unset. */
		priorityProcessing?: boolean | null;
		defaults?: {
			model?: VoiceflowAIModel | null;
			maxTokens?: number | null;
			temperature?: number | null;
			reasoningEffort?: VoiceflowAIReasoningEffort | null;
			/** The service tier to request from models that support it. `priority` is faster processing: faster responses at a higher credit cost. When unset, the deprecated project-level `priorityProcessing` setting applies. */
			serviceTier?: VoiceflowAIParamsServiceTier | null;
		} | null;
	} | null;
	prompt?: VoiceflowMarkdownText | null;
	/** Whether to append the default prompting guidelines to the global prompt. */
	includeGuidelines?: boolean | null;
	voice?: VoiceflowVersionSettingsVoice | null;
	/** Playbooks available for the agent to invoke. This list REPLACES the registry: send the complete list you want, or omit the field to leave routing untouched. An agent with no playbooks AND no workflows registered cannot run - the runtime fails the conversation - so never send an empty list unless… */
	playbooks?: Array<{
		condition?: VoiceflowStableExpressionCondition | null;
		description?: string | null;
		requiredVariables?: Array<VoiceflowCrewNodeDataRequiredVariable> | null;
		playbookID?: string | null;
	}> | null;
	/** Workflows available for the agent to invoke. This list REPLACES the registry: send the complete list you want, or omit the field to leave routing untouched. An agent with no workflows AND no playbooks registered cannot run, so never send an empty list unless `playbooks` still holds at least one. */
	workflows?: Array<{
		condition?: VoiceflowStableExpressionCondition | null;
		description?: string | null;
		requiredVariables?: Array<VoiceflowCrewNodeDataRequiredVariable> | null;
		workflowID?: string | null;
	}> | null;
	endTool?: VoiceflowStableEndTool | null;
	cardTool?: VoiceflowStableCardTool | null;
	buttonTool?: VoiceflowStableButtonTool | null;
	carouselTool?: VoiceflowStableCardTool | null;
	webSearchTool?: VoiceflowStableWebSearchTool | null;
	callForwardTool?: VoiceflowStableCallForwardTool | null;
	knowledgeBaseTool?: VoiceflowStableKnowledgeBaseTool | null;
	instructions?: VoiceflowMarkdownText | null;
	skipTurnTool?: VoiceflowAgentSkipTurnTool | null;
	/** The ordered list of path tool IDs that controls the order of the agent exit paths. */
	pathToolOrder?: Array<string> | null;
	/** How many lines the global prompt has. */
	promptLineCount?: number | null;
	/** How many lines the main agent's instructions have. */
	instructionsLineCount?: number | null;
};

export type VoiceflowStableAgentResponseV2 = {
	agent?: VoiceflowStableAgentReadV2 | null;
};

export type VoiceflowStableAgentVoicesPatchResponse = {
	/** A human-readable message confirming the update. */
	message?: string | null;
	/** Locales that got a language voice they did not have. */
	added?: Array<string> | null;
	/** Locales whose language voice changed. */
	replaced?: Array<string> | null;
	/** Locales whose language voice was deleted. */
	removed?: Array<string> | null;
	/** Locales in removeOverrides the agent had no language voice for. Nothing was deleted for them. */
	notFound?: Array<string> | null;
};

export type VoiceflowStableAnalyticsQueryAPIToolUsageResponse = {
	rows?: Array<{
		count?: number | null;
		apiToolID?: string | null;
		successCount?: number | null;
		averageLatencyMS?: number | null;
	}> | null;
};

export type VoiceflowStableAnalyticsQueryCallCountResponse = {
	rows?: Array<{
		count?: number | null;
		durationMS?: number | null;
		intervalStartDate?: (string & string) | null;
	}> | null;
};

export type VoiceflowStableAnalyticsQueryCallDurationResponse = {
	rows?: Array<{
		durationMS?: number | null;
		intervalStartDate?: (string & string) | null;
	}> | null;
};

export type VoiceflowStableAnalyticsQueryCategoryTokenUsageResponse = {
	rows?: Array<{
		usageCategory?: string | null;
		/** The tokens used, in raw usage units, not credits. */
		count?: number | null;
		intervalStartDate?: (string & string) | null;
		/** The tokens used, in credits, as the Usage page shows them. Copy this, not `count`, when you show a cost. */
		credits?: number | null;
	}> | null;
};

export type VoiceflowStableAnalyticsQueryDailyTokenUsageResponse = {
	rows?: Array<{
		intervalStartDate?: string | null;
		usageClass?: string | null;
		usageCategory?: string | null;
		model?: string | null;
		misclassified?: boolean | null;
		/** The tokens used, in raw usage units, not credits. */
		count?: number | null;
		/** The tokens used, in credits, as the Usage page shows them. Copy this, not `count`, when you show a cost. */
		credits?: number | null;
	}> | null;
};

export type VoiceflowStableAnalyticsQueryEntityTokenUsageResponse = {
	workspaces?: Array<{
		workspaceID?: string | null;
		/** The tokens used, in raw usage units, not credits. */
		count?: number | null;
		/** The tokens used, in credits, as the Usage page shows them. Copy this, not `count`, when you show a cost. */
		credits?: number | null;
	}> | null;
	/** The token usage broken down by project. */
	projects?: Array<{
		/** The ID of the project. */
		projectID?: string | null;
		/** The tokens used, in raw usage units, not credits. */
		count?: number | null;
		/** The tokens used, in credits, as the Usage page shows them. Copy this, not `count`, when you show a cost. */
		credits?: number | null;
	}> | null;
};

export type VoiceflowStableAnalyticsQueryFunctionUsageResponse = {
	rows?: Array<{
		count?: number | null;
		functionID?: string | null;
		successCount?: number | null;
		averageLatencyMS?: number | null;
	}> | null;
};

export type VoiceflowStableAnalyticsQueryIntegrationUsageResponse = {
	rows?: Array<{
		count?: number | null;
		integrationToolName?: string | null;
		successCount?: number | null;
		averageLatencyMS?: number | null;
	}> | null;
};

export type VoiceflowStableAnalyticsQueryIntentUsageResponse = {
	rows?: Array<{
		count?: number | null;
		intentID?: string | null;
	}> | null;
};

export type VoiceflowStableAnalyticsQueryKnowledgeBaseDocumentUsageResponse = {
	rows?: Array<{
		count?: number | null;
		documentID?: string | null;
	}> | null;
};

export type VoiceflowStableAnalyticsQueryMCPToolUsageResponse = {
	rows?: Array<{
		count?: number | null;
		mcpToolName?: string | null;
		successCount?: number | null;
		averageLatencyMS?: number | null;
	}> | null;
};

export type VoiceflowStableAnalyticsQueryObjectiveMetricsResponse = {
	/** Returned only when the assistant's objective is conversion. */
	conversion?: VoiceflowObjectiveMetrics | null;
	/** Returned only when the assistant's objective is resolution. */
	resolution?: VoiceflowObjectiveMetrics | null;
};

export type VoiceflowStableAnalyticsQueryOrganizationHourlyTokenUsageResponse =
	{
		usage?: {
			totalCount?: number | null;
			filteredCount?: number | null;
			totalCredits?: number | null;
			filteredCredits?: number | null;
			totalCostDollars?: number | null;
			filteredCostDollars?: number | null;
		} | null;
	};

export type VoiceflowStableAnalyticsQueryOrganizationTokenUsageResponse = {
	rows?: Array<{
		model?: string | null;
		/** The tokens used, in raw usage units, not credits. */
		count?: number | null;
		/** The tokens used, in credits, as the Usage page shows them. Copy this, not `count`, when you show a cost. */
		credits?: number | null;
	}> | null;
};

export type VoiceflowStableAnalyticsQueryPlaybookUsageResponse = {
	rows?: Array<{
		count?: number | null;
		successCount?: number | null;
		averageLatencyMS?: number | null;
		/** The ID of the playbook this usage row refers to. */
		playbookID?: string | null;
		/** The playbook's name, or the Main Agent's name for its row. null when the playbook no longer exists. */
		name?: string | null;
	}> | null;
};

export type VoiceflowStableAnalyticsQueryProjectHourlyTokenUsageResponse = {
	rows?: Array<{
		model?: string | null;
		usageCategory?: string | null;
		count?: number | null;
		credits?: number | null;
		costDollars?: number | null;
		intervalStartDate?: (string & string) | null;
	}> | null;
};

export type VoiceflowStableAnalyticsQueryProjectInteractionCountResponse = {
	rows?: Array<{
		count?: number | null;
		averageLatencyMS?: number | null;
		intervalStartDate?: (string & string) | null;
	}> | null;
};

export type VoiceflowStableAnalyticsQueryProjectTokenUsageResponse = {
	rows?: Array<{
		model?: string | null;
		/** The tokens used, in raw usage units, not credits. */
		count?: number | null;
		intervalStartDate?: (string & string) | null;
		/** The tokens used, in credits, as the Usage page shows them. Copy this, not `count`, when you show a cost. */
		credits?: number | null;
	}> | null;
};

export type VoiceflowStableAnalyticsQueryProjectTranscriptCostResponse = {
	rows?: Array<{
		intervalStartDate?: (string & string) | null;
		transcriptCount?: number | null;
		/** The total cost incurred by transcripts for this row, in raw usage units, not credits. */
		cost?: number | null;
		/** The cost in credits, as the Usage page shows it. Copy this, not `cost`, when you show a cost. */
		credits?: number | null;
	}> | null;
};

export type VoiceflowStableAnalyticsQueryProjectTranscriptCountResponse = {
	rows?: Array<{
		count?: number | null;
		intervalStartDate?: (string & string) | null;
	}> | null;
};

export type VoiceflowStableAnalyticsQueryPromptUsageResponse = {
	rows?: Array<{
		count?: number | null;
		promptID?: string | null;
		successCount?: number | null;
		averageLatencyMS?: number | null;
	}> | null;
};

export type VoiceflowStableAnalyticsQueryUniqueUsersResponse = {
	rows?: Array<{
		count?: number | null;
		intervalStartDate?: (string & string) | null;
	}> | null;
};

export type VoiceflowStableAnalyticsQueryWorkflowUsageResponse = {
	rows?: Array<{
		count?: number | null;
		/** The ID of the workflow this usage row refers to. */
		workflowID?: string | null;
	}> | null;
};

export type VoiceflowStableAnalyticsQueryWorkspaceInteractionCountResponse = {
	rows?: Array<{
		type?: string | null;
		count?: number | null;
	}> | null;
};

export type VoiceflowStableAnalyticsQueryWorkspaceTokenUsageResponse = {
	rows?: Array<{
		model?: string | null;
		/** The tokens used, in raw usage units, not credits. */
		count?: number | null;
		/** The tokens used, in credits, as the Usage page shows them. Copy this, not `count`, when you show a cost. */
		credits?: number | null;
	}> | null;
};

export type VoiceflowStableAnalyticsQueryWorkspaceTranscriptCountResponse = {
	rows?: Array<{
		count?: number | null;
		/** Whether the transcripts in this row came from the draft or published version of the environment. */
		version?: string | null;
		/** The ID of the project this row belongs to. */
		projectID?: string | null;
		/** The alias of the environment this row belongs to. */
		environmentAlias?: string | null;
	}> | null;
};

export type VoiceflowStableButtonTool = {
	enabled?: boolean | null;
	messages?: VoiceflowStableToolMessages | null;
	description?: string | null;
};

export type VoiceflowStableCallForwardTool = {
	enabled?: boolean | null;
	address?: VoiceflowVariableReferenceString | null;
	messages?: VoiceflowStableToolMessages | null;
	extension?: VoiceflowVariableReferenceString | null;
	toolSound?: VoiceflowToolNodeDataToolSound | null;
	description?: string | null;
	addressType?: VoiceflowCallForwardAddressType | null;
	callerIDPassthrough?: boolean | null;
};

export type VoiceflowStableCardTool = {
	enabled?: boolean | null;
	messages?: VoiceflowStableToolMessages | null;
	description?: string | null;
};

export type VoiceflowStableCatalogVoice = {
	provider?: VoiceflowStableCatalogVoiceProvider | null;
	/** The ID to pick the voice with. */
	voiceID?: string | null;
	name?: string | null;
	gender?: VoiceflowStableCatalogVoiceGender | null;
	accent?: string | null;
	/** The vendor's description, cut to 200 characters. */
	description?: string | null;
	/** The languages the voice is native in: a language and region where the catalog gives one ("en-IN"), else a language ("hi"). */
	nativeLanguages?: Array<string> | null;
	/** Other languages the voice can speak, as language codes. */
	otherLanguages?: Array<string> | null;
	/** The vendor recommends the voice for one of its languages. */
	featured?: boolean | null;
	/** A link to an audio sample, for the user to hear the voice: in the language asked for when the catalog has one, else in the voice's own language. */
	previewURL?: string | null;
};

/** How the vendor describes the voice. */
export type VoiceflowStableCatalogVoiceGender = string;

/** A TTS provider whose voices are in the voice catalog. */
export type VoiceflowStableCatalogVoiceProvider = string;

export type VoiceflowStableConditionAssertion = {
	key?: string | null;
	lhs?: VoiceflowConditionAssertionLhs | null;
	rhs?: VoiceflowVariableReferenceString | null;
	operation?: VoiceflowConditionOperation | null;
};

export type VoiceflowStableConversationScriptResponse = {
	/** The conversation user ID the script ran as, for reading its state afterwards. */
	userID?: string | null;
	/** The transcript this conversation is saved to, for reading its logs. Null when the runtime reported none, for example when the project does not save test conversations; then search transcripts with sessionID set to userID. */
	transcriptID?: string | null;
	/** When true, the script ran against a stale prototype. Compile the environment and run it again; do not treat these turns as proof the latest edits work. */
	needsRecompile?: boolean | null;
	/** The launch turn first, then one turn per message sent. */
	turns?: Array<VoiceflowStableConversationScriptTurn> | null;
	/** Steps that were not run, in the same form as user, because the conversation ended, a send failed, a button was not on offer, the runtime logged an error outside a tool or a fatal error, the credit limit was reached, or the caller stopped the script first. A failed tool or HTTP call does not stop… */
	notSent?: Array<string> | null;
};

export type VoiceflowStableConversationScriptToolCall = {
	/** The tool that ran: by the name the agent called it, or its own name when a workflow step ran it. */
	name?: string | null;
	/** The arguments the agent passed, as JSON, cut to 300 characters. {} when a workflow step ran the tool. */
	arguments?: string | null;
};

export type VoiceflowStableConversationScriptTurn = {
	/** The step run in this turn: the message sent, or "[button: <label>]" for a button press. Null for the launch turn that starts the conversation. */
	user?: string | null;
	/** The agent's replies in this turn, in order, at most 10, each cut to 1,000 characters. Buttons, cards and carousels come summarised, such as "[buttons: Yes | No]" or "[card: <title>]". */
	agent?: Array<string> | null;
	/** Who gave this turn's replies, in order, at most 10: an agent by name, such as "Main Agent", a playbook as "<name> (playbook)", or "workflow <name>" for a workflow step. Empty when the traces name no one. A reply from someone you did not expect means the routing did not work. */
	repliedBy?: Array<string> | null;
	/** The tools the agent called and the tools its workflow steps ran in this turn, at most 20. */
	toolCalls?: Array<VoiceflowStableConversationScriptToolCall> | null;
	/** The variables this turn set, changed or cleared, at most 30. Leaves out the variables that change every turn (vf_now, vf_time, timestamp, vf_memory, last_utterance, last_response, last_event, intent_confidence, _memory_). The launch turn lists the preset variables and the variables the launch… */
	variableChanges?: Array<VoiceflowStableConversationScriptVariableChange> | null;
	/** Errors, failed tool calls, HTTP failures and credit limits the runtime reported in this turn, at most 10, each cut to 300 characters. A failed tool carries the cause the runtime recorded, such as a missing input. */
	errors?: Array<string> | null;
	/** Every warning the runtime logged in this turn that is not an error, such as a transfer it ignored because the playbook's condition was not met, each cut to 300 characters. Past 10, the last entry says how many more there were; read them in the transcript's logs at level warn. A turn also says… */
	warnings?: Array<string> | null;
	/** True when the conversation ended in this turn. An End step ends the whole conversation, not only its workflow: nothing the user says after it is answered. */
	ended?: boolean | null;
	/** When ended is true, what ended the conversation: the End step with its step ID and workflow, and the reason the runtime gave. Null when the turn did not end. */
	endedBy?: string | null;
};

export type VoiceflowStableConversationScriptVariableChange = {
	name?: string | null;
	/** The value before the turn, as JSON cut to 200 characters. Null when it was not set; a null value is the string "null". */
	before?: string | null;
	/** The value after the turn, as JSON cut to 200 characters. Null when it is not set; a null value is the string "null". */
	after?: string | null;
};

export type VoiceflowStableConversationSendResponse = {
	traces?: Array<VoiceflowAnyTrace> | null;
	/** When true, this turn ran against a stale prototype. Compile the environment and send again; do not treat these traces as proof the latest edits work. */
	needsRecompile?: boolean | null;
};

export type VoiceflowStableConversationState = {
	/** The execution stack for the conversation, from root to innermost frame. */
	stack?: Array<{
		/** The ID of the node currently being executed in this stack frame. */
		nodeID?: string | null;
		/** The ID of the diagram this stack frame is executing. */
		diagramID?: string | null;
		/** The name of the diagram this stack frame is executing. */
		name?: string | null;
		/** Internal runtime storage scoped to this stack frame. */
		storage?: Record<string, VoiceflowJsonValue> | null;
		/** Variable values scoped to this stack frame. */
		variables?: Record<string, VoiceflowJsonValue> | null;
		commands?: Array<{
			type?: string | null;
		}> | null;
		/** Commands registered dynamically at runtime, keyed by command name. */
		dynamicCommands?: Record<
			string,
			{
				type?: string | null;
			}
		> | null;
	}> | null;
	/** Internal runtime storage persisted across turns of the session. */
	storage?: Record<string, VoiceflowJsonValue> | null;
	/** The current values of the agent variables for this session. */
	variables?: Record<string, VoiceflowJsonValue> | null;
};

export type VoiceflowStableConversationStateResponse = {
	state?: VoiceflowStableConversationState | null;
};

export type VoiceflowStableDeleteResponse = {
	/** A human-readable message confirming the deletion. */
	message?: string | null;
};

export type VoiceflowStableDocument = {
	id?: string | null;
	data?: VoiceflowKBDocumentData | null;
	status?: VoiceflowKBDocumentStatus | null;
	smartChunking?: VoiceflowSmartChunking | null;
	/** The ID of the Knowledge Base folder the document is filed under, or null when it sits at the top level. */
	folderID?: string | null;
};

export type VoiceflowStableDocumentChange = {
	/** When the change was recorded. */
	date?: string | null;
	/** `added` and `removed`: a sitemap sync added the page or dropped it. `updated`: a refresh found the page text changed. */
	type?: VoiceflowKnowledgeBaseDocumentChangeType | null;
	/** The changed document. A removed document no longer exists. */
	documentID?: string | null;
	/** The page URL at the time of the change. */
	url?: string | null;
	/** The sitemap document the page belongs to, or null for a URL document added on its own. */
	sitemapDocumentID?: string | null;
};

export type VoiceflowStableDocumentChangeListResponse = {
	/** Newest first. */
	changes?: Array<VoiceflowStableDocumentChange> | null;
	/** Present when more changes follow. Send it as cursor. */
	nextCursor?: string | null;
};

export type VoiceflowStableDocumentDetails = {
	id?: string | null;
	data?: VoiceflowKBDocumentData | null;
	status?: VoiceflowKBDocumentStatus | null;
	smartChunking?: VoiceflowSmartChunking | null;
	/** The ID of the Knowledge Base folder the document is filed under, or null when it sits at the top level. */
	folderID?: string | null;
	chunks?: Array<VoiceflowKBDocumentChunk> | null;
	/** Metadata tags attached to the document, used to filter knowledge base retrieval at runtime. */
	metadata?: Array<{
		/** The name of the metadata field. */
		key?: string | null;
		/** The values assigned to this metadata field. */
		values?: Array<string> | null;
	}> | null;
};

export type VoiceflowStableDocumentDetailsResponse = {
	document?: VoiceflowStableDocumentDetails | null;
};

export type VoiceflowStableDocumentFolder = {
	id?: string | null;
	/** The name of the folder. */
	name?: string | null;
	/** The ID of the folder this folder is nested in, or null for a top-level folder. */
	parentID?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

export type VoiceflowStableDocumentFolderListResponse = {
	folders?: Array<VoiceflowStableDocumentFolder> | null;
};

export type VoiceflowStableDocumentFolderResponse = {
	folder?: VoiceflowStableDocumentFolder | null;
};

export type VoiceflowStableDocumentListResponse = {
	documents?: Array<VoiceflowStableDocument> | null;
};

export type VoiceflowStableDocumentResponse = {
	document?: VoiceflowStableDocument | null;
};

export type VoiceflowStableDocumentSitemapCreateResponse = {
	documents?: Array<VoiceflowStableDocument> | null;
	/** How many documents the import produced, counting reused ones. */
	total?: number | null;
	/** How many valid URLs the `exclude` patterns removed. Zero when no patterns were given. */
	excluded?: number | null;
	/** How many entries the sitemap listed that are not usable URLs and were skipped. */
	dropped?: number | null;
};

export type VoiceflowStableDocumentSitemapPreviewResponse = {
	/** The URLs that would be imported, in sitemap order, capped at `limit` entries. */
	urls?: Array<string> | null;
	/** How many URLs the sitemap yields once `exclude` is applied, before the cap. */
	total?: number | null;
	/** The most URL documents this plan allows in a single import. */
	limit?: number | null;
	/** True when `total` is above `limit`, meaning `urls` is only part of what the sitemap holds. */
	truncated?: boolean | null;
	/** How many valid URLs the `exclude` patterns removed. Zero when no patterns were given. */
	excluded?: number | null;
	/** How many entries the sitemap listed that are not usable URLs and were skipped. */
	dropped?: number | null;
};

export type VoiceflowStableEndTool = {
	enabled?: boolean | null;
	messages?: VoiceflowStableToolMessages | null;
	toolSound?: VoiceflowToolNodeDataToolSound | null;
	description?: string | null;
};

export type VoiceflowStableEnvironment = {
	name?: string | null;
	/** The URL-safe alias that identifies the environment (e.g. `main`). */
	alias?: string | null;
	/** Whether this is the main (default) environment of the project. */
	isMain?: boolean | null;
	releases?: Array<{
		name?: string | null;
		/** The ID of the backup that snapshots the environment for this release. */
		backupID?: number | null;
		createdAt?: string | null;
		/** An optional description of what changed in this release. */
		description?: string | null;
		/** Whether the release was created automatically by the system rather than published manually. */
		autogenerated?: boolean | null;
	}> | null;
	createdAt?: string | null;
	/** The percentage of live traffic (0-100) currently routed to this environment. */
	trafficPercentage?: number | null;
};

/** One list per check. Each entry names the function, agent or tool it is about and says why. */
export type VoiceflowStableEnvironmentAuditReport = {
	phase1VarSetters?: Record<
		string,
		Array<{
			function?: string | null;
			agent?: string | null;
			output?: string | null;
		}>
	> | null;
	phase2OrphanDefaults?: Array<{
		toolID?: string | null;
		function?: string | null;
		agent?: string | null;
		input?: string | null;
		defaultVar?: string | null;
		note?: string | null;
	}> | null;
	phase3ShouldFulfillWithCanonicalSource?: Array<{
		toolID?: string | null;
		function?: string | null;
		agent?: string | null;
		input?: string | null;
		suggestedDefaultVar?: string | null;
		note?: string | null;
	}> | null;
	phase4UncapturedOutputs?: Array<{
		function?: string | null;
		output?: string | null;
		toolCount?: number | null;
		note?: string | null;
	}> | null;
	phase5MalformedWiring?: Array<{
		toolID?: string | null;
		function?: string | null;
		agent?: string | null;
		input?: string | null;
		issue?: string | null;
		current?: string | null;
		shouldBe?: string | null;
	}> | null;
	phase6SuggestedCaptures?: Array<{
		function?: string | null;
		output?: string | null;
		suggestedVar?: string | null;
		currentCapturesTo?: Array<string> | null;
		note?: string | null;
	}> | null;
	phase7SideEffectOnly?: Array<{
		function?: string | null;
		agents?: Array<string> | null;
		note?: string | null;
	}> | null;
	phase8OrphanFunctions?: Array<{
		function?: string | null;
		inputCount?: number | null;
		outputCount?: number | null;
		note?: string | null;
	}> | null;
	phase9ArgsSecretsReads?: Array<{
		function?: string | null;
		attachments?: Array<{
			agent?: string | null;
			toolID?: string | null;
		}> | null;
		note?: string | null;
	}> | null;
	phase10EmptyToolDescriptions?: Array<{
		toolID?: string | null;
		function?: string | null;
		agent?: string | null;
		note?: string | null;
	}> | null;
};

export type VoiceflowStableEnvironmentAuditResponse = {
	audit?: VoiceflowStableEnvironmentAuditReport | null;
};

export type VoiceflowStableEnvironmentCompileResponse = {
	/** A human-readable message confirming the update. */
	message?: string | null;
	/** How long the compilation took, in milliseconds. */
	durationMs?: number | null;
};

export type VoiceflowStableEnvironmentDiffChange = string;

export type VoiceflowStableEnvironmentDiffReport = {
	created?: number | null;
	updated?: number | null;
	deleted?: number | null;
	/** The changed resources. Capped; `truncated` says when the list was cut. The three counts are always exact. */
	resources?: Array<VoiceflowStableEnvironmentDiffResource> | null;
	truncated?: boolean | null;
};

export type VoiceflowStableEnvironmentDiffResource = {
	type?: string | null;
	id?: string | null;
	name?: string | null;
	change?: VoiceflowStableEnvironmentDiffChange | null;
};

export type VoiceflowStableEnvironmentDiffResponse = {
	diff?: VoiceflowStableEnvironmentDiffReport | null;
};

/** A full export of the environment. Rich text is rendered as a string, with {name} for a variable, entity or secret reference and `name` for a tool, playbook or workflow reference. A chat-text leaf (a tool message example, a card or attachment description, a static no-match or no-reply prompt)… */
export type VoiceflowStableEnvironmentExportResponseV2 =
	VoiceflowStableExportAssistantExportDataV2;

export type VoiceflowStableEnvironmentListResponse = {
	environments?: Array<VoiceflowStableEnvironment> | null;
};

export type VoiceflowStableEnvironmentMergeResponse = {
	sourceEnvironment?: VoiceflowStableEnvironment | null;
	targetEnvironment?: VoiceflowStableEnvironment | null;
	targetRelease?: {
		name?: string | null;
		/** The ID of the backup that snapshots the environment for this release. */
		backupID?: number | null;
		createdAt?: string | null;
		/** An optional description of what changed in this release. */
		description?: string | null;
		/** Whether the release was created automatically by the system rather than published manually. */
		autogenerated?: boolean | null;
	} | null;
};

export type VoiceflowStableEnvironmentPublishResponse = {
	environment?: VoiceflowStableEnvironment | null;
	release?: {
		name?: string | null;
		/** The ID of the backup that snapshots the environment for this release. */
		backupID?: number | null;
		createdAt?: string | null;
		/** An optional description of what changed in this release. */
		description?: string | null;
		/** Whether the release was created automatically by the system rather than published manually. */
		autogenerated?: boolean | null;
	} | null;
};

export type VoiceflowStableEnvironmentResponse = {
	environment?: VoiceflowStableEnvironment | null;
};

export type VoiceflowStableEnvironmentSearchTextReadResponse = {
	hits?: Array<VoiceflowStableSearchTextHit> | null;
	/** Matches in everything searched, not only this page. */
	totalMatches?: number | null;
	/** Matching lines per resource type, in everything searched. */
	byResourceType?: Record<string, number> | null;
	hasMore?: boolean | null;
	nextOffset?: number | null;
	/** Present when the search did not read everything: it stopped at its time limit, or a regular expression read only the first 1,000 characters of a longer line. The counts cover only what it read. */
	incomplete?: boolean | null;
	/** What this search never reads. */
	notSearched?: Array<string> | null;
};

export type VoiceflowStableEvaluation = {
	id?: string | null;
	name?: string | null;
	/** The criteria the evaluator uses to judge a transcript. */
	prompt?: string | null;
	/** Whether this is a built-in default evaluation. */
	default?: boolean | null;
	/** Whether this evaluation runs automatically against new transcripts. */
	enabled?: boolean | null;
	/** The ID of the project this evaluation belongs to. */
	projectID?: string | null;
	settings?: VoiceflowAgentSettings | null;
	/** The average LLM cost incurred each time this evaluation runs. */
	averageCost?: number | null;
	/** A human-readable description of what this evaluation measures. */
	description?: string | null;
} & (
	| {
			/** Identifies an evaluation that produces a true/false result. */
			type?: string | null;
			/** The criteria describing when the evaluator should return `true`. */
			truePrompt?: string | null;
			/** The criteria describing when the evaluator should return `false`. */
			falsePrompt?: string | null;
	  }
	| {
			/** Identifies an evaluation that produces a numeric score. */
			type?: string | null;
			/** The lowest score the evaluator can assign. */
			minimumValue?: number | null;
			/** The highest score the evaluator can assign. */
			maximumValue?: number | null;
			/** The criteria describing what warrants the `minimumValue` score. */
			minimumPrompt?: string | null;
			/** The criteria describing what warrants the `maximumValue` score. */
			maximumPrompt?: string | null;
	  }
	| {
			/** Identifies an evaluation that produces a free-form text result. */
			type?: string | null;
	  }
	| {
			/** Identifies an evaluation that selects one of a predefined set of options. */
			type?: string | null;
			options?: Array<{
				/** The value assigned to the evaluation result when this option is selected. */
				value?: string | null;
				/** The criteria describing when the evaluator should select this option. */
				prompt?: string | null;
				/** Whether this option is available for the evaluator to select. */
				included?: boolean | null;
				/** The color used to display this option in the Voiceflow UI. */
				color?: string | null;
			}> | null;
	  }
);

export type VoiceflowStableEvaluationListResponseV2 = {
	evaluations?: Array<VoiceflowStableEvaluationSummary> | null;
};

export type VoiceflowStableEvaluationQueueRunsResponse = {
	/** Evaluation runs queued across all transcripts. */
	evaluationCount?: number | null;
	/** Transcripts queued for at least one evaluation. Lower than the number sent when some were skipped: another project, not ended yet, or expired. */
	transcriptCount?: number | null;
	/** Set when the evaluation quota made the queue skip transcripts; it names them. */
	warning?: {
		type?: string | null;
		message?: string | null;
		skippedTranscriptIDs?: Array<string> | null;
	} | null;
};

export type VoiceflowStableEvaluationResponse = {
	evaluation?: VoiceflowStableEvaluation | null;
};

export type VoiceflowStableEvaluationResult = {
	/** The LLM cost incurred by this evaluation run. */
	cost?: number | null;
	/** The result produced by the evaluator; its type matches the evaluation `type`. */
	value?: (boolean | number | string) | null;
	/** The evaluator's explanation for the returned `value`. */
	reason?: string | null;
	/** The ID of the transcript that was evaluated. */
	transcriptID?: string | null;
	/** The ID of the evaluation that was run. */
	evaluationID?: string | null;
};

export type VoiceflowStableEvaluationRunResponse = {
	result?: VoiceflowStableEvaluationResult | null;
};

export type VoiceflowStableEvaluationSummary = {
	id?: string | null;
	name?: string | null;
	type?: string | null;
	/** Whether this evaluation runs automatically against new transcripts. */
	enabled?: boolean | null;
	/** Whether this is a built-in default evaluation. */
	default?: boolean | null;
	/** A human-readable description of what this evaluation measures. */
	description?: string | null;
};

export type VoiceflowStableEvent = {
	id?: string | null;
	/** The display name of the event, unique within the environment ignoring case. */
	name?: string | null;
	/** The name a client sends to trigger the event, as payload.event.name of an `event` request. Unique within the environment. */
	requestName?: string | null;
	/** What the event is for. Null when none was written. */
	description?: string | null;
	/** What the agent does when the event arrives. Null on an event created before this setting existed. */
	goesTo?: VoiceflowStableEventGoesTo | null;
	/** The workflow the event runs when goesTo is `flow`, as a workflow ID from voiceflow_workflow.list. */
	workflowID?: string | null;
	/** True for an event Voiceflow manages. A system event cannot be deleted. */
	isSystem?: boolean | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

/** What the agent does when the event arrives. `flow` runs the workflow named by workflowID. `global_agent` hands the conversation back to the agent to decide what to do next, and is only valid in an agent project. `continue` carries on the conversation where it was, for an event that only updates… */
export type VoiceflowStableEventGoesTo = string;

export type VoiceflowStableEventListResponse = {
	events?: Array<VoiceflowStableEvent> | null;
};

export type VoiceflowStableEventReadResponse = {
	event?: VoiceflowStableEvent | null;
};

export type VoiceflowStableEventResponse = {
	event?: VoiceflowStableEvent | null;
};

export type VoiceflowStableExecuteInput = {
	/** The input name, used as its key in `inputs` when executing. */
	name?: string | null;
	/** The JSON type the value must have, such as `string`, `number` or `boolean`. Always `string` for a function or an API tool, and `any` when an MCP tool does not say. */
	type?: string | null;
	/** Whether execute needs a value for this input. */
	required?: boolean | null;
	/** What the input holds, as the tool describes it. */
	description?: string | null;
};

export type VoiceflowStableExportAPITool = {
	id?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	updatedByID?: number | null;
	assistantID?: string | null;
	environmentID?: string | null;
	name?: string | null;
	folderID?: string | null;
	createdByID?: number | null;
	url?: VoiceflowExportTextString | null;
	body?: VoiceflowStableExportAPIToolBody | null;
	image?: string | null;
	headers?: Array<VoiceflowStableExportAPIToolKeyValue> | null;
	httpMethod?: VoiceflowAPIToolHTTPMethodType | null;
	description?: string | null;
	queryParameters?: Array<VoiceflowStableExportAPIToolKeyValue> | null;
	settings?: VoiceflowAPIToolSettings | null;
};

export type VoiceflowStableExportAPIToolBody =
	| VoiceflowStableExportAPIToolRawBody
	| VoiceflowStableExportAPIToolFormDataBody
	| VoiceflowStableExportAPIToolURLEncodedBody;

export type VoiceflowStableExportAPIToolFormDataBody = {
	type?: string | null;
	formData?: Array<VoiceflowStableExportAPIToolKeyValue> | null;
};

export type VoiceflowStableExportAPIToolKeyValue = {
	id?: string | null;
	key?: string | null;
	value?: VoiceflowExportTextString | null;
};

export type VoiceflowStableExportAPIToolRawBody = {
	type?: string | null;
	contentType?: VoiceflowAPIToolContentType | null;
	content?: VoiceflowExportTextString | null;
};

export type VoiceflowStableExportAPIToolURLEncodedBody = {
	type?: string | null;
	params?: Array<VoiceflowStableExportAPIToolKeyValue> | null;
};

export type VoiceflowStableExportAgent = {
	id?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	updatedByID?: number | null;
	assistantID?: string | null;
	environmentID?: string | null;
	name?: string | null;
	folderID?: string | null;
	createdByID?: number | null;
	endTool?: VoiceflowStableExportAgentEndTool | null;
	settings?: VoiceflowAgentSettings | null;
	cardTool?: VoiceflowStableExportAgentCardTool | null;
	isOperator?: boolean | null;
	buttonTool?: VoiceflowStableExportAgentButtonTool | null;
	description?: string | null;
	instructions?: VoiceflowExportTextString | null;
	skipTurnTool?: VoiceflowAgentSkipTurnTool | null;
	carouselTool?: VoiceflowStableExportAgentCardTool | null;
	pathToolOrder?: Array<string> | null;
	webSearchTool?: VoiceflowStableExportAgentWebSearchTool | null;
	callForwardTool?: VoiceflowStableExportAgentCallForwardTool | null;
	knowledgeBaseTool?: VoiceflowStableExportAgentKnowledgeBaseTool | null;
};

export type VoiceflowStableExportAgentAPITool = {
	id?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	updatedByID?: number | null;
	assistantID?: string | null;
	environmentID?: string | null;
	apiToolID?: string | null;
	description?: string | null;
	inputVariables?: Record<
		string,
		VoiceflowStableExportToolNodeDataAPIInputVariable
	> | null;
	captureResponse?: Record<
		string,
		VoiceflowToolNodeDataAPICaptureResponse
	> | null;
	toolSound?: VoiceflowToolNodeDataToolSound | null;
	agentID?: string | null;
	messages?: VoiceflowStableExportAgentToolMessages | null;
	asyncExecution?: boolean | null;
	captureInputVariables?: Record<
		string,
		VoiceflowAgentToolCaptureInputVariable
	> | null;
};

export type VoiceflowStableExportAgentButtonTool = {
	enabled?: boolean | null;
	messages?: VoiceflowStableExportAgentToolMessages | null;
	description?: string | null;
};

export type VoiceflowStableExportAgentCallForwardTool = {
	enabled?: boolean | null;
	address?: VoiceflowExportTextString | null;
	messages?: VoiceflowStableExportAgentToolMessages | null;
	extension?: VoiceflowExportTextString | null;
	toolSound?: VoiceflowToolNodeDataToolSound | null;
	description?: string | null;
	addressType?: VoiceflowCallForwardAddressType | null;
	callerIDPassthrough?: boolean | null;
};

export type VoiceflowStableExportAgentCardTool = {
	enabled?: boolean | null;
	messages?: VoiceflowStableExportAgentToolMessages | null;
	description?: string | null;
};

export type VoiceflowStableExportAgentEndTool = {
	enabled?: boolean | null;
	messages?: VoiceflowStableExportAgentToolMessages | null;
	toolSound?: VoiceflowToolNodeDataToolSound | null;
	description?: string | null;
};

export type VoiceflowStableExportAgentFunctionTool = {
	id?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	updatedByID?: number | null;
	assistantID?: string | null;
	environmentID?: string | null;
	functionID?: string | null;
	description?: string | null;
	inputVariables?: Record<
		string,
		VoiceflowStableExportToolNodeDataFunctionInputVariable
	> | null;
	captureResponse?: Record<
		string,
		VoiceflowToolNodeDataFunctionCaptureResponse
	> | null;
	toolSound?: VoiceflowToolNodeDataToolSound | null;
	agentID?: string | null;
	messages?: VoiceflowStableExportAgentToolMessages | null;
	asyncExecution?: boolean | null;
	captureInputVariables?: Record<
		string,
		VoiceflowAgentToolCaptureInputVariable
	> | null;
};

export type VoiceflowStableExportAgentIntegrationTool = {
	id?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	updatedByID?: number | null;
	assistantID?: string | null;
	environmentID?: string | null;
	description?: string | null;
	inputVariables?: Record<
		string,
		VoiceflowStableExportToolNodeDataIntegrationStoredInputVariable
	> | null;
	captureResponse?: Record<
		string,
		VoiceflowToolNodeDataIntegrationCaptureResponse
	> | null;
	integrationToolID?: string | null;
	toolSound?: VoiceflowToolNodeDataToolSound | null;
	agentID?: string | null;
	messages?: VoiceflowStableExportAgentToolMessages | null;
	captureInputVariables?: Record<
		string,
		VoiceflowAgentToolCaptureInputVariable
	> | null;
	extendedInputVariables?: Record<
		string,
		VoiceflowToolExtendedInputVariable
	> | null;
	extendedInputSchema?: Record<string, VoiceflowJsonValue> | null;
};

export type VoiceflowStableExportAgentKnowledgeBaseMetadataKeyFilter = {
	description?: string | null;
	defaultValue?: VoiceflowExportTextString | null;
	key?: string | null;
};

export type VoiceflowStableExportAgentKnowledgeBaseTool = {
	query?: VoiceflowExportTextString | null;
	enabled?: boolean | null;
	filters?: Array<VoiceflowStableExportAgentKnowledgeBaseMetadataKeyFilter> | null;
	messages?: VoiceflowStableExportAgentToolMessages | null;
	toolSound?: VoiceflowToolNodeDataToolSound | null;
	chunkLimit?: number | null;
	description?: string | null;
	queryMode?: VoiceflowAgentKnowledgeBaseToolQueryMode | null;
	sourceUrlsCount?: number | null;
};

export type VoiceflowStableExportAgentMcpIntegrationTool = {
	id?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	updatedByID?: number | null;
	assistantID?: string | null;
	environmentID?: string | null;
	description?: string | null;
	inputVariables?: Record<
		string,
		VoiceflowStableExportToolNodeDataMcpIntegrationInputVariable
	> | null;
	captureResponse?: Record<
		string,
		VoiceflowToolNodeDataMcpIntegrationCaptureResponse
	> | null;
	mcpIntegrationToolID?: string | null;
	toolSound?: VoiceflowToolNodeDataToolSound | null;
	agentID?: string | null;
	messages?: VoiceflowStableExportAgentToolMessages | null;
	captureInputVariables?: Record<
		string,
		VoiceflowAgentToolCaptureInputVariable
	> | null;
};

export type VoiceflowStableExportAgentPathTool = {
	id?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	updatedByID?: number | null;
	assistantID?: string | null;
	environmentID?: string | null;
	name?: string | null;
	agentID?: string | null;
	description?: string | null;
	variableOrder?: Array<string> | null;
	messages?: VoiceflowStableExportAgentToolMessages | null;
};

export type VoiceflowStableExportAgentToolMessages = {
	generative?: {
		delay?: VoiceflowStableExportToolMessageGenerative | null;
		failure?: VoiceflowStableExportToolMessageGenerative | null;
		execution?: VoiceflowStableExportToolMessageGenerative | null;
		completion?: VoiceflowStableExportToolMessageGenerative | null;
	} | null;
	delayMessageID?: string | null;
	failureMessageID?: string | null;
	executionMessageID?: string | null;
	completionMessageID?: string | null;
	delayMessageSeconds?: number | null;
};

export type VoiceflowStableExportAgentWebSearchTool = {
	enabled?: boolean | null;
	messages?: VoiceflowStableExportAgentToolMessages | null;
	toolSound?: VoiceflowToolNodeDataToolSound | null;
	description?: string | null;
	allowedDomains?: Array<string> | null;
	sourceUrlsCount?: number | null;
};

export type VoiceflowStableExportAnyAttachment =
	| VoiceflowStableExportCardAttachment
	| VoiceflowStableExportMediaAttachment;

export type VoiceflowStableExportAssistantExportDataV2 = {
	secrets?: Array<VoiceflowSecret> | null;
	project?: VoiceflowProject | null;
	_version?: string | null;
	programs?: Record<string, VoiceflowProgram> | null;
	assistant?: VoiceflowAssistant | null;
	variableStates?: Array<VoiceflowVariableState> | null;
	transcriptEvaluations?: Array<
		| {
				/** Name of the evaluation. */
				name?: string | null;
				/** Description of the evaluation. */
				description?: string | null;
				/** When enabled, evaluations will be run on every new transcript. */
				enabled?: boolean | null;
				/** This prompt describes how the LLM should apply this evaluation. */
				prompt?: string | null;
				/** The model settings passed when invoking this evaluation. */
				settings?: VoiceflowTranscriptEvaluationSettings | null;
				/** Which transcripts this evaluation runs on automatically, by the publish state of their version. */
				runScope?: VoiceflowTranscriptEvaluationRunScope | null;
				/** The type of binary evaluations. */
				type?: string | null;
				/** This prompt describes which transcripts should evaluate as 'true'. */
				truePrompt?: string | null;
				/** This prompt describes which transcripts should evaluate as 'false'. */
				falsePrompt?: string | null;
				systemTag?: string | null;
				id?: string | null;
				default?: boolean | null;
		  }
		| {
				/** Name of the evaluation. */
				name?: string | null;
				/** Description of the evaluation. */
				description?: string | null;
				/** When enabled, evaluations will be run on every new transcript. */
				enabled?: boolean | null;
				/** This prompt describes how the LLM should apply this evaluation. */
				prompt?: string | null;
				/** The model settings passed when invoking this evaluation. */
				settings?: VoiceflowTranscriptEvaluationSettings | null;
				/** Which transcripts this evaluation runs on automatically, by the publish state of their version. */
				runScope?: VoiceflowTranscriptEvaluationRunScope | null;
				/** The type of rating evaluations. */
				type?: string | null;
				/** The lowest rating that can be applied. */
				minimumValue?: number | null;
				/** This prompt describes which transcripts should receive lower ratings. */
				minimumPrompt?: string | null;
				/** The highest rating that can be applied. */
				maximumValue?: number | null;
				/** This prompt describes which transcripts should receive higher ratings. */
				maximumPrompt?: string | null;
				systemTag?: string | null;
				id?: string | null;
				default?: boolean | null;
		  }
		| {
				/** Name of the evaluation. */
				name?: string | null;
				/** Description of the evaluation. */
				description?: string | null;
				/** When enabled, evaluations will be run on every new transcript. */
				enabled?: boolean | null;
				/** This prompt describes how the LLM should apply this evaluation. */
				prompt?: string | null;
				/** The model settings passed when invoking this evaluation. */
				settings?: VoiceflowTranscriptEvaluationSettings | null;
				/** Which transcripts this evaluation runs on automatically, by the publish state of their version. */
				runScope?: VoiceflowTranscriptEvaluationRunScope | null;
				/** The type of text evaluations. */
				type?: string | null;
				systemTag?: string | null;
				id?: string | null;
				default?: boolean | null;
		  }
		| {
				/** Name of the evaluation. */
				name?: string | null;
				/** Description of the evaluation. */
				description?: string | null;
				/** When enabled, evaluations will be run on every new transcript. */
				enabled?: boolean | null;
				/** This prompt describes how the LLM should apply this evaluation. */
				prompt?: string | null;
				/** The model settings passed when invoking this evaluation. */
				settings?: VoiceflowTranscriptEvaluationSettings | null;
				/** Which transcripts this evaluation runs on automatically, by the publish state of their version. */
				runScope?: VoiceflowTranscriptEvaluationRunScope | null;
				/** The type of options evaluations. */
				type?: string | null;
				/** The options that should be evaluated for. */
				options?: Array<VoiceflowTranscriptEvaluationOptionSchema> | null;
				systemTag?: string | null;
				id?: string | null;
				default?: boolean | null;
		  }
	> | null;
	version?: VoiceflowStableExportVersion | null;
	diagrams?: Record<string, VoiceflowStableExportDiagram> | null;
	intents?: Array<VoiceflowIntent> | null;
	utterances?: Array<VoiceflowStableExportUtterance> | null;
	requiredEntities?: Array<VoiceflowRequiredEntity> | null;
	functions?: Array<VoiceflowFunction> | null;
	functionPaths?: Array<VoiceflowFunctionPath> | null;
	functionVariables?: Array<VoiceflowFunctionVariable> | null;
	flows?: Array<VoiceflowFlow> | null;
	agents?: Array<VoiceflowStableExportAgent> | null;
	agentAPITools?: Array<VoiceflowStableExportAgentAPITool> | null;
	agentFlowTools?: Array<VoiceflowAgentFlowTool> | null;
	agentPathTools?: Array<VoiceflowStableExportAgentPathTool> | null;
	agentFunctionTools?: Array<VoiceflowStableExportAgentFunctionTool> | null;
	agentIntegrationTools?: Array<VoiceflowStableExportAgentIntegrationTool> | null;
	agentFlowToolVariables?: Array<VoiceflowAgentFlowToolVariable> | null;
	agentPathToolVariables?: Array<VoiceflowAgentPathToolVariable> | null;
	agentMcpIntegrationTools?: Array<VoiceflowStableExportAgentMcpIntegrationTool> | null;
	events?: Array<VoiceflowEvent> | null;
	entities?: Array<VoiceflowEntity> | null;
	entityVariants?: Array<VoiceflowEntityVariant> | null;
	folders?: Array<VoiceflowFolder> | null;
	apiTools?: Array<VoiceflowStableExportAPITool> | null;
	apiToolInputVariables?: Array<VoiceflowAPIToolInputVariable> | null;
	simulations?: Array<VoiceflowSimulation> | null;
	simulationTurns?: Array<VoiceflowSimulationTurn> | null;
	simulationTurnTests?: Array<VoiceflowSimulationTurnTest> | null;
	variables?: Array<VoiceflowVariable> | null;
	workflows?: Array<VoiceflowWorkflow> | null;
	attachments?: Array<VoiceflowStableExportAnyAttachment> | null;
	cardButtons?: Array<VoiceflowStableExportCardButton> | null;
	integrationTools?: Array<VoiceflowIntegrationTool> | null;
	mcpIntegrationTools?: Array<VoiceflowMcpIntegrationTool> | null;
	mcpServers?: Array<{
		id?: string | null;
		createdAt?: string | null;
		updatedAt?: string | null;
		updatedByID?: number | null;
		assistantID?: string | null;
		environmentID?: string | null;
		name?: string | null;
		folderID?: string | null;
		createdByID?: number | null;
		image?: string | null;
		description?: string | null;
		specification?: VoiceflowMcpServerSpecification | null;
		url?: VoiceflowExportTextString | null;
		headers?: Array<VoiceflowStableExportMcpServerHeaderEntry> | null;
		authType?: VoiceflowMcpServerAuthType | null;
		oauthMetadata?: VoiceflowMcpServerOAuthMetadata | null;
	}> | null;
	mcpServerTools?: Array<VoiceflowMcpServerTool> | null;
	personas?: Array<VoiceflowPersona> | null;
	kbDocumentVersions?: Array<VoiceflowKBDocumentVersionBackup> | null;
	kbSettings?: VoiceflowKBSettingsBackup | null;
	kbDocumentMetadataM2M?: Array<VoiceflowKBDocumentMetadataM2MBackup> | null;
	messages?: Array<VoiceflowStableMessage> | null;
	prompts?: Array<VoiceflowStablePrompt> | null;
};

export type VoiceflowStableExportCardAttachment = {
	id?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	updatedByID?: number | null;
	assistantID?: string | null;
	environmentID?: string | null;
	type?: string | null;
	title?: VoiceflowExportTextString | null;
	mediaID?: string | null;
	description?: VoiceflowExportTextString | null;
	buttonOrder?: Array<string> | null;
};

export type VoiceflowStableExportCardButton = {
	id?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	updatedByID?: number | null;
	assistantID?: string | null;
	environmentID?: string | null;
	label?: VoiceflowExportTextString | null;
	cardID?: string | null;
};

export type VoiceflowStableExportCompiledAgent = {
	settings?: VoiceflowAgentSettings | null;
	isOperator?: boolean | null;
	description?: string | null;
	skipTurnTool?: VoiceflowCompiledAgentSkipTurnTool | null;
	name?: string | null;
	toolName?: string | null;
	endTool?: VoiceflowStableExportCompiledAgentEndTool | null;
	cardTool?: VoiceflowStableExportCompiledAgentCardTool | null;
	buttonTool?: VoiceflowStableExportCompiledAgentButtonTool | null;
	carouselTool?: VoiceflowStableExportCompiledAgentCarouselTool | null;
	webSearchTool?: VoiceflowStableExportCompiledAgentWebSearchTool | null;
	apiTools?: Array<VoiceflowStableExportCompiledAgentAPITool> | null;
	flowTools?: Array<VoiceflowCompiledAgentFlowTool> | null;
	pathTools?: Array<VoiceflowStableExportCompiledAgentPathTool> | null;
	instructions?: string | null;
	functionTools?: Array<VoiceflowStableExportCompiledAgentFunctionTool> | null;
	callForwardTool?: VoiceflowStableExportCompiledAgentCallForwardTool | null;
	integrationTools?: Array<VoiceflowStableExportCompiledAgentIntegrationTool> | null;
	knowledgeBaseTool?: VoiceflowStableExportCompiledAgentKnowledgeBaseTool | null;
	hasToolNameWarning?: boolean | null;
	mcpIntegrationTools?: Array<VoiceflowStableExportCompiledAgentMcpIntegrationTool> | null;
};

export type VoiceflowStableExportCompiledAgentAPITool = {
	apiToolID?: string | null;
	description?: string | null;
	asyncExecution?: boolean | null;
	variables?: Record<string, VoiceflowCompiledToolNodeDataVariable> | null;
	toolSound?: VoiceflowToolNodeDataToolSound | null;
	captureResponse?: Record<string, string> | null;
	capturePropertyResponse?: Record<string, string> | null;
	messages?: VoiceflowStableExportCompiledAgentToolMessages | null;
	captureInputVariables?: Record<string, string> | null;
	captureInputProperties?: Record<string, string> | null;
};

export type VoiceflowStableExportCompiledAgentButtonTool = {
	enabled?: boolean | null;
	description?: string | null;
	messages?: VoiceflowStableExportCompiledAgentToolMessages | null;
};

export type VoiceflowStableExportCompiledAgentCallForwardTool = {
	enabled?: boolean | null;
	address?: string | null;
	messages?: VoiceflowStableExportCompiledAgentToolMessages | null;
	extension?: string | null;
	description?: string | null;
	addressType?: VoiceflowCallForwardAddressType | null;
	toolSound?: VoiceflowToolNodeDataToolSound | null;
	callerIDPassthrough?: boolean | null;
};

export type VoiceflowStableExportCompiledAgentCardTool = {
	enabled?: boolean | null;
	description?: string | null;
	messages?: VoiceflowStableExportCompiledAgentToolMessages | null;
};

export type VoiceflowStableExportCompiledAgentCarouselTool = {
	enabled?: boolean | null;
	description?: string | null;
	messages?: VoiceflowStableExportCompiledAgentToolMessages | null;
};

export type VoiceflowStableExportCompiledAgentEndTool = {
	enabled?: boolean | null;
	toolSound?: VoiceflowToolNodeDataToolSound | null;
	description?: string | null;
	messages?: VoiceflowStableExportCompiledAgentToolMessages | null;
};

export type VoiceflowStableExportCompiledAgentFunctionTool = {
	functionID?: string | null;
	description?: string | null;
	asyncExecution?: boolean | null;
	variables?: Record<string, VoiceflowCompiledToolNodeDataVariable> | null;
	toolSound?: VoiceflowToolNodeDataToolSound | null;
	captureResponse?: Record<string, string> | null;
	capturePropertyResponse?: Record<string, string> | null;
	messages?: VoiceflowStableExportCompiledAgentToolMessages | null;
	captureInputVariables?: Record<string, string> | null;
	captureInputProperties?: Record<string, string> | null;
};

export type VoiceflowStableExportCompiledAgentIntegrationTool = {
	description?: string | null;
	integrationToolID?: string | null;
	extendedInputVariables?: Record<
		string,
		VoiceflowToolExtendedInputVariable
	> | null;
	variables?: Record<string, VoiceflowCompiledToolNodeDataVariable> | null;
	toolSound?: VoiceflowToolNodeDataToolSound | null;
	captureResponse?: Record<string, string> | null;
	capturePropertyResponse?: Record<string, string> | null;
	messages?: VoiceflowStableExportCompiledAgentToolMessages | null;
	captureInputVariables?: Record<string, string> | null;
	captureInputProperties?: Record<string, string> | null;
};

export type VoiceflowStableExportCompiledAgentKnowledgeBaseTool = {
	query?: string | null;
	enabled?: boolean | null;
	filters?: Array<VoiceflowCompiledAgentKnowledgeBaseMetadataKeyFilter> | null;
	messages?: VoiceflowStableExportCompiledAgentToolMessages | null;
	chunkLimit?: number | null;
	queryMode?: VoiceflowAgentKnowledgeBaseToolQueryMode | null;
	sourceUrlsCount?: number | null;
	description?: string | null;
	toolSound?: VoiceflowToolNodeDataToolSound | null;
};

export type VoiceflowStableExportCompiledAgentMcpIntegrationTool = {
	description?: string | null;
	variables?: Record<string, VoiceflowCompiledToolNodeDataVariable> | null;
	toolSound?: VoiceflowToolNodeDataToolSound | null;
	captureResponse?: Record<string, string> | null;
	capturePropertyResponse?: Record<string, string> | null;
	messages?: VoiceflowStableExportCompiledAgentToolMessages | null;
	mcpIntegrationToolID?: string | null;
	captureInputVariables?: Record<string, string> | null;
	captureInputProperties?: Record<string, string> | null;
};

export type VoiceflowStableExportCompiledAgentPathTool = {
	id?: string | null;
	name?: string | null;
	description?: string | null;
	messages?: VoiceflowStableExportCompiledAgentToolMessages | null;
	toolName?: string | null;
	variables?: Array<VoiceflowCompiledAgentPathToolVariable> | null;
	hasToolNameWarning?: boolean | null;
};

export type VoiceflowStableExportCompiledAgentToolMessages = {
	delayMessageID?: string | null;
	failureMessageID?: string | null;
	executionMessageID?: string | null;
	completionMessageID?: string | null;
	delayMessageSeconds?: number | null;
	prompts?: {
		delay?: Array<string> | null;
		failure?: Array<string> | null;
		execution?: Array<string> | null;
		completion?: Array<string> | null;
	} | null;
	generative?: {
		delay?: VoiceflowStableExportToolMessageGenerative | null;
		failure?: VoiceflowStableExportToolMessageGenerative | null;
		execution?: VoiceflowStableExportToolMessageGenerative | null;
		completion?: VoiceflowStableExportToolMessageGenerative | null;
	} | null;
};

export type VoiceflowStableExportCompiledAgentWebSearchTool = {
	enabled?: boolean | null;
	toolSound?: VoiceflowToolNodeDataToolSound | null;
	description?: string | null;
	allowedDomains?: Array<string> | null;
	sourceUrlsCount?: number | null;
	messages?: VoiceflowStableExportCompiledAgentToolMessages | null;
};

export type VoiceflowStableExportConditionAssertion = {
	key?: string | null;
	lhs?: VoiceflowConditionAssertionLhs | null;
	rhs?: VoiceflowExportTextString | null;
	operation?: VoiceflowConditionOperation | null;
};

export type VoiceflowStableExportCrewNodeDataAgent = {
	agentID?: string | null;
	condition?: VoiceflowStableExportExpressionCondition | null;
	description?: string | null;
	requiredVariables?: Array<VoiceflowCrewNodeDataRequiredVariable> | null;
};

export type VoiceflowStableExportCrewNodeDataFlow = {
	flowID?: string | null;
	condition?: VoiceflowStableExportExpressionCondition | null;
	description?: string | null;
	requiredVariables?: Array<VoiceflowCrewNodeDataRequiredVariable> | null;
};

export type VoiceflowStableExportDiagram = {
	_id?: string | null;
	name?: string | null;
	type?: VoiceflowDiagramType | null;
	zoom?: number | null;
	nodes?: Record<string, VoiceflowDiagramNode> | null;
	offsetX?: number | null;
	offsetY?: number | null;
	modified?: number | null;
	diagramID?: string | null;
	versionID?: string | null;
	creatorID?: number | null;
	variables?: Array<string> | null;
	children?: Array<string> | null;
	/** @deprecated not used anymore */
	menuItems?: Array<VoiceflowDiagramMenuItem> | null;
	/** @deprecated in favor of menuItems */
	menuNodeIDs?: Array<string> | null;
	/** @deprecated in favor of menuNodeIDs */
	intentStepIDs?: Array<string> | null;
};

export type VoiceflowStableExportExpressionCondition = {
	type?: string | null;
	matchAll?: boolean | null;
	assertions?: Array<VoiceflowStableExportConditionAssertion> | null;
};

export type VoiceflowStableExportMcpServerHeaderEntry = {
	id?: string | null;
	key?: string | null;
	value?: VoiceflowExportTextString | null;
};

export type VoiceflowStableExportMediaAttachment = {
	id?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	updatedByID?: number | null;
	assistantID?: string | null;
	environmentID?: string | null;
	type?: string | null;
	url?: VoiceflowExportTextString | null;
	name?: string | null;
	isAsset?: boolean | null;
	datatype?: VoiceflowMediaDatatype | null;
};

export type VoiceflowStableExportToolMessageGenerative = {
	enabled?: boolean | null;
	examples?: Array<VoiceflowExportTextString> | null;
};

export type VoiceflowStableExportToolNodeDataAPIInputVariable = {
	description?: string | null;
	defaultValue?: VoiceflowExportTextString | null;
	/** If true, then LLM will never ask user to fulfill an input variable. If false, then LLM will decide for itself whether user needs to provide a value for the input variable. */
	shouldFulfill?: boolean | null;
	apiToolInputVariableID?: string | null;
	captureType?: VoiceflowToolNodeCaptureType | null;
};

export type VoiceflowStableExportToolNodeDataFunctionInputVariable = {
	description?: string | null;
	defaultValue?: VoiceflowExportTextString | null;
	/** If true, then LLM will never ask user to fulfill an input variable. If false, then LLM will decide for itself whether user needs to provide a value for the input variable. */
	shouldFulfill?: boolean | null;
	functionInputVariableID?: string | null;
	captureType?: VoiceflowToolNodeCaptureType | null;
};

export type VoiceflowStableExportToolNodeDataIntegrationStoredInputVariable = {
	description?: string | null;
	defaultValue?: VoiceflowExportTextString | null;
	/** If true, then LLM will never ask user to fulfill an input variable. If false, then LLM will decide for itself whether user needs to provide a value for the input variable. */
	shouldFulfill?: boolean | null;
	integrationToolVariableName?: string | null;
	captureType?: VoiceflowToolNodeCaptureType | null;
	draftDefaultValue?: VoiceflowExportTextString | null;
};

export type VoiceflowStableExportToolNodeDataMcpIntegrationInputVariable = {
	description?: string | null;
	defaultValue?: VoiceflowExportTextString | null;
	/** If true, then LLM will never ask user to fulfill an input variable. If false, then LLM will decide for itself whether user needs to provide a value for the input variable. */
	shouldFulfill?: boolean | null;
	mcpIntegrationVariableName?: string | null;
	captureType?: VoiceflowToolNodeCaptureType | null;
};

export type VoiceflowStableExportUtterance = {
	id?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	updatedByID?: number | null;
	assistantID?: string | null;
	environmentID?: string | null;
	text?: VoiceflowExportTextString | null;
	language?: VoiceflowLanguage | null;
	intentID?: string | null;
};

export type VoiceflowStableExportVersion = {
	_id?: string | null;
	name?: string | null;
	model?: VoiceflowVersionModel | null;
	legacyID?: string | null;
	updatedAt?: string | null;
	updatedBy?: number | null;
	settings?: VoiceflowStableExportVersionSettings | null;
	_version?: number | null;
	creatorID?: number | null;
	projectID?: string | null;
	manualSave?: boolean | null;
	publishedAt?: string | null;
	platformData?: VoiceflowVersionPlatformData | null;
	customBlocks?: Record<string, VoiceflowVersionCustomBlock> | null;
	rootDiagramID?: string | null;
	canvasTemplates?: Array<VoiceflowVersionCanvasTemplate> | null;
	programResources?: VoiceflowStableExportVersionProgramResources | null;
	templateDiagramID?: string | null;
	defaultStepColors?: Record<string, string> | null;
	autoSaveFromRestore?: boolean | null;
	/** @deprecated not used */
	notes?: Record<string, VoiceflowVersionNote> | null;
	/** @deprecated in favor of domains */
	topics?: Array<VoiceflowVersionFolderItem> | null;
	/** @deprecated not used */
	folders?: Record<string, VoiceflowVersionFolder> | null;
	/** @deprecated not used */
	domains?: Array<VoiceflowVersionDomain> | null;
	/** @deprecated prefer adding version-level compiled artifacts to `programResources */
	prototype?: VoiceflowVersionPrototype | null;
	/** @deprecated not used */
	components?: Array<VoiceflowVersionFolderItem> | null;
	/** @deprecated not used */
	variables?: Array<string> | null;
	/** @deprecated not used */
	knowledgeBase?: VoiceflowVersionKnowledgeBase | null;
	/** @deprecated in favor of legacyID */
	secondaryVersionID?: number | null;
	compiledSourceHash?: string | null;
};

export type VoiceflowStableExportVersionProgramResources = {
	flows?: Record<string, VoiceflowCompiledFlow> | null;
	agents?: Record<string, VoiceflowStableExportCompiledAgent> | null;
	prompts?: Record<string, VoiceflowCompiledPrompt> | null;
	apiTools?: Record<string, VoiceflowCompiledAPITool> | null;
	messages?: Record<string, VoiceflowCompiledMessage> | null;
	globalCrew?: VoiceflowVersionProgramResourcesGlobalCrew | null;
	globalPrompts?: VoiceflowVersionProgramResourcesGlobalPrompts | null;
	costControl?: VoiceflowVersionProgramResourcesCostControl | null;
	secretNameToId?: Record<string, string> | null;
	mcpServers?: Record<string, VoiceflowCompiledMcpServer> | null;
	mcpServerTools?: Record<string, VoiceflowCompiledMcpServerTool> | null;
	integrationTools?: Record<string, VoiceflowCompiledIntegrationTool> | null;
	mcpIntegrationTools?: Record<
		string,
		VoiceflowCompiledMcpIntegrationTool
	> | null;
};

export type VoiceflowStableExportVersionSettings = {
	ui?: VoiceflowVersionSettingsUI | null;
	llm?: VoiceflowStableExportVersionSettingsLLM | null;
	time?: VoiceflowVersionSettingsTime | null;
	voice?: VoiceflowVersionSettingsVoice | null;
	widget?: VoiceflowWidgetSettings | null;
	interfaceConfig?: VoiceflowInterfaceConfig | null;
	defaultWidget?: VoiceflowVersionSettingsDefaultWidget | null;
	memory?: VoiceflowVersionSettingsMemory | null;
	session?: VoiceflowVersionSettingsSession | null;
	security?: VoiceflowVersionSettingsSecurity | null;
	framework?: VoiceflowVersionSettingsFramework | null;
	analytics?: VoiceflowVersionSettingsAnalytics | null;
	costControl?: VoiceflowStableExportVersionSettingsCostControl | null;
	globalCrew?: VoiceflowStableExportVersionSettingsGlobalCrew | null;
	llmFallback?: VoiceflowLLMFallbackSettings | null;
	globalNoReply?: VoiceflowStableExportVersionSettingsGlobalNoReply | null;
	globalNoMatch?: VoiceflowStableExportVersionSettingsGlobalNoMatch | null;
	shareableLink?: VoiceflowVersionSettingsShareableLink | null;
	automaticReprompt?: VoiceflowVersionSettingsAutomaticReprompt | null;
	intentClassification?: VoiceflowIntentClassificationSettings | null;
};

export type VoiceflowStableExportVersionSettingsCostControl = {
	enabled?: boolean | null;
	maxDollars?: number | null;
	endMessage?: VoiceflowExportTextString | null;
};

export type VoiceflowStableExportVersionSettingsGlobalCrew = {
	agentID?: string | null;
	/** Should not be used, use global agent description instead */
	agentDescription?: string | null;
	subFlows?: Array<VoiceflowStableExportCrewNodeDataFlow> | null;
	subAgents?: Array<VoiceflowStableExportCrewNodeDataAgent> | null;
};

export type VoiceflowStableExportVersionSettingsGlobalNoMatch =
	| VoiceflowStableExportVersionSettingsGlobalNoMatchStatic
	| VoiceflowVersionSettingsGlobalNoMatchGenerative;

export type VoiceflowStableExportVersionSettingsGlobalNoMatchStatic = {
	type?: string | null;
	prompt?: VoiceflowExportTextString | null;
};

export type VoiceflowStableExportVersionSettingsGlobalNoReply =
	| VoiceflowStableExportVersionSettingsGlobalNoReplyStatic
	| VoiceflowVersionSettingsGlobalNoReplyGenerative;

export type VoiceflowStableExportVersionSettingsGlobalNoReplyStatic = {
	delay?: number | null;
	enabled?: boolean | null;
	maxRetries?: number | null;
	type?: string | null;
	prompt?: VoiceflowExportTextString | null;
};

export type VoiceflowStableExportVersionSettingsLLM = {
	globalPrompts?: {
		persona?: VoiceflowExportTextString | null;
		guidelines?: VoiceflowExportTextString | null;
	} | null;
	defaultModels?: {
		global?: {
			model?: VoiceflowAIModel | null;
			maxTokens?: number | null;
			temperature?: number | null;
			reasoningEffort?: VoiceflowAIReasoningEffort | null;
			/** The service tier to request from models that support it. `priority` is faster processing: faster responses at a higher credit cost. When unset, the deprecated project-level `priorityProcessing` setting applies. */
			serviceTier?: VoiceflowAIParamsServiceTier | null;
		} | null;
	} | null;
	/** @deprecated Use globalCrew.agentID instead */
	globalAgentID?: string | null;
	/** @deprecated Faster processing is set per model: use `serviceTier: 'priority'` in each model's settings. This project-level flag still applies to any model setting that leaves `serviceTier` unset. */
	priorityProcessing?: boolean | null;
};

export type VoiceflowStableExpressionCondition = {
	type?: string | null;
	matchAll?: boolean | null;
	assertions?: Array<VoiceflowStableConditionAssertion> | null;
};

export type VoiceflowStableFunction = {
	id?: string | null;
	name?: string | null;
	/** The JavaScript source code executed when the function runs. */
	code?: string | null;
	/** The URL of the image displayed for the function in the Voiceflow UI. */
	image?: string | null;
	settings?: VoiceflowFunctionSettings | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	/** An ordered list of path IDs controlling the display order of the function's exit paths. */
	pathOrder?: Array<string> | null;
	/** A human-readable description of what the function does. */
	description?: string | null;
};

export type VoiceflowStableFunctionCheckCaseResult = {
	name?: string | null;
	ran?: boolean | null;
	success?: boolean | null;
	path?: string | null;
	outputs?: Record<string, VoiceflowJsonValue> | null;
	error?: string | null;
	matched?: boolean | null;
	mismatches?: Array<string> | null;
	/** Expected outputs left uncompared because the run cut a long value. */
	uncompared?: Array<string> | null;
};

export type VoiceflowStableFunctionCheckResponse =
	| {
			checked?: boolean | null;
			reason?: string | null;
	  }
	| {
			checked?: boolean | null;
			functionID?: string | null;
			summary?: string | null;
			cases?: Array<VoiceflowStableFunctionCheckCaseResult> | null;
	  };

export type VoiceflowStableFunctionExecuteOutput = {
	/** The output variables the function returned, keyed by name. At runtime only string, number and boolean values reach a variable. */
	outputVars?: Record<string, VoiceflowJsonValue> | null;
	/** The exit path the function chose with `next: { path }`, or null when it chose none. */
	path?: string | null;
	/** The traces the function emitted, in order. A failed run may carry a `debug` trace that says why, but not always. */
	traces?: Array<VoiceflowStableFunctionExecuteTrace> | null;
};

export type VoiceflowStableFunctionExecuteResponse = {
	/** Whether the tool ran and reported no error. */
	success?: boolean | null;
	/** How long the run took, in milliseconds, measured by this API around the call. */
	latencyMs?: number | null;
	/** Why the run failed when `success` is false, otherwise null. Secret values read `[secret]`. */
	error?: string | null;
	/** Whether a returned payload was over 64 KB and was cut to its first 64 KB of JSON text, which then arrives as a string. */
	truncated?: boolean | null;
	/** What the function returned, on failure too. Null only when general-runtime did not answer in time. */
	output?: VoiceflowStableFunctionExecuteOutput | null;
};

export type VoiceflowStableFunctionExecuteTrace = {
	/** The trace type, such as `text`, `speak`, `choice`, `cardV2` or `debug`. */
	type?: string | null;
	/** The trace payload as the function emitted it. Secret values read `[secret]`. */
	payload?: VoiceflowJsonValue | null;
};

export type VoiceflowStableFunctionListResponse = {
	functions?: Array<VoiceflowStableFunction> | null;
};

export type VoiceflowStableFunctionPath = {
	id?: string | null;
	/** The name of the exit path, referenced by the function code when returning which path to take. */
	name?: string | null;
	/** The display label shown for this path in the Voiceflow UI; falls back to `name` when null. */
	label?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	/** The ID of the function this path belongs to. */
	functionID?: string | null;
};

export type VoiceflowStableFunctionPathListResponse = {
	paths?: Array<VoiceflowStableFunctionPath> | null;
};

export type VoiceflowStableFunctionPathResponse = {
	path?: VoiceflowStableFunctionPath | null;
};

export type VoiceflowStableFunctionResponse = {
	function?: VoiceflowStableFunction | null;
};

export type VoiceflowStableFunctionSchemaOutput = {
	/** The output variable name, a key of `outputVars`. */
	name?: string | null;
	/** What the output variable holds, as written on the function. */
	description?: string | null;
};

export type VoiceflowStableFunctionSchemaReadResponse = {
	/** The inputs execute takes, one per input variable, sorted by name. Every one is a required string. */
	inputs?: Array<VoiceflowStableExecuteInput> | null;
	/** The output variables the function may return, sorted by name. */
	outputs?: Array<VoiceflowStableFunctionSchemaOutput> | null;
	/** The exit path names the function may return with `next: { path }`, in path order. */
	paths?: Array<string> | null;
};

export type VoiceflowStableFunctionVariable = {
	id?: string | null;
	/** The name used to reference the variable in the function code. */
	name?: string | null;
	type?: VoiceflowFunctionVariableKind | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	/** The ID of the function this variable belongs to. */
	functionID?: string | null;
	/** A human-readable description of what the variable holds. */
	description?: string | null;
};

export type VoiceflowStableFunctionVariableListResponse = {
	variables?: Array<VoiceflowStableFunctionVariable> | null;
};

export type VoiceflowStableFunctionVariableResponse = {
	variable?: VoiceflowStableFunctionVariable | null;
};

export type VoiceflowStableInstructionsPatchResponseV2 = {
	/** A human-readable summary naming the lines that changed. */
	message?: string | null;
	/** How many occurrences were replaced. */
	replacements?: number | null;
	/** A unified diff of the changed lines, with 1-based hunk headers. */
	diff?: string | null;
	/** How many lines the document has AFTER the write. */
	totalLines?: number | null;
	/** References this write kept as literal text instead of binding, each with the reason. The write still succeeded. */
	unresolvedReferences?: Array<VoiceflowStableUnresolvedReference> | null;
	/** Backticked `name` mentions that matched no attached tool, playbook or workflow and were stored as inline code. The write still succeeded. */
	unresolvedMentions?: Array<VoiceflowStableUnresolvedMention> | null;
};

export type VoiceflowStableInstructionsReadResponseV2 = {
	/** The requested lines, each as its 1-based number, a tab, then the text, joined by newlines. */
	content?: string | null;
	/** The line number this page actually starts at, after clamping. */
	offset?: number | null;
	/** How many lines this page carries. */
	returnedLines?: number | null;
	/** How many lines the whole document has. */
	totalLines?: number | null;
	/** How many characters the whole document has. */
	totalCharacters?: number | null;
	/** Whether lines remain after this page. */
	hasMore?: boolean | null;
	/** The first line not returned, or null when there is nothing more to read. */
	nextOffset?: number | null;
	/** Names the backticked names on this page that are links to a tool, playbook or workflow. A link reads as the resource's current name, whatever spelling the write used. Absent when the page shows no link. */
	note?: string | null;
};

export type VoiceflowStableInstructionsSearchMatch = {
	/** The 1-based line number of the match. */
	line?: number | null;
	/** How many times the pattern matched on this line. */
	count?: number | null;
	/** The requested lines of context above this one. */
	before?: Array<string> | null;
	/** The matching line. */
	text?: string | null;
	/** The requested lines of context below this one. */
	after?: Array<string> | null;
};

export type VoiceflowStableInstructionsSearchResponse = {
	matches?: Array<VoiceflowStableInstructionsSearchMatch> | null;
	/** Total occurrences across the whole document, not just this page. */
	totalMatches?: number | null;
	/** Total lines with at least one occurrence, across the whole document. */
	matchingLines?: number | null;
	/** Whether matching lines were left out because of the limit. */
	hasMore?: boolean | null;
};

export type VoiceflowStableIntegration = {
	/** The integration identifier, used as the path segment when connecting or disconnecting. */
	integration?: VoiceflowProjectIntegration | null;
	/** The human-readable name of the integration. */
	name?: string | null;
	/** How credentials reach the integration: `oauth` and `app` are browser flows owned by the Voiceflow UI, `api-key` is a credential the caller supplies directly. */
	connectionType?: VoiceflowIntegrationConnectionType | null;
	/** Whether this project currently has credentials stored for the integration. */
	connected?: boolean | null;
	/** Whether this integration can be connected through this API. False for `oauth` and `app` integrations. */
	connectableViaAPI?: boolean | null;
};

export type VoiceflowStableIntegrationAddToolResponse = {
	/** A human-readable message confirming the update. */
	message?: string | null;
	/** The ID to attach the tool with, through the tool create operation. */
	integrationToolID?: string | null;
	/** False when the tool was already added to this environment; nothing changed then. */
	created?: boolean | null;
};

export type VoiceflowStableIntegrationExecuteResponse = {
	/** Whether the tool ran and reported no error. */
	success?: boolean | null;
	/** How long the run took, in milliseconds, measured by this API around the call. */
	latencyMs?: number | null;
	/** Why the run failed when `success` is false, otherwise null. Secret values read `[secret]`. */
	error?: string | null;
	/** Whether a returned payload was over 64 KB and was cut to its first 64 KB of JSON text, which then arrives as a string. */
	truncated?: boolean | null;
	/** What the integration tool returned, or null when the run failed. Secret values read `[secret]`. */
	output?: VoiceflowJsonValue | null;
};

export type VoiceflowStableIntegrationListResponse = {
	integrations?: Array<VoiceflowStableIntegration> | null;
};

export type VoiceflowStableIntegrationSchemaReadResponse = {
	/** Whether the project has credentials stored for the integration, as the integration list reports it. A connection saved only in the draft may read false and still run. */
	connected?: boolean | null;
	/** Every tool the integration offers, attached or not. Empty for an integration with no tools, such as ElevenLabs. */
	tools?: Array<VoiceflowStableIntegrationSchemaTool> | null;
};

export type VoiceflowStableIntegrationSchemaTool = {
	/** The catalog name to pass as `toolName` when executing. */
	toolName?: VoiceflowIntegrationToolName | null;
	/** The human-readable name of the tool. */
	name?: string | null;
	/** What the tool does, from the catalog, and which optional inputs a run needs at least one of. */
	description?: string | null;
	/** The ID attachments use for this tool in this environment, or null when the tool has not been added to it yet. */
	integrationToolID?: string | null;
	/** The inputs execute takes for this tool. */
	inputs?: Array<VoiceflowStableExecuteInput> | null;
};

export type VoiceflowStableKBFilter = {
	description?: string | null;
	defaultValue?: VoiceflowDefaultValueString | null;
	key?: string | null;
};

export type VoiceflowStableKnowledgeBaseQueryResponse = {
	/** The result of the knowledge base query, including the synthesized answer and token usage. */
	answer?: {
		/** The AI model used to answer the query. */
		model?: string | null;
		/** The synthesized answer text, or `null` when no answer was generated. */
		output?: string | null;
		/** The total number of tokens consumed by the query. */
		tokens?: number | null;
		/** The time it took to execute the query. */
		duration?: number | null;
		/** The number of input tokens consumed by the query, after multipliers. */
		queryTokens?: number | null;
		/** The number of output tokens consumed by the answer, after multipliers. */
		answerTokens?: number | null;
		/** The billing multiplier applied to input tokens. */
		inputMultiplier?: number | null;
		/** The billing multiplier applied to cached input tokens. */
		cacheMultiplier?: number | null;
		/** The billing multiplier applied to output tokens. */
		outputMultiplier?: number | null;
		/** The number of input tokens written to the prompt cache. */
		cacheWriteTokens?: number | null;
		/** The number of input tokens read from the prompt cache. */
		queryCachedTokens?: number | null;
		/** The billing multiplier applied to cache-write tokens. */
		cacheWriteMultiplier?: number | null;
		/** The number of input tokens that were not served from the prompt cache. */
		queryRemainderTokens?: number | null;
		/** The raw token counts before billing multipliers are applied. */
		base?: {
			/** The raw number of input tokens consumed by the query. */
			queryTokens?: number | null;
			/** The raw number of output tokens consumed by the answer. */
			answerTokens?: number | null;
			/** The raw number of input tokens written to the prompt cache. */
			cacheWriteTokens?: number | null;
			/** The raw number of input tokens read from the prompt cache. */
			queryCachedTokens?: number | null;
		} | null;
		/** The billing multipliers applied when the query runs with priority processing. */
		priorityMultipliers?: {
			/** The priority billing multiplier applied to input tokens. */
			inputMultiplier?: number | null;
			/** The priority billing multiplier applied to cached input tokens. */
			cacheMultiplier?: number | null;
			/** The priority billing multiplier applied to output tokens. */
			outputMultiplier?: number | null;
			/** The priority billing multiplier applied to cache-write tokens. */
			cacheWriteMultiplier?: number | null;
		} | null;
		chunks?: Array<{
			score?: number | null;
			chunkID?: string | null;
			documentID?: string | null;
			content?: string | null;
			source?: VoiceflowKBDocumentData | null;
			metadata?: Record<string, VoiceflowJsonValue> | null;
		}> | null;
	} | null;
};

export type VoiceflowStableKnowledgeBaseTool = {
	query?: VoiceflowVariableReferenceString | null;
	enabled?: boolean | null;
	filters?: Array<VoiceflowStableKBFilter> | null;
	messages?: VoiceflowStableToolMessages | null;
	toolSound?: VoiceflowToolNodeDataToolSound | null;
	chunkLimit?: number | null;
	description?: string | null;
	queryMode?: VoiceflowAgentKnowledgeBaseToolQueryMode | null;
	sourceUrlsCount?: number | null;
};

/** How many entries of each kind, level and debug kind the whole log holds, before any filter. */
export type VoiceflowStableLogCounts = {
	byKind?: {
		user?: number | null;
		agent?: number | null;
		debug?: number | null;
		check?: number | null;
		system?: number | null;
	} | null;
	byLevel?: {
		fatal?: number | null;
		error?: number | null;
		warn?: number | null;
		info?: number | null;
		debug?: number | null;
	} | null;
	byDebugKind?: {
		llm?: number | null;
		tokens?: number | null;
		tool?: number | null;
		agent?: number | null;
		kb?: number | null;
		variables?: number | null;
		node?: number | null;
		other?: number | null;
	} | null;
};

/** llm: a model call and its result. tokens: token and credit use of one model call. tool: a tool call or its result (functions, API tools, integrations, MCP tools). agent: an agent or playbook starting, ending or handing over. kb: a knowledge base search. variables: variable changes. node: a… */
export type VoiceflowStableLogDebugKind = string;

export type VoiceflowStableLogEntry = {
	/** Where the entry sits in the whole log, oldest first, from 0. */
	index?: number | null;
	/** The turn of the entry. Each user input, a launch included, starts the next turn. Anything logged before the first input, such as a test run's greeting, is turn 0. */
	turn?: number | null;
	/** When the entry was logged, as an ISO 8601 timestamp. */
	time?: string | null;
	kind?: VoiceflowStableLogEntryKind | null;
	/** The trace or request type as recorded, such as text, debug, launch or end. */
	type?: string | null;
	level?: VoiceflowStableLogLevel | null;
	/** Debug entries only. An entry can be of several kinds. */
	debugKinds?: Array<VoiceflowStableLogDebugKind> | null;
	/** Debug entries only: the part of the runtime that logged it, such as Agent. */
	source?: string | null;
	ref?: VoiceflowStableLogEntryRef | null;
	/** What happened, in one line of at most 500 characters. */
	message?: string | null;
	/** Up to 24 small values recorded with the entry, such as model, tokens, latency, status or a variable before and after. Nested keys are joined with dots, and strings are cut at 200 characters. */
	fields?: Record<string, string | number | boolean | string | null> | null;
	/** With detail full only: the entry as recorded, with strings cut at 4,000 characters and lists at 50 items. */
	raw?: Record<string, VoiceflowJsonValue> | null;
};

/** user: what the user sent. agent: what the agent said or showed. debug: a runtime debug log. check: a test check result, test runs only. system: any other event, such as a block, a workflow or the end. */
export type VoiceflowStableLogEntryKind = string;

export type VoiceflowStableLogEntryRef = {
	/** What the entry is about: agent, function, api-tool, integration-tool, prompt or node. */
	type?: string | null;
	/** The ID of that agent, tool, prompt or workflow step. */
	id?: string | null;
	/** Its name; for a workflow step, the name of its workflow. */
	name?: string | null;
};

/** A debug log carries its own level. A failed check is error. Every other entry is info. */
export type VoiceflowStableLogLevel = string;

export type VoiceflowStableLogQueryResponse = {
	/** Entries in the whole log. */
	total?: number | null;
	/** The last turn the log reaches. */
	turnCount?: number | null;
	counts?: VoiceflowStableLogCounts | null;
	/** Token use per model over the whole log, largest first. */
	tokens?: Array<VoiceflowStableLogTokenUsage> | null;
	/** Entries that pass every filter. */
	matches?: number | null;
	/** This page of the matching entries. */
	entries?: Array<VoiceflowStableLogEntry> | null;
	hasMore?: boolean | null;
	/** The offset of the next page, or null when this page reaches the last match. */
	nextOffset?: number | null;
	/** True when the page stopped before limit to stay under about 30,000 tokens. Continue from nextOffset. */
	truncated?: boolean | null;
};

export type VoiceflowStableLogTokenUsage = {
	model?: string | null;
	/** Model calls that logged their token use. */
	calls?: number | null;
	inputTokens?: number | null;
	outputTokens?: number | null;
	totalTokens?: number | null;
	/** Voiceflow credits the calls used, 0 when the log does not record them. */
	credits?: number | null;
};

export type VoiceflowStableMCPServerListResponseV2 = {
	mcpServers?: Array<VoiceflowStableMCPServerV2> | null;
};

export type VoiceflowStableMCPServerReadResponse = {
	mcpServer?: VoiceflowStableMCPServerV2 | null;
};

export type VoiceflowStableMCPServerResponseV2 = {
	mcpServer?: VoiceflowStableMCPServerV2 | null;
	/** References this write kept as literal text instead of binding, each with the reason. The write still succeeded. */
	unresolvedReferences?: Array<VoiceflowStableUnresolvedReference> | null;
};

export type VoiceflowStableMCPServerV2 = {
	id?: string | null;
	url?: VoiceflowDefaultValueString | null;
	name?: string | null;
	/** The URL of the MCP server icon image. */
	image?: string | null;
	headers?: Array<{
		key?: string | null;
		value?: string | null;
	}> | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	/** A human-readable description of what the MCP server provides. */
	description?: string | null;
	specification?: VoiceflowMcpServerSpecification | null;
};

export type VoiceflowStableMCPTool = {
	id?: string | null;
	/** The name of the tool as exposed by the MCP server. */
	name?: string | null;
	/** The ID of the MCP server this tool belongs to. */
	serverID?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	/** A human-readable description of what the tool does, as provided by the MCP server. */
	description?: string | null;
	/** The JSON Schema describing the tool's input arguments. */
	inputSchema?: Record<string, VoiceflowJsonValue> | null;
};

export type VoiceflowStableMCPToolExecuteResponse = {
	/** Whether the tool ran and reported no error. */
	success?: boolean | null;
	/** How long the run took, in milliseconds, measured by this API around the call. */
	latencyMs?: number | null;
	/** Why the run failed when `success` is false, otherwise null. Secret values read `[secret]`. */
	error?: string | null;
	/** Whether a returned payload was over 64 KB and was cut to its first 64 KB of JSON text, which then arrives as a string. */
	truncated?: boolean | null;
	/** What the MCP server returned. A result with `isError: true` fails the run and keeps this output. Null when the call itself failed or did not answer in time. Secret values read `[secret]`. */
	output?: VoiceflowJsonValue | null;
};

export type VoiceflowStableMCPToolListResponse = {
	mcpTools?: Array<VoiceflowStableMCPTool> | null;
};

export type VoiceflowStableMCPToolResponse = {
	mcpTool?: VoiceflowStableMCPTool | null;
};

export type VoiceflowStableMCPToolSchemaReadResponse = {
	/** The ID of the MCP server the tool belongs to. */
	serverID?: string | null;
	/** The tool's top-level arguments, read from its JSON Schema. */
	inputs?: Array<VoiceflowStableExecuteInput> | null;
	/** The tool's full JSON Schema, for nested arguments the flat list cannot show. */
	inputSchema?: Record<string, VoiceflowJsonValue> | null;
};

export type VoiceflowStableMarkdownUpdateResponse = {
	/** A human-readable message confirming the update. */
	message?: string | null;
	/** References this write kept as literal text instead of binding, each with the reason. The write still succeeded. */
	unresolvedReferences?: Array<VoiceflowStableUnresolvedReference> | null;
	/** Backticked `name` mentions that matched no attached tool, playbook or workflow and were stored as inline code. The write still succeeded. */
	unresolvedMentions?: Array<VoiceflowStableUnresolvedMention> | null;
};

export type VoiceflowStableMessage = {
	id?: string | null;
	/** Every variant, in stored order. Variants are alternatives: the runtime says one of them each time. The first variant cannot be given a condition. */
	variants?: Array<VoiceflowStableMessageVariant> | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	/** The user who created the message. */
	createdByID?: number | null;
	/** The user who last changed the message or one of its variants. */
	updatedByID?: number | null;
};

export type VoiceflowStableMessageCreateManyResponse = {
	/** The created messages, in request order. */
	messages?: Array<VoiceflowStableMessage> | null;
	/** References this write kept as literal text instead of binding, each with the reason. The write still succeeded. */
	unresolvedReferences?: Array<VoiceflowStableUnresolvedReference> | null;
};

export type VoiceflowStableMessageCreateResponse = {
	message?: VoiceflowStableMessage | null;
	/** References this write kept as literal text instead of binding, each with the reason. The write still succeeded. */
	unresolvedReferences?: Array<VoiceflowStableUnresolvedReference> | null;
};

export type VoiceflowStableMessageReadManyResponse = {
	/** The messages found, in request order. */
	messages?: Array<VoiceflowStableMessage> | null;
	/** Requested IDs that match no message in this environment, in request order. */
	missing?: Array<string> | null;
};

export type VoiceflowStableMessageReadResponse = {
	message?: VoiceflowStableMessage | null;
};

export type VoiceflowStableMessageVariant = {
	id?: string | null;
	text?: VoiceflowMarkdownLikeString | null;
	/** Milliseconds to wait before this variant is sent. */
	delay?: number | null;
	condition?: VoiceflowStableMessageVariantCondition | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	/** The user who last changed this variant. */
	updatedByID?: number | null;
};

/** When the runtime may use this variant. `value-variable` compares variables with values; `script` runs code in which {variable_name} reads a variable. */
export type VoiceflowStableMessageVariantCondition =
	| VoiceflowStableExpressionCondition
	| VoiceflowStableScriptCondition;

export type VoiceflowStableMessageVariantCreateResponse = {
	variant?: VoiceflowStableMessageVariant | null;
	/** References this write kept as literal text instead of binding, each with the reason. The write still succeeded. */
	unresolvedReferences?: Array<VoiceflowStableUnresolvedReference> | null;
};

export type VoiceflowStablePersona = {
	id?: string | null;
	/** The name of the persona, unique within the environment. */
	name?: string | null;
	/** The variable values this persona presets, one per variable. */
	items?: Array<VoiceflowStablePersonaItem> | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

export type VoiceflowStablePersonaItem = {
	/** The name of the variable this item presets. Null when the item names no variable, or the variable it named has since been deleted. */
	variable?: string | null;
	/** The value the variable is set to when a test runs with this persona. Null leaves it unset. */
	value?: string | null;
};

export type VoiceflowStablePersonaListResponse = {
	personas?: Array<VoiceflowStablePersona> | null;
};

export type VoiceflowStablePersonaResponse = {
	persona?: VoiceflowStablePersona | null;
};

export type VoiceflowStablePhoneNumber = {
	/** The ID of the phone number, used to assign, update and delete it. Not the number itself. */
	id?: string | null;
	/** Where incoming SMS go, or null when nothing handles SMS on this number. */
	sms?: VoiceflowStablePhoneNumberTarget | null;
	/** The display name of the number within the workspace. Callers never see it. */
	name?: string | null;
	/** The number itself, in E.164 (e.g. `+14155552671`). */
	value?: string | null;
	/** Where incoming calls go, or null when nothing handles calls on this number. */
	voice?: VoiceflowStablePhoneNumberTarget | null;
	/** Who the number is held with. `voiceflow-telnyx` is a number bought through Voiceflow; the rest are numbers connected from your own carrier account. Fixed at creation. */
	provider?: VoiceflowPhoneNumberProvider | null;
	/** The ID of the workspace the number belongs to. */
	workspaceID?: string | null;
	/** The number's ID with the provider, for reconciling against it. */
	providerResourceID?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

export type VoiceflowStablePhoneNumberListResponse = {
	/** The matching phone numbers, each with the project, environment and version its `voice` and `sms` sides reach. */
	phoneNumbers?: Array<VoiceflowStablePhoneNumber> | null;
};

export type VoiceflowStablePhoneNumberResponse = {
	phoneNumber?: VoiceflowStablePhoneNumber | null;
};

export type VoiceflowStablePhoneNumberTarget = {
	/** Which version of the environment answers: `published`, the one serving live traffic, or `draft`, the working copy. Null when no environment is pinned. */
	version?: string | null;
	/** The ID of the project this side of the number reaches. */
	projectID?: string | null;
	/** The alias of the environment this side of the number reaches (e.g. `main`). Null in two cases: the number is assigned to the project with no environment pinned, or the environment it was pinned to has since been deleted — `version` is still whatever the pin asked for, so a null alias beside a… */
	environmentAlias?: string | null;
};

export type VoiceflowStablePlaybookDuplicateResponse = {
	playbook?: VoiceflowStablePlaybookReadV2 | null;
	/** Where each copied tool and exit path went. */
	ids?: {
		/** Each of the original's API, function, MCP and integration attachments mapped to the copy's. */
		tools?: Record<string, string> | null;
		/** Each of the original's exit paths mapped to the copy's. */
		paths?: Record<string, string> | null;
	} | null;
	/** The original's workflow tools. The copy did not get them, because workflow tools go on the Main Agent only. The original keeps them. */
	skippedWorkflowTools?: Array<string> | null;
};

export type VoiceflowStablePlaybookListResponseV2 = {
	playbooks?: Array<VoiceflowStablePlaybookV2> | null;
	/** References this write kept as literal text instead of binding, each with the reason. The write still succeeded. */
	unresolvedReferences?: Array<VoiceflowStableUnresolvedReference> | null;
	/** Backticked `name` mentions that matched no attached tool, playbook or workflow and were stored as inline code. The write still succeeded. */
	unresolvedMentions?: Array<VoiceflowStableUnresolvedMention> | null;
};

export type VoiceflowStablePlaybookPath = {
	id?: string | null;
	/** The ID of the playbook this exit path belongs to. */
	playbookID?: string | null;
	/** The name of the exit path. It labels the port on every Playbook step that runs this playbook, and the runtime turns it into the name of the exit tool the model calls. */
	name?: string | null;
	/** The exit condition: the model reads it to decide when to leave the playbook through this path. */
	description?: string | null;
	/** The variables or entities the model must fill before it can leave through this path, in the order the editor shows them. */
	requiredVariables?: Array<VoiceflowStableRequiredVariable> | null;
	/** What the agent says as it leaves through this path, in the shape tool messages take: a message ID per slot, and generative examples. Null when it says nothing. */
	messages?: VoiceflowStableToolMessages | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

export type VoiceflowStablePlaybookPathListResponse = {
	paths?: Array<VoiceflowStablePlaybookPath> | null;
};

export type VoiceflowStablePlaybookPathResponse = {
	path?: VoiceflowStablePlaybookPath | null;
	/** References this write kept as literal text instead of binding, each with the reason. The write still succeeded. */
	unresolvedReferences?: Array<VoiceflowStableUnresolvedReference> | null;
};

export type VoiceflowStablePlaybookReadListResponseV2 = {
	playbooks?: Array<VoiceflowStablePlaybookReadV2> | null;
};

export type VoiceflowStablePlaybookReadResponseV2 = {
	playbook?: VoiceflowStablePlaybookReadV2 | null;
};

export type VoiceflowStablePlaybookReadV2 = {
	id?: string | null;
	name?: string | null;
	settings?: VoiceflowAgentSettings | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	/** A human-readable description of what the playbook does. */
	description?: string | null;
	instructions?: VoiceflowMarkdownText | null;
	/** The IDs of the playbook's path tools, in display order. */
	pathToolOrder?: Array<string> | null;
	endTool?: VoiceflowStableEndTool | null;
	cardTool?: VoiceflowStableCardTool | null;
	buttonTool?: VoiceflowStableButtonTool | null;
	carouselTool?: VoiceflowStableCardTool | null;
	webSearchTool?: VoiceflowStableWebSearchTool | null;
	callForwardTool?: VoiceflowStableCallForwardTool | null;
	knowledgeBaseTool?: VoiceflowStableKnowledgeBaseTool | null;
	skipTurnTool?: VoiceflowAgentSkipTurnTool | null;
	/** How many lines the instructions have, so a caller can decide whether to page through them. */
	instructionsLineCount?: number | null;
};

export type VoiceflowStablePlaybookResponseV2 = {
	playbook?: VoiceflowStablePlaybookV2 | null;
	/** References this write kept as literal text instead of binding, each with the reason. The write still succeeded. */
	unresolvedReferences?: Array<VoiceflowStableUnresolvedReference> | null;
	/** Backticked `name` mentions that matched no attached tool, playbook or workflow and were stored as inline code. The write still succeeded. */
	unresolvedMentions?: Array<VoiceflowStableUnresolvedMention> | null;
};

export type VoiceflowStablePlaybookV2 = {
	id?: string | null;
	name?: string | null;
	settings?: VoiceflowAgentSettings | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	/** A human-readable description of what the playbook does. */
	description?: string | null;
	instructions?: VoiceflowMarkdownText | null;
	/** The IDs of the playbook's path tools, in display order. */
	pathToolOrder?: Array<string> | null;
	endTool?: VoiceflowStableEndTool | null;
	cardTool?: VoiceflowStableCardTool | null;
	buttonTool?: VoiceflowStableButtonTool | null;
	carouselTool?: VoiceflowStableCardTool | null;
	webSearchTool?: VoiceflowStableWebSearchTool | null;
	callForwardTool?: VoiceflowStableCallForwardTool | null;
	knowledgeBaseTool?: VoiceflowStableKnowledgeBaseTool | null;
	skipTurnTool?: VoiceflowAgentSkipTurnTool | null;
};

export type VoiceflowStableProject = {
	id?: string | null;
	name?: string | null;
	/** The URL of the project image. */
	image?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	/** The ID of the workspace the project belongs to. */
	workspaceID?: string | null;
	/** A short description of the project. */
	description?: string | null;
};

export type VoiceflowStableProjectListResponse = {
	projects?: Array<VoiceflowStableProject> | null;
};

export type VoiceflowStableProjectResponse = {
	project?: VoiceflowStableProject | null;
};

export type VoiceflowStablePrompt = {
	id?: string | null;
	name?: string | null;
	system?: VoiceflowVariableReferenceString | null;
	settings?: VoiceflowPromptSettings | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	/** The user who created the prompt. */
	createdByID?: number | null;
	/** The user who last changed the prompt, its settings or its system text. */
	updatedByID?: number | null;
};

export type VoiceflowStablePromptCreateResponse = {
	prompt?: VoiceflowStablePrompt | null;
	/** References this write kept as literal text instead of binding, each with the reason. The write still succeeded. */
	unresolvedReferences?: Array<VoiceflowStableUnresolvedReference> | null;
};

export type VoiceflowStablePromptReadManyResponse = {
	/** The prompts found, in request order. */
	prompts?: Array<VoiceflowStablePrompt> | null;
	/** Requested IDs that match no prompt in this environment, in request order. */
	missing?: Array<string> | null;
};

export type VoiceflowStablePromptReadResponse = {
	prompt?: VoiceflowStablePrompt | null;
};

export type VoiceflowStableRequiredVariable = {
	/** The ID of the variable or entity the model must fill, or null when the stored row names neither. */
	variableOrEntityID?: string | null;
	/** What the model is told to collect, or null. */
	description?: string | null;
};

export type VoiceflowStableScriptCondition = {
	type?: string | null;
	code?: VoiceflowVariableReferenceString | null;
};

export type VoiceflowStableSearchResourceType = string;

export type VoiceflowStableSearchTextHit = {
	resourceType?: VoiceflowStableSearchResourceType | null;
	/** The ID to read the resource with. For a workflow, the workflow ID. A canvas no workflow owns carries its diagram ID and the Initialization Workflow its own ID; no workflow read takes either. When ownerID is set, the row lives inside that owner: read the owner. */
	resourceID?: string | null;
	resourceName?: string | null;
	/** For a row inside another resource, such as a function path, a tool attachment or a test assertion: the owner to read it with. */
	ownerID?: string | null;
	/** For a hit on a workflow canvas: the block. */
	blockID?: string | null;
	/** For a hit on a workflow canvas: the step or action. */
	stepID?: string | null;
	stepKind?: string | null;
	/** Where in the resource the text is, as a path such as instructions, data.name or variants[0].text. */
	field?: string | null;
	/** The 1-based line within that field. */
	line?: number | null;
	/** Matches on that line. */
	count?: number | null;
	/** The line around the first match, at most 120 characters. */
	snippet?: string | null;
	/** For a message or prompt: the steps and resources that hold its ID, at most 20. A holder inside another resource carries ownerID. */
	usedBy?: Array<VoiceflowStableSearchTextHolder> | null;
};

export type VoiceflowStableSearchTextHolder = {
	resourceType?: VoiceflowStableSearchResourceType | null;
	resourceID?: string | null;
	resourceName?: string | null;
	/** For a row inside another resource, such as a tool attachment: the owner to read it with. */
	ownerID?: string | null;
	blockID?: string | null;
	stepID?: string | null;
};

export type VoiceflowStableSecretListResponseV2 = {
	secrets?: Array<VoiceflowStableSecretV2> | null;
};

export type VoiceflowStableSecretOverride = {
	/** The alias of the environment carrying the override (e.g. `main`). */
	environmentAlias?: string | null;
	/** Which version of the environment carries the override — its editable `draft` or its `published` copy. */
	versionVariant?: VoiceflowVersionVariant | null;
	/** The IDs of the secrets overridden on this environment version. */
	secretIDs?: Array<string> | null;
};

export type VoiceflowStableSecretOverrideListResponse = {
	overrides?: Array<VoiceflowStableSecretOverride> | null;
};

export type VoiceflowStableSecretResponseV2 = {
	secret?: VoiceflowStableSecretV2 | null;
	/** Present when a `defaultValue` was sent: the alias of the environment that now serves the value (`main`). Omitted when no value was sent, or when the project has no `main` environment to name, such as a project that predates environments. */
	environmentAlias?: string | null;
	/** Present along with `environmentAlias`: the version of that environment that now serves the value, always `published`, the version serving live traffic. */
	versionVariant?: VoiceflowVersionVariant | null;
};

export type VoiceflowStableSecretV2 = {
	/** The ID of the secret, used to identify and delete it. A tool input binds the secret by NAME instead — a `{secret_name}` token inside `defaultValue` — not by this ID. */
	id?: string | null;
	/** The name of the secret, unique within the project. */
	name?: string | null;
	/** `masked` secrets can be revealed in the Voiceflow UI by users with permission; `restricted` secrets can never be read back by anyone. */
	visibility?: VoiceflowSecretVisibility | null;
	/** Whether a project-level default value is currently stored for this secret. */
	hasValue?: boolean | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

export type VoiceflowStableSecretValueResponse = {
	/** A human-readable message confirming the update. */
	message?: string | null;
	/** The alias of the environment that now serves the value (e.g. `main`). Omitted only when there is no environment to name: the project predates environments, or no `environmentAlias` was given and the project has no `main` environment. */
	environmentAlias?: string | null;
	/** Which version of that environment now serves the value: `published`, the version serving live traffic, or `draft`, the one used when testing. */
	versionVariant?: VoiceflowVersionVariant | null;
};

export type VoiceflowStableTest = {
	id?: string | null;
	name?: string | null;
	settings?: VoiceflowSimulationSettings | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	/** The IDs of the test's turns, in execution order. */
	turnOrder?: Array<string> | null;
};

export type VoiceflowStableTestCheck =
	| {
			id?: string | null;
			/** The ID of the turn this check belongs to. */
			turnID?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			/** Identifies a check that judges the agent's response text against expected criteria. */
			type?: string | null;
			payload?: VoiceflowResponseSimulationTurnTestPayload | null;
	  }
	| {
			id?: string | null;
			/** The ID of the turn this check belongs to. */
			turnID?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			/** Identifies a check that verifies whether the agent routed to a specific playbook or workflow. */
			type?: string | null;
			payload?: {
				/** The routing target to check against, paired with shouldRoute. Null when asserting no routing at all. */
				routeTo?: {
					/** The ID of the playbook or workflow the check routes against. */
					resourceID?: string | null;
					/** Whether resourceID is a playbook or a workflow. */
					resourceType?: string | null;
				} | null;
				shouldRoute?: boolean | null;
			} | null;
	  }
	| {
			id?: string | null;
			/** The ID of the turn this check belongs to. */
			turnID?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			/** Identifies a check that verifies whether the agent called a specific tool. */
			type?: string | null;
			payload?: VoiceflowToolSimulationTurnTestPayload | null;
	  };

export type VoiceflowStableTestCheckListResponse = {
	checks?: Array<VoiceflowStableTestCheck> | null;
};

export type VoiceflowStableTestCheckResponse = {
	check?: VoiceflowStableTestCheck | null;
};

export type VoiceflowStableTestListResponse = {
	tests?: Array<VoiceflowStableTest> | null;
};

export type VoiceflowStableTestResponse = {
	test?: VoiceflowStableTest | null;
};

export type VoiceflowStableTestRun = {
	id?: string | null;
	/** The trace, tool-call, and end events recorded as the run executed. */
	logs?: Array<VoiceflowSimulationRunLog> | null;
	/** Where the run is in its lifecycle, from queued through to a finished outcome. */
	status?: string | null;
	/** The ID of the test this run belongs to. */
	testID?: string | null;
	/** Why the run failed. Null unless the run finished in a failed state. */
	failReason?: string | null;
	/** The number of checks across the test's turns that this run evaluated. */
	totalChecks?: number | null;
	/** How many of those checks passed. Null until the run reaches a finished state. */
	passedChecks?: number | null;
	/** The LLM credits consumed by this run. */
	totalCredits?: number | null;
	createdAt?: string | null;
	/** When execution actually began. Null while still queued. */
	startedAt?: string | null;
	/** When the run reached a finished state. Null while in progress. */
	finishedAt?: string | null;
};

export type VoiceflowStableTestRunCancelFinishedRun = {
	id?: string | null;
	/** The status the run kept. */
	status?: string | null;
};

export type VoiceflowStableTestRunCancelResponse = {
	/** The runs this call canceled. A run that had not started yet will never start. */
	canceledRunIDs?: Array<string> | null;
	/** Runs that had already finished, so the call left them as they were. */
	finishedRuns?: Array<VoiceflowStableTestRunCancelFinishedRun> | null;
	/** IDs with no run in this environment. */
	notFoundRunIDs?: Array<string> | null;
};

export type VoiceflowStableTestRunCreateManyResponse = {
	runs?: Array<VoiceflowStableTestRun> | null;
	/** Groups the runs created by this call so they can be searched or tracked together. */
	bulkID?: string | null;
};

export type VoiceflowStableTestRunListResponse = {
	runs?: Array<VoiceflowStableTestRun> | null;
};

export type VoiceflowStableTestRunResponse = {
	run?: VoiceflowStableTestRun | null;
};

export type VoiceflowStableTestRunWaitResponse = {
	/** Every run found has passed, failed or been canceled. */
	done?: boolean | null;
	stoppedBy?: string | null;
	waitedSeconds?: number | null;
	runs?: Array<{
		runID?: string | null;
		testID?: string | null;
		status?: string | null;
		passedChecks?: number | null;
		totalChecks?: number | null;
		failReason?: string | null;
		failedChecks?: Array<{
			checkID?: string | null;
			type?: string | null;
			reason?: string | null;
		}> | null;
		/** The run finished before all its logs were stored. */
		logsIncomplete?: boolean | null;
	}> | null;
	notFoundRunIDs?: Array<string> | null;
	note?: string | null;
};

export type VoiceflowStableTestTurn =
	| {
			id?: string | null;
			/** The ID of the test this turn belongs to. */
			testID?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			/** Identifies a turn that sends a scripted user message. */
			type?: string | null;
			payload?: {
				response?: string | null;
				variableStates?: (string | Array<VoiceflowPersonaItem>) | null;
			} | null;
	  }
	| {
			id?: string | null;
			/** The ID of the test this turn belongs to. */
			testID?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			/** Identifies a turn that asserts on the agent's behavior via its attached checks. */
			type?: string | null;
			payload?: {
				/** Whether the checks must pass in checkOrder rather than in any order. */
				sequential?: boolean | null;
			} | null;
			/** The IDs of the turn's checks, in evaluation order. */
			checkOrder?: Array<string> | null;
	  }
	| {
			id?: string | null;
			/** The ID of the test this turn belongs to. */
			testID?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			/** Identifies a turn that hands off to an LLM-driven persona conversation. */
			type?: string | null;
			payload?: {
				scenario?: string | null;
				maxTurns?: number | null;
				variableStates?: (string | Array<VoiceflowPersonaItem>) | null;
				successCriteria?: string | null;
			} | null;
	  };

export type VoiceflowStableTestTurnListResponse = {
	turns?: Array<VoiceflowStableTestTurn> | null;
};

export type VoiceflowStableTestTurnResponse = {
	turn?: VoiceflowStableTestTurn | null;
};

export type VoiceflowStableTextUpdateResponse = {
	/** A human-readable message confirming the update. */
	message?: string | null;
	/** References this write kept as literal text instead of binding, each with the reason. The write still succeeded. */
	unresolvedReferences?: Array<VoiceflowStableUnresolvedReference> | null;
};

export type VoiceflowStableToolAttachmentV2 =
	| {
			id?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			messages?: VoiceflowStableToolMessages | null;
			/** The sound played while the tool runs, as the editor sets it, or null for none. */
			toolSound?: VoiceflowToolNodeDataToolSound | null;
			/** A description of what the tool does, used by the agent to decide when to call it. */
			description?: string | null;
			/** A map of tool input names to the variables or entities whose values are captured into them. */
			captureInputVariables?: Record<
				string,
				VoiceflowAgentToolCaptureInputVariable
			> | null;
			/** Discriminator indicating this tool executes a saved API request. */
			type?: string | null;
			/** The ID of the API resource this tool executes. */
			apiToolID?: string | null;
			/** When enabled, the tool runs in the background without blocking the conversation. */
			asyncExecution?: boolean | null;
			/** A map of input names to the values the agent supplies when calling the tool. */
			inputVariables?: Record<
				string,
				{
					description?: string | null;
					defaultValue?: VoiceflowDefaultValueString | null;
					apiToolInputVariableID?: string | null;
					captureType?: VoiceflowToolNodeCaptureType | null;
					/** Whether the agent must supply a value for this input. Omit it and the API infers: false when defaultValue holds a secret reference (the secret is injected and the model is never asked for it), true otherwise. Sending true together with a secret defaultValue is rejected. */
					required?: boolean | null;
				}
			> | null;
			/** A map of variable names to the parts of the tool response captured into them. */
			captureResponse?: Record<
				string,
				VoiceflowToolNodeDataAPICaptureResponse
			> | null;
	  }
	| {
			id?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			messages?: VoiceflowStableToolMessages | null;
			/** The sound played while the tool runs, as the editor sets it, or null for none. */
			toolSound?: VoiceflowToolNodeDataToolSound | null;
			/** A description of what the tool does, used by the agent to decide when to call it. */
			description?: string | null;
			/** A map of tool input names to the variables or entities whose values are captured into them. */
			captureInputVariables?: Record<
				string,
				VoiceflowAgentToolCaptureInputVariable
			> | null;
			/** Discriminator indicating this tool executes a custom function. */
			type?: string | null;
			/** The ID of the function resource this tool executes. */
			functionID?: string | null;
			/** When enabled, the tool runs in the background without blocking the conversation. */
			asyncExecution?: boolean | null;
			/** A map of input names to the values the agent supplies when calling the tool. */
			inputVariables?: Record<
				string,
				{
					description?: string | null;
					defaultValue?: VoiceflowDefaultValueString | null;
					functionInputVariableID?: string | null;
					captureType?: VoiceflowToolNodeCaptureType | null;
					/** Whether the agent must supply a value for this input. Omit it and the API infers: false when defaultValue holds a secret reference (the secret is injected and the model is never asked for it), true otherwise. Sending true together with a secret defaultValue is rejected. */
					required?: boolean | null;
				}
			> | null;
			/** A map of variable names to the parts of the tool response captured into them. */
			captureResponse?: Record<
				string,
				VoiceflowToolNodeDataFunctionCaptureResponse
			> | null;
	  }
	| {
			id?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			messages?: VoiceflowStableToolMessages | null;
			/** The sound played while the tool runs, as the editor sets it, or null for none. */
			toolSound?: VoiceflowToolNodeDataToolSound | null;
			/** A description of what the tool does, used by the agent to decide when to call it. */
			description?: string | null;
			/** A map of tool input names to the variables or entities whose values are captured into them. */
			captureInputVariables?: Record<
				string,
				VoiceflowAgentToolCaptureInputVariable
			> | null;
			/** Discriminator indicating this tool calls a tool from an MCP server. */
			type?: string | null;
			/** The ID of the MCP tool resource this tool calls. */
			mcpToolID?: string | null;
			/** A map of input names to the values the agent supplies when calling the tool. */
			inputVariables?: Record<
				string,
				{
					description?: string | null;
					defaultValue?: VoiceflowDefaultValueString | null;
					mcpIntegrationVariableName?: string | null;
					captureType?: VoiceflowToolNodeCaptureType | null;
					/** Whether the agent must supply a value for this input. Omit it and the API infers: false when defaultValue holds a secret reference (the secret is injected and the model is never asked for it), true otherwise. Sending true together with a secret defaultValue is rejected. */
					required?: boolean | null;
				}
			> | null;
			/** A map of variable names to the parts of the tool response captured into them. */
			captureResponse?: Record<
				string,
				VoiceflowToolNodeDataMcpIntegrationCaptureResponse
			> | null;
	  }
	| {
			id?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			messages?: VoiceflowStableToolMessages | null;
			/** The sound played while the tool runs, as the editor sets it, or null for none. */
			toolSound?: VoiceflowToolNodeDataToolSound | null;
			/** A description of what the tool does, used by the agent to decide when to call it. */
			description?: string | null;
			/** A map of tool input names to the variables or entities whose values are captured into them. */
			captureInputVariables?: Record<
				string,
				VoiceflowAgentToolCaptureInputVariable
			> | null;
			/** Discriminator indicating this tool calls a connected first-party integration. */
			type?: string | null;
			/** The ID of the integration tool resource this tool calls. */
			integrationToolID?: string | null;
			/** A map of input names to the values the agent supplies when calling the tool. */
			inputVariables?: Record<
				string,
				{
					description?: string | null;
					defaultValue?: VoiceflowDefaultValueString | null;
					integrationToolVariableName?: string | null;
					captureType?: VoiceflowToolNodeCaptureType | null;
					/** Whether the agent must supply a value for this input. Omit it and the API infers: false when defaultValue holds a secret reference (the secret is injected and the model is never asked for it), true otherwise. Sending true together with a secret defaultValue is rejected. */
					required?: boolean | null;
				}
			> | null;
			/** A map of variable names to the parts of the tool response captured into them. */
			captureResponse?: Record<
				string,
				VoiceflowToolNodeDataIntegrationCaptureResponse
			> | null;
			/** The refined schema of nested inputs the editor stores for some integrations, keyed by input. Copy it as read; null when there is none. */
			extendedInputVariables?: Record<
				string,
				VoiceflowToolExtendedInputVariable
			> | null;
	  }
	| VoiceflowStableWorkflowTool;

export type VoiceflowStableToolCreateManyResponse = {
	tools?: Array<VoiceflowStableToolV2> | null;
	/** References this write kept as literal text instead of binding, each with the reason. The write still succeeded. */
	unresolvedReferences?: Array<VoiceflowStableUnresolvedReference> | null;
};

export type VoiceflowStableToolListItemV2 =
	| {
			id?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			messages?: VoiceflowStableToolMessages | null;
			/** The sound played while the tool runs, as the editor sets it, or null for none. */
			toolSound?: VoiceflowToolNodeDataToolSound | null;
			/** A description of what the tool does, used by the agent to decide when to call it. */
			description?: string | null;
			/** A map of tool input names to the variables or entities whose values are captured into them. */
			captureInputVariables?: Record<
				string,
				VoiceflowAgentToolCaptureInputVariable
			> | null;
			/** Discriminator indicating this tool executes a saved API request. */
			type?: string | null;
			/** The ID of the API resource this tool executes. */
			apiToolID?: string | null;
			/** When enabled, the tool runs in the background without blocking the conversation. */
			asyncExecution?: boolean | null;
			/** A map of input names to the values the agent supplies when calling the tool. */
			inputVariables?: Record<
				string,
				{
					description?: string | null;
					defaultValue?: VoiceflowDefaultValueString | null;
					apiToolInputVariableID?: string | null;
					captureType?: VoiceflowToolNodeCaptureType | null;
					/** Whether the agent must supply a value for this input. Omit it and the API infers: false when defaultValue holds a secret reference (the secret is injected and the model is never asked for it), true otherwise. Sending true together with a secret defaultValue is rejected. */
					required?: boolean | null;
				}
			> | null;
			/** A map of variable names to the parts of the tool response captured into them. */
			captureResponse?: Record<
				string,
				VoiceflowToolNodeDataAPICaptureResponse
			> | null;
	  }
	| {
			id?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			messages?: VoiceflowStableToolMessages | null;
			/** The sound played while the tool runs, as the editor sets it, or null for none. */
			toolSound?: VoiceflowToolNodeDataToolSound | null;
			/** A description of what the tool does, used by the agent to decide when to call it. */
			description?: string | null;
			/** A map of tool input names to the variables or entities whose values are captured into them. */
			captureInputVariables?: Record<
				string,
				VoiceflowAgentToolCaptureInputVariable
			> | null;
			/** Discriminator indicating this tool executes a custom function. */
			type?: string | null;
			/** The ID of the function resource this tool executes. */
			functionID?: string | null;
			/** When enabled, the tool runs in the background without blocking the conversation. */
			asyncExecution?: boolean | null;
			/** A map of input names to the values the agent supplies when calling the tool. */
			inputVariables?: Record<
				string,
				{
					description?: string | null;
					defaultValue?: VoiceflowDefaultValueString | null;
					functionInputVariableID?: string | null;
					captureType?: VoiceflowToolNodeCaptureType | null;
					/** Whether the agent must supply a value for this input. Omit it and the API infers: false when defaultValue holds a secret reference (the secret is injected and the model is never asked for it), true otherwise. Sending true together with a secret defaultValue is rejected. */
					required?: boolean | null;
				}
			> | null;
			/** A map of variable names to the parts of the tool response captured into them. */
			captureResponse?: Record<
				string,
				VoiceflowToolNodeDataFunctionCaptureResponse
			> | null;
	  }
	| {
			id?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			messages?: VoiceflowStableToolMessages | null;
			/** The sound played while the tool runs, as the editor sets it, or null for none. */
			toolSound?: VoiceflowToolNodeDataToolSound | null;
			/** A description of what the tool does, used by the agent to decide when to call it. */
			description?: string | null;
			/** A map of tool input names to the variables or entities whose values are captured into them. */
			captureInputVariables?: Record<
				string,
				VoiceflowAgentToolCaptureInputVariable
			> | null;
			/** Discriminator indicating this tool calls a tool from an MCP server. */
			type?: string | null;
			/** The ID of the MCP tool resource this tool calls. */
			mcpToolID?: string | null;
			/** A map of input names to the values the agent supplies when calling the tool. */
			inputVariables?: Record<
				string,
				{
					description?: string | null;
					defaultValue?: VoiceflowDefaultValueString | null;
					mcpIntegrationVariableName?: string | null;
					captureType?: VoiceflowToolNodeCaptureType | null;
					/** Whether the agent must supply a value for this input. Omit it and the API infers: false when defaultValue holds a secret reference (the secret is injected and the model is never asked for it), true otherwise. Sending true together with a secret defaultValue is rejected. */
					required?: boolean | null;
				}
			> | null;
			/** A map of variable names to the parts of the tool response captured into them. */
			captureResponse?: Record<
				string,
				VoiceflowToolNodeDataMcpIntegrationCaptureResponse
			> | null;
	  }
	| {
			id?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			messages?: VoiceflowStableToolMessages | null;
			/** The sound played while the tool runs, as the editor sets it, or null for none. */
			toolSound?: VoiceflowToolNodeDataToolSound | null;
			/** A description of what the tool does, used by the agent to decide when to call it. */
			description?: string | null;
			/** A map of tool input names to the variables or entities whose values are captured into them. */
			captureInputVariables?: Record<
				string,
				VoiceflowAgentToolCaptureInputVariable
			> | null;
			/** Discriminator indicating this tool calls a connected first-party integration. */
			type?: string | null;
			/** The ID of the integration tool resource this tool calls. */
			integrationToolID?: string | null;
			/** A map of input names to the values the agent supplies when calling the tool. */
			inputVariables?: Record<
				string,
				{
					description?: string | null;
					defaultValue?: VoiceflowDefaultValueString | null;
					integrationToolVariableName?: string | null;
					captureType?: VoiceflowToolNodeCaptureType | null;
					/** Whether the agent must supply a value for this input. Omit it and the API infers: false when defaultValue holds a secret reference (the secret is injected and the model is never asked for it), true otherwise. Sending true together with a secret defaultValue is rejected. */
					required?: boolean | null;
				}
			> | null;
			/** A map of variable names to the parts of the tool response captured into them. */
			captureResponse?: Record<
				string,
				VoiceflowToolNodeDataIntegrationCaptureResponse
			> | null;
	  }
	| VoiceflowStableWorkflowTool;

export type VoiceflowStableToolListResponseV2 = {
	tools?: Array<VoiceflowStableToolListItemV2> | null;
};

export type VoiceflowStableToolMessageGenerative = {
	enabled?: boolean | null;
	examples?: Array<VoiceflowMarkdownLikeString> | null;
};

export type VoiceflowStableToolMessages = {
	generative?: {
		execution?: VoiceflowStableToolMessageGenerative | null;
		failure?: VoiceflowStableToolMessageGenerative | null;
		delay?: VoiceflowStableToolMessageGenerative | null;
		completion?: VoiceflowStableToolMessageGenerative | null;
	} | null;
	delayMessageID?: string | null;
	failureMessageID?: string | null;
	executionMessageID?: string | null;
	completionMessageID?: string | null;
	delayMessageSeconds?: number | null;
};

export type VoiceflowStableToolMoveResponse = {
	tool?: VoiceflowStableToolV2 | null;
};

export type VoiceflowStableToolReadResponse = {
	tool?: VoiceflowStableToolAttachmentV2 | null;
};

export type VoiceflowStableToolResponseV2 = {
	tool?: VoiceflowStableToolAttachmentV2 | null;
	/** References this write kept as literal text instead of binding, each with the reason. The write still succeeded. */
	unresolvedReferences?: Array<VoiceflowStableUnresolvedReference> | null;
};

export type VoiceflowStableToolV2 =
	| {
			id?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			messages?: VoiceflowStableToolMessages | null;
			/** The sound played while the tool runs, as the editor sets it, or null for none. */
			toolSound?: VoiceflowToolNodeDataToolSound | null;
			/** A description of what the tool does, used by the agent to decide when to call it. */
			description?: string | null;
			/** A map of tool input names to the variables or entities whose values are captured into them. */
			captureInputVariables?: Record<
				string,
				VoiceflowAgentToolCaptureInputVariable
			> | null;
			/** Discriminator indicating this tool executes a saved API request. */
			type?: string | null;
			/** The ID of the API resource this tool executes. */
			apiToolID?: string | null;
			/** When enabled, the tool runs in the background without blocking the conversation. */
			asyncExecution?: boolean | null;
			/** A map of input names to the values the agent supplies when calling the tool. */
			inputVariables?: Record<
				string,
				{
					description?: string | null;
					defaultValue?: VoiceflowDefaultValueString | null;
					apiToolInputVariableID?: string | null;
					captureType?: VoiceflowToolNodeCaptureType | null;
					/** Whether the agent must supply a value for this input. Omit it and the API infers: false when defaultValue holds a secret reference (the secret is injected and the model is never asked for it), true otherwise. Sending true together with a secret defaultValue is rejected. */
					required?: boolean | null;
				}
			> | null;
			/** A map of variable names to the parts of the tool response captured into them. */
			captureResponse?: Record<
				string,
				VoiceflowToolNodeDataAPICaptureResponse
			> | null;
	  }
	| {
			id?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			messages?: VoiceflowStableToolMessages | null;
			/** The sound played while the tool runs, as the editor sets it, or null for none. */
			toolSound?: VoiceflowToolNodeDataToolSound | null;
			/** A description of what the tool does, used by the agent to decide when to call it. */
			description?: string | null;
			/** A map of tool input names to the variables or entities whose values are captured into them. */
			captureInputVariables?: Record<
				string,
				VoiceflowAgentToolCaptureInputVariable
			> | null;
			/** Discriminator indicating this tool executes a custom function. */
			type?: string | null;
			/** The ID of the function resource this tool executes. */
			functionID?: string | null;
			/** When enabled, the tool runs in the background without blocking the conversation. */
			asyncExecution?: boolean | null;
			/** A map of input names to the values the agent supplies when calling the tool. */
			inputVariables?: Record<
				string,
				{
					description?: string | null;
					defaultValue?: VoiceflowDefaultValueString | null;
					functionInputVariableID?: string | null;
					captureType?: VoiceflowToolNodeCaptureType | null;
					/** Whether the agent must supply a value for this input. Omit it and the API infers: false when defaultValue holds a secret reference (the secret is injected and the model is never asked for it), true otherwise. Sending true together with a secret defaultValue is rejected. */
					required?: boolean | null;
				}
			> | null;
			/** A map of variable names to the parts of the tool response captured into them. */
			captureResponse?: Record<
				string,
				VoiceflowToolNodeDataFunctionCaptureResponse
			> | null;
	  }
	| {
			id?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			messages?: VoiceflowStableToolMessages | null;
			/** The sound played while the tool runs, as the editor sets it, or null for none. */
			toolSound?: VoiceflowToolNodeDataToolSound | null;
			/** A description of what the tool does, used by the agent to decide when to call it. */
			description?: string | null;
			/** A map of tool input names to the variables or entities whose values are captured into them. */
			captureInputVariables?: Record<
				string,
				VoiceflowAgentToolCaptureInputVariable
			> | null;
			/** Discriminator indicating this tool calls a tool from an MCP server. */
			type?: string | null;
			/** The ID of the MCP tool resource this tool calls. */
			mcpToolID?: string | null;
			/** A map of input names to the values the agent supplies when calling the tool. */
			inputVariables?: Record<
				string,
				{
					description?: string | null;
					defaultValue?: VoiceflowDefaultValueString | null;
					mcpIntegrationVariableName?: string | null;
					captureType?: VoiceflowToolNodeCaptureType | null;
					/** Whether the agent must supply a value for this input. Omit it and the API infers: false when defaultValue holds a secret reference (the secret is injected and the model is never asked for it), true otherwise. Sending true together with a secret defaultValue is rejected. */
					required?: boolean | null;
				}
			> | null;
			/** A map of variable names to the parts of the tool response captured into them. */
			captureResponse?: Record<
				string,
				VoiceflowToolNodeDataMcpIntegrationCaptureResponse
			> | null;
	  }
	| {
			id?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			messages?: VoiceflowStableToolMessages | null;
			/** The sound played while the tool runs, as the editor sets it, or null for none. */
			toolSound?: VoiceflowToolNodeDataToolSound | null;
			/** A description of what the tool does, used by the agent to decide when to call it. */
			description?: string | null;
			/** A map of tool input names to the variables or entities whose values are captured into them. */
			captureInputVariables?: Record<
				string,
				VoiceflowAgentToolCaptureInputVariable
			> | null;
			/** Discriminator indicating this tool calls a connected first-party integration. */
			type?: string | null;
			/** The ID of the integration tool resource this tool calls. */
			integrationToolID?: string | null;
			/** A map of input names to the values the agent supplies when calling the tool. */
			inputVariables?: Record<
				string,
				{
					description?: string | null;
					defaultValue?: VoiceflowDefaultValueString | null;
					integrationToolVariableName?: string | null;
					captureType?: VoiceflowToolNodeCaptureType | null;
					/** Whether the agent must supply a value for this input. Omit it and the API infers: false when defaultValue holds a secret reference (the secret is injected and the model is never asked for it), true otherwise. Sending true together with a secret defaultValue is rejected. */
					required?: boolean | null;
				}
			> | null;
			/** A map of variable names to the parts of the tool response captured into them. */
			captureResponse?: Record<
				string,
				VoiceflowToolNodeDataIntegrationCaptureResponse
			> | null;
			/** The refined schema of nested inputs the editor stores for some integrations, keyed by input. Copy it as read; null when there is none. */
			extendedInputVariables?: Record<
				string,
				VoiceflowToolExtendedInputVariable
			> | null;
	  };

export type VoiceflowStableTranscriptEvaluationValue = {
	/** The ID of the evaluation definition. Pass it in `evaluationIDs` to queue runs, or as `filters[].id`. */
	id?: string | null;
	name?: string | null;
	type?: string | null;
	/** The result, typed by `type`. */
	value?: (boolean | number | string) | null;
};

export type VoiceflowStableTranscriptFile = {
	/** A stable, opaque identifier for the file. Unlike `url`, it does not change between requests. */
	id?: string | null;
	/** The original name of the uploaded file, when recorded. */
	filename?: string | null;
	/** The MIME type of the file. */
	mimeType?: string | null;
	/** The size of the file in bytes, when recorded. */
	size?: number | null;
	/** A presigned GET URL for downloading the file. */
	url?: string | null;
	/** ISO 8601 timestamp after which the presigned `url` is no longer valid. */
	expiresAt?: string | null;
};

export type VoiceflowStableTranscriptFilesResponse = {
	/** The files attached to the transcript that are stored on Voiceflow. */
	files?: Array<VoiceflowStableTranscriptFile> | null;
};

export type VoiceflowStableTranscriptGetResponseV2 =
	| {
			format?: string | null;
			transcript?: VoiceflowStableTranscriptSummary | null;
			/** One entry per event, in order, each with a `role` and a `time`. */
			turns?: Array<Record<string, VoiceflowJsonValue>> | null;
			/** The tool calls, with inputs and outputs cut. */
			toolCalls?: Array<Record<string, VoiceflowJsonValue>> | null;
			/** User and agent turns. */
			turnCount?: number | null;
	  }
	| {
			format?: string | null;
			transcript?: VoiceflowStableTranscriptSummary | null;
			/** One entry per event, in order, each with a `role` and a `time`. */
			turns?: Array<Record<string, VoiceflowJsonValue>> | null;
	  }
	| {
			format?: string | null;
			transcript?: VoiceflowStableTranscriptSummary | null;
			logs?: Array<{
				type?: string | null;
				data?:
					| (
							| (string | number | boolean)
							| Array<VoiceflowJsonValue>
							| Record<string, VoiceflowJsonValue>
					  )
					| null;
				createdAt?: string | null;
				updatedAt?: string | null;
			}> | null;
	  };

export type VoiceflowStableTranscriptGrepHit = {
	transcriptID?: string | null;
	/** How many dialogue lines matched. */
	matches?: number | null;
	/** Up to 5 matching lines, each cut to 240 characters. */
	snippets?: Array<string> | null;
};

export type VoiceflowStableTranscriptGrepResponse = {
	pattern?: string | null;
	/** Transcripts scanned. */
	scanned?: number | null;
	/** Transcripts with at least one match. */
	matched?: number | null;
	/** More transcripts were in the range, or more unique transcriptIDs were given, than were scanned; `note` says what to do. */
	capped?: boolean | null;
	/** Transcripts whose log could not be read. */
	errored?: number | null;
	/** Given transcriptIDs that do not belong to this project. */
	skipped?: number | null;
	note?: string | null;
	/** The pattern ran as plain text; `note` says why. */
	literalText?: boolean | null;
	hits?: Array<VoiceflowStableTranscriptGrepHit> | null;
};

export type VoiceflowStableTranscriptProperty = {
	id?: string | null;
	name?: string | null;
	/** Whether this is a built-in property, which cannot be updated, deleted or have its value set. */
	default?: boolean | null;
	/** The type of value the property holds. */
	type?: string | null;
	/** The ID of the project the property belongs to. */
	projectID?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

export type VoiceflowStableTranscriptPropertyListResponse = {
	properties?: Array<VoiceflowStableTranscriptProperty> | null;
};

export type VoiceflowStableTranscriptPropertyResponse = {
	property?: VoiceflowStableTranscriptProperty | null;
};

export type VoiceflowStableTranscriptSearchResponseV2 = {
	transcripts?: Array<VoiceflowStableTranscriptSummary> | null;
	returned?: number | null;
	/** True when the page is full, so more transcripts may match. Page with `skip`. */
	hasMore?: boolean | null;
};

export type VoiceflowStableTranscriptSummary = {
	id?: string | null;
	/** The ID of the conversation session this transcript was recorded from. */
	sessionID?: string | null;
	createdAt?: string | null;
	/** `null` while the conversation is still open. */
	endedAt?: string | null;
	/** Seconds from the first message to the end. `null` while the conversation is still open. */
	durationSeconds?: number | null;
	/** The alias of the environment the conversation happened in. `null` for legacy conversations recorded before environments existed, as well as deleted environments. */
	environmentAlias?: string | null;
	/** Whether the conversation happened on the draft or published version of the environment. `null` for legacy conversations recorded before environments existed, or when the version is no longer tracked by the environment. */
	version?: string | null;
	properties?: Array<VoiceflowStableTranscriptValue> | null;
	evaluations?: Array<VoiceflowStableTranscriptEvaluationValue> | null;
	/** A link that opens the transcript in Voiceflow. */
	creatorURL?: string | null;
};

export type VoiceflowStableTranscriptValue = {
	/** The ID of the property definition. Pass it as `filters[].id` to narrow a search. */
	id?: string | null;
	name?: string | null;
	/** The value recorded for this transcript. */
	value?: string | null;
};

export type VoiceflowStableUnresolvedMention = {
	/** Dotted path of the markdown field that carried it, e.g. `instructions` or `playbooks[3].instructions`. */
	path?: string | null;
	/** The mention as written, without backticks. */
	mention?: string | null;
};

export type VoiceflowStableUnresolvedReference = {
	/** Dotted path of the field that carried it, e.g. `knowledgeBaseTool.filters[0].defaultValue`. */
	path?: string | null;
	/** The reference as written, without braces. */
	token?: string | null;
	/** `unknown`: no variable or entity of that name. `secret-not-allowed`: the name is a project secret and this field does not accept one. `path-on-non-variable`: only a variable has fields. `resource-id`: a bare resource id, not a name. `invalid-name`: outside the `^\w{1,64}$` name grammar.… */
	reason?: string | null;
};

export type VoiceflowStableUpdateResponse = {
	/** A human-readable message confirming the update. */
	message?: string | null;
};

export type VoiceflowStableVariableListResponseV2 = {
	variables?: Array<VoiceflowStableVariableV2> | null;
};

export type VoiceflowStableVariableResponseV2 = {
	variable?: VoiceflowStableVariableV2 | null;
};

export type VoiceflowStableVariableV2 = {
	id?: string | null;
	/** The name of the variable. This is what a {token} in a text field binds to, so a name outside letters, digits and underscores can never be referenced. */
	name?: string | null;
	/** The display color of the variable in the Voiceflow editor. */
	color?: string | null;
	/** Whether this is a built-in system variable, which cannot be updated or deleted. */
	isSystem?: boolean | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	/** A short description of what the variable stores. */
	description?: string | null;
	/** The initial value of the variable at the start of a conversation. */
	defaultValue?: string | null;
};

export type VoiceflowStableVoiceCatalogSearchResponse = {
	/** This page of the matching voices, best match first. */
	voices?: Array<VoiceflowStableCatalogVoice> | null;
	/** How many voices match, across every page. */
	total?: number | null;
	/** The offset of the next page, or null when this page reaches the last match. */
	nextOffset?: number | null;
};

export type VoiceflowStableWebSearchTool = {
	enabled?: boolean | null;
	messages?: VoiceflowStableToolMessages | null;
	toolSound?: VoiceflowToolNodeDataToolSound | null;
	description?: string | null;
	allowedDomains?: Array<string> | null;
	sourceUrlsCount?: number | null;
};

export type VoiceflowStableWidget = {
	/** Which surface the embed runs: `chat` for a text chat widget, `voice` for a click-to-call widget. It selects whether the `chat` or the `voice` block is applied at runtime; the other is kept but ignored. */
	type?: VoiceflowWidgetSettingsWidgetType | null;
	/** The chat surface, applied when `type` is `chat`: how it renders on the page (floating `widget`, inline `embed`, or `popover`), its header and agent images, the opening banner, the input placeholder, the privacy and AI disclaimers, voice input and output, file upload, and the end-of-conversation… */
	chat?: VoiceflowWidgetSettingsChatSettings | null;
	/** The voice surface, applied when `type` is `voice`: how the call screen renders, and the copy shown through a call — the call-to-action, the start and end button labels, and the listening and talking states. */
	voice?: VoiceflowWidgetSettingsVoiceSettings | null;
	/** Chrome shared by both surfaces: the launcher, the primary color and its palette, the font, the position and spacing on the page, the width, the Voiceflow footer link, and where the conversation is persisted between page loads. */
	common?: VoiceflowWidgetSettingsCommonSettings | null;
	/** Approved-domain allowlisting and transcript controls. Absent on a project that has never configured it. Writing this block requires a plan entitlement. */
	security?: VoiceflowWidgetSettingsSecuritySettings | null;
};

export type VoiceflowStableWidgetGetSnippetResponse = {
	/** The complete `<script>` tag to paste into the website, just before the closing `</body>` of every page the widget should appear on. Already filled in with the right verification key, runtime endpoints and render block — it is meant to be copied verbatim, not edited. */
	snippet?: string | null;
};

export type VoiceflowStableWidgetResponse = {
	/** The widget configuration stored on the environment's draft version. */
	widget?: VoiceflowStableWidget | null;
};

export type VoiceflowStableWorkflowArrangeResponse = {
	/** What was written. */
	message?: string | null;
	/** Each block that moved, with its new position. */
	moved?: Array<{
		blockID?: string | null;
		x?: number | null;
		y?: number | null;
	}> | null;
};

export type VoiceflowStableWorkflowBlock = {
	id?: string | null;
	name?: string | null;
	/** Every step port that links to this block. */
	inboundFrom?: Array<VoiceflowStableWorkflowInbound> | null;
	/** The steps in the order they run. */
	steps?: Array<VoiceflowStableWorkflowStep> | null;
};

export type VoiceflowStableWorkflowBlockWriteResponseV2 = {
	message?: string | null;
	block?: VoiceflowStableWorkflowBlock | null;
	/** Every key in the request, mapped to the ID the server created. */
	ids?: Record<string, string> | null;
	/** References this write kept as literal text instead of binding, each with the reason. The write still succeeded. */
	unresolvedReferences?: Array<VoiceflowStableUnresolvedReference> | null;
	/** Present when from already led to another block: the link this call replaced. */
	replacedLink?: VoiceflowStableWorkflowReplacedLink | null;
};

export type VoiceflowStableWorkflowBlocksAddResponse = {
	/** What was written. */
	message?: string | null;
	/** The new blocks, in the order you sent them. */
	blocks?: Array<VoiceflowStableWorkflowBlock> | null;
	/** Every key in the request, mapped to the ID the server created. */
	ids?: Record<string, string> | null;
	/** The from ports, each with the block it led to before. */
	linked?: Array<VoiceflowStableWorkflowLinkedExit> | null;
	/** References this write kept as literal text instead of binding, each with the reason. The write still succeeded. */
	unresolvedReferences?: Array<VoiceflowStableUnresolvedReference> | null;
};

export type VoiceflowStableWorkflowBranchWriteResponse = {
	/** What was written. */
	message?: string | null;
	/** The branch ID. It is also the port key that link and unlink take. */
	branchID?: string | null;
	step?: VoiceflowStableWorkflowStep | null;
	/** References this write kept as literal text instead of binding, each with the reason. The write still succeeded. */
	unresolvedReferences?: Array<VoiceflowStableUnresolvedReference> | null;
};

export type VoiceflowStableWorkflowClearedLink = {
	/** The step whose port lost its link. */
	stepID?: string | null;
	/** The port key, for example fail or a path ID. */
	port?: string | null;
	/** The block the path reached before the write, after any actions. Null when it reached no block. */
	to?: string | null;
	/** The actions that ran on this exit. They were deleted with the link. */
	actions?: Array<string> | null;
};

export type VoiceflowStableWorkflowCreateResponse = {
	workflow?: {
		id?: string | null;
	} | null;
	entry?: {
		stepID?: string | null;
		next?: string | null;
	} | null;
	/** Every key in the request, mapped to the ID the server created. */
	ids?: Record<string, string> | null;
	warnings?: Array<VoiceflowStableWorkflowDiagnostic> | null;
	/** References this write kept as literal text instead of binding, each with the reason. The write still succeeded. */
	unresolvedReferences?: Array<VoiceflowStableUnresolvedReference> | null;
};

export type VoiceflowStableWorkflowCrewExitMessages = {
	generative?: {
		execution?: VoiceflowStableToolMessageGenerative | null;
		failure?: VoiceflowStableToolMessageGenerative | null;
		delay?: VoiceflowStableToolMessageGenerative | null;
		completion?: VoiceflowStableToolMessageGenerative | null;
	} | null;
	delayMessageID?: string | null;
	failureMessageID?: string | null;
	executionMessageID?: string | null;
	completionMessageID?: string | null;
};

export type VoiceflowStableWorkflowDiagnostic = {
	code?: VoiceflowStableWorkflowDiagnosticCode | null;
	/** What is wrong, in one or two sentences, naming the step, block and port. */
	detail?: string | null;
};

export type VoiceflowStableWorkflowDiagnosticCode = string;

export type VoiceflowStableWorkflowDuplicateResponse = {
	message?: string | null;
	/** The copy. */
	workflow?: {
		id?: string | null;
		name?: string | null;
	} | null;
	/** The original ID of each copied resource, mapped to the ID of its copy. Block and step IDs do not change. */
	ids?: {
		/** Each message the original's steps say, mapped to its copy. */
		messages?: Record<string, string> | null;
		/** Each prompt the original's steps and their messages use, mapped to its copy. */
		prompts?: Record<string, string> | null;
		/** Each playbook a Playbook or Crew step runs, mapped to its copy. The copy attaches the same tools. */
		playbooks?: Record<string, string> | null;
		/** Each agent an Operator step runs, mapped to its copy. */
		operatorAgents?: Record<string, string> | null;
	} | null;
};

/** How the step leaves. sequential: it continues to the step below it, or through next when it is last. branch: it leaves through one of its links, so it must be last. async-branch: a Card or Carousel, whose linked buttons run from any position. terminal: it ends the path. */
export type VoiceflowStableWorkflowExitClass = string;

export type VoiceflowStableWorkflowHandoffConfig =
	| {
			provider?: string | null;
			menuID?: VoiceflowVariableReferenceString | null;
			userID?: VoiceflowVariableReferenceString | null;
			userEmail?: VoiceflowVariableReferenceString | null;
			userLanguage?: VoiceflowVariableReferenceString | null;
			metadata?: VoiceflowVariableReferenceString | null;
	  }
	| {
			provider?: string | null;
			integrationId?: VoiceflowVariableReferenceString | null;
			userEmail?: VoiceflowVariableReferenceString | null;
			customerName?: VoiceflowVariableReferenceString | null;
			customerAccountId?: VoiceflowVariableReferenceString | null;
			queueName?: VoiceflowVariableReferenceString | null;
			queueId?: VoiceflowVariableReferenceString | null;
			inactivityTimeout?: VoiceflowVariableReferenceString | null;
			metadata?: VoiceflowVariableReferenceString | null;
	  }
	| {
			provider?: string | null;
			endUserId?: VoiceflowVariableReferenceString | null;
			userEmail?: VoiceflowVariableReferenceString | null;
			customerName?: VoiceflowVariableReferenceString | null;
			userLanguage?: VoiceflowVariableReferenceString | null;
			assignedTeamId?: VoiceflowVariableReferenceString | null;
			brand?: VoiceflowVariableReferenceString | null;
			title?: VoiceflowVariableReferenceString | null;
			metadata?: VoiceflowVariableReferenceString | null;
	  }
	| {
			provider?: string | null;
			endUserId?: VoiceflowVariableReferenceString | null;
			userEmail?: VoiceflowVariableReferenceString | null;
			customerName?: VoiceflowVariableReferenceString | null;
			userLanguage?: VoiceflowVariableReferenceString | null;
			queueId?: VoiceflowVariableReferenceString | null;
			metadata?: VoiceflowVariableReferenceString | null;
	  }
	| {
			provider?: string | null;
			endUserId?: VoiceflowVariableReferenceString | null;
			userEmail?: VoiceflowVariableReferenceString | null;
			customerName?: VoiceflowVariableReferenceString | null;
			userLanguage?: VoiceflowVariableReferenceString | null;
			groupId?: VoiceflowVariableReferenceString | null;
			brandId?: VoiceflowVariableReferenceString | null;
			priority?: VoiceflowVariableReferenceString | null;
			metadata?: VoiceflowVariableReferenceString | null;
	  }
	| {
			provider?: string | null;
			endUserId?: VoiceflowVariableReferenceString | null;
			userEmail?: VoiceflowVariableReferenceString | null;
			userPhone?: VoiceflowVariableReferenceString | null;
			customerName?: VoiceflowVariableReferenceString | null;
			userLanguage?: VoiceflowVariableReferenceString | null;
			queueId?: VoiceflowVariableReferenceString | null;
			metadata?: VoiceflowVariableReferenceString | null;
	  };

export type VoiceflowStableWorkflowInbound = {
	stepID?: string | null;
	port?: string | null;
};

export type VoiceflowStableWorkflowLink = {
	/** The port key: next, else, fail, no-reply, conversation-turn, or the ID of a branch or path. */
	port?: string | null;
	label?: string | null;
	/** The block this port reaches. With actions, the block after the last action. Null when it points nowhere, or when its actions end the path. */
	to?: string | null;
	/** The port actions this exit runs, in order, before it reaches to. */
	actions?: Array<VoiceflowStableWorkflowPortAction> | null;
	/** Present when this link does not run, because the step is not the last of its block. */
	overridden?: boolean | null;
	/** With overridden: the step that runs instead. */
	effectiveTo?: string | null;
};

export type VoiceflowStableWorkflowLinkManyResponse = {
	/** What was written. */
	message?: string | null;
	/** Every port in the order you sent them, with the block it led to before. */
	linked?: Array<VoiceflowStableWorkflowLinkedExit> | null;
};

export type VoiceflowStableWorkflowLinkResponse = {
	message?: string | null;
	link?: {
		stepID?: string | null;
		port?: string | null;
		/** The block the port leads to now, or null. */
		to?: string | null;
	} | null;
};

export type VoiceflowStableWorkflowLinkResponseV2 = {
	message?: string | null;
	link?: {
		stepID?: string | null;
		port?: string | null;
		/** The block the port leads to now, or null. */
		to?: string | null;
	} | null;
	/** Present when the port already led to another block: the link this call replaced. */
	replacedLink?: VoiceflowStableWorkflowReplacedLink | null;
};

export type VoiceflowStableWorkflowLinkedExit = {
	/** The step that owns the port, or the start node. */
	stepID?: string | null;
	port?: string | null;
	/** The block the port leads to now. */
	to?: string | null;
	/** What the port led to before this call, after any actions: a block, or a step an older link stored. null when it led nowhere. When it is neither null nor to, the port no longer leads there: tell the user. */
	replaced?: string | null;
};

export type VoiceflowStableWorkflowNoMatch = {
	/** Whether the no-match path is on: the step then leaves through its else port. */
	enabled?: boolean | null;
	/** The message said when the reply matches nothing, or null. */
	repromptID?: string | null;
};

export type VoiceflowStableWorkflowNoReply = {
	/** Whether the no-reply path is on: the step then leaves through its no-reply port. */
	enabled?: boolean | null;
	/** The message said when the user does not reply, or null. */
	repromptID?: string | null;
	/** Seconds to wait for a reply, or null for the default. */
	inactivityTime?: number | null;
};

/** One action on an exit. Actions run in array order. */
export type VoiceflowStableWorkflowPortAction = {
	/** The action ID. Use it with the step operations to read, change or delete this action. */
	id?: string | null;
	kind?: VoiceflowStableWorkflowStepKind | null;
	content?: VoiceflowStableWorkflowStepContent | null;
	warnings?: Array<VoiceflowStableWorkflowDiagnostic> | null;
};

export type VoiceflowStableWorkflowPortActionRef = {
	/** The step, or the start node, whose exit runs this action. */
	stepID?: string | null;
	/** The port key of that exit. */
	port?: string | null;
	/** The position of the action in the list, from 0. */
	index?: number | null;
};

export type VoiceflowStableWorkflowPortActionsOrderResponse = {
	/** What was written. */
	message?: string | null;
	stepID?: string | null;
	port?: string | null;
	/** The action IDs in their new order. */
	actions?: Array<string> | null;
	/** The block the path reaches after the actions. Reordering keeps it. */
	to?: string | null;
};

export type VoiceflowStableWorkflowPortActionsWriteResponse = {
	/** What was written. */
	message?: string | null;
	/** The step that owns the exit, or the start node. */
	stepID?: string | null;
	port?: string | null;
	link?: VoiceflowStableWorkflowLink | null;
	/** The block the exit continued to before this write. Dropped because the actions now end the path. */
	clearedTo?: string | null;
	/** References this write kept as literal text instead of binding, each with the reason. The write still succeeded. */
	unresolvedReferences?: Array<VoiceflowStableUnresolvedReference> | null;
};

export type VoiceflowStableWorkflowRawReadResponse = {
	workflow?: {
		id?: string | null;
		name?: string | null;
		/** The canvas the nodes belong to. A Go to block into this workflow names it. */
		diagramID?: string | null;
	} | null;
	/** The stored nodes by ID: blocks, steps, the Start and action lists. A block lists its step IDs in data.steps, and ports keep their targets in data.portsV2. Text the canvas stores as rich text reads as a string, with {name} for a variable, entity or secret and `name` for a tool, playbook or… */
	nodes?: Record<string, Record<string, VoiceflowJsonValue>> | null;
	/** IDs in blockIDs that name no block or Start in this workflow. */
	missingBlockIDs?: Array<string> | null;
};

export type VoiceflowStableWorkflowReadListResponse = {
	/** Oldest first. */
	workflows?: Array<VoiceflowStableWorkflowSummary> | null;
	/** Present when more workflows follow. Send it as cursor. */
	nextCursor?: string | null;
};

export type VoiceflowStableWorkflowReadResponse = {
	workflow?: {
		id?: string | null;
		name?: string | null;
		description?: string | null;
		counts?: {
			blocks?: number | null;
			steps?: number | null;
			unreachableBlocks?: number | null;
			danglingLinks?: number | null;
		} | null;
	} | null;
	entry?: {
		/** The start node. */
		stepID?: string | null;
		name?: string | null;
		/** The block the workflow starts in, or null. With actions, the block reached after the last action, or null when they end the path. */
		next?: string | null;
		/** The port actions the start runs before next, in run order. Absent when there are none. */
		actions?: Array<VoiceflowStableWorkflowPortAction> | null;
	} | null;
	/** At most 50 blocks: breadth-first from the start, then blocks nothing reaches. */
	blocks?: Array<VoiceflowStableWorkflowBlock> | null;
	/** Steps that no block lists. They never run. */
	orphanSteps?: Array<VoiceflowStableWorkflowStep> | null;
	warnings?: Array<VoiceflowStableWorkflowDiagnostic> | null;
	/** Present when more blocks follow. Send nextCursor as cursor to read the next page. */
	truncated?: {
		blocks?: number | null;
		returned?: number | null;
		nextCursor?: string | null;
	} | null;
};

export type VoiceflowStableWorkflowReconciledPorts = {
	/** Paths that exist on the agent or function but had no port on this step. */
	added?: Array<string> | null;
	/** Ports whose path no longer exists. They are not shown. */
	removed?: Array<string> | null;
};

export type VoiceflowStableWorkflowRemovalResponse = {
	/** What was deleted. */
	message?: string | null;
	removed?: {
		/** Blocks removed, including a block whose only step was removed. */
		blocks?: Array<string> | null;
		/** Steps removed, including actions on removed exits. */
		steps?: Array<string> | null;
	} | null;
	/** Exits of the steps that remain whose path led to a removed block or step. Each is now unlinked. An exit whose actions led there is named by its step and port. */
	clearedLinks?: Array<VoiceflowStableWorkflowInbound> | null;
	/** Hidden links of a step that became the last step of its block. They did not run before the delete and run now, as on the canvas. */
	linksNowRunning?: Array<{
		stepID?: string | null;
		port?: string | null;
		to?: string | null;
	}> | null;
};

export type VoiceflowStableWorkflowReplacedLink = {
	/** The step whose port the call re-pointed. */
	stepID?: string | null;
	/** The port key, for example fail or a branch ID. */
	port?: string | null;
	/** The block the port led to before this call. It no longer leads there. */
	to?: string | null;
};

export type VoiceflowStableWorkflowSplitResponse = {
	head?: VoiceflowStableWorkflowBlock | null;
	tail?: VoiceflowStableWorkflowBlock | null;
	/** Actions on the next exit of the head’s new last step that were deleted, because next now links to the new block. Its hidden links are kept and now run. */
	clearedLinks?: Array<VoiceflowStableWorkflowClearedLink> | null;
};

export type VoiceflowStableWorkflowStep = {
	id?: string | null;
	kind?: VoiceflowStableWorkflowStepKind | null;
	exitClass?: VoiceflowStableWorkflowExitClass | null;
	content?: VoiceflowStableWorkflowStepContent | null;
	/** When the step is not the last of its block: the step it continues to. Otherwise null. */
	fallsThroughTo?: string | null;
	/** Ports that run into the next step instead of their link, because the step is not last. */
	suppressedPorts?: Array<string> | null;
	links?: Array<VoiceflowStableWorkflowLink> | null;
	reconciledPorts?: VoiceflowStableWorkflowReconciledPorts | null;
	warnings?: Array<VoiceflowStableWorkflowDiagnostic> | null;
};

export type VoiceflowStableWorkflowStepApiContent = {
	apiToolID?: string | null;
	/** Read-only. */
	apiToolName?: string | null;
	description?: string | null;
	inputs?: Array<{
		id?: string | null;
		description?: string | null;
		defaultValue?: VoiceflowDefaultValueString | null;
		apiToolInputVariableID?: string | null;
		captureType?: VoiceflowToolNodeCaptureType | null;
		/** Whether the agent must supply a value for this input. Omit it and the API infers: false when defaultValue holds a secret reference (the secret is injected and the model is never asked for it), true otherwise. Sending true together with a secret defaultValue is rejected. */
		required?: boolean | null;
	}> | null;
	captureResponse?: Array<{
		id?: string | null;
		path?: string | null;
		variableOrEntityID?: string | null;
		captureType?: VoiceflowToolNodeCaptureType | null;
	}> | null;
	/** Whether the fail port is on: a failed call leaves through it. */
	failPath?: boolean | null;
	/** Read-only. When true, the path continues without waiting for the call to finish. */
	asyncExecution?: boolean | null;
};

export type VoiceflowStableWorkflowStepButtonsContent = {
	items?: Array<{
		id?: string | null;
		label?: VoiceflowVariableReferenceString | null;
		url?: VoiceflowVariableReferenceString | null;
		/** Read-only. Present when the button has a URL: true opens the URL in a new tab. */
		openInNewTab?: boolean | null;
	}> | null;
	noMatch?: VoiceflowStableWorkflowNoMatch | null;
	noReply?: VoiceflowStableWorkflowNoReply | null;
	listenForOtherTriggers?: boolean | null;
};

/** Forwards the call to a phone number or SIP address, then ends the path. address is the number or SIP address; extension is the digits dialled after the call connects, or null. */
export type VoiceflowStableWorkflowStepCallForwardContent = {
	/** Whether address is a phone number or a SIP address. */
	addressType?: string | null;
	address?: VoiceflowVariableReferenceString | null;
	extension?: VoiceflowVariableReferenceString | null;
	/** Whether the forwarded call shows the caller's own number. */
	callerIDPassthrough?: boolean | null;
};

export type VoiceflowStableWorkflowStepCardContent = {
	title?: VoiceflowVariableReferenceString | null;
	description?: VoiceflowMarkdownLikeString | null;
	imageUrl?: VoiceflowVariableReferenceString | null;
	buttons?: Array<{
		id?: string | null;
		label?: VoiceflowVariableReferenceString | null;
		url?: VoiceflowVariableReferenceString | null;
		/** Read-only. Present when the button has a URL: true opens the URL in a new tab. */
		openInNewTab?: boolean | null;
	}> | null;
	noMatch?: VoiceflowStableWorkflowNoMatch | null;
	noReply?: VoiceflowStableWorkflowNoReply | null;
};

export type VoiceflowStableWorkflowStepCarouselContent = {
	layout?: string | null;
	cards?: Array<{
		id?: string | null;
		title?: VoiceflowVariableReferenceString | null;
		description?: VoiceflowMarkdownLikeString | null;
		imageUrl?: VoiceflowVariableReferenceString | null;
		buttons?: Array<{
			id?: string | null;
			label?: VoiceflowVariableReferenceString | null;
			url?: VoiceflowVariableReferenceString | null;
			/** Read-only. Present when the button has a URL: true opens the URL in a new tab. */
			openInNewTab?: boolean | null;
		}> | null;
	}> | null;
	noMatch?: VoiceflowStableWorkflowNoMatch | null;
	noReply?: VoiceflowStableWorkflowNoReply | null;
};

export type VoiceflowStableWorkflowStepCodeContent = {
	code?: VoiceflowVariableReferenceString | null;
	paths?: Array<{
		id?: string | null;
		label?: string | null;
	}> | null;
	/** Whether the fail port is on: an error in the code leaves through it. */
	fallback?: boolean | null;
};

export type VoiceflowStableWorkflowStepConditionContent = {
	items?: Array<{
		/** The branch ID, which is also its port key. */
		id?: string | null;
		label?: string | null;
		matchAll?: boolean | null;
		assertions?: Array<{
			/** The assertion's ID. Send it back with the assertion in a write to keep it. */
			id?: string | null;
			lhs?: {
				variableID?: string | null;
				path?: string | null;
			} | null;
			operation?: VoiceflowConditionOperation | null;
			rhs?: VoiceflowVariableReferenceString | null;
		}> | null;
	}> | null;
	/** Whether the else port is on: a reply that matches no branch leaves through it. */
	elsePath?: boolean | null;
	elseReprompt?: {
		repromptID?: string | null;
	} | null;
};

/** The step's settings, shaped by its kind. A step these operations cannot show reads as readOnly. */
export type VoiceflowStableWorkflowStepContent =
	| VoiceflowStableWorkflowStepMessageContent
	| VoiceflowStableWorkflowStepEndContent
	| VoiceflowStableWorkflowStepSetContent
	| VoiceflowStableWorkflowStepWorkflowContent
	| VoiceflowStableWorkflowStepListenContent
	| VoiceflowStableWorkflowStepConditionContent
	| VoiceflowStableWorkflowStepButtonsContent
	| VoiceflowStableWorkflowStepCardContent
	| VoiceflowStableWorkflowStepCarouselContent
	| VoiceflowStableWorkflowStepCodeContent
	| VoiceflowStableWorkflowStepApiContent
	| VoiceflowStableWorkflowStepFunctionContent
	| VoiceflowStableWorkflowStepIntegrationContent
	| VoiceflowStableWorkflowStepMcpContent
	| VoiceflowStableWorkflowStepOperatorContent
	| VoiceflowStableWorkflowStepPlaybookContent
	| VoiceflowStableWorkflowStepCrewContent
	| VoiceflowStableWorkflowStepHandoffContent
	| VoiceflowStableWorkflowStepGoToBlockContent
	| VoiceflowStableWorkflowStepCallForwardContent
	| VoiceflowStableWorkflowStepReadOnlyContent;

export type VoiceflowStableWorkflowStepCrewContent = {
	rootAgent?: {
		agentID?: string | null;
		description?: string | null;
		condition?: VoiceflowStableExpressionCondition | null;
		requiredVariables?: Array<{
			id?: string | null;
			description?: string | null;
			variableOrEntityID?: string | null;
		}> | null;
	} | null;
	subAgents?: Array<{
		agentID?: string | null;
		description?: string | null;
		condition?: VoiceflowStableExpressionCondition | null;
		requiredVariables?: Array<{
			id?: string | null;
			description?: string | null;
			variableOrEntityID?: string | null;
		}> | null;
	}> | null;
	subFlows?: Array<{
		flowID?: string | null;
		description?: string | null;
		condition?: VoiceflowStableExpressionCondition | null;
		requiredVariables?: Array<{
			id?: string | null;
			description?: string | null;
			variableOrEntityID?: string | null;
		}> | null;
	}> | null;
	exitPaths?: Array<{
		/** The exit path ID, which is also its port key. */
		id?: string | null;
		name?: string | null;
		description?: string | null;
		requiredVariables?: Array<{
			id?: string | null;
			description?: string | null;
			variableOrEntityID?: string | null;
		}> | null;
		messages?: VoiceflowStableWorkflowCrewExitMessages | null;
		delayMessageSeconds?: number | null;
	}> | null;
	listenForOtherTriggers?: boolean | null;
	waitForUserResponse?: boolean | null;
};

export type VoiceflowStableWorkflowStepEndContent =
	| {
			responseType?: string | null;
			/** The ID of the message this step says, or null. Read its words with the message operations. */
			messageID?: string | null;
			/** Whether the step says something before it ends the conversation. */
			responseEnabled?: boolean | null;
	  }
	| {
			responseType?: string | null;
			/** The ID of the prompt this step runs, or null. Read it with the prompt operations. */
			promptID?: string | null;
			/** Whether the step says something before it ends the conversation. */
			responseEnabled?: boolean | null;
	  };

export type VoiceflowStableWorkflowStepFunctionContent = {
	functionID?: string | null;
	/** Read-only. */
	functionName?: string | null;
	/** Read-only. The function's paths; each is also a port key of this step. */
	paths?: Array<{
		id?: string | null;
		label?: string | null;
	}> | null;
	description?: string | null;
	inputs?: Array<{
		id?: string | null;
		description?: string | null;
		defaultValue?: VoiceflowDefaultValueString | null;
		functionInputVariableID?: string | null;
		captureType?: VoiceflowToolNodeCaptureType | null;
		/** Whether the agent must supply a value for this input. Omit it and the API infers: false when defaultValue holds a secret reference (the secret is injected and the model is never asked for it), true otherwise. Sending true together with a secret defaultValue is rejected. */
		required?: boolean | null;
	}> | null;
	captureResponse?: Array<{
		id?: string | null;
		variableOrEntityID?: string | null;
		functionOutputVariableID?: string | null;
		captureType?: VoiceflowToolNodeCaptureType | null;
	}> | null;
	/** Whether the fail port is on: a failed call leaves through it. */
	failPath?: boolean | null;
	/** Read-only. When true, the path continues without waiting for the call to finish. */
	asyncExecution?: boolean | null;
};

export type VoiceflowStableWorkflowStepGoToBlockContent = {
	/** The workflow the path jumps to, by its workflow ID. It is this workflow when the target is in it. Null when that workflow no longer exists; the step then carries a GO_TO_TARGET_MISSING warning. */
	targetWorkflowID?: string | null;
	/** Read-only. The name of that workflow. */
	targetWorkflowName?: string | null;
	/** The block the path jumps to, or the target workflow's start step ID. */
	targetBlockID?: string | null;
};

export type VoiceflowStableWorkflowStepHandoffContent = {
	config?: VoiceflowStableWorkflowHandoffConfig | null;
	handoffContext?: {
		type?: string | null;
		variableID?: string | null;
	} | null;
	/** Whether the step continues through its next port when the agent hands the conversation back. */
	returnPath?: boolean | null;
	/** Whether the step continues through its fail port when the handoff cannot start. */
	failPath?: boolean | null;
};

export type VoiceflowStableWorkflowStepIntegrationContent = {
	integrationToolID?: string | null;
	/** Read-only. */
	integrationToolName?: string | null;
	description?: string | null;
	inputs?: Array<{
		id?: string | null;
		description?: string | null;
		defaultValue?: VoiceflowDefaultValueString | null;
		integrationToolVariableName?: string | null;
		captureType?: VoiceflowToolNodeCaptureType | null;
		/** Whether the agent must supply a value for this input. Omit it and the API infers: false when defaultValue holds a secret reference (the secret is injected and the model is never asked for it), true otherwise. Sending true together with a secret defaultValue is rejected. */
		required?: boolean | null;
	}> | null;
	captureResponse?: Array<{
		id?: string | null;
		path?: string | null;
		variableOrEntityID?: string | null;
		captureType?: VoiceflowToolNodeCaptureType | null;
	}> | null;
};

/** What the step does. api, function, integration and mcp are Tool steps. playbook and operator are Agent steps. goToBlock jumps to a block or a workflow start and ends the path. callForward transfers a phone call and ends the path. legacy is a step these operations show but cannot change. */
export type VoiceflowStableWorkflowStepKind = string;

export type VoiceflowStableWorkflowStepListenContent = {
	/** The variable that receives the user's reply. */
	variableID?: string | null;
	noReply?: VoiceflowStableWorkflowNoReply | null;
	listenForOtherTriggers?: boolean | null;
};

export type VoiceflowStableWorkflowStepMcpContent = {
	mcpToolID?: string | null;
	/** Read-only. */
	mcpToolName?: string | null;
	description?: string | null;
	inputs?: Array<{
		id?: string | null;
		description?: string | null;
		defaultValue?: VoiceflowDefaultValueString | null;
		mcpIntegrationVariableName?: string | null;
		captureType?: VoiceflowToolNodeCaptureType | null;
		/** Whether the agent must supply a value for this input. Omit it and the API infers: false when defaultValue holds a secret reference (the secret is injected and the model is never asked for it), true otherwise. Sending true together with a secret defaultValue is rejected. */
		required?: boolean | null;
	}> | null;
	captureResponse?: Array<{
		id?: string | null;
		path?: string | null;
		variableOrEntityID?: string | null;
		captureType?: VoiceflowToolNodeCaptureType | null;
	}> | null;
};

export type VoiceflowStableWorkflowStepMessageContent =
	| {
			responseType?: string | null;
			/** The ID of the message this step says, or null. Read its words with the message operations. */
			messageID?: string | null;
			/** Whether the step waits for the user to reply before it continues. */
			waitForUserResponse?: boolean | null;
	  }
	| {
			responseType?: string | null;
			/** The ID of the prompt this step runs, or null. Read it with the prompt operations. */
			promptID?: string | null;
			/** Whether the step waits for the user to reply before it continues. */
			waitForUserResponse?: boolean | null;
	  };

export type VoiceflowStableWorkflowStepOperatorContent = {
	agentID?: string | null;
	/** Read-only. */
	agentName?: string | null;
	/** Read-only. The agent's paths; each is also a port key of this step. */
	paths?: Array<{
		id?: string | null;
		label?: string | null;
	}> | null;
	exitEveryConversationalTurn?: boolean | null;
	listenForOtherTriggers?: boolean | null;
	useAsRoutingAgent?: boolean | null;
};

export type VoiceflowStableWorkflowStepPlaybookContent = {
	agentID?: string | null;
	/** Read-only. */
	agentName?: string | null;
	/** Read-only. The agent's paths; each is also a port key of this step. */
	paths?: Array<{
		id?: string | null;
		label?: string | null;
	}> | null;
	exitEveryConversationalTurn?: boolean | null;
	listenForOtherTriggers?: boolean | null;
	/** Read-only. True: the step waits for the user to speak first. False: the Playbook talks first, the canvas default. */
	waitForUserResponse?: boolean | null;
	/** True: the Playbook also gets the global prompt's persona and guidelines, before its own instructions. False: only its own instructions, the canvas default. */
	includeGlobalPrompt?: boolean | null;
};

export type VoiceflowStableWorkflowStepReadOnlyContent = {
	readOnly?: boolean | null;
	/** The stored step type. */
	storedType?: string | null;
	/** Why these operations do not show or change this step's content. */
	reason?: string | null;
};

export type VoiceflowStableWorkflowStepReadResponse = {
	workflowID?: string | null;
	/** The block the step is in, or null for a port action or a step no block lists. */
	blockID?: string | null;
	step?: VoiceflowStableWorkflowStep | null;
	portAction?: VoiceflowStableWorkflowPortActionRef | null;
};

export type VoiceflowStableWorkflowStepSetContent = {
	assignments?: Array<
		| {
				id?: string | null;
				type?: string | null;
				variableID?: string | null;
				label?: string | null;
				value?: VoiceflowVariableReferenceString | null;
		  }
		| {
				id?: string | null;
				type?: string | null;
				variableID?: string | null;
				label?: string | null;
				/** The prompt whose answer is stored in the variable. */
				promptID?: string | null;
		  }
	> | null;
	/** Whether the assignments run at the same time instead of in order. */
	parallelExecution?: boolean | null;
	transcriptProperties?: Array<{
		id?: string | null;
		operationType?: string | null;
		propertyID?: string | null;
		label?: string | null;
		value?: VoiceflowVariableReferenceString | null;
	}> | null;
};

export type VoiceflowStableWorkflowStepWorkflowContent = {
	/** The workflow this step runs, by the ID the workflow list returns, or null. */
	targetWorkflowID?: string | null;
	/** Read-only. The name of that workflow. */
	targetWorkflowName?: string | null;
	variableMap?: {
		inputs?: Array<Array<string | null>> | null;
		outputs?: Array<Array<string | null>> | null;
	} | null;
};

export type VoiceflowStableWorkflowStepWriteResponse = {
	/** What was written. */
	message?: string | null;
	/** The block that holds the step, or null for a step that no block lists. */
	blockID?: string | null;
	step?: VoiceflowStableWorkflowStep | null;
	/** Set when the step is an action on an exit: the step and port that run it, and its position. */
	portAction?: VoiceflowStableWorkflowPortActionRef | null;
	/** Each key you sent on the step or its branches, mapped to the ID the server created. */
	ids?: Record<string, string> | null;
	/** Links this write cleared because they would no longer run. */
	clearedLinks?: Array<VoiceflowStableWorkflowClearedLink> | null;
	/** References this write kept as literal text instead of binding, each with the reason. The write still succeeded. */
	unresolvedReferences?: Array<VoiceflowStableUnresolvedReference> | null;
};

export type VoiceflowStableWorkflowSummary = {
	/** The workflow ID that every workflow operation, a Workflow step and a Go to block take. */
	id?: string | null;
	name?: string | null;
	description?: string | null;
	folderID?: string | null;
	updatedAt?: string | null;
};

export type VoiceflowStableWorkflowTool = {
	id?: string | null;
	/** Discriminator indicating a workflow the agent can run as a tool. */
	type?: string | null;
	/** The workflow the tool runs. */
	workflowID?: string | null;
	/** When the agent should run the workflow; null uses the workflow's own. */
	description?: string | null;
	/** The variables or entities the model must fill when it calls the tool, in the order they were added, oldest first. The editor lists them newest first. */
	requiredVariables?: Array<VoiceflowStableRequiredVariable> | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

export type VoiceflowStableWorkspace = {
	id?: string | null;
	name?: string | null;
	/** The URL of the workspace image. */
	image?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	/** The ID of the organization the workspace belongs to. */
	organizationID?: string | null;
};

export type VoiceflowStableWorkspaceListResponse = {
	workspaces?: Array<VoiceflowStableWorkspace> | null;
};

export type VoiceflowStableWorkspaceResponse = {
	workspace?: VoiceflowStableWorkspace | null;
};

/** An audio stream event. The payload carries the source in `src`, a `token`, and an `action` of `LOOP`, `PLAY`, `PAUSE`, or `END`; `title`, `description`, `iconImage`, `backgroundImage`, and `loop` are optional. */
export type VoiceflowStreamTrace = {
	type?: string | null;
	paths?: Array<VoiceflowTracePath> | null;
	defaultPath?: number | null;
	time?: number | null;
	turnID?: string | null;
	handleID?: string | null;
	payload?: {
		src?: string | null;
		token?: string | null;
		action?: VoiceflowTraceStreamAction | null;
		loop?: boolean | null;
		title?: string | null;
		iconImage?: string | null;
		description?: string | null;
		backgroundImage?: string | null;
	} | null;
};

export type VoiceflowSystemOneModel = string;

export type VoiceflowTextContentPart = {
	type?: string | null;
	text?: string | null;
};

export type VoiceflowTextTrace = {
	type?: string | null;
	paths?: Array<VoiceflowTracePath> | null;
	defaultPath?: number | null;
	time?: number | null;
	turnID?: string | null;
	handleID?: string | null;
	payload?: {
		ai?: boolean | null;
		message?: string | null;
		ref?: VoiceflowDebugTraceRef | null;
		slate?: {
			id?: string | null;
			content?: Array<VoiceflowJsonValue> | null;
		} | null;
		delay?: number | null;
		voice?: string | null;
		audio?: {
			src?: string | null;
		} | null;
		messageID?: string | null;
		sourceUrls?: Array<{
			url?: string | null;
			name?: string | null;
		}> | null;
	} | null;
};

export type VoiceflowTimezone = string;

/** Marks a tool call made by the agent during the turn. The payload always carries the `callID` and a `state` of `start` or `end`; a `start` may also carry a `sound`. */
export type VoiceflowToolCallTrace = {
	type?: string | null;
	paths?: Array<VoiceflowTracePath> | null;
	defaultPath?: number | null;
	time?: number | null;
	turnID?: string | null;
	handleID?: string | null;
	payload?:
		| (
				| {
						callID?: string | null;
						sound?: {
							ref?: string | null;
							volume?: number | null;
						} | null;
						state?: string | null;
				  }
				| {
						state?: string | null;
						callID?: string | null;
				  }
		  )
		| null;
};

export type VoiceflowToolExtendedInputVariable = {
	schema?: VoiceflowJsonValue | null;
	metadata?: Record<string, VoiceflowJsonValue> | null;
	draft?: VoiceflowToolExtendedInputVariableSlot | null;
};

export type VoiceflowToolExtendedInputVariableSlot = {
	schema?: VoiceflowJsonValue | null;
	metadata?: Record<string, VoiceflowJsonValue> | null;
};

/** Plain text. {input_name} inserts one of THIS API tool's declared input variables — not a project variable and not a secret. {input_name.path} reads a field of that input; the declared input is the base name, so {order.id} declares an input named order. Escape a literal { or \ with a backslash. A… */
export type VoiceflowToolInputReferenceString = string;

export type VoiceflowToolNodeCaptureType = string;

export type VoiceflowToolNodeDataAPICaptureResponse = {
	path?: string | null;
	variableOrEntityID?: string | null;
	captureType?: VoiceflowToolNodeCaptureType | null;
};

export type VoiceflowToolNodeDataFunctionCaptureResponse = {
	variableOrEntityID?: string | null;
	functionOutputVariableID?: string | null;
	captureType?: VoiceflowToolNodeCaptureType | null;
};

export type VoiceflowToolNodeDataIntegrationCaptureResponse = {
	path?: string | null;
	variableOrEntityID?: string | null;
	captureType?: VoiceflowToolNodeCaptureType | null;
};

export type VoiceflowToolNodeDataMcpIntegrationCaptureResponse = {
	path?: string | null;
	variableOrEntityID?: string | null;
	captureType?: VoiceflowToolNodeCaptureType | null;
};

export type VoiceflowToolNodeDataToolSound = {
	ref?: string | null;
	volume?: number | null;
};

export type VoiceflowToolSimulationTurnTest = {
	id?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	updatedByID?: number | null;
	environmentID?: string | null;
	type?: string | null;
	turnID?: string | null;
	payload?: VoiceflowToolSimulationTurnTestPayload | null;
};

export type VoiceflowToolSimulationTurnTestPayload = {
	tool?: VoiceflowToolSimulationTurnTestPayloadTool | null;
	shouldCall?: boolean | null;
};

export type VoiceflowToolSimulationTurnTestPayloadTool =
	| VoiceflowNativeToolSimulationTurnTestPayload
	| VoiceflowApiCallToolSimulationTurnTestPayload
	| VoiceflowFunctionToolSimulationTurnTestPayload
	| VoiceflowIntegrationToolSimulationTurnTestPayload
	| VoiceflowMcpIntegrationToolSimulationTurnTestPayload;

export type VoiceflowTraceCarouselCard = {
	ref?: VoiceflowDebugTraceRef | null;
	title?: string | null;
	buttons?: Array<VoiceflowButton> | null;
	imageUrl?: string | null;
	messageID?: string | null;
	description?: {
		text?: string | null;
		slate?: Array<VoiceflowJsonValue> | null;
	} | null;
	id?: string | null;
};

export type VoiceflowTracePath = {
	label?: string | null;
	event?: VoiceflowBaseRequest | null;
};

export type VoiceflowTraceSpeakType = string;

export type VoiceflowTraceStreamAction = string;

export type VoiceflowTranscriptEvaluationOptionSchema = {
	value?: string | null;
	prompt?: string | null;
	included?: boolean | null;
	color?: string | null;
};

export type VoiceflowTranscriptEvaluationRunScope = string;

export type VoiceflowTranscriptEvaluationSettings = {
	model?: string | null;
	realtime?: {
		voice?: string | null;
		eagerness?: string | null;
	} | null;
	maxTokens?: number | null;
	temperature?: number | null;
	reasoningEffort?: (VoiceflowAIReasoningEffort | string | null) | null;
	/** The service tier to request from models that support it. `priority` is faster processing: faster responses at a higher credit cost. When unset, the deprecated project-level `priorityProcessing` setting applies. */
	serviceTier?: (VoiceflowAIParamsServiceTier | string | null) | null;
	/** Whether each result includes a written explanation. Text evaluations always do. */
	explainResults?: boolean | null;
} | null;

export type VoiceflowUserSimulationTurn = {
	id?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	updatedByID?: number | null;
	environmentID?: string | null;
	type?: string | null;
	payload?: VoiceflowUserSimulationTurnPayload | null;
	testOrder?: Array<string> | null;
	simulationID?: string | null;
};

export type VoiceflowUserSimulationTurnPayload = {
	response?: string | null;
	variableStates?: (string | Array<VoiceflowPersonaItem>) | null;
};

export type VoiceflowVariable = {
	id?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	updatedByID?: number | null;
	assistantID?: string | null;
	environmentID?: string | null;
	name?: string | null;
	folderID?: string | null;
	createdByID?: number | null;
	color?: string | null;
	isArray?: boolean | null;
	isSystem?: boolean | null;
	datatype?: VoiceflowVariableDatatype | null;
	description?: string | null;
	defaultValue?: string | null;
	resetAfter?: string | null;
};

export type VoiceflowVariableDatatype = string;

/** Plain text; markdown is not interpreted. {variable_name} inserts a variable or entity, {variable_name.path} a field of a variable. Escape a literal { or \ with a backslash. A name matching neither is stored as literal text and reported in unresolvedReferences; secrets are not available here. */
export type VoiceflowVariableReferenceString = string;

export type VoiceflowVariableState = {
	_id?: string | null;
	name?: string | null;
	projectID?: string | null;
	variables?: Record<string, VoiceflowJsonValue> | null;
	startFrom?: VoiceflowVariableStateStartFrom | null;
};

export type VoiceflowVariableStateStartFrom = {
	stepID?: string | null;
	diagramID?: string | null;
};

export type VoiceflowVerboseValue = {
	rawText?: string | null;
	canonicalText?: string | null;
	startIndex?: number | null;
};

export type VoiceflowVersionCanvasTemplate = {
	id?: string | null;
	name?: string | null;
	color?: string | null;
	nodeIDs?: Array<string> | null;
};

export type VoiceflowVersionCustomBlock = {
	key?: string | null;
	name?: string | null;
	body?: string | null;
	stop?: boolean | null;
	paths?: Array<string> | null;
	parameters?: Record<string, VoiceflowVersionCustomBlockParameter> | null;
	defaultPath?: number | null;
};

export type VoiceflowVersionCustomBlockParameter = {
	id?: string | null;
	name?: string | null;
};

export type VoiceflowVersionDomain = {
	id?: string | null;
	name?: string | null;
	live?: boolean | null;
	status?: string | null;
	topicIDs?: Array<string> | null;
	updatedBy?: number | null;
	updatedAt?: string | null;
	rootDiagramID?: string | null;
	/** @deprecated in favor of updatedBy */
	updatedByCreatorID?: number | null;
};

export type VoiceflowVersionFolder = {
	id?: string | null;
	name?: string | null;
	items?: Array<VoiceflowVersionFolderItem> | null;
};

export type VoiceflowVersionFolderItem = {
	type?: string | null;
	sourceID?: string | null;
};

export type VoiceflowVersionIntent = {
	key?: string | null;
	name?: string | null;
	slots?: Array<VoiceflowVersionIntentSlot> | null;
	inputs?: Array<VoiceflowVersionIntentInput> | null;
	noteID?: string | null;
	description?: string | null;
};

export type VoiceflowVersionIntentInput = {
	text?: string | null;
	slots?: Array<string> | null;
	voice?: string | null;
};

export type VoiceflowVersionIntentSlot = {
	id?: string | null;
	dialog?: VoiceflowVersionIntentSlotDialog | null;
	required?: boolean | null;
};

export type VoiceflowVersionIntentSlotDialog = {
	prompt?: Array<VoiceflowJsonValue> | null;
	confirm?: Array<VoiceflowJsonValue> | null;
	utterances?: Array<VoiceflowVersionIntentInput> | null;
	confirmEnabled?: boolean | null;
};

export type VoiceflowVersionKnowledgeBase = {
	faqSets?: Record<string, VoiceflowVersionKnowledgeBaseSetFaq> | null;
	settings?: VoiceflowKnowledgeBaseSettings | null;
	documents?: Record<string, VoiceflowKnowledgeBaseDocument> | null;
};

export type VoiceflowVersionKnowledgeBaseSetFaq = {
	name?: string | null;
	status?: VoiceflowVersionKnowledgeBaseSetFaqStatus | null;
	version?: number | null;
	faqSetID?: string | null;
	updatedAt?: string | null;
	creatorID?: number | null;
};

export type VoiceflowVersionKnowledgeBaseSetFaqStatus = {
	type?: string | null;
};

export type VoiceflowVersionModel = {
	modelID?: string | null;
};

export type VoiceflowVersionNote = {
	id?: string | null;
	type?: string | null;
	text?: string | null;
	meta?: Record<string, VoiceflowJsonValue> | null;
	mentions?: Array<number> | null;
};

export type VoiceflowVersionPlatformData = {
	slots?: Array<VoiceflowVersionSlot> | null;
	intents?: Array<VoiceflowVersionIntent> | null;
	settings?: VoiceflowVersionPlatformSettings | null;
	publishing?: Record<string, VoiceflowJsonValue> | null;
};

export type VoiceflowVersionPlatformSettings = {
	locales?: Array<string> | null;
	deepgramASR?: VoiceflowDeepgramASRSettings | null;
	globalNoReply?:
		| (
				| {
						type?: string | null;
						delay?: number | null;
						prompt?: VoiceflowJsonValue | null;
						enabled?: boolean | null;
						maxRetries?: number | null;
				  }
				| {
						type?: string | null;
						delay?: number | null;
						prompt?: VoiceflowAIParams | null;
						enabled?: boolean | null;
						maxRetries?: number | null;
				  }
		  )
		| null;
	defaultVoice?: string | null;
	globalNoMatch?:
		| (
				| {
						type?: string | null;
						prompt?: VoiceflowJsonValue | null;
				  }
				| {
						type?: string | null;
						prompt?: VoiceflowAIParams | null;
				  }
		  )
		| null;
	messageDelay?: {
		durationMilliseconds?: number | null;
	} | null;
	defaultCanvasNodeVisibility?: VoiceflowLegacyCanvasNodeVisibility | null;
};

export type VoiceflowVersionProgramResourcesCostControl = {
	endMessage?: string | null;
};

export type VoiceflowVersionProgramResourcesGlobalCrew = {
	nodeID?: string | null;
	agentID?: string | null;
	subFlows?: Array<VoiceflowCompiledCrewNodeDataFlow> | null;
	diagramID?: string | null;
	subAgents?: Array<VoiceflowCompiledCrewNodeDataAgent> | null;
	/** Use global agent description instead */
	agentDescription?: string | null;
};

export type VoiceflowVersionProgramResourcesGlobalPrompts = {
	persona?: string | null;
	guidelines?: string | null;
};

export type VoiceflowVersionPrototype = {
	type?: string | null;
	data?: VoiceflowVersionPrototypeData | null;
	model?: VoiceflowPrototypeModel | null;
	context?: VoiceflowVersionPrototypeContext | null;
	platform?: string | null;
	settings?: VoiceflowVersionPrototypeSettings | null;
	surveyorContext?: VoiceflowVersionPrototypeSurveyorContext | null;
};

export type VoiceflowVersionPrototypeButtonLayout = string;

export type VoiceflowVersionPrototypeContext = {
	turn?: Record<string, VoiceflowJsonValue> | null;
	stack?: Array<VoiceflowVersionPrototypeStackFrame> | null;
	storage?: Record<string, VoiceflowJsonValue> | null;
	variables?: Record<string, VoiceflowJsonValue> | null;
};

export type VoiceflowVersionPrototypeData = {
	name?: string | null;
	locales?: Array<string> | null;
	messageDelay?: VoiceflowVersionPrototypeMessageDelay | null;
};

export type VoiceflowVersionPrototypeMessageDelay = {
	durationMilliseconds?: number | null;
};

export type VoiceflowVersionPrototypeSettings = {
	avatar?: string | null;
	layout?: string | null;
	buttons?: VoiceflowVersionPrototypeButtonLayout | null;
	password?: string | null;
	brandColor?: string | null;
	brandImage?: string | null;
	hasPassword?: boolean | null;
	hasBranding?: boolean | null;
	buttonsOnly?: boolean | null;
	variableStateID?: string | null;
};

export type VoiceflowVersionPrototypeStackFrame = {
	nodeID?: string | null;
	programID?: string | null;
	storage?: Record<string, VoiceflowJsonValue> | null;
	commands?: Array<{
		type?: string | null;
	}> | null;
	diagramID?: string | null;
	variables?: Record<string, VoiceflowJsonValue> | null;
};

export type VoiceflowVersionPrototypeSurveyorContext = {
	platform?: string | null;
	slotsMap?: Record<string, VoiceflowPrototypeSlot> | null;
	extraSlots?: Array<VoiceflowPrototypeSlot> | null;
	cmsEntities?: Record<string, VoiceflowCompiledEntity> | null;
	extraIntents?: Array<VoiceflowPrototypeIntent> | null;
	cmsVariables?: Record<string, VoiceflowCompiledVariable> | null;
	usedIntentsSet?: Array<string> | null;
	functionDefinitions?: Record<
		string,
		VoiceflowCompiledFunctionDefinition
	> | null;
	referencedAgentsIDs?: Array<string> | null;
	referencedPromptIDs?: Array<string> | null;
	referencedAPIToolIDs?: Array<string> | null;
	referencedResponseIDs?: Array<string> | null;
	referencedIntegrationToolIDs?: Array<string> | null;
	referencedMCPIntegrationToolIDs?: Array<string> | null;
	usedFunctionsMap?: Record<string, string> | null;
};

export type VoiceflowVersionSettingsAnalytics = {
	estimatedSavings?: VoiceflowVersionSettingsAnalyticsEstimatedSavings | null;
};

export type VoiceflowVersionSettingsAnalyticsEstimatedSavings = {
	resolutionRate?: VoiceflowVersionSettingsAnalyticsEstimatedSavingsValue | null;
	deflectionRate?: VoiceflowVersionSettingsAnalyticsEstimatedSavingsValue | null;
	conversionRate?: VoiceflowVersionSettingsAnalyticsEstimatedSavingsConversionValue | null;
};

export type VoiceflowVersionSettingsAnalyticsEstimatedSavingsConversionValue = {
	dollars?: number | null;
	criteria?: string | null;
};

export type VoiceflowVersionSettingsAnalyticsEstimatedSavingsValue = {
	minutes?: number | null;
	dollars?: number | null;
};

export type VoiceflowVersionSettingsAutomaticReprompt = {
	params?: VoiceflowAutomaticRepromptParams | null;
};

export type VoiceflowVersionSettingsDefaultWidget = string;

export type VoiceflowVersionSettingsFramework = {
	type?: VoiceflowProjectFramework | null;
	agenticInitializeComponentID?: string | null;
	conversationInitializeComponentID?: string | null;
};

export type VoiceflowVersionSettingsGlobalNoMatchGenerative = {
	type?: string | null;
	settings?: {
		model?: VoiceflowAIModel | null;
		system?: string | null;
		maxTokens?: number | null;
		temperature?: number | null;
		reasoningEffort?: VoiceflowAIReasoningEffort | null;
		/** The service tier to request from models that support it. `priority` is faster processing: faster responses at a higher credit cost. When unset, the deprecated project-level `priorityProcessing` setting applies. */
		serviceTier?: VoiceflowAIParamsServiceTier | null;
	} | null;
};

export type VoiceflowVersionSettingsGlobalNoReplyGenerative = {
	delay?: number | null;
	enabled?: boolean | null;
	maxRetries?: number | null;
	type?: string | null;
	settings?: {
		model?: VoiceflowAIModel | null;
		system?: string | null;
		maxTokens?: number | null;
		temperature?: number | null;
		reasoningEffort?: VoiceflowAIReasoningEffort | null;
		/** The service tier to request from models that support it. `priority` is faster processing: faster responses at a higher credit cost. When unset, the deprecated project-level `priorityProcessing` setting applies. */
		serviceTier?: VoiceflowAIParamsServiceTier | null;
	} | null;
};

export type VoiceflowVersionSettingsMemory = {
	turns?: number | null;
};

export type VoiceflowVersionSettingsSecurity = {
	transcriptsPII?: boolean | null;
};

export type VoiceflowVersionSettingsSession = {
	idleTimeout?: VoiceflowVersionSettingsSessionIdleTimeout | null;
};

export type VoiceflowVersionSettingsSessionIdleTimeout = {
	enabled?: boolean | null;
	timeoutMs?: number | null;
};

export type VoiceflowVersionSettingsShareableLink = {
	password?: string | null;
	variableStateID?: string | null;
};

export type VoiceflowVersionSettingsTime = {
	timezone?: VoiceflowTimezone | null;
	injectInAgent?: boolean | null;
};

export type VoiceflowVersionSettingsUI = {
	transcripts?: VoiceflowVersionSettingsUITranscripts | null;
	analytics?: VoiceflowVersionSettingsUIAnalytics | null;
};

export type VoiceflowVersionSettingsUIAnalytics = {
	sectionsOrderIDs?: Array<string> | null;
};

export type VoiceflowVersionSettingsUITranscripts = {
	sectionsOrderIDs?: Array<string> | null;
};

export type VoiceflowVersionSettingsVoice = {
	stt?: VoiceflowSTTSettings | null;
	tts?: VoiceflowVoiceSettings | null;
	localeOverrides?: Array<VoiceflowVoiceLocaleOverride> | null;
	pronunciationDictionary?: Array<VoiceflowPronunciationDictionaryEntry> | null;
	failureMessage?: string | null;
	hasCallRecording?: boolean | null;
	hasProviderCallRecording?: boolean | null;
	audioCue?: number | null;
	backgroundAudio?: string | null;
	backgroundAudioSettings?: VoiceflowBackgroundAudioSettings | null;
	audioSync?: boolean | null;
	keypadInput?: VoiceflowVoiceKeypadSettings | null;
	silenceTimeoutMs?: number | null;
	maxDuration?: VoiceflowVoiceMaxDurationSettings | null;
	callerIdentity?: VoiceflowVersionSettingsVoiceCallerIdentity | null;
};

export type VoiceflowVersionSettingsVoiceCallerIdentity = string;

export type VoiceflowVersionSlot = {
	key?: string | null;
	name?: string | null;
	type?: VoiceflowVersionSlotType | null;
	color?: string | null;
	inputs?: Array<string> | null;
};

export type VoiceflowVersionSlotType = {
	value?: string | null;
};

export type VoiceflowVersionVariant = string;

/** Displays an image, with optional device sizing and layout options. */
export type VoiceflowVisualTrace = {
	type?: string | null;
	paths?: Array<VoiceflowTracePath> | null;
	defaultPath?: number | null;
	time?: number | null;
	turnID?: string | null;
	handleID?: string | null;
	payload?: VoiceflowVisualTraceImage | null;
};

export type VoiceflowVisualTraceImage = {
	visualType?: string | null;
	image?: string | null;
	device?: string | null;
	options?: {
		loop?: boolean | null;
	} | null;
	frameType?: string | null;
	dimensions?: {
		width?: number | null;
		height?: number | null;
	} | null;
	canvasVisibility?: VoiceflowCanvasVisibility | null;
};

export type VoiceflowVoiceKeypadSettings = {
	enabled?: boolean | null;
	delimiter?: Array<VoiceflowDTMFDelimiter> | null;
	timeoutInSeconds?: number | null;
};

export type VoiceflowVoiceLocaleOverride = {
	locale?: string | null;
	tts?: VoiceflowVoiceSettings | null;
};

export type VoiceflowVoiceMaxDurationSettings = {
	enabled?: boolean | null;
	seconds?: number | null;
	message?: string | null;
};

export type VoiceflowVoiceSettings =
	| VoiceflowAmazonVoiceSettings
	| VoiceflowGoogleVoiceSettings
	| VoiceflowCartesiaVoiceSettings
	| VoiceflowRimelabsVoiceSettings
	| VoiceflowSonioxVoiceSettings
	| VoiceflowMicrosoftVoiceSettings
	| VoiceflowElevenLabsVoiceSettings;

export type VoiceflowWidgetSettings = {
	type?: VoiceflowWidgetSettingsWidgetType | null;
	chat?: VoiceflowWidgetSettingsChatSettings | null;
	voice?: VoiceflowWidgetSettingsVoiceSettings | null;
	common?: VoiceflowWidgetSettingsCommonSettings | null;
	security?: VoiceflowWidgetSettingsSecuritySettings | null;
};

export type VoiceflowWidgetSettingsChatDisclaimer = {
	enabled?: boolean | null;
	title?: string | null;
	description?: string | null;
	primaryButtonText?: string | null;
	secondaryButtonText?: string | null;
	secondaryButtonURL?: string | null;
};

export type VoiceflowWidgetSettingsChatPersistence = string;

export type VoiceflowWidgetSettingsChatRenderMode = string;

export type VoiceflowWidgetSettingsChatSettings = {
	renderMode?: VoiceflowWidgetSettingsChatRenderMode | null;
	headerImage?: VoiceflowWidgetSettingsChatSettingsHeaderImage | null;
	agentImage?: VoiceflowWidgetSettingsChatSettingsAgentImage | null;
	banner?: VoiceflowWidgetSettingsChatSettingsBanner | null;
	placeholderText?: string | null;
	disclaimer?: VoiceflowWidgetSettingsChatDisclaimer | null;
	aiDisclaimer?: VoiceflowWidgetSettingsChatSettingsAIDisclaimer | null;
	handoffToAgentImageURL?: string | null;
	streamingDisabled?: boolean | null;
	responseLoader?: VoiceflowWidgetSettingsChatSettingsResponseLoader | null;
	voiceInput?: boolean | null;
	voiceOutput?: boolean | null;
	voiceOutputMuted?: boolean | null;
	voiceMode?: boolean | null;
	notificationSound?: boolean | null;
	fileUpload?: VoiceflowWidgetSettingsChatSettingsFileUpload | null;
	csat?: VoiceflowWidgetSettingsChatSettingsCSAT | null;
};

export type VoiceflowWidgetSettingsChatSettingsAIDisclaimer = {
	text?: string | null;
	enabled?: boolean | null;
};

export type VoiceflowWidgetSettingsChatSettingsAgentImage = {
	enabled?: boolean | null;
	url?: string | null;
};

export type VoiceflowWidgetSettingsChatSettingsBanner = {
	title?: string | null;
	description?: string | null;
	enabled?: boolean | null;
	imageURL?: string | null;
};

export type VoiceflowWidgetSettingsChatSettingsCSAT = {
	enabled?: boolean | null;
	promptText?: string | null;
	includeFreetextFeedback?: boolean | null;
};

export type VoiceflowWidgetSettingsChatSettingsFileUpload = {
	enabled?: boolean | null;
	maxFilesPerConversation?: number | null;
	model?: string | null;
};

export type VoiceflowWidgetSettingsChatSettingsHeaderImage = {
	enabled?: boolean | null;
	url?: string | null;
};

export type VoiceflowWidgetSettingsChatSettingsResponseLoader =
	| VoiceflowWidgetSettingsChatSettingsResponseLoaderDots
	| VoiceflowWidgetSettingsChatSettingsResponseLoaderSpinnerWithText;

export type VoiceflowWidgetSettingsChatSettingsResponseLoaderDots = {
	type?: string | null;
};

export type VoiceflowWidgetSettingsChatSettingsResponseLoaderSpinnerWithText = {
	type?: string | null;
	text?: string | null;
};

export type VoiceflowWidgetSettingsColorPalette = {
	'50'?: string | null;
	'100'?: string | null;
	'200'?: string | null;
	'300'?: string | null;
	'400'?: string | null;
	'500'?: string | null;
	'600'?: string | null;
	'700'?: string | null;
	'800'?: string | null;
	'900'?: string | null;
};

export type VoiceflowWidgetSettingsCommonSettings = {
	sideSpacing?: string | null;
	bottomSpacing?: string | null;
	width?: string | null;
	position?: VoiceflowWidgetSettingsWidgetPosition | null;
	fontFamily?: string | null;
	primaryColor?: VoiceflowWidgetSettingsPrimaryColor | null;
	poweredBy?: boolean | null;
	launcher?: VoiceflowWidgetSettingsCommonSettingsLauncher | null;
	footerLink?: VoiceflowWidgetSettingsCommonSettingsFooterLink | null;
	persistence?: VoiceflowWidgetSettingsChatPersistence | null;
	featureFlags?: VoiceflowWidgetSettingsCommonSettingsFeatureFlags | null;
};

export type VoiceflowWidgetSettingsCommonSettingsFeatureFlags = Record<
	string,
	boolean
>;

export type VoiceflowWidgetSettingsCommonSettingsFooterLink = {
	enabled?: boolean | null;
	text?: string | null;
	url?: string | null;
};

export type VoiceflowWidgetSettingsCommonSettingsLauncher = {
	type?: VoiceflowWidgetSettingsLauncherType | null;
	text?: string | null;
	imageURL?: string | null;
};

export type VoiceflowWidgetSettingsLauncherType = string;

export type VoiceflowWidgetSettingsPrimaryColor = {
	color?: string | null;
	palette?: VoiceflowWidgetSettingsColorPalette | null;
};

export type VoiceflowWidgetSettingsSecuritySettings = {
	approvedDomains?: VoiceflowWidgetSettingsSecuritySettingsApprovedDomains | null;
	disableTranscript?: boolean | null;
	isTranscriptDownloadEnabled?: boolean | null;
};

export type VoiceflowWidgetSettingsSecuritySettingsApprovedDomains = {
	enabled?: boolean | null;
	domains?: string | null;
};

export type VoiceflowWidgetSettingsVoiceRenderMode = string;

export type VoiceflowWidgetSettingsVoiceSettings = {
	renderMode?: VoiceflowWidgetSettingsVoiceRenderMode | null;
	content?: VoiceflowWidgetSettingsVoiceSettingsContent | null;
};

export type VoiceflowWidgetSettingsVoiceSettingsContent = {
	imageURL?: string | null;
	talkingText?: string | null;
	endButtonText?: string | null;
	listeningText?: string | null;
	startButtonText?: string | null;
	callToActionText?: string | null;
};

export type VoiceflowWidgetSettingsWidgetPosition = string;

export type VoiceflowWidgetSettingsWidgetType = string;

export type VoiceflowWorkflow = {
	id?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	updatedByID?: number | null;
	assistantID?: string | null;
	environmentID?: string | null;
	folderID?: string | null;
	createdByID?: number | null;
	status?: VoiceflowWorkflowStatus | null;
	name?: string | null;
	isStart?: boolean | null;
	diagramID?: string | null;
	assigneeID?: number | null;
	description?: string | null;
};

export type VoiceflowWorkflowStatus = string;

export type VoiceflowOperationInputs = {
	'agent.addToolMessage': {
		/** Addresses one message on one tool. Exactly one of toolID and nativeTool is required; sending neither or both is rejected. */
		projectID: string;
		/** Addresses one message on one tool. Exactly one of toolID and nativeTool is required; sending neither or both is rejected. */
		environmentAlias: string;
		/** Addresses one message on one tool. Exactly one of toolID and nativeTool is required; sending neither or both is rejected. */
		slot: VoiceflowStableToolMessageSlotInput;
		/** Addresses one message on one tool. Exactly one of toolID and nativeTool is required; sending neither or both is rejected. */
		toolID?: string;
		/** Addresses one message on one tool. Exactly one of toolID and nativeTool is required; sending neither or both is rejected. */
		nativeTool?: VoiceflowStableNativeToolKeyInput;
		/** Discriminator: the model writes this message itself, guided by the examples below. */
		type: 'generative' | 'scripted';
		/** Example phrasings the model writes from. Replaces every example the slot holds today. */
		examples?: Array<VoiceflowMarkdownLikeStringInput>;
		/** The ID of an existing response in this environment — the same ID this slot reports as <slot>MessageID on a read. */
		messageID?: string;
	};
	'agent.deleteToolMessage': {
		/** Addresses one message on one tool. Exactly one of toolID and nativeTool is required; sending neither or both is rejected. */
		projectID: string;
		/** Addresses one message on one tool. Exactly one of toolID and nativeTool is required; sending neither or both is rejected. */
		environmentAlias: string;
		/** Addresses one message on one tool. Exactly one of toolID and nativeTool is required; sending neither or both is rejected. */
		slot: VoiceflowStableToolMessageSlotInput;
		/** Addresses one message on one tool. Exactly one of toolID and nativeTool is required; sending neither or both is rejected. */
		toolID?: string;
		/** Addresses one message on one tool. Exactly one of toolID and nativeTool is required; sending neither or both is rejected. */
		nativeTool?: VoiceflowStableNativeToolKeyInput;
	};
	'agent.get': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** Instructions can be tens of thousands of lines. Leave this off and use read_instructions to page through them only when you need the text. */
		includeInstructions?: boolean;
		/** The global prompt can be tens of thousands of lines. Leave this off and use read_prompt to page through it only when you need the text. */
		includePrompt?: boolean;
	};
	'agent.getInitializationWorkflow': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'agent.getInstructions': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The 1-based line number to start from. Clamped to the last line of the document. */
		offset?: number;
		/** The maximum number of lines to return. A page is also capped at 24,000 characters, so a page of very long lines can come back shorter than this — follow nextOffset while hasMore is true. */
		limit?: number;
	};
	'agent.getPrompt': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The 1-based line number to start from. Clamped to the last line of the document. */
		offset?: number;
		/** The maximum number of lines to return. A page is also capped at 24,000 characters, so a page of very long lines can come back shorter than this — follow nextOffset while hasMore is true. */
		limit?: number;
	};
	'agent.searchInstructions': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** A JavaScript regular expression, evaluated against each line on its own. */
		pattern: string;
		/** Match case-insensitively. Defaults to false, like grep. */
		ignoreCase?: boolean;
		/** How many lines either side of each match to return. */
		contextLines?: number;
		/** The maximum number of matching LINES to return. The reported totals cover the whole document. */
		limit?: number;
	};
	'agent.searchPrompt': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** A JavaScript regular expression, evaluated against each line on its own. */
		pattern: string;
		/** Match case-insensitively. Defaults to false, like grep. */
		ignoreCase?: boolean;
		/** How many lines either side of each match to return. */
		contextLines?: number;
		/** The maximum number of matching LINES to return. The reported totals cover the whole document. */
		limit?: number;
	};
	'agent.searchVoices': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** Words to find in the name, description or accent, or one whole voice ID. Every word must match, ignoring case: "vikram" or "calm british". */
		search?: string;
		/** Only voices that speak this language: a language ("hi") or a language and region ("en-IN"). Native speakers come first, and with a region those native to it before the rest. */
		language?: string;
		provider?: VoiceflowStableCatalogVoiceProviderInput;
		gender?: VoiceflowStableCatalogVoiceGenderInput;
		/** The most voices to return in one page. */
		limit?: number;
		/** How many matching voices to skip: nextOffset from the previous page. */
		offset?: number;
	};
	'agent.setInitializationWorkflow': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The workflow to run before the user's first turn, or null to run none. */
		workflowID: string | null;
	};
	'agent.update': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		prompt?: VoiceflowMarkdownTextInput;
		endTool?: VoiceflowStableEndToolInput | null;
		cardTool?: VoiceflowStableCardToolInput | null;
		/** Playbooks available for the agent to invoke. This list REPLACES the registry: send the complete list you want, or omit the field to leave routing untouched. An agent with no playbooks AND no workflows registered cannot run - the runtime fails the conversation - so never send an empty list unless… */
		playbooks?: Array<{
			condition?: VoiceflowStableExpressionConditionInput | null;
			description: string | null;
			requiredVariables?: Array<VoiceflowStableRoutingRequiredVariableInputInput>;
			playbookID: string;
		}>;
		/** Workflows available for the agent to invoke. This list REPLACES the registry: send the complete list you want, or omit the field to leave routing untouched. An agent with no workflows AND no playbooks registered cannot run, so never send an empty list unless `playbooks` still holds at least one. */
		workflows?: Array<{
			condition?: VoiceflowStableExpressionConditionInput | null;
			description: string | null;
			requiredVariables?: Array<VoiceflowStableRoutingRequiredVariableInputInput>;
			workflowID: string;
		}>;
		buttonTool?: VoiceflowStableButtonToolInput | null;
		carouselTool?: VoiceflowStableCardToolInput | null;
		instructions?: VoiceflowMarkdownTextInput | null;
		skipTurnTool?: VoiceflowAgentSkipTurnToolInput | null;
		/** The ordered list of path tool IDs that controls the order of the agent exit paths. */
		pathToolOrder?: Array<string>;
		webSearchTool?: VoiceflowStableWebSearchToolInput | null;
		callForwardTool?: VoiceflowStableCallForwardToolInput | null;
		knowledgeBaseTool?: VoiceflowStableKnowledgeBaseToolInput | null;
		/** Whether to append the default prompting guidelines to the global prompt. */
		includeGuidelines?: boolean;
		llm?: {
			/** @deprecated Faster processing is set per model: use `serviceTier: 'priority'` in each model's settings. This project-level flag still applies to any model setting that leaves `serviceTier` unset. */
			priorityProcessing?: boolean;
			defaults?: {
				model?: VoiceflowAIModelInput;
				maxTokens?: number;
				temperature?: number;
				reasoningEffort?: VoiceflowAIReasoningEffortInput | null;
				/** The service tier to request from models that support it. `priority` is faster processing: faster responses at a higher credit cost. When unset, the deprecated project-level `priorityProcessing` setting applies. */
				serviceTier?: VoiceflowAIParamsServiceTierInput | null;
			};
		};
		voice?: {
			stt?: VoiceflowSTTSettingsInput;
			tts?: VoiceflowVoiceSettingsInput;
			localeOverrides?: Array<VoiceflowVoiceLocaleOverrideInput>;
			pronunciationDictionary?: Array<VoiceflowPronunciationDictionaryEntryInput>;
			failureMessage?: string | null;
			hasCallRecording?: boolean;
			hasProviderCallRecording?: boolean;
			audioCue?: number | null;
			backgroundAudio?: string | null;
			backgroundAudioSettings?: VoiceflowBackgroundAudioSettingsInput;
			audioSync?: boolean;
			keypadInput?: VoiceflowVoiceKeypadSettingsInput;
			silenceTimeoutMs?: number;
			maxDuration?: VoiceflowVoiceMaxDurationSettingsInput;
			callerIdentity?: VoiceflowVersionSettingsVoiceCallerIdentityInput;
		};
	};
	'agent.updateInstructions': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The exact text to replace, copied verbatim from a read or search result. Matching is literal — whitespace, punctuation and case must match. Do not include the line numbers a read adds. */
		oldString: string;
		/** The text to put in its place. May be empty to delete. */
		newString: string;
		/** Replace every occurrence. When false, more than one match is an error rather than a guess. */
		replaceAll?: boolean;
	};
	'agent.updatePrompt': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The exact text to replace, copied verbatim from a read or search result. Matching is literal — whitespace, punctuation and case must match. Do not include the line numbers a read adds. */
		oldString: string;
		/** The text to put in its place. May be empty to delete. */
		newString: string;
		/** Replace every occurrence. When false, more than one match is an error rather than a guess. */
		replaceAll?: boolean;
	};
	'agent.updatePronunciation': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** Words to add, or to change when the dictionary already has them. `from` is the written word and `to` is how the voice says it; an empty `to` makes the voice skip the word. */
		set?: Array<VoiceflowPronunciationDictionaryEntryInput>;
		/** Written words whose entries to delete. */
		remove?: Array<string>;
	};
	'agent.updateToolMessage': {
		/** Addresses one message on one tool. Exactly one of toolID and nativeTool is required; sending neither or both is rejected. */
		projectID: string;
		/** Addresses one message on one tool. Exactly one of toolID and nativeTool is required; sending neither or both is rejected. */
		environmentAlias: string;
		/** Addresses one message on one tool. Exactly one of toolID and nativeTool is required; sending neither or both is rejected. */
		slot: VoiceflowStableToolMessageSlotInput;
		/** Addresses one message on one tool. Exactly one of toolID and nativeTool is required; sending neither or both is rejected. */
		toolID?: string;
		/** Addresses one message on one tool. Exactly one of toolID and nativeTool is required; sending neither or both is rejected. */
		nativeTool?: VoiceflowStableNativeToolKeyInput;
		/** Discriminator: the model writes this message itself, guided by the examples below. */
		type: 'generative' | 'scripted';
		/** Example phrasings the model writes from. Replaces every example the slot holds today. */
		examples?: Array<VoiceflowMarkdownLikeStringInput>;
		/** The ID of an existing response in this environment — the same ID this slot reports as <slot>MessageID on a read. */
		messageID?: string;
	};
	'agent.updateVoices': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The default voice: the one a conversation speaks with unless a language voice matches its locale. */
		primary?: VoiceflowStableVoicePickInput;
		/** Language voices to add, or to change when the agent already has one for that locale. */
		setOverrides?: Array<VoiceflowStableVoiceOverridePickInput>;
		/** Locales whose language voice to delete, as stored. They match ignoring case and _, as the runtime matches them. */
		removeOverrides?: Array<string>;
	};
	'analytics.queryApiToolUsage': {
		/** The ID of the project to operate on. */
		projectID: string;
		endDate: string & string;
		startDate: string & string;
		timezone?: string;
		excludeID?: Array<string>;
		limit?: number;
		orderDirection?: 'ASC' | 'DESC';
		orderBy?: 'count' | 'averageLatencyMS';
		/** Filters results to the draft or published version of the environment. Defaults to both. */
		version?: 'draft' | 'published';
		/** The ID or alias of the environment to filter results by. Defaults to all environments. */
		environmentAlias?: string;
	};
	'analytics.queryCallCount': {
		/** The ID of the project to operate on. */
		projectID: string;
		endDate: string & string;
		startDate: string & string;
		timezone?: string;
		interval: 'hour' | 'day' | 'week' | 'month';
		/** Filters results to the draft or published version of the environment. Defaults to both. */
		version?: 'draft' | 'published';
		/** The ID or alias of the environment to filter results by. Defaults to all environments. */
		environmentAlias?: string;
	};
	'analytics.queryCallDuration': {
		/** The ID of the project to operate on. */
		projectID: string;
		endDate: string & string;
		startDate: string & string;
		timezone?: string;
		interval: 'hour' | 'day' | 'week' | 'month';
		/** Filters results to the draft or published version of the environment. Defaults to both. */
		version?: 'draft' | 'published';
		/** The ID or alias of the environment to filter results by. Defaults to all environments. */
		environmentAlias?: string;
	};
	'analytics.queryDailyTokenUsage': {
		/** The ID of the organization to operate on. */
		organizationID: string;
		endDate: string & string;
		startDate: string & string;
		timezone?: string;
		workspaceIDs?: Array<string>;
		/** The IDs of the projects to filter results by. Defaults to all projects in the workspace. */
		projectIDs?: Array<string>;
	};
	'analytics.queryFunctionUsage': {
		/** The ID of the project to operate on. */
		projectID: string;
		endDate: string & string;
		startDate: string & string;
		timezone?: string;
		excludeID?: Array<string>;
		limit?: number;
		orderDirection?: 'ASC' | 'DESC';
		orderBy?: 'count' | 'averageLatencyMS';
		/** Filters results to the draft or published version of the environment. Defaults to both. */
		version?: 'draft' | 'published';
		/** The ID or alias of the environment to filter results by. Defaults to all environments. */
		environmentAlias?: string;
	};
	'analytics.queryHourlyTokenUsageByOrganization': {
		/** The ID of the organization to operate on. */
		organizationID: string;
		endDate: string & string;
		startDate: string & string;
		timezone?: string;
		workspaceIDs?: Array<string>;
		/** The IDs of the projects to filter results by. Defaults to all projects in the workspace. */
		projectIDs?: Array<string>;
	};
	'analytics.queryHourlyTokenUsageByProject': {
		/** The ID of the project to operate on. */
		projectID: string;
		endDate: string & string;
		startDate: string & string;
		timezone?: string;
		interval: 'hour' | 'day' | 'week' | 'month';
		usageClass?: 'Host' | 'Build' | 'Test' | 'Monitor';
		/** Filters results to the draft or published version of the environment. Defaults to both. */
		version?: 'draft' | 'published';
		/** The ID or alias of the environment to filter results by. Defaults to all environments. */
		environmentAlias?: string;
	};
	'analytics.queryIntegrationUsage': {
		/** The ID of the project to operate on. */
		projectID: string;
		endDate: string & string;
		startDate: string & string;
		timezone?: string;
		excludeID?: Array<string>;
		limit?: number;
		orderDirection?: 'ASC' | 'DESC';
		orderBy?: 'count' | 'averageLatencyMS';
		/** Filters results to the draft or published version of the environment. Defaults to both. */
		version?: 'draft' | 'published';
		/** The ID or alias of the environment to filter results by. Defaults to all environments. */
		environmentAlias?: string;
	};
	'analytics.queryIntentUsage': {
		/** The ID of the project to operate on. */
		projectID: string;
		endDate: string & string;
		startDate: string & string;
		timezone?: string;
		excludeID?: Array<string>;
		limit?: number;
		orderDirection?: 'ASC' | 'DESC';
		/** Filters results to the draft or published version of the environment. Defaults to both. */
		version?: 'draft' | 'published';
		/** The ID or alias of the environment to filter results by. Defaults to all environments. */
		environmentAlias?: string;
	};
	'analytics.queryInteractionCountByWorkspace': {
		/** The ID of the workspace to operate on. */
		workspaceID: string;
		endDate: string & string;
		startDate: string & string;
		timezone?: string;
		/** The IDs of the projects to filter results by. Defaults to all projects in the workspace. */
		projectIDs?: Array<string>;
	};
	'analytics.queryInteractionsByProject': {
		/** The ID of the project to operate on. */
		projectID: string;
		endDate: string & string;
		startDate: string & string;
		timezone?: string;
		interval: 'hour' | 'day' | 'week' | 'month';
		/** Filters results to the draft or published version of the environment. Defaults to both. */
		version?: 'draft' | 'published';
		/** The ID or alias of the environment to filter results by. Defaults to all environments. */
		environmentAlias?: string;
	};
	'analytics.queryKnowledgeBaseDocumentUsage': {
		/** The ID of the project to operate on. */
		projectID: string;
		endDate: string & string;
		startDate: string & string;
		timezone?: string;
		excludeID?: Array<string>;
		limit?: number;
		orderDirection?: 'ASC' | 'DESC';
		/** Filters results to the draft or published version of the environment. Defaults to both. */
		version?: 'draft' | 'published';
		/** The ID or alias of the environment to filter results by. Defaults to all environments. */
		environmentAlias?: string;
	};
	'analytics.queryMcpToolUsage': {
		/** The ID of the project to operate on. */
		projectID: string;
		endDate: string & string;
		startDate: string & string;
		timezone?: string;
		excludeID?: Array<string>;
		limit?: number;
		orderDirection?: 'ASC' | 'DESC';
		orderBy?: 'count' | 'averageLatencyMS';
		/** Filters results to the draft or published version of the environment. Defaults to both. */
		version?: 'draft' | 'published';
		/** The ID or alias of the environment to filter results by. Defaults to all environments. */
		environmentAlias?: string;
	};
	'analytics.queryObjectiveMetrics': {
		/** The ID of the project to operate on. */
		projectID: string;
		endDate: string & string;
		startDate: string & string;
		timezone?: string;
		/** The channels to filter results by. Defaults to all channels. */
		interfaces?: Array<'phone' | 'webchat' | 'api' | 'sms'>;
		/** The ID or alias of the environment to filter results by. Defaults to all environments. */
		environmentAlias?: string;
	};
	'analytics.queryPlaybookUsage': {
		/** The ID of the project to operate on. */
		projectID: string;
		endDate: string & string;
		startDate: string & string;
		timezone?: string;
		excludeID?: Array<string>;
		limit?: number;
		orderDirection?: 'ASC' | 'DESC';
		orderBy?: 'count' | 'averageLatencyMS';
		/** Filters results to the draft or published version of the environment. Defaults to both. */
		version?: 'draft' | 'published';
		/** The ID or alias of the environment to filter results by. Defaults to all environments. */
		environmentAlias?: string;
	};
	'analytics.queryPromptUsage': {
		/** The ID of the project to operate on. */
		projectID: string;
		endDate: string & string;
		startDate: string & string;
		timezone?: string;
		excludeID?: Array<string>;
		limit?: number;
		orderDirection?: 'ASC' | 'DESC';
		orderBy?: 'count' | 'averageLatencyMS';
		/** Filters results to the draft or published version of the environment. Defaults to both. */
		version?: 'draft' | 'published';
		/** The ID or alias of the environment to filter results by. Defaults to all environments. */
		environmentAlias?: string;
	};
	'analytics.queryTokenUsageByCategory': {
		/** The ID of the project to operate on. */
		projectID: string;
		endDate: string & string;
		startDate: string & string;
		timezone?: string;
		interval: 'hour' | 'day' | 'week' | 'month';
		usageClass?: 'Host' | 'Build' | 'Test' | 'Monitor';
		/** Filters results to the draft or published version of the environment. Defaults to both. */
		version?: 'draft' | 'published';
		/** The ID or alias of the environment to filter results by. Defaults to all environments. */
		environmentAlias?: string;
	};
	'analytics.queryTokenUsageByEntity': {
		/** The ID of the organization to operate on. */
		organizationID: string;
		endDate: string & string;
		startDate: string & string;
		timezone?: string;
	};
	'analytics.queryTokenUsageByOrganization': {
		/** The ID of the organization to operate on. */
		organizationID: string;
		endDate: string & string;
		startDate: string & string;
		timezone?: string;
		workspaceIDs?: Array<string>;
		/** The IDs of the projects to filter results by. Defaults to all projects in the workspace. */
		projectIDs?: Array<string>;
	};
	'analytics.queryTokenUsageByProject': {
		/** The ID of the project to operate on. */
		projectID: string;
		endDate: string & string;
		startDate: string & string;
		timezone?: string;
		interval: 'hour' | 'day' | 'week' | 'month';
		/** Filters results to the draft or published version of the environment. Defaults to both. */
		version?: 'draft' | 'published';
		/** The ID or alias of the environment to filter results by. Defaults to all environments. */
		environmentAlias?: string;
	};
	'analytics.queryTokenUsageByWorkspace': {
		/** The ID of the workspace to operate on. */
		workspaceID: string;
		endDate: string & string;
		startDate: string & string;
		timezone?: string;
		/** The IDs of the projects to filter results by. Defaults to all projects in the workspace. */
		projectIDs?: Array<string>;
	};
	'analytics.queryTranscriptCost': {
		/** The ID of the project to operate on. */
		projectID: string;
		endDate: string & string;
		startDate: string & string;
		timezone?: string;
		interval: 'hour' | 'day' | 'week' | 'month';
		usageClass?: 'Host' | 'Build' | 'Test' | 'Monitor';
		/** Filters results to the draft or published version of the environment. Defaults to both. */
		version?: 'draft' | 'published';
		/** The ID or alias of the environment to filter results by. Defaults to all environments. */
		environmentAlias?: string;
	};
	'analytics.queryTranscriptCountByProject': {
		/** The ID of the project to operate on. */
		projectID: string;
		endDate: string & string;
		startDate: string & string;
		timezone?: string;
		interval: 'hour' | 'day' | 'week' | 'month';
		/** Filters results to the draft or published version of the environment. Defaults to both. */
		version?: 'draft' | 'published';
		/** The ID or alias of the environment to filter results by. Defaults to all environments. */
		environmentAlias?: string;
	};
	'analytics.queryTranscriptCountByWorkspace': {
		/** The ID of the workspace to operate on. */
		workspaceID: string;
		endDate: string & string;
		startDate: string & string;
		timezone?: string;
		/** The IDs of the projects to filter results by. Defaults to all projects in the workspace. */
		projectIDs?: Array<string>;
	};
	'analytics.queryUniqueUserCount': {
		/** The ID of the project to operate on. */
		projectID: string;
		endDate: string & string;
		startDate: string & string;
		timezone?: string;
		interval: 'hour' | 'day' | 'week' | 'month';
		/** Filters results to the draft or published version of the environment. Defaults to both. */
		version?: 'draft' | 'published';
		/** The ID or alias of the environment to filter results by. Defaults to all environments. */
		environmentAlias?: string;
	};
	'analytics.queryWorkflowUsage': {
		/** The ID of the project to operate on. */
		projectID: string;
		endDate: string & string;
		startDate: string & string;
		timezone?: string;
		excludeID?: Array<string>;
		limit?: number;
		orderDirection?: 'ASC' | 'DESC';
		/** Filters results to the draft or published version of the environment. Defaults to both. */
		version?: 'draft' | 'published';
		/** The ID or alias of the environment to filter results by. Defaults to all environments. */
		environmentAlias?: string;
	};
	'apiToolVariables.create': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The name of the variable, referenced within the API tool request as {name}. Letters, digits and underscores only, at most 64 characters. */
		name: string;
		/** The ID of the API tool this variable belongs to. */
		apiToolID: string;
		/** A description of the variable, used by the agent to determine what value to provide. */
		description?: string | null;
	};
	'apiToolVariables.createMany': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The ID of the API tool to create the variables under. */
		apiToolID: string;
		variables: Array<{
			/** The name of the variable, referenced within the API tool request as {name}. Letters, digits and underscores only, at most 64 characters. */
			name: string;
			/** A description of the variable, used by the agent to determine what value to provide. */
			description?: string | null;
		}>;
	};
	'apiToolVariables.delete': {
		/** The ID of the variable to operate on. */
		variableID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'apiToolVariables.get': {
		/** The ID of the variable to operate on. */
		variableID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'apiToolVariables.list': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The ID of the API tool whose variables to list. */
		apiToolID: string;
	};
	'apiToolVariables.update': {
		/** The ID of the variable to operate on. */
		variableID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The name of the variable, referenced within the API tool request as {name}. Letters, digits and underscores only, at most 64 characters. */
		name?: string;
		/** A description of the variable, used by the agent to determine what value to provide. */
		description?: string | null;
	};
	'apiTools.create': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		url?: VoiceflowToolInputReferenceStringInput | null;
		name: string;
		body?: VoiceflowStableAPIToolBodyInput | null;
		settings?: VoiceflowAPIToolSettingsInput | null;
		httpMethod: VoiceflowAPIToolHTTPMethodTypeInput;
		/** A description of what the API tool does, used by the agent to decide when to call it. */
		description?: string | null;
		headers?: Array<VoiceflowStableAPIHeaderV2Input>;
		queryParameters?: Array<VoiceflowStableAPIQueryParameterV2Input>;
	};
	'apiTools.createMany': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		apiTools: Array<VoiceflowStableAPIToolCreateRequestV2Input>;
	};
	'apiTools.delete': {
		/** The ID of the tool to operate on. */
		toolID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'apiTools.execute': {
		/** The ID of the API tool to execute. */
		toolID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** A value for each of the API tool's input variables, keyed by input name. Each value replaces the tool's {input_name} placeholder in the URL, headers, query and body. Every declared input needs a value, and a name the tool does not declare is refused. List them with get_schema. */
		inputs?: Record<string, VoiceflowExecuteInputStringInput>;
	};
	'apiTools.get': {
		/** The ID of the tool to operate on. */
		toolID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'apiTools.getSchema': {
		/** The ID of the API tool whose inputs to list. */
		toolID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'apiTools.list': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'apiTools.update': {
		/** The ID of the tool to operate on. */
		toolID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		url?: VoiceflowToolInputReferenceStringInput | null;
		name?: string;
		body?: VoiceflowStableAPIToolBodyInput | null;
		headers?: Array<VoiceflowStableAPIHeaderV2Input>;
		settings?: VoiceflowAPIToolSettingsInput | null;
		httpMethod?: VoiceflowAPIToolHTTPMethodTypeInput;
		/** A description of what the API tool does, used by the agent to decide when to call it. */
		description?: string | null;
		queryParameters?: Array<VoiceflowStableAPIQueryParameterV2Input>;
	};
	'conversationState.delete': {
		/** The ID identifying this conversation. Any stable string you choose; the same value addresses the same conversation on every call. */
		userID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** Which version of the environment to read: the editable draft or the published one. */
		version: 'draft' | 'published';
	};
	'conversationState.get': {
		/** The ID identifying this conversation. Any stable string you choose; the same value addresses the same conversation on every call. */
		userID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** Which version of the environment to read: the editable draft or the published one. */
		version: 'draft' | 'published';
	};
	'conversationState.update': {
		/** The ID identifying this conversation. Any stable string you choose; the same value addresses the same conversation on every call. */
		userID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** Which version of the environment to read: the editable draft or the published one. */
		version: 'draft' | 'published';
		/** The execution stack for the conversation, from root to innermost frame. */
		stack: Array<{
			/** The ID of the node currently being executed in this stack frame. */
			nodeID?: string | null;
			/** The ID of the diagram this stack frame is executing. */
			diagramID: string;
			/** The name of the diagram this stack frame is executing. */
			name: string | null;
			/** Internal runtime storage scoped to this stack frame. */
			storage: Record<string, VoiceflowJsonValue>;
			/** Variable values scoped to this stack frame. */
			variables: Record<string, VoiceflowJsonValue>;
			commands?: Array<{
				type: string;
			}>;
			/** Commands registered dynamically at runtime, keyed by command name. */
			dynamicCommands?: Record<
				string,
				{
					type: string;
				}
			>;
		}>;
		/** Internal runtime storage persisted across turns of the session. */
		storage: Record<string, VoiceflowJsonValue>;
		/** The current values of the agent variables for this session. */
		variables: Record<string, VoiceflowJsonValue>;
	};
	'conversationState.updateVariables': {
		/** The ID identifying this conversation. Any stable string you choose; the same value addresses the same conversation on every call. */
		userID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** Which version of the environment to read: the editable draft or the published one. */
		version: 'draft' | 'published';
		/** Variable values to set on the conversation session, keyed by variable name. */
		variables: Record<string, VoiceflowJsonValue>;
	};
	'conversations.runScript': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The user messages to send, in order, after the launch. A message is typed text, as a string or { "text": "…" }, or a button press, as { "button": "<label>" }, for a button the reply before offered. The digest shows offered buttons as "[buttons: Yes | No]". */
		messages: Array<
			| string
			| VoiceflowStableConversationScriptTextStepInput
			| VoiceflowStableConversationScriptButtonStepInput
		>;
		/** Variable values to set before the launch, keyed by variable name, to start as a known caller. Next to messages, not inside launch. */
		variables?: Record<string, VoiceflowJsonValue>;
		/** Whether to talk to the draft or the published version of the environment. Draft unless you pass it. */
		version?: 'draft' | 'published';
		/** How the conversation starts; payload is its only field. Leave it out for a plain launch. */
		launch?: {
			/** The launch payload, as a website passes it to the chat widget, for example { "lang": "de" }. The agent reads it from the last_event variable. */
			payload: {
				persona?: string;
			};
		};
		/** The conversation user ID to run as; the agent reads it as the user_id variable. Use it when the agent expects a caller ID of a known shape, such as a phone number, and make one up: never a real customer's ID. Draft version only. Leave it out to run as a new user each time. A reused ID keeps the… */
		userID?: string;
	};
	'conversations.send': {
		/** The ID identifying this conversation. Any stable string you choose; the same value addresses the same conversation on every call. */
		userID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		action: VoiceflowAnyRequestInput;
		/** Whether to run the conversation against the draft or published version of the environment. */
		version: 'draft' | 'published';
		/** The unique ID of the conversation session to continue. */
		sessionID?: string;
		/** Options controlling how the response is shaped. */
		config?: VoiceflowStableConversationSendConfigInput;
	};
	'documentFolders.create': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The name of the folder. */
		name: string;
		/** The ID of the folder to nest this folder in. Omit or pass null for a top-level folder. */
		parentID?: string | null;
	};
	'documentFolders.delete': {
		/** The ID of the knowledge base folder to operate on. */
		folderID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'documentFolders.list': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'documentFolders.update': {
		/** The ID of the knowledge base folder to operate on. */
		folderID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The name of the folder. */
		name?: string;
		/** The ID of the folder to move this folder into, or null to move it to the top level. Omit it to keep the folder where it is. */
		parentID?: string | null;
	};
	'documents.createManagedSitemap': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** When enabled, HTML is automatically converted to markdown to generate better chunks. */
		markdownConversion?: boolean | 'true' | 'false';
		/** When enabled, an LLM groups the content into logical sections by topic instead of splitting it on a fixed size. Best for complex documents covering varied topics. */
		llmBasedChunks?: boolean | 'true' | 'false';
		/** When enabled, an LLM will be used to generate a question based on the document context and specific chunk, then prepend it to the chunk. This enhances retrieval by aligning chunks with potential user queries. */
		llmGeneratedQ?: boolean | 'true' | 'false';
		/** When enabled, an LLM summarizes and rewrites the content, removing unnecessary information and focusing on important parts to optimize for retrieval. Limited to 15 rows per table upload. */
		llmContentSummarization?: boolean | 'true' | 'false';
		/** When enabled, an LLM generates a context summary based on the document and chunk context, and prepends it to each chunk. This improves retrieval by providing additional context to each chunk. Note: If both llmGeneratedQ and llmPrependContext are set to true, llmGeneratedQ takes precedence, and… */
		llmPrependContext?: boolean | 'true' | 'false';
		/** When enabled, the whole document is stored as a single chunk, so retrieval returns it in full. Documents above the embedding model input limit (about 30,000 characters) are split into chunks as usual. Takes precedence over llmBasedChunks. */
		singleChunk?: boolean | 'true' | 'false';
		/** The HTTPS URL of the sitemap to read. A bare site URL works too — when it does not end in `.xml`, `/sitemap.xml`, `/sitemap_index.xml` and `/sitemap/sitemap.xml` are probed in turn. */
		sitemapURL: string;
		/** Which of the pages the sitemap lists it keeps. Matching is case-insensitive and unanchored: a pattern with no `*` matches any URL containing it as a substring (`/blog/`), while `*` matches any run of characters (`*\/tag/*`, `*.pdf`). */
		patterns?: VoiceflowStableDocumentSitemapPatternsInput;
		/** How often the sitemap is re-read to add the pages it newly lists and remove the ones it no longer does. Its pages are re-crawled on the same schedule. */
		refreshRate?: 'daily' | 'weekly' | 'monthly' | 'never';
		/** Metadata tags attached to the sitemap and to every page it imports, used to filter knowledge base retrieval at runtime. */
		metadata?: Array<{
			/** The name of the metadata field. */
			key: string;
			/** The values assigned to this metadata field. */
			values: Array<string>;
		}>;
		/** The ID of the Knowledge Base folder to file the sitemap and the pages it imports under. Omit to create them at the top level. */
		folderID?: string;
	};
	'documents.createSitemap': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** When enabled, HTML is automatically converted to markdown to generate better chunks. */
		markdownConversion?: boolean | 'true' | 'false';
		/** When enabled, an LLM groups the content into logical sections by topic instead of splitting it on a fixed size. Best for complex documents covering varied topics. */
		llmBasedChunks?: boolean | 'true' | 'false';
		/** When enabled, an LLM will be used to generate a question based on the document context and specific chunk, then prepend it to the chunk. This enhances retrieval by aligning chunks with potential user queries. */
		llmGeneratedQ?: boolean | 'true' | 'false';
		/** When enabled, an LLM summarizes and rewrites the content, removing unnecessary information and focusing on important parts to optimize for retrieval. Limited to 15 rows per table upload. */
		llmContentSummarization?: boolean | 'true' | 'false';
		/** When enabled, an LLM generates a context summary based on the document and chunk context, and prepends it to each chunk. This improves retrieval by providing additional context to each chunk. Note: If both llmGeneratedQ and llmPrependContext are set to true, llmGeneratedQ takes precedence, and… */
		llmPrependContext?: boolean | 'true' | 'false';
		/** When enabled, the whole document is stored as a single chunk, so retrieval returns it in full. Documents above the embedding model input limit (about 30,000 characters) are split into chunks as usual. Takes precedence over llmBasedChunks. */
		singleChunk?: boolean | 'true' | 'false';
		/** The HTTPS URL of the sitemap to read. A bare site URL works too — when it does not end in `.xml`, `/sitemap.xml`, `/sitemap_index.xml` and `/sitemap/sitemap.xml` are probed in turn. */
		sitemapURL: string;
		/** Patterns that drop a URL from the import when any one of them matches. Matching is case-insensitive and unanchored: a pattern with no `*` matches any URL containing it as a substring (`/blog/`), while `*` matches any run of characters (`*\/tag/*`, `*.pdf`). */
		exclude?: Array<string>;
		/** Metadata tags attached to the document, used to filter knowledge base retrieval at runtime. */
		metadata?: Array<{
			/** The name of the metadata field. */
			key: string;
			/** The values assigned to this metadata field. */
			values: Array<string>;
		}>;
		/** How often the URL is automatically re-crawled to refresh the document content. */
		refreshRate?: 'daily' | 'weekly' | 'monthly' | 'never';
		/** The ID of the Knowledge Base folder to file every document the import creates or reuses under. Without it, new documents start at the top level and reused ones keep their folder. */
		folderID?: string;
	};
	'documents.createTable': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** Determines how granularly each document is broken up. Range available is 500-1500 tokens, default is 1000. Smaller chunk size means narrower context, faster response, less tokens consumed, and greater risk of less accurate answers. Max chunk size affects the total amount of chunks parsed from a… */
		maxChunkSize?: string | number;
		/** If set to true, the existing table with the same name will be overwritten. */
		overwrite?: boolean | 'true' | 'false';
		/** When enabled, HTML is automatically converted to markdown to generate better chunks. */
		markdownConversion?: boolean | 'true' | 'false';
		/** Whether to split the document into chunks with a model rather than by fixed size. */
		llmBasedChunks?: boolean | 'true' | 'false';
		/** When enabled, an LLM will be used to generate a question based on the document context and specific chunk, then prepend it to the chunk. This enhances retrieval by aligning chunks with potential user queries. */
		llmGeneratedQ?: boolean | 'true' | 'false';
		/** When enabled, an LLM summarizes and rewrites the content, removing unnecessary information and focusing on important parts to optimize for retrieval. Limited to 15 rows per table upload. */
		llmContentSummarization?: boolean | 'true' | 'false';
		/** When enabled, an LLM generates a context summary based on the document and chunk context, and prepends it to each chunk. This improves retrieval by providing additional context to each chunk. Note: If both llmGeneratedQ and llmPrependContext are set to true, llmGeneratedQ takes precedence, and… */
		llmPrependContext?: boolean | 'true' | 'false';
		/** When enabled, the whole document is stored as a single chunk, so retrieval returns it in full. Documents above the embedding model input limit (about 30,000 characters) are split into chunks as usual. Takes precedence over llmBasedChunks. */
		singleChunk?: boolean | 'true' | 'false';
		/** An optional source URL to associate with the table document. */
		url?: string;
		name: string;
		/** The table rows to ingest; each row is a flat object and becomes its own chunk. */
		items: Array<Record<string, VoiceflowJsonValue>>;
		/** Declares which top-level keys of each row are full-text searchable versus row-level metadata. */
		schema: {
			/** Per-row metadata, returned with results. */
			metadataFields?: Array<string>;
			/** Full-text indexed; what semantic search matches against. */
			searchableFields: Array<string>;
		};
		/** Metadata tags attached to the document, used to filter knowledge base retrieval at runtime. */
		metadata?: Array<{
			/** The name of the metadata field. */
			key: string;
			/** The values assigned to this metadata field. */
			values: Array<string>;
		}>;
		/** The ID of the Knowledge Base folder to file the document under. Without it, a new document starts at the top level and a document this overwrites keeps its folder; move one to the top level with `folderID: null` on the document update. File names and URLs are unique across the whole Knowledge… */
		folderID?: string;
	};
	'documents.createText': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** Determines how granularly each document is broken up. Range available is 500-1500 tokens, default is 1000. Smaller chunk size means narrower context, faster response, less tokens consumed, and greater risk of less accurate answers. Max chunk size affects the total amount of chunks parsed from a… */
		maxChunkSize?: string | number;
		/** If set to true, the existing table with the same name will be overwritten. */
		overwrite?: boolean | 'true' | 'false';
		/** When enabled, HTML is automatically converted to markdown to generate better chunks. */
		markdownConversion?: boolean | 'true' | 'false';
		/** Whether to split the document into chunks with a model rather than by fixed size. */
		llmBasedChunks?: boolean | 'true' | 'false';
		/** When enabled, an LLM will be used to generate a question based on the document context and specific chunk, then prepend it to the chunk. This enhances retrieval by aligning chunks with potential user queries. */
		llmGeneratedQ?: boolean | 'true' | 'false';
		/** When enabled, an LLM summarizes and rewrites the content, removing unnecessary information and focusing on important parts to optimize for retrieval. Limited to 15 rows per table upload. */
		llmContentSummarization?: boolean | 'true' | 'false';
		/** When enabled, an LLM generates a context summary based on the document and chunk context, and prepends it to each chunk. This improves retrieval by providing additional context to each chunk. Note: If both llmGeneratedQ and llmPrependContext are set to true, llmGeneratedQ takes precedence, and… */
		llmPrependContext?: boolean | 'true' | 'false';
		/** When enabled, the whole document is stored as a single chunk, so retrieval returns it in full. Documents above the embedding model input limit (about 30,000 characters) are split into chunks as usual. Takes precedence over llmBasedChunks. */
		singleChunk?: boolean | 'true' | 'false';
		/** An optional source URL to associate with the uploaded document. */
		url?: string;
		/** If true, the document content can be edited in the Creator after upload. */
		canEdit?: boolean;
		/** A JSON-encoded array of `{ key, values }` metadata tags attached to the document, used to filter knowledge base retrieval at runtime. */
		metadata?: string;
		/** The ID of the Knowledge Base folder to file the document under. Without it, a new document starts at the top level and a document this overwrites keeps its folder; move one to the top level with `folderID: null` on the document update. File names and URLs are unique across the whole Knowledge… */
		folderID?: string;
		file: FileInput;
	};
	'documents.createUrl': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** Determines how granularly each document is broken up. Range available is 500-1500 tokens, default is 1000. Smaller chunk size means narrower context, faster response, less tokens consumed, and greater risk of less accurate answers. Max chunk size affects the total amount of chunks parsed from a… */
		maxChunkSize?: string | number;
		/** If set to true, the existing table with the same name will be overwritten. */
		overwrite?: boolean | 'true' | 'false';
		/** When enabled, HTML is automatically converted to markdown to generate better chunks. */
		markdownConversion?: boolean | 'true' | 'false';
		/** Whether to split the document into chunks with a model rather than by fixed size. */
		llmBasedChunks?: boolean | 'true' | 'false';
		/** When enabled, an LLM will be used to generate a question based on the document context and specific chunk, then prepend it to the chunk. This enhances retrieval by aligning chunks with potential user queries. */
		llmGeneratedQ?: boolean | 'true' | 'false';
		/** When enabled, an LLM summarizes and rewrites the content, removing unnecessary information and focusing on important parts to optimize for retrieval. Limited to 15 rows per table upload. */
		llmContentSummarization?: boolean | 'true' | 'false';
		/** When enabled, an LLM generates a context summary based on the document and chunk context, and prepends it to each chunk. This improves retrieval by providing additional context to each chunk. Note: If both llmGeneratedQ and llmPrependContext are set to true, llmGeneratedQ takes precedence, and… */
		llmPrependContext?: boolean | 'true' | 'false';
		/** When enabled, the whole document is stored as a single chunk, so retrieval returns it in full. Documents above the embedding model input limit (about 30,000 characters) are split into chunks as usual. Takes precedence over llmBasedChunks. */
		singleChunk?: boolean | 'true' | 'false';
		/** The URL of the web page to crawl and ingest into the knowledge base. */
		url: string;
		/** Metadata tags attached to the document, used to filter knowledge base retrieval at runtime. */
		metadata?: Array<{
			/** The name of the metadata field. */
			key: string;
			/** The values assigned to this metadata field. */
			values: Array<string>;
		}>;
		/** How often the URL is automatically re-crawled to refresh the document content. */
		refreshRate?: 'daily' | 'weekly' | 'monthly' | 'never';
		/** The ID of the Knowledge Base folder to file the document under. Without it, a new document starts at the top level and a document this overwrites keeps its folder; move one to the top level with `folderID: null` on the document update. File names and URLs are unique across the whole Knowledge… */
		folderID?: string;
	};
	'documents.delete': {
		/** The ID of the knowledge base document to operate on. */
		documentID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'documents.get': {
		/** The ID of the knowledge base document to operate on. */
		documentID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'documents.list': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** When provided, only the pages imported by the sitemap document with this ID are returned. */
		sitemapDocumentID?: string;
	};
	'documents.listChanges': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** Only changes recorded at or after this ISO 8601 timestamp are returned. */
		from: string;
		/** Only changes recorded before this ISO 8601 timestamp are returned. */
		to: string;
		/** When provided, only changes to the pages of the sitemap document with this ID are returned. */
		sitemapDocumentID?: string;
		/** When provided, only changes of this type are returned. */
		type?: VoiceflowKnowledgeBaseDocumentChangeTypeInput;
		/** The nextCursor of the previous page. Leave it out for the first page. */
		cursor?: string;
		/** The most changes to return. Defaults to 500. */
		limit?: number;
	};
	'documents.previewSitemap': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The HTTPS URL of the sitemap to read. A bare site URL works too — when it does not end in `.xml`, `/sitemap.xml`, `/sitemap_index.xml` and `/sitemap/sitemap.xml` are probed in turn. */
		sitemapURL: string;
		/** Patterns that drop a URL from the import when any one of them matches. Matching is case-insensitive and unanchored: a pattern with no `*` matches any URL containing it as a substring (`/blog/`), while `*` matches any run of characters (`*\/tag/*`, `*.pdf`). */
		exclude?: Array<string>;
	};
	'documents.update': {
		/** The current Knowledge base document ID in the selected Environment. A content replacement can fork this document; resolve its current ID again before polling the result. */
		documentID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** Replaces the document's metadata tags. Leave it out to keep them. */
		metadata?: Array<{
			/** The name of the metadata field. */
			key: string;
			/** The values assigned to this metadata field. */
			values: Array<string>;
		}>;
		/** The ID of the Knowledge Base folder to move the document into, or null to move it to the top level. Leave it out to keep its folder. */
		folderID?: string | null;
		/** The whole new text of a text or Markdown document. Replaces its content and reprocesses it. With Environment-specific content enabled, replacing a document used by another draft or published version can create a new document ID for the selected draft; resolve its current ID again before polling.… */
		content?: string;
	};
	'documents.updateManagedSitemap': {
		/** The ID of the managed sitemap document to operate on. */
		documentID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** Replaces the stored patterns whole, so send both lists even when changing one. Matching is case-insensitive and unanchored: a pattern with no `*` matches any URL containing it as a substring (`/blog/`), while `*` matches any run of characters (`*\/tag/*`, `*.pdf`). */
		patterns?: {
			/** Patterns a page must match at least one of to be kept. Empty keeps every page the sitemap lists. */
			include: Array<string>;
			/** Patterns that drop a page when any one of them matches, even one an `include` pattern kept. */
			exclude: Array<string>;
		};
		/** How often the sitemap is re-read to add the pages it newly lists and remove the ones it no longer does. Its pages are re-crawled on the same schedule. Also applied to the pages it has already imported. */
		refreshRate?: 'daily' | 'weekly' | 'monthly' | 'never';
		/** When enabled, HTML is automatically converted to markdown to generate better chunks. */
		markdownConversion?: boolean | 'true' | 'false';
		/** When enabled, an LLM groups the content into logical sections by topic instead of splitting it on a fixed size. Best for complex documents covering varied topics. */
		llmBasedChunks?: boolean | 'true' | 'false';
		/** When enabled, an LLM will be used to generate a question based on the document context and specific chunk, then prepend it to the chunk. This enhances retrieval by aligning chunks with potential user queries. */
		llmGeneratedQ?: boolean | 'true' | 'false';
		/** When enabled, an LLM summarizes and rewrites the content, removing unnecessary information and focusing on important parts to optimize for retrieval. Limited to 15 rows per table upload. */
		llmContentSummarization?: boolean | 'true' | 'false';
		/** When enabled, an LLM generates a context summary based on the document and chunk context, and prepends it to each chunk. This improves retrieval by providing additional context to each chunk. Note: If both llmGeneratedQ and llmPrependContext are set to true, llmGeneratedQ takes precedence, and… */
		llmPrependContext?: boolean | 'true' | 'false';
		/** When enabled, the whole document is stored as a single chunk, so retrieval returns it in full. Documents above the embedding model input limit (about 30,000 characters) are split into chunks as usual. Takes precedence over llmBasedChunks. */
		singleChunk?: boolean | 'true' | 'false';
	};
	'environments.auditWiring': {
		environmentAlias: string;
		/** The ID of the project to operate on. */
		projectID: string;
	};
	'environments.clone': {
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The display name of the new environment. */
		name: string;
		/** Short URL-safe identifier; cannot be 'main' (reserved). */
		alias: string;
	};
	'environments.compile': {
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The ID of the project to operate on. */
		projectID: string;
	};
	'environments.delete': {
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The ID of the project to operate on. */
		projectID: string;
	};
	'environments.diff': {
		environmentAlias: string;
		/** The ID of the project to operate on. */
		projectID: string;
	};
	'environments.export': {
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The ID of the project to operate on. */
		projectID: string;
	};
	'environments.get': {
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The ID of the project to operate on. */
		projectID: string;
	};
	'environments.list': {
		/** The ID of the project to operate on. */
		projectID: string;
	};
	'environments.merge': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment whose changes are merged. */
		sourceEnvironmentAlias: string;
		/** The alias of the environment that receives the merged changes. */
		targetEnvironmentAlias: string;
		/** If true, the source environment is deleted after the merge. */
		removeSourceEnvironment?: boolean;
	};
	'environments.publish': {
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The name of the release created by publishing. */
		name: string;
		/** An optional description of what changed in this release. */
		description?: string | null;
	};
	'environments.searchText': {
		/** The alias of the environment to search (e.g. `main`). */
		environmentAlias: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The word, phrase or ID to find. With regex, a JavaScript regular expression. */
		pattern: string;
		/** Read pattern as a regular expression. Default false: literal text. */
		regex?: boolean;
		/** Ignore case. Default true. */
		ignoreCase?: boolean;
		/** Match only where no letter, digit or underscore touches the match on either side. Default false. */
		wholeWord?: boolean;
		/** Search only these kinds of resource. Default: all of them. */
		resourceTypes?: Array<VoiceflowStableSearchResourceTypeInput>;
		/** Hits per page. Default 50. */
		limit?: number;
		/** Hits to skip: nextOffset from the previous page. */
		offset?: number;
	};
	'environments.update': {
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The ID of the project to operate on. */
		projectID: string;
		name?: string;
	};
	'environments.updateTrafficSplit': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** Map of environmentAlias → traffic percentage (0-100). Values must sum to 100. */
		traffic: Record<string, number>;
	};
	'evaluations.create': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** Identifies an evaluation that produces a true/false result. */
		type: 'boolean' | 'number' | 'string' | 'option';
		/** The criteria describing when the evaluator should return `true`. */
		truePrompt?: string;
		/** The criteria describing when the evaluator should return `false`. */
		falsePrompt?: string;
		name: string;
		/** The criteria the evaluator uses to judge a transcript. */
		prompt: string;
		/** Whether this evaluation runs automatically against new transcripts. */
		enabled: boolean;
		/** A human-readable description of what this evaluation measures. */
		description?: string | null;
		/** The lowest score the evaluator can assign. */
		minimumValue?: number;
		/** The highest score the evaluator can assign. */
		maximumValue?: number;
		/** The criteria describing what warrants the `minimumValue` score. */
		minimumPrompt?: string;
		/** The criteria describing what warrants the `maximumValue` score. */
		maximumPrompt?: string;
		options?: Array<{
			/** The value assigned to the evaluation result when this option is selected. */
			value: string;
			/** The criteria describing when the evaluator should select this option. */
			prompt: string;
			/** Whether this option is available for the evaluator to select. */
			included: boolean;
			/** The color used to display this option in the Voiceflow UI. */
			color: string;
		}>;
	};
	'evaluations.delete': {
		/** The ID of the evaluation to operate on. */
		evaluationID: string;
		/** The ID of the project to operate on. */
		projectID: string;
	};
	'evaluations.get': {
		/** The ID of the evaluation to operate on. */
		evaluationID: string;
		/** The ID of the project to operate on. */
		projectID: string;
	};
	'evaluations.list': {
		/** The ID of the project to operate on. */
		projectID: string;
	};
	'evaluations.queueRuns': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The evaluations to run, 1 to 10. Every evaluation runs against every transcript. */
		evaluationIDs: Array<string>;
		/** The transcripts to score, 1 to 100. */
		transcriptIDs: Array<string>;
	};
	'evaluations.run': {
		/** The ID of the evaluation to operate on. */
		evaluationID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The ID of the transcript to run the evaluation against. */
		transcriptID: string;
	};
	'evaluations.update': {
		/** The ID of the evaluation to operate on. */
		evaluationID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The criteria describing when the evaluator should return `true`. */
		truePrompt?: string;
		/** The criteria describing when the evaluator should return `false`. */
		falsePrompt?: string;
		name?: string;
		/** The criteria the evaluator uses to judge a transcript. */
		prompt?: string;
		/** Whether this evaluation runs automatically against new transcripts. */
		enabled?: boolean;
		settings?: VoiceflowAgentSettingsInput | null;
		/** A human-readable description of what this evaluation measures. */
		description?: string | null;
		/** Identifies an evaluation that produces a true/false result. */
		type: 'boolean' | 'number' | 'string' | 'option';
		/** The lowest score the evaluator can assign. */
		minimumValue?: number;
		/** The highest score the evaluator can assign. */
		maximumValue?: number;
		/** The criteria describing what warrants the `minimumValue` score. */
		minimumPrompt?: string;
		/** The criteria describing what warrants the `maximumValue` score. */
		maximumPrompt?: string;
		options?: Array<{
			/** The value assigned to the evaluation result when this option is selected. */
			value: string;
			/** The criteria describing when the evaluator should select this option. */
			prompt: string;
			/** Whether this option is available for the evaluator to select. */
			included: boolean;
			/** The color used to display this option in the Voiceflow UI. */
			color: string;
		}>;
	};
	'events.create': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** What the event is for. Null when none was written. */
		description?: string | null;
		/** The display name of the event. Must not match another event in this environment, ignoring case. */
		name: string;
		/** The name a client sends to trigger the event, as payload.event.name of an `event` request. Letters, digits, underscores and $ only, at most 64 characters. Must not be used by another event in this environment. Defaults to the name with spaces turned into underscores and other characters dropped. */
		requestName?: string;
		goesTo: VoiceflowStableEventGoesToInput;
		/** The workflow to run, as a workflow ID from voiceflow_workflow.list. Required when goesTo is `flow`; leave it out for any other goesTo. */
		workflowID?: string | null;
	};
	'events.delete': {
		eventID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'events.get': {
		eventID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'events.list': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'events.update': {
		eventID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** What the event is for. Null when none was written. */
		description?: string | null;
		/** The display name of the event. Must not match another event in this environment, ignoring case. Renaming does not change requestName. */
		name?: string;
		/** The name a client sends to trigger the event. Letters, digits, underscores and $ only, at most 64 characters. Must not be used by another event in this environment. Changing it breaks any client still sending the old name. */
		requestName?: string;
		goesTo?: VoiceflowStableEventGoesToInput;
		/** The workflow to run, as a workflow ID from voiceflow_workflow.list. Only valid while goesTo is `flow`. Changing goesTo away from `flow` clears it. */
		workflowID?: string | null;
	};
	'functionPaths.create': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The name of the exit path, referenced by the function code when returning which path to take. */
		name: string;
		/** The ID of the function this path belongs to. */
		functionID: string;
		/** The display label shown for this path in the Voiceflow UI; falls back to `name` when null. */
		label?: string | null;
	};
	'functionPaths.createMany': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The ID of the function to create the paths for. */
		functionID: string;
		paths: Array<{
			/** The name of the exit path, referenced by the function code when returning which path to take. */
			name: string;
			/** The display label shown for this path in the Voiceflow UI; falls back to `name` when null. */
			label?: string | null;
		}>;
	};
	'functionPaths.delete': {
		/** The ID of the function path to operate on. */
		pathID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'functionPaths.get': {
		/** The ID of the function path to operate on. */
		pathID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'functionPaths.list': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The ID of the function whose paths to list. */
		functionID: string;
	};
	'functionPaths.update': {
		/** The ID of the function path to operate on. */
		pathID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The name of the exit path, referenced by the function code when returning which path to take. */
		name?: string;
		/** The display label shown for this path in the Voiceflow UI; falls back to `name` when null. */
		label?: string | null;
	};
	'functionVariables.create': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The name used to reference the variable in the function code. */
		name: string;
		type: VoiceflowFunctionVariableKindInput;
		/** The ID of the function this variable belongs to. */
		functionID: string;
		/** A human-readable description of what the variable holds. */
		description?: string | null;
	};
	'functionVariables.createMany': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The ID of the function to create the variables for. */
		functionID: string;
		variables: Array<{
			/** The name used to reference the variable in the function code. */
			name: string;
			type: VoiceflowFunctionVariableKindInput;
			/** A human-readable description of what the variable holds. */
			description?: string | null;
		}>;
	};
	'functionVariables.delete': {
		/** The ID of the variable to operate on. */
		variableID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'functionVariables.get': {
		/** The ID of the variable to operate on. */
		variableID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'functionVariables.list': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The ID of the function whose variables to list. */
		functionID: string;
	};
	'functionVariables.update': {
		/** The ID of the variable to operate on. */
		variableID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The name used to reference the variable in the function code. */
		name?: string;
		/** A human-readable description of what the variable holds. */
		description?: string | null;
	};
	'functions.check': {
		functionID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		cases: Array<{
			/** What this case checks, e.g. "3 items, at the limit". */
			name: string;
			/** A text value for every input of the function, by input name, as a variable sends it. Send "0" for what an unset variable sends. */
			inputs: Record<string, string>;
			/** The exit path this case should take. The result says whether it did. */
			expectPath?: string;
			/** Output values this case should return, compared as text. */
			expectOutputs?: Record<string, string>;
		}>;
	};
	'functions.create': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		name: string;
		/** The JavaScript source code executed when the function runs. */
		code: string;
		settings?: VoiceflowFunctionSettingsInput | null;
		/** A human-readable description of what the function does. */
		description?: string | null;
	};
	'functions.createMany': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		functions: Array<VoiceflowStableFunctionCreateRequestInput>;
	};
	'functions.delete': {
		/** The ID of the function to operate on. */
		functionID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'functions.execute': {
		/** The ID of the function to execute. */
		functionID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** A value for each of the function's input variables, keyed by input name. Every declared input needs a value, and a name the function does not declare is refused. List them with get_schema. */
		inputs?: Record<string, VoiceflowExecuteInputStringInput>;
	};
	'functions.get': {
		/** The ID of the function to operate on. */
		functionID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'functions.getSchema': {
		/** The ID of the function whose schema to read. */
		functionID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'functions.list': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'functions.update': {
		/** The ID of the function to operate on. */
		functionID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		name?: string;
		/** The JavaScript source code executed when the function runs. */
		code?: string;
		settings?: VoiceflowFunctionSettingsInput | null;
		/** An ordered list of path IDs controlling the display order of the function's exit paths. */
		pathOrder?: Array<string>;
		/** A human-readable description of what the function does. */
		description?: string | null;
	};
	'integrations.addTool': {
		/** The integration identifier, as `GET /v1/stable/integration` lists it (for example `twilio`). */
		integration: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The catalog tool to add, as get_schema lists it, such as `google_sheets_update_spreadsheet`. It must belong to the integration in the path. */
		toolName: VoiceflowIntegrationToolNameInput;
	};
	'integrations.connect': {
		/** The integration identifier, as `GET /v1/stable/integration` lists it (for example `twilio`). */
		integration: string;
		/** The ID of the project to operate on. */
		projectID: string;
		credentials?:
			| string
			| VoiceflowTwilioIntegrationAPIKeyValueInput
			| VoiceflowUjetIntegrationCredentialsValueInput
			| VoiceflowGenesysIntegrationCredentialsValueInput
			| VoiceflowKustomerIntegrationCredentialsValueInput
			| VoiceflowDixaIntegrationCredentialsValueInput
			| VoiceflowSunshineIntegrationCredentialsValueInput
			| VoiceflowCustomHandoffIntegrationCredentialsValueInput;
	};
	'integrations.disconnect': {
		/** The integration identifier, as `GET /v1/stable/integration` lists it (for example `twilio`). */
		integration: string;
		/** The ID of the project to operate on. */
		projectID: string;
	};
	'integrations.execute': {
		/** The integration identifier, as `GET /v1/stable/integration` lists it (for example `twilio`). */
		integration: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The catalog tool to run, as get_schema lists it, such as `zendesk_find_ticket`. It must belong to the integration in the path. */
		toolName: VoiceflowIntegrationToolNameInput;
		/** The tool's inputs, keyed by input name and typed as get_schema says. A top-level string value follows the ExecuteInputString rules, so {secret_name} inserts a project secret. Secrets work only at the top level: inside a nested object or array, {secret_name} is sent as written and no secret is… */
		inputs?: Record<string, VoiceflowJsonValue>;
		/** Provider metadata the tool editor stored for this tool, such as Zendesk custom field IDs. Omit it unless you are replaying an editor run. */
		extendedInputVariables?: Record<
			string,
			VoiceflowStableIntegrationExecuteExtendedInputInput
		> | null;
	};
	'integrations.getSchema': {
		/** The integration identifier, as `GET /v1/stable/integration` lists it (for example `twilio`). */
		integration: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'integrations.list': {
		/** The ID of the project to operate on. */
		projectID: string;
	};
	'knowledgeBase.query': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** Whether to query the draft or the published version of the knowledge base. */
		version: 'draft' | 'published';
		/** Metadata filters used to narrow down which document chunks are searched. */
		filters?: Record<string, VoiceflowJsonValue>;
		/** The natural-language question to ask the knowledge base. */
		question: string;
		settings?: VoiceflowStableKnowledgeBaseQuerySettingsInput;
		/** Whether to synthesize an answer from the retrieved chunks; when false, only raw chunks are returned. */
		synthesis?: boolean;
		/** The maximum number of document chunks to retrieve. */
		chunkLimit?: number;
		/** An additional instruction applied when synthesizing the answer from the retrieved chunks. */
		instruction?: string;
	};
	'mcpServers.create': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		name: string;
		/** A human-readable description of what the MCP server provides. */
		description?: string | null;
		url: VoiceflowDefaultValueStringInput;
		headers?: Array<{
			/** The name of the HTTP header sent to the MCP server. */
			key: string;
			value: VoiceflowDefaultValueStringInput;
		}>;
		specification?: VoiceflowMcpServerSpecificationInput;
	};
	'mcpServers.delete': {
		/** The ID of the MCP server to operate on. */
		serverID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'mcpServers.get': {
		/** The ID of the MCP server to operate on. */
		serverID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'mcpServers.list': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'mcpServers.sync': {
		/** The ID of the MCP server to operate on. */
		serverID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'mcpServers.update': {
		/** The ID of the MCP server to operate on. */
		serverID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		name?: string;
		/** A human-readable description of what the MCP server provides. */
		description?: string | null;
		specification?: VoiceflowMcpServerSpecificationInput;
		url?: VoiceflowDefaultValueStringInput;
		headers?: Array<{
			/** The name of the HTTP header sent to the MCP server. */
			key: string;
			value: VoiceflowDefaultValueStringInput;
		}>;
	};
	'mcpTools.execute': {
		/** The ID of the MCP tool to execute. */
		toolID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The tool's arguments, keyed by argument name and typed as its JSON Schema says; see get_schema. A top-level string value follows the ExecuteInputString rules, so {secret_name} inserts a project secret. Secrets work only at the top level: inside a nested object or array, {secret_name} is sent as… */
		inputs?: Record<string, VoiceflowJsonValue>;
	};
	'mcpTools.get': {
		/** The ID of the tool to operate on. */
		toolID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'mcpTools.getSchema': {
		/** The ID of the MCP tool whose arguments to read. */
		toolID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'mcpTools.list': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** When provided, only tools belonging to the MCP server with this ID are returned. */
		serverID?: string;
	};
	'messages.addVariant': {
		/** The ID of the message to operate on. */
		messageID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		text: VoiceflowMarkdownLikeStringInput;
		/** Milliseconds to wait before this variant is sent. */
		delay?: number | null;
		condition?: VoiceflowStableMessageVariantConditionInput | null;
	};
	'messages.create': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The variants, in stored order. They are alternatives: the runtime says one of them each time. The first variant cannot carry a condition. */
		variants: Array<VoiceflowStableMessageVariantCreateRequestInput>;
	};
	'messages.createMany': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The messages to create, at most 50. Each entry is the body of a single create. The response lists them in this order. */
		messages: Array<VoiceflowStableMessageCreateRequestInput>;
	};
	'messages.delete': {
		/** The ID of the message to operate on. */
		messageID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'messages.deleteVariant': {
		/** The ID of the message to operate on. */
		messageID: string;
		/** The ID of the message variant to operate on. */
		variantID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'messages.get': {
		/** The ID of the message to operate on. */
		messageID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'messages.getMany': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** Message IDs to read. Duplicates are ignored; at most 50 distinct IDs. */
		ids: Array<string>;
	};
	'messages.update': {
		/** The ID of the message to operate on. */
		messageID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** Every variant ID of the message, each exactly once, in the new order. */
		variantOrder: Array<string>;
	};
	'messages.updateVariant': {
		/** The ID of the message to operate on. */
		messageID: string;
		/** The ID of the message variant to operate on. */
		variantID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		text?: VoiceflowMarkdownLikeStringInput;
		/** Milliseconds to wait before this variant is sent. null removes the delay. */
		delay?: number | null;
		condition?: VoiceflowStableMessageVariantConditionInput | null;
	};
	'personas.create': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The name of the persona. Must not already be used by another persona in this environment. */
		name: string;
		/** The variable values this persona presets. On update this replaces the whole list: send every item the persona should keep. An item read back with a null variable cannot be kept: leave it out, or name an existing variable in its place. */
		items?: Array<VoiceflowStablePersonaItemInputInput>;
	};
	'personas.delete': {
		personaID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'personas.get': {
		personaID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'personas.list': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'personas.update': {
		personaID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The name of the persona. Must not already be used by another persona in this environment. */
		name?: string;
		/** The variable values this persona presets. On update this replaces the whole list: send every item the persona should keep. An item read back with a null variable cannot be kept: leave it out, or name an existing variable in its place. */
		items?: Array<VoiceflowStablePersonaItemInputInput>;
	};
	'phoneNumbers.assign': {
		/** The ID of the phone number to operate on. */
		phoneNumberID: string;
		/** The ID of the workspace the number belongs to. */
		workspaceID: string;
		/** Which side of the number to point at the project: `voice` for incoming calls, `sms` for incoming SMS. The other side is left as it was. */
		target: 'sms' | 'voice';
		/** Which version of the environment answers: `published`, the one serving live traffic, or `draft`, the working copy. Requires `environmentAlias`. Defaults to `published`. */
		version?: 'draft' | 'published';
		/** The ID of the project the number should reach. */
		projectID: string;
		/** The alias of the environment that should answer (e.g. `main`). Omit it to assign the number to the project without pinning an environment, which also clears a pin a previous assign set. */
		environmentAlias?: string;
	};
	'phoneNumbers.create': {
		/** The display name of the number within the workspace. Callers never see it. Defaults to empty. */
		name?: string;
		/** The ID of the workspace to add the number to. */
		workspaceID: string;
		/** Buy a number through Voiceflow. The carrier picks the digits, so no `value` is sent. */
		provider: 'voiceflow-telnyx' | 'twilio' | 'vonage' | 'telnyx';
		/** The area code to buy in (e.g. `415`). The carrier picks the rest of the digits. */
		areaCode?: number;
		/** The country to buy in. */
		country?: 'CA' | 'US';
		/** The number you already hold, in E.164: a leading `+`, country code, then digits (e.g. `+14155552671`). */
		value?: string;
		/** The Account SID of the Twilio account holding the number. 34 characters. */
		twilioAccountSID?: string;
		/** The Twilio auth token. 32 characters. Write-only — it is never returned. */
		twilioAuthToken?: string;
		/** The API key of the Vonage account holding the number. 8 characters. */
		vonageAPIKey?: string;
		/** The Vonage API secret. Write-only — it is never returned. */
		vonageAPISecret?: string;
		/** The Vonage signature secret, used to verify inbound webhooks. Write-only — it is never returned. */
		vonageSignatureSecret?: string;
		/** The API key of the Telnyx account holding the number. Write-only — it is never returned. */
		telnyxAPIKey?: string;
		/** The Telnyx public key, used to verify inbound webhooks. Base64 Ed25519, 32 bytes decoded. */
		telnyxPublicKey?: string;
	};
	'phoneNumbers.delete': {
		/** The ID of the phone number to operate on. */
		phoneNumberID: string;
		/** The ID of the workspace the number belongs to. */
		workspaceID: string;
	};
	'phoneNumbers.get': {
		/** The ID of the phone number to operate on. */
		phoneNumberID: string;
		/** The ID of the workspace the number belongs to. */
		workspaceID: string;
	};
	'phoneNumbers.list': {
		/** List only the numbers assigned to this project, for either target. Mutually exclusive with `workspaceID`. */
		projectID?: string;
		/** List every number the workspace holds, assigned or not. Mutually exclusive with `projectID`. */
		workspaceID?: string;
	};
	'phoneNumbers.unassign': {
		/** The ID of the phone number to operate on. */
		phoneNumberID: string;
		/** The ID of the workspace the number belongs to. */
		workspaceID: string;
		/** Which side of the number to clear: `voice` or `sms`. Omit it to clear both. Clearing a side that is not assigned is refused. */
		target?: 'sms' | 'voice';
	};
	'phoneNumbers.update': {
		/** The ID of the phone number to operate on. */
		phoneNumberID: string;
		/** The ID of the workspace the number belongs to. */
		workspaceID: string;
		/** The display name of the number within the workspace. Callers never see it. */
		name: string;
	};
	'playbookPaths.create': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The ID of the playbook to add the exit path to. */
		playbookID: string;
		/** The name of the exit path, trimmed. Use Latin letters, digits, spaces, hyphens and underscores, as the editor does: the runtime turns the name into the snake_case name of the exit tool the model calls. */
		name: string;
		/** The exit condition: the model reads it to decide when to leave the playbook through this path. */
		description?: string | null;
		/** The variables or entities the model must fill before it can leave through this path, in order. */
		requiredVariables?: Array<VoiceflowStableRequiredVariableInputInput>;
		/** What the agent says as it leaves through this path. Send only a message ID that nothing else uses: no other step in any workflow, no reprompt, no agent and no playbook. For the same words in a second place, create a new message with that text. */
		messages?: VoiceflowStableToolMessagesInput | null;
	};
	'playbookPaths.delete': {
		/** The ID of the exit path to operate on. */
		pathID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The ID of the playbook the exit path belongs to. */
		playbookID: string;
	};
	'playbookPaths.list': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The ID of the playbook the exit path belongs to. */
		playbookID: string;
	};
	'playbookPaths.update': {
		/** The ID of the exit path to operate on. */
		pathID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The ID of the playbook the exit path belongs to. */
		playbookID: string;
		/** The name of the exit path, trimmed. Use Latin letters, digits, spaces, hyphens and underscores, as the editor does: the runtime turns the name into the snake_case name of the exit tool the model calls. */
		name?: string;
		/** The exit condition: the model reads it to decide when to leave the playbook through this path. */
		description?: string | null;
		/** Replaces the stored list, in order. Leave it out to keep it; send [] to remove every one. */
		requiredVariables?: Array<VoiceflowStableRequiredVariableInputInput>;
		/** Replaces the stored messages whole. Send null to remove them; leave it out to keep them. Send only a message ID that nothing else uses: no other step in any workflow, no reprompt, no agent and no playbook. For the same words in a second place, create a new message with that text. */
		messages?: VoiceflowStableToolMessagesInput | null;
	};
	'playbooks.addToolMessage': {
		/** The ID of the playbook to operate on. */
		playbookID: string;
		/** Addresses one message on one tool. Exactly one of toolID and nativeTool is required; sending neither or both is rejected. */
		projectID: string;
		/** Addresses one message on one tool. Exactly one of toolID and nativeTool is required; sending neither or both is rejected. */
		environmentAlias: string;
		/** Addresses one message on one tool. Exactly one of toolID and nativeTool is required; sending neither or both is rejected. */
		slot: VoiceflowStableToolMessageSlotInput;
		/** Addresses one message on one tool. Exactly one of toolID and nativeTool is required; sending neither or both is rejected. */
		toolID?: string;
		/** Addresses one message on one tool. Exactly one of toolID and nativeTool is required; sending neither or both is rejected. */
		nativeTool?: VoiceflowStableNativeToolKeyInput;
		/** Discriminator: the model writes this message itself, guided by the examples below. */
		type: 'generative' | 'scripted';
		/** Example phrasings the model writes from. Replaces every example the slot holds today. */
		examples?: Array<VoiceflowMarkdownLikeStringInput>;
		/** The ID of an existing response in this environment — the same ID this slot reports as <slot>MessageID on a read. */
		messageID?: string;
	};
	'playbooks.create': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		name: string;
		/** A human-readable description of what the playbook does. */
		description?: string | null;
		instructions?: VoiceflowMarkdownTextInput | null;
		endTool?: VoiceflowStableEndToolInput | null;
		cardTool?: VoiceflowStableCardToolInput | null;
		buttonTool?: VoiceflowStableButtonToolInput | null;
		carouselTool?: VoiceflowStableCardToolInput | null;
		skipTurnTool?: VoiceflowAgentSkipTurnToolInput | null;
		webSearchTool?: VoiceflowStableWebSearchToolInput | null;
		callForwardTool?: VoiceflowStableCallForwardToolInput | null;
		knowledgeBaseTool?: VoiceflowStableKnowledgeBaseToolInput | null;
		settings?: VoiceflowAgentSettingsInput;
	};
	'playbooks.createMany': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		playbooks: Array<VoiceflowStablePlaybookCreateRequestV2Input>;
	};
	'playbooks.delete': {
		/** The ID of the playbook to operate on. */
		playbookID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'playbooks.deleteToolMessage': {
		/** The ID of the playbook to operate on. */
		playbookID: string;
		/** Addresses one message on one tool. Exactly one of toolID and nativeTool is required; sending neither or both is rejected. */
		projectID: string;
		/** Addresses one message on one tool. Exactly one of toolID and nativeTool is required; sending neither or both is rejected. */
		environmentAlias: string;
		/** Addresses one message on one tool. Exactly one of toolID and nativeTool is required; sending neither or both is rejected. */
		slot: VoiceflowStableToolMessageSlotInput;
		/** Addresses one message on one tool. Exactly one of toolID and nativeTool is required; sending neither or both is rejected. */
		toolID?: string;
		/** Addresses one message on one tool. Exactly one of toolID and nativeTool is required; sending neither or both is rejected. */
		nativeTool?: VoiceflowStableNativeToolKeyInput;
	};
	'playbooks.duplicate': {
		playbookID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The name of the copy. Leave it out to use the original's name with " copy" added. */
		name?: string;
	};
	'playbooks.get': {
		/** The ID of the playbook to operate on. */
		playbookID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** Instructions can be tens of thousands of lines. Leave this off and use read_instructions to page through them only when you need the text. */
		includeInstructions?: boolean;
	};
	'playbooks.getInstructions': {
		/** The ID of the playbook to operate on. */
		playbookID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The 1-based line number to start from. Clamped to the last line of the document. */
		offset?: number;
		/** The maximum number of lines to return. A page is also capped at 24,000 characters, so a page of very long lines can come back shorter than this — follow nextOffset while hasMore is true. */
		limit?: number;
	};
	'playbooks.list': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** Instructions can be tens of thousands of lines. Leave this off and use read_instructions to page through them only when you need the text. */
		includeInstructions?: boolean;
	};
	'playbooks.searchInstructions': {
		/** The ID of the playbook to operate on. */
		playbookID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** A JavaScript regular expression, evaluated against each line on its own. */
		pattern: string;
		/** Match case-insensitively. Defaults to false, like grep. */
		ignoreCase?: boolean;
		/** How many lines either side of each match to return. */
		contextLines?: number;
		/** The maximum number of matching LINES to return. The reported totals cover the whole document. */
		limit?: number;
	};
	'playbooks.update': {
		/** The ID of the playbook to operate on. */
		playbookID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		name?: string;
		settings?: VoiceflowAgentSettingsInput;
		/** A human-readable description of what the playbook does. */
		description?: string | null;
		instructions?: VoiceflowMarkdownTextInput | null;
		endTool?: VoiceflowStableEndToolInput | null;
		cardTool?: VoiceflowStableCardToolInput | null;
		buttonTool?: VoiceflowStableButtonToolInput | null;
		carouselTool?: VoiceflowStableCardToolInput | null;
		skipTurnTool?: VoiceflowAgentSkipTurnToolInput | null;
		webSearchTool?: VoiceflowStableWebSearchToolInput | null;
		callForwardTool?: VoiceflowStableCallForwardToolInput | null;
		knowledgeBaseTool?: VoiceflowStableKnowledgeBaseToolInput | null;
	};
	'playbooks.updateInstructions': {
		/** The ID of the playbook to operate on. */
		playbookID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The exact text to replace, copied verbatim from a read or search result. Matching is literal — whitespace, punctuation and case must match. Do not include the line numbers a read adds. */
		oldString: string;
		/** The text to put in its place. May be empty to delete. */
		newString: string;
		/** Replace every occurrence. When false, more than one match is an error rather than a guess. */
		replaceAll?: boolean;
	};
	'playbooks.updateToolMessage': {
		/** The ID of the playbook to operate on. */
		playbookID: string;
		/** Addresses one message on one tool. Exactly one of toolID and nativeTool is required; sending neither or both is rejected. */
		projectID: string;
		/** Addresses one message on one tool. Exactly one of toolID and nativeTool is required; sending neither or both is rejected. */
		environmentAlias: string;
		/** Addresses one message on one tool. Exactly one of toolID and nativeTool is required; sending neither or both is rejected. */
		slot: VoiceflowStableToolMessageSlotInput;
		/** Addresses one message on one tool. Exactly one of toolID and nativeTool is required; sending neither or both is rejected. */
		toolID?: string;
		/** Addresses one message on one tool. Exactly one of toolID and nativeTool is required; sending neither or both is rejected. */
		nativeTool?: VoiceflowStableNativeToolKeyInput;
		/** Discriminator: the model writes this message itself, guided by the examples below. */
		type: 'generative' | 'scripted';
		/** Example phrasings the model writes from. Replaces every example the slot holds today. */
		examples?: Array<VoiceflowMarkdownLikeStringInput>;
		/** The ID of an existing response in this environment — the same ID this slot reports as <slot>MessageID on a read. */
		messageID?: string;
	};
	'projects.create': {
		name: string;
		/** The ID of the workspace the project belongs to. */
		workspaceID: string;
		/** The channel type of the project to create. */
		type: 'webchat' | 'phone-call';
	};
	'projects.delete': {
		/** The ID of the project to operate on. */
		projectID: string;
	};
	'projects.get': {
		/** The ID of the project to operate on. */
		projectID: string;
	};
	'projects.list': {
		/** The ID of the workspace to list projects from. */
		workspaceID: string;
	};
	'projects.update': {
		/** The ID of the project to operate on. */
		projectID: string;
		name?: string;
	};
	'prompts.create': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** Defaults to "Untitled prompt", as the editor names one. */
		name?: string;
		system: VoiceflowVariableReferenceStringInput;
		settings?: VoiceflowStablePromptSettingsRequestInput;
	};
	'prompts.delete': {
		/** The ID of the prompt to operate on. */
		promptID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'prompts.get': {
		/** The ID of the prompt to operate on. */
		promptID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'prompts.getMany': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** Prompt IDs to read. Duplicates are ignored; at most 50 distinct IDs. */
		ids: Array<string>;
	};
	'prompts.update': {
		/** The ID of the prompt to operate on. */
		promptID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		name?: string;
		system?: VoiceflowVariableReferenceStringInput;
		settings?: VoiceflowStablePromptSettingsRequestInput;
	};
	'prompts.updateSettings': {
		/** The ID of the prompt to operate on. */
		promptID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		model?: VoiceflowAIModelInput;
		maxTokens?: number;
		temperature?: number;
		responseFormat?: string;
		reasoningEffort?: VoiceflowAIReasoningEffortInput;
		serviceTier?: VoiceflowAIParamsServiceTierInput;
		useStructuredOutput?: boolean;
	};
	'secrets.create': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The name of the secret. Letters, digits and underscores only, at most 64 characters — this is what a {token} in a default-value field binds to. Must be unique within the project. */
		name: string;
		/** The secret's value, written to the `main` environment's published version, the one serving live traffic. It cannot be empty. Omit it to create the secret as a placeholder with no value — a teammate can fill it in later through the Voiceflow UI or CLI. */
		defaultValue?: string;
		/** Whether the value can be revealed in the Voiceflow UI. `restricted` secrets can never be read back by anyone. */
		visibility?: VoiceflowSecretVisibilityInput;
	};
	'secrets.delete': {
		/** The ID of the secret to operate on. */
		secretID: string;
		/** The ID of the project to operate on. */
		projectID: string;
	};
	'secrets.list': {
		/** The ID of the project to operate on. */
		projectID: string;
	};
	'secrets.listOverrides': {
		/** The ID of the project to operate on. */
		projectID: string;
	};
	'secrets.setValue': {
		/** The ID of the secret to operate on. */
		secretID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The secret value to store. Write-only — it can never be read back through this API. */
		value: string;
		/** The alias of the environment to write (e.g. `staging`). Without it the value goes to the `main` environment. Requires `versionVariant`. */
		environmentAlias?: string;
		/** Which version of the environment to write: `published`, the version serving live traffic, or `draft`, the one used when testing. Required with `environmentAlias`. Without `environmentAlias` it defaults to `published`, and `draft` writes the `main` environment's draft version; a project with no… */
		versionVariant?: VoiceflowVersionVariantInput;
	};
	'testChecks.create': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** Identifies a check that judges the agent's response text against expected criteria. */
		type: 'response' | 'routing' | 'tool';
		/** The ID of the turn this check belongs to. */
		turnID: string;
		payload:
			| VoiceflowResponseSimulationTurnTestPayloadInput
			| {
					/** The routing target to check against, paired with shouldRoute. Null when asserting no routing at all. */
					routeTo: {
						/** The ID of the playbook or workflow the check routes against. */
						resourceID: string;
						/** Whether resourceID is a playbook or a workflow. */
						resourceType: 'playbook' | 'workflow';
					} | null;
					shouldRoute: boolean;
			  }
			| VoiceflowToolSimulationTurnTestPayloadInput;
	};
	'testChecks.createMany': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The ID of the turn to attach these checks to. */
		turnID: string;
		checks: Array<
			| {
					/** Identifies a check that judges the agent's response text against expected criteria. */
					type: 'response';
					payload: VoiceflowResponseSimulationTurnTestPayloadInput;
			  }
			| {
					/** Identifies a check that verifies whether the agent routed to a specific playbook or workflow. */
					type: 'routing';
					payload: {
						/** The routing target to check against, paired with shouldRoute. Null when asserting no routing at all. */
						routeTo: {
							/** The ID of the playbook or workflow the check routes against. */
							resourceID: string;
							/** Whether resourceID is a playbook or a workflow. */
							resourceType: 'playbook' | 'workflow';
						} | null;
						shouldRoute: boolean;
					};
			  }
			| {
					/** Identifies a check that verifies whether the agent called a specific tool. */
					type: 'tool';
					payload: VoiceflowToolSimulationTurnTestPayloadInput;
			  }
		>;
	};
	'testChecks.delete': {
		/** The ID of the test check to operate on. */
		checkID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'testChecks.get': {
		/** The ID of the test check to operate on. */
		checkID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'testChecks.list': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The ID of the turn whose checks to list. */
		turnID: string;
	};
	'testChecks.update': {
		/** The ID of the test check to operate on. */
		checkID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** Identifies a check that judges the agent's response text against expected criteria. */
		type: 'response' | 'routing' | 'tool';
		payload?:
			| VoiceflowResponseSimulationTurnTestPayloadInput
			| {
					/** The routing target to check against, paired with shouldRoute. Null when asserting no routing at all. */
					routeTo: {
						/** The ID of the playbook or workflow the check routes against. */
						resourceID: string;
						/** Whether resourceID is a playbook or a workflow. */
						resourceType: 'playbook' | 'workflow';
					} | null;
					shouldRoute: boolean;
			  }
			| VoiceflowToolSimulationTurnTestPayloadInput;
	};
	'testRuns.cancel': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The IDs of the runs to cancel. */
		runIDs: Array<string>;
	};
	'testRuns.create': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The ID of the test to run. */
		testID: string;
	};
	'testRuns.createMany': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The IDs of the tests to run, one run created per test. */
		testIDs: Array<string>;
	};
	'testRuns.get': {
		/** The ID of the test run to operate on. */
		runID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'testRuns.queryLogs': {
		/** The ID of the test run to operate on. */
		runID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** Keep only entries of these kinds. Omit to keep every kind. */
		kinds?: Array<VoiceflowStableLogEntryKindInput>;
		/** Keep only entries at these levels, for example ["fatal", "error", "warn"] for what went wrong. */
		levels?: Array<VoiceflowStableLogLevelInput>;
		/** Keep only debug entries of these kinds. Setting it leaves out every entry that is not a debug log. */
		debugKinds?: Array<VoiceflowStableLogDebugKindInput>;
		/** Keep only entries of these turns. Turn 0 holds anything logged before the first input. */
		turns?: Array<number>;
		/** Keep only entries whose message or recorded data contains this text, ignoring case. It is plain text, not a regular expression. Separate alternatives with |, as in "timeout|denied", to keep entries that contain any of them. */
		search?: string;
		detail?: VoiceflowStableLogDetailInput;
		/** The most entries to return in one page. */
		limit?: number;
		/** How many matching entries to skip, for paging. */
		offset?: number;
		order?: VoiceflowStableLogOrderInput;
	};
	'testRuns.search': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The maximum number of results to return, used for pagination. */
		take?: number;
		/** The number of results to skip, used for pagination. */
		skip?: number;
		/** Restrict results to runs of this test. Omit to search across all tests. */
		testID?: string;
	};
	'testRuns.wait': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The runs to wait for: the IDs create_run or create_many_runs returned (each run's `id`, not its `testID`). */
		runIDs: Array<string>;
		/** How long to wait at most, in seconds: 45 by default, 120 at most. */
		timeoutSeconds?: number;
	};
	'testTurns.create': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** Identifies a turn that sends a scripted user message. */
		type: 'user' | 'agent' | 'simulation';
		/** The ID of the test this turn belongs to. */
		testID: string;
		payload:
			| {
					response: string;
					variableStates: string | Array<VoiceflowPersonaItemInput>;
			  }
			| {
					/** Whether the checks must pass in checkOrder rather than in any order. */
					sequential: boolean;
			  }
			| {
					scenario: string;
					maxTurns: number;
					variableStates: string | Array<VoiceflowPersonaItemInput>;
					successCriteria: string;
			  };
	};
	'testTurns.createMany': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The ID of the test to attach these turns to. */
		testID: string;
		turns: Array<
			| {
					/** Identifies a turn that sends a scripted user message. */
					type: 'user';
					payload: {
						response: string;
						variableStates: string | Array<VoiceflowPersonaItemInput>;
					};
			  }
			| {
					/** Identifies a turn that asserts on the agent's behavior via its attached checks. */
					type: 'agent';
					payload: {
						/** Whether the checks must pass in checkOrder rather than in any order. */
						sequential: boolean;
					};
			  }
			| {
					/** Identifies a turn that hands off to an LLM-driven persona conversation. */
					type: 'simulation';
					payload: {
						scenario: string;
						maxTurns: number;
						variableStates: string | Array<VoiceflowPersonaItemInput>;
						successCriteria: string;
					};
			  }
		>;
	};
	'testTurns.delete': {
		/** The ID of the test turn to operate on. */
		turnID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'testTurns.get': {
		/** The ID of the test turn to operate on. */
		turnID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'testTurns.list': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The ID of the test whose turns to list. */
		testID: string;
	};
	'testTurns.update': {
		/** The ID of the test turn to operate on. */
		turnID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** Identifies a turn that sends a scripted user message. */
		type: 'user' | 'agent' | 'simulation';
		payload?:
			| {
					response: string;
					variableStates: string | Array<VoiceflowPersonaItemInput>;
			  }
			| {
					/** Whether the checks must pass in checkOrder rather than in any order. */
					sequential: boolean;
			  }
			| {
					scenario: string;
					maxTurns: number;
					variableStates: string | Array<VoiceflowPersonaItemInput>;
					successCriteria: string;
			  };
		/** The IDs of the turn's checks, in evaluation order. */
		checkOrder?: Array<string>;
	};
	'tests.create': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		name: string;
		settings?: VoiceflowSimulationSettingsInput;
	};
	'tests.createMany': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		tests: Array<VoiceflowStableTestCreateRequestInput>;
	};
	'tests.delete': {
		/** The ID of the test to operate on. */
		testID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'tests.get': {
		/** The ID of the test to operate on. */
		testID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'tests.list': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'tests.update': {
		/** The ID of the test to operate on. */
		testID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		name?: string;
		settings?: VoiceflowSimulationSettingsInput;
		/** The IDs of the test's turns, in execution order. */
		turnOrder?: Array<string>;
	};
	'tools.create': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		description?: string | null;
		target: VoiceflowStableToolTargetInput;
		messages?: VoiceflowStableToolMessagesInput | null;
		/** A map of tool input names to the variables or entities whose values are captured into them. */
		captureInputVariables?: Record<
			string,
			VoiceflowAgentToolCaptureInputVariableInput
		> | null;
		/** The sound played while the tool runs, as the editor sets it, or null for none. */
		toolSound?: VoiceflowToolNodeDataToolSoundInput | null;
		/** When enabled, the tool runs in the background without blocking the conversation. */
		asyncExecution?: boolean;
		inputVariables?:
			| Record<
					string,
					{
						description?: string | null;
						defaultValue?: VoiceflowDefaultValueStringInput | null;
						apiToolInputVariableID: string;
						captureType?: VoiceflowToolNodeCaptureTypeInput;
						/** Whether the agent must supply a value for this input. Omit it and the API infers: false when defaultValue holds a secret reference (the secret is injected and the model is never asked for it), true otherwise. Sending true together with a secret defaultValue is rejected. */
						required?: boolean;
					}
			  >
			| Record<
					string,
					{
						description?: string | null;
						defaultValue?: VoiceflowDefaultValueStringInput | null;
						functionInputVariableID: string;
						captureType?: VoiceflowToolNodeCaptureTypeInput;
						/** Whether the agent must supply a value for this input. Omit it and the API infers: false when defaultValue holds a secret reference (the secret is injected and the model is never asked for it), true otherwise. Sending true together with a secret defaultValue is rejected. */
						required?: boolean;
					}
			  >
			| Record<
					string,
					{
						description?: string | null;
						defaultValue?: VoiceflowDefaultValueStringInput | null;
						mcpIntegrationVariableName: string;
						captureType?: VoiceflowToolNodeCaptureTypeInput;
						/** Whether the agent must supply a value for this input. Omit it and the API infers: false when defaultValue holds a secret reference (the secret is injected and the model is never asked for it), true otherwise. Sending true together with a secret defaultValue is rejected. */
						required?: boolean;
					}
			  >
			| Record<
					string,
					{
						description?: string | null;
						defaultValue?: VoiceflowDefaultValueStringInput | null;
						integrationToolVariableName: string;
						captureType?: VoiceflowToolNodeCaptureTypeInput;
						/** Whether the agent must supply a value for this input. Omit it and the API infers: false when defaultValue holds a secret reference (the secret is injected and the model is never asked for it), true otherwise. Sending true together with a secret defaultValue is rejected. */
						required?: boolean;
					}
			  >;
		captureResponse?:
			| Record<string, VoiceflowToolNodeDataAPICaptureResponseInput>
			| Record<string, VoiceflowToolNodeDataFunctionCaptureResponseInput>
			| Record<string, VoiceflowToolNodeDataMcpIntegrationCaptureResponseInput>
			| Record<string, VoiceflowToolNodeDataIntegrationCaptureResponseInput>;
		/** Discriminator indicating this tool executes a saved API request. */
		type: 'api' | 'function' | 'mcp' | 'integration' | 'workflow';
		/** The ID of the API resource this tool executes. */
		apiToolID?: string;
		/** The ID of the function resource this tool executes. */
		functionID?: string;
		/** The ID of the MCP tool resource this tool calls. */
		mcpToolID?: string;
		/** The refined schema of nested inputs the editor stores for some integrations, keyed by input. Copy it as read; null when there is none. */
		extendedInputVariables?: Record<
			string,
			VoiceflowToolExtendedInputVariableInput
		> | null;
		/** The ID of the integration tool resource this tool calls. */
		integrationToolID?: string;
		/** The workflow to attach, from voiceflow_workflow.list. */
		workflowID?: string;
		/** The variables or entities the model must fill when it calls the tool. Leave it out for none. */
		requiredVariables?: Array<VoiceflowStableRequiredVariableInputInput>;
	};
	'tools.createMany': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** Discriminator indicating that API tools are being created. */
		type: 'api' | 'function' | 'mcp' | 'integration';
		target: VoiceflowStableToolTargetInput;
		tools:
			| Array<{
					/** A description of what the tool does, used by the agent to decide when to call it. */
					description?: string | null;
					messages?: VoiceflowStableToolMessagesInput | null;
					/** A map of tool input names to the variables or entities whose values are captured into them. */
					captureInputVariables?: Record<
						string,
						VoiceflowAgentToolCaptureInputVariableInput
					> | null;
					/** The sound played while the tool runs, as the editor sets it, or null for none. */
					toolSound?: VoiceflowToolNodeDataToolSoundInput | null;
					/** When enabled, the tool runs in the background without blocking the conversation. */
					asyncExecution?: boolean;
					inputVariables?: Record<
						string,
						{
							description?: string | null;
							defaultValue?: VoiceflowDefaultValueStringInput | null;
							apiToolInputVariableID: string;
							captureType?: VoiceflowToolNodeCaptureTypeInput;
							/** Whether the agent must supply a value for this input. Omit it and the API infers: false when defaultValue holds a secret reference (the secret is injected and the model is never asked for it), true otherwise. Sending true together with a secret defaultValue is rejected. */
							required?: boolean;
						}
					>;
					/** A map of variable names to the parts of the tool response captured into them. */
					captureResponse?: Record<
						string,
						VoiceflowToolNodeDataAPICaptureResponseInput
					>;
					/** The ID of the API resource this tool executes. */
					apiToolID: string;
			  }>
			| Array<{
					/** A description of what the tool does, used by the agent to decide when to call it. */
					description?: string | null;
					messages?: VoiceflowStableToolMessagesInput | null;
					/** A map of tool input names to the variables or entities whose values are captured into them. */
					captureInputVariables?: Record<
						string,
						VoiceflowAgentToolCaptureInputVariableInput
					> | null;
					/** The sound played while the tool runs, as the editor sets it, or null for none. */
					toolSound?: VoiceflowToolNodeDataToolSoundInput | null;
					/** When enabled, the tool runs in the background without blocking the conversation. */
					asyncExecution?: boolean;
					inputVariables?: Record<
						string,
						{
							description?: string | null;
							defaultValue?: VoiceflowDefaultValueStringInput | null;
							functionInputVariableID: string;
							captureType?: VoiceflowToolNodeCaptureTypeInput;
							/** Whether the agent must supply a value for this input. Omit it and the API infers: false when defaultValue holds a secret reference (the secret is injected and the model is never asked for it), true otherwise. Sending true together with a secret defaultValue is rejected. */
							required?: boolean;
						}
					>;
					/** A map of variable names to the parts of the tool response captured into them. */
					captureResponse?: Record<
						string,
						VoiceflowToolNodeDataFunctionCaptureResponseInput
					>;
					/** The ID of the function resource this tool executes. */
					functionID: string;
			  }>
			| Array<{
					/** A description of what the tool does, used by the agent to decide when to call it. */
					description?: string | null;
					messages?: VoiceflowStableToolMessagesInput | null;
					/** A map of tool input names to the variables or entities whose values are captured into them. */
					captureInputVariables?: Record<
						string,
						VoiceflowAgentToolCaptureInputVariableInput
					> | null;
					/** The sound played while the tool runs, as the editor sets it, or null for none. */
					toolSound?: VoiceflowToolNodeDataToolSoundInput | null;
					inputVariables?: Record<
						string,
						{
							description?: string | null;
							defaultValue?: VoiceflowDefaultValueStringInput | null;
							mcpIntegrationVariableName: string;
							captureType?: VoiceflowToolNodeCaptureTypeInput;
							/** Whether the agent must supply a value for this input. Omit it and the API infers: false when defaultValue holds a secret reference (the secret is injected and the model is never asked for it), true otherwise. Sending true together with a secret defaultValue is rejected. */
							required?: boolean;
						}
					>;
					/** A map of variable names to the parts of the tool response captured into them. */
					captureResponse?: Record<
						string,
						VoiceflowToolNodeDataMcpIntegrationCaptureResponseInput
					>;
					/** The ID of the MCP tool resource this tool calls. */
					mcpToolID: string;
			  }>
			| Array<{
					/** A description of what the tool does, used by the agent to decide when to call it. */
					description?: string | null;
					messages?: VoiceflowStableToolMessagesInput | null;
					/** A map of tool input names to the variables or entities whose values are captured into them. */
					captureInputVariables?: Record<
						string,
						VoiceflowAgentToolCaptureInputVariableInput
					> | null;
					/** The sound played while the tool runs, as the editor sets it, or null for none. */
					toolSound?: VoiceflowToolNodeDataToolSoundInput | null;
					inputVariables?: Record<
						string,
						{
							description?: string | null;
							defaultValue?: VoiceflowDefaultValueStringInput | null;
							integrationToolVariableName: string;
							captureType?: VoiceflowToolNodeCaptureTypeInput;
							/** Whether the agent must supply a value for this input. Omit it and the API infers: false when defaultValue holds a secret reference (the secret is injected and the model is never asked for it), true otherwise. Sending true together with a secret defaultValue is rejected. */
							required?: boolean;
						}
					>;
					/** A map of variable names to the parts of the tool response captured into them. */
					captureResponse?: Record<
						string,
						VoiceflowToolNodeDataIntegrationCaptureResponseInput
					>;
					/** The refined schema of nested inputs the editor stores for some integrations, keyed by input. Copy it as read; null when there is none. */
					extendedInputVariables?: Record<
						string,
						VoiceflowToolExtendedInputVariableInput
					> | null;
					/** The ID of the integration tool resource this tool calls. */
					integrationToolID: string;
			  }>;
	};
	'tools.delete': {
		/** The ID of the tool to operate on. */
		toolID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The type of the tool to delete. `workflow` removes a workflow tool; the workflow stays. */
		type: 'api' | 'mcp' | 'function' | 'integration' | 'workflow';
	};
	'tools.get': {
		/** The ID of the tool to operate on. */
		toolID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The type of the tool to fetch. */
		type: 'api' | 'mcp' | 'function' | 'integration' | 'workflow';
	};
	'tools.list': {
		/** Target the agent. Cannot be used with playbookID. */
		global?: boolean;
		/** Target a specific playbook. Cannot be used with global. */
		playbookID?: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** When provided, only tools of this type are returned. `workflow` returns the workflow tools. */
		type?: 'api' | 'mcp' | 'function' | 'integration' | 'workflow';
	};
	'tools.move': {
		toolID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The type of the tool to move. `workflow` is refused: a workflow tool stays on the agent. */
		type: 'api' | 'mcp' | 'function' | 'integration' | 'workflow';
		target: VoiceflowStableToolTargetInput;
	};
	'tools.update': {
		/** The ID of the tool to operate on. */
		toolID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** A description of what the tool does, used by the agent to decide when to call it. */
		description?: string | null;
		messages?: VoiceflowStableToolMessagesInput | null;
		/** The sound played while the tool runs. Replaces the stored one; null removes it; leave it out to keep it. */
		toolSound?: VoiceflowToolNodeDataToolSoundInput | null;
		/** A map of tool input names to the variables or entities whose values are captured into them. Merged into the stored map by key: an entry you send replaces that entry, an entry you leave out stays, and an entry sent as null is removed. Null for the whole map removes every entry. */
		captureInputVariables?: Record<
			string,
			VoiceflowAgentToolCaptureInputVariableInput | null
		> | null;
		/** Discriminator indicating this tool executes a saved API request. */
		type: 'api' | 'function' | 'mcp' | 'integration';
		/** When enabled, the tool runs in the background without blocking the conversation. */
		asyncExecution?: boolean;
		inputVariables?:
			| Record<
					string,
					{
						description?: string | null;
						defaultValue?: VoiceflowDefaultValueStringInput | null;
						apiToolInputVariableID: string;
						captureType?: VoiceflowToolNodeCaptureTypeInput;
						/** Whether the agent must supply a value for this input. Omit it and the API infers: false when defaultValue holds a secret reference (the secret is injected and the model is never asked for it), true otherwise. Sending true together with a secret defaultValue is rejected. */
						required?: boolean;
					} | null
			  >
			| Record<
					string,
					{
						description?: string | null;
						defaultValue?: VoiceflowDefaultValueStringInput | null;
						functionInputVariableID: string;
						captureType?: VoiceflowToolNodeCaptureTypeInput;
						/** Whether the agent must supply a value for this input. Omit it and the API infers: false when defaultValue holds a secret reference (the secret is injected and the model is never asked for it), true otherwise. Sending true together with a secret defaultValue is rejected. */
						required?: boolean;
					} | null
			  >
			| Record<
					string,
					{
						description?: string | null;
						defaultValue?: VoiceflowDefaultValueStringInput | null;
						mcpIntegrationVariableName: string;
						captureType?: VoiceflowToolNodeCaptureTypeInput;
						/** Whether the agent must supply a value for this input. Omit it and the API infers: false when defaultValue holds a secret reference (the secret is injected and the model is never asked for it), true otherwise. Sending true together with a secret defaultValue is rejected. */
						required?: boolean;
					} | null
			  >
			| Record<
					string,
					{
						description?: string | null;
						defaultValue?: VoiceflowDefaultValueStringInput | null;
						integrationToolVariableName: string;
						captureType?: VoiceflowToolNodeCaptureTypeInput;
						/** Whether the agent must supply a value for this input. Omit it and the API infers: false when defaultValue holds a secret reference (the secret is injected and the model is never asked for it), true otherwise. Sending true together with a secret defaultValue is rejected. */
						required?: boolean;
					} | null
			  >;
		captureResponse?:
			| Record<string, VoiceflowToolNodeDataAPICaptureResponseInput | null>
			| Record<string, VoiceflowToolNodeDataFunctionCaptureResponseInput | null>
			| Record<
					string,
					VoiceflowToolNodeDataMcpIntegrationCaptureResponseInput | null
			  >
			| Record<
					string,
					VoiceflowToolNodeDataIntegrationCaptureResponseInput | null
			  >;
		/** Replaces the stored map whole; null removes it; leave it out to keep it. */
		extendedInputVariables?: Record<
			string,
			VoiceflowToolExtendedInputVariableInput
		> | null;
	};
	'transcriptProperties.create': {
		/** The ID of the project to operate on. */
		projectID: string;
		name: string;
		/** The type of value the property holds. */
		type: 'boolean' | 'number' | 'string';
	};
	'transcriptProperties.delete': {
		/** The ID of the transcript property to operate on. */
		propertyID: string;
		/** The ID of the project to operate on. */
		projectID: string;
	};
	'transcriptProperties.get': {
		/** The ID of the transcript property to operate on. */
		propertyID: string;
		/** The ID of the project to operate on. */
		projectID: string;
	};
	'transcriptProperties.list': {
		/** The ID of the project to operate on. */
		projectID: string;
	};
	'transcriptProperties.setValue': {
		/** The ID of the transcript property to operate on. */
		propertyID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The value to set for the property on the transcript. */
		value: string;
		/** The ID of the transcript to set the property value on. */
		transcriptID: string;
		/** Additional structured data to record alongside the value. Omit or pass `null` to record none. */
		metadata?: Record<string, VoiceflowJsonValue> | null;
	};
	'transcriptProperties.update': {
		/** The ID of the transcript property to operate on. */
		propertyID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		name?: string;
	};
	'transcripts.get': {
		transcriptID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** `summary` (default): the turns, the tool calls and a turn count. `formatted`: every turn with the debug traces and the first system prompt of each agent. `logs`: the raw log entries, which can be very large. */
		format?: 'summary' | 'formatted' | 'logs';
		/** Only with `format: "logs"`. When enabled, only `text`, `speak` and `live-agent-handoff` traces are returned. */
		filterConversation?: boolean;
		/** Only with `format: "logs"`. Additional trace types to return when `filterConversation` is enabled. */
		customTraceTypes?: string | Array<string>;
	};
	'transcripts.grep': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** Regex (case-insensitive) or plain text to find in the dialogue. A pattern may hold one open quantifier (*, +, ?, {n,} or {n,m}), no backreference and no alternation inside a group. Use exact counts such as \d{3}, or put the alternation at the top level: refund|return. Any other pattern runs as… */
		pattern: string;
		/** Transcripts to scan. Leave it out to scan the newest transcripts in the date range. */
		transcriptIDs?: Array<string>;
		/** Lower bound when no transcriptIDs are given: a day or a timestamp. */
		startDate?: string;
		/** Upper bound when no transcriptIDs are given: a day or a timestamp. */
		endDate?: string;
		/** Only transcripts from this environment, when no transcriptIDs are given. */
		environmentAlias?: string;
		/** How many transcripts to scan at most, 1 to 60. */
		limit?: number;
	};
	'transcripts.listFiles': {
		/** The ID of the transcript to operate on. */
		transcriptID: string;
		/** The ID of the project to operate on. */
		projectID: string;
	};
	'transcripts.queryLogs': {
		/** The ID of the transcript to operate on. */
		transcriptID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** Keep only entries of these kinds. Omit to keep every kind. */
		kinds?: Array<VoiceflowStableLogEntryKindInput>;
		/** Keep only entries at these levels, for example ["fatal", "error", "warn"] for what went wrong. */
		levels?: Array<VoiceflowStableLogLevelInput>;
		/** Keep only debug entries of these kinds. Setting it leaves out every entry that is not a debug log. */
		debugKinds?: Array<VoiceflowStableLogDebugKindInput>;
		/** Keep only entries of these turns. Turn 0 holds anything logged before the first input. */
		turns?: Array<number>;
		/** Keep only entries whose message or recorded data contains this text, ignoring case. It is plain text, not a regular expression. Separate alternatives with |, as in "timeout|denied", to keep entries that contain any of them. */
		search?: string;
		detail?: VoiceflowStableLogDetailInput;
		/** The most entries to return in one page. */
		limit?: number;
		/** How many matching entries to skip, for paging. */
		offset?: number;
		order?: VoiceflowStableLogOrderInput;
	};
	'transcripts.search': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** Page size, 1 to 50. There is no `limit`. Page with `skip` while `hasMore` is true. */
		take?: number;
		/** The number of results to skip, used for pagination. */
		skip?: number;
		/** Only transcripts created at or after this day (`2026-06-01`, from 00:00 UTC) or ISO 8601 timestamp. */
		startDate?: string;
		/** Only transcripts created at or before this day (`2026-06-30`, to 23:59:59.999 UTC) or ISO 8601 timestamp. */
		endDate?: string;
		/** When provided, only transcripts from the draft or published version of the environment are returned. `published` covers the current release and every past release. Applies within a single environment; the main environment is used when `environmentAlias` is omitted. */
		version?: 'draft' | 'published';
		filters?: VoiceflowTranscriptFilterArrayInput;
		/** When provided, only transcripts from this conversation session are returned. */
		sessionID?: string;
		/** When provided, only transcripts from the environment with this alias are returned. */
		environmentAlias?: string;
		/** When provided, only transcripts from the release with this exact name (e.g. `V1.02`) are returned, as listed in the `releases` of the environment. When several releases share the name, transcripts from all of them are returned. Applies within a single environment; the main environment is used… */
		releaseName?: string;
	};
	'variables.create': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The name of the variable. Letters, digits and underscores only, at most 64 characters — this is what a {token} in a text field binds to. Must not already be used by a variable or an entity in this environment. When updating, omit this field unless you are renaming: a variable stored before this… */
		name: string;
		/** The display color of the variable in the Voiceflow editor, as a hex code from the editor's color picker. Use #515A63 (the editor's default) unless the user asks for a color; otherwise pick the closest of #5B9FD7, #CB627B, #56B365, #DC8879, #9A63BC. Do not invent other hex codes. */
		color: string;
		/** A short description of what the variable stores. */
		description?: string | null;
		/** The initial value of the variable at the start of a conversation. */
		defaultValue?: string | null;
	};
	'variables.createMany': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		variables: Array<VoiceflowStableVariableCreateRequestV2Input>;
	};
	'variables.delete': {
		/** The ID of the variable to operate on. */
		variableID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'variables.get': {
		/** The ID of the variable to operate on. */
		variableID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'variables.list': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'variables.update': {
		/** The ID of the variable to operate on. */
		variableID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The name of the variable. Letters, digits and underscores only, at most 64 characters — this is what a {token} in a text field binds to. Must not already be used by a variable or an entity in this environment. When updating, omit this field unless you are renaming: a variable stored before this… */
		name?: string;
		/** The display color of the variable in the Voiceflow editor, as a hex code from the editor's color picker. Use #515A63 (the editor's default) unless the user asks for a color; otherwise pick the closest of #5B9FD7, #CB627B, #56B365, #DC8879, #9A63BC. Do not invent other hex codes. */
		color?: string;
		/** A short description of what the variable stores. */
		description?: string | null;
		/** The initial value of the variable at the start of a conversation. */
		defaultValue?: string | null;
	};
	'widget.get': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'widget.getSnippet': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** Pins the embed to one version of the environment: `draft`, the version used when testing, or `published`, the version serving live traffic. Omit it to pin the snippet to `published`. */
		version?: 'draft' | 'published';
	};
	'widget.update': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** Switches the embed between the text `chat` surface and the click-to-call `voice` surface. The surface you switch away from is kept as it was, so switching back later restores it. */
		type?: VoiceflowWidgetSettingsWidgetTypeInput;
		/** Chat-surface fields to change, merged one level deep into the stored `chat` block: what you send replaces its stored counterpart and everything else is kept. A nested object (`banner`, `headerImage`, `disclaimer`, `csat`, …) replaces the stored one outright, so send it complete.… */
		chat?: {
			renderMode?: VoiceflowWidgetSettingsChatRenderModeInput;
			headerImage?: VoiceflowWidgetSettingsChatSettingsHeaderImageInput;
			agentImage?: VoiceflowWidgetSettingsChatSettingsAgentImageInput;
			banner?: VoiceflowWidgetSettingsChatSettingsBannerInput;
			placeholderText?: string;
			disclaimer?: VoiceflowWidgetSettingsChatDisclaimerInput;
			aiDisclaimer?: VoiceflowWidgetSettingsChatSettingsAIDisclaimerInput;
			handoffToAgentImageURL?: string | null;
			streamingDisabled?: boolean;
			responseLoader?: VoiceflowWidgetSettingsChatSettingsResponseLoaderInput;
			voiceInput?: boolean;
			voiceOutput?: boolean;
			voiceOutputMuted?: boolean;
			voiceMode?: boolean;
			notificationSound?: boolean;
			fileUpload?: VoiceflowWidgetSettingsChatSettingsFileUploadInput;
			csat?: VoiceflowWidgetSettingsChatSettingsCSATInput;
		};
		/** Voice-surface fields to change, merged one level deep into the stored `voice` block. `content` is a nested object: it replaces the stored one outright, so send every line of call-screen copy, not just the one you are changing. */
		voice?: {
			renderMode?: VoiceflowWidgetSettingsVoiceRenderModeInput;
			content?: VoiceflowWidgetSettingsVoiceSettingsContentInput;
		};
		/** Shared-chrome fields to change, merged one level deep into the stored `common` block. A nested object (`launcher`, `footerLink`) replaces the stored one outright, so send it complete. `primaryColor` is the exception and merges too: send `color` on its own to recolor the widget and the shade… */
		common?: {
			sideSpacing?: string;
			bottomSpacing?: string;
			width?: string;
			position?: VoiceflowWidgetSettingsWidgetPositionInput;
			fontFamily?: string;
			primaryColor?: {
				/** The brand color, as 3- or 6-digit hex. Sent on its own it also regenerates `palette` from itself, which is the only way to recolor the widget without the Webchat Premium entitlement. */
				color?: string;
				/** The ten shades derived from `color`, keyed `50` through `900`. Send it to override the generated shades — that is the part which needs the Webchat Premium entitlement. Omit it to have it regenerated from `color`. */
				palette?: VoiceflowWidgetSettingsColorPaletteInput;
			};
			poweredBy?: boolean;
			launcher?: VoiceflowWidgetSettingsCommonSettingsLauncherInput;
			footerLink?: VoiceflowWidgetSettingsCommonSettingsFooterLinkInput;
			persistence?: VoiceflowWidgetSettingsChatPersistenceInput;
			featureFlags?: VoiceflowWidgetSettingsCommonSettingsFeatureFlagsInput;
		};
		/** Replaces the stored security block in full — unlike the other blocks it has no partial form. Requires a plan entitlement: without one the whole request is refused with 403 and nothing is written, including the other fields sent alongside it. */
		security?: VoiceflowWidgetSettingsSecuritySettingsInput;
	};
	'workflows.addActions': {
		/** The ID of the workflow to operate on. */
		workflowID: string;
		/** The ID of the step to operate on. */
		stepID: string;
		/** The port to operate on: next, fail, else, no-reply, or the ID of a branch. */
		portKey: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** 1 to 10 actions to add, in run order. */
		actions: Array<VoiceflowStableWorkflowPortActionInputInput>;
		/** Add them after this action. Leave out afterActionID and atStart to add them at the end, before an action that ends the path. */
		afterActionID?: string;
		/** Add them before every other action on this exit. */
		atStart?: true;
		/** The IDs in this exit's actions from your last read, in order. Send [] when it has none. */
		expectedActions: Array<string>;
		/** The block the path goes to after the actions. Leave it out to keep the current one. Send null to clear it. */
		to?: string | null;
	};
	'workflows.addBlocks': {
		/** The ID of the workflow to add the blocks to. */
		workflowID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The new blocks. A step's links and a branch's to name a block key from this call or an existing block ID. */
		blocks: Array<VoiceflowStableWorkflowSeedBlockInput>;
		/** Existing ports to link to new blocks in the same call, with the same checks as voiceflow_workflow.link. */
		from?: Array<{
			/** The step that owns the port, or entry.stepID for the Start. */
			stepID: string;
			/** The port key: next, else, fail, no-reply, conversation-turn, or a branch or path ID. */
			port: string;
			/** The key of a block in this call. */
			to: VoiceflowStableWorkflowSeedKeyInput;
		}>;
		/** Place the new blocks to the right of this block. Without it, they go right of the block of the first from step, or right of the right-most block. */
		placement?: {
			afterBlockID: string;
		};
	};
	'workflows.addBranch': {
		/** The ID of the workflow to operate on. */
		workflowID: string;
		/** The ID of the step to operate on. */
		stepID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		label?: string | null | VoiceflowVariableReferenceStringInput | string;
		matchAll?: boolean;
		assertions?: Array<{
			/** The assertion's ID. Send the id a read returned to keep it; leave it out for a new assertion. */
			id?: string;
			lhs: {
				variableID: string | null;
				/** A property path inside the variable, as stored: .status compares {order.status}, [0] the first item. A path without a leading dot or bracket gets a dot. */
				path?: string | null;
			};
			operation?: VoiceflowConditionOperationInput;
			rhs: VoiceflowVariableReferenceStringInput;
		}>;
		/** The block this branch leads to. In create, a block key from this request; in add_blocks, a block key from this request or an existing block ID; everywhere else, an existing block ID. */
		to?: string;
		kind: 'condition' | 'buttons' | 'card' | 'carousel' | 'code' | 'crew';
		url?: VoiceflowVariableReferenceStringInput | null;
		/** The card the new button goes on. */
		cardID?: string;
		name?: string;
		description?: string | null;
		requiredVariables?: Array<{
			description?: string | null;
			variableOrEntityID: string | null;
		}>;
		/** One message per slot. null clears the slot; a slot you leave out keeps its message. */
		messages?: {
			execution?: VoiceflowStableToolMessageRequestInput | null;
			failure?: VoiceflowStableToolMessageRequestInput | null;
			delay?: VoiceflowStableToolMessageRequestInput | null;
			completion?: VoiceflowStableToolMessageRequestInput | null;
		};
		delayMessageSeconds?: number | null;
	};
	'workflows.arrangeBlocks': {
		/** The ID of the workflow whose blocks to arrange. */
		workflowID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** Move only these blocks, as a group laid out by the links between them. Leave it out to arrange every block from the Start. */
		blockIDs?: Array<string>;
	};
	'workflows.create': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		name: string;
		description?: string | null;
		folderID?: string | null;
		entry?: VoiceflowStableWorkflowSeedKeyInput;
		blocks?: Array<VoiceflowStableWorkflowSeedBlockInput>;
	};
	'workflows.createBlock': {
		/** The ID of the workflow to operate on. */
		workflowID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		name: string;
		color?: string;
		/** Place the new block to the right of this block. Without it, the block goes next to the block of from.stepID, or right of the right-most block. */
		placement?: {
			afterBlockID: string;
		};
		/** Also link this port to the new block in the same call, with the same checks as voiceflow_workflow.link. */
		from?: {
			stepID: string;
			port: string;
		};
		steps: Array<VoiceflowStableWorkflowStepInputInput>;
	};
	'workflows.delete': {
		/** The ID of the workflow to operate on. */
		workflowID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'workflows.deleteBlock': {
		/** The ID of the workflow to operate on. */
		workflowID: string;
		/** The ID of the block to operate on. */
		blockID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The block's step IDs exactly as your last read returned them, in order, as an array: ["m1", "e1"]. For an action, the action IDs of its exit. If they changed, nothing is written. */
		expectedSteps: Array<string>;
	};
	'workflows.deleteBranch': {
		/** The ID of the workflow to operate on. */
		workflowID: string;
		/** The ID of the step to operate on. */
		stepID: string;
		/** The ID of the branch to operate on. */
		branchID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'workflows.deleteStep': {
		/** The ID of the workflow to operate on. */
		workflowID: string;
		/** The ID of the step to operate on. */
		stepID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The block's step IDs exactly as your last read returned them, in order, as an array: ["m1", "e1"]. For an action, the action IDs of its exit. If they changed, nothing is written. */
		expectedSteps: Array<string>;
	};
	'workflows.duplicate': {
		/** The ID of the workflow to copy. */
		workflowID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The name of the copy. */
		name: string;
	};
	'workflows.get': {
		/** The ID of the workflow to operate on. */
		workflowID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The truncated.nextCursor of the previous page. Leave it out for the first page. Pages are counted on the workflow as it is at each call, so an edit between pages can repeat or skip a block. */
		cursor?: string;
	};
	'workflows.getRaw': {
		/** The ID of the workflow to read. */
		workflowID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** Read only these blocks, or the Start step ID, with their steps and the actions on their exits, as an array: ["blk_1", "blk_2"]. Leave it out to read every node. */
		blockIDs?: Array<string>;
	};
	'workflows.getStep': {
		/** The ID of the workflow to operate on. */
		workflowID: string;
		/** The ID of the step to operate on. */
		stepID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'workflows.insertStep': {
		/** The ID of the workflow to operate on. */
		workflowID: string;
		/** The ID of the block to operate on. */
		blockID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** Insert right after this step of the block. Send this or atStart. */
		afterStepID?: string;
		/** Insert as the first step of the block. Send this or afterStepID. */
		atStart?: true;
		step: VoiceflowStableWorkflowStepInputInput;
		/** The block's step IDs exactly as your last read returned them. If the block changed, nothing is written. */
		expectedSteps: Array<string>;
		/** Required when the insert makes the last step stop being last and that step has exits that would stop running: a Tool or Code fail or path link is cleared, and actions on such an exit are deleted. Also required when you append a step that has no next port, such as End or Go to block: the old last… */
		acknowledgeRewire?: boolean;
	};
	'workflows.link': {
		/** The ID of the workflow to operate on. */
		workflowID: string;
		/** The ID of the step to operate on. */
		stepID: string;
		/** The port to operate on: next, fail, else, no-reply, or the ID of a branch. */
		portKey: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The block the port will lead to. Links point at blocks, never at a step inside one. */
		toBlockID: string;
	};
	'workflows.linkMany': {
		/** The ID of the workflow that holds the ports. */
		workflowID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** 1 to 50 ports to link, each once. */
		links: Array<{
			/** The step that owns the port, or entry.stepID for the Start. */
			stepID: string;
			/** The port key: next, else, fail, no-reply, conversation-turn, or the ID of a branch or path. */
			port: string;
			/** The block the port will lead to. Links point at blocks, never at a step. */
			toBlockID: string;
		}>;
	};
	'workflows.list': {
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** Only the workflows in this folder. */
		folderID?: string;
		/** The nextCursor of the previous page. Leave it out for the first page. Pages are counted on the workflows as they are at each call, so an edit between pages can repeat or skip a workflow. */
		cursor?: string;
		/** The most workflows to return. Defaults to 50. */
		limit?: number;
	};
	'workflows.reorderActions': {
		/** The ID of the workflow to operate on. */
		workflowID: string;
		/** The ID of the step to operate on. */
		stepID: string;
		/** The port to operate on: next, fail, else, no-reply, or the ID of a branch. */
		portKey: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** Every action ID of this exit, in the new order. */
		order: Array<string>;
	};
	'workflows.replaceAction': {
		/** The ID of the workflow that holds the action. */
		workflowID: string;
		/** The ID of the action to replace. */
		actionID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		action: VoiceflowStableWorkflowPortActionInputInput;
		/** The IDs in this exit's actions from your last read, in order. */
		expectedActions: Array<string>;
	};
	'workflows.splitBlock': {
		/** The ID of the workflow to operate on. */
		workflowID: string;
		/** The ID of the block to operate on. */
		blockID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		/** The step that starts the new block. It and every step below it move there, and the step above it becomes the last step of the block. To make step X the last step, so that its fail and path ports run, send the step below X. It must not be the first step. */
		atStepID: string;
		/** The new block name. Default: the block name with " (continued)". */
		name?: string;
		/** The block's step IDs exactly as your last read returned them. If the block changed, nothing is written. */
		expectedSteps: Array<string>;
		/** Required when the step that becomes the last step has hidden links or actions. The split keeps them, so they start to run. An action list on its next exit is deleted, because next links to the new block. */
		acknowledgeRewire?: boolean;
	};
	'workflows.unlink': {
		/** The ID of the workflow to operate on. */
		workflowID: string;
		/** The ID of the step to operate on. */
		stepID: string;
		/** The port to operate on: next, fail, else, no-reply, or the ID of a branch. */
		portKey: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
	};
	'workflows.update': {
		/** The ID of the workflow to operate on. */
		workflowID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		name?: string;
		description?: string | null;
		/** A workflow folder in this environment, or null for the top level. */
		folderID?: string | null;
	};
	'workflows.updateBlock': {
		/** The ID of the workflow to operate on. */
		workflowID: string;
		/** The ID of the block to operate on. */
		blockID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		name?: string;
		color?: string;
	};
	'workflows.updateBranch': {
		/** The ID of the workflow to operate on. */
		workflowID: string;
		/** The ID of the step to operate on. */
		stepID: string;
		/** The ID of the branch to operate on. */
		branchID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		label?: string | null | VoiceflowVariableReferenceStringInput | string;
		matchAll?: boolean;
		/** Replaces the branch's whole list of checks. Send every check to keep, with its id, and new checks without an id. */
		assertions?: Array<{
			/** The assertion's ID. Send the id a read returned to keep it; leave it out for a new assertion. */
			id?: string;
			lhs: {
				variableID: string | null;
				/** A property path inside the variable, as stored: .status compares {order.status}, [0] the first item. A path without a leading dot or bracket gets a dot. */
				path?: string | null;
			};
			operation?: VoiceflowConditionOperationInput;
			rhs: VoiceflowVariableReferenceStringInput;
		}>;
		kind: 'condition' | 'buttons' | 'card' | 'carousel' | 'code' | 'crew';
		url?: VoiceflowVariableReferenceStringInput | null;
		name?: string;
		description?: string | null;
		requiredVariables?: Array<{
			description?: string | null;
			variableOrEntityID: string | null;
		}>;
	};
	'workflows.updateStep': {
		/** The ID of the workflow to operate on. */
		workflowID: string;
		/** The ID of the step to operate on. */
		stepID: string;
		/** The ID of the project to operate on. */
		projectID: string;
		/** The alias of the environment to operate on (e.g. `main`). */
		environmentAlias: string;
		kind:
			| 'message'
			| 'end'
			| 'set'
			| 'workflow'
			| 'listen'
			| 'condition'
			| 'buttons'
			| 'card'
			| 'carousel'
			| 'code'
			| 'api'
			| 'function'
			| 'integration'
			| 'mcp'
			| 'playbook'
			| 'operator'
			| 'crew'
			| 'handoff'
			| 'callForward'
			| 'goToBlock';
		content:
			| VoiceflowStableWorkflowStepMessageContentPatchInput
			| VoiceflowStableWorkflowStepEndContentPatchInput
			| VoiceflowStableWorkflowStepSetContentPatchInput
			| VoiceflowStableWorkflowStepWorkflowContentPatchInput
			| VoiceflowStableWorkflowStepListenContentPatchInput
			| VoiceflowStableWorkflowStepConditionContentPatchInput
			| VoiceflowStableWorkflowStepButtonsContentPatchInput
			| VoiceflowStableWorkflowStepCardContentPatchInput
			| VoiceflowStableWorkflowStepCarouselContentPatchInput
			| VoiceflowStableWorkflowStepCodeContentPatchInput
			| VoiceflowStableWorkflowStepApiContentPatchInput
			| VoiceflowStableWorkflowStepFunctionContentPatchInput
			| VoiceflowStableWorkflowStepIntegrationContentPatchInput
			| VoiceflowStableWorkflowStepMcpContentPatchInput
			| VoiceflowStableWorkflowStepPlaybookContentPatchInput
			| VoiceflowStableWorkflowStepOperatorContentPatchInput
			| VoiceflowStableWorkflowStepCrewContentPatchInput
			| VoiceflowStableWorkflowStepHandoffContentPatchInput
			| VoiceflowStableWorkflowStepCallForwardContentPatchInput
			| VoiceflowStableWorkflowStepGoToBlockContentPatchInput;
	};
	'workspaces.create': {
		name: string;
		/** The ID of the organization the workspace belongs to. */
		organizationID: string;
	};
	'workspaces.delete': {
		/** The ID of the workspace to operate on. */
		workspaceID: string;
	};
	'workspaces.get': {
		/** The ID of the workspace to operate on. */
		workspaceID: string;
	};
	'workspaces.list': Record<string, never>;
	'workspaces.update': {
		/** The ID of the workspace to operate on. */
		workspaceID: string;
		name?: string;
	};
};

export type VoiceflowOperationOutputs = {
	'agent.addToolMessage': VoiceflowStableTextUpdateResponse;
	'agent.deleteToolMessage': VoiceflowStableDeleteResponse;
	'agent.get': VoiceflowStableAgentResponseV2;
	'agent.getInitializationWorkflow': VoiceflowStableAgentInitializationWorkflowResponse;
	'agent.getInstructions': VoiceflowStableInstructionsReadResponseV2;
	'agent.getPrompt': VoiceflowStableInstructionsReadResponseV2;
	'agent.searchInstructions': VoiceflowStableInstructionsSearchResponse;
	'agent.searchPrompt': VoiceflowStableInstructionsSearchResponse;
	'agent.searchVoices': VoiceflowStableVoiceCatalogSearchResponse;
	'agent.setInitializationWorkflow': VoiceflowStableUpdateResponse;
	'agent.update': VoiceflowStableMarkdownUpdateResponse;
	'agent.updateInstructions': VoiceflowStableInstructionsPatchResponseV2;
	'agent.updatePrompt': VoiceflowStableInstructionsPatchResponseV2;
	'agent.updatePronunciation': VoiceflowStableAgentPronunciationPatchResponse;
	'agent.updateToolMessage': VoiceflowStableTextUpdateResponse;
	'agent.updateVoices': VoiceflowStableAgentVoicesPatchResponse;
	'analytics.queryApiToolUsage': VoiceflowStableAnalyticsQueryAPIToolUsageResponse;
	'analytics.queryCallCount': VoiceflowStableAnalyticsQueryCallCountResponse;
	'analytics.queryCallDuration': VoiceflowStableAnalyticsQueryCallDurationResponse;
	'analytics.queryDailyTokenUsage': VoiceflowStableAnalyticsQueryDailyTokenUsageResponse;
	'analytics.queryFunctionUsage': VoiceflowStableAnalyticsQueryFunctionUsageResponse;
	'analytics.queryHourlyTokenUsageByOrganization': VoiceflowStableAnalyticsQueryOrganizationHourlyTokenUsageResponse;
	'analytics.queryHourlyTokenUsageByProject': VoiceflowStableAnalyticsQueryProjectHourlyTokenUsageResponse;
	'analytics.queryIntegrationUsage': VoiceflowStableAnalyticsQueryIntegrationUsageResponse;
	'analytics.queryIntentUsage': VoiceflowStableAnalyticsQueryIntentUsageResponse;
	'analytics.queryInteractionCountByWorkspace': VoiceflowStableAnalyticsQueryWorkspaceInteractionCountResponse;
	'analytics.queryInteractionsByProject': VoiceflowStableAnalyticsQueryProjectInteractionCountResponse;
	'analytics.queryKnowledgeBaseDocumentUsage': VoiceflowStableAnalyticsQueryKnowledgeBaseDocumentUsageResponse;
	'analytics.queryMcpToolUsage': VoiceflowStableAnalyticsQueryMCPToolUsageResponse;
	'analytics.queryObjectiveMetrics': VoiceflowStableAnalyticsQueryObjectiveMetricsResponse;
	'analytics.queryPlaybookUsage': VoiceflowStableAnalyticsQueryPlaybookUsageResponse;
	'analytics.queryPromptUsage': VoiceflowStableAnalyticsQueryPromptUsageResponse;
	'analytics.queryTokenUsageByCategory': VoiceflowStableAnalyticsQueryCategoryTokenUsageResponse;
	'analytics.queryTokenUsageByEntity': VoiceflowStableAnalyticsQueryEntityTokenUsageResponse;
	'analytics.queryTokenUsageByOrganization': VoiceflowStableAnalyticsQueryOrganizationTokenUsageResponse;
	'analytics.queryTokenUsageByProject': VoiceflowStableAnalyticsQueryProjectTokenUsageResponse;
	'analytics.queryTokenUsageByWorkspace': VoiceflowStableAnalyticsQueryWorkspaceTokenUsageResponse;
	'analytics.queryTranscriptCost': VoiceflowStableAnalyticsQueryProjectTranscriptCostResponse;
	'analytics.queryTranscriptCountByProject': VoiceflowStableAnalyticsQueryProjectTranscriptCountResponse;
	'analytics.queryTranscriptCountByWorkspace': VoiceflowStableAnalyticsQueryWorkspaceTranscriptCountResponse;
	'analytics.queryUniqueUserCount': VoiceflowStableAnalyticsQueryUniqueUsersResponse;
	'analytics.queryWorkflowUsage': VoiceflowStableAnalyticsQueryWorkflowUsageResponse;
	'apiToolVariables.create': VoiceflowStableAPIToolVariableResponseV2;
	'apiToolVariables.createMany': VoiceflowStableAPIToolVariableListResponseV2;
	'apiToolVariables.delete': VoiceflowStableDeleteResponse;
	'apiToolVariables.get': VoiceflowStableAPIToolVariableResponseV2;
	'apiToolVariables.list': VoiceflowStableAPIToolVariableListResponseV2;
	'apiToolVariables.update': VoiceflowStableUpdateResponse;
	'apiTools.create': VoiceflowStableAPIToolResponseV2;
	'apiTools.createMany': VoiceflowStableAPIToolListResponseV2;
	'apiTools.delete': VoiceflowStableDeleteResponse;
	'apiTools.execute': VoiceflowStableAPIToolExecuteResponse;
	'apiTools.get': VoiceflowStableAPIToolReadResponse;
	'apiTools.getSchema': VoiceflowStableAPIToolSchemaReadResponse;
	'apiTools.list': VoiceflowStableAPIToolReadListResponse;
	'apiTools.update': VoiceflowStableTextUpdateResponse;
	'conversationState.delete': VoiceflowStableDeleteResponse;
	'conversationState.get': VoiceflowStableConversationStateResponse;
	'conversationState.update': VoiceflowStableUpdateResponse;
	'conversationState.updateVariables': VoiceflowStableUpdateResponse;
	'conversations.runScript': VoiceflowStableConversationScriptResponse;
	'conversations.send': VoiceflowStableConversationSendResponse;
	'documentFolders.create': VoiceflowStableDocumentFolderResponse;
	'documentFolders.delete': VoiceflowStableDeleteResponse;
	'documentFolders.list': VoiceflowStableDocumentFolderListResponse;
	'documentFolders.update': VoiceflowStableUpdateResponse;
	'documents.createManagedSitemap': VoiceflowStableDocumentResponse;
	'documents.createSitemap': VoiceflowStableDocumentSitemapCreateResponse;
	'documents.createTable': VoiceflowStableDocumentResponse;
	'documents.createText': VoiceflowStableDocumentResponse;
	'documents.createUrl': VoiceflowStableDocumentResponse;
	'documents.delete': VoiceflowStableDeleteResponse;
	'documents.get': VoiceflowStableDocumentDetailsResponse;
	'documents.list': VoiceflowStableDocumentListResponse;
	'documents.listChanges': VoiceflowStableDocumentChangeListResponse;
	'documents.previewSitemap': VoiceflowStableDocumentSitemapPreviewResponse;
	'documents.update': VoiceflowStableUpdateResponse;
	'documents.updateManagedSitemap': VoiceflowStableDocumentResponse;
	'environments.auditWiring': VoiceflowStableEnvironmentAuditResponse;
	'environments.clone': VoiceflowStableEnvironmentResponse;
	'environments.compile': VoiceflowStableEnvironmentCompileResponse;
	'environments.delete': VoiceflowStableDeleteResponse;
	'environments.diff': VoiceflowStableEnvironmentDiffResponse;
	'environments.export': VoiceflowStableEnvironmentExportResponseV2;
	'environments.get': VoiceflowStableEnvironmentResponse;
	'environments.list': VoiceflowStableEnvironmentListResponse;
	'environments.merge': VoiceflowStableEnvironmentMergeResponse;
	'environments.publish': VoiceflowStableEnvironmentPublishResponse;
	'environments.searchText': VoiceflowStableEnvironmentSearchTextReadResponse;
	'environments.update': VoiceflowStableUpdateResponse;
	'environments.updateTrafficSplit': VoiceflowStableUpdateResponse;
	'evaluations.create': VoiceflowStableEvaluationResponse;
	'evaluations.delete': VoiceflowStableDeleteResponse;
	'evaluations.get': VoiceflowStableEvaluationResponse;
	'evaluations.list': VoiceflowStableEvaluationListResponseV2;
	'evaluations.queueRuns': VoiceflowStableEvaluationQueueRunsResponse;
	'evaluations.run': VoiceflowStableEvaluationRunResponse;
	'evaluations.update': VoiceflowStableUpdateResponse;
	'events.create': VoiceflowStableEventResponse;
	'events.delete': VoiceflowStableDeleteResponse;
	'events.get': VoiceflowStableEventReadResponse;
	'events.list': VoiceflowStableEventListResponse;
	'events.update': VoiceflowStableUpdateResponse;
	'functionPaths.create': VoiceflowStableFunctionPathResponse;
	'functionPaths.createMany': VoiceflowStableFunctionPathListResponse;
	'functionPaths.delete': VoiceflowStableDeleteResponse;
	'functionPaths.get': VoiceflowStableFunctionPathResponse;
	'functionPaths.list': VoiceflowStableFunctionPathListResponse;
	'functionPaths.update': VoiceflowStableUpdateResponse;
	'functionVariables.create': VoiceflowStableFunctionVariableResponse;
	'functionVariables.createMany': VoiceflowStableFunctionVariableListResponse;
	'functionVariables.delete': VoiceflowStableDeleteResponse;
	'functionVariables.get': VoiceflowStableFunctionVariableResponse;
	'functionVariables.list': VoiceflowStableFunctionVariableListResponse;
	'functionVariables.update': VoiceflowStableUpdateResponse;
	'functions.check': VoiceflowStableFunctionCheckResponse;
	'functions.create': VoiceflowStableFunctionResponse;
	'functions.createMany': VoiceflowStableFunctionListResponse;
	'functions.delete': VoiceflowStableDeleteResponse;
	'functions.execute': VoiceflowStableFunctionExecuteResponse;
	'functions.get': VoiceflowStableFunctionResponse;
	'functions.getSchema': VoiceflowStableFunctionSchemaReadResponse;
	'functions.list': VoiceflowStableFunctionListResponse;
	'functions.update': VoiceflowStableUpdateResponse;
	'integrations.addTool': VoiceflowStableIntegrationAddToolResponse;
	'integrations.connect': VoiceflowStableUpdateResponse;
	'integrations.disconnect': VoiceflowStableDeleteResponse;
	'integrations.execute': VoiceflowStableIntegrationExecuteResponse;
	'integrations.getSchema': VoiceflowStableIntegrationSchemaReadResponse;
	'integrations.list': VoiceflowStableIntegrationListResponse;
	'knowledgeBase.query': VoiceflowStableKnowledgeBaseQueryResponse;
	'mcpServers.create': VoiceflowStableMCPServerResponseV2;
	'mcpServers.delete': VoiceflowStableDeleteResponse;
	'mcpServers.get': VoiceflowStableMCPServerReadResponse;
	'mcpServers.list': VoiceflowStableMCPServerListResponseV2;
	'mcpServers.sync': VoiceflowStableUpdateResponse;
	'mcpServers.update': VoiceflowStableTextUpdateResponse;
	'mcpTools.execute': VoiceflowStableMCPToolExecuteResponse;
	'mcpTools.get': VoiceflowStableMCPToolResponse;
	'mcpTools.getSchema': VoiceflowStableMCPToolSchemaReadResponse;
	'mcpTools.list': VoiceflowStableMCPToolListResponse;
	'messages.addVariant': VoiceflowStableMessageVariantCreateResponse;
	'messages.create': VoiceflowStableMessageCreateResponse;
	'messages.createMany': VoiceflowStableMessageCreateManyResponse;
	'messages.delete': VoiceflowStableDeleteResponse;
	'messages.deleteVariant': VoiceflowStableDeleteResponse;
	'messages.get': VoiceflowStableMessageReadResponse;
	'messages.getMany': VoiceflowStableMessageReadManyResponse;
	'messages.update': VoiceflowStableUpdateResponse;
	'messages.updateVariant': VoiceflowStableTextUpdateResponse;
	'personas.create': VoiceflowStablePersonaResponse;
	'personas.delete': VoiceflowStableDeleteResponse;
	'personas.get': VoiceflowStablePersonaResponse;
	'personas.list': VoiceflowStablePersonaListResponse;
	'personas.update': VoiceflowStableUpdateResponse;
	'phoneNumbers.assign': VoiceflowStableUpdateResponse;
	'phoneNumbers.create': VoiceflowStablePhoneNumberResponse;
	'phoneNumbers.delete': VoiceflowStableDeleteResponse;
	'phoneNumbers.get': VoiceflowStablePhoneNumberResponse;
	'phoneNumbers.list': VoiceflowStablePhoneNumberListResponse;
	'phoneNumbers.unassign': VoiceflowStableUpdateResponse;
	'phoneNumbers.update': VoiceflowStableUpdateResponse;
	'playbookPaths.create': VoiceflowStablePlaybookPathResponse;
	'playbookPaths.delete': VoiceflowStableDeleteResponse;
	'playbookPaths.list': VoiceflowStablePlaybookPathListResponse;
	'playbookPaths.update': VoiceflowStablePlaybookPathResponse;
	'playbooks.addToolMessage': VoiceflowStableTextUpdateResponse;
	'playbooks.create': VoiceflowStablePlaybookResponseV2;
	'playbooks.createMany': VoiceflowStablePlaybookListResponseV2;
	'playbooks.delete': VoiceflowStableDeleteResponse;
	'playbooks.deleteToolMessage': VoiceflowStableDeleteResponse;
	'playbooks.duplicate': VoiceflowStablePlaybookDuplicateResponse;
	'playbooks.get': VoiceflowStablePlaybookReadResponseV2;
	'playbooks.getInstructions': VoiceflowStableInstructionsReadResponseV2;
	'playbooks.list': VoiceflowStablePlaybookReadListResponseV2;
	'playbooks.searchInstructions': VoiceflowStableInstructionsSearchResponse;
	'playbooks.update': VoiceflowStableMarkdownUpdateResponse;
	'playbooks.updateInstructions': VoiceflowStableInstructionsPatchResponseV2;
	'playbooks.updateToolMessage': VoiceflowStableTextUpdateResponse;
	'projects.create': VoiceflowStableProjectResponse;
	'projects.delete': VoiceflowStableDeleteResponse;
	'projects.get': VoiceflowStableProjectResponse;
	'projects.list': VoiceflowStableProjectListResponse;
	'projects.update': VoiceflowStableUpdateResponse;
	'prompts.create': VoiceflowStablePromptCreateResponse;
	'prompts.delete': VoiceflowStableDeleteResponse;
	'prompts.get': VoiceflowStablePromptReadResponse;
	'prompts.getMany': VoiceflowStablePromptReadManyResponse;
	'prompts.update': VoiceflowStableTextUpdateResponse;
	'prompts.updateSettings': VoiceflowStableUpdateResponse;
	'secrets.create': VoiceflowStableSecretResponseV2;
	'secrets.delete': VoiceflowStableDeleteResponse;
	'secrets.list': VoiceflowStableSecretListResponseV2;
	'secrets.listOverrides': VoiceflowStableSecretOverrideListResponse;
	'secrets.setValue': VoiceflowStableSecretValueResponse;
	'testChecks.create': VoiceflowStableTestCheckResponse;
	'testChecks.createMany': VoiceflowStableTestCheckListResponse;
	'testChecks.delete': VoiceflowStableDeleteResponse;
	'testChecks.get': VoiceflowStableTestCheckResponse;
	'testChecks.list': VoiceflowStableTestCheckListResponse;
	'testChecks.update': VoiceflowStableUpdateResponse;
	'testRuns.cancel': VoiceflowStableTestRunCancelResponse;
	'testRuns.create': VoiceflowStableTestRunResponse;
	'testRuns.createMany': VoiceflowStableTestRunCreateManyResponse;
	'testRuns.get': VoiceflowStableTestRunResponse;
	'testRuns.queryLogs': VoiceflowStableLogQueryResponse;
	'testRuns.search': VoiceflowStableTestRunListResponse;
	'testRuns.wait': VoiceflowStableTestRunWaitResponse;
	'testTurns.create': VoiceflowStableTestTurnResponse;
	'testTurns.createMany': VoiceflowStableTestTurnListResponse;
	'testTurns.delete': VoiceflowStableDeleteResponse;
	'testTurns.get': VoiceflowStableTestTurnResponse;
	'testTurns.list': VoiceflowStableTestTurnListResponse;
	'testTurns.update': VoiceflowStableUpdateResponse;
	'tests.create': VoiceflowStableTestResponse;
	'tests.createMany': VoiceflowStableTestListResponse;
	'tests.delete': VoiceflowStableDeleteResponse;
	'tests.get': VoiceflowStableTestResponse;
	'tests.list': VoiceflowStableTestListResponse;
	'tests.update': VoiceflowStableUpdateResponse;
	'tools.create': VoiceflowStableToolResponseV2;
	'tools.createMany': VoiceflowStableToolCreateManyResponse;
	'tools.delete': VoiceflowStableDeleteResponse;
	'tools.get': VoiceflowStableToolReadResponse;
	'tools.list': VoiceflowStableToolListResponseV2;
	'tools.move': VoiceflowStableToolMoveResponse;
	'tools.update': VoiceflowStableTextUpdateResponse;
	'transcriptProperties.create': VoiceflowStableTranscriptPropertyResponse;
	'transcriptProperties.delete': VoiceflowStableDeleteResponse;
	'transcriptProperties.get': VoiceflowStableTranscriptPropertyResponse;
	'transcriptProperties.list': VoiceflowStableTranscriptPropertyListResponse;
	'transcriptProperties.setValue': VoiceflowStableUpdateResponse;
	'transcriptProperties.update': VoiceflowStableUpdateResponse;
	'transcripts.get': VoiceflowStableTranscriptGetResponseV2;
	'transcripts.grep': VoiceflowStableTranscriptGrepResponse;
	'transcripts.listFiles': VoiceflowStableTranscriptFilesResponse;
	'transcripts.queryLogs': VoiceflowStableLogQueryResponse;
	'transcripts.search': VoiceflowStableTranscriptSearchResponseV2;
	'variables.create': VoiceflowStableVariableResponseV2;
	'variables.createMany': VoiceflowStableVariableListResponseV2;
	'variables.delete': VoiceflowStableDeleteResponse;
	'variables.get': VoiceflowStableVariableResponseV2;
	'variables.list': VoiceflowStableVariableListResponseV2;
	'variables.update': VoiceflowStableUpdateResponse;
	'widget.get': VoiceflowStableWidgetResponse;
	'widget.getSnippet': VoiceflowStableWidgetGetSnippetResponse;
	'widget.update': VoiceflowStableUpdateResponse;
	'workflows.addActions': VoiceflowStableWorkflowPortActionsWriteResponse;
	'workflows.addBlocks': VoiceflowStableWorkflowBlocksAddResponse;
	'workflows.addBranch': VoiceflowStableWorkflowBranchWriteResponse;
	'workflows.arrangeBlocks': VoiceflowStableWorkflowArrangeResponse;
	'workflows.create': VoiceflowStableWorkflowCreateResponse;
	'workflows.createBlock': VoiceflowStableWorkflowBlockWriteResponseV2;
	'workflows.delete': VoiceflowStableDeleteResponse;
	'workflows.deleteBlock': VoiceflowStableWorkflowRemovalResponse;
	'workflows.deleteBranch': VoiceflowStableDeleteResponse;
	'workflows.deleteStep': VoiceflowStableWorkflowRemovalResponse;
	'workflows.duplicate': VoiceflowStableWorkflowDuplicateResponse;
	'workflows.get': VoiceflowStableWorkflowReadResponse;
	'workflows.getRaw': VoiceflowStableWorkflowRawReadResponse;
	'workflows.getStep': VoiceflowStableWorkflowStepReadResponse;
	'workflows.insertStep': VoiceflowStableWorkflowStepWriteResponse;
	'workflows.link': VoiceflowStableWorkflowLinkResponseV2;
	'workflows.linkMany': VoiceflowStableWorkflowLinkManyResponse;
	'workflows.list': VoiceflowStableWorkflowReadListResponse;
	'workflows.reorderActions': VoiceflowStableWorkflowPortActionsOrderResponse;
	'workflows.replaceAction': VoiceflowStableWorkflowPortActionsWriteResponse;
	'workflows.splitBlock': VoiceflowStableWorkflowSplitResponse;
	'workflows.unlink': VoiceflowStableWorkflowLinkResponse;
	'workflows.update': VoiceflowStableUpdateResponse;
	'workflows.updateBlock': VoiceflowStableUpdateResponse;
	'workflows.updateBranch': VoiceflowStableWorkflowBranchWriteResponse;
	'workflows.updateStep': VoiceflowStableWorkflowStepWriteResponse;
	'workspaces.create': VoiceflowStableWorkspaceResponse;
	'workspaces.delete': VoiceflowStableDeleteResponse;
	'workspaces.get': VoiceflowStableWorkspaceResponse;
	'workspaces.list': VoiceflowStableWorkspaceListResponse;
	'workspaces.update': VoiceflowStableUpdateResponse;
};
