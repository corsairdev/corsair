import { performance } from 'node:perf_hooks';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { harvestapiEndpointMeta } from './endpoints/catalog';
import {
	HarvestapiManifestSchema,
	harvestapiManifest,
} from './endpoints/manifest';
import type { HarvestapiContext, HarvestapiOperationId } from './index';
import {
	createHarvestapiOperation,
	getHarvestapiOutputSchema,
	HARVESTAPI_OPERATION_IDS,
	harvestapi,
} from './index';
import type { Echo } from './privacy';
import { collectEcho, scrubText } from './privacy';
import examples from './response-examples.json';
import fixtures from './wire-fixtures.json';

const key = 'mock-harvestapi-auth';
const ctx = { key } as HarvestapiContext;
const response = (
	body: unknown,
	status = 200,
	headers?: Record<string, string>,
) => Response.json(body, { status, headers });

it('covers each public API-key route', () => {
	expect(HarvestapiManifestSchema.safeParse(harvestapiManifest).success).toBe(
		true,
	);
	expect(fixtures.map(({ id }) => id)).toEqual([...HARVESTAPI_OPERATION_IDS]);
	expect(harvestapiEndpointMeta['companies.get'].riskLevel).toBe('read');
	expect(harvestapiEndpointMeta['leads.search'].riskLevel).toBe('destructive');
});

it.each(fixtures)(
	'$id sends the documented query and parses the response',
	async ({ id, url, args, response: body }) => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(response(body));
		const output = await createHarvestapiOperation(id as HarvestapiOperationId)(
			ctx,
			args as never,
		);
		expect(fetch).toHaveBeenCalledTimes(1);
		const [actual, init] = fetch.mock.calls[0] ?? [];
		expect(String(actual)).toBe(url);
		expect(init?.method).toBe('GET');
		expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
		expect(init?.body).toBeUndefined();
		expect(getHarvestapiOutputSchema(id).safeParse(output).success).toBe(true);
	},
);

it.each(examples)(
	'$id accepts its published example response',
	({ id, body }) => {
		expect(getHarvestapiOutputSchema(id).safeParse(body).success).toBe(true);
	},
);

it('follows company search pages with the documented page parameter', async () => {
	const first = {
		elements: [{ name: 'Google' }],
		pagination: { pageNumber: 1, totalPages: 2 },
	};
	const second = { elements: [], pagination: { pageNumber: 2, totalPages: 2 } };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response(first))
		.mockResolvedValueOnce(response(second));
	const search = createHarvestapiOperation('companies.search');
	const initial = await search(ctx, {
		search: 'Google',
		location: 'Australia',
		page: 1,
	});
	expect(initial.elements?.[0]?.name).toBe('Google');
	expect(initial.pagination?.totalPages).toBe(2);
	const next = await search(ctx, {
		search: 'Google',
		location: 'Australia',
		page: (initial.pagination?.pageNumber ?? 0) + 1,
	});
	expect(next).toMatchObject(second);
	expect(fetch.mock.calls.map(([url]) => url)).toEqual([
		'https://api.harvestapi.io/linkedin/company-search?search=Google&location=Australia&page=1',
		'https://api.harvestapi.io/linkedin/company-search?search=Google&location=Australia&page=2',
	]);
});

it('serializes two workplace choices in one comma-separated query parameter', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response({ elements: [] }));
	await createHarvestapiOperation('jobs.searchSemantic')(ctx, {
		search: 'Growth Analyst',
		location: 'United States',
		workplaceType: ['office', 'remote'],
	});
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://api.harvestapi.io/linkedin/job-search-v2?search=Growth+Analyst&location=United+States&workplaceType=office%2Cremote',
	);
});

it('rejects unrecognized fields and requires a job selector without calling HarvestAPI', async () => {
	await expect(
		createHarvestapiOperation('companies.get')(ctx, {
			query: 'google',
			apikey: 'unexpected',
		} as never),
	).rejects.toThrow('Accepted fields: query');
	await expect(createHarvestapiOperation('jobs.get')(ctx, {})).rejects.toThrow(
		/jobId.*url/,
	);
});

it('fails an empty 200 from a read that promises JSON', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(null));
	await expect(
		createHarvestapiOperation('companies.get')(ctx, { query: 'google' }),
	).rejects.toThrow('returned an empty response body');
});

it('keeps a vendor error code and reason and strips the credential and requested person', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		response(
			{
				error: 400,
				message: 'Invalid query williamhgates using --..',
			},
			400,
		),
	);
	await expect(
		createHarvestapiOperation('profiles.get')(
			{ ...ctx, key: '--..' },
			{ query: 'williamhgates' },
		),
	).rejects.toMatchObject({
		status: 400,
		message: expect.stringContaining(
			'400: Invalid query [REDACTED] using [REDACTED]',
		),
	});
});

