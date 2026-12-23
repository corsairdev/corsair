// Generated with endpoints/operation-types.ts from Mindbody's OpenAPI spec:
// one entry per operation in mindbody-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { mindbodySchemaEntry } from './openapi-schema';
import { createMindbodyOperation as op } from './operations';

export const mindbodyEndpointsNested = {
	appointments: {
		add: op('appointments.add'),
		addAddOn: op('appointments.addAddOn'),
		addAvailabilities: op('appointments.addAvailabilities'),
		deleteAddOn: op('appointments.deleteAddOn'),
		deleteAvailability: op('appointments.deleteAvailability'),
		getOptions: op('appointments.getOptions'),
		list: op('appointments.list'),
		listActiveSessionTimes: op('appointments.listActiveSessionTimes'),
		listAddOns: op('appointments.listAddOns'),
		listAvailableDates: op('appointments.listAvailableDates'),
		listBookableItems: op('appointments.listBookableItems'),
		listScheduleItems: op('appointments.listScheduleItems'),
		listUnavailabilities: op('appointments.listUnavailabilities'),
		removeFromWaitlist: op('appointments.removeFromWaitlist'),
		update: op('appointments.update'),
		updateAvailability: op('appointments.updateAvailability'),
	},
	classes: {
		addClient: op('classes.addClient'),
		addSchedule: op('classes.addSchedule'),
		cancel: op('classes.cancel'),
		list: op('classes.list'),
		listCourses: op('classes.listCourses'),
		listDescriptions: op('classes.listDescriptions'),
		listSchedules: op('classes.listSchedules'),
		listSemesters: op('classes.listSemesters'),
		listVisits: op('classes.listVisits'),
		listWaitlistEntries: op('classes.listWaitlistEntries'),
		removeClient: op('classes.removeClient'),
		removeClients: op('classes.removeClients'),
		removeFromWaitlist: op('classes.removeFromWaitlist'),
		substituteTeacher: op('classes.substituteTeacher'),
		update: op('classes.update'),
		updateSchedule: op('classes.updateSchedule'),
		updateScheduleNotes: op('classes.updateScheduleNotes'),
	},
	clients: {
		acceptLiabilityWaiver: op('clients.acceptLiabilityWaiver'),
		add: op('clients.add'),
		addArrival: op('clients.addArrival'),
		addContactLog: op('clients.addContactLog'),
		addDirectDebitInfo: op('clients.addDirectDebitInfo'),
		addFormulaNote: op('clients.addFormulaNote'),
		copyCreditCard: op('clients.copyCreditCard'),
		deleteContactLog: op('clients.deleteContactLog'),
		deleteDirectDebitInfo: op('clients.deleteDirectDebitInfo'),
		deleteFormulaNote: op('clients.deleteFormulaNote'),
		getCompleteInfo: op('clients.getCompleteInfo'),
		getDirectDebitInfo: op('clients.getDirectDebitInfo'),
		list: op('clients.list'),
		listAccountBalances: op('clients.listAccountBalances'),
		listActiveMemberships: op('clients.listActiveMemberships'),
		listActiveMembershipsForClients: op(
			'clients.listActiveMembershipsForClients',
		),
		listContactLogTypes: op('clients.listContactLogTypes'),
		listContactLogs: op('clients.listContactLogs'),
		listContracts: op('clients.listContracts'),
		listCrossRegionalAssociations: op('clients.listCrossRegionalAssociations'),
		listCustomFields: op('clients.listCustomFields'),
		listDuplicates: op('clients.listDuplicates'),
		listFormulaNotes: op('clients.listFormulaNotes'),
		listIndexes: op('clients.listIndexes'),
		listPurchases: op('clients.listPurchases'),
		listReferralTypes: op('clients.listReferralTypes'),
		listRequiredFields: op('clients.listRequiredFields'),
		listRewards: op('clients.listRewards'),
		listSchedule: op('clients.listSchedule'),
		listServices: op('clients.listServices'),
		listVisits: op('clients.listVisits'),
		merge: op('clients.merge'),
		sendAutoEmail: op('clients.sendAutoEmail'),
		sendPasswordResetEmail: op('clients.sendPasswordResetEmail'),
		suspendContract: op('clients.suspendContract'),
		terminateContract: op('clients.terminateContract'),
		update: op('clients.update'),
		updateContactLog: op('clients.updateContactLog'),
		updateContractAutopays: op('clients.updateContractAutopays'),
		updateRewards: op('clients.updateRewards'),
		updateService: op('clients.updateService'),
		updateVisit: op('clients.updateVisit'),
		uploadDocument: op('clients.uploadDocument'),
		uploadPhoto: op('clients.uploadPhoto'),
	},
	enrollments: {
		addClient: op('enrollments.addClient'),
		addSchedule: op('enrollments.addSchedule'),
		list: op('enrollments.list'),
		updateSchedule: op('enrollments.updateSchedule'),
	},
	payroll: {
		listCommissions: op('payroll.listCommissions'),
		listScheduledServiceEarnings: op('payroll.listScheduledServiceEarnings'),
		listTimeCards: op('payroll.listTimeCards'),
		listTips: op('payroll.listTips'),
	},
	pickASpot: {
		createReservation: op('pickASpot.createReservation'),
		deleteReservation: op('pickASpot.deleteReservation'),
		getClass: op('pickASpot.getClass'),
		getReservation: op('pickASpot.getReservation'),
		listClasses: op('pickASpot.listClasses'),
	},
	sales: {
		checkoutShoppingCart: op('sales.checkoutShoppingCart'),
		completeCheckoutShoppingCart: op('sales.completeCheckoutShoppingCart'),
		getGiftCardBalance: op('sales.getGiftCardBalance'),
		getPurchaseContractStatus: op('sales.getPurchaseContractStatus'),
		initiateCheckoutShoppingCart: op('sales.initiateCheckoutShoppingCart'),
		initiatePurchaseContract: op('sales.initiatePurchaseContract'),
		list: op('sales.list'),
		listAcceptedCardTypes: op('sales.listAcceptedCardTypes'),
		listAlternativePaymentMethods: op('sales.listAlternativePaymentMethods'),
		listContracts: op('sales.listContracts'),
		listCustomPaymentMethods: op('sales.listCustomPaymentMethods'),
		listGiftCards: op('sales.listGiftCards'),
		listPackages: op('sales.listPackages'),
		listProducts: op('sales.listProducts'),
		listProductsInventory: op('sales.listProductsInventory'),
		listServices: op('sales.listServices'),
		listTransactions: op('sales.listTransactions'),
		purchaseAccountCredit: op('sales.purchaseAccountCredit'),
		purchaseContract: op('sales.purchaseContract'),
		purchaseGiftCard: op('sales.purchaseGiftCard'),
		returnSale: op('sales.returnSale'),
		updatePricingOption: op('sales.updatePricingOption'),
		updateProductPrice: op('sales.updateProductPrice'),
		updateProducts: op('sales.updateProducts'),
		updateSaleDate: op('sales.updateSaleDate'),
		updateServices: op('sales.updateServices'),
		validatePromoCode: op('sales.validatePromoCode'),
	},
	sites: {
		addClientIndex: op('sites.addClientIndex'),
		addPromoCode: op('sites.addPromoCode'),
		deactivatePromoCode: op('sites.deactivatePromoCode'),
		getActivationCode: op('sites.getActivationCode'),
		getLiabilityWaiver: op('sites.getLiabilityWaiver'),
		list: op('sites.list'),
		listCategories: op('sites.listCategories'),
		listGenders: op('sites.listGenders'),
		listLocations: op('sites.listLocations'),
		listMemberships: op('sites.listMemberships'),
		listMobileProviders: op('sites.listMobileProviders'),
		listPaymentTypes: op('sites.listPaymentTypes'),
		listPrograms: op('sites.listPrograms'),
		listPromoCodes: op('sites.listPromoCodes'),
		listProspectStages: op('sites.listProspectStages'),
		listRelationships: op('sites.listRelationships'),
		listResourceAvailabilities: op('sites.listResourceAvailabilities'),
		listResources: op('sites.listResources'),
		listSessionTypes: op('sites.listSessionTypes'),
		updateClientIndex: op('sites.updateClientIndex'),
	},
	staff: {
		add: op('staff.add'),
		addAvailability: op('staff.addAvailability'),
		assignSessionType: op('staff.assignSessionType'),
		getImageUrl: op('staff.getImageUrl'),
		getPermissions: op('staff.getPermissions'),
		list: op('staff.list'),
		listSalesReps: op('staff.listSalesReps'),
		listSessionTypes: op('staff.listSessionTypes'),
		update: op('staff.update'),
		updatePermissions: op('staff.updatePermissions'),
	},
	webhookSubscriptions: {
		create: op('webhookSubscriptions.create'),
		deactivate: op('webhookSubscriptions.deactivate'),
		get: op('webhookSubscriptions.get'),
		getMetrics: op('webhookSubscriptions.getMetrics'),
		list: op('webhookSubscriptions.list'),
		update: op('webhookSubscriptions.update'),
	},
} as const;

