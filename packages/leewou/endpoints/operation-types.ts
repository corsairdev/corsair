// Generated from Leewou's OpenAPI spec (https://api.leewou.com/v1/openapi.json,
// fetched 2026-12-12); leewou-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type LeewouJsonValue =
	| null
	| boolean
	| number
	| string
	| LeewouJsonValue[]
	| { [key: string]: LeewouJsonValue | undefined };

export const LEEWOU_OPERATION_IDS = [
	'account.get',
	'account.getBilling',
	'account.getCredits',
	'account.getUsage',
	'account.listRequests',
	'analyses.analyzePurchaseIntent',
	'analyses.compareAudiences',
	'analyses.estimateReach',
	'analyses.findBrandCollaborations',
	'analyses.findByEmail',
	'analyses.getJob',
	'creators.downloadReport',
	'creators.getContacts',
	'creators.getProfile',
	'creators.getReport',
	'creators.lookup',
	'creators.search',
	'dictionaries.listBrands',
	'dictionaries.listCategories',
	'dictionaries.listHashtags',
	'dictionaries.listInterests',
	'dictionaries.listLanguages',
	'dictionaries.listLocations',
	'dictionaries.listTopics',
	'exports.download',
	'exports.get',
	'exports.start',
	'lists.addCreators',
	'lists.create',
	'lists.delete',
	'lists.get',
	'lists.list',
	'lists.listCreators',
	'lists.removeCreator',
	'lists.rename',
	'live.getAudio',
	'live.getHashtag',
	'live.getLinkInBio',
	'live.getPlaylist',
	'live.getPost',
	'live.getSponsors',
	'live.getTranscript',
	'live.listChannelPlaylists',
	'live.listComments',
	'live.listPosts',
	'live.listReplies',
	'live.listTrending',
	'live.searchAccounts',
	'service.getStatus',
] as const;

export type LeewouOperationId = (typeof LEEWOU_OPERATION_IDS)[number];

/** Filters on the creator's audience: their followers unless `source` says otherwise. */
export type LeewouAudienceFiltersInput = {
	/** Audience in any of these places, each at least min_share of it (default 0.05). The recommended way to find creators for a country's audience: e.g. [{"location": "United Kingdom", "min_share": 0.3}]. */
	locations?: Array<{
		/** A location id from GET /v1/dictionaries/locations, or one place by name: a country ("France", "USA") or a city with its country or US state ("Paris, France", "Austin, TX"). A region such as "Europe" is refused: list its countries. To search everywhere, leave the filter out. TikTok and YouTube… */
		location: number | string;
		/** A share between 0 and 1 (0.25 = 25%). */
		min_share?: number;
	}>;
	gender?: {
		value: 'male' | 'female';
		/** A share between 0 and 1 (0.25 = 25%). */
		min_share?: number;
	};
	/** Audience age ranges, each at least min_share (default 0.2). The index has almost no 65+ audiences. */
	ages?: Array<{
		range: '18-24' | '25-34' | '35-44' | '45-64' | '65+';
		/** A share between 0 and 1 (0.25 = 25%). */
		min_share?: number;
	}>;
	language?: {
		/** An ISO 639-1 code ("en") or the language's name ("English"). */
		code: string;
		/** A share between 0 and 1 (0.25 = 25%). */
		min_share?: number;
	};
	/** Instagram only. Audience interests (ids or names from GET /v1/dictionaries/interests). */
	interests?: Array<{
		interest: string;
		/** A share between 0 and 1 (0.25 = 25%). */
		min_share?: number;
	}>;
	/** Instagram only. An audience with an affinity for any of these brands (no share threshold). */
	brands?: Array<number | string>;
	/** Instagram only. Minimum share of real (non-suspicious) accounts in the audience. 0.7 to 0.8 is a sensible floor; above 0.9 very few creators remain. */
	credibility?: {
		/** A share between 0 and 1 (0.25 = 25%). */
		min: number;
	};
	/** Creators whose audience resembles this creator's audience (one handle). */
	similar_to?: string;
	/** Whose audience the share filters above (locations, gender, ages, language, interests, brands, credibility) read. followers (default): the creator's followers. engagers: the people who engage, likers on Instagram and commenters on YouTube; TikTok has no engager data, so it is refused there.… */
	source?: 'followers' | 'engagers' | 'followers_or_engagers';
};

/** Filters on what the creator posts. */
export type LeewouContentFiltersInput = {
	/** Topic tags from GET /v1/dictionaries/topics, e.g. ["#vegan"]. Each must be a known tag on this platform (vocabularies differ per platform); several tags are matched together as one topic. */
	topics?: Array<string>;
	/** Words in post captions (YouTube: video titles, descriptions and transcripts). Words are stemmed and all must match. Results come most relevant first (sort keyword_relevance) unless you set sort.by: the creators who post about the words most lead, so the first pages are the strongest. Add… */
	keywords?: string;
	/** Leave out creators whose captions (YouTube: titles, descriptions and transcripts) contain these words. Not together with keywords. */
	exclude_keywords?: string;
	/** Instagram and TikTok. Used any of these hashtags (with or without #). Find hashtags with GET /v1/dictionaries/hashtags. */
	hashtags?: Array<string>;
	/** Instagram and TikTok. Leave out creators who used any of these hashtags. */
	exclude_hashtags?: Array<string>;
	/** Instagram and TikTok. Mentioned any of these accounts (handles, with or without @; find them with GET /v1/creators/lookup). With hashtags, a creator who used any of the hashtags or mentioned any of the accounts matches. */
	mentions?: Array<string>;
	/** Instagram and TikTok. Leave out creators who mentioned any of these accounts. */
	exclude_mentions?: Array<string>;
	/** Instagram and YouTube. Creators whose content resembles this creator (one handle). */
	similar_to?: string;
};

/** Filters on the creator. */
export type LeewouCreatorFiltersInput = {
	/** Followers (YouTube: subscribers), both ends inclusive and exact. Bounds go in steps of 1,000 below 5,000 and of 5,000 from there (1,000, 2,000 … 5,000, 10,000, 15,000 …): the index can't filter in between, so other values are refused with the nearest valid ones. */
	followers?: LeewouRangeInput;
	/** Engagement rate bound as a fraction (0.02 = 2%), min or max (one at a time). max goes in whole percents (0.01, 0.02 …). Rows a hair outside the bound are left out. */
	engagement_rate?: {
		/** A share between 0 and 1 (0.25 = 25%). */
		min?: number;
		/** A share between 0 and 1 (0.25 = 25%). */
		max?: number;
	};
	/** Average likes per post. Rows a hair outside the range (the index rounds) are left out. */
	avg_likes?: LeewouRangeInput;
	/** Average views per video (Instagram: reels plays). Rows a hair outside the range are left out where rows carry the figure (TikTok, YouTube). */
	avg_views?: LeewouRangeInput;
	/** TikTok only. Average shares per video. */
	avg_shares?: LeewouRangeInput;
	/** TikTok only. Average saves per video. */
	avg_saves?: LeewouRangeInput;
	/** Posts (YouTube: videos) published. */
	posts_count?: LeewouRangeInput;
	follower_growth?: {
		/** Period, 1 to 6 months: growth compares the creator's latest monthly reading with the one this many months earlier. */
		months?: number;
		/** Minimum follower (YouTube: subscriber) growth over the period, as a fraction (0.1 = +10%). */
		min: number;
	};
	/** TikTok only. Growth of the creator's total likes. */
	likes_growth?: {
		/** Period, 1 to 6 months: growth compares the creator's latest monthly reading with the one this many months earlier. */
		months?: number;
		/** Minimum total likes growth over the period, as a fraction (0.1 = +10%). */
		min: number;
	};
	/** YouTube only. Growth of the channel's total views. */
	views_growth?: {
		/** Period, 1 to 6 months: growth compares the creator's latest monthly reading with the one this many months earlier. */
		months?: number;
		/** Minimum total views growth over the period, as a fraction (0.1 = +10%). */
		min: number;
	};
	/** Posted at least once in this many days (30 or more). */
	last_posted_within_days?: number;
	/** Where the creator says they are based, as the platform records it; matches any of them. On YouTube this is the country the channel owner set, so it also returns channels set to that country that post in other languages for audiences elsewhere. To find creators who reach people in a country, use… */
	locations?: Array<number | string>;
	/** known: male or female. neutral: accounts the index classes as neither (often brands, pages and groups). */
	gender?: 'male' | 'female' | 'known' | 'neutral';
	/** Handles starting with (prefix) or equal to (exact) this value, without @. */
	username?: {
		value: string;
		match?: 'prefix' | 'exact';
	};
	/** Instagram only. The account category shown on the profile, from GET /v1/dictionaries/categories (e.g. "Fitness Trainer"). */
	category?: string;
	/** The creator's age bracket bounds. */
	age?: {
		min?: '18' | '25' | '35' | '45' | '65';
		max?: '18' | '25' | '35' | '45' | '65';
	};
	/** The language the creator posts in: an ISO 639-1 code ("en") or its name ("English", "Español"). GET /v1/dictionaries/languages. */
	language?: string;
	/** true: verified accounts only; false: unverified only. */
	is_verified?: boolean;
	/** Instagram and TikTok. exclude: public accounts only; only: private accounts only. Default: both. Private accounts have no public posts to analyze. */
	private_accounts?: 'exclude' | 'only';
	/** Only creators with a public contact email (get it with POST /v1/creators/contacts). TikTok creators list one less often than Instagram and YouTube creators, so set this when you need to email them. */
	has_email?: boolean;
	/** Only creators with a public phone number. */
	has_phone?: boolean;
	/** Public contact channels on the profile: email, phone, other social accounts, messengers, Linktree. */
	contacts?: {
		/** Has every one of these. */
		all_of?: Array<
			| 'email'
			| 'phone'
			| 'instagram'
			| 'tiktok'
			| 'youtube'
			| 'twitter'
			| 'facebook'
			| 'snapchat'
			| 'telegram'
			| 'whatsapp'
			| 'linktree'
			| 'twitch'
			| 'pinterest'
			| 'linkedin'
			| 'viber'
			| 'wechat'
			| 'weibo'
			| 'vk'
			| 'tumblr'
			| 'skype'
			| 'kik'
			| 'line'
			| 'kakao'
		>;
		/** Has at least one of these. */
		any_of?: Array<
			| 'email'
			| 'phone'
			| 'instagram'
			| 'tiktok'
			| 'youtube'
			| 'twitter'
			| 'facebook'
			| 'snapchat'
			| 'telegram'
			| 'whatsapp'
			| 'linktree'
			| 'twitch'
			| 'pinterest'
			| 'linkedin'
			| 'viber'
			| 'wechat'
			| 'weibo'
			| 'vk'
			| 'tumblr'
			| 'skype'
			| 'kik'
			| 'line'
			| 'kakao'
		>;
		/** Has none of these. */
		none_of?: Array<
			| 'email'
			| 'phone'
			| 'instagram'
			| 'tiktok'
			| 'youtube'
			| 'twitter'
			| 'facebook'
			| 'snapchat'
			| 'telegram'
			| 'whatsapp'
			| 'linktree'
			| 'twitch'
			| 'pinterest'
			| 'linkedin'
			| 'viber'
			| 'wechat'
			| 'weibo'
			| 'vk'
			| 'tumblr'
			| 'skype'
			| 'kik'
			| 'line'
			| 'kakao'
		>;
	};
	/** A phrase that must appear in the bio. */
	bio?: string;
	/** Several bio phrases with all/any/none logic. */
	bio_phrases?: {
		/** The bio contains every one of these. */
		all_of?: Array<string>;
		/** The bio contains at least one of these. */
		any_of?: Array<string>;
		/** The bio contains none of these. */
		none_of?: Array<string>;
	};
	/** Only creators whose audience has been analyzed (audience filters and reports need it). */
	has_audience_data?: true;
	/** Only creators with at least one public contact channel. */
	has_contacts?: true;
	/** Instagram only. ["personal", "creator"] leaves brand and business pages out. */
	account_types?: Array<'personal' | 'business' | 'creator'>;
	/** Instagram only. Interest ids or names from GET /v1/dictionaries/interests. Matches any of them. */
	interests?: Array<string>;
	/** Instagram only. Creator has affinity with any of these brands. */
	brands?: Array<number | string>;
	/** Instagram only. Creator posted sponsored content for any of these brands. */
	sponsored_brands?: Array<number | string>;
	/** Instagram only. Creator has posted sponsored content. */
	has_sponsored_posts?: boolean;
	/** YouTube only. true: official artist channels only; false: every other channel. */
	is_official_artist?: boolean;
};

