import type { FileOutput } from 'corsair/http';

// Generated from Currencyapi's OpenAPI spec (https://currencyapi.com/docs/openapi.yaml,
// fetched 2026-12-08); currencyapi-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type CurrencyapiJsonValue =
	| null
	| boolean
	| number
	| string
	| CurrencyapiJsonValue[]
	| { [key: string]: CurrencyapiJsonValue | undefined };

export const CURRENCYAPI_OPERATION_IDS = [
	'countries.list',
	'currencies.list',
	'official.compare',
	'official.get',
	'official.listSources',
	'official.listRange',
	'rates.getAverage',
	'rates.convert',
	'rates.getFluctuation',
	'rates.getPair',
	'rates.getHistorical',
	'rates.getLatest',
	'rates.getMatrix',
	'rates.listOhlc',
	'rates.listRange',
	'status.get',
] as const;

export type CurrencyapiOperationId = (typeof CURRENCYAPI_OPERATION_IDS)[number];

/** A supported currency code (ISO 4217 for fiat and metals, common tickers for crypto). */
export type CurrencyapiCurrencyCodeInput =
	| 'AED'
	| 'AFN'
	| 'ALL'
	| 'AMD'
	| 'ANG'
	| 'AOA'
	| 'ARS'
	| 'AUD'
	| 'AWG'
	| 'AZN'
	| 'BAM'
	| 'BBD'
	| 'BDT'
	| 'BGN'
	| 'BHD'
	| 'BIF'
	| 'BMD'
	| 'BND'
	| 'BOB'
	| 'BRL'
	| 'BSD'
	| 'BTN'
	| 'BWP'
	| 'BYN'
	| 'BYR'
	| 'BZD'
	| 'CAD'
	| 'CDF'
	| 'CHF'
	| 'CLF'
	| 'CLP'
	| 'CNH'
	| 'CNY'
	| 'COP'
	| 'CRC'
	| 'CUC'
	| 'CUP'
	| 'CVE'
	| 'CZK'
	| 'DJF'
	| 'DKK'
	| 'DOP'
	| 'DZD'
	| 'EGP'
	| 'ERN'
	| 'ETB'
	| 'EUR'
	| 'FJD'
	| 'FKP'
	| 'GBP'
	| 'GEL'
	| 'GGP'
	| 'GHS'
	| 'GIP'
	| 'GMD'
	| 'GNF'
	| 'GTQ'
	| 'GYD'
	| 'HKD'
	| 'HNL'
	| 'HRK'
	| 'HTG'
	| 'HUF'
	| 'IDR'
	| 'ILS'
	| 'IMP'
	| 'INR'
	| 'IQD'
	| 'IRR'
	| 'ISK'
	| 'JEP'
	| 'JMD'
	| 'JOD'
	| 'JPY'
	| 'KES'
	| 'KGS'
	| 'KHR'
	| 'KMF'
	| 'KPW'
	| 'KRW'
	| 'KWD'
	| 'KYD'
	| 'KZT'
	| 'LAK'
	| 'LBP'
	| 'LKR'
	| 'LRD'
	| 'LSL'
	| 'LTL'
	| 'LVL'
	| 'LYD'
	| 'MAD'
	| 'MDL'
	| 'MGA'
	| 'MKD'
	| 'MMK'
	| 'MNT'
	| 'MOP'
	| 'MRO'
	| 'MUR'
	| 'MVR'
	| 'MWK'
	| 'MXN'
	| 'MYR'
	| 'MZN'
	| 'NAD'
	| 'NGN'
	| 'NIO'
	| 'NOK'
	| 'NPR'
	| 'NZD'
	| 'OMR'
	| 'PAB'
	| 'PEN'
	| 'PGK'
	| 'PHP'
	| 'PKR'
	| 'PLN'
	| 'PYG'
	| 'QAR'
	| 'RON'
	| 'RSD'
	| 'RUB'
	| 'RWF'
	| 'SAR'
	| 'SBD'
	| 'SCR'
	| 'SDG'
	| 'SEK'
	| 'SGD'
	| 'SHP'
	| 'SLL'
	| 'SOS'
	| 'SRD'
	| 'STD'
	| 'SVC'
	| 'SYP'
	| 'SZL'
	| 'THB'
	| 'TJS'
	| 'TMT'
	| 'TND'
	| 'TOP'
	| 'TRY'
	| 'TTD'
	| 'TWD'
	| 'TZS'
	| 'UAH'
	| 'UGX'
	| 'USD'
	| 'UYU'
	| 'UZS'
	| 'VEF'
	| 'VND'
	| 'VUV'
	| 'WST'
	| 'XAF'
	| 'XAG'
	| 'XAU'
	| 'XCD'
	| 'XDR'
	| 'XOF'
	| 'XPF'
	| 'YER'
	| 'ZAR'
	| 'ZMK'
	| 'ZMW'
	| 'ZWL'
	| 'XPT'
	| 'XPD'
	| 'BTC'
	| 'ETH'
	| 'BNB'
	| 'XRP'
	| 'SOL'
	| 'DOT'
	| 'AVAX'
	| 'MATIC'
	| 'LTC'
	| 'ADA'
	| 'USDT'
	| 'USDC'
	| 'DAI'
	| 'ARB'
	| 'OP'
	| 'TRX'
	| 'VES'
	| 'STN'
	| 'MRU'
	| 'ZWG'
	| 'SLE'
	| 'XCG';

