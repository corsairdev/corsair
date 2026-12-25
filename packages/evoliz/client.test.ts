import { createCorsair } from 'corsair/core';
import { endpointMeta } from './endpoints';
import {
	evoliz,
	evolizEndpointInputSchemas as inputs,
	evolizEndpointSchemas as schemas,
} from './index';

const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
let next = 0;
/** A new key each time, so no test sees the token of another. */
const connect = (companyId?: string) =>
	createCorsair({
		plugins: [
			evoliz({
				publicKey: `public-${next++}`,
				secretKey: 'private-secret',
				companyId,
				permissions: { mode: 'open' },
			}),
		],
	}).evoliz.api;
const LOGIN = 'https://www.evoliz.io/api/v1/login';
const urls = () => mock.mock.calls.map(([address]) => String(address));
const sent = () => JSON.parse(String(mock.mock.calls.at(-1)![1]?.body));
/** Answers the sign-in with a token and everything else with `reply`. */
const serve = (reply: () => Response) =>
	mock.mockImplementation(async (address) =>
		String(address) === LOGIN
			? Response.json({
					access_token: 'granted',
					expires_at: '2026-09-11 14:35:12',
				})
			: reply(),
	);

test('works on the one company of the key, or on the one that was chosen', async () => {
	serve(() => Response.json({ data: [] }));
	await connect().quotes.list({ page: 2 });
	expect(urls()[1]).toBe('https://www.evoliz.io/api/v1/quotes?page=2');
	const api = connect('12345');
	await api.quotes.list({});
	expect(urls()[3]).toBe('https://www.evoliz.io/api/v1/companies/12345/quotes');
	await api.companies.list({});
	expect(urls()[4]).toBe('https://www.evoliz.io/api/v1/companies');
	mock.mockClear();
	for (const wrong of ['12345-678', '../1', 'abc'])
		await expect(connect(wrong).quotes.list({})).rejects.toThrow('digits only');
	expect(mock).not.toHaveBeenCalled();
});

test('shares one token, and replaces a refused one once', async () => {
	const api = connect();
	let value = 0;
	mock.mockImplementation(async (address, init) => {
		if (String(address) === LOGIN)
			return Response.json({ access_token: `t${++value}` });
		const used = new Headers(init?.headers).get('Authorization');
		return new Response(null, { status: used === 'Bearer t2' ? 204 : 401 });
	});
	await Promise.all([1, 2, 3].map((quoteid) => api.quotes.delete({ quoteid })));
	expect(urls().filter((url) => url === LOGIN)).toHaveLength(2);
	expect(value).toBe(2);
});

test('asks for a new token before the old one ends', async () => {
	const now = jest.spyOn(Date, 'now');
	try {
		now.mockReturnValue(1_000_000);
		const api = connect();
		serve(() => Response.json({ data: [] }));
		await api.quotes.list({});
		now.mockReturnValue(1_000_000 + 17 * 60_000);
		await api.quotes.list({});
		expect(urls().filter((url) => url === LOGIN)).toHaveLength(1);
		now.mockReturnValue(1_000_000 + 19 * 60_000);
		await api.quotes.list({});
		expect(urls().filter((url) => url === LOGIN)).toHaveLength(2);
	} finally {
		now.mockRestore();
	}
});

test('a wrong key is a failed sign-in', async () => {
	// The answer of /api/v1/login to a made-up pair.
	mock.mockResolvedValueOnce(
		Response.json(
			{ error: 'Unauthenticated', message: 'Error with your credentials' },
			{ status: 401 },
		),
	);
	const error = await connect()
		.quotes.list({})
		.catch((e: Error) => e);
	expect(error).toMatchObject({ status: 401 });
	expect(String(error)).toContain('public key or secret key was not accepted');
	expect(String(error)).not.toContain('private-secret');
	expect(mock).toHaveBeenCalledTimes(1);
});

