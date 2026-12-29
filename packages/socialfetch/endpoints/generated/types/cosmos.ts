// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
// `unknown`: Social Fetch's spec leaves these values open, such as scraped page data or the
// parameters of whichever endpoint a job or monitor runs.
export type Collection = {
	id?: string | null;
	name?: string | null;
	slug?: string | null;
	url?: string | null;
	description?: string | null;
	owner?: Owner | null;
	coverUrl?: string | null;
	postCount?: number | null;
	followers?: number | null;
	collaboratorCount?: number | null;
	subCollectionCount?: number | null;
	isFeatured?: boolean | null;
};
export type Owner = {
	id?: string | null;
	handle?: string | null;
	displayName?: string | null;
	avatarUrl?: string | null;
	isVerified?: boolean | null;
	url?: string | null;
};
export type Page = {
	hasMore?: boolean | null;
	nextCursor?: string | null;
	truncated?: boolean | null;
};
export type Post = {
	id?: string | null;
	url?: string | null;
	createdAt?: string | null;
	caption?: string | null;
	media?: Array<{
		type?: 'image' | 'video' | 'gif' | 'unknown' | (string & {}) | null;
		url?: string | null;
		thumbnailUrl?: string | null;
		width?: number | null;
		height?: number | null;
		durationSeconds?: number | null;
		isAiGenerated?: boolean | null;
		isSafe?: boolean | null;
	}> | null;
	savedBy?: Owner | null;
	collectionId?: string | null;
	sourceUrl?: string | null;
	sourceAuthor?: {
		handle?: string | null;
		name?: string | null;
		url?: string | null;
	} | null;
	isFeatured?: boolean | null;
	product?: {
		name?: string | null;
		brand?: string | null;
		description?: string | null;
		price?: number | null;
		currency?: string | null;
		availability?: string | null;
	} | null;
};
export type CosmosInputs = {
	'cosmos.getCollection': {
		url: string;
	};
	'cosmos.getPost': {
		url: string;
	};
	'cosmos.getProfile': {
		handle: string;
	};
	'cosmos.listCollectionPosts': {
		url: string;
		cursor?: string;
	};
	'cosmos.listProfileCollections': {
		handle: string;
		cursor?: string;
	};
	'cosmos.listProfilePosts': {
		handle: string;
		cursor?: string;
	};
	'cosmos.searchPosts': {
		query: string;
		cursor?: string;
	};
};
export type CosmosOutputs = {
	'cosmos.getCollection': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		collection?: Collection | null;
	}>;
	'cosmos.getPost': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		post?: Post | null;
	}>;
	'cosmos.getProfile': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		profile?: {
			id?: string | null;
			handle?: string | null;
			url?: string | null;
			displayName?: string | null;
			bio?: string | null;
			avatarUrl?: string | null;
			websiteUrl?: string | null;
			isPremium?: boolean | null;
			isVerified?: boolean | null;
			socialLinks?: {
				instagram?: string | null;
				x?: string | null;
				tiktok?: string | null;
				spotify?: string | null;
			} | null;
			stats?: {
				posts?: number | null;
				collections?: number | null;
				followers?: number | null;
				following?: number | null;
			} | null;
		} | null;
	}>;
	'cosmos.listCollectionPosts': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		posts?: Array<Post> | null;
		total?: number | null;
		page?: Page | null;
	}>;
	'cosmos.listProfileCollections': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		profile?: Owner | null;
		collections?: Array<Collection> | null;
		total?: number | null;
		page?: Page | null;
	}>;
	'cosmos.listProfilePosts': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		profile?: Owner | null;
		posts?: Array<Post> | null;
		total?: number | null;
		page?: Page | null;
	}>;
	'cosmos.searchPosts': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		query?: string | null;
		posts?: Array<Post> | null;
		total?: number | null;
		page?: Page | null;
	}>;
};