export const mindbodyEndpointSchemas = {
	'appointments.add': mindbodySchemaEntry('appointments.add'),
	'appointments.addAddOn': mindbodySchemaEntry('appointments.addAddOn'),
	'appointments.addAvailabilities': mindbodySchemaEntry(
		'appointments.addAvailabilities',
	),
	'appointments.deleteAddOn': mindbodySchemaEntry('appointments.deleteAddOn'),
	'appointments.deleteAvailability': mindbodySchemaEntry(
		'appointments.deleteAvailability',
	),
	'appointments.getOptions': mindbodySchemaEntry('appointments.getOptions'),
	'appointments.list': mindbodySchemaEntry('appointments.list'),
	'appointments.listActiveSessionTimes': mindbodySchemaEntry(
		'appointments.listActiveSessionTimes',
	),
	'appointments.listAddOns': mindbodySchemaEntry('appointments.listAddOns'),
	'appointments.listAvailableDates': mindbodySchemaEntry(
		'appointments.listAvailableDates',
	),
	'appointments.listBookableItems': mindbodySchemaEntry(
		'appointments.listBookableItems',
	),
	'appointments.listScheduleItems': mindbodySchemaEntry(
		'appointments.listScheduleItems',
	),
	'appointments.listUnavailabilities': mindbodySchemaEntry(
		'appointments.listUnavailabilities',
	),
	'appointments.removeFromWaitlist': mindbodySchemaEntry(
		'appointments.removeFromWaitlist',
	),
	'appointments.update': mindbodySchemaEntry('appointments.update'),
	'appointments.updateAvailability': mindbodySchemaEntry(
		'appointments.updateAvailability',
	),
	'classes.addClient': mindbodySchemaEntry('classes.addClient'),
	'classes.addSchedule': mindbodySchemaEntry('classes.addSchedule'),
	'classes.cancel': mindbodySchemaEntry('classes.cancel'),
	'classes.list': mindbodySchemaEntry('classes.list'),
	'classes.listCourses': mindbodySchemaEntry('classes.listCourses'),
	'classes.listDescriptions': mindbodySchemaEntry('classes.listDescriptions'),
	'classes.listSchedules': mindbodySchemaEntry('classes.listSchedules'),
	'classes.listSemesters': mindbodySchemaEntry('classes.listSemesters'),
	'classes.listVisits': mindbodySchemaEntry('classes.listVisits'),
	'classes.listWaitlistEntries': mindbodySchemaEntry(
		'classes.listWaitlistEntries',
	),
	'classes.removeClient': mindbodySchemaEntry('classes.removeClient'),
	'classes.removeClients': mindbodySchemaEntry('classes.removeClients'),
	'classes.removeFromWaitlist': mindbodySchemaEntry(
		'classes.removeFromWaitlist',
	),
	'classes.substituteTeacher': mindbodySchemaEntry('classes.substituteTeacher'),
	'classes.update': mindbodySchemaEntry('classes.update'),
	'classes.updateSchedule': mindbodySchemaEntry('classes.updateSchedule'),
	'classes.updateScheduleNotes': mindbodySchemaEntry(
		'classes.updateScheduleNotes',
	),
	'clients.acceptLiabilityWaiver': mindbodySchemaEntry(
		'clients.acceptLiabilityWaiver',
	),
	'clients.add': mindbodySchemaEntry('clients.add'),
	'clients.addArrival': mindbodySchemaEntry('clients.addArrival'),
	'clients.addContactLog': mindbodySchemaEntry('clients.addContactLog'),
	'clients.addDirectDebitInfo': mindbodySchemaEntry(
		'clients.addDirectDebitInfo',
	),
	'clients.addFormulaNote': mindbodySchemaEntry('clients.addFormulaNote'),
	'clients.copyCreditCard': mindbodySchemaEntry('clients.copyCreditCard'),
	'clients.deleteContactLog': mindbodySchemaEntry('clients.deleteContactLog'),
	'clients.deleteDirectDebitInfo': mindbodySchemaEntry(
		'clients.deleteDirectDebitInfo',
	),
	'clients.deleteFormulaNote': mindbodySchemaEntry('clients.deleteFormulaNote'),
	'clients.getCompleteInfo': mindbodySchemaEntry('clients.getCompleteInfo'),
	'clients.getDirectDebitInfo': mindbodySchemaEntry(
		'clients.getDirectDebitInfo',
	),
	'clients.list': mindbodySchemaEntry('clients.list'),
	'clients.listAccountBalances': mindbodySchemaEntry(
		'clients.listAccountBalances',
	),
	'clients.listActiveMemberships': mindbodySchemaEntry(
		'clients.listActiveMemberships',
	),
	'clients.listActiveMembershipsForClients': mindbodySchemaEntry(
		'clients.listActiveMembershipsForClients',
	),
	'clients.listContactLogTypes': mindbodySchemaEntry(
		'clients.listContactLogTypes',
	),
	'clients.listContactLogs': mindbodySchemaEntry('clients.listContactLogs'),
	'clients.listContracts': mindbodySchemaEntry('clients.listContracts'),
	'clients.listCrossRegionalAssociations': mindbodySchemaEntry(
		'clients.listCrossRegionalAssociations',
	),
	'clients.listCustomFields': mindbodySchemaEntry('clients.listCustomFields'),
	'clients.listDuplicates': mindbodySchemaEntry('clients.listDuplicates'),
	'clients.listFormulaNotes': mindbodySchemaEntry('clients.listFormulaNotes'),
	'clients.listIndexes': mindbodySchemaEntry('clients.listIndexes'),
	'clients.listPurchases': mindbodySchemaEntry('clients.listPurchases'),
	'clients.listReferralTypes': mindbodySchemaEntry('clients.listReferralTypes'),
	'clients.listRequiredFields': mindbodySchemaEntry(
		'clients.listRequiredFields',
	),
	'clients.listRewards': mindbodySchemaEntry('clients.listRewards'),
	'clients.listSchedule': mindbodySchemaEntry('clients.listSchedule'),
	'clients.listServices': mindbodySchemaEntry('clients.listServices'),
	'clients.listVisits': mindbodySchemaEntry('clients.listVisits'),
	'clients.merge': mindbodySchemaEntry('clients.merge'),
	'clients.sendAutoEmail': mindbodySchemaEntry('clients.sendAutoEmail'),
	'clients.sendPasswordResetEmail': mindbodySchemaEntry(
		'clients.sendPasswordResetEmail',
	),
	'clients.suspendContract': mindbodySchemaEntry('clients.suspendContract'),
	'clients.terminateContract': mindbodySchemaEntry('clients.terminateContract'),
	'clients.update': mindbodySchemaEntry('clients.update'),
	'clients.updateContactLog': mindbodySchemaEntry('clients.updateContactLog'),
	'clients.updateContractAutopays': mindbodySchemaEntry(
		'clients.updateContractAutopays',
	),
	'clients.updateRewards': mindbodySchemaEntry('clients.updateRewards'),
	'clients.updateService': mindbodySchemaEntry('clients.updateService'),
	'clients.updateVisit': mindbodySchemaEntry('clients.updateVisit'),
	'clients.uploadDocument': mindbodySchemaEntry('clients.uploadDocument'),
	'clients.uploadPhoto': mindbodySchemaEntry('clients.uploadPhoto'),
	'enrollments.addClient': mindbodySchemaEntry('enrollments.addClient'),
	'enrollments.addSchedule': mindbodySchemaEntry('enrollments.addSchedule'),
	'enrollments.list': mindbodySchemaEntry('enrollments.list'),
	'enrollments.updateSchedule': mindbodySchemaEntry(
		'enrollments.updateSchedule',
	),
	'payroll.listCommissions': mindbodySchemaEntry('payroll.listCommissions'),
	'payroll.listScheduledServiceEarnings': mindbodySchemaEntry(
		'payroll.listScheduledServiceEarnings',
	),
	'payroll.listTimeCards': mindbodySchemaEntry('payroll.listTimeCards'),
	'payroll.listTips': mindbodySchemaEntry('payroll.listTips'),
	'pickASpot.createReservation': mindbodySchemaEntry(
		'pickASpot.createReservation',
	),
	'pickASpot.deleteReservation': mindbodySchemaEntry(
		'pickASpot.deleteReservation',
	),
	'pickASpot.getClass': mindbodySchemaEntry('pickASpot.getClass'),
	'pickASpot.getReservation': mindbodySchemaEntry('pickASpot.getReservation'),
	'pickASpot.listClasses': mindbodySchemaEntry('pickASpot.listClasses'),
	'sales.checkoutShoppingCart': mindbodySchemaEntry(
		'sales.checkoutShoppingCart',
	),
	'sales.completeCheckoutShoppingCart': mindbodySchemaEntry(
		'sales.completeCheckoutShoppingCart',
	),
	'sales.getGiftCardBalance': mindbodySchemaEntry('sales.getGiftCardBalance'),
	'sales.getPurchaseContractStatus': mindbodySchemaEntry(
		'sales.getPurchaseContractStatus',
	),
	'sales.initiateCheckoutShoppingCart': mindbodySchemaEntry(
		'sales.initiateCheckoutShoppingCart',
	),
	'sales.initiatePurchaseContract': mindbodySchemaEntry(
		'sales.initiatePurchaseContract',
	),
	'sales.list': mindbodySchemaEntry('sales.list'),
	'sales.listAcceptedCardTypes': mindbodySchemaEntry(
		'sales.listAcceptedCardTypes',
	),
	'sales.listAlternativePaymentMethods': mindbodySchemaEntry(
		'sales.listAlternativePaymentMethods',
	),
	'sales.listContracts': mindbodySchemaEntry('sales.listContracts'),
	'sales.listCustomPaymentMethods': mindbodySchemaEntry(
		'sales.listCustomPaymentMethods',
	),
	'sales.listGiftCards': mindbodySchemaEntry('sales.listGiftCards'),
	'sales.listPackages': mindbodySchemaEntry('sales.listPackages'),
	'sales.listProducts': mindbodySchemaEntry('sales.listProducts'),
	'sales.listProductsInventory': mindbodySchemaEntry(
		'sales.listProductsInventory',
	),
	'sales.listServices': mindbodySchemaEntry('sales.listServices'),
	'sales.listTransactions': mindbodySchemaEntry('sales.listTransactions'),
	'sales.purchaseAccountCredit': mindbodySchemaEntry(
		'sales.purchaseAccountCredit',
	),
	'sales.purchaseContract': mindbodySchemaEntry('sales.purchaseContract'),
	'sales.purchaseGiftCard': mindbodySchemaEntry('sales.purchaseGiftCard'),
	'sales.returnSale': mindbodySchemaEntry('sales.returnSale'),
	'sales.updatePricingOption': mindbodySchemaEntry('sales.updatePricingOption'),
	'sales.updateProductPrice': mindbodySchemaEntry('sales.updateProductPrice'),
	'sales.updateProducts': mindbodySchemaEntry('sales.updateProducts'),
	'sales.updateSaleDate': mindbodySchemaEntry('sales.updateSaleDate'),
	'sales.updateServices': mindbodySchemaEntry('sales.updateServices'),
	'sales.validatePromoCode': mindbodySchemaEntry('sales.validatePromoCode'),
	'sites.addClientIndex': mindbodySchemaEntry('sites.addClientIndex'),
	'sites.addPromoCode': mindbodySchemaEntry('sites.addPromoCode'),
	'sites.deactivatePromoCode': mindbodySchemaEntry('sites.deactivatePromoCode'),
	'sites.getActivationCode': mindbodySchemaEntry('sites.getActivationCode'),
	'sites.getLiabilityWaiver': mindbodySchemaEntry('sites.getLiabilityWaiver'),
	'sites.list': mindbodySchemaEntry('sites.list'),
	'sites.listCategories': mindbodySchemaEntry('sites.listCategories'),
	'sites.listGenders': mindbodySchemaEntry('sites.listGenders'),
	'sites.listLocations': mindbodySchemaEntry('sites.listLocations'),
	'sites.listMemberships': mindbodySchemaEntry('sites.listMemberships'),
	'sites.listMobileProviders': mindbodySchemaEntry('sites.listMobileProviders'),
	'sites.listPaymentTypes': mindbodySchemaEntry('sites.listPaymentTypes'),
	'sites.listPrograms': mindbodySchemaEntry('sites.listPrograms'),
	'sites.listPromoCodes': mindbodySchemaEntry('sites.listPromoCodes'),
	'sites.listProspectStages': mindbodySchemaEntry('sites.listProspectStages'),
	'sites.listRelationships': mindbodySchemaEntry('sites.listRelationships'),
	'sites.listResourceAvailabilities': mindbodySchemaEntry(
		'sites.listResourceAvailabilities',
	),
	'sites.listResources': mindbodySchemaEntry('sites.listResources'),
	'sites.listSessionTypes': mindbodySchemaEntry('sites.listSessionTypes'),
	'sites.updateClientIndex': mindbodySchemaEntry('sites.updateClientIndex'),
	'staff.add': mindbodySchemaEntry('staff.add'),
	'staff.addAvailability': mindbodySchemaEntry('staff.addAvailability'),
	'staff.assignSessionType': mindbodySchemaEntry('staff.assignSessionType'),
	'staff.getImageUrl': mindbodySchemaEntry('staff.getImageUrl'),
	'staff.getPermissions': mindbodySchemaEntry('staff.getPermissions'),
	'staff.list': mindbodySchemaEntry('staff.list'),
	'staff.listSalesReps': mindbodySchemaEntry('staff.listSalesReps'),
	'staff.listSessionTypes': mindbodySchemaEntry('staff.listSessionTypes'),
	'staff.update': mindbodySchemaEntry('staff.update'),
	'staff.updatePermissions': mindbodySchemaEntry('staff.updatePermissions'),
	'webhookSubscriptions.create': mindbodySchemaEntry(
		'webhookSubscriptions.create',
	),
	'webhookSubscriptions.deactivate': mindbodySchemaEntry(
		'webhookSubscriptions.deactivate',
	),
	'webhookSubscriptions.get': mindbodySchemaEntry('webhookSubscriptions.get'),
	'webhookSubscriptions.getMetrics': mindbodySchemaEntry(
		'webhookSubscriptions.getMetrics',
	),
	'webhookSubscriptions.list': mindbodySchemaEntry('webhookSubscriptions.list'),
	'webhookSubscriptions.update': mindbodySchemaEntry(
		'webhookSubscriptions.update',
	),
} satisfies RequiredPluginEndpointSchemas<typeof mindbodyEndpointsNested>;

