// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type Author = {
	handle?: string | null;
	displayName?: string | null;
	platformUserId?: string | null;
	verified?: boolean | null;
	creator?: boolean | null;
	avatarUrl?: string | null;
	channelUrl?: string | null;
};
export type Channel = {
	platform?: 'youtube' | (string & {}) | null;
	platformUserId?: string | null;
	handle?: string | null;
	displayName?: string | null;
	profileUrl?: string | null;
};
export type Channel2 = {
	id?: string | null;
	title?: string | null;
	handle?: string | null;
	thumbnailUrl?: string | null;
};
export type Label = {
	question?: boolean | null;
	complaint?: boolean | null;
	purchaseIntent?: boolean | null;
	sponsored?: boolean | null;
	sentiment?: 'positive' | 'neutral' | 'negative' | (string & {}) | null;
};
export type Media = {
	imageUrls?: Array<string> | null;
	linkedVideo?: {
		id?: string | null;
		url?: string | null;
		title?: string | null;
		thumbnailUrl?: string | null;
		publishedAt?: string | null;
		publishedTimeText?: string | null;
		viewCount?: number | null;
		viewCountText?: string | null;
		durationSeconds?: number | null;
		durationText?: string | null;
	} | null;
};
export type Page = {
	nextCursor?: string | null;
	hasMore?: boolean | null;
};
export type Page2 = {
	hasMore?: boolean | null;
	nextCursor?: string | null;
};
export type Playlist = {
	id?: string | null;
	title?: string | null;
	url?: string | null;
	thumbnailUrl?: string | null;
	videoCount?: number | null;
	videoId?: string | null;
	videoUrl?: string | null;
	channel?: {
		id?: string | null;
		title?: string | null;
		handle?: string | null;
		url?: string | null;
	} | null;
};
export type Video = {
	id?: string | null;
	kind?: 'video' | 'short' | 'live' | (string & {}) | null;
	url?: string | null;
	title?: string | null;
	thumbnailUrl?: string | null;
	channel?: Channel2 | null;
	viewCount?: number | null;
	viewCountText?: string | null;
	publishedAt?: string | null;
	publishedTimeText?: string | null;
	durationSeconds?: number | null;
	durationText?: string | null;
	badges?: Array<string> | null;
	description?: string | null;
	likeCount?: number | null;
	likeCountText?: string | null;
	commentCount?: number | null;
	commentCountText?: string | null;
};
export type YoutubeInputs = {
	'youtube.analyzeVideoComments': {
		url: string;
		order?: 'top' | 'newest';
	};
	'youtube.getChannel': {
		channelId?: string | number;
		handle?: string;
		url?: string;
	};
	'youtube.getChannelCommunityPosts': {
		channelId?: string | number;
		handle?: string;
		cursor?: string;
	};
	'youtube.getChannelLiveStreams': {
		channelId?: string | number;
		handle?: string;
		cursor?: string;
	};
	'youtube.getChannelPlaylists': {
		channelId?: string | number;
		handle?: string;
		cursor?: string;
	};
	'youtube.getChannelShorts': {
		channelId?: string | number;
		handle?: string;
		sortBy?: 'latest' | 'popular';
		cursor?: string;
	};
	'youtube.getChannelVideos': {
		channelId?: string | number;
		handle?: string;
		sortBy?: 'latest' | 'popular';
		cursor?: string;
		includeExtras?: boolean;
		labels?: boolean;
	};
	'youtube.getCommunityPost': {
		url: string;
	};
	'youtube.getPlaylist': {
		playlistId: string | number;
		cursor?: string;
	};
	'youtube.getTrendingShorts': Record<string, never>;
	'youtube.getVideo': {
		url: string;
		language?: string;
	};
	'youtube.getVideoCommentReplies': {
		cursor: string;
		labels?: boolean;
	};
	'youtube.getVideoComments': {
		url: string;
		cursor?: string;
		order?: 'top' | 'newest';
		labels?: boolean;
	};
	'youtube.getVideoSponsors': {
		url: string;
		language?: string;
	};
	'youtube.getVideoTranscript': {
		url: string;
		language?: string;
		originalAudio?: boolean;
	};
	'youtube.search': {
		query: string;
		uploadDate?: 'today' | 'this_week' | 'this_month' | 'this_year';
		sortBy?: 'relevance' | 'popular';
		type?: 'videos' | 'shorts' | 'channels' | 'playlists';
		duration?: 'under_3_min' | 'between_3_and_20_min' | 'over_20_min';
		region?: string;
		cursor?: string;
		includeExtras?: boolean;
	};
	'youtube.searchChannel': {
		handle: string;
		query: string;
		cursor?: string;
	};
	'youtube.searchHashtag': {
		hashtag: string;
		type?: 'all' | 'shorts';
		cursor?: string;
	};
	'youtube.searchSuggestions': {
		query: string;
	};
};
export type YoutubeOutputs = {
	'youtube.analyzeVideoComments': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		commentCount?: number | null;
		totalLikes?: number | null;
		totalReplies?: number | null;
		avgLikes?: number | null;
		questionCount?: number | null;
		creatorCommentCount?: number | null;
		verifiedCommentCount?: number | null;
		topComments?: Array<{
			id?: string | null;
			text?: string | null;
			createdAt?: string | null;
			publishedTimeText?: string | null;
			likeCount?: number | null;
			replyCount?: number | null;
			repliesCursor?: string | null;
			author?: Author | null;
		}> | null;
		keywords?: Array<{
			word?: string | null;
			count?: number | null;
		}> | null;
	}>;
	'youtube.getChannel': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		channel?: {
			platform?: 'youtube' | (string & {}) | null;
			handle?: string | null;
			displayName?: string | null;
			bio?: string | null;
			avatarUrl?: string | null;
			bannerUrl?: string | null;
			verified?: boolean | null;
			profileUrl?: string | null;
			platformUserId?: string | null;
			country?: string | null;
			joinedDateText?: string | null;
			email?: string | null;
			hasBusinessEmail?: boolean | null;
			externalLinks?: Array<string> | null;
		} | null;
		metrics?: {
			subscribers?: number | null;
			videos?: number | null;
			views?: number | null;
		} | null;
	}>;
	'youtube.getChannelCommunityPosts': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		channel?: Channel | null;
		posts?: Array<{
			id?: string | null;
			url?: string | null;
			text?: string | null;
			publishedAt?: string | null;
			publishedTimeText?: string | null;
			media?: Media | null;
			metrics?: {
				likes?: number | null;
			} | null;
		}> | null;
		page?: Page | null;
	}>;
	'youtube.getChannelLiveStreams': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		streams?: Array<{
			id?: string | null;
			url?: string | null;
			title?: string | null;
			thumbnailUrl?: string | null;
			status?: 'live' | 'upcoming' | 'ended' | (string & {}) | null | null;
			viewCount?: number | null;
			watchingCount?: number | null;
			viewCountText?: string | null;
			publishedTimeText?: string | null;
			durationSeconds?: number | null;
			durationText?: string | null;
		}> | null;
		page?: Page2 | null;
	}>;
	'youtube.getChannelPlaylists': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		channel?: {
			platform?: 'youtube' | (string & {}) | null;
			platformUserId?: string | null;
			handle?: string | null;
			displayName?: string | null;
			profileUrl?: string | null;
		} | null;
		playlists?: Array<{
			id?: string | null;
			url?: string | null;
			title?: string | null;
			thumbnailUrl?: string | null;
			videoCount?: number | null;
			firstVideoId?: string | null;
		}> | null;
		page?: Page2 | null;
	}>;
	'youtube.getChannelShorts': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		shorts?: Array<{
			id?: string | null;
			url?: string | null;
			title?: string | null;
			thumbnailUrl?: string | null;
			description?: string | null;
			viewCount?: number | null;
			viewCountText?: string | null;
			commentCount?: number | null;
			commentCountText?: string | null;
			likeCount?: number | null;
			likeCountText?: string | null;
			publishDate?: string | null;
			genre?: string | null;
			durationMs?: number | null;
			durationFormatted?: string | null;
		}> | null;
		page?: Page | null;
	}>;
	'youtube.getChannelVideos': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		videos?: Array<{
			id?: string | null;
			url?: string | null;
			title?: string | null;
			thumbnailUrl?: string | null;
			viewCount?: number | null;
			viewCountText?: string | null;
			publishedAt?: string | null;
			publishedTimeText?: string | null;
			durationSeconds?: number | null;
			durationText?: string | null;
			channelTitle?: string | null;
			channelThumbnailUrl?: string | null;
			description?: string | null;
			commentCount?: number | null;
			commentCountText?: string | null;
			likeCount?: number | null;
			likeCountText?: string | null;
			publishDate?: string | null;
			genre?: string | null;
			durationMs?: number | null;
			durationFormatted?: string | null;
			labels?: Label | null;
		}> | null;
		page?: Page | null;
	}>;
	'youtube.getCommunityPost': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		post?: {
			id?: string | null;
			url?: string | null;
			text?: string | null;
			publishedAt?: string | null;
			publishedTimeText?: string | null;
		} | null;
		channel?: Channel | null;
		media?: Media | null;
		metrics?: {
			likes?: number | null;
		} | null;
	}>;
	'youtube.getPlaylist': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		playlist?: {
			id?: string | null;
			title?: string | null;
			owner?: Channel | null;
			totalVideos?: number | null;
		} | null;
		videos?: Array<{
			id?: string | null;
			title?: string | null;
			url?: string | null;
			thumbnailUrl?: string | null;
			durationSeconds?: number | null;
			durationText?: string | null;
			channelTitle?: string | null;
			channelUrl?: string | null;
		}> | null;
		page?: {
			nextCursor?: string | null;
			hasMore?: boolean | null;
		} | null;
	}>;
	'youtube.getTrendingShorts': SocialfetchResult<{
		shorts?: Array<{
			id?: string | null;
			url?: string | null;
			title?: string | null;
			description?: string | null;
			thumbnailUrl?: string | null;
			viewCount?: number | null;
			viewCountText?: string | null;
			likeCount?: number | null;
			likeCountText?: string | null;
			commentCount?: number | null;
			commentCountText?: string | null;
			publishedAt?: string | null;
			publishedDateText?: string | null;
			channel?: {
				id?: string | null;
				url?: string | null;
				handle?: string | null;
				title?: string | null;
			} | null;
			keywords?: Array<string> | null;
			durationMs?: number | null;
			durationText?: string | null;
		}> | null;
		totalResults?: number | null;
	}>;
	'youtube.getVideo': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		video?: {
			id?: string | null;
			url?: string | null;
			title?: string | null;
			description?: string | null;
			descriptionLinks?: Array<string> | null;
			thumbnailUrl?: string | null;
			publishedAt?: string | null;
			publishDateText?: string | null;
			durationMs?: number | null;
			durationFormatted?: string | null;
			genre?: string | null;
			keywords?: Array<string> | null;
			isPaidPromotion?: boolean | null;
			isMadeWithAi?: boolean | null;
			aiDisclosure?: string | null;
		} | null;
		channel?: {
			platform?: 'youtube' | (string & {}) | null;
			handle?: string | null;
			displayName?: string | null;
			profileUrl?: string | null;
			platformUserId?: string | null;
			subscriberCountText?: string | null;
		} | null;
		metrics?: {
			views?: number | null;
			likes?: number | null;
			comments?: number | null;
		} | null;
		chapters?: Array<{
			title?: string | null;
			startTimeText?: string | null;
			startTimeSeconds?: number | null;
		}> | null;
		captions?: Array<{
			label?: string | null;
			languageCode?: string | null;
			kind?: string | null;
			isTranslatable?: boolean | null;
		}> | null;
		musicCredits?: Array<{
			song?: string | null;
			artist?: string | null;
			album?: string | null;
			writers?: string | null;
			licensedToYouTubeBy?: string | null;
		}> | null;
		relatedVideos?: Array<{
			id?: string | null;
			url?: string | null;
			title?: string | null;
			thumbnailUrl?: string | null;
			publishedAt?: string | null;
			publishedTimeText?: string | null;
			viewCount?: number | null;
			viewCountText?: string | null;
			durationSeconds?: number | null;
			durationText?: string | null;
			channel?: {
				displayName?: string | null;
				handle?: string | null;
				profileUrl?: string | null;
				platformUserId?: string | null;
			} | null;
		}> | null;
	}>;
	'youtube.getVideoCommentReplies': SocialfetchResult<{
		replies?: Array<{
			id?: string | null;
			text?: string | null;
			publishedAt?: string | null;
			publishedTimeText?: string | null;
			replyLevel?: number | null;
			likes?: number | null;
			replyCount?: number | null;
			author?: {
				name?: string | null;
				channelId?: string | null;
				channelUrl?: string | null;
				avatarUrl?: string | null;
				isVerified?: boolean | null;
				isCreator?: boolean | null;
			} | null;
			labels?: Label | null;
		}> | null;
		page?: {
			nextCursor?: string | null;
			hasMore?: boolean | null;
		} | null;
	}>;
	'youtube.getVideoComments': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		comments?: Array<{
			id?: string | null;
			text?: string | null;
			createdAt?: string | null;
			publishedTimeText?: string | null;
			likeCount?: number | null;
			replyCount?: number | null;
			repliesCursor?: string | null;
			author?: Author | null;
			labels?: Label | null;
		}> | null;
		page?: {
			nextCursor?: string | null;
			hasMore?: boolean | null;
		} | null;
	}>;
	'youtube.getVideoSponsors': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		video?: {
			id?: string | null;
			url?: string | null;
			title?: string | null;
			isPaidPromotion?: boolean | null;
			channel?: {
				platform?: 'youtube' | (string & {}) | null;
				platformUserId?: string | null;
				handle?: string | null;
				displayName?: string | null;
				profileUrl?: string | null;
				avatarUrl?: string | null;
			} | null;
		} | null;
		sponsors?: Array<{
			name?: string | null;
			website?: string | null;
			confidence?: 'high' | 'medium' | 'low' | (string & {}) | null | null;
			evidence?: Array<{
				source?: string | null;
				text?: string | null;
			}> | null;
		}> | null;
		transcriptChecked?: boolean | null;
	}>;
	'youtube.getVideoTranscript': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'lookup_failed'
			| (string & {})
			| null;
		video?: {
			id?: string | null;
			url?: string | null;
			type?: 'video' | 'short' | (string & {}) | null | null;
		} | null;
		transcript?: {
			segments?: Array<{
				text?: string | null;
				startMs?: number | null;
				endMs?: number | null;
			}> | null;
			plainText?: string | null;
			language?: string | null;
			languageCode?: string | null;
			autoGenerated?: boolean | null;
		} | null;
		availableLanguages?: Array<{
			code?: string | null;
			name?: string | null;
			autoGenerated?: boolean | null;
		}> | null;
	}>;
	'youtube.search': SocialfetchResult<{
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
		playlists?: Array<Playlist> | null;
		shelves?: Array<{
			type?: string | null;
			title?: string | null;
			items?: Array<Video> | null;
		}> | null;
		liveStreams?: Array<Video> | null;
		totalResults?: number | null;
		page?: Page | null;
	}>;
	'youtube.searchChannel': SocialfetchResult<{
		handle?: string | null;
		query?: string | null;
		videos?: Array<Video> | null;
		shorts?: Array<Video> | null;
		liveStreams?: Array<Video> | null;
		playlists?: Array<Playlist> | null;
		totalResults?: number | null;
		page?: Page | null;
	}>;
	'youtube.searchHashtag': SocialfetchResult<{
		hashtag?: string | null;
		type?: 'all' | 'shorts' | (string & {}) | null;
		results?: Array<{
			id?: string | null;
			kind?: 'video' | 'short' | (string & {}) | null;
			url?: string | null;
			title?: string | null;
			description?: string | null;
			thumbnailUrl?: string | null;
			channel?: Channel2 | null;
			viewCount?: number | null;
			viewCountText?: string | null;
			publishedAt?: string | null;
			publishedTimeText?: string | null;
			durationSeconds?: number | null;
			durationText?: string | null;
			badges?: Array<string> | null;
		}> | null;
		totalResults?: number | null;
		page?: Page | null;
	}>;
	'youtube.searchSuggestions': SocialfetchResult<{
		query?: string | null;
		suggestions?: Array<{
			text?: string | null;
			type?: 'query' | 'channel' | (string & {}) | null;
			channel?: {
				platform?: 'youtube' | (string & {}) | null;
				platformUserId?: string | null;
				handle?: string | null;
				displayName?: string | null;
				avatarUrl?: string | null;
			} | null;
		}> | null;
		totalSuggestions?: number | null;
	}>;
};
