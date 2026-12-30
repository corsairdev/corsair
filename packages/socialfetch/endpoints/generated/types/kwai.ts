// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type Author = {
	id?: string | null;
	encryptedId?: string | null;
	handle?: string | null;
	displayName?: string | null;
	avatarUrl?: string | null;
	isVerified?: boolean | null;
	url?: string | null;
};
export type Stat = {
	views?: number | null;
	likes?: number | null;
	comments?: number | null;
	shares?: number | null;
};
export type KwaiInputs = {
	'kwai.getProfile': {
		handle: string;
	};
	'kwai.getVideo': {
		url: string;
	};
	'kwai.listProfileVideos': {
		handle: string;
		cursor?: string;
	};
};
export type KwaiOutputs = {
	'kwai.getProfile': SocialfetchResult<{
		lookupStatus?: 'found' | 'private' | 'not_found' | (string & {}) | null;
		profile?: {
			id?: string | null;
			encryptedId?: string | null;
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
			creatorLevel?: number | null;
			createdAt?: string | null;
			stats?: {
				followers?: number | null;
				following?: number | null;
				videos?: number | null;
				likes?: number | null;
			} | null;
		} | null;
	}>;
	'kwai.getVideo': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		video?: {
			id?: string | null;
			url?: string | null;
			caption?: string | null;
			hashtags?: Array<string> | null;
			createdAt?: string | null;
			durationSeconds?: number | null;
			width?: number | null;
			height?: number | null;
			coverUrl?: string | null;
			videoUrl?: string | null;
			stats?: Stat | null;
			soundName?: string | null;
			isPinned?: boolean | null;
			author?: Author | null;
			transcript?: string | null;
		} | null;
	}>;
	'kwai.listProfileVideos': SocialfetchResult<{
		lookupStatus?: 'found' | 'private' | 'not_found' | (string & {}) | null;
		profile?: {
			id?: string | null;
			encryptedId?: string | null;
			handle?: string | null;
			displayName?: string | null;
			avatarUrl?: string | null;
			isVerified?: boolean | null;
			url?: string | null;
			isBanned?: boolean | null;
		} | null;
		videos?: Array<{
			id?: string | null;
			url?: string | null;
			caption?: string | null;
			hashtags?: Array<string> | null;
			createdAt?: string | null;
			durationSeconds?: number | null;
			width?: number | null;
			height?: number | null;
			coverUrl?: string | null;
			videoUrl?: string | null;
			stats?: Stat | null;
			soundName?: string | null;
			isPinned?: boolean | null;
			author?: Author | null;
		}> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
	}>;
};