export type CurrencyapiAverageResponse = {
	meta?: {
		/** `market`, or the central bank code given in `source`. */
		source?: string | null;
		base_currency?: CurrencyapiCurrencyCode | null;
		period?: string | null;
		date_from?: string | null;
		date_to?: string | null;
	} | null;
	data?: Array<{
		/** `2026-01`, `2026-Q1`, `2026`, or `date_from/date_to` for `total`. */
		period?: string | null;
		/** First day with data in this period. */
		date_from?: string | null;
		/** Last day with data in this period. */
		date_to?: string | null;
		/** Number of days (or publications) averaged. */
		days?: number | null;
		currencies?: Record<
			string,
			{
				code?: CurrencyapiCurrencyCode | null;
				/** Average rate over the period. */
				value?: number | null;
				/** Lowest daily rate in the period. */
				min?: number | null;
				/** Highest daily rate in the period. */
				max?: number | null;
			}
		> | null;
	}> | null;
};

export type CurrencyapiCandle = {
	/** Start of the hour or day. */
	datetime?: string | null;
	/** The close of the candle before. */
	open?: number | null;
	/** The highest rate in the candle. */
	high?: number | null;
	/** The lowest rate in the candle. */
	low?: number | null;
	/** The stored rate at the end of the hour or day. */
	close?: number | null;
};

/** `/v3/convert` with `values`: one entry per value, in the order sent. */
export type CurrencyapiConvertValuesResponse = {
	meta?: {
		/** When the rates used were last updated (ISO 8601, UTC). */
		last_updated_at?: string | null;
		base_currency?: CurrencyapiCurrencyCode | null;
		/** The values converted, in the order sent. */
		values?: Array<number> | null;
		/** The requested date, when one was sent. */
		date?: string | null;
	} | null;
	data?: Array<{
		/** The value converted. */
		value?: number | null;
		currencies?: CurrencyapiRatesMap | null;
	}> | null;
};

export type CurrencyapiCountriesResponse = {
	data?: Record<string, Record<string, CurrencyapiJsonValue>> | null;
};

export type CurrencyapiCurrenciesResponse = {
	data?: Record<string, CurrencyapiCurrencyInfo> | null;
};

/** A supported currency code (ISO 4217 for fiat and metals, common tickers for crypto). */
export type CurrencyapiCurrencyCode = string;

export type CurrencyapiCurrencyInfo = {
	symbol?: string | null;
	name?: string | null;
	symbol_native?: string | null;
	decimal_digits?: number | null;
	rounding?: number | null;
	code?: CurrencyapiCurrencyCode | null;
	name_plural?: string | null;
	type?: string | null;
	/** ISO 3166-1 alpha-2 country codes that use this currency. */
	countries?: Array<string> | null;
};

/** A single currency rate entry. */
export type CurrencyapiCurrencyRate = {
	code?: CurrencyapiCurrencyCode | null;
	/** The conversion rate relative to the base currency. */
	value?: number | null;
	/** With `inverse=true`, the value of one unit of the currency in the base currency. */
	inverse?: number | null;
	/** With `include=change`, the change since the previous day's close. */
	change?: number | null;
	/** With `include=change`, that change in percent. */
	change_pct?: number | null;
	/** Convert with `round_step` or `price_ending`: the converted value rounded as a shop price (`value` stays exact). */
	rounded?: number | null;
	/** Convert with `locale`: the amount as text in that locale, with the currency's symbol and decimal places; the rounded price when rounding is on. */
	formatted?: string | null;
};

/** Standard rates response used by latest, historical and convert. */
export type CurrencyapiExchangeRatesResponse = {
	meta?: {
		/** When this dataset was last updated (ISO 8601, UTC). */
		last_updated_at?: string | null;
		base_currency?: CurrencyapiCurrencyCode | null;
		/** The requested date (historical, and convert with `date`). */
		date?: string | null;
		/** The converted value (convert with `value`). */
		value?: number | null;
		/** With `include=change`, the close the change is measured from. */
		change_since?: string | null;
	} | null;
	data?: CurrencyapiRatesMap | null;
};

export type CurrencyapiFluctuationResponse = {
	meta?: {
		base_currency?: CurrencyapiCurrencyCode | null;
		date_from?: string | null;
		date_to?: string | null;
	} | null;
	/** Map of currency code to its change. */
	data?: Record<
		string,
		{
			code?: CurrencyapiCurrencyCode | null;
			/** Rate at the end of `date_from`. */
			start_rate?: number | null;
			/** Rate at the end of `date_to`. */
			end_rate?: number | null;
			/** `end_rate - start_rate`. */
			change?: number | null;
			/** Change in percent of `start_rate`, 4 decimals. */
			change_pct?: number | null;
			/** Highest daily close from `date_from` to `date_to`. Null when the span is longer than 1830 days or has no data. Not in CSV. */
			high?: number | null;
			/** Lowest daily close from `date_from` to `date_to`. Null like `high`. Not in CSV. */
			low?: number | null;
			/** Average of the daily closes from `date_from` to `date_to`, as `/v3/average` with `period=total` computes it. Null like `high`. Not in CSV. */
			average?: number | null;
		}
	> | null;
};

