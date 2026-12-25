import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import { evoliz, evolizEndpointSchemas } from './index';
import type { Route } from './transport';

type Id = keyof typeof evolizEndpointSchemas;
type Case = {
	id: Id;
	// Arguments differ per operation.
	args: Record<string, unknown>;
	method: string;
	path: string;
	query: string[][];
	// Request and reply bodies differ per operation.
	body: unknown;
	encode: string;
	/** A type the route wants although it has no body. */
	contentType?: string;
	accept: string;
	status: number;
	// Request and reply bodies differ per operation.
	response: unknown;
	// Set when the plugin leaves something out of the reply on purpose.
	expected?: unknown;
	risk: string;
};
// wire.json is made from the API reference, not from the plugin's routes.
const wire: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire.json'), 'utf8'),
);
// Request and reply bodies differ per operation.
const examples: { id: Id; input?: unknown; output?: unknown; vendor?: true }[] =
	JSON.parse(readFileSync(join(__dirname, 'examples.json'), 'utf8'));
const options = { publicKey: 'fixture-public', secretKey: 'fixture-secret' };
const plugin = evoliz({ ...options, permissions: { mode: 'open' } });
// The cases name operations as text, so the typed tree is read by name.
const api = createCorsair({ plugins: [plugin] }).evoliz
	.api as unknown as Record<
	string,
	Record<string, (args: unknown) => Promise<unknown>>
>;
// The cases name operations as text, so the typed tree is read by name.
const call = (id: string, args: unknown) => {
	const [group, verb] = id.split('.');
	return api[group!]![verb!]!(args);
};
const mock = jest.spyOn(globalThis, 'fetch');
// The plugin keeps one token, so the tests below see only their own request.
beforeAll(async () => {
	mock.mockImplementation(async (address, init) => {
		if (String(address) !== 'https://www.evoliz.io/api/v1/login')
			return new Response(null, { status: 404 });
		expect(JSON.parse(String(init?.body))).toEqual({
			public_key: 'fixture-public',
			secret_key: 'fixture-secret',
		});
		return Response.json({ access_token: 'granted' });
	});
	await call('settings.listPaymentTypes', {}).catch(() => undefined);
	expect(mock).toHaveBeenCalledTimes(2);
});
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});

async function sent(init: RequestInit | undefined) {
	const body = init?.body;
	if (body === undefined || body === null) return null;
	if (typeof body === 'string') return JSON.parse(body);
	if (body instanceof URLSearchParams) return [...body];
	if (body instanceof FormData)
		return Promise.all(
			[...body].map(async ([name, value]) => [
				name,
				typeof value === 'string'
					? value
					: [value.name, value.type, await value.text()],
			]),
		);
	return Buffer.from(body as Uint8Array).toString('utf8');
}
// How a form carries one value, by the rules in the API reference.
// Form values differ per operation, and each part is a name with its text or file.
function form(name: string, value: unknown): unknown[] {
	if (value === null || value === undefined) return [];
	if (Array.isArray(value)) return value.flatMap((v) => form(`${name}[]`, v));
	if (typeof value !== 'object') return [[name, String(value)]];
	const file = value as {
		base64?: string;
		filename: string;
		contentType: string;
	};
	if (file.base64)
		return [
			[
				name,
				[
					file.filename,
					file.contentType,
					Buffer.from(file.base64, 'base64').toString('utf8'),
				],
			],
		];
	return Object.entries(value).flatMap(([k, v]) => form(`${name}[${k}]`, v));
}

