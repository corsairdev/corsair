// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with arbitrary values. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta, endpointSchemas } from './endpoints';
import { routes } from './endpoints/routes';
import { signoz } from './index';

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
		'https://team.us.signoz.cloud/observability/settings/service-accounts?ref=home#keys',
};
const plugin = signoz({
	...settings,
	key,

	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).signoz.api;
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
	mock.mockResolvedValueOnce(
		c.id === 'logs.exportRaw'
			? new Response(String(c.response))
			: reply(c.response, c.status),
	);
	const result = await call(c.id, c.args);
	const expected = Object.hasOwn(c, 'expected') ? c.expected : c.response;
	expect(result).toEqual(expected);
	expect(mock).toHaveBeenCalledTimes(1);
	const [target, init] = mock.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://team.us.signoz.cloud' + c.path,
	);
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('SIGNOZ-API-KEY')).toBe('' + key);
	for (const [name, value] of Object.entries(c.headers))
		expect(headers.get(name)).toBe(String(value));
	expect(headers.get('accept')).toBe(
		c.id === 'logs.exportRaw' ? '*/*' : 'application/json',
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
const probe = cases.find((c) => c.id === 'dashboards.list')!;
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
		plugins: [signoz({ ...settings, key: key + '\nunsafe' })],
	});
	await expect(bad.signoz.api.dashboards.list({})).rejects.toThrow();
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
	'http://example.org',
	'https://me:password@example.org',
	'https://example.org\\@other.example',
])('refuses %s before sending credentials', async (baseUrl) => {
	const c = createCorsair({ plugins: [signoz({ key, baseUrl })] });
	await expect(c.signoz.api.dashboards.list({})).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});
it.each([
	['http://localhost:8080/dashboards', 'http://localhost:8080'],
	['https://team.us.signoz.cloud/dashboards', 'https://team.us.signoz.cloud'],
	['https://cms.example.org/prefix?tab=docs', 'https://cms.example.org/prefix'],
])('normalizes %s', async (baseUrl, origin) => {
	mock.mockResolvedValueOnce(Response.json(probe.response));
	await createCorsair({
		plugins: [signoz({ key, baseUrl })],
	}).signoz.api.dashboards.list({});
	expect(String(mock.mock.calls[0]![0])).toBe(origin + '/api/v2/dashboards');
});

it('requires the dashboard list even on an empty account', async () => {
	mock.mockResolvedValueOnce(Response.json({}));
	await expect(api.dashboards.list({})).rejects.toThrow();
	mock.mockResolvedValueOnce(
		Response.json({ data: { dashboards: [], total: 0 }, status: 'success' }),
	);
	await expect(api.dashboards.list({})).resolves.toMatchObject({
		data: { dashboards: [] },
	});
});
it('preserves customer-defined keys and panel text', async () => {
	const metadata = {
		secret: 'a',
		token: 'b',
		authorization: 'c',
		webhook_url: 'd',
	};
	const name = 'your verification code is 123456';
	mock.mockResolvedValueOnce(
		Response.json({
			data: { dashboards: [{ id: 'dashboard-1', metadata, name }] },
		}),
	);
	expect(await api.dashboards.list({})).toMatchObject({
		data: { dashboards: [{ id: 'dashboard-1', metadata, name }] },
	});
});
it.each([
	'downtime.createDowntimeSchedule',
	'orgs.updateMyOrganization',
	'dashboards.lock',
] as const)('classifies %s as write', (id) =>
	expect(endpointMeta[id].riskLevel).toBe('write'),
);

