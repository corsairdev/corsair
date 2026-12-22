import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta, endpointSchemas } from './endpoints';
import type { routes } from './endpoints/routes';
import { printnode } from './index';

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
const plugin = printnode({ key, permissions: { mode: 'open' } });
const api = createCorsair({ plugins: [plugin] }).printnode.api;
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
	expect(endpointMeta['account.me'].riskLevel).toBe('read');
	expect(endpointSchemas['account.me'].input.safeParse({}).success).toBe(true);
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
		expect(url.origin + url.pathname).toBe('https://api.printnode.com' + path);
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
		expect(headers.get('Authorization')).toBe(
			'Basic ' + Buffer.from(key + ':').toString('base64'),
		);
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
	await expect(api.account.me({})).rejects.toThrow();
	await expect(api.account.me({})).rejects.toMatchObject({
		status: 429,
		retryAfter: 80000,
	});
	expect(wire).toHaveBeenCalledTimes(2);
});
it('retries a short read throttle once', async () => {
	const t = cases.find((x) => x.op === 'account.me')!;
	wire
		.mockResolvedValueOnce(
			new Response(null, { status: 429, headers: { 'retry-after': '0' } }),
		)
		.mockResolvedValueOnce(Response.json(t.reply));
	await expect(api.account.me({})).resolves.toEqual(t.reply);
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

it('submits the idempotency key in the header alone and never retries a print', async () => {
	wire.mockResolvedValueOnce(
		new Response(null, { status: 429, headers: { 'Retry-After': '0' } }),
	);
	await expect(
		api.jobs.create({
			idempotencyKey: 'order-1',
			body: {
				printerId: 22,
				title: 'Label',
				source: 'test',
				contentType: 'pdf_uri',
				content: 'https://example.org/label.pdf',
			},
		}),
	).rejects.toMatchObject({ status: 429 });
	expect(wire).toHaveBeenCalledTimes(1);
	const [url, init] = wire.mock.calls[0]!;
	expect(new Headers(init?.headers).get('X-Idempotency-Key')).toBe('order-1');
	expect(String(url) + String(init?.body)).not.toContain('order-1');
});

it('allows accounts without a credit balance', async () => {
	wire.mockResolvedValueOnce(Response.json({ id: 7, credits: null }));
	await expect(api.account.me({})).resolves.toEqual({ id: 7, credits: null });
});

it('accepts a scale reading with an unknown second mass and preserves its units', async () => {
	const sample = {
		deviceName: 'scale',
		deviceNum: 0,
		mass: [779000000, null],
		measurement: { lb: 2, oz: 10.32 },
	};
	wire.mockResolvedValueOnce(Response.json([sample]));
	await expect(api.scales.list({ computerId: 1 })).resolves.toEqual([sample]);
});
it('keeps receiver URLs and shared secrets out of webhook results', async () => {
	wire.mockResolvedValueOnce(
		Response.json([
			{ webhookId: 1, url: 'https://example.org/private', secret: key },
		]),
	);
	await expect(api.webhooks.list({})).resolves.toEqual([{ webhookId: 1 }]);
});

it('rejects flat job state histories and malformed nested devices', () => {
	expect(
		endpointSchemas['jobs.states'].output.safeParse([
			{ printJobId: 1, state: 'new' },
		]).success,
	).toBe(false);
	expect(
		endpointSchemas['jobs.list'].output.safeParse([
			{ id: 1, printer: { id: 3, computer: { id: 'invalid' } } },
		]).success,
	).toBe(false);
});
