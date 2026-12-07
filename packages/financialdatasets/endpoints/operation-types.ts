// Generated from FinancialDatasets's OpenAPI spec (https://www.financialdatasets.ai/openapi.json,
// fetched 2026-12-08); financialdatasets-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

export type FinancialDatasetsJsonValue =
	| null
	| boolean
	| number
	| string
	| FinancialDatasetsJsonValue[]
	| { [key: string]: FinancialDatasetsJsonValue | undefined };

export const FINANCIALDATASETS_OPERATION_IDS = [
	'activistOwnership.list',
	'beneficialOwnership.list',
	'companies.getCompanyFacts',
	'companies.listCiks',
	'companies.listTickers',
	'earnings.list',
	'earnings.listTickers',
	'filings.getFilingItemsRequestResult',
	'filings.getItems',
	'filings.list',
	'filings.listCiks',
	'filings.listItemTypes',
	'filings.listTickers',
	'filings.listTypes',
	'financials.getAllAsReportedFinancials',
	'financials.getAllFinancialStatements',
	'financials.getAllSegmentedFinancials',
	'financials.getBalanceSheetAsReported',
	'financials.getBalanceSheetSegments',
	'financials.getBalanceSheets',
	'financials.getCashFlowStatementAsReported',
	'financials.getCashFlowStatementSegments',
	'financials.getCashFlowStatements',
	'financials.getCustomerConcentrations',
	'financials.getDebtSchedule',
	'financials.getDeferredRevenue',
	'financials.getEquityInvestments',
	'financials.getIncomeStatementAsReported',
	'financials.getIncomeStatementSegments',
	'financials.getIncomeStatements',
	'financials.getIncomeTaxes',
	'financials.getInventory',
	'financials.getInvestmentSecurities',
	'financials.getLeases',
	'financials.getMergersAndAcquisitions',
	'financials.getScreenerFilters',
	'financials.getSegmentCosts',
	'financials.getShareRepurchases',
	'financials.getStockBasedCompensation',
	'financials.searchFinancials',
	'financials.searchLineItems',
	'indexFunds.list',
	'indexFunds.listTickers',
	'insiderOwnership.list',
	'insiderSaleNotices.list',
	'insiderTrades.list',
	'institutionalHoldings.list',
	'institutionalHoldings.listInvestors',
	'institutionalHoldings.listTickers',
	'ipos.list',
	'kpis.listGuidance',
	'kpis.listMetrics',
	'kpis.listNonGaapMetrics',
	'kpis.listSectors',
	'kpis.listTickers',
	'macro.getGdp',
	'macro.getGdpSnapshot',
	'macro.getGpuPrices',
	'macro.getGpuPricesSeries',
	'macro.getGpuPricesSnapshot',
	'macro.getInflation',
	'macro.getInflationSeries',
	'macro.getInflationSnapshot',
	'macro.getInterestRates',
	'macro.getInterestRatesBanks',
	'macro.getInterestRatesSnapshot',
	'macro.getLabor',
	'macro.getLaborSeries',
	'macro.getLaborSnapshot',
	'macro.getYieldCurve',
	'macro.getYieldCurveSnapshot',
	'macro.listGdpSeries',
	'metrics.getSnapshot',
	'metrics.list',
	'metrics.listTickers',
	'news.list',
	'politicianTrades.list',
	'prices.getPriceBeta',
	'prices.getPriceSnapshotMarket',
	'prices.getPriceSnapshotTickers',
	'prices.getSnapshot',
	'prices.list',
	'prices.listTickers',
	'tokenizedStocks.getMarketSnapshot',
	'tokenizedStocks.getSnapshot',
] as const;

export type FinancialDatasetsOperationId =
	(typeof FINANCIALDATASETS_OPERATION_IDS)[number];

export type FinancialDatasetsActivistOwnershipResponse = {
	activist_owners?: Array<FinancialDatasetsBeneficialOwner> | null;
	/** Absolute URL of the next page of results. Present only when more results remain; request it as-is to continue. Each page holds up to 10 records. */
	next_page_url?: string | null;
};

export type FinancialDatasetsAsReportedBalanceSheetsResponse = {
	balance_sheets?: Array<FinancialDatasetsAsReportedStatement> | null;
	/** Absolute URL of the next page of results. Present only when more results remain; request it as-is to continue. Each page holds up to 10 records. */
	next_page_url?: string | null;
};

export type FinancialDatasetsAsReportedCashFlowStatementsResponse = {
	cash_flow_statements?: Array<FinancialDatasetsAsReportedStatement> | null;
	/** Absolute URL of the next page of results. Present only when more results remain; request it as-is to continue. Each page holds up to 10 records. */
	next_page_url?: string | null;
};

export type FinancialDatasetsAsReportedFinancialsResponse = {
	financials?: Array<
		FinancialDatasetsSegmentMetadata & {
			/** As-reported income statement for this period. */
			income_statement?: {
				line_items?: Array<FinancialDatasetsAsReportedNode> | null;
			} | null;
			/** As-reported balance sheet for this period. */
			balance_sheet?: {
				line_items?: Array<FinancialDatasetsAsReportedNode> | null;
			} | null;
			/** As-reported cash flow statement for this period. */
			cash_flow_statement?: {
				line_items?: Array<FinancialDatasetsAsReportedNode> | null;
			} | null;
		}
	> | null;
	/** Absolute URL of the next page of results. Present only when more results remain; request it as-is to continue. Each page holds up to 10 records. */
	next_page_url?: string | null;
};

export type FinancialDatasetsAsReportedIncomeStatementsResponse = {
	income_statements?: Array<FinancialDatasetsAsReportedStatement> | null;
	/** Absolute URL of the next page of results. Present only when more results remain; request it as-is to continue. Each page holds up to 10 records. */
	next_page_url?: string | null;
};

/** A node in the as-reported financial statement tree. Recursively nested via `children`. */
export type FinancialDatasetsAsReportedNode = {
	/** The label as printed on the face of the filing. */
	label?: string | null;
	/** The canonical taxonomy label for the underlying concept. */
	full_label?: string | null;
	/** The numeric value as reported. Null for section headers and subtotals with no direct value. */
	value?: number | null;
	/** Nested line items beneath this row. */
	children?: Array<FinancialDatasetsAsReportedNode> | null;
};

/** An as-reported financial statement for a single reporting period. */
export type FinancialDatasetsAsReportedStatement =
	FinancialDatasetsSegmentMetadata & {
		/** The as-filed line item tree. */
		line_items?: Array<FinancialDatasetsAsReportedNode> | null;
	};

export type FinancialDatasetsBalanceSheet = {
	/** The ticker symbol. */
	ticker?: string | null;
	/** The reporting period of the balance sheet. */
	report_period?: string | null;
	/** The fiscal period of the balance sheet. */
	fiscal_period?: string | null;
	/** The time period of the balance sheet. */
	period?: string | null;
	/** The currency in which the financial data is reported. */
	currency?: string | null;
	/** The SEC accession number of the filing. */
	accession_number?: string | null;
	/** The SEC form this row was sourced from (`10-K`, `10-Q/A`, `20-F`, `S-1`, ...). The exact form as filed, so amendments keep their `/A` suffix. Null when `period` is `ttm`: a trailing twelve month window can span multiple filings, so we don't attribute it to one. A `quarterly` row can carry `10-K`… */
	form_type?: string | null;
	/** URL to the SEC filing. */
	filing_url?: string | null;
	/** Calendar day SEC accepted the filing, in Eastern Time (the SEC's operating timezone). Calendar-day pair to `filing_datetime`. Null when no dated SEC filing is linked to the row. */
	filing_date?: string | null;
	/** Sub-day timestamp recording when SEC accepted the filing, in Eastern Time. Sourced from SEC's `acceptanceDateTime` field on the EDGAR submissions API. Pairs with `filing_date` (calendar-day precision of the same event). */
	filing_datetime?: string | null;
	/** The total assets of the company. */
	total_assets?: number | null;
	/** The current assets of the company. */
	current_assets?: number | null;
	/** The cash and equivalents of the company. */
	cash_and_equivalents?: number | null;
	/** The inventory of the company. */
	inventory?: number | null;
	/** The current investments of the company. */
	current_investments?: number | null;
	/** The trade and non-trade receivables of the company. */
	trade_and_non_trade_receivables?: number | null;
	/** The non-current assets of the company. */
	non_current_assets?: number | null;
	/** The property, plant, and equipment of the company. */
	property_plant_and_equipment?: number | null;
	/** The goodwill and intangible assets of the company. */
	goodwill_and_intangible_assets?: number | null;
	/** The investments of the company. */
	investments?: number | null;
	/** The non-current investments of the company. */
	non_current_investments?: number | null;
	/** The outstanding shares of the company. */
	outstanding_shares?: number | null;
	/** The tax assets of the company. */
	tax_assets?: number | null;
	/** The total liabilities of the company. */
	total_liabilities?: number | null;
	/** The current liabilities of the company. */
	current_liabilities?: number | null;
	/** The current debt of the company. */
	current_debt?: number | null;
	/** The trade and non-trade payables of the company. */
	trade_and_non_trade_payables?: number | null;
	/** The deferred revenue of the company. */
	deferred_revenue?: number | null;
	/** The deposit liabilities of the company. */
	deposit_liabilities?: number | null;
	/** The non-current liabilities of the company. */
	non_current_liabilities?: number | null;
	/** The non-current debt of the company. */
	non_current_debt?: number | null;
	/** The tax liabilities of the company. */
	tax_liabilities?: number | null;
	/** The shareholders' equity of the company. */
	shareholders_equity?: number | null;
	/** The retained earnings of the company. */
	retained_earnings?: number | null;
	/** The accumulated other comprehensive income of the company. */
	accumulated_other_comprehensive_income?: number | null;
	/** The total debt of the company. */
	total_debt?: number | null;
};

export type FinancialDatasetsBalanceSheetResponse = {
	balance_sheets?: Array<FinancialDatasetsBalanceSheet> | null;
	/** Absolute URL of the next page of results. Present only when more results remain; request it as-is to continue. Each page holds up to 10 records. */
	next_page_url?: string | null;
};

export type FinancialDatasetsBalanceSheetSegments =
	FinancialDatasetsSegmentMetadata & {
		/** Assets broken down by segment. */
		assets?: FinancialDatasetsSegmentCategory | null;
		/** Goodwill broken down by segment. */
		goodwill?: FinancialDatasetsSegmentCategory | null;
		/** Long-lived assets broken down by segment. */
		long_lived_assets?: FinancialDatasetsSegmentCategory | null;
	};

export type FinancialDatasetsBalanceSheetSegmentsResponse = {
	segmented_financials?: Array<FinancialDatasetsBalanceSheetSegments> | null;
	/** Absolute URL of the next page of results. Present only when more results remain; request it as-is to continue. Each page holds up to 10 records. */
	next_page_url?: string | null;
};

export type FinancialDatasetsBeneficialOwner = {
	/** The ticker symbol of the subject company. Null when the issuer has no listed ticker. */
	ticker?: string | null;
	/** The name of the subject company, as written on the filing. */
	issuer_name?: string | null;
	/** The SEC CIK of the subject company. */
	issuer_cik?: string | null;
	/** The CUSIP (or ISIN, for some foreign issuers) of the security, as written on the filing. */
	issuer_cusip?: string | null;
	/** The class of securities the stake is reported against (e.g. 'Common Stock'). percent_of_class is relative to this class. */
	security_class_title?: string | null;
	/** The SEC CIK of the filer. All rows of one filing share it; use it with the filer_cik query parameter to follow a filer across companies. */
	filer_cik?: string | null;
	/** The reporting person named on this row of the cover page. Joint filings list several reporting persons. */
	reporting_person_name?: string | null;
	/** The SEC CIK of the reporting person, when provided. */
	reporting_person_cik?: string | null;
	/** The cover-page reporting-person type code (e.g. IN for individual, CO for corporation, PN for partnership). */
	type_of_reporting_person?: string | null;
	/** The reporting person's citizenship or place of organization, as coded on the filing. */
	citizenship_or_place_of_organization?: string | null;
	/** The SEC form type: SCHEDULE 13D, SCHEDULE 13D/A, SCHEDULE 13G, or SCHEDULE 13G/A. */
	form_type?: string | null;
	/** The stake type: activist (Schedule 13D, intent to influence control) or passive (Schedule 13G). */
	type?: string | null;
	/** True when this filing amends an earlier one. */
	is_amendment?: boolean | null;
	/** The amendment number, when the filing states one. */
	amendment_number?: number | null;
	/** The date the filing was submitted to the SEC. */
	filing_date?: string | null;
	/** The date of the event that triggered the filing obligation. */
	event_date?: string | null;
	/** The SEC accession number of the filing. All reporting persons of one filing share it. */
	accession_number?: string | null;
	/** Shares over which the reporting person has sole voting power. */
	sole_voting_power?: number | null;
	/** Shares over which the reporting person shares voting power. */
	shared_voting_power?: number | null;
	/** Shares over which the reporting person has sole power to dispose. */
	sole_dispositive_power?: number | null;
	/** Shares over which the reporting person shares power to dispose. */
	shared_dispositive_power?: number | null;
	/** Total shares beneficially owned by the reporting person. */
	aggregate_amount_beneficially_owned?: number | null;
	/** The stake as a percent of the reported class of securities. */
	percent_of_class?: number | null;
	/** The stated purpose of the transaction (Schedule 13D item 4). Null for passive stakes. */
	purpose_of_transaction?: string | null;
	/** The rule the Schedule 13G was filed under (e.g. Rule 13d-1(b)). Null for activist stakes. */
	rule_filed_under?: string | null;
	/** True when this filing is the stake's most recent state; false on superseded filings returned with history=true. */
	is_latest?: boolean | null;
};

export type FinancialDatasetsBeneficialOwnershipResponse = {
	beneficial_owners?: Array<FinancialDatasetsBeneficialOwner> | null;
	/** Absolute URL of the next page of results. Present only when more results remain; request it as-is to continue. Each page holds up to 10 records. */
	next_page_url?: string | null;
};

export type FinancialDatasetsBeta = {
	/** Beta coefficient of stock monthly returns vs benchmark monthly returns. */
	value?: number | null;
	/** The requested ticker symbol. */
	ticker?: string | null;
	/** Benchmark ticker used for beta calculation. */
	benchmark?: string | null;
	/** Requested lookback window. */
	requested_lookback?: string | null;
	/** Interval used for returns alignment. */
	interval?: string | null;
	/** First aligned month-end date used. */
	start_date?: string | null;
	/** Last aligned month-end date used. */
	end_date?: string | null;
	/** Number of overlapping monthly observations used. */
	n_observations?: number | null;
	/** Coefficient of determination for the OLS fit. */
	r_squared?: number | null;
	/** Computation method used. */
	method?: string | null;
	/** Price type used to compute returns. */
	price_type?: string | null;
	/** Present when value is null due to insufficient or invalid input data. */
	reason?: string | null;
};

export type FinancialDatasetsBetaResponse = {
	beta?: FinancialDatasetsBeta | null;
};

export type FinancialDatasetsCashFlowStatement = {
	/** The ticker symbol. */
	ticker?: string | null;
	/** The reporting period of the cash flow statement. */
	report_period?: string | null;
	/** The fiscal period of the cash flow statement. */
	fiscal_period?: string | null;
	/** The time period of the cash flow statement. */
	period?: string | null;
	/** The currency in which the financial data is reported. */
	currency?: string | null;
	/** The SEC accession number of the filing. */
	accession_number?: string | null;
	/** The SEC form this row was sourced from (`10-K`, `10-Q/A`, `20-F`, `S-1`, ...). The exact form as filed, so amendments keep their `/A` suffix. Null when `period` is `ttm`: a trailing twelve month window can span multiple filings, so we don't attribute it to one. A `quarterly` row can carry `10-K`… */
	form_type?: string | null;
	/** URL to the SEC filing. */
	filing_url?: string | null;
	/** Calendar day SEC accepted the filing, in Eastern Time (the SEC's operating timezone). Calendar-day pair to `filing_datetime`. Null when no dated SEC filing is linked to the row. */
	filing_date?: string | null;
	/** Sub-day timestamp recording when SEC accepted the filing, in Eastern Time. Sourced from SEC's `acceptanceDateTime` field on the EDGAR submissions API. Pairs with `filing_date` (calendar-day precision of the same event). */
	filing_datetime?: string | null;
	/** The net income of the company. */
	net_income?: number | null;
	/** The depreciation and amortization of the company. */
	depreciation_and_amortization?: number | null;
	/** The share-based compensation of the company. */
	share_based_compensation?: number | null;
	/** The net cash flow from operations of the company. */
	net_cash_flow_from_operations?: number | null;
	/** The capital expenditure of the company. */
	capital_expenditure?: number | null;
	/** The business acquisitions and disposals of the company. */
	business_acquisitions_and_disposals?: number | null;
	/** The investment acquisitions and disposals of the company. */
	investment_acquisitions_and_disposals?: number | null;
	/** The net cash flow from investing of the company. */
	net_cash_flow_from_investing?: number | null;
	/** The issuance or repayment of debt securities of the company. */
	issuance_or_repayment_of_debt_securities?: number | null;
	/** The issuance or purchase of equity shares of the company. */
	issuance_or_purchase_of_equity_shares?: number | null;
	/** The dividends and other cash distributions of the company. */
	dividends_and_other_cash_distributions?: number | null;
	/** The net cash flow from financing of the company. */
	net_cash_flow_from_financing?: number | null;
	/** The change in cash and equivalents of the company. */
	change_in_cash_and_equivalents?: number | null;
	/** The effect of exchange rate changes of the company. */
	effect_of_exchange_rate_changes?: number | null;
	/** The ending cash balance of the company. */
	ending_cash_balance?: number | null;
	/** The free cash flow of the company. */
	free_cash_flow?: number | null;
};

export type FinancialDatasetsCashFlowStatementResponse = {
	cash_flow_statements?: Array<FinancialDatasetsCashFlowStatement> | null;
	/** Absolute URL of the next page of results. Present only when more results remain; request it as-is to continue. Each page holds up to 10 records. */
	next_page_url?: string | null;
};

export type FinancialDatasetsCashFlowStatementSegments =
	FinancialDatasetsSegmentMetadata & {
		/** Capital expenditure broken down by segment. */
		capital_expenditure?: FinancialDatasetsSegmentCategory | null;
	};

export type FinancialDatasetsCashFlowStatementSegmentsResponse = {
	segmented_financials?: Array<FinancialDatasetsCashFlowStatementSegments> | null;
	/** Absolute URL of the next page of results. Present only when more results remain; request it as-is to continue. Each page holds up to 10 records. */
	next_page_url?: string | null;
};

export type FinancialDatasetsCiksResponse = {
	/** The resource type identifier. */
	resource?: string | null;
	/** List of available CIK codes. */
	ciks?: Array<string> | null;
};

export type FinancialDatasetsCompanyFacts = {
	/** The ticker symbol of the company. */
	ticker?: string | null;
	/** The name of the company. */
	name?: string | null;
	/** The Central Index Key (CIK) of the company. */
	cik?: string | null;
	/** The industry of the company. */
	industry?: string | null;
	/** The sector of the company. */
	sector?: string | null;
	/** The exchange of the company. */
	exchange?: string | null;
	/** Whether the company is currently active. */
	is_active?: boolean | null;
	/** The location of the company. */
	location?: string | null;
	/** The URL of the company's SEC filings. */
	sec_filings_url?: string | null;
	/** The Standard Industrial Classification (SIC) code of the company. */
	sic_code?: string | null;
	/** The industry of the company based on the SIC code. */
	sic_industry?: string | null;
	/** The sector of the company based on the SIC code. */
	sic_sector?: string | null;
};

export type FinancialDatasetsCompanyFactsResponse = {
	company_facts?: FinancialDatasetsCompanyFacts | null;
};

/** The customer concentrations of one report. */
export type FinancialDatasetsCustomerConcentrations =
	FinancialDatasetsReportMetadata & {
		/** The tables, in the company's own order. */
		tables?: Array<FinancialDatasetsReportedTable> | null;
	};

export type FinancialDatasetsCustomerConcentrationsResponse = {
	customer_concentrations?: Array<FinancialDatasetsCustomerConcentrations> | null;
	/** Absolute URL of the next page of results. Present only when more results remain; request it as-is to continue. Each page holds up to 10 records. */
	next_page_url?: string | null;
};

/** The debt schedule of one report. */
export type FinancialDatasetsDebtSchedule = FinancialDatasetsReportMetadata & {
	/** The tables, in the company's own order. */
	tables?: Array<FinancialDatasetsReportedTable> | null;
};

export type FinancialDatasetsDebtSchedulesResponse = {
	debt_schedules?: Array<FinancialDatasetsDebtSchedule> | null;
	/** Absolute URL of the next page of results. Present only when more results remain; request it as-is to continue. Each page holds up to 10 records. */
	next_page_url?: string | null;
};

/** The deferred revenue and the revenue under contract of one report. */
export type FinancialDatasetsDeferredRevenue =
	FinancialDatasetsReportMetadata & {
		/** The tables, in the company's own order. */
		tables?: Array<FinancialDatasetsReportedTable> | null;
	};

export type FinancialDatasetsDeferredRevenueResponse = {
	deferred_revenue?: Array<FinancialDatasetsDeferredRevenue> | null;
	/** Absolute URL of the next page of results. Present only when more results remain; request it as-is to continue. Each page holds up to 10 records. */
	next_page_url?: string | null;
};

export type FinancialDatasetsEarningsRecord = {
	/** The requested ticker symbol. */
	ticker?: string | null;
	/** Report period this filing covers. */
	report_period?: string | null;
	/** Fiscal period label (e.g. 2026-Q1 or 2025-FY). */
	fiscal_period?: string | null;
	/** ISO currency code (e.g. USD). */
	currency?: string | null;
	/** The SEC form type backing this filing. */
	source_type?: string | null;
	/** Calendar day SEC accepted the filing, in Eastern Time (the SEC's operating timezone). Calendar-day pair to `filing_datetime`. */
	filing_date?: string | null;
	/** Sub-day timestamp recording when SEC accepted the filing, in Eastern Time. Sourced from SEC's `acceptanceDateTime` field on the EDGAR submissions API. Pairs with `filing_date` (calendar-day precision of the same event). */
	filing_datetime?: string | null;
	/** Market session at the moment SEC accepted the filing, evaluated in Eastern Time. PRE_MARKET = weekday 04:00–09:30 ET. DURING_MARKET = weekday 09:30–16:00 ET. AFTER_HOURS = weekday outside regular trading hours. WEEKEND = Saturday or Sunday. Null when filing_datetime is unavailable. */
	filing_window?: string | null;
	/** Curated, market-moving insights distilled from this filing. Each item has a pre-rendered `headline`, structured `details`, and an `importance` ranking. Returned only when at least one signal fires for this entry; field is omitted otherwise. Capped at 8 per entry, ordered HIGH → MEDIUM → LOW. */
	signals?: Array<FinancialDatasetsSignal> | null;
	/** URL to the SEC filing. */
	filing_url?: string | null;
	/** SEC accession number identifying the filing. */
	accession_number?: string | null;
	/** Quarterly figures from this filing. Returned only when available. */
	quarterly?: FinancialDatasetsEarningsTimeDimension | null;
	/** Annual figures from this filing. Returned only when available. */
	annual?: FinancialDatasetsEarningsTimeDimension | null;
};

