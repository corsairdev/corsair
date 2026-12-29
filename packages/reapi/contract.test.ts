import { performance } from 'node:perf_hooks';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { reapiEndpointMeta } from './endpoints/catalog';
import { ReapiManifestSchema, reapiManifest } from './endpoints/manifest';
import type { ReapiContext, ReapiOperationId } from './index';
import {
	createReapiOperation,
	getReapiOutputSchema,
	REAPI_OPERATION_IDS,
	reapi,
} from './index';
import type { Echo } from './privacy';
import { collectEcho, scrubText } from './privacy';
import fixtures from './wire-fixtures.json';

const key = 'mock-reapi-auth';
const ctx = { key } as ReapiContext;
it('covers every supported JSON endpoint and requires approval to start billed work', () => {
	expect(ReapiManifestSchema.safeParse(reapiManifest).success).toBe(true);
	expect(fixtures.map((fixture) => fixture.id)).toEqual([
		...REAPI_OPERATION_IDS,
	]);
	expect(reapiEndpointMeta['images.generate'].riskLevel).toBe('destructive');
	expect(reapiEndpointMeta['tasks.get'].riskLevel).toBe('read');
});

it.each(fixtures)(
	'$id sends the documented wire request',
	async ({ id, method, url, body, args, headers, response }) => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(response));
		const result = await createReapiOperation(id as ReapiOperationId)(
			ctx,
			args as never,
		);
		expect(fetch).toHaveBeenCalledTimes(1);
		const [actual, init] = fetch.mock.calls[0] ?? [];
		expect(init?.method).toBe(method);
		const target = new URL(String(actual));
		target.searchParams.sort();
		expect(target.toString()).toBe(url);
		const sent = new Headers(init?.headers);
		for (const [name, value] of Object.entries(headers))
			expect(sent.get(name)).toBe(value);
		expect(sent.get('authorization')).toBe(headers.Authorization ?? null);

		if (body) {
			expect(new Headers(init?.headers).get('Content-Type')).toBe(
				'application/json',
			);
			expect(JSON.parse(String(init?.body))).toEqual(body);
		} else expect(init?.body).toBeUndefined();
		expect(getReapiOutputSchema(id).safeParse(response).success).toBe(true);
		expect(result).toBeDefined();
	},
);

const taskId = 'task_018f5a3a1b6e7d9f8c2b4d6e8f0a2c4e';
const intention = {
	model: 'gpt-image-2.5-flare',
	prompt: 'A cat astronaut on the Moon.',
} as const;

it('submits and polls a billed image task using the vendor id', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	fetch.mockResolvedValueOnce(
		Response.json({
			id: taskId,
			status: 'processing',
			model: 'gpt-image-2.5-flare',
			usage: { credits: 0 },
		}),
	);
	fetch.mockResolvedValueOnce(
		Response.json({
			id: taskId,
			status: 'completed',
			model: 'gpt-image-2.5-flare',
			usage: { credits: 56 },
			output: { image_urls: ['https://cdn.reapi.ai/image.png'] },
		}),
	);
	await expect(
		createReapiOperation('images.generate')(ctx, { request: intention }),
	).resolves.toMatchObject({ id: taskId, status: 'processing' });
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://api.reapi.ai/v1/images/generations',
	);
	expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual(intention);
	await expect(
		createReapiOperation('tasks.get')(ctx, {
			id: taskId,
			include: ['billing'],
		}),
	).resolves.toMatchObject({ status: 'completed', usage: { credits: 56 } });
	expect(fetch.mock.calls[1]?.[0]).toBe(
		`https://api.reapi.ai/v1/tasks/${taskId}?include=billing`,
	);
});

it('preserves numeric vendor codes and request ids and strips the credential', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	const error = {
		error: {
			code: 20002,
			message: 'Both model and prompt are required for --..',
			request_id: 'req_8a4f0d2e-1c8b-4f1a-9e2d-3b7c5a6f0a1b',
		},
	};
	fetch.mockResolvedValueOnce(Response.json(error, { status: 400 }));
	await expect(
		createReapiOperation('images.generate')(
			{ ...ctx, key: '--..' },
			{ request: intention },
		),
	).rejects.toThrow(
		'20002: Both model and prompt are required for [REDACTED]: req_8a4f0d2e-1c8b-4f1a-9e2d-3b7c5a6f0a1b',
	);
});

