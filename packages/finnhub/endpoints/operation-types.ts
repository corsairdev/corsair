// Generated from Finnhub's OpenAPI spec (https://finnhub.io/static/swagger.json,
// fetched 2026-12-08); finnhub-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

export type FinnhubJsonValue =
	| null
	| boolean
	| number
	| string
	| FinnhubJsonValue[]
	| { [key: string]: FinnhubJsonValue | undefined };

export const FINNHUB_OPERATION_IDS = [
	'airlines.getPriceIndex',
	'banks.listBranches',
	'bonds.getPrice',
	'bonds.getProfile',
	'bonds.getTick',
	'bonds.getYieldCurve',
	'calendars.getEarnings',
	'calendars.getEconomic',
	'calendars.getFdaMeetings',
	'calendars.getIpo',
	'copilot.chat',
	'corporateActions.getIsinChange',
	'corporateActions.getSymbolChange',
	'crypto.getCandle',
	'crypto.getExchange',
	'crypto.getProfile',
	'crypto.getSymbol',
	'economics.getCode',
	'economics.getSeries',
	'economics.listCountries',
	'etfs.getAllocation',
	'etfs.getCountry',
	'etfs.getHoldings',
	'etfs.getProfile',
	'etfs.getSector',
	'forex.getCandle',
	'forex.getExchange',
	'forex.getRates',
	'forex.getSymbol',
	'globalFilings.download',
	'globalFilings.getFilter',
	'globalFilings.search',
	'globalFilings.searchInFiling',
	'health.getUs',
	'indices.getConstituents',
	'institutional.getOwnership',
	'institutional.getPortfolio',
	'institutional.getProfile',
	'mutualFunds.getCountry',
	'mutualFunds.getEet',
	'mutualFunds.getEetPai',
	'mutualFunds.getHoldings',
	'mutualFunds.getProfile',
	'mutualFunds.getSector',
	'news.getSentiment',
	'news.listCompany',
	'news.listMarket',
	'news.listPressReleases',
	'sectors.getMetrics',
	'stocks.getBasicDividends',
	'stocks.getBbo',
	'stocks.getBidask',
	'stocks.getCandle',
	'stocks.getCapexEstimate',
	'stocks.getCompanyProfile',
	'stocks.getCompanyProfileBasic',
	'stocks.getCongressionalTrading',
	'stocks.getDividend',
	'stocks.getDpsEstimate',
	'stocks.getEarnings',
	'stocks.getEarningsCallLive',
	'stocks.getEarningsQualityScore',
	'stocks.getEbitEstimate',
	'stocks.getEbitdaEstimate',
	'stocks.getEpsEstimate',
	'stocks.getEsg',
	'stocks.getExecutive',
	'stocks.getFcfEstimate',
	'stocks.getFilings',
	'stocks.getFilingsSentiment',
	'stocks.getFinancials',
	'stocks.getFinancialsReported',
	'stocks.getFundOwnership',
	'stocks.getGrossIncomeEstimate',
	'stocks.getHistoricalEmployeeCount',
	'stocks.getHistoricalEsg',
	'stocks.getHistoricalMarketCap',
	'stocks.getHistoricalPriceTarget',
	'stocks.getInsiderSentiment',
	'stocks.getInsiderTransactions',
	'stocks.getInvestmentTheme',
	'stocks.getLobbying',
	'stocks.getMarketHoliday',
	'stocks.getMarketStatus',
	'stocks.getMetric',
	'stocks.getNetIncomeEstimate',
	'stocks.getNewsroom',
	'stocks.getOcfEstimate',
	'stocks.getOwnership',
	'stocks.getPeers',
	'stocks.getPresentation',
	'stocks.getPretaxIncomeEstimate',
	'stocks.getPriceMetric',
	'stocks.getPriceTarget',
	'stocks.getQuote',
	'stocks.getRecommendation',
	'stocks.getRevenueBreakdown',
	'stocks.getRevenueBreakdownAndKpis',
	'stocks.getRevenueEstimate',
	'stocks.getSimilarityIndex',
	'stocks.getSocialSentiment',
	'stocks.getSplit',
	'stocks.getSupplyChain',
	'stocks.getSymbol',
	'stocks.getTick',
	'stocks.getTranscript',
	'stocks.getUpgradeDowngrade',
	'stocks.getUsaSpending',
	'stocks.getUsptoPatent',
	'stocks.getVisaApplication',
	'stocks.listTranscripts',
	'symbols.search',
	'technicalAnalysis.getIndicator',
	'technicalAnalysis.getPattern',
	'technicalAnalysis.getSupportResistance',
	'technicalAnalysis.getTechnicalIndicator',
] as const;

export type FinnhubOperationId = (typeof FINNHUB_OPERATION_IDS)[number];

export type FinnhubAIChatMessageInput = {
	/** Role system/user */
	role?: string;
	/** Content */
	content?: string;
};

export type FinnhubAIChatResponse = {
	/** Chat ID. */
	chatId?: string | null;
	/** Response text. */
	content?: string | null;
	/** Query summary */
	querySummary?: string | null;
	/** Related queries. */
	relatedQueries?: Array<Record<string, FinnhubJsonValue> | string> | null;
	/** List of tickers mentioned. */
	tickers?: Array<Record<string, FinnhubJsonValue>> | null;
	/** Sources. */
	sources?: Array<Record<string, FinnhubJsonValue>> | null;
	/** Widgets. */
	widgets?: Array<Record<string, FinnhubJsonValue> | string> | null;
};

export type FinnhubAggregateIndicators = {
	/** Number of indicator signals strong buy, buy, neutral, sell, strong sell signals. */
	technicalAnalysis?: FinnhubTechnicalAnalysis | null;
	/** Whether the market is trending. */
	trend?: FinnhubTrend | null;
};

export type FinnhubAirlinePriceIndex = {
	/** Date */
	date?: string | null;
	/** Price Index */
	priceIndex?: number | null;
	/** Daily average ticket price. */
	dailyAvgPrice?: number | null;
};

export type FinnhubAirlinePriceIndexData = {
	/** Array of price index. */
	data?: Array<FinnhubAirlinePriceIndex> | null;
	/** Airline name */
	airline?: string | null;
	/** From date */
	from?: string | null;
	/** To date */
	to?: string | null;
};

export type FinnhubBankBranchData = {
	/** Branch ID */
	branchId?: string | null;
	/** Branch address */
	address?: string | null;
	/** State */
	state?: string | null;
	/** Zip code */
	zipCode?: string | null;
	/** Date opened */
	date?: string | null;
};

export type FinnhubBankBranchRes = {
	/** Array of branches. */
	data?: Array<FinnhubBankBranchData> | null;
	/** Symbol */
	symbol?: string | null;
};

export type FinnhubBasicFinancials = {
	/** Symbol of the company. */
	symbol?: string | null;
	/** Metric type. */
	metricType?: string | null;
	/** Map key-value pair of time-series ratios. */
	series?: FinnhubMetricSeriesMap | null;
	/** Map key-value pair of key ratios and metrics. */
	metric?: FinnhubMetricMap | null;
};

export type FinnhubBondCandles = {
	/** List of close prices for returned candles. */
	c?: Array<number> | null;
	/** List of timestamp for returned candles. */
	t?: Array<number> | null;
	/** Status of the response. This field can either be ok or no_data. */
	s?: string | null;
};

export type FinnhubBondProfile = {
	/** ISIN. */
	isin?: string | null;
	/** Cusip. */
	cusip?: string | null;
	/** FIGI. */
	figi?: string | null;
	/** Coupon. */
	coupon?: number | null;
	/** Period. */
	maturityDate?: string | null;
	/** Offering price. */
	offeringPrice?: number | null;
	/** Issue date. */
	issueDate?: string | null;
	/** Bond type. */
	bondType?: string | null;
	/** Bond type. */
	debtType?: string | null;
	/** Industry. */
	industryGroup?: string | null;
	/** Sub-Industry. */
	industrySubGroup?: string | null;
	/** Asset. */
	asset?: string | null;
	/** Asset. */
	assetType?: string | null;
	/** Dated date. */
	datedDate?: string | null;
	/** First coupon date. */
	firstCouponDate?: string | null;
	/** Offering amount. */
	originalOffering?: number | null;
	/** Outstanding amount. */
	amountOutstanding?: number | null;
	/** Payment frequency. */
	paymentFrequency?: string | null;
	/** Security level. */
	securityLevel?: string | null;
	/** Callable. */
	callable?: boolean | null;
	/** Coupon type. */
	couponType?: string | null;
};

export type FinnhubBondTickData = {
	/** Number of ticks skipped. */
	skip?: number | null;
	/** Number of ticks returned. If <code>count</code> < <code>limit</code>, all data for that date has been returned. */
	count?: number | null;
	/** Total number of ticks for that date. */
	total?: number | null;
	/** List of volume data. */
	v?: Array<number> | null;
	/** List of price data. */
	p?: Array<number> | null;
	/** List of yield data. */
	y?: Array<number> | null;
	/** List of timestamp in UNIX ms. */
	t?: Array<number> | null;
	/** List of values showing the side (Buy/sell) of each trade. List of supported values: <a target="_blank" href="https://docs.google.com/spreadsheets/d/1O3aueXSPOqo7Iuyz4PqDG6yZunHsX8BTefZ2kFk5pz4/edit?usp=sharing",>here</a> */
	si?: Array<string> | null;
	/** List of values showing the counterparty of each trade. List of supported values: <a target="_blank" href="https://docs.google.com/spreadsheets/d/1O3aueXSPOqo7Iuyz4PqDG6yZunHsX8BTefZ2kFk5pz4/edit?usp=sharing",>here</a> */
	cp?: Array<string> | null;
	/** List of values showing the reporting party of each trade. List of supported values: <a target="_blank" href="https://docs.google.com/spreadsheets/d/1O3aueXSPOqo7Iuyz4PqDG6yZunHsX8BTefZ2kFk5pz4/edit?usp=sharing",>here</a> */
	rp?: Array<string> | null;
	/** ATS flag. Y or empty */
	ats?: Array<string> | null;
	/** List of trade conditions. A comprehensive list of trade conditions code can be found <a target="_blank" href="https://docs.google.com/spreadsheets/d/1O3aueXSPOqo7Iuyz4PqDG6yZunHsX8BTefZ2kFk5pz4/edit?usp=sharing">here</a> */
	c?: Array<Array<string>> | null;
};

export type FinnhubBondYieldCurve = {
	/** Array of data. */
	data?: Array<FinnhubBondYieldCurveInfo> | null;
	/** Bond's code */
	code?: string | null;
};

export type FinnhubBondYieldCurveInfo = {
	/** Date of the reading */
	d?: string | null;
	/** Value */
	v?: number | null;
};

export type FinnhubBreakdownItem = {
	/** Access number of the report from which the data is sourced. */
	accessNumber?: string | null;
	/** Revenue breakdown. */
	breakdown?: FinnhubBreakdownItemMap | null;
};

export type FinnhubBreakdownItemMap = Record<string, FinnhubJsonValue>;

export type FinnhubCapexEstimates = {
	/** List of estimates */
	data?: Array<FinnhubCapexEstimatesInfo> | null;
	/** Frequency: annual or quarterly. */
	freq?: string | null;
	/** Company symbol. */
	symbol?: string | null;
};

export type FinnhubCapexEstimatesInfo = {
	/** Average capex estimates including Finnhub's proprietary estimates. */
	capexAvg?: number | null;
	/** Highest estimate. */
	capexHigh?: number | null;
	/** Lowest estimate. */
	capexLow?: number | null;
	/** Number of Analysts. */
	numberAnalysts?: number | null;
	/** Period. */
	period?: string | null;
	/** Fiscal year. */
	year?: number | null;
	/** Fiscal quarter. */
	quarter?: number | null;
};

export type FinnhubCompany = {
	/** Executive name */
	name?: string | null;
	/** Age */
	age?: number | null;
	/** Title */
	title?: string | null;
	/** Year first appointed as executive/director of the company */
	since?: string | null;
	/** Sex */
	sex?: string | null;
	/** Total compensation */
	compensation?: number | null;
	/** Compensation currency */
	currency?: string | null;
};

export type FinnhubCompanyESG = {
	/** symbol */
	symbol?: string | null;
	/** Total ESG Score */
	totalESGScore?: number | null;
	/** Environment Score */
	environmentScore?: number | null;
	/** Governance Score */
	governanceScore?: number | null;
	/** Social Score */
	socialScore?: number | null;
	/** Map key-value pair of key ESG data points. */
	data?: FinnhubCompanyESGMap | null;
};

export type FinnhubCompanyESG2 = {
	/** Total ESG Score */
	totalESGScore?: number | null;
	/** Environment Score */
	environmentScore?: number | null;
	/** Governance Score */
	governanceScore?: number | null;
	/** Social Score */
	socialScore?: number | null;
	/** Map key-value pair of key ESG data points. */
	data?: FinnhubCompanyESGMap | null;
	/** Period */
	period?: string | null;
};

export type FinnhubCompanyESGMap = Record<string, FinnhubJsonValue>;

export type FinnhubCompanyEarningsQualityScore = {
	/** Symbol */
	symbol?: string | null;
	/** Frequency */
	freq?: string | null;
	/** Array of earnings quality score. */
	data?: Array<FinnhubCompanyEarningsQualityScoreData> | null;
};

export type FinnhubCompanyEarningsQualityScoreData = {
	/** Period */
	period?: string | null;
	/** Growth Score */
	growth?: number | null;
	/** Profitability Score */
	profitability?: number | null;
	/** Cash Generation and Capital Allocation */
	cashGenerationCapitalAllocation?: number | null;
	/** Leverage Score */
	leverage?: number | null;
	/** Total Score */
	score?: number | null;
	/** Letter Score */
	letterScore?: string | null;
};

export type FinnhubCompanyExecutive = {
	/** Company symbol. */
	symbol?: string | null;
	/** Array of company's executives and members of the Board. */
	executive?: Array<FinnhubCompany> | null;
};

export type FinnhubCompanyNews = {
	/** News category. */
	category?: string | null;
	/** Published time in UNIX timestamp. */
	datetime?: number | null;
	/** News headline. */
	headline?: string | null;
	/** News ID. This value can be used for <code>minId</code> params to get the latest news only. */
	id?: number | null;
	/** Thumbnail image URL. */
	image?: string | null;
	/** Related stocks and companies mentioned in the article. */
	related?: string | null;
	/** News source. */
	source?: string | null;
	/** News summary. */
	summary?: string | null;
	/** URL of the original article. */
	url?: string | null;
};

