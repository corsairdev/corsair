// Generated from Pendo's OpenAPI spec (https://engageapi.pendo.io/,
// fetched 2026-12-11); pendo-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type PendoJsonValue =
	| null
	| boolean
	| number
	| string
	| PendoJsonValue[]
	| { [key: string]: PendoJsonValue | undefined };

export const PENDO_OPERATION_IDS = [
	'accounts.get',
	'aggregation.run',
	'events.conversation',
	'events.track',
	'exclusions.list',
	'exclusions.listByType',
	'features.list',
	'feedback.create',
	'feedback.delete',
	'feedback.getOptions',
	'feedback.update',
	'guideTranslations.exportXliff',
	'guideTranslations.importXliff',
	'guides.downloadExperimentResults',
	'guides.getHistory',
	'guides.getOrder',
	'guides.list',
	'guides.resetAllForVisitor',
	'guides.resetAllStaged',
	'guides.resetForVisitor',
	'guides.resetStaged',
	'guides.updateSegment',
	'guides.updateState',
	'integrationKeys.verify',
	'metadata.createFields',
	'metadata.deleteField',
	'metadata.getDependencies',
	'metadata.getSchema',
	'metadata.getValue',
	'metadata.listDependencies',
	'metadata.setDoNotProcess',
	'metadata.setGuideOptOut',
	'metadata.setValue',
	'metadata.setValues',
	'pages.list',
	'privacy.deleteAccounts',
	'privacy.deleteVisitors',
	'privacy.getDeletionRequest',
	'privacy.listDeletionRequests',
	'reports.downloadCsv',
	'reports.getResults',
	'reports.list',
	'segmentExports.download',
	'segmentExports.getStatus',
	'segmentExports.start',
	'segmentVisitors.add',
	'segmentVisitors.patch',
	'segmentVisitors.remove',
	'segments.createAccountSegment',
	'segments.createVisitorSegment',
	'segments.delete',
	'segments.get',
	'segments.getStatus',
	'segments.list',
	'segments.update',
	'servers.get',
	'servers.list',
	'servers.listByFlag',
	'surveys.listResponses',
	'trackTypes.list',
	'visitors.get',
	'visitors.getHistory',
] as const;

export type PendoOperationId = (typeof PENDO_OPERATION_IDS)[number];

