import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { sendAuthorized } from '../client';
import type { ImpactContext } from '../index';
import type { Route } from './routes';
import { routes } from './routes';
import {
	impactEndpointInputSchemas as inputs,
	impactEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// Only names from the schema are shown. A key that someone chose, such as a phone
// number in a list of custom fields, becomes *.
const isOurs = (schema: z.ZodType) => {
	const names = JSON.stringify(
		z.toJSONSchema(schema, { io: 'input', unrepresentable: 'any' }),
	);
	return (name: PropertyKey) => names.includes(JSON.stringify(name) + ':');
};
const place = (schema: z.ZodType, issue?: { path: PropertyKey[] }) => {
	const ours = isOurs(schema);
	return (
		issue?.path
			.map((part) =>
				typeof part === 'number' || ours(part) ? String(part) : '*',
			)
			.join('.') || 'request'
	);
};

// What is wrong, in our own words. Values and the messages about them stay out, and so
// does a name the schema doesn't have: it can be a customer's.
const reason = (schema: z.ZodType, issue?: z.core.$ZodIssue) => {
	if (issue?.code === 'custom' && issue.message !== 'Invalid input')
		return ' ' + issue.message + '.';
	if (issue?.code !== 'unrecognized_keys') return '';
	const names = issue.keys.filter(isOurs(schema)).slice(0, 5);
	return names.length
		? ' It does not take ' + names.join(', ') + ' here.'
		: ' It has a field that this does not know.';
};

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<ImpactContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid impact.com ' +
					id +
					' input at ' +
					place(inputs[id], input.error.issues[0]) +
					'.' +
					reason(inputs[id], input.error.issues[0]),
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
					? 'Invalid or empty impact.com ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'impact.com accepted ' +
						id +
						', but its reply was unexpected at ') +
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
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel } = routes[id];
		return [id, { description, riskLevel }];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

