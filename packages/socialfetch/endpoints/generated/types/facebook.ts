// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
// `unknown`: Social Fetch's spec leaves these values open, such as scraped page data or the
// parameters of whichever endpoint a job or monitor runs.
export type Ad = {
	id?: string | null;
	adId?: string | null;
	url?: string | null;
	page?: Page | null;
	campaign?: {
		collationId?: string | null;
		collationCount?: number | null;
	} | null;
	isActive?: boolean | null;
	publisherPlatforms?: Array<string> | null;
	startedAt?: string | null;
	endedAt?: string | null;
	categories?: Array<string> | null;
	countries?: Array<string> | null;
	impressions?: {
		text?: string | null;
		index?: number | null;
	} | null;
	spend?: {
		amount?: string | null;
		currency?: string | null;
	} | null;
	creative?: {
		bodyText?: string | null;
		title?: string | null;
		caption?: string | null;
		linkUrl?: string | null;
		linkDescription?: string | null;
		callToAction?: string | null;
		callToActionType?: string | null;
		displayFormat?: string | null;
		images?: Array<{
			url?: string | null;
			resizedUrl?: string | null;
			watermarkedResizedUrl?: string | null;
		}> | null;
		videos?: Array<{
			hdUrl?: string | null;
			sdUrl?: string | null;
			previewImageUrl?: string | null;
		}> | null;
		cards?: Array<{
			title?: string | null;
			body?: string | null;
			caption?: string | null;
			linkUrl?: string | null;
			imageUrl?: string | null;
			videoUrl?: string | null;
		}> | null;
	} | null;
	brandedContent?: BrandedContent | null;
	euTransparency?: {
		totalReach?: number | null;
		ageRange?: {
			min?: number | null;
			max?: number | null;
		} | null;
		gender?: string | null;
		locations?: Array<{
			name?: string | null;
			type?: string | null;
			isExcluded?: boolean | null;
		}> | null;
		payers?: Array<{
			payer?: string | null;
			beneficiary?: string | null;
		}> | null;
	} | null;
};
export type Administrator = {
	id?: string | null;
	name?: string | null;
	url?: string | null;
	profilePictureUrl?: string | null;
};
export type Attachment = {
	type?:
		| 'image'
		| 'sticker'
		| 'gif'
		| 'video'
		| 'link'
		| 'other'
		| (string & {})
		| null;
	id?: string | null;
	url?: string | null;
	previewUrl?: string | null;
	width?: number | null;
	height?: number | null;
};
export type Author = {
	name?: string | null;
	platformUserId?: string | null;
	shortName?: string | null;
	avatarUrl?: string | null;
};
export type BrandedContent = {
	pageId?: string | null;
	pageName?: string | null;
	pageUrl?: string | null;
};
export type Education = {
	school?: string | null;
	type?: 'college' | 'high_school' | (string & {}) | null | null;
	degree?: string | null;
	concentration?: string | null;
	period?: string | null;
	current?: boolean | null;
	url?: string | null;
};
export type Host = {
	id?: string | null;
	name?: string | null;
	type?: string | null;
	url?: string | null;
	isVerified?: boolean | null;
	profilePictureUrl?: string | null;
};
export type HostedMedia = {
	status?: 'stored' | 'failed' | (string & {}) | null;
	type?: 'image' | 'video' | (string & {}) | null;
	role?: 'display' | 'thumbnail' | 'video' | (string & {}) | null;
	originalUrl?: string | null;
	url?: string | null;
	expiresAt?: string | null;
	retainedUntil?: string | null;
	mime?: string | null;
	bytes?: number | null;
	width?: number | null;
	height?: number | null;
	entityId?: string | null;
	postId?: string | null;
	errorCode?: string | null;
	errorMessage?: string | null;
};
export type Label = {
	question?: boolean | null;
	complaint?: boolean | null;
	purchaseIntent?: boolean | null;
	sponsored?: boolean | null;
	sentiment?: 'positive' | 'neutral' | 'negative' | (string & {}) | null;
};
export type LinkAttachment = {
	url?: string | null;
	title?: string | null;
	imageUrl?: string | null;
	description?: string | null;
	source?: string | null;
};
export type Monday = {
	open?: string | null;
	close?: string | null;
	intervals?: Array<{
		open?: string | null;
		close?: string | null;
	}> | null;
	text?: string | null;
};
export type Page = {
	id?: string | null;
	name?: string | null;
	url?: string | null;
	isDeleted?: boolean | null;
	profilePictureUrl?: string | null;
	likeCount?: number | null;
	categories?: Array<string> | null;
};
export type Page2 = {
	hasMore?: boolean | null;
	nextCursor?: string | null;
};
export type Page3 = {
	nextCursor?: string | null;
	hasMore?: boolean | null;
};
export type Price = {
	formattedAmount?: string | null;
	amount?: number | null;
	amountWithOffsetInCurrency?: number | null;
};
export type Work = {
	employer?: string | null;
	title?: string | null;
	location?: string | null;
	period?: string | null;
	current?: boolean | null;
	url?: string | null;
};
export type FacebookInputs = {
	'facebook.getAdLibraryAd': {
		adId?: string | number;
		url?: string;
		includeTranscript?: boolean;
		trim?: boolean;
	};
	'facebook.getAlbumPhotos': {
		url: string;
		cursor?: string;
	};
	'facebook.getEvent': {
		eventId?: string | number;
		url?: string;
	};
	'facebook.getGroup': {
		url?: string;
		groupId?: string | number;
	};
	'facebook.getMarketplaceItem': {
		itemId?: string | number;
		url?: string;
	};
	'facebook.getPageReviews': {
		url: string;
		cursor?: string;
	};
	'facebook.getPost': {
		url: string;
		includeComments?: boolean;
		includeTranscript?: boolean;
	};
	'facebook.getPostCommentReplies': {
		cursor: string;
		labels?: boolean;
	};
	'facebook.getPostComments': {
		url?: string;
		cursor?: string;
		feedbackId?: string | number;
		labels?: boolean;
	};
	'facebook.getPostTranscript': {
		url: string;
		allowLongTranscription?: boolean;
	};
	'facebook.getProfile': {
		url: string;
		includeBusinessHours?: boolean;
	};
	'facebook.getProfileAlbums': {
		url: string;
		cursor?: string;
		includeLatestPhotoAt?: boolean;
	};
	'facebook.getProfileEvents': {
		url: string;
		cursor?: string;
	};
	'facebook.getProfilePhotos': {
		url: string;
		cursor?: string;
		hostMedia?: boolean;
		includeDates?: boolean;
	};
	'facebook.getProfilePosts': {
		url?: string;
		pageId?: string | number;
		cursor?: string;
		hostMedia?: boolean;
		labels?: boolean;
	};
	'facebook.getProfileReels': {
		url: string;
		cursor?: string;
		hostMedia?: boolean;
	};
	'facebook.listCityEvents': {
		url: string;
		time?: 'today' | 'thisWeek' | 'nextWeek';
		cursor?: string;
	};
	'facebook.listCompanyAds': {
		pageId?: string | number;
		companyName?: string;
		country?: string;
		status?: 'all' | 'active' | 'inactive';
		mediaType?: 'all' | 'image' | 'video' | 'meme' | 'image-and-meme' | 'none';
		language?: string;
		sortBy?: 'impressions' | 'most-recent';
		startDate?: string;
		endDate?: string;
		cursor?: string;
	};
	'facebook.listGroupPosts': {
		url: string;
		sortBy?:
			| 'top'
			| 'recentActivity'
			| 'chronological'
			| 'chronologicalListings';
		cursor?: string;
		labels?: boolean;
	};
	'facebook.searchAdLibraryAds': {
		query: string;
		sortBy?: 'impressions' | 'most-recent';
		searchType?: 'keyword-unordered' | 'exact-phrase';
		adType?: 'all' | 'political-and-issue';
		country?: string;
		language?: string;
		status?: 'all' | 'active' | 'inactive';
		mediaType?: 'all' | 'image' | 'video' | 'meme' | 'image-and-meme' | 'none';
		startDate?: string;
		endDate?: string;
		cursor?: string;
		trim?: boolean;
	};
	'facebook.searchAdLibraryCompanies': {
		query: string;
	};
	'facebook.searchEvents': {
		query: string;
		cursor?: string;
	};
	'facebook.searchMarketplace': {
		query: string;
		categoryId?: string | number;
		lat: number;
		lng: number;
		radiusKm?: number;
		minPrice?: number;
		maxPrice?: number;
		limit?: number;
		sortBy?:
			| 'suggested'
			| 'distanceAscend'
			| 'creationTimeDescend'
			| 'priceAscend'
			| 'priceDescend';
		deliveryMethod?: 'all' | 'localPickup' | 'shipping';
		condition?: 'new' | 'usedLikeNew' | 'usedGood' | 'usedFair';
		dateListed?:
			| '1'
			| '7'
			| '30'
			| 'all'
			| 'last24Hours'
			| 'last7Days'
			| 'last30Days';
		availability?: 'available' | 'sold' | 'all';
		cursor?: string;
	};
	'facebook.searchMarketplaceLocations': {
		query: string;
	};
	'facebook.searchPeople': {
		query: string;
		cursor?: string;
		location?: string;
		cityId?: string | number;
		employerId?: string | number;
		schoolId?: string | number;
		strictName?: boolean;
		enrich?: boolean;
		hostMedia?: boolean;
	};
	'facebook.searchVideos': {
		query: string;
		cursor?: string;
	};
};
export type FacebookOutputs = {
	'facebook.getAdLibraryAd': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		ad?: Ad | null;
		transcript?: string | null;
	}>;
	'facebook.getAlbumPhotos': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		albumId?: string | null;
		photos?: Array<{
			id?: string | null;
			url?: string | null;
			imageUrl?: string | null;
			width?: number | null;
			height?: number | null;
			accessibilityCaption?: string | null;
		}> | null;
		page?: Page2 | null;
	}>;
	'facebook.getEvent': SocialfetchResult<{
		lookupStatus?: 'found' | 'unavailable' | 'not_found' | (string & {}) | null;
		event?: {
			platform?: 'facebook' | (string & {}) | null;
			eventId?: string | null;
			url?: string | null;
			name?: string | null;
			coverPhotoUrl?: string | null;
			isOnline?: boolean | null;
			isPast?: boolean | null;
			kind?: string | null;
			dayTimeSentence?: string | null;
			startAt?: string | null;
			description?: string | null;
			category?: string | null;
			categories?: Array<string> | null;
			privacy?: string | null;
			isCanceled?: boolean | null;
			hostContextText?: string | null;
			rsvpStyle?: string | null;
		} | null;
		schedule?: {
			startAt?: string | null;
			endAt?: string | null;
			timeText?: string | null;
			duration?: string | null;
			dayTimeSentence?: string | null;
			startTimeFormatted?: string | null;
		} | null;
		location?: {
			name?: string | null;
			address?: string | null;
			city?: string | null;
			cityId?: string | null;
			latitude?: number | null;
			longitude?: number | null;
			place?: {
				id?: string | null;
				name?: string | null;
			} | null;
		} | null;
		attendance?: {
			interestedCount?: number | null;
			goingCount?: number | null;
			attendanceCount?: number | null;
			canViewMembers?: boolean | null;
		} | null;
		tickets?: {
			price?: string | null;
			url?: string | null;
			source?: string | null;
			provider?: string | null;
		} | null;
		hosts?: Array<Host> | null;
		creator?: Host | null;
	}>;
	'facebook.getGroup': SocialfetchResult<{
		lookupStatus?: 'found' | 'private' | 'not_found' | (string & {}) | null;
		group?: {
			platform?: 'facebook' | (string & {}) | null;
			id?: string | null;
			url?: string | null;
			name?: string | null;
			description?: string | null;
			createdAt?: string | null;
			historySummary?: string | null;
			privacy?: {
				label?: string | null;
				description?: string | null;
			} | null;
			visibility?: {
				label?: string | null;
				description?: string | null;
			} | null;
			categories?: Array<{
				id?: string | null;
				name?: string | null;
			}> | null;
			memberCount?: number | null;
			administratorCount?: number | null;
			moderatorCount?: number | null;
			administrators?: Array<Administrator> | null;
			moderators?: Array<Administrator> | null;
			activity?: {
				postsLastDay?: number | null;
				postsLastMonth?: number | null;
				newMembersText?: string | null;
			} | null;
			rules?: Array<{
				id?: string | null;
				title?: string | null;
				description?: string | null;
			}> | null;
		} | null;
	}>;
	'facebook.getMarketplaceItem': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		item?: {
			platform?: 'facebook' | (string & {}) | null;
			itemId?: string | null;
			url?: string | null;
			title?: string | null;
			description?: string | null;
			createdAt?: string | null;
			categoryId?: string | null;
			shareUrl?: string | null;
		} | null;
		price?: {
			formatted?: string | null;
			amount?: number | null;
			amountMinor?: number | null;
			currency?: string | null;
			strikethroughFormatted?: string | null;
			strikethroughAmount?: number | null;
			strikethroughAmountMinor?: number | null;
			strikethroughCurrency?: string | null;
		} | null;
		location?: {
			text?: string | null;
			latitude?: number | null;
			longitude?: number | null;
		} | null;
		attributes?: Array<{
			name?: string | null;
			value?: string | null;
			label?: string | null;
		}> | null;
		photos?: Array<{
			photoId?: string | null;
			url?: string | null;
			width?: number | null;
			height?: number | null;
			accessibilityCaption?: string | null;
		}> | null;
		seller?: {
			sellerId?: string | null;
			name?: string | null;
			profileUrl?: string | null;
			avatarUrl?: string | null;
			rating?: number | null;
			ratingCount?: number | null;
			joinedAt?: string | null;
		} | null;
		availability?: {
			hidden?: boolean | null;
			live?: boolean | null;
			pending?: boolean | null;
			sold?: boolean | null;
			viewerSeller?: boolean | null;
			shippingOffered?: boolean | null;
			buyNowEnabled?: boolean | null;
			messagingEnabled?: boolean | null;
		} | null;
		deliveryTypes?: Array<string> | null;
	}>;
	'facebook.getPageReviews': SocialfetchResult<{
		lookupStatus?: 'found' | 'restricted' | 'not_found' | (string & {}) | null;
		pageId?: string | null;
		pageName?: string | null;
		reviewsEnabled?: boolean | null;
		summary?: {
			text?: string | null;
			recommendPercent?: number | null;
			reviewCount?: number | null;
		} | null;
		reviews?: Array<{
			id?: string | null;
			url?: string | null;
			author?: {
				id?: string | null;
				name?: string | null;
				url?: string | null;
			} | null;
			recommends?: boolean | null;
			text?: string | null;
			tags?: Array<string> | null;
			createdAt?: string | null;
			reactionCount?: number | null;
			commentCount?: number | null;
			shareCount?: number | null;
			photos?: Array<{
				id?: string | null;
				url?: string | null;
				imageUrl?: string | null;
				width?: number | null;
				height?: number | null;
				description?: string | null;
			}> | null;
		}> | null;
		page?: Page2 | null;
	}>;
	'facebook.getPost': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		post?: {
			platform?: 'facebook' | (string & {}) | null;
			postId?: string | null;
			url?: string | null;
			description?: string | null;
			publishedAt?: string | null;
			isPaidPartnership?: boolean | null;
			sharedPostId?: string | null;
			sharedPostUrl?: string | null;
			feedbackId?: string | null;
			linkAttachment?: LinkAttachment | null;
		} | null;
		author?: {
			name?: string | null;
			profileUrl?: string | null;
			avatarUrl?: string | null;
			platformUserId?: string | null;
			verified?: boolean | null;
		} | null;
		metrics?: {
			likes?: number | null;
			comments?: number | null;
			shares?: number | null;
			views?: number | null;
			reactions?: Record<string, number> | null;
		} | null;
		media?: {
			thumbnailUrl?: string | null;
			imageUrl?: string | null;
			imageUrls?: Array<string> | null;
			videoUrl?: string | null;
			videoHdUrl?: string | null;
			durationSec?: number | null;
			width?: number | null;
			height?: number | null;
			captionsUrl?: string | null;
		} | null;
		music?: {
			trackTitle?: string | null;
			albumArtUrl?: string | null;
			musicId?: string | null;
			type?: string | null;
		} | null;
		comments?: Array<{
			commentId?: string | null;
			text?: string | null;
			createdAt?: string | null;
			replyCount?: number | null;
			reactionCount?: number | null;
			authorName?: string | null;
			authorPlatformUserId?: string | null;
			authorAvatarUrl?: string | null;
			reactions?: Record<string, number> | null;
		}> | null;
		transcript?: string | null;
	}>;
	'facebook.getPostCommentReplies': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		replies?: Array<{
			id?: string | null;
			text?: string | null;
			createdAt?: string | null;
			replyCount?: number | null;
			reactionCount?: number | null;
			reactions?: Record<string, number> | null;
			attachments?: Array<Attachment> | null;
			repliesCursor?: string | null;
			author?: Author | null;
			labels?: Label | null;
		}> | null;
		page?: {
			nextCursor?: string | null;
			hasMore?: boolean | null;
		} | null;
	}>;
	'facebook.getPostComments': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		comments?: Array<{
			id?: string | null;
			text?: string | null;
			createdAt?: string | null;
			replyCount?: number | null;
			reactionCount?: number | null;
			reactions?: Record<string, number> | null;
			attachments?: Array<Attachment> | null;
			repliesCursor?: string | null;
			author?: Author | null;
			labels?: Label | null;
		}> | null;
		page?: {
			nextCursor?: string | null;
			hasMore?: boolean | null;
		} | null;
	}>;
	'facebook.getPostTranscript': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'lookup_failed'
			| (string & {})
			| null;
		post?: {
			url?: string | null;
		} | null;
		transcript?: string | null;
	}>;
	'facebook.getProfile': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'private'
			| 'restricted'
			| 'not_found'
			| (string & {})
			| null;
		profile?: {
			platform?: 'facebook' | (string & {}) | null;
			profileType?: 'person' | 'business' | (string & {}) | null;
			displayName?: string | null;
			profileUrl?: string | null;
			avatarUrl?: string | null;
			coverImageUrl?: string | null;
			platformUserId?: string | null;
			gender?: 'female' | 'male' | 'unknown' | (string & {}) | null | null;
			isVerified?: boolean | null;
			currentCity?: string | null;
			hometown?: string | null;
			work?: Array<Work> | null;
			education?: Array<Education> | null;
		} | null;
		metrics?: {
			likes?: number | null;
			followers?: number | null;
			ratingCount?: number | null;
			talkingAboutCount?: number | null;
		} | null;
		contact?: {
			address?: string | null;
			email?: string | null;
			phone?: string | null;
			website?: string | null;
		} | null;
		business?: {
			intro?: string | null;
			category?: string | null;
			services?: string | null;
			priceRange?: string | null;
			ratingText?: string | null;
			isActive?: boolean | null;
			createdDateText?: string | null;
			adLibraryStatus?: string | null;
			adLibraryPageId?: string | null;
			hours?: {
				monday?: Monday | null;
				tuesday?: Monday | null;
				wednesday?: Monday | null;
				thursday?: Monday | null;
				friday?: Monday | null;
				saturday?: Monday | null;
				sunday?: Monday | null;
			} | null;
		} | null;
	}>;
	'facebook.getProfileAlbums': SocialfetchResult<{
		lookupStatus?: 'found' | 'restricted' | 'not_found' | (string & {}) | null;
		profileId?: string | null;
		albumCount?: number | null;
		albums?: Array<{
			id?: string | null;
			title?: string | null;
			url?: string | null;
			coverImageUrl?: string | null;
			itemCount?: number | null;
			latestPhotoAt?: string | null;
		}> | null;
		page?: Page2 | null;
	}>;
	'facebook.getProfileEvents': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'private'
			| 'restricted'
			| 'not_found'
			| (string & {})
			| null;
		events?: Array<{
			id?: string | null;
			url?: string | null;
			name?: string | null;
			startAt?: string | null;
			dayTimeSentence?: string | null;
			isCanceled?: boolean | null;
			isHappeningNow?: boolean | null;
			isOnline?: boolean | null;
			isPast?: boolean | null;
			eventKind?: string | null;
			creator?: {
				id?: string | null;
				name?: string | null;
				url?: string | null;
			} | null;
			place?: {
				id?: string | null;
				name?: string | null;
				city?: string | null;
			} | null;
			coverPhotoUrl?: string | null;
			coverVideoUrl?: string | null;
		}> | null;
		page?: Page2 | null;
	}>;
	'facebook.getProfilePhotos': SocialfetchResult<{
		lookupStatus?: 'found' | 'restricted' | 'not_found' | (string & {}) | null;
		photos?: Array<{
			id?: string | null;
			photoId?: string | null;
			url?: string | null;
			accessibilityCaption?: string | null;
			imageUrl?: string | null;
			thumbnailUrl?: string | null;
			dimensions?: {
				width?: number | null;
				height?: number | null;
			} | null;
			publishedAt?: string | null;
			hostedMedia?: Array<HostedMedia> | null;
		}> | null;
		page?: Page3 | null;
	}>;
	'facebook.getProfilePosts': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'private'
			| 'restricted'
			| 'not_found'
			| (string & {})
			| null;
		posts?: Array<{
			id?: string | null;
			text?: string | null;
			url?: string | null;
			isPaidPartnership?: boolean | null;
			createdAt?: string | null;
			authorDisplayName?: string | null;
			authorShortName?: string | null;
			authorId?: string | null;
			reactionCount?: number | null;
			commentCount?: number | null;
			shareCount?: number | null;
			reactions?: Record<string, number> | null;
			videoViewCount?: number | null;
			imageUrl?: string | null;
			imageUrls?: Array<string> | null;
			videoSdUrl?: string | null;
			videoHdUrl?: string | null;
			videoThumbnailUrl?: string | null;
			linkAttachment?: LinkAttachment | null;
			topComments?: Array<{
				id?: string | null;
				text?: string | null;
				createdAt?: string | null;
				authorDisplayName?: string | null;
				authorId?: string | null;
				authorUrl?: string | null;
			}> | null;
			hostedMedia?: Array<HostedMedia> | null;
			labels?: Label | null;
		}> | null;
		page?: {
			nextCursor?: string | null;
			hasMore?: boolean | null;
		} | null;
	}>;
	'facebook.getProfileReels': SocialfetchResult<{
		lookupStatus?: 'found' | 'restricted' | 'not_found' | (string & {}) | null;
		reels?: Array<{
			id?: string | null;
			postId?: string | null;
			videoId?: string | null;
			url?: string | null;
			isPaidPartnership?: boolean | null;
			description?: string | null;
			createdAt?: string | null;
			viewCount?: number | null;
			thumbnailUrl?: string | null;
			videoUrl?: string | null;
			durationMs?: number | null;
			music?: {
				title?: string | null;
			} | null;
			author?: {
				platformUserId?: string | null;
				name?: string | null;
				isVerified?: boolean | null;
				url?: string | null;
				imageUrl?: string | null;
			} | null;
			hostedMedia?: Array<HostedMedia> | null;
		}> | null;
		page?: Page3 | null;
	}>;
	'facebook.listCityEvents': SocialfetchResult<{
		url?: string | null;
		time?: 'today' | 'thisWeek' | 'nextWeek' | (string & {}) | null | null;
		events?: Array<{
			id?: string | null;
			url?: string | null;
			name?: string | null;
			cover?: {
				photoId?: string | null;
				imageUrl?: string | null;
				accessibilityCaption?: string | null;
			} | null;
			isOnline?: boolean | null;
			isPast?: boolean | null;
			isHappeningNow?: boolean | null;
			startsAt?: string | null;
			dayTimeLabel?: string | null;
			place?: {
				id?: string | null;
				name?: string | null;
			} | null;
			kind?: string | null;
			social?: {
				summary?: string | null;
				interestedCount?: number | null;
				goingCount?: number | null;
				wentCount?: number | null;
			} | null;
			ticketPriceLabel?: string | null;
		}> | null;
		totalEvents?: number | null;
		page?: Page2 | null;
	}>;
	'facebook.listCompanyAds': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		ads?: Array<{
			id?: string | null;
			adId?: string | null;
			url?: string | null;
			page?: Page | null;
			campaign?: {
				collationId?: string | null;
				collationCount?: number | null;
			} | null;
			isActive?: boolean | null;
			publisherPlatforms?: Array<string> | null;
			startedAt?: string | null;
			endedAt?: string | null;
			categories?: Array<string> | null;
			countries?: Array<string> | null;
			impressions?: {
				text?: string | null;
				index?: number | null;
			} | null;
			spend?: {
				amount?: string | null;
				currency?: string | null;
			} | null;
			creative?: {
				bodyText?: string | null;
				title?: string | null;
				caption?: string | null;
				linkUrl?: string | null;
				linkDescription?: string | null;
				callToAction?: string | null;
				callToActionType?: string | null;
				displayFormat?: string | null;
				images?: Array<{
					url?: string | null;
					width?: number | null;
					height?: number | null;
				}> | null;
				videos?: Array<{
					hdUrl?: string | null;
					sdUrl?: string | null;
					previewImageUrl?: string | null;
				}> | null;
				cards?: Array<{
					title?: string | null;
					body?: string | null;
					caption?: string | null;
					linkUrl?: string | null;
					imageUrl?: string | null;
					videoUrl?: string | null;
				}> | null;
			} | null;
			brandedContent?: BrandedContent | null;
		}> | null;
		page?: Page3 | null;
	}>;
	'facebook.listGroupPosts': SocialfetchResult<{
		lookupStatus?: 'found' | 'private' | 'not_found' | (string & {}) | null;
		posts?: Array<{
			id?: string | null;
			url?: string | null;
			text?: string | null;
			publishedAt?: string | null;
			reactionCount?: number | null;
			commentCount?: number | null;
			shareCount?: number | null;
			reactions?: Record<string, number> | null;
			imageUrl?: string | null;
			imageUrls?: Array<string> | null;
			isPaidPartnership?: boolean | null;
			sharedPostId?: string | null;
			sharedPostUrl?: string | null;
			author?: {
				id?: string | null;
				name?: string | null;
				url?: string | null;
			} | null;
			video?: {
				thumbnailUrl?: string | null;
				durationMs?: number | null;
				sdUrl?: string | null;
				hdUrl?: string | null;
			} | null;
			labels?: Label | null;
		}> | null;
		page?: Page3 | null;
	}>;
	'facebook.searchAdLibraryAds': SocialfetchResult<{
		query?: string | null;
		ads?: Array<Ad> | null;
		page?: {
			nextCursor?: string | null;
			hasMore?: boolean | null;
			totalResultsEstimate?: number | null;
		} | null;
	}>;
	'facebook.searchAdLibraryCompanies': SocialfetchResult<{
		query?: string | null;
		companies?: Array<{
			platform?: 'facebook' | (string & {}) | null;
			pageId?: string | null;
			name?: string | null;
			category?: string | null;
			imageUrl?: string | null;
			likes?: number | null;
			verification?: string | null;
			country?: string | null;
			entityType?: string | null;
			pageAlias?: string | null;
			pageDeleted?: boolean | null;
			instagram?: {
				username?: string | null;
				followers?: number | null;
				verified?: boolean | null;
			} | null;
		}> | null;
		totalCompanies?: number | null;
	}>;
	'facebook.searchEvents': SocialfetchResult<{
		query?: string | null;
		events?: Array<{
			id?: string | null;
			url?: string | null;
			name?: string | null;
			dayTimeSentence?: string | null;
			startAt?: string | null;
			isOnline?: boolean | null;
			isPast?: boolean | null;
			eventKind?: string | null;
			place?: {
				id?: string | null;
				name?: string | null;
			} | null;
			cover?: {
				url?: string | null;
				alt?: string | null;
			} | null;
			priceRange?: string | null;
			interestedCount?: number | null;
			goingCount?: number | null;
			wentCount?: number | null;
		}> | null;
		totalEvents?: number | null;
		page?: Page2 | null;
	}>;
	'facebook.searchMarketplace': SocialfetchResult<{
		query?: string | null;
		location?: {
			lat?: number | null;
			lng?: number | null;
			radiusKm?: number | null;
		} | null;
		listings?: Array<{
			id?: string | null;
			url?: string | null;
			title?: string | null;
			createdAt?: string | null;
			price?: Price | null;
			strikethroughPrice?: Price | null;
			location?: {
				city?: string | null;
				state?: string | null;
				displayName?: string | null;
				cityPageId?: string | null;
			} | null;
			primaryPhoto?: {
				id?: string | null;
				url?: string | null;
			} | null;
			categoryId?: string | null;
			deliveryTypes?: Array<string> | null;
			status?: {
				isHidden?: boolean | null;
				isLive?: boolean | null;
				isPending?: boolean | null;
				isSold?: boolean | null;
				isViewerSeller?: boolean | null;
			} | null;
			storyType?: string | null;
			storyKey?: string | null;
		}> | null;
		totalListings?: number | null;
		page?: {
			nextCursor?: string | null;
			hasMore?: boolean | null;
		} | null;
	}>;
	'facebook.searchMarketplaceLocations': SocialfetchResult<{
		query?: string | null;
		locations?: Array<{
			name?: string | null;
			subtitle?: string | null;
			multiLineAddress?: Array<string> | null;
			pageId?: string | null;
			latitude?: number | null;
			longitude?: number | null;
			city?: string | null;
			postalCode?: string | null;
		}> | null;
		totalLocations?: number | null;
	}>;
	'facebook.searchPeople': SocialfetchResult<{
		query?: string | null;
		people?: Array<{
			id?: string | null;
			name?: string | null;
			url?: string | null;
			avatarUrl?: string | null;
			alternateName?: string | null;
			isVerified?: boolean | null;
			subtitle?: string | null;
			location?: string | null;
			hometown?: string | null;
			workSummary?: string | null;
			educationSummary?: string | null;
			nameMatch?:
				| 'exact'
				| 'partial'
				| 'alternate_name'
				| 'related'
				| (string & {})
				| null;
			enriched?: boolean | null;
			profileType?: 'person' | 'business' | (string & {}) | null;
			coverImageUrl?: string | null;
			gender?: 'female' | 'male' | 'unknown' | (string & {}) | null;
			intro?: string | null;
			followers?: number | null;
			work?: Array<Work> | null;
			education?: Array<Education> | null;
			hostedMedia?: Array<HostedMedia> | null;
		}> | null;
		totalPeople?: number | null;
		page?: Page2 | null;
	}>;
	'facebook.searchVideos': SocialfetchResult<{
		query?: string | null;
		videos?: Array<{
			id?: string | null;
			url?: string | null;
			title?: string | null;
			description?: string | null;
			createdAt?: string | null;
			dateText?: string | null;
			durationMs?: number | null;
			thumbnailUrl?: string | null;
			isPaidPartnership?: boolean | null;
			author?: {
				platformUserId?: string | null;
				name?: string | null;
				url?: string | null;
			} | null;
		}> | null;
		totalVideos?: number | null;
		page?: Page2 | null;
	}>;
};
