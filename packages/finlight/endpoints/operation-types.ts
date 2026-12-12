// Generated from Finlight's OpenAPI spec (https://docs.finlight.me/en/v3/rest/,
// fetched 2026-12-12); finlight-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type FinlightJsonValue =
	| null
	| boolean
	| number
	| string
	| FinlightJsonValue[]
	| { [key: string]: FinlightJsonValue | undefined };

export const FINLIGHT_OPERATION_IDS = [
	'articles.get',
	'articles.getByLink',
	'articles.search',
	'companies.get',
	'companies.list',
	'sources.list',
] as const;

export type FinlightOperationId = (typeof FINLIGHT_OPERATION_IDS)[number];

export type FinlightArticle = {
	id?: string | null;
	link?: string | null;
	source?: {
		domain?: string | null;
		type?: string | null;
	} | null;
	title?: string | null;
	summary?: string | null;
	language?: string | null;
	media?: Array<{
		url?: string | null;
	}> | null;
	publishedAt?: string | null;
	firstSeenAt?: string | null;
	revisedAt?: string | null;
	availableAt?: string | null;
	countries?: Array<string> | null;
	categories?: Array<string> | null;
	content?: string | null;
	sentiment?: {
		label?: string | null;
		confidence?: number | null;
	} | null;
	companies?: Array<{
		companyId?: number | null;
		name?: string | null;
		isin?: string | null;
		primaryListing?: {
			ticker?: string | null;
			mic?: string | null;
			country?: string | null;
			active?: boolean | null;
		} | null;
		confidence?: number | null;
		role?: string | null;
		relevance?: number | null;
	}> | null;
	events?: Array<{
		type?: string | null;
		direction?: string | null;
		importance?: string | null;
		confidence?: number | null;
		companyIds?: Array<number> | null;
	}> | null;
};

export type FinlightCompany = {
	companyId?: number | null;
	name?: string | null;
	country?: string | null;
	sector?: string | null;
	industry?: string | null;
	isins?: Array<string> | null;
	primaryListing?: {
		ticker?: string | null;
		mic?: string | null;
		country?: string | null;
		active?: boolean | null;
	} | null;
	listings?: Array<{
		ticker?: string | null;
		mic?: string | null;
		country?: string | null;
		active?: boolean | null;
	}> | null;
	updatedAt?: string | null;
};

export type FinlightPagination = {
	limit?: number | null;
	returned?: number | null;
	hasMore?: boolean | null;
	nextCursor?: string | null;
};

export type FinlightSource = {
	domain?: string | null;
	name?: string | null;
	type?: string | null;
	isDefault?: boolean | null;
	hasContent?: boolean | null;
	isCustom?: boolean | null;
	country?: string | null;
	languages?: Array<string> | null;
};

export type FinlightOperationInputs = {
	'articles.get': {
		id: string;
		include?: Array<'content' | 'companies' | 'events'>;
	};
	'articles.getByLink': {
		link: string;
		include?: Array<'content' | 'companies' | 'events'>;
	};
	'articles.search': {
		query?: string;
		sources?: Array<string>;
		optInSources?: Array<string>;
		excludeSources?: Array<string>;
		sourceTypes?: Array<
			| 'newswire'
			| 'press_release'
			| 'financial_media'
			| 'general_media'
			| 'aggregator'
			| 'blog'
			| 'government'
		>;
		excludeSourceTypes?: Array<
			| 'newswire'
			| 'press_release'
			| 'financial_media'
			| 'general_media'
			| 'aggregator'
			| 'blog'
			| 'government'
		>;
		from?: string;
		to?: string;
		languages?: Array<string>;
		tickers?: Array<string>;
		countries?: Array<string>;
		categories?: Array<string>;
		hasContent?: boolean;
		roles?: Array<
			| 'acquirer'
			| 'target'
			| 'seller'
			| 'defendant'
			| 'subject'
			| 'counterparty'
			| 'supplier'
			| 'customer'
			| 'competitor'
			| 'mentioned'
		>;
		minRelevance?: number;
		eventTypes?: Array<
			| 'earnings'
			| 'guidance'
			| 'mna'
			| 'ipo_listing'
			| 'capital_action'
			| 'rating_action'
			| 'management_change'
			| 'legal'
			| 'regulatory'
			| 'bankruptcy_distress'
			| 'product_partnership'
			| 'investment_expansion'
			| 'operational_incident'
			| 'labor_restructuring'
			| 'macro'
			| 'geopolitics'
		>;
		eventDirections?: Array<'positive' | 'negative' | 'neutral' | 'unclear'>;
		minImportance?: 'low' | 'medium' | 'high' | 'critical';
		sectors?: Array<string>;
		companyCountries?: Array<string>;
		exchanges?: Array<string>;
		orderBy?: 'publishedAt' | 'firstSeenAt' | 'revisedAt' | 'availableAt';
		order?: 'asc' | 'desc';
		limit?: number;
		cursor?: string;
		include?: Array<'content' | 'companies' | 'events'>;
	};
	'companies.get': {
		companyId: number;
		ifNoneMatch?: string;
	};
	'companies.list': {
		q?: string;
		mic?: string;
		ids?: Array<number>;
		ifNoneMatch?: string;
	};
	'sources.list': {
		ifNoneMatch?: string;
	};
};

export type FinlightOperationOutputs = {
	'articles.get': {
		article?: FinlightArticle | null;
	};
	'articles.getByLink': {
		article?: FinlightArticle | null;
	};
	'articles.search': {
		articles?: Array<FinlightArticle> | null;
		pagination?: FinlightPagination | null;
	};
	'companies.get': {
		company?: FinlightCompany | null;
		etag?: string | null;
		cacheControl?: string | null;
		notModified?: boolean | null;
	};
	'companies.list': {
		companies?: Array<FinlightCompany> | null;
		etag?: string | null;
		notModified?: boolean | null;
	};
	'sources.list': {
		sources?: Array<FinlightSource> | null;
		etag?: string | null;
		notModified?: boolean | null;
	};
};
