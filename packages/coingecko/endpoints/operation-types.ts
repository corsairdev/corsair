// Generated from CoinGecko's OpenAPI spec (https://docs.coingecko.com/openapi-specs/demo-api.json,
// fetched 2026-12-07); coingecko-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

export type CoinGeckoJsonValue =
	| null
	| boolean
	| number
	| string
	| CoinGeckoJsonValue[]
	| { [key: string]: CoinGeckoJsonValue | undefined };

export const COINGECKO_OPERATION_IDS = [
	'categories.list',
	'categories.markets',
	'coins.get',
	'coins.history',
	'coins.list',
	'coins.marketChart',
	'coins.marketChartRange',
	'coins.markets',
	'coins.ohlc',
	'coins.tickers',
	'contracts.get',
	'contracts.marketChart',
	'contracts.marketChartRange',
	'derivatives.exchangeIds',
	'derivatives.exchanges',
	'derivatives.getExchange',
	'derivatives.tickers',
	'derivatives.underlyings',
	'exchanges.get',
	'exchanges.ids',
	'exchanges.list',
	'exchanges.tickers',
	'exchanges.volumeChart',
	'markets.defi',
	'markets.exchangeRates',
	'markets.global',
	'nfts.byContract',
	'nfts.get',
	'nfts.list',
	'onchain.dexes',
	'onchain.getPool',
	'onchain.getPools',
	'onchain.getToken',
	'onchain.getTokens',
	'onchain.networks',
	'onchain.newNetworkPools',
	'onchain.newPools',
	'onchain.ohlcv',
	'onchain.poolTokenInfo',
	'onchain.recentTokenUpdates',
	'onchain.searchPools',
	'onchain.tokenInfo',
	'onchain.tokenPools',
	'onchain.tokenPrices',
	'onchain.topDexPools',
	'onchain.topNetworkPools',
	'onchain.trades',
	'onchain.trendingNetworkPools',
	'onchain.trendingPools',
	'platforms.list',
	'platforms.tokenList',
	'prices.currencies',
	'prices.simple',
	'prices.tokens',
	'realWorldAssets.get',
	'realWorldAssets.getIssuer',
	'realWorldAssets.issuers',
	'realWorldAssets.list',
	'realWorldAssets.markets',
	'search.all',
	'search.trending',
	'server.ping',
	'treasury.entities',
	'treasury.get',
	'treasury.holders',
	'treasury.holdingChart',
	'treasury.transactions',
] as const;

export type CoinGeckoOperationId = (typeof COINGECKO_OPERATION_IDS)[number];

export type CoinGeckoAssetPlatforms = Array<{
	/** Asset platform ID */
	id?: string | null;
	/** Chainlist's chain ID */
	chain_identifier?: number | null;
	/** Chain name */
	name?: string | null;
	/** Chain shortname */
	shortname?: string | null;
	/** Chain native coin ID */
	native_coin_id?: string | null;
	/** Asset platform image URLs */
	image?: {
		/** Thumbnail image URL */
		thumb?: string | null;
		/** Small image URL */
		small?: string | null;
		/** Large image URL */
		large?: string | null;
	} | null;
}>;

export type CoinGeckoCategories = Array<{
	/** Category ID */
	id?: string | null;
	/** Category name */
	name?: string | null;
	/** Category market cap */
	market_cap?: number | null;
	/** Category market cap change in 24 hours */
	market_cap_change_24h?: number | null;
	/** Category description */
	content?: string | null;
	/** IDs of top 3 coins in the category */
	top_3_coins_id?: Array<string> | null;
	/** Image URLs of top 3 coins in the category */
	top_3_coins?: Array<string> | null;
	/** Category trading volume in 24 hours */
	volume_24h?: number | null;
	/** Category last updated timestamp */
	updated_at?: string | null;
}>;

export type CoinGeckoCategoriesList = Array<{
	/** Category ID */
	category_id?: string | null;
	/** Category name */
	name?: string | null;
}>;

export type CoinGeckoCoinsContractAddress = {
	/** Coin ID */
	id?: string | null;
	/** Coin symbol */
	symbol?: string | null;
	/** Coin name */
	name?: string | null;
	/** Coin web slug */
	web_slug?: string | null;
	/** Coin asset platform ID */
	asset_platform_id?: string | null;
	/** Coin asset platform and contract address */
	platforms?: Record<string, string> | null;
	/** Detailed coin asset platform and contract address */
	detail_platforms?: Record<
		string,
		{
			/** Token decimal place */
			decimal_place?: number | null;
			/** Token contract address */
			contract_address?: string | null;
			/** GeckoTerminal URL */
			geckoterminal_url?: string | null;
		}
	> | null;
	/** Blockchain block time in minutes */
	block_time_in_minutes?: number | null;
	/** Blockchain hashing algorithm */
	hashing_algorithm?: string | null;
	/** Coin categories */
	categories?: Array<string> | null;
	/** Preview listing coin */
	preview_listing?: boolean | null;
	/** Public notice */
	public_notice?: string | null;
	/** Additional notices */
	additional_notices?: Array<string> | null;
	/** Whether detailed supply breakdown data is available via /coins/supply_breakdown */
	has_supply_breakdown?: boolean | null;
	/** Coin name localization */
	localization?: Record<string, string> | null;
	/** Coin description */
	description?: Record<string, string> | null;
	/** Links */
	links?: {
		/** Website URL */
		homepage?: Array<string> | null;
		/** Whitepaper URL */
		whitepaper?: string | null;
		/** Block explorer URL */
		blockchain_site?: Array<string> | null;
		/** Official forum URL */
		official_forum_url?: Array<string> | null;
		/** Chat URL */
		chat_url?: Array<string> | null;
		/** Announcement URL */
		announcement_url?: Array<string> | null;
		/** Snapshot URL */
		snapshot_url?: string | null;
		/** Twitter handle */
		twitter_screen_name?: string | null;
		/** Facebook username */
		facebook_username?: string | null;
		/** Bitcointalk thread identifier */
		bitcointalk_thread_identifier?: number | null;
		/** Telegram channel identifier */
		telegram_channel_identifier?: string | null;
		/** Subreddit URL */
		subreddit_url?: string | null;
		/** Repository URL */
		repos_url?: {
			/** GitHub repository URL */
			github?: Array<string> | null;
			/** Bitbucket repository URL */
			bitbucket?: Array<string> | null;
		} | null;
	} | null;
	/** Coin image URL */
	image?: {
		thumb?: string | null;
		small?: string | null;
		large?: string | null;
	} | null;
	/** Country of origin */
	country_origin?: string | null;
	/** Genesis date */
	genesis_date?: string | null;
	/** Coin contract address */
	contract_address?: string | null;
	/** Sentiment votes up percentage */
	sentiment_votes_up_percentage?: number | null;
	/** Sentiment votes down percentage */
	sentiment_votes_down_percentage?: number | null;
	/** Number of users watching this coin in portfolio */
	watchlist_portfolio_users?: number | null;
	/** Market cap rank */
	market_cap_rank?: number | null;
	/** Market cap rank including rehypothecated tokens */
	market_cap_rank_with_rehypothecated?: number | null;
	/** Market data */
	market_data?: {
		/** Current price in target currency */
		current_price?: Record<string, number> | null;
		/** Total value locked */
		total_value_locked?: number | null;
		/** Market cap to TVL ratio */
		mcap_to_tvl_ratio?: number | null;
		/** FDV to TVL ratio */
		fdv_to_tvl_ratio?: number | null;
		/** Return on investment */
		roi?: {
			/** ROI multiplier */
			times?: number | null;
			/** ROI currency */
			currency?: string | null;
			/** ROI percentage */
			percentage?: number | null;
		} | null;
		/** All-time high in target currency */
		ath?: Record<string, number> | null;
		/** All-time high change percentage */
		ath_change_percentage?: Record<string, number> | null;
		/** All-time high date */
		ath_date?: Record<string, string> | null;
		/** All-time low in target currency */
		atl?: Record<string, number> | null;
		/** All-time low change percentage */
		atl_change_percentage?: Record<string, number> | null;
		/** All-time low date */
		atl_date?: Record<string, string> | null;
		/** Market cap in target currency */
		market_cap?: Record<string, number> | null;
		/** Fully diluted valuation in target currency */
		fully_diluted_valuation?: Record<string, number> | null;
		/** Market cap to FDV ratio */
		market_cap_fdv_ratio?: number | null;
		/** Market cap rank */
		market_cap_rank?: number | null;
		/** Outstanding token value in USD */
		outstanding_token_value_usd?: number | null;
		/** Market cap rank including rehypothecated tokens */
		market_cap_rank_with_rehypothecated?: number | null;
		/** Total trading volume in target currency */
		total_volume?: Record<string, number> | null;
		/** 24h price high in target currency */
		high_24h?: Record<string, number> | null;
		/** 24h price low in target currency */
		low_24h?: Record<string, number> | null;
		/** 24h price change in target currency */
		price_change_24h?: number | null;
		/** 24h price change percentage */
		price_change_percentage_24h?: number | null;
		/** 7d price change percentage */
		price_change_percentage_7d?: number | null;
		/** 14d price change percentage */
		price_change_percentage_14d?: number | null;
		/** 30d price change percentage */
		price_change_percentage_30d?: number | null;
		/** 60d price change percentage */
		price_change_percentage_60d?: number | null;
		/** 200d price change percentage */
		price_change_percentage_200d?: number | null;
		/** 1y price change percentage */
		price_change_percentage_1y?: number | null;
		/** 24h market cap change in target currency */
		market_cap_change_24h?: number | null;
		/** 24h market cap change percentage */
		market_cap_change_percentage_24h?: number | null;
		/** 24h price change in target currency */
		price_change_24h_in_currency?: Record<string, number> | null;
		/** 1h price change percentage per currency */
		price_change_percentage_1h_in_currency?: Record<string, number> | null;
		/** 24h price change percentage per currency */
		price_change_percentage_24h_in_currency?: Record<string, number> | null;
		/** 7d price change percentage per currency */
		price_change_percentage_7d_in_currency?: Record<string, number> | null;
		/** 14d price change percentage per currency */
		price_change_percentage_14d_in_currency?: Record<string, number> | null;
		/** 30d price change percentage per currency */
		price_change_percentage_30d_in_currency?: Record<string, number> | null;
		/** 60d price change percentage per currency */
		price_change_percentage_60d_in_currency?: Record<string, number> | null;
		/** 200d price change percentage per currency */
		price_change_percentage_200d_in_currency?: Record<string, number> | null;
		/** 1y price change percentage per currency */
		price_change_percentage_1y_in_currency?: Record<string, number> | null;
		/** 24h market cap change in target currency */
		market_cap_change_24h_in_currency?: Record<string, number> | null;
		/** 24h market cap change percentage per currency */
		market_cap_change_percentage_24h_in_currency?: Record<
			string,
			number
		> | null;
		/** Total supply */
		total_supply?: number | null;
		/** Max supply */
		max_supply?: number | null;
		/** Max supply infinite */
		max_supply_infinite?: boolean | null;
		/** Circulating supply */
		circulating_supply?: number | null;
		/** Tokens outstanding in the market */
		outstanding_supply?: number | null;
		/** Market data last updated timestamp */
		last_updated?: string | null;
		/** Sparkline 7-day price data */
		sparkline_7d?: Array<number> | null;
	} | null;
	/** Status updates */
	status_updates?: Array<{
		/** Status update description */
		description?: string | null;
		/** Status update category */
		category?: string | null;
		/** Status update creation time */
		created_at?: string | null;
		/** Status update user */
		user?: string | null;
		/** Status update user title */
		user_title?: string | null;
	}> | null;
	/** Last updated timestamp */
	last_updated?: string | null;
	/** Tickers */
	tickers?: Array<{
		/** Ticker base currency */
		base?: string | null;
		/** Ticker target currency */
		target?: string | null;
		/** Ticker exchange */
		market?: {
			/** Exchange name */
			name?: string | null;
			/** Exchange identifier */
			identifier?: string | null;
			/** Exchange trading incentive */
			has_trading_incentive?: boolean | null;
		} | null;
		/** Ticker last price */
		last?: number | null;
		/** Ticker volume */
		volume?: number | null;
		/** Ticker converted last price */
		converted_last?: {
			btc?: number | null;
			eth?: number | null;
			usd?: number | null;
		} | null;
		/** Ticker converted volume */
		converted_volume?: {
			btc?: number | null;
			eth?: number | null;
			usd?: number | null;
		} | null;
		/** Ticker trust score */
		trust_score?: string | null;
		/** Ticker bid-ask spread percentage */
		bid_ask_spread_percentage?: number | null;
		/** Ticker timestamp */
		timestamp?: string | null;
		/** Ticker last traded timestamp */
		last_traded_at?: string | null;
		/** Ticker last fetch timestamp */
		last_fetch_at?: string | null;
		/** Ticker anomaly */
		is_anomaly?: boolean | null;
		/** Ticker stale */
		is_stale?: boolean | null;
		/** Ticker trade URL */
		trade_url?: string | null;
		/** Ticker token info URL */
		token_info_url?: string | null;
		/** Ticker base currency coin ID */
		coin_id?: string | null;
		/** Ticker target currency coin ID */
		target_coin_id?: string | null;
		/** Market cap in USD */
		coin_mcap_usd?: number | null;
	}> | null;
};

