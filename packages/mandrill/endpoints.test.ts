import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta, endpointSchemas } from './endpoints';
import type { routes } from './endpoints/routes';
import { mandrill } from './index';

type Fixture = {
	op: keyof typeof routes;
	path: string;
	args: { body?: object };
	method: string;
	status: number;
	risk: string;
	query: Record<string, string | number | string[]>;
	reply: unknown;
};
const cases: Fixture[] = require('./wire.json');
const key = randomBytes(24).toString('hex');
const plugin = mandrill({ key, permissions: { mode: 'open' } });
const api = createCorsair({ plugins: [plugin] }).mandrill.api;
const wire = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('Offline'));
afterEach(() => wire.mockReset().mockRejectedValue(new Error('Offline')));
afterAll(() => wire.mockRestore());
// Test fixtures span all methods, including deliberately invalid input and response data.
async function invoke(id: string, args: object): Promise<unknown> {
	const [group, action] = id.split('.');
	if (!group || !action || !Object.hasOwn(api, group))
		throw new Error('Missing group');
	const tree: unknown = Reflect.get(api, group);
	if (!tree || typeof tree !== 'object')
		throw new Error('Expected operation group');
	const method: unknown = Reflect.get(tree, action);
	if (typeof method !== 'function') throw new Error('Missing operation');
	return method(args);
}
it('checks every endpoint and uses a read for connection verification', () => {
	expect(Object.keys(endpointSchemas).sort()).toEqual(
		cases.map((t) => t.op).sort(),
	);
	expect(endpointMeta['users.ping'].riskLevel).toBe('read');
	expect(endpointSchemas['users.ping'].input.safeParse({}).success).toBe(true);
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
		expect(url.origin + url.pathname).toBe(
			'https://mandrillapp.com/api/1.4' + path,
		);
		expect(url.toString()).not.toContain(key);
		for (const [field, value] of Object.entries(test.query))
			expect(url.searchParams.getAll(field)).toEqual(
				Array.isArray(value) ? value.map(String) : [String(value)],
			);
		expect(init).toMatchObject({
			method,
			redirect: 'manual',
			credentials: 'omit',
		});
		const headers = new Headers(init?.headers);
		expect(headers.has('Authorization')).toBe(false);
		expect(JSON.parse(String(init?.body)).key).toBe(key);
		const { key: ignored, ...data } = JSON.parse(String(init?.body));
		expect(ignored).toBe(key);
		expect(data).toEqual(args.body ?? {});
	},
);
it('keeps provider failures and credentials out of errors and never retries an uncertain write', async () => {
	const item = cases.find((x) => x.risk !== 'read')!;
	wire.mockResolvedValueOnce(new Response(key, { status: 503 }));
	const err: unknown = await invoke(item.op, item.args).catch(
		(e: unknown) => e,
	);
	expect(err).toBeInstanceOf(ApiError);
	expect(err).toMatchObject({ status: 503 });
	expect(JSON.stringify(err) + String(err)).not.toContain(key);
	expect(wire).toHaveBeenCalledTimes(1);
});
it('fails closed on malformed success and surfaces long rate limits', async () => {
	wire
		.mockResolvedValueOnce(Response.json(null))
		.mockResolvedValueOnce(
			new Response(null, { status: 429, headers: { 'Retry-After': '80' } }),
		);
	await expect(api.users.ping({})).rejects.toThrow();
	await expect(api.users.ping({})).rejects.toMatchObject({
		status: 429,
		retryAfter: 80000,
	});
	expect(wire).toHaveBeenCalledTimes(2);
});
it('retries a short read throttle once', async () => {
	const t = cases.find((x) => x.op === 'users.ping')!;
	wire
		.mockResolvedValueOnce(
			new Response(null, { status: 429, headers: { 'retry-after': '0' } }),
		)
		.mockResolvedValueOnce(Response.json(t.reply));
	await expect(api.users.ping({})).resolves.toEqual(t.reply);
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

it('rejects service errors returned with HTTP 200 and protects the injected API key', async () => {
	wire.mockResolvedValueOnce(
		Response.json({ status: 'error', name: 'Invalid_Key', message: key }),
	);
	await expect(api.users.ping({})).rejects.toThrow('Invalid');
	expect(
		endpointSchemas['messages.send'].input.safeParse({
			body: { key, message: {} },
		}).success,
	).toBe(false);
	expect(endpointMeta['messages.send'].riskLevel).toBe('destructive');
});

it('accepts a delivered message with no rejection or queue reason', async () => {
	const reply = [
		{
			email: 'recipient@example.org',
			status: 'sent',
			reject_reason: null,
			queued_reason: null,
			_id: 'delivery-1',
		},
	];
	wire.mockResolvedValueOnce(Response.json(reply));
	await expect(
		api.messages.send({
			body: {
				message: {
					from_email: 'sender@example.org',
					to: [{ email: 'recipient@example.org' }],
					subject: 'Receipt',
					text: 'Order received',
				},
			},
		}),
	).resolves.toEqual(reply);
	expect(wire).toHaveBeenCalledTimes(1);
});
