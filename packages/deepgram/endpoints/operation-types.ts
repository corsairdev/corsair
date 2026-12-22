// Generated from Deepgram's OpenAPI spec (https://developers.deepgram.com/openapi.yaml,
// fetched 2026-12-08); deepgram-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

/** A speak result: the audio file and the characters Deepgram bills for it. */
export type DeepgramSpeakOutput = FileOutput & { characters?: number };

export type DeepgramJsonValue =
	| null
	| boolean
	| number
	| string
	| DeepgramJsonValue[]
	| { [key: string]: DeepgramJsonValue | undefined };

export const DEEPGRAM_OPERATION_IDS = [
	'audio.generate',
	'audio.generateLegacy',
	'balances.get',
	'balances.list',
	'billing.listBreakdowns',
	'configurations.create',
	'configurations.delete',
	'configurations.get',
	'configurations.list',
	'configurations.update',
	'fields.listForBilling',
	'fields.listForUsage',
	'invites.create',
	'invites.delete',
	'invites.list',
	'keys.create',
	'keys.delete',
	'keys.get',
	'keys.list',
	'media.transcribe',
	'members.delete',
	'members.list',
	'models.get',
	'models.getForProject',
	'models.list',
	'models.listForAgents',
	'models.listForProject',
	'projects.delete',
	'projects.get',
	'projects.leave',
	'projects.list',
	'projects.update',
	'purchases.list',
	'requests.get',
	'requests.list',
	'scopes.list',
	'scopes.update',
	'text.analyze',
	'tokens.grant',
	'usage.getBreakdown',
	'variables.create',
	'variables.delete',
	'variables.get',
	'variables.list',
	'variables.update',
] as const;

export type DeepgramOperationId = (typeof DEEPGRAM_OPERATION_IDS)[number];

export type DeepgramV1ListenPostParametersCallbackMethodInput = 'POST' | 'PUT';

export type DeepgramV1ListenPostParametersCustomIntentInput =
	| string
	| Array<string>;

export type DeepgramV1ListenPostParametersCustomIntentModeInput =
	| 'extended'
	| 'strict';

export type DeepgramV1ListenPostParametersCustomTopicInput =
	| string
	| Array<string>;

export type DeepgramV1ListenPostParametersCustomTopicModeInput =
	| 'extended'
	| 'strict';

export type DeepgramV1ListenPostParametersDetectLanguageInput =
	| boolean
	| Array<string>;

export type DeepgramV1ListenPostParametersDiarizeModelInput =
	| 'latest'
	| 'v1'
	| 'v2';

export type DeepgramV1ListenPostParametersEncodingInput =
	| 'linear16'
	| 'flac'
	| 'mulaw'
	| 'amr-nb'
	| 'amr-wb'
	| 'opus'
	| 'speex'
	| 'g729';

export type DeepgramV1ListenPostParametersExtraInput = string | Array<string>;

export type DeepgramV1ListenPostParametersKeywordsInput =
	| string
	| Array<string>;

export type DeepgramV1ListenPostParametersLanguageHintInput =
	| string
	| Array<string>;

export type DeepgramV1ListenPostParametersModelInput =
	| DeepgramV1ListenPostParametersModel0Input
	| string;

/** Our public models available to all accounts */
export type DeepgramV1ListenPostParametersModel0Input =
	| 'nova-3'
	| 'nova-3-general'
	| 'nova-3-medical'
	| 'nova-2'
	| 'nova-2-general'
	| 'nova-2-meeting'
	| 'nova-2-finance'
	| 'nova-2-conversationalai'
	| 'nova-2-voicemail'
	| 'nova-2-video'
	| 'nova-2-medical'
	| 'nova-2-drivethru'
	| 'nova-2-automotive'
	| 'nova'
	| 'nova-general'
	| 'nova-phonecall'
	| 'nova-medical'
	| 'enhanced'
	| 'enhanced-general'
	| 'enhanced-meeting'
	| 'enhanced-phonecall'
	| 'enhanced-finance'
	| 'base'
	| 'meeting'
	| 'phonecall'
	| 'finance'
	| 'conversationalai'
	| 'voicemail'
	| 'video';

export type DeepgramV1ListenPostParametersRedactInput =
	| string
	| DeepgramV1ListenPostParametersRedact1Input;

export type DeepgramV1ListenPostParametersRedact1Input =
	Array<DeepgramV1ListenPostParametersRedactSchemaOneOf1ItemsInput>;

export type DeepgramV1ListenPostParametersRedactSchemaOneOf1ItemsInput =
	| 'pci'
	| 'pii'
	| 'numbers';

export type DeepgramV1ListenPostParametersReplaceInput = string | Array<string>;

export type DeepgramV1ListenPostParametersSearchInput = string | Array<string>;

export type DeepgramV1ListenPostParametersSummarizeInput =
	| DeepgramV1ListenPostParametersSummarize0Input
	| boolean;

export type DeepgramV1ListenPostParametersSummarize0Input = 'v2';

export type DeepgramV1ListenPostParametersTagInput = string | Array<string>;

export type DeepgramV1ListenPostParametersVersionInput =
	| DeepgramV1ListenPostParametersVersion0Input
	| string;

/** Use the latest version of a model */
export type DeepgramV1ListenPostParametersVersion0Input = 'latest';

/** Deployment type for the requests */
export type DeepgramV1ProjectsProjectIdBillingBreakdownGetParametersDeploymentInput =
	| 'hosted'
	| 'beta'
	| 'self-hosted';

export type DeepgramV1ProjectsProjectIdBillingBreakdownGetParametersGroupingSchemaItemsInput =
	| 'accessor'
	| 'deployment'
	| 'line_item'
	| 'tags';

export type DeepgramV1ProjectsProjectIdKeysGetParametersStatusInput =
	| 'active'
	| 'expired';

/** Deployment type for the requests */
export type DeepgramV1ProjectsProjectIdRequestsGetParametersDeploymentInput =
	| 'hosted'
	| 'beta'
	| 'self-hosted';

export type DeepgramV1ProjectsProjectIdRequestsGetParametersEndpointInput =
	| 'listen'
	| 'read'
	| 'speak'
	| 'agent';

/** Method type for the request */
export type DeepgramV1ProjectsProjectIdRequestsGetParametersMethodInput =
	| 'sync'
	| 'async'
	| 'streaming';

export type DeepgramV1ProjectsProjectIdRequestsGetParametersStatusInput =
	| 'succeeded'
	| 'failed';

/** Deployment type for the requests */
export type DeepgramV1ProjectsProjectIdUsageBreakdownGetParametersDeploymentInput =
	| 'hosted'
	| 'beta'
	| 'self-hosted';

export type DeepgramV1ProjectsProjectIdUsageBreakdownGetParametersEndpointInput =
	| 'listen'
	| 'read'
	| 'speak'
	| 'agent';

export type DeepgramV1ProjectsProjectIdUsageBreakdownGetParametersGroupingInput =
	| 'accessor'
	| 'endpoint'
	| 'feature_set'
	| 'models'
	| 'method'
	| 'tags'
	| 'deployment';

/** Method type for the request */
export type DeepgramV1ProjectsProjectIdUsageBreakdownGetParametersMethodInput =
	| 'sync'
	| 'async'
	| 'streaming';

export type DeepgramV1ReadPostParametersCallbackMethodInput = 'POST' | 'PUT';

export type DeepgramV1ReadPostParametersCustomIntentInput =
	| string
	| Array<string>;

export type DeepgramV1ReadPostParametersCustomIntentModeInput =
	| 'extended'
	| 'strict';

export type DeepgramV1ReadPostParametersCustomTopicInput =
	| string
	| Array<string>;

export type DeepgramV1ReadPostParametersCustomTopicModeInput =
	| 'extended'
	| 'strict';

export type DeepgramV1ReadPostParametersSummarizeInput =
	| DeepgramV1ReadPostParametersSummarize0Input
	| boolean;

export type DeepgramV1ReadPostParametersSummarize0Input = 'v2';

export type DeepgramV1ReadPostParametersTagInput = string | Array<string>;

export type DeepgramV1SpeakPostParametersBitRateInput =
	| DeepgramV1SpeakPostParametersBitRate0Input
	| number;

/** Encoding - mp3(default). Supported bitrates - 32000, 48000(default) bps. */
export type DeepgramV1SpeakPostParametersBitRate0Input = '32000' | '48000';

export type DeepgramV1SpeakPostParametersContainerInput =
	| DeepgramV1SpeakPostParametersContainer0Input
	| DeepgramV1SpeakPostParametersContainer1Input
	| DeepgramV1SpeakPostParametersContainer2Input
	| DeepgramV1SpeakPostParametersContainer3Input
	| DeepgramV1SpeakPostParametersContainer4Input;

/** No container. */
export type DeepgramV1SpeakPostParametersContainer0Input = 'none';

/** Encoding - linear16. Supported container - wav (default), or no container. */
export type DeepgramV1SpeakPostParametersContainer1Input = 'wav';

/** Encoding - mulaw. Supported container - wav (default), or no container. */
export type DeepgramV1SpeakPostParametersContainer2Input = 'wav';

/** Encoding - alaw. Supported container - wav (default), or no container. */
export type DeepgramV1SpeakPostParametersContainer3Input = 'wav';

/** Encoding - opus. Supported container - ogg (default). */
export type DeepgramV1SpeakPostParametersContainer4Input = 'ogg';

export type DeepgramV1SpeakPostParametersEncodingInput =
	| DeepgramV1SpeakPostParametersEncoding0Input
	| DeepgramV1SpeakPostParametersEncoding1Input
	| DeepgramV1SpeakPostParametersEncoding2Input
	| DeepgramV1SpeakPostParametersEncoding3Input
	| DeepgramV1SpeakPostParametersEncoding4Input
	| DeepgramV1SpeakPostParametersEncoding5Input
	| DeepgramV1SpeakPostParametersEncoding6Input;

