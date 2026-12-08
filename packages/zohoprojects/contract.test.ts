import { zohoprojectsEndpointsNested as endpoints } from './endpoints/catalog';
import { errorHandlers } from './error-handlers';
import type { ZohoProjectsContext } from './index';
import { zohoprojects } from './index';

const ctx = {
	key: 'mock-access-token',
	$getAccountId: async () => 'mock-account',
	options: {},
	keys: {},
	db: {},
} as unknown as ZohoProjectsContext;

afterEach(() => jest.restoreAllMocks());

// Zoho Projects V3 API guide, Pagination and Projects reference.
it('follows the documented project page number', async () => {
	const first = {
		page_info: { page: 1, per_page: 100, page_count: 100, has_next_page: true },
		projects: [],
	};
	const last = {
		page_info: {
			page: 2,
			per_page: 100,
			page_count: 100,
			has_next_page: false,
		},
		projects: [],
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(last));
	const result = await endpoints.projects.list(ctx, {
		portal_id: '45528313',
		page: 1,
		per_page: 100,
	});
	expect(result).toEqual(first);
	const { page, has_next_page } = (result as typeof first).page_info;
	expect(has_next_page).toBe(true);
	const next = page + 1;
	await expect(
		endpoints.projects.list(ctx, {
			portal_id: '45528313',
			page: next,
			per_page: 100,
		}),
	).resolves.toEqual(last);
	expect(fetch).toHaveBeenNthCalledWith(
		1,
		'https://projects.zoho.com/api/v3/portal/45528313/projects?page=1&per_page=100',
		expect.objectContaining({ method: 'GET', body: undefined }),
	);
	expect(fetch).toHaveBeenNthCalledWith(
		2,
		'https://projects.zoho.com/api/v3/portal/45528313/projects?page=2&per_page=100',
		expect.objectContaining({ method: 'GET', body: undefined }),
	);
});

it('keeps the nested Projects server-error reason', async () => {
	const body = {
		error: {
			status_code: '500',
			instance: '/api/v3/portal/45528313/projects',
			method: 'GET',
			error_type: 'OPERATIONAL_VALIDATION_ERROR',
			details: [
				{
					message:
						'Internal server error. Please contact support@zohoprojects.com for further details.',
					message_key: 'zp.general.error',
				},
			],
		},
	};
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(body, { status: 500 }));
	const error = await endpoints.projects
		.list(ctx, { portal_id: '45528313' })
		.catch((error: unknown) => error);
	expect(error).toMatchObject({
		name: 'ApiError',
		status: 500,
		message: expect.stringContaining('Internal server error.'),
	});
	expect(errorHandlers.SERVER_ERROR.match(error as Error)).toBe(true);
});

it('posts the published project create body as JSON', async () => {
	const body = {
		name: 'Website Redesign',
		description: 'Redesign the company website with new branding',
		project_type: 'active',
		owner: { zpuid: '4000000002055' },
		is_public_project: false,
		start_date: '2023-12-20',
		end_date: '2024-12-20',
	} as const;
	const response = {
		id: '7000000074003',
		key: '50',
		name: 'via_api_created_002_22nov_1230PM',
		project_type: 'active',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(response));
	await expect(
		endpoints.projects.create(ctx, { portal_id: '45528313', ...body }),
	).resolves.toEqual(response);
	const [url, request] = fetch.mock.calls[0] ?? [];
	expect(url).toBe('https://projects.zoho.com/api/v3/portal/45528313/projects');
	expect(request?.method).toBe('POST');
	expect(new Headers(request?.headers).get('content-type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(request?.body))).toEqual(body);
});

it('deletes a project with a bodyless DELETE and accepts the documented 204', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await expect(
		endpoints.projects.delete(ctx, {
			portal_id: '45528313',
			project_id: '7000000074003',
		}),
	).resolves.toEqual({ success: true });
	expect(fetch).toHaveBeenCalledWith(
		'https://projects.zoho.com/api/v3/portal/45528313/projects/7000000074003',
		expect.objectContaining({ method: 'DELETE', body: undefined }),
	);
});

it('refreshes on the EU Accounts host and uses the token as a Bearer token on the EU Projects host', async () => {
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
	const portal = {
		id: '26828068',
		name: 'zylkerportal',
		environment: 'production',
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
		.mockResolvedValueOnce(Response.json({ portals: [portal] }));
	const buildKey = zohoprojects({ region: 'eu' }).keyBuilder;
	if (!buildKey) throw new Error('Missing OAuth key builder');
	const key = await buildKey(
		{
			authType: 'oauth_2',
			keys,
			tenantId: 'test-eu',
			options: { region: 'eu' },
		} as unknown as Parameters<typeof buildKey>[0],
		'endpoint',
	);
	await expect(
		endpoints.portals.list(
			{ ...ctx, key, keys: keys as unknown as ZohoProjectsContext['keys'] },
			{},
		),
	).resolves.toEqual({ portals: [portal] });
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
		'https://projects.zoho.eu/api/v3.1/portals',
	);
	expect(
		new Headers(fetch.mock.calls[1]?.[1]?.headers).get('authorization'),
	).toBe('Bearer mock-new-token');
	expect(keys.set_access_token).toHaveBeenCalledWith('mock-new-token');
});

it('sends userdetails in one JSON query value and redacts emails echoed in errors', async () => {
	const users = [
		{
			email_id: 'first@example.test',
			role_id: '4000000000001',
			profile_id: '4000000000002',
		},
		{
			email_id: 'second@example.test',
			role_id: '4000000000001',
			profile_id: '4000000000002',
		},
	];
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ message: 'Invite rejected for first@example.test' },
				{ status: 400 },
			),
		);
	const error = await endpoints.users
		.create(ctx, { portal_id: '45528313', userdetails: users })
		.catch((error: unknown) => error);
	const [location, request] = fetch.mock.calls[0] ?? [];
	const url = new URL(String(location));
	expect(url.origin + url.pathname).toBe(
		'https://projects.zoho.com/api/v3/portal/45528313/users',
	);
	expect(request?.method).toBe('POST');
	expect(url.searchParams.getAll('userdetails')).toHaveLength(1);
	expect(JSON.parse(url.searchParams.get('userdetails') ?? '')).toEqual(users);
	expect(error).toMatchObject({
		body: { message: 'Invite rejected for [REDACTED]' },
	});
});

it('rejects a malformed JSON body on an approver lookup', async () => {
	jest.spyOn(console, 'error').mockImplementation(() => undefined);
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response('{', { headers: { 'content-type': 'application/json' } }),
		);
	await expect(
		endpoints.approvers.getDefaultApprover(ctx, {
			portal_id: '45528313',
			project_id: '7000000074003',
		}),
	).rejects.toThrow('returned no JSON response');
});
