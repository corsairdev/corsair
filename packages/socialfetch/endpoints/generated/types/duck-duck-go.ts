// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type Page = {
	hasMore?: boolean | null;
	nextCursor?: string | null;
};
export type Result = {
	position?: number | null;
	title?: string | null;
	url?: string | null;
	displayUrl?: string | null;
	snippet?: string | null;
};
export type DuckDuckGoInputs = {
	'duckDuckGo.checkRank': {
		query: string;
		domain: string;
		depth?: number;
		time?: 'day' | 'week' | 'month' | 'year';
		country?: string;
		language?: string;
	};
	'duckDuckGo.getInstantAnswer': {
		query: string;
	};
	'duckDuckGo.searchImages': {
		query: string;
		time?: 'day' | 'week' | 'month' | 'year';
		size?: 'small' | 'medium' | 'large' | 'wallpaper';
		color?:
			| 'color'
			| 'monochrome'
			| 'red'
			| 'orange'
			| 'yellow'
			| 'green'
			| 'blue'
			| 'purple'
			| 'pink'
			| 'brown'
			| 'black'
			| 'gray'
			| 'teal'
			| 'white';
		type?: 'photo' | 'clipart' | 'gif' | 'transparent' | 'line';
		layout?: 'square' | 'tall' | 'wide';
		license?:
			| 'any'
			| 'public'
			| 'share'
			| 'share_commercially'
			| 'modify'
			| 'modify_commercially';
		safeSearch?: 'strict' | 'moderate' | 'off';
		cursor?: string;
		country?: string;
		language?: string;
	};
	'duckDuckGo.searchNews': {
		query: string;
		time?: 'day' | 'week' | 'month' | 'year';
		cursor?: string;
		country?: string;
		language?: string;
	};
	'duckDuckGo.searchVideos': {
		query: string;
		time?: 'day' | 'week' | 'month';
		cursor?: string;
		country?: string;
		language?: string;
	};
	'duckDuckGo.searchWeb': {
		query: string;
		time?: 'day' | 'week' | 'month' | 'year';
		cursor?: string;
		country?: string;
		language?: string;
	};
	'duckDuckGo.suggestSearches': {
		query: string;
		country?: string;
		language?: string;
	};
};
export type DuckDuckGoOutputs = {
	'duckDuckGo.checkRank': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		query?: string | null;
		domain?: string | null;
		region?: string | null;
		position?: number | null;
		result?: Result | null;
		positions?: Array<number> | null;
		checkedResults?: number | null;
		pagesChecked?: number | null;
		exhausted?: boolean | null;
		partial?: boolean | null;
	}>;
	'duckDuckGo.getInstantAnswer': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		query?: string | null;
		heading?: string | null;
		type?: string | null;
		entity?: string | null;
		abstract?: {
			text?: string | null;
			source?: string | null;
			url?: string | null;
		} | null;
		answer?: {
			text?: string | null;
			type?: string | null;
		} | null;
		definition?: {
			text?: string | null;
			source?: string | null;
			url?: string | null;
		} | null;
		image?: string | null;
		officialWebsite?: string | null;
		infobox?: Array<{
			label?: string | null;
			value?: string | null;
		}> | null;
		results?: Array<{
			text?: string | null;
			url?: string | null;
		}> | null;
		relatedTopics?: Array<{
			text?: string | null;
			url?: string | null;
		}> | null;
		redirect?: string | null;
	}>;
	'duckDuckGo.searchImages': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		query?: string | null;
		region?: string | null;
		images?: Array<{
			title?: string | null;
			imageUrl?: string | null;
			thumbnail?: string | null;
			pageUrl?: string | null;
			width?: number | null;
			height?: number | null;
			format?: string | null;
			firstSeenAt?: string | null;
		}> | null;
		relatedSearches?: Array<string> | null;
		page?: Page | null;
	}>;
	'duckDuckGo.searchNews': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		query?: string | null;
		region?: string | null;
		articles?: Array<{
			title?: string | null;
			url?: string | null;
			excerpt?: string | null;
			source?: string | null;
			publishedAt?: string | null;
			relativeTime?: string | null;
			image?: string | null;
		}> | null;
		page?: Page | null;
	}>;
	'duckDuckGo.searchVideos': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		query?: string | null;
		region?: string | null;
		videos?: Array<{
			title?: string | null;
			url?: string | null;
			description?: string | null;
			duration?: string | null;
			publishedAt?: string | null;
			publisher?: string | null;
			uploader?: string | null;
			viewCount?: number | null;
			thumbnail?: string | null;
			embedUrl?: string | null;
		}> | null;
		page?: Page | null;
	}>;
	'duckDuckGo.searchWeb': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		query?: string | null;
		region?: string | null;
		pageNumber?: number | null;
		results?: Array<Result> | null;
		ads?: Array<{
			title?: string | null;
			domain?: string | null;
			displayUrl?: string | null;
			snippet?: string | null;
		}> | null;
		page?: Page | null;
	}>;
	'duckDuckGo.suggestSearches': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		query?: string | null;
		region?: string | null;
		queries?: Array<{
			text?: string | null;
		}> | null;
	}>;
};
