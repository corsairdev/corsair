import { zohopeopleEndpointsNested as api } from './endpoints/catalog';
import { getZohoPeopleInputSchema } from './endpoints/openapi-schema';
import { errorHandlers } from './error-handlers';
import type { ZohoPeopleContext } from './index';
import { zohopeople } from './index';

const ctx = {
	key: 'mock-token',
	$getAccountId: async () => 'mock',
	options: {},
	keys: {},
	db: {},
} as unknown as ZohoPeopleContext;
afterEach(() => jest.restoreAllMocks());

// https://www.zoho.com/people/api/v3/time-tracker/clients-list.html
it('uses the zero-based client offset and follows is_next_available', async () => {
	const first = {
		data: [
			{
				id: '100002000000023773',
				name: 'Client 1',
				currency_code: 'USD',
				billing_method: 'HOURLY_USER_RATE_JOB',
			},
		],
		is_next_available: true,
		message: 'Record(s) fetched successfully',
		status: 'success',
	};
	const last = { ...first, data: [], is_next_available: false };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(last));
	const page = await api.clients.list(ctx, { offset: 0, limit: 1 });
	expect(page).toEqual(first);
	expect(page.is_next_available).toBe(true);
	await expect(
		api.clients.list(ctx, { offset: page.data?.length ?? 0, limit: 1 }),
	).resolves.toEqual(last);
	expect(fetch).toHaveBeenNthCalledWith(
		1,
		'https://people.zoho.com/people/api/v3/time-tracker/clients?offset=0&limit=1',
		expect.objectContaining({ method: 'GET', body: undefined }),
	);
	expect(fetch).toHaveBeenNthCalledWith(
		2,
		'https://people.zoho.com/people/api/v3/time-tracker/clients?offset=1&limit=1',
		expect.objectContaining({ method: 'GET', body: undefined }),
	);
});

// https://www.zoho.com/people/api/error-codes.html
it('maps a permission error and retains the provider detail', async () => {
	const body = { code: 7040, message: 'Permission denied to view records' };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(body, { status: 403 }));
	const error = await api.leaves
		.get(ctx, { record_id: '100002000000068001' })
		.catch((error: unknown) => error);
	expect(error).toMatchObject({
		status: 403,
		body,
		message: expect.stringContaining(body.message),
	});
	expect(errorHandlers.AUTH_ERROR.match(error as Error)).toBe(true);
	expect(fetch).toHaveBeenCalledWith(
		'https://people.zoho.com/people/api/v3/leave-tracker/leaves/100002000000068001',
		expect.objectContaining({ method: 'GET', body: undefined }),
	);
});