/** Social platform. */
export type LeewouPlatformInput = 'instagram' | 'tiktok' | 'youtube';

/** An integer range; set min, max or both. */
export type LeewouRangeInput = {
	/** Inclusive lower bound. */
	min?: number;
	/** Inclusive upper bound. */
	max?: number;
};

export type LeewouAccountResponse = {
	workspace?: {
		id?: string | null;
		name?: string | null;
	} | null;
	/** The key making this request. */
	api_key?: {
		id?: string | null;
		name?: string | null;
	} | null;
	/** The workspace's API plan. Null without one (free credits and packs still work). */
	plan?: {
		/** starter, growth, scale or business. */
		plan?: string | null;
		/** month or year. */
		interval?: string | null;
		/** active, past_due, canceled… */
		status?: string | null;
		current_period_end?: string | null;
		cancel_at_period_end?: boolean | null;
	} | null;
	rate_limits?: {
		per_key?: {
			per_second?: number | null;
			burst?: number | null;
			at_once?: number | null;
		} | null;
		groups?: Array<{
			group?: string | null;
			per_second?: number | null;
			burst?: number | null;
			at_once?: number | null;
			endpoints?: Array<string> | null;
		}> | null;
	} | null;
};

export type LeewouAddCreatorsResult = {
	added?: number | null;
	/** Creators not added, and why (already in the list, wrong platform, not found…). */
	skipped?: Array<{
		username?: string | null;
		reason?: string | null;
	}> | null;
	list?: LeewouList | null;
};

export type LeewouAudienceBreakdown = {
	/** Who was measured. */
	basis?: string | null;
	/** Instagram only: share of real, non-suspicious accounts. */
	credibility?: number | null;
	/** Instagram only. */
	credibility_benchmark?: LeewouBenchmark | null;
	/** Instagram only: real, suspicious, mass_followers, influencers. */
	follower_types?: Array<{
		type?: string | null;
		/** Fraction between 0 and 1. */
		share?: number | null;
	}> | null;
	/** All platforms, largest first. Shares under ~1% are left out on TikTok and YouTube. */
	countries?: Array<{
		code?: string | null;
		name?: string | null;
		/** Fraction between 0 and 1. */
		share?: number | null;
	}> | null;
	/** Instagram only. */
	states?: Array<{
		name?: string | null;
		/** Fraction between 0 and 1. */
		share?: number | null;
	}> | null;
	/** Instagram only (shares from ~0.5%). */
	cities?: Array<{
		name?: string | null;
		/** Fraction between 0 and 1. */
		share?: number | null;
		latitude?: number | null;
		longitude?: number | null;
	}> | null;
	genders?: Array<{
		gender?: string | null;
		/** Fraction between 0 and 1. */
		share?: number | null;
	}> | null;
	/** 13-17, 18-24, 25-34, 35-44, 45-64 and 65+ (65+ is usually under 1%, and absent on TikTok). */
	ages?: Array<{
		range?: string | null;
		/** Fraction between 0 and 1. */
		share?: number | null;
	}> | null;
	gender_ages?: Array<{
		gender?: string | null;
		range?: string | null;
		/** Fraction between 0 and 1. */
		share?: number | null;
	}> | null;
	/** All platforms; includes very small shares. */
	languages?: Array<{
		code?: string | null;
		name?: string | null;
		/** Fraction between 0 and 1. */
		share?: number | null;
	}> | null;
	/** Instagram only. */
	ethnicities?: Array<{
		name?: string | null;
		/** Fraction between 0 and 1. */
		share?: number | null;
	}> | null;
	/** Instagram only; interests from ~1.5% of the audience. */
	interests?: Array<{
		name?: string | null;
		/** Fraction between 0 and 1. */
		share?: number | null;
	}> | null;
	/** Instagram only, strongest first (can be hundreds of brands). */
	brand_affinity?: Array<{
		name?: string | null;
		affinity?: number | null;
	}> | null;
	/** Followers only, Instagram and TikTok: how many accounts the followers follow (<500, 500-1000, 1000-1500, 1500+). */
	reachability?: Array<{
		following?: string | null;
		/** Fraction between 0 and 1. */
		share?: number | null;
	}> | null;
	/** Share of the audience that are notable accounts. */
	notable_share?: number | null;
	/** Up to 60 notable accounts in the audience. */
	notable?: Array<LeewouCreatorRef> | null;
	/** Followers only: up to 30 creators with a similar audience. */
	similar_audiences?: Array<LeewouCreatorRef> | null;
	/** Instagram engagers only: share of likers who don't follow the creator. */
	not_following_share?: number | null;
	/** Instagram followers only. */
	follower_list_hidden?: boolean | null;
};

export type LeewouAudienceOverlapJob = {
	/** Job id, for GET /v1/jobs/{id}. */
	id?: string | null;
	type?: string | null;
	/** processing: poll GET /v1/jobs/{id}. completed: result is set. failed: error is set. */
	status?: string | null;
	created_at?: string | null;
	completed_at?: string | null;
	/** The request, as understood (handles resolved, emails normalized). */
	input?: LeewouAudienceOverlapRequest | null;
	result?: LeewouAudienceOverlapResult | null;
	error?: {
		/** Machine-readable error code (see Errors). */
		code?: string | null;
		message?: string | null;
		details?: LeewouJsonValue | null;
	} | null;
	/** Credits this request cost, once the job has ended: 0 when it failed, or when this request reused a recent identical job. Null while the job runs. */
	credits_charged?: number | null;
};

export type LeewouAudienceOverlapRequest = {
	platform?: LeewouPlatform | null;
	/** 2 to 10 creators on the same platform. */
	usernames?: Array<string> | null;
};

export type LeewouAudienceOverlapResult = {
	platform?: LeewouPlatform | null;
	/** The creators' followers added up (YouTube: subscribers). People who follow several are counted several times. */
	total_followers?: number | null;
	/** Estimated distinct people across all the creators: the combined reach, each shared follower counted once. */
	unique_followers?: number | null;
	/** Share of total_followers that is duplicated: 1 − unique_followers / total_followers. */
	overlap_share?: number | null;
	creators?: Array<{
		username?: string | null;
		/** The creator's id on the platform. */
		id?: string | null;
		/** Followers (YouTube: subscribers). */
		followers?: number | null;
		/** Share of this creator's followers who follow none of the others. */
		unique_share?: number | null;
		/** Share of this creator's followers who also follow at least one of the others. */
		overlap_share?: number | null;
	}> | null;
	/** Creators left out of the comparison and why. */
	skipped?: Array<{
		username?: string | null;
		reason?: string | null;
	}> | null;
};

