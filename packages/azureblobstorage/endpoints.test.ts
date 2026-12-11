import { EventEmitter } from 'node:events';
import type { IncomingMessage } from 'node:http';
import https from 'node:https';
import { Readable } from 'node:stream';
import { gzipSync } from 'node:zlib';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { createAzureBlobStorageTokenResolver } from './auth';
import { azureblobstorageEndpoints as endpoints } from './endpoints';
import type { AzureBlobStorageContext } from './index';
import { azureblobstorage } from './index';

const token = 'mock-azure-storage-access-token';
const host = 'https://myaccount.blob.core.windows.net';
const directoryTenant = '11111111-1111-4111-8111-111111111111';
const ctx = {
	key: JSON.stringify({ accountName: 'myaccount', token }),
	options: {},
	db: {},
} as AzureBlobStorageContext;
const timestamp = 'Sun, 27 Sep 2009 18:41:57 GMT';
const etag = '"0x8CBFF45D8A29A19"';
const names = { container: 'mycontainer', blob: 'myblob' };
const containerXml = `<?xml version="1.0" encoding="utf-8"?><EnumerationResults ServiceEndpoint="${host}/"><Containers><Container><Name>mycontainer</Name><Properties><Last-Modified>${timestamp}</Last-Modified><Etag>${etag}</Etag></Properties></Container></Containers><NextMarker>next+segment</NextMarker></EnumerationResults>`;
const blobXml = `<?xml version="1.0" encoding="utf-8"?><EnumerationResults ServiceEndpoint="${host}/"><Blobs><Blob><Name>myblob</Name><Properties><Etag>${etag}</Etag><Content-Length>11</Content-Length><Content-Type>text/plain</Content-Type></Properties></Blob><BlobPrefix><Name>directory/</Name></BlobPrefix></Blobs><NextMarker /></EnumerationResults>`;
const tagXml =
	'<?xml version="1.0" encoding="utf-8"?><Tags><TagSet><Tag><Key>Content</Key><Value>image</Value></Tag><Tag><Key>access_token</Key><Value>hidden</Value></Tag></TagSet></Tags>';

function reply(
	method: string,
	route: string,
	response: Response,
	expectedHeaders: Record<string, string> = {},
) {
	const send = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(response);
	return () => {
		expect(send).toHaveBeenCalledTimes(1);
		const [url, init] = send.mock.calls[0] ?? [];
		expect(String(url)).toBe(host + route);
		expect(init?.method).toBe(method);
		const headers = new Headers(init?.headers);
		expect(headers.get('authorization')).toBe(`Bearer ${token}`);
		expect(headers.get('x-ms-version')).toBe('2024-08-04');
		for (const [key, value] of Object.entries(expectedHeaders))
			expect(headers.get(key)).toBe(value);
		const body = init?.body;
		send.mockRestore();
		return body;
	};
}

function replyRaw(
	route: string,
	response: Response,
	expectedHeaders: Record<string, string> = {},
) {
	const send = jest.spyOn(https, 'get').mockImplementation(((
		url: URL,
		init: https.RequestOptions,
		receive: (message: IncomingMessage) => void,
	) => {
		const stream = response.body
			? Readable.fromWeb(response.body as never)
			: Readable.from([]);
		receive(
			Object.assign(stream, {
				statusCode: response.status,
				headers: Object.fromEntries(response.headers),
			}) as IncomingMessage,
		);
		return new EventEmitter();
	}) as typeof https.get);
	return () => {
		expect(send).toHaveBeenCalledTimes(1);
		const [target, options] = send.mock.calls[0] as unknown as [
			URL,
			https.RequestOptions,
		];
		expect(String(target)).toBe(host + route);
		const headers = new Headers(options.headers as Record<string, string>);
		expect(headers.get('authorization')).toBe(`Bearer ${token}`);
		expect(headers.get('x-ms-version')).toBe('2024-08-04');
		for (const [name, value] of Object.entries(expectedHeaders))
			expect(headers.get(name)).toBe(value);
		send.mockRestore();
	};
}

