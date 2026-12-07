import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import type { BeehiivContext } from './index';
import { beehiiv } from './index';
import {
	beehiivWebhooks,
	matchBeehiivTenantWebhook,
	verifyBeehiivSignature,
} from './webhooks';

const originalFetch = global.fetch;
afterEach(() => {
	global.fetch = originalFetch;
	jest.restoreAllMocks();
});

const api = () =>
	createCorsair({ plugins: [beehiiv({ key: 'fixture-api-key' })] }).beehiiv.api;
const publicationId = 'pub_ad76629e-4a39-43ad-8055-0ee89dc6db15';
const publication = {
	id: publicationId,
	name: 'Bee Informed',
	organization_name: "Barry's Hiiv",
	referral_program_enabled: true,
	created: 1715698529,
};

it('uses one-based pages and preserves publication pagination metadata', async () => {
	const urls: string[] = [];
	global.fetch = jest.fn(async (input, init) => {
		expect(init?.method).toBe('GET');
		urls.push(String(input));
		return Response.json({
			data: urls.length === 1 ? [publication] : [],
			page: urls.length,
			limit: 1,
			total_results: 1,
			total_pages: 1,
		});
	});
	const list = api().publications.list;
	await expect(list({ limit: 1, page: 1 })).resolves.toEqual({
		data: [publication],
		page: 1,
		limit: 1,
		total_results: 1,
		total_pages: 1,
	});
	await expect(list({ limit: 1, page: 2 })).resolves.toEqual({
		data: [],
		page: 2,
		limit: 1,
		total_results: 1,
		total_pages: 1,
	});
	expect(urls).toEqual([
		'https://api.beehiiv.com/v2/publications?limit=1&page=1',
		'https://api.beehiiv.com/v2/publications?limit=1&page=2',
	]);
});

it('preserves the provider error details from a missing publication', async () => {
	const body = {
		status: 404,
		statusText: 'Not Found',
		errors: [{ code: 'not_found', message: 'Publication not found' }],
	};
	global.fetch = jest.fn(async (input, init) => {
		expect(String(input)).toBe(
			'https://api.beehiiv.com/v2/publications/pub_ad76629e-4a39-43ad-8055-0ee89dc6db15',
		);
		expect(init?.method).toBe('GET');
		return Response.json(body, { status: 404 });
	});
	const error: unknown = await api()
		.publications.get({ publicationId })
		.catch((cause: unknown) => cause);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({
		status: 404,
		body,
		message: 'Beehiiv 404: Publication not found',
	});
	expect(errorHandlers.NOT_FOUND_ERROR.match(error as ApiError)).toBe(true);
});

it('creates the content tag from the vendor request and response examples', async () => {
	const body = {
		display: 'Healthcare',
		description: 'Coverage of the healthcare industry.',
	};
	const response = {
		data: {
			id: 'content_tag_00000000-0000-0000-0000-000000000000',
			display: 'Healthcare',
			slug: 'healthcare',
			description: 'Coverage of the healthcare industry.',
			created_at: 1700000000,
			updated_at: 1700000000,
		},
	};
	global.fetch = jest.fn(async (input, init) => {
		expect(String(input)).toBe(
			'https://api.beehiiv.com/v2/publications/pub_ad76629e-4a39-43ad-8055-0ee89dc6db15/content_tags',
		);
		expect(init?.method).toBe('POST');
		expect(JSON.parse(String(init?.body))).toEqual(body);
		return Response.json(response, { status: 201 });
	});
	await expect(
		api().contentTags.create({ publicationId, ...body }),
	).resolves.toEqual(response);
});

it('deletes the requested subscription and interprets the empty 204', async () => {
	global.fetch = jest.fn(async (input, init) => {
		expect(String(input)).toBe(
			'https://api.beehiiv.com/v2/publications/pub_ad76629e-4a39-43ad-8055-0ee89dc6db15/subscriptions/sub_00000000-0000-0000-0000-000000000000',
		);
		expect(init?.method).toBe('DELETE');
		expect(init?.body).toBeUndefined();
		return new Response(null, { status: 204 });
	});
	await expect(
		api().subscriptions.delete({
			publicationId,
			subscriptionId: 'sub_00000000-0000-0000-0000-000000000000',
		}),
	).resolves.toEqual({ success: true });
	expect(beehiiv().endpointMeta?.['subscriptions.delete']?.riskLevel).toBe(
		'destructive',
	);
});

