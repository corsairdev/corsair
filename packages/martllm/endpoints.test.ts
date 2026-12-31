import { AuthMissingError, createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createKeyBuilder } from './client';
import { martllm, martllmEndpointSchemas } from './index';
import { smoke } from './smoke';

const key = 'mart_unit_key';
const api = createCorsair({
	plugins: [martllm({ key, permissions: { mode: 'open' } })],
}).martllm.api;

const jobId = '0b9c7d4e-3f1a-4c2b-9e8d-7a6f5e4d3c2b';
const queued = {
	id: jobId,
	object: 'media.job',
	kind: 'video',
	model: 'vidu/viduq3-turbo-text-to-video',
	status: 'queued',
	created: 1798000000,
	poll_url: `https://api.martllm.com/v1/video/generations/${jobId}`,
	estimated_cost_usd: 0.2,
	max_cost_usd: 0.25,
	usage: { cost_usd: null, cost_pending: true },
};
const quote = {
	object: 'quote',
	quote_id: 'q_123',
	model: 'vidu/viduq3-turbo-text-to-video',
	kind: 'video',
	valid: true,
	cost_usd: 0.2,
	max_cost_usd: 0.25,
	unit: 'second',
	units: 5,
	within_max_cost: true,
	expires_at: 1798000900,
};

// unknown: any JSON, also answers that the API should never give.
function respond(
	body: unknown,
	status = 200,
	headers: Record<string, string> = {},
) {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(body, { status, headers }));
}
// unknown: a promise can be rejected with anything. Each test checks what it got.
const rejection = (error: unknown) => error;
// spyOn on an already-spied fetch hands back the same mock, so read its newest call.
function sent(mock: ReturnType<typeof respond>) {
	const [target, init] = mock.mock.calls.at(-1)!;
	return {
		url: new URL(String(target)),
		init: init!,
		headers: new Headers(init?.headers),
		body: init?.body ? JSON.parse(String(init.body)) : undefined,
	};
}

it('lists models by type with the key as a Bearer token', async () => {
	const mock = respond({
		object: 'list',
		data: [
			{
				id: 'vidu/viduq3-turbo-text-to-video',
				object: 'model',
				type: 'video',
				available: true,
				pricing: { unit: 'second', usd: 0.04, list_usd: 0.05 },
			},
		],
	});
	const list = await api.models.list({ type: 'video' });
	expect(list.data[0]?.pricing?.usd).toBe(0.04);
	const { url, init, headers } = sent(mock);
	expect(url.toString()).toBe('https://api.martllm.com/v1/models?type=video');
	expect(init.method).toBe('GET');
	expect(init.redirect).toBe('manual');
	expect(headers.get('authorization')).toBe(`Bearer ${key}`);
	expect(url.toString()).not.toContain(key);
});

it('encodes a model id with a slash into one path segment', async () => {
	const mock = respond({ id: 'venice/z-image-turbo', type: 'image' });
	await api.models.get({ model_id: 'venice/z-image-turbo' });
	expect(sent(mock).url.pathname).toBe('/v1/models/venice%2Fz-image-turbo');
	await expect(api.models.get({ model_id: '../balance' })).rejects.toThrow(
		/model_id/,
	);
});

it('reads the balance (the connect check)', async () => {
	const mock = respond({
		object: 'balance',
		balance_usd: 12.5,
		held_usd: 0.25,
		available_usd: 12.25,
	});
	await expect(api.account.balance({})).resolves.toMatchObject({
		available_usd: 12.25,
	});
	expect(sent(mock).url.pathname).toBe('/v1/balance');
});

it('prices a request with quotes.create and sends no Idempotency-Key', async () => {
	const mock = respond(quote);
	const result = await api.quotes.create({
		model: 'vidu/viduq3-turbo-text-to-video',
		prompt: 'a red ball bouncing',
		duration_seconds: 5,
	});
	expect(result).toMatchObject({ cost_usd: 0.2, quote_id: 'q_123' });
	const { url, init, headers, body } = sent(mock);
	expect(url.pathname).toBe('/v1/quote');
	expect(init.method).toBe('POST');
	expect(headers.get('idempotency-key')).toBeNull();
	expect(body).toEqual({
		model: 'vidu/viduq3-turbo-text-to-video',
		prompt: 'a red ball bouncing',
		duration_seconds: 5,
	});
});

