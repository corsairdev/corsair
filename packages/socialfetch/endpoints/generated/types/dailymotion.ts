// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type Author = {
	id?: string | null;
	username?: string | null;
	displayName?: string | null;
	avatarUrl?: string | null;
};
export type Avatar = {
	w25?: string | null;
	w60?: string | null;
	w80?: string | null;
	w120?: string | null;
	w190?: string | null;
	w240?: string | null;
	w360?: string | null;
	w480?: string | null;
	w720?: string | null;
};
export type Channel = {
	id?: string | null;
	name?: string | null;
	slug?: string | null;
	description?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};
export type Count = {
	views?: number | null;
	videos?: number | null;
	playlists?: number | null;
	followers?: number | null;
	following?: number | null;
	reposts?: number | null;
	communityMembers?: number | null;
	communityMemberships?: number | null;
	children?: number | null;
};
export type Cover = {
	url?: string | null;
	w100?: string | null;
	w150?: string | null;
	w200?: string | null;
	w250?: string | null;
};
export type Geoblocking = {
	mode?: 'allow' | 'deny' | (string & {}) | null;
	countries?: Array<string> | null;
};
export type Label = {
	question?: boolean | null;
	complaint?: boolean | null;
	purchaseIntent?: boolean | null;
	sponsored?: boolean | null;
	sentiment?: 'positive' | 'neutral' | 'negative' | (string & {}) | null;
};
export type Link = {
	website?: string | null;
	facebook?: string | null;
	twitter?: string | null;
	instagram?: string | null;
	pinterest?: string | null;
};
export type Owner = {
	id?: string | null;
	username?: string | null;
	screenName?: string | null;
	url?: string | null;
	verified?: boolean | null;
	partner?: boolean | null;
};
export type Page = {
	page?: number | null;
	hasMore?: boolean | null;
	nextPage?: number | null;
};
export type Playlist = {
	id?: string | null;
	url?: string | null;
	name?: string | null;
	description?: string | null;
	videoCount?: number | null;
	isPrivate?: boolean | null;
	thumbnailUrl?: string | null;
	largeThumbnailUrl?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	owner?: Owner | null;
};
export type User = {
	id?: string | null;
	username?: string | null;
	screenName?: string | null;
	url?: string | null;
	description?: string | null;
	country?: string | null;
	language?: string | null;
	createdAt?: string | null;
	status?: string | null;
	websiteUrl?: string | null;
	avatarUrl?: string | null;
	largeAvatarUrl?: string | null;
	videoCount?: number | null;
	playlistCount?: number | null;
	followerCount?: number | null;
	followingCount?: number | null;
	viewCount?: number | null;
	verified?: boolean | null;
	partner?: boolean | null;
};
export type Video = {
	id?: string | null;
	url?: string | null;
	shortUrl?: string | null;
	title?: string | null;
	description?: string | null;
	tags?: Array<string> | null;
	language?: string | null;
	country?: string | null;
	categoryId?: string | null;
	durationSeconds?: number | null;
	createdAt?: string | null;
	uploadedAt?: string | null;
	viewCount?: number | null;
	likeCount?: number | null;
	thumbnailUrl?: string | null;
	largeThumbnailUrl?: string | null;
	isLive?: boolean | null;
	onAir?: boolean | null;
	explicit?: boolean | null;
	madeForKids?: boolean | null;
	allowEmbed?: boolean | null;
	geoblocking?: Geoblocking | null;
	partner?: boolean | null;
	verified?: boolean | null;
	alteredWithAi?: boolean | null;
	status?: string | null;
	owner?: Owner | null;
};
export type Video2 = {
	id?: string | null;
	url?: string | null;
	title?: string | null;
	description?: string | null;
	createdAt?: string | null;
	durationSeconds?: number | null;
	aspectRatio?: number | null;
	thumbnailUrl?: string | null;
	viewCount?: number | null;
	explicit?: boolean | null;
	channel?: {
		id?: string | null;
		username?: string | null;
		screenName?: string | null;
		accountType?: string | null;
		avatarUrl?: string | null;
	} | null;
};
export type DailymotionInputs = {
	'dailymotion.getPlaylist': {
		playlistId: string | number;
		page?: number;
		limit?: number;
	};
	'dailymotion.getShortsFeed': {
		country?: string;
	};
	'dailymotion.getUser': {
		user: string;
	};
	'dailymotion.getVideo': {
		videoId: string | number;
	};
	'dailymotion.getVideoSubtitles': {
		videoId: string | number;
	};
	'dailymotion.getVideoTranscript': {
		videoId: string | number;
	};
	'dailymotion.listCategoryVideos': {
		categoryId:
			| 'animals'
			| 'auto'
			| 'people'
			| 'fun'
			| 'creation'
			| 'school'
			| 'videogames'
			| 'kids'
			| 'lifestyle'
			| 'shortfilms'
			| 'music'
			| 'news'
			| 'sport'
			| 'tech'
			| 'travel'
			| 'tv'
			| 'webcam';
		page?: number;
	};
	'dailymotion.listChannels': Record<string, never>;
	'dailymotion.listCommentReplies': {
		videoId: string | number;
		commentId: string | number;
		page?: number;
		labels?: boolean;
	};
	'dailymotion.listHashtagVideos': {
		hashtag: string;
		page?: number;
	};
	'dailymotion.listRelatedVideos': {
		videoId: string | number;
		source?: 'site' | 'api';
		page?: number;
		limit?: number;
	};
	'dailymotion.listUserFollowers': {
		user: string;
		page?: number;
		limit?: number;
	};
	'dailymotion.listUserFollowing': {
		user: string;
		page?: number;
		limit?: number;
	};
	'dailymotion.listUserPlaylists': {
		user: string;
		page?: number;
		limit?: number;
	};
	'dailymotion.listUserVideos': {
		user: string;
		sort?: 'recent' | 'old' | 'visited' | 'trending';
		createdAfter?: string;
		createdBefore?: string;
		page?: number;
		limit?: number;
	};
	'dailymotion.listVideoComments': {
		videoId: string | number;
		page?: number;
		limit?: number;
		labels?: boolean;
	};
	'dailymotion.searchUsers': {
		query: string;
		sort?: 'relevance' | 'popular' | 'recent';
		partner?: 'true';
		verified?: 'true';
		page?: number;
		limit?: number;
	};
	'dailymotion.searchVideos': {
		query?: string;
		sort?:
			| 'relevance'
			| 'recent'
			| 'old'
			| 'visited'
			| 'visited-hour'
			| 'visited-today'
			| 'visited-week'
			| 'visited-month'
			| 'trending';
		category?:
			| 'animals'
			| 'auto'
			| 'people'
			| 'fun'
			| 'creation'
			| 'school'
			| 'videogames'
			| 'kids'
			| 'lifestyle'
			| 'shortfilms'
			| 'music'
			| 'news'
			| 'sport'
			| 'tech'
			| 'travel'
			| 'tv'
			| 'webcam';
		language?: string;
		country?: string;
		tags?: string;
		live?: 'onair' | 'offair';
		minDuration?: number;
		maxDuration?: number;
		createdAfter?: string;
		createdBefore?: string;
		includeExplicit?: 'true' | 'false';
		page?: number;
		limit?: number;
	};
};
export type DailymotionOutputs = {
	'dailymotion.getPlaylist': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		playlist?: Playlist | null;
		videos?: Array<Video> | null;
		total?: number | null;
		page?: Page | null;
	}>;
	'dailymotion.getShortsFeed': SocialfetchResult<{
		country?: string | null;
		videos?: Array<Video2> | null;
	}>;
	'dailymotion.getUser': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		user?: {
			id?: string | null;
			username?: string | null;
			screenName?: string | null;
			url?: string | null;
			description?: string | null;
			status?: string | null;
			country?: string | null;
			city?: string | null;
			language?: string | null;
			createdAt?: string | null;
			verified?: boolean | null;
			partner?: boolean | null;
			counts?: Count | null;
			links?: Link | null;
			avatars?: Avatar | null;
			cover?: Cover | null;
			featuredVideo?: Video | null;
			extras?: {
				status?:
					| 'included'
					| 'not_offered'
					| 'unavailable'
					| (string & {})
					| null;
				tagline?: string | null;
				accountType?: string | null;
				isArtist?: boolean | null;
				liveStreamingEnabled?: boolean | null;
				premiumCreator?: boolean | null;
			} | null;
		} | null;
	}>;
	'dailymotion.getVideo': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		video?: {
			id?: string | null;
			url?: string | null;
			shortUrl?: string | null;
			title?: string | null;
			description?: string | null;
			tags?: Array<string> | null;
			language?: string | null;
			country?: string | null;
			categoryId?: string | null;
			durationSeconds?: number | null;
			createdAt?: string | null;
			uploadedAt?: string | null;
			explicit?: boolean | null;
			madeForKids?: boolean | null;
			allowEmbed?: boolean | null;
			geoblocking?: Geoblocking | null;
			partner?: boolean | null;
			verified?: boolean | null;
			alteredWithAi?: boolean | null;
			status?: string | null;
			updatedAt?: string | null;
			thumbnails?: {
				original?: string | null;
				h60?: string | null;
				h120?: string | null;
				h180?: string | null;
				h240?: string | null;
				h360?: string | null;
				h480?: string | null;
				h720?: string | null;
				h1080?: string | null;
			} | null;
			firstFrames?: {
				h60?: string | null;
				h120?: string | null;
				h180?: string | null;
				h240?: string | null;
				h360?: string | null;
				h480?: string | null;
				h720?: string | null;
				h1080?: string | null;
			} | null;
			storyboard?: {
				spriteUrl?: string | null;
				sprite320Url?: string | null;
				filmstripUrl?: string | null;
				seekerUrl?: string | null;
			} | null;
			embed?: {
				url?: string | null;
				html?: string | null;
			} | null;
			dimensions?: {
				width?: number | null;
				height?: number | null;
				aspectRatio?: number | null;
			} | null;
			metrics?: {
				views?: number | null;
				viewsLastHour?: number | null;
				viewsLastDay?: number | null;
				viewsLastWeek?: number | null;
				viewsLastMonth?: number | null;
				likes?: number | null;
			} | null;
			hashtags?: Array<string> | null;
			aiSubtitleLanguages?: Array<string> | null;
			coordinates?: {
				longitude?: number | null;
				latitude?: number | null;
			} | null;
			conversationOpener?: {
				text?: string | null;
				createdAt?: string | null;
				modifiedAt?: string | null;
			} | null;
			mediaType?: string | null;
			availableFormats?: Array<string> | null;
			live?: {
				isLive?: boolean | null;
				onAir?: boolean | null;
				publicStatus?: string | null;
				recordStatus?: string | null;
				audience?: number | null;
				audienceTotal?: number | null;
				startAt?: string | null;
				endAt?: string | null;
				airingAt?: string | null;
				recurrence?: string | null;
				audioBitrate?: number | null;
				autoRecord?: boolean | null;
			} | null;
			availability?: {
				isPrivate?: boolean | null;
				isPublished?: boolean | null;
				passwordProtected?: boolean | null;
				allowedInPlaylists?: boolean | null;
				advertisingInstreamBlocked?: boolean | null;
				allowContentStitching?: boolean | null;
			} | null;
			owner?: {
				id?: string | null;
				username?: string | null;
				screenName?: string | null;
				url?: string | null;
				description?: string | null;
				status?: string | null;
				country?: string | null;
				city?: string | null;
				language?: string | null;
				createdAt?: string | null;
				verified?: boolean | null;
				partner?: boolean | null;
				counts?: Count | null;
				links?: Link | null;
				avatars?: Avatar | null;
				cover?: Cover | null;
			} | null;
			channel?: Channel | null;
			extras?: {
				status?:
					| 'included'
					| 'not_offered'
					| 'unavailable'
					| (string & {})
					| null;
				detectedLanguage?: string | null;
				categories?: Array<{
					name?: string | null;
					slug?: string | null;
				}> | null;
				iabCategories?: Array<string> | null;
				moderationReviewedAt?: string | null;
				suggestive?: boolean | null;
				canDisplayAds?: boolean | null;
				bestAvailableQuality?: string | null;
				commentCount?: number | null;
				hasTranscript?: boolean | null;
				chapters?: Array<{
					timecode?: string | null;
					title?: string | null;
				}> | null;
			} | null;
		} | null;
	}>;
	'dailymotion.getVideoSubtitles': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		subtitles?: Array<{
			id?: string | null;
			language?: string | null;
			languageLabel?: string | null;
		}> | null;
	}>;
	'dailymotion.getVideoTranscript': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		hasTranscript?: boolean | null;
		lines?: Array<{
			index?: number | null;
			timecode?: string | null;
			startSeconds?: number | null;
			text?: string | null;
		}> | null;
	}>;
	'dailymotion.listCategoryVideos': SocialfetchResult<{
		categoryId?:
			| 'animals'
			| 'auto'
			| 'people'
			| 'fun'
			| 'creation'
			| 'school'
			| 'videogames'
			| 'kids'
			| 'lifestyle'
			| 'shortfilms'
			| 'music'
			| 'news'
			| 'sport'
			| 'tech'
			| 'travel'
			| 'tv'
			| 'webcam'
			| (string & {})
			| null;
		videos?: Array<Video2> | null;
		total?: number | null;
		page?: Page | null;
	}>;
	'dailymotion.listChannels': SocialfetchResult<{
		channels?: Array<Channel> | null;
	}>;
	'dailymotion.listCommentReplies': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		total?: number | null;
		replies?: Array<{
			id?: string | null;
			text?: string | null;
			createdAt?: string | null;
			kind?: 'top' | 'reply' | (string & {}) | null | null;
			depth?: number | null;
			replyCount?: number | null;
			likeCount?: number | null;
			parentId?: string | null;
			rootId?: string | null;
			replyToAuthor?: string | null;
			timestamps?: Array<{
				seconds?: number | null;
				display?: string | null;
			}> | null;
			author?: Author | null;
			labels?: Label | null;
		}> | null;
		page?: Page | null;
	}>;
	'dailymotion.listHashtagVideos': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		hashtag?: string | null;
		videos?: Array<Video2> | null;
		total?: number | null;
		page?: Page | null;
	}>;
	'dailymotion.listRelatedVideos': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		source?: 'site' | 'api' | (string & {}) | null;
		videos?: Array<Video> | null;
		total?: number | null;
		page?: Page | null;
	}>;
	'dailymotion.listUserFollowers': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		users?: Array<User> | null;
		total?: number | null;
		page?: Page | null;
	}>;
	'dailymotion.listUserFollowing': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		users?: Array<User> | null;
		total?: number | null;
		page?: Page | null;
	}>;
	'dailymotion.listUserPlaylists': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		playlists?: Array<Playlist> | null;
		total?: number | null;
		page?: Page | null;
	}>;
	'dailymotion.listUserVideos': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		videos?: Array<Video> | null;
		total?: number | null;
		page?: Page | null;
	}>;
	'dailymotion.listVideoComments': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		commentsDisabled?: boolean | null;
		total?: number | null;
		comments?: Array<{
			id?: string | null;
			text?: string | null;
			createdAt?: string | null;
			kind?: 'top' | 'reply' | (string & {}) | null | null;
			depth?: number | null;
			replyCount?: number | null;
			likeCount?: number | null;
			parentId?: string | null;
			rootId?: string | null;
			replyToAuthor?: string | null;
			timestamps?: Array<{
				seconds?: number | null;
				display?: string | null;
			}> | null;
			author?: Author | null;
			replies?: {
				total?: number | null;
				items?: Array<{
					id?: string | null;
					text?: string | null;
					createdAt?: string | null;
					kind?: 'top' | 'reply' | (string & {}) | null | null;
					depth?: number | null;
					replyCount?: number | null;
					likeCount?: number | null;
					parentId?: string | null;
					rootId?: string | null;
					replyToAuthor?: string | null;
					timestamps?: Array<{
						seconds?: number | null;
						display?: string | null;
					}> | null;
					author?: Author | null;
				}> | null;
			} | null;
			labels?: Label | null;
		}> | null;
		page?: Page | null;
	}>;
	'dailymotion.searchUsers': SocialfetchResult<{
		users?: Array<User> | null;
		total?: number | null;
		page?: Page | null;
	}>;
	'dailymotion.searchVideos': SocialfetchResult<{
		videos?: Array<Video> | null;
		total?: number | null;
		page?: Page | null;
	}>;
};
