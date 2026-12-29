// Generated from Alpaca's OpenAPI spec (https://docs.alpaca.markets/openapi/trading-api.json + https://docs.alpaca.markets/openapi/market-data-api.json, version 2.0.1 (trading) / 1.1 (market data),
// fetched 2026-12-10); alpaca-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request body fields in one object. Outputs
// make every declared field optional and nullable; zod keeps fields the spec does not
// list. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type AlpacaJsonValue =
	| null
	| boolean
	| number
	| string
	| AlpacaJsonValue[]
	| { [key: string]: AlpacaJsonValue | undefined };

export const ALPACA_OPERATION_IDS = [
	'locates.list',
	'locates.create',
	'locates.get',
	'locates.listQuotes',
	'account.get',
	'accountActivities.list',
	'accountActivities.listByType',
	'accountConfigurations.get',
	'accountConfigurations.update',
	'portfolioHistory.get',
	'assets.list',
	'assets.get',
	'calendar.listUs',
	'clock.getUs',
	'optionContracts.list',
	'optionContracts.get',
	'orders.list',
	'orders.create',
	'orders.cancelAll',
	'orders.get',
	'orders.replace',
	'orders.cancel',
	'orders.getByClientOrderId',
	'positions.list',
	'positions.closeAll',
	'positions.get',
	'positions.close',
	'positions.doNotExercise',
	'positions.exercise',
	'tokenization.mint',
	'tokenization.listRequests',
	'tokenization.getRequest',
	'tokenization.getRequestByClientRequestId',
	'wallets.list',
	'wallets.estimateTransferFee',
	'walletTransfers.list',
	'walletTransfers.get',
	'wallets.searchVasps',
	'whitelistedAddresses.list',
	'whitelistedAddresses.create',
	'whitelistedAddresses.delete',
	'whitelistedAddresses.updateTravelRule',
	'watchlists.list',
	'watchlists.create',
	'watchlists.get',
	'watchlists.addAsset',
	'watchlists.update',
	'watchlists.delete',
	'watchlists.removeAsset',
	'watchlists.getByName',
	'watchlists.addAssetByName',
	'watchlists.updateByName',
	'watchlists.deleteByName',
	'calendar.list',
	'clock.list',
	'fixedIncome.latestPrices',
	'fixedIncome.latestQuotes',
	'logos.get',
	'news.list',
	'options.bars',
	'options.conditions',
	'options.exchanges',
	'options.latestQuotes',
	'options.snapshots',
	'options.chain',
	'options.trades',
	'options.latestTrades',
	'screener.movers',
	'screener.mostActives',
	'crypto.bars',
	'crypto.latestBars',
	'crypto.latestOrderbooks',
	'crypto.latestQuotes',
	'crypto.latestTrades',
	'crypto.quotes',
	'crypto.snapshots',
	'crypto.trades',
	'corporateActions.list',
	'eventContracts.bars',
	'eventContracts.listCategories',
	'eventContracts.listContracts',
	'eventContracts.listEvents',
	'eventContracts.latestBars',
	'eventContracts.latestQuotes',
	'eventContracts.latestTrades',
	'eventContracts.quotes',
	'eventContracts.listSeries',
	'eventContracts.snapshots',
	'eventContracts.trades',
	'stocks.symbolAuctions',
	'stocks.symbolBars',
	'stocks.symbolLatestBar',
	'stocks.symbolQuotes',
	'stocks.symbolLatestQuote',
	'stocks.symbolSnapshot',
	'stocks.symbolTrades',
	'stocks.symbolLatestTrade',
	'stocks.auctions',
	'stocks.bars',
	'stocks.latestBars',
	'stocks.conditions',
	'stocks.exchanges',
	'stocks.quotes',
	'stocks.latestQuotes',
	'stocks.snapshots',
	'stocks.trades',
	'stocks.latestTrades',
	'internationalStocks.bars',
	'internationalStocks.latestBars',
	'internationalStocks.latestQuotes',
	'internationalStocks.latestTrades',
	'internationalStocks.quotes',
	'internationalStocks.snapshots',
	'internationalStocks.trades',
] as const;

/**
 * An empty 2xx answer (Y105: a day with no data), or the documented 204 with its reason.
 */
export type AlpacaNoData = { noData: true; status?: number; reason?: string };

/** A documented answer, or no data; the answer's fields read as undefined on the no-data side. */
export type AlpacaOrNoData<T> = T extends readonly unknown[]
	? T | AlpacaNoData
	:
			| T
			| (AlpacaNoData & {
					[K in Exclude<keyof T, keyof AlpacaNoData>]?: undefined;
			  });

/**
 * A write Alpaca accepted (2xx) whose answer isn't the documented shape: no
 * body, a body on a route documented without one, or a body the output schema
 * refused (`schemaMismatch` says how). The write still happened (Y90).
 */
export type AlpacaLandedWrite =
	| { success: true; status: number; body?: AlpacaJsonValue }
	| { status: number; body: AlpacaJsonValue; schemaMismatch: string };

export type AlpacaOperationId = (typeof ALPACA_OPERATION_IDS)[number];

/** Activity type used to filter results. These are the values the backend accepts. `TRANS` and `MISC` are aliases. A response uses the expanded entry type, not the alias. `SWP` is accepted and then omitted from public results. TRANS. Cash transactions (CSD, CSR, and CSW). Filter value only; not… */
export type AlpacaActivityTypeFilterInput =
	| 'ACATC'
	| 'ACATS'
	| 'ALLOC'
	| 'CFEE'
	| 'CGD'
	| 'CIL'
	| 'CSD'
	| 'CSR'
	| 'CSW'
	| 'DIV'
	| 'DIVCGL'
	| 'DIVCGS'
	| 'DIVFEE'
	| 'DIVFT'
	| 'DIVNRA'
	| 'DIVROC'
	| 'DIVTW'
	| 'DIVTXEX'
	| 'DIVWH'
	| 'DVF'
	| 'ECEXP'
	| 'EXTRD'
	| 'FEE'
	| 'FIMAT'
	| 'FXCNV'
	| 'FXTRD'
	| 'INT'
	| 'INTNRA'
	| 'INTTW'
	| 'INVPNL'
	| 'JNL'
	| 'JNLC'
	| 'JNLS'
	| 'MA'
	| 'MEM'
	| 'NC'
	| 'OCT'
	| 'OPASN'
	| 'OPCA'
	| 'OPCSH'
	| 'OPEXC'
	| 'OPEXP'
	| 'OPTRD'
	| 'PTC'
	| 'PTR'
	| 'REO'
	| 'REORG'
	| 'SC'
	| 'SPIN'
	| 'SPLIT'
	| 'SUB'
	| 'SWP'
	| 'TRD'
	| 'VOF'
	| 'WH'
	| 'FOPT'
	| 'FILL'
	| 'MISC'
	| 'TRANS';

/** Advanced instructions for Elite Smart Router: https://docs.alpaca.markets/docs/alpaca-elite-smart-router */
export type AlpacaAdvancedInstructionsInput = {
	/** The advanced routing algorithm to use for the order */
	algorithm?: 'DMA' | 'TWAP' | 'VWAP';
	/** Target exchange for order execution */
	destination?: 'NYSE' | 'NASDAQ' | 'ARCA' | 'IEX' | 'MEMX';
	/** Maximum shares/contracts displayed on the exchange at any time. Must be in round lot increments */
	display_qty?: string;
	/** When the algorithm is to be done executing. Must be within current market trading hours */
	end_time?: string;
	/** Maximum percentage of the ticker's period volume this order might participate in. Must be 0 < max_percentage < 1, with up to 3 decimal points precision. */
	max_percentage?: string;
	/** When the algorithm is to start executing. Must be within current market trading hours */
	start_time?: string;
};

/** Unique characteristic of an asset. Supported values: `ptp_no_exception`: Asset is a Publicly Traded Partnership (PTP) without a qualified notice; non-U.S. customers may incur 10% withholding on gross proceeds as per IRS guidance, and are blocked from being purchased by default.… */
export type AlpacaAssetAttributeInput =
	| 'ptp_no_exception'
	| 'ptp_with_exception'
	| 'ipo'
	| 'has_options'
	| 'options_late_close'
	| 'fractional_eh_enabled'
	| 'overnight_tradable'
	| 'overnight_halted';

/** Chain identifier for multi-chain crypto assets. */
export type AlpacaCryptoChainInput = 'SOL' | 'ETH' | 'BTC' | 'XRP' | 'ARB';

/** Which side of an event contract this order or position is for. Required when placing an event contract order and rejected for other asset classes. Omitted from orders and positions for other asset classes. Use it with `side`: `buy` and `yes` buys Yes. `buy` and `no` buys No. `sell` and `yes`… */
export type AlpacaEventOutcomeInput = 'yes' | 'no';

/** Locate status. */
export type AlpacaLocateStatusInput = 'active' | 'expired' | 'rejected';

/** Represents an individual leg of a multi-leg options order. */
export type AlpacaMLegOrderLegInput = {
	position_intent?: AlpacaPositionIntentInput;
	/** proportional quantity of this leg in relation to the overall multi-leg order qty */
	ratio_qty: string;
	side?: AlpacaOrderSideInput;
	/** symbol or asset ID to identify the asset to trade */
	symbol: string;
};

/** The style of the option contract. */
export type AlpacaOptionContractStyleInput = 'american' | 'european';

/** The type of the option contract. */
export type AlpacaOptionContractTypeInput = 'call' | 'put';

/** The order classes supported by Alpaca vary based on the order's security type. The following provides a comprehensive breakdown of the supported order classes for each category: Equity trading: simple (or ""), oco, oto, bracket. Options trading: simple (or ""); mleg (required for multi-leg… */
export type AlpacaOrderClassInput =
	| 'simple'
	| 'bracket'
	| 'oco'
	| 'oto'
	| 'mleg'
	| '';

/** Represents which side this order was on: buy; sell. Required for all order classes except for mleg. */
export type AlpacaOrderSideInput = 'buy' | 'sell';

/** The order types supported by Alpaca vary based on the order's security type. The following provides a comprehensive breakdown of the supported order types for each category: Equity trading: market, limit, stop, stop_limit, trailing_stop. Options trading: market, limit, stop, stop_limit. Multileg… */
export type AlpacaOrderTypeInput =
	| 'market'
	| 'limit'
	| 'stop'
	| 'stop_limit'
	| 'trailing_stop';

/** An interval, duration, or window of time. */
export type AlpacaPortfolioHistoryTimeframeInput =
	| '1D'
	| '1H'
	| '15Min'
	| '5Min'
	| '1Min';

/** Represents the desired position strategy. */
export type AlpacaPositionIntentInput =
	| 'buy_to_open'
	| 'buy_to_close'
	| 'sell_to_open'
	| 'sell_to_close';

/** The Time-In-Force values supported by Alpaca vary based on the order's security type. Here is a breakdown of the supported TIFs for each specific security type: Equity trading: day, gtc, opg, cls, ioc, fok. Options trading: day, gtc. Crypto trading: gtc, ioc. Event contract trading: day, gtc,… */
export type AlpacaTimeInForceInput =
	| 'day'
	| 'gtc'
	| 'opg'
	| 'cls'
	| 'ioc'
	| 'fok'
	| 'gtd';

/** The tokenized asset's issuer */
export type AlpacaTokenizationIssuerInput =
	| 'binance'
	| 'bitget'
	| 'coinbase'
	| 'ondo'
	| 'robinhood'
	| 'st0x'
	| 'xstocks';

/** The token's blockchain network */
export type AlpacaTokenizationNetworkInput =
	| 'arbitrum'
	| 'base'
	| 'binance'
	| 'cronos'
	| 'ethereum'
	| 'hypercore'
	| 'hyperevm'
	| 'mantle'
	| 'robinhood'
	| 'solana'
	| 'ton'
	| 'tron';

/** Status of the tokenization request */
export type AlpacaTokenizationRequestStatusInput =
	| 'pending'
	| 'rejected'
	| 'completed';

/** Tokenization request type */
export type AlpacaTokenizationRequestTypeInput = 'mint' | 'redeem';

/** Travel rule information pertaining to the wallet being whitelisted. Identify the destination by providing beneficiary_vasp_id, setting beneficiary_is_self_hosted to true, or providing beneficiary_manual_entry. Either beneficiary_entity_name (for legal entities) or beneficiary_given_name and… */
export type AlpacaTravelRuleInfoInput = {
	/** ISO 3166-1 country code for the beneficiary's country of residence. */
	beneficiary_country_of_residence?: string;
	/** The beneficiary's legal entity name (required for legal entities) */
	beneficiary_entity_name?: string;
	/** The beneficiary's last name (required for natural persons) */
	beneficiary_family_name?: string;
	/** Building number in the beneficiary's geographic address. */
	beneficiary_geographic_address_building_number?: string;
	/** ISO 3166-1 alpha-2 or alpha-3 country code in the beneficiary's geographic address. */
	beneficiary_geographic_address_country?: string;
	/** Postal code in the beneficiary's geographic address. */
	beneficiary_geographic_address_post_code?: string;
	/** Street name in the beneficiary's geographic address. */
	beneficiary_geographic_address_street_name?: string;
	/** Town or city in the beneficiary's geographic address. */
	beneficiary_geographic_address_town_name?: string;
	/** The beneficiary's first name (required for natural persons) */
	beneficiary_given_name?: string;
	/** Beneficiary is receiving funds to a self-hosted / non-custodial wallet */
	beneficiary_is_self_hosted?: boolean;
	beneficiary_manual_entry?: AlpacaTravelRuleManualEntryInput;
	/** The W3C Decentralized Identifier (DID) representing the beneficiary's VASP. */
	beneficiary_vasp_id?: string;
};

/** Information about a beneficiary VASP that is not available in the VASP directory. */
export type AlpacaTravelRuleManualEntryInput = {
	/** The name of the receiving exchange. */
	vasp_name: string;
	/** The receiving exchange's website. */
	vasp_website: string;
};

/** Crypto location from where the historical market data is retrieved. */
export type AlpacaCryptoHistoricalLocInput =
	| 'us'
	| 'us-1'
	| 'us-2'
	| 'eu-1'
	| 'bs-1';

/** Crypto location from where the latest market data is retrieved. */
export type AlpacaCryptoLatestLocInput =
	| 'us'
	| 'us-1'
	| 'us-2'
	| 'eu-1'
	| 'bs-1';

/** Controls which corporate actions are returned based on data quality. `complete` (default): exclude corporate actions that are still missing required; fields (for example, ex-date or CUSIP/ISIN) and have not yet been processed. Already-processed corporate actions are always included, even if they… */
export type AlpacaDataQualityInput = 'complete' | 'all';

/** Exchange name. Currently only "kalshi". */
export type AlpacaEventContractExchangeInput = string;

/** The market identifier. MIC, BIC or acronym. */
export type AlpacaMarketInput =
	| 'BMO'
	| 'BNYM'
	| 'BOATS'
	| 'BOSS'
	| 'BRUCE'
	| 'CEUX'
	| 'CHIX'
	| 'FX'
	| 'HKEX'
	| 'IEX'
	| 'IEXG'
	| 'ISE'
	| 'JPX'
	| 'KRX'
	| 'LSE'
	| 'MTA'
	| 'MTAA'
	| 'NASDAQ'
	| 'NYSE'
	| 'OCEA'
	| 'OPRA'
	| 'OTC'
	| 'OTCM'
	| 'SIFMA'
	| 'TADAWUL'
	| 'XADS'
	| 'XAMS'
	| 'XBRU'
	| 'XCSE'
	| 'XDUB'
	| 'XDFM'
	| 'XETR'
	| 'XETRA'
	| 'XHEL'
	| 'XHKG'
	| 'XKRX'
	| 'XLIS'
	| 'XLON'
	| 'XMIL'
	| 'XNAS'
	| 'XNYS'
	| 'XOSL'
	| 'XPAR'
	| 'XSAU'
	| 'XSTO'
	| 'XTKS';

/** Market type (stocks or crypto). */
export type AlpacaMarketTypeInput = 'stocks' | 'crypto';

export type AlpacaOptionFeedInput = 'opra' | 'indicative';

/** The region to filter corporate actions by. `us`: only US corporate actions; `non_us`: only non-US corporate actions; `all`: both US and non-US corporate actions. */
export type AlpacaRegionInput = 'us' | 'non_us' | 'all';

/** Sort data in ascending or descending order. */
export type AlpacaSortInput = 'asc' | 'desc';

/** One adjustment applied to historical stock bars. */
export type AlpacaStockAdjustmentInput =
	| 'raw'
	| 'split'
	| 'dividend'
	| 'spin-off'
	| 'all';

export type AlpacaStockAuctionFeedInput = string;

export type AlpacaStockHistoricalFeedInput = 'iex' | 'otc' | 'sip' | 'boats';

export type AlpacaStockLatestFeedInput =
	| 'delayed_sip'
	| 'iex'
	| 'otc'
	| 'sip'
	| 'boats'
	| 'overnight';

export type AlpacaStockV3HistoricalFeedInput =
	| 'euroctp'
	| 'xetr'
	| 'xhkg'
	| 'xlon'
	| 'xsau';

export type AlpacaStockV3LatestFeedInput =
	| 'delayed_xlon'
	| 'euroctp'
	| 'xetr'
	| 'xhkg'
	| 'xlon'
	| 'xsau';

/** The account API serves important information related to an account, including account status, funds available for trade, funds available for withdrawal, and various flags relevant to an account's ability to trade. An account maybe be blocked for just for trades (trades_blocked flag) or for both… */
export type AlpacaAccount = {
	/** If true, the account activity by user is prohibited. */
	account_blocked?: boolean | null;
	/** Account number. */
	account_number?: string | null;
	/** The fees collected. */
	accrued_fees?: string | null;
	/** The date of the snapshot for `last_*` fields */
	balance_asof?: string | null;
	/** Current available $ buying power. If multiplier = 4, this is your daytrade buying power which is calculated as (last_equity - (last) maintenance_margin) * 4. If multiplier = 2, buying_power = max(equity - initial_margin,0) * 2. If multiplier = 1, buying_power = cash */
	buying_power?: string | null;
	/** Cash Balance */
	cash?: string | null;
	/** Timestamp this account was created at */
	created_at?: string | null;
	crypto_status?: AlpacaAccountStatus | null;
	/** USD */
	currency?: string | null;
	/** Cash + long_market_value + short_market_value */
	equity?: string | null;
	/** Account Id. */
	id?: string | null;
	/** Reg T initial margin requirement (continuously updated value) */
	initial_margin?: string | null;
	/** The intraday adjustment by non_trade_activities such as fund deposit/withdraw. */
	intraday_adjustments?: string | null;
	/** Equity as of previous trading day at 16:00:00 ET */
	last_equity?: string | null;
	/** Your maintenance margin requirement on the previous trading day */
	last_maintenance_margin?: string | null;
	/** Real-time MtM value of all long positions held in the account */
	long_market_value?: string | null;
	/** Maintenance margin requirement (continuously updated value) */
	maintenance_margin?: string | null;
	/** Buying power multiplier that represents account margin classification; valid values 1 (standard limited margin account with 1x buying power), 2 (reg T margin account with 2x intraday and overnight buying power; this is the default for all non-PDT accounts with $2,000 or more equity), 4 (PDT… */
	multiplier?: string | null;
	/** Current available non-margin dollar buying power */
	non_marginable_buying_power?: string | null;
	/** The options trading level that was approved for this account. 0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles. */
	options_approved_level?: number | null;
	/** Your buying power for options trading */
	options_buying_power?: string | null;
	/** The effective options trading level of the account. This is the minimum between account options_approved_level and account configurations max_options_trading_level. 0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles. */
	options_trading_level?: number | null;
	/** Pending regulatory fees for the account. */
	pending_reg_taf_fees?: string | null;
	/** Cash pending transfer in. */
	pending_transfer_in?: string | null;
	/** Cash pending transfer out. */
	pending_transfer_out?: string | null;
	/** Total value of cash + holding positions (This field is deprecated. It is equivalent to the equity field.) */
	portfolio_value?: string | null;
	/** Your buying power under Regulation T (your excess equity - equity minus margin value - times your margin multiplier) */
	regt_buying_power?: string | null;
	/** Real-time MtM value of all short positions held in the account */
	short_market_value?: string | null;
	/** Flag to denote whether or not the account is permitted to short */
	shorting_enabled?: boolean | null;
	/** Value of special memorandum account (will be used at a later date to provide additional buying_power) */
	sma?: string | null;
	status?: AlpacaAccountStatus | null;
	/** User setting. If true, the account is not allowed to place orders. */
	trade_suspended_by_user?: boolean | null;
	/** If true, the account is not allowed to place orders. */
	trading_blocked?: boolean | null;
	/** If true, the account is not allowed to request money transfers. */
	transfers_blocked?: boolean | null;
};

/** The account configuration API provides custom configurations about your trading account settings. These configurations control various allow you to modify settings to suit your trading needs. */
export type AlpacaAccountConfigurations = {
	/** If true, overnight trading is disabled. */
	disable_overnight_trading?: boolean | null;
	/** If true, account is able to participate in fractional trading */
	fractional_trading?: boolean | null;
	/** Decimal string. Public requests accept "1", "2", or "4". Responses can also return other values set by Alpaca. */
	max_margin_multiplier?: string | null;
	/** The desired maximum options trading level. 0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles. */
	max_options_trading_level?: number | null;
	/** If true, account becomes long-only mode. */
	no_shorting?: boolean | null;
	/** If set to true then Alpaca will accept orders for PTP symbols with no exception. Default is false. */
	ptp_no_exception_entry?: boolean | null;
	/** If true, new orders are blocked. */
	suspend_trade?: boolean | null;
	/** all or none. If none, emails for order fills are not sent. */
	trade_confirm_email?: string | null;
};

/** An enum representing the various possible account status values. Most likely, the account status is ACTIVE unless there is any problem. The account status may get in ACCOUNT_UPDATED when personal information is being updated from the dashboard, in which case you may not be allowed trading for a… */
export type AlpacaAccountStatus = string;

/** Represents a more specific classification to the `activity_type`. This field is optional and may not always be populated, depending on the activity type and the available data. Each `activity_type` has a set of valid `activity_sub_type` values. This field is a free-form string rather than a… */
export type AlpacaActivitySubType = string;

/** Entry type returned on an activity. The listing returns the stored entry type. It omits ECJL, crypto-deposit JNLC, and SWP. TRANS and MISC are filter aliases. They are not returned as activity_type. This is the known set. A new clearing code can appear without an API change. Trade activities… */
export type AlpacaActivityType = string;

/** Unique characteristic of an asset. Supported values: `ptp_no_exception`: Asset is a Publicly Traded Partnership (PTP) without a qualified notice; non-U.S. customers may incur 10% withholding on gross proceeds as per IRS guidance, and are blocked from being purchased by default.… */
export type AlpacaAssetAttribute = string;

/** This represents the category to which the asset belongs to. It serves to identify the nature of the financial instrument, with options including "us_equity" for U.S. equities, "us_option" for U.S. options, "crypto" for cryptocurrencies, "event_contract" for prediction-market event contracts… */
export type AlpacaAssetClass = string;

