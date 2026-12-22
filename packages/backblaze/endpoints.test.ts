// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import * as auth from './authorize';
import { endpointMeta, endpointSchemas } from './endpoints';
import { routes } from './endpoints/routes';
import { backblaze } from './index';

type Id = keyof typeof endpointMeta;
type Case = {
	id: Id;
	// Each route has its own fields, validated by the corresponding input schema.
	args: Record<string, unknown>;
	// Fixtures span multiple response shapes and are validated by operation ID.
	response: unknown;
	path: string;
	method: string;
	status: number;
	risk: string;
};
const cases: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire-cases.json'), 'utf8'),
);
const key = randomBytes(24).toString('hex');
const sessionToken = randomBytes(24).toString('hex');
const authorize = jest.spyOn(auth, 'authorize').mockResolvedValue({
	token: sessionToken,
	apiUrl: 'https://api001.backblazeb2.com',
	downloadUrl: 'https://f001.backblazeb2.com',
	accountId: 'example-account',
});
afterAll(() => authorize.mockRestore());
const plugin = backblaze({
	key,
	keyId: 'example-id',
	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).backblaze.api;
// Fixtures include deliberately malformed inputs. Resolve the public operation
// at runtime and let its own schema validate the values and response.
function call(id: Id, args: object): Promise<unknown> {
	const [group, action] = id.split('.');
	if (!group || !action || !Object.hasOwn(api, group))
		throw new Error('Missing fixture group');
	// The fixture chooses the group at runtime, so check it before looking up a method.
	const resource: unknown = Reflect.get(api, group);
	if (
		!resource ||
		typeof resource !== 'object' ||
		!Object.hasOwn(resource, action)
	)
		throw new Error('Missing fixture operation');
	// The method name comes from a fixture and must resolve to a callable.
	const method: unknown = Reflect.get(resource, action);
	if (typeof method !== 'function') throw new Error('Expected an endpoint');
	return method(args);
}
const mock = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('Offline'));
afterEach(() => mock.mockReset().mockRejectedValue(new Error('Offline')));
afterAll(() => mock.mockRestore());
// Fixtures include JSON, empty responses and provider error bodies.
function reply(data: unknown, status: number) {
	return new Response(status === 204 ? null : JSON.stringify(data), { status });
}
it('has an independent transport case for every operation', () => {
	expect(cases.map((c) => c.id).sort()).toEqual(
		Object.keys(endpointMeta).sort(),
	);
});
it.each(cases)(
	'$id validates the response, parameters, authorization and risk level',
	async (c) => {
		if (c.id === 'files.download' || c.id === 'files.downloadByName') {
			mock
				.mockResolvedValueOnce(
					new Response(null, { headers: { 'Content-Length': '2' } }),
				)
				.mockResolvedValueOnce(
					new Response('Hi', { headers: { 'Content-Type': 'text/plain' } }),
				);
			const data = await call(c.id, c.args);
			expect(data).toMatchObject({ byteLength: 2, contentType: 'text/plain' });
			const [url, init] = mock.mock.calls[1]!;
			expect(mock.mock.calls[0]![0]).toBe(url);
			expect(mock.mock.calls[0]![1]?.method).toBe('HEAD');
			for (const request of [mock.mock.calls[0]![1], init]) {
				const headers = new Headers(request?.headers);
				expect(headers.get('Accept')).toBe('*/*');
				expect(headers.get('Content-Type')).toBeNull();
			}
			expect(
				new Headers(mock.mock.calls[0]![1]?.headers).get('Authorization'),
			).toBe(sessionToken);
			expect(url).toBe(
				'https://f001.backblazeb2.com' +
					c.path +
					(c.id === 'files.download' ? '?fileId=file-1' : ''),
			);
			expect(init).toMatchObject({
				method: 'GET',
				redirect: 'manual',
				credentials: 'omit',
			});
			expect(init?.body).toBeUndefined();
			expect(new Headers(init?.headers).get('Authorization')).toBe(
				sessionToken,
			);
			expect(endpointMeta[c.id].riskLevel).toBe('read');
			return;
		}
		if (c.id === 'files.upload' || c.id === 'files.uploadPart') {
			const part = c.id === 'files.uploadPart';
			const uploadUrl =
				'https://pod-000-1016-09.backblaze.com' + c.path + '/example';
			const ticket = randomBytes(24).toString('hex');
			mock
				.mockResolvedValueOnce(
					Response.json({ uploadUrl, authorizationToken: ticket }),
				)
				.mockResolvedValueOnce(Response.json(c.response));
			expect(await call(c.id, c.args)).toMatchObject(c.response as object);
			const [[first, req], [last, send]] = mock.mock.calls as [
				Parameters<typeof fetch>,
				Parameters<typeof fetch>,
			];
			expect(first).toBe(
				'https://api001.backblazeb2.com/b2api/v4/b2_get_upload' +
					(part ? '_part_url?fileId=file-1' : '_url?bucketId=bucket-1'),
			);
			expect(req?.method).toBe('GET');
			expect(req?.body).toBeUndefined();
			expect(new Headers(req?.headers).get('Authorization')).toBe(sessionToken);
			expect(last).toBe(uploadUrl);
			expect(send).toMatchObject({
				method: 'POST',
				redirect: 'manual',
				credentials: 'omit',
			});
			expect(send?.body).toEqual(new Uint8Array([72, 105]));
			const headers = new Headers(send?.headers);
			expect(new Headers(req?.headers).get('Accept')).toBe('application/json');
			expect(new Headers(req?.headers).get('Content-Type')).toBeNull();
			expect(headers.get('Accept')).toBe('application/json');
			expect(headers.get('Content-Type')).toBe(part ? null : 'text/plain');
			expect(headers.get('Authorization')).toBe(ticket);
			expect(headers.get('X-Bz-Content-Sha1')).toHaveLength(40);
			expect(headers.get(part ? 'X-Bz-Part-Number' : 'X-Bz-File-Name')).toBe(
				part ? '1' : 'example.txt',
			);
			expect(endpointMeta[c.id].riskLevel).toBe('destructive');
			return;
		}
		mock.mockResolvedValueOnce(reply(c.response, c.status));
		const result = await call(c.id, c.args);
		expect(endpointSchemas[c.id].output.safeParse(result).success).toBe(true);
		const [target, init] = mock.mock.calls[0]!;
		const url = new URL(String(target));
		expect(url.origin + url.pathname).toBe(
			'https://api001.backblazeb2.com' + c.path,
		);
		// Identify path variables from the template, independent of the query
		// the transport sent. The full path is checked against the fixture above.
		const pathNames = new Set(
			Array.from(
				routes[c.id].path.matchAll(/\{([\w-]+)\}/g),
				(match) => match[1],
			),
		);
		const expected = new URLSearchParams();
		for (const [name, value] of Object.entries(c.args)) {
			if (name === 'body' || value == null || pathNames.has(name)) continue;
			for (const item of Array.isArray(value) ? value : [value])
				expected.append(
					name,
					typeof item === 'object' ? JSON.stringify(item) : String(item),
				);
		}
		if (c.id === 'keys.list') expected.set('accountId', 'example-account');
		expected.sort();
		url.searchParams.sort();
		expect([...url.searchParams]).toEqual([...expected]);
		expect(init).toMatchObject({
			method: c.method,
			redirect: 'manual',
			credentials: 'omit',
		});
		expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
			[
				'buckets.list',
				'buckets.create',
				'buckets.createPublic',
				'buckets.update',
				'buckets.remove',
				'keys.create',
			].includes(c.id)
				? { ...(c.args.body as object), accountId: 'example-account' }
				: c.args.body,
		);
		const h = new Headers(init?.headers);
		expect(h.get('Accept')).toBe('application/json');
		expect(h.get('Content-Type')).toBe(
			c.args.body === undefined ? null : 'application/json',
		);
		expect(h.get('Authorization')).toBe(sessionToken);
		expect(authorize).toHaveBeenCalledWith(
			JSON.stringify({ key, keyId: 'example-id' }),
		);
		expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
		if (c.status !== 204 && c.response !== null) {
			mock.mockResolvedValueOnce(new Response('invalid JSON'));
			await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
		}
	},
);
it('limits each credential fallback to an implicit default account', async () => {
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	const resolve = (s: object, keys?: object, op = 'buckets.list') =>
		plugin.keyBuilder!(
			{ ...s, keys, meteredOperationId: op } as never,
			'endpoint',
		);
	const saved = randomBytes(24).toString('hex');
	expect(await resolve(scope)).toContain(key);
	expect(await resolve(scope, { get_api_key: async () => saved })).toContain(
		saved,
	);
	for (const s of [
		{},
		{ tenantId: 'default' },
		{ ...scope, tenantId: 'other' },
		{ ...scope, hasExplicitAccount: true },
	]) {
		await expect(resolve(s)).rejects.toThrow();
	}

	expect(mock).not.toHaveBeenCalled();
});

