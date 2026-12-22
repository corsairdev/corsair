// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
// `unknown`: Social Fetch's spec leaves these values open, such as scraped page data or the
// parameters of whichever endpoint a job or monitor runs.
export type Author = {
	id?: string | null;
	host?: string | null;
	handle?: string | null;
	username?: string | null;
	url?: string | null;
	actorUri?: string | null;
	displayName?: string | null;
	bioHtml?: string | null;
	bio?: string | null;
	avatar?: Avatar | null;
	header?: Avatar | null;
	createdAt?: string | null;
	lastPostDate?: string | null;
	stats?: {
		followers?: number | null;
		following?: number | null;
		posts?: number | null;
	} | null;
	isBot?: boolean | null;
	isGroup?: boolean | null;
	isLocked?: boolean | null;
	isLimited?: boolean | null;
	isSuspended?: boolean | null;
	isDiscoverable?: boolean | null;
	isIndexable?: boolean | null;
	noIndex?: boolean | null;
	hidesNetwork?: boolean | null;
	movedTo?: {
		id?: string | null;
		handle?: string | null;
		url?: string | null;
		displayName?: string | null;
	} | null;
	fields?: Array<{
		name?: string | null;
		valueHtml?: string | null;
		value?: string | null;
		verifiedAt?: string | null;
	}> | null;
	emojis?: Array<{
		shortcode?: string | null;
		url?: string | null;
		staticUrl?: string | null;
	}> | null;
	roles?: Array<{
		id?: string | null;
		name?: string | null;
		color?: string | null;
	}> | null;
};
export type Avatar = {
	url?: string | null;
	staticUrl?: string | null;
	description?: string | null;
};
export type BoostOf = {
	id?: string | null;
	host?: string | null;
	url?: string | null;
	uri?: string | null;
	createdAt?: string | null;
	editedAt?: string | null;
	language?: string | null;
	contentHtml?: string | null;
	text?: string | null;
	contentWarning?: string | null;
	isSensitive?: boolean | null;
	visibility?: string | null;
	author?: Author | null;
	replyTo?: {
		postId?: string | null;
		accountId?: string | null;
	} | null;
	stats?: Stat | null;
	media?: Array<Media> | null;
	hashtags?: Array<{
		name?: string | null;
		url?: string | null;
	}> | null;
	mentions?: Array<{
		id?: string | null;
		handle?: string | null;
		username?: string | null;
		url?: string | null;
	}> | null;
	emojis?: Array<{
		shortcode?: string | null;
		url?: string | null;
		staticUrl?: string | null;
	}> | null;
	card?: Card | null;
	poll?: Poll | null;
	app?: {
		name?: string | null;
		website?: string | null;
	} | null;
};
export type Card = {
	url?: string | null;
	title?: string | null;
	description?: string | null;
	type?: string | null;
	providerName?: string | null;
	providerUrl?: string | null;
	authors?: Array<{
		name?: string | null;
		url?: string | null;
	}> | null;
	publishedAt?: string | null;
	language?: string | null;
	image?: Image | null;
};
export type Data = {
	lookupStatus?:
		| 'found'
		| 'not_found'
		| 'restricted'
		| 'unsupported'
		| 'not_compatible'
		| (string & {})
		| null;
	host?: string | null;
	software?: string | null;
	reason?: Reason | null;
	profile?: Profile | null;
	isHidden?: boolean | null;
	accounts?: Array<Author> | null;
	page?: Page2 | null;
};
export type DeclaredAccess = {
	local?: 'public' | 'authenticated' | 'disabled' | (string & {}) | null;
	remote?: 'public' | 'authenticated' | 'disabled' | (string & {}) | null;
};
export type Hashtag = {
	name?: string | null;
	url?: string | null;
	history?: Array<{
		date?: string | null;
		uses?: number | null;
		accounts?: number | null;
	}> | null;
};
export type Image = {
	url?: string | null;
	description?: string | null;
	blurhash?: string | null;
	width?: number | null;
	height?: number | null;
};
export type LiveFeed = {
	local?: 'public' | 'authenticated' | 'disabled' | (string & {}) | null;
	remote?: 'public' | 'authenticated' | 'disabled' | (string & {}) | null;
};
export type Media = {
	id?: string | null;
	type?:
		| 'image'
		| 'video'
		| 'gifv'
		| 'audio'
		| 'unknown'
		| (string & {})
		| null;
	url?: string | null;
	previewUrl?: string | null;
	originUrl?: string | null;
	description?: string | null;
	blurhash?: string | null;
	width?: number | null;
	height?: number | null;
	durationSeconds?: number | null;
	focus?: {
		x?: number | null;
		y?: number | null;
	} | null;
};
export type Page = {
	hasMore?: boolean | null;
	nextCursor?: string | null;
	nextOffset?: number | null;
};
export type Page2 = {
	hasMore?: boolean | null;
	nextCursor?: string | null;
};
export type Poll = {
	id?: string | null;
	expiresAt?: string | null;
	expired?: boolean | null;
	multiple?: boolean | null;
	votes?: number | null;
	voters?: number | null;
	options?: Array<{
		title?: string | null;
		votes?: number | null;
	}> | null;
	emojis?: Array<{
		shortcode?: string | null;
		url?: string | null;
		staticUrl?: string | null;
	}> | null;
};
export type Post = {
	id?: string | null;
	host?: string | null;
	url?: string | null;
	uri?: string | null;
	createdAt?: string | null;
	editedAt?: string | null;
	language?: string | null;
	contentHtml?: string | null;
	text?: string | null;
	contentWarning?: string | null;
	isSensitive?: boolean | null;
	visibility?: string | null;
	author?: Author | null;
	replyTo?: {
		postId?: string | null;
		accountId?: string | null;
	} | null;
	stats?: Stat | null;
	media?: Array<Media> | null;
	hashtags?: Array<{
		name?: string | null;
		url?: string | null;
	}> | null;
	mentions?: Array<{
		id?: string | null;
		handle?: string | null;
		username?: string | null;
		url?: string | null;
	}> | null;
	emojis?: Array<{
		shortcode?: string | null;
		url?: string | null;
		staticUrl?: string | null;
	}> | null;
	card?: Card | null;
	poll?: Poll | null;
	app?: {
		name?: string | null;
		website?: string | null;
	} | null;
	isBoost?: boolean | null;
	boostOf?: BoostOf | null;
	quote?: Quote | null;
};
export type Profile = {
	id?: string | null;
	host?: string | null;
	handle?: string | null;
	url?: string | null;
	displayName?: string | null;
};
export type Quote = {
	state?: string | null;
	post?: BoostOf | null;
};
export type Reason = {
	code?:
		| 'login_required'
		| 'closed_by_operator'
		| 'hidden_by_owner'
		| 'suspended'
		| 'not_implemented'
		| 'disabled_by_operator'
		| 'not_a_mastodon_server'
		| 'unsupported_server_software'
		| 'host_not_found'
		| 'post_not_visible'
		| (string & {})
		| null;
	message?: string | null;
};
export type Stat = {
	replies?: number | null;
	boosts?: number | null;
	favourites?: number | null;
	quotes?: number | null;
};
export type MastodonInputs = {
	'mastodon.getHashtag': {
		tag: string;
		host: string;
	};
	'mastodon.getPost': {
		url: string;
	};
	'mastodon.getPostContext': {
		url: string;
	};
	'mastodon.getPostsBatch': {
		host: string;
		ids: Array<string | number> | string;
	};
	'mastodon.getProfile': {
		handle: string;
		include?: 'featuredTags';
	};
	'mastodon.getProfilesBatch': {
		host: string;
		ids: Array<string | number> | string;
	};
	'mastodon.getServer': {
		host: string;
		include?: Array<'rules' | 'about'> | string;
	};
	'mastodon.listDirectory': {
		host: string;
		order?: 'active' | 'new';
		scope?: 'all' | 'local';
		cursor?: string;
		offset?: number | null;
		limit?: number;
	};
	'mastodon.listHashtagTimeline': {
		tag: string;
		host: string;
		scope?: 'all' | 'local' | 'remote';
		mediaOnly?: boolean;
		any?: Array<string> | string;
		all?: Array<string> | string;
		none?: Array<string> | string;
		cursor?: string;
		limit?: number;
	};
	'mastodon.listPostEdits': {
		url: string;
	};
	'mastodon.listPostReactions': {
		url: string;
		kind: 'boosts' | 'favourites';
		cursor?: string;
		limit?: number;
	};
	'mastodon.listProfileCollections': {
		handle: string;
	};
	'mastodon.listProfileFollowers': {
		handle: string;
		cursor?: string;
		limit?: number;
	};
	'mastodon.listProfileFollowing': {
		handle: string;
		cursor?: string;
		limit?: number;
	};
	'mastodon.listProfilePosts': {
		handle: string;
		filter?: 'all' | 'original' | 'media' | 'pinned';
		tag?: string;
		cursor?: string;
		limit?: number;
		labels?: boolean;
	};
	'mastodon.listPublicTimeline': {
		host: string;
		scope?: 'all' | 'local' | 'remote';
		mediaOnly?: boolean;
		cursor?: string;
		limit?: number;
	};
	'mastodon.listServerActivity': {
		host: string;
	};
	'mastodon.listServerBlocks': {
		host: string;
	};
	'mastodon.listServerEmojis': {
		host: string;
		cursor?: string;
		limit?: number;
	};
	'mastodon.listServerPeers': {
		host: string;
		q?: string;
		cursor?: string;
		limit?: number;
	};
	'mastodon.listTrendingHashtags': {
		host: string;
		cursor?: string;
		offset?: number | null;
		limit?: number;
	};
	'mastodon.listTrendingLinks': {
		host: string;
		cursor?: string;
		offset?: number | null;
		limit?: number;
	};
	'mastodon.listTrendingPosts': {
		host: string;
		cursor?: string;
		offset?: number | null;
		limit?: number;
	};
	'mastodon.search': {
		host: string;
		query: string;
		type?: 'accounts' | 'hashtags' | 'posts';
		limit?: number;
	};
};
export type MastodonOutputs = {
	'mastodon.getHashtag': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'restricted'
			| 'unsupported'
			| 'not_compatible'
			| (string & {})
			| null;
		host?: string | null;
		software?: string | null;
		reason?: Reason | null;
		hashtag?: Hashtag | null;
	}>;
	'mastodon.getPost': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'restricted'
			| 'unsupported'
			| 'not_compatible'
			| (string & {})
			| null;
		host?: string | null;
		software?: string | null;
		reason?: Reason | null;
		post?: Post | null;
	}>;
	'mastodon.getPostContext': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'restricted'
			| 'unsupported'
			| 'not_compatible'
			| (string & {})
			| null;
		host?: string | null;
		software?: string | null;
		reason?: Reason | null;
		ancestors?: Array<Post> | null;
		descendants?: Array<Post> | null;
	}>;
	'mastodon.getPostsBatch': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'restricted'
			| 'unsupported'
			| 'not_compatible'
			| (string & {})
			| null;
		host?: string | null;
		software?: string | null;
		reason?: Reason | null;
		posts?: Array<Post> | null;
		missingIds?: Array<string> | null;
	}>;
	'mastodon.getProfile': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'restricted'
			| 'unsupported'
			| 'not_compatible'
			| (string & {})
			| null;
		host?: string | null;
		software?: string | null;
		reason?: Reason | null;
		profile?: Author | null;
		featuredTags?: Array<{
			name?: string | null;
			url?: string | null;
			posts?: number | null;
			lastPostDate?: string | null;
		}> | null;
	}>;
	'mastodon.getProfilesBatch': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'restricted'
			| 'unsupported'
			| 'not_compatible'
			| (string & {})
			| null;
		host?: string | null;
		software?: string | null;
		reason?: Reason | null;
		accounts?: Array<Author> | null;
		missingIds?: Array<string> | null;
	}>;
	'mastodon.getServer': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'restricted'
			| 'unsupported'
			| 'not_compatible'
			| (string & {})
			| null;
		host?: string | null;
		software?: string | null;
		reason?: Reason | null;
		server?: {
			title?: string | null;
			description?: string | null;
			version?: string | null;
			softwareVersion?: string | null;
			sourceUrl?: string | null;
			languages?: Array<string> | null;
			thumbnail?: {
				url?: string | null;
				blurhash?: string | null;
			} | null;
			icons?: Array<{
				src?: string | null;
				size?: string | null;
			}> | null;
			registrations?: {
				open?: boolean | null;
				approvalRequired?: boolean | null;
				reasonRequired?: boolean | null;
				minAge?: number | null;
				messageHtml?: string | null;
			} | null;
			contactAccount?: Author | null;
			limits?: {
				postCharacters?: number | null;
				mediaPerPost?: number | null;
				pollOptions?: number | null;
				imageBytes?: number | null;
				videoBytes?: number | null;
				featuredTags?: number | null;
			} | null;
			stats?: {
				users?: number | null;
				posts?: number | null;
				knownDomains?: number | null;
				activeUsersMonth?: number | null;
			} | null;
			links?: {
				about?: string | null;
				privacyPolicy?: string | null;
				termsOfService?: string | null;
				status?: string | null;
				donation?: string | null;
			} | null;
			features?: {
				translation?: boolean | null;
				search?: boolean | null;
				limitedFederation?: boolean | null;
			} | null;
			access?: {
				liveFeeds?: LiveFeed | null;
				hashtagFeeds?: LiveFeed | null;
				trendingLinkFeeds?: LiveFeed | null;
			} | null;
			rules?: Array<{
				id?: string | null;
				text?: string | null;
				hint?: string | null;
			}> | null;
			aboutHtml?: string | null;
		} | null;
	}>;
	'mastodon.listDirectory': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'restricted'
			| 'unsupported'
			| 'not_compatible'
			| (string & {})
			| null;
		host?: string | null;
		software?: string | null;
		reason?: Reason | null;
		accounts?: Array<Author> | null;
		page?: Page | null;
	}>;
	'mastodon.listHashtagTimeline': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'restricted'
			| 'unsupported'
			| 'not_compatible'
			| (string & {})
			| null;
		host?: string | null;
		software?: string | null;
		reason?: Reason | null;
		tag?: string | null;
		declaredAccess?: DeclaredAccess | null;
		posts?: Array<Post> | null;
		page?: Page2 | null;
	}>;
	'mastodon.listPostEdits': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'restricted'
			| 'unsupported'
			| 'not_compatible'
			| (string & {})
			| null;
		host?: string | null;
		software?: string | null;
		reason?: Reason | null;
		edits?: Array<{
			createdAt?: string | null;
			contentHtml?: string | null;
			text?: string | null;
			contentWarning?: string | null;
			isSensitive?: boolean | null;
			author?: Author | null;
			media?: Array<Media> | null;
			poll?: Poll | null;
			emojis?: Array<{
				shortcode?: string | null;
				url?: string | null;
				staticUrl?: string | null;
			}> | null;
		}> | null;
	}>;
	'mastodon.listPostReactions': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'restricted'
			| 'unsupported'
			| 'not_compatible'
			| (string & {})
			| null;
		host?: string | null;
		software?: string | null;
		reason?: Reason | null;
		kind?: 'boosts' | 'favourites' | (string & {}) | null;
		accounts?: Array<Author> | null;
		page?: Page2 | null;
	}>;
	'mastodon.listProfileCollections': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'restricted'
			| 'unsupported'
			| 'not_compatible'
			| (string & {})
			| null;
		host?: string | null;
		software?: string | null;
		reason?: Reason | null;
		profile?: Profile | null;
		collections?: Array<{
			id?: string | null;
			name?: string | null;
			description?: string | null;
			language?: string | null;
			hashtag?: {
				name?: string | null;
				url?: string | null;
			} | null;
			url?: string | null;
			uri?: string | null;
			isLocal?: boolean | null;
			isDiscoverable?: boolean | null;
			isSensitive?: boolean | null;
			itemCount?: number | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			items?: Array<{
				id?: string | null;
				state?: string | null;
				accountId?: string | null;
				createdAt?: string | null;
				account?: Author | null;
			}> | null;
		}> | null;
	}>;
	'mastodon.listProfileFollowers': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'restricted'
			| 'unsupported'
			| 'not_compatible'
			| (string & {})
			| null;
		host?: string | null;
		software?: string | null;
		reason?: Reason | null;
		profile?: Profile | null;
		isHidden?: boolean | null;
		accounts?: Array<Author> | null;
		page?: Page2 | null;
	}>;
	'mastodon.listProfileFollowing': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'restricted'
			| 'unsupported'
			| 'not_compatible'
			| (string & {})
			| null;
		host?: string | null;
		software?: string | null;
		reason?: Reason | null;
		profile?: Profile | null;
		isHidden?: boolean | null;
		accounts?: Array<Author> | null;
		page?: Page2 | null;
	}>;
	'mastodon.listProfilePosts': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'restricted'
			| 'unsupported'
			| 'not_compatible'
			| (string & {})
			| null;
		host?: string | null;
		software?: string | null;
		reason?: Reason | null;
		profile?: Profile | null;
		posts?: Array<{
			id?: string | null;
			host?: string | null;
			url?: string | null;
			uri?: string | null;
			createdAt?: string | null;
			editedAt?: string | null;
			language?: string | null;
			contentHtml?: string | null;
			text?: string | null;
			contentWarning?: string | null;
			isSensitive?: boolean | null;
			visibility?: string | null;
			author?: Author | null;
			replyTo?: {
				postId?: string | null;
				accountId?: string | null;
			} | null;
			stats?: Stat | null;
			media?: Array<Media> | null;
			hashtags?: Array<{
				name?: string | null;
				url?: string | null;
			}> | null;
			mentions?: Array<{
				id?: string | null;
				handle?: string | null;
				username?: string | null;
				url?: string | null;
			}> | null;
			emojis?: Array<{
				shortcode?: string | null;
				url?: string | null;
				staticUrl?: string | null;
			}> | null;
			card?: Card | null;
			poll?: Poll | null;
			app?: {
				name?: string | null;
				website?: string | null;
			} | null;
			isBoost?: boolean | null;
			boostOf?: BoostOf | null;
			quote?: Quote | null;
			labels?: {
				question?: boolean | null;
				complaint?: boolean | null;
				purchaseIntent?: boolean | null;
				sponsored?: boolean | null;
				sentiment?: 'positive' | 'neutral' | 'negative' | (string & {}) | null;
			} | null;
		}> | null;
		page?: Page2 | null;
	}>;
	'mastodon.listPublicTimeline': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'restricted'
			| 'unsupported'
			| 'not_compatible'
			| (string & {})
			| null;
		host?: string | null;
		software?: string | null;
		reason?: Reason | null;
		declaredAccess?: DeclaredAccess | null;
		posts?: Array<Post> | null;
		page?: Page2 | null;
	}>;
	'mastodon.listServerActivity': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'restricted'
			| 'unsupported'
			| 'not_compatible'
			| (string & {})
			| null;
		host?: string | null;
		software?: string | null;
		reason?: Reason | null;
		weeks?: Array<{
			weekStart?: string | null;
			posts?: number | null;
			activeUsers?: number | null;
			registrations?: number | null;
		}> | null;
	}>;
	'mastodon.listServerBlocks': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'restricted'
			| 'unsupported'
			| 'not_compatible'
			| (string & {})
			| null;
		host?: string | null;
		software?: string | null;
		reason?: Reason | null;
		blocks?: Array<{
			domain?: string | null;
			digest?: string | null;
			severity?: string | null;
			comment?: string | null;
		}> | null;
	}>;
	'mastodon.listServerEmojis': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'restricted'
			| 'unsupported'
			| 'not_compatible'
			| (string & {})
			| null;
		host?: string | null;
		software?: string | null;
		reason?: Reason | null;
		totalEmojis?: number | null;
		emojis?: Array<{
			shortcode?: string | null;
			url?: string | null;
			staticUrl?: string | null;
			category?: string | null;
			visibleInPicker?: boolean | null;
		}> | null;
		page?: Page2 | null;
	}>;
	'mastodon.listServerPeers': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'restricted'
			| 'unsupported'
			| 'not_compatible'
			| (string & {})
			| null;
		host?: string | null;
		software?: string | null;
		reason?: Reason | null;
		query?: string | null;
		totalPeers?: number | null;
		peers?: Array<string> | null;
		page?: Page2 | null;
	}>;
	'mastodon.listTrendingHashtags': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'restricted'
			| 'unsupported'
			| 'not_compatible'
			| (string & {})
			| null;
		host?: string | null;
		software?: string | null;
		reason?: Reason | null;
		hashtags?: Array<Hashtag> | null;
		page?: Page | null;
	}>;
	'mastodon.listTrendingLinks': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'restricted'
			| 'unsupported'
			| 'not_compatible'
			| (string & {})
			| null;
		host?: string | null;
		software?: string | null;
		reason?: Reason | null;
		links?: Array<{
			url?: string | null;
			title?: string | null;
			description?: string | null;
			type?: string | null;
			providerName?: string | null;
			providerUrl?: string | null;
			authors?: Array<{
				name?: string | null;
				url?: string | null;
			}> | null;
			publishedAt?: string | null;
			language?: string | null;
			image?: Image | null;
			history?: Array<{
				date?: string | null;
				uses?: number | null;
				accounts?: number | null;
			}> | null;
		}> | null;
		page?: Page | null;
	}>;
	'mastodon.listTrendingPosts': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'restricted'
			| 'unsupported'
			| 'not_compatible'
			| (string & {})
			| null;
		host?: string | null;
		software?: string | null;
		reason?: Reason | null;
		posts?: Array<Post> | null;
		page?: Page | null;
	}>;
	'mastodon.search': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'restricted'
			| 'unsupported'
			| 'not_compatible'
			| (string & {})
			| null;
		host?: string | null;
		software?: string | null;
		reason?: Reason | null;
		query?: string | null;
		type?: 'accounts' | 'hashtags' | 'posts' | (string & {}) | null | null;
		accounts?: Array<Author> | null;
		hashtags?: Array<Hashtag> | null;
		posts?: Array<Post> | null;
	}>;
};
