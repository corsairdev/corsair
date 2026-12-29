import { zohocliqEndpointsNested as api } from './endpoints/catalog';
import { errorHandlers } from './error-handlers';
import type { ZohoCliqContext } from './index';
import { zohocliq } from './index';

const ctx = {
	key: 'mock-token',
	$getAccountId: async () => 'mock',
	options: {},
	keys: {},
	db: {},
} as unknown as ZohoCliqContext;
afterEach(() => jest.restoreAllMocks());

// https://www.zoho.com/cliq/help/restapi/v3/functions/
it('follows the next_token returned for Cliq functions', async () => {
	const first = {
		url: '/api/v3/functions',
		type: 'function',
		next_token: 'NTB8LTF8NTM3MTkwMDAwMDAyNDUwMTE=',
		data: [
			{
				name: 'createTask',
				id: '53719000002124011',
				function_type: 'button',
				status: 'enabled',
			},
		],
	};
	const last = { url: '/api/v3/functions', type: 'function', data: [] };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(last));
	const result = await api.functions.list(ctx, {});
	expect(result).toEqual(first);
	await expect(
		api.functions.list(ctx, {
			next_token: (result as typeof first).next_token,
		}),
	).resolves.toEqual(last);
	expect(fetch).toHaveBeenNthCalledWith(
		1,
		'https://cliq.zoho.com/api/v3/functions',
		expect.objectContaining({ method: 'GET', body: undefined }),
	);
	expect(fetch).toHaveBeenNthCalledWith(
		2,
		'https://cliq.zoho.com/api/v3/functions?next_token=NTB8LTF8NTM3MTkwMDAwMDAyNDUwMTE%3D',
		expect.objectContaining({ method: 'GET', body: undefined }),
	);
});

// https://www.zoho.com/cliq/help/restapi/v3/errors/
it('retains Cliq’s unauthorized reason and HTTP status', async () => {
	const body = {
		message: 'Request was rejected because of invalid AuthToken.',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(body, { status: 401 }));
	const error = await api.chats.list(ctx, {}).catch((error: unknown) => error);
	expect(error).toMatchObject({
		status: 401,
		body,
		message: expect.stringContaining(body.message),
	});
	expect(errorHandlers.AUTH_ERROR.match(error as Error)).toBe(true);
	expect(fetch).toHaveBeenCalledWith(
		'https://cliq.zoho.com/api/v3/chats',
		expect.objectContaining({ method: 'GET' }),
	);
});

// https://www.zoho.com/cliq/help/restapi/v3/messages/
it('sends the documented text message as JSON', async () => {
	const body = {
		type: 'message',
		data: { message_id: '1773813859592_51531973059' },
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(body));
	await expect(
		api.messages.send(ctx, {
			chat_id: '2890538000000012345',
			text: 'Hello team, please review the latest project updates.',
		}),
	).resolves.toEqual(body);
	const [url, request] = fetch.mock.calls[0] ?? [];
	expect(url).toBe(
		'https://cliq.zoho.com/api/v3/chats/2890538000000012345/messages',
	);
	expect(request?.method).toBe('POST');
	expect(new Headers(request?.headers).get('content-type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(request?.body))).toEqual({
		text: 'Hello team, please review the latest project updates.',
	});
});

it('deletes messages via the comma-separated message_ids query', async () => {
	const ids = '1773813859592_51531973059,1773813860210_51531973060';
	const body = {
		type: 'message.delete_result',
		data: [
			{ id: '1773813859592_51531973059', status: 'success' },
			{ id: '1773813860210_51531973060', status: 'success' },
		],
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(body));
	await expect(
		api.messages.deleteMany(ctx, {
			chat_id: '2890538000000012345',
			message_ids: ids,
		}),
	).resolves.toEqual(body);
	expect(fetch).toHaveBeenCalledWith(
		'https://cliq.zoho.com/api/v3/chats/2890538000000012345/messages?message_ids=1773813859592_51531973059%2C1773813860210_51531973060',
		expect.objectContaining({ method: 'DELETE', body: undefined }),
	);
});

it('refreshes the EU account and uses the Cliq OAuth header', async () => {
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
		chats: [
			{
				chat_id: '2890538000000012345',
				name: 'Alice Johnson',
				chat_type: 'direct_message',
			},
		],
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
	const buildKey = zohocliq().keyBuilder;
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
		api.chats.list(
			{ ...ctx, key, keys: keys as unknown as ZohoCliqContext['keys'] },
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
	expect(fetch.mock.calls[1]?.[0]).toBe('https://cliq.zoho.eu/api/v3/chats');
	expect(
		new Headers(fetch.mock.calls[1]?.[1]?.headers).get('authorization'),
	).toBe('Zoho-oauthtoken mock-new-token');
	expect(keys.set_access_token).toHaveBeenCalledWith('mock-new-token');
});

// https://www.zoho.com/cliq/help/restapi/v3/pagination/
it('reads datastore list pages and sends Zoho’s next token as returned', async () => {
	const nextToken = 'MTB8MTc3NzM2MDM5OTc0OXw=';
	const first = {
		url: '/api/v3/datastores',
		type: 'datastore',
		data: [{ unique_name: 'zylker_orders' }],
		next_token: nextToken,
		sync_token: nextToken,
	};
	const last = {
		url: '/api/v3/datastores',
		type: 'datastore',
		data: [],
		sync_token: 'MTB8MTc3NzM2MDQwMzQ1NXw=',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(last));
	const page = await api.datastores.getList(ctx, { limit: 20 });
	expect(page).toEqual(first);
	const next = await api.datastores.getList(ctx, {
		limit: 20,
		next_token: page.next_token ?? undefined,
	});
	expect(next).toEqual(last);
	expect(fetch).toHaveBeenNthCalledWith(
		2,
		'https://cliq.zoho.com/api/v3/datastores?limit=20&next_token=MTB8MTc3NzM2MDM5OTc0OXw%3D',
		expect.objectContaining({ method: 'GET' }),
	);
});

it('accepts comma-separated thread message fields and rejects an unknown field', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({}));
	const thread = { thread_chat_id: '53719000002124012' };
	await api.threads.getMainMessage(ctx, {
		...thread,
		fields: 'read_status,read_status_presence,ocr',
	});
	expect(fetch).toHaveBeenCalledTimes(1);
	await expect(
		api.threads.getMainMessage(ctx, { ...thread, fields: 'ocr,unknown' }),
	).rejects.toThrow(/fields/);
	expect(fetch).toHaveBeenCalledTimes(1);
});
