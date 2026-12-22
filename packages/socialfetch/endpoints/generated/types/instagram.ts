// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type Audio = {
	id?: string | null;
	assetId?: string | null;
	title?: string | null;
	artist?: string | null;
	artistHandle?: string | null;
	durationMs?: number | null;
	isOriginal?: boolean | null;
	isExplicit?: boolean | null;
	reelCount?: number | null;
	isTrending?: boolean | null;
	coverUrl?: string | null;
	previewUrl?: string | null;
	spotifyUrl?: string | null;
	hasLyrics?: boolean | null;
};
export type Audio2 = {
	id?: string | null;
	title?: string | null;
	artist?: string | null;
	isOriginal?: boolean | null;
	artistHandle?: string | null;
};
export type Carousel = {
	id?: string | null;
	mediaType?: 'image' | 'video' | (string & {}) | null | null;
	imageUrl?: string | null;
	videoUrl?: string | null;
	durationSec?: number | null;
	dimensions?: {
		width?: number | null;
		height?: number | null;
	} | null;
	altText?: string | null;
};
export type Comment = {
	id?: string | null;
	text?: string | null;
	gifUrl?: string | null;
	imageUrl?: string | null;
	createdAt?: string | null;
	author?: Owner | null;
	likeCount?: number | null;
	replyCount?: number | null;
	isPinned?: boolean | null;
	isByOwner?: boolean | null;
	isLikedByOwner?: boolean | null;
	isEdited?: boolean | null;
	parentCommentId?: string | null;
	repliedToCommentId?: string | null;
	labels?: Label | null;
};
export type Hashtag = {
	id?: string | null;
	name?: string | null;
	mediaCount?: number | null;
	isTrending?: boolean | null;
	isRestricted?: boolean | null;
	url?: string | null;
};
export type Highlight = {
	id?: string | null;
	title?: string | null;
	coverUrl?: string | null;
	mediaCount?: number | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};