/** Encoding - linear16. Uncompressed, high-quality audio format often used for telephony or audio processing. */
export type DeepgramV1SpeakPostParametersEncoding0Input = 'linear16';

/** Encoding - flac. Lossless audio format for high-quality compression. */
export type DeepgramV1SpeakPostParametersEncoding1Input = 'flac';

/** Encoding - mulaw. Compressed audio format commonly used in telephony. */
export type DeepgramV1SpeakPostParametersEncoding2Input = 'mulaw';

/** Encoding - alaw. Similar to mulaw but used in international telephony. */
export type DeepgramV1SpeakPostParametersEncoding3Input = 'alaw';

/** Encoding - mp3. Popular compressed audio format for music and streaming. */
export type DeepgramV1SpeakPostParametersEncoding4Input = 'mp3';

/** Encoding - opus. High-compression audio format optimized for real-time communications. */
export type DeepgramV1SpeakPostParametersEncoding5Input = 'opus';

/** Encoding - aac. Advanced audio format offering better quality at smaller file sizes than mp3. */
export type DeepgramV1SpeakPostParametersEncoding6Input = 'aac';

export type DeepgramV1SpeakPostParametersModelInput =
	| 'aura-angus-en'
	| 'aura-arcas-en'
	| 'aura-asteria-en'
	| 'aura-athena-en'
	| 'aura-helios-en'
	| 'aura-hera-en'
	| 'aura-luna-en'
	| 'aura-orion-en'
	| 'aura-orpheus-en'
	| 'aura-perseus-en'
	| 'aura-stella-en'
	| 'aura-zeus-en'
	| 'aura-2-amalthea-en'
	| 'aura-2-andromeda-en'
	| 'aura-2-apollo-en'
	| 'aura-2-arcas-en'
	| 'aura-2-aries-en'
	| 'aura-2-asteria-en'
	| 'aura-2-athena-en'
	| 'aura-2-atlas-en'
	| 'aura-2-aurora-en'
	| 'aura-2-callista-en'
	| 'aura-2-cora-en'
	| 'aura-2-cordelia-en'
	| 'aura-2-delia-en'
	| 'aura-2-draco-en'
	| 'aura-2-electra-en'
	| 'aura-2-harmonia-en'
	| 'aura-2-helena-en'
	| 'aura-2-hera-en'
	| 'aura-2-hermes-en'
	| 'aura-2-hyperion-en'
	| 'aura-2-iris-en'
	| 'aura-2-janus-en'
	| 'aura-2-juno-en'
	| 'aura-2-jupiter-en'
	| 'aura-2-luna-en'
	| 'aura-2-mars-en'
	| 'aura-2-minerva-en'
	| 'aura-2-neptune-en'
	| 'aura-2-odysseus-en'
	| 'aura-2-ophelia-en'
	| 'aura-2-orion-en'
	| 'aura-2-orpheus-en'
	| 'aura-2-pandora-en'
	| 'aura-2-phoebe-en'
	| 'aura-2-pluto-en'
	| 'aura-2-saturn-en'
	| 'aura-2-selene-en'
	| 'aura-2-thalia-en'
	| 'aura-2-theia-en'
	| 'aura-2-vesta-en'
	| 'aura-2-zeus-en'
	| 'aura-2-agustina-es'
	| 'aura-2-alvaro-es'
	| 'aura-2-antonia-es'
	| 'aura-2-aquila-es'
	| 'aura-2-carina-es'
	| 'aura-2-celeste-es'
	| 'aura-2-diana-es'
	| 'aura-2-estrella-es'
	| 'aura-2-gloria-es'
	| 'aura-2-javier-es'
	| 'aura-2-luciano-es'
	| 'aura-2-nestor-es'
	| 'aura-2-olivia-es'
	| 'aura-2-selena-es'
	| 'aura-2-silvia-es'
	| 'aura-2-sirio-es'
	| 'aura-2-valerio-es'
	| 'aura-2-aurelia-de'
	| 'aura-2-elara-de'
	| 'aura-2-fabian-de'
	| 'aura-2-julius-de'
	| 'aura-2-kara-de'
	| 'aura-2-lara-de'
	| 'aura-2-viktoria-de'
	| 'aura-2-beatrix-nl'
	| 'aura-2-cornelia-nl'
	| 'aura-2-daphne-nl'
	| 'aura-2-hestia-nl'
	| 'aura-2-lars-nl'
	| 'aura-2-leda-nl'
	| 'aura-2-rhea-nl'
	| 'aura-2-roman-nl'
	| 'aura-2-sander-nl'
	| 'aura-2-agathe-fr'
	| 'aura-2-hector-fr'
	| 'aura-2-cesare-it'
	| 'aura-2-cinzia-it'
	| 'aura-2-demetra-it'
	| 'aura-2-dionisio-it'
	| 'aura-2-elio-it'
	| 'aura-2-flavio-it'
	| 'aura-2-livia-it'
	| 'aura-2-maia-it'
	| 'aura-2-melia-it'
	| 'aura-2-ama-ja'
	| 'aura-2-ebisu-ja'
	| 'aura-2-fujin-ja'
	| 'aura-2-izanami-ja'
	| 'aura-2-uzume-ja';

export type DeepgramV1SpeakPostParametersSampleRateInput =
	| DeepgramV1SpeakPostParametersSampleRate0Input
	| DeepgramV1SpeakPostParametersSampleRate1Input
	| DeepgramV1SpeakPostParametersSampleRate2Input
	| DeepgramV1SpeakPostParametersSampleRate3Input
	| DeepgramV1SpeakPostParametersSampleRate4Input;

/** Encoding - linear16. Supported sample rates - 8000, 16000, 24000, 32000, 48000 Hz. */
export type DeepgramV1SpeakPostParametersSampleRate0Input =
	| '8000'
	| '16000'
	| '24000'
	| '32000'
	| '48000';

/** Encoding - mulaw. Supported sample rates - 8000, 16000 Hz. */
export type DeepgramV1SpeakPostParametersSampleRate1Input = '8000' | '16000';

/** Encoding - alaw. Supported sample rates - 8000, 16000 Hz. */
export type DeepgramV1SpeakPostParametersSampleRate2Input = '8000' | '16000';

/** Encoding - mp3. Sample rate is fixed and not configurable (22050 Hz). */
export type DeepgramV1SpeakPostParametersSampleRate3Input = '22050';

/** Encoding - opus. Sample rate is fixed at 48000 Hz. */
export type DeepgramV1SpeakPostParametersSampleRate4Input = '48000';

export type DeepgramV1SpeakPostParametersTagInput = string | Array<string>;

export type DeepgramV2SpeakPostParametersBitRateInput =
	| DeepgramV2SpeakPostParametersBitRate0Input
	| number;

/** Encoding - mp3(default). Supported bitrates - 8000, 16000, 24000, 32000, 40000, 48000(default) bps. */
export type DeepgramV2SpeakPostParametersBitRate0Input =
	| '8000'
	| '16000'
	| '24000'
	| '32000'
	| '40000'
	| '48000';

export type DeepgramV2SpeakPostParametersContainerInput =
	| DeepgramV2SpeakPostParametersContainer0Input
	| DeepgramV2SpeakPostParametersContainer1Input
	| DeepgramV2SpeakPostParametersContainer2Input
	| DeepgramV2SpeakPostParametersContainer3Input
	| DeepgramV2SpeakPostParametersContainer4Input;

/** No container. */
export type DeepgramV2SpeakPostParametersContainer0Input = 'none';

/** Encoding - linear16. Supported container - wav (default), or no container. */
export type DeepgramV2SpeakPostParametersContainer1Input = 'wav';

/** Encoding - mulaw. Supported container - wav (default), or no container. */
export type DeepgramV2SpeakPostParametersContainer2Input = 'wav';

/** Encoding - alaw. Supported container - wav (default), or no container. */
export type DeepgramV2SpeakPostParametersContainer3Input = 'wav';

/** Encoding - opus. Supported container - ogg (default). */
export type DeepgramV2SpeakPostParametersContainer4Input = 'ogg';

export type DeepgramV2SpeakPostParametersEncodingInput =
	| DeepgramV2SpeakPostParametersEncoding0Input
	| DeepgramV2SpeakPostParametersEncoding1Input
	| DeepgramV2SpeakPostParametersEncoding2Input
	| DeepgramV2SpeakPostParametersEncoding3Input
	| DeepgramV2SpeakPostParametersEncoding4Input
	| DeepgramV2SpeakPostParametersEncoding5Input
	| DeepgramV2SpeakPostParametersEncoding6Input;

/** Encoding - linear16. Uncompressed, high-quality audio format often used for telephony or audio processing. */
export type DeepgramV2SpeakPostParametersEncoding0Input = 'linear16';

/** Encoding - flac. Lossless audio format for high-quality compression. */
export type DeepgramV2SpeakPostParametersEncoding1Input = 'flac';

/** Encoding - mulaw. Compressed audio format commonly used in telephony. */
export type DeepgramV2SpeakPostParametersEncoding2Input = 'mulaw';

/** Encoding - alaw. Similar to mulaw but used in international telephony. */
export type DeepgramV2SpeakPostParametersEncoding3Input = 'alaw';

/** Encoding - mp3. Popular compressed audio format for music and streaming. */
export type DeepgramV2SpeakPostParametersEncoding4Input = 'mp3';

/** Encoding - opus. High-compression audio format optimized for real-time communications. */
export type DeepgramV2SpeakPostParametersEncoding5Input = 'opus';

/** Encoding - aac. Advanced audio format offering better quality at smaller file sizes than mp3. */
export type DeepgramV2SpeakPostParametersEncoding6Input = 'aac';

export type DeepgramV2SpeakPostParametersExpressivityInput =
	| '-2'
	| '-1'
	| '0'
	| '1'
	| '2';

export type DeepgramV2SpeakPostParametersPriorityInput = 'low';