export type FinancialDatasetsEarningsResponse = {
	/** Flat list of SEC filings for the ticker, sorted by (report_period DESC, filing_date ASC). When `limit=N`, up to N report_periods worth of filings are returned; entry count may exceed N when a recent period has both an 8-K and a 10-Q/10-K. */
	earnings?: Array<FinancialDatasetsEarningsRecord> | null;
	/** Absolute URL of the next page of results. Present only when more results remain; request it as-is to continue. Each page holds up to 10 records. */
	next_page_url?: string | null;
};

export type FinancialDatasetsEarningsTimeDimension = {
	revenue?: number | null;
	/** Percentage change in revenue versus the prior period as a decimal (e.g. 0.10 = +10%). Sequential in the quarterly payload, year-over-year in the annual payload. Returned only when calculable. */
	revenue_chg?: number | null;
	/** Year-over-year change in revenue versus the same fiscal quarter one year prior, as a decimal. Quarterly payload only. Returned only when calculable. */
	revenue_yoy_chg?: number | null;
	earnings_per_share?: number | null;
	/** Percentage change in EPS versus the prior period as a decimal. Sequential in the quarterly payload, year-over-year in the annual payload. Returned only when calculable. */
	earnings_per_share_chg?: number | null;
	/** Year-over-year change in EPS versus the same fiscal quarter one year prior, as a decimal. Quarterly payload only. Returned only when calculable. */
	earnings_per_share_yoy_chg?: number | null;
	gross_profit?: number | null;
	/** Percentage change in gross profit versus the prior period as a decimal. Sequential in the quarterly payload, year-over-year in the annual payload. Returned only when calculable. */
	gross_profit_chg?: number | null;
	/** Year-over-year change in gross profit versus the same fiscal quarter one year prior, as a decimal. Quarterly payload only. Returned only when calculable. */
	gross_profit_yoy_chg?: number | null;
	/** Gross margin as a decimal (gross_profit / revenue). Returned only when calculable. */
	gross_margin?: number | null;
	/** Absolute change in gross margin versus the prior period in basis points (e.g. 200.0 = margin expanded 200 bps). Returned only when calculable. */
	gross_margin_chg_bps?: number | null;
	/** Percentage change in gross margin versus the prior period as a decimal. Returned only when calculable. */
	gross_margin_chg_pct?: number | null;
	/** Year-over-year change in gross margin versus the same fiscal quarter one year prior, in basis points. Quarterly payload only. Returned only when calculable. */
	gross_margin_yoy_chg_bps?: number | null;
	/** Year-over-year percentage change in gross margin versus the same fiscal quarter one year prior, as a decimal. Quarterly payload only. Returned only when calculable. */
	gross_margin_yoy_chg_pct?: number | null;
	operating_income?: number | null;
	/** Percentage change in operating income versus the prior period as a decimal. Sequential in the quarterly payload, year-over-year in the annual payload. Returned only when calculable. */
	operating_income_chg?: number | null;
	/** Year-over-year change in operating income versus the same fiscal quarter one year prior, as a decimal. Quarterly payload only. Returned only when calculable. */
	operating_income_yoy_chg?: number | null;
	/** Operating margin as a decimal (operating_income / revenue). Returned only when calculable. */
	operating_margin?: number | null;
	/** Absolute change in operating margin versus the prior period in basis points. Returned only when calculable. */
	operating_margin_chg_bps?: number | null;
	/** Percentage change in operating margin versus the prior period as a decimal. Returned only when calculable. */
	operating_margin_chg_pct?: number | null;
	/** Year-over-year change in operating margin versus the same fiscal quarter one year prior, in basis points. Quarterly payload only. Returned only when calculable. */
	operating_margin_yoy_chg_bps?: number | null;
	/** Year-over-year percentage change in operating margin versus the same fiscal quarter one year prior, as a decimal. Quarterly payload only. Returned only when calculable. */
	operating_margin_yoy_chg_pct?: number | null;
	net_income?: number | null;
	/** Percentage change in net income versus the prior period as a decimal. Sequential in the quarterly payload, year-over-year in the annual payload. Returned only when calculable. */
	net_income_chg?: number | null;
	/** Year-over-year change in net income versus the same fiscal quarter one year prior, as a decimal. Quarterly payload only. Returned only when calculable. */
	net_income_yoy_chg?: number | null;
	/** Net margin as a decimal (net_income / revenue). Returned only when calculable. */
	net_margin?: number | null;
	/** Absolute change in net margin versus the prior period in basis points. Returned only when calculable. */
	net_margin_chg_bps?: number | null;
	/** Percentage change in net margin versus the prior period as a decimal. Returned only when calculable. */
	net_margin_chg_pct?: number | null;
	/** Year-over-year change in net margin versus the same fiscal quarter one year prior, in basis points. Quarterly payload only. Returned only when calculable. */
	net_margin_yoy_chg_bps?: number | null;
	/** Year-over-year percentage change in net margin versus the same fiscal quarter one year prior, as a decimal. Quarterly payload only. Returned only when calculable. */
	net_margin_yoy_chg_pct?: number | null;
	weighted_average_shares?: number | null;
	weighted_average_shares_diluted?: number | null;
	cash_and_equivalents?: number | null;
	change_in_cash_and_equivalents?: number | null;
	total_debt?: number | null;
	total_assets?: number | null;
	total_liabilities?: number | null;
	shareholders_equity?: number | null;
	net_cash_flow_from_operations?: number | null;
	/** Percentage change in net cash flow from operations versus the prior period as a decimal. Sequential in the quarterly payload, year-over-year in the annual payload. Returned only when calculable. */
	net_cash_flow_from_operations_chg?: number | null;
	/** Year-over-year change in net cash flow from operations versus the same fiscal quarter one year prior, as a decimal. Quarterly payload only. Returned only when calculable. */
	net_cash_flow_from_operations_yoy_chg?: number | null;
	net_cash_flow_from_investing?: number | null;
	/** Percentage change in net cash flow from investing versus the prior period as a decimal. Sequential in the quarterly payload, year-over-year in the annual payload. Returned only when calculable. */
	net_cash_flow_from_investing_chg?: number | null;
	/** Year-over-year change in net cash flow from investing versus the same fiscal quarter one year prior, as a decimal. Quarterly payload only. Returned only when calculable. */
	net_cash_flow_from_investing_yoy_chg?: number | null;
	net_cash_flow_from_financing?: number | null;
	/** Percentage change in net cash flow from financing versus the prior period as a decimal. Sequential in the quarterly payload, year-over-year in the annual payload. Returned only when calculable. */
	net_cash_flow_from_financing_chg?: number | null;
	/** Year-over-year change in net cash flow from financing versus the same fiscal quarter one year prior, as a decimal. Quarterly payload only. Returned only when calculable. */
	net_cash_flow_from_financing_yoy_chg?: number | null;
	capital_expenditure?: number | null;
	/** Percentage change in capital expenditure versus the prior period as a decimal. Sequential in the quarterly payload, year-over-year in the annual payload. Returned only when calculable. */
	capital_expenditure_chg?: number | null;
	/** Year-over-year change in capital expenditure versus the same fiscal quarter one year prior, as a decimal. Quarterly payload only. Returned only when calculable. */
	capital_expenditure_yoy_chg?: number | null;
	free_cash_flow?: number | null;
	/** Percentage change in free cash flow versus the prior period as a decimal. Sequential in the quarterly payload, year-over-year in the annual payload. Returned only when calculable. */
	free_cash_flow_chg?: number | null;
	/** Year-over-year change in free cash flow versus the same fiscal quarter one year prior, as a decimal. Quarterly payload only. Returned only when calculable. */
	free_cash_flow_yoy_chg?: number | null;
};

/** The equity investments of one report. */
export type FinancialDatasetsEquityInvestments =
	FinancialDatasetsReportMetadata & {
		/** The tables, in the company's own order. */
		tables?: Array<FinancialDatasetsReportedTable> | null;
	};

export type FinancialDatasetsEquityInvestmentsResponse = {
	equity_investments?: Array<FinancialDatasetsEquityInvestments> | null;
	/** Absolute URL of the next page of results. Present only when more results remain; request it as-is to continue. Each page holds up to 10 records. */
	next_page_url?: string | null;
};

export type FinancialDatasetsExhibit = {
	/** The exhibit number (e.g., '99.1'). */
	number?: string | null;
	/** The description of the exhibit. */
	description?: string | null;
	/** The URL to the exhibit document on the SEC website. */
	url?: string | null;
	/** The raw text content of the exhibit. Only included when 'include_exhibits' parameter is set to true. */
	text?: string | null;
};

export type FinancialDatasetsFiling = {
	/** The Central Index Key (CIK) of the company. */
	cik?: number | null;
	/** The accession number of the filing. */
	accession_number?: string | null;
	/** The type of the SEC filing (e.g., 10-Q, 8-K). */
	filing_type?: string | null;
	/** The date of the report. */
	report_date?: string | null;
	/** The date the filing was submitted to the SEC. */
	filing_date?: string | null;
	/** The ticker symbol. */
	ticker?: string | null;
	/** The URL of the SEC filing. */
	url?: string | null;
};

export type FinancialDatasetsFilingItem = {
	/** The item number. */
	number?: string | null;
	/** The item name. */
	name?: string | null;
	/** The item text. */
	text?: string | null;
	/** An array of exhibits linked to this item. Only present for 8-K filings when exhibits exist. */
	exhibits?: Array<FinancialDatasetsExhibit> | null;
};

export type FinancialDatasetsFilingItemsAccepted = {
	/** Always 'processing' on a 202 response. */
	status?: string | null;
	/** Identifier for this request; useful when contacting support. */
	request_id?: string | null;
	/** The URL to poll for the result. */
	result_url?: string | null;
	/** When the filing is expected to be ready. */
	estimated_ready_at?: string | null;
	/** The accession number of the filing being prepared. */
	accession_number?: string | null;
	/** Human-readable description of what to do next. */
	message?: string | null;
};

export type FinancialDatasetsFilingItemsRequestFailed = {
	/** The filing could not be prepared. Re-request GET /filings/items with your original parameters to try again. */
	status?: string | null;
	request_id?: string | null;
	accession_number?: string | null;
	/** Human-readable description of what to do next. */
	message?: string | null;
};

export type FinancialDatasetsFilingItemsRequestProcessing = {
	/** Milliseconds before polling again, when Retry-After is provided. */
	retryAfterMs?: number | null;
	/** The filing is still being prepared. Poll again after the Retry-After duration. */
	status?: string | null;
	request_id?: string | null;
	accession_number?: string | null;
	/** When the filing is expected to be ready. */
	estimated_ready_at?: string | null;
};

export type FinancialDatasetsFilingItemsResponse = {
	/** The resource type identifier. */
	resource?: string | null;
	/** The ticker symbol of the company. */
	ticker?: string | null;
	/** The Central Index Key (CIK) of the company. */
	cik?: string | null;
	/** The type of filing. */
	filing_type?: string | null;
	/** The accession number of the filing. */
	accession_number?: string | null;
	/** The year of the filing. */
	year?: number | null;
	/** The quarter of the filing. */
	quarter?: number | null;
	items?: Array<FinancialDatasetsFilingItem> | null;
};

export type FinancialDatasetsFilingsResponse = {
	filings?: Array<FinancialDatasetsFiling> | null;
	/** Absolute URL of the next page of results. Present only when more results remain; request it as-is to continue. Each page holds up to 10 records. */
	next_page_url?: string | null;
};

export type FinancialDatasetsFinancialMetricHistoryEntry = {
	/** The ticker symbol of the company. */
	ticker?: string | null;
	/** The reporting period of the financial metrics. */
	report_period?: string | null;
	/** The fiscal period of the financial metrics. */
	fiscal_period?: string | null;
	/** The time period of the financial metrics. */
	period?: string | null;
	/** The currency in which the financial data is reported. */
	currency?: string | null;
	/** The SEC accession number of the filing. */
	accession_number?: string | null;
	/** The SEC form this row was sourced from (`10-K`, `10-Q/A`, `20-F`, `S-1`, ...). The exact form as filed, so amendments keep their `/A` suffix. Null when `period` is `ttm`: a trailing twelve month window can span multiple filings, so we don't attribute it to one. A `quarterly` row can carry `10-K`… */
	form_type?: string | null;
	/** URL to the SEC filing. */
	filing_url?: string | null;
	/** Calendar day SEC accepted the filing, in Eastern Time (the SEC's operating timezone). Calendar-day pair to `filing_datetime`. Null when no dated SEC filing is linked to the row. */
	filing_date?: string | null;
	/** Sub-day timestamp recording when SEC accepted the filing, in Eastern Time. Sourced from SEC's `acceptanceDateTime` field on the EDGAR submissions API. Pairs with `filing_date` (calendar-day precision of the same event). */
	filing_datetime?: string | null;
	/** The total value of the company (market cap + debt - cash). */
	enterprise_value?: number | null;
	/** Price to earnings ratio. */
	price_to_earnings_ratio?: number | null;
	/** Price to book ratio. */
	price_to_book_ratio?: number | null;
	/** Price to sales ratio. */
	price_to_sales_ratio?: number | null;
	/** Enterprise value to EBITDA ratio. */
	enterprise_value_to_ebitda_ratio?: number | null;
	/** Enterprise value to revenue ratio. */
	enterprise_value_to_revenue_ratio?: number | null;
	/** Free cash flow yield. */
	free_cash_flow_yield?: number | null;
	/** Price to earnings growth ratio. */
	peg_ratio?: number | null;
	/** Gross profit as a percentage of revenue. */
	gross_margin?: number | null;
	/** Operating income as a percentage of revenue. */
	operating_margin?: number | null;
	/** Net income as a percentage of revenue. */
	net_margin?: number | null;
	/** Net income as a percentage of shareholders' equity. */
	return_on_equity?: number | null;
	/** Net income as a percentage of total assets. */
	return_on_assets?: number | null;
	/** Net operating profit after taxes as a percentage of invested capital. */
	return_on_invested_capital?: number | null;
	/** Revenue divided by average total assets. */
	asset_turnover?: number | null;
	/** Cost of goods sold divided by average inventory. */
	inventory_turnover?: number | null;
	/** Revenue divided by average accounts receivable. */
	receivables_turnover?: number | null;
	/** Average accounts receivable divided by revenue over the period. */
	days_sales_outstanding?: number | null;
	/** Inventory turnover + receivables turnover. */
	operating_cycle?: number | null;
	/** Revenue divided by average working capital. */
	working_capital_turnover?: number | null;
	/** Current assets divided by current liabilities. */
	current_ratio?: number | null;
	/** Quick assets divided by current liabilities. */
	quick_ratio?: number | null;
	/** Cash and cash equivalents divided by current liabilities. */
	cash_ratio?: number | null;
	/** Operating cash flow divided by current liabilities. */
	operating_cash_flow_ratio?: number | null;
	/** Total debt divided by shareholders' equity. */
	debt_to_equity?: number | null;
	/** Total debt divided by total assets. */
	debt_to_assets?: number | null;
	/** EBIT divided by interest expense. */
	interest_coverage?: number | null;
	/** Year-over-year growth in revenue. */
	revenue_growth?: number | null;
	/** Year-over-year growth in earnings. */
	earnings_growth?: number | null;
	/** Year-over-year growth in book value. */
	book_value_growth?: number | null;
	/** Growth in earnings per share over the period. */
	earnings_per_share_growth?: number | null;
	/** Growth in free cash flow over the period. */
	free_cash_flow_growth?: number | null;
	/** Growth in operating income over the period. */
	operating_income_growth?: number | null;
	/** Growth in EBITDA over the period. */
	ebitda_growth?: number | null;
	/** Dividends paid as a percentage of net income. */
	payout_ratio?: number | null;
	/** Net income divided by weighted average shares outstanding. */
	earnings_per_share?: number | null;
	/** Shareholders' equity divided by shares outstanding. */
	book_value_per_share?: number | null;
	/** Free cash flow divided by shares outstanding. */
	free_cash_flow_per_share?: number | null;
};

export type FinancialDatasetsFinancialMetricSnapshot = {
	/** The ticker symbol of the company. */
	ticker?: string | null;
	/** The currency in which the financial data is reported. */
	currency?: string | null;
	/** The total market capitalization (stock price × shares outstanding). */
	market_cap?: number | null;
	/** The total value of the company (market cap + debt - cash). */
	enterprise_value?: number | null;
	/** Price to earnings ratio. */
	price_to_earnings_ratio?: number | null;
	/** Price to book ratio. */
	price_to_book_ratio?: number | null;
	/** Price to sales ratio. */
	price_to_sales_ratio?: number | null;
	/** Enterprise value to EBITDA ratio. */
	enterprise_value_to_ebitda_ratio?: number | null;
	/** Enterprise value to revenue ratio. */
	enterprise_value_to_revenue_ratio?: number | null;
	/** Free cash flow yield. */
	free_cash_flow_yield?: number | null;
	/** Price to earnings growth ratio. */
	peg_ratio?: number | null;
	/** Gross profit as a percentage of revenue. */
	gross_margin?: number | null;
	/** Operating income as a percentage of revenue. */
	operating_margin?: number | null;
	/** Net income as a percentage of revenue. */
	net_margin?: number | null;
	/** Net income as a percentage of shareholders' equity. */
	return_on_equity?: number | null;
	/** Net income as a percentage of total assets. */
	return_on_assets?: number | null;
	/** Net operating profit after taxes as a percentage of invested capital. */
	return_on_invested_capital?: number | null;
	/** Revenue divided by average total assets. */
	asset_turnover?: number | null;
	/** Cost of goods sold divided by average inventory. */
	inventory_turnover?: number | null;
	/** Revenue divided by average accounts receivable. */
	receivables_turnover?: number | null;
	/** Average accounts receivable divided by revenue over the period. */
	days_sales_outstanding?: number | null;
	/** Inventory turnover + receivables turnover. */
	operating_cycle?: number | null;
	/** Revenue divided by average working capital. */
	working_capital_turnover?: number | null;
	/** Current assets divided by current liabilities. */
	current_ratio?: number | null;
	/** Quick assets divided by current liabilities. */
	quick_ratio?: number | null;
	/** Cash and cash equivalents divided by current liabilities. */
	cash_ratio?: number | null;
	/** Operating cash flow divided by current liabilities. */
	operating_cash_flow_ratio?: number | null;
	/** Total debt divided by shareholders' equity. */
	debt_to_equity?: number | null;
	/** Total debt divided by total assets. */
	debt_to_assets?: number | null;
	/** EBIT divided by interest expense. */
	interest_coverage?: number | null;
	/** Year-over-year growth in revenue. */
	revenue_growth?: number | null;
	/** Year-over-year growth in earnings. */
	earnings_growth?: number | null;
	/** Year-over-year growth in book value. */
	book_value_growth?: number | null;
	/** Growth in earnings per share over the period. */
	earnings_per_share_growth?: number | null;
	/** Growth in free cash flow over the period. */
	free_cash_flow_growth?: number | null;
	/** Growth in operating income over the period. */
	operating_income_growth?: number | null;
	/** Growth in EBITDA over the period. */
	ebitda_growth?: number | null;
	/** Dividends paid as a percentage of net income. */
	payout_ratio?: number | null;
	/** Net income divided by weighted average shares outstanding. */
	earnings_per_share?: number | null;
	/** Shareholders' equity divided by shares outstanding. */
	book_value_per_share?: number | null;
	/** Free cash flow divided by shares outstanding. */
	free_cash_flow_per_share?: number | null;
};

export type FinancialDatasetsFinancialMetricSnapshotResponse = {
	snapshot?: FinancialDatasetsFinancialMetricSnapshot | null;
};

export type FinancialDatasetsFinancialMetricsResponse = {
	financial_metrics?: Array<FinancialDatasetsFinancialMetricHistoryEntry> | null;
	/** Absolute URL of the next page of results. Present only when more results remain; request it as-is to continue. Each page holds up to 10 records. */
	next_page_url?: string | null;
};

export type FinancialDatasetsFinancialsResponse = {
	financials?: {
		income_statements?: Array<FinancialDatasetsIncomeStatement> | null;
		balance_sheets?: Array<FinancialDatasetsBalanceSheet> | null;
		cash_flow_statements?: Array<FinancialDatasetsCashFlowStatement> | null;
	} | null;
	/** Absolute URL of the next page of results. Present only when more results remain; request it as-is to continue. Each page holds up to 10 records. */
	next_page_url?: string | null;
};

export type FinancialDatasetsFinancialsScreenerResponse = {
	/** The companies that match every filter, sorted by ticker, or by order_by when given. */
	results?: Array<{
		[key: string]: FinancialDatasetsJsonValue | undefined;
		/** The ticker symbol of the company. */
		ticker?: string | null;
		/** The period end of the matched statement data. Companies whose latest period is more than 180 days before the screen date are left out. */
		report_period?: string | null;
		/** The currency of the monetary values. */
		currency?: string | null;
		/** With as_of only: the date the matched filing became public. Always on or before as_of. */
		filing_date?: string | null;
		/** GICS sector of the company. */
		sector?: string | null;
		/** GICS industry of the company. */
		industry?: string | null;
		/** With a chain filter only: the stock's tokens on the chains the filter names. */
		tokens?: Array<{
			/** The token's symbol, for example NVDAc. */
			symbol?: string | null;
			/** The company that issued the token, for example Coinbase. */
			issuer?: string | null;
			/** The blockchain the token is on, for example base. */
			chain?: string | null;
			/** The token's contract address. */
			address?: string | null;
			/** How many shares of the stock one token stands for. */
			shares_per_token?: number | null;
		}> | null;
	}> | null;
	/** With as_of only: the date the screen was run as of, echoed back. */
	as_of?: string | null;
	/** With as_of only: the earliest date a point-in-time screen can be run for. */
	coverage_start?: string | null;
};

