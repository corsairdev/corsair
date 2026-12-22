// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
// `unknown`: Social Fetch's spec leaves these values open, such as scraped page data or the
// parameters of whichever endpoint a job or monitor runs.
export type Comment = {
	id?: number | null;
	type?:
		| 'story'
		| 'comment'
		| 'job'
		| 'poll'
		| 'pollopt'
		| 'unknown'
		| (string & {})
		| null;
	author?: string | null;
	createdAt?: string | null;
	title?: string | null;
	text?: string | null;
	url?: string | null;
	score?: number | null;
	commentCount?: number | null;
	parentId?: number | null;
	childIds?: Array<number> | null;
	dead?: boolean | null;
	deleted?: boolean | null;
	itemUrl?: string | null;
};
export type Page = {
	page?: number | null;
	pageSize?: number | null;
	returned?: number | null;
	hasMore?: boolean | null;
	nextPage?: number | null;
};
export type HackerNewsInputs = {
	'hackerNews.getCommentContext': {
		id: number | string;
	};
	'hackerNews.getItem': {
		id: number | string;
	};
	'hackerNews.getMaxItem': Record<string, never>;
	'hackerNews.getStory': {
		id: number | string;
	};
	'hackerNews.getStoryComments': {
		id: number | string;
		limit?: number;
		cursor?: string;
		labels?: boolean;
	};
	'hackerNews.getUpdates': Record<string, never>;
	'hackerNews.getUserComments': {
		username: string;
		page?: number | null;
		limit?: number;
	};
	'hackerNews.getUserFavorites': {
		username: string;
		page?: number;
	};
	'hackerNews.getUserProfile': {
		username: string;
	};
	'hackerNews.getUserSubmissions': {
		username: string;
		page?: number | null;
		limit?: number;
	};
	'hackerNews.listFeed': {
		feed: 'top' | 'new' | 'best' | 'ask' | 'show' | 'jobs';
		page?: number | null;
		limit?: number;
	};
	'hackerNews.listWhoIsHiring': {
		month?: string;
		page?: number | null;
		limit?: number;
	};
	'hackerNews.search': {
		query?: string;
		type?:
			| 'all'
			| 'story'
			| 'comment'
			| 'ask_hn'
			| 'show_hn'
			| 'launch_hn'
			| 'job'
			| 'poll';
		sort?: 'popularity' | 'date';
		dateRange?: '24h' | 'week' | 'month' | 'year' | 'all';
		createdAfter?: string;
		createdBefore?: string;
		page?: number | null;
		limit?: 10 | 20 | 30 | 50;
		frontPageOnly?: boolean;
		searchStoryText?: boolean;
		searchAuthor?: boolean;
		prefix?: boolean;
		typoTolerance?: boolean;
		author?: string;
		domain?: string;
		url?: string;
		minPoints?: number | null;
	};
};
export type HackerNewsOutputs = {
	'hackerNews.getCommentContext': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'not_comment' | (string & {}) | null;
		comment?: Comment | null;
		ancestors?: Array<Comment> | null;
		story?: Comment | null;
	}>;
	'hackerNews.getItem': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		item?: Comment | null;
	}>;
	'hackerNews.getMaxItem': SocialfetchResult<{
		maxItemId?: number | null;
		fetchedAt?: string | null;
	}>;
	'hackerNews.getStory': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'not_story' | (string & {}) | null;
		story?: {
			id?: number | null;
			author?: string | null;
			createdAt?: string | null;
			title?: string | null;
			text?: string | null;
			url?: string | null;
			score?: number | null;
			commentCount?: number | null;
			childIds?: Array<number> | null;
			dead?: boolean | null;
			deleted?: boolean | null;
			itemUrl?: string | null;
		} | null;
	}>;
	'hackerNews.getStoryComments': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'not_story' | (string & {}) | null;
		story?: {
			id?: number | null;
			title?: string | null;
			author?: string | null;
			commentCount?: number | null;
			itemUrl?: string | null;
		} | null;
		rootCommentIds?: Array<number> | null;
		comments?: Array<{
			id?: number | null;
			parentId?: number | null;
			childIds?: Array<number> | null;
			author?: string | null;
			createdAt?: string | null;
			text?: string | null;
			dead?: boolean | null;
			deleted?: boolean | null;
			itemUrl?: string | null;
			labels?: {
				question?: boolean | null;
				complaint?: boolean | null;
				purchaseIntent?: boolean | null;
				sponsored?: boolean | null;
				sentiment?: 'positive' | 'neutral' | 'negative' | (string & {}) | null;
			} | null;
		}> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
		traversal?: {
			returnedNodes?: number | null;
			discoveredNodes?: number | null;
			snapshotAt?: string | null;
		} | null;
	}>;
	'hackerNews.getUpdates': SocialfetchResult<{
		changedItemIds?: Array<number> | null;
		changedUsernames?: Array<string> | null;
		fetchedAt?: string | null;
	}>;
	'hackerNews.getUserComments': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		user?: {
			username?: string | null;
			profileUrl?: string | null;
		} | null;
		items?: Array<Comment> | null;
		page?: Page | null;
	}>;
	'hackerNews.getUserFavorites': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'private_or_unavailable'
			| (string & {})
			| null;
		user?: {
			username?: string | null;
			profileUrl?: string | null;
		} | null;
		items?: Array<Comment> | null;
		page?: {
			page?: number | null;
			returned?: number | null;
			hasMore?: boolean | null;
			nextPage?: number | null;
			droppedCount?: number | null;
		} | null;
	}>;
	'hackerNews.getUserProfile': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		profile?: {
			username?: string | null;
			createdAt?: string | null;
			karma?: number | null;
			about?: string | null;
			profileUrl?: string | null;
		} | null;
	}>;
	'hackerNews.getUserSubmissions': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		user?: {
			username?: string | null;
			profileUrl?: string | null;
		} | null;
		items?: Array<Comment> | null;
		page?: Page | null;
	}>;
	'hackerNews.listFeed': SocialfetchResult<{
		feed?:
			| 'top'
			| 'new'
			| 'best'
			| 'ask'
			| 'show'
			| 'jobs'
			| (string & {})
			| null;
		items?: Array<Comment> | null;
		page?: {
			page?: number | null;
			pageSize?: number | null;
			returned?: number | null;
			totalIds?: number | null;
			hasMore?: boolean | null;
			nextPage?: number | null;
			droppedCount?: number | null;
		} | null;
	}>;
	'hackerNews.listWhoIsHiring': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		thread?: {
			id?: number | null;
			title?: string | null;
			createdAt?: string | null;
			itemUrl?: string | null;
		} | null;
		items?: Array<{
			commentId?: number | null;
			author?: string | null;
			createdAt?: string | null;
			text?: string | null;
			company?: string | null;
			role?: string | null;
			location?: string | null;
			remote?: boolean | null;
			salary?: string | null;
			visa?: boolean | null;
			contact?: string | null;
			itemUrl?: string | null;
		}> | null;
		page?: Page | null;
	}>;
	'hackerNews.search': SocialfetchResult<{
		query?: string | null;
		hits?: Array<{
			id?: number | null;
			type?:
				| 'story'
				| 'comment'
				| 'poll'
				| 'job'
				| 'pollopt'
				| 'unknown'
				| (string & {})
				| null;
			author?: string | null;
			createdAt?: string | null;
			title?: string | null;
			text?: string | null;
			url?: string | null;
			score?: number | null;
			commentCount?: number | null;
			storyId?: number | null;
			parentId?: number | null;
			tags?: Array<string> | null;
			itemUrl?: string | null;
		}> | null;
		page?: {
			page?: number | null;
			pageSize?: number | null;
			returned?: number | null;
			hasMore?: boolean | null;
			nextPage?: number | null;
			totalHits?: number | null;
			totalHitsExact?: boolean | null;
			maxAccessibleHits?: number | null;
		} | null;
	}>;
};