/** The assets API serves as the master list of assets available for trade and data consumption from Alpaca. Assets are sorted by asset class, exchange and symbol. Some assets are only available for data consumption via Polygon, and are not tradable with Alpaca. These assets will be marked with the… */
export type AlpacaAssets = {
	attributes?: Array<AlpacaAssetAttribute> | null;
	/** Borrow status for US equity assets. This field is omitted for non-US-equity assets. */
	borrow_status?: string | null;
	class?: AlpacaAssetClass | null;
	/** The CUSIP identifier for the asset (US Equities only). To request a specific CUSIP, please reach out to Alpaca support. */
	cusip?: string | null;
	exchange?: AlpacaExchange | null;
	/** Asset is fractionable or not */
	fractionable?: boolean | null;
	/** Asset ID. In a watchlist, an item with class `us_option` is an option contract and this is the contract ID; look it up with `GET /v2/options/contracts/{symbol_or_id}`. */
	id?: string | null;
	/** deprecated: Please use margin_requirement_long or margin_requirement_short instead. Note that these fields are of type string. Shows the margin requirement percentage for the asset (equities only). */
	maintenance_margin_requirement?: number | null;
	/** The margin requirement percentage for the asset's long positions (equities only), encoded as a decimal string. */
	margin_requirement_long?: string | null;
	/** The margin requirement percentage for the asset's short positions (equities only), encoded as a decimal string. */
	margin_requirement_short?: string | null;
	/** Asset is marginable or not */
	marginable?: boolean | null;
	/** Minimum order size. Field available for crypto only. */
	min_order_size?: string | null;
	/** Amount a trade quantity can be incremented by. Field available for crypto only. */
	min_trade_increment?: string | null;
	/** The official name of the asset */
	name?: string | null;
	/** Amount the price can be incremented by. Field available for crypto only. */
	price_increment?: string | null;
	/** Asset is shortable or not */
	shortable?: boolean | null;
	/** active or inactive */
	status?: string | null;
	/** The symbol of the asset */
	symbol?: string | null;
	/** Asset is tradable on Alpaca or not */
	tradable?: boolean | null;
};

/** Why Alpaca initiated the order. `options_expiration`: Alpaca automatically closed all or part of an expiring options position, which can include buying back the short leg of a spread, before the market close on its expiration day. `margin_call`: Alpaca liquidated positions to resolve a margin… */
export type AlpacaBrokerReason = string;

/** Represents the result of a request to cancel and order */
export type AlpacaCanceledOrderResponse = {
	/** orderId */
	id?: string | null;
	/** http response code */
	status?: number | null;
};

/** The per-position error reported inside a close-all-positions 207 response when a position's `status` is not 200. Other rejection-specific string fields may appear. */
export type AlpacaClosePositionError = {
	/** Quantity available. On insufficient-quantity rejections, the position quantity available to close. */
	available?: string | null;
	/** Alpaca error code, such as `40310000`. Usually the HTTP status code followed by a five-digit suffix. Several rejections can share the same code, so check `message` and the other fields for the specific reason. */
	code?: number | null;
	/** Absolute quantity of the existing position. Present only on insufficient-quantity rejections. */
	existing_qty?: string | null;
	/** Position quantity held for options. Present only on insufficient-quantity rejections, and only when that hold is positive. */
	held_for_options?: string | null;
	/** Position quantity held by open orders. Present only on insufficient-quantity rejections. */
	held_for_orders?: string | null;
	/** Human-readable reason for the rejection. */
	message?: string | null;
	/** Symbol the rejection applies to. Set on insufficient-quantity rejections and on some other order rejections, such as admin trading restrictions. */
	symbol?: string | null;
};

/** Transfers allow you to transfer assets into your end customer's account (deposits) or out (withdrawal). */
export type AlpacaCryptoTransfer = {
	/** Amount of transfer denominated in the underlying crypto asset */
	amount?: string | null;
	/** Symbol of crypto asset for given transfer (e.g. BTC) */
	asset?: string | null;
	/** Underlying network for given transfer */
	chain?: string | null;
	/** Timestamp when transfer was created */
	created_at?: string | null;
	direction?: AlpacaTransferDirection | null;
	fees?: string | null;
	/** Originating address of the transfer */
	from_address?: string | null;
	/** The crypto transfer ID */
	id?: string | null;
	network_fee?: string | null;
	status?: AlpacaCryptoTransferStatus | null;
	/** Destination address of the transfer */
	to_address?: string | null;
	/** On-chain transaction hash (e.g. 0xabc...xyz) */
	tx_hash?: string | null;
	/** Equivalent USD value at time of transfer */
	usd_value?: string | null;
};

export type AlpacaCryptoTransferStatus = string;

export type AlpacaCryptoWallet = {
	address?: string | null;
	chain?: string | null;
	/** Timestamp (RFC3339) of account creation. */
	created_at?: string | null;
};

/** Which side of an event contract this order or position is for. Required when placing an event contract order and rejected for other asset classes. Omitted from orders and positions for other asset classes. Use it with `side`: `buy` and `yes` buys Yes. `buy` and `no` buys No. `sell` and `yes`… */
export type AlpacaEventOutcome = string;

/** Represents the current exchanges Alpaca supports. List is currently: US equities: AMEX. ARCA. BATS. NYSE. NASDAQ. NYSEARCA. OTC. TXSE. Event contracts: kalshi. Crypto: CRYPTO. ERSX. CRXL. Crypto perpetuals: ASCX. Index symbols: INDEX. INDEX is the artificial exchange for index symbols such as… */
export type AlpacaExchange = string;

/** Represents the current exchanges Alpaca supports. List is currently: US equities: AMEX. ARCA. BATS. NYSE. NASDAQ. NYSEARCA. OTC. TXSE. Event contracts: kalshi. Crypto: CRYPTO. ERSX. CRXL. Crypto perpetuals: ASCX. Index symbols: INDEX. INDEX is the artificial exchange for index symbols such as… */
export type AlpacaExchangeForPosition = string;

/** Response to a successful request for locate quotes. */
export type AlpacaListLocateQuotesResponse = {
	/** Symbols that could not be quoted. */
	errors?: Array<AlpacaLocateQuoteError> | null;
	/** Locate quotes returned for requested symbols. */
	quotes?: Array<AlpacaLocateQuote> | null;
};

/** Response to a successful request for a list of locates. */
export type AlpacaListLocatesResponse = {
	/** Locates matching the filter criteria. */
	locates?: Array<AlpacaLocate> | null;
	/** The token to use to retrieve the next page of results. If `null`, there are no more pages. */
	next_page_token?: string | null;
};

/** A locate request and its current lifecycle status. */
export type AlpacaLocate = {
	/** Whether the request required the full quantity. */
	all_or_none?: boolean | null;
	/** Time when the locate was created. */
	created_at?: string | null;
	/** Time when the active locate expires. Omitted when rejected. */
	expires_at?: string | null;
	/** Locate ID. */
	id?: string | null;
	/** Maximum acceptable fee per share from the request. */
	limit_price?: string | null;
	/** Locate fee per share in USD. Omitted when rejected. */
	located_price?: string | null;
	/** Number of shares located. Omitted when rejected. */
	located_qty?: number | null;
	/** Machine-readable rejection reason. */
	rejection_reason?: string | null;
	/** Number of shares requested. */
	requested_qty?: number | null;
	status?: AlpacaLocateStatus | null;
	/** Stock symbol. */
	symbol?: string | null;
	/** Total locate fee in USD. Omitted when rejected. */
	total_fee?: string | null;
};

/** Current locate pricing and availability for a symbol. */
export type AlpacaLocateQuote = {
	/** Available locate quantity. */
	available_qty?: number | null;
	/** Locate fee per share. Omitted when no quantity is available. */
	price?: string | null;
	/** Time when the quote was issued. */
	quoted_at?: string | null;
	/** Stock symbol. */
	symbol?: string | null;
};

/** Error returned for a symbol that could not be quoted. */
export type AlpacaLocateQuoteError = {
	/** Error code. */
	code?: string | null;
	/** Error message. */
	message?: string | null;
	/** Requested stock symbol that could not be quoted. */
	symbol?: string | null;
};

/** Locate status. */
export type AlpacaLocateStatus = string;

/** Use this token in your next API call to paginate through the dataset and retrieve the next page of results. A null token indicates there are no more data to fetch. */
export type AlpacaNextPageToken = string | null;

export type AlpacaNonTradeActivities = {
	activity_sub_type?: AlpacaActivitySubType | null;
	activity_type?: AlpacaActivityType | null;
	/** Valid only for non-trading activity types. Null for trading activities. */
	created_at?: string | null;
	/** Currency denomination of the activity (e.g. USD). Included in NTA stream events and activity responses. */
	currency?: string | null;
	/** The CUSIP of the security involved with the activity. Not present for all activity types. */
	cusip?: string | null;
	/** The date on which the activity occurred or on which the transaction associated with the activity settled. */
	date?: string | null;
	/** ID used to link activities who share a sibling relationship. */
	group_id?: string | null;
	/** An ID for the activity, always in "::" format. Can be sent as page_token in requests to facilitate the paging of results. */
	id?: string | null;
	/** The net amount of money (positive or negative) associated with the activity. */
	net_amount?: string | null;
	/** For dividend activities, the average amount paid per share. Not present for other activity types. */
	per_share_amount?: string | null;
	/** For dividend activities, the number of shares that contributed to the payment. Not present for other activity types. */
	qty?: string | null;
	/** The activity status. */
	status?: string | null;
	/** The symbol of the security involved with the activity. Not present for all activity types. */
	symbol?: string | null;
};

export type AlpacaOptionContract = {
	/** The close price of the option contract. */
	close_price?: string | null;
	/** The date of the close price data. */
	close_price_date?: string | null;
	/** Represents the deliverables tied to the option contract. While standard contracts entail a single deliverable, non-standard ones can encompass multiple deliverables, each potentially customized with distinct parameters. This array is included in the list contracts response only if the query… */
	deliverables?: Array<AlpacaOptionDeliverable> | null;
	/** The expiration date of the option contract. */
	expiration_date?: string | null;
	/** The unique identifier of the option contract. */
	id?: string | null;
	/** The multiplier of the option contract is crucial for calculating both the trade premium and the extended strike price. In standard contracts, the multiplier is always set to 100. For instance, if a contract is traded at $1.50 and the multiplier is 100, the total amount debited when buying the… */
	multiplier?: string | null;
	/** The name of the option contract. */
	name?: string | null;
	/** The open interest of the option contract. */
	open_interest?: string | null;
	/** The date of the open interest data. */
	open_interest_date?: string | null;
	/** The ppind (Penny Program Indicator) field indicates whether an option contract is eligible for penny price increments, with `true` meaning it is part of the Penny Program and `false` meaning it is not. */
	ppind?: boolean | null;
	/** The root symbol of the option contract. */
	root_symbol?: string | null;
	/** Represents the number of underlying shares to be delivered in case the contract is exercised/assigned. For standard contracts, this is always 100. This field should not be used as a multiplier, specially for non-standard contracts. */
	size?: string | null;
	/** The status of the option contract. */
	status?: string | null;
	/** The strike price of the option contract. */
	strike_price?: string | null;
	style?: AlpacaOptionContractStyle | null;
	/** The symbol representing the option contract. */
	symbol?: string | null;
	/** Indicates whether the option contract is tradable. */
	tradable?: boolean | null;
	type?: AlpacaOptionContractType | null;
	/** The unique identifier of the underlying asset. */
	underlying_asset_id?: string | null;
	/** The underlying symbol of the option contract. */
	underlying_symbol?: string | null;
};

/** The style of the option contract. */
export type AlpacaOptionContractStyle = string;

/** The type of the option contract. */
export type AlpacaOptionContractType = string;

/** Paginated list of option contracts. */
export type AlpacaOptionContractsResponse = {
	next_page_token?: AlpacaNextPageToken | null;
	option_contracts?: Array<AlpacaOptionContract> | null;
};

export type AlpacaOptionDeliverable = {
	/** Cost allocation percentage of the deliverable. This is used to determine the cost basis of the equity shares received from the exercise, specially for non-standard contracts with multiple deliverables. */
	allocation_percentage?: string | null;
	/** The deliverable amount. For cash deliverables, this is the cash amount. For standard contract, this is always 100. When deliverable settlement is delayed and the amount is not yet determined, this value is "0" and delayed_settlement is true. */
	amount?: string | null;
	/** Unique identifier of the deliverable asset. For standard contracts, this is equivalent to underlying_asset_id of the contracts. This field is not returned for cash deliverables. */
	asset_id?: string | null;
	/** If true, the settlement of the deliverable will be delayed. For instance, in the event of a contract with a delayed deliverable being exercised, both the availability of the deliverable and its settlement may be postponed beyond the typical timeframe. */
	delayed_settlement?: boolean | null;
	/** Indicates the settlement method that will be used: BTOB: Broker to Broker. CADF: Cash Difference. CAFX: Cash Fixed. CCC: Correspondent Clearing Corp. */
	settlement_method?: string | null;
	/** Indicates when the deliverable will be settled if the contract is exercised/assigned. */
	settlement_type?: string | null;
	/** Symbol of the deliverable. For standard contracts, this is equivalent to the underlying symbol of the contract. */
	symbol?: string | null;
	/** Type of deliverable, indicating whether it's cash or equity. For standard contracts, it is always "equity". */
	type?: string | null;
};

/** The Orders API allows a user to monitor, place and cancel their orders with Alpaca. Each order has a unique identifier provided by the client. This client-side unique order ID will be automatically generated by the system if not provided by the client, and will be returned as part of the order… */
export type AlpacaOrder = {
	asset_class?: AlpacaAssetClass | null;
	/** Asset ID (For options this represents the option contract ID) */
	asset_id?: string | null;
	/** Why Alpaca initiated the order. Set only when `origin` is `broker`; otherwise `null`. */
	broker_reason?: AlpacaBrokerReason | null;
	canceled_at?: string | null;
	/** Client unique order ID */
	client_order_id?: string | null;
	created_at?: string | null;
	event_outcome?: AlpacaEventOutcome | null;
	expired_at?: string | null;
	/** When the order expires. Set on every order. For `gtd`, this is the `expires_at` from the request. For other time in force values, Alpaca sets it from the time in force and the asset's trading session. */
	expires_at?: string | null;
	/** If true, eligible for execution outside regular trading hours. */
	extended_hours?: boolean | null;
	failed_at?: string | null;
	filled_at?: string | null;
	/** Filled average price */
	filled_avg_price?: string | null;
	/** Filled quantity */
	filled_qty?: string | null;
	/** Opaque identifier shared by every order in the same `bracket`, `oto`, or `oco` order, including its legs and any replacement orders. Use it to associate related orders received from the `trade_updates` stream, where `legs` is not populated. Omitted for other orders. */
	group_id?: string | null;
	group_role?: AlpacaOrderGroupRole | null;
	/** The highest (lowest) market price seen since the trailing stop order was submitted. */
	hwm?: string | null;
	/** Order ID */
	id?: string | null;
	/** When querying non-simple order_class orders in a nested style, an array of Order entities associated with this order. Otherwise, null. Required if order class is `mleg`. */
	legs?: Array<AlpacaOrderLeg> | null;
	/** Limit price */
	limit_price?: string | null;
	/** Ordered notional amount. If entered, qty will be null. Can take up to 9 decimal points. */
	notional?: string | null;
	order_class?: AlpacaOrderClass | null;
	/** Deprecated in favour of the field "type". */
	order_type?: string | null;
	/** Who initiated the order. `null` for orders created before this field was introduced. */
	origin?: AlpacaOrigin | null;
	position_intent?: AlpacaPositionIntent | null;
	/** Ordered quantity. If entered, notional will be null. Can take up to 9 decimal points. Required if order class is `mleg`. */
	qty?: string | null;
	/** The proportional quantity of this leg in relation to the overall multi-leg order quantity. */
	ratio_qty?: string | null;
	replaced_at?: string | null;
	/** The order ID that this order was replaced by */
	replaced_by?: string | null;
	/** The order ID that this order replaces */
	replaces?: string | null;
	side?: AlpacaOrderSide | null;
	status?: AlpacaOrderStatus | null;
	/** Stop price */
	stop_price?: string | null;
	submitted_at?: string | null;
	/** Asset symbol, required for all order classes except for `mleg` */
	symbol?: string | null;
	time_in_force?: AlpacaTimeInForce | null;
	/** The percent value away from the high water mark for trailing stop orders. */
	trail_percent?: string | null;
	/** The dollar value away from the high water mark for trailing stop orders. */
	trail_price?: string | null;
	type?: AlpacaOrderType | null;
	updated_at?: string | null;
};

/** The order classes supported by Alpaca vary based on the order's security type. The following provides a comprehensive breakdown of the supported order classes for each category: Equity trading: simple (or ""), oco, oto, bracket. Options trading: simple (or ""); mleg (required for multi-leg… */
export type AlpacaOrderClass = string;

/** The role of this order within its `bracket`, `oto`, or `oco` order, identified by `group_id`. `entry`: The entry order of a `bracket` or `oto` order. `take_profit`: The take-profit limit order. For an `oco` order, this is the top-level order. `stop_loss`: The stop-loss stop or stop-limit order.… */
export type AlpacaOrderGroupRole = string;

/** This is copy of Order response schemas as a workaround of displaying issue of nested Order recursively for legs */
export type AlpacaOrderLeg = {
	asset_class?: AlpacaAssetClass | null;
	/** Asset ID (For options this represents the option contract ID) */
	asset_id?: string | null;
	/** Why Alpaca initiated the order. Set only when `origin` is `broker`; otherwise `null`. */
	broker_reason?: AlpacaBrokerReason | null;
	canceled_at?: string | null;
	/** Client unique order ID */
	client_order_id?: string | null;
	created_at?: string | null;
	expired_at?: string | null;
	/** If true, eligible for execution outside regular trading hours. */
	extended_hours?: boolean | null;
	failed_at?: string | null;
	filled_at?: string | null;
	/** Filled average price */
	filled_avg_price?: string | null;
	/** Filled quantity */
	filled_qty?: string | null;
	/** Opaque identifier shared by every order in the same `bracket`, `oto`, or `oco` order, including its legs and any replacement orders. Use it to associate related orders received from the `trade_updates` stream, where `legs` is not populated. Omitted for other orders. */
	group_id?: string | null;
	group_role?: AlpacaOrderGroupRole | null;
	/** The highest (lowest) market price seen since the trailing stop order was submitted. */
	hwm?: string | null;
	/** Order ID */
	id?: string | null;
	/** Always null for an order leg; legs are not nested beyond one level. An empty array is accepted for generated-client compatibility. */
	legs?: Array<Record<string, AlpacaJsonValue>> | null;
	/** Limit price */
	limit_price?: string | null;
	/** Ordered notional amount. If entered, qty will be null. Can take up to 9 decimal points. */
	notional?: string | null;
	order_class?: AlpacaOrderClass | null;
	/** Deprecated in favour of the field "type". */
	order_type?: string | null;
	/** Who initiated the order. `null` for orders created before this field was introduced. */
	origin?: AlpacaOrigin | null;
	position_intent?: AlpacaPositionIntent | null;
	/** Ordered quantity. If entered, notional will be null. Can take up to 9 decimal points. */
	qty?: string | null;
	replaced_at?: string | null;
	/** The order ID that this order was replaced by */
	replaced_by?: string | null;
	/** The order ID that this order replaces */
	replaces?: string | null;
	side?: AlpacaOrderSide | null;
	status?: AlpacaOrderStatus | null;
	/** Stop price */
	stop_price?: string | null;
	submitted_at?: string | null;
	/** Asset symbol */
	symbol?: string | null;
	time_in_force?: AlpacaTimeInForce | null;
	/** The percent value away from the high water mark for trailing stop orders. */
	trail_percent?: string | null;
	/** The dollar value away from the high water mark for trailing stop orders. */
	trail_price?: string | null;
	type?: AlpacaOrderType | null;
	updated_at?: string | null;
};

/** Represents which side this order was on: buy; sell. Required for all order classes except for mleg. */
export type AlpacaOrderSide = string;

/** An order executed through Alpaca can experience several status changes during its lifecycle. The most common statuses are described in detail below: new. The order has been received by Alpaca, and routed to exchanges for execution. This is the usual initial state of an order. partially_filled.… */
export type AlpacaOrderStatus = string;

/** The order types supported by Alpaca vary based on the order's security type. The following provides a comprehensive breakdown of the supported order types for each category: Equity trading: market, limit, stop, stop_limit, trailing_stop. Options trading: market, limit, stop, stop_limit. Multileg… */
export type AlpacaOrderType = string;

/** Who initiated the order. The value follows the account the order belongs to, not the application that submitted it. `client`: The order was placed by the account holder or by an application they authorized. `partner`: The order was placed on an account that belongs to a broker partner, by the… */
export type AlpacaOrigin = string;

/** Timeseries data for equity and profit loss information of the account. */
export type AlpacaPortfolioHistory = {
	/** Basis in dollar of the profit loss calculation. */
	base_value?: number | null;
	/** If included, then it indicates that the base_value is the account's closing equity value at this trading date. If not specified, then the baseline calculation is done against the earliest returned data item. This could happen for accounts without prior closing balances (e.g. new account) or for… */
	base_value_asof?: string | null;
	/** Accumulated value in dollar amount as of the end of each time window. */
	cashflow?: Record<string, Array<number>> | null;
	/** Equity value of the account in dollar amount as of the end of each time window. */
	equity?: Array<number | null> | null;
	/** Profit/loss in dollar from the base value. */
	profit_loss?: Array<number | null> | null;
	/** Profit/loss in percentage from the base value. */
	profit_loss_pct?: Array<number | null> | null;
	timeframe?: AlpacaPortfolioHistoryTimeframe | null;
	/** Time of each data element, left-labeled (the beginning of time window). The values returned are in [UNIX epoch format](https://en.wikipedia.org/wiki/Unix_time). */
	timestamp?: Array<number> | null;
};

/** An interval, duration, or window of time. */
export type AlpacaPortfolioHistoryTimeframe = string;

/** The positions API provides information about an account's current open positions. The response will include information such as cost basis, shares traded, and market value, which will be updated live as price information is updated. Once a position is closed, it will no longer be queryable… */
export type AlpacaPosition = {
	asset_class?: AlpacaAssetClass | null;
	/** Asset ID (For options this represents the option contract ID) */
	asset_id?: string | null;
	asset_marginable?: boolean | null;
	/** Average entry price of the position */
	avg_entry_price?: string | null;
	/** The weighted-average exchange rate at the time the position was entered. */
	avg_entry_swap_rate?: string | null;
	/** Percent change from last day price (by a factor of 1) */
	change_today?: string | null;
	/** Total cost basis in dollar */
	cost_basis?: string | null;
	/** Current asset price per share */
	current_price?: string | null;
	event_outcome?: AlpacaEventOutcome | null;
	exchange?: AlpacaExchangeForPosition | null;
	/** Last day's asset price per share based on the closing value of the last trading day */
	lastday_price?: string | null;
	/** Total dollar amount of the position */
	market_value?: string | null;
	/** The exchange rate as of the previous close (i.e. yesterday's rate) */
	prev_swap_rate?: string | null;
	/** The number of shares */
	qty?: string | null;
	/** Total number of shares available minus open orders / locked for options covered call */
	qty_available?: string | null;
	/** long */
	side?: string | null;
	/** The current exchange rate (without mark-up) used to convert local-currency position values into USD. Present only for LCT (Local Currency Trading) accounts */
	swap_rate?: string | null;
	/** Symbol name of the asset */
	symbol?: string | null;
	/** Unrealized profit/loss in dollars for the day */
	unrealized_intraday_pl?: string | null;
	/** Unrealized profit/loss percent (by a factor of 1) */
	unrealized_intraday_plpc?: string | null;
	/** Unrealized profit/loss in dollars */
	unrealized_pl?: string | null;
	/** Unrealized profit/loss percent (by a factor of 1) */
	unrealized_plpc?: string | null;
	usd?: AlpacaUSDPositionValues | null;
};