/** Where a value sits among creators of similar size. */
export type LeewouBenchmark = {
	/** Share of similar creators this creator beats (0.98 = top 2%). */
	percentile?: number | null;
	/** Median value among similar creators. Set for the engagement benchmark; null for credibility. */
	median?: number | null;
	bins?: Array<LeewouHistogramBin> | null;
};

/** How the workspace pays for API calls, and for monthly-billed accounts, the bill so far. */
export type LeewouBillingResponse = {
	/** prepaid: you buy credits up front (see GET /v1/account/credits). postpaid: you're billed monthly for what you used. */
	model?: string | null;
	currency?: string | null;
	/** Only for accounts billed monthly. */
	postpaid?: {
		rates?: {
			/** The public price per credit. */
			list_usd_per_credit?: number | null;
			/** Your price per credit. */
			usd_per_credit?: number | null;
			/** Your price per credit beyond `volume_after_calls` billable calls in a billing period. */
			volume_usd_per_credit?: number | null;
			volume_after_calls?: number | null;
		} | null;
		/** missing: usage is recorded but can't be billed until a card is added with your set-up link. */
		payment_method?: string | null;
		/** The billing subscription's status: active, past_due (a payment failed and is being retried), canceled… */
		subscription_status?: string | null;
		credit_limit?: {
			/** Most credits of unpaid usage the account can run up. */
			credits?: number | null;
			/** Credits used and not yet paid for (this period, and any unpaid invoice). */
			unpaid_credits?: number | null;
			/** Credits left before calls answer 402 insufficient_credits. Paying an invoice restores the credits it billed. */
			available_credits?: number | null;
		} | null;
		current_period?: {
			/** The billing period's start (ISO 8601, UTC). */
			start?: string | null;
			/** When the period ends and its usage is invoiced. Null until a card is on file. */
			end?: string | null;
			/** Billable calls (requests and jobs that cost credits). */
			calls?: number | null;
			/** Credits used, refunds taken off. */
			credits?: number | null;
			/** Credits billed at your rate. */
			standard_credits?: number | null;
			/** Credits billed at your volume rate (calls beyond `volume_after_calls` in a billing period). */
			volume_credits?: number | null;
			/** What those credits come to at your rates, before tax. */
			amount_usd?: number | null;
			/** The same, rounded to cents per line as the invoice will be. */
			invoice_estimate_usd?: number | null;
			/** Credits used in the last minute or so, not yet reported to billing (included above). */
			not_yet_reported_credits?: number | null;
			days?: Array<{
				/** UTC day, YYYY-MM-DD. */
				date?: string | null;
				/** Billable calls (requests and jobs that cost credits). */
				calls?: number | null;
				/** Credits used, refunds taken off. */
				credits?: number | null;
				/** Credits billed at your rate. */
				standard_credits?: number | null;
				/** Credits billed at your volume rate (calls beyond `volume_after_calls` in a billing period). */
				volume_credits?: number | null;
				/** What those credits come to at your rates, before tax. */
				amount_usd?: number | null;
				/** The same, rounded to cents per line as the invoice will be. */
				invoice_estimate_usd?: number | null;
			}> | null;
		} | null;
		/** Newest first. PDFs and receipts: GET /v1/account/billing/portal. */
		invoices?: Array<{
			/** The invoice (order) id at our billing provider. */
			id?: string | null;
			created_at?: string | null;
			/** paid, pending (being charged or retried), refunded, void… */
			status?: string | null;
			billing_reason?: string | null;
			calls?: number | null;
			credits?: number | null;
			standard_credits?: number | null;
			volume_credits?: number | null;
			subtotal_usd?: number | null;
			tax_usd?: number | null;
			total_usd?: number | null;
			refunded_usd?: number | null;
			paid_at?: string | null;
		}> | null;
	} | null;
};

export type LeewouBrandCollaborationsJob = {
	/** Job id, for GET /v1/jobs/{id}. */
	id?: string | null;
	type?: string | null;
	/** processing: poll GET /v1/jobs/{id}. completed: result is set. failed: error is set. */
	status?: string | null;
	created_at?: string | null;
	completed_at?: string | null;
	/** The request, as understood (handles resolved, emails normalized). */
	input?: {
		platform?: LeewouPlatform | null;
		brand?: string | null;
		creator?: string | null;
		match?: string | null;
		limit?: number | null;
	} | null;
	result?: LeewouBrandCollaborationsResult | null;
	error?: {
		/** Machine-readable error code (see Errors). */
		code?: string | null;
		message?: string | null;
		details?: LeewouJsonValue | null;
	} | null;
	/** Credits this request cost, once the job has ended: 0 when it failed, or when this request reused a recent identical job. Null while the job runs. */
	credits_charged?: number | null;
};

export type LeewouBrandCollaborationsResult = {
	platform?: LeewouPlatform | null;
	brand?: string | null;
	creator?: string | null;
	/** recent_posts: the newest public posts matching the brand (fresh posts may show 0 engagement yet). sponsored_posts: the creator's sponsored posts from their report. */
	source?: string | null;
	match?: string | null;
	posts?: Array<{
		url?: string | null;
		/** reels, feed, video, shorts... */
		type?: string | null;
		published_at?: string | null;
		caption?: string | null;
		/** On the platform's CDN; these links expire. */
		thumbnail?: string | null;
		likes?: number | null;
		comments?: number | null;
		views?: number | null;
		shares?: number | null;
		creator?: {
			username?: string | null;
			url?: string | null;
			picture?: string | null;
		} | null;
		/** Accounts the post tags or mentions. */
		brands?: Array<string> | null;
		hashtags?: Array<string> | null;
		/** The caption carries an ad disclosure (#ad, #sponsored, #partner, paid partnership...). */
		ad_disclosure?: boolean | null;
	}> | null;
	/** Creators behind the posts, most posts first. */
	creators?: Array<{
		username?: string | null;
		url?: string | null;
		picture?: string | null;
		posts?: number | null;
		likes?: number | null;
		comments?: number | null;
		views?: number | null;
		last_posted_at?: string | null;
	}> | null;
	/** Brands in the posts, most posts first. */
	brands?: Array<{
		name?: string | null;
		posts?: number | null;
		last_posted_at?: string | null;
	}> | null;
};

export type LeewouBrandsResponse = {
	brands?: Array<{
		id?: number | null;
		name?: string | null;
	}> | null;
};

export type LeewouCategoriesResponse = {
	categories?: Array<{
		/** Use as-is in filters.creator.category. */
		name?: string | null;
	}> | null;
};

export type LeewouContactsResponse = {
	platform?: LeewouPlatform | null;
	username?: string | null;
	emails?: Array<string> | null;
	phones?: Array<string> | null;
	/** Other public contact channels (socials, Linktree...). */
	links?: Array<{
		type?: string | null;
		value?: string | null;
	}> | null;
};

/** A creator as returned by search. Rows carry the id, handle, name, link, picture, followers, engagement rate and average likes, plus average views on TikTok and YouTube and the account type on Instagram. gender, age_group, language, location, contacts and livestream are always null in search… */
export type LeewouCreatorCard = {
	/** The creator's id on the platform (Instagram user id, TikTok user id, YouTube channel id). */
	id?: string | null;
	/** Handle, without @. */
	username?: string | null;
	full_name?: string | null;
	/** Profile URL on the platform. */
	url?: string | null;
	/** Profile picture URL. */
	picture?: string | null;
	is_verified?: boolean | null;
	/** Instagram only; always null on TikTok and YouTube. */
	account_type?: string | null;
	/** Followers (YouTube: subscribers). */
	followers?: number | null;
	/** As a fraction (0.0312 = 3.12%). Instagram: average engagement per post divided by followers. TikTok and YouTube: divided by views. Compare it within one platform. */
	engagement_rate?: number | null;
	avg_likes?: number | null;
	/** Average views per video on TikTok and YouTube. Always null on Instagram rows: filter and sort by reels plays, and read them in the report. */
	avg_views?: number | null;
	/** The profile bio; null when the creator has none. */
	bio?: string | null;
	/** Always null in search rows, even when you filter on it: the filter still applies, so every row matches it. The report (POST /v1/creators/report) has it. */
	gender?: string | null;
	/** Always null in search rows, even when you filter on it: the filter still applies. The report has it when it is known. */
	age_group?: string | null;
	/** Always null in search rows, even when you filter on it: the filter still applies, so every row matches it. The report has it. */
	language?: string | null;
	/** Always null in search rows, even when you filter on it: the filter still applies, so every row matches it. The report has it. */
	location?: Record<string, LeewouJsonValue> | null;
	/** Always null in search rows. To find creators who list a contact, filter on creator.has_email, has_phone or contacts; then get the contacts with POST /v1/creators/contacts. */
	contacts?: Array<{
		type?: string | null;
		value?: string | null;
	}> | null;
	/** Always null on Instagram, TikTok and YouTube rows. */
	livestream?: Record<string, LeewouJsonValue> | null;
	/** How this creator matched the audience and growth filters; null when the search has none (keywords, size and creator filters alone leave it null). E.g. {"audience_gender":[{"gender":"female","share":0.53}], "audience_locations":[{"name":"France","share":0.25}], "follower_growth":0.42}. Shares and… */
	match?: Record<string, LeewouJsonValue> | null;
};

