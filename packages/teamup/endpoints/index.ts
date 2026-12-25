import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { sendAuthorized } from '../client';
import type { TeamupContext } from '../index';
import { downloadWaiver, fileMeta, fileSchemas, uploadImage } from './files';
import { routes } from './routes';
import {
	teamupEndpointInputSchemas as inputs,
	teamupEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

const place = (issue?: { path: PropertyKey[] }) =>
	issue?.path.map(String).join('.') || 'request';

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<TeamupContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid TeamUp ' +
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
					? 'Invalid or empty TeamUp ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'TeamUp accepted ' + id + ', but its reply was unexpected at ') +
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
// Named types: spelled out, they are too long for a declaration file.
type RouteSchemas = {
	[K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] };
};
export const endpointSchemas: RouteSchemas & typeof fileSchemas = Object.assign(
	{},
	routeSchemas,
	fileSchemas,
);

const attendances = {
	list: operation('attendances.list'),
	get: operation('attendances.get'),
};
const availabilityOfferings = {
	list: operation('availabilityOfferings.list'),
	update: operation('availabilityOfferings.update'),
};
const availabilitySchedules = {
	list: operation('availabilitySchedules.list'),
	get: operation('availabilitySchedules.get'),
	create: operation('availabilitySchedules.create'),
	update: operation('availabilitySchedules.update'),
	delete: operation('availabilitySchedules.delete'),
	removeOffering: operation('availabilitySchedules.removeOffering'),
	listOverrides: operation('availabilitySchedules.listOverrides'),
	setOverrides: operation('availabilitySchedules.setOverrides'),
	deleteOverrides: operation('availabilitySchedules.deleteOverrides'),
};
const closures = {
	list: operation('closures.list'),
	delete: operation('closures.delete'),
	create: operation('closures.create'),
};
const checkouts = {
	list: operation('checkouts.list'),
	get: operation('checkouts.get'),
	create: operation('checkouts.create'),
	delete: operation('checkouts.delete'),
	addItem: operation('checkouts.addItem'),
	getItem: operation('checkouts.getItem'),
	removeItem: operation('checkouts.removeItem'),
	setItemPrice: operation('checkouts.setItemPrice'),
	setItemQuantity: operation('checkouts.setItemQuantity'),
	previewDiscount: operation('checkouts.previewDiscount'),
};
const content = {
	list: operation('content.list'),
	get: operation('content.get'),
};
const contentCollections = {
	list: operation('contentCollections.list'),
	get: operation('contentCollections.get'),
};
const contentFilters = { list: operation('contentFilters.list') };
const courseSeries = {
	list: operation('courseSeries.list'),
	get: operation('courseSeries.get'),
};
const courseSessions = {
	list: operation('courseSessions.list'),
	get: operation('courseSessions.get'),
};
const courses = {
	list: operation('courses.list'),
	get: operation('courses.get'),
	getBookingState: operation('courses.getBookingState'),
};
const statusEvaluations = {
	list: operation('statusEvaluations.list'),
	get: operation('statusEvaluations.get'),
};
const segments = {
	list: operation('segments.list'),
	get: operation('segments.get'),
	create: operation('segments.create'),
	update: operation('segments.update'),
	delete: operation('segments.delete'),
};
const interactions = {
	list: operation('interactions.list'),
	create: operation('interactions.create'),
};
const leadForms = {
	list: operation('leadForms.list'),
	get: operation('leadForms.get'),
	create: operation('leadForms.create'),
	update: operation('leadForms.update'),
	delete: operation('leadForms.delete'),
};
const leadSources = {
	list: operation('leadSources.list'),
	get: operation('leadSources.get'),
	create: operation('leadSources.create'),
	update: operation('leadSources.update'),
};
const statusChanges = {
	list: operation('statusChanges.list'),
	get: operation('statusChanges.get'),
};
const statuses = {
	list: operation('statuses.list'),
	get: operation('statuses.get'),
	update: operation('statuses.update'),
	getDefaults: operation('statuses.getDefaults'),
};
const workflowActions = {
	list: operation('workflowActions.list'),
	get: operation('workflowActions.get'),
	create: operation('workflowActions.create'),
	update: operation('workflowActions.update'),
	delete: operation('workflowActions.delete'),
};
const workflows = {
	list: operation('workflows.list'),
	get: operation('workflows.get'),
	create: operation('workflows.create'),
	update: operation('workflows.update'),
	getActionType: operation('workflows.getActionType'),
	getTrigger: operation('workflows.getTrigger'),
};
const customerFieldValues = {
	list: operation('customerFieldValues.list'),
	get: operation('customerFieldValues.get'),
};
const customerFields = {
	list: operation('customerFields.list'),
	get: operation('customerFields.get'),
	create: operation('customerFields.create'),
	update: operation('customerFields.update'),
	delete: operation('customerFields.delete'),
};
const formSubmissions = {
	list: operation('formSubmissions.list'),
	get: operation('formSubmissions.get'),
	create: operation('formSubmissions.create'),
};
const forms = {
	list: operation('forms.list'),
	get: operation('forms.get'),
	create: operation('forms.create'),
	update: operation('forms.update'),
	delete: operation('forms.delete'),
	send: operation('forms.send'),
	reorder: operation('forms.reorder'),
};
const customerIssues = {
	list: operation('customerIssues.list'),
	get: operation('customerIssues.get'),
};
const membershipHolds = {
	list: operation('membershipHolds.list'),
	get: operation('membershipHolds.get'),
	getPaymentResolution: operation('membershipHolds.getPaymentResolution'),
};
const customerMemberships = {
	list: operation('customerMemberships.list'),
	get: operation('customerMemberships.get'),
	create: operation('customerMemberships.create'),
	cancel: operation('customerMemberships.cancel'),
	listPlanOptions: operation('customerMemberships.listPlanOptions'),
	listSharedWith: operation('customerMemberships.listSharedWith'),
	getUsage: operation('customerMemberships.getUsage'),
	pause: operation('customerMemberships.pause'),
	updatePauses: operation('customerMemberships.updatePauses'),
	extend: operation('customerMemberships.extend'),
};
const registrationBlocks = {
	list: operation('registrationBlocks.list'),
	get: operation('registrationBlocks.get'),
};
const discountRules = {
	list: operation('discountRules.list'),
	get: operation('discountRules.get'),
	create: operation('discountRules.create'),
	update: operation('discountRules.update'),
	delete: operation('discountRules.delete'),
};
const discountGroups = { list: operation('discountGroups.list') };
const discountCodes = {
	list: operation('discountCodes.list'),
	get: operation('discountCodes.get'),
	create: operation('discountCodes.create'),
	update: operation('discountCodes.update'),
	activateAll: operation('discountCodes.activateAll'),
	deactivateAll: operation('discountCodes.deactivateAll'),
};
const events = {
	list: operation('events.list'),
	get: operation('events.get'),
	create: operation('events.create'),
	update: operation('events.update'),
	confirmAttendance: operation('events.confirmAttendance'),
	markNoShow: operation('events.markNoShow'),
	register: operation('events.register'),
	unregister: operation('events.unregister'),
	getDeadlines: operation('events.getDeadlines'),
	cancel: operation('events.cancel'),
	reinstate: operation('events.reinstate'),
	saveByExternalId: operation('events.saveByExternalId'),
};
const calendarAccounts = {
	list: operation('calendarAccounts.list'),
	get: operation('calendarAccounts.get'),
	delete: operation('calendarAccounts.delete'),
	listCalendars: operation('calendarAccounts.listCalendars'),
	getCalendar: operation('calendarAccounts.getCalendar'),
	listEvents: operation('calendarAccounts.listEvents'),
};
const calendarSync = {
	list: operation('calendarSync.list'),
	get: operation('calendarSync.get'),
	create: operation('calendarSync.create'),
	update: operation('calendarSync.update'),
	delete: operation('calendarSync.delete'),
};
const giftCards = {
	get: operation('giftCards.get'),
	deliver: operation('giftCards.deliver'),
	redeem: operation('giftCards.redeem'),
	getSettings: operation('giftCards.getSettings'),
	updateSettings: operation('giftCards.updateSettings'),
	getTemplateFields: operation('giftCards.getTemplateFields'),
};
const payRates = {
	list: operation('payRates.list'),
	get: operation('payRates.get'),
	create: operation('payRates.create'),
	update: operation('payRates.update'),
};
const instructors = {
	list: operation('instructors.list'),
	get: operation('instructors.get'),
	create: operation('instructors.create'),
	getAvailability: operation('instructors.getAvailability'),
	getBlockedTimes: operation('instructors.getBlockedTimes'),
	getPayCoverage: operation('instructors.getPayCoverage'),
	setBlockedTimes: operation('instructors.setBlockedTimes'),
};
const kisiGroups = {
	list: operation('kisiGroups.list'),
	get: operation('kisiGroups.get'),
};
const wellhubVenues = {
	list: operation('wellhubVenues.list'),
	create: operation('wellhubVenues.create'),
	update: operation('wellhubVenues.update'),
	delete: operation('wellhubVenues.delete'),
};
const invoices = {
	list: operation('invoices.list'),
	get: operation('invoices.get'),
};
const membershipCategories = {
	list: operation('membershipCategories.list'),
	create: operation('membershipCategories.create'),
	update: operation('membershipCategories.update'),
	delete: operation('membershipCategories.delete'),
	reorder: operation('membershipCategories.reorder'),
};
const paymentPlans = {
	list: operation('paymentPlans.list'),
	get: operation('paymentPlans.get'),
	create: operation('paymentPlans.create'),
	update: operation('paymentPlans.update'),
};
const penaltySystems = {
	list: operation('penaltySystems.list'),
	get: operation('penaltySystems.get'),
	create: operation('penaltySystems.create'),
	update: operation('penaltySystems.update'),
	voidPending: operation('penaltySystems.voidPending'),
};
const membershipGrants = {
	list: operation('membershipGrants.list'),
	create: operation('membershipGrants.create'),
};
const membershipTerms = {
	list: operation('membershipTerms.list'),
	update: operation('membershipTerms.update'),
};
const memberships = {
	list: operation('memberships.list'),
	get: operation('memberships.get'),
	create: operation('memberships.create'),
	update: operation('memberships.update'),
	getAllotment: operation('memberships.getAllotment'),
	setAllotment: operation('memberships.setAllotment'),
	shareWithFamilies: operation('memberships.shareWithFamilies'),
	reorder: operation('memberships.reorder'),
};
const offeringCategories = { list: operation('offeringCategories.list') };
const offerings = {
	list: operation('offerings.list'),
	get: operation('offerings.get'),
	create: operation('offerings.create'),
	update: operation('offerings.update'),
	reorder: operation('offerings.reorder'),
};
const policies = {
	list: operation('policies.list'),
	get: operation('policies.get'),
};
const businesses = {
	list: operation('businesses.list'),
	get: operation('businesses.get'),
	getAccountStatus: operation('businesses.getAccountStatus'),
	getReferralSettings: operation('businesses.getReferralSettings'),
	getEmailSettings: operation('businesses.getEmailSettings'),
	getEntitlements: operation('businesses.getEntitlements'),
	getSubscription: operation('businesses.getSubscription'),
	getBookingSettings: operation('businesses.getBookingSettings'),
	getTheme: operation('businesses.getTheme'),
	updateTheme: operation('businesses.updateTheme'),
	getTrialStatus: operation('businesses.getTrialStatus'),
};
const purchaseFees = {
	list: operation('purchaseFees.list'),
	get: operation('purchaseFees.get'),
};
const registrationOptions = { list: operation('registrationOptions.list') };
const registrationTimelines = { list: operation('registrationTimelines.list') };
const slots = {
	list: operation('slots.list'),
	get: operation('slots.get'),
	register: operation('slots.register'),
};
const staff = {
	list: operation('staff.list'),
	create: operation('staff.create'),
};
const storeInventory = {
	list: operation('storeInventory.list'),
	create: operation('storeInventory.create'),
};
const storeOrderItems = {
	list: operation('storeOrderItems.list'),
	create: operation('storeOrderItems.create'),
	update: operation('storeOrderItems.update'),
	delete: operation('storeOrderItems.delete'),
	confirmDelivery: operation('storeOrderItems.confirmDelivery'),
};
const storeOrders = {
	list: operation('storeOrders.list'),
	get: operation('storeOrders.get'),
	create: operation('storeOrders.create'),
	cancel: operation('storeOrders.cancel'),
	getCheckoutLink: operation('storeOrders.getCheckoutLink'),
};
const storeAttributes = {
	list: operation('storeAttributes.list'),
	create: operation('storeAttributes.create'),
	delete: operation('storeAttributes.delete'),
};
const storeVariants = {
	list: operation('storeVariants.list'),
	get: operation('storeVariants.get'),
	create: operation('storeVariants.create'),
	update: operation('storeVariants.update'),
	delete: operation('storeVariants.delete'),
};
const storeProducts = {
	list: operation('storeProducts.list'),
	get: operation('storeProducts.get'),
	create: operation('storeProducts.create'),
	update: operation('storeProducts.update'),
	delete: operation('storeProducts.delete'),
	reorder: operation('storeProducts.reorder'),
};
const rooms = {
	list: operation('rooms.list'),
	get: operation('rooms.get'),
	create: operation('rooms.create'),
	update: operation('rooms.update'),
	reorder: operation('rooms.reorder'),
};
const venues = {
	list: operation('venues.list'),
	get: operation('venues.get'),
	create: operation('venues.create'),
	update: operation('venues.update'),
	getBlockedTimes: operation('venues.getBlockedTimes'),
	setBlockedTimes: operation('venues.setBlockedTimes'),
	setArchived: operation('venues.setArchived'),
};
const signedWaivers = {
	list: operation('signedWaivers.list'),
	get: operation('signedWaivers.get'),
	create: operation('signedWaivers.create'),
	downloadPdf: downloadWaiver,
};
const waivers = {
	list: operation('waivers.list'),
	get: operation('waivers.get'),
	create: operation('waivers.create'),
	update: operation('waivers.update'),
	archive: operation('waivers.archive'),
	replace: operation('waivers.replace'),
	send: operation('waivers.send'),
	reorder: operation('waivers.reorder'),
};
const webhookDestinations = {
	list: operation('webhookDestinations.list'),
	get: operation('webhookDestinations.get'),
	create: operation('webhookDestinations.create'),
	update: operation('webhookDestinations.update'),
	delete: operation('webhookDestinations.delete'),
};
const joiningFees = { list: operation('joiningFees.list') };
const paymentProcessors = { list: operation('paymentProcessors.list') };
const paymentSubscriptions = { list: operation('paymentSubscriptions.list') };
const zoomUsers = { list: operation('zoomUsers.list') };
const advisor = {
	getConfig: operation('advisor.getConfig'),
	updateConfig: operation('advisor.updateConfig'),
	listReports: operation('advisor.listReports'),
	getReport: operation('advisor.getReport'),
};
const bulkActions = {
	get: operation('bulkActions.get'),
	listResults: operation('bulkActions.listResults'),
};
const checkins = {
	create: operation('checkins.create'),
	getSettings: operation('checkins.getSettings'),
	updateSettings: operation('checkins.updateSettings'),
};
const broadcasts = {
	get: operation('broadcasts.get'),
	update: operation('broadcasts.update'),
	send: operation('broadcasts.send'),
	getEmailQuota: operation('broadcasts.getEmailQuota'),
	previewRecipients: operation('broadcasts.previewRecipients'),
	sendTest: operation('broadcasts.sendTest'),
	create: operation('broadcasts.create'),
	createAndSend: operation('broadcasts.createAndSend'),
};
const penaltyMessages = {
	getSettings: operation('penaltyMessages.getSettings'),
	list: operation('penaltyMessages.list'),
	get: operation('penaltyMessages.get'),
	create: operation('penaltyMessages.create'),
	update: operation('penaltyMessages.update'),
	delete: operation('penaltyMessages.delete'),
};
const formReminders = {
	get: operation('formReminders.get'),
	update: operation('formReminders.update'),
	getTemplateFields: operation('formReminders.getTemplateFields'),
};
const pushSettings = {
	get: operation('pushSettings.get'),
	update: operation('pushSettings.update'),
};
const classReminders = {
	list: operation('classReminders.list'),
	get: operation('classReminders.get'),
	create: operation('classReminders.create'),
	update: operation('classReminders.update'),
	delete: operation('classReminders.delete'),
};
const crmSettings = {
	get: operation('crmSettings.get'),
	update: operation('crmSettings.update'),
};
const customers = {
	list: operation('customers.list'),
	get: operation('customers.get'),
	update: operation('customers.update'),
	addChild: operation('customers.addChild'),
	getMissingForms: operation('customers.getMissingForms'),
	resendInvite: operation('customers.resendInvite'),
	sendMissingForms: operation('customers.sendMissingForms'),
	deleteMany: operation('customers.deleteMany'),
	resendInvites: operation('customers.resendInvites'),
	create: operation('customers.create'),
	createAndInvite: operation('customers.createAndInvite'),
};
const fees = {
	calculate: operation('fees.calculate'),
	calculateMany: operation('fees.calculateMany'),
};
const images = { get: operation('images.get'), upload: uploadImage };
const integrations = { get: operation('integrations.get') };
const kisi = {
	getConfig: operation('kisi.getConfig'),
	setKey: operation('kisi.setKey'),
};
const marketingSuite = {
	getConfig: operation('marketingSuite.getConfig'),
	updateConfig: operation('marketingSuite.updateConfig'),
};
const jobs = { get: operation('jobs.get') };
const bookings = { checkOptions: operation('bookings.checkOptions') };
const storeSettings = {
	get: operation('storeSettings.get'),
	update: operation('storeSettings.update'),
};
const webhookDeliveries = {
	list: operation('webhookDeliveries.list'),
	get: operation('webhookDeliveries.get'),
};
const reports = {
	attendanceStrikesGrouped: operation('reports.attendanceStrikesGrouped'),
	attendanceStrikes: operation('reports.attendanceStrikes'),
	attendancesGrouped: operation('reports.attendancesGrouped'),
	attendances: operation('reports.attendances'),
	classesGrouped: operation('reports.classesGrouped'),
	classes: operation('reports.classes'),
	contentViewsGrouped: operation('reports.contentViewsGrouped'),
	contentViews: operation('reports.contentViews'),
	courseSessionAttendancesGrouped: operation(
		'reports.courseSessionAttendancesGrouped',
	),
	courseSessionAttendances: operation('reports.courseSessionAttendances'),
	customerCredits: operation('reports.customerCredits'),
	customerCrmProgression: operation('reports.customerCrmProgression'),
	customerFieldChanges: operation('reports.customerFieldChanges'),
	customerMembershipHoldsGrouped: operation(
		'reports.customerMembershipHoldsGrouped',
	),
	customerMembershipHolds: operation('reports.customerMembershipHolds'),
	customerMembershipsGrouped: operation('reports.customerMembershipsGrouped'),
	customerMemberships: operation('reports.customerMemberships'),
	customerReferralsGrouped: operation('reports.customerReferralsGrouped'),
	customerReferrals: operation('reports.customerReferrals'),
	customersGrouped: operation('reports.customersGrouped'),
	customers: operation('reports.customers'),
	discountCodeUsesGrouped: operation('reports.discountCodeUsesGrouped'),
	discountCodeUses: operation('reports.discountCodeUses'),
	giftCards: operation('reports.giftCards'),
	instructedSessions: operation('reports.instructedSessions'),
	instructors: operation('reports.instructors'),
	invoiceLineItemsGrouped: operation('reports.invoiceLineItemsGrouped'),
	invoiceLineItems: operation('reports.invoiceLineItems'),
	invoicesGrouped: operation('reports.invoicesGrouped'),
	invoices: operation('reports.invoices'),
	smsMessagesGrouped: operation('reports.smsMessagesGrouped'),
	smsMessages: operation('reports.smsMessages'),
	storeOrderItemsGrouped: operation('reports.storeOrderItemsGrouped'),
	storeOrderItems: operation('reports.storeOrderItems'),
	storeOrders: operation('reports.storeOrders'),
	waiverSignatures: operation('reports.waiverSignatures'),
};