/** `/v3/historical` with `dates`: the rates keyed by date. */
export type CurrencyapiHistoricalDatesResponse = {
	meta?: {
		base_currency?: CurrencyapiCurrencyCode | null;
		/** The dates answered, each once, oldest first. */
		dates?: Array<string> | null;
	} | null;
	/** Map of date (`YYYY-MM-DD`) to the rates of that day's close. */
	data?: Record<string, CurrencyapiRatesMap> | null;
};

export type CurrencyapiMatrixResponse = {
	meta?: {
		last_updated_at?: string | null;
		/** The currencies of the rows and columns, in order. */
		currencies?: Array<CurrencyapiCurrencyCode> | null;
	} | null;
	/** One row per base currency: `data.EUR.USD` is the price of 1 EUR in USD. Null where a currency has no rate. */
	data?: Record<string, Record<string, number | null>> | null;
};

export type CurrencyapiOfficialCompareResponse = {
	meta?: {
		base_currency?: string | null;
		currency?: string | null;
		/** The `date` you asked for, or null for the newest publications. */
		requested_date?: string | null;
		/** The number of central banks in `data`. */
		sources?: number | null;
		/** The highest `value` in `data`. */
		high?: number | null;
		/** The lowest `value` in `data`. */
		low?: number | null;
		/** (high / low − 1) × 100, 4 decimals. */
		spread_pct?: number | null;
	} | null;
	/** One entry per central bank that published both currencies. */
	data?: Array<{
		source?: string | null;
		source_name?: string | null;
		/** ISO 3166-1 alpha-2 code of the bank's country (`EU` for the ECB). */
		country?: string | null;
		/** The date of the bank's publication the value comes from. */
		date?: string | null;
		/** Units of `currency` per 1 unit of `base_currency`, as the bank published it. */
		value?: number | null;
		/** True when neither currency is the bank's own, i.e. the value is computed from two of its official rates. */
		cross_rates?: boolean | null;
		/** The bank's own identifier for the publication, or null. */
		reference?: string | null;
	}> | null;
};

export type CurrencyapiOfficialRangeResponse = {
	meta?: {
		source?: string | null;
		source_name?: string | null;
		base_currency?: string | null;
		source_base_currency?: string | null;
		cross_rates?: boolean | null;
	} | null;
	data?: Array<{
		date?: string | null;
		reference?: string | null;
		currencies?: CurrencyapiOfficialRatesMap | null;
		/** Only with `compare=market`: when this entry's market rates are from. Null when the market has no rates for the day. */
		market_last_updated_at?: string | null;
	}> | null;
};

export type CurrencyapiOfficialRate = {
	/** ISO 4217 currency code. */
	code?: string | null;
	/** Units of this currency per 1 unit of `base_currency`. */
	value?: number | null;
	/** Only with `compare=market`: the market rate for the publication day, in the same units as `value`. Null where the market has no rate for the currency or `base_currency`. */
	market?: number | null;
	/** Only with `compare=market`: (value / market − 1) × 100, 4 decimals. Positive when the official rate is above the market. */
	difference_pct?: number | null;
};

/** Map of currency code to its official rate. */
export type CurrencyapiOfficialRatesMap = Record<
	string,
	CurrencyapiOfficialRate
>;

export type CurrencyapiOfficialRatesMeta = {
	/** The central bank the rates come from. */
	source?: string | null;
	source_name?: string | null;
	/** The date the bank published the returned rates for. */
	date?: string | null;
	/** The `date` you asked for, or null for the newest publication. */
	requested_date?: string | null;
	/** The currency all values are relative to. */
	base_currency?: string | null;
	/** The currency the bank publishes its rates against. */
	source_base_currency?: string | null;
	/** True when `base_currency` differs from `source_base_currency`, i.e. the values are calculated from the official rates rather than published by the bank. */
	cross_rates?: boolean | null;
	/** The bank's own identifier for the publication, e.g. the NBP table number or the TCMB bulletin number. Null for banks without one. */
	reference?: string | null;
	/** When currencyapi last imported or updated this publication (ISO 8601, UTC). */
	last_updated_at?: string | null;
	/** Only with `compare=market`: when the market rates in `market` are from (the day's close, e.g. `2026-09-25T23:59:59Z`). Null when the market has no rates for the day. */
	market_last_updated_at?: string | null;
};

export type CurrencyapiOfficialRatesResponse = {
	meta?: CurrencyapiOfficialRatesMeta | null;
	data?: CurrencyapiOfficialRatesMap | null;
};

export type CurrencyapiOfficialSourceInfo = {
	code?: string | null;
	name?: string | null;
	/** ISO 3166-1 alpha-2 code of the bank's country (`EU` for the ECB). */
	country?: string | null;
	region?: string | null;
	/** The currency the bank publishes its rates against. */
	base_currency?: string | null;
	/** What kind of rate the bank publishes. */
	rate_type?: string | null;
	/** When the bank publishes. */
	schedule?: string | null;
	/** The bank's own page for these rates. */
	website?: string | null;
	/** The first and last date of the stored history. */
	history?: {
		from?: string | null;
		to?: string | null;
	} | null;
	/** The currencies of the bank's newest publication. */
	currencies?: Array<string> | null;
};