/** Represents the result of asking the api to close a position. When `status` is 200, `body` is the Order used to close out the position. For any other `status`, `body` is the error object describing why the close was rejected. */
export type AlpacaPositionClosedResponse = {
	/** The Order used to close out the position when `status` is 200; otherwise the error object. */
	body?: (AlpacaOrder | AlpacaClosePositionError) | null;
	/** HTTP status code for the attempt to close this position */
	status?: number | null;
	/** Symbol name of the asset */
	symbol?: string | null;
};

/** Represents the desired position strategy. */
export type AlpacaPositionIntent = string;

/** Paginated VASP directory search results. */
export type AlpacaSearchVASPsResponse = {
	page?: number | null;
	pages?: number | null;
	/** Total count of matching records. */
	total?: number | null;
	vasps?: Array<AlpacaVASP> | null;
};

/** The Time-In-Force values supported by Alpaca vary based on the order's security type. Here is a breakdown of the supported TIFs for each specific security type: Equity trading: day, gtc, opg, cls, ioc, fok. Options trading: day, gtc. Crypto trading: gtc, ioc. Event contract trading: day, gtc,… */
export type AlpacaTimeInForce = string;

/** The tokenized asset's issuer */
export type AlpacaTokenizationIssuer = string;

export type AlpacaTokenizationMintResponse = {
	/** The `client_request_id` supplied on the mint request. Omitted when none was supplied. */
	client_request_id?: string | null;
	created_at?: string | null;
	issuer?: AlpacaTokenizationIssuer | null;
	network?: AlpacaTokenizationNetwork | null;
	/** The quantity to convert for this tokenization request. It can be fractional. */
	qty?: string | null;
	status?: AlpacaTokenizationRequestStatus | null;
	/** The tokenized asset symbol */
	token_symbol?: string | null;
	/** Unique identifier of the tokenization request set by Alpaca */
	tokenization_request_id?: string | null;
	/** The underlying asset symbol */
	underlying_symbol?: string | null;
};

/** The token's blockchain network */
export type AlpacaTokenizationNetwork = string;

export type AlpacaTokenizationRequest = {
	/** Deprecation notice: Use `client_account_id` instead. Since: 2026-07-15 Sunset: 2027-02-28 --- Alpaca account ID associated with this tokenization request. */
	account?: string | null;
	/** Alpaca account UUID of the Authorized Participant associated with this tokenization request */
	client_account_id?: string | null;
	/** Issuer-side account identifier of the Authorized Participant associated with this tokenization request */
	client_external_account_id?: string | null;
	/** Authorized Participant-supplied label associated with this tokenization request */
	client_request_id?: string | null;
	created_at?: string | null;
	/** Fees charged for this tokenization request */
	fees?: string | null;
	issuer?: AlpacaTokenizationIssuer | null;
	/** Deprecation notice: Use `client_external_account_id` instead. Since: 2026-07-15 Sunset: 2027-02-28 --- Issuer's account ID associated with this tokenization request. */
	issuer_account?: string | null;
	/** Unique identifier of the tokenization request set by the issuer */
	issuer_request_id?: string | null;
	network?: AlpacaTokenizationNetwork | null;
	/** The quantity to convert for this tokenization request. It can be fractional. */
	qty?: string | null;
	status?: AlpacaTokenizationRequestStatus | null;
	/** The tokenized asset symbol */
	token_symbol?: string | null;
	/** Unique identifier of the tokenization request set by Alpaca */
	tokenization_request_id?: string | null;
	transfer_status?: AlpacaTokenizationTransferStatus | null;
	/** Transaction hash of the completed request on the blockchain */
	tx_hash?: string | null;
	type?: AlpacaTokenizationRequestType | null;
	/** The underlying asset symbol */
	underlying_symbol?: string | null;
	updated_at?: string | null;
	/** The wallet address associated with this tokenization request */
	wallet_address?: string | null;
};

/** Status of the tokenization request */
export type AlpacaTokenizationRequestStatus = string;

/** Tokenization request type */
export type AlpacaTokenizationRequestType = string;

/** Whether Alpaca has moved the underlying shares for this tokenization request. Independent of `status`: `status` can stay `pending` until the issuer completes the on-chain mint or redeem, while `transfer_status` becomes `completed` as soon as the shares move. `pending`: the shares have not moved… */
export type AlpacaTokenizationTransferStatus = string;

export type AlpacaTradingActivities = {
	activity_type?: AlpacaActivityType | null;
	/** The cumulative quantity of shares involved in the execution. */
	cum_qty?: string | null;
	/** An id for the activity. Always in "::" format. Can be sent as page_token in requests to facilitate the paging of results. */
	id?: string | null;
	/** For partially_filled orders, the quantity of shares that are left to be filled. */
	leaves_qty?: string | null;
	/** The id for the order that filled. */
	order_id?: string | null;
	order_status?: AlpacaOrderStatus | null;
	/** The per-share price that the trade was executed at. */
	price?: string | null;
	/** The number of shares involved in the trade execution. */
	qty?: string | null;
	/** Side of the fill. Includes `sell_short` when the fill short-sells. */
	side?: string | null;
	/** The symbol of the security being traded. */
	symbol?: string | null;
	/** The time at which the execution occurred. */
	transaction_time?: string | null;
	/** fill or partial_fill */
	type?: string | null;
};

export type AlpacaTransferDirection = string;

/** Travel rule information pertaining to the wallet being whitelisted. Identify the destination by providing beneficiary_vasp_id, setting beneficiary_is_self_hosted to true, or providing beneficiary_manual_entry. Either beneficiary_entity_name (for legal entities) or beneficiary_given_name and… */
export type AlpacaTravelRuleInfo = {
	/** ISO 3166-1 country code for the beneficiary's country of residence. */
	beneficiary_country_of_residence?: string | null;
	/** The beneficiary's legal entity name (required for legal entities) */
	beneficiary_entity_name?: string | null;
	/** The beneficiary's last name (required for natural persons) */
	beneficiary_family_name?: string | null;
	/** Building number in the beneficiary's geographic address. */
	beneficiary_geographic_address_building_number?: string | null;
	/** ISO 3166-1 alpha-2 or alpha-3 country code in the beneficiary's geographic address. */
	beneficiary_geographic_address_country?: string | null;
	/** Postal code in the beneficiary's geographic address. */
	beneficiary_geographic_address_post_code?: string | null;
	/** Street name in the beneficiary's geographic address. */
	beneficiary_geographic_address_street_name?: string | null;
	/** Town or city in the beneficiary's geographic address. */
	beneficiary_geographic_address_town_name?: string | null;
	/** The beneficiary's first name (required for natural persons) */
	beneficiary_given_name?: string | null;
	/** Beneficiary is receiving funds to a self-hosted / non-custodial wallet */
	beneficiary_is_self_hosted?: boolean | null;
	beneficiary_manual_entry?: AlpacaTravelRuleManualEntry | null;
	/** The W3C Decentralized Identifier (DID) representing the beneficiary's VASP. */
	beneficiary_vasp_id?: string | null;
};

/** Information about a beneficiary VASP that is not available in the VASP directory. */
export type AlpacaTravelRuleManualEntry = {
	/** The name of the receiving exchange. */
	vasp_name?: string | null;
	/** The receiving exchange's website. */
	vasp_website?: string | null;
};

/** Position values in USD. This is returned for LCT (non-USD) accounts only. */
export type AlpacaUSDPositionValues = {
	/** Average entry price of the position in USD */
	avg_entry_price?: string | null;
	/** Percent change from last day price (by a factor of 1) */
	change_today?: string | null;
	/** Total cost basis in USD */
	cost_basis?: string | null;
	/** Current asset price per share in USD */
	current_price?: string | null;
	/** Last day's asset price per share based on the closing value of the last trading day in USD */
	lastday_price?: string | null;
	/** Total market value of the position in USD */
	market_value?: string | null;
	/** Unrealized profit/loss in USD for the day */
	unrealized_intraday_pl?: string | null;
	/** Unrealized intraday profit/loss percent (by a factor of 1) */
	unrealized_intraday_plpc?: string | null;
	/** Unrealized profit/loss in USD */
	unrealized_pl?: string | null;
	/** Unrealized profit/loss percent (by a factor of 1) */
	unrealized_plpc?: string | null;
};

/** Virtual Asset Service Provider returned by the directory search. */
export type AlpacaVASP = {
	address?: string | null;
	city?: string | null;
	/** ISO 3166-1 alpha-2 country code for the VASP. */
	country?: string | null;
	/** The W3C Decentralized Identifier (DID) representing the VASP. */
	did?: string | null;
	emailDomain?: string | null;
	/** Opaque identifier for the VASP directory record. */
	id?: string | null;
	name?: string | null;
	postalCode?: string | null;
	state?: string | null;
	website?: string | null;
};

/** Estimated on-chain fee breakdown for a proposed crypto withdrawal, including the total fee and the underlying network (gas) fee. */
export type AlpacaWalletFeeEstimateResponse = {
	fee?: string | null;
	network_fee?: string | null;
};

/** The watchlist API provides CRUD operation for the account's watchlist. An account can have multiple watchlists and each is uniquely identified by id but can also be addressed by user-defined name. Each watchlist is an ordered list of assets and option contracts. An option contract item has class… */
export type AlpacaWatchlist = {
	/** account ID */
	account_id?: string | null;
	/** the content of this watchlist, in the order as registered by the client */
	assets?: Array<AlpacaAssets> | null;
	created_at?: string | null;
	/** watchlist id */
	id?: string | null;
	/** user-defined watchlist name (up to 64 characters) */
	name?: string | null;
	updated_at?: string | null;
};

/** The watchlist API provides CRUD operation for the account's watchlist. An account can have multiple watchlists and each is uniquely identified by id but can also be addressed by user-defined name. */
export type AlpacaWatchlistWithoutAsset = {
	/** account ID */
	account_id?: string | null;
	created_at?: string | null;
	/** watchlist id */
	id?: string | null;
	/** user-defined watchlist name (up to 64 characters) */
	name?: string | null;
	updated_at?: string | null;
};

export type AlpacaWhitelistedAddress = {
	/** The whitelisted address */
	address?: string | null;
	/** Symbol of underlying asset for the whitelisted address */
	asset?: string | null;
	/** Underlying network this address represents */
	chain?: string | null;
	/** Timestamp (RFC3339) of account creation. */
	created_at?: string | null;
	/** Unique ID for whitelisted address */
	id?: string | null;
	/** Status of whitelisted address which is either APPROVED or PENDING. Whitelisted addresses will be subjected to a 24 waiting period. After the waiting period is over the status will become APPROVED. */
	status?: string | null;
	/** Travel rule information associated with the whitelisted address. */
	travel_rule_info?: AlpacaTravelRuleInfo | null;
};

/** Business Identifier Code (BIC/SWIFT). */
export type AlpacaBic = string;

/** The internal Alpaca identifier of the corporate action. */
export type AlpacaCaId = string;

/** A calendar day. */
export type AlpacaCalendarDay = {
	/** The end time of the core market session. */
	core_end?: string | null;
	/** The start time of the core market session. */
	core_start?: string | null;
	/** The date of the calendar day. */
	date?: string | null;
	/** The end time of the lunch session. */
	lunch_end?: string | null;
	/** The start time of the lunch session. */
	lunch_start?: string | null;
	/** The end time of the overnight session. */
	overnight_end?: string | null;
	/** The start time of the overnight session, on the previous calendar day. */
	overnight_start?: string | null;
	/** The end time of the after-hours session. */
	post_end?: string | null;
	/** The start time of the after-hours session. */
	post_start?: string | null;
	/** The end time of the pre-market session. */
	pre_end?: string | null;
	/** The start time of the pre-market session. */
	pre_start?: string | null;
	/** The settlement date. */
	settlement_date?: string | null;
};

/** Capital gains distribution paid by a fund. A single event may carry a long-term leg (`long_term_rate`), a short-term leg (`short_term_rate`), or both when combined. At least one of the two rates is always present. */
export type AlpacaCapitalGainsDistribution = {
	currency?: AlpacaCurrency | null;
	cusip?: string | null;
	ex_date?: AlpacaExDate | null;
	id?: AlpacaCaId | null;
	isin?: AlpacaIsin | null;
	/** Long-term capital-gain payment per share. */
	long_term_rate?: number | null;
	payable_date?: AlpacaPayableDate | null;
	process_date?: AlpacaProcessDate | null;
	record_date?: AlpacaRecordDate | null;
	/** Short-term capital-gain payment per share. */
	short_term_rate?: number | null;
	symbol?: string | null;
};

/** Cash dividend. */
export type AlpacaCashDividend = {
	currency?: AlpacaCurrency | null;
	cusip?: string | null;
	due_bill_off_date?: string | null;
	due_bill_on_date?: string | null;
	ex_date?: AlpacaExDate | null;
	foreign?: boolean | null;
	id?: AlpacaCaId | null;
	isin?: AlpacaIsin | null;
	payable_date?: AlpacaPayableDate | null;
	process_date?: AlpacaProcessDate | null;
	rate?: number | null;
	record_date?: AlpacaRecordDate | null;
	special?: boolean | null;
	/** Sub-type of the cash dividend. */
	sub_type?: string | null;
	symbol?: string | null;
};

/** Cash merger. */
export type AlpacaCashMerger = {
	acquiree_cusip?: string | null;
	acquiree_isin?: AlpacaIsin | null;
	acquiree_symbol?: string | null;
	acquirer_cusip?: string | null;
	acquirer_isin?: AlpacaIsin | null;
	acquirer_symbol?: string | null;
	currency?: AlpacaCurrency | null;
	effective_date?: AlpacaEffectiveDate | null;
	id?: AlpacaCaId | null;
	payable_date?: AlpacaPayableDate | null;
	process_date?: AlpacaProcessDate | null;
	rate?: number | null;
};

export type AlpacaClock = {
	/** Whether the clock is on a market day. */
	is_market_day?: boolean | null;
	market?: AlpacaPublicMarket | null;
	/** Next market close timestamp */
	next_market_close?: string | null;
	/** Next market open timestamp */
	next_market_open?: string | null;
	phase?: AlpacaPhase | null;
	/** The end of the current phase. */
	phase_until?: string | null;
	/** The time on the clock. */
	timestamp?: string | null;
};

/** Clock response. */
export type AlpacaClockResp = {
	clocks?: Array<AlpacaClock> | null;
};

export type AlpacaCorporateActions = {
	capital_gains_distributions?: Array<AlpacaCapitalGainsDistribution> | null;
	cash_dividends?: Array<AlpacaCashDividend> | null;
	cash_mergers?: Array<AlpacaCashMerger> | null;
	forward_splits?: Array<AlpacaForwardSplit> | null;
	name_changes?: Array<AlpacaNameChange> | null;
	partial_calls?: Array<AlpacaPartialCall> | null;
	redemptions?: Array<AlpacaRedemption> | null;
	reorganizations?: Array<AlpacaReorganization> | null;
	reverse_splits?: Array<AlpacaReverseSplit> | null;
	rights_distributions?: Array<AlpacaRightsDistribution> | null;
	spin_offs?: Array<AlpacaSpinOff> | null;
	stock_and_cash_mergers?: Array<AlpacaStockAndCashMerger> | null;
	stock_dividends?: Array<AlpacaStockDividend> | null;
	stock_mergers?: Array<AlpacaStockMerger> | null;
	unit_splits?: Array<AlpacaUnitSplit> | null;
	worthless_removals?: Array<AlpacaWorthlessRemoval> | null;
};

export type AlpacaCorporateActionsResp = {
	corporate_actions?: AlpacaCorporateActions | null;
	next_page_token?: AlpacaNextPageToken2 | null;
};

/** OHLC aggregate of all the trades in a given interval. */
export type AlpacaCryptoBar = {
	/** Closing price. */
	c?: number | null;
	/** High price. */
	h?: number | null;
	/** Low price. */
	l?: number | null;
	/** Trade count in the bar. */
	n?: number | null;
	/** Opening price. */
	o?: number | null;
	t?: AlpacaTimestamp | null;
	/** Bar volume. */
	v?: number | null;
	/** Volume weighted average price. */
	vw?: number | null;
};

export type AlpacaCryptoBarsResp = {
	bars?: Record<string, Array<AlpacaCryptoBar>> | null;
	next_page_token?: AlpacaNextPageToken2 | null;
};

export type AlpacaCryptoLatestBarsResp = {
	bars?: Record<string, AlpacaCryptoBar> | null;
};

export type AlpacaCryptoLatestOrderbooksResp = {
	orderbooks?: Record<string, AlpacaCryptoOrderbook> | null;
};

export type AlpacaCryptoLatestQuotesResp = {
	quotes?: Record<string, AlpacaCryptoQuote> | null;
};

export type AlpacaCryptoLatestTradesResp = {
	trades?: Record<string, AlpacaCryptoTrade> | null;
};

/** Snapshot of the orderbook. */
export type AlpacaCryptoOrderbook = {
	a?: Array<AlpacaCryptoOrderbookEntry> | null;
	b?: Array<AlpacaCryptoOrderbookEntry> | null;
	t?: AlpacaTimestamp | null;
};

/** A single entry in a crypto orderbook. */
export type AlpacaCryptoOrderbookEntry = {
	/** Price. */
	p?: number | null;
	/** Size. */
	s?: number | null;
};

/** The best bid and ask information for a given security. */
export type AlpacaCryptoQuote = {
	/** Ask price. */
	ap?: number | null;
	/** Ask size in the base asset (left side of the pair), with no lot multiplier. */
	as?: number | null;
	/** Bid price. */
	bp?: number | null;
	/** Bid size in the base asset (left side of the pair), with no lot multiplier. */
	bs?: number | null;
	t?: AlpacaTimestamp | null;
};

export type AlpacaCryptoQuotesResp = {
	next_page_token?: AlpacaNextPageToken2 | null;
	quotes?: Record<string, Array<AlpacaCryptoQuote>> | null;
};

/** A snapshot provides the latest trade, latest quote, latest minute bar, latest daily bar and previous daily bar. */
export type AlpacaCryptoSnapshot = {
	dailyBar?: AlpacaCryptoBar | null;
	latestQuote?: AlpacaCryptoQuote | null;
	latestTrade?: AlpacaCryptoTrade | null;
	minuteBar?: AlpacaCryptoBar | null;
	prevDailyBar?: AlpacaCryptoBar | null;
};

export type AlpacaCryptoSnapshotsResp = {
	snapshots?: Record<string, AlpacaCryptoSnapshot> | null;
};

/** Taker side: B for buyer, S for seller, or - when the side is unknown. */
export type AlpacaCryptoTakerSide = string;

/** A crypto trade. */
export type AlpacaCryptoTrade = {
	/** Trade ID. */
	i?: number | null;
	/** Trade price. */
	p?: number | null;
	/** Trade size. */
	s?: number | null;
	t?: AlpacaTimestamp | null;
	tks?: AlpacaCryptoTakerSide | null;
};

export type AlpacaCryptoTradesResp = {
	next_page_token?: AlpacaNextPageToken2 | null;
	trades?: Record<string, Array<AlpacaCryptoTrade>> | null;
};

/** The ISO 4217 currency code associated with the corporate action. Empty value can mean USD, non-applicable (e.g. for name changes) or unknown (can change later to a valid currency). */
export type AlpacaCurrency = string;

/** Date in RFC-3339. */
export type AlpacaDate = string;

/** The date when due bill obligations are redeemed. */
export type AlpacaDueBillRedemptionDate = string;

/** The effective date marks the cutoff point for shareholders to be credited. */
export type AlpacaEffectiveDate = string;

/** An event contract bar. The price is always the YES price. */
export type AlpacaEventContractBar = {
	/** Closing YES price. */
	c?: string | null;
	/** High YES price. */
	h?: string | null;
	/** Low YES price. */
	l?: string | null;
	/** Trade count in the bar. */
	n?: number | null;
	/** Opening YES price. */
	o?: string | null;
	t?: AlpacaTimestamp | null;
	/** Number of contracts traded in the bar. */
	v?: string | null;
	/** Volume weighted average YES price. */
	vw?: string | null;
};

export type AlpacaEventContractBarsResp = {
	bars?: Record<string, Array<AlpacaEventContractBar>> | null;
	next_page_token?: AlpacaNextPageToken2 | null;
};

/** Union of category/tag pairs from series, grouped by category name (dynamic keys). */
export type AlpacaEventContractCategories = Record<string, Array<string>>;

/** A single tradable prediction-market contract. */
export type AlpacaEventContractContract = {
	/** Whether the contract may settle before the scheduled window. */
	can_close_early?: boolean | null;
	/** Vendor-assigned categories for the contract. */
	categories?: Array<string> | null;
	/** When the contract stopped, or will stop, trading. */
	close_ts?: string | null;
	/** Market structure for pricing and settlement semantics. */
	contract_type?: string | null;
	/** ISO 4217 or extended currency code (e.g. USD, USDC). */
	currency?: string | null;
	/** Parent event symbol on the same exchange. */
	event_symbol?: string | null;
	exchange?: AlpacaEventContractExchange | null;
	/** Raw status string from the source exchange. */
	exchange_status?: string | null;
	/** Expected resolution timestamp from the vendor. */
	expected_resolution_ts?: string | null;
	/** Latest allowed resolution time if the event can slip. */
	latest_resolution_ts?: string | null;
	/** When the contract opened, or will open, for trading. */
	open_ts?: string | null;
	/** e.g. yes, no, or a scalar value as a string. */
	result?: string | null;
	/** Primary rule text from the vendor. */
	rules_primary?: string | null;
	/** Secondary rule text or addendum from the vendor. */
	rules_secondary?: string | null;
	/** When the contract was settled, if applicable. */
	settlement_ts?: string | null;
	/** Final settlement value, when applicable. */
	settlement_value?: string | null;
	/** Lifecycle state of the contract on the exchange. */
	status?: string | null;
	/** Short labels (e.g. yes/no). */
	subtitle?: string | null;
	/** Vendor market identifier; unique per vendor, not globally. */
	symbol?: string | null;
	/** Vendor-assigned tags for the contract. */
	tags?: Array<string> | null;
	/** Human-readable contract title from the vendor. */
	title?: string | null;
	/** Time the contract's reference data was last updated. */
	updated_at?: string | null;
};

/** A paginated list of event contracts. */
export type AlpacaEventContractContractsPage = {
	/** The event contracts returned by the query. */
	contracts?: Array<AlpacaEventContractContract> | null;
	next_page_token?: AlpacaNextPageToken2 | null;
};

