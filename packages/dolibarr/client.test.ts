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
const failure = async <T>(call: Promise<T>): Promise<Error> =>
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
	[500, 'ErrorRecordHasChildren', 'another record still uses this one'],
	[500, 'private words', 'A value may be wrong'],
	[500, '', 'does not say if it was done'],
])('explains a %i: %s', async (status, message, words) => {
	replies = [refused(status, message)];
	const error = await failure(act('products.create', { ref: 'P1' }));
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
	replies = [json({ status: '0' }), json(false)];
	expect((await failure(act('orders.validate', { id: 7 }))).message).toContain(
		'changed nothing',
	);
	replies = [json(0)];
	expect(
		(await failure(act('articles.create', { question: 'Q' }))).message,
	).toContain('did not say that it was saved');
});

/** A record in a state, the way Dolibarr sends it. */
const inState = (status: number, more = {}) =>
	json({ id: '7', ref: 'AB1', status: String(status), ...more });
const wrote = () => calls.filter((one) => !one.call.startsWith('GET'));

// The states Dolibarr's own pages offer each change in, and the one it ends in.
test.each<[Id, readonly number[], readonly number[], Record<string, unknown>?]>(
	[
		['proposals.validate', [0], [1]],
		['proposals.setToDraft', [1, 2, 3], [0]],
		['proposals.close', [1], [2], { outcome: 'signed' }],
		['proposals.close', [1], [3], { outcome: 'refused' }],
		['proposals.setInvoiced', [2], [4]],
		['orders.validate', [0], [1]],
		['orders.setToDraft', [1], [0]],
		['orders.reopen', [3, -1], [1]],
		['orders.close', [1, 2], [3]],
		['invoices.validate', [0], [1]],
		['invoices.setToDraft', [1], [0]],
		['invoices.markPaid', [1], [2], { close_code: 'abandon' }],
		['invoices.markUnpaid', [2, 3], [1]],
		['supplierInvoices.validate', [0], [1]],
		['supplierInvoices.setToDraft', [1], [0]],
		['supplierInvoices.markPaid', [1], [2], { close_code: 'abandon' }],
		['supplierInvoices.markUnpaid', [2, 3], [1]],
		['supplierOrders.validate', [0], [1, 2]],
		['supplierOrders.approve', [1], [2]],
		['supplierOrders.markOrdered', [2], [3], { date: '2026-12-24', method: 2 }],
		['shipments.validate', [0], [1]],
		['shipments.close', [1, 3], [2]],
		['contracts.validate', [0], [1]],
		['interventions.validate', [0], [1]],
		['interventions.setToDraft', [1, 3], [0]],
		['interventions.close', [1], [3]],
		['projects.validate', [0], [1]],
		['expenseReports.validate', [0, 99], [2]],
		['expenseReports.approve', [2], [5]],
		['expenseReports.refuse', [2, 5], [99]],
		['expenseReports.setToDraft', [2, 5], [0]],
		['expenseReports.cancel', [2, 5], [4]],
		['expenseReports.markPaid', [5], [6]],
		['leave.validate', [1], [2]],
		['leave.approve', [2], [3]],
		['leave.refuse', [2], [5]],
		['leave.cancel', [2, 3], [4]],
		['leave.reopen', [4], [2]],
		['articles.validate', [0, 9], [1]],
		['articles.cancel', [1], [9]],
	],
)('%s starts from %j and ends in %j', async (id, starts, ends, args = {}) => {
	const end = ends[0] ?? 0;
	for (const state of [-1, 0, 1, 2, 3, 4, 5, 6, 9, 99]) {
		calls = [];
		// The change, and for some a second look at the record.
		replies = [inState(state), inState(end), inState(end)];
		const call = act(id, { id: 7, ...args });
		if (starts.includes(state)) {
			expect(await call).toEqual({ changed: true, ref: 'AB1', status: end });
			expect(wrote()).toHaveLength(1);
			continue;
		}
		if (ends.includes(state))
			expect(await call).toEqual({ changed: false, ref: 'AB1', status: state });
		else {
			const { message } = await failure(call);
			expect(message).toContain(
				`status of the record is ${state}, and this can only be done from ${starts.join(' or ')}`,
			);
			expect(message).toContain('Nothing was changed');
		}
		expect(calls).toHaveLength(1);
	}
});

