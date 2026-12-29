import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { web3careerEndpointMeta } from './endpoints/catalog';
import {
	Web3CareerManifestSchema,
	web3careerManifest,
} from './endpoints/manifest';
import { getWeb3CareerOutputSchema } from './endpoints/openapi-schema';
import type { Web3CareerContext, Web3CareerOperationId } from './index';
import { createWeb3CareerOperation, web3career } from './index';
import type { Echo } from './privacy';
import { collectEcho, maskOutput, scrubText } from './privacy';
import examples from './response-examples.json';
import fixtures from './wire-fixtures.json';

const key = 'mock-web3career-connection';
const ctx = { key: key } as Web3CareerContext;

function response(body: unknown = null, status = 200) {
	return new Response(body === null ? null : JSON.stringify(body), { status });
}

it('has a wire fixture for each read-only operation', () => {
	expect(
		Web3CareerManifestSchema.parse(web3careerManifest).operations.map(
			(op) => op.id,
		),
	).toEqual(fixtures.map((fixture) => fixture.id));
	expect(
		Object.values(web3careerEndpointMeta).map((op) => op.riskLevel),
	).toEqual(['read', 'read']);
});

const feed =
	'<?xml version="1.0"?><rss version="2.0"><channel><title>Web3 Jobs</title></channel></rss>';
it.each(fixtures)(
	'$id sends the documented request',
	async ({ id, url, args, status, response: result }) => {
		const rss = id === 'jobs.rss';
		const reply = rss
			? new Response(feed, {
					status,
					headers: { 'Content-Type': 'application/rss+xml' },
				})
			: response(
					['Web3 Jobs API', 'parameters', (result as { jobs: unknown[] }).jobs],
					status,
				);
		const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(reply);
		const output = await createWeb3CareerOperation(id as Web3CareerOperationId)(
			ctx,
			args as never,
		);
		const [actual, init] = fetch.mock.calls[0] ?? [];
		const expected = new URL(url);
		expected.searchParams.set('token', key);
		const actualUrl = new URL(String(actual));
		expect(actualUrl.origin + actualUrl.pathname).toBe(
			expected.origin + expected.pathname,
		);
		expect(Object.fromEntries(actualUrl.searchParams)).toEqual(
			Object.fromEntries(expected.searchParams),
		);
		expect(init?.method).toBe('GET');
		expect(init?.body).toBeUndefined();
		expect(output).toEqual(
			rss ? { text: feed, contentType: 'application/rss+xml' } : result,
		);
		expect(getWeb3CareerOutputSchema(id).safeParse(output).success).toBe(true);
	},
);

it('scrubs credential echoes and handles blank and punctuation-only values', () => {
	const echoes: Echo[] = [];
	for (const [name, value] of [
		['password', ''],
		['name', ''],
		['name', ' '],
		['password', '--..'],
	] as const) {
		collectEcho(value, {}, name, echoes);
	}
	expect(scrubText('Bad input: --..', echoes)).toBe('Bad input: [REDACTED]');
});

it('uses the stored credential and uses the default option when storage is empty', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'web3career', 'default');
		const corsair = createCorsair({
			plugins: [web3career({ key })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(response(['Web3 Jobs API', []]))
			.mockResolvedValueOnce(response(['Web3 Jobs API', []]));
		await corsair.web3career.api.jobs.search({ limit: 1 });
		await corsair.web3career.keys.issue_new_dek();
		await corsair.web3career.keys.set_api_key('stored-web3career-connection');
		await corsair.web3career.api.jobs.search({ limit: 1 });
		expect(
			fetch.mock.calls.map(([url]) =>
				new URL(String(url)).searchParams.get('token'),
			),
		).toEqual([key, 'stored-web3career-connection']);
	} finally {
		db.cleanup();
	}
});

it.each(examples)(
	'$id parses its documented success response',
	({ id, body }) => {
		expect(getWeb3CareerOutputSchema(id).safeParse(body).success).toBe(true);
	},
);

it('masks numeric and punctuation-only credentials while retaining unrelated values', () => {
	const echoes: Echo[] = [];
	collectEcho(862451, {}, 'PIN', echoes);
	collectEcho('--..', {}, 'password', echoes);
	expect(
		scrubText('Invalid PIN 862451 and --.. with 130000 remaining', echoes),
	).toBe('Invalid PIN [REDACTED] and [REDACTED] with 130000 remaining');
	expect(maskOutput({ diagnostic: 862451, count: 130000 }, '862451')).toEqual({
		diagnostic: '[REDACTED]',
		count: 130000,
	});
	expect(scrubText('x'.repeat(80_000) + ' private@example.com', echoes)).toBe(
		'[REDACTED]',
	);
});

it('preserves attribution through the vendor response envelope', async () => {
	const apply_url = 'https://web3.career/r/signed-tracking?source=web3';
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			response([
				'Web3 Jobs API',
				[{ id: 9, title: 'Protocol Engineer', apply_url }],
			]),
		);
	await expect(
		createWeb3CareerOperation('jobs.search')(ctx, {
			remote: true,
			tag: 'solidity',
		}),
	).resolves.toEqual({
		jobs: [{ id: 9, title: 'Protocol Engineer', apply_url }],
	});
});

it('returns an empty list for a documented empty search', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response(['Web3 Jobs API', []]));
	await expect(
		createWeb3CareerOperation('jobs.search')(ctx, {}),
	).resolves.toEqual({ jobs: [] });
});

it('rejects an out-of-range page size before transport', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	await expect(
		createWeb3CareerOperation('jobs.search')(ctx, { limit: 101 }),
	).rejects.toThrow(/limit/);
	expect(fetch).not.toHaveBeenCalled();
});

it('redacts a query credential echoed by the provider', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response({ message: `Invalid token ${key}` }, 401));
	await expect(
		createWeb3CareerOperation('jobs.search')(ctx, {}),
	).rejects.toMatchObject({
		status: 401,
		message: 'Web3 Career HTTP 401: Invalid token [REDACTED]',
		request: { url: '/api/v1' },
	});
});

it('accepts the documented flat job list', async () => {
	const jobs = [
		{
			id: 'job-1',
			title: 'Protocol Engineer',
			apply_url: 'https://web3.career/r/sample',
		},
	];
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(response(jobs));
	await expect(
		createWeb3CareerOperation('jobs.search')(ctx, {}),
	).resolves.toEqual({ jobs });
});

it('rejects a nested response if a row is not an object', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response(['Web3 Jobs API', [17]]));
	await expect(
		createWeb3CareerOperation('jobs.search')(ctx, {}),
	).rejects.toThrow('invalid jobs list');
});

it('accepts an RSS root after XML declaration, comments and processing instructions', async () => {
	const xml =
		'<?xml version="1.0"?><!-- footer metadata -->\n<?xml-stylesheet href="feed.xsl"?>\n<rss version="2.0"><channel /></rss>';
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(xml, {
			headers: { 'Content-Type': 'application/rss+xml' },
		}),
	);
	await expect(createWeb3CareerOperation('jobs.rss')(ctx, {})).resolves.toEqual(
		{ text: xml, contentType: 'application/rss+xml' },
	);
});

it('rejects remote false before sending a request', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	await expect(
		createWeb3CareerOperation('jobs.search')(ctx, { remote: false } as never),
	).rejects.toThrow('remote');
	expect(fetch).not.toHaveBeenCalled();
});