it('reads storage account info through the normal API and reuses the Entra token', async () => {
	const client = createCorsair({
		plugins: [
			azureblobstorage({
				accountName: 'myaccount',
				directoryTenant,
				clientId: 'mock-client',
				clientSecret: 'mock-secret',
			}),
		],
	});
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ access_token: token, expires_in: 3600 }),
		)
		.mockResolvedValueOnce(
			new Response(null, {
				headers: {
					'x-ms-account-kind': 'StorageV2',
					'x-ms-sku-name': 'Standard_LRS',
				},
			}),
		)
		.mockResolvedValueOnce(
			new Response(null, {
				headers: {
					'x-ms-account-kind': 'StorageV2',
					'x-ms-sku-name': 'Standard_LRS',
				},
			}),
		);
	expect(await client.azureblobstorage.api.account.getInfo({})).toMatchObject({
		kind: 'StorageV2',
		sku: 'Standard_LRS',
	});
	expect(await client.azureblobstorage.api.account.getInfo({})).toMatchObject({
		status: 200,
	});
	expect(send.mock.calls.map(([url]) => String(url))).toEqual([
		`https://login.microsoftonline.com/${directoryTenant}/oauth2/v2.0/token`,
		host + '/?restype=account&comp=properties',
		host + '/?restype=account&comp=properties',
	]);
	expect(
		new URLSearchParams(String(send.mock.calls[0]?.[1]?.body)).get('scope'),
	).toBe('https://storage.azure.com/.default');
	expect(
		new Headers(send.mock.calls[1]?.[1]?.headers).get('authorization'),
	).toBe(`Bearer ${token}`);
});

it('sends stored credentials and uses the named tenant storage account', async () => {
	const db = createTestDatabase();
	await createIntegrationAndAccount(db.db, 'azureblobstorage', 'north');
	const corsair = createCorsair({
		plugins: [
			azureblobstorage({
				accountName: 'defaultaccount',
				directoryTenant,
				clientId: 'mock-default-id',
				clientSecret: 'mock-default-secret',
			}),
		],
		database: db.db,
		kek: '0123456789abcdef0123456789abcdef',
		multiTenancy: true,
	});
	try {
		const scoped = corsair.withTenant('north');
		const keys = scoped.azureblobstorage.keys;
		await keys.issue_new_dek();
		await keys.set_storage_account('myaccount');
		await keys.set_directory_tenant(directoryTenant);
		await keys.set_client_id('mock-north-id');
		await keys.set_client_secret('mock-north-secret');
		const send = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({ access_token: token, expires_in: 3600 }),
			)
			.mockResolvedValueOnce(
				new Response(null, { headers: { 'x-ms-account-kind': 'StorageV2' } }),
			);
		expect(await scoped.azureblobstorage.api.account.getInfo({})).toMatchObject(
			{ kind: 'StorageV2' },
		);
		expect(String(send.mock.calls[1]?.[0])).toBe(
			host + '/?restype=account&comp=properties',
		);
		expect(
			new URLSearchParams(String(send.mock.calls[0]?.[1]?.body)).get(
				'client_id',
			),
		).toBe('mock-north-id');
	} finally {
		db.cleanup();
	}
});

it('lists containers, preserves the XML continuation token, and fetches another page', async () => {
	let check = reply(
		'GET',
		'/?comp=list&maxresults=3',
		new Response(containerXml),
	);
	const first = await endpoints.containers.list(ctx, { maxResults: 3 });
	expect(first).toEqual({
		containers: [{ name: 'mycontainer', etag, lastModified: timestamp }],
		nextMarker: 'next+segment',
	});
	check();
	check = reply(
		'GET',
		'/?comp=list&marker=next%2Bsegment',
		new Response(
			'<EnumerationResults><Containers/><NextMarker/></EnumerationResults>',
		),
	);
	expect(
		await endpoints.containers.list(ctx, { marker: first.nextMarker }),
	).toEqual({ containers: [] });
	check();
});