export type PendoOperationInputs = {
	'accounts.get': {
		accountId: string;
		/** Send true when the path identifier is already encoded as b64_ followed by a URL-safe base64 value. */
		base64Encoded?: boolean;
	};
	'aggregation.run': {
		name?: string;
		requestId?: string;
		response?: {
			mimeType?: 'application/json';
		};
		request: {
			pipeline: Array<Record<string, PendoJsonValue>>;
		};
	};
	'events.conversation': {
		type: 'prompt' | 'agent_response' | 'user_reaction';
		visitorId: string;
		accountId?: string;
		timestamp: number;
		props: {
			agentId: string;
			conversationId: string;
			messageId: string;
			content: string;
			suggestedPrompt?: boolean;
			toolsUsed?: Array<string>;
			agentModelUsed?: Array<string>;
			modelUsed?: string;
			agentFilesUploaded?: Array<{
				name: string;
				type: string;
			}>;
			agentUserReactionComments?: Array<string>;
			agentSubagentsUsed?: Array<string>;
			agentInputTokenCount?: number;
			agentOutputTokenCount?: number;
		};
		context?: {
			ip?: string;
			userAgent?: string;
			url?: string;
			title?: string;
		};
	};
	'events.track': {
		type: 'track';
		event: string;
		visitorId: string;
		accountId?: string;
		timestamp: number;
		properties?: Record<string, PendoJsonValue>;
		context?: {
			ip?: string;
			userAgent?: string;
			url?: string;
			title?: string;
		};
	};
	'exclusions.list': Record<string, never>;
	'exclusions.listByType': {
		type:
			| 'serverGlob'
			| 'ip'
			| 'accountId'
			| 'accountIdGlob'
			| 'visitorId'
			| 'visitorIdGlob';
	};
	'features.list': {
		/** One or more resource IDs, sent as comma-separated values. */
		id?: Array<string>;
		/** List resources across all applications in the subscription. */
		expand?: '*';
		/** List resources from a single application ID. */
		appId?: number;
		/** Public Pendo application ID key used to select the app. If appId is also supplied, both must select the same app. */
		applicationApiKey?: string;
	};
	'feedback.create': {
		title: string;
		visitorId?: string;
		accountId: string;
		importance: -1 | 1 | 2;
		appIds: Array<number>;
		description?: string;
		productAreas?: Array<string>;
		labels?: Array<{
			name: string;
			category?: string;
			categoryName?: string;
		}>;
		linksData?: Array<{
			title?: string;
			linkUrl: string;
		}>;
		createdBy?: string;
		createdById?: string;
		createdAt?: number;
	};
	'feedback.delete': {
		ids: Array<string>;
	};
	'feedback.getOptions': Record<string, never>;
	'feedback.update': {
		id: string;
		title?: string;
		visitorId?: string;
		accountId?: string;
		importance?: -1 | 1 | 2;
		appIds?: Array<number>;
		description?: string;
		productAreas?: Array<string>;
		labels?: Array<{
			name: string;
			category?: string;
			categoryName?: string;
		}>;
		linksData?: Array<{
			title?: string;
			linkUrl: string;
		}>;
		createdBy?: string;
		createdById?: string;
		createdAt?: number;
	};
	'guideTranslations.exportXliff': {
		/** Guide IDs sent as a comma-separated list. */
		guideIds: Array<string>;
	};
	'guideTranslations.importXliff': {
		xliff: string;
	};
	'guides.downloadExperimentResults': {
		guideId: string;
	};
	'guides.getHistory': {
		guideId: string;
	};
	'guides.getOrder': {
		appId?: number;
		/** Public Pendo application ID key used to select the app. If appId is also supplied, both must select the same app. */
		applicationApiKey?: string;
	};
	'guides.list': {
		/** One or more resource IDs, sent as comma-separated values. */
		id?: Array<string>;
		/** List resources across all applications in the subscription. */
		expand?: '*';
		/** List resources from a single application ID. */
		appId?: number;
		/** Return the guide summary fields. */
		summarizeContent?: boolean;
		/** Public Pendo application ID key used to select the app. If appId is also supplied, both must select the same app. */
		applicationApiKey?: string;
	};
	'guides.resetAllForVisitor': {
		visitorId: string;
	};
	'guides.resetAllStaged': Record<string, never>;
	'guides.resetForVisitor': {
		guideId: string;
		visitorId: string;
	};
	'guides.resetStaged': {
		guideId: string;
	};
	'guides.updateSegment': {
		guideId: string;
		segmentId: string;
	};
	'guides.updateState': {
		guideId: string;
		state: 'public' | 'staged' | 'disabled' | 'draft';
	};
	'integrationKeys.verify': Record<string, never>;
	'metadata.createFields': {
		kind: 'visitor' | 'account';
		group: 'agent' | 'custom';
		entries: Array<{
			name: string;
			displayname: string;
			type: 'string' | 'number' | 'time' | 'boolean' | 'list';
		}>;
	};
	'metadata.deleteField': {
		kind: 'visitor' | 'account';
		group: 'agent' | 'custom';
		field: string;
	};
	'metadata.getDependencies': {
		kind: 'visitor' | 'account';
		group:
			| 'agent'
			| 'auto'
			| 'custom'
			| 'salesforce'
			| 'hubspot'
			| 'segmentio'
			| 'pendo';
		fieldName: string;
	};
	'metadata.getSchema': {
		kind: 'visitor' | 'account';
	};
	'metadata.getValue': {
		kind: 'visitor' | 'account';
		group:
			| 'agent'
			| 'auto'
			| 'custom'
			| 'salesforce'
			| 'hubspot'
			| 'segmentio'
			| 'pendo';
		id: string;
		fieldName: string;
	};
	'metadata.listDependencies': Record<string, never>;
	'metadata.setDoNotProcess': {
		kind: 'visitor' | 'account';
		id: string;
		value: boolean;
	};
	'metadata.setGuideOptOut': {
		kind: 'visitor' | 'account';
		id: string;
		value: boolean;
	};
	'metadata.setValue': {
		kind: 'visitor' | 'account';
		group: 'agent' | 'custom';
		id: string;
		fieldName: string;
		/** Send true when the path identifier is already encoded as b64_ followed by a URL-safe base64 value. */
		base64Encoded?: boolean;
		value:
			| (
					| string
					| number
					| boolean
					| Record<string, PendoJsonValue>
					| Array<PendoJsonValue>
			  )
			| null;
	};
	'metadata.setValues': {
		kind: 'visitor' | 'account';
		group: 'agent' | 'custom';
		/** Create missing visitors or accounts before setting the fields. */
		create?: boolean;
		entries: Array<
			| {
					visitorId: string;
					values: Record<string, PendoJsonValue>;
			  }
			| {
					accountId: string;
					values: Record<string, PendoJsonValue>;
			  }
		>;
	};
	'pages.list': {
		/** One or more resource IDs, sent as comma-separated values. */
		id?: Array<string>;
		/** List resources across all applications in the subscription. */
		expand?: '*';
		/** List resources from a single application ID. */
		appId?: number;
		/** Public Pendo application ID key used to select the app. If appId is also supplied, both must select the same app. */
		applicationApiKey?: string;
	};
	'privacy.deleteAccounts': {
		accounts: Array<string>;
	};
	'privacy.deleteVisitors': {
		visitors: Array<string>;
	};
	'privacy.getDeletionRequest': {
		id: string;
	};
	'privacy.listDeletionRequests': Record<string, never>;
	'reports.downloadCsv': {
		reportId: string;
	};
	'reports.getResults': {
		reportId: string;
	};
	'reports.list': Record<string, never>;
	'segmentExports.download': {
		segmentId: string;
		jobId: string;
		contentType: 'csv';
	};
	'segmentExports.getStatus': {
		segmentId: string;
		jobId: string;
	};
	'segmentExports.start': {
		segmentId: string;
	};
	'segmentVisitors.add': {
		segmentId: string;
		visitorId: string;
	};
	'segmentVisitors.patch': {
		segmentId: string;
		patch: Array<{
			op: 'add' | 'remove';
			path: '/visitors';
			value: Array<string>;
		}>;
	};
	'segmentVisitors.remove': {
		segmentId: string;
		visitorId: string;
	};
	'segments.createAccountSegment': {
		name: string;
		accounts: Array<string>;
	};
	'segments.createVisitorSegment': {
		name: string;
		visitors: Array<string>;
	};
	'segments.delete': {
		segmentId: string;
	};
	'segments.get': {
		id: string;
	};
	'segments.getStatus': {
		segmentId: string;
	};
	'segments.list': {
		createdByApi?: boolean;
	};
	'segments.update': {
		segmentId: string;
		name?: string;
		visitors?: Array<string>;
	};
	'servers.get': {
		name: string;
	};
	'servers.list': Record<string, never>;
	'servers.listByFlag': {
		flagName: 'blacklisted' | 'staging';
	};
	'surveys.listResponses': {
		surveyId: string;
		/** First day of the survey response window in the subscription time zone. */
		startDate?: string;
		/** Last day of the survey response window in the subscription time zone. */
		endDate?: string;
		/** Return responses from one account. */
		accountId?: string;
		/** Return responses from one visitor. */
		visitorId?: string;
		/** Return responses from one segment. */
		segmentId?: string;
		/** Return responses of the selected sentiment. */
		sentiment?: 'positive' | 'neutral' | 'negative';
		/** Include anonymous responses when enabled for the subscription. */
		includeAnonymous?: boolean;
		/** Return only the survey summary. */
		excludeResponses?: boolean;
		/** Maximum responses per page. */
		limit?: number;
		/** Opaque cursor from the previous response. */
		afterKey?: string;
	};
	'trackTypes.list': {
		/** One or more resource IDs, sent as comma-separated values. */
		id?: Array<string>;
		/** List resources across all applications in the subscription. */
		expand?: '*';
		/** List resources from a single application ID. */
		appId?: number;
		/** Public Pendo application ID key used to select the app. If appId is also supplied, both must select the same app. */
		applicationApiKey?: string;
	};
	'visitors.get': {
		visitorId: string;
		/** Send true when the path identifier is already encoded as b64_ followed by a URL-safe base64 value. */
		base64Encoded?: boolean;
	};
	'visitors.getHistory': {
		visitorId: string;
		/** Start of the 24-hour activity window, in Unix milliseconds. */
		startTime: number;
		/** Send true when the path identifier is already encoded as b64_ followed by a URL-safe base64 value. */
		base64Encoded?: boolean;
	};
};

