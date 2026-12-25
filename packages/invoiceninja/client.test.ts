import { send, server } from './client';
import type { routes } from './endpoints/routes';
import {
	invoiceninjaEndpointInputSchemas as inputs,
	invoiceninjaEndpointOutputSchemas as outputs,
} from './endpoints/types';
import { invoiceninja } from './index';

const options = JSON.stringify({
	baseUrl: 'https://billing.example.org',
	key: 'fixture',
});
const id = 'VolejRejNm';
const other = 'Wpmbk5ezJn';

// A request body is JSON or a form, and each test checks its own.
let calls: { url: string; method?: string; body: unknown }[];
let replies: Response[];
// Any reply counts here: only the failure is looked at.
const failure = async (call: Promise<unknown>): Promise<Error> =>
	call.then(
		() => {
			throw new Error('The call was expected to fail');
		},
		(error) => error,
	);
// Some replies are broken on purpose.
const json = (body: unknown, status = 200) =>
	new Response(JSON.stringify(body), { status });

beforeEach(() => {
	calls = [];
	replies = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
		calls.push({
			url: String(url).replace('https://billing.example.org/api/v1/', ''),
			method: init?.method,
			body: typeof init?.body === 'string' ? JSON.parse(init.body) : init?.body,
		});
		return replies.shift() ?? json({ data: { id } });
	});
});
afterEach(() => jest.restoreAllMocks());

test.each([
	['https://billing.example.org', 'https://billing.example.org'],
	['billing.example.org/', 'https://billing.example.org'],
	['https://billing.example.org/api/v1/', 'https://billing.example.org'],
	['https://billing.example.org/api', 'https://billing.example.org'],
	['https://example.org/ninja/', 'https://example.org/ninja'],
	[
		'https://billing.example.org/?a=1#/dashboard',
		'https://billing.example.org',
	],
	['https://app.invoicing.co/#/settings', 'https://invoicing.co'],
	['http://localhost:8000', 'http://localhost:8000'],
])('reads the server address %s', (raw, expected) => {
	expect(server(raw)).toBe(expected);
});

test.each([
	'http://billing.example.org',
	'https://user:pass@billing.example.org',
	'https://billing.example.org\\@evil.example',
	'ftp://billing.example.org',
	'https://',
])('refuses the server address %s', (raw) => {
	expect(() => server(raw)).toThrow('Invalid server URL');
});

test('uses the hosted service without a server address', async () => {
	replies = [json({ company_name: 'Example', user_name: 'Sam' })];
	await send(JSON.stringify({ key: 'fixture' }), 'account.get', {});
	expect(calls[0]?.url).toBe('https://invoicing.co/api/v1/ping');
});

describe('a refused call', () => {
	test.each([
		[403, 'Invalid token', 401, 'API token was not accepted'],
		[403, 'User inactive', 403, 'is inactive'],
		[403, 'Feature not available with free / unpaid account.', 403, 'plan'],
		[403, 'Something else', 403, 'do not allow'],
		[401, 'This action is unauthorized.', 403, 'may not do this'],
		[401, 'private text about a lock', 403, 'or the record is locked'],
		[409, 'Still working.....', 409, 'still being made'],
		[400, 'private text of a record', 400, 'no such record'],
		[422, 'private value', 422, 'not accepted'],
	])('%i "%s" is reported as %i', async (from, message, status, words) => {
		replies = [json({ message }, from)];
		const error = await failure(send(options, 'account.get', {}));
		expect(error).toMatchObject({ status });
		expect(error.message).toContain(`(${status})`);
		expect(error.message).toContain(words);
		expect(error.message).not.toContain('private');
	});
	test('a refused token stays what it is', async () => {
		replies = [json({ error: 'Unauthenticated.' }, 401)];
		await expect(send(options, 'account.get', {})).rejects.toMatchObject({
			status: 401,
		});
	});
	test('names the fields, not what was in them', async () => {
		replies = [
			json(
				{
					message: 'The given data was invalid.',
					errors: { 'line_items.0.cost': ['private value'] },
				},
				422,
			),
		];
		const error = await failure(send(options, 'invoices.create', {}));
		expect(error.message).toContain('line_items.0.cost');
		expect(error.message).not.toContain('private');
	});
});

