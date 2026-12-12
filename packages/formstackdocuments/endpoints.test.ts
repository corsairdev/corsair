import { createCorsair } from 'corsair/core';
import { scrubErrorText } from './client';
import { formstackdocuments, formstackdocumentsEndpointSchemas } from './index';

const key = 'mock-api-key';
const apiSecret = 'mock-api-secret';
const origin = 'https://www.webmerge.me';
const authorization =
	'Basic ' + Buffer.from(`${key}:${apiSecret}`).toString('base64');
const plugin = formstackdocuments({ key, apiSecret });
const api = createCorsair({ plugins: [plugin] }).formstackdocuments.api;
type Fixture = {
	id: string;
	args: Record<string, unknown>;
	method: string;
	path: string;
	body?: object;
	response: unknown;
	expected?: unknown;
	raw?: string;
	mediaType?: string;
	metadataPath?: string;
	metadata?: object;
};
const cases = require('./wire-cases.json') as Fixture[];
type FixtureMethod = (args: Record<string, unknown>) => Promise<unknown>;

function invoke(fixture: Fixture) {
	const [group, action] = fixture.id.split('.');
	const dispatch = api as unknown as Record<
		string,
		Record<string, FixtureMethod>
	>;
	const operation = group && action ? dispatch[group]?.[action] : undefined;
	if (!operation) throw new Error('Missing fixture operation');
	return operation(fixture.args);
}

describe('Formstack Documents HTTP API', () => {
	it('covers each registered operation', () => {
		expect(cases.map(({ id }) => id).sort()).toEqual(
			Object.keys(formstackdocumentsEndpointSchemas).sort(),
		);
	});
	it.each(cases)(
		'$id sends and decodes the documented wire shape',
		async (fixture) => {
			const fetcher = jest.spyOn(globalThis, 'fetch');
			if (fixture.metadata)
				fetcher.mockResolvedValueOnce(Response.json(fixture.metadata));
			fetcher.mockResolvedValueOnce(
				fixture.raw
					? new Response(Buffer.from(fixture.raw, 'base64'), {
							headers: {
								'content-type': fixture.mediaType ?? 'application/octet-stream',
							},
						})
					: Response.json(fixture.response),
			);
			await expect(invoke(fixture)).resolves.toEqual(
				fixture.expected ?? fixture.response,
			);
			expect(fetcher).toHaveBeenCalledTimes(fixture.metadata ? 2 : 1);
			if (fixture.metadataPath) {
				expect(fetcher).toHaveBeenNthCalledWith(
					1,
					origin + fixture.metadataPath,
					expect.objectContaining({ method: 'GET' }),
				);
			}
			const [url, options] = fetcher.mock.lastCall ?? [];
			expect(url).toBe(origin + fixture.path);
			expect(options).toMatchObject({
				method: fixture.method,
				redirect: 'error',
				credentials: 'omit',
			});
			expect(new Headers(options?.headers).get('Authorization')).toBe(
				authorization,
			);
			expect(
				options?.body === undefined
					? undefined
					: JSON.parse(String(options.body)),
			).toEqual(fixture.body);
		},
	);
	it('uses stored account credentials first and accepts empty default store fields', async () => {
		const factory = formstackdocuments({ key, apiSecret });
		const build = factory.keyBuilder;
		if (!build) throw new Error('Missing key builder');
		type KeyContext = Parameters<typeof build>[0];
		await expect(
			build(
				{
					tenantId: 'default',
					keys: { get_api_key: async () => '' },
				} as unknown as KeyContext,
				'endpoint',
			),
		).resolves.toBe(`${key}\n${apiSecret}`);
		await expect(
			build(
				{
					tenantId: 'default',
					keys: { get_api_key: async () => 'saved-key' },
				} as unknown as KeyContext,
				'endpoint',
			),
		).resolves.toBe(`saved-key\n${apiSecret}`);
		await expect(
			build(
				{
					tenantId: 'named',
					keys: { get_api_key: async () => '' },
				} as unknown as KeyContext,
				'endpoint',
			),
		).rejects.toThrow();
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => Response.json([]));
		const context = {
			tenantId: 'default',
			key: `${key}\nsaved-secret`,
			options: { key, apiSecret },
			keys: { get_api_secret: async () => '' },
		};
		const list = factory.endpoints?.documents.list;
		if (!list) throw new Error('Missing list endpoint');
		type Context = Parameters<typeof list>[0];
		await list(context as unknown as Context, {});
		expect(
			new Headers(fetcher.mock.lastCall?.[1]?.headers).get('Authorization'),
		).toBe('Basic ' + Buffer.from(`${key}:saved-secret`).toString('base64'));
		context.key = `${key}\n${apiSecret}`;
		await list(context as unknown as Context, {});
		expect(
			new Headers(fetcher.mock.lastCall?.[1]?.headers).get('Authorization'),
		).toBe(authorization);
		await expect(
			list({ ...context, key: 'incomplete' } as unknown as Context, {}),
		).rejects.toThrow();
		expect(fetcher).toHaveBeenCalledTimes(2);
	});
	it('masks a merge key, Basic token, body data, email, and phone in provider errors', async () => {
		const mergeKey = 'private-route-key';
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({ key: mergeKey }))
			.mockResolvedValueOnce(
				Response.json(
					{
						error: `Rejected ${mergeKey} ${key} ${apiSecret} ${authorization} invoice-private billing@example.com +1 (212) 555-0183`,
					},
					{ status: 422 },
				),
			);
		await expect(
			api.routes.merge({ id: '12', data: { invoice: 'invoice-private' } }),
		).rejects.toThrow(
			/^Formstack Documents POST \/route\/\{id\}\/\{key\} failed \(422\): Rejected (?:\[REDACTED\]|Basic| )+$/,
		);
		expect(fetcher).toHaveBeenCalledTimes(2);
	});
	it('returns the data route file list in download mode', async () => {
		const files = [{ name: 'Invoice.pdf', file_contents: 'JVBERi0xLjc=' }];
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({ key: 'mock-merge-key' }))
			.mockResolvedValueOnce(Response.json({ success: 1, files }));
		await expect(
			api.routes.merge({ id: '12', download: true, data: {} }),
		).resolves.toEqual({ success: 1, files });
		expect(fetcher.mock.lastCall?.[0]).toBe(
			origin + '/route/12/mock-merge-key?download=1',
		);
	});
	it('signals reported failures and keeps acknowledged writes when the body is malformed', async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({ success: 0 }))
			.mockResolvedValueOnce(new Response('invalid'));
		await expect(api.documents.delete({ id: '12' })).rejects.toThrow(
			'returned a failure result',
		);
		await expect(api.documents.delete({ id: '12' })).resolves.toEqual({
			ok: true,
			status: 200,
			responseVerified: false,
		});
	});
	it('bounds oversized text and preserves ordinary text without contact markers', () => {
		expect(scrubErrorText('A'.repeat(80_000), [])).toBe('[REDACTED]');
		expect(scrubErrorText('Template could not be loaded', [])).toBe(
			'Template could not be loaded',
		);
	});
});

