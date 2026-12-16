import type { FileOutput } from 'corsair/http';

// Generated from Sendspark's OpenAPI spec (https://raw.githubusercontent.com/sendspark/docs/main/api-reference/openapi.json,
// fetched 2026-12-11); sendspark-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type SendsparkJsonValue =
	| null
	| boolean
	| number
	| string
	| SendsparkJsonValue[]
	| { [key: string]: SendsparkJsonValue | undefined };

export const SENDSPARK_OPERATION_IDS = [
	'campaigns.create',
	'campaigns.get',
	'campaigns.getSettings',
	'campaigns.list',
	'campaigns.updateSettings',
	'health.get',
	'prospects.add',
	'prospects.addBulk',
	'prospects.generate',
	'prospects.generateByCampaign',
	'prospects.getByEmail',
	'prospects.updateBackgroundUrls',
	'transcripts.get',
	'transcripts.getStatus',
	'videoMinutes.addMinutes',
	'videoMinutes.cancelBundle',
	'videoMinutes.listBundles',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.update',
	'workspaces.getIdentifier',
	'workspaces.list',
] as const;

export type SendsparkOperationId = (typeof SENDSPARK_OPERATION_IDS)[number];

export type SendsparkFieldsInput = Record<string, SendsparkJsonValue>;

export type SendsparkModel143Input =
	| 'video_watched'
	| 'video_played'
	| 'video_cta_clicked'
	| 'video_viewed'
	| 'video_liked'
	| 'video_request_received'
	| 'video_generated_dv'
	| 'video_mp4_ready'
	| 'video_generated_error';

export type SendsparkModel217Input =
	| 'video_watched'
	| 'video_played'
	| 'video_cta_clicked'
	| 'video_viewed'
	| 'video_liked'
	| 'video_request_received'
	| 'video_generated_dv'
	| 'video_mp4_ready'
	| 'video_generated_error';

export type SendsparkWebhookMetadataSchemaInput = {
	automation: SendsparkAutomationInput;
};

export type SendsparkWebhookVideoEventsSchemaInput =
	Array<SendsparkModel143Input>;

export type SendsparkAutomationInput = {
	workflowId?: number;
	provider: string;
};

export type SendsparkEventsInput = Array<SendsparkModel217Input>;

export type SendsparkExtraHeadersInput = Array<string>;

export type SendsparkIdentifiersInput = Array<string>;

export type SendsparkModuleInput = 'global' | 'dynamics';

export type SendsparkPayloadDepurationStrategyInput =
	| 'keep-first-valid'
	| 'keep-last-valid';

export type SendsparkProspectDepurationConfigInput = {
	forceCreation?: boolean;
	payloadDepurationStrategy?: SendsparkPayloadDepurationStrategyInput;
};

export type SendsparkProspectListInput =
	Array<SendsparkRequestPayloadProspectSchemaInput>;

export type SendsparkRequestPayloadProspectSchemaInput = {
	_id?: string;
	contactName?: string;
	/** Must be unique for each dynamics videos campaign */
	contactEmail?: string;
	company?: string;
	jobTitle?: string;
	customField?: string;
	backgroundUrl?: string;
	originalBackgroundUrl?: string;
	screenshotUrl?: string;
	webhookUrl?: string;
	webhookEvents?: SendsparkWebhookEventsInput;
	audioUrl?: string;
	valid?: boolean;
	fallbackDataUsed?: boolean;
	fields?: SendsparkFieldsInput;
	hash?: string;
};

export type SendsparkWebhookEventsInput = Array<string>;

export type SendsparkActiveBundleSchema = {
	bundleId?: string | null;
	module?: string | null;
	minutesPerBundle?: number | null;
	bundleCount?: number | null;
	unit?: string | null;
	priceId?: string | null;
	subscriptionItemId?: string | null;
	label?: string | null;
	productName?: string | null;
	unitAmountCents?: number | null;
	totalPriceCents?: number | null;
	status?: SendsparkModel47 | null;
	endsAt?: string | null;
	purchasedAt?: string | null;
	purchasedBy?: string | null;
	interval?: SendsparkModel48 | null;
	cancelingCount?: number | null;
	type?: SendsparkModel49 | null;
	isCustom?: boolean | null;
	isCanceling?: boolean | null;
	quantity?: number | null;
};

export type SendsparkBundlesCancelResponseSchema = {
	status?: string | null;
	endsAt?: string | null;
	message?: string | null;
};