describe('a list', () => {
	test('leaves archived and deleted records out unless asked', async () => {
		await send(options, 'invoices.list', {});
		await send(options, 'invoices.list', { status: ['active', 'deleted'] });
		expect(calls.map(({ url }) => decodeURIComponent(url))).toEqual([
			'invoices?status=active',
			'invoices?status=active,deleted',
		]);
	});
});

describe('an action on several records', () => {
	const run = (
		name: keyof typeof routes,
		records: object[],
		more: object = {},
	) => {
		replies = [json({ data: records, meta: {} })];
		return send(options, name, { ids: [id, other, other], ...more });
	};
	test('asks for all records at once and tells what did not change', async () => {
		await expect(
			run('invoices.markSent', [{ id, status_id: '1' }]),
		).resolves.toEqual({
			data: [{ id, status_id: '1' }],
			notFound: [other],
			unchanged: [id],
		});
		expect(calls[0]).toEqual({
			url: 'invoices/bulk',
			method: 'POST',
			body: { ids: [id, other], action: 'mark_sent', per_page: 2 },
		});
	});
	test.each([
		['clients.archive', { archived_at: 1 }, { archived_at: 0 }, {}],
		['clients.delete', { is_deleted: true }, { is_deleted: false }, {}],
		[
			'clients.restore',
			{ archived_at: 0, is_deleted: false },
			{ archived_at: 1, is_deleted: true },
			{},
		],
		[
			'clients.assignGroup',
			{ group_settings_id: 'g' },
			{ group_settings_id: '' },
			{ group_settings_id: 'g' },
		],
		[
			'expenses.setField',
			{ should_be_invoiced: true },
			{ should_be_invoiced: false },
			{ column: 'should_be_invoiced', new_value: 'true' },
		],
		['tasks.start', { time_log: '[[1,2],[3,0]]' }, { time_log: '[[1,2]]' }, {}],
		['tasks.stop', { time_log: '[[1,2]]' }, { time_log: '[[1,0]]' }, {}],
		['tasks.stop', { time_log: '' }, {}, {}],
		['tasks.stop', { time_log: '[]' }, { time_log: 'broken' }, {}],
		[
			'purchaseOrders.createExpense',
			{ expense_id: 'e' },
			{ expense_id: '' },
			{},
		],
		['quotes.convertToProject', { project_id: 'p' }, { project_id: '' }, {}],
		['recurringExpenses.start', { status_id: '2' }, { status_id: '3' }, {}],
		['recurringExpenses.stop', { status_id: '3' }, { status_id: '2' }, {}],
	] as const)('%s checks each record', async (name, done, open, more) => {
		await expect(
			run(
				name,
				[
					{ id, ...done },
					{ id: other, ...open },
				],
				more,
			),
		).resolves.toMatchObject({ notFound: [], unchanged: [other] });
	});
	test('says so when there is no record at all', async () => {
		replies = [json({ message: 'No Invoices Found' })];
		await expect(
			send(options, 'invoices.cancel', { ids: [id] }),
		).resolves.toEqual({ data: [], notFound: [id], unchanged: [] });
		replies = [
			new Response('{"message":"No Invoices Found"}', {
				headers: { 'Content-Type': 'application/json' },
			}),
		];
		await expect(
			send(options, 'invoices.getPdf', { ids: [id] }),
		).rejects.toThrow('no such records');
	});
	test('says which recurring invoices were not sent now', async () => {
		const [sent, active, refused, gone] = [id, other, 'a', 'b'];
		const then = '2026-12-01 09:00:00';
		const now = '2026-12-25 09:00:00';
		replies = [
			json({ data: { id: sent, status_id: '1', last_sent_date: '' } }),
			json({ data: { id: active, status_id: '2', last_sent_date: then } }),
			json({ data: { id: refused, status_id: '1', last_sent_date: '' } }),
			json({ message: 'private' }, 400),
			json({
				data: [
					{ id: sent, status_id: '2', last_sent_date: now },
					{ id: active, status_id: '2', last_sent_date: then },
					{ id: refused, status_id: '1', last_sent_date: '' },
				],
			}),
		];
		await expect(
			send(options, 'recurringInvoices.sendNow', {
				ids: [sent, active, refused, gone],
			}),
		).resolves.toMatchObject({
			notFound: [gone],
			unchanged: [active, refused],
		});
		expect(calls.map(({ method }) => method)).toEqual([
			...['GET', 'GET', 'GET', 'GET'],
			'POST',
		]);
		expect(calls[4]).toMatchObject({
			url: 'recurring_invoices/bulk',
			body: { action: 'send_now', ids: [sent, active, refused, gone] },
		});
	});
	test('sends nothing now when the server cannot be read', async () => {
		replies = [json({}, 500)];
		await expect(
			send(options, 'recurringInvoices.sendNow', { ids: [id] }),
		).rejects.toThrow('(500)');
		expect(calls).toHaveLength(1);
	});
	test('sends yes and no as the database reads them', async () => {
		await run('expenses.setField', [], {
			column: 'uses_inclusive_taxes',
			new_value: 'false',
		});
		expect(calls[0]?.body).toMatchObject({ new_value: '0' });
		await expect(
			run('expenses.setField', [], {
				column: 'uses_inclusive_taxes',
				new_value: 'maybe',
			}),
		).rejects.toThrow('true or false expected');
		expect(calls).toHaveLength(1);
	});
});

