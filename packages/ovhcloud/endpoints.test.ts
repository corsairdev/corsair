// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with arbitrary values. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta, endpointSchemas } from './endpoints';
import { routes } from './endpoints/routes';
import { ovhcloud } from './index';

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
	applicationSecret: 'fixture-secret',
	consumerKey: 'fixture-consumer',
	region: 'https://api.eu.ovhcloud.com/1.0?tab=console#me',
};
const plugin = ovhcloud({
	...settings,
	key,

	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).ovhcloud.api;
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
	mock.mockResolvedValueOnce(reply(c.response, c.status));
	const result = await call(c.id, c.args);
	const expected = Object.hasOwn(c, 'expected') ? c.expected : c.response;
	expect(result).toEqual(expected);
	expect(mock).toHaveBeenCalledTimes(1);
	const [target, init] = mock.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.eu.ovhcloud.com/1.0' + c.path,
	);
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Ovh-Application')).toBe(key);
	expect(headers.get('X-Ovh-Consumer')).toBe(settings.consumerKey);
	const time = headers.get('X-Ovh-Timestamp');
	expect(time).toMatch(/^\d{10}$/);
	const message =
		settings.applicationSecret +
		'+' +
		settings.consumerKey +
		'+' +
		c.method +
		'+' +
		String(target) +
		'+' +
		(init?.body ?? '') +
		'+' +
		time;
	expect(headers.get('X-Ovh-Signature')).toBe(
		'$1$' + createHash('sha1').update(message).digest('hex'),
	);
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
const probe = cases.find((c) => c.id === 'account.getDetails')!;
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
		plugins: [ovhcloud({ ...settings, key: key + '\nunsafe' })],
	});
	await expect(bad.ovhcloud.api.account.getDetails({})).rejects.toThrow();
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

import { createHash } from 'node:crypto';

it.each(['CA', 'US', 'EU'])(
	'signs against the selected region %s',
	async (region) => {
		const account = createCorsair({
			plugins: [ovhcloud({ ...settings, region, key })],
		});
		mock.mockResolvedValueOnce(Response.json({ nichandle: 'account' }));
		await account.ovhcloud.api.account.getDetails({});
		expect(String(mock.mock.calls[0]![0])).toBe(
			'https://api.' + region.toLowerCase() + '.ovhcloud.com/1.0/me',
		);
	},
);

it('omits rescue passwords from every instance result and keeps IAM tag maps', async () => {
	const tags = {
		secret: 's',
		authorization: 'a',
		token: 't',
		webhook_url: 'u',
	};
	const item = {
		id: 'instance',
		name: 'node',
		rescuePassword: key,
		iam: { tags },
	};
	const result = { id: 'instance', name: 'node', iam: { tags } };
	for (const c of cases.filter((c) =>
		JSON.stringify(c.response).includes('rescuePassword'),
	)) {
		const list = Array.isArray(c.response);
		mock.mockResolvedValueOnce(Response.json(list ? [item] : item));
		expect(await call(c.id, c.args)).toEqual(list ? [result] : result);
	}
	expect(mock.mock.calls.length).toBeGreaterThan(5);
});
it.each([
	'cloud.editInstance',
	'cloud.editNetworkPrivate',
	'cloud.editVolume',
	'cloud.createInstanceGroup',
	'domain.createContact',
] as const)('classifies %s as write', (id) =>
	expect(endpointMeta[id].riskLevel).toBe('write'),
);
it('preserves the vendor code without the message', async () => {
	mock.mockResolvedValueOnce(
		Response.json(
			{ message: key, ...{ class: 'Client::BadRequest' } },
			{ status: 400 },
		),
	);
	const e = await call(probe.id, probe.args).catch((e: Error) => e);
	expect(e).toBeInstanceOf(ApiError);
	expect(String(e)).toContain('Client::BadRequest');
	expect(String(e)).not.toContain(key);
});
it('never returns a stored environment value, regardless of its type', async () => {
	for (const type of ['password', 'string']) {
		mock.mockResolvedValueOnce(
			Response.json({ key: 'DB_PASSWORD', value: key, type }),
		);
		expect(
			await api.hosting.getWebEnvVar({
				serviceName: 'web',
				key: 'DB_PASSWORD',
			}),
		).toEqual({ key: 'DB_PASSWORD', type });
	}
});
it('diagnoses an incorrect clock without echoing arbitrary error messages', async () => {
	mock.mockResolvedValueOnce(
		Response.json(
			{ class: 'Client::BadRequest', message: 'Query out of time' },
			{ status: 400 },
		),
	);
	await expect(call(probe.id, probe.args)).rejects.toThrow(/clock/);
});
it('prevents netboot and quota changes on metadata edits', () => {
	expect(
		endpointSchemas['vps.rename'].input.safeParse({
			serviceName: 's',
			body: { displayName: 'web', netbootMode: 'rescue' },
		}).success,
	).toBe(false);
	expect(
		endpointSchemas['cloud.describeProject'].input.safeParse({
			serviceName: 's',
			body: { description: 'web', manualQuota: true },
		}).success,
	).toBe(false);
});

it('distinguishes time series from scalar usage', () => {
	expect(
		endpointSchemas['vps.getDiskMonitoring'].output.safeParse({
			unit: 'GB',
			values: [{ timestamp: 1, value: 'bad' }],
		}).success,
	).toBe(false);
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

it('documents the POST permission needed by the domain rule check', () => {
	const operation = routes['domain.checkConfigurationRule'];
	expect(operation.method).toBe('POST');
	expect(operation.riskLevel).toBe('read');
	expect(readFileSync(join(__dirname, 'plugin-docs.yaml'), 'utf8')).toContain(
		'POST ' + operation.path,
	);
});