export type CurrencyapiOfficialSourcesResponse = {
	data?: Record<string, CurrencyapiOfficialSourceInfo> | null;
};

export type CurrencyapiOhlcResponse = {
	/** The range as answered. Not in CSV. */
	meta?: {
		base_currency?: CurrencyapiCurrencyCode | null;
		interval?: string | null;
		/** Start of the first candle. */
		datetime_start?: string | null;
		/** Start of the last candle (the end, or now when the end is in the future). */
		datetime_end?: string | null;
	} | null;
	/** Map of currency code to its candles, oldest first; each candle is an object, or `[datetime, open, high, low, close]` with `shape=compact`. */
	data?: Record<
		string,
		Array<CurrencyapiCandle | [string, number, number, number, number]>
	> | null;
};

export type CurrencyapiQuotaBucket = {
	total?: number | null;
	used?: number | null;
	remaining?: number | null;
};

/** One point per datetime (the default). */
export type CurrencyapiRangePoints = Array<{
	/** The datetime this interval's rates apply to. */
	datetime?: string | null;
	currencies?: CurrencyapiRatesMap | null;
}>;

/** One point per datetime, or with `orient=currency` one series per currency. */
export type CurrencyapiRangeResponse = {
	/** The range as requested. Not in CSV. */
	meta?: {
		base_currency?: CurrencyapiCurrencyCode | null;
		accuracy?: string | null;
		datetime_start?: string | null;
		datetime_end?: string | null;
	} | null;
	data?: (CurrencyapiRangePoints | CurrencyapiRangeSeries) | null;
};

/** `orient=currency`: map of currency code to its points, oldest first; each point is `{datetime, value}`, or `[datetime, value]` with `shape=compact`. */
export type CurrencyapiRangeSeries = Record<
	string,
	Array<
		| {
				datetime?: string | null;
				value?: number | null;
		  }
		| [string, number]
	>
>;

export type CurrencyapiRateResponse = {
	meta?: {
		/** The moment the rate applies to (ISO 8601, UTC). */
		last_updated_at?: string | null;
	} | null;
	data?: {
		from?: CurrencyapiCurrencyCode | null;
		to?: CurrencyapiCurrencyCode | null;
		/** Units of `to` for one unit of `from`. */
		rate?: number | null;
		/** Units of `from` for one unit of `to`. */
		inverse?: number | null;
	} | null;
};

/** Map of currency code to its rate entry, or to the plain value with `shape=compact`. */
export type CurrencyapiRatesMap = Record<
	string,
	CurrencyapiCurrencyRate | number
>;

export type CurrencyapiStatusResponse = {
	/** The account ID when representable as a safe JavaScript integer. */
	account_id?: number | null;
	/** The same id as `account_id`, as a string for JavaScript clients, whose numbers lose precision above 2^53. */
	account_id_str?: string | null;
	quotas?: {
		month?: CurrencyapiQuotaBucket | null;
		grace?: CurrencyapiQuotaBucket | null;
	} | null;
	/** The plan of the API key's account, so you can check that an upgrade took effect. */
	plan?: {
		name?: string | null;
		interval?: string | null;
		price_id?: string | null;
		free?: boolean | null;
		/** A plan made for this account only; it has no `upgrade_url`. */
		custom?: boolean | null;
		/** The status of the subscription, e.g. `active` or `past_due`. */
		status?: string | null;
		renews_at?: string | null;
		/** A plan change that starts later, e.g. a downgrade at the end of the period. */
		scheduled?: {
			name?: string | null;
			interval?: string | null;
			starts_at?: string | null;
		} | null;
		/** Opens the plans of this account. `null` for a custom plan. */
		upgrade_url?: string | null;
		/** Every plan as JSON. */
		plans_url?: string | null;
	} | null;
};

