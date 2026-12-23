import { performance } from 'node:perf_hooks';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { everyinfraEndpointMeta } from './endpoints/catalog';
import {
	EveryinfraManifestSchema,
	everyinfraManifest,
} from './endpoints/manifest';
import type { EveryinfraContext, EveryinfraOperationId } from './index';
import {
	createEveryinfraOperation,
	EVERYINFRA_OPERATION_IDS,
	everyinfra,
	getEveryinfraOutputSchema,
} from './index';
import type { Echo } from './privacy';
import { collectEcho, scrubText } from './privacy';
import fixtures from './wire-fixtures.json';

const key = 'mock-everyinfra-auth';
const ctx = { key } as EveryinfraContext;
it('covers the selected EveryInfra routes and guards billed collection', () => {
	expect(EveryinfraManifestSchema.safeParse(everyinfraManifest).success).toBe(
		true,
	);
	expect(fixtures.map((fixture) => fixture.id)).toEqual([
		...EVERYINFRA_OPERATION_IDS,
	]);
	expect(everyinfraEndpointMeta['data.collect'].riskLevel).toBe('destructive');
	expect(everyinfraEndpointMeta['jobs.get'].riskLevel).toBe('read');
});

it.each(fixtures)(
	'$id sends the documented wire request',
	async ({
		id,
		method,
		url,
		body,
		args,
		status,
		response,
		headers,
		public: isPublic,
	}) => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(response, { status }));
		const result = await createEveryinfraOperation(id as EveryinfraOperationId)(
			ctx,
			args as never,
		);
		expect(fetch).toHaveBeenCalledTimes(1);
		const [actual, init] = fetch.mock.calls[0] ?? [];
		expect(init?.method).toBe(method);
		const target = new URL(String(actual));
		expect(target.toString()).toBe(url);
		const sentHeaders = new Headers(init?.headers);
		expect(sentHeaders.get('Authorization')).toBe(
			isPublic ? null : `Bearer ${key}`,
		);
		for (const [field, value] of Object.entries(headers))
			expect(sentHeaders.get(field)).toBe(value);
		if (body) {
			expect(new Headers(init?.headers).get('Content-Type')).toBe(
				'application/json',
			);
			expect(JSON.parse(String(init?.body))).toEqual(body);
		} else expect(init?.body).toBeUndefined();
		expect(getEveryinfraOutputSchema(id).safeParse(response).success).toBe(
			true,
		);
		expect(result).toBeDefined();
	},
);

it('submits the documented async request and polls the returned job id', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	fetch.mockResolvedValueOnce(
		Response.json(
			{
				job_id: 'job_0128',
				status: 'running',
				poll_url: '/api/v1/jobs/job_0128',
			},
			{ status: 202 },
		),
	);
	fetch.mockResolvedValueOnce(
		Response.json({
			job_id: 'job_0128',
			status: 'succeeded',
			results: [{ id: 'post_0128' }],
		}),
	);
	const corsair = createCorsair({ plugins: [everyinfra({ key })] });
	const args = {
		platform: 'tiktok',
		action: 'search',
		params: { keyword: 'AI infrastructure', limit: 10 },
		mode: 'async' as const,
	};
	const submit = createEveryinfraOperation('data.collect');
	const result = await submit(ctx, {
		...args,
		idempotencyKey: 'infra-search-20260701',
	});
	expect(result).toMatchObject({ job_id: 'job_0128', status: 'running' });
	const [target, send] = fetch.mock.calls[0] ?? [];
	expect(target).toBe('https://api.everyinfra.com/api/v1/social');
	expect(send?.method).toBe('POST');
	expect(JSON.parse(String(send?.body))).toEqual(args);
	expect(new Headers(send?.headers).get('Idempotency-Key')).toBe(
		'infra-search-20260701',
	);
	expect(
		await corsair.everyinfra.api.jobs.get({ job_id: 'job_0128' }),
	).toMatchObject({ status: 'succeeded' });
	expect(fetch.mock.calls[1]?.[0]).toBe(
		'https://api.everyinfra.com/api/v1/jobs/job_0128',
	);
});