export type DeepgramV2SpeakPostParametersSampleRateInput =
	| DeepgramV2SpeakPostParametersSampleRate0Input
	| DeepgramV2SpeakPostParametersSampleRate1Input
	| DeepgramV2SpeakPostParametersSampleRate2Input
	| DeepgramV2SpeakPostParametersSampleRate3Input;

/** Encoding - linear16. Supported sample rates - 8000, 16000, 24000, 32000, 44100, 48000 Hz. */
export type DeepgramV2SpeakPostParametersSampleRate0Input =
	| '8000'
	| '16000'
	| '24000'
	| '32000'
	| '44100'
	| '48000';

/** Encoding - mulaw. Supported sample rates - 8000, 16000 Hz. */
export type DeepgramV2SpeakPostParametersSampleRate1Input = '8000' | '16000';

/** Encoding - alaw. Supported sample rates - 8000, 16000 Hz. */
export type DeepgramV2SpeakPostParametersSampleRate2Input = '8000' | '16000';

/** Encoding - flac. Supported sample rates - 8000, 16000, 22050, 32000, 48000 Hz. */
export type DeepgramV2SpeakPostParametersSampleRate3Input =
	| '8000'
	| '16000'
	| '22050'
	| '32000'
	| '48000';

export type DeepgramV2SpeakPostParametersTagInput = string | Array<string>;

/** A reusable agent configuration */
export type DeepgramAgentConfigurationV1 = {
	/** The unique identifier of the agent configuration */
	agent_id?: string | null;
	/** The agent configuration object */
	config?: DeepgramAgentConfigurationV1Config | null;
	/** A map of arbitrary key-value pairs for labeling or organizing the agent configuration */
	metadata?: Record<string, string> | null;
	/** Timestamp when the configuration was created */
	created_at?: string | null;
	/** Timestamp when the configuration was last updated */
	updated_at?: string | null;
};

/** The agent configuration object */
export type DeepgramAgentConfigurationV1Config = Record<
	string,
	DeepgramJsonValue
>;

export type DeepgramAgentThinkModelsV1Response = {
	models?: Array<DeepgramAgentThinkModelsV1ResponseModelsItems> | null;
};

export type DeepgramAgentThinkModelsV1ResponseModelsItems =
	| DeepgramAgentThinkModelsV1ResponseModelsItems0
	| DeepgramAgentThinkModelsV1ResponseModelsItems1
	| DeepgramAgentThinkModelsV1ResponseModelsItems2
	| DeepgramAgentThinkModelsV1ResponseModelsItems3
	| DeepgramAgentThinkModelsV1ResponseModelsItems4
	| DeepgramAgentThinkModelsV1ResponseModelsItems5
	| DeepgramAgentThinkModelsV1ResponseModelsItems6;

/** OpenAI models */
export type DeepgramAgentThinkModelsV1ResponseModelsItems0 = {
	/** The unique identifier of the OpenAI model */
	id?: DeepgramAgentThinkModelsV1ResponseModelsItemsOneOf0Id | null;
	/** The display name of the model */
	name?: string | null;
	/** The provider of the model */
	provider?: DeepgramJsonValue | null;
};

/** Anthropic models */
export type DeepgramAgentThinkModelsV1ResponseModelsItems1 = {
	/** The unique identifier of the Anthropic model */
	id?: DeepgramAgentThinkModelsV1ResponseModelsItemsOneOf1Id | null;
	/** The display name of the model */
	name?: string | null;
	/** The provider of the model */
	provider?: DeepgramJsonValue | null;
};

/** Google models */
export type DeepgramAgentThinkModelsV1ResponseModelsItems2 = {
	/** The unique identifier of the Google model */
	id?: DeepgramAgentThinkModelsV1ResponseModelsItemsOneOf2Id | null;
	/** The display name of the model */
	name?: string | null;
	/** The provider of the model */
	provider?: DeepgramJsonValue | null;
};

/** Groq models */
export type DeepgramAgentThinkModelsV1ResponseModelsItems3 = {
	/** The unique identifier of the Groq model */
	id?: DeepgramAgentThinkModelsV1ResponseModelsItemsOneOf3Id | null;
	/** The display name of the model */
	name?: string | null;
	/** The provider of the model */
	provider?: DeepgramJsonValue | null;
};

/** AWS Bedrock models (custom models accepted) */
export type DeepgramAgentThinkModelsV1ResponseModelsItems4 = {
	/** The unique identifier of the AWS Bedrock model (any model string accepted for BYO LLMs) */
	id?: string | null;
	/** The display name of the model */
	name?: string | null;
	/** The provider of the model */
	provider?: DeepgramJsonValue | null;
};

/** NVIDIA models */
export type DeepgramAgentThinkModelsV1ResponseModelsItems5 = {
	/** The unique identifier of the NVIDIA model, for example nvidia/nemotron-3.5-lightning-30b-a3b */
	id?: string | null;
	/** The display name of the model */
	name?: string | null;
	/** The provider of the model */
	provider?: DeepgramJsonValue | null;
};

/** Deepgram models (Early Access) */
export type DeepgramAgentThinkModelsV1ResponseModelsItems6 = {
	/** The unique identifier of the Deepgram model */
	id?: DeepgramAgentThinkModelsV1ResponseModelsItemsOneOf6Id | null;
	/** The display name of the model */
	name?: string | null;
	/** The provider of the model */
	provider?: DeepgramJsonValue | null;
};

/** The unique identifier of the OpenAI model */
export type DeepgramAgentThinkModelsV1ResponseModelsItemsOneOf0Id = string;

/** The unique identifier of the Anthropic model */
export type DeepgramAgentThinkModelsV1ResponseModelsItemsOneOf1Id = string;

/** The unique identifier of the Google model */
export type DeepgramAgentThinkModelsV1ResponseModelsItemsOneOf2Id = string;

/** The unique identifier of the Groq model */
export type DeepgramAgentThinkModelsV1ResponseModelsItemsOneOf3Id = string;

/** The unique identifier of the Deepgram model */
export type DeepgramAgentThinkModelsV1ResponseModelsItemsOneOf6Id = string;

/** A template variable for agent configurations */
export type DeepgramAgentVariableV1 = {
	/** The unique identifier of the variable */
	variable_id?: string | null;
	/** The variable name, following the DG_<VARIABLE_NAME> format */
	key?: string | null;
	/** The value to substitute. Can be any valid JSON type */
	value?: DeepgramJsonValue | null;
	/** Timestamp when the variable was created */
	created_at?: string | null;
	/** Timestamp when the variable was last updated */
	updated_at?: string | null;
};

export type DeepgramBillingBreakdownV1Response = {
	/** Start date of the billing summmary period */
	start?: string | null;
	/** End date of the billing summary period */
	end?: string | null;
	resolution?: DeepgramBillingBreakdownV1ResponseResolution | null;
	results?: Array<DeepgramBillingBreakdownV1ResponseResultsItems> | null;
};

export type DeepgramBillingBreakdownV1ResponseResolution = {
	/** Time unit for the resolution */
	units?: string | null;
	/** Amount of units */
	amount?: number | null;
};

export type DeepgramBillingBreakdownV1ResponseResultsItems = {
	/** USD cost of the billing for this grouping */
	dollars?: string | null;
	grouping?: DeepgramBillingBreakdownV1ResponseResultsItemsGrouping | null;
};

export type DeepgramBillingBreakdownV1ResponseResultsItemsGrouping = {
	/** Start date for this group */
	start?: string | null;
	/** End date for this group */
	end?: string | null;
	/** Optional accessor identifier, null unless grouped by accessor. */
	accessor?: string | null;
	/** Optional deployment identifier, null unless grouped by deployment. */
	deployment?: string | null;
	/** Optional line item identifier, null unless grouped by line item. */
	line_item?: string | null;
	/** Optional list of tags, null unless grouped by tags. */
	tags?: Array<string> | null;
};

export type DeepgramCreateAgentConfigurationV1Response = {
	/** The unique identifier of the newly created agent configuration */
	agent_id?: string | null;
	/** The parsed agent configuration object */
	config?: DeepgramCreateAgentConfigurationV1ResponseConfig | null;
	/** Metadata associated with the agent configuration */
	metadata?: Record<string, string> | null;
};

/** The parsed agent configuration object */
export type DeepgramCreateAgentConfigurationV1ResponseConfig = Record<
	string,
	DeepgramJsonValue
>;

/** API key created */
export type DeepgramCreateKeyV1Response = {
	/** The unique identifier of the API key */
	api_key_id?: string | null;
	/** The API key */
	key?: string | null;
	/** A comment for the API key */
	comment?: string | null;
	/** The scopes for the API key */
	scopes?: Array<string> | null;
	/** The tags for the API key */
	tags?: Array<string> | null;
	/** The expiration date of the API key */
	expiration_date?: string | null;
};

export type DeepgramCreateProjectInviteV1Response = {
	/** confirmation message */
	message?: string | null;
};

/** Confirmation that the agent configuration was deleted */
export type DeepgramDeleteAgentConfigurationV1Response = Record<
	string,
	DeepgramJsonValue
>;

/** Confirmation that the agent variable was deleted */
export type DeepgramDeleteAgentVariableV1Response = Record<
	string,
	DeepgramJsonValue
>;

export type DeepgramDeleteProjectInviteV1Response = {
	/** confirmation message */
	message?: string | null;
};

export type DeepgramDeleteProjectKeyV1Response = {
	message?: string | null;
};

export type DeepgramDeleteProjectMemberV1Response = {
	/** confirmation message */
	message?: string | null;
};

export type DeepgramDeleteProjectV1Response = {
	/** Confirmation message */
	message?: string | null;
};

export type DeepgramGetModelV1Response =
	| DeepgramGetModelV1Response0
	| DeepgramGetModelV1Response1;

export type DeepgramGetModelV1Response0 = {
	name?: string | null;
	canonical_name?: string | null;
	architecture?: string | null;
	languages?: Array<string> | null;
	version?: string | null;
	uuid?: string | null;
	batch?: boolean | null;
	streaming?: boolean | null;
	formatted_output?: boolean | null;
};