export type FinancialDatasetsFinancialsSearchResponse = {
	search_results?: Array<{
		[key: string]: string | null | undefined;
		/** The ticker symbol of the company. */
		ticker?: string | null;
		/** The reporting period of the financial data. */
		report_period?: string | null;
		/** The time period of the financial data. */
		period?: string | null;
		/** The currency of the financial data. */
		currency?: string | null;
	}> | null;
};

/** A single constituent of a fund. Identifiers (`cusip`, `isin`, `name`) are included when available; `ticker` is null for securities without a US listing (e.g., many bonds and foreign holdings). */
export type FinancialDatasetsFundHolding = {
	/** Ticker of the held security, or null for securities without a US listing. */
	ticker?: string | null;
	/** Name of the held security. */
	name?: string | null;
	/** The position as a percent of the fund's net assets. */
	weight?: number | null;
	/** Position market value in USD. */
	market_value?: number | null;
	/** Number of shares or principal amount held. */
	shares?: number | null;
	/** Friendly instrument type: `equity`, `bond`, or `other`. */
	asset_class?: string | null;
};

/** One fund's position in the queried security. */
export type FinancialDatasetsFundPosition = {
	/** The fund's ticker. */
	ticker?: string | null;
	/** Fund name. */
	name?: string | null;
	/** The fund registrant's SEC CIK. */
	cik?: string | null;
	/** Fund asset class (e.g., `equity`, `bond`). */
	asset_class?: string | null;
	/** Reporting period of the fund's latest filing. */
	as_of?: string | null;
	/** Date the filing was submitted to the SEC. */
	filing_date?: string | null;
	/** The security as a percent of this fund's net assets. */
	weight?: number | null;
	/** The fund's position value in USD. */
	market_value?: number | null;
	/** Shares or principal amount the fund holds. */
	shares?: number | null;
};

export type FinancialDatasetsGDPObservation = {
	/** The series id, e.g. real_gdp_growth. */
	series?: string | null;
	/** The reference period in YYYY-MM-DD format: the first day of the quarter for quarterly series (2026-07-01 for the third quarter of 2026), the first day of the month for monthly series. Not the release date. */
	date?: string | null;
	/** The published figure in the series' units (percent, percentage points, billions of dollars at an annual rate), as of the latest estimate. Null when the period was not published. */
	value?: number | null;
	/** value minus the prior period's value (prior quarter or prior month), in the same units. Null when either period was not published. */
	change_prior?: number | null;
	/** value minus the value one year earlier (the same quarter or month a year back), in the same units. Null when either period was not published. */
	change_year?: number | null;
	/** change_year as a percent of the year-earlier value, rounded to one decimal. Null when either period was not published, and always null for series measured in percent or percentage points, whose change is stated in points in change_year. */
	change_year_pct?: number | null;
};

export type FinancialDatasetsGDPResponse = {
	gdp?: Array<FinancialDatasetsGDPObservation> | null;
	/** Absolute URL of the next page of results. Present only when more results remain; request it as-is to continue. Each page holds up to 10 records. */
	next_page_url?: string | null;
};

export type FinancialDatasetsGDPSeries = {
	/** The series id to pass as the series parameter. */
	series_id?: string | null;
	/** What the series measures. */
	title?: string | null;
	/** sa (seasonally adjusted). Every series in this dataset is seasonally adjusted. */
	seasonal_adjustment?: string | null;
	/** Units of value, e.g. Percent, Percentage points, Billions of dollars. */
	units?: string | null;
	/** quarterly or monthly. */
	frequency?: string | null;
	/** The first available period in YYYY-MM-DD format. */
	first_date?: string | null;
};

export type FinancialDatasetsGDPSeriesResponse = {
	/** Always gdp. */
	resource?: string | null;
	series?: Array<FinancialDatasetsGDPSeries> | null;
};

export type FinancialDatasetsGDPSnapshotResponse = {
	gdp?: Array<FinancialDatasetsGDPObservation> | null;
};

export type FinancialDatasetsGpuPricesObservation = {
	/** The GPU model: h100, h200, b200, or b300. */
	series?: string | null;
	/** The UTC day in YYYY-MM-DD format. The value is the newest print of that day; for today, the newest print at the last hourly refresh. */
	date?: string | null;
	/** The rental price in US dollars per GPU hour. */
	value?: number | null;
	/** The standard deviation of the providers' prices behind value, in US dollars per GPU hour. Null when not published for that day. */
	stability_band?: number | null;
	/** value minus the prior day's value, in US dollars per GPU hour. Null when the prior day has no value. */
	change_1d?: number | null;
	/** Percent change from the prior day, rounded to two decimals. Null when the prior day has no value. */
	change_1d_pct?: number | null;
	/** Percent change from 7 days earlier, rounded to two decimals. Null when that day has no value. */
	change_7d_pct?: number | null;
	/** Percent change from 30 days earlier, rounded to two decimals. Null when that day has no value. */
	change_30d_pct?: number | null;
	/** When this day's value was last refreshed, in UTC (ISO 8601). Today's value is refreshed hourly. */
	as_of?: string | null;
};

export type FinancialDatasetsGpuPricesResponse = {
	gpu_prices?: Array<FinancialDatasetsGpuPricesObservation> | null;
	/** The source credit to keep when displaying the data: the Computable GPU Index. */
	attribution?: string | null;
	/** Absolute URL of the next page of results. Present only when more results remain; request it as-is to continue. Each page holds up to 10 records. */
	next_page_url?: string | null;
};

export type FinancialDatasetsGpuPricesSeries = {
	/** The series id: h100, h200, b200, or b300. */
	series_id?: string | null;
	/** What the series measures. */
	title?: string | null;
	/** USD per GPU hour. */
	units?: string | null;
	/** daily. */
	frequency?: string | null;
	/** The first day with a stored value, in YYYY-MM-DD format; null when nothing is stored yet. */
	first_date?: string | null;
};

export type FinancialDatasetsGpuPricesSeriesResponse = {
	/** Always gpu_prices. */
	resource?: string | null;
	series?: Array<FinancialDatasetsGpuPricesSeries> | null;
	/** The source credit to keep when displaying the data: the Computable GPU Index. */
	attribution?: string | null;
};

export type FinancialDatasetsGpuPricesSnapshotResponse = {
	gpu_prices?: Array<FinancialDatasetsGpuPricesObservation> | null;
	/** The source credit to keep when displaying the data: the Computable GPU Index. */
	attribution?: string | null;
};

export type FinancialDatasetsIncomeStatement = {
	/** The ticker symbol. */
	ticker?: string | null;
	/** The reporting period of the income statement. */
	report_period?: string | null;
	/** The fiscal period of the income statement. */
	fiscal_period?: string | null;
	/** The time period of the income statement. */
	period?: string | null;
	/** The currency in which the financial data is reported. */
	currency?: string | null;
	/** The SEC accession number of the filing. */
	accession_number?: string | null;
	/** The SEC form this row was sourced from (`10-K`, `10-Q/A`, `20-F`, `S-1`, ...). The exact form as filed, so amendments keep their `/A` suffix. Null when `period` is `ttm`: a trailing twelve month window can span multiple filings, so we don't attribute it to one. A `quarterly` row can carry `10-K`… */
	form_type?: string | null;
	/** URL to the SEC filing. */
	filing_url?: string | null;
	/** Calendar day SEC accepted the filing, in Eastern Time (the SEC's operating timezone). Calendar-day pair to `filing_datetime`. Null when no dated SEC filing is linked to the row. */
	filing_date?: string | null;
	/** Sub-day timestamp recording when SEC accepted the filing, in Eastern Time. Sourced from SEC's `acceptanceDateTime` field on the EDGAR submissions API. Pairs with `filing_date` (calendar-day precision of the same event). */
	filing_datetime?: string | null;
	/** The total revenue of the company. */
	revenue?: number | null;
	/** The cost of revenue of the company. */
	cost_of_revenue?: number | null;
	/** The gross profit of the company. */
	gross_profit?: number | null;
	/** The operating expenses of the company. */
	operating_expense?: number | null;
	/** The selling, general, and administrative expenses of the company. */
	selling_general_and_administrative_expenses?: number | null;
	/** The research and development expenses of the company. */
	research_and_development?: number | null;
	/** The operating income of the company. */
	operating_income?: number | null;
	/** The interest expenses of the company. */
	interest_expense?: number | null;
	/** The earnings before interest and taxes of the company. */
	ebit?: number | null;
	/** The income tax expenses of the company. */
	income_tax_expense?: number | null;
	/** The net income from discontinued operations of the company. */
	net_income_discontinued_operations?: number | null;
	/** The net income from non-controlling interests of the company. */
	net_income_non_controlling_interests?: number | null;
	/** The net income of the company. */
	net_income?: number | null;
	/** The net income available to common stockholders of the company. */
	net_income_common_stock?: number | null;
	/** The impact of preferred dividends on the net income of the company. */
	preferred_dividends_impact?: number | null;
	/** The consolidated income of the company. */
	consolidated_income?: number | null;
	/** The earnings per share of the company. */
	earnings_per_share?: number | null;
	/** The diluted earnings per share of the company. */
	earnings_per_share_diluted?: number | null;
	/** The dividends per common share of the company. */
	dividends_per_common_share?: number | null;
	/** The weighted average shares of the company. */
	weighted_average_shares?: number | null;
	/** The diluted weighted average shares of the company. */
	weighted_average_shares_diluted?: number | null;
};

export type FinancialDatasetsIncomeStatementResponse = {
	income_statements?: Array<FinancialDatasetsIncomeStatement> | null;
	/** Absolute URL of the next page of results. Present only when more results remain; request it as-is to continue. Each page holds up to 10 records. */
	next_page_url?: string | null;
};

export type FinancialDatasetsIncomeStatementSegments =
	FinancialDatasetsSegmentMetadata & {
		/** Revenue broken down by product and/or segment. */
		revenue?: FinancialDatasetsSegmentCategory | null;
		/** Operating income broken down by segment. */
		operating_income?: FinancialDatasetsSegmentCategory | null;
		/** Depreciation broken down by segment. */
		depreciation?: FinancialDatasetsSegmentCategory | null;
	};

export type FinancialDatasetsIncomeStatementSegmentsResponse = {
	segmented_financials?: Array<FinancialDatasetsIncomeStatementSegments> | null;
	/** Absolute URL of the next page of results. Present only when more results remain; request it as-is to continue. Each page holds up to 10 records. */
	next_page_url?: string | null;
};

/** The income taxes of one report. */
export type FinancialDatasetsIncomeTaxes = FinancialDatasetsReportMetadata & {
	/** The tables, in the company's own order. */
	tables?: Array<FinancialDatasetsReportedTable> | null;
};

export type FinancialDatasetsIncomeTaxesResponse = {
	income_taxes?: Array<FinancialDatasetsIncomeTaxes> | null;
	/** Absolute URL of the next page of results. Present only when more results remain; request it as-is to continue. Each page holds up to 10 records. */
	next_page_url?: string | null;
};

/** Forward response (`?ticker=...`): a fund header plus its constituents, sorted by weight descending. */
export type FinancialDatasetsIndexFundHoldingsResponse = {
	next_page_url?: string | null;
	/** The fund ticker echoed back from the request. */
	ticker?: string | null;
	/** Fund header: identity, the as-of period, and coverage counts for the full fund (not the returned page). */
	fund?: {
		/** Fund name. */
		name?: string | null;
		/** The fund registrant's SEC CIK. */
		cik?: string | null;
		/** Fund asset class (e.g., `equity`, `bond`). */
		asset_class?: string | null;
		/** Reporting period of the filing the holdings are drawn from. */
		as_of?: string | null;
		/** Date the filing was submitted to the SEC. */
		filing_date?: string | null;
		/** Provenance of the holdings. */
		source?: string | null;
		/** The fund's total net assets in USD (the weight denominator). */
		total_net_assets?: number | null;
		/** Total number of holdings in the fund for this period. */
		total_holdings?: number | null;
		/** Number of holdings in this page. */
		returned?: number | null;
		/** The pagination offset echoed back from the request. */
		offset?: number | null;
	} | null;
	holdings?: Array<FinancialDatasetsFundHolding> | null;
};

/** Reverse response (`?holding=...`): a security header plus the funds whose latest filing holds it, sorted by weight descending. */
export type FinancialDatasetsIndexFundsForHoldingResponse = {
	next_page_url?: string | null;
	/** The held-security ticker echoed back from the request. */
	holding?: string | null;
	/** Security header: the queried security plus result counts. */
	security?: {
		/** The queried security ticker. */
		ticker?: string | null;
		/** Security name (null when no fund holds it). */
		name?: string | null;
		/** Total funds whose latest filing holds the security (not the returned page). */
		total_funds?: number | null;
		/** Number of funds in this page. */
		returned?: number | null;
		/** The pagination offset echoed back from the request. */
		offset?: number | null;
	} | null;
	funds?: Array<FinancialDatasetsFundPosition> | null;
};

export type FinancialDatasetsIndexFundsTickersResponse = {
	resource?: string | null;
	tickers?: Array<string> | null;
};

export type FinancialDatasetsInflationObservation = {
	/** The series id, e.g. cpi_all_sa or pce_core_sa. */
	series?: string | null;
	/** The reference month as its first day in YYYY-MM-DD format, e.g. 2026-08-01 for August 2026. Not the release date. */
	date?: string | null;
	/** The published index level (1982-84 = 100 for CPI series, 2017 = 100 for PCE series). Null when the month was not published. */
	value?: number | null;
	/** Percent change from the prior month, rounded to one decimal. Null when either month was not published. */
	change_1m_pct?: number | null;
	/** Percent change from the same month a year earlier, rounded to one decimal. Null when either month was not published. For cpi_all_nsa this is the headline inflation rate; for pce_core_sa it is the Federal Reserve's preferred measure. */
	change_12m_pct?: number | null;
};

export type FinancialDatasetsInflationResponse = {
	inflation?: Array<FinancialDatasetsInflationObservation> | null;
	/** Absolute URL of the next page of results. Present only when more results remain; request it as-is to continue. Each page holds up to 10 records. */
	next_page_url?: string | null;
};

export type FinancialDatasetsInflationSeries = {
	/** The series id to pass as the series parameter. */
	series_id?: string | null;
	/** What the series measures. */
	title?: string | null;
	/** sa (seasonally adjusted) or nsa (not seasonally adjusted). */
	seasonal_adjustment?: string | null;
	/** Units of value: Index 1982-84=100 for CPI series, Index 2017=100 for PCE series. */
	units?: string | null;
	/** monthly. */
	frequency?: string | null;
	/** The first available month in YYYY-MM-DD format. */
	first_date?: string | null;
};

export type FinancialDatasetsInflationSeriesResponse = {
	/** Always inflation. */
	resource?: string | null;
	series?: Array<FinancialDatasetsInflationSeries> | null;
};

export type FinancialDatasetsInflationSnapshotResponse = {
	inflation?: Array<FinancialDatasetsInflationObservation> | null;
};

export type FinancialDatasetsInsiderOwnership = {
	/** The ticker symbol of the company. */
	ticker?: string | null;
	/** The name of the issuing company. */
	issuer?: string | null;
	/** The name of the insider. */
	name?: string | null;
	/** The title of the insider. */
	title?: string | null;
	/** Whether the insider is a board director. */
	is_board_director?: boolean | null;
	/** Whether the insider is an officer of the company. */
	is_officer?: boolean | null;
	/** Whether the insider owns 10% or more of the company. */
	is_ten_percent_owner?: boolean | null;
	/** The SEC form type: 3 (initial ownership statement) or 5 (annual statement), or their amendments 3/A, 5/A. */
	form_type?: string | null;
	/** The date the filing was accepted by the SEC. */
	filing_date?: string | null;
	/** The date the position is stated as of. */
	as_of_date?: string | null;
	/** The SEC accession number of the filing. All holdings of one filing share it. */
	accession_number?: string | null;
	/** Whether the position is a common holding or a derivative (option, RSU, etc.). Derivative-only fields are null on common holdings. */
	holding_type?: string | null;
	/** The title of the held security. */
	security_title?: string | null;
	/** The number of shares (or units) beneficially owned. */
	shares_owned?: number | null;
	/** D when held directly, I when held indirectly. */
	direct_or_indirect?: string | null;
	/** For indirect holdings, the ownership vehicle (e.g. a trust or LLC). */
	nature_of_ownership?: string | null;
	/** Derivative only: the conversion or exercise price. */
	conversion_or_exercise_price?: number | null;
	/** Derivative only: the date the security is first exercisable. */
	exercise_date?: string | null;
	/** Derivative only: the expiration date. */
	expiration_date?: string | null;
	/** Derivative only: the title of the underlying security. */
	underlying_security_title?: string | null;
	/** Derivative only: the number of underlying shares. */
	underlying_security_shares?: number | null;
};

export type FinancialDatasetsInsiderOwnershipResponse = {
	insider_ownership?: Array<FinancialDatasetsInsiderOwnership> | null;
	/** Absolute URL of the next page of results. Present only when more results remain; request it as-is to continue. Each page holds up to 10 records. */
	next_page_url?: string | null;
};

export type FinancialDatasetsInsiderSaleNotice = {
	/** The ticker you asked for. With no ticker filter, the company's main ticker. */
	ticker?: string | null;
	/** The company whose stock is to be sold, as filed. */
	issuer?: string | null;
	/** The seller's name, as filed. */
	name?: string | null;
	/** The seller's relationships to the company (e.g., Officer, Director), as filed. */
	relationships?: Array<string> | null;
	/** 144 for a notice, 144/A for a corrected notice. */
	form_type?: string | null;
	/** The date the SEC received the notice. */
	filing_date?: string | null;
	/** The date the seller signed the notice. */
	notice_date?: string | null;
	/** The SEC's unique id for this filing. */
	accession_number?: string | null;
	/** On a corrected notice (144/A), the accession number of the notice it replaces. Null on a first notice. */
	replaces_accession_number?: string | null;
	/** One entry per class of stock to sell. */
	securities?: Array<{
		/** The class of stock, as filed (e.g., Common). */
		security_title?: string | null;
		/** The number of shares the seller may sell. */
		shares_to_sell?: number | null;
		/** The market value of those shares, as the seller stated it. */
		market_value?: number | null;
		/** The company's shares outstanding, as the seller stated them. */
		shares_outstanding?: number | null;
		/** The approximate date of the sale. */
		approximate_sale_date?: string | null;
		/** The exchange the shares are to be sold on. */
		exchange?: string | null;
		/** The broker or market maker that handles the sale. */
		broker?: string | null;
	}> | null;
	/** How and when the seller got the shares to sell. */
	acquisitions?: Array<{
		/** The class of stock, as filed. */
		security_title?: string | null;
		/** The date the seller acquired the shares. */
		acquired_date?: string | null;
		/** How the seller acquired the shares, as filed (e.g., Restricted Stock Units). */
		nature_of_acquisition?: string | null;
		/** Who the seller acquired the shares from (e.g., Issuer). */
		acquired_from?: string | null;
		/** True when the seller received the shares as a gift. */
		is_gift?: boolean | null;
		/** For a gift, the date the donor acquired the shares. */
		donor_acquired_date?: string | null;
		/** The number of shares acquired. */
		shares?: number | null;
		/** The date the seller paid for the shares. */
		payment_date?: string | null;
		/** How the seller paid for the shares, as filed. */
		nature_of_payment?: string | null;
	}> | null;
	/** The seller's sales of the company's stock in the three months before the notice. Empty when the seller reports none. */
	sales_past_3_months?: Array<{
		/** The seller of that sale, as filed. It can be a trust or another account of the seller. */
		name?: string | null;
		/** The class of stock, as filed. */
		security_title?: string | null;
		/** The date of the sale. */
		sale_date?: string | null;
		/** The number of shares sold. */
		shares?: number | null;
		/** The gross proceeds of the sale, in dollars. */
		gross_proceeds?: number | null;
	}> | null;
	/** The date the seller adopted the Rule 10b5-1 trading plan that the sale falls under. Empty when the notice names no plan. */
	plan_adoption_dates?: Array<string> | null;
	/** The seller's free text. On a corrected notice it often says what changed. */
	remarks?: string | null;
	/** The notice on SEC EDGAR. */
	filing_url?: string | null;
};

export type FinancialDatasetsInsiderSaleNoticesResponse = {
	sale_notices?: Array<FinancialDatasetsInsiderSaleNotice> | null;
	/** Absolute URL of the next page of results. Present only when more results remain; request it as-is to continue. Each page holds up to 10 records. */
	next_page_url?: string | null;
};

export type FinancialDatasetsInsiderTrade = {
	/** The ticker symbol of the company. */
	ticker?: string | null;
	/** The name of the issuing company. */
	issuer?: string | null;
	/** The name of the insider. */
	name?: string | null;
	/** The title of the insider. */
	title?: string | null;
	/** Whether the insider is a board director. */
	is_board_director?: boolean | null;
	/** The SEC form type: 4 (trade report) or 5 (annual statement), or their amendments 4/A, 5/A. */
	form_type?: string | null;
	/** The date the filing was accepted by the SEC. */
	filing_date?: string | null;
	/** The reporting period declared on the filing. For Form 4 this is the date of the earliest transaction reported, and it may be earlier than the filing_date. */
	report_period?: string | null;
	/** The date of the transaction. */
	transaction_date?: string | null;
	/** The SEC Form 4 transaction code (for example, `P` for open market purchase, `S` for open market sale, `M` for exercise of derivative securities, `F` for shares withheld to cover taxes, `G` for gift). Distinguishes the individual legs of a multi-part filing. */
	transaction_code?: string | null;
	/** A human-readable description of the transaction, derived from the transaction_code. */
	transaction_type?: string | null;
	/** The number of shares involved in the transaction. */
	transaction_shares?: number | null;
	/** The price per share in the transaction. */
	transaction_price_per_share?: number | null;
	/** The total value of the transaction. */
	transaction_value?: number | null;
	/** The number of shares owned before the transaction. */
	shares_owned_before_transaction?: number | null;
	/** The number of shares owned after the transaction. */
	shares_owned_after_transaction?: number | null;
	/** The title of the security involved in the transaction. */
	security_title?: string | null;
};

export type FinancialDatasetsInsiderTradesResponse = {
	insider_trades?: Array<FinancialDatasetsInsiderTrade> | null;
	/** Absolute URL of the next page of results. Present only when more results remain; request it as-is to continue. Each page holds up to 10 records. */
	next_page_url?: string | null;
};

