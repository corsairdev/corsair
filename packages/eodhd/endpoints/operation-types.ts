// Generated from Eodhd's OpenAPI spec (https://eodhistoricaldata.github.io/EODHD-openapi/openapi.yaml,
// fetched 2026-12-08); eodhd-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type EodhdJsonValue =
	| null
	| boolean
	| number
	| string
	| EodhdJsonValue[]
	| { [key: string]: EodhdJsonValue | undefined };

export const EODHD_OPERATION_IDS = [
	'account.get',
	'calendars.getEarningsTrends',
	'calendars.getUpcomingDividends',
	'calendars.getUpcomingEarnings',
	'calendars.getUpcomingIPOs',
	'calendars.getUpcomingSplits',
	'cboe.getIndex',
	'cboe.listIndices',
	'corporateActions.getHistoricalDividends',
	'corporateActions.getHistoricalSplits',
	'corporateActions.getSymbolChangeHistory',
	'corporateActions.listInsiderTransactions',
	'creditRisk.getCdsMarketAggregates',
	'creditRisk.getCorporateCmdi',
	'creditRisk.getCorporateHqmYields',
	'creditRisk.getSovereignCdsSpreads',
	'creditRisk.getSovereignCreditRatings',
	'creditRisk.getSovereignDefaultSpreads',
	'creditRisk.getSovereignRiskPremium',
	'economics.getCommodityHistoricalData',
	'economics.getEconomicEventsData',
	'economics.getMacroIndicatorData',
	'exchanges.getDetails',
	'exchanges.getIdMapping',
	'exchanges.getMarketDetails',
	'exchanges.list',
	'exchanges.listMarketDetails',
	'exchanges.listSymbols',
	'fundamentals.listBulk',
	'fundamentals.getExtended',
	'fundamentals.get',
	'fundamentals.listBulkExtended',
	'logos.download',
	'logos.downloadSvg',
	'news.list',
	'news.getNewsWordWeights',
	'news.getSentimentData',
	'prices.getBulkEod',
	'prices.getDelayedQuotes',
	'prices.getEod',
	'prices.getIntradayHistoricalData',
	'prices.getRealTimeHistory',
	'prices.getTickData',
	'prices.getUSQuoteDelayed',
	'rates.getFundingStressSpreads',
	'rates.listPolicy',
	'rates.listReference',
	'realEstate.getRealEstateCountries',
	'realEstate.getRealEstateDetailedPrices',
	'realEstate.getRealEstateDetailedSeries',
	'realEstate.getRealEstateSelectedPrices',
	'sanctions.getSanctionsEntities',
	'sanctions.getSanctionsPrograms',
	'sanctions.getSanctionsSources',
	'sanctions.getSanctionsVessels',
	'stocks.getHistoricalMarketCap',
	'symbols.screen',
	'symbols.search',
	'technical.getTechnicalIndicatorData',
	'treasury.getUSTBillRates',
	'treasury.getUSTLongTermRates',
	'treasury.getUSTRealYieldRates',
	'treasury.getUSTYieldRates',
] as const;

export type EodhdOperationId = (typeof EODHD_OPERATION_IDS)[number];

/** Derivative Form 4 transaction — options, RSUs, warrants, or other derivative securities. */
export type EodhdForm4Derivative = {
	/** SEC Central Index Key of the reporting insider. */
	reporting_owner_cik?: string | null;
	/** Full name of the reporting insider. */
	reporting_owner_name?: string | null;
	/** Derivative security name (e.g., "Non-Qualified Stock Option"). */
	security_title?: string | null;
	/** Exercise or conversion price per underlying share, in USD. */
	conversion_or_exercise_price?: number | null;
	/** ISO-8601 timestamp of the transaction. */
	transaction_date?: string | null;
	/** SEC Section 16 transaction code. */
	transaction_code?: string | null;
	/** A = acquired, D = disposed. */
	acquired_or_disposed?: string | null;
	/** Number of derivative units transacted. */
	shares_amount?: number | null;
	/** Price per derivative unit in USD, if applicable. */
	price_per_share?: number | null;
	/** Total derivative units held after the transaction. */
	shares_owned_after?: number | null;
	/** Underlying security name (e.g., "Common Stock"). */
	underlying_security_title?: string | null;
	/** Number of underlying shares represented by the derivative. */
	underlying_shares?: number | null;
	/** Date the derivative becomes exercisable. */
	exercise_date?: string | null;
	/** Expiration date of the derivative. */
	expiration_date?: string | null;
	/** Footnote IDs per field, keyed by field name, e.g. {"transaction_code": ["F1"]}. Returned as an empty array when the row has no footnotes. */
	footnote_refs?:
		| (Record<string, Array<string>> | Array<EodhdJsonValue>)
		| null;
	/** All footnote IDs referenced by this row; resolve against the filing's footnotes array. */
	footnote_ids?: Array<string> | null;
};

/** A single SEC Form 4 filing (one insider, one filing event) with its transactions and footnotes. */
export type EodhdForm4Filing = {
	/** SEC accession number — unique identifier of the filing on EDGAR. */
	accession_number?: string | null;
	/** Date the filing was submitted to the SEC (YYYY-MM-DD). */
	filed_at?: string | null;
	/** Reporting period date covered by the filing (YYYY-MM-DD). */
	period_of_report?: string | null;
	/** Direct stock transactions (common shares, restricted shares). */
	non_derivative?: Array<EodhdForm4NonDerivative> | null;
	/** Derivative transactions (options, RSUs, warrants). */
	derivative?: Array<EodhdForm4Derivative> | null;
	/** Footnotes referenced from transactions in this filing. */
	footnotes?: Array<EodhdForm4Footnote> | null;
};

/** Footnote text referenced from transactions in a Form 4 filing. */
export type EodhdForm4Footnote = {
	/** Footnote reference identifier (e.g., "F1", "F2"). */
	footnote_id?: string | null;
	/** Full footnote text. */
	text?: string | null;
};

/** Pagination metadata for the Insider Transactions v2 (SEC Form 4) endpoint. */
export type EodhdForm4Meta = {
	/** Total number of filings available for the symbol. */
	total?: number | null;
	page?: {
		/** Current page offset (zero-based). */
		offset?: number | null;
		/** Current page size. */
		limit?: number | null;
	} | null;
};

/** Direct (non-derivative) Form 4 transaction — common stock buys or sells by an insider. */
export type EodhdForm4NonDerivative = {
	/** SEC Central Index Key of the reporting insider. */
	reporting_owner_cik?: string | null;
	/** Full name of the reporting insider. */
	reporting_owner_name?: string | null;
	/** True if the insider is a director of the issuer. */
	is_director?: boolean | null;
	/** True if the insider is an officer of the issuer. */
	is_officer?: boolean | null;
	/** True if the insider is a 10%+ beneficial owner. */
	is_ten_percent_owner?: boolean | null;
	/** True if the insider has another relationship to the issuer. */
	is_other?: boolean | null;
	/** Officer title, or null when the insider is not an officer. */
	officer_title?: string | null;
	/** Free-text description of the "other" relationship, if applicable. */
	other_text?: string | null;
	/** Security name (e.g., "Common Stock"). */
	security_title?: string | null;
	/** ISO-8601 timestamp of the transaction. */
	transaction_date?: string | null;
	/** SEC Section 16 transaction code (P, S, A, D, F, M, G, V, J, L, C, E, H, O, X). */
	transaction_code?: string | null;
	/** A = acquired, D = disposed. */
	acquired_or_disposed?: string | null;
	/** Number of shares transacted. */
	shares_amount?: number | null;
	/** Price per share in USD; null when not applicable (gifts, awards). */
	price_per_share?: number | null;
	/** Total shares held by the insider after the transaction. */
	shares_owned_after?: number | null;
	/** Computed transaction value (shares_amount * price_per_share); null when price is unavailable. */
	total_value?: number | null;
	/** Footnote IDs per field, keyed by field name, e.g. {"transaction_code": ["F1"]}. Returned as an empty array when the row has no footnotes. */
	footnote_refs?:
		| (Record<string, Array<string>> | Array<EodhdJsonValue>)
		| null;
	/** All footnote IDs referenced by this row; resolve against the filing's footnotes array. */
	footnote_ids?: Array<string> | null;
};

export type EodhdLinks = {
	/** URL to fetch the next page, or null if last page. */
	next?: string | null;
};

/** Pagination and field metadata. */
export type EodhdMetaPagination = {
	offset?: number | null;
	limit?: number | null;
	total?: number | null;
	fields?: Array<string> | null;
	compact?: boolean | null;
};

export type EodhdRespGetCdsMarketAggregates200ApplicationJson = {
	meta?: EodhdMetaPagination | null;
	data?: Array<{
		/** As-of timestamp for the aggregate. */
		as_of_date?: string | null;
		/** Release timestamp of the aggregate. */
		release_date?: string | null;
		/** Aggregate metric name. */
		metric?: string | null;
		/** Dimension used for the breakdown. */
		breakdown_dimension?: string | null;
		/** Value of the breakdown dimension. */
		breakdown_value?: string | null;
		/** Region. */
		region?: string | null;
		/** Notional amount in USD millions. */
		usd_notional_mn?: number | null;
		/** Data source. */
		source?: string | null;
	}> | null;
	links?: EodhdLinks | null;
};

export type EodhdRespGetCorporateCmdi200ApplicationJson = {
	meta?: EodhdMetaPagination | null;
	data?: Array<{
		/** As-of timestamp for the index values. */
		as_of_date?: string | null;
		/** Overall market CMDI value. */
		market_cmdi?: number | null;
		/** Investment-grade CMDI value. */
		ig_cmdi?: number | null;
		/** High-yield CMDI value. */
		hy_cmdi?: number | null;
		/** Data source. */
		source?: string | null;
	}> | null;
	links?: EodhdLinks | null;
};

export type EodhdRespGetCorporateHqmYields200ApplicationJson = {
	meta?: EodhdMetaPagination | null;
	data?: Array<{
		/** Source series identifier. */
		series_id?: string | null;
		/** Tenor in years. */
		tenor_years?: number | null;
		/** Yield curve type (par or spot). */
		yield_type?: string | null;
		/** As-of timestamp for the yield value. */
		as_of_date?: string | null;
		/** Yield value. */
		yield_value?: number | null;
		/** Data source. */
		source?: string | null;
	}> | null;
	links?: EodhdLinks | null;
};

export type EodhdRespGetFundingStressSpreads200ApplicationJson = {
	meta?: EodhdMetaPagination | null;
	data?: Array<{
		/** Observation date. */
		date?: string | null;
		/** Spread code. */
		code?: string | null;
		/** Spread value in basis points. */
		value_bps?: number | null;
		/** Formula used to compute the spread. */
		formula?: string | null;
		/** First rate leg code. */
		leg_a?: string | null;
		/** Second rate leg code. */
		leg_b?: string | null;
		/** Rate value of the first leg. */
		leg_a_rate?: number | null;
		/** Rate value of the second leg. */
		leg_b_rate?: number | null;
	}> | null;
	links?: EodhdLinks | null;
};

/** Paginated list of SEC Form 4 filings for a US-listed symbol. */
export type EodhdRespGetInsiderTransactionsV2200ApplicationJson = {
	/** Form 4 filings sorted by filed_at descending. */
	data?: Array<EodhdForm4Filing> | null;
	meta?: EodhdForm4Meta | null;
	links?: EodhdLinks | null;
};

export type EodhdRespGetPolicyRates200ApplicationJson = {
	meta?: EodhdMetaPagination | null;
	data?: Array<{
		/** Observation date. */
		date?: string | null;
		/** Policy rate code. */
		code?: string | null;
		/** Country. */
		country?: string | null;
		/** Central bank. */
		central_bank?: string | null;
		/** Policy rate value. */
		rate?: number | null;
		/** Data source. */
		source?: string | null;
		/** Source series identifier. */
		source_series_id?: string | null;
	}> | null;
	links?: EodhdLinks | null;
};