export type DeepgramGetModelV1Response1 = {
	name?: string | null;
	canonical_name?: string | null;
	architecture?: string | null;
	languages?: Array<string> | null;
	version?: string | null;
	uuid?: string | null;
	metadata?: DeepgramGetModelV1ResponseOneOf1Metadata | null;
};

export type DeepgramGetModelV1ResponseOneOf1Metadata = {
	accent?: string | null;
	age?: string | null;
	color?: string | null;
	image?: string | null;
	sample?: string | null;
	tags?: Array<string> | null;
	use_cases?: Array<string> | null;
};

export type DeepgramGetProjectBalanceV1Response = {
	/** The unique identifier of the balance */
	balance_id?: string | null;
	/** The amount of the balance */
	amount?: number | null;
	/** The units of the balance, such as "USD" */
	units?: string | null;
	/** Description or reference of the purchase */
	purchase_order_id?: string | null;
};

export type DeepgramGetProjectKeyV1Response = {
	item?: DeepgramGetProjectKeyV1ResponseItem | null;
};

export type DeepgramGetProjectKeyV1ResponseItem = {
	member?: DeepgramGetProjectKeyV1ResponseItemMember | null;
};

export type DeepgramGetProjectKeyV1ResponseItemMember = {
	member_id?: string | null;
	email?: string | null;
	first_name?: string | null;
	last_name?: string | null;
	api_key?: DeepgramGetProjectKeyV1ResponseItemMemberApiKey | null;
};

export type DeepgramGetProjectKeyV1ResponseItemMemberApiKey = {
	api_key_id?: string | null;
	comment?: string | null;
	scopes?: Array<string> | null;
	tags?: Array<string> | null;
	expiration_date?: string | null;
	created?: string | null;
};

export type DeepgramGetProjectRequestV1Response = {
	request?: DeepgramProjectRequestResponse | null;
};

export type DeepgramGetProjectV1Response = {
	/** The unique identifier of the project */
	project_id?: string | null;
	/** Model Improvement Program opt-out */
	mip_opt_out?: boolean | null;
	/** The name of the project */
	name?: string | null;
};

export type DeepgramGrantV1Response = {
	/** JSON Web Token (JWT) */
	access_token?: string | null;
	/** Time in seconds until the JWT expires */
	expires_in?: number | null;
};

export type DeepgramLeaveProjectV1Response = {
	/** confirmation message */
	message?: string | null;
};

export type DeepgramListAgentConfigurationsV1Response = {
	/** A list of agent configurations for the project */
	agents?: Array<DeepgramAgentConfigurationV1> | null;
};

export type DeepgramListAgentVariablesV1Response = {
	/** A list of agent variables for the project */
	variables?: Array<DeepgramAgentVariableV1> | null;
};

export type DeepgramListBillingFieldsV1Response = {
	/** List of accessor UUIDs for the time period */
	accessors?: Array<string> | null;
	/** List of deployment types for the time period */
	deployments?: Array<DeepgramListBillingFieldsV1ResponseDeploymentsItems> | null;
	/** List of tags for the time period */
	tags?: Array<string> | null;
	/** Map of line item names to human-readable descriptions for the time period */
	line_items?: Record<string, string> | null;
};

export type DeepgramListBillingFieldsV1ResponseDeploymentsItems = string;

export type DeepgramListModelsV1Response = {
	stt?: Array<DeepgramListModelsV1ResponseSttModels> | null;
	tts?: Array<DeepgramListModelsV1ResponseTtsModels> | null;
};

export type DeepgramListModelsV1ResponseSttModels = {
	name?: string | null;
	canonical_name?: string | null;
	architecture?: string | null;
	languages?: Array<string> | null;
	version?: string | null;
	uuid?: string | null;
	batch?: boolean | null;
	streaming?: boolean | null;
	formatted_output?: boolean | null;
};

export type DeepgramListModelsV1ResponseTtsModels = {
	name?: string | null;
	canonical_name?: string | null;
	architecture?: string | null;
	languages?: Array<string> | null;
	version?: string | null;
	uuid?: string | null;
	metadata?: DeepgramListModelsV1ResponseTtsModelsMetadata | null;
};

export type DeepgramListModelsV1ResponseTtsModelsMetadata = {
	accent?: string | null;
	age?: string | null;
	color?: string | null;
	image?: string | null;
	sample?: string | null;
	tags?: Array<string> | null;
	use_cases?: Array<string> | null;
};

export type DeepgramListProjectBalancesV1Response = {
	balances?: Array<DeepgramListProjectBalancesV1ResponseBalancesItems> | null;
};

export type DeepgramListProjectBalancesV1ResponseBalancesItems = {
	/** The unique identifier of the balance */
	balance_id?: string | null;
	/** The amount of the balance */
	amount?: number | null;
	/** The units of the balance, such as "USD" */
	units?: string | null;
	/** Description or reference of the purchase */
	purchase_order_id?: string | null;
};

export type DeepgramListProjectInvitesV1Response = {
	invites?: Array<DeepgramListProjectInvitesV1ResponseInvitesItems> | null;
};

export type DeepgramListProjectInvitesV1ResponseInvitesItems = {
	/** The email address of the invitee */
	email?: string | null;
	/** The scope of the invitee */
	scope?: string | null;
};

export type DeepgramListProjectKeysV1Response = {
	api_keys?: Array<DeepgramListProjectKeysV1ResponseApiKeysItems> | null;
};

export type DeepgramListProjectKeysV1ResponseApiKeysItems = {
	member?: DeepgramListProjectKeysV1ResponseApiKeysItemsMember | null;
	api_key?: DeepgramListProjectKeysV1ResponseApiKeysItemsApiKey | null;
};

export type DeepgramListProjectKeysV1ResponseApiKeysItemsApiKey = {
	api_key_id?: string | null;
	comment?: string | null;
	scopes?: Array<string> | null;
	created?: string | null;
};

export type DeepgramListProjectKeysV1ResponseApiKeysItemsMember = {
	member_id?: string | null;
	email?: string | null;
};

export type DeepgramListProjectMemberScopesV1Response = {
	/** The API scopes of the member */
	scopes?: Array<string> | null;
};

export type DeepgramListProjectMembersV1Response = {
	members?: Array<DeepgramListProjectMembersV1ResponseMembersItems> | null;
};

export type DeepgramListProjectMembersV1ResponseMembersItems = {
	/** The unique identifier of the member */
	member_id?: string | null;
	/** The API scopes of the member */
	scopes?: Array<string> | null;
	email?: string | null;
	first_name?: string | null;
	last_name?: string | null;
};

export type DeepgramListProjectPurchasesV1Response = {
	orders?: Array<DeepgramListProjectPurchasesV1ResponseOrdersItems> | null;
};

export type DeepgramListProjectPurchasesV1ResponseOrdersItems = {
	order_id?: string | null;
	expiration?: string | null;
	created?: string | null;
	amount?: string | null;
	units?: string | null;
	order_type?: string | null;
};

export type DeepgramListProjectRequestsV1Response = {
	/** The page number of the paginated response */
	page?: number | null;
	/** The number of results per page */
	limit?: number | null;
	requests?: Array<DeepgramProjectRequestResponse> | null;
};

export type DeepgramListProjectsV1Response = {
	projects?: Array<DeepgramListProjectsV1ResponseProjectsItems> | null;
};

export type DeepgramListProjectsV1ResponseProjectsItems = {
	/** The unique identifier of the project */
	project_id?: string | null;
	/** The name of the project */
	name?: string | null;
};

/** Accepted response for asynchronous transcription requests */
export type DeepgramListenV1AcceptedResponse = {
	/** Unique identifier for tracking the asynchronous request */
	request_id?: string | null;
};

/** The standard transcription response */
export type DeepgramListenV1Response = {
	metadata?: DeepgramListenV1ResponseMetadata | null;
	results?: DeepgramListenV1ResponseResults | null;
};

export type DeepgramListenV1ResponseMetadata = {
	transaction_key?: string | null;
	request_id?: string | null;
	sha256?: string | null;
	created?: string | null;
	duration?: number | null;
	channels?: number | null;
	models?: Array<string> | null;
	model_info?: DeepgramListenV1ResponseMetadataModelInfo | null;
	/** The diarizer that produced the speaker labels. Present only when a diarizer ran. */
	diarize_info?: DeepgramListenV1ResponseMetadataDiarizeInfo | null;
	summary_info?: DeepgramListenV1ResponseMetadataSummaryInfo | null;
	sentiment_info?: DeepgramListenV1ResponseMetadataSentimentInfo | null;
	topics_info?: DeepgramListenV1ResponseMetadataTopicsInfo | null;
	intents_info?: DeepgramListenV1ResponseMetadataIntentsInfo | null;
	tags?: Array<string> | null;
};

/** The diarizer that produced the speaker labels. Present only when a diarizer ran. */
export type DeepgramListenV1ResponseMetadataDiarizeInfo = {
	/** The diarizer model UUID */
	model_uuid?: string | null;
	/** The diarizer arch, such as `v1` or `v2` */
	arch?: string | null;
};

export type DeepgramListenV1ResponseMetadataIntentsInfo = {
	model_uuid?: string | null;
	input_tokens?: number | null;
	output_tokens?: number | null;
};

export type DeepgramListenV1ResponseMetadataModelInfo = Record<
	string,
	DeepgramJsonValue
>;

export type DeepgramListenV1ResponseMetadataSentimentInfo = {
	model_uuid?: string | null;
	input_tokens?: number | null;
	output_tokens?: number | null;
};

export type DeepgramListenV1ResponseMetadataSummaryInfo = {
	model_uuid?: string | null;
	input_tokens?: number | null;
	output_tokens?: number | null;
};

export type DeepgramListenV1ResponseMetadataTopicsInfo = {
	model_uuid?: string | null;
	input_tokens?: number | null;
	output_tokens?: number | null;
};

