// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta, endpointSchemas } from './endpoints';
import { routes } from './endpoints/routes';
import { cronitor } from './index';

type Id = keyof typeof endpointMeta;
type Case = {
	id: Id;
	args: Record<string, unknown>;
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
const plugin = cronitor({
	key,
	webhookSecret: key,
	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).cronitor.api;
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
it('has an independent transport case for every operation', () => {
	expect(cases.map((c) => c.id).sort()).toEqual(
		Object.keys(endpointMeta).sort(),
	);
});
it.each(cases)(
	'$id validates the response, parameters, authorization and risk level',
	async (c) => {
		mock.mockResolvedValueOnce(reply(c.response, c.status));
		const result = await call(c.id, c.args);
		expect(endpointSchemas[c.id].output.safeParse(result).success).toBe(true);
		const [target, init] = mock.mock.calls[0]!;
		const url = new URL(String(target));
		expect(url.origin + url.pathname).toBe('https://monitor.io' + c.path);
		for (const [name, value] of Object.entries(c.args)) {
			if (
				name === 'body' ||
				value == null ||
				routes[c.id].path.includes('{' + name + '}')
			)
				continue;
			expect(url.searchParams.getAll(name)).toEqual(
				(Array.isArray(value) ? value : [value]).map((item) =>
					typeof item === 'object' ? JSON.stringify(item) : String(item),
				),
			);
		}
		expect(init).toMatchObject({
			method: c.method,
			redirect: 'manual',
			credentials: 'omit',
		});
		expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
			c.args.body,
		);
		const h = new Headers(init?.headers);
		expect(h.get('Authorization')).toBe(
			'Basic ' + Buffer.from(key + ':').toString('base64'),
		);
		expect(h.get('Cronitor-Version')).toBe('2025-11-28');
		expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
		mock.mockResolvedValueOnce(new Response('invalid JSON'));
		await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
		expect(mock).toHaveBeenCalledTimes(2);
	},
);
// Verify all successful JSON examples supplied in the published specification.
const examples: Partial<Record<Id, unknown[]>> = JSON.parse(
	readFileSync(join(__dirname, 'reference-examples.json'), 'utf8'),
);
for (const [id, samples] of Object.entries(examples)) {
	it('accepts the published examples for ' + id, () => {
		for (const data of samples)
			expect(endpointSchemas[id as Id].output.safeParse(data).success).toBe(
				true,
			);
	});
}

it('limits each credential fallback to an implicit default account', async () => {
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	const resolve = (s: object, keys?: object, op = 'monitors.list') =>
		plugin.keyBuilder!(
			{ ...s, keys, meteredOperationId: op } as never,
			'endpoint',
		);
	const saved = randomBytes(24).toString('hex');
	expect(await resolve(scope)).toBe(key);
	expect(await resolve(scope, { get_api_key: async () => saved })).toBe(saved);
	for (const s of [
		{},
		{ tenantId: 'default' },
		{ ...scope, tenantId: 'other' },
		{ ...scope, hasExplicitAccount: true },
	]) {
		await expect(resolve(s)).rejects.toThrow();
		await expect(plugin.keyBuilder!(s as never, 'webhook')).rejects.toThrow();
	}

	expect(mock).not.toHaveBeenCalled();
});
it('rejects an invalid route segment before transport', async () => {
	const c = cases.find(
		(item) => item.path.includes('612f5150') || item.path.includes('%40'),
	)!;
	const entry = Object.entries(c.args).find(
		([, v]) =>
			typeof v === 'string' && (v.includes('612f5150') || v.includes('@')),
	)!;
	for (const bad of ['..', '/path', '%2f', 'x?y', 'x#y'])
		await expect(call(c.id, { ...c.args, [entry[0]]: bad })).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});
it.each([301, 401, 403, 429, 500])(
	'preserves HTTP %i, hides echoed credentials and never repeats a mutation',
	async (status) => {
		const c = cases.find((x) => x.risk === 'destructive')!;
		mock.mockResolvedValueOnce(
			new Response(key, { status, headers: { 'Retry-After': '7' } }),
		);
		const error = await call(c.id, c.args).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, retryAfter: 7000 });
		expect(JSON.stringify(error)).not.toContain(key);
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
it('rejects a malformed envelope and omits nested credentials from results', async () => {
	const c = cases.find((x) => x.id === 'monitors.list')!;
	mock.mockResolvedValueOnce(reply(false, 200));
	await expect(call(c.id, c.args)).rejects.toThrow();
	const wire = JSON.parse(JSON.stringify(c.response, (_k, x) => x));
	const add = (x: Record<string, unknown>) => {
		x.api_key = key;
		x.authorization = key;
		x.privateConfig = { signing_key: key };
	};
	if (Array.isArray(wire)) {
		if (wire[0]) add(wire[0]);
	} else add(wire);
	mock.mockResolvedValueOnce(reply(wire, 200));
	expect(JSON.stringify(await call(c.id, c.args))).not.toContain(key);
});

it('omits ingestion credentials and monitor configurations from API results', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			key: 'db',
			name: 'Backup',
			request: { headers: { authorization: key } },
			notify: [key],
			mcp: { secret: key },
			latest_event: { msg: key },
		}),
	);
	const monitor = await api.monitors.get({ code: 'db' });
	expect(monitor.key).toBe('db');
	expect(JSON.stringify(monitor)).not.toContain(key);
	mock.mockResolvedValueOnce(
		Response.json({
			key: 'err',
			name: 'Errors',
			ingest_url: key,
			ingest_key: key,
		}),
	);
	expect(JSON.stringify(await api.errorApps.get({ key: 'err' }))).not.toContain(
		key,
	);
});
it('does not repeat an ambiguous pause, even though it uses GET', async () => {
	mock.mockRejectedValueOnce(new Error(key));
	await expect(
		api.monitors.pauseFor({ code: 'db', hours: '2' }),
	).rejects.toThrow('outcome');
	expect(mock).toHaveBeenCalledTimes(1);
});