export type SendsparkBundlesGetResponseSchema = {
	bundles?: SendsparkModel45 | null;
	customBundleConfig?: SendsparkCustomBundleConfigSchema | null;
	activeBundles?: SendsparkActiveBundles | null;
	balance?: SendsparkBalance | null;
};

export type SendsparkBundlesUpdateResponseSchema = {
	bundle?: SendsparkUpdatedBundleResult | null;
	addedMinutes?: number | null;
	previousTotalMinutes?: number | null;
	newTotalMinutes?: number | null;
	additionalChargeCents?: number | null;
	balance?: string | null;
};

export type SendsparkCampaignTranscriptResponseSchema = {
	campaignId?: string | null;
	/** The language the transcript is stored under. */
	language?: string | null;
	/** Which recording the transcript describes: `master` is the campaign's own video, `prospect` the personalized render made for one recipient. */
	source?: string | null;
	/** When the transcript was produced. Null for a prospect transcript, which is derived from the master. */
	generatedAt?: string | null;
	/** The whole transcript as plain text, one line per segment. */
	text?: string | null;
	segments?: Array<SendsparkCampaignTranscriptSegmentSchema> | null;
};

/** A block of speech, as the transcription provider divided it. */
export type SendsparkCampaignTranscriptSegmentSchema = {
	/** The speaker the provider attributed the block to. */
	speaker?: string | null;
	/** Seconds from the start of the video. */
	start?: number | null;
	/** Seconds from the start of the video. */
	end?: number | null;
	text?: string | null;
};

export type SendsparkCampaignTranscriptStatusResponseSchema = {
	campaignId?: string | null;
	/** `none` — no transcript was ever requested. `processing` — one is being produced. `ready` — it can be read. `failed` — generation did not succeed. */
	status?: string | null;
	language?: string | null;
	source?: string | null;
	generatedAt?: string | null;
};

export type SendsparkCreateWebhookResponseSchema = Record<
	string,
	SendsparkJsonValue
>;

export type SendsparkCustomBundleConfigSchema = {
	id?: string | null;
	priceId?: string | null;
	tiersMode?: SendsparkTiersMode | null;
	tiers?: SendsparkTiers | null;
	minMinutes?: number | null;
	maxMinutes?: number | null;
	stepMinutes?: number | null;
	quickPicks?: SendsparkQuickPicks | null;
	mostPopular?: number | null;
	label?: string | null;
	recurring?: boolean | null;
	interval?: SendsparkModel46 | null;
};

export type SendsparkDynamicVideosGetProspectResponseSchema = {
	contactEmail?: string | null;
	backgroundUrl?: string | null;
	originalBackgroundUrl?: string | null;
	status?: string | null;
	deletedAt?: string | null;
	valid?: boolean | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	validationDetails?: SendsparkValidationDetails | null;
	contactName?: string | null;
	company?: string | null;
	jobTitle?: string | null;
	id?: string | null;
	shareUrl?: string | null;
	/** HTML code for email embedding */
	emailEmbedHTML?: string | null;
	fields?: SendsparkModel101 | null;
};

export type SendsparkFields = Record<string, SendsparkJsonValue>;

export type SendsparkGetWorkspaceIdByApiKeyResponseSchema = {
	workspaceId?: string | null;
};

export type SendsparkLanguagesGetResponseSchema = {
	name?: string | null;
	placeholders?: SendsparkPlaceholders | null;
	fallbacks?: SendsparkFallbacks | null;
};

export type SendsparkMetadata = {
	version?: number | null;
	migrated?: string | null;
};

export type SendsparkModel100 = {
	validationField?: string | null;
	validationMessage?: string | null;
	validationCode?: string | null;
};

/** Additional fields associated with the prospect */
export type SendsparkModel101 = Record<string, SendsparkJsonValue>;

export type SendsparkModel138 = {
	provider?: string | null;
	link?: string | null;
};

export type SendsparkModel139 = {
	version?: number | null;
	migrated?: string | null;
};

export type SendsparkModel169 = {
	position?: number | null;
	label?: string | null;
	link?: string | null;
};

export type SendsparkModel170 = {
	provider?: string | null;
	link?: string | null;
};

export type SendsparkModel44 = {
	id?: string | null;
	priceId?: string | null;
	minutes?: number | null;
	label?: string | null;
	unitPriceCents?: number | null;
	totalPriceCents?: number | null;
	badge?: string | null;
	sortOrder?: number | null;
};

