import { flatfileEndpointsNested as api } from './endpoints/catalog';
import type { FlatfileContext, FlatfileKeyBuilderContext } from './index';
import { flatfile } from './index';

const base = 'https://api.x.flatfile.com/v1';
const tenantToken = 'mock-flatfile-secret';
const environmentId = 'us_env_YOUR_ID';
const spaceId = 'us_sp_YOUR_ID';
const sheetId = 'us_sh_YOUR_ID';
const context = {
	key: tenantToken,
	options: {},
	$getAccountId: async () => 'mock-account',
} as FlatfileContext;

function reply(body: unknown, status = 200) {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(body, { status }));
}

test('lists records by page with the vendor-required header and bearer auth', async () => {
	const fetcher = reply({
		data: {
			records: [
				{ id: 'us_rc_YOUR_ID', values: { firstName: { value: 'John' } } },
			],
		},
	});
	await expect(
		api.records.list(context, { sheetId, pageSize: 10, pageNumber: 2 }),
	).resolves.toMatchObject({
		data: {
			records: [{ id: 'us_rc_YOUR_ID' }],
		},
	});
	expect(fetcher).toHaveBeenCalledWith(
		base + '/sheets/us_sh_YOUR_ID/records?pageSize=10&pageNumber=2',
		expect.objectContaining({ method: 'GET' }),
	);
	const headers = new Headers(fetcher.mock.calls[0]?.[1]?.headers);
	expect(headers.get('authorization')).toBe('Bearer ' + tenantToken);
	expect(headers.get('x-disable-hooks')).toBe('true');
});

test('inserts the SDK’s bare record array and refuses an empty insert', async () => {
	const fetcher = reply({
		data: {
			success: true,
			records: [{ id: 'us_rc_YOUR_ID', values: { token: { value: 'blue' } } }],
		},
	});
	const body = [{ token: { value: 'blue' } }];
	await expect(api.records.insert(context, { sheetId, body })).resolves.toEqual(
		{
			data: {
				success: true,
				records: [
					{ id: 'us_rc_YOUR_ID', values: { token: { value: 'blue' } } },
				],
			},
		},
	);
	expect(fetcher).toHaveBeenCalledWith(
		base + '/sheets/us_sh_YOUR_ID/records',
		expect.objectContaining({ method: 'POST', body: JSON.stringify(body) }),
	);
	await expect(
		api.records.insert(context, { sheetId, body: [] }),
	).rejects.toThrow(/body/);
});

test('deletes only the specified record IDs', async () => {
	const fetcher = reply({ data: { success: true } });
	await api.records.deleteMany(context, {
		sheetId,
		ids: 'us_rc_FIRST,us_rc_SECOND',
	});
	expect(fetcher).toHaveBeenCalledWith(
		base + '/sheets/us_sh_YOUR_ID/records?ids=us_rc_FIRST%2Cus_rc_SECOND',
		expect.objectContaining({ method: 'DELETE' }),
	);
	await expect(
		api.records.deleteMany(context, { sheetId, ids: '' }),
	).rejects.toThrow(/ids/);
});

test('uploads the file, scope and mode as multipart parts', async () => {
	const fetcher = reply({
		data: { id: 'us_fi_YOUR_ID', name: 'customers.csv' },
	});
	await expect(
		api.files.upload(context, {
			environmentId,
			spaceId,
			mode: 'import',
			file: {
				base64: 'Zmlyc3ROYW1lCkpvaG4K',
				filename: 'customers.csv',
				contentType: 'text/csv',
			},
		}),
	).resolves.toMatchObject({ data: { id: 'us_fi_YOUR_ID' } });
	const call = fetcher.mock.calls[0];
	expect(call?.[0]).toBe(base + '/files');
	expect(call?.[1]?.method).toBe('POST');
	const form = call?.[1]?.body as FormData;
	expect(form.get('environmentId')).toBe(environmentId);
	expect(form.get('spaceId')).toBe(spaceId);
	expect(form.get('mode')).toBe('import');
	const part = form.get('file');
	expect(part).toBeInstanceOf(File);
	expect((part as File).name).toBe('customers.csv');
	expect(await (part as File).text()).toBe('firstName\nJohn\n');
});

test('downloads original bytes without exposing a signed URL', async () => {
	const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response('firstName\nJohn\n', {
			headers: { 'content-type': 'text/csv' },
		}),
	);
	const result = await api.files.download(context, { fileId: 'us_fi_YOUR_ID' });
	expect(fetcher).toHaveBeenCalledWith(
		base + '/files/us_fi_YOUR_ID/download',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(result).toMatchObject({ contentType: 'text/csv' });
});

test.each(['', ' ', '-'])(
	'preserves a validation reason with a %j name',
	async (name) => {
		reply(
			{ errors: [{ message: 'Invalid environment', key: 'environmentId' }] },
			400,
		);
		await expect(
			api.spaces.create(context, { environmentId, name }),
		).rejects.toThrow('Flatfile 400: Invalid environment (environmentId)');
	},
);