describe('a change keeps what the server would reset', () => {
	const change = async (
		name: keyof typeof routes,
		now: object,
		args: object,
	) => {
		replies = [json({ data: { id, ...now } })];
		await send(options, name, { id, ...args });
		expect(calls.map(({ method }) => method)).toEqual(['GET', 'PUT']);
		return calls[1]?.body;
	};
	// The server replaces the settings of a client as a whole.
	const settings = {
		currency_id: '3',
		payment_terms: '7',
		language_id: '13',
		send_reminders: false,
		enable_reminder1: false,
		auto_bill: 'off',
	};
	test('all settings of a client', async () => {
		await expect(
			change('clients.update', { settings }, { name: 'New' }),
		).resolves.toEqual({ name: 'New', settings });
		calls = [];
		await expect(
			change(
				'clients.update',
				{ settings },
				{ settings: { payment_terms: '30', currency_id: '1' } },
			),
		).resolves.toEqual({
			settings: { ...settings, payment_terms: '30', currency_id: '1' },
		});
		calls = [];
		await expect(
			change(
				'clients.setContacts',
				{ settings, contacts: [] },
				{ contacts: [{ email: 'sam@example.org' }] },
			),
		).resolves.toEqual({ settings, contacts: [{ email: 'sam@example.org' }] });
	});
	test.each(['clients.setContacts', 'vendors.setContacts'] as const)(
		'%s leaves who gets email and who comes first as it is',
		async (name) => {
			const contacts = [
				{ id, is_primary: false, send_email: false, cc_only: true },
				{ id: other, is_primary: true, send_email: true, cc_only: false },
			];
			const now = { settings: {}, contacts };
			await expect(
				change(name, now, {
					contacts: [{ id, phone: '1' }, { id: other }, { first_name: 'Kim' }],
				}),
			).resolves.toMatchObject({
				contacts: [
					{ ...contacts[0], phone: '1' },
					contacts[1],
					{ first_name: 'Kim' },
				],
			});
			calls = [];
			await expect(
				change(name, now, {
					contacts: [{ id, is_primary: true }, { id: other }],
				}),
			).resolves.toMatchObject({
				contacts: [
					{ id, is_primary: true, send_email: false },
					{ id: other, send_email: true, cc_only: false },
				],
			});
			for (const broken of [now, { settings: {} }]) {
				calls = [];
				replies = [json({ data: { id, ...broken } })];
				await expect(
					send(options, name, { id, contacts: [{ id: 'someone' }] }),
				).rejects.toThrow(/nothing was changed/i);
				expect(calls).toHaveLength(1);
			}
		},
	);
	test('the plan of a recurring invoice when only the charging changes', async () => {
		await expect(
			change(
				'recurringInvoices.setAutoBill',
				{ exchange_rate: 1.2, next_send_date: '2027-01-01' },
				{ auto_bill: 'optin' },
			),
		).resolves.toEqual({
			auto_bill: 'optin',
			exchange_rate: 1.2,
			next_send_date: '2027-01-01',
		});
		expect(calls[1]?.url).toBe(`recurring_invoices/${id}`);
	});
	test('the times of a task', async () => {
		const time_log = '[[1,2,"Old",true]]';
		await expect(
			change(
				'tasks.update',
				{ time_log, number: '0042' },
				{ description: 'New' },
			),
		).resolves.toEqual({ description: 'New', time_log, number: '0042' });
	});
	test('the other times when one is added', async () => {
		const body = await change(
			'tasks.addTime',
			{ time_log: '[[1,2,"Old",false]]', number: '0042' },
			{ start: 3, end: 4 },
		);
		expect(body).toEqual({
			number: '0042',
			time_log: '[[1,2,"Old",false],[3,4,"",true]]',
		});
	});
	test('the currency of a client, or of its group', async () => {
		await expect(
			change(
				'clients.update',
				{ settings: { currency_id: 3 } },
				{ settings: { payment_terms: '30' } },
			),
		).resolves.toEqual({ settings: { payment_terms: '30', currency_id: '3' } });
		expect(calls[0]?.url).toBe(`clients/${id}?include=group_settings`);
		calls = [];
		await expect(
			change(
				'clients.setContacts',
				{
					settings: {},
					contacts: [],
					group_settings: { settings: { currency_id: '2' } },
				},
				{ contacts: [] },
			),
		).resolves.toEqual({ contacts: [], settings: { currency_id: '2' } });
	});
	test.each([
		[
			'recurringInvoices.update',
			{ exchange_rate: 1.2, next_send_date: '2027-01-01' },
			{ terms: 'x' },
		],
		['products.update', { quantity: 5 }, { price: 3 }],
		['expenses.update', { currency_id: '3' }, { amount: 3 }],
		['recurringExpenses.update', { currency_id: '3' }, { amount: 3 }],
		[
			'bankTransactions.update',
			{ amount: 1, date: '2026-12-01', bank_integration_id: 'b' },
			{ description: 'x' },
		],
		[
			'bankTransactionRules.update',
			{ name: 'Hosting' },
			{ auto_convert: true },
		],
		['locations.update', { client_id: 'c', vendor_id: '' }, { city: 'Oslo' }],
		['subscriptions.update', { steps: 'cart' }, { name: 'x' }],
		[
			'schedules.update',
			{
				template: 'email_statement',
				next_run: '2027-01-01',
				parameters: { clients: ['c'] },
			},
			{ is_paused: true },
		],
		[
			'webhooks.update',
			{ target_url: 'https://example.org', event_id: '2', rest_method: 'put' },
			{ headers: { a: 'b' } },
		],
	] as const)('%s', async (name, now, args) => {
		const kept = Object.entries(now).filter(([, value]) => value !== '');
		await expect(change(name, now, args)).resolves.toEqual({
			...Object.fromEntries(kept),
			...args,
		});
	});
	test('sends nothing when a part that would be lost cannot be read', async () => {
		for (const [name, now, args] of [
			['tasks.update', {}, { description: 'x' }],
			['tasks.addTime', {}, { start: 3, end: 4 }],
			[
				'tasks.addTime',
				{ time_log: 'broken', number: '1' },
				{ start: 3, end: 4 },
			],
			['tasks.update', { time_log: '[]' }, { description: 'x' }],
			['products.update', {}, { price: 3 }],
			['clients.update', { settings: 'broken' }, { name: 'x' }],
			['groupSettings.update', {}, { name: 'x' }],
			['designs.update', { design: ['broken'] }, { name: 'x' }],
		] as const) {
			calls = [];
			replies = [json({ data: { id, ...now } })];
			await expect(send(options, name, { id, ...args })).rejects.toThrow();
			expect(calls.map(({ method }) => method)).toEqual(['GET']);
		}
	});
	test('the other settings of a group and parts of a design', async () => {
		await expect(
			change(
				'groupSettings.update',
				{ settings: { currency_id: '1', payment_terms: '7' } },
				{ settings: { payment_terms: '30', currency_id: undefined } },
			),
		).resolves.toEqual({
			settings: { currency_id: '1', payment_terms: '30' },
		});
		calls = [];
		await expect(
			change('designs.update', { design: { body: 'b' } }, { name: 'New' }),
		).resolves.toEqual({ name: 'New', design: { body: 'b' } });
		calls = [];
		// PHP writes an empty object as a list.
		await expect(
			change('groupSettings.update', { settings: [] }, { name: 'New' }),
		).resolves.toEqual({ name: 'New', settings: {} });
	});
	test('sends nothing when the record cannot be read', async () => {
		for (const reply of [json({ message: 'x' }, 404), json({})]) {
			calls = [];
			replies = [reply];
			await expect(
				send(options, 'tasks.update', { id, description: 'x' }),
			).rejects.toThrow();
			expect(calls).toHaveLength(1);
		}
	});
	test('does not read first when nothing would be lost', async () => {
		await send(options, 'products.update', { id, quantity: 2 });
		await send(options, 'tasks.update', {
			id,
			number: '7',
			time_log: [{ start: 1, end: 2 }],
		});
		expect(calls.map(({ body }) => body)).toEqual([
			{ quantity: 2 },
			{ number: '7', time_log: '[[1,2,"",true]]' },
		]);
	});
	test('changes a sent document only when told to', async () => {
		await expect(
			change('invoices.update', { status_id: '1' }, { terms: 'x' }),
		).resolves.toEqual({ terms: 'x' });
		for (const name of [
			'invoices.update',
			'quotes.update',
			'credits.update',
			'purchaseOrders.update',
		] as const) {
			calls = [];
			replies = [json({ data: { id, status_id: '2' } })];
			await expect(send(options, name, { id, terms: 'x' })).rejects.toThrow(
				`${name}Sent changes it`,
			);
			expect(calls).toHaveLength(1);
		}
		calls = [];
		await send(options, 'invoices.updateSent', { id, terms: 'x' });
		expect(calls.map(({ method }) => method)).toEqual(['PUT']);
	});
	test('sets the stock only when told to', async () => {
		await change(
			'products.setStock',
			{ quantity: 1 },
			{ in_stock_quantity: 40 },
		);
		expect(calls[1]).toMatchObject({
			url: `products/${id}?update_in_stock_quantity=true`,
			body: { quantity: 1, in_stock_quantity: 40 },
		});
	});
});

