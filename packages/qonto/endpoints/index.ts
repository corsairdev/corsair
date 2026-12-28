import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { sendAuthorized } from '../client';
import { unsure } from '../guards';
import type { QontoContext } from '../index';
import {
	attachToTransaction,
	downloadCreditNote,
	downloadIbanCertificate,
	downloadProof,
	fileMeta,
	fileSchemas,
	importInvoices,
	importSupplierInvoices,
	uploadAttachment,
	uploadInvoiceFile,
} from './files';
import type { Route } from './routes';
import { routes } from './routes';
import {
	qontoEndpointInputSchemas as inputs,
	qontoEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// Only names from the schema are shown. A key that someone chose, such as a phone
// number in a list of custom fields, becomes *.
const place = (schema: z.ZodType, issue?: { path: PropertyKey[] }) => {
	const names = JSON.stringify(
		z.toJSONSchema(schema, { io: 'input', unrepresentable: 'any' }),
	);
	return (
		issue?.path
			.map((part) =>
				typeof part === 'number' || names.includes(JSON.stringify(part) + ':')
					? String(part)
					: '*',
			)
			.join('.') || 'request'
	);
};

// What is wrong, in our own words. Values and the messages about them stay out.
const reason = (issue?: z.core.$ZodIssue) => {
	if (issue?.code === 'custom' && issue.message !== 'Invalid input')
		return ' ' + issue.message + '.';
	if (issue?.code !== 'unrecognized_keys') return '';
	const names = issue.keys.filter((name) =>
		/^[A-Za-z][A-Za-z_]{1,40}$/.test(name),
	);
	return names.length
		? ' It does not take ' + names.slice(0, 5).join(', ') + '.'
		: '';
};

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<QontoContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Qonto ' +
					id +
					' input at ' +
					place(inputs[id], input.error.issues[0]) +
					'.' +
					reason(input.error.issues[0]),
			);
		const raw = await sendAuthorized(
			ctx,
			id,
			// Every input schema is an object. The client reads the fields its route names.
			input.data as Record<string, unknown>,
		);
		const route: Route = routes[id];
		const output = outputs[id].safeParse(raw);
		// Fields can be missing from a record, but a read that returns none has failed.
		const empty =
			routes[id].riskLevel === 'read' &&
			!route.mayBeEmpty &&
			raw !== null &&
			typeof raw === 'object' &&
			!Array.isArray(raw) &&
			!Object.keys(raw).length;
		if (!output.success || empty) {
			const where = place(outputs[id], output.error?.issues[0]);
			throw new Error(
				routes[id].riskLevel === 'read'
					? 'Invalid or empty Qonto ' + id + ' response at ' + where + '.'
					: // The change is made by now. Only the reply is not what the reference shows. The
						// last name is enough to find it, and leaves room for what to do.
						'Qonto accepted ' +
							id +
							', odd reply at ' +
							where.split('.').at(-1) +
							'.' +
							unsure(id, route.headers),
			);
		}
		// The schema chosen by this ID checked the value. Indexing by it widened the type.
		return output.data as Output<K>;
	};
}

// Object.keys and Object.fromEntries widen every key to string. Both maps are built
// from the routes themselves, so no operation can be missing or extra.
const ids = Object.keys(routes) as Id[];
const routeMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel } = routes[id];
		return [id, { description, riskLevel }];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
const routeSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpointMeta = { ...routeMeta, ...fileMeta };
export const endpointSchemas = { ...routeSchemas, ...fileSchemas };

