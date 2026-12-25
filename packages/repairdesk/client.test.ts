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
				BearerToken: 'private',
				api_key: 'private',
				webhook_secret: 'private',
				merchant: 'private',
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
			items: [
				{
					security_code: 'private',
					unlock_code: 'private',
					UnlockCode: 'private',
					device_password: 'private',
					access_token: 'private',
				},
			],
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
		'purchaseOrders.update',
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

describe('tickets.update', () => {
	const line = { id: '3932', name: 'Repair', device: '1', price: '200.50' };
	const part = { name: 'Screen', price: 225, quantity: 1 };
	const ticket = () =>
		reply({
			success: true,
			statusCode: 200,
			data: {
				summary: { id: 2327 },
				devices: [{ id: '3932', parts: [{ id: '7516552', crossId: '604' }] }],
			},
		});
	const update = (Parts: object[], id: string | number = line.id) =>
		api.tickets.update({
			summary: { id: 2327 },
			devices: [{ ...line, id, Parts }],
		} as never);

	test('sends known parts with their id and new ones without', async () => {
		ticket();
		reply({ success: true, statusCode: 200, data: {} });
		await update([
			{ id: '604', ...part },
			{ id: null, ...part },
		]);
		expect(
			mock.mock.calls.map(([to, init]) => [init?.method, String(to)]),
		).toEqual([
			['GET', 'https://api.repairdesk.co/api/web/v1/tickets/2327'],
			['PUT', 'https://api.repairdesk.co/api/web/v1/ticket/updateticket'],
		]);
		expect(JSON.parse(String(mock.mock.calls[1]![1]?.body))).toEqual({
			summary: { id: 2327 },
			devices: [{ ...line, Parts: [{ id: '604', ...part }, part] }],
		});
	});
	test('never sends a part or line RepairDesk would add again', async () => {
		await expect(update([part])).rejects.toThrow('Parts.0.id');
		expect(mock).not.toHaveBeenCalled();
		// The id of the part in the reply is not the one an update takes.
		ticket();
		await expect(update([{ id: '7516552', ...part }])).rejects.toThrow(
			'Use the crossId from tickets.getDetails',
		);
		ticket();
		await expect(update([], 77)).rejects.toThrow('no line of this ticket');
		reply({ success: true, statusCode: 200, data: {} });
		await expect(update([])).rejects.toThrow('Nothing was changed');
		reply({ success: false, statusCode: 404 });
		await expect(update([])).rejects.toMatchObject({ status: 404 });
		expect(mock.mock.calls.every(([, init]) => init?.method === 'GET')).toBe(
			true,
		);
	});
	test('takes the conditions of a read, as records or as names with a result', async () => {
		const checks = [
			{ name: 'Power Button', result: 1 },
			{ name: 'Volume Button', result: 0 },
		];
		const read = async (list: (string | (typeof checks)[number])[]) => {
			reply({
				success: true,
				statusCode: 200,
				data: {
					summary: { id: 2327 },
					devices: [
						{
							id: '3932',
							device: { id: '1', name: 'Phone' },
							status: { name: 'In Progress' },
							PreConditions: list,
							PostConditions: list,
							suplied: list,
							parts: [],
						},
					],
				},
			});
			const { data } = await api.tickets.getDetails({ ticket_id: '2327' });
			const line = data!.devices![0]!;
			expect(line).toMatchObject({ PreConditions: list, suplied: list });
			return line;
		};
		// What the texts of both operations say: a name needs the result that the person gives.
		const whole = (list: Awaited<ReturnType<typeof read>>['suplied']) =>
			list!.map((item) =>
				typeof item === 'object'
					? { name: String(item!.name), result: Number(item!.result) }
					: { name: String(item), result: 1 },
			);
		for (const [list, results] of [
			[checks, [1, 0]],
			[checks.map(({ name }) => name), [1, 1]],
		] as const) {
			const line = await read([...list]);
			ticket();
			reply({ success: true, statusCode: 200, data: {} });
			await api.tickets.update({
				summary: { id: 2327 },
				devices: [
					{
						id: line.id!,
						name: 'Repair',
						device: line.device!.id!,
						price: '200.50',
						status: String(line.status!.name),
						PreConditions: whole(line.PreConditions),
						PostConditions: whole(line.PostConditions),
						supplied: whole(line.suplied),
						Parts: [],
					},
				],
			});
			const items = checks.map(({ name }, n) => ({ name, result: results[n] }));
			expect(
				JSON.parse(String(mock.mock.calls.at(-1)![1]?.body)).devices[0],
			).toMatchObject({
				device: '1',
				status: 'In Progress',
				PreConditions: items,
				PostConditions: items,
				supplied: items,
			});
		}
		// A bare name is refused before anything is sent.
		mock.mockClear();
		await expect(
			api.tickets.update({
				summary: { id: 2327 },
				devices: [{ ...line, PreConditions: ['Power Button'], Parts: [] }],
			} as never),
		).rejects.toThrow('PreConditions.0');
		await expect(
			api.tickets.update({
				summary: { id: 2327 },
				devices: [{ ...line, supplied: [{ name: 'Charger' }], Parts: [] }],
			} as never),
		).rejects.toThrow('supplied.0.result');
		expect(mock).not.toHaveBeenCalled();
	});
	test('adds a new line with id 0', async () => {
		ticket();
		reply({ success: true, statusCode: 200, data: {} });
		await update([{ id: null, ...part }], 0);
		expect(mock).toHaveBeenCalledTimes(2);
	});
});

