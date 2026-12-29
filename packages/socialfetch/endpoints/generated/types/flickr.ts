// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type Album = {
	id?: string | null;
	url?: string | null;
	title?: string | null;
	description?: string | null;
	owner?: Owner | null;
	counts?: {
		photos?: number | null;
		videos?: number | null;
		publicPhotos?: number | null;
		views?: number | null;
		comments?: number | null;
	} | null;
	sortType?: string | null;
	primaryPhotoId?: string | null;
	primaryPhotoUrl?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};
export type Author = {
	id?: string | null;
	alias?: string | null;
	name?: string | null;
	realName?: string | null;
	isPro?: boolean | null;
	isDeleted?: boolean | null;
	role?: string | null;
	avatar?: {
		small?: string | null;
		medium?: string | null;
		large?: string | null;
	} | null;
};
export type Comment = {
	id?: string | null;
	author?: Author | null;
	createdAt?: string | null;
	permalink?: string | null;
	text?: string | null;
	textHtml?: string | null;
	labels?: {
		question?: boolean | null;
		complaint?: boolean | null;
		purchaseIntent?: boolean | null;
		sponsored?: boolean | null;
		sentiment?: 'positive' | 'neutral' | 'negative' | (string & {}) | null;
	} | null;
};
export type Count = {
	members?: number | null;
	poolPhotos?: number | null;
	topics?: number | null;
};
export type CoverPhoto = {
	h?: string | null;
	l?: string | null;
	s?: string | null;
	t?: string | null;
};
export type Data = {
	lookupStatus?:
		| 'found'
		| 'not_found'
		| 'hidden'
		| 'private'
		| 'restricted'
		| (string & {})
		| null;
	photos?: Array<Photo> | null;
	page?: Page | null;
};
export type Gallery = {
	id?: string | null;
	url?: string | null;
	title?: string | null;
	description?: string | null;
	owner?: Owner | null;
	counts?: {
		photos?: number | null;
		videos?: number | null;
		views?: number | null;
		comments?: number | null;
		total?: number | null;
	} | null;
	primaryPhotoId?: string | null;
	coverPhotos?: Array<{
		url?: string | null;
		width?: number | null;
		height?: number | null;
		isPrimary?: boolean | null;
		isVideo?: boolean | null;
	}> | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};
