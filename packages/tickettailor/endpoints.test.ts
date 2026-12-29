// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import type { z } from 'zod';
import { endpointMeta, endpoints } from './endpoints';
import {
	tickettailorEndpointInputSchemas as inputs,
	tickettailor,
} from './index';

type Fixture = {
	[K in keyof typeof inputs]: {
		id: K;
		method: string;
		path: string;
		risk: string;
		args: z.input<(typeof inputs)[K]>;
		query: Record<string, string>;
		form: [string, string][] | null;
		output: string;
	};
}[keyof typeof inputs];
const cases: Fixture[] = JSON.parse(
	readFileSync(join(__dirname, 'wire-cases.json'), 'utf8'),
);
// Ticket Tailor OpenAPI examples from developers.tickettailor.com/docs/api/.
// List and receipt examples use the documented item and field examples.
// Remove access codes and substitute URLs and email addresses in fixtures.
const examples: Record<string, unknown> = JSON.parse(
	readFileSync(join(__dirname, 'response-examples.json'), 'utf8'),
);
const key = randomBytes(24).toString('hex');
const secret = randomBytes(32).toString('hex');
const plugin = tickettailor({ key, webhookSecret: secret });
const mock = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('Unexpected network call'));
afterEach(() =>
	mock.mockReset().mockRejectedValue(new Error('Unexpected network call')),
);
afterAll(() => mock.mockRestore());

// Fixtures include deliberately malformed inputs. Resolve the public operation
// at runtime and let its own schema validate the values and response.
function call(id: Fixture['id'], args: object): Promise<unknown> {
	const [group, action] = id.split('.');
	if (!group || !action || !Object.hasOwn(endpoints, group))
		throw new Error('Missing fixture group');
	const resource: unknown = Reflect.get(endpoints, group);
	if (
		!resource ||
		typeof resource !== 'object' ||
		!Object.hasOwn(resource, action)
	)
		throw new Error('Missing fixture operation');
	const method: unknown = Reflect.get(resource, action);
	if (typeof method !== 'function') throw new Error('Expected an endpoint');
	return method({ key }, args);
}
const reply = (data: unknown, status = 200) =>
	new Response(JSON.stringify(data), { status });
it('covers every documented endpoint and role', () => {
	expect(cases).toHaveLength(85);
	expect(cases.map((c) => c.id).sort()).toEqual(
		Object.keys(endpointMeta).sort(),
	);
	expect(new Set(cases.map((c) => c.output))).toEqual(
		new Set(Object.keys(examples)),
	);
});
it.each(cases)(
	'$id validates the reference response and wire format',
	async (c) => {
		expect(inputs[c.id].safeParse(c.args).success).toBe(true);
		const example = examples[c.output];
		mock.mockResolvedValueOnce(
			reply(example, c.id.endsWith('.create') ? 201 : 200),
		);
		expect(await call(c.id, c.args)).toEqual(example);
		expect(mock).toHaveBeenCalledTimes(1);
		const [url, init] = mock.mock.calls[0]!;
		const target = new URL(String(url));
		expect(target.origin + target.pathname).toBe(
			'https://api.tickettailor.com' + c.path,
		);
		expect(Object.fromEntries(target.searchParams)).toEqual(c.query);
		expect(init).toMatchObject({
			method: c.method,
			redirect: 'manual',
			credentials: 'omit',
		});
		const headers = new Headers(init?.headers);
		expect(headers.get('Authorization')).toBe(
			c.id === 'account.ping'
				? null
				: 'Basic ' + Buffer.from(key + ':').toString('base64'),
		);
		expect(headers.get('Accept')).toBe('application/json');
		if (c.form) {
			expect(headers.get('Content-Type')).toBe(
				'application/x-www-form-urlencoded',
			);
			expect([...new URLSearchParams(String(init?.body))].sort()).toEqual(
				c.form.slice().sort(),
			);
		} else expect(init?.body).toBeUndefined();
		expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
		mock.mockResolvedValueOnce(reply({}));
		await expect(call(c.id, c.args)).rejects.toThrow(/Invalid or empty/);
	},
);