test('takes a refusal inside data for a refusal', async () => {
	reply({ statusCode: 200, message: '', data: { success: false } });
	await expect(api.customers.delete({ customer_id: '1' })).rejects.toThrow(
		'the answer reports an error',
	);
});

test('takes the custom fields of any store, and the numbers of the vendor', async () => {
	const summary = { customer_id: '376' };
	reply({ success: true, statusCode: 200, data: {} });
	const customFields = [{ color: { label: 'Color', value: 'red' } }];
	const ticket = { summary, devices: [{ device: '1' }], customFields };
	await api.tickets.create(ticket);
	expect(JSON.parse(String(mock.mock.calls[0]![1]?.body))).toEqual(ticket);
	reply({ success: true, statusCode: 200, data: {} });
	await api.invoices.create({
		summary: { customer_id: 388, due_on: 1472122800 },
		items: [{ product_id: 1742698, quantity: 2, price: 20 }],
	});
	reply({ success: true, statusCode: 200, data: {} });
	await api.products.create({ name: 'Cable', price: 19.99, cost_price: 7.5 });
	expect(mock).toHaveBeenCalledTimes(3);
});

test('changes a trade-in with prices in cents', async () => {
	for (const prices of [
		{ retail_price: 199.99, cost_price: 80.5 },
		// As a read gives them.
		{ retail_price: '199.99', cost_price: '80.50' },
	]) {
		mock.mockClear();
		reply({ success: true, statusCode: 200, data: {} });
		await api.tradeIns.update({ id: '12', ...prices });
		expect(JSON.parse(String(mock.mock.calls[0]![1]?.body))).toEqual(prices);
	}
	await expect(
		api.tradeIns.update({ id: '12', retail_price: 'a lot' }),
	).rejects.toThrow('retail_price');
});

test('refuses money calls without what they need', async () => {
	await expect(api.tickets.create({} as never)).rejects.toThrow();
	await expect(
		api.invoices.create({ summary: { customer_id: 1 }, items: [] }),
	).rejects.toThrow('items');
	const payment = { invoice_id: '1', method: 'Cash' };
	for (const amount of [0, -45])
		await expect(
			api.invoices.addPayment({ ...payment, amount }),
		).rejects.toThrow('amount');
	await expect(
		api.invoices.addPayment({
			...payment,
			amount: 45,
			payment_date: 1472122800000,
		}),
	).rejects.toThrow('not milliseconds');
	await expect(
		api.tradeIns.convertToProduct({ type: 2, tradein_id: 1 }),
	).rejects.toThrow('Give product_id');
	expect(mock).not.toHaveBeenCalled();
});