export type Group = {
	id?: string | null;
	alias?: string | null;
	name?: string | null;
	description?: string | null;
	rules?: string | null;
	counts?: Count | null;
	privacy?: string | null;
	createdAt?: string | null;
	lastActivityAt?: string | null;
	isEighteenPlus?: boolean | null;
	invitationOnly?: boolean | null;
	iconUrl?: string | null;
	coverPhoto?: CoverPhoto | null;
	classification?: string | null;
};
export type Owner = {
	id?: string | null;
	alias?: string | null;
	name?: string | null;
	realName?: string | null;
	location?: string | null;
	isPro?: boolean | null;
	proTier?: string | null;
	createdAt?: string | null;
	avatar?: {
		small?: string | null;
		medium?: string | null;
		large?: string | null;
	} | null;
	profileUrl?: string | null;
	photosUrl?: string | null;
};
export type Page = {
	page?: number | null;
	hasMore?: boolean | null;
	nextPage?: number | null;
	nextCursor?: string | null;
	totalItems?: number | null;
	reachableItems?: number | null;
	limit?: number | null;
};
export type Photo = {
	id?: string | null;
	url?: string | null;
	shortUrl?: string | null;
	title?: string | null;
	description?: string | null;
	mediaType?: string | null;
	mediaStatus?: string | null;
	contentType?: number | null;
	safetyLevel?: number | null;
	license?: {
		id?: number | null;
		name?: string | null;
		url?: string | null;
	} | null;
	owner?: Owner | null;
	dates?: {
		takenAt?: string | null;
		takenGranularity?: number | null;
		takenUnknown?: boolean | null;
		postedAt?: string | null;
		lastUpdateAt?: string | null;
		addedAt?: string | null;
		favoritedAt?: string | null;
	} | null;
	counts?: {
		views?: number | null;
		favorites?: number | null;
		comments?: number | null;
		notes?: number | null;
	} | null;
	dimensions?: {
		original?: {
			width?: number | null;
			height?: number | null;
		} | null;
	} | null;
	sizes?: Array<{
		key?: string | null;
		label?: string | null;
		url?: string | null;
		width?: number | null;
		height?: number | null;
		media?: string | null;
	}> | null;
	tags?: Array<string> | null;
	geo?: {
		latitude?: number | null;
		longitude?: number | null;
		accuracy?: number | null;
		place?: {
			neighbourhood?: {
				name?: string | null;
				woeId?: string | null;
			} | null;
			locality?: {
				name?: string | null;
				woeId?: string | null;
			} | null;
			county?: {
				name?: string | null;
				woeId?: string | null;
			} | null;
			region?: {
				name?: string | null;
				woeId?: string | null;
			} | null;
			country?: {
				name?: string | null;
				woeId?: string | null;
			} | null;
			venue?: {
				name?: string | null;
				woeId?: string | null;
				foursquareId?: string | null;
			} | null;
		} | null;
	} | null;
	notes?: Array<{
		id?: string | null;
		photoId?: string | null;
		author?: string | null;
		authorName?: string | null;
		authorRealName?: string | null;
		authorIsPro?: boolean | null;
		authorIsDeleted?: boolean | null;
		x?: number | null;
		y?: number | null;
		width?: number | null;
		height?: number | null;
		text?: string | null;
	}> | null;
	video?: {
		ready?: number | null;
		failed?: number | null;
		pending?: number | null;
		durationSeconds?: number | null;
		width?: number | null;
		height?: number | null;
	} | null;
	originalFormat?: string | null;
	rotation?: number | null;
	isPublic?: boolean | null;
};
export type Topic = {
	id?: string | null;
	subject?: string | null;
	message?: string | null;
	author?: Author | null;
	replyCount?: number | null;
	isSticky?: boolean | null;
	isLocked?: boolean | null;
	createdAt?: string | null;
	lastPostAt?: string | null;
	lastEditAt?: string | null;
};
export type FlickrInputs = {
	'flickr.getAlbum': {
		albumId: string | number;
		userId: string | number;
		cursor?: string;
		page?: number;
		limit?: number;
	};
	'flickr.getGallery': {
		galleryId: string | number;
		cursor?: string;
		page?: number;
		limit?: number;
	};
	'flickr.getGroup': {
		groupId: string | number;
	};
	'flickr.getPhoto': {
		photoId: string | number;
	};
	'flickr.getPhotoContexts': {
		photoId: string | number;
	};
	'flickr.getPhotoExif': {
		photoId: string | number;
	};
	'flickr.getUser': {
		userId: string | number;
	};
	'flickr.listCommonsInstitutions': Record<string, never>;
	'flickr.listExplore': {
		cursor?: string;
		page?: number;
		limit?: number;
		date?: string;
	};
	'flickr.listGalleryComments': {
		galleryId: string | number;
		cursor?: string;
		page?: number;
		limit?: number;
		labels?: boolean;
	};
	'flickr.listGroupDiscussionReplies': {
		groupId: string | number;
		topicId: string | number;
		cursor?: string;
		page?: number;
		limit?: number;
	};
	'flickr.listGroupDiscussions': {
		groupId: string | number;
		cursor?: string;
		page?: number;
		limit?: number;
	};
	'flickr.listGroupPhotos': {
		groupId: string | number;
		cursor?: string;
		page?: number;
		limit?: number;
	};
	'flickr.listLatest': {
		tags?: string;
		tagMode?: 'all' | 'any';
		userId?: string | number;
		language?: string;
	};
	'flickr.listPhotoComments': {
		photoId: string | number;
		cursor?: string;
		page?: number;
		limit?: number;
		labels?: boolean;
	};
	'flickr.listPhotoFavorites': {
		photoId: string | number;
		cursor?: string;
		page?: number;
		limit?: number;
	};
	'flickr.listRelatedTags': {
		tag: string;
	};
	'flickr.listTagPhotos': {
		tag: string;
		cursor?: string;
		page?: number;
		limit?: number;
	};
	'flickr.listTrendingTags': {
		period?: 'week' | 'day' | 'all_time';
	};
	'flickr.listUserAlbums': {
		userId: string | number;
		cursor?: string;
		page?: number;
		limit?: number;
	};
	'flickr.listUserFavorites': {
		userId: string | number;
		cursor?: string;
		page?: number;
		limit?: number;
	};
	'flickr.listUserFollowing': {
		userId: string | number;
		cursor?: string;
		page?: number;
		limit?: number;
	};
	'flickr.listUserGalleries': {
		userId: string | number;
		cursor?: string;
		page?: number;
		limit?: number;
	};
	'flickr.listUserGroups': {
		userId: string | number;
	};
	'flickr.listUserPhotos': {
		userId: string | number;
		cursor?: string;
		page?: number;
		limit?: number;
	};
	'flickr.listUserPhotosOf': {
		userId: string | number;
		cursor?: string;
		page?: number;
		limit?: number;
	};
	'flickr.listUserTags': {
		userId: string | number;
	};
	'flickr.searchGroups': {
		cursor?: string;
		page?: number;
		limit?: number;
		query: string;
	};
	'flickr.searchPhotos': {
		cursor?: string;
		page?: number;
		limit?: number;
		query?: string;
		tags?: string;
		tagMode?: 'all' | 'any';
		sort?:
			| 'relevance'
			| 'date-posted-desc'
			| 'date-taken-asc'
			| 'date-taken-desc'
			| 'interestingness-desc';
		license?: string;
		media?: 'photos' | 'videos';
		uploadedFrom?: string;
		uploadedTo?: string;
		takenFrom?: string;
		takenTo?: string;
		userId?: string | number;
		latitude?: number | null;
		longitude?: number | null;
		radius?: number;
		hasGeo?: boolean;
	};
	'flickr.searchUserPhotos': {
		userId: string | number;
		cursor?: string;
		page?: number;
		limit?: number;
		tag?: string;
		query?: string;
	};
	'flickr.searchUsers': {
		cursor?: string;
		page?: number;
		limit?: number;
		query: string;
	};
};
export type FlickrOutputs = {
	'flickr.getAlbum': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'hidden'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		album?: Album | null;
		photos?: Array<Photo> | null;
		page?: Page | null;
	}>;
	'flickr.getGallery': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'hidden'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		gallery?: Gallery | null;
		photos?: Array<Photo> | null;
		page?: Page | null;
		photosAvailable?: boolean | null;
	}>;
	'flickr.getGroup': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'hidden'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		group?: {
			id?: string | null;
			alias?: string | null;
			name?: string | null;
			description?: string | null;
			rules?: string | null;
			counts?: Count | null;
			privacy?: string | null;
			createdAt?: string | null;
			lastActivityAt?: string | null;
			isEighteenPlus?: boolean | null;
			invitationOnly?: boolean | null;
			isPoolModerated?: boolean | null;
			roles?: Record<string, string | null> | null;
			iconUrl?: string | null;
			coverPhoto?: CoverPhoto | null;
			classification?: string | null;
			restrictions?: {
				photosOk?: boolean | null;
				videosOk?: boolean | null;
				imagesOk?: boolean | null;
				screensOk?: boolean | null;
				artOk?: boolean | null;
				virtualOk?: boolean | null;
				safeOk?: boolean | null;
				moderateOk?: boolean | null;
				restrictedOk?: boolean | null;
				hasGeo?: boolean | null;
			} | null;
			activitySignals?: {
				lastActivityAt?: string | null;
				lastComputedAt?: string | null;
				postsThisWeek?: number | null;
				photosThisWeek?: number | null;
				activeMembersThisWeek?: number | null;
				newMembersThisWeek?: number | null;
				moderatorPresent?: boolean | null;
			} | null;
			blast?: {
				text?: string | null;
				dateAdded?: string | null;
				userId?: string | null;
			} | null;
			throttle?: {
				count?: number | null;
				mode?: string | null;
			} | null;
		} | null;
	}>;
	'flickr.getPhoto': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'hidden'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		photo?: Photo | null;
	}>;
	'flickr.getPhotoContexts': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'hidden'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		photoId?: string | null;
		streams?: Array<Owner> | null;
		albums?: Array<{
			id?: string | null;
			title?: string | null;
			owner?: Owner | null;
			photoCount?: number | null;
			videoCount?: number | null;
			views?: number | null;
			primaryPhotoId?: string | null;
		}> | null;
		groups?: Array<{
			id?: string | null;
			alias?: string | null;
			name?: string | null;
			memberCount?: number | null;
			poolCount?: number | null;
			iconUrl?: string | null;
			coverPhoto?: CoverPhoto | null;
		}> | null;
	}>;
	'flickr.getPhotoExif': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'hidden'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		photoId?: string | null;
		camera?: string | null;
		exif?: Array<{
			tagspace?: string | null;
			tagspaceId?: number | null;
			tag?: string | null;
			label?: string | null;
			value?: string | null;
			displayValue?: string | null;
		}> | null;
		filtered?: Array<'gps' | 'serial' | 'owner' | (string & {})> | null;
	}>;
	'flickr.getUser': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'hidden'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		user?: {
			id?: string | null;
			alias?: string | null;
			name?: string | null;
			realName?: string | null;
			location?: string | null;
			isPro?: boolean | null;
			proTier?: string | null;
			createdAt?: string | null;
			avatar?: {
				small?: string | null;
				medium?: string | null;
				large?: string | null;
			} | null;
			profileUrl?: string | null;
			photosUrl?: string | null;
			description?: string | null;
			descriptionText?: string | null;
			email?: string | null;
			hometown?: string | null;
			city?: string | null;
			country?: string | null;
			occupation?: string | null;
			website?: string | null;
			firstName?: string | null;
			lastName?: string | null;
			social?: {
				facebook?: string | null;
				facebookUrl?: string | null;
				instagram?: string | null;
				instagramUrl?: string | null;
				twitter?: string | null;
				twitterUrl?: string | null;
				tumblr?: string | null;
				tumblrUrl?: string | null;
				pinterest?: string | null;
				pinterestUrl?: string | null;
			} | null;
			testimonials?: Array<{
				id?: string | null;
				byUser?: Owner | null;
				body?: string | null;
				createdAt?: string | null;
			}> | null;
			popularPhotos?: Array<Photo> | null;
			showcaseAlbumId?: string | null;
			coverPhoto?: CoverPhoto | null;
			counts?: {
				photos?: number | null;
				followers?: number | null;
				following?: number | null;
				views?: number | null;
				tags?: number | null;
				geotagged?: number | null;
				favorites?: number | null;
				photosInGroups?: number | null;
			} | null;
		} | null;
		profileAvailable?: boolean | null;
		countsAvailable?: boolean | null;
	}>;
	'flickr.listCommonsInstitutions': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'hidden'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		institutions?: Array<{
			id?: string | null;
			name?: string | null;
			launchedAt?: string | null;
			urls?: {
				site?: string | null;
				license?: string | null;
				flickr?: string | null;
			} | null;
		}> | null;
	}>;
	'flickr.listExplore': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'hidden'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		date?: string | null;
		photos?: Array<Photo> | null;
		page?: Page | null;
	}>;
	'flickr.listGalleryComments': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'hidden'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		galleryId?: string | null;
		comments?: Array<Comment> | null;
		page?: Page | null;
	}>;
	'flickr.listGroupDiscussionReplies': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'hidden'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		topic?: Topic | null;
		replies?: Array<{
			id?: string | null;
			message?: string | null;
			author?: Author | null;
			createdAt?: string | null;
			lastEditAt?: string | null;
		}> | null;
		page?: Page | null;
	}>;
	'flickr.listGroupDiscussions': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'hidden'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		group?: {
			id?: string | null;
			alias?: string | null;
			name?: string | null;
			memberCount?: number | null;
		} | null;
		topics?: Array<Topic> | null;
		page?: Page | null;
	}>;
	'flickr.listGroupPhotos': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'hidden'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		group?: Group | null;
		photos?: Array<Photo> | null;
		page?: Page | null;
		partial?: boolean | null;
	}>;
	'flickr.listLatest': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'hidden'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		title?: string | null;
		link?: string | null;
		modified?: string | null;
		items?: Array<{
			title?: string | null;
			link?: string | null;
			imageUrl?: string | null;
			dateTaken?: string | null;
			published?: string | null;
			authorName?: string | null;
			authorId?: string | null;
			tags?: Array<string> | null;
			description?: string | null;
		}> | null;
	}>;
	'flickr.listPhotoComments': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'hidden'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		photoId?: string | null;
		comments?: Array<Comment> | null;
		page?: Page | null;
	}>;
	'flickr.listPhotoFavorites': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'hidden'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		photoId?: string | null;
		people?: Array<{
			id?: string | null;
			alias?: string | null;
			name?: string | null;
			realName?: string | null;
			location?: string | null;
			description?: string | null;
			isPro?: boolean | null;
			isDeleted?: boolean | null;
			photoCount?: number | null;
			favoritedAt?: string | null;
			avatar?: {
				small?: string | null;
				medium?: string | null;
				large?: string | null;
			} | null;
		}> | null;
		page?: Page | null;
	}>;
	'flickr.listRelatedTags': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'hidden'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		tag?: string | null;
		tags?: Array<string> | null;
	}>;
	'flickr.listTagPhotos': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'hidden'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		photos?: Array<Photo> | null;
		page?: Page | null;
	}>;
	'flickr.listTrendingTags': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'hidden'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		period?: 'week' | 'day' | 'all_time' | (string & {}) | null;
		tags?: Array<{
			name?: string | null;
			photo?: Photo | null;
		}> | null;
	}>;
	'flickr.listUserAlbums': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'hidden'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		user?: Owner | null;
		albums?: Array<Album> | null;
		page?: Page | null;
	}>;
	'flickr.listUserFavorites': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'hidden'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		photos?: Array<Photo> | null;
		page?: Page | null;
	}>;
	'flickr.listUserFollowing': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'hidden'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		people?: Array<{
			id?: string | null;
			alias?: string | null;
			name?: string | null;
			isPro?: boolean | null;
			ignored?: boolean | null;
			avatar?: {
				small?: string | null;
				medium?: string | null;
				large?: string | null;
			} | null;
		}> | null;
		page?: Page | null;
	}>;
	'flickr.listUserGalleries': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'hidden'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		user?: Owner | null;
		galleries?: Array<Gallery> | null;
		page?: Page | null;
	}>;
	'flickr.listUserGroups': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'hidden'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		groups?: Array<{
			id?: string | null;
			name?: string | null;
			isAdmin?: boolean | null;
			memberCount?: number | null;
			poolCount?: number | null;
			isEighteenPlus?: boolean | null;
			invitationOnly?: boolean | null;
			iconUrl?: string | null;
			coverPhotoUrl?: string | null;
		}> | null;
	}>;
	'flickr.listUserPhotos': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'hidden'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		user?: Owner | null;
		photos?: Array<Photo> | null;
		page?: Page | null;
	}>;
	'flickr.listUserPhotosOf': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'hidden'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		photos?: Array<Photo> | null;
		page?: Page | null;
	}>;
	'flickr.listUserTags': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'hidden'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		tags?: Array<string> | null;
	}>;
	'flickr.searchGroups': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'hidden'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		groups?: Array<Group> | null;
		page?: Page | null;
	}>;
	'flickr.searchPhotos': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'hidden'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		photos?: Array<Photo> | null;
		page?: Page | null;
	}>;
	'flickr.searchUserPhotos': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'hidden'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		photos?: Array<Photo> | null;
		page?: Page | null;
	}>;
	'flickr.searchUsers': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'hidden'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		people?: Array<{
			id?: string | null;
			alias?: string | null;
			name?: string | null;
			realName?: string | null;
			joinedAt?: string | null;
			hometown?: string | null;
			isPro?: boolean | null;
			city?: string | null;
			country?: string | null;
			avatar?: {
				small?: string | null;
				medium?: string | null;
				large?: string | null;
			} | null;
		}> | null;
		page?: Page | null;
	}>;
};