test('finalizing says whether to transmit and to send reminders', async () => {
	const finalize = inputs['invoices.finalize'];
	expect(finalize.safeParse({ invoiceid: 1 }).success).toBe(false);
	expect(finalize.safeParse({ invoiceid: 1, transmit: false }).success).toBe(
		false,
	);
	expect(inputs['invoices.credit'].safeParse({ invoiceid: 1 }).success).toBe(
		false,
	);
	expect(inputs['credits.finalize'].safeParse({ creditid: 1 }).success).toBe(
		false,
	);
	expect(inputs['advances.credit'].safeParse({ advanceid: 1 }).success).toBe(
		false,
	);
	expect(
		inputs['advances.credit'].safeParse({ advanceid: 1, transmit: false })
			.success,
	).toBe(true);
	expect(
		inputs['invoices.credit'].safeParse({ invoiceid: 1, transmit: false })
			.success,
	).toBe(true);
	expect(
		inputs['credits.finalize'].safeParse({ creditid: 1, transmit: false })
			.success,
	).toBe(true);
	serve(() => Response.json({ invoiceid: 1 }));
	await connect().invoices.finalize({
		invoiceid: 1,
		transmit: false,
		auto_recovery_enabled: false,
	});
	expect(sent()).toEqual({ transmit: false, auto_recovery_enabled: false });
});

test('a payment is an amount or a credit note', () => {
	const pay = (more: object) =>
		inputs['invoices.addPayment'].safeParse({
			invoiceid: 1,
			paydate: '2026-09-11',
			label: 'Stripe ch_3PqR2s',
			...more,
		}).success;
	expect(pay({ paytypeid: 3, amount: 34.7 })).toBe(true);
	expect(pay({ paytypeid: 13, creditid: 9 })).toBe(true);
	expect(pay({ paytypeid: 13, amount: 34.7 })).toBe(false);
	expect(pay({ paytypeid: 3 })).toBe(false);
	expect(pay({ paytypeid: 3, amount: 1, paydate: '2026-02-30' })).toBe(false);
});

test('plain changes leave out bank details and consent', async () => {
	expect(
		inputs['clients.update'].safeParse({
			clientid: 1,
			name: 'A',
			bank_information: {},
		}).success,
	).toBe(false);
	expect(
		inputs['clientContacts.update'].safeParse({
			contactid: 1,
			lastname: 'A',
			consent: 'with',
		}).success,
	).toBe(false);
	const address = {
		addr: '1 rue',
		postcode: '75001',
		town: 'Paris',
		iso2: 'FR',
	};
	const client = { name: 'A', type: 'Particulier', address };
	const billed = { ...client, bank_information: {} };
	expect(inputs['clients.create'].safeParse(client).success).toBe(true);
	expect(inputs['clients.create'].safeParse(billed).success).toBe(false);
	expect(
		inputs['clients.createMany'].safeParse({ items: [client] }).success,
	).toBe(true);
	expect(
		inputs['clients.createMany'].safeParse({ items: [billed] }).success,
	).toBe(false);
	expect(
		inputs['clientContacts.create'].safeParse({
			clientid: 1,
			lastname: 'A',
			consent: 'with',
		}).success,
	).toBe(false);
	serve(() => Response.json({ contactid: 1 }));
	await connect().clientContacts.create({ clientid: 1, lastname: 'Doe' });
	expect(sent()).toEqual({ clientid: 1, lastname: 'Doe', consent: 'without' });
});

