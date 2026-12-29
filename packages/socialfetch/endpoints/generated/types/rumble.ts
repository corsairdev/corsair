// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type Video = {
	id?: string | null;
	kind?: 'video' | 'short' | 'live' | (string & {}) | null;
	url?: string | null;
	title?: string | null;
	thumbnailUrl?: string | null;
	channel?: {
		name?: string | null;
		handle?: string | null;
		url?: string | null;
	} | null;
	viewCount?: number | null;
	viewCountText?: string | null;
	publishedAt?: string | null;
	publishedTimeText?: string | null;
	durationSeconds?: number | null;
	durationText?: string | null;
	badges?: Array<string> | null;
};
export type RumbleInputs = {
	'rumble.getVideo': {
		url: string;
	};
	'rumble.getVideoTranscript': {
		url: string;
	};
	'rumble.listChannelVideos': {
		url: string;
		cursor?: string;
	};
	'rumble.listVideoComments': {
		url: string;
		labels?: boolean;
	};
	'rumble.search': {
		query: string;
		cursor?: string;
	};
};
export type RumbleOutputs = {
	'rumble.getVideo': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		video?: {
			id?: string | null;
			url?: string | null;
			title?: string | null;
			description?: string | null;
			thumbnailUrl?: string | null;
			durationSeconds?: number | null;
			durationFormatted?: string | null;
			publishedAt?: string | null;
			publishDateText?: string | null;
			metrics?: {
				views?: number | null;
				likes?: number | null;
				dislikes?: number | null;
			} | null;
			width?: number | null;
			height?: number | null;
			channel?: {
				name?: string | null;
				handle?: string | null;
				url?: string | null;
			} | null;
			captionTracks?: Array<{
				language?: string | null;
				label?: string | null;
				url?: string | null;
			}> | null;
			embedUrl?: string | null;
			shareUrl?: string | null;
			isLive?: boolean | null;
		} | null;
	}>;
	'rumble.getVideoTranscript': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'lookup_failed'
			| (string & {})
			| null;
		video?: {
			id?: string | null;
			url?: string | null;
		} | null;
		transcript?: {
			language?: string | null;
			plainText?: string | null;
			segments?: Array<{
				text?: string | null;
				startMs?: number | null;
				endMs?: number | null;
			}> | null;
		} | null;
	}>;
	'rumble.listChannelVideos': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		channel?: {
			name?: string | null;
			handle?: string | null;
			url?: string | null;
		} | null;
		videos?: Array<Video> | null;
		shorts?: Array<Video> | null;
		page?: {
			nextCursor?: string | null;
			hasMore?: boolean | null;
		} | null;
	}>;
	'rumble.listVideoComments': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		video?: {
			id?: string | null;
			url?: string | null;
		} | null;
		comments?: Array<{
			id?: string | null;
			text?: string | null;
			createdAt?: string | null;
			publishedTimeText?: string | null;
			likeCount?: number | null;
			dislikeCount?: number | null;
			replyCount?: number | null;
			author?: {
				displayName?: string | null;
				handle?: string | null;
				profileUrl?: string | null;
				avatarUrl?: string | null;
			} | null;
			labels?: {
				question?: boolean | null;
				complaint?: boolean | null;
				purchaseIntent?: boolean | null;
				sponsored?: boolean | null;
				sentiment?: 'positive' | 'neutral' | 'negative' | (string & {}) | null;
			} | null;
		}> | null;
		page?: {
			nextCursor?: string | null;
			hasMore?: boolean | null;
		} | null;
	}>;
	'rumble.search': SocialfetchResult<{
		query?: string | null;
		videos?: Array<Video> | null;
		shorts?: Array<Video> | null;
		channels?: Array<{
			id?: string | null;
			name?: string | null;
			handle?: string | null;
			description?: string | null;
			thumbnailUrl?: string | null;
			subscriberCount?: number | null;
			subscriberCountText?: string | null;
			badges?: Array<string> | null;
		}> | null;
		playlists?: Array<{
			id?: string | null;
			title?: string | null;
			url?: string | null;
			thumbnailUrl?: string | null;
			videoCount?: number | null;
			videoId?: string | null;
			videoUrl?: string | null;
			channel?: {
				id?: string | null;
				name?: string | null;
				handle?: string | null;
				url?: string | null;
			} | null;
		}> | null;
		liveStreams?: Array<Video> | null;
		totalResults?: number | null;
		page?: {
			nextCursor?: string | null;
			hasMore?: boolean | null;
		} | null;
	}>;
};
