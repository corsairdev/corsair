import { downloadPublicFile, UnsafeUrlError } from 'corsair/http';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	downloadPublicFile: jest.fn(),
}));

// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with arbitrary values. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta, endpointSchemas } from './endpoints';
import { routes } from './endpoints/routes';
import { bitrise } from './index';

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
const settings = {};
const plugin = bitrise({
	...settings,
	key,

	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).bitrise.api;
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
	const isYaml = c.id === 'builds.getConfig' || c.id === 'configuration.get';
	const downloading =
		c.id === 'builds.downloadLog' || c.id === 'artifacts.download';
	if (downloading)
		jest.mocked(downloadPublicFile).mockResolvedValueOnce({
			bytes: Buffer.from('file'),
			contentType: 'application/zip',
			url: 'https://files.example.org',
		});
	mock.mockResolvedValueOnce(
		isYaml ? new Response(String(c.response)) : reply(c.response, c.status),
	);
	const result = await call(c.id, c.args);
	const expected = Object.hasOwn(c, 'expected') ? c.expected : c.response;
	expect(result).toEqual(expected);
	if (isYaml) expect(result).toBe(c.response);
	if (downloading) {
		expect(downloadPublicFile).toHaveBeenLastCalledWith(
			c.id === 'builds.downloadLog'
				? 'https://files.example.org/log'
				: 'https://files.example.org/app.zip',
			{ maxBytes: 134217728, httpsOnly: true, timeoutMs: 120000 },
		);
		expect(JSON.stringify(result)).not.toContain('files.example.org');
	}
	expect(mock).toHaveBeenCalledTimes(1);
	const [target, init] = mock.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.bitrise.io/v0.1' + c.path,
	);
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('' + key);
	for (const [name, value] of Object.entries(c.headers))
		expect(headers.get(name)).toBe(String(value));
	expect(headers.get('accept')).toBe(
		isYaml ? 'text/plain' : 'application/json',
	);
	expect(headers.get('content-type')).toBe(
		c.args.body === undefined ? null : 'application/json',
	);
	expect(
		init?.body === undefined ? undefined : JSON.parse(String(init.body)),
	).toEqual(c.args.body);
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
const probe = cases.find((c) => c.id === 'apps.list')!;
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
		plugins: [bitrise({ ...settings, key: key + '\nunsafe' })],
	});
	await expect(bad.bitrise.api.apps.list({})).rejects.toThrow();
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

it('requires a Bitrise hook and a build selector before spending credits', async () => {
	await expect(
		call('builds.trigger', {
			'app-slug': 'a',
			body: { hook_info: { type: 'bitrise' }, build_params: {} },
		}),
	).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});
it('keeps the result of a partially accepted trigger', async () => {
	mock.mockResolvedValueOnce(
		Response.json(
			{
				results: [
					{ build_slug: 'abc', status: 'ok' },
					{ status: 'error', message: 'workflow not found' },
				],
			},
			{ status: 201 },
		),
	);
	const args = cases.find((x) => x.id === 'builds.trigger')!.args;
	expect(await call('builds.trigger', args)).toMatchObject({
		results: [{ build_slug: 'abc' }, { status: 'error' }],
	});
});
it('returns log text but drops the expiring download credential', async () => {
	const text = 'https://example.com/reset-password/{{token}}?token=abc';
	mock.mockResolvedValueOnce(
		Response.json({ expiring_raw_log_url: key, log_chunks: [text] }),
	);
	expect(
		await call('builds.getLog', { 'app-slug': 'a', 'build-slug': 'b' }),
	).toEqual({ log_chunks: [text] });
});
it('keeps secret metadata but never its value', async () => {
	mock.mockResolvedValueOnce(Response.json({ name: 'CI', value: key }));
	expect(
		await call('secrets.get', cases.find((x) => x.id === 'secrets.get')!.args),
	).toEqual({ name: 'CI' });
});