// The input of each operation is its own.
test.each<[Id, Record<string, unknown>, readonly number[]]>([
	[
		'invoices.addPayment',
		{ date: '2026-12-24', paymentid: 2, accountid: 1 },
		[1],
	],
	[
		'supplierInvoices.addPayment',
		{ amount: 5, date: '2026-12-24', paymentid: 2, accountid: 1 },
		[1],
	],
	[
		'supplierOrders.receive',
		{ line_id: 9, qty: 1, warehouse_id: 6 },
		[3, 4, 5],
	],
	['contracts.close', {}, [1]],
	['orders.setInvoiced', {}, [1, 2, 3]],
])(
	'%s books nothing on a record in another state',
	async (id, args, starts) => {
		for (const state of [-1, 0, 1, 2, 3, 4, 5, 6].filter(
			(one) => !starts.includes(one),
		)) {
			calls = [];
			replies = [inState(state)];
			expect((await failure(act(id, { id: 7, ...args }))).message).toContain(
				'Nothing was changed',
			);
			expect(calls).toHaveLength(1);
		}
	},
);

test('sends no change when the state of the record is not known', async () => {
	for (const reply of [
		refused(403, 'no'),
		json({ id: 7 }),
		json({ id: 7, status: '' }),
		json([]),
	]) {
		calls = [];
		replies = [reply];
		expect(
			(await failure(act('invoices.validate', { id: 7 }))).message,
		).toContain('Nothing was changed');
		expect(calls).toHaveLength(1);
	}
});

test('a second approval of a purchase order goes out only while the first is all there is', async () => {
	replies = [inState(1), inState(1)];
	expect(
		await act('supplierOrders.approve', { id: 7, idwarehouse: 1 }),
	).toMatchObject({ changed: true, status: 1 });
	calls = [];
	replies = [inState(2)];
	expect(
		await act('supplierOrders.approve', { id: 7, idwarehouse: 1 }),
	).toMatchObject({ changed: false });
	expect(calls).toHaveLength(1);
});

test('looks again where the reply only repeats what was asked for', async () => {
	const services = (...states: number[]) => ({
		lines: states.map((statut) => ({ id: 9, statut })),
	});
	for (const [id, before, after] of [
		[
			'orders.setInvoiced',
			inState(1, { billed: '0' }),
			inState(1, { billed: '0' }),
		],
		['interventions.close', inState(1), inState(1)],
		['contracts.close', inState(1, services(4, 5)), inState(1, services(4, 5))],
	] as const) {
		replies = [before, inState(3, { billed: '1' }), after];
		expect((await failure(act(id, { id: 7 }))).message).toContain(
			'changed nothing',
		);
	}
	replies = [
		inState(1, services(4, 0)),
		json({ success: { code: 200 } }),
		inState(1, services(5, 5)),
	];
	expect(await act('contracts.close', { id: 7 })).toEqual({
		changed: true,
		ref: 'AB1',
		status: 1,
	});
	// The number is new, the reply still has the one of the draft.
	replies = [
		inState(1),
		inState(2, { ref: '(PROV1)' }),
		inState(2, { ref: 'HL1' }),
	];
	expect(await act('leave.validate', { id: 7 })).toEqual({
		changed: true,
		ref: 'HL1',
		status: 2,
	});
	calls = [];
	replies = [inState(1, services(5, 5)), inState(3, { billed: '1' })];
	expect(await act('contracts.close', { id: 7 })).toMatchObject({
		changed: false,
	});
	expect(await act('orders.setInvoiced', { id: 7 })).toMatchObject({
		changed: false,
	});
	expect(wrote()).toEqual([]);
});

// Another call can come in between the look and the change.
test('takes "nothing to do" as an answer only when the record is as asked for', async () => {
	const nothing = () => new Response(null, { status: 304 });
	replies = [inState(0), nothing(), inState(1)];
	expect(await act('orders.validate', { id: 7 })).toEqual({ changed: false });
	for (const after of [inState(0), refused(403, 'no')]) {
		replies = [inState(0), nothing(), after];
		expect(
			(await failure(act('orders.validate', { id: 7 }))).message,
		).toContain('changed nothing');
	}
});

