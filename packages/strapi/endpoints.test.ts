// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with arbitrary values. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta, endpointSchemas } from './endpoints';
import { routes } from './endpoints/routes';
import { strapi } from './index';

type Id = keyof typeof endpointMeta;
// One fixture table covers heterogeneous operations and deliberately malformed responses.
// The selected endpoint validates the input and reply at runtime.
type FixtureValue = unknown;
type Case = {
	// Present only when the public result intentionally differs from the wire response.
	expected?: FixtureValue;
	id: Id;
	args: Record<string, FixtureValue>;
	response: FixtureValue;
	path: string;
	method: string;
	status: number;
	risk: string;
	query: [string, FixtureValue][];
	headers: Record<string, string>;
	paginated?: boolean;
};
const cases: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire-cases.json'), 'utf8'),
);
const key = randomBytes(24).toString('hex');
const settings = {
	baseUrl:
		'https://cms.example.org/team/admin/settings/api-tokens?tab=all#token',
};
const plugin = strapi({
	...settings,
	key,

	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).strapi.api;
// Fixtures include deliberately malformed inputs. Resolve the public operation
// at runtime and let its own schema validate the values and response.
function call(id: Id, args: object): Promise<FixtureValue> {
	const [group, action] = id.split('.');
	if (!group || !action || !Object.hasOwn(api, group))
		throw new Error('Missing fixture group');
	const resource: FixtureValue = Reflect.get(api, group);
	if (
		!resource ||
		typeof resource !== 'object' ||
		!Object.hasOwn(resource, action)
	)
		throw new Error('Missing fixture operation');
	const method: FixtureValue = Reflect.get(resource, action);
	if (typeof method !== 'function') throw new Error('Expected an endpoint');
	return method(args);
}
const mock = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('Offline'));
afterEach(() => mock.mockReset().mockRejectedValue(new Error('Offline')));
afterAll(() => mock.mockRestore());
function reply(data: FixtureValue, status: number) {
	return new Response(status === 204 ? null : JSON.stringify(data), { status });
}

it('covers every operation', () => {
	expect(cases.map((c) => c.id).sort()).toEqual(
		Object.keys(endpointMeta).sort(),
	);
});
it.each(cases)('$id sends the documented request', async (c) => {
	const draft =
		c.id === 'collections.createDraft' || c.id === 'collections.saveDraft';
	if (draft)
		mock.mockResolvedValueOnce(
			Response.json({
				data: [
					{ schema: { pluralName: 'restaurants', draftAndPublish: true } },
				],
			}),
		);
	mock.mockResolvedValueOnce(reply(c.response, c.status));
	const result = await call(c.id, c.args);
	const expected = Object.hasOwn(c, 'expected') ? c.expected : c.response;
	expect(result).toEqual(expected);
	expect(mock).toHaveBeenCalledTimes(draft ? 2 : 1);
	const [target, init] = mock.mock.calls.at(-1)!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://cms.example.org/team/api' + c.path,
	);
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer ' + key);
	for (const [name, value] of Object.entries(c.headers))
		expect(headers.get(name)).toBe(String(value));
	expect(headers.get('accept')).toBe('application/json');
	if (c.id === 'media.upload' || c.id === 'media.replace') {
		expect(headers.has('content-type')).toBe(false);
		const form = init?.body as FormData;
		expect(form.get('files')).toBeInstanceOf(File);
		expect(form.get('fileInfo')).toBe(JSON.stringify({ caption: 'Summer' }));
	} else {
		expect(headers.get('content-type')).toBe(
			c.args.body === undefined ? null : 'application/json',
		);
		expect(
			init?.body === undefined ? undefined : JSON.parse(String(init.body)),
		).toEqual(c.args.body);
	}
	const query = c.query.flatMap(([n, v]) =>
		(Array.isArray(v) ? v : [v]).map((x) => [
			n,
			typeof x === 'object' ? JSON.stringify(x) : String(x),
		]),
	);
	expect([...url.searchParams.entries()].sort()).toEqual(query.sort());
	expect(routes[c.id].riskLevel).toBe(c.risk);
});
const examples: { id: Id; input?: object; output?: FixtureValue }[] =
	JSON.parse(readFileSync(join(__dirname, 'examples.json'), 'utf8'));
