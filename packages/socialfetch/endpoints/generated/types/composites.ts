// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
// `unknown`: Social Fetch's spec leaves these values open, such as scraped page data or the
// parameters of whichever endpoint a job or monitor runs.
export type Account = {
	platform?:
		| 'tiktok'
		| 'instagram'
		| 'youtube'
		| 'x'
		| 'threads'
		| 'twitch'
		| 'bluesky'
		| 'kick'
		| 'snapchat'
		| 'facebook'
		| 'linkedin'
		| 'pinterest'
		| (string & {})
		| null;
	handle?: string | null;
	profileUrl?: string | null;
	foundBy?:
		| 'input'
		| 'profile_link'
		| 'link_page'
		| 'same_handle'
		| (string & {})
		| null;
	via?: {
		kind?: 'account' | 'link_page' | (string & {}) | null;
		platform?: string | null;
		handle?: string | null;
		url?: string | null;
	} | null;
	linksBack?: boolean | null;
	profileStatus?:
		| 'ok'
		| 'not_found'
		| 'failed'
		| 'not_fetched'
		| (string & {})
		| null;
	profile?: {
		displayName?: string | null;
		bio?: string | null;
		avatarUrl?: string | null;
		verified?: boolean | null;
		followers?: number | null;
		following?: number | null;
		posts?: number | null;
	} | null;
};
export type Legs = {
	key?: string | null;
	endpoint?: string | null;
	status?: 'ok' | 'failed' | (string & {}) | null;
	creditsQuoted?: number | null;
	creditsCharged?: number | null;
	errorCode?: string | null;
	ms?: number | null;
};
export type Quote = {
	credits?: number | null;
	legs?: Array<{
		key?: string | null;
		endpoint?: string | null;
		credits?: number | null;
	}> | null;
};
export type Receipt = {
	creditsQuoted?: number | null;
	creditsCharged?: number | null;
	creditsRefunded?: number | null;
	legs?: Array<Legs> | null;
};
export type Tiktok = {
	ok?: boolean | null;
	data?: Record<string, unknown> | null;
	error?: {
		code?: string | null;
		message?: string | null;
	} | null;
};
export type TopComplaint = {
	platform?:
		| 'reddit'
		| 'x'
		| 'youtube'
		| 'tiktok'
		| 'instagram'
		| 'threads'
		| (string & {})
		| null;
	url?: string | null;
	author?: string | null;
	createdAt?: string | null;
	text?: string | null;
	interactions?: number | null;
};
export type CompositesInputs = {
	'composites.getComments': {
		url: string;
		cursor?: string;
		includeReplies?: boolean;
		dryRun?: boolean;
		maxCredits?: number;
		labels?: boolean;
	};
	'composites.getCreatorCard': {
		url?: string;
		platform?:
			| 'tiktok'
			| 'instagram'
			| 'youtube'
			| 'x'
			| 'threads'
			| 'twitch'
			| 'bluesky'
			| 'kick'
			| 'snapchat';
		handle?: string;
		dryRun?: boolean;
		maxCredits?: number;
	};
	'composites.getProfileEverywhere': {
		handle: string;
		platforms?: Array<'tiktok' | 'instagram' | 'youtube'> | string;
		dryRun?: boolean;
		maxCredits?: number;
	};
	'composites.searchBrandMentions': {
		brand: string;
		handles?: Array<string> | string;
		domain?: string;
		days?: number;
		platforms?:
			| Array<'reddit' | 'x' | 'youtube' | 'tiktok' | 'instagram' | 'threads'>
			| string;
		dryRun?: boolean;
		maxCredits?: number;
	};
	'composites.searchCreators': {
		topic: string;
		country?: string;
		platforms?: Array<'tiktok' | 'instagram' | 'youtube'> | string;
		minFollowers?: number;
		maxFollowers?: number;
		minMedianViews?: number;
		limit?: number;
		cursor?: string;
		dryRun?: boolean;
		maxCredits?: number;
	};
	'composites.vetCreator': {
		url?: string;
		platform?: 'tiktok' | 'instagram' | 'youtube';
		handle?: string;
		dryRun?: boolean;
		maxCredits?: number;
	};
};
export type CompositesOutputs = {
	'composites.getComments': SocialfetchResult<{
		url?: string | null;
		platform?:
			| 'tiktok'
			| 'instagram'
			| 'youtube'
			| 'reddit'
			| 'x'
			| 'facebook'
			| (string & {})
			| null;
		includeReplies?: boolean | null;
		dryRun?: boolean | null;
		quote?: Quote | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null | null;
		totalComments?: number | null;
		comments?: Array<{
			id?: string | null;
			platform?:
				| 'tiktok'
				| 'instagram'
				| 'youtube'
				| 'reddit'
				| 'x'
				| 'facebook'
				| (string & {})
				| null;
			parentId?: string | null;
			text?: string | null;
			author?: {
				id?: string | null;
				handle?: string | null;
				displayName?: string | null;
				avatarUrl?: string | null;
			} | null;
			likes?: number | null;
			replyCount?: number | null;
			createdAt?: string | null;
			url?: string | null;
			labels?: {
				question?: boolean | null;
				complaint?: boolean | null;
				purchaseIntent?: boolean | null;
				sponsored?: boolean | null;
				sentiment?: 'positive' | 'neutral' | 'negative' | (string & {}) | null;
			} | null;
		}> | null;
		errors?: Array<{
			parentId?: string | null;
			code?: string | null;
			message?: string | null;
			willRetry?: boolean | null;
		}> | null;
		page?: {
			nextCursor?: string | null;
			hasMore?: boolean | null;
		} | null;
		receipt?: Receipt | null;
	}>;
	'composites.getCreatorCard': SocialfetchResult<{
		input?: {
			platform?:
				| 'tiktok'
				| 'instagram'
				| 'youtube'
				| 'x'
				| 'threads'
				| 'twitch'
				| 'bluesky'
				| 'kick'
				| 'snapchat'
				| (string & {})
				| null;
			handle?: string | null;
		} | null;
		dryRun?: boolean | null;
		quote?: {
			credits?: number | null;
		} | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null | null;
		accounts?: Array<Account> | null;
		alsoLinked?: Array<Account> | null;
		linkPages?: Array<{
			site?:
				| 'linktree'
				| 'linkme'
				| 'komi'
				| 'pillar'
				| 'lnk_bio'
				| 'stan_store'
				| (string & {})
				| null;
			handle?: string | null;
			url?: string | null;
			read?: boolean | null;
			foundOn?: {
				platform?: string | null;
				handle?: string | null;
			} | null;
		}> | null;
		receipt?: {
			creditsQuoted?: number | null;
			creditsCharged?: number | null;
			creditsRefunded?: number | null;
			legs?: Array<Legs> | null;
		} | null;
	}>;
	'composites.getProfileEverywhere': SocialfetchResult<{
		handle?: string | null;
		dryRun?: boolean | null;
		quote?: Quote | null;
		profiles?: {
			tiktok?: Tiktok | null;
			instagram?: Tiktok | null;
			youtube?: Tiktok | null;
		} | null;
		receipt?: Receipt | null;
	}>;
	'composites.searchBrandMentions': SocialfetchResult<{
		input?: {
			brand?: string | null;
			handles?: Array<string> | null;
			domain?: string | null;
			days?: number | null;
			platforms?: Array<
				| 'reddit'
				| 'x'
				| 'youtube'
				| 'tiktok'
				| 'instagram'
				| 'threads'
				| (string & {})
			> | null;
		} | null;
		dryRun?: boolean | null;
		quote?: {
			credits?: number | null;
		} | null;
		window?: {
			from?: string | null;
			to?: string | null;
		} | null;
		platforms?: Array<{
			platform?:
				| 'reddit'
				| 'x'
				| 'youtube'
				| 'tiktok'
				| 'instagram'
				| 'threads'
				| (string & {})
				| null;
			status?: 'ok' | 'failed' | (string & {}) | null;
			mentions?: number | null;
			searched?: number | null;
		}> | null;
		mentions?: Array<{
			platform?:
				| 'reddit'
				| 'x'
				| 'youtube'
				| 'tiktok'
				| 'instagram'
				| 'threads'
				| (string & {})
				| null;
			kind?: 'post' | 'comment' | 'video' | (string & {}) | null;
			id?: string | null;
			url?: string | null;
			author?: {
				handle?: string | null;
				displayName?: string | null;
			} | null;
			createdAt?: string | null;
			text?: string | null;
			community?: string | null;
			engagement?: {
				likes?: number | null;
				comments?: number | null;
				shares?: number | null;
				views?: number | null;
			} | null;
			matched?: Array<string> | null;
			labels?: {
				question?: boolean | null;
				complaint?: boolean | null;
				purchaseIntent?: boolean | null;
				sponsored?: boolean | null;
				sentiment?: 'positive' | 'neutral' | 'negative' | (string & {}) | null;
			} | null;
		}> | null;
		summary?: {
			mentions?: number | null;
			ownPostsLeftOut?: number | null;
			labelled?: number | null;
			sentiment?: {
				positive?: number | null;
				neutral?: number | null;
				negative?: number | null;
			} | null;
			questions?: number | null;
			complaints?: number | null;
			purchaseIntent?: number | null;
			sponsored?: number | null;
			topComplaints?: Array<TopComplaint> | null;
			topQuestions?: Array<TopComplaint> | null;
		} | null;
		receipt?: {
			creditsQuoted?: number | null;
			creditsCharged?: number | null;
			creditsRefunded?: number | null;
			legs?: Array<Legs> | null;
		} | null;
	}>;
	'composites.searchCreators': SocialfetchResult<{
		topic?: string | null;
		country?: string | null;
		platforms?: Array<
			'tiktok' | 'instagram' | 'youtube' | (string & {})
		> | null;
		dryRun?: boolean | null;
		quote?: {
			credits?: number | null;
			creditsPerCall?: number | null;
			creditsPerCreator?: number | null;
			creditsPerEmail?: number | null;
			maxCreators?: number | null;
		} | null;
		creators?: Array<{
			platform?: 'tiktok' | 'instagram' | 'youtube' | (string & {}) | null;
			id?: string | null;
			handle?: string | null;
			displayName?: string | null;
			profileUrl?: string | null;
			verified?: boolean | null;
			bio?: string | null;
			followers?: number | null;
			country?: string | null;
			medianViews?: number | null;
			engagementRatePercent?: number | null;
			postsRead?: number | null;
			email?: string | null;
			emailSource?: 'bio' | 'profile' | (string & {}) | null | null;
			fitScore?: number | null;
			fit?: {
				topic?: number | null;
				market?: number | null;
				size?: number | null;
				reach?: number | null;
				engagement?: number | null;
			} | null;
		}> | null;
		examined?: number | null;
		page?: {
			nextCursor?: string | null;
			hasMore?: boolean | null;
		} | null;
		receipt?: {
			creditsQuoted?: number | null;
			creditsCharged?: number | null;
			creditsRefunded?: number | null;
			searchFee?: number | null;
			creators?: number | null;
			emails?: number | null;
			legs?: Array<Legs> | null;
		} | null;
	}>;
	'composites.vetCreator': SocialfetchResult<{
		input?: {
			platform?: 'tiktok' | 'instagram' | 'youtube' | (string & {}) | null;
			handle?: string | null;
		} | null;
		dryRun?: boolean | null;
		quote?: {
			credits?: number | null;
		} | null;
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'private'
			| 'no_posts'
			| (string & {})
			| null
			| null;
		profile?: {
			handle?: string | null;
			displayName?: string | null;
			profileUrl?: string | null;
			verified?: boolean | null;
			bio?: string | null;
			followers?: number | null;
			following?: number | null;
			posts?: number | null;
			accountCreatedAt?: string | null;
		} | null;
		sample?: {
			postsRead?: number | null;
			pinnedLeftOut?: number | null;
			from?: string | null;
			to?: string | null;
			datesApproximate?: boolean | null;
		} | null;
		engagement?: {
			medianEngagementRatePercent?: number | null;
			medianViews?: number | null;
			medianLikes?: number | null;
			medianComments?: number | null;
		} | null;
		authenticity?: {
			flags?: number | null;
			watch?: number | null;
			signals?: Array<{
				id?:
					| 'follower_following_ratio'
					| 'engagement_rate'
					| 'views_per_follower'
					| 'comment_to_like_ratio'
					| 'account_age'
					| (string & {})
					| null;
				label?: string | null;
				value?: number | null;
				unit?: string | null;
				status?: 'ok' | 'watch' | 'flag' | 'unknown' | (string & {}) | null;
				rule?: string | null;
			}> | null;
			growthHistory?: 'not_available' | (string & {}) | null;
		} | null;
		cadence?: {
			postsPerWeek?: number | null;
			medianGapDays?: number | null;
			longestGapDays?: number | null;
			daysSinceLastPost?: number | null;
		} | null;
		sponsored?: {
			postsRead?: number | null;
			sponsoredPosts?: number | null;
			sharePercent?: number | null;
			brands?: Array<string> | null;
			posts?: Array<{
				url?: string | null;
				reasons?: Array<
					| 'paid_partnership'
					| 'ad_hashtag'
					| 'disclosure_phrase'
					| 'promo_code'
					| (string & {})
				> | null;
				brands?: Array<string> | null;
			}> | null;
		} | null;
		brandSafety?: {
			flaggedCategories?: Array<
				| 'profanity'
				| 'adult'
				| 'violence'
				| 'drugs'
				| 'gambling'
				| (string & {})
			> | null;
			textsScanned?: number | null;
			categories?: Array<{
				category?:
					| 'profanity'
					| 'adult'
					| 'violence'
					| 'drugs'
					| 'gambling'
					| (string & {})
					| null;
				matches?: number | null;
				terms?: Array<string> | null;
				examples?: Array<{
					term?: string | null;
					where?: 'bio' | 'post' | (string & {}) | null;
					url?: string | null;
				}> | null;
			}> | null;
		} | null;
		receipt?: {
			creditsQuoted?: number | null;
			creditsCharged?: number | null;
			creditsRefunded?: number | null;
			legs?: Array<Legs> | null;
		} | null;
	}>;
};