// The requests of https://www.evoliz.io/guidelines.
test('takes the requests of the integration guide', () => {
	const cases = {
		'articles.create': {
			reference: 'SKU-42',
			designation: 'Banana mug',
			unit_price: 14.9,
			vat_rate: 20,
			ttc: true,
			nature: 'product',
		},
		'clients.create': {
			code: 'CUST-1235',
			name: "Ministère de l'Économie",
			type: 'Professionnel',
			business_number: '13002526500013',
			business_identification_number: '130025265',
			vat_number: 'FR00300256549',
			address: {
				addr: '139 rue de Bercy',
				postcode: '75012',
				town: 'Paris',
				iso2: 'FR',
			},
		},
		'clientContacts.create': {
			clientid: 1,
			civility: 'M.',
			lastname: 'Doe',
			firstname: 'John',
			email: 'john@example.com',
			favorite: true,
			label_tel_primary: '6',
			tel_primary: '0612345678',
		},
		'saleOrders.create': {
			external_document_number: 'WEB-1042',
			documentdate: '2026-09-11',
			clientid: 1,
			business_process: 'goods',
			prices_include_vat: true,
			term: { paytermid: 17 },
			items: [
				{ articleid: 12, quantity: 2 },
				{
					designation: 'Banana mug',
					quantity: 1,
					unit_price: 14.9,
					vat_rate: 20,
					rebate: '10%',
				},
			],
		},
		'invoices.setElectronicAddress': {
			invoiceid: 1,
			addressing_identifier: '0225:130025265_13002526500013_SERVICE-JURIDIQUE',
		},
		'credits.create': {
			documentdate: '2026-09-20',
			clientid: 1,
			business_process: 'goods',
			prices_include_vat: true,
			invoice_ref: 'FA2026-0042',
			invoice_ref_date: '2026-09-11',
			term: { paytermid: 17 },
			items: [
				{
					designation: 'Banana mug',
					quantity: 1,
					unit_price: 14.9,
					vat_rate: 20,
				},
			],
		},
		'saleOrders.list': {
			search: 'WEB-1042',
			period: 'custom',
			date_min: '2026-01-01',
			date_max: '2026-12-31',
		},
	} as const;
	for (const [id, args] of Object.entries(cases))
		expect([
			id,
			inputs[id as keyof typeof cases].safeParse(args).error?.issues,
		]).toEqual([id, undefined]);
});

test('takes null where the reference says what it does', () => {
	const ok = (id: keyof typeof inputs, args: object) =>
		inputs[id].safeParse(args).success;
	expect(
		ok('clients.update', { clientid: 1, ttc: { enabled: true, value: null } }),
	).toBe(true);
	expect(ok('clientContacts.update', { contactid: 1, civility: null })).toBe(
		true,
	);
	expect(
		ok('invoices.setElectronicAddress', {
			invoiceid: 1,
			addressing_identifier: '0225:1',
			legal_commitment_code: null,
		}),
	).toBe(true);
	expect(ok('clients.update', { clientid: 1, name: null })).toBe(false);
});

test('reads a batch that worked in part, and a buyer who needs no address', async () => {
	const batch = {
		summary: { total: 2, succeeded: 1, failed: 1 },
		has_errors: true,
		results: [
			{ index: 0, status: 201, data: { clientid: 9876, name: 'Triiptic' } },
			{
				index: 1,
				status: 400,
				error: 'Bad Request Error',
				message: { name: ['The name field is required.'] },
			},
		],
	};
	const api = connect();
	serve(() => Response.json(batch, { status: 207 }));
	const address = {
		addr: '1 rue',
		postcode: '75001',
		town: 'Paris',
		iso2: 'FR',
	};
	await expect(
		api.clients.createMany({
			items: [{ name: 'Triiptic', type: 'Particulier', address }],
		}),
	).resolves.toEqual(batch);
	serve(() => Response.json({ skip: true }));
	await expect(
		api.invoices.listElectronicAddresses({ invoiceid: 1 }),
	).resolves.toEqual({ skip: true });
});

test('names refused fields and codes without their reasons', async () => {
	const api = connect();
	serve(() =>
		Response.json(
			{
				error: 'Bad Request Error',
				message: { 'items.0.vat_rate': ['private words'] },
			},
			{ status: 400 },
		),
	);
	const error = await api.articles
		.create({ reference: 'A', designation: 'B' })
		.catch((e: Error) => e);
	expect(String(error)).toContain('settings.listVatRates');
	expect(String(error)).toContain('Check items.0.vat_rate.');
	expect(String(error)).not.toContain('private');
	serve(() => Response.json({ error: 'already_emitted' }, { status: 409 }));
	await expect(api.invoices.transmit({ invoiceid: 1 })).rejects.toThrow(
		'(409 already_emitted)',
	);
});