export type DeepgramListenV1ResponseResults = {
	channels?: DeepgramListenV1ResponseResultsChannels | null;
	utterances?: DeepgramListenV1ResponseResultsUtterances | null;
	summary?: DeepgramListenV1ResponseResultsSummary | null;
	topics?: DeepgramSharedTopics | null;
	intents?: DeepgramSharedIntents | null;
	sentiments?: DeepgramSharedSentiments | null;
};

export type DeepgramListenV1ResponseResultsChannels =
	Array<DeepgramListenV1ResponseResultsChannelsItems>;

export type DeepgramListenV1ResponseResultsChannelsItems = {
	search?: Array<DeepgramListenV1ResponseResultsChannelsItemsSearchItems> | null;
	alternatives?: Array<DeepgramListenV1ResponseResultsChannelsItemsAlternativesItems> | null;
	detected_language?: string | null;
};

export type DeepgramListenV1ResponseResultsChannelsItemsAlternativesItems = {
	transcript?: string | null;
	confidence?: number | null;
	/** [BCP-47](https://tools.ietf.org/html/bcp47) language tags of the languages detected in the transcript, sorted by word count in descending order. Only present when `language=multi`. Can be absent on audio that switches languages. */
	languages?: Array<string> | null;
	/** The `language_hint` values for the request, normalized: codes are returned in canonical form (`ES` → `es`, `zh-hk` → `zh-HK`), and a regional code the model has no tag for is returned as its base language (`en-GB` → `en`). Returned on every Nova-3 multilingual response… */
	languages_hinted?: Array<string> | null;
	words?: Array<DeepgramListenV1ResponseResultsChannelsItemsAlternativesItemsWordsItems> | null;
	paragraphs?: DeepgramListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphs | null;
	entities?: Array<DeepgramListenV1ResponseResultsChannelsItemsAlternativesItemsEntitiesItems> | null;
	summaries?: Array<DeepgramListenV1ResponseResultsChannelsItemsAlternativesItemsSummariesItems> | null;
	topics?: Array<DeepgramListenV1ResponseResultsChannelsItemsAlternativesItemsTopicsItems> | null;
};

export type DeepgramListenV1ResponseResultsChannelsItemsAlternativesItemsEntitiesItems =
	{
		label?: string | null;
		value?: string | null;
		raw_value?: string | null;
		confidence?: string | null;
		start_word?: string | null;
		end_word?: string | null;
	};

export type DeepgramListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphs =
	{
		transcript?: string | null;
		paragraphs?: Array<DeepgramListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItems> | null;
	};

export type DeepgramListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItems =
	{
		sentences?: Array<DeepgramListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSentencesItems> | null;
		speaker?: number | null;
		num_words?: number | null;
		start?: string | null;
		end?: string | null;
	};

export type DeepgramListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSentencesItems =
	{
		text?: string | null;
		start?: string | null;
		end?: string | null;
	};

export type DeepgramListenV1ResponseResultsChannelsItemsAlternativesItemsSummariesItems =
	{
		summary?: string | null;
		start_word?: string | null;
		end_word?: string | null;
	};

export type DeepgramListenV1ResponseResultsChannelsItemsAlternativesItemsTopicsItems =
	{
		text?: string | null;
		start_word?: string | null;
		end_word?: string | null;
		topics?: Array<string> | null;
	};

export type DeepgramListenV1ResponseResultsChannelsItemsAlternativesItemsWordsItems =
	{
		word?: string | null;
		start?: string | null;
		end?: string | null;
		confidence?: string | null;
		/** [BCP-47](https://tools.ietf.org/html/bcp47) language tag of the word's detected language. Only present when `language=multi`. Can be absent on audio that switches languages. */
		language?: string | null;
		/** The speaker of the word, present when diarization is enabled */
		speaker?: number | null;
		/** Confidence in the speaker assignment. Returned only for pre-recorded diarization; not available for streaming */
		speaker_confidence?: string | null;
	};

export type DeepgramListenV1ResponseResultsChannelsItemsSearchItems = {
	query?: string | null;
	hits?: Array<DeepgramListenV1ResponseResultsChannelsItemsSearchItemsHitsItems> | null;
};

export type DeepgramListenV1ResponseResultsChannelsItemsSearchItemsHitsItems = {
	confidence?: string | null;
	start?: string | null;
	end?: string | null;
	snippet?: string | null;
};

export type DeepgramListenV1ResponseResultsSummary = {
	result?: string | null;
	short?: string | null;
};

export type DeepgramListenV1ResponseResultsUtterances =
	Array<DeepgramListenV1ResponseResultsUtterancesItems>;

export type DeepgramListenV1ResponseResultsUtterancesItems = {
	start?: string | null;
	end?: string | null;
	confidence?: string | null;
	channel?: number | null;
	transcript?: string | null;
	/** [BCP-47](https://tools.ietf.org/html/bcp47) language tags of the languages detected in the utterance, sorted by word count in descending order. Only present when `language=multi`. */
	languages?: Array<string> | null;
	words?: Array<DeepgramListenV1ResponseResultsUtterancesItemsWordsItems> | null;
	speaker?: number | null;
	id?: string | null;
};

export type DeepgramListenV1ResponseResultsUtterancesItemsWordsItems = {
	word?: string | null;
	start?: string | null;
	end?: string | null;
	confidence?: string | null;
	/** [BCP-47](https://tools.ietf.org/html/bcp47) language tag of the word's detected language. Only present when `language=multi`. Can be absent on audio that switches languages. */
	language?: string | null;
	speaker?: number | null;
	speaker_confidence?: string | null;
	punctuated_word?: string | null;
};

/** A single request */
export type DeepgramProjectRequestResponse = {
	/** The unique identifier of the request */
	request_id?: string | null;
	/** The unique identifier of the project */
	project_uuid?: string | null;
	/** The date and time the request was created */
	created?: string | null;
	/** The API path of the request */
	path?: string | null;
	/** The unique identifier of the API key */
	api_key_id?: string | null;
	/** The response of the request */
	response?: DeepgramProjectRequestResponseResponse | null;
	/** The response code of the request */
	code?: number | null;
	/** The deployment type */
	deployment?: string | null;
	/** The callback URL for the request */
	callback?: string | null;
};

/** The response of the request */
export type DeepgramProjectRequestResponseResponse = Record<
	string,
	DeepgramJsonValue
>;

/** The standard text response */
export type DeepgramReadV1Response = {
	metadata?: DeepgramReadV1ResponseMetadata | null;
	results?: DeepgramReadV1ResponseResults | null;
};

export type DeepgramReadV1ResponseMetadata =
	DeepgramReadV1ResponseMetadataMetadata & {
		metadata?: DeepgramReadV1ResponseMetadataMetadata | null;
	};

export type DeepgramReadV1ResponseMetadataMetadata = {
	request_id?: string | null;
	created?: string | null;
	language?: string | null;
	summary_info?: DeepgramReadV1ResponseMetadataMetadataSummaryInfo | null;
	sentiment_info?: DeepgramReadV1ResponseMetadataMetadataSentimentInfo | null;
	topics_info?: DeepgramReadV1ResponseMetadataMetadataTopicsInfo | null;
	intents_info?: DeepgramReadV1ResponseMetadataMetadataIntentsInfo | null;
};

export type DeepgramReadV1ResponseMetadataMetadataIntentsInfo = {
	model_uuid?: string | null;
	input_tokens?: number | null;
	output_tokens?: number | null;
};

export type DeepgramReadV1ResponseMetadataMetadataSentimentInfo = {
	model_uuid?: string | null;
	input_tokens?: number | null;
	output_tokens?: number | null;
};

export type DeepgramReadV1ResponseMetadataMetadataSummaryInfo = {
	model_uuid?: string | null;
	input_tokens?: number | null;
	output_tokens?: number | null;
};

export type DeepgramReadV1ResponseMetadataMetadataTopicsInfo = {
	model_uuid?: string | null;
	input_tokens?: number | null;
	output_tokens?: number | null;
};

export type DeepgramReadV1ResponseResults = {
	summary?: DeepgramReadV1ResponseResultsSummary | null;
	topics?: DeepgramSharedTopics | null;
	intents?: DeepgramSharedIntents | null;
	sentiments?: DeepgramSharedSentiments | null;
};

/** Output whenever `summary=true` is used */
export type DeepgramReadV1ResponseResultsSummary = {
	text?: string | null;
	results?: DeepgramReadV1ResponseResultsSummaryResults | null;
};

export type DeepgramReadV1ResponseResultsSummaryResults = {
	summary?: DeepgramReadV1ResponseResultsSummaryResultsSummary | null;
};

export type DeepgramReadV1ResponseResultsSummaryResultsSummary = {
	text?: string | null;
};

/** Output whenever `intents=true` is used */
export type DeepgramSharedIntents = {
	segments?: Array<DeepgramSharedIntentsSegmentsItems> | null;
};

export type DeepgramSharedIntentsSegmentsItems = {
	text?: string | null;
	start_word?: number | null;
	end_word?: number | null;
	intents?: Array<DeepgramSharedIntentsSegmentsItemsIntentsItems> | null;
};

export type DeepgramSharedIntentsSegmentsItemsIntentsItems = {
	intent?: string | null;
	confidence_score?: number | null;
};

/** Output whenever `sentiment=true` is used */
export type DeepgramSharedSentiments = {
	segments?: Array<DeepgramSharedSentimentsSegmentsItems> | null;
	average?: DeepgramSharedSentimentsAverage | null;
};

export type DeepgramSharedSentimentsAverage = {
	sentiment?: string | null;
	sentiment_score?: number | null;
};

export type DeepgramSharedSentimentsSegmentsItems = {
	text?: string | null;
	start_word?: number | null;
	end_word?: number | null;
	sentiment?: string | null;
	sentiment_score?: number | null;
};

/** Output whenever `topics=true` is used */
export type DeepgramSharedTopics = {
	segments?: Array<DeepgramSharedTopicsSegmentsItems> | null;
};