export type CoinGeckoCoinsID = {
	/** Coin ID */
	id?: string | null;
	/** Coin symbol */
	symbol?: string | null;
	/** Coin name */
	name?: string | null;
	/** Coin web slug */
	web_slug?: string | null;
	/** Coin asset platform ID */
	asset_platform_id?: string | null;
	/** Coin asset platform and contract address */
	platforms?: Record<string, string> | null;
	/** Detailed coin asset platform and contract address */
	detail_platforms?: Record<
		string,
		{
			/** Token decimal place */
			decimal_place?: number | null;
			/** Token contract address */
			contract_address?: string | null;
		}
	> | null;
	/** Blockchain block time in minutes */
	block_time_in_minutes?: number | null;
	/** Blockchain hashing algorithm */
	hashing_algorithm?: string | null;
	/** Coin categories */
	categories?: Array<string> | null;
	/** Detailed coin categories */
	categories_details?: Array<{
		/** Category ID */
		id?: string | null;
		/** Category name */
		name?: string | null;
	}> | null;
	/** Preview listing coin */
	preview_listing?: boolean | null;
	/** Public notice */
	public_notice?: string | null;
	/** Additional notices */
	additional_notices?: Array<string> | null;
	/** Whether detailed supply breakdown data is available via /coins/supply_breakdown */
	has_supply_breakdown?: boolean | null;
	/** Coin name localization */
	localization?: Record<string, string> | null;
	/** Coin description */
	description?: Record<string, string> | null;
	/** Links */
	links?: {
		/** Website URL */
		homepage?: Array<string> | null;
		/** Whitepaper URL */
		whitepaper?: string | null;
		/** Block explorer URL */
		blockchain_site?: Array<string> | null;
		/** Official forum URL */
		official_forum_url?: Array<string> | null;
		/** Chat URL */
		chat_url?: Array<string> | null;
		/** Announcement URL */
		announcement_url?: Array<string> | null;
		/** Snapshot URL */
		snapshot_url?: string | null;
		/** Twitter handle */
		twitter_screen_name?: string | null;
		/** Facebook username */
		facebook_username?: string | null;
		/** Bitcointalk thread identifier */
		bitcointalk_thread_identifier?: number | null;
		/** Telegram channel identifier */
		telegram_channel_identifier?: string | null;
		/** Subreddit URL */
		subreddit_url?: string | null;
		/** Repository URL */
		repos_url?: {
			/** GitHub repository URL */
			github?: Array<string> | null;
			/** Bitbucket repository URL */
			bitbucket?: Array<string> | null;
		} | null;
	} | null;
	/** Coin image URL */
	image?: {
		thumb?: string | null;
		small?: string | null;
		large?: string | null;
	} | null;
	/** Country of origin */
	country_origin?: string | null;
	/** Genesis date */
	genesis_date?: string | null;
	/** Sentiment votes up percentage */
	sentiment_votes_up_percentage?: number | null;
	/** Sentiment votes down percentage */
	sentiment_votes_down_percentage?: number | null;
	/** ICO data */
	ico_data?: {
		/** ICO start date */
		ico_start_date?: string | null;
		/** ICO end date */
		ico_end_date?: string | null;
		/** Short description */
		short_desc?: string | null;
		/** Detailed description */
		description?: string | null;
		/** ICO related links */
		links?: Record<string, string> | null;
		/** Softcap currency */
		softcap_currency?: string | null;
		/** Hardcap currency */
		hardcap_currency?: string | null;
		/** Total raised currency */
		total_raised_currency?: string | null;
		/** Softcap amount */
		softcap_amount?: number | null;
		/** Hardcap amount */
		hardcap_amount?: number | null;
		/** Total raised amount */
		total_raised?: number | null;
		/** Quote pre-sale currency */
		quote_pre_sale_currency?: string | null;
		/** Base pre-sale amount */
		base_pre_sale_amount?: number | null;
		/** Quote pre-sale amount */
		quote_pre_sale_amount?: number | null;
		/** Quote public sale currency */
		quote_public_sale_currency?: string | null;
		/** Base public sale amount */
		base_public_sale_amount?: number | null;
		/** Quote public sale amount */
		quote_public_sale_amount?: number | null;
		/** Accepting currencies */
		accepting_currencies?: string | null;
		/** Country of origin */
		country_origin?: string | null;
		/** Pre-sale start date */
		pre_sale_start_date?: string | null;
		/** Pre-sale end date */
		pre_sale_end_date?: string | null;
		/** Whitelist URL */
		whitelist_url?: string | null;
		/** Whitelist start date */
		whitelist_start_date?: string | null;
		/** Whitelist end date */
		whitelist_end_date?: string | null;
		/** Bounty detail URL */
		bounty_detail_url?: string | null;
		/** Amount for sale */
		amount_for_sale?: number | null;
		/** KYC required */
		kyc_required?: boolean | null;
		/** Whitelist available */
		whitelist_available?: boolean | null;
		/** Pre-sale available */
		pre_sale_available?: boolean | null;
		/** Pre-sale ended */
		pre_sale_ended?: boolean | null;
	} | null;
	/** Number of users watching this coin in portfolio */
	watchlist_portfolio_users?: number | null;
	/** Market cap rank */
	market_cap_rank?: number | null;
	/** Market cap rank including rehypothecated tokens */
	market_cap_rank_with_rehypothecated?: number | null;
	/** Market data */
	market_data?: {
		/** Current price in target currency */
		current_price?: Record<string, number> | null;
		/** Total value locked */
		total_value_locked?: number | null;
		/** Market cap to TVL ratio */
		mcap_to_tvl_ratio?: number | null;
		/** FDV to TVL ratio */
		fdv_to_tvl_ratio?: number | null;
		/** Return on investment */
		roi?: {
			/** ROI multiplier */
			times?: number | null;
			/** ROI currency */
			currency?: string | null;
			/** ROI percentage */
			percentage?: number | null;
		} | null;
		/** All-time high in target currency */
		ath?: Record<string, number> | null;
		/** All-time high change percentage */
		ath_change_percentage?: Record<string, number> | null;
		/** All-time high date */
		ath_date?: Record<string, string> | null;
		/** All-time low in target currency */
		atl?: Record<string, number> | null;
		/** All-time low change percentage */
		atl_change_percentage?: Record<string, number> | null;
		/** All-time low date */
		atl_date?: Record<string, string> | null;
		/** Market cap in target currency */
		market_cap?: Record<string, number> | null;
		/** Fully diluted valuation in target currency */
		fully_diluted_valuation?: Record<string, number> | null;
		/** Market cap to FDV ratio */
		market_cap_fdv_ratio?: number | null;
		/** Market cap rank */
		market_cap_rank?: number | null;
		/** Outstanding token value in USD */
		outstanding_token_value_usd?: number | null;
		/** Market cap rank including rehypothecated tokens */
		market_cap_rank_with_rehypothecated?: number | null;
		/** Total trading volume in target currency */
		total_volume?: Record<string, number> | null;
		/** 24h price high in target currency */
		high_24h?: Record<string, number> | null;
		/** 24h price low in target currency */
		low_24h?: Record<string, number> | null;
		/** 24h price change in target currency */
		price_change_24h?: number | null;
		/** 24h price change percentage */
		price_change_percentage_24h?: number | null;
		/** 7d price change percentage */
		price_change_percentage_7d?: number | null;
		/** 14d price change percentage */
		price_change_percentage_14d?: number | null;
		/** 30d price change percentage */
		price_change_percentage_30d?: number | null;
		/** 60d price change percentage */
		price_change_percentage_60d?: number | null;
		/** 200d price change percentage */
		price_change_percentage_200d?: number | null;
		/** 1y price change percentage */
		price_change_percentage_1y?: number | null;
		/** 24h market cap change in target currency */
		market_cap_change_24h?: number | null;
		/** 24h market cap change percentage */
		market_cap_change_percentage_24h?: number | null;
		/** 24h price change in target currency */
		price_change_24h_in_currency?: Record<string, number> | null;
		/** 1h price change percentage per currency */
		price_change_percentage_1h_in_currency?: Record<string, number> | null;
		/** 24h price change percentage per currency */
		price_change_percentage_24h_in_currency?: Record<string, number> | null;
		/** 7d price change percentage per currency */
		price_change_percentage_7d_in_currency?: Record<string, number> | null;
		/** 14d price change percentage per currency */
		price_change_percentage_14d_in_currency?: Record<string, number> | null;
		/** 30d price change percentage per currency */
		price_change_percentage_30d_in_currency?: Record<string, number> | null;
		/** 60d price change percentage per currency */
		price_change_percentage_60d_in_currency?: Record<string, number> | null;
		/** 200d price change percentage per currency */
		price_change_percentage_200d_in_currency?: Record<string, number> | null;
		/** 1y price change percentage per currency */
		price_change_percentage_1y_in_currency?: Record<string, number> | null;
		/** 24h market cap change in target currency */
		market_cap_change_24h_in_currency?: Record<string, number> | null;
		/** 24h market cap change percentage per currency */
		market_cap_change_percentage_24h_in_currency?: Record<
			string,
			number
		> | null;
		/** Total supply */
		total_supply?: number | null;
		/** Max supply */
		max_supply?: number | null;
		/** Max supply infinite */
		max_supply_infinite?: boolean | null;
		/** Circulating supply */
		circulating_supply?: number | null;
		/** Tokens outstanding in the market */
		outstanding_supply?: number | null;
		/** Market data last updated timestamp */
		last_updated?: string | null;
		/** Sparkline 7-day price data */
		sparkline_7d?: Array<number> | null;
	} | null;
	/** Status updates */
	status_updates?: Array<{
		/** Status update description */
		description?: string | null;
		/** Status update category */
		category?: string | null;
		/** Status update creation time */
		created_at?: string | null;
		/** Status update user */
		user?: string | null;
		/** Status update user title */
		user_title?: string | null;
	}> | null;
	/** Last updated timestamp */
	last_updated?: string | null;
	/** Tickers */
	tickers?: Array<{
		/** Ticker base currency */
		base?: string | null;
		/** Ticker target currency */
		target?: string | null;
		/** Ticker exchange */
		market?: {
			/** Exchange name */
			name?: string | null;
			/** Exchange identifier */
			identifier?: string | null;
			/** Exchange trading incentive */
			has_trading_incentive?: boolean | null;
		} | null;
		/** Ticker last price */
		last?: number | null;
		/** Ticker volume */
		volume?: number | null;
		/** Ticker converted last price */
		converted_last?: {
			btc?: number | null;
			eth?: number | null;
			usd?: number | null;
		} | null;
		/** Ticker converted volume */
		converted_volume?: {
			btc?: number | null;
			eth?: number | null;
			usd?: number | null;
		} | null;
		/** Ticker trust score */
		trust_score?: string | null;
		/** Ticker bid-ask spread percentage */
		bid_ask_spread_percentage?: number | null;
		/** Ticker timestamp */
		timestamp?: string | null;
		/** Ticker last traded timestamp */
		last_traded_at?: string | null;
		/** Ticker last fetch timestamp */
		last_fetch_at?: string | null;
		/** Ticker anomaly */
		is_anomaly?: boolean | null;
		/** Ticker stale */
		is_stale?: boolean | null;
		/** Ticker trade URL */
		trade_url?: string | null;
		/** Ticker token info URL */
		token_info_url?: string | null;
		/** Ticker base currency coin ID */
		coin_id?: string | null;
		/** Ticker target currency coin ID */
		target_coin_id?: string | null;
		/** Market cap in USD */
		coin_mcap_usd?: number | null;
	}> | null;
};

export type CoinGeckoCoinsIdHistory = {
	/** Coin ID */
	id?: string | null;
	/** Coin symbol */
	symbol?: string | null;
	/** Coin name */
	name?: string | null;
	/** Localized coin names keyed by locale code */
	localization?: Record<string, string> | null;
	/** Coin image URLs */
	image?: {
		/** Thumbnail image URL */
		thumb?: string | null;
		/** Small image URL */
		small?: string | null;
	} | null;
	/** Market data at the given date */
	market_data?: {
		/** Current price keyed by currency */
		current_price?: Record<string, number> | null;
		/** Market capitalization keyed by currency */
		market_cap?: Record<string, number> | null;
		/** Total trading volume keyed by currency */
		total_volume?: Record<string, number> | null;
	} | null;
	/** Public interest statistics */
	public_interest_stats?: {
		/** Alexa rank */
		alexa_rank?: number | null;
		/** Bing search matches */
		bing_matches?: number | null;
	} | null;
};

export type CoinGeckoCoinsIdTickers = {
	/** Coin name */
	name?: string | null;
	/** List of tickers */
	tickers?: Array<{
		/** Ticker base currency */
		base?: string | null;
		/** Ticker target currency */
		target?: string | null;
		/** Exchange information */
		market?: {
			/** Exchange name */
			name?: string | null;
			/** Exchange identifier */
			identifier?: string | null;
			/** Exchange trading incentive */
			has_trading_incentive?: boolean | null;
			/** Exchange logo URL */
			logo?: string | null;
		} | null;
		/** Last price */
		last?: number | null;
		/** Trading volume */
		volume?: number | null;
		/** Cost to move price up by 2% in USD */
		cost_to_move_up_usd?: number | null;
		/** Cost to move price down by 2% in USD */
		cost_to_move_down_usd?: number | null;
		/** Converted last price */
		converted_last?: {
			btc?: number | null;
			eth?: number | null;
			usd?: number | null;
		} | null;
		/** Converted trading volume */
		converted_volume?: {
			btc?: number | null;
			eth?: number | null;
			usd?: number | null;
		} | null;
		/** Trust score */
		trust_score?: string | null;
		/** Bid-ask spread percentage */
		bid_ask_spread_percentage?: number | null;
		/** Ticker timestamp */
		timestamp?: string | null;
		/** Last traded timestamp */
		last_traded_at?: string | null;
		/** Last fetch timestamp */
		last_fetch_at?: string | null;
		/** Whether ticker is anomalous */
		is_anomaly?: boolean | null;
		/** Whether ticker is stale */
		is_stale?: boolean | null;
		/** Trade URL */
		trade_url?: string | null;
		/** Token info URL */
		token_info_url?: string | null;
		/** Base currency coin ID */
		coin_id?: string | null;
		/** Target currency coin ID */
		target_coin_id?: string | null;
		/** Coin market cap in USD */
		coin_mcap_usd?: number | null;
	}> | null;
};

export type CoinGeckoCoinsList = Array<{
	/** Coin ID */
	id?: string | null;
	/** Coin symbol */
	symbol?: string | null;
	/** Coin name */
	name?: string | null;
	/** Asset platform and contract address */
	platforms?: Record<string, string | null> | null;
}>;

export type CoinGeckoCoinsMarketChart = {
	/** Price data points as [timestamp, price] pairs */
	prices?: Array<Array<number>> | null;
	/** Market cap data points as [timestamp, market_cap] pairs */
	market_caps?: Array<Array<number>> | null;
	/** Total volume data points as [timestamp, volume] pairs */
	total_volumes?: Array<Array<number>> | null;
};

export type CoinGeckoCoinsMarkets = Array<{
	/** Coin ID */
	id?: string | null;
	/** Coin symbol */
	symbol?: string | null;
	/** Coin name */
	name?: string | null;
	/** Coin image URL */
	image?: string | null;
	/** Current price in target currency */
	current_price?: number | null;
	/** Market cap in target currency */
	market_cap?: number | null;
	/** Market cap rank */
	market_cap_rank?: number | null;
	/** Fully diluted valuation in target currency */
	fully_diluted_valuation?: number | null;
	/** Total trading volume in target currency */
	total_volume?: number | null;
	/** 24-hour price high in target currency */
	high_24h?: number | null;
	/** 24-hour price low in target currency */
	low_24h?: number | null;
	/** 24-hour price change in target currency */
	price_change_24h?: number | null;
	/** 24-hour price change percentage */
	price_change_percentage_24h?: number | null;
	/** 24-hour market cap change in target currency */
	market_cap_change_24h?: number | null;
	/** 24-hour market cap change percentage */
	market_cap_change_percentage_24h?: number | null;
	/** Circulating supply */
	circulating_supply?: number | null;
	/** Total supply */
	total_supply?: number | null;
	/** Max supply */
	max_supply?: number | null;
	/** All-time high price in target currency */
	ath?: number | null;
	/** All-time high change percentage */
	ath_change_percentage?: number | null;
	/** All-time high date */
	ath_date?: string | null;
	/** All-time low price in target currency */
	atl?: number | null;
	/** All-time low change percentage */
	atl_change_percentage?: number | null;
	/** All-time low date */
	atl_date?: string | null;
	/** Return on investment data */
	roi?: {
		/** ROI multiplier */
		times?: number | null;
		/** ROI currency */
		currency?: string | null;
		/** ROI percentage */
		percentage?: number | null;
	} | null;
	/** Last updated timestamp */
	last_updated?: string | null;
	/** Market cap rank including rehypothecated tokens */
	market_cap_rank_with_rehypothecated?: number | null;
	/** Sparkline price data for the last 7 days */
	sparkline_in_7d?: {
		/** Array of price values */
		price?: Array<number> | null;
	} | null;
	/** 1-hour price change percentage in target currency */
	price_change_percentage_1h_in_currency?: number | null;
	/** 24-hour price change percentage in target currency */
	price_change_percentage_24h_in_currency?: number | null;
	/** 7-day price change percentage in target currency */
	price_change_percentage_7d_in_currency?: number | null;
	/** 14-day price change percentage in target currency */
	price_change_percentage_14d_in_currency?: number | null;
	/** 30-day price change percentage in target currency */
	price_change_percentage_30d_in_currency?: number | null;
	/** 200-day price change percentage in target currency */
	price_change_percentage_200d_in_currency?: number | null;
	/** 1-year price change percentage in target currency */
	price_change_percentage_1y_in_currency?: number | null;
}>;

/** OHLC data points as [timestamp, open, high, low, close] arrays */
export type CoinGeckoCoinsOHLC = Array<Array<number>>;

export type CoinGeckoDerivativesExchanges = Array<{
	/** Derivatives exchange name */
	name?: string | null;
	/** Derivatives exchange ID */
	id?: string | null;
	/** Derivatives exchange open interest in BTC */
	open_interest_btc?: number | null;
	/** Derivatives exchange trade volume in BTC in 24 hours */
	trade_volume_24h_btc?: string | null;
	/** Number of perpetual pairs in the derivatives exchange */
	number_of_perpetual_pairs?: number | null;
	/** Number of futures pairs in the derivatives exchange */
	number_of_futures_pairs?: number | null;
	/** Derivatives exchange image URL */
	image?: string | null;
	/** Derivatives exchange established year */
	year_established?: number | null;
	/** Derivatives exchange incorporated country */
	country?: string | null;
	/** Derivatives exchange description */
	description?: string | null;
	/** Derivatives exchange website URL */
	url?: string | null;
}>;