export type LeewouCreatorProfile = {
	platform?: LeewouPlatform | null;
	/** The creator's id on the platform (Instagram user id, TikTok user id, YouTube channel id). */
	id?: string | null;
	/** Handle, without @. */
	username?: string | null;
	full_name?: string | null;
	/** Profile URL on the platform. */
	url?: string | null;
	/** Profile picture on the platform's own CDN. Platforms expire these links after a few days: download the image if you need to keep it. */
	picture?: string | null;
	bio?: string | null;
	/** Followers (YouTube: subscribers). */
	followers?: number | null;
	/** Accounts followed. Instagram and TikTok. */
	following?: number | null;
	/** Posts (TikTok and YouTube: videos). */
	posts_count?: number | null;
	/** YouTube only: the channel's lifetime views. */
	total_views?: number | null;
	is_verified?: boolean | null;
	is_private?: boolean | null;
	/** Instagram: a business or creator account. */
	is_business?: boolean | null;
	/** Instagram: the account category shown on the profile, if any. */
	category?: string | null;
	/** Links in the bio. */
	links?: Array<string> | null;
	/** When the profile was read from the platform (ISO 8601). */
	fetched_at?: string | null;
};

/** A short reference to another creator. */
export type LeewouCreatorRef = {
	/** The platform's own id for the creator, as `id` in search results and reports. */
	id?: string | null;
	username?: string | null;
	full_name?: string | null;
	url?: string | null;
	/** Profile picture URL. */
	picture?: string | null;
	followers?: number | null;
	is_verified?: boolean | null;
};

export type LeewouCreatorReport = {
	platform?: LeewouPlatform | null;
	id?: string | null;
	username?: string | null;
	full_name?: string | null;
	url?: string | null;
	picture?: string | null;
	bio?: string | null;
	is_verified?: boolean | null;
	/** YouTube official artist channels; usually null. */
	is_official_artist?: boolean | null;
	/** Instagram only: personal, business or creator. */
	account_type?: string | null;
	/** Inferred; null for brands, groups and unclear cases (about a third of creators). */
	gender?: string | null;
	/** Inferred; often null. */
	age_group?: string | null;
	/** The language the creator posts in. */
	language?: {
		code?: string | null;
		name?: string | null;
	} | null;
	location?: {
		/** Instagram only, about half of creators. */
		city?: string | null;
		/** Instagram only, rare. */
		state?: string | null;
		/** Nearly always set. */
		country?: string | null;
	} | null;
	/** When the creator's data was last refreshed. */
	updated_at?: string | null;
	generated_at?: string | null;
	stats?: {
		/** Followers (YouTube: subscribers). */
		followers?: number | null;
		/** Not provided in reports (null); POST /v1/creators/profile has the live count. */
		following?: number | null;
		posts?: number | null;
		avg_likes?: number | null;
		avg_comments?: number | null;
		/** TikTok and YouTube. */
		avg_views?: number | null;
		/** Instagram only: average reel plays. */
		avg_reels_views?: number | null;
		/** Instagram and TikTok. */
		avg_shares?: number | null;
		/** TikTok only. */
		avg_saves?: number | null;
		/** As a fraction. Instagram: average engagement per post / followers (can exceed 1 for creators whose posts out-reach their following). TikTok and YouTube: / views. Compare it within one platform. */
		engagement_rate?: number | null;
		/** Instagram only: share of recent posts with likes hidden. */
		hidden_likes_share?: number | null;
		/** Instagram and TikTok, when the creator has sponsored posts (often null): sponsored posts' engagement relative to their average. */
		sponsored_posts_performance?: number | null;
		/** Live-stream metrics for creators who stream (rare). */
		livestream?: Record<string, LeewouJsonValue> | null;
	} | null;
	/** Engagement rate against creators of similar size. All platforms. */
	engagement_benchmark?: LeewouBenchmark | null;
	/** Instagram only: share of posts by format. */
	content_mix?: Array<{
		type?: string | null;
		/** Fraction between 0 and 1. */
		share?: number | null;
	}> | null;
	/** Monthly history: the last 7 months, oldest first. Check `estimated` before reading a trend from it. */
	growth?: Array<{
		/** YYYY-MM. The last entry is the current, partial month. */
		month?: string | null;
		followers?: number | null;
		following?: number | null;
		avg_likes?: number | null;
		avg_views?: number | null;
		avg_comments?: number | null;
		total_views?: number | null;
		total_likes?: number | null;
		/** True for a month the data source filled in with a straight line between two real follower counts (usual on a creator's first report): its numbers weren't measured. The months around it were. */
		estimated?: boolean | null;
	}> | null;
	pricing?: {
		currency?: string | null;
		/** Estimated price per post, by format. */
		estimates?: Array<{
			format?: string | null;
			min?: number | null;
			max?: number | null;
		}> | null;
		factors?: Array<{
			factor?: string | null;
			level?: string | null;
			description?: string | null;
		}> | null;
		/** TikTok and YouTube: base rate or CPM and the multipliers behind the estimate. Null on Instagram. */
		model?: Record<string, LeewouJsonValue> | null;
		/** Instagram and TikTok, most creators: estimated sales a post can drive. */
		estimated_gmv?: {
			currency?: string | null;
			min?: number | null;
			max?: number | null;
		} | null;
	} | null;
	/** Instagram only: the creator's interests. */
	interests?: Array<string> | null;
	/** Instagram only: brands the creator is associated with. */
	brand_affinity?: Array<string> | null;
	/** Instagram and TikTok (empty on YouTube): up to 30 most used. */
	hashtags?: Array<{
		tag?: string | null;
		/** Fraction between 0 and 1. */
		share?: number | null;
	}> | null;
	/** Instagram and TikTok (empty on YouTube): up to 30 most mentioned. */
	mentions?: Array<{
		username?: string | null;
		/** Fraction between 0 and 1. */
		share?: number | null;
	}> | null;
	/** Topic tags, all platforms; empty for some creators. */
	topics?: Array<{
		tag?: string | null;
		relevance?: number | null;
		usage?: number | null;
	}> | null;
	posts?: {
		/** Most engaging posts (Instagram up to 20, TikTok and YouTube up to 10). */
		top?: Array<LeewouPost> | null;
		/** Latest posts (Instagram up to ~20, TikTok and YouTube up to 10). */
		recent?: Array<LeewouPost> | null;
		/** Instagram and TikTok: up to 30 sponsored posts; empty when none (and on YouTube). */
		sponsored?: Array<LeewouPost> | null;
	} | null;
	/** Up to 30 creators with similar content; empty for some creators. */
	similar_creators?: Array<LeewouCreatorRef> | null;
	/** Public links (Linktree, other socials...). Emails: POST /v1/creators/contacts. */
	contacts?: Array<{
		type?: string | null;
		value?: string | null;
	}> | null;
	/** The followers' audience. All platforms; the fields marked Instagram only are empty arrays or null elsewhere. */
	audience?: LeewouAudienceBreakdown | null;
	/** Who engages: likers on Instagram (most creators), commenters on YouTube (countries, genders, ages, languages, notable). Null on TikTok and whenever there is no engager data. */
	engagers?: LeewouAudienceBreakdown | null;
};

/** The workspace's API credits. API calls only ever use these, never the credits of a Leewou app plan. */
export type LeewouCreditsResponse = {
	/** Whether API calls cost credits. */
	charged?: boolean | null;
	/** API credits available now. */
	balance?: number | null;
	/** Credits set aside by requests, jobs and exports still running (given back if they cost less). */
	reserved?: number | null;
	/** The workspace's API plan. Null without one (free credits and packs still work). */
	plan?: {
		/** starter, growth, scale or business. */
		plan?: string | null;
		/** month or year. */
		interval?: string | null;
		/** active, past_due, canceled… */
		status?: string | null;
		current_period_end?: string | null;
		cancel_at_period_end?: boolean | null;
	} | null;
	/** Where the balance comes from, soonest to expire first (the order credits are used in). */
	grants?: Array<{
		source?: string | null;
		credits?: number | null;
		remaining?: number | null;
		expires_at?: string | null;
	}> | null;
	/** The API plan's billing period, else the calendar month. */
	period_start?: string | null;
	period_end?: string | null;
	/** API requests this period, all keys of the workspace. */
	requests?: number | null;
	/** Successful requests to endpoints that cost credits (not job polls, dictionaries, status or account). */
	billable_requests?: number | null;
};

export type LeewouDeleted = {
	id?: string | null;
	deleted?: boolean | null;
};

export type LeewouEmailLookupJob = {
	/** Job id, for GET /v1/jobs/{id}. */
	id?: string | null;
	type?: string | null;
	/** processing: poll GET /v1/jobs/{id}. completed: result is set. failed: error is set. */
	status?: string | null;
	created_at?: string | null;
	completed_at?: string | null;
	/** The request, as understood (handles resolved, emails normalized). */
	input?: LeewouEmailLookupRequest | null;
	result?: LeewouEmailLookupResult | null;
	error?: {
		/** Machine-readable error code (see Errors). */
		code?: string | null;
		message?: string | null;
		details?: LeewouJsonValue | null;
	} | null;
	/** Credits this request cost, once the job has ended: 0 when it failed, or when this request reused a recent identical job. Null while the job runs. */
	credits_charged?: number | null;
};