it('creates, reads, updates, deletes and restores a container over the documented routes', async () => {
	const container = 'mycontainer';
	let check = reply(
		'PUT',
		'/mycontainer?restype=container',
		new Response(null, { status: 201, headers: { etag } }),
		{ 'x-ms-meta-docType': 'text' },
	);
	expect(
		await endpoints.containers.create(ctx, {
			container,
			metadata: { docType: 'text' },
		}),
	).toMatchObject({ status: 201, etag });
	check();
	check = reply(
		'HEAD',
		'/mycontainer?restype=container',
		new Response(null, { headers: { etag } }),
	);
	expect(
		await endpoints.containers.getProperties(ctx, { container }),
	).toMatchObject({ etag });
	check();
	check = reply(
		'HEAD',
		'/mycontainer?restype=container&comp=metadata',
		new Response(null, {
			headers: { 'x-ms-meta-author': 'hidden', 'x-ms-meta-secret': 'hidden' },
		}),
	);
	expect(
		await endpoints.containers.getMetadata(ctx, { container }),
	).toMatchObject({ metadataNames: ['author'] });
	check();
	check = reply(
		'PUT',
		'/mycontainer?restype=container&comp=metadata',
		new Response(null, { headers: { etag } }),
		{ 'x-ms-meta-docType': 'text' },
	);
	expect(
		await endpoints.containers.setMetadata(ctx, {
			container,
			metadata: { docType: 'text' },
		}),
	).toMatchObject({ status: 200, etag });
	check();
	check = reply(
		'DELETE',
		'/mycontainer?restype=container',
		new Response(null, { status: 202 }),
		{ 'if-unmodified-since': timestamp },
	);
	expect(
		await endpoints.containers.delete(ctx, {
			container,
			ifUnmodifiedSince: timestamp,
		}),
	).toMatchObject({ status: 202 });
	check();
	check = reply(
		'PUT',
		'/mycontainer?restype=container&comp=undelete',
		new Response(null, { status: 201 }),
		{
			'x-ms-deleted-container-name': container,
			'x-ms-deleted-container-version': '01D58C7B0DF23E00',
		},
	);
	expect(
		await endpoints.containers.restore(ctx, {
			container,
			deletedVersion: '01D58C7B0DF23E00',
		}),
	).toMatchObject({ status: 201 });
	check();
});

it('parses documented flat blob results and virtual directories', async () => {
	const check = reply(
		'GET',
		'/mycontainer?restype=container&comp=list&delimiter=%2F',
		new Response(blobXml),
	);
	expect(
		await endpoints.blobs.list(ctx, {
			container: names.container,
			delimiter: '/',
		}),
	).toEqual({
		blobs: [
			{ name: 'myblob', etag, contentLength: 11, contentType: 'text/plain' },
		],
		prefixes: ['directory/'],
	});
	check();
});

it('reads blob properties and range bytes while preserving virtual directory slashes', async () => {
	const input = { ...names, blob: 'docs/a b.txt' };
	let check = reply(
		'HEAD',
		'/mycontainer/docs/a%20b.txt',
		new Response(null, { headers: { etag, 'content-length': '11' } }),
	);
	expect(await endpoints.blobs.getProperties(ctx, input)).toMatchObject({
		etag,
		contentLength: 11,
	});
	check();
	const checkDownload = replyRaw(
		'/mycontainer/docs/a%20b.txt',
		new Response('Hello', {
			status: 206,
			headers: { etag, 'content-type': 'text/plain' },
		}),
		{ range: 'bytes=0-4', 'if-match': etag },
	);
	expect(
		await endpoints.blobs.download(ctx, {
			...input,
			range: 'bytes=0-4',
			ifMatch: etag,
		}),
	).toMatchObject({ status: 206, base64: 'SGVsbG8=' });
	checkDownload();
});

