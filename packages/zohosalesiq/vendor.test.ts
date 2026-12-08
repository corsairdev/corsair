import { generateKeyPairSync, sign } from 'node:crypto';
import { createCorsair } from 'corsair';
import { errorHandlers } from './error-handlers';
import type { ZohoSalesIQContext } from './index';
import { zohosalesiq } from './index';
import { matchWebhookTenant, workflowEvent } from './webhooks';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const api = () =>
	createCorsair({ plugins: [zohosalesiq({ key: 'fixture-access-token' })] })
		.zohosalesiq.api;
const screenname = 'zylker-inc';
afterEach(() => jest.restoreAllMocks());

test('uses the documented SalesIQ department index for consecutive pages', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				url: '/api/v2/zylker-inc/departments',
				object: 'list',
				data: [
					{
						id: '32308000000002013',
						name: 'zylker-furnitures',
						is_enabled: 'true',
					},
				],
				sync_time: '1524153096249',
			}),
		)
		.mockResolvedValueOnce(
			Response.json({
				url: '/api/v2/zylker-inc/departments',
				object: 'list',
				data: [],
			}),
		);
	const first = await api().departments.list({ screenname, index: 1 });
	expect(first.data).toHaveLength(1);
	await expect(
		api().departments.list({ screenname, index: 2 }),
	).resolves.toMatchObject({ data: [] });
	expect(
		fetch.mock.calls.map(([url, request]) => [url, request?.method]),
	).toEqual([
		['https://salesiq.zoho.com/api/v2/zylker-inc/departments?index=1', 'GET'],
		['https://salesiq.zoho.com/api/v2/zylker-inc/departments?index=2', 'GET'],
	]);
});

test('maps the vendor invalid token envelope from HTTP 200 to auth failure', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(
			Response.json({ error: { code: 1008, message: 'Invalid OAuthToken.' } }),
		);
	const error = await api()
		.portals.list({})
		.catch((reason: Error) => reason);
	expect(error).toMatchObject({
		status: 401,
		message: expect.stringContaining('Invalid OAuthToken.'),
	});
	expect(error instanceof Error && errorHandlers.AUTH_ERROR.match(error)).toBe(
		true,
	);
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://salesiq.zoho.com/api/v2/portals',
	);
	expect(fetch.mock.calls[0]?.[1]?.method).toBe('GET');
});

test('creates a department with its operators in the JSON body', async () => {
	const fields = { name: 'Support', operators: ['32308000000003031'] };
	const result = {
		url: '/api/v2/zylker-inc/departments',
		object: 'department',
		data: { id: '32308000000002013', name: 'Support' },
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(result));
	await expect(
		api().departments.create({ screenname, ...fields }),
	).resolves.toEqual(result);
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://salesiq.zoho.com/api/v2/zylker-inc/departments',
	);
	expect(fetch.mock.calls[0]?.[1]?.method).toBe('POST');
	expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual(fields);
});

test('requires configure_to in the department delete query', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(new Response(null, { status: 204 }));
	await expect(
		api().departments.delete({
			screenname,
			department_id: '32180000000016037',
			configure_to: '32308000000002013',
		}),
	).resolves.toEqual({ success: true });
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://salesiq.zoho.com/api/v2/zylker-inc/departments/32180000000016037?configure_to=32308000000002013',
	);
	expect(fetch.mock.calls[0]?.[1]?.method).toBe('DELETE');
});

test('uses the EU accounts server and regional OAuth authorization header', async () => {
	const plugin = zohosalesiq({ key: 'fixture-access-token', region: 'eu' });
	expect(plugin.oauthConfig?.tokenUrl).toBe(
		'https://accounts.zoho.eu/oauth/v2/token',
	);
	expect(plugin.oauthConfig?.authParams).toMatchObject({
		access_type: 'offline',
	});
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(
			Response.json({ object: 'list', url: '/api/v2/portals', data: [] }),
		);
	await createCorsair({ plugins: [plugin] }).zohosalesiq.api.portals.list({});
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://salesiq.zoho.eu/api/v2/portals',
	);
	expect(fetch.mock.calls[0]?.[1]?.method).toBe('GET');
	expect(
		new Headers(fetch.mock.calls[0]?.[1]?.headers).get('authorization'),
	).toBe('Zoho-oauthtoken fixture-access-token');
});

test('verifies RSA-SHA256 for the documented department deletion payload', async () => {
	const { privateKey, publicKey } = generateKeyPairSync('rsa', {
		modulusLength: 2048,
	});
	const data = {
		entity_type: 'department',
		org_id: '55778119',
		event: 'department.deleted',
		entity_id: '40526000001808025',
		attempt: 1,
		version: '1',
		event_time: '1567065647511',
		customer_info: { Branch: 'California', Band: 'Premium' },
	};
	const rawBody = JSON.stringify(data);
	const headers = {
		'x-siqsignature': sign(
			'RSA-SHA256',
			Buffer.from(rawBody),
			privateKey,
		).toString('base64'),
	};
	const ctx = {
		key: publicKey.export({ format: 'pem', type: 'spki' }),
	} as ZohoSalesIQContext;
	expect(matchWebhookTenant({ body: data, headers })).toEqual({
		linkType: 'org_id',
		externalId: '55778119',
	});
	await expect(
		workflowEvent.handler(ctx, { rawBody, headers, payload: data }),
	).resolves.toEqual({ success: true, data });
	await expect(
		workflowEvent.handler({} as typeof ctx, {
			rawBody,
			payload: data,
			headers: {},
			hubVerified: true,
		}),
	).resolves.toEqual({ success: true, data: data });
	await expect(
		workflowEvent.handler(ctx, {
			rawBody: rawBody + ' ',
			headers,
			payload: data,
		}),
	).resolves.toMatchObject({ success: false, statusCode: 401 });
});

test('keeps large call attachment IDs exact and safe IDs numeric', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(
				'{"data":{"id":"32308000000002013","attachment":{"message":{"file":{"attachment_id":9007199254740993}}}}}',
				{ headers: { 'content-type': 'application/json' } },
			),
		)
		.mockResolvedValueOnce(
			new Response(
				'{"data":{"id":"32308000000002013","attachment":{"message":{"file":{"attachment_id":678123}}}}}',
				{ headers: { 'content-type': 'application/json' } },
			),
		);
	const input = { screenname: 'zylker_inc', call_id: '32308000000002013' };
	await expect(api().calls.get(input)).resolves.toMatchObject({
		data: {
			attachment: { message: { file: { attachment_id: '9007199254740993' } } },
		},
	});
	await expect(api().calls.get(input)).resolves.toMatchObject({
		data: { attachment: { message: { file: { attachment_id: 678123 } } } },
	});
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://salesiq.zoho.com/api/v2/zylker_inc/calls/32308000000002013',
	);
});