/** A single position from a 13F filing. When the filer split voting authority across multiple subsidiary managers, the top-level fields aggregate shares and value across the splits and the underlying rows appear in `subsidiaries`. */
export type FinancialDatasetsInstitutionalHolding = {
	/** The ticker symbol of the held security. May be null if the CUSIP could not be resolved. */
	ticker?: string | null;
	/** Issuer name as reported on the 13F. */
	name_of_issuer?: string | null;
	/** The reporting period (quarter end) of the filing. */
	report_period?: string | null;
	/** The date the filing was submitted to the SEC. */
	filing_date?: string | null;
	/** The 13F form type (original `13F-HR` or amendment `13F-HR/A`). */
	form_type?: string | null;
	/** The SEC accession number for this filing. */
	accession_number?: string | null;
	/** Security class as reported (e.g., `COM`, `COM CL A`, `PREF`). */
	title_of_class?: string | null;
	/** Set to `Put` or `Call` for option positions; `null` for the underlying equity. */
	put_call?: string | null;
	/** Number of shares (or principal amount) held. */
	shares?: number | null;
	/** Position market value in USD as reported on the 13F. */
	value_usd?: number | null;
	/** Per-share price implied by the reported value and shares (the 13F equivalent of Dataroma's `Reported Price`). May be null when our price lookup is unavailable for this CUSIP. */
	reported_price?: number | null;
	/** Present only in ticker-mode responses. The 10-digit SEC CIK of the filer. */
	filer_cik?: string | null;
	/** Present only in ticker-mode responses. The filer's name. */
	filer_name?: string | null;
	/** Present only when the position aggregates multiple SEC information-table rows (voting authority splits). Omitted for single-row positions. */
	subsidiaries?: Array<FinancialDatasetsInstitutionalHoldingSubsidiary> | null;
};

/** One SEC information-table row underlying a position (voting-authority split). */
export type FinancialDatasetsInstitutionalHoldingSubsidiary = {
	/** Zero-indexed row number from the SEC information table. */
	row_num?: number | null;
	shares?: number | null;
	value_usd?: number | null;
	/** `SH` for shares; `PRN` for principal amount (debt-like instruments). */
	shares_principal_amount_type?: string | null;
	/** SEC investment-discretion code. */
	investment_discretion?: string | null;
	voting_authority_sole?: number | null;
	voting_authority_shared?: number | null;
	voting_authority_none?: number | null;
	/** SEC `OtherManagers` identifiers indicating which subsidiary manager reported this row. */
	other_managers?: Array<string> | null;
};

export type FinancialDatasetsInstitutionalHoldingsInvestorsResponse = {
	resource?: string | null;
	investors?: Array<FinancialDatasetsInstitutionalInvestor> | null;
};

/** Envelope keyed by `ticker` (ticker mode) or `filer_cik` (filer mode), with the position list under `institutional_holdings`. */
export type FinancialDatasetsInstitutionalHoldingsResponse = {
	/** Echoed back when the request used `?ticker=...` mode. */
	ticker?: string | null;
	/** Echoed back when the request used `?filer_cik=...` mode. */
	filer_cik?: string | null;
	institutional_holdings?: Array<FinancialDatasetsInstitutionalHolding> | null;
	/** Absolute URL of the next page of results. Present only when more results remain; request it as-is to continue. Each page holds up to 10 records. */
	next_page_url?: string | null;
};

export type FinancialDatasetsInstitutionalHoldingsTickersResponse = {
	resource?: string | null;
	tickers?: Array<string> | null;
};

export type FinancialDatasetsInstitutionalInvestor = {
	/** The 10-digit zero-padded SEC CIK of the institutional filer. */
	cik?: string | null;
	/** The filer's name as reported on its most recent 13F filing. */
	name?: string | null;
};

export type FinancialDatasetsInterestRate = {
	/** The symbol of the central bank. */
	bank?: string | null;
	/** The name of the central bank. */
	name?: string | null;
	/** The policy rate in percent on that day. For the Federal Reserve, the midpoint of the target range. */
	rate?: number | null;
	/** The calendar day the rate is in effect, in YYYY-MM-DD format. */
	date?: string | null;
};

export type FinancialDatasetsInterestRatesResponse = {
	interest_rates?: Array<FinancialDatasetsInterestRate> | null;
	/** History only. Absolute URL of the next page of results. Present only when more rows remain; request it as-is to continue. Each page holds up to 10 rows. */
	next_page_url?: string | null;
};

/** The inventory of one report. */
export type FinancialDatasetsInventory = FinancialDatasetsReportMetadata & {
	/** The tables, in the company's own order. */
	tables?: Array<FinancialDatasetsReportedTable> | null;
};

export type FinancialDatasetsInventoryResponse = {
	inventory?: Array<FinancialDatasetsInventory> | null;
	/** Absolute URL of the next page of results. Present only when more results remain; request it as-is to continue. Each page holds up to 10 records. */
	next_page_url?: string | null;
};

/** The investment securities of one report. */
export type FinancialDatasetsInvestmentSecurities =
	FinancialDatasetsReportMetadata & {
		/** The tables, in the company's own order. */
		tables?: Array<FinancialDatasetsReportedTable> | null;
	};

export type FinancialDatasetsInvestmentSecuritiesResponse = {
	investment_securities?: Array<FinancialDatasetsInvestmentSecurities> | null;
	/** Absolute URL of the next page of results. Present only when more results remain; request it as-is to continue. Each page holds up to 10 records. */
	next_page_url?: string | null;
};

export type FinancialDatasetsIpo = {
	/** The unique SEC accession number of the filing. */
	accession_number?: string | null;
	/** The SEC Central Index Key of the filer, zero-padded to 10 digits. */
	cik?: string | null;
	/** The SEC form type: S-1 or F-1 (initial registration statement, domestic or foreign), S-1/A or F-1/A (amendment), 424B4 or 424B1 (final prospectus). */
	form_type?: string | null;
	/** The name of the filing company. */
	company_name?: string | null;
	/** The date the filing was submitted to the SEC. */
	filing_date?: string | null;
	/** The exact timestamp the SEC accepted the filing. */
	accepted_datetime?: string | null;
	/** The URL of the filing on SEC EDGAR. */
	filing_url?: string | null;
	/** The filing classification: ipo (a real operating company registering to list on an exchange), shell_company, spac, resale, or other. */
	classification?: string | null;
	/** Whether the filing is a real operating company going public: an underwritten primary offering with an exchange listing. */
	is_ipo_grade?: boolean | null;
	/** The proposed ticker symbol from the filing's cover page, or a placeholder made from the company's name when the cover states no symbol (see is_ticker_placeholder). */
	ticker?: string | null;
	/** Present, and true, only when ticker is a placeholder made from the company's name because the filing's cover stated no symbol. Absent on every other item. */
	is_ticker_placeholder?: boolean | null;
	/** The exchange the company intends to list on. */
	exchange?: string | null;
	/** The expected offering price per share from the cover page, when a single price is stated. */
	expected_offering_price?: number | null;
	/** The low end of the expected offering price range, when a range is stated. */
	price_range_low?: number | null;
	/** The high end of the expected offering price range, when a range is stated. */
	price_range_high?: number | null;
	/** Whether the filing contains financial statements. */
	has_financial_statements?: boolean | null;
	/** Whether the cover page states an offering price or price range. */
	has_price_on_cover?: boolean | null;
	/** The processing state of the filing. A filing appears on the feed as soon as it is classified; financials are populated when status is COMPLETED. */
	status?: string | null;
	/** The full pre-IPO financial statements extracted from the prospectus, in the same shape as the /financials endpoints. Null unless status is COMPLETED. */
	financials?: {
		income_statements?: Array<FinancialDatasetsIncomeStatement> | null;
		balance_sheets?: Array<FinancialDatasetsBalanceSheet> | null;
		cash_flow_statements?: Array<FinancialDatasetsCashFlowStatement> | null;
	} | null;
};

export type FinancialDatasetsIposResponse = {
	ipos?: Array<FinancialDatasetsIpo> | null;
	/** Absolute URL of the next page of results. Present only when more results remain; request it as-is to continue. Each page holds up to 10 records. */
	next_page_url?: string | null;
};

export type FinancialDatasetsKPIGuidanceItem = {
	ticker?: string | null;
	metric_name?: string | null;
	value?: number | null;
	unit?: string | null;
	period?: string | null;
	period_type?: string | null;
	segment?: string | null;
	/** Low end of guidance range. */
	low?: number | null;
	/** High end of guidance range. */
	high?: number | null;
	/** Single-point guidance when no range is given. */
	point_estimate?: number | null;
	/** Prior guidance value for revisions. */
	prior_value?: number | null;
	/** Original guidance text from the filing. */
	raw_text?: string | null;
	/** Direction: raised, lowered, maintained, initiated, withdrawn. */
	change_direction?: string | null;
	source_text?: string | null;
	source_url?: string | null;
};

export type FinancialDatasetsKPIGuidanceResponse = {
	kpi_guidance?: Array<FinancialDatasetsKPIGuidanceItem> | null;
	/** Absolute URL of the next page of results. Present only when more results remain; request it as-is to continue. Each page holds up to 10 records. */
	next_page_url?: string | null;
};

export type FinancialDatasetsKPIMetric = {
	/** Stock ticker symbol. */
	ticker?: string | null;
	/** Canonical metric name. */
	metric_name?: string | null;
	/** Extracted numeric value. */
	value?: number | null;
	/** Unit of measure (e.g., %, cents, dollars, miles, count). */
	unit?: string | null;
	/** Reporting period (e.g., Q4 2025, FY 2025, or a date like 2025-04-30 for non-standard fiscal years). */
	period?: string | null;
	/** Whether this is a quarterly or annual figure. */
	period_type?: string | null;
	/** Business segment, geography, or sub-category. Only present when the metric is reported for a sub-unit rather than the consolidated entity. */
	segment?: string | null;
	/** Year-over-year comparison value from the prior period. */
	yoy_value?: number | null;
	/** Year-over-year percentage change. */
	yoy_change_pct?: number | null;
	/** The source text span from the filing where this value was found. */
	source_text?: string | null;
	/** Direct link to the SEC filing. When available, includes a text fragment that highlights the source in the browser. */
	source_url?: string | null;
};

export type FinancialDatasetsKPIMetricsResponse = {
	kpi_metrics?: Array<FinancialDatasetsKPIMetric> | null;
	/** Absolute URL of the next page of results. Present only when more results remain; request it as-is to continue. Each page holds up to 10 records. */
	next_page_url?: string | null;
};

export type FinancialDatasetsKPINonGAAPMetric = {
	ticker?: string | null;
	metric_name?: string | null;
	value?: number | null;
	unit?: string | null;
	period?: string | null;
	period_type?: string | null;
	/** The GAAP line item this metric adjusts. */
	gaap_equivalent?: string | null;
	/** Description of adjustments made. */
	key_adjustments?: string | null;
	source_text?: string | null;
	source_url?: string | null;
};

export type FinancialDatasetsKPINonGAAPResponse = {
	kpi_non_gaap?: Array<FinancialDatasetsKPINonGAAPMetric> | null;
	/** Absolute URL of the next page of results. Present only when more results remain; request it as-is to continue. Each page holds up to 10 records. */
	next_page_url?: string | null;
};

export type FinancialDatasetsLaborObservation = {
	/** The series id, e.g. payrolls_sa. */
	series?: string | null;
	/** The reference period in YYYY-MM-DD format: the first day of the month for monthly series (2026-08-01 for August 2026), the week-ending Saturday for weekly series. Not the release date. */
	date?: string | null;
	/** The published figure in the series' units (thousands of persons, percent, dollars per hour, persons). Null when the period was not published. */
	value?: number | null;
	/** value minus the prior period's value (prior month or prior week), in the same units. Null when either period was not published. */
	change_prior?: number | null;
	/** value minus the value one year earlier (the same month a year back, or the week 52 weeks back), in the same units. Null when either period was not published. */
	change_year?: number | null;
	/** change_year as a percent of the year-earlier value, rounded to one decimal. Null when either period was not published, and always null for series measured in percent, whose change is stated in points in change_year. */
	change_year_pct?: number | null;
};

export type FinancialDatasetsLaborResponse = {
	labor?: Array<FinancialDatasetsLaborObservation> | null;
	/** Absolute URL of the next page of results. Present only when more results remain; request it as-is to continue. Each page holds up to 10 records. */
	next_page_url?: string | null;
};

export type FinancialDatasetsLaborSeries = {
	/** The series id to pass as the series parameter. */
	series_id?: string | null;
	/** What the series measures. */
	title?: string | null;
	/** sa (seasonally adjusted) or nsa (not seasonally adjusted). */
	seasonal_adjustment?: string | null;
	/** Units of value, e.g. Thousands of persons, Percent, Dollars per hour, Persons. */
	units?: string | null;
	/** monthly or weekly. */
	frequency?: string | null;
	/** The first available period in YYYY-MM-DD format. */
	first_date?: string | null;
};

export type FinancialDatasetsLaborSeriesResponse = {
	/** Always labor. */
	resource?: string | null;
	series?: Array<FinancialDatasetsLaborSeries> | null;
};

export type FinancialDatasetsLaborSnapshotResponse = {
	labor?: Array<FinancialDatasetsLaborObservation> | null;
};

/** The leases of one report. */
export type FinancialDatasetsLeases = FinancialDatasetsReportMetadata & {
	/** The tables, in the company's own order. */
	tables?: Array<FinancialDatasetsReportedTable> | null;
};

export type FinancialDatasetsLeasesResponse = {
	leases?: Array<FinancialDatasetsLeases> | null;
	/** Absolute URL of the next page of results. Present only when more results remain; request it as-is to continue. Each page holds up to 10 records. */
	next_page_url?: string | null;
};

export type FinancialDatasetsListingsTickersResponse = {
	/** The resource type identifier. */
	resource?: string | null;
	/** One entry per listed ticker with data, across every market by default, or the market named by `market`. */
	listings?: Array<{
		ticker?: string | null;
		name?: string | null;
		/** The market the listing belongs to. */
		market?: string | null;
		/** The identifier a request can use for the company: its SEC Central Index Key for a US listing, its ISIN for a UK or French listing. Absent when the listing has none. */
		identifier?: string | null;
		/** What `identifier` holds. */
		identifier_type?: string | null;
		status?: string | null;
	}> | null;
	/** List of available ticker symbols: US listings by default, or the market named by `market`. */
	tickers?: Array<string> | null;
};

/** The mergers and acquisitions of one report. */
export type FinancialDatasetsMergersAndAcquisitions =
	FinancialDatasetsReportMetadata & {
		/** The purchase tables, then the sale tables, each side in the company's own order. */
		tables?: Array<FinancialDatasetsMergersAndAcquisitionsTable> | null;
	};

/** One reported line of a purchase or a sale. */
export type FinancialDatasetsMergersAndAcquisitionsLine =
	FinancialDatasetsReportedLine & {
		/** The day the company dates the number on (`YYYY-MM-DD`); for the price of a business, the day of the deal. Null for a number of the report's own period. */
		date?: string | null;
	};

export type FinancialDatasetsMergersAndAcquisitionsResponse = {
	mergers_and_acquisitions?: Array<FinancialDatasetsMergersAndAcquisitions> | null;
	/** Absolute URL of the next page of results. Present only when more results remain; request it as-is to continue. Each page holds up to 10 records. */
	next_page_url?: string | null;
};

/** One row of a table. It is usually one business the company bought or sold. It can also be a part of one deal, a group of businesses, or a segment. */
export type FinancialDatasetsMergersAndAcquisitionsRow = {
	/** The company's own words for the row. When the company names a row in two or more parts, the parts are joined with ` | `. */
	name?: string | null;
	/** The status of a sold business: `sold`, `held_for_sale` (the sale is not complete), or `spin_off` (given to the company's own shareholders as a separate company). Null on a bought business, and where the company states no status. */
	status?: string | null;
	/** The lines of the row. */
	line_items?: Array<FinancialDatasetsMergersAndAcquisitionsLine> | null;
};

/** One table, as the company presents it. */
export type FinancialDatasetsMergersAndAcquisitionsTable = {
	/** The company's own title of the table. */
	name?: string | null;
	/** The side of the table: `acquisition` for the businesses the company bought, `divestiture` for the businesses it sold, holds for sale, or spun off. */
	type?: string | null;
	/** The lines for the company as a whole. Empty for a table that holds rows only. */
	line_items?: Array<FinancialDatasetsMergersAndAcquisitionsLine> | null;
	/** The rows of the table. Empty for a table with no row. */
	rows?: Array<FinancialDatasetsMergersAndAcquisitionsRow> | null;
};

export type FinancialDatasetsNews = {
	/** The ticker symbol. */
	ticker?: string | null;
	/** The title of the news article. */
	title?: string | null;
	/** The source of the news article. */
	source?: string | null;
	/** The date the news article was published. */
	date?: string | null;
	/** The URL of the news article. */
	url?: string | null;
};

export type FinancialDatasetsNewsResponse = {
	news?: Array<FinancialDatasetsNews> | null;
	/** Absolute URL of the next page of results. Present only when more results remain; request it as-is to continue. Each page holds up to 10 records. */
	next_page_url?: string | null;
};

export type FinancialDatasetsPoliticianTrade = {
	/** The member's name as filed. */
	name?: string | null;
	/** The chamber of Congress: house or senate. */
	chamber?: string | null;
	/** The member's two-letter state code. */
	state?: string | null;
	/** The member's congressional district (House only). */
	district?: string | null;
	/** Whose account made the trade. */
	owner?: string | null;
	/** The ticker as the member reported it, or null when the member did not report one. */
	ticker?: string | null;
	/** The asset as the member described it. */
	asset_name?: string | null;
	/** The type of asset as filed (for example, 'Stocks (including ADRs)'). */
	asset_type?: string | null;
	/** The type of trade. */
	transaction_type?: string | null;
	/** For a sale: partial when the report marks it as partial, full when it marks it as full, null when the report does not say. */
	sale_type?: string | null;
	/** The date of the trade. */
	transaction_date?: string | null;
	/** The date the member was notified of the trade. */
	notification_date?: string | null;
	/** The date the report was filed. A member has up to 45 days after the trade to report it. */
	filing_date?: string | null;
	/** The low end of the disclosed dollar range. Equal to amount_high when the member reported an exact amount. */
	amount_low?: number | null;
	/** The high end of the disclosed dollar range, or null for an open range such as 'Over $1,000,000'. */
	amount_high?: number | null;
	/** new for a first report of the trade, amended for a corrected row, deleted for a row the member withdrew. */
	filing_status?: string | null;
	/** The description the member added to the trade. */
	description?: string | null;
	/** The comment the member added to the trade. */
	comment?: string | null;
	/** The official report the trade comes from. */
	report_url?: string | null;
};

export type FinancialDatasetsPoliticianTradesResponse = {
	politician_trades?: Array<FinancialDatasetsPoliticianTrade> | null;
	/** Absolute URL of the next page of results. Present only when more results remain; request it as-is to continue. Each page holds up to 10 records. */
	next_page_url?: string | null;
};

export type FinancialDatasetsPrice = {
	/** The open price of the ticker in the given time period. */
	open?: number | null;
	/** The close price of the ticker in the given time period. */
	close?: number | null;
	/** The high price of the ticker in the given time period. */
	high?: number | null;
	/** The low price of the ticker in the given time period. */
	low?: number | null;
	/** The trading volume of the ticker in the given time period. */
	volume?: number | null;
	/** The human-readable time format of the price in UTC. */
	time?: string | null;
};

export type FinancialDatasetsPriceSnapshot = {
	/** The current price of the stock. */
	price?: number | null;
	/** The ticker symbol. */
	ticker?: string | null;
	/** The price change since the previous trading day's close. */
	day_change?: number | null;
	/** The percentage price change since the previous trading day's close. */
	day_change_percent?: number | null;
	/** The timestamp of the price snapshot in human-readable format in UTC. */
	time?: string | null;
	/** The timestamp of the price snapshot in milliseconds since epoch. */
	time_milliseconds?: number | null;
};

export type FinancialDatasetsPriceSnapshotMarketResponse = {
	snapshots?: Array<FinancialDatasetsPriceSnapshot> | null;
};

export type FinancialDatasetsPriceSnapshotResponse = {
	snapshot?: FinancialDatasetsPriceSnapshot | null;
};

export type FinancialDatasetsPricesResponse = {
	/** The ticker symbol. */
	ticker?: string | null;
	prices?: Array<FinancialDatasetsPrice> | null;
	/** Absolute URL of the next page of results. Present only when more results remain; request it as-is to continue. Each page holds up to 100 records. */
	next_page_url?: string | null;
};

/** The fields every item carries: the company, the report and the period. */
export type FinancialDatasetsReportMetadata = {
	/** The ticker symbol. */
	ticker?: string | null;
	/** The last day of the period the report covers. */
	report_period?: string | null;
	/** The fiscal period: `FY2025` for an annual report, `2025-Q3` for a quarter, `2025-6M` or `2025-9M` for the fiscal year so far. */
	fiscal_period?: string | null;
	/** The period that was asked for. */
	period?: string | null;
	/** The reporting currency (e.g., USD). */
	currency?: string | null;
	/** The accession number of the report. */
	accession_number?: string | null;
	/** A link to the report. */
	filing_url?: string | null;
};

/** One reported line. */
export type FinancialDatasetsReportedLine = {
	/** The company's own words for the line. */
	label?: string | null;
	/** The standard accounting name of the line, the same at every company. Null for a line the company defined itself. */
	standard_label?: string | null;
	/** The value as the company filed it: a number, a date string (`YYYY-MM-DD`) when `unit` is `date`, or a length of time (`P3Y` is 3 years) when `unit` is `duration`. */
	value?: (number | string) | null;
	/** The unit of the value: a currency code such as `USD`, `percent` (2.95% is 0.0295), `date`, `duration`, `shares`, `USD/shares` for a price or a fair value per share, `pure` for a plain number such as a ratio, or a unit the company defined itself. */
	unit?: string | null;
};

/** One row of a table. In a debt schedule it is usually one borrowing (a bond, a note, a loan, or a credit line). In stock-based compensation it is usually one kind of award or one stock plan. In share repurchases it is usually one repurchase program. In deferred revenue it is usually one time band… */
export type FinancialDatasetsReportedRow = {
	/** The company's own words for the row. When the company names a row in two or more parts, the parts are joined with ` | `. */
	name?: string | null;
	/** The lines of the row. */
	line_items?: Array<FinancialDatasetsReportedLine> | null;
};

/** One table, as the company presents it. */
export type FinancialDatasetsReportedTable = {
	/** The company's own title of the table. */
	name?: string | null;
	/** The lines for the company as a whole. Empty for a table that holds rows only. */
	line_items?: Array<FinancialDatasetsReportedLine> | null;
	/** The rows of the table. Empty for a table with no row. */
	rows?: Array<FinancialDatasetsReportedRow> | null;
};