it('starts a video job with max_cost, quote_id, callback_url and the model’s own settings', async () => {
	const mock = respond(queued, 202);
	const result = await api.videos.create({
		model: 'vidu/viduq3-turbo-text-to-video',
		prompt: 'a red ball bouncing',
		duration_seconds: 5,
		max_cost: 0.5,
		quote_id: 'q_123',
		callback_url: 'https://example.com/hooks/martllm',
		movement_amplitude: 'auto',
		idempotency_key: 'retry-1',
	});
	expect(result.status).toBe('queued');
	const { url, headers, body } = sent(mock);
	expect(url.pathname).toBe('/v1/video/generations');
	expect(headers.get('idempotency-key')).toBe('retry-1');
	expect(body).toEqual({
		model: 'vidu/viduq3-turbo-text-to-video',
		prompt: 'a red ball bouncing',
		duration_seconds: 5,
		max_cost: 0.5,
		quote_id: 'q_123',
		callback_url: 'https://example.com/hooks/martllm',
		movement_amplitude: 'auto',
	});
});

it('makes a fresh Idempotency-Key for every job left without one', async () => {
	const first = respond({ ...queued, kind: 'music' }, 202);
	await api.music.create({
		model: 'minimax/minimax-music-3-0',
		prompt: 'calm piano',
		max_cost: 1,
	});
	const a = sent(first).headers.get('idempotency-key');
	const second = respond({ ...queued, kind: 'music' }, 202);
	await api.music.create({
		model: 'minimax/minimax-music-3-0',
		prompt: 'calm piano',
		max_cost: 1,
	});
	const b = sent(second).headers.get('idempotency-key');
	expect(a).toMatch(/^[0-9a-f-]{36}$/);
	expect(b).toMatch(/^[0-9a-f-]{36}$/);
	expect(a).not.toBe(b);
});

it('refuses validate on a create call (the price check is quotes.create)', async () => {
	const mock = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.videos.create({
			model: 'vidu/viduq3-turbo-text-to-video',
			prompt: 'x',
			// @ts-expect-error validate is not a create option
			validate: true,
			max_cost: 1,
		}),
	).rejects.toThrow(/validate/);
	await expect(
		api.videos.create({
			model: 'vidu/viduq3-turbo-text-to-video',
			prompt: 'x',
			callback_url: 'http://example.com/hook',
			max_cost: 1,
		}),
	).rejects.toThrow(/callback_url/);
	expect(mock).not.toHaveBeenCalled();
});

it('answers pictures in the reply, or the job at once with callback_url', async () => {
	const pictures = respond({
		created: 1798000000,
		model: 'venice/z-image-turbo',
		data: [{ url: 'https://api.martllm.com/v1/media/artifacts/x/0' }],
		usage: { cost_usd: 0.0045 },
	});
	const made = await api.images.generate({
		model: 'venice/z-image-turbo',
		prompt: 'a red apple',
		max_cost: 0.05,
	});
	expect(made).toMatchObject({
		data: [{ url: expect.stringContaining('/artifacts/') }],
	});
	expect(sent(pictures).headers.get('idempotency-key')).toBeNull();
	respond({ ...queued, kind: 'image', model: 'venice/z-image-turbo' }, 202);
	const job = await api.images.generate({
		model: 'venice/z-image-turbo',
		prompt: 'a red apple',
		callback_url: 'https://example.com/hooks/martllm',
		max_cost: 1,
	});
	expect(job).toMatchObject({ status: 'queued', kind: 'image' });
});