it.each(wire)('$id sends $method $path', async (c) => {
	const plain =
		typeof c.response === 'string' && c.accept !== 'application/json';
	mock.mockResolvedValueOnce(
		new Response(
			c.response === null
				? null
				: plain
					? String(c.response)
					: JSON.stringify(c.response),
			{ status: c.status, headers: { 'Content-Type': c.accept } },
		),
	);
	const reply = await call(c.id, c.args);
	expect(mock).toHaveBeenCalledTimes(1);
	const [address, init] = mock.mock.calls[0]!;
	const url = new URL(String(address));
	expect(url.origin + url.pathname).toBe(`https://www.evoliz.io${c.path}`);
	expect([...url.searchParams].sort()).toEqual([...[], ...c.query].sort());
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('error');
	const headers = new Headers(init?.headers);
	for (const [name, value] of Object.entries({
		Authorization: 'Bearer granted',
	}))
		expect(headers.get(name)).toBe(value);
	expect(headers.get('Accept')).toBe(c.accept);
	expect(headers.get('Content-Type')).toBe(
		c.contentType ?? (c.encode === 'json' ? 'application/json' : null),
	);
	expect(await sent(init)).toEqual(
		['form', 'multipart'].includes(c.encode)
			? Object.entries(c.body as object).flatMap(([k, v]) => form(k, v))
			: c.body,
	);
	if (plain && !c.expected && typeof reply === 'object')
		expect(reply).toMatchObject({ byteLength: 5, contentType: c.accept });
	else expect(reply).toEqual(c.expected ?? c.response);
	expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
});

it('covers every operation', () => {
	expect(wire.map((c) => c.id).sort()).toEqual(
		Object.keys(evolizEndpointSchemas)
			.filter((id) => !UNSENT.includes(id))
			.sort(),
	);
});

it('accepts every example in the API reference', () => {
	// The vendor's own requests are in the list, not only the ones from our docs.
	expect(
		examples.filter((e) => e.vendor && 'input' in e).length,
	).toBeGreaterThanOrEqual(22);
	const refused: string[] = [];
	for (const example of examples) {
		const io = 'input' in example ? 'input' : 'output';
		// Read as plain schemas: the union of every operation is too large to infer.
		const schema: z.ZodType = evolizEndpointSchemas[example.id][io];
		const parsed = schema.safeParse(example[io]);
		if (!parsed.success)
			refused.push(
				`${example.id} ${io}: ${JSON.stringify(parsed.error.issues[0])}`,
			);
	}
	expect(refused).toEqual([]);
});

it('refuses an unknown argument and a path that leaves its place', async () => {
	for (const c of wire) {
		await expect(call(c.id, { ...c.args, notAField: 1 })).rejects.toThrow(
			'notAField',
		);
		const named = call(c.id, { ...c.args, 'ann@example.com': 1 });
		await expect(named).rejects.toThrow('there is no field');
		await expect(named).rejects.not.toThrow('ann@');
		for (const name of Object.keys(c.args).filter((n) =>
			PATHS[c.id]?.includes(n),
		))
			for (const bad of [
				'..',
				'.',
				'a/b',
				'a\\b',
				'',
				'a\nb',
				'a b',
				'a?b',
				'a#b',
				'%2e%2e',
				'a%2Fb',
				'a%252Fb',
			])
				await expect(call(c.id, { ...c.args, [name]: bad })).rejects.toThrow(
					name,
				);
	}
	expect(mock).not.toHaveBeenCalled();
});

it('refuses a list reply without its list', async () => {
	const lists = wire.filter((c) => (LISTS as readonly string[]).includes(c.id));
	for (const c of lists) {
		mock.mockResolvedValueOnce(Response.json({}));
		await expect(call(c.id, c.args)).rejects.toThrow('shape');
	}
	expect(mock).toHaveBeenCalledTimes(lists.length);
});

it('takes a change without an answer as done, and says when it cannot read one', async () => {
	const quiet = wire.filter(
		(c) => c.risk !== 'read' && (routes[c.id] as Route).empty,
	);
	expect(quiet.length).toBeGreaterThan(0);
	for (const c of quiet) {
		for (const body of ['', ' \n', '{}', '[]', 'true', '{"success":true}']) {
			mock.mockResolvedValueOnce(new Response(body));
			await expect(call(c.id, c.args)).resolves.toBeDefined();
		}
		for (const [body, words] of [
			['<html></html>', 'its reply could not be read'],
			['{"id":', 'its reply could not be read'],
			['{"error":"private"}', 'the answer reports an error'],
			['{"status":"error"}', 'the answer reports an error'],
			['{"message":"private"}', 'a shape this operation does not know'],
		] as const) {
			// Where a reply is documented as an open object, a message is one.
			const schema: z.ZodType = evolizEndpointSchemas[c.id].output;
			if (
				body.includes('message') &&
				schema.safeParse(JSON.parse(body)).success
			)
				continue;
			mock.mockResolvedValueOnce(new Response(body));
			const error: Error = await call(c.id, c.args).then(
				() => new Error('no failure'),
				(e) => e,
			);
			expect(error.message).toContain(words);
			expect(error.message).toContain('Check the outcome before retrying.');
			expect(error.message).not.toContain('private');
		}
		mock.mockResolvedValueOnce(Response.json({ id: 7, status: 'failed' }));
		if (
			!(evolizEndpointSchemas[c.id].output as z.ZodType).safeParse({
				id: 7,
				status: 'failed',
			}).success
		)
			await expect(call(c.id, c.args)).rejects.toThrow(
				'Check the outcome before retrying.',
			);
	}
});

