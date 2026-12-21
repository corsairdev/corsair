// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { AuthMissingError, createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { zotero, zoteroEndpointSchemas } from './index';
import { privateReads, privateWrites } from './smoke';

const plugin = zotero({ key: 'provided' });
const api = createCorsair({ plugins: [plugin] }).zotero.api;
const publicApi = createCorsair({ plugins: [zotero()] }).zotero.api;
const library = { libraryType: 'user' as const, libraryId: 12345 };
const key = 'ABCD1234';
const scope = { ...library, itemKey: key };
const item = {
	key,
	version: 15,
	data: {
		key,
		version: 15,
		title: 'Test',
		itemType: 'book',
		creators: [],
		tags: [],
		collections: [],
		relations: {},
	},
};
const account = {
	userID: 12345,
	username: 'user',
	access: { user: { library: true, write: true } },
};
const docs = require('./plugin-docs.yaml') as {
	apiExamples: Record<string, { args: unknown }>;
};
type Operation = keyof typeof zoteroEndpointSchemas;
type Wire = {
	args: object;
	method: string;
	path: string;
	query: Record<string, string>;
	fixture: unknown;
	body?: object;
	risk: string;
	version?: number;
};
const cases = require('./wire.json') as Record<Operation, Wire>;

// Keep the wire fixtures independent of the plugin route builder.
// Fixtures include deliberately malformed inputs. Resolve the public operation
// at runtime and let its own schema validate the values and response.
function invoke(name: Operation, args: object): Promise<unknown> {
	const [group, action] = name.split('.');
	if (!group || !action || !Object.hasOwn(api, group))
		throw new Error('Missing fixture group');
	const resource: unknown = Reflect.get(api, group);
	if (
		!resource ||
		typeof resource !== 'object' ||
		!Object.hasOwn(resource, action)
	)
		throw new Error('Missing fixture operation');
	const method: unknown = Reflect.get(resource, action);
	if (typeof method !== 'function') throw new Error('Expected an endpoint');
	return method(args);
}
it('exercises every operation and example', () => {
	expect(Object.keys(cases).sort()).toEqual(
		Object.keys(zoteroEndpointSchemas).sort(),
	);
	expect(Object.keys(cases).sort()).toEqual(
		Object.keys(docs.apiExamples).sort(),
	);
});
for (const name of Object.keys(cases) as Operation[]) {
	const { method, path, query, fixture, args, body, risk, version } =
		cases[name];
	it(name + ' validates the request, result and approval level', async () => {
		const reply =
			typeof fixture === 'string'
				? new Response(fixture)
				: query.format === 'keys' && Array.isArray(fixture)
					? new Response(fixture.join('\n') + '\n')
					: (fixture as { status?: number }).status === 204
						? new Response(null, { status: 204 })
						: Response.json(fixture);
		const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(reply);
		expect(
			zoteroEndpointSchemas[name].input.safeParse(docs.apiExamples[name]?.args)
				.success,
		).toBe(true);
		expect(plugin.endpointMeta?.[name]?.riskLevel).toBe(risk);
		await expect(invoke(name, args)).resolves.toEqual({ result: fixture });
		expect(wire).toHaveBeenCalledTimes(1);
		const [target, init] = wire.mock.calls[0]!;
		const url = new URL(String(target));
		expect(url.origin + url.pathname).toBe('https://api.zotero.org/' + path);
		expect(Object.fromEntries(url.searchParams)).toEqual(query);
		expect(init?.method).toBe(method);
		expect(init?.redirect).toBe('manual');
		expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
			body,
		);
		const headers = new Headers(init?.headers);
		expect(headers.get('Zotero-API-Version')).toBe('3');
		expect(headers.get('Zotero-API-Key')).toBe('provided');
		expect(headers.get('If-Unmodified-Since-Version')).toBe(
			version === undefined ? null : String(version),
		);
		if (version !== undefined)
			expect(headers.has('Zotero-Write-Token')).toBe(false);
	});
	if (!['items.export', 'items.bibliography'].includes(name))
		it(name + ' refuses malformed successes', async () => {
			jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(Response.json({ error: 'invalid' }));
			await expect(invoke(name, args)).rejects.toThrow(
				/Invalid Zotero response/,
			);
		});
}

