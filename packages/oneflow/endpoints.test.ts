import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta, endpointSchemas } from './endpoints';
import type { routes } from './endpoints/routes';
import { oneflow } from './index';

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
const plugin = oneflow({
	key,
	userEmail: 'operator@example.com',
	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).oneflow.api;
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
	expect(endpointMeta['contracts.getContracts'].riskLevel).toBe('read');
	expect(
		endpointSchemas['contracts.getContracts'].input.safeParse({ limit: 1 })
			.success,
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
		expect(url.origin + url.pathname).toBe('https://api.oneflow.com/v1' + path);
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
		expect(headers.get('X-Oneflow-Api-Token')).toBe(key);
		if (test.path === '/accounts/me')
			expect(headers.has('X-Oneflow-User-Email')).toBe(false);
		if (test.path === '/contracts')
			expect(headers.get('X-Oneflow-User-Email')).toBe('operator@example.com');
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
	await expect(api.contracts.getContracts({ limit: 1 })).rejects.toThrow();
	await expect(api.contracts.getContracts({ limit: 1 })).rejects.toMatchObject({
		status: 429,
		retryAfter: 80000,
	});
	expect(wire).toHaveBeenCalledTimes(2);
});
it('retries a short read throttle once', async () => {
	const t = cases.find((x) => x.op === 'contracts.getContracts')!;
	wire
		.mockResolvedValueOnce(
			new Response(null, { status: 429, headers: { 'retry-after': '0' } }),
		)
		.mockResolvedValueOnce(Response.json(t.reply));
	await expect(api.contracts.getContracts({ limit: 1 })).resolves.toEqual(
		t.reply,
	);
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

it('does not pair a stored token with a different member from factory options', async () => {
	const resolve = plugin.keyBuilder!;
	const ctx: object = {
		tenantId: 'default',
		hasExplicitAccount: false,
		keys: { get_api_key: async () => key },
	};
	await expect(
		resolve(ctx as Parameters<typeof resolve>[0], 'endpoint'),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(endpointMeta['contracts.markContractAsSigned'].riskLevel).toBe(
		'destructive',
	);
});

it.each([
	{ id: 1, name: 'Team', party: { id: 4, name: 'Operations' } },
	{ id: 2, name: 'File', custom_id: 'file-4', contract_id: 5 },
	{ id: 3, result_id: 9, status: 'ready' },
	{ id: 4, contract_id: 10 },
])('preserves event subject fields for $id', async (subject) => {
	const reply = {
		actor: {},
		created_time: '2026-03-01T00:00:00Z',
		id: 1,
		type: 'contract:content_update',
		data: { subject, changes: [] },
	};
	wire.mockResolvedValueOnce(Response.json(reply));
	await expect(
		api.contracts.getContractEvent({ contract_id: 5, event_id: 1 }),
	).resolves.toEqual(reply);
});
it('returns download redirects without forwarding the Oneflow credentials', async () => {
	const url = 'https://files.example.org/document.pdf';
	const redirect = () =>
		new Response(null, { status: 302, headers: { location: url } });
	wire.mockResolvedValueOnce(redirect()).mockResolvedValueOnce(redirect());
	await expect(
		api.contracts.getContractFile({
			contract_id: 1,
			file_id: 3,
			download: true,
		}),
	).resolves.toEqual({ downloadUrl: url });
	await expect(
		api.templates.getTemplateFile({
			template_id: 1,
			file_id: 3,
			download: true,
		}),
	).resolves.toEqual({ downloadUrl: url });
	expect(wire).toHaveBeenCalledTimes(2);
	for (const [target, options] of wire.mock.calls) {
		expect(new URL(String(target)).hostname).toBe('api.oneflow.com');
		expect(options?.redirect).toBe('manual');
	}
});
it('rejects unexpected, absent or unsafe file redirects', async () => {
	for (const location of [
		'',
		'http://files.example.org/file',
		'https://user:password@files.example.org/file',
	]) {
		wire.mockResolvedValueOnce(
			new Response(null, { status: 302, headers: { location } }),
		);
		await expect(
			api.contracts.getContractFile({
				contract_id: 1,
				file_id: 3,
				download: true,
			}),
		).rejects.toThrow();
	}
	wire.mockResolvedValueOnce(
		new Response(null, {
			status: 302,
			headers: { location: 'https://files.example.org' },
		}),
	);
	await expect(
		api.contracts.getContractFile({ contract_id: 1, file_id: 3 }),
	).rejects.toMatchObject({ status: 302 });
});
it('refuses malformed or unbounded member emails before making a request', async () => {
	for (const userEmail of [
		'bad@localhost',
		'!@' + '!.'.repeat(5000) + '!',
		'x@x.org\r\nInvalid: header',
	]) {
		const guarded = createCorsair({ plugins: [oneflow({ key, userEmail })] })
			.oneflow.api;
		await expect(
			guarded.contracts.getContracts({ limit: 1 }),
		).rejects.toThrow();
	}
	expect(wire).not.toHaveBeenCalled();
});

it('validates signing times and email delivery addresses', () => {
	expect(
		endpointSchemas['contracts.markContractAsSigned'].input.safeParse({
			contract_id: 1,
			body: { mark_as_signed_date: 'example' },
		}).success,
	).toBe(false);
	expect(
		endpointSchemas['contracts.createParticipant'].input.safeParse({
			contract_id: 1,
			party_id: 3,
			body: { name: 'Example', delivery_channel: 'email' },
		}).success,
	).toBe(false);
});

it('blocks a comment that could notify participants without approval in cautious mode', async () => {
	const guarded = createCorsair({
		plugins: [
			oneflow({
				key,
				userEmail: 'operator@example.com',
				permissions: { mode: 'cautious' },
			}),
		],
	}).oneflow.api;
	const fixture = cases.find((item) => item.op === 'contracts.createComment')!;
	wire.mockResolvedValueOnce(Response.json(fixture.reply));
	// Without an approval database, a call that requires approval must stop.
	await expect(
		guarded.contracts.createComment({
			contract_id: 1,
			body: { body: 'Ready for review', participants: [{ participant_id: 2 }] },
		}),
	).rejects.toMatchObject({
		name: 'PermissionRequiredError',
		reason: 'policy',
	});
	expect(wire).not.toHaveBeenCalled();
});
