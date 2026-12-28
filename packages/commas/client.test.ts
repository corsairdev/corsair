import { createCorsair } from 'corsair/core';
import { endpointMeta } from './endpoints';
import { commas, commasEndpointInputSchemas as inputs } from './index';

const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const permissions = { mode: 'open' } as const;
const { api } = createCorsair({
	plugins: [commas({ key: 'fixture-key', permissions })],
}).commas;
const yes = (data: object | null) =>
	Response.json({ status: 'success', message: 'ok', data });
const no = (message: string, status: number, more: object = {}) =>
	Response.json({ status: 'error', message, data: [], ...more }, { status });
const sent = (call = -1) => {
	const [address, init] = mock.mock.calls.at(call)!;
	return {
		url: new URL(String(address)),
		headers: new Headers(init?.headers),
		body: init?.body ? JSON.parse(String(init.body)) : null,
	};
};
const words = <T>(promise: Promise<T>) =>
	promise.then(
		() => 'no failure',
		(error: Error) => error.message,
	);
const refund = {
	transactionId: 'pX9vQ',
	amount_cents: 2500,
	reason: 'Unused portion',
	idempotency_key: 'refund-req-001',
};
const charge = {
	customerId: 102482,
	payment_method_id: 'pm1',
	amount_cents: 1999,
	description: 'Call',
	idempotency_key: 'charge-req-001',
};
const refunded = {
	refund_id: 'd8Kw2',
	transaction_id: 'pX9vQ',
	refund_amount: 25,
	refund_amount_cents: 2500,
};

test('charges and refunds carry the idempotency key as a header only', async () => {
	mock.mockResolvedValueOnce(yes(refunded));
	await api.transactions.refund(refund);
	expect(sent().headers.get('Idempotency-Key')).toBe('refund-req-001');
	expect(sent().body).toEqual({ amount_cents: 2500, reason: 'Unused portion' });
	mock.mockResolvedValueOnce(
		yes({ charge_id: 'c1', amount: 19.99, status: 'succeeded' }),
	);
	await api.customers.charge(charge);
	expect(sent().headers.get('Idempotency-Key')).toBe('charge-req-001');
	expect(sent().body).toEqual({
		payment_method_id: 'pm1',
		amount_cents: 1999,
		description: 'Call',
	});
	for (const idempotency_key of [undefined, '', 'a b', 'a\nb', 'é'])
		expect(
			inputs['customers.charge'].safeParse({ ...charge, idempotency_key })
				.success,
		).toBe(false);
});

test('a repeat with the same key says that the first one went through', async () => {
	mock.mockResolvedValueOnce(
		no('This refund request was already processed.', 409),
	);
	expect(await words(api.transactions.refund(refund))).toContain(
		'The first one went through',
	);
});

test('a payment given by number is refunded only when Commas finds the same one', async () => {
	const row = (id: number | string) => yes({ id, amount: 29.99 });
	mock.mockResolvedValueOnce(row(5));
	expect(
		await words(
			api.transactions.refund({ ...refund, transactionId: '919049' }),
		),
	).toContain('Nothing was changed');
	expect(mock).toHaveBeenCalledTimes(1);
	mock.mockResolvedValueOnce(row(919049)).mockResolvedValueOnce(yes(refunded));
	await api.transactions.refund({ ...refund, transactionId: 919049 });
	expect(
		mock.mock.calls
			.slice(1)
			.map(([address]) => new URL(String(address)).pathname),
	).toEqual([
		'/public-api/transactions/919049',
		'/public-api/checkout-sessions/transactions/919049/refund',
	]);
	// "Not found" for a number says where the other id comes from, not that there is no payment.
	for (const call of [
		() => api.transactions.refund({ ...refund, transactionId: '7' }),
		() => api.transactions.get({ transactionId: 7 }),
	]) {
		const gone = () =>
			Response.json(
				{ status: 'error', message: 'not found', data: [] },
				{ status: 404, headers: { 'Retry-After': '3' } },
			);
		mock.mockResolvedValueOnce(gone());
		const text = await words<object>(call());
		mock.mockResolvedValueOnce(gone());
		// It is still the error of the API, for the handlers that look at its status.
		await expect(call()).rejects.toMatchObject({
			name: 'ApiError',
			status: 404,
			retryAfter: 3000,
			request: { url: 'transactions.get' },
		});
		expect(text).toContain('does not mean that there is none');
		expect(text).toContain('paymentId of the event');
	}
	expect(mock).toHaveBeenCalledTimes(7);
	mock.mockResolvedValueOnce(no('not found', 404));
	await expect(
		api.transactions.get({ transactionId: 'ORD-8F3K' }),
	).rejects.toMatchObject({ status: 404 });
	mock.mockResolvedValueOnce(row(5));
	await expect(
		api.transactions.get({ transactionId: '919049' }),
	).rejects.toThrow('by its number');
	mock.mockResolvedValueOnce(row(919049));
	await expect(
		api.transactions.get({ transactionId: 'ORD-8F3K-2MQ9-X7LP' }),
	).resolves.toBeDefined();
});