export const mindbodyEndpointMeta = {
	'appointments.add': {
		riskLevel: 'destructive',
		description:
			"A user token is required for this endpoint. To book an appointment, you must use a location ID, staff ID, client ID, session type ID, and the StartDateTime of the appointment. You can get most of this information using GET BookableItems. Note: Request deduplication is enabled for this endpoint. More information can be found in the Request Deduplication Page. Use the `X-RequestDeduplication-Skip` header to bypass deduplication if necessary. This may be useful in scenarios where you want to ensure a new appointment is created regardless of previous identical requests. Times are the business's local time. Books the appointment on the staff member's schedule; it can use up one of the client's pricing options. An email goes out only when SendEmail is true and the client has an email address and automatic emails set up. Test true validates without booking.",
	},
	'appointments.addAddOn': {
		riskLevel: 'destructive',
		description:
			"This endpoint books an add-on on top of an existing, regular appointment. To book an add-on, you must use an existing appointment ID and session type ID. You can get a session type ID using `GET AppointmentAddOns`. Books an add-on on the client's appointment, which can use up a pricing option. Test true validates without booking.",
	},
	'appointments.addAvailabilities': {
		riskLevel: 'destructive',
		description:
			'Add availabilities and unavailabilities for a staff member. Note: You must have a staff user token with the required permissions. PublicDisplay (Show by default) puts the availability on the online schedule, where clients see it and book into it; Mask shows it without the staff member, Hide keeps it off.',
	},
	'appointments.deleteAddOn': {
		riskLevel: 'destructive',
		description:
			'This endpoint can be used to early-cancel a booked appointment add-on. Cancels the booked add-on early.',
	},
	'appointments.deleteAvailability': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"This endpoint deletes the availability or unavailability. Note: You must have a staff user token with the required permissions. Removes the staff member's availability or unavailability; appointments can no longer be booked in it (or now can).",
	},
	'appointments.getOptions': {
		riskLevel: 'read',
		description:
			"Returns the site's appointment settings: whether online booking, staff requests and client notes are allowed, and similar options.",
	},
	'appointments.list': {
		riskLevel: 'read',
		description:
			'Lists booked appointments grouped by staff member, for a date range (startDate, endDate; today by default), optionally only some staff, locations, appointments or one client. Needs the staff login (staff_username and staff_password).',
	},
	'appointments.listActiveSessionTimes': {
		riskLevel: 'read',
		description:
			'This is not appointment availability but rather the active business hours for studios and which increments services can be booked at. See BookableItems for appointment availability. `ActiveSessionTimes` is the distinct union of those increments. When `SessionTypeIds` is supplied, `SessionTypeActiveSessionTimes` lists the increments for each requested session type. Pagination applies to `ActiveSessionTimes` only. Needs scheduleType or sessionTypeIds.',
	},
	'appointments.listAddOns': {
		riskLevel: 'read',
		description:
			'Lists the active appointment add-ons (extra services booked on top of an appointment), optionally only those one staff member offers (staffId). Book one with appointments.addAddOn.',
	},
	'appointments.listAvailableDates': {
		riskLevel: 'read',
		description:
			'Returns a list of dates to narrow down staff availability when booking. Dates are those which staff are scheduled to work and do not guarantee booking availabilities. After this call is made, use GET BookableItems to retrieve availabilities for specific dates before booking.',
	},
	'appointments.listBookableItems': {
		riskLevel: 'read',
		description:
			'Returns a list of availabilities with the information needed to book appointments. Availabilities include information such as the location and its amenities, staff members, programs, and session types. Recommended to use with GET AvailableDates to see what dates the staff is scheduled to work and narrow down the dates searched. Recommended to use with GET ActiveSessionTimes to see which increments each business allows for booking appointments. Notes: - With a wider range of dates, this call may take longer to return results. - With a higher number of request.sessionTypeIds, this call may take longer to return results.',
	},
	'appointments.listScheduleItems': {
		riskLevel: 'read',
		description:
			'Returns a list of schedule items, including appointments, availabilities, and unavailabilities. Unavailabilities are the times at which appointments cannot be booked, for example, on holidays or after hours when the business is closed.',
	},
	'appointments.listUnavailabilities': {
		riskLevel: 'read',
		description:
			'Lists the times staff cannot be booked (holidays, time off, after hours) in a date range, optionally for some staff.',
	},
	'appointments.removeFromWaitlist': {
		riskLevel: 'destructive',
		description:
			'Removes appointment requests from the waiting list, by their waitlist entry ids (waitlistEntryIds). Removes the appointment requests from the waiting list.',
	},
	'appointments.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'To update the information for a specific appointment, you must have a staff user token with the proper permissions. Note that you can only update the appointment’s `StartDateTime`, `EndDateTime`, `StaffId`, `Notes`, and `SessionTypeId`. Moves or changes the booked appointment, or cancels it (Execute). An email goes out only when SendEmail is true and the client has an email address and automatic emails set up.',
	},
	'appointments.updateAvailability': {
		riskLevel: 'destructive',
		description:
			'To update the information for a specific availability or unavailability of the staff. Note: You must have a staff user token with the required permissions. PublicDisplay can put the availability on the online schedule for clients (Show) or show it without the staff member (Mask).',
	},
	'classes.addClient': {
		riskLevel: 'destructive',
		description:
			"This endpoint adds a client to a class or to a class waiting list. To prevent overbooking a class or booking outside the schedule windows set forth by the business, it is necessary to first check the capacity level of the class (‘MaxCapacity’ and 'TotalBooked’) and the 'IsAvailable’ parameter by running the GetClasses REQUEST. It is helpful to use this endpoint in the following situations: * Use after calling `GET Clients` and `GET Classes` so that you are sure which client to book in which class. * If adding a client to a class from a waiting list, use this call after you call `GET WaitlistEntries` and determine the ID of the waiting list from which you are moving the client. * If adding a client to a class and using a pricing option that the client has already purchased, use this call after you call `GET ClientServices` to determine the ID of the pricing option that the client wants to use. If you add a client to a class and the client purchases a new pricing option, use `GET Services`, `GET Classes`, and then `POST CheckoutShoppingCart` in place of this call. This endpoint also supports cross-regional class bookings. If you want to perform a cross-regional class booking, set `CrossRegionalBooking` to `true`. This endpoint does not support adding a user to a waiting list using a cross-regional client pricing option(service). Cross-regional booking workflows do not support client service scheduling restrictions. When performing a cross-regional class booking, this endpoint loops through the first ten sites that the client is associated with, looks for client pricing options at each of those sites, and then uses the oldest client pricing option found.It is important to note that this endpoint only loops through a maximum of ten associated client sites. If a `ClientID` is associated with more than ten sites in an organization, this endpoint only loops through the first ten.If you know that a client has a client service at another site, you can specify that site using the `CrossRegionalBookingClientServiceSiteId` query parameter. If you perform a cross-regional booking, two additional fields are included in the `SessionType` object of the response: * `SiteID`, which specifies where the client service is coming from * `CrossRegionalBookingPerformed`, a Boolean field that is set to `true` As a prerequisite to using this endpoint, your `SourceName` must have been granted access to the organization to which the site belongs. Note: Request deduplication is enabled for this endpoint. More information can be found in the Request Deduplication Page. Use the `X-RequestDeduplication-Skip` header to bypass deduplication if necessary. This may be useful in scenarios where you want to ensure a new appointment is created regardless of previous identical requests. Books the client into the class (or its waiting list), which can use up one of their pricing options. With SendEmail true, the business's booking confirmation email goes to the client. Test true validates without booking.",
	},
	'classes.addSchedule': {
		riskLevel: 'destructive',
		description:
			"Adds a recurring class schedule: the class description, location, teacher, the days (DaySunday to DaySaturday), start and end time and date range; the classes it makes appear on the schedule. Answers with the new class and class instance ids. ShowToPublic (true by default) lets clients see the schedule's classes and book them online.",
	},
	'classes.cancel': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'This endpoint will cancel a single class from studio. Cancels the class for everyone booked in it. SendClientEmail and SendStaffEmail email the clients and the teacher about it.',
	},
	'classes.list': {
		riskLevel: 'read',
		description:
			"Lists scheduled classes: time, location, teacher, capacity, booked and waitlist counts, whether it is canceled or open online. Filter by date range (today by default), class, description, schedule, program, session type, semester, location or staff; clientId marks which ones the client can book. Times are the business's local time.",
	},
	'classes.listCourses': {
		riskLevel: 'read',
		description:
			'This endpoint will provide all the data related to courses depending on the access level. Note: The Authorization is an optional header.If Authorization header is not passed, the response will be masked else full response will be provided.',
	},
	'classes.listDescriptions': {
		riskLevel: 'read',
		description:
			'To find class descriptions associated with scheduled classes, pass `StaffId`, `StartClassDateTime`, `EndClassDateTime`, or `LocationId` in the request.',
	},
	'classes.listSchedules': {
		riskLevel: 'read',
		description:
			'Lists class schedules: the class description, location, teacher, days of the week, start and end time and date range of each recurring class. Filter by schedule, program, session type, location, staff or date range.',
	},
	'classes.listSemesters': {
		riskLevel: 'read',
		description: 'This endpoint retrieves the business class semesters.',
	},
	'classes.listVisits': {
		riskLevel: 'read',
		description:
			'Returns a list of visits that contain information for a specified class. On success, this request returns the class object in the response with a list of visits. If an invalid date is provided through the attribute LastModifiedDate the attribute will default to null. Livestream links are left out: they open the stream for whoever has them.',
	},
	'classes.listWaitlistEntries': {
		riskLevel: 'read',
		description:
			'Returns a list of waiting list entries for a specified class schedule or class. The request requires staff credentials and either a class schedule ID or class ID. Needs at least one of classIds, classScheduleIds, clientIds or waitlistEntryIds.',
	},
	'classes.removeClient': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Removes a client from a class (by ClientId or UniqueClientId), or cancels one visit (VisitId). LateCancel counts it as a late cancellation. Cancels the client's booking; LateCancel can count it as a late cancellation, which may cost the client a session or a fee. An email goes out only when SendEmail is true and the client has an email address and automatic emails set up.",
	},
	'classes.removeClients': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"This endpoint can be utilized for removing multiple clients from multiple classes in one request. Cancels each client's booking in each class. An email goes out only when SendEmail is true and the client has an email address and automatic emails set up.",
	},
	'classes.removeFromWaitlist': {
		riskLevel: 'destructive',
		description:
			'This endpoint does not return a response. If a call to this endpoint results in a 200 OK HTTP status code, then the call was successful. Removes the clients from the class waiting lists.',
	},
	'classes.substituteTeacher': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Puts a substitute teacher (StaffId) on one class instead of its scheduled teacher. OverrideConflicts books them even when they have another class then. Swaps the teacher on the class. SendClientEmail, SendOriginalTeacherEmail and SendSubstituteTeacherEmail email the clients and both teachers.',
	},
	'classes.update': {
		riskLevel: 'write',
		description:
			'This endpoint updates one or more editable properties of a class identified by the provided ClassId. Supported properties include class-level attributes such as the theme name and other configurable values supplied in the request payload. It is recommended to use this endpoint in the following scenarios: * When an existing class needs to be updated without creating a new class. * When modifying class metadata that affects how the class is displayed or categorized. The request must include a valid ClassId. If the ClassId is missing or less than or equal to zero, the request is rejected with a validation error. The request body is mapped into an internal update model and processed by the class engine. Only the properties provided in the request are updated. All other class attributes remain unchanged, subject to business rules and validation constraints. A successful request returns HTTP 202 Accepted, indicating that the update request has been accepted for processing. No response body is returned. As a prerequisite to calling this endpoint, the caller’s SourceName must be authorized to update class data for the site associated with the specified class.',
	},
	'classes.updateSchedule': {
		riskLevel: 'write',
		description:
			'Changes a recurring class schedule (by ClassId): its description, location, teacher, days, times or date range. Answers with the class and class instance ids.',
	},
	'classes.updateScheduleNotes': {
		riskLevel: 'write',
		description:
			"This endpoint updates the notes of class instances based on the schedule's schedule ID. Note: Every coming class instance for the given ScheduleID will have the notes updated the same way.",
	},
	'clients.acceptLiabilityWaiver': {
		riskLevel: 'destructive',
		description:
			"Records that the client accepted the business's current liability waiver, the same release that `UpdateClient` makes with `LiabilityRelease` set to `true`. This endpoint requires staff user credentials. * The agreement date is set by the server to the current business time. `ReleasedBy` is `0` for owner and admin credentials and the staff ID for staff credentials. * Only the client at the current business is released, the request is never propagated cross-regionally. The client's other profile fields, including `Active`, are not changed. * When the client already accepted the current waiver text (`LiabilityRelease` is `true` and the agreement date is not older than the waiver's last modification), nothing is changed and the current release is returned. The request is safe to retry. * A client who never accepted, whose acceptance expired, or who accepted an older text is released again. Errors: * `400 WaiverDisabled`: the business does not require a liability waiver or the waiver has no text. * `400 MissingRequiredFields`: `ClientId` is missing. * `404 ClientNotFound`: no client with this ID at the business. * `409 WaiverVersionOutdated`: the waiver changed after `WaiverVersionDateTime`. `Error.ModifiedDateTime` carries the current waiver's modification date in UTC. Get the current waiver with `GET site/liabilitywaiver` and ask the client to accept it again. Records, on the client's behalf, that they accepted the business's liability waiver.",
	},
	'clients.add': {
		riskLevel: 'destructive',
		description:
			'Starting the week of May 11th, 2020 all versions of the Public API will no longer allow duplicate clients to be created. This applies to both adding a client and updating a client record. A duplicate client is created when two profiles have the same first name, last name and email. Creates a new client record at the specified business. Passing a User Token as Authorization will create a client and respect Business Mode required fields. Omitting the token will create a client and respect Consumer Mode required fields. To make sure you are collecting all required pieces of information, first run GetRequired ClientFields. If you have purchased an Ultimate tier then this endpoint will automatically start showing new opportunity on Sales Pipeline. The response status can be "Success" or "PartialSuccess". When "PartialSuccess" is returned, only retry the failed non-critical operations, not the client creation itself. Adds a person to the business\'s client list with their contact details, and can store a credit card (ClientCreditCard) and opt them into emails and texts.',
	},
	'clients.addArrival': {
		riskLevel: 'destructive',
		description:
			'Marks a client as arrived for a specified location. A staff user token must be included with staff assigned the LaunchSignInScreen permission. When used on a site that is part of a region, the following additional logic will apply: * When a client exists within the region but not at the studio where the arrival is being logged, a local client record will be automatically created. * If the local client does not have an applicable local membership or pricing option, a membership or pricing option will be automatically used if it exists elsewhere within the region. Signs the client in at the location, which can use up a visit from one of their pricing options. Test true validates without signing in.',
	},
	'clients.addContactLog': {
		riskLevel: 'write',
		description:
			'Adds a contact log to a client: how they were contacted (ContactMethod), notes, a follow-up date, the staff member it is assigned to and its types. Nothing is sent to the client.',
	},
	'clients.addDirectDebitInfo': {
		riskLevel: 'destructive',
		description:
			"This endpoint adds direct debit info to a client’s account. This endpoint requires staff user credentials. Stores a bank account the business can debit for the client's autopays.",
	},
	'clients.addFormulaNote': {
		riskLevel: 'write',
		description:
			'This endpoint adds a formula note for a specified client or specified client appointment. A staff user token must be included with staff assigned permission to view client profile or have both ViewAppointmentDetails and ModifyAppointment permissions.',
	},
	'clients.copyCreditCard': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Copies the stored credit card of one client to another, across the sites of a region (SourceSiteId to TargetSiteId). Copies a client's stored credit card to another client, on this or another site of the region, who can then be charged with it.",
	},
	'clients.deleteContactLog': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'This endpoint deletes contactlog of client. This endpoint requires staff user credentials. The contact log is gone for good. Deleting a log that is already gone also succeeds.',
	},
	'clients.deleteDirectDebitInfo': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"This endpoint deletes direct debit info from a client’s account. This endpoint requires staff user credentials. Removes the client's stored bank account; autopays that use it stop working.",
	},
	'clients.deleteFormulaNote': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'This endpoint deletes an existing formula note. A staff user token must be included with staff assigned permission to view client profile or have both ViewAppointmentDetails and ModifyAppointment permissions. The note is gone for good.',
	},
	'clients.getCompleteInfo': {
		riskLevel: 'read',
		description:
			'This endpoint returns complete client information along with list of purchased services, contract details, membership details and arrival programs for a specific client. Stored credit card numbers are left out.',
	},
	'clients.getDirectDebitInfo': {
		riskLevel: 'destructive',
		description:
			"This endpoint returns direct debit info stored on a client's account. This endpoint requires staff user credentials. A null response from this endpoint indicates that the client has no usable direct debit information on their account.Use the POST AddClientDirectDebitInfo endpoint to add direct debit information to a client’s account. Returns null when the client has no direct debit details on file. The answer holds the client's bank account and routing numbers, so the call needs approval.",
	},
	'clients.list': {
		riskLevel: 'read',
		description:
			"Lists or searches the site's clients: name, contact details, status, membership, liability release, contact preferences and custom fields. searchText matches name, email, phone or barcode; clientIDs and uniqueIds fetch given clients; lastModifiedDate lists those changed since. Stored credit card numbers are left out. Needs the staff login (staff_username and staff_password). Without it Mindbody answers an empty list.",
	},
	'clients.listAccountBalances': {
		riskLevel: 'read',
		description:
			'Returns the account balances of up to 20 clients (clientIds) on a date (balanceDate, today by default).',
	},
	'clients.listActiveMemberships': {
		riskLevel: 'read',
		description:
			'Please note that client memberships with location restrictions can only be used to pay for scheduled services at the site to which they belong. Memberships with location restrictions can not be used to pay for scheduled services at other sites within an organization.',
	},
	'clients.listActiveMembershipsForClients': {
		riskLevel: 'read',
		description:
			'The endpoint returns a list of memberships for multiple clients we pass in query parameter. Please note that clients memberships with location restrictions can only be used to pay for scheduled services at the site to which they belong. Memberships with location restrictions can not be used to pay for scheduled services at other sites within an organization.',
	},
	'clients.listContactLogTypes': {
		riskLevel: 'read',
		description:
			'This endpoint contains a variety of filters that can return not just all contact logs, but also system-generated contact logs, contact logs assigned to specific staff members, and contact logs of specific types or subtypes.',
	},
	'clients.listContactLogs': {
		riskLevel: 'read',
		description:
			'This endpoint contains a variety of filters that can return not just all contact logs, but also system-generated contact logs, contact logs assigned to specific staff members, and contact logs of specific types or subtypes.',
	},
	'clients.listContracts': {
		riskLevel: 'read',
		description:
			'Lists the contracts a client bought: dates, autopay schedule, the items and whether it is suspended or terminated. crossRegionalLookup adds the other sites of the region.',
	},
	'clients.listCrossRegionalAssociations': {
		riskLevel: 'read',
		description:
			"Returns a list of sites that a particular client ID (also referred to as an RSSID) or a client email address is associated with in a cross-regional organization. Either the `ClientID` or `Email` parameter is required. If both are provided, the `ClientID` is used. Use this endpoint to retrieve information for other Public API endpoints, about the same client at multiple sites within an organization. To use this endpoint, your developer account must have been granted permission to the site's entire organization. Note that this endpoint does not work on the Developer Sandbox site, as it is not set up for cross-regional use cases. Needs clientId, email or uniqueClientId.",
	},
	'clients.listCustomFields': {
		riskLevel: 'read',
		description:
			"Lists the site's custom client fields: id, name and data type.",
	},
	'clients.listDuplicates': {
		riskLevel: 'read',
		description:
			"This endpoint gets client records that would be considered duplicates based on case-insensitive matching of the client's first name, last name, and email. For there to be results, all three parameters must match a client record. This endpoint requires staff user credentials. An empty `ClientDuplicates` object in the response from this endpoint indicates that there were no client records found that match the first name, last name, and email fields passed in. If one client record is returned, it is not a duplicate itself, but no other client record can be created or updated that would match this client's first name, last name, and email combination. If more than one client record is returned, these clients are duplicates of each other.We recommend discussing with the business how they would like to resolve duplicate records in the event the response contains more than one client record.Businesses can use the Merge Duplicate Clients tool in the Core Business Mode software to resolve the duplicate client records.",
	},
	'clients.listFormulaNotes': {
		riskLevel: 'read',
		description:
			'*QueryParams*: Enables to retrieve cross regional formula notes for a client, or for a specific appointment. The two parameters are optional, however at least one must be provided. This endpoint supports pagination.',
	},
	'clients.listIndexes': {
		riskLevel: 'read',
		description:
			'Client indexes are used to analyze client demographics. A business owner can set up different categories with sets of values which they can assign to each client. Client indexes are used in client searches, for tagging clients so that the owner can send mass emails to similar groups, and for many reports. For more information, see Client Indexes and Client Index Values (video tutorial).',
	},
	'clients.listPurchases': {
		riskLevel: 'read',
		description:
			'Gets a list of purchases made by a specific client. Gift card barcodes are left out: they spend the card for whoever has them.',
	},
	'clients.listReferralTypes': {
		riskLevel: 'read',
		description:
			'Gets a list of referral types. Referral types are options that new clients can choose to identify how they learned about the business. Referral types are typically used for the sign-up process.',
	},
	'clients.listRequiredFields': {
		riskLevel: 'read',
		description:
			'Gets the list of fields that a new client has to fill out in business mode, specifically for the sign-up process. `AddClient` and `UpdateClient` validate against these fields. This endpoint has no query parameters.',
	},
	'clients.listRewards': {
		riskLevel: 'read',
		description:
			"Returns a client's rewards points balance and the transactions (earned, redeemed) in a date range.",
	},
	'clients.listSchedule': {
		riskLevel: 'read',
		description:
			'This endpoint can be utilized to retrieve scheduled visits which is associated with the requested client. Livestream links are left out: they open the stream for whoever has them.',
	},
	'clients.listServices': {
		riskLevel: 'read',
		description:
			'Lists the pricing options a client (or several) bought: remaining visits, active and expiration dates, and the program. Filter by class, session type, program, location or date; showActiveOnly leaves out expired ones.',
	},
	'clients.listVisits': {
		riskLevel: 'read',
		description:
			"Lists a client's visits (booked classes and appointments) in a date range: the class or appointment, whether they signed in, late cancels and the pricing option that paid. unpaidsOnly lists only unpaid ones.",
	},
	'clients.merge': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Merges two clients (SourceClientId into TargetClientId): the source client's visits, purchases and history move to the target. Merges the source client into the target client and removes the source record; there is no unmerge.",
	},
	'clients.sendAutoEmail': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Sends a client one of the business's automatic emails: BusinessWelcomeEmail or ConsumerWelcomeEmail. Emails the client the business's welcome email (EmailType).",
	},
	'clients.sendPasswordResetEmail': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Sends a password reset email to the person with that email, first and last name. Emails the person a link to reset their Mindbody password.',
	},
	'clients.suspendContract': {
		riskLevel: 'destructive',
		description:
			"Suspends a client's contract from SuspensionStart, for Duration DurationUnit or open ended, with a suspension type, notes and an optional fee. Suspends the client's contract (its autopays and the membership it gives), optionally for a SuspensionFee.",
	},
	'clients.terminateContract': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"This endpoint terminates a client contract. This endpoint requires staff user credentials with TerminateClientContract permission. Ends the client's contract and its autopays on TerminationDate.",
	},
	'clients.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Starting the week of May 11th, 2020 all versions of the Public API will no longer allow duplicate clients to be created. This applies to both adding a client and updating a client record. A duplicate client is created when two profiles have the same first name, last name and email. Updates an existing client for a specific subscriber.Passing a User Token as Authorization respects Business Mode required fields.Omitting the token respects Consumer Mode required fields.To make sure you are collecting all required pieces of information, first run GetRequiredClientFields. . Use this endpoint as follows: * If you need to update the `ReferredBy` parameter, use this endpoint after calling `GET ClientReferralTypes`. * When updating a client's home location, use after calling `GET Locations`. * If you are updating a client's stored credit card, use after calling `GET AcceptedCardTypes` so that you can make sure the card is a type that is accepted at the subscriber. * If this endpoint is used on a cross-regional site, passing in a client's RSSID and email address creates a cross-regional link. This means that the client is created in cross-regional sites where the client does not exist and `GET CrossRegionalClientAssociations` returns all appropriate cross-regional sites. * When `CrossRegionalUpdate` is omitted or set to `true`, the client's updated information is propagated to all of the region's sites. If `CrossRegionalUpdate` is set to `false`, only the local client is updated. * Important: Starting in June 2025, the fields RSSID, Prefix, Name, Email, Birthday, Phone, and Address will automatically update cross-regionally when changed, regardless of the CrossRegionalUpdate setting. The update is rolling out on a per customer basis and is expected to complete to all customers by September 2025. Note that the following items cannot be updated for a cross-regional client: * `ClientCreditCard`.`CardId` * `ClientIndexes` * `ClientRelationships` * `CustomClientFields` * `SalesReps` * `SendAccountEmails` * `SendAccountTexts` * `SendPromotionalEmails` * `SendPromotionalTexts` * `SendScheduleEmails` * `SendScheduleTexts` * `Gender` (for site custom values) Custom client Gender options can only be created with non-cross-regional requests. ### Updating a stored credit card with `CardId` `ClientCreditCard` accepts an optional `CardId`: the ID of a card already held in Mindbody's payment vault, as returned when that card was collected. Supplying it makes that card the client's card on file without sending the card number again. Card metafields (expiration, last four, card type) are resolved from the identified card when it is stored — not from the card that was previously on file. This is only available when the feature has been enabled for your business or integration. If it has not been, a request containing `CardId` is rejected; it is never treated as a raw-card update and the `CardId` is never ignored. When using `CardId`: * `CrossRegionalUpdate` must be set to `false`. `CardId` updates the local site only, so it is listed alongside the other fields that cannot be updated across a region: a cross-regional request that supplies it is rejected with `ValidationFailed` and asks you to make the update at each individual site. Note that `CrossRegionalUpdate` defaults to `true` when omitted, so it must be sent explicitly. * The following fields describe the card itself and must be omitted, because the card is already stored. Sending any of them alongside `CardId` returns an error naming the fields that conflicted, and nothing is written: * `CardHolder` * `CardNumber` * `ExpMonth` * `ExpYear` * `LastFour` * `PostalCode` * `CardType` * `Address`, `City` and `State` may be supplied and are applied to the stored card. Any billing detail you do not supply keeps the value it already had. * If the client has no card on file, the request adds one rather than returning an error. * A `CardId` request never deletes the card on file. Omitting `CardNumber` deletes the stored card only on the existing raw-card flow; when `CardId` is present it is read as a request to attach the identified card. * `CardId` is request-only and is never returned on the response. The response `ClientCreditCard` describes the card on file (masked number, last four, expiry, brand, billing address) without echoing the vault id. Requests that do not contain a `CardId` are unaffected by all of the above and behave exactly as they did before. If you have purchased an Ultimate tier then this endpoint will automatically start showing a new opportunity on Sales Pipeline.It will create a new opportunity if the current request modify the contact as follows:: * You need to update the `IsProspect` parameter, to `true`. * You need to update the `ProspectStage`.`Description parameter`, to `New Lead`. Updates made to any inactive clients will automatically reactivate the client unless the `Acive` property is explicitly set to `false` in the request body. Overwrites the client's details, contact preferences and stored credit card (ClientCreditCard); the old values are not kept.",
	},
	'clients.updateContactLog': {
		riskLevel: 'write',
		description:
			'Updates a contact log (Id): its text, contact name and method, follow-up date, assigned staff member, completion, comments and types. Send ContactMethod again: Mindbody refuses an update without it.',
	},
	'clients.updateContractAutopays': {
		riskLevel: 'destructive',
		description:
			"Changes the autopays of a client's contract from AutopayStartDate to AutopayEndDate: the Amount, or the item (ProductId to ReplaceWithProductId). Changes the amount or item the client's contract autopays charge.",
	},
	'clients.updateRewards': {
		riskLevel: 'destructive',
		description:
			"Earns or redeems rewards points for a given client, based on site settings. Cross regional rewards are not supported at this time. Earns or redeems the client's rewards points.",
	},
	'clients.updateService': {
		riskLevel: 'destructive',
		description:
			"Updates the active date and/or expiration date of a client pricing option. This request requires staff user credentials. If the active date is modified, the expiration date is also modified accordingly. If the expiration date is modified, the active date is unchanged. Changes when the client's pricing option is active and expires.",
	},
	'clients.updateVisit': {
		riskLevel: 'destructive',
		description:
			"Updates a client's visit (VisitId): signs them in (SignedIn), marks it a makeup, changes the pricing option that pays for it (ClientServiceId), or cancels or late cancels it (Execute). Changes the client's visit: signs them in, marks a makeup, moves it to another pricing option or cancels it (Execute). An email goes out only when SendEmail is true and the client has an email address and automatic emails set up.",
	},
	'clients.uploadDocument': {
		riskLevel: 'destructive',
		description:
			"Uploads a document file for a specific client. Returns a string representation of the image byte array. The maximum size file that can be uploaded is 4MB. Adds the file to the client's profile, where the business's staff can open it.",
	},
	'clients.uploadPhoto': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Uploads a client’s profile photo. The maximum file size is 4 MB and acceptable file types are: * bmp * jpeg * gif * tiff * png. Replaces the client's profile photo.",
	},
	'enrollments.addClient': {
		riskLevel: 'destructive',
		description:
			'Enrolls a client in an enrollment (a workshop or course, ClassScheduleId): all its sessions, or from EnrollDateForward on, or chosen open dates (EnrollOpen), or onto the waiting list. Enrolls the client in the course sessions, which can use up their pricing options. An email goes out only when SendEmail is true and the client has an email address and automatic emails set up. Test true validates without enrolling.',
	},
	'enrollments.addSchedule': {
		riskLevel: 'destructive',
		description:
			'Adds an enrollment schedule (a workshop or course): the class description, location, teacher, days, times and date range. Answers with the new ids. ShowToPublic (true by default) lets clients see the workshop or course and enroll online.',
	},
	'enrollments.list': {
		riskLevel: 'read',
		description:
			'Returns a list of enrollments. An enrollment is a service, such as a workshop or an event, that a staff member offers to multiple students, who commit to coming to all or most of the scheduled sessions. Enrollments typically run for a limited time only. When a user token is not passed with the request or the passed user token has insufficient viewing permissions, only the following staff data is returned in the response: * FirstName * LastName * Id * Bio * DisplayName * ImageUrl.',
	},
	'enrollments.updateSchedule': {
		riskLevel: 'write',
		description:
			'Changes an enrollment schedule (by ClassId): its description, location, teacher, days, times or date range.',
	},
	'payroll.listCommissions': {
		riskLevel: 'read',
		description:
			'A staff authorization token is not required for this endpoint, but if one is passed, its permissions are honored. Depending on the access permissions configured for the staff member whose token is passed, the endpoint returns either only the payroll information for that staff member or it returns the payroll information for all staff members.',
	},
	'payroll.listScheduledServiceEarnings': {
		riskLevel: 'read',
		description:
			'A staff authorization token is not required for this endpoint, but if one is passed, its permissions are honored. Depending on the access permissions configured for the staff member whose token is passed, the endpoint returns either only the payroll information for that staff member or it returns the payroll information for all staff members. Note that if a staff member is not paid for a class, earnings of zero are returned by this endpoint. Note that this endpoint calculates both bonus and no-reg rates for assistants.These rates are not supported by the Payroll report in the web interface. Note that this endpoint returns both the teacher’s adjusted rate and the assistant’s pay rate when the assistant is paid by the teacher.The Payroll report in the web interface only returns the teacher’s adjusted rate.',
	},
	'payroll.listTimeCards': {
		riskLevel: 'read',
		description:
			'This endpoint returns information for all locations. The View reports for all locations permission is not supported for staff auth tokens.',
	},
	'payroll.listTips': {
		riskLevel: 'read',
		description:
			'A staff authorization token is not required for this endpoint, but if one is passed, its permissions are honored. Depending on the access permissions configured for the staff member whose token is passed, the endpoint returns either only the payroll information for that staff member or it returns the payroll information for all staff members. This endpoint returns information for all locations.The View reports for all locations permission is not supported for staff auth tokens.',
	},
	'pickASpot.createReservation': {
		riskLevel: 'destructive',
		description:
			'Reserves a spot in a pick-a-spot class for a client who is already booked in it (ReservationExternalId is the class visit id). AutoAssignSpot picks a free spot. Reserves the spot in the class for the client.',
	},
	'pickASpot.deleteReservation': {
		riskLevel: 'destructive',
		description:
			"Deletes a pick-a-spot reservation. Frees the client's reserved spot.",
	},
	'pickASpot.getClass': {
		riskLevel: 'read',
		description:
			'Returns one pick-a-spot class: its room layout, spots and which are reserved.',
	},
	'pickASpot.getReservation': {
		riskLevel: 'read',
		description:
			'Returns a pick-a-spot reservation: the class, the client (MemberExternalId), the spot and whether it is confirmed.',
	},
	'pickASpot.listClasses': {
		riskLevel: 'read',
		description:
			"Lists the site's pick-a-spot classes (classes where clients choose a spot in the room), with their room, spots and capacity. Pages with PageNumber and PageSize in the answer.",
	},
	'sales.checkoutShoppingCart': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'This endpoint provides a wide range of functionality. For example, you can use it when a client purchases new pricing options, retail products, packages, and tips. You can also combine purchasing a new pricing option and many other functions, such as booking a client into a class, booking a new appointment for a client, enrolling a client into an enrollment or course, or reconciling an unpaid, already booked appointment or class. Use this call when a client purchases: * a pricing option, after calling `GET Services` and choosing a specific pricing option’s ID * a retail product, after calling `GET Products` and choosing a specific retail product’s ID * a package, after calling `GET Packages` and choosing a specific package’s ID * a tip to give to a staff member, after calling `GET Staff` and choosing a specific staff member ID, and the amount that the client wants to tip The documentation provides explanations of the request body and response, as well as the cart item metadata, payment item metadata, and purchased cart items. This endpoint had been updated to support Strong Customer Authentication (SCA). Note : Protect yourself from processor fees and credit card fraud.Remember to always protect your web forms that leverage POST CheckoutShoppingCart, POST PurchaseContract or POST PurchaseGiftCard with a CAPTCHA!. Charges the client for the cart: a stored or new credit card, account credit, a gift card or another payment method, and gives them the pricing options, products or packages. With SendEmail true the client gets a receipt. Test true checks the cart and its totals without a sale.',
	},
	'sales.completeCheckoutShoppingCart': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'This endpoint complements the InitiateCheckoutShoppintCart endpoint. Please visit its documentation to understand further. The currently supported alternative payments are: - iDEAL | Wero - Apple Pay - Bancontact - Google Pay How to use : InitiateCheckoutShoppingCart and CompleteCheckoutShoppingCart endpoints work together. InitiateCheckoutShoppingCart endpoint will capture the intent to perform a checkout, and return a redirect URL for the end user to make the payment. Once the payment concludes, the end user will be redirected back to the PaymentAuthenticationCallbackUrl, which was provided while invoking the InitiateCheckoutShoppingCart endpoint. You can then invoke the CompleteCheckoutShoppingCart endpoint to complete the remaining checkout activities and obtain the CheckoutShoppingCartResponse. For a comprehensive guide, follow this tutorial: Checkout Shopping Cart Using Alternative Payments Notes: - This endpoint is only available for Studios on MBPS (Mindbody Payments) with Stripe payment processor. - Protect yourself from processor fees. Remember to always protect your web forms that leverage POST InitiateCheckoutShoppingCart or POST CompleteCheckoutShoppingCart with a CAPTCHA!. Completes the sale started with sales.initiateCheckoutShoppingCart once the client has paid, giving them the items.',
	},
	'sales.getGiftCardBalance': {
		riskLevel: 'read',
		description:
			'Returns the remaining balance of a gift card, by its barcode.',
	},
	'sales.getPurchaseContractStatus': {
		riskLevel: 'read',
		description:
			'Fetches the status of an initiate purchase contract given accessToken. This endpoint complements the `Initiate Purchase Contract Using Alternative Payments` endpoint. `Initiate Purchase Contract Using Alternative Payments` endpoint will capture the intent to purchase a contract, and return a redirect URL for the end user to make the payment. Once the payment concludes, the end user will be redirected back to the PaymentAuthenticationCallbackUrl, which was provided while invoking the `Initiate Purchase Contract Using Alternative Payments` endpoint. You can then invoke this endpoint to obtain the `PurchaseContractResponse`. For a comprehensive guide, follow this tutorial: Purchase a Contract The currently supported alternative payments are: - iDEAL | Wero - Apple Pay - Bancontact - Google Pay.',
	},
	'sales.initiateCheckoutShoppingCart': {
		riskLevel: 'destructive',
		description:
			'This endpoint provides a wide range of functionality. For example, you can use it when a client purchases new pricing options, retail products, packages, and tips. You can also combine purchasing a new pricing option and many other functions, such as booking a client into a class, booking a new appointment for a client, enrolling a client into an enrollment or course, or reconciling an unpaid, already booked appointment or class. Use this call when a client purchases: * a pricing option, after calling `GET Services` and choosing a specific pricing option’s ID * a retail product, after calling `GET Products` and choosing a specific retail product’s ID * a package, after calling `GET Packages` and choosing a specific package’s ID * a tip to give to a staff member, after calling `GET Staff` and choosing a specific staff member ID, and the amount that the client wants to tip The documentation provides explanations of the request body and response, as well as the cart item metadata, payment item metadata, and purchased cart items. The currently supported alternative payments are: - iDEAL | Wero - Apple Pay - Bancontact - Google Pay How to use : InitiateCheckoutShoppingCart and CompleteCheckoutShoppingCart endpoints work together. InitiateCheckoutShoppingCart endpoint will capture the intent to perform a checkout, and return a redirect URL for the end user to make the payment. Once the payment concludes, the end user will be redirected back to the PaymentAuthenticationCallbackUrl, which was provided while invoking the InitiateCheckoutShoppingCart endpoint. You can then invoke the CompleteCheckoutShoppingCart endpoint to complete the remaining checkout activities and obtain the CheckoutShoppingCartResponse. For a comprehensive guide, follow this tutorial: Checkout Shopping Cart Using Alternative Payments Notes: - This endpoint is only available for Studios on MBPS (Mindbody Payments) with Stripe payment processor. - This endpoint only supports the online store location (LocationId = 98). If LocationId is not provided, it will default to 98. - Product purchases are currently not supported on the online store location. - This endpoint only supports those payment methods as obtained from the GetAlternativePaymentMethods endpoint. - Protect yourself from processor fees. Remember to always protect your web forms that leverage POST InitiateCheckoutShoppingCart or POST CompleteCheckoutShoppingCart with a CAPTCHA!. Starts a sale paid with an alternative payment method (iDEAL, Apple Pay, Google Pay and others): the client pays on the returned page. With SendEmail true the client gets a receipt.',
	},
	'sales.initiatePurchaseContract': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Allows a client to sign up for a contract or autopay using the information returned from the `GET Contracts` endpoint. The client can pay with allowed alternative and local payment methods returned from `Get Alternative Payment Method`. The client must exist at the site specified before this call is made. The currently supported alternative payments are: - iDEAL | Wero - Apple Pay - Bancontact - Google Pay For a comprehensive guide, follow this tutorial: Purchase a Contract Notes: - This endpoint is only available for Studios on MBPS (Mindbody Payments) with Stripe payment processor. - This endpoint only supports the online store location (LocationId = 98). If LocationId is not provided, it will default to 98. - This endpoint only supports those payment methods as obtained from the GetAlternativePaymentMethods endpoint. - Protect yourself from processor fees and credit card fraud. Remember to always protect your web forms that leverage POST CheckoutShoppingCart, POST PurchaseContract or POST PurchaseGiftCard with a CAPTCHA!. Signs the client up for a contract paid with an alternative payment method; its autopays follow. SendNotifications (default true) emails and texts the client.',
	},
	'sales.list': {
		riskLevel: 'read',
		description:
			'Lists completed sales in a date range: the client, items, payments, discounts and location. Filter by sale id or payment method. Gift card barcodes are left out: they spend the card for whoever has them.',
	},
	'sales.listAcceptedCardTypes': {
		riskLevel: 'read',
		description:
			'Gets a list of card types that the site accepts. You can also use `GET Sites` to return the Site object, which contains individual accepted card types for requested sites. This endpoint has no query parameters.The response returns a list of strings. Possible values are: * Visa * MasterCard * Discover * AMEX.',
	},
	'sales.listAlternativePaymentMethods': {
		riskLevel: 'read',
		description:
			'Get alternative and local payment methods that are allowed for a site. These payment methods can later be used in `Initiate Checkout Shopping Cart Using Alternative Payments` and `Initiate Purchase Contract Using Alternative Payments` to make the payment. The currently supported alternative payments are: - iDEAL | Wero - Apple Pay - Bancontact - Google Pay Notes: - This endpoint is only available for Studios on MBPS (Mindbody Payments) with Stripe payment processor. - This endpoint only supports the online store location (LocationId = 98). If LocationId is not provided, it will default to 98.',
	},
	'sales.listContracts': {
		riskLevel: 'read',
		description:
			'Returns the contracts and autopay options that are available on a location-by-location basis. Depending on the configurations established by the site, this endpoint returns options that can be used to sign up clients for recurring payments for services offered by the business.',
	},
	'sales.listCustomPaymentMethods': {
		riskLevel: 'read',
		description:
			"Lists the site's custom payment methods (for example a house account), usable in sales.checkoutShoppingCart.",
	},
	'sales.listGiftCards': {
		riskLevel: 'read',
		description: 'Returns information about gift cards that can be purchased.',
	},
	'sales.listPackages': {
		riskLevel: 'read',
		description:
			'A package is typically used to combine multiple services and/or products into a single offering. Staff members can check out multiple appointments while selling the package, and can discount the items included. For example, a spa might bundle a massage, a pedicure, a manicure, a facial, and a few selected beauty products into a package.',
	},
	'sales.listProducts': {
		riskLevel: 'read',
		description:
			'Lists the retail products for sale: name, price, online price, tax, colors and sizes. Filter by product, category, subcategory, search text or whether they sell online; locationId prices the tax for that location.',
	},
	'sales.listProductsInventory': {
		riskLevel: 'read',
		description:
			'Returns the stock of retail products per location: units in stock, reorder level and cost. Filter by product, barcode or location.',
	},
	'sales.listServices': {
		riskLevel: 'read',
		description:
			'Lists the pricing options for sale: price, online price, session count, the program and session types they pay for. Filter by class, schedule, program, session type, location or staff.',
	},
	'sales.listTransactions': {
		riskLevel: 'read',
		description:
			'This endpoint returns a list of transaction details of processed sales.',
	},
	'sales.purchaseAccountCredit': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Allows a client to purchase account credit from a business. Charges the client for account credit. With SendEmailReceipt true the client gets a receipt. Test true validates without a sale.',
	},
	'sales.purchaseContract': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Allows a client to sign up for a contract or autopay using the information returned from the `GET Contracts` endpoint. The client can pay with a new credit card or with a stored credit card. The client must exist at the site specified before this call is made. This endpoint allows a developer to specify whether a client pays now or pays on the `StartDate`. If you are building a client-facing experience, you should talk with the business owner to understand the owner’s policies before you give clients a choice of the two payment types. This endpoint also allows a developer to specify a `ProrateDate`. If the date is passed, the Totals returned will always include the pro-rate amount for instant payment, like: - `FirstPaymentOccurs` = `Instant` =&gt; returns instant payment total for the contract + pro-rate amount. - `FirstPaymentOccurs` = `StartDate` =&gt; returns pro-rate amount + contract amount requiring instant payment. The rest of the contract will be due on `StartDate`. - Pro-rate amount payment on `StartDate` is not supported by this endpoint. This endpoint has been updated to support Strong Customer Authentication (SCA). Note: Protect yourself from processor fees and credit card fraud. Remember to always protect your web forms that leverage POST CheckoutShoppingCart, POST PurchaseContract or POST PurchaseGiftCard with a CAPTCHA!. Signs the client up for a contract and charges the card or account credit for it; its autopays follow. SendNotifications (default true) emails and texts the client. Test true validates without a sale.',
	},
	'sales.purchaseGiftCard': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Allows a client to purchase a gift card from a business in a variety of designs. The card can be emailed to the recipient on a specific day, and a card title and a personal message can be added. Note Protect yourself from processor fees and credit card fraud.Remember to always protect your web forms that leverage POST CheckoutShoppingCart, POST PurchaseContract or POST PurchaseGiftCard with a CAPTCHA!. Charges the purchaser for a gift card, which can be emailed to RecipientEmail on DeliveryDate. With SendEmailReceipt true the purchaser gets a receipt. Test true validates without a sale.',
	},
	'sales.returnSale': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Return a comped sale for a specified sale ID in business mode. The sale is returnable only if it is a sale of a service, product or gift card and it has not been used. Currently, only the comp payment method is supported. Returns the comped sale: the client loses what it gave them.',
	},
	'sales.updatePricingOption': {
		riskLevel: 'destructive',
		description:
			"Updates a pricing option (ProductId): name, price, online price, session count, whether it sells online, its revenue category and locations, or discontinues it. Changes the pricing option's name, price, session count and where it is sold.",
	},
	'sales.updateProductPrice': {
		riskLevel: 'destructive',
		description:
			"This endpoint updates the retail price and an online price for a product. Passing at least one of them is mandatory. Changes the product's price and online price.",
	},
	'sales.updateProducts': {
		riskLevel: 'destructive',
		description:
			'Changes the price and online price of retail products, by barcode, and answers with the updated products. Changes the price and online price of the products.',
	},
	'sales.updateSaleDate': {
		riskLevel: 'destructive',
		description:
			"Moves a sale (SaleID) to another date (SaleDate) and answers with the sale. Moves the sale to another date, which changes the business's sales reports.",
	},
	'sales.updateServices': {
		riskLevel: 'destructive',
		description:
			'Changes the price and online price of pricing options, by barcode. UpdateContractPrices and UpdateAutopayPrices carry the new price to existing contracts and autopays from AutopayUpdateFromDate. Changes the price and online price of the pricing options, and with UpdateContractPrices or UpdateAutopayPrices what existing contracts and autopays charge.',
	},
	'sales.validatePromoCode': {
		riskLevel: 'read',
		description:
			"Returns whether the code can be used, and its discount. Nothing is written or held. Requires a staff level or higher user token. A rejected code is a 200 with `IsValid` false, a `ReasonCode` and a `Message`. A valid verdict does not guarantee the checkout: - For some businesses `POST CheckoutShoppingCart` applies its own promo code rules. - A one-time code is not held, so another buyer can use it first. - Item sale rules (for example, sold online) are not checked. - Package IDs are not accepted: send the `ProductId` of each service. - Contract purchases are not covered. A one-time code in use in another checkout is reported as `CodeOnHold`. Send your checkout's `CartId`, or your own hold is reported that way too. Errors: - 400 `MissingRequiredFields` or `InvalidParameter`: incomplete or wrong request, such as an unknown client. - 400 `InvalidLocation`: the `LocationId` does not exist or is not active. - 403 `DeniedAccess`: no staff level or higher user token. - 503 `ServiceUnavailable`: the code could not be checked. Retry after the `Retry-After` header.",
	},
	'sites.addClientIndex': {
		riskLevel: 'write',
		description:
			'Creates a new client index record at the specified business. This endpoint requires staff user credentials.',
	},
	'sites.addPromoCode': {
		riskLevel: 'destructive',
		description:
			'Creates a new promocode record at the specified business. This endpoint requires staff user credentials. This staff memeber should have enabled the Set up promotions / Semester discounts staff permission. The code takes money off purchases for whoever uses it.',
	},
	'sites.deactivatePromoCode': {
		riskLevel: 'destructive',
		description:
			'Deactivates an existing promocode record at the specified business. This endpoint requires staff user credentials. This staff memeber should have enabled the Set up promotions / Semester discounts staff permission. The code stops working for everyone who has it.',
	},
	'sites.getActivationCode': {
		riskLevel: 'read',
		description:
			'Before you can use this endpoint, MINDBODY must approve your developer account for live access. If you have finished testing in the sandbox and are ready to begin working with MINDBODY customers, log into your account and request to go live. See Accessing Business Data From MINDBODY for more information about the activation code and how to use it. Once you are approved, this endpoint returns an activation code.This endpoint supports only one site per call. The site owner opens the activation link and signs in to give your developer account access to the site.',
	},
	'sites.getLiabilityWaiver': {
		riskLevel: 'read',
		description:
			"Gets Liability Waiver content at the specified business. This endpoint requires staff user credentials. The response also includes whether the business requires clients to accept the waiver (`ShowLiability`), when the waiver was last modified in UTC (`ModifiedDateTime`, null when unknown), and how long a client's acceptance stays valid (`ExpireAfter` and `ExpireAfterUnit`, both null when acceptances never expire).",
	},
	'sites.list': {
		riskLevel: 'read',
		description:
			'Gets a list of sites that the developer has permission to view. * Passing in no `SiteIds` returns all sites that the developer has access to. * Passing in one `SiteIds` returns more detailed information about the specified site. Important Behavior Notice: When calling GetSites without specifying a SiteId, or when passing multiple SiteIds, the response will include only limited data for each site. This is expected behavior designed to help identify accessible sites without returning full site-level configuration details. To retrieve complete information for a specific site, please make a separate GetSites request using a single SiteId. This design helps reduce payload size for multi-site queries, but we recognize it may require additional requests when full detail is needed. If your integration depends on full site-level data, we recommend retrieving the list of site IDs first, then querying each one individually as needed. The sandbox site is -99.',
	},
	'sites.listCategories': {
		riskLevel: 'read',
		description:
			'Lists the revenue categories and their subcategories for products and services.',
	},
	'sites.listGenders': {
		riskLevel: 'read',
		description:
			'The endpoint returns a list of configured client gender options for a site. Custom gender options are assignable to client genders only. Currently, custom values returned from this endpoint cannot be used as input for other endpoints to specify the genders of staff or client preferences.',
	},
	'sites.listLocations': {
		riskLevel: 'read',
		description:
			"Lists the business's locations: address, phone, coordinates, tax rates, amenities and whether they have classes.",
	},
	'sites.listMemberships': {
		riskLevel: 'read',
		description:
			"Lists the site's memberships: name, priority and the discounts they give.",
	},
	'sites.listMobileProviders': {
		riskLevel: 'read',
		description:
			'Get the list of mobile providers that are supported by the business.',
	},
	'sites.listPaymentTypes': {
		riskLevel: 'read',
		description:
			'Lists the payment types the site takes (cash, check, custom ones), active or all.',
	},
	'sites.listPrograms': {
		riskLevel: 'read',
		description:
			'Lists the programs (service categories) offered: classes, appointments or enrollments (scheduleType), optionally only those bookable online.',
	},
	'sites.listPromoCodes': {
		riskLevel: 'destructive',
		description:
			'Gets a list of promocodes at the specified business. This endpoint requires staff user credentials. This staff member should have enabled the Set up promotions / Semester discounts staff permission. The answer holds the promo codes themselves, which take money off for whoever uses them, so the call needs approval like sites.addPromoCode.',
	},
	'sites.listProspectStages': {
		riskLevel: 'read',
		description:
			'Get the list of prospect stages that represent the prospect stage options for prospective clients.',
	},
	'sites.listRelationships': {
		riskLevel: 'read',
		description: 'This endpoint retrieves the business site relationships.',
	},
	'sites.listResourceAvailabilities': {
		riskLevel: 'read',
		description:
			'Lists when resources (rooms, equipment) are available, in a date range, by resource, location, program or schedule type.',
	},
	'sites.listResources': {
		riskLevel: 'read',
		description:
			'Lists the resources (rooms, equipment) used for classes and appointments, by location, program or schedule type; includeInactive adds inactive ones.',
	},
	'sites.listSessionTypes': {
		riskLevel: 'read',
		description:
			'Lists the session types (the kinds of class or appointment, with their default length and program), optionally only those bookable online or in some programs.',
	},
	'sites.updateClientIndex': {
		riskLevel: 'write',
		description:
			'Updates an exisitng client index record at the specified business. This endpoint requires staff user credentials.',
	},
	'staff.add': {
		riskLevel: 'destructive',
		description:
			'Adds a staff member: name (required), contact details, bio, address, the locations they can sign in at, whether they appear on the online schedule and teach classes or appointments. Adds a staff member to the business; with LoginLocations and a permission group they can sign in to it.',
	},
	'staff.addAvailability': {
		riskLevel: 'write',
		description:
			'Adds an availability (IsAvailability true) or unavailability for a staff member: the days of the week, start and end time, date range, programs and location.',
	},
	'staff.assignSessionType': {
		riskLevel: 'destructive',
		description:
			"Sets a staff member's length, prep and finish time and pay rate for an appointment session type, and whether they offer it (Active). Sets the staff member's pay rate (PayRateType, PayRateAmount) for the session type.",
	},
	'staff.getImageUrl': {
		riskLevel: 'read',
		description:
			'Retrieves the available image URLs for a specified staff member, including desktop and mobile versions. The resolution of these images is determined by the Mindbody product at the time the image is uploaded. Staff images are automatically resized within Core (typically around 200×151 pixels), and this endpoint surfaces only the stored versions. The API does not resize or limit the images itself . For more information about how image sizes are managed in Mindbody product, refer to the related support article: link here.',
	},
	'staff.getPermissions': {
		riskLevel: 'read',
		description:
			'Returns the permission group of a staff member and the permissions it gives. Needs the staff login (staff_username and staff_password).',
	},
	'staff.list': {
		riskLevel: 'read',
		description:
			'When a user token is not passed with the request or the passed user token has insufficient viewing permissions, only the following staff data is returned in the response: * FirstName * LastName * Id * Bio * DisplayName * ImageUrl * EmpID.',
	},
	'staff.listSalesReps': {
		riskLevel: 'read',
		description:
			'Lists the staff members marked as sales reps, with their sales rep numbers.',
	},
	'staff.listSessionTypes': {
		riskLevel: 'read',
		description:
			'Gets a list of active session types for a specific staff member. A staff user token must be included with staff assigned the ManageStaffPayRates permission.',
	},
	'staff.update': {
		riskLevel: 'destructive',
		description:
			"Updates a staff member (ID): name, contact details, bio, address, sign-in locations and online schedule settings. Only the fields sent change. Overwrites the staff member's details, the locations they can sign in at and their availability on the online schedule.",
	},
	'staff.updatePermissions': {
		riskLevel: 'destructive',
		description:
			'Moves a staff member into a permission group (PermissionGroupName). Puts the staff member in another permission group, which changes what they can see and do in the business (X38).',
	},
	'webhookSubscriptions.create': {
		riskLevel: 'destructive',
		description:
			"Creates a webhook subscription for the developer account: the events (eventIds), the URL (webhookUrl, HTTPS, answering HEAD and POST) and eventSchemaVersion 1. It starts as PendingActivation: set status Active with webhookSubscriptions.update. The signature key Mindbody returns is stored on this tenant as its webhook secret and left out of the result (signatureKeyStored says whether it was). Acts on the developer account, not only this business: a subscription sends its events for every business linked to the developer account, and Mindbody deactivates it for all of them when its URL stops answering 2xx. Deliveries for the other businesses verify only with a key in the plugin's webhookSecret option, which every tenant checks. Mindbody sends every matching event, with client and sale details, to webhookUrl once the subscription is activated (X63).",
	},
	'webhookSubscriptions.deactivate': {
		riskLevel: 'destructive',
		description:
			'Deactivates a webhook subscription. Mindbody stops sending events to its URL; PATCH status Active turns it on again. Acts on the developer account, not only this business: a subscription sends its events for every business linked to the developer account, and Mindbody deactivates it for all of them when its URL stops answering 2xx.',
	},
	'webhookSubscriptions.get': {
		riskLevel: 'read',
		description:
			'Returns one webhook subscription: events, URL, status and when it changed. Acts on the developer account, not only this business: a subscription sends its events for every business linked to the developer account, and Mindbody deactivates it for all of them when its URL stops answering 2xx.',
	},
	'webhookSubscriptions.getMetrics': {
		riskLevel: 'read',
		description:
			'Returns delivery counts for each webhook subscription of the developer account: messages attempted, delivered, undelivered and failed, and its status. Acts on the developer account, not only this business: a subscription sends its events for every business linked to the developer account, and Mindbody deactivates it for all of them when its URL stops answering 2xx.',
	},
	'webhookSubscriptions.list': {
		riskLevel: 'read',
		description:
			'Lists the webhook subscriptions of the developer account: events, URL, status and reference id. Answers 401 developerAccountNotActive until Mindbody approves the developer account for live access. Acts on the developer account, not only this business: a subscription sends its events for every business linked to the developer account, and Mindbody deactivates it for all of them when its URL stops answering 2xx.',
	},
	'webhookSubscriptions.update': {
		riskLevel: 'destructive',
		description:
			'Updates a webhook subscription: status (Active to start or restart deliveries, DeactivatedByUser to stop), events, URL or reference id. Acts on the developer account, not only this business: a subscription sends its events for every business linked to the developer account, and Mindbody deactivates it for all of them when its URL stops answering 2xx. Can point the subscription at another webhookUrl, change its events, or activate it (status Active), after which Mindbody sends events there.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof mindbodyEndpointsNested>;
