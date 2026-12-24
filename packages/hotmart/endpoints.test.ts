import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import type { OperationId } from './endpoints';
import { endpointMeta, endpointSchemas } from './endpoints';
import { hotmart } from './index';

// Sign-in has its own tests in auth.test.ts.
jest.mock('./auth', () => ({
	accessToken: async () => 'token-1',
	forget: async () => undefined,
}));
// Requests and replies taken from the vendor's reference, kept apart from the route table.
const wire: {
	id: OperationId;
	args: object;
	method: string;
	path: string;
	query: string[][];
	// Any JSON the vendor documents.
	body: unknown;
	response: unknown;
	status: number;
	risk: string;
	contentType?: string;
	accept?: string;
}[] = JSON.parse(readFileSync(join(__dirname, 'wire.json'), 'utf8'));
const options = { key: 'fixture', clientId: 'client' };
const plugin = hotmart({ ...options, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// The table covers every operation, so calls are looked up by name.
const api = app.hotmart.api as unknown as Record<
	string,
	Record<string, (args: unknown) => Promise<unknown>>
>;
function call(id: string, args: unknown) {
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
const row = (id: OperationId) => wire.find((c) => c.id === id)!;
const read = row('account.me');
const change = wire.find((c) => c.risk === 'destructive')!;

describe('requests and replies', () => {
	it.each(wire)('$id sends $method $path', async (c) => {
		mock.mockResolvedValueOnce(vendorReply(c.response, c.status));
		expect(await call(c.id, c.args)).toEqual(c.response);
		expect(mock).toHaveBeenCalledTimes(1);
		const [target, init] = mock.mock.calls[0]!;
		const url = new URL(String(target));
		expect(url.origin + url.pathname).toBe(
			'https://developers.hotmart.com' + c.path,
		);
		expect([...url.searchParams].sort()).toEqual([...c.query].sort());
		expect(init?.method).toBe(c.method);
		expect(init?.redirect).toBe('error');
		const headers = new Headers(init?.headers);
		for (const [name, value] of Object.entries({
			Authorization: 'Bearer token-1',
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
				{ error: 'too_many_requests', error_description: 'alex@example.org' },
				{
					status: 429,
					headers: { 'Retry-After': '75' },
				},
			),
		);
		const failure = await call(read.id, read.args).catch((e: Error) => e);
		expect(failure).toMatchObject({ status: 429, retryAfter: 75_000 });
		expect(String(failure)).toContain('rate limit');
		expect(String(failure)).toContain('too_many_requests');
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
		).rejects.toThrow('Invalid Hotmart account.me input at request');
		expect(mock).not.toHaveBeenCalled();
	});
});

describe('Hotmart behaviour', () => {
	it('uses the sandbox host for a sandbox credential', async () => {
		const sandbox = createCorsair({
			plugins: [hotmart({ ...options, environment: 'sandbox' })],
		});
		mock.mockResolvedValueOnce(Response.json({ items: [] }));
		await sandbox.hotmart.api.products.list({});
		expect(String(mock.mock.calls[0]?.[0])).toBe(
			'https://sandbox.hotmart.com/products/api/v1/products',
		);
	});

	it('repeats a list filter once per value', async () => {
		mock.mockResolvedValueOnce(Response.json({ items: [] }));
		await app.hotmart.api.subscriptions.list({
			status: ['ACTIVE', 'DELAYED'],
			plan: ['Básico'],
		});
		const url = new URL(String(mock.mock.calls[0]?.[0]));
		expect(url.searchParams.getAll('status')).toEqual(['ACTIVE', 'DELAYED']);
		expect(url.searchParams.getAll('plan')).toEqual(['Básico']);
	});

	it('accepts an empty list and refuses a reply without one', async () => {
		mock.mockResolvedValueOnce(
			Response.json({ items: [], page_info: { results_per_page: 0 } }),
		);
		expect((await app.hotmart.api.sales.list({})).items).toEqual([]);
		mock.mockResolvedValueOnce(Response.json({}));
		await expect(app.hotmart.api.sales.list({})).rejects.toThrow(
			'does not recognise',
		);
	});

	it('returns both halves of a partly successful cancellation', async () => {
		const reply = {
			success_subscriptions: [{ subscriber_code: 'A' }],
			fail_subscriptions: [
				{ subscriber_code: 'B', error: 'SUBSCRIPTION_NOT_ACTIVE' },
			],
		};
		mock.mockResolvedValueOnce(Response.json(reply));
		expect(
			await app.hotmart.api.subscriptions.cancelMany({
				subscriber_code: ['A', 'B'],
			}),
		).toEqual(reply);
	});

	it('refuses a discount outside the range and a path in an ID', () => {
		const create = endpointSchemas['coupons.create'].input;
		const coupon = { product_id: 1, code: 'AUTUMN' };
		expect(create.safeParse({ ...coupon, discount: 0.2 }).success).toBe(true);
		expect(create.safeParse({ ...coupon, discount: 20 }).success).toBe(false);
		expect(
			endpointSchemas['sales.refund'].input.safeParse({
				transaction: '../history',
			}).success,
		).toBe(false);
	});
});
