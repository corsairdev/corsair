import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import type { WhopOperationId } from './index';
import { whop, whopEndpointSchemas } from './index';
import cases from './wire-cases.json';

const key = 'whop-test-credential';
const account_id = 'biz_xxxxxxxxxxxxxx';
const api = () =>
	createCorsair({ plugins: [whop({ key, environment: 'sandbox' })] }).whop.api;
function reply(v: unknown, status = 200, headers?: Record<string, string>) {
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(Response.json(v, { status, headers }));
}
function request(method: string, path: string) {
	const [url, init] = jest.mocked(fetch).mock.lastCall ?? [];
	expect(String(url)).toBe('https://sandbox-api.whop.com/api/v1' + path);
	expect(init?.method).toBe(method);
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe(`Bearer ${key}`);
	expect(headers.get('Api-Version-Date')).toBe('2026-12-09-3');
	return init;
}
it('pins the current version and keeps the Whop page cursor', async () => {
	reply({
		data: [{ id: 'prod_1', title: 'Example' }],
		page_info: { has_next_page: true, end_cursor: 'abcd+/' },
	});
	await expect(api().products.list({ account_id, first: 3 })).resolves.toEqual({
		data: [{ id: 'prod_1', title: 'Example' }],
		page_info: { has_next_page: true, end_cursor: 'abcd+/' },
	});
	request('GET', '/products?account_id=biz_xxxxxxxxxxxxxx&first=3');
	reply({ data: [], page_info: { has_next_page: false } });
	await api().products.list({ account_id, first: 3, after: 'abcd+/' });
	request(
		'GET',
		'/products?account_id=biz_xxxxxxxxxxxxxx&first=3&after=abcd%2B%2F',
	);
});
it('sends repeated billing_types query parameters like the official SDK', async () => {
	reply({ data: [], page_info: { has_next_page: false } });
	await api().products.list({
		account_id,
		billing_types: ['one_time', 'renewal'],
	});
	request(
		'GET',
		'/products?account_id=biz_xxxxxxxxxxxxxx&billing_types=one_time&billing_types=renewal',
	);
});
it('sends an idempotency key as a header for partial refunds', async () => {
	const body = { partial_amount: 5 };
	reply({ id: 'refund_1', status: 'succeeded' }, 201);
	await expect(
		api().payments.refund({
			id: 'pay_1',
			'Idempotency-Key': 'refund-request-1',
			body,
		}),
	).resolves.toHaveProperty('id', 'refund_1');
	const init = request('POST', '/payments/pay_1/refund');
	expect(new Headers(init?.headers).get('Idempotency-Key')).toBe(
		'refund-request-1',
	);
	expect(JSON.parse(String(init?.body))).toEqual(body);
});
it('creates a scoped webhook and does not return the signing secret', async () => {
	const body = {
		resource_id: account_id,
		url: 'https://example.com/receive',
		events: ['payment.succeeded' as const],
		api_version_date: '2026-12-09-3',
	};
	reply(
		{ id: 'hook_1', url: body.url, webhook_secret: 'ws_mock_signing_key' },
		201,
	);
	await expect(api().subscriptions.create({ body })).resolves.toEqual({
		id: 'hook_1',
		url: body.url,
	});
	expect(JSON.parse(String(request('POST', '/webhooks')?.body))).toEqual(body);
});
it('masks payment-scoped credentials and recovery links in nested unexpected response bodies', async () => {
	reply(
		[
			{
				client_secret: 'pay_client_secret',
				recovery_url: 'https://whop.com/recovery/pay_client_secret',
				metadata: '{"payment_token":"mock-token","label":"retained"}',
			},
		],
		202,
	);
	await expect(
		api().payments.create({
			body: { account_id, variant_id: 'plan_1', member_id: 'mber_1' },
		}),
	).resolves.toEqual({
		ok: true,
		status: 202,
		body: [{ metadata: '{"label":"retained"}' }],
	});
});
it.each(['', ' ', '-'])(
	'keeps the vendor message for a title of %j',
	async (value) => {
		reply(
			{
				error: {
					code: 'validation_error',
					message:
						'Title is invalid. Visit https://docs.whop.com or contact support@whop.com.',
				},
			},
			422,
		);
		await expect(
			api().products.create({
				body: { account_id, title: value },
			}),
		).rejects.toThrow(
			'Whop HTTP 422: validation_error Title is invalid. Visit https://docs.whop.com or contact support@whop.com.',
		);
		expect(JSON.parse(String(request('POST', '/products')?.body))).toEqual({
			account_id,
			title: value,
		});
	},
);
it('does not retry a mutation when the outcome is unknown', async () => {
	reply({ message: 'Service unavailable' }, 503);
	await expect(
		api().payments.refund({ id: 'pay_1', body: { partial_amount: 5 } }),
	).rejects.toThrow('Whop HTTP 503: Service unavailable');
	expect(fetch).toHaveBeenCalledTimes(1);
});
it('returns a long rate limit wait immediately', async () => {
	reply({ message: 'Slow down' }, 429, { 'Retry-After': '180' });
	await expect(api().payments.list({ account_id })).rejects.toMatchObject({
		status: 429,
		message: 'Whop HTTP 429: Slow down',
	});
	expect(fetch).toHaveBeenCalledTimes(1);
});
it.each(cases)(
	'$method $path maps to $name',
	async ({ name, method, path, args }) => {
		const status = method === 'GET' ? 200 : 204;
		jest.mocked(fetch).mockResolvedValueOnce(new Response(null, { status }));
		const a = api() as unknown as Record<
			string,
			Record<string, (args: unknown) => Promise<unknown>>
		>;
		const [group, action] = name.split('.') as [string, string];
		const parsed =
			whopEndpointSchemas[name as WhopOperationId].input.safeParse(args);
		if (!parsed.success)
			throw new Error(`${name} example is invalid: ${parsed.error.message}`);
		await expect(a[group]?.[action]?.(args)).resolves.toEqual({
			ok: true,
			status,
		});
		const [url, init] = jest.mocked(fetch).mock.lastCall ?? [];
		expect(new URL(String(url)).pathname).toBe(
			path.replace(/\{(\w+)\}/g, (_, k: string) =>
				String((args as Record<string, unknown>)[k]),
			),
		);
		expect(init?.method).toBe(method);
	},
);

