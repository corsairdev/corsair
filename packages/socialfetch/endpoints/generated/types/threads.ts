// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
// `unknown`: Social Fetch's spec leaves these values open, such as scraped page data or the
// parameters of whichever endpoint a job or monitor runs.
export type Author = {
	platform?: 'threads' | (string & {}) | null;
	platformUserId?: string | null;
	handle?: string | null;
	displayName?: string | null;
	avatarUrl?: string | null;
	verified?: boolean | null;
	privateAccount?: boolean | null;
};
export type Label = {
	question?: boolean | null;
	complaint?: boolean | null;
	purchaseIntent?: boolean | null;
	sponsored?: boolean | null;
	sentiment?: 'positive' | 'neutral' | 'negative' | (string & {}) | null;
};
export type LinkPreview = {
	url?: string | null;
	title?: string | null;
	displayUrl?: string | null;
	imageUrl?: string | null;
};
export type Media = {
	mediaType?:
		| 'text'
		| 'image'
		| 'video'
		| 'carousel'
		| 'unknown'
		| (string & {})
		| null;
	images?: Array<{
		url?: string | null;
		width?: number | null;
		height?: number | null;
	}> | null;
	videos?: Array<{
		url?: string | null;
		width?: number | null;
		height?: number | null;
	}> | null;
	dimensions?: {
		width?: number | null;
		height?: number | null;
	} | null;
	accessibilityCaption?: string | null;
};
export type Metric = {
	likes?: number | null;
	views?: number | null;
	replies?: number | null;
	reposts?: number | null;
	quotes?: number | null;
	reshares?: number | null;
};
export type Poll = {
	id?: string | null;
	finished?: boolean | null;
	options?: Array<{
		text?: string | null;
		votes?: number | null;
	}> | null;
};
export type Replie = {
	id?: string | null;
	shortcode?: string | null;
	url?: string | null;
	caption?: string | null;
	createdAt?: string | null;
	author?: Author | null;
	metrics?: Metric | null;
	media?: Media | null;
	isPaidPartnership?: boolean | null;
	isEdited?: boolean | null;
	replyTo?: ReplyTo | null;
	linkPreview?: LinkPreview | null;
	topicTag?: {
		id?: string | null;
		name?: string | null;
	} | null;
	poll?: Poll | null;
};
export type ReplyTo = {
	postId?: string | null;
	handle?: string | null;
	platformUserId?: string | null;
};
export type ThreadsInputs = {
	'threads.getPost': {
		url: string;
		trim?: boolean;
	};
	'threads.getProfile': {
		handle: string;
	};
	'threads.getProfilePosts': {
		handle: string;
		trim?: boolean;
		labels?: boolean;
	};
	'threads.search': {
		query: string;
		startDate?: string;
		endDate?: string;
		trim?: boolean;
		labels?: boolean;
	};
	'threads.searchUsers': {
		query: string;
	};
};
export type ThreadsOutputs = {
	'threads.getPost': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		post?: {
			id?: string | null;
			shortcode?: string | null;
			url?: string | null;
			caption?: string | null;
			createdAt?: string | null;
			isReply?: boolean | null;
			replyControl?: string | null;
			unavailableReason?: string | null;
			isPaidPartnership?: boolean | null;
			isEdited?: boolean | null;
			replyTo?: ReplyTo | null;
			linkPreview?: LinkPreview | null;
			topicTag?: {
				id?: string | null;
				name?: string | null;
			} | null;
			poll?: Poll | null;
		} | null;
		author?: Author | null;
		metrics?: Metric | null;
		media?: Media | null;
		threadItems?: Array<{
			id?: string | null;
			shortcode?: string | null;
			url?: string | null;
			caption?: string | null;
			createdAt?: string | null;
			author?: Author | null;
			metrics?: Metric | null;
			media?: Media | null;
			isPaidPartnership?: boolean | null;
			isEdited?: boolean | null;
			replyTo?: ReplyTo | null;
			linkPreview?: LinkPreview | null;
			topicTag?: {
				id?: string | null;
				name?: string | null;
			} | null;
			poll?: Poll | null;
		}> | null;
		replies?: Array<Replie> | null;
		relatedPosts?: Array<Replie> | null;
	}>;
	'threads.getProfile': SocialfetchResult<{
		lookupStatus?: 'found' | 'private' | 'not_found' | (string & {}) | null;
		profile?: {
			platform?: 'threads' | (string & {}) | null;
			handle?: string | null;
			displayName?: string | null;
			bio?: string | null;
			avatarUrl?: string | null;
			verified?: boolean | null;
			profileUrl?: string | null;
			privateAccount?: boolean | null;
			platformUserId?: string | null;
			threadsOnlyUser?: boolean | null;
			bioLinks?: Array<{
				url?: string | null;
				verified?: boolean | null;
				id?: string | null;
			}> | null;
			avatarVersions?: Array<{
				url?: string | null;
				width?: number | null;
				height?: number | null;
			}> | null;
		} | null;
		metrics?: {
			followers?: number | null;
		} | null;
	}>;
	'threads.getProfilePosts': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		posts?: Array<{
			id?: string | null;
			shortcode?: string | null;
			url?: string | null;
			caption?: string | null;
			createdAt?: string | null;
			author?: {
				platform?: 'threads' | (string & {}) | null;
				handle?: string | null;
				platformUserId?: string | null;
				avatarUrl?: string | null;
				verified?: boolean | null;
				privateAccount?: boolean | null;
			} | null;
			metrics?: {
				likes?: number | null;
				replies?: number | null;
				reposts?: number | null;
				reshares?: number | null;
				quotes?: number | null;
			} | null;
			media?: {
				images?: Array<{
					url?: string | null;
					width?: number | null;
					height?: number | null;
				}> | null;
				videos?: Array<{
					url?: string | null;
					width?: number | null;
					height?: number | null;
					type?: string | null;
				}> | null;
				carousel?: Array<{
					images?: Array<{
						url?: string | null;
						width?: number | null;
						height?: number | null;
					}> | null;
					videos?: Array<{
						url?: string | null;
						width?: number | null;
						height?: number | null;
						type?: string | null;
					}> | null;
				}> | null;
			} | null;
			pinned?: boolean | null;
			reply?: boolean | null;
			isPaidPartnership?: boolean | null;
			isEdited?: boolean | null;
			replyTo?: ReplyTo | null;
			linkPreview?: LinkPreview | null;
			topicTag?: {
				id?: string | null;
				name?: string | null;
			} | null;
			poll?: Poll | null;
			labels?: Label | null;
		}> | null;
	}>;
	'threads.search': SocialfetchResult<{
		query?: string | null;
		posts?: Array<{
			id?: string | null;
			platform?: 'threads' | (string & {}) | null;
			url?: string | null;
			code?: string | null;
			text?: string | null;
			createdAt?: string | null;
			author?: {
				id?: string | null;
				handle?: string | null;
				displayName?: string | null;
				avatarUrl?: string | null;
				verified?: boolean | null;
				privateAccount?: boolean | null;
				profileUrl?: string | null;
			} | null;
			metrics?: {
				likes?: number | null;
				reposts?: number | null;
				quotes?: number | null;
				replies?: number | null;
			} | null;
			media?: Array<{
				type?: 'image' | 'video' | 'unknown' | (string & {}) | null;
				url?: string | null;
				width?: number | null;
				height?: number | null;
			}> | null;
			isReply?: boolean | null;
			isPaidPartnership?: boolean | null;
			isEdited?: boolean | null;
			replyTo?: ReplyTo | null;
			linkPreview?: LinkPreview | null;
			topicTag?: {
				id?: string | null;
				name?: string | null;
			} | null;
			poll?: Poll | null;
			labels?: Label | null;
		}> | null;
		totalResults?: number | null;
	}>;
	'threads.searchUsers': SocialfetchResult<{
		query?: string | null;
		users?: Array<{
			platform?: 'threads' | (string & {}) | null;
			handle?: string | null;
			displayName?: string | null;
			avatarUrl?: string | null;
			verified?: boolean | null;
			profileUrl?: string | null;
			platformUserId?: string | null;
			activeOnThreads?: boolean | null;
			onboardedToThreads?: boolean | null;
		}> | null;
		totalUsers?: number | null;
	}>;
};