it.each(examples)('$id accepts the reference model', (c) => {
	const r = c.input
		? endpointSchemas[c.id].input.safeParse(c.input)
		: endpointSchemas[c.id].output.safeParse(c.output);
	if (!r.success)
		throw new Error(
			c.id +
				' ' +
				r.error.issues.map((i) => i.path.join('.') + ' ' + i.code).join(','),
		);
	expect(r.success).toBe(true);
});
const probe = cases.find((c) => c.id === 'media.listPage')!;
it('preserves throttling but discards the response body', async () => {
	mock.mockResolvedValueOnce(
		new Response(JSON.stringify({ message: key, code: 'RATE_LIMIT' }), {
			status: 429,
			headers: { 'retry-after': '125' },
		}),
	);
	const error = await call(probe.id, probe.args).catch((e: Error) => e);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({ status: 429, retryAfter: 125000 });
	expect(JSON.stringify(error)).not.toContain(key);
});
it('refuses malformed credentials before transport', async () => {
	const bad = createCorsair({
		plugins: [strapi({ ...settings, key: key + '\nunsafe' })],
	});
	await expect(
		bad.strapi.api.media.listPage({ pagination: { page: 1, pageSize: 1 } }),
	).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});
it('does not replay an ambiguous write', async () => {
	const c = cases.find((c) => c.risk !== 'read')!;
	await expect(call(c.id, c.args)).rejects.toThrow(/check the outcome/i);
	expect(mock).toHaveBeenCalledTimes(1);
});
it('resolves stored fields first and isolates explicit accounts', async () => {
	const resolve = plugin.keyBuilder!;
	const base = {
		tenantId: 'default',
		hasExplicitAccount: false,
		authType: 'api_key',
	};
	const saved = randomBytes(16).toString('hex');
	const keys = { get_api_key: async () => saved };
	expect(await resolve({ ...base, keys } as never, 'endpoint')).toContain(
		saved,
	);
	for (const ctx of [
		{ tenantId: 'default' },
		{ ...base, tenantId: 'other' },
		{ ...base, hasExplicitAccount: true },
	])
		await expect(resolve(ctx as never, 'endpoint')).rejects.toThrow();
});

it.each([
	'http://cms.example.org',
	'https://user:pass@cms.example.org',
	'https://cms.example.org\\@other.example.org',
])('rejects %s before sending a token', async (baseUrl) => {
	const account = createCorsair({ plugins: [strapi({ key, baseUrl })] });
	await expect(account.strapi.api.media.list({})).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});
it.each([
	['http://localhost:1337/admin', 'http://localhost:1337'],
	[
		'https://cms.example.org/admin/settings/api-tokens',
		'https://cms.example.org',
	],
	['https://cms.example.org/prefix?tab=docs', 'https://cms.example.org/prefix'],
])('normalizes %s', async (baseUrl, origin) => {
	mock.mockResolvedValueOnce(Response.json([]));
	await createCorsair({
		plugins: [strapi({ key, baseUrl })],
	}).strapi.api.media.list({});
	expect(String(mock.mock.calls[0]![0])).toBe(origin + '/api/upload/files');
});
it('round trips arbitrary content fields, nulls and text', async () => {
	const data = {
		title: 'your verification code is 123456',
		metadata: { secret: 'a', token: 'b', authorization: 'c', webhook_url: 'd' },
		caption: null,
		link: 'https://example.com/reset-password/{{token}}?token=abc',
	};
	mock
		.mockResolvedValueOnce(Response.json({ data }))
		.mockResolvedValueOnce(Response.json({ data }));
	const args = { contentType: 'posts', documentId: 'd' };
	const result = await api.collections.get(args);
	expect(result.data).toEqual(data);
	await api.collections.update({ ...args, body: { data }, status: 'draft' });
	expect(String(mock.mock.calls[1]![0])).toContain('status=draft');
	expect(JSON.parse(String(mock.mock.calls[1]![1]?.body))).toEqual({ data });
});
it('refuses invalid collection paths and missing list envelopes', async () => {
	await expect(
		api.collections.list({ contentType: '../auth' }),
	).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
	mock.mockResolvedValueOnce(Response.json({}));
	await expect(
		api.collections.list({ contentType: 'posts' }),
	).rejects.toThrow();
});