it('sends product metadata and plan attributes and checkout styling', async () => {
	const product = {
		account_id,
		title: 'Sample product',
		metadata: { bay: '1' },
	};
	reply({ id: 'prod_1' }, 201);
	await expect(
		api().products.create({ body: product }),
	).resolves.toHaveProperty('id', 'prod_1');
	expect(JSON.parse(String(request('POST', '/products')?.body))).toEqual(
		product,
	);
	const plan = {
		account_id,
		product_id: 'prod_1',
		attributes: { feature: 'priority' },
		checkout_styling: { accent_color: '#112233' },
	};
	reply({ id: 'plan_1' }, 201);
	await expect(api().plans.create({ body: plan })).resolves.toHaveProperty(
		'id',
		'plan_1',
	);
	expect(JSON.parse(String(request('POST', '/plans')?.body))).toEqual(plan);
});
it.each(['private-test\nvalue', ' ', '', ' padded', 'padded '])(
	'rejects a noncanonical idempotency key without exposing its value',
	async (header) => {
		await expect(
			api().products.create({
				'Idempotency-Key': header,
				body: { account_id, title: 'Sample' },
			}),
		).rejects.toThrow(
			/^Invalid Whop input\. Idempotency-Key must be nonempty printable ASCII without surrounding spaces\.$/,
		);
		expect(fetch).not.toHaveBeenCalled();
	},
);
it('omits oversized diagnostics and masks a token inside adjacent characters', async () => {
	const token = 'unsubscribe-token';
	reply({ message: `Beforeprefix${token}suffix after.` }, 400);
	await expect(api().members.unsubscribe({ id: 'm_1', token })).rejects.toThrow(
		'Whop HTTP 400: Beforeprefix[REDACTED]suffix after.',
	);
	reply({ message: `Too long: ${'x'.repeat(4100)}` }, 400);
	await expect(api().members.unsubscribe({ id: 'm_1', token })).rejects.toThrow(
		/^Whop HTTP 400$/,
	);
});
it('validates invoice items and sends supported membership date and metadata forms', async () => {
	await expect(
		api().invoices.create({ body: { account_id, items: [null] } } as never),
	).rejects.toThrow('body.items.0');
	expect(fetch).not.toHaveBeenCalled();
	for (const body of [
		{ current_period_end: '2027-01-15' },
		{ metadata: { seat: '42' } },
	]) {
		reply({ id: 'mem_1' });
		await api().memberships.update({ id: 'mem_1', body });
		expect(
			JSON.parse(String(request('PATCH', '/memberships/mem_1')?.body)),
		).toEqual(body);
	}
});
it('classifies the tax preview and shipment lookup as reads', () => {
	expect(whop({ key }).endpointMeta).toMatchObject({
		'plans.calculatePlanTax': { riskLevel: 'read' },
		'shipments.lookup': { riskLevel: 'read' },
	});
});