export type LeewouEmailLookupRequest = {
	/** 1 to 25 email addresses. Case doesn't matter; duplicates are merged. */
	emails?: Array<string> | null;
};

export type LeewouEmailLookupResult = {
	/** Emails with at least one profile. */
	matched?: Array<{
		email?: string | null;
		/** Every Instagram, TikTok and YouTube profile linked to this email. */
		profiles?: Array<{
			platform?: LeewouPlatform | null;
			username?: string | null;
			full_name?: string | null;
			url?: string | null;
			picture?: string | null;
			/** Followers (YouTube: subscribers). */
			followers?: number | null;
			is_verified?: boolean | null;
		}> | null;
	}> | null;
	/** Emails no profile is linked to. */
	unmatched?: Array<string> | null;
	/** Emails that couldn't be checked this time (the lookup service skips emails it checked very recently for another request). Usually empty; retry these later. */
	unresolved?: Array<string> | null;
};

export type LeewouHashtagsResponse = {
	hashtags?: Array<{
		/** The hashtag, with #. Use in content.hashtags or content.exclude_hashtags (with or without #). */
		tag?: string | null;
		/** True for the hashtag that matches the query exactly. */
		exact?: boolean | null;
		/** Posts using the tag, when the source gives a count; usually null. */
		posts?: number | null;
	}> | null;
};

export type LeewouHistogramBin = {
	/** Lower edge (null = open). */
	min?: number | null;
	/** Upper edge (null = open). */
	max?: number | null;
	/** Creators of similar size in this bin. */
	creators?: number | null;
	is_median?: boolean | null;
};

export type LeewouInterestsResponse = {
	interests?: Array<{
		/** Stable id, e.g. fitness_yoga. */
		id?: string | null;
		name?: string | null;
	}> | null;
};

/** A job, by type. */
export type LeewouJob =
	| LeewouAudienceOverlapJob
	| LeewouEmailLookupJob
	| LeewouReachEstimateJob
	| LeewouPurchaseIntentJob
	| LeewouBrandCollaborationsJob;

export type LeewouLanguagesResponse = {
	languages?: Array<{
		/** ISO 639-1. */
		code?: string | null;
		name?: string | null;
	}> | null;
};

