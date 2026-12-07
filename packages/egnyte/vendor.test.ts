import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import type { EgnyteContext } from './index';
import { createEgnyteOperation, egnyte } from './index';

const ctx = {
	key: 'bound-access-token',
	options: { domain: 'apidemo' },
	$getAccountId: async () => 'fixture-account',
} as EgnyteContext;

afterEach(() => jest.restoreAllMocks());

it('advances the documented offset and leaves folder path separators intact', async () => {
	const folder = {
		name: 'MyFolder',
		path: '/Shared/MyDocuments/MyFolder',
		folder_id: 'd7d56ebc-ce31-4ba8-a6b3-292ffb43f215',
		total_count: 2,
		is_folder: true,
	};
	const first = {
		...folder,
		count: 1,
		offset: 0,
		folders: [
			{ name: 'subfolder1', folder_id: 'fc8cf940-1097-491e-bb9d-b55b5797331c' },
		],
		files: [],
	};
	const second = {
		...folder,
		count: 1,
		offset: 1,
		folders: [],
		files: [{ name: 'info.pdf', size: 238428 }],
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(second));
	const listFolder = createEgnyteOperation('files.get');
	const page = await listFolder(ctx, {
		path: 'Shared/MyDocuments/MyFolder',
		list_content: true,
		count: 1,
		offset: 0,
	});
	expect(page).toEqual(first);
	await expect(
		listFolder(ctx, {
			path: 'Shared/MyDocuments/MyFolder',
			list_content: true,
			count: 1,
			offset: first.count + first.offset,
		}),
	).resolves.toEqual(second);
	expect(fetch).toHaveBeenNthCalledWith(
		1,
		'https://apidemo.egnyte.com/pubapi/v1/fs/Shared/MyDocuments/MyFolder?list_content=true&count=1&offset=0',
		expect.objectContaining({ method: 'GET', body: undefined }),
	);
	expect(fetch).toHaveBeenNthCalledWith(
		2,
		'https://apidemo.egnyte.com/pubapi/v1/fs/Shared/MyDocuments/MyFolder?list_content=true&count=1&offset=1',
		expect.objectContaining({ method: 'GET', body: undefined }),
	);
});

it('maps the documented webhook URL error and preserves the provider reason', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json(
			{
				code: 'hook_invalid_url',
				message: 'ENOTFOUND notexistingdomainname.com',
			},
			{ status: 400 },
		),
	);
	const result = await createEgnyteOperation('webhooks.create')(ctx, {
		url: 'https://example.com/webhook',
	}).catch((error: unknown) => error);
	expect(fetch).toHaveBeenCalledWith(
		'https://apidemo.egnyte.com/pubapi/v1/webhooks',
		expect.objectContaining({
			method: 'POST',
			body: '{"url":"https://example.com/webhook"}',
		}),
	);
	expect(result).toBeInstanceOf(ApiError);
	expect(result).toMatchObject({
		status: 400,
		message: expect.stringContaining('ENOTFOUND notexistingdomainname.com'),
	});
	expect(errorHandlers.BAD_REQUEST_ERROR.match(result as Error)).toBe(true);
});

it('creates a folder with the documented action and returns its metadata', async () => {
	const body = {
		path: '/Shared/test',
		folder_id: '4abfdc36-2a1b-44b4-8792-01bf43c0d0f9',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(body, { status: 201 }));
	await expect(
		createEgnyteOperation('files.perform')(ctx, {
			path: 'Shared/test',
			action: 'add_folder',
		}),
	).resolves.toEqual(body);
	expect(fetch).toHaveBeenCalledWith(
		'https://apidemo.egnyte.com/pubapi/v1/fs/Shared/test',
		expect.objectContaining({
			method: 'POST',
			body: '{"action":"add_folder"}',
		}),
	);
});

it('deletes a file or folder at the encoded path and preserves the parent path', async () => {
	const body = { parent_folder_path: '/Shared/test' };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(body));
	await expect(
		createEgnyteOperation('files.delete')(ctx, {
			path: 'Shared/test/$file.txt',
		}),
	).resolves.toEqual(body);
	expect(fetch).toHaveBeenCalledWith(
		'https://apidemo.egnyte.com/pubapi/v1/fs/Shared/test/%24file.txt',
		expect.objectContaining({ method: 'DELETE', body: undefined }),
	);
});

it('authenticates the user-info read with the account-resolved Bearer token', async () => {
	const body = {
		id: 123,
		first_name: 'Test',
		last_name: 'User',
		username: 'test',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(body));
	await expect(
		createEgnyteOperation('users.getCurrent')(ctx, {}),
	).resolves.toEqual(body);
	expect(fetch).toHaveBeenCalledWith(
		'https://apidemo.egnyte.com/pubapi/v1/userinfo',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(
		new Headers(fetch.mock.calls[0]?.[1]?.headers).get('authorization'),
	).toBe('Bearer bound-access-token');
});

it('refreshes OAuth on the configured Egnyte domain and saves the rotated token', async () => {
	const keys = {
		get_domain: async () => 'apidemo',
		get_integration_credentials: async () => ({
			client_id: 'fixture-client',
			client_secret: 'fixture-secret',
		}),
		get_access_token: async () => 'expired-token',
		get_refresh_token: async () => 'fixture-refresh',
		get_expires_at: async () => '1',
		set_access_token: jest.fn().mockResolvedValue(undefined),
		set_expires_at: jest.fn().mockResolvedValue(undefined),
		set_refresh_token: jest.fn().mockResolvedValue(undefined),
		set_scope: jest.fn().mockResolvedValue(undefined),
	};
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json({
			access_token: 'fresh-access',
			refresh_token: 'rotated-refresh',
			token_type: 'bearer',
			expires_in: 2592000,
		}),
	);
	const plugin = egnyte({ domain: 'apidemo', authType: 'oauth_2' });
	expect(plugin.oauthConfig?.scopes).toContain('Egnyte.filesystem');
	if (!plugin.keyBuilder)
		throw new Error('Egnyte OAuth key builder is unavailable');
	await expect(
		plugin.keyBuilder(
			{
				keys,
				options: plugin.options,
				tenantId: 'fixture',
				authType: 'oauth_2',
			} as unknown as Parameters<typeof plugin.keyBuilder>[0],
			'endpoint',
		),
	).resolves.toBe('fresh-access');
	expect(String(fetch.mock.calls[0]?.[0])).toBe(
		'https://apidemo.egnyte.com/puboauth/token',
	);
	expect(fetch.mock.calls[0]?.[1]?.method).toBe('POST');
	expect(
		Object.fromEntries(
			new URLSearchParams(String(fetch.mock.calls[0]?.[1]?.body)),
		),
	).toEqual({
		grant_type: 'refresh_token',
		client_id: 'fixture-client',
		client_secret: 'fixture-secret',
		refresh_token: 'fixture-refresh',
	});
	expect(keys.set_refresh_token).toHaveBeenCalledWith('rotated-refresh');
});