test('dates of your own need both ends, where a route has them', () => {
	const list = (args: object) =>
		inputs['invoices.list'].safeParse(args).success;
	const dates = { date_min: '2027-01-01', date_max: '2027-03-31' };
	expect(list({ period: 'custom', ...dates })).toBe(true);
	expect(list({ period: 'lastmonth' })).toBe(true);
	expect(list(dates)).toBe(false);
	expect(list({ period: 'custom' })).toBe(false);
	expect(list({ period: 'custom', date_min: '2027-01-01' })).toBe(false);
	expect(inputs['reports.getTurnover'].safeParse({}).success).toBe(false);
	expect(inputs['journals.getFec'].safeParse({}).success).toBe(false);
	expect(
		inputs['reports.getTurnover'].safeParse({ period: 'custom' }).success,
	).toBe(false);
	expect(
		inputs['reports.getTurnover'].safeParse({ period: 'lastyear' }).success,
	).toBe(true);
});

test('takes the custom fields of any company', async () => {
	const api = connect();
	serve(() =>
		Response.json({
			clientid: 1,
			custom_fields: { '9f8e7d': { label: 'Couleur', value: true } },
		}),
	);
	const custom_fields = {
		'9f8e7d': 'rouge',
		'1a2b3c': true,
		'4d5e6f': 12.5,
		c1: null,
	};
	const address = {
		addr: '1 rue',
		postcode: '75001',
		town: 'Paris',
		iso2: 'FR',
	};
	const client = await api.clients.create({
		name: 'A',
		type: 'Particulier',
		address,
		custom_fields,
	});
	expect(sent().custom_fields).toEqual(custom_fields);
	expect(client.custom_fields).toEqual({
		'9f8e7d': { label: 'Couleur', value: true },
	});
	await api.articles.create({
		reference: 'A',
		designation: 'B',
		custom_fields,
	});
	expect(sent().custom_fields).toEqual(custom_fields);
});

test('a line says what its rebate and VAT rate are', () => {
	const document = {
		documentdate: '2027-06-01',
		clientid: 1,
		term: { paytermid: 1 },
	};
	const line = { designation: 'Banana mug', quantity: 1, unit_price: 14.9 };
	const ok = (item: object, more: object = {}) =>
		inputs['invoices.create'].safeParse({
			...document,
			items: [{ ...line, ...item }],
			...more,
		}).success;
	for (const rebate of [0, 10, '10%', '5.25%', '100%'])
		expect([rebate, ok({ rebate }, { global_rebate: rebate })]).toEqual([
			rebate,
			true,
		]);
	for (const rebate of [-1, 'abc', '10', '101%', '-5%', ''])
		expect([rebate, ok({ rebate }), ok({}, { global_rebate: rebate })]).toEqual(
			[rebate, false, false],
		);
	expect(ok({ vat_rate: 5.5 })).toBe(true);
	expect(ok({ vat_rate: 0 })).toBe(false);
	expect(ok({})).toBe(true);
});

test('a document comes with its text lines and without its public link', async () => {
	const api = connect();
	const saved = {
		invoiceid: 1,
		webdoc: 'https://www.evoliz.io/modules/webdoc/1-9ccce0',
		items: [{ type: 'text', designation: 'webdoc' }],
	};
	serve(() => Response.json(saved));
	await expect(api.invoices.get({ invoiceid: 1 })).resolves.toEqual({
		...saved,
		webdoc: '[set]',
	});
	expect(urls().at(-1)).toContain('show_items_extended=1');
	await api.invoices.get({ invoiceid: 1, show_items_extended: false });
	expect(urls().at(-1)).toContain('show_items_extended=0');
	serve(() => Response.json({ data: [saved, { ...saved, webdoc: null }] }));
	await expect(api.invoices.list({})).resolves.toEqual({
		data: [
			{ ...saved, webdoc: '[set]' },
			{ ...saved, webdoc: null },
		],
	});
});