export type LeewouList = {
	id?: string | null;
	name?: string | null;
	description?: string | null;
	/** The platform the list is for; null: creators from any platform. */
	platform?: LeewouPlatform | null;
	creators_count?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type LeewouListCreator = {
	/** This entry's id in the list (to remove it). */
	id?: string | null;
	platform?: LeewouPlatform | null;
	username?: string | null;
	/** The creator's id on the platform. */
	creator_id?: string | null;
	full_name?: string | null;
	picture?: string | null;
	url?: string | null;
	followers?: number | null;
	avg_likes?: number | null;
	/** A fraction (0.0312 = 3.12%). */
	engagement_rate?: number | null;
	is_verified?: boolean | null;
	/** Outreach status set in the app (not_started, contacted…). */
	status?: string | null;
	labels?: Array<string> | null;
	notes?: string | null;
	custom_name?: string | null;
	/** Emails unlocked or added in the app. */
	emails?: Array<string> | null;
	added_at?: string | null;
};

export type LeewouListCreatorsPage = {
	total?: number | null;
	page?: number | null;
	page_size?: number | null;
	has_more?: boolean | null;
	creators?: Array<LeewouListCreator> | null;
};

export type LeewouListExport = {
	id?: string | null;
	list_id?: string | null;
	status?: string | null;
	format?: string | null;
	total_creators?: number | null;
	processed?: number | null;
	/** API credits this export cost, once it has finished (0 if it failed); null while it runs. */
	credits_charged?: number | null;
	/** When completed: GET this (with your API key) to download the file. */
	download_url?: string | null;
	/** When the file stops being downloadable. */
	expires_at?: string | null;
	/** Creators that couldn't be exported, if any. */
	errors?: Array<string> | null;
};

export type LeewouListsPage = {
	total?: number | null;
	page?: number | null;
	page_size?: number | null;
	has_more?: boolean | null;
	lists?: Array<LeewouList> | null;
};

export type LeewouLiveAudioPage = {
	platform?: LeewouPlatform | null;
	/** On the first page. */
	audio?: {
		id?: string | null;
		title?: string | null;
		artist?: string | null;
		duration_seconds?: number | null;
		/** Posts using this sound, when the platform shows it. */
		posts_count?: number | null;
		url?: string | null;
	} | null;
	posts?: Array<LeewouLivePost> | null;
	/** Pass as `cursor` for the next page; null when there are no more. */
	next_cursor?: string | null;
};

export type LeewouLiveChannelPlaylistsPage = {
	platform?: LeewouPlatform | null;
	playlists?: Array<LeewouLivePlaylistSummary> | null;
	/** Pass as `cursor` for the next page; null when there are no more. */
	next_cursor?: string | null;
};

export type LeewouLiveComment = {
	/** The comment's id on the platform. Can be null on YouTube. */
	id?: string | null;
	/** Line breaks are kept on Instagram and YouTube. */
	text?: string | null;
	/** UTC, ISO 8601. YouTube only shows "3 days ago", so YouTube times are estimates from that, and can be null. */
	published_at?: string | null;
	/** YouTube rounds likes above 1,000 (24K comes back as 24000). */
	likes?: number | null;
	/** Replies to this comment, when the platform shows the count (often null on Instagram). */
	replies?: number | null;
	author?: {
		username?: string | null;
		display_name?: string | null;
		picture?: string | null;
		is_verified?: boolean | null;
	} | null;
	/** Pass to POST /v1/live/comment-replies to read the replies. Null when replies can't be read for this comment. */
	replies_ref?: string | null;
};

export type LeewouLiveCommentsPage = {
	platform?: LeewouPlatform | null;
	/** The order these comments are in. Later pages keep it. */
	sort?: string | null;
	comments?: Array<LeewouLiveComment> | null;
	/** Pass as `cursor` for the next page; null when there are no more. */
	next_cursor?: string | null;
};

export type LeewouLiveCreator = {
	username?: string | null;
	full_name?: string | null;
	/** The creator's id on the platform. */
	id?: string | null;
	picture?: string | null;
	is_verified?: boolean | null;
};

export type LeewouLiveHashtagPage = {
	platform?: LeewouPlatform | null;
	hashtag?: string | null;
	posts?: Array<LeewouLivePost> | null;
	/** Pass as `cursor` for the next page; null when there are no more. */
	next_cursor?: string | null;
};

export type LeewouLiveLinkInBio = {
	service?: string | null;
	url?: string | null;
	username?: string | null;
	name?: string | null;
	bio?: string | null;
	picture?: string | null;
	location?: string | null;
	/** Email addresses shown on the page, lowercase. */
	emails?: Array<string> | null;
	/** Phone and WhatsApp numbers shown on the page, digits with a leading + when the page gives the country code. */
	phones?: Array<string> | null;
	/** Social accounts on the page: instagram, tiktok, youtube, twitter, facebook, snapchat, threads, twitch, linkedin, pinterest, spotify, soundcloud, apple_music, discord, patreon, telegram, whatsapp… */
	socials?: Array<{
		platform?: string | null;
		url?: string | null;
		/** Instagram, TikTok, YouTube, Twitter and Threads handles, without @. */
		username?: string | null;
	}> | null;
	/** The page's other links and products, in page order. Hidden items are left out. */
	links?: Array<{
		title?: string | null;
		url?: string | null;
		kind?: string | null;
		/** Products only. */
		price?: number | null;
		currency?: string | null;
	}> | null;
};

export type LeewouLiveMedia = {
	type?: string | null;
	/** The image or video file. Platform CDN links expire within days. */
	url?: string | null;
	thumbnail?: string | null;
};

export type LeewouLivePlaylistPage = {
	platform?: LeewouPlatform | null;
	/** On the first page. */
	playlist?: {
		id?: string | null;
		title?: string | null;
		owner?: string | null;
		videos_count?: number | null;
	} | null;
	posts?: Array<LeewouLivePost> | null;
	/** Pass as `cursor` for the next page; null when there are no more. */
	next_cursor?: string | null;
};

export type LeewouLivePlaylistSummary = {
	id?: string | null;
	title?: string | null;
	/** Pass to POST /v1/live/playlist to read its videos. */
	url?: string | null;
	thumbnail?: string | null;
	videos_count?: number | null;
};

export type LeewouLivePost = {
	platform?: LeewouPlatform | null;
	/** The post's id on the platform. */
	id?: string | null;
	url?: string | null;
	/** Instagram: image, carousel, video, reel, story. TikTok: video, photo (slideshow). YouTube: video, short, live. */
	type?: string | null;
	/** UTC, ISO 8601, to the second. */
	published_at?: string | null;
	/** YouTube only. */
	title?: string | null;
	/** Line breaks are kept on Instagram and YouTube; TikTok captions come as one line. */
	caption?: string | null;
	/** Videos, rounded to the second. */
	duration_seconds?: number | null;
	/** Platform CDN link (Instagram and TikTok links expire within days). */
	thumbnail?: string | null;
	/** Every image or video in the post, in order (carousel items, slideshow photos). */
	media?: Array<LeewouLiveMedia> | null;
	/** A direct link to the video file when the platform exposes one (TikTok: without watermark when available). Links expire. */
	download_url?: string | null;
	/** Null when the creator hides likes. */
	likes?: number | null;
	comments?: number | null;
	/** Plays on Instagram reels, views on TikTok and YouTube. */
	views?: number | null;
	/** TikTok; Instagram when available. */
	shares?: number | null;
	/** TikTok, when available. */
	saves?: number | null;
	/** Pinned to the top of the profile. Null when unknown. */
	is_pinned?: boolean | null;
	/** The post carries the platform's paid-partnership label. Null when unknown. */
	is_paid_partnership?: boolean | null;
	/** From the caption, lowercase, in order. */
	hashtags?: Array<string> | null;
	/** @handles in the caption, in order. */
	mentions?: Array<string> | null;
	/** Co-authors (Instagram collabs). */
	collaborators?: Array<string> | null;
	/** The sound used (Instagram reels, TikTok). `id` is the platform's sound id when known; it works with POST /v1/live/audio. */
	audio?: {
		id?: string | null;
		title?: string | null;
		artist?: string | null;
	} | null;
	location?: string | null;
	/** Who posted it. `full_name` and `id` can be null. */
	creator?: LeewouLiveCreator | null;
};

export type LeewouLivePostsPage = {
	platform?: LeewouPlatform | null;
	posts?: Array<LeewouLivePost> | null;
	/** Pass as `cursor` for the next page; null when there are no more. */
	next_cursor?: string | null;
};

export type LeewouLiveRepliesPage = {
	platform?: LeewouPlatform | null;
	comments?: Array<LeewouLiveComment> | null;
	/** Pass as `cursor` for the next page; null when there are no more. */
	next_cursor?: string | null;
};

export type LeewouLiveSearchPage = {
	platform?: LeewouPlatform | null;
	query?: string | null;
	users?: Array<LeewouLiveUser> | null;
	/** Pass as `cursor` for the next page; null when there are no more. */
	next_cursor?: string | null;
};

export type LeewouLiveSponsors = {
	platform?: string | null;
	/** The video's id. */
	id?: string | null;
	url?: string | null;
	title?: string | null;
	creator?: LeewouLiveCreator | null;
	/** YouTube's own "Includes paid promotion" label: the creator declared a paid promotion. Null when unknown. */
	is_paid_promotion?: boolean | null;
	/** Brands the video appears to promote, inferred from its description, the links in it, promo codes and what is said. Inferred, not a YouTube field: weigh `confidence` and `evidence`, and expect the creator's own brands or affiliate links now and then. */
	sponsors?: Array<{
		name?: string | null;
		website?: string | null;
		confidence?: string | null;
		/** Up to 3 excerpts that point to this sponsor. */
		evidence?: Array<{
			source?: string | null;
			text?: string | null;
		}> | null;
	}> | null;
	/** Whether what is said in the video was checked too (some videos have no transcript). */
	transcript_checked?: boolean | null;
};

export type LeewouLiveTranscript = {
	platform?: LeewouPlatform | null;
	url?: string | null;
	/** As the platform reports it (code or name). */
	language?: string | null;
	/** The whole transcript. */
	text?: string | null;
	/** Timed lines, when available. */
	segments?: Array<{
		start_seconds?: number | null;
		end_seconds?: number | null;
		text?: string | null;
	}> | null;
};

export type LeewouLiveTrendingPage = {
	platform?: LeewouPlatform | null;
	/** TikTok: the country the feed was read from. */
	region?: string | null;
	posts?: Array<LeewouLivePost> | null;
};

export type LeewouLiveUser = {
	username?: string | null;
	full_name?: string | null;
	id?: string | null;
	url?: string | null;
	picture?: string | null;
	/** YouTube: subscribers (rounded as YouTube shows them). */
	followers?: number | null;
	is_verified?: boolean | null;
};

export type LeewouLocationsResponse = {
	locations?: Array<{
		/** Use in creator.locations or audience.locations. */
		id?: number | null;
		name?: string | null;
		/** Full name, e.g. "Paris, Île-de-France, France". */
		title?: string | null;
		type?: string | null;
		country_code?: string | null;
	}> | null;
};

export type LeewouLookupResponse = {
	creators?: Array<{
		id?: string | null;
		username?: string | null;
		full_name?: string | null;
		picture?: string | null;
		followers?: number | null;
		is_verified?: boolean | null;
	}> | null;
};

/** Social platform. */
export type LeewouPlatform = string;

export type LeewouPost = {
	/** image, video, reel, carousel, short, story... */
	type?: string | null;
	url?: string | null;
	/** YouTube video title (null elsewhere). */
	title?: string | null;
	caption?: string | null;
	published_at?: string | null;
	/** Image link. Instagram and TikTok links are signed and expire within days; download what you need to keep. */
	thumbnail?: string | null;
	/** Null when the creator hides likes. */
	likes?: number | null;
	comments?: number | null;
	/** TikTok and YouTube. */
	views?: number | null;
	/** Instagram reels. */
	plays?: number | null;
	/** TikTok (and some Instagram posts). */
	shares?: number | null;
	/** TikTok. */
	saves?: number | null;
	/** Mentioned handles, without @. */
	mentions?: Array<string> | null;
};

export type LeewouPurchaseIntentJob = {
	/** Job id, for GET /v1/jobs/{id}. */
	id?: string | null;
	type?: string | null;
	/** processing: poll GET /v1/jobs/{id}. completed: result is set. failed: error is set. */
	status?: string | null;
	created_at?: string | null;
	completed_at?: string | null;
	/** The request, as understood (handles resolved, emails normalized). */
	input?: LeewouPurchaseIntentRequest | null;
	result?: LeewouPurchaseIntentResult | null;
	error?: {
		/** Machine-readable error code (see Errors). */
		code?: string | null;
		message?: string | null;
		details?: LeewouJsonValue | null;
	} | null;
	/** Credits this request cost, once the job has ended: 0 when it failed, or when this request reused a recent identical job. Null while the job runs. */
	credits_charged?: number | null;
};

export type LeewouPurchaseIntentRequest = {
	platform?: LeewouPlatform | null;
	/** Handle (with or without @) or profile link. */
	username?: string | null;
};

export type LeewouPurchaseIntentResult = {
	platform?: LeewouPlatform | null;
	username?: string | null;
	/** Comments read across the posts below. */
	comments_analyzed?: number | null;
	/** Comments that show intent to buy (asking for price, a link, where to buy...). */
	purchase_intent_comments?: number | null;
	/** purchase_intent_comments / comments_analyzed. Null when no comments were analyzed. */
	purchase_intent_share?: number | null;
	/** Comment sentiment counts and shares. */
	sentiment?: {
		positive?: number | null;
		neutral?: number | null;
		negative?: number | null;
		positive_share?: number | null;
		neutral_share?: number | null;
		negative_share?: number | null;
	} | null;
	/** The posts whose comments were read: usually 5 of the creator's popular posts, which may be months old. */
	posts?: Array<{
		url?: string | null;
		/** False when the post's comments couldn't be read (removed or turned off). */
		analyzed?: boolean | null;
		/** Comments analyzed on this post. Null when its own breakdown isn't available. */
		comments?: number | null;
		purchase_intent_comments?: number | null;
		positive?: number | null;
		neutral?: number | null;
		negative?: number | null;
	}> | null;
};

export type LeewouReachEstimateJob = {
	/** Job id, for GET /v1/jobs/{id}. */
	id?: string | null;
	type?: string | null;
	/** processing: poll GET /v1/jobs/{id}. completed: result is set. failed: error is set. */
	status?: string | null;
	created_at?: string | null;
	completed_at?: string | null;
	/** The request, as understood (handles resolved, emails normalized). */
	input?: {
		platform?: string | null;
		username?: string | null;
		content_type?: string | null;
		format?: string | null;
	} | null;
	result?: LeewouReachEstimateResult | null;
	error?: {
		/** Machine-readable error code (see Errors). */
		code?: string | null;
		message?: string | null;
		details?: LeewouJsonValue | null;
	} | null;
	/** Credits this request cost, once the job has ended: 0 when it failed, or when this request reused a recent identical job. Null while the job runs. */
	credits_charged?: number | null;
};

export type LeewouReachEstimateResult = {
	platform?: string | null;
	username?: string | null;
	content_type?: string | null;
	format?: string | null;
	/** Estimated accounts reached by one new piece of this content. */
	estimated_reach?: number | null;
	/** Estimated views of it, repeat views included. */
	estimated_impressions?: number | null;
};

export type LeewouReportPreparing = {
	/** The report is being prepared; nothing was charged. */
	status?: string | null;
	platform?: LeewouPlatform | null;
	username?: string | null;
	/** When to ask again (also the Retry-After header): about 20 minutes. */
	retry_after_seconds?: number | null;
	message?: string | null;
};

export type LeewouRequestLogResponse = {
	has_more?: boolean | null;
	/** Pass as starting_after for the next page. */
	next_cursor?: string | null;
	requests?: Array<{
		/** The request id (the X-Request-Id header of that response). */
		id?: string | null;
		/** When the request arrived (ISO 8601, UTC). */
		at?: string | null;
		method?: string | null;
		/** The path called, without the query string. */
		path?: string | null;
		operation?: string | null;
		endpoint?: string | null;
		/** HTTP status of the answer. */
		status?: number | null;
		/** error.code of a failed request. */
		error_code?: string | null;
		/** What the response said it cost (X-Credits-Charged). Jobs and exports settle later: see GET /v1/account/usage for their final cost. */
		credits_charged?: number | null;
		duration_ms?: number | null;
		/** An Idempotency-Key replay (never charged). */
		replayed?: boolean | null;
		/** The job or export the request started or read. */
		ref?: string | null;
		api_key_id?: string | null;
		/** The client address the request came from. */
		ip?: string | null;
	}> | null;
};

export type LeewouSearchResponse = {
	/** Creators matching the filters. */
	total?: number | null;
	page?: number | null;
	page_size?: number | null;
	has_more?: boolean | null;
	/** How deep results can be paged (10,000). */
	max_results?: number | null;
	creators?: Array<LeewouCreatorCard> | null;
	/** Adjustments made to the request, e.g. a city widened to its country. */
	warnings?: Array<string> | null;
};

export type LeewouStatusResponse = {
	status?: string | null;
	version?: string | null;
	time?: string | null;
};

export type LeewouTopicsResponse = {
	topics?: Array<{
		/** Use as-is in content.topics. */
		tag?: string | null;
		/** True for the tag that matches the query exactly. */
		exact?: boolean | null;
		/** Posts using the tag, when the source gives a count; usually null. */
		posts?: number | null;
	}> | null;
};

export type LeewouUsageResponse = {
	from?: string | null;
	to?: string | null;
	/** All requests, including failed ones and free endpoints. */
	requests?: number | null;
	/** Successful requests to endpoints that cost credits. */
	billable_requests?: number | null;
	/** Credits charged in the period, jobs and exports included, refunds taken off. */
	credits_charged?: number | null;
	days?: Array<{
		/** UTC day, YYYY-MM-DD. */
		date?: string | null;
		requests?: number | null;
		billable_requests?: number | null;
		credits_charged?: number | null;
	}> | null;
	/** Most credits first. */
	endpoints?: Array<{
		/** The endpoint's operation id, e.g. getCreatorReport. */
		operation?: string | null;
		endpoint?: string | null;
		/** Whether calls to it cost credits. */
		billable?: boolean | null;
		requests?: number | null;
		billable_requests?: number | null;
		credits_charged?: number | null;
	}> | null;
};

export type LeewouOperationInputs = {
	'account.get': Record<string, never>;
	'account.getBilling': Record<string, never>;
	'account.getCredits': Record<string, never>;
	'account.getUsage': {
		/** First day, YYYY-MM-DD (default: 29 days before `to`). */
		from?: string;
		/** Last day, YYYY-MM-DD (default: today). */
		to?: string;
		/** all: every key of the workspace; current: the key making this request. */
		key?: 'all' | 'current';
		/** Only this endpoint, by operation id (e.g. getCreatorReport). */
		operation?: string;
	};
	'account.listRequests': {
		/** From this day (YYYY-MM-DD, UTC) or instant (ISO 8601). */
		from?: string;
		/** Up to and including this day, or up to this instant. */
		to?: string;
		/** all: every key of the workspace; current: the key making this request. */
		key?: 'all' | 'current';
		/** Only this endpoint, by operation id. */
		operation?: string;
		/** success: status below 400; error: 400 and above. */
		outcome?: 'success' | 'error';
		/** Only this HTTP status. */
		status?: number;
		/** Results to return, 1–100. */
		limit?: number;
		/** A request id: return the requests before it. */
		starting_after?: string;
	};
	'analyses.analyzePurchaseIntent': {
		platform: LeewouPlatformInput;
		/** Handle (with or without @) or profile link. */
		username: string;
	};
	'analyses.compareAudiences': {
		platform: LeewouPlatformInput;
		/** 2 to 10 creators on the same platform. */
		usernames: Array<string>;
	};
	'analyses.estimateReach': {
		/** instagram (the only platform with estimates). */
		platform: 'instagram';
		/** Handle (with or without @) or profile link. */
		username: string;
		/** The kind of content to estimate. */
		content_type?: 'reel' | 'post' | 'story';
		/** Stories only: image or video (default video). Posts are image posts; for a video use content_type reel. Reels take no format. */
		format?: 'image' | 'video';
	};
	'analyses.findBrandCollaborations': {
		platform: LeewouPlatformInput;
		/** A brand: its handle (gymshark, @gymshark), hashtag or name. Returns recent posts about it and the creators behind them. */
		brand?: string;
		/** Or a creator: returns the brands in their sponsored posts. Set brand or creator, not both. */
		creator?: string;
		/** How posts match the brand. mention (Instagram only, the default there): posts that tag @brand. hashtag (default on TikTok and YouTube): #brand. keyword: the words in the caption. */
		match?: 'mention' | 'hashtag' | 'keyword';
		/** Posts to read, 10 to 100 (brand searches). */
		limit?: number;
	};
	'analyses.findByEmail': {
		/** 1 to 25 email addresses. Case doesn't matter; duplicates are merged. */
		emails: Array<string>;
	};
	'analyses.getJob': {
		/** Job id (job_…). */
		id: string;
	};
	'creators.downloadReport': {
		platform: LeewouPlatformInput;
		/** Handle (leomessi or @leomessi) or profile link (https://www.instagram.com/leomessi). YouTube also takes a channel id (UC…). A link to one of the creator's posts, reels or videos (or a TikTok share link) works too: it stands for the creator who posted it. */
		username: string;
	};
	'creators.getContacts': {
		platform: LeewouPlatformInput;
		/** Handle (leomessi or @leomessi) or profile link (https://www.instagram.com/leomessi). YouTube also takes a channel id (UC…). A link to one of the creator's posts, reels or videos (or a TikTok share link) works too: it stands for the creator who posted it. */
		username: string;
	};
	'creators.getProfile': {
		platform: LeewouPlatformInput;
		/** Handle (leomessi or @leomessi) or profile link (https://www.instagram.com/leomessi). YouTube also takes a channel id (UC…). A link to one of the creator's posts, reels or videos (or a TikTok share link) works too: it stands for the creator who posted it. */
		username: string;
	};
	'creators.getReport': {
		platform: LeewouPlatformInput;
		/** Handle (leomessi or @leomessi) or profile link (https://www.instagram.com/leomessi). YouTube also takes a channel id (UC…). A link to one of the creator's posts, reels or videos (or a TikTok share link) works too: it stands for the creator who posted it. */
		username: string;
		/** Return only these sections (profile fields always come back). Default: all. stats: stats and content_mix; benchmark: engagement_benchmark; growth: growth; pricing: pricing; content: interests, brand_affinity, hashtags, mentions, topics; posts: posts; similar: similar_creators; contacts:… */
		sections?: Array<
			| 'stats'
			| 'benchmark'
			| 'growth'
			| 'pricing'
			| 'content'
			| 'posts'
			| 'audience'
			| 'engagers'
			| 'similar'
			| 'contacts'
		>;
		/** full: the CreatorReport below. summary: a compact digest for AI agents (a few thousand tokens) in its own, looser shape: plain-language keys (overview, audience, engagers, content, posts, growth, pricing), percentages as numbers from 0 to 100, lists cut to the top entries, and a `format:… */
		format?: 'full' | 'summary';
	};
	'creators.lookup': {
		/** Social platform. */
		platform: 'instagram' | 'tiktok' | 'youtube';
		/** Part of a handle or name. */
		query: string;
		/** Results to return, 1–10. */
		limit?: number;
	};
	'creators.search': {
		platform: LeewouPlatformInput;
		filters?: {
			creator?: LeewouCreatorFiltersInput;
			content?: LeewouContentFiltersInput;
			audience?: LeewouAudienceFiltersInput;
		};
		sort?: {
			/** Default: relevance when content.topics or content.similar_to is set; else keyword_relevance when content.keywords is set (to keep a niche and get bigger creators, raise creator.followers.min rather than sorting by followers); else audience_relevance when audience.similar_to is set; else… */
			by?:
				| 'followers'
				| 'engagement_rate'
				| 'avg_likes'
				| 'avg_views'
				| 'posts_count'
				| 'follower_growth'
				| 'likes_growth'
				| 'views_growth'
				| 'relevance'
				| 'keyword_relevance'
				| 'audience_relevance'
				| 'audience_location'
				| 'audience_language'
				| 'audience_gender'
				| 'audience_age'
				| 'audience_interests'
				| 'audience_brands';
			direction?: 'desc' | 'asc';
		};
		/** What average likes, average views and engagement rate mean, in filters, sorts and the rows returned. */
		metrics?: {
			/** How per-post averages are computed: median (default, less swayed by one viral post) or mean. */
			method?: 'median' | 'mean';
			/** YouTube only. Compute the metrics from long videos, Shorts or streams only. It doesn't filter channels by what they post. */
			content_type?: 'all' | 'videos' | 'shorts' | 'streams';
		};
		/** Leave out creators already saved in any of your workspace's lists. */
		exclude_saved?: boolean;
		/** Leave out creators your workspace hid from search results in the app (as the app does). */
		exclude_hidden?: boolean;
		/** 1-based page number. */
		page?: number;
		/** Results per page, up to 50. */
		page_size?: number;
	};
	'dictionaries.listBrands': {
		/** Instagram only (the default). */
		platform?: 'instagram';
		/** Part of a brand name, e.g. "nik". */
		query: string;
		/** Results to return, 1–50. */
		limit?: number;
	};
	'dictionaries.listCategories': {
		/** Part of a category name. */
		query?: string;
		/** Results to return, 1–100. */
		limit?: number;
	};
	'dictionaries.listHashtags': {
		/** instagram or tiktok. */
		platform: 'instagram' | 'tiktok';
		/** A word, with or without #. */
		query: string;
		/** Results to return, 1–50. */
		limit?: number;
	};
	'dictionaries.listInterests': {
		/** Instagram only (the default). */
		platform?: 'instagram';
	};
	'dictionaries.listLanguages': {
		/** Social platform. */
		platform: 'instagram' | 'tiktok' | 'youtube';
	};
	'dictionaries.listLocations': {
		/** Social platform. */
		platform: 'instagram' | 'tiktok' | 'youtube';
		/** Place name, e.g. "Par". */
		query: string;
		/** Results to return, 1–50. */
		limit?: number;
	};
	'dictionaries.listTopics': {
		/** Social platform. */
		platform: 'instagram' | 'tiktok' | 'youtube';
		/** A word, with or without #. */
		query: string;
		/** Results to return, 1–50. */
		limit?: number;
	};
	'exports.download': {
		/** List id. */
		listId: string;
		/** Export id. */
		exportId: string;
	};
	'exports.get': {
		/** List id. */
		listId: string;
		/** Export id. */
		exportId: string;
	};
	'exports.start': {
		/** List id. */
		listId: string;
		format?: 'csv' | 'xlsx';
		/** Add audience columns (ages, genders, countries, interests, credibility). Costs a report's price (65 credits) per creator, free for creators whose report you paid for in the last 30 days, and makes their report free for 30 days. Up to 50 creators. */
		include_audience?: boolean;
		/** Only creators that weren't in a previous export of this list. */
		only_not_exported?: boolean;
	};
	'lists.addCreators': {
		/** List id. */
		listId: string;
		/** Up to 50 creators per call. */
		creators: Array<{
			/** Handle (with or without @) or profile link. */
			username: string;
			/** Defaults to the list's platform, else instagram. */
			platform?: LeewouPlatformInput;
		}>;
	};
	'lists.create': {
		/** Unique in the workspace. */
		name: string;
		description?: string;
		/** Only creators from this platform; omit for any. */
		platform?: LeewouPlatformInput;
	};
	'lists.delete': {
		/** List id. */
		listId: string;
	};
	'lists.get': {
		/** List id. */
		listId: string;
	};
	'lists.list': {
		/** Only lists for this platform. */
		platform?: 'instagram' | 'tiktok' | 'youtube';
		/** Part of the list name. */
		query?: string;
		page?: number;
		page_size?: number;
	};
	'lists.listCreators': {
		/** List id. */
		listId: string;
		/** Part of a handle or name. */
		query?: string;
		/** Only creators with this outreach status. */
		status?: string;
		page?: number;
		page_size?: number;
	};
	'lists.removeCreator': {
		/** List id. */
		listId: string;
		/** The creator's entry id in the list (`id` of a ListCreator). */
		entryId: string;
	};
	'lists.rename': {
		/** List id. */
		listId: string;
		name?: string;
		description?: string;
	};
	'live.getAudio': {
		/** A sound link (instagram.com/reels/audio/…, tiktok.com/music/…) or its id. */
		audio: string;
		/** Required with a bare id; read from the link otherwise. */
		platform?: 'instagram' | 'tiktok';
		/** `next_cursor` from the previous page. Omit for the first page. */
		cursor?: string;
	};
	'live.getHashtag': {
		platform: LeewouPlatformInput;
		/** With or without #. */
		hashtag: string;
		/** `next_cursor` from the previous page. Omit for the first page. */
		cursor?: string;
	};
	'live.getLinkInBio': {
		/** A Linktree, Komi, Pillar, lnk.bio or Linkme page, like https://linktr.ee/name. */
		url: string;
	};
	'live.getPlaylist': {
		/** A YouTube playlist link (…?list=…). */
		url?: string;
		/** Or the playlist id. */
		playlist_id?: string;
		/** `next_cursor` from the previous page. Omit for the first page. */
		cursor?: string;
	};
	'live.getPost': {
		/** The post, reel, video or short link. */
		url: string;
		/** Optional: read from the link. */
		platform?: LeewouPlatformInput;
	};
	'live.getSponsors': {
		/** A YouTube video or Short link. */
		url: string;
		/** Optional: read from the link (YouTube only). */
		platform?: LeewouPlatformInput;
		/** Two-letter code of the transcript language to check, like en. Default: the video's own. */
		language?: string;
	};
	'live.getTranscript': {
		/** A video, reel or short link. */
		url: string;
		platform?: LeewouPlatformInput;
		/** Preferred language code (YouTube and TikTok), e.g. en. */
		language?: string;
	};
	'live.listChannelPlaylists': {
		/** youtube (only YouTube channels have playlists). */
		platform: 'youtube';
		/** Channel handle (with or without @), channel link or channel id (UC…). */
		username: string;
		/** `next_cursor` from the previous page. Omit for the first page. */
		cursor?: string;
	};
	'live.listComments': {
		/** The post, reel, video or short link. */
		url: string;
		platform?: LeewouPlatformInput;
		/** Preferred order: `top` (the platform's ranking) or `newest`. Default: newest on Instagram, top on TikTok and YouTube. TikTok comments only come in top order. If the preferred order can't be served right now you still get comments, and `sort` in the answer says which order they're in. */
		sort?: 'top' | 'newest';
		/** `next_cursor` from the previous page. Omit for the first page. */
		cursor?: string;
	};
	'live.listPosts': {
		platform: LeewouPlatformInput;
		/** Handle (with or without @) or profile link. YouTube also takes a channel id (UC…). A link to one of the creator's posts or videos works too. */
		username: string;
		/** Instagram: posts (default), reels, tagged, stories. TikTok: videos (default). YouTube: videos (default), shorts, lives. */
		type?:
			| 'posts'
			| 'reels'
			| 'tagged'
			| 'stories'
			| 'videos'
			| 'shorts'
			| 'lives';
		/** TikTok and YouTube: latest (default) or popular. */
		sort?: 'latest' | 'popular';
		/** `next_cursor` from the previous page. Omit for the first page. */
		cursor?: string;
	};
	'live.listReplies': {
		/** `replies_ref` from a comment (all platforms). */
		replies_ref?: string;
		/** Or the post link with comment_id (Instagram and TikTok). */
		url?: string;
		comment_id?: string;
		platform?: LeewouPlatformInput;
		/** `next_cursor` from the previous page. Omit for the first page. */
		cursor?: string;
	};
	'live.listTrending': {
		platform: LeewouPlatformInput;
		/** TikTok only: two-letter country to read the feed from (default US). Posts lean towards that country but aren't limited to it. */
		region?: string;
	};
	'live.searchAccounts': {
		platform: LeewouPlatformInput;
		/** A name, handle or keyword. */
		query: string;
		/** `next_cursor` from the previous page. Omit for the first page. */
		cursor?: string;
	};
	'service.getStatus': Record<string, never>;
};

export type LeewouOperationOutputs = {
	'account.get': LeewouAccountResponse;
	'account.getBilling': LeewouBillingResponse;
	'account.getCredits': LeewouCreditsResponse;
	'account.getUsage': LeewouUsageResponse;
	'account.listRequests': LeewouRequestLogResponse;
	'analyses.analyzePurchaseIntent': LeewouPurchaseIntentJob;
	'analyses.compareAudiences': LeewouAudienceOverlapJob;
	'analyses.estimateReach': LeewouReachEstimateJob;
	'analyses.findBrandCollaborations': LeewouBrandCollaborationsJob;
	'analyses.findByEmail': LeewouEmailLookupJob;
	'analyses.getJob': LeewouJob;
	'creators.downloadReport': FileOutput;
	'creators.getContacts': LeewouContactsResponse;
	'creators.getProfile': LeewouCreatorProfile;
	'creators.getReport':
		| (LeewouCreatorReport | LeewouReportPreparing)
		| LeewouReportPreparing;
	'creators.lookup': LeewouLookupResponse;
	'creators.search': LeewouSearchResponse;
	'dictionaries.listBrands': LeewouBrandsResponse;
	'dictionaries.listCategories': LeewouCategoriesResponse;
	'dictionaries.listHashtags': LeewouHashtagsResponse;
	'dictionaries.listInterests': LeewouInterestsResponse;
	'dictionaries.listLanguages': LeewouLanguagesResponse;
	'dictionaries.listLocations': LeewouLocationsResponse;
	'dictionaries.listTopics': LeewouTopicsResponse;
	'exports.download': FileOutput;
	'exports.get': LeewouListExport;
	'exports.start': LeewouListExport;
	'lists.addCreators': LeewouAddCreatorsResult;
	'lists.create': LeewouList;
	'lists.delete': LeewouDeleted;
	'lists.get': LeewouList;
	'lists.list': LeewouListsPage;
	'lists.listCreators': LeewouListCreatorsPage;
	'lists.removeCreator': LeewouDeleted;
	'lists.rename': LeewouList;
	'live.getAudio': LeewouLiveAudioPage;
	'live.getHashtag': LeewouLiveHashtagPage;
	'live.getLinkInBio': LeewouLiveLinkInBio;
	'live.getPlaylist': LeewouLivePlaylistPage;
	'live.getPost': LeewouLivePost;
	'live.getSponsors': LeewouLiveSponsors;
	'live.getTranscript': LeewouLiveTranscript;
	'live.listChannelPlaylists': LeewouLiveChannelPlaylistsPage;
	'live.listComments': LeewouLiveCommentsPage;
	'live.listPosts': LeewouLivePostsPage;
	'live.listReplies': LeewouLiveRepliesPage;
	'live.listTrending': LeewouLiveTrendingPage;
	'live.searchAccounts': LeewouLiveSearchPage;
	'service.getStatus': LeewouStatusResponse;
};