it.each([301, 403, 429, 500])(
	'preserves HTTP %i, hides echoed credentials and never repeats a mutation',
	async (status) => {
		const c = cases.find((x) => x.risk === 'destructive')!;
		mock.mockResolvedValueOnce(
			new Response(key, { status, headers: { 'Retry-After': '120' } }),
		);
		// A promise can reject with a non-Error value.
		const error = await call(c.id, c.args).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, retryAfter: 120000 });
		expect(JSON.stringify(error)).not.toContain(key);
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
// Fixtures span multiple response shapes and are validated by operation ID.
const examples: { id: Id; response: unknown }[] = JSON.parse(
	readFileSync(join(__dirname, 'reference-examples.json'), 'utf8'),
);
it.each(examples)('accepts the published $id response', (c) => {
	expect(endpointSchemas[c.id].output.parse(c.response)).toBeDefined();
});
it('rejects empty reads and preserves customer-defined field names', async () => {
	const c = cases.find((item) => item.id === 'buckets.list')!;
	mock.mockResolvedValueOnce(new Response(''));
	await expect(call(c.id, c.args)).rejects.toThrow();
	const data = structuredClone(c.response);
	const item = Array.isArray(data) ? data[0] : data;
	const custom = {
		secret: 'red',
		token: 'label',
		authorization: 'approved',
		webhook_url: 'https://example.org/receiver',
	};
	if (!item || typeof item !== 'object')
		throw new Error('Expected a resource fixture');
	Object.assign(item, { custom });
	mock.mockResolvedValueOnce(reply(data, c.status));
	const result = await call(c.id, c.args);
	expect(Array.isArray(result) ? result[0] : result).toMatchObject({ custom });
});
it('only returns a new application key on create', async () => {
	const c = cases.find((c) => c.id === 'keys.create')!;
	const value = { applicationKeyId: 'example', applicationKey: key };
	mock
		.mockResolvedValueOnce(Response.json(value))
		.mockResolvedValueOnce(Response.json({ keys: [value] }));
	expect(await call(c.id, c.args)).toMatchObject({ applicationKey: key });
	expect(await call('keys.list', {})).toEqual({
		keys: [{ applicationKeyId: 'example' }],
	});
});
it('shares concurrent authorization, replaces a rejected session once and stops on a second 401', async () => {
	const c = cases.find((c) => c.id === 'buckets.list')!;
	jest.spyOn(Date, 'now').mockReturnValue(Date.now() + 600000);
	authorize.mockClear();
	mock
		.mockResolvedValueOnce(Response.json(c.response))
		.mockResolvedValueOnce(Response.json(c.response));
	await Promise.all([call(c.id, c.args), call(c.id, c.args)]);
	expect(authorize).toHaveBeenCalledTimes(1);
	mock.mockResolvedValueOnce(Response.json(c.response));
	await call(c.id, c.args);
	expect(authorize).toHaveBeenCalledTimes(1);
	jest.spyOn(Date, 'now').mockReturnValue(Date.now() + 600000);
	authorize.mockClear();
	const renewed = randomBytes(24).toString('hex');
	authorize
		.mockResolvedValueOnce({
			apiUrl: 'https://api001.backblazeb2.com',
			token: sessionToken,
			accountId: 'a',
			downloadUrl: undefined,
		})
		.mockResolvedValueOnce({
			apiUrl: 'https://api001.backblazeb2.com',
			token: renewed,
			accountId: 'a',
			downloadUrl: undefined,
		});
	mock
		.mockResolvedValueOnce(new Response(null, { status: 401 }))
		.mockResolvedValueOnce(Response.json(c.response));
	await call(c.id, c.args);
	expect(authorize).toHaveBeenCalledTimes(2);
	jest.spyOn(Date, 'now').mockRestore();
	expect(
		new Headers(mock.mock.calls.at(-1)?.[1]?.headers).get('Authorization'),
	).toBe(renewed);
	mock.mockClear();
	mock
		.mockResolvedValueOnce(new Response(null, { status: 401 }))
		.mockResolvedValueOnce(new Response(null, { status: 401 }));
	await expect(call(c.id, c.args)).rejects.toMatchObject({ status: 401 });
	expect(mock).toHaveBeenCalledTimes(2);
});
it('combines the stored account key with individual default settings only when allowed', async () => {
	const saved = randomBytes(16).toString('hex');
	const keys = { get_api_key: async () => saved, get_key_id: async () => null };
	const connect = (selected: boolean) =>
		plugin.keyBuilder!(
			{ keys, tenantId: 'default', hasExplicitAccount: selected } as never,
			'endpoint',
		);
	expect(JSON.parse(await connect(false))).toEqual({
		key: saved,
		keyId: 'example-id',
	});
	await expect(connect(true)).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});
