import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta } from './endpoints';
import { repairdesk } from './index';

const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const { api } = createCorsair({
	plugins: [
		repairdesk({ key: 'fixture-token', permissions: { mode: 'open' } }),
	],
}).repairdesk;
const reply = (body: object, init?: ResponseInit) =>
	mock.mockResolvedValueOnce(Response.json(body, init));

test('reads the real status that version 1 puts in a 200', async () => {
	for (const [status, words] of [
		[401, 'credentials were not accepted'],
		[403, 'no permission for this'],
		[404, 'no such record'],
		[500, 'Check the outcome before retrying'],
	] as const) {
		// The answer of https://api.repairdesk.co/api/web/v1/statuses to a wrong token, with other statuses.
		reply({
			success: false,
			statusCode: status,
			message: 'private',
			data: { name: 'Unauthorized', message: 'private', code: 0, status },
		});
		const error = await api.tickets
			.addNote({ id: 1, type: 0, note: 'a' })
			.catch((e: Error) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status });
		expect(String(error)).toContain(words);
		expect(String(error)).not.toContain('private');
	}
});

test('names the fields version 2 refuses', async () => {
	reply(
		{
			statusCode: 400,
			message: 'private',
			errors: { order_date: ['private'] },
		},
		{ status: 400 },
	);
	const error = await api.purchaseOrders
		.update({ po_id: '1', notes: 'a' })
		.catch((e: Error) => e);
	expect(String(error)).toContain('Check order_date');
	expect(String(error)).not.toContain('private');
});

test('takes the wait from either version', async () => {
	for (const name of ['Retry-After', 'X-RateLimit-Reset']) {
		reply({ statusCode: 429 }, { status: 429, headers: { [name]: '61' } });
		expect(
			await api.tickets
				.deleteItem({ ticket_id: '1', item_id: '2' })
				.catch((e: Error) => e),
		).toMatchObject({ status: 429, retryAfter: 61_000 });
	}
	// Version 1 can answer 200 and put the limit in the body.
	reply(
		{ success: false, statusCode: 429 },
		{ headers: { 'Retry-After': '120' } },
	);
	expect(
		await api.invoices
			.addPayment({ invoice_id: '1', amount: 1, method: 'Cash' })
			.catch((e: Error) => e),
	).toMatchObject({ status: 429, retryAfter: 120_000 });
});

test('leaves the keys of the payment provider out', async () => {
	reply({
		success: true,
		statusCode: 200,
		data: [
			{
				name: 'Card',
				token: 'private',
				ApiKey: 'private',
				BerearToken: 'private',
				SignatureKey: 'private',
			},
		],
	});
	expect(await api.invoices.listPaymentMethods({})).toMatchObject({
		data: [{ name: 'Card' }],
	});
	reply({ success: true, data: [{ name: 'Card', ApiKey: 'private' }] });
	expect(
		JSON.stringify(await api.invoices.listPaymentMethods({})),
	).not.toContain('private');
});

test('sends lists with brackets, and a period as two days', async () => {
	reply({ statusCode: 200, message: '', data: { items: [] } });
	await api.purchaseOrders.list({
		status: ['Pending', 'Received'],
		order_dates: ['2027-01-01', '2027-01-31'],
	});
	const { searchParams } = new URL(String(mock.mock.calls[0]![0]));
	expect([...searchParams]).toEqual([
		['status[]', 'Pending'],
		['status[]', 'Received'],
		['order_dates[]', '2027-01-01'],
		['order_dates[]', '2027-01-31'],
	]);
});

test('leaves device codes, PINs and signatures out', async () => {
	reply({
		success: true,
		statusCode: 200,
		message: 'OK',
		data: {
			LeadsData: [{ id: 1, devices: [{ id: 4711, securityCode: 'private' }] }],
		},
	});
	const text = JSON.stringify(await api.appointments.list({}));
	expect(text).toContain('4711');
	expect(text).not.toContain('private');
	reply({
		statusCode: 200,
		message: '',
		data: {
			id: 1,
			signature: 'private',
			items: [{ security_code: 'private' }],
		},
	});
	const ticket = await api.tickets.get({ ticket_id: '1' });
	expect(JSON.stringify(ticket)).not.toContain('private');
});

test('needs approval for money, messages and calls that replace', async () => {
	for (const id of [
		'tickets.create',
		'tickets.update',
		'tickets.sendSms',
		'tickets.sendEmail',
		'tickets.convertToInvoice',
		'customers.update',
		'customers.adjustStoreCredit',
		'customers.adjustLoyalty',
		'invoices.create',
		'invoices.addPayment',
		'purchaseOrders.create',
		'purchaseOrders.setItems',
		'products.adjustStock',
		'services.create',
		'services.replace',
		'variantAttributes.replace',
	] as const)
		expect(endpointMeta[id].riskLevel).toBe('destructive');
	await expect(
		api.customers.create({ first_name: 'Ana', sms_opt_in: 1 } as never),
	).rejects.toThrow('there is no field sms_opt_in');
	await expect(
		api.purchaseOrders.update({ po_id: '1', items: [] } as never),
	).rejects.toThrow('there is no field items');
	await expect(
		api.serials.deleteMany({ product_id: '1', ids: [] }),
	).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});
