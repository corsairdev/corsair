// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
// `unknown`: Social Fetch's spec leaves these values open, such as scraped page data or the
// parameters of whichever endpoint a job or monitor runs.
export type Admin = {
	userId?: string | null;
	handle?: string | null;
	displayName?: string | null;
	avatarUrl?: string | null;
	isVerified?: boolean | null;
	isBlueVerified?: boolean | null;
	periscopeUserId?: string | null;
	isMutedByAdmin?: boolean | null;
	isMutedByGuest?: boolean | null;
	startedAt?: string | null;
};
export type AffiliateLabel = {
	description?: string | null;
	badgeUrl?: string | null;
	url?: string | null;
	type?: string | null;
	longDescription?: string | null;
};
export type Article = {
	title?: string | null;
	previewText?: string | null;
	id?: string | null;
	text?: string | null;
	coverImageUrl?: string | null;
};
export type Author = {
	handle?: string | null;
	displayName?: string | null;
	avatarUrl?: string | null;
	verified?: boolean | null;
	blueVerified?: boolean | null;
	platformUserId?: string | null;
	bio?: string | null;
	location?: string | null;
	website?: string | null;
	bannerUrl?: string | null;
	accountCreatedAt?: string | null;
	privateAccount?: boolean | null;
	verifiedType?: string | null;
	affiliateLabel?: AffiliateLabel | null;
	professional?: Professional | null;
	metrics?: Metric | null;
};
export type Author2 = {
	handle?: string | null;
	displayName?: string | null;
	avatarUrl?: string | null;
	profileUrl?: string | null;
	verified?: boolean | null;
	blueVerified?: boolean | null;
	platformUserId?: string | null;
	bio?: string | null;
	location?: string | null;
	website?: string | null;
	bannerUrl?: string | null;
	accountCreatedAt?: string | null;
	privateAccount?: boolean | null;
	verifiedType?: string | null;
	affiliateLabel?: AffiliateLabel | null;
	professional?: Professional | null;
	metrics?: Metric | null;
};
export type Card = {
	type?: string | null;
	name?: string | null;
	url?: string | null;
	title?: string | null;
	description?: string | null;
	domain?: string | null;
	imageUrl?: string | null;
	playerUrl?: string | null;
	appName?: string | null;
};
export type CollectionQuality = {
	receivedCount?: number | null;
	acceptedCount?: number | null;
	droppedCount?: number | null;
	termination?:
		| 'continuation'
		| 'exhausted'
		| 'anomalous'
		| (string & {})
		| null;
	reason?:
		| 'next_page'
		| 'end_of_list'
		| 'empty_continuation'
		| 'repeated_cursor'
		| 'invalid_rows'
		| (string & {})
		| null;
};
export type CommunityNote = {
	id?: string | null;
	text?: string | null;
	url?: string | null;
	sourceUrls?: Array<string> | null;
};
export type Data = {
	lookupStatus?: 'found' | 'not_found' | 'private' | (string & {}) | null;
	users?: Array<Owner> | null;
	page?: Page | null;
};
export type Data2 = {
	lookupStatus?: 'found' | 'not_found' | 'private' | (string & {}) | null;
	tweets?: Array<Tweet> | null;
	page?: Page | null;
};
export type Data3 = {
	collectionQuality?: CollectionQuality | null;
	lookupStatus?: 'found' | 'not_found' | 'private' | (string & {}) | null;
	ids?: Array<string> | null;
	page?: Page | null;
};
export type EditInfo = {
	editTweetIds?: Array<string> | null;
	editableUntilMsec?: string | null;
	isEditEligible?: boolean | null;
	editsRemaining?: string | null;
};
export type Entitie = {
	hashtags?: Array<{
		text?: string | null;
	}> | null;
	userMentions?: Array<{
		handle?: string | null;
		displayName?: string | null;
		platformUserId?: string | null;
	}> | null;
	urls?: Array<{
		url?: string | null;
		displayUrl?: string | null;
		expandedUrl?: string | null;
	}> | null;
	symbols?: Array<{
		text?: string | null;
	}> | null;
};
export type Label = {
	question?: boolean | null;
	complaint?: boolean | null;
	purchaseIntent?: boolean | null;
	sponsored?: boolean | null;
	sentiment?: 'positive' | 'neutral' | 'negative' | (string & {}) | null;
};
export type Media = {
	type?: 'photo' | (string & {}) | null;
	id?: string | null;
	url?: string | null;
	displayUrl?: string | null;
	expandedUrl?: string | null;
	mediaUrlHttps?: string | null;
	sizes?: Size | null;
	originalInfo?: {
		width?: number | null;
		height?: number | null;
	} | null;
	altText?: string | null;
	videoInfo?: VideoInfo | null;
};
export type Media2 = {
	type?: 'video' | 'animated_gif' | (string & {}) | null;
	id?: string | null;
	url?: string | null;
	displayUrl?: string | null;
	expandedUrl?: string | null;
	mediaUrlHttps?: string | null;
	sizes?: Size | null;
	originalInfo?: {
		width?: number | null;
		height?: number | null;
	} | null;
	variants?: Array<{
		contentType?: string | null;
		url?: string | null;
		bitrate?: number | null;
	}> | null;
	durationMs?: number | null;
	aspectRatio?: Array<number> | null;
	altText?: string | null;
	videoInfo?: VideoInfo | null;
};
export type Media3 = {
	url?: string | null;
	type?: 'photo' | 'video' | 'animated_gif' | (string & {}) | null;
	thumbnailUrl?: string | null;
	contentType?: string | null;
	bitrate?: number | null;
	width?: number | null;
	height?: number | null;
	id?: string | null;
	altText?: string | null;
	durationMs?: number | null;
};
export type Metric = {
	availableFields?: Array<
		| 'followers'
		| 'following'
		| 'tweets'
		| 'favourites'
		| 'listedCount'
		| 'mediaCount'
		| 'fastFollowersCount'
		| (string & {})
	> | null;
	followers?: number | null;
	following?: number | null;
	tweets?: number | null;
	favourites?: number | null;
	listedCount?: number | null;
	mediaCount?: number | null;
	fastFollowersCount?: number | null;
};
export type Metric2 = {
	availableFields?: Array<
		| 'views'
		| 'favorites'
		| 'retweets'
		| 'replies'
		| 'bookmarks'
		| 'quotes'
		| (string & {})
	> | null;
	views?: number | null;
	favorites?: number | null;
	retweets?: number | null;
	replies?: number | null;
	bookmarks?: number | null;
	quotes?: number | null;
};
export type Metric3 = {
	availableFields?: Array<
		| 'likes'
		| 'retweets'
		| 'replies'
		| 'quotes'
		| 'views'
		| 'bookmarkCount'
		| (string & {})
	> | null;
	likes?: number | null;
	retweets?: number | null;
	replies?: number | null;
	quotes?: number | null;
	views?: number | null;
	bookmarkCount?: number | null;
};
export type Owner = {
	id?: string | null;
	handle?: string | null;
	displayName?: string | null;
	description?: string | null;
	avatarUrl?: string | null;
	bannerUrl?: string | null;
	location?: string | null;
	website?: string | null;
	verified?: boolean | null;
	isBlueVerified?: boolean | null;
	isProtected?: boolean | null;
	followerCount?: number | null;
	followingCount?: number | null;
	tweetCount?: number | null;
	listedCount?: number | null;
	createdAt?: string | null;
	profileUrl?: string | null;
	profileImageShape?: string | null;
	verifiedType?: string | null;
	pinnedTweetIds?: Array<string> | null;
	professional?: Professional | null;
	withheldInCountries?: Array<string> | null;
	favoritesCount?: number | null;
	mediaCount?: number | null;
	affiliateLabel?: AffiliateLabel | null;
};
export type Page = {
	hasMore?: boolean | null;
	nextCursor?: string | null;
};
export type Page2 = {
	nextCursor?: string | null;
	hasMore?: boolean | null;
};
export type People = {
	platformUserId?: string | null;
	handle?: string | null;
	displayName?: string | null;
	bio?: string | null;
	avatarUrl?: string | null;
	bannerUrl?: string | null;
	verified?: boolean | null;
	blueVerified?: boolean | null;
	privateAccount?: boolean | null;
	profileUrl?: string | null;
	website?: string | null;
	location?: string | null;
	accountCreatedAt?: string | null;
	metrics?: Metric | null;
	profileImageShape?: string | null;
	verifiedType?: string | null;
	pinnedTweetIds?: Array<string> | null;
	professional?: Professional | null;
	affiliateLabel?: AffiliateLabel | null;
	withheldInCountries?: Array<string> | null;
	favoritesCount?: number | null;
	mediaCount?: number | null;
};
export type Place = {
	id?: string | null;
	name?: string | null;
	fullName?: string | null;
	country?: string | null;
	countryCode?: string | null;
	placeType?: string | null;
};
export type Poll = {
	id?: string | null;
	options?: Array<{
		id?: string | null;
		label?: string | null;
		voteCount?: number | null;
		percentage?: number | null;
	}> | null;
	endDatetime?: string | null;
	durationMinutes?: number | null;
	votingStatus?: string | null;
	totalVotes?: number | null;
	isFinalized?: boolean | null;
};
export type Professional = {
	type?: string | null;
	category?: Array<{
		id?: number | null;
		name?: string | null;
		icon_name?: string | null;
	}> | null;
	restId?: string | null;
};
export type Profile = {
	platform?: 'twitter' | (string & {}) | null;
	handle?: string | null;
	displayName?: string | null;
	bio?: string | null;
	avatarUrl?: string | null;
	bannerUrl?: string | null;
	verified?: boolean | null;
	blueVerified?: boolean | null;
	profileUrl?: string | null;
	privateAccount?: boolean | null;
	platformUserId?: string | null;
	accountCreatedAt?: string | null;
	location?: string | null;
	website?: string | null;
	pinnedTweetId?: string | null;
	verificationInfo?: VerificationInfo | null;
	tipJar?: TipJar | null;
	highlights?: {
		canHighlightTweets?: boolean | null;
		highlightedTweetCount?: number | null;
	} | null;
	businessAccount?: {
		affiliatesCount?: number | null;
	} | null;
	creatorSubscriptionsCount?: number | null;
	affiliateLabel?: AffiliateLabel | null;
	isBlueVerified?: boolean | null;
	verifiedType?: string | null;
	pinnedTweetIds?: Array<string> | null;
	favoritesCount?: number | null;
	createdAt?: string | null;
	professional?: Professional | null;
	withheldInCountries?: Array<string> | null;
	profileImageShape?: string | null;
	verifiedSince?: string | null;
	possiblySensitive?: boolean | null;
	profileInterstitialType?: string | null;
	hasHiddenSubscriptions?: boolean | null;
	hasGraduatedAccess?: boolean | null;
	isProfileTranslatable?: boolean | null;
	hasCustomTimelines?: boolean | null;
	isTranslator?: boolean | null;
	defaultProfile?: boolean | null;
	defaultProfileImage?: boolean | null;
};
export type Profile2 = {
	platform?: 'twitter' | (string & {}) | null;
	handle?: string | null;
	displayName?: string | null;
	bio?: string | null;
	location?: string | null;
	avatarUrl?: string | null;
	bannerUrl?: string | null;
	verified?: boolean | null;
	blueVerified?: boolean | null;
	profileUrl?: string | null;
	platformUserId?: string | null;
};
export type QuotedTweet = {
	id?: string | null;
	url?: string | null;
	conversationId?: string | null;
	createdAt?: string | null;
	language?: string | null;
	text?: string | null;
	isLongForm?: boolean | null;
	displayTextRange?: Array<number> | null;
	author?: Author | null;
	metrics?: Metric2 | null;
	media?: Array<Media | Media2> | null;
	entities?: Entitie | null;
	isReply?: boolean | null;
	inReplyToTweetId?: string | null;
	inReplyToUserId?: string | null;
	inReplyToScreenName?: string | null;
	isQuote?: boolean | null;
	quotedTweetId?: string | null;
	isRetweet?: boolean | null;
	retweetedTweetId?: string | null;
	possiblySensitive?: boolean | null;
	editInfo?: EditInfo | null;
	source?: string | null;
	sourceUrl?: string | null;
	communityId?: string | null;
	hasAIGeneratedMedia?: boolean | null;
	isPaidPromotion?: boolean | null;
	isTranslatable?: boolean | null;
	hasBirdwatchNotes?: boolean | null;
	card?: Card | null;
	poll?: Poll | null;
	article?: Article | null;
	place?: Place | null;
	communityNote?: CommunityNote | null;
	isEdited?: boolean | null;
};
export type QuotedTweet2 = {
	id?: string | null;
	url?: string | null;
	conversationId?: string | null;
	createdAt?: string | null;
	createdAtUnix?: number | null;
	language?: string | null;
	text?: string | null;
	isLongForm?: boolean | null;
	displayTextRange?: Array<number> | null;
	author?: Author | null;
	metrics?: Metric2 | null;
	media?: Array<Media | Media2> | null;
	entities?: Entitie | null;
	isReply?: boolean | null;
	inReplyToTweetId?: string | null;
	inReplyToUserId?: string | null;
	inReplyToScreenName?: string | null;
	isQuote?: boolean | null;
	quotedTweetId?: string | null;
	isRetweet?: boolean | null;
	retweetedTweetId?: string | null;
	possiblySensitive?: boolean | null;
	editInfo?: EditInfo | null;
	source?: string | null;
	sourceUrl?: string | null;
	communityId?: string | null;
	hasAIGeneratedMedia?: boolean | null;
	isPaidPromotion?: boolean | null;
	isTranslatable?: boolean | null;
	hasBirdwatchNotes?: boolean | null;
	card?: Card | null;
	poll?: Poll | null;
	article?: Article | null;
	place?: Place | null;
	communityNote?: CommunityNote | null;
	isEdited?: boolean | null;
};
export type QuotedTweet3 = {
	id?: string | null;
	url?: string | null;
	text?: string | null;
	createdAt?: string | null;
	createdAtUnix?: number | null;
	createdAtLabel?: string | null;
	language?: string | null;
	conversationId?: string | null;
	inReplyToStatusId?: string | null;
	inReplyToUserId?: string | null;
	inReplyToScreenName?: string | null;
	quotedStatusId?: string | null;
	retweetTweetId?: string | null;
	author?: Author2 | null;
	metrics?: Metric3 | null;
	media?: Array<Media3> | null;
	expandedUrl?: string | null;
	isRetweet?: boolean | null;
	isReply?: boolean | null;
	isQuote?: boolean | null;
	source?: string | null;
	communityId?: string | null;
	hasAIGeneratedMedia?: boolean | null;
	isPaidPromotion?: boolean | null;
	isTranslatable?: boolean | null;
	hasBirdwatchNotes?: boolean | null;
	possiblySensitive?: boolean | null;
	entities?: Entitie | null;
	editInfo?: EditInfo | null;
	card?: Card | null;
	poll?: Poll | null;
	article?: Article | null;
	place?: Place | null;
	communityNote?: CommunityNote | null;
	isEdited?: boolean | null;
};
export type Replie = {
	id?: string | null;
	url?: string | null;
	text?: string | null;
	createdAt?: string | null;
	createdAtUnix?: number | null;
	createdAtLabel?: string | null;
	language?: string | null;
	conversationId?: string | null;
	inReplyToStatusId?: string | null;
	inReplyToUserId?: string | null;
	inReplyToScreenName?: string | null;
	quotedStatusId?: string | null;
	retweetTweetId?: string | null;
	author?: Author2 | null;
	metrics?: Metric3 | null;
	media?: Array<Media3> | null;
	expandedUrl?: string | null;
	isRetweet?: boolean | null;
	isReply?: boolean | null;
	isQuote?: boolean | null;
	source?: string | null;
	communityId?: string | null;
	hasAIGeneratedMedia?: boolean | null;
	isPaidPromotion?: boolean | null;
	isTranslatable?: boolean | null;
	hasBirdwatchNotes?: boolean | null;
	possiblySensitive?: boolean | null;
	entities?: Entitie | null;
	editInfo?: EditInfo | null;
	card?: Card | null;
	poll?: Poll | null;
	article?: Article | null;
	place?: Place | null;
	communityNote?: CommunityNote | null;
	isEdited?: boolean | null;
	quotedTweet?: QuotedTweet3 | null;
	retweetedTweet?: RetweetedTweet | null;
};
export type RetweetedTweet = {
	id?: string | null;
	url?: string | null;
	text?: string | null;
	createdAt?: string | null;
	createdAtUnix?: number | null;
	createdAtLabel?: string | null;
	language?: string | null;
	conversationId?: string | null;
	inReplyToStatusId?: string | null;
	inReplyToUserId?: string | null;
	inReplyToScreenName?: string | null;
	quotedStatusId?: string | null;
	retweetTweetId?: string | null;
	author?: Author2 | null;
	metrics?: Metric3 | null;
	media?: Array<Media3> | null;
	expandedUrl?: string | null;
	isRetweet?: boolean | null;
	isReply?: boolean | null;
	isQuote?: boolean | null;
	source?: string | null;
	communityId?: string | null;
	hasAIGeneratedMedia?: boolean | null;
	isPaidPromotion?: boolean | null;
	isTranslatable?: boolean | null;
	hasBirdwatchNotes?: boolean | null;
	possiblySensitive?: boolean | null;
	entities?: Entitie | null;
	editInfo?: EditInfo | null;
	card?: Card | null;
	poll?: Poll | null;
	article?: Article | null;
	place?: Place | null;
	communityNote?: CommunityNote | null;
	isEdited?: boolean | null;
	quotedTweet?: QuotedTweet3 | null;
};
export type Size = {
	thumb?: {
		h?: number | null;
		w?: number | null;
		resize?: string | null;
	} | null;
	small?: {
		h?: number | null;
		w?: number | null;
		resize?: string | null;
	} | null;
	medium?: {
		h?: number | null;
		w?: number | null;
		resize?: string | null;
	} | null;
	large?: {
		h?: number | null;
		w?: number | null;
		resize?: string | null;
	} | null;
};
export type TipJar = {
	isEnabled?: boolean | null;
	handles?: {
		bandcamp?: string | null;
		bitcoin?: string | null;
		cashApp?: string | null;
		ethereum?: string | null;
		goFundMe?: string | null;
		patreon?: string | null;
		payPal?: string | null;
		venmo?: string | null;
	} | null;
};
export type Tweet = {
	id?: string | null;
	url?: string | null;
	text?: string | null;
	createdAt?: string | null;
	createdAtLabel?: string | null;
	language?: string | null;
	conversationId?: string | null;
	inReplyToStatusId?: string | null;
	inReplyToUserId?: string | null;
	inReplyToScreenName?: string | null;
	quotedStatusId?: string | null;
	retweetTweetId?: string | null;
	author?: Author2 | null;
	metrics?: Metric3 | null;
	media?: Array<Media3> | null;
	expandedUrl?: string | null;
	isRetweet?: boolean | null;
	isReply?: boolean | null;
	isQuote?: boolean | null;
	source?: string | null;
	communityId?: string | null;
	hasAIGeneratedMedia?: boolean | null;
	isPaidPromotion?: boolean | null;
	isTranslatable?: boolean | null;
	hasBirdwatchNotes?: boolean | null;
	possiblySensitive?: boolean | null;
	entities?: Entitie | null;
	editInfo?: EditInfo | null;
	card?: Card | null;
	poll?: Poll | null;
	article?: Article | null;
	place?: Place | null;
	communityNote?: CommunityNote | null;
	isEdited?: boolean | null;
	quotedTweet?: QuotedTweet3 | null;
	retweetedTweet?: RetweetedTweet | null;
	labels?: Label | null;
};
export type Tweet2 = {
	id?: string | null;
	url?: string | null;
	conversationId?: string | null;
	createdAt?: string | null;
	language?: string | null;
	text?: string | null;
	isLongForm?: boolean | null;
	displayTextRange?: Array<number> | null;
	metrics?: Metric2 | null;
	media?: Array<Media | Media2> | null;
	entities?: Entitie | null;
	isReply?: boolean | null;
	inReplyToTweetId?: string | null;
	inReplyToUserId?: string | null;
	inReplyToScreenName?: string | null;
	isQuote?: boolean | null;
	quotedTweetId?: string | null;
	isRetweet?: boolean | null;
	retweetedTweetId?: string | null;
	possiblySensitive?: boolean | null;
	editInfo?: EditInfo | null;
	source?: string | null;
	sourceUrl?: string | null;
	communityId?: string | null;
	hasAIGeneratedMedia?: boolean | null;
	isPaidPromotion?: boolean | null;
	isTranslatable?: boolean | null;
	hasBirdwatchNotes?: boolean | null;
	card?: Card | null;
	poll?: Poll | null;
	article?: Article | null;
	place?: Place | null;
	communityNote?: CommunityNote | null;
	isEdited?: boolean | null;
	quotedTweet?: QuotedTweet | null;
	retweetedTweet?: {
		id?: string | null;
		url?: string | null;
		conversationId?: string | null;
		createdAt?: string | null;
		createdAtUnix?: number | null;
		language?: string | null;
		text?: string | null;
		isLongForm?: boolean | null;
		displayTextRange?: Array<number> | null;
		author?: Author | null;
		metrics?: Metric2 | null;
		media?: Array<Media | Media2> | null;
		entities?: Entitie | null;
		isReply?: boolean | null;
		inReplyToTweetId?: string | null;
		inReplyToUserId?: string | null;
		inReplyToScreenName?: string | null;
		isQuote?: boolean | null;
		quotedTweetId?: string | null;
		isRetweet?: boolean | null;
		retweetedTweetId?: string | null;
		possiblySensitive?: boolean | null;
		editInfo?: EditInfo | null;
		source?: string | null;
		sourceUrl?: string | null;
		communityId?: string | null;
		hasAIGeneratedMedia?: boolean | null;
		isPaidPromotion?: boolean | null;
		isTranslatable?: boolean | null;
		hasBirdwatchNotes?: boolean | null;
		card?: Card | null;
		poll?: Poll | null;
		article?: Article | null;
		place?: Place | null;
		communityNote?: CommunityNote | null;
		isEdited?: boolean | null;
		quotedTweet?: QuotedTweet2 | null;
	} | null;
	type?: string | null;
	replyTo?: {
		tweetId?: string | null;
		userId?: string | null;
		username?: string | null;
	} | null;
};
export type Tweet3 = {
	id?: string | null;
	url?: string | null;
	text?: string | null;
	createdAt?: string | null;
	createdAtLabel?: string | null;
	language?: string | null;
	conversationId?: string | null;
	inReplyToStatusId?: string | null;
	inReplyToUserId?: string | null;
	inReplyToScreenName?: string | null;
	quotedStatusId?: string | null;
	retweetTweetId?: string | null;
	author?: Author2 | null;
	metrics?: Metric3 | null;
	media?: Array<Media3> | null;
	expandedUrl?: string | null;
	isRetweet?: boolean | null;
	isReply?: boolean | null;
	isQuote?: boolean | null;
	source?: string | null;
	communityId?: string | null;
	hasAIGeneratedMedia?: boolean | null;
	isPaidPromotion?: boolean | null;
	isTranslatable?: boolean | null;
	hasBirdwatchNotes?: boolean | null;
	possiblySensitive?: boolean | null;
	entities?: Entitie | null;
	editInfo?: EditInfo | null;
	card?: Card | null;
	poll?: Poll | null;
	article?: Article | null;
	place?: Place | null;
	communityNote?: CommunityNote | null;
	isEdited?: boolean | null;
	quotedTweet?: QuotedTweet3 | null;
	retweetedTweet?: RetweetedTweet | null;
};
export type VerificationInfo = {
	isIdentityVerified?: boolean | null;
	verifiedSinceMsec?: string | null;
	reason?: {
		text?: string | null;
	} | null;
};
export type VideoInfo = {
	variants?: Array<{
		bitrate?: number | null;
		url?: string | null;
	}> | null;
};
export type TwitterInputs = {
	'twitter.getCommunity': {
		url: string;
	};
	'twitter.getCommunityTweets': {
		url: string;
		cursor?: string;
		sortBy?: 'relevance' | 'recency';
		labels?: boolean;
	};
	'twitter.getFriendship': {
		source: string;
		target: string;
		by?: 'id' | 'handle';
	};
	'twitter.getList': {
		url: string;
	};
	'twitter.getProfile': {
		handle: string;
		by?: 'id' | 'handle';
	};
	'twitter.getProfileAbout': {
		handle: string;
		by?: 'id' | 'handle';
	};
	'twitter.getProfileTweets': {
		handle: string;
		limit?: number;
		cursor?: string;
		includeReplies?: boolean;
		includePinned?: boolean;
		by?: 'id' | 'handle';
		labels?: boolean;
	};
	'twitter.getProfilesBatch': {
		handle?: (Array<string> | null) | string;
		id?: Array<string | number> | string;
	};
	'twitter.getSpace': {
		url: string;
	};
	'twitter.getSpaceStream': {
		url: string;
	};
	'twitter.getTweet': {
		url: string;
		trim?: boolean;
	};
	'twitter.getTweetTranscript': {
		url: string;
		allowLongTranscription?: boolean;
	};
	'twitter.getTweetsBatch': {
		url: Array<string> | string;
	};
	'twitter.listCommunityMembers': {
		url: string;
		cursor?: string;
	};
	'twitter.listListFollowers': {
		url: string;
		cursor?: string;
	};
	'twitter.listListMembers': {
		url: string;
		cursor?: string;
	};
	'twitter.listListTweets': {
		url: string;
		cursor?: string;
		labels?: boolean;
	};
	'twitter.listProfileFollowerIds': {
		handle: string;
		limit?: number;
		cursor?: string;
		by?: 'id' | 'handle';
	};
	'twitter.listProfileFollowers': {
		handle: string;
		by?: 'id' | 'handle';
		cursor?: string;
	};
	'twitter.listProfileFollowing': {
		handle: string;
		by?: 'id' | 'handle';
		cursor?: string;
	};
	'twitter.listProfileFollowingIds': {
		handle: string;
		limit?: number;
		cursor?: string;
		by?: 'id' | 'handle';
	};
	'twitter.listProfileMedia': {
		handle: string;
		type: 'photos' | 'videos';
		limit?: number;
		cursor?: string;
		by?: 'id' | 'handle';
	};
	'twitter.listProfileSubscriptions': {
		handle: string;
		by?: 'id' | 'handle';
		cursor?: string;
	};
	'twitter.listProfileVerifiedFollowers': {
		handle: string;
		by?: 'id' | 'handle';
		cursor?: string;
	};
	'twitter.listTweetQuotes': {
		url: string;
		cursor?: string;
		labels?: boolean;
	};
	'twitter.listTweetReplies': {
		url: string;
		cursor?: string;
		sortBy?: 'relevance' | 'recency' | 'likes';
		labels?: boolean;
	};
	'twitter.listTweetRetweeters': {
		url: string;
		cursor?: string;
	};
	'twitter.search': {
		query: string;
		section?: 'top' | 'latest' | 'people' | 'photos' | 'videos';
		limit?: number;
		cursor?: string;
		labels?: boolean;
	};
	'twitter.searchCommunities': {
		query: string;
		cursor?: string;
	};
	'twitter.searchHashtags': {
		hashtag: string;
		section?: 'top' | 'latest' | 'people' | 'photos' | 'videos';
		limit?: number;
		cursor?: string;
	};
};
export type TwitterOutputs = {
	'twitter.getCommunity': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		community?: {
			platform?: 'twitter' | (string & {}) | null;
			id?: string | null;
			url?: string | null;
			name?: string | null;
			description?: string | null;
			createdAt?: string | null;
			memberCount?: number | null;
			isNsfw?: boolean | null;
			joinPolicy?: 'open' | 'restricted' | (string & {}) | null;
			primaryTopic?: string | null;
			bannerImageUrl?: string | null;
			creator?: {
				handle?: string | null;
				verified?: boolean | null;
				blueVerified?: boolean | null;
			} | null;
			rules?: Array<{
				id?: string | null;
				name?: string | null;
				description?: string | null;
				order?: number | null;
				createdAt?: string | null;
			}> | null;
			memberFacepileAvatarUrls?: Array<string> | null;
			trendingHashtags?: Array<string> | null;
			avatarUrl?: string | null;
			moderatorCount?: number | null;
			adminCount?: number | null;
			pinnedTweetId?: string | null;
			isMember?: boolean | null;
			isModerator?: boolean | null;
			isAdmin?: boolean | null;
			isBanned?: boolean | null;
			canPost?: boolean | null;
			joinRequestsEnabled?: boolean | null;
		} | null;
	}>;
	'twitter.getCommunityTweets': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		tweets?: Array<{
			id?: string | null;
			url?: string | null;
			conversationId?: string | null;
			createdAt?: string | null;
			language?: string | null;
			text?: string | null;
			isLongForm?: boolean | null;
			displayTextRange?: Array<number> | null;
			author?: Author | null;
			metrics?: Metric2 | null;
			media?: Array<Media | Media2> | null;
			entities?: Entitie | null;
			isReply?: boolean | null;
			inReplyToTweetId?: string | null;
			inReplyToUserId?: string | null;
			inReplyToScreenName?: string | null;
			isQuote?: boolean | null;
			quotedTweetId?: string | null;
			isRetweet?: boolean | null;
			retweetedTweetId?: string | null;
			possiblySensitive?: boolean | null;
			editInfo?: EditInfo | null;
			source?: string | null;
			sourceUrl?: string | null;
			communityId?: string | null;
			hasAIGeneratedMedia?: boolean | null;
			isPaidPromotion?: boolean | null;
			isTranslatable?: boolean | null;
			hasBirdwatchNotes?: boolean | null;
			card?: Card | null;
			poll?: Poll | null;
			article?: Article | null;
			place?: Place | null;
			communityNote?: CommunityNote | null;
			isEdited?: boolean | null;
			quotedTweet?: QuotedTweet | null;
			retweetedTweet?: {
				id?: string | null;
				url?: string | null;
				conversationId?: string | null;
				createdAt?: string | null;
				language?: string | null;
				text?: string | null;
				isLongForm?: boolean | null;
				displayTextRange?: Array<number> | null;
				author?: Author | null;
				metrics?: Metric2 | null;
				media?: Array<Media | Media2> | null;
				entities?: Entitie | null;
				isReply?: boolean | null;
				inReplyToTweetId?: string | null;
				inReplyToUserId?: string | null;
				inReplyToScreenName?: string | null;
				isQuote?: boolean | null;
				quotedTweetId?: string | null;
				isRetweet?: boolean | null;
				retweetedTweetId?: string | null;
				possiblySensitive?: boolean | null;
				editInfo?: EditInfo | null;
				source?: string | null;
				sourceUrl?: string | null;
				communityId?: string | null;
				hasAIGeneratedMedia?: boolean | null;
				isPaidPromotion?: boolean | null;
				isTranslatable?: boolean | null;
				hasBirdwatchNotes?: boolean | null;
				card?: Card | null;
				poll?: Poll | null;
				article?: Article | null;
				place?: Place | null;
				communityNote?: CommunityNote | null;
				isEdited?: boolean | null;
				quotedTweet?: QuotedTweet2 | null;
			} | null;
			labels?: Label | null;
		}> | null;
		page?: Page | null;
	}>;
	'twitter.getFriendship': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		source?: {
			id?: string | null;
			handle?: string | null;
		} | null;
		target?: {
			id?: string | null;
			handle?: string | null;
		} | null;
		following?: boolean | null;
		followedBy?: boolean | null;
		canDm?: boolean | null;
		blocking?: boolean | null;
		blockedBy?: boolean | null;
		muting?: boolean | null;
		notificationsEnabled?: boolean | null;
		followRequestSent?: boolean | null;
		followRequestReceived?: boolean | null;
		wantRetweets?: boolean | null;
		markedSpam?: boolean | null;
		allReplies?: boolean | null;
		canMediaTag?: boolean | null;
	}>;
	'twitter.getList': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'private' | (string & {}) | null;
		list?: {
			id?: string | null;
			name?: string | null;
			description?: string | null;
			isPrivate?: boolean | null;
			url?: string | null;
			bannerUrl?: string | null;
			memberCount?: number | null;
			subscriberCount?: number | null;
			createdAt?: string | null;
			owner?: Owner | null;
			slug?: string | null;
			uri?: string | null;
			facepileUrls?: Array<string> | null;
			defaultBannerMedia?: unknown;
		} | null;
	}>;
	'twitter.getProfile': SocialfetchResult<{
		lookupStatus?: 'found' | 'private' | 'not_found' | (string & {}) | null;
		profile?: Profile | null;
		metrics?: Metric | null;
	}>;
	'twitter.getProfileAbout': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		about?: {
			id?: string | null;
			username?: string | null;
			name?: string | null;
			createdAt?: string | null;
			accountCreatedAt?: string | null;
			verified?: boolean | null;
			isBlueVerified?: boolean | null;
			isProtected?: boolean | null;
			avatarUrl?: string | null;
			profileImageShape?: string | null;
			verifiedSince?: string | null;
			affiliate?: {
				username?: string | null;
				description?: string | null;
				badgeUrl?: string | null;
			} | null;
			aboutProfile?: {
				accountBasedIn?: string | null;
				locationAccurate?: boolean | null;
				learnMoreUrl?: string | null;
				affiliateUsername?: string | null;
				source?: string | null;
				usernameChanges?: {
					count?: number | null;
					lastChangedAt?: string | null;
				} | null;
			} | null;
		} | null;
	}>;
	'twitter.getProfileTweets': SocialfetchResult<{
		lookupStatus?: 'found' | 'private' | 'not_found' | (string & {}) | null;
		collectionQuality?: CollectionQuality | null;
		profile?: Profile2 | null;
		tweets?: Array<Tweet> | null;
		page?: Page2 | null;
	}>;
	'twitter.getProfilesBatch': SocialfetchResult<{
		results?: Array<{
			input?: string | null;
			kind?: 'handle' | 'id' | (string & {}) | null;
			lookupStatus?: 'found' | 'private' | 'not_found' | (string & {}) | null;
			profile?: Profile | null;
			metrics?: Metric | null;
		}> | null;
		summary?: {
			requested?: number | null;
			found?: number | null;
			notFound?: number | null;
			private?: number | null;
		} | null;
	}>;
	'twitter.getSpace': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		space?: {
			id?: string | null;
			title?: string | null;
			state?:
				| 'running'
				| 'ended'
				| 'scheduled'
				| 'canceled'
				| 'unknown'
				| (string & {})
				| null;
			url?: string | null;
			mediaKey?: string | null;
			createdAt?: string | null;
			scheduledStart?: string | null;
			startedAt?: string | null;
			endedAt?: string | null;
			updatedAt?: string | null;
			creator?: Owner | null;
			totalLiveListeners?: number | null;
			totalReplayWatched?: number | null;
			participants?: {
				admins?: Array<Admin> | null;
				speakers?: Array<Admin> | null;
				listeners?: Array<Admin> | null;
				total?: number | null;
			} | null;
			isAvailableForReplay?: boolean | null;
			topics?: Array<{
				id?: string | null;
				name?: string | null;
			}> | null;
			tweetId?: string | null;
			isAvailableForClipping?: boolean | null;
			contentType?: string | null;
			narrowCastSpaceType?: number | null;
			conversationControls?: number | null;
			disallowJoin?: boolean | null;
			isLocked?: boolean | null;
			isMuted?: boolean | null;
			isEmployeeOnly?: boolean | null;
			noIncognito?: boolean | null;
			maxGuestSessions?: number | null;
			maxAdminCapacity?: number | null;
			mentionedUserIds?: Array<string> | null;
		} | null;
	}>;
	'twitter.getSpaceStream': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'unavailable' | (string & {}) | null;
		stream?: {
			hlsUrl?: string | null;
			status?: string | null;
			streamType?: string | null;
			shareUrl?: string | null;
			spaceId?: string | null;
			spaceState?:
				| 'running'
				| 'ended'
				| 'scheduled'
				| 'canceled'
				| 'unknown'
				| (string & {})
				| null;
		} | null;
	}>;
	'twitter.getTweet': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		author?: {
			profile?: Profile | null;
			metrics?: Metric | null;
		} | null;
		tweet?: Tweet2 | null;
		replies?: Array<Replie> | null;
		repliesPage?: Page2 | null;
	}>;
	'twitter.getTweetTranscript': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'lookup_failed'
			| (string & {})
			| null;
		tweet?: {
			url?: string | null;
		} | null;
		transcript?: string | null;
	}>;
	'twitter.getTweetsBatch': SocialfetchResult<{
		results?: Array<{
			input?: string | null;
			tweetId?: string | null;
			lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
			tweet?: Tweet2 | null;
			author?: {
				profile?: {
					platform?: 'twitter' | (string & {}) | null;
					handle?: string | null;
					displayName?: string | null;
					bio?: string | null;
					avatarUrl?: string | null;
					bannerUrl?: string | null;
					verified?: boolean | null;
					blueVerified?: boolean | null;
					profileUrl?: string | null;
					privateAccount?: boolean | null;
					platformUserId?: string | null;
					accountCreatedAt?: string | null;
					accountCreatedAtUnix?: number | null;
					location?: string | null;
					website?: string | null;
					pinnedTweetId?: string | null;
					verificationInfo?: VerificationInfo | null;
					tipJar?: TipJar | null;
					highlights?: {
						canHighlightTweets?: boolean | null;
						highlightedTweetCount?: number | null;
					} | null;
					businessAccount?: {
						affiliatesCount?: number | null;
					} | null;
					creatorSubscriptionsCount?: number | null;
					affiliateLabel?: AffiliateLabel | null;
					isBlueVerified?: boolean | null;
					verifiedType?: string | null;
					pinnedTweetIds?: Array<string> | null;
					favoritesCount?: number | null;
					createdAt?: string | null;
					professional?: Professional | null;
					withheldInCountries?: Array<string> | null;
					profileImageShape?: string | null;
					verifiedSince?: string | null;
					possiblySensitive?: boolean | null;
					profileInterstitialType?: string | null;
					hasHiddenSubscriptions?: boolean | null;
					hasGraduatedAccess?: boolean | null;
					isProfileTranslatable?: boolean | null;
					hasCustomTimelines?: boolean | null;
					isTranslator?: boolean | null;
					defaultProfile?: boolean | null;
					defaultProfileImage?: boolean | null;
				} | null;
				metrics?: Metric | null;
			} | null;
		}> | null;
		summary?: {
			requested?: number | null;
			found?: number | null;
			notFound?: number | null;
		} | null;
	}>;
	'twitter.listCommunityMembers': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		members?: Array<{
			id?: string | null;
			handle?: string | null;
			displayName?: string | null;
			description?: string | null;
			avatarUrl?: string | null;
			bannerUrl?: string | null;
			location?: string | null;
			website?: string | null;
			verified?: boolean | null;
			isBlueVerified?: boolean | null;
			isProtected?: boolean | null;
			followerCount?: number | null;
			followingCount?: number | null;
			tweetCount?: number | null;
			listedCount?: number | null;
			createdAt?: string | null;
			profileUrl?: string | null;
			profileImageShape?: string | null;
			verifiedType?: string | null;
			pinnedTweetIds?: Array<string> | null;
			professional?: Professional | null;
			withheldInCountries?: Array<string> | null;
			favoritesCount?: number | null;
			mediaCount?: number | null;
			affiliateLabel?: AffiliateLabel | null;
			role?:
				| 'member'
				| 'moderator'
				| 'admin'
				| 'unknown'
				| (string & {})
				| null;
			joinedAt?: string | null;
		}> | null;
		page?: Page | null;
	}>;
	'twitter.listListFollowers': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'private' | (string & {}) | null;
		users?: Array<Owner> | null;
		page?: Page | null;
	}>;
	'twitter.listListMembers': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'private' | (string & {}) | null;
		users?: Array<Owner> | null;
		page?: Page | null;
	}>;
	'twitter.listListTweets': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'private' | (string & {}) | null;
		tweets?: Array<Tweet> | null;
		page?: Page | null;
	}>;
	'twitter.listProfileFollowerIds': SocialfetchResult<{
		collectionQuality?: CollectionQuality | null;
		lookupStatus?: 'found' | 'not_found' | 'private' | (string & {}) | null;
		ids?: Array<string> | null;
		page?: Page | null;
	}>;
	'twitter.listProfileFollowers': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'private' | (string & {}) | null;
		users?: Array<Owner> | null;
		page?: Page | null;
	}>;
	'twitter.listProfileFollowing': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'private' | (string & {}) | null;
		users?: Array<Owner> | null;
		page?: Page | null;
	}>;
	'twitter.listProfileFollowingIds': SocialfetchResult<{
		collectionQuality?: CollectionQuality | null;
		lookupStatus?: 'found' | 'not_found' | 'private' | (string & {}) | null;
		ids?: Array<string> | null;
		page?: Page | null;
	}>;
	'twitter.listProfileMedia': SocialfetchResult<{
		lookupStatus?: 'found' | 'private' | 'not_found' | (string & {}) | null;
		collectionQuality?: CollectionQuality | null;
		profile?: Profile2 | null;
		tweets?: Array<Tweet3> | null;
		page?: Page2 | null;
	}>;
	'twitter.listProfileSubscriptions': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'private' | (string & {}) | null;
		users?: Array<Owner> | null;
		page?: Page | null;
	}>;
	'twitter.listProfileVerifiedFollowers': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'private' | (string & {}) | null;
		users?: Array<Owner> | null;
		page?: Page | null;
	}>;
	'twitter.listTweetQuotes': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'private' | (string & {}) | null;
		tweets?: Array<Tweet> | null;
		page?: Page | null;
	}>;
	'twitter.listTweetReplies': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		tweet?: Replie | null;
		replies?: Array<Tweet> | null;
		page?: Page2 | null;
	}>;
	'twitter.listTweetRetweeters': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'private' | (string & {}) | null;
		users?: Array<Owner> | null;
		page?: Page | null;
	}>;
	'twitter.search': SocialfetchResult<{
		tweets?: Array<Tweet> | null;
		people?: Array<People> | null;
		page?: Page2 | null;
	}>;
	'twitter.searchCommunities': SocialfetchResult<{
		communities?: Array<{
			id?: string | null;
			name?: string | null;
			memberCount?: number | null;
			topic?: string | null;
			isNsfw?: boolean | null;
			bannerUrl?: string | null;
			url?: string | null;
			defaultBannerUrl?: string | null;
			membersFacepile?: Array<string> | null;
		}> | null;
		page?: Page | null;
	}>;
	'twitter.searchHashtags': SocialfetchResult<{
		tweets?: Array<Tweet3> | null;
		people?: Array<People> | null;
		page?: Page2 | null;
	}>;
};