describe('payments', () => {
	const provider = { company_gateway_id: 'g', is_manual: false };
	test.each([
		['payments.update', { status_id: '4', is_manual: true }, undefined],
		// Matched with a bank transaction: no provider, though not by hand.
		['payments.update', { status_id: '4', is_manual: false }, undefined],
		['payments.update', { status_id: '4', ...provider }, 'payment provider'],
		[
			'payments.update',
			{ status_id: '1', is_manual: true },
			'only a completed',
		],
		[
			'payments.update',
			{ status_id: '6', is_manual: true },
			'only a completed',
		],
		['payments.update', {}, 'only a completed'],
		['payments.apply', { status_id: '4', ...provider }, undefined],
		['payments.apply', { status_id: '1', ...provider }, 'only a completed'],
	] as const)('%s on %j', async (name, now, refusal) => {
		replies = [json({ data: { id, ...now } })];
		const call = send(options, name, { id, private_notes: 'x' });
		if (refusal) await expect(call).rejects.toThrow(refusal);
		else await call;
		expect(calls.map(({ method }) => method)).toEqual(
			refusal ? ['GET'] : ['GET', 'PUT'],
		);
	});

	const refund = (gateway_refund: boolean, reply: Response) => {
		calls = [];
		replies = [json({ data: { id, company_gateway_id: 'g' } }), reply];
		if (!gateway_refund) replies.shift();
		return failure(
			send(options, 'payments.refund', {
				id,
				amount: 5,
				date: '2026-12-31',
				gateway_refund,
			}),
		);
	};
	test('a refund the provider declines says that it was recorded', async () => {
		const error = await refund(true, json({ message: 'private reason' }, 401));
		expect(error).toMatchObject({ status: 409 });
		expect(error.message).toContain('provider refused the refund');
		expect(error.message).toContain('Invoice Ninja recorded it');
		expect(error.message).not.toContain('private');
		expect(calls.map(({ url }) => url)).toEqual([
			`payments/${id}`,
			'payments/refund',
		]);
	});
	test('other failures of a refund', async () => {
		const denied = json({ message: 'This action is unauthorized.' }, 401);
		expect(await refund(true, denied)).toMatchObject({ status: 403 });
		expect(
			(await refund(true, json({ message: 'private' }, 400))).message,
		).toContain('part of it may be recorded');
		// The provider broke off: a sentence with a good status.
		const broke = json({ message: 'private reason', code: 402 });
		expect((await refund(true, broke)).message).toMatch(
			/part of it may be recorded.*before retrying/,
		);
		expect(
			(await refund(false, json({ message: 'private' }, 401))).message,
		).not.toContain('recorded');
	});
	test('a payment that cannot be read is no refund yet', async () => {
		replies = [json({ message: 'private' }, 400)];
		const error = await failure(
			send(options, 'payments.refund', { id, amount: 5, gateway_refund: true }),
		);
		expect(error.message).toContain('no such record');
		expect(calls).toHaveLength(1);
	});
	test('sends no refund to a provider the payment never had', async () => {
		replies = [json({ data: { id, company_gateway_id: '' } })];
		await expect(
			send(options, 'payments.refund', { id, amount: 5, gateway_refund: true }),
		).rejects.toThrow('did not come through a payment provider');
		expect(calls).toHaveLength(1);
	});
});