export type EodhdRespGetRealEstateCountries200ApplicationJson = {
	meta?: {
		/** Total number of matching countries. */
		total?: number | null;
		/** Pagination offset applied. */
		offset?: number | null;
		/** Page size applied. */
		limit?: number | null;
	} | null;
	data?: Array<{
		/** ISO Alpha-2 country code. */
		code?: string | null;
		/** Country name. */
		name?: string | null;
		/** Whether Selected Property Prices are available for this country. */
		has_spp?: boolean | null;
		/** Whether Detailed Property Prices are available for this country. */
		has_dpp?: boolean | null;
	}> | null;
	links?: EodhdLinks | null;
};

export type EodhdRespGetRealEstateDetailedPrices200ApplicationJson = {
	meta?: {
		/** ISO Alpha-2 country code. */
		country_code?: string | null;
		/** Data source. */
		source?: string | null;
		/** Dataset identifier. */
		dataset?: string | null;
		/** Total number of matching observations. */
		total?: number | null;
		/** Pagination offset applied. */
		offset?: number | null;
		/** Page size applied. */
		limit?: number | null;
		/** Filters applied to the query. */
		filters?: Record<string, EodhdJsonValue> | null;
	} | null;
	data?: Array<{
		/** Observation period. */
		period?: string | null;
		/** Observation value. */
		value?: number | null;
		/** Series frequency. */
		frequency?: string | null;
		/** Covered area dimension code. */
		covered_area?: string | null;
		/** Human-readable covered area label. */
		covered_area_label?: string | null;
		/** Property type dimension code. */
		property_type?: string | null;
		/** Human-readable property type label. */
		property_type_label?: string | null;
		/** Vintage dimension code. */
		vintage?: string | null;
		/** Human-readable vintage label. */
		vintage_label?: string | null;
		/** Unit of measure dimension code. */
		unit_measure?: string | null;
		/** Human-readable unit of measure label (may be null). */
		unit_measure_label?: string | null;
	}> | null;
	links?: EodhdLinks | null;
};

export type EodhdRespGetRealEstateDetailedSeries200ApplicationJson = {
	meta?: {
		/** ISO Alpha-2 country code. */
		country_code?: string | null;
		/** Total number of available series. */
		total?: number | null;
	} | null;
	data?: Array<{
		/** Covered area dimension code. */
		covered_area?: string | null;
		/** Human-readable covered area label. */
		covered_area_label?: string | null;
		/** Property type dimension code. */
		property_type?: string | null;
		/** Human-readable property type label. */
		property_type_label?: string | null;
		/** Vintage dimension code. */
		vintage?: string | null;
		/** Human-readable vintage label. */
		vintage_label?: string | null;
		/** Organisation compiling the series. */
		compiling_org?: string | null;
		/** Priced unit. */
		priced_unit?: string | null;
		/** Seasonal adjustment indicator. */
		seasonal_adj?: string | null;
		/** Unit of measure dimension code. */
		unit_measure?: string | null;
		/** Human-readable unit of measure label (may be null). */
		unit_measure_label?: string | null;
		/** Human-readable series title. */
		title?: string | null;
	}> | null;
};

export type EodhdRespGetRealEstateSelectedPrices200ApplicationJson = {
	meta?: {
		/** ISO Alpha-2 country code. */
		country_code?: string | null;
		/** Country name. */
		country_name?: string | null;
		/** Price basis (nominal or real). */
		type?: string | null;
		/** Metric representation (index or yoy). */
		metric?: string | null;
		/** Index base year. */
		base_year?: string | null;
		/** Series frequency. */
		frequency?: string | null;
		/** Data source. */
		source?: string | null;
		/** Total number of matching observations. */
		total?: number | null;
		/** Start period of the returned window. */
		from?: string | null;
		/** End period of the returned window. */
		to?: string | null;
		/** Pagination offset applied. */
		offset?: number | null;
		/** Page size applied. */
		limit?: number | null;
	} | null;
	data?: Array<{
		/** Observation period (e.g. '2020-Q1'). */
		period?: string | null;
		/** Observation value. */
		value?: number | null;
		/** Price basis (nominal or real). */
		type?: string | null;
		/** Metric representation (index or yoy). */
		metric?: string | null;
	}> | null;
	links?: EodhdLinks | null;
};

export type EodhdRespGetReferenceRates200ApplicationJson = {
	meta?: EodhdMetaPagination | null;
	data?: Array<{
		/** Observation date. */
		date?: string | null;
		/** Reference rate code. */
		code?: string | null;
		/** Currency of the rate. */
		currency?: string | null;
		/** Type of rate. */
		rate_type?: string | null;
		/** Rate value. */
		rate?: number | null;
		/** Data source. */
		source?: string | null;
		/** Source series identifier. */
		source_series_id?: string | null;
	}> | null;
	links?: EodhdLinks | null;
};

export type EodhdRespGetSanctionsEntities200ApplicationJson = {
	meta?: EodhdMetaPagination | null;
	data?: Array<{
		/** Unique identifier of the record. */
		id?: number | null;
		/** Sanctions data source (e.g., 'OFAC'). */
		source?: string | null;
		/** Unique identifier of the entity within the source. */
		source_uid?: string | null;
		/** Type of entity (e.g., individual, entity, vessel). */
		entity_type?: string | null;
		/** Primary name of the sanctioned entity. */
		name?: string | null;
		/** Sanctions program codes the entity is listed under. */
		programs?: Array<string> | null;
		/** Associated country. */
		country?: string | null;
		/** Free-text remarks from the source listing. */
		remarks?: string | null;
		/** Date the entity was listed. */
		listed_date?: string | null;
		/** Whether the listing is currently active. */
		is_active?: boolean | null;
		/** Known aliases for the entity. */
		aliases?: Array<string> | null;
		/** Identification documents or numbers associated with the entity. */
		identifiers?: Array<Record<string, EodhdJsonValue>> | null;
	}> | null;
	links?: EodhdLinks | null;
};

export type EodhdRespGetSanctionsPrograms200ApplicationJson = {
	meta?: EodhdMetaPagination | null;
	data?: Array<{
		/** Sanctions program code. */
		program?: string | null;
		/** Number of entities listed under the program. */
		count?: number | null;
	}> | null;
	links?: EodhdLinks | null;
};

export type EodhdRespGetSanctionsSources200ApplicationJson = {
	meta?: EodhdMetaPagination | null;
	data?: Array<{
		/** Sanctions source name. */
		name?: string | null;
	}> | null;
	links?: EodhdLinks | null;
};

export type EodhdRespGetSanctionsVessels200ApplicationJson = {
	meta?: EodhdMetaPagination | null;
	data?: Array<{
		/** Unique identifier of the record. */
		id?: number | null;
		/** Vessel call sign. */
		call_sign?: string | null;
		/** Type of vessel. */
		vessel_type?: string | null;
		/** Flag (country of registration). */
		flag?: string | null;
		/** Vessel tonnage. */
		tonnage?: number | null;
		/** Gross registered tonnage. */
		gross_tonnage?: number | null;
		/** Vessel owner. */
		owner?: string | null;
		/** IMO number. */
		imo_number?: string | null;
		/** Maritime Mobile Service Identity. */
		mmsi?: string | null;
		/** Source UID of the linked sanctioned entity. */
		entity_source_uid?: string | null;
		/** Name of the linked sanctioned entity. */
		entity_name?: string | null;
		/** Sanctions data source (e.g., 'OFAC'). */
		source?: string | null;
		/** Sanctions program codes the vessel is listed under. */
		programs?: Array<string> | null;
		/** Associated country. */
		country?: string | null;
		/** Whether the listing is currently active. */
		is_active?: boolean | null;
	}> | null;
	links?: EodhdLinks | null;
};

export type EodhdRespGetSovereignCdsSpreads200ApplicationJson = {
	meta?: EodhdMetaPagination | null;
	data?: Array<{
		/** ISO Alpha-3 country code. */
		country_iso3?: string | null;
		/** Country name. */
		country_name?: string | null;
		/** As-of timestamp for the spreads. */
		as_of_date?: string | null;
		/** Moody's sovereign credit rating. */
		moodys_rating?: string | null;
		/** Sovereign CDS spread. */
		cds_spread?: number | null;
		/** CDS spread net of Switzerland. */
		cds_spread_net_of_switzerland?: number | null;
		/** Data source. */
		source?: string | null;
	}> | null;
	links?: EodhdLinks | null;
};

export type EodhdRespGetSovereignCreditRatings200ApplicationJson = {
	meta?: EodhdMetaPagination | null;
	data?: Array<{
		/** ISO Alpha-3 country code. */
		country_iso3?: string | null;
		/** Country name. */
		country_name?: string | null;
		/** As-of timestamp for the ratings. */
		as_of_date?: string | null;
		/** Moody's sovereign credit rating. */
		moodys_rating?: string | null;
		/** S&P sovereign credit rating. */
		sp_rating?: string | null;
		/** Fitch sovereign credit rating. */
		fitch_rating?: string | null;
		/** Data source. */
		source?: string | null;
	}> | null;
	links?: EodhdLinks | null;
};

export type EodhdRespGetSovereignDefaultSpreads200ApplicationJson = {
	meta?: EodhdMetaPagination | null;
	data?: Array<{
		/** Credit rating bucket. */
		rating?: string | null;
		/** As-of timestamp for the spread. */
		as_of_date?: string | null;
		/** Default spread for the rating bucket. */
		default_spread?: number | null;
		/** Data source. */
		source?: string | null;
	}> | null;
	links?: EodhdLinks | null;
};

export type EodhdRespGetSovereignRiskPremium200ApplicationJson = {
	meta?: EodhdMetaPagination | null;
	data?: Array<{
		/** ISO Alpha-3 country code. */
		country_iso3?: string | null;
		/** Country name. */
		country_name?: string | null;
		/** As-of timestamp for the values. */
		as_of_date?: string | null;
		/** Moody's sovereign credit rating. */
		moodys_rating?: string | null;
		/** Adjusted default spread. */
		adj_default_spread?: number | null;
		/** Country risk premium. */
		country_risk_premium?: number | null;
		/** Total equity risk premium. */
		equity_risk_premium?: number | null;
		/** Corporate tax rate. */
		corporate_tax_rate?: number | null;
		/** Sovereign CDS spread, if available. */
		sovereign_cds?: number | null;
		/** Data source. */
		source?: string | null;
	}> | null;
	links?: EodhdLinks | null;
};

export type EodhdWordWeightsResponse = {
	/** Map of keyword Ã¢ÂÂ weight */
	data?: Record<string, number> | null;
	meta?: {
		news_found?: number | null;
		news_processed?: number | null;
	} | null;
	links?: {
		/** URL for the next page, or null */
		next?: string | null;
	} | null;
};

