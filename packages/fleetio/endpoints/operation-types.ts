// Generated from Fleetio's OpenAPI spec (https://developer.fleetio.com/schemas/2025-05-05.yaml,
// fetched 2026-12-11); fleetio-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type FleetioJsonValue =
	| null
	| boolean
	| number
	| string
	| FleetioJsonValue[]
	| { [key: string]: FleetioJsonValue | undefined };

export const FLEETIO_OPERATION_IDS = [
	'accidents.create',
	'accidents.delete',
	'accidents.get',
	'accidents.list',
	'accidents.update',
	'accounts.list',
	'acquisitions.create',
	'acquisitions.delete',
	'acquisitions.get',
	'acquisitions.list',
	'acquisitions.update',
	'axleConfigTemplates.list',
	'axleConfigs.create',
	'axleConfigs.get',
	'axleConfigs.list',
	'chargingEntries.create',
	'chargingEntries.delete',
	'chargingEntries.get',
	'chargingEntries.list',
	'chargingEntries.update',
	'comments.create',
	'comments.delete',
	'comments.get',
	'comments.list',
	'comments.update',
	'contactRenewalReminders.create',
	'contactRenewalReminders.delete',
	'contactRenewalReminders.get',
	'contactRenewalReminders.list',
	'contactRenewalReminders.update',
	'contactRenewalTypes.create',
	'contactRenewalTypes.delete',
	'contactRenewalTypes.get',
	'contactRenewalTypes.list',
	'contactRenewalTypes.update',
	'contacts.archive',
	'contacts.create',
	'contacts.delete',
	'contacts.get',
	'contacts.list',
	'contacts.listArchived',
	'contacts.restore',
	'contacts.search',
	'contacts.searchArchived',
	'contacts.update',
	'customFields.list',
	'customObjectTemplates.create',
	'customObjectTemplates.delete',
	'customObjectTemplates.get',
	'customObjectTemplates.list',
	'customObjectTemplates.update',
	'customObjects.create',
	'customObjects.delete',
	'customObjects.get',
	'customObjects.list',
	'customObjects.update',
	'equipment.archive',
	'equipment.create',
	'equipment.delete',
	'equipment.get',
	'equipment.list',
	'equipment.restore',
	'equipment.update',
	'equipmentAssignments.create',
	'equipmentAssignments.list',
	'equipmentAssignments.unassign',
	'equipmentLocationEntries.create',
	'equipmentLocationEntries.delete',
	'equipmentLocationEntries.get',
	'equipmentLocationEntries.list',
	'equipmentLocationEntries.update',
	'equipmentStatuses.create',
	'equipmentStatuses.delete',
	'equipmentStatuses.get',
	'equipmentStatuses.list',
	'equipmentStatuses.update',
	'equipmentTypes.create',
	'equipmentTypes.delete',
	'equipmentTypes.get',
	'equipmentTypes.list',
	'equipmentTypes.update',
	'expenseEntries.create',
	'expenseEntries.delete',
	'expenseEntries.get',
	'expenseEntries.list',
	'expenseEntries.update',
	'expenseEntryTypes.create',
	'expenseEntryTypes.delete',
	'expenseEntryTypes.get',
	'expenseEntryTypes.list',
	'expenseEntryTypes.update',
	'faultRules.create',
	'faultRules.delete',
	'faultRules.get',
	'faultRules.list',
	'faultRules.update',
	'faults.create',
	'faults.delete',
	'faults.get',
	'faults.list',
	'faults.update',
	'fuelEntries.create',
	'fuelEntries.delete',
	'fuelEntries.get',
	'fuelEntries.list',
	'fuelEntries.update',
	'fuelTypes.create',
	'fuelTypes.delete',
	'fuelTypes.get',
	'fuelTypes.list',
	'fuelTypes.update',
	'groups.create',
	'groups.delete',
	'groups.get',
	'groups.list',
	'groups.update',
	'imports.getResults',
	'imports.list',
	'inspectionForms.get',
	'inspectionForms.list',
	'inspectionSchedules.get',
	'inspectionSchedules.list',
	'inventoryAdjustmentReasons.list',
	'inventoryJournalEntries.create',
	'inventoryJournalEntries.get',
	'inventoryJournalEntries.list',
	'issuePriorities.get',
	'issuePriorities.list',
	'issues.close',
	'issues.create',
	'issues.delete',
	'issues.get',
	'issues.list',
	'issues.reopen',
	'issues.resolve',
	'issues.update',
	'labels.create',
	'labels.list',
	'meterEntries.create',
	'meterEntries.delete',
	'meterEntries.get',
	'meterEntries.list',
	'meterEntries.update',
	'motorPoolReservations.approve',
	'motorPoolReservations.cancel',
	'motorPoolReservations.checkOut',
	'motorPoolReservations.complete',
	'motorPoolReservations.create',
	'motorPoolReservations.deny',
	'motorPoolReservations.get',
	'motorPoolReservations.list',
	'motorPoolReservations.return',
	'motorPoolReservations.update',
	'partLocationDetailInventorySets.list',
	'partLocationDetails.list',
	'partLocations.list',
	'parts.archive',
	'parts.create',
	'parts.delete',
	'parts.get',
	'parts.list',
	'parts.listArchived',
	'parts.restore',
	'parts.update',
	'paymentProfiles.list',
	'places.create',
	'places.delete',
	'places.get',
	'places.list',
	'places.update',
	'purchaseDetails.delete',
	'purchaseDetails.get',
	'purchaseDetails.list',
	'purchaseOrderLineItems.create',
	'purchaseOrderLineItems.delete',
	'purchaseOrderLineItems.get',
	'purchaseOrderLineItems.list',
	'purchaseOrderLineItems.update',
	'purchaseOrders.approve',
	'purchaseOrders.close',
	'purchaseOrders.create',
	'purchaseOrders.delete',
	'purchaseOrders.get',
	'purchaseOrders.list',
	'purchaseOrders.purchase',
	'purchaseOrders.reject',
	'purchaseOrders.submitForApproval',
	'purchaseOrders.undoPurchase',
	'purchaseOrders.update',
	'recordSets.list',
	'repairOrderNotificationPolicies.create',
	'repairOrderNotificationPolicies.delete',
	'repairOrderNotificationPolicies.get',
	'repairOrderNotificationPolicies.list',
	'repairOrderNotificationPolicies.update',
	'roles.create',
	'roles.delete',
	'roles.get',
	'roles.list',
	'roles.update',
	'serviceEntries.create',
	'serviceEntries.delete',
	'serviceEntries.get',
	'serviceEntries.list',
	'serviceEntries.update',
	'serviceEntryLineItem.create',
	'serviceEntryLineItems.delete',
	'serviceEntryLineItems.get',
	'serviceEntryLineItems.list',
	'serviceEntryLineItems.update',
	'serviceReminders.create',
	'serviceReminders.delete',
	'serviceReminders.get',
	'serviceReminders.list',
	'serviceReminders.update',
	'serviceTasks.create',
	'serviceTasks.delete',
	'serviceTasks.get',
	'serviceTasks.list',
	'serviceTasks.update',
	'submittedInspectionForms.delete',
	'submittedInspectionForms.get',
	'submittedInspectionForms.list',
	'tires.create',
	'tires.get',
	'tires.list',
	'tires.update',
	'users.getCurrent',
	'vehicle.listFuelEntries',
	'vehicleAssignments.create',
	'vehicleAssignments.delete',
	'vehicleAssignments.get',
	'vehicleAssignments.list',
	'vehicleAssignments.unassign',
	'vehicleAssignments.update',
	'vehicleRenewalReminders.create',
	'vehicleRenewalReminders.delete',
	'vehicleRenewalReminders.get',
	'vehicleRenewalReminders.list',
	'vehicleRenewalReminders.update',
	'vehicleRenewalTypes.create',
	'vehicleRenewalTypes.delete',
	'vehicleRenewalTypes.get',
	'vehicleRenewalTypes.list',
	'vehicleRenewalTypes.update',
	'vehicleStatusChanges.list',
	'vehicleStatuses.create',
	'vehicleStatuses.delete',
	'vehicleStatuses.get',
	'vehicleStatuses.list',
	'vehicleStatuses.update',
	'vehicleTypes.create',
	'vehicleTypes.delete',
	'vehicleTypes.get',
	'vehicleTypes.list',
	'vehicleTypes.update',
	'vehicleWarranties.create',
	'vehicleWarranties.delete',
	'vehicleWarranties.get',
	'vehicleWarranties.list',
	'vehicleWarranties.update',
	'vehicles.archive',
	'vehicles.create',
	'vehicles.delete',
	'vehicles.get',
	'vehicles.getCurrentAssignment',
	'vehicles.getPurchaseDetails',
	'vehicles.list',
	'vehicles.listArchived',
	'vehicles.listLinkedVehicles',
	'vehicles.listMeterEntries',
	'vehicles.listServiceEntries',
	'vehicles.listVehicleAssignments',
	'vehicles.restore',
	'vehicles.search',
	'vehicles.searchArchived',
	'vehicles.update',
	'vehiclesIssues.list',
	'vehiclesLocationEntries.create',
	'vehiclesLocationEntries.delete',
	'vehiclesLocationEntries.get',
	'vehiclesLocationEntries.list',
	'vehiclesLocationEntries.update',
	'vendors.archive',
	'vendors.create',
	'vendors.delete',
	'vendors.get',
	'vendors.list',
	'vendors.listArchived',
	'vendors.restore',
	'vendors.update',
	'vmrsReasonForRepairs.list',
	'watchers.list',
	'watchers.search',
	'watchers.unwatch',
	'watchers.watch',
	'webhookEvents.get',
	'webhookEvents.list',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.list',
	'webhooks.update',
	'workOrderLineItem.create',
	'workOrderLineItems.delete',
	'workOrderLineItems.get',
	'workOrderLineItems.list',
	'workOrderLineItems.update',
	'workOrderStatuses.get',
	'workOrderStatuses.list',
	'workOrders.create',
	'workOrders.delete',
	'workOrders.get',
	'workOrders.list',
	'workOrders.update',
] as const;

export type FleetioOperationId = (typeof FLEETIO_OPERATION_IDS)[number];

/** The acquisition type of the asset. */
export type FleetioAcquisitionTypeInput = 'loan' | 'lease';

export type FleetioAcquisitionTypeFilterInput = {
	eq: 'loan' | 'lease';
};

export type FleetioArchivedSortsInput = {
	archived_at?: FleetioSortAscDescInput;
	id?: FleetioSortAscDescDefaultDescInput;
};

/** When `true`, any new `Service Task Line Item` in the request whose [Service Task](/docs/api/service-tasks) has a linked [Inspection Form](/docs/api/inspection-forms) automatically gets a corresponding `Inspection Form Sub Line Item`, provided the work order's asset has an active [Inspection… */
export type FleetioAutoLinkInspectionLineItemsParameterInput = boolean;

export type FleetioBooleanFilterInput = {
	eq: 'true' | 'false';
};

/** The type of record that the Comment will be left on. Must be associated with a matching `commentable_id`. */
export type FleetioCommentableTypeInput =
	| 'Contact'
	| 'FleetcorCard'
	| 'FuelEntry'
	| 'InventoryJournalEntry'
	| 'Issue'
	| 'Part'
	| 'PurchaseOrder'
	| 'ServiceEntry'
	| 'ServiceReminder'
	| 'SubmittedInspectionItem'
	| 'Vehicle'
	| 'VehicleAssignment'
	| 'Vendor'
	| 'WexCard'
	| 'WorkOrder';

export type FleetioCommentsAttributesInput = {
	/** The title of the comment. */
	title?: string;
	/** The comment text. */
	comment?: string;
};

/** The `email` and `employee_number` filters match no Contacts when the caller's role cannot view basic contact info or contact and personal info, respectively. */
export type FleetioContactFiltersInput = {
	email?: FleetioLikeEqFilterInput;
	last_name?: FleetioLikeEqFilterInput;
	group_id?: FleetioEqFilterInput;
	employee_number?: FleetioEqFilterInput;
	created_at?: FleetioLtLteGtGteFilterInput;
	updated_at?: FleetioLtLteGtGteFilterInput;
};

export type FleetioContactRenewalReminderStatusFilterInput = {
	eq: 'ok' | 'overdue' | 'due_soon';
};

export type FleetioContactSortsInput = {
	group_id?: FleetioSortAscDescInput;
	created_at?: FleetioSortAscDescInput;
	updated_at?: FleetioSortAscDescInput;
	id?: FleetioSortAscDescDefaultDescInput;
};

/** *Full details on working with Custom Fields [here](/docs/overview/custom-fields). */
export type FleetioCustomFieldsInput = Record<string, FleetioJsonValue> | null;

export type FleetioCustomObjectCreateParametersInput = {
	/** The custom field values for the new Custom Object. Allowed keys and value formats depend on the target Custom Object Template. */
	custom_fields: Record<string, FleetioJsonValue>;
};

export type FleetioCustomObjectTemplateCreateParametersInput = {
	/** The singular display name of the template. */
	name: string;
	/** The plural display name of the template. */
	plural_name: string;
	/** The Fleetio icon name to use for this template. */
	icon_name: string;
	/** Optional descriptive text for the template. */
	description?: string | null;
	/** Whether to enable the template immediately. Enabling requires at least one custom field configured for the template. */
	enabled?: boolean;
};

/** The type of discount applied to this record. */
export type FleetioDiscountTypeInput = 'fixed' | 'percentage' | null;

export type FleetioEqFilterInput = {
	eq: string;
};

export type FleetioEqLtLteGtGteFilterInput =
	| FleetioEqFilterInput
	| FleetioLtFilterInput
	| FleetioLteFilterInput
	| FleetioGtFilterInput
	| FleetioGteFilterInput;

export type FleetioFrequencyInput =
	| 'day'
	| 'week'
	| 'month'
	| 'year'
	| 'days'
	| 'weeks'
	| 'months'
	| 'years'
	| null;

export type FleetioFrequencyParameterInput =
	| 'days'
	| 'weeks'
	| 'months'
	| 'years';

export type FleetioGeolocationInput = {
	gps_device?: string | null;
	original_vendor?: string | null;
	exception_distance_in_mi?: number | null;
	exception_distance_in_km?: number | null;
} | null;

export type FleetioGtFilterInput = {
	gt: string;
};

export type FleetioGteFilterInput = {
	gte: string;
};

export type FleetioIdInput = number;

export type FleetioIncludeEqFilterInput =
	| FleetioIncludeFilterInput
	| FleetioEqFilterInput;

export type FleetioIncludeFilterInput = {
	include: string | Array<string>;
};

export type FleetioInspectionScheduleStatusFilterInput = {
	eq: 'ok' | 'overdue' | 'due_soon';
};

/** A comma separated list of tags associated with this record. The only delimiter allowed is a comma (`,`). Please remove any commas from your labels before saving the record. */
export type FleetioLabelListParametersInput = string;

export type FleetioLikeEqFilterInput =
	| FleetioLikeFilterInput
	| FleetioEqFilterInput;

export type FleetioLikeFilterInput = {
	like: string;
};

export type FleetioLtFilterInput = {
	lt: string;
};

export type FleetioLtLteGtGteFilterInput =
	| FleetioLtFilterInput
	| FleetioLteFilterInput
	| FleetioGtFilterInput
	| FleetioGteFilterInput;

export type FleetioLteFilterInput = {
	lte: string;
};

export type FleetioMeasurementSystemInput = 'imperial' | 'metric';

/** The measurement unit used for the Vehicle's primary, or secondary (if applicable), meter. */
export type FleetioMeterUnitInput = 'km' | 'hr' | 'mi' | null;

export type FleetioMotorPoolReservationLineItemsAttributesInput = Array<{
	/** The ID of an existing line item to update. Omit to add a new one. */
	id?: number | null;
	/** The label shown for this line item. */
	title?: string;
	/** The kind of charge this line item represents. */
	kind?: 'duration' | 'meter' | 'flat';
	/** The unit this line item is rated by. Which units are valid depends on `kind`. */
	unit?:
		| 'mi'
		| 'km'
		| 'hr'
		| 'hour'
		| 'day'
		| 'week'
		| 'month'
		| 'year'
		| 'item';
	/** The rate for this line item, in cents. */
	unit_rate_cents?: number;
	/** The quantity of `unit`s charged for this line item. */
	quantity?: number;
	/** The display order of this line item relative to the others. */
	position?: number;
	/** The ID of the Flat Fee this line item was generated from, if any. */
	flat_fee_id?: number | null;
	/** The ID of the Rate Table Line Item this line item was resolved from, if any. */
	rate_table_line_item_id?: number | null;
	/** Whether this line item's rate has been manually overridden from its resolved Rate Table value. */
	overridden?: boolean;
	/** Set to `true` to remove this line item. */
	_destroy?: boolean;
}>;

export type FleetioMotorPoolReservationVehicleAssignmentAttributesInput = {
	starting_meter_entry_attributes?: {
		/** The meter value at the start of this Vehicle Assignment. */
		value?: number;
		/** Whether this meter entry should be voided. */
		void?: boolean;
	};
	ending_meter_entry_attributes?: {
		/** The meter value at the end of this Vehicle Assignment. */
		value?: number;
		/** Whether this meter entry should be voided. */
		void?: boolean;
	};
};

export type FleetioNullableIdInput = number | null;

/** Must be unique within the scope of your Account. You can either generate your own number or leave it blank and Fleetio will generate one for you. Fleetio will use the next number in the sequence based on your existing Purchase Orders. This becomes the unique identifier, even in endpoints. Id is… */
export type FleetioPurchaseOrderNumberInput = number;

export type FleetioRoleModuleAccessLevelInput = 'full' | 'some' | 'none';

export type FleetioServiceEntryLineItemAttributesInput = {
	id?: FleetioIdInput;
	service_task_id?: FleetioIdInput;
	type?: FleetioServiceEntryLineItemTypeInput;
	/** Free text field, used for notes or description. */
	description?: string;
	/** Total labor cost for this line item. */
	labor_cost?: number;
	/** Total parts cost for this line item. */
	parts_cost?: number;
	/** Subtotal for this line item. If `parts_cost` or `labor_cost` are non-zero, this value is ignored. */
	subtotal?: number;
	/** For nested line items. This value denotes the parent `Service Entry Line Item`. */
	service_entry_line_item_id?: number;
	/** An array of issue IDs that you want the line item to be linked to. This field can be passed several times to the server if you wish to link more than one issue (see cURL example). */
	issue_ids?: Array<string>;
	vmrs_reason_for_repair_id?: FleetioIdInput;
	vmrs_system_group_id?: FleetioIdInput;
	vmrs_system_id?: FleetioIdInput;
	vmrs_component_id?: FleetioIdInput;
	vmrs_assembly_id?: FleetioIdInput;
};

/** Denotes the type of the ServiceEntryLineItem */
export type FleetioServiceEntryLineItemTypeInput =
	| 'ServiceEntryServiceTaskLineItem'
	| 'ServiceEntryLaborLineItem'
	| 'ServiceEntryPartLineItem'
	| 'ServiceEntryTaxLineItem'
	| 'ServiceEntryFeeLineItem'
	| 'ServiceEntryTireLineItem'
	| 'ServiceEntryFreeTextLineItem';

export type FleetioServiceReminderStatusFilterInput = {
	eq: 'ok' | 'overdue' | 'due_soon' | 'snoozed';
};

export type FleetioSortAscDescInput = 'asc' | 'desc';

export type FleetioSortAscDescDefaultDescInput = 'asc' | 'desc';

/** The type of tax to apply to this record. */
export type FleetioTaxTypeInput = 'fixed' | 'percentage' | null;

export type FleetioVehicleArchivedFiltersInput = {
	name?: FleetioLikeEqFilterInput;
	vin?: FleetioLikeEqFilterInput;
	license_plate?: FleetioLikeEqFilterInput;
	external_id?: FleetioLikeFilterInput;
	archived_at?: FleetioLtLteGtGteFilterInput;
};

export type FleetioVehicleFiltersInput = {
	name?: FleetioLikeEqFilterInput;
	vin?: FleetioLikeEqFilterInput;
	license_plate?: FleetioLikeEqFilterInput;
	external_id?: FleetioLikeFilterInput;
	labels?: FleetioIncludeFilterInput;
	group_id?: FleetioEqFilterInput;
	vehicle_status_id?: FleetioEqFilterInput;
	vehicle_type_id?: FleetioEqFilterInput;
	created_at?: FleetioLtLteGtGteFilterInput;
	updated_at?: FleetioLtLteGtGteFilterInput;
};

export type FleetioVehicleOwnershipInput =
	| 'owned'
	| 'leased'
	| 'rented'
	| 'customer'
	| 'financed'
	| 'rent_to_own';

export type FleetioVehicleRenewalReminderStatusFilterInput = {
	eq: 'ok' | 'overdue' | 'due_soon';
};

export type FleetioVehicleSortsInput = {
	name?: FleetioSortAscDescInput;
	created_at?: FleetioSortAscDescInput;
	updated_at?: FleetioSortAscDescInput;
	id?: FleetioSortAscDescDefaultDescInput;
};

export type FleetioVolumeUnitInput = 'us_gallons' | 'uk_gallons' | 'liters';

export type FleetioWatcherFiltersInput = {
	email?: FleetioLikeEqFilterInput;
	name?: FleetioLikeEqFilterInput;
	group_id?: FleetioEqFilterInput;
	created_at?: FleetioLtLteGtGteFilterInput;
	updated_at?: FleetioLtLteGtGteFilterInput;
};

export type FleetioWatcherSortsInput = {
	group_id?: FleetioSortAscDescInput;
	created_at?: FleetioSortAscDescInput;
	updated_at?: FleetioSortAscDescInput;
	id?: FleetioSortAscDescDefaultDescInput;
};

export type FleetioWorkOrderLineItemsAttributesInput = {
	/** The ID of this Work Order Line Item. Required if this is a Work Order Line Item being updated. */
	id?: number;
	/** The Type of the item associated with this Work Order Line Item. */
	item_type?: 'Issue' | 'ServiceTask';
	/** The name of the item associated with this Work Order Line Item. */
	item_name?: string;
	/** A description of this Work Order Line Item. */
	description?: string;
	/** The ID of the item associated with this Work Order Line Item. */
	item_id?: number;
	/** The cost of labor of this line item. */
	labor_cost?: number;
	/** The cost of `Parts` of this line item. */
	parts_cost?: number;
	/** The position of this line item in a list of line items. */
	position?: number;
	/** The subtotal of this line item. */
	subtotal?: number;
	type?: 'WorkOrderServiceTaskLineItem' | 'WorkOrderFreeTextLineItem';
	/** The ID of the VMRS Reason for Repair associated with this Work Order Line Item. */
	vmrs_reason_for_repair_id?: number;
	/** The ID of the VMRS System Group associated with this Work Order Line Item. */
	vmrs_system_group_id?: number;
	/** The ID of the VMRS System associated with this Work Order Line Item. */
	vmrs_system_id?: number;
	/** The ID of the VMRS Assembly associated with this Work Order Line Item. */
	vmrs_assembly_id?: number;
	/** The ID of the VMRS Component associated with this Work Order Line Item. */
	vmrs_component_id?: number;
	/** The IDs of any `Issues` associated with this Work Order Line Item. */
	issue_ids?: Array<number>;
	/** A list of any `Work Order Sub Line Items` to be added. */
	work_order_sub_line_items_attributes?: Array<FleetioWorkOrderSubLineItemsAttributesInput>;
	/** A list of any `Work Order Part Line Items` to be added. */
	work_order_part_line_items_attributes?: Array<FleetioWorkOrderSubLineItemsAttributesInput>;
	/** A list of any `Work Order Labor Line Items` to be added. */
	work_order_labor_line_items_attributes?: Array<FleetioWorkOrderSubLineItemsAttributesInput>;
};

export type FleetioWorkOrderSubLineItemsAttributesInput = {
	/** The ID of this Work Order Sub Line Item. Required if this is a Work Order Sub Line Item being updated. */
	id?: number;
	type?: 'WorkOrderPartLineItem' | 'WorkOrderLaborLineItem';
	/** The ID of the `Part` or `Contact` associated with this Work Order Line Item. */
	item_id?: number;
	item_type?: 'Part' | 'Contact';
	/** The quantity of the `Part` or `Contact` associated with this Work Order Line Item. */
	quantity?: number;
	/** This ID refers to the details of the `Part` at a specific `Part Location`. You can send a GET request to `https://secure.fleetio.com/api/v1/parts/:id` to get any `part_location_detail_id`(s) for a `Part`. The `id` attribute under the `part_locations` object is the value that corresponds to this… */
	part_location_detail_id?: number;
	/** The position of this Work Order Line Item in a list of line items. */
	position?: number;
	/** The description of this Work Order Line Item. */
	description?: string;
	/** The ID of the `Inventory Set` associated with this Work Order Line Item. This is only required if the Part is associated with an [Inventory Set](/docs/api/v-3-part-location-detail-inventory-sets-index). */
	inventory_set_id?: number;
	/** The ID of the VMRS Reason for Repair associated with this Work Order Line Item. */
	vmrs_reason_for_repair_id?: number;
	/** The ID of the VMRS System Group associated with this Work Order Line Item. */
	vmrs_system_group_id?: number;
	/** The ID of the VMRS System associated with this Work Order Line Item. */
	vmrs_system_id?: number;
	/** The ID of the VMRS Assembly associated with this Work Order Line Item. */
	vmrs_assembly_id?: number;
	/** The ID of the VMRS Component associated with this Work Order Line Item. */
	vmrs_component_id?: number;
	labor_time_entries_attributes?: Array<{
		/** The date and time at which this Labor Time Entry was started. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		started_at?: string;
		/** The date and time at which this Labor Time Entry was ended. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		ended_at?: string;
		contact_id?: FleetioNullableIdInput;
		/** Latitude of the device when this Labor Time Entry was started. `null` when no location is available. */
		clock_in_latitude?: number | null;
		/** Longitude of the device when this Labor Time Entry was started. `null` when no location is available. */
		clock_in_longitude?: number | null;
		/** Latitude of the device when this Labor Time Entry was ended. `null` when no location is available. */
		clock_out_latitude?: number | null;
		/** Longitude of the device when this Labor Time Entry was ended. `null` when no location is available. */
		clock_out_longitude?: number | null;
	}>;
};

/** An Accident */
export type FleetioAccident = {
	/** The unique identifier of the Accident. */
	id?: number | null;
	/** Whether the Accident is open or closed. */
	state?: string | null;
	/** The id of the Vehicle involved in the Accident. */
	vehicle_id?: number | null;
	/** The id of the Contact who was driving. */
	driver_id?: number | null;
	/** The date and time at which the Accident occurred. */
	occurred_at?: string | null;
	/** The date and time at which the Accident was opened. */
	opened_at?: string | null;
	/** The date and time at which the Accident was closed. */
	closed_at?: string | null;
	/** The id of the User who closed the Accident. */
	closed_by_id?: number | null;
	/** The note recorded when the Accident was closed. */
	closed_note?: string | null;
	/** The id of the User who created the Accident. */
	created_by_id?: number | null;
	/** The street address where the Accident occurred. */
	street_address?: string | null;
	/** The second line of the street address. */
	street_address_line_2?: string | null;
	/** The city where the Accident occurred. */
	city?: string | null;
	/** The state, province, or territory where the Accident occurred. */
	region?: string | null;
	/** The postal code where the Accident occurred. */
	postal_code?: string | null;
	/** The country where the Accident occurred. */
	country?: string | null;
	/** The latitude where the Accident occurred. */
	latitude?: number | null;
	/** The longitude where the Accident occurred. */
	longitude?: number | null;
	/** How the Accident was detected or reported. */
	detection_source?: string | null;
	/** The weather conditions at the time of the Accident. */
	weather?: string | null;
	/** The road conditions at the time of the Accident. */
	road_condition?: string | null;
	/** The type of Accident. */
	accident_type?: string | null;
	/** A description of the damage. */
	damage_description?: string | null;
	/** The driver's statement about the Accident. */
	driver_statement?: string | null;
	/** The most serious level of injury reported. */
	injuries_reported?: string | null;
	/** The police report number. */
	police_report_number?: string | null;
	/** The name of the other party involved. */
	other_party_name?: string | null;
	/** The phone number of the other party involved. */
	other_party_phone?: string | null;
	/** The insurance details of the other party involved. */
	other_party_insurance?: string | null;
	/** The vehicle of the other party involved. */
	other_party_vehicle?: string | null;
	/** The name of a witness. */
	witness_name?: string | null;
	/** The contact details of a witness. */
	witness_contact?: string | null;
	/** Additional notes about the Accident. */
	additional_notes?: string | null;
	/** The insurance claim number. */
	insurance_claim_number?: string | null;
	/** The number of units involved in the Accident. */
	units_involved?: number | null;
	/** The total number of people injured. */
	total_injured?: number | null;
	/** Whether the driver was at fault. */
	driver_at_fault?: boolean | null;
	/** Whether the vehicle was a total loss. */
	total_loss?: boolean | null;
	/** Whether the vehicle was operable after the Accident. */
	vehicle_operable?: boolean | null;
	/** An identifier from an external system. It is set by the API caller and is not unique. */
	external_id?: string | null;
	/** The count of comments on the Accident. */
	comments_count?: number | null;
	/** The count of documents on the Accident. */
	documents_count?: number | null;
	/** The count of images on the Accident. */
	images_count?: number | null;
	/** The date and time at which the Accident's Vehicle was archived. */
	vehicle_archived_at?: string | null;
	/** The date and time at which the Accident was created. */
	created_at?: string | null;
	/** The date and time at which the Accident was last updated. */
	updated_at?: string | null;
	/** The id of the linked Work Order. Null when none is linked or the caller cannot read it. */
	work_order_id?: number | null;
	/** The id of the linked Service Entry. Null when none is linked or the caller cannot read it. */
	service_entry_id?: number | null;
	/** The ids of the Contacts assigned to the Accident. */
	assigned_contact_ids?: Array<number> | null;
	custom_fields?: FleetioCustomFields | null;
	vehicle?: FleetioVehicleMini | null;
	/** The Contact who was driving. The email and employee are omitted when the caller's role cannot view basic contact info, and the employee_number is omitted when it cannot view contact and personal info. All three are omitted when the Contact is outside the caller's contacts record set. */
	driver?: FleetioContactMini | null;
	/** The Contacts assigned to the Accident. The email and employee of each are omitted when the caller's role cannot view basic contact info, and the employee_number of each is omitted when it cannot view contact and personal info. All three are omitted for a Contact outside the caller's contacts… */
	assigned_contacts?: Array<FleetioContactMini> | null;
};

/** An Account */
export type FleetioAccount = {
	id?: number | null;
	/** The date and time at which this record was created. */
	created_at?: string | null;
	/** The date and time at which this record was most recently updated. */
	updated_at?: string | null;
	account_membership_id?: FleetioId | null;
	/** The name of the Account. */
	name?: string | null;
	/** The logo of the Account. */
	logo_url?: string | null;
	/** The membership type of the current `User`. */
	user_type?: string | null;
	/** The URL token used to identify the Account. */
	token?: string | null;
	/** Whether or not this Account uses 24 hour time format. */
	time_24_format?: boolean | null;
	/** The default currency symbols used by the Account. */
	currency_symbol?: string | null;
	/** The ID of the organization this Account belongs to. */
	organization_id?: number | null;
	organization_type?: string | null;
	/** The city the Account belongs to. */
	city?: string | null;
	/** The region the Account belongs to. */
	region?: string | null;
	/** The postal code or ZIP code the Account belongs to. */
	postal_code?: string | null;
	/** The street address of the Account. */
	street_address?: string | null;
	/** Street address line 2 of the Account. */
	street_address_line_2?: string | null;
	/** The country of the Account. */
	country?: string | null;
	/** Whether or not the Account can view Vehicles. */
	read_vehicles?: boolean | null;
	/** Whether or not the Account can manage Vehicles. */
	manage_vehicles?: boolean | null;
	/** Whether or not the Account can create Vehicles. */
	create_vehicles?: boolean | null;
	/** Whether or not the Account can view Fuel Entries. */
	read_fuel_entries?: boolean | null;
	/** Whether or not the Account can manage Fuel Entries. */
	manage_fuel_entries?: boolean | null;
	/** Whether or not the Account can view Service Entries. */
	read_service_entries?: boolean | null;
	/** Whether or not the Account can manage Service Entries. */
	manage_service_entries?: boolean | null;
	/** Whether or not the Account can view Issues. */
	read_issues?: boolean | null;
	/** Whether or not the Account can manage Issues. */
	manage_issues?: boolean | null;
	/** Whether or not the Account can view Work Orders. */
	read_work_orders?: boolean | null;
	/** Whether or not the Account can manage Work Orders. */
	manage_work_orders?: boolean | null;
	/** Whether or not the Account can view Service Reminders. */
	read_service_reminders?: boolean | null;
	/** Whether or not the Account can manage Service Reminders. */
	manage_service_reminders?: boolean | null;
	/** Whether or not the Account can view Vehicle Renewal Reminders. */
	read_vehicle_renewal_reminders?: boolean | null;
	/** Whether or not the Account can manage Vehicle Renewal Reminders. */
	manage_vehicle_renewal_reminders?: boolean | null;
	/** Whether or not the Account can view Comments. */
	read_comments?: boolean | null;
	/** Whether or not the Account can manage Comments. */
	manage_comments?: boolean | null;
	/** Whether or not the Account can view Meter Entries. */
	read_meter_entries?: boolean | null;
	/** Whether or not the Account can manage Meter Entries. */
	manage_meter_entries?: boolean | null;
	/** Whether or not the Account can view Groups. */
	read_groups?: boolean | null;
	/** Whether or not the Account can view Contacts. */
	read_contacts?: boolean | null;
	/** Whether or not the Account is subscribed to a Fleetio plan. */
	fleetio_manage?: boolean | null;
	/** Whether or not the Account has inspections enabled. */
	inspections?: boolean | null;
	/** Whether or not the Account can update Parts. */
	update_parts?: boolean | null;
	/** Whether or not the Account can update inventory. */
	update_inventory?: boolean | null;
	/** The Part Locations allowed to be updated. */
	allowed_part_location_ids?: Array<number> | null;
	/** Whether or not the Account can create new inventory. */
	new_inventory_permissions?: boolean | null;
	/** The name of the Account's currently active Subscription Plan. */
	plan?: string | null;
	/** The state of the Account's Subscription. */
	state?: string | null;
	/** The default meter volume unit used by the Account. */
	default_meter_unit?: string | null;
	/** The default fuel volume unit used by the Account. */
	default_fuel_volume_unit?: string | null;
	/** The default system of measurement used by the Account. */
	default_system_of_measurement?: string | null;
	tax_settings?: {
		/** Configure's whether or not to include labor costs when calculating taxes. [More info](https://help.fleetio.com/s/article/Account-Settings#tax) */
		tax_free_labor?: boolean | null;
		/** Enables a secondary tax field option (Tax 2) when calculating the total amount for Work Orders and Service Entries. [More info](https://help.fleetio.com/s/article/Account-Settings#tax) */
		tax_2?: boolean | null;
		/** Specify the value to be used automatically in the _Tax 1_ field for [Work Orders](/docs/api/work-orders) and [Service Entries](/docs/api/service-entries). This is the default but this tax can be changed per record. [More info](https://help.fleetio.com/s/article/Account-Settings#tax) */
		default_tax_1?: string | null;
		/** Specify the value to be used automatically in the _Tax 2_ field for [Work Orders](/docs/api/work-orders) and [Service Entries](/docs/api/service-entries). This is the default but this tax can be changed per record. [More info](https://help.fleetio.com/s/article/Account-Settings#tax) */
		default_tax_2?: string | null;
		/** Specify if the default setting for charging sales tax on [Work Orders](/docs/api/work-orders) and [Service Entries](/docs/api/service-entries) is a fixed amount, or a percentage. This is the default but this can be changed per record. [More… */
		default_tax_type?: string | null;
	} | null;
	/** What the next `Work Order`'s number will be in the sequence. */
	next_work_order_number?: number | null;
	/** Whether or not the Account can perform offline inspections. */
	offline_inspections?: boolean | null;
	inspections_new_item_type_beta?: boolean | null;
	/** Whether or not the Account is a paying customer. */
	paying_customer?: boolean | null;
	/** Whether or not the Account is in demo mode. */
	is_demo?: boolean | null;
	/** Whether or not `Contacts`/`Users` must be assigned to a `Group`. */
	require_group?: boolean | null;
	/** Whether or not a `Meter Entry` is required when submitting a `Service Entry` or completed `Work Order`. */
	require_a_meter_entry_on_service_entry_or_completed_work_order?:
		| boolean
		| null;
	/** The `Vehicle Type` ids exempt from the `Meter Entry` requirement above. Empty when no exclusions are configured. */
	excluded_vehicle_type_ids_from_required_meter_readings?: Array<number> | null;
	/** The `Vehicle Type` ids exempt from the `Repair Priority Class` requirement. Empty when no exclusions are configured. */
	excluded_vehicle_type_ids_from_required_repair_priority_class?: Array<number> | null;
	/** Whether or not the Account is subscribed to `Repair Order` notifications. */
	has_ro_notification_subscription?: boolean | null;
	/** Whether or not a `Part` line item on a `Work Order` must have a location. */
	require_an_inventory_location_on_wo_part_line_items?: boolean | null;
	/** Whether or not forecasted dates are used for `Service Reminders`. */
	use_forecasted_dates_for_service_reminders?: boolean | null;
	/** Whether or not a repair priority class is required when submitting a `Service Entry` or completed `Work Order`. */
	require_a_rpc_on_service_entry_or_completed_work_order?: boolean | null;
	/** Whether or not the Vehicle Maintenance Reporting Standards system is enabled. */
	vmrs_system_enabled?: boolean | null;
	/** Whether or not the VMRS assembly element identification is enabled. */
	vmrs_assembly_enabled?: boolean | null;
	/** Whether or not the VMRS component identification is enabled. */
	vmrs_component_enabled?: boolean | null;
	/** Whether or not the reason for repair can be edited. */
	disable_reason_for_repair_editing?: boolean | null;
	/** Whether or not the VMRS assembly or component information can be edited. */
	disable_system_assembly_component_editing?: boolean | null;
	/** The date when the VMRS reason for repair is required on service line items. If `null`, the VMRS reason for repair is not required. */
	require_vmrs_reason_for_repair_on_service_line_items_as_of?: string | null;
	/** The date when the VMRS system group is required on service line items. If `null`, the VMRS system group is not required. */
	require_vmrs_system_group_on_service_line_items_as_of?: string | null;
	/** The amount of time in minutes that should pass before a `User` is required to log in again on Fleetio Go. If value is an empty string, the session does not timeout. */
	go_session_timeout_minutes?: string | null;
	/** Whether or not the live vehicle location map is enabled for the Account. */
	live_map_enabled?: boolean | null;
};

/** An Acquisition */
export type FleetioAcquisition = {
	id?: FleetioId | null;
	vehicle_id?: FleetioId | null;
	acquisition_type?: FleetioAcquisitionType | null;
	vendor_id?: FleetioNullableId | null;
	lender_id?: FleetioNullableId | null;
	/** The date of the first payment for the `Acquisition`, if applicable. */
	first_payment_date?: string | null;
	/** For `lease` type Acquisitions, this number represents the number of months for which the vehicle is leased. For `loan` type Acquisitions, this number represents the number of payments until the loan is paid off. */
	number_of_payments?: number | null;
	/** For `lease` type Acquisitions, this number represents the number of miles allowed each year, before additional charges will be incurred. */
	mileage_cap?: number | null;
	/** For `loan` type Acquisitions, the annual percentage rate for the loan. */
	annual_percentage_rate?: number | null;
	/** Optional data for collecting information such as the invoice number, transaction id, or receipt number. */
	reference_number?: string | null;
	/** Optional free text field for additional notes. */
	notes?: string | null;
	/** For `loan` type Acquisitions, the total principal amount at the start of the loan. */
	loan_amount?: number | null;
	/** For `loan` type Acquisitions, the amount of the initial down payment. */
	down_payment_amount?: number | null;
	/** Total amount that will be paid each month including any taxes and fees. */
	monthly_cost?: number | null;
	/** Capitalized cost per month of the `Vehicle`. */
	capitalized_cost?: number | null;
	/** For `lease` type Acquisitions, the value of the `Vehicle` at the end of the lease. */
	residual_value?: number | null;
	/** For `loan` type Acquisitions, the total purchase price of the `Vehicle`. */
	purchase_price?: number | null;
	/** For `lease` type Acquisitions, the amount charged for each mile over the mileage cap. */
	mileage_charge?: number | null;
	/** The date on which the Acquisition occurred or began. */
	acquisition_date?: string | null;
	/** The date on which the Acquisition ends or is scheduled to end. */
	acquisition_end_date?: string | null;
	/** The `Vehicle` related to the Acquisition. */
	vehicle?: Record<string, FleetioJsonValue> | null;
	/** The `Lender` related to the Acquisition. */
	lender?: Record<string, FleetioJsonValue> | null;
	/** The `Vendor` related to the Acquisition. */
	vendor?: Record<string, FleetioJsonValue> | null;
};

/** An Acquisition */
export type FleetioAcquisitionSummary = {
	id?: number | null;
	vehicle_id?: number | null;
	acquisition_type?: string | null;
	vendor_id?: number | null;
	lender_id?: number | null;
	/** The date of the first payment for the `Acquisition`, if applicable. */
	first_payment_date?: string | null;
	/** For `lease` type Acquisitions, this number represents the number of months for which the vehicle is leased. For `loan` type Acquisitions, this number represents the number of payments until the loan is paid off. */
	number_of_payments?: number | null;
	/** For `lease` type Acquisitions, this number represents the number of miles allowed each year, before additional charges will be incurred. */
	mileage_cap?: number | null;
	/** For `loan` type Acquisitions, the annual percentage rate for the loan. */
	annual_percentage_rate?: string | null;
	/** Optional data for collecting information such as the invoice number, transaction id, or receipt number. */
	reference_number?: string | null;
	/** Optional free text field for additional notes. */
	notes?: string | null;
	/** For `loan` type Acquisitions, the total principal amount at the start of the loan. */
	loan_amount_cents?: number | null;
	/** For `loan` type Acquisitions, the amount of the initial down payment. */
	down_payment_amount_cents?: number | null;
	/** Total amount that will be paid each month including any taxes and fees. */
	monthly_cost_cents?: number | null;
	/** Capitalized cost per month of the `Vehicle`. */
	capitalized_cost_cents?: number | null;
	/** For `lease` type Acquisitions, the value of the `Vehicle` at the end of the lease. */
	residual_value_cents?: number | null;
	/** For `loan` type Acquisitions, the total purchase price of the `Vehicle`. */
	purchase_price_cents?: number | null;
	/** For `lease` type Acquisitions, the amount charged for each mile over the mileage cap. */
	mileage_charge_cents?: number | null;
	/** The date on which the Acquisition occurred or began. */
	acquisition_date?: string | null;
	/** The date on which the Acquisition ends or is scheduled to end. */
	acquisition_end_date?: string | null;
	vehicle?: FleetioVehicleMini | null;
	lender?: FleetioVendorMini | null;
	vendor?: FleetioVendorMini | null;
};

/** The acquisition type of the asset. */
export type FleetioAcquisitionType = string;

export type FleetioAcquisitionTypeFilter = {
	eq?: string | null;
};

export type FleetioAddressComponents = {
	/** The street number in the address. */
	street_number?: string | null;
	/** The street name in the address. */
	street?: string | null;
	/** The city in the address. */
	city?: string | null;
	/** The region, state or province in the address. */
	region?: string | null;
	/** The abbreviated region, state or province code. */
	region_short?: string | null;
	/** The country in the address. */
	country?: string | null;
	/** The abbreviated country code. */
	country_short?: string | null;
	/** The postal code, ZIP, or equivalent in the address. */
	postal_code?: string | null;
} | null;

/** The sorts applied to the returned record set. */
export type FleetioArchivedSortedBy = Array<
	| {
			archived_at?: FleetioSortAscDesc | null;
	  }
	| {
			id?: FleetioSortAscDesc | null;
	  }
>;

export type FleetioAttachmentPermissions = {
	/** Indicates whether the user has read permission for photos. */
	read_photos?: boolean | null;
	/** Indicates whether the user has permission to manage (eg. upload, delete) photos. */
	manage_photos?: boolean | null;
	/** Indicates whether the user has read permission for documents. */
	read_documents?: boolean | null;
	/** Indicates whether the user has permission to manage (eg. upload, delete) documents. */
	manage_documents?: boolean | null;
} | null;

/** The Auto Integrate `Repair Order` status for this Service Entry. */
export type FleetioAutoIntegrateRepairOrderStatus = string | null;

/** An Axle */
export type FleetioAxle = FleetioRecord & {
	account_id?: FleetioId | null;
	axle_config_id?: FleetioId | null;
	/** Whether this Axle is powered */
	is_powered?: boolean | null;
	/** The Axle's sequence. The front-most Axle sequence is 0, the 2nd Axle sequence is 1, etc. */
	sequence?: number | null;
	/** The Axle's name. */
	name?: string | null;
	/** The type of Axle ie `steer`, `drive` `trailer`, `liftable`, `dead`, etc. */
	type_code?: string | null;
	/** All Tire Positions for the Axle */
	tire_positions?: Array<FleetioTirePosition> | null;
};

/** An Axle Configuration */
export type FleetioAxleConfig = FleetioRecord & {
	account_id?: FleetioId | null;
	/** This Axle Configuration's name. */
	name?: string | null;
	/** This Axle Configuration's name. */
	description?: string | null;
	vehicle_id?: FleetioId | null;
	/** Whether this is the Vehicle's current active Axle Configuration */
	active?: boolean | null;
	/** All Axles for this Axle Configuration */
	axles?: Array<FleetioAxle> | null;
};

/** An Axle Configuration */
export type FleetioAxleConfigSummary = {
	id?: number | null;
	/** This Axle Configuration's name. */
	name?: string | null;
	/** This Axle Configuration's description. */
	description?: string | null;
	/** The Id of the `AxleConfigTemplate` associated with this Axle Config. */
	axle_config_template_id?: number | null;
	/** The Id of the `Vehicle` associated with this Axle Config. */
	vehicle_id?: number | null;
	/** Whether this is the Vehicle's current active Axle Configuration */
	active?: boolean | null;
	/** The count of `Axles` represented in this Axle Config. */
	axles_count?: number | null;
	/** Whether or not this is Axle Config is for a trailer. */
	is_trailer?: boolean | null;
	/** The count of tire positions represented in this Axle Config. */
	tire_positions_count?: number | null;
	/** The number of `Tires` represented in this Axle Config. */
	tires_count?: number | null;
	vehicle?: FleetioVehicleMini | null;
};

/** An Axle Configuration Template */
export type FleetioAxleConfigTemplate = {
	id?: number | null;
	/** The date and time at which this record was created. */
	created_at?: string | null;
	/** The date and time at which this record was most recently updated. */
	updated_at?: string | null;
	account_id?: FleetioId | null;
	/** This Axle Configuration's name. */
	name?: string | null;
	/** This Axle Configuration's description. */
	description?: string | null;
	/** Whether or not this template creates a Trailer Axle Configuration */
	is_trailer?: boolean | null;
	/** Whether or not an axles_count is required when using this template to create an Axle Configuration */
	axles_count_required?: boolean | null;
};

export type FleetioBooleanFilter = {
	eq?: string | null;
};

/** The formula configuration for a Custom Field whose value is calculated rather than entered by a user. Only present on a Custom Field whose `is_calculated` is `true`. */
export type FleetioCalculatedCustomFieldConfig = {
	id?: FleetioId | null;
	created_at?: FleetioCreatedAt | null;
	updated_at?: FleetioUpdatedAt | null;
	/** The ID of the `Account` that this configuration belongs to. */
	account_id?: number | null;
	/** The ID of the `Custom Field` whose value this configuration calculates. */
	custom_field_id?: number | null;
	/** How the calculated value is formatted. */
	format?: string | null;
	/** The expression evaluated to produce the Custom Field's value. Variables in the expression refer to the `key` of another Custom Field on the same Custom Object. */
	formula?: string | null;
	/** The keys of the Custom Fields referenced by `formula`. */
	variables?: Array<string> | null;
};

/** A Charging Entry */
export type FleetioChargingEntry = {
	/** The amount, in cents, of any fees applied to the Charging Entry. */
	additional_fees_cents?: number | null;
	/** The time a Charging Entry was approved. */
	approved_at?: string | null;
	/** The ID associated with the User who approved this Charging Entry. */
	approved_by_id?: number | null;
	/** The automatically calculated cost per hour since the last Charging Entry. */
	cost_per_hr?: string | null;
	/** The automatically calculated cost per kilometer since the last Charging Entry. */
	cost_per_km?: string | null;
	/** The automatically calculated cost per mile since the last Charging Entry. */
	cost_per_mi?: string | null;
	/** The amount, in cents, of any discounts applied to the Charging Entry, must be a negative number. */
	discount_cents?: number | null;
	/** The duration, in seconds, between the Charging Entry start and end events. If started_at and ended_at are provided, it will automatically calculate the duration_seconds using those attributes. */
	duration_seconds?: number | null;
	/** The date and time at which the Charging Entry ended. */
	ended_at?: string | null;
	geolocation?: FleetioGeolocation | null;
	/** The automatically calculated kilometers per kilowatt hour since the last Charging Entry. */
	km_per_kwh?: string | null;
	/** The automatically calculated miles per kilowatt hour since the last Charging Entry. */
	mi_per_kwh?: string | null;
	/** Indicates whether this Charging Entry was for personal use. This field is `false` if not provided. */
	personal?: boolean | null;
	/** The unit price per kilowatt hour for the Charging Entry. */
	price_per_kwh_cents?: string | null;
	/** Optional data field for collecting information such as the invoice number, transaction id, or receipt number, for example. */
	reference?: string | null;
	/** The date and time at which this Charging Entry started. */
	started_at?: string | null;
	/** The status of the Charging Entry. This field is "manually_completed" if not provided. */
	status?: string | null;
	/** The total cost, in cents, of the Charging Entry. */
	total_amount_cents?: number | null;
	/** The total kilowatt hours of the Charging Entry. */
	total_kwh?: string | null;
	/** The automatically calculated usage in hours since the most recent Charging Entry. */
	usage_in_hr?: string | null;
	/** The automatically calculated usage in kilometers since the most recent Charging Entry. */
	usage_in_km?: string | null;
	/** The automatically calculated usage in miles since the most recent Charging Entry. */
	usage_in_mi?: string | null;
	/** The Fleetio `id` of the [Vehicle](/docs/api/vehicles) associated with this Charging Entry. */
	vehicle_id?: number | null;
	/** The Fleetio `id` of the [Vendor](/docs/api/vendors) associated with this Charging Entry. */
	vendor_id?: number | null;
	/** The number of comments on this Charging Entry. */
	comments_count?: number | null;
	/** The number of documents added to this Charging Entry. */
	documents_count?: number | null;
	/** The number of images added to this Charging Entry. */
	images_count?: number | null;
	/** Comments associated with this Charging Entry. */
	comments?: Array<FleetioComment> | null;
	/** Documents associated with this Charging Entry. */
	documents?: Array<FleetioDocument> | null;
	/** Images associated with this Charging Entry. */
	images?: Array<FleetioImage> | null;
};

/** A Charging Entry */
export type FleetioChargingEntrySummary = {
	/** The amount, in cents, of any fees applied to the Charging Entry. */
	additional_fees_cents?: number | null;
	/** The time a Charging Entry was approved. */
	approved_at?: string | null;
	/** The ID associated with the User who approved this Charging Entry. */
	approved_by_id?: number | null;
	/** The automatically calculated cost per hour since the last Charging Entry. */
	cost_per_hr?: string | null;
	/** The automatically calculated cost per kilometer since the last Charging Entry. */
	cost_per_km?: string | null;
	/** The automatically calculated cost per mile since the last Charging Entry. */
	cost_per_mi?: string | null;
	/** The amount, in cents, of any discounts applied to the Charging Entry, must be a negative number. */
	discount_cents?: number | null;
	/** The duration, in seconds, between the Charging Entry start and end events. If started_at and ended_at are provided, it will automatically calculate the duration_seconds using those attributes. */
	duration_seconds?: number | null;
	/** The date and time at which the Charging Entry ended. */
	ended_at?: string | null;
	geolocation?: FleetioGeolocation | null;
	/** The automatically calculated kilometers per kilowatt hour since the last Charging Entry. */
	km_per_kwh?: string | null;
	/** The automatically calculated miles per kilowatt hour since the last Charging Entry. */
	mi_per_kwh?: string | null;
	/** Indicates whether this Charging Entry was for personal use. This field is `false` if not provided. */
	personal?: boolean | null;
	/** The unit price per kilowatt hour for the Charging Entry. */
	price_per_kwh_cents?: string | null;
	/** Optional data field for collecting information such as the invoice number, transaction id, or receipt number, for example. */
	reference?: string | null;
	/** The date and time at which this Charging Entry started. */
	started_at?: string | null;
	/** The status of the Charging Entry. This field is "manually_completed" if not provided. */
	status?: string | null;
	/** The total cost, in cents, of the Charging Entry. */
	total_amount_cents?: number | null;
	/** The total kilowatt hours of the Charging Entry. */
	total_kwh?: string | null;
	/** The automatically calculated usage in hours since the most recent Charging Entry. */
	usage_in_hr?: string | null;
	/** The automatically calculated usage in kilometers since the most recent Charging Entry. */
	usage_in_km?: string | null;
	/** The automatically calculated usage in miles since the most recent Charging Entry. */
	usage_in_mi?: string | null;
	/** The Fleetio `id` of the [Vehicle](/docs/api/vehicles) associated with this Charging Entry. */
	vehicle_id?: number | null;
	/** The Fleetio `id` of the [Vendor](/docs/api/vendors) associated with this Charging Entry. */
	vendor_id?: number | null;
	/** The number of comments on this Charging Entry. */
	comments_count?: number | null;
	/** The number of documents added to this Charging Entry. */
	documents_count?: number | null;
	/** The number of images added to this Charging Entry. */
	images_count?: number | null;
};

/** A Comment */
export type FleetioComment = FleetioRecord & {
	commentable_type?: FleetioCommentableType | null;
	commentable_id?: FleetioId | null;
	user_id?: FleetioId | null;
	/** The title of the Comment. */
	title?: string | null;
	/** The content of the Comment message body. */
	comment?: string | null;
	/** The full name of the `User` who created the Comment. */
	user_full_name?: string | null;
	/** The image url for the `User` who created the Comment. */
	user_image_url?: string | null;
	rich_content?: Record<string, FleetioJsonValue> | null;
	/** The comment message body rendered as HTML. */
	html_content?: string | null;
	/** Indicates if the message body contains @mentions. */
	with_mentions?: boolean | null;
};

/** A Comment */
export type FleetioCommentSummary = {
	id?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
	commentable_type?: FleetioCommentableType | null;
	commentable_id?: number | null;
	user_id?: number | null;
	/** The content of the Comment message body. */
	comment?: string | null;
	rich_content?: Record<string, FleetioJsonValue> | null;
	/** The comment message body rendered as HTML. */
	html_content?: string | null;
	/** Indicates if the message body contains @mentions. */
	with_mentions?: boolean | null;
	author?: FleetioContactMini | null;
};

export type FleetioCommentable = {
	/** A list of the comments made on this record. */
	comments?: Array<FleetioComment> | null;
	/** The number of comments made on this record. */
	comments_count?: number | null;
} | null;

/** The type of record that the Comment will be left on. Must be associated with a matching `commentable_id`. */
export type FleetioCommentableType = string;

/** A Contact. Fields the caller cannot view are omitted: - `email`, `technician`, `vehicle_operator` and `employee` need the View Basic Info permission. - `employee_number` and the other personal fields (phone numbers, address, birth date, job, license and employment dates) need the View Contact… */
export type FleetioContact = {
	id?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
	/** The Contact's email address. Omitted without View Basic Info. */
	email?: string | null;
	/** The Contact's full name. */
	name?: string | null;
	/** The Contact's first name. */
	first_name?: string | null;
	/** The Contact's middle name. */
	middle_name?: string | null;
	/** The Contact's last name. */
	last_name?: string | null;
	/** The number of images associated with this Contact. */
	images_count?: number | null;
	/** The number of documents associated with this Contact. */
	documents_count?: number | null;
	/** The number of comments associated with this Contact. */
	comments_count?: number | null;
	/** If this Contact belongs to a [Group](/docs/api/groups), this will be the Fleetio ID of that `Group`. */
	group_id?: number | null;
	/** If this Contact belongs to a [Group](/docs/api/groups), this will be the `Group`'s name. */
	group_name?: string | null;
	/** If this Contact belongs to a [Group](/docs/api/groups), this will be a pipe delimited string representing the `Group` hierarchy. Each `Group` in the list is the parent of the `Groups` which follow. */
	group_hierarchy?: string | null;
	/** Whether or not the Contact is a Technician. Omitted without View Basic Info. */
	technician?: boolean | null;
	/** Whether or not the Contact is a Vehicle Operator. Omitted without View Basic Info. */
	vehicle_operator?: boolean | null;
	/** Whether or not the Contact is an Employee. */
	employee?: boolean | null;
	/** The Contact's birth date. */
	birth_date?: string | null;
	/** The Contact's street address. */
	street_address?: string | null;
	/** The Contact's street address line 2. */
	street_address_line_2?: string | null;
	/** The Contact's city. */
	city?: string | null;
	/** The Contact's region, state, or province. */
	region?: string | null;
	/** The Contact's postal code, zip code, or equivalent. */
	postal_code?: string | null;
	/** The Contact's country. */
	country?: string | null;
	/** The Contact's employee number. Omitted without View Contact and Personal Info. */
	employee_number?: string | null;
	/** The Contact's job title. */
	job_title?: string | null;
	/** The Contact's driver's license class. */
	license_class?: string | null;
	/** The Contact's driver's license number. */
	license_number?: string | null;
	/** The locality which issued the Contact's license. */
	license_state?: string | null;
	/** The Contact's driver's license expiration date. */
	license_expiration?: string | null;
	/** The Contact's home phone number. */
	home_phone_number?: string | null;
	/** The Contact's mobile phone number. */
	mobile_phone_number?: string | null;
	/** The Contact's work phone number. */
	work_phone_number?: string | null;
	/** Any other phone number for this Contact. */
	other_phone_number?: string | null;
	/** When the Contact started working for the company, if applicable. */
	start_date?: string | null;
	/** When the Contact left or will leave the company, if applicable. */
	leave_date?: string | null;
	/** The Contact's hourly rate. Omitted without View Contact and Personal Info or work order cost access. */
	hourly_labor_rate?: number | null;
	custom_fields?: FleetioCustomFields | null;
	attachment_permissions?: FleetioAttachmentPermissions | null;
	/** The URL of the Contact's default image/profile photo, if any. */
	default_image_url?: string | null;
	/** If the Contact is a Fleetio `User`, those details will be included here. The User's `email` and `username` are omitted when the caller's role lacks the View Basic Info permission, unless the `User` is the caller. */
	user?: Record<string, FleetioJsonValue> | null;
	account_membership_id?: FleetioNullableId | null;
	/** The last date and time this Contact's associated User made an API request. Null if Contact is not associated with a User. Omitted when the caller's role lacks the View Contact and Personal Info permission. */
	last_api_request?: string | null;
	/** The last date and time this Contact's associated User signed into the web application. Null if Contact is not associated with a User. Omitted when the caller's role lacks the View Contact and Personal Info permission. */
	last_web_access?: string | null;
	/** The last date and time this Contact's associated User used the mobile app. Null if Contact is not associated with a User. Omitted when the caller's role lacks the View Contact and Personal Info permission. */
	last_mobile_app_access?: string | null;
} | null;

/** The filters applied to the returned record set. */
export type FleetioContactFilteredBy = Array<
	| {
			email?: FleetioLikeEqFilter | null;
	  }
	| {
			last_name?: FleetioLikeEqFilter | null;
	  }
	| {
			group_id?: FleetioEqFilter | null;
	  }
	| {
			employee_number?: FleetioEqFilter | null;
	  }
	| {
			created_at?: FleetioLtLteGtGteFilter | null;
	  }
	| {
			updated_at?: FleetioLtLteGtGteFilter | null;
	  }
>;

/** A Contact */
export type FleetioContactMini = {
	id?: number | null;
	/** The Contact's email address. Omitted when the caller's role cannot view basic contact info, or the Contact is outside the caller's contacts record set. */
	email?: string | null;
	/** The Contact's full name. */
	name?: string | null;
	/** If this Contact belongs to a [Group](/docs/api/groups), this will be the Fleetio ID of that `Group`. */
	group_id?: number | null;
	/** Whether or not the Contact is an employee. Omitted when the caller's role cannot view basic contact info, or the Contact is outside the caller's contacts record set. */
	employee?: boolean | null;
	/** The employee number of the Contact. Omitted when the caller's role cannot view contact and personal info, or the Contact is outside the caller's contacts record set. */
	employee_number?: string | null;
	/** The URL of the Contact's default image/profile photo, if any. */
	default_image_url?: string | null;
} | null;

/** A ContactRenewalReminder */
export type FleetioContactRenewalReminder = FleetioRecord &
	FleetioRenewalRemindable & {
		contact_id?: FleetioId | null;
		contact_renewal_type_id?: FleetioId | null;
		/** The name for this Renewal Reminder. */
		contact_renewal_type_name?: string | null;
		/** The date and time at which this Renewal Reminder's `Contact` was archived. */
		contact_archived_at?: string | null;
		/** Whether or not this Renewal Reminder is overdue. */
		overdue?: boolean | null;
		/** Whether or not this Renewal Reminder is due soon. */
		due_soon?: boolean | null;
	};

export type FleetioContactRenewalReminderStatusFilter = {
	eq?: string | null;
};

/** A ContactRenewalReminder */
export type FleetioContactRenewalReminderSummary = {
	id?: number | null;
	/** Whether or not this Contact Renewal Reminder is active. */
	active?: boolean | null;
	/** The Id of the `Contact` associated with this Contact Renewal Reminder. */
	contact_id?: number | null;
	/** The Id of the `ContactRenewalType` associated with this Contact Renewal Reminder. */
	contact_renewal_type_id?: number | null;
	/** The status of this Contact Renewal Reminder. */
	contact_renewal_reminder_status?: string | null;
	/** The date and time at which this Renewal Reminder's `Contact` was archived. */
	contact_archived_at?: string | null;
	/** The date and time at which this Contact Renewal Reminder is next due. This attribute will only appear in responses if there is a next due date. */
	next_due_at?: string | null;
	/** The date and time at which this Contact Renewal Reminder was last sent. */
	last_sent_at?: string | null;
	/** The date and time at which this Contact Renewal Reminder is considered due soon. */
	due_soon_at?: string | null;
	/** Used in conjunction with `due_soon_time_threshold_frequency`. Together they form a full due soon parameter eg; "1 week", "5 months", "10 years" */
	due_soon_at_threshold_interval?: number | null;
	due_soon_time_threshold_frequency?: string | null;
};

/** A Contact Renewal Reminder */
export type FleetioContactRenewalReminderCreated = FleetioRecord &
	FleetioRenewalRemindableParameters & {
		/** The ID of the `Account` that this Renewal Reminder belongs to. */
		account_id?: number | null;
		contact_id?: FleetioId | null;
		contact_renewal_type_id?: FleetioId | null;
		/** The date and time at which this Renewal Reminder's `Contact` was archived. */
		contact_archived_at?: string | null;
		/** Whether or not this belongs to sample data. */
		is_sample?: boolean | null;
		/** The number of `Comments` associated with this record. */
		comments_count?: number | null;
		/** The number of watchers associated with this record. */
		watchers_count?: number | null;
		/** Options related to watching the record. */
		watchable_options?: Record<string, FleetioJsonValue> | null;
		/** Indicates if a bulk watch record is created. */
		bulk_watch_record?: boolean | null;
		/** Indicates if automatic watchers callbacks are skipped. */
		skip_automatic_watchers_callbacks?: boolean | null;
	};

/** A Contact Renewal Type */
export type FleetioContactRenewalType = {
	id?: number | null;
	/** The date and time at which this record was created. */
	created_at?: string | null;
	/** The date and time at which this record was most recently updated. */
	updated_at?: string | null;
	/** The ID of the `Account` that owns this Contact Renewal Type. */
	account_id?: number | null;
	/** The name assigned to this Contact Renewal Type. */
	name?: string | null;
};

/** The sorts applied to the returned record set. */
export type FleetioContactSortedBy = Array<
	| {
			group_id?: FleetioSortAscDesc | null;
	  }
	| {
			created_at?: FleetioSortAscDesc | null;
	  }
	| {
			updated_at?: FleetioSortAscDesc | null;
	  }
	| {
			id?: FleetioSortAscDesc | null;
	  }
>;

/** A Contact */
export type FleetioContactSummary = {
	/** The number of documents associated with this Contact. */
	documents_count?: number | null;
	/** The number of comments associated with this Contact. */
	comments_count?: number | null;
	id?: number | null;
	/** The date and time at which this record was created. */
	created_at?: string | null;
	/** The date and time at which this record was most recently updated. */
	updated_at?: string | null;
	/** The Contact's email address. */
	email?: string | null;
	/** The Contact's full name. */
	name?: string | null;
	/** The Contact's first name. */
	first_name?: string | null;
	/** The Contact's middle name. */
	middle_name?: string | null;
	/** The Contact's last name. */
	last_name?: string | null;
	/** If this Contact belongs to a [Group](/docs/api/groups), this will be the Fleetio ID of that `Group`. */
	group_id?: number | null;
	/** If this Contact belongs to a [Group](/docs/api/groups), this will be the `Group`'s name. */
	group_name?: string | null;
	/** If this Contact belongs to a [Group](/docs/api/groups), this will be a pipe delimited string representing the `Group` hierarchy. Each `Group` in the list is the parent of the `Groups` which follow. */
	group_hierarchy?: string | null;
	/** Whether or not the Contact is a Technician. */
	technician?: boolean | null;
	/** Whether or not the Contact is a Vehicle Operator. */
	vehicle_operator?: boolean | null;
	/** Whether or not the Contact is an Employee. */
	employee?: boolean | null;
	/** The Contact's birth date. */
	birth_date?: string | null;
	/** The Contact's street address. */
	street_address?: string | null;
	/** The Contact's street address line 2. */
	street_address_line_2?: string | null;
	/** The Contact's city. */
	city?: string | null;
	/** The Contact's region, state, or province. */
	region?: string | null;
	/** The Contact's postal code, zip code, or equivalent. */
	postal_code?: string | null;
	/** The Contact's country. */
	country?: string | null;
	/** The Contact's employee number. */
	employee_number?: string | null;
	/** The Contact's job title. */
	job_title?: string | null;
	/** The Contact's driver's license class. */
	license_class?: string | null;
	/** The Contact's driver's license number. */
	license_number?: string | null;
	/** The locality which issued the Contact's license. */
	license_state?: string | null;
	/** The Contact's home phone number. */
	home_phone_number?: string | null;
	/** The Contact's mobile phone number. */
	mobile_phone_number?: string | null;
	/** The Contact's work phone number. */
	work_phone_number?: string | null;
	/** Any other phone number for this Contact. */
	other_phone_number?: string | null;
	/** When the Contact started working for the company, if applicable. */
	start_date?: string | null;
	/** When the Contact left or will leave the company, if applicable. */
	leave_date?: string | null;
	/** The Contact's hourly rate in cents. */
	hourly_labor_rate_cents?: number | null;
	attachment_permissions?: FleetioAttachmentPermissions | null;
	/** The URL of the Contact's default image/profile photo, if any. */
	default_image_url?: string | null;
	account_membership_id?: FleetioNullableId | null;
	/** The last date and time this Contact's associated User made an API request. Null if Contact is not assocated with a User. */
	last_api_request?: string | null;
	/** The last date and time this Contact's associated User signed into the web application. Null if Contact is not assocated with a User. */
	last_web_access?: string | null;
	/** The last date and time this Contact's associated User used the mobile app. Null if Contact is not assocated with a User. */
	last_mobile_app_access?: string | null;
	custom_fields?: FleetioCustomFields | null;
	/** A list of the images attached to this record. */
	images?: Array<FleetioImage2> | null;
	/** The number of images attached to this record. */
	images_count?: number | null;
	/** The Contacts' access configurations for the current account. This field is only returned when the current API user has the `Manage Users` permission. */
	account_membership?: {
		/** The id of the AccountMembership of this Contact. */
		id?: number | null;
		/** The Contacts' access level within the account. */
		user_type?: string | null;
		regular_user_role?: {
			/** The id of the regular user role for this Contact. */
			id?: number | null;
			/** The name of the regular user role for this Contact. */
			name?: string | null;
		} | null;
	} | null;
};

/** A Contact */
export type FleetioContactV2 = FleetioRecord & {
	/** The Contact's full name. */
	name?: string | null;
	/** The Contact's first name. */
	first_name?: string | null;
	/** The Contact's middle name. */
	middle_name?: string | null;
	/** If this Contact belongs to a [Group](/docs/api/groups), this will be the Fleetio ID of that Group. */
	group_id?: number | null;
	/** If this Contact belongs to a [Group](/docs/api/groups), this will be the Group's name. */
	group_name?: string | null;
	/** The Contact's last name. */
	last_name?: string | null;
	/** The number of images associated with this Contact. */
	images_count?: number | null;
	/** The number of documents associated with this Contact. */
	documents_count?: number | null;
	/** The number of `Comments` associated with this Contact. */
	comments_count?: number | null;
	/** The Contact's email address. */
	email?: string | null;
	/** Whether this Contact is a Technician. */
	technician?: boolean | null;
	/** Whether this Contact is a Vehicle Operator. */
	vehicle_operator?: boolean | null;
	/** Whether this Contact is an Employee. */
	employee?: boolean | null;
	/** The Contact's birth date. */
	birth_date?: string | null;
	/** The Contact's street address. */
	street_address?: string | null;
	/** The second line of the Contact's street address. */
	street_address_line_2?: string | null;
	/** The Contact's city. */
	city?: string | null;
	/** The Contact's region. */
	region?: string | null;
	/** The Contact's postal code. */
	postal_code?: string | null;
	/** The Contact's country. */
	country?: string | null;
	/** The Contact's employee number. */
	employee_number?: string | null;
	/** The Contact's job title. */
	job_title?: string | null;
	/** The Contact's license class. */
	license_class?: string | null;
	/** The Contact's license number. */
	license_number?: string | null;
	/** The state which issued the Contact's license. */
	license_state?: string | null;
	/** The Contact's driver's license expiration date. */
	license_expiration?: string | null;
	/** The Contact's home phone number. */
	home_phone_number?: string | null;
	/** The Contact's mobile phone number. */
	mobile_phone_number?: string | null;
	/** The Contact's work phone number. */
	work_phone_number?: string | null;
	/** Any other mobile phone number belonging to this Contact. */
	other_phone_number?: string | null;
	/** The Contact's start date. */
	start_date?: string | null;
	/** The Contact's leave date. */
	leave_date?: string | null;
	/** The Contact's hourly rate. */
	hourly_labor_rate?: number | null;
	custom_fields?: FleetioCustomFields | null;
	/** The URL pointing to the default image for this Contact. */
	default_image_url?: string | null;
	account_membership_id?: FleetioNullableId | null;
	/** The date and time at which this Contact was archived, if applicable. `null` if this Contact is not archived. */
	archived_at?: string | null;
	user?: {
		id?: FleetioNullableId | null;
		/** The email address associated with this `User`. Omitted when the caller's role lacks the View Basic Info permission, unless the `User` is the caller. */
		email?: string | null;
		/** The username of this `User`. Omitted when the caller's role lacks the View Basic Info permission, unless the `User` is the caller. */
		username?: string | null;
		/** The timezone set for this `User`. */
		time_zone?: string | null;
		/** This `User`'s type. */
		user_type?: string | null;
		/** The date and time at which the User was archived (deactivated). If `null`, the User is not deactivated. */
		archived_at?: string | null;
		/** Basic information about this `User`'s `Role`, if applicable. */
		role?: {
			id?: FleetioNullableId | null;
			name?: string | null;
		} | null;
		vehicles_record_set?: {
			id?: FleetioNullableId | null;
			name?: string | null;
		} | null;
		equipments_record_set?: {
			id?: FleetioNullableId | null;
			name?: string | null;
		} | null;
		contacts_record_set?: {
			id?: FleetioNullableId | null;
			name?: string | null;
		} | null;
		parts_record_set?: {
			id?: FleetioNullableId | null;
			name?: string | null;
		} | null;
		inspection_forms_record_set?: {
			id?: FleetioNullableId | null;
			name?: string | null;
		} | null;
	} | null;
};

export type FleetioCoordinate = number;

/** The date and time at which this record was created. */
export type FleetioCreatedAt = string;

/** The current location of the associated object. */
export type FleetioCurrentLocationEntry = {
	/** The unique identifier for the current Location Entry. */
	id?: number | null;
	/** The type of object that this Location Entry is associated with. */
	locatable_type?: string | null;
	/** The unique identifier of the object that this Location Entry is associated with. */
	locatable_id?: number | null;
	/** The date and time when this Location Entry was recorded. */
	date?: string | null;
	/** The date and time when this Location Entry was created. */
	created_at?: string | null;
	/** The date and time when this Location Entry was last updated. */
	updated_at?: string | null;
	/** The unique identifier of the associated Contact. */
	contact_id?: number | null;
	/** The address associated with this Location Entry. */
	address?: string | null;
	/** Indicates whether this Location Entry is the current location. */
	is_current?: boolean | null;
	/** The type of item associated with this Location Entry. */
	item_type?: string | null;
	/** The unique identifier of the item associated with this Location Entry. */
	item_id?: number | null;
	/** The geographical location in the format "POINT (longitude latitude)". */
	location?: string | null;
	address_components?: {
		/** The street number in the address. */
		street_number?: string | null;
		/** The street name in the address. */
		street?: string | null;
		/** The city in the address. */
		city?: string | null;
		/** The region, state or province in the address. */
		region?: string | null;
		/** The abbreviated region, state or province code. */
		region_short?: string | null;
		/** The country in the address. */
		country?: string | null;
		/** The abbreviated country code. */
		country_short?: string | null;
		/** The postal code, ZIP, or equivalent in the address. */
		postal_code?: string | null;
	} | null;
	geolocation?: {
		/** The latitude coordinate of the location. */
		latitude?: number | null;
		/** The longitude coordinate of the location. */
		longitude?: number | null;
	} | null;
} | null;

export type FleetioCustomField = {
	id?: number | null;
	/** The date and time at which this record was created. */
	created_at?: string | null;
	/** The date and time at which this record was most recently updated. */
	updated_at?: string | null;
	/** The ID of the `Account` that this Custom Field belongs to. */
	account_id?: number | null;
	/** Used when `data_type` is `association` and `custom_field_type` is `custom_object_template` determines to which kind of record the Custom Field belongs to. */
	association_type?: string | null;
	/** When `custom_field_type` is `custom_object_template` it determines to which key of the Custom Records it belongs to. */
	custom_object_key?: string | null;
	/** Whether this Custom Field is the primary association for its Custom Object. */
	primary_association?: boolean | null;
	/** The property category that this Custom Field belongs to. */
	property_category?: string | null;
	custom_field_type?: string | null;
	data_type?: string | null;
	description?: string | null;
	key?: string | null;
	label?: string | null;
	required?: boolean | null;
	values?: Array<string> | null;
	position?: number | null;
	/** Whether the user viewing this Custom Field can update it. */
	can_update?: boolean | null;
	/** Whether the value of this Custom Field is calculated from a formula instead of being entered by a user. Calculated Custom Fields always have a `data_type` of `number` or `currency`. */
	is_calculated?: boolean | null;
	calculated_custom_field_config?: FleetioCalculatedCustomFieldConfig | null;
};

/** *Full details on working with Custom Fields [here](/docs/overview/custom-fields). */
export type FleetioCustomFields = Record<string, FleetioJsonValue> | null;

/** A Custom Object record. */
export type FleetioCustomObject = {
	id?: number | null;
	/** The Fleetio id of the template this object belongs to. */
	custom_object_template_id?: number | null;
	created_at?: string | null;
	custom_fields?: FleetioCustomFields | null;
	updated_at?: string | null;
	/** The number of comments associated with this Custom Object. */
	comments_count?: number | null;
	/** The number of documents attached to this Custom Object. */
	documents_count?: number | null;
	/** The number of images attached to this Custom Object. */
	images_count?: number | null;
	custom_field_associations?: Array<FleetioCustomObjectCustomFieldAssociation> | null;
	attachment_permissions?: FleetioAttachmentPermissions | null;
	permissions?: FleetioCustomObjectPermissions | null;
};

/** A record associated to a Custom Object through a custom field. */
export type FleetioCustomObjectCustomFieldAssociation = {
	/** The Fleetio id of the associated Custom Field. */
	custom_field_id?: number | null;
	id?: number | null;
	/** The Fleetio id of the associated record. */
	reference_id?: number | null;
	reference_type?: string | null;
	/** The associated record. The shape depends on `reference_type`. */
	reference?:
		| (
				| FleetioContactMini
				| FleetioVehicleMini
				| FleetioVendorMini
				| FleetioEquipmentMini
		  )
		| null;
};

/** What the requesting user may do with this Custom Object record. Row-level restrictions are accounted for, so these can differ from record to record within the same Custom Record type. */
export type FleetioCustomObjectPermissions = {
	/** Indicates whether the user may edit this record. */
	update?: boolean | null;
	/** Indicates whether the user may delete this record. */
	destroy?: boolean | null;
};

/** A Custom Record. */
export type FleetioCustomObjectTemplate = {
	/** The Fleetio id of the account that owns this custom record. */
	account_id?: number | null;
	created_at?: string | null;
	/** Optional descriptive text for the custom record. */
	description?: string | null;
	/** Indicates whether this custom record is enabled for use. */
	enabled?: boolean | null;
	/** The Fleetio icon name used to represent this custom record. */
	icon_name?: string | null;
	id?: number | null;
	/** The parameterized key generated for this custom record. */
	key?: string | null;
	/** The singular display name of the custom record. */
	name?: string | null;
	permissions?: FleetioCustomObjectTemplatePermissions | null;
	/** The plural display name of the custom record. */
	plural_name?: string | null;
	type_permissions?: FleetioCustomObjectTemplateTypePermissions | null;
	updated_at?: string | null;
};

/** What the requesting user may do with the records of this Custom Record type — not with the type definition itself, which is an administrator permission and is not reported here. `update` and `destroy` describe whether the role has that ability anywhere in the type; for a specific record, use the… */
export type FleetioCustomObjectTemplatePermissions = {
	/** Indicates whether the user may create records of this type. */
	create?: boolean | null;
	/** Indicates whether the user may edit records of this type. */
	update?: boolean | null;
	/** Indicates whether the user may delete records of this type. */
	destroy?: boolean | null;
};

/** What the requesting user may do with this Custom Record type itself — adding a type, renaming one, or deleting one. This is an administrator permission, and is account-wide rather than per type: every type in the account reports the same answer. For what the user may do with the records of the… */
export type FleetioCustomObjectTemplateTypePermissions = {
	/** Indicates whether the user may add a Custom Record type. */
	create?: boolean | null;
	/** Indicates whether the user may rename or reconfigure this type. */
	update?: boolean | null;
	/** Indicates whether the user may delete this type. */
	destroy?: boolean | null;
};

/** The type of discount applied to this record. */
export type FleetioDiscountType = string | null;

export type FleetioDiscountableParameters = {
	discount_type?: FleetioDiscountType | null;
	/** The discount percentage. This field should be present when `discount_type` is set to `percentage`. */
	discount_percentage?: number | null;
	/** The discount amount in cents. */
	discount_cents?: number | null;
};

/** A Document */
export type FleetioDocument = FleetioRecord & {
	/** The name of the document. */
	name?: string | null;
	/** The description of the document. */
	description?: string | null;
	documentable_id?: FleetioId | null;
	documentable_type?: FleetioDocumentableType | null;
	/** The name of the file. */
	file_name?: string | null;
	/** The MIME type of the file. */
	file_mime_type?: string | null;
	/** The size of the file in bytes. */
	file_size?: number | null;
	/** The URL to access the file. */
	file_url?: string | null;
	/** The full URL to access the file, including any necessary authentication or parameters. */
	full_file_url?: string | null;
};

export type FleetioDocumentable = {
	/** A list of the documents attached to this record. */
	documents?: Array<FleetioDocument> | null;
	/** The number of documents attached to this record. */
	documents_count?: number | null;
} | null;

export type FleetioDocumentableType = string;

export type FleetioEqFilter = {
	eq?: string | null;
};

export type FleetioEqLtLteGtGteFilter =
	| FleetioEqFilter
	| FleetioLtFilter
	| FleetioLteFilter
	| FleetioGtFilter
	| FleetioGteFilter;

export type FleetioEquipment = FleetioRecord & {
	/** The name for this Equipment. */
	name?: string | null;
	/** The name of the brand which makes this Equipment. */
	brand?: string | null;
	/** The model name of this Equipment. */
	model?: string | null;
	/** The serial number of this Equipment. */
	serial_number?: string | null;
	equipment_type_id?: FleetioId | null;
	/** The name of the associated `Equipment Type`. */
	type_name?: string | null;
	equipment_status_id?: FleetioId | null;
	/** The name of the associated `Equipment Status`. */
	status_name?: string | null;
	group_id?: FleetioNullableId | null;
	/** The name of the associated `Group`. */
	group_name?: string | null;
	purchase_vendor_id?: FleetioNullableId | null;
	/** The purchase price in cents. */
	purchase_price_cents?: number | null;
	/** The date on which the Equipment was purchased. */
	purchase_date?: string | null;
	/** The estimated resale price of this Equipment. */
	estimated_resale_price?: number | null;
	/** The date on which the Equipment warranty expires. */
	warranty_expiration_date?: string | null;
	/** Any comments about the purchase of this Equipment. */
	purchase_comments?: string | null;
	custom_fields?: FleetioCustomFields | null;
	/** The value of this Equipment's Company Asset # custom field. Present only when the account has Company Asset # search enabled and the requesting user can view the field; null when the Equipment has no value. */
	primary_asset_value?: string | null;
	/** The date on which the Equipment was put into service. */
	in_service_date?: string | null;
	/** The estimated duration in months of the service life for this Equipment. */
	estimated_service_life?: number | null;
	/** The estimated date on which the Equipment will be retired from service. */
	out_of_service_date?: string | null;
	/** The date and time at which the Equipment was archived. */
	archived_at?: string | null;
	/** The color of the associated `Equipment Status`. */
	status_color?: string | null;
	linked_vehicle?: FleetioVehicle | null;
	assigned_contact?: FleetioContact | null;
	attachment_permissions?: FleetioAttachmentPermissions | null;
	/** The URL of the Equipment's default image/profile photo, if any. */
	default_image_url?: string | null;
	/** The type of assetable object. */
	assetable_type?: string | null;
	/** The number of `Issues` associated with this Equipment. */
	issues_count?: number | null;
	current_location_entry?: FleetioCurrentLocationEntry | null;
	/** The number of `Comments` associated with this Equipment. */
	comments_count?: number | null;
	/** The number of documents associated with this Equipment. */
	documents_count?: number | null;
	/** The number of images associated with this Equipment. */
	images_count?: number | null;
	/** Indicates whether this Equipment is being watched. */
	is_watched?: boolean | null;
	/** The number of users watching this Equipment. */
	watchers_count?: number | null;
};

/** An Equipment Assignment */
export type FleetioEquipmentEquipmentAssignmentSummary = {
	id?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
	/** The id of the equipment associated with this Equipment Assignment. */
	equipment_id?: number | null;
	/** The id of the contact associated with this Equipemnt Assignment. */
	contact_id?: number | null;
	/** The date and time of this Equipemnt Assignment. Dates in the future are accepted. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
	started_at?: string | null;
	/** The date and time of this Equipment Assignment ending. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
	ended_at?: string | null;
	/** Whether this Equipment Assignment is current/active. */
	current?: boolean | null;
	/** Whether this Equipment Assignment is set to take place in the future. */
	future?: boolean | null;
	contact?: FleetioContactMini | null;
	equipment?: FleetioEquipmentMini | null;
};

export type FleetioEquipmentMini = {
	id?: number | null;
	/** The name for this Equipment. */
	name?: string | null;
	/** The name of the brand which makes this Equipment. */
	brand?: string | null;
	/** The model name of this Equipment. */
	model?: string | null;
	/** The serial number of this Equipment. */
	serial_number?: string | null;
} | null;

/** An Equipment Status */
export type FleetioEquipmentStatus = {
	id?: number | null;
	/** The date and time at which this record was created. */
	created_at?: string | null;
	/** The date and time at which this record was most recently updated. */
	updated_at?: string | null;
	account_id?: FleetioId | null;
	/** The name of the Equipment Status. */
	name?: string | null;
	/** Indicates whether this is the default Equipment Status applied to new Equipment. */
	default?: boolean | null;
	/** The color displayed in the UI for this Equipment Status. */
	color?: string | null;
	/** The position of this Equipment Status in the list of Equipment Statuses. */
	position?: number | null;
};

export type FleetioEquipmentSummary = {
	/** The date and time at which this record was created. */
	created_at?: string | null;
	/** The date and time at which this record was most recently updated. */
	updated_at?: string | null;
	id?: number | null;
	/** The name for this Equipment. */
	name?: string | null;
	/** The name of the brand which makes this Equipment. */
	brand?: string | null;
	/** The model name of this Equipment. */
	model?: string | null;
	/** The serial number of this Equipment. */
	serial_number?: string | null;
	equipment_type_id?: number | null;
	/** The name of the associated `Equipment Type`. */
	type_name?: string | null;
	equipment_status_id?: number | null;
	/** The name of the associated `Equipment Status`. */
	status_name?: string | null;
	group_id?: number | null;
	purchase_vendor_id?: number | null;
	/** The purchase price in cents. */
	purchase_price_cents?: number | null;
	/** The date on which the Equipment was purchased. */
	purchase_date?: string | null;
	/** The estimated resale price in cents of this Equipment. */
	estimated_resale_price_cents?: number | null;
	/** The date on which the Equipment warranty expires. */
	warranty_expiration_date?: string | null;
	/** Any comments about the purchase of this Equipment. */
	purchase_comments?: string | null;
	custom_fields?: FleetioCustomFields | null;
	/** The date on which the Equipment was put into service. */
	in_service_date?: string | null;
	/** The estimated duration in months of the service life for this Equipment. */
	estimated_service_life?: number | null;
	/** The estimated date on which the Equipment will be retired from service. */
	out_of_service_date?: string | null;
	/** The date and time at which the Equipment was archived. */
	archived_at?: string | null;
	/** The color of the associated `Equipment Status`. */
	status_color?: string | null;
	purchase_vendor?: FleetioVendorMini | null;
	linked_vehicle?: FleetioVehicleMini | null;
	assigned_contact?: FleetioContactMini | null;
	attachment_permissions?: FleetioAttachmentPermissions | null;
	/** The URL of the Equipment's default image/profile photo, if any. */
	default_image_url?: string | null;
	/** The type of assetable object. */
	assetable_type?: string | null;
	/** The number of `Comments` associated with this Equipment. */
	comments_count?: number | null;
	/** The number of documents associated with this Equipment. */
	documents_count?: number | null;
	/** The number of images associated with this Equipment. */
	images_count?: number | null;
	/** Indicates whether this Equipment is being watched. */
	is_watched?: boolean | null;
	/** The number of users watching this Equipment. */
	watchers_count?: number | null;
};

/** An Equipment Type */
export type FleetioEquipmentType = {
	id?: number | null;
	/** The date and time at which this record was created. */
	created_at?: string | null;
	/** The date and time at which this record was most recently updated. */
	updated_at?: string | null;
	account_id?: FleetioId | null;
	/** The name of the Equipment Type. */
	name?: string | null;
	/** Indicates whether this is the default Equipment Type applied to new `Equipment`. */
	default?: boolean | null;
};

export type FleetioEquipmentCreated = FleetioRecord & {
	/** The ID of the `Account` this Equipment belongs to. */
	account_id?: number | null;
	/** The name for this Equipment. */
	name?: string | null;
	/** The name of the brand which makes this Equipment. */
	brand?: string | null;
	/** The model name of this Equipment. */
	model?: string | null;
	/** The serial number of this Equipment. */
	serial_number?: string | null;
	equipment_type_id?: FleetioId | null;
	equipment_status_id?: FleetioId | null;
	group_id?: FleetioNullableId | null;
	purchase_vendor_id?: FleetioNullableId | null;
	/** The purchase price in cents. */
	purchase_price_cents?: number | null;
	/** The date on which the Equipment was purchased. */
	purchase_date?: string | null;
	/** The date on which the Equipment warranty expires. */
	warranty_expiration_date?: string | null;
	/** Any comments about the purchase of this Equipment. */
	purchase_comments?: string | null;
	custom_fields?: FleetioCustomFields | null;
	/** The date on which the Equipment was put into service. */
	in_service_date?: string | null;
	/** The estimated duration in months of the service life for this Equipment. */
	estimated_service_life?: number | null;
	/** The estimated date on which the Equipment will be retired from service. */
	out_of_service_date?: string | null;
	/** The date and time at which the Equipment was archived. */
	archived_at?: string | null;
	current_location_entry_id?: FleetioNullableId | null;
	/** The number of users watching this Equipment. */
	watchers_count?: number | null;
	watchable_options?: Record<string, FleetioJsonValue> | null;
	/** Whether or not to bulk watch this Equipment. */
	bulk_watch_record?: boolean | null;
	/** The estimated resale price of this Equipment. */
	estimated_resale_price_cents?: number | null;
	/** A list of any labels applied to this Equipment. */
	label_list?: Array<string> | null;
	/** Whether or not to skip automatic watchers callbacks on this Equipment. */
	skip_automatic_watchers_callbacks?: boolean | null;
	/** The number of `Comments` on this Equipment. */
	comments_count?: number | null;
	/** The number of documents attached to this Equipment. */
	documents_count?: number | null;
	/** The number of images attached to this Equipment. */
	images_count?: number | null;
};

/** An Expense Entry */
export type FleetioExpenseEntry = FleetioRecord & {
	/** The total amount of the expense. */
	total_amount?: number | null;
	/** Additional comments. */
	notes?: string | null;
	expense_entry_type_id?: FleetioId | null;
	/** Name of the [Expense Entry Type](/docs/api/expense-entry-types) associated with this entry. */
	expense_entry_type_name?: string | null;
	/** Date and time of the expense. */
	occurred_at?: string | null;
	/** The ID of the associated `Vehicle`. */
	vehicle_id?: number | null;
	/** The name of the associated `Vehicle`. */
	vehicle_name?: string | null;
	vendor_id?: FleetioNullableId | null;
	/** The name of the associated `Vendor`. */
	vendor_name?: string | null;
	custom_fields?: FleetioCustomFields | null;
};

/** An Expense Entry */
export type FleetioExpenseEntrySummary = {
	id?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
	/** The total amount of the expense in cents. */
	total_amount_cents?: number | null;
	/** Additional comments. */
	notes?: string | null;
	expense_entry_type_id?: number | null;
	/** Name of the [Expense Entry Type](/docs/api/expense-entry-types) associated with this entry. */
	expense_entry_type_name?: string | null;
	/** Date and time of the expense. */
	occurred_at?: string | null;
	/** The ID of the associated `Vehicle`. */
	vehicle_id?: number | null;
	/** The ID of the associated `Vendor` */
	vendor_id?: number | null;
	custom_fields?: FleetioCustomFields | null;
	vehicle?: FleetioVehicleMini | null;
	vendor?: FleetioVendorMini | null;
};

/** An Expense Entry Type */
export type FleetioExpenseEntryType = {
	id?: number | null;
	/** The date and time at which this record was created. */
	created_at?: string | null;
	/** The date and time at which this record was most recently updated. */
	updated_at?: string | null;
	/** The name of the Expense Entry Type. */
	name?: string | null;
};

/** An Expense Entry Type */
export type FleetioExpenseEntryTypeCreated = FleetioRecord & {
	account_id?: FleetioId | null;
	name?: string | null;
	description?: string | null;
};

/** An Expense Entry */
export type FleetioExpenseEntryCreated = FleetioRecord & {
	/** The ID of the `Account` that owns this Expense Entry. */
	account_id?: number | null;
	/** Additional comments. */
	notes?: string | null;
	expense_entry_type_id?: FleetioId | null;
	/** Date and time of the expense. */
	occurred_at?: string | null;
	/** The ID of the associated `Vehicle`. */
	vehicle_id?: number | null;
	vendor_id?: FleetioNullableId | null;
	custom_fields?: FleetioCustomFields | null;
	/** The ID of the associated `Acquisition`, if applicable. */
	billable_id?: number | null;
	/** The billable type, if applicable. */
	billable_type?: string | null;
	/** Whether or not this record is being watched in bulk. */
	bulk_watch_record?: boolean | null;
	/** The number of `Comments` on this record. */
	comments_count?: number | null;
	/** The number of documents attached to this record. */
	documents_count?: number | null;
	/** The number of images attached to this record. */
	images_count?: number | null;
	/** The ID of the `Import` that created this record, if applicable. */
	import_id?: number | null;
	/** Whether or not this record is sample data. */
	is_sample?: boolean | null;
	/** The ID of the associated recurring Expense Entry, if applicable. */
	recurring_expense_entry_id?: number | null;
	/** Whether or not to skip automatic watchers callbacks. */
	skip_automatic_watchers_callbacks?: boolean | null;
	/** The total amount of the expense. */
	total_amount_cents?: string | null;
	/** The date and time the associated `Vehicle` was archived, if applicable. */
	vehicle_archived_at?: string | null;
	/** Options related to watching the record. */
	watchable_options?: Record<string, FleetioJsonValue> | null;
};

/** A Fault */
export type FleetioFault = FleetioRecord & {
	account_id?: FleetioId | null;
	vehicle_id?: FleetioNullableId | null;
	/** The diagnostic trouble code. */
	code?: string | null;
	/** The number of times this Fault has occurred. */
	count?: number | null;
	/** A short description about the problem. */
	description?: string | null;
	/** An external identifier for the Fault, if applicable. */
	external_id?: string | null;
	/** The date and time when the Fault last occurred. */
	last_occurred_at?: string | null;
	/** The name or label for the Fault. */
	name?: string | null;
	/** The status of the Fault. */
	status?: string | null;
	/** The source or origin of the Fault. */
	source?: string | null;
	/** The date and time when the associated `Vehicle` was archived, if applicable. */
	vehicle_archived_at?: string | null;
	fault_rule_id?: FleetioNullableId | null;
	/** Indicates if the Fault is sample data. */
	is_sample?: boolean | null;
	/** An optional key for idempotent operations. */
	idempotency_key?: string | null;
};

/** A Fault Rule */
export type FleetioFaultRule = {
	id?: number | null;
	/** The date and time at which this record was created. */
	created_at?: string | null;
	/** The date and time at which this record was most recently updated. */
	updated_at?: string | null;
	account_id?: FleetioId | null;
	/** The diagnostic trouble code. */
	code?: string | null;
	/** A short description about the problem. */
	description?: string | null;
	/** The priority handling for the alert. This is configurable through the Fleetio dashboard under [Fault Rules](https://help.fleetio.com/s/article/Faults-Overview#add-rules). */
	priority_handling?: string | null;
	/** A short name for the alert. */
	name?: string | null;
};

/** A Fault */
export type FleetioFaultSummary = {
	id?: number | null;
	account_id?: number | null;
	vehicle_id?: number | null;
	/** The diagnostic trouble code. */
	code?: string | null;
	/** The number of times this Fault has occurred. */
	count?: number | null;
	/** A short description about the problem. */
	description?: string | null;
	/** An external identifier for the Fault, if applicable. */
	external_id?: string | null;
	/** The date and time when the Fault last occurred. */
	last_occurred_at?: string | null;
	/** The name or label for the Fault. */
	name?: string | null;
	/** The status of the Fault. */
	status?: string | null;
	/** The source or origin of the Fault. */
	source?: string | null;
	/** The date and time when the associated `Vehicle` was archived, if applicable. */
	vehicle_archived_at?: string | null;
	fault_rule_id?: number | null;
	/** Indicates if the Fault is sample data. */
	is_sample?: boolean | null;
	/** An optional key for idempotent operations. */
	idempotency_key?: string | null;
	vehicle?: FleetioVehicleMini | null;
};

export type FleetioFrequency = string | null;

/** A Fuel Entry */
export type FleetioFuelEntry = FleetioRecord & {
	/** The automatically calculated cost per hour since the last Fuel Entry. */
	cost_per_hr?: number | null;
	/** The automatically calculated cost per km since the last Fuel Entry. */
	cost_per_km?: number | null;
	/** The automatically calculated cost per mi since the last Fuel Entry. */
	cost_per_mi?: number | null;
	/** The date and time at which this Fuel Entry was recorded. */
	date?: string | null;
	/** Used to uniquely identify Fuel Entries that are imported from external systems, such as Fleetcor and Wex. */
	external_id?: string | null;
	/** The Fleetio `id` of the `Fuel Type` associated with this Fuel Entry. */
	fuel_type_id?: number | null;
	/** The name of the `Fuel Type` associated with this Fuel Entry. */
	fuel_type_name?: string | null;
	/** Running average recorded kilometers per liter (calculated automatically). */
	kpl?: number | null;
	/** The fuel volume amount in liters. This field will _only_ be used if the [Vehicle](/docs/api/vehicles) is [configured to use liters](https://help.fleetio.com/s/article/Fuel-Settings#vehicle-settings), otherwise it will be ignored. */
	liters?: string | null;
	/** Running average recorded liters per hour (calculated automatically). */
	liters_per_hr?: number | null;
	/** Running average recorded liters per 100 kilometers (calculated automatically). */
	lp100k?: number | null;
	/** Running average recorded miles per UK Gallon (calculated automatically). */
	mpg_uk?: number | null;
	/** Running average recorded miles per US Gallon (calculated automatically). */
	mpg_us?: number | null;
	/** Used to denote a partial fuel up as opposed to a complete fuel up. Learn more about partial Fuel Entries [here](https://help.fleetio.com/s/article/Partial-Fuel-Entries). */
	partial?: boolean | null;
	/** Used to denote a personal expense. */
	personal?: boolean | null;
	/** The unit price for the `Vehicle`'s volume unit. */
	price_per_volume_unit?: number | null;
	/** This object is dynamically populated by external fuel card integrations. */
	raw_transaction_data?: Record<string, FleetioJsonValue> | null;
	/** Optional data field for collecting information such as the invoice number, transaction id, or receipt number, for example. */
	reference?: string | null;
	region?: string | null;
	reset?: boolean | null;
	/** The fuel volume amount in UK gallons. This field will _only_ be used if the [Vehicle](/docs/api/vehicles) is [configured to use UK Gallons](https://help.fleetio.com/s/article/Fuel-Settings#vehicle-settings), otherwise it will be ignored. */
	uk_gallons?: string | null;
	/** Running average of UK gallons used per hour. Calculated automatically. */
	uk_gallons_per_hr?: number | null;
	/** The fuel volume amount in US gallons. This field will _only_ be used if the [Vehicle](/docs/api/vehicles) is [configured to use US Gallons](https://help.fleetio.com/s/article/Fuel-Settings#vehicle-settings), otherwise it will be ignored. */
	us_gallons?: string | null;
	/** Running average of US gallons used per hour. Calculated automatically. */
	us_gallons_per_hr?: number | null;
	/** The automatically calculated usage in hours since the most recent Fuel Entry. */
	usage_in_hr?: string | null;
	/** The automatically calculated usage in kilometers since the most recent Fuel Entry. */
	usage_in_km?: string | null;
	/** The automatically calculated usage in miles since the most recent Fuel Entry. */
	usage_in_mi?: string | null;
	/** The Fleetio `id` of the [Vehicle](/docs/api/vehicles) associated with this Fuel Entry. */
	vehicle_id?: number | null;
	/** The name of the [Vehicle](/docs/api/vehicles) associated with this Fuel Entry. */
	vehicle_name?: string | null;
	/** The Fleetio `id` of the [Vendor](/docs/api/vendors) associated with this Fuel Entry. */
	vendor_id?: number | null;
	/** The name of the [Vendor](/docs/api/vendors) associated with this Fuel Entry. */
	vendor_name?: string | null;
	is_sample?: boolean | null;
	custom_fields?: FleetioCustomFields | null;
	fuel_economy_for_current_user?: string | null;
	fuel_economy_units_for_current_user?: string | null;
	meter_entry?: FleetioVehicleMeterEntry | null;
	geolocation?: FleetioGeolocation | null;
	map_previews?: FleetioMapPreviews | null;
	attachment_permissions?: FleetioAttachmentPermissions | null;
	/** The total amount of the Fuel Entry. */
	total_amount?: number | null;
} & FleetioCommentable &
	FleetioImageable &
	FleetioDocumentable;

/** A Fuel Entry */
export type FleetioFuelEntrySummary = {
	id?: number | null;
	/** Used to uniquely identify Fuel Entries that are imported from external systems, such as Fleetcor and Wex. */
	external_id?: string | null;
	/** The Fleetio `id` of the `Fuel Type` associated with this Fuel Entry. */
	fuel_type_id?: number | null;
	/** The Fleetio `id` of the [Vehicle](/docs/api/vehicles) associated with this Fuel Entry. */
	vehicle_id?: number | null;
	/** The Fleetio `id` of the [Vendor](/docs/api/vendors) associated with this Fuel Entry. */
	vendor_id?: number | null;
	/** Used to denote a partial fuel up as opposed to a complete fuel up. Learn more about partial Fuel Entries [here](https://help.fleetio.com/s/article/Partial-Fuel-Entries). */
	partial?: boolean | null;
	/** Used to denote a personal expense. */
	personal?: boolean | null;
	/** Optional data field for collecting information such as the invoice number, transaction id, or receipt number, for example. */
	reference?: string | null;
	region?: string | null;
	reset?: boolean | null;
	/** The count of Images associated with this Fuel Entry. */
	images_count?: number | null;
	/** The count of Documents associated with this Fuel Entry. */
	documents_count?: number | null;
	/** The count of Comments associated with this Fuel Entry. */
	comments_count?: number | null;
	/** The count of Watchers associated with this Fuel Entry. */
	watchers_count?: number | null;
	is_sample?: boolean | null;
	/** The date and time at which this Fuel Entry was recorded. */
	date?: string | null;
	/** The date and time this Fuel Entry was created. */
	created_at?: string | null;
	/** The date and time this Fuel Entry was last updated. */
	updated_at?: string | null;
	/** The automatically calculated cost per hour since the last Fuel Entry. */
	cost_per_hr?: string | null;
	/** The automatically calculated cost per km since the last Fuel Entry. */
	cost_per_km?: string | null;
	/** The automatically calculated cost per mi since the last Fuel Entry. */
	cost_per_mi?: string | null;
	/** Running average recorded kilometers per liter (calculated automatically). */
	kpl?: string | null;
	/** The fuel volume amount in UK gallons. This field will _only_ be used if the [Vehicle](/docs/api/vehicles) is [configured to use UK Gallons](https://help.fleetio.com/s/article/Fuel-Settings#vehicle-settings), otherwise it will be ignored. */
	uk_gallons?: string | null;
	/** Running average of UK gallons used per hour. Calculated automatically. */
	uk_gallons_per_hr?: string | null;
	/** The fuel volume amount in US gallons. This field will _only_ be used if the [Vehicle](/docs/api/vehicles) is [configured to use US Gallons](https://help.fleetio.com/s/article/Fuel-Settings#vehicle-settings), otherwise it will be ignored. */
	us_gallons?: string | null;
	/** Running average of US gallons used per hour. Calculated automatically. */
	us_gallons_per_hr?: string | null;
	/** The fuel volume amount in liters. This field will _only_ be used if the [Vehicle](/docs/api/vehicles) is [configured to use liters](https://help.fleetio.com/s/article/Fuel-Settings#vehicle-settings), otherwise it will be ignored. */
	liters?: string | null;
	/** Running average recorded liters per hour (calculated automatically). */
	liters_per_hr?: string | null;
	/** Running average recorded liters per 100 kilometers (calculated automatically). */
	lp100k?: string | null;
	/** Running average recorded miles per UK Gallon (calculated automatically). */
	mpg_uk?: string | null;
	/** Running average recorded miles per US Gallon (calculated automatically). */
	mpg_us?: string | null;
	/** The unit price for the `Vehicle`'s volume unit. */
	price_per_volume_unit?: string | null;
	/** The automatically calculated usage in hours since the most recent Fuel Entry. */
	usage_in_hr?: string | null;
	/** The automatically calculated usage in kilometers since the most recent Fuel Entry. */
	usage_in_km?: string | null;
	/** The automatically calculated usage in miles since the most recent Fuel Entry. */
	usage_in_mi?: string | null;
	/** The total amount of the Fuel Entry in cents. */
	total_amount_cents?: number | null;
	attachment_permissions?: FleetioAttachmentPermissions | null;
	custom_fields?: FleetioCustomFields | null;
	vehicle?: FleetioVehicleMini | null;
	meter_entry?: FleetioVehicleMeterEntry | null;
	vendor?: FleetioVendorMini | null;
};

/** A Fuel Entry */
export type FleetioFuelEntryShow = FleetioFuelEntry & {
	created_by?: FleetioContactMini | null;
};

/** A Fuel Type */
export type FleetioFuelType = {
	id?: number | null;
	/** The date and time at which this record was created. */
	created_at?: string | null;
	/** The date and time at which this record was most recently updated. */
	updated_at?: string | null;
	account_id?: FleetioId | null;
	/** The name of the Fuel Type. Unique within the `Account`. */
	name?: string | null;
	/** The number of `Vehicles` that have used this Fuel Type. */
	vehicles_count?: number | null;
	/** The number of `Fuel Entries` that have used this Fuel Type. */
	fuel_entries_count?: number | null;
};

export type FleetioGeolocation = {
	gps_device?: string | null;
	original_vendor?: string | null;
	exception_distance_in_mi?: number | null;
	exception_distance_in_km?: number | null;
} | null;

/** A Group */
export type FleetioGroup = {
	id?: number | null;
	/** The date and time at which this record was created. */
	created_at?: string | null;
	/** The date and time at which this record was most recently updated. */
	updated_at?: string | null;
	/** The name of the Group. */
	name?: string | null;
	/** Indicates whether this Group is the default Group. */
	default?: boolean | null;
	parent_id?: FleetioNullableId | null;
	/** A pipe delimited list of ancestor Group IDs, starting with the root Group and ending with the immediate parent Group. */
	ancestry?: string | null;
};

/** A Group */
export type FleetioGroupCreated = FleetioRecord & {
	account_id?: FleetioId | null;
	/** The name of the Group. */
	name?: string | null;
	/** Indicates whether this Group is the default Group. */
	default?: boolean | null;
	/** A pipe delimited list of ancestor Group IDs, starting with the root Group and ending with the immediate parent Group. */
	ancestry?: string | null;
	/** A pipe delimited list of ancestor Group names, starting with the root Group and ending with the immediate parent Group. */
	ancestry_names?: string | null;
	/** The count of subscriptions to this Group. */
	watched_group_subscriptions_count?: number | null;
	/** Indicates whether this Group is a sample Group. */
	is_sample?: boolean | null;
	/** The count of unarchived `Vehicles` within this Group. */
	unarchived_vehicles_count?: number | null;
};

export type FleetioGtFilter = {
	gt?: string | null;
};

export type FleetioGteFilter = {
	gte?: string | null;
};

export type FleetioId = number;

/** An image */
export type FleetioImage = FleetioRecord & {
	/** The name of the document. */
	name?: string | null;
	/** The description of the document. */
	description?: string | null;
	imageable_id?: FleetioId | null;
	imageable_type?: FleetioImageableType | null;
	/** The name of the image. */
	file_name?: string | null;
	/** The MIME type of the image. */
	file_mime_type?: string | null;
	/** The size of the image file in bytes. */
	file_size?: number | null;
	/** The URL to access the image. */
	file_url?: string | null;
	/** The full URL to access the image, including any necessary authentication or parameters. */
	full_url?: string | null;
};

/** An Image */
export type FleetioImage2 = FleetioRecord & {
	imageable_id?: FleetioId | null;
	imageable_type?: FleetioImageableType | null;
	/** The name of the image file. */
	file_name?: string | null;
	file_mime_type?: FleetioImageMimeType | null;
	/** The size of the image file in bytes. */
	file_size?: number | null;
	/** The URL to access the image file. */
	file_url?: string | null;
	/** The full URL to access the image file, including any necessary authentication or parameters. */
	full_url?: string | null;
};

export type FleetioImageMimeType = string;

export type FleetioImageable = {
	/** A list of the images attached to this record. */
	images?: Array<FleetioImage2> | null;
	/** The number of images attached to this record. */
	images_count?: number | null;
} | null;

export type FleetioImageableType = string;

export type FleetioImportRowResult = {
	id?: number | null;
	/** The Id of the record in the Import Row Result. */
	record_id?: number | null;
	/** The row number of this result in the imported file. */
	row_number?: number | null;
	status?: string | null;
	/** A message regarding this Import Row Result. */
	message?: string | null;
	/** The object type for this Import Row Result. */
	imported_type?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type FleetioImportSummary = {
	id?: number | null;
	/** The date and time this Import was completed. */
	completed_at?: string | null;
	/** The name of the imported file. */
	file_name?: string | null;
	/** The size of the imported file, in bytes. */
	file_size?: string | null;
	/** A note regarding this import. */
	note?: string | null;
	/** The type of import. */
	type?: string | null;
	status?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type FleetioIncludeEqFilter = FleetioIncludeFilter | FleetioEqFilter;

export type FleetioIncludeFilter = {
	include?: (string | Array<string>) | null;
};

/** An Inspection Form */
export type FleetioInspectionForm = {
	/** The ID of the Inspection Form. */
	id?: number | null;
	/** The title or name of the Inspection Form. */
	title?: string | null;
	/** A brief description or explanation of the Inspection Form's purpose or requirements. */
	description?: string | null;
	/** The date and time when the Inspection Form was last updated. Formatted according to ISO-8601 in UTC. */
	updated_at?: string | null;
	/** The date and time when the Inspection Form was archived, if applicable. */
	archived_at?: string | null;
	/** Indicates whether live photos are required as part of the inspection. */
	require_live_photo?: boolean | null;
	/** The version number of the Inspection Form. */
	version?: number | null;
	/** The ID of the current version of the Inspection Form. */
	current_form_version_id?: number | null;
	/** Indicates whether the workflow allows assigning `Users` to `Vehicles` for inspections. */
	workflow_assign_user_to_vehicle_enabled?: boolean | null;
	inspection_items?: Array<FleetioInspectionItem> | null;
};

/** An Inspection Form */
export type FleetioInspectionFormSummary = {
	/** The ID of the Inspection Form. */
	id?: number | null;
	/** The title or name of the Inspection Form. */
	title?: string | null;
	/** A brief description or explanation of the Inspection Form's purpose or requirements. */
	description?: string | null;
	/** The date and time when the Inspection Form was last updated. Formatted according to ISO-8601 in UTC. */
	updated_at?: string | null;
	/** The date and time when the Inspection Form was last updated. Formatted according to ISO-8601 in UTC. */
	created_at?: string | null;
	/** The date and time when the Inspection Form was archived, if applicable. */
	archived_at?: string | null;
	/** Indicates whether live photos are required as part of the inspection. */
	require_live_photo?: boolean | null;
	/** The version number of the Inspection Form. */
	version?: number | null;
	/** The ID of the current version of the Inspection Form. */
	current_form_version_id?: number | null;
};

export type FleetioInspectionItem = {
	/** The ID of the Inspection Item. */
	id?: number | null;
	/** The ID of the Inspection Form version to which this item belongs. */
	inspection_form_version_id?: number | null;
	/** The Fleetio Account ID associated with this Inspection Item. */
	account_id?: number | null;
	/** The type or category of the Inspection Item. */
	type?: string | null;
	/** The label or name of the Inspection Item. */
	label?: string | null;
	/** A brief description of the Inspection Item. */
	short_description?: string | null;
	/** Instructions or guidance for completing the Inspection Item. */
	instructions?: string | null;
	/** Indicates whether this Inspection Item is required to be completed. */
	required?: boolean | null;
	/** The position or order of the Inspection Item within the form. */
	position?: number | null;
	/** Indicates whether a remark is required for a "Fail" result. */
	require_remark_for_fail?: boolean | null;
	/** The label for a "Pass" result. */
	pass_label?: string | null;
	/** The label for a "Fail" result. */
	fail_label?: string | null;
	/** Indicates whether to reuse pass/fail labels for this item. */
	reuse_pass_fail_label?: boolean | null;
	/** Indicates whether a Secondary Meter Entry is required, if a secondary meter is in use. */
	require_secondary_meter_if_one_exists?: boolean | null;
	/** The date and time when the Inspection Item was created. */
	created_at?: string | null;
	/** The date and time when the Inspection Item was last updated. */
	updated_at?: string | null;
	/** The version key associated with the Inspection Item. */
	version_key?: string | null;
	/** The label for "Not Applicable" option. */
	na_label?: string | null;
	/** Indicates whether the "Not Applicable" option is enabled for submission. */
	enable_na_option_for_submission?: boolean | null;
	/** Indicates whether a remark is required for a "Pass" result. */
	require_remark_for_pass?: boolean | null;
	/** An array of options for an `InspectionDropdownItem`. */
	dropdown_options?: Array<string> | null;
	/** The minimum value allowed for an InspectionNumericItem. */
	numeric_range_min?: number | null;
	/** The maximum value allowed for an InspectionNumericItem. */
	numeric_range_max?: number | null;
	/** Indicates whether a photo of the meter is required for verification. */
	require_meter_entry_photo_verification?: boolean | null;
};

/** An Inspection Schedule */
export type FleetioInspectionSchedule = {
	id?: FleetioId | null;
	/** Whether this Inspection Schedule is active. */
	active?: boolean | null;
	vehicle_id?: FleetioId | null;
	inspection_form_id?: FleetioId | null;
	updated_at?: FleetioUpdatedAt | null;
	/** This describes the recurrence behavior of the Inspection Schedule. */
	recurring_rule_description?: string | null;
	/** Whether this Inspection Schedule is overdue. */
	overdue?: boolean | null;
	/** Whether this Inspection Schedule is due soon. */
	due_soon?: boolean | null;
	/** The date on which this Inspection Schedule is next due. This attribute will only appear in responses if there is a next due date. */
	next_due?: string | null;
	/** The relative time until this Inspection Schedule is next due. If the Inspection Schedule is overdue, it will describe how long ago it was due. This attribute will only appear in responses if there is a next due date, or overdue. */
	next_due_relative_time?: string | null;
	/** The date on which this Inspection Schedule's recurrence behavior began. This attribute will only appear in responses if the Inspection Schedule is recurring. */
	recurring_schedule_start_at?: string | null;
	upcoming_occurrences?: Array<string> | null;
};

export type FleetioInspectionScheduleStatusFilter = {
	eq?: string | null;
};

/** An Inspection Schedule */
export type FleetioInspectionScheduleSummary = {
	id?: number | null;
	/** Whether this Inspection Schedule is active. */
	active?: boolean | null;
	vehicle_id?: number | null;
	/** The Id of the `InspectionForm` associated with this Inspection Schedule. */
	inspection_form_id?: number | null;
	/** The Id of the most recent `SubmittedInspectionForm` for this Inspection Schedule. */
	last_submission_id?: number | null;
	updated_at?: string | null;
	created_at?: string | null;
	/** This describes the recurrence behavior of the Inspection Schedule. */
	recurring_rule_description?: string | null;
	/** The date and time at which this Inspection Schedule's recurrence behavior began. This attribute will only appear in responses if the Inspection Schedule is recurring. */
	recurring_schedule_start_at?: string | null;
	/** The date and time at which this Inspection Schedule is next due. This attribute will only appear in responses if there is a next due date. */
	next_due_at?: string | null;
	/** The date and time at which this Inspection Schedule was last sent. */
	last_sent_at?: string | null;
	/** The date and time of the last `SubmittedInspectionForm`. */
	last_inspected_at?: string | null;
	/** The status of this Inspection Schedule. */
	inspection_schedule_status?: string | null;
	vehicle?: FleetioVehicleMini | null;
};

/** An Inventory Adjustment Reason */
export type FleetioInventoryAdjustmentReason = {
	id?: number | null;
	/** The date and time at which this record was created. */
	created_at?: string | null;
	/** The date and time at which this record was most recently updated. */
	updated_at?: string | null;
	account_id?: FleetioId | null;
	/** The name of the Inventory Adjustment Reason. */
	name?: string | null;
	/** A short description of the Inventory Adjustment Reason. */
	description?: string | null;
	/** The number of [Inventory Journal Entries](/api/docs/inventory-journal-entries) using this Inventory Adjustment Reason. */
	inventory_journal_entries_count?: number | null;
};

/** An Inventory Journal Entry */
export type FleetioInventoryJournalEntry = FleetioRecord & {
	account_id?: FleetioId | null;
	/** The ID of the `User` associated with the entry. */
	user_id?: number | null;
	/** The ID of the `Part` associated with the entry. */
	part_id?: number | null;
	/** The `Part` number (unique) and ID of the `Part` associated with the entry. */
	part?: {
		number?: string | null;
		id?: FleetioId | null;
	} | null;
	/** The ID of the details of this `Part` at a specific `Part Location`. Not the same as `part_location_id`. */
	part_location_detail_id?: number | null;
	/** Information about the associated `Part Location`. */
	part_location?: {
		name?: string | null;
		id?: FleetioId | null;
	} | null;
	/** The previous quantity of the `Part` before any adjustments. */
	previous_quantity?: string | null;
	/** The current quantity of the `Part` after adjustments. */
	current_quantity?: string | null;
	/** The quantity adjustment made to the `Part`'s count. */
	adjustment_quantity?: string | null;
	/** Information about the associated `Work Order`, if applicable. */
	work_order?: {
		number?: string | null;
		id?: FleetioId | null;
	} | null;
	/** The ID of the `Work Order Part Line Item` associated with the entry. Only applicable if the entry is associated with a `Work Order`. */
	work_order_part_line_item_id?: number | null;
	/** The ID of the [Inventory Adjustment Reason](/docs/api/inventory-adjustment-reasons) associated with the entry. */
	inventory_adjustment_reason_id?: number | null;
	inventory_adjustment_reason?: {
		/** The `Inventory Adjustment Reason` name associated with the entry. */
		name?: string | null;
	} | null;
	/** How many `Comments` this entry has. */
	comments_count?: number | null;
	/** The type of adjustment that triggered the entry. */
	adjustment_type?: string | null;
	/** The ID of the `Part Location` that the `Part` was transferred to. Only applicable if the entry is associated with a transfer. */
	transfer_part_location_id?: number | null;
	/** Information about the associated `Purchase Order`, if applicable. */
	purchase_order?: {
		number?: string | null;
		id?: FleetioId | null;
	} | null;
	/** The ID of the ``Purchase Order Line Item` associated with the entry. Only applicable if the entry is associated with a `Purchase Order`. */
	purchase_order_line_item_id?: number | null;
	/** The ID of the `Work Order` associated with the entry. Only applicable if the entry is associated with a `Work Order`. */
	work_order_id?: number | null;
	/** The ID of the `Vendor` associated with the entry. Only applicable if the entry is associated with a `Purchase Order`. */
	vendor_id?: number | null;
	/** Information about the associated `Vendor`, if applicable. */
	vendor?: {
		name?: string | null;
		id?: FleetioId | null;
	} | null;
	/** Information about the `User` that created the entry. */
	user?: {
		email?: string | null;
	} | null;
};

/** An Inventory Journal Entry */
export type FleetioInventoryJournalEntrySummary = {
	id?: number | null;
	account_id?: number | null;
	/** The ID of the `User` associated with the entry. */
	user_id?: number | null;
	/** The ID of the `Part` associated with the entry. */
	part_id?: number | null;
	/** The ID of the details of this `Part` at a specific `Part Location`. Not the same as `part_location_id`. */
	part_location_detail_id?: number | null;
	/** Information about the associated `Part Location`. */
	part_location?: {
		name?: string | null;
		id?: number | null;
	} | null;
	/** The previous quantity of the `Part` before any adjustments. */
	previous_quantity?: string | null;
	/** The current quantity of the `Part` after adjustments. */
	current_quantity?: string | null;
	/** The quantity adjustment made to the `Part`'s count. */
	adjustment_quantity?: string | null;
	/** The ID of the `Work Order Part Line Item` associated with the entry. Only applicable if the entry is associated with a `Work Order`. */
	work_order_part_line_item_id?: number | null;
	/** The ID of the [Inventory Adjustment Reason](/docs/api/inventory-adjustment-reasons) associated with the entry. */
	inventory_adjustment_reason_id?: number | null;
	inventory_adjustment_reason?: {
		/** The `Inventory Adjustment Reason` name associated with the entry. */
		name?: string | null;
	} | null;
	/** How many `Comments` this entry has. */
	comments_count?: number | null;
	/** The type of adjustment that triggered the entry. */
	adjustment_type?: string | null;
	/** The ID of the `Part Location` that the `Part` was transferred to. Only applicable if the entry is associated with a transfer. */
	transfer_part_location_id?: number | null;
	/** The ID of the ``Purchase Order Line Item` associated with the entry. Only applicable if the entry is associated with a `Purchase Order`. */
	purchase_order_line_item_id?: number | null;
	/** The ID of the `Work Order` associated with the entry. Only applicable if the entry is associated with a `Work Order`. */
	work_order_id?: number | null;
	/** The ID of the `Vendor` associated with the entry. Only applicable if the entry is associated with a `Purchase Order`. */
	vendor_id?: number | null;
	/** Information about the `User` that created the entry. */
	user?: {
		email?: string | null;
	} | null;
	part?: FleetioPartMini | null;
};

/** An InventoryAdjustmentReason */
export type FleetioInventoryJournalEntryCreated = FleetioRecord & {
	account_id?: FleetioId | null;
	/** The ID of the `User` associated with the entry. */
	user_id?: number | null;
	/** The ID of the `Part` associated with the entry. */
	part_id?: number | null;
	/** The ID of the details of this `Part` at a specific `Part Location`. Not the same as `part_location_id`. */
	part_location_detail_id?: number | null;
	/** The previous quantity of the `Part` before any adjustments. */
	previous_quantity?: string | null;
	/** The current quantity of the `Part` after adjustments. */
	current_quantity?: string | null;
	/** The quantity adjustment made to the `Part`'s count. */
	adjustment_quantity?: string | null;
	/** The ID of the `Work Order Part Line Item` associated with the entry. Only applicable if the entry is associated with a `Work Order`. */
	work_order_part_line_item_id?: number | null;
	/** The ID of the [Inventory Adjustment Reason](/docs/api/inventory-adjustment-reasons) associated with the entry. */
	inventory_adjustment_reason_id?: number | null;
	/** How many `Comments` this entry has. */
	comments_count?: number | null;
	/** The type of adjustment that triggered the entry. */
	adjustment_type?: string | null;
	/** The ID of the `Part Location` that the `Part` was transferred to. Only applicable if the entry is associated with a transfer. */
	transfer_part_location_id?: number | null;
	/** The ID of the `Purchase Order Line Item` associated with the entry. Only applicable if the entry is associated with a `Purchase Order`. */
	purchase_order_line_item_id?: number | null;
	/** The ID of the `Work Order` associated with the entry. Only applicable if the entry is associated with a `Work Order`. */
	work_order_id?: number | null;
	/** The unit cost in cents of the `Part` associated with the entry. */
	unit_cost_cents?: string | null;
	/** The total inventory value in cents of the `Part` associated with the entry. */
	total_inventory_value_cents?: string | null;
	/** The ID of the `Vendor` associated with the entry. Only applicable if the entry is associated with a `Purchase Order`. */
	vendor_id?: number | null;
	/** Additional metadata about the entry. */
	metadata?: {
		/** The ID of the associated record. */
		id?: number | null;
		/** The number of the associated record. */
		number?: string | null;
		type?: string | null;
	} | null;
};

/** An Inventory Set */
export type FleetioInventorySet = {
	id?: number | null;
	/** The Fleetio ID for the `Part` associated with this Inventory Set. */
	part_id?: number | null;
	/** The ID of the `PartLocationDetail` associated with this Inventory Set. */
	part_location_detail_id?: number | null;
	/** The date and time at which this Inventory Set was added. */
	added_at?: string | null;
	/** The number of `Parts` available for use in this Inventory Set. */
	available_quantity?: string | null;
	/** The number of `Parts` which were originally added to this Inventory Set. */
	original_quantity?: string | null;
	/** The cost of each `Part` in this Inventory Set in cents. */
	unit_cost_cents?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
};

/** An Issue */
export type FleetioIssue = FleetioRecord & {
	/** A unique identifier for the Issue. */
	number?: string | null;
	/** The name of the Issue. */
	name?: string | null;
	/** A summary of the Issue. */
	summary?: string | null;
	/** A longer description of the Issue. */
	description?: string | null;
	/** The Issue's current state. */
	state?: string | null;
	/** The date and time at which the issue was reported. */
	reported_at?: string | null;
	reported_by_id?: FleetioNullableId | null;
	/** The name of the Contact associated with the User who reported this Issue. */
	reported_by_name?: string | null;
	fault_id?: FleetioNullableId | null;
	/** The date on which this Issue should be resolved by. Formatted according to ISO-8601 in `User`'s local time zone. */
	due_date?: string | null;
	/** The meter value at which this Issue should be resolved by. */
	due_meter_value?: string | null;
	/** The secondary meter value at which this Issue should be resolved by. */
	due_secondary_meter_value?: number | null;
	/** Indicates whether the Issue is overdue. */
	overdue?: boolean | null;
	vehicle_id?: FleetioId | null;
	/** The name of the Vehicle associated with this Issue. */
	vehicle_name?: string | null;
	/** Indicates whether this Issue is sample data. */
	is_sample?: boolean | null;
	/** Indicates whether this Issue was created by a workflow. */
	created_by_workflow?: boolean | null;
	submitted_inspection_form_id?: FleetioNullableId | null;
	custom_fields?: FleetioCustomFields | null;
	valid_required_custom_fields?: boolean | null;
	dtc_alert_id?: FleetioNullableId | null;
	/** An array of assigned Contacts related to the Issue. */
	assigned_contacts?: Array<FleetioContact> | null;
	labels?: FleetioLabels | null;
	attachment_permissions?: FleetioAttachmentPermissions | null;
	/** Indicates whether the Issue is watched. */
	is_watched?: boolean | null;
	/** The URL to the image of the Vehicle associated with the Issue. */
	vehicle_image_url?: string | null;
	/** The URL to a medium-sized Vehicle image associated with the Issue. */
	vehicle_image_url_medium?: string | null;
	/** The URL to a small-sized Vehicle image associated with the Issue. */
	vehicle_image_url_small?: string | null;
	/** The URL to a large-sized Vehicle image associated with the Issue. */
	vehicle_image_url_large?: string | null;
	/** The count of watchers related to the Issue. */
	watchers_count?: number | null;
	/** Summative information of linked Work Orders related to the Issue. */
	linked_work_orders?: Array<{
		id?: FleetioId | null;
		/** The Work Order number. */
		number?: number | null;
		/** The date and time at which the Work Order was issued. */
		issued_at?: string | null;
	}> | null;
	/** Inspection source information. */
	source?: {
		inspection_form?: {
			id?: FleetioNullableId | null;
			color?: string | null;
			title?: string | null;
		} | null;
		/** The count of inspection submissions related to the Issue. */
		inspection_submissions_count?: number | null;
		/** The date and time of the last inspection submission related to the Issue. */
		last_inspection_submission_at?: string | null;
		/** The label associated with a failed inspection item. */
		failed_inspection_item_label?: string | null;
	} | null;
} & FleetioCommentable &
	FleetioDocumentable &
	FleetioImageable;

/** An Issue Priority represents the priority level of an Issue. */
export type FleetioIssuePriority = {
	id?: number | null;
	/** The date and time at which this record was created. */
	created_at?: string | null;
	/** The date and time at which this record was most recently updated. */
	updated_at?: string | null;
	account_id?: FleetioId | null;
	/** Can be used to replace the default priority name provided. Changes how the Issue is displayed throughout Fleetio. */
	alias?: string | null;
	/** The name of the Issue Priority. */
	name?: string | null;
	/** Indicates which icon will be shown for the Issue Priority. */
	slug?: string | null;
	/** A description providing more details about the Issue Priority. */
	description?: string | null;
	/** Indicates whether this Issue Priority will be set as default for new `Issues`. */
	default?: boolean | null;
	/** Indicates whether this Issue Priority is currently enabled. */
	enabled?: boolean | null;
	/** The position or order of the Issue Priority in a list or hierarchy. */
	position?: number | null;
};

/** An Issue */
export type FleetioIssueSummary = {
	id?: number | null;
	/** A unique identifier for the Issue. */
	number?: string | null;
	/** The Issue's current state. */
	state?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	/** The name of the Issue. */
	name?: string | null;
	/** A longer description of the Issue. */
	description?: string | null;
	/** The date and time at which the issue was reported. */
	reported_at?: string | null;
	/** The date and time at which the issue was resolved. */
	resolved_at?: string | null;
	/** The id of the `User` who resolved the Issue. */
	resolved_by_id?: number | null;
	/** The date and time at which the issue was closed. */
	closed_at?: string | null;
	/** The id of the `User` who closed the Issue. */
	closed_by_id?: number | null;
	/** The date and time at which the issue was reopened. */
	reopened_at?: string | null;
	/** The id of the `User` who reopened the Issue. */
	reopened_by_id?: number | null;
	/** The id of the resolvable_type which can resolve this Issue. */
	resolvable_id?: number | null;
	/** The type of the object which can resolve this Issue. */
	resolvable_type?: string | null;
	/** The date on which this Issue should be resolved by. Formatted according to ISO-8601 in `User`'s local time zone. */
	due_date?: string | null;
	/** The primary meter value at which this Issue should be resolved by. */
	due_primary_meter_value?: string | null;
	/** The secondary meter value at which this Issue should be resolved by. */
	due_secondary_meter_value?: number | null;
	/** Indicates whether the Issue is overdue. */
	overdue?: boolean | null;
	/** The type of asset this Issue applies to. */
	asset_type?: string | null;
	/** The id of the associated `SubmittedInspectionForm`, if any. */
	submitted_inspection_form_id?: number | null;
	/** The id of the associated `Fault` if any. */
	fault_id?: number | null;
	/** The external ID for this Issue. */
	external_id?: string | null;
	/** The count of watchers for this Issue. */
	watchers_count?: number | null;
	/** The count of comments for this Issue. */
	comments_count?: number | null;
	/** The count of documents for this Issue. */
	documents_count?: number | null;
	/** The count of images for this Issue. */
	images_count?: number | null;
	custom_fields?: FleetioCustomFields | null;
	vehicle?:
		| (FleetioVehicleMini & {
				/** The current job for the vehicle associated with the Issue, if any. */
				current_job?: {
					/** The name of the job. */
					name?: string | null;
					/** The number of the job. */
					number?: string | null;
				} | null;
		  })
		| null;
	equipment?: FleetioEquipmentMini | null;
	reported_by?: FleetioContactMini | null;
	fault_rule?: FleetioFaultRule | null;
	labels?: FleetioLabels | null;
	assigned_contacts?: Array<FleetioContactMini> | null;
	issue_priority?: FleetioIssuePriority | null;
};

/** An Issue */
export type FleetioIssueV2 = FleetioRecord & {
	/** A unique identifier for the Issue. */
	number?: number | null;
	/** A summary of the Issue. */
	summary?: string | null;
	/** A longer description of the Issue. */
	description?: string | null;
	/** The Issue's current state. */
	state?: string | null;
	/** The date and time at which this Issue was reported. */
	reported_at?: string | null;
	/** The `Contact` ID of the `User` who reported this Issue. */
	reported_by?: {
		id?: FleetioId | null;
	} | null;
	/** The type of the object which can resolve this Issue. */
	resolvable_type?: string | null;
	/** The date and time at which this Issue was resolved. */
	resolved_at?: string | null;
	/** The `Contact` ID of the `User` that resolved this Issue. */
	resolved_by?: {
		id?: FleetioId | null;
	} | null;
	/** Any notes associated with resolving this Issue. */
	resolved_note?: string | null;
	/** The date and time at which this Issue was closed. */
	closed_at?: string | null;
	/** The `Contact` ID of the `User` that closed this Issue. */
	closed_by?: {
		id?: FleetioId | null;
	} | null;
	/** Any notes associated with closing this Issue. */
	closed_note?: string | null;
	/** The date on which this Issue should be resolved by. Formatted according to ISO-8601 in `User`'s local time zone. */
	due_date?: string | null;
	/** The meter value at which this Issue should be resolved by. */
	due_meter_value?: number | null;
	/** The secondary meter value at which this Issue should be resolved by. */
	due_secondary_meter_value?: number | null;
	/** Indicates whether the Issue is overdue. */
	is_overdue?: boolean | null;
	issue_priority?: FleetioIssuePriority | null;
	/** The ID of the object which can resolve this Issue. */
	resolvable?: {
		id?: FleetioId | null;
	} | null;
	/** Indicates if this Issue was created manually or by a workflow. */
	creation_type?: string | null;
	attachment_permissions?: FleetioAttachmentPermissions | null;
	asset?: {
		id?: FleetioId | null;
		/** The name of the asset associated with the Issue. */
		name?: string | null;
		/** The URL to a medium-sized image of the asset associated with the Issue. */
		image_url_medium?: string | null;
		/** The current job for the asset associated with the Issue, if any. */
		current_job?: {
			/** The name of the job. */
			name?: string | null;
			/** The number of the job. */
			number?: string | null;
		} | null;
		/** The value of the Company Asset # custom field of the Vehicle or Equipment associated with the Issue. Present only when the account has Company Asset # search enabled and the requesting user can view the field; null when the asset has no value. */
		primary_asset_value?: string | null;
	} | null;
	/** The asset type that has the Issue. */
	asset_type?: string | null;
	submitted_inspection_form?: {
		id?: FleetioId | null;
	} | null;
	fault?: {
		id?: FleetioId | null;
	} | null;
	/** The count of watchers associated with the Issue. */
	watchers_count?: number | null;
	/** The count of `Comments` associated with the Issue. */
	comments_count?: number | null;
	/** The count of images associated with the Issue. */
	images_count?: number | null;
	/** The count of documents associated with the Issue. */
	documents_count?: number | null;
	custom_fields?: FleetioCustomFields | null;
	/** An array of labels associated with the Issue. Can be included in the response by passing `labels` in the `includes` query parameter. */
	labels?: Array<{
		id?: FleetioId | null;
		/** The name of the label. */
		name?: string | null;
		/** The color of the label. */
		color?: string | null;
	}> | null;
};

/** A Label */
export type FleetioLabel = {
	id?: FleetioId | null;
	account_id?: FleetioId | null;
	/** The name of the Label. This is the value used to tag a record. */
	name?: string | null;
	/** The number of records that have been tagged with this Label. */
	taggings_count?: number | null;
	/** The hex color of the Label. */
	color?: string | null;
};

/** A list of tags associated with this record. */
export type FleetioLabelList = Array<string>;

export type FleetioLabels = Array<{
	id?: FleetioId | null;
	name?: string | null;
}>;

/** The labor markup amount. Note that this is a readonly value that will default to `0.0` for non-premium plans */
export type FleetioLaborMarkup = number;

/** The labor markup percentage amount. This field should be present when `labor_markup_type` is set to `percentage`. Note that this is a readonly value that will default to `0.0` for non-premium plans */
export type FleetioLaborMarkupPercentage = number;

/** The type of labor markup applied to the record Note that this is a readonly value that will default to `percentage` for non-premium plans */
export type FleetioLaborMarkupType = string;

/** A Labor Time Entry */
export type FleetioLaborTimeEntry = FleetioRecord & {
	account_id?: FleetioId | null;
	contact_id?: FleetioId | null;
	duration_in_seconds?: number | null;
	ended_at?: string | null;
	laborable_id?: FleetioId | null;
	laborable_type?: string | null;
	started_at?: string | null;
	data?: {
		clock_in_latitude?: number | null;
		clock_in_longitude?: number | null;
		clock_out_latitude?: number | null;
		clock_out_longitude?: number | null;
	} | null;
	/** Indicates whether this Labor Time Entry is active. */
	active?: boolean | null;
};

export type FleetioLikeEqFilter = FleetioLikeFilter | FleetioEqFilter;

export type FleetioLikeFilter = {
	like?: string | null;
};

/** A Location Entry */
export type FleetioLocationEntry = {
	id?: number | null;
	/** The date and time at which this record was created. */
	created_at?: string | null;
	/** The date and time at which this record was most recently updated. */
	updated_at?: string | null;
	/** The date and time at which this Location Entry was recorded. */
	date?: string | null;
	vehicle_id?: FleetioId | null;
	/** The type of object that this Location Entry is associated with. */
	item_type?: string | null;
	item_id?: FleetioNullableId | null;
	/** The type of object that triggered the creation of this Location Entry, if applicable. */
	locatable_type?: string | null;
	locatable_id?: FleetioNullableId | null;
	contact_id?: FleetioNullableId | null;
	/** The full address where this Location Entry took place. */
	address?: string | null;
	address_components?: FleetioAddressComponents | null;
	/** Indicates whether this Location Entry is the most recent one for this object. */
	is_current?: boolean | null;
	/** A string representation of the recorded location. */
	location?: string | null;
	/** The coordinates of the recorded location. */
	geolocation?: {
		latitude?: FleetioCoordinate | null;
		longitude?: FleetioCoordinate | null;
	} | null;
};

export type FleetioLtFilter = {
	lt?: string | null;
};

export type FleetioLtLteGtGteFilter =
	| FleetioLtFilter
	| FleetioLteFilter
	| FleetioGtFilter
	| FleetioGteFilter;

export type FleetioLteFilter = {
	lte?: string | null;
};

export type FleetioMapPreviews = {
	small?: string | null;
	large?: string | null;
	small_short?: string | null;
	large_short?: string | null;
};

export type FleetioMeasurementSystem = string;

export type FleetioMeasurementUnit = {
	id?: FleetioId | null;
	name?: string | null;
	description?: string | null;
	symbol?: string | null;
} | null;

/** A Meter Entry */
export type FleetioMeterEntry = FleetioRecord & {
	/** The date and time at which this Meter Entry was automatically voided. */
	auto_voided_at?: string | null;
	/** A category to describe the function of this Meter Entry. */
	category?: string | null;
	/** Indicates whether this Meter Entry is for a secondary meter. */
	meter_type?: string | null;
	meterable_id?: FleetioNullableId | null;
	/** The type of the object with which this Meter Entry is associated. */
	meterable_type?: string | null;
	/** The current value of the meter. */
	value?: string | null;
	vehicle_id?: FleetioNullableId | null;
	/** Indicates whether or not this Meter Entry has been voided. */
	void?: boolean | null;
	/** Indicates if this Meter Entry was submitted by a GPS provider. */
	type?: string | null;
	/** The GPS provider that submitted this Meter Entry. */
	gps_provider?: Record<string, FleetioJsonValue> | null;
	/** The date on which this Meter Entry was recorded. */
	date?: string | null;
};

/** A Meter Entry */
export type FleetioMeterEntrySummary = {
	id?: number | null;
	/** The date and time at which this Meter Entry was automatically voided. */
	auto_voided_at?: string | null;
	/** A category to describe the function of this Meter Entry. */
	category?: string | null;
	/** Indicates whether this meter is a primary or secondary meter. */
	meter_type?: string | null;
	/** The id of the object with which this Meter Entry is associated. */
	meterable_id?: number | null;
	/** The type of the object with which this Meter Entry is associated. */
	meterable_type?: string | null;
	/** The current value of the meter. */
	value?: string | null;
	/** The id of the `Vehicle` associated with this meter entry, if any. */
	vehicle_id?: number | null;
	/** Indicates whether or not this Meter Entry has been voided. */
	void?: boolean | null;
	/** Indicates if this Meter Entry was submitted by a GPS provider. */
	type?: string | null;
	/** The GPS provider that submitted this Meter Entry. */
	gps_provider?: Record<string, FleetioJsonValue> | null;
	/** The date on which this Meter Entry was recorded. */
	date?: string | null;
};

/** A MeterEntry */
export type FleetioMeterEntryCreated = FleetioRecord & {
	account_id?: FleetioId | null;
	/** The date and time at which this Meter Entry was automatically voided. */
	auto_voided_at?: string | null;
	/** A category to describe the function of this Meter Entry. */
	category?: string | null;
	/** Indicates whether this Meter Entry is for a secondary meter. */
	meter_type?: string | null;
	meterable_id?: FleetioNullableId | null;
	/** The type of the object with which this Meter Entry is associated. */
	meterable_type?: string | null;
	/** The current value of the meter. */
	value?: string | null;
	vehicle_id?: FleetioNullableId | null;
	/** Indicates whether or not this Meter Entry has been voided. */
	void?: boolean | null;
	/** The GPS provider that submitted this Meter Entry. */
	gps_provider?: Record<string, FleetioJsonValue> | null;
	/** The date on which this Meter Entry was recorded. */
	date?: string | null;
	/** The date and time at which the `Vehicle` associated with this Meter Entry was archived, if applicable. */
	vehicle_archived_at?: string | null;
	/** The reason this Meter Entry was automatically voided. */
	auto_void_reason?: string | null;
	/** Indicates whether or not this Meter Entry is sample data. */
	is_sample?: boolean | null;
	gps_device_id?: FleetioNullableId | null;
	/** The source of this Meter Entry. */
	source?: string | null;
	/** The number of active meter conflicts caused by this Meter Entry. */
	active_meter_conflicts_caused_count?: number | null;
};

/** The measurement unit used for the Vehicle's primary, or secondary (if applicable), meter. */
export type FleetioMeterUnit = string | null;

/** A Motor Pool */
export type FleetioMotorPoolMini = FleetioRecord & {
	account_id?: FleetioId | null;
	/** The name of the Motor Pool. */
	name?: string | null;
	/** Whether the `reason_for_trip` field is required when booking a reservation in this Motor Pool. */
	reason_for_trip_required?: boolean | null;
};

/** A Motor Pool Reservation */
export type FleetioMotorPoolReservation = FleetioRecord & {
	/** The IDs of any Vehicle types associated with this Motor Pool Reservation. */
	vehicle_type_ids?: Array<FleetioId> | null;
	motor_pool_id?: FleetioId | null;
	vehicle_assignment_id?: FleetioNullableId | null;
	contact_id?: FleetioId | null;
	number?: FleetioId | null;
	/** The purpose or justification for the vehicle reservation. */
	reason_for_trip?: string | null;
	/** The date and time when the vehicle is picked up from the motor pool. */
	pick_up_at?: string | null;
	/** The date and time when the vehicle is dropped off at the motor pool. */
	drop_off_at?: string | null;
	/** The date and time when the reservation was approved. */
	approved_at?: string | null;
	/** The date and time when the reservation was checked out. */
	checked_out_at?: string | null;
	/** The date and time when the reservation was returned. */
	returned_at?: string | null;
	/** The date and time when the reservation was completed. */
	completed_at?: string | null;
	/** The date and time when the reservation was canceled. */
	canceled_at?: string | null;
	/** The reason for cancelation. */
	canceled_reason?: string | null;
	/** The date and time when the reservation was denied. */
	denied_at?: string | null;
	/** The reason for denial. */
	denied_reason?: string | null;
	/** The Motor Pool Reservation status. */
	status?: string | null;
	vehicle_types?: Array<FleetioVehicleType> | null;
	/** The Motor Pool associated to this Motor Pool Reservation. */
	motor_pool?: FleetioMotorPoolMini | null;
	/** The Vehicle Assignment associated to this Motor Pool Reservation, or null if not assigned. The Vehicle will be assigned until the Motor Pool Reservation is approved. */
	vehicle_assignment?: FleetioMotorPoolVehicleAssignment | null;
	custom_fields?: FleetioCustomFields | null;
};

/** A Motor Pool Vehicle Assignment */
export type FleetioMotorPoolVehicleAssignment = {
	id?: number | null;
	/** The id of the vehicle associated with this Vehicle Assignment. */
	vehicle_id?: number | null;
	/** The id of the contact associated with this Vehicle Assignment. */
	contact_id?: number | null;
	/** The date and time of this Vehicle Assignment. Dates in the future are accepted. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
	started_at?: string | null;
	/** The date and time of this Vehicle Assignment ending. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
	ended_at?: string | null;
	/** The meter value at the start of this Vehicle Assignment. */
	starting_meter_entry_value?: string | null;
	/** The meter value at the end of this Vehicle Assignment. */
	ending_meter_entry_value?: string | null;
	contact?: FleetioContactMini | null;
	/** Keycafe-prefixed custom field values for this Vehicle Assignment. */
	custom_fields?: FleetioCustomFields | null;
	vehicle?:
		| (FleetioVehicleMini & {
				/** The ID of the vehicle type. */
				vehicle_type_id?: number | null;
				/** The name of the vehicle type. */
				vehicle_type_name?: string | null;
		  })
		| null;
} | null;

export type FleetioNullableId = number | null;

/** A Part */
export type FleetioPart = FleetioRecord & {
	/** A description of this Part. */
	description?: string | null;
	/** The part number from this Part's manufacturer. */
	manufacturer_part_number?: string | null;
	measurement_unit_id?: FleetioNullableId | null;
	/** The part number being used for this Part within Fleetio. */
	number?: string | null;
	part_category_id?: FleetioNullableId | null;
	part_manufacturer_id?: FleetioNullableId | null;
	/** The Universal Product Code for this Part. */
	upc?: string | null;
	/** The total quantity on hand for this Part. */
	total_quantity?: number | null;
	custom_fields?: FleetioCustomFields | null;
	/** Indicates whether or not this Part is an inventory item. */
	inventory_item?: boolean | null;
	part_category?: FleetioPartCategory | null;
	/** The name of the part category associated with this Part. */
	part_category_name?: string | null;
	/** The name of the Part's manufacturer. */
	part_manufacturer_name?: string | null;
	/** The measurement unit used by this Part. */
	measurement_unit_name?: string | null;
	/** The unit cost for this Part. */
	unit_cost?: number | null;
	/** The average unit cost for this Part. FIFO/LIFO accounts only. */
	average_unit_cost?: number | null;
	part_locations?: Array<FleetioPartLocationDetail> | null;
	default_image_url?: string | null;
	default_image_url_medium?: string | null;
	default_image_url_small?: string | null;
	default_image_url_large?: string | null;
	/** The date and time at which this Part was archived. */
	archived_at?: string | null;
	attachment_permissions?: FleetioAttachmentPermissions | null;
	/** Indicates whether this Part has any active [Inventory Sets](/docs/api/v-3-part-location-detail-inventory-sets-index). FIFO/LIFO accounts only. */
	has_active_inventory_sets?: boolean | null;
	tire_config?: {
		id?: FleetioId | null;
		/** Aspect ratio of tire. */
		aspect_ratio?: number | null;
		/** Rim diameter of tire. */
		rim_diameter?: number | null;
		/** Load index of tire. */
		load_index?: number | null;
		/** Metric type of tire. */
		metric_type?: string | null;
		/** Width of tire. */
		width?: number | null;
		/** Construction type of tire. */
		construction?: string | null;
		/** Speed rating of tire. */
		speed_rating?: string | null;
		/** Tread depth of tire in /32" when new, as specified by the manufacturer. */
		factory_tread_depth?: number | null;
		/** The legal minimum tread depth, in /32". */
		minimum_tread_depth?: number | null;
		/** The Life Expectancy or “Warranty” of a tire is the expected meter range, usually measured in miles, of a given tire as specified by the manufacturer. */
		life_expectancy?: number | null;
	} | null;
	/** Other Parts in this Part's cross-reference group. Only present when the cross-references feature is enabled for the account; omitted entirely on index/archived responses. */
	cross_reference_members?: Array<FleetioPartCrossReferenceMember> | null;
	/** The cross-reference group this Part belongs to, or `null` when it belongs to none. Unlike `cross_reference_members` this is present on index and archived responses as well, so a list can be read for which Parts have compatible Parts without a request per Part -- and two Parts sharing a value are… */
	cross_reference_group_id?: number | null;
} & FleetioCommentable &
	FleetioDocumentable &
	FleetioImageable;

export type FleetioPartCategory = {
	id?: FleetioId | null;
	/** Indicates whether part is a tire or not */
	tire_category?: boolean | null;
} | null;

/** A sibling Part in the same cross-reference group. */
export type FleetioPartCrossReferenceMember = {
	id?: FleetioNullableId | null;
	/** The part number being used for this Part within Fleetio. */
	number?: string | null;
	/** A description of this Part. */
	description?: string | null;
	/** The name of the part category associated with this Part. */
	part_category_name?: string | null;
	/** The name of the Part's manufacturer. */
	part_manufacturer_name?: string | null;
	/** The part number from this Part's manufacturer. */
	manufacturer_part_number?: string | null;
	/** The total quantity on hand for this Part. Like `available_quantity`, it is not affected by `part_location_id`. The value stays account-wide even when the request narrows `part_location_details` to a single location. */
	total_quantity?: number | null;
	/** The unit cost for this Part. */
	unit_cost?: number | null;
	/** The measurement unit used by this Part. */
	unit_cost_unit?: string | null;
	/** The total quantity on hand for this Part at locations the current API credentials can read. It is not affected by `part_location_id`. The value stays account-wide even when the request narrows `part_location_details` to a single location, which is where per-location quantities live. */
	available_quantity?: number | null;
	default_image_small_square_url?: string | null;
	/** This Part's rank within the shared cross-reference group. Values are not contiguous once `with_cross_reference_member_locations` narrows the members returned. A group of five narrowed to two can return positions 1 and 4. */
	position?: number | null;
	/** This member's per-location stock, sorted by Part Location name. Only present when the request opts in with `with_cross_reference_member_locations`. The array holds active Part Locations only, is further narrowed to `part_location_id` when one is given, and always omits Part Locations the current… */
	part_location_details?: Array<FleetioPartCrossReferenceMemberLocation> | null;
};

/** One Part Location's stock for a member of a Part's cross-reference group. Only present when the request opts in with `with_cross_reference_member_locations`. */
export type FleetioPartCrossReferenceMemberLocation = {
	id?: FleetioId | null;
	part_id?: FleetioId | null;
	part_location_id?: FleetioId | null;
	/** The name of the Part Location for this member. */
	part_location_name?: string | null;
	/** How many of this member are available at this Part Location. */
	available_quantity?: number | null;
	/** The lower-threshold quantity at which this member should be reordered at this Part Location. */
	reorder_point?: number | null;
	/** The average unit cost for this member at this Part Location. */
	average_unit_cost?: number | null;
	/** Always `true`; this array holds active Part Locations only. Present so a consumer holding both this array and the Part's own `part_locations` array can tell them apart. `part_locations` is not filtered to active Part Locations. */
	active?: boolean | null;
	/** Indicates whether inventory is tracked for this member at this Part Location. */
	track_inventory?: boolean | null;
};

/** A Part Location */
export type FleetioPartLocation = {
	id?: number | null;
	/** The date and time at which this record was created. */
	created_at?: string | null;
	/** The date and time at which this record was most recently updated. */
	updated_at?: string | null;
	account_id?: FleetioId | null;
	/** The name of this Part Location. */
	name?: string | null;
	/** A description of this Part Location. */
	description?: string | null;
	/** The date and time at which this Part Location was archived. */
	archived_at?: string | null;
	/** If this Part Location has any metadata, it will be shown here. */
	metadata?: {
		/** Whether or not this Part Location has any `Work Orders`. */
		has_work_orders?: boolean | null;
		/** Whether or not this Part Location has any active `Work Orders`. */
		has_active_work_orders?: boolean | null;
		/** Whether or not this Part Location has any `Purchase Orders`. */
		has_purchase_orders?: boolean | null;
		/** Whether or not this Part Location has any active `Purchase Orders`. */
		has_active_purchase_orders?: boolean | null;
		/** Whether or not this Part Location has any `Inventory Sets`. */
		has_inventory_sets?: boolean | null;
		/** Whether or not this Part Location has any active `Inventory Sets`. */
		has_active_inventory_sets?: boolean | null;
	} | null;
};

/** The details of a Part at a specific Part Location. */
export type FleetioPartLocationDetail = FleetioRecord & {
	/** Whether this Part Location is active. */
	active?: boolean | null;
	/** The aisle in which the Part is located. */
	aisle?: string | null;
	/** How many of this Part are available at this Part Location. */
	available_quantity?: number | null;
	/** The bin in which the Part is located. */
	bin?: string | null;
	/** The number of Inventory Sets that this Part is included in. FIFO/LIFO accounts only. */
	inventory_sets_count?: number | null;
	/** Whether this Part has been used in any Work Orders. FIFO/LIFO accounts only. */
	has_been_used_in_work_orders?: boolean | null;
	/** Alias of `part_location_name`. */
	name?: string | null;
	/** The name of the Part Location for this Part. */
	part_location_name?: string | null;
	/** The ID of the Part Location for this Part. */
	part_location_id?: number | null;
	/** How many of these Parts are currently allocated to `Work Orders`. */
	quantity_allocated_to_work_orders?: number | null;
	/** How many of this Part are currently on order, if any. */
	quantity_on_order?: number | null;
	/** The lower-threshold quantity at which this Part should be reordered. */
	reorder_point?: number | null;
	/** Whether this Part will be reordered at the reorder point. */
	reorder_point_enabled?: boolean | null;
	/** The row in which the Part is located. */
	row?: string | null;
	/** Indicates whether inventory is tracked for this Part at this location. */
	track_inventory?: boolean | null;
	available_quantity_updated_at?: string | null;
	/** The date and time at which the `Part Location` was archived, if applicable. */
	part_location_archived_at?: string | null;
};

/** The details of a Part at a specific Part Location, including associated Part and Part Location objects. */
export type FleetioPartLocationDetailWithPartAndLocation = FleetioRecord & {
	account_id?: number | null;
	active?: boolean | null;
	aisle?: string | null;
	available_quantity?: number | null;
	available_quantity_updated_at?: string | null;
	average_unit_cost_cents?: number | null;
	bin?: string | null;
	last_printed_at?: string | null;
	max_quantity?: number | null;
	part_archived_at?: string | null;
	part_id?: number | null;
	part_location_archived_at?: string | null;
	part_location_id?: number | null;
	quantity_allocated_to_work_orders?: number | null;
	quantity_on_hand?: number | null;
	quantity_on_order?: number | null;
	quantity_requested?: number | null;
	reorder_point?: number | null;
	reorder_point_enabled?: boolean | null;
	reorder_point_lead_time_days?: number | null;
	reorder_quantity?: number | null;
	reorder_quantity_lead_time_days?: number | null;
	row?: string | null;
	total_inventory_value_cents?: number | null;
	track_inventory?: boolean | null;
	watchers_count?: number | null;
	part?: FleetioPartMiniWithDefaultImageUrls | null;
	part_location?: FleetioPartLocation | null;
};

/** The parts markup amount. Note that this is a readonly value that will default to `0.0` for non-premium plans */
export type FleetioPartMarkup = number;

/** The parts markup percentage amount. This field should be present when `parts_markup_type` is set to `percentage`. Note that this is a readonly value that will default to `0.0` for non-premium plans */
export type FleetioPartMarkupPercentage = number;

/** The type of parts markup applied to the record Note that this is a readonly value that will default to `percentage` for non-premium plans */
export type FleetioPartMarkupType = string;

/** A Part */
export type FleetioPartMini = {
	id?: number | null;
	/** A description of this Part. */
	description?: string | null;
	/** The part number from this Part's manufacturer. */
	manufacturer_part_number?: string | null;
	/** The id of the `MeasurementUnit` associated with this Part. */
	measurement_unit_id?: number | null;
	/** The part number being used for this Part within Fleetio. */
	number?: string | null;
	/** The id of the `PartCategory` associated with this Part. */
	part_category_id?: number | null;
	/** The id of the `PartManufacturer` associated with this Part. */
	part_manufacturer_id?: number | null;
	/** The Universal Product Code for this Part. */
	upc?: string | null;
	/** The average unit cost in cents for this Part. FIFO/LIFO accounts only. */
	average_unit_cost_cents?: number | null;
	/** The unit cost in cents for this Part. */
	unit_cost_cents?: number | null;
	/** The date and time at which this Part was archived. */
	archived_at?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
};

/** A Part with default image URLs. */
export type FleetioPartMiniWithDefaultImageUrls = FleetioPartMini & {
	/** A large URL for the default image attached to this Part. */
	default_image_url?: string | null;
	/** A medium URL for the default image attached to this Part. */
	default_image_url_medium?: string | null;
	/** A small URL for the default image attached to this Part. */
	default_image_url_small?: string | null;
	/** A full-size URL for the default image attached to this Part. */
	default_image_url_large?: string | null;
};

/** A Part */
export type FleetioPartSummary = {
	/** The date and time at which this record was created. */
	created_at?: string | null;
	/** The number of images associated with this Part. */
	images_count?: number | null;
	/** The number of documents associated with this Part. */
	documents_count?: number | null;
	/** The number of comments associated with this Part. */
	comments_count?: number | null;
	id?: number | null;
	/** A description of this Part. */
	description?: string | null;
	/** The part number from this Part's manufacturer. */
	manufacturer_part_number?: string | null;
	/** The id of the Measurement Unit associated with this Part. */
	measurement_unit_id?: number | null;
	/** The part number being used for this Part within Fleetio. */
	number?: string | null;
	/** The id of the Part Category associated with this Part. */
	part_category_id?: number | null;
	/** The id of the Part Manufacturer associated with this Part. */
	part_manufacturer_id?: number | null;
	/** The Universal Product Code for this Part. */
	upc?: string | null;
	/** The unit cost in cents for this Part. */
	unit_cost_cents?: number | null;
	/** The average unit cost in cents for this Part. FIFO/LIFO accounts only. */
	average_unit_cost_cents?: string | null;
	default_image_url?: string | null;
	/** The date and time at which this Part was archived. */
	archived_at?: string | null;
	attachment_permissions?: FleetioAttachmentPermissions | null;
	custom_fields?: FleetioCustomFields | null;
	part_manufacturer?: {
		id?: number | null;
		/** The name of the Part Manufacturer. */
		name?: string | null;
		description?: string | null;
		/** The date and time at which this Part Manufacturer was created. */
		created_at?: string | null;
		/** The date and time at which this Part Manufacturer was last updated. */
		updated_at?: string | null;
	} | null;
	part_category?: FleetioPartCategory | null;
	/** The cross-reference group this Part belongs to, or `null` when it belongs to none. Two Parts sharing a value are compatible with each other, so a list can be read for which Parts have compatible Parts without a request per Part. Only present when the cross-references feature is enabled for the… */
	cross_reference_group_id?: number | null;
};

/** A Part */
export type FleetioPartCreated = FleetioRecord & {
	account_id?: FleetioId | null;
	/** A description of this Part. */
	description?: string | null;
	/** The part number from this Part's manufaturer. */
	manufacturer_part_number?: string | null;
	measurement_unit_id?: FleetioNullableId | null;
	/** A unique number for this Part. Does not have to be the same as the manufacturer's number. */
	number?: string | null;
	part_category_id?: FleetioNullableId | null;
	part_manufacturer_id?: FleetioNullableId | null;
	/** The Universal Product Code for this Part. */
	upc?: string | null;
	custom_fields?: FleetioCustomFields | null;
	/** The unit cost for this Part in cents. */
	unit_cost_cents?: number | null;
	/** The average unit cost for this Part in cents. */
	average_unit_cost_cents?: number | null;
	/** The number of images attached to this Part. */
	images_count?: number | null;
	/** The number of documents attached to this Part. */
	documents_count?: number | null;
	/** The number of `Comments` attached to this Part. */
	comments_count?: number | null;
	/** The date and time at which this Part was archived. */
	archived_at?: string | null;
	measurement_unit?: FleetioMeasurementUnit | null;
	/** Indicates whether this Part has any active [Inventory Sets](/docs/api/v-3-part-location-detail-inventory-sets-index). */
	has_active_inventory_sets?: boolean | null;
};

/** A summary representation of a Payment Profile. */
export type FleetioPaymentProfileSummary = {
	id?: number | null;
	name?: string | null;
	status?: string | null;
	primary_for_account?: boolean | null;
} | null;

/** A Place */
export type FleetioPlace = {
	id?: number | null;
	/** The date and time at which this record was created. */
	created_at?: string | null;
	/** The date and time at which this record was most recently updated. */
	updated_at?: string | null;
	/** A name for this Place. */
	name?: string | null;
	/** This Place's address. */
	address?: string | null;
	/** A description of this Place. */
	description?: string | null;
	/** The number of times this Place has been visited. */
	place_visits_count?: number | null;
	/** The radius around this Place's coordinates within which we consider this Place to have been visited. */
	radius_in_meters?: number | null;
	/** This Place's latitude. */
	latitude?: number | null;
	/** This Place's longitude. */
	longitude?: number | null;
	/** The latitude/longitude points that make up this Place's polygon geofence, when one is set. Null when the Place uses a circular geofence. */
	polygon_coordinates?: Array<{
		lat?: number | null;
		lng?: number | null;
	}> | null;
};

/** A Place */
export type FleetioPlaceCreated = FleetioRecord & {
	account_id?: FleetioId | null;
	/** A name for this Place. */
	name?: string | null;
	/** This Place's address. */
	address?: string | null;
	address_components?: Record<string, FleetioJsonValue> | null;
	/** A description of this Place. */
	description?: string | null;
	/** The number of times this Place has been visited. */
	place_visits_count?: number | null;
	/** The radius around this Place's coordinates within which we consider this Place to have been visited. */
	radius_in_meters?: number | null;
	/** This Place's latitude. */
	latitude?: number | null;
	/** This Place's longitude. */
	longitude?: number | null;
	/** Whether this Place is part of [Sample Data](https://help.fleetio.com/s/article/Sample-Data). */
	is_sample?: boolean | null;
	/** The location of this Place. */
	location?: string | null;
};

/** A set of Purchase Details belonging to a Vehicle */
export type FleetioPurchaseDetail = FleetioRecord & {
	/** Any additional information about the purchase. */
	comment?: string | null;
	/** The date of the purchase. */
	date?: string | null;
	/** The meter value at the time of purchase. */
	meter_entry_value?: number | null;
	meter_entry?: FleetioVehicleMeterEntry | null;
	vehicle_id?: FleetioNullableId | null;
	/** The name of the `Vehicle`. */
	vehicle_name?: string | null;
	vendor_id?: FleetioNullableId | null;
	/** The name of the `Vendor`. */
	vendor_name?: string | null;
	/** The expiration date of the warranty, if applicable. */
	warranty_expiration_date?: string | null;
	/** The meter value at which the warranty would expire, if applicable. */
	warranty_expiration_meter_value?: number | null;
	/** The price of the `Vehicle`. */
	price?: number | null;
	custom_fields?: FleetioCustomFields | null;
};

/** A set of Purchase Details belonging to a Vehicle */
export type FleetioPurchaseDetailSummary = {
	id?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
	/** Any additional information about the purchase. */
	comment?: string | null;
	/** The date of the purchase. */
	date?: string | null;
	/** The meter value at the time of purchase. */
	meter_entry_value?: number | null;
	vehicle_id?: number | null;
	vendor_id?: number | null;
	/** The expiration date of the warranty, if applicable. */
	warranty_expiration_date?: string | null;
	/** The meter value at which the warranty would expire, if applicable. */
	warranty_expiration_meter_value?: number | null;
	/** The price of the `Vehicle`. */
	price_cents?: number | null;
	meter_entry?: FleetioVehicleMeterEntry | null;
	vendor?: FleetioVendorMini | null;
	vehicle?: FleetioVehicleMini | null;
	custom_fields?: FleetioCustomFields | null;
};

/** A Purchase Order */
export type FleetioPurchaseOrder = FleetioRecord & {
	number?: FleetioPurchaseOrderNumber | null;
	/** Open text field for Purchase Order description. */
	description?: string | null;
	label_list?: FleetioLabelList | null;
	labels?: FleetioLabels | null;
	state?: FleetioPurchaseOrderState | null;
	/** The name of this Purchase Order's status, as configured on the Account. Accounts can rename statuses, so this may differ from `state`. */
	status_name?: string | null;
	/** The color of this Purchase Order's status, as configured on the Account. */
	status_color?: string | null;
	/** The name of the [Contact](/docs/api/contacts) associated with the User who created this Purchase Order. */
	created_by?: string | null;
	/** The full name of the Contact that rejected the Purchase Order, if applicable. */
	rejected_by?: string | null;
	/** The date and time at which this Purchase Order was submitted for approval. */
	submitted_for_approval_at?: string | null;
	/** The name of the [Contact](/docs/api/contacts) associated with the `User` who submitted this Purchase Order for approval. */
	submitted_for_approval_by?: string | null;
	/** The date and time at which this Purchase Order was rejected. */
	rejected_at?: string | null;
	/** The date and time at which this Purchase Order was approved. */
	approved_at?: string | null;
	/** The name of the [Contact](/docs/api/contacts) associated with the User who approved this Purchase Order. */
	approved_by?: string | null;
	/** The date and time at which this Purchase Order was purchased. */
	purchased_at?: string | null;
	/** The name of the [Contact](/docs/api/contacts) associated with the User who purchased this Purchase Order. */
	purchased_by?: string | null;
	/** The date and time at which this Purchase Order was partially received. */
	received_partial_at?: string | null;
	/** The name of the [Contact](/docs/api/contacts) associated with the User who received this Purchase Order. */
	received_partial_by?: string | null;
	/** The date and time at which this Purchase Order was fully received. */
	received_full_at?: string | null;
	/** The name of the [Contact](/docs/api/contacts) associated with the User who received this Purchase Order. */
	received_full_by?: string | null;
	/** The date and time at which this Purchase Order was closed. */
	closed_at?: string | null;
	/** The name of the [Contact](/docs/api/contacts) associated with the User who closed this Purchase Order. */
	closed_by?: string | null;
	custom_fields?: FleetioCustomFields | null;
	/** The ID of the `Part Location` associated with this Purchase Order. Optional in the `draft` state. */
	part_location_id?: number | null;
	/** The ID of the [Vendor](/docs/api/vendors) associated with this Purchase Order. */
	vendor_id?: number | null;
	/** The name of the `Part Location` associated with this Purchase Order. */
	part_location_name?: string | null;
	/** The name of the `Vendor` associated with this Purchase Order. */
	vendor_name?: string | null;
	purchase_order_line_items?: Array<FleetioPurchaseOrderLineItem> | null;
	/** The number of documents attached to this Purchase Order. */
	documents_count?: number | null;
	/** The number of `Comments` on this Purchase Order. */
	comments_count?: number | null;
	/** The shipping cost of this purchase. */
	shipping?: number | null;
	/** The discount amount applied to this purchase. */
	discount?: number | null;
	/** The discount type applied to this purchase. */
	discount_type?: string | null;
	/** The discount percentage applied to this purchase. */
	discount_percentage?: number | null;
	/** The primary tax amount on this purchase */
	tax_1?: number | null;
	/** The primary tax type on this purchase */
	tax_1_type?: string | null;
	/** The secondary tax amount on this purchase. Note that this secondary tax must be configured in your [Account Settings](https://help.fleetio.com/s/article/Account-Settings#tax). */
	tax_2?: number | null;
	/** The subtotal of this purchase. */
	subtotal?: number | null;
	/** The total amount of this Purchase Order, including all line items, discounts, taxes, and shipping. */
	total_amount?: number | null;
} & FleetioDocumentable;

/** A Purchase Order Line Item */
export type FleetioPurchaseOrderLineItem = {
	id?: number | null;
	/** The date and time at which this record was created. */
	created_at?: string | null;
	/** The date and time at which this record was most recently updated. */
	updated_at?: string | null;
	/** The Fleetio ID of the [Part](/docs/api/parts) being purchased. */
	part_id?: number | null;
	/** The quantity of this `Part` to be purchased. */
	quantity?: string | null;
	/** The quantity of this `Part` which was received. */
	total_quantity_received?: string | null;
	/** The number for the `Part` being purchased. */
	part_number?: string | null;
	/** The cost of this `Part` (per unit). */
	unit_cost?: number | null;
	/** The pre-tax subtotal amount. */
	subtotal?: number | null;
};

/** A Purchase Order Line Item */
export type FleetioPurchaseOrderLineItemCreated = FleetioRecord & {
	account_id?: number | null;
	purchase_order_id?: number | null;
	/** The Fleetio ID of the [Part](/docs/api/parts) being purchased. */
	part_id?: number | null;
	/** The quantity of this `Part` to be purchased. */
	quantity?: string | null;
	/** The quantity of this `Part` which was received. */
	total_quantity_received?: string | null;
	/** The cost of this `Part` (per unit). */
	unit_cost?: string | null;
	/** The pre-tax subtotal amount. */
	subtotal_cents?: number | null;
};

/** Must be unique within the scope of your Account. You can either generate your own number or leave it blank and Fleetio will generate one for you. Fleetio will use the next number in the sequence based on your existing Purchase Orders. This becomes the unique identifier, even in endpoints. Id is… */
export type FleetioPurchaseOrderNumber = number;

/** See the [Purchase Order Lifecycle Guide](/docs/guides/inventory/purchase-order-lifecycle) for more information about Purchase Order states and how to transition between them. */
export type FleetioPurchaseOrderState = string | null;

/** A Purchase Order */
export type FleetioPurchaseOrderSummary = {
	id?: number | null;
	/** The Purchase Order Number. */
	number?: number | null;
	/** Open text field for Purchase Order description. */
	description?: string | null;
	state?: FleetioPurchaseOrderState | null;
	/** The name of this Purchase Order's status, as configured on the Account. Accounts can rename statuses, so this may differ from `state`. */
	status_name?: string | null;
	/** The color of this Purchase Order's status, as configured on the Account. */
	status_color?: string | null;
	documents_count?: number | null;
	comments_count?: number | null;
	watchers_count?: number | null;
	/** The discount type applied to this purchase. */
	discount_type?: string | null;
	/** The primary tax type on this purchase */
	tax_1_type?: string | null;
	/** The secondary tax type on this purchase */
	tax_2_type?: string | null;
	/** The date and time at which this Purchase Order was submitted for approval. */
	submitted_for_approval_at?: string | null;
	/** The date and time at which this Purchase Order was rejected. */
	rejected_at?: string | null;
	/** The date and time at which this Purchase Order was approved. */
	approved_at?: string | null;
	/** The date and time at which this Purchase Order was purchased. */
	purchased_at?: string | null;
	/** The date and time at which this Purchase Order was partially received. */
	received_partial_at?: string | null;
	/** The date and time at which this Purchase Order was fully received. */
	received_full_at?: string | null;
	/** The date and time at which this Purchase Order was closed. */
	closed_at?: string | null;
	/** The date and time at which this Purchase Order was created. */
	created_at?: string | null;
	/** The date and time at which this Purchase Order was last updated. */
	updated_at?: string | null;
	/** The amount fo the discount on this Purchase Order in cents. */
	discount_cents?: number | null;
	/** The amount of the primary tax on this Purchase Order in cents. */
	tax_1_cents?: number | null;
	/** The percentage for the primary tax. */
	tax_1_percentage?: string | null;
	/** The amount of the secondary tax on this Purchase Order in cents. */
	tax_2_cents?: number | null;
	/** The percentage for the secondary tax. */
	tax_2_percentage?: string | null;
	/** The subtotal for this Purchase Order in cents. */
	subtotal_cents?: number | null;
	/** The shipping amount for this Purchase Order in cents. */
	shipping_cents?: number | null;
	/** The total amount for this Purchase Order in cents. */
	total_amount_cents?: number | null;
	/** The ID of the `Vendor` for this Purchase Order. */
	vendor_id?: number | null;
	/** The ID of the `User` who has approved this Purchase Order. */
	approved_by_id?: number | null;
	/** The ID of the `User` who created this Purchase Order. */
	created_by_id?: number | null;
	/** The ID of the `User` who has closed this Purchase Order. */
	closed_by_id?: number | null;
	/** The ID of the `User` who has purchased this Purchase Order. */
	purchased_by_id?: number | null;
	/** The ID of the `User` who has rejected this Purchase Order. */
	rejected_by_id?: number | null;
	/** The ID of the `User` who has partially received this Purchase Order. */
	received_partial_by_id?: number | null;
	/** The ID of the `User` who has received this Purchase Order in full. */
	received_full_by_id?: number | null;
	/** The ID of the `User` who has submitted this Purchase Order for approval. */
	submitted_for_approval_by_id?: number | null;
	/** The ID of the `PurchaseOrderStatus` associated with this Purchase Order. */
	purchase_order_status_id?: number | null;
	/** The ID of the `PartLocation` associated with this Purchase Order. */
	part_location_id?: number | null;
	custom_fields?: FleetioCustomFields | null;
	labels?: FleetioLabels | null;
	vendor?: FleetioVendorMini | null;
};

/** A Purchase Order */
export type FleetioPurchaseOrderCreated = FleetioRecord &
	FleetioDiscountableParameters &
	FleetioTaxableParameters &
	FleetioShippableParameters & {
		account_id?: FleetioId | null;
		number?: FleetioPurchaseOrderNumber | null;
		/** Open text field for Purchase Order description. */
		description?: string | null;
		label_list?: FleetioLabelList | null;
		/** The date and time at which this Purchase Order was submitted for approval. */
		submitted_for_approval_at?: string | null;
		/** The date and time at which this Purchase Order was rejected. */
		rejected_at?: string | null;
		/** The date and time at which this Purchase Order was approved. */
		approved_at?: string | null;
		/** The date and time at which this Purchase Order was purchased. */
		purchased_at?: string | null;
		/** The date and time at which this Purchase Order was partially received. */
		received_partial_at?: string | null;
		/** The date and time at which this Purchase Order was fully received. */
		received_full_at?: string | null;
		/** The date and time at which this Purchase Order was closed. */
		closed_at?: string | null;
		state?: FleetioPurchaseOrderState | null;
		custom_fields?: FleetioCustomFields | null;
		/** The ID of the `Part Location` associated with this Purchase Order. Optional in the `draft` state. */
		part_location_id?: number | null;
		/** The ID of the [Vendor](/docs/api/vendors) associated with this Purchase Order. */
		vendor_id?: number | null;
		purchase_order_status_id?: FleetioNullableId | null;
		/** The ID of the [Vendor](/docs/api/vendors) associated with the User who created this Purchase Order. */
		created_by_id?: number | null;
		/** The ID of the [Vendor](/docs/api/vendors) associated with the User who closed this Purchase Order. */
		rejected_by_id?: number | null;
		/** The ID of the [Vendor](/docs/api/vendors) associated with the User who submitted this Purchase Order for approval. */
		submitted_for_approval_by_id?: number | null;
		/** The ID of the [Vendor](/docs/api/vendors) associated with the User who approved this Purchase Order. */
		approved_by_id?: number | null;
		/** The ID of the [Vendor](/docs/api/vendors) associated with the User who purchased this Purchase Order. */
		purchased_by_id?: number | null;
		/** The ID of the [Vendor](/docs/api/vendors) associated with the User who partially received this Purchase Order. */
		received_partial_by_id?: number | null;
		/** The ID of the [Vendor](/docs/api/vendors) associated with the User who fully received this Purchase Order. */
		received_full_by_id?: number | null;
		/** The ID of the [Vendor](/docs/api/vendors) associated with the User who closed this Purchase Order. */
		closed_by_id?: number | null;
		/** The number of documents attached to this Purchase Order. */
		documents_count?: number | null;
		/** The number of `Comments` on this Purchase Order. */
		comments_count?: number | null;
		discount_type?: FleetioDiscountType | null;
		/** The discount percentage. This field should be present when `discount_type` is set to `percentage`. */
		discount_percentage?: number | null;
		/** The discount amount in cents. */
		discount_cents?: number | null;
		/** The subtotal amount in cents. */
		subtotal_cents?: number | null;
		/** The total amount in cents. */
		total_amount_cents?: number | null;
		/** The count of watchers associated with the record. */
		watchers_count?: number | null;
		/** Options related to watching the record. */
		watchable_options?: Record<string, FleetioJsonValue> | null;
		/** Indicates if a bulk watch record is created. */
		bulk_watch_record?: boolean | null;
		/** Indicates if automatic watchers callbacks are skipped. */
		skip_automatic_watchers_callbacks?: boolean | null;
	};

export type FleetioRecord = {
	id?: FleetioId | null;
	created_at?: FleetioCreatedAt | null;
	updated_at?: FleetioUpdatedAt | null;
} | null;

/** A Record Set. The access fields depend on the Record Set's `type`, and the fields for other types are omitted: `read_vehicles_access` and `update_vehicles_access` for Vehicles, `read_contacts_access` and `update_contacts_access` for Contacts, `read_equipments_access` and… */
export type FleetioRecordSet = {
	id?: FleetioId | null;
	/** The name of the Record Set. */
	name?: string | null;
	/** The description of the Record Set, if one is set. */
	description?: string | null;
	/** Whether this is the Record Set of its type that new Users are given by default. */
	default?: boolean | null;
	/** The kind of records this Record Set controls access to. */
	type?: string | null;
	/** Whether this is one of the Record Sets Fleetio provides. Standard Record Sets cannot be changed. */
	standard?: boolean | null;
	created_at?: FleetioCreatedAt | null;
	updated_at?: FleetioUpdatedAt | null;
	/** The conditions under which a User with this Record Set can see records, one sentence per condition, for example `Vehicles assigned to this user`. Empty when access is not limited by conditions. `null` for Inspection Forms and Parts Record Sets. */
	read_permissions?: Array<string> | null;
	/** The conditions under which a User with this Record Set can update records, in the same form as `read_permissions`. `null` for Inspection Forms and Parts Record Sets. */
	update_permissions?: Array<string> | null;
	read_vehicles_access?: FleetioRecordSetAccessLevel | null;
	update_vehicles_access?: FleetioRecordSetAccessLevel | null;
	read_contacts_access?: FleetioRecordSetAccessLevel | null;
	update_contacts_access?: FleetioRecordSetAccessLevel | null;
	read_equipments_access?: FleetioRecordSetAccessLevel | null;
	update_equipments_access?: FleetioRecordSetAccessLevel | null;
	/** The titles of the Inspection Forms this Record Set is limited to. Empty when it is not limited to specific Inspection Forms. */
	inspection_forms_access?: Array<string> | null;
	/** The names of the Part Locations this Record Set is limited to. Empty when it is not limited to specific Part Locations. */
	parts_access?: Array<string> | null;
};

/** How much access the Record Set grants. `all` grants access to every record, `some` only to the records matching its permission conditions, and `none` to no records. */
export type FleetioRecordSetAccessLevel = string;

export type FleetioRenewalRemindable = FleetioRenewalRemindableParameters & {
	/** Indicates whether or not this Renewal Reminder is overdue. */
	overdue?: boolean | null;
	/** Indicates whether or not this Renewal Reminder is due soon. */
	due_soon?: boolean | null;
};

export type FleetioRenewalRemindableParameters = {
	/** Whether or not this Renewal Reminder is active. */
	active?: boolean | null;
	/** The date and time at which this Renewal Reminder is next due. */
	next_due_at?: string | null;
	/** The date and time at which this Renewal Reminder was last sent. */
	last_sent_at?: string | null;
	/** The date and time at which this Renewal Reminder will next be marked as "Due Soon". */
	due_soon_at?: string | null;
	/** The amount of time before a Renewal is due where it will be marked as as "Due Soon". */
	due_soon_time_threshold_interval?: number | null;
	due_soon_time_threshold_frequency?: FleetioFrequency | null;
};

/** A full representation of a Repair Order Notification Policy. In the Fleetio UI, the overall configuration may be labeled as a "subscription". In this API, this schema represents the top-level policy configuration. Nested `subscriptions` are recipient-level records. Each one represents one… */
export type FleetioRepairOrderNotificationPolicy = {
	id?: number | null;
	name?: string | null;
	payment_profile_id?: number | null;
	all_vehicles?: boolean | null;
	/** Notification frequency in minutes. A null value indicates the policy is using the default notification schedule. */
	notification_frequency_in_minutes?: number | null;
	groups?: Array<{
		id?: number | null;
		name?: string | null;
		ancestry?: string | null;
		ancestry_names?: string | null;
	}> | null;
	/** Recipient-level notification records for this policy. Each item represents one subscribed recipient and that recipient's notification settings. */
	subscriptions?: Array<{
		id?: number | null;
		contact_id?: number | null;
		user_id?: number | null;
		email?: boolean | null;
		text_message?: boolean | null;
		text_message_phone_type?: string | null;
		text_message_opted_out?: boolean | null;
		user?: {
			id?: number | null;
			email?: string | null;
			full_name?: string | null;
		} | null;
	}> | null;
} | null;

/** A lightweight list representation of a Repair Order Notification Policy. In the Fleetio UI, the top-level configuration may be labeled as a "subscription". In this API, the top-level resource is a Repair Order Notification Policy. Use the show endpoint for full group and recipient details. */
export type FleetioRepairOrderNotificationPolicySummary = {
	id?: number | null;
	name?: string | null;
	all_vehicles?: boolean | null;
	/** Notification frequency in minutes. A null value indicates the policy is using the default notification schedule. */
	notification_frequency_in_minutes?: number | null;
	groups_count?: number | null;
	users_count?: number | null;
} | null;

/** A Role */
export type FleetioRole = {
	id?: number | null;
	/** The date and time at which this record was created. */
	created_at?: string | null;
	/** The date and time at which this record was most recently updated. */
	updated_at?: string | null;
	/** The name of this Role. */
	name?: string | null;
	/** The description of this Role. */
	description?: string | null;
	/** Whether this Role is applied as the default Role for new `Users`. */
	default?: boolean | null;
	/** Indicates whether this role is a standard Fleetio role, or created by a user. */
	type?: string | null;
	module_access?: FleetioRoleModuleAccess | null;
	module_permissions?: FleetioRoleModulePermissions | null;
};

export type FleetioRoleModuleAccess = {
	contact_renewal_reminders_access?: FleetioRoleModuleAccessLevel | null;
	contacts_access?: FleetioRoleModuleAccessLevel | null;
	dashboards_access?: FleetioRoleModuleAccessLevel | null;
	documents_access?: FleetioRoleModuleAccessLevel | null;
	equipments_access?: FleetioRoleModuleAccessLevel | null;
	expense_entries_access?: FleetioRoleModuleAccessLevel | null;
	faults_access?: FleetioRoleModuleAccessLevel | null;
	fuel_entries_access?: FleetioRoleModuleAccessLevel | null;
	inspections_access?: FleetioRoleModuleAccessLevel | null;
	integrations_access?: FleetioRoleModuleAccessLevel | null;
	issues_access?: FleetioRoleModuleAccessLevel | null;
	location_entries_access?: FleetioRoleModuleAccessLevel | null;
	meter_entries_access?: FleetioRoleModuleAccessLevel | null;
	msi_access?: FleetioRoleModuleAccessLevel | null;
	parts_inventory_access?: FleetioRoleModuleAccessLevel | null;
	places_access?: FleetioRoleModuleAccessLevel | null;
	purchase_orders_access?: FleetioRoleModuleAccessLevel | null;
	recalls_access?: FleetioRoleModuleAccessLevel | null;
	reports_access?: FleetioRoleModuleAccessLevel | null;
	service_entries_access?: FleetioRoleModuleAccessLevel | null;
	service_programs_access?: FleetioRoleModuleAccessLevel | null;
	service_reminders_access?: FleetioRoleModuleAccessLevel | null;
	service_task_management_access?: FleetioRoleModuleAccessLevel | null;
	vehicle_renewal_reminders_access?: FleetioRoleModuleAccessLevel | null;
	vehicles_access?: FleetioRoleModuleAccessLevel | null;
	vendors_access?: FleetioRoleModuleAccessLevel | null;
	work_orders_access?: FleetioRoleModuleAccessLevel | null;
};

export type FleetioRoleModuleAccessLevel = string;

export type FleetioRoleModulePermissions = {
	vehicles_create?: boolean | null;
	vehicles_edit?: boolean | null;
	vehicles_archive_delete?: boolean | null;
	vehicles_update_status?: boolean | null;
	vehicles_manage_vehicle_assignment?: boolean | null;
	vehicles_view_details?: boolean | null;
	vehicles_view_financial_info?: boolean | null;
	vehicles_view_custom_fields?: boolean | null;
	vehicles_view_documents?: boolean | null;
	vehicles_manage_documents?: boolean | null;
	vehicles_manage_photos?: boolean | null;
	vehicles_export_data?: boolean | null;
	equipments_create?: boolean | null;
	equipments_view_details?: boolean | null;
	equipments_view_financial_info?: boolean | null;
	equipments_view_custom_fields?: boolean | null;
	equipments_export_data?: boolean | null;
	equipments_view_documents?: boolean | null;
	equipments_manage_documents?: boolean | null;
	equipments_manage_photos?: boolean | null;
	equipments_archive_delete?: boolean | null;
	equipments_edit?: boolean | null;
	equipments_update_status?: boolean | null;
	equipments_manage_assignments?: boolean | null;
	meter_entries_create?: boolean | null;
	meter_entries_view?: boolean | null;
	meter_entries_export_data?: boolean | null;
	meter_entries_edit?: boolean | null;
	meter_entries_delete?: boolean | null;
	fuel_entries_create?: boolean | null;
	fuel_entries_view?: boolean | null;
	fuel_entries_export_data?: boolean | null;
	fuel_entries_edit?: boolean | null;
	fuel_entries_delete?: boolean | null;
	issues_create?: boolean | null;
	issues_view_open?: boolean | null;
	issues_view_resolved_or_closed?: boolean | null;
	issues_export_data?: boolean | null;
	issues_edit?: boolean | null;
	issues_delete?: boolean | null;
	issues_view_documents?: boolean | null;
	issues_manage_documents?: boolean | null;
	faults_view?: boolean | null;
	faults_export_data?: boolean | null;
	faults_ignore_codes?: boolean | null;
	recalls_view?: boolean | null;
	recalls_export_data?: boolean | null;
	recalls_ignore?: boolean | null;
	service_tasks_create?: boolean | null;
	service_tasks_edit?: boolean | null;
	service_tasks_archive_delete?: boolean | null;
	service_entries_create?: boolean | null;
	service_entries_view?: boolean | null;
	service_entries_view_update_cost_information?: boolean | null;
	service_entries_export_data?: boolean | null;
	service_entries_edit?: boolean | null;
	service_entries_delete?: boolean | null;
	service_entries_view_documents?: boolean | null;
	service_entries_manage_documents?: boolean | null;
	work_orders_create?: boolean | null;
	work_orders_view_incomplete?: boolean | null;
	work_orders_view_completed?: boolean | null;
	work_orders_view_update_cost_information?: boolean | null;
	work_orders_export_data?: boolean | null;
	work_orders_edit?: boolean | null;
	work_orders_edit_number?: boolean | null;
	work_orders_manage_labor_time_entries?: boolean | null;
	work_orders_delete?: boolean | null;
	work_orders_view_documents?: boolean | null;
	work_orders_manage_documents?: boolean | null;
	inspections_manage_inspection_forms?: boolean | null;
	inspections_manage_schedules?: boolean | null;
	inspections_submit_inspections?: boolean | null;
	inspections_view_submissions?: boolean | null;
	inspections_export_data?: boolean | null;
	inspections_edit_submissions?: boolean | null;
	inspections_delete_submissions?: boolean | null;
	msi_manage_payment_profile?: boolean | null;
	msi_manage_ro_notifications?: boolean | null;
	msi_view_account_details?: boolean | null;
	msi_view_account_summary?: boolean | null;
	msi_view_repair_order_notifications?: boolean | null;
	msi_view_statements?: boolean | null;
	msi_view_transactions?: boolean | null;
	service_reminders_create?: boolean | null;
	service_reminders_view?: boolean | null;
	service_reminders_export_data?: boolean | null;
	service_reminders_edit?: boolean | null;
	service_reminders_delete?: boolean | null;
	service_programs_create_update?: boolean | null;
	service_programs_view?: boolean | null;
	vehicle_renewal_reminders_create?: boolean | null;
	vehicle_renewal_reminders_view?: boolean | null;
	vehicle_renewal_reminders_export_data?: boolean | null;
	vehicle_renewal_reminders_edit?: boolean | null;
	vehicle_renewal_reminders_delete?: boolean | null;
	contacts_create?: boolean | null;
	contacts_edit?: boolean | null;
	contacts_view_basic_info?: boolean | null;
	contacts_view_contact_and_personal_info?: boolean | null;
	contacts_view_custom_fields?: boolean | null;
	contacts_export_data?: boolean | null;
	contacts_archive_delete?: boolean | null;
	contacts_view_documents?: boolean | null;
	contacts_manage_documents?: boolean | null;
	contacts_manage_photos?: boolean | null;
	contact_renewal_reminders_create?: boolean | null;
	contact_renewal_reminders_view?: boolean | null;
	contact_renewal_reminders_export_data?: boolean | null;
	contact_renewal_reminders_edit?: boolean | null;
	contact_renewal_reminders_delete?: boolean | null;
	vendors_create?: boolean | null;
	vendors_view?: boolean | null;
	vendors_export_data?: boolean | null;
	vendors_edit?: boolean | null;
	vendors_delete?: boolean | null;
	vendors_view_documents?: boolean | null;
	vendors_manage_documents?: boolean | null;
	vendors_manage_photos?: boolean | null;
	parts_inventory_create_parts?: boolean | null;
	parts_inventory_edit_parts?: boolean | null;
	parts_inventory_update_inventory_quantities?: boolean | null;
	parts_inventory_view_part_details?: boolean | null;
	parts_inventory_view_part_activity?: boolean | null;
	parts_inventory_export_data?: boolean | null;
	parts_inventory_archive_delete_parts?: boolean | null;
	parts_inventory_view_documents?: boolean | null;
	parts_inventory_manage_documents?: boolean | null;
	purchase_orders_create_update?: boolean | null;
	purchase_orders_delete?: boolean | null;
	purchase_orders_view?: boolean | null;
	purchase_orders_export_data?: boolean | null;
	purchase_orders_receive?: boolean | null;
	purchase_orders_approve?: boolean | null;
	reports_vehicles?: boolean | null;
	reports_contacts?: boolean | null;
	reports_parts?: boolean | null;
	reports_view_external_reports?: boolean | null;
	reports_shared?: boolean | null;
	places_create?: boolean | null;
	places_view?: boolean | null;
	places_export_data?: boolean | null;
	places_edit?: boolean | null;
	places_delete?: boolean | null;
	location_entries_create?: boolean | null;
	location_entries_view?: boolean | null;
	location_entries_edit?: boolean | null;
	location_entries_delete?: boolean | null;
	expense_entries_create?: boolean | null;
	expense_entries_view?: boolean | null;
	expense_entries_export_data?: boolean | null;
	expense_entries_edit?: boolean | null;
	expense_entries_delete?: boolean | null;
	dashboards_manage?: boolean | null;
	dashboards_share?: boolean | null;
	documents_view_global_documents?: boolean | null;
	documents_manage_global_documents?: boolean | null;
	gps_manage_devices?: boolean | null;
};

/** A Service Entry */
export type FleetioServiceEntry =
	| {
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Indicates whether or not to include labor subtotals in tax calculations. */
			tax_free_labor?: boolean | null;
			/** The date and time at which the Service Entry was completed. */
			completed_at?: string | null;
			/** A reference number for this Service Entry. */
			reference?: string | null;
			/** The date and time at which the Service Entry was started. */
			started_at?: string | null;
			/** The status of this Service Entry. */
			status?: string | null;
			custom_fields?: FleetioCustomFields | null;
			/** General notes for this Service Entry. */
			general_notes?: string | null;
			vehicle_id?: FleetioId | null;
			/** The name of the `Vehicle` associated with this Service Entry. */
			vehicle_name?: string | null;
			vendor_id?: FleetioNullableId | null;
			/** The name of the `Vendor` associated with this Service Entry. */
			vendor_name?: string | null;
			work_order_id?: FleetioNullableId | null;
			attachment_permissions?: FleetioAttachmentPermissions | null;
			/** Indicates whether or not this Service Entry is a sample. Sample Service Entries are not included in reports. */
			is_sample?: boolean | null;
			/** The number of the `Work Order` this Service Entry is associated with. */
			work_order_number?: number | null;
			/** The date of this Service Entry. Formatted according to ISO-8601 in User's local time. */
			date?: string | null;
			service_entry_line_items?: Array<FleetioServiceEntryLineItem> | null;
			service_tasks?: Array<FleetioServiceTask> | null;
			issues?: Array<FleetioIssue> | null;
			meter_entry?: FleetioVehicleMeterEntry | null;
			secondary_meter_entry?: FleetioVehicleMeterEntry | null;
			/** The Vehicle Maintenance Reporting Standards (VMRS) Repair Priority Class for this Service Entry. */
			vmrs_repair_priority_class?: {
				/** The ID of the VMRS Repair Priority Class. */
				id?: number | null;
				/** The code of the VMRS Repair Priority Class. */
				code?: string | null;
				/** The name of the VMRS Repair Priority Class. */
				name?: string | null;
				/** The color of the VMRS Repair Priority Class. */
				color?: string | null;
			} | null;
			labels?: FleetioLabels | null;
			auto_integrate_ro_id?: FleetioNullableId | null;
			/** The Auto Integrate `Repair Order` link for this Service Entry. */
			auto_integrate_ro_link?: string | null;
			auto_integrate_repair_order_status?: FleetioAutoIntegrateRepairOrderStatus | null;
			/** The color applied to the Auto Integrate `Repair Order` status for this Service Entry. */
			auto_integrate_repair_order_status_color?: string | null;
			/** An MSI Repair Order Invoice (pass expand[]=invoice in query to include in response) */
			invoice?: {
				id?: FleetioId | null;
				/** The date and time when the Invoice was created. */
				created_at?: string | null;
				/** The PO number for the Invoice. */
				po_number?: string | null;
				/** The date and time when the Invoice was last updated. */
				updated_at?: string | null;
			} | null;
			/** The discount amount. */
			discount?: number | null;
			discount_type?: FleetioDiscountType | null;
			/** The discount percentage. This field should be present when `discount_type` is set to `percentage`. */
			discount_percentage?: number | null;
			/** The fees amount. This is the sum of any `ServiceEntryFeeLineItem`s present. */
			fees?: number | null;
			/** The pre-tax subtotal amount. */
			subtotal?: number | null;
			/** The pre-tax subtotal amount for parts. */
			parts_subtotal?: number | null;
			/** The pre-tax subtotal amount for labor. */
			labor_subtotal?: number | null;
			/** The primary tax amount. */
			tax_1?: number | null;
			/** The primary tax percentage. */
			tax_1_percentage?: number | null;
			/** The primary tax type. */
			tax_1_type?: string | null;
			/** The secondary tax amount. */
			tax_2?: number | null;
			/** The secondary tax percentage. */
			tax_2_percentage?: number | null;
			/** The secondary tax type. */
			tax_2_type?: string | null;
			parts_markup_type?: FleetioPartMarkupType | null;
			parts_markup?: FleetioPartMarkup | null;
			parts_markup_percentage?: FleetioPartMarkupPercentage | null;
			labor_markup_type?: FleetioLaborMarkupType | null;
			labor_markup?: FleetioLaborMarkup | null;
			labor_markup_percentage?: FleetioLaborMarkupPercentage | null;
			/** The total amount. */
			total_amount?: number | null;
			/** A list of the comments made on this record. */
			comments?: Array<FleetioComment> | null;
			/** The number of comments made on this record. */
			comments_count?: number | null;
			/** The sum, in seconds, of the duration of all labor line items of the Work Order that created this Service Entry, if applicable. This field is only relevant when the Service Entry is created from a Work Order. */
			labor_time_in_seconds?: number | null;
	  }
	| (null & FleetioCommentable & FleetioDocumentable & FleetioImageable)
	| null;

/** A Service Entry Line Item */
export type FleetioServiceEntryLineItem = {
	id?: number | null;
	/** The date and time at which this record was created. */
	created_at?: string | null;
	/** The date and time at which this record was most recently updated. */
	updated_at?: string | null;
	/** A description of the service performed for this line item. */
	description?: string | null;
	type?: FleetioServiceEntryLineItemType | null;
	/** The id of the `Service Entry` this line item belongs to. */
	service_entry_id?: number | null;
	/** For nested line items. This value denotes the parent `Service Entry Line Item`. */
	service_entry_line_item_id?: number | null;
	/** If this line item is linked to a Service Reminder, this ID will be set. */
	service_reminder_id?: number | null;
	service_task?: FleetioServiceTask | null;
	/** Any `Issues` this line item is linked to. */
	issues?: Array<FleetioIssue> | null;
	/** The total cost of labor for this line item. */
	labor_cost?: number | null;
	/** The total cost of parts for this line item. */
	parts_cost?: number | null;
	/** The pre-tax cost of this line item. */
	subtotal?: number | null;
	vmrs_reason_for_repair?: {
		account_id?: number | null;
		alias?: string | null;
		code?: string | null;
		enabled?: boolean | null;
		id?: number | null;
		name?: string | null;
		repair_type?: string | null;
		standard?: boolean | null;
		standard_name?: string | null;
		type?: string | null;
		vmrs_standard_reason_for_repair?: Record<string, FleetioJsonValue> | null;
	} | null;
	vmrs_system_group?: {
		account_id?: number | null;
		assembly_code?: string | null;
		assembly_name?: string | null;
		code_type?: string | null;
		component_code?: string | null;
		component_name?: string | null;
		enabled?: boolean | null;
		id?: number | null;
		permissions?: {
			destroy?: boolean | null;
		} | null;
		standard?: boolean | null;
		system_code?: string | null;
		system_group?: string | null;
		system_group_code?: string | null;
		system_name?: string | null;
		type?: string | null;
		vmrs_standard_system_assembly_component?: Record<
			string,
			FleetioJsonValue
		> | null;
	} | null;
	vmrs_system?: {
		account_id?: number | null;
		assembly_code?: string | null;
		assembly_name?: string | null;
		code_type?: string | null;
		component_code?: string | null;
		component_name?: string | null;
		enabled?: boolean | null;
		id?: number | null;
		permissions?: {
			destroy?: boolean | null;
		} | null;
		standard?: boolean | null;
		system_code?: string | null;
		system_group?: string | null;
		system_group_code?: string | null;
		system_name?: string | null;
		type?: string | null;
		vmrs_standard_system_assembly_component?: Record<
			string,
			FleetioJsonValue
		> | null;
	} | null;
	vmrs_assembly?: {
		account_id?: number | null;
		assembly_code?: string | null;
		assembly_name?: string | null;
		code_type?: string | null;
		component_code?: string | null;
		component_name?: string | null;
		enabled?: boolean | null;
		id?: number | null;
		permissions?: {
			destroy?: boolean | null;
		} | null;
		standard?: boolean | null;
		system_code?: string | null;
		system_group?: string | null;
		system_group_code?: string | null;
		system_name?: string | null;
		type?: string | null;
		vmrs_standard_system_assembly_component?: Record<
			string,
			FleetioJsonValue
		> | null;
	} | null;
	vmrs_component?: {
		account_id?: number | null;
		assembly_code?: string | null;
		assembly_name?: string | null;
		code_type?: string | null;
		component_code?: string | null;
		component_name?: string | null;
		enabled?: boolean | null;
		id?: number | null;
		permissions?: {
			destroy?: boolean | null;
		} | null;
		standard?: boolean | null;
		system_code?: string | null;
		system_group?: string | null;
		system_group_code?: string | null;
		system_name?: string | null;
		type?: string | null;
		vmrs_standard_system_assembly_component?: Record<
			string,
			FleetioJsonValue
		> | null;
	} | null;
};

/** Denotes the type of the ServiceEntryLineItem */
export type FleetioServiceEntryLineItemType = string;

/** A Service Entry Line Item */
export type FleetioServiceEntryLineItemV2 = FleetioRecord & {
	/** A description of the service performed for this line item. */
	description?: string | null;
	type?: FleetioServiceEntryLineItemType | null;
	/** The id of the `Service Entry` this line item belongs to. */
	service_entry_id?: number | null;
	/** For nested line items. This value denotes the parent `Service Entry Line Item`. */
	service_entry_line_item_id?: number | null;
	/** If this line item is linked to a Service Reminder, this ID will be set. */
	service_reminder_id?: number | null;
	service_task?: FleetioServiceTask | null;
	/** Any `Issues` this line item is linked to. */
	issues?: Array<FleetioIssue> | null;
	/** The pre-tax subtotal for this line item. */
	subtotal?: number | null;
	/** The parts cost for this line item. */
	parts_cost?: number | null;
	/** The labor cost for this line item. */
	labor_cost?: number | null;
} & FleetioVmrsComponentable;

/** A Service Entry Line Item */
export type FleetioServiceEntryLineItemV2Created = FleetioRecord & {
	account_id?: FleetioId | null;
	/** A title for this line item. */
	title?: string | null;
	/** A description of the service performed for this line item. */
	description?: string | null;
	/** The position of this line item in the list of line items. */
	position?: number | null;
	linking_source?: string | null;
	vehicle_id?: FleetioId | null;
	/** For nested line items. This value denotes the parent `Service Entry Line Item`. */
	service_entry_line_item_id?: number | null;
	/** If this line item is linked to a Service Reminder, this ID will be set. */
	service_reminder_id?: number | null;
	service_entry_id?: FleetioId | null;
	service_task_id?: FleetioId | null;
	service_code_id?: FleetioNullableId | null;
	import_id?: FleetioNullableId | null;
	/** The labor cost in cents for this line item. */
	labor_cost_cents?: number | null;
	/** The parts cost in cents for this line item. */
	parts_cost_cents?: number | null;
	/** The pre-tax subtotal in cents for this line item. */
	subtotal_cents?: number | null;
} & FleetioVmrsComponentableParameters;

/** A Service Entry */
export type FleetioServiceEntrySummary = {
	auto_integrate_repair_order_status?: FleetioAutoIntegrateRepairOrderStatus | null;
	/** The number of images associated with this Service Entry. */
	images_count?: number | null;
	/** The number of documents associated with this Service Entry. */
	documents_count?: number | null;
	/** The number of comments associated with this Service Entry. */
	comments_count?: number | null;
	id?: number | null;
	/** The date and time at which the Service Entry was completed. */
	completed_at?: string | null;
	/** A reference number for this Service Entry. */
	reference?: string | null;
	/** The date and time at which the Service Entry was started. */
	started_at?: string | null;
	/** The status of this Service Entry. */
	status?: string | null;
	/** General notes for this Service Entry. */
	general_notes?: string | null;
	vehicle_id?: number | null;
	vendor_id?: number | null;
	work_order_id?: number | null;
	/** Indicates whether or not this Service Entry is a sample. Sample Service Entries are not included in reports. */
	is_sample?: boolean | null;
	primary_meter_entry?: FleetioVehicleMeterEntry | null;
	secondary_meter_entry?: FleetioVehicleMeterEntry | null;
	attachment_permissions?: FleetioAttachmentPermissions | null;
	custom_fields?: FleetioCustomFields | null;
	labels?: FleetioLabels | null;
	vendor?: FleetioVendorMini | null;
	vehicle?: FleetioVehicleMini | null;
	discount_type?: FleetioDiscountType | null;
	/** The discount percentage. This field should be present when `discount_type` is set to `percentage`. */
	discount_percentage?: string | null;
	/** The primary tax type. */
	tax_1_type?: string | null;
	/** The primary tax percentage. */
	tax_1_percentage?: string | null;
	/** The secondary tax type. */
	tax_2_type?: string | null;
	/** The secondary tax percentage. */
	tax_2_percentage?: string | null;
	/** The pre-tax subtotal amount for labor. */
	labor_subtotal_cents?: number | null;
	/** The pre-tax subtotal amount for parts. */
	parts_subtotal_cents?: number | null;
	/** The fees amount. This is the sum of any `ServiceEntryFeeLineItem`s present. */
	fees_cents?: number | null;
	/** The pre-tax subtotal amount. */
	subtotal_cents?: number | null;
	/** The discount amount. */
	discount_cents?: number | null;
	/** The primary tax amount. */
	tax_1_cents?: number | null;
	/** The secondary tax amount. */
	tax_2_cents?: number | null;
	/** The total amount. */
	total_amount_cents?: number | null;
	/** The sum, in seconds, of the duration of all labor line items of the Work Order that created this Service Entry, if applicable. This field is only relevant when the Service Entry is created from a Work Order. */
	labor_time_in_seconds?: number | null;
};

export type FleetioServiceProgramLineItem = {
	id?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
	/** The number of time units according to `time_frequency` between each occurrence of the `Service Task`(s) of this Service Program line item. */
	time_interval?: number | null;
	time_frequency?: FleetioFrequency | null;
	/** The meter interval of which this Service Program line item takes place. */
	meter_interval?: number | null;
	/** The secondary meter interval of which this Service Program line item takes place. */
	secondary_meter_interval?: number | null;
	/** The number of time units according to `due_soon_time_threshold_frequency` between `due_soon_at` occurrences. */
	due_soon_time_threshold_interval?: number | null;
	due_soon_time_threshold_frequency?: FleetioFrequency | null;
	/** The meter value threshold to which this Service Program line item will be due soon. */
	due_soon_meter_threshold?: number | null;
	/** The secondary meter value threshold to which this Service Program line item will be due soon. */
	due_soon_secondary_meter_threshold?: number | null;
	/** Any `Service Tasks` associated with this Service Program line item. */
	service_tasks?: Array<FleetioServiceProgramLineItemServiceTask> | null;
	/** Basic information about the parent Service Program. */
	service_program?:
		| (FleetioRecord & {
				/** The name of the Service Program. */
				name?: FleetioJsonValue | null;
		  })
		| null;
} | null;

export type FleetioServiceProgramLineItemServiceTask =
	| (FleetioRecord & {
			/** The name of this Service Task. */
			name?: string | null;
			/** A description of this Service Task. */
			description?: string | null;
			/** The expected time to complete this Service Task in seconds. */
			expected_duration_in_seconds?: number | null;
			/** The subtasks array within a parent subtasks array will always be empty. */
			subtasks?: Array<FleetioServiceProgramLineItemServiceTask> | null;
			default_vmrs_reason_for_repair?: {
				id?: FleetioId | null;
				/** The VMRS code for this reason for repair. */
				code?: string | null;
				/** The name of this reason for repair. */
				name?: string | null;
				/** The repair type of this reason for repair. */
				repair_type?: string | null;
				/** Whether or not this reason for repair is enabled. */
				enabled?: boolean | null;
			} | null;
			default_vmrs_system_group?: {
				id?: FleetioId | null;
				/** The system group code of this system group. */
				system_group_code?: string | null;
				/** The name of this system group. */
				system_group_name?: string | null;
				/** The system code of this system group. */
				system_code?: string | null;
				/** The name of this system. */
				system_name?: string | null;
				/** The assembly code of this system group. */
				assembly_code?: string | null;
				/** The assembly name related to this system group. */
				assembly_name?: string | null;
				/** The component code of this system group. */
				component_code?: string | null;
				/** The component name related to this system group. */
				component_name?: string | null;
				/** Whether or not this system group is enabled. */
				enabled?: boolean | null;
			} | null;
			default_vmrs_system?: {
				id?: FleetioId | null;
				/** The system group code of the default VMRS system. */
				system_group_code?: string | null;
				/** The name of the default VMRS system group. */
				system_group_name?: string | null;
				/** The system code of the default VMRS system. */
				system_code?: string | null;
				/** The name of the default VMRS system. */
				system_name?: string | null;
				/** The assembly code of the default VMRS system. */
				assembly_code?: string | null;
				/** The name of the default VMRS assembly. */
				assembly_name?: string | null;
				/** The component code of the default VMRS system. */
				component_code?: string | null;
				/** The name of the default VMRS component. */
				component_name?: string | null;
				/** Whether or not the default VMRS system is enabled. */
				enabled?: boolean | null;
			} | null;
			default_vmrs_assembly?: {
				id?: FleetioId | null;
				/** The system group code of the default VMRS assembly. */
				system_group_code?: string | null;
				/** The name of the default VMRS system group. */
				system_group_name?: string | null;
				/** The system code of the default VMRS assembly. */
				system_code?: string | null;
				/** The name of the default VMRS system. */
				system_name?: string | null;
				/** The assembly code of the default VMRS assembly. */
				assembly_code?: string | null;
				/** The name of the default VMRS assembly. */
				assembly_name?: string | null;
				/** The component code of the default VMRS assembly. */
				component_code?: string | null;
				/** The name of the default VMRS component. */
				component_name?: string | null;
				/** Whether or not the default VMRS assembly is enabled. */
				enabled?: boolean | null;
			} | null;
			default_vmrs_component?: {
				id?: FleetioId | null;
				/** The system group code of the default VMRS component. */
				system_group_code?: string | null;
				/** The name of the default VMRS system group. */
				system_group_name?: string | null;
				/** The system code of the default VMRS component. */
				system_code?: string | null;
				/** The name of the default VMRS system. */
				system_name?: string | null;
				/** The assembly code of the default VMRS component. */
				assembly_code?: string | null;
				/** The name of the default VMRS assembly. */
				assembly_name?: string | null;
				/** The component code of the default VMRS component. */
				component_code?: string | null;
				/** The name of the default VMRS component. */
				component_name?: string | null;
			} | null;
	  })
	| null
	| null;

/** A Service Reminder */
export type FleetioServiceReminder = FleetioRecord & {
	/** Indicates whether the Service Reminder is currently active. */
	active?: boolean | null;
	vehicle_id?: FleetioId | null;
	service_task_id?: FleetioNullableId | null;
	/** The name of the `Service Task` associated with the Service Reminder, if applicable. */
	service_task_name?: string | null;
	/** The number of time units according to `time_frequency` between each occurrence of the Service Reminder. */
	time_interval?: number | null;
	time_frequency?: FleetioFrequency | null;
	/** The date and time when the Service Reminder is next due. Formatted according to ISO-8601 in `User`'s local time. */
	next_due_at?: string | null;
	/** The date and time when the Service Reminder will be considered due soon. Formatted according to ISO-8601 in `User`'s local time. */
	due_soon_at?: string | null;
	/** The number of time units according to `due_soon_time_threshold_frequency` between `due_soon_at` occurrences. */
	due_soon_time_threshold_interval?: number | null;
	due_soon_time_threshold_frequency?: FleetioFrequency | null;
	/** The date and time at which the vehicle associated with the Service Reminder was archived, if applicable. */
	vehicle_archived_at?: string | null;
	/** The forecasted date and time for the next due service. */
	forecasted_next_due_at?: string | null;
	/** The forecasted date and time for the Service Reminder to be due soon. */
	forecasted_due_soon_at?: string | null;
	/** The number of `Comments` on the Service Reminder. */
	comments_count?: number | null;
	/** Indicates whether the Service Reminder has a starting interval. */
	starting_interval?: boolean | null;
	/** The starting meter interval for this Service Reminder. */
	starting_meter_interval?: string | null;
	/** The starting secondary meter interval for this Service Reminder. */
	starting_secondary_meter_interval?: string | null;
	/** The starting time interval according to `starting_time_frequency` for time-based Service Reminders, if applicable. */
	starting_time_interval?: number | null;
	starting_time_frequency?: FleetioFrequency | null;
	/** The date and time until which the Service Reminder is snoozed. */
	snooze_until?: string | null;
	/** The name of the Service Reminder status, if applicable. */
	service_reminder_status_name?: string | null;
	/** Indicates whether the Service Reminder is associated with a secondary meter. */
	secondary_meter?: boolean | null;
	/** The meter interval of which this Service Reminder takes place. */
	meter_interval?: string | null;
	/** The meter value at which the Service Reminder is next due, if applicable. */
	next_due_meter_value?: string | null;
	/** The meter value at which the Service Reminder is due soon, if applicable. */
	due_soon_meter_value?: string | null;
	/** The meter value threshold to which this Service Reminder will be due soon. */
	due_soon_meter_threshold?: string | null;
	/** The remaining meter units until the Service Reminder is due. */
	meter_remaining_until_due?: number | null;
	/** The remaining secondary meter interval until the Service Reminder is due. */
	secondary_meter_remaining_until_due?: number | null;
	/** The forecasted date and time for the primary Service Reminder to be due soon. */
	forecasted_primary_due_soon_at?: string | null;
	/** The forecasted date and time for the next primary due Service Reminder. */
	forecasted_primary_next_due_at?: string | null;
	/** The forecasted date and time for the secondary Service Reminder to be due soon. */
	forecasted_secondary_due_soon_at?: string | null;
	/** The forecasted date and time for the next secondary due Service Reminder. */
	forecasted_secondary_next_due_at?: string | null;
	/** A list of `Users` associated with the Service Reminder. */
	users?: Array<{
		id?: FleetioId | null;
		name?: string | null;
	}> | null;
	/** The name of the `Vehicle` associated with the Service Reminder. */
	vehicle_name?: string | null;
	/** The default image URL for the associated vehicle, if available. */
	vehicle_default_image_url?: string | null;
	attachment_permissions?: FleetioAttachmentPermissions | null;
	latest_occurrence?: FleetioServiceEntry | null;
	service_program_line_item?: FleetioServiceProgramLineItem | null;
	comments?: Array<FleetioComment> | null;
	/** The count of watchers associated with the record. */
	watchers_count?: number | null;
	/** Indicates whether the record is being watched. */
	is_watched?: boolean | null;
};

export type FleetioServiceReminderStatusFilter = {
	eq?: string | null;
};

/** A Service Reminder */
export type FleetioServiceReminderSummary = {
	id?: number | null;
	/** Indicates whether the Service Reminder is currently active. */
	active?: boolean | null;
	/** The ID of the `Vehicle` associated with this Service Reminder. */
	vehicle_id?: number | null;
	/** The ID of the `ServiceTask` associated with this Service Reminder. */
	service_task_id?: number | null;
	/** The count of `Comments` associated with this Service Reminder. */
	comments_count?: number | null;
	/** The count of `Users` watching this Service Reminder. */
	watchers_count?: number | null;
	/** Indicates whether the Service Reminder has a starting interval. */
	starting_interval?: boolean | null;
	/** The starting meter interval for the primary meter for this Service Reminder. */
	starting_primary_meter_interval?: string | null;
	/** The starting secondary meter interval for this Service Reminder. */
	starting_secondary_meter_interval?: string | null;
	/** The number of primary meter units between each occurance of this Service Reminder. */
	primary_meter_interval?: string | null;
	/** The number of secondary meter units between each occurrence of the Service Reminder. */
	secondary_meter_interval?: string | null;
	/** The primary meter value at which the Service Reminder is next due, if applicable. */
	next_due_primary_meter_value?: string | null;
	/** The secondary meter value at which the Service Reminder is next due, if applicable. */
	next_due_secondary_meter_value?: string | null;
	/** The primary meter value at which the Service Reminder is due soon, if applicable. */
	due_soon_primary_meter_value?: string | null;
	/** The primary meter value threshold to which this Service Reminder will be due soon. */
	due_soon_primary_meter_threshold?: string | null;
	/** The secondary meter value at which the Service Reminder is due soon, if applicable. */
	due_soon_secondary_meter_value?: string | null;
	/** The secondary meter value threshold to which this Service Reminder will be due soon. */
	due_soon_secondary_meter_threshold?: string | null;
	/** The starting time interval according to `starting_time_frequency` for time-based Service Reminders, if applicable. */
	starting_time_interval?: number | null;
	starting_time_frequency?: FleetioFrequency | null;
	/** The number of time units according to `time_frequency` between each occurrence of the Service Reminder. */
	time_interval?: number | null;
	time_frequency?: FleetioFrequency | null;
	/** The date and time until which the Service Reminder is snoozed. */
	snooze_until?: string | null;
	/** The date and time when the Service Reminder is next due. Formatted according to ISO-8601 in `User`'s local time. */
	next_due_at?: string | null;
	/** The date and time when the Service Reminder will be considered due soon. Formatted according to ISO-8601 in `User`'s local time. */
	due_soon_at?: string | null;
	/** The number of time units according to `due_soon_time_threshold_frequency` between `due_soon_at` occurrences. */
	due_soon_time_threshold_interval?: number | null;
	due_soon_time_threshold_frequency?: FleetioFrequency | null;
	/** The forecasted date and time for the primary Service Reminder to be due soon. */
	forecasted_primary_due_soon_at?: string | null;
	/** The forecasted date and time for the next primary due Service Reminder. */
	forecasted_primary_next_due_at?: string | null;
	/** The forecasted date and time for the secondary Service Reminder to be due soon. */
	forecasted_secondary_due_soon_at?: string | null;
	/** The forecasted date and time for the next secondary due Service Reminder. */
	forecasted_secondary_next_due_at?: string | null;
	/** The forecasted date and time for the next due service. */
	forecasted_next_due_at?: string | null;
	/** The forecasted date and time for the Service Reminder to be due soon. */
	forecasted_due_soon_at?: string | null;
	/** The date and time at which the vehicle associated with the Service Reminder was archived, if applicable. */
	vehicle_archived_at?: string | null;
	/** The date and time this Service reminder was created. */
	created_at?: string | null;
	/** The date and time this Service Reminder was last updated. */
	updated_at?: string | null;
	/** The status of this Service Reminder. */
	service_reminder_status?: string | null;
	attachment_permissions?: FleetioAttachmentPermissions | null;
	vehicle?: FleetioVehicleMini | null;
	service_task?: FleetioServiceTaskMini | null;
};

/** A Service Reminder */
export type FleetioServiceReminderV2 = FleetioRecord & {
	/** Indicates whether the Service Reminder is currently active. */
	active?: boolean | null;
	vehicle_id?: FleetioId | null;
	service_task_id?: FleetioNullableId | null;
	/** The name of the `Service Task` associated with the Service Reminder, if applicable. */
	service_task_name?: string | null;
	/** The description of service performed in the `Service Task` associated with the Service Reminder, if applicable. */
	service_task_description?: string | null;
	/** The number of time units according to `time_frequency` between each occurrence of the Service Reminder. */
	time_interval?: number | null;
	time_frequency?: FleetioFrequency | null;
	/** The date and time when the Service Reminder is next due. Formatted according to ISO-8601 in `User`'s local time. */
	next_due_at?: string | null;
	/** The date and time when the Service Reminder will be considered due soon. Formatted according to ISO-8601 in `User`'s local time. */
	due_soon_at?: string | null;
	/** The number of time units according to `due_soon_time_threshold_frequency` between `due_soon_at` occurrences. */
	due_soon_time_threshold_interval?: number | null;
	due_soon_time_threshold_frequency?: FleetioFrequency | null;
	/** The date and time at which the vehicle associated with the Service Reminder was archived, if applicable. */
	vehicle_archived_at?: string | null;
	/** The forecasted date and time for the next due service. */
	forecasted_next_due_at?: string | null;
	/** The forecasted date and time for the Service Reminder to be due soon. */
	forecasted_due_soon_at?: string | null;
	/** Indicates whether the Service Reminder has a starting interval. */
	starting_interval?: boolean | null;
	/** The starting meter interval for this Service Reminder. */
	starting_meter_interval?: string | null;
	/** The starting secondary meter interval for this Service Reminder. */
	starting_secondary_meter_interval?: string | null;
	/** The starting time interval according to `starting_time_frequency` for time-based Service Reminders, if applicable. */
	starting_time_interval?: number | null;
	starting_time_frequency?: FleetioFrequency | null;
	/** The date and time until which the Service Reminder is snoozed. */
	snooze_until?: string | null;
	/** Any incomplete Work Orders associated with the Service Reminder. */
	incomplete_work_orders?: Array<{
		id?: FleetioId | null;
		/** The incomplete `Work Order`'s number. */
		number?: number | null;
		/** The date and time when the incomplete `Work Order` was issued. Formatted according to ISO-8601 in `User`'s local time. */
		issued_date?: string | null;
	} | null> | null;
	/** Any `Service Task Subtasks` associated with the Service Reminder. */
	service_task_subtasks?: Array<{
		id?: FleetioId | null;
		/** The name of the `Service Task Subtask`. */
		name?: string | null;
		/** The description of the `Service Task Subtask`. */
		description?: string | null;
	} | null> | null;
	/** The number of secondary meter units between each occurrence of the Service Reminder. */
	secondary_meter_interval?: string | null;
	/** The secondary meter value at which the Service Reminder is next due, if applicable. */
	next_due_secondary_meter_value?: string | null;
	/** The secondary meter value at which the Service Reminder is due soon, if applicable. */
	due_soon_secondary_meter_value?: string | null;
	/** The secondary meter value threshold to which this Service Reminder will be due soon. */
	due_soon_secondary_meter_threshold?: string | null;
	/** The name of the Service Reminder status, if applicable. */
	service_reminder_status_name?: string | null;
	/** Indicates whether the Service Reminder is associated with a secondary meter. */
	secondary_meter?: boolean | null;
	/** The meter interval of which this Service Reminder takes place. */
	meter_interval?: string | null;
	/** The meter value at which the Service Reminder is next due, if applicable. */
	next_due_meter_value?: string | null;
	/** The meter value at which the Service Reminder is due soon, if applicable. */
	due_soon_meter_value?: string | null;
	/** The meter value threshold to which this Service Reminder will be due soon. */
	due_soon_meter_threshold?: string | null;
	/** The remaining meter units until the Service Reminder is due. */
	meter_remaining_until_due?: number | null;
	/** The remaining secondary meter units until the Service Reminder is due. */
	secondary_meter_remaining_until_due?: number | null;
	vehicle_meter_unit?: string | null;
	vehicle_secondary_meter_unit?: string | null;
	/** The forecasted date and time for the primary Service Reminder to be due soon. */
	forecasted_primary_due_soon_at?: string | null;
	/** The forecasted date and time for the next primary due Service Reminder. */
	forecasted_primary_next_due_at?: string | null;
	/** The forecasted date and time for the secondary Service Reminder to be due soon. */
	forecasted_secondary_due_soon_at?: string | null;
	/** The forecasted date and time for the next secondary due Service Reminder. */
	forecasted_secondary_next_due_at?: string | null;
	/** A list of `Users` associated with the Service Reminder. */
	users?: Array<{
		id?: FleetioId | null;
		name?: string | null;
	}> | null;
	attachment_permissions?: FleetioAttachmentPermissions | null;
	latest_occurrence?: FleetioServiceEntry | null;
	service_program_line_item?: FleetioServiceProgramLineItem | null;
	/** The count of watchers associated with the record. */
	watchers_count?: number | null;
	/** Indicates whether the record is being watched. */
	is_watched?: boolean | null;
} & FleetioCommentable;

/** A Service Task */
export type FleetioServiceTask = FleetioRecord & {
	/** A name for this Service Task. */
	name?: string | null;
	/** A description of this Service Task. */
	description?: string | null;
	/** The expected duration in seconds this Service Task should take to complete. */
	expected_duration_in_seconds?: number | null;
	/** The date and time at which this Service Task was archived. `null` if this Service Task is active. */
	archived_at?: string | null;
	subtasks?: Array<
		FleetioRecord & {
			/** The name of this subtask. */
			name?: string | null;
			/** A description of this subtask. */
			description?: string | null;
			/** The expected duration in seconds this subtask should take to complete. */
			expected_duration_in_seconds?: number | null;
			/** The subtasks array at this level will always be empty. */
			subtasks?: Array<FleetioJsonValue> | null;
			default_vmrs_reason_for_repair?: {
				account_id?: number | null;
				alias?: string | null;
				code?: string | null;
				enabled?: boolean | null;
				id?: number | null;
				name?: string | null;
				repair_type?: string | null;
				standard?: boolean | null;
				standard_name?: string | null;
				type?: string | null;
				vmrs_standard_reason_for_repair?: Record<
					string,
					FleetioJsonValue
				> | null;
			} | null;
			default_vmrs_system_group?: {
				account_id?: number | null;
				assembly_code?: string | null;
				assembly_name?: string | null;
				code_type?: string | null;
				component_code?: string | null;
				component_name?: string | null;
				enabled?: boolean | null;
				id?: number | null;
				permissions?: {
					destroy?: boolean | null;
				} | null;
				standard?: boolean | null;
				system_code?: string | null;
				system_group?: string | null;
				system_group_code?: string | null;
				system_name?: string | null;
				type?: string | null;
				vmrs_standard_system_assembly_component?: Record<
					string,
					FleetioJsonValue
				> | null;
			} | null;
			default_vmrs_system?: {
				account_id?: number | null;
				assembly_code?: string | null;
				assembly_name?: string | null;
				code_type?: string | null;
				component_code?: string | null;
				component_name?: string | null;
				enabled?: boolean | null;
				id?: number | null;
				permissions?: {
					destroy?: boolean | null;
				} | null;
				standard?: boolean | null;
				system_code?: string | null;
				system_group?: string | null;
				system_group_code?: string | null;
				system_name?: string | null;
				type?: string | null;
				vmrs_standard_system_assembly_component?: Record<
					string,
					FleetioJsonValue
				> | null;
			} | null;
			default_vmrs_assembly?: {
				account_id?: number | null;
				assembly_code?: string | null;
				assembly_name?: string | null;
				code_type?: string | null;
				component_code?: string | null;
				component_name?: string | null;
				enabled?: boolean | null;
				id?: number | null;
				permissions?: {
					destroy?: boolean | null;
				} | null;
				standard?: boolean | null;
				system_code?: string | null;
				system_group?: string | null;
				system_group_code?: string | null;
				system_name?: string | null;
				type?: string | null;
				vmrs_standard_system_assembly_component?: Record<
					string,
					FleetioJsonValue
				> | null;
			} | null;
			default_vmrs_component?: {
				account_id?: number | null;
				assembly_code?: string | null;
				assembly_name?: string | null;
				code_type?: string | null;
				component_code?: string | null;
				component_name?: string | null;
				enabled?: boolean | null;
				id?: number | null;
				permissions?: {
					destroy?: boolean | null;
				} | null;
				standard?: boolean | null;
				system_code?: string | null;
				system_group?: string | null;
				system_group_code?: string | null;
				system_name?: string | null;
				type?: string | null;
				vmrs_standard_system_assembly_component?: Record<
					string,
					FleetioJsonValue
				> | null;
			} | null;
		}
	> | null;
	/** Indicates the number of times this Service Task has been used. Available by setting the `include_usage` query parameter to `1`. */
	usage?: number | null;
	default_vmrs_reason_for_repair?: {
		account_id?: number | null;
		alias?: string | null;
		code?: string | null;
		enabled?: boolean | null;
		id?: number | null;
		name?: string | null;
		repair_type?: string | null;
		standard?: boolean | null;
		standard_name?: string | null;
		type?: string | null;
		vmrs_standard_reason_for_repair?: Record<string, FleetioJsonValue> | null;
	} | null;
	default_vmrs_system_group?: {
		account_id?: number | null;
		assembly_code?: string | null;
		assembly_name?: string | null;
		code_type?: string | null;
		component_code?: string | null;
		component_name?: string | null;
		enabled?: boolean | null;
		id?: number | null;
		permissions?: {
			destroy?: boolean | null;
		} | null;
		standard?: boolean | null;
		system_code?: string | null;
		system_group?: string | null;
		system_group_code?: string | null;
		system_name?: string | null;
		type?: string | null;
		vmrs_standard_system_assembly_component?: Record<
			string,
			FleetioJsonValue
		> | null;
	} | null;
	default_vmrs_system?: {
		account_id?: number | null;
		assembly_code?: string | null;
		assembly_name?: string | null;
		code_type?: string | null;
		component_code?: string | null;
		component_name?: string | null;
		enabled?: boolean | null;
		id?: number | null;
		permissions?: {
			destroy?: boolean | null;
		} | null;
		standard?: boolean | null;
		system_code?: string | null;
		system_group?: string | null;
		system_group_code?: string | null;
		system_name?: string | null;
		type?: string | null;
		vmrs_standard_system_assembly_component?: Record<
			string,
			FleetioJsonValue
		> | null;
	} | null;
	default_vmrs_assembly?: {
		account_id?: number | null;
		assembly_code?: string | null;
		assembly_name?: string | null;
		code_type?: string | null;
		component_code?: string | null;
		component_name?: string | null;
		enabled?: boolean | null;
		id?: number | null;
		permissions?: {
			destroy?: boolean | null;
		} | null;
		standard?: boolean | null;
		system_code?: string | null;
		system_group?: string | null;
		system_group_code?: string | null;
		system_name?: string | null;
		type?: string | null;
		vmrs_standard_system_assembly_component?: Record<
			string,
			FleetioJsonValue
		> | null;
	} | null;
	default_vmrs_component?: {
		account_id?: number | null;
		assembly_code?: string | null;
		assembly_name?: string | null;
		code_type?: string | null;
		component_code?: string | null;
		component_name?: string | null;
		enabled?: boolean | null;
		id?: number | null;
		permissions?: {
			destroy?: boolean | null;
		} | null;
		standard?: boolean | null;
		system_code?: string | null;
		system_group?: string | null;
		system_group_code?: string | null;
		system_name?: string | null;
		type?: string | null;
		vmrs_standard_system_assembly_component?: Record<
			string,
			FleetioJsonValue
		> | null;
	} | null;
	/** Any `Parts` associated with this Service Task. Available by setting the `expand[]` query parameter to `service_task_parts`. Returns an empty array when the caller's role can't read Parts. */
	service_task_parts?: Array<{
		id?: number | null;
		/** The quantity of this `Part` related to the Service Task. */
		quantity?: number | null;
		/** The ID of this `Part` related to the Service Task. */
		part_id?: number | null;
		/** The date and time at which the `Part` related to the Service Task was archived, if applicable. */
		part_archived_at?: string | null;
		/** The position of this `Part` in the list of Service Task Parts. */
		position?: number | null;
	}> | null;
};

/** A Service Task Category */
export type FleetioServiceTaskCategoryMini = {
	id?: number | null;
	/** The name of this Service Task Category. */
	name?: string | null;
	/** A description for this Service Task Category. */
	description?: string | null;
	/** The ID of the parent Service Task Category. */
	parent_category_id?: number | null;
	/** Whether or not this Service Task Category is standard. */
	standard?: boolean | null;
} | null;

/** A Service Task */
export type FleetioServiceTaskMini = {
	id?: number | null;
	/** A name for this Service Task. */
	name?: string | null;
	/** A description of this Service Task. */
	description?: string | null;
	/** The expected duration in seconds this Service Task should take to complete. */
	expected_duration_in_seconds?: number | null;
} | null;

/** A Service Task */
export type FleetioServiceTaskSummary = {
	id?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
	/** The date and time at which this Service Task was archived. `null` if this Service Task is active. */
	archived_at?: string | null;
	/** A name for this Service Task. */
	name?: string | null;
	/** A description of this Service Task. */
	description?: string | null;
	/** The expected duration in seconds this Service Task should take to complete. */
	expected_duration_in_seconds?: number | null;
	/** The ID of the VMRS assembly associated with this Service Task. */
	default_vmrs_assembly_id?: number | null;
	/** The ID of the VMRS component associated with this Service Task. */
	default_vmrs_component_id?: number | null;
	/** The ID of the VMRS reason for repair associated with this Service Task. */
	default_vmrs_reason_for_repair_id?: number | null;
	/** The ID of the VMRS system group associated with this Service Task. */
	default_vmrs_system_group_id?: number | null;
	/** The ID of the VMRS system associated with this Service Task. */
	default_vmrs_system_id?: number | null;
	/** The ID of the Service Task Category associated with this Service Task. */
	service_task_category_id?: number | null;
	/** The ID of the Standard Service Task associated with this Service Task. */
	standard_service_task_id?: number | null;
	/** The ID of the Merged Service Task associated with this Service Task. */
	merged_service_task_id?: number | null;
	/** Whether or not this Service Task is a Standard Service Task. */
	standard?: boolean | null;
	/** Whether or not this Service Task is a group. */
	is_group?: boolean | null;
	service_task_category?: FleetioServiceTaskCategoryMini | null;
};

/** A Service Task */
export type FleetioServiceTaskCreated = FleetioRecord & {
	account_id?: FleetioId | null;
	/** The date and time this Service Task was archived, if applicable. */
	archived_at?: string | null;
	/** A name for this Service Task. */
	name?: string | null;
	/** A description of this Service Task. */
	description?: string | null;
	/** Whether this Service Task belongs to a group of Service Tasks. */
	is_group?: boolean | null;
	/** The expected duration in seconds this Service Task should take to complete. */
	expected_duration_in_seconds?: number | null;
	/** Whether this Service Task is a standard (commonly performed) Service Task. */
	standard?: boolean | null;
	/** The category hierarchy of this Service Task. */
	category_hierarchy?: string | null;
	/** The ID of the Service Task Category this Service Task belongs to. */
	service_task_category_id?: number | null;
	/** The ID of the Standard Service Task this Service Task belongs to. */
	standard_service_task_id?: number | null;
	/** The ID of the default VMRS Reason for Repair for this Service Task. */
	default_vmrs_reason_for_repair_id?: number | null;
	/** The ID of the default VMRS System for this Service Task. */
	default_vmrs_system_id?: number | null;
	/** The ID of the default VMRS Assembly for this Service Task. */
	default_vmrs_assembly_id?: number | null;
	/** The ID of the default VMRS Component for this Service Task. */
	default_vmrs_component_id?: number | null;
	/** The ID of the default VMRS System Group for this Service Task. */
	default_vmrs_system_group_id?: number | null;
	/** If this Service Task has been merged, this is the ID of the Service Task it was merged into. More information can be found here: [Merging Service Tasks](https://help.fleetio.com/s/article/Service-Task-Overview#merge) */
	merged_service_task_id?: number | null;
};

export type FleetioShippableParameters = {
	/** The shipping amount in cents. */
	shipping_cents?: number | null;
};

export type FleetioSortAscDesc = string;

/** A Submitted Inspection Form */
export type FleetioSubmittedInspectionForm = {
	id?: FleetioId | null;
	/** The date and time at which this Inspection Form was started. */
	started_at?: string | null;
	/** The date and time at which this Inspection Form was submitted. */
	submitted_at?: string | null;
	/** The date on which this Inspection Form was submitted, formatted as "Mon DD, YYYY" */
	date?: string | null;
	/** The number of failed items on this Inspection Form. */
	failed_items?: number | null;
	vehicle_id?: FleetioId | null;
	/** The latitude at which this Inspection Form was started. */
	starting_latitude?: number | null;
	/** The longitude at which this Inspection Form was started. */
	starting_longitude?: number | null;
	/** The latitude at which this Inspection Form was submitted. */
	submitted_latitude?: number | null;
	/** The longitude at which this Inspection Form was submitted. */
	submitted_longitude?: number | null;
	/** The duration of time in words (eg; 15 minutes, about 1 hour) between when this Inspection Form was started and when it was submitted. */
	duration?: string | null;
	inspection_form?: {
		id?: FleetioId | null;
		/** The title of the Inspection Form. */
		title?: string | null;
		/** The description of the Inspection Form. */
		description?: string | null;
	} | null;
	contact_id?: FleetioNullableId | null;
	/** The full name of the User that submitted this Inspection Form. */
	user?: string | null;
	submitted_inspection_items?: Array<{
		/** This object contains the result of the Submitted Inspection Item. The key:value pair(s) returned vary depending on the type of Inspection Item. */
		result?: Record<string, FleetioJsonValue> | null;
		id?: FleetioId | null;
		/** The number of `Comments` related to this Inspection Item. */
		comments_count?: number | null;
		/** The number of Images related to this Inspection Item. */
		images_count?: number | null;
		submitted_inspection_form_id?: FleetioId | null;
		/** The latitude at which this Inspection Item was submitted. */
		latitude?: number | null;
		/** The longitude at which this Inspection Item was submitted. */
		longitude?: number | null;
		inspection_item?: {
			/** The label or name of the Inspection Item. */
			label?: string | null;
			/** The type or category of the Inspection Item. */
			type?: string | null;
			/** The label for a "Fail" result. */
			fail_label?: string | null;
			/** The label for a "Pass" result. */
			pass_label?: string | null;
			/** The label for a "Not Applicable" result. */
			na_label?: string | null;
			/** An array of options for an `InspectionDropdownItem`. */
			dropdown_options?: Array<{
				/** The label or name of the Inspection Item. */
				label?: string | null;
				/** The position or order of the Inspection Item within the form. */
				position?: number | null;
				/** Indicates whether the inspection should fail if this item is chosen. */
				fail_if_chosen?: boolean | null;
			}> | null;
			/** The maximum value for an `InspectionNumericItem`. */
			numeric_range_max?: number | null;
			/** The minimum value for an `InspectionNumericItem`. */
			numeric_range_min?: number | null;
			/** A dynamically generated list of settings describing required items as part of the inspection form. */
			requirement_settings?: Record<string, FleetioJsonValue> | null;
		} | null;
	}> | null;
	work_order?: {
		id?: FleetioId | null;
		number?: number | null;
	} | null;
	/** The number of `Comments` on this Inspection Form. */
	comments_count?: number | null;
	/** The number of images attached to this Inspection Form. */
	images_count?: number | null;
};

/** A Submitted Inspection Form */
export type FleetioSubmittedInspectionFormSummary = {
	id?: number | null;
	/** The date and time at which this Inspection Form was started. */
	started_at?: string | null;
	/** The date and time at which this Inspection Form was submitted. */
	submitted_at?: string | null;
	/** The date on which this Inspection Form was submitted */
	date?: string | null;
	/** The number of failed items on this Inspection Form. */
	failed_items?: number | null;
	/** The latitude at which this Inspection Form was started. */
	starting_latitude?: number | null;
	/** The longitude at which this Inspection Form was started. */
	starting_longitude?: number | null;
	/** The latitude at which this Inspection Form was submitted. */
	submitted_latitude?: number | null;
	/** The longitude at which this Inspection Form was submitted. */
	submitted_longitude?: number | null;
	inspection_form?: {
		id?: number | null;
		/** The title of the Inspection Form. */
		title?: string | null;
		/** The description of the Inspection Form. */
		description?: string | null;
	} | null;
	user?: FleetioContactMini | null;
	vehicle?: FleetioVehicleMini | null;
	work_order?: {
		id?: number | null;
		number?: number | null;
	} | null;
};

/** The type of tax to apply to this record. */
export type FleetioTaxType = string | null;

export type FleetioTaxableParameters = {
	tax_1_type?: FleetioTaxType | null;
	/** The primary tax percentage amount. This field should be present when `tax_1_type` is set to `percentage`. */
	tax_1_percentage?: number | null;
	/** The primary tax amount in cents. */
	tax_1_cents?: number | null;
	tax_2_type?: FleetioTaxType | null;
	/** The secondary tax percentage amount. This field should be present when `tax_2_type` is set to `percentage`. Note that this secondary tax must be configured in your [Account Settings](https://help.fleetio.com/s/article/Account-Settings#tax). */
	tax_2_percentage?: number | null;
	/** The secondary tax amount in cents. */
	tax_2_cents?: number | null;
};

/** A Tire */
export type FleetioTire = FleetioRecord & {
	id?: FleetioId | null;
	tire_position_id?: FleetioNullableId | null;
	part_id?: FleetioNullableId | null;
	axle_config_id?: FleetioNullableId | null;
	/** The Tire Pressure of the Tire in PSI */
	pressure?: number | null;
	/** The Tread Depth of the Tire in 1/32 Inch */
	tread_depth?: number | null;
	/** The meter of the Tire */
	current_meter?: number | null;
	/** The Tire Identification Number (TIN) of the `Tire`. */
	tin?: string | null;
	/** The Tread Depth health. */
	tread_depth_health?: string | null;
	/** The Tire Pressure health */
	pressure_health?: string | null;
	installed_at?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	tire_config?: {
		id?: FleetioId | null;
		/** Aspect ratio of tire. */
		aspect_ratio?: number | null;
		/** Rim diameter of tire. */
		rim_diameter?: number | null;
		/** Load index of tire. */
		load_index?: number | null;
		/** Metric type of tire. */
		metric_type?: string | null;
		/** Width of tire. */
		width?: number | null;
		/** Construction type of tire. */
		construction?: string | null;
		/** Speed rating of tire. */
		speed_rating?: string | null;
		/** Tread depth of tire in /32" when new, as specified by the manufacturer. */
		factory_tread_depth?: number | null;
		/** The legal minimum tread depth, in /32". */
		minimum_tread_depth?: number | null;
		/** The Life Expectancy or “Warranty” of a tire is the expected meter range, usually measured in miles, of a given tire as specified by the manufacturer. */
		life_expectancy?: number | null;
	} | null;
};

/** A Tire Position */
export type FleetioTirePosition = FleetioRecord & {
	axle_id?: FleetioId | null;
	/** Will be either `left` or `right` */
	left_right?: string | null;
	/** This only applies to 'dually' Axles, ie an Axle that has dual Tire Positions on each end of the Axle. */
	inner_outer?: string | null;
	/** The Tire Position's name, such as `Left Front`, `Left Outer`, or just `Left` or `Right`. Both `name` and `abbreviated_name` can be localized, so use `id` as the stable key for a position. */
	name?: string | null;
	/** The Tire Position's short code, such as `LF`. On a vehicle with more than two axles, positions behind the front axle are prefixed with their axle number, such as `2L` or `3RO`; so is every position on a trailer with more than one axle. */
	abbreviated_name?: string | null;
	tire?: FleetioTire | null;
};

/** A Tire */
export type FleetioTireSummary = {
	/** The id of the `Tire` */
	id?: number | null;
	/** A `Tire Position` id. The existence of a `tire_position_id` indicates this `Tire` is currently installed. Similiarly, if this value is `null`, then this `Tire` is not currently installed on a `Vehicle`. */
	tire_position_id?: number | null;
	/** A `Part` id. */
	part_id?: number | null;
	/** An `Axle Configuration` id. The existence of a `axle_config_id` indicates this `Tire` is currently installed. Similiarly, if this value is `null`, then this `Tire` is not currently installed on a `Vehicle`. */
	axle_config_id?: number | null;
	/** The air pressure of the `Tire` in pounds per square inch (PSI) */
	pressure?: number | null;
	/** The tread depth of the `Tire` in /32 inch. */
	tread_depth?: number | null;
	/** The current meter of the `Tire`. */
	current_meter?: number | null;
	/** The Tire Identification Number (TIN) of the `Tire`. */
	tin?: string | null;
	/** When the `Tire` was created */
	created_at?: string | null;
	/** When the `Tire` was last updated */
	updated_at?: string | null;
};

/** The date and time at which this record was most recently updated. */
export type FleetioUpdatedAt = string;

/** The User who owns the credentials making the request. The Contact fields (`contact_id`, `first_name`, `last_name`, `default_image_url`, `fuel_economy_units` and `technician`) describe the User's Contact in the Account named by the `Account-Token` header, and are omitted when the User has no… */
export type FleetioUser = {
	id?: FleetioId | null;
	/** The User's username, if one is set. */
	username?: string | null;
	/** The User's email address. A User who signs in with a username may have no email address. */
	email?: string | null;
	/** The date and time at which the User confirmed their email address. */
	confirmed_at?: string | null;
	/** A new email address the User has requested but not yet confirmed. */
	unconfirmed_email?: string | null;
	/** The name of the time zone used for the timestamps in this response. */
	time_zone_name?: string | null;
	/** The UTC offset of `time_zone_name`, in seconds. */
	time_zone_offset_in_seconds?: number | null;
	created_at?: FleetioCreatedAt | null;
	updated_at?: FleetioUpdatedAt | null;
	/** Whether the User belongs to more than one Account. Pending invitations are not counted. */
	has_multiple_accounts?: boolean | null;
	contact_id?: FleetioId | null;
	/** The first name of the User's Contact. */
	first_name?: string | null;
	/** The last name of the User's Contact. */
	last_name?: string | null;
	/** The URL of the Contact's default image/profile photo, if any. */
	default_image_url?: string | null;
	/** The units the User sees fuel economy in. */
	fuel_economy_units?: string | null;
	/** Whether or not the User's Contact is a Technician. */
	technician?: boolean | null;
};

/** A Vehicle */
export type FleetioVehicle = {
	id?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
	account_id?: FleetioId | null;
	/** The date and time at which the Vehicle was archived. */
	archived_at?: string | null;
	fuel_type_id?: FleetioNullableId | null;
	/** The name of the `Fuel Type` associated with this Vehicle. */
	fuel_type_name?: string | null;
	fuel_volume_units?: FleetioVolumeUnit | null;
	group_id?: FleetioNullableId | null;
	/** The name of the `Group` associated with this Vehicle. */
	group_name?: string | null;
	meter_unit?: FleetioMeterUnit | null;
	/** This Vehicle's name. */
	name?: string | null;
	ownership?: FleetioVehicleOwnershipResponse | null;
	/** Indicates whether or not this Vehicle has a secondary meter. */
	secondary_meter?: boolean | null;
	secondary_meter_unit?: FleetioMeterUnit | null;
	system_of_measurement?: FleetioMeasurementSystem | null;
	/** The `Labels` associated with this Vehicle. Available by passing the `expand=labels` query parameter. */
	labels?: Array<{
		id?: FleetioId | null;
		/** The name of the Label. This is the value used to tag a record. */
		name?: string | null;
		/** The hex color of the Label. */
		color?: string | null;
	}> | null;
	vehicle_status_id?: FleetioId | null;
	/** The name of the `Vehicle Status` associated with this Vehicle. */
	vehicle_status_name?: string | null;
	/** The color of the `Vehicle Status` associated with this Vehicle. */
	vehicle_status_color?: string | null;
	vehicle_type_id?: FleetioId | null;
	/** The name of the `Vehicle Type` associated with this Vehicle. */
	vehicle_type_name?: string | null;
	/** The number of `Fuel Entries` associated with this Vehicle. */
	fuel_entries_count?: number | null;
	/** The number of `Service Entries` associated with this Vehicle. */
	service_entries_count?: number | null;
	/** The number of `Service Reminders` associated with this Vehicle. */
	service_reminders_count?: number | null;
	/** The number of `Vehicle Renewal Reminders` associated with this Vehicle. */
	vehicle_renewal_reminders_count?: number | null;
	/** The number of `Comments` associated with this Vehicle. */
	comments_count?: number | null;
	/** The number of documents attached to this Vehicle. */
	documents_count?: number | null;
	/** The number of images attached to this Vehicle. */
	images_count?: number | null;
	current_location_entry_id?: FleetioNullableId | null;
	/** Indicates whether this Vehicle record is [Sample Data](https://help.fleetio.com/s/article/Sample-Data). */
	is_sample?: boolean | null;
	/** The date on which this Vehicle was put into service. */
	in_service_date?: string | null;
	/** The meter value at which this Vehicle was put into service. */
	in_service_meter?: number | null;
	/** The estimated number of months this Vehicle will be in service. */
	estimated_service_months?: number | null;
	/** The estimated number of miles before which this Vehicle will be replaced. */
	estimated_replacement_mileage?: number | null;
	/** The estimated resale price of this Vehicle. This field is only returned when the current API user has the `View Financial Information` permission. */
	estimated_resale_price?: {
		/** The estimated resale price of this Vehicle in cents. */
		cents?: number | null;
		/** The ISO 4217 currency code of the estimated resale price. */
		currency_iso?: string | null;
	} | null;
	/** The date on which this Vehicle was or will be retired. */
	out_of_service_date?: string | null;
	/** The meter value at which this Vehicle was or will be retired. */
	out_of_service_meter?: number | null;
	/** The name of the primary meter for this Vehicle. */
	meter_name?: string | null;
	/** The name of the secondary meter for this Vehicle. */
	secondary_meter_name?: string | null;
	/** The average number of units of the primary meter used per day. */
	primary_meter_usage_per_day?: string | null;
	/** The average number of units of the secondary meter used per day. */
	secondary_meter_usage_per_day?: string | null;
	/** The current value of the primary meter for this Vehicle. */
	current_meter_value?: number | null;
	/** The date and time at which the primary meter was last updated. */
	current_meter_date?: string | null;
	/** The current value of the secondary meter for this Vehicle. */
	secondary_meter_value?: number | null;
	/** The date and time at which the secondary meter was last updated. */
	secondary_meter_date?: string | null;
	/** The ancestry of the Group associated with this Vehicle. */
	group_ancestry?: string | null;
	/** The color of this Vehicle. */
	color?: string | null;
	/** The license plate number of this Vehicle. */
	license_plate?: string | null;
	/** The Vehicle Identification Number of this Vehicle. */
	vin?: string | null;
	/** This Vehicle's model year. */
	year?: number | null;
	/** The name of this Vehicle's manufacturer. */
	make?: string | null;
	/** The name of the model of this Vehicle. */
	model?: string | null;
	/** The trim level of this Vehicle. */
	trim?: string | null;
	/** The month in which this Vehicle's registration expires. */
	registration_expiration_month?: number | null;
	/** The state, province, or territory in which this Vehicle is registered. */
	registration_state?: string | null;
	/** The account number for this Vehicle's loan, if applicable. This field is only returned when the current API user has the `View Financial Information` permission. */
	loan_account_number?: string | null;
	/** The date and time at which this Vehicle's loan ends. */
	loan_ended_at?: string | null;
	/** The interest rate for this Vehicle's loan. */
	loan_interest_rate?: number | null;
	/** Notes about this Vehicle's loan. */
	loan_notes?: string | null;
	/** The date and time at which this Vehicle's loan began. Formatted according to ISO-8601 in `User`'s local time. */
	loan_started_at?: string | null;
	loan_vendor_id?: FleetioNullableId | null;
	/** The name of the `Vendor` for this Vehicle's loan. */
	loan_vendor_name?: string | null;
	custom_fields?: FleetioCustomFields | null;
	/** The value of this Vehicle's Company Asset # custom field. Present only when that field is visible to the requesting user; null when the field is visible but the Vehicle has no value. */
	primary_asset_value?: string | null;
	/** The number of inspection schedules this Vehicle is associated with. */
	inspection_schedules_count?: number | null;
	/** The number of `Issues` this Vehicle is associated with. */
	issues_count?: number | null;
	/** The number of `Work Orders` this Vehicle is associated with. */
	work_orders_count?: number | null;
	/** The name of the `Vehicle Type` associated with this Vehicle. */
	type_name?: string | null;
	/** The URL of the default image for this Vehicle. */
	default_image_url?: string | null;
	/** The URL of a medium-sized version of the default image for this Vehicle. */
	default_image_url_medium?: string | null;
	/** The URL of a small-sized version of the default image for this Vehicle. */
	default_image_url_small?: string | null;
	/** The URL of a large-sized version of the default image for this Vehicle. */
	default_image_url_large?: string | null;
	specs?: FleetioVehicleSpecs | null;
	/** Any [External IDs](/docs/guides/vehicles/external-vehicle-ids) associated with this Vehicle. */
	external_ids?: Record<string, FleetioJsonValue> | null;
	/** Whether this Vehicle has [Auto Integrate](https://help.fleetio.com/s/article/FAQ-Maintenance-Shop-Integration) enabled for it. */
	ai_enabled?: boolean | null;
	/** Assetable type for Vehicle is always `Vehicle` for vehicles. */
	assetable_type?: string | null;
	driver?: {
		id?: FleetioNullableId | null;
		/** The first name of the `Contact` (driver) associated with this Vehicle. */
		first_name?: string | null;
		/** The last name of the `Contact` (driver) associated with this Vehicle. */
		last_name?: string | null;
		/** The full name of the `Contact` (driver) associated with this Vehicle. */
		full_name?: string | null;
		/** Whether or not the `Contact` (driver) associated with this Vehicle is an employee. Omitted when the caller's role cannot view basic contact info, or the driver is outside the caller's contacts record set. */
		employee?: boolean | null;
		/** The employee number of the `Contact` (driver) associated with this Vehicle. Omitted when the caller's role cannot view contact and personal info, or the driver is outside the caller's contacts record set. */
		employee_number?: string | null;
		/** The URL of the default image of the `Contact` (driver) associated with this Vehicle. */
		default_image_url?: string | null;
	} | null;
	current_location_entry?: FleetioCurrentLocationEntry | null;
	/** The amount of this Vehicle's loan. */
	loan_amount?: number | null;
	/** The amount of this Vehicle's loan payment. */
	loan_payment?: number | null;
	/** The number of active warranties associated with this Vehicle. */
	warranties_active_count?: number | null;
	/** The number of warranties associated with this Vehicle. */
	warranties_count?: number | null;
	/** The residual value of this Vehicle at the end of its lease. */
	residual_value?: number | null;
	/** The id of the `Axle Configuration` of this vehicle. */
	axle_config_id?: number | null;
} | null;

/** A Vehicle */
export type FleetioVehicle2 = FleetioVehicleSummary & {
	/** The name of the primary meter for this Vehicle. */
	meter_name?: string | null;
	/** The name of the secondary meter for this Vehicle. */
	secondary_meter_name?: string | null;
	/** The account number for this Vehicle's loan, if applicable. This field is only returned when the current API user has the `View Financial Information` permission. */
	loan_account_number?: string | null;
	/** The date and time at which this Vehicle's loan ends. */
	loan_ended_at?: string | null;
	/** The interest rate for this Vehicle's loan. */
	loan_interest_rate?: number | null;
	/** Notes about this Vehicle's loan. */
	loan_notes?: string | null;
	/** The date and time at which this Vehicle's loan began. Formatted according to ISO-8601 in `User`'s local time. */
	loan_started_at?: string | null;
	loan_vendor_id?: FleetioNullableId | null;
	/** The name of the `Vendor` for this Vehicle's loan. */
	loan_vendor_name?: string | null;
	/** The current job assignment for this Vehicle, if any. */
	job_assignment?: {
		/** The ID of the job assignment. */
		id?: number | null;
		/** The date and time when the job assignment started. */
		started_at?: string | null;
		/** The date and time when the job assignment ended, if applicable. */
		ended_at?: string | null;
		job?: {
			/** The ID of the job. */
			id?: number | null;
			/** The name of the job. */
			name?: string | null;
			/** The number of the job. */
			number?: string | null;
		} | null;
	} | null;
	custom_fields?: FleetioCustomFields | null;
	/** The number of inspection schedules this Vehicle is associated with. */
	inspection_schedules_count?: number | null;
	/** The URL of the default image for this Vehicle. */
	default_image_url?: string | null;
	/** The URL of a medium-sized version of the default image for this Vehicle. */
	default_image_url_medium?: string | null;
	/** The URL of a large-sized version of the default image for this Vehicle. */
	default_image_url_large?: string | null;
	specs?: FleetioVehicleSpecs | null;
	driver?: {
		id?: FleetioNullableId | null;
		/** The first name of the `Contact` (driver) associated with this Vehicle. */
		first_name?: string | null;
		/** The last name of the `Contact` (driver) associated with this Vehicle. */
		last_name?: string | null;
		/** The full name of the `Contact` (driver) associated with this Vehicle. */
		full_name?: string | null;
		/** Whether or not the `Contact` (driver) associated with this Vehicle is an employee. Omitted when the caller's role cannot view basic contact info, or the driver is outside the caller's contacts record set. */
		employee?: boolean | null;
		/** The employee number of the `Contact` (driver) associated with this Vehicle. Omitted when the caller's role cannot view contact and personal info, or the driver is outside the caller's contacts record set. */
		employee_number?: string | null;
		/** The URL of the default image of the `Contact` (driver) associated with this Vehicle. */
		default_image_url?: string | null;
	} | null;
	current_location_entry?: FleetioCurrentLocationEntry | null;
};

/** The filters applied to the returned record set. If you have filtered by custom field filters, these will be returned with the respective `like` or `eq` filter value. */
export type FleetioVehicleArchivedFilteredBy = Array<
	| {
			name?: FleetioLikeEqFilter | null;
	  }
	| {
			vin?: FleetioLikeEqFilter | null;
	  }
	| {
			license_plate?: FleetioLikeEqFilter | null;
	  }
	| {
			external_id?: FleetioEqFilter | null;
	  }
	| {
			archived_at?: FleetioLtLteGtGteFilter | null;
	  }
>;

/** A Vehicle Assignment */
export type FleetioVehicleAssignment = FleetioRecord & {
	vehicle_id?: FleetioId | null;
	contact_id?: FleetioId | null;
	/** The date and time of this Vehicle Assignment. Dates in the future are accepted. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
	started_at?: string | null;
	/** The date and time of this Vehicle Assignment ending. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
	ended_at?: string | null;
	/** Whether this Vehicle Assignment is current/active. */
	current?: boolean | null;
	/** Whether this Vehicle Assignment is set to take place in the future. */
	future?: boolean | null;
	custom_fields?: FleetioCustomFields | null;
	/** The meter value at the start of this Vehicle Assignment. */
	starting_meter_entry_value?: string | null;
	/** The meter value at the end of this Vehicle Assignment. */
	ending_meter_entry_value?: string | null;
	/** The number of comments on this Vehicle Assignment. */
	comments_count?: number | null;
	contact_full_name?: string | null;
	/** The URL pointing to the `Contact`'s image. */
	contact_image_url?: string | null;
	attachment_permissions?: FleetioAttachmentPermissions | null;
	/** Any `Comments` made on this Vehicle Assignment. */
	comments?: Array<FleetioComment> | null;
};

/** A Vehicle Assignment */
export type FleetioVehicleAssignmentSummary = {
	custom_fields?: FleetioCustomFields | null;
	id?: number | null;
	/** The id of the vehicle associated with this Vehicle Assignment. */
	vehicle_id?: number | null;
	/** The id of the contact associated with this Vehicle Assignment. */
	contact_id?: number | null;
	/** The date and time of this Vehicle Assignment. Dates in the future are accepted. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
	started_at?: string | null;
	/** The date and time of this Vehicle Assignment ending. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
	ended_at?: string | null;
	/** Whether this Vehicle Assignment is current/active. */
	current?: boolean | null;
	/** Whether this Vehicle Assignment is set to take place in the future. */
	future?: boolean | null;
	/** The meter value at the start of this Vehicle Assignment. */
	starting_meter_entry_value?: number | null;
	/** The meter value at the end of this Vehicle Assignment. */
	ending_meter_entry_value?: number | null;
	/** The number of comments on this Vehicle Assignment. */
	comments_count?: number | null;
	attachment_permissions?: FleetioAttachmentPermissions | null;
	contact?: FleetioContactMini | null;
	vehicle?: FleetioVehicleMini | null;
};

/** The filters applied to the returned record set. If you have filtered by custom field filters, these will be returned with the respective `like` or `eq` filter value. */
export type FleetioVehicleFilteredBy = Array<
	| {
			name?: FleetioLikeEqFilter | null;
	  }
	| {
			vin?: FleetioLikeEqFilter | null;
	  }
	| {
			license_plate?: FleetioLikeEqFilter | null;
	  }
	| {
			external_id?: FleetioLikeFilter | null;
	  }
	| {
			labels?: FleetioIncludeFilter | null;
	  }
	| {
			group_id?: FleetioEqFilter | null;
	  }
	| {
			vehicle_status_id?: FleetioEqFilter | null;
	  }
	| {
			vehicle_type_id?: FleetioEqFilter | null;
	  }
	| {
			created_at?: FleetioLtLteGtGteFilter | null;
	  }
	| {
			updated_at?: FleetioLtLteGtGteFilter | null;
	  }
>;

/** An Issue */
export type FleetioVehicleIssueSummary = {
	id?: number | null;
	/** A unique identifier for the Issue. */
	number?: string | null;
	/** The Issue's current state. */
	state?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	/** The name of the Issue. */
	name?: string | null;
	/** A longer description of the Issue. */
	description?: string | null;
	/** The date and time at which the issue was reported. */
	reported_at?: string | null;
	/** The date and time at which the issue was resolved. */
	resolved_at?: string | null;
	/** The id of the `User` who resolved the Issue. */
	resolved_by_id?: number | null;
	/** The date and time at which the issue was closed. */
	closed_at?: string | null;
	/** The id of the `User` who closed the Issue. */
	closed_by_id?: number | null;
	/** The date and time at which the issue was reopened. */
	reopened_at?: string | null;
	/** The id of the `User` who reopened the Issue. */
	reopened_by_id?: number | null;
	/** The id of the resolvable_type which can resolve this Issue. */
	resolvable_id?: number | null;
	/** The type of the object which can resolve this Issue. */
	resolvable_type?: string | null;
	/** The date on which this Issue should be resolved by. Formatted according to ISO-8601 in `User`'s local time zone. */
	due_date?: string | null;
	/** The primary meter value at which this Issue should be resolved by. */
	due_primary_meter_value?: string | null;
	/** The secondary meter value at which this Issue should be resolved by. */
	due_secondary_meter_value?: number | null;
	/** Indicates whether the Issue is overdue. */
	overdue?: boolean | null;
	/** The type of asset this Issue applies to. */
	asset_type?: string | null;
	/** The id of the associated `InspectionForm`, if any. */
	inspection_form_id?: number | null;
	/** The id of the associated `SubmittedInspectionForm`, if any. */
	submitted_inspection_form_id?: number | null;
	/** The id of the associated `Fault` if any. */
	fault_id?: number | null;
	/** The external ID for this Issue. */
	external_id?: string | null;
	/** The count of watchers for this Issue. */
	watchers_count?: number | null;
	/** The count of comments for this Issue. */
	comments_count?: number | null;
	/** The count of documents for this Issue. */
	documents_count?: number | null;
	/** The count of images for this Issue. */
	images_count?: number | null;
	custom_fields?: FleetioCustomFields | null;
	reported_by?: FleetioContactMini | null;
	fault_rule?: FleetioFaultRule | null;
	labels?: FleetioLabels | null;
	inspection_items?: Array<FleetioInspectionItem> | null;
	assigned_contacts?: Array<FleetioContactMini> | null;
};

/** A Meter Entry */
export type FleetioVehicleMeterEntry = {
	id?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
	/** The date and time at which this Meter Entry was automatically voided. Formatted according to ISO-8601 in `User`'s local time. */
	auto_voided_at?: string | null;
	/** A category to describe the function of this Meter Entry. */
	category?: string | null;
	/** Indicates whether or not this Meter is a secondary Meter. */
	meter_type?: string | null;
	meterable_id?: FleetioNullableId | null;
	/** The type of the object with which this Meter Entry is associated. */
	meterable_type?: string | null;
	/** The current value of the meter. */
	value?: string | null;
	vehicle_id?: FleetioNullableId | null;
	/** Indicates whether or not this Meter Entry has been voided. */
	void?: boolean | null;
	type?: string | null;
	/** The date on which this Meter Entry was recorded. Formatted according to ISO-8601. */
	date?: string | null;
} | null;

/** A Vehicle */
export type FleetioVehicleMini = {
	id?: number | null;
	/** This vehicle's name. */
	name?: string | null;
	/** The color of this Vehicle. */
	color?: string | null;
	/** The license plate number of this Vehicle. */
	license_plate?: string | null;
	/** The Vehicle Identification Number of this Vehicle. */
	vin?: string | null;
	/** This Vehicle's model year. */
	year?: string | null;
	/** The name of this Vehicle's manufacturer. */
	make?: string | null;
	/** The name of the model of this Vehicle. */
	model?: string | null;
	/** The trim level of this Vehicle. */
	trim?: string | null;
	/** The month in which this Vehicle's registration expires. */
	registration_expiration_month?: number | null;
	/** The state, province, or territory in which this Vehicle is registered. */
	registration_state?: string | null;
	/** The URL of a small-sized version of the default image for this Vehicle. */
	default_image_url_small?: string | null;
	/** The value of this Vehicle's Company Asset # custom field. Present only when the account has Company Asset # search enabled and the requesting user can view the field; null when the Vehicle has no value. Never present in the acquisition and purchase detail summaries. */
	primary_asset_value?: string | null;
};

export type FleetioVehicleOwnership = string;

export type FleetioVehicleOwnershipResponse = string;

/** A Vehicle Renewal Reminder */
export type FleetioVehicleRenewalReminder = FleetioRecord & {
	vehicle_id?: FleetioId | null;
	vehicle_renewal_type_id?: FleetioId | null;
	/** The name of the `Vehicle Renewal Type` associated with this reminder. */
	vehicle_renewal_type_name?: string | null;
	/** The date and time at which this Renewal Reminder's Vehicle was archived, if applicable. */
	vehicle_archived_at?: string | null;
	comments?: Array<FleetioComment> | null;
	/** The number of `Comments` on this Renewal Reminder. */
	comments_count?: number | null;
	/** Indicates whether or not this Renewal Reminder is overdue. */
	overdue?: boolean | null;
	/** Indicates whether or not this Renewal Reminder is due soon. */
	due_soon?: boolean | null;
	/** Whether or not this Renewal Reminder is active. */
	active?: boolean | null;
	/** The date and time at which this Renewal Reminder is next due. */
	next_due_at?: string | null;
	/** The date and time at which this Renewal Reminder was last sent. */
	last_sent_at?: string | null;
	/** The date and time at which this Renewal Reminder will next be marked as "Due Soon". */
	due_soon_at?: string | null;
	/** The amount of time before a Renewal is due where it will be marked as as "Due Soon". */
	due_soon_time_threshold_interval?: number | null;
	due_soon_time_threshold_frequency?: FleetioFrequency | null;
	custom_fields?: Record<string, FleetioJsonValue> | null;
	users?: Array<{
		id?: FleetioId | null;
		name?: string | null;
	}> | null;
	attachment_permissions?: FleetioAttachmentPermissions | null;
};

export type FleetioVehicleRenewalReminderStatusFilter = {
	eq?: string | null;
};

/** A Vehicle Renewal Reminder */
export type FleetioVehicleRenewalReminderSummary = {
	vehicle_id?: number | null;
	vehicle_renewal_type_id?: number | null;
	/** The date and time at which this Renewal Reminder's Vehicle was archived, if applicable. */
	vehicle_archived_at?: string | null;
	/** The number of `Comments` on this Renewal Reminder. */
	comments_count?: number | null;
	/** Whether or not this Renewal Reminder is active. */
	active?: boolean | null;
	/** The date and time at which this Renewal Reminder is next due. */
	next_due_at?: string | null;
	/** The date and time at which this Renewal Reminder was last sent. */
	last_sent_at?: string | null;
	/** The date and time at which this Renewal Reminder will next be marked as "Due Soon". */
	due_soon_at?: string | null;
	/** The amount of time before a Renewal is due where it will be marked as as "Due Soon". */
	due_soon_time_threshold_interval?: number | null;
	due_soon_time_threshold_frequency?: FleetioFrequency | null;
	/** The current status of this Vehicle Renewal Reminder. */
	vehicle_renewal_reminder_status?: string | null;
	attachment_permissions?: FleetioAttachmentPermissions | null;
	custom_fields?: FleetioCustomFields | null;
	vehicle?: FleetioVehicleMini | null;
};

/** A Vehicle Renewal Reminder */
export type FleetioVehicleRenewalReminderCreated = FleetioRecord & {
	account_id?: FleetioId | null;
	vehicle_id?: FleetioId | null;
	vehicle_renewal_type_id?: FleetioId | null;
	/** The date and time at which this Renewal Reminder's `Vehicle` was archived, if applicable. */
	vehicle_archived_at?: string | null;
	/** Whether or not this Renewal Reminder is active. */
	active?: boolean | null;
	/** The date and time at which this Renewal Reminder is next due. */
	next_due_at?: string | null;
	/** The date and time at which this Renewal Reminder was last sent. */
	last_sent_at?: string | null;
	/** The date and time at which this Renewal Reminder will next be marked as "Due Soon". */
	due_soon_at?: string | null;
	/** The amount of time before a Renewal is due where it will be marked as as "Due Soon". */
	due_soon_time_threshold_interval?: number | null;
	due_soon_time_threshold_frequency?: FleetioFrequency | null;
	/** The number of `Comments` on this Renewal Reminder. */
	comments_count?: number | null;
	custom_fields?: Record<string, FleetioJsonValue> | null;
	/** Whether this Renewal Reminder is sample data. */
	is_sample?: boolean | null;
	/** The count of watchers associated with the record. */
	watchers_count?: number | null;
	/** Options related to watching the record. */
	watchable_options?: Record<string, FleetioJsonValue> | null;
	/** Indicates if a bulk watch record is created. */
	bulk_watch_record?: boolean | null;
	/** Indicates if automatic watchers callbacks are skipped. */
	skip_automatic_watchers_callbacks?: boolean | null;
};

/** A Vehicle Renewal Type */
export type FleetioVehicleRenewalType = {
	id?: number | null;
	/** The date and time at which this record was created. */
	created_at?: string | null;
	/** The date and time at which this record was most recently updated. */
	updated_at?: string | null;
	account_id?: FleetioId | null;
	/** The name of the Vehicle Renewal Type. */
	name?: string | null;
};

/** A Service Entry */
export type FleetioVehicleServiceEntrySummary = {
	auto_integrate_repair_order_status?: FleetioAutoIntegrateRepairOrderStatus | null;
	/** The number of images associated with this Service Entry. */
	images_count?: number | null;
	/** The number of documents associated with this Service Entry. */
	documents_count?: number | null;
	/** The number of comments associated with this Service Entry. */
	comments_count?: number | null;
	id?: number | null;
	/** The date and time at which the Service Entry was completed. */
	completed_at?: string | null;
	/** A reference number for this Service Entry. */
	reference?: string | null;
	/** The date and time at which the Service Entry was started. */
	started_at?: string | null;
	/** The status of this Service Entry. */
	status?: string | null;
	/** General notes for this Service Entry. */
	general_notes?: string | null;
	vehicle_id?: number | null;
	vendor_id?: number | null;
	work_order_id?: number | null;
	/** Indicates whether or not this Service Entry is a sample. Sample Service Entries are not included in reports. */
	is_sample?: boolean | null;
	primary_meter_entry?: FleetioVehicleMeterEntry | null;
	secondary_meter_entry?: FleetioVehicleMeterEntry | null;
	attachment_permissions?: FleetioAttachmentPermissions | null;
	labels?: FleetioLabels | null;
	vendor?: FleetioVendorMini | null;
	discount_type?: FleetioDiscountType | null;
	/** The discount percentage. This field should be present when `discount_type` is set to `percentage`. */
	discount_percentage?: string | null;
	/** The primary tax type. */
	tax_1_type?: string | null;
	/** The primary tax percentage. */
	tax_1_percentage?: string | null;
	/** The secondary tax type. */
	tax_2_type?: string | null;
	/** The secondary tax percentage. */
	tax_2_percentage?: string | null;
	/** The pre-tax subtotal amount for labor. */
	labor_subtotal_cents?: number | null;
	/** The pre-tax subtotal amount for parts. */
	parts_subtotal_cents?: number | null;
	/** The fees amount. This is the sum of any `ServiceEntryFeeLineItem`s present. */
	fees_cents?: number | null;
	/** The pre-tax subtotal amount. */
	subtotal_cents?: number | null;
	/** The discount amount. */
	discount_cents?: number | null;
	/** The primary tax amount. */
	tax_1_cents?: number | null;
	/** The secondary tax amount. */
	tax_2_cents?: number | null;
	/** The total amount. */
	total_amount_cents?: number | null;
};

/** The sorts applied to the returned record set. */
export type FleetioVehicleSortedBy = Array<
	| {
			name?: FleetioSortAscDesc | null;
	  }
	| {
			created_at?: FleetioSortAscDesc | null;
	  }
	| {
			updated_at?: FleetioSortAscDesc | null;
	  }
	| {
			id?: FleetioSortAscDesc | null;
	  }
>;

export type FleetioVehicleSpecs = {
	id?: FleetioId | null;
	/** The `Vehicle` ID these specs belong to. */
	vehicle_id?: number | null;
	account_id?: number | null;
	/** The body type of the Vehicle, if available. */
	body_type?: string | null;
	/** The subtype of the Vehicle body, if available. */
	body_subtype?: string | null;
	/** The drive type of the Vehicle, if available. */
	drive_type?: string | null;
	/** The brake system used in the Vehicle, if available. */
	brake_system?: string | null;
	/** The Manufacturer's Suggested Retail Price (MSRP) in cents, if available. */
	msrp_cents?: number | null;
	/** The fuel tank capacity of the Vehicle, if available. */
	fuel_tank_capacity?: number | null;
	/** The capacity of a second fuel tank, if available. */
	fuel_tank_2_capacity?: number | null;
	/** The front track width of the Vehicle, if available. */
	front_track_width?: number | null;
	/** The ground clearance of the Vehicle, if available. */
	ground_clearance?: number | null;
	/** The height of the Vehicle, if available. */
	height?: number | null;
	/** The length of the Vehicle, if available. */
	length?: number | null;
	/** The rear track width of the Vehicle, if available. */
	rear_track_width?: number | null;
	/** The width of the Vehicle, if available. */
	width?: number | null;
	/** The wheelbase of the Vehicle, if available. */
	wheelbase?: number | null;
	/** The recommended PSI for front tires, if available. */
	front_tire_psi?: string | null;
	/** The recommended PSI for rear tires, if available. */
	rear_tire_psi?: string | null;
	/** The base towing capacity of the Vehicle, if available. */
	base_towing_capacity?: number | null;
	/** The curb weight of the Vehicle, if available. */
	curb_weight?: number | null;
	/** The Gross Vehicle Weight Rating (GVWR), if available. */
	gross_vehicle_weight_rating?: number | null;
	/** The length of the Vehicle's bed, if available. */
	bed_length?: string | null;
	/** The maximum payload capacity of the Vehicle, if available. */
	max_payload?: number | null;
	/** The type of rear axle used in the Vehicle. */
	rear_axle_type?: string | null;
	/** The type of front tires used in the Vehicle. */
	front_tire_type?: string | null;
	/** The diameter of the front wheels. */
	front_wheel_diameter?: string | null;
	/** The type of rear tires used in the Vehicle. */
	rear_tire_type?: string | null;
	/** The diameter of the rear wheels. */
	rear_wheel_diameter?: string | null;
	/** The EPA city fuel economy rating, if available. */
	epa_city?: number | null;
	/** The EPA highway fuel economy rating, if available. */
	epa_highway?: number | null;
	/** The combined EPA fuel economy rating, if available. */
	epa_combined?: number | null;
	/** Description of the Vehicle's engine. */
	engine_description?: string | null;
	/** Brand of the Vehicle's engine. */
	engine_brand?: string | null;
	/** Aspiration type of the engine, if available. */
	engine_aspiration?: string | null;
	/** Block type of the engine, if available. */
	engine_block_type?: string | null;
	/** Bore size of the engine, if available. */
	engine_bore?: number | null;
	/** Camshaft type of the engine, if available. */
	engine_cam_type?: string | null;
	/** Compression ratio of the engine, if available. */
	engine_compression?: number | null;
	/** Number of engine cylinders, if available. */
	engine_cylinders?: number | null;
	/** Engine displacement, if available. */
	engine_displacement?: number | null;
	/** Fuel induction method, if available. */
	fuel_induction?: string | null;
	/** Fuel quality required for the engine. */
	fuel_quality?: string | null;
	/** Maximum horsepower produced by the engine, if available. */
	max_hp?: number | null;
	/** Maximum torque produced by the engine, if available. */
	max_torque?: number | null;
	/** Oil capacity of the engine, if available. */
	oil_capacity?: number | null;
	/** Redline RPM of the engine. */
	redline_rpm?: string | null;
	/** Stroke length of the engine, if available. */
	engine_stroke?: number | null;
	/** Number of engine valves, if available. */
	engine_valves?: number | null;
	/** Description of the Vehicle's transmission. */
	transmission_description?: string | null;
	/** Brand of the Vehicle's transmission. */
	transmission_brand?: string | null;
	/** Type of transmission, if available. */
	transmission_type?: string | null;
	/** Number of gears in the transmission, if available. */
	transmission_gears?: number | null;
	/** Cargo volume of the Vehicle, if available. */
	cargo_volume?: number | null;
	/** Interior volume of the Vehicle, if available. */
	interior_volume?: number | null;
	/** Passenger volume of the Vehicle. */
	passenger_volume?: string | null;
	/** The date and time when the specs were created. */
	created_at?: string | null;
	/** The date and time when the specs were last updated. */
	updated_at?: string | null;
	/** Type of duty the Vehicle is designed for, if available. */
	duty_type?: string | null;
	/** Weight class of the Vehicle, if available. */
	weight_class?: string | null;
	/** Bore size of the engine with units, if available. */
	engine_bore_with_units?: string | null;
	/** Wheelbase of the Vehicle with units, if available. */
	wheelbase_with_units?: string | null;
	/** Manufacturer's Suggested Retail Price (MSRP). */
	msrp?: string | null;
};

/** A Vehicle Status */
export type FleetioVehicleStatus = {
	id?: number | null;
	/** The date and time at which this record was created. */
	created_at?: string | null;
	/** The date and time at which this record was most recently updated. */
	updated_at?: string | null;
	account_id?: FleetioId | null;
	/** The name of the Vehicle Status. */
	name?: string | null;
	/** Whether this is the default Vehicle Status for new `Vehicles`. */
	default?: boolean | null;
	/** The color of the Vehicle Status shown in the UI. */
	color?: string | null;
	/** The position of this Vehicle Status in the list of Vehicle Statuses. */
	position?: number | null;
};

/** A Vehicle Status Change */
export type FleetioVehicleStatusChangeSummary = {
	/** The ID of the `Account` that owns the Vehicle Status Change. */
	account_id?: number | null;
	/** The ID of the Vehicle Status Change. */
	id?: number | null;
	/** The ID of the `Vehicle` that the Vehicle Status Change is for. */
	vehicle_id?: number | null;
	/** The ID of the `Vehicle Status` that the `Vehicle` transitioned from. */
	from_vehicle_status_id?: number | null;
	/** The ID of the `Vehicle Status` that the `Vehicle` transitioned to. */
	to_vehicle_status_id?: number | null;
	/** The ID of the `User` that created the Vehicle Status Change. */
	user_id?: number | null;
	/** The date and time that the Vehicle Status Change is effective until. */
	effective_until?: string | null;
	/** The date and time that the Vehicle Status Change was created. */
	created_at?: string | null;
	/** The date and time that the Vehicle Status Change was last updated. */
	updated_at?: string | null;
	vehicle?: FleetioVehicleMini | null;
};

/** A Vehicle */
export type FleetioVehicleSummary = {
	id?: number | null;
	account_id?: number | null;
	/** The iso8601 date and time at which the vehicle was archived, for an archived vehicle. */
	archived_at?: string | null;
	fuel_type_id?: number | null;
	/** The name of the `Fuel Type` associated with this vehicle. */
	fuel_type_name?: string | null;
	fuel_volume_units?: FleetioVolumeUnit | null;
	group_id?: number | null;
	/** The name of the `Group` associated with this vehicle, for vehicles associated with a group. */
	group_name?: string | null;
	/** This vehicle's name. */
	name?: string | null;
	ownership?: FleetioVehicleOwnership | null;
	current_location_entry_id?: number | null;
	system_of_measurement?: FleetioMeasurementSystem | null;
	/** This vehicles `Vehicle Type` id. */
	vehicle_type_id?: number | null;
	/** The name of the `Vehicle Type` associated with this Vehicle. */
	vehicle_type_name?: string | null;
	/** Indicates whether this Vehicle record is [Sample Data](https://help.fleetio.com/s/article/Sample-Data). */
	is_sample?: boolean | null;
	/** The id of the `Vehicle Status` of this vehicle. */
	vehicle_status_id?: number | null;
	/** The name of the `Vehicle Status` associated with this Vehicle. */
	vehicle_status_name?: string | null;
	/** The hex color code of the `Vehicle Status` associated with this Vehicle. */
	vehicle_status_color?: string | null;
	primary_meter_unit?: FleetioMeterUnit | null;
	/** The current value of the primary meter for this Vehicle. */
	primary_meter_value?: string | null;
	/** The date and time at which the primary meter was last updated. */
	primary_meter_date?: string | null;
	/** The average number of units of the primary meter used per day. */
	primary_meter_usage_per_day?: string | null;
	secondary_meter_unit?: FleetioMeterUnit | null;
	/** The current value of the secondary meter for this Vehicle. */
	secondary_meter_value?: string | null;
	/** The date and time at which the secondary meter was last updated. */
	secondary_meter_date?: string | null;
	/** The average number of units of the secondary meter used per day. */
	secondary_meter_usage_per_day?: string | null;
	/** The meter value at which this Vehicle was put into service. */
	in_service_meter_value?: string | null;
	/** The date on which this Vehicle was put into service. */
	in_service_date?: string | null;
	/** The meter value at which this Vehicle was or will be retired. */
	out_of_service_meter_value?: string | null;
	/** The date on which this Vehicle was or will be retired. */
	out_of_service_date?: string | null;
	/** The estimated number of months this Vehicle will be in service. */
	estimated_service_months?: number | null;
	/** The estimated number of miles before which this Vehicle will be replaced. */
	estimated_replacement_mileage?: string | null;
	/** The estimated resale price of this Vehicle in cents. This field is only returned when the current API user has the `View Financial Information` permission. */
	estimated_resale_price_cents?: number | null;
	/** The number of `Fuel Entries` associated with this Vehicle. */
	fuel_entries_count?: number | null;
	/** The number of `Service Entries` associated with this Vehicle. */
	service_entries_count?: number | null;
	/** The number of `Service Reminders` associated with this Vehicle. */
	service_reminders_count?: number | null;
	/** The number of `Vehicle Renewal Reminders` associated with this Vehicle. */
	vehicle_renewal_reminders_count?: number | null;
	/** The number of `Comments` associated with this Vehicle. */
	comments_count?: number | null;
	/** The number of documents attached to this Vehicle. */
	documents_count?: number | null;
	/** The number of images attached to this Vehicle. */
	images_count?: number | null;
	/** The number of `Issues` this Vehicle is associated with. */
	issues_count?: number | null;
	/** The number of `Work Orders` this Vehicle is associated with. */
	work_orders_count?: number | null;
	labels?: FleetioLabels | null;
	/** The ancestry of the Group associated with this Vehicle. */
	group_ancestry?: string | null;
	/** The color of this Vehicle. */
	color?: string | null;
	/** The license plate number of this Vehicle. */
	license_plate?: string | null;
	/** The Vehicle Identification Number of this Vehicle. */
	vin?: string | null;
	/** This Vehicle's model year. */
	year?: number | null;
	/** The name of this Vehicle's manufacturer. */
	make?: string | null;
	/** The name of the model of this Vehicle. */
	model?: string | null;
	/** The trim level of this Vehicle. */
	trim?: string | null;
	/** The month in which this Vehicle's registration expires. */
	registration_expiration_month?: number | null;
	/** The state, province, or territory in which this Vehicle is registered. */
	registration_state?: string | null;
	/** The URL of a small-sized version of the default image for this Vehicle. */
	default_image_url_small?: string | null;
	/** Any [External IDs](/docs/guides/vehicles/external-vehicle-ids) associated with this Vehicle. */
	external_ids?: Record<string, FleetioJsonValue> | null;
	/** Whether this Vehicle has [Auto Integrate](https://help.fleetio.com/s/article/FAQ-Maintenance-Shop-Integration) enabled for it. */
	ai_enabled?: boolean | null;
	/** Assetable type for Vehicle is always `Vehicle` for vehicles. */
	assetable_type?: string | null;
	custom_fields?: FleetioCustomFields | null;
	/** The id of the `Axle Configuration` of this vehicle. */
	axle_config_id?: number | null;
	driver?: FleetioContactMini | null;
	specs?: FleetioVehicleSpecs | null;
} | null;

/** A Vehicle Type */
export type FleetioVehicleType = {
	id?: number | null;
	/** The date and time at which this record was created. */
	created_at?: string | null;
	/** The date and time at which this record was most recently updated. */
	updated_at?: string | null;
	account_id?: FleetioId | null;
	/** The name of the Vehicle Type. */
	name?: string | null;
	/** Whether this Vehicle Type is the default applied to new `Vehicles`. */
	default?: boolean | null;
	/** The number of unarchived `Vehicles` that are of this Vehicle Type. */
	unarchived_vehicles_count?: number | null;
	/** The total number of `Vehicles` that are of this Vehicle Type. */
	vehicles_count?: number | null;
};

/** A Vehicle Assignment */
export type FleetioVehicleVehicleAssignmentSummary = {
	custom_fields?: FleetioCustomFields | null;
	id?: number | null;
	/** The id of the vehicle associated with this Vehicle Assignment. */
	vehicle_id?: number | null;
	/** The id of the contact associated with this Vehicle Assignment. */
	contact_id?: number | null;
	/** The date and time of this Vehicle Assignment. Dates in the future are accepted. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
	started_at?: string | null;
	/** The date and time of this Vehicle Assignment ending. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
	ended_at?: string | null;
	/** Whether this Vehicle Assignment is current/active. */
	current?: boolean | null;
	/** Whether this Vehicle Assignment is set to take place in the future. */
	future?: boolean | null;
	/** The meter value at the start of this Vehicle Assignment. */
	starting_meter_entry_value?: number | null;
	/** The meter value at the end of this Vehicle Assignment. */
	ending_meter_entry_value?: number | null;
	/** The number of comments on this Vehicle Assignment. */
	comments_count?: number | null;
	attachment_permissions?: FleetioAttachmentPermissions | null;
	contact?: FleetioContactMini | null;
};

/** A Vendor */
export type FleetioVendor = FleetioRecord & {
	/** The name of the Vendor. */
	name?: string | null;
	/** The phone number of the Vendor. */
	phone?: string | null;
	/** The street address of the Vendor. */
	street_address?: string | null;
	/** The second line of the street address of the Vendor. */
	street_address_line_2?: string | null;
	/** The city of the Vendor. */
	city?: string | null;
	/** The region, state, province, or territory of the Vendor. */
	region?: string | null;
	/** The postal code or ZIP code of the Vendor. */
	postal_code?: string | null;
	/** The country of the Vendor. */
	country?: string | null;
	/** The website of the Vendor. */
	website?: string | null;
	/** Additional notes about the Vendor. */
	notes?: string | null;
	/** Indicates whether the Vendor provides fuel. */
	fuel?: boolean | null;
	/** Indicates whether the Vendor provides service. */
	service?: boolean | null;
	/** Indicates whether the Vendor provides parts. */
	parts?: boolean | null;
	/** Indicates whether the Vendor provides vehicles. */
	vehicle?: boolean | null;
	/** The name of the contact person for the Vendor. */
	contact_name?: string | null;
	/** The email address of the contact person for the Vendor. */
	contact_email?: string | null;
	/** The phone number of the contact person for the Vendor. */
	contact_phone?: string | null;
	/** The latitude of the Vendor's location. */
	latitude?: number | null;
	/** The longitude of the Vendor's location. */
	longitude?: number | null;
	/** The external identifier of the Vendor. */
	external_id?: string | null;
	/** The date and time when the Vendor was archived, if applicable. */
	archived_at?: string | null;
	labels?: FleetioLabels | null;
	custom_fields?: FleetioCustomFields | null;
};

/** A Vendor */
export type FleetioVendorMini = {
	/** The name of the Vendor. */
	name?: string | null;
	/** The phone number of the Vendor. */
	phone?: string | null;
	/** The city of the Vendor. */
	city?: string | null;
	/** The region, state, province, or territory of the Vendor. */
	region?: string | null;
	/** The postal code or ZIP code of the Vendor. */
	postal_code?: string | null;
	/** The country of the Vendor. */
	country?: string | null;
	/** The external identifier of the Vendor. */
	external_id?: string | null;
} | null;

/** A Vendor */
export type FleetioVendorSummary = {
	id?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
	/** The name of the Vendor. */
	name?: string | null;
	/** The phone number of the Vendor. */
	phone?: string | null;
	/** The street address of the Vendor. */
	street_address?: string | null;
	/** The second line of the street address of the Vendor. */
	street_address_line_2?: string | null;
	/** The city of the Vendor. */
	city?: string | null;
	/** The region, state, province, or territory of the Vendor. */
	region?: string | null;
	/** The postal code or ZIP code of the Vendor. */
	postal_code?: string | null;
	/** The country of the Vendor. */
	country?: string | null;
	/** The website of the Vendor. */
	website?: string | null;
	/** Additional notes about the Vendor. */
	notes?: string | null;
	/** Indicates whether the Vendor provides fuel. */
	fuel?: boolean | null;
	/** Indicates whether the Vendor provides service. */
	service?: boolean | null;
	/** Indicates whether the Vendor provides parts. */
	parts?: boolean | null;
	/** Indicates whether the Vendor provides vehicles. */
	vehicle?: boolean | null;
	/** The name of the contact person for the Vendor. */
	contact_name?: string | null;
	/** The email address of the contact person for the Vendor. */
	contact_email?: string | null;
	/** The phone number of the contact person for the Vendor. */
	contact_phone?: string | null;
	/** The latitude of the Vendor's location. */
	latitude?: number | null;
	/** The longitude of the Vendor's location. */
	longitude?: number | null;
	/** The external identifier of the Vendor. */
	external_id?: string | null;
	/** The date and time when the Vendor was archived, if applicable. */
	archived_at?: string | null;
	custom_fields?: FleetioCustomFields | null;
	labels?: FleetioLabels | null;
};

export type FleetioVmrsComponentable = {
	vmrs_reason_for_repair?: {
		account_id?: number | null;
		alias?: string | null;
		code?: string | null;
		enabled?: boolean | null;
		id?: number | null;
		name?: string | null;
		repair_type?: string | null;
		standard?: boolean | null;
		standard_name?: string | null;
		type?: string | null;
		vmrs_standard_reason_for_repair?: Record<string, FleetioJsonValue> | null;
	} | null;
	vmrs_system_group?: {
		account_id?: number | null;
		assembly_code?: string | null;
		assembly_name?: string | null;
		code_type?: string | null;
		component_code?: string | null;
		component_name?: string | null;
		enabled?: boolean | null;
		id?: number | null;
		permissions?: {
			destroy?: boolean | null;
		} | null;
		standard?: boolean | null;
		system_code?: string | null;
		system_group?: string | null;
		system_group_code?: string | null;
		system_name?: string | null;
		type?: string | null;
		vmrs_standard_system_assembly_component?: Record<
			string,
			FleetioJsonValue
		> | null;
	} | null;
	vmrs_system?: {
		account_id?: number | null;
		assembly_code?: string | null;
		assembly_name?: string | null;
		code_type?: string | null;
		component_code?: string | null;
		component_name?: string | null;
		enabled?: boolean | null;
		id?: number | null;
		permissions?: {
			destroy?: boolean | null;
		} | null;
		standard?: boolean | null;
		system_code?: string | null;
		system_group?: string | null;
		system_group_code?: string | null;
		system_name?: string | null;
		type?: string | null;
		vmrs_standard_system_assembly_component?: Record<
			string,
			FleetioJsonValue
		> | null;
	} | null;
	vmrs_assembly?: {
		account_id?: number | null;
		assembly_code?: string | null;
		assembly_name?: string | null;
		code_type?: string | null;
		component_code?: string | null;
		component_name?: string | null;
		enabled?: boolean | null;
		id?: number | null;
		permissions?: {
			destroy?: boolean | null;
		} | null;
		standard?: boolean | null;
		system_code?: string | null;
		system_group?: string | null;
		system_group_code?: string | null;
		system_name?: string | null;
		type?: string | null;
		vmrs_standard_system_assembly_component?: Record<
			string,
			FleetioJsonValue
		> | null;
	} | null;
	vmrs_component?: {
		account_id?: number | null;
		assembly_code?: string | null;
		assembly_name?: string | null;
		code_type?: string | null;
		component_code?: string | null;
		component_name?: string | null;
		enabled?: boolean | null;
		id?: number | null;
		permissions?: {
			destroy?: boolean | null;
		} | null;
		standard?: boolean | null;
		system_code?: string | null;
		system_group?: string | null;
		system_group_code?: string | null;
		system_name?: string | null;
		type?: string | null;
		vmrs_standard_system_assembly_component?: Record<
			string,
			FleetioJsonValue
		> | null;
	} | null;
};

export type FleetioVmrsComponentableParameters = {
	vmrs_system_id?: FleetioNullableId | null;
	vmrs_assembly_id?: FleetioNullableId | null;
	vmrs_component_id?: FleetioNullableId | null;
	vmrs_reason_for_repair_id?: FleetioNullableId | null;
	vmrs_system_group_id?: FleetioNullableId | null;
};

/** A VMRS Reason for Repair */
export type FleetioVmrsReasonForRepair = {
	id?: number | null;
	/** The code associated with this reason for repair. */
	code?: string | null;
	/** The name of this reason for repair. */
	name?: string | null;
	/** The type of repair this reason for repair is associated with. */
	repair_type?: string | null;
	/** Whether this reason for repair is enabled. */
	enabled?: boolean | null;
};

export type FleetioVolumeUnit = string;

/** A Warranty covering a Vehicle for a term of time and a range of meter readings. */
export type FleetioWarranty = {
	id?: FleetioId | null;
	vehicle_id?: FleetioId | null;
	/** The name of this Warranty. Must be unique per Vehicle, ignoring case. */
	name?: string | null;
	/** A description of what this Warranty covers. */
	description?: string | null;
	/** The contract number for this Warranty. */
	contract_number?: string | null;
	/** Indicates whether this Warranty is standard or extended coverage. */
	coverage_type?: string | null;
	/** The name of the manufacturer providing this Warranty. */
	manufacturer_name?: string | null;
	/** The date on which this Warranty's coverage begins. */
	start_date?: string | null;
	/** The date on which this Warranty's coverage ends. */
	end_date?: string | null;
	/** The primary meter reading at which this Warranty's coverage begins, as a decimal value. */
	start_primary_meter?: string | null;
	/** The primary meter reading at which this Warranty's coverage ends, as a decimal value. */
	end_primary_meter?: string | null;
	/** The secondary meter reading at which this Warranty's coverage begins, as a decimal value. */
	start_secondary_meter?: string | null;
	/** The secondary meter reading at which this Warranty's coverage ends, as a decimal value. */
	end_secondary_meter?: string | null;
	/** The number of primary meter units this Warranty covers. */
	primary_meter_distance?: number | null;
	/** The number of secondary meter units this Warranty covers. */
	secondary_meter_distance?: number | null;
	/** Indicates whether this Warranty's primary meter coverage is unlimited. */
	primary_meter_unlimited?: boolean | null;
	/** Indicates whether this Warranty's secondary meter coverage is unlimited. */
	secondary_meter_unlimited?: boolean | null;
	/** The unit of time in which this Warranty's term is measured. */
	term_duration_unit?: string | null;
	/** The length of this Warranty's term, in `term_duration_unit` units. */
	term_duration_value?: number | null;
	vendor_id?: FleetioNullableId | null;
	/** The name of the `Vendor` for this Warranty. */
	vendor_name?: string | null;
	/** A link to the Vendor's warranty information. */
	vendor_warranties_url?: string | null;
	/** The coverage status of this Warranty, derived from its end date and end meters against the Vehicle's current readings. Null when the Warranty has no end date, no end meters, and no unlimited meter coverage. */
	status?: string | null;
	created_at?: FleetioCreatedAt | null;
	updated_at?: FleetioUpdatedAt | null;
};

/** The filters applied to the returned record set. */
export type FleetioWatcherFilteredBy = Array<
	| {
			email?: FleetioLikeEqFilter | null;
	  }
	| {
			last_name?: FleetioLikeEqFilter | null;
	  }
	| {
			group_id?: FleetioEqFilter | null;
	  }
	| {
			created_at?: FleetioLtLteGtGteFilter | null;
	  }
	| {
			updated_at?: FleetioLtLteGtGteFilter | null;
	  }
>;

/** The sorts applied to the returned record set. */
export type FleetioWatcherSortedBy = Array<
	| {
			group_id?: FleetioSortAscDesc | null;
	  }
	| {
			created_at?: FleetioSortAscDesc | null;
	  }
	| {
			updated_at?: FleetioSortAscDesc | null;
	  }
	| {
			id?: FleetioSortAscDesc | null;
	  }
>;

/** A Webhook */
export type FleetioWebhook = {
	id?: number | null;
	/** The date and time at which this record was created. */
	created_at?: string | null;
	/** The date and time at which this record was most recently updated. */
	updated_at?: string | null;
	account_id?: FleetioId | null;
	/** Indicates whether or not this Webhook should be triggered by all events. */
	all_events?: boolean | null;
	/** The authorization header to include in the request to the URL specified by `url`. */
	authorization?: string | null;
	/** A description of this Webhook. */
	description?: string | null;
	/** The date and time at which the Webhook was disabled. */
	disabled_at?: string | null;
	/** The reason this Webhook was disabled. This field is only present if `disabled_at` is present. */
	disabled_reason?: string | null;
	/** Indicates whether or not this Webhook is enabled. If `false`, the Webhook will not be triggered. */
	enabled?: boolean | null;
	/** The number of instances of this Webhook that have failed to be handled by the endpoint (after retries have been exhausted). If this number exceeds the value of `3`, the Webhook will be disabled. */
	failed_attempts?: number | null;
	/** The shared key to verify that incoming messages came from Fleetio. */
	shared_key?: string | null;
	/** The events that this Webhook is subscribed to. If `all_events` is `true`, this field will be ignored. */
	subscribed_events?: Record<string, boolean> | null;
	/** The URL to which this Webhook will send a POST request when triggered. */
	url?: string | null;
};

/** A Webhook Event */
export type FleetioWebhookEvent = {
	id?: number | null;
	/** The date and time at which this record was created. */
	created_at?: string | null;
	/** The date and time at which this record was most recently updated. */
	updated_at?: string | null;
	/** The number of times Fleetio attempted to send this event to the Webhook endpoint. */
	attempts?: number | null;
	/** The event that triggered this Webhook. */
	event?: string | null;
	/** The last error that occurred when attempting to trigger this Webhook. */
	last_error?: string | null;
	/** The date and time at which this webhook event was last sent. */
	last_sent_at?: string | null;
	/** The payload that was sent to the Webhook endpoint. */
	payload?: string | null;
	/** The response body from the Webhook endpoint. */
	response_body?: string | null;
	/** The response code from the Webhook endpoint. */
	response_code?: number | null;
	/** The date and time at which this Webhook was last retried. */
	retried_at?: string | null;
	/** The status of this Webhook event. */
	status?: string | null;
	webhook_id?: FleetioId | null;
};

/** A Work Order */
export type FleetioWorkOrder = FleetioRecord & {
	/** The unique number of this Work Order. */
	number?: string | null;
	/** The date and time at which the Work Order was completed. */
	completed_at?: string | null;
	/** A description of this Work Order. */
	description?: string | null;
	/** Indicates whether or not the ending meter is the same as the starting meter. */
	ending_meter_same_as_start?: boolean | null;
	/** The number of seconds elapsed between beginning this Work Order and completing it. */
	duration_in_seconds?: number | null;
	/** The number of the `Invoice` associated with this Work Order. */
	invoice_number?: string | null;
	/** The id of the `User` who created this Work Order. */
	created_by_id?: number | null;
	/** Indicates whether this Work Order is currently active or has already been completed. */
	state?: string | null;
	/** The date and time at which the Work Order was issued. */
	issued_at?: string | null;
	issued_by_id?: FleetioNullableId | null;
	/** The name of the `Contact` associated with the `User` who issued this Work Order. */
	issued_by_name?: string | null;
	contact_id?: FleetioNullableId | null;
	/** The name of the `Contact` currently assigned to this Work Order. */
	contact_name?: string | null;
	/** The number of any `Purchase Order` associated with this Work Order. */
	purchase_order_number?: string | null;
	/** The date and time at which the Work Order was started. */
	started_at?: string | null;
	/** The date and time at which the Work Order is expected to be completed. */
	expected_completed_at?: string | null;
	/** The URL of the image associated with the `Contact` currently assigned to this Work Order. */
	contact_image_url?: string | null;
	work_order_sub_line_items?: Array<FleetioWorkOrderSubLineItem> | null;
	/** The date and time at which the Work Order was scheduled. */
	scheduled_at?: string | null;
	vehicle_id?: FleetioId | null;
	/** The name of the `Vehicle` associated with this Work Order. */
	vehicle_name?: string | null;
	/** The value of the associated `Vehicle`'s Company Asset # custom field. Present only when the account has Company Asset # search enabled and the requesting user can view the field; null when there is no value. */
	vehicle_company_asset_number?: string | null;
	vendor_id?: FleetioNullableId | null;
	/** The name of the `Vendor` associated with this Work Order. */
	vendor_name?: string | null;
	work_order_status_id?: FleetioId | null;
	/** The name of the `Work Order Status` associated with this Work Order. */
	work_order_status_name?: string | null;
	/** The color of the `Work Order Status` seen in the UI. */
	work_order_status_color?: string | null;
	custom_fields?: FleetioCustomFields | null;
	work_order_line_items?: Array<FleetioWorkOrderLineItem> | null;
	labor_time_entries?: Array<FleetioLaborTimeEntry> | null;
	meter_entry?: FleetioVehicleMeterEntry | null;
	starting_meter_entry?: FleetioVehicleMeterEntry | null;
	ending_meter_entry?: FleetioVehicleMeterEntry | null;
	secondary_meter_entry?: FleetioVehicleMeterEntry | null;
	starting_secondary_meter_entry?: FleetioVehicleMeterEntry | null;
	ending_secondary_meter_entry?: FleetioVehicleMeterEntry | null;
	attachment_permissions?: FleetioAttachmentPermissions | null;
	/** The VMRS Repair Priority Class associated with this Work Order. */
	vmrs_repair_priority_class?: {
		/** The ID of the VMRS Repair Priority Class. */
		id?: number | null;
		/** The code of the VMRS Repair Priority Class. */
		code?: string | null;
		/** The name of the VMRS Repair Priority Class. */
		name?: string | null;
		/** The color of the VMRS Repair Priority Class. */
		color?: string | null;
	} | null;
	labels?: FleetioLabels | null;
	/** Any `Issues` associated with this Work Order. */
	issues?: Array<{
		/** The ID of the `Issue`. */
		id?: number | null;
		/** The name of the `Issue`. */
		name?: string | null;
	}> | null;
	/** The number of `Users` watching this Work Order. */
	watchers_count?: number | null;
	/** Indicates whether the current `User` is watching this Work Order. */
	is_watched?: boolean | null;
	discount_type?: FleetioDiscountType | null;
	/** The discount percentage. This field should be present when `discount_type` is set to `percentage`. */
	discount_percentage?: number | null;
	/** The discount amount. */
	discount?: number | null;
	/** The total cost of parts for this record. */
	parts_subtotal?: number | null;
	/** The total cost of labor for this record. */
	labor_subtotal?: number | null;
	/** The pre-tax subtotal amount. */
	subtotal?: number | null;
	tax_1_type?: FleetioTaxType | null;
	/** The primary tax percentage amount. This field should be present when `tax_1_type` is set to `percentage`. */
	tax_1_percentage?: number | null;
	tax_2_type?: FleetioTaxType | null;
	/** The secondary tax percentage amount. This field should be present when `tax_2_type` is set to `percentage`. Note that this secondary tax must be configured in your [Account Settings](https://help.fleetio.com/s/article/Account-Settings#tax). */
	tax_2_percentage?: number | null;
	/** The primary tax amount. */
	tax_1?: number | null;
	/** The secondary tax amount. Note that this secondary tax must be configured in your [Account Settings](https://help.fleetio.com/s/article/Account-Settings#tax). */
	tax_2?: number | null;
	parts_markup_type?: FleetioPartMarkupType | null;
	parts_markup?: FleetioPartMarkup | null;
	parts_markup_percentage?: FleetioPartMarkupPercentage | null;
	labor_markup_type?: FleetioLaborMarkupType | null;
	labor_markup?: FleetioLaborMarkup | null;
	labor_markup_percentage?: FleetioLaborMarkupPercentage | null;
	/** The total amount. */
	total_amount?: number | null;
	/** The sum, in seconds, of the duration of all labor line items of a `completed` Work Order. */
	labor_time_in_seconds?: number | null;
} & FleetioCommentable &
	FleetioImageable &
	FleetioDocumentable;

/** A Work Order Line Item */
export type FleetioWorkOrderLineItem = {
	id?: number | null;
	/** The date and time at which this record was created. */
	created_at?: string | null;
	/** The date and time at which this record was most recently updated. */
	updated_at?: string | null;
	/** A description of this Work Order Line Item. */
	description?: string | null;
	/** The title of this Work Order Line Item. */
	title?: string | null;
	/** The ID of the item associated with this Work Order Line Item. */
	item_id?: number | null;
	/** The type of item associated with this Work Order Line Item. */
	item_type?: string | null;
	work_order_line_item_id?: number | null;
	/** The name of the item associated with this Work Order Line Item. */
	item_name?: string | null;
	/** The position of this Work Order Line Item in a list of Work Order Line Items. */
	position?: number | null;
	/** Any `Issues` associated with this Work Order Line Item. */
	issues?: Array<{
		/** The ID of the `Issue`. */
		id?: number | null;
		/** The name of the `Issue`. */
		name?: string | null;
	}> | null;
	vmrs_reason_for_repair?: {
		account_id?: number | null;
		alias?: string | null;
		code?: string | null;
		enabled?: boolean | null;
		id?: number | null;
		name?: string | null;
		repair_type?: string | null;
		standard?: boolean | null;
		standard_name?: string | null;
		type?: string | null;
		vmrs_standard_reason_for_repair?: Record<string, FleetioJsonValue> | null;
	} | null;
	vmrs_system_group?: {
		account_id?: number | null;
		assembly_code?: string | null;
		assembly_name?: string | null;
		code_type?: string | null;
		component_code?: string | null;
		component_name?: string | null;
		enabled?: boolean | null;
		id?: number | null;
		permissions?: {
			destroy?: boolean | null;
		} | null;
		standard?: boolean | null;
		system_code?: string | null;
		system_group?: string | null;
		system_group_code?: string | null;
		system_name?: string | null;
		type?: string | null;
		vmrs_standard_system_assembly_component?: Record<
			string,
			FleetioJsonValue
		> | null;
	} | null;
	vmrs_system?: {
		account_id?: number | null;
		assembly_code?: string | null;
		assembly_name?: string | null;
		code_type?: string | null;
		component_code?: string | null;
		component_name?: string | null;
		enabled?: boolean | null;
		id?: number | null;
		permissions?: {
			destroy?: boolean | null;
		} | null;
		standard?: boolean | null;
		system_code?: string | null;
		system_group?: string | null;
		system_group_code?: string | null;
		system_name?: string | null;
		type?: string | null;
		vmrs_standard_system_assembly_component?: Record<
			string,
			FleetioJsonValue
		> | null;
	} | null;
	vmrs_assembly?: {
		account_id?: number | null;
		assembly_code?: string | null;
		assembly_name?: string | null;
		code_type?: string | null;
		component_code?: string | null;
		component_name?: string | null;
		enabled?: boolean | null;
		id?: number | null;
		permissions?: {
			destroy?: boolean | null;
		} | null;
		standard?: boolean | null;
		system_code?: string | null;
		system_group?: string | null;
		system_group_code?: string | null;
		system_name?: string | null;
		type?: string | null;
		vmrs_standard_system_assembly_component?: Record<
			string,
			FleetioJsonValue
		> | null;
	} | null;
	vmrs_component?: {
		account_id?: number | null;
		assembly_code?: string | null;
		assembly_name?: string | null;
		code_type?: string | null;
		component_code?: string | null;
		component_name?: string | null;
		enabled?: boolean | null;
		id?: number | null;
		permissions?: {
			destroy?: boolean | null;
		} | null;
		standard?: boolean | null;
		system_code?: string | null;
		system_group?: string | null;
		system_group_code?: string | null;
		system_name?: string | null;
		type?: string | null;
		vmrs_standard_system_assembly_component?: Record<
			string,
			FleetioJsonValue
		> | null;
	} | null;
	work_order_sub_line_items?: Array<FleetioWorkOrderSubLineItem> | null;
	/** The pre-tax subtotal amount. */
	subtotal?: number | null;
	/** The pre-tax subtotal amount in cents. */
	subtotal_cents?: number | null;
	/** The cost of labor units worked. */
	labor_cost?: number | null;
	/** The cost of parts. */
	parts_cost?: number | null;
	/** The parts cost amount in cents. */
	parts_cost_cents?: number | null;
	/** The cost of labor units worked, in cents. */
	labor_cost_cents?: number | null;
};

/** A Work Order Line Item */
export type FleetioWorkOrderLineItemCreated = FleetioRecord & {
	/** The title of this line item. */
	title?: string | null;
	/** A description of this Work Order Line Item. */
	description?: string | null;
	/** The position of this Work Order Line Item in a list of Work Order Line Items. */
	position?: number | null;
	/** The ID of the item associated with this Work Order Line Item. */
	item_id?: number | null;
	/** The type of item associated with this Work Order Line Item. */
	item_type?: string | null;
	/** The ID of the `Work Order` that this line item belongs to. */
	work_order_id?: number | null;
	/** The cost of `Parts` in cents of this line item. Omitted when the user's role cannot view Work Order cost information. */
	parts_cost_cents?: number | null;
	/** The cost of labor in cents of this line item. Omitted when the user's role cannot view Work Order cost information. */
	labor_cost_cents?: number | null;
	/** The ID of the `Service Reminder` associated with this line item, if applicable. */
	service_reminder_id?: number | null;
	/** The subtotal in cents of this line item. Omitted when the user's role cannot view Work Order cost information. */
	subtotal_cents?: string | null;
	work_order_line_item_id?: number | null;
	vehicle_id?: number | null;
	vehicle_archived_at?: string | null;
} & FleetioVmrsComponentableParameters;

/** A Work Order Status */
export type FleetioWorkOrderStatus = {
	id?: number | null;
	/** The date and time at which this record was created. */
	created_at?: string | null;
	/** The date and time at which this record was most recently updated. */
	updated_at?: string | null;
	account_id?: FleetioId | null;
	/** The name of the Work Order Status. */
	name?: string | null;
	/** The description of the Work Order Status. */
	description?: string | null;
	/** The color of the Work Order Status seen in the UI. */
	color?: string | null;
	/** Whether or not this is the default Work Order Status applied to new `Work Orders`. */
	default?: boolean | null;
	/** Whether Work Orders will be set to `completed` when they are moved to this status. */
	completed?: boolean | null;
	/** The position of this Work Order Status in the list of statuses. */
	position?: number | null;
	/** The number of `Work Orders` that are currently in this status. */
	work_orders_count?: number | null;
};

export type FleetioWorkOrderSubLineItem =
	| FleetioWorkOrderSubLineItemForContact
	| FleetioWorkOrderSubLineItemForPart
	| FleetioWorkOrderSubLineItemForInspectionForm;

/** A Work Order Sub Line Item */
export type FleetioWorkOrderSubLineItemForContact = FleetioRecord & {
	/** The description of the sub line item. */
	description?: string | null;
	item_id?: FleetioId | null;
	item_type?: string | null;
	work_order_line_item_id?: FleetioNullableId | null;
	/** The quantity of this sub line item. */
	quantity?: number | null;
	part_location_detail_id?: FleetioNullableId | null;
	/** The position of this sub line item in a list of sub line items. */
	position?: number | null;
	/** The name of this sub line item. */
	item_name?: string | null;
	/** The unit cost of this sub line item. */
	unit_cost?: number | null;
	contact?: FleetioContact | null;
	labor_time_entries?: Array<FleetioLaborTimeEntry> | null;
};

/** A Work Order Sub Line Item */
export type FleetioWorkOrderSubLineItemForInspectionForm = FleetioRecord & {
	/** The description of this sub line item. */
	description?: string | null;
	/** The ID of the `Inspection Form` associated with this sub line item. */
	item_id?: number | null;
	item_type?: string | null;
	work_order_line_item_id?: FleetioNullableId | null;
	/** The quantity of this sub line item. */
	quantity?: number | null;
	part_location_detail_id?: FleetioNullableId | null;
	/** The position of this sub line item in a list of sub line items. */
	position?: number | null;
	/** The name of this sub line item. */
	item_name?: string | null;
	/** The unit cost of this sub line item. */
	unit_cost?: number | null;
	/** The `Inspection Form` associated with this sub line item. */
	inspection_form?: {
		id?: number | null;
		title?: string | null;
		color?: string | null;
	} | null;
	/** The submitted `Inspection Form`, when one has been submitted for this line item. */
	submitted_inspection_form?: {
		id?: number | null;
		/** The `Contact` who submitted the Inspection Form, when available. */
		contact?: {
			id?: number | null;
			name?: string | null;
			email?: string | null;
			employee?: boolean | null;
			employee_number?: string | null;
			group_id?: number | null;
			default_image_url?: string | null;
		} | null;
	} | null;
};

/** A Work Order Sub Line Item */
export type FleetioWorkOrderSubLineItemForPart = FleetioRecord & {
	/** The description of this sub line item. */
	description?: string | null;
	/** The ID of the `Part` associated with this sub line item. */
	item_id?: number | null;
	item_type?: string | null;
	work_order_line_item_id?: FleetioNullableId | null;
	/** The quantity of this sub line item. */
	quantity?: number | null;
	part_location_detail_id?: FleetioNullableId | null;
	/** The position of this sub line item in a list of sub line items. */
	position?: number | null;
	/** The name of this sub line item. */
	item_name?: string | null;
	/** The unit cost of this sub line item. */
	unit_cost?: number | null;
	part?: FleetioPart | null;
};

/** A Work Order */
export type FleetioWorkOrderSummary = {
	vendor_id?: FleetioNullableId | null;
	id?: number | null;
	/** The unique number of this Work Order. */
	number?: string | null;
	/** The date and time at which the Work Order was completed. */
	completed_at?: string | null;
	/** A description of this Work Order. */
	description?: string | null;
	/** Indicates whether or not the ending meter is the same as the starting meter. */
	ending_meter_same_as_start?: boolean | null;
	/** The number of seconds elapsed between beginning this Work Order and completing it. */
	duration_in_seconds?: number | null;
	/** The number of the `Invoice` associated with this Work Order. */
	invoice_number?: string | null;
	/** The id of the `User` who created this Work Order. */
	created_by_id?: number | null;
	/** Indicates whether this Work Order is currently active or has already been completed. */
	state?: string | null;
	/** The date and time at which the Work Order was issued. */
	issued_at?: string | null;
	/** The id of the issuer of this Work Order. */
	issued_by_id?: number | null;
	/** The id of the `Contact` assigned to this Work Order. */
	contact_id?: number | null;
	/** The purchase order number for this Work Order. */
	purchase_order_number?: string | null;
	/** The date and time at which the Work Order was scheduled. */
	scheduled_at?: string | null;
	/** The date and time at which the Work Order was started. */
	started_at?: string | null;
	/** The date and time at which the Work Order is expected to be completed. */
	expected_completed_at?: string | null;
	/** The id of the `Vehicle` associated with this Work Order. */
	vehicle_id?: number | null;
	/** The id of the `WorkOrderStatus` for this Work Order. */
	work_order_status_id?: number | null;
	/** The color of the `Work Order Status` for this Work Order. */
	work_order_status_color?: string | null;
	/** The name of the `Work Order Status` for this Work Order. */
	work_order_status_name?: string | null;
	/** The count of associated documents. */
	documents_count?: number | null;
	/** The count of the associated images. */
	images_count?: number | null;
	/** The count of associated comments. */
	comments_count?: number | null;
	/** The date and time at which the Work Order was created. */
	created_at?: string | null;
	/** The date and time at which the Work Order was last updated. */
	updated_at?: string | null;
	/** The sum, in seconds, of the duration of all labor line items of a `completed` Work Order. */
	labor_time_in_seconds?: number | null;
	attachment_permissions?: FleetioAttachmentPermissions | null;
	custom_fields?: FleetioCustomFields | null;
	contact?: FleetioContactMini | null;
	vehicle?: FleetioVehicleMini | null;
	vendor?: FleetioVendorMini | null;
};

export type FleetioOperationInputs = {
	'accidents.create': {
		/** The id of the `Vehicle` involved in the Accident. Required when creating an Accident. */
		vehicle_id: number;
		/** The id of the `Contact` who was driving. Required when creating an Accident. */
		driver_id: number;
		/** The date and time at which the Accident occurred. Required when creating an Accident. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		occurred_at: string;
		/** The street address where the Accident occurred. */
		street_address?: string | null;
		/** The second line of the street address. */
		street_address_line_2?: string | null;
		/** The city where the Accident occurred. Required when creating an Accident. */
		city: string;
		/** The state, province, or territory where the Accident occurred. Required when creating an Accident. */
		region: string;
		/** The postal code where the Accident occurred. */
		postal_code?: string | null;
		/** The country where the Accident occurred. This is free text. Send an ISO 3166-1 alpha-2 code such as US to match the Fleetio web app. */
		country?: string | null;
		/** The latitude where the Accident occurred. */
		latitude?: number | null;
		/** The longitude where the Accident occurred. */
		longitude?: number | null;
		/** How the Accident was detected or reported. */
		detection_source?:
			| 'telematics_crash_detection'
			| 'driver_self_report'
			| 'dashcam_safety_event'
			| 'third_party_report'
			| 'customer_report'
			| 'insurance_notification'
			| null;
		/** The weather conditions at the time of the Accident. */
		weather?: 'clear' | 'rain' | 'snow' | 'fog' | 'sleet' | 'other' | null;
		/** The road conditions at the time of the Accident. */
		road_condition?:
			| 'dry'
			| 'wet'
			| 'icy'
			| 'snow_covered'
			| 'debris'
			| 'other'
			| null;
		/** The type of Accident. Required when creating an Accident. */
		accident_type:
			| 'rear_end'
			| 'side_impact'
			| 'head_on'
			| 'single_vehicle'
			| 'backing'
			| 'parking_lot'
			| 'hit_and_run'
			| 'weather_natural_event'
			| 'vandalism_theft'
			| 'jobsite_damage'
			| 'other';
		/** A description of the damage. Required when creating an Accident. */
		damage_description: string;
		/** The driver's statement about the Accident. */
		driver_statement?: string | null;
		/** The most serious level of injury reported. Required when creating an Accident. */
		injuries_reported: 'no_injuries' | 'minor' | 'serious' | 'fatal';
		/** The police report number. */
		police_report_number?: string | null;
		/** The name of the other party involved. */
		other_party_name?: string | null;
		/** The phone number of the other party involved. */
		other_party_phone?: string | null;
		/** The insurance details of the other party involved. */
		other_party_insurance?: string | null;
		/** The vehicle of the other party involved. */
		other_party_vehicle?: string | null;
		/** The name of a witness. */
		witness_name?: string | null;
		/** The contact details of a witness. */
		witness_contact?: string | null;
		/** Additional notes about the Accident. */
		additional_notes?: string | null;
		/** The insurance claim number. */
		insurance_claim_number?: string | null;
		/** The number of units involved in the Accident. */
		units_involved?: number | null;
		/** The total number of people injured. It must be blank or 0 when injuries_reported is no_injuries. */
		total_injured?: number | null;
		/** Whether the driver was at fault. */
		driver_at_fault?: boolean | null;
		/** Whether the vehicle was a total loss. */
		total_loss?: boolean;
		/** Whether the vehicle was operable after the Accident. */
		vehicle_operable?: boolean | null;
		/** An identifier from an external system, such as the integration that reported the Accident. It is not unique, so creating twice with the same value creates two Accidents. It can be set when creating an Accident and is ignored when updating one. */
		external_id?: string | null;
		/** An array of ids of `Contacts` assigned to the Accident. The values passed in this array will overwrite any existing assignments. */
		assigned_contact_ids?: Array<number>;
		/** An array of one or more document objects to add to the Accident. It can be set when creating an Accident and is ignored when updating one. Documents are also ignored without the `accidents_manage_documents` permission. Follow our [Attaching Documents and… */
		documents_attributes?: Array<{
			/** The name of the document. */
			name?: string;
			/** A description of the document. */
			description?: string | null;
			/** The storage provider URL of the uploaded file, including its handle. */
			file_url: string;
		}>;
		/** An array of one or more image objects to add to the Accident. It can be set when creating an Accident and is ignored when updating one. Follow our [Attaching Documents and Images](/docs/overview/attaching-documents-and-images) guide to upload to our third party storage provider in order to… */
		images_attributes?: Array<{
			/** The name of the image. */
			name?: string;
			/** The storage provider URL of the uploaded file, including its handle. */
			file_url: string;
		}>;
		custom_fields?: FleetioCustomFieldsInput;
	};
	'accidents.delete': {
		/** The id of the relevant record */
		id: string;
	};
	'accidents.get': {
		/** The id of the relevant record */
		id: string;
		/** Whether to include Accidents on archived Vehicles. */
		include_archived?: 1;
	};
	'accidents.list': {
		/** Whether to include Accidents on archived Vehicles. */
		include_archived?: 1;
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			vehicle_id?: FleetioEqFilterInput;
			driver_id?: FleetioEqFilterInput;
			state?: FleetioEqFilterInput;
			external_id?: FleetioEqFilterInput;
			occurred_at?: FleetioLtLteGtGteFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			occurred_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
			created_at?: FleetioSortAscDescInput;
			id?: FleetioSortAscDescDefaultDescInput;
		};
	};
	'accidents.update': {
		/** The id of the relevant record */
		id: string;
		/** The id of the `Vehicle` involved in the Accident. Required when creating an Accident. */
		vehicle_id?: number;
		/** The id of the `Contact` who was driving. Required when creating an Accident. */
		driver_id?: number;
		/** The date and time at which the Accident occurred. Required when creating an Accident. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		occurred_at?: string;
		/** The street address where the Accident occurred. */
		street_address?: string | null;
		/** The second line of the street address. */
		street_address_line_2?: string | null;
		/** The city where the Accident occurred. Required when creating an Accident. */
		city?: string;
		/** The state, province, or territory where the Accident occurred. Required when creating an Accident. */
		region?: string;
		/** The postal code where the Accident occurred. */
		postal_code?: string | null;
		/** The country where the Accident occurred. This is free text. Send an ISO 3166-1 alpha-2 code such as US to match the Fleetio web app. */
		country?: string | null;
		/** The latitude where the Accident occurred. */
		latitude?: number | null;
		/** The longitude where the Accident occurred. */
		longitude?: number | null;
		/** How the Accident was detected or reported. */
		detection_source?:
			| 'telematics_crash_detection'
			| 'driver_self_report'
			| 'dashcam_safety_event'
			| 'third_party_report'
			| 'customer_report'
			| 'insurance_notification'
			| null;
		/** The weather conditions at the time of the Accident. */
		weather?: 'clear' | 'rain' | 'snow' | 'fog' | 'sleet' | 'other' | null;
		/** The road conditions at the time of the Accident. */
		road_condition?:
			| 'dry'
			| 'wet'
			| 'icy'
			| 'snow_covered'
			| 'debris'
			| 'other'
			| null;
		/** The type of Accident. Required when creating an Accident. */
		accident_type?:
			| 'rear_end'
			| 'side_impact'
			| 'head_on'
			| 'single_vehicle'
			| 'backing'
			| 'parking_lot'
			| 'hit_and_run'
			| 'weather_natural_event'
			| 'vandalism_theft'
			| 'jobsite_damage'
			| 'other';
		/** A description of the damage. Required when creating an Accident. */
		damage_description?: string;
		/** The driver's statement about the Accident. */
		driver_statement?: string | null;
		/** The most serious level of injury reported. Required when creating an Accident. */
		injuries_reported?: 'no_injuries' | 'minor' | 'serious' | 'fatal';
		/** The police report number. */
		police_report_number?: string | null;
		/** The name of the other party involved. */
		other_party_name?: string | null;
		/** The phone number of the other party involved. */
		other_party_phone?: string | null;
		/** The insurance details of the other party involved. */
		other_party_insurance?: string | null;
		/** The vehicle of the other party involved. */
		other_party_vehicle?: string | null;
		/** The name of a witness. */
		witness_name?: string | null;
		/** The contact details of a witness. */
		witness_contact?: string | null;
		/** Additional notes about the Accident. */
		additional_notes?: string | null;
		/** The insurance claim number. */
		insurance_claim_number?: string | null;
		/** The number of units involved in the Accident. */
		units_involved?: number | null;
		/** The total number of people injured. It must be blank or 0 when injuries_reported is no_injuries. */
		total_injured?: number | null;
		/** Whether the driver was at fault. */
		driver_at_fault?: boolean | null;
		/** Whether the vehicle was a total loss. */
		total_loss?: boolean;
		/** Whether the vehicle was operable after the Accident. */
		vehicle_operable?: boolean | null;
		/** An identifier from an external system, such as the integration that reported the Accident. It is not unique, so creating twice with the same value creates two Accidents. It can be set when creating an Accident and is ignored when updating one. */
		external_id?: string | null;
		/** An array of ids of `Contacts` assigned to the Accident. The values passed in this array will overwrite any existing assignments. */
		assigned_contact_ids?: Array<number>;
		/** An array of one or more document objects to add to the Accident. It can be set when creating an Accident and is ignored when updating one. Documents are also ignored without the `accidents_manage_documents` permission. Follow our [Attaching Documents and… */
		documents_attributes?: Array<{
			/** The name of the document. */
			name?: string;
			/** A description of the document. */
			description?: string | null;
			/** The storage provider URL of the uploaded file, including its handle. */
			file_url: string;
		}>;
		/** An array of one or more image objects to add to the Accident. It can be set when creating an Accident and is ignored when updating one. Follow our [Attaching Documents and Images](/docs/overview/attaching-documents-and-images) guide to upload to our third party storage provider in order to… */
		images_attributes?: Array<{
			/** The name of the image. */
			name?: string;
			/** The storage provider URL of the uploaded file, including its handle. */
			file_url: string;
		}>;
		custom_fields?: FleetioCustomFieldsInput;
	};
	'accounts.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			account_name?: FleetioLikeEqFilterInput;
			account_url_token?: FleetioEqFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'acquisitions.create': {
		acquisition_type: FleetioAcquisitionTypeInput;
		vehicle_id: FleetioIdInput;
		vendor_id?: FleetioNullableIdInput;
		lender_id?: FleetioNullableIdInput;
		/** Total amount that will be paid each month including any taxes and fees. */
		monthly_cost?: number;
		/** Capitalized cost per month of the `Vehicle`. */
		capitalized_cost?: number;
		/** For `loan` type Acquisitions, the amount of the initial down payment. */
		down_payment_amount?: number;
		/** For `lease` type Acquisitions, the value of the Vehicle at the end of the lease. */
		residual_value?: number;
		/** For `loan` type Acquisitions, the total purchase price of the `Vehicle`. */
		purchase_price?: number;
		/** The date on which the Acquisition occurred or began. */
		acquisition_date?: string;
		/** The date on which the Acquisition ends or is scheduled to end. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		acquisition_end_date?: string;
		/** The date of the first payment for the Acquisition, if applicable. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		first_payment_date?: string;
		/** For `lease` type Acquisitions, this number represents the number of months for which the vehicle is leased. For `loan` type Acquisitions, this number represents the number of payments until the loan is paid off. */
		number_of_payments?: number;
		/** For `lease` type Acquisitions, this number represents the number of miles allowed each year, before additional charges will be incurred. */
		mileage_cap?: number;
		/** For `loan` type Acquisitions, the total principal amount at the start of the loan. */
		loan_amount?: number;
		/** For `lease` type Acquisitions, the amount charged for each mile over the mileage cap. */
		mileage_charge?: number;
		/** For `loan` type acquisitions, the annual percentage rate for the loan. */
		annual_percentage_rate?: number;
		/** Optional data for collecting information such as the invoice number, transaction id, or receipt number. */
		reference_number?: string;
		/** Optional free text field for additional notes. */
		notes?: string;
	};
	'acquisitions.delete': {
		/** The id of the relevant record */
		id: string;
	};
	'acquisitions.get': {
		/** The id of the relevant record */
		id: string;
	};
	'acquisitions.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			acquisition_type?: FleetioAcquisitionTypeFilterInput;
			reference_number?: FleetioLikeEqFilterInput;
			vehicle_id?: FleetioEqFilterInput;
			lender_id?: FleetioEqFilterInput;
			vendor_id?: FleetioEqFilterInput;
			acquisition_date?: FleetioEqLtLteGtGteFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			acquisition_date?: FleetioSortAscDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'acquisitions.update': {
		/** The id of the relevant record */
		id: string;
		acquisition_type?: FleetioAcquisitionTypeInput;
		vehicle_id?: FleetioIdInput;
		vendor_id?: FleetioNullableIdInput;
		lender_id?: FleetioNullableIdInput;
		/** Total amount that will be paid each month including any taxes and fees. */
		monthly_cost?: number;
		/** Capitalized cost per month of the `Vehicle`. */
		capitalized_cost?: number;
		/** For `loan` type Acquisitions, the amount of the initial down payment. */
		down_payment_amount?: number;
		/** For `lease` type Acquisitions, the value of the Vehicle at the end of the lease. */
		residual_value?: number;
		/** For `loan` type Acquisitions, the total purchase price of the `Vehicle`. */
		purchase_price?: number;
		/** The date on which the Acquisition occurred or began. */
		acquisition_date?: string;
		/** The date on which the Acquisition ends or is scheduled to end. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		acquisition_end_date?: string;
		/** The date of the first payment for the Acquisition, if applicable. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		first_payment_date?: string;
		/** For `lease` type Acquisitions, this number represents the number of months for which the vehicle is leased. For `loan` type Acquisitions, this number represents the number of payments until the loan is paid off. */
		number_of_payments?: number;
		/** For `lease` type Acquisitions, this number represents the number of miles allowed each year, before additional charges will be incurred. */
		mileage_cap?: number;
		/** For `loan` type Acquisitions, the total principal amount at the start of the loan. */
		loan_amount?: number;
		/** For `lease` type Acquisitions, the amount charged for each mile over the mileage cap. */
		mileage_charge?: number;
		/** For `loan` type acquisitions, the annual percentage rate for the loan. */
		annual_percentage_rate?: number;
		/** Optional data for collecting information such as the invoice number, transaction id, or receipt number. */
		reference_number?: string;
		/** Optional free text field for additional notes. */
		notes?: string;
	};
	'axleConfigTemplates.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			name?: FleetioLikeEqFilterInput;
			external_id?: FleetioEqFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'axleConfigs.create': {
		vehicle_id: FleetioIdInput;
		/** The id of a standard Axle Config Template. A custom template id returns a 422. */
		axle_config_template_id: number;
		/** If true, then the Axle Configuration will have a generic tire installed at each Tire Position */
		with_installed_tires?: boolean;
		/** Only relevant for 'Multi-Axle' Trailer Axle Configurations where the number of Axles is not known. */
		axles_count?: number;
	};
	'axleConfigs.get': {
		/** The Fleetio ID of the relevant Axle Configuration */
		id: string;
	};
	'axleConfigs.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			active?: FleetioBooleanFilterInput;
			is_trailer?: FleetioBooleanFilterInput;
			vehicle_id?: FleetioIncludeEqFilterInput;
			axle_config_template_id?: FleetioIncludeEqFilterInput;
			name?: FleetioLikeEqFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'chargingEntries.create': {
		/** The amount, in cents, of any fees applied to the Charging Entry. */
		additional_fees_cents?: number;
		/** The time a Charging Entry was approved. */
		approved_at?: string;
		/** The ID associated with the User who approved this Charging Entry. */
		approved_by_id?: number;
		custom_fields?: FleetioCustomFieldsInput;
		/** The amount, in cents, of any discounts applied to the Charging Entry, must be a negative number. */
		discount_cents?: number;
		/** An array of one or more document objects to add to the record. Follow our [Attaching Documents and Images](/docs/overview/attaching-documents-and-images) guide to upload to our third party storage provider in order to obtain `file_url`. */
		documents_attributes?: Array<{
			/** The name to give the file which will be shown in the UI. */
			name?: string;
			/** The URL obtained from our storage provider that points to the file. */
			file_url?: string;
			/** The MIME type of the file. For example, `application/pdf`. */
			file_mime_type?: string;
			/** The name of the file. */
			file_name?: string;
			/** The size of the file in bytes. */
			file_size?: number;
		}>;
		/** The duration, in seconds, between the Charging Entry start and end events. If started_at and ended_at are provided, it will automatically calculate the duration_seconds using those attributes. */
		duration_seconds?: number;
		/** The date and time at which the Charging Entry ended. */
		ended_at?: string;
		geolocation?: FleetioGeolocationInput;
		/** An array of one or more image objects to add to the record. Follow our [Attaching Documents and Images](/docs/overview/attaching-documents-and-images) guide to upload to our third party storage provider in order to obtain `file_url`. */
		images_attributes?: Array<{
			/** The name to give the image which will be shown in the UI. */
			name?: string;
			/** The URL obtained from our storage provider that points to the image. */
			file_url?: string;
			/** The MIME type of the image. For example, `image/png`. */
			file_mime_type?: string;
			/** The name of the image. */
			file_name?: string;
			/** The size of the image file in bytes. */
			file_size?: number;
		}>;
		/** Each Charging Entry can have an associated [Meter Entry](/docs/api/meter-entries) */
		meter_entry_attributes?: {
			/** The value is the actual number on the meter that increments over time. The unit is determined by the [configured `meter_unit`](https://help.fleetio.com/s/article/Fuel-Settings#vehicle-settings) on the associated Vehicle. */
			value?: number;
			/** If you attempt to save a meter value, which is too high or too low, Fleetio's validation rules will reject it. If you need to bypass this validation, you may [mark an entry as void](https://help.fleetio.com/s/article/Meter-Entry-Mark-As-Void-Unmark-As-Void). */
			void?: boolean;
		};
		/** Indicates whether this Charging Entry was for personal use. This field is `false` if not provided. */
		personal?: boolean;
		/** The unit price per kilowatt hour for the Charging Entry. */
		price_per_kwh_cents?: number;
		/** A reference number or identifier for this Charging Entry. This field is often used to store a receipt number or other unique identifier. */
		reference?: string;
		/** We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		started_at: string;
		/** The status of the Charging Entry. This field is "manually_completed" if not provided. */
		status?:
			| 'in_progress'
			| 'target_reached'
			| 'ready_for_review'
			| 'manually_completed'
			| 'approved'
			| 'auto_approved'
			| 'unknown';
		/** The total cost, in cents, of the Charging Entry. */
		total_amount_cents?: number;
		/** The total kilowatt hours of the Charging Entry. */
		total_kwh?: number;
		vehicle_id: FleetioIdInput;
		/** The Fleetio `id` of the [Vendor](/docs/api/vendors) associated with this Charging Entry. */
		vendor_id?: number;
	};
	'chargingEntries.delete': {
		/** The id of the relevant record */
		id: string;
	};
	'chargingEntries.get': {
		/** The id of the relevant record */
		id: string;
	};
	'chargingEntries.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			created_at?: FleetioLtLteGtGteFilterInput;
			ended_at?: FleetioLtLteGtGteFilterInput;
			started_at?: FleetioLtLteGtGteFilterInput;
			vehicle_id?: FleetioEqFilterInput;
			vendor_id?: FleetioEqFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			created_at?: FleetioSortAscDescInput;
			ended_at?: FleetioSortAscDescInput;
			started_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
			id?: FleetioSortAscDescDefaultDescInput;
		};
	};
	'chargingEntries.update': {
		/** The id of the relevant record */
		id: string;
		/** The amount, in cents, of any fees applied to the Charging Entry. */
		additional_fees_cents?: number;
		/** The time a Charging Entry was approved. */
		approved_at?: string;
		/** The ID associated with the User who approved this Charging Entry. */
		approved_by_id?: number;
		custom_fields?: FleetioCustomFieldsInput;
		/** The amount, in cents, of any discounts applied to the Charging Entry, must be a negative number. */
		discount_cents?: number;
		/** An array of one or more document objects to add to the record. Follow our [Attaching Documents and Images](/docs/overview/attaching-documents-and-images) guide to upload to our third party storage provider in order to obtain `file_url`. */
		documents_attributes?: Array<{
			/** The name to give the file which will be shown in the UI. */
			name?: string;
			/** The URL obtained from our storage provider that points to the file. */
			file_url?: string;
			/** The MIME type of the file. For example, `application/pdf`. */
			file_mime_type?: string;
			/** The name of the file. */
			file_name?: string;
			/** The size of the file in bytes. */
			file_size?: number;
		}>;
		/** The duration, in seconds, between the Charging Entry start and end events. If started_at and ended_at are provided, it will automatically calculate the duration_seconds using those attributes. */
		duration_seconds?: number;
		/** The date and time at which the Charging Entry ended. */
		ended_at?: string;
		geolocation?: FleetioGeolocationInput;
		/** An array of one or more image objects to add to the record. Follow our [Attaching Documents and Images](/docs/overview/attaching-documents-and-images) guide to upload to our third party storage provider in order to obtain `file_url`. */
		images_attributes?: Array<{
			/** The name to give the image which will be shown in the UI. */
			name?: string;
			/** The URL obtained from our storage provider that points to the image. */
			file_url?: string;
			/** The MIME type of the image. For example, `image/png`. */
			file_mime_type?: string;
			/** The name of the image. */
			file_name?: string;
			/** The size of the image file in bytes. */
			file_size?: number;
		}>;
		/** Each Charging Entry can have an associated [Meter Entry](/docs/api/meter-entries) */
		meter_entry_attributes?: {
			/** The value is the actual number on the meter that increments over time. The unit is determined by the [configured `meter_unit`](https://help.fleetio.com/s/article/Fuel-Settings#vehicle-settings) on the associated Vehicle. */
			value?: number;
			/** If you attempt to save a meter value, which is too high or too low, Fleetio's validation rules will reject it. If you need to bypass this validation, you may [mark an entry as void](https://help.fleetio.com/s/article/Meter-Entry-Mark-As-Void-Unmark-As-Void). */
			void?: boolean;
		};
		/** Indicates whether this Charging Entry was for personal use. This field is `false` if not provided. */
		personal?: boolean;
		/** The unit price per kilowatt hour for the Charging Entry. */
		price_per_kwh_cents?: number;
		/** A reference number or identifier for this Charging Entry. This field is often used to store a receipt number or other unique identifier. */
		reference?: string;
		/** We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		started_at?: string;
		/** The status of the Charging Entry. This field is "manually_completed" if not provided. */
		status?:
			| 'in_progress'
			| 'target_reached'
			| 'ready_for_review'
			| 'manually_completed'
			| 'approved'
			| 'auto_approved'
			| 'unknown';
		/** The total cost, in cents, of the Charging Entry. */
		total_amount_cents?: number;
		/** The total kilowatt hours of the Charging Entry. */
		total_kwh?: number;
		vehicle_id?: FleetioIdInput;
		/** The Fleetio `id` of the [Vendor](/docs/api/vendors) associated with this Charging Entry. */
		vendor_id?: number;
	};
	'comments.create': {
		/** The title of the Comment. */
		title?: string;
		/** The content of the Comment message body. */
		comment: string;
		commentable_type: FleetioCommentableTypeInput;
		commentable_id: FleetioIdInput;
	};
	'comments.delete': {
		/** The id of the relevant record */
		id: string;
	};
	'comments.get': {
		/** The id of the relevant record */
		id: string;
	};
	'comments.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			commentable_id?: FleetioEqFilterInput;
			commentable_type?: FleetioEqFilterInput;
			user_id?: FleetioEqFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'comments.update': {
		/** The id of the relevant record */
		id: string;
		/** The title of the Comment. */
		title?: string;
		/** The content of the Comment message body. */
		comment?: string;
		commentable_type?: FleetioCommentableTypeInput;
		commentable_id?: FleetioIdInput;
	};
	'contactRenewalReminders.create': {
		/** The ID of the `Contact` this Renewal Reminder is for. */
		contact_id: number;
		/** The ID of the `Contact Renewal Type` this Renewal Reminder is for. */
		contact_renewal_type_id: number;
		/** Whether or not this Renewal Reminder is active. */
		active?: boolean;
		/** The date at which this Renewal Reminder is due. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		next_due_at: string;
		/** The date at which this Renewal Reminder is due soon. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		due_soon_at?: string;
		/** Used in conjunction with `due_soon_time_threshold_frequency`. Together they form a full due soon parameter eg; "1 week", "5 months", "10 years" */
		due_soon_time_threshold_interval?: number;
		due_soon_time_threshold_frequency?: FleetioFrequencyInput;
	};
	'contactRenewalReminders.delete': {
		/** The id of the relevant record */
		id: string;
	};
	'contactRenewalReminders.get': {
		/** The id of the relevant record */
		id: string;
	};
	'contactRenewalReminders.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			contact_id?: FleetioEqFilterInput;
			contact_renewal_type_id?: FleetioEqFilterInput;
			active?: FleetioBooleanFilterInput;
			contact_renewal_reminder_status?: FleetioContactRenewalReminderStatusFilterInput;
			due_soon_at?: FleetioLtLteGtGteFilterInput;
			last_sent_at?: FleetioLtLteGtGteFilterInput;
			next_due_at?: FleetioLtLteGtGteFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			due_soon_at?: FleetioSortAscDescInput;
			last_sent_at?: FleetioSortAscDescInput;
			next_due_at?: FleetioSortAscDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'contactRenewalReminders.update': {
		/** The id of the relevant record */
		id: string;
		/** The ID of the `Contact` this Renewal Reminder is for. */
		contact_id?: number;
		/** The ID of the `Contact Renewal Type` this Renewal Reminder is for. */
		contact_renewal_type_id?: number;
		/** Whether or not this Renewal Reminder is active. */
		active?: boolean;
		/** The date at which this Renewal Reminder is due. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		next_due_at?: string;
		/** The date at which this Renewal Reminder is due soon. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		due_soon_at?: string;
		/** Used in conjunction with `due_soon_time_threshold_frequency`. Together they form a full due soon parameter eg; "1 week", "5 months", "10 years" */
		due_soon_time_threshold_interval?: number;
		due_soon_time_threshold_frequency?: FleetioFrequencyInput;
	};
	'contactRenewalTypes.create': {
		/** The name to be assigned to this Contact Renewal Type. */
		name: string;
	};
	'contactRenewalTypes.delete': {
		/** The id of the relevant record */
		id: string;
	};
	'contactRenewalTypes.get': {
		/** The id of the relevant record */
		id: string;
	};
	'contactRenewalTypes.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			name?: FleetioLikeEqFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'contactRenewalTypes.update': {
		/** The id of the relevant record */
		id: string;
		/** The name to be assigned to this Contact Renewal Type. */
		name?: string;
	};
	'contacts.archive': {
		/** The id of the relevant record */
		id: string;
	};
	'contacts.create': {
		/** This Contact's first name. */
		first_name: string;
		/** This Contact's middle name. */
		middle_name?: string;
		/** This Contact's last name. */
		last_name?: string;
		/** This Contact's birth date. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		birth_date?: string;
		/** If this Contact belongs to a [Group](/docs/api/groups), this will be a pipe delimited string representing the Group hierarchy. Each Group in the list is the parent of the `Groups` which follow. */
		group_hierarchy?: string | null;
		/** This Contact's email address. */
		email?: string;
		/** This Contact's mobile phone number. */
		mobile_phone_number?: string;
		/** This Contact's home phone number. */
		home_phone_number?: string;
		/** This Contact's work phone number. */
		work_phone_number?: string;
		/** Any other phone number for this Contact. */
		other_phone_number?: string;
		/** The street address of this Contact. */
		street_address?: string;
		/** The second line of this Contact's street address. */
		street_address_line_2?: string;
		/** The city of this Contact's address. */
		city?: string;
		/** The region, state, province, or territory of this Contact's address. */
		region?: string;
		/** The postal code for this Contact's address. */
		postal_code?: string;
		/** The country where this Contact resides. */
		country?: string;
		/** This Contact's employee number. Must be unique. */
		employee_number?: string;
		/** This Contact's job title. */
		job_title?: string;
		/** The date at which this Contact started, or is expected to start. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		start_date?: string;
		/** The date at which this Contact left, or is expected to leave. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		leave_date?: string;
		/** Whether this Contact is a Vehicle Operator. */
		vehicle_operator?: boolean;
		/** The license number of this Contact. */
		license_number?: string;
		/** The class of this Contact's license. */
		license_class?: string;
		/** The state, province, region, or territory of this Contact's license. */
		license_state?: string;
		/** The hourly labor rate for this Contact. */
		hourly_labor_rate?: number;
		custom_fields?: FleetioCustomFieldsInput;
		group_id?: FleetioIdInput;
		/** The date and time at which this Contact's license expires. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		license_expiration?: string;
		/** Whether this Contact is an Employee. */
		employee?: boolean;
		/** Whether this Contact is a Technician. */
		technician?: boolean;
		/** Whether this Contact has User Access. This must be set to true if using `account_membership_attributes`. */
		user_access?: boolean;
		/** These attributes require an Organization Token or Partner Token to be present in the request. Any role or record set attributes will be ignored if `user_type` is `admin`. `admin_role_attributes` will be ignored if `user_type` is not `admin`. When your Account has localization enabled, a… */
		account_membership_attributes?: {
			/** Any role or record set attributes will be ignored if this is set to `admin`. */
			user_type?: 'admin' | 'regular';
			/** The ID of the `Role` assigned to the `User`. */
			role_id?: number;
			/** The ID of the `Vehicles` record set the `User` has access to. Find it with [List Record Sets](/docs/api/record-sets). */
			vehicles_record_set_id?: number;
			/** The ID of the `Contacts` record set the `User` has access to. Find it with [List Record Sets](/docs/api/record-sets). */
			contacts_record_set_id?: number;
			/** The ID of the `Equipment` record set the `User` has access to. Find it with [List Record Sets](/docs/api/record-sets). */
			equipments_record_set_id?: number;
			/** The ID of the `Inspection Forms` record set the `User` has access to. Find it with [List Record Sets](/docs/api/record-sets). */
			inspection_forms_record_set_id?: number;
			/** The ID of the `Parts` record set the `User` has access to. Find it with [List Record Sets](/docs/api/record-sets). */
			parts_record_set_id?: number;
			/** The name of the `Role` to be assigned to the `User`. Must be an exact match of an existing `Role`. */
			role_name?: string;
			/** The name of the `Vehicles` record set the `User` has access to. Must be an exact match of an existing record set. Prefer `vehicles_record_set_id` when your Account has localization enabled. */
			vehicles_record_set_name?: string;
			/** The name of the `Contacts` record set the `User` has access to. Must be an exact match of an existing record set. Prefer `contacts_record_set_id` when your Account has localization enabled. */
			contacts_record_set_name?: string;
			/** The name of the `Equipment` record set the `User` has access to. Must be an exact match of an existing record set. Prefer `equipments_record_set_id` when your Account has localization enabled. */
			equipments_record_set_name?: string;
			/** The name of the `Inspection Forms` record set the `User` has access to. Must be an exact match of an existing record set. Prefer `inspection_forms_record_set_id` when your Account has localization enabled. */
			inspection_forms_record_set_name?: string;
			/** The name of the `Parts` record set the `User` has access to. Must be an exact match of an existing record set. Prefer `parts_record_set_id` when your Account has localization enabled. */
			parts_record_set_name?: string;
			/** Permissions for the `User` if the `user_type` is `admin`. :::info required if `user_type` is `admin` ::: */
			admin_role_attributes?: {
				/** The level of access for the administration section. When setting as full all administration management permissions will be granted. This value and the `manage_*` administration permissions are capped at the API key owner's own `administration_access` and permissions. A request above that level… */
				administration_access?: 'full' | 'some' | 'none';
				/** Whether this `User` can manage account settings. */
				manage_account_settings?: boolean;
				/** Whether this `User` can manage subscriptions belonging to the `Account`. */
				manage_subscription?: boolean;
				/** Whether this `User` can export account data. */
				export_account_data?: boolean;
				/** Whether this `User` can manage `Groups`. */
				manage_groups?: boolean;
				/** Whether this `User` can manage `Custom Records`. */
				manage_custom_object_templates?: boolean;
				/** Whether this `User` can manage `Automations`. */
				manage_workflows?: boolean;
				/** Whether this `User` can manage `Webhooks`. */
				manage_webhooks?: boolean;
				/** Whether this `User` can manage `Integrations`. */
				manage_integrations?: boolean;
				/** Whether this `User` can manage `Integration Links`. */
				manage_integration_links?: boolean;
				/** Whether this `User` can manage `SAML Connectors`. */
				manage_saml_connectors?: boolean;
				/** Whether this `User` can manage Security Settings. */
				manage_security_settings?: boolean;
				/** The level of access for the user management section. When setting as full all user management permissions will be granted. This value is capped at the API key owner's own `user_management_access`. A request above that level still succeeds, with the lower grant applied. */
				user_management_access?: 'full' | 'some' | 'none';
				/** Whether this `User` can manage other `Users`. */
				manage_users?: boolean;
			};
			user_attributes?: {
				/** The email address of the `User`. */
				email?: string;
				/** The username of the `User`. */
				username?: string;
				/** The password of the `User`. */
				password?: string;
			};
		};
		default_image_attributes?: {
			/** The URL pointing to the default image of the Contact. */
			file_url?: string;
			/** Whether the image should be set as the default image of the Contact. */
			default?: boolean;
		};
	};
	'contacts.delete': {
		/** The id of the relevant record */
		id: string;
	};
	'contacts.get': {
		/** The id of the relevant record */
		id: string;
		/** Additional attributes that should be returned in the response. Available: `group` */
		'expand[]'?: Array<string>;
	};
	'contacts.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: FleetioContactFiltersInput;
		/** The fields and direction to sort the results by. */
		sort?: FleetioContactSortsInput;
	};
	'contacts.listArchived': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: FleetioContactFiltersInput;
		/** The fields and direction to sort the results by. */
		sort?: FleetioArchivedSortsInput;
	};
	'contacts.restore': {
		/** The id of the relevant record */
		id: string;
	};
	'contacts.search': {
		start_cursor?: string;
		per_page?: number;
		filter?: FleetioContactFiltersInput;
		sort?: FleetioContactSortsInput;
	};
	'contacts.searchArchived': {
		start_cursor?: string;
		per_page?: number;
		filter?: FleetioContactFiltersInput;
		sort?: FleetioArchivedSortsInput;
	};
	'contacts.update': {
		/** The id of the relevant record */
		id: string;
		/** This Contact's first name. */
		first_name?: string;
		/** This Contact's middle name. */
		middle_name?: string;
		/** This Contact's last name. */
		last_name?: string;
		/** This Contact's birth date. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		birth_date?: string;
		/** If this Contact belongs to a [Group](/docs/api/groups), this will be a pipe delimited string representing the Group hierarchy. Each Group in the list is the parent of the `Groups` which follow. */
		group_hierarchy?: string | null;
		/** This Contact's email address. */
		email?: string;
		/** This Contact's mobile phone number. */
		mobile_phone_number?: string;
		/** This Contact's home phone number. */
		home_phone_number?: string;
		/** This Contact's work phone number. */
		work_phone_number?: string;
		/** Any other phone number for this Contact. */
		other_phone_number?: string;
		/** The street address of this Contact. */
		street_address?: string;
		/** The second line of this Contact's street address. */
		street_address_line_2?: string;
		/** The city of this Contact's address. */
		city?: string;
		/** The region, state, province, or territory of this Contact's address. */
		region?: string;
		/** The postal code for this Contact's address. */
		postal_code?: string;
		/** The country where this Contact resides. */
		country?: string;
		/** This Contact's employee number. Must be unique. */
		employee_number?: string;
		/** This Contact's job title. */
		job_title?: string;
		/** The date at which this Contact started, or is expected to start. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		start_date?: string;
		/** The date at which this Contact left, or is expected to leave. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		leave_date?: string;
		/** Whether this Contact is a Vehicle Operator. */
		vehicle_operator?: boolean;
		/** The license number of this Contact. */
		license_number?: string;
		/** The class of this Contact's license. */
		license_class?: string;
		/** The state, province, region, or territory of this Contact's license. */
		license_state?: string;
		/** The hourly labor rate for this Contact. */
		hourly_labor_rate?: number;
		custom_fields?: FleetioCustomFieldsInput;
		group_id?: FleetioIdInput;
		/** The date and time at which this Contact's license expires. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		license_expiration?: string;
		/** Whether this Contact is an Employee. */
		employee?: boolean;
		/** Whether this Contact is a Technician. */
		technician?: boolean;
		/** Whether this Contact has User Access. This must be set to true if using `account_membership_attributes`. */
		user_access?: boolean;
		/** These attributes require an Organization Token or Partner Token to be present in the request. Any role or record set attributes will be ignored if `user_type` is `admin`. `admin_role_attributes` will be ignored if `user_type` is not `admin`. When your Account has localization enabled, a… */
		account_membership_attributes?: {
			/** Any role or record set attributes will be ignored if this is set to `admin`. */
			user_type?: 'admin' | 'regular';
			/** The ID of the `Role` assigned to the `User`. */
			role_id?: number;
			/** The ID of the `Vehicles` record set the `User` has access to. Find it with [List Record Sets](/docs/api/record-sets). */
			vehicles_record_set_id?: number;
			/** The ID of the `Contacts` record set the `User` has access to. Find it with [List Record Sets](/docs/api/record-sets). */
			contacts_record_set_id?: number;
			/** The ID of the `Equipment` record set the `User` has access to. Find it with [List Record Sets](/docs/api/record-sets). */
			equipments_record_set_id?: number;
			/** The ID of the `Inspection Forms` record set the `User` has access to. Find it with [List Record Sets](/docs/api/record-sets). */
			inspection_forms_record_set_id?: number;
			/** The ID of the `Parts` record set the `User` has access to. Find it with [List Record Sets](/docs/api/record-sets). */
			parts_record_set_id?: number;
			/** The name of the `Role` to be assigned to the `User`. Must be an exact match of an existing `Role`. */
			role_name?: string;
			/** The name of the `Vehicles` record set the `User` has access to. Must be an exact match of an existing record set. Prefer `vehicles_record_set_id` when your Account has localization enabled. */
			vehicles_record_set_name?: string;
			/** The name of the `Contacts` record set the `User` has access to. Must be an exact match of an existing record set. Prefer `contacts_record_set_id` when your Account has localization enabled. */
			contacts_record_set_name?: string;
			/** The name of the `Equipment` record set the `User` has access to. Must be an exact match of an existing record set. Prefer `equipments_record_set_id` when your Account has localization enabled. */
			equipments_record_set_name?: string;
			/** The name of the `Inspection Forms` record set the `User` has access to. Must be an exact match of an existing record set. Prefer `inspection_forms_record_set_id` when your Account has localization enabled. */
			inspection_forms_record_set_name?: string;
			/** The name of the `Parts` record set the `User` has access to. Must be an exact match of an existing record set. Prefer `parts_record_set_id` when your Account has localization enabled. */
			parts_record_set_name?: string;
			/** Permissions for the `User` if the `user_type` is `admin`. :::info required if `user_type` is `admin` ::: */
			admin_role_attributes?: {
				/** The level of access for the administration section. When setting as full all administration management permissions will be granted. This value and the `manage_*` administration permissions are capped at the API key owner's own `administration_access` and permissions. A request above that level… */
				administration_access?: 'full' | 'some' | 'none';
				/** Whether this `User` can manage account settings. */
				manage_account_settings?: boolean;
				/** Whether this `User` can manage subscriptions belonging to the `Account`. */
				manage_subscription?: boolean;
				/** Whether this `User` can export account data. */
				export_account_data?: boolean;
				/** Whether this `User` can manage `Groups`. */
				manage_groups?: boolean;
				/** Whether this `User` can manage `Custom Records`. */
				manage_custom_object_templates?: boolean;
				/** Whether this `User` can manage `Automations`. */
				manage_workflows?: boolean;
				/** Whether this `User` can manage `Webhooks`. */
				manage_webhooks?: boolean;
				/** Whether this `User` can manage `Integrations`. */
				manage_integrations?: boolean;
				/** Whether this `User` can manage `Integration Links`. */
				manage_integration_links?: boolean;
				/** Whether this `User` can manage `SAML Connectors`. */
				manage_saml_connectors?: boolean;
				/** Whether this `User` can manage Security Settings. */
				manage_security_settings?: boolean;
				/** The level of access for the user management section. When setting as full all user management permissions will be granted. This value is capped at the API key owner's own `user_management_access`. A request above that level still succeeds, with the lower grant applied. */
				user_management_access?: 'full' | 'some' | 'none';
				/** Whether this `User` can manage other `Users`. */
				manage_users?: boolean;
			};
			user_attributes?: {
				/** The email address of the `User`. */
				email?: string;
				/** The username of the `User`. */
				username?: string;
				/** The password of the `User`. */
				password?: string;
			};
		};
		default_image_attributes?: {
			/** The URL pointing to the default image of the Contact. */
			file_url?: string;
			/** Whether the image should be set as the default image of the Contact. */
			default?: boolean;
		};
	};
	'customFields.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			custom_field_type?: FleetioEqFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'customObjectTemplates.create': {
		custom_object_template: FleetioCustomObjectTemplateCreateParametersInput;
	};
	'customObjectTemplates.delete': {
		/** The id of the relevant record */
		id: string;
	};
	'customObjectTemplates.get': {
		/** The id or key of the relevant Custom Record. */
		id: string;
	};
	'customObjectTemplates.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			key?: FleetioEqFilterInput;
			name?: FleetioLikeEqFilterInput;
			enabled?: FleetioEqFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			name?: FleetioSortAscDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'customObjectTemplates.update': {
		/** The id of the relevant record */
		id: string;
		custom_object_template: {
			/** The singular display name of the template. */
			name?: string;
			/** The plural display name of the template. */
			plural_name?: string;
			/** The Fleetio icon name to use for this template. */
			icon_name?: string;
			/** Optional descriptive text for the template. */
			description?: string | null;
			/** Whether to enable the template. Enabling requires at least one custom field configured for the template. */
			enabled?: boolean;
		};
	};
	'customObjects.create': {
		/** The key of the Custom Records to create the object from. */
		key: string;
		custom_object: FleetioCustomObjectCreateParametersInput;
	};
	'customObjects.delete': {
		/** The id of the relevant record */
		id: string;
	};
	'customObjects.get': {
		/** The id of the relevant record */
		id: string;
	};
	'customObjects.list': {
		/** The key of the Custom Records to scope the returned records to. */
		key: string;
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'customObjects.update': {
		/** The id of the relevant record */
		id: string;
		custom_object: {
			/** The custom field values to update on the Custom Object. Allowed keys and value formats depend on the object's Custom Object Template. */
			custom_fields?: Record<string, FleetioJsonValue>;
		};
	};
	'equipment.archive': {
		/** The id of the relevant record */
		id: string;
	};
	'equipment.create': {
		/** The name for this Equipment. */
		name: string;
		/** The name of the brand which makes this Equipment. */
		brand?: string;
		/** The model name of this Equipment. */
		model?: string;
		/** The serial number of this Equipment. */
		serial_number?: string;
		type_id: FleetioIdInput;
		status_id: FleetioIdInput;
		group_id?: FleetioNullableIdInput;
		/** A pipe delimited group hierarchy. Ex: "Level 1|Level 2|Level 3". Where Level 1 is the parent of Level 2, and 2 is the parent of 3. Any missing nodes in the hierarchy will be created. */
		group_hierarchy?: string;
		purchase_vendor_id?: FleetioNullableIdInput;
		/** The price at which the Equipment was purchased. */
		purchase_price?: number;
		/** We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		purchase_date?: string;
		/** The date on which the Equipment warranty expires. */
		warranty_expiration_date?: string;
		/** Any comments about the purchase of this Equipment. */
		purchase_comments?: string;
		/** We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		in_service_date?: string;
		/** The estimated duration in months of the service life for this Equipment. */
		estimated_service_life?: number;
		/** The estimated resale price of this Equipment. */
		estimated_resale_price?: number;
		/** We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		out_of_service_date?: string;
		linked_vehicle_id?: FleetioNullableIdInput;
		assignee_id?: FleetioNullableIdInput;
		/** The default image URL for this Equipment. */
		default_image?: string | null;
		custom_fields?: FleetioCustomFieldsInput;
		/** An array of one or more document objects to add to the record. Follow our [Attaching Documents and Images](/docs/overview/attaching-documents-and-images) guide to upload to our third party storage provider in order to obtain `file_url`. */
		documents_attributes?: Array<{
			/** The name to give the file which will be shown in the UI. */
			name?: string;
			/** The URL obtained from our storage provider that points to the file. */
			file_url?: string;
			/** The MIME type of the file. For example, `application/pdf`. */
			file_mime_type?: string;
			/** The name of the file. */
			file_name?: string;
			/** The size of the file in bytes. */
			file_size?: number;
		}>;
		/** An array of one or more image objects to add to the record. Follow our [Attaching Documents and Images](/docs/overview/attaching-documents-and-images) guide to upload to our third party storage provider in order to obtain `file_url`. */
		images_attributes?: Array<{
			/** The name to give the image which will be shown in the UI. */
			name?: string;
			/** The URL obtained from our storage provider that points to the image. */
			file_url?: string;
			/** The MIME type of the image. For example, `image/png`. */
			file_mime_type?: string;
			/** The name of the image. */
			file_name?: string;
			/** The size of the image file in bytes. */
			file_size?: number;
		}>;
	};
	'equipment.delete': {
		/** The id of the relevant record */
		id: string;
	};
	'equipment.get': {
		/** The id of the relevant record */
		id: string;
	};
	'equipment.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			brand?: FleetioLikeEqFilterInput;
			name?: FleetioLikeEqFilterInput;
			model?: FleetioLikeEqFilterInput;
			serial_number?: FleetioLikeEqFilterInput;
			labels?: FleetioIncludeFilterInput;
			current_location_entry_id?: FleetioEqFilterInput;
			group_id?: FleetioEqFilterInput;
			in_service_date?: FleetioEqLtLteGtGteFilterInput;
			out_of_service_date?: FleetioEqLtLteGtGteFilterInput;
			purchase_date?: FleetioEqLtLteGtGteFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			in_service_date?: FleetioSortAscDescInput;
			out_of_service_date?: FleetioSortAscDescInput;
			purchase_date?: FleetioSortAscDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
			id?: FleetioSortAscDescDefaultDescInput;
		};
	};
	'equipment.restore': {
		/** The id of the relevant record */
		id: string;
	};
	'equipment.update': {
		/** The id of the relevant record */
		id: string;
		/** The name for this Equipment. */
		name?: string;
		/** The name of the brand which makes this Equipment. */
		brand?: string;
		/** The model name of this Equipment. */
		model?: string;
		/** The serial number of this Equipment. */
		serial_number?: string;
		type_id?: FleetioIdInput;
		status_id?: FleetioIdInput;
		group_id?: FleetioNullableIdInput;
		/** A pipe delimited group hierarchy. Ex: "Level 1|Level 2|Level 3". Where Level 1 is the parent of Level 2, and 2 is the parent of 3. Any missing nodes in the hierarchy will be created. */
		group_hierarchy?: string;
		purchase_vendor_id?: FleetioNullableIdInput;
		/** The price at which the Equipment was purchased. */
		purchase_price?: number;
		/** We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		purchase_date?: string;
		/** The date on which the Equipment warranty expires. */
		warranty_expiration_date?: string;
		/** Any comments about the purchase of this Equipment. */
		purchase_comments?: string;
		/** We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		in_service_date?: string;
		/** The estimated duration in months of the service life for this Equipment. */
		estimated_service_life?: number;
		/** The estimated resale price of this Equipment. */
		estimated_resale_price?: number;
		/** We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		out_of_service_date?: string;
		linked_vehicle_id?: FleetioNullableIdInput;
		assignee_id?: FleetioNullableIdInput;
		/** The default image URL for this Equipment. */
		default_image?: string | null;
		custom_fields?: FleetioCustomFieldsInput;
		/** An array of one or more document objects to add to the record. Follow our [Attaching Documents and Images](/docs/overview/attaching-documents-and-images) guide to upload to our third party storage provider in order to obtain `file_url`. */
		documents_attributes?: Array<{
			/** The name to give the file which will be shown in the UI. */
			name?: string;
			/** The URL obtained from our storage provider that points to the file. */
			file_url?: string;
			/** The MIME type of the file. For example, `application/pdf`. */
			file_mime_type?: string;
			/** The name of the file. */
			file_name?: string;
			/** The size of the file in bytes. */
			file_size?: number;
		}>;
		/** An array of one or more image objects to add to the record. Follow our [Attaching Documents and Images](/docs/overview/attaching-documents-and-images) guide to upload to our third party storage provider in order to obtain `file_url`. */
		images_attributes?: Array<{
			/** The name to give the image which will be shown in the UI. */
			name?: string;
			/** The URL obtained from our storage provider that points to the image. */
			file_url?: string;
			/** The MIME type of the image. For example, `image/png`. */
			file_mime_type?: string;
			/** The name of the image. */
			file_name?: string;
			/** The size of the image file in bytes. */
			file_size?: number;
		}>;
	};
	'equipmentAssignments.create': {
		/** The id of the relevant record */
		id: string;
		assignee_id: FleetioIdInput;
	};
	'equipmentAssignments.list': {
		/** The id of the relevant record */
		id: string;
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			contact_id?: FleetioEqFilterInput;
			ended_at?: FleetioLtLteGtGteFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			started_at?: FleetioSortAscDescInput;
			ended_at?: FleetioSortAscDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
			id?: FleetioSortAscDescDefaultDescInput;
		};
	};
	'equipmentAssignments.unassign': {
		/** The id of the relevant record */
		id: string;
	};
	'equipmentLocationEntries.create': {
		id: string;
		contact_id?: number | null;
		/** We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		date?: string;
		latitude?: number;
		longitude?: number;
	};
	'equipmentLocationEntries.delete': {
		equipment_id: string;
		id: string;
	};
	'equipmentLocationEntries.get': {
		equipment_id: string;
		id: string;
	};
	'equipmentLocationEntries.list': {
		id: string;
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			contact_id?: FleetioEqFilterInput;
			locatable_id?: FleetioEqFilterInput;
			locatable_type?: FleetioEqFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'equipmentLocationEntries.update': {
		equipment_id: string;
		id: string;
		contact_id?: number | null;
		/** We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		date?: string;
		latitude?: number;
		longitude?: number;
	};
	'equipmentStatuses.create': {
		/** The name of the Equipment Status. */
		name: string;
		/** Indicates whether this is the default Equipment Status applied to new Equipment. */
		default?: boolean;
		/** The color displayed in the UI for this Equipment Status. */
		color?: string;
	};
	'equipmentStatuses.delete': {
		/** The id of the relevant record */
		id: string;
	};
	'equipmentStatuses.get': {
		/** The id of the relevant record */
		id: string;
	};
	'equipmentStatuses.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			name?: FleetioLikeEqFilterInput;
			color?: FleetioEqFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'equipmentStatuses.update': {
		/** The id of the relevant record */
		id: string;
		/** The name of the Equipment Status. */
		name?: string;
		/** Indicates whether this is the default Equipment Status applied to new Equipment. */
		default?: boolean;
		/** The color displayed in the UI for this Equipment Status. */
		color?: string;
	};
	'equipmentTypes.create': {
		/** The name of the Equipment Type. */
		name: string;
		/** Indicates whether this is the default Equipment Type applied to new `Equipment`. */
		default?: boolean;
	};
	'equipmentTypes.delete': {
		/** The id of the relevant record */
		id: string;
	};
	'equipmentTypes.get': {
		/** The id of the relevant record */
		id: string;
	};
	'equipmentTypes.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			name?: FleetioLikeEqFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'equipmentTypes.update': {
		/** The id of the relevant record */
		id: string;
		/** The name of the Equipment Type. */
		name?: string;
		/** Indicates whether this is the default Equipment Type applied to new `Equipment`. */
		default?: boolean;
	};
	'expenseEntries.create': {
		vehicle_id: FleetioIdInput;
		expense_entry_type_id: FleetioIdInput;
		vendor_id?: FleetioIdInput;
		/** The total amount of this Expense Entry, in cents. */
		total_amount_cents: number;
		/** Date and time of the expense. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		occurred_at: string;
		/** Additional comments. */
		notes?: string;
		custom_fields?: FleetioCustomFieldsInput;
		/** An array of one or more document objects to add to the record. Follow our [Attaching Documents and Images](/docs/overview/attaching-documents-and-images) guide to upload to our third party storage provider in order to obtain `file_url`. */
		documents_attributes?: Array<{
			/** The name to give the file which will be shown in the UI. */
			name?: string;
			/** The URL obtained from our storage provider that points to the file. */
			file_url?: string;
			/** The MIME type of the file. For example, `application/pdf`. */
			file_mime_type?: string;
			/** The name of the file. */
			file_name?: string;
			/** The size of the file in bytes. */
			file_size?: number;
		}>;
		/** An array of one or more image objects to add to the record. Follow our [Attaching Documents and Images](/docs/overview/attaching-documents-and-images) guide to upload to our third party storage provider in order to obtain `file_url`. */
		images_attributes?: Array<{
			/** The name to give the image which will be shown in the UI. */
			name?: string;
			/** The URL obtained from our storage provider that points to the image. */
			file_url?: string;
			/** The MIME type of the image. For example, `image/png`. */
			file_mime_type?: string;
			/** The name of the image. */
			file_name?: string;
			/** The size of the image file in bytes. */
			file_size?: number;
		}>;
	};
	'expenseEntries.delete': {
		/** The id of the relevant record */
		id: string;
	};
	'expenseEntries.get': {
		/** The id of the relevant record */
		id: string;
	};
	'expenseEntries.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			vendor_id?: FleetioEqFilterInput;
			vehicle_id?: FleetioEqFilterInput;
			expense_entry_type_id?: FleetioEqFilterInput;
			occurred_at?: FleetioLtLteGtGteFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			occurred_at?: FleetioSortAscDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'expenseEntries.update': {
		/** The id of the relevant record */
		id: string;
		vehicle_id?: FleetioIdInput;
		expense_entry_type_id?: FleetioIdInput;
		vendor_id?: FleetioIdInput;
		/** The total amount of this Expense Entry, in cents. */
		total_amount_cents?: number;
		/** Date and time of the expense. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		occurred_at?: string;
		/** Additional comments. */
		notes?: string;
		custom_fields?: FleetioCustomFieldsInput;
		/** An array of one or more document objects to add to the record. Follow our [Attaching Documents and Images](/docs/overview/attaching-documents-and-images) guide to upload to our third party storage provider in order to obtain `file_url`. */
		documents_attributes?: Array<{
			/** The name to give the file which will be shown in the UI. */
			name?: string;
			/** The URL obtained from our storage provider that points to the file. */
			file_url?: string;
			/** The MIME type of the file. For example, `application/pdf`. */
			file_mime_type?: string;
			/** The name of the file. */
			file_name?: string;
			/** The size of the file in bytes. */
			file_size?: number;
		}>;
		/** An array of one or more image objects to add to the record. Follow our [Attaching Documents and Images](/docs/overview/attaching-documents-and-images) guide to upload to our third party storage provider in order to obtain `file_url`. */
		images_attributes?: Array<{
			/** The name to give the image which will be shown in the UI. */
			name?: string;
			/** The URL obtained from our storage provider that points to the image. */
			file_url?: string;
			/** The MIME type of the image. For example, `image/png`. */
			file_mime_type?: string;
			/** The name of the image. */
			file_name?: string;
			/** The size of the image file in bytes. */
			file_size?: number;
		}>;
	};
	'expenseEntryTypes.create': {
		/** The name of this Expense Entry Type. */
		name: string;
	};
	'expenseEntryTypes.delete': {
		/** The id of the relevant record */
		id: string;
	};
	'expenseEntryTypes.get': {
		/** The id of the relevant record */
		id: string;
	};
	'expenseEntryTypes.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			name?: FleetioLikeEqFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'expenseEntryTypes.update': {
		/** The id of the relevant record */
		id: string;
		/** The name of this Expense Entry Type. */
		name?: string;
	};
	'faultRules.create': {
		/** The diagnostic trouble code. */
		code: string;
		/** A short description about the problem. */
		description?: string;
		/** A short name for the alert. */
		name?: string;
	};
	'faultRules.delete': {
		/** The id of the relevant record */
		id: string;
	};
	'faultRules.get': {
		/** The id of the relevant record */
		id: string;
	};
	'faultRules.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			name?: FleetioLikeEqFilterInput;
			code?: FleetioEqFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'faultRules.update': {
		/** The id of the relevant record */
		id: string;
		/** The diagnostic trouble code. */
		code?: string;
		/** A short description about the problem. */
		description?: string;
		/** A short name for the alert. */
		name?: string;
	};
	'faults.create': {
		vehicle_id: FleetioIdInput;
		/** The diagnostic trouble code. Must correspond with an existing [Fault Rule](/docs/api/fault-rules). */
		code: string;
		/** The number of times this Fault has occurred. */
		count?: number;
		/** A short description about the problem. */
		description?: string;
		/** An external identifier for the Fault, if applicable. */
		external_id?: string;
		/** The date and time when the Fault last occurred. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		last_occurred_at?: string;
		/** The name or label for the Fault. */
		name?: string;
		/** The status of the Fault. */
		status?: 'open' | 'resolved' | 'ignored';
		/** The source or origin of the Fault. */
		source?: string;
	};
	'faults.delete': {
		/** The id of the relevant record */
		id: string;
	};
	'faults.get': {
		/** The id of the relevant record */
		id: string;
	};
	'faults.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			name?: FleetioLikeEqFilterInput;
			external_id?: FleetioEqFilterInput;
			fault_rule_id?: FleetioEqFilterInput;
			vehicle_id?: FleetioEqFilterInput;
			status_id?: FleetioIncludeFilterInput;
			code?: FleetioEqFilterInput;
			last_occurred_at?: FleetioLtLteGtGteFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			last_occurred_at?: FleetioSortAscDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'faults.update': {
		/** The id of the relevant record */
		id: string;
		vehicle_id?: FleetioIdInput;
		/** The diagnostic trouble code. Must correspond with an existing [Fault Rule](/docs/api/fault-rules). */
		code?: string;
		/** The number of times this Fault has occurred. */
		count?: number;
		/** A short description about the problem. */
		description?: string;
		/** An external identifier for the Fault, if applicable. */
		external_id?: string;
		/** The date and time when the Fault last occurred. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		last_occurred_at?: string;
		/** The name or label for the Fault. */
		name?: string;
		/** The status of the Fault. */
		status?: 'open' | 'resolved' | 'ignored';
		/** The source or origin of the Fault. */
		source?: string;
	};
	'fuelEntries.create': {
		vehicle_id: FleetioIdInput;
		/** The Fleetio `id` of the [Vendor](/docs/api/vendors) associated with this Fuel Entry. */
		vendor_id?: number;
		/** The Fleetio `id` of the [Fuel Type](/docs/api/fuel-types) associated with this Fuel Entry. */
		fuel_type_id?: number;
		/** We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		date: string;
		/** The fuel volume amount in US gallons. This field will _only_ be used if the [Vehicle](/docs/api/vehicles) is [configured to use US gallons](https://help.fleetio.com/s/article/Fuel-Settings#vehicle-settings), otherwise it will be ignored. Required when creating a Fuel Entry for a Vehicle whose… */
		us_gallons?: number;
		/** The fuel volume amount in UK gallons. This field will _only_ be used if the [Vehicle](/docs/api/vehicles) is [configured to use UK gallons](https://help.fleetio.com/s/article/Fuel-Settings#vehicle-settings), otherwise it will be ignored. Required when creating a Fuel Entry for a Vehicle whose… */
		uk_gallons?: number;
		/** The fuel volume amount in liters. This field will _only_ be used if the [Vehicle](/docs/api/vehicles) is [configured to use liters](https://help.fleetio.com/s/article/Fuel-Settings#vehicle-settings), otherwise it will be ignored. Required when creating a Fuel Entry for a Vehicle whose… */
		liters?: number;
		/** The unit price for the Vehicle's [configured volume unit](https://help.fleetio.com/s/article/Fuel-Settings#vehicle-settings). */
		price_per_volume_unit?: number;
		/** Each Fuel Entry requires an associated [Meter Entry](/docs/api/meter-entries). To change the meter value when updating a Fuel Entry, include the `id` of its `meter_entry`; an update without it ignores `meter_entry_attributes`. */
		meter_entry_attributes: {
			/** The `id` of the Fuel Entry's `meter_entry`. Required when updating a Fuel Entry. Leave it out when creating one, because the meter entry doesn't exist yet and the API returns 404. */
			id?: number;
			/** The value is the actual number on the meter that increments over time. The unit is determined by the [configured `meter_unit`](https://help.fleetio.com/s/article/Fuel-Settings#vehicle-settings) on the associated Vehicle. Required when creating a Fuel Entry. An update can leave it out to change… */
			value?: number;
			/** If you attempt to save a meter value, which is too high or too low, Fleetio's validation rules will reject it. If you need to bypass this validation, you may [mark an entry as void](https://help.fleetio.com/s/article/Meter-Entry-Mark-As-Void-Unmark-As-Void). */
			void?: boolean;
		};
		/** A reference number or identifier for this Fuel Entry. This field is often used to store a receipt number or other unique identifier. */
		reference?: string;
		/** Indicates whether this Fuel Entry is a partial fill-up. Partial fill-ups are used to record Fuel Entries that are not full fill-ups. This field is `false` if not provided. */
		partial?: boolean;
		/** Indicates whether this Fuel Entry is personal. Personal Fuel Entries are used to record fuel purchases that are not associated with a specific Vehicle or Equipment. This field is `false` if not provided. */
		personal?: boolean;
		custom_fields?: FleetioCustomFieldsInput;
		/** An array of one or more document objects to add to the record. Follow our [Attaching Documents and Images](/docs/overview/attaching-documents-and-images) guide to upload to our third party storage provider in order to obtain `file_url`. */
		documents_attributes?: Array<{
			/** The name to give the file which will be shown in the UI. */
			name?: string;
			/** The URL obtained from our storage provider that points to the file. */
			file_url?: string;
			/** The MIME type of the file. For example, `application/pdf`. */
			file_mime_type?: string;
			/** The name of the file. */
			file_name?: string;
			/** The size of the file in bytes. */
			file_size?: number;
		}>;
		/** An array of one or more image objects to add to the record. Follow our [Attaching Documents and Images](/docs/overview/attaching-documents-and-images) guide to upload to our third party storage provider in order to obtain `file_url`. */
		images_attributes?: Array<{
			/** The name to give the image which will be shown in the UI. */
			name?: string;
			/** The URL obtained from our storage provider that points to the image. */
			file_url?: string;
			/** The MIME type of the image. For example, `image/png`. */
			file_mime_type?: string;
			/** The name of the image. */
			file_name?: string;
			/** The size of the image file in bytes. */
			file_size?: number;
		}>;
	};
	'fuelEntries.delete': {
		/** The id of the relevant record */
		id: string;
	};
	'fuelEntries.get': {
		/** The id of the relevant record */
		id: string;
	};
	'fuelEntries.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			external_id?: FleetioLikeEqFilterInput;
			vehicle_id?: FleetioEqFilterInput;
			vendor_id?: FleetioEqFilterInput;
			date?: FleetioLtLteGtGteFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			date?: FleetioSortAscDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'fuelEntries.update': {
		/** The id of the relevant record */
		id: string;
		vehicle_id?: FleetioIdInput;
		/** The Fleetio `id` of the [Vendor](/docs/api/vendors) associated with this Fuel Entry. */
		vendor_id?: number;
		/** The Fleetio `id` of the [Fuel Type](/docs/api/fuel-types) associated with this Fuel Entry. */
		fuel_type_id?: number;
		/** We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		date?: string;
		/** The fuel volume amount in US gallons. This field will _only_ be used if the [Vehicle](/docs/api/vehicles) is [configured to use US gallons](https://help.fleetio.com/s/article/Fuel-Settings#vehicle-settings), otherwise it will be ignored. Required when creating a Fuel Entry for a Vehicle whose… */
		us_gallons?: number;
		/** The fuel volume amount in UK gallons. This field will _only_ be used if the [Vehicle](/docs/api/vehicles) is [configured to use UK gallons](https://help.fleetio.com/s/article/Fuel-Settings#vehicle-settings), otherwise it will be ignored. Required when creating a Fuel Entry for a Vehicle whose… */
		uk_gallons?: number;
		/** The fuel volume amount in liters. This field will _only_ be used if the [Vehicle](/docs/api/vehicles) is [configured to use liters](https://help.fleetio.com/s/article/Fuel-Settings#vehicle-settings), otherwise it will be ignored. Required when creating a Fuel Entry for a Vehicle whose… */
		liters?: number;
		/** The unit price for the Vehicle's [configured volume unit](https://help.fleetio.com/s/article/Fuel-Settings#vehicle-settings). */
		price_per_volume_unit?: number;
		/** Each Fuel Entry requires an associated [Meter Entry](/docs/api/meter-entries). To change the meter value when updating a Fuel Entry, include the `id` of its `meter_entry`; an update without it ignores `meter_entry_attributes`. */
		meter_entry_attributes?: {
			/** The `id` of the Fuel Entry's `meter_entry`. Required when updating a Fuel Entry. Leave it out when creating one, because the meter entry doesn't exist yet and the API returns 404. */
			id?: number;
			/** The value is the actual number on the meter that increments over time. The unit is determined by the [configured `meter_unit`](https://help.fleetio.com/s/article/Fuel-Settings#vehicle-settings) on the associated Vehicle. Required when creating a Fuel Entry. An update can leave it out to change… */
			value?: number;
			/** If you attempt to save a meter value, which is too high or too low, Fleetio's validation rules will reject it. If you need to bypass this validation, you may [mark an entry as void](https://help.fleetio.com/s/article/Meter-Entry-Mark-As-Void-Unmark-As-Void). */
			void?: boolean;
		};
		/** A reference number or identifier for this Fuel Entry. This field is often used to store a receipt number or other unique identifier. */
		reference?: string;
		/** Indicates whether this Fuel Entry is a partial fill-up. Partial fill-ups are used to record Fuel Entries that are not full fill-ups. This field is `false` if not provided. */
		partial?: boolean;
		/** Indicates whether this Fuel Entry is personal. Personal Fuel Entries are used to record fuel purchases that are not associated with a specific Vehicle or Equipment. This field is `false` if not provided. */
		personal?: boolean;
		custom_fields?: FleetioCustomFieldsInput;
		/** An array of one or more document objects to add to the record. Follow our [Attaching Documents and Images](/docs/overview/attaching-documents-and-images) guide to upload to our third party storage provider in order to obtain `file_url`. */
		documents_attributes?: Array<{
			/** The name to give the file which will be shown in the UI. */
			name?: string;
			/** The URL obtained from our storage provider that points to the file. */
			file_url?: string;
			/** The MIME type of the file. For example, `application/pdf`. */
			file_mime_type?: string;
			/** The name of the file. */
			file_name?: string;
			/** The size of the file in bytes. */
			file_size?: number;
		}>;
		/** An array of one or more image objects to add to the record. Follow our [Attaching Documents and Images](/docs/overview/attaching-documents-and-images) guide to upload to our third party storage provider in order to obtain `file_url`. */
		images_attributes?: Array<{
			/** The name to give the image which will be shown in the UI. */
			name?: string;
			/** The URL obtained from our storage provider that points to the image. */
			file_url?: string;
			/** The MIME type of the image. For example, `image/png`. */
			file_mime_type?: string;
			/** The name of the image. */
			file_name?: string;
			/** The size of the image file in bytes. */
			file_size?: number;
		}>;
	};
	'fuelTypes.create': {
		/** The name of the Fuel Type. Must be unique. */
		name: string;
	};
	'fuelTypes.delete': {
		/** The id of the relevant record */
		id: string;
	};
	'fuelTypes.get': {
		/** The id of the relevant record */
		id: string;
	};
	'fuelTypes.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			name?: FleetioLikeEqFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'fuelTypes.update': {
		/** The id of the relevant record */
		id: string;
		/** The name of the Fuel Type. Must be unique. */
		name?: string;
	};
	'groups.create': {
		name: string;
		/** Indicates whether this Group is the default Group. */
		default?: boolean;
		parent_id?: FleetioIdInput;
		/** Create Group(s) from a pipe delimited hierarchy string. Will start from the end of the string and create the necessary Groups to produce the desired hierarchy. */
		hierarchy?: string;
	};
	'groups.delete': {
		/** The id of the relevant record */
		id: string;
	};
	'groups.get': {
		/** The id of the relevant record */
		id: string;
	};
	'groups.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			name?: FleetioLikeEqFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'groups.update': {
		/** The id of the relevant record */
		id: string;
		name?: string;
		/** Indicates whether this Group is the default Group. */
		default?: boolean;
		parent_id?: FleetioIdInput;
		/** Create Group(s) from a pipe delimited hierarchy string. Will start from the end of the string and create the necessary Groups to produce the desired hierarchy. */
		hierarchy?: string;
	};
	'imports.getResults': {
		/** The Id of an existing `Import`. */
		id: string;
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			status?: FleetioIncludeFilterInput;
		};
	};
	'imports.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			status?: FleetioIncludeFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'inspectionForms.get': {
		/** The id of the relevant record */
		id: string;
	};
	'inspectionForms.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			title?: FleetioLikeEqFilterInput;
			color?: FleetioEqFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'inspectionSchedules.get': {
		/** The id of the relevant record */
		id: string;
		/** Includes `upcoming_occurrences` for this schedule, if any. */
		include_occurrences?: number;
	};
	'inspectionSchedules.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			vehicle_id?: FleetioEqFilterInput;
			inspection_form_id?: FleetioEqFilterInput;
			active?: FleetioEqFilterInput;
			inspection_schedule_status?: FleetioInspectionScheduleStatusFilterInput;
			last_inspected_at?: FleetioLtLteGtGteFilterInput;
			last_sent_at?: FleetioLtLteGtGteFilterInput;
			next_due_at?: FleetioLtLteGtGteFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			last_inspected_at?: FleetioSortAscDescInput;
			last_sent_at?: FleetioSortAscDescInput;
			next_due_at?: FleetioSortAscDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'inventoryAdjustmentReasons.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			name?: FleetioLikeEqFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'inventoryJournalEntries.create': {
		/** The quantity adjustment to be made to the `Part`'s count. */
		adjustment_quantity?: number;
		/** The ID of the [Inventory Adjustment Reason](/docs/api/inventory-adjustment-reasons) associated with the entry. */
		inventory_adjustment_reason_id: number;
		/** The current quantity of the `Part` after adjustments. */
		current_quantity?: number;
		/** The ID of the `Part` associated with the entry. */
		part_id: number;
		/** This ID refers to the details of the `Part` at a specific `Part Location`. You can send a GET request to `https://secure.fleetio.com/api/v1/parts/:id` to get any `part_location_detail_id`(s) for a `Part`. The `id` attribute under the `part_locations` object is the value that corresponds to this… */
		part_location_detail_id: number;
		comments_attributes?: Array<FleetioCommentsAttributesInput>;
	};
	'inventoryJournalEntries.get': {
		/** The id of the relevant record */
		id: string;
	};
	'inventoryJournalEntries.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			adjustment_type?: FleetioIncludeFilterInput;
			user_id?: FleetioEqFilterInput;
			part_id?: FleetioEqFilterInput;
			part_location_detail_id?: FleetioEqFilterInput;
			transfer_part_location_id?: FleetioEqFilterInput;
			inventory_adjustment_reason_id?: FleetioEqFilterInput;
			purchase_order_line_item_id?: FleetioEqFilterInput;
			work_order_id?: FleetioEqFilterInput;
			vendor_id?: FleetioEqFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'issuePriorities.get': {
		/** The id of the relevant record */
		id: string;
	};
	'issuePriorities.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			name?: FleetioLikeEqFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'issues.close': {
		/** The id of the relevant record */
		id: string;
		/** A note to add to the Issue when it is closed. */
		note: string;
	};
	'issues.create': {
		/** The ID of the asset associated with the Issue. */
		asset_id: number;
		/** The type of the asset associated with the Issue. */
		asset_type: 'Vehicle' | 'Equipment';
		/** A short summary of the Issue. */
		summary: string;
		/** A longer description of the Issue. */
		description?: string;
		/** The id of the `Contact` who reported this Issue. */
		reported_by_id?: number;
		/** The date and time this Issue is reported. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		reported_at: string;
		/** The id of the associated `IssuePriority` for this Issue. */
		issue_priority_id?: number;
		/** A unique identifier for the Issue. */
		number?: number;
		/** The date on which this Issue should be resolved by. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		due_date?: string;
		/** The meter value at which this Issue should be resolved by. */
		due_meter_value?: number;
		/** The secondary meter value at which this Issue should be resolved by. */
		due_secondary_meter_value?: number;
		/** The id of the `Fault` associated with this Issue. */
		fault_id?: number;
		custom_fields?: FleetioCustomFieldsInput;
		/** An Issue may be associated with a [Meter Entry](/docs/api/meter-entries). */
		meter_entry_attributes?: {
			/** The value is the actual number on the meter that increments over time. The unit is determined by the [configured `meter_unit`](https://help.fleetio.com/s/article/Fuel-Settings#vehicle-settings) on the associated Vehicle. */
			value?: number;
			/** If you attempt to save a meter value, which is too high or too low, Fleetio's validation rules will reject it. If you need to bypass this validation, you may [mark an entry as void](https://help.fleetio.com/s/article/Meter-Entry-Mark-As-Void-Unmark-As-Void). */
			void?: boolean;
		};
		/** An Issue may be associated with a secondary [Meter Entry](/docs/api/meter-entries). */
		secondary_meter_entry_attributes?: {
			/** The value is the actual number on the meter that increments over time. The unit is determined by the [configured `meter_unit`](https://help.fleetio.com/s/article/Fuel-Settings#vehicle-settings) on the associated Vehicle. */
			value?: number;
			/** If you attempt to save a meter value, which is too high or too low, Fleetio's validation rules will reject it. If you need to bypass this validation, you may [mark an entry as void](https://help.fleetio.com/s/article/Meter-Entry-Mark-As-Void-Unmark-As-Void). */
			void?: boolean;
		};
		comments_attributes?: Array<FleetioCommentsAttributesInput>;
		/** An array of one or more document objects to add to the record. Follow our [Attaching Documents and Images](/docs/overview/attaching-documents-and-images) guide to upload to our third party storage provider in order to obtain `file_url`. */
		documents_attributes?: Array<{
			/** The name to give the file which will be shown in the UI. */
			name?: string;
			/** The URL obtained from our storage provider that points to the file. */
			file_url?: string;
			/** The MIME type of the file. For example, `application/pdf`. */
			file_mime_type?: string;
			/** The name of the file. */
			file_name?: string;
			/** The size of the file in bytes. */
			file_size?: number;
		}>;
		/** An array of one or more image objects to add to the record. Follow our [Attaching Documents and Images](/docs/overview/attaching-documents-and-images) guide to upload to our third party storage provider in order to obtain `file_url`. */
		images_attributes?: Array<{
			/** The name to give the image which will be shown in the UI. */
			name?: string;
			/** The URL obtained from our storage provider that points to the image. */
			file_url?: string;
			/** The MIME type of the image. For example, `image/png`. */
			file_mime_type?: string;
			/** The name of the image. */
			file_name?: string;
			/** The size of the image file in bytes. */
			file_size?: number;
		}>;
		/** An array of ids of assigned `Contacts` related to the Issue. */
		assigned_contact_ids?: Array<number>;
		label_ids?: Array<number>;
	};
	'issues.delete': {
		/** The id of the relevant record */
		id: string;
	};
	'issues.get': {
		/** The id of the relevant record */
		id: string;
		/** A comma-separated list of additional attributes to include in the response. */
		includes?:
			| 'asset'
			| 'comments'
			| 'custom_fields'
			| 'documents'
			| 'images'
			| 'labels';
	};
	'issues.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			number?: FleetioEqFilterInput;
			reported_by_id?: FleetioEqFilterInput;
			assigned_contact_ids?: FleetioIncludeFilterInput;
			vehicle_id?: FleetioEqFilterInput;
			equipment_id?: FleetioEqFilterInput;
			labels?: FleetioIncludeFilterInput;
			state?: FleetioEqFilterInput;
			due_date?: FleetioEqLtLteGtGteFilterInput;
			resolved_at?: FleetioLtLteGtGteFilterInput;
			reported_at?: FleetioLtLteGtGteFilterInput;
			closed_at?: FleetioLtLteGtGteFilterInput;
			reopened_at?: FleetioLtLteGtGteFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			due_date?: FleetioSortAscDescInput;
			resolved_at?: FleetioSortAscDescInput;
			reported_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
			created_at?: FleetioSortAscDescInput;
			id?: FleetioSortAscDescDefaultDescInput;
		};
	};
	'issues.reopen': {
		/** The id of the relevant record */
		id: string;
	};
	'issues.resolve': {
		/** The id of the relevant record */
		id: string;
		/** A note to add to the Issue when it is resolved. */
		note: string;
	};
	'issues.update': {
		/** The id of the relevant record */
		id: string;
		/** The ID of the asset associated with the Issue. */
		asset_id?: number;
		/** The type of the asset associated with the Issue. */
		asset_type?: 'Vehicle' | 'Equipment';
		/** A short summary of the Issue. */
		summary?: string;
		/** A longer description of the Issue. */
		description?: string;
		/** The id of the `Contact` who reported this Issue. */
		reported_by_id?: number;
		/** The date and time this Issue is reported. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		reported_at?: string;
		/** The id of the associated `IssuePriority` for this Issue. */
		issue_priority_id?: number;
		/** A unique identifier for the Issue. */
		number?: number;
		/** The date on which this Issue should be resolved by. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		due_date?: string;
		/** The meter value at which this Issue should be resolved by. */
		due_meter_value?: number;
		/** The secondary meter value at which this Issue should be resolved by. */
		due_secondary_meter_value?: number;
		/** The id of the `Fault` associated with this Issue. */
		fault_id?: number;
		custom_fields?: FleetioCustomFieldsInput;
		/** An Issue may be associated with a [Meter Entry](/docs/api/meter-entries). */
		meter_entry_attributes?: {
			/** The value is the actual number on the meter that increments over time. The unit is determined by the [configured `meter_unit`](https://help.fleetio.com/s/article/Fuel-Settings#vehicle-settings) on the associated Vehicle. */
			value?: number;
			/** If you attempt to save a meter value, which is too high or too low, Fleetio's validation rules will reject it. If you need to bypass this validation, you may [mark an entry as void](https://help.fleetio.com/s/article/Meter-Entry-Mark-As-Void-Unmark-As-Void). */
			void?: boolean;
		};
		/** An Issue may be associated with a secondary [Meter Entry](/docs/api/meter-entries). */
		secondary_meter_entry_attributes?: {
			/** The value is the actual number on the meter that increments over time. The unit is determined by the [configured `meter_unit`](https://help.fleetio.com/s/article/Fuel-Settings#vehicle-settings) on the associated Vehicle. */
			value?: number;
			/** If you attempt to save a meter value, which is too high or too low, Fleetio's validation rules will reject it. If you need to bypass this validation, you may [mark an entry as void](https://help.fleetio.com/s/article/Meter-Entry-Mark-As-Void-Unmark-As-Void). */
			void?: boolean;
		};
		comments_attributes?: Array<FleetioCommentsAttributesInput>;
		/** An array of one or more document objects to add to the record. Follow our [Attaching Documents and Images](/docs/overview/attaching-documents-and-images) guide to upload to our third party storage provider in order to obtain `file_url`. */
		documents_attributes?: Array<{
			/** The name to give the file which will be shown in the UI. */
			name?: string;
			/** The URL obtained from our storage provider that points to the file. */
			file_url?: string;
			/** The MIME type of the file. For example, `application/pdf`. */
			file_mime_type?: string;
			/** The name of the file. */
			file_name?: string;
			/** The size of the file in bytes. */
			file_size?: number;
		}>;
		/** An array of one or more image objects to add to the record. Follow our [Attaching Documents and Images](/docs/overview/attaching-documents-and-images) guide to upload to our third party storage provider in order to obtain `file_url`. */
		images_attributes?: Array<{
			/** The name to give the image which will be shown in the UI. */
			name?: string;
			/** The URL obtained from our storage provider that points to the image. */
			file_url?: string;
			/** The MIME type of the image. For example, `image/png`. */
			file_mime_type?: string;
			/** The name of the image. */
			file_name?: string;
			/** The size of the image file in bytes. */
			file_size?: number;
		}>;
		/** An array of ids of assigned `Contacts` related to the Issue. */
		assigned_contact_ids?: Array<number>;
		label_ids?: Array<number>;
	};
	'labels.create': {
		/** The name of the Label. This is the value that will be shown on a tagged record. */
		name: string;
	};
	'labels.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			name?: FleetioLikeEqFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
		};
	};
	'meterEntries.create': {
		vehicle_id: FleetioIdInput;
		/** The value of the meter. The unit can be configured at the `Account` level, or overridden at the `Vehicle` level. */
		value: number;
		/** Meter Entries must follow the correct sequence, incrementing in value by date. For each entry, Fleetio validates to ensure that the value falls between any entries logged before and/or after. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		date: string;
		/** Whether to mark this Meter Entry void or not. See [Voiding Meter Entries](https://help.fleetio.com/s/article/Meter-Entry-Mark-As-Void-Unmark-As-Void). */
		void?: boolean;
		/** If this is a secondary meter reading, use this field. If the vehicle's secondary meter is disabled, secondary meter values will be hidden in the web and mobile views until enabled. */
		meter_type?: 'secondary' | null;
	};
	'meterEntries.delete': {
		/** The id of the relevant record */
		id: string;
	};
	'meterEntries.get': {
		/** The id of the relevant record */
		id: string;
	};
	'meterEntries.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			category?: FleetioIncludeFilterInput;
			meterable_type?: FleetioIncludeFilterInput;
			meterable_id?: FleetioEqFilterInput;
			vehicle_id?: FleetioEqFilterInput;
			date?: FleetioEqLtLteGtGteFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			date?: FleetioSortAscDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'meterEntries.update': {
		/** The id of the relevant record */
		id: string;
		vehicle_id?: FleetioIdInput;
		/** The value of the meter. The unit can be configured at the `Account` level, or overridden at the `Vehicle` level. */
		value?: number;
		/** Meter Entries must follow the correct sequence, incrementing in value by date. For each entry, Fleetio validates to ensure that the value falls between any entries logged before and/or after. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		date?: string;
		/** Whether to mark this Meter Entry void or not. See [Voiding Meter Entries](https://help.fleetio.com/s/article/Meter-Entry-Mark-As-Void-Unmark-As-Void). */
		void?: boolean;
		/** If this is a secondary meter reading, use this field. If the vehicle's secondary meter is disabled, secondary meter values will be hidden in the web and mobile views until enabled. */
		meter_type?: 'secondary' | null;
	};
	'motorPoolReservations.approve': {
		/** The id of the relevant record */
		id: string;
		/** The ID of the Vehicle to assign to this reservation. */
		vehicle_id: FleetioIdInput;
		/** The purpose or justification for the vehicle reservation. */
		reason_for_trip?: string | null;
		/** The date and time when the vehicle is picked up from the motor pool. */
		pick_up_at?: string;
		/** The date and time when the vehicle is dropped off at the motor pool. */
		drop_off_at?: string;
		custom_fields?: FleetioCustomFieldsInput;
		/** The rate line items for this Motor Pool Reservation. Include an `id` to update an existing line item, omit it to add a new one, or set `_destroy` to remove one. */
		motor_pool_reservation_line_items_attributes?: FleetioMotorPoolReservationLineItemsAttributesInput;
	};
	'motorPoolReservations.cancel': {
		/** The id of the relevant record */
		id: string;
		/** The reason for cancelation. */
		canceled_reason: string;
	};
	'motorPoolReservations.checkOut': {
		/** The id of the relevant record */
		id: string;
		/** The starting and ending meter readings for the Vehicle Assignment created for this reservation. */
		vehicle_assignment?: FleetioMotorPoolReservationVehicleAssignmentAttributesInput;
	};
	'motorPoolReservations.complete': {
		/** The id of the relevant record */
		id: string;
		/** The purpose or justification for the vehicle reservation. */
		reason_for_trip?: string | null;
		/** The date and time when the vehicle is picked up from the motor pool. */
		pick_up_at?: string;
		/** The date and time when the vehicle is dropped off at the motor pool. */
		drop_off_at?: string;
		custom_fields?: FleetioCustomFieldsInput;
		/** The rate line items for this Motor Pool Reservation. Include an `id` to update an existing line item, omit it to add a new one, or set `_destroy` to remove one. */
		motor_pool_reservation_line_items_attributes?: FleetioMotorPoolReservationLineItemsAttributesInput;
		/** Meter readings for the Vehicle Assignment created for this reservation. */
		vehicle_assignment?: FleetioMotorPoolReservationVehicleAssignmentAttributesInput;
	};
	'motorPoolReservations.create': {
		/** The IDs of any Vehicle types associated with this Motor Pool Reservation. */
		vehicle_type_ids: Array<FleetioIdInput>;
		motor_pool_id: FleetioIdInput;
		contact_id: FleetioIdInput;
		/** The purpose or justification for the vehicle reservation. */
		reason_for_trip?: string | null;
		/** The date and time when the vehicle is picked up from the motor pool. */
		pick_up_at: string;
		/** The date and time when the vehicle is dropped off at the motor pool. */
		drop_off_at: string;
		custom_fields?: FleetioCustomFieldsInput;
	};
	'motorPoolReservations.deny': {
		/** The id of the relevant record */
		id: string;
		/** The reason for denial. */
		denied_reason: string;
	};
	'motorPoolReservations.get': {
		/** The id of the relevant record */
		id: string;
	};
	'motorPoolReservations.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. If you have configured custom fields, these will be filterable using the custom field key with the prefix `custom_field_`, and support `like` and `eq` operations. */
		filter?: {
			contact_id?: FleetioEqFilterInput;
			status?: FleetioEqFilterInput;
			motor_pool_id?: FleetioEqFilterInput;
			pick_up_at?: FleetioLtLteGtGteFilterInput;
			drop_off_at?: FleetioLtLteGtGteFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			pick_up_at?: FleetioSortAscDescInput;
			drop_off_at?: FleetioSortAscDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'motorPoolReservations.return': {
		/** The id of the relevant record */
		id: string;
		/** The ending meter reading, and an optional correction to the starting meter reading, for the Vehicle Assignment linked to this reservation. */
		vehicle_assignment?: FleetioMotorPoolReservationVehicleAssignmentAttributesInput;
	};
	'motorPoolReservations.update': {
		/** The id of the relevant record */
		id: string;
		/** The IDs of any Vehicle types associated with this Motor Pool Reservation. Only accepted while `status` is `requested`. */
		vehicle_type_ids?: Array<FleetioIdInput>;
		/** Only accepted while `status` is `requested`. */
		motor_pool_id?: FleetioIdInput;
		/** The ID of the Contact assigned as the operator. Only accepted from users who can manage reservations, and only while `status` is `requested` or `approved`. Ignored otherwise. */
		contact_id?: FleetioIdInput;
		/** The purpose or justification for the vehicle reservation. */
		reason_for_trip?: string | null;
		/** The date and time when the vehicle is picked up from the motor pool. */
		pick_up_at?: string;
		/** The date and time when the vehicle is dropped off at the motor pool. */
		drop_off_at?: string;
		/** The ID of the Vehicle assigned to this reservation. Only accepted while `status` is `approved` — the assigned Vehicle can no longer be changed once the reservation has been checked out. */
		vehicle_id?: FleetioIdInput;
		/** The rate line items for this Motor Pool Reservation. Only accepted once `status` is `approved` or later. Include an `id` to update an existing line item, omit it to add a new one, or set `_destroy` to remove one. */
		motor_pool_reservation_line_items_attributes?: FleetioMotorPoolReservationLineItemsAttributesInput;
		/** Meter readings for the Vehicle Assignment created when this reservation was approved. Only accepted once `status` is `approved` or later. */
		vehicle_assignment?: FleetioMotorPoolReservationVehicleAssignmentAttributesInput;
		custom_fields?: FleetioCustomFieldsInput;
	};
	'partLocationDetailInventorySets.list': {
		/** The id of the `PartLocationDetail` for the Inventory Sets returned. */
		id: string;
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			purchase_order_line_item_id?: FleetioEqFilterInput;
			added_at?: FleetioLtLteGtGteFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			added_at?: FleetioSortAscDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'partLocationDetails.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			part_id?: FleetioEqFilterInput;
			part_location_id?: FleetioEqFilterInput;
			part_number_or_description?: FleetioLikeFilterInput;
			active?: FleetioBooleanFilterInput;
			track_inventory?: FleetioBooleanFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'partLocations.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			name?: FleetioLikeEqFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'parts.archive': {
		/** The id of the relevant record */
		id: string;
	};
	'parts.create': {
		description?: string;
		/** The part number from this Part's manufacturer. */
		manufacturer_part_number?: string;
		measurement_unit_id?: FleetioIdInput;
		/** The name of the measurement unit. If the measurement unit does not exist, it will be ignored. */
		measurement_unit_name?: string;
		/** The part number to be used for this Part within Fleetio. Must be unique. Does not have to be the same as the manufacturer's part number. */
		number: string;
		part_category_id?: FleetioIdInput;
		/** The name of the part category. If the part category does not exist, it will be created. */
		part_category_name?: string;
		part_manufacturer_id?: FleetioIdInput;
		/** The name of the part manufacturer. If the part manufacturer does not exist, it will be created. */
		part_manufacturer_name?: string;
		/** The cost per unit of this Part, which will be interpreted as dollars, or dollars and cents. May be sent as a string, integer, or float. Value may be up to two decimal places. */
		unit_cost?: number;
		/** The Universal Product Code for this Part. Must be unique. */
		upc?: string;
		/** :::info `tire_config_attributes` are available to accounts on [Premium](https://www.fleetio.com/pricing/plan-comparison) plans ::: Parts that have a Part Category where `tire_category` is `true` can have a TireConfg which are tire-specific Part attributes. */
		tire_config_attributes?: {
			id?: FleetioIdInput;
			/** Aspect ratio of tire. */
			aspect_ratio?: number;
			/** Rim diameter of tire. */
			rim_diameter?: number;
			/** Load index of tire. */
			load_index?: number;
			/** Metric type of tire. */
			metric_type?: 'EU' | 'P' | 'HL' | 'T' | 'LT' | 'C' | 'ST';
			/** Width of tire. */
			width?: number;
			/** Construction type of tire. */
			construction?: 'B' | 'R' | 'D';
			/** Speed rating of tire. */
			speed_rating?:
				| 'A1'
				| 'A2'
				| 'A3'
				| 'A4'
				| 'A5'
				| 'A6'
				| 'A7'
				| 'A8'
				| 'B'
				| 'C'
				| 'D'
				| 'E'
				| 'F'
				| 'G'
				| 'H'
				| 'J'
				| 'K'
				| 'L'
				| 'M'
				| 'N'
				| 'P'
				| 'Q'
				| 'R'
				| 'S'
				| 'T'
				| 'U'
				| 'V'
				| 'W'
				| 'Y';
			/** Tread depth of tire in /32" when new, as specified by the manufacturer. */
			factory_tread_depth?: number;
			/** The legal minimum tread depth, in /32". */
			minimum_tread_depth?: number;
			/** The Life Expectancy or “Warranty” of a tire is the expected meter range, usually measured in miles, of a given tire as specified by the manufacturer. */
			life_expectancy?: number;
		};
		custom_fields?: FleetioCustomFieldsInput;
		/** An array of one or more document objects to add to the record. Follow our [Attaching Documents and Images](/docs/overview/attaching-documents-and-images) guide to upload to our third party storage provider in order to obtain `file_url`. */
		documents_attributes?: Array<{
			/** The name to give the file which will be shown in the UI. */
			name?: string;
			/** The URL obtained from our storage provider that points to the file. */
			file_url?: string;
			/** The MIME type of the file. For example, `application/pdf`. */
			file_mime_type?: string;
			/** The name of the file. */
			file_name?: string;
			/** The size of the file in bytes. */
			file_size?: number;
		}>;
		/** An array of one or more image objects to add to the record. Follow our [Attaching Documents and Images](/docs/overview/attaching-documents-and-images) guide to upload to our third party storage provider in order to obtain `file_url`. */
		images_attributes?: Array<{
			/** The name to give the image which will be shown in the UI. */
			name?: string;
			/** The URL obtained from our storage provider that points to the image. */
			file_url?: string;
			/** The MIME type of the image. For example, `image/png`. */
			file_mime_type?: string;
			/** The name of the image. */
			file_name?: string;
			/** The size of the image file in bytes. */
			file_size?: number;
		}>;
	};
	'parts.delete': {
		/** The id of the relevant record */
		id: string;
	};
	'parts.get': {
		/** The id of the relevant record */
		id: string;
		/** Whether each entry in `cross_reference_members` carries its per-Part-Location stock in `part_location_details`, and whether the list is narrowed to the members holding stock. Omitting this parameter returns the same body as passing `false`. */
		with_cross_reference_member_locations?: boolean;
		/** Which Part Locations to read, when `with_cross_reference_member_locations` is `true`. A member is returned only if it holds stock at one of these Part Locations, and it carries those Part Locations alone in `part_location_details`. Omit to read every Part Location the current API credentials can… */
		'part_location_id[]'?: Array<number>;
	};
	'parts.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			manufacturer_part_number?: FleetioLikeEqFilterInput;
			number?: FleetioLikeEqFilterInput;
			upc?: FleetioEqFilterInput;
			part_category_id?: FleetioEqFilterInput;
			part_manufacturer_id?: FleetioEqFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'parts.listArchived': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			manufacturer_part_number?: FleetioLikeEqFilterInput;
			number?: FleetioLikeEqFilterInput;
			upc?: FleetioEqFilterInput;
			part_category_id?: FleetioEqFilterInput;
			part_manufacturer_id?: FleetioEqFilterInput;
		};
	};
	'parts.restore': {
		/** The id of the relevant record */
		id: string;
	};
	'parts.update': {
		/** The id of the relevant record */
		id: string;
		description?: string;
		/** The part number from this Part's manufacturer. */
		manufacturer_part_number?: string;
		measurement_unit_id?: FleetioIdInput;
		/** The name of the measurement unit. If the measurement unit does not exist, it will be ignored. */
		measurement_unit_name?: string;
		/** The part number to be used for this Part within Fleetio. Must be unique. Does not have to be the same as the manufacturer's part number. */
		number?: string;
		part_category_id?: FleetioIdInput;
		/** The name of the part category. If the part category does not exist, it will be created. */
		part_category_name?: string;
		part_manufacturer_id?: FleetioIdInput;
		/** The name of the part manufacturer. If the part manufacturer does not exist, it will be created. */
		part_manufacturer_name?: string;
		/** The cost per unit of this Part, which will be interpreted as dollars, or dollars and cents. May be sent as a string, integer, or float. Value may be up to two decimal places. */
		unit_cost?: number;
		/** The Universal Product Code for this Part. Must be unique. */
		upc?: string;
		/** :::info `tire_config_attributes` are available to accounts on [Premium](https://www.fleetio.com/pricing/plan-comparison) plans ::: Parts that have a Part Category where `tire_category` is `true` can have a TireConfg which are tire-specific Part attributes. */
		tire_config_attributes?: {
			id?: FleetioIdInput;
			/** Aspect ratio of tire. */
			aspect_ratio?: number;
			/** Rim diameter of tire. */
			rim_diameter?: number;
			/** Load index of tire. */
			load_index?: number;
			/** Metric type of tire. */
			metric_type?: 'EU' | 'P' | 'HL' | 'T' | 'LT' | 'C' | 'ST';
			/** Width of tire. */
			width?: number;
			/** Construction type of tire. */
			construction?: 'B' | 'R' | 'D';
			/** Speed rating of tire. */
			speed_rating?:
				| 'A1'
				| 'A2'
				| 'A3'
				| 'A4'
				| 'A5'
				| 'A6'
				| 'A7'
				| 'A8'
				| 'B'
				| 'C'
				| 'D'
				| 'E'
				| 'F'
				| 'G'
				| 'H'
				| 'J'
				| 'K'
				| 'L'
				| 'M'
				| 'N'
				| 'P'
				| 'Q'
				| 'R'
				| 'S'
				| 'T'
				| 'U'
				| 'V'
				| 'W'
				| 'Y';
			/** Tread depth of tire in /32" when new, as specified by the manufacturer. */
			factory_tread_depth?: number;
			/** The legal minimum tread depth, in /32". */
			minimum_tread_depth?: number;
			/** The Life Expectancy or “Warranty” of a tire is the expected meter range, usually measured in miles, of a given tire as specified by the manufacturer. */
			life_expectancy?: number;
		};
		custom_fields?: FleetioCustomFieldsInput;
		/** An array of one or more document objects to add to the record. Follow our [Attaching Documents and Images](/docs/overview/attaching-documents-and-images) guide to upload to our third party storage provider in order to obtain `file_url`. */
		documents_attributes?: Array<{
			/** The name to give the file which will be shown in the UI. */
			name?: string;
			/** The URL obtained from our storage provider that points to the file. */
			file_url?: string;
			/** The MIME type of the file. For example, `application/pdf`. */
			file_mime_type?: string;
			/** The name of the file. */
			file_name?: string;
			/** The size of the file in bytes. */
			file_size?: number;
		}>;
		/** An array of one or more image objects to add to the record. Follow our [Attaching Documents and Images](/docs/overview/attaching-documents-and-images) guide to upload to our third party storage provider in order to obtain `file_url`. */
		images_attributes?: Array<{
			/** The name to give the image which will be shown in the UI. */
			name?: string;
			/** The URL obtained from our storage provider that points to the image. */
			file_url?: string;
			/** The MIME type of the image. For example, `image/png`. */
			file_mime_type?: string;
			/** The name of the image. */
			file_name?: string;
			/** The size of the image file in bytes. */
			file_size?: number;
		}>;
	};
	'paymentProfiles.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			name?: FleetioLikeEqFilterInput;
			status?: FleetioEqFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'places.create': {
		/** A name for this Place. */
		name: string;
		/** A description of this Place. */
		description?: string;
		/** This Place's latitude. */
		latitude?: number;
		/** This Place's longitude. */
		longitude?: number;
		/** The radius around this Place's coordinates within which we will consider this Place to have been visited. */
		radius_in_meters?: number;
		/** An optional polygonal geofence for this Place, provided as an EWKT (SRID 4326) POLYGON string. When supplied, it is stored as this Place's polygon geofence in addition to the circular radius defined by `latitude`, `longitude`, and `radius_in_meters`. */
		polygon_coordinates_raw?: string;
	};
	'places.delete': {
		/** The id of the relevant record */
		id: string;
	};
	'places.get': {
		/** The id of the relevant record */
		id: string;
	};
	'places.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			name?: FleetioLikeEqFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			name?: FleetioSortAscDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'places.update': {
		/** The id of the relevant record */
		id: string;
		/** A name for this Place. */
		name?: string;
		/** A description of this Place. */
		description?: string;
		/** This Place's latitude. */
		latitude?: number;
		/** This Place's longitude. */
		longitude?: number;
		/** The radius around this Place's coordinates within which we will consider this Place to have been visited. */
		radius_in_meters?: number;
		/** An optional polygonal geofence for this Place, provided as an EWKT (SRID 4326) POLYGON string. When supplied, it is stored as this Place's polygon geofence in addition to the circular radius defined by `latitude`, `longitude`, and `radius_in_meters`. */
		polygon_coordinates_raw?: string;
	};
	'purchaseDetails.delete': {
		/** The id of the relevant record */
		id: string;
	};
	'purchaseDetails.get': {
		/** The id of the relevant record */
		id: string;
	};
	'purchaseDetails.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			vehicle_id?: FleetioEqFilterInput;
			vendor_id?: FleetioEqFilterInput;
			date?: FleetioEqLtLteGtGteFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			date?: FleetioSortAscDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'purchaseOrderLineItems.create': {
		/** The Purchase Order Number */
		number: string;
		/** The Fleetio ID of the [Part](/docs/api/parts) being purchased. */
		part_id: number;
		/** How many of this `Part` to be purchased. */
		quantity: number;
		/** The cost of this `Part` (per unit). */
		unit_cost: number;
	};
	'purchaseOrderLineItems.delete': {
		/** The Purchase Order Number */
		number: string;
		/** The id of the relevant record */
		id: string;
	};
	'purchaseOrderLineItems.get': {
		/** The Purchase Order Number */
		number: string;
		/** The id of the relevant record */
		id: string;
	};
	'purchaseOrderLineItems.list': {
		/** The Purchase Order Number */
		number: string;
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
		};
	};
	'purchaseOrderLineItems.update': {
		/** The Purchase Order Number */
		number: string;
		/** The id of the relevant record */
		id: string;
		/** The Fleetio ID of the [Part](/docs/api/parts) being purchased. */
		part_id?: number;
		/** How many of this `Part` to be purchased. */
		quantity?: number;
		/** The cost of this `Part` (per unit). */
		unit_cost?: number;
	};
	'purchaseOrders.approve': {
		/** The Purchase Order Number */
		number: string;
	};
	'purchaseOrders.close': {
		/** The Purchase Order Number */
		number: string;
	};
	'purchaseOrders.create': {
		description?: string | null;
		label_list?: FleetioLabelListParametersInput;
		vendor_id?: FleetioIdInput;
		/** The Fleetio ID of the [Part Location](/docs/api/v-1-part-locations-index) for the [Part](/docs/api/parts) being purchased. */
		part_location_id?: number;
		number: FleetioPurchaseOrderNumberInput;
		discount_type?: FleetioDiscountTypeInput;
		/** The discount percentage. This field should be present when `discount_type` is set to `percentage`. */
		discount_percentage?: number;
		/** The actual value of the discount */
		discount?: number;
		/** The cost of shipping */
		shipping?: number;
		/** The primary tax percentage amount. This field should be present when `tax_1_type` is set to `percentage`. */
		tax_1_percentage?: number;
		/** The primary tax amount. */
		tax_1?: number;
		tax_1_type?: FleetioTaxTypeInput;
		/** The secondary tax percentage amount. This field should be present when `tax_2_type` is set to `percentage`. Note that this secondary tax must be configured in your [Account Settings](https://help.fleetio.com/s/article/Account-Settings#tax). */
		tax_2_percentage?: number;
		/** The secondary tax amount. Note that this secondary tax must be configured in your [Account Settings](https://help.fleetio.com/s/article/Account-Settings#tax). */
		tax_2?: number;
		tax_2_type?: FleetioTaxTypeInput;
		custom_fields?: FleetioCustomFieldsInput;
		purchase_order_line_items_attributes?: Array<{
			/** The Fleetio ID of the [Part](/docs/api/parts) being purchased. */
			part_id?: number;
			/** How many of this `Part` to be purchased. */
			quantity?: number;
			/** The cost of this `Part` (per unit). */
			unit_cost?: number;
		}>;
	};
	'purchaseOrders.delete': {
		/** The Purchase Order Number */
		number: string;
	};
	'purchaseOrders.get': {
		/** The Purchase Order Number */
		number: string;
	};
	'purchaseOrders.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			number?: FleetioEqFilterInput;
			part_location_id?: FleetioEqFilterInput;
			rejected_by_id?: FleetioEqFilterInput;
			submitted_for_approval_by_id?: FleetioEqFilterInput;
			purchased_by_id?: FleetioEqFilterInput;
			created_by_id?: FleetioEqFilterInput;
			approved_by_id?: FleetioEqFilterInput;
			vendor_id?: FleetioEqFilterInput;
			state?: FleetioIncludeFilterInput;
			labels?: FleetioIncludeFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'purchaseOrders.purchase': {
		/** The Purchase Order Number */
		number: string;
	};
	'purchaseOrders.reject': {
		/** The Purchase Order Number */
		number: string;
	};
	'purchaseOrders.submitForApproval': {
		/** The Purchase Order Number */
		number: string;
	};
	'purchaseOrders.undoPurchase': {
		/** The Purchase Order Number */
		number: string;
	};
	'purchaseOrders.update': {
		/** The Purchase Order Number */
		number: string;
		description?: string | null;
		label_list?: FleetioLabelListParametersInput;
		vendor_id?: FleetioIdInput;
		/** The Fleetio ID of the [Part Location](/docs/api/v-1-part-locations-index) for the [Part](/docs/api/parts) being purchased. */
		part_location_id?: number;
		discount_type?: FleetioDiscountTypeInput;
		/** The discount percentage. This field should be present when `discount_type` is set to `percentage`. */
		discount_percentage?: number;
		/** The actual value of the discount */
		discount?: number;
		/** The cost of shipping */
		shipping?: number;
		/** The primary tax percentage amount. This field should be present when `tax_1_type` is set to `percentage`. */
		tax_1_percentage?: number;
		/** The primary tax amount. */
		tax_1?: number;
		tax_1_type?: FleetioTaxTypeInput;
		/** The secondary tax percentage amount. This field should be present when `tax_2_type` is set to `percentage`. Note that this secondary tax must be configured in your [Account Settings](https://help.fleetio.com/s/article/Account-Settings#tax). */
		tax_2_percentage?: number;
		/** The secondary tax amount. Note that this secondary tax must be configured in your [Account Settings](https://help.fleetio.com/s/article/Account-Settings#tax). */
		tax_2?: number;
		tax_2_type?: FleetioTaxTypeInput;
		custom_fields?: FleetioCustomFieldsInput;
		purchase_order_line_items_attributes?: Array<{
			/** The Fleetio ID of the [Part](/docs/api/parts) being purchased. */
			part_id?: number;
			/** How many of this `Part` to be purchased. */
			quantity?: number;
			/** The cost of this `Part` (per unit). */
			unit_cost?: number;
		}>;
	};
	'recordSets.list': {
		/** The type of Record Set to list. */
		record_set_type:
			| 'vehicles'
			| 'contacts'
			| 'equipment'
			| 'parts'
			| 'inspection_forms';
	};
	'repairOrderNotificationPolicies.create': {
		/** The Payment Profile to use for this new policy. */
		payment_profile_id: FleetioIdInput;
		all_vehicles?: boolean;
		name?: string | null;
		notification_frequency_in_minutes?:
			| 10
			| 20
			| 30
			| 60
			| 240
			| 720
			| 1440
			| null;
		/** Sets the full set of Groups on the new policy. Provide the complete set of desired Group ids. Use an empty array only when creating an all-vehicles policy. If `all_vehicles` is `false`, the policy must still have at least one Group. */
		group_ids?: Array<FleetioIdInput>;
		/** Subscription recipients to create for this policy. */
		subscriptions?: Array<{
			/** The Contact to associate to this subscription. The Contact must belong to the current account and have an associated User. */
			contact_id: FleetioIdInput;
			email?: boolean;
			text_message?: boolean;
			text_message_phone_type?: string | null;
		}>;
	};
	'repairOrderNotificationPolicies.delete': {
		/** The id of the relevant record */
		id: string;
	};
	'repairOrderNotificationPolicies.get': {
		/** The id of the relevant record */
		id: string;
	};
	'repairOrderNotificationPolicies.list': {
		/** The Payment Profile id to scope the returned policies to. */
		payment_profile_id: string;
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			name?: FleetioLikeFilterInput;
			all_vehicles?: FleetioEqFilterInput;
			notification_frequency_in_minutes?: FleetioEqFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescInput;
			name?: FleetioSortAscDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'repairOrderNotificationPolicies.update': {
		/** The id of the relevant record */
		id: string;
		all_vehicles?: boolean;
		name?: string | null;
		notification_frequency_in_minutes?:
			| 10
			| 20
			| 30
			| 60
			| 240
			| 720
			| 1440
			| null;
		/** Replaces the full set of Groups on the policy. Provide the complete set of desired Group ids. Use an empty array to remove all Groups. */
		group_ids?: Array<FleetioIdInput>;
		/** Subscription updates for this policy. Existing subscription settings can be updated by `id` alone when the recipient is not changing. */
		subscriptions?: Array<{
			/** The existing subscription id. Use this to update an existing subscription's settings without changing the recipient. */
			id?: FleetioIdInput;
			/** Set to `true` to remove an existing subscription. When removing a subscription, provide exactly one of `id` or `contact_id` to identify the existing subscription. */
			_destroy?: boolean;
			/** The Contact to associate to this subscription. The Contact must belong to the current account and have an associated User. This is required when creating a new subscription, can be used when reassigning an existing subscription's recipient, and can also be used to identify an existing… */
			contact_id?: FleetioIdInput;
			email?: boolean;
			text_message?: boolean;
			text_message_phone_type?: string | null;
		}>;
	};
	'roles.create': {
		/** The name for this Role. */
		name: string;
		/** Whether this Role will be applied as the default Role for new `Users`. */
		default?: boolean;
		/** A description of this Role. */
		description?: string | null;
		contact_renewal_reminders_access?: FleetioRoleModuleAccessLevelInput;
		contacts_access?: FleetioRoleModuleAccessLevelInput;
		dashboards_access?: FleetioRoleModuleAccessLevelInput;
		documents_access?: FleetioRoleModuleAccessLevelInput;
		equipments_access?: FleetioRoleModuleAccessLevelInput;
		expense_entries_access?: FleetioRoleModuleAccessLevelInput;
		faults_access?: FleetioRoleModuleAccessLevelInput;
		fuel_entries_access?: FleetioRoleModuleAccessLevelInput;
		inspections_access?: FleetioRoleModuleAccessLevelInput;
		integrations_access?: FleetioRoleModuleAccessLevelInput;
		issues_access?: FleetioRoleModuleAccessLevelInput;
		location_entries_access?: FleetioRoleModuleAccessLevelInput;
		meter_entries_access?: FleetioRoleModuleAccessLevelInput;
		msi_access?: FleetioRoleModuleAccessLevelInput;
		parts_inventory_access?: FleetioRoleModuleAccessLevelInput;
		places_access?: FleetioRoleModuleAccessLevelInput;
		purchase_orders_access?: FleetioRoleModuleAccessLevelInput;
		recalls_access?: FleetioRoleModuleAccessLevelInput;
		reports_access?: FleetioRoleModuleAccessLevelInput;
		service_entries_access?: FleetioRoleModuleAccessLevelInput;
		service_programs_access?: FleetioRoleModuleAccessLevelInput;
		service_reminders_access?: FleetioRoleModuleAccessLevelInput;
		service_task_management_access?: FleetioRoleModuleAccessLevelInput;
		vehicle_renewal_reminders_access?: FleetioRoleModuleAccessLevelInput;
		vehicles_access?: FleetioRoleModuleAccessLevelInput;
		vendors_access?: FleetioRoleModuleAccessLevelInput;
		work_orders_access?: FleetioRoleModuleAccessLevelInput;
		vehicles_create?: boolean;
		vehicles_edit?: boolean;
		vehicles_archive_delete?: boolean;
		vehicles_update_status?: boolean;
		vehicles_manage_vehicle_assignment?: boolean;
		vehicles_view_details?: boolean;
		vehicles_view_financial_info?: boolean;
		vehicles_view_custom_fields?: boolean;
		vehicles_view_documents?: boolean;
		vehicles_manage_documents?: boolean;
		vehicles_manage_photos?: boolean;
		vehicles_export_data?: boolean;
		equipments_create?: boolean;
		equipments_view_details?: boolean;
		equipments_view_financial_info?: boolean;
		equipments_view_custom_fields?: boolean;
		equipments_export_data?: boolean;
		equipments_view_documents?: boolean;
		equipments_manage_documents?: boolean;
		equipments_manage_photos?: boolean;
		equipments_archive_delete?: boolean;
		equipments_edit?: boolean;
		equipments_update_status?: boolean;
		equipments_manage_assignments?: boolean;
		meter_entries_create?: boolean;
		meter_entries_view?: boolean;
		meter_entries_export_data?: boolean;
		meter_entries_edit?: boolean;
		meter_entries_delete?: boolean;
		fuel_entries_create?: boolean;
		fuel_entries_view?: boolean;
		fuel_entries_export_data?: boolean;
		fuel_entries_edit?: boolean;
		fuel_entries_delete?: boolean;
		issues_create?: boolean;
		issues_view_open?: boolean;
		issues_view_resolved_or_closed?: boolean;
		issues_export_data?: boolean;
		issues_edit?: boolean;
		issues_delete?: boolean;
		issues_view_documents?: boolean;
		issues_manage_documents?: boolean;
		faults_view?: boolean;
		faults_export_data?: boolean;
		faults_ignore_codes?: boolean;
		recalls_view?: boolean;
		recalls_export_data?: boolean;
		recalls_ignore?: boolean;
		service_tasks_create?: boolean;
		service_tasks_edit?: boolean;
		service_tasks_archive_delete?: boolean;
		service_entries_create?: boolean;
		service_entries_view?: boolean;
		service_entries_view_update_cost_information?: boolean;
		service_entries_export_data?: boolean;
		service_entries_edit?: boolean;
		service_entries_delete?: boolean;
		service_entries_view_documents?: boolean;
		service_entries_manage_documents?: boolean;
		work_orders_create?: boolean;
		work_orders_view_incomplete?: boolean;
		work_orders_view_completed?: boolean;
		work_orders_view_update_cost_information?: boolean;
		work_orders_export_data?: boolean;
		work_orders_edit?: boolean;
		work_orders_edit_number?: boolean;
		work_orders_manage_labor_time_entries?: boolean;
		work_orders_delete?: boolean;
		work_orders_view_documents?: boolean;
		work_orders_manage_documents?: boolean;
		inspections_manage_inspection_forms?: boolean;
		inspections_manage_schedules?: boolean;
		inspections_submit_inspections?: boolean;
		inspections_view_submissions?: boolean;
		inspections_export_data?: boolean;
		inspections_edit_submissions?: boolean;
		inspections_delete_submissions?: boolean;
		msi_manage_payment_profile?: boolean;
		msi_manage_ro_notifications?: boolean;
		msi_view_account_details?: boolean;
		msi_view_account_summary?: boolean;
		msi_view_repair_order_notifications?: boolean;
		msi_view_statements?: boolean;
		msi_view_transactions?: boolean;
		service_reminders_create?: boolean;
		service_reminders_view?: boolean;
		service_reminders_export_data?: boolean;
		service_reminders_edit?: boolean;
		service_reminders_delete?: boolean;
		service_programs_create_update?: boolean;
		service_programs_view?: boolean;
		vehicle_renewal_reminders_create?: boolean;
		vehicle_renewal_reminders_view?: boolean;
		vehicle_renewal_reminders_export_data?: boolean;
		vehicle_renewal_reminders_edit?: boolean;
		vehicle_renewal_reminders_delete?: boolean;
		contacts_create?: boolean;
		contacts_edit?: boolean;
		contacts_view_basic_info?: boolean;
		contacts_view_contact_and_personal_info?: boolean;
		contacts_view_custom_fields?: boolean;
		contacts_export_data?: boolean;
		contacts_archive_delete?: boolean;
		contacts_view_documents?: boolean;
		contacts_manage_documents?: boolean;
		contacts_manage_photos?: boolean;
		contact_renewal_reminders_create?: boolean;
		contact_renewal_reminders_view?: boolean;
		contact_renewal_reminders_export_data?: boolean;
		contact_renewal_reminders_edit?: boolean;
		contact_renewal_reminders_delete?: boolean;
		vendors_create?: boolean;
		vendors_view?: boolean;
		vendors_export_data?: boolean;
		vendors_edit?: boolean;
		vendors_delete?: boolean;
		vendors_view_documents?: boolean;
		vendors_manage_documents?: boolean;
		vendors_manage_photos?: boolean;
		parts_inventory_create_parts?: boolean;
		parts_inventory_edit_parts?: boolean;
		parts_inventory_update_inventory_quantities?: boolean;
		parts_inventory_view_part_details?: boolean;
		parts_inventory_view_part_activity?: boolean;
		parts_inventory_export_data?: boolean;
		parts_inventory_archive_delete_parts?: boolean;
		parts_inventory_view_documents?: boolean;
		parts_inventory_manage_documents?: boolean;
		purchase_orders_create_update?: boolean;
		purchase_orders_delete?: boolean;
		purchase_orders_view?: boolean;
		purchase_orders_export_data?: boolean;
		purchase_orders_receive?: boolean;
		purchase_orders_approve?: boolean;
		reports_vehicles?: boolean;
		reports_contacts?: boolean;
		reports_parts?: boolean;
		reports_view_external_reports?: boolean;
		reports_shared?: boolean;
		places_create?: boolean;
		places_view?: boolean;
		places_export_data?: boolean;
		places_edit?: boolean;
		places_delete?: boolean;
		location_entries_create?: boolean;
		location_entries_view?: boolean;
		location_entries_edit?: boolean;
		location_entries_delete?: boolean;
		expense_entries_create?: boolean;
		expense_entries_view?: boolean;
		expense_entries_export_data?: boolean;
		expense_entries_edit?: boolean;
		expense_entries_delete?: boolean;
		dashboards_manage?: boolean;
		dashboards_share?: boolean;
		documents_view_global_documents?: boolean;
		documents_manage_global_documents?: boolean;
		gps_manage_devices?: boolean;
	};
	'roles.delete': {
		/** The id of the relevant record */
		id: string;
	};
	'roles.get': {
		/** The id of the relevant record */
		id: string;
	};
	'roles.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			name?: FleetioLikeEqFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'roles.update': {
		/** The id of the relevant record */
		id: string;
		/** The name for this Role. */
		name?: string;
		/** Whether this Role will be applied as the default Role for new `Users`. */
		default?: boolean;
		/** A description of this Role. */
		description?: string | null;
		contact_renewal_reminders_access?: FleetioRoleModuleAccessLevelInput;
		contacts_access?: FleetioRoleModuleAccessLevelInput;
		dashboards_access?: FleetioRoleModuleAccessLevelInput;
		documents_access?: FleetioRoleModuleAccessLevelInput;
		equipments_access?: FleetioRoleModuleAccessLevelInput;
		expense_entries_access?: FleetioRoleModuleAccessLevelInput;
		faults_access?: FleetioRoleModuleAccessLevelInput;
		fuel_entries_access?: FleetioRoleModuleAccessLevelInput;
		inspections_access?: FleetioRoleModuleAccessLevelInput;
		integrations_access?: FleetioRoleModuleAccessLevelInput;
		issues_access?: FleetioRoleModuleAccessLevelInput;
		location_entries_access?: FleetioRoleModuleAccessLevelInput;
		meter_entries_access?: FleetioRoleModuleAccessLevelInput;
		msi_access?: FleetioRoleModuleAccessLevelInput;
		parts_inventory_access?: FleetioRoleModuleAccessLevelInput;
		places_access?: FleetioRoleModuleAccessLevelInput;
		purchase_orders_access?: FleetioRoleModuleAccessLevelInput;
		recalls_access?: FleetioRoleModuleAccessLevelInput;
		reports_access?: FleetioRoleModuleAccessLevelInput;
		service_entries_access?: FleetioRoleModuleAccessLevelInput;
		service_programs_access?: FleetioRoleModuleAccessLevelInput;
		service_reminders_access?: FleetioRoleModuleAccessLevelInput;
		service_task_management_access?: FleetioRoleModuleAccessLevelInput;
		vehicle_renewal_reminders_access?: FleetioRoleModuleAccessLevelInput;
		vehicles_access?: FleetioRoleModuleAccessLevelInput;
		vendors_access?: FleetioRoleModuleAccessLevelInput;
		work_orders_access?: FleetioRoleModuleAccessLevelInput;
		vehicles_create?: boolean;
		vehicles_edit?: boolean;
		vehicles_archive_delete?: boolean;
		vehicles_update_status?: boolean;
		vehicles_manage_vehicle_assignment?: boolean;
		vehicles_view_details?: boolean;
		vehicles_view_financial_info?: boolean;
		vehicles_view_custom_fields?: boolean;
		vehicles_view_documents?: boolean;
		vehicles_manage_documents?: boolean;
		vehicles_manage_photos?: boolean;
		vehicles_export_data?: boolean;
		equipments_create?: boolean;
		equipments_view_details?: boolean;
		equipments_view_financial_info?: boolean;
		equipments_view_custom_fields?: boolean;
		equipments_export_data?: boolean;
		equipments_view_documents?: boolean;
		equipments_manage_documents?: boolean;
		equipments_manage_photos?: boolean;
		equipments_archive_delete?: boolean;
		equipments_edit?: boolean;
		equipments_update_status?: boolean;
		equipments_manage_assignments?: boolean;
		meter_entries_create?: boolean;
		meter_entries_view?: boolean;
		meter_entries_export_data?: boolean;
		meter_entries_edit?: boolean;
		meter_entries_delete?: boolean;
		fuel_entries_create?: boolean;
		fuel_entries_view?: boolean;
		fuel_entries_export_data?: boolean;
		fuel_entries_edit?: boolean;
		fuel_entries_delete?: boolean;
		issues_create?: boolean;
		issues_view_open?: boolean;
		issues_view_resolved_or_closed?: boolean;
		issues_export_data?: boolean;
		issues_edit?: boolean;
		issues_delete?: boolean;
		issues_view_documents?: boolean;
		issues_manage_documents?: boolean;
		faults_view?: boolean;
		faults_export_data?: boolean;
		faults_ignore_codes?: boolean;
		recalls_view?: boolean;
		recalls_export_data?: boolean;
		recalls_ignore?: boolean;
		service_tasks_create?: boolean;
		service_tasks_edit?: boolean;
		service_tasks_archive_delete?: boolean;
		service_entries_create?: boolean;
		service_entries_view?: boolean;
		service_entries_view_update_cost_information?: boolean;
		service_entries_export_data?: boolean;
		service_entries_edit?: boolean;
		service_entries_delete?: boolean;
		service_entries_view_documents?: boolean;
		service_entries_manage_documents?: boolean;
		work_orders_create?: boolean;
		work_orders_view_incomplete?: boolean;
		work_orders_view_completed?: boolean;
		work_orders_view_update_cost_information?: boolean;
		work_orders_export_data?: boolean;
		work_orders_edit?: boolean;
		work_orders_edit_number?: boolean;
		work_orders_manage_labor_time_entries?: boolean;
		work_orders_delete?: boolean;
		work_orders_view_documents?: boolean;
		work_orders_manage_documents?: boolean;
		inspections_manage_inspection_forms?: boolean;
		inspections_manage_schedules?: boolean;
		inspections_submit_inspections?: boolean;
		inspections_view_submissions?: boolean;
		inspections_export_data?: boolean;
		inspections_edit_submissions?: boolean;
		inspections_delete_submissions?: boolean;
		msi_manage_payment_profile?: boolean;
		msi_manage_ro_notifications?: boolean;
		msi_view_account_details?: boolean;
		msi_view_account_summary?: boolean;
		msi_view_repair_order_notifications?: boolean;
		msi_view_statements?: boolean;
		msi_view_transactions?: boolean;
		service_reminders_create?: boolean;
		service_reminders_view?: boolean;
		service_reminders_export_data?: boolean;
		service_reminders_edit?: boolean;
		service_reminders_delete?: boolean;
		service_programs_create_update?: boolean;
		service_programs_view?: boolean;
		vehicle_renewal_reminders_create?: boolean;
		vehicle_renewal_reminders_view?: boolean;
		vehicle_renewal_reminders_export_data?: boolean;
		vehicle_renewal_reminders_edit?: boolean;
		vehicle_renewal_reminders_delete?: boolean;
		contacts_create?: boolean;
		contacts_edit?: boolean;
		contacts_view_basic_info?: boolean;
		contacts_view_contact_and_personal_info?: boolean;
		contacts_view_custom_fields?: boolean;
		contacts_export_data?: boolean;
		contacts_archive_delete?: boolean;
		contacts_view_documents?: boolean;
		contacts_manage_documents?: boolean;
		contacts_manage_photos?: boolean;
		contact_renewal_reminders_create?: boolean;
		contact_renewal_reminders_view?: boolean;
		contact_renewal_reminders_export_data?: boolean;
		contact_renewal_reminders_edit?: boolean;
		contact_renewal_reminders_delete?: boolean;
		vendors_create?: boolean;
		vendors_view?: boolean;
		vendors_export_data?: boolean;
		vendors_edit?: boolean;
		vendors_delete?: boolean;
		vendors_view_documents?: boolean;
		vendors_manage_documents?: boolean;
		vendors_manage_photos?: boolean;
		parts_inventory_create_parts?: boolean;
		parts_inventory_edit_parts?: boolean;
		parts_inventory_update_inventory_quantities?: boolean;
		parts_inventory_view_part_details?: boolean;
		parts_inventory_view_part_activity?: boolean;
		parts_inventory_export_data?: boolean;
		parts_inventory_archive_delete_parts?: boolean;
		parts_inventory_view_documents?: boolean;
		parts_inventory_manage_documents?: boolean;
		purchase_orders_create_update?: boolean;
		purchase_orders_delete?: boolean;
		purchase_orders_view?: boolean;
		purchase_orders_export_data?: boolean;
		purchase_orders_receive?: boolean;
		purchase_orders_approve?: boolean;
		reports_vehicles?: boolean;
		reports_contacts?: boolean;
		reports_parts?: boolean;
		reports_view_external_reports?: boolean;
		reports_shared?: boolean;
		places_create?: boolean;
		places_view?: boolean;
		places_export_data?: boolean;
		places_edit?: boolean;
		places_delete?: boolean;
		location_entries_create?: boolean;
		location_entries_view?: boolean;
		location_entries_edit?: boolean;
		location_entries_delete?: boolean;
		expense_entries_create?: boolean;
		expense_entries_view?: boolean;
		expense_entries_export_data?: boolean;
		expense_entries_edit?: boolean;
		expense_entries_delete?: boolean;
		dashboards_manage?: boolean;
		dashboards_share?: boolean;
		documents_view_global_documents?: boolean;
		documents_manage_global_documents?: boolean;
		gps_manage_devices?: boolean;
	};
	'serviceEntries.create': {
		/** The date and time at which the Service Entry was completed. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		completed_at: string;
		/** The date and time at which the Service Entry was started. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		started_at?: string;
		vehicle_id: FleetioIdInput;
		/** The VIN of the `Vehicle` associated with this Service Entry. */
		vehicle_vin?: string;
		vendor_id?: FleetioIdInput;
		/** A reference number for this Service Entry. */
		reference?: string;
		label_list?: FleetioLabelListParametersInput;
		/** Any general notes about this Service Entry. */
		general_notes?: string;
		vmrs_repair_priority_class_id?: FleetioIdInput;
		custom_fields?: FleetioCustomFieldsInput;
		/** A Service Entry may be associated with a [Meter Entry](/docs/api/meter-entries) */
		meter_entry_attributes: {
			/** The value is the actual number on the meter that increments over time. The unit is determined by the [configured `meter_unit`](https://help.fleetio.com/s/article/Fuel-Settings#vehicle-settings) on the associated Vehicle. */
			value?: number;
			/** If you attempt to save a meter value, which is too high or too low, Fleetio's validation rules will reject it. If you need to bypass this validation, you may [mark an entry as void](https://help.fleetio.com/s/article/Meter-Entry-Mark-As-Void-Unmark-As-Void). */
			void?: boolean;
		};
		/** A Service Entry may also be associated with a secondary [Meter Entry](/docs/api/meter-entries) */
		secondary_meter_entry_attributes?: {
			/** The value is the actual number on the meter that increments over time. The unit is determined by the [configured `meter_unit`](https://help.fleetio.com/s/article/Fuel-Settings#vehicle-settings) on the associated Vehicle. */
			value?: number;
			/** If you attempt to save a meter value, which is too high or too low, Fleetio's validation rules will reject it. If you need to bypass this validation, you may [mark an entry as void](https://help.fleetio.com/s/article/Meter-Entry-Mark-As-Void-Unmark-As-Void). */
			void?: boolean;
		};
		service_entry_line_items_attributes?: Array<FleetioServiceEntryLineItemAttributesInput>;
		/** The IDs of any Issues associated with this Service Entry. Added Issues must be on the vehicle the Service Entry ends up on, and removed Issues on its current vehicle. A vehicle change that would drop a linked Issue from another vehicle is also refused. Otherwise the request returns 403. */
		issue_ids?: Array<FleetioIdInput>;
		/** The IDs of any Service Tasks associated with this Service Entry. */
		service_task_ids?: Array<FleetioIdInput>;
		comments_attributes?: Array<FleetioCommentsAttributesInput>;
		/** An array of one or more document objects to add to the record. Follow our [Attaching Documents and Images](/docs/overview/attaching-documents-and-images) guide to upload to our third party storage provider in order to obtain `file_url`. */
		documents_attributes?: Array<{
			/** The name to give the file which will be shown in the UI. */
			name?: string;
			/** The URL obtained from our storage provider that points to the file. */
			file_url?: string;
			/** The MIME type of the file. For example, `application/pdf`. */
			file_mime_type?: string;
			/** The name of the file. */
			file_name?: string;
			/** The size of the file in bytes. */
			file_size?: number;
		}>;
		/** An array of one or more image objects to add to the record. Follow our [Attaching Documents and Images](/docs/overview/attaching-documents-and-images) guide to upload to our third party storage provider in order to obtain `file_url`. */
		images_attributes?: Array<{
			/** The name to give the image which will be shown in the UI. */
			name?: string;
			/** The URL obtained from our storage provider that points to the image. */
			file_url?: string;
			/** The MIME type of the image. For example, `image/png`. */
			file_mime_type?: string;
			/** The name of the image. */
			file_name?: string;
			/** The size of the image file in bytes. */
			file_size?: number;
		}>;
		/** The total cost of labor for this Service Entry. This is calculated by summing the `labor_cost` of each `Service Entry Line Item`. */
		labor_subtotal?: number;
		/** When `true`, preserves the submitted `total_amount` as a manually entered value instead of recalculating it from subtotals, discounts, taxes, fees, and markups. */
		manual_total_amount?: boolean;
		/** When `true`, preserves the submitted `parts_subtotal` and `labor_subtotal` as manually entered values instead of recalculating them from `Service Entry Line Item` costs. */
		manual_parts_or_labor_subtotal?: boolean;
		/** The total cost of `Parts` for this Service Entry. This is calculated by summing the `parts_cost` of each `Service Entry Line Item`. */
		parts_subtotal?: number;
		/** The subtotal amount of this Service Entry before any discounts or taxes. This is calculated by summing the `subtotal` of each `Service Entry Line Item`. */
		subtotal?: number;
		/** The total discount amount for this Service Entry. */
		discount?: number;
		/** The total discount percentage for this Service Entry. */
		discount_percentage?: number;
		discount_type?: FleetioDiscountTypeInput;
		/** The first tax amount for this Service Entry. */
		tax_1?: number;
		/** The first tax percentage for this Service Entry. */
		tax_1_percentage?: number;
		tax_1_type?: FleetioTaxTypeInput;
		/** The second tax amount for this Service Entry. */
		tax_2?: number;
		/** The second tax percentage for this Service Entry. */
		tax_2_percentage?: number;
		tax_2_type?: FleetioTaxTypeInput;
		/** The grand total of this Service Entry. */
		total_amount?: number;
	};
	'serviceEntries.delete': {
		/** The id of the relevant record */
		id: string;
	};
	'serviceEntries.get': {
		/** The id of the relevant record */
		id: string;
	};
	'serviceEntries.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			reference?: FleetioLikeEqFilterInput;
			status?: FleetioIncludeFilterInput;
			labels?: FleetioIncludeFilterInput;
			completed_at?: FleetioLtLteGtGteFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			completed_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
			created_at?: FleetioSortAscDescInput;
		};
	};
	'serviceEntries.update': {
		/** The id of the relevant record */
		id: string;
		/** The date and time at which the Service Entry was completed. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		completed_at?: string;
		/** The date and time at which the Service Entry was started. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		started_at?: string;
		vehicle_id?: FleetioIdInput;
		/** The VIN of the `Vehicle` associated with this Service Entry. */
		vehicle_vin?: string;
		vendor_id?: FleetioIdInput;
		/** A reference number for this Service Entry. */
		reference?: string;
		label_list?: FleetioLabelListParametersInput;
		/** Any general notes about this Service Entry. */
		general_notes?: string;
		vmrs_repair_priority_class_id?: FleetioIdInput;
		custom_fields?: FleetioCustomFieldsInput;
		/** A Service Entry may be associated with a [Meter Entry](/docs/api/meter-entries) */
		meter_entry_attributes?: {
			/** The value is the actual number on the meter that increments over time. The unit is determined by the [configured `meter_unit`](https://help.fleetio.com/s/article/Fuel-Settings#vehicle-settings) on the associated Vehicle. */
			value?: number;
			/** If you attempt to save a meter value, which is too high or too low, Fleetio's validation rules will reject it. If you need to bypass this validation, you may [mark an entry as void](https://help.fleetio.com/s/article/Meter-Entry-Mark-As-Void-Unmark-As-Void). */
			void?: boolean;
		};
		/** A Service Entry may also be associated with a secondary [Meter Entry](/docs/api/meter-entries) */
		secondary_meter_entry_attributes?: {
			/** The value is the actual number on the meter that increments over time. The unit is determined by the [configured `meter_unit`](https://help.fleetio.com/s/article/Fuel-Settings#vehicle-settings) on the associated Vehicle. */
			value?: number;
			/** If you attempt to save a meter value, which is too high or too low, Fleetio's validation rules will reject it. If you need to bypass this validation, you may [mark an entry as void](https://help.fleetio.com/s/article/Meter-Entry-Mark-As-Void-Unmark-As-Void). */
			void?: boolean;
		};
		service_entry_line_items_attributes?: Array<FleetioServiceEntryLineItemAttributesInput>;
		/** The IDs of any Issues associated with this Service Entry. Added Issues must be on the vehicle the Service Entry ends up on, and removed Issues on its current vehicle. A vehicle change that would drop a linked Issue from another vehicle is also refused. Otherwise the request returns 403. */
		issue_ids?: Array<FleetioIdInput>;
		/** The IDs of any Service Tasks associated with this Service Entry. */
		service_task_ids?: Array<FleetioIdInput>;
		comments_attributes?: Array<FleetioCommentsAttributesInput>;
		/** An array of one or more document objects to add to the record. Follow our [Attaching Documents and Images](/docs/overview/attaching-documents-and-images) guide to upload to our third party storage provider in order to obtain `file_url`. */
		documents_attributes?: Array<{
			/** The name to give the file which will be shown in the UI. */
			name?: string;
			/** The URL obtained from our storage provider that points to the file. */
			file_url?: string;
			/** The MIME type of the file. For example, `application/pdf`. */
			file_mime_type?: string;
			/** The name of the file. */
			file_name?: string;
			/** The size of the file in bytes. */
			file_size?: number;
		}>;
		/** An array of one or more image objects to add to the record. Follow our [Attaching Documents and Images](/docs/overview/attaching-documents-and-images) guide to upload to our third party storage provider in order to obtain `file_url`. */
		images_attributes?: Array<{
			/** The name to give the image which will be shown in the UI. */
			name?: string;
			/** The URL obtained from our storage provider that points to the image. */
			file_url?: string;
			/** The MIME type of the image. For example, `image/png`. */
			file_mime_type?: string;
			/** The name of the image. */
			file_name?: string;
			/** The size of the image file in bytes. */
			file_size?: number;
		}>;
		/** The total cost of labor for this Service Entry. This is calculated by summing the `labor_cost` of each `Service Entry Line Item`. */
		labor_subtotal?: number;
		/** When `true`, preserves the submitted `total_amount` as a manually entered value instead of recalculating it from subtotals, discounts, taxes, fees, and markups. */
		manual_total_amount?: boolean;
		/** When `true`, preserves the submitted `parts_subtotal` and `labor_subtotal` as manually entered values instead of recalculating them from `Service Entry Line Item` costs. */
		manual_parts_or_labor_subtotal?: boolean;
		/** The total cost of `Parts` for this Service Entry. This is calculated by summing the `parts_cost` of each `Service Entry Line Item`. */
		parts_subtotal?: number;
		/** The subtotal amount of this Service Entry before any discounts or taxes. This is calculated by summing the `subtotal` of each `Service Entry Line Item`. */
		subtotal?: number;
		/** The total discount amount for this Service Entry. */
		discount?: number;
		/** The total discount percentage for this Service Entry. */
		discount_percentage?: number;
		discount_type?: FleetioDiscountTypeInput;
		/** The first tax amount for this Service Entry. */
		tax_1?: number;
		/** The first tax percentage for this Service Entry. */
		tax_1_percentage?: number;
		tax_1_type?: FleetioTaxTypeInput;
		/** The second tax amount for this Service Entry. */
		tax_2?: number;
		/** The second tax percentage for this Service Entry. */
		tax_2_percentage?: number;
		tax_2_type?: FleetioTaxTypeInput;
		/** The grand total of this Service Entry. */
		total_amount?: number;
	};
	'serviceEntryLineItem.create': {
		/** The id of the associated Service Entry */
		service_entry_id: string;
		type?: FleetioServiceEntryLineItemTypeInput;
		service_task_id?: FleetioIdInput;
		/** A description of the service performed for this line item. */
		description?: string;
		/** IDs of any `Issues` this line item is linked to. */
		issue_ids?: Array<FleetioIdInput>;
		/** The cost of labor for this line item. */
		labor_cost?: number;
		/** The cost of `Parts` for this line item. */
		parts_cost?: number;
		/** Ignored if `labor_cost` and `parts_cost` is present. */
		subtotal?: number;
	};
	'serviceEntryLineItems.delete': {
		/** The id of the associated Service Entry */
		service_entry_id: string;
		/** The id of the relevant record */
		id: string;
	};
	'serviceEntryLineItems.get': {
		/** The id of the associated Service Entry */
		service_entry_id: string;
		/** The id of the relevant record */
		id: string;
	};
	'serviceEntryLineItems.list': {
		/** The id of the associated Service Entry */
		service_entry_id: string;
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
		};
	};
	'serviceEntryLineItems.update': {
		/** The id of the associated Service Entry */
		service_entry_id: string;
		/** The id of the relevant record */
		id: string;
		type?: FleetioServiceEntryLineItemTypeInput;
		service_task_id?: FleetioIdInput;
		/** A description of the service performed for this line item. */
		description?: string;
		/** IDs of any `Issues` this line item is linked to. */
		issue_ids?: Array<FleetioIdInput>;
		/** The cost of labor for this line item. */
		labor_cost?: number;
		/** The cost of `Parts` for this line item. */
		parts_cost?: number;
		/** Ignored if `labor_cost` and `parts_cost` is present. */
		subtotal?: number;
	};
	'serviceReminders.create': {
		service_task_id: FleetioIdInput;
		/** The meter interval of which this Service Reminder should occur. */
		meter_interval: number;
		/** The secondary meter interval of which this Service Reminder should occur. */
		secondary_meter_interval?: number;
		/** Indicates whether the Service Reminder is associated with a secondary meter. If this is not set, the value for the record will be set to `false`. */
		secondary_meter?: boolean;
		/** The number of time units according to `time_frequency` between each occurrence of the Service Reminder. */
		time_interval?: number;
		time_frequency?: FleetioFrequencyParameterInput;
		/** Indicates whether the Service Reminder is overridden. */
		overridden?: boolean;
		/** The meter value at which the Service Reminder is next due, if applicable. */
		next_due_meter_value?: number;
		/** The secondary meter value at which the Service Reminder is next due, if applicable. */
		next_due_secondary_meter_value?: number;
		/** We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		next_due_at?: string;
		/** The meter value threshold to which this Service Reminder will be due soon. */
		due_soon_meter_threshold?: number;
		/** The secondary meter value threshold to which this Service Reminder will be due soon. */
		due_soon_secondary_meter_threshold?: number;
		/** Indicates whether the Service Reminder is currently active. */
		active?: boolean;
		/** The number of time units according to `due_soon_time_threshold_frequency` between `due_soon_at` occurrences. */
		due_soon_time_threshold_interval?: number;
		due_soon_time_threshold_frequency?: FleetioFrequencyParameterInput;
		vehicle_id: FleetioIdInput;
		/** Indicates whether the Service Reminder has a starting interval. */
		starting_interval?: boolean;
		/** The starting meter interval for this Service Reminder. */
		starting_meter_interval?: number;
		/** The starting secondary meter interval for this Service Reminder. */
		starting_secondary_meter_interval?: number;
		/** The starting time interval according to `starting_time_frequency` for time-based Service Reminders, if applicable. */
		starting_time_interval?: number;
		starting_time_frequency?: FleetioFrequencyParameterInput;
		/** The date and time until which the Service Reminder will be snoozed. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		snooze_until?: string;
		/** The IDs of any `Users` associated with the Service Reminder. */
		user_ids?: Array<FleetioIdInput>;
		/** The IDs of any `Users` to watch the Service Reminder. */
		watcher_user_ids?: Array<FleetioIdInput>;
		comments_attributes?: Array<FleetioCommentsAttributesInput>;
	};
	'serviceReminders.delete': {
		/** The id of the relevant record */
		id: string;
	};
	'serviceReminders.get': {
		/** The id of the relevant record */
		id: string;
	};
	'serviceReminders.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			vehicle_id?: FleetioEqFilterInput;
			service_task_id?: FleetioEqFilterInput;
			service_reminder_status?: FleetioServiceReminderStatusFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			next_due_at?: FleetioSortAscDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'serviceReminders.update': {
		/** The id of the relevant record */
		id: string;
		service_task_id?: FleetioIdInput;
		/** The meter interval of which this Service Reminder should occur. */
		meter_interval?: number;
		/** The secondary meter interval of which this Service Reminder should occur. */
		secondary_meter_interval?: number;
		/** Indicates whether the Service Reminder is associated with a secondary meter. If this is not set, the value for the record will be set to `false`. */
		secondary_meter?: boolean;
		/** The number of time units according to `time_frequency` between each occurrence of the Service Reminder. */
		time_interval?: number;
		time_frequency?: FleetioFrequencyParameterInput;
		/** Indicates whether the Service Reminder is overridden. */
		overridden?: boolean;
		/** The meter value at which the Service Reminder is next due, if applicable. */
		next_due_meter_value?: number;
		/** The secondary meter value at which the Service Reminder is next due, if applicable. */
		next_due_secondary_meter_value?: number;
		/** We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		next_due_at?: string;
		/** The meter value threshold to which this Service Reminder will be due soon. */
		due_soon_meter_threshold?: number;
		/** The secondary meter value threshold to which this Service Reminder will be due soon. */
		due_soon_secondary_meter_threshold?: number;
		/** Indicates whether the Service Reminder is currently active. */
		active?: boolean;
		/** The number of time units according to `due_soon_time_threshold_frequency` between `due_soon_at` occurrences. */
		due_soon_time_threshold_interval?: number;
		due_soon_time_threshold_frequency?: FleetioFrequencyParameterInput;
		vehicle_id?: FleetioIdInput;
		/** Indicates whether the Service Reminder has a starting interval. */
		starting_interval?: boolean;
		/** The starting meter interval for this Service Reminder. */
		starting_meter_interval?: number;
		/** The starting secondary meter interval for this Service Reminder. */
		starting_secondary_meter_interval?: number;
		/** The starting time interval according to `starting_time_frequency` for time-based Service Reminders, if applicable. */
		starting_time_interval?: number;
		starting_time_frequency?: FleetioFrequencyParameterInput;
		/** The date and time until which the Service Reminder will be snoozed. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		snooze_until?: string;
		/** The IDs of any `Users` associated with the Service Reminder. */
		user_ids?: Array<FleetioIdInput>;
		/** The IDs of any `Users` to watch the Service Reminder. */
		watcher_user_ids?: Array<FleetioIdInput>;
		comments_attributes?: Array<FleetioCommentsAttributesInput>;
	};
	'serviceTasks.create': {
		/** The name of the Service Task. */
		name: string;
		/** A description of the Service Task. */
		description?: string | null;
	};
	'serviceTasks.delete': {
		/** The id of the relevant record */
		id: string;
	};
	'serviceTasks.get': {
		/** The id of the relevant record */
		id: string;
		/** Currently accepts `service_task_parts`. */
		expand?: {
			service_task_parts?: string;
		};
	};
	'serviceTasks.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			name?: FleetioLikeEqFilterInput;
			default_vmrs_assembly_id?: FleetioEqFilterInput;
			default_vmrs_component_id?: FleetioEqFilterInput;
			default_vmrs_reason_for_repair_id?: FleetioEqFilterInput;
			default_vmrs_system_group_id?: FleetioEqFilterInput;
			default_vmrs_system_id?: FleetioEqFilterInput;
			service_task_category_id?: FleetioEqFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'serviceTasks.update': {
		/** The id of the relevant record */
		id: string;
		/** The name of the Service Task. */
		name?: string;
		/** A description of the Service Task. */
		description?: string | null;
	};
	'submittedInspectionForms.delete': {
		/** The id of the relevant record */
		id: string;
	};
	'submittedInspectionForms.get': {
		/** The id of the relevant record */
		id: string;
	};
	'submittedInspectionForms.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
			submitted_at?: FleetioLtLteGtGteFilterInput;
			inspection_form_id?: FleetioEqFilterInput;
			inspection_form_version_id?: FleetioEqFilterInput;
			inspection_form_title?: FleetioLikeFilterInput;
			vehicle_id?: FleetioEqFilterInput;
			user_id?: FleetioEqFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			created_at?: FleetioSortAscDescInput;
			submitted_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
			id?: FleetioSortAscDescDefaultDescInput;
		};
	};
	'tires.create': {
		part_id?: FleetioIdInput;
		tire_position_id?: FleetioIdInput;
		/** Pressure */
		pressure?: number;
		/** Tread Depth */
		tread_depth?: number;
		/** Tire Identification Number (TIN) */
		tin?: string;
	};
	'tires.get': {
		/** The id of the relevant record */
		id: string;
	};
	'tires.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			axle_config_id?: FleetioIncludeEqFilterInput;
			vehicle_id?: FleetioIncludeEqFilterInput;
			part_id?: FleetioIncludeEqFilterInput;
			tire_position_id?: FleetioIncludeEqFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
			id?: FleetioSortAscDescDefaultDescInput;
		};
	};
	'tires.update': {
		/** The id of the relevant record */
		id: string;
		part_id?: FleetioNullableIdInput;
		tire_position_id?: FleetioNullableIdInput;
		/** Pressure */
		pressure?: number;
		/** Tread Depth */
		tread_depth?: number;
		/** Tire Identification Number (TIN) */
		tin?: string;
	};
	'users.getCurrent': Record<string, never>;
	'vehicle.listFuelEntries': {
		vehicle_id: number;
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			external_id?: FleetioLikeEqFilterInput;
			vendor_id?: FleetioEqFilterInput;
			date?: FleetioLtLteGtGteFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			date?: FleetioSortAscDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'vehicleAssignments.create': {
		/** If the `Contact` being assigned has an employee number, it can be included here. */
		contact_employee_number?: string;
		contact_id: FleetioIdInput;
		vehicle_id: FleetioIdInput;
		/** The date and time of this Vehicle Assignment. Dates in the future are accepted. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		started_at?: string;
		/** The date and time of this Vehicle Assignment ending. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		ended_at?: string;
		custom_fields?: FleetioCustomFieldsInput;
		/** A Vehicle Assignment may be associated with a starting [Meter Entry](/docs/api/meter-entries) */
		starting_meter_entry_attributes?: {
			/** The value is the actual number on the meter that increments over time. The unit is determined by the [configured `meter_unit`](https://help.fleetio.com/s/article/Fuel-Settings#vehicle-settings) on the associated Vehicle. */
			value?: number;
			/** If you attempt to save a meter value, which is too high or too low, Fleetio's validation rules will reject it. If you need to bypass this validation, you may [mark an entry as void](https://help.fleetio.com/s/article/Meter-Entry-Mark-As-Void-Unmark-As-Void). */
			void?: boolean;
		};
		/** A Vehicle Assignment may also be associated with an ending [Meter Entry](/docs/api/meter-entries) */
		ending_meter_entry_attributes?: {
			/** The value is the actual number on the meter that increments over time. The unit is determined by the [configured `meter_unit`](https://help.fleetio.com/s/article/Fuel-Settings#vehicle-settings) on the associated Vehicle. */
			value?: number;
			/** If you attempt to save a meter value, which is too high or too low, Fleetio's validation rules will reject it. If you need to bypass this validation, you may [mark an entry as void](https://help.fleetio.com/s/article/Meter-Entry-Mark-As-Void-Unmark-As-Void). */
			void?: boolean;
		};
		comments_attributes?: Array<FleetioCommentsAttributesInput>;
	};
	'vehicleAssignments.delete': {
		/** The id of the relevant record */
		id: string;
	};
	'vehicleAssignments.get': {
		/** The id of the relevant record */
		id: string;
	};
	'vehicleAssignments.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			contact_id?: FleetioEqFilterInput;
			vehicle_id?: FleetioEqFilterInput;
			ended_at?: FleetioLtLteGtGteFilterInput;
			started_at?: FleetioLtLteGtGteFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			started_at?: FleetioSortAscDescInput;
			ended_at?: FleetioSortAscDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
			id?: FleetioSortAscDescDefaultDescInput;
		};
	};
	'vehicleAssignments.unassign': {
		/** The id of the relevant record */
		id: string;
	};
	'vehicleAssignments.update': {
		/** The id of the relevant record */
		id: string;
		/** If the `Contact` being assigned has an employee number, it can be included here. */
		contact_employee_number?: string;
		contact_id?: FleetioIdInput;
		vehicle_id?: FleetioIdInput;
		/** The date and time of this Vehicle Assignment. Dates in the future are accepted. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		started_at?: string;
		/** The date and time of this Vehicle Assignment ending. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		ended_at?: string;
		custom_fields?: FleetioCustomFieldsInput;
		/** A Vehicle Assignment may be associated with a starting [Meter Entry](/docs/api/meter-entries) */
		starting_meter_entry_attributes?: {
			/** The value is the actual number on the meter that increments over time. The unit is determined by the [configured `meter_unit`](https://help.fleetio.com/s/article/Fuel-Settings#vehicle-settings) on the associated Vehicle. */
			value?: number;
			/** If you attempt to save a meter value, which is too high or too low, Fleetio's validation rules will reject it. If you need to bypass this validation, you may [mark an entry as void](https://help.fleetio.com/s/article/Meter-Entry-Mark-As-Void-Unmark-As-Void). */
			void?: boolean;
		};
		/** A Vehicle Assignment may also be associated with an ending [Meter Entry](/docs/api/meter-entries) */
		ending_meter_entry_attributes?: {
			/** The value is the actual number on the meter that increments over time. The unit is determined by the [configured `meter_unit`](https://help.fleetio.com/s/article/Fuel-Settings#vehicle-settings) on the associated Vehicle. */
			value?: number;
			/** If you attempt to save a meter value, which is too high or too low, Fleetio's validation rules will reject it. If you need to bypass this validation, you may [mark an entry as void](https://help.fleetio.com/s/article/Meter-Entry-Mark-As-Void-Unmark-As-Void). */
			void?: boolean;
		};
		comments_attributes?: Array<FleetioCommentsAttributesInput>;
	};
	'vehicleRenewalReminders.create': {
		vehicle_id: FleetioIdInput;
		vehicle_renewal_type_id: FleetioIdInput;
		/** The date and time at which this Renewal Reminder will be due next. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		next_due_at: string;
		/** The date and time at which this Renewal Reminder will be considered due soon. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		due_soon_at?: string;
		/** Used in conjunction with `due_soon_time_threshold_frequency`. Together they form a full due soon parameter eg; "1 week", "5 months", "10 years" */
		due_soon_time_threshold_interval?: number;
		due_soon_time_threshold_frequency?: FleetioFrequencyInput;
		/** Whether this Renewal Reminder is active. */
		active?: boolean;
		custom_fields?: FleetioCustomFieldsInput;
	};
	'vehicleRenewalReminders.delete': {
		/** The id of the relevant record */
		id: string;
	};
	'vehicleRenewalReminders.get': {
		/** The id of the relevant record */
		id: string;
	};
	'vehicleRenewalReminders.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			vehicle_id?: FleetioEqFilterInput;
			vehicle_renewal_type_id?: FleetioEqFilterInput;
			active?: FleetioEqFilterInput;
			vehicle_renewal_reminder_status?: FleetioVehicleRenewalReminderStatusFilterInput;
			due_soon_at?: FleetioLtLteGtGteFilterInput;
			last_sent_at?: FleetioLtLteGtGteFilterInput;
			next_due_at?: FleetioLtLteGtGteFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			due_soon_at?: FleetioSortAscDescInput;
			last_sent_at?: FleetioSortAscDescInput;
			next_due_at?: FleetioSortAscDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'vehicleRenewalReminders.update': {
		/** The id of the relevant record */
		id: string;
		vehicle_id?: FleetioIdInput;
		vehicle_renewal_type_id?: FleetioIdInput;
		/** The date and time at which this Renewal Reminder will be due next. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		next_due_at?: string;
		/** The date and time at which this Renewal Reminder will be considered due soon. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		due_soon_at?: string;
		/** Used in conjunction with `due_soon_time_threshold_frequency`. Together they form a full due soon parameter eg; "1 week", "5 months", "10 years" */
		due_soon_time_threshold_interval?: number;
		due_soon_time_threshold_frequency?: FleetioFrequencyInput;
		/** Whether this Renewal Reminder is active. */
		active?: boolean;
		custom_fields?: FleetioCustomFieldsInput;
	};
	'vehicleRenewalTypes.create': {
		name: string;
	};
	'vehicleRenewalTypes.delete': {
		/** The id of the relevant record */
		id: string;
	};
	'vehicleRenewalTypes.get': {
		/** The id of the relevant record */
		id: string;
	};
	'vehicleRenewalTypes.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			name?: FleetioLikeEqFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'vehicleRenewalTypes.update': {
		/** The id of the relevant record */
		id: string;
		name?: string;
	};
	'vehicleStatusChanges.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			vehicle_id?: FleetioEqFilterInput;
			from_vehicle_status_id?: FleetioEqFilterInput;
			to_vehicle_status_id?: FleetioEqFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			updated_at?: FleetioSortAscDescInput;
			vehicle_id?: FleetioSortAscDescInput;
		};
	};
	'vehicleStatuses.create': {
		/** The name of the Vehicle Status. Must be unique. */
		name: string;
		/** Whether this should be the default Vehicle Status for new `Vehicles`. */
		default?: boolean;
	};
	'vehicleStatuses.delete': {
		/** The id of the relevant record */
		id: string;
	};
	'vehicleStatuses.get': {
		/** The id of the relevant record */
		id: string;
	};
	'vehicleStatuses.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			name?: FleetioLikeEqFilterInput;
			color?: FleetioEqFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'vehicleStatuses.update': {
		/** The id of the relevant record */
		id: string;
		/** The name of the Vehicle Status. Must be unique. */
		name?: string;
		/** Whether this should be the default Vehicle Status for new `Vehicles`. */
		default?: boolean;
	};
	'vehicleTypes.create': {
		/** The name of the Vehicle Type. Must be unique. */
		name: string;
		/** Whether this Vehicle Type should be the default applied to new `Vehicles`. */
		default?: boolean;
	};
	'vehicleTypes.delete': {
		/** The id of the relevant record */
		id: string;
	};
	'vehicleTypes.get': {
		/** The id of the relevant record */
		id: string;
	};
	'vehicleTypes.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			name?: FleetioLikeEqFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'vehicleTypes.update': {
		/** The id of the relevant record */
		id: string;
		/** The name of the Vehicle Type. Must be unique. */
		name?: string;
		/** Whether this Vehicle Type should be the default applied to new `Vehicles`. */
		default?: boolean;
	};
	'vehicleWarranties.create': {
		vehicle_id: string;
		/** The name of this Warranty. Must be unique per Vehicle, ignoring case. */
		name: string;
		/** A description of what this Warranty covers. */
		description?: string | null;
		/** The contract number for this Warranty. */
		contract_number?: string | null;
		/** Indicates whether this Warranty is standard or extended coverage. */
		coverage_type?: 'standard' | 'extended' | null;
		/** The name of the manufacturer providing this Warranty. */
		manufacturer_name?: string | null;
		/** The date on which this Warranty's coverage begins. */
		start_date: string;
		/** The date on which this Warranty's coverage ends. Accepted as given, not derived from `start_date` and the term duration. */
		end_date?: string | null;
		/** The primary meter reading at which this Warranty's coverage begins. A start reading on either the primary or the secondary meter is required. */
		start_primary_meter?: number | null;
		/** The primary meter reading at which this Warranty's coverage ends. Accepted as given, not derived from `start_primary_meter` and the term duration. */
		end_primary_meter?: number | null;
		/** The secondary meter reading at which this Warranty's coverage begins. A start reading on either the primary or the secondary meter is required. */
		start_secondary_meter?: number | null;
		/** The secondary meter reading at which this Warranty's coverage ends. Accepted as given, not derived from `start_secondary_meter` and the term duration. */
		end_secondary_meter?: number | null;
		/** The number of primary meter units this Warranty covers. Required unless `primary_meter_unlimited` is `true` or the Warranty is covered by the secondary meter. */
		primary_meter_distance?: number | null;
		/** Indicates whether this Warranty's primary meter coverage is unlimited. */
		primary_meter_unlimited?: boolean;
		/** The number of secondary meter units this Warranty covers. On Vehicles that track a secondary meter, required unless `secondary_meter_unlimited` is `true` or the Warranty is covered by the primary meter. */
		secondary_meter_distance?: number | null;
		/** Indicates whether this Warranty's secondary meter coverage is unlimited. */
		secondary_meter_unlimited?: boolean;
		/** The unit of time in which this Warranty's term is measured. */
		term_duration_unit: 'months' | 'years';
		/** The length of this Warranty's term, in `term_duration_unit` units. */
		term_duration_value: number;
		/** The Vendor providing this Warranty. */
		vendor_id?: FleetioNullableIdInput;
		/** A link to the Vendor's warranty information. */
		vendor_warranties_url?: string | null;
	};
	'vehicleWarranties.delete': {
		vehicle_id: string;
		id: string;
	};
	'vehicleWarranties.get': {
		vehicle_id: string;
		id: string;
	};
	'vehicleWarranties.list': {
		vehicle_id: string;
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			name?: FleetioLikeEqFilterInput;
			coverage_type?: FleetioEqFilterInput;
			vendor_id?: FleetioEqFilterInput;
			start_date?: FleetioLtLteGtGteFilterInput;
			end_date?: FleetioLtLteGtGteFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			name?: FleetioSortAscDescInput;
			start_date?: FleetioSortAscDescInput;
			end_date?: FleetioSortAscDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'vehicleWarranties.update': {
		vehicle_id: string;
		id: string;
		/** The name of this Warranty. Must be unique per Vehicle, ignoring case. */
		name?: string;
		/** A description of what this Warranty covers. */
		description?: string | null;
		/** The contract number for this Warranty. */
		contract_number?: string | null;
		/** Indicates whether this Warranty is standard or extended coverage. */
		coverage_type?: 'standard' | 'extended' | null;
		/** The name of the manufacturer providing this Warranty. */
		manufacturer_name?: string | null;
		/** The date on which this Warranty's coverage begins. */
		start_date?: string;
		/** The date on which this Warranty's coverage ends. Accepted as given, not derived from `start_date` and the term duration. */
		end_date?: string | null;
		/** The primary meter reading at which this Warranty's coverage begins. A start reading on either the primary or the secondary meter is required. */
		start_primary_meter?: number | null;
		/** The primary meter reading at which this Warranty's coverage ends. Accepted as given, not derived from `start_primary_meter` and the term duration. */
		end_primary_meter?: number | null;
		/** The secondary meter reading at which this Warranty's coverage begins. A start reading on either the primary or the secondary meter is required. */
		start_secondary_meter?: number | null;
		/** The secondary meter reading at which this Warranty's coverage ends. Accepted as given, not derived from `start_secondary_meter` and the term duration. */
		end_secondary_meter?: number | null;
		/** The number of primary meter units this Warranty covers. Required unless `primary_meter_unlimited` is `true` or the Warranty is covered by the secondary meter. */
		primary_meter_distance?: number | null;
		/** Indicates whether this Warranty's primary meter coverage is unlimited. */
		primary_meter_unlimited?: boolean;
		/** The number of secondary meter units this Warranty covers. On Vehicles that track a secondary meter, required unless `secondary_meter_unlimited` is `true` or the Warranty is covered by the primary meter. */
		secondary_meter_distance?: number | null;
		/** Indicates whether this Warranty's secondary meter coverage is unlimited. */
		secondary_meter_unlimited?: boolean;
		/** The unit of time in which this Warranty's term is measured. */
		term_duration_unit?: 'months' | 'years';
		/** The length of this Warranty's term, in `term_duration_unit` units. */
		term_duration_value?: number;
		/** The Vendor providing this Warranty. */
		vendor_id?: FleetioNullableIdInput;
		/** A link to the Vendor's warranty information. */
		vendor_warranties_url?: string | null;
	};
	'vehicles.archive': {
		/** The Fleetio ID of the relevant Vehicle. You may also look up Vehicles by their VIN, license plate, or other external ID. See the guide on [External Vehicle Ids](/docs/guides/vehicles/external-vehicle-ids) for information on how to set this up. */
		id: string;
	};
	'vehicles.create': {
		/** The color of this Vehicle. */
		color?: string;
		/** The default image to assign to this Vehicle. */
		default_image?: {
			/** The URL of the image to set as this Vehicle's default image. Follow our [Attaching Documents and Images](/docs/overview/attaching-documents-and-images) guide to upload to our third party storage provider in order to obtain this URL. */
			file_url?: string;
		};
		/** The ID of the `Fuel Type` associated with this Vehicle. */
		fuel_type_id?: number;
		fuel_volume_units?: FleetioVolumeUnitInput;
		/** The id of the `Group` for the vehicle */
		group_id?: number;
		/** A pipe delimited group hierarchy. Ex: "Level 1|Level 2|Level 3". Where Level 1 is the parent of Level 2, and 2 is the parent of 3. Any missing nodes in the hierarchy will be created. */
		group_hierarchy?: string;
		/** The `label_id`(s) of any Labels to assign to this Vehicle. If you wish to keep any existing Labels, those IDs must be included in this array as well. */
		label_ids?: Array<FleetioIdInput>;
		/** The license plate number of this Vehicle. */
		license_plate?: string;
		/** The name of this Vehicle's manufacturer. */
		make?: string;
		primary_meter_unit: FleetioMeterUnitInput;
		/** The name of the model of this Vehicle. */
		model?: string;
		/** A name to assign to this Vehicle. Must be unique. */
		name: string;
		ownership?: FleetioVehicleOwnershipInput;
		/** The month in which this Vehicle's registration expires. */
		registration_expiration_month?: number;
		/** The state, province, or territory in which this Vehicle is registered. */
		registration_state?: string;
		/** Indicates whether or not this Vehicle has a secondary meter. */
		secondary_meter?: boolean;
		secondary_meter_unit?: FleetioMeterUnitInput;
		system_of_measurement?: FleetioMeasurementSystemInput;
		/** The trim level of this Vehicle. */
		trim?: string;
		/** The ID of the `Vehicle Status` for this Vehicle. */
		vehicle_status_id: number;
		/** The ID of the `Vehicle Type` for this Vehicle. */
		vehicle_type_id: number;
		/** The Vehicle Identification Number of this Vehicle. Must be unique. */
		vin?: string;
		/** This Vehicle's model year. */
		year?: number;
		/** The `vehicle_id`(s) of any Vehicles to link to this Vehicle. */
		linked_vehicle_ids?: Array<number>;
		purchase_detail?: {
			/** A comment about this Vehicle's purchase. */
			comment?: string;
			/** The date and time at which this Vehicle was purchased. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
			date?: string;
			/** The price of this Vehicle at the time of purchase. */
			price?: number;
			/** The ID of the `Vendor` from which this vehicle was purchased. */
			vendor_id?: number;
			/** The date and time at which this Vehicle's warranty expires. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
			warranty_expiration_date?: string;
			/** The meter value at which this Vehicle's warranty expires. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
			warranty_expiration_meter_value?: number;
			/** The meter value at the time of purchase. */
			'meter_entry_attributes.value'?: number;
			/** Indicates whether the `Meter Entry` created by passing `meter_entry_attributes.value` should be considered void. [Voiding Meter Entries](https://help.fleetio.com/s/article/Meter-Entry-Mark-As-Void-Unmark-As-Void) */
			'meter_entry_attributes.void'?: boolean;
		};
		/** Any [External IDs](/docs/guides/vehicles/external-vehicle-ids) associated with this Vehicle. */
		external_ids?: Record<string, FleetioJsonValue>;
		/** The name of the `Vehicle Status` associated with this Vehicle. */
		vehicle_status_name?: string;
		/** The name of the `Vehicle Type` associated with this Vehicle. */
		vehicle_type_name?: string;
		/** The date on which this Vehicle was put into service. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		in_service_date?: string;
		/** The meter value at which this Vehicle was put into service. */
		in_service_meter_value?: string;
		/** The estimated number of months this Vehicle will be in service. */
		estimated_service_months?: number;
		/** The estimated number of miles before which this Vehicle will be replaced. */
		estimated_replacement_mileage?: number;
		/** The estimated resale price of this Vehicle. */
		estimated_resale_price?: number;
		/** The date on which this Vehicle was or will be retired. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		out_of_service_date?: string;
		/** The meter value at which this Vehicle was or will be retired. */
		out_of_service_meter_value?: string;
		specs?: {
			/** The base towing capacity of the Vehicle. */
			base_towing_capacity?: number;
			/** The length of the Vehicle's bed. */
			bed_length?: number;
			/** The subtype of the Vehicle body. */
			body_subtype?: string;
			/** The body type of the Vehicle. */
			body_type?: string;
			/** The brake system used in the Vehicle. */
			brake_system?: string;
			/** Cargo volume of the Vehicle. */
			cargo_volume?: number;
			/** The curb weight of the Vehicle. */
			curb_weight?: number;
			/** The drive type of the Vehicle. */
			drive_type?: string;
			/** Aspiration type of the engine. */
			engine_aspiration?: string;
			/** Block type of the engine. */
			engine_block_type?: string;
			/** Bore size of the engine. */
			engine_bore?: number;
			/** Brand of the Vehicle's engine. */
			engine_brand?: string;
			/** Camshaft type of the engine. */
			engine_cam_type?: string;
			/** Compression ratio of the engine. */
			engine_compression?: number;
			/** Number of engine cylinders. */
			engine_cylinders?: number;
			/** Description of the Vehicle's engine. */
			engine_description?: string;
			/** The displacement of the Vehicle's engine. */
			engine_displacement?: number;
			/** Stroke length of the engine. */
			engine_stroke?: number;
			/** Number of engine valves. */
			engine_valves?: number;
			/** The EPA city fuel economy rating. */
			epa_city?: number;
			/** The combined EPA fuel economy rating. */
			epa_combined?: number;
			/** The EPA highway fuel economy rating. */
			epa_highway?: number;
			/** The recommended PSI for front tires. */
			front_tire_psi?: number;
			/** The type of front tires used in the Vehicle. */
			front_tire_type?: string;
			/** The front track width of the Vehicle. */
			front_track_width?: number;
			/** The diameter of the front wheels. */
			front_wheel_diameter?: string;
			/** Fuel induction method. */
			fuel_induction?: string;
			/** Fuel quality required for the engine. */
			fuel_quality?: string;
			/** The fuel tank capacity of the Vehicle. */
			fuel_tank_capacity?: number;
			/** The capacity of a second fuel tank, if applicable. */
			fuel_tank_2_capacity?: number;
			/** The Gross Vehicle Weight Rating (GVWR). */
			gross_vehicle_weight_rating?: number;
			/** The ground clearance of the Vehicle. */
			ground_clearance?: number;
			/** The height of the Vehicle. */
			height?: number;
			/** Interior volume of the Vehicle. */
			interior_volume?: number;
			/** The length of the Vehicle. */
			length?: number;
			/** Maximum horsepower produced by the engine. */
			max_hp?: number;
			/** The maximum payload capacity of the Vehicle. */
			max_payload?: number;
			/** Maximum torque produced by the engine. */
			max_torque?: number;
			/** Manufacturer's Suggested Retail Price (MSRP). */
			msrp?: number;
			/** Oil capacity of the engine. */
			oil_capacity?: number;
			/** Passenger volume of the Vehicle. */
			passenger_volume?: string;
			/** The type of rear axle used in the Vehicle. */
			rear_axle_type?: string;
			/** The recommended PSI for rear tires. */
			rear_tire_psi?: number;
			/** The type of rear tires used in the Vehicle. */
			rear_tire_type?: string;
			/** The rear track width of the Vehicle. */
			rear_track_width?: number;
			/** The diameter of the rear wheels. */
			rear_wheel_diameter?: string;
			/** Redline RPM of the engine. */
			redline_rpm?: string;
			/** Brand of the Vehicle's transmission. */
			transmission_brand?: string;
			/** Description of the Vehicle's transmission. */
			transmission_description?: string;
			/** Number of gears in the transmission. */
			transmission_gears?: number;
			/** Type of transmission. */
			transmission_type?: string;
			/** The wheelbase of the Vehicle. */
			wheelbase?: number;
			/** The width of the Vehicle. */
			width?: number;
		};
		custom_fields?: FleetioCustomFieldsInput;
	};
	'vehicles.delete': {
		/** The Fleetio ID of the relevant Vehicle. You may also look up Vehicles by their VIN, license plate, or other external ID. See the guide on [External Vehicle Ids](/docs/guides/vehicles/external-vehicle-ids) for information on how to set this up. */
		id: string;
	};
	'vehicles.get': {
		/** The Fleetio ID of the relevant Vehicle. You may also look up Vehicles by their VIN, license plate, or other external ID. See the guide on [External Vehicle Ids](/docs/guides/vehicles/external-vehicle-ids) for information on how to set this up. */
		id: string;
	};
	'vehicles.getCurrentAssignment': {
		/** The Fleetio ID of the relevant Vehicle. You may also look up Vehicles by their VIN, license plate, or other external ID. See the guide on [External Vehicle Ids](/docs/guides/vehicles/external-vehicle-ids) for information on how to set this up. */
		id: string;
	};
	'vehicles.getPurchaseDetails': {
		/** The Fleetio ID of the relevant Vehicle. You may also look up Vehicles by their VIN, license plate, or other external ID. See the guide on [External Vehicle Ids](/docs/guides/vehicles/external-vehicle-ids) for information on how to set this up. */
		id: string;
	};
	'vehicles.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: FleetioVehicleFiltersInput;
		/** The fields and direction to sort the results by. */
		sort?: FleetioVehicleSortsInput;
	};
	'vehicles.listArchived': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. If you have configured custom fields, These will be filterable using the custom field key with the prefix `custom_field_`, and support `like` and `eq` operations. */
		filter?: FleetioVehicleArchivedFiltersInput;
		/** The fields and direction to sort the results by. */
		sort?: FleetioArchivedSortsInput;
	};
	'vehicles.listLinkedVehicles': {
		/** The Fleetio ID of the relevant Vehicle. You may also look up Vehicles by their VIN, license plate, or other external ID. See the guide on [External Vehicle Ids](/docs/guides/vehicles/external-vehicle-ids) for information on how to set this up. */
		id: string;
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			name?: FleetioLikeEqFilterInput;
			vin?: FleetioLikeEqFilterInput;
			license_plate?: FleetioLikeEqFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
			id?: FleetioSortAscDescDefaultDescInput;
		};
	};
	'vehicles.listMeterEntries': {
		/** The Fleetio ID of the relevant Vehicle. You may also look up Vehicles by their VIN, license plate, or other external ID. See the guide on [External Vehicle Ids](/docs/guides/vehicles/external-vehicle-ids) for information on how to set this up. */
		id: string;
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			category?: FleetioIncludeFilterInput;
			meterable_type?: FleetioIncludeFilterInput;
			meterable_id?: FleetioEqFilterInput;
			date?: FleetioEqLtLteGtGteFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			date?: FleetioSortAscDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'vehicles.listServiceEntries': {
		/** The Fleetio ID of the relevant Vehicle. You may also look up Vehicles by their VIN, license plate, or other external ID. See the guide on [External Vehicle Ids](/docs/guides/vehicles/external-vehicle-ids) for information on how to set this up. */
		id: string;
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			reference?: FleetioLikeEqFilterInput;
			status?: FleetioIncludeFilterInput;
			labels?: FleetioIncludeFilterInput;
			completed_at?: FleetioLtLteGtGteFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			completed_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
			created_at?: FleetioSortAscDescInput;
		};
	};
	'vehicles.listVehicleAssignments': {
		/** The Fleetio ID of the relevant Vehicle. You may also look up Vehicles by their VIN, license plate, or other external ID. See the guide on [External Vehicle Ids](/docs/guides/vehicles/external-vehicle-ids) for information on how to set this up. */
		id: string;
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			contact_id?: FleetioEqFilterInput;
			ended_at?: FleetioLtLteGtGteFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			started_at?: FleetioSortAscDescInput;
			ended_at?: FleetioSortAscDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
			id?: FleetioSortAscDescDefaultDescInput;
		};
	};
	'vehicles.restore': {
		/** The Fleetio ID of the relevant Vehicle. You may also look up Vehicles by their VIN, license plate, or other external ID. See the guide on [External Vehicle Ids](/docs/guides/vehicles/external-vehicle-ids) for information on how to set this up. */
		id: string;
	};
	'vehicles.search': {
		start_cursor?: string;
		per_page?: number;
		filter?: FleetioVehicleFiltersInput;
		sort?: FleetioVehicleSortsInput;
	};
	'vehicles.searchArchived': {
		start_cursor?: string;
		per_page?: number;
		filter?: FleetioVehicleArchivedFiltersInput;
		sort?: FleetioArchivedSortsInput;
	};
	'vehicles.update': {
		/** The Fleetio ID of the relevant Vehicle. You may also look up Vehicles by their VIN, license plate, or other external ID. See the guide on [External Vehicle Ids](/docs/guides/vehicles/external-vehicle-ids) for information on how to set this up. */
		id: string;
		/** The color of this Vehicle. */
		color?: string;
		/** The default image to assign to this Vehicle. */
		default_image?: {
			/** The URL of the image to set as this Vehicle's default image. Follow our [Attaching Documents and Images](/docs/overview/attaching-documents-and-images) guide to upload to our third party storage provider in order to obtain this URL. */
			file_url?: string;
		};
		/** The ID of the `Fuel Type` associated with this Vehicle. */
		fuel_type_id?: number;
		fuel_volume_units?: FleetioVolumeUnitInput;
		/** The id of the `Group` for the vehicle */
		group_id?: number;
		/** A pipe delimited group hierarchy. Ex: "Level 1|Level 2|Level 3". Where Level 1 is the parent of Level 2, and 2 is the parent of 3. Any missing nodes in the hierarchy will be created. */
		group_hierarchy?: string;
		/** The `label_id`(s) of any Labels to assign to this Vehicle. If you wish to keep any existing Labels, those IDs must be included in this array as well. */
		label_ids?: Array<FleetioIdInput>;
		/** The license plate number of this Vehicle. */
		license_plate?: string;
		/** The name of this Vehicle's manufacturer. */
		make?: string;
		primary_meter_unit?: FleetioMeterUnitInput;
		/** The name of the model of this Vehicle. */
		model?: string;
		/** A name to assign to this Vehicle. Must be unique. */
		name?: string;
		ownership?: FleetioVehicleOwnershipInput;
		/** The month in which this Vehicle's registration expires. */
		registration_expiration_month?: number;
		/** The state, province, or territory in which this Vehicle is registered. */
		registration_state?: string;
		/** Indicates whether or not this Vehicle has a secondary meter. */
		secondary_meter?: boolean;
		secondary_meter_unit?: FleetioMeterUnitInput;
		system_of_measurement?: FleetioMeasurementSystemInput;
		/** The trim level of this Vehicle. */
		trim?: string;
		/** The ID of the `Vehicle Status` for this Vehicle. */
		vehicle_status_id?: number;
		/** The ID of the `Vehicle Type` for this Vehicle. */
		vehicle_type_id?: number;
		/** The Vehicle Identification Number of this Vehicle. Must be unique. */
		vin?: string;
		/** This Vehicle's model year. */
		year?: number;
		/** The `vehicle_id`(s) of any Vehicles to link to this Vehicle. */
		linked_vehicle_ids?: Array<number>;
		purchase_detail?: {
			/** A comment about this Vehicle's purchase. */
			comment?: string;
			/** The date and time at which this Vehicle was purchased. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
			date?: string;
			/** The price of this Vehicle at the time of purchase. */
			price?: number;
			/** The ID of the `Vendor` from which this vehicle was purchased. */
			vendor_id?: number;
			/** The date and time at which this Vehicle's warranty expires. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
			warranty_expiration_date?: string;
			/** The meter value at which this Vehicle's warranty expires. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
			warranty_expiration_meter_value?: number;
			/** The meter value at the time of purchase. */
			'meter_entry_attributes.value'?: number;
			/** Indicates whether the `Meter Entry` created by passing `meter_entry_attributes.value` should be considered void. [Voiding Meter Entries](https://help.fleetio.com/s/article/Meter-Entry-Mark-As-Void-Unmark-As-Void) */
			'meter_entry_attributes.void'?: boolean;
		};
		/** Any [External IDs](/docs/guides/vehicles/external-vehicle-ids) associated with this Vehicle. */
		external_ids?: Record<string, FleetioJsonValue>;
		/** The name of the `Vehicle Status` associated with this Vehicle. */
		vehicle_status_name?: string;
		/** The name of the `Vehicle Type` associated with this Vehicle. */
		vehicle_type_name?: string;
		/** The date on which this Vehicle was put into service. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		in_service_date?: string;
		/** The meter value at which this Vehicle was put into service. */
		in_service_meter_value?: string;
		/** The estimated number of months this Vehicle will be in service. */
		estimated_service_months?: number;
		/** The estimated number of miles before which this Vehicle will be replaced. */
		estimated_replacement_mileage?: number;
		/** The estimated resale price of this Vehicle. */
		estimated_resale_price?: number;
		/** The date on which this Vehicle was or will be retired. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		out_of_service_date?: string;
		/** The meter value at which this Vehicle was or will be retired. */
		out_of_service_meter_value?: string;
		specs?: {
			/** The base towing capacity of the Vehicle. */
			base_towing_capacity?: number;
			/** The length of the Vehicle's bed. */
			bed_length?: number;
			/** The subtype of the Vehicle body. */
			body_subtype?: string;
			/** The body type of the Vehicle. */
			body_type?: string;
			/** The brake system used in the Vehicle. */
			brake_system?: string;
			/** Cargo volume of the Vehicle. */
			cargo_volume?: number;
			/** The curb weight of the Vehicle. */
			curb_weight?: number;
			/** The drive type of the Vehicle. */
			drive_type?: string;
			/** Aspiration type of the engine. */
			engine_aspiration?: string;
			/** Block type of the engine. */
			engine_block_type?: string;
			/** Bore size of the engine. */
			engine_bore?: number;
			/** Brand of the Vehicle's engine. */
			engine_brand?: string;
			/** Camshaft type of the engine. */
			engine_cam_type?: string;
			/** Compression ratio of the engine. */
			engine_compression?: number;
			/** Number of engine cylinders. */
			engine_cylinders?: number;
			/** Description of the Vehicle's engine. */
			engine_description?: string;
			/** The displacement of the Vehicle's engine. */
			engine_displacement?: number;
			/** Stroke length of the engine. */
			engine_stroke?: number;
			/** Number of engine valves. */
			engine_valves?: number;
			/** The EPA city fuel economy rating. */
			epa_city?: number;
			/** The combined EPA fuel economy rating. */
			epa_combined?: number;
			/** The EPA highway fuel economy rating. */
			epa_highway?: number;
			/** The recommended PSI for front tires. */
			front_tire_psi?: number;
			/** The type of front tires used in the Vehicle. */
			front_tire_type?: string;
			/** The front track width of the Vehicle. */
			front_track_width?: number;
			/** The diameter of the front wheels. */
			front_wheel_diameter?: string;
			/** Fuel induction method. */
			fuel_induction?: string;
			/** Fuel quality required for the engine. */
			fuel_quality?: string;
			/** The fuel tank capacity of the Vehicle. */
			fuel_tank_capacity?: number;
			/** The capacity of a second fuel tank, if applicable. */
			fuel_tank_2_capacity?: number;
			/** The Gross Vehicle Weight Rating (GVWR). */
			gross_vehicle_weight_rating?: number;
			/** The ground clearance of the Vehicle. */
			ground_clearance?: number;
			/** The height of the Vehicle. */
			height?: number;
			/** Interior volume of the Vehicle. */
			interior_volume?: number;
			/** The length of the Vehicle. */
			length?: number;
			/** Maximum horsepower produced by the engine. */
			max_hp?: number;
			/** The maximum payload capacity of the Vehicle. */
			max_payload?: number;
			/** Maximum torque produced by the engine. */
			max_torque?: number;
			/** Manufacturer's Suggested Retail Price (MSRP). */
			msrp?: number;
			/** Oil capacity of the engine. */
			oil_capacity?: number;
			/** Passenger volume of the Vehicle. */
			passenger_volume?: string;
			/** The type of rear axle used in the Vehicle. */
			rear_axle_type?: string;
			/** The recommended PSI for rear tires. */
			rear_tire_psi?: number;
			/** The type of rear tires used in the Vehicle. */
			rear_tire_type?: string;
			/** The rear track width of the Vehicle. */
			rear_track_width?: number;
			/** The diameter of the rear wheels. */
			rear_wheel_diameter?: string;
			/** Redline RPM of the engine. */
			redline_rpm?: string;
			/** Brand of the Vehicle's transmission. */
			transmission_brand?: string;
			/** Description of the Vehicle's transmission. */
			transmission_description?: string;
			/** Number of gears in the transmission. */
			transmission_gears?: number;
			/** Type of transmission. */
			transmission_type?: string;
			/** The wheelbase of the Vehicle. */
			wheelbase?: number;
			/** The width of the Vehicle. */
			width?: number;
		};
		custom_fields?: FleetioCustomFieldsInput;
	};
	'vehiclesIssues.list': {
		/** The id of the `Vehicle` for the Issues returned. */
		id: string;
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			number?: FleetioEqFilterInput;
			reported_by_id?: FleetioEqFilterInput;
			assigned_contact_ids?: FleetioIncludeFilterInput;
			labels?: FleetioIncludeFilterInput;
			state?: FleetioIncludeFilterInput;
			due_date?: FleetioEqLtLteGtGteFilterInput;
			resolved_at?: FleetioLtLteGtGteFilterInput;
			reported_at?: FleetioLtLteGtGteFilterInput;
			closed_at?: FleetioLtLteGtGteFilterInput;
			reopened_at?: FleetioLtLteGtGteFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			due_date?: FleetioSortAscDescInput;
			resolved_at?: FleetioSortAscDescInput;
			reported_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
			created_at?: FleetioSortAscDescInput;
			id?: FleetioSortAscDescDefaultDescInput;
		};
	};
	'vehiclesLocationEntries.create': {
		id: string;
		contact_id?: number | null;
		/** We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		date?: string;
		latitude?: number;
		longitude?: number;
	};
	'vehiclesLocationEntries.delete': {
		vehicle_id: string;
		id: string;
	};
	'vehiclesLocationEntries.get': {
		vehicle_id: string;
		id: string;
	};
	'vehiclesLocationEntries.list': {
		id: string;
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			contact_id?: FleetioEqFilterInput;
			locatable_id?: FleetioEqFilterInput;
			locatable_type?: FleetioEqFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'vehiclesLocationEntries.update': {
		vehicle_id: string;
		id: string;
		contact_id?: number | null;
		/** We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		date?: string;
		latitude?: number;
		longitude?: number;
	};
	'vendors.archive': {
		/** The id of the relevant record */
		id: string;
	};
	'vendors.create': {
		/** The name of the Vendor. Must be unique. */
		name: string;
		/** Additional notes about the Vendor. Send null to clear them. */
		notes?: string | null;
		/** The city of the Vendor. */
		city?: string;
		/** The email address of the contact person for the Vendor. */
		contact_email?: string;
		/** The name of the contact person for the Vendor. */
		contact_name?: string;
		/** The phone number of the contact person for the Vendor. */
		contact_phone?: string;
		/** The country of the Vendor. */
		country?: string;
		/** An external ID for the Vendor. Must be unique. */
		external_id?: string;
		/** The phone number of the Vendor. */
		phone?: string;
		/** The postal code or ZIP code of the Vendor. */
		postal_code?: string;
		/** The region, state, province, or territory of the Vendor. */
		region?: string;
		/** The street address of the Vendor. */
		street_address?: string;
		/** The second line of the street address of the Vendor. */
		street_address_line_2?: string;
		/** The website of the Vendor. */
		website?: string;
		/** Indicates whether the Vendor provides fuel. Will be able to be listed on `Fuel Entries`. */
		fuel?: boolean;
		/** Indicates whether the Vendor provides service. This Vendor will be able to be listed on `Service Entries` and `Work Orders`. */
		service?: boolean;
		/** Indicates whether the Vendor provides parts. This Vendor will be able to be listed on `Parts` and `Purchase Orders`. */
		parts?: boolean;
		/** Indicates whether the Vendor provides vehicles. This Vendor will be able to be listed on `Acquisitions` and `Vehicles`. */
		vehicle?: boolean;
		custom_fields?: FleetioCustomFieldsInput;
	};
	'vendors.delete': {
		/** The id of the relevant record */
		id: string;
	};
	'vendors.get': {
		/** The id of the relevant record */
		id: string;
	};
	'vendors.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			name?: FleetioLikeEqFilterInput;
			external_id?: FleetioEqFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'vendors.listArchived': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			name?: FleetioLikeEqFilterInput;
			external_id?: FleetioEqFilterInput;
		};
	};
	'vendors.restore': {
		/** The id of the relevant record */
		id: string;
	};
	'vendors.update': {
		/** The id of the relevant record */
		id: string;
		/** The name of the Vendor. Must be unique. */
		name?: string;
		/** Additional notes about the Vendor. Send null to clear them. */
		notes?: string | null;
		/** The city of the Vendor. */
		city?: string;
		/** The email address of the contact person for the Vendor. */
		contact_email?: string;
		/** The name of the contact person for the Vendor. */
		contact_name?: string;
		/** The phone number of the contact person for the Vendor. */
		contact_phone?: string;
		/** The country of the Vendor. */
		country?: string;
		/** An external ID for the Vendor. Must be unique. */
		external_id?: string;
		/** The phone number of the Vendor. */
		phone?: string;
		/** The postal code or ZIP code of the Vendor. */
		postal_code?: string;
		/** The region, state, province, or territory of the Vendor. */
		region?: string;
		/** The street address of the Vendor. */
		street_address?: string;
		/** The second line of the street address of the Vendor. */
		street_address_line_2?: string;
		/** The website of the Vendor. */
		website?: string;
		/** Indicates whether the Vendor provides fuel. Will be able to be listed on `Fuel Entries`. */
		fuel?: boolean;
		/** Indicates whether the Vendor provides service. This Vendor will be able to be listed on `Service Entries` and `Work Orders`. */
		service?: boolean;
		/** Indicates whether the Vendor provides parts. This Vendor will be able to be listed on `Parts` and `Purchase Orders`. */
		parts?: boolean;
		/** Indicates whether the Vendor provides vehicles. This Vendor will be able to be listed on `Acquisitions` and `Vehicles`. */
		vehicle?: boolean;
		custom_fields?: FleetioCustomFieldsInput;
	};
	'vmrsReasonForRepairs.list': Record<string, never>;
	'watchers.list': {
		/** The Watchable type */
		watchable_type:
			| 'charging_entry'
			| 'contact_renewal_reminder'
			| 'equipment'
			| 'expense_entry'
			| 'fuel_entry'
			| 'issue'
			| 'purchase_order'
			| 'service_entry'
			| 'service_reminder'
			| 'vehicle'
			| 'vehicle_assignment'
			| 'vehicle_renewal_reminder'
			| 'vendor'
			| 'work_order';
		/** The id of the relevant record */
		id: string;
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: FleetioWatcherFiltersInput;
		/** The fields and direction to sort the results by. */
		sort?: FleetioWatcherSortsInput;
	};
	'watchers.search': {
		/** The Watchable type */
		watchable_type:
			| 'charging_entry'
			| 'contact_renewal_reminder'
			| 'equipment'
			| 'expense_entry'
			| 'fuel_entry'
			| 'issue'
			| 'purchase_order'
			| 'service_entry'
			| 'service_reminder'
			| 'vehicle'
			| 'vehicle_assignment'
			| 'vehicle_renewal_reminder'
			| 'vendor'
			| 'work_order';
		/** The id of the relevant record */
		id: string;
		start_cursor?: string;
		per_page?: number;
		filter?: FleetioWatcherFiltersInput;
		sort?: FleetioWatcherSortsInput;
	};
	'watchers.unwatch': {
		/** The Watchable type */
		watchable_type:
			| 'charging_entry'
			| 'contact_renewal_reminder'
			| 'equipment'
			| 'expense_entry'
			| 'fuel_entry'
			| 'issue'
			| 'purchase_order'
			| 'service_entry'
			| 'service_reminder'
			| 'vehicle'
			| 'vehicle_assignment'
			| 'vehicle_renewal_reminder'
			| 'vendor'
			| 'work_order';
		/** The id of the relevant record */
		id: string;
	};
	'watchers.watch': {
		/** The Watchable type */
		watchable_type:
			| 'charging_entry'
			| 'contact_renewal_reminder'
			| 'equipment'
			| 'expense_entry'
			| 'fuel_entry'
			| 'issue'
			| 'purchase_order'
			| 'service_entry'
			| 'service_reminder'
			| 'vehicle'
			| 'vehicle_assignment'
			| 'vehicle_renewal_reminder'
			| 'vendor'
			| 'work_order';
		/** The id of the relevant record */
		id: string;
	};
	'webhookEvents.get': {
		/** The id of the relevant record */
		id: string;
	};
	'webhookEvents.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			status?: FleetioIncludeFilterInput;
			event?: FleetioLikeEqFilterInput;
			webhook_id?: FleetioEqFilterInput;
			last_sent_at?: FleetioLtLteGtGteFilterInput;
			retried_at?: FleetioLtLteGtGteFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			retried_at?: FleetioSortAscDescInput;
			last_sent_at?: FleetioSortAscDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'webhooks.create': {
		all_events?: boolean;
		/** If the URL requires authentication, the value provided here gets passed as the HTTP 'Authorization' header */
		authorization?: string;
		contact_archived?: boolean;
		contact_assigned?: boolean;
		contact_comment_added?: boolean;
		contact_created?: boolean;
		contact_deleted?: boolean;
		contact_merged?: boolean;
		contact_updated?: boolean;
		description?: string;
		enabled?: boolean;
		equipment_comment_added?: boolean;
		equipment_created?: boolean;
		equipment_deleted?: boolean;
		equipment_updated?: boolean;
		expense_entry_comment_added?: boolean;
		expense_entry_created?: boolean;
		expense_entry_deleted?: boolean;
		expense_entry_updated?: boolean;
		fault_created?: boolean;
		fault_resolved?: boolean;
		fuel_entry_comment_added?: boolean;
		fuel_entry_created?: boolean;
		fuel_entry_deleted?: boolean;
		fuel_entry_updated?: boolean;
		import_completed?: boolean;
		issue_closed?: boolean;
		issue_comment_added?: boolean;
		issue_created?: boolean;
		issue_deleted?: boolean;
		issue_resolved?: boolean;
		issue_updated?: boolean;
		location_entry_created?: boolean;
		location_entry_deleted?: boolean;
		location_entry_updated?: boolean;
		meter_entry_created?: boolean;
		meter_entry_deleted?: boolean;
		meter_entry_updated?: boolean;
		part_comment_added?: boolean;
		part_created?: boolean;
		part_deleted?: boolean;
		part_updated?: boolean;
		place_created?: boolean;
		place_deleted?: boolean;
		place_updated?: boolean;
		place_visited?: boolean;
		purchase_order_approved?: boolean;
		purchase_order_closed?: boolean;
		purchase_order_comment_added?: boolean;
		purchase_order_created?: boolean;
		purchase_order_deleted?: boolean;
		purchase_order_pending_approval?: boolean;
		purchase_order_purchased?: boolean;
		purchase_order_received?: boolean;
		purchase_order_updated?: boolean;
		service_entry_comment_added?: boolean;
		service_entry_created?: boolean;
		service_entry_deleted?: boolean;
		service_entry_updated?: boolean;
		submitted_inspection_form_created?: boolean;
		submitted_inspection_form_deleted?: boolean;
		/** *Must begin with http:// or https:// */
		url: string;
		user_created?: boolean;
		user_updated?: boolean;
		user_archived?: boolean;
		vehicle_archived?: boolean;
		vehicle_assigned?: boolean;
		vehicle_assignment_created?: boolean;
		vehicle_assignment_deleted?: boolean;
		vehicle_assignment_updated?: boolean;
		vehicle_comment_added?: boolean;
		vehicle_created?: boolean;
		vehicle_deleted?: boolean;
		vehicle_group_changed?: boolean;
		vehicle_status_changed?: boolean;
		vehicle_updated?: boolean;
		vendor_comment_added?: boolean;
		vendor_created?: boolean;
		vendor_deleted?: boolean;
		vendor_updated?: boolean;
		work_order_comment_added?: boolean;
		work_order_created?: boolean;
		work_order_deleted?: boolean;
		work_order_document_added?: boolean;
		work_order_status_changed?: boolean;
		work_order_updated?: boolean;
	};
	'webhooks.delete': {
		/** The id of the relevant record */
		id: string;
	};
	'webhooks.get': {
		/** The id of the relevant record */
		id: string;
	};
	'webhooks.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			url?: FleetioLikeFilterInput;
			description?: FleetioLikeFilterInput;
			enabled?: FleetioEqFilterInput;
			created_by_id?: FleetioEqFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'webhooks.update': {
		/** The id of the relevant record */
		id: string;
		all_events?: boolean;
		/** If the URL requires authentication, the value provided here gets passed as the HTTP 'Authorization' header */
		authorization?: string;
		contact_archived?: boolean;
		contact_assigned?: boolean;
		contact_comment_added?: boolean;
		contact_created?: boolean;
		contact_deleted?: boolean;
		contact_merged?: boolean;
		contact_updated?: boolean;
		description?: string;
		enabled?: boolean;
		equipment_comment_added?: boolean;
		equipment_created?: boolean;
		equipment_deleted?: boolean;
		equipment_updated?: boolean;
		expense_entry_comment_added?: boolean;
		expense_entry_created?: boolean;
		expense_entry_deleted?: boolean;
		expense_entry_updated?: boolean;
		fault_created?: boolean;
		fault_resolved?: boolean;
		fuel_entry_comment_added?: boolean;
		fuel_entry_created?: boolean;
		fuel_entry_deleted?: boolean;
		fuel_entry_updated?: boolean;
		import_completed?: boolean;
		issue_closed?: boolean;
		issue_comment_added?: boolean;
		issue_created?: boolean;
		issue_deleted?: boolean;
		issue_resolved?: boolean;
		issue_updated?: boolean;
		location_entry_created?: boolean;
		location_entry_deleted?: boolean;
		location_entry_updated?: boolean;
		meter_entry_created?: boolean;
		meter_entry_deleted?: boolean;
		meter_entry_updated?: boolean;
		part_comment_added?: boolean;
		part_created?: boolean;
		part_deleted?: boolean;
		part_updated?: boolean;
		place_created?: boolean;
		place_deleted?: boolean;
		place_updated?: boolean;
		place_visited?: boolean;
		purchase_order_approved?: boolean;
		purchase_order_closed?: boolean;
		purchase_order_comment_added?: boolean;
		purchase_order_created?: boolean;
		purchase_order_deleted?: boolean;
		purchase_order_pending_approval?: boolean;
		purchase_order_purchased?: boolean;
		purchase_order_received?: boolean;
		purchase_order_updated?: boolean;
		service_entry_comment_added?: boolean;
		service_entry_created?: boolean;
		service_entry_deleted?: boolean;
		service_entry_updated?: boolean;
		submitted_inspection_form_created?: boolean;
		submitted_inspection_form_deleted?: boolean;
		/** *Must begin with http:// or https:// */
		url?: string;
		user_created?: boolean;
		user_updated?: boolean;
		user_archived?: boolean;
		vehicle_archived?: boolean;
		vehicle_assigned?: boolean;
		vehicle_assignment_created?: boolean;
		vehicle_assignment_deleted?: boolean;
		vehicle_assignment_updated?: boolean;
		vehicle_comment_added?: boolean;
		vehicle_created?: boolean;
		vehicle_deleted?: boolean;
		vehicle_group_changed?: boolean;
		vehicle_status_changed?: boolean;
		vehicle_updated?: boolean;
		vendor_comment_added?: boolean;
		vendor_created?: boolean;
		vendor_deleted?: boolean;
		vendor_updated?: boolean;
		work_order_comment_added?: boolean;
		work_order_created?: boolean;
		work_order_deleted?: boolean;
		work_order_document_added?: boolean;
		work_order_status_changed?: boolean;
		work_order_updated?: boolean;
	};
	'workOrderLineItem.create': {
		/** The id of the associated Work Order */
		work_order_id: string;
		type?: 'WorkOrderServiceTaskLineItem' | 'WorkOrderFreeTextLineItem';
		/** The Type of the item associated with the Work Order Line Item */
		item_type?: 'Issue' | 'ServiceTask';
		/** The ID of the item associated with this Work Order Line Item. */
		item_id?: number;
		description?: string;
		/** The IDs of any `Issues` associated with this Work Order Line Item. */
		issue_ids?: Array<number>;
		/** The cost of labor of this line item. */
		labor_cost?: number;
		/** The cost of `Parts` of this line item. */
		parts_cost?: number;
		/** The subtotal of this line item. */
		subtotal?: number;
		/** The ID of the VMRS Reason for Repair associated with this Work Order Line Item. */
		vmrs_reason_for_repair_id?: number;
		/** The ID of the VMRS System Group associated with this Work Order Line Item. */
		vmrs_system_group_id?: number;
		/** The ID of the VMRS System associated with this Work Order Line Item. */
		vmrs_system_id?: number;
		/** The ID of the VMRS Assembly associated with this Work Order Line Item. */
		vmrs_assembly_id?: number;
		/** The ID of the VMRS Component associated with this Work Order Line Item. */
		vmrs_component_id?: number;
		/** The sub line items associated with this Work Order Line Item. May be used for parts or labor. */
		work_order_sub_line_items_attributes?: Array<{
			/** The ID of an existing sub line item. Include it when updating a Work Order Line Item to change or remove that sub line item. Omit it to add a new one. */
			id?: number;
			/** The parent Work Order ID. */
			work_order_id?: number;
			/** The ID of the Part or Contact associated with this sub line item. */
			item_id?: number;
			item_type?: 'Part' | 'Contact';
			/** The quantity of labor or parts for this sub line item. */
			quantity?: number;
			/** The cost per unit of labor or parts for this sub line item. */
			unit_cost?: number;
			/** The subtotal of this sub line item. */
			subtotal?: number;
			/** The position of this sub line item in the list of sub line items. */
			position?: number;
			/** Set to `true` along with the `id` and `item_type` of an existing sub line item to delete it when updating a Work Order Line Item. The `item_type` is required; a sub line item sent without it is ignored. */
			_destroy?: boolean;
		}>;
		/** The part line items associated with this Work Order Line Item. May be used instead of `work_order_sub_line_items_attributes`. */
		work_order_part_line_items_attributes?: Array<{
			/** The parent Work Order ID. */
			work_order_id?: number;
			/** The ID of the Part associated with this part sub line item. */
			item_id?: number;
			item_type?: 'Part';
			/** The quantity of the Part for this part sub line item. */
			quantity?: number;
			/** The cost per unit of the Part for this part sub line item. */
			unit_cost?: number;
			/** The subtotal of the Part for this part sub line item. */
			subtotal?: number;
			/** The position of this part sub line item in the list of sub line items. */
			position?: number;
		}>;
		/** The labor line items associated with this Work Order Line Item. May be used instead of `work_order_sub_line_items_attributes`. */
		work_order_labor_line_items_attributes?: Array<{
			/** The parent Work Order ID. */
			work_order_id?: number;
			/** The ID of the Contact associated with this labor sub line item. */
			item_id?: number;
			item_type?: 'Contact';
			/** The quantity of labor for this labor sub line item. */
			quantity?: number;
			/** The cost per unit of labor for this labor sub line item. */
			unit_cost?: number;
			/** The subtotal of this labor sub line item. */
			subtotal?: number;
			/** The position of this labor sub line item in the list of sub line items. */
			position?: number;
		}>;
		auto_link_inspection_line_items?: FleetioAutoLinkInspectionLineItemsParameterInput;
	};
	'workOrderLineItems.delete': {
		/** The id of the associated Work Order */
		work_order_id: string;
		/** The id of the relevant record */
		id: string;
	};
	'workOrderLineItems.get': {
		/** The id of the associated Work Order */
		work_order_id: string;
		/** The id of the relevant record */
		id: string;
	};
	'workOrderLineItems.list': {
		/** The id of the associated Work Order */
		work_order_id: string;
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
		};
	};
	'workOrderLineItems.update': {
		/** The id of the associated Work Order */
		work_order_id: string;
		/** The id of the relevant record */
		id: string;
		type?: 'WorkOrderServiceTaskLineItem' | 'WorkOrderFreeTextLineItem';
		/** The Type of the item associated with the Work Order Line Item */
		item_type?: 'Issue' | 'ServiceTask';
		/** The ID of the item associated with this Work Order Line Item. */
		item_id?: number;
		description?: string;
		/** The IDs of any `Issues` associated with this Work Order Line Item. */
		issue_ids?: Array<number>;
		/** The cost of labor of this line item. */
		labor_cost?: number;
		/** The cost of `Parts` of this line item. */
		parts_cost?: number;
		/** The subtotal of this line item. */
		subtotal?: number;
		/** The ID of the VMRS Reason for Repair associated with this Work Order Line Item. */
		vmrs_reason_for_repair_id?: number;
		/** The ID of the VMRS System Group associated with this Work Order Line Item. */
		vmrs_system_group_id?: number;
		/** The ID of the VMRS System associated with this Work Order Line Item. */
		vmrs_system_id?: number;
		/** The ID of the VMRS Assembly associated with this Work Order Line Item. */
		vmrs_assembly_id?: number;
		/** The ID of the VMRS Component associated with this Work Order Line Item. */
		vmrs_component_id?: number;
		/** The sub line items associated with this Work Order Line Item. May be used for parts or labor. */
		work_order_sub_line_items_attributes?: Array<{
			/** The ID of an existing sub line item. Include it when updating a Work Order Line Item to change or remove that sub line item. Omit it to add a new one. */
			id?: number;
			/** The parent Work Order ID. */
			work_order_id?: number;
			/** The ID of the Part or Contact associated with this sub line item. */
			item_id?: number;
			item_type?: 'Part' | 'Contact';
			/** The quantity of labor or parts for this sub line item. */
			quantity?: number;
			/** The cost per unit of labor or parts for this sub line item. */
			unit_cost?: number;
			/** The subtotal of this sub line item. */
			subtotal?: number;
			/** The position of this sub line item in the list of sub line items. */
			position?: number;
			/** Set to `true` along with the `id` and `item_type` of an existing sub line item to delete it when updating a Work Order Line Item. The `item_type` is required; a sub line item sent without it is ignored. */
			_destroy?: boolean;
		}>;
		/** The part line items associated with this Work Order Line Item. May be used instead of `work_order_sub_line_items_attributes`. */
		work_order_part_line_items_attributes?: Array<{
			/** The parent Work Order ID. */
			work_order_id?: number;
			/** The ID of the Part associated with this part sub line item. */
			item_id?: number;
			item_type?: 'Part';
			/** The quantity of the Part for this part sub line item. */
			quantity?: number;
			/** The cost per unit of the Part for this part sub line item. */
			unit_cost?: number;
			/** The subtotal of the Part for this part sub line item. */
			subtotal?: number;
			/** The position of this part sub line item in the list of sub line items. */
			position?: number;
		}>;
		/** The labor line items associated with this Work Order Line Item. May be used instead of `work_order_sub_line_items_attributes`. */
		work_order_labor_line_items_attributes?: Array<{
			/** The parent Work Order ID. */
			work_order_id?: number;
			/** The ID of the Contact associated with this labor sub line item. */
			item_id?: number;
			item_type?: 'Contact';
			/** The quantity of labor for this labor sub line item. */
			quantity?: number;
			/** The cost per unit of labor for this labor sub line item. */
			unit_cost?: number;
			/** The subtotal of this labor sub line item. */
			subtotal?: number;
			/** The position of this labor sub line item in the list of sub line items. */
			position?: number;
		}>;
		auto_link_inspection_line_items?: FleetioAutoLinkInspectionLineItemsParameterInput;
	};
	'workOrderStatuses.get': {
		/** The id of the relevant record */
		id: string;
	};
	'workOrderStatuses.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return. */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			name?: FleetioLikeEqFilterInput;
			color?: FleetioEqFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			id?: FleetioSortAscDescDefaultDescInput;
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
		};
	};
	'workOrders.create': {
		/** The date and time at which this Work Order was issued. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		issued_at: string;
		/** The date and time at which this Work Order was started. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		started_at?: string;
		/** The date and time at which this Work Order was completed. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		completed_at?: string;
		work_order_status_id: FleetioIdInput;
		/** The number of the `Invoice` associated with this Work Order. */
		invoice_number?: string;
		vendor_id?: FleetioNullableIdInput;
		/** The name of the `Vendor` associated with this Work Order. */
		vendor_name?: string;
		vehicle_id: FleetioIdInput;
		/** The name of the `Vehicle` associated with this Work Order. */
		vehicle_name?: string;
		/** The type of discount applied to this Work Order. */
		discount_type?: 'percentage' | 'fixed';
		/** The discount amount in decimal currency units applied to this Work Order. */
		discount?: number;
		/** The percentage of the discount applied to this Work Order. Used if `discount_type` is set to `percentage`. */
		discount_percentage?: number;
		/** The percentage of the parts markup applied to this Work Order. Used if `parts_markup_type` is set to `percentage`. Note: Parts markup fields are only writiable for Premium tier Fleetio Plan. */
		parts_markup_percentage?: number;
		/** The type of parts markup to apply to this record. Note: Parts markup fields are only writiable for Premium tier Fleetio Plan. */
		parts_markup_type?: 'fixed' | 'percentage';
		/** The amount of the parts markup applied to this Work Order. Used if `parts_markup_type` is set to `fixed`. Note: Parts markup fields are only writiable for Premium tier Fleetio Plan. */
		parts_markup?: number;
		/** The percentage of the labor markup applied to this Work Order. Used if `labor_markup_type` is set to `percentage`. Note: Labor markup fields are only writiable for Premium tier Fleetio Plan. */
		labor_markup_percentage?: number;
		/** The type of labor markup to apply to this record. Note: Labor markup fields are only writiable for Premium tier Fleetio Plan. */
		labor_markup_type?: 'fixed' | 'percentage';
		/** The amount of the labor markup applied to this Work Order. Used if `labor_markup_type` is set to `fixed`. Note: Labor markup fields are only writiable for Premium tier Fleetio Plan. */
		labor_markup?: number;
		/** The percentage of the first tax applied to this Work Order. Used if `tax_1_type` is set to `percentage`. */
		tax_1_percentage?: number;
		tax_1_type?: FleetioTaxTypeInput;
		/** The amount of the first tax applied to this Work Order. Used if `tax_1_type` is set to `amount`. */
		tax_1?: number;
		/** The percentage of the second tax applied to this Work Order. Used if `tax_2_type` is set to `percentage`. */
		tax_2_percentage?: number;
		tax_2_type?: FleetioTaxTypeInput;
		/** The amount of the second tax applied to this Work Order. Used if `tax_2_type` is set to `amount`. */
		tax_2?: number;
		issued_by_id?: FleetioNullableIdInput;
		contact_id?: FleetioNullableIdInput;
		label_list?: FleetioLabelListParametersInput;
		/** The number of the `Purchase Order` associated with this Work Order. */
		purchase_order_number?: string;
		/** A description of this Work Order. */
		description?: string;
		/** The number to be applied to this Work Order. Must be unique. */
		number?: number;
		/** A Work Order may also be associated with a [Meter Entry](/docs/api/meter-entries). */
		meter_entry_attributes?: {
			/** The value is the actual number on the meter that increments over time. The unit is determined by the [configured `meter_unit`](https://help.fleetio.com/s/article/Fuel-Settings#vehicle-settings) on the associated Vehicle. */
			value?: number;
			/** If you attempt to save a meter value, which is too high or too low, Fleetio's validation rules will reject it. If you need to bypass this validation, you may [mark an entry as void](https://help.fleetio.com/s/article/Meter-Entry-Mark-As-Void-Unmark-As-Void). */
			void?: boolean;
		};
		/** A Work Order may also be associated with a secondary [Meter Entry](/docs/api/meter-entries). */
		secondary_meter_entry_attributes?: {
			/** The value is the actual number on the meter that increments over time. The unit is determined by the [configured `meter_unit`](https://help.fleetio.com/s/article/Fuel-Settings#vehicle-settings) on the associated Vehicle. */
			value?: number;
			/** If you attempt to save a meter value, which is too high or too low, Fleetio's validation rules will reject it. If you need to bypass this validation, you may [mark an entry as void](https://help.fleetio.com/s/article/Meter-Entry-Mark-As-Void-Unmark-As-Void). */
			void?: boolean;
		};
		/** The meter reading at the start of this Work Order. */
		starting_meter_entry_attributes?: {
			/** The value is the actual number on the meter that increments over time. The unit is determined by the [configured `meter_unit`](https://help.fleetio.com/s/article/Fuel-Settings#vehicle-settings) on the associated Vehicle. */
			value?: number;
			/** If you attempt to save a meter value, which is too high or too low, Fleetio's validation rules will reject it. If you need to bypass this validation, you may [mark an entry as void](https://help.fleetio.com/s/article/Meter-Entry-Mark-As-Void-Unmark-As-Void). */
			void?: boolean;
		};
		/** The meter reading at the end of this Work Order. */
		ending_meter_entry_attributes?: {
			/** The value is the actual number on the meter that increments over time. The unit is determined by the [configured `meter_unit`](https://help.fleetio.com/s/article/Fuel-Settings#vehicle-settings) on the associated Vehicle. */
			value?: number;
			/** If you attempt to save a meter value, which is too high or too low, Fleetio's validation rules will reject it. If you need to bypass this validation, you may [mark an entry as void](https://help.fleetio.com/s/article/Meter-Entry-Mark-As-Void-Unmark-As-Void). */
			void?: boolean;
		};
		/** The secondary meter reading at the start of this Work Order. */
		starting_secondary_meter_entry_attributes?: {
			/** The value is the actual number on the meter that increments over time. The unit is determined by the [configured `meter_unit`](https://help.fleetio.com/s/article/Fuel-Settings#vehicle-settings) on the associated Vehicle. */
			value?: number;
			/** If you attempt to save a meter value, which is too high or too low, Fleetio's validation rules will reject it. If you need to bypass this validation, you may [mark an entry as void](https://help.fleetio.com/s/article/Meter-Entry-Mark-As-Void-Unmark-As-Void). */
			void?: boolean;
		};
		/** The secondary meter reading at the end of this Work Order. */
		ending_secondary_meter_entry_attributes?: {
			/** The value is the actual number on the meter that increments over time. The unit is determined by the [configured `meter_unit`](https://help.fleetio.com/s/article/Fuel-Settings#vehicle-settings) on the associated Vehicle. */
			value?: number;
			/** If you attempt to save a meter value, which is too high or too low, Fleetio's validation rules will reject it. If you need to bypass this validation, you may [mark an entry as void](https://help.fleetio.com/s/article/Meter-Entry-Mark-As-Void-Unmark-As-Void). */
			void?: boolean;
		};
		custom_fields?: FleetioCustomFieldsInput;
		/** Use start meter for completion meter? */
		ending_meter_same_as_start?: boolean;
		vmrs_repair_priority_class_id?: FleetioNullableIdInput;
		/** The date and time at which this Work Order is scheduled. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		scheduled_at?: string;
		/** The date and time at which this Work Order is expected to be completed. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		expected_completed_at?: string;
		/** A list of `Comments` to be added to this Work Order. */
		comments_attributes?: Array<FleetioCommentsAttributesInput>;
		/** A list of `Work Order Line Items` to be added to this Work Order. */
		work_order_line_items_attributes?: Array<FleetioWorkOrderLineItemsAttributesInput>;
		/** A list of `Work Order Sub Line Items` to be added to this Work Order. */
		work_order_sub_line_items_attributes?: Array<FleetioWorkOrderSubLineItemsAttributesInput>;
		/** A list of `Issues` to be added to this Work Order. */
		issue_ids?: Array<FleetioNullableIdInput>;
		/** A list of `Labels` to be added to this Work Order. */
		label_ids?: Array<FleetioNullableIdInput>;
		/** An array of one or more document objects to add to the record. Follow our [Attaching Documents and Images](/docs/overview/attaching-documents-and-images) guide to upload to our third party storage provider in order to obtain `file_url`. */
		documents_attributes?: Array<{
			/** The name to give the file which will be shown in the UI. */
			name?: string;
			/** The URL obtained from our storage provider that points to the file. */
			file_url?: string;
			/** The MIME type of the file. For example, `application/pdf`. */
			file_mime_type?: string;
			/** The name of the file. */
			file_name?: string;
			/** The size of the file in bytes. */
			file_size?: number;
		}>;
		/** An array of one or more image objects to add to the record. Follow our [Attaching Documents and Images](/docs/overview/attaching-documents-and-images) guide to upload to our third party storage provider in order to obtain `file_url`. */
		images_attributes?: Array<{
			/** The name to give the image which will be shown in the UI. */
			name?: string;
			/** The URL obtained from our storage provider that points to the image. */
			file_url?: string;
			/** The MIME type of the image. For example, `image/png`. */
			file_mime_type?: string;
			/** The name of the image. */
			file_name?: string;
			/** The size of the image file in bytes. */
			file_size?: number;
		}>;
		auto_link_inspection_line_items?: FleetioAutoLinkInspectionLineItemsParameterInput;
	};
	'workOrders.delete': {
		/** The id of the relevant record */
		id: string;
	};
	'workOrders.get': {
		/** The id of the relevant record */
		id: string;
	};
	'workOrders.list': {
		/** The start cursor for Keyset pagination. */
		start_cursor?: string;
		/** The number of records per page to return */
		per_page?: number;
		/** The fields, operations, and values to filter the records by. */
		filter?: {
			contact_id?: FleetioEqFilterInput;
			created_by_id?: FleetioEqFilterInput;
			issued_by_id?: FleetioEqFilterInput;
			vehicle_id?: FleetioEqFilterInput;
			vendor_id?: FleetioEqFilterInput;
			vmrs_repair_priority_class_id?: FleetioEqFilterInput;
			purchase_order_number?: FleetioLikeEqFilterInput;
			invoice_number?: FleetioLikeEqFilterInput;
			number?: FleetioEqFilterInput;
			labels?: FleetioIncludeFilterInput;
			work_order_status_name?: FleetioIncludeFilterInput;
			created_at?: FleetioLtLteGtGteFilterInput;
			updated_at?: FleetioLtLteGtGteFilterInput;
		};
		/** The fields and direction to sort the results by. */
		sort?: {
			created_at?: FleetioSortAscDescInput;
			updated_at?: FleetioSortAscDescInput;
			id?: FleetioSortAscDescDefaultDescInput;
		};
	};
	'workOrders.update': {
		/** The id of the relevant record */
		id: string;
		/** The date and time at which this Work Order was issued. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		issued_at?: string;
		/** The date and time at which this Work Order was started. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		started_at?: string;
		/** The date and time at which this Work Order was completed. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		completed_at?: string;
		work_order_status_id?: FleetioIdInput;
		/** The number of the `Invoice` associated with this Work Order. */
		invoice_number?: string;
		vendor_id?: FleetioNullableIdInput;
		/** The name of the `Vendor` associated with this Work Order. */
		vendor_name?: string;
		vehicle_id?: FleetioIdInput;
		/** The name of the `Vehicle` associated with this Work Order. */
		vehicle_name?: string;
		/** The type of discount applied to this Work Order. */
		discount_type?: 'percentage' | 'fixed';
		/** The discount amount in decimal currency units applied to this Work Order. */
		discount?: number;
		/** The percentage of the discount applied to this Work Order. Used if `discount_type` is set to `percentage`. */
		discount_percentage?: number;
		/** The percentage of the parts markup applied to this Work Order. Used if `parts_markup_type` is set to `percentage`. Note: Parts markup fields are only writiable for Premium tier Fleetio Plan. */
		parts_markup_percentage?: number;
		/** The type of parts markup to apply to this record. Note: Parts markup fields are only writiable for Premium tier Fleetio Plan. */
		parts_markup_type?: 'fixed' | 'percentage';
		/** The amount of the parts markup applied to this Work Order. Used if `parts_markup_type` is set to `fixed`. Note: Parts markup fields are only writiable for Premium tier Fleetio Plan. */
		parts_markup?: number;
		/** The percentage of the labor markup applied to this Work Order. Used if `labor_markup_type` is set to `percentage`. Note: Labor markup fields are only writiable for Premium tier Fleetio Plan. */
		labor_markup_percentage?: number;
		/** The type of labor markup to apply to this record. Note: Labor markup fields are only writiable for Premium tier Fleetio Plan. */
		labor_markup_type?: 'fixed' | 'percentage';
		/** The amount of the labor markup applied to this Work Order. Used if `labor_markup_type` is set to `fixed`. Note: Labor markup fields are only writiable for Premium tier Fleetio Plan. */
		labor_markup?: number;
		/** The percentage of the first tax applied to this Work Order. Used if `tax_1_type` is set to `percentage`. */
		tax_1_percentage?: number;
		tax_1_type?: FleetioTaxTypeInput;
		/** The amount of the first tax applied to this Work Order. Used if `tax_1_type` is set to `amount`. */
		tax_1?: number;
		/** The percentage of the second tax applied to this Work Order. Used if `tax_2_type` is set to `percentage`. */
		tax_2_percentage?: number;
		tax_2_type?: FleetioTaxTypeInput;
		/** The amount of the second tax applied to this Work Order. Used if `tax_2_type` is set to `amount`. */
		tax_2?: number;
		issued_by_id?: FleetioNullableIdInput;
		contact_id?: FleetioNullableIdInput;
		label_list?: FleetioLabelListParametersInput;
		/** The number of the `Purchase Order` associated with this Work Order. */
		purchase_order_number?: string;
		/** A description of this Work Order. */
		description?: string;
		/** The number to be applied to this Work Order. Must be unique. */
		number?: number;
		/** A Work Order may also be associated with a [Meter Entry](/docs/api/meter-entries). */
		meter_entry_attributes?: {
			/** The value is the actual number on the meter that increments over time. The unit is determined by the [configured `meter_unit`](https://help.fleetio.com/s/article/Fuel-Settings#vehicle-settings) on the associated Vehicle. */
			value?: number;
			/** If you attempt to save a meter value, which is too high or too low, Fleetio's validation rules will reject it. If you need to bypass this validation, you may [mark an entry as void](https://help.fleetio.com/s/article/Meter-Entry-Mark-As-Void-Unmark-As-Void). */
			void?: boolean;
		};
		/** A Work Order may also be associated with a secondary [Meter Entry](/docs/api/meter-entries). */
		secondary_meter_entry_attributes?: {
			/** The value is the actual number on the meter that increments over time. The unit is determined by the [configured `meter_unit`](https://help.fleetio.com/s/article/Fuel-Settings#vehicle-settings) on the associated Vehicle. */
			value?: number;
			/** If you attempt to save a meter value, which is too high or too low, Fleetio's validation rules will reject it. If you need to bypass this validation, you may [mark an entry as void](https://help.fleetio.com/s/article/Meter-Entry-Mark-As-Void-Unmark-As-Void). */
			void?: boolean;
		};
		/** The meter reading at the start of this Work Order. */
		starting_meter_entry_attributes?: {
			/** The value is the actual number on the meter that increments over time. The unit is determined by the [configured `meter_unit`](https://help.fleetio.com/s/article/Fuel-Settings#vehicle-settings) on the associated Vehicle. */
			value?: number;
			/** If you attempt to save a meter value, which is too high or too low, Fleetio's validation rules will reject it. If you need to bypass this validation, you may [mark an entry as void](https://help.fleetio.com/s/article/Meter-Entry-Mark-As-Void-Unmark-As-Void). */
			void?: boolean;
		};
		/** The meter reading at the end of this Work Order. */
		ending_meter_entry_attributes?: {
			/** The value is the actual number on the meter that increments over time. The unit is determined by the [configured `meter_unit`](https://help.fleetio.com/s/article/Fuel-Settings#vehicle-settings) on the associated Vehicle. */
			value?: number;
			/** If you attempt to save a meter value, which is too high or too low, Fleetio's validation rules will reject it. If you need to bypass this validation, you may [mark an entry as void](https://help.fleetio.com/s/article/Meter-Entry-Mark-As-Void-Unmark-As-Void). */
			void?: boolean;
		};
		/** The secondary meter reading at the start of this Work Order. */
		starting_secondary_meter_entry_attributes?: {
			/** The value is the actual number on the meter that increments over time. The unit is determined by the [configured `meter_unit`](https://help.fleetio.com/s/article/Fuel-Settings#vehicle-settings) on the associated Vehicle. */
			value?: number;
			/** If you attempt to save a meter value, which is too high or too low, Fleetio's validation rules will reject it. If you need to bypass this validation, you may [mark an entry as void](https://help.fleetio.com/s/article/Meter-Entry-Mark-As-Void-Unmark-As-Void). */
			void?: boolean;
		};
		/** The secondary meter reading at the end of this Work Order. */
		ending_secondary_meter_entry_attributes?: {
			/** The value is the actual number on the meter that increments over time. The unit is determined by the [configured `meter_unit`](https://help.fleetio.com/s/article/Fuel-Settings#vehicle-settings) on the associated Vehicle. */
			value?: number;
			/** If you attempt to save a meter value, which is too high or too low, Fleetio's validation rules will reject it. If you need to bypass this validation, you may [mark an entry as void](https://help.fleetio.com/s/article/Meter-Entry-Mark-As-Void-Unmark-As-Void). */
			void?: boolean;
		};
		custom_fields?: FleetioCustomFieldsInput;
		/** Use start meter for completion meter? */
		ending_meter_same_as_start?: boolean;
		vmrs_repair_priority_class_id?: FleetioNullableIdInput;
		/** The date and time at which this Work Order is scheduled. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		scheduled_at?: string;
		/** The date and time at which this Work Order is expected to be completed. We recommend using [ISO-8601](/docs/overview/date-formatting) formatted dates to avoid ambiguity. */
		expected_completed_at?: string;
		/** A list of `Comments` to be added to this Work Order. */
		comments_attributes?: Array<FleetioCommentsAttributesInput>;
		/** A list of `Work Order Line Items` to be added to this Work Order. */
		work_order_line_items_attributes?: Array<FleetioWorkOrderLineItemsAttributesInput>;
		/** A list of `Work Order Sub Line Items` to be added to this Work Order. */
		work_order_sub_line_items_attributes?: Array<FleetioWorkOrderSubLineItemsAttributesInput>;
		/** A list of `Issues` to be added to this Work Order. */
		issue_ids?: Array<FleetioNullableIdInput>;
		/** A list of `Labels` to be added to this Work Order. */
		label_ids?: Array<FleetioNullableIdInput>;
		/** An array of one or more document objects to add to the record. Follow our [Attaching Documents and Images](/docs/overview/attaching-documents-and-images) guide to upload to our third party storage provider in order to obtain `file_url`. */
		documents_attributes?: Array<{
			/** The name to give the file which will be shown in the UI. */
			name?: string;
			/** The URL obtained from our storage provider that points to the file. */
			file_url?: string;
			/** The MIME type of the file. For example, `application/pdf`. */
			file_mime_type?: string;
			/** The name of the file. */
			file_name?: string;
			/** The size of the file in bytes. */
			file_size?: number;
		}>;
		/** An array of one or more image objects to add to the record. Follow our [Attaching Documents and Images](/docs/overview/attaching-documents-and-images) guide to upload to our third party storage provider in order to obtain `file_url`. */
		images_attributes?: Array<{
			/** The name to give the image which will be shown in the UI. */
			name?: string;
			/** The URL obtained from our storage provider that points to the image. */
			file_url?: string;
			/** The MIME type of the image. For example, `image/png`. */
			file_mime_type?: string;
			/** The name of the image. */
			file_name?: string;
			/** The size of the image file in bytes. */
			file_size?: number;
		}>;
		auto_link_inspection_line_items?: FleetioAutoLinkInspectionLineItemsParameterInput;
	};
};

export type FleetioOperationOutputs = {
	'accidents.create':
		| FleetioAccident
		| { ok: true; status: number; body?: unknown };
	'accidents.delete':
		| {
				ok?: boolean | null;
				status?: number | null;
				body?: FleetioJsonValue | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'accidents.get':
		| FleetioAccident
		| { ok: true; status: number; body?: unknown };
	'accidents.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							vehicle_id?: FleetioEqFilter | null;
					  }
					| {
							driver_id?: FleetioEqFilter | null;
					  }
					| {
							state?: FleetioEqFilter | null;
					  }
					| {
							external_id?: FleetioEqFilter | null;
					  }
					| {
							occurred_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							id?: FleetioSortAscDesc | null;
					  }
					| {
							occurred_at?: FleetioSortAscDesc | null;
					  }
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioAccident> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'accidents.update':
		| FleetioAccident
		| { ok: true; status: number; body?: unknown };
	'accounts.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							account_name?: FleetioLikeEqFilter | null;
					  }
					| {
							account_url_token?: FleetioEqFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioAccount> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'acquisitions.create':
		| FleetioAcquisition
		| { ok: true; status: number; body?: unknown };
	'acquisitions.delete':
		| FleetioAcquisition
		| { ok: true; status: number; body?: unknown };
	'acquisitions.get':
		| FleetioAcquisition
		| { ok: true; status: number; body?: unknown };
	'acquisitions.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							acquisition_type?: FleetioAcquisitionTypeFilter | null;
					  }
					| {
							reference_number?: FleetioLikeEqFilter | null;
					  }
					| {
							vehicle_id?: FleetioEqFilter | null;
					  }
					| {
							lender_id?: FleetioEqFilter | null;
					  }
					| {
							vendor_id?: FleetioEqFilter | null;
					  }
					| {
							acquisition_date?: FleetioEqLtLteGtGteFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioAcquisitionSummary> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'acquisitions.update':
		| FleetioAcquisition
		| { ok: true; status: number; body?: unknown };
	'axleConfigTemplates.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							name?: FleetioLikeEqFilter | null;
					  }
					| {
							external_id?: FleetioEqFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioAxleConfigTemplate> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'axleConfigs.create':
		| {
				ok?: boolean | null;
				status?: number | null;
				body?: FleetioJsonValue | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'axleConfigs.get':
		| FleetioAxleConfig
		| { ok: true; status: number; body?: unknown };
	'axleConfigs.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							active?: FleetioBooleanFilter | null;
					  }
					| {
							is_trailer?: FleetioBooleanFilter | null;
					  }
					| {
							vehicle_id?: FleetioIncludeEqFilter | null;
					  }
					| {
							axle_config_template_id?: FleetioIncludeEqFilter | null;
					  }
					| {
							name?: FleetioIncludeEqFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioAxleConfigSummary> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'chargingEntries.create':
		| FleetioChargingEntry
		| { ok: true; status: number; body?: unknown };
	'chargingEntries.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'chargingEntries.get':
		| FleetioChargingEntry
		| { ok: true; status: number; body?: unknown };
	'chargingEntries.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							ended_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							started_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							vehicle_id?: FleetioIncludeEqFilter | null;
					  }
					| {
							vendor_id?: FleetioIncludeEqFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							ended_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
					| {
							started_at?: FleetioSortAscDesc | null;
					  }
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioChargingEntrySummary> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'chargingEntries.update':
		| FleetioChargingEntry
		| { ok: true; status: number; body?: unknown };
	'comments.create':
		| FleetioComment
		| { ok: true; status: number; body?: unknown };
	'comments.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'comments.get': FleetioComment | { ok: true; status: number; body?: unknown };
	'comments.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							commentable_id?: FleetioEqFilter | null;
					  }
					| {
							commentable_type?: FleetioEqFilter | null;
					  }
					| {
							user_id?: FleetioEqFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioCommentSummary> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'comments.update':
		| FleetioComment
		| { ok: true; status: number; body?: unknown };
	'contactRenewalReminders.create':
		| FleetioContactRenewalReminderCreated
		| { ok: true; status: number; body?: unknown };
	'contactRenewalReminders.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'contactRenewalReminders.get':
		| FleetioContactRenewalReminder
		| { ok: true; status: number; body?: unknown };
	'contactRenewalReminders.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							contact_id?: FleetioEqFilter | null;
					  }
					| {
							contact_renewal_type_id?: FleetioEqFilter | null;
					  }
					| {
							active?: FleetioBooleanFilter | null;
					  }
					| {
							contact_renewal_reminder_status?: FleetioContactRenewalReminderStatusFilter | null;
					  }
					| {
							due_soon_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							last_sent_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							next_due_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							due_soon_at?: FleetioSortAscDesc | null;
					  }
					| {
							last_sent_at?: FleetioSortAscDesc | null;
					  }
					| {
							next_due_at?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioContactRenewalReminderSummary> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'contactRenewalReminders.update':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'contactRenewalTypes.create':
		| FleetioContactRenewalType
		| { ok: true; status: number; body?: unknown };
	'contactRenewalTypes.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'contactRenewalTypes.get':
		| FleetioContactRenewalType
		| { ok: true; status: number; body?: unknown };
	'contactRenewalTypes.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							name?: FleetioLikeEqFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioContactRenewalType> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'contactRenewalTypes.update':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'contacts.archive':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'contacts.create':
		| FleetioContactV2
		| { ok: true; status: number; body?: unknown };
	'contacts.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'contacts.get':
		| FleetioContactV2
		| { ok: true; status: number; body?: unknown };
	'contacts.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				filtered_by?: FleetioContactFilteredBy | null;
				sorted_by?: FleetioContactSortedBy | null;
				records?: Array<FleetioContactSummary> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'contacts.listArchived':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				filtered_by?: FleetioContactFilteredBy | null;
				sorted_by?: FleetioArchivedSortedBy | null;
				records?: Array<FleetioContactSummary> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'contacts.restore':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'contacts.search':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				filtered_by?: FleetioContactFilteredBy | null;
				sorted_by?: FleetioContactSortedBy | null;
				records?: Array<FleetioContactSummary> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'contacts.searchArchived':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				filtered_by?: FleetioContactFilteredBy | null;
				sorted_by?: FleetioArchivedSortedBy | null;
				records?: Array<FleetioContactSummary> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'contacts.update':
		| FleetioContactV2
		| { ok: true; status: number; body?: unknown };
	'customFields.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							custom_field_type?: FleetioEqFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioCustomField> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'customObjectTemplates.create':
		| FleetioCustomObjectTemplate
		| { ok: true; status: number; body?: unknown };
	'customObjectTemplates.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'customObjectTemplates.get':
		| FleetioCustomObjectTemplate
		| { ok: true; status: number; body?: unknown };
	'customObjectTemplates.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							key?: FleetioEqFilter | null;
					  }
					| {
							name?: FleetioLikeEqFilter | null;
					  }
					| {
							enabled?: FleetioEqFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							id?: FleetioSortAscDesc | null;
					  }
					| {
							name?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioCustomObjectTemplate> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'customObjectTemplates.update':
		| FleetioCustomObjectTemplate
		| { ok: true; status: number; body?: unknown };
	'customObjects.create':
		| FleetioCustomObject
		| { ok: true; status: number; body?: unknown };
	'customObjects.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'customObjects.get':
		| FleetioCustomObject
		| { ok: true; status: number; body?: unknown };
	'customObjects.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							id?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioCustomObject> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'customObjects.update':
		| FleetioCustomObject
		| { ok: true; status: number; body?: unknown };
	'equipment.archive':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'equipment.create':
		| FleetioEquipmentCreated
		| { ok: true; status: number; body?: unknown };
	'equipment.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'equipment.get':
		| FleetioEquipment
		| { ok: true; status: number; body?: unknown };
	'equipment.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							brand?: FleetioLikeEqFilter | null;
					  }
					| {
							name?: FleetioLikeEqFilter | null;
					  }
					| {
							model?: FleetioLikeEqFilter | null;
					  }
					| {
							serial_number?: FleetioLikeEqFilter | null;
					  }
					| {
							labels?: FleetioIncludeFilter | null;
					  }
					| {
							current_location_entry_id?: FleetioEqFilter | null;
					  }
					| {
							group_id?: FleetioEqFilter | null;
					  }
					| {
							in_service_date?: FleetioEqLtLteGtGteFilter | null;
					  }
					| {
							out_of_service_date?: FleetioEqLtLteGtGteFilter | null;
					  }
					| {
							purchase_date?: FleetioEqLtLteGtGteFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							in_service_date?: FleetioSortAscDesc | null;
					  }
					| {
							out_of_service_date?: FleetioSortAscDesc | null;
					  }
					| {
							purchase_date?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioEquipmentSummary> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'equipment.restore':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'equipment.update':
		| FleetioEquipment
		| { ok: true; status: number; body?: unknown };
	'equipmentAssignments.create':
		| {
				ok?: boolean | null;
				status?: number | null;
				body?: FleetioJsonValue | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'equipmentAssignments.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							contact_id?: FleetioEqFilter | null;
					  }
					| {
							ended_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							started_at?: FleetioSortAscDesc | null;
					  }
					| {
							ended_at?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioEquipmentEquipmentAssignmentSummary> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'equipmentAssignments.unassign':
		| {
				ok?: boolean | null;
				status?: number | null;
				body?: FleetioJsonValue | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'equipmentLocationEntries.create':
		| FleetioLocationEntry
		| { ok: true; status: number; body?: unknown };
	'equipmentLocationEntries.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'equipmentLocationEntries.get':
		| FleetioLocationEntry
		| { ok: true; status: number; body?: unknown };
	'equipmentLocationEntries.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							contact_id?: FleetioEqFilter | null;
					  }
					| {
							locatable_id?: FleetioEqFilter | null;
					  }
					| {
							locatable_type?: FleetioEqFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioLocationEntry> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'equipmentLocationEntries.update':
		| FleetioLocationEntry
		| { ok: true; status: number; body?: unknown };
	'equipmentStatuses.create':
		| FleetioEquipmentStatus
		| { ok: true; status: number; body?: unknown };
	'equipmentStatuses.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'equipmentStatuses.get':
		| FleetioEquipmentStatus
		| { ok: true; status: number; body?: unknown };
	'equipmentStatuses.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							name?: FleetioLikeEqFilter | null;
					  }
					| {
							color?: FleetioEqFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioEquipmentStatus> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'equipmentStatuses.update':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'equipmentTypes.create':
		| FleetioEquipmentType
		| { ok: true; status: number; body?: unknown };
	'equipmentTypes.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'equipmentTypes.get':
		| FleetioEquipmentType
		| { ok: true; status: number; body?: unknown };
	'equipmentTypes.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							name?: FleetioLikeEqFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioEquipmentType> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'equipmentTypes.update':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'expenseEntries.create':
		| FleetioExpenseEntryCreated
		| { ok: true; status: number; body?: unknown };
	'expenseEntries.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'expenseEntries.get':
		| FleetioExpenseEntry
		| { ok: true; status: number; body?: unknown };
	'expenseEntries.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							vendor_id?: FleetioEqFilter | null;
					  }
					| {
							vehicle_id?: FleetioEqFilter | null;
					  }
					| {
							expense_entry_type_id?: FleetioEqFilter | null;
					  }
					| {
							occurred_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							occurred_at?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioExpenseEntrySummary> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'expenseEntries.update':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'expenseEntryTypes.create':
		| FleetioExpenseEntryTypeCreated
		| { ok: true; status: number; body?: unknown };
	'expenseEntryTypes.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'expenseEntryTypes.get':
		| FleetioExpenseEntryType
		| { ok: true; status: number; body?: unknown };
	'expenseEntryTypes.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							name?: FleetioLikeEqFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioExpenseEntryType> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'expenseEntryTypes.update':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'faultRules.create':
		| FleetioFaultRule
		| { ok: true; status: number; body?: unknown };
	'faultRules.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'faultRules.get':
		| FleetioFaultRule
		| { ok: true; status: number; body?: unknown };
	'faultRules.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							account_name?: FleetioLikeEqFilter | null;
					  }
					| {
							account_url_token?: FleetioEqFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioFaultRule> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'faultRules.update':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'faults.create': FleetioFault | { ok: true; status: number; body?: unknown };
	'faults.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'faults.get': FleetioFault | { ok: true; status: number; body?: unknown };
	'faults.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							name?: FleetioLikeEqFilter | null;
					  }
					| {
							external_id?: FleetioEqFilter | null;
					  }
					| {
							fault_rule_id?: FleetioEqFilter | null;
					  }
					| {
							vehicle_id?: FleetioEqFilter | null;
					  }
					| {
							status?: FleetioIncludeFilter | null;
					  }
					| {
							code?: FleetioEqFilter | null;
					  }
					| {
							last_occurred_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							last_occurred_at?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioFaultSummary> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'faults.update':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'fuelEntries.create':
		| FleetioFuelEntry
		| { ok: true; status: number; body?: unknown };
	'fuelEntries.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'fuelEntries.get':
		| FleetioFuelEntryShow
		| { ok: true; status: number; body?: unknown };
	'fuelEntries.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							external_id?: FleetioLikeEqFilter | null;
					  }
					| {
							vehicle_id?: FleetioEqFilter | null;
					  }
					| {
							vendor_id?: FleetioEqFilter | null;
					  }
					| {
							date?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							date?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioFuelEntrySummary> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'fuelEntries.update':
		| FleetioFuelEntry
		| { ok: true; status: number; body?: unknown };
	'fuelTypes.create':
		| FleetioFuelType
		| { ok: true; status: number; body?: unknown };
	'fuelTypes.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'fuelTypes.get':
		| FleetioFuelType
		| { ok: true; status: number; body?: unknown };
	'fuelTypes.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							name?: FleetioLikeEqFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioFuelType> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'fuelTypes.update':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'groups.create':
		| FleetioGroupCreated
		| { ok: true; status: number; body?: unknown };
	'groups.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'groups.get': FleetioGroup | { ok: true; status: number; body?: unknown };
	'groups.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							name?: FleetioLikeEqFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioGroup> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'groups.update':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'imports.getResults':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<{
					status?: FleetioIncludeFilter | null;
				}> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<{
					id?: FleetioSortAscDesc | null;
				}> | null;
				records?: Array<FleetioImportRowResult> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'imports.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							status?: FleetioIncludeFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioImportSummary> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'inspectionForms.get':
		| FleetioInspectionForm
		| { ok: true; status: number; body?: unknown };
	'inspectionForms.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							title?: FleetioLikeEqFilter | null;
					  }
					| {
							color?: FleetioEqFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioInspectionFormSummary> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'inspectionSchedules.get':
		| FleetioInspectionSchedule
		| { ok: true; status: number; body?: unknown };
	'inspectionSchedules.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							vehicle_id?: FleetioEqFilter | null;
					  }
					| {
							inspection_form_id?: FleetioEqFilter | null;
					  }
					| {
							active?: FleetioEqFilter | null;
					  }
					| {
							inspection_schedule_status?: FleetioInspectionScheduleStatusFilter | null;
					  }
					| {
							last_inspected_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							last_sent_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							next_due_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							last_inspected_at?: FleetioSortAscDesc | null;
					  }
					| {
							last_sent_at?: FleetioSortAscDesc | null;
					  }
					| {
							next_due_at?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioInspectionScheduleSummary> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'inventoryAdjustmentReasons.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							name?: FleetioLikeEqFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioInventoryAdjustmentReason> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'inventoryJournalEntries.create':
		| FleetioInventoryJournalEntryCreated
		| { ok: true; status: number; body?: unknown };
	'inventoryJournalEntries.get':
		| FleetioInventoryJournalEntry
		| { ok: true; status: number; body?: unknown };
	'inventoryJournalEntries.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							adjustment_type?: FleetioIncludeFilter | null;
					  }
					| {
							user_id?: FleetioEqFilter | null;
					  }
					| {
							part_id?: FleetioEqFilter | null;
					  }
					| {
							part_location_detail_id?: FleetioEqFilter | null;
					  }
					| {
							transfer_part_location_id?: FleetioEqFilter | null;
					  }
					| {
							inventory_adjustment_reason_id?: FleetioEqFilter | null;
					  }
					| {
							purchase_order_line_item_id?: FleetioEqFilter | null;
					  }
					| {
							work_order_id?: FleetioEqFilter | null;
					  }
					| {
							vendor_id?: FleetioEqFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioInventoryJournalEntrySummary> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'issuePriorities.get':
		| FleetioIssuePriority
		| { ok: true; status: number; body?: unknown };
	'issuePriorities.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							name?: FleetioLikeEqFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioIssuePriority> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'issues.close': FleetioIssueV2 | { ok: true; status: number; body?: unknown };
	'issues.create':
		| FleetioIssueV2
		| { ok: true; status: number; body?: unknown };
	'issues.delete':
		| {
				ok?: boolean | null;
				status?: number | null;
				body?: FleetioJsonValue | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'issues.get': FleetioIssueV2 | { ok: true; status: number; body?: unknown };
	'issues.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							reported_by_id?: FleetioEqFilter | null;
					  }
					| {
							vehicle_id?: FleetioEqFilter | null;
					  }
					| {
							equipment_id?: FleetioEqFilter | null;
					  }
					| {
							labels?: FleetioIncludeFilter | null;
					  }
					| {
							state?: FleetioEqFilter | null;
					  }
					| {
							due_date?: FleetioEqLtLteGtGteFilter | null;
					  }
					| {
							resolved_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							reported_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							assigned_contact_ids?: FleetioIncludeFilter | null;
					  }
					| {
							closed_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							reopened_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				sorted_by?: FleetioJsonValue | null;
				records?: Array<FleetioIssueSummary> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'issues.reopen':
		| FleetioIssueV2
		| { ok: true; status: number; body?: unknown };
	'issues.resolve':
		| FleetioIssueV2
		| { ok: true; status: number; body?: unknown };
	'issues.update':
		| FleetioIssueV2
		| { ok: true; status: number; body?: unknown };
	'labels.create': FleetioLabel | { ok: true; status: number; body?: unknown };
	'labels.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<{
					name?: FleetioLikeEqFilter | null;
				}> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<{
					id?: FleetioSortAscDesc | null;
				}> | null;
				records?: Array<FleetioLabel> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'meterEntries.create':
		| FleetioMeterEntryCreated
		| { ok: true; status: number; body?: unknown };
	'meterEntries.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'meterEntries.get':
		| FleetioMeterEntry
		| { ok: true; status: number; body?: unknown };
	'meterEntries.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							category?: FleetioIncludeFilter | null;
					  }
					| {
							meterable_type?: FleetioIncludeFilter | null;
					  }
					| {
							meterable_id?: FleetioEqFilter | null;
					  }
					| {
							vehicle_id?: FleetioEqFilter | null;
					  }
					| {
							date?: FleetioEqLtLteGtGteFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							date?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioMeterEntrySummary> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'meterEntries.update':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'motorPoolReservations.approve':
		| FleetioMotorPoolReservation
		| { ok: true; status: number; body?: unknown };
	'motorPoolReservations.cancel':
		| FleetioMotorPoolReservation
		| { ok: true; status: number; body?: unknown };
	'motorPoolReservations.checkOut':
		| FleetioMotorPoolReservation
		| { ok: true; status: number; body?: unknown };
	'motorPoolReservations.complete':
		| FleetioMotorPoolReservation
		| { ok: true; status: number; body?: unknown };
	'motorPoolReservations.create':
		| FleetioMotorPoolReservation
		| { ok: true; status: number; body?: unknown };
	'motorPoolReservations.deny':
		| FleetioMotorPoolReservation
		| { ok: true; status: number; body?: unknown };
	'motorPoolReservations.get':
		| FleetioMotorPoolReservation
		| { ok: true; status: number; body?: unknown };
	'motorPoolReservations.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							contact_id?: FleetioEqFilter | null;
					  }
					| {
							status?: FleetioEqFilter | null;
					  }
					| {
							motor_pool_id?: FleetioEqFilter | null;
					  }
					| {
							pick_up_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							drop_off_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							id?: FleetioSortAscDesc | null;
					  }
					| {
							pick_up_at?: FleetioSortAscDesc | null;
					  }
					| {
							drop_off_at?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioMotorPoolReservation> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'motorPoolReservations.return':
		| FleetioMotorPoolReservation
		| { ok: true; status: number; body?: unknown };
	'motorPoolReservations.update':
		| FleetioMotorPoolReservation
		| { ok: true; status: number; body?: unknown };
	'partLocationDetailInventorySets.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							purchase_order_line_item_id?: FleetioEqFilter | null;
					  }
					| {
							added_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							added_at?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioInventorySet> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'partLocationDetails.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							part_id?: FleetioEqFilter | null;
					  }
					| {
							part_location_id?: FleetioEqFilter | null;
					  }
					| {
							part_number_or_description?: FleetioLikeFilter | null;
					  }
					| {
							active?: FleetioBooleanFilter | null;
					  }
					| {
							track_inventory?: FleetioBooleanFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioPartLocationDetailWithPartAndLocation> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'partLocations.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							name?: FleetioLikeEqFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioPartLocation> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'parts.archive':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'parts.create':
		| FleetioPartCreated
		| { ok: true; status: number; body?: unknown };
	'parts.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'parts.get': FleetioPart | { ok: true; status: number; body?: unknown };
	'parts.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							manufacturer_part_number?: FleetioLikeEqFilter | null;
					  }
					| {
							number?: FleetioLikeEqFilter | null;
					  }
					| {
							upc?: FleetioEqFilter | null;
					  }
					| {
							part_category_id?: FleetioEqFilter | null;
					  }
					| {
							part_manufacturer_id?: FleetioEqFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioPartSummary> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'parts.listArchived':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							manufacturer_part_number?: FleetioLikeEqFilter | null;
					  }
					| {
							number?: FleetioLikeEqFilter | null;
					  }
					| {
							upc?: FleetioEqFilter | null;
					  }
					| {
							part_category_id?: FleetioEqFilter | null;
					  }
					| {
							part_manufacturer_id?: FleetioEqFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							archived_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioPartSummary> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'parts.restore':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'parts.update':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'paymentProfiles.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							name?: FleetioLikeEqFilter | null;
					  }
					| {
							status?: FleetioEqFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							primary_for_account?: FleetioSortAscDesc | null;
					  }
					| {
							name?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioPaymentProfileSummary> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'places.create':
		| FleetioPlaceCreated
		| { ok: true; status: number; body?: unknown };
	'places.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'places.get': FleetioPlace | { ok: true; status: number; body?: unknown };
	'places.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							name?: FleetioLikeEqFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							name?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioPlace> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'places.update':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'purchaseDetails.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'purchaseDetails.get':
		| FleetioPurchaseDetail
		| { ok: true; status: number; body?: unknown };
	'purchaseDetails.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							vehicle_id?: FleetioEqFilter | null;
					  }
					| {
							vendor_id?: FleetioEqFilter | null;
					  }
					| {
							date?: FleetioEqLtLteGtGteFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							date?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioPurchaseDetailSummary> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'purchaseOrderLineItems.create':
		| FleetioPurchaseOrderLineItemCreated
		| { ok: true; status: number; body?: unknown };
	'purchaseOrderLineItems.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'purchaseOrderLineItems.get':
		| FleetioPurchaseOrderLineItem
		| { ok: true; status: number; body?: unknown };
	'purchaseOrderLineItems.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<Record<string, FleetioJsonValue>> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<{
					id?: FleetioSortAscDesc | null;
				}> | null;
				records?: Array<FleetioPurchaseOrderLineItem> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'purchaseOrderLineItems.update':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'purchaseOrders.approve':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'purchaseOrders.close':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'purchaseOrders.create':
		| FleetioPurchaseOrderCreated
		| { ok: true; status: number; body?: unknown };
	'purchaseOrders.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'purchaseOrders.get':
		| FleetioPurchaseOrder
		| { ok: true; status: number; body?: unknown };
	'purchaseOrders.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							number?: FleetioEqFilter | null;
					  }
					| {
							part_location_id?: FleetioEqFilter | null;
					  }
					| {
							rejected_by_id?: FleetioEqFilter | null;
					  }
					| {
							submitted_for_approval_by_id?: FleetioEqFilter | null;
					  }
					| {
							purchased_by_id?: FleetioEqFilter | null;
					  }
					| {
							created_by_id?: FleetioEqFilter | null;
					  }
					| {
							approved_by_id?: FleetioEqFilter | null;
					  }
					| {
							vendor_id?: FleetioEqFilter | null;
					  }
					| {
							state?: FleetioIncludeFilter | null;
					  }
					| {
							labels?: FleetioIncludeFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioPurchaseOrderSummary> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'purchaseOrders.purchase':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'purchaseOrders.reject':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'purchaseOrders.submitForApproval':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'purchaseOrders.undoPurchase':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'purchaseOrders.update':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'recordSets.list':
		| Array<FleetioRecordSet>
		| { ok: true; status: number; body?: unknown };
	'repairOrderNotificationPolicies.create':
		| FleetioRepairOrderNotificationPolicy
		| { ok: true; status: number; body?: unknown };
	'repairOrderNotificationPolicies.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'repairOrderNotificationPolicies.get':
		| FleetioRepairOrderNotificationPolicy
		| { ok: true; status: number; body?: unknown };
	'repairOrderNotificationPolicies.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							name?: FleetioLikeFilter | null;
					  }
					| {
							all_vehicles?: FleetioEqFilter | null;
					  }
					| {
							notification_frequency_in_minutes?: FleetioEqFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							id?: FleetioSortAscDesc | null;
					  }
					| {
							name?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioRepairOrderNotificationPolicySummary> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'repairOrderNotificationPolicies.update':
		| FleetioRepairOrderNotificationPolicySummary
		| { ok: true; status: number; body?: unknown };
	'roles.create': FleetioRole | { ok: true; status: number; body?: unknown };
	'roles.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'roles.get': FleetioRole | { ok: true; status: number; body?: unknown };
	'roles.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							name?: FleetioLikeEqFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioRole> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'roles.update': FleetioRole | { ok: true; status: number; body?: unknown };
	'serviceEntries.create':
		| FleetioServiceEntry
		| { ok: true; status: number; body?: unknown };
	'serviceEntries.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'serviceEntries.get':
		| FleetioServiceEntry
		| { ok: true; status: number; body?: unknown };
	'serviceEntries.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							reference?: FleetioLikeEqFilter | null;
					  }
					| {
							status?: FleetioIncludeFilter | null;
					  }
					| {
							labels?: FleetioIncludeFilter | null;
					  }
					| {
							completed_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							completed_at?: FleetioSortAscDesc | null;
					  }
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioServiceEntrySummary> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'serviceEntries.update':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'serviceEntryLineItem.create':
		| FleetioServiceEntryLineItemV2Created
		| { ok: true; status: number; body?: unknown };
	'serviceEntryLineItems.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'serviceEntryLineItems.get':
		| FleetioServiceEntryLineItemV2
		| { ok: true; status: number; body?: unknown };
	'serviceEntryLineItems.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<Record<string, FleetioJsonValue>> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<{
					id?: FleetioSortAscDesc | null;
				}> | null;
				records?: Array<FleetioServiceEntryLineItemV2> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'serviceEntryLineItems.update':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'serviceReminders.create':
		| FleetioServiceReminder
		| { ok: true; status: number; body?: unknown };
	'serviceReminders.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'serviceReminders.get':
		| FleetioServiceReminderV2
		| { ok: true; status: number; body?: unknown };
	'serviceReminders.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							vehicle_id?: FleetioEqFilter | null;
					  }
					| {
							service_task_id?: FleetioEqFilter | null;
					  }
					| {
							service_reminder_status?: FleetioServiceReminderStatusFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							id?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioServiceReminderSummary> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'serviceReminders.update':
		| FleetioServiceReminder
		| { ok: true; status: number; body?: unknown };
	'serviceTasks.create':
		| FleetioServiceTaskCreated
		| { ok: true; status: number; body?: unknown };
	'serviceTasks.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'serviceTasks.get':
		| FleetioServiceTask
		| { ok: true; status: number; body?: unknown };
	'serviceTasks.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							name?: FleetioLikeEqFilter | null;
					  }
					| {
							default_vmrs_assembly_id?: FleetioEqFilter | null;
					  }
					| {
							default_vmrs_component_id?: FleetioEqFilter | null;
					  }
					| {
							default_vmrs_reason_for_repair_id?: FleetioEqFilter | null;
					  }
					| {
							default_vmrs_system_group_id?: FleetioEqFilter | null;
					  }
					| {
							default_vmrs_system_id?: FleetioEqFilter | null;
					  }
					| {
							service_task_category_id?: FleetioEqFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							id?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioServiceTaskSummary> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'serviceTasks.update':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'submittedInspectionForms.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'submittedInspectionForms.get':
		| FleetioSubmittedInspectionForm
		| { ok: true; status: number; body?: unknown };
	'submittedInspectionForms.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							inspection_form_id?: FleetioEqFilter | null;
					  }
					| {
							inspection_form_version_id?: FleetioEqFilter | null;
					  }
					| {
							inspection_form_title?: FleetioLikeFilter | null;
					  }
					| {
							vehicle_id?: FleetioEqFilter | null;
					  }
					| {
							user_id?: FleetioEqFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							failed_items?: FleetioSortAscDesc | null;
					  }
					| {
							submitted_at?: FleetioSortAscDesc | null;
					  }
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioSubmittedInspectionFormSummary> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'tires.create':
		| FleetioTireSummary
		| { ok: true; status: number; body?: unknown };
	'tires.get': FleetioTire | { ok: true; status: number; body?: unknown };
	'tires.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							axle_config_id?: FleetioIncludeEqFilter | null;
					  }
					| {
							vehicle_id?: FleetioIncludeEqFilter | null;
					  }
					| {
							part_id?: FleetioIncludeEqFilter | null;
					  }
					| {
							tire_position_id?: FleetioIncludeEqFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioTireSummary> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'tires.update': FleetioTire | { ok: true; status: number; body?: unknown };
	'users.getCurrent':
		| FleetioUser
		| { ok: true; status: number; body?: unknown };
	'vehicle.listFuelEntries':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							external_id?: FleetioLikeEqFilter | null;
					  }
					| {
							vendor_id?: FleetioEqFilter | null;
					  }
					| {
							date?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							date?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioFuelEntrySummary> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'vehicleAssignments.create':
		| FleetioVehicleAssignment
		| { ok: true; status: number; body?: unknown };
	'vehicleAssignments.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'vehicleAssignments.get':
		| FleetioVehicleAssignment
		| { ok: true; status: number; body?: unknown };
	'vehicleAssignments.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							contact_id?: FleetioEqFilter | null;
					  }
					| {
							vehicle_id?: FleetioEqFilter | null;
					  }
					| {
							ended_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							started_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							started_at?: FleetioSortAscDesc | null;
					  }
					| {
							ended_at?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioVehicleAssignmentSummary> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'vehicleAssignments.unassign':
		| FleetioVehicleAssignment
		| { ok: true; status: number; body?: unknown };
	'vehicleAssignments.update':
		| FleetioVehicleAssignment
		| { ok: true; status: number; body?: unknown };
	'vehicleRenewalReminders.create':
		| FleetioVehicleRenewalReminderCreated
		| { ok: true; status: number; body?: unknown };
	'vehicleRenewalReminders.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'vehicleRenewalReminders.get':
		| FleetioVehicleRenewalReminder
		| { ok: true; status: number; body?: unknown };
	'vehicleRenewalReminders.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							vehicle_id?: FleetioEqFilter | null;
					  }
					| {
							vehicle_renewal_type_id?: FleetioEqFilter | null;
					  }
					| {
							active?: FleetioEqFilter | null;
					  }
					| {
							vehicle_renewal_reminder_status?: FleetioVehicleRenewalReminderStatusFilter | null;
					  }
					| {
							due_soon_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							last_sent_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							next_due_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							due_soon_at?: FleetioSortAscDesc | null;
					  }
					| {
							last_sent_at?: FleetioSortAscDesc | null;
					  }
					| {
							next_due_at?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioVehicleRenewalReminderSummary> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'vehicleRenewalReminders.update':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'vehicleRenewalTypes.create':
		| FleetioVehicleRenewalType
		| { ok: true; status: number; body?: unknown };
	'vehicleRenewalTypes.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'vehicleRenewalTypes.get':
		| FleetioVehicleRenewalType
		| { ok: true; status: number; body?: unknown };
	'vehicleRenewalTypes.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							name?: FleetioLikeEqFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioVehicleRenewalType> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'vehicleRenewalTypes.update':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'vehicleStatusChanges.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							vehicle_id?: FleetioEqFilter | null;
					  }
					| {
							from_vehicle_status_id?: FleetioEqFilter | null;
					  }
					| {
							to_vehicle_status_id?: FleetioEqFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							id?: FleetioSortAscDesc | null;
					  }
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioVehicleStatusChangeSummary> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'vehicleStatuses.create':
		| FleetioVehicleStatus
		| { ok: true; status: number; body?: unknown };
	'vehicleStatuses.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'vehicleStatuses.get':
		| FleetioVehicleStatus
		| { ok: true; status: number; body?: unknown };
	'vehicleStatuses.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							name?: FleetioLikeEqFilter | null;
					  }
					| {
							color?: FleetioEqFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioVehicleStatus> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'vehicleStatuses.update':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'vehicleTypes.create':
		| FleetioVehicleType
		| { ok: true; status: number; body?: unknown };
	'vehicleTypes.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'vehicleTypes.get':
		| FleetioVehicleType
		| { ok: true; status: number; body?: unknown };
	'vehicleTypes.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							name?: FleetioLikeEqFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioVehicleType> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'vehicleTypes.update':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'vehicleWarranties.create':
		| FleetioWarranty
		| { ok: true; status: number; body?: unknown };
	'vehicleWarranties.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'vehicleWarranties.get':
		| FleetioWarranty
		| { ok: true; status: number; body?: unknown };
	'vehicleWarranties.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							name?: FleetioLikeEqFilter | null;
					  }
					| {
							coverage_type?: FleetioEqFilter | null;
					  }
					| {
							vendor_id?: FleetioEqFilter | null;
					  }
					| {
							start_date?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							end_date?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							id?: FleetioSortAscDesc | null;
					  }
					| {
							name?: FleetioSortAscDesc | null;
					  }
					| {
							start_date?: FleetioSortAscDesc | null;
					  }
					| {
							end_date?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioWarranty> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'vehicleWarranties.update':
		| FleetioWarranty
		| { ok: true; status: number; body?: unknown };
	'vehicles.archive':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'vehicles.create':
		| FleetioVehicle2
		| { ok: true; status: number; body?: unknown };
	'vehicles.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'vehicles.get':
		| FleetioVehicle2
		| { ok: true; status: number; body?: unknown };
	'vehicles.getCurrentAssignment':
		| FleetioVehicleAssignment
		| { ok: true; status: number; body?: unknown };
	'vehicles.getPurchaseDetails':
		| FleetioPurchaseDetail
		| { ok: true; status: number; body?: unknown };
	'vehicles.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				filtered_by?: FleetioVehicleFilteredBy | null;
				sorted_by?: FleetioVehicleSortedBy | null;
				records?: Array<FleetioVehicleSummary> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'vehicles.listArchived':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				filtered_by?: FleetioVehicleArchivedFilteredBy | null;
				sorted_by?: FleetioArchivedSortedBy | null;
				records?: Array<FleetioVehicleSummary> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'vehicles.listLinkedVehicles':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							name?: FleetioLikeEqFilter | null;
					  }
					| {
							vin?: FleetioLikeEqFilter | null;
					  }
					| {
							license_plate?: FleetioLikeEqFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioVehicleMini> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'vehicles.listMeterEntries':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							category?: FleetioIncludeFilter | null;
					  }
					| {
							meterable_type?: FleetioIncludeFilter | null;
					  }
					| {
							meterable_id?: FleetioEqFilter | null;
					  }
					| {
							date?: FleetioEqLtLteGtGteFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							date?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioMeterEntrySummary> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'vehicles.listServiceEntries':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							reference?: FleetioLikeEqFilter | null;
					  }
					| {
							status?: FleetioIncludeFilter | null;
					  }
					| {
							labels?: FleetioIncludeFilter | null;
					  }
					| {
							completed_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							completed_at?: FleetioSortAscDesc | null;
					  }
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioVehicleServiceEntrySummary> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'vehicles.listVehicleAssignments':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							contact_id?: FleetioEqFilter | null;
					  }
					| {
							ended_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							started_at?: FleetioSortAscDesc | null;
					  }
					| {
							ended_at?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioVehicleVehicleAssignmentSummary> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'vehicles.restore':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'vehicles.search':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				filtered_by?: FleetioVehicleFilteredBy | null;
				sorted_by?: FleetioVehicleSortedBy | null;
				records?: Array<FleetioVehicleSummary> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'vehicles.searchArchived':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				filtered_by?: FleetioVehicleArchivedFilteredBy | null;
				sorted_by?: FleetioArchivedSortedBy | null;
				records?: Array<FleetioVehicleSummary> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'vehicles.update':
		| FleetioVehicle2
		| { ok: true; status: number; body?: unknown };
	'vehiclesIssues.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							reported_by_id?: FleetioEqFilter | null;
					  }
					| {
							labels?: FleetioIncludeFilter | null;
					  }
					| {
							state?: FleetioIncludeFilter | null;
					  }
					| {
							due_date?: FleetioEqLtLteGtGteFilter | null;
					  }
					| {
							resolved_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							reported_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							assigned_contact_ids?: FleetioIncludeFilter | null;
					  }
					| {
							closed_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							reopened_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				sorted_by?: FleetioJsonValue | null;
				records?: Array<FleetioVehicleIssueSummary> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'vehiclesLocationEntries.create':
		| FleetioLocationEntry
		| { ok: true; status: number; body?: unknown };
	'vehiclesLocationEntries.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'vehiclesLocationEntries.get':
		| FleetioLocationEntry
		| { ok: true; status: number; body?: unknown };
	'vehiclesLocationEntries.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							contact_id?: FleetioEqFilter | null;
					  }
					| {
							locatable_id?: FleetioEqFilter | null;
					  }
					| {
							locatable_type?: FleetioEqFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioLocationEntry> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'vehiclesLocationEntries.update':
		| FleetioLocationEntry
		| { ok: true; status: number; body?: unknown };
	'vendors.archive':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'vendors.create':
		| FleetioVendor
		| { ok: true; status: number; body?: unknown };
	'vendors.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'vendors.get': FleetioVendor | { ok: true; status: number; body?: unknown };
	'vendors.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							name?: FleetioLikeEqFilter | null;
					  }
					| {
							external_id?: FleetioEqFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioVendorSummary> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'vendors.listArchived':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							name?: FleetioLikeEqFilter | null;
					  }
					| {
							external_id?: FleetioEqFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							archived_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioVendorSummary> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'vendors.restore':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'vendors.update':
		| FleetioVendor
		| { ok: true; status: number; body?: unknown };
	'vmrsReasonForRepairs.list':
		| Array<FleetioVmrsReasonForRepair>
		| { ok: true; status: number; body?: unknown };
	'watchers.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				filtered_by?: FleetioWatcherFilteredBy | null;
				sorted_by?: FleetioWatcherSortedBy | null;
				records?: Array<FleetioContactMini> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'watchers.search':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				filtered_by?: FleetioWatcherFilteredBy | null;
				sorted_by?: FleetioWatcherSortedBy | null;
				records?: Array<FleetioContactMini> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'watchers.unwatch':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'watchers.watch':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'webhookEvents.get':
		| FleetioWebhookEvent
		| { ok: true; status: number; body?: unknown };
	'webhookEvents.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							status?: FleetioIncludeFilter | null;
					  }
					| {
							event?: FleetioLikeEqFilter | null;
					  }
					| {
							webhook_id?: FleetioEqFilter | null;
					  }
					| {
							last_sent_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							retried_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							last_sent_at?: FleetioSortAscDesc | null;
					  }
					| {
							retried_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioWebhookEvent> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'webhooks.create':
		| FleetioWebhook
		| { ok: true; status: number; body?: unknown };
	'webhooks.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'webhooks.get': FleetioWebhook | { ok: true; status: number; body?: unknown };
	'webhooks.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							url?: FleetioLikeFilter | null;
					  }
					| {
							description?: FleetioLikeFilter | null;
					  }
					| {
							enabled?: FleetioEqFilter | null;
					  }
					| {
							created_by_id?: FleetioEqFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioWebhook> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'webhooks.update':
		| FleetioWebhook
		| { ok: true; status: number; body?: unknown };
	'workOrderLineItem.create':
		| FleetioWorkOrderLineItemCreated
		| { ok: true; status: number; body?: unknown };
	'workOrderLineItems.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'workOrderLineItems.get':
		| FleetioWorkOrderLineItem
		| { ok: true; status: number; body?: unknown };
	'workOrderLineItems.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<Record<string, FleetioJsonValue>> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<{
					id?: FleetioSortAscDesc | null;
				}> | null;
				records?: Array<FleetioWorkOrderLineItem> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'workOrderLineItems.update':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'workOrderStatuses.get':
		| FleetioWorkOrderStatus
		| { ok: true; status: number; body?: unknown };
	'workOrderStatuses.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							name?: FleetioLikeEqFilter | null;
					  }
					| {
							color?: FleetioEqFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioWorkOrderStatus> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'workOrders.create':
		| FleetioWorkOrder
		| { ok: true; status: number; body?: unknown };
	'workOrders.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: FleetioJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Fleetio accepted the call; it answered with no body. */ success: true;
		  };
	'workOrders.get':
		| FleetioWorkOrder
		| { ok: true; status: number; body?: unknown };
	'workOrders.list':
		| {
				/** The current start cursor of the records returned. */
				start_cursor?: string | null;
				/** The next cursor to retrieve the next page of records. */
				next_cursor?: string | null;
				/** The maximum number of records returned. */
				per_page?: number | null;
				/** The number of remaining records including the returned records, up to a maximum of 500. */
				estimated_remaining_count?: number | null;
				/** The filters applied to the returned record set. */
				filtered_by?: Array<
					| {
							contact_id?: FleetioEqFilter | null;
					  }
					| {
							created_by_id?: FleetioEqFilter | null;
					  }
					| {
							issued_by_id?: FleetioEqFilter | null;
					  }
					| {
							vehicle_id?: FleetioEqFilter | null;
					  }
					| {
							vendor_id?: FleetioEqFilter | null;
					  }
					| {
							vmrs_repair_priority_class_id?: FleetioEqFilter | null;
					  }
					| {
							purchase_order_number?: FleetioLikeEqFilter | null;
					  }
					| {
							invoice_number?: FleetioLikeEqFilter | null;
					  }
					| {
							number?: FleetioEqFilter | null;
					  }
					| {
							labels?: FleetioIncludeFilter | null;
					  }
					| {
							created_at?: FleetioLtLteGtGteFilter | null;
					  }
					| {
							updated_at?: FleetioLtLteGtGteFilter | null;
					  }
				> | null;
				/** The sorts applied to the returned record set. */
				sorted_by?: Array<
					| {
							created_at?: FleetioSortAscDesc | null;
					  }
					| {
							updated_at?: FleetioSortAscDesc | null;
					  }
					| {
							id?: FleetioSortAscDesc | null;
					  }
				> | null;
				records?: Array<FleetioWorkOrderSummary> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'workOrders.update':
		| FleetioWorkOrder
		| { ok: true; status: number; body?: unknown };
};