describe('what would count twice', () => {
	const plan = {
		invoice: id,
		next_run: '2027-01-31',
		frequency_id: '5',
		remaining_cycles: 3,
	};
	test('a second set of installments is refused', async () => {
		for (const [schedule, words] of [
			[[{ id: 1 }], 'has installments already'],
			[undefined, 'could not be read'],
		] as const) {
			calls = [];
			replies = [json({ data: { id, schedule } })];
			await expect(
				send(options, 'invoices.createPaymentSchedule', plan),
			).rejects.toThrow(words);
			expect(calls.map(({ url }) => url)).toEqual([
				`invoices/${id}?show_schedule=true`,
			]);
		}
		replies = [json({ data: { id, schedule: [] } })];
		await send(options, 'invoices.createPaymentSchedule', plan);
		expect(calls.at(-1)).toMatchObject({
			method: 'POST',
			body: { parameters: { auto_bill: false } },
		});
	});
	test.each([
		[{ archived_at: 5, is_deleted: false, balance: 10 }, false],
		[{ archived_at: 5, is_deleted: false }, false],
		[{ archived_at: 5, is_deleted: false, balance: 0 }, true],
		[{ archived_at: 5, is_deleted: true, balance: 10 }, true],
	])('a credit note %j is brought back: %s', async (now, allowed) => {
		replies = [
			json({ data: { id, ...now } }),
			json({ data: [{ id, archived_at: 0, is_deleted: false }] }),
		];
		const call = send(options, 'credits.restore', { ids: [id] });
		if (allowed) await call;
		else await expect(call).rejects.toThrow(/nothing was changed/i);
		expect(calls.map(({ url }) => url)).toEqual(
			allowed ? [`credits/${id}`, 'credits/bulk'] : [`credits/${id}`],
		);
	});
});