export type CurrencyapiOperationInputs = {
	'countries.list': Record<string, never>;
	'currencies.list': {
		/** Comma-separated list of currency codes to include (e.g. `EUR,USD,CAD`). The array form `currencies[]=EUR&currencies[]=USD` is also accepted. By default all supported currencies are returned. */
		currencies?: Array<CurrencyapiCurrencyCodeInput>;
		/** Filter the returned currencies by type. */
		type?: 'fiat' | 'metal' | 'crypto';
		/** When `true`, returns an HTML table of currency codes and names instead of a JSON payload. */
		as_html?: boolean;
	};
	'official.compare': {
		/** The currency to convert from. */
		base_currency: string;
		/** The currency to convert to. Must differ from `base_currency`. */
		currency: string;
		/** Compare the publications for this date (format `YYYY-MM-DD`): each bank's newest publication on or before it, from up to 14 days before. Omit for each bank's newest publication. */
		date?: string;
		/** Comma-separated list of the central banks to compare (codes of `/v3/official/sources`, e.g. `ecb,fed`). By default every bank. */
		sources?: Array<string>;
		/** `json` (default), `csv` (`source,source_name,country,date,base_currency,currency,value,cross_rates,reference`) or `xlsx` (the same table as an Excel workbook, `official-compare.xlsx`). */
		format?: 'json' | 'csv' | 'xlsx';
	};
	'official.get': {
		/** The central bank whose official rates to return. See `/v3/official/sources` for each bank's currencies and history. */
		source:
			| 'ecb'
			| 'boe'
			| 'cnb'
			| 'nbp'
			| 'norges'
			| 'riksbank'
			| 'nationalbanken'
			| 'mnb'
			| 'bnr'
			| 'nbu'
			| 'tcmb'
			| 'nbm'
			| 'nbrm'
			| 'cbbh'
			| 'cbr'
			| 'nbg'
			| 'cba'
			| 'cbar'
			| 'nbk'
			| 'cbu'
			| 'nbt'
			| 'boi'
			| 'pboc'
			| 'bnm'
			| 'bi'
			| 'nrb'
			| 'rba'
			| 'fed'
			| 'boc'
			| 'bcb'
			| 'bcra'
			| 'bcrp'
			| 'sfc'
			| 'cbn'
			| 'sarb';
		/** Date to get the official rates for (format `YYYY-MM-DD`). Omit for the newest publication. May be tomorrow, since some banks (e.g. the NBU) set their rate a day ahead. */
		date?: string;
		/** The currency all values are relative to. Defaults to the bank's own currency, which gives the official values as published; any other currency the bank publishes gives cross rates calculated from them. */
		base_currency?: string;
		/** Comma-separated list of currency codes to include (e.g. `USD,GBP`). Codes the bank does not publish are left out. By default every currency of the publication is returned. */
		currencies?: Array<string>;
		/** `market` adds the market rate of the publication day to each rate: `market`, that day's close from `/v3/historical` (for a publication dated today, the latest market rate at your plan's update interval), and `difference_pct`, (official / market − 1) × 100 with 4 decimals. Both are null where the… */
		compare?: 'market';
		/** `json` (default), `csv` or `xlsx`. CSV has one row per currency and publication: `date,source,base_currency,currency,value,reference` (plus `market,difference_pct` with `compare=market`), values without exponent notation, ready for spreadsheets. `xlsx` is the same table as an Excel workbook (one… */
		format?: 'json' | 'csv' | 'xlsx';
	};
	'official.listSources': {
		/** Only banks that publish a rate for this currency, or publish against it. */
		currency?: string;
		/** Only banks in this region. */
		region?:
			| 'europe'
			| 'asia'
			| 'africa'
			| 'north-america'
			| 'south-america'
			| 'oceania';
	};
	'official.listRange': {
		/** The central bank whose official rates to return. See `/v3/official/sources` for each bank's currencies and history. */
		source:
			| 'ecb'
			| 'boe'
			| 'cnb'
			| 'nbp'
			| 'norges'
			| 'riksbank'
			| 'nationalbanken'
			| 'mnb'
			| 'bnr'
			| 'nbu'
			| 'tcmb'
			| 'nbm'
			| 'nbrm'
			| 'cbbh'
			| 'cbr'
			| 'nbg'
			| 'cba'
			| 'cbar'
			| 'nbk'
			| 'cbu'
			| 'nbt'
			| 'boi'
			| 'pboc'
			| 'bnm'
			| 'bi'
			| 'nrb'
			| 'rba'
			| 'fed'
			| 'boc'
			| 'bcb'
			| 'bcra'
			| 'bcrp'
			| 'sfc'
			| 'cbn'
			| 'sarb';
		/** First date of the range (format `YYYY-MM-DD`). */
		date_from: string;
		/** Last date of the range (format `YYYY-MM-DD`), at most 366 days after `date_from`. */
		date_to: string;
		/** The currency all values are relative to. Defaults to the bank's own currency, which gives the official values as published; any other currency the bank publishes gives cross rates calculated from them. */
		base_currency?: string;
		/** Comma-separated list of currency codes to include (e.g. `USD,GBP`). Codes the bank does not publish are left out. By default every currency of the publication is returned. */
		currencies?: Array<string>;
		/** `market` adds the market rate of the publication day to each rate: `market`, that day's close from `/v3/historical` (for a publication dated today, the latest market rate at your plan's update interval), and `difference_pct`, (official / market − 1) × 100 with 4 decimals. Both are null where the… */
		compare?: 'market';
		/** `day` (default): every publication. `week`: only the last publication of each week (Monday to Sunday). `month`: only the last publication of each month (the month-end rates). */
		accuracy?: 'day' | 'week' | 'month';
		/** `json` (default), `csv` (`date,source,base_currency,currency,value,reference`, plus `market,difference_pct` with `compare=market`), `xlsx` (the same table as an Excel workbook, `official-range.xlsx`), or a file to import into accounting software: `datev` (rates against EUR only), `erpnext` or… */
		format?: 'json' | 'csv' | 'xlsx' | 'datev' | 'erpnext' | 'odoo';
	};
	'rates.getAverage': {
		/** First day (`YYYY-MM-DD`), 1999-01-01 or later. */
		date_from: string;
		/** Last day (`YYYY-MM-DD`), yesterday at the latest. */
		date_to: string;
		/** How to group the days. */
		period?: 'month' | 'quarter' | 'year' | 'total';
		/** Average a central bank's official publications instead of market rates (see `/v3/official/sources`). Rates are then against the bank's own currency unless `base_currency` is set, `date_from` and `date_to` may be at most 366 days apart, `days` counts publications and currencies are those the bank… */
		source?:
			| 'ecb'
			| 'boe'
			| 'cnb'
			| 'nbp'
			| 'norges'
			| 'riksbank'
			| 'nationalbanken'
			| 'mnb'
			| 'bnr'
			| 'nbu'
			| 'tcmb'
			| 'nbm'
			| 'nbrm'
			| 'cbbh'
			| 'cbr'
			| 'nbg'
			| 'cba'
			| 'cbar'
			| 'nbk'
			| 'cbu'
			| 'nbt'
			| 'boi'
			| 'pboc'
			| 'bnm'
			| 'bi'
			| 'nrb'
			| 'rba'
			| 'fed'
			| 'boc'
			| 'bcb'
			| 'bcra'
			| 'bcrp'
			| 'sfc'
			| 'cbn'
			| 'sarb';
		/** The base currency that all returned values are relative to. Defaults to `USD`. */
		base_currency?: CurrencyapiCurrencyCodeInput;
		/** Comma-separated list of currency codes to include (e.g. `EUR,USD,CAD`). The array form `currencies[]=EUR&currencies[]=USD` is also accepted. By default all supported currencies are returned. */
		currencies?: Array<CurrencyapiCurrencyCodeInput>;
		/** Filter the returned currencies by type. */
		type?: 'fiat' | 'metal' | 'crypto';
		/** `json` (default), `csv` or `xlsx`. CSV has a header line and one row per currency (and point in time), values without exponent notation. `xlsx` is the same table as an Excel workbook (one sheet, bold frozen header row, numbers as numbers), sent as a download named after the endpoint, e.g.… */
		format?: 'json' | 'csv' | 'xlsx';
	};
	'rates.convert': {
		/** The value to convert. Must be greater than 0 and at most 10^18. Required unless `values` is sent; not together with `values`. */
		value?: number;
		/** Up to 100 values to convert (each greater than 0 and at most 10^18), comma-separated or as `values[]=`. `data` becomes a list with one entry per value, in the order sent. The request costs one request. */
		values?: Array<number>;
		/** Optional date to convert against historical rates (format `YYYY-MM-DD`). Must be at least one day in the past. Omit for the latest rates. Not together with `datetime`. */
		date?: string;
		/** Convert at this moment within your plan's intraday history (ISO 8601): the rate of the minute, quarter hour or hour it falls in, as `/v3/rate` finds it. `meta.last_updated_at` is that point. Needs a plan with intraday updates (`403` on daily plans); moments beyond the plan's history return a `422`. */
		datetime?: string;
		/** The base currency that all returned values are relative to. Defaults to `USD`. */
		base_currency?: CurrencyapiCurrencyCodeInput;
		/** Comma-separated list of currency codes to include (e.g. `EUR,USD,CAD`). The array form `currencies[]=EUR&currencies[]=USD` is also accepted. By default all supported currencies are returned. */
		currencies?: Array<CurrencyapiCurrencyCodeInput>;
		/** Filter the returned currencies by type. */
		type?: 'fiat' | 'metal' | 'crypto';
		/** Adds `rounded`: every converted value rounded to a multiple of this step (greater than 0, at most 10^18), e.g. `0.05`, `1` or `10`. Not together with `price_ending`; not with `shape=compact`. */
		round_step?: number;
		/** Adds `rounded`: every converted value rounded to a price with this ending (at least 0, below 1), e.g. `0.99` turns 10.97 into 10.99. Not together with `round_step`; not with `shape=compact`. */
		price_ending?: number;
		/** How `round_step` and `price_ending` round: to the `nearest` candidate (default), always `up` or always `down`. */
		round_mode?: 'nearest' | 'up' | 'down';
		/** Adds `formatted`: every converted value as text in this ICU locale (e.g. `de_AT`, `en-US`), with the currency's symbol and decimal places (at most 8; none with a whole-number `round_step`). With rounding, the rounded price is formatted. An unknown locale returns a `422`. Not with `shape=compact`. */
		locale?: string;
		/** `default`: every rate as `{"code": "EUR", "value": 0.918456}`. `compact`: plain values, `"EUR": 0.918456`. */
		shape?: 'default' | 'compact';
		/** Round every value to this many decimals (0 to 10). By default values carry up to 10 decimals (10 significant digits below 0.1). */
		precision?: number;
		/** `json` (default), `csv` or `xlsx`. CSV has a header line and one row per currency (and point in time), values without exponent notation. `xlsx` is the same table as an Excel workbook (one sheet, bold frozen header row, numbers as numbers), sent as a download named after the endpoint, e.g.… */
		format?: 'json' | 'csv' | 'xlsx';
	} & (
		| { value: number; values?: never }
		| { value?: never; values: Array<number> }
	);
	'rates.getFluctuation': {
		/** First day (`YYYY-MM-DD`). */
		date_from: string;
		/** Last day (`YYYY-MM-DD`), on or after `date_from`. */
		date_to: string;
		/** The base currency that all returned values are relative to. Defaults to `USD`. */
		base_currency?: CurrencyapiCurrencyCodeInput;
		/** Comma-separated list of currency codes to include (e.g. `EUR,USD,CAD`). The array form `currencies[]=EUR&currencies[]=USD` is also accepted. By default all supported currencies are returned. */
		currencies?: Array<CurrencyapiCurrencyCodeInput>;
		/** Filter the returned currencies by type. */
		type?: 'fiat' | 'metal' | 'crypto';
		/** `json` (default), `csv` or `xlsx`. CSV has a header line and one row per currency (and point in time), values without exponent notation. `xlsx` is the same table as an Excel workbook (one sheet, bold frozen header row, numbers as numbers), sent as a download named after the endpoint, e.g.… */
		format?: 'json' | 'csv' | 'xlsx';
	};
	'rates.getPair': {
		/** The currency to convert from. */
		from: CurrencyapiCurrencyCodeInput;
		/** The currency to convert to. */
		to: CurrencyapiCurrencyCodeInput;
		/** The close of this past day (format `YYYY-MM-DD`). Not together with `datetime`. */
		date?: string;
		/** A moment within your plan's intraday history (ISO 8601). A moment not stored yet gets the newest rate. */
		datetime?: string;
		/** Round every value to this many decimals (0 to 10). By default values carry up to 10 decimals (10 significant digits below 0.1). */
		precision?: number;
		/** `json` (default), `csv` (`from,to,rate,inverse,last_updated_at`), `xlsx` (the same table as an Excel workbook, `rate.xlsx`) or `text` (only the rate, as plain text without exponent notation). */
		format?: 'json' | 'csv' | 'text' | 'xlsx';
	};
	'rates.getHistorical': {
		/** Date to retrieve historical rates for (format `YYYY-MM-DD`). Required unless `dates` is sent; not together with `dates`. */
		date?: string;
		/** Up to 31 dates (format `YYYY-MM-DD`), comma-separated or as `dates[]=`. Each date is answered once, oldest first, and costs one request. */
		dates?: Array<string>;
		/** The base currency that all returned values are relative to. Defaults to `USD`. */
		base_currency?: CurrencyapiCurrencyCodeInput;
		/** Comma-separated list of currency codes to include (e.g. `EUR,USD,CAD`). The array form `currencies[]=EUR&currencies[]=USD` is also accepted. By default all supported currencies are returned. */
		currencies?: Array<CurrencyapiCurrencyCodeInput>;
		/** Filter the returned currencies by type. */
		type?: 'fiat' | 'metal' | 'crypto';
		/** `default`: every rate as `{"code": "EUR", "value": 0.918456}`. `compact`: plain values, `"EUR": 0.918456`. */
		shape?: 'default' | 'compact';
		/** `true` adds `inverse` to every rate: the value of one unit of the currency in the base currency (1 / value). Not with `shape=compact`. */
		inverse?: boolean;
		/** Round every value to this many decimals (0 to 10). By default values carry up to 10 decimals (10 significant digits below 0.1). */
		precision?: number;
		/** `json` (default), `csv` or `xlsx`. CSV has a header line and one row per currency (and point in time), values without exponent notation. `xlsx` is the same table as an Excel workbook (one sheet, bold frozen header row, numbers as numbers), sent as a download named after the endpoint, e.g.… */
		format?: 'json' | 'csv' | 'xlsx';
	} & (
		| { date: string; dates?: never }
		| { date?: never; dates: Array<string> }
	);
	'rates.getLatest': {
		/** The base currency that all returned values are relative to. Defaults to `USD`. */
		base_currency?: CurrencyapiCurrencyCodeInput;
		/** Comma-separated list of currency codes to include (e.g. `EUR,USD,CAD`). The array form `currencies[]=EUR&currencies[]=USD` is also accepted. By default all supported currencies are returned. */
		currencies?: Array<CurrencyapiCurrencyCodeInput>;
		/** Filter the returned currencies by type. */
		type?: 'fiat' | 'metal' | 'crypto';
		/** `change` adds `change` and `change_pct` to every rate: the difference to the close of the day before `last_updated_at` (`meta.change_since`), computed like `/v3/fluctuation`. Null when that close has no rate for the currency. Not with `shape=compact`. */
		include?: 'change';
		/** `default`: every rate as `{"code": "EUR", "value": 0.918456}`. `compact`: plain values, `"EUR": 0.918456`. */
		shape?: 'default' | 'compact';
		/** `true` adds `inverse` to every rate: the value of one unit of the currency in the base currency (1 / value). Not with `shape=compact`. */
		inverse?: boolean;
		/** Round every value to this many decimals (0 to 10). By default values carry up to 10 decimals (10 significant digits below 0.1). */
		precision?: number;
		/** `json` (default), `csv` or `xlsx`. CSV has a header line and one row per currency (and point in time), values without exponent notation. `xlsx` is the same table as an Excel workbook (one sheet, bold frozen header row, numbers as numbers), sent as a download named after the endpoint, e.g.… */
		format?: 'json' | 'csv' | 'xlsx';
	};
	'rates.getMatrix': {
		/** 2 to 25 currency codes, comma-separated (e.g. `USD,EUR,GBP`) or as `currencies[]=`. Rows and columns keep this order. */
		currencies: Array<CurrencyapiCurrencyCodeInput>;
		/** The close of this past day (format `YYYY-MM-DD`). */
		date?: string;
		/** Round every value to this many decimals (0 to 10). By default values carry up to 10 decimals (10 significant digits below 0.1). */
		precision?: number;
		/** `json` (default), `csv` or `xlsx`. CSV has a header line and one row per currency (and point in time), values without exponent notation. `xlsx` is the same table as an Excel workbook (one sheet, bold frozen header row, numbers as numbers), sent as a download named after the endpoint, e.g.… */
		format?: 'json' | 'csv' | 'xlsx';
	};
	'rates.listOhlc': {
		/** 1 to 10 currency codes, comma-separated (e.g. `EUR,GBP`) or as `currencies[]=`. */
		currencies: Array<CurrencyapiCurrencyCodeInput>;
		/** The base currency that all returned values are relative to. Defaults to `USD`. */
		base_currency?: CurrencyapiCurrencyCodeInput;
		/** The length of each candle. */
		interval?: 'hour' | 'day';
		/** Start of the range as an ISO 8601 datetime or date (e.g. `2026-09-29T00:00:00Z`). The first candle is the one this moment falls in. */
		datetime_start: string;
		/** End of the range as an ISO 8601 datetime or date, on or after `datetime_start`. The last candle is the one this moment falls in. */
		datetime_end: string;
		/** `default`: every rate as `{"code": "EUR", "value": 0.918456}`. `compact`: plain values, `"EUR": 0.918456`. */
		shape?: 'default' | 'compact';
		/** Round every value to this many decimals (0 to 10). By default values carry up to 10 decimals (10 significant digits below 0.1). */
		precision?: number;
		/** `json` (default), `csv` or `xlsx`. CSV has a header line and one row per currency (and point in time), values without exponent notation. `xlsx` is the same table as an Excel workbook (one sheet, bold frozen header row, numbers as numbers), sent as a download named after the endpoint, e.g.… */
		format?: 'json' | 'csv' | 'xlsx';
	};
	'rates.listRange': {
		/** Start of the range as an ISO 8601 datetime (e.g. `2021-11-30T23:59:59Z`). Must be before or equal to `datetime_end`. */
		datetime_start: string;
		/** End of the range as an ISO 8601 datetime (e.g. `2021-12-31T23:59:59Z`). Must be after or equal to `datetime_start`. */
		datetime_end: string;
		/** The interval accuracy of the returned data. */
		accuracy?: 'day' | 'hour' | 'quarter_hour' | 'minute' | 'week' | 'month';
		/** The base currency that all returned values are relative to. Defaults to `USD`. */
		base_currency?: CurrencyapiCurrencyCodeInput;
		/** Comma-separated list of currency codes to include (e.g. `EUR,USD,CAD`). The array form `currencies[]=EUR&currencies[]=USD` is also accepted. By default all supported currencies are returned. */
		currencies?: Array<CurrencyapiCurrencyCodeInput>;
		/** Filter the returned currencies by type. */
		type?: 'fiat' | 'metal' | 'crypto';
		/** `datetime` (default): one point per datetime. `currency`: one series per currency, keyed by code. */
		orient?: 'datetime' | 'currency';
		/** `default`: every rate as `{"code": "EUR", "value": 0.918456}`. `compact`: plain values, `"EUR": 0.918456`. */
		shape?: 'default' | 'compact';
		/** Round every value to this many decimals (0 to 10). By default values carry up to 10 decimals (10 significant digits below 0.1). */
		precision?: number;
		/** `json` (default), `csv` or `xlsx`. CSV has a header line and one row per currency (and point in time), values without exponent notation. `xlsx` is the same table as an Excel workbook (one sheet, bold frozen header row, numbers as numbers), sent as a download named after the endpoint, e.g.… */
		format?: 'json' | 'csv' | 'xlsx';
	};
	'status.get': Record<string, never>;
};