export type FinnhubCompanyNewsStatistics = {
	articlesInLastWeek?: number | null;
	buzz?: number | null;
	weeklyAverage?: number | null;
};

export type FinnhubCompanyProfile = {
	/** Company name alias. */
	alias?: Array<string> | null;
	/** Address of company's headquarter. */
	address?: string | null;
	/** City of company's headquarter. */
	city?: string | null;
	/** Country of company's headquarter. */
	country?: string | null;
	/** Currency used in company filings and financials. */
	currency?: string | null;
	/** Currency used in Estimates data. */
	estimateCurrency?: string | null;
	/** Currency used in market capitalization. */
	marketCapCurrency?: string | null;
	/** CUSIP number. */
	cusip?: string | null;
	/** Sedol number. */
	sedol?: string | null;
	/** Company business summary. */
	description?: string | null;
	/** Listed exchange. */
	exchange?: string | null;
	/** ISIN number. */
	isin?: string | null;
	/** LEI number. */
	lei?: string | null;
	/** Investor relations website. */
	irUrl?: string | null;
	/** NAICS national industry. */
	naicsNationalIndustry?: string | null;
	/** NAICS industry. */
	naics?: string | null;
	/** NAICS sector. */
	naicsSector?: string | null;
	/** NAICS subsector. */
	naicsSubsector?: string | null;
	/** Company name. */
	name?: string | null;
	/** Company phone number. */
	phone?: string | null;
	/** State of company's headquarter. */
	state?: string | null;
	/** Company symbol/ticker as used on the listed exchange. */
	ticker?: string | null;
	/** Company website. */
	weburl?: string | null;
	/** IPO date. */
	ipo?: string | null;
	/** Market Capitalization. */
	marketCapitalization?: number | null;
	/** Number of oustanding shares. */
	shareOutstanding?: number | null;
	/** Total number of employees */
	employeeTotal?: (number | string) | null;
	/** Logo image. */
	logo?: string | null;
	/** Finnhub industry classification. */
	finnhubIndustry?: string | null;
};

export type FinnhubCompanyProfile2 = {
	/** Country of company's headquarter. */
	country?: string | null;
	/** Currency used in company filings. */
	currency?: string | null;
	/** Listed exchange. */
	exchange?: string | null;
	/** Company name. */
	name?: string | null;
	/** Company symbol/ticker as used on the listed exchange. */
	ticker?: string | null;
	/** IPO date. */
	ipo?: string | null;
	/** Market Capitalization. */
	marketCapitalization?: number | null;
	/** Number of oustanding shares. */
	shareOutstanding?: number | null;
	/** Logo image. */
	logo?: string | null;
	/** Company phone number. */
	phone?: string | null;
	/** Company website. */
	weburl?: string | null;
	/** Finnhub industry classification. */
	finnhubIndustry?: string | null;
};

export type FinnhubCongressionalTrading = {
	/** Symbol of the company. */
	symbol?: string | null;
	/** Array of stock trades. */
	data?: Array<FinnhubCongressionalTransaction> | null;
};

export type FinnhubCongressionalTransaction = {
	/** Transaction amount from. */
	amountFrom?: number | null;
	/** Transaction amount to. */
	amountTo?: number | null;
	/** Asset name. */
	assetName?: string | null;
	/** Filing date. */
	filingDate?: string | null;
	/** Name of the representative. */
	name?: string | null;
	/** Owner Type. */
	ownerType?: string | null;
	/** Position. */
	position?: string | null;
	/** Symbol. */
	symbol?: string | null;
	/** Transaction date. */
	transactionDate?: string | null;
	/** Transaction type <code>Sale</code> or <code>Purchase</code>. */
	transactionType?: string | null;
};

export type FinnhubCountryMetadata = {
	/** Country name */
	country?: string | null;
	/** Alpha 2 code */
	code2?: string | null;
	/** Alpha 3 code */
	code3?: string | null;
	/** UN code */
	codeNo?: string | null;
	/** Currency name */
	currency?: string | null;
	/** Currency code */
	currencyCode?: string | null;
	/** Region */
	region?: string | null;
	/** Sub-Region */
	subRegion?: string | null;
	/** Credit rating. */
	rating?: string | null;
	/** Default spread */
	defaultSpread?: number | null;
	/** Country risk premium */
	countryRiskPremium?: number | null;
	/** Equity risk premium */
	equityRiskPremium?: number | null;
	/** Flag image */
	logo?: string | null;
};

export type FinnhubCovidInfo = {
	/** State. */
	state?: string | null;
	/** Number of confirmed cases. */
	case?: number | null;
	/** Number of confirmed deaths. */
	death?: number | null;
	/** Updated time. */
	updated?: string | null;
};

export type FinnhubCryptoCandles = {
	/** List of open prices for returned candles. */
	o?: Array<number> | null;
	/** List of high prices for returned candles. */
	h?: Array<number> | null;
	/** List of low prices for returned candles. */
	l?: Array<number> | null;
	/** List of close prices for returned candles. */
	c?: Array<number> | null;
	/** List of volume data for returned candles. */
	v?: Array<number> | null;
	/** List of timestamp for returned candles. */
	t?: Array<number> | null;
	/** Status of the response. This field can either be ok or no_data. */
	s?: string | null;
};

export type FinnhubCryptoProfile = {
	/** Long name. */
	longName?: string | null;
	/** Name. */
	name?: string | null;
	/** Description. */
	description?: string | null;
	/** Project's website. */
	website?: string | null;
	/** Market capitalization. */
	marketCap?: number | null;
	/** Total supply. */
	totalSupply?: number | null;
	/** Max supply. */
	maxSupply?: number | null;
	/** Circulating supply. */
	circulatingSupply?: number | null;
	/** Logo image. */
	logo?: string | null;
	/** Launch date. */
	launchDate?: string | null;
	/** Proof type. */
	proofType?: string | null;
};

export type FinnhubCryptoSymbol = {
	/** Symbol description */
	description?: string | null;
	/** Display symbol name. */
	displaySymbol?: string | null;
	/** Unique symbol used to identify this symbol used in <code>/crypto/candle</code> endpoint. */
	symbol?: string | null;
};

export type FinnhubDevelopment = {
	/** Company symbol. */
	symbol?: string | null;
	/** Published time in <code>YYYY-MM-DD HH:MM:SS</code> format. */
	datetime?: string | null;
	/** Development headline. */
	headline?: string | null;
	/** Development description. */
	description?: string | null;
	/** URL. */
	url?: string | null;
};

export type FinnhubDividends = {
	/** Symbol. */
	symbol?: string | null;
	/** Ex-Dividend date. */
	date?: string | null;
	/** Amount in local currency. */
	amount?: number | null;
	/** Adjusted dividend. */
	adjustedAmount?: number | null;
	/** Pay date. */
	payDate?: string | null;
	/** Record date. */
	recordDate?: string | null;
	/** Declaration date. */
	declarationDate?: string | null;
	/** Currency. */
	currency?: string | null;
	/** <p>Dividend frequency. Can be 1 of the following values:</p><ul> <li><code>0: Annually</code></li> <li><code>1: Monthly</code></li> <li><code>2: Quarterly</code></li> <li><code>3: Semi-annually</code></li> <li><code>4: Other/Unknown</code></li> <li><code>5: Bimonthly</code></li> <li><code>6:… */
	freq?: string | null;
};

export type FinnhubDividends2 = {
	/** Symbol */
	symbol?: string | null;
	data?: Array<FinnhubDividends2Info> | null;
};

export type FinnhubDividends2Info = {
	/** Ex-Dividend date. */
	exDate?: string | null;
	/** Amount in local currency. */
	amount?: number | null;
};

export type FinnhubDocumentResponse = {
	/** AlphaResearch internal document id. */
	documentId?: string | null;
	/** Title for this document. */
	title?: string | null;
	/** Number of hit in this document */
	hits?: string | null;
	/** Link to render this document */
	url?: string | null;
	/** Format of this document (can be html or pdf) */
	format?: string | null;
	/** Highlighted excerpts for this document */
	excerpts?: Array<FinnhubExcerptResponse> | null;
};

export type FinnhubDpsEstimates = {
	/** List of estimates */
	data?: Array<FinnhubDpsEstimatesInfo> | null;
	/** Frequency: annual or quarterly. */
	freq?: string | null;
	/** Company symbol. */
	symbol?: string | null;
};

export type FinnhubDpsEstimatesInfo = {
	/** Average DPS estimates including Finnhub's proprietary estimates. */
	dpsAvg?: number | null;
	/** Highest estimate. */
	dpsHigh?: number | null;
	/** Lowest estimate. */
	dpsLow?: number | null;
	/** Number of Analysts. */
	numberAnalysts?: number | null;
	/** Period. */
	period?: string | null;
	/** Fiscal year. */
	year?: number | null;
	/** Fiscal quarter. */
	quarter?: number | null;
};

export type FinnhubETFAllocationData = {
	/** Percentage of stocks classified as Large Blend. */
	largeBlend?: number | null;
	/** Percentage of stocks classified as Large Growth. */
	largeGrowth?: number | null;
	/** Percentage of stocks classified as Large Value. */
	largeValue?: number | null;
	/** Percentage of stocks classified as Mid-cap Blend. */
	midBlend?: number | null;
	/** Percentage of stocks classified as Mid-cap Growth. */
	midGrowth?: number | null;
	/** Percentage of stocks classified as Mid-cap Value. */
	midValue?: number | null;
	/** Percentage of stocks classified as Small-cap Blend. */
	smallBlend?: number | null;
	/** Percentage of stocks classified as Small-cap Growth. */
	smallGrowth?: number | null;
	/** Percentage of stocks classified as Small-cap Value. */
	smallValue?: number | null;
};

export type FinnhubETFCountryExposureData = {
	/** Country */
	country?: string | null;
	/** Percent of exposure. */
	exposure?: number | null;
};

export type FinnhubETFHoldingsData = {
	/** Symbol description */
	symbol?: string | null;
	/** Security name */
	name?: string | null;
	/** ISIN. */
	isin?: string | null;
	/** CUSIP. */
	cusip?: string | null;
	/** Number of shares owned by the ETF. */
	share?: number | null;
	/** Portfolio's percent */
	percent?: number | null;
	/** Market value */
	value?: number | null;
	/** Asset type. Can be 1 of the following values: <code>Equity</code>, <code>ETP</code>, <code>Fund</code>, <code>Bond</code>, <code>Other</code> or empty. */
	assetType?: string | null;
};

export type FinnhubETFProfileData = {
	/** Name */
	name?: string | null;
	/** Asset Class. */
	assetClass?: string | null;
	/** Investment Segment. */
	investmentSegment?: string | null;
	/** AUM. */
	aum?: number | null;
	/** NAV. */
	nav?: number | null;
	/** NAV currency. */
	navCurrency?: string | null;
	/** Expense ratio. For non-US funds, this is the <a href="https://www.esma.europa.eu/sites/default/files/library/2015/11/09_1028_final_kid_ongoing_charges_methodology_for_publication_u_2_.pdf" target="_blank">KID ongoing charges<a/>. */
	expenseRatio?: number | null;
	/** Tracking Index. */
	trackingIndex?: string | null;
	/** ETF issuer. */
	etfCompany?: string | null;
	/** ETF domicile. */
	domicile?: string | null;
	/** Inception date. */
	inceptionDate?: string | null;
	/** ETF's website. */
	website?: string | null;
	/** Logo. */
	logo?: string | null;
	/** ISIN. */
	isin?: string | null;
	/** CUSIP. */
	cusip?: string | null;
	/** P/E. */
	priceToEarnings?: number | null;
	/** P/B. */
	priceToBook?: number | null;
	/** 30-day average volume. */
	avgVolume?: number | null;
	/** ETF's description. */
	description?: string | null;
	/** Whether the ETF is inverse */
	isInverse?: boolean | null;
	/** Whether the ETF is leveraged */
	isLeveraged?: boolean | null;
	/** Leverage factor. */
	leverageFactor?: number | null;
	/** Dividend yield. */
	dividendYield?: number | null;
};

export type FinnhubETFSectorExposureData = {
	/** Industry */
	industry?: string | null;
	/** Percent of exposure. */
	exposure?: number | null;
};

export type FinnhubETFsAllocation = {
	/** ETF symbol. */
	symbol?: string | null;
	/** ETF allocation. */
	data?: FinnhubETFAllocationData | null;
};

export type FinnhubETFsCountryExposure = {
	/** ETF symbol. */
	symbol?: string | null;
	/** Array of countries and and exposure levels. */
	countryExposure?: Array<FinnhubETFCountryExposureData> | null;
};

export type FinnhubETFsHoldings = {
	/** ETF symbol. */
	symbol?: string | null;
	/** Holdings update date. */
	atDate?: string | null;
	/** Number of holdings. */
	numberOfHoldings?: number | null;
	/** Array of holdings. */
	holdings?: Array<FinnhubETFHoldingsData> | null;
};

export type FinnhubETFsProfile = {
	/** Symbol. */
	symbol?: string | null;
	/** Profile data. */
	profile?: FinnhubETFProfileData | null;
};

export type FinnhubETFsSectorExposure = {
	/** ETF symbol. */
	symbol?: string | null;
	/** Array of industries and exposure levels. */
	sectorExposure?: Array<FinnhubETFSectorExposureData> | null;
};

export type FinnhubEarningRelease = {
	/** Symbol. */
	symbol?: string | null;
	/** Date. */
	date?: string | null;
	/** Indicates whether the earnings is announced before market open(<code>bmo</code>), after market close(<code>amc</code>), or during market hour(<code>dmh</code>). */
	hour?: string | null;
	/** Earnings year. */
	year?: number | null;
	/** Earnings quarter. */
	quarter?: number | null;
	/** EPS estimate. */
	epsEstimate?: number | null;
	/** EPS actual. */
	epsActual?: number | null;
	/** Revenue estimate including Finnhub's proprietary estimates. */
	revenueEstimate?: number | null;
	/** Revenue actual. */
	revenueActual?: number | null;
};

export type FinnhubEarningResult = {
	/** Actual earning result. */
	actual?: number | null;
	/** Estimated earning. */
	estimate?: number | null;
	/** Surprise - The difference between actual and estimate. */
	surprise?: number | null;
	/** Surprise percent. */
	surprisePercent?: number | null;
	/** Reported period. */
	period?: string | null;
	/** Company symbol. */
	symbol?: string | null;
	/** Fiscal year. */
	year?: number | null;
	/** Fiscal quarter. */
	quarter?: number | null;
};

export type FinnhubEarningsCalendar = {
	/** Array of earnings release. */
	earningsCalendar?: Array<FinnhubEarningRelease> | null;
};

