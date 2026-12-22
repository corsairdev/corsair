// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
// `unknown`: Social Fetch's spec leaves these values open, such as scraped page data or the
// parameters of whichever endpoint a job or monitor runs.
export type Annotation = {
	at?: string | null;
	title?: string | null;
	summary?: string | null;
	outcome?: string | null;
	priceBefore?: number | null;
	priceAfter?: number | null;
	priceChange?: number | null;
	sources?: Array<{
		name?: string | null;
		url?: string | null;
	}> | null;
};
export type Author = {
	wallet?: string | null;
	name?: string | null;
	usernamePublic?: boolean | null;
	pseudonym?: string | null;
	bio?: string | null;
	image?: string | null;
};
export type Data = {
	lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
	trades?: Array<{
		transactionHash?: string | null;
		at?: string | null;
		side?: string | null;
		price?: number | null;
		shares?: number | string | unknown | null;
		outcome?: string | null;
		outcomeIndex?: number | null;
		tokenId?: string | null;
		conditionId?: string | null;
		market?: Market3 | null;
		trader?: Author | null;
	}> | null;
	page?: Page | null;
};
export type Event = {
	id?: string | null;
	slug?: string | null;
	url?: string | null;
	title?: string | null;
	description?: string | null;
	status?: 'open' | 'closed' | 'inactive' | (string & {}) | null;
	archived?: boolean | null;
	featured?: boolean | null;
	image?: string | null;
	icon?: string | null;
	startsAt?: string | null;
	endsAt?: string | null;
	closedAt?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	volume?: Volume | null;
	liquidity?: number | string | unknown | null;
	openInterest?: number | string | unknown | null;
	commentCount?: number | null;
	competitive?: number | null;
	negRisk?: boolean | null;
	isUserCreated?: boolean | null;
	resolutionSource?: string | null;
	metadata?: Metadata | null;
	marketCount?: number | null;
	tags?: Array<Tags> | null;
	series?: Array<{
		id?: string | null;
		slug?: string | null;
		title?: string | null;
	}> | null;
	sports?: Sport | null;
	markets?: Array<{
		id?: string | null;
		slug?: string | null;
		question?: string | null;
		conditionId?: string | null;
		status?: 'open' | 'closed' | 'inactive' | (string & {}) | null;
		groupTitle?: string | null;
		outcomes?: Array<Outcome> | null;
		lastTradePrice?: number | null;
		bestBid?: number | null;
		bestAsk?: number | null;
		volume?: number | string | unknown | null;
		liquidity?: number | string | unknown | null;
	}> | null;
};
export type Event2 = {
	id?: string | null;
	slug?: string | null;
	title?: string | null;
	description?: string | null;
	category?: string | null;
	status?: 'open' | 'closed' | 'inactive' | (string & {}) | null;
	active?: boolean | null;
	closed?: boolean | null;
	archived?: boolean | null;
	live?: boolean | null;
	period?: string | null;
	image?: string | null;
	seriesSlug?: string | null;
	startsAt?: string | null;
	endsAt?: string | null;
	updatedAt?: string | null;
	tags?: Array<{
		id?: string | null;
		label?: string | null;
		slug?: string | null;
	}> | null;
	marketCount?: number | null;
	markets?: Array<Market2> | null;
};
export type Insight = {
	text?: string | null;
	updatedAt?: string | null;
};
export type Market = {
	id?: string | null;
	slug?: string | null;
	question?: string | null;
	description?: string | null;
	conditionId?: string | null;
	eventId?: string | null;
	eventSlug?: string | null;
	status?: 'open' | 'closed' | 'inactive' | (string & {}) | null;
	archived?: boolean | null;
	groupTitle?: string | null;
	image?: string | null;
	icon?: string | null;
	outcomes?: Array<Outcome> | null;
	winningOutcome?: string | null;
	lastTradePrice?: number | null;
	bestBid?: number | null;
	bestAsk?: number | null;
	spread?: number | null;
	priceChange?: {
		hour?: number | null;
		day?: number | null;
		week?: number | null;
		month?: number | null;
		year?: number | null;
	} | null;
	volume?: Volume | null;
	liquidity?: number | string | unknown | null;
	startsAt?: string | null;
	endsAt?: string | null;
	closedAt?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	resolution?: {
		source?: string | null;
		umaStatus?: string | null;
		resolvedBy?: string | null;
	} | null;
	negRisk?: boolean | null;
	negRiskMarketId?: string | null;
	minOrderSize?: number | null;
	tickSize?: number | null;
	fees?: {
		enabled?: boolean | null;
		type?: string | null;
		makerBaseFee?: number | null;
		takerBaseFee?: number | null;
		makerRebatesFeeShareBps?: number | null;
		schedule?: {
			rate?: number | null;
			exponent?: number | null;
			takerOnly?: boolean | null;
			rebateRate?: number | null;
		} | null;
	} | null;
	cryptoMarketConfig?: {
		id?: string | null;
		asset?: string | null;
		duration?: string | null;
		twapEnabled?: boolean | null;
		twapLookbackSeconds?: number | null;
	} | null;
	acceptingOrders?: boolean | null;
	isUserCreated?: boolean | null;
	sportsMarketType?: string | null;
	line?: number | null;
	gameStartTime?: string | null;
	rewards?: {
		dailyRate?: number | null;
		minSize?: number | null;
		maxSpread?: number | null;
	} | null;
};
export type Market2 = {
	id?: string | null;
	slug?: string | null;
	question?: string | null;
	title?: string | null;
	description?: string | null;
	category?: string | null;
	marketType?: string | null;
	status?: 'open' | 'closed' | 'inactive' | (string & {}) | null;
	state?: string | null;
	active?: boolean | null;
	closed?: boolean | null;
	image?: string | null;
	startsAt?: string | null;
	endsAt?: string | null;
	gameStartsAt?: string | null;
	tickSize?: number | null;
	outcomes?: Array<{
		name?: string | null;
		price?: number | null;
		long?: boolean | null;
		team?: string | null;
	}> | null;
	bestBid?: number | null;
	bestAsk?: number | null;
};
export type Market3 = {
	title?: string | null;
	slug?: string | null;
	eventSlug?: string | null;
	icon?: string | null;
};
export type Metadata = {
	priceToBeat?: number | null;
	finalPrice?: number | null;
	gameId?: string | null;
	league?: string | null;
	leagueTier?: string | null;
	tournament?: string | null;
	originalStart?: string | null;
};
export type Outcome = {
	name?: string | null;
	tokenId?: string | null;
	price?: number | null;
};
export type Page = {
	hasMore?: boolean | null;
	nextCursor?: string | null;
};
export type Pnl = {
	asOf?: string | null;
	sourceBlock?: number | null;
	realizedMarket?: number | string | unknown | null;
	realizedLp?: number | string | unknown | null;
	realizedCombo?: number | string | unknown | null;
	realized?: number | string | unknown | null;
	unrealized?: number | string | unknown | null;
	positionPnl?: number | string | unknown | null;
	tradePnl?: number | string | unknown | null;
	rewards?: number | string | unknown | null;
	makerRebate?: number | string | unknown | null;
	takerRebate?: number | string | unknown | null;
	yieldIncome?: number | string | unknown | null;
	referralIncome?: number | string | unknown | null;
	sponsoredIncome?: number | string | unknown | null;
	walletIncome?: number | string | unknown | null;
	feesRefunded?: number | string | unknown | null;
	fees?: number | string | unknown | null;
	feesPaid?: number | string | unknown | null;
	deposits?: number | string | unknown | null;
	withdrawals?: number | string | unknown | null;
	cashflowNet?: number | string | unknown | null;
	settled?: number | string | unknown | null;
	economic?: number | string | unknown | null;
	volume?: number | string | unknown | null;
	volumeUsdc?: number | string | unknown | null;
	trades?: number | null;
};
export type Profile = {
	wallet?: string | null;
	name?: string | null;
	usernamePublic?: boolean | null;
	pseudonym?: string | null;
	image?: string | null;
};
export type Serie = {
	id?: string | null;
	slug?: string | null;
	title?: string | null;
	seriesType?: string | null;
	recurrence?: string | null;
	description?: string | null;
	image?: string | null;
	icon?: string | null;
	status?: 'open' | 'closed' | 'inactive' | (string & {}) | null;
	active?: boolean | null;
	closed?: boolean | null;
	archived?: boolean | null;
	featured?: boolean | null;
	volume?: Volume | null;
	liquidity?: number | string | unknown | null;
	commentCount?: number | null;
	startDate?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};