test('a reply without a state is checked against the record', async () => {
	const done = () =>
		json({ success: { code: 200, message: 'Order validated (Ref=PO1)' } });
	replies = [inState(0), done(), inState(1)];
	expect(await act('supplierOrders.validate', { id: 7 })).toEqual({
		changed: true,
		ref: 'PO1',
		status: 1,
	});
	expect(calls[2]?.call).toBe('GET /supplierorders/7');
	replies = [inState(0), done(), inState(3)];
	expect(
		(await failure(act('supplierOrders.validate', { id: 7 }))).message,
	).toContain('changed nothing');
	// The change was made, whether or not the user may read the record.
	replies = [inState(0), done(), refused(403, 'no')];
	expect(await act('supplierOrders.validate', { id: 7 })).toEqual({
		changed: true,
		ref: 'PO1',
	});
});

test('says when a deleted record is still there', async () => {
	replies = [json({ success: { code: 200 } }), json({ id: '7' })];
	const { message } = await failure(act('warehouses.delete', { id: 7 }));
	expect(message).toContain('did not delete it');
	expect(calls.map((one) => one.call)).toEqual([
		'DELETE /warehouses/7',
		'GET /warehouses/7',
	]);
	for (const after of [
		refused(404, 'Not Found'),
		refused(403, 'no'),
		json(null),
	]) {
		replies = [json({ success: { code: 200 } }), after];
		expect(await act('warehouses.delete', { id: 7 })).toEqual({
			changed: true,
		});
	}
});

test('null for the warehouse moves no stock', async () => {
	replies = [inState(0), inState(1), inState(1), inState(0)];
	await act('orders.validate', { id: 7, idwarehouse: null });
	await act('orders.setToDraft', { id: 7, idwarehouse: null });
	expect(wrote().map((one) => one.body)).toEqual([
		{ notrigger: 0 },
		{ idwarehouse: -1 },
	]);
});

