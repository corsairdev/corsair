// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type AllTime = {
	userId?: number | null;
	username?: string | null;
	quantity?: number | null;
};
export type Category = {
	id?: number | null;
	name?: string | null;
	slug?: string | null;
	group?: Group | null;
	tags?: Array<string> | null;
	description?: string | null;
	isMature?: boolean | null;
	viewers?: number | null;
	bannerUrl?: string | null;
	followers?: number | null;
};
export type Channel = {
	id?: number | null;
	slug?: string | null;
	username?: string | null;
	avatarUrl?: string | null;
	isVerified?: boolean | null;
	isLive?: boolean | null;
	followers?: number | null;
};
export type Channel2 = {
	id?: number | null;
	slug?: string | null;
	isVerified?: boolean | null;
};
export type ChannelEmote = {
	id?: number | null;
	name?: string | null;
	subscribersOnly?: boolean | null;
	imageUrl?: string | null;
};
export type Chatter = {
	username?: string | null;
	slug?: string | null;
	avatarUrl?: string | null;
};
export type Clip = {
	id?: string | null;
	livestreamId?: number | null;
	title?: string | null;
	playbackUrl?: string | null;
	thumbnailUrl?: string | null;
	durationSeconds?: number | null;
	views?: number | null;
	likes?: number | null;
	createdAt?: string | null;
	startedAt?: string | null;
	isMature?: boolean | null;
	category?: Category | null;
	creator?: {
		id?: number | null;
		username?: string | null;
		slug?: string | null;
		avatarUrl?: string | null;
	} | null;
	channel?: Channel | null;
	videoOffsetSeconds?: number | null;
	videoId?: string | null;
};
export type Event = {
	id?: string | null;
	slug?: string | null;
	title?: string | null;
	description?: string | null;
	phase?: string | null;
	assets?: {
		banner?: string | null;
		promoBanner?: string | null;
		promoPoster?: string | null;
		thumbnail?: string | null;
		background?: string | null;
	} | null;
	category?: {
		id?: number | null;
		name?: string | null;
		slug?: string | null;
		bannerUrl?: string | null;
		imageUrl?: string | null;
	} | null;
	defaultLanguage?: string | null;
	languages?: Array<string> | null;
	dropCampaignIds?: Array<string> | null;
	startsAt?: string | null;
	endsAt?: string | null;
	livestreamCount?: number | null;
	totalParticipants?: number | null;
	viewCount?: number | null;
	organiser?: {
		role?: string | null;
		channel?: Channel2 | null;
		user?: User | null;
	} | null;
};
export type Group = {
	id?: number | null;
	name?: string | null;
	slug?: string | null;
	icon?: string | null;
};
export type Page = {
	hasMore?: boolean | null;
	nextCursor?: string | null;
	page?: number | null;
	lastPage?: number | null;
};
export type Social = {
	twitter?: string | null;
	instagram?: string | null;
	youtube?: string | null;
	discord?: string | null;
	tiktok?: string | null;
	facebook?: string | null;
	club?: string | null;
};
export type Stream = {
	id?: string | null;
	title?: string | null;
	viewers?: number | null;
	showsViewerCount?: boolean | null;
	thumbnailUrl?: string | null;
	startedAt?: string | null;
	channel?: Channel | null;
	category?: Category | null;
	languageCode?: string | null;
	isMature?: boolean | null;
	tags?: Array<string> | null;
	url?: string | null;
};
export type User = {
	id?: number | null;
	username?: string | null;
	avatarUrl?: string | null;
};
export type Video = {
	id?: string | null;
	livestreamId?: number | null;
	channelId?: number | null;
	url?: string | null;
	title?: string | null;
	language?: string | null;
	isLive?: boolean | null;
	isMature?: boolean | null;
	startedAt?: string | null;
	durationSeconds?: number | null;
	viewers?: number | null;
	views?: number | null;
	isPrivate?: boolean | null;
	isPruned?: boolean | null;
	status?: string | null;
	isSubscriberOnly?: boolean | null;
	playbackUrl?: string | null;
	thumbnailUrl?: string | null;
	categories?: Array<Category> | null;
	channel?: Channel | null;
};
export type KickInputs = {
	'kick.getCategory': {
		slug: string;
	};
	'kick.getChannel': {
		slug: string;
	};
	'kick.getChannelLeaderboard': {
		slug: string;
	};
	'kick.getChannelLivestream': {
		slug: string;
	};
	'kick.getClip': {
		clipId: string | number;
	};
	'kick.getClipTranscript': {
		clipId: string | number;
		allowLongTranscription?: boolean;
	};
	'kick.getUser': {
		username: string;
	};
	'kick.getVideo': {
		videoId: string | number;
	};
	'kick.listCategories': {
		page?: number;
		cursor?: string;
	};
	'kick.listCategoryGroups': Record<string, never>;
	'kick.listChannelChatters': {
		slug: string;
	};
	'kick.listChannelClips': {
		slug: string;
		sort?: 'view' | 'date';
		time?: 'all' | 'month' | 'week' | 'day';
		cursor?: string;
	};
	'kick.listChannelEmotes': {
		slug: string;
	};
	'kick.listChannelGoals': {
		slug: string;
	};
	'kick.listChannelRewards': {
		slug: string;
	};
	'kick.listChannelVideos': {
		slug: string;
	};
	'kick.listClips': {
		category?: string;
		sort?: 'view' | 'date';
		time?: 'all' | 'month' | 'week' | 'day';
		cursor?: string;
	};
	'kick.listDrops': Record<string, never>;
	'kick.listEvents': {
		event?: string;
		include?: Array<'streams' | 'clips'> | string;
		featured?: boolean;
	};
	'kick.listLanguageCodes': Record<string, never>;
	'kick.listLivestreams': {
		sort?: 'viewers' | 'featured';
		language?: string;
		categoryId?: number | string;
		groupId?: number | string;
		limit?: number;
		cursor?: string;
	};
	'kick.listTopCategories': {
		limit?: number;
	};
	'kick.listTopChannels': {
		limit?: number;
	};
	'kick.listTopGiftedLivestreams': Record<string, never>;
	'kick.search': {
		query: string;
	};
};
export type KickOutputs = {
	'kick.getCategory': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		category?: Category | null;
	}>;
	'kick.getChannel': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		channel?: {
			id?: number | null;
			userId?: number | null;
			slug?: string | null;
			url?: string | null;
			username?: string | null;
			bio?: string | null;
			avatarUrl?: string | null;
			club?: string | null;
			socials?: Social | null;
			followers?: number | null;
			isVerified?: boolean | null;
			isAffiliate?: boolean | null;
			isBanned?: boolean | null;
			vodEnabled?: boolean | null;
			subscriptionEnabled?: boolean | null;
			subscription?: {
				priceUsd?: number | null;
			} | null;
			canHost?: boolean | null;
			bannerUrl?: string | null;
			offlineBannerUrl?: string | null;
			subscriberBadges?: Array<{
				months?: number | null;
				imageUrl?: string | null;
			}> | null;
			chat?: {
				id?: number | null;
				mode?: string | null;
				slowMode?: {
					enabled?: boolean | null;
					intervalSeconds?: number | null;
				} | null;
				followersOnly?: {
					enabled?: boolean | null;
					minMinutes?: number | null;
				} | null;
				subscribersOnly?: boolean | null;
				emotesOnly?: boolean | null;
			} | null;
			recentCategories?: Array<Category> | null;
			links?: Array<{
				id?: number | null;
				title?: string | null;
				description?: string | null;
				url?: string | null;
				imageUrl?: string | null;
				position?: number | null;
			}> | null;
			livestream?: {
				id?: number | null;
				slug?: string | null;
				title?: string | null;
				language?: string | null;
				languageCode?: string | null;
				isMature?: boolean | null;
				startedAt?: string | null;
				viewers?: number | null;
				category?: Category | null;
				tags?: Array<string> | null;
				thumbnailUrl?: string | null;
				videoId?: string | null;
			} | null;
		} | null;
	}>;
	'kick.getChannelLeaderboard': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		leaderboard?: {
			enabled?: {
				allTime?: boolean | null;
				week?: boolean | null;
				month?: boolean | null;
			} | null;
			allTime?: Array<AllTime> | null;
			week?: Array<AllTime> | null;
			month?: Array<AllTime> | null;
		} | null;
	}>;
	'kick.getChannelLivestream': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		livestream?: {
			id?: number | null;
			slug?: string | null;
			title?: string | null;
			language?: string | null;
			languageCode?: string | null;
			isMature?: boolean | null;
			startedAt?: string | null;
			viewers?: number | null;
			category?: Category | null;
			tags?: Array<string> | null;
			thumbnailUrl?: string | null;
			videoId?: string | null;
		} | null;
	}>;
	'kick.getClip': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		clip?: Clip | null;
	}>;
	'kick.getClipTranscript': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		clip?: {
			id?: string | null;
			url?: string | null;
		} | null;
		transcript?: string | null;
		transcriptSource?: 'captions' | 'ai' | (string & {}) | null | null;
	}>;
	'kick.getUser': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		user?: {
			id?: number | null;
			username?: string | null;
			slug?: string | null;
			bio?: string | null;
			avatarUrl?: string | null;
			club?: string | null;
			socials?: Social | null;
			createdAt?: string | null;
			isStaff?: boolean | null;
			level?: number | null;
			badges?: Array<{
				name?: string | null;
				type?: string | null;
				imageUrl?: string | null;
				level?: number | null;
				selected?: boolean | null;
				sortOrder?: number | null;
			}> | null;
		} | null;
		degraded?: boolean | null;
	}>;
	'kick.getVideo': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		video?: Video | null;
	}>;
	'kick.listCategories': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		categories?: Array<Category> | null;
		page?: Page | null;
	}>;
	'kick.listCategoryGroups': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		groups?: Array<Group> | null;
	}>;
	'kick.listChannelChatters': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		channel?: {
			id?: number | null;
			slug?: string | null;
		} | null;
		chatters?: Array<Chatter> | null;
		moderators?: Array<Chatter> | null;
		vips?: Array<Chatter> | null;
		ogs?: Array<Chatter> | null;
		bots?: Array<Chatter> | null;
		totalCount?: number | null;
	}>;
	'kick.listChannelClips': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		clips?: Array<Clip> | null;
		page?: Page | null;
	}>;
	'kick.listChannelEmotes': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		channelEmotes?: Array<ChannelEmote> | null;
		globalEmotes?: Array<ChannelEmote> | null;
		emoji?: Array<ChannelEmote> | null;
	}>;
	'kick.listChannelGoals': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		goals?: Array<{
			id?: string | null;
			type?: string | null;
			status?: string | null;
			currentValue?: number | null;
			targetValue?: number | null;
			countsFromCreation?: boolean | null;
			createdAt?: string | null;
			endsAt?: string | null;
			achievedAt?: string | null;
		}> | null;
	}>;
	'kick.listChannelRewards': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		rewards?: Array<{
			id?: string | null;
			title?: string | null;
			cost?: number | null;
			description?: string | null;
			isEnabled?: boolean | null;
			isPaused?: boolean | null;
			requiresInput?: boolean | null;
			color?: string | null;
			skipsQueue?: boolean | null;
		}> | null;
	}>;
	'kick.listChannelVideos': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		videos?: Array<Video> | null;
		page?: Page | null;
	}>;
	'kick.listClips': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		mode?: 'global' | 'category' | 'latest' | (string & {}) | null;
		clips?: Array<Clip> | null;
		page?: Page | null;
	}>;
	'kick.listDrops': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		campaigns?: Array<{
			id?: string | null;
			name?: string | null;
			status?: string | null;
			category?: {
				id?: number | null;
				name?: string | null;
				slug?: string | null;
				imageUrl?: string | null;
				bannerImageUrl?: string | null;
			} | null;
			channels?: Array<{
				id?: number | null;
				slug?: string | null;
				bannerUrl?: string | null;
				description?: string | null;
				user?: User | null;
			}> | null;
			connectUrl?: string | null;
			url?: string | null;
			organization?: {
				id?: string | null;
				name?: string | null;
				logoUrl?: string | null;
				restricted?: boolean | null;
				url?: string | null;
			} | null;
			rewards?: Array<{
				id?: string | null;
				name?: string | null;
				imageUrl?: string | null;
				requiredUnits?: number | null;
			}> | null;
			rule?: {
				id?: number | null;
				name?: string | null;
			} | null;
			startsAt?: string | null;
			endsAt?: string | null;
		}> | null;
	}>;
	'kick.listEvents': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		featured?: boolean | null;
		events?: Array<Event> | null;
		event?: Event | null;
		streams?: Array<{
			channel?: Channel2 | null;
			livestream?: {
				id?: string | null;
				title?: string | null;
				language?: string | null;
				isMature?: boolean | null;
				showsViewerCount?: boolean | null;
				thumbnailUrl?: string | null;
				viewers?: number | null;
			} | null;
			user?: User | null;
		}> | null;
		clips?: Array<Clip> | null;
	}>;
	'kick.listLanguageCodes': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		languages?: Array<string> | null;
	}>;
	'kick.listLivestreams': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		streams?: Array<Stream> | null;
		page?: Page | null;
	}>;
	'kick.listTopCategories': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		categories?: Array<Category> | null;
	}>;
	'kick.listTopChannels': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		channels?: Array<{
			id?: number | null;
			slug?: string | null;
			username?: string | null;
			avatarUrl?: string | null;
			followers?: number | null;
			isLive?: boolean | null;
			isVerified?: boolean | null;
			url?: string | null;
		}> | null;
	}>;
	'kick.listTopGiftedLivestreams': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		streams?: Array<Stream> | null;
	}>;
	'kick.search': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		channels?: Array<{
			id?: number | null;
			userId?: number | null;
			slug?: string | null;
			username?: string | null;
			bio?: string | null;
			club?: string | null;
			avatarUrl?: string | null;
			followers?: number | null;
			isAffiliate?: boolean | null;
			isBanned?: boolean | null;
			isLive?: boolean | null;
			isVerified?: boolean | null;
			subscriptionEnabled?: boolean | null;
			vodEnabled?: boolean | null;
			canHost?: boolean | null;
			url?: string | null;
		}> | null;
		categories?: Array<Category> | null;
		tags?: Array<string> | null;
	}>;
};