it('uses Bearer API authentication and declares the corresponding OAuth scopes', async () => {
	global.fetch = jest.fn(async (input, init) => {
		expect(String(input)).toBe('https://api.beehiiv.com/v2/publications');
		expect(new Headers(init?.headers).get('authorization')).toBe(
			'Bearer fixture-api-key',
		);
		return Response.json({
			data: [],
			page: 1,
			limit: 10,
			total_results: 0,
			total_pages: 0,
		});
	});
	await api().publications.list({});
	expect(beehiiv().oauthConfig).toMatchObject({
		authUrl: 'https://app.beehiiv.com/oauth/authorize',
		tokenUrl: 'https://app.beehiiv.com/oauth/token',
		tokenAuthMethod: 'body',
		scopes: expect.arrayContaining([
			'publications:read',
			'posts:write',
			'subscriptions:write',
			'webhooks:write',
		]),
	});
});

it('verifies the raw Svix envelope, selects a tenant, and refuses tampering and stale timestamps', async () => {
	// Fixed HMAC test vector calculated independently with openssl dgst.
	const secret = 'whsec_Zml4dHVyZS1zaWduaW5nLWtleS1mb3ItYmVlaGlpdg==';
	const rawBody =
		'{"event_type":"post.sent","event_timestamp":1715698530,"uid":"evt_123","data":{"id":"post_123","title":"Bee Informed","created":1715698529}}';
	const headers = {
		'Svix-Id': 'msg_2Ydemo',
		'Svix-Timestamp': '1715698530',
		'Svix-Signature': 'v1,AAAA v1,r6liWuEA9fqIHFZaFO2ZLXX9esCmAx4+BBm2lw65lo4=',
	};
	const request = { headers, rawBody, payload: { event_type: 'post.updated' } };
	const ctx = { key: secret } as BeehiivContext;
	jest.spyOn(Date, 'now').mockReturnValue(1715698530000);
	expect(
		matchBeehiivTenantWebhook({
			headers,
			body: rawBody,
			query: { publication_id: publicationId },
		}),
	).toEqual({ linkType: 'publication_id', externalId: publicationId });
	expect(beehiivWebhooks.posts.sent.match({ headers, body: rawBody })).toBe(
		true,
	);
	await expect(
		beehiivWebhooks.posts.sent.handler(ctx, request),
	).resolves.toEqual({
		success: true,
		data: {
			event_type: 'post.sent',
			event_timestamp: 1715698530,
			uid: 'evt_123',
			data: { id: 'post_123', title: 'Bee Informed', created: 1715698529 },
		},
	});
	await expect(
		beehiivWebhooks.posts.sent.handler(ctx, {
			...request,
			rawBody: rawBody.replace('Informed', 'Altered'),
		}),
	).resolves.toMatchObject({ success: false, statusCode: 401 });
	expect(verifyBeehiivSignature(request, secret, 1715698830001)).toBe(false);
});

it('accepts a Hub-verified envelope without the provider key', async () => {
	const rawBody = '{"event_type":"post.sent","data":{"id":"post_123"}}';
	expect(beehiivWebhooks.posts.sent.match({ headers: {}, body: rawBody })).toBe(
		true,
	);
	await expect(
		beehiivWebhooks.posts.sent.handler({} as BeehiivContext, {
			headers: {},
			rawBody,
			payload: {},
			hubVerified: true,
		}),
	).resolves.toEqual({
		success: true,
		data: { event_type: 'post.sent', data: { id: 'post_123' } },
	});
});

it('requires destructive access to update a tier that can remove a billing price', () => {
	expect(beehiiv().endpointMeta?.['tiers.update']?.riskLevel).toBe(
		'destructive',
	);
});
