// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type Author = {
	id?: string | null;
	displayName?: string | null;
	avatarUrl?: string | null;
	url?: string | null;
	isVerified?: boolean | null;
};
export type Image = {
	url?: string | null;
	previewUrl?: string | null;
	width?: number | null;
	height?: number | null;
};
export type Label = {
	question?: boolean | null;
	complaint?: boolean | null;
	purchaseIntent?: boolean | null;
	sponsored?: boolean | null;
	sentiment?: 'positive' | 'neutral' | 'negative' | (string & {}) | null;
};
export type Page = {
	hasMore?: boolean | null;
	nextCursor?: string | null;
	truncated?: boolean | null;
	total?: number | null;
};
export type Post = {
	id?: string | null;
	shortCode?: string | null;
	url?: string | null;
	text?: string | null;
	isTextTruncated?: boolean | null;
	title?: string | null;
	createdAt?: string | null;
	editedAt?: string | null;
	region?: string | null;
	source?: string | null;
	topics?: Array<string> | null;
	mentions?: Array<string> | null;
	images?: Array<Image> | null;
	video?: Video | null;
	stats?: Stat | null;
	author?: Author | null;
	repostOf?: RepostOf | null;
};
export type Replie = {
	id?: string | null;
	text?: string | null;
	createdAt?: string | null;
	region?: string | null;
	likes?: number | null;
	imageUrls?: Array<string> | null;
	author?: Author | null;
};
export type RepostOf = {
	id?: string | null;
	shortCode?: string | null;
	url?: string | null;
	text?: string | null;
	isTextTruncated?: boolean | null;
	title?: string | null;
	createdAt?: string | null;
	editedAt?: string | null;
	region?: string | null;
	source?: string | null;
	topics?: Array<string> | null;
	mentions?: Array<string> | null;
	images?: Array<Image> | null;
	video?: Video | null;
	stats?: Stat | null;
	author?: Author | null;
};
export type Stat = {
	reposts?: number | null;
	comments?: number | null;
	likes?: number | null;
};
export type Stat2 = {
	posts?: number | null;
	followers?: number | null;
	followersLabel?: string | null;
	following?: number | null;
};
export type Trend = {
	rank?: number | null;
	title?: string | null;
	query?: string | null;
	heat?: number | null;
	labelIconUrl?: string | null;
	isPinned?: boolean | null;
	isPromoted?: boolean | null;
	url?: string | null;
};
export type Video = {
	url?: string | null;
	coverUrl?: string | null;
	title?: string | null;
	durationSeconds?: number | null;
	playCount?: number | null;
	playCountLabel?: string | null;
};
export type WeiboInputs = {
	'weibo.getPost': {
		postId: string | number;
	};
	'weibo.getProfile': {
		profileId: string | number;
	};
	'weibo.listCommentReplies': {
		commentId: string | number;
	};
	'weibo.listPostComments': {
		postId: string | number;
		labels?: boolean;
	};
	'weibo.listProfilePosts': {
		profileId: string | number;
		labels?: boolean;
	};
	'weibo.listTrending': Record<string, never>;
	'weibo.searchPosts': {
		query: string;
		sort?: 'top' | 'recent';
	};
	'weibo.searchProfiles': {
		query: string;
	};
};
export type WeiboOutputs = {
	'weibo.getPost': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		post?: Post | null;
	}>;
	'weibo.getProfile': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		profile?: {
			id?: string | null;
			url?: string | null;
			displayName?: string | null;
			bio?: string | null;
			gender?: 'male' | 'female' | (string & {}) | null | null;
			avatarUrl?: string | null;
			isVerified?: boolean | null;
			verifiedLabel?: string | null;
			stats?: Stat2 | null;
			bannerUrl?: string | null;
			verifiedType?: number | null;
			memberLevel?: number | null;
		} | null;
	}>;
	'weibo.listCommentReplies': SocialfetchResult<{
		lookupStatus?: 'found' | 'empty' | (string & {}) | null;
		comment?: {
			id?: string | null;
			text?: string | null;
			createdAt?: string | null;
			region?: string | null;
			likes?: number | null;
			imageUrls?: Array<string> | null;
			author?: Author | null;
			replyCount?: number | null;
			isLikedByAuthor?: boolean | null;
			replies?: Array<Replie> | null;
		} | null;
		replies?: Array<Replie> | null;
		page?: Page | null;
	}>;
	'weibo.listPostComments': SocialfetchResult<{
		lookupStatus?: 'found' | 'empty' | (string & {}) | null;
		comments?: Array<{
			id?: string | null;
			text?: string | null;
			createdAt?: string | null;
			region?: string | null;
			likes?: number | null;
			imageUrls?: Array<string> | null;
			author?: Author | null;
			replyCount?: number | null;
			isLikedByAuthor?: boolean | null;
			replies?: Array<Replie> | null;
			labels?: Label | null;
		}> | null;
		page?: Page | null;
	}>;
	'weibo.listProfilePosts': SocialfetchResult<{
		lookupStatus?: 'found' | 'empty' | 'not_found' | (string & {}) | null;
		posts?: Array<{
			id?: string | null;
			shortCode?: string | null;
			url?: string | null;
			text?: string | null;
			isTextTruncated?: boolean | null;
			title?: string | null;
			createdAt?: string | null;
			editedAt?: string | null;
			region?: string | null;
			source?: string | null;
			topics?: Array<string> | null;
			mentions?: Array<string> | null;
			images?: Array<Image> | null;
			video?: Video | null;
			stats?: Stat | null;
			author?: Author | null;
			repostOf?: RepostOf | null;
			labels?: Label | null;
		}> | null;
		page?: Page | null;
	}>;
	'weibo.listTrending': SocialfetchResult<{
		trends?: Array<Trend> | null;
		rising?: Array<Trend> | null;
	}>;
	'weibo.searchPosts': SocialfetchResult<{
		lookupStatus?: 'found' | 'empty' | (string & {}) | null;
		query?: string | null;
		sort?: 'top' | 'recent' | (string & {}) | null;
		posts?: Array<Post> | null;
		page?: Page | null;
	}>;
	'weibo.searchProfiles': SocialfetchResult<{
		lookupStatus?: 'found' | 'empty' | (string & {}) | null;
		query?: string | null;
		profiles?: Array<{
			id?: string | null;
			url?: string | null;
			displayName?: string | null;
			bio?: string | null;
			gender?: 'male' | 'female' | (string & {}) | null | null;
			avatarUrl?: string | null;
			isVerified?: boolean | null;
			verifiedLabel?: string | null;
			stats?: Stat2 | null;
		}> | null;
		page?: Page | null;
	}>;
};
