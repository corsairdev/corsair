// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta, endpointSchemas } from './endpoints';
import { routes } from './endpoints/routes';
import { bitrise } from './index';

type Id = keyof typeof endpointMeta;
type Case = {
	id: Id;
	args: Record<string, unknown>;
	response: unknown;
	path: string;
	method: string;
	status: number;
	risk: string;
	query: [string, unknown][];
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
function call(id: Id, args: object): Promise<unknown> {
	const [group, action] = id.split('.');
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
const mock = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('Offline'));
afterEach(() => mock.mockReset().mockRejectedValue(new Error('Offline')));
afterAll(() => mock.mockRestore());
function reply(data: unknown, status: number) {
	return new Response(status === 204 ? null : JSON.stringify(data), { status });
}

it('covers every operation', () => {
	expect(cases.map((c) => c.id).sort()).toEqual(
		Object.keys(endpointMeta).sort(),
	);
});
it.each(cases)('$id sends the documented request', async (c) => {
	mock.mockResolvedValueOnce(reply(c.response, c.status));
	await call(c.id, c.args);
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
	expect(headers.get('accept')).toBe('application/json');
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
const examples: { id: Id; input?: object; output?: unknown }[] = JSON.parse(
	readFileSync(join(__dirname, 'examples.json'), 'utf8'),
);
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
