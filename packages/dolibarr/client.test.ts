import { send } from './client';
import type { routes } from './endpoints/routes';

const options = JSON.stringify({
	baseUrl: 'https://erp.example.org/index.php',
	key: 'fixture',
});
type Id = keyof typeof routes;
// Each test checks its own body.
let calls: { call: string; body: unknown }[];
let replies: Response[];
// Some replies are broken on purpose.
const json = (body: unknown, status = 200) =>
	new Response(JSON.stringify(body), { status });
const refused = (status: number, message: string) =>
	json({ error: { code: status, message } }, status);
const failure = async (call: Promise<unknown>): Promise<Error> =>
	call.then(
		() => {
			throw new Error('The call was expected to fail');
		},
		(error) => error,
	);
const at = (text: string) => Date.parse(text) / 1000;
// The input of each operation is its own.
const act = (id: Id, args: Record<string, unknown>) => send(options, id, args);

beforeEach(() => {
	calls = [];
	replies = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
		calls.push({
			call: `${init?.method} ${decodeURIComponent(String(url)).replace('https://erp.example.org/api/index.php', '')}`,
			body: typeof init?.body === 'string' ? JSON.parse(init.body) : undefined,
		});
		return replies.shift() ?? json({ success: { code: 200 } });
	});
});
afterEach(() => jest.restoreAllMocks());

test.each([
	[
		403,
		'Access not allowed for login fixture',
		'may not do this, or this part',
	],
	[
		500,
		'ErrorRefAlreadyExists',
		'one with this reference, name or link already',
	],
	[404, 'Not Found', 'the version is too old'],
	[
		404,
		'Not Found: Module for modulepart = x is not enabled (or not yet supported by API',
		'no such record, or this part',
	],
	[500, 'private words', 'A value may be wrong'],
])('explains a %i: %s', async (status, message, words) => {
	replies = [refused(status, message)];
	const error = await failure(act('orders.validate', { id: 7 }));
	expect(error).toMatchObject({ status });
	expect(error.message).toContain(words);
	expect(error.message).not.toContain('private');
	expect(error.message).not.toContain('login');
});

test('a change that did nothing is no success', async () => {
	replies = [new Response(null, { status: 304 })];
	expect(
		(await failure(act('proposals.update', { id: 7, note_public: 'x' })))
			.message,
	).toContain('changed nothing');
	replies = [json(false)];
	expect((await failure(act('orders.validate', { id: 7 }))).message).toContain(
		'changed nothing',
	);
	replies = [json(0)];
	expect(
		(await failure(act('articles.create', { question: 'Q' }))).message,
	).toContain('did not say that it was saved');
});

// Dolibarr answers 304 to both, so the state of the record tells them apart.
test.each<
	[
		Id,
		Record<string, unknown>,
		Record<string, unknown>,
		Record<string, unknown>,
	]
>([
	['orders.validate', {}, { status: '1' }, { status: '-1' }],
	[
		'orders.setInvoiced',
		{},
		{ status: 1, billed: '1' },
		{ status: 1, billed: '0' },
	],
	['interventions.setToDraft', {}, { statut: 0 }, { statut: 3 }],
	['proposals.close', { outcome: 'signed' }, { status: '2' }, { status: '3' }],
])('%s: nothing to do, or not possible', async (id, args, done, other) => {
	const nothing = () => new Response(null, { status: 304 });
	replies = [nothing(), json(done)];
	expect(await act(id, { id: 7, ...args })).toEqual({ changed: false });
	expect(calls[1]?.call).toBe(`GET /${id.split('.')[0]}/7`);
	replies = [nothing(), json(other)];
	expect((await failure(act(id, { id: 7, ...args }))).message).toContain(
		'changed nothing',
	);
	// Some also give the record as it was, as if all went well.
	replies = [json(other)];
	expect((await failure(act(id, { id: 7, ...args }))).message).toContain(
		'changed nothing',
	);
	replies = [json(done)];
	expect(await act(id, { id: 7, ...args })).toMatchObject({ changed: true });
});