export type FinnhubEarningsCallLive = {
	/** Array of earnings call events that support live streaming. */
	event?: Array<FinnhubEarningsCallLiveResult> | null;
};

export type FinnhubEarningsCallLiveResult = {
	/** Symbol. */
	symbol?: string | null;
	/** Event name. */
	event?: string | null;
	/** Date time in UTC. */
	time?: string | null;
	/** Earnings year. */
	year?: number | null;
	/** Earnings quarter. */
	quarter?: number | null;
	/** Live audio streaming file. */
	liveAudio?: string | null;
	/** Recoding in mp3 format. */
	recording?: string | null;
};

export type FinnhubEarningsCallTranscripts = {
	/** Company symbol. */
	symbol?: string | null;
	/** Transcript content. */
	transcript?: Array<FinnhubTranscriptContent> | null;
	/** Participant list */
	participant?: Array<FinnhubTranscriptParticipant> | null;
	/** Audio link. */
	audio?: string | null;
	/** Transcript's ID. */
	id?: string | null;
	/** Title. */
	title?: string | null;
	/** Time of the event. */
	time?: string | null;
	/** Year of earnings result in the case of earnings call transcript. */
	year?: number | null;
	/** Quarter of earnings result in the case of earnings call transcript. */
	quarter?: number | null;
};

export type FinnhubEarningsCallTranscriptsList = {
	/** Company symbol. */
	symbol?: string | null;
	/** Array of transcripts' metadata */
	transcripts?: Array<FinnhubStockTranscripts> | null;
};

export type FinnhubEarningsEstimates = {
	/** List of estimates */
	data?: Array<FinnhubEarningsEstimatesInfo> | null;
	/** Frequency: annual or quarterly. */
	freq?: string | null;
	/** Company symbol. */
	symbol?: string | null;
};

export type FinnhubEarningsEstimatesInfo = {
	/** Average EPS estimates including Finnhub's proprietary estimates. */
	epsAvg?: number | null;
	/** Highest estimate. */
	epsHigh?: number | null;
	/** Lowest estimate. */
	epsLow?: number | null;
	/** Number of Analysts. */
	numberAnalysts?: number | null;
	/** Period. */
	period?: string | null;
	/** Fiscal year. */
	year?: number | null;
	/** Fiscal quarter. */
	quarter?: number | null;
};

export type FinnhubEbitEstimates = {
	/** List of estimates */
	data?: Array<FinnhubEbitEstimatesInfo> | null;
	/** Frequency: annual or quarterly. */
	freq?: string | null;
	/** Company symbol. */
	symbol?: string | null;
};

export type FinnhubEbitEstimatesInfo = {
	/** Average EBIT estimates including Finnhub's proprietary estimates. */
	ebitAvg?: number | null;
	/** Highest estimate. */
	ebitHigh?: number | null;
	/** Lowest estimate. */
	ebitLow?: number | null;
	/** Number of Analysts. */
	numberAnalysts?: number | null;
	/** Period. */
	period?: string | null;
	/** Fiscal year. */
	year?: number | null;
	/** Fiscal quarter. */
	quarter?: number | null;
};

export type FinnhubEbitdaEstimates = {
	/** List of estimates */
	data?: Array<FinnhubEbitdaEstimatesInfo> | null;
	/** Frequency: annual or quarterly. */
	freq?: string | null;
	/** Company symbol. */
	symbol?: string | null;
};

export type FinnhubEbitdaEstimatesInfo = {
	/** Average EBITDA estimates including Finnhub's proprietary estimates. */
	ebitdaAvg?: number | null;
	/** Highest estimate. */
	ebitdaHigh?: number | null;
	/** Lowest estimate. */
	ebitdaLow?: number | null;
	/** Number of Analysts. */
	numberAnalysts?: number | null;
	/** Period. */
	period?: string | null;
	/** Fiscal year. */
	year?: number | null;
	/** Fiscal quarter. */
	quarter?: number | null;
};

export type FinnhubEconomicEvent = {
	/** Actual release */
	actual?: number | null;
	/** Previous release */
	prev?: number | null;
	/** Country */
	country?: string | null;
	/** Unit */
	unit?: string | null;
	/** Estimate */
	estimate?: number | null;
	/** Event */
	event?: string | null;
	/** Impact level */
	impact?: string | null;
	/** Release time */
	time?: string | null;
};

export type FinnhubEconomicCalendar = {
	/** Array of economic events. */
	economicCalendar?: Array<FinnhubEconomicEvent> | null;
};

export type FinnhubEconomicCode = {
	/** Finnhub economic code used to get historical data */
	code?: string | null;
	/** Country */
	country?: string | null;
	/** Indicator name */
	name?: string | null;
	/** Unit */
	unit?: string | null;
};

export type FinnhubEconomicData = {
	/** Array of economic data for requested code. */
	data?: Array<FinnhubEconomicDataInfo> | null;
	/** Finnhub economic code */
	code?: string | null;
};

export type FinnhubEconomicDataInfo = {
	/** Date of the reading */
	date?: string | null;
	/** Value */
	value?: number | null;
};

export type FinnhubEmployeeCount = {
	/** Date of the reading */
	atDate?: string | null;
	/** Value */
	employee?: number | null;
};

export type FinnhubExcerptResponse = {
	/** Highlighted content */
	content?: string | null;
	/** Location of the content in the rendered document */
	snippetId?: string | null;
	/** Start offset of highlighted content */
	startOffset?: string | null;
	/** End offset of highlighted content */
	endOffset?: string | null;
};

export type FinnhubFDAComitteeMeeting = {
	/** Start time of the event in EST. */
	fromDate?: string | null;
	/** End time of the event in EST. */
	toDate?: string | null;
	/** Event's description. */
	eventDescription?: string | null;
	/** URL. */
	url?: string | null;
};

export type FinnhubFcfEstimates = {
	/** List of estimates */
	data?: Array<FinnhubFcfEstimatesInfo> | null;
	/** Frequency: annual or quarterly. */
	freq?: string | null;
	/** Company symbol. */
	symbol?: string | null;
};

export type FinnhubFcfEstimatesInfo = {
	/** Average FCF estimates including Finnhub's proprietary estimates. */
	fcfAvg?: number | null;
	/** Highest estimate. */
	fcfHigh?: number | null;
	/** Lowest estimate. */
	fcfLow?: number | null;
	/** Number of Analysts. */
	numberAnalysts?: number | null;
	/** Period. */
	period?: string | null;
	/** Fiscal year. */
	year?: number | null;
	/** Fiscal quarter. */
	quarter?: number | null;
};

export type FinnhubFiling = {
	/** Access number. */
	accessNumber?: string | null;
	/** Symbol. */
	symbol?: string | null;
	/** CIK. */
	cik?: string | null;
	/** Form type. */
	form?: string | null;
	/** Filed date <code>%Y-%m-%d %H:%M:%S</code>. */
	filedDate?: string | null;
	/** Accepted date <code>%Y-%m-%d %H:%M:%S</code>. */
	acceptedDate?: string | null;
	/** Report's URL. */
	reportUrl?: string | null;
	/** Filing's URL. */
	filingUrl?: string | null;
};

export type FinnhubFilingResponse = {
	/** Filing Id in Alpharesearch platform */
	filingId?: string | null;
	/** Filing title */
	title?: string | null;
	/** Id of the entity submitted the filing */
	filerId?: string | null;
	/** List of symbol associate with this filing */
	symbol?: FinnhubJsonValue | null;
	/** Filer name */
	name?: string | null;
	/** Date the filing is submitted. */
	acceptanceDate?: string | null;
	/** Date the filing is made available to the public */
	filedDate?: string | null;
	/** Date as which the filing is reported */
	reportDate?: string | null;
	/** Filing Form */
	form?: string | null;
	/** Amendment */
	amend?: boolean | null;
	/** Filing Source */
	source?: string | null;
	/** Estimate number of page when printing */
	pageCount?: number | null;
	/** Number of document in this filing */
	documentCount?: number | null;
};

export type FinnhubFilingSentiment = {
	/** % of negative words in the filing. */
	negative?: number | null;
	/** % of positive words in the filing. */
	positive?: number | null;
	/** % of polarity words in the filing. */
	polarity?: number | null;
	/** % of litigious words in the filing. */
	litigious?: number | null;
	/** % of uncertainty words in the filing. */
	uncertainty?: number | null;
	/** % of constraining words in the filing. */
	constraining?: number | null;
	/** % of modal-weak words in the filing. */
	'modal-weak'?: number | null;
	/** % of modal-strong words in the filing. */
	'modal-strong'?: number | null;
	/** % of modal-moderate words in the filing. */
	'modal-moderate'?: number | null;
};

export type FinnhubFinancialMap = Record<string, FinnhubJsonValue>;

export type FinnhubFinancialStatements = {
	/** Symbol of the company. */
	symbol?: string | null;
	/** An array of map of key, value pairs containing the data for each period. */
	financials?: Array<FinnhubFinancialMap> | null;
};

export type FinnhubFinancialsAsReported = {
	/** Symbol */
	symbol?: string | null;
	/** CIK */
	cik?: string | null;
	/** Array of filings. */
	data?: Array<FinnhubReport> | null;
};

export type FinnhubForexCandles = {
	/** List of open prices for returned candles. */
	o?: Array<number> | null;
	/** List of high prices for returned candles. */
	h?: Array<number> | null;
	/** List of low prices for returned candles. */
	l?: Array<number> | null;
	/** List of close prices for returned candles. */
	c?: Array<number> | null;
	/** List of volume data for returned candles. */
	v?: Array<number> | null;
	/** List of timestamp for returned candles. */
	t?: Array<number> | null;
	/** Status of the response. This field can either be ok or no_data. */
	s?: string | null;
};

export type FinnhubForexRate = Record<string, FinnhubJsonValue | undefined>;

export type FinnhubForexSymbol = {
	/** Symbol description */
	description?: string | null;
	/** Display symbol name. */
	displaySymbol?: string | null;
	/** Unique symbol used to identify this symbol used in <code>/forex/candle</code> endpoint. */
	symbol?: string | null;
};

export type FinnhubForexrates = {
	/** Base currency. */
	base?: string | null;
	/** A map of base/quote rates for all currency pair. */
	quote?: FinnhubForexRate | null;
};

export type FinnhubFundOwnership = {
	/** Symbol of the company. */
	symbol?: string | null;
	/** Array of investors with detailed information about their holdings. */
	ownership?: Array<FinnhubFundOwnershipInfo> | null;
};

export type FinnhubFundOwnershipInfo = {
	/** Investor's name. */
	name?: string | null;
	/** Number of shares held by the investor. */
	share?: number | null;
	/** Number of share changed (net buy or sell) from the last period. */
	change?: number | null;
	/** Filing date. */
	filingDate?: string | null;
	/** Percent of the fund's portfolio comprised of the company's share. */
	portfolioPercent?: number | null;
};

export type FinnhubGrossIncomeEstimates = {
	/** List of estimates */
	data?: Array<FinnhubGrossIncomeEstimatesInfo> | null;
	/** Frequency: annual or quarterly. */
	freq?: string | null;
	/** Company symbol. */
	symbol?: string | null;
};

export type FinnhubGrossIncomeEstimatesInfo = {
	/** Average gross income estimates including Finnhub's proprietary estimates. */
	grossIncomeAvg?: number | null;
	/** Highest estimate. */
	grossIncomeHigh?: number | null;
	/** Lowest estimate. */
	grossIncomeLow?: number | null;
	/** Number of Analysts. */
	numberAnalysts?: number | null;
	/** Period. */
	period?: string | null;
	/** Fiscal year. */
	year?: number | null;
	/** Fiscal quarter. */
	quarter?: number | null;
};

export type FinnhubHistoricalCompanyESG = {
	/** symbol */
	symbol?: string | null;
	/** Historical ESG data points. */
	data?: Array<FinnhubCompanyESG2> | null;
};

export type FinnhubHistoricalEmployeeCount = {
	/** Array of market data. */
	data?: Array<FinnhubEmployeeCount> | null;
	/** Symbol */
	symbol?: string | null;
};

export type FinnhubHistoricalMarketCapData = {
	/** Array of market data. */
	data?: Array<FinnhubMarketCapData> | null;
	/** Symbol */
	symbol?: string | null;
	/** Currency */
	currency?: string | null;
};

export type FinnhubHistoricalNBBO = {
	/** Symbol. */
	s?: string | null;
	/** Number of ticks skipped. */
	skip?: number | null;
	/** Number of ticks returned. If <code>count</code> < <code>limit</code>, all data for that date has been returned. */
	count?: number | null;
	/** Total number of ticks for that date. */
	total?: number | null;
	/** List of Ask volume data. */
	av?: Array<number> | null;
	/** List of Ask price data. */
	a?: Array<number> | null;
	/** List of venues/exchanges - Ask price. A list of exchange codes can be found <a target="_blank" href="https://docs.google.com/spreadsheets/d/1Tj53M1svmr-hfEtbk6_NpVR1yAyGLMaH6ByYU6CG0ZY/edit?usp=sharing",>here</a> */
	ax?: Array<string> | null;
	/** List of Bid volume data. */
	bv?: Array<number> | null;
	/** List of Bid price data. */
	b?: Array<number> | null;
	/** List of venues/exchanges - Bid price. A list of exchange codes can be found <a target="_blank" href="https://docs.google.com/spreadsheets/d/1Tj53M1svmr-hfEtbk6_NpVR1yAyGLMaH6ByYU6CG0ZY/edit?usp=sharing",>here</a> */
	bx?: Array<string> | null;
	/** List of timestamp in UNIX ms. */
	t?: Array<number> | null;
	/** List of quote conditions. A comprehensive list of quote conditions code can be found <a target="_blank" href="https://docs.google.com/spreadsheets/d/1iiA6e7Osdtai0oPMOUzgAIKXCsay89dFDmsegz6OpEg/edit?usp=sharing">here</a> */
	c?: Array<Array<string>> | null;
};

export type FinnhubHistoricalPriceTarget = {
	/** Company symbol. */
	symbol?: string | null;
	/** Array of historical price target. */
	data?: Array<FinnhubPriceTarget> | null;
};

export type FinnhubIPOCalendar = {
	/** Array of IPO events. */
	ipoCalendar?: Array<FinnhubIPOEvent> | null;
};