export type DeepgramSharedTopicsSegmentsItems = {
	text?: string | null;
	start_word?: number | null;
	end_word?: number | null;
	topics?: Array<DeepgramSharedTopicsSegmentsItemsTopicsItems> | null;
};

export type DeepgramSharedTopicsSegmentsItemsTopicsItems = {
	topic?: string | null;
	confidence_score?: number | null;
};

export type DeepgramUpdateProjectMemberScopesV1Response = {
	/** confirmation message */
	message?: string | null;
};

export type DeepgramUpdateProjectV1Response = {
	/** confirmation message */
	message?: string | null;
};

export type DeepgramUsageBreakdownV1Response = {
	/** Start date of the usage period */
	start?: string | null;
	/** End date of the usage period */
	end?: string | null;
	resolution?: DeepgramUsageBreakdownV1ResponseResolution | null;
	results?: Array<DeepgramUsageBreakdownV1ResponseResultsItems> | null;
};

export type DeepgramUsageBreakdownV1ResponseResolution = {
	/** Time unit for the resolution */
	units?: string | null;
	/** Amount of units */
	amount?: number | null;
};

export type DeepgramUsageBreakdownV1ResponseResultsItems = {
	/** Audio hours processed */
	hours?: string | null;
	/** Total hours including all processing */
	total_hours?: string | null;
	/** Agent hours used */
	agent_hours?: string | null;
	/** Number of input tokens */
	tokens_in?: number | null;
	/** Number of output tokens */
	tokens_out?: number | null;
	/** Number of text-to-speech characters processed */
	tts_characters?: number | null;
	/** Number of requests */
	requests?: number | null;
	grouping?: DeepgramUsageBreakdownV1ResponseResultsItemsGrouping | null;
};

export type DeepgramUsageBreakdownV1ResponseResultsItemsGrouping = {
	/** Start date for this group */
	start?: string | null;
	/** End date for this group */
	end?: string | null;
	/** Optional accessor identifier */
	accessor?: string | null;
	/** Optional endpoint identifier */
	endpoint?: string | null;
	/** Optional feature set identifier */
	feature_set?: string | null;
	models?: Array<string> | null;
	/** Optional method identifier */
	method?: string | null;
	/** Optional list of tags, null unless grouped by tags. */
	tags?: Array<string> | null;
	/** Optional deployment identifier */
	deployment?: string | null;
};

export type DeepgramUsageFieldsV1Response = {
	/** List of tags associated with the project */
	tags?: Array<string> | null;
	/** List of models available for the project. */
	models?: Array<DeepgramUsageFieldsV1ResponseModelsItems> | null;
	/** Processing methods supported by the API */
	processing_methods?: Array<string> | null;
	/** API features available to the project */
	features?: Array<string> | null;
};

export type DeepgramUsageFieldsV1ResponseModelsItems = {
	/** Name of the model. */
	name?: string | null;
	/** The language supported by the model (IETF language tag). */
	language?: string | null;
	/** Version identifier of the model, typically with a date and a revision number. */
	version?: string | null;
	/** Unique identifier for the model. */
	model_id?: string | null;
};

export type DeepgramListenV1MediaTranscribeResponse200 =
	| DeepgramListenV1Response
	| DeepgramListenV1AcceptedResponse;

