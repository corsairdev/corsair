// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { endpointMeta, endpointSchemas } from './endpoints';
import { routes } from './endpoints/routes';

import { duffel } from './index';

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

const plugin = duffel({
	key,

	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).duffel.api;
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
	return new Response(
		status === 204 || data === null ? null : JSON.stringify(data),
		{ status },
	);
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
		expect(url.origin + url.pathname).toBe('https://api.duffel.com' + c.path);
		expect(init).toMatchObject({
			method: c.method,
			redirect: 'manual',
			credentials: 'omit',
		});
		const h = new Headers(init?.headers);
		expect(h.get('Authorization')).toBe('Bearer ' + key);
		expect(h.get('Accept')).toBe('application/json');
		expect(h.get('Content-Type')).toBe(
			['POST', 'PATCH', 'PUT'].includes(c.method) ? 'application/json' : null,
		);
		expect(h.get('Duffel-Version')).toBe('v2');
		expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
			c.args.body,
		);
		const query = Object.entries(c.args)
			.filter(
				([k]) => k !== 'body' && !routes[c.id].path.includes('{' + k + '}'),
			)
			.flatMap(([k, v]) =>
				(Array.isArray(v) ? v : [v]).map((x) => [k, String(x)]),
			);
		expect([...url.searchParams]).toEqual(query);
		expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
		mock.mockResolvedValueOnce(new Response('invalid JSON'));
		await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
		expect(mock).toHaveBeenCalledTimes(2);
	},
);