test('a reply without a state is checked against the record', async () => {
	const done = () =>
		json({ success: { code: 200, message: 'Order validated (Ref=PO1)' } });
	replies = [done(), json({ status: '1' })];
	expect(await act('supplierOrders.validate', { id: 7 })).toEqual({
		changed: true,
		ref: 'PO1',
		status: 1,
	});
	expect(calls[1]?.call).toBe('GET /supplierorders/7');
	replies = [done(), json({ status: '3' })];
	expect(
		(await failure(act('supplierOrders.validate', { id: 7 }))).message,
	).toContain('changed nothing');
	// The change was made, whether or not the user may read the record.
	replies = [done(), refused(403, 'no')];
	expect(await act('supplierOrders.validate', { id: 7 })).toEqual({
		changed: true,
		ref: 'PO1',
	});
	replies = [new Response(null, { status: 304 }), refused(403, 'no')];
	await failure(act('orders.validate', { id: 7 }));
});

test('a purchase order does not lose its reference of another system', async () => {
	replies = [json([]), json({ id: 7 })];
	await act('supplierOrders.update', { id: 7, note_public: 'x' });
	expect(calls[0]?.call).toBe(
		"GET /supplierorders?sqlfilters=(t.rowid:=:7)+and+(t.ref_ext:!=:'')&limit=1",
	);
	expect(calls[1]).toMatchObject({
		call: 'PUT /supplierorders/7',
		body: { note_public: 'x' },
	});
	for (const reply of [json([{ id: '7' }]), json({})]) {
		calls = [];
		replies = [reply];
		const error = await failure(
			act('supplierOrders.update', { id: 7, note_public: 'x' }),
		);
		expect(error.message).toContain('Nothing was changed');
		expect(calls).toHaveLength(1);
	}
	calls = [];
	replies = [json({ id: 7 })];
	await act('supplierOrders.update', { id: 7, ref_ext: null });
	expect(calls).toEqual([
		{ call: 'PUT /supplierorders/7', body: { ref_ext: null } },
	]);
});

test('a list without matches is empty', async () => {
	replies = [refused(404, 'Not Found: No third parties found')];
	expect(await act('thirdparties.list', {})).toEqual({ items: [] });
	replies = [json({ data: [], pagination: { total: '0', page: 0 } })];
	expect(await act('orders.list', {})).toEqual({
		items: [],
		page: 0,
		total: 0,
	});
	replies = [refused(404, 'Not Found')];
	await failure(act('thirdparties.list', {}));
});