export type DeepgramOperationInputs = {
	'audio.generate': {
		/** Opts out requests from the Deepgram Model Improvement Program. Refer to our Docs for pricing impacts before setting this to true. https://dpgr.am/deepgram-mip */
		mip_opt_out?: boolean;
		/** Label your requests for the purpose of identification during usage reporting */
		tag?: DeepgramV2SpeakPostParametersTagInput;
		/** The bitrate of the audio in bits per second. Choose from predefined ranges or specific values based on the encoding type. */
		bit_rate?: DeepgramV2SpeakPostParametersBitRateInput;
		/** Container specifies the file format wrapper for the output audio. The available options depend on the encoding type. */
		container?: DeepgramV2SpeakPostParametersContainerInput;
		/** Encoding allows you to specify the expected encoding of your audio output */
		encoding?: DeepgramV2SpeakPostParametersEncodingInput;
		/** Expressive range of the generated speech, on a calm-to-animated axis. Accepted values: `-2`, `-1`, `0`, `1`, `2`. `0` (the default) is the voice's tuned delivery and the production-validated setting, with `-2` the calm end of the range and `2` the animated end. Supported on all Flux voices;… */
		expressivity?: DeepgramV2SpeakPostParametersExpressivityInput;
		/** Flux TTS model used to synthesize the submitted text, in the form `flux-{voice}-{language}` (for example, `flux-alexis-en`). Required; unlike the v1 (Aura) endpoint there is no default and only flux models are accepted. */
		model: string;
		/** Normalizes the loudness of the generated speech to a consistent level across voices and requests. On by default; set to `false` to opt out. Peak limiting is applied either way. */
		normalize_volume?: boolean;
		/** Sample Rate specifies the sample rate for the output audio. Based on the encoding, different sample rates are supported. For some encodings, the sample rate is not configurable */
		sample_rate?: DeepgramV2SpeakPostParametersSampleRateInput;
		/** Speaking rate multiplier that adjusts the pace of generated speech while preserving natural prosody and voice quality. Accepted values run `0.5` to `1.5` in `0.05` increments. Not yet supported in all languages. When the text contains an inline pause marker, speed is capped at `1.15`… */
		speed?: number;
		/** Processing priority for asynchronous (callback) requests. The only supported value is low. */
		priority?: DeepgramV2SpeakPostParametersPriorityInput;
		/** The text content to be converted to speech. For English, German, Dutch, French, Hindi, Italian, Japanese, Portuguese, Russian and Spanish, the server normalizes the text (numbers, dates, abbreviations) before synthesis; the other languages are in Early Access without text normalization, so write… */
		text: string;
	};
	'audio.generateLegacy': {
		/** Opts out requests from the Deepgram Model Improvement Program. Refer to our Docs for pricing impacts before setting this to true. https://dpgr.am/deepgram-mip */
		mip_opt_out?: boolean;
		/** Label your requests for the purpose of identification during usage reporting */
		tag?: DeepgramV1SpeakPostParametersTagInput;
		/** The bitrate of the audio in bits per second. Choose from predefined ranges or specific values based on the encoding type. */
		bit_rate?: DeepgramV1SpeakPostParametersBitRateInput;
		/** Container specifies the file format wrapper for the output audio. The available options depend on the encoding type. */
		container?: DeepgramV1SpeakPostParametersContainerInput;
		/** Encoding allows you to specify the expected encoding of your audio output */
		encoding?: DeepgramV1SpeakPostParametersEncodingInput;
		/** AI model used to process submitted text */
		model?: DeepgramV1SpeakPostParametersModelInput;
		/** Sample Rate specifies the sample rate for the output audio. Based on the encoding, different sample rates are supported. For some encodings, the sample rate is not configurable */
		sample_rate?: DeepgramV1SpeakPostParametersSampleRateInput;
		/** Speaking rate multiplier that adjusts the pace of generated speech while preserving natural prosody and voice quality. Not yet supported in all languages. */
		speed?: number;
		/** The text content to be converted to speech */
		text: string;
	};
	'balances.get': {
		/** The unique identifier of the project */
		project_id: string;
		/** The unique identifier of the balance */
		balance_id: string;
	};
	'balances.list': {
		/** The unique identifier of the project */
		project_id: string;
	};
	'billing.listBreakdowns': {
		/** The unique identifier of the project */
		project_id: string;
		/** Start date of the requested date range. Format accepted is YYYY-MM-DD */
		start?: string;
		/** End date of the requested date range. Format accepted is YYYY-MM-DD */
		end?: string;
		/** Filter for requests where a specific accessor was used */
		accessor?: string;
		/** Filter for requests where a specific deployment was used */
		deployment?: DeepgramV1ProjectsProjectIdBillingBreakdownGetParametersDeploymentInput;
		/** Filter for requests where a specific tag was used */
		tag?: string;
		/** Filter requests by line item (e.g. streaming::nova-3) */
		line_item?: string;
		/** Group billing breakdown by one or more dimensions (accessor, deployment, line_item, tags) */
		grouping?: Array<DeepgramV1ProjectsProjectIdBillingBreakdownGetParametersGroupingSchemaItemsInput>;
	};
	'configurations.create': {
		/** The unique identifier of the project */
		project_id: string;
		/** A valid JSON string representing the agent block of a Settings message */
		config: string;
		/** A map of arbitrary key-value pairs for labeling or organizing the agent configuration */
		metadata?: Record<string, string>;
		/** API version. Defaults to 1 */
		api_version?: number;
	};
	'configurations.delete': {
		/** The unique identifier of the project */
		project_id: string;
		/** The unique identifier of the agent configuration */
		agent_id: string;
	};
	'configurations.get': {
		/** The unique identifier of the project */
		project_id: string;
		/** The unique identifier of the agent configuration */
		agent_id: string;
	};
	'configurations.list': {
		/** The unique identifier of the project */
		project_id: string;
	};
	'configurations.update': {
		/** The unique identifier of the project */
		project_id: string;
		/** The unique identifier of the agent configuration */
		agent_id: string;
		/** A map of string key-value pairs to associate with this agent configuration */
		metadata: Record<string, string>;
	};
	'fields.listForBilling': {
		/** The unique identifier of the project */
		project_id: string;
		/** Start date of the requested date range. Format accepted is YYYY-MM-DD */
		start?: string;
		/** End date of the requested date range. Format accepted is YYYY-MM-DD */
		end?: string;
	};
	'fields.listForUsage': {
		/** The unique identifier of the project */
		project_id: string;
		/** Start date of the requested date range. Format accepted is YYYY-MM-DD */
		start?: string;
		/** End date of the requested date range. Format accepted is YYYY-MM-DD */
		end?: string;
	};
	'invites.create': {
		/** The unique identifier of the project */
		project_id: string;
		/** The email address of the invitee */
		email: string;
		/** The scope of the invitee */
		scope: string;
	};
	'invites.delete': {
		/** The unique identifier of the project */
		project_id: string;
		/** The email address of the member */
		email: string;
	};
	'invites.list': {
		/** The unique identifier of the project */
		project_id: string;
	};
	'keys.create': {
		/** The unique identifier of the project */
		project_id: string;
		comment: string;
		scopes: Array<string>;
		tags?: Array<string>;
		expiration_date?: string;
		time_to_live_in_seconds?: number;
	};
	'keys.delete': {
		/** The unique identifier of the project */
		project_id: string;
		/** The unique identifier of the API key */
		key_id: string;
	};
	'keys.get': {
		/** The unique identifier of the project */
		project_id: string;
		/** The unique identifier of the API key */
		key_id: string;
	};
	'keys.list': {
		/** The unique identifier of the project */
		project_id: string;
		/** Only return keys with a specific status */
		status?: DeepgramV1ProjectsProjectIdKeysGetParametersStatusInput;
	};
	'media.transcribe': {
		/** URL to which we'll make the callback request */
		callback?: string;
		/** HTTP method by which the callback request will be made */
		callback_method?: DeepgramV1ListenPostParametersCallbackMethodInput;
		/** Arbitrary key-value pairs that are attached to the API response for usage in downstream processing */
		extra?: DeepgramV1ListenPostParametersExtraInput;
		/** Recognizes the sentiment throughout a transcript or text */
		sentiment?: boolean;
		/** Summarize content. For Listen API, supports string version option. For Read API, accepts boolean only. */
		summarize?: DeepgramV1ListenPostParametersSummarizeInput;
		/** Label your requests for the purpose of identification during usage reporting */
		tag?: DeepgramV1ListenPostParametersTagInput;
		/** Detect topics throughout a transcript or text */
		topics?: boolean;
		/** Custom topics you want the model to detect within your input audio or text if present Submit up to `100`. */
		custom_topic?: DeepgramV1ListenPostParametersCustomTopicInput;
		/** Sets how the model will interpret strings submitted to the `custom_topic` param. When `strict`, the model will only return topics submitted using the `custom_topic` param. When `extended`, the model will return its own detected topics in addition to those submitted using the `custom_topic` param */
		custom_topic_mode?: DeepgramV1ListenPostParametersCustomTopicModeInput;
		/** Recognizes speaker intent throughout a transcript or text */
		intents?: boolean;
		/** Custom intents you want the model to detect within your input audio if present */
		custom_intent?: DeepgramV1ListenPostParametersCustomIntentInput;
		/** Sets how the model will interpret intents submitted to the `custom_intent` param. When `strict`, the model will only return intents submitted using the `custom_intent` param. When `extended`, the model will return its own detected intents in the `custom_intent` param. */
		custom_intent_mode?: DeepgramV1ListenPostParametersCustomIntentModeInput;
		/** Identifies and extracts key entities from content in submitted audio */
		detect_entities?: boolean;
		/** Identifies the dominant language spoken in submitted audio */
		detect_language?: DeepgramV1ListenPostParametersDetectLanguageInput;
		/** Deprecated: use `diarize_model` instead. Recognize speaker changes. Each word in the transcript will be assigned a speaker number starting at 0. */
		diarize?: boolean;
		/** Select and enable a specific diarization model version. Specifying this parameter enables diarization and selects the model — you do not need to also set the deprecated `diarize=true` parameter. For batch, supported values are `latest` (currently v2), `v1`, and `v2`. For streaming, supported… */
		diarize_model?: DeepgramV1ListenPostParametersDiarizeModelInput;
		/** Dictation mode for controlling formatting with dictated speech */
		dictation?: boolean;
		/** Specify the expected encoding of your submitted audio */
		encoding?: DeepgramV1ListenPostParametersEncodingInput;
		/** Filler Words can help transcribe interruptions in your audio, like "uh" and "um" */
		filler_words?: boolean;
		/** Key term prompting improves recognition of specialized terminology and brands. Only compatible with Nova-3. `keyterm` accepts plain terms only. Unlike the legacy `keywords` feature, it does not support weights or intensifiers. Appending one (for example, `keyterm=term:0.15`) is not rejected—the… */
		keyterm?: Array<string>;
		/** Keywords can boost or suppress specialized terminology and brands. `keywords` is not supported with Nova-3 models; use `keyterm` instead. */
		keywords?: DeepgramV1ListenPostParametersKeywordsInput;
		/** The [BCP-47 language tag](https://tools.ietf.org/html/bcp47) that hints at the primary spoken language. Depending on the Model and API endpoint you choose only certain languages are available */
		language?: string;
		/** Biases language detection toward one or more languages on Nova-3 multilingual (`model=nova-3&language=multi`); ignored with any other `language`. Repeat the parameter to pass several codes, for example `language_hint=en&language_hint=es`. A code that is not in the [Nova-3 multilingual… */
		language_hint?: DeepgramV1ListenPostParametersLanguageHintInput;
		/** Spoken measurements will be converted to their corresponding abbreviations */
		measurements?: boolean;
		/** AI model used to process submitted audio */
		model?: DeepgramV1ListenPostParametersModelInput;
		/** Transcribe each audio channel independently */
		multichannel?: boolean;
		/** Numerals converts numbers from written format to numerical format */
		numerals?: boolean;
		/** Splits audio into paragraphs to improve transcript readability */
		paragraphs?: boolean;
		/** Profanity Filter looks for recognized profanity and converts it to the nearest recognized non-profane word or removes it from the transcript completely */
		profanity_filter?: boolean;
		/** Add punctuation and capitalization to the transcript */
		punctuate?: boolean;
		/** Redaction removes sensitive information from your transcripts */
		redact?: DeepgramV1ListenPostParametersRedactInput;
		/** Replaces the values of user-supplied text parameters (`keyterm`, `keywords`, `replace`, `search`, `extra`, `custom_topic`, and `custom_intent`) with `[REDACTED]` in this request's usage records. Does not affect transcription, the response, `tag`, or `callback`. Independent of `mip_opt_out`.… */
		redact_usage?: boolean;
		/** Search for terms or phrases in submitted audio and replaces them */
		replace?: DeepgramV1ListenPostParametersReplaceInput;
		/** Search for terms or phrases in submitted audio */
		search?: DeepgramV1ListenPostParametersSearchInput;
		/** Apply formatting to transcript output. When set to true, additional formatting will be applied to transcripts to improve readability */
		smart_format?: boolean;
		/** Segments speech into meaningful semantic units */
		utterances?: boolean;
		/** Seconds to wait before detecting a pause between words in submitted audio */
		utt_split?: number;
		/** Version of an AI model to use */
		version?: DeepgramV1ListenPostParametersVersionInput;
		/** Opts out requests from the Deepgram Model Improvement Program. Refer to our Docs for pricing impacts before setting this to true. https://dpgr.am/deepgram-mip */
		mip_opt_out?: boolean;
		url: string;
	};
	'members.delete': {
		/** The unique identifier of the project */
		project_id: string;
		/** The unique identifier of the Member */
		member_id: string;
	};
	'members.list': {
		/** The unique identifier of the project */
		project_id: string;
	};
	'models.get': {
		/** The specific UUID of the model */
		model_id: string;
	};
	'models.getForProject': {
		/** The unique identifier of the project */
		project_id: string;
		/** The specific UUID of the model */
		model_id: string;
	};
	'models.list': {
		/** returns non-latest versions of models */
		include_outdated?: boolean;
	};
	'models.listForAgents': Record<string, never>;
	'models.listForProject': {
		/** The unique identifier of the project */
		project_id: string;
		/** returns non-latest versions of models */
		include_outdated?: boolean;
	};
	'projects.delete': {
		/** The unique identifier of the project */
		project_id: string;
	};
	'projects.get': {
		/** The unique identifier of the project */
		project_id: string;
		/** Number of results to return per page. Default 10. Range [1,1000] */
		limit?: number;
		/** Navigate and return the results to retrieve specific portions of information of the response */
		page?: number;
	};
	'projects.leave': {
		/** The unique identifier of the project */
		project_id: string;
	};
	'projects.list': Record<string, never>;
	'projects.update': {
		/** The unique identifier of the project */
		project_id: string;
		/** The name of the project */
		name?: string;
	};
	'purchases.list': {
		/** The unique identifier of the project */
		project_id: string;
		/** Number of results to return per page. Default 10. Range [1,1000] */
		limit?: number;
	};
	'requests.get': {
		/** The unique identifier of the project */
		project_id: string;
		/** The unique identifier of the request */
		request_id: string;
	};
	'requests.list': {
		/** The unique identifier of the project */
		project_id: string;
		/** Start date of the requested date range. Formats accepted are YYYY-MM-DD, YYYY-MM-DDTHH:MM:SS, or YYYY-MM-DDTHH:MM:SS+HH:MM */
		start?: string;
		/** End date of the requested date range. Formats accepted are YYYY-MM-DD, YYYY-MM-DDTHH:MM:SS, or YYYY-MM-DDTHH:MM:SS+HH:MM */
		end?: string;
		/** Number of results to return per page. Default 10. Range [1,1000] */
		limit?: number;
		/** Navigate and return the results to retrieve specific portions of information of the response */
		page?: number;
		/** Filter for requests where a specific accessor was used */
		accessor?: string;
		/** Filter for a specific request id */
		request_id?: string;
		/** Filter for requests where a specific deployment was used */
		deployment?: DeepgramV1ProjectsProjectIdRequestsGetParametersDeploymentInput;
		/** Filter for requests where a specific endpoint was used */
		endpoint?: DeepgramV1ProjectsProjectIdRequestsGetParametersEndpointInput;
		/** Filter for requests where a specific method was used */
		method?: DeepgramV1ProjectsProjectIdRequestsGetParametersMethodInput;
		/** Filter for requests that succeeded (status code < 300) or failed (status code >=400) */
		status?: DeepgramV1ProjectsProjectIdRequestsGetParametersStatusInput;
	};
	'scopes.list': {
		/** The unique identifier of the project */
		project_id: string;
		/** The unique identifier of the Member */
		member_id: string;
	};
	'scopes.update': {
		/** The unique identifier of the project */
		project_id: string;
		/** The unique identifier of the Member */
		member_id: string;
		/** A scope to update */
		scope: string;
	};
	'text.analyze': {
		/** URL to which we'll make the callback request */
		callback?: string;
		/** HTTP method by which the callback request will be made */
		callback_method?: DeepgramV1ReadPostParametersCallbackMethodInput;
		/** Recognizes the sentiment throughout a transcript or text */
		sentiment?: boolean;
		/** Summarize content. For Listen API, supports string version option. For Read API, accepts boolean only. */
		summarize?: DeepgramV1ReadPostParametersSummarizeInput;
		/** Label your requests for the purpose of identification during usage reporting */
		tag?: DeepgramV1ReadPostParametersTagInput;
		/** Detect topics throughout a transcript or text */
		topics?: boolean;
		/** Custom topics you want the model to detect within your input audio or text if present Submit up to `100`. */
		custom_topic?: DeepgramV1ReadPostParametersCustomTopicInput;
		/** Sets how the model will interpret strings submitted to the `custom_topic` param. When `strict`, the model will only return topics submitted using the `custom_topic` param. When `extended`, the model will return its own detected topics in addition to those submitted using the `custom_topic` param */
		custom_topic_mode?: DeepgramV1ReadPostParametersCustomTopicModeInput;
		/** Recognizes speaker intent throughout a transcript or text */
		intents?: boolean;
		/** Custom intents you want the model to detect within your input audio if present */
		custom_intent?: DeepgramV1ReadPostParametersCustomIntentInput;
		/** Sets how the model will interpret intents submitted to the `custom_intent` param. When `strict`, the model will only return intents submitted using the `custom_intent` param. When `extended`, the model will return its own detected intents in the `custom_intent` param. */
		custom_intent_mode?: DeepgramV1ReadPostParametersCustomIntentModeInput;
		/** The [BCP-47 language tag](https://tools.ietf.org/html/bcp47) that hints at the primary spoken language. Depending on the Model and API endpoint you choose only certain languages are available */
		language?: string;
		/** A URL pointing to the text source */
		url?: string;
		/** The plain text to analyze */
		text?: string;
	};
	'tokens.grant': {
		/** Time to live in seconds for the token. Defaults to 30 seconds. */
		ttl_seconds?: number;
	};
	'usage.getBreakdown': {
		/** The unique identifier of the project */
		project_id: string;
		/** Start date of the requested date range. Format accepted is YYYY-MM-DD */
		start?: string;
		/** End date of the requested date range. Format accepted is YYYY-MM-DD */
		end?: string;
		/** Common usage grouping parameters */
		grouping?: DeepgramV1ProjectsProjectIdUsageBreakdownGetParametersGroupingInput;
		/** Filter for requests where a specific accessor was used */
		accessor?: string;
		/** Filter for requests where alternatives were used */
		alternatives?: boolean;
		/** Filter for requests where callback method was used */
		callback_method?: boolean;
		/** Filter for requests where callback was used */
		callback?: boolean;
		/** Filter for requests where channels were used */
		channels?: boolean;
		/** Filter for requests where custom intent mode was used */
		custom_intent_mode?: boolean;
		/** Filter for requests where custom intent was used */
		custom_intent?: boolean;
		/** Filter for requests where custom topic mode was used */
		custom_topic_mode?: boolean;
		/** Filter for requests where custom topic was used */
		custom_topic?: boolean;
		/** Filter for requests where a specific deployment was used */
		deployment?: DeepgramV1ProjectsProjectIdUsageBreakdownGetParametersDeploymentInput;
		/** Filter for requests where detect entities was used */
		detect_entities?: boolean;
		/** Filter for requests where detect language was used */
		detect_language?: boolean;
		/** Filter for requests where diarize was used */
		diarize?: boolean;
		/** Filter for requests where dictation was used */
		dictation?: boolean;
		/** Filter for requests where encoding was used */
		encoding?: boolean;
		/** Filter for requests where a specific endpoint was used */
		endpoint?: DeepgramV1ProjectsProjectIdUsageBreakdownGetParametersEndpointInput;
		/** Filter for requests where extra was used */
		extra?: boolean;
		/** Filter for requests where filler words was used */
		filler_words?: boolean;
		/** Filter for requests where intents was used */
		intents?: boolean;
		/** Filter for requests where keyterm was used */
		keyterm?: boolean;
		/** Filter for requests where keywords was used */
		keywords?: boolean;
		/** Filter for requests where language was used */
		language?: boolean;
		/** Filter for requests where measurements were used */
		measurements?: boolean;
		/** Filter for requests where a specific method was used */
		method?: DeepgramV1ProjectsProjectIdUsageBreakdownGetParametersMethodInput;
		/** Filter for requests where a specific model uuid was used */
		model?: string;
		/** Filter for requests where multichannel was used */
		multichannel?: boolean;
		/** Filter for requests where numerals were used */
		numerals?: boolean;
		/** Filter for requests where paragraphs were used */
		paragraphs?: boolean;
		/** Filter for requests where profanity filter was used */
		profanity_filter?: boolean;
		/** Filter for requests where punctuate was used */
		punctuate?: boolean;
		/** Filter for requests where redact was used */
		redact?: boolean;
		/** Filter for requests where replace was used */
		replace?: boolean;
		/** Filter for requests where sample rate was used */
		sample_rate?: boolean;
		/** Filter for requests where search was used */
		search?: boolean;
		/** Filter for requests where sentiment was used */
		sentiment?: boolean;
		/** Filter for requests where smart format was used */
		smart_format?: boolean;
		/** Filter for requests where summarize was used */
		summarize?: boolean;
		/** Filter for requests where a specific tag was used */
		tag?: string;
		/** Filter for requests where topics was used */
		topics?: boolean;
		/** Filter for requests where utt split was used */
		utt_split?: boolean;
		/** Filter for requests where utterances was used */
		utterances?: boolean;
		/** Filter for requests where version was used */
		version?: boolean;
	};
	'variables.create': {
		/** The unique identifier of the project */
		project_id: string;
		/** The variable name, following the DG_<VARIABLE_NAME> format */
		key: string;
		/** The value to substitute. Can be any valid JSON type (string, number, boolean, object, or array) */
		value: DeepgramJsonValue;
		/** API version. Defaults to 1 */
		api_version?: number;
	};
	'variables.delete': {
		/** The unique identifier of the project */
		project_id: string;
		/** The unique identifier of the agent variable */
		variable_id: string;
	};
	'variables.get': {
		/** The unique identifier of the project */
		project_id: string;
		/** The unique identifier of the agent variable */
		variable_id: string;
	};
	'variables.list': {
		/** The unique identifier of the project */
		project_id: string;
	};
	'variables.update': {
		/** The unique identifier of the project */
		project_id: string;
		/** The unique identifier of the agent variable */
		variable_id: string;
		/** The new value to substitute */
		value: DeepgramJsonValue;
	};
};