test('payments of one customer are checked against that customer', async () => {
	const row = (email: string | null) => ({
		id: 1,
		fan: { id: '5yWjR', email },
	});
	const list = (...emails: (string | null)[]) =>
		yes({
			transactions: emails.map(row),
			pagination: { current_page: 1, has_more: false },
		});
	const jane = () =>
		yes({
			customer: { id: 102482, name: 'Jane Doe', email: 'jane@example.com' },
			payment_methods: [],
		});
	const paths = () =>
		mock.mock.calls.map(([address]) => new URL(String(address)).pathname);
	mock
		.mockResolvedValueOnce(jane())
		.mockResolvedValueOnce(list('Jane@example.com', 'jane@example.com'));
	await expect(
		api.transactions.list({ customer_id: 102482 }),
	).resolves.toBeDefined();
	expect(paths()).toEqual([
		'/public-api/customers/102482/payment-methods',
		'/public-api/checkout-sessions/transactions',
	]);
	expect(sent().url.searchParams.get('customer_id')).toBe('102482');
	mock.mockResolvedValueOnce(jane()).mockResolvedValueOnce(list());
	await expect(
		api.transactions.list({ customer_id: 102482 }),
	).resolves.toBeDefined();
	// One row of somebody else is enough, also when it is the only one on the page.
	for (const [other, why] of [
		['bob@example.com', 'other customers in it'],
		[null, 'nothing to check the answer by'],
	] as const) {
		mock.mockResolvedValueOnce(jane()).mockResolvedValueOnce(list(other));
		expect(
			await words(api.transactions.list({ customer_id: 102482, per_page: 1 })),
		).toContain(why);
	}
	mock.mockClear();
	mock.mockResolvedValueOnce(no('Customer not found', 404));
	await expect(
		api.transactions.list({ customer_id: 999 }),
	).rejects.toMatchObject({ status: 404 });
	expect(mock).toHaveBeenCalledTimes(1);
	mock.mockResolvedValueOnce(list('jane@example.com', 'bob@example.com'));
	await expect(api.transactions.list({})).resolves.toBeDefined();
});

test('subscriptions of one customer and lists of one product are checked too', async () => {
	const sub = (email: string, product = 'NLxj6') => ({
		id: 1,
		customer: { id: '5yWjR', email },
		product: { id: product },
	});
	const list = (...subscribers: object[]) =>
		yes({ subscribers, pagination: { current_page: 1, has_more: false } });
	const jane = () =>
		yes({
			customer: { id: 102482, email: 'jane@example.com' },
			payment_methods: [],
		});
	mock
		.mockResolvedValueOnce(jane())
		.mockResolvedValueOnce(list(sub('jane@example.com')));
	await expect(
		api.subscriptions.list({ customer_id: 102482 }),
	).resolves.toBeDefined();
	mock
		.mockResolvedValueOnce(jane())
		.mockResolvedValueOnce(
			list(sub('jane@example.com'), sub('bob@example.com')),
		);
	expect(
		await words(api.subscriptions.list({ customer_id: 102482 })),
	).toContain('other customers in it');
	mock.mockResolvedValueOnce(
		list(sub('bob@example.com'), sub('jane@example.com')),
	);
	await expect(
		api.subscriptions.list({ product_id: 'NLxj6' }),
	).resolves.toBeDefined();
	mock.mockResolvedValueOnce(list(sub('bob@example.com', 'other')));
	expect(
		await words(api.subscriptions.list({ product_id: 'NLxj6' })),
	).toContain('other products in it');
	const paid = (product: object) =>
		yes({
			transactions: [{ id: 1, ...product }],
			pagination: { current_page: 1, has_more: false },
		});
	mock.mockResolvedValueOnce(paid({ service: { id: 'NLxj6' } }));
	await expect(
		api.transactions.list({ product_id: 'NLxj6' }),
	).resolves.toBeDefined();
	mock.mockResolvedValueOnce(paid({ product: { id: 'nlXJ6' } }));
	expect(await words(api.transactions.list({ product_id: 'NLxj6' }))).toContain(
		'other products in it',
	);
	// No product, or its number, says nothing about which product it is.
	for (const row of [
		{},
		{ product: null },
		{ product: { title: 'Pro' } },
		{ product: { id: 1023864 } },
	]) {
		mock.mockResolvedValueOnce(paid(row));
		const text = await words(api.transactions.list({ product_id: 'NLxj6' }));
		expect(text).toContain('cannot be checked');
		expect(text).not.toContain('other products');
	}
});

