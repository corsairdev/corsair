import { zohoanalyticsEndpointsNested as api } from './endpoints/catalog';
import { errorHandlers } from './error-handlers';
import type { ZohoAnalyticsContext } from './index';
import { zohoanalytics } from './index';

const ctx = {
	key: 'mock-token',
	$getAccountId: async () => 'mock',
	options: {},
	keys: {},
	db: {},
} as unknown as ZohoAnalyticsContext;
afterEach(() => jest.restoreAllMocks());

// https://www.zoho.com/analytics/api/v2/metadata-api/get-org-dashboards.html
it('follows pageDetails while keeping the analytics organization header', async () => {
	const first = {
		status: 'success',
		summary: 'Get dashboards',
		data: {
			views: [
				{
					viewId: '466206000000106002',
					viewName: 'Support Overview',
					viewType: 'Dashboard',
				},
			],
			pageDetails: { pageNo: 1, recordsPerPage: 2, hasNextPage: true },
		},
	};
	const last = {
		...first,
		data: {
			views: [],
			pageDetails: { ...first.data.pageDetails, pageNo: 2, hasNextPage: false },
		},
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(last));
	const page = await api.organizationResources.listDashboards(ctx, {
		organization_id: '700000123456',
		CONFIG: { pageNo: 1, recordsPerPage: 2 },
	});
	expect(page).toEqual(first);
	const { hasNextPage, pageNo } = (page as typeof first).data.pageDetails;
	expect(hasNextPage).toBe(true);
	await expect(
		api.organizationResources.listDashboards(ctx, {
			organization_id: '700000123456',
			CONFIG: { pageNo: pageNo + 1, recordsPerPage: 2 },
		}),
	).resolves.toEqual(last);
	for (const [index, expectedPage] of [1, 2].entries()) {
		const [location, request] = fetch.mock.calls[index] ?? [];
		const url = new URL(String(location));
		expect(url.origin + url.pathname).toBe(
			'https://analyticsapi.zoho.com/restapi/v2/orgs/dashboards',
		);
		expect([...url.searchParams.keys()]).toEqual(['CONFIG']);
		expect(JSON.parse(url.searchParams.get('CONFIG') ?? '')).toEqual({
			pageNo: expectedPage,
			recordsPerPage: 2,
		});
		expect(request?.method).toBe('GET');
		expect(request?.body).toBeUndefined();
		expect(new Headers(request?.headers).get('zanalytics-orgid')).toBe(
			'700000123456',
		);
	}
});

// https://www.zoho.com/analytics/api/v2/data-api/error-codes.html
it('keeps the nested workspace error and maps it to the not-found handler', async () => {
	const body = {
		status: 'failure',
		summary: 'Get workspace',
		data: {
			errorCode: 7103,
			errorMessage: 'The workspace id mentioned in the API URL does not exist.',
		},
	};
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(body, { status: 404 }));
	const error = await api.workspaces
		.get(ctx, {
			organization_id: '55522777',
			workspace_id: '35130000001055707',
		})
		.catch((error: unknown) => error);
	expect(error).toMatchObject({
		status: 404,
		body,
		message: expect.stringContaining(body.data.errorMessage),
	});
	expect(errorHandlers.NOT_FOUND_ERROR.match(error as Error)).toBe(true);
});

// https://www.zoho.com/analytics/api/v2/modeling-api/create-workspace.html
it('posts the CONFIG form field as JSON to create a workspace', async () => {
	const body = {
		status: 'success',
		summary: 'Create workspace',
		data: { workspaceId: '1767024000003145002' },
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(body));
	await expect(
		api.workspaces.create(ctx, {
			organization_id: '55522777',
			CONFIG: { workspaceName: 'Workspace -1' },
		}),
	).resolves.toEqual(body);
	const [url, request] = fetch.mock.calls[0] ?? [];
	expect(url).toBe('https://analyticsapi.zoho.com/restapi/v2/workspaces');
	expect(request?.method).toBe('POST');
	expect(new Headers(request?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(new Headers(request?.headers).get('zanalytics-orgid')).toBe(
		'55522777',
	);
	expect(
		Object.fromEntries(new URLSearchParams(String(request?.body))),
	).toEqual({ CONFIG: '{"workspaceName":"Workspace -1"}' });
});

// https://www.zoho.com/analytics/api/v2/modeling-api/delete-workspace.html
it('deletes a workspace with its organization header and accepts 204', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await expect(
		api.workspaces.delete(ctx, {
			organization_id: '55522777',
			workspace_id: '35130000001055707',
		}),
	).resolves.toEqual({ success: true });
	const [url, request] = fetch.mock.calls[0] ?? [];
	expect(url).toBe(
		'https://analyticsapi.zoho.com/restapi/v2/workspaces/35130000001055707',
	);
	expect(request?.method).toBe('DELETE');
	expect(request?.body).toBeUndefined();
	expect(new Headers(request?.headers).get('zanalytics-orgid')).toBe(
		'55522777',
	);
});

it('refreshes EU credentials and uses the Analytics OAuth header for listing organizations', async () => {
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
		status: 'success',
		summary: 'Get organizations',
		data: { ownedOrgs: [], sharedOrgs: [] },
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
	const buildKey = zohoanalytics().keyBuilder;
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
		api.organizations.list(
			{ ...ctx, key, keys: keys as unknown as ZohoAnalyticsContext['keys'] },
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
		'https://analyticsapi.zoho.eu/restapi/v2/orgs',
	);
	expect(
		new Headers(fetch.mock.calls[1]?.[1]?.headers).get('authorization'),
	).toBe('Zoho-oauthtoken mock-new-token');
	expect(keys.set_access_token).toHaveBeenCalledWith('mock-new-token');
});