it('requires the credential pair in the key builder and accepts numeric IDs returned by list operations', async () => {
	const plugin = formstackdocuments({ key });
	const build = plugin.keyBuilder;
	if (!build) throw new Error('Missing key builder');
	type Context = Parameters<typeof build>[0];
	await expect(
		build({ tenantId: 'default' } as Context, 'endpoint'),
	).rejects.toThrow();
	const fixture = { id: 12, name: 'Invoice' };
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	await expect(api.documents.get({ id: fixture.id })).resolves.toEqual(fixture);
	expect(fetcher.mock.lastCall?.[0]).toBe(origin + '/api/documents/12');
});

it('distinguishes an empty tool response from a file and returns inline content within the download limit', async () => {
	const fixture = { file: { name: 'test.pdf', contents: 'JVBERi0xLjc=' } };
	const bytes = Buffer.alloc(1024 * 1024, 65);
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }))
		.mockResolvedValueOnce(
			new Response(bytes, { headers: { 'Content-Type': 'application/pdf' } }),
		)
		.mockResolvedValueOnce(
			new Response(new Uint8Array(25 * 1024 * 1024 + 1), {
				headers: { 'Content-Type': 'application/pdf' },
			}),
		);
	await expect(api.tools.compressPdf(fixture)).resolves.toEqual({
		ok: true,
		status: 204,
		responseVerified: false,
	});
	await expect(api.tools.compressPdf(fixture)).resolves.toMatchObject({
		contentBase64: bytes.toString('base64'),
		byteLength: bytes.length,
	});
	await expect(api.tools.compressPdf(fixture)).resolves.toEqual({
		ok: true,
		status: 200,
		responseVerified: false,
		responseError: 'Formstack Documents response exceeds the 25 MiB limit',
	});
});
