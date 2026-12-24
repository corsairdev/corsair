import { send, server } from './client';
import type { routes } from './endpoints/routes';
import { invoiceninjaEndpointInputSchemas as inputs } from './endpoints/types';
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
		() => new Error('no failure'),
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
				{ settings: { currency_id: '3' } },
				{ settings: { payment_terms: '30' } },
			),
		).resolves.toEqual({ settings: { payment_terms: '30', currency_id: '3' } });
		expect(calls[0]?.url).toBe(`clients/${id}?include=group_settings`);
		calls = [];
		await expect(
			change(
				'clients.setContacts',
				{ settings: {}, group_settings: { settings: { currency_id: '2' } } },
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
		await expect(
			send(options, 'webhooks.update', { id, target_url: shown }),
		).rejects.toThrow('stands for a value');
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
	const hosted = await resolve({ key: 'stored' });
	expect(hosted).toBe('{"key":"stored"}');
	await send(String(hosted), 'account.get', {});
	expect(calls[0]?.url).toBe('https://invoicing.co/api/v1/ping');
});