export type SendsparkModel45 = Array<SendsparkModel44>;

export type SendsparkModel46 = string;

export type SendsparkModel47 = string;

export type SendsparkModel48 = string;

export type SendsparkModel49 = string;

export type SendsparkModel57 = Record<string, SendsparkJsonValue>;

export type SendsparkModifyWebhookResponseSchema = Record<
	string,
	SendsparkJsonValue
>;

export type SendsparkMultivariableLanguagesGetResponseSchema = Record<
	string,
	SendsparkJsonValue
>;

export type SendsparkPlaceholdersGetResponseSchema = {
	word?: string | null;
	replace?: string | null;
};

export type SendsparkResourcesStatus = Record<string, SendsparkJsonValue>;

export type SendsparkResponseBulkUpdateProspectsUrlSchema = {
	/** Number of prospects updated */
	updatedCount?: number | null;
	/** Total number of prospects */
	totalCount?: number | null;
};

export type SendsparkResponseCreateDynamicsCampaignSchema = {
	name?: string | null;
	videoProperties?: SendsparkVideoProperties | null;
	metadata?: SendsparkModel139 | null;
	combinedVideo?: boolean | null;
	dynamicBackground?: boolean | null;
	status?: string | null;
	creator?: string | null;
	folder?: string | null;
	workspace?: string | null;
	videosAssets?: SendsparkVideosAssets | null;
	_id?: string | null;
	createdAt?: string | null;
};

export type SendsparkResponseDynamicModifySettingsSchema = Record<
	string,
	SendsparkJsonValue
>;

export type SendsparkResponseDynamicsVideoAddSchema = Record<
	string,
	SendsparkJsonValue
>;

export type SendsparkResponseModifyDynamicsCampaignSchema = {
	name?: string | null;
	videoProperties?: SendsparkModifiedVideoProperties | null;
	metadata?: SendsparkMetadata | null;
	combinedVideo?: boolean | null;
	dynamicBackground?: boolean | null;
	status?: string | null;
	creator?: string | null;
	folder?: string | null;
	workspace?: string | null;
	videosAssets?: SendsparkVideosAssets | null;
	_id?: string | null;
	createdAt?: string | null;
	/** For managing soft deletes */
	deletedAt?: string | null;
	prospectList?: SendsparkResponsePayloadProspectList | null;
};

export type SendsparkResponsePayloadProspectList =
	Array<SendsparkResponsePayloadProspectSchema>;

export type SendsparkModifiedSharePage = {
	title?: string | null;
	message?: string | null;
	buttons?: SendsparkObject | null;
	calendar?: SendsparkModel170 | null;
	layout?: SendsparkLayout | null;
	transcriptionsViewEnabled?: boolean | null;
};

export type SendsparkUpdatedBundleResult = {
	bundleId?: string | null;
	subscriptionItemId?: string | null;
	minutesPerBundle?: number | null;
	label?: string | null;
	unitPriceCents?: number | null;
	totalPriceCents?: number | null;
};

export type SendsparkModifiedVideoProperties = {
	sharePage?: SendsparkModifiedSharePage | null;
};

export type SendsparkVolumeTierSchema = {
	upTo?: number | null;
	unitAmountCents?: number | null;
};

export type SendsparkWorkspaceResponseSchemadropdownRendering = {
	_id?: string | null;
	name?: string | null;
};

export type SendsparkWorkspaces =
	Array<SendsparkWorkspaceResponseSchemadropdownRendering>;

export type SendsparkWorspacesResponseSchema = {
	workspaces?: SendsparkWorkspaces | null;
};

export type SendsparkActiveBundles = Array<SendsparkActiveBundleSchema>;

export type SendsparkBalance = Record<string, SendsparkJsonValue>;

export type SendsparkButtons = Array<string>;

export type SendsparkDynamicSettingsGetResponseSchema = {
	languages?: SendsparkDynamicSettingsLanguagesGetResponseSchema | null;
	multivariableLanguages?: SendsparkMultivariableLanguagesGetResponseSchema | null;
};

export type SendsparkDynamicSettingsLanguagesGetResponseSchema = {
	en?: SendsparkLanguagesGetResponseSchema | null;
	es?: SendsparkLanguagesGetResponseSchema | null;
	de?: SendsparkLanguagesGetResponseSchema | null;
};