export type CoinGeckoDerivativesExchangesID = {
	/** Derivatives exchange name */
	name?: string | null;
	/** Derivatives exchange open interest in BTC */
	open_interest_btc?: number | null;
	/** Derivatives exchange trade volume in BTC in 24 hours */
	trade_volume_24h_btc?: string | null;
	/** Number of perpetual pairs in the derivatives exchange */
	number_of_perpetual_pairs?: number | null;
	/** Number of futures pairs in the derivatives exchange */
	number_of_futures_pairs?: number | null;
	/** Derivatives exchange image URL */
	image?: string | null;
	/** Derivatives exchange established year */
	year_established?: number | null;
	/** Derivatives exchange incorporated country */
	country?: string | null;
	/** Derivatives exchange description */
	description?: string | null;
	/** Derivatives exchange website URL */
	url?: string | null;
	/** Derivative tickers data, available when include_tickers is specified */
	tickers?: Array<{
		/** Derivative ticker symbol */
		symbol?: string | null;
		/** Derivative base asset */
		base?: string | null;
		/** Derivative target asset */
		target?: string | null;
		/** Derivative base asset coin ID */
		coin_id?: string | null;
		/** Derivative target asset coin ID */
		target_coin_id?: string | null;
		/** Derivative reference asset RWA ID */
		rwa_id?: string | null;
		/** Derivative trade URL */
		trade_url?: string | null;
		/** Derivative contract type */
		contract_type?: string | null;
		/** Derivative last price */
		last?: number | null;
		/** Derivative price percentage change in 24 hours */
		h24_percentage_change?: number | null;
		/** Derivative underlying asset price */
		index?: number | null;
		/** Difference of derivative price and index price in percentage */
		index_basis_percentage?: number | null;
		/** Derivative bid-ask spread */
		bid_ask_spread?: number | null;
		/** Derivative funding rate */
		funding_rate?: number | null;
		/** Derivative open interest in USD */
		open_interest_usd?: number | null;
		/** Derivative volume in 24 hours */
		h24_volume?: number | null;
		/** Derivative converted volume */
		converted_volume?: {
			btc?: string | null;
			eth?: string | null;
			usd?: string | null;
		} | null;
		/** Derivative converted last price */
		converted_last?: {
			btc?: string | null;
			eth?: string | null;
			usd?: string | null;
		} | null;
		/** Derivative last traded time in UNIX timestamp */
		last_traded?: number | null;
		/** Derivative expiry time in UNIX timestamp */
		expired_at?: number | null;
	}> | null;
};

export type CoinGeckoDerivativesExchangesList = Array<{
	/** Derivatives exchange ID */
	id?: string | null;
	/** Derivatives exchange name */
	name?: string | null;
}>;

export type CoinGeckoDerivativesTickers = Array<{
	/** Derivative market name */
	market?: string | null;
	/** Derivative ticker symbol */
	symbol?: string | null;
	/** Identifier of the derivative's underlying index */
	index_id?: string | null;
	/** Derivative underlying asset coin ID */
	coin_id?: string | null;
	/** Derivative underlying asset RWA ID */
	rwa_id?: string | null;
	/** Derivative exchange ID */
	exchange_id?: string | null;
	/** Derivative ticker price */
	price?: string | null;
	/** Derivative ticker price percentage change in 24 hours */
	price_percentage_change_24h?: number | null;
	/** Derivative contract type */
	contract_type?: string | null;
	/** Derivative underlying asset price */
	index?: number | null;
	/** Difference of derivative price and index price */
	basis?: number | null;
	/** Derivative bid-ask spread */
	spread?: number | null;
	/** Derivative funding rate */
	funding_rate?: number | null;
	/** Derivative open interest */
	open_interest?: number | null;
	/** Derivative trading volume in 24 hours */
	volume_24h?: number | null;
	/** Derivative last traded time in UNIX timestamp */
	last_traded_at?: number | null;
	/** Derivative expiry time in UNIX timestamp */
	expired_at?: number | null;
}>;

export type CoinGeckoDerivativesUnderlyingsList = Array<{
	/** Underlying asset ID (coin ID or RWA ID) */
	id?: string | null;
	/** Underlying asset symbol */
	symbol?: string | null;
	/** Underlying asset name */
	name?: string | null;
	/** Underlying asset type */
	underlying_type?: string | null;
}>;

export type CoinGeckoDexesList = {
	data?: Array<{
		/** DEX identifier */
		id?: string | null;
		/** Resource type */
		type?: string | null;
		attributes?: {
			/** DEX name */
			name?: string | null;
		} | null;
	}> | null;
};

export type CoinGeckoEntitiesList = Array<{
	/** Entity ID */
	id?: string | null;
	/** Ticker symbol of public company */
	symbol?: string | null;
	/** Entity name */
	name?: string | null;
	/** Country code */
	country?: string | null;
	/** Financial Instrument Global Identifier (FIGI) of the entity */
	figi?: string | null;
}>;

export type CoinGeckoExchangeRates = {
	/** Exchange rates keyed by currency code */
	rates?: Record<
		string,
		{
			/** Currency name */
			name?: string | null;
			/** Currency unit symbol */
			unit?: string | null;
			/** Exchange rate value relative to BTC */
			value?: number | null;
			/** Currency type: crypto, fiat, or commodity */
			type?: string | null;
		}
	> | null;
};

/** Volume chart data points as [timestamp, volume_in_btc] pairs */
export type CoinGeckoExchangeVolumeChart = Array<Array<number | string>>;

export type CoinGeckoExchanges = Array<{
	/** Exchange ID */
	id?: string | null;
	/** Exchange name */
	name?: string | null;
	/** Year the exchange was established */
	year_established?: number | null;
	/** Country where the exchange is based */
	country?: string | null;
	/** Exchange description */
	description?: string | null;
	/** Exchange website URL */
	url?: string | null;
	/** Exchange logo URL */
	image?: string | null;
	/** Whether the exchange has trading incentive */
	has_trading_incentive?: boolean | null;
	/** Exchange trust score */
	trust_score?: number | null;
	/** Exchange trust score rank */
	trust_score_rank?: number | null;
	/** Exchange 24h trading volume in BTC */
	trade_volume_24h_btc?: number | null;
}>;

export type CoinGeckoExchangesId = {
	/** Exchange name */
	name?: string | null;
	/** Year the exchange was established */
	year_established?: number | null;
	/** Country where the exchange is based */
	country?: string | null;
	/** Exchange description */
	description?: string | null;
	/** Exchange website URL */
	url?: string | null;
	/** Exchange logo URL */
	image?: string | null;
	/** Facebook URL */
	facebook_url?: string | null;
	/** Reddit URL */
	reddit_url?: string | null;
	/** Telegram URL */
	telegram_url?: string | null;
	/** Slack URL */
	slack_url?: string | null;
	/** Other URL 1 */
	other_url_1?: string | null;
	/** Other URL 2 */
	other_url_2?: string | null;
	/** Twitter handle */
	twitter_handle?: string | null;
	/** Whether the exchange has trading incentive */
	has_trading_incentive?: boolean | null;
	/** Whether the exchange is centralized */
	centralized?: boolean | null;
	/** Public notice */
	public_notice?: string | null;
	/** Alert notice */
	alert_notice?: string | null;
	/** Exchange trust score */
	trust_score?: number | null;
	/** Exchange trust score rank */
	trust_score_rank?: number | null;
	/** Number of coins listed */
	coins?: number | null;
	/** Number of trading pairs */
	pairs?: number | null;
	/** Exchange 24h trading volume in BTC */
	trade_volume_24h_btc?: number | null;
	/** Exchange tickers */
	tickers?: Array<{
		/** Ticker base currency */
		base?: string | null;
		/** Ticker target currency */
		target?: string | null;
		/** Exchange information */
		market?: {
			/** Exchange name */
			name?: string | null;
			/** Exchange identifier */
			identifier?: string | null;
			/** Exchange trading incentive */
			has_trading_incentive?: boolean | null;
		} | null;
		/** Last price */
		last?: number | null;
		/** Trading volume */
		volume?: number | null;
		/** Converted last price */
		converted_last?: {
			btc?: number | null;
			eth?: number | null;
			usd?: number | null;
		} | null;
		/** Converted trading volume */
		converted_volume?: {
			btc?: number | null;
			eth?: number | null;
			usd?: number | null;
		} | null;
		/** Trust score */
		trust_score?: string | null;
		/** Bid-ask spread percentage */
		bid_ask_spread_percentage?: number | null;
		/** Ticker timestamp */
		timestamp?: string | null;
		/** Last traded timestamp */
		last_traded_at?: string | null;
		/** Last fetch timestamp */
		last_fetch_at?: string | null;
		/** Whether ticker is anomalous */
		is_anomaly?: boolean | null;
		/** Whether ticker is stale */
		is_stale?: boolean | null;
		/** Trade URL */
		trade_url?: string | null;
		/** Token info URL */
		token_info_url?: string | null;
		/** Base currency coin ID */
		coin_id?: string | null;
		/** Target currency coin ID */
		target_coin_id?: string | null;
		/** Coin market cap in USD */
		coin_mcap_usd?: number | null;
	}> | null;
	/** Status updates */
	status_updates?: Array<{
		/** Status update description */
		description?: string | null;
		/** Status update category */
		category?: string | null;
		/** Status update creation time */
		created_at?: string | null;
		/** Status update user */
		user?: string | null;
		/** Status update user title */
		user_title?: string | null;
		/** Whether status update is pinned */
		pin?: boolean | null;
		/** Project information */
		project?: {
			/** Project type */
			type?: string | null;
			/** Project ID */
			id?: string | null;
			/** Project name */
			name?: string | null;
			/** Project image URLs */
			image?: {
				thumb?: string | null;
				small?: string | null;
				large?: string | null;
			} | null;
		} | null;
	}> | null;
};

export type CoinGeckoExchangesList = Array<{
	/** Exchange ID */
	id?: string | null;
	/** Exchange name */
	name?: string | null;
}>;

export type CoinGeckoGlobal = {
	data?: {
		/** Number of active cryptocurrencies */
		active_cryptocurrencies?: number | null;
		/** Number of upcoming ICOs */
		upcoming_icos?: number | null;
		/** Number of ongoing ICOs */
		ongoing_icos?: number | null;
		/** Number of ended ICOs */
		ended_icos?: number | null;
		/** Number of exchanges */
		markets?: number | null;
		/** Total cryptocurrency market cap by currency */
		total_market_cap?: Record<string, number> | null;
		/** Total cryptocurrency volume by currency */
		total_volume?: Record<string, number> | null;
		/** Market cap percentage by coin */
		market_cap_percentage?: Record<string, number> | null;
		/** Market cap change percentage in 24 hours in USD */
		market_cap_change_percentage_24h_usd?: number | null;
		/** Volume change percentage in 24 hours in USD */
		volume_change_percentage_24h_usd?: number | null;
		/** Last updated time in UNIX timestamp */
		updated_at?: number | null;
		/** Crypto Fear & Greed Index */
		fear_and_greed_index?: {
			/** Crypto Fear & Greed Index value */
			value?: number | null;
			/** Sentiment label based on the index value */
			sentiment?: string | null;
		} | null;
	} | null;
};

export type CoinGeckoGlobalDeFi = {
	data?: {
		/** DeFi market cap */
		defi_market_cap?: string | null;
		/** ETH market cap */
		eth_market_cap?: string | null;
		/** DeFi to ETH ratio */
		defi_to_eth_ratio?: string | null;
		/** DeFi trading volume in 24 hours */
		trading_volume_24h?: string | null;
		/** DeFi dominance percentage */
		defi_dominance?: string | null;
		/** DeFi top coin name */
		top_coin_name?: string | null;
		/** DeFi top coin dominance percentage */
		top_coin_defi_dominance?: number | null;
	} | null;
};

export type CoinGeckoMultiPoolAddressData = {
	data?: Array<CoinGeckoPoolAddressItem> | null;
	/** Included related resources, present when include parameter is specified */
	included?: Array<{
		id?: string | null;
		type?: string | null;
		attributes?: {
			address?: string | null;
			name?: string | null;
			symbol?: string | null;
			decimals?: number | null;
			image_url?: string | null;
			coingecko_coin_id?: string | null;
		} | null;
	}> | null;
};

export type CoinGeckoMultiTokenData = {
	data?: Array<CoinGeckoTokenItem> | null;
	/** Included top pool data, present when include=top_pools is specified */
	included?: Array<{
		id?: string | null;
		type?: string | null;
		attributes?: {
			base_token_price_usd?: string | null;
			base_token_price_native_currency?: string | null;
			/** Base token balance in pool */
			base_token_balance?: string | null;
			/** Base token liquidity in USD */
			base_token_liquidity_usd?: string | null;
			quote_token_price_usd?: string | null;
			quote_token_price_native_currency?: string | null;
			/** Quote token balance in pool */
			quote_token_balance?: string | null;
			/** Quote token liquidity in USD */
			quote_token_liquidity_usd?: string | null;
			base_token_price_quote_token?: string | null;
			quote_token_price_base_token?: string | null;
			address?: string | null;
			name?: string | null;
			pool_created_at?: string | null;
			fdv_usd?: string | null;
			market_cap_usd?: string | null;
			price_change_percentage?: {
				m5?: string | null;
				m15?: string | null;
				m30?: string | null;
				h1?: string | null;
				h6?: string | null;
				h24?: string | null;
			} | null;
			transactions?: {
				m5?: {
					buys?: number | null;
					sells?: number | null;
					buyers?: number | null;
					sellers?: number | null;
				} | null;
				m15?: {
					buys?: number | null;
					sells?: number | null;
					buyers?: number | null;
					sellers?: number | null;
				} | null;
				m30?: {
					buys?: number | null;
					sells?: number | null;
					buyers?: number | null;
					sellers?: number | null;
				} | null;
				h1?: {
					buys?: number | null;
					sells?: number | null;
					buyers?: number | null;
					sellers?: number | null;
				} | null;
				h6?: {
					buys?: number | null;
					sells?: number | null;
					buyers?: number | null;
					sellers?: number | null;
				} | null;
				h24?: {
					buys?: number | null;
					sells?: number | null;
					buyers?: number | null;
					sellers?: number | null;
				} | null;
			} | null;
			volume_usd?: {
				m5?: string | null;
				m15?: string | null;
				m30?: string | null;
				h1?: string | null;
				h6?: string | null;
				h24?: string | null;
			} | null;
			reserve_in_usd?: string | null;
			/** Last trade timestamp in UNIX */
			last_trade_timestamp?: string | null;
		} | null;
		relationships?: {
			base_token?: {
				data?: {
					id?: string | null;
					type?: string | null;
				} | null;
			} | null;
			quote_token?: {
				data?: {
					id?: string | null;
					type?: string | null;
				} | null;
			} | null;
			dex?: {
				data?: {
					id?: string | null;
					type?: string | null;
				} | null;
			} | null;
		} | null;
	}> | null;
};

