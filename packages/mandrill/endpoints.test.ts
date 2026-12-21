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
	// One table covers unrelated responses. Each endpoint parses its own fixture.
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

it('accepts generic message metadata and preserves recipient values', () => {
	const message = {
		from_email: 'sender@example.org',
		to: [{ email: 'recipient@example.org' }],
		metadata: { order_id: 'order-1', quantity: 2 },
		recipient_metadata: [
			{ rcpt: 'recipient@example.org', values: { region: 'west' } },
		],
	};
	expect(
		endpointSchemas['messages.send'].input.parse({ body: { message } }),
	).toEqual({ body: { message } });
	expect(
		endpointSchemas['messages.sendSms'].input.safeParse({
			body: { message: {} },
		}).success,
	).toBe(false);
});
it('allows email prefixes for listing only and parses custom DNS and webhook results', () => {
	const args = { body: { email: 'name' } };
	expect(endpointSchemas['allowlists.list'].input.safeParse(args).success).toBe(
		true,
	);
	expect(endpointSchemas['allowlists.add'].input.safeParse(args).success).toBe(
		false,
	);
	expect(
		endpointSchemas['ips.checkCustomDns'].output.parse({
			valid: false,
			error: null,
		}),
	).toEqual({ valid: false, error: null });
	expect(
		endpointSchemas['ips.checkCustomDns'].output.safeParse({ error: null })
			.success,
	).toBe(false);
	const hook = {
		id: 3,
		events: ['blacklist', 'whitelist'],
		last_error: null,
		last_sent_at: null,
	};
	expect(endpointSchemas['webhooks.update'].output.parse(hook)).toEqual(hook);
});

it.each([
	'messages.send',
	'messages.sendTemplate',
	'messages.sendMcTemplate',
] as const)(
	'%s accepts scalar metadata only, including on individual recipients',
	async (op) => {
		const to = 'recipient@example.org';
		const fields = {
			order_id: 'A3',
			amount: 18.5,
			is_trial: false,
			coupon: null,
		};
		const extra =
			op === 'messages.sendTemplate'
				? { template_name: 'receipt', template_content: [] }
				: op === 'messages.sendMcTemplate'
					? { mc_template_id: 7 }
					: {};
		const sendArgs = (metadata: object, values: object) => ({
			body: {
				...extra,
				message: {
					from_email: 'sender@example.org',
					to: [{ email: to }],
					subject: 'Order',
					text: 'Receipt',
					metadata,
					recipient_metadata: [{ rcpt: to, values }],
				},
			},
		});
		const valid = sendArgs(fields, fields);
		expect(endpointSchemas[op].input.parse(valid)).toEqual(valid);
		for (const nested of [{ order: { id: 'A3' } }, { order: ['A3'] }]) {
			await expect(invoke(op, sendArgs(nested, fields))).rejects.toThrow(
				'Invalid',
			);
			await expect(invoke(op, sendArgs(fields, nested))).rejects.toThrow(
				'Invalid',
			);
		}
		expect(wire).not.toHaveBeenCalled();
	},
);
