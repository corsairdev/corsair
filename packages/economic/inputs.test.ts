import type { z } from 'zod';
import { economicEndpointInputSchemas as inputs } from './index';

const good = (id: keyof typeof inputs, value: object) =>
	// Each operation has a schema of its own; here they are read as plain ones.
	(inputs[id] as z.ZodType).safeParse(value).success;
const draft = { draftInvoice: { draftInvoiceNumber: 4 } };
const hook = {
	eventType: 'INVOICE_BOOKED',
	name: 'a',
	url: 'https://example.com/a',
	contentType: 'application/json',
};
const order = {
	date: '2026-12-01',
	currency: 'DKK',
	layout: { layoutNumber: 1 },
	paymentTerms: { paymentTermsNumber: 1 },
	customer: { customerNumber: 1 },
	recipient: { name: 'Example', vatZone: { vatZoneNumber: 1 } },
};

const account = {
	number: 1010,
	isBarred: false,
	type: 1,
	isBlockedForDirectEntries: false,
	isDepartmentMandatory: false,
	isUnitMandatory: false,
};
const worker = {
	number: 1,
	groupNumber: 1,
	name: 'a',
	canApprove: false,
	canInvoice: false,
	isBarred: false,
};
const project = {
	number: 1,
	name: 'a',
	projectGroupNumber: 1,
	isBarred: false,
	isMainProject: false,
	isMileageInvoiced: false,
};

test.each([
	// Null is a value of its own in these fields.
	['accounts.create', { ...account, isCredit: null }],
	['projectEmployees.create', { ...worker, cutOffDate: null }],
	['projects.create', { ...project, mainProjectNumber: null }],
	['draftInvoices.book', { ...draft, sendBy: 'none' }],
	['draftInvoices.bookWithNumber', { ...draft, bookWithNumber: 7 }],
	['webhooks.create', hook],
	['webhooks.update', { ...hook, customHeaders: [], objectVersion: 'a' }],
	['accountingYears.listEntries', { accountingYear: '2025/2026' }],
	// What a read adds may go back with it.
	[
		'draftOrders.update',
		{
			orderNumber: 1,
			body: {
				...order,
				orderNumber: 1,
				pdf: { download: 'https://a.example' },
				lines: [{ lineNumber: 1, totalNetAmount: 1 }],
			},
		},
	],
	['orderLines.list', { documentStatus: 'sent' }],
] as const)('%s takes %j', (id, value) => {
	expect(good(id, value)).toBe(true);
});

test.each([
	// Who books has to say if the customer gets the invoice.
	['draftInvoices.book', draft],
	['draftInvoices.book', { ...draft, sendBy: 'email' }],
	['draftInvoices.book', { draftInvoice: {}, sendBy: 'none' }],
	[
		'draftInvoices.bookWithNumber',
		{ ...draft, bookWithNumber: 7, sendBy: 'Email' },
	],
	['accounts.create', { ...account, number: null }],
	['accounts.create', { ...account, type: 25 }],
	['webhooks.create', { ...hook, customHeaders: [{ key: 'a', value: null }] }],
	['journals.book', {}],
	['journals.bookEntries', { journalNumber: 1, entryNumbers: [] }],
	['draftEntries.updateMany', { entries: [] }],
	// Leaving the headers out would remove them.
	['webhooks.update', { ...hook, objectVersion: 'a' }],
	['webhooks.create', { ...hook, url: 'example.com' }],
	['webhooks.create', { ...hook, url: 'https://example.com/[set]' }],
	[
		'webhooks.create',
		{ ...hook, customHeaders: Array(6).fill({ key: 'a', value: 'b' }) },
	],
	['customers.update', { number: 1, name: 'a' }],
	['draftOrders.update', { orderNumber: 1, body: {} }],
	['draftOrders.create', { body: { ...order, date: '01-12-2026' } }],
	['accountingYears.listEntries', { accountingYear: '../2026' }],
	['orderLines.list', { documentStatus: 'open' }],
] as const)('%s refuses %j', (id, value) => {
	expect(good(id, value)).toBe(false);
});
