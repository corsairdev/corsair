import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import type { EgnyteContext } from './index';
import { createEgnyteOperation, egnyte, getEgnyteOAuthConfig } from './index';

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
	const plugin = egnyte({ domain: 'different-org', authType: 'oauth_2' });
	const oauth = await getEgnyteOAuthConfig(keys);
	expect(oauth).toMatchObject({
		authUrl: 'https://apidemo.egnyte.com/puboauth/token',
		tokenUrl: 'https://apidemo.egnyte.com/puboauth/token',
		scopes: expect.arrayContaining(['Egnyte.filesystem']),
	});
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

it('keeps CSV audit reports as text and JSON audit reports as objects', async () => {
	const csv = 'Username,Event,IP Address,Access,Time\n';
	const json = { events: [] };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(csv, { headers: { 'Content-Type': 'text/csv' } }),
		)
		.mockResolvedValueOnce(Response.json(json))
		.mockResolvedValueOnce(
			new Response('Service unavailable', {
				headers: { 'Content-Type': 'text/plain' },
			}),
		);
	const get = createEgnyteOperation('audit.get');
	await expect(get(ctx, { type: 'logins', id: 'report-id' })).resolves.toBe(
		csv,
	);
	await expect(get(ctx, { type: 'logins', id: 'report-id' })).resolves.toEqual(
		json,
	);
	await expect(get(ctx, { type: 'logins', id: 'report-id' })).rejects.toThrow();
	expect(fetch).toHaveBeenCalledWith(
		'https://apidemo.egnyte.com/pubapi/v1/audit/logins/report-id',
		expect.objectContaining({ method: 'GET' }),
	);
});

it('preserves the upload ID from a raw chunk response and sends raw bytes', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		new Response(null, {
			status: 202,
			headers: {
				'X-Egnyte-Upload-Id': 'upload-fixture',
				'X-Egnyte-Chunk-Sha512-Checksum': '1e5ffbbbf6ed',
			},
		}),
	);
	const file = new Blob([new Uint8Array([11, 22])], {
		type: 'application/octet-stream',
	});
	const result = await createEgnyteOperation('files.uploadChunk')(ctx, {
		path: 'Shared/test.txt',
		chunkNumber: 1,
		chunkChecksum: '1e5ffbbbf6ed',
		file,
	});
	expect(result).toMatchObject({
		uploadId: 'upload-fixture',
		chunkChecksum: '1e5ffbbbf6ed',
	});
	expect(fetch).toHaveBeenCalledWith(
		'https://apidemo.egnyte.com/pubapi/v1/fs-content-chunked/Shared/test.txt',
		expect.objectContaining({ method: 'POST' }),
	);
	const request = fetch.mock.calls[0]?.[1];
	expect(new Headers(request?.headers).get('content-type')).toBe(
		'application/octet-stream',
	);
	expect(await (request?.body as Blob).arrayBuffer()).toEqual(
		await file.arrayBuffer(),
	);
});

it('sends the documented metadata map as the request body for files and folders', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => new Response(null, { status: 204 }));
	const metadata = { 'string-key': 'Marketing Campaign', 'int-key': 42 };
	await createEgnyteOperation('files.fileMetadata.replace')(ctx, {
		id: 'file-id',
		namespaceName: 'my-namespace',
		metadata,
	});
	await createEgnyteOperation('files.folderMetadata.replace')(ctx, {
		id: 'folder-id',
		namespaceName: 'my-namespace',
		metadata,
	});
	expect(fetch).toHaveBeenNthCalledWith(
		1,
		'https://apidemo.egnyte.com/pubapi/v1/fs/ids/file/file-id/properties/my-namespace',
		expect.objectContaining({
			method: 'PUT',
			body: '{"string-key":"Marketing Campaign","int-key":42}',
		}),
	);
	expect(fetch).toHaveBeenNthCalledWith(
		2,
		'https://apidemo.egnyte.com/pubapi/v1/fs/ids/folder/folder-id/properties/my-namespace',
		expect.objectContaining({
			method: 'PUT',
			body: '{"string-key":"Marketing Campaign","int-key":42}',
		}),
	);
});

it('accepts a bodyless webhook update', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(new Response(null, { status: 200 }));
	const result = await createEgnyteOperation('webhooks.replace')(ctx, {
		webhookId: 'fixture-id',
		url: 'https://example.com/webhook',
	});
	expect(result).toEqual({ success: true });
	expect(fetch).toHaveBeenCalledWith(
		'https://apidemo.egnyte.com/pubapi/v1/webhooks/fixture-id',
		expect.objectContaining({ method: 'PUT' }),
	);
});

