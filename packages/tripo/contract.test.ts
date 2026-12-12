import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { tripoEndpointMeta } from './endpoints/catalog';
import { TripoManifestSchema, tripoManifest } from './endpoints/manifest';
import { getTripoOutputSchema } from './endpoints/openapi-schema';
import type { TripoContext, TripoOperationId } from './index';
import { createTripoOperation, tripo } from './index';
import type { Echo } from './privacy';
import { collectEcho, scrubText } from './privacy';
import fixtures from './wire-fixtures.json';

const key = 'mock-tripo-connection';
const ctx = { key: key } as TripoContext;

function response(body: unknown = null, status = 200) {
	return new Response(body === null ? null : JSON.stringify(body), { status });
}

it('covers every supported v3 operation and gates asynchronous work', () => {
	expect(
		TripoManifestSchema.parse(tripoManifest).operations.map((op) => op.id),
	).toEqual(fixtures.map((fixture) => fixture.id));
	expect(tripoEndpointMeta['generation.textToModel'].riskLevel).toBe(
		'destructive',
	);
	expect(tripoEndpointMeta['tasks.getMany'].riskLevel).toBe('read');
});

it.each(fixtures)(
	'$id sends the documented request',
	async ({ id, method, url, media, args, body, status, response: result }) => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(response(result, status));
		const output = await createTripoOperation(id as TripoOperationId)(
			ctx,
			args as never,
		);
		expect(fetch).toHaveBeenCalledTimes(1);
		const [actual, init] = fetch.mock.calls[0] ?? [];
		expect(String(actual)).toBe(url);
		expect(init?.method).toBe(method);
		const headers = new Headers(init?.headers);
		expect(headers.get('Authorization')).toBe(`Bearer ${key}`);
		if (media === 'application/json') {
			expect(headers.get('Content-Type')).toBe(media);
			expect(JSON.parse(String(init?.body))).toEqual(body);
		} else if (media === 'multipart/form-data') {
			expect(headers.get('content-type')).toBeNull();
			expect(init?.body).toBeInstanceOf(FormData);
			const upload = (init?.body as FormData).get('file') as File;
			expect(upload.name).toBe('sample.png');
			expect(upload.type).toBe('image/png');
			expect(await upload.text()).toBe('mock image');
		} else if (
			media === 'application/x-www-form-urlencoded' &&
			body &&
			typeof body === 'object'
		) {
			expect(headers.get('Content-Type')).toBe(media);
			expect(
				Object.fromEntries(new URLSearchParams(String(init?.body))),
			).toEqual(
				Object.fromEntries(
					Object.entries(body).map(([name, value]) => [name, String(value)]),
				),
			);
		} else if (media === 'text/plain') {
			expect(headers.get('Content-Type')).toBe(media);
			expect(init?.body).toBe(body);
		} else expect(init?.body).toBeUndefined();
		expect(getTripoOutputSchema(id).safeParse(output).success).toBe(true);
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
		await createIntegrationAndAccount(db.db, 'tripo', 'default');
		const corsair = createCorsair({
			plugins: [tripo({ key })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const balance = {
			code: 0,
			data: {
				balance: 5,
				frozen: 0,
				currency: 'USD',
				balance_amount: '0.05',
				frozen_amount: '0.00',
			},
		};
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => response(balance));
		await corsair.tripo.api.account.getBalance({});
		await corsair.tripo.keys.issue_new_dek();
		await corsair.tripo.keys.set_api_key('stored-tripo-connection');
		await corsair.tripo.api.account.getBalance({});
		expect(
			fetch.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('Authorization'),
			),
		).toEqual([`Bearer ${key}`, 'Bearer stored-tripo-connection']);
	} finally {
		db.cleanup();
	}
});

it('polls accepted work and retains signed URLs in authenticated task results', async () => {
	const task_id = 'mock-tripo-task';
	const asset = 'https://example.com/model.glb?token=short-lived';
	const submitted = { code: 0, data: { task_id } };
	const completed = {
		code: 0,
		data: {
			task_id,
			type: 'text_to_model',
			status: 'success',
			output: { model_url: asset },
		},
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response(submitted))
		.mockResolvedValueOnce(response(completed));
	const job = { model: 'v3.1-20260211', prompt: 'A small clay lighthouse' };
	await expect(
		createTripoOperation('generation.textToModel')(ctx, job),
	).resolves.toEqual(submitted);
	await expect(
		createTripoOperation('tasks.get')(ctx, { task_id }),
	).resolves.toEqual(completed);
	expect(fetch).toHaveBeenCalledTimes(2);
});

it('reports a nonzero provider code and never retries generation', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			response(
				{ code: 2010, status: 'error', message: 'Invalid account key --..' },
				503,
			),
		);
	const submit = createTripoOperation('generation.textToModel');
	await expect(
		submit(
			{ ...ctx, key: '--..' },
			{ model: 'v3.1-20260211', prompt: 'A small clay lighthouse' },
		),
	).rejects.toMatchObject({
		status: 503,
		message: expect.stringContaining('2010: Invalid account key [REDACTED]'),
	});
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('rejects empty responses and retains numeric credits', async () => {
	const info = {
		code: 0,
		data: {
			balance: 5,
			frozen: 0,
			currency: 'USD',
			balance_amount: '0.05',
			frozen_amount: '0.00',
			api_key: '5',
		},
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response());
	fetch.mockResolvedValueOnce(response(info));
	const read = createTripoOperation('account.getBalance');
	await expect(read(ctx, {})).rejects.toThrow('empty response body');
	await expect(read({ ...ctx, key: '5' }, {})).resolves.toMatchObject({
		data: { balance: 5 },
	});
	const start = performance.now();
	expect(scrubText('A'.repeat(80_000), [])).toBe('[REDACTED]');
	expect(performance.now() - start).toBeLessThan(100);
});