it('needs a source picture to edit', async () => {
	await expect(
		api.images.edit({
			model: 'google/nano-banana-pro-edit',
			prompt: 'sunset',
			max_cost: 1,
		}),
	).rejects.toThrow(/image/);
	const mock = respond({ created: 1, data: [{ url: 'https://x.test/a.png' }] });
	await api.images.edit({
		model: 'google/nano-banana-pro-edit',
		prompt: 'sunset',
		image: 'https://example.com/skyline.png',
		max_cost: 1,
	});
	expect(sent(mock).url.pathname).toBe('/v1/images/edits');
});

it.each([
	['videos', '/v1/video/generations'],
	['music', '/v1/music/generations'],
	['models3d', '/v1/3d/generations'],
] as const)('reads and cancels %s jobs by id', async (group, path) => {
	const done = {
		...queued,
		status: 'succeeded',
		results: [
			{
				artifact_index: 0,
				url: 'https://api.martllm.com/v1/media/artifacts/a/0',
				content_type: 'video/mp4',
			},
		],
		usage: { cost_usd: 0.2 },
	};
	const get = respond(done);
	await expect(api[group].get({ job_id: jobId })).resolves.toMatchObject({
		status: 'succeeded',
		usage: { cost_usd: 0.2 },
	});
	expect(sent(get).url.pathname).toBe(`${path}/${jobId}`);
	const stop = respond({ ...queued, status: 'canceled' });
	await api[group].cancel({ job_id: jobId });
	expect(sent(stop).init.method).toBe('DELETE');
	await expect(api[group].get({ job_id: 'not-a-job' })).rejects.toThrow(
		/job_id/,
	);
});

it('passes MartLLM’s error code and fix on, with the key cut out', async () => {
	respond(
		{
			error: {
				code: 'max_cost_too_low',
				type: 'invalid_request_error',
				message: `This request can cost up to $0.25, above max_cost $0.10 (key ${key}, owner a@b.com).`,
			},
		},
		400,
	);
	const error = await api.videos
		.create({
			model: 'vidu/viduq3-turbo-text-to-video',
			prompt: 'x',
			max_cost: 0.1,
		})
		.catch(rejection);
	expect(error).toBeInstanceOf(ApiError);
	expect((error as ApiError).status).toBe(400);
	expect((error as Error).message).toContain('max_cost_too_low');
	expect((error as Error).message).toContain('above max_cost');
	expect((error as Error).message).not.toContain(key);
	expect((error as Error).message).not.toContain('a@b.com');
});

it('keeps Retry-After on a 429 and does not retry it', async () => {
	const mock = respond(
		{ error: { code: 'rate_limited', message: 'Slow down.' } },
		429,
		{ 'Retry-After': '7' },
	);
	const error = (await api.account.balance({}).catch(rejection)) as ApiError;
	expect(error.status).toBe(429);
	expect(error.retryAfter).toBe(7000);
	expect(mock).toHaveBeenCalledTimes(1);
});

it('refuses a response that is not the documented shape', async () => {
	respond({ unexpected: true });
	await expect(api.account.balance({})).rejects.toThrow(/response/);
});

it('runs the stored-account smoke path', async () => {
	const mock = respond({ balance_usd: 1, held_usd: 0, available_usd: 1 });
	await expect(smoke(key)).resolves.toMatchObject({ available_usd: 1 });
	expect(sent(mock).headers.get('authorization')).toBe(`Bearer ${key}`);
});

it('never lends the factory key to another tenant or a half-set account', async () => {
	const build = createKeyBuilder({ key });
	for (const ctx of [
		{ tenantId: 'other', hasExplicitAccount: false },
		{ tenantId: 'default', hasExplicitAccount: true },
		{ tenantId: 'default' },
		{
			tenantId: 'default',
			hasExplicitAccount: false,
			keys: { get_webhook_secret: async () => 'whsec' },
		},
	])
		await expect(build(ctx, 'endpoint')).rejects.toBeInstanceOf(
			AuthMissingError,
		);
	await expect(
		build({ tenantId: 'default', hasExplicitAccount: false }, 'endpoint'),
	).resolves.toBe(key);
});

