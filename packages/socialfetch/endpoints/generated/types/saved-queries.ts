// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
// `unknown`: Social Fetch's spec leaves these values open, such as scraped page data or the
// parameters of whichever endpoint a job or monitor runs.
export type Author = {
	id?: string | null;
	name?: string | null;
};
export type Channel = {
	id?: string | null;
	kind?: 'slack' | 'teams' | (string & {}) | null;
	name?: string | null;
	url?: string | null;
	summary?: boolean | null;
	alerts?: boolean | null;
	status?: 'active' | 'disabled' | (string & {}) | null;
	consecutiveFailures?: number | null;
	lastError?: string | null;
	lastFailedAt?: string | null;
	lastDeliveredAt?: string | null;
	disabledAt?: string | null;
	createdAt?: string | null;
};
export type Check = {
	id?: string | null;
	status?: 'running' | 'done' | 'stopped' | 'failed' | (string & {}) | null;
	reason?:
		| 'balance'
		| 'key_budget'
		| 'cap'
		| 'zero_retention'
		| 'key_revoked'
		| 'unavailable'
		| 'expired'
		| 'stopped'
		| 'paused'
		| 'workspace_inactive'
		| 'attempts'
		| 'max_credits'
		| (string & {})
		| null
		| null;
	sentiment?: boolean | null;
	insights?: boolean | null;
	total?: number | null;
	processed?: number | null;
	checked?: number | null;
	creditsCharged?: number | null;
	startedAt?: string | null;
	finishedAt?: string | null;
};
export type Data = {
	every?: 'week' | 'month' | (string & {}) | null | null;
	nextAt?: string | null;
	lastSentAt?: string | null;
	recipients?: number | null;
	channels?: number | null;
};
export type History = {
	id?: string | null;
	days?: number | null;
	status?: 'running' | 'stopped' | 'done' | 'at_limit' | (string & {}) | null;
	reason?:
		| 'ceiling'
		| 'month'
		| 'balance'
		| 'passes'
		| (string & {})
		| null
		| null;
	requestedAt?: string | null;
	finishedAt?: string | null;
	since?: string | null;
	until?: string | null;
	readBackTo?: string | null;
	maxCredits?: number | null;
	creditsCharged?: number | null;
	passes?: number | null;
	platforms?: Array<{
		platform?:
			| 'twitter'
			| 'reddit'
			| 'youtube'
			| 'tiktok'
			| 'linkedin'
			| 'instagram'
			| 'threads'
			| 'mastodon'
			| 'bluesky'
			| 'hackernews'
			| 'facebook'
			| 'google_news'
			| 'web'
			| 'dev_to'
			| 'substack'
			| 'stack_overflow'
			| 'lemmy'
			| 'spotify'
			| (string & {})
			| null;
		text?: string | null;
		full?: boolean | null;
	}> | null;
};
export type ListsIn = {
	url?: string | null;
	pageUrl?: string | null;
	title?: string | null;
	site?: string | null;
	kind?: string | null;
	position?: number | null;
	listSize?: number | null;
	previousPosition?: number | null;
	listedBefore?: boolean | null;
	readBefore?: boolean | null;
	competitors?: Array<{
		name?: string | null;
		position?: number | null;
	}> | null;
	linksToYou?:
		| 'follow'
		| 'nofollow'
		| 'linked'
		| 'none'
		| (string & {})
		| null
		| null;
	mentioned?: boolean | null;
	source?: 'topic' | 'competitor' | (string & {}) | null;
	checkedAt?: string | null;
	firstCheckedAt?: string | null;
};
export type Note = {
	id?: string | null;
	author?: Author | null;
	body?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};
export type Page = {
	hasMore?: boolean | null;
	nextCursor?: string | null;
};
export type Platform = {
	platform?:
		| 'twitter'
		| 'reddit'
		| 'youtube'
		| 'tiktok'
		| 'linkedin'
		| 'instagram'
		| 'threads'
		| 'mastodon'
		| 'bluesky'
		| 'hackernews'
		| 'facebook'
		| 'google_news'
		| 'web'
		| 'dev_to'
		| 'substack'
		| 'stack_overflow'
		| 'lemmy'
		| 'spotify'
		| (string & {})
		| null;
	posts?: number | null;
	stories?: number | null;
};
export type Querie = {
	savedQueryId?: string | null;
	posts?: number | null;
	share?: number | null;
};
export type Recipient = {
	id?: string | null;
	email?: string | null;
	summary?: boolean | null;
	alerts?: boolean | null;
	status?:
		| 'pending'
		| 'confirmed'
		| 'unsubscribed'
		| 'declined'
		| (string & {})
		| null;
	confirmedAt?: string | null;
	bouncedAt?: string | null;
	createdAt?: string | null;
};
export type ReviewPage = {
	id?: string | null;
	site?:
		| 'trustpilot'
		| 'g2'
		| 'app_store'
		| 'google_play'
		| 'tripadvisor'
		| 'yelp'
		| 'steam'
		| 'product_hunt'
		| (string & {})
		| null;
	url?: string | null;
	externalId?: string | null;
	country?: string | null;
	language?: string | null;
	label?: string | null;
	addedAt?: string | null;
	lastSeenAt?: string | null;
	lastFetchedAt?: string | null;
	lastError?: string | null;
};
export type Runs = {
	id?: string | null;
	versionId?: string | null;
	trigger?: 'schedule' | 'manual' | (string & {}) | null;
	status?:
		| 'running'
		| 'succeeded'
		| 'partial'
		| 'failed'
		| (string & {})
		| null;
	startedAt?: string | null;
	finishedAt?: string | null;
	creditsCharged?: number | null;
	matchesFound?: number | null;
	matchesNew?: number | null;
	platforms?: Array<{
		platform?:
			| 'twitter'
			| 'reddit'
			| 'youtube'
			| 'tiktok'
			| 'linkedin'
			| 'instagram'
			| 'threads'
			| 'mastodon'
			| 'bluesky'
			| 'hackernews'
			| 'facebook'
			| 'google_news'
			| 'web'
			| 'dev_to'
			| 'substack'
			| 'stack_overflow'
			| 'lemmy'
			| 'spotify'
			| (string & {})
			| null;
		status?:
			| 'exhausted'
			| 'capped'
			| 'budget'
			| 'deadline'
			| 'unsearchable'
			| 'failed'
			| 'interrupted'
			| (string & {})
			| null;
		coverage?: 'full' | 'partial' | 'none' | (string & {}) | null;
		notes?: Array<string> | null;
		searchTerms?: Array<string> | null;
		fetched?: number | null;
		matched?: number | null;
		filtered?: number | null;
		excludedByAuthor?: number | null;
		excludedByCountry?: number | null;
		withCountry?: number | null;
		creditsCharged?: number | null;
		creditsPerPage?: number | null;
		creditsToInclude?: number | null;
		linkCredits?: number | null;
		errors?: Record<string, number> | null;
		unevaluableFields?: Array<string> | null;
	}> | null;
	lookBackDays?: number | null;
	maxCredits?: number | null;
	error?: string | null;
	errorCode?:
		| 'insufficient_credits'
		| 'api_key_limit'
		| 'api_key_revoked'
		| 'all_platforms_failed'
		| 'results_not_kept'
		| 'did_not_finish'
		| 'query_changed'
		| 'query_stopped'
		| 'workspace_inactive'
		| 'zero_retention'
		| (string & {})
		| null
		| null;
};
export type SavedQuery = {
	id?: string | null;
	name?: string | null;
	query?: string | null;
	syntax?:
		| 'native'
		| 'x'
		| 'onclusive'
		| 'talkwalker'
		| 'brandwatch'
		| 'meltwater'
		| (string & {})
		| null;
	normalizedQuery?: string | null;
	versionId?: string | null;
	platforms?: Array<
		| 'twitter'
		| 'reddit'
		| 'youtube'
		| 'tiktok'
		| 'linkedin'
		| 'instagram'
		| 'threads'
		| 'mastodon'
		| 'bluesky'
		| 'hackernews'
		| 'facebook'
		| 'google_news'
		| 'web'
		| 'dev_to'
		| 'substack'
		| 'stack_overflow'
		| 'lemmy'
		| 'spotify'
		| (string & {})
	> | null;
	maxCreditsPerRun?: number | null;
	cadenceMinutes?: number | null;
	monthlyCreditCap?: number | null;
	spentThisMonth?: number | null;
	status?: 'active' | 'paused' | 'capped' | 'broken' | (string & {}) | null;
	statusReason?: string | null;
	nextRunAt?: string | null;
	lastRunAt?: string | null;
	webhookEndpointId?: string | null;
	alertThreshold?: {
		posts?: number | null;
		window?: 'hour' | 'day' | (string & {}) | null;
	} | null;
	spikeSensitivity?: 'low' | 'normal' | 'high' | (string & {}) | null;
	summaryLanguage?:
		| 'en'
		| 'es'
		| 'fr'
		| 'de'
		| 'it'
		| 'pt'
		| 'nl'
		| 'sv'
		| 'da'
		| 'no'
		| 'fi'
		| 'pl'
		| 'cs'
		| 'ro'
		| 'hu'
		| 'el'
		| 'tr'
		| 'ru'
		| 'uk'
		| 'ar'
		| 'he'
		| 'hi'
		| 'id'
		| 'th'
		| 'vi'
		| 'ja'
		| 'ko'
		| 'zh'
		| (string & {})
		| null;
	negativeSpikeAlert?: boolean | null;
	alertDailyCap?: number | null;
	briefing?: 'daily' | 'weekly' | (string & {}) | null | null;
	briefingTime?: {
		hour?: number | null;
		timeZone?: string | null;
	} | null;
	noise?: Array<
		'jobs' | 'giveaways' | 'crypto-spam' | 'spam' | 'copies' | (string & {})
	> | null;
	sentiment?: boolean | null;
	lookUpFollowers?: boolean | null;
	insights?: {
		about?: string | null;
		questions?: Array<string> | null;
	} | null;
	spokenVideos?: number | null;
	pageCheckPages?: number | null;
	brief?: string | null;
	platformSearches?: {
		twitter?: Array<string> | null;
		reddit?: Array<string> | null;
		youtube?: Array<string> | null;
		tiktok?: Array<string> | null;
		linkedin?: Array<string> | null;
		instagram?: Array<string> | null;
		threads?: Array<string> | null;
		mastodon?: Array<string> | null;
		bluesky?: Array<string> | null;
		hackernews?: Array<string> | null;
		google_news?: Array<string> | null;
		web?: Array<string> | null;
		dev_to?: Array<string> | null;
		substack?: Array<string> | null;
		stack_overflow?: Array<string> | null;
		lemmy?: Array<string> | null;
		spotify?: Array<string> | null;
	} | null;
	countries?: Array<
		| 'AD'
		| 'AE'
		| 'AF'
		| 'AG'
		| 'AI'
		| 'AL'
		| 'AM'
		| 'AO'
		| 'AQ'
		| 'AR'
		| 'AS'
		| 'AT'
		| 'AU'
		| 'AW'
		| 'AX'
		| 'AZ'
		| 'BA'
		| 'BB'
		| 'BD'
		| 'BE'
		| 'BF'
		| 'BG'
		| 'BH'
		| 'BI'
		| 'BJ'
		| 'BL'
		| 'BM'
		| 'BN'
		| 'BO'
		| 'BQ'
		| 'BR'
		| 'BS'
		| 'BT'
		| 'BV'
		| 'BW'
		| 'BY'
		| 'BZ'
		| 'CA'
		| 'CC'
		| 'CD'
		| 'CF'
		| 'CG'
		| 'CH'
		| 'CI'
		| 'CK'
		| 'CL'
		| 'CM'
		| 'CN'
		| 'CO'
		| 'CR'
		| 'CU'
		| 'CV'
		| 'CW'
		| 'CX'
		| 'CY'
		| 'CZ'
		| 'DE'
		| 'DJ'
		| 'DK'
		| 'DM'
		| 'DO'
		| 'DZ'
		| 'EC'
		| 'EE'
		| 'EG'
		| 'EH'
		| 'ER'
		| 'ES'
		| 'ET'
		| 'FI'
		| 'FJ'
		| 'FK'
		| 'FM'
		| 'FO'
		| 'FR'
		| 'GA'
		| 'GB'
		| 'GD'
		| 'GE'
		| 'GF'
		| 'GG'
		| 'GH'
		| 'GI'
		| 'GL'
		| 'GM'
		| 'GN'
		| 'GP'
		| 'GQ'
		| 'GR'
		| 'GS'
		| 'GT'
		| 'GU'
		| 'GW'
		| 'GY'
		| 'HK'
		| 'HM'
		| 'HN'
		| 'HR'
		| 'HT'
		| 'HU'
		| 'ID'
		| 'IE'
		| 'IL'
		| 'IM'
		| 'IN'
		| 'IO'
		| 'IQ'
		| 'IR'
		| 'IS'
		| 'IT'
		| 'JE'
		| 'JM'
		| 'JO'
		| 'JP'
		| 'KE'
		| 'KG'
		| 'KH'
		| 'KI'
		| 'KM'
		| 'KN'
		| 'KP'
		| 'KR'
		| 'KW'
		| 'KY'
		| 'KZ'
		| 'LA'
		| 'LB'
		| 'LC'
		| 'LI'
		| 'LK'
		| 'LR'
		| 'LS'
		| 'LT'
		| 'LU'
		| 'LV'
		| 'LY'
		| 'MA'
		| 'MC'
		| 'MD'
		| 'ME'
		| 'MF'
		| 'MG'
		| 'MH'
		| 'MK'
		| 'ML'
		| 'MM'
		| 'MN'
		| 'MO'
		| 'MP'
		| 'MQ'
		| 'MR'
		| 'MS'
		| 'MT'
		| 'MU'
		| 'MV'
		| 'MW'
		| 'MX'
		| 'MY'
		| 'MZ'
		| 'NA'
		| 'NC'
		| 'NE'
		| 'NF'
		| 'NG'
		| 'NI'
		| 'NL'
		| 'NO'
		| 'NP'
		| 'NR'
		| 'NU'
		| 'NZ'
		| 'OM'
		| 'PA'
		| 'PE'
		| 'PF'
		| 'PG'
		| 'PH'
		| 'PK'
		| 'PL'
		| 'PM'
		| 'PN'
		| 'PR'
		| 'PS'
		| 'PT'
		| 'PW'
		| 'PY'
		| 'QA'
		| 'RE'
		| 'RO'
		| 'RS'
		| 'RU'
		| 'RW'
		| 'SA'
		| 'SB'
		| 'SC'
		| 'SD'
		| 'SE'
		| 'SG'
		| 'SH'
		| 'SI'
		| 'SJ'
		| 'SK'
		| 'SL'
		| 'SM'
		| 'SN'
		| 'SO'
		| 'SR'
		| 'SS'
		| 'ST'
		| 'SV'
		| 'SX'
		| 'SY'
		| 'SZ'
		| 'TC'
		| 'TD'
		| 'TF'
		| 'TG'
		| 'TH'
		| 'TJ'
		| 'TK'
		| 'TL'
		| 'TM'
		| 'TN'
		| 'TO'
		| 'TR'
		| 'TT'
		| 'TV'
		| 'TW'
		| 'TZ'
		| 'UA'
		| 'UG'
		| 'UM'
		| 'US'
		| 'UY'
		| 'UZ'
		| 'VA'
		| 'VC'
		| 'VE'
		| 'VG'
		| 'VI'
		| 'VN'
		| 'VU'
		| 'WF'
		| 'WS'
		| 'XK'
		| 'YE'
		| 'YT'
		| 'ZA'
		| 'ZM'
		| 'ZW'
		| (string & {})
	> | null;
	unknownCountry?: 'keep' | 'exclude' | (string & {}) | null;
	ownAccounts?: Array<string> | null;
	ownSites?: Array<string> | null;
	lookBack?: {
		days?: number | null;
		maxCredits?: number | null;
		requestedAt?: string | null;
	} | null;
	matchCount?: number | null;
	exclusionCount?: number | null;
	competitorOf?: string | null;
	creditsWait?: {
		since?: string | null;
		lastRanAt?: string | null;
	} | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};
