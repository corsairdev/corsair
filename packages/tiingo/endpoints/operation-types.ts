// Generated from Tiingo's OpenAPI spec (https://www.tiingo.com/documentation/,
// fetched 2026-12-08); tiingo-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type TiingoJsonValue =
	| null
	| boolean
	| number
	| string
	| TiingoJsonValue[]
	| { [key: string]: TiingoJsonValue | undefined };

export const TIINGO_OPERATION_IDS = [
	'account.test',
	'boats.getPrices',
	'boats.getQuote',
	'boats.listQuotes',
	'crypto.getPrices',
	'crypto.listTickers',
	'cryptoYield.getMetrics',
	'cryptoYield.getTicks',
	'cryptoYield.listPlatforms',
	'cryptoYield.listPools',
	'daily.getPrices',
	'daily.getTicker',
	'distributions.getHistory',
	'distributions.getYield',
	'distributions.list',
	'equity.getPrices',
	'equity.getQuote',
	'equity.listQuotes',
	'forex.getPrices',
	'forex.getQuote',
	'forex.listQuotes',
	'fundamentals.getDaily',
	'fundamentals.getStatements',
	'fundamentals.listDefinitions',
	'fundamentals.listMetadata',
	'funds.getMetadata',
	'funds.getMetrics',
	'iex.getPrices',
	'iex.getQuote',
	'iex.listQuotes',
	'news.list',
	'smallExchange.getDaily',
	'smallExchange.getIntraday',
	'smallExchange.getQuote',
	'smallExchange.listContracts',
	'smallExchange.listQuotes',
	'splits.getHistory',
	'splits.list',
	'symbols.search',
	'symbols.searchByPath',
] as const;

export type TiingoOperationId = (typeof TIINGO_OPERATION_IDS)[number];

export type TiingoOperationInputs = {
	'account.test': Record<string, never>;
	'boats.getPrices': {
		ticker: string;
		startDate?: string;
		endDate?: string;
		resampleFreq?: string;
		afterHours?: boolean;
		forceFill?: boolean;
	};
	'boats.getQuote': {
		ticker: string;
	};
	'boats.listQuotes': {
		tickers?: string;
	};
	'crypto.getPrices': {
		tickers?: string;
		startDate?: string;
		endDate?: string;
		resampleFreq?: string;
		exchanges?: string;
		includeRawExchangeData?: boolean;
	};
	'crypto.listTickers': {
		tickers?: string;
	};
	'cryptoYield.getMetrics': {
		poolCode: string;
		startDate?: string;
		endDate?: string;
		resampleFreq?: string;
	};
	'cryptoYield.getTicks': {
		poolCodes?: string;
	};
	'cryptoYield.listPlatforms': Record<string, never>;
	'cryptoYield.listPools': {
		poolCodes?: string;
		platformCodes?: string;
	};
	'daily.getPrices': {
		ticker: string;
		startDate?: string;
		endDate?: string;
		resampleFreq?: 'daily' | 'weekly' | 'monthly' | 'annually';
		sort?: string;
	};
	'daily.getTicker': {
		ticker: string;
	};
	'distributions.getHistory': {
		ticker: string;
		startExDate?: string;
		endExDate?: string;
	};
	'distributions.getYield': {
		ticker: string;
		columns?: string;
	};
	'distributions.list': {
		exDate?: string;
	};
	'equity.getPrices': {
		ticker: string;
		startDate?: string;
		endDate?: string;
		resampleFreq?: string;
		columns?: string;
		afterHours?: boolean;
		forceFill?: boolean;
	};
	'equity.getQuote': {
		ticker: string;
	};
	'equity.listQuotes': {
		tickers?: string;
	};
	'forex.getPrices': {
		ticker: string;
		startDate?: string;
		endDate?: string;
		resampleFreq?: string;
	};
	'forex.getQuote': {
		ticker: string;
	};
	'forex.listQuotes': {
		tickers: string;
	};
	'fundamentals.getDaily': {
		ticker: string;
		startDate?: string;
		endDate?: string;
		sort?: string;
		columns?: string;
	};
	'fundamentals.getStatements': {
		ticker: string;
		startDate?: string;
		endDate?: string;
		asReported?: boolean;
		sort?: string;
	};
	'fundamentals.listDefinitions': Record<string, never>;
	'fundamentals.listMetadata': {
		tickers?: string;
	};
	'funds.getMetadata': {
		ticker: string;
	};
	'funds.getMetrics': {
		ticker: string;
		startDate?: string;
		endDate?: string;
		resampleFreq?: string;
	};
	'iex.getPrices': {
		ticker: string;
		startDate?: string;
		endDate?: string;
		resampleFreq?: string;
		columns?: string;
		afterHours?: boolean;
		forceFill?: boolean;
	};
	'iex.getQuote': {
		ticker: string;
	};
	'iex.listQuotes': {
		tickers?: string;
	};
	'news.list': {
		tickers?: string;
		source?: string;
		startDate?: string;
		endDate?: string;
		sortBy?: 'publishedDate' | 'crawlDate';
		limit?: number;
		offset?: number;
	};
	'smallExchange.getDaily': {
		ticker: string;
		startDate?: string;
		endDate?: string;
		resampleFreq?: string;
	};
	'smallExchange.getIntraday': {
		ticker: string;
		startDate?: string;
		endDate?: string;
		resampleFreq?: string;
	};
	'smallExchange.getQuote': {
		ticker: string;
	};
	'smallExchange.listContracts': {
		tickers?: string;
	};
	'smallExchange.listQuotes': {
		tickers?: string;
	};
	'splits.getHistory': {
		ticker: string;
		startExDate?: string;
		endExDate?: string;
	};
	'splits.list': {
		exDate?: string;
	};
	'symbols.search': {
		query: string;
		exactTickerMatch?: boolean;
		includeDelisted?: boolean;
		limit?: number;
	};
	'symbols.searchByPath': {
		query: string;
		exactTickerMatch?: boolean;
		includeDelisted?: boolean;
		limit?: number;
	};
};

