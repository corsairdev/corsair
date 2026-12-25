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

test.each([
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