it('retains offsets rather than passing through pagination URLs, version and Backoff', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json([item], {
			headers: {
				'Last-Modified-Version': '31',
				'Total-Results': '63',
				Backoff: '7',
				Link: '<https://example.org/other?start=5&key=hidden>; rel="next", <https://api.zotero.org/users/1/items?start=60>; rel="last"',
			},
		}),
	);
	await expect(
		publicApi.items.list({
			...library,
			tag: ['a & b', 'c || d'],
			qmode: 'everything',
			q: '中文',
			itemKey: ['ABCDEFGH', 'BCDEFGHJ'],
			includeTrashed: true,
			limit: 5,
		}),
	).resolves.toEqual({
		result: [item],
		lastModifiedVersion: 31,
		totalResults: 63,
		nextStart: 5,
		backoff: 7,
	});
	const [url, init] = wire.mock.calls[0]!;
	expect(new Headers(init?.headers).has('Zotero-API-Key')).toBe(false);
	const search = new URL(String(url)).searchParams;
	expect(search.getAll('tag')).toEqual(['a & b', 'c || d']);
	expect(search.get('includeTrashed')).toBe('1');
	expect(search.get('itemKey')).toBe('ABCDEFGH,BCDEFGHJ');
	expect(search.get('q')).toBe('中文');
	expect(wire).toHaveBeenCalledTimes(1);
});
it('rejects unauthenticated changes or key checks before transport', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(publicApi.keys.current({})).rejects.toBeInstanceOf(
		AuthMissingError,
	);
	await expect(
		publicApi.items.delete({ ...scope, version: 0 }),
	).rejects.toBeInstanceOf(AuthMissingError);
	expect(wire).not.toHaveBeenCalled();
});
it('strips keys and irrelevant access fields from the credential check', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			...account,
			key: 'provided',
			access: { ...account.access, secret: 'provided' },
		}),
	);
	await expect(api.keys.current({})).resolves.toEqual({ result: account });
	expect(String(wire.mock.calls[0]?.[0])).toBe(
		'https://api.zotero.org/keys/current',
	);
});
it.each([403, 409, 412, 428, 429, 503, 307])(
	'preserves %s without leaking vendor messages or retrying writes',
	async (status) => {
		const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response('private content', {
				status,
				statusText: 'private',
				headers: { 'Retry-After': '20' },
			}),
		);
		const error = await api.items
			.update({ ...scope, version: 1, data: { title: 'private' } })
			.catch((error: unknown) => error);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, retryAfter: 20000 });
		expect(JSON.stringify(error)).not.toMatch(/private|provided/);
		expect(wire).toHaveBeenCalledTimes(1);
	},
);
it('sends a stable write token and reports partial failures by index without provider data', async () => {
	const partial = {
		successful: { '0': item },
		unchanged: { '1': key },
		failed: { '2': { key, code: 412 } },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ ...partial, failed: { '2': { key, code: 412, message: 'private' } } },
				{ headers: { 'Last-Modified-Version': '119' } },
			),
		);
	const writeToken = 'a'.repeat(32);
	const book = {
		itemType: 'book',
		title: 'Book',
		tags: [],
		collections: [],
		relations: {},
	};
	await expect(
		api.items.create({ ...library, records: [book, book, book], writeToken }),
	).resolves.toEqual({ result: partial, lastModifiedVersion: 119 });
	expect(
		new Headers(wire.mock.calls[0]?.[1]?.headers).get('Zotero-Write-Token'),
	).toBe(writeToken);
});
it('accepts the documented key-only success map and checks the returned index count', async () => {
	const reply = { success: { '0': key }, unchanged: {}, failed: {} };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(reply))
		.mockResolvedValueOnce(Response.json(reply));
	const entry = { name: 'Example' };
	await expect(
		api.collections.create({ ...library, records: [entry] }),
	).resolves.toEqual({ result: reply });
	expect(
		new Headers(wire.mock.calls[0]?.[1]?.headers).get('Zotero-Write-Token'),
	).toMatch(/^[0-9a-f]{32}$/);
	await expect(
		api.collections.create({ ...library, records: [entry, entry] }),
	).rejects.toThrow('Invalid Zotero response');
});
it('validates unsafe requests before transport', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	for (const invoke of [
		() => api.items.get({ ...scope, itemKey: '../../me' }),
		() => api.items.list({ ...library, limit: 101 }),
		() => api.items.update({ ...scope, version: 3, data: {} }),
		() =>
			api.items.deleteMany({
				...library,
				keys: Array(51).fill(key),
				libraryVersion: 3,
			}),
		() =>
			api.tags.deleteMany({
				...library,
				names: ['old || other'],
				libraryVersion: 3,
			}),
		() =>
			api.collections.create({
				...library,
				records: [{ name: 'test' }],
				writeToken: 'a'.repeat(32),
				libraryVersion: 6,
			}),
	])
		await expect(invoke()).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
});
it('uses only the selected account for private reads', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'zotero', 'tenant');
		const app = createCorsair({
			plugins: [zotero({ key: 'default-only' })],
			database: db,
			multiTenancy: true,
			kek: Buffer.alloc(32, 1).toString('base64'),
		});
		const tenant = app.withTenant('tenant').zotero;
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(account));
		await expect(tenant.api.keys.current({})).rejects.toBeInstanceOf(
			AuthMissingError,
		);
		await expect(
			app
				.withTenant('default', { accounts: { zotero: 'missing' } })
				.zotero.api.keys.current({}),
		).rejects.toThrow();
		expect(wire).not.toHaveBeenCalled();
		await tenant.keys.issue_new_dek();
		await tenant.keys.set_api_key('stored');
		await tenant.api.keys.current({});
		expect(
			new Headers(wire.mock.calls[0]?.[1]?.headers).get('Zotero-API-Key'),
		).toBe('stored');
	} finally {
		cleanup();
	}
});
it('exercises the credential-gated check from temporary storage', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(account));
	for (let i = 0; i < 4; i++) wire.mockResolvedValueOnce(Response.json([]));
	await privateReads('saved');
	expect(wire).toHaveBeenCalledTimes(5);
});
it.each([false, true])(
	'only removes its own collection, even when creation lost its response (%s)',
	async (lost) => {
		let current:
			| { key: string; version: number; data: { name: string } }
			| undefined;
		const writes: string[] = [];
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (target, init) => {
			const path = new URL(String(target)).pathname;
			if (path === '/keys/current') return Response.json(account);
			if (init?.method === 'GET') {
				if (path.endsWith('/collections'))
					return Response.json([], {
						headers: { 'Last-Modified-Version': '8' },
					});
				return current
					? Response.json(current)
					: new Response(null, { status: 404 });
			}
			writes.push(String(init?.method));
			if (init?.method === 'POST') {
				const [data] = JSON.parse(String(init.body));
				current = { key: data.key, version: 9, data };
				if (lost) throw new Error('Disconnected');
				return Response.json({
					successful: { '0': current },
					unchanged: {},
					failed: {},
				});
			}
			if (
				current &&
				path.endsWith('/' + current.key) &&
				new Headers(init?.headers).get('If-Unmodified-Since-Version') ===
					String(current.version)
			) {
				if (init?.method === 'PUT') {
					current = {
						...current,
						data: JSON.parse(String(init.body)),
						version: 10,
					};
					return new Response(null, { status: 204 });
				}
				if (init?.method === 'DELETE') {
					current = undefined;
					return new Response(null, { status: 204 });
				}
			}
			return new Response(null, { status: 409 });
		});
		const run = privateWrites('saved');
		if (lost) await expect(run).rejects.toThrow('Invalid Zotero response');
		else await expect(run).resolves.toBeUndefined();
		expect(current).toBeUndefined();
		expect(writes).toEqual(
			lost ? ['POST', 'DELETE'] : ['POST', 'PUT', 'DELETE'],
		);
	},
);

it('accepts boolean child metadata from live attachment responses', () => {
	const attachment = {
		key,
		version: 1,
		meta: { numChildren: false },
		data: {
			itemType: 'attachment',
			linkMode: 'linked_url',
			parentItem: 'CDEF4567',
		},
	};
	const reply = { result: [attachment] };
	expect(
		zoteroEndpointSchemas['items.inCollection'].output.parse(reply),
	).toEqual(reply);
});
