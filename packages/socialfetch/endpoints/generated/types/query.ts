// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
// `unknown`: Social Fetch's spec leaves these values open, such as scraped page data or the
// parameters of whichever endpoint a job or monitor runs.
export type Platform = {
	platform?:
		| 'twitter'
		| 'reddit'
		| 'youtube'
		| 'tiktok'
		| 'linkedin'
		| 'threads'
		| 'instagram'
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
	coverage?: 'full' | 'partial' | 'none' | (string & {}) | null;
	notes?: Array<string> | null;
	searchTerms?: Array<string> | null;
	estimatedCredits?: number | null;
	creditsPerPage?: number | null;
	creditsToInclude?: number | null;
	linkCredits?: number | null;
	custom?: boolean | null;
};
export type ShouldMatch = {
	outcome?: 'match' | 'no-match' | 'unknown' | (string & {}) | null;
	agrees?: boolean | null;
	matchedTerms?: Array<string> | null;
	unevaluableFields?: Array<string> | null;
};
export type QueryInputs = {
	'query.ask': {
		query: string;
	};
	'query.search': {
		idempotencyKey: string;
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
		since?: string;
		until?: string;
		maxCredits: number;
		maxTotalCredits?: number;
		strict?: boolean;
		sentiment?: boolean;
		insights?: {
			about: string;
			questions?: Array<string>;
		};
		spoken?: {
			maxVideos?: number;
		};
		pages?: {
			maxPages?: number;
		};
		noise?: Array<'jobs' | 'giveaways' | 'crypto-spam' | 'spam' | 'copies'>;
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
		};
		plainLanguage?: {
			enrich?: number;
		};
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
		resume?: string;
	};
	'query.suggest': {
		brief: string;
		examples?: {
			shouldMatch?: Array<string>;
			shouldNotMatch?: Array<string>;
		};
		languages?: Array<string>;
		platforms?: Array<
			| 'twitter'
			| 'reddit'
			| 'youtube'
			| 'tiktok'
			| 'linkedin'
			| 'threads'
			| 'instagram'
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
		previousQuery?: string;
		explainIn?: 'en' | 'es';
		maxCredits?: number;
	};
	'query.validate': {
		query: string;
		syntax?:
			| 'native'
			| 'x'
			| 'onclusive'
			| 'talkwalker'
			| 'brandwatch'
			| 'meltwater'
			| 'auto';
		platforms?: Array<
			| 'twitter'
			| 'reddit'
			| 'youtube'
			| 'tiktok'
			| 'linkedin'
			| 'threads'
			| 'instagram'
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
		since?: string;
		until?: string;
		maxCredits?: number;
		language?: 'en' | 'es';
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
		};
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
	};
};
export type QueryOutputs = {
	'query.ask': SocialfetchResult<{
		query?: string | null;
		routedOperation?: {
			operationId?: string | null;
			method?: string | null;
			path?: string | null;
			params?: Record<string, unknown> | null;
		} | null;
		lookup?: {
			data?: unknown;
			meta?: {
				requestId?: string | null;
				creditsCharged?: number | null;
				version?: 'v1' | (string & {}) | null;
			} | null;
		} | null;
	}>;
	'query.search': SocialfetchResult<{
		normalizedQuery?: string | null;
		mentions?: Array<{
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
		}> | null;
		filtered?: {
			jobs?: number | null;
			giveaways?: number | null;
			'crypto-spam'?: number | null;
			spam?: number | null;
			copies?: number | null;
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
		warnings?: Array<string> | null;
		plan?: {
			question?: string | null;
			query?: string | null;
			source?: 'planner' | 'fallback' | (string & {}) | null;
			note?: string | null;
			reads?: {
				posts?: number | null;
				creditsCharged?: number | null;
			} | null;
		} | null;
		themes?: Array<{
			label?: string | null;
			summary?: string | null;
			keys?: Array<string> | null;
		}> | null;
		credits?: {
			searches?: number | null;
			newsLinks?: number | null;
			sentiment?: number | null;
			insights?: number | null;
			spoken?: number | null;
			pages?: number | null;
			plainLanguage?: number | null;
			extras?: number | null;
			total?: number | null;
			maxCredits?: number | null;
			maxTotalCredits?: number | null;
		} | null;
		resume?: {
			token?: string | null;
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
		} | null;
	}>;
	'query.suggest': SocialfetchResult<{
		status?: 'suggested' | 'refused' | (string & {}) | null;
		refusal?: {
			reason?:
				| 'not_a_brief'
				| 'no_valid_query'
				| 'unusable_answer'
				| (string & {})
				| null;
			message?: string | null;
		} | null;
		query?: string | null;
		normalizedQuery?: string | null;
		explanation?: string | null;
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
		note?: string | null;
		examples?: {
			shouldMatch?: Array<ShouldMatch> | null;
			shouldNotMatch?: Array<ShouldMatch> | null;
		} | null;
		platforms?: Array<Platform> | null;
		estimatedCredits?: number | null;
		warnings?: Array<string> | null;
		aiGenerated?: true | null;
	}>;
	'query.validate': SocialfetchResult<{
		valid?: boolean | null;
		error?: {
			reason?: string | null;
			message?: string | null;
			start?: number | null;
			end?: number | null;
		} | null;
		normalizedQuery?: string | null;
		explanation?: string | null;
		detected?: {
			syntax?:
				| 'native'
				| 'x'
				| 'onclusive'
				| 'talkwalker'
				| 'brandwatch'
				| 'meltwater'
				| (string & {})
				| null;
			marks?: Array<string> | null;
		} | null;
		import?: {
			syntax?:
				| 'x'
				| 'onclusive'
				| 'talkwalker'
				| 'brandwatch'
				| 'meltwater'
				| (string & {})
				| null;
			fidelity?: 'exact' | 'approximate' | 'partial' | (string & {}) | null;
			clauses?: Array<{
				start?: number | null;
				end?: number | null;
				text?: string | null;
				status?:
					| 'exact'
					| 'equivalent'
					| 'approximated'
					| 'unsupported'
					| (string & {})
					| null;
				note?: string | null;
				translatedTo?: string | null;
			}> | null;
			since?: string | null;
			until?: string | null;
		} | null;
		platforms?: Array<Platform> | null;
		estimatedCredits?: number | null;
		linkCredits?: number | null;
		warnings?: Array<string> | null;
		breadth?: {
			level?: 'narrow' | 'medium' | 'broad' | (string & {}) | null;
			commonWords?: Array<string> | null;
		} | null;
	}>;
};
