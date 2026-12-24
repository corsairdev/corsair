import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import type { OperationId } from './endpoints';
import { endpointMeta, endpointSchemas } from './endpoints';
import type { Route } from './endpoints/routes';
import { routes } from './endpoints/routes';
import { samcart } from './index';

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
const plugin = samcart({ ...options, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// The table covers every operation, so calls are looked up by name, past the typed tree.
const api = app.samcart.api as unknown as Record<
	string,
	Record<string, (args: Json) => Promise<Json>>
>;
function call(id: string, args: Json) {
	const [group = '', verb = ''] = id.split('.');
	return api[group]![verb]!(args);
}
// Any JSON the vendor documents.
const vendorReply = (data: unknown, status = 200) =>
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
const read = row('products.list');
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
			'https://api.samcart.com/v2' + c.path,
		);
		expect([...url.searchParams].sort()).toEqual([...c.query].sort());
		expect(init?.method).toBe(c.method);
		expect(init?.redirect).toBe('error');
		const headers = new Headers(init?.headers);
		for (const [name, value] of Object.entries({ 'sc-api': 'fixture' }))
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
				{ error: { code: 'too_many', message: 'alex@example.org' } },
				{
					status: 429,
					headers: { 'Retry-After': '75' },
				},
			),
		);
		const failure = await call(read.id, read.args).catch((e: Error) => e);
		expect(failure).toMatchObject({ status: 429, retryAfter: 75_000 });
		expect(String(failure)).toContain('rate limit');
		expect(String(failure)).toContain('too_many');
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
			for (const body of ['', '{}', 'true', '{"note":"x"}']) {
				reads(c);
				mock.mockResolvedValueOnce(new Response(body, { status: 200 }));
				await call(c.id, c.args);
			}
			for (const body of ['<html>ok</html>', '{"note":']) {
				reads(c);
				mock.mockResolvedValueOnce(new Response(body, { status: 200 }));
				await expect(call(c.id, c.args)).rejects.toThrow(
					c.risk === 'read' ? 'unreadable' : 'accepted the change',
				);
			}
		}
	});

	it('never reports an accepted change as a plain failure', async () => {
		for (const c of wire.filter((row) => row.risk !== 'read').slice(0, 12)) {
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
		).rejects.toThrow('Invalid SamCart products.list input at request');
		expect(mock).not.toHaveBeenCalled();
	});
});

describe('SamCart behaviour', () => {
	it('sends list filters as one comma-separated value', async () => {
		mock.mockResolvedValueOnce(Response.json({ data: [], meta: {} }));
		await app.samcart.api.orders.list({ status: ['refunded', 'charged'] });
		expect(String(mock.mock.calls[0]?.[0])).toBe(
			'https://api.samcart.com/v2/orders?status=refunded%2Ccharged',
		);
	});

	it('accepts an empty list and refuses a reply without one', async () => {
		mock.mockResolvedValueOnce(
			Response.json({ data: [], meta: { next_cursor: null } }),
		);
		expect((await app.samcart.api.products.list({})).data).toEqual([]);
		mock.mockResolvedValueOnce(Response.json({}));
		await expect(app.samcart.api.products.list({})).rejects.toThrow(
			'does not recognise',
		);
	});

	it('returns saved options that could not be read back as saved', async () => {
		const reply = { error: { code: 'saved_not_loaded', message: 'Saved' } };
		mock.mockResolvedValueOnce(Response.json(reply, { status: 202 }));
		expect(
			await app.samcart.api.products.setOptions({ id: 'p1', options: [] }),
		).toEqual(reply);
	});

	it('explains a plan without API access', async () => {
		mock.mockResolvedValueOnce(
			Response.json({ message: 'Not on your plan' }, { status: 403 }),
		);
		await expect(app.samcart.api.products.list({})).rejects.toThrow(
			'plan may not include the API',
		);
	});

	it('keeps risky fields out of the operations that need no approval', () => {
		const refuses = (id: OperationId, input: object) =>
			expect(endpointSchemas[id].input.safeParse(input).success).toBe(false);
		refuses('products.editDetails', { id: 'p', price: 100 });
		refuses('variants.editDetails', { id: 'v', stock: 1 });
		refuses('coupons.createDisabled', {
			code: 'AUTUMN',
			type: 'flat_rate',
			amount: 5,
			enabled: true,
		});
		refuses('upsells.create', {
			product_id: 'p',
			name: 'Bonus',
			shown_after_product_ids: ['p2'],
		});
		refuses('orders.get', { id: '../refunds' });
	});

	it('never repeats the key of a free-form record in an error', async () => {
		const failure = await call('orders.updateCustomFields', {
			id: '1',
			custom_fields: { '15551234567': {} },
		}).catch((error: Error) => error);
		expect(String(failure)).toContain('input at custom_fields');
		expect(String(failure)).not.toContain('15551234567');
	});

	it('says an inactive account can be behind a refusal', async () => {
		mock.mockResolvedValueOnce(new Response('{}', { status: 403 }));
		await expect(call('products.list', { limit: 1 })).rejects.toThrow(
			'account is not active',
		);
	});
});