/** An event grouping one or more contracts that resolve from the same real-world outcome. */
export type AlpacaEventContractEvent = {
	/** Present when include_contracts is true on list requests. Full contract objects for this event; items never include a nested contracts field. */
	contracts?: Array<AlpacaEventContractContract> | null;
	exchange?: AlpacaEventContractExchange | null;
	/** Parent series on the same exchange; omit if no series. */
	series_symbol?: string | null;
	subtitle?: string | null;
	/** Vendor event identifier; unique per exchange. */
	symbol?: string | null;
	title?: string | null;
	updated_at?: string | null;
};

/** A paginated list of event contract events. */
export type AlpacaEventContractEventsPage = {
	/** The event contract events returned by the query. */
	events?: Array<AlpacaEventContractEvent> | null;
	next_page_token?: AlpacaNextPageToken2 | null;
};

/** Exchange name. Currently only "kalshi". */
export type AlpacaEventContractExchange = string;

export type AlpacaEventContractLatestBarsResp = {
	bars?: Record<string, AlpacaEventContractBar> | null;
};

export type AlpacaEventContractLatestQuotesResp = {
	quotes?: Record<string, AlpacaEventContractQuote> | null;
};

export type AlpacaEventContractLatestTradesResp = {
	trades?: Record<string, AlpacaEventContractTrade> | null;
};

/** The best bid and ask for both outcomes of an event contract. */
export type AlpacaEventContractQuote = {
	/** Best NO ask price, between 0 and 1, derived as one minus the best YES bid price. */
	nap?: string | null;
	/** Best NO ask size, equal to the best YES bid size. */
	nas?: string | null;
	/** Best NO bid price, between 0 and 1. */
	nbp?: string | null;
	/** Best NO bid size. */
	nbs?: string | null;
	t?: AlpacaTimestamp | null;
	x?: AlpacaEventContractExchange | null;
	/** Best YES ask price, between 0 and 1, derived as one minus the best NO bid price. */
	yap?: string | null;
	/** Best YES ask size, equal to the best NO bid size. */
	yas?: string | null;
	/** Best YES bid price, between 0 and 1. */
	ybp?: string | null;
	/** Best YES bid size. */
	ybs?: string | null;
};

export type AlpacaEventContractQuotesResp = {
	next_page_token?: AlpacaNextPageToken2 | null;
	quotes?: Record<string, Array<AlpacaEventContractQuote>> | null;
};

/** A prediction-market series grouping recurring events. */
export type AlpacaEventContractSeries = {
	/** Vendor-assigned categories for the series. */
	categories?: Array<string> | null;
	description?: string | null;
	exchange?: AlpacaEventContractExchange | null;
	/** e.g. weekly, monthly. */
	recurrence_label?: string | null;
	series_type?: string | null;
	subtitle?: string | null;
	/** Vendor series identifier; unique per exchange. */
	symbol?: string | null;
	tags?: Array<string> | null;
	title?: string | null;
	updated_at?: string | null;
	/** Lifetime traded volume reported by the vendor. */
	volume?: string | null;
};

/** A paginated list of event contract series. */
export type AlpacaEventContractSeriesPage = {
	next_page_token?: AlpacaNextPageToken2 | null;
	/** The event contract series returned by the query. */
	series?: Array<AlpacaEventContractSeries> | null;
};

/** A snapshot provides the latest trade, latest quote and the minute, daily and previous daily bars. Missing fields are omitted. */
export type AlpacaEventContractSnapshot = {
	dailyBar?: AlpacaEventContractBar | null;
	latestQuote?: AlpacaEventContractQuote | null;
	latestTrade?: AlpacaEventContractTrade | null;
	minuteBar?: AlpacaEventContractBar | null;
	prevDailyBar?: AlpacaEventContractBar | null;
};

export type AlpacaEventContractSnapshotsResp = {
	snapshots?: Record<string, AlpacaEventContractSnapshot> | null;
};

/** The event contract outcome side that took liquidity. */
export type AlpacaEventContractTakerSide = string;

/** An event contract trade. The price is always the YES price. */
export type AlpacaEventContractTrade = {
	/** YES price, between 0 and 1, including when the taker side is NO. */
	p?: string | null;
	/** Number of contracts traded. */
	s?: string | null;
	t?: AlpacaTimestamp | null;
	tks?: AlpacaEventContractTakerSide | null;
	x?: AlpacaEventContractExchange | null;
};

export type AlpacaEventContractTradesResp = {
	next_page_token?: AlpacaNextPageToken2 | null;
	trades?: Record<string, Array<AlpacaEventContractTrade>> | null;
};

/** The ex-date marks the cutoff point for shareholders to be credited. */
export type AlpacaExDate = string;

export type AlpacaExpirationDate = string;

/** Latest fixed-income prices keyed by ISIN. */
export type AlpacaFixedIncomeLatestPricesResp = {
	prices?: Record<string, AlpacaFixedIncomePrice> | null;
};

/** Latest fixed-income best bid and ask quotes keyed by ISIN. */
export type AlpacaFixedIncomeLatestQuotesResp = {
	quotes?: Record<string, AlpacaFixedIncomeQuote> | null;
};

/** The price of the instrument as a percentage of its par value. */
export type AlpacaFixedIncomePrice = {
	/** Price */
	p?: number | null;
	t?: AlpacaTimestamp | null;
	/** Yield to maturity. */
	ytm?: number | null;
	/** Yield to worst. */
	ytw?: number | null;
};

/** The best bid and ask information for a given fixed income security. A value of 0 means there is no active bid or ask for that field. */
export type AlpacaFixedIncomeQuote = {
	/** Best ask minimum trade size in par value. */
	ams?: number | null;
	/** Best ask price. 0 means there is no active ask. */
	ap?: number | null;
	/** Best ask size in par value. 0 means there is no active ask. */
	as?: number | null;
	/** Best ask yield to maturity. */
	aytm?: number | null;
	/** Best ask yield to worst. */
	aytw?: number | null;
	/** Best bid minimum trade size in par value. */
	bms?: number | null;
	/** Best bid price. 0 means there is no active bid. */
	bp?: number | null;
	/** Best bid size in par value. 0 means there is no active bid. */
	bs?: number | null;
	/** Best bid yield to maturity. */
	bytm?: number | null;
	/** Best bid yield to worst. */
	bytw?: number | null;
	t?: AlpacaTimestamp | null;
};

/** Forward split. */
export type AlpacaForwardSplit = {
	currency?: AlpacaCurrency | null;
	cusip?: string | null;
	due_bill_redemption_date?: AlpacaDueBillRedemptionDate | null;
	ex_date?: AlpacaExDate | null;
	id?: AlpacaCaId | null;
	isin?: AlpacaIsin | null;
	new_rate?: number | null;
	old_rate?: number | null;
	payable_date?: AlpacaPayableDate | null;
	process_date?: AlpacaProcessDate | null;
	record_date?: AlpacaRecordDate | null;
	symbol?: string | null;
};

/** International Securities Identification Number (ISIN) as defined by ISO 6166. May be empty for US corporate actions. */
export type AlpacaIsin = string;

/** A calendar day. */
export type AlpacaLegacyCalendarDay = {
	/** The time the market closes at on this date in HH:MM format. */
	close?: string | null;
	/** Date string in YYYY-MM-DD format. */
	date?: string | null;
	/** The time the market opens at on this date in HH:MM format. */
	open?: string | null;
	/** The time the session closes at on this date in HHMM format. */
	session_close?: string | null;
	/** The time the session opens at on this date in HHMM format. */
	session_open?: string | null;
	/** Date string in YYYY-MM-DD format. Representing the settlement date for the trade date. */
	settlement_date?: string | null;
};

export type AlpacaLegacyClock = {
	/** Whether or not the market is open. */
	is_open?: boolean | null;
	/** Next market close timestamp. */
	next_close?: string | null;
	/** Next market open timestamp. */
	next_open?: string | null;
	/** Current timestamp. */
	timestamp?: string | null;
};

export type AlpacaLegacyPublicCalendarResp = Array<AlpacaLegacyCalendarDay>;

/** The acronym of the market. */
export type AlpacaMarketAcronym = string;

/** The full name of the market. */
export type AlpacaMarketName = string;

/** The timezone of the market. */
export type AlpacaMarketTimezone = string;

/** Market type (stocks or crypto). */
export type AlpacaMarketType = string;

/** Market identifier code (ISO 10383). */
export type AlpacaMic = string;

/** A stock that is most active by either volume or trade count. */
export type AlpacaMostActive = {
	symbol?: string | null;
	/** Cumulative trade count for the current trading day. */
	trade_count?: number | null;
	/** Cumulative volume for the current trading day. */
	volume?: number | null;
};

export type AlpacaMostActivesResp = {
	/** Time when the most actives were last computed. Formatted as a RFC-3339 date-time with nanosecond precision. */
	last_updated?: string | null;
	/** List of top N most active symbols. */
	most_actives?: Array<AlpacaMostActive> | null;
};

/** A symbol whose price moved significantly. */
export type AlpacaMover = {
	/** Difference in change for the day. */
	change?: number | null;
	/** Percentage difference change for the day. */
	percent_change?: number | null;
	/** Current price of market moving asset. */
	price?: number | null;
	/** Symbol of market moving asset. */
	symbol?: string | null;
};

/** Contains list of market movers. */
export type AlpacaMoversResp = {
	/** List of top N gainers. */
	gainers?: Array<AlpacaMover> | null;
	/** Time when the movers were last computed. Formatted as a RFC-3339 date-time with nanosecond precision. */
	last_updated?: string | null;
	/** List of top N losers. */
	losers?: Array<AlpacaMover> | null;
	market_type?: AlpacaMarketType | null;
};

/** Name change. */
export type AlpacaNameChange = {
	currency?: AlpacaCurrency | null;
	id?: AlpacaCaId | null;
	new_cusip?: string | null;
	new_isin?: AlpacaIsin | null;
	new_symbol?: string | null;
	old_cusip?: string | null;
	old_isin?: AlpacaIsin | null;
	old_symbol?: string | null;
	process_date?: AlpacaProcessDate | null;
};

/** Model representing a news article. */
export type AlpacaNews = {
	/** Original author of news article (may be empty). */
	author?: string | null;
	/** Content of the news article (might contain HTML, may be empty). */
	content?: string | null;
	/** Date article was created (RFC-3339). */
	created_at?: string | null;
	/** Headline or title of the article. */
	headline?: string | null;
	/** News article ID. */
	id?: number | null;
	/** List of images (URLs) related to given article (may be empty). */
	images?: Array<AlpacaNewsImage> | null;
	/** Source from which the news originated. */
	source?: string | null;
	/** Summary text for the article (may be first sentence of content or may be empty). */
	summary?: string | null;
	/** List of related or mentioned symbols. */
	symbols?: Array<string> | null;
	/** Date article was updated (RFC-3339). */
	updated_at?: string | null;
	/** URL of article (if applicable). */
	url?: string | null;
};

/** A model representing images for a news article. Simply a URL to the image along with a size parameter suggesting the display size of the image. */
export type AlpacaNewsImage = {
	/** Possible values for size are thumb, small and large. */
	size?: string | null;
	/** URL to image from news article. */
	url?: string | null;
};

export type AlpacaNewsResp = {
	news?: Array<AlpacaNews> | null;
	next_page_token?: AlpacaNextPageToken2 | null;
};

/** Pagination token for the next page. */
export type AlpacaNextPageToken2 = string | null;

/** OHLC aggregate of all the trades in a given interval. */
export type AlpacaOptionBar = {
	/** Closing price. */
	c?: number | null;
	/** High price. */
	h?: number | null;
	/** Low price. */
	l?: number | null;
	/** Trade count in the bar. */
	n?: number | null;
	/** Opening price. */
	o?: number | null;
	t?: AlpacaTimestamp | null;
	/** Bar volume. */
	v?: number | null;
	/** Volume weighted average price. */
	vw?: number | null;
};

export type AlpacaOptionBarsResp = {
	bars?: Record<string, Array<AlpacaOptionBar>> | null;
	currency?: string | null;
	next_page_token?: AlpacaNextPageToken2 | null;
};

export type AlpacaOptionConditions = Record<string, string>;

export type AlpacaOptionExchanges = Record<string, string>;

/** The greeks for the contract calculated using the Black-Scholes model. */
export type AlpacaOptionGreeks = {
	delta?: number | null;
	gamma?: number | null;
	rho?: number | null;
	theta?: number | null;
	vega?: number | null;
};

export type AlpacaOptionLatestQuotesResp = {
	quotes?: Record<string, AlpacaOptionQuote> | null;
};

export type AlpacaOptionLatestTradesResp = {
	trades?: Record<string, AlpacaOptionTrade> | null;
};

/** The best bid and ask information for a given option. */
export type AlpacaOptionQuote = {
	/** Ask price. */
	ap?: number | null;
	/** Ask size. */
	as?: number | null;
	/** Ask exchange. */
	ax?: string | null;
	/** Bid price. */
	bp?: number | null;
	/** Bid size. */
	bs?: number | null;
	/** Bid exchange. */
	bx?: string | null;
	/** Quote condition. */
	c?: string | null;
	t?: AlpacaTimestamp | null;
};

/** A snapshot provides the latest trade and latest quote. */
export type AlpacaOptionSnapshot = {
	dailyBar?: AlpacaOptionBar | null;
	greeks?: AlpacaOptionGreeks | null;
	/** Implied volatility calculated using the Black-Scholes model. */
	impliedVolatility?: number | null;
	latestQuote?: AlpacaOptionQuote | null;
	latestTrade?: AlpacaOptionTrade | null;
	minuteBar?: AlpacaOptionBar | null;
	prevDailyBar?: AlpacaOptionBar | null;
};

export type AlpacaOptionSnapshotsResp = {
	next_page_token?: AlpacaNextPageToken2 | null;
	snapshots?: Record<string, AlpacaOptionSnapshot> | null;
};

/** An option trade. */
export type AlpacaOptionTrade = {
	/** Trade condition. */
	c?: string | null;
	/** Trade price. */
	p?: number | null;
	/** Trade size. */
	s?: number | null;
	t?: AlpacaTimestamp | null;
	x?: string | null;
};

export type AlpacaOptionTradesResp = {
	currency?: string | null;
	next_page_token?: AlpacaNextPageToken2 | null;
	trades?: Record<string, Array<AlpacaOptionTrade>> | null;
};

/** Partial call. */
export type AlpacaPartialCall = {
	currency?: AlpacaCurrency | null;
	cusip?: string | null;
	dividend_rate?: number | null;
	id?: AlpacaCaId | null;
	isin?: AlpacaIsin | null;
	lottery_date?: string | null;
	/** The type of lottery for the partial call. */
	lottery_type?: string | null;
	payable_date?: AlpacaPayableDate | null;
	price?: number | null;
	process_date?: AlpacaProcessDate | null;
	record_date?: AlpacaRecordDate | null;
	results_publication_date?: string | null;
	symbol?: string | null;
};

/** The date when the corporate action benefit is paid or distributed. */
export type AlpacaPayableDate = string;

export type AlpacaPhase = string;

/** The date when the corporate action is processed by Alpaca. */
export type AlpacaProcessDate = string;

/** Calendar response. */
export type AlpacaPublicCalendarResp = {
	/** The market calendar. */
	calendar?: Array<AlpacaCalendarDay> | null;
	market?: AlpacaPublicMarket | null;
};

/** A market. */
export type AlpacaPublicMarket = {
	acronym?: AlpacaMarketAcronym | null;
	bic?: AlpacaBic | null;
	mic?: AlpacaMic | null;
	name?: AlpacaMarketName | null;
	timezone?: AlpacaMarketTimezone | null;
};

/** The date shareholders must own shares to receive the benefit. */
export type AlpacaRecordDate = string;

/** Redemption. */
export type AlpacaRedemption = {
	currency?: AlpacaCurrency | null;
	cusip?: string | null;
	id?: AlpacaCaId | null;
	isin?: AlpacaIsin | null;
	payable_date?: AlpacaPayableDate | null;
	process_date?: AlpacaProcessDate | null;
	rate?: number | null;
	symbol?: string | null;
};

/** Reorganization (cash and/or multiple stock allocations). */
export type AlpacaReorganization = {
	cash_rate?: number | null;
	currency?: AlpacaCurrency | null;
	cusip?: string | null;
	effective_date?: AlpacaEffectiveDate | null;
	id?: AlpacaCaId | null;
	isin?: string | null;
	payable_date?: AlpacaPayableDate | null;
	process_date?: AlpacaProcessDate | null;
	stock_movements?: Array<AlpacaReorganizationStockMovement> | null;
	symbol?: string | null;
};

/** A stock allocation leg in a reorganization. */
export type AlpacaReorganizationStockMovement = {
	cusip?: string | null;
	isin?: string | null;
	new_rate?: number | null;
	source_rate?: number | null;
	symbol?: string | null;
};

/** Reverse split. */
export type AlpacaReverseSplit = {
	currency?: AlpacaCurrency | null;
	ex_date?: AlpacaExDate | null;
	id?: AlpacaCaId | null;
	new_cusip?: string | null;
	new_isin?: AlpacaIsin | null;
	new_rate?: number | null;
	/** The post-split ticker. Empty when the reverse split does not change the ticker (the most common case); only populated when the issuer assigns a different symbol after the split. */
	new_symbol?: string | null;
	old_cusip?: string | null;
	old_isin?: AlpacaIsin | null;
	old_rate?: number | null;
	payable_date?: AlpacaPayableDate | null;
	process_date?: AlpacaProcessDate | null;
	record_date?: AlpacaRecordDate | null;
	symbol?: string | null;
};

/** Rights distribution. */
export type AlpacaRightsDistribution = {
	currency?: AlpacaCurrency | null;
	ex_date?: AlpacaExDate | null;
	expiration_date?: AlpacaExpirationDate | null;
	id?: AlpacaCaId | null;
	new_cusip?: string | null;
	new_isin?: AlpacaIsin | null;
	new_symbol?: string | null;
	payable_date?: AlpacaPayableDate | null;
	process_date?: AlpacaProcessDate | null;
	rate?: number | null;
	record_date?: AlpacaRecordDate | null;
	source_cusip?: string | null;
	source_isin?: AlpacaIsin | null;
	source_symbol?: string | null;
};

/** Spin-off. */
export type AlpacaSpinOff = {
	currency?: AlpacaCurrency | null;
	due_bill_redemption_date?: AlpacaDueBillRedemptionDate | null;
	ex_date?: AlpacaExDate | null;
	id?: AlpacaCaId | null;
	new_cusip?: string | null;
	new_isin?: AlpacaIsin | null;
	new_rate?: number | null;
	new_symbol?: string | null;
	payable_date?: AlpacaPayableDate | null;
	process_date?: AlpacaProcessDate | null;
	record_date?: AlpacaRecordDate | null;
	source_cusip?: string | null;
	source_isin?: AlpacaIsin | null;
	source_rate?: number | null;
	source_symbol?: string | null;
};

/** Stock and cash merger. */
export type AlpacaStockAndCashMerger = {
	acquiree_cusip?: string | null;
	acquiree_isin?: AlpacaIsin | null;
	acquiree_rate?: number | null;
	acquiree_symbol?: string | null;
	acquirer_cusip?: string | null;
	acquirer_isin?: AlpacaIsin | null;
	acquirer_rate?: number | null;
	acquirer_symbol?: string | null;
	cash_rate?: number | null;
	currency?: AlpacaCurrency | null;
	effective_date?: AlpacaEffectiveDate | null;
	id?: AlpacaCaId | null;
	payable_date?: AlpacaPayableDate | null;
	process_date?: AlpacaProcessDate | null;
};

/** An auction */
export type AlpacaStockAuction = {
	/** The condition flag indicating that this is an auction. See `v2/stocks/meta/conditions/trade` for more details. */
	c?: string | null;
	/** Auction price. */
	p?: number | null;
	/** Auction trade size. */
	s?: number | null;
	t?: AlpacaTimestamp | null;
	/** Exchange code. See `v2/stocks/meta/exchanges` for more details. */
	x?: string | null;
};

export type AlpacaStockAuctionsResp = {
	auctions?: Record<string, Array<AlpacaStockDailyAuctions>> | null;
	currency?: string | null;
	next_page_token?: AlpacaNextPageToken2 | null;
};

export type AlpacaStockAuctionsRespSingle = {
	auctions?: Array<AlpacaStockDailyAuctions> | null;
	currency?: string | null;
	next_page_token?: AlpacaNextPageToken2 | null;
	symbol?: string | null;
};

/** OHLC aggregate of all the trades in a given interval. */
export type AlpacaStockBar = {
	/** Closing price. */
	c?: number | null;
	/** High price. */
	h?: number | null;
	/** Low price. */
	l?: number | null;
	/** Trade count in the bar. */
	n?: number | null;
	/** Opening price. */
	o?: number | null;
	t?: AlpacaTimestamp | null;
	/** Bar volume. */
	v?: number | null;
	/** Volume weighted average price. */
	vw?: number | null;
};

export type AlpacaStockBarsResp = {
	bars?: Record<string, Array<AlpacaStockBar>> | null;
	currency?: string | null;
	next_page_token?: AlpacaNextPageToken2 | null;
};

export type AlpacaStockBarsRespSingle = {
	bars?: Array<AlpacaStockBar> | null;
	currency?: string | null;
	next_page_token?: AlpacaNextPageToken2 | null;
	symbol?: string | null;
};

export type AlpacaStockConditions = Record<string, string>;

/** Opening and closing auction prices for a given day. */
export type AlpacaStockDailyAuctions = {
	/** Closing auctions. Every price / exchange / condition triplet is only shown once, with its earliest timestamp. */
	c?: Array<AlpacaStockAuction> | null;
	d?: AlpacaDate | null;
	/** Opening auctions. */
	o?: Array<AlpacaStockAuction> | null;
};

/** Stock dividend. */
export type AlpacaStockDividend = {
	currency?: AlpacaCurrency | null;
	cusip?: string | null;
	ex_date?: AlpacaExDate | null;
	id?: AlpacaCaId | null;
	isin?: AlpacaIsin | null;
	payable_date?: AlpacaPayableDate | null;
	process_date?: AlpacaProcessDate | null;
	rate?: number | null;
	record_date?: AlpacaRecordDate | null;
	symbol?: string | null;
};

export type AlpacaStockExchanges = Record<string, string>;

export type AlpacaStockLatestBarsResp = {
	bars?: Record<string, AlpacaStockBar> | null;
	currency?: string | null;
};

export type AlpacaStockLatestBarsRespSingle = {
	bar?: AlpacaStockBar | null;
	currency?: string | null;
	symbol?: string | null;
};

export type AlpacaStockLatestQuotesResp = {
	currency?: string | null;
	quotes?: Record<string, AlpacaStockQuote> | null;
};

export type AlpacaStockLatestQuotesRespSingle = {
	currency?: string | null;
	quote?: AlpacaStockQuote | null;
	symbol?: string | null;
};

export type AlpacaStockLatestTradesResp = {
	currency?: string | null;
	trades?: Record<string, AlpacaStockTrade> | null;
};

export type AlpacaStockLatestTradesRespSingle = {
	currency?: string | null;
	symbol?: string | null;
	trade?: AlpacaStockTrade | null;
};

