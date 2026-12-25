import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { sendAuthorized } from '../client';
import type { GuestyContext } from '../index';
import {
	createDocument,
	createSharedDocument,
	downloadDocument,
	fileMeta,
	fileSchemas,
	uploadPhoto,
} from './files';
import { routes } from './routes';
import {
	guestyEndpointInputSchemas as inputs,
	guestyEndpointOutputSchemas as outputs,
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
): CorsairEndpoint<GuestyContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Guesty ' +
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
			routes[id],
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
					? 'Invalid or empty Guesty ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'Guesty accepted ' + id + ', but its reply was unexpected at ') +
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
export const endpointMeta = {
	...fileMeta,
	...(Object.fromEntries(
		ids.map((id) => {
			const { description, riskLevel } = routes[id];
			return [id, { description, riskLevel }];
		}),
	) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> }),
};
// Named, because the compiler can't write a type of this size in full.
type Schemas = typeof fileSchemas & {
	[K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] };
};
export const endpointSchemas: Schemas = {
	...fileSchemas,
	...(Object.fromEntries(
		ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
	) as {
		[K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] };
	}),
};

const account = { get: operation('account.get') };
const accountCustomFields = {
	list: operation('accountCustomFields.list'),
	get: operation('accountCustomFields.get'),
	create: operation('accountCustomFields.create'),
	replaceAll: operation('accountCustomFields.replaceAll'),
	delete: operation('accountCustomFields.delete'),
};
const integrations = {
	list: operation('integrations.list'),
	get: operation('integrations.get'),
};
const views = {
	list: operation('views.list'),
	get: operation('views.get'),
	create: operation('views.create'),
	update: operation('views.update'),
	updateSharing: operation('views.updateSharing'),
	delete: operation('views.delete'),
};
const webhooks = {
	list: operation('webhooks.list'),
	get: operation('webhooks.get'),
	create: operation('webhooks.create'),
	update: operation('webhooks.update'),
	delete: operation('webhooks.delete'),
};
const brands = { getByProperty: operation('brands.getByProperty') };
const additionalFees = {
	listForAccount: operation('additionalFees.listForAccount'),
	listForListing: operation('additionalFees.listForListing'),
	createForAccount: operation('additionalFees.createForAccount'),
	createForListing: operation('additionalFees.createForListing'),
	update: operation('additionalFees.update'),
	delete: operation('additionalFees.delete'),
	quoteAmounts: operation('additionalFees.quoteAmounts'),
	setInquiryUpsells: operation('additionalFees.setInquiryUpsells'),
	listAssignedListings: operation('additionalFees.listAssignedListings'),
	assignListings: operation('additionalFees.assignListings'),
	unassignListings: operation('additionalFees.unassignListings'),
};
const addresses = {
	get: operation('addresses.get'),
	geocode: operation('addresses.geocode'),
	update: operation('addresses.update'),
	updateComplex: operation('addresses.updateComplex'),
};
const airbnbResolutions = { list: operation('airbnbResolutions.list') };
const airbnbExpectations = {
	get: operation('airbnbExpectations.get'),
	replace: operation('airbnbExpectations.replace'),
};
const amenities = {
	listSupported: operation('amenities.listSupported'),
	listGroups: operation('amenities.listGroups'),
	get: operation('amenities.get'),
	replace: operation('amenities.replace'),
};
const basicFees = {
	list: operation('basicFees.list'),
	get: operation('basicFees.get'),
	getForChannel: operation('basicFees.getForChannel'),
	replace: operation('basicFees.replace'),
	delete: operation('basicFees.delete'),
};
const calendar = {
	get: operation('calendar.get'),
	getMinified: operation('calendar.getMinified'),
	listForListings: operation('calendar.listForListings'),
	update: operation('calendar.update'),
	updateMany: operation('calendar.updateMany'),
	listBlockLogs: operation('calendar.listBlockLogs'),
};
const exportedCalendars = {
	get: operation('exportedCalendars.get'),
	getActive: operation('exportedCalendars.getActive'),
	create: operation('exportedCalendars.create'),
	update: operation('exportedCalendars.update'),
	delete: operation('exportedCalendars.delete'),
};
const importedCalendars = {
	list: operation('importedCalendars.list'),
	get: operation('importedCalendars.get'),
	create: operation('importedCalendars.create'),
	update: operation('importedCalendars.update'),
	pause: operation('importedCalendars.pause'),
	resume: operation('importedCalendars.resume'),
	delete: operation('importedCalendars.delete'),
};
const channelCommissions = {
	listForAccount: operation('channelCommissions.listForAccount'),
	listForListing: operation('channelCommissions.listForListing'),
	listEffective: operation('channelCommissions.listEffective'),
	getLevel: operation('channelCommissions.getLevel'),
	setLevel: operation('channelCommissions.setLevel'),
	create: operation('channelCommissions.create'),
	update: operation('channelCommissions.update'),
	delete: operation('channelCommissions.delete'),
	replaceForAccount: operation('channelCommissions.replaceForAccount'),
	replaceForListing: operation('channelCommissions.replaceForListing'),
	setForReservation: operation('channelCommissions.setForReservation'),
};
const complexes = {
	list: operation('complexes.list'),
	get: operation('complexes.get'),
	create: operation('complexes.create'),
	update: operation('complexes.update'),
	assignProperties: operation('complexes.assignProperties'),
	unassignProperties: operation('complexes.unassignProperties'),
	delete: operation('complexes.delete'),
};
const contacts = {
	list: operation('contacts.list'),
	get: operation('contacts.get'),
	create: operation('contacts.create'),
	update: operation('contacts.update'),
	delete: operation('contacts.delete'),
};
const conversations = {
	list: operation('conversations.list'),
	get: operation('conversations.get'),
	listPosts: operation('conversations.listPosts'),
	addPost: operation('conversations.addPost'),
	sendMessage: operation('conversations.sendMessage'),
};
const descriptionSets = {
	list: operation('descriptionSets.list'),
	create: operation('descriptionSets.create'),
	update: operation('descriptionSets.update'),
	delete: operation('descriptionSets.delete'),
};
const descriptions = {
	listChannels: operation('descriptions.listChannels'),
	listLanguages: operation('descriptions.listLanguages'),
	listListingLanguages: operation('descriptions.listListingLanguages'),
	setListingLanguages: operation('descriptions.setListingLanguages'),
	get: operation('descriptions.get'),
	getForChannel: operation('descriptions.getForChannel'),
	getForSet: operation('descriptions.getForSet'),
	update: operation('descriptions.update'),
};
const expenses = {
	list: operation('expenses.list'),
	get: operation('expenses.get'),
	create: operation('expenses.create'),
	cancel: operation('expenses.cancel'),
	addAttachments: operation('expenses.addAttachments'),
	deleteAttachment: operation('expenses.deleteAttachment'),
};
const expenseRules = {
	list: operation('expenseRules.list'),
	get: operation('expenseRules.get'),
	create: operation('expenseRules.create'),
};
const externalLinks = {
	list: operation('externalLinks.list'),
	create: operation('externalLinks.create'),
	update: operation('externalLinks.update'),
	reorder: operation('externalLinks.reorder'),
	delete: operation('externalLinks.delete'),
};
const financials = {
	get: operation('financials.get'),
	update: operation('financials.update'),
};
const groups = {
	list: operation('groups.list'),
	get: operation('groups.get'),
	create: operation('groups.create'),
	update: operation('groups.update'),
	delete: operation('groups.delete'),
};
const groupReservations = {
	get: operation('groupReservations.get'),
	create: operation('groupReservations.create'),
};
const guestApp = { getCheckInSummary: operation('guestApp.getCheckInSummary') };
const guestFolio = {
	getOverview: operation('guestFolio.getOverview'),
	listInvoiceItems: operation('guestFolio.listInvoiceItems'),
	listSettingsSnapshots: operation('guestFolio.listSettingsSnapshots'),
	createInvoiceItem: operation('guestFolio.createInvoiceItem'),
};
const guests = {
	list: operation('guests.list'),
	get: operation('guests.get'),
	create: operation('guests.create'),
	update: operation('guests.update'),
};
const guestCodes = { get: operation('guestCodes.get') };
const houseRules = {
	list: operation('houseRules.list'),
	get: operation('houseRules.get'),
	update: operation('houseRules.update'),
	updateMany: operation('houseRules.updateMany'),
};
const listings = {
	list: operation('listings.list'),
	get: operation('listings.get'),
	create: operation('listings.create'),
	updateDetails: operation('listings.updateDetails'),
	update: operation('listings.update'),
	delete: operation('listings.delete'),
	updateAvailabilitySettings: operation('listings.updateAvailabilitySettings'),
	listCities: operation('listings.listCities'),
	listTags: operation('listings.listTags'),
	exportCsv: operation('listings.exportCsv'),
	emailReport: operation('listings.emailReport'),
};
const listingCustomFields = {
	list: operation('listingCustomFields.list'),
	get: operation('listingCustomFields.get'),
	update: operation('listingCustomFields.update'),
	updateWithSubUnits: operation('listingCustomFields.updateWithSubUnits'),
	delete: operation('listingCustomFields.delete'),
};
const listingLogs = { list: operation('listingLogs.list') };
const ownerDocuments = {
	list: operation('ownerDocuments.list'),
	get: operation('ownerDocuments.get'),
	updateDetails: operation('ownerDocuments.updateDetails'),
	setSharing: operation('ownerDocuments.setSharing'),
	delete: operation('ownerDocuments.delete'),
	create: createDocument,
	createShared: createSharedDocument,
	download: downloadDocument,
};
const ownerReservations = {
	createConfirmed: operation('ownerReservations.createConfirmed'),
};
const ownerStatements = { list: operation('ownerStatements.list') };
const owners = {
	list: operation('owners.list'),
	get: operation('owners.get'),
	create: operation('owners.create'),
	createMany: operation('owners.createMany'),
	update: operation('owners.update'),
	updateNotes: operation('owners.updateNotes'),
	delete: operation('owners.delete'),
	createGuest: operation('owners.createGuest'),
};
const ownerships = {
	getForListing: operation('ownerships.getForListing'),
	getForOwner: operation('ownerships.getForOwner'),
	replaceForListing: operation('ownerships.replaceForListing'),
};
const ownerCapital = {
	get: operation('ownerCapital.get'),
	set: operation('ownerCapital.set'),
};
const ownerPayouts = {
	get: operation('ownerPayouts.get'),
	create: operation('ownerPayouts.create'),
	update: operation('ownerPayouts.update'),
	createMany: operation('ownerPayouts.createMany'),
};
const paymentMethods = {
	list: operation('paymentMethods.list'),
	get: operation('paymentMethods.get'),
	create: operation('paymentMethods.create'),
};
const paymentProviders = {
	getDefault: operation('paymentProviders.getDefault'),
	get: operation('paymentProviders.get'),
	getForListing: operation('paymentProviders.getForListing'),
	getStats: operation('paymentProviders.getStats'),
	getSummary: operation('paymentProviders.getSummary'),
	assignListings: operation('paymentProviders.assignListings'),
};
const payments = {
	list: operation('payments.list'),
	get: operation('payments.get'),
	create: operation('payments.create'),
	update: operation('payments.update'),
	charge: operation('payments.charge'),
	capture: operation('payments.capture'),
	cancel: operation('payments.cancel'),
	refund: operation('payments.refund'),
	recordChargeback: operation('payments.recordChargeback'),
};
const recordedPayments = {
	create: operation('recordedPayments.create'),
	update: operation('recordedPayments.update'),
	createRefund: operation('recordedPayments.createRefund'),
	updateRefund: operation('recordedPayments.updateRefund'),
};
const paymentReports = {
	listTransactions: operation('paymentReports.listTransactions'),
	listPayouts: operation('paymentReports.listPayouts'),
};
const photos = {
	list: operation('photos.list'),
	addByUrl: operation('photos.addByUrl'),
	updateCaption: operation('photos.updateCaption'),
	replace: operation('photos.replace'),
	reorder: operation('photos.reorder'),
	delete: operation('photos.delete'),
	upload: uploadPhoto,
};
const priceAdjustments = {
	list: operation('priceAdjustments.list'),
	listAdjustableItems: operation('priceAdjustments.listAdjustableItems'),
	create: operation('priceAdjustments.create'),
};
const priceOptimizer = {
	setBasePrice: operation('priceOptimizer.setBasePrice'),
};
const promotions = {
	list: operation('promotions.list'),
	listListings: operation('promotions.listListings'),
	assignListings: operation('promotions.assignListings'),
	unassignListings: operation('promotions.unassignListings'),
};
const quotes = {
	get: operation('quotes.get'),
	create: operation('quotes.create'),
	createMany: operation('quotes.createMany'),
	applyCoupons: operation('quotes.applyCoupons'),
};
const ratePlans = {
	list: operation('ratePlans.list'),
	get: operation('ratePlans.get'),
	listForListing: operation('ratePlans.listForListing'),
	create: operation('ratePlans.create'),
	update: operation('ratePlans.update'),
	delete: operation('ratePlans.delete'),
	assignListings: operation('ratePlans.assignListings'),
	unassignListings: operation('ratePlans.unassignListings'),
	getCalendar: operation('ratePlans.getCalendar'),
	updateCalendar: operation('ratePlans.updateCalendar'),
};
const rateStrategies = {
	list: operation('rateStrategies.list'),
	getForListing: operation('rateStrategies.getForListing'),
};
const reservations = {
	search: operation('reservations.search'),
	get: operation('reservations.get'),
	create: operation('reservations.create'),
	createFromQuote: operation('reservations.createFromQuote'),
	updateStatus: operation('reservations.updateStatus'),
	updateDates: operation('reservations.updateDates'),
	updateGuestCount: operation('reservations.updateGuestCount'),
	relocate: operation('reservations.relocate'),
	createMidStay: operation('reservations.createMidStay'),
	updateSource: operation('reservations.updateSource'),
	updateGuestStay: operation('reservations.updateGuestStay'),
	updateNotes: operation('reservations.updateNotes'),
	updateTravelInformation: operation('reservations.updateTravelInformation'),
	updateBookingDate: operation('reservations.updateBookingDate'),
	updateConfirmationCode: operation('reservations.updateConfirmationCode'),
	lockProperty: operation('reservations.lockProperty'),
	unlockProperty: operation('reservations.unlockProperty'),
	approve: operation('reservations.approve'),
	decline: operation('reservations.decline'),
	preApprove: operation('reservations.preApprove'),
	requestCancellation: operation('reservations.requestCancellation'),
	listLogs: operation('reservations.listLogs'),
	listGuests: operation('reservations.listGuests'),
	assignGuest: operation('reservations.assignGuest'),
	unassignGuest: operation('reservations.unassignGuest'),
	getFolioBalances: operation('reservations.getFolioBalances'),
};
const reservationComments = {
	list: operation('reservationComments.list'),
	create: operation('reservationComments.create'),
	createWithMentions: operation('reservationComments.createWithMentions'),
	update: operation('reservationComments.update'),
	delete: operation('reservationComments.delete'),
};
const reservationCustomFields = {
	list: operation('reservationCustomFields.list'),
	get: operation('reservationCustomFields.get'),
	update: operation('reservationCustomFields.update'),
	delete: operation('reservationCustomFields.delete'),
};
const reservationReports = {
	search: operation('reservationReports.search'),
	getByView: operation('reservationReports.getByView'),
	getCsvByView: operation('reservationReports.getCsvByView'),
};
const reviews = {
	list: operation('reviews.list'),
	get: operation('reviews.get'),
	getAverages: operation('reviews.getAverages'),
	publishReply: operation('reviews.publishReply'),
	listCustomChannels: operation('reviews.listCustomChannels'),
	createCustomChannel: operation('reviews.createCustomChannel'),
	publishCustomReview: operation('reviews.publishCustomReview'),
};
const roomPhotos = {
	list: operation('roomPhotos.list'),
	get: operation('roomPhotos.get'),
	assign: operation('roomPhotos.assign'),
	unassign: operation('roomPhotos.unassign'),
};
const rooms = {
	listBedTypes: operation('rooms.listBedTypes'),
	listRoomTypes: operation('rooms.listRoomTypes'),
	listForListing: operation('rooms.listForListing'),
	listForComplex: operation('rooms.listForComplex'),
	create: operation('rooms.create'),
	updateDetails: operation('rooms.updateDetails'),
	updateBeds: operation('rooms.updateBeds'),
	delete: operation('rooms.delete'),
};
const savedReplies = {
	list: operation('savedReplies.list'),
	listForListing: operation('savedReplies.listForListing'),
	get: operation('savedReplies.get'),
	create: operation('savedReplies.create'),
	update: operation('savedReplies.update'),
	delete: operation('savedReplies.delete'),
};
const tasks = {
	list: operation('tasks.list'),
	get: operation('tasks.get'),
	create: operation('tasks.create'),
	createWithExpenses: operation('tasks.createWithExpenses'),
	update: operation('tasks.update'),
	updateWithExpenses: operation('tasks.updateWithExpenses'),
	delete: operation('tasks.delete'),
};
const taxes = {
	listForAccount: operation('taxes.listForAccount'),
	listForListing: operation('taxes.listForListing'),
	listEffective: operation('taxes.listEffective'),
	getLevel: operation('taxes.getLevel'),
	setLevel: operation('taxes.setLevel'),
	create: operation('taxes.create'),
	update: operation('taxes.update'),
	delete: operation('taxes.delete'),
};
const users = {
	list: operation('users.list'),
	get: operation('users.get'),
	create: operation('users.create'),
	update: operation('users.update'),
	delete: operation('users.delete'),
	listRoles: operation('users.listRoles'),
	getRoles: operation('users.getRoles'),
	assignRoles: operation('users.assignRoles'),
	getScope: operation('users.getScope'),
	assignScope: operation('users.assignScope'),
};
const vendors = {
	list: operation('vendors.list'),
	get: operation('vendors.get'),
	create: operation('vendors.create'),
	createWithPayout: operation('vendors.createWithPayout'),
	update: operation('vendors.update'),
	updatePayout: operation('vendors.updatePayout'),
};
const virtualTours = {
	get: operation('virtualTours.get'),
	create: operation('virtualTours.create'),
	update: operation('virtualTours.update'),
	delete: operation('virtualTours.delete'),
};
const accounting = {
	listCategories: operation('accounting.listCategories'),
	listDisbursements: operation('accounting.listDisbursements'),
	getDisbursement: operation('accounting.getDisbursement'),
	searchJournalEntries: operation('accounting.searchJournalEntries'),
	searchAllJournalEntries: operation('accounting.searchAllJournalEntries'),
	createOwnerCharge: operation('accounting.createOwnerCharge'),
	createOwnerChargeForListing: operation(
		'accounting.createOwnerChargeForListing',
	),
	createExpense: operation('accounting.createExpense'),
	createExpenseForListing: operation('accounting.createExpenseForListing'),
};
const businessModels = {
	listLight: operation('businessModels.listLight'),
	updateCategory: operation('businessModels.updateCategory'),
	assignListings: operation('businessModels.assignListings'),
	list: operation('businessModels.list'),
	get: operation('businessModels.get'),
	create: operation('businessModels.create'),
	update: operation('businessModels.update'),
	listVersions: operation('businessModels.listVersions'),
	listReservations: operation('businessModels.listReservations'),
	getForReservation: operation('businessModels.getForReservation'),
	listPillars: operation('businessModels.listPillars'),
	getPillar: operation('businessModels.getPillar'),
	updatePillar: operation('businessModels.updatePillar'),
};