it('does not modify a numeric output equal to the key and drops echoed request data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		response({
			status: 200,
			query: { apiKey: '16' },
			pagination: { totalElements: 16 },
			elements: [],
		}),
	);
	const output = await createHarvestapiOperation('companies.search')(
		{ ...ctx, key: '16' },
		{ search: 'Google' },
	);
	expect(output.pagination?.totalElements).toBe(16);
	expect(output).not.toHaveProperty('query');
});

it('supports zero-valued Retry-After for a concurrency rejection', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			response({ error: 429, message: 'Too many requests' }, 429, {
				'Retry-After': '0',
			}),
		)
		.mockResolvedValueOnce(response({ element: { name: 'Google' } }));
	await expect(
		createHarvestapiOperation('companies.get')(ctx, { query: 'google' }),
	).resolves.toMatchObject({ element: { name: 'Google' } });
	expect(fetch).toHaveBeenCalledTimes(2);
});

it('ignores empty fields, masks digit and punctuation credentials and bounds long diagnostics', () => {
	const echoes: Echo[] = [];
	for (const [name, value] of [
		['password', ''],
		['search', ''],
		['firstName', ' '],
		['password', '--..'],
		['apiKey', '9856'],
	]) {
		collectEcho(value, {}, name ?? '', echoes);
	}
	expect(scrubText('Invalid query --.. and 9856', echoes)).toBe(
		'Invalid query [REDACTED] and [REDACTED]',
	);
	const start = performance.now();
	expect(scrubText('A'.repeat(80_000), echoes)).toBe('[REDACTED]');
	expect(performance.now() - start).toBeLessThan(1_000);
});

it('uses a stored key ahead of the default-tenant option', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'harvestapi', 'default');
		const corsair = createCorsair({
			plugins: [harvestapi({ key })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(response({ element: { name: 'Google' } }))
			.mockResolvedValueOnce(response({ element: { name: 'Google' } }));
		await corsair.harvestapi.api.companies.get({ query: 'google' });
		await corsair.harvestapi.keys.issue_new_dek();
		await corsair.harvestapi.keys.set_api_key('stored-mock-harvestapi');
		await corsair.harvestapi.api.companies.get({ query: 'google' });
		expect(
			fetch.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('X-API-Key'),
			),
		).toEqual([key, 'stored-mock-harvestapi']);
	} finally {
		db.cleanup();
	}
});

it('requires a semantic search location and refuses easyApply false', async () => {
	const semantic = createHarvestapiOperation('jobs.searchSemantic');
	await expect(semantic(ctx, { search: 'Growth Analyst' })).rejects.toThrow(
		/location.*geoId/,
	);
	await expect(
		semantic(ctx, {
			search: 'Growth Analyst',
			location: 'United States',
			easyApply: false,
		} as never),
	).rejects.toThrow('easyApply');
	await expect(
		semantic(ctx, { search: 'Growth Analyst', geoId: '92000000' }),
	).rejects.toThrow('geoId');
});

it('handles unreadable error bodies and retains status and retry metadata', async () => {
	const broken = new Response(
		new ReadableStream({
			start(controller) {
				controller.error(new Error('Broken body'));
			},
		}),
		{ status: 503, headers: { 'Retry-After': '10' } },
	);
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(broken);
	await expect(
		createHarvestapiOperation('companies.get')(ctx, { query: 'google' }),
	).rejects.toMatchObject({ status: 503, retryAfter: 10_000 });
});

it('retains the provider reason for short names and malformed UTF-16 inputs', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	fetch.mockResolvedValueOnce(
		response({ error: 400, message: 'Invalid search Li' }, 400),
	);
	const malformed = 'ab' + String.fromCharCode(0xd800);
	fetch.mockResolvedValueOnce(
		response({ error: 400, message: 'Invalid input ab%EF%BF%BD' }, 400),
	);
	const search = createHarvestapiOperation('profiles.search');
	await expect(search(ctx, { search: 'Li' })).rejects.toMatchObject({
		status: 400,
		message: expect.stringContaining('Invalid search [REDACTED]'),
	});
	await expect(search(ctx, { search: malformed })).rejects.toMatchObject({
		status: 400,
		message: expect.stringContaining('Invalid input [REDACTED]'),
	});
});

it('retains a bounded diagnostic when nested errors exceed its budget', async () => {
	let detail: unknown = { message: 'Bottom secret reason' };
	for (let depth = 0; depth < 40; depth++) detail = { errors: [detail] };
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			response({ error: 400, message: 'Invalid query', errors: [detail] }, 400),
		);
	await expect(
		createHarvestapiOperation('companies.get')(ctx, { query: 'google' }),
	).rejects.toMatchObject({
		status: 400,
		message: 'HarvestAPI HTTP 400: 400: Invalid query',
	});
});