export const endpoints = {
	attendances,
	availabilityOfferings,
	availabilitySchedules,
	closures,
	checkouts,
	content,
	contentCollections,
	contentFilters,
	courseSeries,
	courseSessions,
	courses,
	statusEvaluations,
	segments,
	interactions,
	leadForms,
	leadSources,
	statusChanges,
	statuses,
	workflowActions,
	workflows,
	customerFieldValues,
	customerFields,
	formSubmissions,
	forms,
	customerIssues,
	membershipHolds,
	customerMemberships,
	registrationBlocks,
	discountRules,
	discountGroups,
	discountCodes,
	events,
	calendarAccounts,
	calendarSync,
	giftCards,
	payRates,
	instructors,
	kisiGroups,
	wellhubVenues,
	invoices,
	membershipCategories,
	paymentPlans,
	penaltySystems,
	membershipGrants,
	membershipTerms,
	memberships,
	offeringCategories,
	offerings,
	policies,
	businesses,
	purchaseFees,
	registrationOptions,
	registrationTimelines,
	slots,
	staff,
	storeInventory,
	storeOrderItems,
	storeOrders,
	storeAttributes,
	storeVariants,
	storeProducts,
	rooms,
	venues,
	signedWaivers,
	waivers,
	webhookDestinations,
	joiningFees,
	paymentProcessors,
	paymentSubscriptions,
	zoomUsers,
	advisor,
	bulkActions,
	checkins,
	broadcasts,
	penaltyMessages,
	formReminders,
	pushSettings,
	classReminders,
	crmSettings,
	customers,
	fees,
	images,
	integrations,
	kisi,
	marketingSuite,
	jobs,
	bookings,
	storeSettings,
	webhookDeliveries,
	reports,
};
