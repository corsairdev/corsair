// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type Author = {
	id?: string | null;
	secUid?: string | null;
	handle?: string | null;
	displayName?: string | null;
	avatarUrl?: string | null;
	isVerified?: boolean | null;
	url?: string | null;
};
export type Item = {
	rank?: number | null;
	isPinned?: boolean | null;
	word?: string | null;
	hotValue?: number | null;
	views?: number | null;
	videoCount?: number | null;
	labelCode?: number | null;
	labelImageUrl?: string | null;
	coverUrl?: string | null;
	eventTime?: string | null;
	url?: string | null;
};
export type Page = {
	hasMore?: boolean | null;
	nextCursor?: string | null;
};
export type Video = {
	id?: string | null;
	url?: string | null;
	mediaType?: 'video' | 'images' | (string & {}) | null;
	caption?: string | null;
	title?: string | null;
	hashtags?: Array<string> | null;
	createdAt?: string | null;
	durationSeconds?: number | null;
	width?: number | null;
	height?: number | null;
	coverUrl?: string | null;
	videoUrl?: string | null;
	images?: Array<{
		url?: string | null;
		width?: number | null;
		height?: number | null;
	}> | null;
	stats?: {
		views?: number | null;
		likes?: number | null;
		comments?: number | null;
		shares?: number | null;
		saves?: number | null;
	} | null;
	sound?: {
		id?: string | null;
		title?: string | null;
		author?: string | null;
	} | null;
	isPinned?: boolean | null;
	isAd?: boolean | null;
	author?: Author | null;
};
export type DouyinInputs = {
	'douyin.getProfile': {
		secUid: string;
	};
	'douyin.getTrending': Record<string, never>;
	'douyin.getVideo': {
		url: string;
	};
	'douyin.listProfileVideos': {
		secUid: string;
	};
	'douyin.listVideoComments': {
		url: string;
		cursor?: string;
		labels?: boolean;
	};
};
export type DouyinOutputs = {
	'douyin.getProfile': SocialfetchResult<{
		lookupStatus?: 'found' | 'private' | 'not_found' | (string & {}) | null;
		profile?: {
			id?: string | null;
			secUid?: string | null;
			handle?: string | null;
			url?: string | null;
			displayName?: string | null;
			bio?: string | null;
			avatarUrl?: string | null;
			coverUrl?: string | null;
			isVerified?: boolean | null;
			verifiedLabel?: string | null;
			isPrivate?: boolean | null;
			isBanned?: boolean | null;
			ipLocation?: string | null;
			age?: number | null;
			isLive?: boolean | null;
			stats?: {
				followers?: number | null;
				following?: number | null;
				videos?: number | null;
				likes?: number | null;
			} | null;
		} | null;
	}>;
	'douyin.getTrending': SocialfetchResult<{
		updatedAt?: string | null;
		items?: Array<Item> | null;
		rising?: Array<Item> | null;
	}>;
	'douyin.getVideo': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		video?: Video | null;
	}>;
	'douyin.listProfileVideos': SocialfetchResult<{
		lookupStatus?: 'found' | 'private' | 'not_found' | (string & {}) | null;
		profile?: {
			id?: string | null;
			secUid?: string | null;
			handle?: string | null;
			displayName?: string | null;
			avatarUrl?: string | null;
			isVerified?: boolean | null;
			url?: string | null;
			isBanned?: boolean | null;
		} | null;
		videos?: Array<Video> | null;
		truncated?: boolean | null;
		page?: Page | null;
	}>;
	'douyin.listVideoComments': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		videoId?: string | null;
		totalComments?: number | null;
		comments?: Array<{
			id?: string | null;
			text?: string | null;
			createdAt?: string | null;
			likes?: number | null;
			replyCount?: number | null;
			ipLocation?: string | null;
			likedByCreator?: boolean | null;
			isPinned?: boolean | null;
			images?: Array<{
				url?: string | null;
				width?: number | null;
				height?: number | null;
			}> | null;
			author?: Author | null;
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
};