export type SendsparkFallbacks = Array<string>;

export type SendsparkLayout = string;

export type SendsparkObject = Array<SendsparkModel169>;

export type SendsparkPlaceholders =
	Array<SendsparkPlaceholdersGetResponseSchema>;

export type SendsparkQuickPicks = Array<number>;

export type SendsparkResponsePayloadProspectSchema = {
	_id?: string | null;
	campaign?: string | null;
	contactName?: string | null;
	/** Must be unique for each dynamics videos campaign */
	contactEmail?: string | null;
	company?: string | null;
	jobTitle?: string | null;
	backgroundUrl?: string | null;
	originalBackgroundUrl?: string | null;
	screenshotUrl?: string | null;
	webhookUrl?: string | null;
	trimMuxId?: string | null;
	webhookEvents?: SendsparkWebhookEvents | null;
	webhookPaused?: boolean | null;
	audioUrl?: string | null;
	videoLipSyncUrl?: string | null;
	valid?: boolean | null;
	bulkId?: string | null;
	/** Manage constants for this */
	status?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	/** For managing soft deletes */
	deletedAt?: string | null;
	validationDetails?: string | null;
	resourcesStatus?: SendsparkResourcesStatus | null;
	isNotified?: boolean | null;
	fallback?: boolean | null;
	regenerationCount?: number | null;
	fallbackDataUsed?: boolean | null;
	fields?: SendsparkFields | null;
	hash?: string | null;
};

export type SendsparkSharePage = {
	title?: string | null;
	message?: string | null;
	buttons?: SendsparkButtons | null;
	calendar?: SendsparkModel138 | null;
	layout?: SendsparkLayout | null;
	transcriptionsViewEnabled?: boolean | null;
};

export type SendsparkTiers = Array<SendsparkVolumeTierSchema>;

export type SendsparkTiersMode = string;

export type SendsparkValidationDetails = Array<SendsparkModel100>;

export type SendsparkVideoProperties = {
	sharePage?: SendsparkSharePage | null;
};

export type SendsparkVideosAssets = Array<string>;

export type SendsparkWebhookEvents = Array<string>;

export type SendsparkOperationInputs = {
	'campaigns.create': {
		workspaceId: string;
		name: string;
	};
	'campaigns.get': {
		workspaceId: string;
		dynamicId: string;
	};
	'campaigns.getSettings': {
		workspaceId: string;
	};
	'campaigns.list': {
		workspaceId: string;
		offset?: number;
		limit?: number;
		filters?: string;
		search?: string;
		dropdownRendering?: boolean;
		projectionType?: 'DEFAULT' | 'DETAILED' | 'MINIMAL';
		sortOrder?: 'asc' | 'desc';
		prospectOnly?: boolean;
	};
	'campaigns.updateSettings': {
		workspaceId: string;
		dynamicId: string;
		useFallbackData?: boolean;
	};
	'health.get': Record<string, never>;
	'prospects.add': {
		workspaceId: string;
		dynamicId: string;
		prospect: SendsparkRequestPayloadProspectSchemaInput;
		prospectDepurationConfig?: SendsparkProspectDepurationConfigInput;
		/** Required confirmation for any additional video-generation charges. */
		processAndAuthorizeCharge: true;
		fallbackToEmailDomainForBackground?: boolean;
		callbackId?: string;
	};
	'prospects.addBulk': {
		workspaceId: string;
		dynamicId: string;
		prospectList: SendsparkProspectListInput;
		prospectDepurationConfig?: SendsparkProspectDepurationConfigInput;
		/** Required confirmation for any additional video-generation charges. */
		processAndAuthorizeCharge: true;
		callbackId?: string;
	};
	'prospects.generate': {
		workspaceId: string;
		dynamicId: string;
	};
	'prospects.generateByCampaign': {
		workspaceId: string;
		dynamicId: string;
	};
	'prospects.getByEmail': {
		workspaceId: string;
		dynamicId: string;
		contactEmail: string;
		/** Comma-separated list of additional fields to include in the response (emailEmbedHTML, fields) */
		include?: string;
	};
	'prospects.updateBackgroundUrls': {
		workspaceId: string;
		dynamicId: string;
		/** If true, sets backgroundUrl based on email domain. If false, removes backgroundUrls matching email domain. */
		extractUrlFromEmail: boolean;
	};
	'transcripts.get': {
		/** The workspace the campaign belongs to. Retrieve it from `GET /v1/workspaces/identifier`. */
		workspaceId: string;
		/** The campaign whose video transcript you want. */
		campaignId: string;
		/** The representation to return. `json` is the default. `vtt` returns a WebVTT file and `srt` a SubRip file, both sent as a download with a `Content-Disposition` header. */
		format?: 'json' | 'vtt' | 'srt';
	};
	'transcripts.getStatus': {
		/** The workspace the campaign belongs to. Retrieve it from `GET /v1/workspaces/identifier`. */
		workspaceId: string;
		/** The campaign whose video transcript you want. */
		campaignId: string;
	};
	'videoMinutes.addMinutes': {
		workspaceId: string;
		bundleId: string;
		addMinutes: number;
	};
	'videoMinutes.cancelBundle': {
		workspaceId: string;
		subscriptionItemId: string;
	};
	'videoMinutes.listBundles': {
		workspaceId: string;
	};
	'webhooks.create': {
		workspaceId: string;
		name: string;
		description?: string;
		extraHeaders?: SendsparkExtraHeadersInput;
		url: string;
		module: SendsparkModuleInput;
		identifiers?: SendsparkIdentifiersInput;
		events?: SendsparkWebhookVideoEventsSchemaInput;
		metadata?: SendsparkWebhookMetadataSchemaInput;
	};
	'webhooks.delete': {
		workspaceId: string;
		webhookId: string;
	};
	'webhooks.update': {
		workspaceId: string;
		webhookId: string;
		name?: string;
		description?: string;
		extraHeaders?: SendsparkExtraHeadersInput;
		url?: string;
		module?: SendsparkModuleInput;
		identifiers?: SendsparkIdentifiersInput;
		events?: SendsparkEventsInput;
		enabled?: boolean;
	};
	'workspaces.getIdentifier': Record<string, never>;
	'workspaces.list': {
		dropdownRendering?: boolean;
	};
};

