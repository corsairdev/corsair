import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta, endpointSchemas } from './endpoints';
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
type Methods = Record<
	string,
	Record<string, (args: object) => Promise<unknown>>
>;
function call(id: Id, args: object) {
	const [group, action] = id.split('.');
	return (api as unknown as Methods)[group!]![action!]!(args);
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
				(!url.searchParams.has(name) &&
					!['page', 'limit', 'pageSize', 'page_size'].includes(name))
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