export type FinnhubIPOEvent = {
	/** Symbol. */
	symbol?: string | null;
	/** IPO date. */
	date?: string | null;
	/** Exchange. */
	exchange?: string | null;
	/** Company's name. */
	name?: string | null;
	/** IPO status. Can take 1 of the following values: <code>expected</code>,<code>priced</code>,<code>withdrawn</code>,<code>filed</code> */
	status?: string | null;
	/** Projected price or price range. */
	price?: string | null;
	/** Number of shares offered during the IPO. */
	numberOfShares?: number | null;
	/** Total shares value. */
	totalSharesValue?: number | null;
};

export type FinnhubInFilingResponse = {
	/** Filing Id in Alpharesearch platform */
	filingId?: string | null;
	/** Filing title */
	title?: string | null;
	/** Id of the entity submitted the filing */
	filerId?: string | null;
	/** List of symbol associate with this filing */
	symbol?: FinnhubJsonValue | null;
	/** Filer name */
	name?: string | null;
	/** Date the filing is submitted. */
	acceptanceDate?: string | null;
	/** Date the filing is make available to the public */
	filedDate?: string | null;
	/** Date as which the filing is reported */
	reportDate?: string | null;
	/** Filing Form */
	form?: string | null;
	/** Amendment */
	amend?: boolean | null;
	/** Filing Source */
	source?: string | null;
	/** Estimate number of page when printing */
	pageCount?: number | null;
	/** Number of document in this filing */
	documentCount?: number | null;
	/** Document for this filing. */
	documents?: Array<FinnhubDocumentResponse> | null;
};

export type FinnhubIndicator = {
	/** Number of buy signals */
	buy?: number | null;
	/** Number of neutral signals */
	neutral?: number | null;
	/** Number of sell signals */
	sell?: number | null;
};

export type FinnhubIndicesConstituents = {
	/** Index's symbol. */
	symbol?: string | null;
	/** Array of constituents. */
	constituents?: Array<string> | null;
	/** Array of constituents' details. */
	constituentsBreakdown?: Array<FinnhubIndicesConstituentsBreakdown> | null;
};

export type FinnhubIndicesConstituentsBreakdown = {
	/** Symbol. */
	symbol?: string | null;
	/** Name. */
	name?: string | null;
	/** ISIN. */
	isin?: string | null;
	/** Cusip. */
	cusip?: string | null;
	/** Global Share Class FIGI. */
	shareClassFIGI?: string | null;
	/** Weight. */
	weight?: number | null;
};

export type FinnhubInsiderSentiments = {
	/** Symbol of the company. */
	symbol?: string | null;
	/** Array of sentiment data. */
	data?: Array<FinnhubInsiderSentimentsData> | null;
};

export type FinnhubInsiderSentimentsData = {
	/** Symbol. */
	symbol?: string | null;
	/** Year. */
	year?: number | null;
	/** Month. */
	month?: number | null;
	/** Net buying/selling from all insiders' transactions. */
	change?: number | null;
	/** Monthly share purchase ratio. */
	mspr?: number | null;
};

export type FinnhubInsiderTransactions = {
	/** Symbol of the company. */
	symbol?: string | null;
	/** Array of insider transactions. */
	data?: Array<FinnhubTransactions> | null;
};

export type FinnhubInstitutionalOwnership = {
	/** Symbol. */
	symbol?: string | null;
	/** Cusip. */
	cusip?: string | null;
	/** Array of institutional investors. */
	data?: Array<FinnhubInstitutionalOwnershipGroup> | null;
};

export type FinnhubInstitutionalOwnershipGroup = {
	/** Report date. */
	reportDate?: string | null;
	/** Array of institutional investors. */
	ownership?: Array<FinnhubInstitutionalOwnershipInfo> | null;
};

export type FinnhubInstitutionalOwnershipInfo = {
	/** Investor's company CIK. */
	cik?: string | null;
	/** Firm's name. */
	name?: string | null;
	/** <code>put</code> or <code>call</code> for options. */
	putCall?: string | null;
	/** Number of shares change. */
	change?: number | null;
	/** Number of shares with no voting rights. */
	noVoting?: number | null;
	/** Percentage of portfolio. */
	percentage?: number | null;
	/** News score. */
	share?: number | null;
	/** Number of shares with shared voting rights. */
	sharedVoting?: number | null;
	/** Number of shares with sole voting rights. */
	soleVoting?: number | null;
	/** Position value. */
	value?: number | null;
};

export type FinnhubInstitutionalPortfolio = {
	/** Investor's name. */
	name?: string | null;
	/** CIK. */
	cik?: string | null;
	/** Array of positions. */
	data?: Array<FinnhubInstitutionalPortfolioGroup> | null;
};

export type FinnhubInstitutionalPortfolioGroup = {
	/** Report date. */
	reportDate?: string | null;
	/** Filing date. */
	filingDate?: string | null;
	/** Array of positions. */
	portfolio?: Array<FinnhubInstitutionalPortfolioInfo> | null;
};

export type FinnhubInstitutionalPortfolioInfo = {
	/** Symbol. */
	symbol?: string | null;
	/** CUSIP. */
	cusip?: string | null;
	/** Position's name. */
	name?: string | null;
	/** <code>put</code> or <code>call</code> for options. */
	putCall?: string | null;
	/** Number of shares change. */
	change?: number | null;
	/** Number of shares with no voting rights. */
	noVoting?: number | null;
	/** Percentage of portfolio. */
	percentage?: number | null;
	/** Number of shares. */
	share?: number | null;
	/** Number of shares with shared voting rights. */
	sharedVoting?: number | null;
	/** Number of shares with sole voting rights. */
	soleVoting?: number | null;
	/** Position value. */
	value?: number | null;
};

export type FinnhubInstitutionalProfile = {
	/** CIK. */
	cik?: string | null;
	/** Array of investors. */
	data?: Array<FinnhubInstitutionalProfileInfo> | null;
};

export type FinnhubInstitutionalProfileInfo = {
	/** Investor's company CIK. */
	cik?: string | null;
	/** Firm type. */
	firmType?: string | null;
	/** Manager. */
	manager?: string | null;
	/** Investing philosophy. */
	philosophy?: string | null;
	/** Profile info. */
	profile?: string | null;
	/** Profile image. */
	profileImg?: string | null;
};

export type FinnhubInvestmentThemePortfolio = {
	/** Symbol */
	symbol?: string | null;
};

export type FinnhubInvestmentThemes = {
	/** Investment theme */
	theme?: string | null;
	/** Investment theme portfolio. */
	data?: Array<FinnhubInvestmentThemePortfolio> | null;
};

export type FinnhubIsinChange = {
	/** From date. */
	fromDate?: string | null;
	/** To date. */
	toDate?: string | null;
	/** Array of ISIN change events. */
	data?: Array<FinnhubIsinChangeInfo> | null;
};

export type FinnhubIsinChangeInfo = {
	/** Event's date. */
	atDate?: string | null;
	/** Old ISIN. */
	oldIsin?: string | null;
	/** New ISIN. */
	newIsin?: string | null;
};

export type FinnhubKeyCustomersSuppliers = {
	/** Symbol */
	symbol?: string | null;
	/** Name */
	name?: string | null;
	/** Country */
	country?: string | null;
	/** Industry */
	industry?: string | null;
	/** Whether the company is a customer. */
	customer?: boolean | null;
	/** Whether the company is a supplier */
	supplier?: boolean | null;
	/** 1-month price correlation */
	oneMonthCorrelation?: number | null;
	/** 1-year price correlation */
	oneYearCorrelation?: number | null;
	/** 6-month price correlation */
	sixMonthCorrelation?: number | null;
	/** 3-month price correlation */
	threeMonthCorrelation?: number | null;
	/** 2-week price correlation */
	twoWeekCorrelation?: number | null;
	/** 2-year price correlation */
	twoYearCorrelation?: number | null;
};

export type FinnhubLastBidAsk = {
	/** Bid price. */
	b?: number | null;
	/** Ask price. */
	a?: number | null;
	/** Bid volume. */
	bv?: number | null;
	/** Ask volume. */
	av?: number | null;
	/** Reference UNIX timestamp in ms. */
	t?: number | null;
};

export type FinnhubLobbyingData = {
	/** Symbol. */
	symbol?: string | null;
	/** Company's name. */
	name?: string | null;
	/** Description. */
	description?: string | null;
	/** Country. */
	country?: string | null;
	/** Year. */
	year?: number | null;
	/** Period. */
	period?: string | null;
	/** Income reported by lobbying firms. */
	income?: number | null;
	/** Expenses reported by the company. */
	expenses?: number | null;
	/** Document's URL. */
	documentUrl?: string | null;
	/** Posted name. */
	postedName?: string | null;
	/** Date. */
	date?: string | null;
	/** Client ID. */
	clientId?: string | null;
	/** Registrant ID. */
	registrantId?: string | null;
	/** Senate ID. */
	senateId?: string | null;
	/** House registrant ID. */
	houseregistrantId?: string | null;
};

export type FinnhubLobbyingResult = {
	/** Symbol. */
	symbol?: string | null;
	/** Array of lobbying activities. */
	data?: Array<FinnhubLobbyingData> | null;
};

export type FinnhubMarketCapData = {
	/** Date of the reading */
	atDate?: string | null;
	/** Value */
	marketCapitalization?: number | null;
};

export type FinnhubMarketHoliday = {
	/** Timezone. */
	timezone?: string | null;
	/** Exchange. */
	exchange?: string | null;
	/** Array of holidays. */
	data?: Array<FinnhubMarketHolidayData> | null;
};

export type FinnhubMarketHolidayData = {
	/** Holiday's name. */
	eventName?: string | null;
	/** Date. */
	atDate?: string | null;
	/** Trading hours for this day if the market is partially closed only. */
	tradingHour?: string | null;
};

export type FinnhubMarketNews = {
	/** News category. */
	category?: string | null;
	/** Published time in UNIX timestamp. */
	datetime?: number | null;
	/** News headline. */
	headline?: string | null;
	/** News ID. This value can be used for <code>minId</code> params to get the latest news only. */
	id?: number | null;
	/** Thumbnail image URL. */
	image?: string | null;
	/** Related stocks and companies mentioned in the article. */
	related?: string | null;
	/** News source. */
	source?: string | null;
	/** News summary. */
	summary?: string | null;
	/** URL of the original article. */
	url?: string | null;
};

export type FinnhubMarketStatus = {
	/** Exchange. */
	exchange?: string | null;
	/** Timezone. */
	timezone?: string | null;
	/** Market session. Can be 1 of the following values: <code>pre-market</code>,<code>regular</code>,<code>post-market</code> or <code>null</code> if the market is closed. */
	session?: string | null;
	/** Holiday event. */
	holiday?: string | null;
	/** Whether the market is open at the moment. */
	isOpen?: boolean | null;
	/** Current timestamp. */
	t?: number | null;
};

export type FinnhubMetricMap = Record<string, FinnhubJsonValue>;

export type FinnhubMetricSeriesMap = Record<string, FinnhubJsonValue>;

export type FinnhubMutualFundCountryExposure = {
	/** Symbol. */
	symbol?: string | null;
	/** Array of countries and and exposure levels. */
	countryExposure?: Array<FinnhubMutualFundCountryExposureData> | null;
};

export type FinnhubMutualFundCountryExposureData = {
	/** Country */
	country?: string | null;
	/** Percent of exposure. */
	exposure?: number | null;
};

export type FinnhubMutualFundEet = {
	/** ISIN. */
	isin?: string | null;
	/** EET data. */
	data?: FinnhubMutualFundEetData | null;
};

export type FinnhubMutualFundEetData = Record<string, FinnhubJsonValue>;

export type FinnhubMutualFundEetPai = {
	/** ISIN. */
	isin?: string | null;
	/** EET data. */
	data?: FinnhubMutualFundEetPaiData | null;
};

export type FinnhubMutualFundEetPaiData = Record<string, FinnhubJsonValue>;

export type FinnhubMutualFundHoldings = {
	/** Symbol. */
	symbol?: string | null;
	/** Holdings update date. */
	atDate?: string | null;
	/** Number of holdings. */
	numberOfHoldings?: number | null;
	/** Array of holdings. */
	holdings?: Array<FinnhubMutualFundHoldingsData> | null;
};

export type FinnhubMutualFundHoldingsData = {
	/** Symbol description */
	symbol?: string | null;
	/** Security name */
	name?: string | null;
	/** ISIN. */
	isin?: string | null;
	/** CUSIP. */
	cusip?: string | null;
	/** Number of shares. */
	share?: number | null;
	/** Portfolio's percent */
	percent?: number | null;
	/** Market value */
	value?: number | null;
	/** Asset type. Can be 1 of the following values: <code>Equity</code>, <code>ETP</code>, <code>Fund</code>, <code>Bond</code>, <code>Other</code> or empty. */
	assetType?: string | null;
};

export type FinnhubMutualFundProfile = {
	/** Symbol. */
	symbol?: string | null;
	/** Profile data. */
	profile?: FinnhubMutualFundProfileData | null;
};

export type FinnhubMutualFundProfileData = {
	/** Name */
	name?: string | null;
	/** Fund's category. */
	category?: string | null;
	/** Investment Segment. */
	investmentSegment?: string | null;
	/** NAV. */
	totalNav?: number | null;
	/** Expense ratio. */
	expenseRatio?: number | null;
	/** Index benchmark. */
	benchmark?: string | null;
	/** Inception date. */
	inceptionDate?: string | null;
	/** Fund's description. */
	description?: string | null;
	/** Fund Family. */
	fundFamily?: string | null;
	/** Fund Company. */
	fundCompany?: string | null;
	/** Fund's managers. */
	manager?: string | null;
	/** Status. */
	status?: string | null;
	/** Beta. */
	beta?: number | null;
	/** Deferred load. */
	deferredLoad?: number | null;
	/** 12B-1 fee. */
	fee12b1?: number | null;
	/** Front Load. */
	frontLoad?: number | null;
	/** IRA minimum investment. */
	iraMinInvestment?: number | null;
	/** ISIN. */
	isin?: string | null;
	/** CUSIP. */
	cusip?: string | null;
	/** Max redemption fee. */
	maxRedemptionFee?: number | null;
	/** Minimum investment for standard accounts. */
	standardMinInvestment?: number | null;
	/** Turnover. */
	turnover?: number | null;
	/** Fund's series ID. This field can be used to group multiple share classes into 1 unique fund. */
	seriesId?: string | null;
	/** Fund's series name. */
	seriesName?: string | null;
	/** Class ID. */
	classId?: string | null;
	/** Class name. */
	className?: string | null;
	/** SFDR classification for EU funds. Under the new classifications, a fund's strategy will labeled under either Article 6, 8 or 9. Article 6 covers funds which do not integrate any kind of sustainability into the investment process. Article 8, also known as ‘environmental and socially promoting’,… */
	sfdrClassification?: string | null;
	/** Fund's currency */
	currency?: string | null;
};

