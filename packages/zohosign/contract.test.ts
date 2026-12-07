import { zohosignEndpointsNested as endpoints } from './endpoints/catalog';
import { errorHandlers } from './error-handlers';
import type { ZohoSignContext } from './index';
import { zohosign } from './index';

const ctx = {
	key: 'mock-access-token',
	$getAccountId: async () => 'mock-account',
	options: {},
	keys: {},
	db: {},
} as unknown as ZohoSignContext;

afterEach(() => jest.restoreAllMocks());

// https://www.zoho.com/sign/api/document-managment/get-document-list.html
it('follows page_context to the next document page', async () => {
	const first = {
		code: 0,
		requests: [{ request_id: '2000000492177' }],
		message: 'Document list retrieved successfully',
		page_context: {
			sort_column: 'created_time',
			has_more_rows: true,
			start_index: 1,
			total_count: 1,
			sort_order: 'DESC',
			row_count: 10,
		},
		status: 'success',
	};
	const last = {
		...first,
		requests: [],
		page_context: {
			...first.page_context,
			has_more_rows: false,
			start_index: 11,
		},
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(last));
	const page = {
		row_count: 10,
		start_index: 1,
		search_columns: {},
		sort_column: 'created_time',
		sort_order: 'DESC',
	} as const;
	const result = await endpoints.documents.list(ctx, {
		data: { page_context: page },
	});
	expect(result).toEqual(first);
	const { start_index, row_count, has_more_rows } = (result as typeof first)
		.page_context;
	expect(has_more_rows).toBe(true);
	await expect(
		endpoints.documents.list(ctx, {
			data: { page_context: { ...page, start_index: start_index + row_count } },
		}),
	).resolves.toEqual(last);
	for (const [index, start] of [1, 11].entries()) {
		const [location, request] = fetch.mock.calls[index] ?? [];
		const url = new URL(String(location));
		expect(url.origin + url.pathname).toBe(
			'https://sign.zoho.com/api/v1/requests',
		);
		expect([...url.searchParams.keys()]).toEqual(['data']);
		expect(JSON.parse(url.searchParams.get('data') ?? '')).toEqual({
			page_context: {
				row_count: 10,
				start_index: start,
				search_columns: {},
				sort_column: 'created_time',
				sort_order: 'DESC',
			},
		});
		expect(request?.method).toBe('GET');
		expect(request?.body).toBeUndefined();
	}
});

// https://www.zoho.com/sign/api/getting-started.html
it('preserves Sign reason and matches the documented missing-document response', async () => {
	const body = { code: 1002, message: 'Document does not exist.' };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(body, { status: 404 }));
	const error = await endpoints.documents
		.get(ctx, { request_id: '2000000492177' })
		.catch((error: unknown) => error);
	expect(error).toMatchObject({
		status: 404,
		body,
		message: expect.stringContaining('Document does not exist.'),
	});
	expect(errorHandlers.NOT_FOUND_ERROR.match(error as Error)).toBe(true);
	expect(fetch).toHaveBeenCalledWith(
		'https://sign.zoho.com/api/v1/requests/2000000492177',
		expect.objectContaining({ method: 'GET' }),
	);
});

// https://www.zoho.com/sign/api/signergroups/create.html
it('writes a signer group with a JSON data form field', async () => {
	const data = {
		signing_group_name: 'SecureSign24x7 - Finance',
		recipients: [
			{
				recipient_name: 'John Zylker',
				recipient_email: 'john.zylker@securesign24x7.com',
			},
			{
				recipient_name: 'Barbara Zylker',
				recipient_email: 'barbara.zylker@securesign24x7.com',
			},
		],
	};
	const body = {
		code: 0,
		signing_groups: {
			signing_group_name: data.signing_group_name,
			signing_group_count: 2,
			signing_group_id: '5000000005025',
		},
		message: 'Signer group created',
		status: 'success',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(body));
	await expect(endpoints.signerGroups.create(ctx, { data })).resolves.toEqual(
		body,
	);
	const [url, request] = fetch.mock.calls[0] ?? [];
	expect(url).toBe('https://sign.zoho.com/api/v1/signgroups');
	expect(request?.method).toBe('POST');
	expect(new Headers(request?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(
		Object.fromEntries(new URLSearchParams(String(request?.body))),
	).toEqual({ data: JSON.stringify(data) });
});

// https://www.zoho.com/sign/api/document-managment/delete-document.html
it('sends the multipart recall fields on a Sign delete', async () => {
	const body = {
		code: 0,
		message: 'Document deleted successfully',
		status: 'success',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(body));
	await expect(
		endpoints.documents.delete(ctx, {
			request_id: '2000000492177',
			recall_inprogress: true,
			reason: 'recall reason',
		}),
	).resolves.toEqual(body);
	const [url, request] = fetch.mock.calls[0] ?? [];
	expect(url).toBe(
		'https://sign.zoho.com/api/v1/requests/2000000492177/delete',
	);
	expect(request?.method).toBe('PUT');
	expect(request?.body).toBeInstanceOf(FormData);
	expect(Object.fromEntries(request?.body as FormData)).toEqual({
		recall_inprogress: 'true',
		reason: 'recall reason',
	});
});

it('refreshes a Canadian account and sends the token with the Sign authorization scheme', async () => {
	const keys = {
		get_api_domain: async () => 'https://api.zohocloud.ca',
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
		code: 0,
		folders: [
			{ folder_name: 'Quote Folder', folder_id: '2000000495005' },
			{ folder_name: 'NDA', folder_id: '2000000489161' },
		],
		message: 'Folder(s) retrieved successfully',
		status: 'success',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				access_token: 'mock-new-token',
				expires_in: 3600,
				api_domain: 'https://api.zohocloud.ca',
				token_type: 'Bearer',
			}),
		)
		.mockResolvedValueOnce(Response.json(body));
	const buildKey = zohosign({}).keyBuilder;
	if (!buildKey) throw new Error('Missing OAuth key builder');
	const key = await buildKey(
		{
			authType: 'oauth_2',
			keys,
			tenantId: 'test-ca',
			options: {},
		} as unknown as Parameters<typeof buildKey>[0],
		'endpoint',
	);
	await expect(
		endpoints.folders.list(
			{ ...ctx, key, keys: keys as unknown as ZohoSignContext['keys'] },
			{},
		),
	).resolves.toEqual(body);
	const [refreshUrl, refreshRequest] = fetch.mock.calls[0] ?? [];
	expect(refreshUrl).toBe('https://accounts.zohocloud.ca/oauth/v2/token');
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
		'https://sign.zohocloud.ca/api/v1/folders',
	);
	expect(
		new Headers(fetch.mock.calls[1]?.[1]?.headers).get('authorization'),
	).toBe('Zoho-oauthtoken mock-new-token');
	expect(keys.set_access_token).toHaveBeenCalledWith('mock-new-token');
});

it('retains the reason in a provider error sent with HTTP 200', async () => {
	const body = {
		code: 12008,
		message: 'This document has already been submitted.',
	};
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(body));
	await expect(
		endpoints.documents.get(ctx, { request_id: '2000000492177' }),
	).rejects.toMatchObject({
		name: 'ApiError',
		status: 200,
		body,
		message: expect.stringContaining(body.message),
	});
});