it('prefers stored credentials for each purpose and isolates tenants, explicit accounts and older SDKs', async () => {
	const resolve = (
		scope: object,
		source: 'endpoint' | 'webhook',
		keys?: object,
	) => plugin.keyBuilder!({ ...scope, keys } as never, source);
	const local = { tenantId: 'default', hasExplicitAccount: false };
	const storedKey = randomBytes(12).toString('hex');
	const storedSecret = randomBytes(12).toString('hex');
	const keys = {
		get_api_key: async () => storedKey,
		get_webhook_signature: async () => storedSecret,
	};
	expect(await resolve(local, 'endpoint')).toBe(key);
	expect(await resolve(local, 'webhook')).toBe(secret);
	for (const scope of [
		{},
		{ tenantId: 'default' },
		{ ...local, tenantId: 'other' },
		{ ...local, hasExplicitAccount: true },
	]) {
		await expect(resolve(scope, 'endpoint')).rejects.toThrow();
		await expect(resolve(scope, 'webhook')).rejects.toThrow();
		expect(await resolve(scope, 'endpoint', keys)).toBe(storedKey);
		expect(await resolve(scope, 'webhook', keys)).toBe(storedSecret);
	}
	expect(await resolve(local, 'endpoint', keys)).toBe(storedKey);
	expect(await resolve(local, 'webhook', keys)).toBe(storedSecret);
	await expect(
		resolve(local, 'endpoint', {
			get_api_key: async () => {
				throw new Error('storage unavailable');
			},
		}),
	).rejects.toThrow('storage unavailable');
});

it('runs the live read path against temporary encrypted account storage', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'tickettailor');
		const { tickettailor: account } = createCorsair({
			plugins: [tickettailor()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		mock.mockResolvedValueOnce(
			reply({ ...(examples.responseApiKey as object), api_key: key, secret }),
		);
		expect(await account.api.account.getApiKey({})).toEqual(
			examples.responseApiKey,
		);
		expect(
			new Headers(mock.mock.calls[0]?.[1]?.headers).get('Authorization'),
		).toBe('Basic ' + Buffer.from(key + ':').toString('base64'));
	} finally {
		cleanup();
	}
});

it('preserves empty pages, zero quantities, boolean false and pagination cursors', async () => {
	const empty = { data: [], links: { next: null, previous: null } };
	mock.mockResolvedValueOnce(reply(empty));
	expect(
		await call('events.list', {
			starting_after: 'ev_123',
			status: 'draft,published',
			limit: 100,
		}),
	).toEqual(empty);
	expect(
		Object.fromEntries(new URL(String(mock.mock.calls[0]?.[0])).searchParams),
	).toEqual({
		starting_after: 'ev_123',
		status: 'draft,published',
		limit: '100',
	});
	mock.mockResolvedValueOnce(reply(examples.responseHold));
	await call('holds.update', {
		hold_id: 'ho_1',
		body: { ticket_type_id: { tt_123: 0 } },
	});
	expect(String(mock.mock.calls[1]?.[1]?.body)).toBe(
		'ticket_type_id%5Btt_123%5D=0',
	);
	mock.mockResolvedValueOnce(reply(examples.responseEventOccurrence));
	await call('occurrences.update', {
		event_series_id: 'es_1',
		event_occurrence_id: 'ev_1',
		body: { hidden: false },
	});
	expect(String(mock.mock.calls[2]?.[1]?.body)).toBe('hidden=false');
});

it('removes access codes even in expanded resources', async () => {
	mock.mockResolvedValueOnce(
		reply({
			id: 'ev_123',
			access_code: secret,
			extra: { access_code: secret, label: 'A' },
		}),
	);
	expect(await call('events.get', { event_id: 'ev_123' })).toEqual({
		id: 'ev_123',
		extra: { label: 'A' },
	});
});

it('rejects unsafe identifiers and incorrect inputs before sending', async () => {
	for (const event_id of [
		'',
		'..',
		'a/b',
		'bad?url',
		'x%2Fy',
		'//example.com',
	]) {
		await expect(call('events.get', { event_id })).rejects.toThrow('Invalid');
	}
	for (const body of [
		{},
		{ full_name: 'Test' },
		{ full_name: 'Test', hold_id: 'ho_1', event_id: 'ev_2' },
		{ full_name: 'Test', hold_id: 'ho_1', send_email: true },
	]) {
		await expect(call('issuedTickets.create', { body })).rejects.toThrow(
			'Invalid',
		);
	}
	await expect(call('events.list', { limit: 101 })).rejects.toThrow('Invalid');
	await expect(
		call('orders.update', { order_id: 'or_1', body: {} }),
	).rejects.toThrow('Invalid');
	await expect(
		call('holds.update', {
			hold_id: 'ho_1',
			body: { ticket_type_id: { 'tt_1][foo': 1 } },
		}),
	).rejects.toThrow('Invalid');
	expect(mock).not.toHaveBeenCalled();
});