export type CoinGeckoNFTData = {
	/** NFT collection ID */
	id?: string | null;
	/** NFT collection web slug */
	web_slug?: string | null;
	/** NFT collection contract address */
	contract_address?: string | null;
	/** NFT collection asset platform ID */
	asset_platform_id?: string | null;
	/** NFT collection name */
	name?: string | null;
	/** NFT collection symbol */
	symbol?: string | null;
	/** NFT collection image URLs */
	image?: {
		small?: string | null;
		small_2x?: string | null;
	} | null;
	/** NFT collection banner image URL */
	banner_image?: string | null;
	/** NFT collection description */
	description?: string | null;
	/** NFT collection native currency */
	native_currency?: string | null;
	/** NFT collection native currency symbol */
	native_currency_symbol?: string | null;
	/** NFT collection market cap rank */
	market_cap_rank?: number | null;
	/** NFT collection floor price */
	floor_price?: {
		native_currency?: number | null;
		usd?: number | null;
	} | null;
	/** NFT collection market cap */
	market_cap?: {
		native_currency?: number | null;
		usd?: number | null;
	} | null;
	/** NFT collection volume in 24 hours */
	volume_24h?: {
		native_currency?: number | null;
		usd?: number | null;
	} | null;
	/** NFT collection floor price in USD 24 hours percentage change */
	floor_price_in_usd_24h_percentage_change?: number | null;
	/** NFT collection floor price 24 hours percentage change */
	floor_price_24h_percentage_change?: {
		usd?: number | null;
		native_currency?: number | null;
	} | null;
	/** NFT collection market cap 24 hours percentage change */
	market_cap_24h_percentage_change?: {
		usd?: number | null;
		native_currency?: number | null;
	} | null;
	/** NFT collection volume in 24 hours percentage change */
	volume_24h_percentage_change?: {
		usd?: number | null;
		native_currency?: number | null;
	} | null;
	/** Number of unique addresses owning the NFTs */
	number_of_unique_addresses?: number | null;
	/** Number of unique addresses 24 hours percentage change */
	number_of_unique_addresses_24h_percentage_change?: number | null;
	/** NFT collection volume in USD 24 hours percentage change */
	volume_in_usd_24h_percentage_change?: number | null;
	/** NFT collection total supply */
	total_supply?: number | null;
	/** NFT collection one day sales */
	one_day_sales?: number | null;
	/** NFT collection one day sales 24 hours percentage change */
	one_day_sales_24h_percentage_change?: number | null;
	/** NFT collection one day average sale price */
	one_day_average_sale_price?: number | null;
	/** NFT collection one day average sale price 24 hours percentage change */
	one_day_average_sale_price_24h_percentage_change?: number | null;
	/** NFT collection links */
	links?: {
		homepage?: string | null;
		twitter?: string | null;
		discord?: string | null;
	} | null;
	/** NFT collection floor price 7 days percentage change */
	floor_price_7d_percentage_change?: {
		usd?: number | null;
		native_currency?: number | null;
	} | null;
	/** NFT collection floor price 14 days percentage change */
	floor_price_14d_percentage_change?: {
		usd?: number | null;
		native_currency?: number | null;
	} | null;
	/** NFT collection floor price 30 days percentage change */
	floor_price_30d_percentage_change?: {
		usd?: number | null;
		native_currency?: number | null;
	} | null;
	/** NFT collection floor price 60 days percentage change */
	floor_price_60d_percentage_change?: {
		usd?: number | null;
		native_currency?: number | null;
	} | null;
	/** NFT collection floor price 1 year percentage change */
	floor_price_1y_percentage_change?: {
		usd?: number | null;
		native_currency?: number | null;
	} | null;
	/** NFT collection block explorer links */
	explorers?: Array<{
		name?: string | null;
		link?: string | null;
	}> | null;
	/** NFT collection user favorites count */
	user_favorites_count?: number | null;
	/** NFT collection all time highs */
	ath?: {
		native_currency?: number | null;
		usd?: number | null;
	} | null;
	/** NFT collection all time highs change percentage */
	ath_change_percentage?: {
		native_currency?: number | null;
		usd?: number | null;
	} | null;
	/** NFT collection all time highs date */
	ath_date?: {
		native_currency?: string | null;
		usd?: string | null;
	} | null;
};

export type CoinGeckoNFTsList = Array<{
	/** NFT collection ID */
	id?: string | null;
	/** NFT collection contract address */
	contract_address?: string | null;
	/** NFT collection name */
	name?: string | null;
	/** NFT collection asset platform ID */
	asset_platform_id?: string | null;
	/** NFT collection symbol */
	symbol?: string | null;
}>;

export type CoinGeckoNetworksList = {
	data?: Array<{
		/** Network identifier */
		id?: string | null;
		/** Resource type */
		type?: string | null;
		attributes?: {
			/** Network name */
			name?: string | null;
			/** Corresponding CoinGecko asset platform ID */
			coingecko_asset_platform_id?: string | null;
		} | null;
	}> | null;
};

export type CoinGeckoOHLCV = {
	data?: {
		/** Request ID */
		id?: string | null;
		/** Resource type */
		type?: string | null;
		attributes?: {
			/** OHLCV data as [timestamp, open, high, low, close, volume] arrays */
			ohlcv_list?: Array<Array<number>> | null;
		} | null;
	} | null;
	meta?: {
		/** Base token metadata */
		base?: {
			name?: string | null;
			symbol?: string | null;
			coingecko_coin_id?: string | null;
			address?: string | null;
		} | null;
		/** Quote token metadata */
		quote?: {
			name?: string | null;
			symbol?: string | null;
			coingecko_coin_id?: string | null;
			address?: string | null;
		} | null;
	} | null;
};

export type CoinGeckoOnchainSimplePrice = {
	data?: {
		/** Request ID */
		id?: string | null;
		/** Response type */
		type?: string | null;
		attributes?: {
			/** Token prices keyed by contract address */
			token_prices?: Record<string, string> | null;
			/** Market cap in USD keyed by contract address */
			market_cap_usd?: Record<string, string> | null;
			/** 24hr volume in USD keyed by contract address */
			h24_volume_usd?: Record<string, string> | null;
			/** 24hr price change percentage keyed by contract address */
			h24_price_change_percentage?: Record<string, string> | null;
			/** Total reserve in USD keyed by contract address */
			total_reserve_in_usd?: Record<string, string> | null;
			/** Last trade timestamp keyed by contract address */
			last_trade_timestamp?: Record<string, string> | null;
		} | null;
	} | null;
};

export type CoinGeckoPingServer = {
	/** API server status message */
	gecko_says?: string | null;
};

export type CoinGeckoPool = {
	data?: Array<{
		/** Pool identifier */
		id?: string | null;
		/** Resource type */
		type?: string | null;
		attributes?: {
			/** Base token price in USD */
			base_token_price_usd?: string | null;
			/** Base token price in native currency */
			base_token_price_native_currency?: string | null;
			/** Quote token price in USD */
			quote_token_price_usd?: string | null;
			/** Quote token price in native currency */
			quote_token_price_native_currency?: string | null;
			/** Base token price in quote token */
			base_token_price_quote_token?: string | null;
			/** Quote token price in base token */
			quote_token_price_base_token?: string | null;
			/** Pool contract address */
			address?: string | null;
			/** Pool name */
			name?: string | null;
			/** Pool creation timestamp */
			pool_created_at?: string | null;
			/** Fully diluted valuation in USD */
			fdv_usd?: string | null;
			/** Market cap in USD */
			market_cap_usd?: string | null;
			/** Price change percentage over various timeframes */
			price_change_percentage?: {
				m5?: string | null;
				m15?: string | null;
				m30?: string | null;
				h1?: string | null;
				h6?: string | null;
				h24?: string | null;
			} | null;
			/** Transaction counts over various timeframes */
			transactions?: {
				m5?: {
					buys?: number | null;
					sells?: number | null;
					buyers?: number | null;
					sellers?: number | null;
				} | null;
				m15?: {
					buys?: number | null;
					sells?: number | null;
					buyers?: number | null;
					sellers?: number | null;
				} | null;
				m30?: {
					buys?: number | null;
					sells?: number | null;
					buyers?: number | null;
					sellers?: number | null;
				} | null;
				h1?: {
					buys?: number | null;
					sells?: number | null;
					buyers?: number | null;
					sellers?: number | null;
				} | null;
				h6?: {
					buys?: number | null;
					sells?: number | null;
					buyers?: number | null;
					sellers?: number | null;
				} | null;
				h24?: {
					buys?: number | null;
					sells?: number | null;
					buyers?: number | null;
					sellers?: number | null;
				} | null;
			} | null;
			/** Volume in USD over various timeframes */
			volume_usd?: {
				m5?: string | null;
				m15?: string | null;
				m30?: string | null;
				h1?: string | null;
				h6?: string | null;
				h24?: string | null;
			} | null;
			/** Total reserve in USD */
			reserve_in_usd?: string | null;
			/** Price of the queried token in USD, present when querying pools by token address */
			token_price_usd?: string | null;
			/** GeckoTerminal community positive sentiment vote percentage */
			sentiment_vote_positive_percentage?: number | null;
			/** GeckoTerminal community negative sentiment vote percentage */
			sentiment_vote_negative_percentage?: number | null;
			/** GeckoTerminal community suspicious reports count */
			community_sus_report?: number | null;
		} | null;
		/** Related resources */
		relationships?: {
			base_token?: {
				data?: {
					id?: string | null;
					type?: string | null;
				} | null;
			} | null;
			quote_token?: {
				data?: {
					id?: string | null;
					type?: string | null;
				} | null;
			} | null;
			network?: {
				data?: {
					id?: string | null;
					type?: string | null;
				} | null;
			} | null;
			dex?: {
				data?: {
					id?: string | null;
					type?: string | null;
				} | null;
			} | null;
		} | null;
	}> | null;
	/** Included related resources, present when include parameter is specified */
	included?: Array<{
		id?: string | null;
		type?: string | null;
		attributes?: {
			address?: string | null;
			name?: string | null;
			symbol?: string | null;
			decimals?: number | null;
			image_url?: string | null;
			coingecko_coin_id?: string | null;
			coingecko_asset_platform_id?: string | null;
		} | null;
	}> | null;
};

export type CoinGeckoPoolAddressData = {
	data?: CoinGeckoPoolAddressItem | null;
	/** Included related resources, present when include parameter is specified */
	included?: Array<{
		id?: string | null;
		type?: string | null;
		attributes?: {
			address?: string | null;
			name?: string | null;
			symbol?: string | null;
			decimals?: number | null;
			image_url?: string | null;
			coingecko_coin_id?: string | null;
		} | null;
	}> | null;
};

export type CoinGeckoPoolAddressItem = {
	/** Pool identifier */
	id?: string | null;
	/** Resource type */
	type?: string | null;
	attributes?: {
		/** Base token price in USD */
		base_token_price_usd?: string | null;
		/** Base token price in native currency */
		base_token_price_native_currency?: string | null;
		/** Base token balance in pool */
		base_token_balance?: string | null;
		/** Base token liquidity in USD */
		base_token_liquidity_usd?: string | null;
		/** Quote token price in USD */
		quote_token_price_usd?: string | null;
		/** Quote token price in native currency */
		quote_token_price_native_currency?: string | null;
		/** Quote token balance in pool */
		quote_token_balance?: string | null;
		/** Quote token liquidity in USD */
		quote_token_liquidity_usd?: string | null;
		/** Base token price in quote token */
		base_token_price_quote_token?: string | null;
		/** Quote token price in base token */
		quote_token_price_base_token?: string | null;
		/** Pool contract address */
		address?: string | null;
		/** Pool name with fee tier */
		name?: string | null;
		/** Pool name without fee tier */
		pool_name?: string | null;
		/** Pool fee percentage */
		pool_fee_percentage?: string | null;
		/** Pool creation timestamp */
		pool_created_at?: string | null;
		/** Fully diluted valuation in USD */
		fdv_usd?: string | null;
		/** Market cap in USD */
		market_cap_usd?: string | null;
		/** Price change percentage over various timeframes */
		price_change_percentage?: {
			m5?: string | null;
			m15?: string | null;
			m30?: string | null;
			h1?: string | null;
			h6?: string | null;
			h24?: string | null;
		} | null;
		/** Transaction counts over various timeframes */
		transactions?: {
			m5?: {
				buys?: number | null;
				sells?: number | null;
				buyers?: number | null;
				sellers?: number | null;
			} | null;
			m15?: {
				buys?: number | null;
				sells?: number | null;
				buyers?: number | null;
				sellers?: number | null;
			} | null;
			m30?: {
				buys?: number | null;
				sells?: number | null;
				buyers?: number | null;
				sellers?: number | null;
			} | null;
			h1?: {
				buys?: number | null;
				sells?: number | null;
				buyers?: number | null;
				sellers?: number | null;
			} | null;
			h6?: {
				buys?: number | null;
				sells?: number | null;
				buyers?: number | null;
				sellers?: number | null;
			} | null;
			h24?: {
				buys?: number | null;
				sells?: number | null;
				buyers?: number | null;
				sellers?: number | null;
			} | null;
		} | null;
		/** Volume in USD over various timeframes */
		volume_usd?: {
			m5?: string | null;
			m15?: string | null;
			m30?: string | null;
			h1?: string | null;
			h6?: string | null;
			h24?: string | null;
		} | null;
		/** Net buy volume in USD over various timeframes */
		net_buy_volume_usd?: {
			m5?: string | null;
			m15?: string | null;
			m30?: string | null;
			h1?: string | null;
			h6?: string | null;
			h24?: string | null;
		} | null;
		/** Buy volume in USD over various timeframes */
		buy_volume_usd?: {
			m5?: string | null;
			m15?: string | null;
			m30?: string | null;
			h1?: string | null;
			h6?: string | null;
			h24?: string | null;
		} | null;
		/** Sell volume in USD over various timeframes */
		sell_volume_usd?: {
			m5?: string | null;
			m15?: string | null;
			m30?: string | null;
			h1?: string | null;
			h6?: string | null;
			h24?: string | null;
		} | null;
		/** Total reserve in USD */
		reserve_in_usd?: string | null;
		/** Locked liquidity percentage */
		locked_liquidity_percentage?: string | null;
		/** Launchpad details for bonding curve pools */
		launchpad_details?: {
			graduation_percentage?: number | null;
			completed?: boolean | null;
			completed_at?: string | null;
			migrated_destination_pool_address?: string | null;
		} | null;
	} | null;
	/** Related resources */
	relationships?: {
		base_token?: {
			data?: {
				id?: string | null;
				type?: string | null;
			} | null;
		} | null;
		quote_token?: {
			data?: {
				id?: string | null;
				type?: string | null;
			} | null;
		} | null;
		dex?: {
			data?: {
				id?: string | null;
				type?: string | null;
			} | null;
		} | null;
	} | null;
};

export type CoinGeckoPoolSearch = {
	data?: Array<{
		/** Pool identifier */
		id?: string | null;
		/** Resource type */
		type?: string | null;
		attributes?: {
			/** Base token price in USD */
			base_token_price_usd?: string | null;
			/** Base token price in native currency */
			base_token_price_native_currency?: string | null;
			/** Quote token price in USD */
			quote_token_price_usd?: string | null;
			/** Quote token price in native currency */
			quote_token_price_native_currency?: string | null;
			/** Base token price in quote token */
			base_token_price_quote_token?: string | null;
			/** Quote token price in base token */
			quote_token_price_base_token?: string | null;
			/** Pool contract address */
			address?: string | null;
			/** Pool name */
			name?: string | null;
			/** Pool creation timestamp */
			pool_created_at?: string | null;
			/** Fully diluted valuation in USD */
			fdv_usd?: string | null;
			/** Market cap in USD */
			market_cap_usd?: string | null;
			/** Price change percentage over various timeframes */
			price_change_percentage?: {
				m5?: string | null;
				m15?: string | null;
				m30?: string | null;
				h1?: string | null;
				h6?: string | null;
				h24?: string | null;
			} | null;
			/** Transaction counts over various timeframes */
			transactions?: {
				m5?: {
					buys?: number | null;
					sells?: number | null;
					buyers?: number | null;
					sellers?: number | null;
				} | null;
				m15?: {
					buys?: number | null;
					sells?: number | null;
					buyers?: number | null;
					sellers?: number | null;
				} | null;
				m30?: {
					buys?: number | null;
					sells?: number | null;
					buyers?: number | null;
					sellers?: number | null;
				} | null;
				h1?: {
					buys?: number | null;
					sells?: number | null;
					buyers?: number | null;
					sellers?: number | null;
				} | null;
				h6?: {
					buys?: number | null;
					sells?: number | null;
					buyers?: number | null;
					sellers?: number | null;
				} | null;
				h24?: {
					buys?: number | null;
					sells?: number | null;
					buyers?: number | null;
					sellers?: number | null;
				} | null;
			} | null;
			/** Volume in USD over various timeframes */
			volume_usd?: {
				m5?: string | null;
				m15?: string | null;
				m30?: string | null;
				h1?: string | null;
				h6?: string | null;
				h24?: string | null;
			} | null;
			/** Total reserve in USD */
			reserve_in_usd?: string | null;
		} | null;
		/** Related resources */
		relationships?: {
			base_token?: {
				data?: {
					id?: string | null;
					type?: string | null;
				} | null;
			} | null;
			quote_token?: {
				data?: {
					id?: string | null;
					type?: string | null;
				} | null;
			} | null;
			network?: {
				data?: {
					id?: string | null;
					type?: string | null;
				} | null;
			} | null;
			dex?: {
				data?: {
					id?: string | null;
					type?: string | null;
				} | null;
			} | null;
		} | null;
	}> | null;
	/** Included related resources, present when include parameter is specified */
	included?: Array<{
		id?: string | null;
		type?: string | null;
		attributes?: {
			address?: string | null;
			name?: string | null;
			symbol?: string | null;
			decimals?: number | null;
			image_url?: string | null;
			coingecko_coin_id?: string | null;
			coingecko_asset_platform_id?: string | null;
		} | null;
	}> | null;
};