it('does not take a bare false, 0 or word for a finished change', async () => {
	const changes = wire.filter(
		(c) =>
			c.risk !== 'read' &&
			c.accept === 'application/json' &&
			!SCALAR.includes(c.id),
	);
	expect(changes.length).toBeGreaterThan(0);
	for (const c of changes)
		for (const body of ['false', '0', '"Failed"']) {
			mock.mockResolvedValueOnce(new Response(body));
			await expect(call(c.id, c.args)).rejects.toThrow(
				'Check the outcome before retrying.',
			);
		}
});

it('says what went wrong without repeating the reply', async () => {
	const c = wire.find((v) => v.risk !== 'read') ?? wire[0]!;
	for (const [status, words] of [
		[404, 'no such record'],
		[503, 'server had a fault'],
	] as const) {
		mock.mockResolvedValueOnce(
			new Response('private customer text', { status }),
		);
		const error = await call(c.id, c.args).then(
			() => undefined,
			(e: Error) => e,
		);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, body: undefined });
		expect(error!.message).toContain(words);
		expect(error!.message).not.toContain('private');
	}
});

it('takes no refusal inside a good status for a result', async () => {
	for (const c of wire) {
		const route: Route = routes[c.id];
		for (const body of [
			{ success: false },
			{ ok: false },
			...(route.mixed ? [] : [{ error: 'private' }, { errors: ['private'] }]),
		]) {
			mock.mockResolvedValueOnce(Response.json(body));
			const error: Error = await call(c.id, c.args).then(
				() => new Error('no failure'),
				(e) => e,
			);
			expect(error.message).toContain('the answer reports an error');
			expect(error.message).not.toContain('private');
		}
	}
});

it('tells a refused change from a record whose own status is "Failed"', async () => {
	const changes = wire.filter(
		(c) => c.risk !== 'read' && c.accept === 'application/json',
	);
	expect(changes.length).toBeGreaterThan(0);
	for (const c of changes) {
		for (const status of ['error', 'failed'])
			for (const more of [{}, { request_id: 'r1' }, { id: null }]) {
				mock.mockResolvedValueOnce(Response.json({ status, ...more }));
				await expect(call(c.id, c.args)).rejects.toThrow(
					'the answer reports an error',
				);
			}
		mock.mockResolvedValueOnce(
			Response.json({ invoiceid: 7, status: 'Failed' }),
		);
		const words = await call(c.id, c.args).then(
			() => 'done',
			(e: Error) => e.message,
		);
		expect(words).not.toContain('the answer reports an error');
	}
});

it('warns about an unclear write and hides the cause', async () => {
	for (const c of wire.filter((v) => v.risk !== 'read')) {
		mock.mockRejectedValueOnce(new Error('private address'));
		const error: Error = await call(c.id, c.args).then(
			() => new Error('no failure'),
			(e) => e,
		);
		expect(error.message).toContain('Check the outcome before retrying.');
		expect(error.message).not.toContain('private');
	}
});

const build = (ctx: object) =>
	Promise.resolve(
		plugin.keyBuilder!(
			{ tenantId: 'default', authType: 'api_key', ...ctx } as never,
			'endpoint',
		),
	);
it('uses options only for the default account and refuses a broken key', async () => {
	const stored = await build({
		hasExplicitAccount: false,
		keys: {
			get_public_key: async () => 'stored',
			get_secret_key: async () => 'secret',
		},
	});
	expect(JSON.parse(String(stored))).toMatchObject({ publicKey: 'stored' });
	for (const scope of [
		{},
		{ hasExplicitAccount: true },
		{ hasExplicitAccount: false, tenantId: 'other' },
		{ hasExplicitAccount: false, keys: { get_public_key: async () => 'a\nb' } },
	])
		await expect(build(scope)).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});