const organization = {
	get: operation('organization.get'),
	listMine: operation('organization.listMine'),
	getSubscription: operation('organization.getSubscription'),
};
const memberships = {
	getMine: operation('memberships.getMine'),
	list: operation('memberships.list'),
	invite: operation('memberships.invite'),
};
const teams = {
	list: operation('teams.list'),
	create: operation('teams.create'),
	rename: operation('teams.rename'),
};
const labels = { list: operation('labels.list'), get: operation('labels.get') };
const bankAccounts = {
	list: operation('bankAccounts.list'),
	get: operation('bankAccounts.get'),
	create: operation('bankAccounts.create'),
	rename: operation('bankAccounts.rename'),
	close: operation('bankAccounts.close'),
	downloadIbanCertificate: downloadIbanCertificate,
};
const scaSessions = { get: operation('scaSessions.get') };
const transactions = {
	list: operation('transactions.list'),
	get: operation('transactions.get'),
	listChildren: operation('transactions.listChildren'),
	listAttachments: operation('transactions.listAttachments'),
	removeAttachment: operation('transactions.removeAttachment'),
	removeAllAttachments: operation('transactions.removeAllAttachments'),
	uploadAttachment: attachToTransaction,
};
const attachments = {
	get: operation('attachments.get'),
	upload: uploadAttachment,
};
const statements = {
	list: operation('statements.list'),
	get: operation('statements.get'),
};
const cashFlowCategories = {
	list: operation('cashFlowCategories.list'),
	create: operation('cashFlowCategories.create'),
	createSubcategory: operation('cashFlowCategories.createSubcategory'),
	update: operation('cashFlowCategories.update'),
	delete: operation('cashFlowCategories.delete'),
	assign: operation('cashFlowCategories.assign'),
	unassign: operation('cashFlowCategories.unassign'),
};
const cashFlowScenarios = {
	list: operation('cashFlowScenarios.list'),
	create: operation('cashFlowScenarios.create'),
	update: operation('cashFlowScenarios.update'),
	delete: operation('cashFlowScenarios.delete'),
};
const cashFlowTargets = {
	list: operation('cashFlowTargets.list'),
	set: operation('cashFlowTargets.set'),
	delete: operation('cashFlowTargets.delete'),
};
const payees = {
	verify: operation('payees.verify'),
	verifyMany: operation('payees.verifyMany'),
};
const sepaTransfers = {
	list: operation('sepaTransfers.list'),
	get: operation('sepaTransfers.get'),
	create: operation('sepaTransfers.create'),
	cancel: operation('sepaTransfers.cancel'),
	downloadProof: downloadProof,
};
const recurringTransfers = {
	list: operation('recurringTransfers.list'),
	get: operation('recurringTransfers.get'),
	create: operation('recurringTransfers.create'),
	cancel: operation('recurringTransfers.cancel'),
};
const bulkTransfers = {
	list: operation('bulkTransfers.list'),
	get: operation('bulkTransfers.get'),
	create: operation('bulkTransfers.create'),
};
const internalTransfers = { create: operation('internalTransfers.create') };
const beneficiaries = {
	list: operation('beneficiaries.list'),
	get: operation('beneficiaries.get'),
	create: operation('beneficiaries.create'),
	update: operation('beneficiaries.update'),
	untrust: operation('beneficiaries.untrust'),
	delete: operation('beneficiaries.delete'),
};
const international = {
	getEligibility: operation('international.getEligibility'),
	listCurrencies: operation('international.listCurrencies'),
	listBeneficiaries: operation('international.listBeneficiaries'),
	listTransfers: operation('international.listTransfers'),
	getTransfer: operation('international.getTransfer'),
	createQuote: operation('international.createQuote'),
	getBeneficiaryRequirements: operation(
		'international.getBeneficiaryRequirements',
	),
	createBeneficiary: operation('international.createBeneficiary'),
	updateBeneficiary: operation('international.updateBeneficiary'),
	deleteBeneficiary: operation('international.deleteBeneficiary'),
	getTransferRequirements: operation('international.getTransferRequirements'),
	createTransfer: operation('international.createTransfer'),
};
const requests = {
	list: operation('requests.list'),
	decline: operation('requests.decline'),
	createTransfer: operation('requests.createTransfer'),
	createTransfers: operation('requests.createTransfers'),
	createFlashCard: operation('requests.createFlashCard'),
	createVirtualCard: operation('requests.createVirtualCard'),
};
const cards = {
	list: operation('cards.list'),
	listAppearances: operation('cards.listAppearances'),
	create: operation('cards.create'),
	createMany: operation('cards.createMany'),
	lock: operation('cards.lock'),
	unlock: operation('cards.unlock'),
	discard: operation('cards.discard'),
	reportLost: operation('cards.reportLost'),
	reportStolen: operation('cards.reportStolen'),
	rename: operation('cards.rename'),
	updateLimits: operation('cards.updateLimits'),
	updateOptions: operation('cards.updateOptions'),
	updateRestrictions: operation('cards.updateRestrictions'),
};
const paymentLinks = {
	list: operation('paymentLinks.list'),
	get: operation('paymentLinks.get'),
	listPayments: operation('paymentLinks.listPayments'),
	listMethods: operation('paymentLinks.listMethods'),
	getStatus: operation('paymentLinks.getStatus'),
	create: operation('paymentLinks.create'),
	deactivate: operation('paymentLinks.deactivate'),
};
const terminals = {
	list: operation('terminals.list'),
	getPayment: operation('terminals.getPayment'),
	createPayment: operation('terminals.createPayment'),
};
const directDebitMandates = {
	list: operation('directDebitMandates.list'),
	get: operation('directDebitMandates.get'),
	revealSignUrl: operation('directDebitMandates.revealSignUrl'),
	create: operation('directDebitMandates.create'),
	cancel: operation('directDebitMandates.cancel'),
};
const directDebitSubscriptions = {
	list: operation('directDebitSubscriptions.list'),
	get: operation('directDebitSubscriptions.get'),
	create: operation('directDebitSubscriptions.create'),
	cancel: operation('directDebitSubscriptions.cancel'),
};
const directDebitCollections = {
	list: operation('directDebitCollections.list'),
	get: operation('directDebitCollections.get'),
};
const clients = {
	list: operation('clients.list'),
	get: operation('clients.get'),
	create: operation('clients.create'),
	update: operation('clients.update'),
	delete: operation('clients.delete'),
};
const products = {
	list: operation('products.list'),
	get: operation('products.get'),
	create: operation('products.create'),
	delete: operation('products.delete'),
};
const clientInvoices = {
	list: operation('clientInvoices.list'),
	get: operation('clientInvoices.get'),
	revealUrl: operation('clientInvoices.revealUrl'),
	createDraft: operation('clientInvoices.createDraft'),
	issue: operation('clientInvoices.issue'),
	updateDraft: operation('clientInvoices.updateDraft'),
	finalize: operation('clientInvoices.finalize'),
	cancel: operation('clientInvoices.cancel'),
	markAsPaid: operation('clientInvoices.markAsPaid'),
	unmarkAsPaid: operation('clientInvoices.unmarkAsPaid'),
	delete: operation('clientInvoices.delete'),
	send: operation('clientInvoices.send'),
	sendByEinvoice: operation('clientInvoices.sendByEinvoice'),
	getUpload: operation('clientInvoices.getUpload'),
	uploadFile: uploadInvoiceFile,
	importFiles: importInvoices,
};
const eInvoicing = { getSettings: operation('eInvoicing.getSettings') };
const invoicingSettings = {
	get: operation('invoicingSettings.get'),
	update: operation('invoicingSettings.update'),
};
const creditNotes = {
	list: operation('creditNotes.list'),
	get: operation('creditNotes.get'),
	create: operation('creditNotes.create'),
	send: operation('creditNotes.send'),
	download: downloadCreditNote,
};
const quotes = {
	list: operation('quotes.list'),
	get: operation('quotes.get'),
	revealUrl: operation('quotes.revealUrl'),
	create: operation('quotes.create'),
	update: operation('quotes.update'),
	delete: operation('quotes.delete'),
	send: operation('quotes.send'),
};
const recurringInvoices = {
	list: operation('recurringInvoices.list'),
	get: operation('recurringInvoices.get'),
	create: operation('recurringInvoices.create'),
	validate: operation('recurringInvoices.validate'),
	replace: operation('recurringInvoices.replace'),
	suspend: operation('recurringInvoices.suspend'),
	reactivate: operation('recurringInvoices.reactivate'),
	cancel: operation('recurringInvoices.cancel'),
};
const reminders = {
	list: operation('reminders.list'),
	get: operation('reminders.get'),
	set: operation('reminders.set'),
	replace: operation('reminders.replace'),
	delete: operation('reminders.delete'),
};
const supplierInvoices = {
	list: operation('supplierInvoices.list'),
	get: operation('supplierInvoices.get'),
	markAsPaid: operation('supplierInvoices.markAsPaid'),
	unmarkAsPaid: operation('supplierInvoices.unmarkAsPaid'),
	reject: operation('supplierInvoices.reject'),
	importFiles: importSupplierInvoices,
};
const suppliers = {
	search: operation('suppliers.search'),
	get: operation('suppliers.get'),
	create: operation('suppliers.create'),
	replace: operation('suppliers.replace'),
};
const webhookSubscriptions = {
	list: operation('webhookSubscriptions.list'),
	get: operation('webhookSubscriptions.get'),
	create: operation('webhookSubscriptions.create'),
	replace: operation('webhookSubscriptions.replace'),
	delete: operation('webhookSubscriptions.delete'),
};

export const endpoints = {
	organization,
	memberships,
	teams,
	labels,
	bankAccounts,
	scaSessions,
	transactions,
	attachments,
	statements,
	cashFlowCategories,
	cashFlowScenarios,
	cashFlowTargets,
	payees,
	sepaTransfers,
	recurringTransfers,
	bulkTransfers,
	internalTransfers,
	beneficiaries,
	international,
	requests,
	cards,
	paymentLinks,
	terminals,
	directDebitMandates,
	directDebitSubscriptions,
	directDebitCollections,
	clients,
	products,
	clientInvoices,
	eInvoicing,
	invoicingSettings,
	creditNotes,
	quotes,
	recurringInvoices,
	reminders,
	supplierInvoices,
	suppliers,
	webhookSubscriptions,
};