type SendsparkDocumentedOutputs = {
	'campaigns.create': SendsparkResponseCreateDynamicsCampaignSchema;
	'campaigns.get': SendsparkModel57;
	'campaigns.getSettings': SendsparkDynamicSettingsGetResponseSchema;
	'campaigns.list':
		| Array<Record<string, SendsparkJsonValue>>
		| Record<string, SendsparkJsonValue>;
	'campaigns.updateSettings': SendsparkResponseDynamicModifySettingsSchema;
	'health.get': Record<string, SendsparkJsonValue>;
	'prospects.add': SendsparkResponseModifyDynamicsCampaignSchema;
	'prospects.addBulk': SendsparkResponseModifyDynamicsCampaignSchema;
	'prospects.generate': SendsparkResponseDynamicsVideoAddSchema;
	'prospects.generateByCampaign': SendsparkResponseDynamicsVideoAddSchema;
	'prospects.getByEmail': SendsparkDynamicVideosGetProspectResponseSchema;
	'prospects.updateBackgroundUrls': SendsparkResponseBulkUpdateProspectsUrlSchema;
	'transcripts.get': SendsparkCampaignTranscriptResponseSchema | FileOutput;
	'transcripts.getStatus': SendsparkCampaignTranscriptStatusResponseSchema;
	'videoMinutes.addMinutes': SendsparkBundlesUpdateResponseSchema;
	'videoMinutes.cancelBundle': SendsparkBundlesCancelResponseSchema;
	'videoMinutes.listBundles': SendsparkBundlesGetResponseSchema;
	'webhooks.create': SendsparkCreateWebhookResponseSchema;
	'webhooks.delete': {
		/** Sendspark accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.update': SendsparkModifyWebhookResponseSchema;
	'workspaces.getIdentifier': SendsparkGetWorkspaceIdByApiKeyResponseSchema;
	'workspaces.list': SendsparkWorspacesResponseSchema;
};

/** Acknowledged requests can omit a result or return an alternate mutation response. */
export type SendsparkOperationOutputs = {
	[Id in keyof SendsparkDocumentedOutputs]:
		| SendsparkDocumentedOutputs[Id]
		| ({
				success: true;
				rawResponse?: SendsparkJsonValue;
				unconfirmedResponse?: true;
		  } & Partial<
				Record<Exclude<keyof SendsparkDocumentedOutputs[Id], 'success'>, never>
		  >);
};