it('does not retry a billed POST after an upstream error', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ error: { code: 50002, message: 'Upstream unavailable' } },
				{ status: 503 },
			),
		);
	await expect(
		createReapiOperation('images.generate')(ctx, { request: intention }),
	).rejects.toMatchObject({ status: 503 });
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('rejects unsigned webhook destinations and stream flags before sending', async () => {
	const unsigned = { ...intention, webhook_url: 'https://reapi.ai/callback' };
	await expect(
		createReapiOperation('images.generate')(ctx, { request: unsigned }),
	).rejects.toThrow(/webhook_url|unrecognized/);
	const request = {
		model: 'deepseek-v4.1-flash',
		messages: [{ role: 'user', content: 'Short answer' }],
		stream: true,
	};
	await expect(
		createReapiOperation('chat.complete')(ctx, { request } as never),
	).rejects.toThrow(/stream|input/);
});

it('rejects an empty read success and keeps credits equal to the API key', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null));
	const get = createReapiOperation('tasks.get');
	await expect(get(ctx, { id: taskId })).rejects.toThrow('empty response body');
	fetch.mockResolvedValueOnce(
		Response.json({
			id: taskId,
			usage: { credits: 56 },
			status: 'completed',
			api_key: '56',
		}),
	);
	await expect(get({ ...ctx, key: '56' }, { id: taskId })).resolves.toEqual({
		id: taskId,
		usage: { credits: 56 },
		status: 'completed',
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
		await createIntegrationAndAccount(db.db, 'reapi', 'default');
		const corsair = createCorsair({
			plugins: [reapi({ key })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({ usage: { credits: 5 } }))
			.mockResolvedValueOnce(Response.json({ usage: { credits: 2 } }));
		await corsair.reapi.api.tasks.get({ id: taskId });
		await corsair.reapi.keys.issue_new_dek();
		await corsair.reapi.keys.set_api_key('stored-mock-reapi');
		await corsair.reapi.api.tasks.get({ id: taskId });
		expect(
			fetch.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('Authorization'),
			),
		).toEqual([`Bearer ${key}`, 'Bearer stored-mock-reapi']);
	} finally {
		db.cleanup();
	}
});

it('accepts published model-group names and rejects unsupported selectors before sending', async () => {
	const gemini = createReapiOperation('gemini.generateContent');
	const request = {
		contents: [{ role: 'user', parts: [{ text: 'Describe the document' }] }],
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ candidates: [] }));
	await expect(gemini(ctx, { model: null, request } as never)).rejects.toThrow(
		'model',
	);
	await expect(
		gemini(ctx, { model: 'gemini-3.5-pro', request }),
	).rejects.toThrow('model');
	await expect(
		gemini(ctx, { model: 'gemini-4-argon:sample-group', request }),
	).resolves.toBeDefined();
	expect(fetch).toHaveBeenCalledTimes(1);
	expect(String(fetch.mock.calls[0]?.[0])).toContain(
		'gemini-4-argon%3Asample-group',
	);
});

it('preserves a documented continuation field without exposing a credential', async () => {
	const response = {
		candidates: [
			{
				finishReason: 'MAX_TOKENS',
				continuationToken: 'mock-continuation',
				api_key: 'mock-secret',
			},
		],
	};
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(response));
	const request = {
		contents: [{ role: 'user', parts: [{ text: 'Describe the document' }] }],
	};
	await expect(
		createReapiOperation('gemini.generateContent')(ctx, {
			model: 'gemini-4-argon',
			request,
		}),
	).resolves.toEqual({
		candidates: [
			{ finishReason: 'MAX_TOKENS', continuationToken: 'mock-continuation' },
		],
	});
});

it('retains model tool and thinking blocks alongside separate task receipts', async () => {
	const response = {
		id: 'mock-msg',
		content: [
			{
				type: 'thinking',
				thinking: 'Reasoning',
				signature: 'mock-thinking-signature',
			},
			{
				type: 'tool_use',
				id: 'mock-tool-use',
				name: 'test_password_strength',
				input: { password: 'synthetic-tool-argument' },
			},
		],
		signature: 'mock-credential',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(response));
	fetch.mockResolvedValueOnce(Response.json({}));
	const request = {
		model: 'claude-opus-4-7',
		max_tokens: 100,
		messages: [{ role: 'user' as const, content: 'Describe the document' }],
	};
	await expect(
		createReapiOperation('messages.create')(ctx, { request }),
	).resolves.toEqual({ id: 'mock-msg', content: response.content });
	await expect(
		createReapiOperation('images.generate')(ctx, { request: intention }),
	).resolves.toEqual({ ok: true, status: 200, body: {} });
	expect(fetch).toHaveBeenCalledTimes(2);
});

it('handles malformed credential headers without echoing the key', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	const malformedKey = 'synthetic-invalid-credential\nsecond-line';
	await expect(
		createReapiOperation('images.generate')(
			{ ...ctx, key: malformedKey },
			{ request: intention },
		),
	).rejects.toThrow('Invalid reAPI API key format');
	expect(fetch).not.toHaveBeenCalled();
});