export type Sport = {
	gameId?: number | null;
	league?: string | null;
	leagueName?: string | null;
	score?: string | null;
	period?: string | null;
	elapsed?: string | null;
	live?: boolean | null;
	ended?: boolean | null;
	startTime?: string | null;
	week?: number | null;
	teams?: Array<{
		id?: number | null;
		name?: string | null;
		abbreviation?: string | null;
		record?: string | null;
		logo?: string | null;
		ordering?: string | null;
	}> | null;
};
export type Stat = {
	trades?: number | null;
	biggestWin?: number | string | unknown | null;
	profileViews?: number | null;
	joinedAt?: string | null;
	volume?: number | string | unknown | null;
	realizedPnl?: number | string | unknown | null;
	portfolioValue?: number | string | unknown | null;
};
export type Summary = {
	requested?: number | null;
	found?: number | null;
	notFound?: number | null;
};
export type Tags = {
	id?: string | null;
	label?: string | null;
	slug?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};
export type Volume = {
	total?: number | string | unknown | null;
	day?: number | string | unknown | null;
	week?: number | string | unknown | null;
	month?: number | string | unknown | null;
	year?: number | string | unknown | null;
};
export type PolymarketInputs = {
	'polymarket.getBooks': {
		tokenIds: Array<string | number> | string;
		depth?: number;
	};
	'polymarket.getEvent': {
		eventIdOrSlug: string;
		locale?:
			| 'es'
			| 'fr'
			| 'de'
			| 'ja'
			| 'zh'
			| 'ko'
			| 'ru'
			| 'hi'
			| 'th'
			| 'tr'
			| 'vi'
			| 'pt'
			| 'it'
			| 'pl'
			| 'id'
			| 'bn'
			| 'uk'
			| 'zh-hant'
			| 'tl';
		include?: Array<'insights' | 'annotations'> | string;
	};
	'polymarket.getEventInsights': {
		eventIdOrSlug: string;
	};
	'polymarket.getMarket': {
		marketIdSlugOrConditionId: string | number;
		locale?:
			| 'es'
			| 'fr'
			| 'de'
			| 'ja'
			| 'zh'
			| 'ko'
			| 'ru'
			| 'hi'
			| 'th'
			| 'tr'
			| 'vi'
			| 'pt'
			| 'it'
			| 'pl'
			| 'id'
			| 'bn'
			| 'uk'
			| 'zh-hant'
			| 'tl';
	};
	'polymarket.getMarketResolution': {
		conditionId: string | number;
	};
	'polymarket.getMarketStats': {
		conditionId: string | number;
	};
	'polymarket.getMarketsBatch': {
		conditionIds?: Array<string | number> | string;
		tokenIds?: Array<string | number> | string;
		locale?:
			| 'es'
			| 'fr'
			| 'de'
			| 'ja'
			| 'zh'
			| 'ko'
			| 'ru'
			| 'hi'
			| 'th'
			| 'tr'
			| 'vi'
			| 'pt'
			| 'it'
			| 'pl'
			| 'id'
			| 'bn'
			| 'uk'
			| 'zh-hant'
			| 'tl';
	};
	'polymarket.getPerpsBook': {
		instrumentId: string | number;
		depth?: '10' | '100' | '500' | '1000';
	};
	'polymarket.getPrices': {
		tokenIds: Array<string | number> | string;
	};
	'polymarket.getSeries': {
		idOrSlug: string;
		includeEvents?: boolean;
	};
	'polymarket.getTag': {
		idOrSlug: string;
		include?: 'related';
	};
	'polymarket.getUsEvent': {
		idOrSlug: string;
	};
	'polymarket.getUsMarket': {
		idOrSlug: string;
		include?: Array<'book'> | string;
	};
	'polymarket.getUser': {
		walletOrUsername: string;
	};
	'polymarket.getUserStats': {
		wallet: string;
	};
	'polymarket.listBiggestWins': {
		window?: 'day' | 'week' | 'month' | 'all';
		category?: string;
		limit?: number;
		cursor?: string;
	};
	'polymarket.listEventAnnotations': {
		eventIdOrSlug: string;
		outcome?: string;
	};
	'polymarket.listEventComments': {
		eventId: string | number;
		sort?: 'newest' | 'oldest';
		holdersOnly?: boolean;
		limit?: number;
		cursor?: string;
		labels?: boolean;
	};
	'polymarket.listEvents': {
		status?: 'open' | 'closed' | 'all';
		tag?: string;
		query?: string;
		sort?:
			| 'volume'
			| 'volume24h'
			| 'liquidity'
			| 'startDate'
			| 'endDate'
			| 'createdAt'
			| 'closedTime';
		ascending?: boolean;
		featured?: boolean;
		seriesId?: string | number;
		minVolume?: number;
		maxVolume?: number;
		minLiquidity?: number;
		startDateFrom?: string;
		startDateTo?: string;
		endDateFrom?: string;
		endDateTo?: string;
		locale?:
			| 'es'
			| 'fr'
			| 'de'
			| 'ja'
			| 'zh'
			| 'ko'
			| 'ru'
			| 'hi'
			| 'th'
			| 'tr'
			| 'vi'
			| 'pt'
			| 'it'
			| 'pl'
			| 'id'
			| 'bn'
			| 'uk'
			| 'zh-hant'
			| 'tl';
		limit?: number;
		cursor?: string;
	};
	'polymarket.listLeaderboard': {
		window?: 'day' | 'week' | 'month' | 'all';
		category?: string;
		sortBy?: 'pnl' | 'volume';
		wallet?: string;
		limit?: number;
		cursor?: string;
	};
	'polymarket.listMarketHolders': {
		conditionId: string | number;
		includePnl?: boolean;
		minBalance?: number;
		limit?: number;
		cursor?: string;
	};
	'polymarket.listMarketTrades': {
		conditionId: string | number;
		side?: 'BUY' | 'SELL';
		minSize?: number;
		from?: number;
		to?: number;
		limit?: number;
		cursor?: string;
	};
	'polymarket.listMarkets': {
		status?: 'open' | 'closed';
		tagId?: string | number;
		sort?:
			| 'volume'
			| 'volume24h'
			| 'liquidity'
			| 'startDate'
			| 'endDate'
			| 'createdAt'
			| 'closedTime';
		ascending?: boolean;
		minVolume?: number;
		maxVolume?: number;
		minLiquidity?: number;
		maxLiquidity?: number;
		conditionIds?: Array<string | number> | string;
		tokenIds?: Array<string | number> | string;
		sportsMarketType?: string;
		locale?:
			| 'es'
			| 'fr'
			| 'de'
			| 'ja'
			| 'zh'
			| 'ko'
			| 'ru'
			| 'hi'
			| 'th'
			| 'tr'
			| 'vi'
			| 'pt'
			| 'it'
			| 'pl'
			| 'id'
			| 'bn'
			| 'uk'
			| 'zh-hant'
			| 'tl';
		limit?: number;
		cursor?: string;
	};
	'polymarket.listMovers': {
		category?:
			| 'politics'
			| 'sports'
			| 'crypto'
			| 'finance'
			| 'tech'
			| 'culture'
			| 'world';
		locale?:
			| 'es'
			| 'fr'
			| 'de'
			| 'ja'
			| 'zh'
			| 'ko'
			| 'ru'
			| 'hi'
			| 'th'
			| 'tr'
			| 'vi'
			| 'pt'
			| 'it'
			| 'pl'
			| 'id'
			| 'bn'
			| 'uk'
			| 'zh-hant'
			| 'tl';
	};
	'polymarket.listPerpsInstruments': {
		category?: 'index' | 'commodity' | 'crypto' | 'equity' | 'pre_ipo';
	};
	'polymarket.listPerpsKlines': {
		instrumentId: string | number;
		interval?:
			| '1m'
			| '5m'
			| '15m'
			| '30m'
			| '1h'
			| '4h'
			| '6h'
			| '12h'
			| '1d'
			| '1w';
		from?: number;
		to?: number;
		cursor?: string;
	};
	'polymarket.listPerpsLeaderboard': {
		window?: 'day' | 'week' | 'month' | 'all';
		limit?: number;
		cursor?: string;
	};
	'polymarket.listPerpsTickers': {
		instrumentId?: string | number;
	};
	'polymarket.listPerpsTrades': {
		instrumentId: string | number;
		from?: number;
		to?: number;
		cursor?: string;
	};
	'polymarket.listPriceHistory': {
		tokenId: string | number;
		interval?: '1h' | '6h' | '1d' | '1w' | '1m' | 'max' | 'all';
		from?: number;
		to?: number;
		bucketSeconds?: number;
		limit?: number;
		cursor?: string;
	};
	'polymarket.listSeries': {
		recurrence?:
			| 'daily'
			| 'weekly'
			| 'monthly'
			| 'annual'
			| 'hourly'
			| 'quarterly';
		closed?: boolean;
		limit?: number;
		cursor?: string;
	};
	'polymarket.listSports': {
		sport?: string;
	};
	'polymarket.listTags': {
		limit?: number;
		cursor?: string;
	};
	'polymarket.listTeams': {
		league?: string;
		name?: string;
		limit?: number;
		cursor?: string;
	};
	'polymarket.listTrades': {
		wallet?: string;
		eventId?: string | number;
		side?: 'BUY' | 'SELL';
		minSize?: number;
		from?: number;
		to?: number;
		limit?: number;
		cursor?: string;
	};
	'polymarket.listUsEvents': {
		status?: 'open' | 'closed';
		limit?: number;
		cursor?: string;
	};
	'polymarket.listUsSeries': {
		limit?: number;
		cursor?: string;
	};
	'polymarket.listUserActivity': {
		wallet: string;
		type?:
			| 'TRADE'
			| 'SPLIT'
			| 'MERGE'
			| 'REDEEM'
			| 'REWARD'
			| 'CONVERSION'
			| 'YIELD'
			| 'MAKER_REBATE';
		conditionId?: string | number;
		from?: number;
		to?: number;
		limit?: number;
		cursor?: string;
	};
	'polymarket.listUserPnl': {
		wallet: string;
		interval?: '6h' | '12h' | '1d' | '1w' | '1m' | 'all' | 'max';
		fidelity?: '1h' | '3h' | '12h' | '18h' | '1d';
	};
	'polymarket.listUserPositions': {
		wallet: string;
		status?: 'open' | 'closed' | 'redeemable' | 'mergeable';
		sort?:
			| 'currentValue'
			| 'totalPnl'
			| 'realizedPnl'
			| 'unrealizedPnl'
			| 'tokens'
			| 'price';
		eventId?: string | number;
		limit?: number;
		cursor?: string;
	};
	'polymarket.search': {
		query: string;
		types?: Array<'events' | 'tags' | 'profiles'> | string;
		page?: number;
		limitPerType?: number;
		locale?:
			| 'es'
			| 'fr'
			| 'de'
			| 'ja'
			| 'zh'
			| 'ko'
			| 'ru'
			| 'hi'
			| 'th'
			| 'tr'
			| 'vi'
			| 'pt'
			| 'it'
			| 'pl'
			| 'id'
			| 'bn'
			| 'uk'
			| 'zh-hant'
			| 'tl';
	};
	'polymarket.searchUsers': {
		query: string;
		limit?: number;
	};
};
export type PolymarketOutputs = {
	'polymarket.getBooks': SocialfetchResult<{
		results?: Array<{
			tokenId?: string | null;
			lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
			book?: {
				conditionId?: string | null;
				timestamp?: string | null;
				hash?: string | null;
				bids?: Array<{
					price?: number | null;
					shares?: number | null;
				}> | null;
				asks?: Array<{
					price?: number | null;
					shares?: number | null;
				}> | null;
				bidLevels?: number | null;
				askLevels?: number | null;
				lastTradePrice?: number | null;
				tickSize?: number | null;
				minOrderSize?: number | null;
				negRisk?: boolean | null;
			} | null;
		}> | null;
		summary?: Summary | null;
	}>;
	'polymarket.getEvent': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		event?: {
			id?: string | null;
			slug?: string | null;
			url?: string | null;
			title?: string | null;
			description?: string | null;
			status?: 'open' | 'closed' | 'inactive' | (string & {}) | null;
			archived?: boolean | null;
			featured?: boolean | null;
			image?: string | null;
			icon?: string | null;
			startsAt?: string | null;
			endsAt?: string | null;
			closedAt?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			volume?: Volume | null;
			liquidity?: number | string | unknown | null;
			openInterest?: number | string | unknown | null;
			commentCount?: number | null;
			competitive?: number | null;
			negRisk?: boolean | null;
			isUserCreated?: boolean | null;
			resolutionSource?: string | null;
			metadata?: Metadata | null;
			marketCount?: number | null;
			tags?: Array<Tags> | null;
			series?: Array<{
				id?: string | null;
				slug?: string | null;
				title?: string | null;
			}> | null;
			sports?: Sport | null;
			markets?: Array<Market> | null;
		} | null;
		insights?: Insight | null;
		annotations?: Array<Annotation> | null;
	}>;
	'polymarket.getEventInsights': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		eventId?: string | null;
		insights?: Insight | null;
	}>;
	'polymarket.getMarket': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		market?: Market | null;
	}>;
	'polymarket.getMarketResolution': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		conditionId?: string | null;
		resolution?: {
			status?: string | null;
			wasDisputed?: boolean | null;
			extendedReview?: boolean | null;
			proposedPrice?: string | null;
			reproposedPrice?: string | null;
			settledPrice?: string | null;
			updatedAt?: string | null;
			questionId?: string | null;
		} | null;
		status?: string | null;
		closedAt?: string | null;
		winningOutcome?: string | null;
		outcomes?: Array<Outcome> | null;
	}>;
	'polymarket.getMarketStats': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		conditionId?: string | null;
		openInterest?: number | string | unknown | null;
		takerVolume?: number | string | unknown | null;
		eventId?: string | null;
		eventTakerVolume?: number | string | unknown | null;
	}>;
	'polymarket.getMarketsBatch': SocialfetchResult<{
		results?: Array<{
			idType?: 'conditionId' | 'tokenId' | (string & {}) | null;
			id?: string | null;
			lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
			market?: Market | null;
		}> | null;
		summary?: {
			requested?: number | null;
			found?: number | null;
			notFound?: number | null;
		} | null;
	}>;
	'polymarket.getPerpsBook': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		instrumentId?: string | null;
		bids?: Array<{
			price?: number | null;
			quantity?: number | null;
		}> | null;
		asks?: Array<{
			price?: number | null;
			quantity?: number | null;
		}> | null;
		updatedAt?: string | null;
	}>;
	'polymarket.getPrices': SocialfetchResult<{
		results?: Array<{
			tokenId?: string | null;
			lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
			price?: {
				bestBid?: number | null;
				bestAsk?: number | null;
				midpoint?: number | null;
				spread?: number | null;
				lastTradePrice?: number | null;
				lastTradeSide?: string | null;
			} | null;
		}> | null;
		summary?: Summary | null;
	}>;
	'polymarket.getSeries': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		series?: Serie | null;
		events?: Array<Event> | null;
	}>;
	'polymarket.getTag': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		tag?: Tags | null;
		related?: Array<{
			id?: string | null;
			label?: string | null;
			slug?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			activeEvents?: number | null;
		}> | null;
	}>;
	'polymarket.getUsEvent': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		event?: Event2 | null;
	}>;
	'polymarket.getUsMarket': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		market?: Market2 | null;
		book?: {
			bids?: Array<{
				price?: number | null;
				shares?: number | null;
			}> | null;
			asks?: Array<{
				price?: number | null;
				shares?: number | null;
			}> | null;
			lastTradePrice?: number | null;
			openInterest?: number | string | unknown | null;
			volumeShares?: number | string | unknown | null;
			volume?: number | string | unknown | null;
			highPrice?: number | null;
			lowPrice?: number | null;
		} | null;
	}>;
	'polymarket.getUser': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		user?: {
			wallet?: string | null;
			name?: string | null;
			pseudonym?: string | null;
			bio?: string | null;
			image?: string | null;
			createdAt?: string | null;
			verified?: boolean | null;
			usernamePublic?: boolean | null;
			takerTier?: string | null;
			xUsername?: string | null;
		} | null;
		stats?: Stat | null;
	}>;
	'polymarket.getUserStats': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		wallet?: string | null;
		stats?: Stat | null;
		pnl?: Pnl | null;
	}>;
	'polymarket.listBiggestWins': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		wins?: Array<{
			rank?: number | null;
			kind?: string | null;
			wallet?: string | null;
			name?: string | null;
			image?: string | null;
			pnl?: number | string | unknown | null;
			initialValue?: number | string | unknown | null;
			finalValue?: number | string | unknown | null;
			resolvedAt?: string | null;
			conditionId?: string | null;
			positionId?: string | null;
			eventId?: string | null;
			eventSlug?: string | null;
			eventTitle?: string | null;
		}> | null;
		page?: Page | null;
	}>;
	'polymarket.listEventAnnotations': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		eventId?: string | null;
		slug?: string | null;
		annotations?: Array<Annotation> | null;
	}>;
	'polymarket.listEventComments': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		eventId?: string | null;
		comments?: Array<{
			id?: string | null;
			body?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			parentCommentId?: string | null;
			author?: Author | null;
			reactionCount?: number | null;
			reportCount?: number | null;
			media?: Array<{
				url?: string | null;
				type?: string | null;
			}> | null;
			labels?: {
				question?: boolean | null;
				complaint?: boolean | null;
				purchaseIntent?: boolean | null;
				sponsored?: boolean | null;
				sentiment?: 'positive' | 'neutral' | 'negative' | (string & {}) | null;
			} | null;
		}> | null;
		page?: Page | null;
	}>;
	'polymarket.listEvents': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		events?: Array<Event> | null;
		page?: Page | null;
	}>;
	'polymarket.listLeaderboard': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		entries?: Array<{
			rank?: number | null;
			rankPnl?: number | null;
			rankVolume?: number | null;
			wallet?: string | null;
			name?: string | null;
			image?: string | null;
			xUsername?: string | null;
			verified?: boolean | null;
			pnl?: number | string | unknown | null;
			volume?: number | string | unknown | null;
		}> | null;
		page?: Page | null;
	}>;
	'polymarket.listMarketHolders': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		conditionId?: string | null;
		outcomes?: Array<{
			tokenId?: string | null;
			outcomeIndex?: number | null;
			holders?: Array<{
				trader?: Author | null;
				verified?: boolean | null;
				shares?: number | string | unknown | null;
				averagePrice?: number | null;
				entryCost?: number | string | unknown | null;
				currentValue?: number | string | unknown | null;
				realizedPnl?: number | string | unknown | null;
				unrealizedPnl?: number | string | unknown | null;
				totalPnl?: number | string | unknown | null;
			}> | null;
		}> | null;
		page?: Page | null;
	}>;
	'polymarket.listMarketTrades': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		trades?: Array<{
			transactionHash?: string | null;
			at?: string | null;
			side?: string | null;
			price?: number | null;
			shares?: number | string | unknown | null;
			outcome?: string | null;
			outcomeIndex?: number | null;
			tokenId?: string | null;
			conditionId?: string | null;
			market?: Market3 | null;
			trader?: Author | null;
		}> | null;
		page?: Page | null;
	}>;
	'polymarket.listMarkets': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		markets?: Array<Market> | null;
		page?: Page | null;
	}>;
	'polymarket.listMovers': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		movers?: Array<{
			marketId?: string | null;
			slug?: string | null;
			question?: string | null;
			image?: string | null;
			eventSlug?: string | null;
			currentPrice?: number | null;
			dayChange?: number | null;
			changePercent?: number | null;
			outcomePrices?: Array<number> | null;
			tokenIds?: Array<string> | null;
			closed?: boolean | null;
			history?: Array<{
				at?: string | null;
				price?: number | null;
			}> | null;
		}> | null;
	}>;
	'polymarket.listPerpsInstruments': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		instruments?: Array<{
			id?: number | null;
			symbol?: string | null;
			displaySymbol?: string | null;
			category?: string | null;
			baseAsset?: string | null;
			quoteAsset?: string | null;
			fundingInterval?: string | null;
			maxLeverage?: number | null;
			minNotional?: number | string | unknown | null;
			closeOnly?: boolean | null;
			isolatedOnly?: boolean | null;
			priceDecimals?: number | null;
			quantityDecimals?: number | null;
			riskTiers?: Array<{
				fromNotional?: number | string | unknown | null;
				maxLeverage?: number | null;
			}> | null;
			logoLight?: string | null;
			logoDark?: string | null;
		}> | null;
	}>;
	'polymarket.listPerpsKlines': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		instrumentId?: string | null;
		interval?: string | null;
		candles?: Array<{
			at?: string | null;
			open?: number | null;
			high?: number | null;
			low?: number | null;
			close?: number | null;
			volume?: number | string | unknown | null;
			trades?: number | null;
		}> | null;
		page?: Page | null;
	}>;
	'polymarket.listPerpsLeaderboard': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		window?: string | null;
		totalAccounts?: number | null;
		entries?: Array<{
			rank?: number | null;
			account?: string | null;
			pnl?: number | string | unknown | null;
			notional?: number | string | unknown | null;
			accountValue?: number | string | unknown | null;
			roi?: number | null;
			instrumentsTraded?: number | null;
			topInstrumentIds?: Array<number> | null;
		}> | null;
		page?: Page | null;
	}>;
	'polymarket.listPerpsTickers': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		tickers?: Array<{
			instrumentId?: number | null;
			symbol?: string | null;
			indexPrice?: number | null;
			markPrice?: number | null;
			lastPrice?: number | null;
			midPrice?: number | null;
			openInterest?: number | string | unknown | null;
			longAccounts?: number | null;
			shortAccounts?: number | null;
			fundingRate?: number | null;
			nextFundingAt?: string | null;
			updatedAt?: string | null;
		}> | null;
	}>;
	'polymarket.listPerpsTrades': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		instrumentId?: string | null;
		trades?: Array<{
			id?: string | null;
			at?: string | null;
			side?: string | null;
			price?: number | null;
			quantity?: number | string | unknown | null;
			settlement?: boolean | null;
		}> | null;
		page?: Page | null;
	}>;
	'polymarket.listPriceHistory': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		tokenId?: string | null;
		points?: Array<{
			at?: string | null;
			price?: number | null;
			bucketSeconds?: number | null;
		}> | null;
		page?: Page | null;
	}>;
	'polymarket.listSeries': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		series?: Array<Serie> | null;
		page?: Page | null;
	}>;
	'polymarket.listSports': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		sports?: Array<{
			id?: number | null;
			code?: string | null;
			name?: string | null;
			image?: string | null;
			resolutionSource?: string | null;
			tagIds?: Array<string> | null;
			primaryTagId?: string | null;
			seriesId?: string | null;
			createdAt?: string | null;
		}> | null;
	}>;
	'polymarket.listTags': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		tags?: Array<Tags> | null;
		page?: Page | null;
	}>;
	'polymarket.listTeams': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		teams?: Array<{
			id?: number | null;
			name?: string | null;
			league?: string | null;
			abbreviation?: string | null;
			alias?: string | null;
			record?: string | null;
			logo?: string | null;
			color?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
		}> | null;
		page?: Page | null;
	}>;
	'polymarket.listTrades': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		trades?: Array<{
			transactionHash?: string | null;
			at?: string | null;
			side?: string | null;
			price?: number | null;
			shares?: number | string | unknown | null;
			outcome?: string | null;
			outcomeIndex?: number | null;
			tokenId?: string | null;
			conditionId?: string | null;
			market?: Market3 | null;
			trader?: Author | null;
		}> | null;
		page?: Page | null;
	}>;
	'polymarket.listUsEvents': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		events?: Array<Event2> | null;
		page?: Page | null;
	}>;
	'polymarket.listUsSeries': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		series?: Array<{
			id?: string | null;
			slug?: string | null;
			title?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
		}> | null;
		page?: Page | null;
	}>;
	'polymarket.listUserActivity': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		wallet?: string | null;
		activity?: Array<{
			type?: string | null;
			at?: string | null;
			side?: string | null;
			price?: number | null;
			shares?: number | string | unknown | null;
			usdcSize?: number | string | unknown | null;
			outcome?: string | null;
			outcomeIndex?: number | null;
			tokenId?: string | null;
			conditionId?: string | null;
			market?: Market3 | null;
			transactionHash?: string | null;
		}> | null;
		page?: Page | null;
	}>;
	'polymarket.listUserPnl': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		wallet?: string | null;
		interval?: string | null;
		fidelity?: string | null;
		points?: Array<Pnl> | null;
	}>;
	'polymarket.listUserPositions': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		wallet?: string | null;
		positions?: Array<{
			tokenId?: string | null;
			conditionId?: string | null;
			market?: {
				title?: string | null;
				slug?: string | null;
				eventSlug?: string | null;
				icon?: string | null;
				eventId?: string | null;
				endDate?: string | null;
			} | null;
			outcome?: string | null;
			outcomeIndex?: number | null;
			oppositeOutcome?: string | null;
			oppositeTokenId?: string | null;
			status?: string | null;
			shares?: number | string | unknown | null;
			totalShares?: number | string | unknown | null;
			averagePrice?: number | null;
			entryCost?: number | string | unknown | null;
			entryFees?: number | string | unknown | null;
			totalCost?: number | string | unknown | null;
			currentPrice?: number | null;
			currentValue?: number | string | unknown | null;
			realizedPnl?: number | string | unknown | null;
			unrealizedPnl?: number | string | unknown | null;
			totalPnl?: number | string | unknown | null;
			percentPnl?: number | null;
			percentRealizedPnl?: number | null;
			archived?: boolean | null;
			redeemable?: boolean | null;
			mergeable?: boolean | null;
			negRisk?: boolean | null;
			firstEntryAt?: string | null;
			lastActivityAt?: string | null;
		}> | null;
		page?: Page | null;
	}>;
	'polymarket.search': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		query?: string | null;
		events?: Array<Event> | null;
		tags?: Array<Tags> | null;
		profiles?: Array<Profile> | null;
		totalResults?: number | null;
		page?: {
			page?: number | null;
			hasMore?: boolean | null;
			nextPage?: number | null;
		} | null;
	}>;
	'polymarket.searchUsers': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		query?: string | null;
		users?: Array<Profile> | null;
	}>;
};