test.each<Id>(['invoices.update', 'supplierInvoices.update'])(
	'%s leaves a final invoice as it is',
	async (id) => {
		replies = [inState(1), inState(1), inState(1), inState(0), inState(0)];
		const { message } = await failure(
			act(id, { id: 7, date: '2026-12-24', note_public: 'x' }),
		);
		expect(message).toContain('so date cannot change');
		expect(wrote()).toEqual([]);
		await act(id, {
			id: 7,
			note_private: 'x',
			ref_ext: null,
			array_options: { region: 'north' },
		});
		await act(id, { id: 7, date: '2026-12-24' });
		expect(wrote()).toHaveLength(2);
	},
);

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
		replies = [json({ id: 7, status: '1', lines: [line] })];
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
			inState(1, { total_ttc: '100.00' }),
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
		replies = [inState(1, invoice), json(payments)];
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
		replies = [inState(1), json(13), inState(1), json(14)];
		const args = { id: 7, date: '2026-12-24', paymentid: 2, accountid: 1 };
		await act('invoices.addPayment', args);
		await act('invoices.addPayment', { ...args, amount: 5, close: false });
		expect(calls[1]?.body).toMatchObject({
			arrayofamounts: { 7: { amount: 'remain' } },
			closepaidinvoices: 'yes',
		});
		expect(calls[3]?.body).toMatchObject({
			arrayofamounts: { 7: { amount: 5 } },
			closepaidinvoices: 'no',
		});
	});
	// The input and the replies of each operation are its own.
	test.each<[string, Id, Record<string, unknown>, unknown[], string?]>([
		[
			'money open',
			'invoices.markPaid',
			{ remaintopay: '119.00' },
			[],
			'119 is still open',
		],
		[
			'a credit note open',
			'invoices.markPaid',
			{ type: '2', remaintopay: '-11.9' },
			[],
			'11.9 is still open',
		],
		[
			'nothing said about it',
			'invoices.markPaid',
			{},
			[],
			'what is left to pay',
		],
		[
			'a part paid',
			'supplierInvoices.markPaid',
			{ total_ttc: '142.8' },
			[[{ amount: '100' }]],
			'42.8 is still open',
		],
		['nothing open', 'invoices.markPaid', { remaintopay: 0 }, []],
		['a rounding', 'invoices.markPaid', { remaintopay: '0.004' }, []],
		['more paid than asked', 'invoices.markPaid', { remaintopay: '-3' }, []],
		[
			'all paid',
			'supplierInvoices.markPaid',
			{ total_ttc: '100' },
			[[{ amount: '60' }, { amount: '40' }]],
		],
	])(
		'marks an invoice as paid only with nothing left: %s',
		async (_, id, invoice, payments, words = '') => {
			replies = [
				inState(1, invoice),
				...payments.map((one) => json(one)),
				inState(2),
			];
			const call = act(id, { id: 7 });
			if (!words)
				return expect(await call).toMatchObject({ changed: true, status: 2 });
			const { message } = await failure(call);
			expect(message).toContain(words);
			expect(message).toContain('Nothing was changed');
			expect(wrote()).toEqual([]);
		},
	);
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
	test('finds a file on a later page', async () => {
		const page = (from: number, count: number) =>
			json(
				Array.from({ length: count }, (_, at) => ({
					name: `${from + at}.pdf`,
					fullname: `/x/${from + at}.pdf`,
				})),
			);
		replies = [page(0, 1000), page(1000, 3)];
		expect(
			await act('documents.list', { record: 'order', id: 7 }),
		).toMatchObject({ items: { length: 1003 } });
		expect(calls[1]?.call).toBe(
			'GET /documents?modulepart=commande&id=7&limit=1000&page=1',
		);
		// One that does not know pages gives the first one each time.
		calls = [];
		replies = [page(0, 1000), page(0, 1000)];
		expect(
			await act('documents.list', { record: 'order', id: 7 }),
		).toMatchObject({ items: { length: 1000 } });
		expect(calls).toHaveLength(2);
	});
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
		for (const reply of [false, 'Failed', 'note.pdf']) {
			replies = [json({ id: 7, ref: 'CO1' }), json(reply)];
			const error = await failure(
				act('documents.upload', {
					record: 'order',
					id: 7,
					file: { filename: 'note.txt', base64: 'aGk=' },
				}),
			);
			expect(error.message).toContain('did not say that the file was saved');
		}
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

test('clears with 0 what Dolibarr would skip with null', async () => {
	replies = [json({ id: 7, status: '0' }), json({ id: 7 })];
	await act('warehouses.update', { id: 7, status: 0, fk_parent: null });
	await act('categories.update', { id: 7, fk_parent: null });
	expect(calls.map((one) => one.body)).toEqual([
		{ statut: 0, fk_parent: 0 },
		{ fk_parent: 0 },
	]);
});