const brandAccount = {
	get: operation('brandAccount.get'),
	update: operation('brandAccount.update'),
	listLegalEntities: operation('brandAccount.listLegalEntities'),
	getLegalEntity: operation('brandAccount.getLegalEntity'),
};
const brandPrograms = {
	list: operation('brandPrograms.list'),
	get: operation('brandPrograms.get'),
	listUnsubscribed: operation('brandPrograms.listUnsubscribed'),
	unsubscribeContact: operation('brandPrograms.unsubscribeContact'),
	listRoutingRules: operation('brandPrograms.listRoutingRules'),
	getRoutingRule: operation('brandPrograms.getRoutingRule'),
};
const brandPartners = {
	list: operation('brandPartners.list'),
	get: operation('brandPartners.get'),
	create: operation('brandPartners.create'),
	updateValues: operation('brandPartners.updateValues'),
};
const brandGroups = {
	list: operation('brandGroups.list'),
	get: operation('brandGroups.get'),
	create: operation('brandGroups.create'),
	update: operation('brandGroups.update'),
	delete: operation('brandGroups.delete'),
};
const brandContracts = {
	list: operation('brandContracts.list'),
	get: operation('brandContracts.get'),
	accept: operation('brandContracts.accept'),
	decline: operation('brandContracts.decline'),
};
const brandContacts = {
	list: operation('brandContacts.list'),
	get: operation('brandContacts.get'),
	create: operation('brandContacts.create'),
	update: operation('brandContacts.update'),
	delete: operation('brandContacts.delete'),
};
const brandNotes = {
	list: operation('brandNotes.list'),
	get: operation('brandNotes.get'),
	create: operation('brandNotes.create'),
	update: operation('brandNotes.update'),
	delete: operation('brandNotes.delete'),
};
const brandActions = {
	list: operation('brandActions.list'),
	get: operation('brandActions.get'),
	listItems: operation('brandActions.listItems'),
	getItem: operation('brandActions.getItem'),
	listUpdates: operation('brandActions.listUpdates'),
	getUpdate: operation('brandActions.getUpdate'),
	update: operation('brandActions.update'),
	reverse: operation('brandActions.reverse'),
};
const brandConversions = { submit: operation('brandConversions.submit') };
const brandInquiries = {
	list: operation('brandInquiries.list'),
	get: operation('brandInquiries.get'),
};
const brandSubmissions = {
	list: operation('brandSubmissions.list'),
	get: operation('brandSubmissions.get'),
	listFiles: operation('brandSubmissions.listFiles'),
	getFile: operation('brandSubmissions.getFile'),
	listFileErrors: operation('brandSubmissions.listFileErrors'),
};
const brandAds = {
	list: operation('brandAds.list'),
	get: operation('brandAds.get'),
	create: operation('brandAds.create'),
	update: operation('brandAds.update'),
};
const brandDeals = {
	list: operation('brandDeals.list'),
	get: operation('brandDeals.get'),
	create: operation('brandDeals.create'),
	update: operation('brandDeals.update'),
	delete: operation('brandDeals.delete'),
};
const brandPromoCodes = {
	list: operation('brandPromoCodes.list'),
	get: operation('brandPromoCodes.get'),
	create: operation('brandPromoCodes.create'),
	expire: operation('brandPromoCodes.expire'),
};
const brandCodeRequests = {
	list: operation('brandCodeRequests.list'),
	get: operation('brandCodeRequests.get'),
	approve: operation('brandCodeRequests.approve'),
	reject: operation('brandCodeRequests.reject'),
};
const brandTrackingLinks = { create: operation('brandTrackingLinks.create') };
const brandClicks = {
	get: operation('brandClicks.get'),
	export: operation('brandClicks.export'),
};
const brandInvoices = {
	list: operation('brandInvoices.list'),
	get: operation('brandInvoices.get'),
	download: operation('brandInvoices.download'),
};
const brandCatalogs = {
	list: operation('brandCatalogs.list'),
	get: operation('brandCatalogs.get'),
	upload: operation('brandCatalogs.upload'),
	setPull: operation('brandCatalogs.setPull'),
};
const brandCatalogItems = {
	list: operation('brandCatalogItems.list'),
	get: operation('brandCatalogItems.get'),
	create: operation('brandCatalogItems.create'),
	update: operation('brandCatalogItems.update'),
	updateMany: operation('brandCatalogItems.updateMany'),
	delete: operation('brandCatalogItems.delete'),
};
const brandExceptionLists = {
	list: operation('brandExceptionLists.list'),
	get: operation('brandExceptionLists.get'),
	create: operation('brandExceptionLists.create'),
	update: operation('brandExceptionLists.update'),
	listItems: operation('brandExceptionLists.listItems'),
	getItem: operation('brandExceptionLists.getItem'),
	addItem: operation('brandExceptionLists.addItem'),
	deleteItem: operation('brandExceptionLists.deleteItem'),
	deleteAllItems: operation('brandExceptionLists.deleteAllItems'),
	replaceItems: operation('brandExceptionLists.replaceItems'),
};
const brandGeneralLists = {
	list: operation('brandGeneralLists.list'),
	get: operation('brandGeneralLists.get'),
	create: operation('brandGeneralLists.create'),
	update: operation('brandGeneralLists.update'),
	listItems: operation('brandGeneralLists.listItems'),
	getItem: operation('brandGeneralLists.getItem'),
	addItem: operation('brandGeneralLists.addItem'),
	deleteItem: operation('brandGeneralLists.deleteItem'),
	deleteAllItems: operation('brandGeneralLists.deleteAllItems'),
	replaceItems: operation('brandGeneralLists.replaceItems'),
};
const brandCodeLists = {
	get: operation('brandCodeLists.get'),
	create: operation('brandCodeLists.create'),
	update: operation('brandCodeLists.update'),
	listItems: operation('brandCodeLists.listItems'),
	getItem: operation('brandCodeLists.getItem'),
	addItem: operation('brandCodeLists.addItem'),
	deleteItem: operation('brandCodeLists.deleteItem'),
	deleteAllItems: operation('brandCodeLists.deleteAllItems'),
};
const brandSurveys = {
	list: operation('brandSurveys.list'),
	get: operation('brandSurveys.get'),
	create: operation('brandSurveys.create'),
	update: operation('brandSurveys.update'),
	delete: operation('brandSurveys.delete'),
	listResponses: operation('brandSurveys.listResponses'),
	setCover: operation('brandSurveys.setCover'),
};
const brandCustomFields = {
	list: operation('brandCustomFields.list'),
	get: operation('brandCustomFields.get'),
	create: operation('brandCustomFields.create'),
	update: operation('brandCustomFields.update'),
	delete: operation('brandCustomFields.delete'),
};
const partnerPrograms = {
	list: operation('partnerPrograms.list'),
	get: operation('partnerPrograms.get'),
	getLogo: operation('partnerPrograms.getLogo'),
	listStores: operation('partnerPrograms.listStores'),
	getStore: operation('partnerPrograms.getStore'),
	listStoreItems: operation('partnerPrograms.listStoreItems'),
};
const partnerContracts = {
	list: operation('partnerContracts.list'),
	get: operation('partnerContracts.get'),
};
const partnerActions = {
	list: operation('partnerActions.list'),
	get: operation('partnerActions.get'),
	listItems: operation('partnerActions.listItems'),
	getItem: operation('partnerActions.getItem'),
	listUpdates: operation('partnerActions.listUpdates'),
	getUpdate: operation('partnerActions.getUpdate'),
};
const partnerInquiries = {
	list: operation('partnerInquiries.list'),
	get: operation('partnerInquiries.get'),
};
const partnerConversions = { submit: operation('partnerConversions.submit') };
const partnerDeals = {
	list: operation('partnerDeals.list'),
	get: operation('partnerDeals.get'),
};
const partnerPromoCodes = {
	list: operation('partnerPromoCodes.list'),
	get: operation('partnerPromoCodes.get'),
};
const partnerPromotions = {
	list: operation('partnerPromotions.list'),
	get: operation('partnerPromotions.get'),
};
const partnerTrackingLinks = {
	create: operation('partnerTrackingLinks.create'),
};
const partnerCatalogs = {
	list: operation('partnerCatalogs.list'),
	get: operation('partnerCatalogs.get'),
	listItems: operation('partnerCatalogs.listItems'),
	getItem: operation('partnerCatalogs.getItem'),
	searchItems: operation('partnerCatalogs.searchItems'),
};
const partnerMarketplace = { search: operation('partnerMarketplace.search') };
const partnerClicks = {
	get: operation('partnerClicks.get'),
	export: operation('partnerClicks.export'),
};
const partnerExceptionLists = {
	get: operation('partnerExceptionLists.get'),
	listItems: operation('partnerExceptionLists.listItems'),
	getCodeList: operation('partnerExceptionLists.getCodeList'),
	listCodeItems: operation('partnerExceptionLists.listCodeItems'),
};
const partnerInvoices = {
	list: operation('partnerInvoices.list'),
	get: operation('partnerInvoices.get'),
	download: operation('partnerInvoices.download'),
};
const partnerTasks = {
	list: operation('partnerTasks.list'),
	get: operation('partnerTasks.get'),
};
const partnerPayouts = {
	getSettings: operation('partnerPayouts.getSettings'),
	getRequiredFields: operation('partnerPayouts.getRequiredFields'),
	setSchedule: operation('partnerPayouts.setSchedule'),
};
const partnerTaxDocuments = {
	getLatest: operation('partnerTaxDocuments.getLatest'),
	list: operation('partnerTaxDocuments.list'),
	get: operation('partnerTaxDocuments.get'),
};
const agencyAccount = {
	get: operation('agencyAccount.get'),
	update: operation('agencyAccount.update'),
};
const agencyBrands = {
	list: operation('agencyBrands.list'),
	get: operation('agencyBrands.get'),
};
const agencyCompliance = {
	submit: operation('agencyCompliance.submit'),
	getStatus: operation('agencyCompliance.getStatus'),
	getResults: operation('agencyCompliance.getResults'),
};
const jobs = {
	list: operation('jobs.list'),
	get: operation('jobs.get'),
	download: operation('jobs.download'),
	rerun: operation('jobs.rerun'),
};
const reports = {
	list: operation('reports.list'),
	describe: operation('reports.describe'),
	run: operation('reports.run'),
	export: operation('reports.export'),
};

export const endpoints = {
	brandAccount,
	brandPrograms,
	brandPartners,
	brandGroups,
	brandContracts,
	brandContacts,
	brandNotes,
	brandActions,
	brandConversions,
	brandInquiries,
	brandSubmissions,
	brandAds,
	brandDeals,
	brandPromoCodes,
	brandCodeRequests,
	brandTrackingLinks,
	brandClicks,
	brandInvoices,
	brandCatalogs,
	brandCatalogItems,
	brandExceptionLists,
	brandGeneralLists,
	brandCodeLists,
	brandSurveys,
	brandCustomFields,
	partnerPrograms,
	partnerContracts,
	partnerActions,
	partnerInquiries,
	partnerConversions,
	partnerDeals,
	partnerPromoCodes,
	partnerPromotions,
	partnerTrackingLinks,
	partnerCatalogs,
	partnerMarketplace,
	partnerClicks,
	partnerExceptionLists,
	partnerInvoices,
	partnerTasks,
	partnerPayouts,
	partnerTaxDocuments,
	agencyAccount,
	agencyBrands,
	agencyCompliance,
	jobs,
	reports,
};