export type EodhdOperationInputs = {
	'account.get': Record<string, never>;
	'calendars.getEarningsTrends': {
		/** Comma-separated list of stock symbols to retrieve trends data for (e.g., 'AAPL.US,MSFT.US'). */
		symbols: string;
	};
	'calendars.getUpcomingDividends': {
		/** Exact date in 'YYYY-MM-DD' format. Required if `filter[symbol]` is not present. */
		filterDateEq?: string;
		/** Start date in 'YYYY-MM-DD' format. */
		filterDateFrom?: string;
		/** End date in 'YYYY-MM-DD' format. */
		filterDateTo?: string;
		/** Ticker symbol (e.g., 'AAPL.US'). When provided, `filter[date_eq]` may be omitted. */
		filterSymbol?: string;
		/** Number of records per page (1-10000). */
		pageLimit?: number;
		/** Pagination offset (0-1000000). */
		pageOffset?: number;
	} & ({ filterDateEq: string } | { filterSymbol: string });
	'calendars.getUpcomingEarnings': {
		/** Start date for earnings data, in 'YYYY-MM-DD' format. Defaults to today if not provided. */
		from?: string;
		/** End date for earnings data, in 'YYYY-MM-DD' format. Defaults to 7 days from today if not provided. */
		to?: string;
		/** Specific symbols to retrieve earnings data for, separated by commas (e.g., 'AAPL.US,MSFT.US'). Overrides the 'from' and 'to' parameters if used. */
		symbols?: string;
	};
	'calendars.getUpcomingIPOs': {
		/** Start date for IPO data in 'YYYY-MM-DD' format. Defaults to today if not provided. */
		from?: string;
		/** End date for IPO data in 'YYYY-MM-DD' format. Defaults to 7 days from today if not provided. */
		to?: string;
	};
	'calendars.getUpcomingSplits': {
		/** Start date for split data in 'YYYY-MM-DD' format. Defaults to today if not provided. */
		from?: string;
		/** End date for split data in 'YYYY-MM-DD' format. Defaults to 7 days from today if not provided. */
		to?: string;
	};
	'cboe.getIndex': {
		/** CBOE index code (e.g., 'VIX', 'SPX'). */
		filterIndexCode: string;
		/** Feed type filter. */
		filterFeedType: string;
		/** Date filter in 'YYYY-MM-DD' format. */
		filterDate: string;
		/** Include review data. */
		filterIncludeReview?: string;
	};
	'cboe.listIndices': {
		/** Optional links.next URL returned by the previous Cboe indices response. */
		nextPageUrl?: string;
	};
	'corporateActions.getHistoricalDividends': {
		/** Ticker symbol of the stock in the format {SYMBOL_NAME}.{EXCHANGE_ID} (e.g., 'AAPL.US' for NASDAQ or 'AAPL.MX' for the Mexican Stock Exchange). */
		ticker: string;
		/** Start date for data retrieval in 'YYYY-MM-DD' format. Defaults to earliest available data if not provided. */
		from?: string;
		/** End date for data retrieval in 'YYYY-MM-DD' format. Defaults to latest available data if not provided. */
		to?: string;
	};
	'corporateActions.getHistoricalSplits': {
		/** Ticker symbol of the stock in the format {SYMBOL_NAME}.{EXCHANGE_ID} (e.g., 'AAPL.US' for NASDAQ or 'AAPL.MX' for the Mexican Stock Exchange). */
		ticker: string;
		/** Start date for data retrieval in 'YYYY-MM-DD' format. Defaults to earliest available data if not provided. */
		from?: string;
		/** End date for data retrieval in 'YYYY-MM-DD' format. Defaults to latest available data if not provided. */
		to?: string;
	};
	'corporateActions.getSymbolChangeHistory': {
		/** Start date for symbol change history in 'YYYY-MM-DD' format. */
		from: string;
		/** End date for symbol change history in 'YYYY-MM-DD' format. */
		to: string;
		/** Exchange code filter (e.g., 'US'). */
		ex?: string;
	};
	'corporateActions.listInsiderTransactions': {
		/** US ticker symbol (e.g., "AAPL" or "AAPL.US"). Case-insensitive; the ".US" suffix is optional. */
		symbol: string;
		/** Pagination offset (zero-based). */
		pageOffset?: number;
		/** Page size, between 1 and 100. */
		pageLimit?: number;
	};
	'creditRisk.getCdsMarketAggregates': {
		/** Aggregate metric to return. */
		filterMetric?: 'gross_notional';
		/** Breakdown dimension. */
		filterDimension?: 'grade' | 'cleared_status';
		/** Filter by the value of the breakdown dimension. */
		filterValue?: string;
		/** Filter by region. */
		filterRegion?: string;
		/** Start date (YYYY-MM-DD). */
		filterFrom?: string;
		/** End date (YYYY-MM-DD). */
		filterTo?: string;
		/** Pagination offset (records to skip). */
		pageOffset?: number;
		/** Number of records per page. Default 20, maximum 100. */
		pageLimit?: number;
	};
	'creditRisk.getCorporateCmdi': {
		/** Start date (YYYY-MM-DD). */
		filterFrom?: string;
		/** End date (YYYY-MM-DD). */
		filterTo?: string;
		/** Pagination offset (records to skip). */
		pageOffset?: number;
		/** Number of records per page. Default 20, maximum 100. */
		pageLimit?: number;
	};
	'creditRisk.getCorporateHqmYields': {
		/** Filter by tenor in years, single value or comma-separated list (e.g., '10' or '2,5,10'). Allowed values 1, 2, 3, 5, 7, 10, 15, 20, 25, 30. */
		filterTenor?: string;
		/** Yield curve type, single value or comma-separated list (e.g., 'par' or 'par,spot'). Allowed values par, spot (case-insensitive). */
		filterType?: string;
		/** Start date (YYYY-MM-DD). */
		filterFrom?: string;
		/** End date (YYYY-MM-DD). */
		filterTo?: string;
		/** Pagination offset (records to skip). */
		pageOffset?: number;
		/** Number of records per page. Default 20, maximum 100. */
		pageLimit?: number;
	};
	'creditRisk.getSovereignCdsSpreads': {
		/** Filter by country name or ISO Alpha-3 code (e.g., 'USA' or 'Germany'). */
		filterCountry?: string;
		/** Filter by the as-of date (YYYY-MM-DD). */
		filterAsOf?: string;
		/** Pagination offset (records to skip). */
		pageOffset?: number;
		/** Number of records per page. Default 20, maximum 100. */
		pageLimit?: number;
	};
	'creditRisk.getSovereignCreditRatings': {
		/** Filter by country name or ISO Alpha-3 code (e.g., 'USA' or 'Germany'). */
		filterCountry?: string;
		/** Filter by the as-of date (YYYY-MM-DD). */
		filterAsOf?: string;
		/** Pagination offset (records to skip). */
		pageOffset?: number;
		/** Number of records per page. Default 20, maximum 100. */
		pageLimit?: number;
	};
	'creditRisk.getSovereignDefaultSpreads': {
		/** Filter by credit rating bucket (e.g., 'Aaa', 'Baa2'). */
		filterRating?: string;
		/** Filter by the as-of date (YYYY-MM-DD). */
		filterAsOf?: string;
		/** Pagination offset (records to skip). */
		pageOffset?: number;
		/** Number of records per page. Default 20, maximum 100. */
		pageLimit?: number;
	};
	'creditRisk.getSovereignRiskPremium': {
		/** Filter by country name or ISO Alpha-3 code (e.g., 'USA' or 'Germany'). */
		filterCountry?: string;
		/** Filter by region name. */
		filterRegion?: string;
		/** Filter by the as-of date (YYYY-MM-DD). */
		filterAsOf?: string;
		/** Pagination offset (records to skip). */
		pageOffset?: number;
		/** Number of records per page. Default 20, maximum 100. */
		pageLimit?: number;
	};
	'economics.getCommodityHistoricalData': {
		/** Commodity code (e.g., 'WTI', 'BRENT', 'NATURAL_GAS', 'GOLD', 'SILVER', 'COPPER', 'PLATINUM', 'PALLADIUM', 'WHEAT', 'CORN', 'SOYBEANS', 'RICE', 'SUGAR', 'COFFEE', 'COTTON', 'COCOA', 'OATS', 'LUMBER', 'RUBBER', 'ETHANOL', 'PROPANE', 'URANIUM', 'COAL'). */
		code: string;
		/** Data interval — 'daily' (default), 'weekly', or 'monthly'. */
		interval?: 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'annual';
		pageLimit?: number;
		pageOffset?: number;
	};
	'economics.getEconomicEventsData': {
		/** Start date for data retrieval in 'YYYY-MM-DD' format. */
		from?: string;
		/** End date for data retrieval in 'YYYY-MM-DD' format. */
		to?: string;
		/** Country code in ISO 3166-1 alpha-2 format, e.g., 'US' for the United States. */
		country?: string;
		/** Comparison type, e.g., 'mom' for month-over-month, 'qoq' for quarter-over-quarter, 'yoy' for year-over-year. */
		comparison?: 'mom' | 'qoq' | 'yoy';
		/** Data offset, from 0 to 1000. Default is 0. */
		offset?: number;
		/** Number of results to return, from 0 to 1000. Default is 50. */
		limit?: number;
	};
	'economics.getMacroIndicatorData': {
		/** Country code in ISO Alpha-3 format (e.g., 'USA' for United States, 'FRA' for France). */
		country: string;
		/** The macroeconomic indicator to retrieve. Default is 'gdp_current_usd'. */
		indicator?:
			| 'real_interest_rate'
			| 'population_total'
			| 'population_growth_annual'
			| 'inflation_consumer_prices_annual'
			| 'consumer_price_index'
			| 'gdp_current_usd'
			| 'gdp_per_capita_usd'
			| 'gdp_growth_annual'
			| 'debt_percent_gdp'
			| 'net_trades_goods_services'
			| 'inflation_gdp_deflator_annual'
			| 'agriculture_value_added_percent_gdp'
			| 'industry_value_added_percent_gdp'
			| 'services_value_added_percent_gdp'
			| 'exports_of_goods_services_percent_gdp'
			| 'imports_of_goods_services_percent_gdp'
			| 'gross_capital_formation_percent_gdp'
			| 'net_migration'
			| 'gni_usd'
			| 'gni_per_capita_usd'
			| 'gni_ppp_usd'
			| 'gni_per_capita_ppp_usd'
			| 'income_share_lowest_twenty'
			| 'life_expectancy'
			| 'fertility_rate'
			| 'prevalence_hiv_total'
			| 'co2_emissions_tons_per_capita'
			| 'surface_area_km'
			| 'poverty_poverty_lines_percent_population'
			| 'revenue_excluding_grants_percent_gdp'
			| 'cash_surplus_deficit_percent_gdp'
			| 'startup_procedures_register'
			| 'market_cap_domestic_companies_percent_gdp'
			| 'mobile_subscriptions_per_hundred'
			| 'internet_users_per_hundred'
			| 'high_technology_exports_percent_total'
			| 'merchandise_trade_percent_gdp'
			| 'total_debt_service_percent_gni'
			| 'unemployment_total_percent';
	};
	'exchanges.getDetails': {
		/** Exchange code for which details are to be retrieved (e.g., 'US' for the USA exchange). */
		EXCHANGE_CODE: string;
		/** Start date for holiday data (YYYY-MM-DD). Defaults to 6 months before the current date. */
		from?: string;
		/** End date for holiday data (YYYY-MM-DD). Defaults to 6 months after the current date. */
		to?: string;
		/** Response format version. */
		format_version?: number;
	};
	'exchanges.getIdMapping': {
		/** Filter by ticker symbol (e.g., 'AAPL'). */
		filterSymbol?: string;
		/** Filter by exchange code (e.g., 'US'). */
		filterEx?: string;
		/** Filter by ISIN code (e.g., 'US0378331005'). */
		filterIsin?: string;
		/** Filter by FIGI identifier. */
		filterFigi?: string;
		/** Filter by LEI code. */
		filterLei?: string;
		/** Filter by CUSIP identifier. */
		filterCusip?: string;
		/** Filter by CIK number. */
		filterCik?: string;
		/** Number of records per page. */
		pageLimit?: number;
		/** Pagination offset. */
		pageOffset?: number;
	};
	'exchanges.getMarketDetails': {
		/** Exchange code (case-insensitive). Use /v2/exchange-details to get the list of supported codes. */
		code: string;
	};
	'exchanges.list': Record<string, never>;
	'exchanges.listMarketDetails': Record<string, never>;
	'exchanges.listSymbols': {
		/** Exchange code, e.g., 'PSE' for the Philippines Stock Exchange or 'US' for combined US exchanges. */
		exchangeCode: string;
		/** Include delisted (inactive) tickers. Set to '1' to include. */
		delisted?: 0 | 1;
		/** Filter by ticker type. Options: 'common_stock', 'preferred_stock', 'stock', 'etf', 'fund'. */
		type?: 'common_stock' | 'preferred_stock' | 'stock' | 'etf' | 'fund';
	};
	'fundamentals.listBulk': {
		/** Exchange code (e.g., 'US', 'LSE', 'TO'). */
		EXCHANGE: string;
		/** Comma-separated list of symbols to filter (e.g., 'AAPL,MSFT,GOOGL'). */
		symbols?: string;
		/** Offset for pagination (number of records to skip). */
		offset?: number;
		/** Maximum number of records to return (max 500). */
		limit?: number;
		/** API version for response format. */
		version?: number;
	};
	'fundamentals.getExtended': {
		/** The ticker symbol in the format SYMBOL.EXCHANGE, e.g., 'AAPL.US' for Apple Inc. on NASDAQ. */
		ticker: string;
		/** Filter parameter to specify data section and optional sub-sections, e.g., `Financials::Balance_Sheet::quarterly::2024-06-30`. Supported sections include General, Highlights, Valuation, SharesStats, Technicals, SplitsDividends, AnalystRatings, Holders, InsiderTransactions, ESGScores,… */
		filter?: string;
		/** Set to 1 to return historical data for certain sections (e.g., outstandingShares). */
		historical?: 0 | 1;
		/** Start date for historical data in 'YYYY-MM-DD' format. */
		from?: string;
		/** End date for historical data in 'YYYY-MM-DD' format. */
		to?: string;
		/** API version for response format. */
		version?: number;
		/** Set to 1 to bypass cache and get fresh data. */
		no_cache?: 0 | 1;
	};
	'fundamentals.get': {
		/** The ticker symbol in the format SYMBOL.EXCHANGE, e.g., 'AAPL.US' for Apple Inc. on NASDAQ. */
		ticker: string;
		/** Filter parameter to specify data section and optional sub-sections, e.g., `Financials::Balance_Sheet::quarterly::2024-06-30`. Supported sections include General, Highlights, Valuation, SharesStats, Technicals, SplitsDividends, AnalystRatings, Holders, InsiderTransactions, ESGScores,… */
		filter?: string;
		/** Set to 1 to return historical data for certain sections (e.g., outstandingShares). */
		historical?: 0 | 1;
		/** Start date for historical data in 'YYYY-MM-DD' format. */
		from?: string;
		/** End date for historical data in 'YYYY-MM-DD' format. */
		to?: string;
		/** API version for response format. */
		version?: number;
		/** Set to 1 to bypass cache and get fresh data. */
		no_cache?: 0 | 1;
	};
	'fundamentals.listBulkExtended': {
		/** Exchange code (e.g., 'US', 'LSE', 'TO'). */
		EXCHANGE: string;
		/** Comma-separated list of symbols to filter (e.g., 'AAPL,MSFT,GOOGL'). */
		symbols?: string;
		/** Offset for pagination (number of records to skip). */
		offset?: number;
		/** Maximum number of records to return (max 500). */
		limit?: number;
		/** API version for response format. */
		version?: number;
	};
	'logos.download': {
		/** Ticker with exchange, e.g., AAPL.US */
		symbol: string;
	};
	'logos.downloadSvg': {
		/** Ticker with exchange, e.g., AAPL.US */
		symbol: string;
	};
	'news.list': {
		/** Ticker code to filter news, such as AAPL.US. When neither s nor t is supplied, the endpoint returns the latest general news feed. */
		s?: string;
		/** Topic tag to filter news, such as technology. When neither s nor t is supplied, the endpoint returns the latest general news feed. */
		t?: string;
		/** Start date for news data (YYYY-MM-DD) */
		from?: string;
		/** End date for news data (YYYY-MM-DD) */
		to?: string;
		/** The number of results to return */
		limit?: number;
		/** The offset of the data. Maximum 9000; to reach older articles, narrow the period with from and to */
		offset?: number;
	};
	'news.getNewsWordWeights': {
		/** Ticker to analyze, e.g., AAPL or AAPL.US */
		s: string;
		/** Start date (YYYY-MM-DD) */
		filterDateFrom?: string;
		/** End date (YYYY-MM-DD). Prefer this over the legacy alias `filter[to]`. */
		filterDateTo?: string;
		/** Deprecated alias for `filter[date_to]` (YYYY-MM-DD). Use only one of these parameters. */
		filterTo?: string;
		/** Number of top words to return */
		pageLimit?: number;
	};
	'news.getSentimentData': {
		/** Comma-separated list of ticker codes to retrieve sentiment data for (e.g., 'btc-usd.cc,aapl.us'). */
		s: string;
		/** Start date for sentiment data (YYYY-MM-DD). */
		from?: string;
		/** End date for sentiment data (YYYY-MM-DD). */
		to?: string;
	};
	'prices.getBulkEod': {
		/** Exchange symbol (e.g., 'VI' for Vienna or 'US' for the U.S.). */
		exchange: string;
		/** Data type ('eod' for end-of-day data, 'splits' for stock splits, 'dividends' for dividend information). */
		type?: 'eod' | 'splits' | 'dividends';
		/** Specific date for historical data (YYYY-MM-DD). Defaults to the last trading day. */
		date?: string;
		/** Comma-separated list of specific tickers to retrieve data for (e.g., 'MSFT,AAPL'). Only available for EOD data. */
		symbols?: string;
		/** Extended filter for additional data such as company name, EMA, etc. Only available in JSON format. */
		filter?: 'extended';
	};
	'prices.getDelayedQuotes': {
		/** Ticker symbol with exchange code (e.g., 'AAPL.US'). */
		ticker: string;
		/** Comma-separated list of additional ticker symbols for multiple requests in a single call (e.g., 'VTI,EUR.FOREX'). */
		s?: string;
		/** Exchange code filter (e.g., 'US'). */
		ex?: string;
	};
	'prices.getEod': {
		/** Ticker symbol of the company */
		ticker: string;
		/** Start date for historical data (YYYY-MM-DD) */
		from?: string;
		/** End date for historical data (YYYY-MM-DD) */
		to?: string;
		/** Data period (e.g., 'd' for daily, 'w' for weekly, 'm' for monthly) */
		period?: 'd' | 'w' | 'm';
		/** Filter for specific last known data points */
		filter?:
			| 'last_date'
			| 'last_open'
			| 'last_high'
			| 'last_low'
			| 'last_close'
			| 'last_volume';
	};
	'prices.getIntradayHistoricalData': {
		/** Ticker symbol with exchange code (e.g., 'AAPL.US'). */
		ticker: string;
		/** Interval for data points. Options are '1m' (1 minute), '5m' (5 minutes), '15m' (15 minutes), '30m' (30 minutes), and '1h' (1 hour). */
		interval: '1m' | '5m' | '15m' | '30m' | '1h';
		/** Start datetime in Unix timestamp (UTC). For example, 1627896900 for '2021-08-02 09:35:00'. */
		from?: number;
		/** End datetime in Unix timestamp (UTC). For example, 1630575300 for '2021-09-02 09:35:00'. */
		to?: number;
	};
	'prices.getRealTimeHistory': {
		/** Real-time market to read bars from. Only the Cboe equity markets keep bars; 'crypto' and 'forex' have none and return an empty array. */
		market: 'us' | 'eu';
		/** Symbol in the same form used to subscribe on the WebSocket feed. US symbols are plain tickers (`AAPL`); European symbols use `TICKER.EXCHANGE` (`GSK.LSE`). The native Cboe symbol and the un-hyphenated alias of a dual-class ticker (`ERICB.ST` for `ERIC-B.ST`) are both accepted, and the response… */
		symbol: string;
	};
	'prices.getTickData': {
		/** Ticker symbol (e.g., 'AAPL' or 'AAPL.US' for US-listed stocks). */
		s: string;
		/** Start UNIX timestamp (UTC) for filtering data. */
		from?: number;
		/** End UNIX timestamp (UTC) for filtering data. */
		to?: number;
		/** Maximum number of ticks to return. */
		limit?: number;
	};
	'prices.getUSQuoteDelayed': {
		/** Comma-separated ticker symbols (e.g., 'AAPL,MSFT,GOOGL'). */
		s: string;
		/** Comma-separated list of fields to return (e.g., 'close,volume,change_p'). */
		fields?: string;
	};
	'rates.getFundingStressSpreads': {
		/** Filter by spread code (e.g., 'SOFR_OIS'). */
		filterCode?: string;
		/** Start date (YYYY-MM-DD). */
		filterFrom?: string;
		/** End date (YYYY-MM-DD). */
		filterTo?: string;
	};
	'rates.listPolicy': {
		/** Filter by policy rate code. */
		filterCode?: string;
		/** Filter by country. */
		filterCountry?: string;
		/** Filter by central bank (e.g., 'FED', 'ECB'). */
		filterCentralBank?: string;
		/** Start date (YYYY-MM-DD). */
		filterFrom?: string;
		/** End date (YYYY-MM-DD). */
		filterTo?: string;
		/** Pagination offset (records to skip). */
		pageOffset?: number;
		/** Number of records per page. Default 20, maximum 100. */
		pageLimit?: number;
	};
	'rates.listReference': {
		/** Filter by reference rate code (e.g., 'SOFR'). */
		filterCode?: string;
		/** Filter by currency. */
		filterCurrency?: 'USD' | 'GBP' | 'EUR';
		/** Start date (YYYY-MM-DD). */
		filterFrom?: string;
		/** End date (YYYY-MM-DD). */
		filterTo?: string;
		/** Pagination offset (records to skip). */
		pageOffset?: number;
		/** Number of records per page. Default 20, maximum 100. */
		pageLimit?: number;
	};
	'realEstate.getRealEstateCountries': {
		/** Sort order for the returned countries. */
		sort?: 'code' | '-code' | 'name' | '-name';
		/** Pagination offset (records to skip). */
		pageOffset?: number;
		/** Number of records per page. Default 50, maximum 500. */
		pageLimit?: number;
	};
	'realEstate.getRealEstateDetailedPrices': {
		/** Country code (ISO Alpha-2, case-insensitive), e.g. 'AE'. */
		code: string;
		/** BIS covered-area dimension code. */
		filterArea?: string;
		/** Property type dimension code. */
		filterPropertyType?: string;
		/** Vintage (new / existing / all) dimension code. */
		filterVintage?: string;
		/** Series frequency. */
		filterFreq?: 'Q' | 'A' | 'M' | 'H';
		/** Start period; format follows the series frequency (e.g. '2020-01' or '2020-Q1'). */
		filterFrom?: string;
		/** End period; format follows the series frequency (e.g. '2020-01' or '2020-Q1'). */
		filterTo?: string;
		/** Sort order for the returned series. */
		sort?: 'period' | '-period' | 'value' | '-value';
		/** Pagination offset (records to skip). */
		pageOffset?: number;
		/** Number of records per page. Default 50, maximum 500. */
		pageLimit?: number;
	};
	'realEstate.getRealEstateDetailedSeries': {
		/** Country code (ISO Alpha-2, case-insensitive), e.g. 'US'. */
		code: string;
	};
	'realEstate.getRealEstateSelectedPrices': {
		/** Country code (ISO Alpha-2, case-insensitive), e.g. 'US'. */
		code: string;
		/** Price basis. */
		filterType?: 'nominal' | 'real';
		/** Metric representation. */
		filterMetric?: 'index' | 'yoy';
		/** Start period in 'YYYY-Qn' format (e.g. '2020-Q1'). */
		filterFrom?: string;
		/** End period in 'YYYY-Qn' format (e.g. '2020-Q1'). */
		filterTo?: string;
		/** Sort order for the returned series. */
		sort?: 'period' | '-period' | 'value' | '-value';
		/** Pagination offset (records to skip). */
		pageOffset?: number;
		/** Number of records per page. Default 50, maximum 500. */
		pageLimit?: number;
	};
	'sanctions.getSanctionsEntities': {
		/** Filter by sanctions source. */
		source?: 'ofac';
		/** Filter by entity type. */
		type?: 'individual' | 'entity' | 'vessel' | 'aircraft';
		/** Filter by sanctions program code. */
		program?: string;
		/** Filter by country. */
		country?: string;
		/** Free-text search query (minimum 2 characters). */
		q?: string;
		/** Filter by active listing status. */
		active?: 'true' | 'false';
		/** Pagination offset (records to skip). */
		pageOffset?: number;
		/** Number of records per page. Default 20, maximum 100. */
		pageLimit?: number;
	};
	'sanctions.getSanctionsPrograms': Record<string, never>;
	'sanctions.getSanctionsSources': Record<string, never>;
	'sanctions.getSanctionsVessels': {
		/** Filter by sanctions source. */
		source?: 'ofac';
		/** Filter by IMO number. */
		imo?: string;
		/** Filter by flag (country of registration). */
		flag?: string;
		/** Filter by vessel type. */
		vessel_type?: string;
		/** Free-text search query (minimum 2 characters). */
		q?: string;
		/** Filter by sanctions program code. */
		program?: string;
		/** Pagination offset (records to skip). */
		pageOffset?: number;
		/** Number of records per page. Default 20, maximum 100. */
		pageLimit?: number;
	};
	'stocks.getHistoricalMarketCap': {
		/** The ticker symbol of the stock, e.g., 'AAPL.US' or simply 'AAPL'. */
		ticker: string;
		/** Start date for data retrieval in 'YYYY-MM-DD' format. */
		from?: string;
		/** End date for data retrieval in 'YYYY-MM-DD' format. */
		to?: string;
		/** Set to 'true' to reverse sort order (newest first). */
		reverse?: 'true' | 'false';
	};
	'symbols.screen': {
		/** Filters to apply, structured as nested arrays (e.g., [["field", "operation", value], ...]). */
		filters?: string;
		/** Signals to filter tickers by pre-calculated fields (e.g., 200d_new_hi, bookvalue_pos). */
		signals?: string;
		/** Sorts results by a specified field in ascending or descending order (e.g., market_capitalization.desc). */
		sort?: string;
		/** Number of results per request. Minimum 1, maximum 500. Default is 50. */
		limit?: number;
		/** Data offset for paginating results. Minimum 0, maximum 999. Default is 0. */
		offset?: number;
	};
	'symbols.search': {
		/** The search query (e.g., 'AAPL', 'Amazon', or ISIN 'US3453708600') */
		query: string;
		/** Limit the number of results returned */
		limit?: number;
		/** Filter by security type. */
		type?: 'all' | 'stock' | 'etf' | 'fund' | 'bond' | 'index' | 'crypto';
		/** Filter by exchange code (e.g., 'US', 'LSE'). */
		exchange?: string;
		/** Set to 1 to return bonds only. */
		bonds_only?: 0 | 1;
	};
	'technical.getTechnicalIndicatorData': {
		/** Symbol in the format {SYMBOL_NAME}.{EXCHANGE_ID}, e.g., AAPL.US for Apple Inc. */
		ticker: string;
		/** The function to calculate the technical indicator (e.g., 'sma' for Simple Moving Average). */
		function:
			| 'sma'
			| 'ema'
			| 'wma'
			| 'volatility'
			| 'stochastic'
			| 'rsi'
			| 'stddev'
			| 'stochrsi'
			| 'slope'
			| 'dmi'
			| 'adx'
			| 'macd'
			| 'atr'
			| 'cci'
			| 'sar'
			| 'beta'
			| 'bbands'
			| 'splitadjusted'
			| 'avgvol'
			| 'avgvolccy';
		/** Number of data points used to calculate the indicator. Default is 50. */
		period?: number;
		/** Start date for data retrieval in 'YYYY-MM-DD' format. */
		from?: string;
		/** End date for data retrieval in 'YYYY-MM-DD' format. */
		to?: string;
		/** Sort order of dates: 'a' for ascending, 'd' for descending. Default is ascending. */
		order?: 'a' | 'd';
		/** For select functions, adjust data only for splits by setting to '1'. Default is '0'. */
		splitadjusted_only?: 0 | 1;
		/** Retrieve only the last value by specifying 'last_ema' or 'last_volume' as the filter. */
		filter?: string;
	};
	'treasury.getUSTBillRates': {
		/** Start date in 'YYYY-MM-DD' format. */
		from?: string;
		/** End date in 'YYYY-MM-DD' format. */
		to?: string;
		/** Filter by year (e.g., 2024). */
		filterYear?: number;
		/** Number of records per page. */
		pageLimit?: number;
		/** Pagination offset. */
		pageOffset?: number;
	};
	'treasury.getUSTLongTermRates': {
		/** Start date in 'YYYY-MM-DD' format. */
		from?: string;
		/** End date in 'YYYY-MM-DD' format. */
		to?: string;
		/** Filter by year (e.g., 2024). */
		filterYear?: number;
		/** Number of records per page. */
		pageLimit?: number;
		/** Pagination offset. */
		pageOffset?: number;
	};
	'treasury.getUSTRealYieldRates': {
		/** Start date in 'YYYY-MM-DD' format. */
		from?: string;
		/** End date in 'YYYY-MM-DD' format. */
		to?: string;
		/** Filter by year (e.g., 2024). */
		filterYear?: number;
		/** Number of records per page. */
		pageLimit?: number;
		/** Pagination offset. */
		pageOffset?: number;
	};
	'treasury.getUSTYieldRates': {
		/** Start date in 'YYYY-MM-DD' format. */
		from?: string;
		/** End date in 'YYYY-MM-DD' format. */
		to?: string;
		/** Filter by year (e.g., 2024). */
		filterYear?: number;
		/** Number of records per page. */
		pageLimit?: number;
		/** Pagination offset. */
		pageOffset?: number;
	};
};