test('an intervention needs no project, and a purchase order says whom it asks for', async () => {
	replies = [json(3), json([people('external')])];
	await act('interventions.create', { socid: 1, description: 'Repair' });
	expect(calls[0]?.body).toEqual({
		socid: 1,
		description: 'Repair',
		fk_project: 0,
	});
	expect(
		await act('recordContacts.list', { record: 'supplierOrder', id: 7 }),
	).toEqual({
		items: [{ contact_id: 5, role: 'BILLING', source: 'external' }],
	});
	expect(calls[1]?.call).toBe('GET /supplierorders/7/contacts?source=all');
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

describe('receiving goods', () => {
	const order = () =>
		inState(3, { lines: [{ id: 1, fk_product: 4, subprice: '3' }, { id: 2 }] });
	const receive = (line_id: number | string) =>
		act('supplierOrders.receive', { id: 7, line_id, qty: 2, warehouse_id: 6 });
	test('only for lines of the order that have a product', async () => {
		replies = [order(), order()];
		expect((await failure(receive(2))).message).toContain('has no product');
		await failure(receive(3));
		expect(wrote()).toEqual([]);
		replies = [
			order(),
			json({ success: { code: 200, message: 'Order received (Ref=PO1)' } }),
			inState(5),
		];
		expect(await receive('1')).toEqual({
			changed: true,
			ref: 'PO1',
			status: 5,
		});
		expect(wrote()[0]?.body).toMatchObject({
			closeopenorder: 0,
			lines: [{ id: 1, fk_product: 4, qty: 2, warehouse: 6, price: '3' }],
		});
	});
	test('says that goods may be booked although it failed', async () => {
		for (const reply of [
			refused(500, 'Error when receivce order'),
			new Response(null, { status: 304 }),
			json(false),
			new Response('<html></html>', { status: 502 }),
		]) {
			replies = [order(), reply];
			const { message } = await failure(receive(1));
			expect(message).toContain('may be booked');
			expect(message).toContain('Check the outcome before retrying.');
		}
		replies = [order(), refused(403, 'no')];
		expect((await failure(receive(1))).message).not.toContain('may be booked');
	});
});

describe('services of a contract', () => {
	const contract = (statut: number, status = 1) =>
		inState(status, {
			lines: [{ id: '9', statut: String(statut), date_end: 1798675200 }],
		});
	const start = (args = {}) =>
		act('contracts.activateLine', {
			id: 7,
			lineid: 9,
			datestart: '2026-12-24T09:00:00Z',
			...args,
		});
	const stop = () =>
		act('contracts.deactivateLine', {
			id: 7,
			lineid: 9,
			datestart: '2026-12-24T09:00:00Z',
		});
	test('keep their planned end when they start', async () => {
		replies = [contract(0), json({ id: 7 }), contract(5), json({ id: 7 })];
		await start();
		await start({ dateend: '2027-01-31T09:00:00Z' });
		expect(wrote().map((one) => one.body)).toEqual([
			{ datestart: at('2026-12-24T09:00:00Z'), dateend: 1798675200 },
			{
				datestart: at('2026-12-24T09:00:00Z'),
				dateend: at('2027-01-31T09:00:00Z'),
			},
		]);
	});
	test('start and stop once, and not in a draft', async () => {
		replies = [contract(4), contract(5), contract(0, 0), contract(0)];
		expect(await start()).toEqual({ changed: false });
		expect(await stop()).toEqual({ changed: false });
		expect((await failure(start())).message).toContain(
			'the contract is a draft',
		);
		expect((await failure(stop())).message).toContain('is not running');
		expect(wrote()).toEqual([]);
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
	replies = [entry(), json({ success: { code: 200 } })];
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

test('takes off only what is there', async () => {
	replies = [
		json([{ rowid: 5 }]),
		json([{ product_fourn_price_id: '6' }]),
		json([{ id: '5' }]),
	];
	await failure(act('products.removeComponent', { id: 1, subproduct_id: 9 }));
	await failure(act('products.deletePurchasePrice', { id: 1, priceid: 9 }));
	await failure(
		act('thirdparties.removeRepresentative', { id: 1, representative_id: 9 }),
	);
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

test('the end of a transfer in another currency counts only between two currencies', async () => {
	const account = (currency_code?: string) => json({ id: 1, currency_code });
	const args = {
		bankaccount_from_id: 1,
		bankaccount_to_id: 2,
		date: '2026-12-24',
		amount: 5,
	};
	replies = [account('EUR'), account('EUR'), account('EUR'), account()];
	expect(
		(await failure(act('bankAccounts.transfer', { ...args, amount_to: 6 })))
			.message,
	).toContain('same currency');
	expect(
		(await failure(act('bankAccounts.transfer', { ...args, amount_to: 6 })))
			.message,
	).toContain('did not say');
	expect(wrote()).toEqual([]);
});

test('members go by the names of their states', async () => {
	for (const [state, from, to] of [
		['active', -1, 1],
		['active', 0, 1],
		['active', -2, 1],
		['ended', 1, 0],
		['excluded', 1, -2],
	] as const) {
		calls = [];
		replies = [inState(from), inState(to)];
		expect(await act('members.setStatus', { id: 7, state })).toMatchObject({
			status: to,
		});
		expect(wrote()).toEqual([{ call: 'PUT /members/7', body: { statut: to } }]);
		calls = [];
		replies = [inState(to)];
		expect(await act('members.setStatus', { id: 7, state })).toEqual({
			id: 7,
			ref: 'AB1',
			status: to,
		});
		expect(calls).toHaveLength(1);
	}
	replies = [inState(-1)];
	await failure(act('members.setStatus', { id: 7, state: 'ended' }));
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

describe('the state of a project', () => {
	const act = (args: object) =>
		send(options, 'projects.update', { id: 7, ...args });
	test('is read first, and only an open one is closed', async () => {
		replies = [inState(1), inState(2)];
		expect(await act({ status: 2 })).toMatchObject({ status: 2 });
		expect(calls.map(({ call }) => call)).toEqual([
			'GET /projects/7',
			'PUT /projects/7',
		]);
		calls = [];
		replies = [inState(2), inState(1)];
		expect(await act({ status: 1 })).toMatchObject({ status: 1 });
	});
	test('does not go from a draft to closed or open', async () => {
		for (const status of [1, 2]) {
			calls = [];
			replies = [inState(0)];
			expect((await failure(act({ status, title: 'x' }))).message).toContain(
				'Nothing was changed',
			);
			expect(calls).toHaveLength(1);
		}
		replies = [json({ id: '7' })];
		expect((await failure(act({ status: 2 }))).message).toContain(
			'did not say',
		);
	});
	test('sends nothing when it is as asked for, unless there is more to change', async () => {
		replies = [inState(2)];
		expect(await act({ status: 2 })).toMatchObject({ id: 7, status: 2 });
		expect(calls).toHaveLength(1);
		calls = [];
		replies = [inState(2), inState(2)];
		await act({ status: 2, title: 'x' });
		expect(calls[1]).toMatchObject({
			call: 'PUT /projects/7',
			body: { title: 'x' },
		});
	});
	test('is not read when it stays out of the change', async () => {
		replies = [inState(0)];
		await act({ title: 'x' });
		expect(calls).toHaveLength(1);
	});
});

test('says when an update did not take the status over', async () => {
	replies = [inState(1), inState(1)];
	expect(
		(await failure(act('projects.update', { id: 7, status: 2 }))).message,
	).toContain('not the one asked for');
	for (const [id, status, kept] of [
		['tickets.update', 8, 3],
		['warehouses.update', 0, 1],
		['products.update', false, 1],
		['thirdparties.update', false, 1],
	] as const) {
		replies = [inState(kept)];
		expect((await failure(act(id, { id: 7, status }))).message).toContain(
			'not the one asked for',
		);
		replies = [inState(Number(status))];
		expect(await act(id, { id: 7, status })).toMatchObject({ status });
	}
});

test('never makes a zero of a number that is missing', async () => {
	const at = { id: 7, kind: 'invoices' };
	for (const reply of [
		{},
		[],
		{ opened: null, refsopened: [] },
		{ opened: '', refsopened: [] },
		{ opened: 5 },
	]) {
		replies = [json(reply)];
		expect(
			(await failure(act('thirdparties.getOutstanding', at))).message,
		).toContain('shape');
	}
	replies = [json({ opened: 0, refsopened: [] })];
	expect(await act('thirdparties.getOutstanding', at)).toEqual({
		amount: 0,
		open: [],
	});
	// Orders and proposals come without the list of the open ones.
	replies = [json({ opened: '12.50', refs: { 3: 'CO1' } })];
	expect(
		await act('thirdparties.getOutstanding', { id: 7, kind: 'orders' }),
	).toEqual({ amount: 12.5 });
	const stock = { stock_reel: 0, stock_theorique: 0, stock_warehouses: [] };
	for (const reply of [
		{},
		{ ...stock, stock_reel: undefined },
		{ ...stock, stock_theorique: null },
		{ ...stock, stock_warehouses: undefined },
		{ ...stock, stock_warehouses: { 1: { id: '4' } } },
	]) {
		replies = [json(reply)];
		expect(
			(await failure(act('products.getStock', { id: 7 }))).message,
		).toContain('shape');
	}
	replies = [json(stock)];
	expect(await act('products.getStock', { id: 7 })).toEqual({
		stock_reel: 0,
		stock_theorique: 0,
		warehouses: [],
	});
	replies = [json({ balance: null })];
	expect(
		(await failure(act('bankAccounts.getBalance', { id: 1 }))).message,
	).toContain('shape');
});
