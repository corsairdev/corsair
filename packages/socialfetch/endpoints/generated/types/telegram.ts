// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
// `unknown`: Social Fetch's spec leaves these values open, such as scraped page data or the
// parameters of whichever endpoint a job or monitor runs.
export type Post = {
	postId?: string | null;
	text?: string | null;
	date?: string | null;
	views?: number | null;
	forwardedFrom?: string | null;
	replyTo?: {
		postId?: string | null;
		authorName?: string | null;
		text?: string | null;
	} | null;
	photoUrls?: Array<string> | null;
	videoUrl?: string | null;
	reactions?: Array<{
		emoji?: string | null;
		customEmojiId?: string | null;
		emojiImageUrl?: string | null;
		isPaid?: boolean | null;
		count?: number | null;
	}> | null;
};
export type TelegramInputs = {
	'telegram.getChannel': {
		handle: string;
	};
	'telegram.getChannelPost': {
		handle: string;
		postId: string | number;
	};
	'telegram.getChannelPosts': {
		handle: string;
		cursor?: string;
	};
};
export type TelegramOutputs = {
	'telegram.getChannel': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		entity?: {
			entityType?:
				| 'channel'
				| 'group'
				| 'user_or_bot'
				| 'unknown'
				| (string & {})
				| null;
			title?: string | null;
			description?: string | null;
			subscriberCount?: number | null;
			memberCount?: number | null;
			onlineCount?: number | null;
			avatarUrl?: string | null;
			isVerified?: boolean | null;
			handle?: string | null;
		} | null;
	}>;
	'telegram.getChannelPost': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		post?: Post | null;
	}>;
	'telegram.getChannelPosts': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		posts?: Array<Post> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
	}>;
};