const people = (source: string, id = 5) => ({ id, code: 'BILLING', source });
describe('lines', () => {
	const line = {
		id: '9',
		desc: 'Chairs',
		qty: '2',
		subprice: '40.00000000',
		tva_tx: '19.000',
		vat_src_code: 'C1',
		remise_percent: '10',
		rang: '1',
		multicurrency_subprice: '44.00',
		array_options: { options_colour: 'red' },
		note_private: null,
	};
	test('keeps what is not named, with the code of the VAT rate', async () => {
		replies = [json({ id: 7, lines: [line] })];
		await act('orders.updateLine', { id: 7, lineid: 9, qty: 3 });
		expect(calls.map((one) => one.call)).toEqual([
			'GET /orders/7',
			'PUT /orders/7/lines/9',
		]);
		expect(calls[1]?.body).toMatchObject({
			desc: 'Chairs',
			qty: 3,
			subprice: '40.00000000',
			tva_tx: '19 (C1)',
			remise_percent: '10',
			multicurrency_subprice: '44.00',
			array_options: { options_colour: 'red' },
		});
	});
	test('a new price replaces the one in another currency', async () => {
		replies = [json({ id: 7, lines: [line] })];
		await act('orders.updateLine', { id: 7, lineid: 9, subprice: 50 });
		expect(calls[1]?.body).toMatchObject({
			subprice: 50,
			multicurrency_subprice: 0,
		});
	});
	test('a contract gets its VAT rate without the code', async () => {
		replies = [
			json({
				id: 7,
				lines: [{ ...line, desc: undefined, description: 'Care' }],
			}),
		];
		await act('contracts.updateLine', { id: 7, lineid: 9, qty: 3 });
		expect(calls[1]?.body).toMatchObject({ desc: 'Care', tva_tx: '19.000' });
	});
	test('the day of an expense stays', async () => {
		replies = [
			json([
				{
					rowid: 9,
					date: '2026-12-24',
					qty: '1',
					value_unit: '12.5',
					vatrate: '20',
					comments: 'Taxi',
				},
			]),
		];
		await act('expenseReports.updateLine', { id: 7, lineid: 9, qty: 2 });
		expect(calls[0]?.call).toBe('GET /expensereports/7/lines');
		expect(calls[1]?.body).toMatchObject({
			qty: 2,
			comments: 'Taxi',
			date: at('2026-12-24T10:30:00Z'),
		});
	});
	test.each<Id>([
		'orders.updateLine',
		'invoices.deleteLine',
		'contracts.activateLine',
	])('%s leaves a line of another record alone', async (id) => {
		replies = [json({ id: 7, lines: [line] })];
		const error = await failure(act(id, { id: 7, lineid: 10 }));
		expect(error.message).toContain('Nothing was changed');
		expect(calls).toHaveLength(1);
	});
});

describe('payments', () => {
	const pay = (amount: number) =>
		act('supplierInvoices.addPayment', {
			id: 7,
			amount,
			date: '2026-12-24',
			paymentid: 2,
			accountid: 1,
		});
	const before = (version: string) => {
		replies = [
			json({ id: 7, total_ttc: '100.00' }),
			json([{ amount: '30.00' }]),
			json({ success: { code: 200, dolibarr_version: version } }),
			json(12),
		];
	};
	test('refuses more than is left to pay', async () => {
		before('24.0.4');
		expect((await failure(pay(71))).message).toContain(
			'higher than what is left',
		);
		expect(calls.every((one) => one.call.startsWith('GET'))).toBe(true);
	});
	test.each(['23.0.4', '24.0.0'])(
		'refuses a part on %s, which books all of it',
		async (version) => {
			before(version);
			expect((await failure(pay(70))).message).toContain(
				'books the whole invoice',
			);
			expect(calls.every((one) => one.call.startsWith('GET'))).toBe(true);
		},
	);
	test.each([
		['no list of payments', { total_ttc: '100.00' }, {}],
		['a payment without an amount', { total_ttc: '100.00' }, [{}]],
		['no total', {}, []],
	])('pays nothing when the server gives %s', async (_, invoice, payments) => {
		replies = [json(invoice), json(payments)];
		expect((await failure(pay(70))).message).toContain('what is left to pay');
		expect(calls).toHaveLength(2);
	});
	test('pays a part of a purchase invoice', async () => {
		before('24.0.4');
		expect(await pay(70)).toEqual({ id: 12 });
		expect(calls.at(-1)?.body).toMatchObject({
			amount: 70,
			payment_mode_id: 2,
			datepaye: at('2026-12-24T10:30:00Z'),
			closepaidinvoices: 'yes',
		});
	});
	test('pays the rest of an invoice unless told how much', async () => {
		replies = [json(13), json(14)];
		const args = { id: 7, date: '2026-12-24', paymentid: 2, accountid: 1 };
		await act('invoices.addPayment', args);
		await act('invoices.addPayment', { ...args, amount: 5, close: false });
		expect(calls[0]?.body).toMatchObject({
			arrayofamounts: { 7: { amount: 'remain' } },
			closepaidinvoices: 'yes',
		});
		expect(calls[1]?.body).toMatchObject({
			arrayofamounts: { 7: { amount: 5 } },
			closepaidinvoices: 'no',
		});
	});
});