export type Label = {
	question?: boolean | null;
	complaint?: boolean | null;
	purchaseIntent?: boolean | null;
	sponsored?: boolean | null;
	sentiment?: 'positive' | 'neutral' | 'negative' | (string & {}) | null;
};
export type Location = {
	id?: string | null;
	name?: string | null;
	lat?: number | null;
	lng?: number | null;
};
export type Location2 = {
	id?: string | null;
	name?: string | null;
	lat?: number | null;
	lng?: number | null;
	category?: string | null;
	address?: string | null;
	city?: string | null;
	description?: string | null;
	imageUrl?: string | null;
	facebookPlacesId?: string | null;
	url?: string | null;
};
export type Media = {
	id?: string | null;
	shortcode?: string | null;
	url?: string | null;
	kind?: 'post' | 'reel' | 'story' | (string & {}) | null;
	mediaType?: 'image' | 'video' | 'carousel' | (string & {}) | null | null;
	caption?: string | null;
	altText?: string | null;
	createdAt?: string | null;
	owner?: Owner | null;
	metrics?: Metric | null;
	imageUrl?: string | null;
	thumbnailUrl?: string | null;
	videoUrl?: string | null;
	durationSec?: number | null;
	dimensions?: {
		width?: number | null;
		height?: number | null;
	} | null;
	carousel?: Array<Carousel> | null;
	audio?: Audio2 | null;
	coauthors?: Array<Owner> | null;
	taggedUsers?: Array<Owner> | null;
	location?: Location | null;
	isPaidPartnership?: boolean | null;
	sponsors?: Array<Owner> | null;
	commentsDisabled?: boolean | null;
	isCaptionEdited?: boolean | null;
	aiLabel?: string | null;
	isPinned?: boolean | null;
	story?: Story | null;
};
export type Media2 = {
	id?: string | null;
	shortcode?: string | null;
	url?: string | null;
	kind?: 'post' | 'reel' | 'story' | (string & {}) | null;
	mediaType?: 'image' | 'video' | 'carousel' | (string & {}) | null | null;
	caption?: string | null;
	altText?: string | null;
	createdAt?: string | null;
	owner?: Owner | null;
	metrics?: Metric | null;
	imageUrl?: string | null;
	thumbnailUrl?: string | null;
	videoUrl?: string | null;
	durationSec?: number | null;
	dimensions?: {
		width?: number | null;
		height?: number | null;
	} | null;
	carousel?: Array<Carousel> | null;
	audio?: Audio2 | null;
	coauthors?: Array<Owner> | null;
	taggedUsers?: Array<Owner> | null;
	location?: Location | null;
	isPaidPartnership?: boolean | null;
	sponsors?: Array<Owner> | null;
	commentsDisabled?: boolean | null;
	isCaptionEdited?: boolean | null;
	aiLabel?: string | null;
	isPinned?: boolean | null;
	story?: Story | null;
	labels?: Label | null;
};
export type Metric = {
	likeCount?: number | null;
	commentCount?: number | null;
	playCount?: number | null;
	shareCount?: number | null;
	repostCount?: number | null;
	saveCount?: number | null;
	likesHidden?: boolean | null;
};
export type Metric2 = {
	followers?: number | null;
	following?: number | null;
	posts?: number | null;
};
export type Owner = {
	id?: string | null;
	handle?: string | null;
	displayName?: string | null;
	avatarUrl?: string | null;
	verified?: boolean | null;
	privateAccount?: boolean | null;
};
export type Page = {
	kind?: 'cursor' | 'offset' | 'page' | (string & {}) | null;
	nextCursor?: string | null;
	hasMore?: boolean | null;
	start?: number | null;
	page?: number | null;
	count?: number | null;
	returnedCount?: number | null;
	total?: number | null;
	totalPages?: number | null;
};
export type Story = {
	expiresAt?: string | null;
	linkStickers?: Array<{
		url?: string | null;
		displayUrl?: string | null;
	}> | null;
	mentions?: Array<Owner> | null;
	sharedMedia?: {
		id?: string | null;
		shortcode?: string | null;
	} | null;
};
export type InstagramInputs = {
	'instagram.getAudio': {
		audioId: string | number;
	};
	'instagram.getHashtag': {
		hashtag: string;
	};
	'instagram.getHighlight': {
		highlightId: string | number;
	};
	'instagram.getLocation': {
		locationId: string | number;
	};
	'instagram.getMedia': {
		media: string;
		include?: Array<'files'> | string;
	};
	'instagram.getMediaTranscript': {
		media: string;
		allowLongTranscription?: boolean;
	};
	'instagram.getProfile': {
		profile: string;
		include?: Array<'recentMedia' | 'about'> | string;
	};
	'instagram.getProfileEngagement': {
		profile: string;
	};
	'instagram.getProfileHighlights': {
		profile: string;
	};
	'instagram.getProfileStories': {
		profile: string;
	};
	'instagram.getStory': {
		storyId: string | number;
	};
	'instagram.getTopic': {
		topic: string;
		cursor?: string;
	};
	'instagram.listAudioMedia': {
		audioId: string | number;
		cursor?: string;
		labels?: boolean;
	};
	'instagram.listCommentLikers': {
		media: string;
		commentId: string | number;
		cursor?: string;
	};
	'instagram.listCommentReplies': {
		media: string;
		commentId: string | number;
		cursor?: string;
		labels?: boolean;
	};
	'instagram.listHashtagMedia': {
		hashtag: string;
		tab?: 'top' | 'recent' | 'reels';
		cursor?: string;
		labels?: boolean;
	};
	'instagram.listLocationMedia': {
		locationId: string | number;
		tab?: 'top' | 'recent';
		cursor?: string;
		labels?: boolean;
	};
	'instagram.listMediaComments': {
		media: string;
		sort?: 'top' | 'newest';
		cursor?: string;
		labels?: boolean;
	};
	'instagram.listMediaLikers': {
		media: string;
	};
	'instagram.listProfileFollowers': {
		profile: string;
		cursor?: string;
	};
	'instagram.listProfileFollowing': {
		profile: string;
		cursor?: string;
	};
	'instagram.listProfileMedia': {
		profile: string;
		tab?: 'posts' | 'reels' | 'tagged' | 'reposts';
		cursor?: string;
		labels?: boolean;
	};
	'instagram.listSimilarProfiles': {
		profile: string;
	};
	'instagram.listTrendingReels': Record<string, never>;
	'instagram.searchAudio': {
		query: string;
	};
	'instagram.searchHashtags': {
		query: string;
	};
	'instagram.searchLocations': {
		query: string;
		lat?: number;
		lng?: number;
	};
	'instagram.searchProfileFollowers': {
		profile: string;
		query: string;
	};
	'instagram.searchProfileFollowing': {
		profile: string;
		query: string;
	};
	'instagram.searchProfiles': {
		query: string;
		cursor?: string;
		include?: Array<'metrics'> | string;
	};
	'instagram.searchReels': {
		query: string;
		cursor?: string;
		country?: string;
		labels?: boolean;
	};
};
export type InstagramOutputs = {
	'instagram.getAudio': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		audio?: Audio | null;
	}>;
	'instagram.getHashtag': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		hashtag?: Hashtag | null;
	}>;
	'instagram.getHighlight': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		highlight?: Highlight | null;
		media?: Array<Media> | null;
	}>;
	'instagram.getLocation': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		location?: Location2 | null;
	}>;
	'instagram.getMedia': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		media?: Media | null;
		files?: Array<{
			position?: number | null;
			url?: string | null;
			type?: 'image' | 'video' | (string & {}) | null;
			width?: number | null;
			height?: number | null;
			sizeBytes?: number | null;
			mimeType?: string | null;
			expiresAt?: string | null;
		}> | null;
	}>;
	'instagram.getMediaTranscript': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		transcript?: {
			language?: string | null;
			text?: string | null;
			segments?: Array<{
				start?: number | null;
				end?: number | null;
				text?: string | null;
			}> | null;
			durationSec?: number | null;
		} | null;
	}>;
	'instagram.getProfile': SocialfetchResult<{
		lookupStatus?: 'found' | 'private' | 'not_found' | (string & {}) | null;
		profile?: {
			id?: string | null;
			handle?: string | null;
			displayName?: string | null;
			avatarUrl?: string | null;
			verified?: boolean | null;
			privateAccount?: boolean | null;
			bio?: string | null;
			profileUrl?: string | null;
			avatarUrlHd?: string | null;
			externalUrl?: string | null;
			bioLinks?: Array<{
				title?: string | null;
				url?: string | null;
			}> | null;
			category?: string | null;
			accountType?:
				| 'personal'
				| 'business'
				| 'creator'
				| (string & {})
				| null
				| null;
			metrics?: Metric2 | null;
			hasHighlights?: boolean | null;
			hasActiveStory?: boolean | null;
			contact?: {
				email?: string | null;
				phone?: string | null;
				address?: {
					street?: string | null;
					city?: string | null;
					postalCode?: string | null;
					lat?: number | null;
					lng?: number | null;
				} | null;
			} | null;
		} | null;
		recentMedia?: Array<Media> | null;
		about?: {
			accountBasedIn?: string | null;
			joinedMonth?: string | null;
			formerUsernamesCount?: number | null;
		} | null;
	}>;
	'instagram.getProfileEngagement': SocialfetchResult<{
		lookupStatus?: 'found' | 'private' | 'not_found' | (string & {}) | null;
		profile?: Owner | null;
		audit?: {
			canCalculateEngagement?: boolean | null;
			metrics?: {
				followers?: number | null;
				averageEngagementRatePercent?: number | null;
				medianEngagementRatePercent?: number | null;
				averageLikesPerPost?: number | null;
				averageCommentsPerPost?: number | null;
				commentToLikeRatio?: number | null;
				engagementVolatilityPercent?: number | null;
				bestPostShortcode?: string | null;
				worstPostShortcode?: string | null;
				qualityLabel?:
					| 'excellent'
					| 'strong'
					| 'moderate'
					| 'low'
					| 'directional'
					| (string & {})
					| null
					| null;
				qualityLabelNote?: string | null;
			} | null;
			posts?: Array<{
				media?: Media | null;
				engagementRatePercent?: number | null;
				isOutlierHigh?: boolean | null;
				isOutlierLow?: boolean | null;
				skipReason?: string | null;
			}> | null;
			contentSegments?: Array<{
				mediaType?:
					| 'image'
					| 'video'
					| 'carousel'
					| (string & {})
					| null
					| null;
				postCount?: number | null;
				averageEngagementRatePercent?: number | null;
			}> | null;
			sampleCoverage?: {
				totalRecentPosts?: number | null;
				usablePosts?: number | null;
				skippedPosts?: number | null;
				skippedReasons?: {
					missingLikes?: number | null;
					missingComments?: number | null;
					missingBoth?: number | null;
					ownedByAnotherAccount?: number | null;
				} | null;
			} | null;
			formulaDescription?: string | null;
			dataFreshnessNote?: string | null;
			insight?: {
				headlineInsight?: string | null;
				engagementAssessment?: string | null;
				contentPatternObservations?: Array<string> | null;
				risksAndCaveats?: Array<string> | null;
				recommendedExperiments?: Array<string> | null;
				apiUseCaseTeaser?: string | null;
			} | null;
		} | null;
	}>;
	'instagram.getProfileHighlights': SocialfetchResult<{
		lookupStatus?: 'found' | 'private' | 'not_found' | (string & {}) | null;
		highlights?: Array<Highlight> | null;
		page?: Page | null;
	}>;
	'instagram.getProfileStories': SocialfetchResult<{
		lookupStatus?: 'found' | 'private' | 'not_found' | (string & {}) | null;
		media?: Array<Media> | null;
		page?: Page | null;
	}>;
	'instagram.getStory': SocialfetchResult<{
		lookupStatus?: 'found' | 'private' | 'not_found' | (string & {}) | null;
		media?: Media | null;
	}>;
	'instagram.getTopic': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		topic?: {
			title?: string | null;
			description?: string | null;
			sourceUrls?: Array<string> | null;
			mediaCount?: number | null;
			relatedTerms?: Array<string> | null;
		} | null;
		media?: Array<Media> | null;
		page?: Page | null;
	}>;
	'instagram.listAudioMedia': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		audio?: Audio | null;
		media?: Array<Media2> | null;
		page?: Page | null;
	}>;
	'instagram.listCommentLikers': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		accounts?: Array<Owner> | null;
		page?: Page | null;
	}>;
	'instagram.listCommentReplies': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		comments?: Array<Comment> | null;
		page?: Page | null;
	}>;
	'instagram.listHashtagMedia': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		media?: Array<Media2> | null;
		page?: Page | null;
	}>;
	'instagram.listLocationMedia': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		media?: Array<Media2> | null;
		page?: Page | null;
	}>;
	'instagram.listMediaComments': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		comments?: Array<Comment> | null;
		page?: Page | null;
	}>;
	'instagram.listMediaLikers': SocialfetchResult<{
		lookupStatus?: 'found' | 'private' | 'not_found' | (string & {}) | null;
		accounts?: Array<Owner> | null;
		page?: Page | null;
	}>;
	'instagram.listProfileFollowers': SocialfetchResult<{
		lookupStatus?: 'found' | 'private' | 'not_found' | (string & {}) | null;
		accounts?: Array<Owner> | null;
		sampled?: boolean | null;
		page?: Page | null;
	}>;
	'instagram.listProfileFollowing': SocialfetchResult<{
		lookupStatus?: 'found' | 'private' | 'not_found' | (string & {}) | null;
		accounts?: Array<Owner> | null;
		page?: Page | null;
	}>;
	'instagram.listProfileMedia': SocialfetchResult<{
		lookupStatus?: 'found' | 'private' | 'not_found' | (string & {}) | null;
		media?: Array<Media2> | null;
		page?: Page | null;
	}>;
	'instagram.listSimilarProfiles': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		accounts?: Array<Owner> | null;
		page?: Page | null;
	}>;
	'instagram.listTrendingReels': SocialfetchResult<{
		media?: Array<Media> | null;
	}>;
	'instagram.searchAudio': SocialfetchResult<{
		audio?: Array<Audio> | null;
	}>;
	'instagram.searchHashtags': SocialfetchResult<{
		hashtags?: Array<Hashtag> | null;
	}>;
	'instagram.searchLocations': SocialfetchResult<{
		locations?: Array<Location2> | null;
	}>;
	'instagram.searchProfileFollowers': SocialfetchResult<{
		lookupStatus?: 'found' | 'private' | 'not_found' | (string & {}) | null;
		accounts?: Array<Owner> | null;
		sampled?: boolean | null;
		page?: Page | null;
	}>;
	'instagram.searchProfileFollowing': SocialfetchResult<{
		lookupStatus?: 'found' | 'private' | 'not_found' | (string & {}) | null;
		accounts?: Array<Owner> | null;
		page?: Page | null;
	}>;
	'instagram.searchProfiles': SocialfetchResult<{
		accounts?: Array<{
			id?: string | null;
			handle?: string | null;
			displayName?: string | null;
			avatarUrl?: string | null;
			verified?: boolean | null;
			privateAccount?: boolean | null;
			metrics?: Metric2 | null;
		}> | null;
		page?: Page | null;
	}>;
	'instagram.searchReels': SocialfetchResult<{
		media?: Array<{
			id?: string | null;
			shortcode?: string | null;
			url?: string | null;
			kind?: 'post' | 'reel' | 'story' | (string & {}) | null;
			mediaType?: 'image' | 'video' | 'carousel' | (string & {}) | null | null;
			caption?: string | null;
			altText?: string | null;
			createdAt?: string | null;
			owner?: Owner | null;
			metrics?: Metric | null;
			imageUrl?: string | null;
			thumbnailUrl?: string | null;
			videoUrl?: string | null;
			durationSec?: number | null;
			dimensions?: {
				width?: number | null;
				height?: number | null;
			} | null;
			carousel?: Array<Carousel> | null;
			audio?: Audio2 | null;
			coauthors?: Array<Owner> | null;
			taggedUsers?: Array<Owner> | null;
			location?: Location | null;
			isPaidPartnership?: boolean | null;
			sponsors?: Array<Owner> | null;
			commentsDisabled?: boolean | null;
			isCaptionEdited?: boolean | null;
			aiLabel?: string | null;
			isPinned?: boolean | null;
			story?: Story | null;
			creatorCountry?: string | null;
			labels?: Label | null;
		}> | null;
		page?: Page | null;
	}>;
};
