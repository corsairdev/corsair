import { zohorecruitEndpointsNested as api } from './endpoints/catalog';
import { errorHandlers } from './error-handlers';
import type { ZohoRecruitContext } from './index';
import { zohorecruit } from './index';

const ctx = {
	key: 'mock-token',
	$getAccountId: async () => 'mock',
	options: {},
	keys: {},
	db: {},
} as unknown as ZohoRecruitContext;
afterEach(() => jest.restoreAllMocks());

// https://www.zoho.com/recruit/developer-guide/apiv2/get-records.html
it('follows more_records to the next client page', async () => {
	const first = {
		data: [{ Client_Name: 'Juice', id: '486812000001224088' }],
		info: { per_page: 1, count: 1, page: 1, more_records: true },
	};
	const last = {
		data: [],
		info: { per_page: 1, count: 0, page: 2, more_records: false },
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(last));
	const input = { module_api_name: 'Clients', page: 1, per_page: 1 };
	const page = await api.records.list(ctx, input);
	expect(page).toEqual(first);
	const info = (page as typeof first).info;
	expect(info.more_records).toBe(true);
	await expect(
		api.records.list(ctx, { ...input, page: info.page + 1 }),
	).resolves.toEqual(last);
	expect(fetch).toHaveBeenNthCalledWith(
		1,
		'https://recruit.zoho.com/recruit/v2/Clients?page=1&per_page=1',
		expect.objectContaining({ method: 'GET', body: undefined }),
	);
	expect(fetch).toHaveBeenNthCalledWith(
		2,
		'https://recruit.zoho.com/recruit/v2/Clients?page=2&per_page=1',
		expect.objectContaining({ method: 'GET', body: undefined }),
	);
});

it('retains the INVALID_MODULE reason and maps the documented 400 status', async () => {
	const body = {
		code: 'INVALID_MODULE',
		details: {},
		message: 'The module name given seems to be invalid',
		status: 'error',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(body, { status: 400 }));
	const error = await api.records
		.list(ctx, { module_api_name: 'Unavailable' })
		.catch((error: unknown) => error);
	expect(error).toMatchObject({
		status: 400,
		body,
		message: expect.stringContaining(body.message),
	});
	expect(errorHandlers.BAD_REQUEST_ERROR.match(error as Error)).toBe(true);
	expect(fetch).toHaveBeenCalledWith(
		'https://recruit.zoho.com/recruit/v2/Unavailable',
		expect.objectContaining({ method: 'GET' }),
	);
});

// https://www.zoho.com/recruit/developer-guide/apiv2/insert-records.html
it('sends candidate data and the explicit empty workflow trigger array', async () => {
	const data = [{ Last_Name: 'Thomas' }];
	const body = {
		data: [
			{
				code: 'SUCCESS',
				details: { id: '486812000001224088' },
				message: 'record added',
				status: 'success',
			},
		],
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(body, { status: 201 }));
	await expect(
		api.records.create(ctx, {
			module_api_name: 'Candidates',
			data,
			trigger: [],
		}),
	).resolves.toEqual(body);
	const [url, request] = fetch.mock.calls[0] ?? [];
	expect(url).toBe('https://recruit.zoho.com/recruit/v2/Candidates');
	expect(request?.method).toBe('POST');
	expect(new Headers(request?.headers).get('content-type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(request?.body))).toEqual({ data, trigger: [] });
});

// https://www.zoho.com/recruit/developer-guide/apiv2/delete-records.html
it('uses the documented comma-separated IDs for a bulk delete', async () => {
	const body = {
		data: [
			{
				code: 'SUCCESS',
				details: { id: '486812000001660087' },
				message: 'record deleted',
				status: 'success',
			},
			{
				code: 'SUCCESS',
				details: { id: '486812000001336264' },
				message: 'record deleted',
				status: 'success',
			},
		],
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(body));
	await expect(
		api.records.deleteMany(ctx, {
			module_api_name: 'Candidates',
			ids: '486812000001660087,486812000001336264',
		}),
	).resolves.toEqual(body);
	expect(fetch).toHaveBeenCalledWith(
		'https://recruit.zoho.com/recruit/v2/Candidates?ids=486812000001660087%2C486812000001336264',
		expect.objectContaining({ method: 'DELETE', body: undefined }),
	);
});

it('refreshes in the Recruit data center and uses the Zoho-oauthtoken header', async () => {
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
		users: [{ id: '486812000001224088', status: 'active' }],
		info: { per_page: 200, count: 1, page: 1, more_records: false },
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
	const buildKey = zohorecruit().keyBuilder;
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
		api.users.list(
			{ ...ctx, key, keys: keys as unknown as ZohoRecruitContext['keys'] },
			{ type: 'AllUsers' },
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
		'https://recruit.zoho.eu/recruit/v2/users?type=AllUsers',
	);
	expect(
		new Headers(fetch.mock.calls[1]?.[1]?.headers).get('authorization'),
	).toBe('Zoho-oauthtoken mock-new-token');
	expect(keys.set_access_token).toHaveBeenCalledWith('mock-new-token');
});

it('validates the Recruit search selector before sending a request', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.records.search(ctx, { module_api_name: 'Candidates' }),
	).rejects.toThrow('needs criteria, email, phone, or word');
	expect(fetch).not.toHaveBeenCalled();
});

it('downloads a supported HTML attachment as a file', async () => {
	const content = '<html><body>Recruit record attachment</body></html>';
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(content, { headers: { 'content-type': 'text/html' } }),
		);
	const output = await api.attachments.download(ctx, {
		module_api_name: 'Candidates',
		record_id: '7530000000575433',
		attachment_id: '7530000001701034',
	});
	expect(output).toMatchObject({ contentType: 'text/html' });
	expect(fetch).toHaveBeenCalledWith(
		'https://recruit.zoho.com/recruit/v2/Candidates/7530000000575433/Attachments/7530000001701034',
		expect.objectContaining({ method: 'GET' }),
	);
});

it('retries a confirmed concurrency refusal on the users list', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ code: 'TOO_MANY_REQUESTS', message: 'Concurrency limit exceeded' },
				{ status: 429 },
			),
		)
		.mockResolvedValueOnce(Response.json({ users: [] }));
	await expect(
		api.users.list(ctx, { type: 'ActiveUsers' }),
	).resolves.toMatchObject({ users: [] });
	expect(fetch).toHaveBeenCalledTimes(2);
});

it('returns an exhausted 24-hour quota immediately', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockImplementation(async () =>
		Response.json(
			{
				code: 'TOO_MANY_REQUESTS',
				message: 'API credits for the 24 hour period are exhausted',
			},
			{ status: 429 },
		),
	);
	await expect(
		api.users.list(ctx, { type: 'ActiveUsers' }),
	).rejects.toMatchObject({ status: 429 });
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('accepts comma-separated attachment category IDs', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: [] }));
	await expect(
		api.attachments.upload(ctx, {
			module_api_name: 'Candidates',
			record_id: '486812000001224088',
			attachments_category_id: '123,456',
			attachmentUrl: 'https://example.test/resume.pdf',
		}),
	).resolves.toMatchObject({ data: [] });
	expect(
		new URL(String(fetch.mock.calls[0]?.[0])).searchParams.get(
			'attachments_category_id',
		),
	).toBe('123,456');
});

it('rejects a bodiless HTML attachment response', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await expect(
		api.attachments.download(ctx, {
			module_api_name: 'Candidates',
			record_id: '486812000001224088',
			attachment_id: '486812000001224089',
		}),
	).rejects.toThrow(/without a file/);
});