export type FinnhubMutualFundSectorExposure = {
	/** Mutual symbol. */
	symbol?: string | null;
	/** Array of sector and exposure levels. */
	sectorExposure?: Array<FinnhubMutualFundSectorExposureData> | null;
};

export type FinnhubMutualFundSectorExposureData = {
	/** Sector */
	sector?: string | null;
	/** Percent of exposure. */
	exposure?: number | null;
};

export type FinnhubNetIncomeEstimates = {
	/** List of estimates */
	data?: Array<FinnhubNetIncomeEstimatesInfo> | null;
	/** Frequency: annual or quarterly. */
	freq?: string | null;
	/** Company symbol. */
	symbol?: string | null;
};

export type FinnhubNetIncomeEstimatesInfo = {
	/** Average net income estimates including Finnhub's proprietary estimates. */
	netIncomeAvg?: number | null;
	/** Highest estimate. */
	netIncomeHigh?: number | null;
	/** Lowest estimate. */
	netIncomeLow?: number | null;
	/** Number of Analysts. */
	numberAnalysts?: number | null;
	/** Period. */
	period?: string | null;
	/** Fiscal year. */
	year?: number | null;
	/** Fiscal quarter. */
	quarter?: number | null;
};

export type FinnhubNewsSentiment = {
	/** Statistics of company news in the past week. */
	buzz?: FinnhubCompanyNewsStatistics | null;
	/** News score. */
	companyNewsScore?: number | null;
	/** Sector average bullish percent. */
	sectorAverageBullishPercent?: number | null;
	/** Sectore average score. */
	sectorAverageNewsScore?: number | null;
	/** News sentiment. */
	sentiment?: FinnhubSentiment | null;
	/** Requested symbol. */
	symbol?: string | null;
};

export type FinnhubNewsroom = {
	/** Company symbol. */
	symbol?: string | null;
	/** Array of articles. */
	data?: Array<FinnhubNewsroomArticle> | null;
};

export type FinnhubNewsroomArticle = {
	/** Published time in <code>YYYY-MM-DD HH:MM:SS</code> format (EST timezone). */
	atDate?: string | null;
	/** Title. */
	title?: string | null;
	/** URL to download the full text data. */
	fullText?: string | null;
	/** Original URL. */
	url?: string | null;
};

export type FinnhubOcfEstimates = {
	/** List of estimates */
	data?: Array<FinnhubOcfEstimatesInfo> | null;
	/** Frequency: annual or quarterly. */
	freq?: string | null;
	/** Company symbol. */
	symbol?: string | null;
};

export type FinnhubOcfEstimatesInfo = {
	/** Average OCF estimates including Finnhub's proprietary estimates. */
	ocfAvg?: number | null;
	/** Highest estimate. */
	ocfHigh?: number | null;
	/** Lowest estimate. */
	ocfLow?: number | null;
	/** Number of Analysts. */
	numberAnalysts?: number | null;
	/** Period. */
	period?: string | null;
	/** Fiscal year. */
	year?: number | null;
	/** Fiscal quarter. */
	quarter?: number | null;
};

export type FinnhubOwnership = {
	/** Symbol of the company. */
	symbol?: string | null;
	/** Array of investors with detailed information about their holdings. */
	ownership?: Array<FinnhubOwnershipInfo> | null;
};

export type FinnhubOwnershipInfo = {
	/** Investor's name. */
	name?: string | null;
	/** Number of shares held by the investor. */
	share?: number | null;
	/** Number of share changed (net buy or sell) from the last period. */
	change?: number | null;
	/** Filing date. */
	filingDate?: string | null;
};

export type FinnhubPatternRecognition = {
	/** Array of patterns. */
	points?: Array<FinnhubScanPattern> | null;
};

export type FinnhubPresentationData = {
	/** Quarter */
	quarter?: number | null;
	/** Year */
	year?: number | null;
	/** Presentation url */
	url?: string | null;
	/** Title */
	title?: string | null;
	/** At Time. */
	atTime?: string | null;
};

export type FinnhubPressRelease = {
	/** Company symbol. */
	symbol?: string | null;
	/** Array of major developments. */
	majorDevelopment?: Array<FinnhubDevelopment> | null;
};

export type FinnhubPretaxIncomeEstimates = {
	/** List of estimates */
	data?: Array<FinnhubPretaxIncomeEstimatesInfo> | null;
	/** Frequency: annual or quarterly. */
	freq?: string | null;
	/** Company symbol. */
	symbol?: string | null;
};

export type FinnhubPretaxIncomeEstimatesInfo = {
	/** Average pretax income estimates including Finnhub's proprietary estimates. */
	pretaxIncomeAvg?: number | null;
	/** Highest estimate. */
	pretaxIncomeHigh?: number | null;
	/** Lowest estimate. */
	pretaxIncomeLow?: number | null;
	/** Number of Analysts. */
	numberAnalysts?: number | null;
	/** Period. */
	period?: string | null;
	/** Fiscal year. */
	year?: number | null;
	/** Fiscal quarter. */
	quarter?: number | null;
};

export type FinnhubPriceMetricMap = Record<string, FinnhubJsonValue>;

export type FinnhubPriceMetrics = {
	/** Symbol of the company. */
	symbol?: string | null;
	/** Data date. */
	atDate?: string | null;
	/** Map key-value pair of key ratios and metrics. */
	data?: FinnhubPriceMetricMap | null;
};

export type FinnhubPriceTarget = {
	/** Company symbol. */
	symbol?: string | null;
	/** Highes analysts' target. */
	targetHigh?: number | null;
	/** Lowest analysts' target. */
	targetLow?: number | null;
	/** Mean of all analysts' targets. */
	targetMean?: number | null;
	/** Median of all analysts' targets. */
	targetMedian?: number | null;
	/** Number of Analysts. */
	numberAnalysts?: number | null;
	/** Updated time of the data */
	lastUpdated?: string | null;
};

export type FinnhubQuote = {
	/** Open price of the day */
	o?: number | null;
	/** High price of the day */
	h?: number | null;
	/** Low price of the day */
	l?: number | null;
	/** Current price */
	c?: number | null;
	/** Previous close price */
	pc?: number | null;
	/** Change */
	d?: number | null;
	/** Percent change */
	dp?: number | null;
	/** Unix timestamp in seconds */
	t?: number | null;
};

export type FinnhubRecommendationTrend = {
	/** Company symbol. */
	symbol?: string | null;
	/** Number of recommendations that fall into the Buy category */
	buy?: number | null;
	/** Number of recommendations that fall into the Hold category */
	hold?: number | null;
	/** Updated period */
	period?: string | null;
	/** Number of recommendations that fall into the Sell category */
	sell?: number | null;
	/** Number of recommendations that fall into the Strong Buy category */
	strongBuy?: number | null;
	/** Number of recommendations that fall into the Strong Sell category */
	strongSell?: number | null;
};

export type FinnhubReport = {
	/** Access number. */
	accessNumber?: string | null;
	/** Symbol. */
	symbol?: string | null;
	/** CIK. */
	cik?: string | null;
	/** Year. */
	year?: number | null;
	/** Quarter. */
	quarter?: number | null;
	/** Form type. */
	form?: string | null;
	/** Period start date <code>%Y-%m-%d %H:%M:%S</code>. */
	startDate?: string | null;
	/** Period end date <code>%Y-%m-%d %H:%M:%S</code>. */
	endDate?: string | null;
	/** Filed date <code>%Y-%m-%d %H:%M:%S</code>. */
	filedDate?: string | null;
	/** Accepted date <code>%Y-%m-%d %H:%M:%S</code>. */
	acceptedDate?: string | null;
	/** Report data. */
	report?: FinnhubReportDataMap | null;
};

export type FinnhubReportDataMap = Record<string, FinnhubJsonValue>;

export type FinnhubRevenueBreakdown = {
	/** Symbol */
	symbol?: string | null;
	/** CIK */
	cik?: string | null;
	/** Array of revenue breakdown over multiple periods. */
	data?: Array<FinnhubBreakdownItem> | null;
};

export type FinnhubRevenueBreakdown2 = {
	/** Symbol */
	symbol?: string | null;
	/** currency */
	currency?: string | null;
	/** Revenue breakdown data. */
	data?: Record<string, FinnhubJsonValue> | null;
};

export type FinnhubRevenueEstimates = {
	/** List of estimates */
	data?: Array<FinnhubRevenueEstimatesInfo> | null;
	/** Frequency: annual or quarterly. */
	freq?: string | null;
	/** Company symbol. */
	symbol?: string | null;
};

export type FinnhubRevenueEstimatesInfo = {
	/** Average revenue estimates including Finnhub's proprietary estimates. */
	revenueAvg?: number | null;
	/** Highest estimate. */
	revenueHigh?: number | null;
	/** Lowest estimate. */
	revenueLow?: number | null;
	/** Number of Analysts. */
	numberAnalysts?: number | null;
	/** Period. */
	period?: string | null;
	/** Fiscal year. */
	year?: number | null;
	/** Fiscal quarter. */
	quarter?: number | null;
};

export type FinnhubSECSentimentAnalysis = {
	/** Access number. */
	accessNumber?: string | null;
	/** Symbol. */
	symbol?: string | null;
	/** CIK. */
	cik?: string | null;
	/** Filing Sentiment */
	sentiment?: FinnhubFilingSentiment | null;
};

export type FinnhubScanPattern = Record<string, FinnhubJsonValue>;

export type FinnhubSearchFilter = {
	/** Filter id, use with respective field in search query body. */
	id?: string | null;
	/** Display name. */
	name?: string | null;
};

export type FinnhubSearchResponse = {
	/** Total filing matched your search criteria. */
	count?: number | null;
	/** Time took to execute your search query on our server, value in ms. */
	took?: number | null;
	/** Current search page */
	page?: number | null;
	/** Filing match your search criteria. */
	filings?: Array<FinnhubFilingResponse> | null;
};

export type FinnhubSectorMetric = {
	/** Region. */
	region?: string | null;
	/** Metrics for each sector. */
	data?: Array<FinnhubSectorMetricData> | null;
};

export type FinnhubSectorMetricData = {
	/** Sector */
	sector?: string | null;
	/** Metrics data in key-value format. <code>a</code> and <code>m</code> fields are for average and median respectively. */
	metrics?: Record<string, FinnhubJsonValue> | null;
};

export type FinnhubSentiment = {
	bearishPercent?: number | null;
	bullishPercent?: number | null;
};

export type FinnhubSentimentContent = {
	/** Number of mentions */
	mention?: number | null;
	/** Number of positive mentions */
	positiveMention?: number | null;
	/** Number of negative mentions */
	negativeMention?: number | null;
	/** Positive score. Range 0-1 */
	positiveScore?: number | null;
	/** Negative score. Range 0-1 */
	negativeScore?: number | null;
	/** Final score. Range: -1 to 1 with 1 is very positive and -1 is very negative */
	score?: number | null;
	/** Period. */
	atTime?: string | null;
};

export type FinnhubSimilarityIndex = {
	/** Symbol. */
	symbol?: string | null;
	/** CIK. */
	cik?: string | null;
	/** Array of filings with its cosine similarity compared to the same report of the previous year. */
	similarity?: Array<FinnhubSimilarityIndexInfo> | null;
};

export type FinnhubSimilarityIndexInfo = {
	/** CIK. */
	cik?: string | null;
	/** Cosine similarity of Item 1 (Business). This number is only available for Annual reports. */
	item1?: number | null;
	/** Cosine similarity of Item 1A (Risk Factors). This number is available for both Annual and Quarterly reports. */
	item1a?: number | null;
	/** Cosine similarity of Item 2 (Management’s Discussion and Analysis of Financial Condition and Results of Operations). This number is only available for Quarterly reports. */
	item2?: number | null;
	/** Cosine similarity of Item 7 (Management’s Discussion and Analysis of Financial Condition and Results of Operations). This number is only available for Annual reports. */
	item7?: number | null;
	/** Cosine similarity of Item 7A (Quantitative and Qualitative Disclosures About Market Risk). This number is only available for Annual reports. */
	item7a?: number | null;
	/** Access number. */
	accessNumber?: string | null;
	/** Form type. */
	form?: string | null;
	/** Filed date <code>%Y-%m-%d %H:%M:%S</code>. */
	filedDate?: string | null;
	/** Accepted date <code>%Y-%m-%d %H:%M:%S</code>. */
	acceptedDate?: string | null;
	/** Report's URL. */
	reportUrl?: string | null;
	/** Filing's URL. */
	filingUrl?: string | null;
};

export type FinnhubSocialSentiment = {
	/** Company symbol. */
	symbol?: string | null;
	/** Sentiment data. */
	data?: Array<FinnhubSentimentContent> | null;
};

export type FinnhubSplit = {
	/** Symbol. */
	symbol?: string | null;
	/** Split date. */
	date?: string | null;
	/** From factor. */
	fromFactor?: number | null;
	/** To factor. */
	toFactor?: number | null;
};

export type FinnhubStockCandles = {
	/** List of open prices for returned candles. */
	o?: Array<number> | null;
	/** List of high prices for returned candles. */
	h?: Array<number> | null;
	/** List of low prices for returned candles. */
	l?: Array<number> | null;
	/** List of close prices for returned candles. */
	c?: Array<number> | null;
	/** List of volume data for returned candles. */
	v?: Array<number> | null;
	/** List of timestamp for returned candles. */
	t?: Array<number> | null;
	/** Status of the response. This field can either be ok or no_data. */
	s?: string | null;
};

export type FinnhubStockPresentation = {
	/** Company symbol. */
	symbol?: string | null;
	/** Presentation data. */
	res?: Array<FinnhubPresentationData> | null;
};

export type FinnhubStockSymbol = {
	/** Symbol description */
	description?: string | null;
	/** Display symbol name. */
	displaySymbol?: string | null;
	/** Unique symbol used to identify this symbol used in <code>/stock/candle</code> endpoint. */
	symbol?: string | null;
	/** Security type. */
	type?: string | null;
	/** Primary exchange's MIC. */
	mic?: string | null;
	/** FIGI identifier. */
	figi?: string | null;
	/** Global Share Class FIGI. */
	shareClassFIGI?: string | null;
	/** Price's currency. This might be different from the reporting currency of fundamental data. */
	currency?: string | null;
	/** Alternative ticker for exchanges with multiple tickers for 1 stock such as BSE. */
	symbol2?: string | null;
	/** ISIN. This field is only available for EU stocks and selected Asian markets. Entitlement from Finnhub is required to access this field. */
	isin?: string | null;
};