// https://www.zoho.com/people/api/v3/leave-tracker/add-leave.html
it('creates leave using the documented form fields', async () => {
	const form = {
		employee_id: 'HRM3',
		leave_type_id: '100002000000051005',
		from_date: '05-Sep-2025',
		to_date: '05-Sep-2025',
		unit: 'Days',
	} as const;
	const body = {
		data: { id: '100002000000086033' },
		message: 'Record(s) added successfully.',
		status: 'success',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(body));
	await expect(api.leaves.create(ctx, form)).resolves.toEqual(body);
	const [url, request] = fetch.mock.calls[0] ?? [];
	expect(url).toBe(
		'https://people.zoho.com/people/api/v3/leave-tracker/leaves',
	);
	expect(request?.method).toBe('POST');
	expect(new Headers(request?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(
		Object.fromEntries(new URLSearchParams(String(request?.body))),
	).toEqual(form);
});

// https://www.zoho.com/people/api/v3/leave-tracker/delete-leave.html
it('deletes a leave entry by its record ID', async () => {
	const body = {
		data: { id: 100002000000068001 },
		message: 'Record(s) deleted successfully.',
		status: 'success',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(body));
	await expect(
		api.leaves.delete(ctx, { record_id: '100002000000068001' }),
	).resolves.toEqual(body);
	expect(fetch).toHaveBeenCalledWith(
		'https://people.zoho.com/people/api/v3/leave-tracker/leaves/100002000000068001',
		expect.objectContaining({ method: 'DELETE', body: undefined }),
	);
});

it('refreshes through EU Zoho Accounts and uses the People OAuth header', async () => {
	const keys = {
		get_api_domain: async () => 'https://www.zohoapis.eu',
		get_integration_credentials: async () => ({
			client_id: 'mock-client',
			client_secret: 'mock-secret',
		}),
		get_access_token: async () => 'mock-expired',
		get_refresh_token: async () => 'mock-refresh',
		get_expires_at: async () => '1',
		set_access_token: jest.fn(),
		set_expires_at: jest.fn(),
	};
	const body = {
		data: [
			{
				holiday_id: '100002000001709001',
				from_date: '14-Jan-2026',
				to_date: '15-Jan-2026',
				holiday_name: 'Pongal',
			},
		],
		message: 'Record(s) fetched successfully.',
		status: 'success',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				access_token: 'mock-new-token',
				expires_in: 3600,
				api_domain: 'https://www.zohoapis.eu',
				token_type: 'Bearer',
			}),
		)
		.mockResolvedValueOnce(Response.json(body));
	const buildKey = zohopeople().keyBuilder;
	if (!buildKey) throw new Error('Missing OAuth key builder');
	const key = await buildKey(
		{
			authType: 'oauth_2',
			keys,
			tenantId: 'test-eu',
			options: {},
		} as unknown as Parameters<typeof buildKey>[0],
		'endpoint',
	);
	await expect(
		api.holidays.list(
			{ ...ctx, key, keys: keys as unknown as ZohoPeopleContext['keys'] },
			{},
		),
	).resolves.toEqual(body);
	const [refreshUrl, refreshRequest] = fetch.mock.calls[0] ?? [];
	expect(refreshUrl).toBe('https://accounts.zoho.eu/oauth/v2/token');
	expect(refreshRequest?.method).toBe('POST');
	expect(
		Object.fromEntries(new URLSearchParams(String(refreshRequest?.body))),
	).toEqual({
		grant_type: 'refresh_token',
		client_id: 'mock-client',
		client_secret: 'mock-secret',
		refresh_token: 'mock-refresh',
	});
	expect(fetch.mock.calls[1]?.[0]).toBe(
		'https://people.zoho.eu/people/api/v3/leave-tracker/holidays',
	);
	expect(
		new Headers(fetch.mock.calls[1]?.[1]?.headers).get('authorization'),
	).toBe('Zoho-oauthtoken mock-new-token');
	expect(keys.set_access_token).toHaveBeenCalledWith('mock-new-token');
});

it('validates the paired People search filters before sending a request', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.clients.list(ctx, { search_text: 'Zylker' }),
	).rejects.toThrow('search_match_type is required');
	expect(fetch).not.toHaveBeenCalled();
});

it('uses the China OAuth endpoints for a configured China account', () => {
	const config = zohopeople({ region: 'cn' }).oauthConfig;
	expect(config?.authUrl).toBe('https://accounts.zoho.com.cn/oauth/v2/auth');
	expect(config?.tokenUrl).toBe('https://accounts.zoho.com.cn/oauth/v2/token');
});

it('preserves the exact Zoho leave ID from the JSON response', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(
			new Response(
				'{"data":{"leave_id":100002000000040457},"status":"success"}',
				{ headers: { 'content-type': 'application/json' } },
			),
		);
	const result = await api.leaves.get(ctx, { record_id: '100002000000040457' });
	expect(result.data?.leave_id).toBe('100002000000040457');
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://people.zoho.com/people/api/v3/leave-tracker/leaves/100002000000040457',
	);
});

it('enforces the 200-item boundary on time-tracker requests', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () =>
			Response.json({ data: [], status: 'success' }),
		);
	await expect(api.jobs.list(ctx, { limit: 201 })).rejects.toThrow(/limit/);
	await expect(api.projects.list(ctx, { limit: 201 })).rejects.toThrow(/limit/);
	await expect(
		api.clients.deleteMany(ctx, { client_ids: Array<string>(201).fill('123') }),
	).rejects.toThrow(/client_ids/);
	expect(fetch).not.toHaveBeenCalled();
	await expect(api.jobs.list(ctx, { limit: 200 })).resolves.toMatchObject({
		data: [],
	});
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('validates the time-tracker search pair in the public schema', () => {
	const schema = getZohoPeopleInputSchema('projects.list');
	expect(schema.safeParse({ search_text: 'April' }).success).toBe(false);
	expect(
		schema.safeParse({ search_text: 'April', search_match_type: 'STARTS_WITH' })
			.success,
	).toBe(true);
});
