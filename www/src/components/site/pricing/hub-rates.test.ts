import assert from 'node:assert/strict';
import test from 'node:test';
import { peopleExample } from './examples';
import { catalogRates } from './hub-rates';
import { fallbackRates } from './rates';
import { readRates } from './read-rates';

const body = {
	asOf: '2026-12-22T00:00:00Z',
	creditsPerUsd: 1000,
	rates: ['companies.listEmployees', 'people.findWorkEmail'].map(
		(operationId, i) => ({
			plugin: 'corsairpeople',
			operationId,
			credits: i + 3,
			unit: 'record',
			minCredits: 0,
		}),
	),
};
test('the site reads the Lug catalog without personal credentials', async () => {
	let target = '',
		headers: Headers | undefined;
	const result = await catalogRates(async (url, options) => {
		target = String(url);
		headers = new Headers(options?.headers);
		return Response.json(body);
	});
	assert.equal(target, 'https://lug.dev/api/operation-rates');
	assert.deepEqual(Array.from(headers ?? []), []);
	assert.equal(result.snapshot, false);
	assert.deepEqual(peopleExample(result), {
		list: 15,
		emails: 12,
		total: 27,
		preview: 6,
		email: 4,
	});
	assert.equal(peopleExample({ ...result, rows: result.rows.slice(1) }), null);
	for (const overrides of [{ minCredits: 1 }, { credits: null }]) {
		assert.equal(
			peopleExample({
				...result,
				rows: [{ ...result.rows[0], ...overrides }, result.rows[1]],
			}),
			null,
		);
	}
});
test('missing or malformed upstream data stays labelled as saved', async () => {
	for (const response of [
		new Response(null, { status: 404 }),
		Response.json({ ...body, rates: [] }),
		new Response('bad'),
	])
		assert.equal(await catalogRates(async () => response), fallbackRates);
	assert.equal(
		await catalogRates(async () => {
			throw new Error('timeout');
		}),
		fallbackRates,
	);
});

test('rounds the employee list once and each work email separately', () => {
	const data = readRates({
		...body,
		rates: body.rates.map((row) => ({ ...row, credits: 0.2 })),
	});
	assert.deepEqual(peopleExample(data), {
		list: 1,
		emails: 3,
		total: 4,
		preview: 1,
		email: 1,
	});
});