it('requires configured webhook labels on notification lists', async () => {
	await expect(
		api.notifications.create({
			body: {
				name: 'Alerts',
				key: 'ops',
				notifications: { webhooks: ['https://example.org/inbound'] },
			},
		}),
	).rejects.toThrow('Invalid');
	expect(mock).not.toHaveBeenCalled();
});

it('keeps monitor and dimension names in metrics, aggregates and name discovery', async () => {
	const series = {
		monitors: {
			error: { client: [{ stamp: 1640995200, run_count: 0, fail_count: 1 }] },
		},
	};
	const aggregate = {
		monitors: { message: { host: { run_count: 0, uptime: null } } },
	};
	const discovery = {
		metric_names: { client: { error: ['notify', 'message'] } },
	};
	for (const sample of [series, aggregate, discovery])
		mock.mockResolvedValueOnce(
			Response.json({
				...sample,
				authorization: key,
				request: { headers: { authorization: key } },
			}),
		);
	await expect(
		api.metrics.series({
			monitor: ['error'],
			field: ['run_count', 'fail_count'],
		}),
	).resolves.toEqual(series);
	await expect(
		api.metrics.aggregates({
			monitor: ['message'],
			field: ['run_count', 'uptime'],
		}),
	).resolves.toEqual(aggregate);
	await expect(
		api.metrics.series({ monitor: ['client'], metricNames: true }),
	).resolves.toEqual(discovery);
});
it('keeps custom metric zeros and environment names but excludes event metadata', async () => {
	const event = {
		stamp: 1640995200,
		metrics: { error: 0, client: 7, notify: 1 },
	};
	const wire = { ...event, client: key, msg: key, host: key, ip: key };
	const monitor = {
		key: 'job',
		latest_event: wire,
		latest_events: { error: wire },
		request: { headers: { authorization: key } },
	};
	const expected = {
		key: 'job',
		latest_event: event,
		latest_events: { error: event },
	};
	mock
		.mockResolvedValueOnce(Response.json(monitor))
		.mockResolvedValueOnce(Response.json({ monitors: [monitor] }));
	await expect(api.monitors.get({ code: 'job' })).resolves.toEqual(expected);
	await expect(api.monitors.list({})).resolves.toEqual({
		monitors: [expected],
	});
});
it('rejects malformed numeric values even when a monitor name matches a redacted metadata field', async () => {
	mock.mockResolvedValueOnce(
		Response.json({ monitors: { error: { host: { run_count: key } } } }),
	);
	await expect(
		api.metrics.aggregates({ field: ['run_count'] }),
	).rejects.toThrow('Invalid');
});

it('rejects oversized incident messages, callback URLs and missing environment keys', () => {
	for (const message of ['a'.repeat(2048), 'a'.repeat(2049)]) {
		const body = { name: 'Incident', updates: [{ message }] };
		expect(
			endpointSchemas['issues.create'].input.safeParse({ body }).success,
		).toBe(message.length === 2048);
	}
	for (const label of [
		'https://example.org/callback',
		'#https://example.org/callback',
		'#',
	]) {
		expect(
			endpointSchemas['notifications.create'].input.safeParse({
				body: { name: 'Alerts', notifications: { slack: [label] } },
			}).success,
		).toBe(false);
	}
	expect(
		endpointSchemas['environments.create'].input.safeParse({
			body: { name: 'Staging' },
		}).success,
	).toBe(false);
});

it('preserves notification settings and monitor details without leaking callback URLs', async () => {
	const item = {
		key: 'weekly',
		name: 'Weekly',
		notifications: {
			emails: ['oncall@example.com'],
			slack: ['#alerts'],
			webhooks: ['ops', 'https://example.org/private'],
			token: 'private',
		},
		monitor_details: [{ key: 'job', name: 'Job', ping_url: 'private' }],
	};
	mock
		.mockResolvedValueOnce(reply(item, 200))
		.mockResolvedValueOnce(reply({ templates: [item] }, 200));
	const settings = await api.notifications.get({ key: 'weekly' });
	expect(settings.notifications).toEqual({
		emails: ['oncall@example.com'],
		slack: ['#alerts'],
		webhooks: ['ops'],
	});
	expect(settings.monitor_details).toEqual([{ key: 'job', name: 'Job' }]);
	const page = await api.notifications.list({});
	expect(page.templates).toEqual([settings]);
});