export const endpoints = {
	account,
	accountCustomFields,
	integrations,
	views,
	webhooks,
	brands,
	additionalFees,
	addresses,
	airbnbResolutions,
	airbnbExpectations,
	amenities,
	basicFees,
	calendar,
	exportedCalendars,
	importedCalendars,
	channelCommissions,
	complexes,
	contacts,
	conversations,
	descriptionSets,
	descriptions,
	expenses,
	expenseRules,
	externalLinks,
	financials,
	groups,
	groupReservations,
	guestApp,
	guestFolio,
	guests,
	guestCodes,
	houseRules,
	listings,
	listingCustomFields,
	listingLogs,
	ownerDocuments,
	ownerReservations,
	ownerStatements,
	owners,
	ownerships,
	ownerCapital,
	ownerPayouts,
	paymentMethods,
	paymentProviders,
	payments,
	recordedPayments,
	paymentReports,
	photos,
	priceAdjustments,
	priceOptimizer,
	promotions,
	quotes,
	ratePlans,
	rateStrategies,
	reservations,
	reservationComments,
	reservationCustomFields,
	reservationReports,
	reviews,
	roomPhotos,
	rooms,
	savedReplies,
	tasks,
	taxes,
	users,
	vendors,
	virtualTours,
	accounting,
	businessModels,
};