export type FinancialDatasetsSegmentBreakdown = {
	/** The label for the segment (e.g., 'iPhone', 'Americas'). */
	label?: string | null;
	/** The value for the segment. */
	value?: number | null;
};

/** Segment breakdowns grouped by category. */
export type FinancialDatasetsSegmentCategory = {
	/** Breakdowns by product line. */
	product?: Array<FinancialDatasetsSegmentBreakdown> | null;
	/** Breakdowns by business or operating segment. */
	segment?: Array<FinancialDatasetsSegmentBreakdown> | null;
};

/** The segment costs of one report. */
export type FinancialDatasetsSegmentCosts = FinancialDatasetsReportMetadata & {
	/** The tables, in the company's own order. */
	tables?: Array<FinancialDatasetsReportedTable> | null;
};

export type FinancialDatasetsSegmentCostsResponse = {
	segment_costs?: Array<FinancialDatasetsSegmentCosts> | null;
	/** Absolute URL of the next page of results. Present only when more results remain; request it as-is to continue. Each page holds up to 10 records. */
	next_page_url?: string | null;
};

/** Common metadata fields for all segment responses. */
export type FinancialDatasetsSegmentMetadata = {
	/** The ticker symbol. */
	ticker?: string | null;
	/** The reporting period. */
	report_period?: string | null;
	/** The fiscal period (e.g., Q1, Q2, Q3, Q4, FY). */
	fiscal_period?: string | null;
	/** The time period. */
	period?: string | null;
	/** The reporting currency (e.g., USD, EUR, GBP). */
	currency?: string | null;
	/** The SEC filing accession number. */
	accession_number?: string | null;
	/** URL to the SEC filing. */
	filing_url?: string | null;
};

export type FinancialDatasetsSegmentedFinancialsResponse = {
	segmented_financials?: Array<
		FinancialDatasetsSegmentMetadata & {
			/** Income statement segment breakdowns for this period. */
			income_statement?: {
				revenue?: FinancialDatasetsSegmentCategory | null;
				operating_income?: FinancialDatasetsSegmentCategory | null;
				depreciation?: FinancialDatasetsSegmentCategory | null;
			} | null;
			/** Balance sheet segment breakdowns for this period. */
			balance_sheet?: {
				assets?: FinancialDatasetsSegmentCategory | null;
				goodwill?: FinancialDatasetsSegmentCategory | null;
				long_lived_assets?: FinancialDatasetsSegmentCategory | null;
			} | null;
			/** Cash flow statement segment breakdowns for this period. */
			cash_flow_statement?: {
				capital_expenditure?: FinancialDatasetsSegmentCategory | null;
			} | null;
		}
	> | null;
	/** Absolute URL of the next page of results. Present only when more results remain; request it as-is to continue. Each page holds up to 10 records. */
	next_page_url?: string | null;
};

/** The share repurchases of one report. */
export type FinancialDatasetsShareRepurchases =
	FinancialDatasetsReportMetadata & {
		/** The tables, in the company's own order. */
		tables?: Array<FinancialDatasetsReportedTable> | null;
	};

export type FinancialDatasetsShareRepurchasesResponse = {
	share_repurchases?: Array<FinancialDatasetsShareRepurchases> | null;
	/** Absolute URL of the next page of results. Present only when more results remain; request it as-is to continue. Each page holds up to 10 records. */
	next_page_url?: string | null;
};

/** A curated market-moving insight derived from this filing. Pre-rendered `headline` is suitable for direct display; `details` carries structured fields for filtering and programmatic use. Signals are returned in priority order (most material first); the `type` itself encodes magnitude (e.g.… */
export type FinancialDatasetsSignal = {
	/** Signal category. MARGIN_EXPANSION/MARGIN_CONTRACTION: any of gross/operating/net margin moved year-over-year by ≥100bps. GUIDANCE_RAISED/GUIDANCE_LOWERED/GUIDANCE_REAFFIRMED/GUIDANCE_INITIATED: forward-looking guidance change reported in the filing.… */
	type?: string | null;
	/** The metric this signal references, when applicable (e.g. `revenue`, `earnings_per_share`, `operating_margin`, or a guidance/KPI metric name). */
	metric?: string | null;
	/** The fiscal period the signal references (e.g. `2026-Q1`, `FY 2026`). Forward guidance signals reference the guided period; financial signals reference the reporting period of this filing. */
	period?: string | null;
	/** Pre-rendered, human-readable summary suitable for direct display. */
	headline?: string | null;
	/** Structured fields specific to the signal type. Contents vary: guidance signals carry `low`, `high`, `point_estimate`, `prior_value`, `revision_pct`; segment signals carry `best`, `worst`, `spread_pp`; non-GAAP signals carry `gaap_field`, `non_gaap_value`, `gaap_value`, `divergence_pct`; growth… */
	details?: Record<string, FinancialDatasetsJsonValue> | null;
};

/** The stock-based compensation of one report. */
export type FinancialDatasetsStockBasedCompensation =
	FinancialDatasetsReportMetadata & {
		/** The tables, in the company's own order. */
		tables?: Array<FinancialDatasetsReportedTable> | null;
	};

export type FinancialDatasetsStockBasedCompensationResponse = {
	stock_based_compensation?: Array<FinancialDatasetsStockBasedCompensation> | null;
	/** Absolute URL of the next page of results. Present only when more results remain; request it as-is to continue. Each page holds up to 10 records. */
	next_page_url?: string | null;
};

export type FinancialDatasetsTickersResponse = {
	/** The resource type identifier. */
	resource?: string | null;
	/** List of available ticker symbols. */
	tickers?: Array<string> | null;
};

export type FinancialDatasetsTokenPriceSnapshot = {
	/** The token's symbol. */
	ticker?: string | null;
	/** The blockchain the token is on. */
	chain?: string | null;
	/** The token's contract address, in lower case. */
	address?: string | null;
	/** The price of one token in US dollars: the price in the token's USDC pool after its last trade. 1 USDC counts as 1 dollar. */
	price?: number | null;
	/** The time the price last changed, in UTC: the time of the last swap in the token's pool, of any size. Empty until we have seen a swap of the token. */
	time?: string | null;
	/** The time the price last changed in milliseconds since epoch. */
	time_milliseconds?: number | null;
	/** The token's last trade of $1 or more in the pool. A smaller swap also moves the price, so `time` can be later than the time of this trade. Empty until we have seen such a trade. */
	last_trade?: {
		/** The dollars the trader paid (a buy) or got (a sell) for one token, the pool's fee included. */
		price?: number | null;
		/** The size of the trade in US dollars. */
		size_usd?: number | null;
		/** `buy` when the trader bought the token, `sell` when the trader sold it. */
		side?: string | null;
		/** The hash of the trade's transaction on Base. */
		transaction?: string | null;
		/** The time of the trade, in UTC. */
		time?: string | null;
	} | null;
	/** The USDC pool the price comes from: the token's Aerodrome pool that holds the most USDC. */
	pool?: {
		/** The pool's contract address, in lower case. */
		address?: string | null;
		/** The USDC the pool holds. */
		usdc?: number | null;
		/** The pool's fee on a trade, in percent: 0.05 is 0.05%. */
		fee_percent?: number | null;
	} | null;
	/** How many shares of the stock one token stands for. */
	shares_per_token?: number | null;
	/** The token's price for one share: `price` divided by `shares_per_token`. */
	price_per_share?: number | null;
	/** The stock the token stands for, with its latest price. Empty when we have no price for the stock. */
	stock?: {
		/** Our ticker for the stock. */
		ticker?: string | null;
		/** The latest price of the stock. */
		price?: number | null;
		/** The time of the stock's price, in UTC. */
		time?: string | null;
	} | null;
	/** The gap between `price_per_share` and the stock's price, in percent of the stock's price. Below zero, the token is cheaper than the stock. Empty when `stock` is empty. */
	gap_percent?: number | null;
};

export type FinancialDatasetsTokenPriceSnapshotMarketResponse = {
	/** One snapshot for each token that has a price, sorted by `ticker`. */
	snapshots?: Array<FinancialDatasetsTokenPriceSnapshot> | null;
};

export type FinancialDatasetsTokenPriceSnapshotResponse = {
	snapshot?: FinancialDatasetsTokenPriceSnapshot | null;
};

export type FinancialDatasetsYieldCurve = {
	/** The business day of the curve in YYYY-MM-DD format. */
	date?: string | null;
	/** 1-month par yield in percent. Null when this tenor was not published on that date. */
	'1_month'?: number | null;
	/** 1.5-month par yield in percent. Null when this tenor was not published on that date. */
	'1_5_month'?: number | null;
	/** 2-month par yield in percent. Null when this tenor was not published on that date. */
	'2_month'?: number | null;
	/** 3-month par yield in percent. Null when this tenor was not published on that date. */
	'3_month'?: number | null;
	/** 4-month par yield in percent. Null when this tenor was not published on that date. */
	'4_month'?: number | null;
	/** 6-month par yield in percent. Null when this tenor was not published on that date. */
	'6_month'?: number | null;
	/** 1-year par yield in percent. Null when this tenor was not published on that date. */
	'1_year'?: number | null;
	/** 2-year par yield in percent. Null when this tenor was not published on that date. */
	'2_year'?: number | null;
	/** 3-year par yield in percent. Null when this tenor was not published on that date. */
	'3_year'?: number | null;
	/** 5-year par yield in percent. Null when this tenor was not published on that date. */
	'5_year'?: number | null;
	/** 7-year par yield in percent. Null when this tenor was not published on that date. */
	'7_year'?: number | null;
	/** 10-year par yield in percent. Null when this tenor was not published on that date. */
	'10_year'?: number | null;
	/** 20-year par yield in percent. Null when this tenor was not published on that date. */
	'20_year'?: number | null;
	/** 30-year par yield in percent. Null when this tenor was not published on that date. */
	'30_year'?: number | null;
};

export type FinancialDatasetsYieldCurveResponse = {
	yield_curve?: Array<FinancialDatasetsYieldCurve> | null;
	/** Absolute URL of the next page of results. Present only when more results remain; request it as-is to continue. Each page holds up to 100 records. */
	next_page_url?: string | null;
};

export type FinancialDatasetsYieldCurveSnapshotResponse = {
	yield_curve?: FinancialDatasetsYieldCurve | null;
};

