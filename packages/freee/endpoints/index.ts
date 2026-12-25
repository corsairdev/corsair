import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { sendAuthorized } from '../client';
import type { FreeeContext } from '../index';
import { fileMeta, fileSchemas, uploadReceipt } from './files';
import type { Route } from './routes';
import { routes } from './routes';
import {
	freeeEndpointInputSchemas as inputs,
	freeeEndpointOutputSchemas as outputs,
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

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<FreeeContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid freee ' +
					id +
					' input at ' +
					place(inputs[id], input.error.issues[0]) +
					'.',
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
		if (!output.success || empty)
			throw new Error(
				(routes[id].riskLevel === 'read'
					? 'Invalid or empty freee ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'freee accepted ' + id + ', but its reply was unexpected at ') +
					place(outputs[id], output.error?.issues[0]) +
					'.' +
					(routes[id].riskLevel === 'read'
						? ''
						: ' Check the outcome before retrying.'),
			);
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

const account = {
	get: operation('account.get'),
	getCapabilities: operation('account.getCapabilities'),
};
const users = { list: operation('users.list') };
const companies = {
	list: operation('companies.list'),
	get: operation('companies.get'),
};
const taxes = { list: operation('taxes.list') };
const formOptions = { get: operation('formOptions.get') };
const partners = {
	list: operation('partners.list'),
	get: operation('partners.get'),
	create: operation('partners.create'),
	update: operation('partners.update'),
	delete: operation('partners.delete'),
};
const accountItems = {
	list: operation('accountItems.list'),
	get: operation('accountItems.get'),
	create: operation('accountItems.create'),
};
const items = {
	list: operation('items.list'),
	get: operation('items.get'),
	create: operation('items.create'),
	update: operation('items.update'),
	delete: operation('items.delete'),
};
const sections = {
	list: operation('sections.list'),
	get: operation('sections.get'),
	create: operation('sections.create'),
	update: operation('sections.update'),
	delete: operation('sections.delete'),
};
const tags = {
	list: operation('tags.list'),
	get: operation('tags.get'),
	create: operation('tags.create'),
	update: operation('tags.update'),
	delete: operation('tags.delete'),
};
const segmentTags = {
	list: operation('segmentTags.list'),
	create: operation('segmentTags.create'),
};
const deals = {
	list: operation('deals.list'),
	get: operation('deals.get'),
	create: operation('deals.create'),
	update: operation('deals.update'),
	delete: operation('deals.delete'),
};
const dealPayments = {
	create: operation('dealPayments.create'),
	update: operation('dealPayments.update'),
	delete: operation('dealPayments.delete'),
};
const dealChanges = {
	create: operation('dealChanges.create'),
	delete: operation('dealChanges.delete'),
};
const manualJournals = {
	list: operation('manualJournals.list'),
	get: operation('manualJournals.get'),
	create: operation('manualJournals.create'),
	update: operation('manualJournals.update'),
	delete: operation('manualJournals.delete'),
};
const journals = { search: operation('journals.search') };
const transfers = {
	list: operation('transfers.list'),
	get: operation('transfers.get'),
	create: operation('transfers.create'),
	delete: operation('transfers.delete'),
};
const walletables = {
	list: operation('walletables.list'),
	get: operation('walletables.get'),
};
const bankLines = {
	list: operation('bankLines.list'),
	get: operation('bankLines.get'),
	create: operation('bankLines.create'),
	settle: operation('bankLines.settle'),
	createDeal: operation('bankLines.createDeal'),
	bookAsPrivate: operation('bankLines.bookAsPrivate'),
	ignore: operation('bankLines.ignore'),
	reopen: operation('bankLines.reopen'),
	delete: operation('bankLines.delete'),
};
const reports = {
	getBalanceSheet: operation('reports.getBalanceSheet'),
	compareBalanceSheet: operation('reports.compareBalanceSheet'),
	getBalanceSheetByMonth: operation('reports.getBalanceSheetByMonth'),
	getProfitAndLoss: operation('reports.getProfitAndLoss'),
	compareProfitAndLoss: operation('reports.compareProfitAndLoss'),
	getProfitAndLossByMonth: operation('reports.getProfitAndLossByMonth'),
	getProfitAndLossBySection: operation('reports.getProfitAndLossBySection'),
};
const receipts = {
	list: operation('receipts.list'),
	get: operation('receipts.get'),
	download: operation('receipts.download'),
	update: operation('receipts.update'),
	delete: operation('receipts.delete'),
	upload: uploadReceipt,
};
const expenses = {
	list: operation('expenses.list'),
	get: operation('expenses.get'),
	createDraft: operation('expenses.createDraft'),
	delete: operation('expenses.delete'),
	decide: operation('expenses.decide'),
};
const expenseTemplates = { list: operation('expenseTemplates.list') };
const paymentRequests = {
	list: operation('paymentRequests.list'),
	get: operation('paymentRequests.get'),
	decide: operation('paymentRequests.decide'),
};
const approvalRequests = {
	list: operation('approvalRequests.list'),
	get: operation('approvalRequests.get'),
	decide: operation('approvalRequests.decide'),
	listForms: operation('approvalRequests.listForms'),
};
const purchaseRequests = {
	list: operation('purchaseRequests.list'),
	get: operation('purchaseRequests.get'),
	decide: operation('purchaseRequests.decide'),
};
const approvalRoutes = {
	list: operation('approvalRoutes.list'),
	get: operation('approvalRoutes.get'),
};

export const endpoints = {
	account,
	users,
	companies,
	taxes,
	formOptions,
	partners,
	accountItems,
	items,
	sections,
	tags,
	segmentTags,
	deals,
	dealPayments,
	dealChanges,
	manualJournals,
	journals,
	transfers,
	walletables,
	bankLines,
	reports,
	receipts,
	expenses,
	expenseTemplates,
	paymentRequests,
	approvalRequests,
	purchaseRequests,
	approvalRoutes,
};