/** Stock merger. */
export type AlpacaStockMerger = {
	acquiree_cusip?: string | null;
	acquiree_isin?: AlpacaIsin | null;
	acquiree_rate?: number | null;
	acquiree_symbol?: string | null;
	acquirer_cusip?: string | null;
	acquirer_isin?: AlpacaIsin | null;
	acquirer_rate?: number | null;
	acquirer_symbol?: string | null;
	currency?: AlpacaCurrency | null;
	effective_date?: AlpacaEffectiveDate | null;
	id?: AlpacaCaId | null;
	payable_date?: AlpacaPayableDate | null;
	process_date?: AlpacaProcessDate | null;
};

/** The best bid and ask information for a given security. */
export type AlpacaStockQuote = {
	/** Ask price. 0 means the security has no active ask. */
	ap?: number | null;
	/** Ask size in shares (round lots prior to November 3, 2025). */
	as?: number | null;
	/** Ask exchange. See `v2/stocks/meta/exchanges` for more details. */
	ax?: string | null;
	/** Bid price. 0 means the security has no active bid. */
	bp?: number | null;
	/** Bid size in shares (round lots prior to November 3, 2025). */
	bs?: number | null;
	/** Bid exchange. See `v2/stocks/meta/exchanges` for more details. */
	bx?: string | null;
	/** Condition flags. See `v2/stocks/meta/conditions/quote` for more details. If the array contains one flag, it applies to both the bid and ask. If the array contains two flags, the first one applies to the bid and the second one to the ask. */
	c?: Array<string> | null;
	t?: AlpacaTimestamp | null;
	z?: AlpacaStockTape | null;
};

export type AlpacaStockQuotesResp = {
	currency?: string | null;
	next_page_token?: AlpacaNextPageToken2 | null;
	quotes?: Record<string, Array<AlpacaStockQuote>> | null;
};

export type AlpacaStockQuotesRespSingle = {
	currency?: string | null;
	next_page_token?: AlpacaNextPageToken2 | null;
	quotes?: Array<AlpacaStockQuote> | null;
	symbol?: string | null;
};

/** A snapshot provides the latest trade, latest quote, latest minute bar, current daily bar and previous daily bar. */
export type AlpacaStockSnapshot = {
	dailyBar?: AlpacaStockBar | null;
	latestQuote?: AlpacaStockQuote | null;
	latestTrade?: AlpacaStockTrade | null;
	minuteBar?: AlpacaStockBar | null;
	prevDailyBar?: AlpacaStockBar | null;
};

export type AlpacaStockSnapshotsResp = Record<string, AlpacaStockSnapshot>;

export type AlpacaStockSnapshotsRespSingle = AlpacaStockSnapshot & {
	currency?: string | null;
	symbol?: string | null;
};

/** A: New York Stock Exchange. B: NYSE Arca, Bats, IEX and other regional exchanges. C: NASDAQ. N: Overnight. O: OTC. */
export type AlpacaStockTape = string;

/** A stock trade. */
export type AlpacaStockTrade = {
	/** Condition flags. See `v2/stocks/meta/conditions/trade` for more details. */
	c?: Array<string> | null;
	/** Trade ID sent by the exchange. */
	i?: number | null;
	/** Trade price. */
	p?: number | null;
	/** Trade size. */
	s?: number | null;
	t?: AlpacaTimestamp | null;
	u?: AlpacaStockTradeUpdate | null;
	/** Exchange code. See `v2/stocks/meta/exchanges` for more details. */
	x?: string | null;
	z?: AlpacaStockTape | null;
};

/** Update to the trade. This field is optional, if it's missing, the trade is valid. Otherwise, it can have these values: canceled: indicates that the trade has been canceled; incorrect: indicates that the trade has been corrected and the given trade is no longer valid; corrected: indicates that… */
export type AlpacaStockTradeUpdate = string;

export type AlpacaStockTradesResp = {
	currency?: string | null;
	next_page_token?: AlpacaNextPageToken2 | null;
	trades?: Record<string, Array<AlpacaStockTrade>> | null;
};

export type AlpacaStockTradesRespSingle = {
	currency?: string | null;
	next_page_token?: AlpacaNextPageToken2 | null;
	symbol?: string | null;
	trades?: Array<AlpacaStockTrade> | null;
};

/** OHLC aggregate of trades in an interval. Bars are not adjusted after splits or dividends. Symbol mapping is also not supported: in case of a name change the symbol active at the time must be used. Bars may include prints that were later corrected or cancelled. Corrections and cancel/error events… */
export type AlpacaStockV3Bar = {
	/** Price of the last trade in the bar, in the native quotation currency. */
	c?: string | null;
	/** Highest trade price in the bar, in the native quotation currency. */
	h?: string | null;
	/** Lowest trade price in the bar, in the native quotation currency. */
	l?: string | null;
	/** Number of trades in the bar. */
	n?: string | null;
	/** Price of the first trade in the bar, in the native quotation currency. */
	o?: string | null;
	t?: AlpacaTimestamp | null;
	/** Number of shares traded in the bar. */
	v?: string | null;
	/** Volume-weighted average price of the trades in the bar, in the native quotation currency. */
	vw?: string | null;
};

export type AlpacaStockV3BarsResp = {
	/** Bars keyed by symbol (`TICKER:MIC`). */
	bars?: Record<string, Array<AlpacaStockV3Bar>> | null;
	next_page_token?: AlpacaNextPageToken2 | null;
};

export type AlpacaStockV3LatestBarsResp = {
	/** The latest minute bars keyed by symbol (`TICKER:MIC`). */
	bars?: Record<string, AlpacaStockV3Bar> | null;
};

export type AlpacaStockV3LatestQuotesResp = {
	/** The latest quotes keyed by symbol (`TICKER:MIC`). */
	quotes?: Record<string, AlpacaStockV3Quote> | null;
};

export type AlpacaStockV3LatestTradesResp = {
	/** The latest trades keyed by symbol (`TICKER:MIC`). */
	trades?: Record<string, AlpacaStockV3Trade> | null;
};

/** The best bid and offer (BBO) for the symbol. */
export type AlpacaStockV3Quote = {
	/** Best ask price, in the native quotation currency. */
	ap?: string | null;
	/** Number of shares available at the best ask price. */
	as?: string | null;
	/** Best bid price, in the native quotation currency. */
	bp?: string | null;
	/** Number of shares available at the best bid price. */
	bs?: string | null;
	t?: AlpacaTimestamp | null;
};

export type AlpacaStockV3QuotesResp = {
	next_page_token?: AlpacaNextPageToken2 | null;
	/** Quotes keyed by symbol (`TICKER:MIC`). */
	quotes?: Record<string, Array<AlpacaStockV3Quote>> | null;
};

/** The latest trade, latest quote, minute bar, current daily bar, and previous daily bar for one symbol. Bars are not adjusted after splits or dividends. Symbol mapping is also not supported: in case of a name change the symbol active at the time must be used. Trades and bars may include prints… */
export type AlpacaStockV3Snapshot = {
	daily_bar?: AlpacaStockV3Bar | null;
	latest_quote?: AlpacaStockV3Quote | null;
	latest_trade?: AlpacaStockV3Trade | null;
	minute_bar?: AlpacaStockV3Bar | null;
	prev_daily_bar?: AlpacaStockV3Bar | null;
};

export type AlpacaStockV3SnapshotsResp = {
	/** Snapshots keyed by symbol (`TICKER:MIC`). */
	snapshots?: Record<string, AlpacaStockV3Snapshot> | null;
};

/** A trade print published by an execution venue. Trades may include prints that were later corrected or cancelled. Corrections and cancel/error events are not applied. */
export type AlpacaStockV3Trade = {
	/** Trade ID. Omitted when the venue does not publish one. */
	i?: string | null;
	/** MIC of the execution venue that published the print. It can differ from the listing MIC in the symbol. */
	m?: string | null;
	/** Trade price, in the native quotation currency. */
	p?: string | null;
	/** Number of shares traded. */
	s?: string | null;
	t?: AlpacaTimestamp | null;
};

export type AlpacaStockV3TradesResp = {
	next_page_token?: AlpacaNextPageToken2 | null;
	/** Trades keyed by symbol (`TICKER:MIC`). */
	trades?: Record<string, Array<AlpacaStockV3Trade>> | null;
};

/** Timestamp in RFC-3339 format with nanosecond precision. */
export type AlpacaTimestamp = string;

/** Unit split. */
export type AlpacaUnitSplit = {
	alternate_cusip?: string | null;
	alternate_isin?: AlpacaIsin | null;
	alternate_rate?: number | null;
	alternate_symbol?: string | null;
	currency?: AlpacaCurrency | null;
	effective_date?: AlpacaEffectiveDate | null;
	id?: AlpacaCaId | null;
	new_cusip?: string | null;
	new_isin?: AlpacaIsin | null;
	new_rate?: number | null;
	new_symbol?: string | null;
	old_cusip?: string | null;
	old_isin?: AlpacaIsin | null;
	old_rate?: number | null;
	old_symbol?: string | null;
	payable_date?: AlpacaPayableDate | null;
	process_date?: AlpacaProcessDate | null;
};

/** Worthless removal. */
export type AlpacaWorthlessRemoval = {
	currency?: AlpacaCurrency | null;
	cusip?: string | null;
	id?: AlpacaCaId | null;
	isin?: AlpacaIsin | null;
	process_date?: AlpacaProcessDate | null;
	symbol?: string | null;
};

