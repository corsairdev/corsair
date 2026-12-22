import { performance } from 'node:perf_hooks';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { piapiEndpointMeta } from './endpoints/catalog';
import { PiapiManifestSchema, piapiManifest } from './endpoints/manifest';
import type { PiapiContext } from './index';
import { createPiapiOperation, piapi } from './index';
import type { Echo } from './privacy';
import { collectEcho, scrubText } from './privacy';

const key = 'mock-piapi-auth';
const ctx = { key } as PiapiContext;
const id = '56ea8da3-8507-4118-9f1e-111111111111';
const request = {
	model: 'Qubico/flux1-dev',
	task_type: 'txt2img',
	input: { prompt: 'a little cat', width: 1024, height: 1024 },
};
const pending = {
	task_id: id,
	model: 'Qubico/flux1-dev',
	task_type: 'txt2img',
	status: 'pending',
};
const completed = {
	...pending,
	status: 'completed',
	output: {
		image_url: 'https://img.midjourneyapi.xyz/ephemeral/generated-image.png',
	},
};

it('covers the unified submit, poll, active tasks and account methods', () => {
	expect(PiapiManifestSchema.safeParse(piapiManifest).success).toBe(true);
	expect(Object.keys(piapiEndpointMeta)).toEqual([
		'account.get',
		'tasks.create',
		'tasks.get',
		'tasks.listActive',
	]);
	expect(piapiEndpointMeta['tasks.create'].riskLevel).toBe('destructive');
	expect(piapiEndpointMeta['tasks.get'].riskLevel).toBe('read');
});
it('posts the published Flux request and polls the returned generation', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	fetch
		.mockResolvedValueOnce(Response.json({ code: 200, data: pending }))
		.mockResolvedValueOnce(Response.json({ code: 200, data: completed }));
	await expect(
		createPiapiOperation('tasks.create')(ctx, request),
	).resolves.toMatchObject({ data: { task_id: id, status: 'pending' } });
	const [origin, options] = fetch.mock.calls[0] ?? [];
	expect(origin).toBe('https://api.piapi.ai/api/v1/task');
	expect(options?.method).toBe('POST');
	expect(new Headers(options?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(options?.body))).toEqual(request);
	await expect(
		createPiapiOperation('tasks.get')(ctx, { task_id: id }),
	).resolves.toMatchObject({ data: completed });
	expect(fetch.mock.calls[1]?.[0]).toBe(
		`https://api.piapi.ai/api/v1/task/${id}`,
	);
	expect(fetch.mock.calls[1]?.[1]?.method).toBe('GET');
});
it('reads active tasks and account information at the documented paths', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	fetch
		.mockResolvedValueOnce(Response.json([pending]))
		.mockResolvedValueOnce(
			Response.json({ account_name: 'Studio', remaining_credits: 100 }),
		);
	await expect(
		createPiapiOperation('tasks.listActive')(ctx, {}),
	).resolves.toEqual([pending]);
	await expect(
		createPiapiOperation('account.get')(ctx, {}),
	).resolves.toMatchObject({ remaining_credits: 100 });
	expect(fetch.mock.calls.map(([url]) => url)).toEqual([
		'https://api.piapi.ai/account/active_tasks',
		'https://api.piapi.ai/account/info',
	]);
});

it('adds the stored callback configuration without returning the received secret', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	const config = {
		webhook_config: {
			endpoint: 'https://webhook.site/renderer?account=studio',
			secret: 'mock-piapi-signing',
		},
	};
	fetch.mockResolvedValueOnce(
		Response.json({ code: 200, data: { ...pending, config } }),
	);
	const configured = {
		key,
		tenantId: 'default',
		options: {
			webhookEndpoint: 'https://webhook.site/renderer',
			webhookAccountId: 'studio',
			webhookSecret: 'mock-piapi-signing',
		},
	} as unknown as PiapiContext;
	const result = await createPiapiOperation('tasks.create')(configured, {
		...request,
		notify: true,
	});
	expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual({
		...request,
		config,
	});
	expect(result).not.toHaveProperty('data.config.webhook_config');
});