it.each([2, null, undefined])(
	'sends folder %s separately for new files',
	async (folder) => {
		const file = {
			base64: 'YQ==',
			filename: 'a.txt',
			contentType: 'text/plain',
		};
		mock.mockResolvedValueOnce(Response.json([{ id: 1 }], { status: 201 }));
		await api.media.upload({
			body: { file, folder, fileInfo: { caption: 'Summer' } },
		});
		const body = mock.mock.calls[0]![1]?.body as FormData;
		expect(body.get('folder')).toBe(
			folder === undefined ? null : String(folder),
		);
		expect(body.get('fileInfo')).toBe(JSON.stringify({ caption: 'Summer' }));
	},
);
it.each(['media.replace', 'media.updateInfo'] as const)(
	'rejects folder changes in %s',
	async (id) => {
		const body = id === 'media.replace' ? { file: { base64: 'YQ==' } } : {};
		await expect(
			call(id, { id: 8, body: { ...body, fileInfo: { folder: 2 } } }),
		).rejects.toThrow();
		await expect(
			call(id, {
				id: 8,
				body: { ...body, folder: 2, fileInfo: { caption: 'Summer' } },
			}),
		).rejects.toThrow();
		expect(mock).not.toHaveBeenCalled();
	},
);
it('preserves the vendor code without the message', async () => {
	mock.mockResolvedValueOnce(
		Response.json(
			{ message: key, ...{ error: { name: 'ValidationError' } } },
			{ status: 400 },
		),
	);
	const e = await call(probe.id, probe.args).catch((e: Error) => e);
	expect(e).toBeInstanceOf(ApiError);
	expect(String(e)).toContain('ValidationError');
	expect(String(e)).not.toContain(key);
});
it('refuses a draft that would publish immediately', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			data: [{ schema: { pluralName: 'posts', draftAndPublish: false } }],
		}),
	);
	await expect(
		api.collections.createDraft({
			contentType: 'posts',
			body: { data: { title: 'private' } },
		}),
	).rejects.toThrow(/Draft/);
	expect(mock).toHaveBeenCalledTimes(1);
});
it('accepts an empty caption and refuses null', () => {
	for (const caption of [null, ''])
		expect(
			endpointSchemas['media.updateInfo'].input.safeParse({
				id: 1,
				body: { fileInfo: { caption } },
			}).success,
		).toBe(caption !== null);
});
it('reports only the field path from validation details', async () => {
	mock.mockResolvedValueOnce(
		Response.json(
			{
				error: {
					name: 'ValidationError',
					message: key,
					details: { errors: [{ path: ['data', 'title'], value: key }] },
				},
			},
			{ status: 400 },
		),
	);
	await expect(api.media.list({})).rejects.toThrow(
		'ValidationError at data.title',
	);
});

it('retries short throttles for reads only', async () => {
	const check = async (c: Case, wait: number) => {
		const err = new ApiError(
			{ method: c.method as 'GET', url: c.id },
			{
				status: 429,
				ok: false,
				statusText: 'limited',
				url: c.id,
				body: undefined,
			},
			'limited',
			{ retryAfter: wait },
		);
		const { errorHandlers } = await import('./error-handlers');
		return errorHandlers.RATE_LIMIT.handler(err);
	};
	expect(
		await check(
			cases.find((c) => c.risk === 'read' && c.method === 'POST') ?? probe,
			2000,
		),
	).toMatchObject({ maxRetries: 3, headersRetryAfterMs: 2000 });
	expect(await check(probe, 61000)).toMatchObject({ maxRetries: 0 });
	expect(
		await check(cases.find((c) => c.risk === 'destructive')!, 100),
	).toMatchObject({ maxRetries: 0 });
});

it.each([
	['https://example.org/api/cms/admin', 'https://example.org/api/cms/api'],
	[
		'https://example.org/admin/cms/admin/settings/api-tokens?tab=api#keys',
		'https://example.org/admin/cms/api',
	],
	['https://example.org/api/cms/api/', 'https://example.org/api/cms/api'],
	['https://example.org/admin/cms/api', 'https://example.org/admin/cms/api'],
])('preserves the installation prefix in %s', async (baseUrl, root) => {
	mock.mockResolvedValueOnce(Response.json([]));
	await createCorsair({
		plugins: [strapi({ key, baseUrl })],
	}).strapi.api.media.list({});
	expect(mock.mock.calls[0]![0]).toBe(root + '/upload/files');
});
it.each(['media.upload', 'media.replace'] as const)(
	'bounds inline files before sending %s',
	async (id) => {
		const encoded = 'A'.repeat(4 * Math.ceil((25 * 1024 * 1024) / 3) + 4);
		const args = cases.find((c) => c.id === id)!.args;
		const file =
			id === 'media.upload'
				? { base64: encoded }
				: 'data:image/png;base64,' + encoded;
		await expect(call(id, { ...args, body: { file } })).rejects.toThrow(
			/larger than.*25 MB/,
		);
		expect(mock).not.toHaveBeenCalled();
	},
);
it.each(['collections.createDraft', 'collections.saveDraft'] as const)(
	'reports a concurrent publication without discarding the %s receipt',
	async (id) => {
		const c = cases.find((c) => c.id === id)!;
		const data = { documentId: 'doc', publishedAt: '2026-01-02T01:02:03Z' };
		mock
			.mockResolvedValueOnce(
				Response.json({
					data: [
						{ schema: { pluralName: 'restaurants', draftAndPublish: true } },
					],
				}),
			)
			.mockResolvedValueOnce(Response.json({ data }));
		expect(await call(id, c.args)).toEqual({
			data,
			publicationWarning: expect.stringMatching(/published/),
		});
		expect(mock).toHaveBeenCalledTimes(2);
	},
);
