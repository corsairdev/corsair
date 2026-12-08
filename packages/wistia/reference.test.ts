import { createHmac } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import type { WistiaContext } from './index';
import { wistia } from './index';
import { matchWistiaTenantWebhook, wistiaDelivery } from './webhooks';

const originalFetch = global.fetch;
afterEach(() => {
	global.fetch = originalFetch;
});

function api() {
	return createCorsair({ plugins: [wistia({ key: 'fixture-access-token' })] })
		.wistia.api;
}

const media = {
	hashed_id: '4d23503f70',
	name: 'Studio update',
	type: 'Video',
	status: 'ready',
};

it('uses the cursor on the last media item to request the next page', async () => {
	const scripts = [
		{
			url: 'https://api.wistia.com/modern/medias?per_page=1&cursor%5Benabled%5D=1',
			response: [{ ...media, cursor: 'fixture-cursor' }],
		},
		{
			url: 'https://api.wistia.com/modern/medias?per_page=1&cursor%5Bafter%5D=fixture-cursor',
			response: [],
		},
	];
	global.fetch = jest.fn(async (input, init) => {
		const next = scripts.shift();
		expect(String(input)).toBe(next?.url);
		expect(init?.method).toBe('GET');
		return Response.json(next?.response);
	});
	const list = api().media.list;
	const first = await list({ per_page: 1, cursor: { enabled: 1 } });
	expect(first[0]).toEqual({ ...media, cursor: 'fixture-cursor' });
	await expect(
		list({ per_page: 1, cursor: { after: first[0]?.cursor ?? '' } }),
	).resolves.toEqual([]);
	expect(scripts).toHaveLength(0);
});

it('preserves the documented Wistia unauthorized_credentials reason', async () => {
	const body = {
		code: 'unauthorized_credentials',
		error: 'Invalid credentials.',
	};
	global.fetch = jest.fn(async (input, init) => {
		expect(String(input)).toBe(
			'https://api.wistia.com/modern/medias/4d23503f70',
		);
		expect(init?.method).toBe('GET');
		return Response.json(body, { status: 401 });
	});
	const error: unknown = await api()
		.media.get({ mediaHashedId: '4d23503f70' })
		.catch((cause: unknown) => cause);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({
		body,
		status: 401,
		message: 'Wistia 401: Invalid credentials.',
	});
	expect(errorHandlers.AUTH_ERROR.match(error as ApiError)).toBe(true);
});

it('updates the media name with the exact documented body field', async () => {
	global.fetch = jest.fn(async (input, init) => {
		expect(String(input)).toBe(
			'https://api.wistia.com/modern/medias/4d23503f70',
		);
		expect(init?.method).toBe('PUT');
		expect(JSON.parse(String(init?.body))).toEqual({ name: 'Studio update' });
		return Response.json(media);
	});
	await expect(
		api().media.update({ mediaHashedId: '4d23503f70', name: 'Studio update' }),
	).resolves.toEqual(media);
});

it('returns the media representation when deleting it', async () => {
	global.fetch = jest.fn(async (input, init) => {
		expect(String(input)).toBe(
			'https://api.wistia.com/modern/medias/4d23503f70',
		);
		expect(init?.method).toBe('DELETE');
		expect(init?.body).toBeUndefined();
		return Response.json(media);
	});
	await expect(
		api().media.delete({ mediaHashedId: '4d23503f70' }),
	).resolves.toEqual(media);
});

it('sends the scoped Bearer token with the required version header', async () => {
	global.fetch = jest.fn(async (input, init) => {
		expect(String(input)).toBe(
			'https://api.wistia.com/modern/medias/4d23503f70',
		);
		expect(init?.method).toBe('GET');
		const headers = new Headers(init?.headers);
		expect(headers.get('authorization')).toBe('Bearer fixture-access-token');
		expect(headers.get('x-wistia-api-version')).toBe('2026-11');
		return Response.json(media);
	});
	await expect(
		api().media.get({ mediaHashedId: '4d23503f70' }),
	).resolves.toEqual(media);
});

it('routes and verifies the documented media.updated delivery', async () => {
	const key = 'fixture-signing-secret';
	const payload = {
		hook: { uuid: 'bb812395-8d23-4285-9278-9ca014209ae7' },
		events: [
			{
				uuid: '09e67f16e673a000',
				type: 'media.updated',
				payload: {
					media: {
						id: 'f5diqltruh',
						name: 'Cakes on cakes on cakes',
						duration: 7.676,
					},
					project: { id: 'some-hashed-id', name: 'Folder Name' },
				},
				metadata: { account_id: '8lq25o0p9c' },
				generated_at: '2024-03-30T15:53:15Z',
			},
		],
	};
	const rawBody = JSON.stringify(payload);
	const headers = {
		'X-Wistia-Signature': createHmac('sha256', key)
			.update(rawBody)
			.digest('hex'),
	};
	expect(matchWistiaTenantWebhook({ body: payload, headers })).toEqual({
		linkType: 'account_id',
		externalId: '8lq25o0p9c',
	});
	const ctx = { key } as WistiaContext;
	await expect(
		wistiaDelivery.handler(ctx, { rawBody, headers, payload }),
	).resolves.toEqual({ success: true, data: payload });
	const deliveredFromHub = await wistiaDelivery.handler({} as WistiaContext, {
		hubVerified: true,
		headers: {},
		payload: payload,
	});
	expect(deliveredFromHub).toMatchObject({ success: true, data: payload });
	expect(deliveredFromHub?.statusCode ?? 200).toBe(200);
	await expect(
		wistiaDelivery.handler(ctx, { rawBody: rawBody + ' ', headers, payload }),
	).resolves.toMatchObject({ success: false, statusCode: 401 });
});
