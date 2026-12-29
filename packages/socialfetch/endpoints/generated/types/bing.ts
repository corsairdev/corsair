// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type Page = {
	hasMore?: boolean | null;
	nextCursor?: string | null;
	truncated?: boolean | null;
};
export type Result = {
	position?: number | null;
	title?: string | null;
	url?: string | null;
	displayUrl?: string | null;
	snippet?: string | null;
	date?: string | null;
};
export type BingInputs = {
	'bing.checkRank': {
		query: string;
		domain: string;
		depth?: number;
		time?: 'day' | 'week' | 'month';
		country?: string;
		language?: string;
	};
	'bing.searchVideos': {
		query: string;
		time?: 'day' | 'week' | 'month';
		cursor?: string;
		country?: string;
		language?: string;
	};
	'bing.searchWeb': {
		query: string;
		time?: 'day' | 'week' | 'month';
		cursor?: string;
		country?: string;
		language?: string;
	};
	'bing.suggestSearches': {
		query: string;
		country?: string;
		language?: string;
	};
};
export type BingOutputs = {
	'bing.checkRank': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		query?: string | null;
		domain?: string | null;
		market?: string | null;
		position?: number | null;
		result?: Result | null;
		positions?: Array<number> | null;
		checkedResults?: number | null;
		pagesChecked?: number | null;
		exhausted?: boolean | null;
		featured?: boolean | null;
		partial?: boolean | null;
	}>;
	'bing.searchVideos': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		query?: string | null;
		market?: string | null;
		videos?: Array<{
			id?: string | null;
			title?: string | null;
			url?: string | null;
			duration?: string | null;
			viewCount?: number | null;
			publishedAt?: string | null;
			publishedText?: string | null;
			publisher?: string | null;
			uploader?: string | null;
			uploaderUrl?: string | null;
			thumbnail?: string | null;
		}> | null;
		page?: Page | null;
	}>;
	'bing.searchWeb': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		query?: string | null;
		market?: string | null;
		pageNumber?: number | null;
		totalResults?: number | null;
		results?: Array<Result> | null;
		ads?: Array<{
			title?: string | null;
			domain?: string | null;
			displayUrl?: string | null;
			snippet?: string | null;
		}> | null;
		summary?: {
			text?: string | null;
			sources?: Array<{
				title?: string | null;
				url?: string | null;
			}> | null;
		} | null;
		relatedSearches?: Array<{
			text?: string | null;
		}> | null;
		page?: Page | null;
	}>;
	'bing.suggestSearches': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		query?: string | null;
		market?: string | null;
		queries?: Array<{
			text?: string | null;
		}> | null;
	}>;
};