test('a file is deleted only when it is gone from the list', async () => {
	replies = [
		json({ data: [] }),
		json({ data: [{ id }] }),
		json({ message: 'x' }),
	];
	const remove = () => send(options, 'documents.delete', { document: id });
	await expect(remove()).resolves.toEqual({ id, deleted: true });
	expect(calls[0]).toEqual({
		url: 'documents/bulk',
		method: 'POST',
		body: { ids: [id], action: 'delete' },
	});
	await expect(remove()).rejects.toThrow('still there');
	await expect(remove()).rejects.toThrow('Check the outcome before retrying');
});

test('no payment or refund emails the client or moves money unasked', async () => {
	await send(options, 'payments.create', { client_id: id, amount: 5 });
	await send(options, 'payments.refund', { id, amount: 5, date: '2026-12-31' });
	expect(calls[0]?.body).toMatchObject({ email_receipt: false });
	expect(calls[1]?.body).toMatchObject({
		email_receipt: false,
		gateway_refund: false,
	});
});

test('a file is attached out of sight of the client', async () => {
	const args = inputs['documents.upload'].parse({
		entity: 'invoices',
		id,
		file: {
			base64: 'SGVsbG8=',
			filename: 'note.txt',
			contentType: 'text/plain',
		},
	});
	await send(options, 'documents.upload', args);
	const [call] = calls;
	expect(call).toMatchObject({ url: `invoices/${id}/upload`, method: 'POST' });
	// The body of this call is multipart.
	const form = call?.body as FormData;
	expect(form.get('_method')).toBe('PUT');
	expect(form.get('is_public')).toBe('0');
	await expect((form.get('documents[]') as File).text()).resolves.toBe('Hello');
	expect(form.has('file')).toBe(false);
	// The server takes no more than 20 MB.
	calls = [];
	const large = Buffer.alloc(20 * 1024 * 1024 + 1).toString('base64');
	const file = { base64: large, filename: 'scan.pdf' };
	await expect(
		send(options, 'documents.upload', { ...args, file }),
	).rejects.toThrow();
	expect(calls).toEqual([]);
});

