/**
 * Whether an alert's condition holds right now. Kite sends an alert's orders as
 * soon as it does, so an alert with orders is only saved while it does not.
 * The values follow Kite Web and Zerodha's own CLI.
 */

// unknown: one instrument's entry in a market quote, checked field by field.
type Quote = Record<string, unknown>;

export const ALERT_ATTRIBUTES = [
	'LastTradedPrice',
	'HighPrice',
	'LowPrice',
	'OpenPrice',
	'ClosePrice',
	'DayChange',
	'DayChangePercent',
	'IntraDayChange',
	'IntraDayChangePercent',
	'LastTradedQuantity',
	'AverageTradePrice',
	'VolumeTraded',
	'TotalBuyQuantity',
	'TotalSellQuantity',
	'OpenInterest',
	'OpenInterestDayHigh',
	'OpenInterestDayLow',
] as const;
export type AlertAttribute = (typeof ALERT_ATTRIBUTES)[number];

export const ALERT_OPERATORS = ['<=', '>=', '<', '>', '=='] as const;
export type AlertOperator = (typeof ALERT_OPERATORS)[number];

// An index has prices and no trades: its quantities read 0 and mean nothing.
const ON_AN_INDEX: readonly AlertAttribute[] = [
	'LastTradedPrice',
	'HighPrice',
	'LowPrice',
	'OpenPrice',
	'ClosePrice',
	'DayChange',
	'DayChangePercent',
	'IntraDayChange',
	'IntraDayChangePercent',
];

/** The names a quote may have for an alert's instrument. Alerts keep indices under INDICES. */
export function quoteNames(exchange: string, tradingsymbol: string): string[] {
	return exchange === 'INDICES'
		? [`NSE:${tradingsymbol}`, `BSE:${tradingsymbol}`]
		: [`${exchange}:${tradingsymbol}`];
}

const number = (value: unknown): number | undefined =>
	typeof value === 'number' && Number.isFinite(value) ? value : undefined;
// Kite writes 0 for a price it doesn't have.
const price = (value: unknown): number | undefined => {
	const found = number(value);
	return found !== undefined && found > 0 ? found : undefined;
};

/** What the attribute is now, or undefined when the quote doesn't say. */
export function currentValue(
	attribute: AlertAttribute,
	exchange: string,
	quote: Quote,
): number | undefined {
	if (exchange === 'INDICES' && !ON_AN_INDEX.includes(attribute))
		return undefined;
	const ohlc = (quote.ohlc ?? {}) as Quote;
	const last = price(quote.last_price);
	const change = (from: number | undefined, percent: boolean) => {
		if (last === undefined || from === undefined) return undefined;
		return percent ? (last / from - 1) * 100 : last - from;
	};
	switch (attribute) {
		case 'LastTradedPrice':
			return last;
		case 'HighPrice':
			return price(ohlc.high);
		case 'LowPrice':
			return price(ohlc.low);
		case 'OpenPrice':
			return price(ohlc.open);
		case 'ClosePrice':
			return price(ohlc.close);
		case 'DayChange':
			return change(price(ohlc.close), false);
		case 'DayChangePercent':
			return change(price(ohlc.close), true);
		case 'IntraDayChange':
			return change(price(ohlc.open), false);
		case 'IntraDayChangePercent':
			return change(price(ohlc.open), true);
		case 'LastTradedQuantity':
			return number(quote.last_quantity);
		case 'AverageTradePrice':
			return price(quote.average_price);
		case 'VolumeTraded':
			return number(quote.volume);
		case 'TotalBuyQuantity':
			return number(quote.buy_quantity);
		case 'TotalSellQuantity':
			return number(quote.sell_quantity);
		case 'OpenInterest':
			return number(quote.oi);
		case 'OpenInterestDayHigh':
			return number(quote.oi_day_high);
		case 'OpenInterestDayLow':
			return number(quote.oi_day_low);
	}
}

/** Values within rounding of each other count as equal: 100 to 100.60 is 0.5999999999999943. */
export function holds(
	value: number,
	operator: AlertOperator,
	level: number,
): boolean {
	const equal = Math.abs(value - level) < 1e-9;
	switch (operator) {
		case '<=':
			return value < level || equal;
		case '>=':
			return value > level || equal;
		case '<':
			return value < level;
		case '>':
			return value > level;
		case '==':
			return equal;
	}
}