describe('people on a record', () => {
	const args = {
		record: 'order',
		id: 7,
		contact_id: 5,
		role: 'BILLING',
		source: 'external',
	};
	test('removes the one that is meant', async () => {
		replies = [json([people('external'), people('internal', 6)])];
		await act('recordContacts.remove', args);
		expect(calls[1]?.call).toBe('DELETE /orders/7/contact/5/BILLING');
	});
	test('does not remove a colleague with the same id and role', async () => {
		replies = [json([people('external'), people('internal')])];
		const error = await failure(act('recordContacts.remove', args));
		expect(error.message).toContain('would remove both');
		replies = [json([people('internal')])];
		await failure(act('recordContacts.remove', args));
		expect(calls.every((one) => one.call.startsWith('GET'))).toBe(true);
	});
	test('adds one the way each record wants it', async () => {
		await act('recordContacts.add', args);
		await act('recordContacts.add', { ...args, record: 'project' });
		expect(calls).toEqual([
			{ call: 'POST /orders/7/contact/5/BILLING', body: expect.anything() },
			{
				call: 'POST /projects/7/contacts',
				body: {
					fk_socpeople: 5,
					type_contact: 'BILLING',
					source: 'external',
					notrigger: 0,
				},
			},
		]);
	});
});

describe('files', () => {
	const file = {
		name: 'CO1.pdf',
		level1name: 'CO1',
		relativename: 'CO1.pdf',
		filepath: 'commande/CO1',
	};
	const args = { record: 'order', id: 7, name: 'CO1.pdf' };
	test('downloads a file of the record', async () => {
		replies = [
			json([file]),
			json({
				filename: 'CO1.pdf',
				'content-type': 'application/pdf',
				content: Buffer.from('%PDF').toString('base64'),
			}),
		];
		expect(await act('documents.download', args)).toMatchObject({
			filename: 'CO1.pdf',
		});
		expect(calls[1]?.call).toBe(
			'GET /documents/download?modulepart=commande&original_file=CO1/CO1.pdf',
		);
	});
	test('leaves the files of other records alone', async () => {
		replies = [json([file])];
		await failure(act('documents.delete', { ...args, name: '../CO2/CO2.pdf' }));
		expect(calls).toHaveLength(1);
	});
	test('an upload never replaces a file', async () => {
		replies = [json({ id: 7, ref: 'CO1' }), json('note.txt')];
		const content = Buffer.from('hello').toString('base64');
		expect(
			await act('documents.upload', {
				record: 'order',
				id: 7,
				file: { filename: 'note.txt', base64: content },
			}),
		).toEqual({ name: 'note.txt' });
		expect(calls[1]?.body).toMatchObject({
			filename: 'note.txt',
			modulepart: 'commande',
			ref: 'CO1',
			filecontent: content,
			overwriteifexists: 0,
		});
	});
	test('an upload without a name in the reply is no success', async () => {
		replies = [json({ id: 7, ref: 'CO1' }), json(false)];
		const error = await failure(
			act('documents.upload', {
				record: 'order',
				id: 7,
				file: { filename: 'note.txt', base64: 'aGk=' },
			}),
		);
		expect(error.message).toContain('did not say that the file was saved');
	});
	test('makes the PDF of an expense report with a template that exists', async () => {
		replies = [json({ id: 7, ref: 'ER1' }), json({ content: 'JVBERg==' })];
		await act('documents.buildPdf', { record: 'expenseReport', id: 7 });
		expect(calls[1]?.body).toMatchObject({
			original_file: 'ER1/ER1.pdf',
			doctemplate: 'standard_expensereport',
		});
	});
});

