import { createHmac } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import type { MuxContext } from './index';
import { mux } from './index';
import { matchMuxTenantWebhook, muxWebhooks } from './webhooks';
import { muxEventTypes } from './webhooks/events';

const originalFetch = global.fetch;
afterEach(() => {
	global.fetch = originalFetch;
	jest.useRealTimers();
});

function api() {
	return createCorsair({ plugins: [mux({ key: 'fixture-id:fixture-secret' })] })
		.mux.api;
}

it('passes the next_cursor from List Assets back to Mux', async () => {
	const cursor = 'eyJwYWdlX2xpbWl0IjoxMDAwLCJwYWdlX2NvdW50IjoxfQ';
	const urls: string[] = [];
	global.fetch = jest.fn(async (input, init) => {
		expect(init?.method).toBe('GET');
		urls.push(String(input));
		return urls.length === 1
			? Response.json({
					data: [{ id: 'asset_id', status: 'ready' }],
					next_cursor: cursor,
				})
			: Response.json({
					data: [{ id: 'asset_id', status: 'ready' }],
					next_cursor: null,
				});
	});
	const list = api().assets.list;
	const first = await list({});
	expect(first.next_cursor).toBe(cursor);
	await expect(list({ cursor: first.next_cursor ?? '' })).resolves.toEqual({
		data: [{ id: 'asset_id', status: 'ready' }],
		next_cursor: null,
	});
	expect(urls).toEqual([
		'https://api.mux.com/video/v1/assets',
		'https://api.mux.com/video/v1/assets?cursor=eyJwYWdlX2xpbWl0IjoxMDAwLCJwYWdlX2NvdW50IjoxfQ',
	]);
});

it('reports the documented Mux 429 error after the core retry budget', async () => {
	jest.useFakeTimers();
	const reason =
		'Too many requests, retry later. Read about our Rate Limits here: https://www.mux.com/docs/core/make-api-requests#api-rate-limits';
	const mock = jest.fn(async (input, init) => {
		expect(String(input)).toBe('https://api.mux.com/video/v1/assets');
		expect(init?.method).toBe('GET');
		return Response.json({ errors: [reason] }, { status: 429 });
	});
	global.fetch = mock;
	const pending = api()
		.assets.list({})
		.catch((cause: unknown) => cause);
	await jest.runAllTimersAsync();
	const error: unknown = await pending;
	expect(mock).toHaveBeenCalledTimes(4);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({
		status: 429,
		body: { errors: [reason] },
		message: `Mux 429: ${reason}`,
	});
	expect(errorHandlers.RATE_LIMIT_ERROR.match(error as ApiError)).toBe(true);
});

it('sends the documented Create Asset JSON', async () => {
	global.fetch = jest.fn(async (input, init) => {
		expect(String(input)).toBe('https://api.mux.com/video/v1/assets');
		expect(init?.method).toBe('POST');
		expect(JSON.parse(String(init?.body))).toEqual({
			inputs: [{ url: 'https://muxed.s3.amazonaws.com/leds.mp4' }],
			playback_policies: ['public'],
			video_quality: 'basic',
		});
		return Response.json(
			{ data: { id: 'asset_id', status: 'preparing' } },
			{ status: 201 },
		);
	});
	await expect(
		api().assets.create({
			inputs: [{ url: 'https://muxed.s3.amazonaws.com/leds.mp4' }],
			playback_policies: ['public'],
			video_quality: 'basic',
		}),
	).resolves.toEqual({ data: { id: 'asset_id', status: 'preparing' } });
});

it('handles a documented 204 asset deletion', async () => {
	global.fetch = jest.fn(async (input, init) => {
		expect(String(input)).toBe('https://api.mux.com/video/v1/assets/asset_id');
		expect(init?.method).toBe('DELETE');
		expect(init?.body).toBeUndefined();
		return new Response(null, { status: 204 });
	});
	await expect(api().assets.delete({ ASSET_ID: 'asset_id' })).resolves.toEqual({
		success: true,
	});
});

it('encodes the Mux token ID and secret as Basic credentials', async () => {
	global.fetch = jest.fn(async (input, init) => {
		expect(String(input)).toBe('https://api.mux.com/video/v1/assets/asset_id');
		expect(init?.method).toBe('GET');
		expect(new Headers(init?.headers).get('authorization')).toBe(
			'Basic Zml4dHVyZS1pZDpmaXh0dXJlLXNlY3JldA==',
		);
		return Response.json({ data: { id: 'asset_id', status: 'ready' } });
	});
	await expect(api().assets.get({ ASSET_ID: 'asset_id' })).resolves.toEqual({
		data: { id: 'asset_id', status: 'ready' },
	});
});

it.each(Object.keys(muxEventTypes) as (keyof typeof muxEventTypes)[])(
	'verifies and preserves %s',
	async (event) => {
		const key = 'fixture-signing-secret';
		const payload = {
			type: muxEventTypes[event],
			id: 'fixture-delivery',
			environment: { id: 'fixture-environment' },
			data: { id: 'SqQnqz6s5MBuXGvJaUWdXuXM93J9Q2yv', status: 'ready' },
		};
		const rawBody = JSON.stringify(payload);
		const timestamp = Math.floor(Date.now() / 1_000);
		const mac = createHmac('sha256', key)
			.update(`${timestamp}.${rawBody}`)
			.digest('hex');
		const headers = { 'Mux-Signature': `t=${timestamp},v1=${mac}` };
		const incoming = { body: payload, headers };
		const handler = muxWebhooks.events[event];
		expect(handler.match(incoming)).toBe(true);
		expect(matchMuxTenantWebhook(incoming)).toEqual({
			linkType: 'environment_id',
			externalId: 'fixture-environment',
		});
		const ctx = { key } as MuxContext;
		await expect(
			handler.handler(ctx, { rawBody, payload, headers }),
		).resolves.toEqual({ success: true, data: payload });
		const deliveredFromHub = await handler.handler({} as MuxContext, {
			hubVerified: true,
			headers: {},
			payload: payload,
		});
		expect(deliveredFromHub).toMatchObject({ success: true, data: payload });
		expect(deliveredFromHub?.statusCode ?? 200).toBe(200);
		await expect(
			handler.handler(ctx, { rawBody: rawBody + ' ', payload, headers }),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
	},
);

it('keeps upstream error reasons while redacting encoded Basic credentials', async () => {
	global.fetch = jest.fn(async () =>
		Response.json(
			{
				error: {
					type: 'validation_error',
					messages: [
						'parameters.asset_id: Required',
						'Basic Zml4dHVyZS1pZDpmaXh0dXJlLXNlY3JldA==',
					],
				},
			},
			{ status: 400 },
		),
	);
	const failure: unknown = await api()
		.assets.get({ ASSET_ID: 'fixture-asset-123' })
		.catch((cause: unknown) => cause);
	expect(failure).toBeInstanceOf(ApiError);
	expect(failure).toMatchObject({
		status: 400,
		message: expect.stringContaining('parameters.asset_id: Required'),
	});
	expect(JSON.stringify(failure)).not.toContain(
		'Zml4dHVyZS1pZDpmaXh0dXJlLXNlY3JldA==',
	);
});

it('does not acknowledge a JSON error received on an empty deletion route', async () => {
	global.fetch = jest.fn(async () =>
		Response.json({ error: 'upstream unavailable' }),
	);
	await expect(api().assets.delete({ ASSET_ID: 'asset_id' })).rejects.toThrow(
		'unexpected body',
	);
});