const PATHS: Partial<Record<Id, readonly string[]>> = {
	'clients.get': ['clientid'],
	'clients.update': ['clientid'],
	'clients.setBilling': ['clientid'],
	'companies.get': ['companyid'],
	'settings.updateSaleConditions': ['cgvid'],
	'settings.deleteSaleConditions': ['cgvid'],
	'clientContacts.get': ['contactid'],
	'clientContacts.update': ['contactid'],
	'clientContacts.setConsent': ['contactid'],
	'clientAddresses.get': ['addressid'],
	'clientAddresses.update': ['addressid'],
	'prospectContacts.get': ['contactid'],
	'payments.get': ['paymentid'],
	'payments.delete': ['paymentid'],
	'purchaseClassifications.get': ['classificationid'],
	'purchaseClassifications.update': ['classificationid'],
	'purchaseClassifications.delete': ['classificationid'],
	'purchaseAllocations.get': ['affectationid'],
	'purchaseAllocations.update': ['affectationid'],
	'purchaseAllocations.delete': ['affectationid'],
	'invoices.finalize': ['invoiceid'],
	'invoices.credit': ['invoiceid'],
	'invoices.creditPart': ['invoiceid'],
	'advances.listPayments': ['advanceid'],
	'advances.addPayment': ['advanceid'],
	'saleClassifications.get': ['classificationid'],
	'saleClassifications.update': ['classificationid'],
	'saleClassifications.delete': ['classificationid'],
	'saleAllocations.get': ['affectationid'],
	'saleAllocations.update': ['affectationid'],
	'saleAllocations.delete': ['affectationid'],
	'purchases.get': ['buyid'],
	'purchases.setLocked': ['buyid'],
	'purchases.refuse': ['buyid'],
	'inbox.refuse': ['documentid'],
	'supplierCredits.get': ['supplier_creditid'],
	'supplierCredits.setLocked': ['supplier_creditid'],
	'supplierOrders.get': ['orderid'],
	'supplierOrders.replace': ['orderid'],
	'supplierOrders.setTemplate': ['orderid'],
	'receipts.get': ['receiptid'],
	'receipts.replace': ['receiptid'],
	'receipts.setTemplate': ['receiptid'],
	'supplierCredits.refuse': ['supplier_creditid'],
	'invoices.get': ['invoiceid'],
	'invoices.replace': ['invoiceid'],
	'invoices.setTemplate': ['invoiceid'],
	'invoices.delete': ['invoiceid'],
	'invoices.updateProgress': ['invoiceid'],
	'files.listLinked': ['doc_type', 'docid'],
	'invoices.addItems': ['invoiceid'],
	'invoices.deleteItem': ['invoiceid', 'itemid'],
	'invoices.sendByEmail': ['invoiceid'],
	'invoices.listPayments': ['invoiceid'],
	'invoices.addPayment': ['invoiceid'],
	'invoices.listBonusPayments': ['invoiceid'],
	'invoices.addBonusPayment': ['invoiceid'],
	'credits.get': ['creditid'],
	'credits.replace': ['creditid'],
	'credits.setTemplate': ['creditid'],
	'credits.delete': ['creditid'],
	'credits.finalize': ['creditid'],
	'credits.sendByEmail': ['creditid'],
	'advances.get': ['advanceid'],
	'advances.credit': ['advanceid'],
	'banks.get': ['bankid'],
	'banks.update': ['bankid'],
	'banks.getItem': ['bank_itemid'],
	'banks.setItemLocked': ['bank_itemid'],
	'files.getDocument': ['doc_type', 'docid'],
	'files.listAttachments': ['doc_type', 'docid'],
	'files.addAttachment': ['doc_type', 'docid'],
	'files.getAttachment': ['doc_type', 'docid', 'fileid'],
	'analyticAxes.get': ['analyticid'],
	'articles.get': ['articleid'],
	'articles.update': ['articleid'],
	'users.get': ['userid'],
	'users.setEnabled': ['userid'],
	'prospects.get': ['prospectid'],
	'prospects.makeClient': ['prospectid'],
	'saleOrders.get': ['orderid'],
	'saleOrders.replace': ['orderid'],
	'saleOrders.setTemplate': ['orderid'],
	'saleOrders.invoice': ['orderid'],
	'saleOrders.invoiceProgress': ['orderid'],
	'saleOrders.createAdvance': ['orderid'],
	'quotes.get': ['quoteid'],
	'quotes.replace': ['quoteid'],
	'quotes.setTemplate': ['quoteid'],
	'quotes.delete': ['quoteid'],
	'quotes.invoice': ['quoteid'],
	'quotes.invoiceProgress': ['quoteid'],
	'quotes.createAdvance': ['quoteid'],
	'quotes.sendByEmail': ['quoteid'],
	'deliveries.get': ['deliveryid'],
	'deliveries.replace': ['deliveryid'],
	'deliveries.delete': ['deliveryid'],
	'deliveries.invoice': ['deliveryid'],
	'deliveries.sendByEmail': ['deliveryid'],
	'deliveries.setTemplate': ['deliveryid'],
	'accounts.get': ['accountid'],
	'accounts.update': ['accountid'],
	'accounts.delete': ['accountid'],
	'settings.getPaymentType': ['paytypeid'],
	'settings.getUnitCode': ['unitcodeid'],
	'settings.getVatRate': ['vatid'],
	'settings.disableVatRate': ['vatid'],
	'settings.getPaymentTerm': ['paytermid'],
	'events.get': ['eventid'],
	'settings.getDocumentNumbers': ['documentType'],
	'settings.setDocumentNumbers': ['documentType'],
	'documentTemplates.get': ['templateid'],
	'suppliers.get': ['supplierid'],
	'supplierContacts.get': ['contactid'],
	'supplierContacts.update': ['contactid'],
	'supplierContacts.setConsent': ['contactid'],
	'cashRegisters.get': ['cashid'],
	'cashRegisters.listEntries': ['cashid'],
	'cashRegisters.addEntry': ['cashid'],
	'cashRegisters.getEntry': ['cashid', 'entryid'],
	'reminders.sendByEmail': ['recoveryid'],
	'invoices.listElectronicAddresses': ['invoiceid'],
	'invoices.setElectronicAddress': ['invoiceid'],
	'credits.setElectronicAddress': ['creditid'],
	'advances.setElectronicAddress': ['advanceid'],
	'invoices.transmit': ['invoiceid'],
	'credits.transmit': ['creditid'],
	'advances.transmit': ['advanceid'],
	'credits.listElectronicAddresses': ['creditid'],
	'advances.listElectronicAddresses': ['advanceid'],
	'payments.notifyPlatform': ['paymentid'],
};
const LISTS: readonly Id[] = [
	'clients.list',
	'companies.list',
	'settings.listSaleConditions',
	'clientContacts.list',
	'clientAddresses.list',
	'prospectContacts.list',
	'deliveries.list',
	'payments.list',
	'purchaseClassifications.list',
	'purchaseAllocations.list',
	'invoices.list',
	'advances.list',
	'advances.listPayments',
	'credits.list',
	'purchases.list',
	'saleClassifications.list',
	'saleAllocations.list',
	'supplierCredits.list',
	'supplierOrders.list',
	'receipts.list',
	'journals.getTrialBalance',
	'journals.getGeneralLedger',
	'invoices.listPayments',
	'invoices.listBonusPayments',
	'banks.list',
	'banks.listItems',
	'files.listAttachments',
	'analyticAxes.list',
	'articles.list',
	'users.list',
	'prospects.list',
	'saleOrders.list',
	'quotes.list',
	'accounts.list',
	'settings.listPaymentTypes',
	'settings.listUnitCodes',
	'settings.listVatRates',
	'settings.listAvailableVatRates',
	'settings.listPaymentTerms',
	'events.list',
	'documentTemplates.list',
	'suppliers.list',
	'supplierContacts.list',
	'cashRegisters.list',
	'cashRegisters.listEntries',
];
// Changes whose documented reply is a word or a number.
const SCALAR: readonly string[] = [];
// Checked in their own test file.
const UNSENT: readonly string[] = [];