export type Sentiment = {
	positive?: number | null;
	neutral?: number | null;
	negative?: number | null;
	none?: number | null;
};
export type Term = {
	term?: string | null;
	posts?: number | null;
	previous?: number | null;
	rising?: boolean | null;
};
export type SavedQueriesInputs = {
	'savedQueries.addCompetitors': {
		id: string | number;
		competitors: Array<{
			name: string;
			terms?: Array<string>;
			handles?: Array<string>;
			query?: string;
		}>;
		sentiment?: boolean;
		insights?: {
			about: string;
			questions?: Array<string>;
		} | null;
		dryRun?: boolean;
	};
	'savedQueries.addMatchNote': {
		id: string | number;
		mentionKey: string;
		body: string;
	};
	'savedQueries.compareStats': {
		ids: Array<string | number> | string;
		days?: number;
		hours?: number;
		now?: string;
	};
	'savedQueries.create': {
		name: string;
		query: string;
		syntax?:
			| 'native'
			| 'x'
			| 'onclusive'
			| 'talkwalker'
			| 'brandwatch'
			| 'meltwater';
		platforms?: Array<
			| 'twitter'
			| 'reddit'
			| 'youtube'
			| 'tiktok'
			| 'linkedin'
			| 'instagram'
			| 'threads'
			| 'mastodon'
			| 'bluesky'
			| 'hackernews'
			| 'facebook'
			| 'google_news'
			| 'web'
			| 'dev_to'
			| 'substack'
			| 'stack_overflow'
			| 'lemmy'
			| 'spotify'
		>;
		maxCreditsPerRun: number;
		cadenceMinutes: number;
		monthlyCreditCap?: number | null;
		webhookEndpointId?: (string | null) | number;
		alertThreshold?: {
			posts: number;
			window: 'hour' | 'day';
		} | null;
		spikeSensitivity?: 'low' | 'normal' | 'high';
		summaryLanguage?:
			| 'en'
			| 'es'
			| 'fr'
			| 'de'
			| 'it'
			| 'pt'
			| 'nl'
			| 'sv'
			| 'da'
			| 'no'
			| 'fi'
			| 'pl'
			| 'cs'
			| 'ro'
			| 'hu'
			| 'el'
			| 'tr'
			| 'ru'
			| 'uk'
			| 'ar'
			| 'he'
			| 'hi'
			| 'id'
			| 'th'
			| 'vi'
			| 'ja'
			| 'ko'
			| 'zh';
		negativeSpikeAlert?: boolean;
		alertDailyCap?: number;
		briefing?: ('daily' | 'weekly' | null) | null;
		briefingTime?: {
			hour: number;
			timeZone: string;
		} | null;
		noise?: Array<'jobs' | 'giveaways' | 'crypto-spam' | 'spam' | 'copies'>;
		sentiment?: boolean;
		lookUpFollowers?: boolean;
		insights?: {
			about: string;
			questions?: Array<string>;
		} | null;
		spokenVideos?: number | null;
		pageCheckPages?: number | null;
		brief?: string | null;
		platformSearches?: {
			twitter?: Array<string>;
			reddit?: Array<string>;
			youtube?: Array<string>;
			tiktok?: Array<string>;
			linkedin?: Array<string>;
			instagram?: Array<string>;
			threads?: Array<string>;
			mastodon?: Array<string>;
			bluesky?: Array<string>;
			hackernews?: Array<string>;
			google_news?: Array<string>;
			web?: Array<string>;
			dev_to?: Array<string>;
			substack?: Array<string>;
			stack_overflow?: Array<string>;
			lemmy?: Array<string>;
			spotify?: Array<string>;
		} | null;
		countries?: Array<
			| 'AD'
			| 'AE'
			| 'AF'
			| 'AG'
			| 'AI'
			| 'AL'
			| 'AM'
			| 'AO'
			| 'AQ'
			| 'AR'
			| 'AS'
			| 'AT'
			| 'AU'
			| 'AW'
			| 'AX'
			| 'AZ'
			| 'BA'
			| 'BB'
			| 'BD'
			| 'BE'
			| 'BF'
			| 'BG'
			| 'BH'
			| 'BI'
			| 'BJ'
			| 'BL'
			| 'BM'
			| 'BN'
			| 'BO'
			| 'BQ'
			| 'BR'
			| 'BS'
			| 'BT'
			| 'BV'
			| 'BW'
			| 'BY'
			| 'BZ'
			| 'CA'
			| 'CC'
			| 'CD'
			| 'CF'
			| 'CG'
			| 'CH'
			| 'CI'
			| 'CK'
			| 'CL'
			| 'CM'
			| 'CN'
			| 'CO'
			| 'CR'
			| 'CU'
			| 'CV'
			| 'CW'
			| 'CX'
			| 'CY'
			| 'CZ'
			| 'DE'
			| 'DJ'
			| 'DK'
			| 'DM'
			| 'DO'
			| 'DZ'
			| 'EC'
			| 'EE'
			| 'EG'
			| 'EH'
			| 'ER'
			| 'ES'
			| 'ET'
			| 'FI'
			| 'FJ'
			| 'FK'
			| 'FM'
			| 'FO'
			| 'FR'
			| 'GA'
			| 'GB'
			| 'GD'
			| 'GE'
			| 'GF'
			| 'GG'
			| 'GH'
			| 'GI'
			| 'GL'
			| 'GM'
			| 'GN'
			| 'GP'
			| 'GQ'
			| 'GR'
			| 'GS'
			| 'GT'
			| 'GU'
			| 'GW'
			| 'GY'
			| 'HK'
			| 'HM'
			| 'HN'
			| 'HR'
			| 'HT'
			| 'HU'
			| 'ID'
			| 'IE'
			| 'IL'
			| 'IM'
			| 'IN'
			| 'IO'
			| 'IQ'
			| 'IR'
			| 'IS'
			| 'IT'
			| 'JE'
			| 'JM'
			| 'JO'
			| 'JP'
			| 'KE'
			| 'KG'
			| 'KH'
			| 'KI'
			| 'KM'
			| 'KN'
			| 'KP'
			| 'KR'
			| 'KW'
			| 'KY'
			| 'KZ'
			| 'LA'
			| 'LB'
			| 'LC'
			| 'LI'
			| 'LK'
			| 'LR'
			| 'LS'
			| 'LT'
			| 'LU'
			| 'LV'
			| 'LY'
			| 'MA'
			| 'MC'
			| 'MD'
			| 'ME'
			| 'MF'
			| 'MG'
			| 'MH'
			| 'MK'
			| 'ML'
			| 'MM'
			| 'MN'
			| 'MO'
			| 'MP'
			| 'MQ'
			| 'MR'
			| 'MS'
			| 'MT'
			| 'MU'
			| 'MV'
			| 'MW'
			| 'MX'
			| 'MY'
			| 'MZ'
			| 'NA'
			| 'NC'
			| 'NE'
			| 'NF'
			| 'NG'
			| 'NI'
			| 'NL'
			| 'NO'
			| 'NP'
			| 'NR'
			| 'NU'
			| 'NZ'
			| 'OM'
			| 'PA'
			| 'PE'
			| 'PF'
			| 'PG'
			| 'PH'
			| 'PK'
			| 'PL'
			| 'PM'
			| 'PN'
			| 'PR'
			| 'PS'
			| 'PT'
			| 'PW'
			| 'PY'
			| 'QA'
			| 'RE'
			| 'RO'
			| 'RS'
			| 'RU'
			| 'RW'
			| 'SA'
			| 'SB'
			| 'SC'
			| 'SD'
			| 'SE'
			| 'SG'
			| 'SH'
			| 'SI'
			| 'SJ'
			| 'SK'
			| 'SL'
			| 'SM'
			| 'SN'
			| 'SO'
			| 'SR'
			| 'SS'
			| 'ST'
			| 'SV'
			| 'SX'
			| 'SY'
			| 'SZ'
			| 'TC'
			| 'TD'
			| 'TF'
			| 'TG'
			| 'TH'
			| 'TJ'
			| 'TK'
			| 'TL'
			| 'TM'
			| 'TN'
			| 'TO'
			| 'TR'
			| 'TT'
			| 'TV'
			| 'TW'
			| 'TZ'
			| 'UA'
			| 'UG'
			| 'UM'
			| 'US'
			| 'UY'
			| 'UZ'
			| 'VA'
			| 'VC'
			| 'VE'
			| 'VG'
			| 'VI'
			| 'VN'
			| 'VU'
			| 'WF'
			| 'WS'
			| 'XK'
			| 'YE'
			| 'YT'
			| 'ZA'
			| 'ZM'
			| 'ZW'
		>;
		unknownCountry?: 'keep' | 'exclude';
		excludeAuthors?: Array<string>;
		lookBack?: {
			days: 7 | 30;
			maxCredits?: number;
		} | null;
		runNow?: boolean;
	};
	'savedQueries.delete': {
		id: string | number;
		competitors?: 'keep' | 'delete';
	};
	'savedQueries.get': {
		id: string | number;
	};
	'savedQueries.getCheck': {
		id: string | number;
	};
	'savedQueries.getLookBack': {
		id: string | number;
	};
	'savedQueries.getPdfReport': {
		id: string | number;
	};
	'savedQueries.getStats': {
		id: string | number;
		days?: number;
		now?: string;
		authorsBy?: 'posts' | 'reach' | 'engagement';
		terms?: boolean;
	};
	'savedQueries.list': Record<string, never>;
	'savedQueries.listChannels': {
		id: string | number;
	};
	'savedQueries.listExclusions': {
		id: string | number;
		kind?: 'author' | 'domain' | 'community' | 'keyword';
		limit?: number;
		cursor?: string;
	};
	'savedQueries.listMatchNotes': {
		id: string | number;
		mentionKey: string;
	};
	'savedQueries.listMatches': {
		id: string | number;
		since?: string;
		until?: string;
		postedSince?: string;
		postedUntil?: string;
		platform?:
			| 'twitter'
			| 'reddit'
			| 'youtube'
			| 'tiktok'
			| 'linkedin'
			| 'instagram'
			| 'threads'
			| 'mastodon'
			| 'bluesky'
			| 'hackernews'
			| 'facebook'
			| 'google_news'
			| 'web'
			| 'dev_to'
			| 'substack'
			| 'stack_overflow'
			| 'lemmy'
			| 'spotify';
		review?: 'only' | 'none';
		reviewSite?:
			| 'trustpilot'
			| 'g2'
			| 'app_store'
			| 'google_play'
			| 'tripadvisor'
			| 'yelp'
			| 'steam'
			| 'product_hunt';
		pageKind?:
			| 'listicle'
			| 'comparison'
			| 'review'
			| 'directory'
			| 'blog'
			| 'news'
			| 'docs'
			| 'forum'
			| 'other';
		sentiment?: 'positive' | 'neutral' | 'negative';
		relevance?:
			| 'relevant'
			| 'relevant_checked'
			| 'about'
			| 'passing'
			| 'unrelated'
			| 'unchecked';
		attention?: 'needs_reply' | 'risk';
		kind?:
			| 'complaint'
			| 'question'
			| 'praise'
			| 'buying'
			| 'promotion'
			| 'news';
		emotion?: 'joy' | 'anger' | 'sadness' | 'fear' | 'surprise';
		spoken?: 'only';
		pageCheck?: 'confirmed' | 'not_found' | 'unreadable';
		judgement?: 'relevant' | 'irrelevant';
		author?: string;
		community?: string;
		site?: string;
		tag?: string;
		triage?: 'open' | 'unread' | 'in_progress' | 'done';
		assignee?: string;
		language?: string;
		country?: string;
		question?: string;
		q?: string;
		sort?: 'posted' | 'found' | 'reach' | 'engagement';
		limit?: number;
		cursor?: string;
	};
	'savedQueries.listMembers': Record<string, never>;
	'savedQueries.listRecipients': {
		id: string | number;
	};
	'savedQueries.listReviewPages': {
		id: string | number;
	};
	'savedQueries.listRuns': {
		id: string | number;
		limit?: number;
		cursor?: string;
	};
	'savedQueries.listSources': {
		id: string | number;
		judgement?: 'relevant' | 'irrelevant';
		postedSince?: string;
		limit?: number;
		q?: string;
		sort?: 'posts' | 'followers' | 'reach' | 'last' | 'mood' | 'name';
		order?: 'asc' | 'desc';
		list?: 'authors' | 'communities' | 'sites';
		cursor?: string;
	};
	'savedQueries.run': {
		id: string | number;
	};
	'savedQueries.setPdfReport': {
		id: string | number;
		every: ('week' | 'month' | null) | null;
	};
	'savedQueries.startCheck': {
		id: string | number;
	};
	'savedQueries.startLookBack': {
		id: string | number;
		days: 7 | 30 | 90 | 365;
		maxCredits?: number;
	};
	'savedQueries.stopCheck': {
		id: string | number;
	};
	'savedQueries.stopLookBack': {
		id: string | number;
	};
	'savedQueries.update': {
		id: string | number;
		name?: string;
		query?: string;
		syntax?:
			| 'native'
			| 'x'
			| 'onclusive'
			| 'talkwalker'
			| 'brandwatch'
			| 'meltwater';
		platforms?: Array<
			| 'twitter'
			| 'reddit'
			| 'youtube'
			| 'tiktok'
			| 'linkedin'
			| 'instagram'
			| 'threads'
			| 'mastodon'
			| 'bluesky'
			| 'hackernews'
			| 'facebook'
			| 'google_news'
			| 'web'
			| 'dev_to'
			| 'substack'
			| 'stack_overflow'
			| 'lemmy'
			| 'spotify'
		>;
		maxCreditsPerRun?: number;
		cadenceMinutes?: number;
		monthlyCreditCap?: number | null;
		webhookEndpointId?: (string | null) | number;
		alertThreshold?: {
			posts: number;
			window: 'hour' | 'day';
		} | null;
		spikeSensitivity?: 'low' | 'normal' | 'high';
		summaryLanguage?:
			| 'en'
			| 'es'
			| 'fr'
			| 'de'
			| 'it'
			| 'pt'
			| 'nl'
			| 'sv'
			| 'da'
			| 'no'
			| 'fi'
			| 'pl'
			| 'cs'
			| 'ro'
			| 'hu'
			| 'el'
			| 'tr'
			| 'ru'
			| 'uk'
			| 'ar'
			| 'he'
			| 'hi'
			| 'id'
			| 'th'
			| 'vi'
			| 'ja'
			| 'ko'
			| 'zh';
		negativeSpikeAlert?: boolean;
		alertDailyCap?: number;
		briefing?: ('daily' | 'weekly' | null) | null;
		briefingTime?: {
			hour: number;
			timeZone: string;
		} | null;
		noise?: Array<'jobs' | 'giveaways' | 'crypto-spam' | 'spam' | 'copies'>;
		sentiment?: boolean;
		lookUpFollowers?: boolean;
		insights?: {
			about: string;
			questions?: Array<string>;
		} | null;
		spokenVideos?: number | null;
		pageCheckPages?: number | null;
		brief?: string | null;
		platformSearches?: {
			twitter?: Array<string>;
			reddit?: Array<string>;
			youtube?: Array<string>;
			tiktok?: Array<string>;
			linkedin?: Array<string>;
			instagram?: Array<string>;
			threads?: Array<string>;
			mastodon?: Array<string>;
			bluesky?: Array<string>;
			hackernews?: Array<string>;
			google_news?: Array<string>;
			web?: Array<string>;
			dev_to?: Array<string>;
			substack?: Array<string>;
			stack_overflow?: Array<string>;
			lemmy?: Array<string>;
			spotify?: Array<string>;
		} | null;
		countries?: Array<
			| 'AD'
			| 'AE'
			| 'AF'
			| 'AG'
			| 'AI'
			| 'AL'
			| 'AM'
			| 'AO'
			| 'AQ'
			| 'AR'
			| 'AS'
			| 'AT'
			| 'AU'
			| 'AW'
			| 'AX'
			| 'AZ'
			| 'BA'
			| 'BB'
			| 'BD'
			| 'BE'
			| 'BF'
			| 'BG'
			| 'BH'
			| 'BI'
			| 'BJ'
			| 'BL'
			| 'BM'
			| 'BN'
			| 'BO'
			| 'BQ'
			| 'BR'
			| 'BS'
			| 'BT'
			| 'BV'
			| 'BW'
			| 'BY'
			| 'BZ'
			| 'CA'
			| 'CC'
			| 'CD'
			| 'CF'
			| 'CG'
			| 'CH'
			| 'CI'
			| 'CK'
			| 'CL'
			| 'CM'
			| 'CN'
			| 'CO'
			| 'CR'
			| 'CU'
			| 'CV'
			| 'CW'
			| 'CX'
			| 'CY'
			| 'CZ'
			| 'DE'
			| 'DJ'
			| 'DK'
			| 'DM'
			| 'DO'
			| 'DZ'
			| 'EC'
			| 'EE'
			| 'EG'
			| 'EH'
			| 'ER'
			| 'ES'
			| 'ET'
			| 'FI'
			| 'FJ'
			| 'FK'
			| 'FM'
			| 'FO'
			| 'FR'
			| 'GA'
			| 'GB'
			| 'GD'
			| 'GE'
			| 'GF'
			| 'GG'
			| 'GH'
			| 'GI'
			| 'GL'
			| 'GM'
			| 'GN'
			| 'GP'
			| 'GQ'
			| 'GR'
			| 'GS'
			| 'GT'
			| 'GU'
			| 'GW'
			| 'GY'
			| 'HK'
			| 'HM'
			| 'HN'
			| 'HR'
			| 'HT'
			| 'HU'
			| 'ID'
			| 'IE'
			| 'IL'
			| 'IM'
			| 'IN'
			| 'IO'
			| 'IQ'
			| 'IR'
			| 'IS'
			| 'IT'
			| 'JE'
			| 'JM'
			| 'JO'
			| 'JP'
			| 'KE'
			| 'KG'
			| 'KH'
			| 'KI'
			| 'KM'
			| 'KN'
			| 'KP'
			| 'KR'
			| 'KW'
			| 'KY'
			| 'KZ'
			| 'LA'
			| 'LB'
			| 'LC'
			| 'LI'
			| 'LK'
			| 'LR'
			| 'LS'
			| 'LT'
			| 'LU'
			| 'LV'
			| 'LY'
			| 'MA'
			| 'MC'
			| 'MD'
			| 'ME'
			| 'MF'
			| 'MG'
			| 'MH'
			| 'MK'
			| 'ML'
			| 'MM'
			| 'MN'
			| 'MO'
			| 'MP'
			| 'MQ'
			| 'MR'
			| 'MS'
			| 'MT'
			| 'MU'
			| 'MV'
			| 'MW'
			| 'MX'
			| 'MY'
			| 'MZ'
			| 'NA'
			| 'NC'
			| 'NE'
			| 'NF'
			| 'NG'
			| 'NI'
			| 'NL'
			| 'NO'
			| 'NP'
			| 'NR'
			| 'NU'
			| 'NZ'
			| 'OM'
			| 'PA'
			| 'PE'
			| 'PF'
			| 'PG'
			| 'PH'
			| 'PK'
			| 'PL'
			| 'PM'
			| 'PN'
			| 'PR'
			| 'PS'
			| 'PT'
			| 'PW'
			| 'PY'
			| 'QA'
			| 'RE'
			| 'RO'
			| 'RS'
			| 'RU'
			| 'RW'
			| 'SA'
			| 'SB'
			| 'SC'
			| 'SD'
			| 'SE'
			| 'SG'
			| 'SH'
			| 'SI'
			| 'SJ'
			| 'SK'
			| 'SL'
			| 'SM'
			| 'SN'
			| 'SO'
			| 'SR'
			| 'SS'
			| 'ST'
			| 'SV'
			| 'SX'
			| 'SY'
			| 'SZ'
			| 'TC'
			| 'TD'
			| 'TF'
			| 'TG'
			| 'TH'
			| 'TJ'
			| 'TK'
			| 'TL'
			| 'TM'
			| 'TN'
			| 'TO'
			| 'TR'
			| 'TT'
			| 'TV'
			| 'TW'
			| 'TZ'
			| 'UA'
			| 'UG'
			| 'UM'
			| 'US'
			| 'UY'
			| 'UZ'
			| 'VA'
			| 'VC'
			| 'VE'
			| 'VG'
			| 'VI'
			| 'VN'
			| 'VU'
			| 'WF'
			| 'WS'
			| 'XK'
			| 'YE'
			| 'YT'
			| 'ZA'
			| 'ZM'
			| 'ZW'
		>;
		unknownCountry?: 'keep' | 'exclude';
		ownAccounts?: Array<string>;
		ownSites?: Array<string>;
		status?: 'active' | 'paused';
		competitorOf?: string | null;
	};
	'savedQueries.updateChannels': {
		id: string | number;
		add?: Array<{
			url: string;
			name?: string;
			summary?: boolean;
			alerts?: boolean;
		}>;
		update?: Array<{
			id: string | number;
			name?: string;
			summary?: boolean;
			alerts?: boolean;
			enabled?: boolean;
		}>;
		remove?: Array<string>;
	};
	'savedQueries.updateExclusions': {
		id: string | number;
		add?: Array<{
			kind: 'author' | 'domain' | 'community' | 'keyword';
			value: string;
		}>;
		remove?: Array<{
			kind: 'author' | 'domain' | 'community' | 'keyword';
			value: string;
		}>;
	};
	'savedQueries.updateMatchWorkflow': {
		id: string | number;
		mentionKeys: Array<string>;
		assignee?: string | null;
		status?: 'open' | 'in_progress' | 'done';
	};
	'savedQueries.updateRecipients': {
		id: string | number;
		add?: Array<{
			email: string;
			summary?: boolean;
			alerts?: boolean;
		}>;
		update?: Array<{
			email: string;
			summary?: boolean;
			alerts?: boolean;
		}>;
		remove?: Array<string>;
	};
	'savedQueries.updateReviewPages': {
		id: string | number;
		add?: Array<string>;
		remove?: Array<string>;
	};
};
export type SavedQueriesOutputs = {
	'savedQueries.addCompetitors': SocialfetchResult<{
		brandId?: string | null;
		created?: boolean | null;
		competitors?: Array<{
			name?: string | null;
			query?: string | null;
			maxCreditsPerMonth?: number | null;
			savedQuery?: SavedQuery | null;
		}> | null;
		maxCreditsPerMonth?: number | null;
	}>;
	'savedQueries.addMatchNote': SocialfetchResult<{
		note?: Note | null;
	}>;
	'savedQueries.compareStats': SocialfetchResult<{
		window?: {
			days?: number | null;
			from?: string | null;
			to?: string | null;
			hours?: number | null;
		} | null;
		previous?: {
			from?: string | null;
			to?: string | null;
			posts?: number | null;
		} | null;
		posts?: number | null;
		queries?: Array<{
			savedQueryId?: string | null;
			name?: string | null;
			posts?: number | null;
			stories?: number | null;
			share?: number | null;
			settings?: {
				sentiment?: boolean | null;
				insights?: boolean | null;
			} | null;
			sentiment?: Sentiment | null;
			insights?: {
				judged?: number | null;
				unrelated?: number | null;
				needsReply?: number | null;
				risk?: number | null;
			} | null;
			platforms?: Array<{
				platform?:
					| 'twitter'
					| 'reddit'
					| 'youtube'
					| 'tiktok'
					| 'linkedin'
					| 'instagram'
					| 'threads'
					| 'mastodon'
					| 'bluesky'
					| 'hackernews'
					| 'facebook'
					| 'google_news'
					| 'web'
					| 'dev_to'
					| 'substack'
					| 'stack_overflow'
					| 'lemmy'
					| 'spotify'
					| (string & {})
					| null;
				posts?: number | null;
			}> | null;
			languages?: Array<{
				language?: string | null;
				posts?: number | null;
			}> | null;
			countries?: Array<{
				country?: string | null;
				posts?: number | null;
			}> | null;
			previous?: {
				posts?: number | null;
				sentiment?: Sentiment | null;
			} | null;
		}> | null;
		daily?: Array<{
			day?: string | null;
			posts?: number | null;
			queries?: Array<Querie> | null;
		}> | null;
		hourly?: Array<{
			hour?: string | null;
			posts?: number | null;
			queries?: Array<Querie> | null;
		}> | null;
	}>;
	'savedQueries.create': SocialfetchResult<{
		id?: string | null;
		name?: string | null;
		query?: string | null;
		syntax?:
			| 'native'
			| 'x'
			| 'onclusive'
			| 'talkwalker'
			| 'brandwatch'
			| 'meltwater'
			| (string & {})
			| null;
		normalizedQuery?: string | null;
		versionId?: string | null;
		platforms?: Array<
			| 'twitter'
			| 'reddit'
			| 'youtube'
			| 'tiktok'
			| 'linkedin'
			| 'instagram'
			| 'threads'
			| 'mastodon'
			| 'bluesky'
			| 'hackernews'
			| 'facebook'
			| 'google_news'
			| 'web'
			| 'dev_to'
			| 'substack'
			| 'stack_overflow'
			| 'lemmy'
			| 'spotify'
			| (string & {})
		> | null;
		maxCreditsPerRun?: number | null;
		cadenceMinutes?: number | null;
		monthlyCreditCap?: number | null;
		spentThisMonth?: number | null;
		status?: 'active' | 'paused' | 'capped' | 'broken' | (string & {}) | null;
		statusReason?: string | null;
		nextRunAt?: string | null;
		lastRunAt?: string | null;
		webhookEndpointId?: string | null;
		alertThreshold?: {
			posts?: number | null;
			window?: 'hour' | 'day' | (string & {}) | null;
		} | null;
		spikeSensitivity?: 'low' | 'normal' | 'high' | (string & {}) | null;
		summaryLanguage?:
			| 'en'
			| 'es'
			| 'fr'
			| 'de'
			| 'it'
			| 'pt'
			| 'nl'
			| 'sv'
			| 'da'
			| 'no'
			| 'fi'
			| 'pl'
			| 'cs'
			| 'ro'
			| 'hu'
			| 'el'
			| 'tr'
			| 'ru'
			| 'uk'
			| 'ar'
			| 'he'
			| 'hi'
			| 'id'
			| 'th'
			| 'vi'
			| 'ja'
			| 'ko'
			| 'zh'
			| (string & {})
			| null;
		negativeSpikeAlert?: boolean | null;
		alertDailyCap?: number | null;
		briefing?: 'daily' | 'weekly' | (string & {}) | null | null;
		briefingTime?: {
			hour?: number | null;
			timeZone?: string | null;
		} | null;
		noise?: Array<
			'jobs' | 'giveaways' | 'crypto-spam' | 'spam' | 'copies' | (string & {})
		> | null;
		sentiment?: boolean | null;
		lookUpFollowers?: boolean | null;
		insights?: {
			about?: string | null;
			questions?: Array<string> | null;
		} | null;
		spokenVideos?: number | null;
		pageCheckPages?: number | null;
		brief?: string | null;
		platformSearches?: {
			twitter?: Array<string> | null;
			reddit?: Array<string> | null;
			youtube?: Array<string> | null;
			tiktok?: Array<string> | null;
			linkedin?: Array<string> | null;
			instagram?: Array<string> | null;
			threads?: Array<string> | null;
			mastodon?: Array<string> | null;
			bluesky?: Array<string> | null;
			hackernews?: Array<string> | null;
			google_news?: Array<string> | null;
			web?: Array<string> | null;
			dev_to?: Array<string> | null;
			substack?: Array<string> | null;
			stack_overflow?: Array<string> | null;
			lemmy?: Array<string> | null;
			spotify?: Array<string> | null;
		} | null;
		countries?: Array<
			| 'AD'
			| 'AE'
			| 'AF'
			| 'AG'
			| 'AI'
			| 'AL'
			| 'AM'
			| 'AO'
			| 'AQ'
			| 'AR'
			| 'AS'
			| 'AT'
			| 'AU'
			| 'AW'
			| 'AX'
			| 'AZ'
			| 'BA'
			| 'BB'
			| 'BD'
			| 'BE'
			| 'BF'
			| 'BG'
			| 'BH'
			| 'BI'
			| 'BJ'
			| 'BL'
			| 'BM'
			| 'BN'
			| 'BO'
			| 'BQ'
			| 'BR'
			| 'BS'
			| 'BT'
			| 'BV'
			| 'BW'
			| 'BY'
			| 'BZ'
			| 'CA'
			| 'CC'
			| 'CD'
			| 'CF'
			| 'CG'
			| 'CH'
			| 'CI'
			| 'CK'
			| 'CL'
			| 'CM'
			| 'CN'
			| 'CO'
			| 'CR'
			| 'CU'
			| 'CV'
			| 'CW'
			| 'CX'
			| 'CY'
			| 'CZ'
			| 'DE'
			| 'DJ'
			| 'DK'
			| 'DM'
			| 'DO'
			| 'DZ'
			| 'EC'
			| 'EE'
			| 'EG'
			| 'EH'
			| 'ER'
			| 'ES'
			| 'ET'
			| 'FI'
			| 'FJ'
			| 'FK'
			| 'FM'
			| 'FO'
			| 'FR'
			| 'GA'
			| 'GB'
			| 'GD'
			| 'GE'
			| 'GF'
			| 'GG'
			| 'GH'
			| 'GI'
			| 'GL'
			| 'GM'
			| 'GN'
			| 'GP'
			| 'GQ'
			| 'GR'
			| 'GS'
			| 'GT'
			| 'GU'
			| 'GW'
			| 'GY'
			| 'HK'
			| 'HM'
			| 'HN'
			| 'HR'
			| 'HT'
			| 'HU'
			| 'ID'
			| 'IE'
			| 'IL'
			| 'IM'
			| 'IN'
			| 'IO'
			| 'IQ'
			| 'IR'
			| 'IS'
			| 'IT'
			| 'JE'
			| 'JM'
			| 'JO'
			| 'JP'
			| 'KE'
			| 'KG'
			| 'KH'
			| 'KI'
			| 'KM'
			| 'KN'
			| 'KP'
			| 'KR'
			| 'KW'
			| 'KY'
			| 'KZ'
			| 'LA'
			| 'LB'
			| 'LC'
			| 'LI'
			| 'LK'
			| 'LR'
			| 'LS'
			| 'LT'
			| 'LU'
			| 'LV'
			| 'LY'
			| 'MA'
			| 'MC'
			| 'MD'
			| 'ME'
			| 'MF'
			| 'MG'
			| 'MH'
			| 'MK'
			| 'ML'
			| 'MM'
			| 'MN'
			| 'MO'
			| 'MP'
			| 'MQ'
			| 'MR'
			| 'MS'
			| 'MT'
			| 'MU'
			| 'MV'
			| 'MW'
			| 'MX'
			| 'MY'
			| 'MZ'
			| 'NA'
			| 'NC'
			| 'NE'
			| 'NF'
			| 'NG'
			| 'NI'
			| 'NL'
			| 'NO'
			| 'NP'
			| 'NR'
			| 'NU'
			| 'NZ'
			| 'OM'
			| 'PA'
			| 'PE'
			| 'PF'
			| 'PG'
			| 'PH'
			| 'PK'
			| 'PL'
			| 'PM'
			| 'PN'
			| 'PR'
			| 'PS'
			| 'PT'
			| 'PW'
			| 'PY'
			| 'QA'
			| 'RE'
			| 'RO'
			| 'RS'
			| 'RU'
			| 'RW'
			| 'SA'
			| 'SB'
			| 'SC'
			| 'SD'
			| 'SE'
			| 'SG'
			| 'SH'
			| 'SI'
			| 'SJ'
			| 'SK'
			| 'SL'
			| 'SM'
			| 'SN'
			| 'SO'
			| 'SR'
			| 'SS'
			| 'ST'
			| 'SV'
			| 'SX'
			| 'SY'
			| 'SZ'
			| 'TC'
			| 'TD'
			| 'TF'
			| 'TG'
			| 'TH'
			| 'TJ'
			| 'TK'
			| 'TL'
			| 'TM'
			| 'TN'
			| 'TO'
			| 'TR'
			| 'TT'
			| 'TV'
			| 'TW'
			| 'TZ'
			| 'UA'
			| 'UG'
			| 'UM'
			| 'US'
			| 'UY'
			| 'UZ'
			| 'VA'
			| 'VC'
			| 'VE'
			| 'VG'
			| 'VI'
			| 'VN'
			| 'VU'
			| 'WF'
			| 'WS'
			| 'XK'
			| 'YE'
			| 'YT'
			| 'ZA'
			| 'ZM'
			| 'ZW'
			| (string & {})
		> | null;
		unknownCountry?: 'keep' | 'exclude' | (string & {}) | null;
		ownAccounts?: Array<string> | null;
		ownSites?: Array<string> | null;
		lookBack?: {
			days?: number | null;
			maxCredits?: number | null;
			requestedAt?: string | null;
		} | null;
		matchCount?: number | null;
		exclusionCount?: number | null;
		competitorOf?: string | null;
		creditsWait?: {
			since?: string | null;
			lastRanAt?: string | null;
		} | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	}>;
	'savedQueries.delete': SocialfetchResult<{
		deleted?: true | null;
		id?: string | null;
		deletedCompetitors?: Array<string> | null;
	}>;
	'savedQueries.get': SocialfetchResult<{
		id?: string | null;
		name?: string | null;
		query?: string | null;
		syntax?:
			| 'native'
			| 'x'
			| 'onclusive'
			| 'talkwalker'
			| 'brandwatch'
			| 'meltwater'
			| (string & {})
			| null;
		normalizedQuery?: string | null;
		versionId?: string | null;
		platforms?: Array<
			| 'twitter'
			| 'reddit'
			| 'youtube'
			| 'tiktok'
			| 'linkedin'
			| 'instagram'
			| 'threads'
			| 'mastodon'
			| 'bluesky'
			| 'hackernews'
			| 'facebook'
			| 'google_news'
			| 'web'
			| 'dev_to'
			| 'substack'
			| 'stack_overflow'
			| 'lemmy'
			| 'spotify'
			| (string & {})
		> | null;
		maxCreditsPerRun?: number | null;
		cadenceMinutes?: number | null;
		monthlyCreditCap?: number | null;
		spentThisMonth?: number | null;
		status?: 'active' | 'paused' | 'capped' | 'broken' | (string & {}) | null;
		statusReason?: string | null;
		nextRunAt?: string | null;
		lastRunAt?: string | null;
		webhookEndpointId?: string | null;
		alertThreshold?: {
			posts?: number | null;
			window?: 'hour' | 'day' | (string & {}) | null;
		} | null;
		spikeSensitivity?: 'low' | 'normal' | 'high' | (string & {}) | null;
		summaryLanguage?:
			| 'en'
			| 'es'
			| 'fr'
			| 'de'
			| 'it'
			| 'pt'
			| 'nl'
			| 'sv'
			| 'da'
			| 'no'
			| 'fi'
			| 'pl'
			| 'cs'
			| 'ro'
			| 'hu'
			| 'el'
			| 'tr'
			| 'ru'
			| 'uk'
			| 'ar'
			| 'he'
			| 'hi'
			| 'id'
			| 'th'
			| 'vi'
			| 'ja'
			| 'ko'
			| 'zh'
			| (string & {})
			| null;
		negativeSpikeAlert?: boolean | null;
		alertDailyCap?: number | null;
		briefing?: 'daily' | 'weekly' | (string & {}) | null | null;
		briefingTime?: {
			hour?: number | null;
			timeZone?: string | null;
		} | null;
		noise?: Array<
			'jobs' | 'giveaways' | 'crypto-spam' | 'spam' | 'copies' | (string & {})
		> | null;
		sentiment?: boolean | null;
		lookUpFollowers?: boolean | null;
		insights?: {
			about?: string | null;
			questions?: Array<string> | null;
		} | null;
		spokenVideos?: number | null;
		pageCheckPages?: number | null;
		brief?: string | null;
		platformSearches?: {
			twitter?: Array<string> | null;
			reddit?: Array<string> | null;
			youtube?: Array<string> | null;
			tiktok?: Array<string> | null;
			linkedin?: Array<string> | null;
			instagram?: Array<string> | null;
			threads?: Array<string> | null;
			mastodon?: Array<string> | null;
			bluesky?: Array<string> | null;
			hackernews?: Array<string> | null;
			google_news?: Array<string> | null;
			web?: Array<string> | null;
			dev_to?: Array<string> | null;
			substack?: Array<string> | null;
			stack_overflow?: Array<string> | null;
			lemmy?: Array<string> | null;
			spotify?: Array<string> | null;
		} | null;
		countries?: Array<
			| 'AD'
			| 'AE'
			| 'AF'
			| 'AG'
			| 'AI'
			| 'AL'
			| 'AM'
			| 'AO'
			| 'AQ'
			| 'AR'
			| 'AS'
			| 'AT'
			| 'AU'
			| 'AW'
			| 'AX'
			| 'AZ'
			| 'BA'
			| 'BB'
			| 'BD'
			| 'BE'
			| 'BF'
			| 'BG'
			| 'BH'
			| 'BI'
			| 'BJ'
			| 'BL'
			| 'BM'
			| 'BN'
			| 'BO'
			| 'BQ'
			| 'BR'
			| 'BS'
			| 'BT'
			| 'BV'
			| 'BW'
			| 'BY'
			| 'BZ'
			| 'CA'
			| 'CC'
			| 'CD'
			| 'CF'
			| 'CG'
			| 'CH'
			| 'CI'
			| 'CK'
			| 'CL'
			| 'CM'
			| 'CN'
			| 'CO'
			| 'CR'
			| 'CU'
			| 'CV'
			| 'CW'
			| 'CX'
			| 'CY'
			| 'CZ'
			| 'DE'
			| 'DJ'
			| 'DK'
			| 'DM'
			| 'DO'
			| 'DZ'
			| 'EC'
			| 'EE'
			| 'EG'
			| 'EH'
			| 'ER'
			| 'ES'
			| 'ET'
			| 'FI'
			| 'FJ'
			| 'FK'
			| 'FM'
			| 'FO'
			| 'FR'
			| 'GA'
			| 'GB'
			| 'GD'
			| 'GE'
			| 'GF'
			| 'GG'
			| 'GH'
			| 'GI'
			| 'GL'
			| 'GM'
			| 'GN'
			| 'GP'
			| 'GQ'
			| 'GR'
			| 'GS'
			| 'GT'
			| 'GU'
			| 'GW'
			| 'GY'
			| 'HK'
			| 'HM'
			| 'HN'
			| 'HR'
			| 'HT'
			| 'HU'
			| 'ID'
			| 'IE'
			| 'IL'
			| 'IM'
			| 'IN'
			| 'IO'
			| 'IQ'
			| 'IR'
			| 'IS'
			| 'IT'
			| 'JE'
			| 'JM'
			| 'JO'
			| 'JP'
			| 'KE'
			| 'KG'
			| 'KH'
			| 'KI'
			| 'KM'
			| 'KN'
			| 'KP'
			| 'KR'
			| 'KW'
			| 'KY'
			| 'KZ'
			| 'LA'
			| 'LB'
			| 'LC'
			| 'LI'
			| 'LK'
			| 'LR'
			| 'LS'
			| 'LT'
			| 'LU'
			| 'LV'
			| 'LY'
			| 'MA'
			| 'MC'
			| 'MD'
			| 'ME'
			| 'MF'
			| 'MG'
			| 'MH'
			| 'MK'
			| 'ML'
			| 'MM'
			| 'MN'
			| 'MO'
			| 'MP'
			| 'MQ'
			| 'MR'
			| 'MS'
			| 'MT'
			| 'MU'
			| 'MV'
			| 'MW'
			| 'MX'
			| 'MY'
			| 'MZ'
			| 'NA'
			| 'NC'
			| 'NE'
			| 'NF'
			| 'NG'
			| 'NI'
			| 'NL'
			| 'NO'
			| 'NP'
			| 'NR'
			| 'NU'
			| 'NZ'
			| 'OM'
			| 'PA'
			| 'PE'
			| 'PF'
			| 'PG'
			| 'PH'
			| 'PK'
			| 'PL'
			| 'PM'
			| 'PN'
			| 'PR'
			| 'PS'
			| 'PT'
			| 'PW'
			| 'PY'
			| 'QA'
			| 'RE'
			| 'RO'
			| 'RS'
			| 'RU'
			| 'RW'
			| 'SA'
			| 'SB'
			| 'SC'
			| 'SD'
			| 'SE'
			| 'SG'
			| 'SH'
			| 'SI'
			| 'SJ'
			| 'SK'
			| 'SL'
			| 'SM'
			| 'SN'
			| 'SO'
			| 'SR'
			| 'SS'
			| 'ST'
			| 'SV'
			| 'SX'
			| 'SY'
			| 'SZ'
			| 'TC'
			| 'TD'
			| 'TF'
			| 'TG'
			| 'TH'
			| 'TJ'
			| 'TK'
			| 'TL'
			| 'TM'
			| 'TN'
			| 'TO'
			| 'TR'
			| 'TT'
			| 'TV'
			| 'TW'
			| 'TZ'
			| 'UA'
			| 'UG'
			| 'UM'
			| 'US'
			| 'UY'
			| 'UZ'
			| 'VA'
			| 'VC'
			| 'VE'
			| 'VG'
			| 'VI'
			| 'VN'
			| 'VU'
			| 'WF'
			| 'WS'
			| 'XK'
			| 'YE'
			| 'YT'
			| 'ZA'
			| 'ZM'
			| 'ZW'
			| (string & {})
		> | null;
		unknownCountry?: 'keep' | 'exclude' | (string & {}) | null;
		ownAccounts?: Array<string> | null;
		ownSites?: Array<string> | null;
		lookBack?: {
			days?: number | null;
			maxCredits?: number | null;
			requestedAt?: string | null;
		} | null;
		matchCount?: number | null;
		exclusionCount?: number | null;
		competitorOf?: string | null;
		creditsWait?: {
			since?: string | null;
			lastRanAt?: string | null;
		} | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	}>;
	'savedQueries.getCheck': SocialfetchResult<{
		estimate?: {
			posts?: number | null;
			unchecked?: number | null;
			sentiment?: {
				posts?: number | null;
				credits?: number | null;
			} | null;
			insights?: {
				posts?: number | null;
				credits?: number | null;
			} | null;
			credits?: number | null;
			capRoom?: number | null;
			paused?: boolean | null;
		} | null;
		check?: Check | null;
	}>;
	'savedQueries.getLookBack': SocialfetchResult<{
		pending?: {
			days?: number | null;
			maxCredits?: number | null;
			requestedAt?: string | null;
		} | null;
		last?: {
			runId?: string | null;
			days?: number | null;
			status?:
				| 'running'
				| 'succeeded'
				| 'partial'
				| 'failed'
				| (string & {})
				| null;
			startedAt?: string | null;
			finishedAt?: string | null;
			creditsCharged?: number | null;
			posts?: number | null;
			olderPosts?: number | null;
			platforms?: Array<{
				platform?:
					| 'twitter'
					| 'reddit'
					| 'youtube'
					| 'tiktok'
					| 'linkedin'
					| 'instagram'
					| 'threads'
					| 'mastodon'
					| 'bluesky'
					| 'hackernews'
					| 'facebook'
					| 'google_news'
					| 'web'
					| 'dev_to'
					| 'substack'
					| 'stack_overflow'
					| 'lemmy'
					| 'spotify'
					| (string & {})
					| null;
				posts?: number | null;
				oldestPostedAt?: string | null;
				reachedDays?: number | null;
				full?: boolean | null;
				note?: string | null;
			}> | null;
		} | null;
		history?: History | null;
		historyOptions?: Array<{
			days?: number | null;
			creditsLow?: number | null;
			creditsHigh?: number | null;
			maxCredits?: number | null;
			fits?: boolean | null;
		}> | null;
		historyNote?: string | null;
	}>;
	'savedQueries.getPdfReport': SocialfetchResult<{
		every?: 'week' | 'month' | (string & {}) | null | null;
		nextAt?: string | null;
		lastSentAt?: string | null;
		recipients?: number | null;
		channels?: number | null;
	}>;
	'savedQueries.getStats': SocialfetchResult<{
		savedQueryId?: string | null;
		window?: {
			days?: number | null;
			from?: string | null;
			to?: string | null;
		} | null;
		totals?: {
			posts?: number | null;
			stories?: number | null;
			spoken?: number | null;
		} | null;
		daily?: Array<{
			day?: string | null;
			posts?: number | null;
			stories?: number | null;
			platforms?: Array<Platform> | null;
		}> | null;
		platforms?: Array<Platform> | null;
		sentiment?: Sentiment | null;
		insights?: {
			judged?: number | null;
			unrelated?: number | null;
			needsReply?: number | null;
			risk?: number | null;
			kinds?: {
				complaint?: number | null;
				question?: number | null;
				praise?: number | null;
				buying?: number | null;
				promotion?: number | null;
				news?: number | null;
			} | null;
			emotions?: {
				joy?: number | null;
				anger?: number | null;
				sadness?: number | null;
				fear?: number | null;
				surprise?: number | null;
			} | null;
			answers?: Array<{
				question?: string | null;
				yes?: number | null;
			}> | null;
		} | null;
		topAuthors?: Array<{
			platform?:
				| 'twitter'
				| 'reddit'
				| 'youtube'
				| 'tiktok'
				| 'linkedin'
				| 'instagram'
				| 'threads'
				| 'mastodon'
				| 'bluesky'
				| 'hackernews'
				| 'facebook'
				| 'google_news'
				| 'web'
				| 'dev_to'
				| 'substack'
				| 'stack_overflow'
				| 'lemmy'
				| 'spotify'
				| (string & {})
				| null;
			handle?: string | null;
			name?: string | null;
			posts?: number | null;
			stories?: number | null;
			followers?: number | null;
			verified?: boolean | null;
			engagement?: number | null;
		}> | null;
		reach?: {
			estimate?: number | null;
			accounts?: number | null;
			counted?: number | null;
			platforms?: Array<{
				platform?:
					| 'twitter'
					| 'reddit'
					| 'youtube'
					| 'tiktok'
					| 'linkedin'
					| 'instagram'
					| 'threads'
					| 'mastodon'
					| 'bluesky'
					| 'hackernews'
					| 'facebook'
					| 'google_news'
					| 'web'
					| 'dev_to'
					| 'substack'
					| 'stack_overflow'
					| 'lemmy'
					| 'spotify'
					| (string & {})
					| null;
				accounts?: number | null;
				counted?: number | null;
				followers?: number | null;
			}> | null;
		} | null;
		engagement?: {
			likes?: number | null;
			comments?: number | null;
			shares?: number | null;
			total?: number | null;
			views?: number | null;
		} | null;
		countries?: Array<{
			country?: string | null;
			posts?: number | null;
		}> | null;
		topSites?: Array<{
			domain?: string | null;
			posts?: number | null;
			stories?: number | null;
		}> | null;
		terms?: {
			window?: {
				from?: string | null;
				to?: string | null;
			} | null;
			terms?: Array<Term> | null;
			hashtags?: Array<Term> | null;
			posts?: number | null;
			read?: number | null;
			previousPosts?: number | null;
		} | null;
		web?: {
			read?: {
				confirmed?: number | null;
				notFound?: number | null;
				unreadable?: number | null;
			} | null;
			unread?: {
				pages?: number | null;
				byKind?: Array<{
					kind?: string | null;
					count?: number | null;
				}> | null;
			} | null;
			byKind?: Array<{
				kind?: string | null;
				count?: number | null;
			}> | null;
			lists?: {
				in?: number | null;
				missing?: number | null;
				averagePosition?: number | null;
			} | null;
			listsIn?: Array<ListsIn> | null;
			listsMissing?: Array<ListsIn> | null;
			others?: Array<{
				url?: string | null;
				pageUrl?: string | null;
				title?: string | null;
				site?: string | null;
				kind?: string | null;
				quote?: string | null;
				publishedAt?: string | null;
				linksToYou?:
					| 'follow'
					| 'nofollow'
					| 'linked'
					| 'none'
					| (string & {})
					| null
					| null;
				checkedAt?: string | null;
			}> | null;
			competitors?: Array<{
				name?: string | null;
				lists?: number | null;
				ahead?: number | null;
			}> | null;
			links?: {
				follow?: number | null;
				nofollow?: number | null;
				linked?: number | null;
				none?: number | null;
			} | null;
			change?: {
				newPages?: number | null;
				newLists?: number | null;
				movedUp?: number | null;
				movedDown?: number | null;
				dropped?: number | null;
			} | null;
			lastCheckedAt?: string | null;
		} | null;
	}>;
	'savedQueries.list': SocialfetchResult<{
		savedQueries?: Array<SavedQuery> | null;
	}>;
	'savedQueries.listChannels': SocialfetchResult<{
		channels?: Array<Channel> | null;
		limit?: number | null;
	}>;
	'savedQueries.listExclusions': SocialfetchResult<{
		exclusions?: Array<{
			kind?:
				| 'author'
				| 'domain'
				| 'community'
				| 'keyword'
				| (string & {})
				| null;
			value?: string | null;
		}> | null;
		counts?: {
			author?: number | null;
			domain?: number | null;
			community?: number | null;
			keyword?: number | null;
		} | null;
		page?: Page | null;
	}>;
	'savedQueries.listMatchNotes': SocialfetchResult<{
		status?: 'open' | 'in_progress' | 'done' | (string & {}) | null;
		assignee?: Author | null;
		notes?: Array<Note> | null;
		activity?: Array<{
			kind?:
				| 'assigned'
				| 'unassigned'
				| 'status'
				| 'note'
				| (string & {})
				| null;
			actor?: Author | null;
			subject?: Author | null;
			status?: 'open' | 'in_progress' | 'done' | (string & {}) | null | null;
			reason?: 'member_left' | (string & {}) | null | null;
			at?: string | null;
		}> | null;
	}>;
	'savedQueries.listMatches': SocialfetchResult<{
		matches?: Array<{
			mention?: {
				key?: string | null;
				platform?:
					| 'twitter'
					| 'reddit'
					| 'youtube'
					| 'tiktok'
					| 'linkedin'
					| 'instagram'
					| 'threads'
					| 'mastodon'
					| 'bluesky'
					| 'hackernews'
					| 'facebook'
					| 'google_news'
					| 'web'
					| 'dev_to'
					| 'substack'
					| 'stack_overflow'
					| 'lemmy'
					| 'spotify'
					| (string & {})
					| null;
				id?: string | null;
				url?: string | null;
				title?: string | null;
				texts?: Array<{
					field?: string | null;
					text?: string | null;
				}> | null;
				text?: string | null;
				evaluatedFields?: Array<string> | null;
				createdAt?: string | null;
				createdAtIsEstimate?: boolean | null;
				author?: {
					id?: string | null;
					handle?: string | null;
					name?: string | null;
					followers?: number | null;
					verified?: boolean | null;
					bot?: boolean | null;
				} | null;
				community?: {
					id?: string | null;
					name?: string | null;
				} | null;
				language?: string | null;
				languageIsDetected?: boolean | null;
				country?: string | null;
				countryMatch?: 'known' | 'unknown' | (string & {}) | null;
				types?: Array<string> | null;
				thread?: {
					parentId?: string | null;
					conversationId?: string | null;
					quotedId?: string | null;
					repostedId?: string | null;
				} | null;
				metrics?: {
					likes?: number | null;
					views?: number | null;
					comments?: number | null;
					shares?: number | null;
				} | null;
				reach?: {
					estimate?: number | null;
					basis?:
						| 'views'
						| 'followers'
						| 'community-members'
						| (string & {})
						| null;
				} | null;
				hashtags?: Array<string> | null;
				mentions?: Array<string> | null;
				links?: Array<string> | null;
				matchedFrom?: Array<string> | null;
				outcome?: 'match' | 'unknown' | (string & {}) | null;
				matchedTerms?: Array<string> | null;
				unevaluableFields?: Array<string> | null;
				categories?: Array<string> | null;
				uncertainCategories?: Array<string> | null;
				duplicateOf?: {
					key?: string | null;
					reason?: 'repost' | 'near-duplicate' | (string & {}) | null;
				} | null;
				sentiment?: {
					label?: 'positive' | 'neutral' | 'negative' | (string & {}) | null;
					source?: 'estimate' | 'manual' | (string & {}) | null;
				} | null;
				insights?: {
					relevance?: 'about' | 'passing' | 'unrelated' | (string & {}) | null;
					kind?:
						| 'complaint'
						| 'question'
						| 'praise'
						| 'buying'
						| 'promotion'
						| 'news'
						| (string & {})
						| null
						| null;
					emotion?:
						| 'joy'
						| 'anger'
						| 'sadness'
						| 'fear'
						| 'surprise'
						| (string & {})
						| null
						| null;
					needsReply?: boolean | null;
					risk?: boolean | null;
					answers?: Array<{
						question?: string | null;
						yes?: boolean | null;
					}> | null;
					scores?: {
						unrelated?: number | null;
						needsReply?: number | null;
						risk?: number | null;
					} | null;
					source?: 'estimate' | 'manual' | (string & {}) | null;
				} | null;
				spoken?: {
					snippets?: Array<{
						text?: string | null;
						startMs?: number | null;
					}> | null;
					transcriptOnly?: boolean | null;
				} | null;
				page?: {
					kind?:
						| 'listicle'
						| 'comparison'
						| 'review'
						| 'directory'
						| 'blog'
						| 'news'
						| 'docs'
						| 'forum'
						| 'other'
						| (string & {})
						| null;
					listSize?: number | null;
					searchRank?: number | null;
					own?: boolean | null;
					checked?:
						| 'confirmed'
						| 'not_found'
						| 'unreadable'
						| (string & {})
						| null;
					checkedAt?: string | null;
					quotes?: Array<string> | null;
					publishedAt?: string | null;
					updatedAt?: string | null;
					byline?: string | null;
					siteName?: string | null;
					canonicalUrl?: string | null;
					position?: number | null;
					items?: Array<string> | null;
					linksToYou?:
						| 'follow'
						| 'nofollow'
						| 'linked'
						| 'none'
						| (string & {})
						| null
						| null;
				} | null;
				relevance?: number | null;
			} | null;
			judgement?: {
				relevant?: boolean | null;
				reason?: string | null;
			} | null;
			versionId?: string | null;
			runId?: string | null;
			firstSeenAt?: string | null;
			lastSeenAt?: string | null;
			tags?: Array<{
				id?: string | null;
				name?: string | null;
				colour?:
					| 'slate'
					| 'red'
					| 'amber'
					| 'green'
					| 'teal'
					| 'blue'
					| 'violet'
					| 'pink'
					| (string & {})
					| null;
			}> | null;
			readAt?: string | null;
			doneAt?: string | null;
			status?: 'open' | 'in_progress' | 'done' | (string & {}) | null;
			assignee?: Author | null;
			assignmentUnseen?: boolean | null;
			notes?: number | null;
			review?: {
				site?:
					| 'trustpilot'
					| 'g2'
					| 'app_store'
					| 'google_play'
					| 'tripadvisor'
					| 'yelp'
					| 'steam'
					| 'product_hunt'
					| (string & {})
					| null;
				reviewPageId?: string | null;
				rating?: number | null;
				recommended?: boolean | null;
			} | null;
		}> | null;
		total?: number | null;
		page?: Page | null;
	}>;
	'savedQueries.listMembers': SocialfetchResult<{
		members?: Array<{
			id?: string | null;
			name?: string | null;
		}> | null;
	}>;
	'savedQueries.listRecipients': SocialfetchResult<{
		recipients?: Array<Recipient> | null;
		limit?: number | null;
	}>;
	'savedQueries.listReviewPages': SocialfetchResult<{
		reviewPages?: Array<ReviewPage> | null;
	}>;
	'savedQueries.listRuns': SocialfetchResult<{
		runs?: Array<Runs> | null;
		page?: Page | null;
	}>;
	'savedQueries.listSources': SocialfetchResult<{
		savedQueryId?: string | null;
		authors?: Array<{
			platform?:
				| 'twitter'
				| 'reddit'
				| 'youtube'
				| 'tiktok'
				| 'linkedin'
				| 'instagram'
				| 'threads'
				| 'mastodon'
				| 'bluesky'
				| 'hackernews'
				| 'facebook'
				| 'google_news'
				| 'web'
				| 'dev_to'
				| 'substack'
				| 'stack_overflow'
				| 'lemmy'
				| 'spotify'
				| (string & {})
				| null;
			handle?: string | null;
			name?: string | null;
			matches?: number | null;
			irrelevant?: number | null;
			followers?: number | null;
			verified?: boolean | null;
			sentiment?: {
				positive?: number | null;
				neutral?: number | null;
				negative?: number | null;
			} | null;
			lastPostedAt?: string | null;
		}> | null;
		communities?: Array<{
			platform?:
				| 'twitter'
				| 'reddit'
				| 'youtube'
				| 'tiktok'
				| 'linkedin'
				| 'instagram'
				| 'threads'
				| 'mastodon'
				| 'bluesky'
				| 'hackernews'
				| 'facebook'
				| 'google_news'
				| 'web'
				| 'dev_to'
				| 'substack'
				| 'stack_overflow'
				| 'lemmy'
				| 'spotify'
				| (string & {})
				| null;
			name?: string | null;
			matches?: number | null;
			irrelevant?: number | null;
			sentiment?: {
				positive?: number | null;
				neutral?: number | null;
				negative?: number | null;
			} | null;
			lastPostedAt?: string | null;
		}> | null;
		sites?: Array<{
			domain?: string | null;
			matches?: number | null;
			irrelevant?: number | null;
			sentiment?: {
				positive?: number | null;
				neutral?: number | null;
				negative?: number | null;
			} | null;
			lastPostedAt?: string | null;
		}> | null;
		totals?: {
			authors?: number | null;
			communities?: number | null;
			sites?: number | null;
		} | null;
		nextCursors?: {
			authors?: string | null;
			communities?: string | null;
			sites?: string | null;
		} | null;
	}>;
	'savedQueries.run': SocialfetchResult<{
		id?: string | null;
		versionId?: string | null;
		trigger?: 'schedule' | 'manual' | (string & {}) | null;
		status?:
			| 'running'
			| 'succeeded'
			| 'partial'
			| 'failed'
			| (string & {})
			| null;
		startedAt?: string | null;
		finishedAt?: string | null;
		creditsCharged?: number | null;
		matchesFound?: number | null;
		matchesNew?: number | null;
		platforms?: Array<{
			platform?:
				| 'twitter'
				| 'reddit'
				| 'youtube'
				| 'tiktok'
				| 'linkedin'
				| 'instagram'
				| 'threads'
				| 'mastodon'
				| 'bluesky'
				| 'hackernews'
				| 'facebook'
				| 'google_news'
				| 'web'
				| 'dev_to'
				| 'substack'
				| 'stack_overflow'
				| 'lemmy'
				| 'spotify'
				| (string & {})
				| null;
			status?:
				| 'exhausted'
				| 'capped'
				| 'budget'
				| 'deadline'
				| 'unsearchable'
				| 'failed'
				| 'interrupted'
				| (string & {})
				| null;
			coverage?: 'full' | 'partial' | 'none' | (string & {}) | null;
			notes?: Array<string> | null;
			searchTerms?: Array<string> | null;
			fetched?: number | null;
			matched?: number | null;
			filtered?: number | null;
			excludedByAuthor?: number | null;
			excludedByCountry?: number | null;
			withCountry?: number | null;
			creditsCharged?: number | null;
			creditsPerPage?: number | null;
			creditsToInclude?: number | null;
			linkCredits?: number | null;
			errors?: Record<string, number> | null;
			unevaluableFields?: Array<string> | null;
		}> | null;
		lookBackDays?: number | null;
		maxCredits?: number | null;
		error?: string | null;
		errorCode?:
			| 'insufficient_credits'
			| 'api_key_limit'
			| 'api_key_revoked'
			| 'all_platforms_failed'
			| 'results_not_kept'
			| 'did_not_finish'
			| 'query_changed'
			| 'query_stopped'
			| 'workspace_inactive'
			| 'zero_retention'
			| (string & {})
			| null
			| null;
	}>;
	'savedQueries.setPdfReport': SocialfetchResult<{
		every?: 'week' | 'month' | (string & {}) | null | null;
		nextAt?: string | null;
		lastSentAt?: string | null;
		recipients?: number | null;
		channels?: number | null;
	}>;
	'savedQueries.startCheck': SocialfetchResult<{
		id?: string | null;
		status?: 'running' | 'done' | 'stopped' | 'failed' | (string & {}) | null;
		reason?:
			| 'balance'
			| 'key_budget'
			| 'cap'
			| 'zero_retention'
			| 'key_revoked'
			| 'unavailable'
			| 'expired'
			| 'stopped'
			| 'paused'
			| 'workspace_inactive'
			| 'attempts'
			| 'max_credits'
			| (string & {})
			| null
			| null;
		sentiment?: boolean | null;
		insights?: boolean | null;
		total?: number | null;
		processed?: number | null;
		checked?: number | null;
		creditsCharged?: number | null;
		startedAt?: string | null;
		finishedAt?: string | null;
	}>;
	'savedQueries.startLookBack': SocialfetchResult<{
		pending?: {
			days?: number | null;
			maxCredits?: number | null;
			requestedAt?: string | null;
		} | null;
		run?: Runs | null;
		history?: History | null;
	}>;
	'savedQueries.stopCheck': SocialfetchResult<{
		id?: string | null;
		status?: 'running' | 'done' | 'stopped' | 'failed' | (string & {}) | null;
		reason?:
			| 'balance'
			| 'key_budget'
			| 'cap'
			| 'zero_retention'
			| 'key_revoked'
			| 'unavailable'
			| 'expired'
			| 'stopped'
			| 'paused'
			| 'workspace_inactive'
			| 'attempts'
			| 'max_credits'
			| (string & {})
			| null
			| null;
		sentiment?: boolean | null;
		insights?: boolean | null;
		total?: number | null;
		processed?: number | null;
		checked?: number | null;
		creditsCharged?: number | null;
		startedAt?: string | null;
		finishedAt?: string | null;
	}>;
	'savedQueries.stopLookBack': SocialfetchResult<{
		history?: History | null;
	}>;
	'savedQueries.update': SocialfetchResult<{
		id?: string | null;
		name?: string | null;
		query?: string | null;
		syntax?:
			| 'native'
			| 'x'
			| 'onclusive'
			| 'talkwalker'
			| 'brandwatch'
			| 'meltwater'
			| (string & {})
			| null;
		normalizedQuery?: string | null;
		versionId?: string | null;
		platforms?: Array<
			| 'twitter'
			| 'reddit'
			| 'youtube'
			| 'tiktok'
			| 'linkedin'
			| 'instagram'
			| 'threads'
			| 'mastodon'
			| 'bluesky'
			| 'hackernews'
			| 'facebook'
			| 'google_news'
			| 'web'
			| 'dev_to'
			| 'substack'
			| 'stack_overflow'
			| 'lemmy'
			| 'spotify'
			| (string & {})
		> | null;
		maxCreditsPerRun?: number | null;
		cadenceMinutes?: number | null;
		monthlyCreditCap?: number | null;
		spentThisMonth?: number | null;
		status?: 'active' | 'paused' | 'capped' | 'broken' | (string & {}) | null;
		statusReason?: string | null;
		nextRunAt?: string | null;
		lastRunAt?: string | null;
		webhookEndpointId?: string | null;
		alertThreshold?: {
			posts?: number | null;
			window?: 'hour' | 'day' | (string & {}) | null;
		} | null;
		spikeSensitivity?: 'low' | 'normal' | 'high' | (string & {}) | null;
		summaryLanguage?:
			| 'en'
			| 'es'
			| 'fr'
			| 'de'
			| 'it'
			| 'pt'
			| 'nl'
			| 'sv'
			| 'da'
			| 'no'
			| 'fi'
			| 'pl'
			| 'cs'
			| 'ro'
			| 'hu'
			| 'el'
			| 'tr'
			| 'ru'
			| 'uk'
			| 'ar'
			| 'he'
			| 'hi'
			| 'id'
			| 'th'
			| 'vi'
			| 'ja'
			| 'ko'
			| 'zh'
			| (string & {})
			| null;
		negativeSpikeAlert?: boolean | null;
		alertDailyCap?: number | null;
		briefing?: 'daily' | 'weekly' | (string & {}) | null | null;
		briefingTime?: {
			hour?: number | null;
			timeZone?: string | null;
		} | null;
		noise?: Array<
			'jobs' | 'giveaways' | 'crypto-spam' | 'spam' | 'copies' | (string & {})
		> | null;
		sentiment?: boolean | null;
		lookUpFollowers?: boolean | null;
		insights?: {
			about?: string | null;
			questions?: Array<string> | null;
		} | null;
		spokenVideos?: number | null;
		pageCheckPages?: number | null;
		brief?: string | null;
		platformSearches?: {
			twitter?: Array<string> | null;
			reddit?: Array<string> | null;
			youtube?: Array<string> | null;
			tiktok?: Array<string> | null;
			linkedin?: Array<string> | null;
			instagram?: Array<string> | null;
			threads?: Array<string> | null;
			mastodon?: Array<string> | null;
			bluesky?: Array<string> | null;
			hackernews?: Array<string> | null;
			google_news?: Array<string> | null;
			web?: Array<string> | null;
			dev_to?: Array<string> | null;
			substack?: Array<string> | null;
			stack_overflow?: Array<string> | null;
			lemmy?: Array<string> | null;
			spotify?: Array<string> | null;
		} | null;
		countries?: Array<
			| 'AD'
			| 'AE'
			| 'AF'
			| 'AG'
			| 'AI'
			| 'AL'
			| 'AM'
			| 'AO'
			| 'AQ'
			| 'AR'
			| 'AS'
			| 'AT'
			| 'AU'
			| 'AW'
			| 'AX'
			| 'AZ'
			| 'BA'
			| 'BB'
			| 'BD'
			| 'BE'
			| 'BF'
			| 'BG'
			| 'BH'
			| 'BI'
			| 'BJ'
			| 'BL'
			| 'BM'
			| 'BN'
			| 'BO'
			| 'BQ'
			| 'BR'
			| 'BS'
			| 'BT'
			| 'BV'
			| 'BW'
			| 'BY'
			| 'BZ'
			| 'CA'
			| 'CC'
			| 'CD'
			| 'CF'
			| 'CG'
			| 'CH'
			| 'CI'
			| 'CK'
			| 'CL'
			| 'CM'
			| 'CN'
			| 'CO'
			| 'CR'
			| 'CU'
			| 'CV'
			| 'CW'
			| 'CX'
			| 'CY'
			| 'CZ'
			| 'DE'
			| 'DJ'
			| 'DK'
			| 'DM'
			| 'DO'
			| 'DZ'
			| 'EC'
			| 'EE'
			| 'EG'
			| 'EH'
			| 'ER'
			| 'ES'
			| 'ET'
			| 'FI'
			| 'FJ'
			| 'FK'
			| 'FM'
			| 'FO'
			| 'FR'
			| 'GA'
			| 'GB'
			| 'GD'
			| 'GE'
			| 'GF'
			| 'GG'
			| 'GH'
			| 'GI'
			| 'GL'
			| 'GM'
			| 'GN'
			| 'GP'
			| 'GQ'
			| 'GR'
			| 'GS'
			| 'GT'
			| 'GU'
			| 'GW'
			| 'GY'
			| 'HK'
			| 'HM'
			| 'HN'
			| 'HR'
			| 'HT'
			| 'HU'
			| 'ID'
			| 'IE'
			| 'IL'
			| 'IM'
			| 'IN'
			| 'IO'
			| 'IQ'
			| 'IR'
			| 'IS'
			| 'IT'
			| 'JE'
			| 'JM'
			| 'JO'
			| 'JP'
			| 'KE'
			| 'KG'
			| 'KH'
			| 'KI'
			| 'KM'
			| 'KN'
			| 'KP'
			| 'KR'
			| 'KW'
			| 'KY'
			| 'KZ'
			| 'LA'
			| 'LB'
			| 'LC'
			| 'LI'
			| 'LK'
			| 'LR'
			| 'LS'
			| 'LT'
			| 'LU'
			| 'LV'
			| 'LY'
			| 'MA'
			| 'MC'
			| 'MD'
			| 'ME'
			| 'MF'
			| 'MG'
			| 'MH'
			| 'MK'
			| 'ML'
			| 'MM'
			| 'MN'
			| 'MO'
			| 'MP'
			| 'MQ'
			| 'MR'
			| 'MS'
			| 'MT'
			| 'MU'
			| 'MV'
			| 'MW'
			| 'MX'
			| 'MY'
			| 'MZ'
			| 'NA'
			| 'NC'
			| 'NE'
			| 'NF'
			| 'NG'
			| 'NI'
			| 'NL'
			| 'NO'
			| 'NP'
			| 'NR'
			| 'NU'
			| 'NZ'
			| 'OM'
			| 'PA'
			| 'PE'
			| 'PF'
			| 'PG'
			| 'PH'
			| 'PK'
			| 'PL'
			| 'PM'
			| 'PN'
			| 'PR'
			| 'PS'
			| 'PT'
			| 'PW'
			| 'PY'
			| 'QA'
			| 'RE'
			| 'RO'
			| 'RS'
			| 'RU'
			| 'RW'
			| 'SA'
			| 'SB'
			| 'SC'
			| 'SD'
			| 'SE'
			| 'SG'
			| 'SH'
			| 'SI'
			| 'SJ'
			| 'SK'
			| 'SL'
			| 'SM'
			| 'SN'
			| 'SO'
			| 'SR'
			| 'SS'
			| 'ST'
			| 'SV'
			| 'SX'
			| 'SY'
			| 'SZ'
			| 'TC'
			| 'TD'
			| 'TF'
			| 'TG'
			| 'TH'
			| 'TJ'
			| 'TK'
			| 'TL'
			| 'TM'
			| 'TN'
			| 'TO'
			| 'TR'
			| 'TT'
			| 'TV'
			| 'TW'
			| 'TZ'
			| 'UA'
			| 'UG'
			| 'UM'
			| 'US'
			| 'UY'
			| 'UZ'
			| 'VA'
			| 'VC'
			| 'VE'
			| 'VG'
			| 'VI'
			| 'VN'
			| 'VU'
			| 'WF'
			| 'WS'
			| 'XK'
			| 'YE'
			| 'YT'
			| 'ZA'
			| 'ZM'
			| 'ZW'
			| (string & {})
		> | null;
		unknownCountry?: 'keep' | 'exclude' | (string & {}) | null;
		ownAccounts?: Array<string> | null;
		ownSites?: Array<string> | null;
		lookBack?: {
			days?: number | null;
			maxCredits?: number | null;
			requestedAt?: string | null;
		} | null;
		matchCount?: number | null;
		exclusionCount?: number | null;
		competitorOf?: string | null;
		creditsWait?: {
			since?: string | null;
			lastRanAt?: string | null;
		} | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	}>;
	'savedQueries.updateChannels': SocialfetchResult<{
		added?: number | null;
		updated?: number | null;
		removed?: number | null;
		channels?: Array<Channel> | null;
		limit?: number | null;
	}>;
	'savedQueries.updateExclusions': SocialfetchResult<{
		added?: number | null;
		removed?: number | null;
		counts?: {
			author?: number | null;
			domain?: number | null;
			community?: number | null;
			keyword?: number | null;
		} | null;
	}>;
	'savedQueries.updateMatchWorkflow': SocialfetchResult<{
		matches?: number | null;
		assigned?: number | null;
		statusChanged?: number | null;
	}>;
	'savedQueries.updateRecipients': SocialfetchResult<{
		added?: number | null;
		updated?: number | null;
		removed?: number | null;
		confirmationsSent?: number | null;
		recipients?: Array<Recipient> | null;
		limit?: number | null;
	}>;
	'savedQueries.updateReviewPages': SocialfetchResult<{
		added?: Array<ReviewPage> | null;
		removed?: number | null;
		reviewPages?: Array<ReviewPage> | null;
	}>;
};