test('only "succeeded" is a paid charge', async () => {
	const answer = (status?: string) =>
		mock.mockResolvedValueOnce(yes({ charge_id: 'c1', amount: 19.99, status }));
	answer('succeeded');
	expect(await api.customers.charge(charge)).not.toHaveProperty('note');
	for (const status of ['processing', 'pending', undefined]) {
		answer(status);
		expect(await api.customers.charge(charge)).toMatchObject({
			data: { charge_id: 'c1' },
			note: expect.stringContaining('Do not charge again'),
		});
	}
	for (const status of ['failed', 'declined', 'canceled']) {
		answer(status);
		expect(await words(api.customers.charge(charge))).toContain(
			'nothing was paid',
		);
	}
});

test('each list names the paging its reply has', () => {
	const more = (
		id:
			| 'products.list'
			| 'transactions.list'
			| 'subscriptions.list'
			| 'customers.list',
	) => inputs[id].shape.per_page.description;
	expect(more('products.list')).toContain('data.next_page_url');
	expect(more('products.list')).not.toContain('has_more');
	for (const id of [
		'transactions.list',
		'subscriptions.list',
		'customers.list',
	] as const)
		expect(more(id)).toContain('pagination.has_more');
});

test('says how long an idempotency key protects', () => {
	for (const id of ['customers.charge', 'transactions.refund'] as const)
		expect(inputs[id].shape.idempotency_key.description).toContain(
			'After 10 minutes the same text',
		);
});

test('what stands in the examples is never sent, and neither is a hidden address', async () => {
	const invoice = {
		invoiceNo: 'INV-001',
		issueDate: '2026-09-01',
		dueDate: '2026-09-15',
		lineItems: [{ name: 'Consulting', quantity: 1, unitPrice: 50000 }],
		newInvoiceRecipient: { name: 'Jane Doe', email: 'jane@acme.test' },
	};
	const event_types = ['refund.created' as const];
	expect(
		await words(
			api.webhooks.create({
				webhook_url: 'https://example.com/hooks/commas',
				event_types,
			}),
		),
	).toContain('only for examples');
	expect(
		await words(
			api.webhooks.create({
				webhook_url: 'https://crm.acme.test/[set]',
				event_types,
			}),
		),
	).toContain('Give the whole value');
	expect(
		await words(
			api.invoices.create({
				...invoice,
				newInvoiceRecipient: { name: 'Jane Doe', email: 'jane@example.com' },
			}),
		),
	).toContain('only for examples');
	expect(
		await words(
			api.invoices.create({ ...invoice, bccEmail: 'boss@example.org' }),
		),
	).toContain('only for examples');
	expect(
		await words(
			api.customers.charge({
				...charge,
				idempotency_key: 'charge-2026-09-01-001',
			}),
		),
	).toContain('stands in the documentation');
	expect(
		await words(
			api.transactions.refund({
				...refund,
				idempotency_key: 'refund-2026-09-01-001',
			}),
		),
	).toContain('stands in the documentation');
	expect(mock).not.toHaveBeenCalled();
	// The unit of a discount is not documented, and the invoice is emailed before anybody sees it.
	expect(
		inputs['invoices.create'].safeParse({
			...invoice,
			discount: { type: 'percentage', value: 10 },
		}).success,
	).toBe(false);
});

test('routes that read letters as a number take digits only', () => {
	const args = {
		'products.listTransactions': 'productId',
		'subscriptions.listForProduct': 'productId',
		'customers.listPaymentMethods': 'customerId',
		'subscriptions.listUpgrades': 'subscriptionId',
		'transactions.list': 'customer_id',
	} as const;
	for (const [id, name] of Object.entries(args))
		for (const [value, good] of [
			[62, true],
			['62', true],
			['62oN7', false],
			[0, false],
			[-1, false],
			['', false],
			[1.5, false],
		] as const)
			expect([
				id,
				value,
				inputs[id as keyof typeof args].safeParse({ [name]: value }).success,
			]).toEqual([id, value, good]);
});