describe('replies', () => {
	test('leave out what signs a contact in, and keep the rest', async () => {
		const contact = { id, email: 'sam@example.org' };
		const secret = { password: 'x', contact_key: 'x', link: 'x' };
		const invitation = { link: 'https://billing.example.org/client/i/1' };
		replies = [
			json({
				data: {
					id,
					invitations: [invitation],
					client: { contacts: [{ ...contact, ...secret }] },
				},
			}),
		];
		await expect(send(options, 'invoices.get', { id })).resolves.toEqual({
			data: {
				id,
				invitations: [invitation],
				client: { contacts: [contact] },
			},
		});
	});
	test('leave out the email keys of a client and of its group', async () => {
		const settings = {
			currency_id: '1',
			postmark_secret: 'x',
			brevo_secret: 'x',
		};
		const shown = { currency_id: '1' };
		replies = [
			json({ data: { id, settings, group_settings: { id, settings } } }),
			json({ data: [{ id, settings }] }),
		];
		await expect(send(options, 'clients.get', { id })).resolves.toEqual({
			data: { id, settings: shown, group_settings: { id, settings: shown } },
		});
		await expect(send(options, 'groupSettings.list', {})).resolves.toEqual({
			data: [{ id, settings: shown }],
		});
	});
	test('hide the headers of a webhook in every operation', async () => {
		const hook = { id, event_id: '4', headers: { 'X-Secret': 'hidden' } };
		const shown = {
			id,
			event_id: '4',
			event: 'create_payment',
			headers: { 'X-Secret': '[set]' },
		};
		replies = [json({ data: hook }), json({ data: [hook] })];
		await expect(send(options, 'webhooks.get', { id })).resolves.toEqual({
			data: shown,
		});
		await expect(
			send(options, 'webhooks.archive', { ids: [id] }),
		).resolves.toMatchObject({ data: [shown] });
	});
	test('hide the values in the address of a webhook', async () => {
		const target_url = 'https://example.org/hook?token=private';
		const shown = 'https://example.org/hook?token=[set]';
		replies = [json({ data: { id, event_id: '4', target_url } })];
		await expect(send(options, 'webhooks.get', { id })).resolves.toMatchObject({
			data: { target_url: shown },
		});
		// The address that is read first and sent back is the whole one.
		replies = [
			json({ data: { id, event_id: '4', rest_method: 'post', target_url } }),
		];
		await send(options, 'webhooks.update', { id, headers: { a: 'b' } });
		expect(calls.at(-1)?.body).toMatchObject({ target_url });
		calls = [];
		for (const change of [
			{ target_url: shown },
			{ target_url: encodeURI(shown) },
			{ headers: { 'X-Secret': '[set]' } },
		])
			await expect(
				send(options, 'webhooks.update', { id, ...change }),
			).rejects.toThrow('stands for a value');
		expect(calls).toEqual([]);
	});
	test('keep a time log that cannot be read as it is', async () => {
		replies = [json({ data: { id, time_log: 'broken' } })];
		await expect(send(options, 'tasks.get', { id })).resolves.toEqual({
			data: { id, time_log: 'broken' },
		});
	});
	test('give only the lists that were asked for', async () => {
		replies = [
			json({
				currencies: [
					{ id: '1', name: 'US Dollar', code: 'USD' },
					{ id: '3', name: 'Euro', code: 'EUR' },
				],
				countries: [{ id: '4', name: 'Austria' }],
				license_key: 'hidden',
			}),
		];
		await expect(
			send(options, 'statics.get', { sections: ['currencies'], search: 'eur' }),
		).resolves.toEqual({
			currencies: [{ id: '3', name: 'Euro', code: 'EUR' }],
		});
	});
	test('miss no list that was asked for', async () => {
		for (const countries of [undefined, null, 'private']) {
			replies = [json({ currencies: [], countries })];
			const error = await failure(
				send(options, 'statics.get', { sections: ['currencies', 'countries'] }),
			);
			expect(error.message).toContain('no list of countries');
			expect(error.message).not.toContain('private');
		}
		const output = outputs['statics.get'];
		const euro = { id: '3', name: 'Euro', code: 'EUR', precision: 2 };
		expect(output.parse({ currencies: [euro] }).currencies?.[0]?.code).toBe(
			'EUR',
		);
		expect(output.safeParse({ currencies: ['EUR'] }).success).toBe(false);
	});
	test('give no web page as a file', async () => {
		const file = (type: string) =>
			new Response('<html>private</html>', {
				headers: { 'Content-Type': type },
			});
		const period = { start_date: '2026-01-01', end_date: '2026-12-31' };
		for (const call of [
			() => send(options, 'invoices.getPdf', { ids: [id] }),
			() => send(options, 'invoices.getDeliveryNote', { id }),
			() => send(options, 'activities.getDocument', { activity_id: id }),
			() => send(options, 'clients.getStatement', { client_id: id, ...period }),
			() => send(options, 'reports.getFile', { hash: 'abc' }),
		]) {
			for (const type of ['text/html; charset=utf-8', 'text/plain']) {
				replies = [file(type)];
				const error = await failure(call());
				expect(error.message).toContain('not the kind of file');
				expect(error.message).not.toContain('private');
			}
			replies = [file('application/pdf')];
			await expect(call()).resolves.toMatchObject({
				contentType: 'application/pdf',
			});
		}
		// A file someone attached can be of any type.
		replies = [file('text/html')];
		await expect(
			send(options, 'documents.download', { document: id }),
		).resolves.toMatchObject({ contentType: 'text/html' });
	});
	test('say when a report did not start', async () => {
		replies = [json({ message: 'working...' })];
		await expect(
			send(options, 'reports.start', { report: 'clients' }),
		).rejects.toThrow('did not start the report');
	});
});