it('cancels a declared oversized download before buffering the file', async () => {
	const response = new Response(new Uint8Array([1, 2, 3]), {
		headers: {
			'Content-Type': 'application/octet-stream',
			'Content-Length': '104857600',
		},
	});
	if (!response.body)
		throw new Error('The file fixture must have a response body');
	const cancel = jest.spyOn(response.body, 'cancel');
	const read = jest.spyOn(response.body, 'getReader');
	jest.spyOn(globalThis, 'fetch').mockResolvedValue(response);
	await expect(
		createEgnyteOperation('files.download')(ctx, { path: 'Shared/report.bin' }),
	).resolves.toMatchObject({
		contentType: 'application/octet-stream',
		byteLength: 104857600,
		contentOmitted: 'over_limit',
	});
	expect(cancel).toHaveBeenCalledTimes(1);
	expect(read).not.toHaveBeenCalled();
});

it('forwards a batch webhook hook and protects irreversible project field data removal', () => {
	const hook = { after: async () => undefined };
	const plugin = egnyte({ webhookHooks: { eventDelivery: hook } });
	expect(plugin.webhookHooks?.eventDelivery).toBe(hook);
	expect(
		plugin.endpointMeta?.['properties.projectTagCustomFieldsData.update'],
	).toMatchObject({
		riskLevel: 'destructive',
		irreversible: true,
	});
});

it('requires approval for either namespace value removal route', () => {
	const plugin = egnyte();
	for (const id of [
		'properties.namespaceKeysData.delete',
		'properties.namespaceKeysData.deleteMany',
	] as const) {
		expect(plugin.endpointMeta?.[id]).toMatchObject({
			riskLevel: 'destructive',
			irreversible: true,
		});
	}
});

it('rejects a missing first upload ID and a non-object chunk response', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 202 }))
		.mockResolvedValueOnce(Response.json([]));
	const upload = createEgnyteOperation('files.uploadChunkById');
	const params = {
		id: '4abfdc36-2a1b-44b4-8792-01bf43c0d0f9',
		file: new Blob(['upload']),
		chunkChecksum: '1e5ffbbbf6ed',
	};
	await expect(upload(ctx, { ...params, chunkNumber: 1 })).rejects.toThrow(
		/upload ID/,
	);
	await expect(
		upload(ctx, { ...params, chunkNumber: 2, uploadId: '5b540209' }),
	).rejects.toThrow(/object or an empty/);
});

it('keeps a received server error status when reading its body fails', async () => {
	const response = new Response(
		new ReadableStream({
			start(controller) {
				controller.error(new Error('Disconnected'));
			},
		}),
		{ status: 503, headers: { 'Retry-After': '2' } },
	);
	jest.spyOn(globalThis, 'fetch').mockResolvedValue(response);
	await expect(
		createEgnyteOperation('files.download')(ctx, { path: 'Shared/report.bin' }),
	).rejects.toMatchObject({ status: 503, retryAfter: 2000 });
});

it('rejects oversized HTML and requires an explicit media type for an empty download', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(null, {
				headers: { 'Content-Type': 'text/html', 'Content-Length': '104857600' },
			}),
		)
		.mockResolvedValueOnce(new Response(null))
		.mockResolvedValueOnce(
			new Response(null, {
				headers: { 'Content-Type': 'application/octet-stream' },
			}),
		);
	const download = createEgnyteOperation('files.download');
	await expect(download(ctx, { path: 'Shared/report.bin' })).rejects.toThrow(
		/HTML/,
	);
	await expect(download(ctx, { path: 'Shared/report.bin' })).rejects.toThrow(
		/without a file/,
	);
	await expect(
		download(ctx, { path: 'Shared/report.bin' }),
	).resolves.toMatchObject({ byteLength: 0 });
});

it('requires an explicit domain before using a configured access token', async () => {
	const plugin = egnyte({ key: 'test-option-token' });
	if (!plugin.keyBuilder) throw new Error('Egnyte key builder is unavailable');
	await expect(
		plugin.keyBuilder(
			{
				authType: 'api_key',
				tenantId: 'default',
				options: plugin.options,
				keys: { get_domain: async () => 'apidemo' },
			} as unknown as Parameters<typeof plugin.keyBuilder>[0],
			'endpoint',
		),
	).rejects.toThrow(/Set domain/);
});

it('checks the file prefix when an untyped download exceeds the stream limit', async () => {
	const block = new Uint8Array(1024 * 1024);
	const makeStream = (prefix: string) => {
		let count = 0;
		return new ReadableStream({
			pull(controller) {
				if (count++ === 0) controller.enqueue(new TextEncoder().encode(prefix));
				else if (count <= 53) controller.enqueue(block);
				else controller.close();
			},
		});
	};
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(makeStream('<html>')))
		.mockResolvedValueOnce(new Response(makeStream('Binary')));
	const get = createEgnyteOperation('files.download');
	await expect(get(ctx, { path: 'Shared/report.bin' })).rejects.toThrow(/HTML/);
	const result = await get(ctx, { path: 'Shared/report.bin' });
	expect(result).toMatchObject({
		contentOmitted: 'over_limit',
		bytesRead: expect.any(Number),
	});
	expect(result).not.toHaveProperty('byteLength');
});