export type FinnhubStockTranscripts = {
	/** Transcript's ID used to get the <a href="#transcripts">full transcript</a>. */
	id?: string | null;
	/** Title. */
	title?: string | null;
	/** Time of the event. */
	time?: string | null;
	/** Year of earnings result in the case of earnings call transcript. */
	year?: number | null;
	/** Quarter of earnings result in the case of earnings call transcript. */
	quarter?: number | null;
};

export type FinnhubSupplyChainRelationships = {
	/** symbol */
	symbol?: string | null;
	/** Key customers and suppliers. */
	data?: Array<FinnhubKeyCustomersSuppliers> | null;
};

export type FinnhubSupportResistance = {
	/** Array of support and resistance levels. */
	levels?: Array<number> | null;
};

export type FinnhubSymbolChange = {
	/** From date. */
	fromDate?: string | null;
	/** To date. */
	toDate?: string | null;
	/** Array of symbol change events. */
	data?: Array<FinnhubSymbolChangeInfo> | null;
};

export type FinnhubSymbolChangeInfo = {
	/** Event's date. */
	atDate?: string | null;
	/** Old symbol. */
	oldSymbol?: string | null;
	/** New symbol. */
	newSymbol?: string | null;
};

export type FinnhubSymbolLookup = {
	/** Array of search results. */
	result?: Array<FinnhubSymbolLookupInfo> | null;
	/** Number of results. */
	count?: number | null;
};

export type FinnhubSymbolLookupInfo = {
	/** Symbol description */
	description?: string | null;
	/** Display symbol name. */
	displaySymbol?: string | null;
	/** Unique symbol used to identify this symbol used in <code>/stock/candle</code> endpoint. */
	symbol?: string | null;
	/** Security type. */
	type?: string | null;
};

export type FinnhubTechnicalAnalysis = {
	/** Number of indicators for each signal */
	count?: FinnhubIndicator | null;
	/** Aggregate Signal */
	signal?: string | null;
};

export type FinnhubTechnicalIndicator = Record<string, FinnhubJsonValue>;

export type FinnhubTickData = {
	/** Symbol. */
	s?: string | null;
	/** Number of ticks skipped. */
	skip?: number | null;
	/** Number of ticks returned. If <code>count</code> < <code>limit</code>, all data for that date has been returned. */
	count?: number | null;
	/** Total number of ticks for that date. */
	total?: number | null;
	/** List of volume data. */
	v?: Array<number> | null;
	/** List of price data. */
	p?: Array<number> | null;
	/** List of timestamp in UNIX ms. */
	t?: Array<number> | null;
	/** List of venues/exchanges. A list of exchange codes can be found <a target="_blank" href="https://docs.google.com/spreadsheets/d/1Tj53M1svmr-hfEtbk6_NpVR1yAyGLMaH6ByYU6CG0ZY/edit?usp=sharing",>here</a> */
	x?: Array<string> | null;
	/** List of trade conditions. A comprehensive list of trade conditions code can be found <a target="_blank" href="https://docs.google.com/spreadsheets/d/1PUxiSWPHSODbaTaoL2Vef6DgU-yFtlRGZf19oBb9Hp0/edit?usp=sharing">here</a> */
	c?: Array<Array<string>> | null;
};

export type FinnhubTransactions = {
	/** Symbol. */
	symbol?: string | null;
	/** Insider's name. */
	name?: string | null;
	/** Number of shares held after the transaction. */
	share?: number | null;
	/** Number of share changed from the last period. A positive value suggests a <code>BUY</code> transaction. A negative value suggests a <code>SELL</code> transaction. */
	change?: number | null;
	/** Filing date. */
	filingDate?: string | null;
	/** Transaction date. */
	transactionDate?: string | null;
	/** Average transaction price. */
	transactionPrice?: number | null;
	/** Transaction code. A list of codes and their meanings can be found <a href="https://www.sec.gov/about/forms/form4data.pdf" target="_blank" rel="noopener">here</a>. */
	transactionCode?: string | null;
};

export type FinnhubTranscriptContent = {
	/** Speaker's name */
	name?: string | null;
	/** Speaker's speech */
	speech?: Array<string> | null;
	/** Earnings calls section (management discussion or Q&A) */
	session?: string | null;
};

export type FinnhubTranscriptParticipant = {
	/** Participant's name */
	name?: string | null;
	/** Participant's description */
	description?: string | null;
	/** Whether the speak is a company's executive or an analyst */
	role?: string | null;
};

export type FinnhubTrend = {
	/** ADX reading */
	adx?: number | null;
	/** Whether market is trending or going sideway */
	trending?: boolean | null;
};

export type FinnhubUpgradeDowngrade = {
	/** Company symbol. */
	symbol?: string | null;
	/** Upgrade/downgrade time in UNIX timestamp. */
	gradeTime?: number | null;
	/** From grade. */
	fromGrade?: string | null;
	/** To grade. */
	toGrade?: string | null;
	/** Company/analyst who did the upgrade/downgrade. */
	company?: string | null;
	/** Action can take any of the following values: <code>up(upgrade), down(downgrade), main(maintains), init(initiate), reit(reiterate)</code>. */
	action?: string | null;
};

export type FinnhubUsaSpending = {
	/** Symbol. */
	symbol?: string | null;
	/** Company's name. */
	recipientName?: string | null;
	/** Company's name. */
	recipientParentName?: string | null;
	/** Description. */
	awardDescription?: string | null;
	/** Recipient's country. */
	country?: string | null;
	/** Period. */
	actionDate?: string | null;
	/** Income reported by lobbying firms. */
	totalValue?: number | null;
	/** Performance start date. */
	performanceStartDate?: string | null;
	/** Performance end date. */
	performanceEndDate?: string | null;
	/** Award agency. */
	awardingAgencyName?: string | null;
	/** Award sub-agency. */
	awardingSubAgencyName?: string | null;
	/** Award office name. */
	awardingOfficeName?: string | null;
	/** Performance country. */
	performanceCountry?: string | null;
	/** Performance city. */
	performanceCity?: string | null;
	/** Performance county. */
	performanceCounty?: string | null;
	/** Performance state. */
	performanceState?: string | null;
	/** Performance zip code. */
	performanceZipCode?: string | null;
	/** Performance congressional district. */
	performanceCongressionalDistrict?: string | null;
	/** NAICS code. */
	naicsCode?: string | null;
	/** Permalink. */
	permalink?: string | null;
};

export type FinnhubUsaSpendingResult = {
	/** Symbol. */
	symbol?: string | null;
	/** Array of government's spending data points. */
	data?: Array<FinnhubUsaSpending> | null;
};

export type FinnhubUsptoPatent = {
	/** Application Number. */
	applicationNumber?: string | null;
	/** Array of companies' name on the patent. */
	companyFilingName?: Array<string> | null;
	/** Filing date. */
	filingDate?: string | null;
	/** Description. */
	description?: string | null;
	/** Filing status. */
	filingStatus?: string | null;
	/** Patent number. */
	patentNumber?: string | null;
	/** Publication date. */
	publicationDate?: string | null;
	/** Patent's type. */
	patentType?: string | null;
	/** URL of the original article. */
	url?: string | null;
};

export type FinnhubUsptoPatentResult = {
	/** Symbol. */
	symbol?: string | null;
	/** Array of patents. */
	data?: Array<FinnhubUsptoPatent> | null;
};

export type FinnhubVisaApplication = {
	/** Year. */
	year?: number | null;
	/** Quarter. */
	quarter?: number | null;
	/** Symbol. */
	symbol?: string | null;
	/** Case number. */
	caseNumber?: string | null;
	/** Case status. */
	caseStatus?: string | null;
	/** Received date. */
	receivedDate?: string | null;
	/** Visa class. */
	visaClass?: string | null;
	/** Job Title. */
	jobTitle?: string | null;
	/** SOC Code. A list of SOC code can be found <a href="https://www.bls.gov/oes/current/oes_stru.htm" target="_blank">here</a>. */
	socCode?: string | null;
	/** Full-time position flag. */
	fullTimePosition?: string | null;
	/** Job's start date. */
	beginDate?: string | null;
	/** Job's end date. */
	endDate?: string | null;
	/** Company's name. */
	employerName?: string | null;
	/** Worksite address. */
	worksiteAddress?: string | null;
	/** Worksite city. */
	worksiteCity?: string | null;
	/** Worksite county. */
	worksiteCounty?: string | null;
	/** Worksite state. */
	worksiteState?: string | null;
	/** Worksite postal code. */
	worksitePostalCode?: string | null;
	/** Wage range from. */
	wageRangeFrom?: number | null;
	/** Wage range to. */
	wageRangeTo?: number | null;
	/** Wage unit of pay. */
	wageUnitOfPay?: string | null;
	/** Wage level. */
	wageLevel?: string | null;
	/** H1B dependent flag. */
	h1bDependent?: string | null;
};

export type FinnhubVisaApplicationResult = {
	/** Symbol. */
	symbol?: string | null;
	/** Array of H1b and Permanent visa applications. */
	data?: Array<FinnhubVisaApplication> | null;
};