export type EodhdOperationOutputs = {
	'account.get': {
		/** User name. */
		name?: string | null;
		/** User email. */
		email?: string | null;
		/** Subscription plan type. */
		subscriptionType?: string | null;
		/** Payment method. */
		paymentMethod?: string | null;
		/** API requests used in current period. */
		apiRequests?: number | null;
		/** Date of last API request count reset. */
		apiRequestsDate?: string | null;
		/** Daily API request limit. */
		dailyRateLimit?: number | null;
	};
	'calendars.getEarningsTrends': {
		/** Response type, here 'Trends'. */
		type?: string | null;
		/** Description of the response data. */
		description?: string | null;
		/** Symbols for which data is returned. */
		symbols?: string | null;
		trends?: Array<
			Array<{
				/** Stock symbol for which trend data is returned. */
				code?: string | null;
				/** Period end date for the trend data. */
				date?: string | null;
				/** Period for the earnings trend (e.g., '+1y', '0y', '+1q', '0q'). */
				period?: string | null;
				/** Expected EPS growth as a decimal. */
				growth?: string | null;
				/** Average EPS estimate from analysts. */
				earningsEstimateAvg?: string | null;
				/** Lowest EPS estimate from analysts. */
				earningsEstimateLow?: string | null;
				/** Highest EPS estimate from analysts. */
				earningsEstimateHigh?: string | null;
				/** EPS estimate from the previous year. */
				earningsEstimateYearAgoEps?: string | null;
				/** Number of analysts contributing to the EPS estimate. */
				earningsEstimateNumberOfAnalysts?: string | null;
				/** Expected EPS growth, same as 'growth'. */
				earningsEstimateGrowth?: string | null;
				/** Average revenue estimate from analysts. */
				revenueEstimateAvg?: string | null;
				/** Lowest revenue estimate from analysts. */
				revenueEstimateLow?: string | null;
				/** Highest revenue estimate from analysts. */
				revenueEstimateHigh?: string | null;
				/** Revenue estimate from the previous year. */
				revenueEstimateYearAgoEps?: string | null;
				/** Number of analysts contributing to the revenue estimate. */
				revenueEstimateNumberOfAnalysts?: string | null;
				/** Expected growth in revenue. */
				revenueEstimateGrowth?: string | null;
				/** Current EPS estimate. */
				epsTrendCurrent?: string | null;
				/** EPS estimate 7 days ago. */
				epsTrend7daysAgo?: string | null;
				/** EPS estimate 30 days ago. */
				epsTrend30daysAgo?: string | null;
				/** EPS estimate 60 days ago. */
				epsTrend60daysAgo?: string | null;
				/** EPS estimate 90 days ago. */
				epsTrend90daysAgo?: string | null;
				/** Number of upward EPS revisions in the last 7 days. */
				epsRevisionsUpLast7days?: string | null;
				/** Number of upward EPS revisions in the last 30 days. */
				epsRevisionsUpLast30days?: string | null;
				/** Number of downward EPS revisions in the last 7 days. */
				epsRevisionsDownLast7days?: string | null;
				/** Number of downward EPS revisions in the last 30 days. */
				epsRevisionsDownLast30days?: string | null;
			}>
		> | null;
	};
	'calendars.getUpcomingDividends': {
		/** Pagination and request metadata. */
		meta?: Record<string, EodhdJsonValue> | null;
		data?: Array<{
			/** Dividend ex-date. */
			date?: string | null;
			/** Ticker symbol. */
			symbol?: string | null;
		}> | null;
		/** JSON:API pagination links. */
		links?: Record<string, EodhdJsonValue> | null;
	};
	'calendars.getUpcomingEarnings': {
		/** Type of data, e.g., 'Earnings'. */
		type?: string | null;
		/** Description of the data, e.g., 'Historical and upcoming Earnings'. */
		description?: string | null;
		/** Start date for the earnings data. */
		from?: string | null;
		/** End date for the earnings data. */
		to?: string | null;
		earnings?: Array<{
			/** Ticker symbol of the company. */
			code?: string | null;
			/** Date the earnings report was released. */
			report_date?: string | null;
			/** End date of the fiscal period. */
			date?: string | null;
			/** Indicates whether the earnings report was released 'BeforeMarket' or 'AfterMarket'. */
			before_after_market?: string | null;
			/** Currency of the earnings values. */
			currency?: string | null;
			/** Actual reported earnings per share or other metric. */
			actual?: number | null;
			/** Estimated earnings per share or other metric. */
			estimate?: number | null;
			/** Difference between actual and estimated values. */
			difference?: number | null;
			/** Percentage difference between actual and estimated values. */
			percent?: number | null;
		}> | null;
	};
	'calendars.getUpcomingIPOs': {
		/** Response type, here 'IPOs'. */
		type?: string | null;
		/** Description of the response data. */
		description?: string | null;
		/** The start date for the IPO data. */
		from?: string | null;
		/** The end date for the IPO data. */
		to?: string | null;
		ipos?: Array<{
			/** Ticker symbol of the IPO if available. */
			code?: string | null;
			/** Name of the company going public. */
			name?: string | null;
			/** Exchange where the IPO will be listed. */
			exchange?: string | null;
			/** Currency used for the IPO pricing. */
			currency?: string | null;
			/** Expected start date for trading. */
			start_date?: string | null;
			/** Date when the IPO was filed. */
			filing_date?: string | null;
			/** Date when the IPO filing was amended. */
			amended_date?: string | null;
			/** Lower end of the price range. */
			price_from?: number | null;
			/** Upper end of the price range. */
			price_to?: number | null;
			/** Final offer price. */
			offer_price?: number | null;
			/** Number of shares being offered. */
			shares?: number | null;
			/** Status of the IPO, e.g., 'Filed', 'Priced', 'Expected', or 'Amended'. */
			deal_type?: string | null;
		}> | null;
	};
	'calendars.getUpcomingSplits': {
		/** Response type, here 'Splits'. */
		type?: string | null;
		/** Description of the response data. */
		description?: string | null;
		/** The start date for the split data. */
		from?: string | null;
		/** The end date for the split data. */
		to?: string | null;
		splits?: Array<{
			/** Ticker symbol of the stock undergoing the split. */
			code?: string | null;
			/** The date when the stock split takes effect. */
			split_date?: string | null;
			/** Indicates if the stock is optionable ('Y' for yes, 'N' for no). */
			optionable?: string | null;
			/** The number of shares before the split. */
			old_shares?: number | null;
			/** The number of shares after the split. */
			new_shares?: number | null;
		}> | null;
	};
	'cboe.getIndex': {
		meta?: {
			total?: number | null;
		} | null;
		data?: Array<{
			id?: string | null;
			type?: string | null;
			attributes?: {
				region?: string | null;
				index_code?: string | null;
				feed_type?: string | null;
				date?: string | null;
				index_close?: number | null;
				index_divisor?: number | null;
				effective_date?: string | null;
				review_date?: string | null;
			} | null;
			components?: Array<{
				id?: string | null;
				type?: string | null;
				attributes?: {
					symbol?: string | null;
					name?: string | null;
					isin?: string | null;
					equity?: string | null;
					sedol?: string | null;
					cusip?: string | null;
					country?: string | null;
					currency?: string | null;
					closing_price?: number | null;
					total_shares?: number | null;
					market_cap?: number | null;
					index_weighting?: number | null;
				} | null;
			}> | null;
		}> | null;
		links?: {
			next?: string | null;
		} | null;
	};
	'cboe.listIndices': {
		meta?: {
			total?: number | null;
		} | null;
		data?: Array<{
			id?: string | null;
			type?: string | null;
			attributes?: {
				region?: string | null;
				index_code?: string | null;
				feed_type?: string | null;
				date?: string | null;
				index_close?: number | null;
				index_divisor?: number | null;
				effective_date?: string | null;
				review_date?: string | null;
			} | null;
		}> | null;
		links?: {
			next?: string | null;
		} | null;
	};
	'corporateActions.getHistoricalDividends': Array<{
		/** Ex-dividend date. */
		date?: string | null;
		/** Declaration date of the dividend. */
		declarationDate?: string | null;
		/** Record date for dividend eligibility. */
		recordDate?: string | null;
		/** Dividend payment date. */
		paymentDate?: string | null;
		/** Dividend period (e.g., 'Quarterly'). */
		period?: string | null;
		/** Dividend value per share in the specified currency. */
		value?: number | null;
		/** Unadjusted dividend value before stock splits and other adjustments. */
		unadjustedValue?: number | null;
		/** Currency in which the dividend is paid (e.g., 'USD'). */
		currency?: string | null;
	}>;
	'corporateActions.getHistoricalSplits': Array<{
		/** Date of the stock split. */
		date?: string | null;
		/** Split ratio represented as '{new shares}/{old shares}' (e.g., '2.000000/1.000000'). */
		split?: string | null;
	}>;
	'corporateActions.getSymbolChangeHistory': Array<{
		exchange?: string | null;
		old_symbol?: string | null;
		new_symbol?: string | null;
		company_name?: string | null;
		effective?: string | null;
	}>;
	'corporateActions.listInsiderTransactions': EodhdRespGetInsiderTransactionsV2200ApplicationJson;
	'creditRisk.getCdsMarketAggregates': EodhdRespGetCdsMarketAggregates200ApplicationJson;
	'creditRisk.getCorporateCmdi': EodhdRespGetCorporateCmdi200ApplicationJson;
	'creditRisk.getCorporateHqmYields': EodhdRespGetCorporateHqmYields200ApplicationJson;
	'creditRisk.getSovereignCdsSpreads': EodhdRespGetSovereignCdsSpreads200ApplicationJson;
	'creditRisk.getSovereignCreditRatings': EodhdRespGetSovereignCreditRatings200ApplicationJson;
	'creditRisk.getSovereignDefaultSpreads': EodhdRespGetSovereignDefaultSpreads200ApplicationJson;
	'creditRisk.getSovereignRiskPremium': EodhdRespGetSovereignRiskPremium200ApplicationJson;
	'economics.getCommodityHistoricalData': {
		meta?: {
			name?: string | null;
			interval?: string | null;
			unit?: string | null;
			offset?: number | null;
			limit?: number | null;
			total?: number | null;
		} | null;
		data?: Array<{
			date?: string | null;
			value?: number | null;
		}> | null;
		links?: {
			next?: string | null;
		} | null;
	};
	'economics.getEconomicEventsData': Array<{
		/** Type of economic event, e.g., 'Nonfarm Payrolls'. */
		type?: string | null;
		/** Comparison type (e.g., 'mom', 'qoq', 'yoy'). */
		comparison?: string | null;
		/** Period associated with the data, e.g., 'May'. */
		period?: string | null;
		/** Country code in ISO 3166 format. */
		country?: string | null;
		/** Date and time of the event in 'YYYY-MM-DD HH:MM:SS' format. */
		date?: string | null;
		/** Actual reported value for the event. */
		actual?: number | null;
		/** Previous value for the event. */
		previous?: number | null;
		/** Estimated value for the event. */
		estimate?: number | null;
		/** Change in value from previous. */
		change?: number | null;
		/** Percentage change in value from previous. */
		change_percentage?: number | null;
	}>;
	'economics.getMacroIndicatorData': Array<{
		/** ISO Alpha-3 country code, e.g., 'USA' for United States. */
		CountryCode?: string | null;
		/** Country name, e.g., 'United States'. */
		CountryName?: string | null;
		/** Indicator name, e.g., 'Inflation, consumer prices (annual %)'. */
		Indicator?: string | null;
		/** Date of the recorded value. */
		Date?: string | null;
		/** Period of the data, e.g., 'Annual'. */
		Period?: string | null;
		/** Recorded value of the indicator. */
		Value?: number | null;
	}>;
	'exchanges.getDetails': {
		Name?: string | null;
		Code?: string | null;
		OperatingMIC?: string | null;
		Country?: string | null;
		Currency?: string | null;
		Timezone?: string | null;
		ExchangeHolidays?: Array<{
			Holiday?: string | null;
			Date?: string | null;
			Type?: string | null;
		}> | null;
		ExchangeEarlyCloseDays?: Array<{
			Date?: string | null;
			CloseTime?: string | null;
		}> | null;
		isOpen?: boolean | null;
		TradingHours?: {
			Open?: string | null;
			Close?: string | null;
			OpenUTC?: string | null;
			CloseUTC?: string | null;
			WorkingDays?: string | null;
		} | null;
		ActiveTickers?: number | null;
		PreviousDayUpdatedTickers?: number | null;
		UpdatedTickers?: number | null;
	};
	'exchanges.getIdMapping': Array<{
		/** Ticker symbol. */
		Code?: string | null;
		/** Exchange code. */
		Exchange?: string | null;
		/** Company name. */
		Name?: string | null;
		/** ISIN code. */
		ISIN?: string | null;
		/** FIGI identifier. */
		FIGI?: string | null;
		/** LEI code. */
		LEI?: string | null;
		/** CUSIP identifier. */
		CUSIP?: string | null;
		/** CIK number. */
		CIK?: string | null;
	}>;
	'exchanges.getMarketDetails': {
		data?: {
			/** Full exchange name. */
			Name?: string | null;
			/** Exchange code used in this endpoint. */
			Code?: string | null;
			/** IANA timezone (e.g. America/New_York). */
			Timezone?: string | null;
			TradingHours?: {
				/** Regular session open time (HH:MM:SS). */
				Open?: string | null;
				/** Regular session close time (HH:MM:SS). */
				Close?: string | null;
				/** Trading days (e.g. Mon, Tue, Wed, Thu, Fri). */
				WorkingDays?: string | null;
				/** Pre-market session open (if available). */
				PreMarketOpen?: string | null;
				/** Pre-market session close (if available). */
				PreMarketClose?: string | null;
				/** After-hours session open (if available). */
				AfterHoursOpen?: string | null;
				/** After-hours session close (if available). */
				AfterHoursClose?: string | null;
				/** Lunch break start (if applicable). */
				LunchBreakStart?: string | null;
				/** Lunch break end (if applicable). */
				LunchBreakEnd?: string | null;
			} | null;
			/** Holiday calendar keyed by date (YYYY-MM-DD). */
			ExchangeHolidays?: Record<
				string,
				{
					/** Holiday name. */
					Holiday?: string | null;
					/** Holiday type. */
					Type?: string | null;
					/** Early close time (HH:MM:SS). Only present when Type is EarlyClose. */
					EarlyClose?: string | null;
				}
			> | null;
		} | null;
		/** Reserved for future use. */
		meta?: Array<EodhdJsonValue> | null;
		/** Reserved for future use. */
		links?: Array<EodhdJsonValue> | null;
	};
	'exchanges.list': Array<{
		Name?: string | null;
		Code?: string | null;
		OperatingMIC?: string | null;
		Country?: string | null;
		Currency?: string | null;
		CountryISO2?: string | null;
		CountryISO3?: string | null;
	}>;
	'exchanges.listMarketDetails': {
		/** Array of supported exchange codes. */
		data?: Array<string> | null;
	};
	'exchanges.listSymbols': Array<{
		/** Ticker symbol code. */
		Code?: string | null;
		/** Company name associated with the ticker. */
		Name?: string | null;
		/** Country of the exchange. */
		Country?: string | null;
		/** Exchange code. */
		Exchange?: string | null;
		/** Currency code in which the stock is traded. */
		Currency?: string | null;
		/** Type of ticker (e.g., Common Stock, ETF). */
		Type?: string | null;
		/** ISIN code if available. */
		Isin?: string | null;
	}>;
	'fundamentals.listBulk': Array<{
		General?: {
			Code?: string | null;
			Name?: string | null;
			Exchange?: string | null;
			Sector?: string | null;
			Industry?: string | null;
		} | null;
		Highlights?: {
			MarketCapitalization?: number | null;
			EBITDA?: number | null;
			PERatio?: number | null;
		} | null;
		Valuation?: {
			TrailingPE?: number | null;
			ForwardPE?: number | null;
		} | null;
	}>;
	'fundamentals.getExtended':
		| (
				| {
						/** General company information */
						General?: {
							Code?: string | null;
							Name?: string | null;
							Exchange?: string | null;
							Sector?: string | null;
						} | null;
						/** Key financial highlights */
						Highlights?: {
							MarketCapitalization?: number | null;
							EBITDA?: number | null;
							PERatio?: number | null;
						} | null;
						/** Company valuation metrics */
						Valuation?: {
							TrailingPE?: number | null;
							ForwardPE?: number | null;
							EnterpriseValue?: number | null;
						} | null;
						/** Shares statistics */
						SharesStats?: {
							SharesOutstanding?: number | null;
							SharesFloat?: number | null;
							PercentInstitutions?: number | null;
						} | null;
						/** Technical indicators */
						Technicals?: {
							Beta?: number | null;
							'52WeekHigh'?: number | null;
							'52WeekLow'?: number | null;
						} | null;
						/** Dividend and split information */
						SplitsDividends?: {
							DividendYield?: number | null;
							DividendDate?: string | null;
							LastSplitFactor?: string | null;
						} | null;
						/** Analyst ratings */
						AnalystRatings?: {
							Rating?: number | null;
							StrongBuy?: number | null;
							Sell?: number | null;
						} | null;
						/** Institutional and fund holders */
						Holders?: {
							/** Records keyed by reporting date or provider identifier. */
							Institutions?:
								| (
										| Record<
												string,
												{
													name?: string | null;
													totalShares?: number | null;
												}
										  >
										| Array<{
												name?: string | null;
												totalShares?: number | null;
										  }>
								  )
								| null;
							/** Records keyed by reporting date or provider identifier. */
							Funds?:
								| (
										| Record<
												string,
												{
													name?: string | null;
													totalShares?: number | null;
												}
										  >
										| Array<{
												name?: string | null;
												totalShares?: number | null;
										  }>
								  )
								| null;
						} | null;
						/** Insider transactions */
						InsiderTransactions?:
							| (
									| Record<
											string,
											{
												date?: string | null;
												ownerName?: string | null;
												transactionCode?: string | null;
												transactionAmount?: number | null;
											}
									  >
									| Array<{
											date?: string | null;
											ownerName?: string | null;
											transactionCode?: string | null;
											transactionAmount?: number | null;
									  }>
							  )
							| null;
						/** Environmental, social, and governance scores */
						ESGScores?: {
							environmentScore?: number | null;
							socialScore?: number | null;
							governanceScore?: number | null;
						} | null;
						/** Outstanding shares data */
						outstandingShares?: {
							/** Records keyed by reporting date or provider identifier. */
							annual?:
								| (
										| Record<
												string,
												{
													date?: string | null;
													shares?: number | null;
												}
										  >
										| Array<{
												date?: string | null;
												shares?: number | null;
										  }>
								  )
								| null;
							/** Records keyed by reporting date or provider identifier. */
							quarterly?:
								| (
										| Record<
												string,
												{
													date?: string | null;
													shares?: number | null;
												}
										  >
										| Array<{
												date?: string | null;
												shares?: number | null;
										  }>
								  )
								| null;
						} | null;
						/** Earnings data. In v1.1, Trend is split into Quarterly and Annual sub-objects. Quarterly items include a "quarter" field (Q1-Q4). */
						Earnings?: {
							/** Records keyed by reporting date or provider identifier. */
							History?:
								| (
										| Record<
												string,
												{
													date?: string | null;
													epsActual?: number | null;
												}
										  >
										| Array<{
												date?: string | null;
												epsActual?: number | null;
										  }>
								  )
								| null;
							/** Earnings trend data split into Quarterly and Annual sub-objects. This is the key difference from v1 where Trend was a flat array. */
							Trend?: {
								/** Quarterly earnings trend items with an additional quarter identifier. */
								Quarterly?:
									| (
											| Record<
													string,
													{
														period?: string | null;
														/** Fiscal quarter identifier. */
														quarter?: string | null;
														epsEstimateAvg?: number | null;
														earningsEstimateAvg?: string | null;
														fiscalQuarter?: string | null;
													}
											  >
											| Array<{
													period?: string | null;
													/** Fiscal quarter identifier. */
													quarter?: string | null;
													epsEstimateAvg?: number | null;
													earningsEstimateAvg?: string | null;
													fiscalQuarter?: string | null;
											  }>
									  )
									| null;
								/** Annual earnings trend items. */
								Annual?:
									| (
											| Record<
													string,
													{
														period?: string | null;
														epsEstimateAvg?: number | null;
														earningsEstimateAvg?: string | null;
													}
											  >
											| Array<{
													period?: string | null;
													epsEstimateAvg?: number | null;
													earningsEstimateAvg?: string | null;
											  }>
									  )
									| null;
							} | null;
						} | null;
						/** Financial statements */
						Financials?: {
							/** Balance sheet data */
							Balance_Sheet?: {
								/** Records keyed by reporting date or provider identifier. */
								annual?:
									| (
											| Record<string, Record<string, EodhdJsonValue>>
											| Array<Record<string, EodhdJsonValue>>
									  )
									| null;
								/** Records keyed by reporting date or provider identifier. */
								quarterly?:
									| (
											| Record<string, Record<string, EodhdJsonValue>>
											| Array<Record<string, EodhdJsonValue>>
									  )
									| null;
								/** Records keyed by reporting date or provider identifier. */
								yearly?:
									| (
											| Record<string, Record<string, EodhdJsonValue>>
											| Array<Record<string, EodhdJsonValue>>
									  )
									| null;
								currency_symbol?: string | null;
							} | null;
							/** Income statement data */
							Income_Statement?: {
								/** Records keyed by reporting date or provider identifier. */
								annual?:
									| (
											| Record<string, Record<string, EodhdJsonValue>>
											| Array<Record<string, EodhdJsonValue>>
									  )
									| null;
								/** Records keyed by reporting date or provider identifier. */
								quarterly?:
									| (
											| Record<string, Record<string, EodhdJsonValue>>
											| Array<Record<string, EodhdJsonValue>>
									  )
									| null;
								/** Records keyed by reporting date or provider identifier. */
								yearly?:
									| (
											| Record<string, Record<string, EodhdJsonValue>>
											| Array<Record<string, EodhdJsonValue>>
									  )
									| null;
								currency_symbol?: string | null;
							} | null;
							/** Cash flow data */
							Cash_Flow?: {
								/** Records keyed by reporting date or provider identifier. */
								annual?:
									| (
											| Record<string, Record<string, EodhdJsonValue>>
											| Array<Record<string, EodhdJsonValue>>
									  )
									| null;
								/** Records keyed by reporting date or provider identifier. */
								quarterly?:
									| (
											| Record<string, Record<string, EodhdJsonValue>>
											| Array<Record<string, EodhdJsonValue>>
									  )
									| null;
								/** Records keyed by reporting date or provider identifier. */
								yearly?:
									| (
											| Record<string, Record<string, EodhdJsonValue>>
											| Array<Record<string, EodhdJsonValue>>
									  )
									| null;
								currency_symbol?: string | null;
							} | null;
						} | null;
				  }
				| Record<string, EodhdJsonValue>
				| Array<EodhdJsonValue>
				| string
				| number
				| boolean
		  )
		| null;
	'fundamentals.get':
		| (
				| {
						/** General company information */
						General?: {
							Code?: string | null;
							Name?: string | null;
							Exchange?: string | null;
							Sector?: string | null;
						} | null;
						/** Key financial highlights */
						Highlights?: {
							MarketCapitalization?: number | null;
							EBITDA?: number | null;
							PERatio?: number | null;
						} | null;
						/** Company valuation metrics */
						Valuation?: {
							TrailingPE?: number | null;
							ForwardPE?: number | null;
							EnterpriseValue?: number | null;
						} | null;
						/** Shares statistics */
						SharesStats?: {
							SharesOutstanding?: number | null;
							SharesFloat?: number | null;
							PercentInstitutions?: number | null;
						} | null;
						/** Technical indicators */
						Technicals?: {
							Beta?: number | null;
							'52WeekHigh'?: number | null;
							'52WeekLow'?: number | null;
						} | null;
						/** Dividend and split information */
						SplitsDividends?: {
							DividendYield?: number | null;
							DividendDate?: string | null;
							LastSplitFactor?: string | null;
						} | null;
						/** Analyst ratings */
						AnalystRatings?: {
							Rating?: number | null;
							StrongBuy?: number | null;
							Sell?: number | null;
						} | null;
						/** Institutional and fund holders */
						Holders?: {
							/** Records keyed by reporting date or provider identifier. */
							Institutions?:
								| (
										| Record<
												string,
												{
													name?: string | null;
													totalShares?: number | null;
												}
										  >
										| Array<{
												name?: string | null;
												totalShares?: number | null;
										  }>
								  )
								| null;
							/** Records keyed by reporting date or provider identifier. */
							Funds?:
								| (
										| Record<
												string,
												{
													name?: string | null;
													totalShares?: number | null;
												}
										  >
										| Array<{
												name?: string | null;
												totalShares?: number | null;
										  }>
								  )
								| null;
						} | null;
						/** Insider transactions */
						InsiderTransactions?:
							| (
									| Record<
											string,
											{
												date?: string | null;
												ownerName?: string | null;
												transactionCode?: string | null;
												transactionAmount?: number | null;
											}
									  >
									| Array<{
											date?: string | null;
											ownerName?: string | null;
											transactionCode?: string | null;
											transactionAmount?: number | null;
									  }>
							  )
							| null;
						/** Environmental, social, and governance scores */
						ESGScores?: {
							environmentScore?: number | null;
							socialScore?: number | null;
							governanceScore?: number | null;
						} | null;
						/** Outstanding shares data */
						outstandingShares?: {
							/** Records keyed by reporting date or provider identifier. */
							annual?:
								| (
										| Record<
												string,
												{
													date?: string | null;
													shares?: number | null;
												}
										  >
										| Array<{
												date?: string | null;
												shares?: number | null;
										  }>
								  )
								| null;
							/** Records keyed by reporting date or provider identifier. */
							quarterly?:
								| (
										| Record<
												string,
												{
													date?: string | null;
													shares?: number | null;
												}
										  >
										| Array<{
												date?: string | null;
												shares?: number | null;
										  }>
								  )
								| null;
						} | null;
						/** Earnings data */
						Earnings?: {
							/** Records keyed by reporting date or provider identifier. */
							History?:
								| (
										| Record<
												string,
												{
													date?: string | null;
													epsActual?: number | null;
												}
										  >
										| Array<{
												date?: string | null;
												epsActual?: number | null;
										  }>
								  )
								| null;
							/** Records keyed by reporting date or provider identifier. */
							Trend?:
								| (
										| Record<
												string,
												{
													period?: string | null;
													epsEstimateAvg?: number | null;
													earningsEstimateAvg?: string | null;
												}
										  >
										| Array<{
												period?: string | null;
												epsEstimateAvg?: number | null;
												earningsEstimateAvg?: string | null;
										  }>
								  )
								| null;
						} | null;
						/** Financial statements */
						Financials?: {
							/** Balance sheet data */
							Balance_Sheet?: {
								/** Records keyed by reporting date or provider identifier. */
								annual?:
									| (
											| Record<string, Record<string, EodhdJsonValue>>
											| Array<Record<string, EodhdJsonValue>>
									  )
									| null;
								/** Records keyed by reporting date or provider identifier. */
								quarterly?:
									| (
											| Record<string, Record<string, EodhdJsonValue>>
											| Array<Record<string, EodhdJsonValue>>
									  )
									| null;
								/** Records keyed by reporting date or provider identifier. */
								yearly?:
									| (
											| Record<string, Record<string, EodhdJsonValue>>
											| Array<Record<string, EodhdJsonValue>>
									  )
									| null;
								currency_symbol?: string | null;
							} | null;
							/** Income statement data */
							Income_Statement?: {
								/** Records keyed by reporting date or provider identifier. */
								annual?:
									| (
											| Record<string, Record<string, EodhdJsonValue>>
											| Array<Record<string, EodhdJsonValue>>
									  )
									| null;
								/** Records keyed by reporting date or provider identifier. */
								quarterly?:
									| (
											| Record<string, Record<string, EodhdJsonValue>>
											| Array<Record<string, EodhdJsonValue>>
									  )
									| null;
								/** Records keyed by reporting date or provider identifier. */
								yearly?:
									| (
											| Record<string, Record<string, EodhdJsonValue>>
											| Array<Record<string, EodhdJsonValue>>
									  )
									| null;
								currency_symbol?: string | null;
							} | null;
							/** Cash flow data */
							Cash_Flow?: {
								/** Records keyed by reporting date or provider identifier. */
								annual?:
									| (
											| Record<string, Record<string, EodhdJsonValue>>
											| Array<Record<string, EodhdJsonValue>>
									  )
									| null;
								/** Records keyed by reporting date or provider identifier. */
								quarterly?:
									| (
											| Record<string, Record<string, EodhdJsonValue>>
											| Array<Record<string, EodhdJsonValue>>
									  )
									| null;
								/** Records keyed by reporting date or provider identifier. */
								yearly?:
									| (
											| Record<string, Record<string, EodhdJsonValue>>
											| Array<Record<string, EodhdJsonValue>>
									  )
									| null;
								currency_symbol?: string | null;
							} | null;
						} | null;
				  }
				| Record<string, EodhdJsonValue>
				| Array<EodhdJsonValue>
				| string
				| number
				| boolean
		  )
		| null;
	'fundamentals.listBulkExtended': Array<{
		General?: {
			Code?: string | null;
			Name?: string | null;
			Exchange?: string | null;
			Sector?: string | null;
			Industry?: string | null;
		} | null;
		Highlights?: {
			MarketCapitalization?: number | null;
			EBITDA?: number | null;
			PERatio?: number | null;
		} | null;
		Valuation?: {
			TrailingPE?: number | null;
			ForwardPE?: number | null;
		} | null;
	}>;
	'logos.download': FileOutput;
	'logos.downloadSvg': FileOutput;
	'news.list': Array<{
		date?: string | null;
		title?: string | null;
		content?: string | null;
		link?: string | null;
		symbols?: Array<string> | null;
		tags?: Array<string> | null;
		sentiment?: {
			polarity?: number | null;
			neg?: number | null;
			neu?: number | null;
			pos?: number | null;
		} | null;
	}>;
	'news.getNewsWordWeights': EodhdWordWeightsResponse;
	'news.getSentimentData': {
		ticker?: Record<
			string,
			Array<{
				date?: string | null;
				/** Number of articles or mentions analyzed for the given date. */
				count?: number | null;
				/** Normalized sentiment score, where -1 represents a very negative sentiment, 0 is neutral, and 1 is very positive. */
				normalized?: number | null;
			}>
		> | null;
	};
	'prices.getBulkEod':
		| Array<{
				/** Ticker code. */
				code?: string | null;
				/** Exchange symbol. */
				exchange_short_name?: string | null;
				/** Data date. */
				date?: string | null;
				/** Open price. */
				open?: number | null;
				/** High price. */
				high?: number | null;
				/** Low price. */
				low?: number | null;
				/** Close price. */
				close?: number | null;
				/** Adjusted close price. */
				adjusted_close?: number | null;
				/** Trading volume. */
				volume?: number | null;
		  }>
		| Array<{
				/** Ticker code. */
				code?: string | null;
				/** Exchange symbol. */
				exchange?: string | null;
				/** Date of the split. */
				date?: string | null;
				/** Stock split ratio. */
				split?: string | null;
		  }>
		| Array<{
				/** Ticker code. */
				code?: string | null;
				/** Exchange symbol. */
				exchange?: string | null;
				/** Date of dividend. */
				date?: string | null;
				/** Dividend amount. */
				dividend?: number | null;
				/** Dividend currency. */
				currency?: string | null;
				/** Declaration date (if available). */
				declarationDate?: string | null;
				/** Record date (if available). */
				recordDate?: string | null;
				/** Payment date (if available). */
				paymentDate?: string | null;
				/** Period type (if available). */
				period?: string | null;
				/** Unadjusted dividend value. */
				unadjustedValue?: number | null;
		  }>;
	'prices.getDelayedQuotes':
		| {
				code?: string | null;
				timestamp?: number | null;
				gmtoffset?: number | null;
				open?: number | null;
				high?: number | null;
				low?: number | null;
				close?: number | null;
				volume?: number | null;
				previousClose?: number | null;
				change?: number | null;
				change_p?: number | null;
		  }
		| Array<{
				code?: string | null;
				timestamp?: number | null;
				gmtoffset?: number | null;
				open?: number | null;
				high?: number | null;
				low?: number | null;
				close?: number | null;
				volume?: number | null;
				previousClose?: number | null;
				change?: number | null;
				change_p?: number | null;
		  }>;
	'prices.getEod':
		| Array<{
				date?: string | null;
				open?: number | null;
				high?: number | null;
				low?: number | null;
				close?: number | null;
				adjusted_close?: number | null;
				volume?: number | null;
		  }>
		| number;
	'prices.getIntradayHistoricalData': Array<{
		timestamp?: number | null;
		gmtoffset?: number | null;
		datetime?: string | null;
		open?: number | null;
		high?: number | null;
		low?: number | null;
		close?: number | null;
		volume?: number | null;
	}>;
	'prices.getRealTimeHistory': Array<{
		/** Canonical EODHD ticker, regardless of the form requested. */
		s?: string | null;
		/** Bar interval. */
		i?: string | null;
		/** Bar OPEN time, epoch milliseconds UTC. */
		t?: number | null;
		/** Open price. */
		o?: number | null;
		/** High price. */
		h?: number | null;
		/** Low price. */
		l?: number | null;
		/** Close price. Note this differs from the trade streams, where `c` is the array of trade conditions. */
		c?: number | null;
		/** Volume in shares accumulated within the bar. */
		v?: number | null;
	}>;
	'prices.getTickData': {
		/** List of exchanges where transactions took place. */
		ex?: Array<string> | null;
		/** Market where trade took place. */
		mkt?: Array<string> | null;
		/** Price of the transaction. */
		price?: Array<number> | null;
		/** Trade sequence number. */
		seq?: Array<number> | null;
		/** Number of shares in the transaction. */
		shares?: Array<number> | null;
		/** Sales condition codes for the trades. */
		sl?: Array<string> | null;
		/** Sub-market where trade took place. */
		sub_mkt?: Array<string> | null;
		/** Timestamp of each transaction in milliseconds since epoch. */
		ts?: Array<number> | null;
	};
	'prices.getUSQuoteDelayed': {
		meta?: {
			count?: number | null;
		} | null;
		data?:
			| (
					| Record<
							string,
							{
								symbol?: string | null;
								exchange?: string | null;
								type?: string | null;
								name?: string | null;
								currency?: string | null;
								lastTradePrice?: number | null;
								lastTradeTime?: number | null;
								open?: number | null;
								high?: number | null;
								low?: number | null;
								volume?: number | null;
								bidPrice?: number | null;
								askPrice?: number | null;
								bidSize?: number | null;
								askSize?: number | null;
								change?: number | null;
								changePercent?: number | null;
								previousClosePrice?: number | null;
							}
					  >
					| Array<{
							symbol?: string | null;
							exchange?: string | null;
							type?: string | null;
							name?: string | null;
							currency?: string | null;
							lastTradePrice?: number | null;
							lastTradeTime?: number | null;
							open?: number | null;
							high?: number | null;
							low?: number | null;
							volume?: number | null;
							bidPrice?: number | null;
							askPrice?: number | null;
							bidSize?: number | null;
							askSize?: number | null;
							change?: number | null;
							changePercent?: number | null;
							previousClosePrice?: number | null;
					  }>
			  )
			| null;
		links?: {
			next?: string | null;
		} | null;
	};
	'rates.getFundingStressSpreads': EodhdRespGetFundingStressSpreads200ApplicationJson;
	'rates.listPolicy': EodhdRespGetPolicyRates200ApplicationJson;
	'rates.listReference': EodhdRespGetReferenceRates200ApplicationJson;
	'realEstate.getRealEstateCountries': EodhdRespGetRealEstateCountries200ApplicationJson;
	'realEstate.getRealEstateDetailedPrices': EodhdRespGetRealEstateDetailedPrices200ApplicationJson;
	'realEstate.getRealEstateDetailedSeries': EodhdRespGetRealEstateDetailedSeries200ApplicationJson;
	'realEstate.getRealEstateSelectedPrices': EodhdRespGetRealEstateSelectedPrices200ApplicationJson;
	'sanctions.getSanctionsEntities': EodhdRespGetSanctionsEntities200ApplicationJson;
	'sanctions.getSanctionsPrograms': EodhdRespGetSanctionsPrograms200ApplicationJson;
	'sanctions.getSanctionsSources': EodhdRespGetSanctionsSources200ApplicationJson;
	'sanctions.getSanctionsVessels': EodhdRespGetSanctionsVessels200ApplicationJson;
	'stocks.getHistoricalMarketCap': Record<
		string,
		{
			/** The date of the market capitalization value. */
			date?: string | null;
			/** Market capitalization value in USD. */
			value?: number | null;
		}
	>;
	'symbols.screen': {
		data?: Array<{
			/** Ticker symbol. */
			code?: string | null;
			/** Company name. */
			name?: string | null;
			/** Date of the latest data. */
			last_day_data_date?: string | null;
			/** Latest adjusted close price. */
			adjusted_close?: number | null;
			/** Refund value for the last day. */
			refund_1d?: number | null;
			/** Refund percentage change for the last day. */
			refund_1d_p?: number | null;
			/** Refund value for the last 5 days. */
			refund_5d?: number | null;
			/** Refund percentage change for the last 5 days. */
			refund_5d_p?: number | null;
			/** Exchange code. */
			exchange?: string | null;
			/** Currency symbol. */
			currency_symbol?: string | null;
			/** Market capitalization in USD. */
			market_capitalization?: number | null;
			/** Earnings per share (EPS). */
			earnings_share?: number | null;
			/** Dividend yield percentage. */
			dividend_yield?: number | null;
			/** Company sector. */
			sector?: string | null;
			/** Company industry. */
			industry?: string | null;
			/** Average daily volume for the last day. */
			avgvol_1d?: number | null;
			/** Average daily volume over the last 200 days. */
			avgvol_200d?: number | null;
		}> | null;
	};
	'symbols.search': Array<{
		Code?: string | null;
		Exchange?: string | null;
		Name?: string | null;
		Type?: string | null;
		Country?: string | null;
		Currency?: string | null;
		ISIN?: string | null;
		previousClose?: number | null;
		previousCloseDate?: string | null;
	}>;
	'technical.getTechnicalIndicatorData': Array<{
		/** Date of the data point. */
		date?: string | null;
		/** Simple Moving Average value (specific to the chosen function). */
		sma?: number | null;
	}>;
	'treasury.getUSTBillRates': Array<{
		/** Date of the rate. */
		date?: string | null;
		/** 4-week bill bank discount rate. */
		'4_weeks_bank_discount'?: number | null;
		/** 4-week bill coupon equivalent yield. */
		'4_weeks_coupon_equivalent'?: number | null;
		/** 8-week bill bank discount rate. */
		'8_weeks_bank_discount'?: number | null;
		/** 8-week bill coupon equivalent yield. */
		'8_weeks_coupon_equivalent'?: number | null;
		/** 13-week bill bank discount rate. */
		'13_weeks_bank_discount'?: number | null;
		/** 13-week bill coupon equivalent yield. */
		'13_weeks_coupon_equivalent'?: number | null;
		/** 26-week bill bank discount rate. */
		'26_weeks_bank_discount'?: number | null;
		/** 26-week bill coupon equivalent yield. */
		'26_weeks_coupon_equivalent'?: number | null;
		/** 52-week bill bank discount rate. */
		'52_weeks_bank_discount'?: number | null;
		/** 52-week bill coupon equivalent yield. */
		'52_weeks_coupon_equivalent'?: number | null;
	}>;
	'treasury.getUSTLongTermRates': Array<{
		/** Date of the rate. */
		date?: string | null;
		/** Long-term composite rate (over 10 years). */
		lt_composite_gt_10?: number | null;
		/** Treasury 20-year constant maturity rate. */
		treasury_20_year_cmt?: number | null;
		/** Extrapolation factor. */
		extrapolation_factor?: number | null;
	}>;
	'treasury.getUSTRealYieldRates': Array<{
		/** Date of the rate. */
		date?: string | null;
		/** 5-year real yield rate. */
		'5_years'?: number | null;
		/** 7-year real yield rate. */
		'7_years'?: number | null;
		/** 10-year real yield rate. */
		'10_years'?: number | null;
		/** 20-year real yield rate. */
		'20_years'?: number | null;
		/** 30-year real yield rate. */
		'30_years'?: number | null;
	}>;
	'treasury.getUSTYieldRates': Array<{
		/** Date of the rate. */
		date?: string | null;
		/** 1-month constant maturity rate. */
		'1_month'?: number | null;
		/** 2-month constant maturity rate. */
		'2_months'?: number | null;
		/** 3-month constant maturity rate. */
		'3_months'?: number | null;
		/** 4-month constant maturity rate. */
		'4_months'?: number | null;
		/** 6-month constant maturity rate. */
		'6_months'?: number | null;
		/** 1-year constant maturity rate. */
		'1_year'?: number | null;
		/** 2-year constant maturity rate. */
		'2_years'?: number | null;
		/** 3-year constant maturity rate. */
		'3_years'?: number | null;
		/** 5-year constant maturity rate. */
		'5_years'?: number | null;
		/** 7-year constant maturity rate. */
		'7_years'?: number | null;
		/** 10-year constant maturity rate. */
		'10_years'?: number | null;
		/** 20-year constant maturity rate. */
		'20_years'?: number | null;
		/** 30-year constant maturity rate. */
		'30_years'?: number | null;
	}>;
};
