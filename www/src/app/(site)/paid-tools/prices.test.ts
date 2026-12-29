import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fallbackRates } from '@/components/site/pricing/rates';
import { toolPrices } from './prices';

const rates = (credits: number, minCredits = 0) =>
	({
		...fallbackRates,
		snapshot: false,
		creditsPerUsd: 1000,
		rows: [
			{
				...fallbackRates.rows[0],
				name: 'Tool',
				description: 'things.find · per record',
				credits,
				minCredits,
			},
		],
	}) as unknown as Parameters<typeof toolPrices>[0];
const cost = (credits: number, minimum?: number) => {
	const prices = toolPrices(rates(credits, minimum), 'Tool');
	return (use?: { calls?: number; records?: number }) =>
		prices.cost('things.find', use);
};
const { money } = toolPrices(rates(1), 'Tool');

test('each call is rounded up on its own', () => {
	assert.equal(cost(0.2)({ calls: 3 }), money(3));
	assert.equal(cost(0.2)({ records: 3 }), money(1));
	assert.equal(cost(2)({ records: 5 }), money(10));
});

test('a minimum counts once for each call, not for each record', () => {
	assert.equal(cost(1, 10)({ records: 5 }), money(10));
	assert.equal(cost(1, 10)({ calls: 2 }), money(20));
});
