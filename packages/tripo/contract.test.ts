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

it('uses the stored credential across key rotation', async () => {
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
		await corsair.tripo.keys.issue_new_dek();
		await corsair.tripo.keys.set_api_key('first-stored-token');
		await corsair.tripo.api.account.getBalance({});
		await corsair.tripo.keys.set_api_key('stored-tripo-connection');
		await corsair.tripo.api.account.getBalance({});
		expect(
			fetch.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('Authorization'),
			),
		).toEqual(['Bearer first-stored-token', 'Bearer stored-tripo-connection']);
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
	expect(performance.now() - start).toBeLessThan(1_000);
});

it('keeps a provider 2xx receipt separate when there is no usable task id', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}));
	await expect(
		createTripoOperation('generation.textToModel')(ctx, {
			model: 'v3.1-20260211',
			prompt: 'A toy lighthouse',
		}),
	).resolves.toEqual({ ok: true, status: 200, body: {} });
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('validates documented task option combinations before submitting', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	await expect(
		createTripoOperation('account.listUsageHistory')(ctx, {
			start_time: '2026-10-01T12:30:00+02:00',
			end_time: '2026-11-02T12:30:00+02:00',
		}),
	).rejects.toThrow('31 days');
	await expect(
		createTripoOperation('animations.retarget')(ctx, {
			input: 'mock-task',
			animation: 'preset:walk',
			animations: ['preset:run'],
		}),
	).rejects.toThrow('exactly one');
	await expect(
		createTripoOperation('generation.editMultiview')(ctx, {
			input: 'mock-task',
			prompts: [
				{ view: 'front', prompt: 'Paint red' },
				{ view: 'front', prompt: 'Paint green' },
			],
		}),
	).rejects.toThrow('at most once');
	await expect(
		createTripoOperation('generation.multiviewToModel')(ctx, {
			inputs: ['https://example.com/a.png'],
			model: 'v3.1-20260211',
		}),
	).rejects.toThrow('inputs');
	await expect(
		createTripoOperation('mesh.smartSegment')(ctx, {
			input: 'mock-task',
			seg_type: 'model',
			transform: [],
		}),
	).rejects.toThrow('transform');
	await expect(
		createTripoOperation('models.convert')(ctx, {
			input: 'mock-task',
			format: 'stl',
			scale_mode: 'height',
		} as never),
	).rejects.toThrow('scale_value');
	expect(fetch).not.toHaveBeenCalled();
});

it('accepts reference arrays, task tags, and Blob uploads', async () => {
	const task = { code: 0, data: { task_id: 'mock-task' } };
	const uploaded = { code: 0, data: { file_token: 'file_mock' } };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(task))
		.mockResolvedValueOnce(Response.json(uploaded));
	const args = {
		model: 'banana2',
		prompt: 'Blend these references',
		inputs: ['https://example.com/a.png', 'https://example.com/b.png'],
		external_task_id: 'lighthouse:01',
		metadata: { project: 'render' },
	};
	await expect(
		createTripoOperation('generation.imageToImage')(ctx, args),
	).resolves.toEqual(task);
	expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual(args);
	await expect(
		createTripoOperation('files.upload')(ctx, {
			file: new Blob(['synthetic-image'], { type: 'image/png' }),
		}),
	).resolves.toEqual(uploaded);
	const oversized = new File([new Uint8Array(20_000_001)], 'image.png');
	await expect(
		createTripoOperation('files.upload')(ctx, { file: oversized }),
	).rejects.toThrow('20 MB');
	expect(fetch).toHaveBeenCalledTimes(2);
});

it('omits dynamic keys from validation paths', async () => {
	const metadata = { 'sample@example.test': false };
	await expect(
		createTripoOperation('generation.textToModel')(ctx, {
			model: 'v3.1-20260211',
			prompt: 'A toy lighthouse',
			metadata,
		} as never),
	).rejects.toThrow('metadata.<field>');
});