export type CoinGeckoPoolTokensInfo = {
	data?: Array<
		CoinGeckoTokenInfoItem & {
			relationships?: {
				pool?: {
					data?: {
						id?: string | null;
						type?: string | null;
					} | null;
				} | null;
			} | null;
		}
	> | null;
	/** Included pool data, present when include=pool is specified */
	included?: Array<{
		id?: string | null;
		type?: string | null;
		attributes?: {
			/** Base token contract address */
			base_token_address?: string | null;
			/** Quote token contract address */
			quote_token_address?: string | null;
			/** Quote token contract addresses, present for pools with more than 2 tokens */
			quote_token_addresses?: Array<string> | null;
			/** GeckoTerminal community positive sentiment vote percentage */
			sentiment_vote_positive_percentage?: number | null;
			/** GeckoTerminal community negative sentiment vote percentage */
			sentiment_vote_negative_percentage?: number | null;
			/** GeckoTerminal community suspicious reports count */
			community_sus_report?: number | null;
		} | null;
	}> | null;
};

export type CoinGeckoPublicTreasury =
	| {
			/** Total crypto holdings */
			total_holdings?: number | null;
			/** Total crypto holdings value in USD */
			total_value_usd?: number | null;
			/** Market cap dominance percentage */
			market_cap_dominance?: number | null;
			/** List of companies holding crypto */
			companies?: Array<{
				/** Company name */
				name?: string | null;
				/** Company ticker symbol */
				symbol?: string | null;
				/** Country code */
				country?: string | null;
				/** Total crypto holdings */
				total_holdings?: number | null;
				/** Total entry value in USD */
				total_entry_value_usd?: number | null;
				/** Total current value of crypto holdings in USD */
				total_current_value_usd?: number | null;
				/** Percentage of total crypto supply */
				percentage_of_total_supply?: number | null;
			}> | null;
	  }
	| {
			/** Total crypto holdings */
			total_holdings?: number | null;
			/** Total crypto holdings value in USD */
			total_value_usd?: number | null;
			/** Market cap dominance percentage */
			market_cap_dominance?: number | null;
			/** List of governments holding crypto */
			governments?: Array<{
				/** Government name */
				name?: string | null;
				/** Government ticker symbol */
				symbol?: string | null;
				/** Country code */
				country?: string | null;
				/** Total crypto holdings */
				total_holdings?: number | null;
				/** Total entry value in USD */
				total_entry_value_usd?: number | null;
				/** Total current value of crypto holdings in USD */
				total_current_value_usd?: number | null;
				/** Percentage of total crypto supply */
				percentage_of_total_supply?: number | null;
			}> | null;
	  };

export type CoinGeckoPublicTreasuryEntity = {
	/** Entity name */
	name?: string | null;
	/** Entity ID */
	id?: string | null;
	/** Entity type: company or government */
	type?: string | null;
	/** Stock market ticker symbol */
	symbol?: string | null;
	/** Country code */
	country?: string | null;
	/** Financial Instrument Global Identifier (FIGI) of the entity */
	figi?: string | null;
	/** Official website URL */
	website_url?: string | null;
	/** Official Twitter handle */
	twitter_screen_name?: string | null;
	/** Total current value of all holdings in USD */
	total_treasury_value_usd?: number | null;
	/** Unrealized profit and loss (current value minus total entry value) */
	unrealized_pnl?: number | null;
	/** Market to net asset value ratio */
	m_nav?: number | null;
	/** Total asset value per share in USD */
	total_asset_value_per_share_usd?: number | null;
	/** List of cryptocurrency assets held by the entity */
	holdings?: Array<{
		/** Coin ID */
		coin_id?: string | null;
		/** Amount of cryptocurrency held */
		amount?: number | null;
		/** Percentage of total crypto supply */
		percentage_of_total_supply?: number | null;
		/** Amount of cryptocurrency per share */
		amount_per_share?: number | null;
		/** Percentage of entity's total treasury value */
		entity_value_usd_percentage?: number | null;
		/** Current value of holdings in USD */
		current_value_usd?: number | null;
		/** Total entry cost in USD */
		total_entry_value_usd?: number | null;
		/** Average entry cost per unit in USD */
		average_entry_value_usd?: number | null;
		/** Unrealized profit and loss for this holding */
		unrealized_pnl?: number | null;
		/** Holding amount changes over different timeframes */
		holding_amount_change?: {
			'7d'?: number | null;
			'14d'?: number | null;
			'30d'?: number | null;
			'90d'?: number | null;
			'1y'?: number | null;
			ytd?: number | null;
		} | null;
		/** Holding change percentages over different timeframes */
		holding_change_percentage?: {
			'7d'?: number | null;
			'14d'?: number | null;
			'30d'?: number | null;
			'90d'?: number | null;
			'1y'?: number | null;
			ytd?: number | null;
		} | null;
	}> | null;
};

export type CoinGeckoPublicTreasuryEntityChart = {
	/** Historical holdings data as [timestamp, amount] pairs */
	holdings?: Array<Array<number>> | null;
	/** Historical holdings value in USD as [timestamp, value_usd] pairs */
	holding_value_in_usd?: Array<Array<number>> | null;
};

export type CoinGeckoPublicTreasuryTransactionHistory = {
	transactions?: Array<{
		/** Transaction date in UNIX timestamp */
		date?: number | null;
		/** Source document URL */
		source_url?: string | null;
		/** Coin ID */
		coin_id?: string | null;
		/** Transaction type */
		type?: string | null;
		/** Net change in holdings after the transaction */
		holding_net_change?: number | null;
		/** Transaction value in USD */
		transaction_value_usd?: number | null;
		/** Total holding balance after the transaction */
		holding_balance?: number | null;
		/** Average entry value in USD after the transaction */
		average_entry_value_usd?: number | null;
	}> | null;
};

export type CoinGeckoRwasID = {
	/** RWA ID */
	id?: string | null;
	/** RWA symbol */
	symbol?: string | null;
	/** RWA name */
	name?: string | null;
	/** RWA asset type */
	asset_type?: string | null;
	/** Image URLs of one of the RWA's tokens */
	image?: {
		/** Thumbnail image URL */
		thumb?: string | null;
		/** Small image URL */
		small?: string | null;
		/** Large image URL */
		large?: string | null;
	} | null;
	/** RWA web slug */
	web_slug?: string | null;
	/** Tokens tracking this RWA */
	tokens?: Array<{
		/** Token ID */
		id?: string | null;
		/** Token symbol */
		symbol?: string | null;
		/** Token name */
		name?: string | null;
		/** Token asset platform and contract address */
		platforms?: Record<string, string> | null;
		/** Token issuer details */
		issuer_details?: {
			/** Issuer ID */
			id?: string | null;
			/** Issuer name */
			name?: string | null;
		} | null;
		/** Perpetuals market data of the token */
		perps_market_data?: {
			/** 24-hour perpetuals trading volume in target currency */
			volume_24h?: number | null;
			/** 24-hour perpetuals open interest in target currency */
			open_interest_24h?: number | null;
		} | null;
	}> | null;
	/** Aggregated tokenized market data */
	tokenized_market_data?: {
		/** Current price in target currency */
		current_price?: number | null;
		/** Market cap in target currency */
		market_cap?: number | null;
		/** Total trading volume in target currency */
		total_volume?: number | null;
		/** 24-hour price high in target currency */
		high_24h?: number | null;
		/** 24-hour price low in target currency */
		low_24h?: number | null;
		/** 24-hour price change in target currency */
		price_change_24h?: number | null;
		/** 24-hour price change percentage */
		price_change_percentage_24h?: number | null;
		/** 24-hour market cap change in target currency */
		market_cap_change_24h?: number | null;
		/** 24-hour market cap change percentage */
		market_cap_change_percentage_24h?: number | null;
		/** Last updated timestamp */
		last_updated?: string | null;
		/** Sparkline price data for the last 7 days */
		sparkline_in_7d?: {
			/** Array of price values */
			price?: Array<number> | null;
		} | null;
		/** 1-hour price change percentage in target currency */
		price_change_percentage_1h_in_currency?: number | null;
		/** 24-hour price change percentage in target currency */
		price_change_percentage_24h_in_currency?: number | null;
		/** 7-day price change percentage in target currency */
		price_change_percentage_7d_in_currency?: number | null;
		/** 14-day price change percentage in target currency */
		price_change_percentage_14d_in_currency?: number | null;
		/** 30-day price change percentage in target currency */
		price_change_percentage_30d_in_currency?: number | null;
		/** 200-day price change percentage in target currency */
		price_change_percentage_200d_in_currency?: number | null;
		/** 1-year price change percentage in target currency */
		price_change_percentage_1y_in_currency?: number | null;
	} | null;
	/** Aggregated perpetuals market data */
	perps_market_data?: {
		/** 24-hour perpetuals trading volume in target currency */
		volume_24h?: number | null;
		/** 24-hour perpetuals open interest in target currency */
		open_interest_24h?: number | null;
	} | null;
	/** Last updated timestamp */
	last_updated?: string | null;
};

export type CoinGeckoRwasIssuersID = {
	/** Issuer ID */
	id?: string | null;
	/** Issuer name */
	name?: string | null;
	/** Issuer market cap in USD */
	market_cap?: number | null;
	/** 24-hour issuer market cap change in USD */
	market_cap_change_24h?: number | null;
	/** 24-hour issuer trading volume in USD */
	volume_24h?: number | null;
	/** Issuer image URLs */
	image?: {
		/** Thumbnail image URL */
		thumb?: string | null;
		/** Small image URL */
		small?: string | null;
		/** Large image URL */
		large?: string | null;
	} | null;
	/** Tokens issued by this issuer */
	tokens?: Array<{
		/** Token ID */
		id?: string | null;
		/** Token symbol */
		symbol?: string | null;
		/** Token name */
		name?: string | null;
		/** Token asset platform and contract address */
		platforms?: Record<string, string> | null;
	}> | null;
	/** Issuer last updated timestamp */
	updated_at?: string | null;
};

export type CoinGeckoRwasIssuersList = Array<{
	/** Issuer ID */
	id?: string | null;
	/** Issuer name */
	name?: string | null;
}>;

export type CoinGeckoRwasList = Array<{
	/** RWA ID */
	id?: string | null;
	/** RWA symbol */
	symbol?: string | null;
	/** RWA name */
	name?: string | null;
	/** RWA asset type */
	asset_type?: string | null;
}>;

export type CoinGeckoRwasMarkets = Array<{
	/** RWA ID */
	id?: string | null;
	/** RWA symbol */
	symbol?: string | null;
	/** RWA name */
	name?: string | null;
	/** RWA asset type */
	asset_type?: string | null;
	/** Large image URL of the token with the largest market cap */
	image?: string | null;
	/** Aggregated tokenized market data */
	tokenized_market_data?: {
		/** Current price in target currency */
		current_price?: number | null;
		/** Market cap in target currency */
		market_cap?: number | null;
		/** Total trading volume in target currency */
		total_volume?: number | null;
		/** 24-hour price high in target currency */
		high_24h?: number | null;
		/** 24-hour price low in target currency */
		low_24h?: number | null;
		/** 24-hour price change in target currency */
		price_change_24h?: number | null;
		/** 24-hour price change percentage */
		price_change_percentage_24h?: number | null;
		/** 24-hour market cap change in target currency */
		market_cap_change_24h?: number | null;
		/** 24-hour market cap change percentage */
		market_cap_change_percentage_24h?: number | null;
		/** Last updated timestamp */
		last_updated?: string | null;
		/** Sparkline price data for the last 7 days */
		sparkline_in_7d?: {
			/** Array of price values */
			price?: Array<number> | null;
		} | null;
		/** 1-hour price change percentage in target currency */
		price_change_percentage_1h_in_currency?: number | null;
		/** 24-hour price change percentage in target currency */
		price_change_percentage_24h_in_currency?: number | null;
		/** 7-day price change percentage in target currency */
		price_change_percentage_7d_in_currency?: number | null;
		/** 14-day price change percentage in target currency */
		price_change_percentage_14d_in_currency?: number | null;
		/** 30-day price change percentage in target currency */
		price_change_percentage_30d_in_currency?: number | null;
		/** 200-day price change percentage in target currency */
		price_change_percentage_200d_in_currency?: number | null;
		/** 1-year price change percentage in target currency */
		price_change_percentage_1y_in_currency?: number | null;
	} | null;
}>;

export type CoinGeckoSearch = {
	coins?: Array<{
		/** Coin ID */
		id?: string | null;
		/** Coin name */
		name?: string | null;
		/** Coin API symbol */
		api_symbol?: string | null;
		/** Coin symbol */
		symbol?: string | null;
		/** Coin market cap rank */
		market_cap_rank?: number | null;
		/** Coin thumb image URL */
		thumb?: string | null;
		/** Coin large image URL */
		large?: string | null;
	}> | null;
	rwas?: Array<{
		/** RWA ID */
		id?: string | null;
		/** RWA name */
		name?: string | null;
		/** RWA symbol */
		symbol?: string | null;
		/** RWA asset type */
		asset_type?: string | null;
	}> | null;
	exchanges?: Array<{
		/** Exchange ID */
		id?: string | null;
		/** Exchange name */
		name?: string | null;
		/** Exchange market type */
		market_type?: string | null;
		/** Exchange thumb image URL */
		thumb?: string | null;
		/** Exchange large image URL */
		large?: string | null;
	}> | null;
	icos?: Array<Record<string, CoinGeckoJsonValue>> | null;
	categories?: Array<{
		/** Category ID */
		id?: string | null;
		/** Category name */
		name?: string | null;
	}> | null;
	nfts?: Array<{
		/** NFT collection ID */
		id?: string | null;
		/** NFT collection name */
		name?: string | null;
		/** NFT collection symbol */
		symbol?: string | null;
		/** NFT collection thumb image URL */
		thumb?: string | null;
	}> | null;
};

export type CoinGeckoSimplePrice = Record<
	string,
	{
		/** Price in the target currency */
		usd?: number | null;
		/** Market capitalization in the target currency */
		usd_market_cap?: number | null;
		/** 24-hour trading volume in the target currency */
		usd_24h_vol?: number | null;
		/** 24-hour price change percentage in the target currency */
		usd_24h_change?: number | null;
		/** Last updated timestamp in UNIX seconds */
		last_updated_at?: number | null;
	}
>;

export type CoinGeckoSupportedCurrencies = Array<string>;

export type CoinGeckoTokenData = {
	data?: CoinGeckoTokenItem | null;
	/** Included top pool data, present when include=top_pools is specified */
	included?: Array<{
		id?: string | null;
		type?: string | null;
		attributes?: {
			base_token_price_usd?: string | null;
			base_token_price_native_currency?: string | null;
			/** Base token balance in pool */
			base_token_balance?: string | null;
			/** Base token liquidity in USD */
			base_token_liquidity_usd?: string | null;
			quote_token_price_usd?: string | null;
			quote_token_price_native_currency?: string | null;
			/** Quote token balance in pool */
			quote_token_balance?: string | null;
			/** Quote token liquidity in USD */
			quote_token_liquidity_usd?: string | null;
			base_token_price_quote_token?: string | null;
			quote_token_price_base_token?: string | null;
			address?: string | null;
			name?: string | null;
			pool_created_at?: string | null;
			token_price_usd?: string | null;
			fdv_usd?: string | null;
			market_cap_usd?: string | null;
			price_change_percentage?: {
				m5?: string | null;
				m15?: string | null;
				m30?: string | null;
				h1?: string | null;
				h6?: string | null;
				h24?: string | null;
			} | null;
			transactions?: {
				m5?: {
					buys?: number | null;
					sells?: number | null;
					buyers?: number | null;
					sellers?: number | null;
				} | null;
				m15?: {
					buys?: number | null;
					sells?: number | null;
					buyers?: number | null;
					sellers?: number | null;
				} | null;
				m30?: {
					buys?: number | null;
					sells?: number | null;
					buyers?: number | null;
					sellers?: number | null;
				} | null;
				h1?: {
					buys?: number | null;
					sells?: number | null;
					buyers?: number | null;
					sellers?: number | null;
				} | null;
				h6?: {
					buys?: number | null;
					sells?: number | null;
					buyers?: number | null;
					sellers?: number | null;
				} | null;
				h24?: {
					buys?: number | null;
					sells?: number | null;
					buyers?: number | null;
					sellers?: number | null;
				} | null;
			} | null;
			volume_usd?: {
				m5?: string | null;
				m15?: string | null;
				m30?: string | null;
				h1?: string | null;
				h6?: string | null;
				h24?: string | null;
			} | null;
			reserve_in_usd?: string | null;
			last_trade_timestamp?: string | null;
		} | null;
		relationships?: {
			base_token?: {
				data?: {
					id?: string | null;
					type?: string | null;
				} | null;
			} | null;
			quote_token?: {
				data?: {
					id?: string | null;
					type?: string | null;
				} | null;
			} | null;
			dex?: {
				data?: {
					id?: string | null;
					type?: string | null;
				} | null;
			} | null;
		} | null;
	}> | null;
};

