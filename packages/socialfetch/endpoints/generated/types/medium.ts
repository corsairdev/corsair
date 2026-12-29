// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
// `unknown`: Social Fetch's spec leaves these values open, such as scraped page data or the
// parameters of whichever endpoint a job or monitor runs.
export type Entrie = {
	url?: string | null;
	lastModified?: string | null;
	kind?:
		| 'posts'
		| 'users'
		| 'publications'
		| 'tags'
		| 'lists'
		| 'catalogs'
		| 'topics'
		| 'removed-posts'
		| 'removed-users'
		| 'staticpaths'
		| (string & {})
		| null;
	username?: string | null;
	slug?: string | null;
	tag?: string | null;
	postId?: string | null;
	listId?: string | null;
	priority?: number | null;
	changefreq?: string | null;
	removed?: boolean | null;
};
export type File = {
	url?: string | null;
	path?: string | null;
	kind?:
		| 'posts'
		| 'users'
		| 'publications'
		| 'tags'
		| 'lists'
		| 'catalogs'
		| 'topics'
		| 'removed-posts'
		| 'removed-users'
		| 'staticpaths'
		| (string & {})
		| null;
	date?: string | null;
	lastModified?: string | null;
};
export type Page = {
	limit?: number | null;
	returned?: number | null;
	total?: number | null;
	hasMore?: boolean | null;
	nextCursor?: string | null;
};
export type Page2 = {
	depth?: number | null;
	hasMore?: unknown;
};
export type Post = {
	postId?: string | null;
	title?: string | null;
	url?: string | null;
	authorName?: string | null;
	authorUsername?: string | null;
	publicationSlug?: string | null;
	tags?: Array<string> | null;
	publishedAt?: string | null;
	updatedAt?: string | null;
	host?: string | null;
	isCustomDomain?: boolean | null;
	contentAvailable?: boolean | null;
	contentHtml?: string | null;
	contentText?: string | null;
	snippet?: string | null;
	imageUrl?: string | null;
	wordCount?: number | null;
	readingMinutes?: number | null;
};
export type MediumInputs = {
	'medium.getSitemapIndex': {
		kind:
			| 'posts'
			| 'users'
			| 'publications'
			| 'tags'
			| 'lists'
			| 'catalogs'
			| 'topics'
			| 'removed-posts'
			| 'removed-users'
			| 'staticpaths';
		limit?: number;
		cursor?: string;
	};
	'medium.listAuthorPosts': {
		username: string;
	};
	'medium.listPublicationPosts': {
		slug: string;
		domain?: string;
		tag?: string;
	};
	'medium.listSitemapEntities': {
		kind:
			| 'users'
			| 'publications'
			| 'tags'
			| 'lists'
			| 'catalogs'
			| 'topics'
			| 'removed-posts'
			| 'removed-users';
		date: string;
		limit?: number;
		cursor?: string;
	};
	'medium.listSitemapPosts': {
		date: string;
		limit?: number;
		cursor?: string;
	};
	'medium.listTagPosts': {
		tag: string;
	};
};
export type MediumOutputs = {
	'medium.getSitemapIndex': SocialfetchResult<{
		kind?:
			| 'posts'
			| 'users'
			| 'publications'
			| 'tags'
			| 'lists'
			| 'catalogs'
			| 'topics'
			| 'removed-posts'
			| 'removed-users'
			| 'staticpaths'
			| (string & {})
			| null;
		files?: Array<File> | null;
		count?: number | null;
		latest?: File | null;
		page?: Page | null;
	}>;
	'medium.listAuthorPosts': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		author?: {
			username?: string | null;
			name?: string | null;
			title?: string | null;
			description?: string | null;
			id?: string | null;
			avatarUrl?: string | null;
			url?: string | null;
			host?: string | null;
			isCustomDomain?: boolean | null;
		} | null;
		posts?: Array<Post> | null;
		complete?: boolean | null;
		page?: Page2 | null;
	}>;
	'medium.listPublicationPosts': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		publication?: {
			slug?: string | null;
			name?: string | null;
			title?: string | null;
			description?: string | null;
			id?: string | null;
			url?: string | null;
			host?: string | null;
			isCustomDomain?: boolean | null;
		} | null;
		posts?: Array<Post> | null;
		complete?: boolean | null;
		page?: Page2 | null;
	}>;
	'medium.listSitemapEntities': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		kind?:
			| 'users'
			| 'publications'
			| 'tags'
			| 'lists'
			| 'catalogs'
			| 'topics'
			| 'removed-posts'
			| 'removed-users'
			| (string & {})
			| null;
		date?: string | null;
		entries?: Array<Entrie> | null;
		page?: Page | null;
	}>;
	'medium.listSitemapPosts': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		date?: string | null;
		entries?: Array<Entrie> | null;
		page?: Page | null;
	}>;
	'medium.listTagPosts': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		tag?: {
			slug?: string | null;
			title?: string | null;
			description?: string | null;
			url?: string | null;
			host?: string | null;
			isCustomDomain?: boolean | null;
		} | null;
		posts?: Array<Post> | null;
		complete?: boolean | null;
		page?: Page2 | null;
	}>;
};
