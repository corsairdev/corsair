// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
// `unknown`: Social Fetch's spec leaves these values open, such as scraped page data or the
// parameters of whichever endpoint a job or monitor runs.
export type Attachment = {
	id?: string | null;
	type?: string | null;
	imageUrl?: string | null;
	imageWidth?: number | null;
	imageHeight?: number | null;
	explicit?: boolean | null;
	link?: {
		url?: string | null;
		host?: string | null;
		title?: string | null;
		description?: string | null;
		image?: string | null;
		originalImage?: string | null;
	} | null;
	postId?: number | null;
	publicationId?: number | null;
	reason?: string | null;
};
export type Author = {
	id?: number | null;
	name?: string | null;
	handle?: string | null;
	slug?: string | null;
	bio?: string | null;
	photoUrl?: string | null;
	badge?: Badge | null;
	badges?: Record<string, unknown> | null;
	bestsellerTier?: number | null;
	primaryPublication?: {
		id?: number | null;
		name?: string | null;
		subdomain?: string | null;
		customDomain?: string | null;
		logoUrl?: string | null;
	} | null;
};
export type Badge = {
	type?: string | null;
	tier?: number | null;
	handle?: string | null;
	service?: string | null;
	url?: string | null;
};
export type Categorie = {
	id?: number | string | null;
	name?: string | null;
	canonicalName?: string | null;
	slug?: string | null;
	active?: boolean | null;
	rank?: number | null;
	parentTagId?: number | string | unknown | null;
	emoji?: string | null;
	leaderboardDescription?: string | null;
	deprecated?: boolean | null;
	type?: string | null;
	leaderboardEnabled?: boolean | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	subcategories?: Array<Record<string, unknown>> | null;
};
export type Item = {
	type?: string | null;
	id?: string | null;
	post?: Post | null;
	note?: Note | null;
	publication?: Publication | null;
	profiles?: Array<Profile> | null;
	createdAt?: string | null;
	parentComments?: Array<Note> | null;
};
export type Note = {
	id?: number | null;
	body?: string | null;
	bodyJson?: Record<string, unknown> | null;
	createdAt?: string | null;
	editedAt?: string | null;
	author?: Author | null;
	reactionCount?: number | null;
	reactions?: Record<string, number> | null;
	restackCount?: number | null;
	replyCount?: number | null;
	language?: string | null;
	isAiGenerated?: boolean | null;
	translation?: Record<string, unknown> | null;
	replyPermission?: string | null;
	ancestorPath?: string | null;
	attachments?: Array<Attachment> | null;
};
export type Page = {
	hasMore?: boolean | null;
	nextCursor?: string | null;
};
export type Post = {
	id?: number | null;
	publicationId?: number | null;
	slug?: string | null;
	title?: string | null;
	subtitle?: string | null;
	description?: string | null;
	kind?: string | null;
	audience?: string | null;
	isPaywalled?: boolean | null;
	url?: string | null;
	publishedAt?: string | null;
	updatedAt?: string | null;
	language?: string | null;
	bodyHtml?: string | null;
	bodyIsPreview?: boolean | null;
	previewText?: string | null;
	wordCount?: number | null;
	commentCount?: number | null;
	replyCount?: number | null;
	reactionCount?: number | null;
	reactions?: Record<string, number> | null;
	restackCount?: number | null;
	commentPermission?: string | null;
	coverImageUrl?: string | null;
	coverImageIsSquare?: boolean | null;
	coverImageIsExplicit?: boolean | null;
	isGeoblocked?: boolean | null;
	blockedCountries?: Array<string> | null;
	liveStreamId?: string | null;
	isPublished?: boolean | null;
	isPinned?: boolean | null;
	seoTitle?: string | null;
	seoDescription?: string | null;
	socialTitle?: string | null;
	previousSlug?: string | null;
	nextSlug?: string | null;
	section?: {
		id?: number | null;
		name?: string | null;
		slug?: string | null;
	} | null;
	tags?: Array<{
		id?: number | null;
		name?: string | null;
		slug?: string | null;
		hidden?: boolean | null;
	}> | null;
	authors?: Array<Author> | null;
	podcast?: {
		episodeNumber?: number | null;
		seasonNumber?: number | null;
		episodeType?: string | null;
	} | null;
	audio?: {
		url?: string | null;
		durationSeconds?: number | null;
		fileSizeBytes?: number | null;
		mediaType?: string | null;
		episodeImageUrl?: string | null;
		items?: Array<{
			postId?: number | null;
			voiceId?: string | null;
			audioUrl?: string | null;
			type?: string | null;
			status?: string | null;
		}> | null;
	} | null;
	video?: {
		durationSeconds?: number | null;
		width?: number | null;
		height?: number | null;
		playbackId?: string | null;
		isMux?: boolean | null;
	} | null;
};
export type Post2 = {
	url?: string | null;
	kind?: 'post' | 'page' | (string & {}) | null;
	slug?: string | null;
	lastModified?: string | null;
	changeFrequency?: string | null;
};
export type Profile = {
	id?: number | null;
	name?: string | null;
	handle?: string | null;
	slug?: string | null;
	bio?: string | null;
	photoUrl?: string | null;
	createdAt?: string | null;
	isDisabled?: boolean | null;
	followerCount?: number | null;
	subscriberCount?: number | null;
	subscriberCountLabel?: string | null;
	roughFreeSubscribers?: string | null;
	roughFreeSubscribersInt?: number | null;
	roughSubscribers?: string | null;
	roughSubscribersInt?: number | null;
	badges?: Record<string, unknown> | null;
	bestsellerTier?: number | null;
	leaderboard?: {
		category?: string | null;
		rank?: number | null;
		ranking?: string | null;
		publicationId?: number | null;
		publicationName?: string | null;
	} | null;
	links?: Array<{
		id?: number | null;
		value?: string | null;
		url?: string | null;
		type?: string | null;
		label?: string | null;
	}> | null;
	publicationUrl?: string | null;
	hasNotes?: boolean | null;
	hasGuestPost?: boolean | null;
	hasLikes?: boolean | null;
	hasPosts?: boolean | null;
	recommendationCount?: number | null;
	primaryPublication?: Publication | null;
	publications?: Array<{
		role?: string | null;
		public?: boolean | null;
		isPrimary?: boolean | null;
		publication?: Publication | null;
	}> | null;
	subscriptions?: Array<Subscription> | null;
	subscriptionCount?: number | null;
	subscriptionsTruncated?: boolean | null;
};
export type Publication = {
	id?: number | null;
	name?: string | null;
	subdomain?: string | null;
	customDomain?: string | null;
	apexDomain?: string | null;
	url?: string | null;
	host?: string | null;
	description?: string | null;
	language?: string | null;
	kind?: string | null;
	createdAt?: string | null;
	firstPostAt?: string | null;
	hasPosts?: boolean | null;
	isExplicit?: boolean | null;
	isInviteOnly?: boolean | null;
	isFlagged?: boolean | null;
	noIndex?: boolean | null;
	isOnSubstack?: boolean | null;
	commentsEnabled?: boolean | null;
	notesEnabled?: boolean | null;
	defaultCommentSort?: string | null;
	annualDisabled?: boolean | null;
	monthlyDisabled?: boolean | null;
	paymentsState?: string | null;
	freeTrialEnabled?: boolean | null;
	pausedUntil?: string | null;
	emailBannerUrl?: string | null;
	copyright?: string | null;
	logoUrl?: string | null;
	wideLogoUrl?: string | null;
	coverImageUrl?: string | null;
	foundingPlanName?: string | null;
	hasRecommendations?: boolean | null;
	benefits?: {
		free?: Array<string> | null;
		paid?: Array<string> | null;
		founding?: Array<string> | null;
	} | null;
	author?: Author | null;
	audience?: {
		paidLabel?: string | null;
		paidOrderOfMagnitude?: number | null;
		totalLabel?: string | null;
		totalOrderOfMagnitude?: number | null;
		freeLabel?: string | null;
		freeShort?: string | null;
		chatMembersLabel?: string | null;
	} | null;
	contributors?: Array<{
		id?: number | null;
		name?: string | null;
		handle?: string | null;
		role?: string | null;
		owner?: boolean | null;
		photoUrl?: string | null;
		bio?: string | null;
		badge?: Badge | null;
		bestsellerTier?: number | null;
	}> | null;
	sections?: Array<{
		id?: number | null;
		name?: string | null;
		description?: string | null;
		slug?: string | null;
		isPodcast?: boolean | null;
		isLive?: boolean | null;
		isDefaultOn?: boolean | null;
		logoUrl?: string | null;
		coverImageUrl?: string | null;
		hideFromNavbar?: boolean | null;
		hidePostsFromPubListings?: boolean | null;
	}> | null;
	links?: Array<{
		id?: number | null;
		url?: string | null;
		platform?: string | null;
		sectionId?: number | null;
	}> | null;
	plans?: Array<{
		id?: string | null;
		nickname?: string | null;
		amount?: number | null;
		currency?: string | null;
		interval?: string | null;
		intervalCount?: number | null;
		active?: boolean | null;
		founding?: boolean | null;
	}> | null;
	podcast?: {
		exists?: boolean | null;
		hasFreeEpisodes?: boolean | null;
		hasPaidEpisodes?: boolean | null;
		artUrl?: string | null;
		byline?: string | null;
		description?: string | null;
		feedUrl?: string | null;
		title?: string | null;
		paidEpisodeArtUrl?: string | null;
	} | null;
};
export type Reactor = {
	id?: number | null;
	name?: string | null;
	photoUrl?: string | null;
	bestsellerTier?: number | null;
	badges?: Record<string, unknown> | null;
	primaryPublication?: {
		id?: number | null;
		name?: string | null;
		subdomain?: string | null;
	} | null;
};
export type Subscription = {
	id?: number | null;
	visibility?: string | null;
	membershipState?: string | null;
	type?: string | null;
	isFounding?: boolean | null;
	publication?: Publication | null;
};
export type SubstackInputs = {
	'substack.getNote': {
		noteId: string | number;
	};
	'substack.getPost': {
		post: string;
	};
	'substack.getProfile': {
		handle: string;
	};
	'substack.getPublication': {
		publication: string;
	};
	'substack.getPublicationFeed': {
		publication: string;
	};
	'substack.listCategories': Record<string, never>;
	'substack.listCategoryPublications': {
		categoryId: number | string;
		ranking?: 'all' | 'paid' | 'trending';
		page?: number | null;
	};
	'substack.listDirectory': {
		file?: number;
		page?: number | null;
		cursor?: string;
		limit?: number;
	};
	'substack.listExploreNotes': {
		cursor?: string;
	};
	'substack.listNoteReplies': {
		noteId: string | number;
	};
	'substack.listNoteRestacks': {
		noteId: string | number;
		cursor?: string;
	};
	'substack.listPostComments': {
		post: string;
		sort?: 'best' | 'oldest' | 'newest';
		labels?: boolean;
	};
	'substack.listPostReactors': {
		post: string;
	};
	'substack.listPostRestackers': {
		post: string;
	};
	'substack.listProfileNotes': {
		handle: string;
		type?: 'notes' | 'replies' | 'all';
		cursor?: string;
	};
	'substack.listProfilePosts': {
		handle: string;
		limit?: number;
		cursor?: string;
	};
	'substack.listProfileSubscriptions': {
		handle: string;
		cursor?: string;
	};
	'substack.listPublicationPostBodies': {
		publication: string;
		limit?: number;
		cursor?: string;
	};
	'substack.listPublicationPostIndex': {
		publication: string;
	};
	'substack.listPublicationPosts': {
		publication: string;
		sort?: 'new' | 'top' | 'pinned';
		query?: string;
		section?: number;
		page?: number | null;
		cursor?: string;
		limit?: number;
	};
	'substack.listPublicationRecommendations': {
		publication: string;
		limit?: number;
	};
	'substack.searchPodcasts': {
		query: string;
		cursor?: string;
	};
	'substack.searchProfiles': {
		query: string;
		page?: number | null;
	};
	'substack.searchPublicationPosts': {
		publication: string;
		query: string;
		page?: number | null;
	};
	'substack.searchPublications': {
		query: string;
		page?: number | null;
	};
	'substack.searchTop': {
		query: string;
		cursor?: string;
	};
};
export type SubstackOutputs = {
	'substack.getNote': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		note?: Note | null;
	}>;
	'substack.getPost': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		post?: Post | null;
		publication?: Publication | null;
	}>;
	'substack.getProfile': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		profile?: Profile | null;
	}>;
	'substack.getPublication': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		restrictedReason?:
			| 'invite_only'
			| 'flagged'
			| 'paid'
			| (string & {})
			| null
			| null;
		publication?: Publication | null;
	}>;
	'substack.getPublicationFeed': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		restrictedReason?:
			| 'invite_only'
			| 'flagged'
			| 'paid'
			| (string & {})
			| null
			| null;
		feed?: {
			title?: string | null;
			description?: string | null;
			url?: string | null;
			imageUrl?: string | null;
			generator?: string | null;
			lastBuildDate?: string | null;
			copyright?: string | null;
			language?: string | null;
			items?: Array<{
				title?: string | null;
				url?: string | null;
				guid?: string | null;
				creator?: string | null;
				publishedAt?: string | null;
				descriptionHtml?: string | null;
				description?: string | null;
				contentHtml?: string | null;
				enclosure?: {
					url?: string | null;
					type?: string | null;
					length?: number | null;
				} | null;
			}> | null;
		} | null;
	}>;
	'substack.listCategories': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		categories?: Array<Categorie> | null;
		recommended?: {
			categoryId?: string | null;
			ranking?: string | null;
			hasMore?: boolean | null;
			categories?: Array<Categorie> | null;
			publications?: Array<Publication> | null;
			homepageFeaturedPublications?: Array<Publication> | null;
		} | null;
		recommendedUnavailable?: boolean | null;
	}>;
	'substack.listCategoryPublications': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		categoryId?: number | null;
		ranking?: 'all' | 'paid' | 'trending' | (string & {}) | null;
		title?: string | null;
		publications?: Array<Publication> | null;
		page?: {
			page?: number | null;
			hasMore?: boolean | null;
			nextPage?: number | null;
		} | null;
	}>;
	'substack.listDirectory': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		file?: number | null;
		entries?: Array<{
			subdomain?: string | null;
			url?: string | null;
			lastModified?: string | null;
		}> | null;
		total?: number | null;
		page?: {
			offset?: number | null;
			limit?: number | null;
			hasMore?: boolean | null;
			nextCursor?: string | null;
			nextOffset?: number | null;
		} | null;
	}>;
	'substack.listExploreNotes': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		items?: Array<Item> | null;
		page?: Page | null;
	}>;
	'substack.listNoteReplies': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		noteId?: number | null;
		root?: Note | null;
		replies?: Array<{
			comment?: Note | null;
			descendantComments?: Array<Note> | null;
		}> | null;
		moreBranches?: number | null;
	}>;
	'substack.listNoteRestacks': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		noteId?: number | null;
		restacks?: Array<Item> | null;
		page?: Page | null;
	}>;
	'substack.listPostComments': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		restrictedReason?:
			| 'invite_only'
			| 'flagged'
			| 'paid'
			| (string & {})
			| null
			| null;
		postId?: number | null;
		comments?: Array<{
			id?: number | null;
			postId?: number | null;
			publicationId?: number | null;
			body?: string | null;
			bodyJson?: Record<string, unknown> | null;
			createdAt?: string | null;
			editedAt?: string | null;
			author?: Author | null;
			reactionCount?: number | null;
			reactions?: Record<string, number> | null;
			restackCount?: number | null;
			replyCount?: number | null;
			ancestorPath?: string | null;
			isDeleted?: boolean | null;
			isPinned?: boolean | null;
			reactorNames?: Array<string> | null;
			attachments?: Array<Attachment> | null;
			replies?: Array<Record<string, unknown>> | null;
			labels?: {
				question?: boolean | null;
				complaint?: boolean | null;
				purchaseIntent?: boolean | null;
				sponsored?: boolean | null;
				sentiment?: 'positive' | 'neutral' | 'negative' | (string & {}) | null;
			} | null;
		}> | null;
		commentsHidden?: boolean | null;
		returnedCount?: number | null;
		truncated?: boolean | null;
	}>;
	'substack.listPostReactors': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		postId?: number | null;
		reactors?: Array<Reactor> | null;
		truncated?: boolean | null;
	}>;
	'substack.listPostRestackers': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		postId?: number | null;
		restackers?: Array<Reactor> | null;
		truncated?: boolean | null;
	}>;
	'substack.listProfileNotes': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		profileId?: number | null;
		items?: Array<Item> | null;
		page?: Page | null;
	}>;
	'substack.listProfilePosts': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		profileId?: number | null;
		posts?: Array<Post> | null;
		publications?: Array<Publication> | null;
		page?: Page | null;
	}>;
	'substack.listProfileSubscriptions': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		profileId?: number | null;
		subscriptions?: Array<Subscription> | null;
		total?: number | null;
		page?: Page | null;
	}>;
	'substack.listPublicationPostBodies': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		restrictedReason?:
			| 'invite_only'
			| 'flagged'
			| 'paid'
			| (string & {})
			| null
			| null;
		publicationId?: number | null;
		posts?: Array<Post> | null;
		page?: Page | null;
	}>;
	'substack.listPublicationPostIndex': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		restrictedReason?:
			| 'invite_only'
			| 'flagged'
			| 'paid'
			| (string & {})
			| null
			| null;
		publicationId?: number | null;
		hasSitemap?: boolean | null;
		posts?: Array<Post2> | null;
		pages?: Array<Post2> | null;
	}>;
	'substack.listPublicationPosts': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		restrictedReason?:
			| 'invite_only'
			| 'flagged'
			| 'paid'
			| (string & {})
			| null
			| null;
		publicationId?: number | null;
		posts?: Array<Post> | null;
		page?: {
			offset?: number | null;
			limit?: number | null;
			hasMore?: boolean | null;
			nextOffset?: number | null;
			nextCursor?: string | null;
		} | null;
	}>;
	'substack.listPublicationRecommendations': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		restrictedReason?:
			| 'invite_only'
			| 'flagged'
			| 'paid'
			| (string & {})
			| null
			| null;
		publicationId?: number | null;
		recommendations?: Array<{
			id?: number | null;
			recommendedPublicationId?: number | null;
			recommendingPublicationId?: number | null;
			createdAt?: string | null;
			blurb?: string | null;
			publication?: Publication | null;
		}> | null;
		top?: Array<{
			type?: 'publication' | 'list' | (string & {}) | null;
			publication?: Publication | null;
			list?: Record<string, unknown> | null;
		}> | null;
	}>;
	'substack.searchPodcasts': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		query?: string | null;
		shows?: Array<{
			title?: string | null;
			byline?: string | null;
			description?: string | null;
			artUrl?: string | null;
			paidEpisodeArtUrl?: string | null;
			url?: string | null;
			publication?: {
				id?: number | null;
				name?: string | null;
				subdomain?: string | null;
			} | null;
			section?: {
				id?: number | null;
				slug?: string | null;
			} | null;
		}> | null;
		page?: Page | null;
		emptyIsUnverified?: boolean | null;
	}>;
	'substack.searchProfiles': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		query?: string | null;
		profiles?: Array<Profile> | null;
		page?: {
			page?: number | null;
			hasMore?: boolean | null;
			nextPage?: number | null;
		} | null;
	}>;
	'substack.searchPublicationPosts': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		restrictedReason?:
			| 'invite_only'
			| 'flagged'
			| 'paid'
			| (string & {})
			| null
			| null;
		publicationId?: number | null;
		query?: string | null;
		results?: Array<{
			post?: Post | null;
			highlights?: Array<{
				segments?: Array<{
					text?: string | null;
					isHighlighted?: boolean | null;
				}> | null;
			}> | null;
		}> | null;
		publications?: Array<Publication> | null;
		page?: {
			page?: number | null;
			hasMore?: boolean | null;
			nextPage?: number | null;
		} | null;
	}>;
	'substack.searchPublications': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		query?: string | null;
		publications?: Array<Publication> | null;
		page?: {
			page?: number | null;
			hasMore?: boolean | null;
			nextPage?: number | null;
		} | null;
		emptyIsUnverified?: boolean | null;
	}>;
	'substack.searchTop': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		query?: string | null;
		items?: Array<Item> | null;
		page?: Page | null;
	}>;
};