export type AlpacaOperationInputs = {
	'locates.list': {
		/** Used for pagination, this token retrieves the next page of results. It is obtained from the response of the preceding page when additional pages are available. */
		page_token?: string;
		/** Maximum number of results to return. */
		limit?: number;
		/** Filter by locate status. */
		status?: AlpacaLocateStatusInput;
		/** Filter by stock symbol. */
		symbol?: string;
		/** Filter locates with locate trading date on or after this date. Format: YYYY-MM-DD. The locate trading date uses America/New_York and rolls at 8pm ET. */
		start?: string;
		/** Filter locates with locate trading date before this date (exclusive). Format: YYYY-MM-DD. The locate trading date uses America/New_York and rolls at 8pm ET. */
		end?: string;
	};
	'locates.create': {
		/** Optional client-generated key for safe retries and duplicate request detection. This endpoint currently accepts keys up to 128 characters. Alpaca is moving toward a 36-character maximum; new implementations should generate a unique UUIDv7 or UUIDv4 value (36 characters including hyphens) for… */
		idempotency_key?: string;
		/** Reject the locate unless the full requested quantity is available. */
		all_or_none?: boolean;
		/** Maximum acceptable locate fee per share, as a decimal string in USD. If omitted, any quoted fee is accepted. */
		limit_price?: string | null;
		/** Number of shares to locate. Must be positive and in round lots of 100; invalid quantities return HTTP 400. */
		qty: number;
		/** Stock symbol. */
		symbol: string;
	};
	'locates.get': {
		/** The locate ID. */
		locate_id: string;
	};
	'locates.listQuotes': {
		/** Comma-separated list of stock symbols. Maximum 100 unique symbols. */
		symbols: string;
	};
	'account.get': Record<string, never>;
	'accountActivities.list': {
		/** A comma-separated list of activity types used to filter the results. */
		activity_types?: Array<AlpacaActivityTypeFilterInput>;
		/** The activity category. Cannot be used with "activity_types" parameter. */
		category?: 'trade_activity' | 'non_trade_activity';
		/** Filter activities associated with a specific order. Useful for retrieving the fills that make up a completely filled order. */
		order_id?: string;
		/** Filter activities by their creation date (created_at), not the activity's settlement date. For non-trade activities such as fees, the creation date is typically the day after the trade date (in UTC). Both formats YYYY-MM-DD and YYYY-MM-DDTHH:MM:SSZ are supported. */
		date?: string;
		/** Get activities created before this date. Both formats YYYY-MM-DD and YYYY-MM-DDTHH:MM:SSZ are supported. */
		until?: string;
		/** Get activities created after this date. Both formats YYYY-MM-DD and YYYY-MM-DDTHH:MM:SSZ are supported. */
		after?: string;
		/** The chronological order of response based on the activity datetime. */
		direction?: 'asc' | 'desc';
		/** The maximum number of entries to return in the response. */
		page_size?: number;
		/** Token used for pagination. Provide the ID of the last activity from the last page to retrieve the next set of results. */
		page_token?: string;
	};
	'accountActivities.listByType': {
		/** Activity type to filter by. Accepted values are `ActivityTypeFilter`. `TRANS` and `MISC` expand to the entry types named there. */
		activity_type: AlpacaActivityTypeFilterInput;
		/** Filter activities associated with a specific order. Useful for retrieving the fills that make up a completely filled order. */
		order_id?: string;
		/** Filter activities by their creation date (created_at), not the activity's settlement date. For non-trade activities such as fees, the creation date is typically the day after the trade date (in UTC). Both formats YYYY-MM-DD and YYYY-MM-DDTHH:MM:SSZ are supported. */
		date?: string;
		/** Get activities created before this date. Both formats YYYY-MM-DD and YYYY-MM-DDTHH:MM:SSZ are supported. */
		until?: string;
		/** Get activities created after this date. Both formats YYYY-MM-DD and YYYY-MM-DDTHH:MM:SSZ are supported. */
		after?: string;
		/** The chronological order of response based on the activity datetime. */
		direction?: 'asc' | 'desc';
		/** The maximum number of entries to return in the response. */
		page_size?: number;
		/** Token used for pagination. Provide the ID of the last activity from the last page to retrieve the next set of results. */
		page_token?: string;
	};
	'accountConfigurations.get': Record<string, never>;
	'accountConfigurations.update': {
		/** If true, overnight trading is disabled. */
		disable_overnight_trading?: boolean;
		/** If true, account is able to participate in fractional trading */
		fractional_trading?: boolean;
		/** Decimal string. Public requests accept "1", "2", or "4". Responses can also return other values set by Alpaca. */
		max_margin_multiplier?: string;
		/** The desired maximum options trading level. 0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles. */
		max_options_trading_level?: 0 | 1 | 2 | 3;
		/** If true, account becomes long-only mode. */
		no_shorting?: boolean;
		/** If set to true then Alpaca will accept orders for PTP symbols with no exception. Default is false. */
		ptp_no_exception_entry?: boolean;
		/** If true, new orders are blocked. */
		suspend_trade?: boolean;
		/** all or none. If none, emails for order fills are not sent. */
		trade_confirm_email?: 'all' | 'none';
	};
	'portfolioHistory.get': {
		/** The total duration of history being requested defined as `number` + `unit`. Valid units are: `D`, `W`, `M`, `Y` and `A` (annum). The following restrictions apply: MUST NOT be included if both `start` and `end` are provided. Default value is `1M` when `start` or `end` is omitted. "all" always… */
		period?: string;
		/** The resolution of time window. 1Min, 5Min, 15Min, 1H, or 1D. If omitted, 1Min for less than 7 days period, 15Min for less than 30 days, or otherwise 1D. For queries with longer than 30 days of `period`, the system only accepts 1D as `timeframe`. */
		timeframe?: AlpacaPortfolioHistoryTimeframeInput;
		/** For intraday resolutions (<1D) this specifies which timestamps to return data points for: Allowed values are: market_hours. Only timestamps for the core equity trading hours are returned (usually 9:30am to 4:00pm, trading days only). extended_hours. Returns timestamps for the whole session… */
		intraday_reporting?: 'market_hours' | 'extended_hours' | 'continuous';
		/** The first timestamp of the timeseries. Defaults to `end - period`. When `timeframe=1D`, if `start` occurs any time on a trading day (including outside of market hours), `start` is set to the closing time of the current trading day. Otherwise, `start` is rolled forward to the closing time of the… */
		start?: string;
		/** `pnl_reset` defines how we are calculating the baseline values for Profit And Loss (pnl) for queries with `timeframe` less than 1D (intraday queries). The default behavior for intraday queries is that we reset the pnl value to the previous day's closing equity for each trading day. In case of… */
		pnl_reset?: 'no_reset' | 'per_day';
		/** The last timestamp of the timeseries. Defaults to `start + period` when `start` is provided. When `start` and `end` are omitted, or if `end` is AFTER the request time, `end` defaults to The most recent session open timestamp if `intraday_reporting=extended_hours`. The most recent market open… */
		end?: string;
		/** Deprecation notice: Superseded by `intraday_reporting`. Replace: `extended_hours=true` with `intraday_reporting=extended_hours`; `extended_hours=false` with `intraday_reporting=market_hours`. Since: 2026-01-15 Sunset: 2027-05-31 --- Compute equity for extended market hours (e.g. 04:00-09:30 and… */
		extended_hours?: string;
		/** The cashflow activities to include in the report. One of 'ALL', 'NONE', or a comma-separated list of activity types. */
		cashflow_types?: string;
		/** Deprecation notice: Use `start` with an explicit UTC offset. To match `date_start=2026-03-16`, send New York midnight: `start=2026-03-16T00:00:00-04:00` (`-05:00` outside US daylight saving time). A bare date in `start` is parsed as midnight UTC instead. Since: 2026-01-15 Sunset: 2027-05-31 ---… */
		date_start?: string;
		/** Deprecation notice: Use `end` with an explicit UTC offset. To match `date_end=2026-03-17`, send New York midnight: `end=2026-03-17T00:00:00-04:00` (`-05:00` outside US daylight saving time). A bare date in `end` is parsed as midnight UTC instead. Since: 2026-01-15 Sunset: 2027-05-31 --- Legacy… */
		date_end?: string;
	};
	'assets.list': {
		/** e.g. "active". By default, all statuses are included. */
		status?: string;
		/** Defaults to us_equity. */
		asset_class?: string;
		/** Optional comma-separated exchanges to filter `us_equity` and `us_index` assets by: AMEX, ARCA, BATS, NYSE, NASDAQ, NYSEARCA, OTC, TXSE, or INDEX. `INDEX` requires `asset_class=us_index`. Crypto and crypto perpetual assets are not filtered by exchange; set `asset_class` to exclude them. */
		exchange?: string;
		/** Comma separated values to query for more than one attribute. Assets which have any of the given attributes will be included. Supported values: `ptp_no_exception`: Asset is a Publicly Traded Partnership (PTP) without a qualified notice; non-U.S. customers may incur 10% withholding on gross… */
		attributes?: Array<AlpacaAssetAttributeInput>;
	};
	'assets.get': {
		/** symbol or assetId. CUSIP is also accepted for US equities. */
		symbol_or_asset_id: string;
	};
	'calendar.listUs': {
		/** The first date to retrieve data for (inclusive). */
		start?: string;
		/** The last date to retrieve data for (inclusive). */
		end?: string;
		/** Indicates what start and end mean. Default: TRADING. If TRADING is specified, returns a calendar whose trading date matches start, end. If SETTLEMENT is specified, returns the calendar whose settlement date matches start and end. */
		date_type?: 'TRADING' | 'SETTLEMENT';
	};
	'clock.getUs': Record<string, never>;
	'optionContracts.list': {
		/** Filter contracts by one or more underlying symbols. */
		underlying_symbols?: string;
		/** Include deliverables array in the response. */
		show_deliverables?: boolean;
		/** Filter contracts by status (active/inactive). By default only active contracts are returned. */
		status?: 'active' | 'inactive';
		/** Filter contracts by the exact expiration date (format: YYYY-MM-DD). */
		expiration_date?: string;
		/** Filter contracts with expiration date greater than or equal to the specified date. */
		expiration_date_gte?: string;
		/** Filter contracts with expiration date less than or equal to the specified date. By default this is set to the next weekend. */
		expiration_date_lte?: string;
		/** Filter contracts by the root symbol. */
		root_symbol?: string;
		/** Filter contracts by the type (call/put). */
		type?: AlpacaOptionContractTypeInput;
		/** Filter contracts by the style (american/european). */
		style?: AlpacaOptionContractStyleInput;
		/** Filter contracts with strike price greater than or equal to the specified value. */
		strike_price_gte?: number;
		/** Filter contracts with strike price less than or equal to the specified value. */
		strike_price_lte?: number;
		/** Used for pagination, this token retrieves the next page of results. It is obtained from the response of the preceding page when additional pages are available. */
		page_token?: string;
		/** The number of contracts to limit per page (default=100, max=10000). */
		limit?: number;
		/** The ppind (Penny Program Indicator) field indicates whether an option contract is eligible for penny price increments, with `true` meaning it is part of the Penny Program and `false` meaning it is not. */
		ppind?: boolean;
	};
	'optionContracts.get': {
		/** symbol or contract ID */
		symbol_or_id: string;
	};
	'orders.list': {
		/** Order status to be queried. open, closed or all. Defaults to open. */
		status?: 'open' | 'closed' | 'all';
		/** The maximum number of orders in response. Defaults to 50 and max is 500. */
		limit?: number;
		/** The response will include only ones submitted after this timestamp (exclusive.) */
		after?: string;
		/** The response will include only ones submitted until this timestamp (exclusive.) */
		until?: string;
		/** The chronological order of response based on the submission time. asc or desc. Defaults to desc. */
		direction?: 'asc' | 'desc';
		/** If true, the result will roll up multi-leg orders under the legs field of primary order. */
		nested?: boolean;
		/** A comma-separated list of symbols to filter by (ex. "AAPL,TSLA,MSFT"). A currency pair is required for crypto orders (ex. "BTCUSD,BCHUSD,LTCUSD,ETCUSD"). */
		symbols?: string;
		/** Filters down to orders that have a matching side field set. */
		side?: string;
		/** A comma-separated list of asset classes, the response will include only orders in the specified asset classes. By specifying `us_option` as the class, you can query option orders by underlying symbol using the symbols parameter. */
		asset_class?: Array<
			| 'us_equity'
			| 'us_option'
			| 'crypto'
			| 'crypto_perp'
			| 'treasury'
			| 'event_contract'
			| 'corporate'
			| 'global_equity'
			| 'us_index'
			| 'us_equity_chain'
			| 'ipo'
			| 'all'
		>;
		/** Return orders submitted before the order with this ID (exclusive). Mutually exclusive with `after_order_id`. Do not combine with `after`/`until`. */
		before_order_id?: string;
		/** Return orders submitted after the order with this ID (exclusive). Mutually exclusive with `before_order_id`. Do not combine with `after`/`until`. */
		after_order_id?: string;
	};
	'orders.create': {
		advanced_instructions?: AlpacaAdvancedInstructionsInput;
		/** A unique identifier for the order. Automatically generated if not sent. (<= 128 characters) */
		client_order_id?: string;
		event_outcome?: AlpacaEventOutcomeInput;
		/** Required when `time_in_force` is `gtd`. Must be in the future. Rejected for every other time in force. */
		expires_at?: string;
		/** (default) false. If true, order will be eligible for execution in the pre-market, after-hours, and overnight sessions. Only works with type `limit` and time_in_force set to either `day` or `gtc`. Event contracts do not support extended hours. */
		extended_hours?: boolean;
		/** list of order legs (<= 4) */
		legs?: Array<AlpacaMLegOrderLegInput>;
		/** Required if type is `limit` or `stop_limit`. In case of `mleg`, the limit_price parameter is expressed with the following notation: A positive value indicates a debit, representing a cost or payment to be made. A negative value signifies a credit, reflecting an amount to be received. Event… */
		limit_price?: string;
		/** dollar amount to trade. Cannot work with `qty`. Can only work for market order types and day for time in force. Event contract orders do not accept `notional`. */
		notional?: string;
		order_class?: AlpacaOrderClassInput;
		position_intent?: AlpacaPositionIntentInput;
		/** number of shares to trade. Can be fractionable for only market and day order types. Required for `mleg` order class, represents the number of units to trade of this strategy. Event contract orders require a whole number of contracts. */
		qty?: string;
		side?: AlpacaOrderSideInput;
		/** Takes in string/number values for stop_price and limit_price */
		stop_loss?: {
			limit_price?: string;
			stop_price?: string;
		};
		/** required if type is `stop` or `stop_limit` */
		stop_price?: string;
		/** symbol, asset ID, or currency pair to identify the asset to trade, required for all order classes except for `mleg`. */
		symbol?: string;
		/** Takes in a string/number value for limit_price */
		take_profit?: {
			limit_price?: string;
		};
		time_in_force: AlpacaTimeInForceInput;
		/** this or `trail_price` is required if type is `trailing_stop` */
		trail_percent?: string;
		/** this or `trail_percent` is required if type is `trailing_stop` */
		trail_price?: string;
		type: AlpacaOrderTypeInput;
	};
	'orders.cancelAll': Record<string, never>;
	'orders.get': {
		/** order id */
		order_id: string;
		/** If true, the result will roll up multi-leg orders under the legs field of primary order. */
		nested?: boolean;
	};
	'orders.replace': {
		/** order id */
		order_id: string;
		advanced_instructions?: AlpacaAdvancedInstructionsInput;
		/** A unique identifier for the new order. Automatically generated if not sent. (<= 128 characters) */
		client_order_id?: string;
		/** Required if original order's `type` field was `limit` or `stop_limit`. In case of `mleg`, the limit_price parameter is expressed with the following notation: A positive value indicates a debit, representing a cost or payment to be made. A negative value signifies a credit, reflecting an amount… */
		limit_price?: string;
		/** New notional (dollar amount) for the order. Only valid for IPO indications of interest (`asset_class: "ipo"`); will be rejected for any other asset class. Mutually exclusive with `qty` on the same replace request. */
		notional?: string;
		/** number of shares to trade. You can only patch full shares for now. Qty of equity fractional orders are not allowed to change. Non-IPO notional orders cannot be replaced at all - no fields (qty, limit_price, stop_price, etc.) can be modified; cancel and resubmit instead. */
		qty?: string;
		/** required if original order type is limit or stop_limit */
		stop_price?: string;
		time_in_force?: AlpacaTimeInForceInput;
		/** the new value of the trail_price or trail_percent value (works only for type="trailing_stop") */
		trail?: string;
	};
	'orders.cancel': {
		/** order id */
		order_id: string;
	};
	'orders.getByClientOrderId': {
		/** The client-assigned order ID. */
		client_order_id: string;
	};
	'positions.list': Record<string, never>;
	'positions.closeAll': {
		/** If true is specified, cancel all open orders before liquidating all positions. */
		cancel_orders?: boolean;
	};
	'positions.get': {
		/** symbol or assetId */
		symbol_or_asset_id: string;
	};
	'positions.close': {
		/** symbol or assetId */
		symbol_or_asset_id: string;
		/** the number of shares to liquidate. Can accept up to 9 decimal points. Cannot work with percentage */
		qty?: number;
		/** percentage of position to liquidate. Must be between 0 and 100. Would only sell fractional if position is originally fractional. Can accept up to 9 decimal points. Cannot work with qty */
		percentage?: number;
	};
	'positions.doNotExercise': {
		/** Option contract symbol or ID. */
		symbol_or_contract_id: string;
	};
	'positions.exercise': {
		/** Option contract symbol or ID. */
		symbol_or_contract_id: string;
	};
	'tokenization.mint': {
		/** Optional client-generated key for safe retries and duplicate request detection. This endpoint currently accepts keys up to 128 characters. Alpaca is moving toward a 36-character maximum; new implementations should generate a unique UUIDv7 or UUIDv4 value (36 characters including hyphens) for… */
		idempotency_key?: string;
		/** Optional label of your choosing for this mint request. It is returned on the mint response and on the tokenization request, and you can retrieve the request by it with the Get Tokenization Request by `client_request_id` endpoint. If multiple requests within the same account share the same… */
		client_request_id?: string;
		issuer: AlpacaTokenizationIssuerInput;
		network: AlpacaTokenizationNetworkInput;
		/** The underlying quantity to convert into the tokenized asset. It can be fractional. */
		qty: string;
		/** The underlying asset symbol */
		underlying_symbol: string;
		/** The wallet address to receive the tokenized asset */
		wallet_address: string;
	};
	'tokenization.listRequests': {
		/** Tokenization request type to be queried */
		type?: AlpacaTokenizationRequestTypeInput;
		/** Tokenization request status to be queried */
		status?: AlpacaTokenizationRequestStatusInput;
		/** Underlying symbol of the tokenization requests to be queried */
		underlying_symbol?: string;
		/** Issuer of the tokenization requests to be queried */
		issuer?: AlpacaTokenizationIssuerInput;
		/** Network of the tokenization requests to be queried */
		network?: AlpacaTokenizationNetworkInput;
		/** The response will include only requests created after this timestamp (exclusive) */
		after?: string;
		/** The response will include only requests created before this timestamp (exclusive) */
		before?: string;
	};
	'tokenization.getRequest': {
		/** Unique identifier of the tokenization request, as returned by the mint endpoint or the list-requests endpoint. */
		tokenization_request_id: string;
	};
	'tokenization.getRequestByClientRequestId': {
		/** AP-supplied request identifier originally passed on the mint request, echoed back on the tokenization-request response. */
		client_request_id: string;
	};
	'wallets.list': {
		/** Filter by crypto asset symbol, e.g. BTC, ETH, USDT. If specified and no wallet exists, one will be created. */
		asset?: string;
		/** Optional chain identifier. Use to request wallets for a specific chain when asset is a multi-chain crypto asset. If not specified, network is considered. */
		chain?: AlpacaCryptoChainInput;
		/** Deprecation notice: Use `chain` instead. Since: 2026-11-02 Sunset: 2027-02-02 --- Deprecated. Use chain instead. Optional network identifier which is used to request wallets for a specific network when asset is a multi-chain crypto asset. When both 'chain' and 'network' are specified, 'chain'… */
		network?: 'ethereum' | 'solana';
	};
	'wallets.estimateTransferFee': {
		/** The asset for the proposed transaction */
		asset?: string;
		/** The originating address of the proposed transaction */
		from_address?: string;
		/** The destination address of the proposed transaction */
		to_address?: string;
		/** The amount, denoted in the specified asset, of the proposed transaction */
		amount?: string;
	};
	'walletTransfers.list': Record<string, never>;
	'walletTransfers.get': {
		/** The crypto transfer to retrieve */
		transfer_id: string;
	};
	'wallets.searchVasps': {
		/** General search query string. */
		q?: string;
		/** Filter by VASP email domain. */
		emailDomain?: string;
		/** Filter by Chainalysis-specific VASP name. */
		chainalysisName?: string;
		/** Specify which fields to return (comma-separated). */
		fields?: string;
		/** The zero-based page number to retrieve. */
		page?: number;
		/** Number of items per page. */
		per_page?: number;
		/** Field-based sort expression, such as name:ASC. Multiple expressions may be comma-separated. Defaults to name:ASC. */
		order?: string;
		/** Whether to include child/subsidiary entities. */
		includeSubsidiaryVASPs?: boolean;
	};
	'whitelistedAddresses.list': Record<string, never>;
	'whitelistedAddresses.create': {
		/** The address to be whitelisted */
		address?: string;
		/** Symbol of underlying asset for the whitelisted address */
		asset?: string;
		chain?: AlpacaCryptoChainInput;
		travel_rule_info?: AlpacaTravelRuleInfoInput;
	};
	'whitelistedAddresses.delete': {
		/** The whitelisted address to delete */
		whitelisted_address_id: string;
	};
	'whitelistedAddresses.updateTravelRule': {
		/** The whitelisted address update travel rule information for */
		whitelisted_address_id: string;
		travel_rule_info: AlpacaTravelRuleInfoInput;
	};
	'watchlists.list': Record<string, never>;
	'watchlists.create': {
		/** The watchlist name. */
		name: string;
		/** List of asset symbols to include in the watchlist. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added. */
		symbols?: Array<string>;
	};
	'watchlists.get': {
		/** watchlist id */
		watchlist_id: string;
	};
	'watchlists.addAsset': {
		/** watchlist id */
		watchlist_id: string;
		/** the symbol name to add to the watchlist. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added. */
		symbol?: string;
	};
	'watchlists.update': {
		/** watchlist id */
		watchlist_id: string;
		/** The new watchlist name. */
		name?: string;
		/** List of asset symbols to include in the watchlist. The existing assets will be replaced with the new list. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added. */
		symbols?: Array<string>;
	};
	'watchlists.delete': {
		/** watchlist id */
		watchlist_id: string;
	};
	'watchlists.removeAsset': {
		/** Watchlist ID */
		watchlist_id: string;
		/** symbol name to remove from the watchlist content. For an option contract, use its OCC symbol, contract ID or name. */
		symbol: string;
	};
	'watchlists.getByName': {
		/** name of the watchlist */
		name: string;
	};
	'watchlists.addAssetByName': {
		/** name of the watchlist */
		name: string;
		/** the symbol name to add to the watchlist. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added. */
		symbol?: string;
	};
	'watchlists.updateByName': {
		/** name of the watchlist */
		name: string;
		/** The new watchlist name. */
		new_name?: string;
		/** List of asset symbols to include in the watchlist. The existing assets will be replaced with the new list. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added. */
		symbols?: Array<string>;
	};
	'watchlists.deleteByName': {
		/** name of the watchlist */
		name: string;
	};
	'calendar.list': {
		/** The market identifier. MIC, BIC, or acronym. Available market codes by region: United States `BMO`: Bank of Montreal. US banking calendar (US operations). `BNYM`: The Bank of New York Mellon. US banking calendar. `BOATS`: Blue Ocean Alternative Trading System. US overnight trading. `BOSS`: Bruce… */
		market: AlpacaMarketInput;
		/** The first date to retrieve data for (inclusive). Default: today. */
		start?: string;
		/** The last date to retrieve data for (inclusive). Default: one week from the start date. */
		end?: string;
		/** Timezone of the times. Default: the timezone of the market. */
		timezone?: 'UTC';
	};
	'clock.list': {
		/** Comma-separated list of markets. Available market codes by region: United States `BMO`: Bank of Montreal. US banking calendar (US operations). `BNYM`: The Bank of New York Mellon. US banking calendar. `BOATS`: Blue Ocean Alternative Trading System. US overnight trading. `BOSS`: Bruce ATS. US… */
		markets?: string;
		/** Instead of the current time, use this time for the clock. */
		time?: string;
	};
	'fixedIncome.latestPrices': {
		/** A comma-separated list of ISINs with a limit of 1000. */
		isins: string;
	};
	'fixedIncome.latestQuotes': {
		/** A comma-separated list of ISINs with a limit of 100. */
		isins: string;
		/** Filters to best bid/ask where the minimum trade size is less than or equal to the given numeric value. For any negative value the best bid/ask will be returned for the smallest trade size on either side. */
		trade_size?: number;
	};
	'logos.get': {
		/** A unique series of letters assigned to a security for trading purposes. */
		symbol: string;
		/** If true, returns a placeholder image when no logo is available. Defaults to true. */
		placeholder?: boolean;
	};
	'news.list': {
		/** The inclusive start of the interval. Format: RFC-3339 or YYYY-MM-DD. Default: the beginning of the current day, but at least 15 minutes ago if the user doesn't have real-time access for the feed. */
		start?: string;
		/** The inclusive end of the interval. Format: RFC-3339 or YYYY-MM-DD. Default: the current time if the user has a real-time access for the feed, otherwise 15 minutes before the current time. */
		end?: string;
		/** Sort articles by updated date. */
		sort?: 'asc' | 'desc';
		/** A comma-separated list of symbols for which to query news. */
		symbols?: string;
		/** Limit of news items to be returned for a result page. */
		limit?: number;
		/** Boolean indicator to include content for news articles (if available). */
		include_content?: boolean;
		/** Boolean indicator to exclude news articles that do not contain content. */
		exclude_contentless?: boolean;
		/** The pagination token from which to continue. The value to pass here is returned in specific requests when more data is available, usually because of a response result limit. */
		page_token?: string;
	};
	'options.bars': {
		/** A comma-separated list of contract symbols with a limit of 100. */
		symbols: string;
		/** The timeframe represented by each bar in aggregation. You can use any of the following values: `[1-59]Min` or `[1-59]T`, e.g. `5Min` or `5T` creates 5-minute aggregations; `[1-23]Hour` or `[1-23]H`, e.g. `12Hour` or `12H` creates 12-hour aggregations; `1Day` or `1D` creates 1-day aggregations;… */
		timeframe: string;
		/** The inclusive start of the interval. Format: RFC-3339 or YYYY-MM-DD. Default: the beginning of the current day, but at least 15 minutes ago if the user doesn't have real-time access for the feed. */
		start?: string;
		/** The inclusive end of the interval. Format: RFC-3339 or YYYY-MM-DD. Default: the current time if the user has a real-time access for the feed, otherwise 15 minutes before the current time. */
		end?: string;
		/** The maximum number of data points to return in the response page. The API may return less, even if there are more available data points in the requested interval. Always check the `next_page_token` for more pages. The limit applies to the total number of data points, not per symbol! */
		limit?: number;
		/** The pagination token from which to continue. The value to pass here is returned in specific requests when more data is available, usually because of a response result limit. */
		page_token?: string;
		/** Sort data in ascending or descending order. */
		sort?: AlpacaSortInput & string;
	};
	'options.conditions': {
		/** The type of ticks. */
		ticktype: 'trade' | 'quote';
	};
	'options.exchanges': Record<string, never>;
	'options.latestQuotes': {
		/** A comma-separated list of contract symbols with a limit of 100. */
		symbols: string;
		/** The source feed of the data. `opra` is the official OPRA feed, `indicative` is a free indicative feed where trades are delayed and quotes are modified. Default: `opra` if the request uses broker partner API credentials and the partner has an OPRA subscription, or if the account has a real-time… */
		feed?: AlpacaOptionFeedInput;
	};
	'options.snapshots': {
		/** A comma-separated list of contract symbols with a limit of 100. */
		symbols: string;
		/** The source feed of the data. `opra` is the official OPRA feed, `indicative` is a free indicative feed where trades are delayed and quotes are modified. Default: `opra` if the request uses broker partner API credentials and the partner has an OPRA subscription, or if the account has a real-time… */
		feed?: AlpacaOptionFeedInput;
		/** Filter to snapshots that were updated since this timestamp, meaning that the timestamp of the trade or the quote is greater than or equal to this value. Format: RFC-3339 or YYYY-MM-DD. If missing, all values are returned. */
		updated_since?: string;
		/** Number of maximum snapshots to return in a response. The limit applies to the total number of data points, not the number per symbol! Use `next_page_token` to fetch the next set of responses. */
		limit?: number;
		/** The pagination token from which to continue. The value to pass here is returned in specific requests when more data is available, usually because of a response result limit. */
		page_token?: string;
	};
	'options.chain': {
		/** The financial instrument on which an option contract is based or derived. */
		underlying_symbol: string;
		/** The source feed of the data. `opra` is the official OPRA feed, `indicative` is a free indicative feed where trades are delayed and quotes are modified. Default: `opra` if the request uses broker partner API credentials and the partner has an OPRA subscription, or if the account has a real-time… */
		feed?: AlpacaOptionFeedInput;
		/** Number of maximum snapshots to return in a response. The limit applies to the total number of data points, not the number per symbol! Use `next_page_token` to fetch the next set of responses. */
		limit?: number;
		/** Filter to snapshots that were updated since this timestamp, meaning that the timestamp of the trade or the quote is greater than or equal to this value. Format: RFC-3339 or YYYY-MM-DD. If missing, all values are returned. */
		updated_since?: string;
		/** The pagination token from which to continue. The value to pass here is returned in specific requests when more data is available, usually because of a response result limit. */
		page_token?: string;
		/** Filter contracts by the type (call or put). */
		type?: 'call' | 'put';
		/** Filter contracts with strike price greater than or equal to the specified value. */
		strike_price_gte?: number;
		/** Filter contracts with strike price less than or equal to the specified value. */
		strike_price_lte?: number;
		/** Filter contracts by the exact expiration date (format: YYYY-MM-DD). */
		expiration_date?: string;
		/** Filter contracts with expiration date greater than or equal to the specified date. */
		expiration_date_gte?: string;
		/** Filter contracts with expiration date less than or equal to the specified date. */
		expiration_date_lte?: string;
		/** Filter contracts by the root symbol. */
		root_symbol?: string;
	};
	'options.trades': {
		/** A comma-separated list of contract symbols with a limit of 100. */
		symbols: string;
		/** The inclusive start of the interval. Format: RFC-3339 or YYYY-MM-DD. Default: the beginning of the current day, but at least 15 minutes ago if the user doesn't have real-time access for the feed. */
		start?: string;
		/** The inclusive end of the interval. Format: RFC-3339 or YYYY-MM-DD. Default: the current time if the user has a real-time access for the feed, otherwise 15 minutes before the current time. */
		end?: string;
		/** The maximum number of data points to return in the response page. The API may return less, even if there are more available data points in the requested interval. Always check the `next_page_token` for more pages. The limit applies to the total number of data points, not per symbol! */
		limit?: number;
		/** The pagination token from which to continue. The value to pass here is returned in specific requests when more data is available, usually because of a response result limit. */
		page_token?: string;
		/** Sort data in ascending or descending order. */
		sort?: AlpacaSortInput & string;
	};
	'options.latestTrades': {
		/** A comma-separated list of contract symbols with a limit of 100. */
		symbols: string;
		/** The source feed of the data. `opra` is the official OPRA feed, `indicative` is a free indicative feed where trades are delayed and quotes are modified. Default: `opra` if the request uses broker partner API credentials and the partner has an OPRA subscription, or if the account has a real-time… */
		feed?: AlpacaOptionFeedInput;
	};
	'screener.movers': {
		/** Screen-specific market (stocks or crypto). */
		market_type: AlpacaMarketTypeInput;
		/** Number of top market movers to fetch (gainers and losers). Will return this number of results for each. By default, 10 gainers and 10 losers. */
		top?: number;
	};
	'screener.mostActives': {
		/** The metric used for ranking the most active stocks. */
		by?: 'volume' | 'trades';
		/** The number of top most active stocks to fetch per day. */
		top?: number;
	};
	'crypto.bars': {
		/** Crypto location from where the historical market data is retrieved. `us`: Alpaca US; `us-1`: Kraken US; `eu-1`: Kraken EU. */
		loc: AlpacaCryptoHistoricalLocInput;
		/** A comma-separated list of crypto symbols. */
		symbols: string;
		/** The timeframe represented by each bar in aggregation. You can use any of the following values: `[1-59]Min` or `[1-59]T`, e.g. `5Min` or `5T` creates 5-minute aggregations; `[1-23]Hour` or `[1-23]H`, e.g. `12Hour` or `12H` creates 12-hour aggregations; `1Day` or `1D` creates 1-day aggregations;… */
		timeframe: string;
		/** The inclusive start of the interval. Format: RFC-3339 or YYYY-MM-DD. Default: the beginning of the current day, but at least 15 minutes ago if the user doesn't have real-time access for the feed. */
		start?: string;
		/** The inclusive end of the interval. Format: RFC-3339 or YYYY-MM-DD. Default: the current time if the user has a real-time access for the feed, otherwise 15 minutes before the current time. */
		end?: string;
		/** The maximum number of data points to return in the response page. The API may return less, even if there are more available data points in the requested interval. Always check the `next_page_token` for more pages. The limit applies to the total number of data points, not per symbol! */
		limit?: number;
		/** The pagination token from which to continue. The value to pass here is returned in specific requests when more data is available, usually because of a response result limit. */
		page_token?: string;
		/** Sort data in ascending or descending order. */
		sort?: AlpacaSortInput & string;
	};
	'crypto.latestBars': {
		/** Crypto location from where the latest market data is retrieved. `us`: Alpaca US; `us-1`: Kraken US; `eu-1`: Kraken EU. */
		loc: AlpacaCryptoLatestLocInput;
		/** A comma-separated list of crypto symbols. */
		symbols: string;
	};
	'crypto.latestOrderbooks': {
		/** Crypto location from where the latest market data is retrieved. `us`: Alpaca US; `us-1`: Kraken US; `eu-1`: Kraken EU. */
		loc: AlpacaCryptoLatestLocInput;
		/** A comma-separated list of crypto symbols. */
		symbols: string;
	};
	'crypto.latestQuotes': {
		/** Crypto location from where the latest market data is retrieved. `us`: Alpaca US; `us-1`: Kraken US; `eu-1`: Kraken EU. */
		loc: AlpacaCryptoLatestLocInput;
		/** A comma-separated list of crypto symbols. */
		symbols: string;
	};
	'crypto.latestTrades': {
		/** Crypto location from where the latest market data is retrieved. `us`: Alpaca US; `us-1`: Kraken US; `eu-1`: Kraken EU. */
		loc: AlpacaCryptoLatestLocInput;
		/** A comma-separated list of crypto symbols. */
		symbols: string;
	};
	'crypto.quotes': {
		/** Crypto location from where the historical market data is retrieved. `us`: Alpaca US; `us-1`: Kraken US; `eu-1`: Kraken EU. */
		loc: AlpacaCryptoHistoricalLocInput;
		/** A comma-separated list of crypto symbols. */
		symbols: string;
		/** The inclusive start of the interval. Format: RFC-3339 or YYYY-MM-DD. Default: the beginning of the current day, but at least 15 minutes ago if the user doesn't have real-time access for the feed. */
		start?: string;
		/** The inclusive end of the interval. Format: RFC-3339 or YYYY-MM-DD. Default: the current time if the user has a real-time access for the feed, otherwise 15 minutes before the current time. */
		end?: string;
		/** The maximum number of data points to return in the response page. The API may return less, even if there are more available data points in the requested interval. Always check the `next_page_token` for more pages. The limit applies to the total number of data points, not per symbol! */
		limit?: number;
		/** The pagination token from which to continue. The value to pass here is returned in specific requests when more data is available, usually because of a response result limit. */
		page_token?: string;
		/** Sort data in ascending or descending order. */
		sort?: AlpacaSortInput & string;
	};
	'crypto.snapshots': {
		/** Crypto location from where the latest market data is retrieved. `us`: Alpaca US; `us-1`: Kraken US; `eu-1`: Kraken EU. */
		loc: AlpacaCryptoLatestLocInput;
		/** A comma-separated list of crypto symbols. */
		symbols: string;
	};
	'crypto.trades': {
		/** Crypto location from where the historical market data is retrieved. `us`: Alpaca US; `us-1`: Kraken US; `eu-1`: Kraken EU. */
		loc: AlpacaCryptoHistoricalLocInput;
		/** A comma-separated list of crypto symbols. */
		symbols: string;
		/** The inclusive start of the interval. Format: RFC-3339 or YYYY-MM-DD. Default: the beginning of the current day, but at least 15 minutes ago if the user doesn't have real-time access for the feed. */
		start?: string;
		/** The inclusive end of the interval. Format: RFC-3339 or YYYY-MM-DD. Default: the current time if the user has a real-time access for the feed, otherwise 15 minutes before the current time. */
		end?: string;
		/** The maximum number of data points to return in the response page. The API may return less, even if there are more available data points in the requested interval. Always check the `next_page_token` for more pages. The limit applies to the total number of data points, not per symbol! */
		limit?: number;
		/** The pagination token from which to continue. The value to pass here is returned in specific requests when more data is available, usually because of a response result limit. */
		page_token?: string;
		/** Sort data in ascending or descending order. */
		sort?: AlpacaSortInput & string;
	};
	'corporateActions.list': {
		/** A comma-separated list of symbols. */
		symbols?: string;
		/** A comma-separated list of CUSIPs. */
		cusips?: string;
		/** A comma-separated list of types. If not provided, search all types. The following types are supported: reverse_split; forward_split; unit_split; cash_dividend; stock_dividend; spin_off; cash_merger; stock_merger; stock_and_cash_merger; redemption; name_change; worthless_removal;… */
		types?: string;
		/** The region to filter corporate actions by. */
		region?: AlpacaRegionInput;
		/** The inclusive start of the interval. The corporate actions are sorted by their `process_date`. Format: YYYY-MM-DD. Default: current day. */
		start?: string;
		/** The inclusive end of the interval. The corporate actions are sorted by their `process_date`. Format: YYYY-MM-DD. Default: current day. */
		end?: string;
		/** A comma-separated list of corporate action IDs. This parameter is mutually exclusive with all other filters (symbols, types, start, end, region, data_quality). */
		ids?: string;
		/** Maximum number of corporate actions to return in a response. The limit applies to the total number of data points, not the count per symbol! Use `next_page_token` to fetch the next set of corporate actions. */
		limit?: number;
		/** Controls which corporate actions are returned based on data quality. */
		data_quality?: AlpacaDataQualityInput;
		/** The pagination token from which to continue. The value to pass here is returned in specific requests when more data is available, usually because of a response result limit. */
		page_token?: string;
		/** Sort data in ascending or descending order. */
		sort?: AlpacaSortInput & string;
	};
	'eventContracts.bars': {
		/** A comma-separated list of event contract symbols with a limit of 1000. */
		symbols: string;
		/** The event contract exchange. Only `kalshi` is currently supported. */
		exchange: AlpacaEventContractExchangeInput;
		/** The inclusive start of the interval as an RFC-3339 timestamp. */
		start: string;
		/** The inclusive end of the interval as an RFC-3339 timestamp. Defaults to the current time. */
		end?: string;
		/** The maximum number of data points to return in the response page. The API may return less, even if there are more available data points in the requested interval. Always check the `next_page_token` for more pages. The limit applies to the total number of data points, not per symbol! */
		limit?: number;
		/** The pagination token from which to continue. The value to pass here is returned in specific requests when more data is available, usually because of a response result limit. */
		page_token?: string;
		/** Sort data in ascending or descending order. */
		sort?: AlpacaSortInput & string;
		/** The timeframe represented by each bar in aggregation. You can use any of the following values: `[1-59]Min` or `[1-59]T`, e.g. `5Min` or `5T` creates 5-minute aggregations; `[1-23]Hour` or `[1-23]H`, e.g. `12Hour` or `12H` creates 12-hour aggregations; `1Day` or `1D` creates 1-day aggregations;… */
		timeframe: string;
	};
	'eventContracts.listCategories': {
		/** Comma-separated list of exchanges. Only `kalshi` is currently supported. */
		exchanges?: string;
	};
	'eventContracts.listContracts': {
		/** Comma-separated list of exchanges. Only `kalshi` is currently supported. */
		exchanges?: string;
		/** Comma-separated list of contract symbols to return (subset filter). Use with `exchanges` when the same contract symbol can exist on multiple venues. */
		symbols?: string;
		/** Comma-separated list of statuses to filter by. */
		status?: Array<'inactive' | 'active' | 'closed' | 'settled'>;
		/** Comma-separated parent event symbols. */
		event_symbols?: string;
		/** Comma-separated list of parent series symbols. */
		series_symbols?: string;
		/** Comma-separated list of categories. */
		categories?: string;
		/** RFC 3339 timestamp; filter by settlement_ts. */
		settlement_ts_after?: string;
		/** Maximum number of items to return in a response page. Use `next_page_token` to fetch the next page when more data is available. */
		limit?: number;
		/** The pagination token from which to continue. The value to pass here is returned in specific requests when more data is available, usually because of a response result limit. */
		page_token?: string;
	};
	'eventContracts.listEvents': {
		/** Comma-separated list of exchanges. Only `kalshi` is currently supported. */
		exchanges?: string;
		/** Comma-separated list of event symbols to return (subset filter). */
		symbols?: string;
		/** Comma-separated list of parent series symbols. */
		series_symbols?: string;
		/** Comma-separated list of series categories (filters via parent series only). */
		categories?: string;
		/** When true, restrict to events with at least one child contract in status active. */
		has_open_contracts?: boolean;
		/** When true, each event includes a contracts array of full contract objects for that event. */
		include_contracts?: boolean;
		/** Maximum number of items to return in a response page. Use `next_page_token` to fetch the next page when more data is available. */
		limit?: number;
		/** The pagination token from which to continue. The value to pass here is returned in specific requests when more data is available, usually because of a response result limit. */
		page_token?: string;
	};
	'eventContracts.latestBars': {
		/** A comma-separated list of event contract symbols with a limit of 1000. */
		symbols: string;
		/** The event contract exchange. Only `kalshi` is currently supported. */
		exchange: AlpacaEventContractExchangeInput;
	};
	'eventContracts.latestQuotes': {
		/** A comma-separated list of event contract symbols with a limit of 1000. */
		symbols: string;
		/** The event contract exchange. Only `kalshi` is currently supported. */
		exchange: AlpacaEventContractExchangeInput;
	};
	'eventContracts.latestTrades': {
		/** A comma-separated list of event contract symbols with a limit of 1000. */
		symbols: string;
		/** The event contract exchange. Only `kalshi` is currently supported. */
		exchange: AlpacaEventContractExchangeInput;
	};
	'eventContracts.quotes': {
		/** A comma-separated list of event contract symbols with a limit of 1000. */
		symbols: string;
		/** The event contract exchange. Only `kalshi` is currently supported. */
		exchange: AlpacaEventContractExchangeInput;
		/** The inclusive start of the interval as an RFC-3339 timestamp. */
		start: string;
		/** The inclusive end of the interval as an RFC-3339 timestamp. Defaults to the current time. */
		end?: string;
		/** The maximum number of data points to return in the response page. The API may return less, even if there are more available data points in the requested interval. Always check the `next_page_token` for more pages. The limit applies to the total number of data points, not per symbol! */
		limit?: number;
		/** The pagination token from which to continue. The value to pass here is returned in specific requests when more data is available, usually because of a response result limit. */
		page_token?: string;
		/** Sort data in ascending or descending order. */
		sort?: AlpacaSortInput & string;
	};
	'eventContracts.listSeries': {
		/** Comma-separated list of exchanges. Only `kalshi` is currently supported. */
		exchanges?: string;
		/** Comma-separated list of series symbols to return (subset filter). */
		symbols?: string;
		/** Comma-separated list of categories. */
		categories?: string;
		/** Comma-separated list of tags, as returned by `/v1/event_contracts/categories`. Returns series that have at least one of the tags. Matching is exact and case-sensitive. Applied together with the other filters (logical AND). */
		tags?: string;
		/** Maximum number of items to return in a response page. Use `next_page_token` to fetch the next page when more data is available. */
		limit?: number;
		/** The pagination token from which to continue. The value to pass here is returned in specific requests when more data is available, usually because of a response result limit. */
		page_token?: string;
	};
	'eventContracts.snapshots': {
		/** A comma-separated list of event contract symbols with a limit of 1000. */
		symbols: string;
		/** The event contract exchange. Only `kalshi` is currently supported. */
		exchange: AlpacaEventContractExchangeInput;
	};
	'eventContracts.trades': {
		/** A comma-separated list of event contract symbols with a limit of 1000. */
		symbols: string;
		/** The event contract exchange. Only `kalshi` is currently supported. */
		exchange: AlpacaEventContractExchangeInput;
		/** The inclusive start of the interval as an RFC-3339 timestamp. */
		start: string;
		/** The inclusive end of the interval as an RFC-3339 timestamp. Defaults to the current time. */
		end?: string;
		/** The maximum number of data points to return in the response page. The API may return less, even if there are more available data points in the requested interval. Always check the `next_page_token` for more pages. The limit applies to the total number of data points, not per symbol! */
		limit?: number;
		/** The pagination token from which to continue. The value to pass here is returned in specific requests when more data is available, usually because of a response result limit. */
		page_token?: string;
		/** Sort data in ascending or descending order. */
		sort?: AlpacaSortInput & string;
	};
	'stocks.symbolAuctions': {
		/** The symbol to query. */
		symbol: string;
		/** The inclusive start of the interval. Format: RFC-3339 or YYYY-MM-DD. Default: the beginning of the current day, but at least 15 minutes ago if the user doesn't have real-time access for the feed. */
		start?: string;
		/** The inclusive end of the interval. Format: RFC-3339 or YYYY-MM-DD. Default: the current time if the user has a real-time access for the feed, otherwise 15 minutes before the current time. */
		end?: string;
		/** The maximum number of data points to return in the response page. The API may return less, even if there are more available data points in the requested interval. Always check the `next_page_token` for more pages. The limit applies to the total number of data points, not per symbol! */
		limit?: number;
		/** The as-of date of the queried stock symbol(s). Format: YYYY-MM-DD. Default: current day. This date is used to identify the underlying entity of the provided symbol(s), so that name changes for this entity can be found. Data for past symbol(s) is returned if the query date range spans the name… */
		asof?: string;
		/** Only `sip` is valid for auctions. */
		feed?: AlpacaStockAuctionFeedInput;
		/** The currency of all prices in ISO 4217 format. Default: USD. */
		currency?: string;
		/** The pagination token from which to continue. The value to pass here is returned in specific requests when more data is available, usually because of a response result limit. */
		page_token?: string;
		/** Sort data in ascending or descending order. */
		sort?: AlpacaSortInput & string;
	};
	'stocks.symbolBars': {
		/** The symbol to query. */
		symbol: string;
		/** The timeframe represented by each bar in aggregation. You can use any of the following values: `[1-59]Min` or `[1-59]T`, e.g. `5Min` or `5T` creates 5-minute aggregations; `[1-23]Hour` or `[1-23]H`, e.g. `12Hour` or `12H` creates 12-hour aggregations; `1Day` or `1D` creates 1-day aggregations;… */
		timeframe: string;
		/** The inclusive start of the interval. Format: RFC-3339 or YYYY-MM-DD. Default: the beginning of the current day, but at least 15 minutes ago if the user doesn't have real-time access for the feed. */
		start?: string;
		/** The inclusive end of the interval. Format: RFC-3339 or YYYY-MM-DD. Default: the current time if the user has a real-time access for the feed, otherwise 15 minutes before the current time. */
		end?: string;
		/** The maximum number of data points to return in the response page. The API may return less, even if there are more available data points in the requested interval. Always check the `next_page_token` for more pages. The limit applies to the total number of data points, not per symbol! */
		limit?: number;
		/** Specifies the adjustments for the bars. Passed as a comma-separated list, e.g. `split,spin-off`. `raw`: no adjustments; `split`: adjust price and volume for forward and reverse stock splits; `dividend`: adjust price for cash dividends; `spin-off`: adjust price for spin-offs; `all`: apply split,… */
		adjustment?: Array<AlpacaStockAdjustmentInput>;
		/** The as-of date of the queried stock symbol(s). Format: YYYY-MM-DD. Default: current day. This date is used to identify the underlying entity of the provided symbol(s), so that name changes for this entity can be found. Data for past symbol(s) is returned if the query date range spans the name… */
		asof?: string;
		/** The source feed of the data. `sip`: all US exchanges; `iex`: Investors EXchange; `boats`: Blue Ocean ATS, overnight US trading data; `otc`: over-the-counter exchanges. */
		feed?: AlpacaStockHistoricalFeedInput;
		/** The currency of all prices in ISO 4217 format. Default: USD. */
		currency?: string;
		/** The pagination token from which to continue. The value to pass here is returned in specific requests when more data is available, usually because of a response result limit. */
		page_token?: string;
		/** Sort data in ascending or descending order. */
		sort?: AlpacaSortInput & string;
	};
	'stocks.symbolLatestBar': {
		/** The symbol to query. */
		symbol: string;
		/** The source feed of the data. `sip`: all US exchanges; `iex`: Investors EXchange; `delayed_sip`: SIP with a 15 minute delay; `boats`: Blue Ocean, overnight US trading data; `overnight`: derived overnight US trading data; `otc`: over-the-counter exchanges. Default: `sip` if the user has the… */
		feed?: AlpacaStockLatestFeedInput;
		/** The currency of all prices in ISO 4217 format. Default: USD. */
		currency?: string;
	};
	'stocks.symbolQuotes': {
		/** The symbol to query. */
		symbol: string;
		/** The inclusive start of the interval. Format: RFC-3339 or YYYY-MM-DD. Default: the beginning of the current day, but at least 15 minutes ago if the user doesn't have real-time access for the feed. */
		start?: string;
		/** The inclusive end of the interval. Format: RFC-3339 or YYYY-MM-DD. Default: the current time if the user has a real-time access for the feed, otherwise 15 minutes before the current time. */
		end?: string;
		/** The maximum number of data points to return in the response page. The API may return less, even if there are more available data points in the requested interval. Always check the `next_page_token` for more pages. The limit applies to the total number of data points, not per symbol! */
		limit?: number;
		/** The as-of date of the queried stock symbol(s). Format: YYYY-MM-DD. Default: current day. This date is used to identify the underlying entity of the provided symbol(s), so that name changes for this entity can be found. Data for past symbol(s) is returned if the query date range spans the name… */
		asof?: string;
		/** The source feed of the data. `sip`: all US exchanges; `iex`: Investors EXchange; `boats`: Blue Ocean ATS, overnight US trading data; `otc`: over-the-counter exchanges. */
		feed?: AlpacaStockHistoricalFeedInput;
		/** The currency of all prices in ISO 4217 format. Default: USD. */
		currency?: string;
		/** The pagination token from which to continue. The value to pass here is returned in specific requests when more data is available, usually because of a response result limit. */
		page_token?: string;
		/** Sort data in ascending or descending order. */
		sort?: AlpacaSortInput & string;
	};
	'stocks.symbolLatestQuote': {
		/** The symbol to query. */
		symbol: string;
		/** The source feed of the data. `sip`: all US exchanges; `iex`: Investors EXchange; `delayed_sip`: SIP with a 15 minute delay; `boats`: Blue Ocean, overnight US trading data; `overnight`: derived overnight US trading data; `otc`: over-the-counter exchanges. Default: `sip` if the user has the… */
		feed?: AlpacaStockLatestFeedInput;
		/** The currency of all prices in ISO 4217 format. Default: USD. */
		currency?: string;
	};
	'stocks.symbolSnapshot': {
		/** The symbol to query. */
		symbol: string;
		/** The source feed of the data. `sip`: all US exchanges; `iex`: Investors EXchange; `delayed_sip`: SIP with a 15 minute delay; `boats`: Blue Ocean, overnight US trading data; `overnight`: derived overnight US trading data; `otc`: over-the-counter exchanges. Default: `sip` if the user has the… */
		feed?: AlpacaStockLatestFeedInput;
		/** The currency of all prices in ISO 4217 format. Default: USD. */
		currency?: string;
	};
	'stocks.symbolTrades': {
		/** The symbol to query. */
		symbol: string;
		/** The inclusive start of the interval. Format: RFC-3339 or YYYY-MM-DD. Default: the beginning of the current day, but at least 15 minutes ago if the user doesn't have real-time access for the feed. */
		start?: string;
		/** The inclusive end of the interval. Format: RFC-3339 or YYYY-MM-DD. Default: the current time if the user has a real-time access for the feed, otherwise 15 minutes before the current time. */
		end?: string;
		/** The maximum number of data points to return in the response page. The API may return less, even if there are more available data points in the requested interval. Always check the `next_page_token` for more pages. The limit applies to the total number of data points, not per symbol! */
		limit?: number;
		/** The as-of date of the queried stock symbol(s). Format: YYYY-MM-DD. Default: current day. This date is used to identify the underlying entity of the provided symbol(s), so that name changes for this entity can be found. Data for past symbol(s) is returned if the query date range spans the name… */
		asof?: string;
		/** The source feed of the data. `sip`: all US exchanges; `iex`: Investors EXchange; `boats`: Blue Ocean ATS, overnight US trading data; `otc`: over-the-counter exchanges. */
		feed?: AlpacaStockHistoricalFeedInput;
		/** The currency of all prices in ISO 4217 format. Default: USD. */
		currency?: string;
		/** The pagination token from which to continue. The value to pass here is returned in specific requests when more data is available, usually because of a response result limit. */
		page_token?: string;
		/** Sort data in ascending or descending order. */
		sort?: AlpacaSortInput & string;
	};
	'stocks.symbolLatestTrade': {
		/** The symbol to query. */
		symbol: string;
		/** The source feed of the data. `sip`: all US exchanges; `iex`: Investors EXchange; `delayed_sip`: SIP with a 15 minute delay; `boats`: Blue Ocean, overnight US trading data; `overnight`: derived overnight US trading data; `otc`: over-the-counter exchanges. Default: `sip` if the user has the… */
		feed?: AlpacaStockLatestFeedInput;
		/** The currency of all prices in ISO 4217 format. Default: USD. */
		currency?: string;
	};
	'stocks.auctions': {
		/** A comma-separated list of stock symbols. */
		symbols: string;
		/** The inclusive start of the interval. Format: RFC-3339 or YYYY-MM-DD. Default: the beginning of the current day, but at least 15 minutes ago if the user doesn't have real-time access for the feed. */
		start?: string;
		/** The inclusive end of the interval. Format: RFC-3339 or YYYY-MM-DD. Default: the current time if the user has a real-time access for the feed, otherwise 15 minutes before the current time. */
		end?: string;
		/** The maximum number of data points to return in the response page. The API may return less, even if there are more available data points in the requested interval. Always check the `next_page_token` for more pages. The limit applies to the total number of data points, not per symbol! */
		limit?: number;
		/** The as-of date of the queried stock symbol(s). Format: YYYY-MM-DD. Default: current day. This date is used to identify the underlying entity of the provided symbol(s), so that name changes for this entity can be found. Data for past symbol(s) is returned if the query date range spans the name… */
		asof?: string;
		/** Only `sip` is valid for auctions. */
		feed?: AlpacaStockAuctionFeedInput;
		/** The currency of all prices in ISO 4217 format. Default: USD. */
		currency?: string;
		/** The pagination token from which to continue. The value to pass here is returned in specific requests when more data is available, usually because of a response result limit. */
		page_token?: string;
		/** Sort data in ascending or descending order. */
		sort?: AlpacaSortInput & string;
	};
	'stocks.bars': {
		/** A comma-separated list of stock symbols. */
		symbols: string;
		/** The timeframe represented by each bar in aggregation. You can use any of the following values: `[1-59]Min` or `[1-59]T`, e.g. `5Min` or `5T` creates 5-minute aggregations; `[1-23]Hour` or `[1-23]H`, e.g. `12Hour` or `12H` creates 12-hour aggregations; `1Day` or `1D` creates 1-day aggregations;… */
		timeframe: string;
		/** The inclusive start of the interval. Format: RFC-3339 or YYYY-MM-DD. Default: the beginning of the current day, but at least 15 minutes ago if the user doesn't have real-time access for the feed. */
		start?: string;
		/** The inclusive end of the interval. Format: RFC-3339 or YYYY-MM-DD. Default: the current time if the user has a real-time access for the feed, otherwise 15 minutes before the current time. */
		end?: string;
		/** The maximum number of data points to return in the response page. The API may return less, even if there are more available data points in the requested interval. Always check the `next_page_token` for more pages. The limit applies to the total number of data points, not per symbol! */
		limit?: number;
		/** Specifies the adjustments for the bars. Passed as a comma-separated list, e.g. `split,spin-off`. `raw`: no adjustments; `split`: adjust price and volume for forward and reverse stock splits; `dividend`: adjust price for cash dividends; `spin-off`: adjust price for spin-offs; `all`: apply split,… */
		adjustment?: Array<AlpacaStockAdjustmentInput>;
		/** The as-of date of the queried stock symbol(s). Format: YYYY-MM-DD. Default: current day. This date is used to identify the underlying entity of the provided symbol(s), so that name changes for this entity can be found. Data for past symbol(s) is returned if the query date range spans the name… */
		asof?: string;
		/** The source feed of the data. `sip`: all US exchanges; `iex`: Investors EXchange; `boats`: Blue Ocean ATS, overnight US trading data; `otc`: over-the-counter exchanges. */
		feed?: AlpacaStockHistoricalFeedInput;
		/** The currency of all prices in ISO 4217 format. Default: USD. */
		currency?: string;
		/** The pagination token from which to continue. The value to pass here is returned in specific requests when more data is available, usually because of a response result limit. */
		page_token?: string;
		/** Sort data in ascending or descending order. */
		sort?: AlpacaSortInput & string;
	};
	'stocks.latestBars': {
		/** A comma-separated list of stock symbols. */
		symbols: string;
		/** The source feed of the data. `sip`: all US exchanges; `iex`: Investors EXchange; `delayed_sip`: SIP with a 15 minute delay; `boats`: Blue Ocean, overnight US trading data; `overnight`: derived overnight US trading data; `otc`: over-the-counter exchanges. Default: `sip` if the user has the… */
		feed?: AlpacaStockLatestFeedInput;
		/** The currency of all prices in ISO 4217 format. Default: USD. */
		currency?: string;
	};
	'stocks.conditions': {
		/** The type of ticks. */
		ticktype: 'trade' | 'quote';
		/** The one character name of the tape. */
		tape: 'A' | 'B' | 'C';
	};
	'stocks.exchanges': Record<string, never>;
	'stocks.quotes': {
		/** A comma-separated list of stock symbols. */
		symbols: string;
		/** The inclusive start of the interval. Format: RFC-3339 or YYYY-MM-DD. Default: the beginning of the current day, but at least 15 minutes ago if the user doesn't have real-time access for the feed. */
		start?: string;
		/** The inclusive end of the interval. Format: RFC-3339 or YYYY-MM-DD. Default: the current time if the user has a real-time access for the feed, otherwise 15 minutes before the current time. */
		end?: string;
		/** The maximum number of data points to return in the response page. The API may return less, even if there are more available data points in the requested interval. Always check the `next_page_token` for more pages. The limit applies to the total number of data points, not per symbol! */
		limit?: number;
		/** The as-of date of the queried stock symbol(s). Format: YYYY-MM-DD. Default: current day. This date is used to identify the underlying entity of the provided symbol(s), so that name changes for this entity can be found. Data for past symbol(s) is returned if the query date range spans the name… */
		asof?: string;
		/** The source feed of the data. `sip`: all US exchanges; `iex`: Investors EXchange; `boats`: Blue Ocean ATS, overnight US trading data; `otc`: over-the-counter exchanges. */
		feed?: AlpacaStockHistoricalFeedInput;
		/** The currency of all prices in ISO 4217 format. Default: USD. */
		currency?: string;
		/** The pagination token from which to continue. The value to pass here is returned in specific requests when more data is available, usually because of a response result limit. */
		page_token?: string;
		/** Sort data in ascending or descending order. */
		sort?: AlpacaSortInput & string;
	};
	'stocks.latestQuotes': {
		/** A comma-separated list of stock symbols. */
		symbols: string;
		/** The source feed of the data. `sip`: all US exchanges; `iex`: Investors EXchange; `delayed_sip`: SIP with a 15 minute delay; `boats`: Blue Ocean, overnight US trading data; `overnight`: derived overnight US trading data; `otc`: over-the-counter exchanges. Default: `sip` if the user has the… */
		feed?: AlpacaStockLatestFeedInput;
		/** The currency of all prices in ISO 4217 format. Default: USD. */
		currency?: string;
	};
	'stocks.snapshots': {
		/** A comma-separated list of stock symbols. */
		symbols: string;
		/** The source feed of the data. `sip`: all US exchanges; `iex`: Investors EXchange; `delayed_sip`: SIP with a 15 minute delay; `boats`: Blue Ocean, overnight US trading data; `overnight`: derived overnight US trading data; `otc`: over-the-counter exchanges. Default: `sip` if the user has the… */
		feed?: AlpacaStockLatestFeedInput;
		/** The currency of all prices in ISO 4217 format. Default: USD. */
		currency?: string;
	};
	'stocks.trades': {
		/** A comma-separated list of stock symbols. */
		symbols: string;
		/** The inclusive start of the interval. Format: RFC-3339 or YYYY-MM-DD. Default: the beginning of the current day, but at least 15 minutes ago if the user doesn't have real-time access for the feed. */
		start?: string;
		/** The inclusive end of the interval. Format: RFC-3339 or YYYY-MM-DD. Default: the current time if the user has a real-time access for the feed, otherwise 15 minutes before the current time. */
		end?: string;
		/** The maximum number of data points to return in the response page. The API may return less, even if there are more available data points in the requested interval. Always check the `next_page_token` for more pages. The limit applies to the total number of data points, not per symbol! */
		limit?: number;
		/** The as-of date of the queried stock symbol(s). Format: YYYY-MM-DD. Default: current day. This date is used to identify the underlying entity of the provided symbol(s), so that name changes for this entity can be found. Data for past symbol(s) is returned if the query date range spans the name… */
		asof?: string;
		/** The source feed of the data. `sip`: all US exchanges; `iex`: Investors EXchange; `boats`: Blue Ocean ATS, overnight US trading data; `otc`: over-the-counter exchanges. */
		feed?: AlpacaStockHistoricalFeedInput;
		/** The currency of all prices in ISO 4217 format. Default: USD. */
		currency?: string;
		/** The pagination token from which to continue. The value to pass here is returned in specific requests when more data is available, usually because of a response result limit. */
		page_token?: string;
		/** Sort data in ascending or descending order. */
		sort?: AlpacaSortInput & string;
	};
	'stocks.latestTrades': {
		/** A comma-separated list of stock symbols. */
		symbols: string;
		/** The source feed of the data. `sip`: all US exchanges; `iex`: Investors EXchange; `delayed_sip`: SIP with a 15 minute delay; `boats`: Blue Ocean, overnight US trading data; `overnight`: derived overnight US trading data; `otc`: over-the-counter exchanges. Default: `sip` if the user has the… */
		feed?: AlpacaStockLatestFeedInput;
		/** The currency of all prices in ISO 4217 format. Default: USD. */
		currency?: string;
	};
	'internationalStocks.bars': {
		/** The source feed of the data. All feeds require a subscription. `euroctp`: EuroCTP, the official EU consolidated tape, covering trades from all EU trading venues; `xetr`: Xetra, the electronic trading venue of the Frankfurt Stock Exchange (Deutsche Börse); `xhkg`: Hong Kong Stock Exchange (HKEX);… */
		feed: AlpacaStockV3HistoricalFeedInput;
		/** A comma-separated list of symbols with a limit of 1000. Each symbol must be in `TICKER:MIC` format, where MIC is the ISO 10383 defined code of the symbol's primary market. The market must be one the feed covers, e.g. `XETR` on `xetr`; `euroctp` accepts any market. */
		symbols: string;
		/** The timeframe represented by each bar in aggregation. You can use any of the following values: `[1-59]Min` or `[1-59]T`, e.g. `5Min` or `5T` creates 5-minute aggregations; `[1-23]Hour` or `[1-23]H`, e.g. `12Hour` or `12H` creates 12-hour aggregations; `1Day` or `1D` creates 1-day aggregations;… */
		timeframe: string;
		/** The inclusive start of the interval. Format: RFC-3339 or YYYY-MM-DD. A date means the start of that day in the market's time zone. */
		start: string;
		/** The inclusive end of the interval. A data point is returned when `start <= t <= end`. Format: RFC-3339 or YYYY-MM-DD. A date means the end of that day in the market's time zone. Defaults to the current time if not specified. */
		end?: string;
		/** Sort the data points of each symbol by timestamp in ascending or descending order. */
		sort?: AlpacaSortInput & string;
		/** The maximum number of data points to return in the response page. The page_size applies to the total number of data points across all symbols, not per symbol. The API may return fewer, even if more data points exist in the requested interval. Always check `next_page_token` for more pages. */
		page_size?: number;
		/** The pagination token from which to continue. The value to pass here is returned in specific requests when more data is available, usually because of a response result limit. */
		page_token?: string;
	};
	'internationalStocks.latestBars': {
		/** The source feed of the data. All feeds require a subscription. `delayed_xlon`: London Stock Exchange (LSE) with a 15 minute delay; `euroctp`: EuroCTP, the official EU consolidated tape, covering trades from all EU trading venues; `xetr`: Xetra, the electronic trading venue of the Frankfurt Stock… */
		feed: AlpacaStockV3LatestFeedInput;
		/** A comma-separated list of symbols with a limit of 1000. Each symbol must be in `TICKER:MIC` format, where MIC is the ISO 10383 defined code of the symbol's primary market. The market must be one the feed covers, e.g. `XETR` on `xetr`; `euroctp` accepts any market. */
		symbols: string;
	};
	'internationalStocks.latestQuotes': {
		/** The source feed of the data. All feeds require a subscription. `delayed_xlon`: London Stock Exchange (LSE) with a 15 minute delay; `euroctp`: EuroCTP, the official EU consolidated tape, covering trades from all EU trading venues; `xetr`: Xetra, the electronic trading venue of the Frankfurt Stock… */
		feed: AlpacaStockV3LatestFeedInput;
		/** A comma-separated list of symbols with a limit of 1000. Each symbol must be in `TICKER:MIC` format, where MIC is the ISO 10383 defined code of the symbol's primary market. The market must be one the feed covers, e.g. `XETR` on `xetr`; `euroctp` accepts any market. */
		symbols: string;
	};
	'internationalStocks.latestTrades': {
		/** The source feed of the data. All feeds require a subscription. `delayed_xlon`: London Stock Exchange (LSE) with a 15 minute delay; `euroctp`: EuroCTP, the official EU consolidated tape, covering trades from all EU trading venues; `xetr`: Xetra, the electronic trading venue of the Frankfurt Stock… */
		feed: AlpacaStockV3LatestFeedInput;
		/** A comma-separated list of symbols with a limit of 1000. Each symbol must be in `TICKER:MIC` format, where MIC is the ISO 10383 defined code of the symbol's primary market. The market must be one the feed covers, e.g. `XETR` on `xetr`; `euroctp` accepts any market. */
		symbols: string;
	};
	'internationalStocks.quotes': {
		/** The source feed of the data. All feeds require a subscription. `euroctp`: EuroCTP, the official EU consolidated tape, covering trades from all EU trading venues; `xetr`: Xetra, the electronic trading venue of the Frankfurt Stock Exchange (Deutsche Börse); `xhkg`: Hong Kong Stock Exchange (HKEX);… */
		feed: AlpacaStockV3HistoricalFeedInput;
		/** A comma-separated list of symbols with a limit of 1000. Each symbol must be in `TICKER:MIC` format, where MIC is the ISO 10383 defined code of the symbol's primary market. The market must be one the feed covers, e.g. `XETR` on `xetr`; `euroctp` accepts any market. */
		symbols: string;
		/** The inclusive start of the interval. Format: RFC-3339 or YYYY-MM-DD. A date means the start of that day in the market's time zone. */
		start: string;
		/** The inclusive end of the interval. A data point is returned when `start <= t <= end`. Format: RFC-3339 or YYYY-MM-DD. A date means the end of that day in the market's time zone. Defaults to the current time if not specified. */
		end?: string;
		/** Sort the data points of each symbol by timestamp in ascending or descending order. */
		sort?: AlpacaSortInput & string;
		/** The maximum number of data points to return in the response page. The page_size applies to the total number of data points across all symbols, not per symbol. The API may return fewer, even if more data points exist in the requested interval. Always check `next_page_token` for more pages. */
		page_size?: number;
		/** The pagination token from which to continue. The value to pass here is returned in specific requests when more data is available, usually because of a response result limit. */
		page_token?: string;
	};
	'internationalStocks.snapshots': {
		/** The source feed of the data. All feeds require a subscription. `delayed_xlon`: London Stock Exchange (LSE) with a 15 minute delay; `euroctp`: EuroCTP, the official EU consolidated tape, covering trades from all EU trading venues; `xetr`: Xetra, the electronic trading venue of the Frankfurt Stock… */
		feed: AlpacaStockV3LatestFeedInput;
		/** A comma-separated list of symbols with a limit of 1000. Each symbol must be in `TICKER:MIC` format, where MIC is the ISO 10383 defined code of the symbol's primary market. The market must be one the feed covers, e.g. `XETR` on `xetr`; `euroctp` accepts any market. */
		symbols: string;
	};
	'internationalStocks.trades': {
		/** The source feed of the data. All feeds require a subscription. `euroctp`: EuroCTP, the official EU consolidated tape, covering trades from all EU trading venues; `xetr`: Xetra, the electronic trading venue of the Frankfurt Stock Exchange (Deutsche Börse); `xhkg`: Hong Kong Stock Exchange (HKEX);… */
		feed: AlpacaStockV3HistoricalFeedInput;
		/** A comma-separated list of symbols with a limit of 1000. Each symbol must be in `TICKER:MIC` format, where MIC is the ISO 10383 defined code of the symbol's primary market. The market must be one the feed covers, e.g. `XETR` on `xetr`; `euroctp` accepts any market. */
		symbols: string;
		/** The inclusive start of the interval. Format: RFC-3339 or YYYY-MM-DD. A date means the start of that day in the market's time zone. */
		start: string;
		/** The inclusive end of the interval. A data point is returned when `start <= t <= end`. Format: RFC-3339 or YYYY-MM-DD. A date means the end of that day in the market's time zone. Defaults to the current time if not specified. */
		end?: string;
		/** Sort the data points of each symbol by timestamp in ascending or descending order. */
		sort?: AlpacaSortInput & string;
		/** The maximum number of data points to return in the response page. The page_size applies to the total number of data points across all symbols, not per symbol. The API may return fewer, even if more data points exist in the requested interval. Always check `next_page_token` for more pages. */
		page_size?: number;
		/** The pagination token from which to continue. The value to pass here is returned in specific requests when more data is available, usually because of a response result limit. */
		page_token?: string;
	};
};

