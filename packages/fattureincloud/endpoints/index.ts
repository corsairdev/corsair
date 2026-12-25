import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { sendAuthorized } from '../client';
import type { FattureincloudContext } from '../index';
import { fileMeta, fileSchemas, getXml, uploads } from './files';
import { routes } from './routes';
import {
	fattureincloudEndpointInputSchemas as inputs,
	fattureincloudEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

const place = (issue?: { path: PropertyKey[] }) =>
	issue?.path.map(String).join('.') || 'request';

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<FattureincloudContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Fatture in Cloud ' +
					id +
					' input at ' +
					place(input.error.issues[0]) +
					'.',
			);
		const raw = await sendAuthorized(
			ctx,
			id,
			// Every input schema is an object. The client reads the fields its route names.
			input.data as Record<string, unknown>,
		);
		const output = outputs[id].safeParse(raw);
		// Fields can be missing from a record, but a read that returns none has failed.
		const empty =
			routes[id].riskLevel === 'read' &&
			raw !== null &&
			typeof raw === 'object' &&
			!Array.isArray(raw) &&
			!Object.keys(raw).length;
		if (!output.success || empty)
			throw new Error(
				(routes[id].riskLevel === 'read'
					? 'Invalid or empty Fatture in Cloud ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'Fatture in Cloud accepted ' +
						id +
						', but its reply was unexpected at ') +
					place(output.error?.issues[0]) +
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

export const endpoints = {
	user: {
		get: operation('user.get'),
		listCompanies: operation('user.listCompanies'),
	},
	company: {
		get: operation('company.get'),
		getPlanUsage: operation('company.getPlanUsage'),
		getTaxProfile: operation('company.getTaxProfile'),
	},
	clients: {
		list: operation('clients.list'),
		get: operation('clients.get'),
		create: operation('clients.create'),
		update: operation('clients.update'),
		delete: operation('clients.delete'),
		getCreateInfo: operation('clients.getCreateInfo'),
	},
	suppliers: {
		list: operation('suppliers.list'),
		get: operation('suppliers.get'),
		create: operation('suppliers.create'),
		update: operation('suppliers.update'),
		delete: operation('suppliers.delete'),
	},
	products: {
		list: operation('products.list'),
		get: operation('products.get'),
		create: operation('products.create'),
		update: operation('products.update'),
		delete: operation('products.delete'),
	},
	issuedDocuments: {
		list: operation('issuedDocuments.list'),
		get: operation('issuedDocuments.get'),
		create: operation('issuedDocuments.create'),
		transform: operation('issuedDocuments.transform'),
		update: operation('issuedDocuments.update'),
		delete: operation('issuedDocuments.delete'),
		previewTotals: operation('issuedDocuments.previewTotals'),
		previewUpdatedTotals: operation('issuedDocuments.previewUpdatedTotals'),
		deleteAttachment: operation('issuedDocuments.deleteAttachment'),
		getCreateInfo: operation('issuedDocuments.getCreateInfo'),
		previewTransform: operation('issuedDocuments.previewTransform'),
		previewJoin: operation('issuedDocuments.previewJoin'),
		getEmail: operation('issuedDocuments.getEmail'),
		sendEmail: operation('issuedDocuments.sendEmail'),
		uploadAttachment: uploads['issuedDocuments.uploadAttachment'],
	},
	eInvoices: {
		send: operation('eInvoices.send'),
		verifyXml: operation('eInvoices.verifyXml'),
		getRejectionReason: operation('eInvoices.getRejectionReason'),
		getXml: getXml,
	},
	receivedDocuments: {
		list: operation('receivedDocuments.list'),
		get: operation('receivedDocuments.get'),
		create: operation('receivedDocuments.create'),
		update: operation('receivedDocuments.update'),
		delete: operation('receivedDocuments.delete'),
		listPending: operation('receivedDocuments.listPending'),
		getPending: operation('receivedDocuments.getPending'),
		previewTotals: operation('receivedDocuments.previewTotals'),
		previewUpdatedTotals: operation('receivedDocuments.previewUpdatedTotals'),
		deleteAttachment: operation('receivedDocuments.deleteAttachment'),
		getCreateInfo: operation('receivedDocuments.getCreateInfo'),
		uploadAttachment: uploads['receivedDocuments.uploadAttachment'],
	},
	receipts: {
		list: operation('receipts.list'),
		get: operation('receipts.get'),
		create: operation('receipts.create'),
		update: operation('receipts.update'),
		delete: operation('receipts.delete'),
		getCreateInfo: operation('receipts.getCreateInfo'),
		getMonthlyTotals: operation('receipts.getMonthlyTotals'),
	},
	f24: {
		list: operation('f24.list'),
		get: operation('f24.get'),
		create: operation('f24.create'),
		update: operation('f24.update'),
		delete: operation('f24.delete'),
		deleteAttachment: operation('f24.deleteAttachment'),
		uploadAttachment: uploads['f24.uploadAttachment'],
	},
	archive: {
		list: operation('archive.list'),
		get: operation('archive.get'),
		create: operation('archive.create'),
		update: operation('archive.update'),
		delete: operation('archive.delete'),
		uploadAttachment: uploads['archive.uploadAttachment'],
	},
	cashbook: {
		list: operation('cashbook.list'),
		get: operation('cashbook.get'),
		create: operation('cashbook.create'),
		update: operation('cashbook.update'),
		delete: operation('cashbook.delete'),
	},
	info: {
		listCountries: operation('info.listCountries'),
		listDetailedCountries: operation('info.listDetailedCountries'),
		listCities: operation('info.listCities'),
		listLanguages: operation('info.listLanguages'),
		listDefaultTemplates: operation('info.listDefaultTemplates'),
		listCurrencies: operation('info.listCurrencies'),
		listMeasures: operation('info.listMeasures'),
		listDeliveryNoteReasons: operation('info.listDeliveryNoteReasons'),
		listRevenueCenters: operation('info.listRevenueCenters'),
		listCostCenters: operation('info.listCostCenters'),
		listProductCategories: operation('info.listProductCategories'),
		listExpenseCategories: operation('info.listExpenseCategories'),
		listArchiveCategories: operation('info.listArchiveCategories'),
	},
	paymentMethods: {
		list: operation('paymentMethods.list'),
		get: operation('paymentMethods.get'),
		create: operation('paymentMethods.create'),
		update: operation('paymentMethods.update'),
		delete: operation('paymentMethods.delete'),
	},
	paymentAccounts: {
		list: operation('paymentAccounts.list'),
		get: operation('paymentAccounts.get'),
		create: operation('paymentAccounts.create'),
		update: operation('paymentAccounts.update'),
		delete: operation('paymentAccounts.delete'),
	},
	vatTypes: {
		list: operation('vatTypes.list'),
		get: operation('vatTypes.get'),
		create: operation('vatTypes.create'),
		update: operation('vatTypes.update'),
		delete: operation('vatTypes.delete'),
	},
	templates: {
		list: operation('templates.list'),
		get: operation('templates.get'),
	},
	emails: { list: operation('emails.list') },
	priceLists: {
		list: operation('priceLists.list'),
		listItems: operation('priceLists.listItems'),
	},
	subscriptions: {
		list: operation('subscriptions.list'),
		get: operation('subscriptions.get'),
		create: operation('subscriptions.create'),
		update: operation('subscriptions.update'),
		delete: operation('subscriptions.delete'),
		verify: operation('subscriptions.verify'),
	},
	bin: {
		listIssuedDocuments: operation('bin.listIssuedDocuments'),
		getIssuedDocument: operation('bin.getIssuedDocument'),
		deleteIssuedDocument: operation('bin.deleteIssuedDocument'),
		recoverIssuedDocument: operation('bin.recoverIssuedDocument'),
		listReceivedDocuments: operation('bin.listReceivedDocuments'),
		getReceivedDocument: operation('bin.getReceivedDocument'),
		deleteReceivedDocument: operation('bin.deleteReceivedDocument'),
		recoverReceivedDocument: operation('bin.recoverReceivedDocument'),
	},
};
