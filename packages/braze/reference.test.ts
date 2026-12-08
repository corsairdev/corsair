import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import type { BrazeContext } from './index';
import { braze } from './index';
import { brazeDelivery, matchBrazeTenantWebhook } from './webhooks';

const originalFetch = global.fetch;
afterEach(() => {
	global.fetch = originalFetch;
});

function api(baseUrl?: string) {
	return createCorsair({
		plugins: [braze({ key: 'fixture-rest-key', baseUrl })],
	}).braze.api;
}

const campaign = {
	id: 'campaign_identifier_1',
	last_edited: '2020-06-28T23:59:59+00:00',
	name: 'Example campaign 1',
	is_api_campaign: false,
	tags: ['example_tag_1', 'example_tag_2'],
};

it('requests successive zero-based pages from the campaigns list', async () => {
	const urls: string[] = [];
	global.fetch = jest.fn(async (input, init) => {
		expect(init?.method).toBe('GET');
		urls.push(String(input));
		return Response.json({
			message: 'success',
			campaigns: urls.length === 1 ? [campaign] : [],
		});
	});
	const list = api().campaigns.list;
	await expect(list({ page: 0 })).resolves.toEqual({
		message: 'success',
		campaigns: [campaign],
	});
	await expect(list({ page: 1 })).resolves.toEqual({
		message: 'success',
		campaigns: [],
	});
	expect(urls).toEqual([
		'https://rest.iad-01.braze.com/campaigns/list?page=0',
		'https://rest.iad-01.braze.com/campaigns/list?page=1',
	]);
});

it('preserves the documented invalid page error and classifies it', async () => {
	const body = { message: 'page must be an integer' };
	global.fetch = jest.fn(async (input, init) => {
		expect(String(input)).toBe(
			'https://rest.iad-01.braze.com/campaigns/list?page=0',
		);
		expect(init?.method).toBe('GET');
		return Response.json(body, { status: 400 });
	});
	const error: unknown = await api()
		.campaigns.list({ page: 0 })
		.catch((cause: unknown) => cause);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({
		status: 400,
		body,
		message: 'Braze 400: page must be an integer',
	});
	expect(errorHandlers.BAD_REQUEST_ERROR.match(error as ApiError)).toBe(true);
});

it('posts the immediate message using the documented Android push shape', async () => {
	global.fetch = jest.fn(async (input, init) => {
		expect(String(input)).toBe('https://rest.iad-01.braze.com/messages/send');
		expect(init?.method).toBe('POST');
		expect(JSON.parse(String(init?.body))).toEqual({
			external_user_ids: ['customer-123'],
			messages: {
				android_push: { title: 'Example title', alert: 'Example message' },
			},
		});
		return Response.json(
			{ message: 'success', dispatch_id: 'example_dispatch_id' },
			{ status: 201 },
		);
	});
	await expect(
		api().messages.send({
			external_user_ids: ['customer-123'],
			messages: {
				android_push: { title: 'Example title', alert: 'Example message' },
			},
		}),
	).resolves.toEqual({
		message: 'success',
		dispatch_id: 'example_dispatch_id',
	});
});

it('deletes the named catalog using the reference example', async () => {
	global.fetch = jest.fn(async (input, init) => {
		expect(String(input)).toBe(
			'https://rest.iad-01.braze.com/catalogs/restaurants',
		);
		expect(init?.method).toBe('DELETE');
		expect(init?.body).toBeUndefined();
		return Response.json({ message: 'success' });
	});
	await expect(
		api().catalogs.delete({ catalog_name: 'restaurants' }),
	).resolves.toEqual({ message: 'success' });
});

it('sends the Bearer key to the configured Braze REST instance', async () => {
	global.fetch = jest.fn(async (input, init) => {
		expect(String(input)).toBe('https://rest.fra-01.braze.eu/campaigns/list');
		expect(init?.method).toBe('GET');
		expect(new Headers(init?.headers).get('authorization')).toBe(
			'Bearer fixture-rest-key',
		);
		return Response.json({ message: 'success', campaigns: [] });
	});
	await expect(
		api('https://rest.fra-01.braze.eu').campaigns.list({}),
	).resolves.toEqual({ message: 'success', campaigns: [] });
});

it('authenticates Currents v1 batches and acknowledges the empty verification call', async () => {
	const headers = {
		'Braze-Currents-Version': '1',
		Authorization: 'Bearer 0p3n5354m3==',
	};
	const payload = {
		events: [
			{
				user: { external_user_id: 'fixture-user' },
				properties: { campaign_id: 'fixture-campaign' },
			},
		],
	};
	const ctx = { key: '0p3n5354m3==' } as BrazeContext;
	expect(
		matchBrazeTenantWebhook({
			headers,
			body: payload,
			query: { your_app_group_key: 'Brand A' },
		}),
	).toEqual({ linkType: 'app_group_id', externalId: 'Brand A' });
	await expect(
		brazeDelivery.handler(ctx, { headers, payload }),
	).resolves.toEqual({ success: true, data: payload });
	await expect(
		brazeDelivery.handler(ctx, { headers, payload: { events: [] } }),
	).resolves.toEqual({ success: true });
	await expect(
		brazeDelivery.handler(ctx, {
			headers: { 'Braze-Currents-Version': '1' },
			payload: { events: [] },
		}),
	).resolves.toMatchObject({ success: false, statusCode: 401 });
});

it('accepts and validates a Currents batch already authenticated by the Hub', async () => {
	const payload = { events: [{ user: { external_user_id: 'fixture-user' } }] };
	expect(brazeDelivery.match({ headers: {}, body: payload })).toBe(true);
	await expect(
		brazeDelivery.handler({} as BrazeContext, {
			headers: {},
			payload,
			hubVerified: true,
		}),
	).resolves.toEqual({ success: true, data: payload });
	await expect(
		brazeDelivery.handler({} as BrazeContext, {
			headers: {},
			payload,
		}),
	).resolves.toMatchObject({ success: false, statusCode: 401 });
});

it('lists Content Blocks with the documented limit and offset', async () => {
	const response = {
		count: 1,
		content_blocks: [{ content_block_id: 'content_block_id', name: 'Example' }],
	};
	global.fetch = jest.fn(async (input, init) => {
		expect(String(input)).toBe(
			'https://rest.iad-01.braze.com/content_blocks/list?limit=100&offset=1',
		);
		expect(init?.method).toBe('GET');
		return Response.json(response);
	});
	await expect(
		api().contentBlocks.list({ limit: 100, offset: 1 }),
	).resolves.toEqual(response);
});
