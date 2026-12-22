// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
// `unknown`: Social Fetch's spec leaves these values open, such as scraped page data or the
// parameters of whichever endpoint a job or monitor runs.
export type Page = {
	hasMore?: boolean | null;
	nextCursor?: string | null;
};
export type Point = {
	metric?: string | null;
	periodType?: string | null;
	asOfDate?: string | null;
	currency?: string | null;
	value?: number | string | boolean | unknown | null;
};
export type Serie = {
	metric?: string | null;
	points?: Array<Point> | null;
};
export type YahooFinanceInputs = {
	'yahooFinance.getAnalyst': {
		symbol: string;
	};
	'yahooFinance.getChart': {
		symbol: string;
		interval?:
			| '1m'
			| '2m'
			| '5m'
			| '15m'
			| '30m'
			| '60m'
			| '90m'
			| '1h'
			| '4h'
			| '1d'
			| '5d'
			| '1wk'
			| '1mo'
			| '3mo';
		range?:
			| '1d'
			| '5d'
			| '1mo'
			| '3mo'
			| '6mo'
			| '1y'
			| '2y'
			| '5y'
			| '10y'
			| 'ytd'
			| 'max';
		start?: string;
		end?: string;
		events?: Array<'div' | 'split' | 'capitalGain'> | string;
		includeExtendedHours?: boolean;
	};
	'yahooFinance.getEarnings': {
		symbol: string;
	};
	'yahooFinance.getFund': {
		symbol: string;
	};
	'yahooFinance.getHolders': {
		symbol: string;
	};
	'yahooFinance.getIndustry': {
		industry: string;
	};
	'yahooFinance.getInsiders': {
		symbol: string;
	};
	'yahooFinance.getInsights': {
		symbol: string;
	};
	'yahooFinance.getInstrument': {
		symbol: string;
		region?: string;
		language?: string;
	};
	'yahooFinance.getMarket': {
		region?: string;
		language?: string;
	};
	'yahooFinance.getOptions': {
		symbol: string;
		expiration?: string;
		straddle?: boolean;
	};
	'yahooFinance.getProfile': {
		symbol: string;
	};
	'yahooFinance.getScreener': {
		screenerId: string | number;
		limit?: number;
		offset?: number;
		sort?: string;
		order?: 'asc' | 'desc';
		cursor?: string;
	};
	'yahooFinance.getSector': {
		sector: string;
	};
	'yahooFinance.getStatistics': {
		symbol: string;
	};
	'yahooFinance.getTranscript': {
		symbol: string;
		eventId: number | string;
	};
	'yahooFinance.listCalendar': {
		type?: 'earnings' | 'economic' | 'splits' | 'ipo';
		from: string;
		to: string;
		region?: string;
		language?: string;
		limit?: number;
		offset?: number;
		cursor?: string;
	};
	'yahooFinance.listFilings': {
		symbol: string;
	};
	'yahooFinance.listFinancials': {
		symbol: string;
		statement?: 'income' | 'balance-sheet' | 'cash-flow';
		period?: 'annual' | 'quarterly' | 'trailing';
	};
	'yahooFinance.listFundamentals': {
		symbol: string;
		metrics: Array<string> | string;
		period?: 'annual' | 'quarterly' | 'trailing';
	};
	'yahooFinance.listNews': {
		symbol: string;
		region?: string;
		language?: string;
	};
	'yahooFinance.listQuotes': {
		symbols: Array<string> | string;
		region?: string;
		language?: string;
	};
	'yahooFinance.listRelated': {
		symbol: string;
	};
	'yahooFinance.listScreenerFields': {
		instrumentType?:
			| 'equity'
			| 'etf'
			| 'mutualfund'
			| 'crypto'
			| 'index'
			| 'future'
			| 'currency'
			| 'option';
		includePremium?: boolean;
	};
	'yahooFinance.listScreeners': Record<string, never>;
	'yahooFinance.listTranscripts': {
		symbol: string;
	};
	'yahooFinance.listTrending': {
		region?: string;
		limit?: number;
	};
	'yahooFinance.lookup': {
		query: string;
		type?:
			| 'equity'
			| 'etf'
			| 'mutualfund'
			| 'index'
			| 'future'
			| 'currency'
			| 'cryptocurrency';
		limit?: number;
		offset?: number;
		cursor?: string;
	};
	'yahooFinance.search': {
		query: string;
		region?: string;
		language?: string;
	};
	'yahooFinance.searchScreener': {
		instrumentType?:
			| 'equity'
			| 'etf'
			| 'mutualfund'
			| 'crypto'
			| 'index'
			| 'future'
			| 'currency'
			| 'option';
		filters?: Array<
			{
				field: string;
				operator?:
					| 'EQ'
					| 'GT'
					| 'GTE'
					| 'LT'
					| 'LTE'
					| 'BTWN'
					| 'GTELT'
					| 'MATCH_PHRASE'
					| 'MATCH_ANY'
					| 'MATCH_ALL'
					| 'MUST_NOT';
				value?: string | number | boolean;
				values?: Array<string | number | boolean>;
			} & Record<string, unknown>
		>;
		query?: Record<string, unknown>;
		sort?: string;
		order?: 'asc' | 'desc';
		limit?: number;
		offset?: number;
		cursor?: string;
	};
};
export type YahooFinanceOutputs = {
	'yahooFinance.getAnalyst': SocialfetchResult<
		{
			lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
			symbol?: string | null;
			sources?: Record<
				string,
				'ok' | 'empty' | 'not_found' | 'unavailable' | (string & {})
			> | null;
			recommendationTrend?: Record<string, unknown> | null;
			upgradeDowngradeHistory?: Record<string, unknown> | null;
			financialData?: Record<string, unknown> | null;
			insights?: Record<string, unknown> | null;
		} & Record<string, unknown>
	>;
	'yahooFinance.getChart': SocialfetchResult<
		{
			lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
			symbol?: string | null;
			interval?: string | null;
			range?: string | null;
			bars?: number | null;
			truncated?: boolean | null;
			chart?: Record<string, unknown> | null;
		} & Record<string, unknown>
	>;
	'yahooFinance.getEarnings': SocialfetchResult<
		{
			lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
			symbol?: string | null;
			sources?: Record<
				string,
				'ok' | 'empty' | 'not_found' | 'unavailable' | (string & {})
			> | null;
			earnings?: Record<string, unknown> | null;
			earningsHistory?: Record<string, unknown> | null;
			earningsTrend?: Record<string, unknown> | null;
			earningsGaap?: Record<string, unknown> | null;
			earningsNonGaap?: Record<string, unknown> | null;
			calendarEvents?: Record<string, unknown> | null;
		} & Record<string, unknown>
	>;
	'yahooFinance.getFund': SocialfetchResult<
		{
			lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
			symbol?: string | null;
			sources?: Record<
				string,
				'ok' | 'empty' | 'not_found' | 'unavailable' | (string & {})
			> | null;
			fundProfile?: Record<string, unknown> | null;
			fundPerformance?: Record<string, unknown> | null;
			topHoldings?: Record<string, unknown> | null;
		} & Record<string, unknown>
	>;
	'yahooFinance.getHolders': SocialfetchResult<
		{
			lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
			symbol?: string | null;
			sources?: Record<
				string,
				'ok' | 'empty' | 'not_found' | 'unavailable' | (string & {})
			> | null;
			institutionOwnership?: Record<string, unknown> | null;
			fundOwnership?: Record<string, unknown> | null;
			majorHoldersBreakdown?: Record<string, unknown> | null;
			majorDirectHolders?: Record<string, unknown> | null;
		} & Record<string, unknown>
	>;
	'yahooFinance.getIndustry': SocialfetchResult<
		{
			lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
			industry?: string | null;
			data?: Record<string, unknown> | null;
		} & Record<string, unknown>
	>;
	'yahooFinance.getInsiders': SocialfetchResult<
		{
			lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
			symbol?: string | null;
			sources?: Record<
				string,
				'ok' | 'empty' | 'not_found' | 'unavailable' | (string & {})
			> | null;
			insiderHolders?: Record<string, unknown> | null;
			insiderTransactions?: Record<string, unknown> | null;
			netSharePurchaseActivity?: Record<string, unknown> | null;
		} & Record<string, unknown>
	>;
	'yahooFinance.getInsights': SocialfetchResult<
		{
			lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
			symbol?: string | null;
			insights?: Record<string, unknown> | null;
		} & Record<string, unknown>
	>;
	'yahooFinance.getInstrument': SocialfetchResult<
		{
			lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
			symbol?: string | null;
			instrument?: Record<string, unknown> | null;
			quoteType?: Record<string, unknown> | null;
			sources?: {
				quote?: 'ok' | 'empty' | 'not_found' | (string & {}) | null;
				quoteType?: 'ok' | 'empty' | 'unavailable' | (string & {}) | null;
			} | null;
		} & Record<string, unknown>
	>;
	'yahooFinance.getMarket': SocialfetchResult<
		{
			region?: string | null;
			summary?: Array<Record<string, unknown>> | null;
			clock?: Record<string, unknown> | null;
			lists?: Record<string, unknown> | null;
			currencies?: Array<Record<string, unknown>> | null;
			sources?: Record<
				string,
				'ok' | 'empty' | 'not_found' | 'unavailable' | (string & {})
			> | null;
		} & Record<string, unknown>
	>;
	'yahooFinance.getOptions': SocialfetchResult<
		{
			lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
			symbol?: string | null;
			expirations?: Array<string> | null;
			strikes?: Array<number> | null;
			hasMiniOptions?: boolean | null;
			quote?: Record<string, unknown> | null;
			options?: Array<Record<string, unknown>> | null;
		} & Record<string, unknown>
	>;
	'yahooFinance.getProfile': SocialfetchResult<
		{
			lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
			symbol?: string | null;
			sources?: Record<
				string,
				'ok' | 'empty' | 'not_found' | 'unavailable' | (string & {})
			> | null;
			assetProfile?: Record<string, unknown> | null;
			summaryProfile?: Record<string, unknown> | null;
		} & Record<string, unknown>
	>;
	'yahooFinance.getScreener': SocialfetchResult<
		{
			lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
			screenerId?: string | null;
			canonicalName?: string | null;
			title?: string | null;
			description?: string | null;
			quoteType?: string | null;
			total?: number | null;
			start?: number | null;
			count?: number | null;
			quotes?: Array<Record<string, unknown>> | null;
			page?: Page | null;
			windowClamped?: boolean | null;
		} & Record<string, unknown>
	>;
	'yahooFinance.getSector': SocialfetchResult<
		{
			lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
			sector?: string | null;
			data?: Record<string, unknown> | null;
		} & Record<string, unknown>
	>;
	'yahooFinance.getStatistics': SocialfetchResult<
		{
			lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
			symbol?: string | null;
			sources?: Record<
				string,
				'ok' | 'empty' | 'not_found' | 'unavailable' | (string & {})
			> | null;
			defaultKeyStatistics?: Record<string, unknown> | null;
			summaryDetail?: Record<string, unknown> | null;
			financialData?: Record<string, unknown> | null;
			valuation?: Array<{
				metric?: string | null;
				periodType?: string | null;
				asOfDate?: string | null;
				currency?: string | null;
				value?: number | string | boolean | unknown | null;
				label?: string | null;
			}> | null;
		} & Record<string, unknown>
	>;
	'yahooFinance.getTranscript': SocialfetchResult<
		{
			lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
			symbol?: string | null;
			eventId?: number | null;
			reason?: 'no_transcript_key' | 'not_found' | (string & {}) | null | null;
			transcript?: Record<string, unknown> | null;
			sources?: Record<
				string,
				'ok' | 'empty' | 'not_found' | 'unavailable' | (string & {})
			> | null;
		} & Record<string, unknown>
	>;
	'yahooFinance.listCalendar': SocialfetchResult<
		{
			type?: string | null;
			from?: string | null;
			to?: string | null;
			total?: number | null;
			start?: number | null;
			count?: number | null;
			events?: Array<Record<string, unknown>> | null;
			page?: Page | null;
		} & Record<string, unknown>
	>;
	'yahooFinance.listFilings': SocialfetchResult<
		{
			lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
			symbol?: string | null;
			filings?: Array<Record<string, unknown>> | null;
			reports?: Array<Record<string, unknown>> | null;
			sources?: Record<
				string,
				'ok' | 'empty' | 'not_found' | 'unavailable' | (string & {})
			> | null;
		} & Record<string, unknown>
	>;
	'yahooFinance.listFinancials': SocialfetchResult<
		{
			lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
			symbol?: string | null;
			statement?: string | null;
			period?: string | null;
			metrics?: Array<string> | null;
			series?: Array<Serie> | null;
			points?: Array<Point> | null;
			sources?: Record<
				string,
				'ok' | 'empty' | 'not_found' | 'unavailable' | (string & {})
			> | null;
		} & Record<string, unknown>
	>;
	'yahooFinance.listFundamentals': SocialfetchResult<
		{
			lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
			symbol?: string | null;
			period?: string | null;
			metrics?: Array<string> | null;
			series?: Array<Serie> | null;
			points?: Array<Point> | null;
			sources?: Record<
				string,
				'ok' | 'empty' | 'not_found' | 'unavailable' | (string & {})
			> | null;
		} & Record<string, unknown>
	>;
	'yahooFinance.listNews': SocialfetchResult<
		{
			lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
			symbol?: string | null;
			items?: Array<
				{
					id?: string | null;
					title?: string | null;
					description?: string | null;
					publisher?: string | null;
					link?: string | null;
					publishedAt?: string | null;
					type?: string | null;
					thumbnailUrl?: string | null;
					relatedTickers?: Array<string> | null;
				} & Record<string, unknown>
			> | null;
			sources?: Record<
				string,
				'ok' | 'empty' | 'not_found' | 'unavailable' | (string & {})
			> | null;
		} & Record<string, unknown>
	>;
	'yahooFinance.listQuotes': SocialfetchResult<
		{
			results?: Array<
				{
					symbol?: string | null;
					lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
					instrument?: Record<string, unknown> | null;
				} & Record<string, unknown>
			> | null;
			summary?: {
				requested?: number | null;
				found?: number | null;
				notFound?: number | null;
			} | null;
		} & Record<string, unknown>
	>;
	'yahooFinance.listRelated': SocialfetchResult<
		{
			lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
			symbol?: string | null;
			recommendations?: Array<
				{
					symbol?: string | null;
					score?: number | null;
				} & Record<string, unknown>
			> | null;
			recommendedSymbols?: Array<string> | null;
			sources?: Record<
				string,
				'ok' | 'empty' | 'not_found' | 'unavailable' | (string & {})
			> | null;
		} & Record<string, unknown>
	>;
	'yahooFinance.listScreenerFields': SocialfetchResult<
		{
			instrumentType?: string | null;
			fields?: Array<
				{
					fieldId?: string | null;
					displayName?: string | null;
					type?: string | null;
					sortable?: boolean | null;
					dropdownSupported?: boolean | null;
					deprecated?: boolean | null;
					isPremium?: boolean | null;
					responseField?: string | null;
					categoryId?: string | null;
					categoryName?: string | null;
				} & Record<string, unknown>
			> | null;
			categories?: Array<Record<string, unknown>> | null;
			count?: number | null;
		} & Record<string, unknown>
	>;
	'yahooFinance.listScreeners': SocialfetchResult<
		{
			screeners?: Array<
				{
					id?: string | null;
					canonicalName?: string | null;
					title?: string | null;
					description?: string | null;
					quoteType?: string | null;
				} & Record<string, unknown>
			> | null;
			count?: number | null;
		} & Record<string, unknown>
	>;
	'yahooFinance.listTranscripts': SocialfetchResult<
		{
			lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
			symbol?: string | null;
			transcripts?: Array<Record<string, unknown>> | null;
			sources?: Record<
				string,
				'ok' | 'empty' | 'not_found' | 'unavailable' | (string & {})
			> | null;
		} & Record<string, unknown>
	>;
	'yahooFinance.listTrending': SocialfetchResult<
		{
			region?: string | null;
			count?: number | null;
			symbols?: Array<string> | null;
			quotes?: Array<Record<string, unknown>> | null;
		} & Record<string, unknown>
	>;
	'yahooFinance.lookup': SocialfetchResult<
		{
			query?: string | null;
			type?: string | null;
			total?: number | null;
			start?: number | null;
			count?: number | null;
			documents?: Array<Record<string, unknown>> | null;
			page?: Page | null;
			windowClamped?: boolean | null;
		} & Record<string, unknown>
	>;
	'yahooFinance.search': SocialfetchResult<
		{
			query?: string | null;
			count?: number | null;
			quotes?: Array<Record<string, unknown>> | null;
			news?: Array<Record<string, unknown>> | null;
			lists?: Array<Record<string, unknown>> | null;
			researchReports?: Array<Record<string, unknown>> | null;
			screenerFieldResults?: Array<Record<string, unknown>> | null;
		} & Record<string, unknown>
	>;
	'yahooFinance.searchScreener': SocialfetchResult<
		{
			instrumentType?: string | null;
			total?: number | null;
			start?: number | null;
			count?: number | null;
			quotes?: Array<Record<string, unknown>> | null;
			page?: Page | null;
			windowClamped?: boolean | null;
		} & Record<string, unknown>
	>;
};