it('has a schema for every endpoint', () => {
	expect(Object.keys(martllmEndpointSchemas).sort()).toEqual(
		[
			'account.balance',
			'images.edit',
			'images.generate',
			'images.get',
			'models.get',
			'models.list',
			'models3d.cancel',
			'models3d.create',
			'models3d.get',
			'music.cancel',
			'music.create',
			'music.get',
			'quotes.create',
			'videos.cancel',
			'videos.create',
			'videos.get',
		].sort(),
	);
});

it('names the idempotency_key to resend a job with when no answer came', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error('socket hang up'));
	const error = (await api.videos
		.create({
			model: 'vidu/viduq3-turbo-text-to-video',
			prompt: 'x',
			idempotency_key: 'retry-7',
			max_cost: 1,
		})
		.catch(rejection)) as Error;
	expect(error.message).toContain('idempotency_key "retry-7"');
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error('socket hang up'));
	const fresh = (await api.music
		.create({
			model: 'minimax/minimax-music-3-0',
			prompt: 'calm piano',
			max_cost: 1,
		})
		.catch(rejection)) as Error;
	const made = sent(mock).headers.get('idempotency-key');
	expect(made).toMatch(/^[0-9a-f-]{36}$/);
	expect(fresh.message).toContain(`idempotency_key "${made}"`);
});

it('refuses idempotency_key on pictures and warns that a resend can bill twice', async () => {
	const mock = jest.spyOn(globalThis, 'fetch');
	mock.mockClear();
	await expect(
		api.images.generate({
			model: 'venice/z-image-turbo',
			prompt: 'a red apple',
			// @ts-expect-error pictures take no idempotency key
			idempotency_key: 'k',
			max_cost: 1,
		}),
	).rejects.toThrow(/idempotency_key/);
	expect(mock).not.toHaveBeenCalled();
	mock.mockRejectedValueOnce(new Error('socket hang up'));
	const error = (await api.images
		.generate({
			model: 'venice/z-image-turbo',
			prompt: 'a red apple',
			max_cost: 1,
		})
		.catch(rejection)) as Error;
	expect(error.message).toMatch(/no idempotency_key/);
	expect(error.message).toMatch(/second picture/);
});

it('names the job and the key when a paid answer is cut off or off-shape', async () => {
	const mock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(`{"id":"${jobId}","status":"queu`, {
			status: 202,
			headers: { 'Content-Type': 'application/json' },
		}),
	);
	const cut = (await api.videos
		.create({
			model: 'vidu/viduq3-turbo-text-to-video',
			prompt: 'x',
			max_cost: 1,
		})
		.catch(rejection)) as Error;
	const made = sent(mock).headers.get('idempotency-key');
	expect(cut.message).toContain('could not be read');
	expect(cut.message).toContain(`job ${jobId}`);
	expect(cut.message).toContain(`idempotency_key "${made}"`);
	respond({ id: jobId, status: 'strange' }, 202);
	const odd = (await api.models3d
		.create({
			model: 'meshy/meshy-6-text-to-3d',
			prompt: 'a chair',
			max_cost: 1,
		})
		.catch(rejection)) as Error;
	expect(odd.message).toContain('response');
	expect(odd.message).toContain(`job ${jobId}`);
});

it('names the key to resend with after a server error, and keeps its status', async () => {
	const mock = respond(
		{ error: { code: 'upstream_error', message: 'Try again later.' } },
		502,
		{ 'Retry-After': '7' },
	);
	const error = (await api.videos
		.create({
			model: 'vidu/viduq3-turbo-text-to-video',
			prompt: 'x',
			max_cost: 1,
		})
		.catch(rejection)) as ApiError;
	const made = sent(mock).headers.get('idempotency-key');
	expect(error).toMatchObject({ status: 502, retryAfter: 7000 });
	expect(error.message).toContain('Try again later.');
	expect(error.message).toContain(`idempotency_key "${made}"`);
	expect(JSON.stringify(error.body)).toContain(String(made));

	respond({ error: { code: 'bad', message: 'Down.' } }, 500);
	const picture = (await api.images
		.generate({
			model: 'venice/z-image-turbo',
			prompt: 'a red apple',
			max_cost: 1,
		})
		.catch(rejection)) as ApiError;
	expect(picture.message).toMatch(/second picture/);

	respond({ error: { code: 'insufficient_credits', message: 'Low.' } }, 402);
	const refused = (await api.videos
		.create({
			model: 'vidu/viduq3-turbo-text-to-video',
			prompt: 'x',
			max_cost: 1,
		})
		.catch(rejection)) as ApiError;
	expect(refused.message).not.toMatch(/may have started/);
});