// The operations that ask twice, or change what they send or get, with every call they make.
const line = {
	id: '9',
	desc: 'Chairs',
	description: 'Chairs',
	qty: '2',
	tva_tx: '19.000',
	subprice: '40',
	pu_ht: '40',
	fk_product: '3',
};
const day = at('2026-12-24T10:30:00Z');
test.each<
	[Id, Record<string, unknown>, unknown[], [string, unknown?][], unknown]
>([
	[
		'setup.listModules',
		{},
		[['api', 'facture']],
		[['GET /setup/modules']],
		{ items: ['api', 'facture'] },
	],
	[
		'setup.listCustomFields',
		{ elementtype: 'societe' },
		[{ societe: { region: { label: 'Region', type: 'varchar', param: '' } } }],
		[['GET /setup/extrafields?elementtype=societe']],
		{ items: [{ name: 'region', label: 'Region', type: 'varchar' }] },
	],
	[
		'thirdparties.getOutstanding',
		{ id: 7, kind: 'invoices', mode: 'customer' },
		[{ opened: '12.50', refsopened: { 4: 'FA1' } }],
		[['GET /thirdparties/7/outstandinginvoices?mode=customer']],
		{ amount: 12.5, open: [{ id: 4, ref: 'FA1' }] },
	],
	[
		'products.create',
		{ ref: 'P1', price: 5 },
		[3],
		[['POST /products', { ref: 'P1', price: 5, price_base_type: 'HT' }]],
		{ id: 3 },
	],
	[
		'products.getStock',
		{ id: 7 },
		[
			{
				stock_reel: '5',
				stock_theorique: 4,
				stock_warehouses: { 2: { real: '5' } },
			},
		],
		[['GET /products/7/stock']],
		{
			stock_reel: 5,
			stock_theorique: 4,
			warehouses: [{ warehouse_id: 2, stock: 5 }],
		},
	],
	[
		'products.setPurchasePrice',
		{ id: 7, supplier_id: 2, qty: 1, price: 30, tva_tx: 19 },
		[6],
		[
			[
				'POST /products/7/purchase_prices',
				{
					fourn_id: 2,
					buyprice: 30,
					qty: 1,
					tva_tx: 19,
					price_base_type: 'HT',
					multicurrency_buyprice: 30,
				},
			],
		],
		{ changed: true },
	],
	[
		'warehouses.create',
		{ label: 'Main' },
		[3],
		[['POST /warehouses', { label: 'Main', statut: 1 }]],
		{ id: 3 },
	],
	[
		'warehouses.update',
		{ id: 7, status: 0, fk_parent: null },
		[{ id: 7 }],
		[['PUT /warehouses/7', { statut: 0, fk_parent: 0 }]],
		{ id: 7 },
	],
	[
		'proposals.updateLine',
		{ id: 7, lineid: 9, qty: 3 },
		[{ lines: [line] }, true],
		[
			['GET /proposals/7'],
			['PUT /proposals/7/lines/9', { qty: 3, desc: 'Chairs', subprice: '40' }],
		],
		{ changed: true },
	],
	[
		'proposals.deleteLine',
		{ id: 7, lineid: 9 },
		[{ lines: [line] }, {}],
		[['GET /proposals/7'], ['DELETE /proposals/7/lines/9']],
		{ changed: true },
	],
	[
		'orders.update',
		{ id: 7, date: '2026-12-24' },
		[{ id: 7 }],
		[['PUT /orders/7', { date_commande: day }]],
		{ id: 7 },
	],
	[
		'orders.deleteLine',
		{ id: 7, lineid: 9 },
		[{ lines: [line] }, {}],
		[['GET /orders/7'], ['DELETE /orders/7/lines/9']],
		{ changed: true },
	],
	[
		'invoices.update',
		{ id: 7, ref_client: 'PO-1' },
		[{ id: 7 }],
		[['PUT /invoices/7', { ref_customer: 'PO-1' }]],
		{ id: 7 },
	],
	[
		'invoices.updateLine',
		{ id: 7, lineid: 9, qty: 3 },
		[{ lines: [line] }, {}],
		[
			['GET /invoices/7'],
			['PUT /invoices/7/lines/9', { qty: 3, desc: 'Chairs' }],
		],
		{ changed: true },
	],
	[
		'supplierInvoices.updateLine',
		{ id: 7, lineid: 9, qty: 3 },
		[{ lines: [line] }, {}],
		[
			['GET /supplierinvoices/7'],
			[
				'PUT /supplierinvoices/7/lines/9',
				{ qty: 3, description: 'Chairs', pu_ht: '40', fk_product: '3' },
			],
		],
		{ changed: true },
	],
	[
		'supplierInvoices.deleteLine',
		{ id: 7, lineid: 9 },
		[{ lines: [line] }, {}],
		[['GET /supplierinvoices/7'], ['DELETE /supplierinvoices/7/lines/9']],
		{ changed: true },
	],
	[
		'supplierOrders.markOrdered',
		{ id: 7, date: '2026-12-24', method: 2 },
		[{ status: '3' }],
		[['POST /supplierorders/7/makeorder', { date: day, method: 2 }]],
		{ changed: true },
	],
	[
		'shipments.create',
		{
			socid: 1,
			order_id: 7,
			trueWeight: 2,
			lines: [{ origin_line_id: 9, entrepot_id: 1, qty: 2 }],
		},
		[3],
		[
			[
				'POST /shipments',
				{
					origin_id: 7,
					origin_type: 'commande',
					weight: 2,
					lines: [
						{
							origin_line_id: 9,
							entrepot_id: 1,
							qty: 2,
							origin_type: 'commande',
						},
					],
				},
			],
		],
		{ id: 3 },
	],
	[
		'contracts.deleteLine',
		{ id: 7, lineid: 9 },
		[{ lines: [line] }, {}],
		[['GET /contracts/7'], ['DELETE /contracts/7/lines/9']],
		{ changed: true },
	],
	[
		'contracts.deactivateLine',
		{ id: 7, lineid: 9, datestart: '2026-12-24T10:30:00Z' },
		[{ lines: [line] }, {}],
		[
			['GET /contracts/7'],
			['PUT /contracts/7/lines/9/unactivate', { datestart: day }],
		],
		{ changed: true },
	],
	[
		'interventions.create',
		{ socid: 1, description: 'Repair' },
		[3],
		[
			[
				'POST /interventions',
				{ socid: 1, description: 'Repair', fk_project: 0 },
			],
		],
		{ id: 3 },
	],
	[
		'interventions.updateLine',
		{ id: 7, lineid: 9, description: 'Fixed' },
		[{ lines: [line] }, {}],
		[
			['GET /interventions/7'],
			['PUT /interventions/7/lines/9', { description: 'Fixed' }],
		],
		{ changed: true },
	],
	[
		'interventions.deleteLine',
		{ id: 7, lineid: 9 },
		[{ lines: [line] }, {}],
		[['GET /interventions/7'], ['DELETE /interventions/7/lines/9']],
		{ changed: true },
	],
	[
		'tasks.addTime',
		{ id: 7, time: '2026-12-24T09:00:00Z', duration: 60 },
		[{ success: { code: 200 } }],
		[
			[
				'POST /tasks/7/addtimespent',
				{ date: '2026-12-24 09:00:00', duration: 60 },
			],
		],
		{ changed: true },
	],
	[
		'tasks.deleteTime',
		{ id: 7, timespent_id: 2 },
		[{ success: { code: 200 } }],
		[['DELETE /tasks/7/timespent/2']],
		{ changed: true },
	],
	[
		'recordContacts.list',
		{ record: 'supplierOrder', id: 7 },
		[[people('external')]],
		[['GET /supplierorders/7/contacts?source=all']],
		{ items: [{ contact_id: 5, role: 'BILLING', source: 'external' }] },
	],
	[
		'events.update',
		{ id: 7, type_code: 'AC_TEL' },
		[{ id: 7, type_code: 'AC_RDV' }],
		[['PUT /agendaevents/7', { type_code: 'AC_TEL' }]],
		{ id: 7, type_code: 'AC_TEL' },
	],
	[
		'bankAccounts.listLines',
		{ id: 7 },
		[[{ id: '4' }]],
		[['GET /bankaccounts/7/lines']],
		{ items: [{ id: 4 }] },
	],
	[
		'expenseReports.get',
		{ id: 7 },
		[{ id: 7, lines: [{ rowid: 9 }] }, [{ rowid: 9, fk_project: '3' }]],
		[['GET /expensereports/7'], ['GET /expensereports/7/lines']],
		{ id: 7, lines: [{ fk_project: 3 }] },
	],
	[
		'expenseReports.deleteLine',
		{ id: 7, lineid: 9 },
		[[{ rowid: 9 }], {}],
		[['GET /expensereports/7/lines'], ['DELETE /expensereports/7/lines/9']],
		{ changed: true },
	],
	[
		'categories.update',
		{ id: 7, fk_parent: null },
		[{ id: 7 }],
		[['PUT /categories/7', { fk_parent: 0 }]],
		{ id: 7 },
	],
	[
		'categories.listRecords',
		{ id: 7, type: 'customer' },
		[[{ id: '4', name: 'Nord' }]],
		[['GET /categories/7/objects?type=customer']],
		{ items: [{ id: 4, name: 'Nord' }] },
	],
	[
		'documents.list',
		{ record: 'order', id: 7 },
		[[{ name: 'CO1.pdf', type: 'file' }]],
		[['GET /documents?modulepart=commande&id=7&limit=1000']],
		{ items: [{ name: 'CO1.pdf' }] },
	],
])('%s', async (id, args, given, expected, result) => {
	replies = given.map((one) => json(one));
	expect(await act(id, args)).toMatchObject(Object(result));
	expect(calls).toMatchObject(
		expected.map(([call, body]) => (body ? { call, body } : { call })),
	);
	expect(calls).toHaveLength(expected.length);
});