test('amounts keep to their unit', () => {
	const session = (more: object) =>
		inputs['checkoutSessions.create'].safeParse({
			product: { title: 'Call' },
			amount_cents: 19900,
			type: 'onetime_reusable',
			...more,
		}).success;
	expect(session({})).toBe(true);
	for (const amount_cents of [99, 199.5, 0, -100])
		expect(session({ amount_cents })).toBe(false);
	expect(session({ type: 'subscription' })).toBe(false);
	expect(session({ subscription: { frequency_days: 30 } })).toBe(false);
	expect(
		session({ type: 'subscription', subscription: { frequency_days: 30 } }),
	).toBe(true);
	const product = (more: object) =>
		inputs['products.create'].safeParse({
			title: 'Call',
			price: 19.99,
			...more,
		}).success;
	expect(product({})).toBe(true);
	expect(product({ price: 0.5 })).toBe(false);
	expect(product({ type: 'subscription' })).toBe(false);
	expect(
		product({
			type: 'subscription',
			payment_frequency_days: 30,
			free_trial_days: 7,
			initial_fee: 5,
		}),
	).toBe(false);
	for (const amount_cents of [0, -1, 10.5])
		expect(
			inputs['transactions.refund'].safeParse({ ...refund, amount_cents })
				.success,
		).toBe(false);
});

test('a link that sends its events elsewhere is not made by the way', () => {
	const webhook_url = 'https://example.org/hook';
	expect(
		inputs['checkoutSessions.create'].safeParse({
			product: { title: 'Call' },
			amount_cents: 19900,
			type: 'onetime_reusable',
			webhook_url,
		}).success,
	).toBe(false);
	expect(
		inputs['products.create'].safeParse({
			title: 'Call',
			price: 5,
			webhook_url,
		}).success,
	).toBe(false);
	expect(
		inputs['subscriptionLinks.create'].safeParse({
			title: 'Pro',
			price: 5,
			payment_frequency: 30,
			webhook_url,
		}).success,
	).toBe(false);
});

test('a change to an embedded checkout needs approval', () => {
	expect(endpointMeta['checkoutSessions.updateEmbedded']).toMatchObject({
		riskLevel: 'destructive',
		description: expect.stringContaining('every checkout'),
	});
});

test('metadata is text, and ways to pay are the ones Commas has', () => {
	const make = (metadata: object) => [
		inputs['checkoutSessions.create'].safeParse({
			product: { title: 'Call' },
			amount_cents: 19900,
			type: 'onetime_reusable',
			metadata,
		}).success,
		inputs['checkoutSessions.createEmbedded'].safeParse({ metadata }).success,
		inputs['checkoutSessions.updateEmbedded'].safeParse({
			checkoutSessionId: 's1',
			metadata,
		}).success,
	];
	for (const good of [
		{ plan: 'pro' },
		{ plan: 'pro', allowed_payment_methods: ['card', 'klarna'] },
	])
		expect(make(good)).toEqual([true, true, true]);
	for (const bad of [
		{ seats: 3 },
		{ a: { b: 'c' } },
		{ allowed_payment_methods: 'card' },
		{ allowed_payment_methods: ['cash'] },
		{ allowed_payment_methods: [] },
	])
		expect(make(bad)).toEqual([false, false, false]);
});

test('a trial, a sign-up fee and an end come whole or not at all', () => {
	for (const id of [
		'subscriptionLinks.create',
		'subscriptionLinks.preview',
	] as const) {
		const link = (more: object) =>
			inputs[id].safeParse({
				title: 'Plan',
				price: 25,
				payment_frequency: 30,
				...more,
			}).success;
		for (const good of [
			{},
			{ is_joining_fees: false },
			{ is_joining_fees: true, joining_fees: 25, joining_fee_days: 7 },
			{ is_free_trial: true, free_trial_days: 7 },
		])
			expect([good, link(good)]).toEqual([good, true]);
		for (const bad of [
			{ joining_fees: 25 },
			{ joining_fee_days: 7 },
			{ joining_fees: 25, joining_fee_days: 7 },
			{ is_joining_fees: true, joining_fees: 25 },
			{ is_joining_fees: false, joining_fees: 25 },
			{ free_trial_days: 7 },
			{ is_subscription_period: true },
		])
			expect([bad, link(bad)]).toEqual([bad, false]);
	}
});