it.each([301, 401, 403, 429, 500])(
	'preserves HTTP %i and Retry-After without provider echoes or follow-up requests',
	async (status) => {
		const email = 'buyer@example.com';
		mock.mockResolvedValueOnce(
			new Response(JSON.stringify({ key, email }), {
				status,
				headers: { 'Retry-After': '7', Location: 'https://example.com' },
			}),
		);
		const error = await call('orders.list', { email }).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, retryAfter: 7000 });
		expect(JSON.stringify(error)).not.toContain(email);
		expect(JSON.stringify(error)).not.toContain(key);
		expect(mock).toHaveBeenCalledTimes(1);
	},
);

it('does not retry a write after a timeout or invalid success', async () => {
	mock
		.mockRejectedValueOnce(new Error(secret))
		.mockResolvedValueOnce(new Response(''));
	const args = { order_id: 'or_123' };
	await expect(call('orders.confirmPayment', args)).rejects.toThrow(/outcome/);
	await expect(call('orders.confirmPayment', args)).rejects.toThrow(/outcome/);
	expect(mock).toHaveBeenCalledTimes(2);
});

it('calls only the public ping without an API key', async () => {
	const { tickettailor: account } = createCorsair({
		plugins: [tickettailor()],
	});
	mock.mockResolvedValueOnce(reply({ version: '1.0' }));
	expect(await account.api.account.ping({})).toEqual({ version: '1.0' });
	expect(
		new Headers(mock.mock.calls[0]?.[1]?.headers).has('Authorization'),
	).toBe(false);
	await expect(account.api.account.getApiKey({})).rejects.toThrow();
	expect(mock).toHaveBeenCalledTimes(1);
});

it('passes only the known key-inspection refusal to Connect', async () => {
	const message = 'You do not have permission to perform the request.';
	const error = { error_code: 'FORBIDDEN', message, hint: secret };
	mock
		.mockResolvedValueOnce(reply(error, 403))
		.mockResolvedValueOnce(reply(error, 403))
		.mockResolvedValueOnce(reply({ ...error, message: secret }, 403));
	const refusal = await call('account.getApiKey', {}).catch((e: unknown) => e);
	expect(refusal).toMatchObject({ status: 403, body: { message } });
	expect(JSON.stringify(refusal)).not.toContain(secret);
	await expect(call('orders.list', {})).rejects.toMatchObject({
		status: 403,
		body: undefined,
	});
	await expect(call('account.getApiKey', {})).rejects.toMatchObject({
		status: 403,
		body: undefined,
	});
});

it('encodes signed quantity changes and a discount removal without losing the plus sign', async () => {
	mock.mockResolvedValueOnce(reply(examples.responseTicketType));
	await call('ticketTypes.update', {
		event_series_id: 'es_1',
		ticket_type_id: 'tt_1',
		body: { modify_quantity: '+5', discounts: { di_123: '0' } },
	});
	const form = String(mock.mock.calls[0]?.[1]?.body);
	expect(form).toContain('modify_quantity=%2B5');
	expect(form).toContain('discounts%5Bdi_123%5D=0');
});

it('validates date ranges, membership terms and permanent product settings locally', async () => {
	await expect(
		call('membershipTypes.create', {
			body: {
				name: 'Season',
				valid_from_type: 'relative',
				valid_to_type: 'relative',
			},
		}),
	).rejects.toThrow('Invalid');
	await expect(
		call('membershipTypes.create', {
			body: {
				name: 'Season',
				valid_from_type: 'fixed',
				valid_to_type: 'relative',
				valid_to_interval_days: 365,
			},
		}),
	).rejects.toThrow('Invalid');
	await expect(
		call('occurrences.create', {
			event_series_id: 'es_1',
			body: { start_date: '2030-02-30', end_date: '2030-03-01' },
		}),
	).rejects.toThrow('Invalid');
	await expect(
		call('products.update', {
			product_id: 'pr_1',
			body: { membership_type_id: 'mt_1' },
		}),
	).rejects.toThrow('Invalid');
	await expect(
		call('products.create', {
			body: {
				name: 'Product',
				price: 100,
				membership_type_id: 'mt_1',
				voucher_id: 'vo_1',
			},
		}),
	).rejects.toThrow('Invalid');
	expect(mock).not.toHaveBeenCalled();
});