it('uses the factory credential when the default database account has no stored key', async () => {
	const database = createTestDatabase();
	try {
		await createIntegrationAndAccount(database.db, 'whop');
		const corsair = createCorsair({
			database: database.db,
			kek: '0123456789abcdef0123456789abcdef',
			plugins: [whop({ key, environment: 'sandbox' })],
		});
		const { keys, api } = corsair.whop;
		await keys.issue_new_dek();
		expect(await keys.get_api_key()).toBeNull();
		reply({ data: [], page_info: { has_next_page: false } });
		await api.products.list({ account_id });
		request('GET', '/products?account_id=biz_xxxxxxxxxxxxxx');
	} finally {
		await database.cleanup();
	}
});

it('rejects invalid invoice variant combinations and renewal date updates', async () => {
	await expect(
		api().invoices.create({
			body: {
				account_id,
				items: [
					{
						variant: { currency: 'usd', allow_multiple_quantity: false },
						quantity: 2,
					},
				],
			},
		}),
	).rejects.toThrow('permits a quantity of one');
	await expect(
		api().invoices.update({
			id: 'inv_1',
			body: {
				items: [{ variant_id: 'plan_1' }, { variant_id: 'plan_1' }],
			},
		}),
	).rejects.toThrow('Each invoice variant may appear only once');
	await expect(
		api().memberships.update({
			id: 'mem_1',
			body: {
				current_period_end: '2027-01-15',
				metadata: { seat: '42' },
			},
		}),
	).rejects.toThrow('can only be combined with renewal_price');
	expect(fetch).not.toHaveBeenCalled();
	const body = { current_period_end: '2027-01-15', renewal_price: 29 };
	reply({ id: 'mem_1' });
	await api().memberships.update({ id: 'mem_1', body });
	expect(
		JSON.parse(String(request('PATCH', '/memberships/mem_1')?.body)),
	).toEqual(body);
});

it('suppresses caller-owned metadata keys in validation diagnostics', async () => {
	await expect(
		api().memberships.update({
			id: 'mem_1',
			body: {
				metadata: { 'sample@example.invalid': undefined },
			},
		} as never),
	).rejects.toThrow(/^Invalid Whop input\. body\.metadata: /);
	expect(fetch).not.toHaveBeenCalled();
});

it('redacts serialized query tokens and billing address values embedded in errors', async () => {
	reply({ message: 'Rejected token=sample+token.' }, 400);
	await expect(
		api().members.unsubscribe({ id: 'm_1', token: 'sample token' }),
	).rejects.toThrow('Whop HTTP 400: Rejected token=[REDACTED].');
	reply({ message: 'Rejected prefix12 Oak Roadsuffix.' }, 400);
	await expect(
		api().invoices.create({
			body: {
				account_id,
				items: [{ variant_id: 'plan_1' }],
				billing_address: {
					line1: '12 Oak Road',
					city: 'Demo',
					country: 'US',
					postal_code: '12345',
				},
			},
		}),
	).rejects.toThrow('Whop HTTP 400: Rejected prefix[REDACTED]suffix.');
});
