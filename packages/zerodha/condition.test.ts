import type { AlertAttribute } from './condition';
import { ALERT_ATTRIBUTES, currentValue, holds, quoteNames } from './condition';

const quote = {
	last_price: 100.6,
	last_quantity: 5,
	average_price: 99,
	volume: 1000,
	buy_quantity: 0,
	sell_quantity: 7,
	oi: 3,
	oi_day_high: 4,
	oi_day_low: 2,
	ohlc: { open: 98, high: 101, low: 97, close: 100 },
};

it('reads every attribute an alert can watch', () => {
	const values = Object.fromEntries(
		ALERT_ATTRIBUTES.map((name) => [name, currentValue(name, 'NSE', quote)]),
	);
	expect(values).toEqual({
		LastTradedPrice: 100.6,
		HighPrice: 101,
		LowPrice: 97,
		OpenPrice: 98,
		ClosePrice: 100,
		DayChange: expect.closeTo(0.6),
		DayChangePercent: expect.closeTo(0.6),
		IntraDayChange: expect.closeTo(2.6),
		IntraDayChangePercent: expect.closeTo(2.653),
		LastTradedQuantity: 5,
		AverageTradePrice: 99,
		VolumeTraded: 1000,
		TotalBuyQuantity: 0,
		TotalSellQuantity: 7,
		OpenInterest: 3,
		OpenInterestDayHigh: 4,
		OpenInterestDayLow: 2,
	});
});

it.each<[AlertAttribute, string, object]>([
	['LastTradedPrice', 'NSE', { last_price: 0 }],
	['LastTradedPrice', 'NSE', {}],
	['LastTradedPrice', 'NSE', { last_price: '100' }],
	['DayChange', 'NSE', { last_price: 100, ohlc: { close: 0 } }],
	['HighPrice', 'NSE', { last_price: 100 }],
	['VolumeTraded', 'INDICES', quote],
])('does not guess %s on %s', (attribute, exchange, from) => {
	expect(currentValue(attribute, exchange, { ...from })).toBeUndefined();
});

it('counts a value within rounding as equal', () => {
	const change = 100.6 - 100;
	expect(change).not.toBe(0.6);
	expect(holds(change, '>=', 0.6)).toBe(true);
	expect(holds(change, '<=', 0.6)).toBe(true);
	expect(holds(change, '==', 0.6)).toBe(true);
});

it('compares', () => {
	expect([holds(1, '<', 2), holds(2, '<', 2), holds(3, '<', 2)]).toEqual([
		true,
		false,
		false,
	]);
	expect([holds(1, '>', 2), holds(2, '>', 2), holds(3, '>', 2)]).toEqual([
		false,
		false,
		true,
	]);
});

it('finds an index on both exchanges', () => {
	expect(quoteNames('INDICES', 'SENSEX')).toEqual(['NSE:SENSEX', 'BSE:SENSEX']);
	expect(quoteNames('NFO', 'X')).toEqual(['NFO:X']);
});
