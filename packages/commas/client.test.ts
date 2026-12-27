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
const words = (promise: Promise<unknown>) =>
	promise.then(
		() => 'no failure',
		(error: Error) => error.message,
	);
const refund = {
	transactionId: 'pX9vQ',
	amount_cents: 2500,
	reason: 'Unused portion',
};
const charge = {
	customerId: 102482,
	payment_method_id: 'pm1',
	amount_cents: 1999,
	description: 'Call',
};
const refunded = {
	refund_id: 'd8Kw2',
	transaction_id: 'pX9vQ',
	refund_amount: 25,
	refund_amount_cents: 2500,
};

test('charges and refunds carry the idempotency key as a header only', async () => {
	mock.mockResolvedValueOnce(yes(refunded));
	await api.transactions.refund({
		...refund,
		idempotency_key: 'refund-req-001',
	});
	expect(sent().headers.get('Idempotency-Key')).toBe('refund-req-001');
	expect(sent().body).toEqual({ amount_cents: 2500, reason: 'Unused portion' });
	mock.mockResolvedValueOnce(
		yes({ charge_id: 'c1', amount: 19.99, status: 'succeeded' }),
	);
	await api.customers.charge({ ...charge, idempotency_key: 'charge-req-001' });
	expect(sent().headers.get('Idempotency-Key')).toBe('charge-req-001');
	expect(sent().body).toEqual({
		payment_method_id: 'pm1',
		amount_cents: 1999,
		description: 'Call',
	});
	mock.mockResolvedValueOnce(yes({ charge_id: 'c2' }));
	await api.customers.charge(charge);
	expect(sent().headers.has('Idempotency-Key')).toBe(false);
	for (const idempotency_key of ['', 'a b', 'a\nb', 'é'])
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
	mock.mockResolvedValueOnce(no('not found', 404));
	await expect(
		api.transactions.refund({ ...refund, transactionId: '7' }),
	).rejects.toMatchObject({ status: 404 });
	expect(mock).toHaveBeenCalledTimes(4);
	mock.mockResolvedValueOnce(row(5));
	await expect(
		api.transactions.get({ transactionId: '919049' }),
	).rejects.toThrow('by its number');
	mock.mockResolvedValueOnce(row(919049));
	await expect(
		api.transactions.get({ transactionId: 'ORD-8F3K-2MQ9-X7LP' }),
	).resolves.toBeDefined();
});

test('a customer Commas does not know never becomes everyone', async () => {
	const list = (...fans: string[]) =>
		yes({
			transactions: fans.map((id, n) => ({ id: n + 1, fan: { id } })),
			pagination: { current_page: 1, has_more: false },
		});
	mock.mockImplementation(async () => list('5yWjR', '8kLmN'));
	expect(await words(api.transactions.list({ customer_id: 999 }))).toContain(
		'listed the payments of everyone',
	);
	await expect(api.transactions.list({})).resolves.toBeDefined();
	mock.mockResolvedValueOnce(list('5yWjR', '5yWjR'));
	await expect(
		api.transactions.list({ customer_id: 102482 }),
	).resolves.toBeDefined();
	mock.mockResolvedValueOnce(list());
	await expect(
		api.transactions.list({ customer_id: 102482 }),
	).resolves.toBeDefined();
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
	expect(
		update.safeParse({
			discountCodeId: 'z41y',
			...code,
			limited_redemptions: false,
			one_time: true,
		}).success,
	).toBe(true);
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