test('gives a new customer a code, and leaves the code of a known one', async () => {
	replies = [json(3), json({ id: 3, code_client: 'CU1' }), json({ id: 3 })];
	await act('thirdparties.create', { name: 'Example', client: 1 });
	await act('thirdparties.update', { id: 3, client: 1, fournisseur: 1 });
	expect(calls[0]?.body).toMatchObject({ code_client: '-1' });
	expect(calls[0]?.body).not.toHaveProperty('code_fournisseur');
	expect(calls[2]?.body).toMatchObject({ code_fournisseur: '-1' });
	expect(calls[2]?.body).not.toHaveProperty('code_client');
});

test('a new article is a draft, and a category goes by its number', async () => {
	replies = [json(3), json(4)];
	await act('articles.create', { question: 'Q', answer: 'A' });
	await act('categories.create', { label: 'VIP', type: 'customer' });
	expect(calls[0]?.body).toMatchObject({ status: 0 });
	expect(calls[1]?.body).toMatchObject({ type: 2 });
});

test('the lines of a purchase order stay in order', async () => {
	replies = [json(3)];
	await act('supplierOrders.create', {
		socid: 1,
		lines: [{ desc: 'a' }, { desc: 'b' }],
	});
	expect(calls[0]?.body).toMatchObject({
		lines: [
			{ desc: 'a', rang: 3 },
			{ desc: 'b', rang: 4 },
		],
	});
});

