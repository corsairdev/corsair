import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import type { OperationId } from './endpoints';
import { endpointMeta, endpointSchemas } from './endpoints';
import type { Route } from './endpoints/routes';
import { routes } from './endpoints/routes';
import { plugandpay } from './index';

// Any JSON the vendor documents. The table is read at runtime, so nothing stricter is known.
type Json = unknown;
// Requests and replies taken from the vendor's reference, kept apart from the route table.
const wire: {
	id: OperationId;
	args: object;
	method: string;
	path: string;
	query: string[][];
	body: Json;
	response: Json;
	status: number;
	risk: string;
	contentType?: string;
	accept?: string;
	/** What the reads before the change answer, for calls that look first. */
	before?: Json[];
}[] = JSON.parse(readFileSync(join(__dirname, 'wire.json'), 'utf8'));
const options = { key: 'fixture' };
const plugin = plugandpay({ ...options, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// The table covers every operation, so calls are looked up by name, past the typed tree.
const api = app.plugandpay.api as unknown as Record<
	string,
	Record<string, (args: Json) => Promise<Json>>
>;
function call(id: string, args: Json) {
	const [group = '', verb = ''] = id.split('.');
	return api[group]![verb]!(args);
}
// Any JSON the vendor documents.
const vendorReply = (data: Json, status = 200) =>
	data === null
		? new Response(null, { status })
		: Response.json(data, { status });
const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const reads = (c: (typeof wire)[number]) => {
	for (const reply of c.before ?? [])
		mock.mockResolvedValueOnce(vendorReply(reply));
};
const row = (id: OperationId) => wire.find((c) => c.id === id)!;
const read = row('taxRates.list');
const change = wire.find((c) => c.risk === 'destructive')!;

describe('requests and replies', () => {
	it.each(wire)('$id sends $method $path', async (c) => {
		reads(c);
		mock.mockResolvedValueOnce(vendorReply(c.response, c.status));
		expect(await call(c.id, c.args)).toEqual(c.response);
		expect(mock).toHaveBeenCalledTimes((c.before?.length ?? 0) + 1);
		const [target, init] = mock.mock.calls.at(-1)!;
		const url = new URL(String(target));
		expect(url.origin + url.pathname).toBe(
			'https://api.plugandpay.com/v2' + c.path,
		);
		expect([...url.searchParams].sort()).toEqual([...c.query].sort());
		expect(init?.method).toBe(c.method);
		expect(init?.redirect).toBe('error');
		const headers = new Headers(init?.headers);
		for (const [name, value] of Object.entries({
			Authorization: 'Bearer fixture',
			'User-Agent': 'CustomApiCall/2',
		}))
			expect(headers.get(name)).toBe(value);
		expect(headers.get('Accept')).toBe(c.accept ?? 'application/json');
		expect(headers.get('Content-Type')).toBe(
			c.body === null ? null : (c.contentType ?? 'application/json'),
		);
		expect(init?.body ? JSON.parse(String(init.body)) : null).toEqual(c.body);
		expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
	});

	it('covers every operation', () => {
		expect(wire.map((c) => c.id).sort()).toEqual(
			Object.keys(endpointSchemas).sort(),
		);
	});
});

describe('credentials', () => {
	const build = async (ctx: object) =>
		plugin.keyBuilder!(
			{ tenantId: 'default', authType: 'api_key', ...ctx } as never,
			'endpoint',
		);

	it('prefers the saved key and keeps option values with the default account', async () => {
		expect(
			await build({
				hasExplicitAccount: false,
				keys: { get_api_key: async () => 'saved' },
			}),
		).toContain('saved');
		for (const scope of [
			{ hasExplicitAccount: true },
			{ hasExplicitAccount: false, tenantId: 'another' },
		])
			await expect(build(scope)).rejects.toThrow();
	});

	it('refuses a key that could not be sent as a header, without repeating it', async () => {
		const failure = await build({
			hasExplicitAccount: false,
			keys: { get_api_key: async () => 'pasted\nkey' },
		}).catch((error: Error) => error);
		expect(failure).toBeInstanceOf(Error);
		expect(String(failure)).not.toContain('pasted');
		expect(mock).not.toHaveBeenCalled();
	});
});

describe('errors', () => {
	it('keeps the status, the wait and the short code, never the vendor text', async () => {
		mock.mockResolvedValueOnce(
			Response.json(
				{
					message: 'alex@example.org',
					errors: { 'billing.address': ['alex@example.org'] },
				},
				{
					status: 429,
					headers: { 'Retry-After': '75' },
				},
			),
		);
		const failure = await call(read.id, read.args).catch((e: Error) => e);
		expect(failure).toMatchObject({ status: 429, retryAfter: 75_000 });
		expect(String(failure)).toContain('rate limit');
		expect(String(failure)).toContain('check billing.address');
		expect(String(failure)).not.toContain('alex@example.org');
	});

	it('keeps the status when the text of an error breaks off', async () => {
		const broken = new ReadableStream({
			start: (stream) => stream.error(new Error('cut off')),
		});
		mock.mockResolvedValueOnce(
			new Response(broken, { status: 429, headers: { 'Retry-After': '75' } }),
		);
		await expect(call(read.id, read.args)).rejects.toMatchObject({
			status: 429,
			retryAfter: 75_000,
		});
	});

	it('retries a throttled read, not a change', async () => {
		mock
			.mockResolvedValueOnce(
				new Response('', { status: 429, headers: { 'Retry-After': '0' } }),
			)
			.mockResolvedValueOnce(vendorReply(read.response));
		expect(await call(read.id, read.args)).toEqual(read.response);
		mock
			.mockReset()
			.mockImplementation(async () => new Response('', { status: 429 }));
		await expect(call(change.id, change.args)).rejects.toMatchObject({
			status: 429,
		});
		expect(mock).toHaveBeenCalledTimes(1);
	});

	it('takes a blank reply or any JSON as done, and says when it can not be read', async () => {
		for (const c of wire) {
			const route: Route = routes[c.id];
			if (!route.empty) continue;
			expect(c.risk).not.toBe('read');
			for (const body of ['', '{}', 'true', '{"note":"x"}', '{"errors":{}}']) {
				reads(c);
				mock.mockResolvedValueOnce(new Response(body, { status: 200 }));
				await call(c.id, c.args);
			}
			for (const body of ['<html>ok</html>', '{"note":']) {
				reads(c);
				mock.mockResolvedValueOnce(new Response(body, { status: 200 }));
				await expect(call(c.id, c.args)).rejects.toThrow('accepted the change');
			}
			// Not a success, whatever the status says.
			for (const body of [
				'{"error":"x"}',
				'{"errors":["x"]}',
				'{"errors":{"name":["x"]}}',
			]) {
				reads(c);
				mock.mockResolvedValueOnce(new Response(body, { status: 200 }));
				await expect(call(c.id, c.args)).rejects.toMatchObject({ status: 422 });
			}
		}
	});

	it('never reports an accepted change as a plain failure', async () => {
		for (const c of wire.filter((row) => row.risk !== 'read')) {
			reads(c);
			mock.mockResolvedValueOnce(new Response('{"cut', { status: 200 }));
			await expect(call(c.id, c.args)).rejects.toThrow(
				/accepted the change.*Check the outcome before retrying/,
			);
		}
	});

	it('says to check the outcome when a change may have gone through', async () => {
		mock.mockRejectedValueOnce(new Error('socket hang up'));
		await expect(call(change.id, change.args)).rejects.toThrow(
			'Check the outcome before retrying',
		);
		mock.mockResolvedValueOnce(new Response('', { status: 502 }));
		await expect(call(change.id, change.args)).rejects.toThrow(
			'Check the outcome before retrying',
		);
		mock.mockResolvedValueOnce(new Response('', { status: 404 }));
		await expect(call(change.id, change.args)).rejects.not.toThrow(
			'Check the outcome',
		);
	});

	it('names a wrong input field without its value', async () => {
		await expect(
			call(read.id, { ...read.args, unexpected: 'private' }),
		).rejects.toThrow('Invalid Plug&Pay taxRates.list input at request');
		expect(mock).not.toHaveBeenCalled();
	});
});

describe('Plug&Pay behaviour', () => {
	it('accepts every example reply in the reference', () => {
		const examples: { id: OperationId; output: Json }[] = JSON.parse(
			readFileSync(join(__dirname, 'examples.json'), 'utf8'),
		);
		expect(examples.length).toBeGreaterThan(0);
		for (const { id, output } of examples) {
			const parsed = endpointSchemas[id].output.safeParse(output);
			expect([id, parsed.error?.issues ?? []]).toEqual([id, []]);
		}
	});

	it('leaves out the webhook key of a rule and keeps the rest', async () => {
		const rule = {
			id: 45,
			name: 'Orders',
			action_data: { hook_url: 'https://x.test', api_key: 'private' },
		};
		mock.mockResolvedValueOnce(vendorReply({ data: [rule] }));
		const reply = await app.plugandpay.api.rules.list({});
		expect(JSON.stringify(reply)).not.toContain('private');
		expect(reply.data[0]?.action_data).toEqual({ hook_url: 'https://x.test' });
	});

	it('writes yes and no filters as true and false', async () => {
		mock.mockResolvedValueOnce(vendorReply({ data: [] }));
		await app.plugandpay.api.orders.list({ has_tax: false });
		expect(String(mock.mock.calls[0]?.[0])).toContain('has_tax=false');
	});

	it('sends the ID of an extra offer in the body', async () => {
		mock.mockResolvedValueOnce(vendorReply({ data: { id: 3 } }));
		await app.plugandpay.api.orderBumps.update({
			id: 55,
			bump_id: 3,
			title: 'Add stickers',
		});
		const [url, init] = mock.mock.calls[0]!;
		expect(String(url)).toContain('/checkouts/55/order-bumps');
		expect(JSON.parse(String(init?.body))).toEqual({
			id: 3,
			title: 'Add stickers',
		});
	});

	it('refuses a list reply without a list', async () => {
		mock.mockResolvedValueOnce(Response.json({}));
		await expect(app.plugandpay.api.orders.list({})).rejects.toThrow(
			'does not recognise',
		);
	});

	it('keeps prices, stock and order comments out of the quiet edits', () => {
		const refuses = (id: OperationId, input: object) =>
			expect(endpointSchemas[id].input.safeParse(input).success).toBe(false);
		refuses('products.editDetails', { id: 1, stock: { value: 1 } });
		refuses('products.create', { title: 'A', in_marketplace: true });
		refuses('orders.setTags', { id: 1, payment: { status: 'paid' } });
		// An empty list here would delete every comment on the order.
		refuses('orders.update', { id: 1, comments: [] });
	});

	it('changes the stored values of an order only with approval', () => {
		for (const meta of [{}, null, { a: 'b' }])
			expect(
				endpointSchemas['orders.setTags'].input.safeParse({ id: 1, meta })
					.success,
			).toBe(false);
		expect(endpointMeta['orders.update'].riskLevel).toBe('destructive');
	});

	it('checks who a new subscription bills, where and when', () => {
		const { input } = endpointSchemas['subscriptions.create'];
		const { billing, ...rest } = row('subscriptions.create').args as {
			billing: Record<'address' | 'contact' | 'schedule', object>;
		};
		const takes = (change: object) =>
			input.safeParse({ ...rest, billing: { ...billing, ...change } }).success;
		expect(takes({})).toBe(true);
		for (const wrong of [
			{ schedule: 'monthly' },
			{ schedule: { interval: 'daily', next_at: '2027-01-31' } },
			{ schedule: { interval: 'monthly' } },
			{ address: { city: 'Wijster' } },
			{ contact: { ...billing.contact, email: undefined } },
			{ contact: { ...billing.contact, phone: '1' } },
		])
			expect(takes(wrong)).toBe(false);
	});

	it('refuses a price rule whose reply is no record', async () => {
		for (const body of ['', '[]', '"none"']) {
			mock.mockResolvedValueOnce(new Response(body));
			await expect(
				call('checkoutPrices.getStrategy', { id: 1024 }),
			).rejects.toThrow('checkoutPrices.getStrategy');
		}
	});
});
