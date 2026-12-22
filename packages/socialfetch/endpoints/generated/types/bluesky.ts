// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
// `unknown`: Social Fetch's spec leaves these values open, such as scraped page data or the
// parameters of whichever endpoint a job or monitor runs.
export type Author = {
	platform?: 'bluesky' | (string & {}) | null;
	platformUserId?: string | null;
	handle?: string | null;
	displayName?: string | null;
	avatarUrl?: string | null;
	verified?: boolean | null;
	moderationLabels?: Array<string> | null;
};
export type Embed = {
	kind?:
		| 'external'
		| 'images'
		| 'video'
		| 'record'
		| 'unknown'
		| (string & {})
		| null;
	external?: External | null;
	images?: Array<Image> | null;
	video?: Video | null;
	record?: {
		uri?: string | null;
		cid?: string | null;
	} | null;
	quote?: {
		state?:
			| 'available'
			| 'not_found'
			| 'blocked'
			| 'detached'
			| 'unsupported'
			| (string & {})
			| null;
		id?: string | null;
		post?: {
			id?: string | null;
			cid?: string | null;
			url?: string | null;
			text?: string | null;
			createdAt?: string | null;
			indexedAt?: string | null;
			languages?: Array<string> | null;
			moderationLabels?: Array<string> | null;
			author?: Author | null;
			metrics?: Metric | null;
			embed?: {
				kind?:
					| 'external'
					| 'images'
					| 'video'
					| 'record'
					| 'unknown'
					| (string & {})
					| null;
				external?: External | null;
				images?: Array<Image> | null;
				video?: Video | null;
				record?: {
					uri?: string | null;
					cid?: string | null;
				} | null;
			} | null;
		} | null;
	} | null;
};
export type External = {
	url?: string | null;
	title?: string | null;
	description?: string | null;
	thumbUrl?: string | null;
};
export type Image = {
	url?: string | null;
	thumbUrl?: string | null;
	alt?: string | null;
	aspectRatio?: {
		width?: number | null;
		height?: number | null;
	} | null;
};
export type Link = {
	url?: string | null;
	text?: string | null;
};
export type Mention = {
	platformUserId?: string | null;
	handle?: string | null;
};
export type Metric = {
	likes?: number | null;
	reposts?: number | null;
	replies?: number | null;
	quotes?: number | null;
	bookmarks?: number | null;
};
export type Page = {
	nextCursor?: string | null;
	hasMore?: boolean | null;
};
export type Replie = {
	id?: string | null;
	cid?: string | null;
	url?: string | null;
	text?: string | null;
	createdAt?: string | null;
	indexedAt?: string | null;
	editedAt?: string | null;
	languages?: Array<string> | null;
	isReply?: boolean | null;
	inReplyTo?: {
		id?: string | null;
		cid?: string | null;
		authorId?: string | null;
	} | null;
	rootPost?: {
		id?: string | null;
		cid?: string | null;
		authorId?: string | null;
	} | null;
	hashtags?: Array<string> | null;
	mentions?: Array<Mention> | null;
	links?: Array<Link> | null;
	moderationLabels?: Array<string> | null;
	selfLabels?: Array<string> | null;
	threadgate?: Threadgate | null;
	author?: Author | null;
	metrics?: Metric | null;
	embed?: Embed | null;
};
export type Threadgate = {
	allow?: Array<
		'mentioned' | 'followers' | 'following' | 'list' | (string & {})
	> | null;
	lists?: Array<{
		id?: string | null;
		name?: string | null;
	}> | null;
	hiddenReplies?: Array<string> | null;
};
export type Video = {
	url?: string | null;
	thumbnailUrl?: string | null;
	alt?: string | null;
	aspectRatio?: {
		width?: number | null;
		height?: number | null;
	} | null;
	presentation?: string | null;
};
export type BlueskyInputs = {
	'bluesky.getPost': {
		url: string;
	};
	'bluesky.getProfile': {
		handle: string;
	};
	'bluesky.getProfilePosts': {
		handle: string;
		cursor?: string;
		userId?: string | number;
		labels?: boolean;
	};
	'bluesky.searchPosts': {
		query: string;
		sort?: 'latest' | 'top';
		since?: string;
		until?: string;
		lang?: string;
		author?: string;
		mentions?: string;
		domain?: string;
		url?: string;
		tag?: string;
		limit?: number;
		cursor?: string;
	};
};
export type BlueskyOutputs = {
	'bluesky.getPost': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		post?: {
			id?: string | null;
			cid?: string | null;
			url?: string | null;
			text?: string | null;
			createdAt?: string | null;
			indexedAt?: string | null;
			editedAt?: string | null;
			languages?: Array<string> | null;
			isReply?: boolean | null;
			inReplyTo?: {
				id?: string | null;
				cid?: string | null;
				authorId?: string | null;
			} | null;
			rootPost?: {
				id?: string | null;
				cid?: string | null;
				authorId?: string | null;
			} | null;
			hashtags?: Array<string> | null;
			mentions?: Array<Mention> | null;
			links?: Array<Link> | null;
			moderationLabels?: Array<string> | null;
			selfLabels?: Array<string> | null;
			threadgate?: Threadgate | null;
		} | null;
		author?: Author | null;
		metrics?: Metric | null;
		embed?: Embed | null;
		replies?: Array<Replie> | null;
	}>;
	'bluesky.getProfile': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		profile?: {
			platform?: 'bluesky' | (string & {}) | null;
			handle?: string | null;
			displayName?: string | null;
			bio?: string | null;
			avatarUrl?: string | null;
			verified?: boolean | null;
			profileUrl?: string | null;
			platformUserId?: string | null;
			createdAt?: string | null;
		} | null;
		metrics?: {
			followers?: number | null;
			following?: number | null;
			posts?: number | null;
		} | null;
	}>;
	'bluesky.getProfilePosts': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		posts?: Array<{
			id?: string | null;
			cid?: string | null;
			url?: string | null;
			text?: string | null;
			createdAt?: string | null;
			indexedAt?: string | null;
			editedAt?: string | null;
			languages?: Array<string> | null;
			isReply?: boolean | null;
			inReplyTo?: {
				id?: string | null;
				cid?: string | null;
				authorId?: string | null;
			} | null;
			rootPost?: {
				id?: string | null;
				cid?: string | null;
				authorId?: string | null;
			} | null;
			hashtags?: Array<string> | null;
			mentions?: Array<Mention> | null;
			links?: Array<Link> | null;
			moderationLabels?: Array<string> | null;
			selfLabels?: Array<string> | null;
			threadgate?: Threadgate | null;
			author?: Author | null;
			metrics?: Metric | null;
			embed?: Embed | null;
			labels?: {
				question?: boolean | null;
				complaint?: boolean | null;
				purchaseIntent?: boolean | null;
				sponsored?: boolean | null;
				sentiment?: 'positive' | 'neutral' | 'negative' | (string & {}) | null;
			} | null;
		}> | null;
		page?: Page | null;
	}>;
	'bluesky.searchPosts': SocialfetchResult<{
		lookupStatus?: 'found' | (string & {}) | null;
		posts?: Array<Replie> | null;
		page?: Page | null;
	}>;
};
