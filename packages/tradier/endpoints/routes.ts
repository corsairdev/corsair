import type { Route } from '../transport';

// https://docs.tradier.com/brokerage-api/overview
export const routes = {
	'account.getProfile': {
		method: 'GET',
		path: '/v1/user/profile',
		riskLevel: 'read',
		description:
			'Get the person who signed in and their accounts. Everything else needs an account number from here.',
	},
	'account.getBalances': {
		method: 'GET',
		path: '/v1/accounts/{account_id}/balances',
		riskLevel: 'read',
		description:
			'Get the money in an account: total value, cash, buying power and open profit or loss.',
	},
	'account.listBalanceHistory': {
		method: 'GET',
		path: '/v1/accounts/{account_id}/historical-balances',
		query: ['period'],
		riskLevel: 'read',
		description: 'See how the value of an account changed over a period.',
	},
	'account.listHistory': {
		method: 'GET',
		path: '/v1/accounts/{account_id}/history',
		query: ['page', 'limit', 'type', 'start', 'end', 'symbol', 'exact_match'],
		riskLevel: 'read',
		description:
			'List what happened in an account in the last three years: trades, transfers, dividends and fees.',
	},
	'account.listGainLoss': {
		method: 'GET',
		path: '/v1/accounts/{account_id}/gainloss',
		query: ['page', 'limit', 'sortBy', 'sort'],
		riskLevel: 'read',
		description:
			'List closed positions with their cost, proceeds and realized gain or loss.',
	},
	'positions.list': {
		method: 'GET',
		path: '/v1/accounts/{account_id}/positions',
		riskLevel: 'read',
		description:
			'List the open positions of an account. A negative quantity is a short position.',
	},
	'positionGroups.list': {
		method: 'GET',
		path: '/v1/accounts/{account_id}/position-groups',
		riskLevel: 'read',
		description: 'List the position groups of an account.',
	},
	'positionGroups.create': {
		method: 'POST',
		path: '/v1/accounts/{account_id}/position-groups',
		body: 'form',
		riskLevel: 'write',
		description:
			'Put positions together in a group. A group is a way to sort positions. It places no order.',
	},
	'positionGroups.update': {
		method: 'PUT',
		path: '/v1/accounts/{account_id}/position-groups/{position_group_id}',
		body: 'form',
		riskLevel: 'destructive',
		description:
			'Replace the name and all symbols of a position group. A group is a way to sort positions. It places no order.',
	},
	'positionGroups.delete': {
		method: 'DELETE',
		path: '/v1/accounts/{account_id}/position-groups/{position_group_id}',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a position group. This closes no position.',
	},
	'orders.list': {
		method: 'GET',
		path: '/v1/accounts/{account_id}/orders',
		query: ['status', 'limit', 'page', 'includeTags'],
		riskLevel: 'read',
		description:
			"List today's orders of an account with their status. Older trades are in account.listHistory.",
	},
	'orders.previewEquity': {
		method: 'POST',
		path: '/v1/accounts/{account_id}/orders',
		body: 'form',
		riskLevel: 'read',
		description:
			'Check an order for a stock or ETF. Nothing is placed: Tradier runs all its checks and gives the cost and fees.',
	},
	'orders.placeEquity': {
		method: 'POST',
		path: '/v1/accounts/{account_id}/orders',
		body: 'form',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Place an order for a stock or ETF. It is real and uses real money. Show the order from orders.previewEquity to the person first. An answer with an ID means received, not filled: check orders.get.',
	},
	'orders.previewOption': {
		method: 'POST',
		path: '/v1/accounts/{account_id}/orders',
		body: 'form',
		riskLevel: 'read',
		description:
			'Check an order for one option. Nothing is placed: Tradier runs all its checks and gives the cost and fees.',
	},
	'orders.placeOption': {
		method: 'POST',
		path: '/v1/accounts/{account_id}/orders',
		body: 'form',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Place an order for one option. It is real and uses real money. Show the order from orders.previewOption to the person first. An answer with an ID means received, not filled: check orders.get.',
	},
	'orders.previewMultileg': {
		method: 'POST',
		path: '/v1/accounts/{account_id}/orders',
		body: 'form',
		riskLevel: 'read',
		description:
			'Check one order for two to four options. Nothing is placed: Tradier runs all its checks and gives the cost and fees.',
	},
	'orders.placeMultileg': {
		method: 'POST',
		path: '/v1/accounts/{account_id}/orders',
		body: 'form',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Place one order for two to four options. It is real and uses real money. Show the order from orders.previewMultileg to the person first. An answer with an ID means received, not filled: check orders.get.',
	},
	'orders.previewCombo': {
		method: 'POST',
		path: '/v1/accounts/{account_id}/orders',
		body: 'form',
		riskLevel: 'read',
		description:
			'Check one order for a stock and one or two options. Nothing is placed: Tradier runs all its checks and gives the cost and fees.',
	},
	'orders.placeCombo': {
		method: 'POST',
		path: '/v1/accounts/{account_id}/orders',
		body: 'form',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Place one order for a stock and one or two options. It is real and uses real money. Show the order from orders.previewCombo to the person first. An answer with an ID means received, not filled: check orders.get.',
	},
	'orders.previewOco': {
		method: 'POST',
		path: '/v1/accounts/{account_id}/orders',
		body: 'form',
		riskLevel: 'read',
		description:
			'Check two orders where one cancels the other, such as a profit target and a stop. Nothing is placed: Tradier runs all its checks and gives the cost and fees.',
	},
	'orders.placeOco': {
		method: 'POST',
		path: '/v1/accounts/{account_id}/orders',
		body: 'form',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Place two orders where one cancels the other, such as a profit target and a stop. It is real and uses real money. Show the order from orders.previewOco to the person first. An answer with an ID means received, not filled: check orders.get.',
	},
	'orders.previewOto': {
		method: 'POST',
		path: '/v1/accounts/{account_id}/orders',
		body: 'form',
		riskLevel: 'read',
		description:
			'Check an order and a second one that starts when the first is filled. Nothing is placed: Tradier runs all its checks and gives the cost and fees.',
	},
	'orders.placeOto': {
		method: 'POST',
		path: '/v1/accounts/{account_id}/orders',
		body: 'form',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Place an order and a second one that starts when the first is filled. It is real and uses real money. Show the order from orders.previewOto to the person first. An answer with an ID means received, not filled: check orders.get.',
	},
	'orders.previewOtoco': {
		method: 'POST',
		path: '/v1/accounts/{account_id}/orders',
		body: 'form',
		riskLevel: 'read',
		description:
			'Check an order, and after its fill two orders where one cancels the other. Nothing is placed: Tradier runs all its checks and gives the cost and fees.',
	},
	'orders.placeOtoco': {
		method: 'POST',
		path: '/v1/accounts/{account_id}/orders',
		body: 'form',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Place an order, and after its fill two orders where one cancels the other. It is real and uses real money. Show the order from orders.previewOtoco to the person first. An answer with an ID means received, not filled: check orders.get.',
	},
	'orders.get': {
		method: 'GET',
		path: '/v1/accounts/{account_id}/orders/{order_id}',
		query: ['includeTags'],
		riskLevel: 'read',
		description:
			'Get one order with its status and fills. Look here after placing an order: it can still be rejected.',
	},
	'orders.change': {
		method: 'PUT',
		path: '/v1/accounts/{account_id}/orders/{order_id}',
		body: 'form',
		riskLevel: 'destructive',
		description:
			'Change the type, price or duration of an open order. It can then be filled at the new price at once, with real money. For another quantity, side or symbol cancel it and place a new one.',
	},
	'orders.cancel': {
		method: 'DELETE',
		path: '/v1/accounts/{account_id}/orders/{order_id}',
		riskLevel: 'destructive',
		description:
			'Cancel an open order. What is filled already stays. Check orders.get: the order can still be filled before the cancel goes through.',
	},
	'quotes.list': {
		method: 'GET',
		path: '/v1/markets/quotes',
		query: ['symbols', 'greeks', 'includeLotSize'],
		riskLevel: 'read',
		description:
			'Get quotes for stocks, ETFs, indices or options: last price, bid, ask and volume.',
	},
	'quotes.listMany': {
		method: 'POST',
		path: '/v1/markets/quotes',
		body: 'form',
		riskLevel: 'read',
		description:
			'Get quotes for a long list of symbols. The same answer as quotes.list.',
	},
	'options.listChain': {
		method: 'GET',
		path: '/v1/markets/options/chains',
		query: ['symbol', 'expiration', 'greeks'],
		riskLevel: 'read',
		description:
			'List the options of a symbol for one expiration day, with prices.',
	},
	'options.listStrikes': {
		method: 'GET',
		path: '/v1/markets/options/strikes',
		query: ['symbol', 'expiration'],
		riskLevel: 'read',
		description: 'List the strike prices of a symbol for one expiration day.',
	},
	'options.listExpirations': {
		method: 'GET',
		path: '/v1/markets/options/expirations',
		query: [
			'symbol',
			'includeAllRoots',
			'strikes',
			'contractSize',
			'expirationType',
		],
		riskLevel: 'read',
		description: 'List the days on which options of a symbol expire.',
	},
	'options.lookupSymbols': {
		method: 'GET',
		path: '/v1/markets/options/lookup',
		query: ['underlying'],
		riskLevel: 'read',
		description: 'List all option symbols of a stock or index.',
	},
	'prices.listHistory': {
		method: 'GET',
		path: '/v1/markets/history',
		query: ['symbol', 'interval', 'start', 'end'],
		riskLevel: 'read',
		description:
			'List daily, weekly or monthly prices of a symbol. They are adjusted for splits, not for dividends.',
	},
	'prices.listTimeSales': {
		method: 'GET',
		path: '/v1/markets/timesales',
		query: ['symbol', 'interval', 'start', 'end', 'session_filter'],
		riskLevel: 'read',
		description:
			'List the prices of a symbol through the day. tick gives every trade and can be very long, so interval is needed.',
	},
	'securities.search': {
		method: 'GET',
		path: '/v1/markets/search',
		query: ['q', 'indexes'],
		riskLevel: 'read',
		description:
			'Find securities by part of a name or symbol. The most traded come first.',
	},
	'securities.lookup': {
		method: 'GET',
		path: '/v1/markets/lookup',
		query: ['q', 'exchanges', 'types'],
		riskLevel: 'read',
		description:
			'Find securities by name or symbol on some exchanges or of some types.',
	},
	'securities.listEasyToBorrow': {
		method: 'GET',
		path: '/v1/markets/etb',
		riskLevel: 'read',
		description: 'List the securities that Tradier accounts can sell short.',
	},
	'market.getClock': {
		method: 'GET',
		path: '/v1/markets/clock',
		riskLevel: 'read',
		description:
			'See if the market is open and when that changes. Hours are in New York time.',
	},
	'market.getCalendar': {
		method: 'GET',
		path: '/v1/markets/calendar',
		query: ['month', 'year'],
		riskLevel: 'read',
		description:
			'Get the trading days and hours of a month. This month if you give none.',
	},
	'watchlists.list': {
		method: 'GET',
		path: '/v1/watchlists',
		riskLevel: 'read',
		description: 'List your watchlists.',
	},
	'watchlists.create': {
		method: 'POST',
		path: '/v1/watchlists',
		body: 'form',
		riskLevel: 'write',
		description: 'Create a watchlist.',
	},
	'watchlists.get': {
		method: 'GET',
		path: '/v1/watchlists/{watchlist_id}',
		riskLevel: 'read',
		description: 'Get a watchlist with its symbols.',
	},
	'watchlists.update': {
		method: 'PUT',
		path: '/v1/watchlists/{watchlist_id}',
		body: 'form',
		riskLevel: 'destructive',
		description:
			'Change the name of a watchlist, or replace all its symbols. Without symbols the list keeps them.',
	},
	'watchlists.delete': {
		method: 'DELETE',
		path: '/v1/watchlists/{watchlist_id}',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a watchlist.',
	},
	'watchlists.addSymbols': {
		method: 'POST',
		path: '/v1/watchlists/{watchlist_id}/symbols',
		body: 'form',
		riskLevel: 'write',
		description: 'Add symbols to a watchlist. The others stay.',
	},
	'watchlists.removeSymbol': {
		method: 'DELETE',
		path: '/v1/watchlists/{watchlist_id}/symbols/{symbol}',
		riskLevel: 'destructive',
		description: 'Take a symbol off a watchlist.',
	},
} as const satisfies Record<string, Route>;