export type FinancialDatasetsOperationInputs = {
	'activistOwnership.list': {
		/** The ticker symbol of the subject company. Provide ticker or filer_cik, not both. */
		ticker?: string;
		/** The SEC CIK of the filer (the beneficial owner). Provide ticker or filer_cik, not both. Use the /activist-ownership/filers endpoint to look up CIKs by owner name. */
		filer_cik?: string;
		/** When true, returns the full amendment history of each stake instead of only its current state. */
		history?: boolean;
		/** Filter by exact filing date in YYYY-MM-DD format. */
		filing_date?: string;
		/** Filter by filing date greater than or equal to this date (YYYY-MM-DD). */
		filing_date_gte?: string;
		/** Filter by filing date less than or equal to this date (YYYY-MM-DD). */
		filing_date_lte?: string;
		/** Filter by filing date greater than this date (YYYY-MM-DD). */
		filing_date_gt?: string;
		/** Filter by filing date less than this date (YYYY-MM-DD). */
		filing_date_lt?: string;
		/** The total number of rows to return (default: 10; no maximum). This is the total across all pages, not a page size: each page holds up to 10 records, linked by `next_page_url`. */
		limit?: number;
		/** Opaque pagination cursor from a previous response's next_page_url. When provided, all other query parameters are ignored: the cursor carries the original request's filters. Treat it as opaque; do not construct or modify it. */
		cursor?: string;
	};
	'beneficialOwnership.list': {
		/** The ticker symbol of the subject company. Provide ticker or filer_cik, not both. */
		ticker?: string;
		/** The SEC CIK of the filer (the beneficial owner). Provide ticker or filer_cik, not both. Use the /beneficial-ownership/filers endpoint to look up CIKs by owner name. */
		filer_cik?: string;
		/** Filter by stake type: activist (Schedule 13D) or passive (Schedule 13G). */
		type?: 'activist' | 'passive';
		/** When true, returns the full amendment history of each stake instead of only its current state. */
		history?: boolean;
		/** Filter by exact filing date in YYYY-MM-DD format. */
		filing_date?: string;
		/** Filter by filing date greater than or equal to this date (YYYY-MM-DD). */
		filing_date_gte?: string;
		/** Filter by filing date less than or equal to this date (YYYY-MM-DD). */
		filing_date_lte?: string;
		/** Filter by filing date greater than this date (YYYY-MM-DD). */
		filing_date_gt?: string;
		/** Filter by filing date less than this date (YYYY-MM-DD). */
		filing_date_lt?: string;
		/** The total number of rows to return (default: 10; no maximum). This is the total across all pages, not a page size: each page holds up to 10 records, linked by `next_page_url`. */
		limit?: number;
		/** Opaque pagination cursor from a previous response's next_page_url. When provided, all other query parameters are ignored: the cursor carries the original request's filters. Treat it as opaque; do not construct or modify it. */
		cursor?: string;
	};
	'companies.getCompanyFacts': {
		/** The ticker symbol. */
		ticker?: string;
		/** The CIK of the company. */
		cik?: string;
	};
	'companies.listCiks': Record<string, never>;
	'companies.listTickers': Record<string, never>;
	'earnings.list':
		| {
				/** The ticker symbol (e.g. `AAPL`). */
				ticker: string;
				/** Number of most-recent **report periods** worth of filings to return, sorted by `(report_period DESC, filing_date ASC)`. The number of entries returned may exceed `limit` when a recent period has both an 8-K and a 10-Q / 10-K. Values above 40 are clamped to 40. Non-positive or non-integer values… */
				limit?: number;
				/** Opaque pagination cursor from a previous response's next_page_url. When provided, all other query parameters are ignored: the cursor carries the original request's filters. Treat it as opaque; do not construct or modify it. */
				cursor?: string;
		  }
		| { cursor: string };
	'earnings.listTickers': Record<string, never>;
	'filings.getFilingItemsRequestResult': {
		/** The request_id from the 202 Accepted response. */
		request_id: string;
	};
	'filings.getItems': {
		/** The ticker symbol. */
		ticker: string;
		/** The type of filing. */
		filing_type: '10-K' | '10-Q' | '8-K';
		/** The year of the filing. */
		year: number;
		/** The quarter of the filing if 10-Q. */
		quarter?: number;
		/** The item to get. */
		item?:
			| 'Item-1'
			| 'Item-1A'
			| 'Item-1B'
			| 'Item-2'
			| 'Item-3'
			| 'Item-4'
			| 'Item-5'
			| 'Item-6'
			| 'Item-7'
			| 'Item-7A'
			| 'Item-8'
			| 'Item-9'
			| 'Item-9A'
			| 'Item-9B'
			| 'Item-10'
			| 'Item-11'
			| 'Item-12'
			| 'Item-13'
			| 'Item-14'
			| 'Item-15'
			| 'Item-16'
			| 'Item-1.01'
			| 'Item-1.02'
			| 'Item-1.03'
			| 'Item-1.04'
			| 'Item-2.01'
			| 'Item-2.02'
			| 'Item-2.03'
			| 'Item-2.04'
			| 'Item-2.05'
			| 'Item-2.06'
			| 'Item-3.01'
			| 'Item-3.02'
			| 'Item-3.03'
			| 'Item-4.01'
			| 'Item-4.02'
			| 'Item-5.01'
			| 'Item-5.02'
			| 'Item-5.03'
			| 'Item-5.04'
			| 'Item-5.05'
			| 'Item-5.06'
			| 'Item-5.07'
			| 'Item-5.08'
			| 'Item-6.01'
			| 'Item-6.02'
			| 'Item-6.03'
			| 'Item-6.04'
			| 'Item-6.05'
			| 'Item-7.01'
			| 'Item-8.01'
			| 'Item-9.01';
		/** The accession number of the filing if 8-K. */
		accession_number?: string;
		/** Whether to include the raw text from linked exhibits. Only applicable for 8-K filings. When true, exhibit objects will include the 'text' field containing the full exhibit content. */
		include_exhibits?: boolean;
	};
	'filings.list': {
		/** The Central Index Key (CIK) of the company. */
		cik?: string;
		/** The ticker symbol. */
		ticker?: string;
		/** Filter by one or more filing types. Repeat the query parameter to pass multiple values (e.g. filing_type=10-Q&filing_type=10-K). */
		filing_type?: Array<'10-K' | '10-Q' | '8-K' | '20-F' | '6-K'>;
		/** The maximum number of filings to return (default: 10). This is the total across all pages, not a page size: each page holds up to 10 records, linked by `next_page_url`. */
		limit?: number;
		/** Opaque pagination cursor from a previous response's next_page_url. When provided, all other query parameters are ignored: the cursor carries the original request's filters. Treat it as opaque; do not construct or modify it. */
		cursor?: string;
	};
	'filings.listCiks': Record<string, never>;
	'filings.listItemTypes': {
		/** Optional filter by filing type (e.g., 10-K, 10-Q). */
		filing_type?: string;
	};
	'filings.listTickers': Record<string, never>;
	'filings.listTypes': Record<string, never>;
	'financials.getAllAsReportedFinancials':
		| {
				/** The ticker symbol. Required if cik or isin is not provided. */
				ticker?: string;
				/** The market the company is listed in: `US` (the default), `UK` or `FR`. For a UK or French company the statement comes back as the company printed it in its annual report, in its own order and wording. */
				market?: 'US' | 'UK' | 'FR';
				/** Deprecated alias of `market`: `LSE` means `market=UK`. Existing requests keep working. France has no alias: name it with `market=FR`. */
				exchange?: string;
				/** The ISIN (International Securities Identification Number) of a non-US listing. An alternative to `ticker` and `market`. */
				isin?: string;
				/** The time period of the data. */
				period: 'annual' | 'quarterly';
				/** The maximum number of periods to return. This is the total across all pages, not a page size: each page holds up to 10 records, linked by `next_page_url`. */
				limit?: number;
				/** The Central Index Key (CIK) of the company. */
				cik?: string;
				/** Filter by exact report period date in YYYY-MM-DD format. */
				report_period?: string;
				/** Filter by report period greater than or equal to date in YYYY-MM-DD format. */
				report_period_gte?: string;
				/** Filter by report period less than or equal to date in YYYY-MM-DD format. */
				report_period_lte?: string;
				/** Filter by report period greater than date in YYYY-MM-DD format. */
				report_period_gt?: string;
				/** Filter by report period less than date in YYYY-MM-DD format. */
				report_period_lt?: string;
				/** Opaque pagination cursor from a previous response's next_page_url. When provided, all other query parameters are ignored: the cursor carries the original request's filters. Treat it as opaque; do not construct or modify it. */
				cursor?: string;
		  }
		| { cursor: string };
	'financials.getAllFinancialStatements':
		| {
				/** The ticker symbol. Required if cik or isin is not provided. */
				ticker?: string;
				/** The time period of the financial statements. */
				period: 'annual' | 'quarterly' | 'ttm';
				/** The maximum number of financial statements to return. This is the total across all pages, not a page size: each page holds up to 10 records, linked by `next_page_url`. */
				limit?: number;
				/** The Central Index Key (CIK) of the company. */
				cik?: string;
				/** The market the company is listed in: `US` (the default), `UK` or `FR`. Any ticker of the company, including a second share class, returns the company's statements. */
				market?: 'US' | 'UK' | 'FR';
				/** Deprecated alias of `market`: `LSE` means `market=UK`. Existing requests keep working. France has no alias: name it with `market=FR`. */
				exchange?: string;
				/** The ISIN (International Securities Identification Number) of a non-US listing. An alternative to `ticker` and `market`. */
				isin?: string;
				/** Filter by exact report period date in YYYY-MM-DD format. */
				report_period?: string;
				/** Filter by report period greater than or equal to date in YYYY-MM-DD format. */
				report_period_gte?: string;
				/** Filter by report period less than or equal to date in YYYY-MM-DD format. */
				report_period_lte?: string;
				/** Filter by report period greater than date in YYYY-MM-DD format. */
				report_period_gt?: string;
				/** Filter by report period less than date in YYYY-MM-DD format. */
				report_period_lt?: string;
				/** Filter by exact SEC filing date in YYYY-MM-DD format. Rows without a known filing date are excluded. */
				filing_date?: string;
				/** Filter by SEC filing date greater than or equal to date in YYYY-MM-DD format. Rows without a known filing date are excluded. */
				filing_date_gte?: string;
				/** Filter by SEC filing date less than or equal to date in YYYY-MM-DD format. Useful for point-in-time queries: returns only data that was publicly filed by the given date. Rows without a known filing date are excluded. */
				filing_date_lte?: string;
				/** Filter by SEC filing date greater than date in YYYY-MM-DD format. Rows without a known filing date are excluded. */
				filing_date_gt?: string;
				/** Filter by SEC filing date less than date in YYYY-MM-DD format. Rows without a known filing date are excluded. */
				filing_date_lt?: string;
				/** Opaque pagination cursor from a previous response's next_page_url. When provided, all other query parameters are ignored: the cursor carries the original request's filters. Treat it as opaque; do not construct or modify it. */
				cursor?: string;
		  }
		| { cursor: string };
	'financials.getAllSegmentedFinancials':
		| {
				/** The ticker symbol. Required if cik is not provided. */
				ticker?: string;
				/** The time period of the data. */
				period: 'annual' | 'quarterly';
				/** The maximum number of periods to return. This is the total across all pages, not a page size: each page holds up to 10 records, linked by `next_page_url`. */
				limit?: number;
				/** The Central Index Key (CIK) of the company. */
				cik?: string;
				/** Filter by exact report period date in YYYY-MM-DD format. */
				report_period?: string;
				/** Filter by report period greater than or equal to date in YYYY-MM-DD format. */
				report_period_gte?: string;
				/** Filter by report period less than or equal to date in YYYY-MM-DD format. */
				report_period_lte?: string;
				/** Filter by report period greater than date in YYYY-MM-DD format. */
				report_period_gt?: string;
				/** Filter by report period less than date in YYYY-MM-DD format. */
				report_period_lt?: string;
				/** Opaque pagination cursor from a previous response's next_page_url. When provided, all other query parameters are ignored: the cursor carries the original request's filters. Treat it as opaque; do not construct or modify it. */
				cursor?: string;
		  }
		| { cursor: string };
	'financials.getBalanceSheetAsReported':
		| {
				/** The ticker symbol. Required if cik or isin is not provided. */
				ticker?: string;
				/** The market the company is listed in: `US` (the default), `UK` or `FR`. For a UK or French company the statement comes back as the company printed it in its annual report, in its own order and wording. */
				market?: 'US' | 'UK' | 'FR';
				/** Deprecated alias of `market`: `LSE` means `market=UK`. Existing requests keep working. France has no alias: name it with `market=FR`. */
				exchange?: string;
				/** The ISIN (International Securities Identification Number) of a non-US listing. An alternative to `ticker` and `market`. */
				isin?: string;
				/** The time period of the data. */
				period: 'annual' | 'quarterly';
				/** The maximum number of periods to return. This is the total across all pages, not a page size: each page holds up to 10 records, linked by `next_page_url`. */
				limit?: number;
				/** The Central Index Key (CIK) of the company. */
				cik?: string;
				/** Filter by exact report period date in YYYY-MM-DD format. */
				report_period?: string;
				/** Filter by report period greater than or equal to date in YYYY-MM-DD format. */
				report_period_gte?: string;
				/** Filter by report period less than or equal to date in YYYY-MM-DD format. */
				report_period_lte?: string;
				/** Filter by report period greater than date in YYYY-MM-DD format. */
				report_period_gt?: string;
				/** Filter by report period less than date in YYYY-MM-DD format. */
				report_period_lt?: string;
				/** Opaque pagination cursor from a previous response's next_page_url. When provided, all other query parameters are ignored: the cursor carries the original request's filters. Treat it as opaque; do not construct or modify it. */
				cursor?: string;
		  }
		| { cursor: string };
	'financials.getBalanceSheetSegments':
		| {
				/** The ticker symbol. Required if cik is not provided. */
				ticker?: string;
				/** The time period of the data. */
				period: 'annual' | 'quarterly';
				/** The maximum number of periods to return. This is the total across all pages, not a page size: each page holds up to 10 records, linked by `next_page_url`. */
				limit?: number;
				/** The Central Index Key (CIK) of the company. */
				cik?: string;
				/** Filter by exact report period date in YYYY-MM-DD format. */
				report_period?: string;
				/** Filter by report period greater than or equal to date in YYYY-MM-DD format. */
				report_period_gte?: string;
				/** Filter by report period less than or equal to date in YYYY-MM-DD format. */
				report_period_lte?: string;
				/** Filter by report period greater than date in YYYY-MM-DD format. */
				report_period_gt?: string;
				/** Filter by report period less than date in YYYY-MM-DD format. */
				report_period_lt?: string;
				/** Opaque pagination cursor from a previous response's next_page_url. When provided, all other query parameters are ignored: the cursor carries the original request's filters. Treat it as opaque; do not construct or modify it. */
				cursor?: string;
		  }
		| { cursor: string };
	'financials.getBalanceSheets':
		| {
				/** The ticker symbol. Required if cik or isin is not provided. */
				ticker?: string;
				/** The time period of the balance sheets. */
				period: 'annual' | 'quarterly' | 'ttm';
				/** The maximum number of balance sheets to return This is the total across all pages, not a page size: each page holds up to 10 records, linked by `next_page_url`. */
				limit?: number;
				/** The Central Index Key (CIK) of the company. */
				cik?: string;
				/** The market the company is listed in: `US` (the default), `UK` or `FR`. Any ticker of the company, including a second share class, returns the company's statements. */
				market?: 'US' | 'UK' | 'FR';
				/** Deprecated alias of `market`: `LSE` means `market=UK`. Existing requests keep working. France has no alias: name it with `market=FR`. */
				exchange?: string;
				/** The ISIN (International Securities Identification Number) of a non-US listing. An alternative to `ticker` and `market`. */
				isin?: string;
				/** Filter by exact report period date in YYYY-MM-DD format. */
				report_period?: string;
				/** Filter by report period greater than or equal to date in YYYY-MM-DD format. */
				report_period_gte?: string;
				/** Filter by report period less than or equal to date in YYYY-MM-DD format. */
				report_period_lte?: string;
				/** Filter by report period greater than date in YYYY-MM-DD format. */
				report_period_gt?: string;
				/** Filter by report period less than date in YYYY-MM-DD format. */
				report_period_lt?: string;
				/** Filter by exact SEC filing date in YYYY-MM-DD format. Rows without a known filing date are excluded. */
				filing_date?: string;
				/** Filter by SEC filing date greater than or equal to date in YYYY-MM-DD format. Rows without a known filing date are excluded. */
				filing_date_gte?: string;
				/** Filter by SEC filing date less than or equal to date in YYYY-MM-DD format. Useful for point-in-time queries: returns only data that was publicly filed by the given date. Rows without a known filing date are excluded. */
				filing_date_lte?: string;
				/** Filter by SEC filing date greater than date in YYYY-MM-DD format. Rows without a known filing date are excluded. */
				filing_date_gt?: string;
				/** Filter by SEC filing date less than date in YYYY-MM-DD format. Rows without a known filing date are excluded. */
				filing_date_lt?: string;
				/** Opaque pagination cursor from a previous response's next_page_url. When provided, all other query parameters are ignored: the cursor carries the original request's filters. Treat it as opaque; do not construct or modify it. */
				cursor?: string;
		  }
		| { cursor: string };
	'financials.getCashFlowStatementAsReported':
		| {
				/** The ticker symbol. Required if cik or isin is not provided. */
				ticker?: string;
				/** The market the company is listed in: `US` (the default), `UK` or `FR`. For a UK or French company the statement comes back as the company printed it in its annual report, in its own order and wording. */
				market?: 'US' | 'UK' | 'FR';
				/** Deprecated alias of `market`: `LSE` means `market=UK`. Existing requests keep working. France has no alias: name it with `market=FR`. */
				exchange?: string;
				/** The ISIN (International Securities Identification Number) of a non-US listing. An alternative to `ticker` and `market`. */
				isin?: string;
				/** The time period of the data. */
				period: 'annual' | 'quarterly';
				/** The maximum number of periods to return. This is the total across all pages, not a page size: each page holds up to 10 records, linked by `next_page_url`. */
				limit?: number;
				/** The Central Index Key (CIK) of the company. */
				cik?: string;
				/** Filter by exact report period date in YYYY-MM-DD format. */
				report_period?: string;
				/** Filter by report period greater than or equal to date in YYYY-MM-DD format. */
				report_period_gte?: string;
				/** Filter by report period less than or equal to date in YYYY-MM-DD format. */
				report_period_lte?: string;
				/** Filter by report period greater than date in YYYY-MM-DD format. */
				report_period_gt?: string;
				/** Filter by report period less than date in YYYY-MM-DD format. */
				report_period_lt?: string;
				/** Opaque pagination cursor from a previous response's next_page_url. When provided, all other query parameters are ignored: the cursor carries the original request's filters. Treat it as opaque; do not construct or modify it. */
				cursor?: string;
		  }
		| { cursor: string };
	'financials.getCashFlowStatementSegments':
		| {
				/** The ticker symbol. Required if cik is not provided. */
				ticker?: string;
				/** The time period of the data. */
				period: 'annual' | 'quarterly';
				/** The maximum number of periods to return. This is the total across all pages, not a page size: each page holds up to 10 records, linked by `next_page_url`. */
				limit?: number;
				/** The Central Index Key (CIK) of the company. */
				cik?: string;
				/** Filter by exact report period date in YYYY-MM-DD format. */
				report_period?: string;
				/** Filter by report period greater than or equal to date in YYYY-MM-DD format. */
				report_period_gte?: string;
				/** Filter by report period less than or equal to date in YYYY-MM-DD format. */
				report_period_lte?: string;
				/** Filter by report period greater than date in YYYY-MM-DD format. */
				report_period_gt?: string;
				/** Filter by report period less than date in YYYY-MM-DD format. */
				report_period_lt?: string;
				/** Opaque pagination cursor from a previous response's next_page_url. When provided, all other query parameters are ignored: the cursor carries the original request's filters. Treat it as opaque; do not construct or modify it. */
				cursor?: string;
		  }
		| { cursor: string };
	'financials.getCashFlowStatements':
		| {
				/** The ticker symbol. Required if cik or isin is not provided. */
				ticker?: string;
				/** The time period of the cash flow statements. */
				period: 'annual' | 'quarterly' | 'ttm';
				/** The maximum number of cash flow statements to return. This is the total across all pages, not a page size: each page holds up to 10 records, linked by `next_page_url`. */
				limit?: number;
				/** The Central Index Key (CIK) of the company. */
				cik?: string;
				/** The market the company is listed in: `US` (the default), `UK` or `FR`. Any ticker of the company, including a second share class, returns the company's statements. */
				market?: 'US' | 'UK' | 'FR';
				/** Deprecated alias of `market`: `LSE` means `market=UK`. Existing requests keep working. France has no alias: name it with `market=FR`. */
				exchange?: string;
				/** The ISIN (International Securities Identification Number) of a non-US listing. An alternative to `ticker` and `market`. */
				isin?: string;
				/** Filter by exact report period date in YYYY-MM-DD format. */
				report_period?: string;
				/** Filter by report period greater than or equal to date in YYYY-MM-DD format. */
				report_period_gte?: string;
				/** Filter by report period less than or equal to date in YYYY-MM-DD format. */
				report_period_lte?: string;
				/** Filter by report period greater than date in YYYY-MM-DD format. */
				report_period_gt?: string;
				/** Filter by report period less than date in YYYY-MM-DD format. */
				report_period_lt?: string;
				/** Filter by exact SEC filing date in YYYY-MM-DD format. Rows without a known filing date are excluded. */
				filing_date?: string;
				/** Filter by SEC filing date greater than or equal to date in YYYY-MM-DD format. Rows without a known filing date are excluded. */
				filing_date_gte?: string;
				/** Filter by SEC filing date less than or equal to date in YYYY-MM-DD format. Useful for point-in-time queries: returns only data that was publicly filed by the given date. Rows without a known filing date are excluded. */
				filing_date_lte?: string;
				/** Filter by SEC filing date greater than date in YYYY-MM-DD format. Rows without a known filing date are excluded. */
				filing_date_gt?: string;
				/** Filter by SEC filing date less than date in YYYY-MM-DD format. Rows without a known filing date are excluded. */
				filing_date_lt?: string;
				/** Opaque pagination cursor from a previous response's next_page_url. When provided, all other query parameters are ignored: the cursor carries the original request's filters. Treat it as opaque; do not construct or modify it. */
				cursor?: string;
		  }
		| { cursor: string };
	'financials.getCustomerConcentrations':
		| {
				/** The ticker symbol. Required if cik is not provided. */
				ticker?: string;
				/** The Central Index Key (CIK) of the company. Required if ticker is not provided. */
				cik?: string;
				/** The kind of report. `annual` returns each annual report. `quarterly` returns each quarterly report, and the annual report as the fourth quarter with its balances only. `six_months_ytd` and `nine_months_ytd` return the second-quarter and third-quarter reports with the numbers of the fiscal year… */
				period: 'annual' | 'quarterly' | 'six_months_ytd' | 'nine_months_ytd';
				/** The maximum number of report periods to return, newest first. This is the total across all pages, not a page size: each page holds up to 10 records, linked by `next_page_url`. */
				limit?: number;
				/** Filter by exact report period date in YYYY-MM-DD format. */
				report_period?: string;
				/** Filter by report period greater than or equal to date in YYYY-MM-DD format. */
				report_period_gte?: string;
				/** Filter by report period less than or equal to date in YYYY-MM-DD format. */
				report_period_lte?: string;
				/** Filter by report period greater than date in YYYY-MM-DD format. */
				report_period_gt?: string;
				/** Filter by report period less than date in YYYY-MM-DD format. */
				report_period_lt?: string;
				/** Opaque pagination cursor from a previous response's next_page_url. When provided, all other query parameters are ignored: the cursor carries the original request's filters. Treat it as opaque; do not construct or modify it. */
				cursor?: string;
		  }
		| { cursor: string };
	'financials.getDebtSchedule':
		| {
				/** The ticker symbol. Required if cik is not provided. */
				ticker?: string;
				/** The Central Index Key (CIK) of the company. Required if ticker is not provided. */
				cik?: string;
				/** The kind of report. `annual` returns each annual report. `quarterly` returns each quarterly report, and the annual report as the fourth quarter with its balances only. `six_months_ytd` and `nine_months_ytd` return the second-quarter and third-quarter reports with the numbers of the fiscal year… */
				period: 'annual' | 'quarterly' | 'six_months_ytd' | 'nine_months_ytd';
				/** The maximum number of report periods to return, newest first. This is the total across all pages, not a page size: each page holds up to 10 records, linked by `next_page_url`. */
				limit?: number;
				/** Filter by exact report period date in YYYY-MM-DD format. */
				report_period?: string;
				/** Filter by report period greater than or equal to date in YYYY-MM-DD format. */
				report_period_gte?: string;
				/** Filter by report period less than or equal to date in YYYY-MM-DD format. */
				report_period_lte?: string;
				/** Filter by report period greater than date in YYYY-MM-DD format. */
				report_period_gt?: string;
				/** Filter by report period less than date in YYYY-MM-DD format. */
				report_period_lt?: string;
				/** Opaque pagination cursor from a previous response's next_page_url. When provided, all other query parameters are ignored: the cursor carries the original request's filters. Treat it as opaque; do not construct or modify it. */
				cursor?: string;
		  }
		| { cursor: string };
	'financials.getDeferredRevenue':
		| {
				/** The ticker symbol. Required if cik is not provided. */
				ticker?: string;
				/** The Central Index Key (CIK) of the company. Required if ticker is not provided. */
				cik?: string;
				/** The kind of report. `annual` returns each annual report. `quarterly` returns each quarterly report, and the annual report as the fourth quarter with its balances only. `six_months_ytd` and `nine_months_ytd` return the second-quarter and third-quarter reports with the numbers of the fiscal year… */
				period: 'annual' | 'quarterly' | 'six_months_ytd' | 'nine_months_ytd';
				/** The maximum number of report periods to return, newest first. This is the total across all pages, not a page size: each page holds up to 10 records, linked by `next_page_url`. */
				limit?: number;
				/** Filter by exact report period date in YYYY-MM-DD format. */
				report_period?: string;
				/** Filter by report period greater than or equal to date in YYYY-MM-DD format. */
				report_period_gte?: string;
				/** Filter by report period less than or equal to date in YYYY-MM-DD format. */
				report_period_lte?: string;
				/** Filter by report period greater than date in YYYY-MM-DD format. */
				report_period_gt?: string;
				/** Filter by report period less than date in YYYY-MM-DD format. */
				report_period_lt?: string;
				/** Opaque pagination cursor from a previous response's next_page_url. When provided, all other query parameters are ignored: the cursor carries the original request's filters. Treat it as opaque; do not construct or modify it. */
				cursor?: string;
		  }
		| { cursor: string };
	'financials.getEquityInvestments':
		| {
				/** The ticker symbol. Required if cik is not provided. */
				ticker?: string;
				/** The Central Index Key (CIK) of the company. Required if ticker is not provided. */
				cik?: string;
				/** The kind of report. `annual` returns each annual report. `quarterly` returns each quarterly report, and the annual report as the fourth quarter with its balances only. `six_months_ytd` and `nine_months_ytd` return the second-quarter and third-quarter reports with the numbers of the fiscal year… */
				period: 'annual' | 'quarterly' | 'six_months_ytd' | 'nine_months_ytd';
				/** The maximum number of report periods to return, newest first. This is the total across all pages, not a page size: each page holds up to 10 records, linked by `next_page_url`. */
				limit?: number;
				/** Filter by exact report period date in YYYY-MM-DD format. */
				report_period?: string;
				/** Filter by report period greater than or equal to date in YYYY-MM-DD format. */
				report_period_gte?: string;
				/** Filter by report period less than or equal to date in YYYY-MM-DD format. */
				report_period_lte?: string;
				/** Filter by report period greater than date in YYYY-MM-DD format. */
				report_period_gt?: string;
				/** Filter by report period less than date in YYYY-MM-DD format. */
				report_period_lt?: string;
				/** Opaque pagination cursor from a previous response's next_page_url. When provided, all other query parameters are ignored: the cursor carries the original request's filters. Treat it as opaque; do not construct or modify it. */
				cursor?: string;
		  }
		| { cursor: string };
	'financials.getIncomeStatementAsReported':
		| {
				/** The ticker symbol. Required if cik or isin is not provided. */
				ticker?: string;
				/** The market the company is listed in: `US` (the default), `UK` or `FR`. For a UK or French company the statement comes back as the company printed it in its annual report, in its own order and wording. */
				market?: 'US' | 'UK' | 'FR';
				/** Deprecated alias of `market`: `LSE` means `market=UK`. Existing requests keep working. France has no alias: name it with `market=FR`. */
				exchange?: string;
				/** The ISIN (International Securities Identification Number) of a non-US listing. An alternative to `ticker` and `market`. */
				isin?: string;
				/** The time period of the data. */
				period: 'annual' | 'quarterly';
				/** The maximum number of periods to return. This is the total across all pages, not a page size: each page holds up to 10 records, linked by `next_page_url`. */
				limit?: number;
				/** The Central Index Key (CIK) of the company. */
				cik?: string;
				/** Filter by exact report period date in YYYY-MM-DD format. */
				report_period?: string;
				/** Filter by report period greater than or equal to date in YYYY-MM-DD format. */
				report_period_gte?: string;
				/** Filter by report period less than or equal to date in YYYY-MM-DD format. */
				report_period_lte?: string;
				/** Filter by report period greater than date in YYYY-MM-DD format. */
				report_period_gt?: string;
				/** Filter by report period less than date in YYYY-MM-DD format. */
				report_period_lt?: string;
				/** Opaque pagination cursor from a previous response's next_page_url. When provided, all other query parameters are ignored: the cursor carries the original request's filters. Treat it as opaque; do not construct or modify it. */
				cursor?: string;
		  }
		| { cursor: string };
	'financials.getIncomeStatementSegments':
		| {
				/** The ticker symbol. Required if cik is not provided. */
				ticker?: string;
				/** The time period of the data. */
				period: 'annual' | 'quarterly';
				/** The maximum number of periods to return. This is the total across all pages, not a page size: each page holds up to 10 records, linked by `next_page_url`. */
				limit?: number;
				/** The Central Index Key (CIK) of the company. */
				cik?: string;
				/** Filter by exact report period date in YYYY-MM-DD format. */
				report_period?: string;
				/** Filter by report period greater than or equal to date in YYYY-MM-DD format. */
				report_period_gte?: string;
				/** Filter by report period less than or equal to date in YYYY-MM-DD format. */
				report_period_lte?: string;
				/** Filter by report period greater than date in YYYY-MM-DD format. */
				report_period_gt?: string;
				/** Filter by report period less than date in YYYY-MM-DD format. */
				report_period_lt?: string;
				/** Opaque pagination cursor from a previous response's next_page_url. When provided, all other query parameters are ignored: the cursor carries the original request's filters. Treat it as opaque; do not construct or modify it. */
				cursor?: string;
		  }
		| { cursor: string };
	'financials.getIncomeStatements':
		| {
				/** The ticker symbol. Required if cik or isin is not provided. */
				ticker?: string;
				/** The time period of the income statements. */
				period: 'annual' | 'quarterly' | 'ttm';
				/** The maximum number of income statements to return. This is the total across all pages, not a page size: each page holds up to 10 records, linked by `next_page_url`. */
				limit?: number;
				/** The Central Index Key (CIK) of the company. */
				cik?: string;
				/** The market the company is listed in: `US` (the default), `UK` or `FR`. Any ticker of the company, including a second share class, returns the company's statements. */
				market?: 'US' | 'UK' | 'FR';
				/** Deprecated alias of `market`: `LSE` means `market=UK`. Existing requests keep working. France has no alias: name it with `market=FR`. */
				exchange?: string;
				/** The ISIN (International Securities Identification Number) of a non-US listing. An alternative to `ticker` and `market`. */
				isin?: string;
				/** Filter by exact report period date in YYYY-MM-DD format. */
				report_period?: string;
				/** Filter by report period greater than or equal to date in YYYY-MM-DD format. */
				report_period_gte?: string;
				/** Filter by report period less than or equal to date in YYYY-MM-DD format. */
				report_period_lte?: string;
				/** Filter by report period greater than date in YYYY-MM-DD format. */
				report_period_gt?: string;
				/** Filter by report period less than date in YYYY-MM-DD format. */
				report_period_lt?: string;
				/** Filter by exact SEC filing date in YYYY-MM-DD format. Rows without a known filing date are excluded. */
				filing_date?: string;
				/** Filter by SEC filing date greater than or equal to date in YYYY-MM-DD format. Rows without a known filing date are excluded. */
				filing_date_gte?: string;
				/** Filter by SEC filing date less than or equal to date in YYYY-MM-DD format. Useful for point-in-time queries: returns only data that was publicly filed by the given date. Rows without a known filing date are excluded. */
				filing_date_lte?: string;
				/** Filter by SEC filing date greater than date in YYYY-MM-DD format. Rows without a known filing date are excluded. */
				filing_date_gt?: string;
				/** Filter by SEC filing date less than date in YYYY-MM-DD format. Rows without a known filing date are excluded. */
				filing_date_lt?: string;
				/** Opaque pagination cursor from a previous response's next_page_url. When provided, all other query parameters are ignored: the cursor carries the original request's filters. Treat it as opaque; do not construct or modify it. */
				cursor?: string;
		  }
		| { cursor: string };
	'financials.getIncomeTaxes':
		| {
				/** The ticker symbol. Required if cik is not provided. */
				ticker?: string;
				/** The Central Index Key (CIK) of the company. Required if ticker is not provided. */
				cik?: string;
				/** The kind of report. `annual` returns each annual report. `quarterly` returns each quarterly report, and the annual report as the fourth quarter with its balances only. `six_months_ytd` and `nine_months_ytd` return the second-quarter and third-quarter reports with the numbers of the fiscal year… */
				period: 'annual' | 'quarterly' | 'six_months_ytd' | 'nine_months_ytd';
				/** The maximum number of report periods to return, newest first. This is the total across all pages, not a page size: each page holds up to 10 records, linked by `next_page_url`. */
				limit?: number;
				/** Filter by exact report period date in YYYY-MM-DD format. */
				report_period?: string;
				/** Filter by report period greater than or equal to date in YYYY-MM-DD format. */
				report_period_gte?: string;
				/** Filter by report period less than or equal to date in YYYY-MM-DD format. */
				report_period_lte?: string;
				/** Filter by report period greater than date in YYYY-MM-DD format. */
				report_period_gt?: string;
				/** Filter by report period less than date in YYYY-MM-DD format. */
				report_period_lt?: string;
				/** Opaque pagination cursor from a previous response's next_page_url. When provided, all other query parameters are ignored: the cursor carries the original request's filters. Treat it as opaque; do not construct or modify it. */
				cursor?: string;
		  }
		| { cursor: string };
	'financials.getInventory':
		| {
				/** The ticker symbol. Required if cik is not provided. */
				ticker?: string;
				/** The Central Index Key (CIK) of the company. Required if ticker is not provided. */
				cik?: string;
				/** The kind of report. `annual` returns each annual report. `quarterly` returns each quarterly report, and the annual report as the fourth quarter with its balances only. `six_months_ytd` and `nine_months_ytd` return the second-quarter and third-quarter reports with the numbers of the fiscal year… */
				period: 'annual' | 'quarterly' | 'six_months_ytd' | 'nine_months_ytd';
				/** The maximum number of report periods to return, newest first. This is the total across all pages, not a page size: each page holds up to 10 records, linked by `next_page_url`. */
				limit?: number;
				/** Filter by exact report period date in YYYY-MM-DD format. */
				report_period?: string;
				/** Filter by report period greater than or equal to date in YYYY-MM-DD format. */
				report_period_gte?: string;
				/** Filter by report period less than or equal to date in YYYY-MM-DD format. */
				report_period_lte?: string;
				/** Filter by report period greater than date in YYYY-MM-DD format. */
				report_period_gt?: string;
				/** Filter by report period less than date in YYYY-MM-DD format. */
				report_period_lt?: string;
				/** Opaque pagination cursor from a previous response's next_page_url. When provided, all other query parameters are ignored: the cursor carries the original request's filters. Treat it as opaque; do not construct or modify it. */
				cursor?: string;
		  }
		| { cursor: string };
	'financials.getInvestmentSecurities':
		| {
				/** The ticker symbol. Required if cik is not provided. */
				ticker?: string;
				/** The Central Index Key (CIK) of the company. Required if ticker is not provided. */
				cik?: string;
				/** The kind of report. `annual` returns each annual report. `quarterly` returns each quarterly report, and the annual report as the fourth quarter with its balances only. `six_months_ytd` and `nine_months_ytd` return the second-quarter and third-quarter reports with the numbers of the fiscal year… */
				period: 'annual' | 'quarterly' | 'six_months_ytd' | 'nine_months_ytd';
				/** The maximum number of report periods to return, newest first. This is the total across all pages, not a page size: each page holds up to 10 records, linked by `next_page_url`. */
				limit?: number;
				/** Filter by exact report period date in YYYY-MM-DD format. */
				report_period?: string;
				/** Filter by report period greater than or equal to date in YYYY-MM-DD format. */
				report_period_gte?: string;
				/** Filter by report period less than or equal to date in YYYY-MM-DD format. */
				report_period_lte?: string;
				/** Filter by report period greater than date in YYYY-MM-DD format. */
				report_period_gt?: string;
				/** Filter by report period less than date in YYYY-MM-DD format. */
				report_period_lt?: string;
				/** Opaque pagination cursor from a previous response's next_page_url. When provided, all other query parameters are ignored: the cursor carries the original request's filters. Treat it as opaque; do not construct or modify it. */
				cursor?: string;
		  }
		| { cursor: string };
	'financials.getLeases':
		| {
				/** The ticker symbol. Required if cik is not provided. */
				ticker?: string;
				/** The Central Index Key (CIK) of the company. Required if ticker is not provided. */
				cik?: string;
				/** The kind of report. `annual` returns each annual report. `quarterly` returns each quarterly report, and the annual report as the fourth quarter with its balances only. `six_months_ytd` and `nine_months_ytd` return the second-quarter and third-quarter reports with the numbers of the fiscal year… */
				period: 'annual' | 'quarterly' | 'six_months_ytd' | 'nine_months_ytd';
				/** The maximum number of report periods to return, newest first. This is the total across all pages, not a page size: each page holds up to 10 records, linked by `next_page_url`. */
				limit?: number;
				/** Filter by exact report period date in YYYY-MM-DD format. */
				report_period?: string;
				/** Filter by report period greater than or equal to date in YYYY-MM-DD format. */
				report_period_gte?: string;
				/** Filter by report period less than or equal to date in YYYY-MM-DD format. */
				report_period_lte?: string;
				/** Filter by report period greater than date in YYYY-MM-DD format. */
				report_period_gt?: string;
				/** Filter by report period less than date in YYYY-MM-DD format. */
				report_period_lt?: string;
				/** Opaque pagination cursor from a previous response's next_page_url. When provided, all other query parameters are ignored: the cursor carries the original request's filters. Treat it as opaque; do not construct or modify it. */
				cursor?: string;
		  }
		| { cursor: string };
	'financials.getMergersAndAcquisitions':
		| {
				/** The ticker symbol. Required if cik is not provided. */
				ticker?: string;
				/** The Central Index Key (CIK) of the company. Required if ticker is not provided. */
				cik?: string;
				/** The kind of report. `annual` returns each annual report. `quarterly` returns each quarterly report, and the annual report as the fourth quarter with its balances only. `six_months_ytd` and `nine_months_ytd` return the second-quarter and third-quarter reports with the numbers of the fiscal year… */
				period: 'annual' | 'quarterly' | 'six_months_ytd' | 'nine_months_ytd';
				/** The side of the deals. `acquisition` returns only the tables of the businesses the company bought. `divestiture` returns only the tables of the businesses it sold, holds for sale, or spun off. A report with no table of that side is left out. Leave it out to get both sides. */
				type?: 'acquisition' | 'divestiture';
				/** The maximum number of report periods to return, newest first. This is the total across all pages, not a page size: each page holds up to 10 records, linked by `next_page_url`. */
				limit?: number;
				/** Filter by exact report period date in YYYY-MM-DD format. */
				report_period?: string;
				/** Filter by report period greater than or equal to date in YYYY-MM-DD format. */
				report_period_gte?: string;
				/** Filter by report period less than or equal to date in YYYY-MM-DD format. */
				report_period_lte?: string;
				/** Filter by report period greater than date in YYYY-MM-DD format. */
				report_period_gt?: string;
				/** Filter by report period less than date in YYYY-MM-DD format. */
				report_period_lt?: string;
				/** Opaque pagination cursor from a previous response's next_page_url. When provided, all other query parameters are ignored: the cursor carries the original request's filters. Treat it as opaque; do not construct or modify it. */
				cursor?: string;
		  }
		| { cursor: string };
	'financials.getScreenerFilters': Record<string, never>;
	'financials.getSegmentCosts':
		| {
				/** The ticker symbol. Required if cik is not provided. */
				ticker?: string;
				/** The Central Index Key (CIK) of the company. Required if ticker is not provided. */
				cik?: string;
				/** The kind of report. `annual` returns each annual report. `quarterly` returns each quarterly report, and the annual report as the fourth quarter with its balances only. `six_months_ytd` and `nine_months_ytd` return the second-quarter and third-quarter reports with the numbers of the fiscal year… */
				period: 'annual' | 'quarterly' | 'six_months_ytd' | 'nine_months_ytd';
				/** The maximum number of report periods to return, newest first. This is the total across all pages, not a page size: each page holds up to 10 records, linked by `next_page_url`. */
				limit?: number;
				/** Filter by exact report period date in YYYY-MM-DD format. */
				report_period?: string;
				/** Filter by report period greater than or equal to date in YYYY-MM-DD format. */
				report_period_gte?: string;
				/** Filter by report period less than or equal to date in YYYY-MM-DD format. */
				report_period_lte?: string;
				/** Filter by report period greater than date in YYYY-MM-DD format. */
				report_period_gt?: string;
				/** Filter by report period less than date in YYYY-MM-DD format. */
				report_period_lt?: string;
				/** Opaque pagination cursor from a previous response's next_page_url. When provided, all other query parameters are ignored: the cursor carries the original request's filters. Treat it as opaque; do not construct or modify it. */
				cursor?: string;
		  }
		| { cursor: string };
	'financials.getShareRepurchases':
		| {
				/** The ticker symbol. Required if cik is not provided. */
				ticker?: string;
				/** The Central Index Key (CIK) of the company. Required if ticker is not provided. */
				cik?: string;
				/** The kind of report. `annual` returns each annual report. `quarterly` returns each quarterly report, and the annual report as the fourth quarter with its balances only. `six_months_ytd` and `nine_months_ytd` return the second-quarter and third-quarter reports with the numbers of the fiscal year… */
				period: 'annual' | 'quarterly' | 'six_months_ytd' | 'nine_months_ytd';
				/** The maximum number of report periods to return, newest first. This is the total across all pages, not a page size: each page holds up to 10 records, linked by `next_page_url`. */
				limit?: number;
				/** Filter by exact report period date in YYYY-MM-DD format. */
				report_period?: string;
				/** Filter by report period greater than or equal to date in YYYY-MM-DD format. */
				report_period_gte?: string;
				/** Filter by report period less than or equal to date in YYYY-MM-DD format. */
				report_period_lte?: string;
				/** Filter by report period greater than date in YYYY-MM-DD format. */
				report_period_gt?: string;
				/** Filter by report period less than date in YYYY-MM-DD format. */
				report_period_lt?: string;
				/** Opaque pagination cursor from a previous response's next_page_url. When provided, all other query parameters are ignored: the cursor carries the original request's filters. Treat it as opaque; do not construct or modify it. */
				cursor?: string;
		  }
		| { cursor: string };
	'financials.getStockBasedCompensation':
		| {
				/** The ticker symbol. Required if cik is not provided. */
				ticker?: string;
				/** The Central Index Key (CIK) of the company. Required if ticker is not provided. */
				cik?: string;
				/** The kind of report. `annual` returns each annual report. `quarterly` returns each quarterly report, and the annual report as the fourth quarter with its balances only. `six_months_ytd` and `nine_months_ytd` return the second-quarter and third-quarter reports with the numbers of the fiscal year… */
				period: 'annual' | 'quarterly' | 'six_months_ytd' | 'nine_months_ytd';
				/** The maximum number of report periods to return, newest first. This is the total across all pages, not a page size: each page holds up to 10 records, linked by `next_page_url`. */
				limit?: number;
				/** Filter by exact report period date in YYYY-MM-DD format. */
				report_period?: string;
				/** Filter by report period greater than or equal to date in YYYY-MM-DD format. */
				report_period_gte?: string;
				/** Filter by report period less than or equal to date in YYYY-MM-DD format. */
				report_period_lte?: string;
				/** Filter by report period greater than date in YYYY-MM-DD format. */
				report_period_gt?: string;
				/** Filter by report period less than date in YYYY-MM-DD format. */
				report_period_lt?: string;
				/** Opaque pagination cursor from a previous response's next_page_url. When provided, all other query parameters are ignored: the cursor carries the original request's filters. Treat it as opaque; do not construct or modify it. */
				cursor?: string;
		  }
		| { cursor: string };
	'financials.searchFinancials': {
		/** The maximum number of results to return. */
		limit?: number;
		/** An array of filter objects to apply to the search. */
		filters: Array<{
			/** The field to filter on: a financial statement or financial metrics field, sector, industry, ticker, or chain. Numeric fields take gt, lt, gte, lte, eq and in (a list of numbers). sector, industry, ticker and chain take eq and in (a list of strings). chain keeps the stocks that have a token on… */
			field: string;
			/** The comparison operator. in takes a list in value and works on every field. */
			operator: 'gt' | 'lt' | 'gte' | 'lte' | 'eq' | 'in';
			value: number | string | Array<number | string>;
		}>;
		/** The currency of the statement values to screen. Defaults to USD. */
		currency?: string;
		/** Sort the matches before the limit applies. Without it, results come back sorted by ticker. The sort field is added to every result row. */
		order_by?: {
			/** A numeric filter field to sort by, for example market_cap. Sector, industry and ticker cannot be sorted on. */
			field: string;
			/** Sort direction. Companies with no value for the field come last either way. */
			direction?: 'asc' | 'desc';
		};
		/** Point-in-time screen for backtests: screen on the newest filing each company had made public on or before this date (YYYY-MM-DD). Without it, the screen uses today's latest data. The date must be between coverage_start (2010-03-01) and today. stock_price is not available with as_of. */
		as_of?: string;
	};
	'financials.searchLineItems': {
		/** An array of line items to apply to the search. */
		line_items: Array<string>;
		/** An array of tickers to apply to the search. */
		tickers: Array<string>;
		/** The time period for the financial data. */
		period?: 'annual' | 'quarterly' | 'ttm';
		/** The maximum number of results to return. */
		limit?: number;
	};
	'indexFunds.list': {
		/** The fund's ticker symbol (e.g., `SPY`). Returns that fund's holdings. Mutually exclusive with `holding`. */
		ticker?: string;
		/** A held security's ticker symbol (e.g., `AAPL`). Returns the funds whose latest filing holds it. Mutually exclusive with `ticker`. */
		holding?: string;
		/** Only valid with `ticker`. Returns the fund composition in effect on or before this date (YYYY-MM-DD). Without it, the fund's latest filing is returned. */
		as_of?: string;
		/** Only valid with `ticker`. Filter constituents by instrument type: `equity` or `bond`. Omit for all holdings. */
		asset_class?: 'equity' | 'bond';
		/** The total number of rows to return (default: 50; no maximum). This is the total across all pages, not a page size: each page holds up to 10 records, linked by `next_page_url`. */
		limit?: number;
		/** The number of rows to skip, for pagination (default: 0). */
		offset?: number;
		/** Opaque pagination cursor from a previous response's next_page_url. When provided, all other query parameters are ignored: the cursor carries the original request's filters. Treat it as opaque; do not construct or modify it. */
		cursor?: string;
	};
	'indexFunds.listTickers': Record<string, never>;
	'insiderOwnership.list':
		| {
				/** The ticker symbol of the company. */
				ticker: string;
				/** Filter by insider name (case-insensitive contains). Use the /insider-ownership/names endpoint to get available names for a ticker. */
				name?: string;
				/** Filter by SEC form type: 3 for initial ownership statements, 5 for annual statements (or their amendments 3/A, 5/A). */
				form_type?: '3' | '3/A' | '5' | '5/A';
				/** Filter by exact filing date in YYYY-MM-DD format. */
				filing_date?: string;
				/** Filter by filing date greater than or equal to this date (YYYY-MM-DD). */
				filing_date_gte?: string;
				/** Filter by filing date less than or equal to this date (YYYY-MM-DD). */
				filing_date_lte?: string;
				/** Filter by filing date greater than this date (YYYY-MM-DD). */
				filing_date_gt?: string;
				/** Filter by filing date less than this date (YYYY-MM-DD). */
				filing_date_lt?: string;
				/** The total number of rows to return (default: 10; no maximum). This is the total across all pages, not a page size: each page holds up to 10 records, linked by `next_page_url`. */
				limit?: number;
				/** Opaque pagination cursor from a previous response's next_page_url. When provided, all other query parameters are ignored: the cursor carries the original request's filters. Treat it as opaque; do not construct or modify it. */
				cursor?: string;
		  }
		| { cursor: string };
	'insiderSaleNotices.list': {
		/** Filter by the company's stock ticker (e.g., 'AAPL'). It matches the company, so the share classes of one company give the same notices: 'GOOG' and 'GOOGL' both return every Alphabet notice. */
		ticker?: string;
		/** Filter by seller name. Every word must be in the name, in any order and any case, so a last name alone is enough. */
		name?: string;
		/** Filter by the date the notice was filed: equal to this date (YYYY-MM-DD). */
		filing_date?: string;
		/** Filter by the date the notice was filed: on or after this date (YYYY-MM-DD). */
		filing_date_gte?: string;
		/** Filter by the date the notice was filed: on or before this date (YYYY-MM-DD). */
		filing_date_lte?: string;
		/** Filter by the date the notice was filed: after this date (YYYY-MM-DD). */
		filing_date_gt?: string;
		/** Filter by the date the notice was filed: before this date (YYYY-MM-DD). */
		filing_date_lt?: string;
		/** The maximum number of notices to return (default: 10, max: 1000). This is the total across all pages, not a page size: each page holds up to 10 records, linked by `next_page_url`. */
		limit?: number;
		/** Opaque pagination cursor from a previous response's next_page_url. When provided, all other query parameters are ignored: the cursor carries the original request's filters. Treat it as opaque; do not construct or modify it. */
		cursor?: string;
	};
	'insiderTrades.list':
		| {
				/** The ticker symbol of the company. */
				ticker: string;
				/** The maximum number of transactions to return (default: 10). This is the total across all pages, not a page size: each page holds up to 10 records, linked by `next_page_url`. */
				limit?: number;
				/** Filter by insider name (e.g., 'Jen Hsun Huang'). Use the /insider-trades/names endpoint to get available names for a ticker. */
				name?: string;
				/** Filter by transaction type (e.g., 'Open market sale', 'Gift'). Use the /insider-trades/transaction-types endpoint to get available types. */
				transaction_type?: string;
				/** Filter by SEC form type: 4 for trades, 5 for annual statements (or their amendments 4/A, 5/A). */
				form_type?: '4' | '4/A' | '5' | '5/A';
				/** Filter by exact filing date in YYYY-MM-DD format. */
				filing_date?: string;
				/** Filter by filing date greater than or equal to this date (YYYY-MM-DD). */
				filing_date_gte?: string;
				/** Filter by filing date less than or equal to this date (YYYY-MM-DD). */
				filing_date_lte?: string;
				/** Filter by filing date greater than this date (YYYY-MM-DD). */
				filing_date_gt?: string;
				/** Filter by filing date less than this date (YYYY-MM-DD). */
				filing_date_lt?: string;
				/** Opaque pagination cursor from a previous response's next_page_url. When provided, all other query parameters are ignored: the cursor carries the original request's filters. Treat it as opaque; do not construct or modify it. */
				cursor?: string;
		  }
		| { cursor: string };
	'institutionalHoldings.list': {
		/** The 10-digit zero-padded SEC CIK of the institutional filer. Mutually exclusive with `ticker`. */
		filer_cik?: string;
		/** The held security's ticker symbol. Mutually exclusive with `filer_cik`. Without a `report_period` filter, returns one position per institutional filer whose most recent 13F currently includes this ticker. */
		ticker?: string;
		/** The total number of rows to return (default: 10; no maximum). This is the total across all pages, not a page size: each page holds up to 10 records, linked by `next_page_url`. */
		limit?: number;
		/** Filter by exact report period date in YYYY-MM-DD format. */
		report_period?: string;
		/** Filter by report period greater than or equal to date in YYYY-MM-DD format. */
		report_period_gte?: string;
		/** Filter by report period less than or equal to date in YYYY-MM-DD format. */
		report_period_lte?: string;
		/** Filter by report period greater than date in YYYY-MM-DD format. */
		report_period_gt?: string;
		/** Filter by report period less than date in YYYY-MM-DD format. */
		report_period_lt?: string;
		/** Opaque pagination cursor from a previous response's next_page_url. When provided, all other query parameters are ignored: the cursor carries the original request's filters. Treat it as opaque; do not construct or modify it. */
		cursor?: string;
	};
	'institutionalHoldings.listInvestors': {
		/** Optional case-insensitive prefix to filter filer names (e.g., `BERK`). */
		name?: string;
	};
	'institutionalHoldings.listTickers': Record<string, never>;
	'ipos.list': {
		/** Filter by the proposed ticker symbol from the filing's cover page. */
		ticker?: string;
		/** Filter by the SEC Central Index Key of the filer, with or without leading zeros. */
		cik?: string;
		/** Filter by filing classification: ipo (a real operating company registering to list on an exchange), shell_company, spac, resale, or other. */
		classification?: 'ipo' | 'shell_company' | 'spac' | 'resale' | 'other';
		/** Filter by exact SEC filing date in YYYY-MM-DD format. Rows without a known filing date are excluded. */
		filing_date?: string;
		/** Filter by SEC filing date greater than or equal to date in YYYY-MM-DD format. Rows without a known filing date are excluded. */
		filing_date_gte?: string;
		/** Filter by SEC filing date less than or equal to date in YYYY-MM-DD format. Useful for point-in-time queries: returns only data that was publicly filed by the given date. Rows without a known filing date are excluded. */
		filing_date_lte?: string;
		/** Filter by SEC filing date greater than date in YYYY-MM-DD format. Rows without a known filing date are excluded. */
		filing_date_gt?: string;
		/** Filter by SEC filing date less than date in YYYY-MM-DD format. Rows without a known filing date are excluded. */
		filing_date_lt?: string;
		/** The total number of rows to return (default: 10; no maximum). This is the total across all pages, not a page size: each page holds up to 10 records, linked by `next_page_url`. */
		limit?: number;
		/** Opaque pagination cursor from a previous response's next_page_url. When provided, all other query parameters are ignored: the cursor carries the original request's filters. Treat it as opaque; do not construct or modify it. */
		cursor?: string;
	};
	'kpis.listGuidance':
		| {
				/** The ticker symbol. */
				ticker: string;
				/** Filter to a specific metric. */
				metric_name?: string;
				/** Filter by period type: quarterly or annual. */
				period?: 'quarterly' | 'annual';
				/** Only return guidance on or after this date (YYYY-MM-DD). */
				report_period_gte?: string;
				/** Only return guidance on or before this date (YYYY-MM-DD). */
				report_period_lte?: string;
				/** Number of periods to return. This is the total across all pages, not a page size: each page holds up to 10 records, linked by `next_page_url`. */
				limit?: number;
				/** Opaque pagination cursor from a previous response's next_page_url. When provided, all other query parameters are ignored: the cursor carries the original request's filters. Treat it as opaque; do not construct or modify it. */
				cursor?: string;
		  }
		| { cursor: string };
	'kpis.listMetrics':
		| {
				/** The ticker symbol. */
				ticker: string;
				/** Filter to a specific metric (e.g., load_factor, cet1_ratio). */
				metric_name?: string;
				/** Filter by period type: quarterly or annual. */
				period?: 'quarterly' | 'annual';
				/** Only return metrics on or after this date (YYYY-MM-DD). */
				report_period_gte?: string;
				/** Only return metrics on or before this date (YYYY-MM-DD). */
				report_period_lte?: string;
				/** Number of periods to return. Returns all metrics for the N most recent periods. This is the total across all pages, not a page size: each page holds up to 10 records, linked by `next_page_url`. */
				limit?: number;
				/** Opaque pagination cursor from a previous response's next_page_url. When provided, all other query parameters are ignored: the cursor carries the original request's filters. Treat it as opaque; do not construct or modify it. */
				cursor?: string;
		  }
		| { cursor: string };
	'kpis.listNonGaapMetrics':
		| {
				/** The ticker symbol. */
				ticker: string;
				/** Filter to a specific metric. */
				metric_name?: string;
				/** Filter by period type: quarterly or annual. */
				period?: 'quarterly' | 'annual';
				/** Only return metrics on or after this date (YYYY-MM-DD). */
				report_period_gte?: string;
				/** Only return metrics on or before this date (YYYY-MM-DD). */
				report_period_lte?: string;
				/** Number of periods to return. This is the total across all pages, not a page size: each page holds up to 10 records, linked by `next_page_url`. */
				limit?: number;
				/** Opaque pagination cursor from a previous response's next_page_url. When provided, all other query parameters are ignored: the cursor carries the original request's filters. Treat it as opaque; do not construct or modify it. */
				cursor?: string;
		  }
		| { cursor: string };
	'kpis.listSectors': Record<string, never>;
	'kpis.listTickers': Record<string, never>;
	'macro.getGdp':
		| {
				/** The series id, e.g. real_gdp_growth. Nine quarterly series (real_gdp_growth, real_gdp, nominal_gdp, consumer_spending_contribution, investment_contribution, net_exports_contribution, government_contribution, real_gdi_growth, corporate_profits) and three monthly ones (personal_income,… */
				series: string;
				/** The first period to return, inclusive, in YYYY-MM-DD format; any day inside a quarter or month selects that period. Defaults to five years before end_date when both dates are omitted; omit it with an end_date to get all available history through that date. */
				start_date?: string;
				/** The last period to return, inclusive, in YYYY-MM-DD format. Defaults to today. */
				end_date?: string;
				/** Opaque pagination cursor from a previous response's next_page_url. When provided, all other query parameters are ignored: the cursor carries the original request's filters. Treat it as opaque; do not construct or modify it. */
				cursor?: string;
		  }
		| { cursor: string };
	'macro.getGdpSnapshot': {
		/** Optional series id to return one row instead of all 12, e.g. nominal_gdp. */
		series?: string;
	};
	'macro.getGpuPrices':
		| {
				/** The GPU model: h100, h200, b200, or b300. Use the /macro/gpu-prices/series endpoint to get the list. */
				series: string;
				/** The first day to return, inclusive, in YYYY-MM-DD format. Defaults to 90 days before end_date when both dates are omitted; omit it with an end_date to get all available history through that day. */
				start_date?: string;
				/** The last day to return, inclusive, in YYYY-MM-DD format. Defaults to today. */
				end_date?: string;
				/** Opaque pagination cursor from a previous response's next_page_url. When provided, all other query parameters are ignored: the cursor carries the original request's filters. Treat it as opaque; do not construct or modify it. */
				cursor?: string;
		  }
		| { cursor: string };
	'macro.getGpuPricesSeries': Record<string, never>;
	'macro.getGpuPricesSnapshot': {
		/** Optional GPU model to return one row instead of all four: h100, h200, b200, or b300. */
		series?: string;
	};
	'macro.getInflation':
		| {
				/** The series id, e.g. cpi_all_sa or pce_core_sa. CPI: six concepts (all items, core, food, energy, shelter, services less energy), each seasonally adjusted (_sa) and not (_nsa). PCE: pce_all_sa and pce_core_sa. Use the /macro/inflation/series endpoint to get the list. */
				series: string;
				/** The first month to return, inclusive, in YYYY-MM-DD format; any day inside a month selects that month. Defaults to five years before end_date when both dates are omitted; omit it with an end_date to get all available history through that month. */
				start_date?: string;
				/** The last month to return, inclusive, in YYYY-MM-DD format. Defaults to today. */
				end_date?: string;
				/** Opaque pagination cursor from a previous response's next_page_url. When provided, all other query parameters are ignored: the cursor carries the original request's filters. Treat it as opaque; do not construct or modify it. */
				cursor?: string;
		  }
		| { cursor: string };
	'macro.getInflationSeries': Record<string, never>;
	'macro.getInflationSnapshot': {
		/** Optional series id to return one row instead of all fourteen, e.g. cpi_core_sa or pce_core_sa. */
		series?: string;
	};
	'macro.getInterestRates':
		| {
				/** The central bank code, e.g. FED, ECB, BOJ. Use the /macro/interest-rates/banks endpoint to get the list of available banks. */
				bank: string;
				/** The first date to return, inclusive, in YYYY-MM-DD format. Defaults to five years before end_date when both dates are omitted; omit it with an end_date to get all available history through that date. */
				start_date?: string;
				/** The last date to return, inclusive, in YYYY-MM-DD format. Defaults to today. */
				end_date?: string;
				/** Opaque pagination cursor from a previous response's next_page_url. When provided, all other query parameters are ignored: the cursor carries the original request's filters. Treat it as opaque; do not construct or modify it. */
				cursor?: string;
		  }
		| { cursor: string };
	'macro.getInterestRatesBanks': Record<string, never>;
	'macro.getInterestRatesSnapshot': {
		/** Optional central bank code (e.g., FED, ECB, BOJ) to return one bank only. Use the /macro/interest-rates/banks endpoint to get a list of available banks. */
		bank?: string;
	};
	'macro.getLabor':
		| {
				/** The series id, e.g. payrolls_sa. Eight monthly concepts (payrolls, unemployment_rate, unemployment_rate_u6, participation_rate, hourly_earnings, job_openings, hires, quits) and five weekly ones (initial_claims, initial_claims_4_week, continued_claims, continued_claims_4_week,… */
				series: string;
				/** The first period to return, inclusive, in YYYY-MM-DD format; for a monthly series any day inside a month selects that month. Defaults to five years before end_date when both dates are omitted; omit it with an end_date to get all available history through that date. */
				start_date?: string;
				/** The last period to return, inclusive, in YYYY-MM-DD format. Defaults to today. */
				end_date?: string;
				/** Opaque pagination cursor from a previous response's next_page_url. When provided, all other query parameters are ignored: the cursor carries the original request's filters. Treat it as opaque; do not construct or modify it. */
				cursor?: string;
		  }
		| { cursor: string };
	'macro.getLaborSeries': Record<string, never>;
	'macro.getLaborSnapshot': {
		/** Optional series id to return one row instead of all 24, e.g. unemployment_rate_sa. */
		series?: string;
	};
	'macro.getYieldCurve': {
		/** The first date to return, inclusive, in YYYY-MM-DD format. Defaults to one year before end_date when both dates are omitted; omit it with an end_date to get all available history through that date. */
		start_date?: string;
		/** The last date to return, inclusive, in YYYY-MM-DD format. Defaults to today. */
		end_date?: string;
		/** Opaque pagination cursor from a previous response's next_page_url. When provided, all other query parameters are ignored: the cursor carries the original request's filters. Treat it as opaque; do not construct or modify it. */
		cursor?: string;
	};
	'macro.getYieldCurveSnapshot': Record<string, never>;
	'macro.listGdpSeries': Record<string, never>;
	'metrics.getSnapshot': {
		/** The ticker symbol of the company. */
		ticker?: string;
		/** The Central Index Key (CIK) of the company. Can be used instead of ticker. */
		cik?: string;
		/** The market the company is listed in: `US` (the default), `UK` or `FR`. Any ticker of the company, including a second share class, returns the company's metrics. Price-based values (market cap, enterprise value, valuation ratios, dividend yield) are not yet available for UK tickers. */
		market?: 'US' | 'UK' | 'FR';
		/** Deprecated alias of `market`: `LSE` means `market=UK`. Existing requests keep working. France has no alias: name it with `market=FR`. */
		exchange?: string;
		/** The ISIN (International Securities Identification Number) of a non-US listing. An alternative to `ticker` and `market`. */
		isin?: string;
	};
	'metrics.list':
		| {
				/** The ticker symbol of the company. Required if cik is not provided. */
				ticker?: string;
				/** The Central Index Key (CIK) of the company. Can be used instead of ticker. */
				cik?: string;
				/** The market the company is listed in: `US` (the default), `UK` or `FR`. Any ticker of the company, including a second share class, returns the company's metrics. Price-based values (market cap, enterprise value, valuation ratios, dividend yield) are not yet available for UK tickers. */
				market?: 'US' | 'UK' | 'FR';
				/** Deprecated alias of `market`: `LSE` means `market=UK`. Existing requests keep working. France has no alias: name it with `market=FR`. */
				exchange?: string;
				/** The ISIN (International Securities Identification Number) of a non-US listing. An alternative to `ticker` and `market`. */
				isin?: string;
				/** The time period for the financial data. */
				period: 'annual' | 'quarterly' | 'ttm';
				/** The maximum number of results to return. This is the total across all pages, not a page size: each page holds up to 10 records, linked by `next_page_url`. */
				limit?: number;
				/** Filter by exact report period date in YYYY-MM-DD format. */
				report_period?: string;
				/** Filter by report period greater than or equal to date in YYYY-MM-DD format. */
				report_period_gte?: string;
				/** Filter by report period less than or equal to date in YYYY-MM-DD format. */
				report_period_lte?: string;
				/** Filter by report period greater than date in YYYY-MM-DD format. */
				report_period_gt?: string;
				/** Filter by report period less than date in YYYY-MM-DD format. */
				report_period_lt?: string;
				/** Filter by exact SEC filing date in YYYY-MM-DD format. Rows without a known filing date are excluded. */
				filing_date?: string;
				/** Filter by SEC filing date greater than or equal to date in YYYY-MM-DD format. Rows without a known filing date are excluded. */
				filing_date_gte?: string;
				/** Filter by SEC filing date less than or equal to date in YYYY-MM-DD format. Useful for point-in-time queries: returns only data that was publicly filed by the given date. Rows without a known filing date are excluded. */
				filing_date_lte?: string;
				/** Filter by SEC filing date greater than date in YYYY-MM-DD format. Rows without a known filing date are excluded. */
				filing_date_gt?: string;
				/** Filter by SEC filing date less than date in YYYY-MM-DD format. Rows without a known filing date are excluded. */
				filing_date_lt?: string;
				/** Opaque pagination cursor from a previous response's next_page_url. When provided, all other query parameters are ignored: the cursor carries the original request's filters. Treat it as opaque; do not construct or modify it. */
				cursor?: string;
		  }
		| { cursor: string };
	'metrics.listTickers': {
		/** Limit both lists to one market: `US`, `UK` or `FR`. Omit for every market in `listings` and US tickers in `tickers`. */
		market?: 'US' | 'UK' | 'FR';
		/** Deprecated alias of `market`: `LSE` means `market=UK`. Existing requests keep working. France has no alias: name it with `market=FR`. */
		exchange?: string;
	};
	'news.list': {
		/** The ticker symbol of the company. Omit for broad market news. */
		ticker?: string;
		/** The maximum number of news articles to return (default: 5, max: 10). This is the total across all pages, not a page size: each page holds up to 10 records, linked by `next_page_url`. */
		limit?: number;
		/** Opaque pagination cursor from a previous response's next_page_url. When provided, all other query parameters are ignored: the cursor carries the original request's filters. Treat it as opaque; do not construct or modify it. */
		cursor?: string;
	};
	'politicianTrades.list': {
		/** Filter by stock ticker (e.g., 'NVDA'). Share classes match in both forms: 'BRK.B' and 'BRK-B' give the same trades. */
		ticker?: string;
		/** Filter by member name. Every word must be in the name, in any case, so a last name alone is enough. Use the /politician-trades/names endpoint to get the names. */
		name?: string;
		/** Filter by chamber of Congress. */
		chamber?: 'house' | 'senate';
		/** Filter by type of trade. */
		transaction_type?: 'purchase' | 'sale' | 'exchange';
		/** Filter by the member's two-letter state code (e.g., 'TX'), in any case. */
		state?: string;
		/** Filter by whose account made the trade. */
		owner?: 'self' | 'spouse' | 'joint' | 'dependent_child';
		/** Keep trades whose amount_low is at least this many whole dollars (e.g., 1000001 keeps the $1,000,001 - $5,000,000 range and up). */
		amount_gte?: number;
		/** Filter by the date the report was filed: equal to this date (YYYY-MM-DD). */
		filing_date?: string;
		/** Filter by the date the report was filed: on or after this date (YYYY-MM-DD). */
		filing_date_gte?: string;
		/** Filter by the date the report was filed: on or before this date (YYYY-MM-DD). */
		filing_date_lte?: string;
		/** Filter by the date the report was filed: after this date (YYYY-MM-DD). */
		filing_date_gt?: string;
		/** Filter by the date the report was filed: before this date (YYYY-MM-DD). */
		filing_date_lt?: string;
		/** Filter by the date of the trade: equal to this date (YYYY-MM-DD). */
		transaction_date?: string;
		/** Filter by the date of the trade: on or after this date (YYYY-MM-DD). */
		transaction_date_gte?: string;
		/** Filter by the date of the trade: on or before this date (YYYY-MM-DD). */
		transaction_date_lte?: string;
		/** Filter by the date of the trade: after this date (YYYY-MM-DD). */
		transaction_date_gt?: string;
		/** Filter by the date of the trade: before this date (YYYY-MM-DD). */
		transaction_date_lt?: string;
		/** The order of the trades: filing_date (default) puts the newest disclosure first; transaction_date puts the newest trade first. */
		order_by?: 'filing_date' | 'transaction_date';
		/** The maximum number of trades to return (default: 10, max: 5000). This is the total across all pages, not a page size: each page holds up to 10 records, linked by `next_page_url`. */
		limit?: number;
		/** Opaque pagination cursor from a previous response's next_page_url. When provided, all other query parameters are ignored: the cursor carries the original request's filters. Treat it as opaque; do not construct or modify it. */
		cursor?: string;
	};
	'prices.getPriceBeta': {
		/** The ticker symbol. */
		ticker: string;
	};
	'prices.getPriceSnapshotMarket': Record<string, never>;
	'prices.getPriceSnapshotTickers': Record<string, never>;
	'prices.getSnapshot': {
		/** The stock ticker symbol (e.g. AAPL, MSFT). */
		ticker: string;
	};
	'prices.list':
		| {
				/** The stock ticker symbol (e.g. AAPL, MSFT). */
				ticker: string;
				/** The time interval for the price data. */
				interval: 'day' | 'week' | 'month' | 'year';
				/** The start date for the price data (format: YYYY-MM-DD). */
				start_date: string;
				/** The end date for the price data (format: YYYY-MM-DD). */
				end_date: string;
				/** Opaque pagination cursor from a previous response's next_page_url. When provided, all other query parameters are ignored: the cursor carries the original request's filters. Treat it as opaque; do not construct or modify it. */
				cursor?: string;
		  }
		| { cursor: string };
	'prices.listTickers': Record<string, never>;
	'tokenizedStocks.getMarketSnapshot': Record<string, never>;
	'tokenizedStocks.getSnapshot': {
		/** The token's symbol in its exact letter case (e.g. `NVDAc`), or its address on Base (`base:0xb200...108c`, with or without `base:`). A stock ticker such as `NVDA` returns `400`. `GET /tokenized-stocks` lists the tokens, free and with no key. */
		ticker: string;
	};
};