it('surfaces a vendor error in a 200 without leaking the key or request prompt', async () => {
	const rejected = Response.json({
		code: 402,
		message: 'Cannot bill --.. for a little cat',
	});
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(rejected);
	await expect(
		createPiapiOperation('tasks.create')({ ...ctx, key: '--..' }, request),
	).rejects.toMatchObject({
		status: 402,
		message: expect.stringContaining('Cannot bill [REDACTED] for [REDACTED]'),
	});
});

it('rejects an empty read and keeps the numeric balance equal to the key', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null));
	const read = createPiapiOperation('account.get');
	await expect(read(ctx, {})).rejects.toThrow(
		'returned an empty response body',
	);
	fetch.mockResolvedValueOnce(Response.json({ remaining_credits: 100 }));
	await expect(read({ ...ctx, key: '100' }, {})).resolves.toEqual({
		remaining_credits: 100,
	});
});

it('handles empty values, numeric credentials and long errors within the bound', () => {
	const echoes: Echo[] = [];
	for (const [name, value] of [
		['password', ''],
		['prompt', ''],
		['prompt', ' '],
		['apiKey', '9784'],
		['password', '--..'],
	])
		collectEcho(value, {}, name ?? '', echoes);
	expect(scrubText('Rejected 9784 --..', echoes)).toBe(
		'Rejected [REDACTED] [REDACTED]',
	);
	const start = performance.now();
	expect(scrubText('x'.repeat(80_000), echoes)).toBe('[REDACTED]');
	expect(performance.now() - start).toBeLessThan(1_000);
});

it('uses a saved credential before the default tenant option', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'piapi', 'default');
		const corsair = createCorsair({
			plugins: [piapi({ key })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const fetch = jest.spyOn(globalThis, 'fetch');
		fetch
			.mockResolvedValueOnce(Response.json({ remaining_credits: 100 }))
			.mockResolvedValueOnce(Response.json({ remaining_credits: 80 }));
		await corsair.piapi.api.account.get({});
		await corsair.piapi.keys.issue_new_dek();
		await corsair.piapi.keys.set_api_key('stored-mock-piapi');
		await corsair.piapi.api.account.get({});
		expect(
			fetch.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('X-API-Key'),
			),
		).toEqual([key, 'stored-mock-piapi']);
	} finally {
		db.cleanup();
	}
});

it('redacts form and URI encodings of a credential', () => {
	const echoes: Echo[] = [];
	collectEcho('alpha beta', {}, 'password', echoes);
	expect(
		scrubText('Invalid credentials alpha+beta and alpha%20beta', echoes),
	).toBe('Invalid credentials [REDACTED] and [REDACTED]');
});

it('reports an unreadable accepted task response without replaying the submission', async () => {
	const broken = new Response(
		new ReadableStream({
			start(controller) {
				controller.error(new Error('Body interrupted'));
			},
		}),
		{ status: 200 },
	);
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(broken);
	const submit = createPiapiOperation('tasks.create');
	await expect(
		submit(ctx, {
			model: 'Qubico/flux1-schnell',
			task_type: 'txt2img',
			input: { prompt: 'A landscape' },
		}),
	).resolves.toEqual({
		ok: true,
		status: 200,
		body: { responseReadFailed: true },
	});
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('handles malformed credential headers without echoing the key', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	const malformedKey = 'synthetic-invalid-credential\nsecond-line';
	await expect(
		createPiapiOperation('account.get')({ ...ctx, key: malformedKey }, {}),
	).rejects.toThrow('Invalid PiAPI API key format');
	expect(fetch).not.toHaveBeenCalled();
});

it('keeps the generated signed URL on an authenticated completed task', async () => {
	const asset =
		'https://example.com/render.png?X-Amz-Signature=synthetic-signature';
	const callback =
		'https://example.com/callback?token=synthetic-callback-credential';
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			code: 200,
			data: {
				...completed,
				output: { image_url: asset, access_token: 'synthetic-credential' },
				meta: { callback },
			},
		}),
	);
	const result = await createPiapiOperation('tasks.get')(ctx, { task_id: id });
	expect(result).toMatchObject({
		data: { output: { image_url: asset }, meta: { callback: '[REDACTED]' } },
	});
	expect(JSON.stringify(result)).not.toContain('synthetic-credential');
});