test('receives only lines of the order that have a product', async () => {
	const order = () =>
		json({
			id: 7,
			lines: [{ id: 1, fk_product: 4, subprice: '3' }, { id: 2 }],
		});
	const receive = (line_id: number) =>
		act('supplierOrders.receive', {
			id: 7,
			lines: [{ line_id, qty: 2, warehouse_id: 6 }],
		});
	replies = [order()];
	expect((await failure(receive(2))).message).toContain('has no product');
	replies = [order()];
	await failure(receive(3));
	expect(calls).toHaveLength(2);
	replies = [order()];
	await receive(1);
	expect(calls.at(-1)?.body).toMatchObject({
		closeopenorder: 0,
		lines: [{ id: 1, fk_product: 4, qty: 2, warehouse: 6, price: '3' }],
	});
});

test('a changed time entry keeps the rest, and must be of the task', async () => {
	const entry = () =>
		json({
			fk_element: '7',
			element_datehour: at('2026-12-24T09:00:00Z'),
			element_duration: '3600',
			fk_user: '1',
			note: 'Plan',
		});
	replies = [entry(), entry()];
	await act('tasks.updateTime', { id: 7, timespent_id: 2, duration: 60 });
	expect(calls[1]?.body).toEqual({
		date: '2026-12-24 09:00:00',
		duration: 60,
		user_id: 1,
		note: 'Plan',
		product_id: null,
	});
	replies = [entry()];
	await failure(
		act('tasks.updateTime', { id: 8, timespent_id: 2, duration: 60 }),
	);
	expect(calls.at(-1)?.call).toMatch(/^GET/);
});