export type AlpacaOperationOutputs = {
	'locates.list': AlpacaOrNoData<AlpacaListLocatesResponse>;
	'locates.create': AlpacaOrNoData<AlpacaLocate> | AlpacaLandedWrite;
	'locates.get': AlpacaOrNoData<AlpacaLocate>;
	'locates.listQuotes': AlpacaOrNoData<AlpacaListLocateQuotesResponse>;
	'account.get': AlpacaOrNoData<AlpacaAccount>;
	'accountActivities.list': AlpacaOrNoData<
		Array<AlpacaTradingActivities | AlpacaNonTradeActivities>
	>;
	'accountActivities.listByType': AlpacaOrNoData<
		Array<AlpacaTradingActivities | AlpacaNonTradeActivities>
	>;
	'accountConfigurations.get': AlpacaOrNoData<AlpacaAccountConfigurations>;
	'accountConfigurations.update':
		| AlpacaOrNoData<AlpacaAccountConfigurations>
		| AlpacaLandedWrite;
	'portfolioHistory.get': AlpacaOrNoData<AlpacaPortfolioHistory>;
	'assets.list': AlpacaOrNoData<Array<AlpacaAssets>>;
	'assets.get': AlpacaOrNoData<AlpacaAssets>;
	'calendar.listUs': AlpacaOrNoData<AlpacaLegacyPublicCalendarResp>;
	'clock.getUs': AlpacaOrNoData<AlpacaLegacyClock>;
	'optionContracts.list': AlpacaOrNoData<AlpacaOptionContractsResponse>;
	'optionContracts.get': AlpacaOrNoData<AlpacaOptionContract>;
	'orders.list': AlpacaOrNoData<Array<AlpacaOrder>>;
	'orders.create': AlpacaOrNoData<AlpacaOrder> | AlpacaLandedWrite;
	'orders.cancelAll':
		| AlpacaOrNoData<Array<AlpacaCanceledOrderResponse>>
		| AlpacaLandedWrite;
	'orders.get': AlpacaOrNoData<AlpacaOrder>;
	'orders.replace': AlpacaOrNoData<AlpacaOrder> | AlpacaLandedWrite;
	'orders.cancel':
		| {
				/** Alpaca accepted the call; it answered with no body. */
				success: true;
		  }
		| AlpacaLandedWrite;
	'orders.getByClientOrderId': AlpacaOrNoData<AlpacaOrder>;
	'positions.list': AlpacaOrNoData<Array<AlpacaPosition>>;
	'positions.closeAll':
		| AlpacaOrNoData<Array<AlpacaPositionClosedResponse>>
		| AlpacaLandedWrite;
	'positions.get': AlpacaOrNoData<AlpacaPosition>;
	'positions.close': AlpacaOrNoData<AlpacaOrder> | AlpacaLandedWrite;
	'positions.doNotExercise':
		| {
				/** Alpaca accepted the call; it answered with no body. */
				success: true;
		  }
		| AlpacaLandedWrite;
	'positions.exercise':
		| {
				/** Alpaca accepted the call; it answered with no body. */
				success: true;
		  }
		| AlpacaLandedWrite;
	'tokenization.mint':
		| AlpacaOrNoData<AlpacaTokenizationMintResponse>
		| AlpacaLandedWrite;
	'tokenization.listRequests': AlpacaOrNoData<Array<AlpacaTokenizationRequest>>;
	'tokenization.getRequest': AlpacaOrNoData<AlpacaTokenizationRequest>;
	'tokenization.getRequestByClientRequestId': AlpacaOrNoData<AlpacaTokenizationRequest>;
	'wallets.list': AlpacaOrNoData<AlpacaCryptoWallet>;
	'wallets.estimateTransferFee': AlpacaOrNoData<AlpacaWalletFeeEstimateResponse>;
	'walletTransfers.list': AlpacaOrNoData<AlpacaCryptoTransfer>;
	'walletTransfers.get': AlpacaOrNoData<AlpacaCryptoTransfer>;
	'wallets.searchVasps': AlpacaOrNoData<AlpacaSearchVASPsResponse>;
	'whitelistedAddresses.list': AlpacaOrNoData<AlpacaWhitelistedAddress>;
	'whitelistedAddresses.create':
		| AlpacaOrNoData<AlpacaWhitelistedAddress>
		| AlpacaLandedWrite;
	'whitelistedAddresses.delete':
		| {
				/** Alpaca accepted the call; it answered with no body. */
				success: true;
		  }
		| AlpacaLandedWrite;
	'whitelistedAddresses.updateTravelRule':
		| {
				/** Alpaca accepted the call; it answered with no body. */
				success: true;
		  }
		| AlpacaLandedWrite;
	'watchlists.list': AlpacaOrNoData<Array<AlpacaWatchlistWithoutAsset>>;
	'watchlists.create': AlpacaOrNoData<AlpacaWatchlist> | AlpacaLandedWrite;
	'watchlists.get': AlpacaOrNoData<AlpacaWatchlist>;
	'watchlists.addAsset': AlpacaOrNoData<AlpacaWatchlist> | AlpacaLandedWrite;
	'watchlists.update': AlpacaOrNoData<AlpacaWatchlist> | AlpacaLandedWrite;
	'watchlists.delete':
		| {
				/** Alpaca accepted the call; it answered with no body. */
				success: true;
		  }
		| AlpacaLandedWrite;
	'watchlists.removeAsset': AlpacaOrNoData<AlpacaWatchlist> | AlpacaLandedWrite;
	'watchlists.getByName': AlpacaOrNoData<AlpacaWatchlist>;
	'watchlists.addAssetByName':
		| AlpacaOrNoData<AlpacaWatchlist>
		| AlpacaLandedWrite;
	'watchlists.updateByName':
		| AlpacaOrNoData<AlpacaWatchlist>
		| AlpacaLandedWrite;
	'watchlists.deleteByName':
		| {
				/** Alpaca accepted the call; it answered with no body. */
				success: true;
		  }
		| AlpacaLandedWrite;
	'calendar.list': AlpacaOrNoData<AlpacaPublicCalendarResp>;
	'clock.list': AlpacaOrNoData<AlpacaClockResp>;
	'fixedIncome.latestPrices': AlpacaOrNoData<AlpacaFixedIncomeLatestPricesResp>;
	'fixedIncome.latestQuotes': AlpacaOrNoData<AlpacaFixedIncomeLatestQuotesResp>;
	'logos.get': FileOutput;
	'news.list': AlpacaOrNoData<AlpacaNewsResp>;
	'options.bars': AlpacaOrNoData<AlpacaOptionBarsResp>;
	'options.conditions': AlpacaOrNoData<AlpacaOptionConditions>;
	'options.exchanges': AlpacaOrNoData<AlpacaOptionExchanges>;
	'options.latestQuotes': AlpacaOrNoData<AlpacaOptionLatestQuotesResp>;
	'options.snapshots': AlpacaOrNoData<AlpacaOptionSnapshotsResp>;
	'options.chain': AlpacaOrNoData<AlpacaOptionSnapshotsResp>;
	'options.trades': AlpacaOrNoData<AlpacaOptionTradesResp>;
	'options.latestTrades': AlpacaOrNoData<AlpacaOptionLatestTradesResp>;
	'screener.movers': AlpacaOrNoData<AlpacaMoversResp>;
	'screener.mostActives': AlpacaOrNoData<AlpacaMostActivesResp>;
	'crypto.bars': AlpacaOrNoData<AlpacaCryptoBarsResp>;
	'crypto.latestBars': AlpacaOrNoData<AlpacaCryptoLatestBarsResp>;
	'crypto.latestOrderbooks': AlpacaOrNoData<AlpacaCryptoLatestOrderbooksResp>;
	'crypto.latestQuotes': AlpacaOrNoData<AlpacaCryptoLatestQuotesResp>;
	'crypto.latestTrades': AlpacaOrNoData<AlpacaCryptoLatestTradesResp>;
	'crypto.quotes': AlpacaOrNoData<AlpacaCryptoQuotesResp>;
	'crypto.snapshots': AlpacaOrNoData<AlpacaCryptoSnapshotsResp>;
	'crypto.trades': AlpacaOrNoData<AlpacaCryptoTradesResp>;
	'corporateActions.list': AlpacaOrNoData<AlpacaCorporateActionsResp>;
	'eventContracts.bars': AlpacaOrNoData<AlpacaEventContractBarsResp>;
	'eventContracts.listCategories': AlpacaOrNoData<AlpacaEventContractCategories>;
	'eventContracts.listContracts': AlpacaOrNoData<AlpacaEventContractContractsPage>;
	'eventContracts.listEvents': AlpacaOrNoData<AlpacaEventContractEventsPage>;
	'eventContracts.latestBars': AlpacaOrNoData<AlpacaEventContractLatestBarsResp>;
	'eventContracts.latestQuotes': AlpacaOrNoData<AlpacaEventContractLatestQuotesResp>;
	'eventContracts.latestTrades': AlpacaOrNoData<AlpacaEventContractLatestTradesResp>;
	'eventContracts.quotes': AlpacaOrNoData<AlpacaEventContractQuotesResp>;
	'eventContracts.listSeries': AlpacaOrNoData<AlpacaEventContractSeriesPage>;
	'eventContracts.snapshots': AlpacaOrNoData<AlpacaEventContractSnapshotsResp>;
	'eventContracts.trades': AlpacaOrNoData<AlpacaEventContractTradesResp>;
	'stocks.symbolAuctions': AlpacaOrNoData<AlpacaStockAuctionsRespSingle>;
	'stocks.symbolBars': AlpacaOrNoData<AlpacaStockBarsRespSingle>;
	'stocks.symbolLatestBar': AlpacaOrNoData<AlpacaStockLatestBarsRespSingle>;
	'stocks.symbolQuotes': AlpacaOrNoData<AlpacaStockQuotesRespSingle>;
	'stocks.symbolLatestQuote': AlpacaOrNoData<AlpacaStockLatestQuotesRespSingle>;
	'stocks.symbolSnapshot': AlpacaOrNoData<AlpacaStockSnapshotsRespSingle>;
	'stocks.symbolTrades': AlpacaOrNoData<AlpacaStockTradesRespSingle>;
	'stocks.symbolLatestTrade': AlpacaOrNoData<AlpacaStockLatestTradesRespSingle>;
	'stocks.auctions': AlpacaOrNoData<AlpacaStockAuctionsResp>;
	'stocks.bars': AlpacaOrNoData<AlpacaStockBarsResp>;
	'stocks.latestBars': AlpacaOrNoData<AlpacaStockLatestBarsResp>;
	'stocks.conditions': AlpacaOrNoData<AlpacaStockConditions>;
	'stocks.exchanges': AlpacaOrNoData<AlpacaStockExchanges>;
	'stocks.quotes': AlpacaOrNoData<AlpacaStockQuotesResp>;
	'stocks.latestQuotes': AlpacaOrNoData<AlpacaStockLatestQuotesResp>;
	'stocks.snapshots': AlpacaOrNoData<AlpacaStockSnapshotsResp>;
	'stocks.trades': AlpacaOrNoData<AlpacaStockTradesResp>;
	'stocks.latestTrades': AlpacaOrNoData<AlpacaStockLatestTradesResp>;
	'internationalStocks.bars': AlpacaOrNoData<AlpacaStockV3BarsResp>;
	'internationalStocks.latestBars': AlpacaOrNoData<AlpacaStockV3LatestBarsResp>;
	'internationalStocks.latestQuotes': AlpacaOrNoData<AlpacaStockV3LatestQuotesResp>;
	'internationalStocks.latestTrades': AlpacaOrNoData<AlpacaStockV3LatestTradesResp>;
	'internationalStocks.quotes': AlpacaOrNoData<AlpacaStockV3QuotesResp>;
	'internationalStocks.snapshots': AlpacaOrNoData<AlpacaStockV3SnapshotsResp>;
	'internationalStocks.trades': AlpacaOrNoData<AlpacaStockV3TradesResp>;
};