test('removes a Space access token and signed data URLs', async () => {
	reply({
		data: {
			id: spaceId,
			name: 'My Space',
			accessToken: 'mock-space-token',
			dataUrl: 'https://download.invalid/?token=mock-signed-data',
		},
	});
	await expect(api.spaces.get(context, { spaceId })).resolves.toEqual({
		data: { id: spaceId, name: 'My Space' },
	});
});

test('redacts credential-shaped keys in Space metadata', async () => {
	reply({
		data: {
			id: spaceId,
			metadata: {
				id: 'fixture',
				values: { token: 'mock-meta-secret', status: 'ready' },
			},
		},
	});
	await expect(api.spaces.get(context, { spaceId })).resolves.toEqual({
		data: {
			id: spaceId,
			metadata: { id: 'fixture', values: { status: 'ready' } },
		},
	});
});

test.each([
	['default', null, 'https://api.ca0.flatfile.com/v1'],
	[
		'named-eu',
		'https://api.eu0.flatfile.com',
		'https://api.eu0.flatfile.com/v1',
	],
])(
	'uses the connection origin selected for %s',
	async (tenantId, storedOrigin, origin) => {
		const plugin = flatfile({
			key: tenantToken,
			apiOrigin: 'https://api.ca0.flatfile.com',
		});
		const keys = {
			get_api_key: async () =>
				tenantId === 'default' ? null : 'stored-flatfile-token',
			get_api_origin: async () => storedOrigin,
		} as FlatfileContext['keys'];
		const keyBuilder = plugin.keyBuilder as
			| ((
					ctx: FlatfileKeyBuilderContext,
					source: 'endpoint',
			  ) => Promise<string>)
			| undefined;
		const key = await keyBuilder?.(
			{ authType: 'api_key', tenantId, keys } as FlatfileKeyBuilderContext,
			'endpoint',
		);
		const fetcher = reply({ data: [] });
		await api.environments.list(
			{
				...context,
				tenantId,
				key: key ?? '',
				options: plugin.options ?? {},
				keys,
			},
			{},
		);
		expect(fetcher.mock.calls[0]?.[0]).toBe(origin + '/environments');
		expect(
			new Headers(fetcher.mock.calls[0]?.[1]?.headers).get('authorization'),
		).toBe(
			'Bearer ' +
				(tenantId === 'default' ? tenantToken : 'stored-flatfile-token'),
		);
	},
);

test('rejects an empty record update and preserves the array wire shape', async () => {
	const fetcher = reply({ data: [] });
	await expect(
		api.records.update(context, { sheetId: 'us_sh_YOUR_ID', body: [] }),
	).rejects.toThrow();
	expect(fetcher).not.toHaveBeenCalled();
	await api.records.update(context, {
		sheetId: 'us_sh_YOUR_ID',
		body: [{ id: 'us_rc_YOUR_ID', values: { status: { value: 'reviewed' } } }],
	});
	expect(JSON.parse(String(fetcher.mock.calls[0]?.[1]?.body))).toEqual([
		{ id: 'us_rc_YOUR_ID', values: { status: { value: 'reviewed' } } },
	]);
});

test('keeps ordinary cells when a column is named token and masks signed URLs in arrays', async () => {
	reply({
		data: {
			records: [
				{
					id: 'us_rc_YOUR_ID',
					values: {
						token: { value: 'blue' },
						urls: {
							value: [
								'https://files.example/?token=private',
								'https://example.com/public',
							],
						},
					},
				},
			],
		},
	});
	await expect(
		api.records.list(context, { sheetId: 'us_sh_YOUR_ID' }),
	).resolves.toMatchObject({
		data: {
			records: [
				{
					values: {
						token: { value: 'blue' },
						urls: { value: ['[REDACTED]', 'https://example.com/public'] },
					},
				},
			],
		},
	});
});

test('preserves linked-record columns while filtering credentials from cell metadata', async () => {
	reply({
		data: {
			success: true,
			records: [
				{
					id: 'us_rc_PARENT',
					values: {
						relation: {
							value: 'us_rc_CHILD',
							links: [
								{
									id: 'us_rc_CHILD',
									values: { password: { value: 'column value' } },
								},
							],
							metadata: {
								links: [
									{ id: 'fixture', values: { password: 'mock-meta-secret' } },
								],
							},
						},
					},
				},
			],
		},
	});
	const output = await api.records.list(context, {
		sheetId,
		includeLinks: true,
	});
	expect(output).toMatchObject({
		data: {
			records: [
				{
					values: {
						relation: {
							links: [
								{
									id: 'us_rc_CHILD',
									values: { password: { value: 'column value' } },
								},
							],
							metadata: { links: [{ id: 'fixture', values: {} }] },
						},
					},
				},
			],
		},
	});
	expect(JSON.stringify(output)).not.toContain('mock-meta-secret');
});

test('downloads an HTML file declared as binary content', async () => {
	const html = '<!doctype html><p>Template</p>';
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(html, {
			status: 200,
			headers: { 'Content-Type': 'application/octet-stream' },
		}),
	);
	await expect(
		api.files.download(context, { fileId: 'us_fi_YOUR_ID' }),
	).resolves.toMatchObject({
		byteLength: Buffer.byteLength(html),
		contentType: 'application/octet-stream',
	});
});
