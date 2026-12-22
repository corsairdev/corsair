// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
// `unknown`: Social Fetch's spec leaves these values open, such as scraped page data or the
// parameters of whichever endpoint a job or monitor runs.
export type Article = {
	id?: string | null;
	title?: string | null;
	publishedAt?: string | null;
	datePrecision?: 'second' | 'day' | (string & {}) | null;
	googleUrl?: string | null;
	url?: string | null;
	ampUrl?: string | null;
	image?: {
		url?: string | null;
		width?: number | null;
		height?: number | null;
	} | null;
	source?: Source | null;
	authors?: Array<{
		name?: string | null;
		topicId?: string | null;
	}> | null;
	label?: string | null;
	storyId?: string | null;
	clusterHeadline?: string | null;
	relatedArticles?: Array<{
		id?: string | null;
		title?: string | null;
		googleUrl?: string | null;
		source?: Source | null;
	}> | null;
};
export type Publisher = {
	id?: string | null;
	name?: string | null;
	tabs?: Array<{
		id?: string | null;
		name?: string | null;
	}> | null;
};
export type Resolved = {
	id?: string | null;
	kind?: 'topic' | 'publisher' | 'unknown' | (string & {}) | null;
	name?: string | null;
	mid?: string | null;
	url?: string | null;
	matchedInput?: boolean | null;
	iconUrl?: string | null;
};
export type Source = {
	name?: string | null;
	url?: string | null;
	publicationId?: string | null;
	iconUrl?: string | null;
};
export type GoogleNewsInputs = {
	'googleNews.getHome': {
		language?: string;
		country?: string;
	};
	'googleNews.getStory': {
		storyId: string | number;
		language?: string;
		country?: string;
	};
	'googleNews.listHeadlines': {
		language?: string;
		country?: string;
	};
	'googleNews.listPublisherArticles': {
		publicationId: string | number;
		language?: string;
		country?: string;
	};
	'googleNews.listSections': {
		language?: string;
		country?: string;
	};
	'googleNews.listTopStories': {
		language?: string;
		country?: string;
	};
	'googleNews.listTopicArticles': {
		topicId: string | number;
		language?: string;
		country?: string;
		tab?: string;
	};
	'googleNews.resolveArticles': {
		language?: string;
		country?: string;
		ids: Array<string | number> | string;
	};
	'googleNews.resolveTopic': {
		language?: string;
		country?: string;
		place?: string;
		section?:
			| 'WORLD'
			| 'NATION'
			| 'BUSINESS'
			| 'TECHNOLOGY'
			| 'ENTERTAINMENT'
			| 'SPORTS'
			| 'SCIENCE'
			| 'HEALTH';
		mid?: string;
		query?: string;
	};
	'googleNews.search': {
		language?: string;
		country?: string;
		query: string;
		cursor?: string;
		when?: string;
		after?: string;
		before?: string;
	};
	'googleNews.suggest': {
		language?: string;
		country?: string;
		query: string;
	};
};
export type GoogleNewsOutputs = {
	'googleNews.getHome': SocialfetchResult<{
		edition?: {
			language?: string | null;
			country?: string | null;
		} | null;
		briefing?: {
			title?: string | null;
			date?: string | null;
		} | null;
		sections?: Array<{
			id?: string | null;
			name?: string | null;
		}> | null;
		articles?: Array<Article> | null;
	}>;
	'googleNews.getStory': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		story?: {
			id?: string | null;
			title?: string | null;
			articles?: Array<Article> | null;
		} | null;
		edition?: {
			language?: string | null;
			country?: string | null;
		} | null;
	}>;
	'googleNews.listHeadlines': SocialfetchResult<{
		edition?: {
			language?: string | null;
			country?: string | null;
		} | null;
		groups?: Array<{
			name?: string | null;
			articles?: Array<Article> | null;
		}> | null;
	}>;
	'googleNews.listPublisherArticles': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		publisher?: Publisher | null;
		articles?: Array<Article> | null;
		streamStatus?:
			| 'live'
			| 'empty'
			| 'unreadable'
			| 'unavailable'
			| (string & {})
			| null
			| null;
		edition?: {
			language?: string | null;
			country?: string | null;
		} | null;
	}>;
	'googleNews.listSections': SocialfetchResult<{
		edition?: {
			language?: string | null;
			country?: string | null;
		} | null;
		sections?: Array<{
			id?: string | null;
			name?: string | null;
		}> | null;
	}>;
	'googleNews.listTopStories': SocialfetchResult<{
		title?: string | null;
		edition?: {
			language?: string | null;
			country?: string | null;
		} | null;
		articles?: Array<Article> | null;
	}>;
	'googleNews.listTopicArticles': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		topic?: Publisher | null;
		articles?: Array<Article> | null;
		streamStatus?:
			| 'live'
			| 'empty'
			| 'unreadable'
			| 'unavailable'
			| (string & {})
			| null
			| null;
	}>;
	'googleNews.resolveArticles': SocialfetchResult<{
		edition?: {
			language?: string | null;
			country?: string | null;
		} | null;
		results?: Array<{
			id?: string | null;
			url?: string | null;
		}> | null;
	}>;
	'googleNews.resolveTopic': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		input?: {
			place?: string | null;
			section?: string | null;
			mid?: string | null;
			query?: string | null;
		} | null;
		resolved?: Resolved | null;
		candidates?: Array<Resolved> | null;
		edition?: {
			language?: string | null;
			country?: string | null;
		} | null;
	}>;
	'googleNews.search': SocialfetchResult<{
		query?: string | null;
		title?: string | null;
		edition?: {
			language?: string | null;
			country?: string | null;
		} | null;
		articles?: Array<Article> | null;
		page?: {
			hasMore?: boolean | null;
			nextBefore?: string | null;
			nextCursor?: string | null;
			windowFull?: boolean | null;
		} | null;
	}>;
	'googleNews.suggest': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		query?: string | null;
		edition?: {
			language?: string | null;
			country?: string | null;
		} | null;
		top?: {
			id?: string | null;
			kind?: 'topic' | 'publisher' | 'unknown' | (string & {}) | null;
			type?: string | null;
			name?: string | null;
			iconUrl?: string | null;
		} | null;
		topics?: Array<{
			id?: string | null;
			name?: string | null;
			path?: string | null;
		}> | null;
	}>;
};