export type TiingoOperationOutputs = {
	'account.test': {
		message?: string | null;
	};
	'boats.getPrices': Array<{
		date?: string | null;
		open?: number | null;
		high?: number | null;
		low?: number | null;
		close?: number | null;
		volume?: number | null;
	}>;
	'boats.getQuote': Array<{
		ticker?: string | null;
		timestamp?: string | null;
		quoteTimestamp?: string | null;
		lastSaleTimestamp?: string | null;
		prevDate?: string | null;
		last?: number | null;
		lastSize?: number | null;
		tngoLast?: number | null;
		prevClose?: number | null;
		open?: number | null;
		high?: number | null;
		low?: number | null;
		mid?: number | null;
		volume?: number | null;
		bidPrice?: number | null;
		bidSize?: number | null;
		askPrice?: number | null;
		askSize?: number | null;
	}>;
	'boats.listQuotes': Array<{
		ticker?: string | null;
		timestamp?: string | null;
		quoteTimestamp?: string | null;
		lastSaleTimestamp?: string | null;
		prevDate?: string | null;
		last?: number | null;
		lastSize?: number | null;
		tngoLast?: number | null;
		prevClose?: number | null;
		open?: number | null;
		high?: number | null;
		low?: number | null;
		mid?: number | null;
		volume?: number | null;
		bidPrice?: number | null;
		bidSize?: number | null;
		askPrice?: number | null;
		askSize?: number | null;
	}>;
	'crypto.getPrices': Array<{
		ticker?: string | null;
		baseCurrency?: string | null;
		quoteCurrency?: string | null;
		priceData?: Array<{
			date?: string | null;
			open?: number | null;
			high?: number | null;
			low?: number | null;
			close?: number | null;
			tradesDone?: number | null;
			volume?: number | null;
			volumeNotional?: number | null;
		}> | null;
		exchangeData?: Record<string, TiingoJsonValue> | null;
	}>;
	'crypto.listTickers': Array<{
		ticker?: string | null;
		baseCurrency?: string | null;
		quoteCurrency?: string | null;
		name?: string | null;
		description?: string | null;
	}>;
	'cryptoYield.getMetrics': Array<{
		date?: string | null;
		openVariableBorrowRate?: number | null;
		highVariableBorrowRate?: number | null;
		lowVariableBorrowRate?: number | null;
		closeVariableBorrowRate?: number | null;
		openStableBorrowRate?: number | null;
		highStableBorrowRate?: number | null;
		lowStableBorrowRate?: number | null;
		closeStableBorrowRate?: number | null;
		openTotalVariableBorrowAmount?: number | null;
		highTotalVariableBorrowAmount?: number | null;
		lowTotalVariableBorrowAmount?: number | null;
		closeTotalVariableBorrowAmount?: number | null;
		openTotalStableBorrowAmount?: number | null;
		highTotalStableBorrowAmount?: number | null;
		lowTotalStableBorrowAmount?: number | null;
		closeTotalStableBorrowAmount?: number | null;
		openTotalBorrowAmount?: number | null;
		highTotalBorrowAmount?: number | null;
		lowTotalBorrowAmount?: number | null;
		closeTotalBorrowAmount?: number | null;
		openSupplyRate?: number | null;
		highSupplyRate?: number | null;
		lowSupplyRate?: number | null;
		closeSupplyRate?: number | null;
		openTotalSupplyAmount?: number | null;
		highTotalSupplyAmount?: number | null;
		lowTotalSupplyAmount?: number | null;
		closeTotalSupplyAmount?: number | null;
		openAvailableLiquidityAmount?: number | null;
		highAvailableLiquidityAmount?: number | null;
		lowAvailableLiquidityAmount?: number | null;
		closeAvailableLiquidityAmount?: number | null;
	}>;
	'cryptoYield.getTicks': Array<{
		date?: string | null;
		poolCode?: string | null;
		variableBorrowRate?: number | null;
		totalStableBorrowAmount?: number | null;
		totalVariableBorrowAmount?: number | null;
		totalBorrowAmount?: number | null;
		supplyRate?: number | null;
		totalSupplyAmount?: number | null;
		availableLiquidityAmount?: number | null;
	}>;
	'cryptoYield.listPlatforms': Array<{
		name?: string | null;
		platformCode?: string | null;
		network?: string | null;
	}>;
	'cryptoYield.listPools': Array<{
		name?: string | null;
		poolCode?: string | null;
		yieldPlatform?: string | null;
		borrowRateDenomination?: string | null;
		totalBorrowDenomination?: string | null;
		supplyRateDenomination?: string | null;
		totalSupplyDenomination?: string | null;
	}>;
	'daily.getPrices': Array<{
		date?: string | null;
		open?: number | null;
		high?: number | null;
		low?: number | null;
		close?: number | null;
		volume?: number | null;
		adjOpen?: number | null;
		adjHigh?: number | null;
		adjLow?: number | null;
		adjClose?: number | null;
		adjVolume?: number | null;
		divCash?: number | null;
		splitFactor?: number | null;
	}>;
	'daily.getTicker': {
		ticker?: string | null;
		name?: string | null;
		exchangeCode?: string | null;
		description?: string | null;
		startDate?: string | null;
		endDate?: string | null;
	};
	'distributions.getHistory': Array<{
		permaTicker?: string | null;
		ticker?: string | null;
		exDate?: string | null;
		paymentDate?: string | null;
		recordDate?: string | null;
		declarationDate?: string | null;
		distributionFrequency?: string | null;
		distribution?: number | null;
	}>;
	'distributions.getYield': Array<{
		date?: string | null;
		trailingDiv1Y?: (number | string) | null;
	}>;
	'distributions.list': Array<{
		permaTicker?: string | null;
		ticker?: string | null;
		exDate?: string | null;
		paymentDate?: string | null;
		recordDate?: string | null;
		declarationDate?: string | null;
		distributionFrequency?: string | null;
		distribution?: number | null;
	}>;
	'equity.getPrices': Array<{
		date?: string | null;
		open?: number | null;
		high?: number | null;
		low?: number | null;
		close?: number | null;
		volume?: number | null;
	}>;
	'equity.getQuote': Array<{
		ticker?: string | null;
		timestamp?: string | null;
		prevDate?: string | null;
		tngoLast?: number | null;
		lqRefPrice?: number | null;
		prevClose?: number | null;
		open?: number | null;
		high?: number | null;
		low?: number | null;
		volume?: number | null;
		lqSpread?: number | null;
		lqBidPrice?: number | null;
		lqBidSize?: number | null;
		lqAskPrice?: number | null;
		lqAskSize?: number | null;
	}>;
	'equity.listQuotes': Array<{
		ticker?: string | null;
		timestamp?: string | null;
		prevDate?: string | null;
		tngoLast?: number | null;
		lqRefPrice?: number | null;
		prevClose?: number | null;
		open?: number | null;
		high?: number | null;
		low?: number | null;
		volume?: number | null;
		lqSpread?: number | null;
		lqBidPrice?: number | null;
		lqBidSize?: number | null;
		lqAskPrice?: number | null;
		lqAskSize?: number | null;
	}>;
	'forex.getPrices': Array<{
		date?: string | null;
		ticker?: string | null;
		open?: number | null;
		high?: number | null;
		low?: number | null;
		close?: number | null;
	}>;
	'forex.getQuote': Array<{
		ticker?: string | null;
		quoteTimestamp?: string | null;
		bidPrice?: number | null;
		bidSize?: number | null;
		askPrice?: number | null;
		askSize?: number | null;
		midPrice?: number | null;
	}>;
	'forex.listQuotes': Array<{
		ticker?: string | null;
		quoteTimestamp?: string | null;
		bidPrice?: number | null;
		bidSize?: number | null;
		askPrice?: number | null;
		askSize?: number | null;
		midPrice?: number | null;
	}>;
	'fundamentals.getDaily': Array<{
		date?: string | null;
		marketCap?: number | null;
		enterpriseVal?: number | null;
		peRatio?: number | null;
		pbRatio?: number | null;
		trailingPEG1Y?: number | null;
	}>;
	'fundamentals.getStatements': Array<{
		date?: string | null;
		quarter?: number | null;
		year?: number | null;
		statementData?: Record<string, TiingoJsonValue> | null;
	}>;
	'fundamentals.listDefinitions': Array<{
		dataCode?: string | null;
		name?: string | null;
		description?: string | null;
		statementType?: string | null;
		units?: string | null;
	}>;
	'fundamentals.listMetadata': Array<{
		permaTicker?: string | null;
		ticker?: string | null;
		name?: string | null;
		sector?: string | null;
		industry?: string | null;
		sicSector?: string | null;
		sicIndustry?: string | null;
		reportingCurrency?: string | null;
		location?: string | null;
		companyWebsite?: string | null;
		secFilingWebsite?: string | null;
		statementLastUpdated?: string | null;
		dailyLastUpdated?: string | null;
		sicCode?: number | string | null;
		isActive?: boolean | null;
		isADR?: boolean | null;
	}>;
	'funds.getMetadata': {
		ticker?: string | null;
		name?: string | null;
		description?: string | null;
		shareClass?: string | null;
		netExpense?: number | null;
		otherShareClasses?: Array<{
			ticker?: string | null;
			name?: string | null;
			shareClass?: string | null;
			netExpense?: number | null;
		}> | null;
	};
	'funds.getMetrics': Array<{
		prospectusDate?: string | null;
		netExpense?: number | null;
		grossExpense?: number | null;
		managementFee?: number | null;
		'12b1'?: number | null;
		non12b1?: number | null;
		otherExpenses?: number | null;
		acquiredFundFees?: number | null;
		feeWaiver?: number | null;
		exchangeFeeUSD?: number | null;
		exchangeFeePercent?: number | null;
		frontLoad?: number | null;
		backLoad?: number | null;
		dividendLoad?: number | null;
		shareholderFee?: number | null;
		accountFeeUSD?: number | null;
		accountFeePercent?: number | null;
		redemptionFeeUSD?: number | null;
		redemptionFeePercent?: number | null;
		portfolioTurnover?: number | null;
		miscFees?: number | null;
		customFees?: Array<{
			label?: string | null;
			units?: string | null;
			parentFee?: string | null;
			value?: number | null;
		}> | null;
	}>;
	'iex.getPrices': Array<{
		date?: string | null;
		open?: number | null;
		high?: number | null;
		low?: number | null;
		close?: number | null;
		volume?: number | null;
	}>;
	'iex.getQuote': Array<{
		ticker?: string | null;
		timestamp?: string | null;
		quoteTimestamp?: string | null;
		lastSaleTimestamp?: string | null;
		prevDate?: string | null;
		last?: number | null;
		lastSize?: number | null;
		tngoLast?: number | null;
		prevClose?: number | null;
		open?: number | null;
		high?: number | null;
		low?: number | null;
		mid?: number | null;
		volume?: number | null;
		bidPrice?: number | null;
		bidSize?: number | null;
		askPrice?: number | null;
		askSize?: number | null;
	}>;
	'iex.listQuotes': Array<{
		ticker?: string | null;
		timestamp?: string | null;
		quoteTimestamp?: string | null;
		lastSaleTimestamp?: string | null;
		prevDate?: string | null;
		last?: number | null;
		lastSize?: number | null;
		tngoLast?: number | null;
		prevClose?: number | null;
		open?: number | null;
		high?: number | null;
		low?: number | null;
		mid?: number | null;
		volume?: number | null;
		bidPrice?: number | null;
		bidSize?: number | null;
		askPrice?: number | null;
		askSize?: number | null;
	}>;
	'news.list': Array<{
		title?: string | null;
		url?: string | null;
		description?: string | null;
		source?: string | null;
		publishedDate?: string | null;
		crawlDate?: string | null;
		id?: number | null;
		tags?: Array<string> | null;
		tickers?: Array<string> | null;
	}>;
	'smallExchange.getDaily': Array<{
		date?: string | null;
		open?: number | null;
		high?: number | null;
		low?: number | null;
		close?: number | null;
		settlementPrice?: number | null;
		volume?: number | null;
		openInterest?: number | null;
	}>;
	'smallExchange.getIntraday': Array<{
		date?: string | null;
		open?: number | null;
		high?: number | null;
		low?: number | null;
		close?: number | null;
		volume?: number | null;
	}>;
	'smallExchange.getQuote': Array<{
		ticker?: string | null;
		timestamp?: string | null;
		quoteTimestamp?: string | null;
		lastSaleTimestamp?: string | null;
		last?: number | null;
		lastSize?: number | null;
		tngoLast?: number | null;
		prevClose?: number | null;
		open?: number | null;
		high?: number | null;
		low?: number | null;
		mid?: number | null;
		volume?: number | null;
		bidSize?: number | null;
		bidPrice?: number | null;
		askSize?: number | null;
		askPrice?: number | null;
		openInterest?: number | null;
	}>;
	'smallExchange.listContracts': Array<{
		permaTicker?: string | null;
		ticker?: string | null;
		name?: string | null;
		baseTicker?: string | null;
		baseCurrency?: string | null;
		cfiCode?: string | null;
		firstTradingDate?: string | null;
		lastTradingDate?: string | null;
		expirationDate?: string | null;
		maturityDate?: string | null;
		tickSize?: number | null;
		tickMulitplier?: number | null;
	}>;
	'smallExchange.listQuotes': Array<{
		ticker?: string | null;
		timestamp?: string | null;
		quoteTimestamp?: string | null;
		lastSaleTimestamp?: string | null;
		last?: number | null;
		lastSize?: number | null;
		tngoLast?: number | null;
		prevClose?: number | null;
		open?: number | null;
		high?: number | null;
		low?: number | null;
		mid?: number | null;
		volume?: number | null;
		bidSize?: number | null;
		bidPrice?: number | null;
		askSize?: number | null;
		askPrice?: number | null;
		openInterest?: number | null;
	}>;
	'splits.getHistory': Array<{
		permaTicker?: string | null;
		ticker?: string | null;
		exDate?: string | null;
		splitStatus?: string | null;
		splitFrom?: number | null;
		splitTo?: number | null;
		splitFactor?: number | null;
	}>;
	'splits.list': Array<{
		permaTicker?: string | null;
		ticker?: string | null;
		exDate?: string | null;
		splitStatus?: string | null;
		splitFrom?: number | null;
		splitTo?: number | null;
		splitFactor?: number | null;
	}>;
	'symbols.search': Array<{
		ticker?: string | null;
		name?: string | null;
		assetType?: string | null;
		permaTicker?: string | null;
		openFIGI?: string | null;
		isActive?: boolean | null;
	}>;
	'symbols.searchByPath': Array<{
		ticker?: string | null;
		name?: string | null;
		assetType?: string | null;
		permaTicker?: string | null;
		openFIGI?: string | null;
		isActive?: boolean | null;
	}>;
};
