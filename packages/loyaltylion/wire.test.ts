import { createCorsair } from 'corsair/core';
import type { LoyaltyLionOperationId } from './index';
import { loyaltylion, loyaltylionEndpointSchemas } from './index';
import cases from './wire-cases.json';

const key = 'mock-loyalty-key';
const api = () =>
	createCorsair({ plugins: [loyaltylion({ key })] }).loyaltylion.api;
function reply(value: unknown, status = 200, headers?: Record<string, string>) {
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(Response.json(value, { status, headers }));
}
function request(method: string, path: string) {
	const [url, init] = jest.mocked(fetch).mock.lastCall ?? [];
	expect(String(url)).toBe('https://api.loyaltylion.com' + path);
	expect(init?.method).toBe(method);
	expect(new Headers(init?.headers).get('authorization')).toBe(`Bearer ${key}`);
	return init;
}
it('lists customers and keeps cursor pagination while masking customer contacts', async () => {
	reply({
		customers: [{ id: 123, merchant_id: 'test', email: 'demo@example.com' }],
		cursor: { prev: null, next: 'abc+/' },
	});
	await expect(api().customers.list({ limit: 2 })).resolves.toEqual({
		customers: [{ id: 123, merchant_id: 'test' }],
		cursor: { prev: null, next: 'abc+/' },
	});
	request('GET', '/v2/customers?limit=2');
	reply({ customers: [], cursor: { prev: 'back', next: null } });
	await api().customers.list({ cursor: 'abc+/' });
	request('GET', '/v2/customers?cursor=abc%2B%2F');
});
it('posts points in the body and encodes the merchant identifier', async () => {
	jest.mocked(fetch).mockResolvedValueOnce(new Response(null, { status: 201 }));
	await expect(
		api().customers.addPoints({
			merchant_id: 'merchant/a',
			body: { points: 50, reason: 'Bonus' },
		}),
	).resolves.toEqual({ ok: true, status: 201 });
	const init = request('POST', '/v2/customers/merchant%2Fa/points');
	expect(JSON.parse(String(init?.body))).toEqual({
		points: 50,
		reason: 'Bonus',
	});
});
it('uses the documented nested webhook registration payload', async () => {
	const webhook = {
		topic: 'customers/update' as const,
		address: 'https://example.com/receive?loyaltylion_route=site-example',
	};
	reply({ webhook: { id: 5, ...webhook } }, 201);
	await expect(
		api().subscriptions.create({ body: { webhook } }),
	).resolves.toHaveProperty('webhook.id', 5);
	expect(JSON.parse(String(request('POST', '/v2/webhooks')?.body))).toEqual({
		webhook,
	});
});
it('creates orders using decimal strings and site_id in the query', async () => {
	const body = {
		customer_id: 'customer_1',
		customer_email: 'demo@example.com',
		merchant_id: 'order_1',
		total: '19.90',
		total_shipping: '0.00',
		payment_status: 'paid' as const,
		line_items: [
			{
				product_id: 'product_1',
				title: 'Example',
				quantity: 1,
				unit_price: '19.90',
				total_discount: '0.00',
				total_tax: '0.00',
			},
		],
	};
	jest.mocked(fetch).mockResolvedValueOnce(new Response(null, { status: 201 }));
	await expect(api().orders.create({ site_id: 3, body })).resolves.toEqual({
		ok: true,
		status: 201,
	});
	expect(
		JSON.parse(String(request('POST', '/v2/orders?site_id=3')?.body)),
	).toEqual(body);
});
it('validates unformatted line-item amounts and flags unsubscribe as destructive', async () => {
	const body = {
		customer_id: 'customer_1',
		customer_email: 'demo@example.com',
		merchant_id: 'order_1',
		total: '19.90',
		total_shipping: '0.00',
		payment_status: 'paid' as const,
		line_items: [
			{
				product_id: 'product_1',
				title: 'Example',
				quantity: 1,
				unit_price: '19,90',
			},
		],
	};
	await expect(api().orders.create({ body })).rejects.toThrow(
		'line_items.0.unit_price',
	);
	expect(fetch).not.toHaveBeenCalled();
	expect(loyaltylion({ key }).endpointMeta).toMatchObject({
		'emails.unsubscribe': { riskLevel: 'destructive' },
	});
});
it.each(['', ' ', '-'])(
	'preserves the vendor message for a customer reason of %j',
	async (reason) => {
		reply(
			{
				error: {
					code: 'invalid_parameters',
					message:
						'Invalid reason. Check the value. Contact support@loyaltylion.com.',
				},
			},
			400,
		);
		await expect(
			api().customers.addPoints({
				merchant_id: 'customer_1',
				body: { points: 50, reason },
			}),
		).rejects.toThrow(
			'LoyaltyLion HTTP 400: invalid_parameters Invalid reason. Check the value. Contact support@loyaltylion.com.',
		);
		expect(
			JSON.parse(
				String(request('POST', '/v2/customers/customer_1/points')?.body),
			),
		).toEqual({ points: 50, reason });
	},
);
it('clears credentials and keeps the documented error envelope', async () => {
	const note = 'private-note';
	reply(
		{
			error: {
				code: 'validation_failed',
				message: `Invalid reason ${note} or ${key}. Visit https://developers.loyaltylion.com/.`,
			},
			errors: [{ code: 'contact', message: 'Sample example@test.net.' }],
		},
		422,
	);
	await expect(
		api().customers.addPoints({
			merchant_id: 'test',
			body: { points: 5, reason: note },
		}),
	).rejects.toMatchObject({
		status: 422,
		message:
			'LoyaltyLion HTTP 422: validation_failed Invalid reason [REDACTED] or [REDACTED]. Visit https://developers.loyaltylion.com/. contact Sample [REDACTED].',
	});
});
it('passes an empty success and masks signed export URLs on list and get', async () => {
	jest.mocked(fetch).mockResolvedValueOnce(new Response(null, { status: 200 }));
	await expect(api().account.get({})).resolves.toEqual({
		ok: true,
		status: 200,
	});
	const report = {
		id: 11,
		status: 'completed',
		download_url: 'https://example.com/signature/path',
		download_url_expires_at: '2027-01-15T12:00:00Z',
	};
	reply({ exports: [report] });
	await expect(api().exports.list({})).resolves.toEqual({
		exports: [
			{
				id: 11,
				status: 'completed',
				download_url_expires_at: '2027-01-15T12:00:00Z',
			},
		],
	});
	reply({ export: report });
	await expect(api().exports.get({ id: 11 })).resolves.toEqual({
		export: {
			id: 11,
			status: 'completed',
			download_url_expires_at: '2027-01-15T12:00:00Z',
		},
	});
});
it('caps vendor rate limit waits', async () => {
	reply({ error: { code: 'rate_limit', message: 'Rate limit reached' } }, 429, {
		'Retry-After': '600',
	});
	await expect(api().customers.list({})).rejects.toMatchObject({
		status: 429,
		message: 'LoyaltyLion HTTP 429: rate_limit Rate limit reached',
	});
	expect(fetch).toHaveBeenCalledTimes(1);
});
it.each(cases)(
	'$method $path reaches the documented route',
	async ({ name, method, path, args }) => {
		const status = method === 'GET' ? 200 : 204;
		jest.mocked(fetch).mockResolvedValueOnce(new Response(null, { status }));
		const endpoints = api() as unknown as Record<
			string,
			Record<string, (input: unknown) => Promise<unknown>>
		>;
		const [group, action] = name.split('.') as [string, string];
		expect(
			loyaltylionEndpointSchemas[
				name as LoyaltyLionOperationId
			].input.safeParse(args),
		).toMatchObject({ success: true });
		await expect(endpoints[group]?.[action]?.(args)).resolves.toEqual({
			ok: true,
			status,
		});
		const [url, init] = jest.mocked(fetch).mock.lastCall ?? [];
		expect(new URL(String(url)).pathname).toBe(
			path.replace(/\{(\w+)\}/g, (_, k: string) =>
				encodeURIComponent(String((args as Record<string, unknown>)[k])),
			),
		);
		expect(init?.method).toBe(method);
	},
);

it('masks a customer email before truncating the provider error', async () => {
	const email = 'customer-at-boundary@example.com';
	const reason = `Invalid customer: ${'.'.repeat(4075)}${email}`;
	reply({ error: { code: 'invalid_parameters', message: reason } }, 400);
	const error = await api()
		.customers.list({ email })
		.catch((e) => e);
	expect(error.status).toBe(400);
	expect(error.message).not.toContain('customer-at');
});
it('preserves the export ID and Retry-After metadata', async () => {
	reply({ error: { message: 'Export already running', export_id: 42 } }, 409);
	await expect(api().exports.create({ body: {} })).rejects.toMatchObject({
		status: 409,
		body: { error: { export_id: 42 } },
	});
	reply({ error: { message: 'Slow down' } }, 429, { 'Retry-After': '600' });
	await expect(api().customers.list({})).rejects.toMatchObject({
		status: 429,
		retryAfter: 600000,
	});
});