test('a discount code is whole, and replacing one says so', () => {
	const code = {
		code: 'SUMMER20',
		discount_type: 'percentage',
		value: 20,
		duration: 'once',
		service_ids: [101],
	};
	const create = (more: object) =>
		inputs['discountCodes.create'].safeParse({ ...code, ...more }).success;
	expect(create({})).toBe(true);
	expect(create({ value: 120 })).toBe(false);
	expect(create({ value: 120, discount_type: 'cash' })).toBe(true);
	expect(create({ duration: 'multiple_months' })).toBe(false);
	expect(create({ duration: 'multiple_months', no_of_months: 3 })).toBe(true);
	expect(create({ limited_redemptions: true })).toBe(false);
	expect(create({ expiry: '2027-02-30' })).toBe(false);
	expect(create({ service_ids: [] })).toBe(false);
	const update = inputs['discountCodes.update'];
	expect(
		update.safeParse({ discountCodeId: 'z41y', expiry: '2027-12-31' }).success,
	).toBe(false);
	expect(update.safeParse({ discountCodeId: 'z41y', ...code }).success).toBe(
		false,
	);
	const whole = {
		discountCodeId: 'z41y',
		...code,
		limited_redemptions: false,
		one_time: true,
		expiry: '2027-12-31',
		expiry_time: '18:00',
		description: 'Summer',
	};
	expect(update.safeParse(whole).success).toBe(true);
	expect(
		update.safeParse({
			...whole,
			expiry: null,
			expiry_time: undefined,
			description: null,
		}).success,
	).toBe(true);
	for (const bad of [
		{ expiry: undefined },
		{ description: undefined },
		{ expiry: null },
		{ expiry_time: '6 pm' },
		{ expiry_time: '18:00:00' },
	])
		expect([bad, update.safeParse({ ...whole, ...bad }).success]).toEqual([
			bad,
			false,
		]);
	expect(create({ expiry_time: '18:00' })).toBe(false);
	expect(create({ expiry: '2027-08-31', expiry_time: '18:00' })).toBe(true);
	expect(endpointMeta['discountCodes.update'].riskLevel).toBe('destructive');
});

test('an upgrade names when it is paid', () => {
	const upgrade = (more: object) =>
		inputs['subscriptions.upgrade'].safeParse({
			subscriptionId: 12345,
			target_service_id: 1003,
			...more,
		}).success;
	expect(upgrade({})).toBe(false);
	expect(upgrade({ billing_mode: 'immediate' })).toBe(false);
	expect(upgrade({ billing_mode: 'immediate', payment_method_id: 'pm1' })).toBe(
		true,
	);
	expect(upgrade({ billing_mode: 'next_cycle' })).toBe(true);
});

test('an invoice goes to one recipient', () => {
	const invoice = (more: object) =>
		inputs['invoices.create'].safeParse({
			invoiceNo: 'INV-001',
			issueDate: '2026-09-01',
			dueDate: '2026-09-15',
			lineItems: [{ name: 'Consulting', quantity: 1, unitPrice: 50000 }],
			...more,
		}).success;
	const newInvoiceRecipient = { name: 'Jane Doe', email: 'jane@example.com' };
	expect(invoice({})).toBe(false);
	expect(invoice({ newInvoiceRecipient })).toBe(true);
	expect(
		invoice({
			newInvoiceRecipient: { ...newInvoiceRecipient, company: 'Acme' },
		}),
	).toBe(true);
	expect(invoice({ invoiceRecipientId: 'r1' })).toBe(true);
	expect(invoice({ newInvoiceRecipient, invoiceRecipientId: 'r1' })).toBe(
		false,
	);
	expect(invoice({ newInvoiceRecipient, dueDate: '2026-08-31' })).toBe(false);
	expect(invoice({ newInvoiceRecipient, lineItems: [] })).toBe(false);
});

test('a sandbox key goes to the sandbox, and nothing else is guessed', async () => {
	const at = (environment: string) =>
		createCorsair({
			plugins: [commas({ key: 'fixture-key', environment, permissions })],
		}).commas.api;
	mock.mockImplementation(async () => yes({ nextNumber: 'INV-001' }));
	await at('sandbox').invoices.getNextNumber({});
	expect(sent().url.origin).toBe('https://api-sandbox.commas.net');
	await at('Production').invoices.getNextNumber({});
	expect(sent().url.origin).toBe('https://www.fanbasis.com');
	await expect(at('qa').invoices.getNextNumber({})).rejects.toThrow(
		'production or sandbox',
	);
	expect(mock).toHaveBeenCalledTimes(2);
	mock.mockResolvedValueOnce(no('', 404));
	expect(await words(at('sandbox').invoices.getNextNumber({}))).toContain(
		'invoices do not exist in the sandbox',
	);
});

