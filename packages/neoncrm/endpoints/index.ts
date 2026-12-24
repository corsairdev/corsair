import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { NeonCRMContext } from '../index';
import { routes } from './routes';
import {
	neoncrmEndpointInputSchemas as inputs,
	neoncrmEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// Neon mixes options that email, text or write to a person into ordinary
// request bodies, nested items included. Only approved operations may use them.
export function messages(value: unknown): boolean {
	if (!value || typeof value !== 'object') return false;
	return Object.entries(value).some(([name, item]) =>
		/^send[A-Z]\w*(?:Email|Letter|OptIn)$/.test(name)
			? item != null && item !== false && item !== 'false'
			: messages(item),
	);
}

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<NeonCRMContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid NeonCRM ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
		if (riskLevel !== 'destructive' && messages(input.data))
			throw new Error(
				'NeonCRM ' +
					id +
					' can\u2019t email, text or write to a person. Remove the send options, or use an operation whose description says it can.',
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty NeonCRM ' +
					id +
					' response.' +
					(riskLevel === 'read' ? '' : ' Check the outcome before retrying.'),
			);
		// The schema selected by this ID validated the result, but indexing widened the union.
		return output.data as Output<K>;
	};
}

// Project the same ID into the public schema and metadata maps.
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

export const endpoints = {
	accounts: {
		list: operation('accounts.list'),
		create: operation('accounts.create'),
		link: operation('accounts.link'),
		search: operation('accounts.search'),
		outputFields: operation('accounts.outputFields'),
		searchFields: operation('accounts.searchFields'),
		unlink: operation('accounts.unlink'),
		get: operation('accounts.get'),
		update: operation('accounts.update'),
		getContacts: operation('accounts.getContacts'),
		createContact: operation('accounts.createContact'),
		getContact: operation('accounts.getContact'),
		patchContact: operation('accounts.patchContact'),
		getDonations: operation('accounts.getDonations'),
		getEventRegistrations: operation('accounts.getEventRegistrations'),
		listMembership: operation('accounts.listMembership'),
		listOrder: operation('accounts.listOrder'),
		getPledges: operation('accounts.getPledges'),
		deleteContact: operation('accounts.deleteContact'),
		createWithEmail: operation('accounts.createWithEmail'),
	},
	windfall: {
		deleteWindfallAll: operation('windfall.deleteWindfallAll'),
		getWindfall: operation('windfall.getWindfall'),
		create: operation('windfall.create'),
		delete: operation('windfall.delete'),
	},
	activities: {
		create: operation('activities.create'),
		search: operation('activities.search'),
		outputFields: operation('activities.outputFields'),
		searchFields: operation('activities.searchFields'),
		get: operation('activities.get'),
		update: operation('activities.update'),
		delete: operation('activities.delete'),
	},
	addresses: {
		create: operation('addresses.create'),
		get: operation('addresses.get'),
		update: operation('addresses.update'),
		delete: operation('addresses.delete'),
		updateAddresses: operation('addresses.updateAddresses'),
	},
	campaigns: {
		listCampaigns: operation('campaigns.listCampaigns'),
		createCampaign: operation('campaigns.createCampaign'),
		getCampaign: operation('campaigns.getCampaign'),
		delete: operation('campaigns.delete'),
		update: operation('campaigns.update'),
		getPeer2PeerFundraiser: operation('campaigns.getPeer2PeerFundraiser'),
		addFundraiserToCampaign: operation('campaigns.addFundraiserToCampaign'),
		createActive: operation('campaigns.createActive'),
	},
	craReceipt: { list: operation('craReceipt.list') },
	customFields: {
		listCustomFields: operation('customFields.listCustomFields'),
		create: operation('customFields.create'),
		moveToGroup: operation('customFields.moveToGroup'),
		list: operation('customFields.list'),
		createGroups: operation('customFields.createGroups'),
		get: operation('customFields.get'),
		updateCustomFields: operation('customFields.updateCustomFields'),
		removeCustomFields: operation('customFields.removeCustomFields'),
		deleteGroup: operation('customFields.deleteGroup'),
		updateGroup: operation('customFields.updateGroup'),
	},
	donations: {
		create: operation('donations.create'),
		search: operation('donations.search'),
		outputFields: operation('donations.outputFields'),
		searchFields: operation('donations.searchFields'),
		addPayment: operation('donations.addPayment'),
		get: operation('donations.get'),
		delete: operation('donations.delete'),
		update: operation('donations.update'),
	},
	eventRegistrations: {
		createEventRegistration: operation(
			'eventRegistrations.createEventRegistration',
		),
		calculateEventRegistration: operation(
			'eventRegistrations.calculateEventRegistration',
		),
		get: operation('eventRegistrations.get'),
		delete: operation('eventRegistrations.delete'),
		update: operation('eventRegistrations.update'),
		addPayment: operation('eventRegistrations.addPayment'),
	},
	grants: {
		create: operation('grants.create'),
		search: operation('grants.search'),
		get: operation('grants.get'),
		delete: operation('grants.delete'),
		update: operation('grants.update'),
		searchFields: operation('grants.searchFields'),
		outputFields: operation('grants.outputFields'),
	},
	events: {
		list: operation('events.list'),
		create: operation('events.create'),
		listCategories: operation('events.listCategories'),
		createCategory: operation('events.createCategory'),
		deleteCategory: operation('events.deleteCategory'),
		updateCategory: operation('events.updateCategory'),
		search: operation('events.search'),
		outputFields: operation('events.outputFields'),
		searchFields: operation('events.searchFields'),
		listTaxZones: operation('events.listTaxZones'),
		getTaxZone: operation('events.getTaxZone'),
		get: operation('events.get'),
		delete: operation('events.delete'),
		update: operation('events.update'),
		getEventAttendees: operation('events.getEventAttendees'),
		getEventRegistrations: operation('events.getEventRegistrations'),
		getEventTickets: operation('events.getEventTickets'),
		createEventTicket: operation('events.createEventTicket'),
		getEventTicket: operation('events.getEventTicket'),
		deleteTicket: operation('events.deleteTicket'),
		updateTickets: operation('events.updateTickets'),
	},
	memberships: {
		create: operation('memberships.create'),
		calculateDates: operation('memberships.calculateDates'),
		calculateFee: operation('memberships.calculateFee'),
		listMembershipLevels: operation('memberships.listMembershipLevels'),
		listMembershipTerms: operation('memberships.listMembershipTerms'),
		getMembership: operation('memberships.getMembership'),
		deleteMembership: operation('memberships.deleteMembership'),
		update: operation('memberships.update'),
		getAutoRenewal: operation('memberships.getAutoRenewal'),
		autoRenewal: operation('memberships.autoRenewal'),
		addPayment: operation('memberships.addPayment'),
		renew: operation('memberships.renew'),
		getSubMembership: operation('memberships.getSubMembership'),
	},
	payments: {
		create: operation('payments.create'),
		refund: operation('payments.refund'),
		listCreditCardTypes: operation('payments.listCreditCardTypes'),
		calcDonorCoveredFees: operation('payments.calcDonorCoveredFees'),
		retrievePaymentProcessSetting: operation(
			'payments.retrievePaymentProcessSetting',
		),
		listTenders: operation('payments.listTenders'),
	},
	membershipDiscounts: {
		list: operation('membershipDiscounts.list'),
		create: operation('membershipDiscounts.create'),
		get: operation('membershipDiscounts.get'),
		delete: operation('membershipDiscounts.delete'),
		update: operation('membershipDiscounts.update'),
	},
	orders: {
		create: operation('orders.create'),
		calculate: operation('orders.calculate'),
		search: operation('orders.search'),
		outputFields: operation('orders.outputFields'),
		searchFields: operation('orders.searchFields'),
		listShippingMethod: operation('orders.listShippingMethod'),
		get: operation('orders.get'),
		delete: operation('orders.delete'),
		retrieveCraReceipt: operation('orders.retrieveCraReceipt'),
		addPayment: operation('orders.addPayment'),
	},
	pledges: {
		create: operation('pledges.create'),
		get: operation('pledges.get'),
		delete: operation('pledges.delete'),
		update: operation('pledges.update'),
		listPledgePayments: operation('pledges.listPledgePayments'),
		createPledgePayment: operation('pledges.createPledgePayment'),
		getPledgePayment: operation('pledges.getPledgePayment'),
		deletePledgePayment: operation('pledges.deletePledgePayment'),
		retrieveInstallments: operation('pledges.retrieveInstallments'),
		createInstallment: operation('pledges.createInstallment'),
		retrieveInstallment: operation('pledges.retrieveInstallment'),
		updateInstallment: operation('pledges.updateInstallment'),
		deleteInstallment: operation('pledges.deleteInstallment'),
	},
	prospects: {
		create: operation('prospects.create'),
		search: operation('prospects.search'),
		outputFields: operation('prospects.outputFields'),
		searchFields: operation('prospects.searchFields'),
		get: operation('prospects.get'),
		delete: operation('prospects.delete'),
		update: operation('prospects.update'),
	},
	properties: {
		listActivityCustomStatuses: operation(
			'properties.listActivityCustomStatuses',
		),
		listActivityStatuses: operation('properties.listActivityStatuses'),
		listActivityTypes: operation('properties.listActivityTypes'),
		listAddressTypes: operation('properties.listAddressTypes'),
		listCompanyTypes: operation('properties.listCompanyTypes'),
		listCountries: operation('properties.listCountries'),
		currentSystemUser: operation('properties.currentSystemUser'),
		listEventCategories: operation('properties.listEventCategories'),
		createEventCategory: operation('properties.createEventCategory'),
		listEventTopic: operation('properties.listEventTopic'),
		listFunds: operation('properties.listFunds'),
		listGenders: operation('properties.listGenders'),
		listIndividualTypes: operation('properties.listIndividualTypes'),
		getOrganizationProfile: operation('properties.getOrganizationProfile'),
		listPrefixes: operation('properties.listPrefixes'),
		listProspectCustomStatuses: operation(
			'properties.listProspectCustomStatuses',
		),
		listProspectStatuses: operation('properties.listProspectStatuses'),
		listPurposes: operation('properties.listPurposes'),
		listRelationTypes: operation('properties.listRelationTypes'),
		listSolicitationMethods: operation('properties.listSolicitationMethods'),
		listSources: operation('properties.listSources'),
		listStates: operation('properties.listStates'),
		listSystemTimezones: operation('properties.listSystemTimezones'),
		listSystemUsers: operation('properties.listSystemUsers'),
	},
	recurringDonations: {
		listRecurring: operation('recurringDonations.listRecurring'),
		createRecurring: operation('recurringDonations.createRecurring'),
		getRecurring: operation('recurringDonations.getRecurring'),
		deleteRecurring: operation('recurringDonations.deleteRecurring'),
		update: operation('recurringDonations.update'),
	},
	shippingAddresses: {
		create: operation('shippingAddresses.create'),
		get: operation('shippingAddresses.get'),
		update: operation('shippingAddresses.update'),
		delete: operation('shippingAddresses.delete'),
		updateShippingAddresses: operation(
			'shippingAddresses.updateShippingAddresses',
		),
	},
	softCredits: {
		getList: operation('softCredits.getList'),
		create: operation('softCredits.create'),
		get: operation('softCredits.get'),
		delete: operation('softCredits.delete'),
		update: operation('softCredits.update'),
	},
	onlineStore: {
		listCatalog: operation('onlineStore.listCatalog'),
		listCategory: operation('onlineStore.listCategory'),
		listProduct: operation('onlineStore.listProduct'),
		getProduct: operation('onlineStore.getProduct'),
	},
	webhooks: {
		list: operation('webhooks.list'),
		create: operation('webhooks.create'),
		get: operation('webhooks.get'),
		delete: operation('webhooks.delete'),
		update: operation('webhooks.update'),
	},
	volunteers: { pageVolunteers: operation('volunteers.pageVolunteers') },
	volunteerGroups: {
		get: operation('volunteerGroups.get'),
		update: operation('volunteerGroups.update'),
		delete: operation('volunteerGroups.delete'),
		addVolunteers: operation('volunteerGroups.addVolunteers'),
		pageVolunteers: operation('volunteerGroups.pageVolunteers'),
		list: operation('volunteerGroups.list'),
		removeVolunteers: operation('volunteerGroups.removeVolunteers'),
		create: operation('volunteerGroups.create'),
	},
	volunteerOpportunities: {
		list: operation('volunteerOpportunities.list'),
		create: operation('volunteerOpportunities.create'),
		get: operation('volunteerOpportunities.get'),
		delete: operation('volunteerOpportunities.delete'),
		update: operation('volunteerOpportunities.update'),
		pageVolunteers: operation('volunteerOpportunities.pageVolunteers'),
		addVolunteers: operation('volunteerOpportunities.addVolunteers'),
		removeVolunteers: operation('volunteerOpportunities.removeVolunteers'),
	},
	volunteerRoles: {
		list: operation('volunteerRoles.list'),
		get: operation('volunteerRoles.get'),
		update: operation('volunteerRoles.update'),
		delete: operation('volunteerRoles.delete'),
		pageVolunteers: operation('volunteerRoles.pageVolunteers'),
		create: operation('volunteerRoles.create'),
	},
	volunteerShifts: {
		listByOpportunityId: operation('volunteerShifts.listByOpportunityId'),
		create: operation('volunteerShifts.create'),
		get: operation('volunteerShifts.get'),
		delete: operation('volunteerShifts.delete'),
		update: operation('volunteerShifts.update'),
		pageVolunteers: operation('volunteerShifts.pageVolunteers'),
		addVolunteers: operation('volunteerShifts.addVolunteers'),
		removeVolunteers: operation('volunteerShifts.removeVolunteers'),
	},
	volunteerTimeSheets: {
		list: operation('volunteerTimeSheets.list'),
		get: operation('volunteerTimeSheets.get'),
		delete: operation('volunteerTimeSheets.delete'),
		update: operation('volunteerTimeSheets.update'),
		create: operation('volunteerTimeSheets.create'),
	},
	customObjects: {
		get: operation('customObjects.get'),
		delete: operation('customObjects.delete'),
		update: operation('customObjects.update'),
		list: operation('customObjects.list'),
		create: operation('customObjects.create'),
		statusUpdate: operation('customObjects.statusUpdate'),
		emailNotification: operation('customObjects.emailNotification'),
	},
	customObjectFields: {
		get: operation('customObjectFields.get'),
		delete: operation('customObjectFields.delete'),
		update: operation('customObjectFields.update'),
		list: operation('customObjectFields.list'),
		create: operation('customObjectFields.create'),
		masterDetailObjects: operation('customObjectFields.masterDetailObjects'),
		lookupObjects: operation('customObjectFields.lookupObjects'),
	},
	customObjectFormLayouts: {
		get: operation('customObjectFormLayouts.get'),
		delete: operation('customObjectFormLayouts.delete'),
		update: operation('customObjectFormLayouts.update'),
		list: operation('customObjectFormLayouts.list'),
		create: operation('customObjectFormLayouts.create'),
	},
	customObjectListLayouts: {
		get: operation('customObjectListLayouts.get'),
		delete: operation('customObjectListLayouts.delete'),
		update: operation('customObjectListLayouts.update'),
		list: operation('customObjectListLayouts.list'),
		create: operation('customObjectListLayouts.create'),
	},
	customObjectRecords: {
		get: operation('customObjectRecords.get'),
		delete: operation('customObjectRecords.delete'),
		update: operation('customObjectRecords.update'),
		create: operation('customObjectRecords.create'),
		list: operation('customObjectRecords.list'),
	},
	customObjectRelations: {
		listRelations: operation('customObjectRelations.listRelations'),
	},
	customObjectValidators: {
		get: operation('customObjectValidators.get'),
		delete: operation('customObjectValidators.delete'),
		update: operation('customObjectValidators.update'),
		list: operation('customObjectValidators.list'),
		create: operation('customObjectValidators.create'),
	},
	households: {
		update: operation('households.update'),
		delete: operation('households.delete'),
		create: operation('households.create'),
		listRelationTypes: operation('households.listRelationTypes'),
		listHousehold: operation('households.listHousehold'),
	},
};
