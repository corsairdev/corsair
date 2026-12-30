// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
// `unknown`: Social Fetch's spec leaves these values open, such as scraped page data or the
// parameters of whichever endpoint a job or monitor runs.
export type Author = {
	id?: string | null;
	handle?: string | null;
	username?: string | null;
	url?: string | null;
	displayName?: string | null;
	bioHtml?: string | null;
	bio?: string | null;
	avatar?: {
		url?: string | null;
		staticUrl?: string | null;
	} | null;
	header?: {
		url?: string | null;
		staticUrl?: string | null;
	} | null;
	createdAt?: string | null;
	stats?: {
		followers?: number | null;
		following?: number | null;
		posts?: number | null;
	} | null;
	isBot?: boolean | null;
	isLocked?: boolean | null;
	isVerified?: boolean | null;
	isPro?: boolean | null;
	isDonor?: boolean | null;
	isInvestor?: boolean | null;
	isParody?: boolean | null;
	isDiscoverable?: boolean | null;
	countryCode?: string | null;
	fields?: Array<{
		name?: string | null;
		valueHtml?: string | null;
		value?: string | null;
		verifiedAt?: string | null;
	}> | null;
	emojis?: Array<{
		shortcode?: string | null;
		url?: string | null;
		staticUrl?: string | null;
	}> | null;
};
export type BoostOf = {
	id?: string | null;
	url?: string | null;
	createdAt?: string | null;
	editedAt?: string | null;
	language?: string | null;
	contentHtml?: string | null;
	text?: string | null;
	contentWarning?: string | null;
	isSensitive?: boolean | null;
	visibility?: string | null;
	author?: Author | null;
	replyTo?: {
		postId?: string | null;
		accountId?: string | null;
	} | null;
	conversationId?: string | null;
	stats?: Stat | null;
	reactions?: Array<{
		id?: string | null;
		count?: number | null;
	}> | null;
	media?: Array<Media> | null;
	hashtags?: Array<{
		name?: string | null;
		url?: string | null;
	}> | null;
	mentions?: Array<{
		id?: string | null;
		handle?: string | null;
		url?: string | null;
	}> | null;
	emojis?: Array<{
		shortcode?: string | null;
		url?: string | null;
		staticUrl?: string | null;
	}> | null;
	card?: Card | null;
	poll?: Poll | null;
	group?: Group | null;
};
export type Card = {
	url?: string | null;
	title?: string | null;
	description?: string | null;
	type?: string | null;
	providerName?: string | null;
	imageUrl?: string | null;
};
export type Comment = {
	id?: string | null;
	url?: string | null;
	createdAt?: string | null;
	editedAt?: string | null;
	language?: string | null;
	contentHtml?: string | null;
	text?: string | null;
	contentWarning?: string | null;
	isSensitive?: boolean | null;
	visibility?: string | null;
	author?: Author | null;
	replyTo?: {
		postId?: string | null;
		accountId?: string | null;
	} | null;
	conversationId?: string | null;
	stats?: Stat | null;
	reactions?: Array<{
		id?: string | null;
		count?: number | null;
	}> | null;
	media?: Array<Media> | null;
	hashtags?: Array<{
		name?: string | null;
		url?: string | null;
	}> | null;
	mentions?: Array<{
		id?: string | null;
		handle?: string | null;
		url?: string | null;
	}> | null;
	emojis?: Array<{
		shortcode?: string | null;
		url?: string | null;
		staticUrl?: string | null;
	}> | null;
	card?: Card | null;
	poll?: Poll | null;
	group?: Group | null;
	isBoost?: boolean | null;
	boostOf?: BoostOf | null;
	quote?: BoostOf | null;
	labels?: {
		question?: boolean | null;
		complaint?: boolean | null;
		purchaseIntent?: boolean | null;
		sponsored?: boolean | null;
		sentiment?: 'positive' | 'neutral' | 'negative' | (string & {}) | null;
	} | null;
};
export type Group = {
	id?: string | null;
	title?: string | null;
	url?: string | null;
	memberCount?: number | null;
	isPrivate?: boolean | null;
};
export type Media = {
	id?: string | null;
	type?:
		| 'image'
		| 'video'
		| 'gifv'
		| 'audio'
		| 'unknown'
		| (string & {})
		| null;
	url?: string | null;
	previewUrl?: string | null;
	description?: string | null;
	blurhash?: string | null;
	width?: number | null;
	height?: number | null;
	durationSeconds?: number | null;
};
export type Page = {
	hasMore?: boolean | null;
	nextCursor?: string | null;
	truncated?: boolean | null;
};
export type Poll = {
	id?: string | null;
	expiresAt?: string | null;
	expired?: boolean | null;
	multiple?: boolean | null;
	votes?: number | null;
	options?: Array<{
		title?: string | null;
		votes?: number | null;
	}> | null;
};
export type Post = {
	id?: string | null;
	url?: string | null;
	createdAt?: string | null;
	editedAt?: string | null;
	language?: string | null;
	contentHtml?: string | null;
	text?: string | null;
	contentWarning?: string | null;
	isSensitive?: boolean | null;
	visibility?: string | null;
	author?: Author | null;
	replyTo?: {
		postId?: string | null;
		accountId?: string | null;
	} | null;
	conversationId?: string | null;
	stats?: Stat | null;
	reactions?: Array<{
		id?: string | null;
		count?: number | null;
	}> | null;
	media?: Array<Media> | null;
	hashtags?: Array<{
		name?: string | null;
		url?: string | null;
	}> | null;
	mentions?: Array<{
		id?: string | null;
		handle?: string | null;
		url?: string | null;
	}> | null;
	emojis?: Array<{
		shortcode?: string | null;
		url?: string | null;
		staticUrl?: string | null;
	}> | null;
	card?: Card | null;
	poll?: Poll | null;
	group?: Group | null;
	isBoost?: boolean | null;
	boostOf?: BoostOf | null;
	quote?: BoostOf | null;
};
export type Stat = {
	replies?: number | null;
	directReplies?: number | null;
	boosts?: number | null;
	favourites?: number | null;
	quotes?: number | null;
};
export type GabInputs = {
	'gab.getPost': {
		url: string;
	};
	'gab.getProfile': {
		handle: string;
	};
	'gab.listPostComments': {
		url: string;
		sort?: 'top' | 'newest' | 'oldest';
		cursor?: string;
		labels?: boolean;
	};
	'gab.listProfilePosts': {
		handle: string;
		cursor?: string;
		includeReplies?: boolean;
		onlyMedia?: boolean;
		labels?: boolean;
	};
	'gab.searchGroups': {
		query: string;
		cursor?: string;
	};
	'gab.searchPosts': {
		query: string;
		cursor?: string;
	};
	'gab.searchProfiles': {
		query: string;
		cursor?: string;
	};
};
export type GabOutputs = {
	'gab.getPost': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		post?: Post | null;
	}>;
	'gab.getProfile': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		profile?: Author | null;
	}>;
	'gab.listPostComments': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		sort?: 'top' | 'newest' | 'oldest' | (string & {}) | null;
		comments?: Array<Comment> | null;
		page?: Page | null;
	}>;
	'gab.listProfilePosts': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'private' | (string & {}) | null;
		profile?: {
			id?: string | null;
			handle?: string | null;
			url?: string | null;
			displayName?: string | null;
		} | null;
		posts?: Array<Comment> | null;
		mediaOnly?: boolean | null;
		page?: Page | null;
	}>;
	'gab.searchGroups': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		query?: string | null;
		groups?: Array<{
			id?: string | null;
			title?: string | null;
			description?: string | null;
			url?: string | null;
			coverImageUrl?: string | null;
			memberCount?: number | null;
			category?: string | null;
			createdAt?: string | null;
			isVerified?: boolean | null;
			isPrivate?: boolean | null;
			isModerated?: boolean | null;
			isArchived?: boolean | null;
		}> | null;
		page?: Page | null;
	}>;
	'gab.searchPosts': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		query?: string | null;
		posts?: Array<Post> | null;
		page?: Page | null;
	}>;
	'gab.searchProfiles': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		query?: string | null;
		profiles?: Array<Author> | null;
		page?: Page | null;
	}>;
};
