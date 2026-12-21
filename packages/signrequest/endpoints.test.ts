import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta, endpointSchemas } from './endpoints';
import type { routes } from './endpoints/routes';
import { signrequest } from './index';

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
const plugin = signrequest({ key, permissions: { mode: 'open' } });
const api = createCorsair({ plugins: [plugin] }).signrequest.api;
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
	expect(endpointMeta['teams.list'].riskLevel).toBe('read');
	expect(endpointSchemas['teams.list'].input.safeParse({}).success).toBe(true);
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
			'https://signrequest.com/api/v1' + path,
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
		expect(headers.get('Authorization')).toBe('Token ' + key);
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
	await expect(api.teams.list({})).rejects.toThrow();
	await expect(api.teams.list({})).rejects.toMatchObject({
		status: 429,
		retryAfter: 80000,
	});
	expect(wire).toHaveBeenCalledTimes(2);
});
it('retries a short read throttle once', async () => {
	const t = cases.find((x) => x.op === 'teams.list')!;
	wire
		.mockResolvedValueOnce(
			new Response(null, { status: 429, headers: { 'retry-after': '0' } }),
		)
		.mockResolvedValueOnce(Response.json(t.reply));
	await expect(api.teams.list({})).resolves.toEqual(t.reply);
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

it('requires a document source before creation or an immediate invitation', () => {
	expect(
		endpointSchemas['documents.create'].input.safeParse({
			body: { name: 'Proposal' },
		}).success,
	).toBe(false);
	expect(
		endpointSchemas['documents.create'].input.safeParse({
			body: { file_from_url: 'http://example.org/unsafe' },
		}).success,
	).toBe(false);
	expect(endpointMeta['signrequestQuickCreate.create'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).not.toHaveBeenCalled();
});

it('allows partial edits without weakening creation requirements', () => {
	const team = { subdomain: 'review', body: { name: 'New name' } };
	expect(
		endpointSchemas['teams.partialUpdate'].input.safeParse(team).success,
	).toBe(true);
	expect(
		endpointSchemas['teams.create'].input.safeParse({ body: team.body })
			.success,
	).toBe(false);
	const hook = { uuid: '123', body: { event_type: 'signed' } };
	expect(
		endpointSchemas['webhooks.partialUpdate'].input.safeParse(hook).success,
	).toBe(true);
	expect(endpointSchemas['webhooks.update'].input.safeParse(hook).success).toBe(
		false,
	);
});
it('accepts a frontend selector on input and omits it from returned documents', () => {
	const body = {
		file_from_url: 'https://example.org/contract.pdf',
		frontend_id: key,
	};
	expect(endpointSchemas['documents.create'].input.parse({ body })).toEqual({
		body,
	});
	const doc = { user: null, signrequest: null, signing_log: null };
	const event = { signer: null, document: { ...doc, frontend_id: key } };
	expect(endpointSchemas['events.get'].output.parse(event)).toEqual({
		signer: null,
		document: doc,
	});
	expect(
		endpointSchemas['documents.get'].output.parse({ ...doc, frontend_id: key }),
	).toEqual(doc);
});

it('rejects spreadsheet exports before issuing a JSON request', async () => {
	for (const format of ['xls', 'csv'])
		await expect(invoke('documentsSearch.list', { format })).rejects.toThrow(
			'Invalid',
		);
	expect(wire).not.toHaveBeenCalled();
});
