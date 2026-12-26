import assert from 'node:assert/strict';
import test from 'node:test';
import { costExamples } from './examples';
import { startingPrices } from './price-lists';
import { fallbackRates, rateStamp, readablePrice, usd } from './rates';
import { readRates } from './read-rates';

const rate = {
	plugin: 'deepgram',
	operationId: 'media.transcribe',
	unit: 'second',
	credits: 0.2,
	minCredits: 1,
};
const feed = {
	asOf: '2026-12-22T00:00:00.000Z',
	creditsPerUsd: 1000,
	rates: [rate],
};
test('keeps fractional rates, metering units and minimums without private fields', () => {
	const data = readRates({
		...feed,
		rates: [
			{ ...rate, providerCostCents: 20 },
			{ ...rate, plugin: 'apollo' },
		],
	});
	assert.equal(data.snapshot, false);
	assert.deepEqual(data.rows, [
		{
			name: 'Deepgram',
			description: 'media.transcribe · per second',
			credits: 0.2,
			minCredits: 1,
		},
	]);
	assert.equal(usd(0.2, 1000), '$0.0002');
	assert.equal(usd(0.00005, 1000), '$0.00000005');
	assert.equal(usd(0, 1000), '$0.00');
});
test('rejects an empty or invalid rate feed as a whole', () => {
	for (const value of [
		null,
		{ ...feed, rates: [] },
		{ ...feed, creditsPerUsd: 0 },
		{ ...feed, rates: [rate, { ...rate, credits: -1 }] },
	]) {
		assert.equal(readRates(value), fallbackRates);
	}
});

test('examples require exact operations and units and respect minimums', () => {
	const search = {
		...rate,
		plugin: 'bravesearch',
		operationId: 'web.search',
		unit: 'call',
		credits: 20,
		minCredits: 0,
	};
	const example = (overrides: Partial<typeof rate>) =>
		costExamples(readRates({ ...feed, rates: [{ ...search, ...overrides }] }));
	assert.deepEqual(
		costExamples(fallbackRates).map((row) => row.total),
		[20, 120, 50],
	);
	assert.equal(example({})[0].total, 20);
	assert.equal(example({ credits: 20.5 })[0].total, 21);
	assert.equal(example({ minCredits: 25 })[0].total, 25);
	assert.deepEqual(example({ unit: 'credit' }), []);
	assert.deepEqual(example({ operationId: 'news.search' }), []);
	assert.equal(example({ credits: 0, minCredits: 0 })[0].perThousand, null);
	assert.deepEqual(
		costExamples(fallbackRates).map((row) => row.perThousand),
		[50, 8, 20],
	);
	assert.ok(!fallbackRates.rows.some((r) => r.name === 'Corsair Phone'));
});
test('a price for one call is what the call costs', () => {
	const price = (data: typeof fallbackRates, name: string) =>
		startingPrices(data).find((one) => one.name === name)?.price;
	const call = (credits: number, minCredits: number) =>
		price(
			readRates({
				...feed,
				rates: [{ ...rate, unit: 'call', credits, minCredits }],
			}),
			'Deepgram',
		);
	assert.equal(call(20, 1), '$0.02 per call');
	assert.equal(call(0.5, 0), '$0.001 per call');
	assert.equal(call(2, 25), '$0.025 per call');
	// A saved price names its unit, or says nothing after the amount.
	assert.equal(price(fallbackRates, 'Deepgram'), 'from $0.012 per minute');
	assert.equal(price(fallbackRates, 'Reducto'), 'from $0.01 per page');
	assert.equal(price(fallbackRates, 'Brave Search'), '$0.02 per call');
	for (const { price } of startingPrices(fallbackRates))
		assert.doesNotMatch(price, /per $/);
});
test('a saved list shows its original date and a live one the time of the check', () => {
	const data = readRates(feed);
	assert.equal(rateStamp(fallbackRates), 'Saved rates · ' + fallbackRates.date);
	assert.equal(rateStamp(data), 'Rates checked · 2026-12-22 00:00 UTC');
});

test('new providers and operations appear alongside existing prices', () => {
	const data = readRates({
		...feed,
		rates: [
			rate,
			{
				...rate,
				plugin: 'new-provider_2',
				operationId: 'audio.convert',
				unit: 'audio_minute',
				credits: 4,
				minCredits: 0,
			},
		],
	});
	assert.equal(data.snapshot, false);
	assert.equal(data.rows.length, 2);
	assert.equal(data.rows[1].description, 'audio.convert · per audio minute');
});

test('meters one audio call and five separate image searches at the supplied rates', () => {
	const images = {
		...rate,
		plugin: 'parallel',
		operationId: 'images.search',
		unit: 'call',
		credits: 20,
		minCredits: 0,
	};
	const examples = (credits: number, minCredits: number) =>
		costExamples(
			readRates({
				...feed,
				rates: [
					{ ...rate, minCredits: 10 },
					{ ...images, credits, minCredits },
				],
			}),
		);
	assert.deepEqual(
		examples(20, 0).map((row) => row.total),
		[360, 100],
	);
	assert.equal(examples(0.2, 0)[1].total, 5);
	assert.equal(examples(0.2, 2)[1].total, 10);
	assert.equal(examples(1.2, 0)[1].total, 10);
	assert.deepEqual(
		costExamples(
			readRates({ ...feed, rates: [{ ...images, unit: 'record' }] }),
		),
		[],
	);
});

test('prices are read in dollars for a minute, a million tokens or one call', () => {
	assert.deepEqual(readablePrice(0.2, 'second', 1000), {
		amount: '$0.012',
		unit: 'minute',
		times: 60,
	});
	assert.equal(readablePrice(0.00005, 'token', 1000).amount, '$0.05');
	assert.equal(readablePrice(20, 'call', 1000).amount, '$0.02');
});

test('each paid provider is listed once, at the lowest price it sells', () => {
	const call = { ...rate, unit: 'call', minCredits: 0 };
	const prices = startingPrices(
		readRates({
			...feed,
			rates: [
				{ ...rate, minCredits: 10 },
				{ ...call, plugin: 'bravesearch', credits: 20 },
				{ ...call, plugin: 'tinyfish', credits: 60 },
				{ ...call, plugin: 'tinyfish', credits: 10 },
				{ ...call, plugin: 'tinyfish', credits: 0 },
				{ ...call, plugin: 'anyapi', unit: 'usd', credits: 1000 },
				{ ...call, plugin: 'exa', unit: 'usd', credits: 1000, minCredits: 10 },
				{ ...call, plugin: 'pexels', credits: 0 },
				{ ...call, plugin: 'corsairpeople', unit: 'record', credits: 2 },
			],
		}),
	);
	assert.deepEqual(prices, [
		{ name: 'Corsair People', price: '$0.002 per record' },
		{ name: 'AnyAPI', price: 'The provider’s own price' },
		{ name: 'Brave Search', price: '$0.02 per call' },
		{ name: 'Deepgram', price: '$0.012 per minute' },
		{ name: 'Exa', price: 'from $0.01 per call' },
		{ name: 'TinyFish', price: 'from $0.01 per call' },
	]);
});