export type FinnhubOperationInputs = {
	'airlines.getPriceIndex': {
		/** Filter data by airline. Accepted values:… */
		airline: string;
		/** From date <code>YYYY-MM-DD</code>. */
		from: string;
		/** To date <code>YYYY-MM-DD</code>. */
		to: string;
	};
	'banks.listBranches': {
		/** Symbol. */
		symbol: string;
	};
	'bonds.getPrice': {
		/** ISIN. */
		isin: string;
		/** UNIX timestamp. Interval initial value. */
		from: number;
		/** UNIX timestamp. Interval end value. */
		to: number;
	};
	'bonds.getProfile': {
		/** ISIN */
		isin?: string;
		/** CUSIP */
		cusip?: string;
		/** FIGI */
		figi?: string;
	};
	'bonds.getTick': {
		/** ISIN. */
		isin: string;
		/** Date: 2020-04-02. */
		date: string;
		/** Limit number of ticks returned. Maximum value: <code>25000</code> */
		limit: number;
		/** Number of ticks to skip. Use this parameter to loop through the entire data. */
		skip: number;
		/** Currently support the following values: <code>trace</code>. */
		exchange: string;
	};
	'bonds.getYieldCurve': {
		/** Bond's code. You can find the list of supported code <a href="https://docs.google.com/spreadsheets/d/1iA-lM0Kht7lsQZ7Uu_s6r2i1BbQNUNO9eGkO5-zglHg/edit?usp=sharing" target="_blank" rel="noopener">here</a>. */
		code: string;
	};
	'calendars.getEarnings': {
		/** From date: 2020-03-15. */
		from?: string;
		/** To date: 2020-03-16. */
		to?: string;
		/** Filter by symbol: AAPL. */
		symbol?: string;
		/** Set to <code>true</code> to include international markets. Default value is <code>false</code> */
		international?: boolean;
	};
	'calendars.getEconomic': {
		/** From date <code>YYYY-MM-DD</code>. */
		from?: string;
		/** To date <code>YYYY-MM-DD</code>. */
		to?: string;
	};
	'calendars.getFdaMeetings': Record<string, never>;
	'calendars.getIpo': {
		/** From date: 2020-03-15. */
		from: string;
		/** To date: 2020-03-16. */
		to: string;
	};
	'copilot.chat': {
		/** Messages */
		messages: Array<FinnhubAIChatMessageInput>;
	};
	'corporateActions.getIsinChange': {
		/** From date <code>YYYY-MM-DD</code>. */
		from: string;
		/** To date <code>YYYY-MM-DD</code>. */
		to: string;
	};
	'corporateActions.getSymbolChange': {
		/** From date <code>YYYY-MM-DD</code>. */
		from: string;
		/** To date <code>YYYY-MM-DD</code>. */
		to: string;
	};
	'crypto.getCandle': {
		/** Use symbol returned in <code>/crypto/symbol</code> endpoint for this field. */
		symbol: string;
		/** Supported resolution includes <code>1, 5, 15, 30, 60, D, W, M </code>.Some timeframes might not be available depending on the exchange. */
		resolution: string;
		/** UNIX timestamp. Interval initial value. */
		from: number;
		/** UNIX timestamp. Interval end value. */
		to: number;
	};
	'crypto.getExchange': Record<string, never>;
	'crypto.getProfile': {
		/** Crypto symbol such as BTC or ETH. */
		symbol: string;
	};
	'crypto.getSymbol': {
		/** Exchange you want to get the list of symbols from. */
		exchange: string;
	};
	'economics.getCode': Record<string, never>;
	'economics.getSeries': {
		/** Economic code. */
		code: string;
	};
	'economics.listCountries': Record<string, never>;
	'etfs.getAllocation': {
		/** ETF symbol. */
		symbol?: string;
		/** ETF isin. */
		isin?: string;
	};
	'etfs.getCountry': {
		/** ETF symbol. */
		symbol?: string;
		/** ETF isin. */
		isin?: string;
	};
	'etfs.getHoldings': {
		/** ETF symbol. */
		symbol?: string;
		/** ETF isin. */
		isin?: string;
		/** Skip the first n results. You can use this parameter to query historical constituents data. The latest result is returned if skip=0 or not set. */
		skip?: number;
		/** Query holdings by date. You can use either this param or <code>skip</code> param, not both. */
		date?: string;
	};
	'etfs.getProfile': {
		/** ETF symbol. */
		symbol?: string;
		/** ETF isin. */
		isin?: string;
	};
	'etfs.getSector': {
		/** ETF symbol. */
		symbol?: string;
		/** ETF isin. */
		isin?: string;
	};
	'forex.getCandle': {
		/** Use symbol returned in <code>/forex/symbol</code> endpoint for this field. */
		symbol: string;
		/** Supported resolution includes <code>1, 5, 15, 30, 60, D, W, M </code>.Some timeframes might not be available depending on the exchange. */
		resolution: string;
		/** UNIX timestamp. Interval initial value. */
		from: number;
		/** UNIX timestamp. Interval end value. */
		to: number;
	};
	'forex.getExchange': Record<string, never>;
	'forex.getRates': {
		/** Base currency. Default to EUR. */
		base?: string;
		/** Date. Leave blank to get the latest data. */
		date?: string;
	};
	'forex.getSymbol': {
		/** Exchange you want to get the list of symbols from. */
		exchange: string;
	};
	'globalFilings.download': {
		/** Document's id. Note that this is different from filingId as 1 filing can contain multiple documents. */
		documentId: string;
	};
	'globalFilings.getFilter': {
		/** Field to get available filters. Available filters are "countries", "exchanges", "exhibits", "forms", "gics", "naics", "caps", "acts", and "sort". */
		field: string;
		/** Get available forms for each source. */
		source?: string;
	};
	'globalFilings.search': {
		/** Search query */
		query: string;
		/** List of isin to search, comma separated (Max: 50). */
		isins?: string;
		/** List of cusip to search, comma separated (Max: 50). */
		cusips?: string;
		/** List of SEC Center Index Key to search, comma separated (Max: 50). */
		ciks?: string;
		/** List of SEDAR issuer number to search, comma separated (Max: 50). */
		sedarIds?: string;
		/** List of Companies House number to search, comma separated (Max: 50). */
		chIds?: string;
		/** List of symbols to search, comma separated (Max: 50). */
		symbols?: string;
		/** List of sedols to search, comma separated (Max: 50). */
		sedols?: string;
		/** List of sources to search, comma separated (Max: 50). Look at <code>/filter</code> endpoint to see all available values. */
		sources?: string;
		/** List of forms to search, comma separated (Max: 50). Look at <code>/filter</code> endpoint to see all available values. */
		forms?: string;
		/** List of gics to search, comma separated (Max: 50). Look at <code>/filter</code> endpoint to see all available values. */
		gics?: string;
		/** List of sources to search, comma separated (Max: 50). Look at <code>/filter</code> endpoint to see all available values. */
		naics?: string;
		/** List of exhibits to search, comma separated (Max: 50). Look at <code>/filter</code> endpoint to see all available values. */
		exhibits?: string;
		/** List of exchanges to search, comma separated (Max: 50). Look at <code>/filter</code> endpoint to see all available values. */
		exchanges?: string;
		/** List of sources to search, comma separated (Max: 50). Look at <code>/filter</code> endpoint to see all available values. */
		countries?: string;
		/** List of SEC's exchanges act to search, comma separated. Look at <code>/filter</code> endpoint to see all available values. */
		acts?: string;
		/** List of market capitalization to search, comma separated. Look at <code>/filter</code> endpoint to see all available values. */
		caps?: string;
		/** Search from date in format: YYYY-MM-DD, default from the last 2 years */
		fromDate?: string;
		/** Search to date in format: YYYY-MM-DD, default to today */
		toDate?: string;
		/** Use for pagination, default to page 1 */
		page?: string;
		/** Sort result by, default: sortMostRecent. Look at <code>/filter</code> endpoint to see all available values. */
		sort?: string;
		/** Enable highlight in returned filings. If enabled, only return 10 results each time */
		highlighted?: boolean;
	};
	'globalFilings.searchInFiling': {
		/** Search query */
		query: string;
		/** Filing Id to search */
		filingId: string;
	};
	'health.getUs': Record<string, never>;
	'indices.getConstituents': {
		/** symbol */
		symbol: string;
	};
	'institutional.getOwnership': {
		/** Filter by symbol. */
		symbol: string;
		/** Filter by CUSIP. */
		cusip: string;
		/** From date <code>YYYY-MM-DD</code>. */
		from: string;
		/** To date <code>YYYY-MM-DD</code>. */
		to: string;
	};
	'institutional.getPortfolio': {
		/** Fund's CIK. */
		cik: string;
		/** From date <code>YYYY-MM-DD</code>. */
		from: string;
		/** To date <code>YYYY-MM-DD</code>. */
		to: string;
	};
	'institutional.getProfile': {
		/** Filter by CIK. Leave blank to get the full list. */
		cik?: string;
	};
	'mutualFunds.getCountry': {
		/** Symbol. */
		symbol?: string;
		/** Fund's isin. */
		isin?: string;
	};
	'mutualFunds.getEet': {
		/** ISIN. */
		isin: string;
	};
	'mutualFunds.getEetPai': {
		/** ISIN. */
		isin: string;
	};
	'mutualFunds.getHoldings': {
		/** Fund's symbol. */
		symbol?: string;
		/** Fund's isin. */
		isin?: string;
		/** Skip the first n results. You can use this parameter to query historical constituents data. The latest result is returned if skip=0 or not set. */
		skip?: number;
	};
	'mutualFunds.getProfile': {
		/** Fund's symbol. */
		symbol?: string;
		/** Fund's isin. */
		isin?: string;
	};
	'mutualFunds.getSector': {
		/** Mutual Fund symbol. */
		symbol?: string;
		/** Fund's isin. */
		isin?: string;
	};
	'news.getSentiment': {
		/** Company symbol. */
		symbol: string;
	};
	'news.listCompany': {
		/** Company symbol. */
		symbol: string;
		/** From date <code>YYYY-MM-DD</code>. */
		from: string;
		/** To date <code>YYYY-MM-DD</code>. */
		to: string;
	};
	'news.listMarket': {
		/** This parameter can be 1 of the following values <code>general, forex, crypto, merger</code>. */
		category: string;
		/** Use this field to get only news after this ID. Default to 0 */
		minId?: number;
	};
	'news.listPressReleases': {
		/** Company symbol. */
		symbol: string;
		/** From time: 2020-01-01. */
		from?: string;
		/** To time: 2020-01-05. */
		to?: string;
	};
	'sectors.getMetrics': {
		/** Region. A list of supported values for this field can be found <a href="https://docs.google.com/spreadsheets/d/1afedyv7yWJ-z7pMjaAZK-f6ENY3mI3EBCk95QffpoHw/edit?usp=sharing" target="_blank">here</a>. */
		region: string;
	};
	'stocks.getBasicDividends': {
		/** Symbol. */
		symbol: string;
	};
	'stocks.getBbo': {
		/** Symbol. */
		symbol: string;
		/** Date: 2020-04-02. */
		date: string;
		/** Limit number of ticks returned. Maximum value: <code>25000</code> */
		limit: number;
		/** Number of ticks to skip. Use this parameter to loop through the entire data. */
		skip: number;
	};
	'stocks.getBidask': {
		/** Symbol. */
		symbol: string;
	};
	'stocks.getCandle': {
		/** Symbol. */
		symbol: string;
		/** Supported resolution includes <code>1, 5, 15, 30, 60, D, W, M </code>.Some timeframes might not be available depending on the exchange. */
		resolution: string;
		/** UNIX timestamp. Interval initial value. */
		from: number;
		/** UNIX timestamp. Interval end value. */
		to: number;
	};
	'stocks.getCapexEstimate': {
		/** Symbol of the company: AAPL. */
		symbol: string;
		/** Can take 1 of the following values: <code>annual, quarterly</code>. Default to <code>quarterly</code> */
		freq?: string;
	};
	'stocks.getCompanyProfile': {
		/** Symbol of the company: AAPL e.g. */
		symbol?: string;
		/** ISIN */
		isin?: string;
		/** CUSIP */
		cusip?: string;
	};
	'stocks.getCompanyProfileBasic': {
		/** Symbol of the company: AAPL e.g. */
		symbol?: string;
		/** ISIN */
		isin?: string;
		/** CUSIP */
		cusip?: string;
	};
	'stocks.getCongressionalTrading': {
		/** Symbol of the company: AAPL. */
		symbol: string;
		/** From date <code>YYYY-MM-DD</code>. */
		from: string;
		/** To date <code>YYYY-MM-DD</code>. */
		to: string;
	};
	'stocks.getDividend': {
		/** Symbol. */
		symbol: string;
		/** YYYY-MM-DD. */
		from: string;
		/** YYYY-MM-DD. */
		to: string;
	};
	'stocks.getDpsEstimate': {
		/** Symbol of the company: AAPL. */
		symbol: string;
		/** Can take 1 of the following values: <code>annual, quarterly</code>. Default to <code>quarterly</code> */
		freq?: string;
	};
	'stocks.getEarnings': {
		/** Symbol of the company: AAPL. */
		symbol: string;
		/** Limit number of period returned. Leave blank to get the full history. */
		limit?: number;
	};
	'stocks.getEarningsCallLive': {
		/** From date <code>YYYY-MM-DD</code>. */
		from?: string;
		/** To date <code>YYYY-MM-DD</code>. */
		to?: string;
		/** Filter by symbol: AAPL. */
		symbol?: string;
	};
	'stocks.getEarningsQualityScore': {
		/** Symbol. */
		symbol: string;
		/** Frequency. Currently support <code>annual</code> and <code>quarterly</code> */
		freq: string;
	};
	'stocks.getEbitEstimate': {
		/** Symbol of the company: AAPL. */
		symbol: string;
		/** Can take 1 of the following values: <code>annual, quarterly</code>. Default to <code>quarterly</code> */
		freq?: string;
	};
	'stocks.getEbitdaEstimate': {
		/** Symbol of the company: AAPL. */
		symbol: string;
		/** Can take 1 of the following values: <code>annual, quarterly</code>. Default to <code>quarterly</code> */
		freq?: string;
	};
	'stocks.getEpsEstimate': {
		/** Symbol of the company: AAPL. */
		symbol: string;
		/** Can take 1 of the following values: <code>annual, quarterly</code>. Default to <code>quarterly</code> */
		freq?: string;
	};
	'stocks.getEsg': {
		/** Symbol. */
		symbol: string;
	};
	'stocks.getExecutive': {
		/** Symbol of the company: AAPL. */
		symbol: string;
	};
	'stocks.getFcfEstimate': {
		/** Symbol of the company: AAPL. */
		symbol: string;
		/** Can take 1 of the following values: <code>annual, quarterly</code>. Default to <code>quarterly</code> */
		freq?: string;
	};
	'stocks.getFilings': {
		/** Symbol. Leave <code>symbol</code>,<code>cik</code> and <code>accessNumber</code> empty to list latest filings. */
		symbol?: string;
		/** CIK. */
		cik?: string;
		/** Access number of a specific report you want to retrieve data from. */
		accessNumber?: string;
		/** Filter by form. You can use this value <code>NT 10-K</code> to find non-timely filings for a company. */
		form?: string;
		/** From date: 2023-03-15. */
		from?: string;
		/** To date: 2023-03-16. */
		to?: string;
	};
	'stocks.getFilingsSentiment': {
		/** Access number of a specific report you want to retrieve data from. */
		accessNumber: string;
	};
	'stocks.getFinancials': {
		/** Symbol of the company: AAPL. */
		symbol: string;
		/** Statement can take 1 of these values <code>bs, ic, cf</code> for Balance Sheet, Income Statement, Cash Flow respectively. */
		statement: string;
		/** Frequency can take 1 of these values <code>annual, quarterly, ttm, ytd</code>. TTM (Trailing Twelve Months) option is available for Income Statement and Cash Flow. YTD (Year To Date) option is only available for Cash Flow. */
		freq: string;
		/** If set to <code>true</code>, it will return Preliminary financial statements for the latest period which are usually available within an hour of the earnings announcement if finalized data is not available yet. This preliminary data is currently available for US companies. You will see… */
		preliminary?: string;
	};
	'stocks.getFinancialsReported': {
		/** Symbol. */
		symbol?: string;
		/** CIK. */
		cik?: string;
		/** Access number of a specific report you want to retrieve financials from. */
		accessNumber?: string;
		/** Frequency. Can be either <code>annual</code> or <code>quarterly</code>. Default to <code>annual</code>. */
		freq?: string;
		/** From date <code>YYYY-MM-DD</code>. Filter for endDate. */
		from?: string;
		/** To date <code>YYYY-MM-DD</code>. Filter for endDate. */
		to?: string;
	};
	'stocks.getFundOwnership': {
		/** Symbol of the company: AAPL. */
		symbol: string;
		/** Limit number of results. Leave empty to get the full list. */
		limit?: number;
	};
	'stocks.getGrossIncomeEstimate': {
		/** Symbol of the company: AAPL. */
		symbol: string;
		/** Can take 1 of the following values: <code>annual, quarterly</code>. Default to <code>quarterly</code> */
		freq?: string;
	};
	'stocks.getHistoricalEmployeeCount': {
		/** Company symbol. */
		symbol: string;
		/** From date <code>YYYY-MM-DD</code>. */
		from: string;
		/** To date <code>YYYY-MM-DD</code>. */
		to: string;
	};
	'stocks.getHistoricalEsg': {
		/** Symbol. */
		symbol: string;
	};
	'stocks.getHistoricalMarketCap': {
		/** Company symbol. */
		symbol: string;
		/** From date <code>YYYY-MM-DD</code>. */
		from: string;
		/** To date <code>YYYY-MM-DD</code>. */
		to: string;
	};
	'stocks.getHistoricalPriceTarget': {
		/** Symbol of the company: AAPL. */
		symbol: string;
	};
	'stocks.getInsiderSentiment': {
		/** Symbol of the company: AAPL. */
		symbol: string;
		/** From date: 2020-03-15. */
		from: string;
		/** To date: 2020-03-16. */
		to: string;
	};
	'stocks.getInsiderTransactions': {
		/** Symbol of the company: AAPL. Leave this param blank to get the latest transactions. */
		symbol: string;
		/** From date: 2020-03-15. */
		from?: string;
		/** To date: 2020-03-16. */
		to?: string;
	};
	'stocks.getInvestmentTheme': {
		/** Investment theme. A full list of themes supported can be found <a target="_blank" href="https://docs.google.com/spreadsheets/d/1ULj9xDh4iPoQj279M084adZ2_S852ttRthKKJ7madYc/edit?usp=sharing">here</a>. */
		theme: string;
	};
	'stocks.getLobbying': {
		/** Symbol. */
		symbol: string;
		/** From date <code>YYYY-MM-DD</code>. */
		from: string;
		/** To date <code>YYYY-MM-DD</code>. */
		to: string;
	};
	'stocks.getMarketHoliday': {
		/** Exchange code. */
		exchange: string;
	};
	'stocks.getMarketStatus': {
		/** Exchange code. */
		exchange: string;
	};
	'stocks.getMetric': {
		/** Symbol of the company: AAPL. */
		symbol: string;
		/** Metric type. Can be 1 of the following values <code>all</code> */
		metric: string;
	};
	'stocks.getNetIncomeEstimate': {
		/** Symbol of the company: AAPL. */
		symbol: string;
		/** Can take 1 of the following values: <code>annual, quarterly</code>. Default to <code>quarterly</code> */
		freq?: string;
	};
	'stocks.getNewsroom': {
		/** Company symbol. */
		symbol: string;
		/** From time: 2025-01-01. */
		from?: string;
		/** To time: 2026-01-05. */
		to?: string;
	};
	'stocks.getOcfEstimate': {
		/** Symbol of the company: AAPL. */
		symbol: string;
		/** Can take 1 of the following values: <code>annual, quarterly</code>. Default to <code>quarterly</code> */
		freq?: string;
	};
	'stocks.getOwnership': {
		/** Symbol of the company: AAPL. */
		symbol: string;
		/** Limit number of results. Leave empty to get the full list. */
		limit?: number;
	};
	'stocks.getPeers': {
		/** Symbol of the company: AAPL. */
		symbol: string;
		/** Specify the grouping criteria for choosing peers.Supporter values: <code>sector</code>, <code>industry</code>, <code>subIndustry</code>. Default to <code>subIndustry</code>. */
		grouping?: string;
	};
	'stocks.getPresentation': {
		/** Company symbol. */
		symbol: string;
	};
	'stocks.getPretaxIncomeEstimate': {
		/** Symbol of the company: AAPL. */
		symbol: string;
		/** Can take 1 of the following values: <code>annual, quarterly</code>. Default to <code>quarterly</code> */
		freq?: string;
	};
	'stocks.getPriceMetric': {
		/** Symbol of the company: AAPL. */
		symbol: string;
	};
	'stocks.getPriceTarget': {
		/** Symbol of the company: AAPL. */
		symbol: string;
	};
	'stocks.getQuote': {
		/** Symbol */
		symbol: string;
	};
	'stocks.getRecommendation': {
		/** Symbol of the company: AAPL. */
		symbol: string;
	};
	'stocks.getRevenueBreakdown': {
		/** Symbol. */
		symbol?: string;
		/** CIK. */
		cik?: string;
	};
	'stocks.getRevenueBreakdownAndKpis': {
		/** Symbol. */
		symbol: string;
	};
	'stocks.getRevenueEstimate': {
		/** Symbol of the company: AAPL. */
		symbol: string;
		/** Can take 1 of the following values: <code>annual, quarterly</code>. Default to <code>quarterly</code> */
		freq?: string;
	};
	'stocks.getSimilarityIndex': {
		/** Symbol. Required if cik is empty */
		symbol?: string;
		/** CIK. Required if symbol is empty */
		cik?: string;
		/** <code>annual</code> or <code>quarterly</code>. Default to <code>annual</code> */
		freq?: string;
	};
	'stocks.getSocialSentiment': {
		/** Company symbol. */
		symbol: string;
		/** From date <code>YYYY-MM-DD</code>. */
		from?: string;
		/** To date <code>YYYY-MM-DD</code>. */
		to?: string;
	};
	'stocks.getSplit': {
		/** Symbol. */
		symbol: string;
		/** YYYY-MM-DD. */
		from: string;
		/** YYYY-MM-DD. */
		to: string;
	};
	'stocks.getSupplyChain': {
		/** Symbol. */
		symbol: string;
	};
	'stocks.getSymbol': {
		/** Exchange you want to get the list of symbols from. List of exchange codes can be found <a href="https://docs.google.com/spreadsheets/d/1I3pBxjfXB056-g_JYf_6o3Rns3BV2kMGG1nCatb91ls/edit?usp=sharing" target="_blank">here</a>. */
		exchange: string;
		/** Filter by MIC code. */
		mic?: string;
		/** Filter by security type used by OpenFigi standard. */
		securityType?: string;
		/** Filter by currency. */
		currency?: string;
	};
	'stocks.getTick': {
		/** Symbol. */
		symbol: string;
		/** Date: 2020-04-02. */
		date: string;
		/** Limit number of ticks returned. Maximum value: <code>25000</code> */
		limit: number;
		/** Number of ticks to skip. Use this parameter to loop through the entire data. */
		skip: number;
	};
	'stocks.getTranscript': {
		/** Transcript's id obtained with <a href="#transcripts-list">Transcripts List endpoint</a>. */
		id: string;
	};
	'stocks.getUpgradeDowngrade': {
		/** Symbol of the company: AAPL. If left blank, the API will return latest stock upgrades/downgrades. */
		symbol?: string;
		/** From date: 2000-03-15. */
		from?: string;
		/** To date: 2020-03-16. */
		to?: string;
	};
	'stocks.getUsaSpending': {
		/** Symbol. */
		symbol: string;
		/** From date <code>YYYY-MM-DD</code>. Filter for <code>actionDate</code> */
		from: string;
		/** To date <code>YYYY-MM-DD</code>. Filter for <code>actionDate</code> */
		to: string;
	};
	'stocks.getUsptoPatent': {
		/** Symbol. */
		symbol: string;
		/** From date <code>YYYY-MM-DD</code>. */
		from: string;
		/** To date <code>YYYY-MM-DD</code>. */
		to: string;
	};
	'stocks.getVisaApplication': {
		/** Symbol. */
		symbol: string;
		/** From date <code>YYYY-MM-DD</code>. Filter on the <code>beginDate</code> column. */
		from: string;
		/** To date <code>YYYY-MM-DD</code>. Filter on the <code>beginDate</code> column. */
		to: string;
	};
	'stocks.listTranscripts': {
		/** Company symbol: AAPL. Leave empty to list the latest transcripts */
		symbol: string;
	};
	'symbols.search': {
		/** Query text can be symbol, name, isin, or cusip. */
		q: string;
		/** Exchange limit. */
		exchange?: string;
	};
	'technicalAnalysis.getIndicator': {
		/** symbol */
		symbol: string;
		/** Supported resolution includes <code>1, 5, 15, 30, 60, D, W, M </code>.Some timeframes might not be available depending on the exchange. */
		resolution: string;
		/** UNIX timestamp. Interval initial value. */
		from: number;
		/** UNIX timestamp. Interval end value. */
		to: number;
		/** Indicator name. Full list can be found <a href="https://docs.google.com/spreadsheets/d/1ylUvKHVYN2E87WdwIza8ROaCpd48ggEl1k5i5SgA29k/edit?usp=sharing" target="_blank">here</a>. */
		indicator: string;
		/** Indicator-specific query parameters, such as timeperiod for RSI. */
		indicatorFields?: Record<string, number | string | boolean>;
	};
	'technicalAnalysis.getPattern': {
		/** Symbol */
		symbol: string;
		/** Supported resolution includes <code>1, 5, 15, 30, 60, D, W, M </code>.Some timeframes might not be available depending on the exchange. */
		resolution: string;
	};
	'technicalAnalysis.getSupportResistance': {
		/** Symbol */
		symbol: string;
		/** Supported resolution includes <code>1, 5, 15, 30, 60, D, W, M </code>.Some timeframes might not be available depending on the exchange. */
		resolution: string;
	};
	'technicalAnalysis.getTechnicalIndicator': {
		/** symbol */
		symbol: string;
		/** Supported resolution includes <code>1, 5, 15, 30, 60, D, W, M </code>.Some timeframes might not be available depending on the exchange. */
		resolution: string;
	};
};

