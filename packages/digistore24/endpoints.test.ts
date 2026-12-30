import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import type { OperationId } from './endpoints';
import { endpointMeta, endpointSchemas } from './endpoints';
import type { Route } from './endpoints/routes';
import { routes } from './endpoints/routes';
import { digistore24 } from './index';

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
const plugin = digistore24({ ...options, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// The table covers every operation, so calls are looked up by name, past the typed tree.
const api = app.digistore24.api as unknown as Record<
	string,
	Record<string, (args: Json) => Promise<Json>>
>;
function call(id: string, args: Json) {
	const [group = '', verb = ''] = id.split('.');
	return api[group]![verb]!(args);
}
// Every reply arrives inside this envelope.
const vendorReply = (data: Json, status = 200) =>
	Response.json(
		{
			api_version: '1.2',
			current_time: '2026-11-04 12:00:00',
			result: 'success',
			data,
		},
		{ status },
	);
const sentBody = (type: string | undefined, body: RequestInit['body']) => {
	if (body === undefined) return null;
	return type === 'application/json'
		? JSON.parse(String(body))
		: [...new URLSearchParams(String(body))].sort();
};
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
const read = row('account.me');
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
			'https://www.digistore24.com/api/call' + c.path,
		);
		expect([...url.searchParams].sort()).toEqual([...c.query].sort());
		expect(init?.method).toBe(c.method);
		expect(init?.redirect).toBe('error');
		const headers = new Headers(init?.headers);
		for (const [name, value] of Object.entries({ 'X-DS-API-KEY': 'fixture' }))
			expect(headers.get(name)).toBe(value);
		expect(headers.get('Accept')).toBe(c.accept ?? 'application/json');
		expect(headers.get('Content-Type')).toBe(
			c.body === null ? null : (c.contentType ?? 'application/json'),
		);
		expect(sentBody(c.contentType, init?.body)).toEqual(c.body);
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
				{ result: 'error', code: 12, message: 'alex@example.org' },
				{
					status: 429,
					headers: { 'Retry-After': '75' },
				},
			),
		);
		const failure = await call(read.id, read.args).catch((e: Error) => e);
		expect(failure).toMatchObject({ status: 429, retryAfter: 75_000 });
		expect(String(failure)).toContain('rate limit');
		expect(String(failure)).toContain('code 12');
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
		).rejects.toThrow('Invalid Digistore24 account.me input at request');
		expect(mock).not.toHaveBeenCalled();
	});
});

describe('Digistore24 behaviour', () => {
	it('writes nested values the way PHP reads them', async () => {
		mock.mockResolvedValueOnce(vendorReply({ id: 1, url: 'https://x.test' }));
		await app.digistore24.api.buyUrls.create({
			product_id: '1',
			buyer: { email: 'uw@ds24mail.com' },
			addons: [{ product_id: '2' }],
		});
		const form = new URLSearchParams(String(mock.mock.calls[0]?.[1]?.body));
		expect(form.get('buyer[email]')).toBe('uw@ds24mail.com');
		expect(form.get('addons[0][product_id]')).toBe('2');
		expect(String(mock.mock.calls[0]?.[0])).not.toContain('uw@ds24mail.com');
	});

	it.each([
		[2, 401],
		[3, 400],
		[4, 404],
		[5, 403],
		[12, 429],
		[0, 422],
	])(
		'reads error code %i in a 200 reply as status %i',
		async (code, status) => {
			mock.mockImplementation(async () =>
				Response.json({
					result: 'error',
					code,
					message: 'private text',
					field_errors: { 'data[max_quantity]': 'private text' },
				}),
			);
			const failure = await app.digistore24.api.purchases
				.refund({ purchase_id: 'X26QE8GN' })
				.catch((error: Error) => error);
			expect(failure).toMatchObject({ status });
			expect(String(failure)).toContain('check data[max_quantity]');
			expect(String(failure)).not.toContain('private text');
			expect(String(failure)).not.toContain('Check the outcome');
			expect(mock).toHaveBeenCalledTimes(1);
		},
	);

	it('refuses a success reply without data on a read', async () => {
		mock.mockResolvedValueOnce(Response.json({ result: 'success' }));
		await expect(app.digistore24.api.buyers.list({})).rejects.toThrow(
			'unreadable',
		);
	});

	it('leaves out the password of a notification connection', async () => {
		mock.mockResolvedValueOnce(
			vendorReply({ name: 'Mine', sha_passphrase: 'private' }),
		);
		expect(await app.digistore24.api.webhooks.get({})).toEqual({
			name: 'Mine',
		});
	});

	it('keeps side effects out of the operations that need no approval', () => {
		const refuses = (id: OperationId, input: object) =>
			expect(endpointSchemas[id].input.safeParse(input).success).toBe(false);
		refuses('deliveries.get', { delivery_id: 1, set_in_progress: true });
	});

	it('asks before it spends a ticket, and refuses a refund of nothing', () => {
		expect(endpointMeta['etickets.redeem'].riskLevel).toBe('destructive');
		expect(Object.keys(endpointSchemas)).not.toContain('etickets.validate');
		const refund = endpointSchemas['purchases.refundPart'].input;
		for (const amount of [0, -5])
			expect(refund.safeParse({ purchase_id: 'A', amount }).success).toBe(
				false,
			);
	});

	it('types the fields of a product, an order and its page', () => {
		const product = endpointSchemas['products.get'].output;
		expect(Object.keys(product.shape)).toEqual(
			expect.arrayContaining(['id', 'name_en', 'currency', 'is_active', 'tag']),
		);
		const list = endpointSchemas['purchases.list'].output;
		const page = { page_no: 1, page_count: 3, item_count: 121 };
		const order = { id: 'X26QE8GN', amount: '49.00', billing_status: 'paying' };
		expect(list.parse({ ...page, purchase_list: [order] })).toEqual({
			...page,
			purchase_list: [order],
		});
		for (const wrong of [
			{ page_count: {} },
			{ purchase_list: [{ id: ['X26QE8GN'] }] },
		])
			expect(list.safeParse(wrong).success).toBe(false);
	});

	it('takes quantities as whole numbers', () => {
		const upgrade = (quantity: Json) =>
			endpointSchemas['purchases.upgrade'].input.safeParse({
				...row('purchases.upgrade').args,
				quantities: { '1': quantity },
			}).success;
		expect(upgrade(2)).toBe(true);
		expect(upgrade('two')).toBe(false);
		expect(upgrade(0)).toBe(false);
	});
});
