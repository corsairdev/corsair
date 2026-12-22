// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type Broadcaster = {
	platformUserId?: string | null;
	handle?: string | null;
	displayName?: string | null;
	avatarUrl?: string | null;
	followers?: number | null;
	isPartner?: boolean | null;
};
export type Game = {
	id?: string | null;
	slug?: string | null;
	name?: string | null;
	boxArtUrl?: string | null;
};
export type TwitchInputs = {
	'twitch.getClip': {
		url: string;
	};
	'twitch.getClipTranscript': {
		url: string;
		useAiFallback?: boolean;
	};
	'twitch.getProfile': {
		handle: string;
	};
	'twitch.getProfileSchedule': {
		handle: string;
	};
	'twitch.listProfileVideos': {
		handle: string;
		filterBy?: 'highlight' | 'archive' | 'upload';
		sortBy?: 'time' | 'views';
	};
};
export type TwitchOutputs = {
	'twitch.getClip': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		clip?: {
			id?: string | null;
			slug?: string | null;
			url?: string | null;
			embedUrl?: string | null;
			title?: string | null;
			viewCount?: number | null;
			language?: string | null;
			durationSeconds?: number | null;
			thumbnailUrl?: string | null;
			createdAt?: string | null;
			isFeatured?: boolean | null;
			videoUrl?: string | null;
			game?: Game | null;
			broadcaster?: Broadcaster | null;
			curator?: Broadcaster | null;
			videoQualities?: Array<{
				quality?: string | null;
				frameRate?: number | null;
				sourceUrl?: string | null;
			}> | null;
		} | null;
		relatedClips?: Array<{
			id?: string | null;
			slug?: string | null;
			url?: string | null;
			title?: string | null;
			viewCount?: number | null;
			durationSeconds?: number | null;
			thumbnailUrl?: string | null;
			createdAt?: string | null;
			game?: Game | null;
		}> | null;
	}>;
	'twitch.getClipTranscript': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		clip?: {
			id?: string | null;
			url?: string | null;
		} | null;
		transcript?: string | null;
		transcriptSource?: 'captions' | 'ai' | (string & {}) | null | null;
	}>;
	'twitch.getProfile': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		profile?: {
			platform?: 'twitch' | (string & {}) | null;
			handle?: string | null;
			displayName?: string | null;
			bio?: string | null;
			avatarUrl?: string | null;
			bannerUrl?: string | null;
			profileUrl?: string | null;
			platformUserId?: string | null;
			isPartner?: boolean | null;
			isLive?: boolean | null;
			currentViewersCount?: number | null;
			socialLinks?: {
				x?: string | null;
				instagram?: string | null;
				youtube?: string | null;
				tiktok?: string | null;
			} | null;
		} | null;
		metrics?: {
			followers?: number | null;
		} | null;
		recentVideos?: Array<{
			id?: string | null;
			title?: string | null;
			thumbnailUrl?: string | null;
			publishedAt?: string | null;
			viewCount?: number | null;
			durationSeconds?: number | null;
			game?: Game | null;
		}> | null;
		similarStreamers?: Array<{
			platformUserId?: string | null;
			handle?: string | null;
			displayName?: string | null;
			avatarUrl?: string | null;
		}> | null;
	}>;
	'twitch.getProfileSchedule': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		segments?: Array<{
			id?: string | null;
			title?: string | null;
			startAt?: string | null;
			endAt?: string | null;
			isCancelled?: boolean | null;
			categories?: Array<{
				id?: string | null;
				slug?: string | null;
				name?: string | null;
			}> | null;
		}> | null;
	}>;
	'twitch.listProfileVideos': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		videos?: Array<{
			id?: string | null;
			title?: string | null;
			url?: string | null;
			thumbnailUrl?: string | null;
			animatedPreviewUrl?: string | null;
			publishedAt?: string | null;
			viewCount?: number | null;
			durationSeconds?: number | null;
			game?: Game | null;
		}> | null;
	}>;
};
