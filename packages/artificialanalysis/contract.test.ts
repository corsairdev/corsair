import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { artificialanalysisEndpointMeta } from './endpoints/catalog';
import {
	ArtificialanalysisManifestSchema,
	artificialanalysisManifest,
} from './endpoints/manifest';
import { getArtificialanalysisOutputSchema } from './endpoints/openapi-schema';
import type {
	ArtificialanalysisContext,
	ArtificialanalysisOperationId,
} from './index';
import { artificialanalysis, createArtificialanalysisOperation } from './index';
import type { Echo } from './privacy';
import { collectEcho, scrubText } from './privacy';
import examples from './response-examples.json';
import fixtures from './wire-fixtures.json';

const key = 'mock-artificialanalysis-connection';
const ctx = { key: key } as ArtificialanalysisContext;

function response(body: unknown = null, status = 200) {
	return new Response(body === null ? null : JSON.stringify(body), { status });
}

it('has a wire fixture for every documented benchmark operation', () => {
	const manifest = ArtificialanalysisManifestSchema.parse(
		artificialanalysisManifest,
	);
	expect(manifest.operations.map((op) => op.id)).toEqual(
		fixtures.map((fixture) => fixture.id),
	);
	expect(
		manifest.operations.every(
			(op) =>
				op.method === 'GET' &&
				artificialanalysisEndpointMeta[op.id as ArtificialanalysisOperationId]
					.riskLevel === 'read',
		),
	).toBe(true);
});

it.each(fixtures)(
	'$id sends the documented GET and returns typed data',
	async ({ id, url, args, response: result }) => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(response(result));
		const output = await createArtificialanalysisOperation(
			id as ArtificialanalysisOperationId,
		)(ctx, args as never);
		expect(fetch).toHaveBeenCalledTimes(1);
		const [actual, init] = fetch.mock.calls[0] ?? [];
		const sorted = (value: string) => {
			const target = new URL(value);
			target.searchParams.sort();
			return target.toString();
		};
		expect(sorted(String(actual))).toBe(sorted(url));
		expect(init?.method).toBe('GET');
		expect(init?.body).toBeUndefined();
		expect(new Headers(init?.headers).get('x-api-key')).toBe(key);
		expect(
			getArtificialanalysisOutputSchema(id).safeParse(output).success,
		).toBe(true);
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
		await createIntegrationAndAccount(db.db, 'artificialanalysis', 'default');
		const corsair = createCorsair({
			plugins: [artificialanalysis({ key })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const fixture = fixtures.find(
			(item) => item.id === 'language.listModelsFree',
		);
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => response(fixture?.response));
		await corsair.artificialanalysis.api.language.listModelsFree({ page: 1 });
		await corsair.artificialanalysis.keys.issue_new_dek();
		await corsair.artificialanalysis.keys.set_api_key(
			'stored-artificialanalysis-connection',
		);
		await corsair.artificialanalysis.api.language.listModelsFree({ page: 1 });
		expect(
			fetch.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('X-API-Key'),
			),
		).toEqual([`${key}`, 'stored-artificialanalysis-connection']);
	} finally {
		db.cleanup();
	}
});

it.each(examples)(
	'$id parses its documented success response',
	({ id, body }) => {
		expect(getArtificialanalysisOutputSchema(id).safeParse(body).success).toBe(
			true,
		);
	},
);

it('honors the shared quota without replay and keeps retryAfter', async () => {
	const mock = new Response(
		JSON.stringify({
			error: { code: 'rate_limit', message: 'Quota exhausted for --..' },
		}),
		{ status: 429, headers: { 'retry-after': '1' } },
	);
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(mock);
	await expect(
		createArtificialanalysisOperation('language.listModelsFree')(
			{ ...ctx, key: '--..' },
			{},
		),
	).rejects.toMatchObject({
		status: 429,
		retryAfter: 1_000,
		message: expect.stringContaining('Quota exhausted for [REDACTED]'),
	});
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('rejects an empty 200 and preserves numeric output equal to the key', async () => {
	const row = fixtures.find((item) => item.id === 'language.listModelsFree');
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response());
	mock.mockResolvedValueOnce(response({ ...row?.response, api_key: '1' }));
	const read = createArtificialanalysisOperation('language.listModelsFree');
	await expect(read(ctx, {})).rejects.toThrow('empty response body');
	await expect(read({ ...ctx, key: '1' }, {})).resolves.toMatchObject({
		pagination: { page: 1 },
	});
});

it('bounds diagnostic scanning on an 80K input', () => {
	const start = performance.now();
	expect(scrubText('A'.repeat(80_000), [])).toBe('[REDACTED]');
	expect(performance.now() - start).toBeLessThan(1_000);
});

it('keeps retry metadata when diagnostics contain a malformed location', async () => {
	const bad = new Response(
		JSON.stringify({
			detail: [{ loc: ['page', { toString: null }], msg: 'Invalid page' }],
		}),
		{ status: 429, headers: { 'retry-after': '2' } },
	);
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(bad);
	await expect(
		createArtificialanalysisOperation('language.listModelsFree')(ctx, {}),
	).rejects.toMatchObject({
		status: 429,
		retryAfter: 2_000,
		message: expect.stringContaining('Invalid page'),
	});
});

it('redacts an invalid credential rejected during header construction', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	const badKey = 'mock key first line\nmock key second line';
	await expect(
		createArtificialanalysisOperation('language.listModelsFree')(
			{ ...ctx, key: badKey },
			{},
		),
	).rejects.toThrow(/^Invalid Artificial Analysis API key format$/);
	expect(fetch).not.toHaveBeenCalled();
});