export type FinnhubOperationOutputs = {
	'airlines.getPriceIndex': FinnhubAirlinePriceIndexData;
	'banks.listBranches': FinnhubBankBranchRes;
	'bonds.getPrice': FinnhubBondCandles;
	'bonds.getProfile': FinnhubBondProfile;
	'bonds.getTick': FinnhubBondTickData;
	'bonds.getYieldCurve': FinnhubBondYieldCurve;
	'calendars.getEarnings': FinnhubEarningsCalendar;
	'calendars.getEconomic': FinnhubEconomicCalendar;
	'calendars.getFdaMeetings': Array<FinnhubFDAComitteeMeeting>;
	'calendars.getIpo': FinnhubIPOCalendar;
	'copilot.chat': FinnhubAIChatResponse;
	'corporateActions.getIsinChange': FinnhubIsinChange;
	'corporateActions.getSymbolChange': FinnhubSymbolChange;
	'crypto.getCandle': FinnhubCryptoCandles;
	'crypto.getExchange': Array<string>;
	'crypto.getProfile': FinnhubCryptoProfile;
	'crypto.getSymbol': Array<FinnhubCryptoSymbol>;
	'economics.getCode': Array<FinnhubEconomicCode>;
	'economics.getSeries': FinnhubEconomicData;
	'economics.listCountries': Array<FinnhubCountryMetadata>;
	'etfs.getAllocation': FinnhubETFsAllocation;
	'etfs.getCountry': FinnhubETFsCountryExposure;
	'etfs.getHoldings': FinnhubETFsHoldings;
	'etfs.getProfile': FinnhubETFsProfile;
	'etfs.getSector': FinnhubETFsSectorExposure;
	'forex.getCandle': FinnhubForexCandles;
	'forex.getExchange': Array<string>;
	'forex.getRates': FinnhubForexrates;
	'forex.getSymbol': Array<FinnhubForexSymbol>;
	'globalFilings.download': FinnhubJsonValue;
	'globalFilings.getFilter': Array<FinnhubSearchFilter>;
	'globalFilings.search': FinnhubSearchResponse;
	'globalFilings.searchInFiling': FinnhubInFilingResponse;
	'health.getUs': Array<FinnhubCovidInfo>;
	'indices.getConstituents': FinnhubIndicesConstituents;
	'institutional.getOwnership': FinnhubInstitutionalOwnership;
	'institutional.getPortfolio': FinnhubInstitutionalPortfolio;
	'institutional.getProfile': FinnhubInstitutionalProfile;
	'mutualFunds.getCountry': FinnhubMutualFundCountryExposure;
	'mutualFunds.getEet': FinnhubMutualFundEet;
	'mutualFunds.getEetPai': FinnhubMutualFundEetPai;
	'mutualFunds.getHoldings': FinnhubMutualFundHoldings;
	'mutualFunds.getProfile': FinnhubMutualFundProfile;
	'mutualFunds.getSector': FinnhubMutualFundSectorExposure;
	'news.getSentiment': FinnhubNewsSentiment;
	'news.listCompany': Array<FinnhubCompanyNews>;
	'news.listMarket': Array<FinnhubMarketNews>;
	'news.listPressReleases': FinnhubPressRelease;
	'sectors.getMetrics': FinnhubSectorMetric;
	'stocks.getBasicDividends': FinnhubDividends2;
	'stocks.getBbo': FinnhubHistoricalNBBO;
	'stocks.getBidask': FinnhubLastBidAsk;
	'stocks.getCandle': FinnhubStockCandles;
	'stocks.getCapexEstimate': FinnhubCapexEstimates;
	'stocks.getCompanyProfile': FinnhubCompanyProfile;
	'stocks.getCompanyProfileBasic': FinnhubCompanyProfile2;
	'stocks.getCongressionalTrading': FinnhubCongressionalTrading;
	'stocks.getDividend': Array<FinnhubDividends>;
	'stocks.getDpsEstimate': FinnhubDpsEstimates;
	'stocks.getEarnings': Array<FinnhubEarningResult>;
	'stocks.getEarningsCallLive': FinnhubEarningsCallLive;
	'stocks.getEarningsQualityScore': FinnhubCompanyEarningsQualityScore;
	'stocks.getEbitEstimate': FinnhubEbitEstimates;
	'stocks.getEbitdaEstimate': FinnhubEbitdaEstimates;
	'stocks.getEpsEstimate': FinnhubEarningsEstimates;
	'stocks.getEsg': FinnhubCompanyESG;
	'stocks.getExecutive': FinnhubCompanyExecutive;
	'stocks.getFcfEstimate': FinnhubFcfEstimates;
	'stocks.getFilings': Array<FinnhubFiling>;
	'stocks.getFilingsSentiment': FinnhubSECSentimentAnalysis;
	'stocks.getFinancials': FinnhubFinancialStatements;
	'stocks.getFinancialsReported': FinnhubFinancialsAsReported;
	'stocks.getFundOwnership': FinnhubFundOwnership;
	'stocks.getGrossIncomeEstimate': FinnhubGrossIncomeEstimates;
	'stocks.getHistoricalEmployeeCount': FinnhubHistoricalEmployeeCount;
	'stocks.getHistoricalEsg': FinnhubHistoricalCompanyESG;
	'stocks.getHistoricalMarketCap': FinnhubHistoricalMarketCapData;
	'stocks.getHistoricalPriceTarget': FinnhubHistoricalPriceTarget;
	'stocks.getInsiderSentiment': FinnhubInsiderSentiments;
	'stocks.getInsiderTransactions': FinnhubInsiderTransactions;
	'stocks.getInvestmentTheme': FinnhubInvestmentThemes;
	'stocks.getLobbying': FinnhubLobbyingResult;
	'stocks.getMarketHoliday': FinnhubMarketHoliday;
	'stocks.getMarketStatus': FinnhubMarketStatus;
	'stocks.getMetric': FinnhubBasicFinancials;
	'stocks.getNetIncomeEstimate': FinnhubNetIncomeEstimates;
	'stocks.getNewsroom': FinnhubNewsroom;
	'stocks.getOcfEstimate': FinnhubOcfEstimates;
	'stocks.getOwnership': FinnhubOwnership;
	'stocks.getPeers': Array<string>;
	'stocks.getPresentation': FinnhubStockPresentation;
	'stocks.getPretaxIncomeEstimate': FinnhubPretaxIncomeEstimates;
	'stocks.getPriceMetric': FinnhubPriceMetrics;
	'stocks.getPriceTarget': FinnhubPriceTarget;
	'stocks.getQuote': FinnhubQuote;
	'stocks.getRecommendation': Array<FinnhubRecommendationTrend>;
	'stocks.getRevenueBreakdown': FinnhubRevenueBreakdown;
	'stocks.getRevenueBreakdownAndKpis': FinnhubRevenueBreakdown2;
	'stocks.getRevenueEstimate': FinnhubRevenueEstimates;
	'stocks.getSimilarityIndex': FinnhubSimilarityIndex;
	'stocks.getSocialSentiment': FinnhubSocialSentiment;
	'stocks.getSplit': Array<FinnhubSplit>;
	'stocks.getSupplyChain': FinnhubSupplyChainRelationships;
	'stocks.getSymbol': Array<FinnhubStockSymbol>;
	'stocks.getTick': FinnhubTickData;
	'stocks.getTranscript': FinnhubEarningsCallTranscripts;
	'stocks.getUpgradeDowngrade': Array<FinnhubUpgradeDowngrade>;
	'stocks.getUsaSpending': FinnhubUsaSpendingResult;
	'stocks.getUsptoPatent': FinnhubUsptoPatentResult;
	'stocks.getVisaApplication': FinnhubVisaApplicationResult;
	'stocks.listTranscripts': FinnhubEarningsCallTranscriptsList;
	'symbols.search': FinnhubSymbolLookup;
	'technicalAnalysis.getIndicator': FinnhubTechnicalIndicator;
	'technicalAnalysis.getPattern': FinnhubPatternRecognition;
	'technicalAnalysis.getSupportResistance': FinnhubSupportResistance;
	'technicalAnalysis.getTechnicalIndicator': FinnhubAggregateIndicators;
};