test('an email needs someone to go to', () => {
	expect(
		inputs['invoices.sendByEmail'].safeParse({ invoiceid: 1, to: [] }).success,
	).toBe(false);
});

test('keeps stored keys apart from the options', async () => {
	const plugin = evoliz({
		publicKey: 'old-public',
		secretKey: 'old-secret',
		companyId: '12345',
	});
	const build = async (stored: Record<string, string>) =>
		plugin.keyBuilder!(
			{
				tenantId: 'default',
				authType: 'api_key',
				hasExplicitAccount: false,
				keys: Object.fromEntries(
					['public_key', 'secret_key', 'company_id'].map((name) => [
						`get_${name}`,
						async () => stored[name] ?? null,
					]),
				),
			} as never,
			'endpoint',
		);
	expect(JSON.parse(String(await build({})))).toEqual({
		publicKey: 'old-public',
		secretKey: 'old-secret',
		companyId: '12345',
	});
	const keys = { public_key: 'new-public', secret_key: 'new-secret' };
	expect(
		JSON.parse(String(await build({ ...keys, company_id: '678' }))),
	).toEqual({
		publicKey: 'new-public',
		secretKey: 'new-secret',
		companyId: '678',
	});
	await expect(build(keys)).rejects.toThrow('evoliz:company_id');
	await expect(
		build({ public_key: 'new-public', company_id: '678' }),
	).rejects.toThrow('evoliz:secret_key');
	await expect(build({ company_id: '678' })).rejects.toThrow(
		'evoliz:public_key',
	);
});

test('bank details of a supplier need approval', async () => {
	const bank_information = { iban: 'FR7630006000011234567890189' };
	expect(inputs['suppliers.create'].safeParse({ name: 'A' }).success).toBe(
		true,
	);
	expect(
		inputs['suppliers.create'].safeParse({ name: 'A', bank_information })
			.success,
	).toBe(false);
	expect(endpointMeta['suppliers.createWithBankDetails'].riskLevel).toBe(
		'destructive',
	);
	for (const bank of [undefined, {}, { iban: '' }])
		expect(
			inputs['suppliers.createWithBankDetails'].safeParse({
				name: 'A',
				bank_information: bank,
			}).success,
		).toBe(false);
	serve(() => Response.json({ supplierid: 640 }));
	await connect().suppliers.createWithBankDetails({
		name: 'A',
		bank_information,
	});
	expect(sent()).toEqual({ name: 'A', bank_information });
});

test('types every month of the turnover', () => {
	// Any value goes in, to see what the schema refuses.
	const read = (month: unknown) =>
		schemas['reports.getTurnover'].output.safeParse({
			data: [{ 2025: { 12: month } }],
		}).success;
	expect(read({ turnover_vat_exclude: 80, evolution_payment: '-150%' })).toBe(
		true,
	);
	for (const wrong of [
		'80',
		{ turnover_vat_exclude: { amount: 80 } },
		{ payment: true },
	])
		expect([wrong, read(wrong)]).toEqual([wrong, false]);
});

test('takes the amounts of a credit note as a get shows them, and sends them above 0', async () => {
	serve(() => Response.json({ creditid: 1 }));
	const api = connect();
	const base = {
		creditid: 1,
		clientid: 1,
		documentdate: '2027-06-01',
		term: { paytermid: 1 },
	};
	const line = { designation: 'Banana Split', quantity: 12 };
	await api.credits.replace({
		...base,
		global_rebate: -36,
		items: [
			{ ...line, unit_price: -30, rebate: -5 },
			{ ...line, unit_price: -2, rebate: '10%' },
		],
	});
	expect(sent()).toMatchObject({
		global_rebate: 36,
		items: [
			{ quantity: 12, unit_price: 30, rebate: 5 },
			{ unit_price: 2, rebate: '10%' },
		],
	});
	const { creditid: _, ...draft } = base;
	await api.credits.create({
		...draft,
		items: [
			{ ...line, unit_price: 30 },
			{ type: 'text', designation: 'Note' },
		],
	});
	expect(sent().items).toEqual([
		{ ...line, unit_price: 30 },
		{ type: 'text', designation: 'Note' },
	]);
	const mixed = {
		...base,
		items: [
			{ ...line, unit_price: -30 },
			{ ...line, unit_price: 10 },
		],
	};
	expect(inputs['credits.replace'].safeParse(mixed).success).toBe(false);
	expect(
		inputs['invoices.replace'].safeParse({
			...base,
			creditid: undefined,
			invoiceid: 1,
			items: [{ ...line, unit_price: -30 }],
		}).success,
	).toBe(false);
});

