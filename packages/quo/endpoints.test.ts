import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta, endpointSchemas } from './endpoints';
import type { routes } from './endpoints/routes';
import { quo } from './index';

type Fixture = {
	op: keyof typeof routes;
	path: string;
	args: { body?: object };
	method: string;
	status: number;
	risk: string;
	query: Record<string, string | number | string[]>;
	// One table covers unrelated responses. Each endpoint parses its own fixture.
	reply: unknown;
};
const cases: Fixture[] = require('./wire.json');
const key = randomBytes(24).toString('hex');
const plugin = quo({ key, permissions: { mode: 'open' } });
const api = createCorsair({ plugins: [plugin] }).quo.api;
const wire = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('Offline'));
afterEach(() => wire.mockReset().mockRejectedValue(new Error('Offline')));
afterAll(() => wire.mockRestore());
// The operation name comes from JSON, so its result cannot be typed
// until the matching endpoint validates the provider response.
async function invoke(id: string, args: object): Promise<unknown> {
	const [group, action] = id.split('.');
	if (!group || !action || !Object.hasOwn(api, group))
		throw new Error('Missing group');
	// A dynamic group lookup may return a non-object.
	const tree: unknown = Reflect.get(api, group);
	if (!tree || typeof tree !== 'object')
		throw new Error('Expected operation group');
	// A fixture-supplied name is not guaranteed to select a callable member.
	const method: unknown = Reflect.get(tree, action);
	if (typeof method !== 'function') throw new Error('Missing operation');
	return method(args);
}
it('checks every endpoint and uses a read for connection verification', () => {
	expect(Object.keys(endpointSchemas).sort()).toEqual(
		cases.map((t) => t.op).sort(),
	);
	expect(endpointMeta['users.listUsers'].riskLevel).toBe('read');
	expect(
		endpointSchemas['users.listUsers'].input.safeParse({ limit: 1 }).success,
	).toBe(true);
});
it.each(cases)(
	'$op sends $method to $path and validates the result',
	async (test) => {
		const { op, method, path, args, status, reply, risk } = test;
		expect(endpointMeta[op].riskLevel).toBe(risk);
		expect(
			endpointSchemas[op].input.safeParse({ ...args, apiKey: key }).success,
		).toBe(false);
		expect(endpointSchemas[op].output.safeParse(null).success).toBe(false);
		wire.mockResolvedValueOnce(
			status === 204
				? new Response(null, { status })
				: Response.json(reply, { status }),
		);
		const result = await invoke(op, args);
		expect(result).toEqual(reply);
		expect(wire).toHaveBeenCalledTimes(1);
		const [location, init] = wire.mock.calls[0]!;
		const url = new URL(String(location));
		expect(url.origin + url.pathname).toBe('https://api.quo.com' + path);
		expect(url.toString()).not.toContain(key);
		for (const [field, value] of Object.entries(test.query))
			expect(url.searchParams.getAll(field)).toEqual(
				Array.isArray(value) && field === 'include'
					? [value.join(',')]
					: Array.isArray(value)
						? value.map(String)
						: [String(value)],
			);
		expect(init).toMatchObject({
			method,
			redirect: 'manual',
			credentials: 'omit',
		});
		const headers = new Headers(init?.headers);
		expect(headers.get('Authorization')).toBe(key);
		expect(headers.get('Quo-Api-Version')).toBe('2026-03-30');
		if (args.body !== undefined)
			expect(JSON.parse(String(init?.body))).toEqual(args.body);
		else expect(init?.body).toBeUndefined();
	},
);
it('keeps provider failures and credentials out of errors and never retries an uncertain write', async () => {
	const item = cases.find((x) => x.risk !== 'read')!;
	wire.mockResolvedValueOnce(new Response(key, { status: 503 }));
	try {
		await invoke(item.op, item.args);
		throw new Error('Expected a provider error');
	} catch (err) {
		expect(err).toBeInstanceOf(ApiError);
		expect(err).toMatchObject({ status: 503 });
		expect(JSON.stringify(err) + String(err)).not.toContain(key);
	}
	expect(wire).toHaveBeenCalledTimes(1);
});
it('fails closed on malformed success and surfaces long rate limits', async () => {
	wire
		.mockResolvedValueOnce(Response.json(null))
		.mockResolvedValueOnce(
			new Response(null, { status: 429, headers: { 'Retry-After': '80' } }),
		);
	await expect(api.users.listUsers({ limit: 1 })).rejects.toThrow();
	await expect(api.users.listUsers({ limit: 1 })).rejects.toMatchObject({
		status: 429,
		retryAfter: 80000,
	});
	expect(wire).toHaveBeenCalledTimes(2);
});
it('retries a short read throttle once', async () => {
	const t = cases.find((x) => x.op === 'users.listUsers')!;
	wire
		.mockResolvedValueOnce(
			new Response(null, { status: 429, headers: { 'retry-after': '0' } }),
		)
		.mockResolvedValueOnce(Response.json(t.reply));
	await expect(api.users.listUsers({ limit: 1 })).resolves.toEqual(t.reply);
	expect(wire).toHaveBeenCalledTimes(2);
});
it('does not fall back to factory credentials for explicit accounts or tenants', async () => {
	const build = plugin.keyBuilder!;
	// This fixture supplies just the tenant selection used by the key builder.
	const resolve = (context: object) =>
		build(context as Parameters<typeof build>[0], 'endpoint');
	for (const scope of [
		{ tenantId: 'default', hasExplicitAccount: true },
		{ tenantId: 'other', hasExplicitAccount: false },
	])
		await expect(resolve(scope)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
});

it('serializes deep date filters and comma-separated include fields', async () => {
	wire.mockResolvedValueOnce(Response.json({ data: [], nextCursor: null }));
	const date = '2026-04-01T00:00:00Z';
	await api.calls.listCalls({ createdAt: { gte: date }, include: ['summary'] });
	const query = new URL(String(wire.mock.calls[0]?.[0])).searchParams;
	expect(query.get('createdAt[gte]')).toBe(date);
	expect(query.get('include')).toBe('summary');
});

it('encodes multiple call filters without losing the plus sign in phone numbers', async () => {
	wire.mockResolvedValueOnce(Response.json({ data: [], nextCursor: null }));
	const numbers = ['+12025550100', '+12025550101'];
	await api.calls.listCalls({
		participant: { in: numbers },
		status: { in: ['missed', 'answered'] },
	});
	const query = new URL(String(wire.mock.calls[0]?.[0])).searchParams;
	expect(query.get('participant[in]')).toEqual(numbers.join(','));
	expect(query.get('status[in]')).toBe('missed,answered');
});

it('requires the same permission for deletion via a status change as for delete', async () => {
	const guarded = createCorsair({
		plugins: [quo({ key, permissions: { mode: 'cautious' } })],
	}).quo.api;
	// Without an approval store, cautious mode must refuse both operations.
	await expect(guarded.tasks.delete({ taskId: 't1' })).rejects.toMatchObject({
		reason: 'policy',
	});
	await expect(
		guarded.tasks.updateStatus({ taskId: 't1', body: { status: 'deleted' } }),
	).rejects.toMatchObject({ reason: 'policy' });
	expect(wire).not.toHaveBeenCalled();
});
