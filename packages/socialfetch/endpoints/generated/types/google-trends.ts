// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type Point = {
	time?: string | null;
	label?: string | null;
	values?: Array<number> | null;
	hasData?: Array<boolean> | null;
	isPartial?: boolean | null;
	period?: number | null;
};
export type Region = {
	geo?: string | null;
	name?: string | null;
	values?: Array<number> | null;
	hasData?: Array<boolean> | null;
	leadingTermIndex?: number | null;
	coordinates?: {
		lat?: number | null;
		lng?: number | null;
	} | null;
};
export type Rising = {
	query?: string | null;
	change?: {
		percent?: number | null;
		breakout?: boolean | null;
	} | null;
};
export type GoogleTrendsInputs = {
	'googleTrends.getInterestByRegion': {
		query: Array<string> | string;
		geo?: '' | string;
		category?: number;
		source?: 'web' | 'images' | 'news' | 'youtube' | 'shopping';
		language?: string;
		time?: string;
		resolution?: 'region' | 'dma' | 'city';
		includeLowVolume?: boolean;
	};
	'googleTrends.getInterestOverTime': {
		query: Array<string> | string;
		geo?: '' | string;
		category?: number;
		source?: 'web' | 'images' | 'news' | 'youtube' | 'shopping';
		language?: string;
		time?: Array<string> | string;
	};
	'googleTrends.getRelatedQueries': {
		query: string;
		geo?: '' | string;
		category?: number;
		source?: 'web' | 'images' | 'news' | 'youtube' | 'shopping';
		language?: string;
		time?: string;
	};
	'googleTrends.getReport': {
		query: string;
		geo?: '' | string;
		category?: number;
		source?: 'web' | 'images' | 'news' | 'youtube' | 'shopping';
		language?: string;
		time?: string;
	};
	'googleTrends.listCategories': {
		language?: string;
	};
	'googleTrends.listGeos': {
		language?: string;
		country?: string;
		level?: 'country' | 'subdivision' | 'metro';
	};
	'googleTrends.listSuggestions': {
		query: string;
		language?: string;
	};
	'googleTrends.listTrending': {
		geo?: string;
		hours?: 4 | 24 | 48 | 168;
		category?: number;
		active?: boolean;
		sort?: 'recency' | 'volume';
		limit?: number;
		cursor?: string;
	};
	'googleTrends.listTrendingHeadlines': {
		geo?: string;
	};
};
export type GoogleTrendsOutputs = {
	'googleTrends.getInterestByRegion': SocialfetchResult<{
		lookupStatus?: 'found' | 'no_data' | (string & {}) | null;
		geo?: string | null;
		category?: number | null;
		source?:
			| 'web'
			| 'images'
			| 'news'
			| 'youtube'
			| 'shopping'
			| (string & {})
			| null;
		language?: string | null;
		queries?: Array<string> | null;
		time?: string | null;
		includeLowVolume?: boolean | null;
		resolution?: string | null;
		regions?: Array<Region> | null;
	}>;
	'googleTrends.getInterestOverTime': SocialfetchResult<{
		lookupStatus?: 'found' | 'no_data' | (string & {}) | null;
		geo?: string | null;
		category?: number | null;
		source?:
			| 'web'
			| 'images'
			| 'news'
			| 'youtube'
			| 'shopping'
			| (string & {})
			| null;
		language?: string | null;
		queries?: Array<string> | null;
		times?: Array<string> | null;
		resolution?: string | null;
		points?: Array<Point> | null;
		averages?: Array<number> | null;
		notes?: Array<string> | null;
	}>;
	'googleTrends.getRelatedQueries': SocialfetchResult<{
		lookupStatus?: 'found' | 'no_data' | (string & {}) | null;
		geo?: string | null;
		category?: number | null;
		source?:
			| 'web'
			| 'images'
			| 'news'
			| 'youtube'
			| 'shopping'
			| (string & {})
			| null;
		language?: string | null;
		query?: string | null;
		time?: string | null;
		top?: Array<{
			query?: string | null;
			value?: number | null;
		}> | null;
		rising?: Array<Rising> | null;
	}>;
	'googleTrends.getReport': SocialfetchResult<{
		lookupStatus?: 'found' | 'no_data' | (string & {}) | null;
		geo?: string | null;
		category?: number | null;
		source?:
			| 'web'
			| 'images'
			| 'news'
			| 'youtube'
			| 'shopping'
			| (string & {})
			| null;
		language?: string | null;
		query?: string | null;
		time?: string | null;
		timeSeries?: {
			resolution?: string | null;
			points?: Array<Point> | null;
			averages?: Array<number> | null;
			notes?: Array<string> | null;
		} | null;
		regions?: {
			resolution?: string | null;
			regions?: Array<Region> | null;
		} | null;
		relatedQueries?: {
			top?: Array<{
				query?: string | null;
				value?: number | null;
			}> | null;
			rising?: Array<Rising> | null;
		} | null;
	}>;
	'googleTrends.listCategories': SocialfetchResult<{
		lookupStatus?: 'found' | (string & {}) | null;
		language?: string | null;
		total?: number | null;
		categories?: Array<{
			id?: number | null;
			name?: string | null;
			level?: number | null;
			parentId?: number | null;
			path?: Array<number> | null;
		}> | null;
	}>;
	'googleTrends.listGeos': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		language?: string | null;
		country?: string | null;
		level?: 'country' | 'subdivision' | 'metro' | (string & {}) | null | null;
		total?: number | null;
		geos?: Array<{
			id?: string | null;
			name?: string | null;
			level?: 'country' | 'subdivision' | 'metro' | (string & {}) | null;
			parentId?: string | null;
		}> | null;
	}>;
	'googleTrends.listSuggestions': SocialfetchResult<{
		lookupStatus?: 'found' | 'no_data' | (string & {}) | null;
		query?: string | null;
		language?: string | null;
		limit?: 5 | null;
		topics?: Array<{
			id?: string | null;
			title?: string | null;
			type?: string | null;
		}> | null;
	}>;
	'googleTrends.listTrending': SocialfetchResult<{
		lookupStatus?: 'found' | (string & {}) | null;
		geo?: string | null;
		hours?: number | null;
		category?: number | null;
		active?: boolean | null;
		sort?: 'recency' | 'volume' | (string & {}) | null;
		limit?: number | null;
		trends?: Array<{
			query?: string | null;
			geo?: string | null;
			startedAt?: string | null;
			endedAt?: string | null;
			searchVolume?: number | null;
			growthPercent?: number | null;
			relatedSearches?: Array<string> | null;
			categories?: Array<number> | null;
			categoryNames?: Array<string> | null;
		}> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
	}>;
	'googleTrends.listTrendingHeadlines': SocialfetchResult<{
		lookupStatus?: 'found' | (string & {}) | null;
		geo?: string | null;
		limit?: 10 | null;
		trends?: Array<{
			query?: string | null;
			searchVolume?: {
				label?: string | null;
				min?: number | null;
			} | null;
			startedAt?: string | null;
			image?: {
				url?: string | null;
				source?: string | null;
			} | null;
			news?: Array<{
				title?: string | null;
				url?: string | null;
				source?: string | null;
				image?: string | null;
			}> | null;
		}> | null;
	}>;
};