it('writes a block blob with the documented type, length and condition headers', async () => {
	const check = reply(
		'PUT',
		'/mycontainer/myblob',
		new Response(null, { status: 201, headers: { etag } }),
		{
			'content-type': 'text/plain',
			'content-length': '13',
			'x-ms-blob-type': 'BlockBlob',
			'if-none-match': '*',
		},
	);
	expect(
		await endpoints.blobs.upload(ctx, {
			...names,
			base64: 'SGVsbG8sIFdvcmxkIQ==',
			contentType: 'text/plain',
			ifNoneMatch: '*',
		}),
	).toMatchObject({ status: 201, etag });
	expect(Buffer.from(check() as Uint8Array).toString('utf8')).toBe(
		'Hello, World!',
	);
});

it('deletes, undeletes, snapshots and changes a blob tier using the documented action selectors', async () => {
	let check = reply(
		'DELETE',
		'/mycontainer/myblob',
		new Response(null, { status: 202 }),
		{ 'x-ms-delete-snapshots': 'include', 'if-match': etag },
	);
	expect(
		await endpoints.blobs.delete(ctx, {
			...names,
			deleteSnapshots: 'include',
			ifMatch: etag,
		}),
	).toMatchObject({ status: 202 });
	check();
	check = reply('PUT', '/mycontainer/myblob?comp=undelete', new Response(null));
	expect(await endpoints.blobs.undelete(ctx, names)).toMatchObject({
		status: 200,
	});
	check();
	check = reply(
		'PUT',
		'/mycontainer/myblob?comp=snapshot',
		new Response(null, {
			status: 201,
			headers: { 'x-ms-snapshot': '2021-01-01T00:00:00.0000000Z' },
		}),
	);
	expect(await endpoints.blobs.snapshot(ctx, names)).toMatchObject({
		snapshot: '2021-01-01T00:00:00.0000000Z',
	});
	check();
	check = reply('PUT', '/mycontainer/myblob?comp=tier', new Response(null), {
		'x-ms-access-tier': 'Cool',
	});
	expect(
		await endpoints.blobs.setTier(ctx, { ...names, tier: 'Cool' }),
	).toMatchObject({ status: 200 });
	check();
});

it('reads and replaces tags with the documented XML payload and masks sensitive tag values', async () => {
	let check = reply(
		'GET',
		'/mycontainer/myblob?comp=tags',
		new Response(tagXml),
	);
	expect(await endpoints.blobs.getTags(ctx, names)).toEqual({
		tags: [{ key: 'Content', value: 'image' }],
	});
	check();
	check = reply(
		'PUT',
		'/mycontainer/myblob?comp=tags',
		new Response(null, { status: 204 }),
		{ 'content-type': 'application/xml' },
	);
	expect(
		await endpoints.blobs.setTags(ctx, {
			...names,
			tags: [{ key: 'Content', value: 'image' }],
		}),
	).toMatchObject({ status: 204 });
	expect(check()).toBe(
		'<?xml version="1.0" encoding="utf-8"?><Tags><TagSet><Tag><Key>Content</Key><Value>image</Value></Tag></TagSet></Tags>',
	);
});

it.each(['', ' '])(
	'preserves the Azure error reason when regular and secret metadata are %p',
	async (value) => {
		const error =
			'<Error><Code>ConditionNotMet</Code><Message>The condition specified using HTTP conditional header(s) is not met.</Message></Error>';
		const check = reply(
			'PUT',
			'/mycontainer/myblob?comp=metadata',
			new Response(error, { status: 412 }),
			{ 'if-match': etag },
		);
		await expect(
			endpoints.blobs.setMetadata(ctx, {
				...names,
				ifMatch: etag,
				metadata: { secret: value, docType: value },
			}),
		).rejects.toMatchObject({
			status: 412,
			message:
				'Azure Blob Storage 412: The condition specified using HTTP conditional header(s) is not met. (ConditionNotMet)',
		});
		check();
	},
);

it('refuses unknown request fields and a dot segment before sending', async () => {
	const send = jest.spyOn(globalThis, 'fetch');
	await expect(
		endpoints.blobs.getProperties(ctx, { ...names, blob: '../myblob' }),
	).rejects.toThrow('dot segments');
	await expect(
		endpoints.containers.create(ctx, {
			container: names.container,
			public: true,
		} as never),
	).rejects.toThrow('Unknown field');
	expect(send).not.toHaveBeenCalled();
});