it('preserves fractional seconds when validating the usage window', async () => {
	const result = { code: 0, data: { items: [], has_more: false } };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(result));
	const usage = createTripoOperation('account.listUsageHistory');
	await expect(
		usage(ctx, {
			start_time: '2026-10-01T02:00:00.0001+02:00',
			end_time: '2026-10-01T00:00:00.0009Z',
		}),
	).resolves.toEqual(result);
	await expect(
		usage(ctx, {
			start_time: '2026-10-01T00:00:00Z',
			end_time: '2026-11-01T00:00:00.0009Z',
		}),
	).rejects.toThrow('31 days');
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('checks default image reference limits and reserves credential metadata keys', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	const generate = createTripoOperation('generation.imageToImage');
	const args = {
		prompt: 'Blend references',
		inputs: ['https://example.com/a.png'],
	};
	await expect(
		generate(ctx, {
			...args,
			inputs: Array.from(
				{ length: 5 },
				(_, i) => `https://example.com/${i}.png`,
			),
		}),
	).rejects.toThrow('at most 4 input images');
	await expect(
		generate(ctx, { ...args, metadata: { token: 'synthetic-value' } }),
	).rejects.toThrow('no credential fields');
	expect(fetch).not.toHaveBeenCalled();
});

it('requires a nonblank task status and a batch task map', async () => {
	const task_id = '123e4567-e89b-42d3-a456-426614174000';
	const noMatches = { code: 0, data: { tasks: {}, missed: [task_id] } };
	const fetch = jest.spyOn(globalThis, 'fetch');
	fetch.mockResolvedValueOnce(
		Response.json({ code: 0, data: { task_id, status: ' ' } }),
	);
	fetch.mockResolvedValueOnce(Response.json({ code: 0, data: {} }));
	fetch.mockResolvedValueOnce(Response.json(noMatches));
	await expect(
		createTripoOperation('tasks.get')(ctx, { task_id }),
	).rejects.toThrow('documented schema');
	const batch = createTripoOperation('tasks.getMany');
	await expect(batch(ctx, { task_ids: [task_id] })).rejects.toThrow(
		'documented schema',
	);
	await expect(batch(ctx, { task_ids: [task_id] })).resolves.toEqual(noMatches);
});

it('validates typed texture guidance and supports omitted views', async () => {
	const answer = { code: 0, data: { task_id: 'mock-texture-task' } };
	const fetch = jest.spyOn(globalThis, 'fetch');
	fetch.mockResolvedValueOnce(Response.json(answer));
	const texture = createTripoOperation('models.texture');
	const input = '550e8400-e29b-41d4-a716-446655440000';
	await expect(texture(ctx, { input: 'file_mock_model' })).rejects.toThrow(
		'Provide texture guidance',
	);
	await expect(
		texture(ctx, { input: 'https://example.com/model.glb' }),
	).rejects.toThrow('Provide texture guidance');
	await expect(
		texture(ctx, {
			input,
			texture_prompt: { images: [{ front: ' ' }, { left: 'file_left' }] },
		}),
	).rejects.toThrow('texture_prompt');
	await expect(
		texture(ctx, {
			input,
			texture_prompt: { images: [{ front: 'file_front' }, { left: ' ' }] },
		}),
	).rejects.toThrow('texture_prompt');
	await expect(
		texture(ctx, { input, texture_prompt: { text: 123 } } as never),
	).rejects.toThrow('texture_prompt');
	await expect(
		texture(ctx, {
			input,
			texture_prompt: { text: 'wood', image: 'file_reference' },
		} as never),
	).rejects.toThrow('texture_prompt');
	await expect(
		texture(ctx, {
			input,
			texture_prompt: {
				images: [{ left: 'file_left' }, { right: 'file_right' }],
			},
		}),
	).rejects.toThrow('front reference');
	await expect(
		texture(ctx, {
			input,
			texture_prompt: { images: ['file_front', null, 'file_back', ''] },
		}),
	).resolves.toEqual(answer);
	expect(fetch).toHaveBeenCalledTimes(1);
});
