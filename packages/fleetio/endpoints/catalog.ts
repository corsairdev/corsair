// Generated with endpoints/operation-types.ts from Fleetio's OpenAPI spec:
// one entry per operation in fleetio-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { fleetioSchemaEntry } from './openapi-schema';
import { createFleetioOperation as op } from './operations';

export const fleetioEndpointsNested = {
	accidents: {
		create: op('accidents.create'),
		delete: op('accidents.delete'),
		get: op('accidents.get'),
		list: op('accidents.list'),
		update: op('accidents.update'),
	},
	accounts: {
		list: op('accounts.list'),
	},
	acquisitions: {
		create: op('acquisitions.create'),
		delete: op('acquisitions.delete'),
		get: op('acquisitions.get'),
		list: op('acquisitions.list'),
		update: op('acquisitions.update'),
	},
	axleConfigTemplates: {
		list: op('axleConfigTemplates.list'),
	},
	axleConfigs: {
		create: op('axleConfigs.create'),
		get: op('axleConfigs.get'),
		list: op('axleConfigs.list'),
	},
	chargingEntries: {
		create: op('chargingEntries.create'),
		delete: op('chargingEntries.delete'),
		get: op('chargingEntries.get'),
		list: op('chargingEntries.list'),
		update: op('chargingEntries.update'),
	},
	comments: {
		create: op('comments.create'),
		delete: op('comments.delete'),
		get: op('comments.get'),
		list: op('comments.list'),
		update: op('comments.update'),
	},
	contactRenewalReminders: {
		create: op('contactRenewalReminders.create'),
		delete: op('contactRenewalReminders.delete'),
		get: op('contactRenewalReminders.get'),
		list: op('contactRenewalReminders.list'),
		update: op('contactRenewalReminders.update'),
	},
	contactRenewalTypes: {
		create: op('contactRenewalTypes.create'),
		delete: op('contactRenewalTypes.delete'),
		get: op('contactRenewalTypes.get'),
		list: op('contactRenewalTypes.list'),
		update: op('contactRenewalTypes.update'),
	},
	contacts: {
		archive: op('contacts.archive'),
		create: op('contacts.create'),
		delete: op('contacts.delete'),
		get: op('contacts.get'),
		list: op('contacts.list'),
		listArchived: op('contacts.listArchived'),
		restore: op('contacts.restore'),
		search: op('contacts.search'),
		searchArchived: op('contacts.searchArchived'),
		update: op('contacts.update'),
	},
	customFields: {
		list: op('customFields.list'),
	},
	customObjectTemplates: {
		create: op('customObjectTemplates.create'),
		delete: op('customObjectTemplates.delete'),
		get: op('customObjectTemplates.get'),
		list: op('customObjectTemplates.list'),
		update: op('customObjectTemplates.update'),
	},
	customObjects: {
		create: op('customObjects.create'),
		delete: op('customObjects.delete'),
		get: op('customObjects.get'),
		list: op('customObjects.list'),
		update: op('customObjects.update'),
	},
	equipment: {
		archive: op('equipment.archive'),
		create: op('equipment.create'),
		delete: op('equipment.delete'),
		get: op('equipment.get'),
		list: op('equipment.list'),
		restore: op('equipment.restore'),
		update: op('equipment.update'),
	},
	equipmentAssignments: {
		create: op('equipmentAssignments.create'),
		list: op('equipmentAssignments.list'),
		unassign: op('equipmentAssignments.unassign'),
	},
	equipmentLocationEntries: {
		create: op('equipmentLocationEntries.create'),
		delete: op('equipmentLocationEntries.delete'),
		get: op('equipmentLocationEntries.get'),
		list: op('equipmentLocationEntries.list'),
		update: op('equipmentLocationEntries.update'),
	},
	equipmentStatuses: {
		create: op('equipmentStatuses.create'),
		delete: op('equipmentStatuses.delete'),
		get: op('equipmentStatuses.get'),
		list: op('equipmentStatuses.list'),
		update: op('equipmentStatuses.update'),
	},
	equipmentTypes: {
		create: op('equipmentTypes.create'),
		delete: op('equipmentTypes.delete'),
		get: op('equipmentTypes.get'),
		list: op('equipmentTypes.list'),
		update: op('equipmentTypes.update'),
	},
	expenseEntries: {
		create: op('expenseEntries.create'),
		delete: op('expenseEntries.delete'),
		get: op('expenseEntries.get'),
		list: op('expenseEntries.list'),
		update: op('expenseEntries.update'),
	},
	expenseEntryTypes: {
		create: op('expenseEntryTypes.create'),
		delete: op('expenseEntryTypes.delete'),
		get: op('expenseEntryTypes.get'),
		list: op('expenseEntryTypes.list'),
		update: op('expenseEntryTypes.update'),
	},
	faultRules: {
		create: op('faultRules.create'),
		delete: op('faultRules.delete'),
		get: op('faultRules.get'),
		list: op('faultRules.list'),
		update: op('faultRules.update'),
	},
	faults: {
		create: op('faults.create'),
		delete: op('faults.delete'),
		get: op('faults.get'),
		list: op('faults.list'),
		update: op('faults.update'),
	},
	fuelEntries: {
		create: op('fuelEntries.create'),
		delete: op('fuelEntries.delete'),
		get: op('fuelEntries.get'),
		list: op('fuelEntries.list'),
		update: op('fuelEntries.update'),
	},
	fuelTypes: {
		create: op('fuelTypes.create'),
		delete: op('fuelTypes.delete'),
		get: op('fuelTypes.get'),
		list: op('fuelTypes.list'),
		update: op('fuelTypes.update'),
	},
	groups: {
		create: op('groups.create'),
		delete: op('groups.delete'),
		get: op('groups.get'),
		list: op('groups.list'),
		update: op('groups.update'),
	},
	imports: {
		getResults: op('imports.getResults'),
		list: op('imports.list'),
	},
	inspectionForms: {
		get: op('inspectionForms.get'),
		list: op('inspectionForms.list'),
	},
	inspectionSchedules: {
		get: op('inspectionSchedules.get'),
		list: op('inspectionSchedules.list'),
	},
	inventoryAdjustmentReasons: {
		list: op('inventoryAdjustmentReasons.list'),
	},
	inventoryJournalEntries: {
		create: op('inventoryJournalEntries.create'),
		get: op('inventoryJournalEntries.get'),
		list: op('inventoryJournalEntries.list'),
	},
	issuePriorities: {
		get: op('issuePriorities.get'),
		list: op('issuePriorities.list'),
	},
	issues: {
		close: op('issues.close'),
		create: op('issues.create'),
		delete: op('issues.delete'),
		get: op('issues.get'),
		list: op('issues.list'),
		reopen: op('issues.reopen'),
		resolve: op('issues.resolve'),
		update: op('issues.update'),
	},
	labels: {
		create: op('labels.create'),
		list: op('labels.list'),
	},
	meterEntries: {
		create: op('meterEntries.create'),
		delete: op('meterEntries.delete'),
		get: op('meterEntries.get'),
		list: op('meterEntries.list'),
		update: op('meterEntries.update'),
	},
	motorPoolReservations: {
		approve: op('motorPoolReservations.approve'),
		cancel: op('motorPoolReservations.cancel'),
		checkOut: op('motorPoolReservations.checkOut'),
		complete: op('motorPoolReservations.complete'),
		create: op('motorPoolReservations.create'),
		deny: op('motorPoolReservations.deny'),
		get: op('motorPoolReservations.get'),
		list: op('motorPoolReservations.list'),
		return: op('motorPoolReservations.return'),
		update: op('motorPoolReservations.update'),
	},
	partLocationDetailInventorySets: {
		list: op('partLocationDetailInventorySets.list'),
	},
	partLocationDetails: {
		list: op('partLocationDetails.list'),
	},
	partLocations: {
		list: op('partLocations.list'),
	},
	parts: {
		archive: op('parts.archive'),
		create: op('parts.create'),
		delete: op('parts.delete'),
		get: op('parts.get'),
		list: op('parts.list'),
		listArchived: op('parts.listArchived'),
		restore: op('parts.restore'),
		update: op('parts.update'),
	},
	paymentProfiles: {
		list: op('paymentProfiles.list'),
	},
	places: {
		create: op('places.create'),
		delete: op('places.delete'),
		get: op('places.get'),
		list: op('places.list'),
		update: op('places.update'),
	},
	purchaseDetails: {
		delete: op('purchaseDetails.delete'),
		get: op('purchaseDetails.get'),
		list: op('purchaseDetails.list'),
	},
	purchaseOrderLineItems: {
		create: op('purchaseOrderLineItems.create'),
		delete: op('purchaseOrderLineItems.delete'),
		get: op('purchaseOrderLineItems.get'),
		list: op('purchaseOrderLineItems.list'),
		update: op('purchaseOrderLineItems.update'),
	},
	purchaseOrders: {
		approve: op('purchaseOrders.approve'),
		close: op('purchaseOrders.close'),
		create: op('purchaseOrders.create'),
		delete: op('purchaseOrders.delete'),
		get: op('purchaseOrders.get'),
		list: op('purchaseOrders.list'),
		purchase: op('purchaseOrders.purchase'),
		reject: op('purchaseOrders.reject'),
		submitForApproval: op('purchaseOrders.submitForApproval'),
		undoPurchase: op('purchaseOrders.undoPurchase'),
		update: op('purchaseOrders.update'),
	},
	recordSets: {
		list: op('recordSets.list'),
	},
	repairOrderNotificationPolicies: {
		create: op('repairOrderNotificationPolicies.create'),
		delete: op('repairOrderNotificationPolicies.delete'),
		get: op('repairOrderNotificationPolicies.get'),
		list: op('repairOrderNotificationPolicies.list'),
		update: op('repairOrderNotificationPolicies.update'),
	},
	roles: {
		create: op('roles.create'),
		delete: op('roles.delete'),
		get: op('roles.get'),
		list: op('roles.list'),
		update: op('roles.update'),
	},
	serviceEntries: {
		create: op('serviceEntries.create'),
		delete: op('serviceEntries.delete'),
		get: op('serviceEntries.get'),
		list: op('serviceEntries.list'),
		update: op('serviceEntries.update'),
	},
	serviceEntryLineItem: {
		create: op('serviceEntryLineItem.create'),
	},
	serviceEntryLineItems: {
		delete: op('serviceEntryLineItems.delete'),
		get: op('serviceEntryLineItems.get'),
		list: op('serviceEntryLineItems.list'),
		update: op('serviceEntryLineItems.update'),
	},
	serviceReminders: {
		create: op('serviceReminders.create'),
		delete: op('serviceReminders.delete'),
		get: op('serviceReminders.get'),
		list: op('serviceReminders.list'),
		update: op('serviceReminders.update'),
	},
	serviceTasks: {
		create: op('serviceTasks.create'),
		delete: op('serviceTasks.delete'),
		get: op('serviceTasks.get'),
		list: op('serviceTasks.list'),
		update: op('serviceTasks.update'),
	},
	submittedInspectionForms: {
		delete: op('submittedInspectionForms.delete'),
		get: op('submittedInspectionForms.get'),
		list: op('submittedInspectionForms.list'),
	},
	tires: {
		create: op('tires.create'),
		get: op('tires.get'),
		list: op('tires.list'),
		update: op('tires.update'),
	},
	users: {
		getCurrent: op('users.getCurrent'),
	},
	vehicle: {
		listFuelEntries: op('vehicle.listFuelEntries'),
	},
	vehicleAssignments: {
		create: op('vehicleAssignments.create'),
		delete: op('vehicleAssignments.delete'),
		get: op('vehicleAssignments.get'),
		list: op('vehicleAssignments.list'),
		unassign: op('vehicleAssignments.unassign'),
		update: op('vehicleAssignments.update'),
	},
	vehicleRenewalReminders: {
		create: op('vehicleRenewalReminders.create'),
		delete: op('vehicleRenewalReminders.delete'),
		get: op('vehicleRenewalReminders.get'),
		list: op('vehicleRenewalReminders.list'),
		update: op('vehicleRenewalReminders.update'),
	},
	vehicleRenewalTypes: {
		create: op('vehicleRenewalTypes.create'),
		delete: op('vehicleRenewalTypes.delete'),
		get: op('vehicleRenewalTypes.get'),
		list: op('vehicleRenewalTypes.list'),
		update: op('vehicleRenewalTypes.update'),
	},
	vehicleStatusChanges: {
		list: op('vehicleStatusChanges.list'),
	},
	vehicleStatuses: {
		create: op('vehicleStatuses.create'),
		delete: op('vehicleStatuses.delete'),
		get: op('vehicleStatuses.get'),
		list: op('vehicleStatuses.list'),
		update: op('vehicleStatuses.update'),
	},
	vehicleTypes: {
		create: op('vehicleTypes.create'),
		delete: op('vehicleTypes.delete'),
		get: op('vehicleTypes.get'),
		list: op('vehicleTypes.list'),
		update: op('vehicleTypes.update'),
	},
	vehicleWarranties: {
		create: op('vehicleWarranties.create'),
		delete: op('vehicleWarranties.delete'),
		get: op('vehicleWarranties.get'),
		list: op('vehicleWarranties.list'),
		update: op('vehicleWarranties.update'),
	},
	vehicles: {
		archive: op('vehicles.archive'),
		create: op('vehicles.create'),
		delete: op('vehicles.delete'),
		get: op('vehicles.get'),
		getCurrentAssignment: op('vehicles.getCurrentAssignment'),
		getPurchaseDetails: op('vehicles.getPurchaseDetails'),
		list: op('vehicles.list'),
		listArchived: op('vehicles.listArchived'),
		listLinkedVehicles: op('vehicles.listLinkedVehicles'),
		listMeterEntries: op('vehicles.listMeterEntries'),
		listServiceEntries: op('vehicles.listServiceEntries'),
		listVehicleAssignments: op('vehicles.listVehicleAssignments'),
		restore: op('vehicles.restore'),
		search: op('vehicles.search'),
		searchArchived: op('vehicles.searchArchived'),
		update: op('vehicles.update'),
	},
	vehiclesIssues: {
		list: op('vehiclesIssues.list'),
	},
	vehiclesLocationEntries: {
		create: op('vehiclesLocationEntries.create'),
		delete: op('vehiclesLocationEntries.delete'),
		get: op('vehiclesLocationEntries.get'),
		list: op('vehiclesLocationEntries.list'),
		update: op('vehiclesLocationEntries.update'),
	},
	vendors: {
		archive: op('vendors.archive'),
		create: op('vendors.create'),
		delete: op('vendors.delete'),
		get: op('vendors.get'),
		list: op('vendors.list'),
		listArchived: op('vendors.listArchived'),
		restore: op('vendors.restore'),
		update: op('vendors.update'),
	},
	vmrsReasonForRepairs: {
		list: op('vmrsReasonForRepairs.list'),
	},
	watchers: {
		list: op('watchers.list'),
		search: op('watchers.search'),
		unwatch: op('watchers.unwatch'),
		watch: op('watchers.watch'),
	},
	webhookEvents: {
		get: op('webhookEvents.get'),
		list: op('webhookEvents.list'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		list: op('webhooks.list'),
		update: op('webhooks.update'),
	},
	workOrderLineItem: {
		create: op('workOrderLineItem.create'),
	},
	workOrderLineItems: {
		delete: op('workOrderLineItems.delete'),
		get: op('workOrderLineItems.get'),
		list: op('workOrderLineItems.list'),
		update: op('workOrderLineItems.update'),
	},
	workOrderStatuses: {
		get: op('workOrderStatuses.get'),
		list: op('workOrderStatuses.list'),
	},
	workOrders: {
		create: op('workOrders.create'),
		delete: op('workOrders.delete'),
		get: op('workOrders.get'),
		list: op('workOrders.list'),
		update: op('workOrders.update'),
	},
} as const;

export const fleetioEndpointSchemas = {
	'accidents.create': fleetioSchemaEntry('accidents.create'),
	'accidents.delete': fleetioSchemaEntry('accidents.delete'),
	'accidents.get': fleetioSchemaEntry('accidents.get'),
	'accidents.list': fleetioSchemaEntry('accidents.list'),
	'accidents.update': fleetioSchemaEntry('accidents.update'),
	'accounts.list': fleetioSchemaEntry('accounts.list'),
	'acquisitions.create': fleetioSchemaEntry('acquisitions.create'),
	'acquisitions.delete': fleetioSchemaEntry('acquisitions.delete'),
	'acquisitions.get': fleetioSchemaEntry('acquisitions.get'),
	'acquisitions.list': fleetioSchemaEntry('acquisitions.list'),
	'acquisitions.update': fleetioSchemaEntry('acquisitions.update'),
	'axleConfigTemplates.list': fleetioSchemaEntry('axleConfigTemplates.list'),
	'axleConfigs.create': fleetioSchemaEntry('axleConfigs.create'),
	'axleConfigs.get': fleetioSchemaEntry('axleConfigs.get'),
	'axleConfigs.list': fleetioSchemaEntry('axleConfigs.list'),
	'chargingEntries.create': fleetioSchemaEntry('chargingEntries.create'),
	'chargingEntries.delete': fleetioSchemaEntry('chargingEntries.delete'),
	'chargingEntries.get': fleetioSchemaEntry('chargingEntries.get'),
	'chargingEntries.list': fleetioSchemaEntry('chargingEntries.list'),
	'chargingEntries.update': fleetioSchemaEntry('chargingEntries.update'),
	'comments.create': fleetioSchemaEntry('comments.create'),
	'comments.delete': fleetioSchemaEntry('comments.delete'),
	'comments.get': fleetioSchemaEntry('comments.get'),
	'comments.list': fleetioSchemaEntry('comments.list'),
	'comments.update': fleetioSchemaEntry('comments.update'),
	'contactRenewalReminders.create': fleetioSchemaEntry(
		'contactRenewalReminders.create',
	),
	'contactRenewalReminders.delete': fleetioSchemaEntry(
		'contactRenewalReminders.delete',
	),
	'contactRenewalReminders.get': fleetioSchemaEntry(
		'contactRenewalReminders.get',
	),
	'contactRenewalReminders.list': fleetioSchemaEntry(
		'contactRenewalReminders.list',
	),
	'contactRenewalReminders.update': fleetioSchemaEntry(
		'contactRenewalReminders.update',
	),
	'contactRenewalTypes.create': fleetioSchemaEntry(
		'contactRenewalTypes.create',
	),
	'contactRenewalTypes.delete': fleetioSchemaEntry(
		'contactRenewalTypes.delete',
	),
	'contactRenewalTypes.get': fleetioSchemaEntry('contactRenewalTypes.get'),
	'contactRenewalTypes.list': fleetioSchemaEntry('contactRenewalTypes.list'),
	'contactRenewalTypes.update': fleetioSchemaEntry(
		'contactRenewalTypes.update',
	),
	'contacts.archive': fleetioSchemaEntry('contacts.archive'),
	'contacts.create': fleetioSchemaEntry('contacts.create'),
	'contacts.delete': fleetioSchemaEntry('contacts.delete'),
	'contacts.get': fleetioSchemaEntry('contacts.get'),
	'contacts.list': fleetioSchemaEntry('contacts.list'),
	'contacts.listArchived': fleetioSchemaEntry('contacts.listArchived'),
	'contacts.restore': fleetioSchemaEntry('contacts.restore'),
	'contacts.search': fleetioSchemaEntry('contacts.search'),
	'contacts.searchArchived': fleetioSchemaEntry('contacts.searchArchived'),
	'contacts.update': fleetioSchemaEntry('contacts.update'),
	'customFields.list': fleetioSchemaEntry('customFields.list'),
	'customObjectTemplates.create': fleetioSchemaEntry(
		'customObjectTemplates.create',
	),
	'customObjectTemplates.delete': fleetioSchemaEntry(
		'customObjectTemplates.delete',
	),
	'customObjectTemplates.get': fleetioSchemaEntry('customObjectTemplates.get'),
	'customObjectTemplates.list': fleetioSchemaEntry(
		'customObjectTemplates.list',
	),
	'customObjectTemplates.update': fleetioSchemaEntry(
		'customObjectTemplates.update',
	),
	'customObjects.create': fleetioSchemaEntry('customObjects.create'),
	'customObjects.delete': fleetioSchemaEntry('customObjects.delete'),
	'customObjects.get': fleetioSchemaEntry('customObjects.get'),
	'customObjects.list': fleetioSchemaEntry('customObjects.list'),
	'customObjects.update': fleetioSchemaEntry('customObjects.update'),
	'equipment.archive': fleetioSchemaEntry('equipment.archive'),
	'equipment.create': fleetioSchemaEntry('equipment.create'),
	'equipment.delete': fleetioSchemaEntry('equipment.delete'),
	'equipment.get': fleetioSchemaEntry('equipment.get'),
	'equipment.list': fleetioSchemaEntry('equipment.list'),
	'equipment.restore': fleetioSchemaEntry('equipment.restore'),
	'equipment.update': fleetioSchemaEntry('equipment.update'),
	'equipmentAssignments.create': fleetioSchemaEntry(
		'equipmentAssignments.create',
	),
	'equipmentAssignments.list': fleetioSchemaEntry('equipmentAssignments.list'),
	'equipmentAssignments.unassign': fleetioSchemaEntry(
		'equipmentAssignments.unassign',
	),
	'equipmentLocationEntries.create': fleetioSchemaEntry(
		'equipmentLocationEntries.create',
	),
	'equipmentLocationEntries.delete': fleetioSchemaEntry(
		'equipmentLocationEntries.delete',
	),
	'equipmentLocationEntries.get': fleetioSchemaEntry(
		'equipmentLocationEntries.get',
	),
	'equipmentLocationEntries.list': fleetioSchemaEntry(
		'equipmentLocationEntries.list',
	),
	'equipmentLocationEntries.update': fleetioSchemaEntry(
		'equipmentLocationEntries.update',
	),
	'equipmentStatuses.create': fleetioSchemaEntry('equipmentStatuses.create'),
	'equipmentStatuses.delete': fleetioSchemaEntry('equipmentStatuses.delete'),
	'equipmentStatuses.get': fleetioSchemaEntry('equipmentStatuses.get'),
	'equipmentStatuses.list': fleetioSchemaEntry('equipmentStatuses.list'),
	'equipmentStatuses.update': fleetioSchemaEntry('equipmentStatuses.update'),
	'equipmentTypes.create': fleetioSchemaEntry('equipmentTypes.create'),
	'equipmentTypes.delete': fleetioSchemaEntry('equipmentTypes.delete'),
	'equipmentTypes.get': fleetioSchemaEntry('equipmentTypes.get'),
	'equipmentTypes.list': fleetioSchemaEntry('equipmentTypes.list'),
	'equipmentTypes.update': fleetioSchemaEntry('equipmentTypes.update'),
	'expenseEntries.create': fleetioSchemaEntry('expenseEntries.create'),
	'expenseEntries.delete': fleetioSchemaEntry('expenseEntries.delete'),
	'expenseEntries.get': fleetioSchemaEntry('expenseEntries.get'),
	'expenseEntries.list': fleetioSchemaEntry('expenseEntries.list'),
	'expenseEntries.update': fleetioSchemaEntry('expenseEntries.update'),
	'expenseEntryTypes.create': fleetioSchemaEntry('expenseEntryTypes.create'),
	'expenseEntryTypes.delete': fleetioSchemaEntry('expenseEntryTypes.delete'),
	'expenseEntryTypes.get': fleetioSchemaEntry('expenseEntryTypes.get'),
	'expenseEntryTypes.list': fleetioSchemaEntry('expenseEntryTypes.list'),
	'expenseEntryTypes.update': fleetioSchemaEntry('expenseEntryTypes.update'),
	'faultRules.create': fleetioSchemaEntry('faultRules.create'),
	'faultRules.delete': fleetioSchemaEntry('faultRules.delete'),
	'faultRules.get': fleetioSchemaEntry('faultRules.get'),
	'faultRules.list': fleetioSchemaEntry('faultRules.list'),
	'faultRules.update': fleetioSchemaEntry('faultRules.update'),
	'faults.create': fleetioSchemaEntry('faults.create'),
	'faults.delete': fleetioSchemaEntry('faults.delete'),
	'faults.get': fleetioSchemaEntry('faults.get'),
	'faults.list': fleetioSchemaEntry('faults.list'),
	'faults.update': fleetioSchemaEntry('faults.update'),
	'fuelEntries.create': fleetioSchemaEntry('fuelEntries.create'),
	'fuelEntries.delete': fleetioSchemaEntry('fuelEntries.delete'),
	'fuelEntries.get': fleetioSchemaEntry('fuelEntries.get'),
	'fuelEntries.list': fleetioSchemaEntry('fuelEntries.list'),
	'fuelEntries.update': fleetioSchemaEntry('fuelEntries.update'),
	'fuelTypes.create': fleetioSchemaEntry('fuelTypes.create'),
	'fuelTypes.delete': fleetioSchemaEntry('fuelTypes.delete'),
	'fuelTypes.get': fleetioSchemaEntry('fuelTypes.get'),
	'fuelTypes.list': fleetioSchemaEntry('fuelTypes.list'),
	'fuelTypes.update': fleetioSchemaEntry('fuelTypes.update'),
	'groups.create': fleetioSchemaEntry('groups.create'),
	'groups.delete': fleetioSchemaEntry('groups.delete'),
	'groups.get': fleetioSchemaEntry('groups.get'),
	'groups.list': fleetioSchemaEntry('groups.list'),
	'groups.update': fleetioSchemaEntry('groups.update'),
	'imports.getResults': fleetioSchemaEntry('imports.getResults'),
	'imports.list': fleetioSchemaEntry('imports.list'),
	'inspectionForms.get': fleetioSchemaEntry('inspectionForms.get'),
	'inspectionForms.list': fleetioSchemaEntry('inspectionForms.list'),
	'inspectionSchedules.get': fleetioSchemaEntry('inspectionSchedules.get'),
	'inspectionSchedules.list': fleetioSchemaEntry('inspectionSchedules.list'),
	'inventoryAdjustmentReasons.list': fleetioSchemaEntry(
		'inventoryAdjustmentReasons.list',
	),
	'inventoryJournalEntries.create': fleetioSchemaEntry(
		'inventoryJournalEntries.create',
	),
	'inventoryJournalEntries.get': fleetioSchemaEntry(
		'inventoryJournalEntries.get',
	),
	'inventoryJournalEntries.list': fleetioSchemaEntry(
		'inventoryJournalEntries.list',
	),
	'issuePriorities.get': fleetioSchemaEntry('issuePriorities.get'),
	'issuePriorities.list': fleetioSchemaEntry('issuePriorities.list'),
	'issues.close': fleetioSchemaEntry('issues.close'),
	'issues.create': fleetioSchemaEntry('issues.create'),
	'issues.delete': fleetioSchemaEntry('issues.delete'),
	'issues.get': fleetioSchemaEntry('issues.get'),
	'issues.list': fleetioSchemaEntry('issues.list'),
	'issues.reopen': fleetioSchemaEntry('issues.reopen'),
	'issues.resolve': fleetioSchemaEntry('issues.resolve'),
	'issues.update': fleetioSchemaEntry('issues.update'),
	'labels.create': fleetioSchemaEntry('labels.create'),
	'labels.list': fleetioSchemaEntry('labels.list'),
	'meterEntries.create': fleetioSchemaEntry('meterEntries.create'),
	'meterEntries.delete': fleetioSchemaEntry('meterEntries.delete'),
	'meterEntries.get': fleetioSchemaEntry('meterEntries.get'),
	'meterEntries.list': fleetioSchemaEntry('meterEntries.list'),
	'meterEntries.update': fleetioSchemaEntry('meterEntries.update'),
	'motorPoolReservations.approve': fleetioSchemaEntry(
		'motorPoolReservations.approve',
	),
	'motorPoolReservations.cancel': fleetioSchemaEntry(
		'motorPoolReservations.cancel',
	),
	'motorPoolReservations.checkOut': fleetioSchemaEntry(
		'motorPoolReservations.checkOut',
	),
	'motorPoolReservations.complete': fleetioSchemaEntry(
		'motorPoolReservations.complete',
	),
	'motorPoolReservations.create': fleetioSchemaEntry(
		'motorPoolReservations.create',
	),
	'motorPoolReservations.deny': fleetioSchemaEntry(
		'motorPoolReservations.deny',
	),
	'motorPoolReservations.get': fleetioSchemaEntry('motorPoolReservations.get'),
	'motorPoolReservations.list': fleetioSchemaEntry(
		'motorPoolReservations.list',
	),
	'motorPoolReservations.return': fleetioSchemaEntry(
		'motorPoolReservations.return',
	),
	'motorPoolReservations.update': fleetioSchemaEntry(
		'motorPoolReservations.update',
	),
	'partLocationDetailInventorySets.list': fleetioSchemaEntry(
		'partLocationDetailInventorySets.list',
	),
	'partLocationDetails.list': fleetioSchemaEntry('partLocationDetails.list'),
	'partLocations.list': fleetioSchemaEntry('partLocations.list'),
	'parts.archive': fleetioSchemaEntry('parts.archive'),
	'parts.create': fleetioSchemaEntry('parts.create'),
	'parts.delete': fleetioSchemaEntry('parts.delete'),
	'parts.get': fleetioSchemaEntry('parts.get'),
	'parts.list': fleetioSchemaEntry('parts.list'),
	'parts.listArchived': fleetioSchemaEntry('parts.listArchived'),
	'parts.restore': fleetioSchemaEntry('parts.restore'),
	'parts.update': fleetioSchemaEntry('parts.update'),
	'paymentProfiles.list': fleetioSchemaEntry('paymentProfiles.list'),
	'places.create': fleetioSchemaEntry('places.create'),
	'places.delete': fleetioSchemaEntry('places.delete'),
	'places.get': fleetioSchemaEntry('places.get'),
	'places.list': fleetioSchemaEntry('places.list'),
	'places.update': fleetioSchemaEntry('places.update'),
	'purchaseDetails.delete': fleetioSchemaEntry('purchaseDetails.delete'),
	'purchaseDetails.get': fleetioSchemaEntry('purchaseDetails.get'),
	'purchaseDetails.list': fleetioSchemaEntry('purchaseDetails.list'),
	'purchaseOrderLineItems.create': fleetioSchemaEntry(
		'purchaseOrderLineItems.create',
	),
	'purchaseOrderLineItems.delete': fleetioSchemaEntry(
		'purchaseOrderLineItems.delete',
	),
	'purchaseOrderLineItems.get': fleetioSchemaEntry(
		'purchaseOrderLineItems.get',
	),
	'purchaseOrderLineItems.list': fleetioSchemaEntry(
		'purchaseOrderLineItems.list',
	),
	'purchaseOrderLineItems.update': fleetioSchemaEntry(
		'purchaseOrderLineItems.update',
	),
	'purchaseOrders.approve': fleetioSchemaEntry('purchaseOrders.approve'),
	'purchaseOrders.close': fleetioSchemaEntry('purchaseOrders.close'),
	'purchaseOrders.create': fleetioSchemaEntry('purchaseOrders.create'),
	'purchaseOrders.delete': fleetioSchemaEntry('purchaseOrders.delete'),
	'purchaseOrders.get': fleetioSchemaEntry('purchaseOrders.get'),
	'purchaseOrders.list': fleetioSchemaEntry('purchaseOrders.list'),
	'purchaseOrders.purchase': fleetioSchemaEntry('purchaseOrders.purchase'),
	'purchaseOrders.reject': fleetioSchemaEntry('purchaseOrders.reject'),
	'purchaseOrders.submitForApproval': fleetioSchemaEntry(
		'purchaseOrders.submitForApproval',
	),
	'purchaseOrders.undoPurchase': fleetioSchemaEntry(
		'purchaseOrders.undoPurchase',
	),
	'purchaseOrders.update': fleetioSchemaEntry('purchaseOrders.update'),
	'recordSets.list': fleetioSchemaEntry('recordSets.list'),
	'repairOrderNotificationPolicies.create': fleetioSchemaEntry(
		'repairOrderNotificationPolicies.create',
	),
	'repairOrderNotificationPolicies.delete': fleetioSchemaEntry(
		'repairOrderNotificationPolicies.delete',
	),
	'repairOrderNotificationPolicies.get': fleetioSchemaEntry(
		'repairOrderNotificationPolicies.get',
	),
	'repairOrderNotificationPolicies.list': fleetioSchemaEntry(
		'repairOrderNotificationPolicies.list',
	),
	'repairOrderNotificationPolicies.update': fleetioSchemaEntry(
		'repairOrderNotificationPolicies.update',
	),
	'roles.create': fleetioSchemaEntry('roles.create'),
	'roles.delete': fleetioSchemaEntry('roles.delete'),
	'roles.get': fleetioSchemaEntry('roles.get'),
	'roles.list': fleetioSchemaEntry('roles.list'),
	'roles.update': fleetioSchemaEntry('roles.update'),
	'serviceEntries.create': fleetioSchemaEntry('serviceEntries.create'),
	'serviceEntries.delete': fleetioSchemaEntry('serviceEntries.delete'),
	'serviceEntries.get': fleetioSchemaEntry('serviceEntries.get'),
	'serviceEntries.list': fleetioSchemaEntry('serviceEntries.list'),
	'serviceEntries.update': fleetioSchemaEntry('serviceEntries.update'),
	'serviceEntryLineItem.create': fleetioSchemaEntry(
		'serviceEntryLineItem.create',
	),
	'serviceEntryLineItems.delete': fleetioSchemaEntry(
		'serviceEntryLineItems.delete',
	),
	'serviceEntryLineItems.get': fleetioSchemaEntry('serviceEntryLineItems.get'),
	'serviceEntryLineItems.list': fleetioSchemaEntry(
		'serviceEntryLineItems.list',
	),
	'serviceEntryLineItems.update': fleetioSchemaEntry(
		'serviceEntryLineItems.update',
	),
	'serviceReminders.create': fleetioSchemaEntry('serviceReminders.create'),
	'serviceReminders.delete': fleetioSchemaEntry('serviceReminders.delete'),
	'serviceReminders.get': fleetioSchemaEntry('serviceReminders.get'),
	'serviceReminders.list': fleetioSchemaEntry('serviceReminders.list'),
	'serviceReminders.update': fleetioSchemaEntry('serviceReminders.update'),
	'serviceTasks.create': fleetioSchemaEntry('serviceTasks.create'),
	'serviceTasks.delete': fleetioSchemaEntry('serviceTasks.delete'),
	'serviceTasks.get': fleetioSchemaEntry('serviceTasks.get'),
	'serviceTasks.list': fleetioSchemaEntry('serviceTasks.list'),
	'serviceTasks.update': fleetioSchemaEntry('serviceTasks.update'),
	'submittedInspectionForms.delete': fleetioSchemaEntry(
		'submittedInspectionForms.delete',
	),
	'submittedInspectionForms.get': fleetioSchemaEntry(
		'submittedInspectionForms.get',
	),
	'submittedInspectionForms.list': fleetioSchemaEntry(
		'submittedInspectionForms.list',
	),
	'tires.create': fleetioSchemaEntry('tires.create'),
	'tires.get': fleetioSchemaEntry('tires.get'),
	'tires.list': fleetioSchemaEntry('tires.list'),
	'tires.update': fleetioSchemaEntry('tires.update'),
	'users.getCurrent': fleetioSchemaEntry('users.getCurrent'),
	'vehicle.listFuelEntries': fleetioSchemaEntry('vehicle.listFuelEntries'),
	'vehicleAssignments.create': fleetioSchemaEntry('vehicleAssignments.create'),
	'vehicleAssignments.delete': fleetioSchemaEntry('vehicleAssignments.delete'),
	'vehicleAssignments.get': fleetioSchemaEntry('vehicleAssignments.get'),
	'vehicleAssignments.list': fleetioSchemaEntry('vehicleAssignments.list'),
	'vehicleAssignments.unassign': fleetioSchemaEntry(
		'vehicleAssignments.unassign',
	),
	'vehicleAssignments.update': fleetioSchemaEntry('vehicleAssignments.update'),
	'vehicleRenewalReminders.create': fleetioSchemaEntry(
		'vehicleRenewalReminders.create',
	),
	'vehicleRenewalReminders.delete': fleetioSchemaEntry(
		'vehicleRenewalReminders.delete',
	),
	'vehicleRenewalReminders.get': fleetioSchemaEntry(
		'vehicleRenewalReminders.get',
	),
	'vehicleRenewalReminders.list': fleetioSchemaEntry(
		'vehicleRenewalReminders.list',
	),
	'vehicleRenewalReminders.update': fleetioSchemaEntry(
		'vehicleRenewalReminders.update',
	),
	'vehicleRenewalTypes.create': fleetioSchemaEntry(
		'vehicleRenewalTypes.create',
	),
	'vehicleRenewalTypes.delete': fleetioSchemaEntry(
		'vehicleRenewalTypes.delete',
	),
	'vehicleRenewalTypes.get': fleetioSchemaEntry('vehicleRenewalTypes.get'),
	'vehicleRenewalTypes.list': fleetioSchemaEntry('vehicleRenewalTypes.list'),
	'vehicleRenewalTypes.update': fleetioSchemaEntry(
		'vehicleRenewalTypes.update',
	),
	'vehicleStatusChanges.list': fleetioSchemaEntry('vehicleStatusChanges.list'),
	'vehicleStatuses.create': fleetioSchemaEntry('vehicleStatuses.create'),
	'vehicleStatuses.delete': fleetioSchemaEntry('vehicleStatuses.delete'),
	'vehicleStatuses.get': fleetioSchemaEntry('vehicleStatuses.get'),
	'vehicleStatuses.list': fleetioSchemaEntry('vehicleStatuses.list'),
	'vehicleStatuses.update': fleetioSchemaEntry('vehicleStatuses.update'),
	'vehicleTypes.create': fleetioSchemaEntry('vehicleTypes.create'),
	'vehicleTypes.delete': fleetioSchemaEntry('vehicleTypes.delete'),
	'vehicleTypes.get': fleetioSchemaEntry('vehicleTypes.get'),
	'vehicleTypes.list': fleetioSchemaEntry('vehicleTypes.list'),
	'vehicleTypes.update': fleetioSchemaEntry('vehicleTypes.update'),
	'vehicleWarranties.create': fleetioSchemaEntry('vehicleWarranties.create'),
	'vehicleWarranties.delete': fleetioSchemaEntry('vehicleWarranties.delete'),
	'vehicleWarranties.get': fleetioSchemaEntry('vehicleWarranties.get'),
	'vehicleWarranties.list': fleetioSchemaEntry('vehicleWarranties.list'),
	'vehicleWarranties.update': fleetioSchemaEntry('vehicleWarranties.update'),
	'vehicles.archive': fleetioSchemaEntry('vehicles.archive'),
	'vehicles.create': fleetioSchemaEntry('vehicles.create'),
	'vehicles.delete': fleetioSchemaEntry('vehicles.delete'),
	'vehicles.get': fleetioSchemaEntry('vehicles.get'),
	'vehicles.getCurrentAssignment': fleetioSchemaEntry(
		'vehicles.getCurrentAssignment',
	),
	'vehicles.getPurchaseDetails': fleetioSchemaEntry(
		'vehicles.getPurchaseDetails',
	),
	'vehicles.list': fleetioSchemaEntry('vehicles.list'),
	'vehicles.listArchived': fleetioSchemaEntry('vehicles.listArchived'),
	'vehicles.listLinkedVehicles': fleetioSchemaEntry(
		'vehicles.listLinkedVehicles',
	),
	'vehicles.listMeterEntries': fleetioSchemaEntry('vehicles.listMeterEntries'),
	'vehicles.listServiceEntries': fleetioSchemaEntry(
		'vehicles.listServiceEntries',
	),
	'vehicles.listVehicleAssignments': fleetioSchemaEntry(
		'vehicles.listVehicleAssignments',
	),
	'vehicles.restore': fleetioSchemaEntry('vehicles.restore'),
	'vehicles.search': fleetioSchemaEntry('vehicles.search'),
	'vehicles.searchArchived': fleetioSchemaEntry('vehicles.searchArchived'),
	'vehicles.update': fleetioSchemaEntry('vehicles.update'),
	'vehiclesIssues.list': fleetioSchemaEntry('vehiclesIssues.list'),
	'vehiclesLocationEntries.create': fleetioSchemaEntry(
		'vehiclesLocationEntries.create',
	),
	'vehiclesLocationEntries.delete': fleetioSchemaEntry(
		'vehiclesLocationEntries.delete',
	),
	'vehiclesLocationEntries.get': fleetioSchemaEntry(
		'vehiclesLocationEntries.get',
	),
	'vehiclesLocationEntries.list': fleetioSchemaEntry(
		'vehiclesLocationEntries.list',
	),
	'vehiclesLocationEntries.update': fleetioSchemaEntry(
		'vehiclesLocationEntries.update',
	),
	'vendors.archive': fleetioSchemaEntry('vendors.archive'),
	'vendors.create': fleetioSchemaEntry('vendors.create'),
	'vendors.delete': fleetioSchemaEntry('vendors.delete'),
	'vendors.get': fleetioSchemaEntry('vendors.get'),
	'vendors.list': fleetioSchemaEntry('vendors.list'),
	'vendors.listArchived': fleetioSchemaEntry('vendors.listArchived'),
	'vendors.restore': fleetioSchemaEntry('vendors.restore'),
	'vendors.update': fleetioSchemaEntry('vendors.update'),
	'vmrsReasonForRepairs.list': fleetioSchemaEntry('vmrsReasonForRepairs.list'),
	'watchers.list': fleetioSchemaEntry('watchers.list'),
	'watchers.search': fleetioSchemaEntry('watchers.search'),
	'watchers.unwatch': fleetioSchemaEntry('watchers.unwatch'),
	'watchers.watch': fleetioSchemaEntry('watchers.watch'),
	'webhookEvents.get': fleetioSchemaEntry('webhookEvents.get'),
	'webhookEvents.list': fleetioSchemaEntry('webhookEvents.list'),
	'webhooks.create': fleetioSchemaEntry('webhooks.create'),
	'webhooks.delete': fleetioSchemaEntry('webhooks.delete'),
	'webhooks.get': fleetioSchemaEntry('webhooks.get'),
	'webhooks.list': fleetioSchemaEntry('webhooks.list'),
	'webhooks.update': fleetioSchemaEntry('webhooks.update'),
	'workOrderLineItem.create': fleetioSchemaEntry('workOrderLineItem.create'),
	'workOrderLineItems.delete': fleetioSchemaEntry('workOrderLineItems.delete'),
	'workOrderLineItems.get': fleetioSchemaEntry('workOrderLineItems.get'),
	'workOrderLineItems.list': fleetioSchemaEntry('workOrderLineItems.list'),
	'workOrderLineItems.update': fleetioSchemaEntry('workOrderLineItems.update'),
	'workOrderStatuses.get': fleetioSchemaEntry('workOrderStatuses.get'),
	'workOrderStatuses.list': fleetioSchemaEntry('workOrderStatuses.list'),
	'workOrders.create': fleetioSchemaEntry('workOrders.create'),
	'workOrders.delete': fleetioSchemaEntry('workOrders.delete'),
	'workOrders.get': fleetioSchemaEntry('workOrders.get'),
	'workOrders.list': fleetioSchemaEntry('workOrders.list'),
	'workOrders.update': fleetioSchemaEntry('workOrders.update'),
} satisfies RequiredPluginEndpointSchemas<typeof fleetioEndpointsNested>;

export const fleetioEndpointMeta = {
	'accidents.create': {
		riskLevel: 'write',
		description: 'Creates a new Accident.',
	},
	'accidents.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an Accident.',
	},
	'accidents.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of an existing Accident.',
	},
	'accidents.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Accidents belonging to your account. Pass next_cursor as start_cursor to continue paging.',
	},
	'accidents.update': {
		riskLevel: 'write',
		description:
			'Update an Accident. The `external_id` is set when an Accident is created and is ignored here.',
	},
	'accounts.list': {
		riskLevel: 'read',
		description:
			'Allows you to see information about the corresponding account(s) related to a given API key or Organization, such as the company name and address. :::info This endpoint does not require you to pass in the `Account-Token` header. When not using an Organization Token, the API key must be passed in via the Authorization header as this API key is what is used to lookup the associated accounts. If this endpoint is authenticated using an Organization Token, all owner account memberships for accounts associated with the organization will be returned. :::. Pass next_cursor as start_cursor to continue paging.',
	},
	'acquisitions.create': {
		riskLevel: 'write',
		description: 'Creates a new Acquisition.',
	},
	'acquisitions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an Acquisition.',
	},
	'acquisitions.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of an existing Acquisition.',
	},
	'acquisitions.list': {
		riskLevel: 'read',
		description:
			'Returns a list of your Acquisitions. Pass next_cursor as start_cursor to continue paging.',
	},
	'acquisitions.update': {
		riskLevel: 'write',
		description: 'Update a Acquisition.',
	},
	'axleConfigTemplates.list': {
		riskLevel: 'read',
		description:
			'Returns a list of standard Axle Config Templates. Custom templates are not included. Pass next_cursor as start_cursor to continue paging.',
	},
	'axleConfigs.create': {
		riskLevel: 'write',
		description: 'Creates a new Axle Configuration.',
	},
	'axleConfigs.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of an existing Axle Configuration.',
	},
	'axleConfigs.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Axle Configurations. Pass next_cursor as start_cursor to continue paging.',
	},
	'chargingEntries.create': {
		riskLevel: 'write',
		description: 'Creates a new Charging Entry.',
	},
	'chargingEntries.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Charging Entry.',
	},
	'chargingEntries.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of an existing Charging Entry.',
	},
	'chargingEntries.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Charging Entries belonging to your account. Pass next_cursor as start_cursor to continue paging.',
	},
	'chargingEntries.update': {
		riskLevel: 'write',
		description: 'Update a Charging Entry.',
	},
	'comments.create': {
		riskLevel: 'write',
		description: 'Creates a new comment.',
	},
	'comments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Comment.',
	},
	'comments.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of an existing Comment.',
	},
	'comments.list': {
		riskLevel: 'read',
		description:
			'Returns a list of your comments. Pass next_cursor as start_cursor to continue paging.',
	},
	'comments.update': {
		riskLevel: 'write',
		description: 'Update a Comment.',
	},
	'contactRenewalReminders.create': {
		riskLevel: 'write',
		description: 'Creates a new ContactRenewalReminder.',
	},
	'contactRenewalReminders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Contact Renewal Reminder.',
	},
	'contactRenewalReminders.get': {
		riskLevel: 'read',
		description:
			'Retrieve the details of an existing Contact Renewal Reminder.',
	},
	'contactRenewalReminders.list': {
		riskLevel: 'read',
		description:
			'Returns a list of your ContactRenewalReminders. Pass next_cursor as start_cursor to continue paging.',
	},
	'contactRenewalReminders.update': {
		riskLevel: 'write',
		description: 'Update a ContactRenewalReminder.',
	},
	'contactRenewalTypes.create': {
		riskLevel: 'write',
		description: 'Creates a new Contact Renewal Type.',
	},
	'contactRenewalTypes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Contact Renewal Type.',
	},
	'contactRenewalTypes.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of an existing Contact Renewal Type.',
	},
	'contactRenewalTypes.list': {
		riskLevel: 'read',
		description:
			'Returns a list of your Contact Renewal Types. Pass next_cursor as start_cursor to continue paging.',
	},
	'contactRenewalTypes.update': {
		riskLevel: 'write',
		description: 'Update a Contact Renewal Type.',
	},
	'contacts.archive': {
		riskLevel: 'destructive',
		description: 'Archives a contact.',
	},
	'contacts.create': {
		riskLevel: 'write',
		description:
			'Creates a new contact. :::info `account_membership_attributes` are only available to Fleetio partners with an Organization Token or Partner Token. When your Account has localization enabled, record set names are matched in the language of the User who owns the API key. Set the `*_record_set_id` fields instead of `*_record_set_name` for results that do not depend on language; find the IDs with List Record Sets. :::.',
	},
	'contacts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a contact.',
	},
	'contacts.get': {
		riskLevel: 'read',
		description: 'Retrieves the details of an existing contact.',
	},
	'contacts.list': {
		riskLevel: 'read',
		description:
			'Returns a list of contacts excluding archived. Pass next_cursor as start_cursor to continue paging.',
	},
	'contacts.listArchived': {
		riskLevel: 'read',
		description:
			'Returns a list of archived contacts. Pass next_cursor as start_cursor to continue paging.',
	},
	'contacts.restore': {
		riskLevel: 'destructive',
		description: 'Restores a contact.',
	},
	'contacts.search': {
		riskLevel: 'read',
		description:
			'Returns a list of contacts excluding archived. Matches behavior of `List` action, but accepts parameters including filters in request body. Pass next_cursor as start_cursor to continue paging.',
	},
	'contacts.searchArchived': {
		riskLevel: 'read',
		description:
			'Returns a list of archived contacts. Matches behavior of `Archived` action, but accepts parameters including filters in request body. Pass next_cursor as start_cursor to continue paging.',
	},
	'contacts.update': {
		riskLevel: 'write',
		description:
			'Updates a contact. :::info `account_membership_attributes` are only available to Fleetio partners with an Organization Token or Partner Token. Additionally, you cannot modify the email, username, or password of an already existing user using the `user_attributes` in this endpoint. When your Account has localization enabled, record set names are matched in the language of the User who owns the API key. Set the `*_record_set_id` fields instead of `*_record_set_name` for results that do not depend on language; find the IDs with List Record Sets. :::.',
	},
	'customFields.list': {
		riskLevel: 'read',
		description:
			'Returns a list of custom fields defined for your account. For details, please see our guide on Custom Fields. Pass next_cursor as start_cursor to continue paging.',
	},
	'customObjectTemplates.create': {
		riskLevel: 'write',
		description: 'Creates a new Custom Record on your account.',
	},
	'customObjectTemplates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes an existing Custom Record from your account. For delete requests, the `{id}` path segment must be the custom record's Fleetio id.",
	},
	'customObjectTemplates.get': {
		riskLevel: 'read',
		description:
			'Returns a single Custom Record. For `GET` requests, the `{id}` path segment accepts either the custom record `id` or its `key`.',
	},
	'customObjectTemplates.list': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of Custom Records belonging to your account. Pass next_cursor as start_cursor to continue paging.',
	},
	'customObjectTemplates.update': {
		riskLevel: 'write',
		description:
			"Updates an existing Custom Record on your account. For update requests, the `{id}` path segment must be the custom record's Fleetio id.",
	},
	'customObjects.create': {
		riskLevel: 'write',
		description:
			'Creates a new Custom Object from a Custom Records on your account.',
	},
	'customObjects.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an existing Custom Object.',
	},
	'customObjects.get': {
		riskLevel: 'read',
		description: 'Returns a single Custom Object by Fleetio id.',
	},
	'customObjects.list': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of Custom Objects for a single Custom Records. Pass next_cursor as start_cursor to continue paging.',
	},
	'customObjects.update': {
		riskLevel: 'write',
		description: 'Updates an existing Custom Object on your account.',
	},
	'equipment.archive': {
		riskLevel: 'destructive',
		description: 'Archive an Equipment record.',
	},
	'equipment.create': {
		riskLevel: 'write',
		description: 'Creates a new Equipment.',
	},
	'equipment.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an Equipment record.',
	},
	'equipment.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of an existing Equipment.',
	},
	'equipment.list': {
		riskLevel: 'read',
		description:
			'Returns a list of your Equipment. Archived Equipment is not included in the results. Pass next_cursor as start_cursor to continue paging.',
	},
	'equipment.restore': {
		riskLevel: 'destructive',
		description: 'Restore an Equipment record.',
	},
	'equipment.update': {
		riskLevel: 'write',
		description: 'Update a Equipment.',
	},
	'equipmentAssignments.create': {
		riskLevel: 'destructive',
		description: 'Create an Equipment Assignment.',
	},
	'equipmentAssignments.list': {
		riskLevel: 'read',
		description:
			'List Equipment Assignments. Pass next_cursor as start_cursor to continue paging.',
	},
	'equipmentAssignments.unassign': {
		riskLevel: 'destructive',
		description: 'Unassign an Equipment Assignment.',
	},
	'equipmentLocationEntries.create': {
		riskLevel: 'write',
		description:
			'Create a new LocationEntry. If you need to create many Location Entries at once, use the Bulk API to avoid Rate Limiting errors.',
	},
	'equipmentLocationEntries.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Location Entry.',
	},
	'equipmentLocationEntries.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of a LocationEntry.',
	},
	'equipmentLocationEntries.list': {
		riskLevel: 'read',
		description:
			'Returns a list of your Location Entries. Pass next_cursor as start_cursor to continue paging.',
	},
	'equipmentLocationEntries.update': {
		riskLevel: 'write',
		description: 'Updates an existing LocationEntry.',
	},
	'equipmentStatuses.create': {
		riskLevel: 'write',
		description: 'Creates a new Equipment Status.',
	},
	'equipmentStatuses.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an Equipment Status.',
	},
	'equipmentStatuses.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of an existing Equipment Status.',
	},
	'equipmentStatuses.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Equipment Statuses belonging to your account. Pass next_cursor as start_cursor to continue paging.',
	},
	'equipmentStatuses.update': {
		riskLevel: 'write',
		description: 'Update an Equipment Status.',
	},
	'equipmentTypes.create': {
		riskLevel: 'write',
		description: 'Creates a new Equipment Type.',
	},
	'equipmentTypes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an Equipment Type.',
	},
	'equipmentTypes.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of an existing Equipment Type.',
	},
	'equipmentTypes.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Equipment Types belonging to your account. Pass next_cursor as start_cursor to continue paging.',
	},
	'equipmentTypes.update': {
		riskLevel: 'write',
		description: 'Update an Equipment Type.',
	},
	'expenseEntries.create': {
		riskLevel: 'write',
		description: 'Creates a new Expense Entry.',
	},
	'expenseEntries.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an Expense Entry.',
	},
	'expenseEntries.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of a Expense Entry.',
	},
	'expenseEntries.list': {
		riskLevel: 'read',
		description:
			'List your Expense Entries. Pass next_cursor as start_cursor to continue paging.',
	},
	'expenseEntries.update': {
		riskLevel: 'write',
		description: 'Update a Expense Entry.',
	},
	'expenseEntryTypes.create': {
		riskLevel: 'write',
		description: 'Creates a new Expense Entry Type.',
	},
	'expenseEntryTypes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an Expense Entry Type.',
	},
	'expenseEntryTypes.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of an Expense Entry Type.',
	},
	'expenseEntryTypes.list': {
		riskLevel: 'read',
		description:
			'List your Expense Entry Types. Pass next_cursor as start_cursor to continue paging.',
	},
	'expenseEntryTypes.update': {
		riskLevel: 'write',
		description: 'Update an Expense Entry Type.',
	},
	'faultRules.create': {
		riskLevel: 'write',
		description: 'Creates a new Fault Rule.',
	},
	'faultRules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Fault Rule.',
	},
	'faultRules.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of an existing FaultRule.',
	},
	'faultRules.list': {
		riskLevel: 'read',
		description:
			'Returns a list of your Fault Rules. Pass next_cursor as start_cursor to continue paging.',
	},
	'faultRules.update': {
		riskLevel: 'write',
		description: 'Update a FaultRule.',
	},
	'faults.create': {
		riskLevel: 'write',
		description:
			'Create a new Fault Record. If you need to create many Faults at once, use the Bulk API to avoid Rate Limiting errors.',
	},
	'faults.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Fault Record.',
	},
	'faults.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of a Fault Record.',
	},
	'faults.list': {
		riskLevel: 'read',
		description:
			'Returns a list of the Faults recorded for all vehicles in your account. Pass next_cursor as start_cursor to continue paging.',
	},
	'faults.update': {
		riskLevel: 'write',
		description: 'Update a Fault Record.',
	},
	'fuelEntries.create': {
		riskLevel: 'write',
		description: 'Creates a new Fuel Entry.',
	},
	'fuelEntries.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Fuel Entry.',
	},
	'fuelEntries.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of an existing Fuel Entry.',
	},
	'fuelEntries.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Fuel Entries belonging to your account. Pass next_cursor as start_cursor to continue paging.',
	},
	'fuelEntries.update': {
		riskLevel: 'write',
		description: 'Update a Fuel Entry.',
	},
	'fuelTypes.create': {
		riskLevel: 'write',
		description: 'Creates a new Fuel Type.',
	},
	'fuelTypes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Fuel Type.',
	},
	'fuelTypes.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of an existing Fuel Type.',
	},
	'fuelTypes.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Fuel Types belonging to your account. Pass next_cursor as start_cursor to continue paging.',
	},
	'fuelTypes.update': {
		riskLevel: 'write',
		description: 'Update a Fuel Type.',
	},
	'groups.create': {
		riskLevel: 'write',
		description: 'Creates a new Group.',
	},
	'groups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Group.',
	},
	'groups.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of an existing Group.',
	},
	'groups.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Groups belonging to your account. Pass next_cursor as start_cursor to continue paging.',
	},
	'groups.update': {
		riskLevel: 'write',
		description: 'Update a Group.',
	},
	'imports.getResults': {
		riskLevel: 'read',
		description:
			'Retrieve the row results for an existing Import. Pass next_cursor as start_cursor to continue paging.',
	},
	'imports.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Imports belonging to your account. Pass next_cursor as start_cursor to continue paging.',
	},
	'inspectionForms.get': {
		riskLevel: 'read',
		description: 'Returns a single Inspection Form.',
	},
	'inspectionForms.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Inspection Forms. Pass next_cursor as start_cursor to continue paging.',
	},
	'inspectionSchedules.get': {
		riskLevel: 'read',
		description: 'Retrieve an Inspection Schedule.',
	},
	'inspectionSchedules.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Inspection Schedules. Pass next_cursor as start_cursor to continue paging.',
	},
	'inventoryAdjustmentReasons.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Inventory Adjustment Reasons used by your account. Pass next_cursor as start_cursor to continue paging.',
	},
	'inventoryJournalEntries.create': {
		riskLevel: 'write',
		description:
			'This endpoint provides the ability to adjust parts inventory.',
	},
	'inventoryJournalEntries.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of an existing Journal Entry.',
	},
	'inventoryJournalEntries.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Inventory Journal Entries belonging to your account. Pass next_cursor as start_cursor to continue paging.',
	},
	'issuePriorities.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of an existing Issue Priority.',
	},
	'issuePriorities.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Issue Priorities belonging to your account. Pass next_cursor as start_cursor to continue paging.',
	},
	'issues.close': {
		riskLevel: 'destructive',
		description:
			'Closes an Issue. :::info The Issue must be in a state that can transition to Closed status. Managing Issues :::.',
	},
	'issues.create': {
		riskLevel: 'write',
		description: 'Creates a new Issue.',
	},
	'issues.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an Issue.',
	},
	'issues.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of an existing Issue.',
	},
	'issues.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Issues belonging to your account. Pass next_cursor as start_cursor to continue paging.',
	},
	'issues.reopen': {
		riskLevel: 'destructive',
		description:
			'Reopens an Issue. :::info The Issue must be in a state that can transition to Open status. Managing Issues :::.',
	},
	'issues.resolve': {
		riskLevel: 'destructive',
		description:
			'Resolves an Issue. :::info The Issue must be in a state that can transition to Resolved status. Managing Issues :::.',
	},
	'issues.update': {
		riskLevel: 'write',
		description: 'Update an Issue.',
	},
	'labels.create': {
		riskLevel: 'write',
		description: 'Creates a new Label.',
	},
	'labels.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Labels belonging to your account. Pass next_cursor as start_cursor to continue paging.',
	},
	'meterEntries.create': {
		riskLevel: 'write',
		description:
			'Create a new Meter Entry. If you need to create many Meter Entries at once, use the Bulk API to avoid Rate Limiting errors.',
	},
	'meterEntries.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Meter Entry.',
	},
	'meterEntries.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of a Meter Entry.',
	},
	'meterEntries.list': {
		riskLevel: 'read',
		description:
			'List your Meter Entries. Pass next_cursor as start_cursor to continue paging.',
	},
	'meterEntries.update': {
		riskLevel: 'write',
		description:
			'Update a Meter Entry. A Meter Entry created by a GPS device or a work order accepts only a change to `void`.',
	},
	'motorPoolReservations.approve': {
		riskLevel: 'destructive',
		description:
			"Approve a Motor Pool Reservation, assigning it a Vehicle. Only valid while the reservation's `status` is `requested`.",
	},
	'motorPoolReservations.cancel': {
		riskLevel: 'destructive',
		description:
			'Cancel a Motor Pool Reservation. Valid while `status` is `requested` or `checked_out`, and while `status` is `approved` only if `drop_off_at` is still in the future.',
	},
	'motorPoolReservations.checkOut': {
		riskLevel: 'destructive',
		description:
			"Check out a Motor Pool Reservation. Only valid while the reservation's `status` is `approved` and the vehicle is not checked out on another reservation.",
	},
	'motorPoolReservations.complete': {
		riskLevel: 'destructive',
		description:
			'Complete a Motor Pool Reservation. Valid unconditionally while `status` is `returned`, and while `status` is `approved` or `checked_out` only once `drop_off_at` is present and in the past.',
	},
	'motorPoolReservations.create': {
		riskLevel: 'write',
		description: 'Creates a new Motor Pool Reservation.',
	},
	'motorPoolReservations.deny': {
		riskLevel: 'destructive',
		description:
			"Deny a Motor Pool Reservation. Only valid while the reservation's `status` is `requested`.",
	},
	'motorPoolReservations.get': {
		riskLevel: 'read',
		description: 'Fetch a single Motor Pool Reservation.',
	},
	'motorPoolReservations.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Motor Pool Reservations. Pass next_cursor as start_cursor to continue paging.',
	},
	'motorPoolReservations.return': {
		riskLevel: 'destructive',
		description:
			"Mark a Motor Pool Reservation's Vehicle as returned. Only valid while the reservation's `status` is `checked_out`.",
	},
	'motorPoolReservations.update': {
		riskLevel: 'destructive',
		description:
			"Updates an existing Motor Pool Reservation. The fields accepted depend on the reservation's current `status`: - `requested`: `motor_pool_id`, `vehicle_type_ids`, `reason_for_trip`, `pick_up_at`, `drop_off_at`, `custom_fields`. - `approved`: `reason_for_trip`, `vehicle_id`, `pick_up_at`, `drop_off_at`, `custom_fields`, `motor_pool_reservation_line_items_attributes`, `vehicle_assignment`. - `checked_out`, `returned`, or `completed`: the same fields as `approved`, except `vehicle_id` can no longer be changed. Fields outside the current status's set are silently ignored rather than raising an error. `denied` and `canceled` reservations cannot be updated at all.",
	},
	'partLocationDetailInventorySets.list': {
		riskLevel: 'read',
		description:
			':::info Read more about Inventory Sets ::: This endpoint provides Part price breakdown for the requested quantity at the requested location based on the **Advanced Inventory Valuation** method. This endpoint should not be used if the account is using standard Static Pricing. The `added_at` value represents the date at which the inventory was added to the location. Pass next_cursor as start_cursor to continue paging.',
	},
	'partLocationDetails.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Part Location Details belonging to your account. Each record includes Part Location inventory details and the associated `Part` and `Part Location`. Pass next_cursor as start_cursor to continue paging.',
	},
	'partLocations.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Part Locations set up in your account. Pass next_cursor as start_cursor to continue paging.',
	},
	'parts.archive': {
		riskLevel: 'destructive',
		description: 'Archive a Part.',
	},
	'parts.create': {
		riskLevel: 'write',
		description: 'Creates a new Part.',
	},
	'parts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Part.',
	},
	'parts.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of an existing Part.',
	},
	'parts.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Parts belonging to your account. Pass next_cursor as start_cursor to continue paging.',
	},
	'parts.listArchived': {
		riskLevel: 'read',
		description:
			'List archived Parts. Pass next_cursor as start_cursor to continue paging.',
	},
	'parts.restore': {
		riskLevel: 'destructive',
		description: 'Restore a Part.',
	},
	'parts.update': {
		riskLevel: 'write',
		description: 'Update a Part.',
	},
	'paymentProfiles.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Payment Profiles belonging to your account. Pass next_cursor as start_cursor to continue paging.',
	},
	'places.create': {
		riskLevel: 'write',
		description: 'Creates a new Place.',
	},
	'places.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Place.',
	},
	'places.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of an existing Place.',
	},
	'places.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Places belonging to your account. Pass next_cursor as start_cursor to continue paging.',
	},
	'places.update': {
		riskLevel: 'write',
		description: 'Update a Place.',
	},
	'purchaseDetails.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Purchase Detail.',
	},
	'purchaseDetails.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of an existing Purchase Detail.',
	},
	'purchaseDetails.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Purchase Details belonging to your account. Pass next_cursor as start_cursor to continue paging.',
	},
	'purchaseOrderLineItems.create': {
		riskLevel: 'write',
		description: 'Creates a new Line Item for the associated Purchase Order.',
	},
	'purchaseOrderLineItems.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a Line Item from an associated Purchase Order.',
	},
	'purchaseOrderLineItems.get': {
		riskLevel: 'read',
		description: 'Get a Line Item for the associated Purchase Order.',
	},
	'purchaseOrderLineItems.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Line Items for the specified Purchase Order. Pass next_cursor as start_cursor to continue paging.',
	},
	'purchaseOrderLineItems.update': {
		riskLevel: 'write',
		description: 'Update a Line Item for the associated Purchase Order.',
	},
	'purchaseOrders.approve': {
		riskLevel: 'destructive',
		description: 'Approve a Purchase Order.',
	},
	'purchaseOrders.close': {
		riskLevel: 'destructive',
		description: 'Close a Purchase Order.',
	},
	'purchaseOrders.create': {
		riskLevel: 'destructive',
		description: 'Creates a new Purchase Order.',
	},
	'purchaseOrders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Purchase Order.',
	},
	'purchaseOrders.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of an existing Purchase Order.',
	},
	'purchaseOrders.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Purchase Orders belonging to your account. Pass next_cursor as start_cursor to continue paging.',
	},
	'purchaseOrders.purchase': {
		riskLevel: 'destructive',
		description: 'Purchase a Purchase Order.',
	},
	'purchaseOrders.reject': {
		riskLevel: 'destructive',
		description: 'Reject a Purchase Order.',
	},
	'purchaseOrders.submitForApproval': {
		riskLevel: 'destructive',
		description: 'Submit a Purchase Order for Approval.',
	},
	'purchaseOrders.undoPurchase': {
		riskLevel: 'destructive',
		description: 'Undo a Purchase Order Purchase.',
	},
	'purchaseOrders.update': {
		riskLevel: 'destructive',
		description: 'Update a Purchase Order.',
	},
	'recordSets.list': {
		riskLevel: 'read',
		description:
			'Returns every Record Set of the given type in your account. The response is not paginated. Use the returned `id` as a `*_record_set_id` in `account_membership_attributes` when you create or update a Contact. IDs are more stable than names when your Account has localization enabled, because `*_record_set_name` is matched in the language of the User who owns the API key. :::info Only account admins can list Record Sets. Other Users receive a `403`. :::.',
	},
	'repairOrderNotificationPolicies.create': {
		riskLevel: 'write',
		description:
			'Creates a new Repair Order Notification Policy on a Payment Profile belonging to your account. In the Fleetio UI, this top-level configuration may be labeled as a "subscription". In this API, the top-level resource is a Repair Order Notification Policy.',
	},
	'repairOrderNotificationPolicies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an existing Repair Order Notification Policy on your account. The all-vehicles policy cannot be deleted.',
	},
	'repairOrderNotificationPolicies.get': {
		riskLevel: 'read',
		description:
			'Returns the full details for a single readable Repair Order Notification Policy on your account. In the Fleetio UI, this top-level configuration may be labeled as a "subscription". In this API, the top-level resource is a Repair Order Notification Policy. Nested `subscriptions` in this response are recipient-level records. Each nested subscription represents one recipient and that recipient\'s notification settings for this policy.',
	},
	'repairOrderNotificationPolicies.list': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of Repair Order Notification Policies for a Payment Profile belonging to your account. In the Fleetio UI, this top-level configuration may be labeled as a "subscription". In this API, the top-level resource is a Repair Order Notification Policy. This list response is intentionally lightweight. Use the show endpoint for full group and recipient details. Pass next_cursor as start_cursor to continue paging.',
	},
	'repairOrderNotificationPolicies.update': {
		riskLevel: 'destructive',
		description:
			'Updates an existing Repair Order Notification Policy on your account. This endpoint updates the top-level policy configuration, even if the Fleetio UI refers to that configuration more broadly as a "subscription". Groups are updated by replacing the full `group_ids` set. Send the complete desired set of Group ids, or an empty array to remove all Groups. Subscription recipients are specified by `contact_id`. Contacts can only be added as recipients if they belong to the current account and have an associated User. Existing subscription settings can be updated by `id` alone without sending `contact_id` when the recipient is not changing.',
	},
	'roles.create': {
		riskLevel: 'write',
		description: 'Creates a new Role.',
	},
	'roles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a Role. Roles that are in use cannot be deleted and will return a 422 error.',
	},
	'roles.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of an existing Role.',
	},
	'roles.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Roles belonging to your account. Pass next_cursor as start_cursor to continue paging.',
	},
	'roles.update': {
		riskLevel: 'write',
		description: 'Update a Role.',
	},
	'serviceEntries.create': {
		riskLevel: 'write',
		description: 'Creates a new Service Entry.',
	},
	'serviceEntries.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Service Entry.',
	},
	'serviceEntries.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of an existing Service Entry.',
	},
	'serviceEntries.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Service Entries belonging to your account. Pass next_cursor as start_cursor to continue paging.',
	},
	'serviceEntries.update': {
		riskLevel: 'write',
		description: 'Update a Service Entry.',
	},
	'serviceEntryLineItem.create': {
		riskLevel: 'write',
		description: 'Creates a new Service Entry Line Item.',
	},
	'serviceEntryLineItems.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Service Entry Line Item.',
	},
	'serviceEntryLineItems.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of an existing Service Entry Line Item.',
	},
	'serviceEntryLineItems.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Line Items for a given Service Entry. Pass next_cursor as start_cursor to continue paging.',
	},
	'serviceEntryLineItems.update': {
		riskLevel: 'write',
		description: 'Update a Service Entry.',
	},
	'serviceReminders.create': {
		riskLevel: 'write',
		description: 'Creates a new Service Reminder.',
	},
	'serviceReminders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Service Reminder.',
	},
	'serviceReminders.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of an existing Service Reminder.',
	},
	'serviceReminders.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Service Reminders belonging to your account. Pass next_cursor as start_cursor to continue paging.',
	},
	'serviceReminders.update': {
		riskLevel: 'write',
		description: 'Update a Service Reminder.',
	},
	'serviceTasks.create': {
		riskLevel: 'write',
		description: 'Creates a new Service Task.',
	},
	'serviceTasks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Service Task.',
	},
	'serviceTasks.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of an existing Service Task.',
	},
	'serviceTasks.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Service Tasks belonging to your account. Pass next_cursor as start_cursor to continue paging.',
	},
	'serviceTasks.update': {
		riskLevel: 'write',
		description: 'Update a Service Task.',
	},
	'submittedInspectionForms.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Submitted Inspection Form.',
	},
	'submittedInspectionForms.get': {
		riskLevel: 'read',
		description:
			'Retrieve the details of an existing Submitted Inspection Form. :::info Submitting inspection forms through the API is not currently supported. :::.',
	},
	'submittedInspectionForms.list': {
		riskLevel: 'read',
		description:
			'Returns a list of submitted inspection forms. :::info Submitting inspection forms through the API is not currently supported. :::. Pass next_cursor as start_cursor to continue paging.',
	},
	'tires.create': {
		riskLevel: 'write',
		description:
			'Creates a new Tire Returns 422 when the tire position is on an archived vehicle.',
	},
	'tires.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of an existing Tire.',
	},
	'tires.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Tires. Pass next_cursor as start_cursor to continue paging.',
	},
	'tires.update': {
		riskLevel: 'write',
		description:
			'Updates a Tire Returns 422 when the tire moves onto an archived vehicle.',
	},
	'users.getCurrent': {
		riskLevel: 'read',
		description:
			'Retrieves the User who owns the credentials used to make the request. Call it to confirm that an API key or OAuth token is valid and to learn which User it acts as. :::info When authenticating with an API key, you must also pass the `Account-Token` header for an Account the User belongs to, and that Account must have API access. A request with a missing or unknown `Account-Token` answers `401`, so a `200` confirms that the key and the Account work together. Use List Accounts to find the Accounts a key can reach without an `Account-Token`. :::.',
	},
	'vehicle.listFuelEntries': {
		riskLevel: 'read',
		description:
			"List a Vehicle's Fuel Entries. Pass next_cursor as start_cursor to continue paging.",
	},
	'vehicleAssignments.create': {
		riskLevel: 'destructive',
		description: 'Creates a new Vehicle Assignment.',
	},
	'vehicleAssignments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Vehicle Assignment.',
	},
	'vehicleAssignments.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of an existing Vehicle Assignment.',
	},
	'vehicleAssignments.list': {
		riskLevel: 'read',
		description:
			'Returns a list of vehicle assignments. Pass next_cursor as start_cursor to continue paging.',
	},
	'vehicleAssignments.unassign': {
		riskLevel: 'destructive',
		description: 'Immediately End a Vehicle Assignment.',
	},
	'vehicleAssignments.update': {
		riskLevel: 'destructive',
		description: 'Update a Vehicle Assignment.',
	},
	'vehicleRenewalReminders.create': {
		riskLevel: 'write',
		description: 'Creates a new Vehicle Renewal Reminder.',
	},
	'vehicleRenewalReminders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Vehicle Renewal Reminder.',
	},
	'vehicleRenewalReminders.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of a Vehicle Renewal Reminder.',
	},
	'vehicleRenewalReminders.list': {
		riskLevel: 'read',
		description:
			'Returns a list of your Vehicle Renewal Reminders. Pass next_cursor as start_cursor to continue paging.',
	},
	'vehicleRenewalReminders.update': {
		riskLevel: 'write',
		description: 'Update a Vehicle Renewal Reminder.',
	},
	'vehicleRenewalTypes.create': {
		riskLevel: 'write',
		description: 'Creates a new Vehicle Renewal Type.',
	},
	'vehicleRenewalTypes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Vehicle Renewal Type.',
	},
	'vehicleRenewalTypes.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of an existing Vehicle Renewal Type.',
	},
	'vehicleRenewalTypes.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Vehicle Renewal Types belonging to your account. Pass next_cursor as start_cursor to continue paging.',
	},
	'vehicleRenewalTypes.update': {
		riskLevel: 'write',
		description: 'Update a Vehicle Renewal Type.',
	},
	'vehicleStatusChanges.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Vehicle Status Changes. Pass next_cursor as start_cursor to continue paging.',
	},
	'vehicleStatuses.create': {
		riskLevel: 'write',
		description: 'Creates a new Vehicle Status.',
	},
	'vehicleStatuses.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Vehicle Status.',
	},
	'vehicleStatuses.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of an existing Vehicle Status.',
	},
	'vehicleStatuses.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Vehicle Statuses belonging to your account. Pass next_cursor as start_cursor to continue paging.',
	},
	'vehicleStatuses.update': {
		riskLevel: 'write',
		description: 'Update a Vehicle Status.',
	},
	'vehicleTypes.create': {
		riskLevel: 'write',
		description: 'Creates a new Vehicle Type.',
	},
	'vehicleTypes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Vehicle Type.',
	},
	'vehicleTypes.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of an existing Vehicle Type.',
	},
	'vehicleTypes.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Vehicle Types belonging to your account. Pass next_cursor as start_cursor to continue paging.',
	},
	'vehicleTypes.update': {
		riskLevel: 'write',
		description: 'Update a Vehicle Type.',
	},
	'vehicleWarranties.create': {
		riskLevel: 'write',
		description:
			'Creates a new Warranty on the Vehicle in the path. A start reading on either the primary meter (`start_primary_meter`) or the secondary meter (`start_secondary_meter`) is required.',
	},
	'vehicleWarranties.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Warranty.',
	},
	'vehicleWarranties.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of a Warranty.',
	},
	'vehicleWarranties.list': {
		riskLevel: 'read',
		description:
			'Returns a list of the Warranties recorded for a Vehicle. Pass next_cursor as start_cursor to continue paging.',
	},
	'vehicleWarranties.update': {
		riskLevel: 'write',
		description: 'Updates an existing Warranty on the Vehicle in the path.',
	},
	'vehicles.archive': {
		riskLevel: 'destructive',
		description:
			'Archive a Vehicle. Returns 422 when the Vehicle cannot be archived, for example when it has active Work Orders.',
	},
	'vehicles.create': {
		riskLevel: 'write',
		description:
			'Creates a new vehicle. If you need to create many vehicles at once, use the Bulk API to avoid Rate Limiting errors.',
	},
	'vehicles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a Vehicle. Archived Vehicles can be deleted. Returns 422 when the Vehicle has Auto Integrate repair orders, or is on a warranty claim that is not Pending or Not Claimed (`errors.base` names the claim).',
	},
	'vehicles.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of an existing Vehicle.',
	},
	'vehicles.getCurrentAssignment': {
		riskLevel: 'read',
		description: "Retrieve the vehicle's current assignment.",
	},
	'vehicles.getPurchaseDetails': {
		riskLevel: 'read',
		description: "Retrieve the details of a Vehicle's Purchase Detail.",
	},
	'vehicles.list': {
		riskLevel: 'read',
		description:
			'Returns a list of vehicles excluding archived. Pass next_cursor as start_cursor to continue paging.',
	},
	'vehicles.listArchived': {
		riskLevel: 'read',
		description:
			'Returns a list of archived vehicles. Pass next_cursor as start_cursor to continue paging.',
	},
	'vehicles.listLinkedVehicles': {
		riskLevel: 'read',
		description:
			"List the Vehicle's Linked Vehicles. Pass next_cursor as start_cursor to continue paging.",
	},
	'vehicles.listMeterEntries': {
		riskLevel: 'read',
		description:
			"List a Vehicle's Meter Entries. Pass next_cursor as start_cursor to continue paging.",
	},
	'vehicles.listServiceEntries': {
		riskLevel: 'read',
		description:
			"List a Vehicle's Service Entries. Pass next_cursor as start_cursor to continue paging.",
	},
	'vehicles.listVehicleAssignments': {
		riskLevel: 'read',
		description:
			"List the Vehicle's assignments. Pass next_cursor as start_cursor to continue paging.",
	},
	'vehicles.restore': {
		riskLevel: 'destructive',
		description: 'Restore a Vehicle.',
	},
	'vehicles.search': {
		riskLevel: 'read',
		description:
			'Returns a list of vehicles excluding archived. Matches behavior of `List` action, but accepts parameters including filters in request body. Pass next_cursor as start_cursor to continue paging.',
	},
	'vehicles.searchArchived': {
		riskLevel: 'read',
		description:
			'Returns a list of archived vehicles. Matches behavior of `Archived` action, but accepts parameters including filters in request body. Pass next_cursor as start_cursor to continue paging.',
	},
	'vehicles.update': {
		riskLevel: 'write',
		description:
			'Update a Vehicle. If you need to update many Vehicles at once, use the Bulk API to avoid Rate Limiting errors.',
	},
	'vehiclesIssues.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Issues associated with a Vehicle. Pass next_cursor as start_cursor to continue paging.',
	},
	'vehiclesLocationEntries.create': {
		riskLevel: 'write',
		description:
			'Create a new LocationEntry. If you need to create many Location Entries at once, use the Bulk API to avoid Rate Limiting errors.',
	},
	'vehiclesLocationEntries.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Location Entry.',
	},
	'vehiclesLocationEntries.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of a LocationEntry.',
	},
	'vehiclesLocationEntries.list': {
		riskLevel: 'read',
		description:
			'Returns a list of your Location Entries. Pass next_cursor as start_cursor to continue paging.',
	},
	'vehiclesLocationEntries.update': {
		riskLevel: 'write',
		description: 'Updates an existing LocationEntry.',
	},
	'vendors.archive': {
		riskLevel: 'destructive',
		description: 'Archive a Vendor.',
	},
	'vendors.create': {
		riskLevel: 'write',
		description: 'Creates a new Vendor.',
	},
	'vendors.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Vendor.',
	},
	'vendors.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of an existing Vendor.',
	},
	'vendors.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Vendors belonging to your account. Pass next_cursor as start_cursor to continue paging.',
	},
	'vendors.listArchived': {
		riskLevel: 'read',
		description:
			'List archived Vendors. Pass next_cursor as start_cursor to continue paging.',
	},
	'vendors.restore': {
		riskLevel: 'destructive',
		description: 'Restore a Vendor.',
	},
	'vendors.update': {
		riskLevel: 'write',
		description: 'Update a Vendor.',
	},
	'vmrsReasonForRepairs.list': {
		riskLevel: 'read',
		description:
			'Returns a list of VMRS Reason for Repairs belonging to your account.',
	},
	'watchers.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Watchers as an array of Contact objects for a given Watchable type and ID. The ID should be that of the Watchable type being queried. Pass next_cursor as start_cursor to continue paging.',
	},
	'watchers.search': {
		riskLevel: 'read',
		description:
			'Returns a list of Watchers as an array of Contact objects for a given Watchable type and ID. The ID should be that of the Watchable type being queried. Matches behavior of `List` action, but accepts parameters including filters in request body. Pass next_cursor as start_cursor to continue paging.',
	},
	'watchers.unwatch': {
		riskLevel: 'write',
		description:
			'The sender of this request will be removed from the Watchers of the record that is associated with the given Watchable type and ID. The ID should be that of the Watchable type being queried.',
	},
	'watchers.watch': {
		riskLevel: 'write',
		description:
			'The sender of this request will be added to the Watchers of the record that is associated with the given Watchable type and ID. The ID should be that of the Watchable type being queried.',
	},
	'webhookEvents.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of an existing Webhook Event.',
	},
	'webhookEvents.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Webhook events belonging to your account. Pass next_cursor as start_cursor to continue paging.',
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		description: 'Creates a new Webhook.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Webhook.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of an existing Webhook.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Webhooks belonging to your account. Pass next_cursor as start_cursor to continue paging.',
	},
	'webhooks.update': {
		riskLevel: 'destructive',
		description: 'Update a Webhook.',
	},
	'workOrderLineItem.create': {
		riskLevel: 'write',
		description: 'Creates a new Work Order Line Item.',
	},
	'workOrderLineItems.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Work Order Line Item.',
	},
	'workOrderLineItems.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of an existing Work Order Line Item.',
	},
	'workOrderLineItems.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Line Items for a given Work Order. Pass next_cursor as start_cursor to continue paging.',
	},
	'workOrderLineItems.update': {
		riskLevel: 'destructive',
		description:
			'Update a Work Order Line Item. To delete one of its sub line items, send it in `work_order_sub_line_items_attributes` with its `id`, its `item_type` (`Part` or `Contact`), and `_destroy` set to `true`.',
	},
	'workOrderStatuses.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of an existing Work Order Status.',
	},
	'workOrderStatuses.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Work Order Statuses belonging to your account. Pass next_cursor as start_cursor to continue paging.',
	},
	'workOrders.create': {
		riskLevel: 'destructive',
		description: 'Creates a new work order.',
	},
	'workOrders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a Work Order Returns 422 when the Work Order is on a warranty claim that is not Pending or Not Claimed; `errors.base` names the claim.',
	},
	'workOrders.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of an existing Work Order.',
	},
	'workOrders.list': {
		riskLevel: 'read',
		description:
			'Returns a list of work orders. Pass next_cursor as start_cursor to continue paging.',
	},
	'workOrders.update': {
		riskLevel: 'destructive',
		description:
			'Update a Work Order Returns 422 when a line item removed with `_destroy` is on a warranty claim that is not Pending, Returned or Not Claimed; `errors.base` gives the reason.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof fleetioEndpointsNested>;
