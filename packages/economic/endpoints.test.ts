import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import { economic, economicEndpointSchemas } from './index';
import type { Route } from './transport';

type Id = keyof typeof economicEndpointSchemas;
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
const examples: { id: Id; input?: unknown; output?: unknown }[] = JSON.parse(
	readFileSync(join(__dirname, 'examples.json'), 'utf8'),
);
const options = { key: 'fixture', appSecretToken: 'fixture-app' };
const plugin = economic({ ...options, permissions: { mode: 'open' } });
// The cases name operations as text, so the typed tree is read by name.
const api = createCorsair({ plugins: [plugin] }).economic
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
	expect(url.origin + url.pathname).toBe(`${c.path}`);
	expect([...url.searchParams].sort()).toEqual([...[], ...c.query].sort());
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('error');
	const headers = new Headers(init?.headers);
	for (const [name, value] of Object.entries({
		'X-AgreementGrantToken': 'fixture',
		'X-AppSecretToken': 'fixture-app',
	}))
		expect(headers.get(name)).toBe(value);
	expect(headers.get('Accept')).toBe(c.accept);
	expect(headers.get('Content-Type')).toBe(
		c.encode === 'json' ? 'application/json' : null,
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
		Object.keys(economicEndpointSchemas)
			.filter((id) => !UNSENT.includes(id))
			.sort(),
	);
});

it('accepts every example in the API reference', () => {
	for (const example of examples) {
		const io = 'input' in example ? 'input' : 'output';
		// Read as plain schemas: the union of every operation is too large to infer.
		const schema: z.ZodType = economicEndpointSchemas[example.id][io];
		const parsed = schema.safeParse(example[io]);
		if (!parsed.success)
			throw new Error(
				`${example.id} ${io}: ${JSON.stringify(parsed.error.issues[0])}`,
			);
	}
});

it('refuses an unknown argument and a path that leaves its place', async () => {
	for (const c of wire) {
		await expect(call(c.id, { ...c.args, notAField: 1 })).rejects.toThrow(
			'notAField',
		);
		for (const name of Object.keys(c.args).filter(
			(n) =>
				PATHS[c.id]?.includes(n) &&
				// Any product number fits: its special characters are written as codes.
				!(c.id === 'customers.getLineTemplate' && n === 'productNumber'),
		))
			for (const bad of ['..', '.', 'a/b', 'a\\b', '', 'a\nb'])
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
		for (const body of [
			'',
			' \n',
			'{}',
			'{"id":1}',
			'[]',
			'["done"]',
			'true',
			'"done"',
			'null',
		]) {
			mock.mockResolvedValueOnce(new Response(body));
			await expect(call(c.id, c.args)).resolves.toBeDefined();
		}
		for (const [body, words] of [
			['<html></html>', 'its reply could not be read'],
			['{"id":', 'its reply could not be read'],
			['{"error":"private"}', 'the answer reports an error'],
		] as const) {
			mock.mockResolvedValueOnce(new Response(body));
			const error: Error = await call(c.id, c.args).then(
				() => new Error('no failure'),
				(e) => e,
			);
			expect(error.message).toContain(words);
			expect(error.message).toContain('Check the outcome before retrying.');
			expect(error.message).not.toContain('private');
		}
	}
});

it('says what went wrong without repeating the reply', async () => {
	const c = wire.find((v) => v.risk !== 'read') ?? wire[0]!;
	for (const [status, words] of [
		[401, 'the two tokens'],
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
		keys: { get_api_key: async () => 'stored' },
	});
	expect(JSON.parse(String(stored))).toMatchObject({ key: 'stored' });
	for (const scope of [
		{},
		{ hasExplicitAccount: true },
		{ hasExplicitAccount: false, tenantId: 'other' },
		{ hasExplicitAccount: false, keys: { get_api_key: async () => 'a\nb' } },
	])
		await expect(build(scope)).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});