it.each([
	null,
	{ branches: null, targets: ['primary'] },
	{ branches: ['main'], targets: null },
])('sends the quarantine filter reset %j', async (filters) => {
	mock.mockResolvedValueOnce(Response.json({ id: 'test' }));
	await api.quarantine.update({
		'app-slug': 'app',
		'quarantined-test-id': '123',
		body: { filters },
	});
	expect(JSON.parse(String(mock.mock.calls[0]![1]?.body))).toEqual({ filters });
});
it('returns the failed-build analysis instead of discarding it', async () => {
	const summary = 'A build step timed out';
	mock.mockResolvedValueOnce(Response.json({ data: { summary } }));
	await expect(
		api.builds.getAiSummary({ 'build-slug': 'run' }),
	).resolves.toEqual({ data: { summary } });
});
it.each([
	'quarantine.create',
	'quarantine.update',
	'quarantine.delete',
	'apps.updateNotifications',
] as const)('classifies %s as write', (id) =>
	expect(endpointMeta[id].riskLevel).toBe('write'),
);
it('preserves the vendor code without the message', async () => {
	mock.mockResolvedValueOnce(
		Response.json(
			{ message: key, ...{ error_code: 'validation_failed' } },
			{ status: 400 },
		),
	);
	const e = await call(probe.id, probe.args).catch((e: Error) => e);
	expect(e).toBeInstanceOf(ApiError);
	expect(String(e)).toContain('validation_failed');
	expect(String(e)).not.toContain(key);
});
it.each([
	'keystores.list',
	'keystores.delete',
	'files.list',
	'files.update',
	'files.delete',
] as const)('omits stored signing credentials on %s', async (id) => {
	const c = cases.find((x) => x.id === id)!;
	const response = structuredClone(c.response) as { data: object | object[] };
	const row = Array.isArray(response.data) ? response.data[0]! : response.data;
	Object.assign(row, {
		exposed_meta_datastore: {
			PASSWORD: key,
			PRIVATE_KEY_PASSWORD: key,
			ALIAS: 'deploy',
		},
	});
	mock.mockResolvedValueOnce(Response.json(response));
	const result = JSON.stringify(await call(id, c.args));
	expect(result).not.toContain(key);
	expect(result).toContain('deploy');
});
it.each([
	'builds.get',
	'builds.list',
	'builds.listAll',
	'builds.listArchivedBuilds',
] as const)('protects the original trigger on %s', async (id) => {
	const c = cases.find((x) => x.id === id)!;
	const response = structuredClone(c.response) as { data: object | object[] };
	const row = Array.isArray(response.data) ? response.data[0]! : response.data;
	Object.assign(row, {
		original_build_params: {
			environments: [{ key: 'DEPLOY', value: key }],
			secrets: [{ key: 'TOKEN', value: key }],
		},
	});
	mock.mockResolvedValueOnce(Response.json(response));
	const result = JSON.stringify(await call(id, c.args));
	expect(result).not.toContain(key);
	expect(result).toContain('DEPLOY');
});
it('reports the YAML validation reason without throwing a retryable error', async () => {
	mock.mockResolvedValueOnce(
		Response.json({ message: 'missing workflow' }, { status: 422 }),
	);
	expect(
		await api.configuration.validate({ body: { bitrise_yml: '{}' } }),
	).toMatchObject({ errors: ['missing workflow'] });
});
it('keeps only the host of the receiver', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			data: [
				{
					url: 'https://receiver.example.org/' + key,
					headers: { authorization: key },
				},
			],
		}),
	);
	expect(await api.webhooks.list({ 'app-slug': 'app' })).toEqual({
		data: [{ destinationHost: 'receiver.example.org' }],
	});
});
it('refuses missing secret values and permits omitted archive limits', () => {
	expect(
		endpointSchemas['secrets.update'].input.safeParse({
			'app-slug': 'app',
			'secret-name': 'test',
			body: {},
		}).success,
	).toBe(false);
	expect(
		endpointSchemas['builds.listArchivedBuilds'].input.safeParse({
			'app-slug': 'app',
			after: 1,
			before: 2,
		}).success,
	).toBe(true);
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

it.each(['artifacts.download', 'builds.downloadLog'] as const)(
	'reports the transfer limit for %s',
	async (id) => {
		const c = cases.find((item) => item.id === id)!;
		mock.mockResolvedValueOnce(reply(c.response, c.status));
		jest
			.mocked(downloadPublicFile)
			.mockRejectedValueOnce(
				new UnsafeUrlError('The file is larger than the 128 MB limit.'),
			);
		await expect(call(id, c.args)).rejects.toThrow(
			'Response too large (128 MiB limit)',
		);
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
it('accepts a discovered app slug directly in apps.get', async () => {
	const c = cases.find((c) => c.id === 'apps.list')!;
	mock.mockResolvedValueOnce(reply(c.response, c.status));
	const app = (await api.apps.list({})).data[0]!;
	const args: Parameters<typeof api.apps.get>[0] = { 'app-slug': app.slug };
	expect(endpointSchemas['apps.get'].input.parse(args)).toEqual(args);
	expect(typeof app.title).toBe('string');
});