// How each replace says a document read with get goes back in.
test('a document that was read goes back in as its replace describes', () => {
	const contact = {
		contact: { contactid: 45 },
		delivery_address: { delivery_addressid: 12 },
	};
	const read = {
		client: { clientid: 9876, ...contact },
		supplier: { supplierid: 640, ...contact },
		analytic: { id: 5 },
		documentdate: '2027-06-01',
		term: { payterm: { paytermid: 1 } },
		total: { rebate: { amount_vat_exclude: 36, percent: 10 } },
		items: [
			{
				type: 'item',
				designation: 'Banana Split',
				quantity: 12,
				unit_price_vat_exclude: 30,
				vat: 20,
				total: { rebate: { percent: null, amount_vat_exclude: 5 } },
			},
			{ type: 'text', designation: 'Note' },
			{ type: 'sub_total', designation: 'Sous-total HT' },
		],
	};
	const rebate = { percent: `${read.total.rebate.percent}%` };
	const groups = {
		quotes: ['quoteid', ['text', 'sub_total']],
		saleOrders: ['orderid', ['text', 'sub_total']],
		invoices: ['invoiceid', ['text', 'sub_total']],
		credits: ['creditid', []],
		deliveries: ['deliveryid', ['text']],
		supplierOrders: ['orderid', ['text', 'sub_total']],
		receipts: ['receiptid', ['text', 'sub_total']],
	} as const;
	for (const [group, [id, kinds]] of Object.entries(groups)) {
		const buys = ['supplierOrders', 'receipts'].includes(group);
		const delivery = group === 'deliveries';
		const [item, ...others] = read.items;
		const ready = {
			[id]: 1,
			...(buys
				? { supplierid: read.supplier.supplierid }
				: { clientid: read.client.clientid, prices_include_vat: false }),
			...(!delivery && { global_rebate: rebate.percent }),
			...(['invoices', 'credits', 'deliveries'].includes(group) && {
				delivery_addressid: read.client.delivery_address.delivery_addressid,
			}),
			contactid: read.client.contact.contactid,
			analyticid: read.analytic.id,
			documentdate: read.documentdate,
			term: { paytermid: read.term.payterm.paytermid },
		};
		const line = {
			type: 'article',
			designation: item!.designation,
			quantity: item!.quantity,
			unit_price: item!.unit_price_vat_exclude,
			...(!delivery && {
				vat_rate: item!.vat,
				rebate: item!.total!.rebate.amount_vat_exclude,
			}),
		};
		const schema = inputs[`${group}.replace` as 'quotes.replace'];
		const accepts = (more: object[]) =>
			schema.safeParse({ ...ready, items: [line, ...more] }).success;
		expect([group, accepts([])]).toEqual([group, true]);
		// The text of each replace names the lines it takes.
		for (const other of others)
			expect([group, other.type, accepts([other])]).toEqual([
				group,
				other.type,
				(kinds as readonly string[]).includes(other.type),
			]);
	}
});

test('puts at most 20 files in the reception box at once', () => {
	const files = (count: number) =>
		inputs['inbox.upload'].safeParse({
			files: Array(count).fill({ url: 'https://example.org/a.pdf' }),
		}).success;
	expect([files(0), files(1), files(20), files(21)]).toEqual([
		false,
		true,
		true,
		false,
	]);
});