export type CoinGeckoTokenInfo = {
	data?: CoinGeckoTokenInfoItem | null;
};

export type CoinGeckoTokenInfoItem = {
	/** Token identifier */
	id?: string | null;
	/** Resource type */
	type?: string | null;
	attributes?: {
		/** Token contract address */
		address?: string | null;
		/** Token name */
		name?: string | null;
		/** Token symbol */
		symbol?: string | null;
		/** Token decimals */
		decimals?: number | null;
		/** Token image URL */
		image_url?: string | null;
		/** Token image URLs in different sizes */
		image?: {
			thumb?: string | null;
			small?: string | null;
			large?: string | null;
		} | null;
		/** Token banner image URL */
		banner_image_url?: string | null;
		/** CoinGecko coin ID */
		coingecko_coin_id?: string | null;
		/** Token websites */
		websites?: Array<string> | null;
		/** Discord URL */
		discord_url?: string | null;
		/** Farcaster URL */
		farcaster_url?: string | null;
		/** Zora URL */
		zora_url?: string | null;
		/** Telegram handle */
		telegram_handle?: string | null;
		/** Twitter handle */
		twitter_handle?: string | null;
		/** Token description */
		description?: string | null;
		/** GeckoTerminal trust score */
		gt_score?: number | null;
		/** GeckoTerminal trust score breakdown */
		gt_score_details?: {
			pool?: number | null;
			transaction?: number | null;
			creation?: number | null;
			info?: number | null;
			holders?: number | null;
		} | null;
		/** Whether the token is verified on GeckoTerminal */
		gt_verified?: boolean | null;
		/** Token categories */
		categories?: Array<string> | null;
		/** GeckoTerminal category IDs */
		gt_category_ids?: Array<string> | null;
		/** Token holder information */
		holders?: {
			/** Number of holders */
			count?: number | null;
			/** Holder distribution percentage (keys vary by chain, e.g. top_10, 11_30, 31_50, rest) */
			distribution_percentage?: Record<string, string> | null;
			/** Last updated timestamp */
			last_updated?: string | null;
		} | null;
		/** Mint authority status */
		mint_authority?: string | null;
		/** Freeze authority status */
		freeze_authority?: string | null;
		/** Whether the token is a honeypot (boolean or 'unknown') */
		is_honeypot?: (boolean | string) | null;
		/** Whether the token's name or symbol matches the GeckoTerminal NSFW keyword list */
		is_nsfw?: boolean | null;
		/** Developer wallet address */
		developer_address?: string | null;
		/** Developer holding as a percentage of total supply */
		developer_holding_percentage?: string | null;
		/** Launchpad details for pump-style tokens */
		launchpad_details?: {
			graduation_percentage?: number | null;
			completed?: boolean | null;
			completed_at?: string | null;
			migrated_destination_pool_address?: string | null;
		} | null;
	} | null;
};

export type CoinGeckoTokenInfoRecentlyUpdated = {
	data?: Array<{
		/** Token identifier */
		id?: string | null;
		/** Resource type */
		type?: string | null;
		attributes?: {
			/** Token contract address */
			address?: string | null;
			/** Token name */
			name?: string | null;
			/** Token symbol */
			symbol?: string | null;
			/** Token decimals */
			decimals?: number | null;
			/** Token image URL */
			image_url?: string | null;
			/** CoinGecko coin ID */
			coingecko_coin_id?: string | null;
			/** Token websites */
			websites?: Array<string> | null;
			/** Discord URL */
			discord_url?: string | null;
			/** Farcaster URL */
			farcaster_url?: string | null;
			/** Zora URL */
			zora_url?: string | null;
			/** Telegram handle */
			telegram_handle?: string | null;
			/** Twitter handle */
			twitter_handle?: string | null;
			/** Token description */
			description?: string | null;
			/** GeckoTerminal trust score */
			gt_score?: number | null;
			/** Metadata last updated timestamp */
			metadata_updated_at?: string | null;
		} | null;
		relationships?: {
			network?: {
				data?: {
					id?: string | null;
					type?: string | null;
				} | null;
			} | null;
		} | null;
	}> | null;
	/** Included network data, present when include=network is specified */
	included?: Array<{
		id?: string | null;
		type?: string | null;
		attributes?: {
			name?: string | null;
			coingecko_asset_platform_id?: string | null;
		} | null;
	}> | null;
};

export type CoinGeckoTokenItem = {
	/** Token identifier */
	id?: string | null;
	/** Resource type */
	type?: string | null;
	attributes?: {
		/** Token contract address */
		address?: string | null;
		/** Token name */
		name?: string | null;
		/** Token symbol */
		symbol?: string | null;
		/** Token decimals */
		decimals?: number | null;
		/** Token image URL */
		image_url?: string | null;
		/** CoinGecko coin ID */
		coingecko_coin_id?: string | null;
		/** Token total supply */
		total_supply?: string | null;
		/** Normalized token total supply */
		normalized_total_supply?: string | null;
		/** Token price in USD */
		price_usd?: string | null;
		/** Fully diluted valuation in USD */
		fdv_usd?: string | null;
		/** Total reserve in USD across all pools */
		total_reserve_in_usd?: string | null;
		/** Volume in USD */
		volume_usd?: {
			h24?: string | null;
		} | null;
		/** Market cap in USD */
		market_cap_usd?: string | null;
		/** Last trade timestamp in UNIX */
		last_trade_timestamp?: string | null;
		/** Launchpad details for pump-style tokens */
		launchpad_details?: {
			graduation_percentage?: number | null;
			completed?: boolean | null;
			completed_at?: string | null;
			migrated_destination_pool_address?: string | null;
		} | null;
	} | null;
	relationships?: {
		top_pools?: {
			data?: Array<{
				id?: string | null;
				type?: string | null;
			}> | null;
		} | null;
	} | null;
};

export type CoinGeckoTokenLists = {
	/** Token list name */
	name?: string | null;
	/** Token list logo URL */
	logoURI?: string | null;
	/** Token list keywords */
	keywords?: Array<string> | null;
	/** Token list generation timestamp */
	timestamp?: string | null;
	/** List of tokens */
	tokens?: Array<{
		/** Chainlist's chain ID */
		chainId?: number | null;
		/** Token contract address */
		address?: string | null;
		/** Token name */
		name?: string | null;
		/** Token symbol */
		symbol?: string | null;
		/** Token decimals */
		decimals?: number | null;
		/** Token image URL */
		logoURI?: string | null;
	}> | null;
	/** Token list version */
	version?: {
		/** Major version */
		major?: number | null;
		/** Minor version */
		minor?: number | null;
		/** Patch version */
		patch?: number | null;
	} | null;
};

export type CoinGeckoTrades = {
	data?: Array<{
		/** Trade identifier */
		id?: string | null;
		/** Resource type */
		type?: string | null;
		attributes?: {
			/** Block number of the trade */
			block_number?: number | null;
			/** Transaction hash */
			tx_hash?: string | null;
			/** Transaction sender address */
			tx_from_address?: string | null;
			/** Amount of token sent */
			from_token_amount?: string | null;
			/** Amount of token received */
			to_token_amount?: string | null;
			/** Price of from-token in currency token */
			price_from_in_currency_token?: string | null;
			/** Price of to-token in currency token */
			price_to_in_currency_token?: string | null;
			/** Price of from-token in USD */
			price_from_in_usd?: string | null;
			/** Price of to-token in USD */
			price_to_in_usd?: string | null;
			/** Block timestamp */
			block_timestamp?: string | null;
			/** Trade kind (buy or sell) */
			kind?: string | null;
			/** Trade volume in USD */
			volume_in_usd?: string | null;
			/** From-token contract address */
			from_token_address?: string | null;
			/** To-token contract address */
			to_token_address?: string | null;
			/** Whether the trade is flagged as anomalous */
			is_anomalous?: boolean | null;
		} | null;
	}> | null;
};

export type CoinGeckoTrendingSearch = {
	coins?: Array<{
		item?: {
			/** Coin ID */
			id?: string | null;
			/** Coin internal ID */
			coin_id?: number | null;
			/** Coin name */
			name?: string | null;
			/** Coin symbol */
			symbol?: string | null;
			/** Coin market cap rank */
			market_cap_rank?: number | null;
			/** Coin thumb image URL */
			thumb?: string | null;
			/** Coin small image URL */
			small?: string | null;
			/** Coin large image URL */
			large?: string | null;
			/** Coin web slug */
			slug?: string | null;
			/** Coin price in BTC */
			price_btc?: number | null;
			/** Coin trending rank (0-based) */
			score?: number | null;
			data?: {
				/** Coin price in USD */
				price?: number | null;
				/** Coin price in BTC */
				price_btc?: string | null;
				/** Coin price change percentage in 24 hours by currency */
				price_change_percentage_24h?: Record<string, number> | null;
				/** Coin market cap in USD */
				market_cap?: string | null;
				/** Coin market cap in BTC */
				market_cap_btc?: string | null;
				/** Coin total volume in USD */
				total_volume?: string | null;
				/** Coin total volume in BTC */
				total_volume_btc?: string | null;
				/** Coin sparkline image URL */
				sparkline?: string | null;
				content?: {
					title?: string | null;
					description?: string | null;
				} | null;
			} | null;
		} | null;
	}> | null;
	nfts?: Array<{
		/** NFT collection ID */
		id?: string | null;
		/** NFT collection name */
		name?: string | null;
		/** NFT collection symbol */
		symbol?: string | null;
		/** NFT collection thumb image URL */
		thumb?: string | null;
		/** NFT contract internal ID */
		nft_contract_id?: number | null;
		/** NFT collection native currency symbol */
		native_currency_symbol?: string | null;
		/** NFT collection floor price in native currency */
		floor_price_in_native_currency?: number | null;
		/** NFT collection floor price 24 hours percentage change */
		floor_price_24h_percentage_change?: number | null;
		data?: {
			/** NFT collection floor price */
			floor_price?: string | null;
			/** NFT collection floor price in USD 24 hours percentage change */
			floor_price_in_usd_24h_percentage_change?: string | null;
			/** NFT collection volume in 24 hours */
			h24_volume?: string | null;
			/** NFT collection 24 hours average sale price */
			h24_average_sale_price?: string | null;
			/** NFT collection sparkline image URL */
			sparkline?: string | null;
			content?: {
				title?: string | null;
				description?: string | null;
			} | null;
		} | null;
	}> | null;
	categories?: Array<{
		/** Category ID */
		id?: number | null;
		/** Category name */
		name?: string | null;
		/** Top 3 coins image URLs in the category */
		top_3_coins_images?: Array<string> | null;
		/** Category market cap 1 hour change */
		market_cap_1h_change?: number | null;
		/** Category web slug */
		slug?: string | null;
		/** Number of coins in the category */
		coins_count?: string | null;
		data?: {
			/** Category market cap */
			market_cap?: number | null;
			/** Category market cap in BTC */
			market_cap_btc?: number | null;
			/** Category total volume */
			total_volume?: number | null;
			/** Category total volume in BTC */
			total_volume_btc?: number | null;
			/** Category market cap change percentage in 24 hours by currency */
			market_cap_change_percentage_24h?: Record<string, number> | null;
			/** Category sparkline image URL */
			sparkline?: string | null;
		} | null;
	}> | null;
};