it('withholds large downloads and keeps the retry hint when a 429 exceeds the wait budget', async () => {
	const checkDownload = replyRaw(
		'/mycontainer/myblob',
		new Response('x', { headers: { 'content-length': '30000000' } }),
	);
	await expect(endpoints.blobs.download(ctx, names)).rejects.toThrow(
		'response exceeds the 26214400 byte limit',
	);
	checkDownload();
	const check = reply(
		'HEAD',
		'/mycontainer/myblob',
		new Response(
			'<Error><Code>ServerBusy</Code><Message>The server is busy.</Message></Error>',
			{ status: 429, headers: { 'Retry-After': '61' } },
		),
	);
	await expect(endpoints.blobs.getProperties(ctx, names)).rejects.toMatchObject(
		{ status: 429, retryAfter: 61000 },
	);
	check();
});

it('returns the stored gzip bytes and their matching content length', async () => {
	const bytes = gzipSync('Hello');
	const check = replyRaw(
		'/mycontainer/myblob',
		new Response(bytes, {
			headers: {
				'content-encoding': 'gzip',
				'content-length': String(bytes.length),
			},
		}),
	);
	expect(await endpoints.blobs.download(ctx, names)).toMatchObject({
		contentLength: bytes.length,
		base64: bytes.toString('base64'),
	});
	check();
});

it('rejects an oversized upload before decoding the base64 buffer', async () => {
	const file = 'AAAA'.repeat(Math.ceil((25 * 1024 * 1024 + 1) / 3));
	const send = jest.spyOn(globalThis, 'fetch');
	const decode = jest.spyOn(Buffer, 'from');
	await expect(
		endpoints.blobs.upload(ctx, { ...names, base64: file }),
	).rejects.toThrow('upload exceeds the 25 MiB limit');
	expect(decode.mock.calls.some(([input]) => input === file)).toBe(false);
	expect(send).not.toHaveBeenCalled();
});

it('prefers stored default credentials and falls back when the key manager is empty', async () => {
	const options = {
		accountName: 'myaccount',
		directoryTenant,
		clientId: 'option-id',
		clientSecret: 'option-secret',
	};
	const resolve = createAzureBlobStorageTokenResolver();
	const keys = {
		get_storage_account: async () => 'storedaccount',
		get_directory_tenant: async () => directoryTenant,
		get_client_id: async () => 'stored-id',
		get_client_secret: async () => 'stored-secret',
	};
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () =>
			Response.json({ access_token: token, expires_in: 3600 }),
		);
	await resolve('default', options, keys);
	expect(
		new URLSearchParams(String(send.mock.calls[0]?.[1]?.body)).get('client_id'),
	).toBe('stored-id');
	const missing = async () => null;
	await resolve('default', options, {
		get_storage_account: missing,
		get_directory_tenant: missing,
		get_client_id: missing,
		get_client_secret: missing,
	});
	expect(
		new URLSearchParams(String(send.mock.calls[1]?.[1]?.body)).get('client_id'),
	).toBe('option-id');
});

it('uses factory account and directory values with stored credentials', async () => {
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ access_token: token, expires_in: 3600 }),
		);
	const resolved = await createAzureBlobStorageTokenResolver()(
		'north',
		{ accountName: 'myaccount', directoryTenant },
		{
			get_storage_account: async () => null,
			get_directory_tenant: async () => null,
			get_client_id: async () => 'stored-id',
			get_client_secret: async () => 'stored-secret',
		},
	);
	expect(JSON.parse(resolved)).toEqual({ accountName: 'myaccount', token });
	expect(String(send.mock.calls[0]?.[0])).toBe(
		`https://login.microsoftonline.com/${directoryTenant}/oauth2/v2.0/token`,
	);
	const form = new URLSearchParams(String(send.mock.calls[0]?.[1]?.body));
	expect(form.get('client_id')).toBe('stored-id');
	expect(form.get('client_secret')).toBe('stored-secret');
});
