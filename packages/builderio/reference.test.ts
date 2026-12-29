import { builderioEndpointsNested as api } from './endpoints/catalog';
import type { BuilderioContext, BuilderioKeyBuilderContext } from './index';
import { builderio } from './index';

const publicKey = 'builder-public-mock';
const privateKey = 'builder-private-mock';
const context = {
	key: JSON.stringify({ publicKey, privateKey }),
	options: {},
	$getAccountId: async () => 'builder-space',
} as BuilderioContext;
const entryId = 'ca7397dfdcd93';

function reply(body: unknown, status = 200) {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(body, { status }));
}

test('pages and filters Content API results with the public key', async () => {
	const fetcher = reply({
		results: [{ id: entryId, name: 'My content name' }],
	});
	await expect(
		api.entries.list(context, {
			model: 'page',
			limit: 10,
			offset: 10,
			query: { data: { url: '/about' } },
			noTargeting: true,
		}),
	).resolves.toMatchObject({ results: [{ id: entryId }] });
	const call = fetcher.mock.calls[0];
	const url = new URL(String(call?.[0]));
	expect(url.origin + url.pathname).toBe(
		'https://cdn.builder.io/api/v3/content/page',
	);
	expect(Object.fromEntries(url.searchParams)).toEqual({
		apiKey: publicKey,
		limit: '10',
		offset: '10',
		'query.data.url': '/about',
		noTargeting: 'true',
	});
	expect(new Headers(call?.[1]?.headers).has('authorization')).toBe(false);
});

test('patches only the named entry with private auth and triggerWebhooks off', async () => {
	const result = { name: 'Hi!', id: entryId, data: { field: 'newValue' } };
	const fetcher = reply(result);
	await expect(
		api.entries.update(context, {
			model: 'page',
			entryId,
			data: { field: 'newValue' },
			triggerWebhooks: false,
		}),
	).resolves.toEqual(result);
	expect(fetcher).toHaveBeenCalledWith(
		'https://builder.io/api/v1/write/page/ca7397dfdcd93?triggerWebhooks=false',
		expect.objectContaining({
			method: 'PATCH',
			body: '{"data":{"field":"newValue"}}',
		}),
	);
	expect(
		new Headers(fetcher.mock.calls[0]?.[1]?.headers).get('authorization'),
	).toBe('Bearer ' + privateKey);
});

test('deletes an entry by its model and ID', async () => {
	const fetcher = reply({ message: 'Success' });
	await expect(
		api.entries.delete(context, { model: 'page', entryId }),
	).resolves.toEqual({ message: 'Success' });
	expect(fetcher).toHaveBeenCalledWith(
		'https://builder.io/api/v1/write/page/ca7397dfdcd93',
		expect.objectContaining({ method: 'DELETE', body: undefined }),
	);
});

test.each(['', ' ', '-'])(
	'preserves the provider reason when name is %j',
	async (name) => {
		reply({ message: 'The request body is invalid' }, 400);
		await expect(
			api.entries.create(context, { model: 'page', name }),
		).rejects.toThrow('Builderio 400: The request body is invalid');
	},
);

test('uses the caller file bytes and content type without sending multipart', async () => {
	const fetcher = reply({
		url: 'https://cdn.builder.io/api/v1/image/assets%2Fspace%2Flogo',
	});
	await expect(
		api.assets.upload(context, {
			name: 'logo.png',
			file: {
				base64: 'aGVsbG8=',
				filename: 'logo.png',
				contentType: 'image/png',
			},
		}),
	).resolves.toHaveProperty('url');
	const call = fetcher.mock.calls[0];
	expect(call?.[0]).toBe('https://builder.io/api/v1/upload?name=logo.png');
	expect(call?.[1]?.method).toBe('POST');
	expect(new Headers(call?.[1]?.headers).get('content-type')).toBe('image/png');
	expect(await (call?.[1]?.body as Blob).text()).toBe('hello');
});

test('sends URL-based uploads as a query with no body', async () => {
	const fetcher = reply({ id: 'logo' });
	await expect(
		api.assets.upload(context, { url: 'https://example.com/logo.png' }),
	).resolves.toMatchObject({ id: 'logo' });
	expect(fetcher).toHaveBeenCalledWith(
		'https://builder.io/api/v1/upload?url=https%3A%2F%2Fexample.com%2Flogo.png',
		expect.objectContaining({ method: 'POST', body: undefined }),
	);
	await expect(api.assets.upload(context, {})).rejects.toThrow(
		'Provide exactly one of file or url',
	);
});

test('reads the stored public and private keys before the default options', async () => {
	const plugin = builderio({ key: privateKey, publicKey });
	const builder = plugin.keyBuilder as
		| ((ctx: BuilderioKeyBuilderContext, source: 'endpoint') => Promise<string>)
		| undefined;
	const keys = {
		get_api_key: async () => null,
		get_public_key: async () => 'stored-public',
	} as BuilderioKeyBuilderContext['keys'];
	const key = await builder?.(
		{ authType: 'api_key', tenantId: 'default', keys, options: {} },
		'endpoint',
	);
	expect(JSON.parse(key ?? '{}')).toEqual({
		privateKey,
		publicKey: 'stored-public',
	});
	const fetcher = reply({ results: [] });
	await api.entries.list({ ...context, key: key ?? '' }, { model: 'page' });
	expect(fetcher.mock.calls[0]?.[0]).toBe(
		'https://cdn.builder.io/api/v3/content/page?apiKey=stored-public',
	);
});