type PendoDocumentedOutputs = {
	'accounts.get': {
		id?: string | null;
		metadata?: {
			agent?: {
				boolean?: boolean | null;
				date?: number | null;
				language?: string | null;
				list?: Array<string> | null;
				number?: number | null;
				text?: string | null;
			} | null;
			auto?: {
				firstvisit?: number | null;
				id?: string | null;
				idhash?: number | null;
				lastupdated?: number | null;
				lastvisit?: number | null;
			} | null;
			auto_5739946637131776?: {
				firstvisit?: number | null;
				lastvisit?: number | null;
			} | null;
			auto__323232?: {
				firstvisit?: number | null;
				lastupdated?: number | null;
				lastvisit?: number | null;
			} | null;
		} | null;
	};
	'aggregation.run': {
		results?: Array<Record<string, PendoJsonValue>> | null;
	};
	'events.conversation': {
		/** Pendo accepted the call; it answered with no body. */
		success: true;
	};
	'events.track': {
		/** Pendo accepted the call; it answered with no body. */
		success: true;
	};
	'exclusions.list': Array<{
		id?: string | null;
		name?: string | null;
		type?: string | null;
	}>;
	'exclusions.listByType':
		| {
				hasMore?: boolean | null;
				results?: Array<{
					id?: string | null;
					name?: string | null;
					type?: string | null;
				}> | null;
		  }
		| Array<{
				id?: string | null;
				name?: string | null;
				type?: string | null;
		  }>;
	'features.list': Array<{
		createdByUser?: {
			id?: string | null;
			username?: string | null;
			first?: string | null;
			last?: string | null;
			role?: number | null;
			userType?: string | null;
			hasLoggedIn?: boolean | null;
			lastLogin?: number | null;
			visitorIds?: Array<string> | null;
		} | null;
		createdAt?: number | null;
		lastUpdatedByUser?: {
			id?: string | null;
			username?: string | null;
			first?: string | null;
			last?: string | null;
			role?: number | null;
			userType?: string | null;
			hasLoggedIn?: boolean | null;
			lastLogin?: number | null;
			visitorIds?: Array<string> | null;
		} | null;
		lastUpdatedAt?: number | null;
		kind?: string | null;
		rootVersionId?: string | null;
		stableVersionId?: string | null;
		id?: string | null;
		appId?: number | null;
		name?: string | null;
		color?: string | null;
		group?: {
			id?: string | null;
			name?: string | null;
			description?: string | null;
			color?: string | null;
			length?: number | null;
			items?: PendoJsonValue | null;
			type?: string | null;
		} | null;
		isCoreEvent?: boolean | null;
		validThrough?: number | null;
		dirty?: boolean | null;
		dailyMergeFirst?: number | null;
		dailyRollupFirst?: number | null;
		pageId?: string | null;
		eventPropertyConfigurations?: Array<
			| {
					name?: string | null;
					rule?: string | null;
					isActive?: boolean | null;
					path?: string | null;
					selector?: string | null;
					type?: string | null;
					pattern?: string | null;
			  }
			| PendoJsonValue
		> | null;
		elementPathRules?: Array<string> | null;
		elementSelectionType?: string | null;
		suggestedMatch?: string | null;
		appWide?: boolean | null;
	}>;
	'feedback.create': {
		id?: string | null;
		accountId?: string | null;
		visitorId?: string | null;
		title?: string | null;
		description?: string | null;
		appIds?: Array<number> | null;
		labels?: Array<{
			id?: string | null;
			name?: string | null;
			category?: string | null;
		}> | null;
		importance?: number | null;
		status?: {
			id?: string | null;
			name?: string | null;
		} | null;
		productAreas?: Array<string> | null;
		linksData?: Array<{
			title?: string | null;
			linkUrl?: string | null;
		}> | null;
		createdById?: string | null;
		createdAt?: number | null;
		lastUpdatedById?: string | null;
		lastUpdatedAt?: number | null;
	};
	'feedback.delete': {
		/** Pendo accepted the call; it answered with no body. */
		success: true;
	};
	'feedback.getOptions': {
		labels?: Array<{
			id?: string | null;
			name?: string | null;
			category?: string | null;
		}> | null;
		apps?: Array<{
			id?: number | null;
			name?: string | null;
		}> | null;
		productAreas?: Array<{
			id?: string | null;
			name?: string | null;
		}> | null;
		importance?: Array<{
			value?: number | null;
			name?: string | null;
		}> | null;
		ideaStatuses?: Array<{
			id?: string | null;
			name?: string | null;
		}> | null;
		feedbackStatuses?: Array<{
			id?: string | null;
			name?: string | null;
		}> | null;
	};
	'feedback.update': {
		id?: string | null;
		accountId?: string | null;
		visitorId?: string | null;
		title?: string | null;
		description?: string | null;
		appIds?: Array<number> | null;
		labels?: Array<{
			id?: string | null;
			name?: string | null;
			category?: string | null;
		}> | null;
		importance?: number | null;
		status?: {
			id?: string | null;
			name?: string | null;
		} | null;
		productAreas?: Array<string> | null;
		linksData?: Array<{
			title?: string | null;
			linkUrl?: string | null;
		}> | null;
		createdById?: string | null;
		createdAt?: number | null;
		lastUpdatedById?: string | null;
		lastUpdatedAt?: number | null;
	};
	'guideTranslations.exportXliff': FileOutput;
	'guideTranslations.importXliff': FileOutput;
	'guides.downloadExperimentResults': FileOutput;
	'guides.getHistory': Array<{
		createdByUser?: {
			id?: string | null;
			username?: string | null;
			first?: string | null;
			last?: string | null;
			visitorIds?: Array<string> | null;
		} | null;
		createdAt?: number | null;
		lastUpdatedByUser?: {
			id?: string | null;
			username?: string | null;
			first?: string | null;
			last?: string | null;
			role?: number | null;
			userType?: string | null;
			hasLoggedIn?: boolean | null;
			lastLogin?: number | null;
			visitorIds?: Array<string> | null;
		} | null;
		lastUpdatedAt?: number | null;
		kind?: string | null;
		rootVersionId?: string | null;
		stableVersionId?: string | null;
		appId?: number | null;
		appIds?: Array<number> | null;
		id?: string | null;
		name?: string | null;
		description?: string | null;
		state?: string | null;
		emailState?: string | null;
		launchMethod?: string | null;
		isMultiStep?: boolean | null;
		isTraining?: boolean | null;
		steps?: Array<{
			id?: string | null;
			guideId?: string | null;
			templateId?: string | null;
			type?: string | null;
			elementPathRule?: string | null;
			triggerElementPathRule?: string | null;
			confirmationElementPathRule?: string | null;
			contentType?: string | null;
			buildingBlocksUrl?: string | null;
			domUrl?: string | null;
			domJsonpUrl?: string | null;
			rank?: number | null;
			advanceMethod?: string | null;
			attributes?: Record<string, PendoJsonValue> | null;
			lastUpdatedAt?: number | null;
			resetAt?: number | null;
			launchUrl?: string | null;
		}> | null;
		attributes?: {
			dates?: {
				es?: string | null;
				nl?: string | null;
			} | null;
			device?: {
				type?: string | null;
			} | null;
			priority?: number | null;
			sharedServiceVersion?: string | null;
			type?: string | null;
		} | null;
		audience?: Array<{
			source?: Record<string, PendoJsonValue> | null;
			eval?: Record<string, PendoJsonValue> | null;
			unwind?: Record<string, PendoJsonValue> | null;
			segment?: Record<string, PendoJsonValue> | null;
			select?: Record<string, PendoJsonValue> | null;
			identified?: string | null;
		}> | null;
		audienceUiHint?: {
			filters?: Array<Record<string, PendoJsonValue> | PendoJsonValue> | null;
		} | null;
		authoredLanguage?: string | null;
		recurrence?: number | null;
		recurrenceEligibilityWindow?: number | null;
		resetAt?: number | null;
		publishedAt?: number | null;
		publishedEver?: boolean | null;
		currentFirstEligibleToBeSeenAt?: number | null;
		expiresAfter?: number | null;
		isTopLevel?: boolean | null;
		isModule?: boolean | null;
		editorType?: string | null;
		dependentMetadata?: Array<PendoJsonValue> | null;
	}>;
	'guides.getOrder': {
		createdByUser?: {
			id?: string | null;
			username?: string | null;
			first?: string | null;
			last?: string | null;
			visitorIds?: Array<string> | null;
		} | null;
		createdAt?: number | null;
		lastUpdatedByUser?: {
			id?: string | null;
			username?: string | null;
			first?: string | null;
			last?: string | null;
			visitorIds?: Array<string> | null;
		} | null;
		lastUpdatedAt?: number | null;
		appId?: number | null;
		guideIds?: Array<string> | null;
	};
	'guides.list': Array<{
		createdByUser?: {
			id?: string | null;
			username?: string | null;
			first?: string | null;
			last?: string | null;
			visitorIds?: Array<string> | null;
		} | null;
		createdAt?: number | null;
		lastUpdatedByUser?: {
			id?: string | null;
			username?: string | null;
			first?: string | null;
			last?: string | null;
			visitorIds?: Array<string> | null;
		} | null;
		lastUpdatedAt?: number | null;
		kind?: string | null;
		rootVersionId?: string | null;
		stableVersionId?: string | null;
		appId?: number | null;
		appIds?: Array<number> | null;
		id?: string | null;
		name?: string | null;
		description?: string | null;
		state?: string | null;
		emailState?: string | null;
		launchMethod?: string | null;
		isMultiStep?: boolean | null;
		isTraining?: boolean | null;
		steps?: Array<{
			id?: string | null;
			guideId?: string | null;
			templateId?: string | null;
			type?: string | null;
			elementPathRule?: string | null;
			triggerElementPathRule?: string | null;
			confirmationElementPathRule?: string | null;
			contentType?: string | null;
			buildingBlocksUrl?: string | null;
			domUrl?: string | null;
			domJsonpUrl?: string | null;
			rank?: number | null;
			advanceMethod?: string | null;
			attributes?: Record<string, PendoJsonValue> | null;
			lastUpdatedAt?: number | null;
			resetAt?: number | null;
			launchUrl?: string | null;
			pageId?: string | null;
			regexUrlRule?: string | null;
			pollIds?: Array<PendoJsonValue> | null;
		}> | null;
		attributes?: {
			dates?: {
				es?: string | null;
				nl?: string | null;
			} | null;
			device?: {
				type?: string | null;
			} | null;
			priority?: number | null;
			sharedServiceVersion?: string | null;
			type?: string | null;
			activation?: {
				event?: Array<PendoJsonValue> | null;
				inheritStepOne?: boolean | null;
				selector?: string | null;
			} | null;
			capping?: {
				maxImpressions?: number | null;
				maxSessionImpressions?: number | null;
			} | null;
			dom?: {
				isOnlyShowOnce?: boolean | null;
				showGuideOnlyOnElementClick?: boolean | null;
			} | null;
			elementSelectionType?: string | null;
		} | null;
		audience?: Array<{
			source?: Record<string, PendoJsonValue> | null;
			eval?: Record<string, PendoJsonValue> | null;
			unwind?: Record<string, PendoJsonValue> | null;
			segment?: Record<string, PendoJsonValue> | null;
			select?: Record<string, PendoJsonValue> | null;
			identified?: string | null;
			filter?: string | null;
		}> | null;
		audienceUiHint?: {
			filters?: Array<Record<string, PendoJsonValue>> | null;
		} | null;
		authoredLanguage?: string | null;
		recurrence?: number | null;
		recurrenceEligibilityWindow?: number | null;
		resetAt?: number | null;
		publishedAt?: number | null;
		publishedEver?: boolean | null;
		currentFirstEligibleToBeSeenAt?: number | null;
		expiresAfter?: number | null;
		isTopLevel?: boolean | null;
		isModule?: boolean | null;
		editorType?: string | null;
		dependentMetadata?: Array<PendoJsonValue | string> | null;
		showsAfter?: number | null;
		polls?: Array<{
			id?: string | null;
			question?: string | null;
			numericResponses?: Array<PendoJsonValue> | null;
			idResponses?: Record<string, PendoJsonValue> | null;
			attributes?: Record<string, PendoJsonValue> | null;
			resetAt?: number | null;
		}> | null;
		translationStates?: Record<string, PendoJsonValue> | null;
		guideId?: string | null;
		guideName?: string | null;
		guideDescription?: string | null;
		guideContent?: {
			XMLName?: {
				Space?: string | null;
				Local?: string | null;
			} | null;
			Version?: string | null;
			Xmlns?: string | null;
			Files?: Array<Record<string, PendoJsonValue>> | null;
		} | null;
		guidePermalink?: string | null;
		status?: string | null;
	}>;
	'guides.resetAllForVisitor': {
		/** Pendo accepted the call; it answered with no body. */
		success: true;
	};
	'guides.resetAllStaged': {
		guidesReset?: number | null;
	};
	'guides.resetForVisitor': {
		/** Pendo accepted the call; it answered with no body. */
		success: true;
	};
	'guides.resetStaged': {
		/** Pendo accepted the call; it answered with no body. */
		success: true;
	};
	'guides.updateSegment': {
		/** Pendo accepted the call; it answered with no body. */
		success: true;
	};
	'guides.updateState': {
		/** Pendo accepted the call; it answered with no body. */
		success: true;
	};
	'integrationKeys.verify': {
		valid?: boolean | null;
		writeAccess?: boolean | null;
	};
	'metadata.createFields': {
		results?: Array<{
			schema?: {
				name?: string | null;
				displayName?: string | null;
				type?: string | null;
			} | null;
			status?: string | null;
			error?: {
				message?: string | null;
			} | null;
		}> | null;
		summary?: {
			created?: number | null;
			failed?: number | null;
			total?: number | null;
			undeleted?: number | null;
		} | null;
	};
	'metadata.deleteField': {
		/** Pendo accepted the call; it answered with no body. */
		success: true;
	};
	'metadata.getDependencies': {
		guides?: Array<{
			name?: string | null;
			id?: string | null;
		}> | null;
		reports?: Array<{
			name?: string | null;
			id?: string | null;
			type?: string | null;
		}> | null;
		segments?: Array<{
			name?: string | null;
			id?: string | null;
		}> | null;
		usedByUnsharedReports?: boolean | null;
		usedByUnsharedSegments?: boolean | null;
	};
	'metadata.getSchema': {
		agent?: {
			contractDate?: {
				Type?: string | null;
				DisplayName?: string | null;
				ElementType?: string | null;
				ElementFormat?: string | null;
				Dirty?: boolean | null;
				sample?: string | null;
				isHidden?: boolean | null;
				isDeleted?: boolean | null;
				isCalculated?: boolean | null;
				isPerApp?: boolean | null;
				neverIndex?: boolean | null;
				isPromoted?: boolean | null;
			} | null;
			email?: {
				Type?: string | null;
				DisplayName?: string | null;
				ElementType?: string | null;
				ElementFormat?: string | null;
				Dirty?: boolean | null;
				sample?: string | null;
				isHidden?: boolean | null;
				isDeleted?: boolean | null;
				isCalculated?: boolean | null;
				isPerApp?: boolean | null;
				neverIndex?: boolean | null;
				isPromoted?: boolean | null;
			} | null;
		} | null;
		auto?: {
			accountid?: {
				Type?: string | null;
				DisplayName?: string | null;
				ElementType?: string | null;
				ElementFormat?: string | null;
				Dirty?: boolean | null;
				isHidden?: boolean | null;
				isDeleted?: boolean | null;
				isCalculated?: boolean | null;
				isPerApp?: boolean | null;
				neverIndex?: boolean | null;
				isPromoted?: boolean | null;
			} | null;
			accountids?: {
				Type?: string | null;
				DisplayName?: string | null;
				ElementType?: string | null;
				ElementFormat?: string | null;
				Dirty?: boolean | null;
				isHidden?: boolean | null;
				isDeleted?: boolean | null;
				isCalculated?: boolean | null;
				isPerApp?: boolean | null;
				neverIndex?: boolean | null;
				isPromoted?: boolean | null;
			} | null;
			firstvisit?: {
				Type?: string | null;
				DisplayName?: string | null;
				ElementType?: string | null;
				ElementFormat?: string | null;
				Dirty?: boolean | null;
				isHidden?: boolean | null;
				isDeleted?: boolean | null;
				isCalculated?: boolean | null;
				isPerApp?: boolean | null;
				neverIndex?: boolean | null;
				isPromoted?: boolean | null;
			} | null;
			id?: {
				Type?: string | null;
				DisplayName?: string | null;
				ElementType?: string | null;
				ElementFormat?: string | null;
				Dirty?: boolean | null;
				isHidden?: boolean | null;
				isDeleted?: boolean | null;
				isCalculated?: boolean | null;
				isPerApp?: boolean | null;
				neverIndex?: boolean | null;
				isPromoted?: boolean | null;
			} | null;
			lastbrowsername?: {
				Type?: string | null;
				DisplayName?: string | null;
				ElementType?: string | null;
				ElementFormat?: string | null;
				Dirty?: boolean | null;
				isHidden?: boolean | null;
				isDeleted?: boolean | null;
				isCalculated?: boolean | null;
				isPerApp?: boolean | null;
				neverIndex?: boolean | null;
				isPromoted?: boolean | null;
			} | null;
			lastbrowserversion?: {
				Type?: string | null;
				DisplayName?: string | null;
				ElementType?: string | null;
				ElementFormat?: string | null;
				Dirty?: boolean | null;
				isHidden?: boolean | null;
				isDeleted?: boolean | null;
				isCalculated?: boolean | null;
				isPerApp?: boolean | null;
				neverIndex?: boolean | null;
				isPromoted?: boolean | null;
			} | null;
			lastoperatingsystem?: {
				Type?: string | null;
				DisplayName?: string | null;
				ElementType?: string | null;
				ElementFormat?: string | null;
				Dirty?: boolean | null;
				isHidden?: boolean | null;
				isDeleted?: boolean | null;
				isCalculated?: boolean | null;
				isPerApp?: boolean | null;
				neverIndex?: boolean | null;
				isPromoted?: boolean | null;
			} | null;
			lastservername?: {
				Type?: string | null;
				DisplayName?: string | null;
				ElementType?: string | null;
				ElementFormat?: string | null;
				Dirty?: boolean | null;
				isHidden?: boolean | null;
				isDeleted?: boolean | null;
				isCalculated?: boolean | null;
				isPerApp?: boolean | null;
				neverIndex?: boolean | null;
				isPromoted?: boolean | null;
			} | null;
			lastvisit?: {
				Type?: string | null;
				DisplayName?: string | null;
				ElementType?: string | null;
				ElementFormat?: string | null;
				Dirty?: boolean | null;
				isHidden?: boolean | null;
				isDeleted?: boolean | null;
				isCalculated?: boolean | null;
				isPerApp?: boolean | null;
				neverIndex?: boolean | null;
				isPromoted?: boolean | null;
			} | null;
		} | null;
		custom?: {
			epochdate?: {
				Type?: string | null;
				DisplayName?: string | null;
				ElementType?: string | null;
				ElementFormat?: string | null;
				Dirty?: boolean | null;
				sample?: string | null;
				isHidden?: boolean | null;
				isDeleted?: boolean | null;
				isCalculated?: boolean | null;
				isPerApp?: boolean | null;
				neverIndex?: boolean | null;
				isPromoted?: boolean | null;
			} | null;
		} | null;
		pendo?: {
			blacklistguides?: {
				Type?: string | null;
				DisplayName?: string | null;
				ElementType?: string | null;
				ElementFormat?: string | null;
				Dirty?: boolean | null;
				isHidden?: boolean | null;
				isDeleted?: boolean | null;
				isCalculated?: boolean | null;
				isPerApp?: boolean | null;
				neverIndex?: boolean | null;
				isPromoted?: boolean | null;
			} | null;
			designerenabled?: {
				Type?: string | null;
				DisplayName?: string | null;
				ElementType?: string | null;
				ElementFormat?: string | null;
				Dirty?: boolean | null;
				isHidden?: boolean | null;
				isDeleted?: boolean | null;
				isCalculated?: boolean | null;
				isPerApp?: boolean | null;
				neverIndex?: boolean | null;
				isPromoted?: boolean | null;
			} | null;
			donotprocess?: {
				Type?: string | null;
				DisplayName?: string | null;
				ElementType?: string | null;
				ElementFormat?: string | null;
				Dirty?: boolean | null;
				isHidden?: boolean | null;
				isDeleted?: boolean | null;
				isCalculated?: boolean | null;
				isPerApp?: boolean | null;
				neverIndex?: boolean | null;
				isPromoted?: boolean | null;
			} | null;
		} | null;
		segmentio?: {
			admin?: {
				Type?: string | null;
				DisplayName?: string | null;
				ElementType?: string | null;
				ElementFormat?: string | null;
				Dirty?: boolean | null;
				sample?: boolean | null;
				isHidden?: boolean | null;
				isDeleted?: boolean | null;
				isCalculated?: boolean | null;
				isPerApp?: boolean | null;
				neverIndex?: boolean | null;
				isPromoted?: boolean | null;
			} | null;
		} | null;
		salesforce?: {
			userid?: {
				Type?: string | null;
				DisplayName?: string | null;
				ElementType?: string | null;
				ElementFormat?: string | null;
				Dirty?: boolean | null;
				sample?: number | null;
				isHidden?: boolean | null;
				isDeleted?: boolean | null;
				isCalculated?: boolean | null;
				isPerApp?: boolean | null;
				neverIndex?: boolean | null;
				isPromoted?: boolean | null;
			} | null;
		} | null;
		hubspot?: {
			list?: {
				Type?: string | null;
				DisplayName?: string | null;
				ElementType?: string | null;
				ElementFormat?: string | null;
				Dirty?: boolean | null;
				sample?: Array<string> | null;
				isHidden?: boolean | null;
				isDeleted?: boolean | null;
				isCalculated?: boolean | null;
				isPerApp?: boolean | null;
				neverIndex?: boolean | null;
				isPromoted?: boolean | null;
			} | null;
		} | null;
	};
	'metadata.getValue': PendoJsonValue;
	'metadata.listDependencies': Record<string, PendoJsonValue>;
	'metadata.setDoNotProcess': {
		/** Pendo accepted the call; it answered with no body. */
		success: true;
	};
	'metadata.setGuideOptOut': {
		/** Pendo accepted the call; it answered with no body. */
		success: true;
	};
	'metadata.setValue': {
		/** Pendo accepted the call; it answered with no body. */
		success: true;
	};
	'metadata.setValues': {
		total?: number | null;
		updated?: number | null;
		failed?: number | null;
		missing?: Array<string> | null;
		kind?: string | null;
	};
	'pages.list': Array<{
		createdByUser?: {
			id?: string | null;
			username?: string | null;
			first?: string | null;
			last?: string | null;
			role?: number | null;
			userType?: string | null;
			hasLoggedIn?: boolean | null;
			lastLogin?: number | null;
			visitorIds?: Array<string> | null;
		} | null;
		createdAt?: number | null;
		lastUpdatedByUser?: {
			id?: string | null;
			username?: string | null;
			first?: string | null;
			last?: string | null;
			role?: number | null;
			userType?: string | null;
			hasLoggedIn?: boolean | null;
			lastLogin?: number | null;
			visitorIds?: Array<string> | null;
		} | null;
		lastUpdatedAt?: number | null;
		kind?: string | null;
		rootVersionId?: string | null;
		stableVersionId?: string | null;
		id?: string | null;
		appId?: number | null;
		name?: string | null;
		color?: string | null;
		group?: {
			id?: string | null;
			name?: string | null;
			description?: string | null;
			color?: string | null;
			length?: number | null;
			items?: (Array<PendoJsonValue> | PendoJsonValue | null) | null;
			type?: string | null;
			createdByUser?: {
				id?: string | null;
				username?: string | null;
				first?: string | null;
				last?: string | null;
				role?: number | null;
				userType?: string | null;
				deletedAt?: number | null;
				hasLoggedIn?: boolean | null;
			} | null;
			createdAt?: number | null;
			lastUpdatedByUser?: {
				id?: string | null;
				username?: string | null;
				first?: string | null;
				last?: string | null;
				role?: number | null;
				userType?: string | null;
				hasLoggedIn?: boolean | null;
				lastLogin?: number | null;
				visitorIds?: Array<PendoJsonValue> | null;
			} | null;
			lastUpdatedAt?: number | null;
		} | null;
		isCoreEvent?: boolean | null;
		validThrough?: number | null;
		dirty?: boolean | null;
		dailyMergeFirst?: number | null;
		dailyRollupFirst?: number | null;
		rules?: Array<{
			rule?: string | null;
			designerHint?: string | null;
			parsedRule?: string | null;
		}> | null;
		rulesjson?: string | null;
		isAutoTagged?: boolean | null;
		suggestedName?: string | null;
	}>;
	'privacy.deleteAccounts': {
		id?: string | null;
		ids?: Array<string> | null;
		kind?: string | null;
		createdTime?: string | null;
		completionTime?: string | null;
		startedTime?: string | null;
		stepsComplete?: number | null;
		stepsRemaining?: number | null;
	};
	'privacy.deleteVisitors': {
		id?: string | null;
		ids?: Array<string> | null;
		kind?: string | null;
		createdTime?: string | null;
		completionTime?: string | null;
		startedTime?: string | null;
		stepsComplete?: number | null;
		stepsRemaining?: number | null;
	};
	'privacy.getDeletionRequest': {
		id?: string | null;
		ids?: Array<string> | null;
		kind?: string | null;
		createdTime?: string | null;
		completionTime?: string | null;
		startedTime?: string | null;
		stepsComplete?: number | null;
		stepsRemaining?: number | null;
	};
	'privacy.listDeletionRequests': Array<{
		id?: string | null;
		ids?: Array<string> | null;
		kind?: string | null;
		createdTime?: string | null;
		completionTime?: string | null;
		startedTime?: string | null;
		stepsComplete?: number | null;
		stepsRemaining?: number | null;
	}>;
	'reports.downloadCsv': FileOutput;
	'reports.getResults': Array<{
		visitorId?: string | null;
		visitor_agent_name?: (string | PendoJsonValue | null) | null;
	}>;
	'reports.list': Array<{
		createdByUser?: {
			id?: string | null;
			username?: string | null;
			first?: string | null;
			last?: string | null;
			role?: number | null;
			userType?: string | null;
			hasLoggedIn?: boolean | null;
			lastLogin?: number | null;
			visitorIds?: Array<string> | null;
		} | null;
		createdAt?: number | null;
		lastUpdatedByUser?: {
			id?: string | null;
			username?: string | null;
			first?: string | null;
			last?: string | null;
			role?: number | null;
			userType?: string | null;
			hasLoggedIn?: boolean | null;
			lastLogin?: number | null;
			visitorIds?: Array<string> | null;
		} | null;
		lastUpdatedAt?: number | null;
		kind?: string | null;
		rootVersionId?: string | null;
		stableVersionId?: string | null;
		ownedByUser?: {
			id?: string | null;
			username?: string | null;
			first?: string | null;
			last?: string | null;
			role?: number | null;
			userType?: string | null;
			hasLoggedIn?: boolean | null;
		} | null;
		share?: string | null;
		target?: string | null;
		scope?: string | null;
		level?: string | null;
		id?: string | null;
		type?: string | null;
		name?: string | null;
		shared?: boolean | null;
		definition?: {
			config?: {
				maxDuration?: number | null;
				maxInterval?: number | null;
				items?: Array<PendoJsonValue> | null;
				appId?: (Array<PendoJsonValue> | string | number) | null;
				segmentId?: string | null;
				selectedAccount?: Record<string, PendoJsonValue> | null;
				columns?: Array<PendoJsonValue> | null;
				filters?: Array<PendoJsonValue> | null;
				segments?: Array<PendoJsonValue> | null;
				predecessors?: boolean | null;
				omitPages?: boolean | null;
				features?: boolean | null;
				trackEvents?: boolean | null;
				collapseDups?: boolean | null;
				maxLength?: number | null;
				pageId?: string | null;
				uniqueVisitors?: boolean | null;
			} | null;
			timeSeries?: {
				type?: string | null;
				start?: (string | number) | null;
				end?: (string | number) | null;
			} | null;
			type?: string | null;
			history?: Array<number | PendoJsonValue> | null;
			version?: number | null;
			generator?: string | null;
			kind?: string | null;
			targetGroups?: Array<Record<string, PendoJsonValue>> | null;
			globals?: {
				dateConfigs?: Array<PendoJsonValue> | null;
				segments?: Array<PendoJsonValue> | null;
				groupings?: Array<PendoJsonValue> | null;
				filters?: Array<PendoJsonValue> | null;
				formulas?: Array<PendoJsonValue> | null;
			} | null;
			chartSelections?: {
				globals?: Record<string, PendoJsonValue> | null;
			} | null;
			rowSelections?: Record<string, PendoJsonValue> | null;
			minimum?: number | null;
		} | null;
		aggregation?: {
			pipeline?: Array<Record<string, PendoJsonValue>> | null;
			fields?: Array<Record<string, PendoJsonValue>> | null;
		} | null;
		lastRunAt?: number | null;
		lastSuccessRunAt?: number | null;
		lastSuccessRunObj?: string | null;
		aggregationList?: Array<{
			pipeline?: Array<PendoJsonValue> | null;
		}> | null;
	}>;
	'segmentExports.download': FileOutput;
	'segmentExports.getStatus': {
		/** The response body as text. */
		text: string;
		/** The content type Pendo answered with. */
		contentType: string | null;
	};
	'segmentExports.start': {
		jobId?: string | null;
		statusUrl?: string | null;
	};
	'segmentVisitors.add': {
		message?: string | null;
	};
	'segmentVisitors.patch': {
		multistatus?: Array<{
			status?: number | null;
			message?: string | null;
			operation?: string | null;
		}> | null;
	};
	'segmentVisitors.remove': {
		message?: string | null;
	};
	'segments.createAccountSegment': {
		segmentId?: string | null;
		statusUrl?: string | null;
	};
	'segments.createVisitorSegment': {
		segmentId?: string | null;
		statusUrl?: string | null;
	};
	'segments.delete': {
		/** Pendo accepted the call; it answered with no body. */
		success: true;
	};
	'segments.get': {
		createdByUser?: {
			username?: string | null;
			hasLoggedIn?: boolean | null;
			id?: string | null;
			first?: string | null;
			last?: string | null;
			lastLogin?: number | null;
			role?: number | null;
			userType?: string | null;
			visitorIds?: Array<string> | null;
		} | null;
		createdAt?: number | null;
		lastUpdatedByUser?: {
			username?: string | null;
			hasLoggedIn?: boolean | null;
			id?: string | null;
			first?: string | null;
			last?: string | null;
			role?: number | null;
			userType?: string | null;
			visitorIds?: Array<string> | null;
		} | null;
		lastUpdatedAt?: number | null;
		kind?: string | null;
		rootVersionId?: string | null;
		stableVersionId?: string | null;
		id?: string | null;
		name?: string | null;
		isTraining?: boolean | null;
		targetAccount?: string | null;
		flagName?: string | null;
		shared?: boolean | null;
		createdByApi?: boolean | null;
		definition?: {
			filters?: Array<{
				key?: string | null;
				group?: string | null;
				kind?: string | null;
				field?: string | null;
				id?: string | null;
				type?: string | null;
				name?: string | null;
				schema?: string | null;
				elementType?: string | null;
				value?: (boolean | string) | null;
				operator?: string | null;
			}> | null;
			advancedOptions?: {
				selectedVisitorType?: string | null;
				showGuidesToAnon?: PendoJsonValue | null;
			} | null;
		} | null;
		pipeline?: Array<{
			source?: {
				visitors?: PendoJsonValue | null;
			} | null;
			eval?: {
				accountId?: string | null;
			} | null;
			unwind?: {
				field?: string | null;
				keepEmpty?: boolean | null;
			} | null;
			bulkExpand?: {
				account?: Record<string, PendoJsonValue> | null;
			} | null;
			filter?: string | null;
			select?: {
				visitorId?: string | null;
				accountId?: string | null;
			} | null;
			identified?: string | null;
		}> | null;
		dependentMetadata?: Array<string> | null;
		isFocusGroup?: boolean | null;
	};
	'segments.getStatus': {
		checkFound?: number | null;
		checkTotal?: number | null;
		command?: string | null;
		entityTagId?: string | null;
		entityTagName?: string | null;
		lastUpdatedAt?: number | null;
		requestId?: string | null;
		status?: number | null;
		totalTagged?: number | null;
		updatePending?: boolean | null;
		warnings?: Array<{
			type?: string | null;
		}> | null;
	};
	'segments.list': Array<{
		createdByUser?: {
			username?: string | null;
			hasLoggedIn?: boolean | null;
			id?: string | null;
			first?: string | null;
			last?: string | null;
			lastLogin?: number | null;
			role?: number | null;
			userType?: string | null;
			visitorIds?: Array<string> | null;
		} | null;
		createdAt?: number | null;
		lastUpdatedByUser?: {
			username?: string | null;
			hasLoggedIn?: boolean | null;
			id?: string | null;
			first?: string | null;
			last?: string | null;
			role?: number | null;
			userType?: string | null;
			visitorIds?: Array<string> | null;
			lastLogin?: number | null;
		} | null;
		lastUpdatedAt?: number | null;
		kind?: string | null;
		rootVersionId?: string | null;
		stableVersionId?: string | null;
		id?: string | null;
		name?: string | null;
		isTraining?: boolean | null;
		targetAccount?: string | null;
		flagName?: string | null;
		shared?: boolean | null;
		createdByApi?: boolean | null;
		definition?: {
			filters?: Array<Record<string, PendoJsonValue>> | null;
			advancedOptions?: {
				selectedVisitorType?: (string | PendoJsonValue | null) | null;
				showGuidesToAnon?: PendoJsonValue | null;
			} | null;
		} | null;
		pipeline?: Array<{
			source?: Record<string, PendoJsonValue> | null;
			eval?: Record<string, PendoJsonValue> | null;
			unwind?: Record<string, PendoJsonValue> | null;
			bulkExpand?: Record<string, PendoJsonValue> | null;
			filter?: string | null;
			select?: Record<string, PendoJsonValue> | null;
			identified?: string | null;
			spawn?: Array<PendoJsonValue> | null;
			join?: Record<string, PendoJsonValue> | null;
		}> | null;
		dependentMetadata?: Array<string | PendoJsonValue> | null;
		isFocusGroup?: boolean | null;
		compound?: string | null;
		pipelines?: {
			inline1?: Array<Record<string, PendoJsonValue>> | null;
		} | null;
	}>;
	'segments.update': {
		segmentId?: string | null;
		statusUrl?: string | null;
	};
	'servers.get': {
		id?: string | null;
		name?: string | null;
		flags?: {
			blacklisted?: boolean | null;
			staging?: boolean | null;
		} | null;
		lastUpdatedAt?: number | null;
	};
	'servers.list': Array<{
		id?: string | null;
		name?: string | null;
		flags?: {
			blacklisted?: boolean | null;
			staging?: boolean | null;
		} | null;
		lastUpdatedAt?: number | null;
	}>;
	'servers.listByFlag': Array<{
		id?: string | null;
		name?: string | null;
		flags?: {
			blacklisted?: boolean | null;
			staging?: boolean | null;
		} | null;
		lastUpdatedAt?: number | null;
	}>;
	'surveys.listResponses': {
		survey?: {
			id?: string | null;
			name?: string | null;
			type?: string | null;
			scalePoints?: number | null;
			overallScore?: number | null;
			responseCount?: number | null;
			sentimentCounts?: {
				positive?: number | null;
				neutral?: number | null;
				negative?: number | null;
			} | null;
		} | null;
		responses?: Array<PendoJsonValue> | null;
		hasMore?: boolean | null;
	};
	'trackTypes.list': Array<{
		createdByUser?: {
			id?: string | null;
			username?: string | null;
			first?: string | null;
			last?: string | null;
			role?: number | null;
			userType?: string | null;
			deletedAt?: number | null;
			hasLoggedIn?: boolean | null;
		} | null;
		createdAt?: number | null;
		lastUpdatedByUser?: {
			id?: string | null;
			username?: string | null;
			first?: string | null;
			last?: string | null;
			role?: number | null;
			userType?: string | null;
			deletedAt?: number | null;
			hasLoggedIn?: boolean | null;
		} | null;
		lastUpdatedAt?: number | null;
		kind?: string | null;
		rootVersionId?: string | null;
		stableVersionId?: string | null;
		id?: string | null;
		appId?: number | null;
		name?: string | null;
		color?: string | null;
		group?: {
			id?: string | null;
			name?: string | null;
			description?: string | null;
			color?: string | null;
			length?: number | null;
			items?: PendoJsonValue | null;
			type?: string | null;
		} | null;
		isCoreEvent?: boolean | null;
		validThrough?: number | null;
		dirty?: boolean | null;
		dailyMergeFirst?: number | null;
		dailyRollupFirst?: number | null;
		trackTypeName?: string | null;
		trackTypeRules?: Array<string> | null;
		eventPropertyNameList?: Array<string> | null;
	}>;
	'visitors.get': {
		id?: string | null;
		accountIds?: Array<string> | null;
		lastStartTime?: number | null;
		metadata?: {
			agent?: {
				boolean?: boolean | null;
				date?: number | null;
				language?: string | null;
				list?: Array<string> | null;
				number?: number | null;
				text?: string | null;
			} | null;
			auto?: {
				accountid?: string | null;
				accountids?: Array<string> | null;
				firstvisit?: number | null;
				id?: string | null;
				idhash?: number | null;
				lastbrowsername?: string | null;
				lastbrowserversion?: string | null;
				lastoperatingsystem?: string | null;
				lastservername?: string | null;
				lastupdated?: number | null;
				lastuseragent?: string | null;
				lastvisit?: number | null;
			} | null;
			auto_5739946637131776?: {
				firstvisit?: number | null;
				lastbrowsername?: string | null;
				lastbrowserversion?: string | null;
				lastmetadataupdate_agent?: number | null;
				lastoperatingsystem?: string | null;
				lastservername?: string | null;
				lastuseragent?: string | null;
				lastvisit?: number | null;
			} | null;
			auto__323232?: {
				firstvisit?: number | null;
				lastbrowsername?: string | null;
				lastbrowserversion?: string | null;
				lastmetadataupdate_agent?: number | null;
				lastoperatingsystem?: string | null;
				lastservername?: string | null;
				lastuseragent?: string | null;
				lastvisit?: number | null;
			} | null;
			custom?: {
				epochdate?: number | null;
				favoriteColor?: string | null;
			} | null;
		} | null;
		account?: {
			id?: string | null;
		} | null;
	};
	'visitors.getHistory': Array<{
		type?: string | null;
		uri?: string | null;
		parsedUserAgent?: {
			name?: string | null;
			version?: string | null;
			os?: string | null;
		} | null;
		appId?: number | null;
		pageId?: string | null;
		ts?: number | null;
		lastTs?: number | null;
		duration?: number | null;
		guideId?: string | null;
		guideStepId?: string | null;
		featureId?: string | null;
	}>;
};

export type PendoOperationOutputs = {
	[Id in keyof PendoDocumentedOutputs]:
		| PendoDocumentedOutputs[Id]
		| { success: true; status: number; body?: unknown };
};