const PATHS: Partial<Record<Id, readonly string[]>> = {
	'accountingPeriods.get': ['number'],
	'accountingYears.get': ['year'],
	'accountingYears.delete': ['year'],
	'accounts.get': ['number'],
	'accounts.delete': ['number'],
	'keyFigureCodes.get': ['number'],
	'totalIntervals.listOfAccount': ['number'],
	'totalIntervals.get': ['accountNumber', 'fromAccountNumber'],
	'totalIntervals.delete': ['accountNumber', 'fromAccountNumber'],
	'budgetFigures.get': ['number'],
	'budgetFigures.delete': ['number'],
	'customerContacts.get': ['number'],
	'customerContacts.delete': ['number'],
	'customers.get': ['number'],
	'customers.update': ['number'],
	'customers.delete': ['number'],
	'deliveryLocations.get': ['number'],
	'deliveryLocations.delete': ['number'],
	'distributions.get': ['dimensionNumber', 'key'],
	'dimensions.get': ['number'],
	'dimensions.delete': ['number'],
	'dimensionValues.get': ['dimensionNumber', 'key'],
	'attachedDocuments.get': ['number'],
	'attachedDocuments.delete': ['number'],
	'attachedDocuments.download': ['number'],
	'draftEntries.get': ['entryNumber'],
	'draftEntries.delete': ['entryNumber'],
	'draftEntries.deleteAllInJournal': ['journalNumber'],
	'accruals.get': ['journalNumber', 'entryNumber'],
	'journals.book': ['journalNumber'],
	'journals.bookDates': ['journalNumber'],
	'journals.bookEntries': ['journalNumber'],
	'journals.get': ['number'],
	'journals.delete': ['number'],
	'productGroups.getAccrual': ['productGroupNumber'],
	'productGroups.updateAccrual': ['productGroupNumber'],
	'priceGroups.get': ['number'],
	'priceGroups.delete': ['number'],
	'productGroups.get': ['number'],
	'productGroups.delete': ['number'],
	'products.get': ['productNumber'],
	'products.update': ['productNumber'],
	'products.delete': ['productNumber'],
	'productPrices.get': ['productNumber', 'currency'],
	'productPrices.delete': ['productNumber', 'currency'],
	'productPrices.create': ['productNumber'],
	'productPrices.update': ['productNumber'],
	'specialPrices.get': ['priceGroupNumber', 'number'],
	'specialPrices.delete': ['priceGroupNumber', 'number'],
	'specialPrices.list': ['priceGroupNumber'],
	'specialPrices.create': ['priceGroupNumber'],
	'specialPrices.update': ['priceGroupNumber'],
	'specialPrices.count': ['priceGroupNumber'],
	'specialPriceCurrencies.get': ['productSpecialPriceNumber', 'currency'],
	'specialPriceCurrencies.delete': ['productSpecialPriceNumber', 'currency'],
	'specialPriceCurrencies.list': ['productSpecialPriceNumber'],
	'specialPriceCurrencies.create': ['productSpecialPriceNumber'],
	'specialPriceCurrencies.update': ['productSpecialPriceNumber'],
	'specialPriceCurrencies.count': ['productSpecialPriceNumber'],
	'productGroups.getProject': ['productGroupNumber'],
	'productGroups.updateProject': ['productGroupNumber'],
	'productGroupZones.count': ['productGroupNumber'],
	'productGroupZones.get': ['productGroupNumber', 'number'],
	'productGroupZones.delete': ['productGroupNumber', 'number'],
	'productGroupZones.list': ['productGroupNumber'],
	'productGroupZones.create': ['productGroupNumber'],
	'productGroupZones.update': ['productGroupNumber'],
	'activities.get': ['number'],
	'activityGroups.get': ['number'],
	'costTypeGroups.get': ['number'],
	'costTypes.get': ['number'],
	'employeeGroups.get': ['number'],
	'employeeGroups.delete': ['number'],
	'employees.get': ['number'],
	'employees.delete': ['number'],
	'mileagePrices.get': ['number'],
	'mileages.get': ['number'],
	'mileages.delete': ['number'],
	'projectActivities.get': ['number'],
	'projectActivities.delete': ['number'],
	'projectCustomers.get': ['number'],
	'projectEmployeeGroups.get': ['number'],
	'projectEmployeeGroups.delete': ['number'],
	'projectEmployees.get': ['number'],
	'projectEmployees.delete': ['number'],
	'projectGroups.get': ['number'],
	'projects.get': ['number'],
	'projects.delete': ['number'],
	'projectStatuses.get': ['number'],
	'timeEntries.get': ['number'],
	'timeEntries.delete': ['number'],
	'timeEntryPrices.get': ['number'],
	'bookedInvoiceLines.get': ['documentId', 'number'],
	'bookedInvoiceLines.listOfInvoice': ['documentId'],
	'draftInvoiceLines.get': ['documentId', 'number'],
	'draftInvoiceLines.delete': ['documentId', 'number'],
	'draftInvoiceLines.listOfInvoice': ['documentId'],
	'draftInvoiceLines.create': ['documentId'],
	'draftInvoiceLines.update': ['documentId'],
	'draftInvoiceLines.createMany': ['documentId'],
	'draftInvoices.get': ['number'],
	'draftInvoices.update': ['number'],
	'draftInvoices.delete': ['number'],
	'draftInvoices.setSensitiveData': ['draftInvoiceNumber'],
	'orderLines.list': ['documentStatus'],
	'orderLines.count': ['documentStatus'],
	'orderLines.get': ['documentStatus', 'documentId', 'number'],
	'orderLines.listOfOrder': ['documentStatus', 'documentId'],
	'quoteLines.list': ['documentStatus'],
	'quoteLines.count': ['documentStatus'],
	'quoteLines.get': ['documentStatus', 'documentId', 'number'],
	'quoteLines.listOfQuote': ['documentStatus', 'documentId'],
	'subscribers.get': ['number'],
	'subscribers.delete': ['number'],
	'subscriptionLines.get': ['subscriptionNumber', 'number'],
	'subscriptionLines.delete': ['subscriptionNumber', 'number'],
	'subscriptionLines.listOfSubscription': ['subscriptionNumber'],
	'subscriptionLines.create': ['subscriptionNumber'],
	'subscriptionLines.update': ['subscriptionNumber'],
	'subscriptions.get': ['number'],
	'subscriptions.delete': ['number'],
	'supplierContacts.get': ['number'],
	'supplierContacts.delete': ['number'],
	'supplierGroups.get': ['number'],
	'supplierGroups.delete': ['number'],
	'webhooks.get': ['eventType'],
	'webhooks.delete': ['eventType'],
	'accountingYears.listEntries': ['accountingYear'],
	'accountingYears.listTotals': ['accountingYear'],
	'accountingPeriods.listEntries': ['accountingYear', 'accountingYearPeriod'],
	'accountingPeriods.listTotals': ['accountingYear', 'accountingYearPeriod'],
	'accounts.listEntries': ['accountNumber', 'accountingYear'],
	'accounts.getTotals': ['accountNumber', 'accountingYear'],
	'accounts.listPeriodEntries': [
		'accountNumber',
		'accountingYear',
		'accountingYearPeriod',
	],
	'accounts.getPeriodTotals': [
		'accountNumber',
		'accountingYear',
		'accountingYearPeriod',
	],
	'appRoles.get': ['roleNumber'],
	'currencies.get': ['code'],
	'customerGroups.get': ['customerGroupNumber'],
	'customerGroups.update': ['customerGroupNumber'],
	'customerGroups.delete': ['customerGroupNumber'],
	'customerGroups.listCustomers': ['customerGroupNumber'],
	'customers.getInvoiceTemplate': ['customerNumber'],
	'customers.listLineTemplates': ['customerNumber'],
	'customers.getLineTemplate': ['customerNumber', 'productNumber'],
	'customers.listDraftInvoices': ['customerNumber'],
	'customers.listBookedInvoices': ['customerNumber'],
	'departmentalDistributions.getDepartment': ['departmentalDistributionNumber'],
	'departmentalDistributions.getDistribution': [
		'departmentalDistributionNumber',
	],
	'departments.get': ['departmentNumber'],
	'employees.listCustomers': ['employeeId'],
	'draftInvoices.downloadPdf': ['draftInvoiceNumber'],
	'draftInvoices.bookWithNumber': ['bookWithNumber'],
	'bookedInvoices.get': ['bookedInvoiceNumber'],
	'bookedInvoices.downloadPdf': ['bookedInvoiceNumber'],
	'draftInvoices.getBookingTemplate': ['draftInvoiceNumber'],
	'invoiceTotals.getDraftsOfCustomer': ['customerNumber'],
	'invoiceTotals.getDraftsOfCustomerInYear': [
		'customerNumber',
		'accountingYear',
	],
	'invoiceTotals.getDraftsOfCustomerInPeriod': [
		'customerNumber',
		'accountingPeriod',
	],
	'invoiceTotals.getDraftsOfEmployee': ['employeeNumber'],
	'invoiceTotals.getDraftsOfEmployeeInYear': [
		'employeeNumber',
		'accountingYear',
	],
	'invoiceTotals.getDraftsOfEmployeeInPeriod': [
		'employeeNumber',
		'accountingPeriod',
	],
	'bookedInvoices.getSent': ['id'],
	'draftInvoices.downloadAttachment': ['draftInvoiceNumber'],
	'draftInvoices.uploadAttachment': ['draftInvoiceNumber'],
	'draftInvoices.deleteAttachment': ['draftInvoiceNumber'],
	'draftOrders.downloadAttachment': ['orderNumber'],
	'draftOrders.uploadAttachment': ['orderNumber'],
	'draftOrders.deleteAttachment': ['orderNumber'],
	'draftQuotes.downloadAttachment': ['quoteNumber'],
	'draftQuotes.uploadAttachment': ['quoteNumber'],
	'draftQuotes.deleteAttachment': ['quoteNumber'],
	'vouchers.list': ['journalNumber'],
	'vouchers.create': ['journalNumber'],
	'vouchers.get': ['journalNumber', 'accountingYear', 'voucherNumber'],
	'vouchers.getAttachment': [
		'journalNumber',
		'accountingYear',
		'voucherNumber',
	],
	'vouchers.downloadAttachment': [
		'journalNumber',
		'accountingYear',
		'voucherNumber',
	],
	'vouchers.uploadAttachment': [
		'journalNumber',
		'accountingYear',
		'voucherNumber',
	],
	'vouchers.addAttachmentPages': [
		'journalNumber',
		'accountingYear',
		'voucherNumber',
	],
	'vouchers.deleteAttachment': [
		'journalNumber',
		'accountingYear',
		'voucherNumber',
	],
	'layouts.get': ['layoutNumber'],
	'draftOrders.get': ['orderNumber'],
	'draftOrders.update': ['orderNumber'],
	'draftOrders.delete': ['orderNumber'],
	'draftOrders.getInvoiceTemplate': ['orderNumber'],
	'sentOrders.get': ['orderNumber'],
	'sentOrders.delete': ['orderNumber'],
	'archivedOrders.get': ['orderNumber'],
	'draftQuotes.get': ['quoteNumber'],
	'draftQuotes.update': ['quoteNumber'],
	'draftQuotes.delete': ['quoteNumber'],
	'draftQuotes.getInvoiceTemplate': ['quoteNumber'],
	'draftQuotes.getOrderTemplate': ['quoteNumber'],
	'sentQuotes.get': ['quoteNumber'],
	'sentQuotes.delete': ['quoteNumber'],
	'archivedQuotes.get': ['quoteNumber'],
	'paymentTerms.get': ['paymentTermsNumber'],
	'paymentTerms.update': ['paymentTermsNumber'],
	'paymentTerms.delete': ['paymentTermsNumber'],
	'paymentTypes.get': ['paymentTypeNumber'],
	'suppliers.get': ['supplierNumber'],
	'suppliers.update': ['supplierNumber'],
	'suppliers.delete': ['supplierNumber'],
	'units.get': ['unitNumber'],
	'units.update': ['unitNumber'],
	'units.delete': ['unitNumber'],
	'units.listProducts': ['unitNumber'],
	'vatAccounts.get': ['id'],
	'vatTypes.get': ['vatTypeId'],
	'vatTypes.listReportSetups': ['vatTypeId'],
	'vatTypes.getReportSetup': ['vatTypeId', 'vatReportSetupId'],
	'vatZones.get': ['vatZoneNumber'],
};
const LISTS: readonly Id[] = [
	'accountingPeriods.list',
	'accounts.list',
	'keyFigureCodes.list',
	'totalIntervals.list',
	'budgetFigures.list',
	'customerContacts.list',
	'customers.list',
	'deliveryLocations.list',
	'distributions.list',
	'dimensions.list',
	'dimensionValues.list',
	'attachedDocuments.list',
	'draftEntries.list',
	'accruals.list',
	'journals.list',
	'priceGroups.list',
	'productGroups.list',
	'products.list',
	'productPrices.list',
	'specialPrices.list',
	'specialPriceCurrencies.list',
	'productGroupZones.list',
	'activities.list',
	'activityGroups.list',
	'costTypeGroups.list',
	'costTypes.list',
	'employeeGroups.list',
	'employees.list',
	'mileagePrices.list',
	'mileages.list',
	'projectActivities.list',
	'projectCustomers.list',
	'projectEmployeeGroups.list',
	'projectEmployees.list',
	'projectGroups.list',
	'projects.list',
	'projectStatuses.list',
	'timeEntries.list',
	'bookedInvoiceLines.list',
	'draftInvoiceLines.list',
	'draftInvoices.list',
	'orderLines.list',
	'quoteLines.list',
	'subscribers.list',
	'subscriptionLines.list',
	'subscriptions.list',
	'supplierContacts.list',
	'supplierGroups.list',
	'webhooks.list',
	'accountingYears.listTotals',
	'accountingPeriods.listEntries',
	'accountingPeriods.listTotals',
	'accounts.listPeriodEntries',
	'appRoles.list',
	'currencies.list',
	'customerGroups.list',
	'departmentalDistributions.listDepartments',
	'departmentalDistributions.listDistributions',
	'bookedInvoices.listPaid',
	'bookedInvoices.listUnpaid',
	'bookedInvoices.listOverdue',
	'bookedInvoices.listNotDue',
	'bookedInvoices.listSent',
	'layouts.list',
	'draftOrders.list',
	'sentOrders.list',
	'draftQuotes.list',
	'sentQuotes.list',
	'paymentTerms.list',
	'paymentTypes.list',
	'vatAccounts.list',
	'vatTypes.list',
	'vatZones.list',
];
// Checked in their own test file.
const UNSENT: readonly string[] = [];
