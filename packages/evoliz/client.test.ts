import { createCorsair } from 'corsair/core';
import { evoliz, evolizEndpointInputSchemas as inputs } from './index';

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