test('refuses values that would do something else', () => {
	const refused = [
		['reports.start', { report: 'profitloss', output: 'rows' }],
		['reports.start', { report: 'invoices', date_range: 'custom' }],
		['payments.create', { client_id: id }],
		['invoices.create', { client_id: id, auto_bill_enabled: true }],
		['tasks.update', { id }],
		['designs.setDefault', { design_id: id, entity: 'quote', client_id: id }],
		['invoices.markSent', { ids: [] }],
		['credits.restore', { ids: Array(11).fill(id) }],
		['payments.create', { client_id: id, amount: 5, idempotency_key: '' }],
		[
			'payments.create',
			{ client_id: id, amount: 5, idempotency_key: 'x'.repeat(65) },
		],
		[
			'payments.refund',
			{
				id,
				amount: 5,
				date: '2026-12-31',
				invoices: [{ invoice_id: id, amount: 7 }],
			},
		],
		[
			'invoices.createPaymentSchedule',
			{
				invoice: id,
				next_run: '2027-01-31',
				schedule: [{ date: '2027-01-31', amount: 50 }],
			},
		],
		[
			'emails.send',
			{
				entity: 'recurring_invoice',
				entity_id: id,
				template: 'email_template_invoice',
			},
		],
		['clients.update', { id, group_settings_id: id }],
		['invoices.markSent', { ids: Array(101).fill(id) }],
	] as const;
	for (const [name, args] of refused)
		expect(inputs[name].safeParse(args).success).toBe(false);
});

test('never sends a stored key to an address from the options', async () => {
	const { keyBuilder } = invoiceninja({
		baseUrl: 'https://billing.example.org',
		key: 'fixture',
	});
	const resolve = (stored: { url?: string; key?: string }) =>
		keyBuilder?.(
			{
				tenantId: 'default',
				hasExplicitAccount: false,
				keys: {
					get_base_url: async () => stored.url,
					get_api_key: async () => stored.key,
				},
				// The rest of the context is not read here.
			} as never,
			'endpoint',
		);
	expect(await resolve({})).toBe(options);
	await expect(resolve({ url: 'https://a.example' })).rejects.toThrow();
	// The options name a server, so a stored key must not go to the hosted one.
	await expect(resolve({ key: 'stored' })).rejects.toThrow('base_url');
	expect(await resolve({ key: 'stored', url: 'https://a.example' })).toBe(
		'{"baseUrl":"https://a.example","key":"stored"}',
	);
});