export type DeepgramOperationOutputs = {
	'audio.generate': DeepgramSpeakOutput;
	'audio.generateLegacy': DeepgramSpeakOutput;
	'balances.get': DeepgramGetProjectBalanceV1Response;
	'balances.list': DeepgramListProjectBalancesV1Response;
	'billing.listBreakdowns': DeepgramBillingBreakdownV1Response;
	'configurations.create': DeepgramCreateAgentConfigurationV1Response;
	'configurations.delete': DeepgramDeleteAgentConfigurationV1Response;
	'configurations.get': DeepgramAgentConfigurationV1;
	'configurations.list': DeepgramListAgentConfigurationsV1Response;
	'configurations.update': DeepgramAgentConfigurationV1;
	'fields.listForBilling': DeepgramListBillingFieldsV1Response;
	'fields.listForUsage': DeepgramUsageFieldsV1Response;
	'invites.create': DeepgramCreateProjectInviteV1Response;
	'invites.delete': DeepgramDeleteProjectInviteV1Response;
	'invites.list': DeepgramListProjectInvitesV1Response;
	'keys.create': DeepgramCreateKeyV1Response;
	'keys.delete': DeepgramDeleteProjectKeyV1Response;
	'keys.get': DeepgramGetProjectKeyV1Response;
	'keys.list': DeepgramListProjectKeysV1Response;
	'media.transcribe': DeepgramListenV1MediaTranscribeResponse200;
	'members.delete': DeepgramDeleteProjectMemberV1Response;
	'members.list': DeepgramListProjectMembersV1Response;
	'models.get': DeepgramGetModelV1Response;
	'models.getForProject': DeepgramGetModelV1Response;
	'models.list': DeepgramListModelsV1Response;
	'models.listForAgents': DeepgramAgentThinkModelsV1Response;
	'models.listForProject': DeepgramListModelsV1Response;
	'projects.delete': DeepgramDeleteProjectV1Response;
	'projects.get': DeepgramGetProjectV1Response;
	'projects.leave': DeepgramLeaveProjectV1Response;
	'projects.list': DeepgramListProjectsV1Response;
	'projects.update': DeepgramUpdateProjectV1Response;
	'purchases.list': DeepgramListProjectPurchasesV1Response;
	'requests.get': DeepgramGetProjectRequestV1Response;
	'requests.list': DeepgramListProjectRequestsV1Response;
	'scopes.list': DeepgramListProjectMemberScopesV1Response;
	'scopes.update': DeepgramUpdateProjectMemberScopesV1Response;
	'text.analyze': DeepgramReadV1Response;
	'tokens.grant': DeepgramGrantV1Response;
	'usage.getBreakdown': DeepgramUsageBreakdownV1Response;
	'variables.create': DeepgramAgentVariableV1;
	'variables.delete': DeepgramDeleteAgentVariableV1Response;
	'variables.get': DeepgramAgentVariableV1;
	'variables.list': DeepgramListAgentVariablesV1Response;
	'variables.update': DeepgramAgentVariableV1;
};