it.each([
	['https://team.us.signoz.cloud/home', 'https://team.us.signoz.cloud'],
	['https://example.org/signoz/home', 'https://example.org/signoz'],
	['https://example.org/dashboard/123', 'https://example.org'],
	[
		'https://example.org/infrastructure-monitoring/hosts',
		'https://example.org',
	],
])('checks credentials from %s', async (baseUrl, origin) => {
	mock.mockResolvedValueOnce(
		Response.json({ status: 'success', data: { id: 'me' } }),
	);
	await createCorsair({
		plugins: [signoz({ baseUrl, key })],
	}).signoz.api.serviceAccounts.me({});
	expect(String(mock.mock.calls[0]![0])).toBe(
		origin + '/api/v1/service_accounts/me',
	);
});
it('resolves both stored fields concurrently', async () => {
	let started = false;
	const keys = {
		get_api_key: async () => {
			await Promise.resolve();
			expect(started).toBe(true);
			return key;
		},
		get_base_url: async () => {
			started = true;
			return settings.baseUrl;
		},
	};
	await plugin.keyBuilder!({ keys, tenantId: 'other' } as never, 'endpoint');
});
it('patches just disabled and rejects an empty change', async () => {
	const c = cases.find((c) => c.id === 'rules.patch')!;
	mock.mockResolvedValueOnce(reply(c.response, c.status));
	await call(c.id, { id: '99', body: { disabled: true } });
	expect(JSON.parse(String(mock.mock.calls[0]![1]?.body))).toEqual({
		disabled: true,
	});
	expect(
		endpointSchemas[c.id].input.safeParse({ id: '99', body: {} }).success,
	).toBe(false);
});
it.each([
	'promote.listPromotedPaths',
	'serviceAccounts.getServiceAccountRoles',
	'rules.getRuleHistoryOverallStatus',
	'rules.getRuleHistoryTopContributors',
	'savedViews.list',
] as const)('handles documented null on %s', (id) => {
	expect(
		endpointSchemas[id].output.parse({ status: 'success', data: null }),
	).toMatchObject({ data: [] });
});
it('accepts metric success and JSON preference values', () => {
	expect(
		endpointSchemas['metrics.updateMetricMetadata'].output.safeParse({
			status: 'success',
		}).success,
	).toBe(true);
	expect(
		endpointSchemas['preferences.getOrg'].output.safeParse({
			status: 'success',
			data: { value: false, defaultValue: [] },
		}).success,
	).toBe(true);
});
it('refuses remove in an ordinary dashboard edit', () => {
	expect(
		endpointSchemas['dashboards.edit'].input.safeParse({
			id: '1',
			body: [{ op: 'remove', path: '/spec' }],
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
it('describes the billing portal and dashboard lock as actions', () => {
	expect(endpointMeta['subscriptions.update'].description).toContain(
		'redirectURL',
	);
	expect(endpointMeta['dashboards.lock'].description).not.toMatch(/replace/i);
});
it.each(['rules.create', 'rules.update', 'rules.patch', 'rules.test'] as const)(
	'accepts stored threshold forms for %s',
	(id) => {
		const value = structuredClone(cases.find((c) => c.id === id)!.args);
		const body = value.body as {
			condition: { thresholds: { spec: Record<string, string>[] } };
		};
		for (const matchType of ['1', 'avg', 'sum']) {
			Object.assign(body.condition.thresholds.spec[0]!, { matchType, op: '1' });
			expect(endpointSchemas[id].input.safeParse(value).success).toBe(true);
		}
	},
);

it.each(['replace', 'add'])(
	'protects whole dashboard sections against %s',
	(op) => {
		for (const path of [
			'',
			'/',
			'/spec',
			'/spec/panels',
			'/spec/panels/main',
			'/spec/variables',
			'/spec/display',
		]) {
			const args = { id: 'board', body: [{ op, path, value: 'new' }] };
			expect(
				endpointSchemas['dashboards.edit'].input.safeParse(args).success,
			).toBe(false);
		}
		expect(routes['dashboards.patch'].riskLevel).toBe('destructive');
	},
);
it('uses dashboard IDs and raw query cursors without casts', async () => {
	const rows = endpointSchemas['dashboards.list'].output.parse(probe.response);
	const args: Parameters<typeof api.dashboards.get>[0] = {
		id: rows.data.dashboards[0]!.id,
	};
	expect(endpointSchemas['dashboards.get'].input.parse(args)).toEqual(args);
	const data = endpointSchemas['queries.range'].output.parse(
		cases.find((c) => c.id === 'queries.range')!.response,
	);
	expect(data.data?.data?.results?.[0]?.nextCursor).toBe('next-page');
});