export type FinancialDatasetsOperationOutputs = {
	'activistOwnership.list': FinancialDatasetsActivistOwnershipResponse;
	'beneficialOwnership.list': FinancialDatasetsBeneficialOwnershipResponse;
	'companies.getCompanyFacts': FinancialDatasetsCompanyFactsResponse;
	'companies.listCiks': FinancialDatasetsCiksResponse;
	'companies.listTickers': FinancialDatasetsTickersResponse;
	'earnings.list': FinancialDatasetsEarningsResponse;
	'earnings.listTickers': FinancialDatasetsTickersResponse;
	'filings.getFilingItemsRequestResult':
		| FinancialDatasetsFilingItemsRequestProcessing
		| FinancialDatasetsFilingItemsResponse
		| FinancialDatasetsFilingItemsRequestFailed;
	'filings.getItems':
		| FinancialDatasetsFilingItemsResponse
		| FinancialDatasetsFilingItemsAccepted;
	'filings.list': FinancialDatasetsFilingsResponse;
	'filings.listCiks': FinancialDatasetsCiksResponse;
	'filings.listItemTypes': Record<
		string,
		Array<{
			name?: string | null;
			title?: string | null;
			description?: string | null;
		}>
	>;
	'filings.listTickers': FinancialDatasetsTickersResponse;
	'filings.listTypes': {
		filing_types?: Array<string> | null;
	};
	'financials.getAllAsReportedFinancials': FinancialDatasetsAsReportedFinancialsResponse;
	'financials.getAllFinancialStatements': FinancialDatasetsFinancialsResponse;
	'financials.getAllSegmentedFinancials': FinancialDatasetsSegmentedFinancialsResponse;
	'financials.getBalanceSheetAsReported': FinancialDatasetsAsReportedBalanceSheetsResponse;
	'financials.getBalanceSheetSegments': FinancialDatasetsBalanceSheetSegmentsResponse;
	'financials.getBalanceSheets': FinancialDatasetsBalanceSheetResponse;
	'financials.getCashFlowStatementAsReported': FinancialDatasetsAsReportedCashFlowStatementsResponse;
	'financials.getCashFlowStatementSegments': FinancialDatasetsCashFlowStatementSegmentsResponse;
	'financials.getCashFlowStatements': FinancialDatasetsCashFlowStatementResponse;
	'financials.getCustomerConcentrations': FinancialDatasetsCustomerConcentrationsResponse;
	'financials.getDebtSchedule': FinancialDatasetsDebtSchedulesResponse;
	'financials.getDeferredRevenue': FinancialDatasetsDeferredRevenueResponse;
	'financials.getEquityInvestments': FinancialDatasetsEquityInvestmentsResponse;
	'financials.getIncomeStatementAsReported': FinancialDatasetsAsReportedIncomeStatementsResponse;
	'financials.getIncomeStatementSegments': FinancialDatasetsIncomeStatementSegmentsResponse;
	'financials.getIncomeStatements': FinancialDatasetsIncomeStatementResponse;
	'financials.getIncomeTaxes': FinancialDatasetsIncomeTaxesResponse;
	'financials.getInventory': FinancialDatasetsInventoryResponse;
	'financials.getInvestmentSecurities': FinancialDatasetsInvestmentSecuritiesResponse;
	'financials.getLeases': FinancialDatasetsLeasesResponse;
	'financials.getMergersAndAcquisitions': FinancialDatasetsMergersAndAcquisitionsResponse;
	'financials.getScreenerFilters': {
		metrics?: Record<string, FinancialDatasetsJsonValue> | null;
		operators?: Array<string> | null;
	};
	'financials.getSegmentCosts': FinancialDatasetsSegmentCostsResponse;
	'financials.getShareRepurchases': FinancialDatasetsShareRepurchasesResponse;
	'financials.getStockBasedCompensation': FinancialDatasetsStockBasedCompensationResponse;
	'financials.searchFinancials': FinancialDatasetsFinancialsScreenerResponse;
	'financials.searchLineItems': FinancialDatasetsFinancialsSearchResponse;
	'indexFunds.list':
		| FinancialDatasetsIndexFundHoldingsResponse
		| FinancialDatasetsIndexFundsForHoldingResponse;
	'indexFunds.listTickers': FinancialDatasetsIndexFundsTickersResponse;
	'insiderOwnership.list': FinancialDatasetsInsiderOwnershipResponse;
	'insiderSaleNotices.list': FinancialDatasetsInsiderSaleNoticesResponse;
	'insiderTrades.list': FinancialDatasetsInsiderTradesResponse;
	'institutionalHoldings.list': FinancialDatasetsInstitutionalHoldingsResponse;
	'institutionalHoldings.listInvestors': FinancialDatasetsInstitutionalHoldingsInvestorsResponse;
	'institutionalHoldings.listTickers': FinancialDatasetsInstitutionalHoldingsTickersResponse;
	'ipos.list': FinancialDatasetsIposResponse;
	'kpis.listGuidance': FinancialDatasetsKPIGuidanceResponse;
	'kpis.listMetrics': FinancialDatasetsKPIMetricsResponse;
	'kpis.listNonGaapMetrics': FinancialDatasetsKPINonGAAPResponse;
	'kpis.listSectors': {
		resource?: string | null;
		sectors?: Array<string> | null;
	};
	'kpis.listTickers': {
		resource?: string | null;
		tickers?: Array<string> | null;
	};
	'macro.getGdp': FinancialDatasetsGDPResponse;
	'macro.getGdpSnapshot': FinancialDatasetsGDPSnapshotResponse;
	'macro.getGpuPrices': FinancialDatasetsGpuPricesResponse;
	'macro.getGpuPricesSeries': FinancialDatasetsGpuPricesSeriesResponse;
	'macro.getGpuPricesSnapshot': FinancialDatasetsGpuPricesSnapshotResponse;
	'macro.getInflation': FinancialDatasetsInflationResponse;
	'macro.getInflationSeries': FinancialDatasetsInflationSeriesResponse;
	'macro.getInflationSnapshot': FinancialDatasetsInflationSnapshotResponse;
	'macro.getInterestRates': FinancialDatasetsInterestRatesResponse;
	'macro.getInterestRatesBanks': {
		resource?: string | null;
		banks?: Array<string> | null;
	};
	'macro.getInterestRatesSnapshot': FinancialDatasetsInterestRatesResponse;
	'macro.getLabor': FinancialDatasetsLaborResponse;
	'macro.getLaborSeries': FinancialDatasetsLaborSeriesResponse;
	'macro.getLaborSnapshot': FinancialDatasetsLaborSnapshotResponse;
	'macro.getYieldCurve': FinancialDatasetsYieldCurveResponse;
	'macro.getYieldCurveSnapshot': FinancialDatasetsYieldCurveSnapshotResponse;
	'macro.listGdpSeries': FinancialDatasetsGDPSeriesResponse;
	'metrics.getSnapshot': FinancialDatasetsFinancialMetricSnapshotResponse;
	'metrics.list': FinancialDatasetsFinancialMetricsResponse;
	'metrics.listTickers': FinancialDatasetsListingsTickersResponse;
	'news.list': FinancialDatasetsNewsResponse;
	'politicianTrades.list': FinancialDatasetsPoliticianTradesResponse;
	'prices.getPriceBeta': FinancialDatasetsBetaResponse;
	'prices.getPriceSnapshotMarket': FinancialDatasetsPriceSnapshotMarketResponse;
	'prices.getPriceSnapshotTickers': FinancialDatasetsTickersResponse;
	'prices.getSnapshot': FinancialDatasetsPriceSnapshotResponse;
	'prices.list': FinancialDatasetsPricesResponse;
	'prices.listTickers': FinancialDatasetsTickersResponse;
	'tokenizedStocks.getMarketSnapshot': FinancialDatasetsTokenPriceSnapshotMarketResponse;
	'tokenizedStocks.getSnapshot': FinancialDatasetsTokenPriceSnapshotResponse;
};