test('removes a component or a purchase price only from its own product', async () => {
	replies = [json([{ rowid: 5 }]), json([{ product_fourn_price_id: '6' }])];
	await failure(act('products.removeComponent', { id: 1, subproduct_id: 9 }));
	await failure(act('products.deletePurchasePrice', { id: 1, priceid: 9 }));
	expect(calls.every((one) => one.call.startsWith('GET'))).toBe(true);
});

test('writes days at a time that is the same day everywhere', async () => {
	replies = [
		json(3),
		json({ success: { bank_id_from: 4, bank_id_to: 5 } }),
		json(6),
	];
	const noon = at('2026-12-24T10:30:00Z');
	await act('bankAccounts.addLine', { id: 1, date: '2026-12-24', amount: 5 });
	expect(
		await act('bankAccounts.transfer', { date: '2026-12-24', amount: 5 }),
	).toEqual({ line_from: 4, line_to: 5 });
	await act('members.addSubscription', {
		id: 1,
		start_date: '2026-12-24',
		end_date: '2027-12-23',
	});
	expect(calls[0]?.body).toMatchObject({ date: noon, datev: noon });
	expect(calls[1]?.body).toMatchObject({ date: noon });
	expect(calls[2]?.body).toMatchObject({
		start_date: noon,
		end_date: at('2027-12-23T10:30:00Z'),
	});
});

test('members and proposals go by the names of their states', async () => {
	await act('members.setStatus', { id: 1, state: 'ended' });
	await act('proposals.close', { id: 1, outcome: 'refused' });
	expect(calls[0]?.body).toMatchObject({ statut: 0 });
	expect(calls[1]?.body).toMatchObject({ status: 3 });
});

test('writes to the customer of a ticket only when it is not private', async () => {
	replies = [json({ id: 7, track_id: 'abc' })];
	await act('tickets.addMessage', { id: 7, message: 'Hi', private: true });
	expect(calls[1]).toEqual({
		call: 'POST /tickets/newmessage',
		body: { message: 'Hi', private: 1, track_id: 'abc' },
	});
});

test('reads the version, dictionaries and balances', async () => {
	replies = [
		json({ success: { code: 200, dolibarr_version: '24.0.4' } }),
		json([]),
		json('12.50'),
	];
	expect(JSON.stringify(await act('setup.getVersion', {}))).toContain('24.0.4');
	await act('setup.listDictionary', { dictionary: 'vat', country: 1 });
	expect(calls[1]?.call).toContain('fk_country=1');
	expect(await act('bankAccounts.getBalance', { id: 1 })).toEqual({
		balance: 12.5,
	});
});