type CurrencyapiJsonOutputs = {
	'countries.list': CurrencyapiCountriesResponse;
	'currencies.list': CurrencyapiCurrenciesResponse;
	'official.compare': CurrencyapiOfficialCompareResponse;
	'official.get': CurrencyapiOfficialRatesResponse;
	'official.listSources': CurrencyapiOfficialSourcesResponse;
	'official.listRange': CurrencyapiOfficialRangeResponse;
	'rates.getAverage': CurrencyapiAverageResponse;
	'rates.convert':
		| CurrencyapiExchangeRatesResponse
		| CurrencyapiConvertValuesResponse;
	'rates.getFluctuation': CurrencyapiFluctuationResponse;
	'rates.getPair': CurrencyapiRateResponse;
	'rates.getHistorical':
		| CurrencyapiExchangeRatesResponse
		| CurrencyapiHistoricalDatesResponse;
	'rates.getLatest': CurrencyapiExchangeRatesResponse;
	'rates.getMatrix': CurrencyapiMatrixResponse;
	'rates.listOhlc': CurrencyapiOhlcResponse;
	'rates.listRange': CurrencyapiRangeResponse;
	'status.get': CurrencyapiStatusResponse;
};

type CurrencyapiTextOutput = { text: string; contentType: string | null };

export type CurrencyapiOperationOutputs = {
	[Id in CurrencyapiOperationId]:
		| CurrencyapiJsonOutputs[Id]
		| (Id extends
				| `rates.${string}`
				| 'official.get'
				| 'official.listRange'
				| 'official.compare'
				? FileOutput
				: never)
		| (Id extends 'rates.getPair' | 'currencies.list'
				? CurrencyapiTextOutput
				: never);
};