it('rejects a malformed token without exposing its contents', async () => {
	const broken = key + '\ninvalid';
	const e = await Promise.resolve(
		plugin.keyBuilder!(
			{
				tenantId: 'default',
				hasExplicitAccount: false,
				keys: { get_api_key: async () => broken },
			} as never,
			'endpoint',
		),
		// A promise can reject with a non-Error value.
	).catch((error: unknown) => error);
	expect(e).toBeInstanceOf(Error);
	expect(String(e)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});
it.each(examples)(
	'passes the published $id response through the client',
	async (ex) => {
		const c = cases.find((item) => item.id === ex.id)!;
		mock.mockResolvedValueOnce(reply(ex.response, c.status));
		const value = await call(c.id, c.args);
		expect(endpointSchemas[c.id].output.safeParse(value).success).toBe(true);
	},
);

it('keeps nested B2 object separators and refuses URL normalization', async () => {
	for (const fileName of ['reports/./daily.txt', 'reports/../daily.txt'])
		await expect(
			call('files.downloadByName', { bucketName: 'example-bucket', fileName }),
		).rejects.toThrow('file ID');
	expect(mock).not.toHaveBeenCalled();
	mock
		.mockResolvedValueOnce(
			new Response(null, { headers: { 'Content-Length': '2' } }),
		)
		.mockResolvedValueOnce(
			new Response('Hi', { headers: { 'Content-Type': 'text/plain' } }),
		);
	await call('files.downloadByName', {
		bucketName: 'example-bucket',
		fileName: 'reports/daily #1.txt',
	});
	expect(new URL(String(mock.mock.calls[0]![0])).pathname).toBe(
		'/file/example-bucket/reports/daily%20%231.txt',
	);
});

it('isolates buckets.createPublic inputs from ordinary edits', () => {
	const args = cases.find((item) => item.id === 'buckets.createPublic')!.args;
	expect(endpointSchemas['buckets.create'].input.safeParse(args).success).toBe(
		false,
	);
	expect(endpointMeta['buckets.createPublic'].riskLevel).toBe('destructive');
});

it('reports the download limit rather than an invalid response', async () => {
	mock.mockResolvedValueOnce(
		new Response('', {
			headers: { 'content-length': String(26 * 1024 * 1024) },
		}),
	);
	await expect(call('files.download', { fileId: 'file-1' })).rejects.toThrow(
		'25 MiB',
	);
	expect(mock).toHaveBeenCalledTimes(1);
	expect(mock.mock.calls[0]![1]?.method).toBe('HEAD');
});

it('passes through the machine code without echoing the error message', async () => {
	const change = cases.find(
		(x) =>
			x.risk === 'destructive' && x.args.body && !/upload|deploy/i.test(x.id),
	)!;
	mock.mockResolvedValueOnce(
		Response.json({ code: 'NOT_ALLOWED', message: key }, { status: 400 }),
	);
	const failure = await call(change.id, change.args).catch(
		// A promise can reject with a non-Error value.
		(error: unknown) => error,
	);
	expect(failure).toBeInstanceOf(ApiError);
	expect(String(failure)).toContain('NOT_ALLOWED');
	expect(String(failure)).not.toContain(key);
	expect(String(failure)).not.toContain('before retrying');
});

it.each([
	'buckets.list',
	'files.list',
	'files.listVersions',
	'files.listUnfinished',
	'files.listParts',
	'keys.list',
] as const)('rejects a missing collection envelope for %s', async (id) => {
	const c = cases.find((x) => x.id === id)!;
	mock.mockResolvedValueOnce(Response.json({}));
	await expect(call(id, c.args)).rejects.toThrow('Invalid or empty');
});

it('round-trips customer text that contains a reset link and a verification code', async () => {
	const content = JSON.stringify({
		secret: 'secret label',
		token: 'token label',
		authorization: 'approved',
		webhook_url:
			'https://example.com/reset-password/{{token}}?token=abc your verification code is 123456',
	});
	const source = cases.find((x) => x.id === 'files.list')!;
	const save = cases.find((x) => x.id === 'files.copy')!;
	mock
		.mockResolvedValueOnce(
			reply(
				{
					...(source.response as object),
					files: [{ fileName: content, fileId: 'file-1', action: 'upload' }],
				},
				source.status,
			),
		)
		.mockResolvedValueOnce(reply(save.response, save.status));
	const result = (await call(source.id, source.args)) as {
		files: Array<{ fileName: string }>;
	};
	const value = result.files![0]!.fileName!;
	expect(value).toBe(content);
	await call(save.id, {
		...save.args,
		body: { sourceFileId: 'file-1', fileName: value },
	});
	expect(JSON.parse(String(mock.mock.calls[1]![1]?.body)).fileName).toBe(
		content,
	);
});

it('keeps notification URLs useful and refuses to save a masked password', async () => {
	const targetConfiguration = {
		targetType: 'webhook',
		url: 'https://user:example@example.org/notify',
		hmacSha256SigningSecret: key.slice(0, 32),
	};
	const rule = {
		name: 'notify',
		isEnabled: true,
		eventTypes: ['b2:ObjectCreated:*'],
		objectNamePrefix: '',
		targetConfiguration,
	};
	mock.mockResolvedValueOnce(
		Response.json([{ bucketId: 'b1', eventNotificationRules: [rule] }]),
	);
	const result = await call('buckets.getNotificationRules', { bucketId: 'b1' });
	expect(result).toMatchObject([
		{
			eventNotificationRules: [
				{ targetConfiguration: { url: 'https://user:***@example.org/notify' } },
			],
		},
	]);
	expect(JSON.stringify(result)).not.toContain(
		targetConfiguration.hmacSha256SigningSecret,
	);
	targetConfiguration.url = 'https://user:***@example.org/notify';
	await expect(
		call('buckets.setNotificationRules', {
			body: { bucketId: 'b1', eventNotificationRules: [rule] },
		}),
	).rejects.toThrow('real callback password');
	expect(mock).toHaveBeenCalledTimes(1);
});

it('rejects an empty object in place of a resource or collection', () => {
	const acknowledgements: string[] = [];
	for (const c of cases) {
		if (acknowledgements.includes(c.id)) continue;
		if (endpointSchemas[c.id].output.safeParse({}).success)
			throw new Error(c.id + ' accepted an empty object');
	}
});
it('warns about an uncertain write after a connection reset', async () => {
	const c = cases.find(
		(x) =>
			x.risk === 'destructive' && x.args.body && !/upload|deploy/i.test(x.id),
	)!;
	mock.mockRejectedValueOnce(new Error('ECONNRESET'));
	await expect(call(c.id, c.args)).rejects.toThrow(
		'Check the outcome before retrying',
	);
	expect(mock).toHaveBeenCalledTimes(1);
});

it.each([
	['buckets.list', 'buckets'],
	['files.list', 'files'],
	['files.listVersions', 'files'],
	['files.listUnfinished', 'files'],
	['files.listParts', 'parts'],
	['keys.list', 'keys'],
] as const)(
	'requires the collection in %s but accepts an empty array',
	(id, field) => {
		const c = cases.find((x) => x.id === id)!;
		const schema = endpointSchemas[id].output;
		expect(schema.safeParse({ meta: {} }).success).toBe(false);
		expect(
			schema.safeParse({ ...(c.response as object), [field]: [] }).success,
		).toBe(true);
	},
);

it('reuses a numeric string from listParts for the next page', async () => {
	const item = cases.find((x) => x.id === 'files.listParts')!;
	mock
		.mockResolvedValueOnce(Response.json({ parts: [], nextPartNumber: '3' }))
		.mockResolvedValueOnce(Response.json({ parts: [] }));
	const page = (await call(item.id, item.args)) as { nextPartNumber: string };
	await call(item.id, { ...item.args, startPartNumber: page.nextPartNumber });
	expect(
		new URL(String(mock.mock.calls[1]![0])).searchParams.get('startPartNumber'),
	).toBe('3');
});

it('retains customer keys when reading and saving bucket metadata', async () => {
	const bucketInfo = {
		secret: 'one',
		token: 'two',
		authorization: 'three',
		webhook_url: 'four',
	};
	const bucket = { bucketId: 'bucket-1', bucketType: 'allPrivate', bucketInfo };
	mock
		.mockResolvedValueOnce(Response.json({ buckets: [bucket] }))
		.mockResolvedValueOnce(Response.json(bucket));
	const result = (await call('buckets.list', { body: {} })) as {
		buckets: (typeof bucket)[];
	};
	await call('buckets.update', { body: result.buckets[0] });
	expect(JSON.parse(String(mock.mock.calls[1]![1]?.body)).bucketInfo).toEqual(
		bucketInfo,
	);
});

it('downloads a bounded range and preserves the file name', async () => {
	mock
		.mockResolvedValueOnce(
			new Response(null, { headers: { 'Content-Length': '40000000' } }),
		)
		.mockResolvedValueOnce(
			new Response('Hi', {
				status: 206,
				headers: {
					'X-Bz-File-Name': 'folder%2Fmy%20file.txt',
					'Content-Range': 'bytes 10-11/40000001',
				},
			}),
		);
	const result = await call('files.download', {
		fileId: 'x',
		range: 'bytes=10-11',
	});
	expect(result).toMatchObject({
		filename: 'my file.txt',
		byteLength: 2,
		totalSize: 40000001,
	});
	expect(new Headers(mock.mock.calls[1]![1]?.headers).get('Range')).toBe(
		'bytes=10-11',
	);
});
it('keeps the batch limit when saving an unsigned notification rule', async () => {
	const targetConfiguration = {
		targetType: 'webhook',
		url: 'https://example.org/events',
		maxEventsPerBatch: 10,
	};
	const body = {
		bucketId: 'b',
		eventNotificationRules: [
			{
				name: 'n',
				isEnabled: true,
				eventTypes: ['b2:ObjectCreated:*'],
				objectNamePrefix: '',
				targetConfiguration,
			},
		],
	};
	mock.mockResolvedValueOnce(Response.json(body));
	await call('buckets.setNotificationRules', { body });
	expect(JSON.parse(String(mock.mock.calls[0]![1]?.body))).toEqual(body);
});
it('reports an uncertain 503 upload with its machine code', async () => {
	const item = cases.find((x) => x.id === 'files.upload')!;
	mock
		.mockResolvedValueOnce(
			Response.json({
				uploadUrl:
					'https://pod-000-1016-09.backblaze.com' + item.path + '/example',
				authorizationToken: key,
			}),
		)
		.mockResolvedValueOnce(
			Response.json(
				{ code: 'service_unavailable', message: key },
				{ status: 503 },
			),
		);
	await expect(call(item.id, item.args)).rejects.toThrow(
		/503.*service_unavailable.*Check the outcome/,
	);
});

it('sends only the explicit encryption reset and omits null optional CORS headers', async () => {
	const rule = {
		corsRuleName: 'downloads',
		allowedOrigins: ['https://example.com'],
		allowedOperations: ['b2_download_file_by_id'],
		maxAgeSeconds: 600,
	};
	const bucketId = 'bucket';
	mock
		.mockResolvedValueOnce(Response.json({ bucketId }))
		.mockResolvedValueOnce(Response.json({ bucketId }));
	await call('buckets.update', {
		body: {
			bucketId,
			defaultServerSideEncryption: { mode: null, algorithm: null },
			corsRules: [{ ...rule, allowedHeaders: null, exposeHeaders: null }],
		},
	});
	const sent = JSON.parse(String(mock.mock.calls[0]![1]?.body));
	expect(sent.defaultServerSideEncryption).toEqual({ mode: null });
	expect(sent.corsRules).toEqual([rule]);
	await call('buckets.update', {
		body: { bucketId, bucketInfo: { label: 'one' } },
	});
	expect(JSON.parse(String(mock.mock.calls[1]![1]?.body))).not.toHaveProperty(
		'defaultServerSideEncryption',
	);
});
it('requires a destructive operation to enable Object Lock', async () => {
	const bucketId = 'bucket';
	await expect(
		call('buckets.create', {
			body: {
				bucketName: 'example-private',
				bucketType: 'allPrivate',
				fileLockEnabled: true,
			},
		}),
	).rejects.toThrow('Invalid Backblaze');
	expect(mock).not.toHaveBeenCalled();
	mock.mockResolvedValueOnce(Response.json({ bucketId }));
	await call('buckets.update', { body: { bucketId, fileLockEnabled: true } });
	expect(JSON.parse(String(mock.mock.calls[0]![1]?.body)).fileLockEnabled).toBe(
		true,
	);
	expect(endpointMeta['buckets.update'].riskLevel).toBe('destructive');
});