export type CoinGeckoOperationInputs = {
	'categories.list': Record<string, never>;
	'categories.markets': {
		/** Sort results by field. Default: `market_cap_desc` */
		order?:
			| 'market_cap_desc'
			| 'market_cap_asc'
			| 'name_desc'
			| 'name_asc'
			| 'market_cap_change_24h_desc'
			| 'market_cap_change_24h_asc';
	};
	'coins.get': {
		/** Coin ID. *refers to [`/coins/list`](/reference/coins-list) */
		id: string;
		/** Include all localized languages in the response. Default: true */
		localization?: boolean;
		/** Include tickers data. Default: true */
		tickers?: boolean;
		/** Include market data. Default: true */
		market_data?: boolean;
		/** Include community data. Deprecated: has no effect as of 28 August 2026; the `community_data` object is no longer returned. */
		community_data?: boolean;
		/** Include developer data. Deprecated: has no effect as of 28 August 2026; the `developer_data` object is no longer returned. */
		developer_data?: boolean;
		/** Include sparkline 7-day data. Default: false */
		sparkline?: boolean;
		/** Include categories details. Default: false */
		include_categories_details?: boolean;
		/** Set to `symbol` to display DEX pair base and target as symbols. Default: `contract_address` */
		dex_pair_format?: 'contract_address' | 'symbol';
	};
	'coins.history': {
		/** Coin ID. *refers to [`/coins/list`](/reference/coins-list). */
		id: string;
		/** The date of data snapshot. Format: `dd-mm-yyyy` */
		date: string;
		/** Include all the localized languages in response. Default: true */
		localization?: boolean;
	};
	'coins.list': {
		/** Include platform and token's contract addresses. Default: false */
		include_platform?: boolean;
		/** Filter by status of coins. Default: active */
		status?: 'active' | 'inactive';
	};
	'coins.marketChart': {
		/** Coin ID. *refers to [`/coins/list`](/reference/coins-list). */
		id: string;
		/** Target currency of market data. *refers to [`/simple/supported_vs_currencies`](/reference/simple-supported-currencies). */
		vs_currency: string;
		/** Data up to number of days ago. You may use any integer or `max` for number of days. */
		days: string;
		/** Data interval, leave empty for auto granularity. */
		interval?: 'hourly' | 'daily';
		/** Decimal place for currency price value. */
		precision?:
			| 'full'
			| '0'
			| '1'
			| '2'
			| '3'
			| '4'
			| '5'
			| '6'
			| '7'
			| '8'
			| '9'
			| '10'
			| '11'
			| '12'
			| '13'
			| '14'
			| '15'
			| '16'
			| '17'
			| '18';
	};
	'coins.marketChartRange': {
		/** Coin ID. *refers to [`/coins/list`](/reference/coins-list). */
		id: string;
		/** Target currency of market data. *refers to [`/simple/supported_vs_currencies`](/reference/simple-supported-currencies). */
		vs_currency: string;
		/** Starting date in UNIX timestamp. */
		from: number;
		/** Ending date in UNIX timestamp. */
		to: number;
		/** Data interval, leave empty for auto granularity. */
		interval?: 'hourly' | 'daily';
		/** Decimal place for currency price value. */
		precision?:
			| 'full'
			| '0'
			| '1'
			| '2'
			| '3'
			| '4'
			| '5'
			| '6'
			| '7'
			| '8'
			| '9'
			| '10'
			| '11'
			| '12'
			| '13'
			| '14'
			| '15'
			| '16'
			| '17'
			| '18';
	};
	'coins.markets': {
		/** Target currency of coins and market data. *refers to [`/simple/supported_vs_currencies`](/reference/simple-supported-currencies) */
		vs_currency: string;
		/** Coins' IDs, comma-separated if querying more than 1 coin. *refers to [`/coins/list`](/reference/coins-list) */
		ids?: string;
		/** Coins' names, comma-separated if querying more than 1 coin. */
		names?: string;
		/** Coins' symbols, comma-separated if querying more than 1 coin. */
		symbols?: string;
		/** For `symbols` lookups, specify `all` to include all matching tokens. Default `top` returns top-ranked tokens by market cap or volume. */
		include_tokens?: 'top' | 'all';
		/** Filter based on coins' category. *refers to [`/coins/categories/list`](/reference/coins-categories-list) */
		category?: string;
		/** Sort result by field. Default: market_cap_desc */
		order?:
			| 'market_cap_asc'
			| 'market_cap_desc'
			| 'volume_asc'
			| 'volume_desc'
			| 'id_asc'
			| 'id_desc';
		/** Total results per page. Default: 100 Valid values: 1...250 */
		per_page?: number;
		/** Page through results. Default: 1 */
		page?: number;
		/** Include sparkline 7-day data. Default: false */
		sparkline?: boolean;
		/** Include price change percentage timeframe, comma-separated if querying more than 1 timeframe. Valid values: `1h`, `24h`, `7d`, `14d`, `30d`, `200d`, `1y` */
		price_change_percentage?: string;
		/** Language background. Default: en */
		locale?:
			| 'ar'
			| 'bg'
			| 'cs'
			| 'da'
			| 'de'
			| 'el'
			| 'en'
			| 'es'
			| 'fi'
			| 'fr'
			| 'he'
			| 'hi'
			| 'hr'
			| 'hu'
			| 'id'
			| 'it'
			| 'ja'
			| 'ko'
			| 'lt'
			| 'nl'
			| 'no'
			| 'pl'
			| 'pt'
			| 'ro'
			| 'ru'
			| 'sk'
			| 'sl'
			| 'sv'
			| 'th'
			| 'tr'
			| 'uk'
			| 'vi'
			| 'zh'
			| 'zh-tw';
		/** Decimal places for currency price value */
		precision?:
			| 'full'
			| '0'
			| '1'
			| '2'
			| '3'
			| '4'
			| '5'
			| '6'
			| '7'
			| '8'
			| '9'
			| '10'
			| '11'
			| '12'
			| '13'
			| '14'
			| '15'
			| '16'
			| '17'
			| '18';
		/** Include rehypothecated tokens in results. When true, returns `market_cap_rank_with_rehypothecated` field. Default: false */
		include_rehypothecated?: boolean;
	};
	'coins.ohlc': {
		/** Coin ID. *refers to [`/coins/list`](/reference/coins-list). */
		id: string;
		/** Target currency of price data. *refers to [`/simple/supported_vs_currencies`](/reference/simple-supported-currencies). */
		vs_currency: string;
		/** Data up to number of days ago. */
		days: '1' | '7' | '14' | '30' | '90' | '180' | '365';
		/** Decimal place for currency price value. */
		precision?:
			| 'full'
			| '0'
			| '1'
			| '2'
			| '3'
			| '4'
			| '5'
			| '6'
			| '7'
			| '8'
			| '9'
			| '10'
			| '11'
			| '12'
			| '13'
			| '14'
			| '15'
			| '16'
			| '17'
			| '18';
	};
	'coins.tickers': {
		/** Coin ID. *refers to [`/coins/list`](/reference/coins-list) */
		id: string;
		/** Exchange ID. *refers to [`/exchanges/list`](/reference/exchanges-list) */
		exchange_ids?: string;
		/** Include exchange logo. Default: false */
		include_exchange_logo?: boolean;
		/** Page through results */
		page?: number;
		/** Sort the order of responses. Default: volume_desc */
		order?:
			| 'last_traded_at_desc'
			| 'last_traded_at_asc'
			| 'volume_desc'
			| 'volume_asc';
		/** Include 2% orderbook depth, i.e. `cost_to_move_up_usd` and `cost_to_move_down_usd`. Default: false */
		depth?: boolean;
		/** Set to `symbol` to display DEX pair base and target as symbols. Default: `contract_address` */
		dex_pair_format?: 'contract_address' | 'symbol';
	};
	'contracts.get': {
		/** Asset platform ID. *refers to [`/asset_platforms`](/reference/asset-platforms-list). */
		id: string;
		/** The contract address of token. */
		contract_address: string;
	};
	'contracts.marketChart': {
		/** Asset platform ID. *refers to [`/asset_platforms`](/reference/asset-platforms-list). */
		id: string;
		/** The contract address of token. */
		contract_address: string;
		/** Target currency of market data. *refers to [`/simple/supported_vs_currencies`](/reference/simple-supported-currencies). */
		vs_currency: string;
		/** Data up to number of days ago. You may use any integer or `max` for number of days. */
		days: string;
		/** Data interval, leave empty for auto granularity. */
		interval?: 'daily' | 'hourly';
		/** Decimal place for currency price value. */
		precision?:
			| 'full'
			| '0'
			| '1'
			| '2'
			| '3'
			| '4'
			| '5'
			| '6'
			| '7'
			| '8'
			| '9'
			| '10'
			| '11'
			| '12'
			| '13'
			| '14'
			| '15'
			| '16'
			| '17'
			| '18';
	};
	'contracts.marketChartRange': {
		/** Asset platform ID. *refers to [`/asset_platforms`](/reference/asset-platforms-list). */
		id: string;
		/** The contract address of token. */
		contract_address: string;
		/** Target currency of market data. *refers to [`/simple/supported_vs_currencies`](/reference/simple-supported-currencies). */
		vs_currency: string;
		/** Starting date in UNIX timestamp. */
		from: number;
		/** Ending date in UNIX timestamp. */
		to: number;
		/** Decimal place for currency price value. */
		precision?:
			| 'full'
			| '0'
			| '1'
			| '2'
			| '3'
			| '4'
			| '5'
			| '6'
			| '7'
			| '8'
			| '9'
			| '10'
			| '11'
			| '12'
			| '13'
			| '14'
			| '15'
			| '16'
			| '17'
			| '18';
	};
	'derivatives.exchangeIds': Record<string, never>;
	'derivatives.exchanges': {
		/** Sort order of responses. Default: `open_interest_btc_desc` */
		order?:
			| 'name_asc'
			| 'name_desc'
			| 'open_interest_btc_asc'
			| 'open_interest_btc_desc'
			| 'trade_volume_24h_btc_asc'
			| 'trade_volume_24h_btc_desc';
		/** Total results per page. */
		per_page?: number;
		/** Page through results. Default value: 1 */
		page?: number;
	};
	'derivatives.getExchange': {
		/** Derivative exchange ID. *refers to [`/derivatives/exchanges/list`](/reference/derivatives-exchanges-list). */
		id: string;
		/** Include tickers data. Default: tickers data is not included. */
		include_tickers?: 'all' | 'unexpired';
	};
	'derivatives.tickers': {
		/** Coins' IDs, comma-separated if querying more than 1 coin. *refers to [`/coins/list`](/reference/coins-list) */
		coin_ids?: string;
		/** RWAs' IDs, comma-separated if querying more than 1 RWA. *refers to [`/rwas/list`](/reference/rwas-list) */
		rwa_ids?: string;
		/** Derivatives exchanges' IDs, comma-separated if querying more than 1 exchange. *refers to [`/derivatives/exchanges/list`](/reference/derivatives-exchanges-list) */
		exchange_ids?: string;
		/** Filter by contract type. */
		contract_type?: 'perpetual' | 'futures';
		/** Page through results. Default: 1 */
		page?: number;
		/** Total results per page. Default: 100 Valid values: 1...250 */
		per_page?: number;
		/** Sort result by field. */
		order?:
			| 'open_interest_desc'
			| 'open_interest_asc'
			| 'volume_desc'
			| 'volume_asc';
	};
	'derivatives.underlyings': {
		/** Filter by underlying type. */
		underlying_type?: 'coin' | 'rwa';
	};
	'exchanges.get': {
		/** Exchange ID. *refers to [`/exchanges/list`](/reference/exchanges-list). */
		id: string;
		/** Set to `symbol` to display DEX pair base and target as symbols. Default: `contract_address` */
		dex_pair_format?: 'contract_address' | 'symbol';
	};
	'exchanges.ids': {
		/** Filter by status of exchanges. Default: `active` */
		status?: 'active' | 'inactive';
	};
	'exchanges.list': {
		/** Total results per page. Default: 100. Valid values: 1...250 */
		per_page?: number;
		/** Page through results. Default: 1 */
		page?: number;
	};
	'exchanges.tickers': {
		/** Exchange ID. *refers to [`/exchanges/list`](/reference/exchanges-list). */
		id: string;
		/** Filter tickers by coin IDs, comma-separated if querying more than 1 coin. *refers to [`/coins/list`](/reference/coins-list). */
		coin_ids?: string;
		/** Include exchange logo. Default: false */
		include_exchange_logo?: boolean;
		/** Page through results. */
		page?: number;
		/** Include 2% orderbook depth (cost_to_move_up_usd and cost_to_move_down_usd). Default: false */
		depth?: boolean;
		/** Sort the order of responses. Default: `volume_desc` */
		order?:
			| 'market_cap_asc'
			| 'market_cap_desc'
			| 'last_traded_at_desc'
			| 'last_traded_at_asc'
			| 'volume_desc'
			| 'volume_asc'
			| 'base_target';
		/** Set to `symbol` to display DEX pair base and target as symbols. Default: `contract_address` */
		dex_pair_format?: 'contract_address' | 'symbol';
	};
	'exchanges.volumeChart': {
		/** Exchange ID or derivative exchange ID. *refers to [`/exchanges/list`](/reference/exchanges-list) or [`/derivatives/exchanges/list`](/reference/derivatives-exchanges-list). */
		id: string;
		/** Data up to number of days ago. */
		days: '1' | '7' | '14' | '30' | '90' | '180' | '365';
	};
	'markets.defi': Record<string, never>;
	'markets.exchangeRates': Record<string, never>;
	'markets.global': Record<string, never>;
	'nfts.byContract': {
		/** Asset platform ID. *refers to [`/asset_platforms`](/reference/asset-platforms-list). */
		asset_platform_id: string;
		/** Contract address of the NFT collection. */
		contract_address: string;
	};
	'nfts.get': {
		/** NFT collection ID. *refers to [`/nfts/list`](/reference/nfts-list). */
		id: string;
	};
	'nfts.list': {
		/** Sort order of responses. */
		order?:
			| 'h24_volume_usd_asc'
			| 'h24_volume_usd_desc'
			| 'h24_volume_native_asc'
			| 'h24_volume_native_desc'
			| 'floor_price_native_asc'
			| 'floor_price_native_desc'
			| 'market_cap_native_asc'
			| 'market_cap_native_desc'
			| 'market_cap_usd_asc'
			| 'market_cap_usd_desc';
		/** Total results per page. Valid values: 1...250 */
		per_page?: number;
		/** Page through results. */
		page?: number;
	};
	'onchain.dexes': {
		/** Network ID. *refers to [`/onchain/networks`](/reference/networks-list). */
		network: string;
		/** Page through results. Default value: 1 */
		page?: number;
	};
	'onchain.getPool': {
		/** Network ID. *refers to [`/onchain/networks`](/reference/networks-list). */
		network: string;
		/** Pool address. */
		address: string;
		/** Attributes to include, comma-separated if more than one. Available values: `base_token`, `quote_token`, `dex` */
		include?: string;
		/** Include volume breakdown. Default: `false` */
		include_volume_breakdown?: boolean;
		/** Include pool composition. Default: `false` */
		include_composition?: boolean;
	};
	'onchain.getPools': {
		/** Network ID. *refers to [`/onchain/networks`](/reference/networks-list). */
		network: string;
		/** Pool contract address, comma-separated if more than one pool contract address. */
		addresses: string;
		/** Attributes to include, comma-separated if more than one. Available values: `base_token`, `quote_token`, `dex` */
		include?: string;
		/** Include volume breakdown. Default: `false` */
		include_volume_breakdown?: boolean;
		/** Include pool composition. Default: `false` */
		include_composition?: boolean;
	};
	'onchain.getToken': {
		/** Network ID. *refers to [`/onchain/networks`](/reference/networks-list). */
		network: string;
		/** Token contract address. */
		address: string;
		/** Attributes to include. */
		include?: 'top_pools';
		/** Include pool composition. Default: `false` */
		include_composition?: boolean;
		/** Include token data from inactive pools using the most recent swap. Default: `false` */
		include_inactive_source?: boolean;
	};
	'onchain.getTokens': {
		/** Network ID. *refers to [`/onchain/networks`](/reference/networks-list). */
		network: string;
		/** Token contract address, comma-separated if more than one token contract address. */
		addresses: string;
		/** Attributes to include. */
		include?: 'top_pools';
		/** Include pool composition. Default: `false` */
		include_composition?: boolean;
		/** Include tokens from inactive pools using the most recent swap. Default: `false` */
		include_inactive_source?: boolean;
	};
	'onchain.networks': {
		/** Page through results. Default value: 1 */
		page?: number;
	};
	'onchain.newNetworkPools': {
		/** Network ID. *refers to [`/onchain/networks`](/reference/networks-list). */
		network: string;
		/** Attributes to include, comma-separated if more than one. Available values: `base_token`, `quote_token`, `dex` */
		include?: string;
		/** Page through results. Default value: 1 */
		page?: number;
		/** Include GeckoTerminal community data (sentiment votes, suspicious reports). Default: `false` */
		include_gt_community_data?: boolean;
	};
	'onchain.newPools': {
		/** Attributes to include, comma-separated if more than one. Available values: `base_token`, `quote_token`, `dex`, `network` */
		include?: string;
		/** Page through results. Default value: 1 */
		page?: number;
		/** Include GeckoTerminal community data (sentiment votes, suspicious reports). Default: `false` */
		include_gt_community_data?: boolean;
	};
	'onchain.ohlcv': {
		/** Network ID. *refers to [`/onchain/networks`](/reference/networks-list). */
		network: string;
		/** Pool contract address. */
		pool_address: string;
		/** Timeframe of the OHLCV chart. */
		timeframe: 'day' | 'hour' | 'minute';
		/** Time period to aggregate each OHLCV. Available values (day): `1` Available values (hour): `1`, `4`, `12` Available values (minute): `1`, `5`, `15` Default value: 1 */
		aggregate?: string;
		/** Return OHLCV data up to and including the candle that contains this timestamp (integer seconds since epoch). That candle covers its full interval, so it may include trades after this timestamp. */
		before_timestamp?: number;
		/** Number of OHLCV results to return, maximum 1000. Default value: 100 */
		limit?: number;
		/** Return OHLCV in USD or quote token. Default: `usd` */
		currency?: 'usd' | 'token';
		/** Return OHLCV for token, use this to invert the chart. Available values: `base`, `quote`, or token address. Default: `base` */
		token?: string;
		/** Include empty intervals with no trade data. Default: `false` */
		include_empty_intervals?: boolean;
	};
	'onchain.poolTokenInfo': {
		/** Network ID. *refers to [`/onchain/networks`](/reference/networks-list). */
		network: string;
		/** Pool contract address. */
		pool_address: string;
		/** Attributes to include. */
		include?: 'pool';
	};
	'onchain.recentTokenUpdates': {
		/** Attributes for related resources to include. */
		include?: 'network';
		/** Filter tokens by provided network. *refers to [`/onchain/networks`](/reference/networks-list). */
		network?: string;
	};
	'onchain.searchPools': {
		/** Search query: pool contract address, token name, token symbol, or token contract address. */
		query?: string;
		/** Network ID. *refers to [`/onchain/networks`](/reference/networks-list). */
		network?: string;
		/** Attributes to include, comma-separated if more than one. Available values: `base_token`, `quote_token`, `dex` */
		include?: string;
		/** Page through results. Default value: 1 */
		page?: number;
	};
	'onchain.tokenInfo': {
		/** Network ID. *refers to [`/onchain/networks`](/reference/networks-list). */
		network: string;
		/** Token contract address. */
		address: string;
	};
	'onchain.tokenPools': {
		/** Network ID. *refers to [`/onchain/networks`](/reference/networks-list). */
		network: string;
		/** Token contract address. */
		token_address: string;
		/** Attributes to include, comma-separated if more than one. Available values: `base_token`, `quote_token`, `dex` */
		include?: string;
		/** Include tokens from inactive pools using the most recent swap. Default: `false` */
		include_inactive_source?: boolean;
		/** Page through results. Default value: 1 */
		page?: number;
		/** Sort the pools by field. Default: `h24_volume_usd_liquidity_desc` */
		sort?:
			| 'h24_volume_usd_liquidity_desc'
			| 'h24_tx_count_desc'
			| 'h24_volume_usd_desc';
		/** Include GeckoTerminal community data (sentiment votes, suspicious reports). Default: `false` */
		include_gt_community_data?: boolean;
	};
	'onchain.tokenPrices': {
		/** Network ID. *refers to [`/onchain/networks`](/reference/networks-list). */
		network: string;
		/** Token contract address, comma-separated if more than one token contract address. */
		addresses: string;
		/** Include market capitalization. Default: `false` */
		include_market_cap?: boolean;
		/** Return FDV if market cap is not available. Default: `false` */
		mcap_fdv_fallback?: boolean;
		/** Include 24hr volume. Default: `false` */
		include_24hr_vol?: boolean;
		/** Include 24hr price change. Default: `false` */
		include_24hr_price_change?: boolean;
		/** Include total reserve in USD. Default: `false` */
		include_total_reserve_in_usd?: boolean;
		/** Include token price data from inactive pools using the most recent swap. Default: `false` */
		include_inactive_source?: boolean;
	};
	'onchain.topDexPools': {
		/** Network ID. *refers to [`/onchain/networks`](/reference/networks-list). */
		network: string;
		/** DEX ID. *refers to [`/onchain/networks/{network}/dexes`](/reference/dexes-list). */
		dex: string;
		/** Attributes to include, comma-separated if more than one. Available values: `base_token`, `quote_token`, `dex` */
		include?: string;
		/** Page through results. Default value: 1 */
		page?: number;
		/** Sort the pools by field. Default: `h24_tx_count_desc` */
		sort?: 'h24_tx_count_desc' | 'h24_volume_usd_desc';
		/** Include GeckoTerminal community data (sentiment votes, suspicious reports). Default: `false` */
		include_gt_community_data?: boolean;
	};
	'onchain.topNetworkPools': {
		/** Network ID. *refers to [`/onchain/networks`](/reference/networks-list). */
		network: string;
		/** Attributes to include, comma-separated if more than one. Available values: `base_token`, `quote_token`, `dex` */
		include?: string;
		/** Page through results. Default value: 1 */
		page?: number;
		/** Sort the pools by field. Default: `h24_tx_count_desc` */
		sort?: 'h24_tx_count_desc' | 'h24_volume_usd_desc';
		/** Include GeckoTerminal community data (sentiment votes, suspicious reports). Default: `false` */
		include_gt_community_data?: boolean;
	};
	'onchain.trades': {
		/** Network ID. *refers to [`/onchain/networks`](/reference/networks-list). */
		network: string;
		/** Pool contract address. */
		pool_address: string;
		/** Filter trades by trade volume in USD greater than this value. Default value: 0 */
		trade_volume_in_usd_greater_than?: number;
		/** Return trades for token, use this to invert the chart. Available values: `base`, `quote`, or token address. Default: `base` */
		token?: string;
		/** Include trades flagged as anomalous. Default: `false` */
		include_anomalous?: boolean;
	};
	'onchain.trendingNetworkPools': {
		/** Network ID. *refers to [`/onchain/networks`](/reference/networks-list). */
		network: string;
		/** Attributes to include, comma-separated if more than one. Available values: `base_token`, `quote_token`, `dex` */
		include?: string;
		/** Page through results. Default value: 1 */
		page?: number;
		/** Duration to sort trending list by. Default: `24h` */
		duration?: '5m' | '1h' | '6h' | '24h';
		/** Include GeckoTerminal community data (sentiment votes, suspicious reports). Default: `false` */
		include_gt_community_data?: boolean;
	};
	'onchain.trendingPools': {
		/** Attributes to include, comma-separated if more than one. Available values: `base_token`, `quote_token`, `dex`, `network` */
		include?: string;
		/** Page through results. Default value: 1 */
		page?: number;
		/** Duration to sort trending list by. Default: `24h` */
		duration?: '5m' | '1h' | '6h' | '24h';
		/** Include GeckoTerminal community data (sentiment votes, suspicious reports). Default: `false` */
		include_gt_community_data?: boolean;
	};
	'platforms.list': {
		/** Apply relevant filters to results. */
		filter?: 'nft';
	};
	'platforms.tokenList': {
		/** Asset platform ID. *refers to [`/asset_platforms`](/reference/asset-platforms-list). */
		asset_platform_id: string;
	};
	'prices.currencies': Record<string, never>;
	'prices.simple': {
		/** Target currency of coins, comma-separated if querying more than 1 currency. *refers to [`/simple/supported_vs_currencies`](/reference/simple-supported-currencies). For the complete list of fiat currencies supported by this endpoint, see [Fiat Currencies Support List](/docs/fiat-currencies-support). */
		vs_currencies: string;
		/** Coins' IDs, comma-separated if querying more than 1 coin. *refers to [`/coins/list`](/reference/coins-list) */
		ids?: string;
		/** Coins' names, comma-separated if querying more than 1 coin. */
		names?: string;
		/** Coins' symbols, comma-separated if querying more than 1 coin. */
		symbols?: string;
		/** For `symbols` lookups, specify `all` to include all matching tokens. Default `top` returns top-ranked tokens by market cap or volume. */
		include_tokens?: 'top' | 'all';
		/** Include market capitalization. Default: false */
		include_market_cap?: boolean;
		/** Include 24-hour trading volume. Default: false */
		include_24hr_vol?: boolean;
		/** Include 24-hour change percentage. Default: false */
		include_24hr_change?: boolean;
		/** Include last updated price time as a UNIX timestamp. Default: false */
		include_last_updated_at?: boolean;
		/** Decimal places for currency price value */
		precision?:
			| 'full'
			| '0'
			| '1'
			| '2'
			| '3'
			| '4'
			| '5'
			| '6'
			| '7'
			| '8'
			| '9'
			| '10'
			| '11'
			| '12'
			| '13'
			| '14'
			| '15'
			| '16'
			| '17'
			| '18';
	};
	'prices.tokens': {
		/** Asset platform's ID. *refers to [`/asset_platforms`](/reference/asset-platforms-list) */
		id: string;
		/** Token contract addresses, comma-separated if querying more than 1 token */
		contract_addresses: string;
		/** Target currency of coins, comma-separated if querying more than 1 currency. *refers to [`/simple/supported_vs_currencies`](/reference/simple-supported-currencies). For the complete list of fiat currencies supported by this endpoint, see [Fiat Currencies Support List](/docs/fiat-currencies-support). */
		vs_currencies: string;
		/** Include market capitalization. Default: false */
		include_market_cap?: boolean;
		/** Include 24-hour trading volume. Default: false */
		include_24hr_vol?: boolean;
		/** Include 24-hour change percentage. Default: false */
		include_24hr_change?: boolean;
		/** Include last updated price time as a UNIX timestamp. Default: false */
		include_last_updated_at?: boolean;
		/** Decimal places for currency price value */
		precision?:
			| 'full'
			| '0'
			| '1'
			| '2'
			| '3'
			| '4'
			| '5'
			| '6'
			| '7'
			| '8'
			| '9'
			| '10'
			| '11'
			| '12'
			| '13'
			| '14'
			| '15'
			| '16'
			| '17'
			| '18';
	};
	'realWorldAssets.get': {
		/** RWA ID. *refers to [`/rwas/list`](/reference/rwas-list) */
		id: string;
		/** Include sparkline 7-day data. Default: false */
		sparkline?: boolean;
		/** Include tokens data. Default: false */
		tokens?: boolean;
		/** Include tokenized market data. Default: false */
		tokenized_market_data?: boolean;
		/** Include perpetuals market data. Default: false */
		perps_market_data?: boolean;
	};
	'realWorldAssets.getIssuer': {
		/** Issuer ID. *refers to [`/rwas/issuers/list`](/reference/rwas-issuers-list) */
		id: string;
	};
	'realWorldAssets.issuers': Record<string, never>;
	'realWorldAssets.list': {
		/** Filter by RWA asset type. */
		asset_type?: 'stock' | 'commodity' | 'etf';
	};
	'realWorldAssets.markets': {
		/** Filter by RWA asset type. */
		asset_type?: 'stock' | 'commodity' | 'etf';
		/** RWAs' IDs, comma-separated if querying more than 1 RWA. *refers to [`/rwas/list`](/reference/rwas-list) */
		ids?: string;
		/** RWAs' names, comma-separated if querying more than 1 RWA. */
		names?: string;
		/** RWAs' symbols, comma-separated if querying more than 1 RWA. */
		symbols?: string;
		/** Filter based on RWAs' issuer. *refers to [`/rwas/issuers/list`](/reference/rwas-issuers-list) */
		issuer?: string;
		/** Include non-tokenized RWAs, which have no tokenized market data. Default: false */
		include_non_tokenized?: boolean;
		/** Sort result by field. Default: market_cap_desc */
		order?:
			| 'market_cap_asc'
			| 'market_cap_desc'
			| 'volume_asc'
			| 'volume_desc'
			| 'id_asc'
			| 'id_desc';
		/** Total results per page. Default: 100 Valid values: 1...250 */
		per_page?: number;
		/** Page through results. Default: 1 */
		page?: number;
		/** Include sparkline 7-day data. Default: false */
		sparkline?: boolean;
		/** Include price change percentage timeframe, comma-separated if querying more than 1 timeframe. Valid values: `1h`, `24h`, `7d`, `14d`, `30d`, `200d`, `1y` */
		price_change_percentage?: string;
		/** Decimal places for currency price value */
		precision?:
			| 'full'
			| '0'
			| '1'
			| '2'
			| '3'
			| '4'
			| '5'
			| '6'
			| '7'
			| '8'
			| '9'
			| '10'
			| '11'
			| '12'
			| '13'
			| '14'
			| '15'
			| '16'
			| '17'
			| '18';
	};
	'search.all': {
		/** Search query */
		query: string;
	};
	'search.trending': Record<string, never>;
	'server.ping': Record<string, never>;
	'treasury.entities': {
		/** Filter by entity type. */
		entity_type?: 'company' | 'government';
		/** Total results per page. Default value: 100 Valid values: 1...250 */
		per_page?: number;
		/** Page through results. Default value: 1 */
		page?: number;
	};
	'treasury.get': {
		/** Public company or government entity ID. *refers to [`/entities/list`](/reference/entities-list). */
		entity_id: string;
		/** Include holding amount change for specified timeframes, comma-separated if querying more than 1 timeframe. Valid values: `7d`, `14d`, `30d`, `90d`, `1y`, `ytd` */
		holding_amount_change?: string;
		/** Include holding change percentage for specified timeframes, comma-separated if querying more than 1 timeframe. Valid values: `7d`, `14d`, `30d`, `90d`, `1y`, `ytd` */
		holding_change_percentage?: string;
	};
	'treasury.holders': {
		/** Public company or government entity. */
		entity: 'companies' | 'governments';
		/** Coin ID. e.g. `bitcoin`, `ethereum`, `solana`, `binancecoin` */
		coin_id: string;
		/** Total results per page. Default value: 250 Valid values: 1...250 */
		per_page?: number;
		/** Page through results. Default value: 1 */
		page?: number;
		/** Sort order for results. Default: `total_holdings_usd_desc` */
		order?: 'total_holdings_usd_desc' | 'total_holdings_usd_asc';
	};
	'treasury.holdingChart': {
		/** Public company or government entity ID. *refers to [`/entities/list`](/reference/entities-list). */
		entity_id: string;
		/** Coin ID. e.g. `bitcoin`, `ethereum`, `solana`, `binancecoin` */
		coin_id: string;
		/** Data up to number of days ago. Valid values: `7`, `14`, `30`, `90`, `180`, `365` */
		days: string;
		/** Include empty intervals with no transaction data. Default: `false` */
		include_empty_intervals?: boolean;
	};
	'treasury.transactions': {
		/** Public company or government entity ID. *refers to [`/entities/list`](/reference/entities-list). */
		entity_id: string;
		/** Total results per page. Default value: 100 Valid values: 1...250 */
		per_page?: number;
		/** Page through results. Default value: 1 */
		page?: number;
		/** Sort order of transactions. Default: `date_desc` */
		order?:
			| 'date_desc'
			| 'date_asc'
			| 'holding_net_change_desc'
			| 'holding_net_change_asc'
			| 'transaction_value_usd_desc'
			| 'transaction_value_usd_asc'
			| 'average_cost_desc'
			| 'average_cost_asc';
		/** Filter transactions by coin IDs, comma-separated if querying more than 1 coin. *refers to [`/coins/list`](/reference/coins-list). */
		coin_ids?: string;
	};
};