it('supports keyless discovery and refuses a private read without credentials', async () => {
	const corsair = createCorsair({ plugins: [everyinfra()] });
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ tools: [] }));
	await expect(
		corsair.everyinfra.api.search.listTools({}),
	).resolves.toMatchObject({ tools: [] });
	expect(
		new Headers(fetch.mock.calls[0]?.[1]?.headers).has('Authorization'),
	).toBe(false);
	await expect(corsair.everyinfra.api.account.get({})).rejects.toThrow();
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('rejects a tool parameter that does not belong to the selected search tool', async () => {
	const run = createEveryinfraOperation('search.run');
	await expect(
		run(ctx, {
			request: { tool: 'read', params: { q: 'event coverage' } },
		} as never),
	).rejects.toThrow('Invalid EveryInfra input');
});

it('retains the provider error code and does not leak a short credential', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				error: {
					code: 'insufficient_balance',
					message: 'Insufficient balance for credential --..',
				},
			},
			{ status: 402 },
		),
	);
	await expect(
		createEveryinfraOperation('account.get')({ ...ctx, key: '--..' }, {}),
	).rejects.toMatchObject({
		status: 402,
		message: expect.stringContaining(
			'insufficient_balance: Insufficient balance for credential [REDACTED]',
		),
	});
});

it('rejects an empty 200 read and keeps money values that match the credential', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null));
	const get = createEveryinfraOperation('account.get');
	await expect(get(ctx, {})).rejects.toThrow('returned an empty response body');
	fetch.mockResolvedValueOnce(
		Response.json({
			balance: { total_usd: 42, paid_usd: 42, bonus_usd: 0 },
			api_key: '42',
		}),
	);
	await expect(get({ ...ctx, key: '42' }, {})).resolves.toMatchObject({
		balance: { total_usd: 42, paid_usd: 42 },
	});
});

it('ignores empty echo values, redacts short credentials, and bounds long diagnostics', () => {
	const echoes: Echo[] = [];
	for (const [name, value] of [
		['password', ''],
		['title', ''],
		['title', ' '],
		['password', '--..'],
		['apiKey', '4850'],
	]) {
		collectEcho(value, {}, name ?? '', echoes);
	}
	expect(scrubText('Invalid credentials --.. and 4850', echoes)).toBe(
		'Invalid credentials [REDACTED] and [REDACTED]',
	);
	const start = performance.now();
	expect(scrubText('A'.repeat(80_000), echoes)).toBe('[REDACTED]');
	expect(performance.now() - start).toBeLessThan(1_000);
});

it('prefers the connection key and falls back on the default tenant', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'everyinfra', 'default');
		const corsair = createCorsair({
			plugins: [everyinfra({ key })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({ balance: { total_usd: 5 } }))
			.mockResolvedValueOnce(Response.json({ balance: { total_usd: 2 } }));
		await corsair.everyinfra.api.account.get({});
		await corsair.everyinfra.keys.issue_new_dek();
		await corsair.everyinfra.keys.set_api_key('stored-mock-everyinfra');
		await corsair.everyinfra.api.account.get({});
		expect(
			fetch.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('Authorization'),
			),
		).toEqual([`Bearer ${key}`, 'Bearer stored-mock-everyinfra']);
	} finally {
		db.cleanup();
	}
});

it('accepts flat tool arguments and separates an unrecognized 202 from a pollable job', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ results: [] }));
	await expect(
		createEveryinfraOperation('search.run')(ctx, {
			request: { tool: 'web', q: 'event coverage' },
		}),
	).resolves.toBeDefined();
	expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual({
		tool: 'web',
		q: 'event coverage',
	});
	const body = {
		id: 'req-mock',
		job_id: 42,
		status: 'running',
		poll_url: '/api/v1/jobs/42',
	};
	fetch.mockResolvedValueOnce(Response.json(body, { status: 202 }));
	await expect(
		createEveryinfraOperation('data.collect')(ctx, {
			platform: 'tiktok',
			action: 'search',
			params: { keyword: 'event coverage' },
			mode: 'async',
		}),
	).resolves.toEqual({ ok: true, status: 202, body });
});

it('redacts percent-space credentials and caller-defined invalid parameter keys', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ error: { message: 'Invalid key alpha%20beta' } },
				{ status: 400 },
			),
		);
	await expect(
		createEveryinfraOperation('account.get')({ ...ctx, key: 'alpha beta' }, {}),
	).rejects.toMatchObject({
		status: 400,
		message: expect.stringContaining('Invalid key [REDACTED]'),
	});
	await expect(
		createEveryinfraOperation('data.collect')(ctx, {
			platform: 'tiktok',
			action: 'search',
			params: { 'mock@example.test': undefined },
		} as never),
	).rejects.toThrow('invalid parameter value');
	expect(fetch).toHaveBeenCalledTimes(1);
});