it('reads a picture job', async () => {
	const mock = respond({ ...queued, kind: 'image' });
	await expect(api.images.get({ job_id: jobId })).resolves.toMatchObject({
		id: jobId,
		status: 'queued',
	});
	expect(sent(mock).init.method).toBe('GET');
	expect(sent(mock).url.pathname).toBe(`/v1/images/generations/${jobId}`);
});

it('keeps the job id when the answer breaks off', async () => {
	const part = new TextEncoder().encode(`{"id":"${jobId}","status":"queu`);
	let sentPart = false;
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(
			new ReadableStream({
				pull(controller) {
					if (sentPart) return controller.error(new Error('reset'));
					sentPart = true;
					controller.enqueue(part);
				},
			}),
			{ status: 202 },
		),
	);
	const error = (await api.videos
		.create({
			model: 'vidu/viduq3-turbo-text-to-video',
			prompt: 'x',
			max_cost: 1,
		})
		.catch(rejection)) as Error;
	expect(error.message).toContain('the connection ended early');
	expect(error.message).toContain(`job ${jobId}`);
});

it('never quotes an answer it cannot parse', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response('customer_private_note'));
	const error = (await api.account.balance({}).catch(rejection)) as Error;
	expect(error.message).toContain('it is not valid JSON');
	expect(error.message).not.toContain('customer');
});

it('sends no paid call without max_cost, and no key a header cannot hold', async () => {
	const mock = jest.spyOn(globalThis, 'fetch');
	mock.mockClear();
	const ask = { model: 'minimax/minimax-music-3-0', prompt: 'calm piano' };
	for (const wrong of [
		ask,
		{ ...ask, max_cost: 1, idempotency_key: 'a\nb' },
		{ ...ask, max_cost: 1, idempotency_key: '🎵' },
		{ ...ask, max_cost: 1, idempotency_key: '  ' },
	])
		await expect(api.music.create(wrong as never)).rejects.toMatchObject({
			status: 400,
		});
	expect(mock).not.toHaveBeenCalled();
});

it('lends the factory webhook secret only to a default login without its own key', async () => {
	const build = createKeyBuilder({ webhookSecret: 'whsec_factory' });
	const own = { tenantId: 'default', hasExplicitAccount: false };
	const stored = { get_api_key: async () => 'mart_own' };
	await expect(build(own, 'webhook')).resolves.toBe('whsec_factory');
	await expect(build({ ...own, keys: stored }, 'webhook')).resolves.toBe('');
	await expect(build({ ...own, tenantId: 'other' }, 'webhook')).resolves.toBe(
		'',
	);
	await expect(
		build(
			{
				...own,
				keys: { ...stored, get_webhook_secret: async () => 'whsec_own' },
			},
			'webhook',
		),
	).resolves.toBe('whsec_own');
});

it('refuses bad input as a 400 ApiError before anything is sent', async () => {
	const mock = jest.spyOn(globalThis, 'fetch');
	mock.mockClear();
	const error = await api.videos.get({ job_id: 'not-a-job' }).catch(rejection);
	expect(error).toBeInstanceOf(ApiError);
	expect((error as ApiError).status).toBe(400);
	expect((error as Error).message).toContain('Nothing was sent');
	expect(mock).not.toHaveBeenCalled();
});

it('takes the common request fields in quotes.create', async () => {
	const mock = respond(quote);
	await api.quotes.create({
		model: 'vidu/viduq3-turbo-text-to-video',
		prompt: 'a red ball',
		duration_seconds: 5,
		max_cost: 0.5,
	});
	expect(sent(mock).body).toMatchObject({
		prompt: 'a red ball',
		duration_seconds: 5,
	});
});