export type CoinGeckoOperationOutputs = {
	'categories.list': CoinGeckoCategoriesList;
	'categories.markets': CoinGeckoCategories;
	'coins.get': CoinGeckoCoinsID;
	'coins.history': CoinGeckoCoinsIdHistory;
	'coins.list': CoinGeckoCoinsList;
	'coins.marketChart': CoinGeckoCoinsMarketChart;
	'coins.marketChartRange': CoinGeckoCoinsMarketChart;
	'coins.markets': CoinGeckoCoinsMarkets;
	'coins.ohlc': CoinGeckoCoinsOHLC;
	'coins.tickers': CoinGeckoCoinsIdTickers;
	'contracts.get': CoinGeckoCoinsContractAddress;
	'contracts.marketChart': CoinGeckoCoinsMarketChart;
	'contracts.marketChartRange': CoinGeckoCoinsMarketChart;
	'derivatives.exchangeIds': CoinGeckoDerivativesExchangesList;
	'derivatives.exchanges': CoinGeckoDerivativesExchanges;
	'derivatives.getExchange': CoinGeckoDerivativesExchangesID;
	'derivatives.tickers': CoinGeckoDerivativesTickers;
	'derivatives.underlyings': CoinGeckoDerivativesUnderlyingsList;
	'exchanges.get': CoinGeckoExchangesId;
	'exchanges.ids': CoinGeckoExchangesList;
	'exchanges.list': CoinGeckoExchanges;
	'exchanges.tickers': CoinGeckoCoinsIdTickers;
	'exchanges.volumeChart': CoinGeckoExchangeVolumeChart;
	'markets.defi': CoinGeckoGlobalDeFi;
	'markets.exchangeRates': CoinGeckoExchangeRates;
	'markets.global': CoinGeckoGlobal;
	'nfts.byContract': CoinGeckoNFTData;
	'nfts.get': CoinGeckoNFTData;
	'nfts.list': CoinGeckoNFTsList;
	'onchain.dexes': CoinGeckoDexesList;
	'onchain.getPool': CoinGeckoPoolAddressData;
	'onchain.getPools': CoinGeckoMultiPoolAddressData;
	'onchain.getToken': CoinGeckoTokenData;
	'onchain.getTokens': CoinGeckoMultiTokenData;
	'onchain.networks': CoinGeckoNetworksList;
	'onchain.newNetworkPools': CoinGeckoPool;
	'onchain.newPools': CoinGeckoPool;
	'onchain.ohlcv': CoinGeckoOHLCV;
	'onchain.poolTokenInfo': CoinGeckoPoolTokensInfo;
	'onchain.recentTokenUpdates': CoinGeckoTokenInfoRecentlyUpdated;
	'onchain.searchPools': CoinGeckoPoolSearch;
	'onchain.tokenInfo': CoinGeckoTokenInfo;
	'onchain.tokenPools': CoinGeckoPool;
	'onchain.tokenPrices': CoinGeckoOnchainSimplePrice;
	'onchain.topDexPools': CoinGeckoPool;
	'onchain.topNetworkPools': CoinGeckoPool;
	'onchain.trades': CoinGeckoTrades;
	'onchain.trendingNetworkPools': CoinGeckoPool;
	'onchain.trendingPools': CoinGeckoPool;
	'platforms.list': CoinGeckoAssetPlatforms;
	'platforms.tokenList': CoinGeckoTokenLists;
	'prices.currencies': CoinGeckoSupportedCurrencies;
	'prices.simple': CoinGeckoSimplePrice;
	'prices.tokens': CoinGeckoSimplePrice;
	'realWorldAssets.get': CoinGeckoRwasID;
	'realWorldAssets.getIssuer': CoinGeckoRwasIssuersID;
	'realWorldAssets.issuers': CoinGeckoRwasIssuersList;
	'realWorldAssets.list': CoinGeckoRwasList;
	'realWorldAssets.markets': CoinGeckoRwasMarkets;
	'search.all': CoinGeckoSearch;
	'search.trending': CoinGeckoTrendingSearch;
	'server.ping': CoinGeckoPingServer;
	'treasury.entities': CoinGeckoEntitiesList;
	'treasury.get': CoinGeckoPublicTreasuryEntity;
	'treasury.holders': CoinGeckoPublicTreasury;
	'treasury.holdingChart': CoinGeckoPublicTreasuryEntityChart;
	'treasury.transactions': CoinGeckoPublicTreasuryTransactionHistory;
};