test('says what was refused in our words', async () => {
	mock.mockResolvedValueOnce(
		no('Invalid API key or unauthorized user context', 401),
	);
	await expect(api.products.list({})).rejects.toMatchObject({ status: 401 });
	mock.mockResolvedValueOnce(
		no(
			'API key does not have permission for this resource. Required scope(s): refunds',
			403,
		),
	);
	expect(await words(api.transactions.refund(refund))).toContain(
		'lacks the permission refunds',
	);
	mock.mockResolvedValueOnce(
		no(
			'Refund amount exceeds remaining refundable amount. Already refunded: $10.00, Remaining: $19.99',
			400,
		),
	);
	const text = await words(api.transactions.refund(refund));
	expect(text).toContain('more than what is left');
	expect(text).not.toContain('19.99');
	mock.mockResolvedValueOnce(
		no('No authorized subscription found for customer.', 404),
	);
	expect(await words(api.customers.charge(charge))).toContain(
		'The id can still be right',
	);
	mock.mockResolvedValueOnce(
		no('Validation failed', 400, {
			errors: {
				reason: ['The reason field is required for jane@example.com.'],
			},
		}),
	);
	const fields = await words(api.transactions.refund(refund));
	expect(fields).toContain('Check reason.');
	expect(fields).not.toContain('jane');
});

test('shows the signing secret once and never the path of an address', async () => {
	const hook = {
		id: '184',
		webhook_url: 'https://bob:pw@crm.example/in/s3cr3t?k=1',
		event_types: ['refund.created'],
		is_active: true,
	};
	const shown = { ...hook, webhook_url: 'https://crm.example/[set]' };
	mock.mockResolvedValueOnce(yes({ ...hook, secret_key: 'whsk_1' }));
	await expect(
		api.webhooks.create({
			webhook_url: hook.webhook_url,
			event_types: ['refund.created'],
		}),
	).resolves.toMatchObject({ data: { ...shown, secret_key: 'whsk_1' } });
	// The secret stays hidden in a list, should Commas ever send it there.
	mock.mockResolvedValueOnce(yes([{ ...hook, secret_key: 'whsk_1' }]));
	expect(JSON.stringify(await api.webhooks.list({}))).not.toContain('whsk_1');
	mock.mockResolvedValueOnce(yes([hook]));
	await expect(api.webhooks.list({})).resolves.toMatchObject({ data: [shown] });
	mock.mockResolvedValueOnce(
		yes({ product: { id: 45012 }, webhook_url: hook.webhook_url }),
	);
	await expect(
		api.checkoutSessions.get({ checkoutSessionId: 'NLxj6' }),
	).resolves.toMatchObject({
		data: { webhook_url: shown.webhook_url },
	});
});

test('a word of success needs the record it is about', async () => {
	mock.mockResolvedValueOnce(yes([]));
	expect(
		await words(
			api.checkoutSessions.create({
				product: { title: 'Call' },
				amount_cents: 19900,
				type: 'onetime_reusable',
			}),
		),
	).toContain('Check the outcome before retrying');
	mock.mockResolvedValueOnce(yes({ something: 1 }));
	expect(
		await words(api.webhooks.delete({ webhookSubscriptionId: '184' })),
	).toContain('Check the outcome before retrying');
});

test('a test event that was not sent is not done', async () => {
	const run = (data: object) => {
		mock.mockResolvedValueOnce(yes(data));
		return api.webhooks.test({
			webhookSubscriptionId: '184',
			event_type: 'payment.succeeded',
		});
	};
	expect(
		await words(
			run({ event_sent: false, response_status: 500, response_body: 'secret' }),
		),
	).toBe(
		'Commas webhooks.test: the reply says that the test event was not sent, and that the address answered 500. Check the outcome before retrying.',
	);
	expect(
		await words(run({ event_sent: false, response_status: null })),
	).toContain('was not sent. Check');
	// It was sent. What the address answered is for the caller to judge.
	await expect(
		run({ event_sent: true, response_status: 500 }),
	).resolves.toMatchObject({ data: { response_status: 500 } });
});