it('limits each credential fallback to an implicit default account', async () => {
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	const resolve = (s: object, keys?: object, op = 'airlines.list') =>
		plugin.keyBuilder!(
			{ ...s, keys, meteredOperationId: op } as never,
			'endpoint',
		);
	const saved = randomBytes(24).toString('hex');
	const stored = await resolve(scope, { get_api_key: async () => saved });
	expect(stored).toBe(saved);
	for (const s of [
		{},
		{ tenantId: 'default' },
		{ ...scope, tenantId: 'other' },
		{ ...scope, hasExplicitAccount: true },
	]) {
		await expect(resolve(s)).rejects.toThrow();
		await expect(
			resolve(s, { get_api_key: async () => null }),
		).rejects.toThrow();
	}

	expect(mock).not.toHaveBeenCalled();
});
it.each([301, 401, 403, 429, 500])(
	'preserves HTTP %i, hides echoed credentials and never repeats a mutation',
	async (status) => {
		const c = (cases.find((x) => x.risk === 'destructive') ?? cases[0])!;
		mock.mockResolvedValueOnce(
			new Response(key, { status, headers: { 'Retry-After': '120' } }),
		);
		const error = await call(c.id, c.args).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, retryAfter: 120000 });
		expect(JSON.stringify(error)).not.toContain(key);
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
it('rejects empty success bodies', async () => {
	const c = cases[0]!;
	mock.mockResolvedValueOnce(new Response(''));
	await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
});
it('supports descending offer sort values', () => {
	for (const sort of ['-total_amount', '-total_duration'])
		expect(
			endpointSchemas['offers.list'].input.safeParse({
				offer_request_id: 'orq_123',
				sort,
			}).success,
		).toBe(true);
});
it('uses bracketed dates and descending sorts', async () => {
	const c = cases.find((c) => c.id === 'orders.list')!;
	mock.mockResolvedValueOnce(reply(c.response, 200));
	await call(c.id, {
		created_at: { after: '2026-11-05' },
		sort: '-created_at',
	});
	const q = new URL(String(mock.mock.calls[0]?.[0])).searchParams;
	expect(q.get('created_at[after]')).toBe('2026-11-05');
	expect(q.get('sort')).toBe('-created_at');
	expect(
		endpointSchemas['orderChangeOffers.listForRequest'].input.safeParse({
			order_change_request_id: 'ocr_1',
			sort: '-change_total_amount',
		}).success,
	).toBe(true);
});
it.each(['partialOfferRequests.get', 'partialOfferRequests.getFares'] as const)(
	'repeats the selection for each slice on %s',
	async (id) => {
		const c = cases.find((x) => x.id === id)!;
		mock.mockResolvedValueOnce(reply(c.response, c.status));
		await call(id, {
			id: 'prq_1',
			'selected_partial_offer[]': ['off_1', 'off_2'],
		});
		const query = new URL(String(mock.mock.calls[0]![0])).searchParams;
		expect(query.getAll('selected_partial_offer[]')).toEqual([
			'off_1',
			'off_2',
		]);
	},
);
it('rejects missing response objects unless the API documents an empty success', () => {
	const allowed = new Set<string>([]);
	for (const { id } of cases)
		if (!allowed.has(id))
			expect({
				id,
				accepted: endpointSchemas[id].output.safeParse({}).success,
			}).toEqual({ id, accepted: false });
});
it('warns after a write loses its connection', async () => {
	const c = cases.find((x) => x.risk !== 'read' && x.method !== 'GET')!;
	mock.mockRejectedValueOnce(new Error('connection reset'));
	await expect(call(c.id, c.args)).rejects.toThrow(
		'Check the outcome before retrying',
	);
});
it('keeps vendor content and customer map keys while removing credential fields', async () => {
	const c = cases.find((x) => x.id === 'airlines.list')!;
	const content = {
		description: 'sample',
		request_body: 'request',
		headers: { title: 'test' },
		metadata: {
			token: 'label',
			'reset-password': 'notify',
			secret: 'preference',
		},
		flags: { client_key: true },
	};
	mock.mockResolvedValueOnce(
		reply({ ...(c.response as object), ...content, client_key: key }, 200),
	);
	const result = await call(c.id, c.args);
	expect(result).toMatchObject(content);
	expect(JSON.stringify(result)).not.toContain(key);
});
it('encodes punctuation in a single resource ID', async () => {
	const c = cases.find((x) => x.id === 'airlines.get')!;
	mock.mockResolvedValueOnce(reply(c.response, c.status));
	await call(c.id, { ...c.args, id: 'part%?#' });
	expect(String(mock.mock.calls[0]?.[0])).toContain('part%25%3F%23');
});
it('accepts an empty 200 on a no-content operation', async () => {
	const c = cases.find((x) => x.status === 204)!;
	mock.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(await call(c.id, c.args)).toBeNull();
});
it('runs the Connect read with a temporary stored account', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'duffel');
		const account = createCorsair({
			plugins: [duffel()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		}).duffel;
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		mock.mockResolvedValueOnce(reply(cases[0]!.response, 200));
		expect(await account.api.airlines.list({ limit: 1 })).toBeDefined();
	} finally {
		cleanup();
	}
});
it('rejects a malformed credential without echoing it', async () => {
	const bad = key + '\ninvalid';
	const account = createCorsair({ plugins: [duffel({ key: bad })] }).duffel;
	const error = await account.api.airlines
		.list({ limit: 1 })
		.catch((e: unknown) => e);
	expect(error).toBeInstanceOf(Error);
	expect(String(error)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});
it('reports only fixed provider error codes', async () => {
	const c = cases[0]!;
	mock.mockResolvedValueOnce(
		reply({ code: 'bad_request', message: 'private customer' }, 400),
	);
	const error = await call(c.id, c.args).catch((e: unknown) => e);
	expect(String(error)).toContain('bad_request');
	expect(String(error)).not.toMatch(/private customer|Check the outcome/);
});
it('preserves customer text verbatim, including reset templates and codes', async () => {
	const c = cases.find((v) => v.id === 'airlines.list')!;
	const text =
		'https://example.com/reset-password/{{token}}?token=abc your verification code is 123456';
	mock.mockResolvedValueOnce(
		reply({ ...(c.response as object), detail: text }, 200),
	);
	expect(await call(c.id, c.args)).toMatchObject({ detail: text });
});

it('R9 creates a hold with no payments and refuses an empty instant order', async () => {
	const c = cases.find((x) => x.id === 'orders.create')!;
	const { payments: _payments, ...data } = (
		c.args.body as { data: Record<string, unknown> }
	).data;
	const schema = endpointSchemas[c.id].input;
	expect(
		schema.safeParse({ body: { data: { ...data, type: 'instant' } } }).success,
	).toBe(false);
	data.type = 'hold';
	expect(
		schema.safeParse({ body: { data: { ...data, payments: [] } } }).success,
	).toBe(false);
	mock.mockResolvedValueOnce(reply(c.response, 200));
	await call(c.id, { body: { data } });
	expect(
		JSON.parse(String(mock.mock.calls[0]![1]?.body)).data,
	).not.toHaveProperty('payments');
});
it.each(['orders.create', 'bookings.create'] as const)(
	'R9 treats a confirmed or pending %s as a success',
	async (id) => {
		const c = cases.find((c) => c.id === id)!;
		const data = {
			message:
				'The booking has been confirmed. It will appear in the system soon.',
		};
		mock
			.mockResolvedValueOnce(reply({ data }, 200))
			.mockResolvedValueOnce(new Response(null, { status: 202 }));
		expect(await call(id, c.args)).toEqual({ data, status: 'confirmed' });
		expect(await call(id, c.args)).toMatchObject({ status: 'pending' });
		expect(mock).toHaveBeenCalledTimes(2);
	},
);
it('R9 exposes both Stays searches as reads', () => {
	for (const k of ['search.staysSearch', 'searchResult.fetchAllRates'])
		expect(Reflect.get(endpointMeta, k)?.riskLevel).toBe('read');
});
it('R9 order metadata edits cannot change who manages an order', () => {
	const metadata = { source: 'booking' };
	expect(
		endpointSchemas['orders.update'].input.safeParse({
			id: 'ord_1',
			body: { data: { metadata } },
		}).success,
	).toBe(true);
	expect(
		endpointSchemas['orders.update'].input.safeParse({
			id: 'ord_1',
			body: { data: { metadata, users: ['u1'] } },
		}).success,
	).toBe(false);
	expect(Reflect.get(endpointMeta, 'orders.updateUsers')?.riskLevel).toBe(
		'destructive',
	);
});
it('R9 returns the rejection type and code without passenger data', async () => {
	const c = cases.find((x) => x.id === 'orders.create')!;
	mock.mockResolvedValueOnce(
		reply(
			{
				errors: [
					{
						type: 'validation_error',
						code: 'offer_expired',
						message: 'private name',
					},
				],
			},
			422,
		),
	);
	const err = String(await call(c.id, c.args).catch((e: unknown) => e));
	expect(err).toContain('offer_expired');
	expect(err).toContain('validation_error');
	expect(err).not.toMatch(/private name|Check the outcome/);
});
it('reports the first invalid input path without echoing its value', async () => {
	const c = cases.find((x) =>
		Object.keys(x.args).some(
			(k) =>
				typeof x.args[k] === 'string' &&
				routes[x.id].path.includes('{' + k + '}'),
		),
	);
	if (!c) return;
	const field = Object.keys(c.args).find((k) =>
		routes[c.id].path.includes('{' + k + '}'),
	)!;
	const error = String(
		await call(c.id, { ...c.args, [field]: { label: 'hidden-value' } }).catch(
			(err: unknown) => err,
		),
	);
	expect(error).toContain(field);
	expect(error).not.toContain('hidden-value');
	expect(mock).not.toHaveBeenCalled();
});
it.each([500, 502, 503, 504])(
	'warns before retrying an uncertain booking after %i',
	async (status) => {
		const c = cases.find((x) => x.id === 'orders.create')!;
		mock.mockResolvedValueOnce(
			reply({ errors: [{ code: 'airline_error' }] }, status),
		);
		const error = String(await call(c.id, c.args).catch((e: unknown) => e));
		expect(error.includes('Check the outcome')).toBe(status !== 503);
	},
);
