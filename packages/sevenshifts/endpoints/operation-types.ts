// Generated from Sevenshifts's OpenAPI spec (https://developers.7shifts.com/llms.txt,
// fetched 2026-12-12); sevenshifts-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type SevenshiftsJsonValue =
	| null
	| boolean
	| number
	| string
	| SevenshiftsJsonValue[]
	| { [key: string]: SevenshiftsJsonValue | undefined };

export const SEVENSHIFTS_OPERATION_IDS = [
	'assignments.list',
	'availabilities.create',
	'availabilities.delete',
	'availabilities.get',
	'availabilities.list',
	'availabilities.update',
	'availabilityReasons.create',
	'availabilityReasons.delete',
	'availabilityReasons.list',
	'availabilityReasons.update',
	'companies.get',
	'companies.getLaborSettings',
	'companies.list',
	'companies.listInactiveReasons',
	'companies.update',
	'dayParts.getSettings',
	'departmentAssignments.create',
	'departmentAssignments.delete',
	'departmentAssignments.list',
	'departments.create',
	'departments.delete',
	'departments.get',
	'departments.list',
	'departments.update',
	'diningOptions.get',
	'diningOptions.list',
	'diningOptions.upsert',
	'employmentRecords.create',
	'employmentRecords.delete',
	'employmentRecords.list',
	'employmentRecords.update',
	'employmentRecords.upsertMany',
	'engagement.getOverview',
	'events.create',
	'events.delete',
	'events.get',
	'events.list',
	'events.update',
	'externalUserMappings.create',
	'externalUserMappings.createMany',
	'externalUserMappings.delete',
	'externalUserMappings.get',
	'externalUserMappings.list',
	'externalUserMappings.update',
	'forecastIntervals.createMany',
	'forecastIntervals.delete',
	'forecastIntervals.upsert',
	'forecastOverrides.create',
	'forecastOverrides.createMany',
	'forecastOverrides.delete',
	'identity.get',
	'locationAssignments.create',
	'locationAssignments.delete',
	'locationAssignments.list',
	'locations.create',
	'locations.delete',
	'locations.get',
	'locations.list',
	'locations.update',
	'logBookCategories.create',
	'logBookCategories.delete',
	'logBookCategories.list',
	'logBookCategories.update',
	'logBookComments.create',
	'logBookComments.delete',
	'logBookComments.get',
	'logBookComments.list',
	'logBookPosts.create',
	'logBookPosts.delete',
	'logBookPosts.get',
	'logBookPosts.list',
	'orders.delete',
	'orders.get',
	'orders.list',
	'orders.upsert',
	'payrollPeriods.get',
	'payrollPeriods.list',
	'reports.getDailySalesAndLabor',
	'reports.getDailyStats',
	'reports.getHoursAndWages',
	'revenueCenters.get',
	'revenueCenters.list',
	'revenueCenters.upsert',
	'roleAssignments.create',
	'roleAssignments.createMany',
	'roleAssignments.delete',
	'roleAssignments.list',
	'roleAssignments.update',
	'roles.create',
	'roles.delete',
	'roles.get',
	'roles.list',
	'roles.update',
	'salesCategories.get',
	'salesCategories.list',
	'salesCategories.upsert',
	'scheduledShifts.list',
	'shiftFeedback.list',
	'shifts.create',
	'shifts.delete',
	'shifts.get',
	'shifts.list',
	'shifts.update',
	'status.update',
	'taskListTemplates.create',
	'taskListTemplates.delete',
	'taskListTemplates.get',
	'taskListTemplates.list',
	'taskListTemplates.update',
	'taskLists.get',
	'taskLists.getDailySummary',
	'taskLists.list',
	'taskManagementSettings.get',
	'taskTags.create',
	'taskTags.deleteMany',
	'tasks.clear',
	'tasks.complete',
	'timeOff.approve',
	'timeOff.create',
	'timeOff.decline',
	'timeOff.delete',
	'timeOff.get',
	'timeOff.getTotalHours',
	'timeOff.list',
	'timeOff.update',
	'timeOffSettings.get',
	'timeOffSettings.update',
	'timePunches.create',
	'timePunches.delete',
	'timePunches.get',
	'timePunches.list',
	'timePunches.update',
	'tipPoolEntries.get',
	'tipPoolEntries.update',
	'tipPools.getDetails',
	'tipPools.getSummary',
	'tipPools.listSettings',
	'userContacts.get',
	'userContacts.list',
	'users.create',
	'users.createMany',
	'users.deactivate',
	'users.get',
	'users.list',
	'users.listAuthorizedLocations',
	'users.update',
	'wages.create',
	'wages.list',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.list',
	'webhooks.sendTest',
	'webhooks.update',
] as const;

export type SevenshiftsOperationId = (typeof SEVENSHIFTS_OPERATION_IDS)[number];

export type SevenshiftsEmploymentClassificationInput =
	| 'employee'
	| 'contractor';

export type SevenshiftsInboundInboundEmploymentRecordInput = {
	/** The user_id */
	user_id: number;
	classification: SevenshiftsEmploymentClassificationInput;
	/** The hire_date */
	hire_date?: string | null;
	/** The business_entity_uuid */
	business_entity_uuid?: string | null;
};

export type SevenshiftsInboundPosLineItemInput = {
	/** The POS system's unique identifier for the line item. */
	external_id?: string | null;
	/** The external_id of the parent order. Not needed when sent inline with the order. */
	order_external_id?: string | null;
	/** The external_ids of the sales categories this line item belongs to. */
	sales_category_external_ids: Array<string>;
	/** The quantity sold. */
	quantity: number;
	/** Line-item net total in cents. */
	net_total: number;
	/** Line-item gross total in cents. */
	gross_total: number;
	/** Discount amount in cents. */
	discounts?: number | null;
	/** Fee amount in cents. */
	fees?: number | null;
	/** Whether the line item contributes to revenue. */
	is_revenue_item: boolean;
	/** Line-item status: open, closed, voided, deleted, or refund. Voided and deleted line items are excluded from sales regardless of the totals sent. */
	status: string;
	/** When this record was created in the POS. */
	external_created?: string | null;
	/** When this record was last modified in the POS. */
	external_modified?: string | null;
	/** The 7shifts creation timestamp. */
	created?: string | null;
	/** The 7shifts last-modified timestamp. */
	modified?: string | null;
};

export type SevenshiftsInboundPosPaymentInput = {
	/** The POS system's unique identifier for the payment. */
	external_id?: string | null;
	/** The external_id of the parent order. Not needed when sent inline with the order. */
	order_external_id?: string | null;
	/** The POS system's identifier for the employee who took the payment. */
	external_user_id?: string | null;
	/** Payment total in cents, as calculated by the POS. */
	total: number;
	/** Tip amount on this payment in cents. */
	tips?: number | null;
	/** Gratuity amount on this payment in cents. */
	gratuities?: number | null;
	/** Fee amount in cents. */
	fees?: number | null;
	/** Discount amount in cents. */
	discounts?: number | null;
	/** Payment type: credit, cash, other, or unknown_source. */
	payment_type?: string | null;
	/** Free-form tender detail from the POS, such as a card brand. */
	payment_source_type?: string | null;
	/** Payment status. Uses a different set of values from order status: open, closed, paid, deleted, PROCESSING, AUTHORIZED_AT_RISK, AUTHORIZED, ERROR, ERROR_NETWORK, DENIED, PROCESSING_VOID, VOIDED_AT_RISK, CANCELLED, CAPTURE_IN_PROGRESS, CAPTURED, or VOIDED. */
	status?: string | null;
	/** When this record was created in the POS. */
	external_created?: string | null;
	/** When this record was last modified in the POS. */
	external_modified?: string | null;
	/** The 7shifts creation timestamp. */
	created?: string | null;
	/** The 7shifts last-modified timestamp. */
	modified?: string | null;
};

export type SevenshiftsPOSOrderStatusEnumInput =
	| 'open'
	| 'closed'
	| 'voided'
	| 'deleted'
	| 'refund';

export type SevenshiftsCursor = {
	/** The current cursor. */
	current?: string | null;
	/** A cursor for navigating to the previous page. */
	prev?: string | null;
	/** A cursor for navigating to the next page. */
	next?: string | null;
	/** The total items in the current cursor. */
	count?: number | null;
};

export type SevenshiftsEmploymentRecord = {
	/** The uuid */
	uuid?: string | null;
	/** The company_id */
	company_id?: number | null;
	/** The user_id */
	user_id?: number | null;
	/** The hire_date */
	hire_date?: string | null;
	/** The termination_date */
	termination_date?: string | null;
	/** The classification */
	classification?: string | null;
	/** The locked */
	locked?: boolean | null;
	/** The business_entity_uuid */
	business_entity_uuid?: string | null;
};

export type SevenshiftsEmploymentRecordItem = {
	object?: string | null;
	data?: SevenshiftsEmploymentRecord | null;
};

export type SevenshiftsEmploymentRecordList = {
	object?: string | null;
	data?: Array<SevenshiftsEmploymentRecord> | null;
};

export type SevenshiftsPOSOrderStatusEnum = string;

export type SevenshiftsPosDiningOption = {
	/** The POS system's unique identifier for the dining option. */
	external_id?: string | null;
	/** Display name of the dining option. */
	name?: string | null;
	/** The 7shifts location this dining option belongs to. */
	location_id?: number | null;
	/** The POS system's service-mode classification of the dining option, such as dine_in, takeout, or delivery. Free-form text. */
	type?: string | null;
};

export type SevenshiftsPosDiningOptionItem = {
	object?: string | null;
	data?: SevenshiftsPosDiningOption | null;
};

export type SevenshiftsPosDiningOptionPaginated = {
	object?: string | null;
	data?: Array<SevenshiftsPosDiningOption> | null;
	meta?: {
		cursor?: SevenshiftsCursor | null;
	} | null;
};

export type SevenshiftsPosLineItem = {
	/** The POS system's unique identifier for the line item. */
	external_id?: string | null;
	/** The external_id of the parent order. Not needed when sent inline with the order. */
	order_external_id?: string | null;
	/** The external_ids of the sales categories this line item belongs to. */
	sales_category_external_ids?: Array<string> | null;
	/** The quantity sold. */
	quantity?: number | null;
	/** Line-item net total in cents. */
	net_total?: number | null;
	/** Line-item gross total in cents. */
	gross_total?: number | null;
	/** Discount amount in cents. */
	discounts?: number | null;
	/** Fee amount in cents. */
	fees?: number | null;
	/** Whether the line item contributes to revenue. */
	is_revenue_item?: boolean | null;
	/** Line-item status: open, closed, voided, deleted, or refund. Voided and deleted line items are excluded from sales regardless of the totals sent. */
	status?: string | null;
	/** When this record was created in the POS. */
	external_created?: string | null;
	/** When this record was last modified in the POS. */
	external_modified?: string | null;
	/** The 7shifts creation timestamp. */
	created?: string | null;
	/** The 7shifts last-modified timestamp. */
	modified?: string | null;
};

export type SevenshiftsPosOrder = {
	/** The POS system's unique identifier for the order. */
	external_id?: string | null;
	/** The 7shifts location this order belongs to. */
	location_id?: number | null;
	/** The external_id of the revenue center this order belongs to. */
	revenue_center_external_id?: string | null;
	/** The external_id of the dining option for this order. */
	dining_option_external_id?: string | null;
	/** The POS system's identifier for the employee who owns the order. */
	external_user_id?: string | null;
	/** When the order was placed. Sets the cutover date on a location's first order. ISO 8601 with a UTC offset; stored and returned in UTC. */
	order_date?: string | null;
	/** When the order was closed. Set this when status becomes closed. ISO 8601 with a UTC offset; stored and returned in UTC. */
	closed_date?: string | null;
	/** The POS business date, used for daily sales roll-ups that can run past midnight. Send a full ISO 8601 date-time with a UTC offset; stored and returned in UTC. */
	external_business_date?: string | null;
	/** Order net total in cents, as calculated by the POS. */
	net_total?: number | null;
	/** Order gross total in cents, as calculated by the POS. */
	gross_total?: number | null;
	/** Tax total in cents. */
	tax?: number | null;
	/** Discount total in cents. */
	discounts?: number | null;
	/** Fee total in cents. */
	fees?: number | null;
	/** Total in cents of non-revenue items on the order, such as gift card sales. */
	non_revenue_total?: number | null;
	/** Number of items on the order. */
	item_count?: number | null;
	status?: SevenshiftsPOSOrderStatusEnum | null;
	/** When this record was created in the POS. */
	external_created?: string | null;
	/** When this record was last modified in the POS. */
	external_modified?: string | null;
	/** The 7shifts creation timestamp. */
	created?: string | null;
	/** The 7shifts last-modified timestamp. */
	modified?: string | null;
	/** The payments */
	payments?: Array<SevenshiftsPosPayment> | null;
	/** The line_items */
	line_items?: Array<SevenshiftsPosLineItem> | null;
	/** The warnings */
	warnings?: Array<SevenshiftsPosOrderWarning> | null;
};

export type SevenshiftsPosOrderItem = {
	object?: string | null;
	data?: SevenshiftsPosOrder | null;
};

export type SevenshiftsPosOrderPaginated = {
	object?: string | null;
	data?: Array<SevenshiftsPosOrder> | null;
	meta?: {
		cursor?: SevenshiftsCursor | null;
	} | null;
};

export type SevenshiftsPosOrderWarning = {
	/** A machine-readable warning code. */
	code?: string | null;
	/** A human-readable description of the warning. */
	message?: string | null;
	/** The external_id that could not be resolved. */
	external_id?: string | null;
};

export type SevenshiftsPosPayment = {
	/** The POS system's unique identifier for the payment. */
	external_id?: string | null;
	/** The external_id of the parent order. Not needed when sent inline with the order. */
	order_external_id?: string | null;
	/** The POS system's identifier for the employee who took the payment. */
	external_user_id?: string | null;
	/** Payment total in cents, as calculated by the POS. */
	total?: number | null;
	/** Tip amount on this payment in cents. */
	tips?: number | null;
	/** Gratuity amount on this payment in cents. */
	gratuities?: number | null;
	/** Fee amount in cents. */
	fees?: number | null;
	/** Discount amount in cents. */
	discounts?: number | null;
	/** Payment type: credit, cash, other, or unknown_source. */
	payment_type?: string | null;
	/** Free-form tender detail from the POS, such as a card brand. */
	payment_source_type?: string | null;
	/** Payment status. Uses a different set of values from order status: open, closed, paid, deleted, PROCESSING, AUTHORIZED_AT_RISK, AUTHORIZED, ERROR, ERROR_NETWORK, DENIED, PROCESSING_VOID, VOIDED_AT_RISK, CANCELLED, CAPTURE_IN_PROGRESS, CAPTURED, or VOIDED. */
	status?: string | null;
	/** When this record was created in the POS. */
	external_created?: string | null;
	/** When this record was last modified in the POS. */
	external_modified?: string | null;
	/** The 7shifts creation timestamp. */
	created?: string | null;
	/** The 7shifts last-modified timestamp. */
	modified?: string | null;
};

export type SevenshiftsPosRevenueCenter = {
	/** The POS system's unique identifier for the revenue center. */
	external_id?: string | null;
	/** Display name of the revenue center. */
	name?: string | null;
	/** The 7shifts location this revenue center belongs to. */
	location_id?: number | null;
};

export type SevenshiftsPosRevenueCenterItem = {
	object?: string | null;
	data?: SevenshiftsPosRevenueCenter | null;
};

export type SevenshiftsPosRevenueCenterPaginated = {
	object?: string | null;
	data?: Array<SevenshiftsPosRevenueCenter> | null;
	meta?: {
		cursor?: SevenshiftsCursor | null;
	} | null;
};

export type SevenshiftsPosSalesCategory = {
	/** The POS system's unique identifier for the sales category. */
	external_id?: string | null;
	/** Display name of the sales category. */
	name?: string | null;
	/** The 7shifts location this sales category belongs to. */
	location_id?: number | null;
};

export type SevenshiftsPosSalesCategoryItem = {
	object?: string | null;
	data?: SevenshiftsPosSalesCategory | null;
};

export type SevenshiftsPosSalesCategoryPaginated = {
	object?: string | null;
	data?: Array<SevenshiftsPosSalesCategory> | null;
	meta?: {
		cursor?: SevenshiftsCursor | null;
	} | null;
};

export type SevenshiftsOperationInputs = {
	'assignments.list': {
		/** Company ID */
		company_id: number;
		/** User ID */
		user_id: number;
	};
	'availabilities.create': {
		/** Company ID */
		company_id: number;
		/** User ID */
		user_id: number;
		/** Week date of the availability */
		week?: string | null;
		/** Week to date of the availability */
		week_to?: string | null;
		/** If true, availability is repeating */
		repeat: boolean;
		/** The availability status for the day */
		mon: number;
		/** The start time of the availability for the day */
		mon_from: string;
		/** The end time of the availability for the day */
		mon_to: string;
		/** Comments included in the days availability */
		mon_comments: string | null;
		/** The reason ID for the day */
		mon_reason: string | null;
		/** The availability status for the day */
		tue: number;
		/** The start time of the availability for the day */
		tue_from: string;
		/** The end time of the availability for the day */
		tue_to: string;
		/** Comments included in the days availability */
		tue_comments: string | null;
		/** The reason ID for the day */
		tue_reason: string | null;
		/** The availability status for the day */
		wed: number;
		/** The start time of the availability for the day */
		wed_from: string;
		/** The end time of the availability for the day */
		wed_to: string;
		/** Comments included in the days availability */
		wed_comments: string | null;
		/** The reason ID for the day */
		wed_reason: string | null;
		/** The availability status for the day */
		thu: number;
		/** The start time of the availability for the day */
		thu_from: string;
		/** The end time of the availability for the day */
		thu_to: string;
		/** Comments included in the days availability */
		thu_comments: string | null;
		/** The reason ID for the day */
		thu_reason: string | null;
		/** The availability status for the day */
		fri: number;
		/** The start time of the availability for the day */
		fri_from: string;
		/** The end time of the availability for the day */
		fri_to: string;
		/** Comments included in the days availability */
		fri_comments: string | null;
		/** The reason ID for the day */
		fri_reason: string | null;
		/** The availability status for the day */
		sat: number;
		/** The start time of the availability for the day */
		sat_from: string;
		/** The end time of the availability for the day */
		sat_to: string;
		/** Comments included in the days availability */
		sat_comments: string | null;
		/** The reason ID for the day */
		sat_reason: string | null;
		/** The availability status for the day */
		sun: number;
		/** The start time of the availability for the day */
		sun_from: string;
		/** The end time of the availability for the day */
		sun_to: string;
		/** Comments included in the days availability */
		sun_comments: string | null;
		/** The reason ID for the day */
		sun_reason: string | null;
	};
	'availabilities.delete': {
		/** Company ID */
		company_id: number;
		/** Availability ID */
		availability_id: number;
	};
	'availabilities.get': {
		/** Company ID */
		company_id: number;
		/** Availability ID */
		availability_id: number;
	};
	'availabilities.list': {
		/** Company ID */
		company_id: number;
		/** Cursor for the next or previous page of results. */
		cursor?: string;
		/** The number results desired per page. */
		limit?: number;
		/** Location ID */
		location_id?: number;
		/** User ID */
		user_id?: number;
		/** Return availabilities for a specified status (pending = 0, approved = 1, declined = 2). */
		status?: number;
		/** Return repeating or weekly availabilities. */
		repeating?: boolean;
		/** Return availabilities for a specific week. */
		week_gte?: string;
		/** Return repeating availabilities that end before or on a specified week. */
		week_to_include_repeating_gte?: string;
		/** The field that availabilities will be sorted by. */
		order_field?: string;
		/** The direction that availabilities will be sorted by. */
		order_dir?: string;
	};
	'availabilities.update': {
		/** Company ID */
		company_id: number;
		/** Availability ID */
		availability_id: number;
		/** Week date of the availability */
		week?: string | null;
		/** Week to date of the availability */
		week_to?: string | null;
		/** If true, availability is repeating */
		repeat?: boolean;
		/** The availability status for the day */
		mon?: number;
		/** The start time of the availability for the day */
		mon_from?: string;
		/** The end time of the availability for the day */
		mon_to?: string;
		/** Comments included in the days availability */
		mon_comments?: string | null;
		/** The reason ID for the day */
		mon_reason?: string | null;
		/** The availability status for the day */
		tue?: number;
		/** The start time of the availability for the day */
		tue_from?: string;
		/** The end time of the availability for the day */
		tue_to?: string;
		/** Comments included in the days availability */
		tue_comments?: string | null;
		/** The reason ID for the day */
		tue_reason?: string | null;
		/** The availability status for the day */
		wed?: number;
		/** The start time of the availability for the day */
		wed_from?: string;
		/** The end time of the availability for the day */
		wed_to?: string;
		/** Comments included in the days availability */
		wed_comments?: string | null;
		/** The reason ID for the day */
		wed_reason?: string | null;
		/** The availability status for the day */
		thu?: number;
		/** The start time of the availability for the day */
		thu_from?: string;
		/** The end time of the availability for the day */
		thu_to?: string;
		/** Comments included in the days availability */
		thu_comments?: string | null;
		/** The reason ID for the day */
		thu_reason?: string | null;
		/** The availability status for the day */
		fri?: number;
		/** The start time of the availability for the day */
		fri_from?: string;
		/** The end time of the availability for the day */
		fri_to?: string;
		/** Comments included in the days availability */
		fri_comments?: string | null;
		/** The reason ID for the day */
		fri_reason?: string | null;
		/** The availability status for the day */
		sat?: number;
		/** The start time of the availability for the day */
		sat_from?: string;
		/** The end time of the availability for the day */
		sat_to?: string;
		/** Comments included in the days availability */
		sat_comments?: string | null;
		/** The reason ID for the day */
		sat_reason?: string | null;
		/** The availability status for the day */
		sun?: number;
		/** The start time of the availability for the day */
		sun_from?: string;
		/** The end time of the availability for the day */
		sun_to?: string;
		/** Comments included in the days availability */
		sun_comments?: string | null;
		/** The reason ID for the day */
		sun_reason?: string | null;
	};
	'availabilityReasons.create': {
		/** Company ID */
		company_id: number;
		/** Availability reason */
		reason: string;
		/** Comments required */
		comments_required?: boolean | null;
	};
	'availabilityReasons.delete': {
		/** Company ID */
		company_id: number;
		/** Availability Reason ID */
		availability_reason_id: number;
	};
	'availabilityReasons.list': {
		/** Company ID */
		company_id: number;
		/** Cursor for the next or previous page of results. */
		cursor?: string;
		/** The number results desired per page. */
		limit?: number;
	};
	'availabilityReasons.update': {
		/** Company ID */
		company_id: number;
		/** Availability Reason ID */
		availability_reason_id: number;
		/** Availability reason */
		reason: string;
		/** Comments required */
		comments_required?: boolean | null;
	};
	'companies.get': {
		/** Company ID */
		id: number;
	};
	'companies.getLaborSettings': {
		/** Company ID */
		company_id: number;
	};
	'companies.list': {
		/** Return companies that have been modified since the specified date. Format YYYY-MM-DD */
		modified_since?: string;
	};
	'companies.listInactiveReasons': {
		/** Company ID */
		company_id: number;
	};
	'companies.update': {
		/** Company ID */
		id: number;
		name?: string | null;
		country?: string | null;
		photo?: string | null;
		pos?: string | null;
	};
	'dayParts.getSettings': {
		/** Company ID */
		company_id: number;
		/** Location ID - null will fetch all day parts for company */
		location_id?: number;
	};
	'departmentAssignments.create': {
		/** Company ID */
		company_id: number;
		/** User ID */
		user_id: number;
		/** Department ID for user assignment */
		department_id: number;
		/** Display the employee on the schedule for this department */
		appear_on_schedule?: boolean;
	};
	'departmentAssignments.delete': {
		/** Company ID */
		company_id: number;
		/** User ID */
		user_id: number;
		/** Department ID */
		department_id: number;
	};
	'departmentAssignments.list': {
		/** Company ID */
		company_id: number;
		/** User ID */
		user_id: number;
	};
	'departments.create': {
		/** Company ID */
		company_id: number;
		/** Location ID */
		location_id: number;
		/** Department name */
		name: string;
		/** If true department is set as the default for the location */
		default: boolean;
	};
	'departments.delete': {
		/** Company ID */
		company_id: number;
		/** Department ID */
		department_id: number;
		/** Department ID to move roles and shifts to */
		transfer_to?: number;
	};
	'departments.get': {
		/** Company ID */
		company_id: number;
		/** Department ID */
		department_id: number;
	};
	'departments.list': {
		/** Company ID */
		company_id: number;
		/** Return departments that have been modified since the specified date. Format YYYY-MM-DD */
		modified_since?: string;
		/** Cursor for the next or previous page of results. */
		cursor?: string;
		/** The number of results desired per page. */
		limit?: number;
		/** Return departments that match the provided location ID */
		location_id?: number;
	};
	'departments.update': {
		/** Company ID */
		company_id: number;
		/** Department ID */
		department_id: number;
		/** Department name */
		name: string;
		/** If true department is set as the default for the location */
		default: boolean;
	};
	'diningOptions.get': {
		/** The company_id */
		company_id: number;
		/** The 7shifts location this dining option belongs to. */
		location_id: number;
		/** The POS system's unique identifier for the dining option. */
		external_id: string;
	};
	'diningOptions.list': {
		/** The company_id */
		company_id: number;
		/** The 7shifts location these dining options belong to. */
		location_id: number;
		/** Cursor for the next or previous page of results. */
		cursor?: string;
		/** The number of results desired per page. */
		limit?: number;
	};
	'diningOptions.upsert': {
		/** The company_id */
		company_id: number;
		/** The POS system's unique identifier for the dining option. */
		external_id: string;
		/** The 7shifts location this dining option belongs to. */
		location_id: number;
		/** Display name of the dining option. */
		name: string;
		/** The POS system's service-mode classification of the dining option, such as dine_in, takeout, or delivery. Free-form text. */
		type?: string | null;
	};
	'employmentRecords.create': {
		/** The company_id */
		company_id: number;
		/** The user_id */
		user_id: number;
		/** employee hire date */
		hire_date?: string | null;
		/** employee termination date */
		termination_date?: string | null;
		/** The classification */
		classification?: SevenshiftsEmploymentClassificationInput | null;
		/** business entity UUID */
		business_entity_uuid?: string | null;
	};
	'employmentRecords.delete': {
		/** The company_id */
		company_id: number;
		/** The uuid */
		uuid: string;
	};
	'employmentRecords.list': {
		/** The company_id */
		company_id: number;
		/** The user_id */
		user_id?: number | null;
		/** The user_ids */
		user_ids?: Array<number> | null;
		/** business entity UUID */
		business_entity_uuid?: string | null;
	};
	'employmentRecords.update': {
		/** The company_id */
		company_id: number;
		/** The uuid */
		uuid: string;
		/** The hire_date */
		hire_date?: string | null;
		/** The termination_date */
		termination_date?: string | null;
		/** The classification */
		classification?: SevenshiftsEmploymentClassificationInput | null;
		/** business entity UUID */
		business_entity_uuid?: string | null;
	};
	'employmentRecords.upsertMany': {
		/** The company_id */
		company_id: number;
		/** The records */
		records: Array<SevenshiftsInboundInboundEmploymentRecordInput>;
	};
	'engagement.getOverview': {
		/** Company ID */
		company_id: number;
		/** Location ID */
		location_id: number;
		/** A date with YYYY-MM-DD format */
		date: string;
		/** Length of the engage data set */
		frequency?: 'week' | 'month';
		/** select user type for engage data */
		user_type?: 'employees' | 'managers' | 'assistant_managers';
		/** Permission template to filter by. Only one of this or user_type may be filtered at a time. */
		permission_template_id?: number;
	};
	'events.create': {
		/** Company ID */
		company_id: number;
		/** The list of locations where this event occurs */
		location_ids: Array<number>;
		/** Start date */
		start_date: string;
		/** Start time */
		start_time: string;
		/** End date for multi-day events */
		end_date: string;
		/** End time */
		end_time: string;
		/** The name of the event */
		title: string;
		/** Description for event */
		description?: string | null;
		/** A hex number representing the color */
		color?: string | null;
		/** If true, the event is a multi-day event */
		is_multi_day: boolean;
		/** Recurrence rules as defined by the RFC 5545 spec */
		recurrence?: string | null;
	};
	'events.delete': {
		/** Company ID */
		company_id: number;
		/** Event ID */
		event_id: number;
		/** Recurrence Target */
		recurrence_target?: string;
		/** Start of the targeted range for recurrence. Format YYYY-MM-DD HH:MM:SS */
		start_date?: string;
	};
	'events.get': {
		/** Company ID */
		company_id: number;
		/** Event ID */
		event_id: number;
	};
	'events.list': {
		/** Company ID */
		company_id: number;
		/** Location ID */
		location_id?: number;
		/** A date string to request only events within a range. Format YYYY-MM-DD */
		start_date: string;
		/** A date string to request only events within a range. Format YYYY-MM-DD */
		end_date: string;
		/** The limit to the response size */
		limit?: number;
		/** which event types to retrieve */
		type?: Array<'birthday' | 'work_anniversary' | 'general'>;
	};
	'events.update': {
		/** Company ID */
		company_id: number;
		/** Event ID */
		event_id: number;
		/** The list of locations where this event occurs */
		location_ids: Array<number>;
		/** Start date */
		start_date: string;
		/** Start time */
		start_time: string;
		/** End date for multi-day events */
		end_date: string;
		/** End time */
		end_time: string;
		/** The name of the event */
		title: string;
		/** Description for event */
		description?: string | null;
		/** A hex number representing the color */
		color?: string | null;
		/** If true, the event is a multi-day event */
		is_multi_day: boolean;
		/** Recurrence rules as defined by the RFC 5545 spec */
		recurrence?: string | null;
		/** describes which recurring events will be updated */
		recurrence_target?: 'THIS' | 'THIS_AND_FUTURE' | null;
	};
	'externalUserMappings.create': {
		/** Company ID */
		company_id: number;
		/** Location ID */
		location_id?: number;
		/** User ID in 7Shifts */
		user_id: number;
		/** User ID in External System */
		external_user_id: string;
	};
	'externalUserMappings.createMany': {
		/** Company ID */
		company_id: number;
		/** Location ID */
		location_id?: number;
		data: Array<{
			/** External User ID */
			external_user_id: string;
			/** 7shifts User ID */
			user_id?: number;
			/** The user's first name */
			first_name?: string;
			/** The user's last name */
			last_name?: string;
			/** The user's email */
			email?: string;
			/** The user's mobile phone number. Format with no spaces and include area code. */
			phone_number?: string;
		}>;
	};
	'externalUserMappings.delete': {
		/** Company ID */
		company_id: number;
		/** User ID. Accepted values are 7Shifts user id, external user id or user email address. Use prefix ext: for external id or email: for email address */
		identifier: string;
		/** Location ID */
		location_id?: number;
	};
	'externalUserMappings.get': {
		/** Company ID */
		company_id: number;
		/** User ID. Accepted values are 7Shifts user id or external user id. Use prefix ext: for external id */
		identifier: string;
		/** Location ID */
		location_id?: number;
	};
	'externalUserMappings.list': {
		/** Company ID */
		company_id: number;
		/** Location ID */
		location_id?: number;
		/** The 7shifts user ID */
		user_id?: number;
		/** The external user ID */
		external_user_id?: string;
		/** Return records that have been modified since the specified date. Format YYYY-MM-DD */
		modified_since?: string;
		/** Cursor for the next or previous page of results. */
		cursor?: string;
		/** The number of results desired per page. */
		limit?: number;
	};
	'externalUserMappings.update': {
		/** Company ID */
		company_id: number;
		/** User ID. Accepted values are 7Shifts user id or external user id. Use prefix ext: for external id */
		identifier: string;
		/** Location ID */
		location_id?: number;
		/** User ID in 7Shifts */
		user_id?: number;
		/** User ID in External System */
		external_user_id?: string;
	};
	'forecastIntervals.createMany': {
		/** Company ID */
		company_id: number;
		/** Location ID */
		location_id: number;
		overrides?: Array<{
			/** Department ID */
			department_id?: number | null;
			/** Starting date/time (UTC) of the interval for which you wish to update the sales projection. */
			start: string;
			/** Ending date/time (UTC) of the interval for which you wish to update the sales projection. */
			end: string;
			/** Override value. Currency value in cents. Only whole dollars are accepted. */
			value: number;
			/** Type of value to override. Default is sales */
			report_type?: 'sales';
		}>;
	};
	'forecastIntervals.delete': {
		/** Company ID */
		company_id: number;
		/** Location ID */
		location_id: number;
		/** Starting date/time (UTC) of the interval for which you wish to update the sales projection. */
		start: string;
		/** Ending date/time (UTC) of the interval for which you wish to update the sales projection. */
		end: string;
		/** Type of value to override. Default is sales */
		report_type?: 'sales';
	};
	'forecastIntervals.upsert': {
		/** Company ID */
		company_id: number;
		/** Location ID */
		location_id: number;
		/** Department ID */
		department_id?: number | null;
		/** Starting date/time (UTC) of the interval for which you wish to update the sales projection. */
		start: string;
		/** Ending date/time (UTC) of the interval for which you wish to update the sales projection. */
		end: string;
		/** Override value. Currency value in cents. Only whole dollars are accepted. */
		value: number;
		/** Type of value to override. Default is sales */
		report_type?: 'sales';
	};
	'forecastOverrides.create': {
		/** Company ID */
		company_id: number;
		/** Location ID */
		location_id: number;
		/** Department ID. Optional */
		department_id?: number | null;
		/** The date of the daily report data to override. Format YYYY-MM-DD */
		date: string;
		/** Override value. Currency values in cents */
		value: number;
		/** Type of value to override. Default is sales */
		report_type: 'sales';
	};
	'forecastOverrides.createMany': {
		/** Company ID */
		company_id: number;
		/** Location ID */
		location_id: number;
		data: Array<{
			/** Department ID. Optional */
			department_id?: number | null;
			/** The date of the daily report data to override. Format YYYY-MM-DD */
			date: string;
			/** Override value. Currency values in cents */
			value: number;
			/** Type of value to override. Default is sales */
			report_type: 'sales';
		}>;
	};
	'forecastOverrides.delete': {
		/** Company ID */
		company_id: number;
		/** Location ID */
		location_id: number;
		/** The start date of the date range of override data to remove. Override data will be removed from only this date if no end date is provided. Format YYYY-MM-DD */
		start_date: string;
		/** The ending date of a date range of override data to remove. Optional. Format YYYY-MM-DD */
		end_date?: string | null;
		/** Type of override data to remove */
		report_type: 'sales';
	};
	'identity.get': Record<string, never>;
	'locationAssignments.create': {
		/** Company ID */
		company_id: number;
		/** User ID */
		user_id: number;
		/** Location ID for user assignment */
		location_id: number;
	};
	'locationAssignments.delete': {
		/** Company ID */
		company_id: number;
		/** User ID */
		user_id: number;
		/** Location ID */
		location_id: number;
	};
	'locationAssignments.list': {
		/** Company ID */
		company_id: number;
		/** User ID */
		user_id: number;
	};
	'locations.create': {
		/** Company ID */
		company_id: number;
		/** Location name */
		name: string;
		/** Country two letter abbreviation */
		country: string;
		/** Full address */
		formatted_address?: string;
		/** State or province */
		state?: string | null;
		/** City */
		city?: string | null;
		/** locations latitude coordinates */
		latitude?: string;
		/** locations longitude coordinates */
		longitude?: string;
		/** Google Places location Id */
		place_id?: string;
		/** Timezone. Valid zone info name */
		timezone?: string;
		/** When true, holiday pay is enabled */
		holiday_pay?: boolean;
		/** Sunday closing time */
		sun_hours_close?: string;
		/** Monday closing time */
		mon_hours_close?: string;
		/** Tuesday closing time */
		tue_hours_close?: string;
		/** Wednesday closing time */
		wed_hours_close?: string;
		/** Thursday closing time */
		thu_hours_close?: string;
		/** Friday closing time */
		fri_hours_close?: string;
		/** Saturday closing time */
		sat_hours_close?: string;
		/** Sunday opening time */
		sun_hours_open?: string;
		/** Monday opening time */
		mon_hours_open?: string | null;
		/** Tuesday opening time */
		tue_hours_open?: string | null;
		/** Wednesday opening time */
		wed_hours_open?: string | null;
		/** Thursday opening time */
		thu_hours_open?: string | null;
		/** Friday opening time */
		fri_hours_open?: string | null;
		/** Saturday opening time */
		sat_hours_open?: string | null;
		/** If true, location is closed on Sunday */
		sun_is_closed?: boolean | null;
		/** If true, location is closed on Monday */
		mon_is_closed?: boolean | null;
		/** If true, location is closed on Tuesday */
		tue_is_closed?: boolean | null;
		/** If true, location is closed on Wednesday */
		wed_is_closed?: boolean | null;
		/** If true, location is closed on Thursday */
		thu_is_closed?: boolean | null;
		/** If true, location is closed on Friday */
		fri_is_closed?: boolean | null;
		/** If true, location is closed on Saturday */
		sat_is_closed?: boolean | null;
		/** If true end of shift feedback requests are enabled */
		enable_shift_feedback?: boolean;
		/** If true end of shift feedback requests are enabled */
		shift_feedback?: boolean;
		/** Optional coupon to apply to this location's billing */
		coupon?: string | null;
		/** Optional stripe payment token. If this is not provided, the account's default payment information will be used. */
		stripe_token_id?: string;
		/** Optional existing location id whose department and role structure the new location should copy */
		copy_from_id?: number | null;
	};
	'locations.delete': {
		/** Company ID */
		company_id: number;
		/** Location ID */
		location_id: number;
	};
	'locations.get': {
		/** Company ID */
		company_id: number;
		/** Location ID */
		location_id: number;
	};
	'locations.list': {
		/** Company ID */
		company_id: number;
		/** Return locations that have been modified since the specified date. Format YYYY-MM-DD */
		modified_since?: string;
		/** When TRUE the search will return deleted locations */
		deleted?: boolean;
		/** Cursor for the next or previous page of results. */
		cursor?: string;
		/** The number of results desired per page. */
		limit?: number;
	};
	'locations.update': {
		/** Company ID */
		company_id: number;
		/** Location ID */
		location_id: number;
		/** Location name */
		name?: string;
		/** City */
		city?: string | null;
		/** Country */
		country?: string;
		/** State or province */
		state?: string | null;
		/** If true end of shift feedback requests are enabled */
		shift_feedback?: boolean;
		formatted_address?: string;
		lat?: number;
		lng?: number;
		place_id?: string | null;
		/** Timezone. Valid zone info name */
		timezone?: string;
		hash?: string;
		department_based_budget?: boolean;
		/** When true, holiday pay is enabled */
		holiday_pay?: boolean | null;
		/** A timestamp with hh:mm:ss format */
		auto_send_log_book_time?: string;
		/** Sunday closing time */
		sun_hours_close?: string | null;
		/** Monday closing time */
		mon_hours_close?: string | null;
		/** Tuesday closing time */
		tue_hours_close?: string | null;
		/** Wednesday closing time */
		wed_hours_close?: string | null;
		/** Thursday closing time */
		thu_hours_close?: string | null;
		/** Friday closing time */
		fri_hours_close?: string | null;
		/** Saturday closing time */
		sat_hours_close?: string | null;
		/** Sunday opening time */
		sun_hours_open?: string | null;
		/** Monday opening time */
		mon_hours_open?: string | null;
		/** Tuesday opening time */
		tue_hours_open?: string | null;
		/** Wednesday opening time */
		wed_hours_open?: string | null;
		/** Thursday opening time */
		thu_hours_open?: string | null;
		/** Friday opening time */
		fri_hours_open?: string | null;
		/** Saturday opening time */
		sat_hours_open?: string | null;
		/** If true, location is closed on Sunday */
		sun_is_closed?: boolean | null;
		/** If true, location is closed on Monday */
		mon_is_closed?: boolean | null;
		/** If true, location is closed on Tuesday */
		tue_is_closed?: boolean | null;
		/** If true, location is closed on Wednesday */
		wed_is_closed?: boolean | null;
		/** If true, location is closed on Thursday */
		thu_is_closed?: boolean | null;
		/** If true, location is closed on Friday */
		fri_is_closed?: boolean | null;
		/** If true, location is closed on Saturday */
		sat_is_closed?: boolean | null;
		/** Message visible to all employees */
		message?: string;
	};
	'logBookCategories.create': {
		/** Company ID */
		company_id: number;
		name: string;
		col?: number;
		sort?: number;
		field_type?:
			| 'dollar'
			| 'number'
			| 'percentage'
			| 'textarea'
			| 'engage_performance_logs'
			| 'task_management_summary'
			| 'weekly_overtime_risk';
		notify?: boolean;
		required?: boolean;
	};
	'logBookCategories.delete': {
		/** Company ID */
		company_id: number;
		/** Category ID */
		id: number;
	};
	'logBookCategories.list': {
		/** Company ID */
		company_id: number;
	};
	'logBookCategories.update': {
		/** Company ID */
		company_id: number;
		/** Category ID */
		id: number;
		name?: string;
		col?: number;
		sort?: number;
		/** Categories cannot change type, documented here for legacy compatibility. */
		field_type?:
			| 'dollar'
			| 'number'
			| 'percentage'
			| 'textarea'
			| 'engage_performance_logs'
			| 'task_management_summary'
			| 'weekly_overtime_risk';
		notify?: boolean;
		required?: boolean;
	};
	'logBookComments.create': {
		/** Company ID */
		company_id: number;
		log_book_id: number;
		message: string;
	};
	'logBookComments.delete': {
		/** Company ID */
		company_id: number;
		/** Log Book Comment ID */
		id: number;
	};
	'logBookComments.get': {
		/** Company ID */
		company_id: number;
		/** Log Book Comment ID */
		id: number;
	};
	'logBookComments.list': {
		/** Company ID */
		company_id: number;
		/** Log book post id associated with log book comments */
		log_book_ids: Array<number>;
	};
	'logBookPosts.create': {
		/** Company ID */
		company_id: number;
		location_id: number;
		log_book_category_id: number;
		/** The posted date. Format YYYY-MM-DD */
		date: string;
		message: string;
		attachments?: Array<{
			file_name: string;
			/** base 64 encoded file to be attached to post */
			file_content: string;
		}> | null;
		/** Optional UUID for attachment reference */
		attachment_uuid?: string | null;
	};
	'logBookPosts.delete': {
		/** Company ID */
		company_id: number;
		/** Log Book Post ID */
		id: number;
	};
	'logBookPosts.get': {
		/** Company ID */
		company_id: number;
		/** Log Book Post ID */
		id: number;
	};
	'logBookPosts.list': {
		/** Company ID */
		company_id: number;
		/** Location ID */
		location_id?: number;
		/** Log Book Category ID */
		log_book_category_id?: number;
		/** Post Author User ID */
		user_id?: number;
		/** Date of log book creation, format YYYY-MM-DD */
		date?: string;
		/** List only log book posts from dates inclusive after, format YYYY-MM-DD */
		posted_date_gte?: string;
		/** List only log book posts from dates inclusive before, format YYYY-MM-DD */
		posted_date_lte?: string;
		/** List only posts containing the message */
		message?: string;
		/** Order listed log book posts by a field */
		order_field?: 'date' | 'id';
		/** Specified direction to order listed log book posts */
		order_dir?: 'asc' | 'desc';
		/** Cursor for the next or previous page of results. */
		cursor?: string;
		/** The number of results desired per page. */
		limit?: number;
	};
	'orders.delete': {
		/** The company_id */
		company_id: number;
		/** The 7shifts location this order belongs to. */
		location_id: number;
		/** The POS system's unique identifier for the order. */
		external_id: string;
	};
	'orders.get': {
		/** The company_id */
		company_id: number;
		/** The 7shifts location this order belongs to. */
		location_id: number;
		/** The POS system's unique identifier for the order. */
		external_id: string;
	};
	'orders.list': {
		/** The company_id */
		company_id: number;
		/** The 7shifts location these orders belong to. */
		location_id: number;
		/** Only return orders with an order_date on or after this date. Bounded to at most 90 days in the past. */
		order_date_gte?: string;
		/** Only return orders with an order_date on or before this date. */
		order_date_lte?: string;
		/** Only return orders modified on or after this date. Cannot be combined with modified_since. */
		modified_gte?: string;
		/** Only return orders modified on or before this date. Cannot be combined with modified_since. */
		modified_lte?: string;
		/** Only return orders modified on or after this date. Cannot be combined with modified_gte or modified_lte. */
		modified_since?: string;
		/** Only return orders with this status. */
		status?: SevenshiftsPOSOrderStatusEnumInput;
		/** Only return orders for this external user id. */
		external_user_id?: string | null;
		/** Cursor for the next or previous page of results. */
		cursor?: string;
		/** The number of results desired per page. */
		limit?: number;
	};
	'orders.upsert': {
		/** The company_id */
		company_id: number;
		/** The POS system's unique identifier for the order. */
		external_id: string;
		/** The 7shifts location this order belongs to. */
		location_id: number;
		/** The external_id of the revenue center this order belongs to. */
		revenue_center_external_id?: string | null;
		/** The external_id of the dining option for this order. */
		dining_option_external_id?: string | null;
		/** The POS system's identifier for the employee who owns the order. */
		external_user_id?: string | null;
		/** When the order was placed. Sets the cutover date on a location's first order. ISO 8601 with a UTC offset; stored and returned in UTC. */
		order_date: string;
		/** When the order was closed. Set this when status becomes closed. ISO 8601 with a UTC offset; stored and returned in UTC. */
		closed_date?: string | null;
		/** The POS business date, used for daily sales roll-ups that can run past midnight. Send a full ISO 8601 date-time with a UTC offset; stored and returned in UTC. */
		external_business_date?: string | null;
		/** Order net total in cents, as calculated by the POS. */
		net_total: number;
		/** Order gross total in cents, as calculated by the POS. */
		gross_total: number;
		/** Tax total in cents. */
		tax?: number | null;
		/** Discount total in cents. */
		discounts?: number | null;
		/** Fee total in cents. */
		fees?: number | null;
		/** Total in cents of non-revenue items on the order, such as gift card sales. */
		non_revenue_total?: number | null;
		/** Number of items on the order. */
		item_count?: number | null;
		/** Order status: open, closed, voided, deleted, or refund. Orders that are open, closed, or refund count toward sales. Voided and deleted orders are excluded regardless of the totals sent. */
		status: string;
		/** When this record was created in the POS. */
		external_created?: string | null;
		/** When this record was last modified in the POS. */
		external_modified?: string | null;
		/** The payments */
		payments: Array<SevenshiftsInboundPosPaymentInput>;
		/** The line_items */
		line_items: Array<SevenshiftsInboundPosLineItemInput>;
	};
	'payrollPeriods.get': {
		/** Company Id */
		company_id: number;
		/** Payroll Period Id */
		payroll_period_id: number;
	};
	'payrollPeriods.list': {
		/** Cursor for the next or previous page of results. */
		cursor?: string;
		/** The number of results desired per page. */
		limit?: number;
		/** Company Id */
		company_id: number;
		/** Whether to include the status of the punches that the request user can see */
		include_punches_status?: boolean;
	};
	'reports.getDailySalesAndLabor': {
		/** Starting date for which you want the daily sales and labor data for. */
		start_date: string;
		/** Ending date for which you want the daily sales and labor data for. */
		end_date: string;
		/** Location ID */
		location_id: number;
		/** Department ID */
		department_id?: number;
	};
	'reports.getDailyStats': {
		/** Company ID */
		company_id: number;
		/** Location ID */
		location_id: number;
		/** Department ID */
		department_id?: number;
		/** Date */
		date: string;
		/** include future */
		include_future?: boolean;
	};
	'reports.getHoursAndWages': {
		/** Whether or not to use the punch labour source */
		punches: boolean;
		/** The company id to pull the report for. */
		company_id: number;
		/** Starting date for which you want the report to start. */
		from: string;
		/** Ending date for which you want the report to end. */
		to: string;
		/** The location id for which you want the report for. */
		location_id?: number;
		/** The department id for the report. */
		department_id?: number;
		/** The role id for the report */
		role_id?: number;
		/** The user id the report should be fetched for - internal use only */
		user_id?: number;
		/** When true (default) tips data is included in the response. When false tips are not included in the response. */
		include_tips?: boolean | null;
		/** When true (default) qualified overtime data is included in the response. When false qualified overtime is not included in the response. */
		include_qualified_ot?: boolean | null;
	};
	'revenueCenters.get': {
		/** The company_id */
		company_id: number;
		/** The 7shifts location this revenue center belongs to. */
		location_id: number;
		/** The POS system's unique identifier for the revenue center. */
		external_id: string;
	};
	'revenueCenters.list': {
		/** The company_id */
		company_id: number;
		/** The 7shifts location these revenue centers belong to. */
		location_id: number;
		/** Cursor for the next or previous page of results. */
		cursor?: string;
		/** The number of results desired per page. */
		limit?: number;
	};
	'revenueCenters.upsert': {
		/** The company_id */
		company_id: number;
		/** The POS system's unique identifier for the revenue center. */
		external_id: string;
		/** The 7shifts location this revenue center belongs to. */
		location_id: number;
		/** Display name of the revenue center. */
		name: string;
	};
	'roleAssignments.create': {
		/** Company ID */
		company_id: number;
		/** User ID */
		user_id: number;
		/** Role ID for user assignment */
		role_id: number;
		/** Sets the role as primary for this user. Only one role per department can be primary. */
		primary?: boolean;
	};
	'roleAssignments.createMany': {
		/** Company ID */
		company_id: number;
		assignments: Array<{
			/** The User ID of who you'd like to assign the role to */
			user_id: number;
			/** Role ID for user assignment */
			role_id: number;
			/** Sets the role as primary for this user. Only one role per department can be primary. */
			primary?: boolean;
		}>;
	};
	'roleAssignments.delete': {
		/** Company ID */
		company_id: number;
		/** User ID */
		user_id: number;
		/** Role ID */
		role_id: number;
	};
	'roleAssignments.list': {
		/** Company ID */
		company_id: number;
		/** User ID */
		user_id: number;
	};
	'roleAssignments.update': {
		/** Company ID */
		company_id: number;
		/** User ID */
		user_id: number;
		/** Role ID */
		role_id: number;
		skill_level?: 1 | 2 | 3 | null;
		sort?: number | null;
		primary?: boolean | null;
	};
	'roles.create': {
		/** The company id */
		company_id: number;
		/** Role name */
		name: string;
		/** A hex number representing the color */
		color: string;
		/** Location ID */
		location_id: number;
		/** Department ID. If this role is not assigned to a department, this value will be zero */
		department_id: number;
		/** The order in which the roles will be listed in the web app */
		sort?: number;
		/** Job code */
		job_code?: string;
		/** Stations this role contains */
		stations?: Array<{
			/** The name of this station */
			name: string;
		}>;
		/** When true, role is tipped. Otherwise the role is non tipped */
		is_tipped_role?: boolean;
	};
	'roles.delete': {
		/** Company ID */
		company_id: number;
		/** Role ID */
		role_id: number;
	};
	'roles.get': {
		/** Company ID */
		company_id: number;
		/** Role ID */
		role_id: number;
	};
	'roles.list': {
		/** Company ID */
		company_id: number;
		/** Location ID - if provided all roles from this location will be included in the response */
		location_id?: number;
		/** Department ID - if provided all roles from this Department will be included in the response */
		department_id?: number;
		/** Role IDs */
		ids?: Array<number>;
		/** Return roles that have been modified since the specified date. Format YYYY-MM-DD */
		modified_since?: string;
		/** Cursor for the next or previous page of results. */
		cursor?: string;
		/** The number of results desired per page. */
		limit?: number;
	};
	'roles.update': {
		/** Company ID */
		company_id: number;
		/** Role ID */
		role_id: number;
		/** Department ID. If this role is not assigned to a department, this value will be zero */
		department_id?: number;
		/** The order in which the roles will be listed in the web app */
		sort?: number;
		/** A hex number representing the color */
		color?: string;
		/** Role name */
		name?: string;
		/** Job code */
		job_code?: string;
		/** Stations this role contains */
		stations?: Array<{
			/** The name of this station */
			name: string;
		}>;
		/** When zero, role is a non tipped role, when one, role is tipped role */
		is_tipped_role?: boolean;
	};
	'salesCategories.get': {
		/** The company_id */
		company_id: number;
		/** The 7shifts location this sales category belongs to. */
		location_id: number;
		/** The POS system's unique identifier for the sales category. */
		external_id: string;
	};
	'salesCategories.list': {
		/** The company_id */
		company_id: number;
		/** The 7shifts location these sales categories belong to. */
		location_id: number;
		/** Cursor for the next or previous page of results. */
		cursor?: string;
		/** The number of results desired per page. */
		limit?: number;
	};
	'salesCategories.upsert': {
		/** The company_id */
		company_id: number;
		/** The POS system's unique identifier for the sales category. */
		external_id: string;
		/** The 7shifts location this sales category belongs to. */
		location_id: number;
		/** Display name of the sales category. */
		name: string;
	};
	'scheduledShifts.list': {
		/** Company ID */
		company_id: number;
		/** Specified user_id of the user to check if scheduled. If the value begins with punch_id: then this specifies a user punch_id. */
		id: string;
		/** Location ID. */
		location_id: number;
		/** Grace period in minutes. */
		grace_period?: number;
	};
	'shiftFeedback.list': {
		/** Company ID */
		company_id: number;
		/** The start date of the range you want shift feedback for */
		start_date: string;
		/** The end date of the range you want shift feedback for (inclusive) */
		end_date: string;
		/** Location ID */
		location_id?: number;
		/** User ID */
		user_id?: number;
		/** Cursor for the next or previous page of results. */
		cursor?: string;
		/** The number of results desired per page. */
		limit?: number;
	};
	'shifts.create': {
		/** Company ID */
		company_id: number;
		/** Shift ID */
		location_id: number;
		/** User ID */
		user_id?: number;
		/** Department ID. Required if the location uses departments. */
		department_id?: number | null;
		/** Role ID. Required if the location uses roles. */
		role_id?: number | null;
		/** Station Number */
		station_id?: number | null;
		/** Start date time of the shift. UTC in ISO8601 format. */
		start: string;
		/** End date time of the shift. UTC in ISO8601 format. */
		end: string;
		/** Set to true if the shift ends at closing time. If set, end is not used. */
		close?: boolean | null;
		/** Set to true if the shift ends at business decline. */
		business_decline?: boolean | null;
		/** Notes displayed on a shift. */
		notes?: string | null;
		/** If true the shift is not published. */
		draft?: boolean | null;
		/** If true the user has been notified of the published shift. */
		notified?: boolean | null;
		/** Set to true if the shift is not assigned to any user. Open shifts can be requested by users. */
		open?: boolean | null;
		/** Set when open is true. Set to 1 for everyone can request an open shift; set to 1 if only offered to specified role. */
		open_offer_type?: number | null;
		/** Set to true if the shift should be made available to the 7shifts job network. */
		list_in_job_network?: boolean | null;
		/** The wage to offer the shift at in the 7shifts job network. */
		job_network_wage?: number | null;
		/** Internal use only */
		unassigned?: boolean | null;
		/** The skill level required for this shift. */
		unassigned_skill_level?: 1 | 2 | 3 | null;
		/** Shift status type. 0 - none, 1 - sick, 2 - no show, 3 - late, 4 - call out, 5 - left late. */
		status?: 0 | 1 | 2 | 3 | 4 | 5 | null;
		/** Number of minutes a user can clock in late after the shift starts. */
		late_minutes?: number | null;
		/** Breaks to be created with the shift */
		breaks?: Array<{
			/** Break type ID */
			break_type_id: number;
			/** Start date time of the break. UTC in ISO8601 format. */
			start?: string | null;
		} | null> | null;
	};
	'shifts.delete': {
		/** Company ID */
		company_id: number;
		/** Shift ID */
		shift_id: number;
	};
	'shifts.get': {
		/** Company ID */
		company_id: number;
		/** Shift ID */
		shift_id: number;
		/** Return the shift even if its deleted */
		include_deleted?: boolean;
	};
	'shifts.list': {
		/** Company ID */
		company_id: number;
		/** Cursor for the next or previous page of results. */
		cursor?: string;
		/** The number of results desired per page. */
		limit?: number;
		/** Location ID */
		location_id?: number;
		/** A comma separated list of Shift IDs */
		shift_ids?: Array<number>;
		/** Department ID */
		department_id?: number;
		/** Department IDs */
		department_ids?: Array<number>;
		/** Role ID */
		role_id?: number;
		/** User ID */
		user_id?: number;
		/** Return shifts that start before or on specified date. In ISO8601 Format */
		'start[lte]'?: string;
		/** Return shifts that start after or on specified date time. In ISO8601 Format */
		'start[gte]'?: string;
		/** Return shifts that end before or on specified date time. In ISO8601 Format */
		'end[lte]'?: string;
		/** Return shifts that end after or on specified date time. In ISO8601 Format */
		'end[gte]'?: string;
		/** Return shifts that were published and have been deleted. Cannot be combined with draft. */
		deleted?: boolean;
		/** Return shifts that are deleted. */
		include_deleted?: boolean;
		/** Return shifts that are in draft. Draft shifts have created, edited or deleted but not been published. Overrides deleted flag. */
		draft?: boolean;
		/** Return shifts that are published, and also shifts in draft. Overrides deleted flag and draft flag. */
		include_draft?: boolean;
		/** Return shifts that are open. Open shifts means anyone can request to take it and not assigned to any individual. */
		open?: boolean;
		/** Return only shifts that have been modified from specified date time. In ISO8601 Format */
		modified_since?: string;
		/** Sort by either start or end */
		sort_by?: string;
		/** Sort by direction (asc, desc) */
		sort_dir?: string;
		/** When passing start[lte], start[gte], end[lte], or end[gte] parameters, consider the offset passed. Previously we ignored the offset and treated all datetimes as local location time */
		consider_tz_in_ranges?: boolean;
	};
	'shifts.update': {
		/** Company ID */
		company_id: number;
		/** Shift ID */
		shift_id: number;
		/** Location ID */
		location_id?: number | null;
		/** User ID */
		user_id?: number | null;
		/** Department ID. Required if the location uses departments */
		department_id?: number | null;
		/** Role ID. Required if the location uses roles */
		role_id?: number | null;
		/** The station assigned to the shift */
		station_id?: number | null;
		/** Start date time of the shift. UTC in ISO8601 format */
		start?: string | null;
		/** End date time of the shift. UTC in ISO8601 format */
		end?: string | null;
		/** Set to true if the shift ends at closing time. If set end is not used. */
		close?: boolean | null;
		/** Set to true if the shift ends at business decline. */
		business_decline?: boolean | null;
		/** Notes displayed on a shift */
		notes?: string | null;
		/** If true the shift is not published. */
		draft?: boolean | null;
		/** Set to true if the shift is not assigned to any user. Open shifts can be requested by users. */
		open?: boolean | null;
		/** Set when open is true. Set to 0 when everyone at a location can request an open shift; set to 1 if only offered to specified role. */
		open_offer_type?: 0 | 1 | 2 | 3 | null;
		/** When true the shift is unassigned. Internal use only. */
		unassigned?: boolean | null;
		/** The skill level required for this shift. * 1: Beginner * 2: Intermediate * 3: Experienced */
		unassigned_skill_level?: 1 | 2 | 3 | null;
		/** Shift status type. * -1: Custom (requires custom_flag_id) * 0: None * 1: Sick * 2: No Show * 3: Late * 4: Call Out * 5: Left Late */
		status?: -1 | 0 | 1 | 2 | 3 | 4 | 5 | null;
		/** Custom shift flag ID. Required when status is -1. Must match a company custom shift flag. */
		custom_flag_id?: number | null;
		/** Number of minutes a user can clock in late after the shift starts. */
		late_minutes?: number | null;
		/** Breaks to be updated with the shift */
		breaks?: Array<{
			/** Break ID */
			break_id?: number | null;
			/** Break type ID */
			break_type_id: number;
			/** Start date time of the break. UTC in ISO8601 format. */
			start?: string | null;
		} | null> | null;
	};
	'status.update': {
		/** Company ID */
		company_id: number;
		/** Availability ID */
		availability_id: number;
		status: 'approved' | 'declined';
		message?: string;
	};
	'taskListTemplates.create': {
		/** Company ID */
		company_id: number;
		title: string;
		description?: string;
		/** recurrence rules as defined by the RFC 5545 spec */
		recurrence: string;
		assignments: Array<{
			location_id: number;
			department_id?: number | null;
			role_id?: number | null;
			user_id?: number | null;
		}>;
		due?: string | null;
		time_frame?: {
			/** The time when this task starts */
			start: string | null;
			/** The time when this task ends */
			end: string;
		} | null;
		task_templates?: Array<{
			uuid?: string;
			title: string;
			description: string | null;
			sort: number;
			created?: string;
			task_completion?: {
				type:
					| 'NUMBER'
					| 'TEMPERATURE'
					| 'PHOTO'
					| 'STRING'
					| 'WEIGHT'
					| 'CHECKMARK';
				primitive_type: 'INTEGER' | 'DECIMAL' | 'FILE' | 'STRING' | 'BOOLEAN';
				unit: 'C' | 'F' | 'KG' | null;
			} | null;
		}> | null;
		status?: number;
	};
	'taskListTemplates.delete': {
		/** Company ID */
		company_id: number;
		/** Task List Template UUID */
		uuid: string;
	};
	'taskListTemplates.get': {
		/** Company ID */
		company_id: number;
		/** Task List Template UUID */
		uuid: string;
	};
	'taskListTemplates.list': {
		/** Company ID */
		company_id: number;
		/** Location ID */
		location_id?: number;
		/** Department ID */
		department_id?: number;
		/** Role ID */
		role_id?: number;
		/** Cursor for the next or previous page of results. */
		cursor?: string;
		/** The number of results desired per page. */
		limit?: number;
	};
	'taskListTemplates.update': {
		/** Company ID */
		company_id: number;
		/** Task List Template UUID */
		uuid: string;
		title?: string;
		description?: string | null;
		status?: number;
		task_templates?: Array<{
			uuid?: string;
			title: string;
			description: string | null;
			sort?: number;
			task_completion?: {
				type?:
					| 'NUMBER'
					| 'TEMPERATURE'
					| 'PHOTO'
					| 'STRING'
					| 'WEIGHT'
					| 'CHECKMARK'
					| null;
				unit?: 'C' | 'F' | 'KG' | null;
			} | null;
		}>;
		/** recurrence rules as defined by the RFC 5545 spec */
		recurrence?: string;
		assignments?: Array<{
			location_id: number;
			department_id?: number | null;
			role_id?: number | null;
			user_id?: number | null;
		}>;
		due?: string | null;
		time_frame?: {
			/** The time when this task starts */
			start: string | null;
			/** The time when this task ends */
			end: string;
		} | null;
	};
	'taskLists.get': {
		/** Company ID */
		company_id: number;
		/** List ID */
		list_id: number;
		/** User ID */
		user_id?: number;
	};
	'taskLists.getDailySummary': {
		/** Company ID */
		company_id: number;
		/** Location ID */
		location_id: number;
		/** Date of requested task lists */
		date: string;
	};
	'taskLists.list': {
		/** Company ID */
		company_id: number;
		/** User ID */
		user_id?: number;
		/** Location ID */
		location_id?: number;
		/** Task List Template UUID */
		uuid?: string;
		/** Show only tasks lists that were active on a date (YYYY-MM-DD) */
		active_on_date?: string;
	};
	'taskManagementSettings.get': {
		/** Company ID */
		company_id: number;
	};
	'taskTags.create': {
		/** Company ID */
		company_id: number;
		tags: Array<{
			user_id: number;
			task_id: number;
		}>;
	};
	'taskTags.deleteMany': {
		/** Company ID */
		company_id: number;
		uuids: Array<string>;
	};
	'tasks.clear': {
		/** Company ID */
		company_id: number;
		/** Task List ID */
		list_id: number;
		/** Task ID */
		task_id: number;
		user_id: number;
	};
	'tasks.complete': {
		/** Company ID */
		company_id: number;
		/** Task List ID */
		list_id: number;
		/** Task ID */
		task_id: number;
		user_id: number;
		completion_value?: SevenshiftsJsonValue | null;
	};
	'timeOff.approve': {
		/** Time Off ID */
		time_off_id: number;
		status_action_message?: string | null;
	};
	'timeOff.create': {
		user_id: number;
		company_id: number;
		from_date: string;
		to_date: string;
		partial: boolean;
		partial_from?: string | null;
		partial_to?: string | null;
		comments?: string;
		status: number;
		category: string;
		hours?: Array<{
			date: string;
			num_hours: number;
		}>;
		status_action_user_id?: number | null;
		status_action_message?: string;
	};
	'timeOff.decline': {
		/** Time Off ID */
		time_off_id: number;
		status_action_message?: string | null;
	};
	'timeOff.delete': {
		/** Time Off ID */
		time_off_id: number;
	};
	'timeOff.get': {
		/** Time Off ID */
		time_off_id: number;
	};
	'timeOff.getTotalHours': {
		/** Company ID */
		company_id: number;
		/** Employee IDs */
		employee_id: Array<number>;
		/** An ISO 8601 date string */
		date_start: string;
		/** An ISO 8601 date string */
		date_end: string;
	};
	'timeOff.list': {
		/** Company ID */
		company_id: number;
		/** Location ID */
		location_id?: number;
		/** User ID */
		user_id?: number;
		/** Status */
		status?: number;
		/** Category */
		category?: 'paid' | 'unpaid' | 'paid_sick';
		/** Return time offs that end after a specified date. */
		to_date_gte?: string;
		/** Sort by column */
		sort_by?: 'created' | 'from_date';
		/** Sort by direction (asc, desc) */
		sort_dir?: 'asc' | 'desc';
		/** Cursor for the next or previous page of results. */
		cursor?: string;
		/** The number of results desired per page. */
		limit?: number;
	};
	'timeOff.update': {
		/** Time Off ID */
		time_off_id: number;
		user_id?: number;
		from_date?: string;
		to_date?: string;
		partial?: boolean;
		partial_from?: string | null;
		partial_to?: string | null;
		comments?: string;
		status?: number;
		status_action_message?: string;
		category?: string;
		hours?: Array<{
			date: string;
			num_hours: number;
		}>;
	};
	'timeOffSettings.get': {
		/** Company ID */
		company_id: number;
	};
	'timeOffSettings.update': {
		/** Company ID */
		company_id: number;
		paid_time_off?: boolean;
		sick_time_off?: boolean;
		time_off_request_comment?: boolean;
		time_off_request_notice?: number;
	};
	'timePunches.create': {
		/** The company id */
		company_id: number;
		/** Location ID. */
		location_id: number;
		/** Department ID. Defaults to 0 if not defined. Required if location has departments setup. */
		department_id?: number;
		/** The 7shifts ID of the user who is clocking in. */
		user_id: number;
		/** The ID of the role that the user is clocking in to work for. Defaults to 0 if not defined. */
		role_id?: number;
		/** The start date and time when the user clocked in. Formatted as ISO8601 datetime in UTC timezone. */
		clocked_in: string;
		/** The start date and time when the user clocked out. Formatted as ISO8601 datetime in UTC timezone. */
		clocked_out?: string;
		/** Additional notes for a shift. */
		notes?: string;
		/** Tips declared for the shift in cents */
		tips?: number | null;
		breaks?: Array<{
			/** Specifies whether the break is paid or unpaid. Default true when no existing setting is found. */
			paid: boolean;
			/** The start date and time of the break. Formatted as ISO8601 datetime in UTC timezone. */
			in: string;
			/** The end date and time of the break. Formatted as ISO8601 datetime in UTC timezone. */
			out?: string;
			/** The custom break id belonging to the break if the break is a custom break. */
			custom_break_id?: number | null;
		}>;
	};
	'timePunches.delete': {
		/** Company ID */
		company_id: number;
		/** Time punch ID */
		time_punch_id: number;
	};
	'timePunches.get': {
		/** Company ID */
		company_id: number;
		/** Time punch ID */
		time_punch_id: number;
	};
	'timePunches.list': {
		/** Company ID */
		company_id: number;
		/** Location ID */
		location_id?: number;
		/** Department ID */
		department_id?: number;
		/** Role ID */
		role_id?: number;
		/** User ID */
		user_id?: number;
		/** Returns time punches that have been approved. Default null, returns both approved and unapproved punches. If true returns only approved punches. If false returns only unapproved punches. */
		approved?: boolean | null;
		/** The limit of results that will be returned. */
		limit?: number;
		/** Return time punches that have been modified after the specified date time. UTC in ISO8601 Format */
		modified_since?: string;
		/** Return time punches with clocked in before or on the specified date. UTC in ISO8601 format */
		'clocked_in[lte]'?: string;
		/** Return time punches with clocked in after or on the specified date. UTC in ISO8601 format */
		'clocked_in[gte]'?: string;
		/** Return time punches with clocked out before or on the specified date. UTC in ISO8601 format */
		'clocked_out[lte]'?: string;
		/** Return time punches with clocked out after or on the specified date. UTC in ISO8601 format */
		'clocked_out[gte]'?: string;
		/** Deprecated, see 'deleted' */
		include_deleted?: boolean;
		/** Returns punches filtered by deleted status. Default false, returns undeleted punches. If true returns only deleted punches. if value is null then returns both deleted and undeleted punches. */
		deleted?: boolean | null;
		/** If true, convert any date ranges to consider the local timezone of the punches. If false, date ranges will be in UTC */
		localize_search_time?: boolean;
		/** A comma separated list of flags to filter time punches by. */
		flags?: Array<'late' | 'auto_clocked_out' | 'missed_break'> | null;
		/** A comma-separated list of employee approval statuses to filter time punches by. */
		employee_approval_statuses?: Array<
			'pending' | 'approved' | 'disputed'
		> | null;
		/** Cursor for the next or previous page of results. */
		cursor?: string;
		/** The name of the field and direction you want the results ordered by. */
		sort_by?: string;
		/** Return time punches with business date (based on clocked in date) after or on the specified date. UTC in ISO8601 format. If used, it will take priority over all other clocked in/out date filters. */
		business_date_start?: string;
		/** Return time punches with business date (based on clocked in date) before or on the specified date. UTC in ISO8601 format. If used, it will take priority over all other clocked in/out date filters. */
		business_date_end?: string;
	};
	'timePunches.update': {
		/** Company id */
		company_id: number;
		/** Time punch id */
		time_punch_id: number;
		/** Department ID */
		department_id?: number;
		/** The ID of the role that the user is clocking in to work for. */
		role_id?: number;
		/** The start date and time when the user clocked in. Formatted as ISO8601 datetime in UTC timezone. */
		clocked_in?: string;
		/** The start date and time when the user clocked out. Formatted as ISO8601 datetime in UTC timezone. */
		clocked_out?: string;
		/** Additional notes for a shift. */
		notes?: string;
		/** Tips declared for the shift in cents */
		tips?: number | null;
		/** List of breaks during a shift. Breaks must always be included in a correct state in update requests. The absence of an existing break in the payload implies that it should be deleted. */
		breaks?: Array<{
			/** The break id belonging to the break if it previously existed before the update. */
			id?: number;
			/** Specifies whether the break is paid or unpaid. Default true when no existing setting is found. */
			paid: boolean;
			/** The start date and time of the break. Formatted as ISO8601 datetime in UTC timezone. */
			in: string;
			/** The end date and time of the break. Formatted as ISO8601 datetime in UTC timezone. */
			out?: string;
			/** The custom break id belonging to the break if the break is a custom break. */
			custom_break_id?: number | null;
		}>;
	};
	'tipPoolEntries.get': {
		/** The company ID for the target tip pool settings */
		company_id: number;
		/** The tip pool settings uuid */
		tip_pool_settings_uuid: string;
		/** The start date of the manual entry query range */
		start_date: string;
		/** The end date of the manual entry query range */
		end_date: string;
	};
	'tipPoolEntries.update': {
		/** The company ID for the target tip pool settings */
		company_id: number;
		/** The tip pool settings uuid */
		tip_pool_settings_uuid: string;
		object?: 'manual_tip_pooling';
		data: Array<{
			/** Manual Entry UUID */
			uuid?: string | null;
			/** UUID for the associated Tip Pool */
			tip_pool_settings_uuid: string;
			/** UUID for the associated Day Part (if any) */
			day_part_uuid?: string | null;
			/** The date of the manually entered tips */
			entry_date: string;
			/** The tip amount for the given manual entry */
			tip_amount: number;
			/** When this manual entry record was created */
			created?: string;
			/** When this manual entry record was last modified */
			modified?: string;
		}>;
	};
	'tipPools.getDetails': {
		/** Company ID */
		company_id: number;
		/** Location ID */
		location_id: number;
		/** The tip pool UUID, when omitted the report will return all tip pools */
		tip_pool_uuid?: string;
		/** Daypart UUID, when omitted the report will return all dayparts */
		day_part_uuid?: string;
		/** The start date in YYYY-MM-DD format */
		start_date: string;
		/** The end date in YYYY-MM-DD format */
		end_date: string;
		/** If true, the report will run even if there are unapproved or unclosed time punches */
		skip_validation?: boolean;
	};
	'tipPools.getSummary': {
		/** Company ID */
		company_id: number;
		/** Location ID */
		location_id: number;
		/** The tip pool UUID, when omitted the report will return all tip pools */
		tip_pool_uuid?: string;
		/** Daypart UUID, when omitted the report will return all dayparts */
		day_part_uuid?: string;
		/** The start date in YYYY-MM-DD format */
		start_date: string;
		/** The end date in YYYY-MM-DD format */
		end_date: string;
	};
	'tipPools.listSettings': {
		/** Company ID */
		company_id: number;
	};
	'userContacts.get': {
		/** Company ID */
		company_id: number;
		/** User ID. Accepted values are 7shifts user id or punch id. Use prefix punch: for punch id */
		identifier: string;
	};
	'userContacts.list': {
		/** Company ID */
		company_id: number;
		/** When set to "false", this parameter will remove Admins from the response if they have their "appear as employee" setting turned off */
		include_hidden_admins?: boolean;
		/** Filter by partial or full employee name */
		name?: string;
		/** Cursor for the next or previous page of results. */
		cursor?: string;
		/** The number of results desired per page. */
		limit?: number;
	};
	'users.create': {
		/** Company ID */
		company_id: number;
		/** The user's first name */
		first_name: string;
		/** The user's last name */
		last_name: string;
		/** An optional alternate first name */
		preferred_first_name?: string | null;
		/** An optional alternate last name */
		preferred_last_name?: string | null;
		/** An array of location IDs this user will be assigned to */
		location_ids: Array<number>;
		/** An array of department IDs this user will be assigned to. Department ID is required if this user's location has at least one department */
		department_ids: Array<number> | null;
		/** An array of role IDs this user will be assigned to. */
		role_ids?: Array<number> | null;
		/** the user's email */
		email?: string;
		/** The user's mobile phone number. Format with no spaces and include area code */
		mobile_number?: string | null;
		/** The user's home phone number. Format with no spaces and include area code */
		home_number?: string | null;
		/** The user's address */
		address?: string | null;
		/** The user's postal code or zip code */
		postal_zip?: string | null;
		/** The user's city */
		city?: string | null;
		/** The user's province or state */
		prov_state?: string | null;
		/** If true Invite the user to 7shifts */
		invite_user?: boolean | null;
		/** Notes associated with this user */
		notes?: string | null;
		/** The hire date of this user. Format YYYY-MM-DD */
		hire_date?: string | null;
		/** The type of this user */
		type: 'employee' | 'asst_manager' | 'manager' | 'employer';
		/** Either an employee ID or an ID assigned by your payroll provider that is used in your payroll export */
		employee_id?: string | null;
		/** The punch ID they punch in/out with. If no value is provided a new one will be created */
		punch_id?: number | null;
		/** The user's birthdate. Format YYYY-MM-DD */
		birth_date?: string | null;
		/** The user's preferred language. Default value is en */
		language?: 'en' | 'es' | 'fr';
		/** User should appear in the system as an employee. Applies to admin users only */
		appear_as_employee?: boolean | null;
		/** Subscribe this user to updates from 7shifts. This includes announcing new features for 7shifts */
		subscribe_to_updates?: boolean | null;
		/** The maximum weekly hours this user is set to work */
		max_weekly_hours?: number | null;
		skill_level?: 1 | 2 | 3 | null;
		wage_cents?: number | null;
		/** The wage type */
		wage_type?: 'hourly' | 'weekly_salary' | null;
		/** An array of Wages that will be set to the assigned User's roles */
		wages?: Array<{
			role_id?: number;
			wage_cents?: number;
			effective_date?: string | null;
		}> | null;
		/** Id of a permissions template the user will be assigned to and granted permissions from. */
		permissions_template_id?: number | null;
	};
	'users.createMany': {
		/** Company ID */
		company_id: number;
		users: Array<{
			/** The user's first name */
			first_name: string;
			/** The user's last name */
			last_name: string;
			/** An optional alternate first name */
			preferred_first_name?: string | null;
			/** An optional alternate last name */
			preferred_last_name?: string | null;
			/** An array of location IDs this user will be assigned to */
			location_ids: Array<number>;
			/** An array of department IDs this user will be assigned to. Department ID is required if this user's location has at least one department */
			department_ids: Array<number> | null;
			/** An array of role IDs this user will be assigned to. */
			role_ids?: Array<number> | null;
			/** the user's email */
			email?: string;
			/** The user's mobile phone number. Format with no spaces and include area code */
			mobile_number?: string | null;
			/** The user's home phone number. Format with no spaces and include area code */
			home_number?: string | null;
			/** The user's address */
			address?: string | null;
			/** The user's postal code or zip code */
			postal_zip?: string | null;
			/** The user's city */
			city?: string | null;
			/** The user's province or state */
			prov_state?: string | null;
			/** If true Invite the user to 7shifts */
			invite_user?: boolean | null;
			/** Notes associated with this user */
			notes?: string | null;
			/** The hire date of this user. Format YYYY-MM-DD */
			hire_date?: string | null;
			/** The type of this user */
			type: 'employee' | 'asst_manager' | 'manager' | 'employer';
			/** Either an employee ID or an ID assigned by your payroll provider that is used in your payroll export */
			employee_id?: string | null;
			/** The punch ID they punch in/out with. If no value is provided a new one will be created */
			punch_id?: number | null;
			/** The user's birthdate. Format YYYY-MM-DD */
			birth_date?: string | null;
			/** The user's preferred language. Default value is en */
			language?: 'en' | 'es' | 'fr';
			/** User should appear in the system as an employee. Applies to admin users only */
			appear_as_employee?: boolean | null;
			/** Subscribe this user to updates from 7shifts. This includes announcing new features for 7shifts */
			subscribe_to_updates?: boolean | null;
			/** The maximum weekly hours this user is set to work */
			max_weekly_hours?: number | null;
			skill_level?: 1 | 2 | 3 | null;
			wage_cents?: number | null;
			/** The wage type */
			wage_type?: 'hourly' | 'weekly_salary' | null;
			/** An array of Wages that will be set to the assigned User's roles */
			wages?: Array<{
				role_id?: number;
				wage_cents?: number;
				effective_date?: string | null;
			}> | null;
			/** Id of a permissions template the user will be assigned to and granted permissions from. */
			permissions_template_id?: number | null;
		}>;
	};
	'users.deactivate': {
		/** Company ID */
		company_id: number;
		/** User ID */
		identifier: number;
		/** Enum value. See inactive_reasons endpoint for list of values. */
		inactive_reason: string | null;
		/** Comments related to this user deletion. */
		inactive_comments?: string | null;
		would_rehire?: boolean | null;
	};
	'users.get': {
		/** Company ID */
		company_id: number;
		/** User ID. Accepted values are 7shifts user id or punch id. Use prefix punch: for punch id */
		identifier: string;
		/** include inactive users */
		include_inactive?: boolean;
	};
	'users.list': {
		/** Company ID */
		company_id: number;
		/** Return users that have been modified since the specified date. Format YYYY-MM-DD */
		modified_since?: string;
		/** Location ID (cannot be used in conjunction with Department ID and Role ID) */
		location_id?: number;
		/** Department ID (cannot be used in conjunction with Location ID and Role ID) */
		department_id?: number;
		/** Role ID (cannot be used in conjunction with Location ID and Department ID) */
		role_id?: number;
		/** The user status */
		status?: 'active' | 'inactive';
		/** Filter by partial or full employee name */
		name?: string;
		/** Sort the paginated result by the given field and direction. */
		sort_by?: string;
		/** Cursor for the next or previous page of results. */
		cursor?: string;
		/** The number of results desired per page. */
		limit?: number;
	};
	'users.listAuthorizedLocations': {
		/** Company ID */
		company_id: number;
		/** User ID */
		user_id: number;
	};
	'users.update': {
		/** Company ID */
		company_id: number;
		/** User ID */
		identifier: number;
		/** The user's first name */
		first_name?: string;
		/** The user's last name */
		last_name?: string;
		/** An optional alternate first name */
		preferred_first_name?: string | null;
		/** An optional alternate last name */
		preferred_last_name?: string | null;
		/** the user's email */
		email?: string;
		/** The user's mobile phone number. Format with no spaces and include area code */
		mobile_number?: string | null;
		/** The user's home phone number. Format with no spaces and include area code */
		home_number?: string | null;
		/** The user's address */
		address?: string | null;
		/** The user's postal code or zip code */
		postal_zip?: string | null;
		/** The user's city */
		city?: string | null;
		/** The user's province or state */
		prov_state?: string | null;
		/** Notes associated with this user */
		notes?: string | null;
		/** The hire date of this user. Format YYYY-MM-DD */
		hire_date?: string | null;
		/** The type of this user */
		type?: 'employee' | 'asst_manager' | 'manager';
		/** Either an employee ID or an ID assigned by your payroll provider that is used in your payroll export */
		employee_id?: string | null;
		/** The punch ID they punch in/out with. */
		punch_id?: string | null;
		/** The user's birthdate. Format YYYY-MM-DD */
		birth_date?: string | null;
		/** The user's preferred language. Default value is en */
		language?: 'en' | 'es' | 'fr';
		/** User should appear in the system as an employee. Applies to admin users only */
		appear_as_employee?: boolean;
		/** Subscribe this user to updates from 7shifts. This includes announcing new features for 7shifts */
		subscribe_to_updates?: boolean;
		/** The maximum weekly hours this user is set to work */
		max_weekly_hours?: number | null;
		/** User status. If false the user is unable to login */
		active?: boolean;
		/** The user's pronouns */
		pronouns?: string | null;
		/** Permission Template ID the user is assigned to */
		permissions_template_id?: number | null;
		skill_level?: 1 | 2 | 3 | null;
		/** If true, an invite will be sent to the user */
		invite?: boolean;
		/** Whether the user is paid hourly or weekly */
		wage_type?: 'hourly' | 'weekly_salary';
		/** This setting enables or disables the modal that appears when copying a schedule */
		show_copy_previous_dialog?: boolean;
		/** If the user should receive mobile push notifications. Must have the 7shifts mobile app installed and logged in. */
		push?: boolean;
		/** If the user should receive SMS notifications */
		sms_notifications?: boolean;
	};
	'wages.create': {
		/** Company ID */
		company_id: number;
		/** User ID */
		user_id: number;
		/** A date with YYYY-MM-DD format */
		effective_date: string;
		/** Role ID */
		role_id?: number;
		/** The wage type */
		wage_type: 'hourly' | 'weekly_salary' | 'annual_salary';
		/** The wage value. In cents */
		wage_cents: number;
		/** Days of the week when the wage is applicable (optional, defaults to all days). Days keyed by full name (Sunday-Saturday). */
		enabled_days?: Record<string, boolean> | null;
		/** Salary allocation breakdown by location. Only applicable for salary wage types. All amount_tenths values must sum to 1000. */
		allocations?: Array<{
			/** Location ID */
			location_id: number;
			/** Allocation amount in tenths of a percent (1–1000). All entries must sum to 1000. */
			amount_tenths: number;
		}> | null;
	};
	'wages.list': {
		/** Company ID */
		company_id: number;
		/** User ID */
		user_id: number;
	};
	'webhooks.create': {
		/** Company ID */
		company_id: number;
		/** Webhook URL */
		url: string;
		/** Webhook Method */
		method: 'post';
		/** Event */
		event:
			| 'schedule.published'
			| 'time_punch.created'
			| 'time_punch.edited'
			| 'time_punch.deleted'
			| 'payroll_period.closed'
			| 'user.created'
			| 'user.modified'
			| 'user.reactivated'
			| 'user.deactivated'
			| 'department.created'
			| 'department.modified'
			| 'department.deleted'
			| 'location.created'
			| 'location.modified'
			| 'location.deleted'
			| 'role.created'
			| 'role.modified'
			| 'role.deleted';
	};
	'webhooks.delete': {
		/** Company ID */
		company_id: number;
		/** Webhook ID */
		webhook_id: number;
	};
	'webhooks.list': {
		/** Company ID */
		company_id: number;
		/** Return webhooks that have been modified since the specified date. Format YYYY-MM-DD */
		modified_since?: string;
		/** Cursor for the next or previous page of results. */
		cursor?: string;
		/** The number of results desired per page. */
		limit?: number;
	};
	'webhooks.sendTest': {
		/** Company ID */
		company_id: number;
		/** topic for the sample payload */
		topic: string;
		/** Webhook ID */
		webhook_id?: number;
	};
	'webhooks.update': {
		/** Company ID */
		company_id: number;
		/** Webhook ID */
		webhook_id: number;
		/** Webhook URL */
		url: string;
	};
};

type SevenshiftsDocumentedOutputs = {
	'assignments.list': {
		object?: string | null;
		data?: {
			locations?: Array<{
				/** Location ID */
				id?: number | null;
				/** Location name */
				name?: string | null;
			}> | null;
			departments?: Array<{
				/** Department ID */
				id?: number | null;
				/** Company ID */
				company_id?: number | null;
				/** Location ID */
				location_id?: number | null;
				/** Department name */
				name?: string | null;
				/** If the Department should appear on schedules */
				appear_on_schedule?: boolean | null;
			}> | null;
			roles?: Array<{
				id?: number | null;
				company_id?: number | null;
				location_id?: number | null;
				department_id?: number | null;
				name?: string | null;
				is_primary?: boolean | null;
				skill_level?: number | null;
				sort?: number | null;
			}> | null;
		} | null;
	};
	'availabilities.create': {
		object?: string | null;
		data?: {
			/** Availability ID */
			id?: number | null;
			/** Indicates the status of the availability */
			status?: number | null;
		} | null;
	};
	'availabilities.delete': {
		/** Sevenshifts accepted the call; it answered with no body. */
		success: true;
	};
	'availabilities.get': {
		data?: {
			/** Availability ID */
			id?: number | null;
			/** User ID */
			user_id?: number | null;
			/** Company ID */
			company_id?: number | null;
			/** Week date of the availability */
			week?: string | null;
			/** Week to date of the availability */
			week_to?: string | null;
			/** If true, availability is repeating */
			repeat?: boolean | null;
			/** Indicates the status of the availability */
			status?: number | null;
			/** The user ID of the user that approved/declined the availability */
			status_action_user_id?: number | null;
			/** The message when the availability was approved/declined */
			status_action_message?: string | null;
			/** The availability status for the day */
			mon?: number | null;
			/** The start time of the availability for the day */
			mon_from?: string | null;
			/** The end time of the availability for the day */
			mon_to?: string | null;
			/** Comments included in the days availability */
			mon_comments?: string | null;
			/** The reason ID for the day */
			mon_reason?: string | null;
			/** The availability status for the day */
			tue?: number | null;
			/** The start time of the availability for the day */
			tue_from?: string | null;
			/** The end time of the availability for the day */
			tue_to?: string | null;
			/** Comments included in the days availability */
			tue_comments?: string | null;
			/** The reason ID for the day */
			tue_reason?: string | null;
			/** The availability status for the day */
			wed?: number | null;
			/** The start time of the availability for the day */
			wed_from?: string | null;
			/** The end time of the availability for the day */
			wed_to?: string | null;
			/** Comments included in the days availability */
			wed_comments?: string | null;
			/** The reason ID for the day */
			wed_reason?: string | null;
			/** The availability status for the day */
			thu?: number | null;
			/** The start time of the availability for the day */
			thu_from?: string | null;
			/** The end time of the availability for the day */
			thu_to?: string | null;
			/** Comments included in the days availability */
			thu_comments?: string | null;
			/** The reason ID for the day */
			thu_reason?: string | null;
			/** The availability status for the day */
			fri?: number | null;
			/** The start time of the availability for the day */
			fri_from?: string | null;
			/** The end time of the availability for the day */
			fri_to?: string | null;
			/** Comments included in the days availability */
			fri_comments?: string | null;
			/** The reason ID for the day */
			fri_reason?: string | null;
			/** The availability status for the day */
			sat?: number | null;
			/** The start time of the availability for the day */
			sat_from?: string | null;
			/** The end time of the availability for the day */
			sat_to?: string | null;
			/** Comments included in the days availability */
			sat_comments?: string | null;
			/** The reason ID for the day */
			sat_reason?: string | null;
			/** The availability status for the day */
			sun?: number | null;
			/** The start time of the availability for the day */
			sun_from?: string | null;
			/** The end time of the availability for the day */
			sun_to?: string | null;
			/** Comments included in the days availability */
			sun_comments?: string | null;
			/** The reason ID for the day */
			sun_reason?: string | null;
			/** The created date of the shift in UTC */
			created?: string | null;
			/** The last modified date of the shift in UTC */
			modified?: string | null;
			old_approved_data?: {
				/** Availability ID */
				id?: number | null;
				/** User ID */
				user_id?: number | null;
				/** Company ID */
				company_id?: number | null;
				/** Week date of the availability */
				week?: string | null;
				/** Week to date of the availability */
				week_to?: string | null;
				/** If true, availability is repeating */
				repeat?: boolean | null;
				/** Indicates the status of the availability */
				status?: number | null;
				/** The availability status for the day */
				mon?: number | null;
				/** The start time of the availability for the day */
				mon_from?: string | null;
				/** The end time of the availability for the day */
				mon_to?: string | null;
				/** Comments included in the days availability */
				mon_comments?: string | null;
				/** The reason ID for the day */
				mon_reason?: string | null;
				/** The availability status for the day */
				tue?: number | null;
				/** The start time of the availability for the day */
				tue_from?: string | null;
				/** The end time of the availability for the day */
				tue_to?: string | null;
				/** Comments included in the days availability */
				tue_comments?: string | null;
				/** The reason ID for the day */
				tue_reason?: string | null;
				/** The availability status for the day */
				wed?: number | null;
				/** The start time of the availability for the day */
				wed_from?: string | null;
				/** The end time of the availability for the day */
				wed_to?: string | null;
				/** Comments included in the days availability */
				wed_comments?: string | null;
				/** The reason ID for the day */
				wed_reason?: string | null;
				/** The availability status for the day */
				thu?: number | null;
				/** The start time of the availability for the day */
				thu_from?: string | null;
				/** The end time of the availability for the day */
				thu_to?: string | null;
				/** Comments included in the days availability */
				thu_comments?: string | null;
				/** The reason ID for the day */
				thu_reason?: string | null;
				/** The availability status for the day */
				fri?: number | null;
				/** The start time of the availability for the day */
				fri_from?: string | null;
				/** The end time of the availability for the day */
				fri_to?: string | null;
				/** Comments included in the days availability */
				fri_comments?: string | null;
				/** The reason ID for the day */
				fri_reason?: string | null;
				/** The availability status for the day */
				sat?: number | null;
				/** The start time of the availability for the day */
				sat_from?: string | null;
				/** The end time of the availability for the day */
				sat_to?: string | null;
				/** Comments included in the days availability */
				sat_comments?: string | null;
				/** The reason ID for the day */
				sat_reason?: string | null;
				/** The availability status for the day */
				sun?: number | null;
				/** The start time of the availability for the day */
				sun_from?: string | null;
				/** The end time of the availability for the day */
				sun_to?: string | null;
				/** Comments included in the days availability */
				sun_comments?: string | null;
				/** The reason ID for the day */
				sun_reason?: string | null;
				/** The created date of the shift in UTC */
				created?: string | null;
			} | null;
		} | null;
	};
	'availabilities.list': {
		object?: string | null;
		data?: Array<{
			/** Availability ID */
			id?: number | null;
			/** User ID */
			user_id?: number | null;
			/** Company ID */
			company_id?: number | null;
			/** Week date of the availability */
			week?: string | null;
			/** Week to date of the availability */
			week_to?: string | null;
			/** If true, availability is repeating */
			repeat?: boolean | null;
			/** Indicates the status of the availability */
			status?: number | null;
			/** The user ID of the user that approved/declined the availability */
			status_action_user_id?: number | null;
			/** The message when the availability was approved/declined */
			status_action_message?: string | null;
			/** The availability status for the day */
			mon?: number | null;
			/** The start time of the availability for the day */
			mon_from?: string | null;
			/** The end time of the availability for the day */
			mon_to?: string | null;
			/** Comments included in the days availability */
			mon_comments?: string | null;
			/** The reason ID for the day */
			mon_reason?: string | null;
			/** The availability status for the day */
			tue?: number | null;
			/** The start time of the availability for the day */
			tue_from?: string | null;
			/** The end time of the availability for the day */
			tue_to?: string | null;
			/** Comments included in the days availability */
			tue_comments?: string | null;
			/** The reason ID for the day */
			tue_reason?: string | null;
			/** The availability status for the day */
			wed?: number | null;
			/** The start time of the availability for the day */
			wed_from?: string | null;
			/** The end time of the availability for the day */
			wed_to?: string | null;
			/** Comments included in the days availability */
			wed_comments?: string | null;
			/** The reason ID for the day */
			wed_reason?: string | null;
			/** The availability status for the day */
			thu?: number | null;
			/** The start time of the availability for the day */
			thu_from?: string | null;
			/** The end time of the availability for the day */
			thu_to?: string | null;
			/** Comments included in the days availability */
			thu_comments?: string | null;
			/** The reason ID for the day */
			thu_reason?: string | null;
			/** The availability status for the day */
			fri?: number | null;
			/** The start time of the availability for the day */
			fri_from?: string | null;
			/** The end time of the availability for the day */
			fri_to?: string | null;
			/** Comments included in the days availability */
			fri_comments?: string | null;
			/** The reason ID for the day */
			fri_reason?: string | null;
			/** The availability status for the day */
			sat?: number | null;
			/** The start time of the availability for the day */
			sat_from?: string | null;
			/** The end time of the availability for the day */
			sat_to?: string | null;
			/** Comments included in the days availability */
			sat_comments?: string | null;
			/** The reason ID for the day */
			sat_reason?: string | null;
			/** The availability status for the day */
			sun?: number | null;
			/** The start time of the availability for the day */
			sun_from?: string | null;
			/** The end time of the availability for the day */
			sun_to?: string | null;
			/** Comments included in the days availability */
			sun_comments?: string | null;
			/** The reason ID for the day */
			sun_reason?: string | null;
			/** The created date of the shift in UTC */
			created?: string | null;
			/** The last modified date of the shift in UTC */
			modified?: string | null;
			old_approved_data?: {
				/** Availability ID */
				id?: number | null;
				/** User ID */
				user_id?: number | null;
				/** Company ID */
				company_id?: number | null;
				/** Week date of the availability */
				week?: string | null;
				/** Week to date of the availability */
				week_to?: string | null;
				/** If true, availability is repeating */
				repeat?: boolean | null;
				/** Indicates the status of the availability */
				status?: number | null;
				/** The availability status for the day */
				mon?: number | null;
				/** The start time of the availability for the day */
				mon_from?: string | null;
				/** The end time of the availability for the day */
				mon_to?: string | null;
				/** Comments included in the days availability */
				mon_comments?: string | null;
				/** The reason ID for the day */
				mon_reason?: string | null;
				/** The availability status for the day */
				tue?: number | null;
				/** The start time of the availability for the day */
				tue_from?: string | null;
				/** The end time of the availability for the day */
				tue_to?: string | null;
				/** Comments included in the days availability */
				tue_comments?: string | null;
				/** The reason ID for the day */
				tue_reason?: string | null;
				/** The availability status for the day */
				wed?: number | null;
				/** The start time of the availability for the day */
				wed_from?: string | null;
				/** The end time of the availability for the day */
				wed_to?: string | null;
				/** Comments included in the days availability */
				wed_comments?: string | null;
				/** The reason ID for the day */
				wed_reason?: string | null;
				/** The availability status for the day */
				thu?: number | null;
				/** The start time of the availability for the day */
				thu_from?: string | null;
				/** The end time of the availability for the day */
				thu_to?: string | null;
				/** Comments included in the days availability */
				thu_comments?: string | null;
				/** The reason ID for the day */
				thu_reason?: string | null;
				/** The availability status for the day */
				fri?: number | null;
				/** The start time of the availability for the day */
				fri_from?: string | null;
				/** The end time of the availability for the day */
				fri_to?: string | null;
				/** Comments included in the days availability */
				fri_comments?: string | null;
				/** The reason ID for the day */
				fri_reason?: string | null;
				/** The availability status for the day */
				sat?: number | null;
				/** The start time of the availability for the day */
				sat_from?: string | null;
				/** The end time of the availability for the day */
				sat_to?: string | null;
				/** Comments included in the days availability */
				sat_comments?: string | null;
				/** The reason ID for the day */
				sat_reason?: string | null;
				/** The availability status for the day */
				sun?: number | null;
				/** The start time of the availability for the day */
				sun_from?: string | null;
				/** The end time of the availability for the day */
				sun_to?: string | null;
				/** Comments included in the days availability */
				sun_comments?: string | null;
				/** The reason ID for the day */
				sun_reason?: string | null;
				/** The created date of the shift in UTC */
				created?: string | null;
			} | null;
		}> | null;
		meta?: {
			cursor?: {
				/** The current cursor. */
				current?: string | null;
				/** A cursor for navigating to the previous page. */
				prev?: string | null;
				/** A cursor for navigating to the next page. */
				next?: string | null;
				/** The total items in the current cursor. */
				count?: number | null;
			} | null;
		} | null;
	};
	'availabilities.update': {
		object?: string | null;
		data?: {
			/** Availability ID */
			id?: number | null;
			/** Indicates the status of the availability */
			status?: number | null;
		} | null;
	};
	'availabilityReasons.create': {
		object?: string | null;
		data?: {
			id?: number | null;
			company_id?: number | null;
			reason?: string | null;
			comments_required?: boolean | null;
			sort?: number | null;
			/** The date and time are formatted as ISO8601 in the UTC timezone. */
			created?: string | null;
			/** The date and time are formatted as ISO8601 in the UTC timezone. */
			modified?: string | null;
		} | null;
	};
	'availabilityReasons.delete': {
		/** Sevenshifts accepted the call; it answered with no body. */
		success: true;
	};
	'availabilityReasons.list': {
		object?: string | null;
		data?: Array<{
			id?: number | null;
			company_id?: number | null;
			reason?: string | null;
			comments_required?: boolean | null;
			sort?: number | null;
			/** The date and time are formatted as ISO8601 in the UTC timezone. */
			created?: string | null;
			/** The date and time are formatted as ISO8601 in the UTC timezone. */
			modified?: string | null;
		}> | null;
		meta?: {
			cursor?: {
				/** The current cursor. */
				current?: string | null;
				/** A cursor for navigating to the previous page. */
				prev?: string | null;
				/** A cursor for navigating to the next page. */
				next?: string | null;
				/** The total items in the current cursor. */
				count?: number | null;
			} | null;
		} | null;
	};
	'availabilityReasons.update': {
		object?: string | null;
		data?: {
			id?: number | null;
			company_id?: number | null;
			reason?: string | null;
			comments_required?: boolean | null;
			sort?: number | null;
			/** The date and time are formatted as ISO8601 in the UTC timezone. */
			created?: string | null;
			/** The date and time are formatted as ISO8601 in the UTC timezone. */
			modified?: string | null;
		} | null;
	};
	'companies.get': {
		id?: number | null;
		name?: string | null;
		country?: string | null;
		photo?: string | null;
		plan_id?: string | null;
		created?: string | null;
		modified?: string | null;
		expires?: string | null;
		days_to_expire?: number | null;
		converted?: string | null;
		pos?: string | null;
		status?: string | null;
		start_week_on?: number | null;
		meta?: {
			signup_utm_source?: string | null;
			utm_source?: string | null;
			signup_content_source?: string | null;
			buy_now?: boolean | null;
			trial_checklist_stored_locally?: boolean | null;
			employee_count_range?: string | null;
			/** Company API key */
			api_key?: string | null;
		} | null;
	};
	'companies.getLaborSettings': {
		object?: string | null;
		data?: {
			/** The company_id */
			company_id?: number | null;
			/** Number of consecutive days threshold an employee works before overtime */
			consecutive_days_threshold?: number | null;
			/** The overtime pay multiplier */
			consecutive_days_multiplier?: number | null;
			/** When true, the regular rate of pay considers the number of hours worked at different pay rates while calculating overtime */
			regular_rate_of_pay_enabled?: boolean | null;
			/** When true, exception costs are displayed in reports */
			exception_cost_enabled?: boolean | null;
			/** The overtime_by_location_enabled */
			overtime_by_location_enabled?: boolean | null;
			/** When true, use break conditions to alter labor costs and hour */
			auto_break_enabled?: boolean | null;
			/** The auto_break_hours */
			auto_break_hours?: number | null;
			/** The auto_break_minutes */
			auto_break_minutes?: number | null;
			/** The auto_break_hours_2 */
			auto_break_hours_2?: number | null;
			/** The auto_break_minutes_2 */
			auto_break_minutes_2?: number | null;
			/** The overtime_enabled */
			overtime_enabled?: boolean | null;
			/** The daily_overtime_threshold */
			daily_overtime_threshold?: number | null;
			/** The daily_overtime_multiplier */
			daily_overtime_multiplier?: number | null;
			/** The premium_overtime_threshold */
			premium_overtime_threshold?: number | null;
			/** The premium_overtime_multiplier */
			premium_overtime_multiplier?: number | null;
			/** The weekly_overtime_threshold */
			weekly_overtime_threshold?: number | null;
			/** The weekly_overtime_multiplier */
			weekly_overtime_multiplier?: number | null;
			/** The ot_alerts_enabled */
			ot_alerts_enabled?: boolean | null;
			/** The ot_alerts_buffer_minutes */
			ot_alerts_buffer_minutes?: number | null;
			/** The split_hours_on_holidays */
			split_hours_on_holidays?: boolean | null;
			/** When true, allows employees to have a separate wage for */
			wage_based_roles_enabled?: boolean | null;
			/** When true, calculates the tip credit owed to employees when their wage for tipped roles is below the jurisdiction minimum wage */
			tipped_minimum_wage_enabled?: boolean | null;
			/** The jurisdiction */
			jurisdiction?: string | null;
			/** The is_custom */
			is_custom?: boolean | null;
			/** When true, minimum wage will be used when calculating overtime pay */
			use_jurisdiction_minimum_wage_for_ot?: boolean | null;
			/** When true, custom_min_wages returns a list of wages, otherwise custom_min_wages returns null. */
			is_custom_min_wage?: boolean | null;
			/** Returns a list of custom minimum wages when is_custom_min_wage is true. Otherwise null is returned. */
			custom_min_wages?: Array<{
				/** Custom Minimum Wage ID */
				id?: number | null;
				/** Company Id */
				company_id?: number | null;
				/** Location Id */
				location_id?: number | null;
				/** The custom minimum wage in cents */
				wage_cents?: number | null;
				/** The effective date of the wage */
				effective_date?: string | null;
				/** If true the custom wage will be deleted when editing labor settings. */
				is_deleted?: boolean | null;
			}> | null;
		} | null;
	};
	'companies.list': {
		data?: Array<{
			id?: number | null;
			name?: string | null;
			country?: string | null;
			photo?: string | null;
			plan_id?: string | null;
			created?: string | null;
			modified?: string | null;
			expires?: string | null;
			days_to_expire?: number | null;
			converted?: string | null;
			pos?: string | null;
			status?: string | null;
			start_week_on?: number | null;
			meta?: {
				signup_utm_source?: string | null;
				utm_source?: string | null;
				signup_content_source?: string | null;
				buy_now?: boolean | null;
				trial_checklist_stored_locally?: boolean | null;
				employee_count_range?: string | null;
				/** Company API key */
				api_key?: string | null;
			} | null;
		}> | null;
		object?: string | null;
	};
	'companies.listInactiveReasons': {
		object?: string | null;
		data?: Array<string> | null;
	};
	'companies.update': {
		id?: number | null;
		name?: string | null;
		country?: string | null;
		photo?: string | null;
		plan_id?: string | null;
		created?: string | null;
		modified?: string | null;
		expires?: string | null;
		days_to_expire?: number | null;
		converted?: string | null;
		pos?: string | null;
		status?: string | null;
		start_week_on?: number | null;
		meta?: {
			signup_utm_source?: string | null;
			utm_source?: string | null;
			signup_content_source?: string | null;
			buy_now?: boolean | null;
			trial_checklist_stored_locally?: boolean | null;
			employee_count_range?: string | null;
			/** Company API key */
			api_key?: string | null;
		} | null;
	};
	'dayParts.getSettings': {
		data?: Array<{
			uuid?: string | null;
			location_id?: number | null;
			name?: string | null;
			segments?: Array<{
				uuid?: string | null;
				day_part_uuid?: string | null;
				day_of_week?: string | null;
				start_time?: string | null;
				end_time?: string | null;
			}> | null;
			created?: string | null;
			modified?: string | null;
		}> | null;
	};
	'departmentAssignments.create': {
		object?: string | null;
		data?: {
			/** Department ID */
			department_id?: number | null;
			/** Location ID */
			location_id?: number | null;
			/** Department Name */
			name?: string | null;
			/** Display the employee on the schedule for this department */
			appear_on_schedule?: boolean | null;
		} | null;
	};
	'departmentAssignments.delete': {
		/** Sevenshifts accepted the call; it answered with no body. */
		success: true;
	};
	'departmentAssignments.list': {
		object?: string | null;
		data?: Array<{
			/** Department ID */
			department_id?: number | null;
			/** Location ID */
			location_id?: number | null;
			/** Department Name */
			name?: string | null;
			/** Display the employee on the schedule for this department */
			appear_on_schedule?: boolean | null;
		}> | null;
	};
	'departments.create': {
		object?: string | null;
		data?: {
			/** Department ID */
			id?: number | null;
			/** Company ID */
			company_id?: number | null;
			/** Location ID */
			location_id?: number | null;
			/** Department name */
			name?: string | null;
			/** If true department is set as the default for the location */
			default?: boolean | null;
			/** If true the location is deleted */
			deleted?: string | null;
			created?: string | null;
			modified?: string | null;
		} | null;
	};
	'departments.delete': {
		/** Sevenshifts accepted the call; it answered with no body. */
		success: true;
	};
	'departments.get': {
		object?: string | null;
		data?: {
			/** Department ID */
			id?: number | null;
			/** Company ID */
			company_id?: number | null;
			/** Location ID */
			location_id?: number | null;
			/** Department name */
			name?: string | null;
			/** If true department is set as the default for the location */
			default?: boolean | null;
			/** If true the location is deleted */
			deleted?: string | null;
			created?: string | null;
			modified?: string | null;
		} | null;
	};
	'departments.list': {
		object?: string | null;
		data?: Array<{
			/** Department ID */
			id?: number | null;
			/** Company ID */
			company_id?: number | null;
			/** Location ID */
			location_id?: number | null;
			/** Department name */
			name?: string | null;
			/** If true department is set as the default for the location */
			default?: boolean | null;
			/** If true the location is deleted */
			deleted?: string | null;
			created?: string | null;
			modified?: string | null;
		}> | null;
		meta?: {
			cursor?: {
				/** The current cursor. */
				current?: string | null;
				/** A cursor for navigating to the previous page. */
				prev?: string | null;
				/** A cursor for navigating to the next page. */
				next?: string | null;
				/** The total items in the current cursor. */
				count?: number | null;
			} | null;
		} | null;
	};
	'departments.update': {
		object?: string | null;
		data?: {
			/** Department ID */
			id?: number | null;
			/** Company ID */
			company_id?: number | null;
			/** Location ID */
			location_id?: number | null;
			/** Department name */
			name?: string | null;
			/** If true department is set as the default for the location */
			default?: boolean | null;
			/** If true the location is deleted */
			deleted?: string | null;
			created?: string | null;
			modified?: string | null;
		} | null;
	};
	'diningOptions.get': SevenshiftsPosDiningOptionItem;
	'diningOptions.list': SevenshiftsPosDiningOptionPaginated;
	'diningOptions.upsert': SevenshiftsPosDiningOptionItem;
	'employmentRecords.create': SevenshiftsEmploymentRecordItem;
	'employmentRecords.delete': {
		/** Sevenshifts accepted the call; it answered with no body. */
		success: true;
	};
	'employmentRecords.list': SevenshiftsEmploymentRecordList;
	'employmentRecords.update': SevenshiftsEmploymentRecordItem;
	'employmentRecords.upsertMany': SevenshiftsEmploymentRecordList;
	'engagement.getOverview': {
		object?: string | null;
		data?: {
			location_stats?: {
				lates?: {
					current?: number | null;
					previous?: number | null;
				} | null;
				no_shows?: {
					current?: number | null;
					previous?: number | null;
				} | null;
				sick_shifts?: {
					current?: number | null;
					previous?: number | null;
				} | null;
				shift_bids?: {
					current?: number | null;
					previous?: number | null;
				} | null;
				shift_drops?: {
					current?: number | null;
					previous?: number | null;
				} | null;
			} | null;
			employee_stats?: {
				most_reliable?: {
					id?: number | null;
					first_name?: string | null;
					last_name?: string | null;
					photo_url?: string | null;
					primary_role?: string | null;
				} | null;
				most_eager?: {
					id?: number | null;
					first_name?: string | null;
					last_name?: string | null;
					photo_url?: string | null;
					primary_role?: string | null;
				} | null;
				most_sick?: {
					id?: number | null;
					first_name?: string | null;
					last_name?: string | null;
					photo_url?: string | null;
					primary_role?: string | null;
				} | null;
				most_late?: {
					id?: number | null;
					first_name?: string | null;
					last_name?: string | null;
					photo_url?: string | null;
					primary_role?: string | null;
				} | null;
				most_drops?: {
					id?: number | null;
					first_name?: string | null;
					last_name?: string | null;
					photo_url?: string | null;
					primary_role?: string | null;
				} | null;
			} | null;
			engagement_scores?: {
				most_engaged?: Array<{
					user?: {
						id?: number | null;
						first_name?: string | null;
						last_name?: string | null;
						photo_url?: string | null;
						primary_role?: string | null;
					} | null;
					current_score?: number | null;
					metrics?: {
						shift_bids?: {
							stat?: number | null;
							ranking?: number | null;
						} | null;
						dropped_shifts?: {
							stat?: number | null;
							ranking?: number | null;
						} | null;
						no_shows?: {
							stat?: number | null;
							ranking?: number | null;
						} | null;
						lates?: {
							stat?: number | null;
							ranking?: number | null;
						} | null;
						total_shifts?: number | null;
					} | null;
				}> | null;
				least_engaged?: Array<{
					user?: {
						id?: number | null;
						first_name?: string | null;
						last_name?: string | null;
						photo_url?: string | null;
						primary_role?: string | null;
					} | null;
					current_score?: number | null;
					metrics?: {
						shift_bids?: {
							stat?: number | null;
							ranking?: number | null;
						} | null;
						dropped_shifts?: {
							stat?: number | null;
							ranking?: number | null;
						} | null;
						no_shows?: {
							stat?: number | null;
							ranking?: number | null;
						} | null;
						lates?: {
							stat?: number | null;
							ranking?: number | null;
						} | null;
						total_shifts?: number | null;
					} | null;
				}> | null;
			} | null;
			shift_feedback?: {
				current?: number | null;
				previous?: number | null;
			} | null;
			tenure?: {
				average_tenure?: number | null;
			} | null;
		} | null;
	};
	'events.create': {
		id?: number | null;
		event_type?: string | null;
	} & {
		/** The list of locations where this event occurs */
		location_ids?: Array<number> | null;
		/** The events start date-time for each locations timezone */
		start?: Array<{
			/** Location ID */
			location_id?: number | null;
			/** The events start date-time for the locations timezone */
			date_time?: string | null;
		}> | null;
		/** Start date */
		start_date?: string | null;
		/** Start time */
		start_time?: string | null;
		/** The events end date-time for each locations timezone */
		end?: Array<{
			/** Location ID */
			location_id?: number | null;
			/** The events end date-time for the locations timezone */
			date_time?: string | null;
		}> | null;
		/** End date for multi-day events */
		end_date?: string | null;
		/** End time */
		end_time?: string | null;
		/** The name of the event */
		title?: string | null;
		/** Description for event */
		description?: string | null;
		/** A hex number representing the color */
		color?: string | null;
		/** If true, the event is a multi-day event */
		is_multi_day?: boolean | null;
		/** Recurrence rules as defined by the RFC 5545 spec */
		recurrence?: string | null;
		/** If true, the event is an all day event */
		all_day?: boolean | null;
	};
	'events.delete': {
		data?: Array<
			{
				id?: number | null;
				event_type?: string | null;
			} & {
				/** The list of locations where this event occurs */
				location_ids?: Array<number> | null;
				/** The events start date-time for each locations timezone */
				start?: Array<{
					/** Location ID */
					location_id?: number | null;
					/** The events start date-time for the locations timezone */
					date_time?: string | null;
				}> | null;
				/** Start date */
				start_date?: string | null;
				/** Start time */
				start_time?: string | null;
				/** The events end date-time for each locations timezone */
				end?: Array<{
					/** Location ID */
					location_id?: number | null;
					/** The events end date-time for the locations timezone */
					date_time?: string | null;
				}> | null;
				/** End date for multi-day events */
				end_date?: string | null;
				/** End time */
				end_time?: string | null;
				/** The name of the event */
				title?: string | null;
				/** Description for event */
				description?: string | null;
				/** A hex number representing the color */
				color?: string | null;
				/** If true, the event is a multi-day event */
				is_multi_day?: boolean | null;
				/** Recurrence rules as defined by the RFC 5545 spec */
				recurrence?: string | null;
				/** If true, the event is an all day event */
				all_day?: boolean | null;
			}
		> | null;
	};
	'events.get': {
		object?: string | null;
		data?:
			| ({
					id?: number | null;
					event_type?: string | null;
			  } & {
					/** The list of locations where this event occurs */
					location_ids?: Array<number> | null;
					/** The events start date-time for each locations timezone */
					start?: Array<{
						/** Location ID */
						location_id?: number | null;
						/** The events start date-time for the locations timezone */
						date_time?: string | null;
					}> | null;
					/** Start date */
					start_date?: string | null;
					/** Start time */
					start_time?: string | null;
					/** The events end date-time for each locations timezone */
					end?: Array<{
						/** Location ID */
						location_id?: number | null;
						/** The events end date-time for the locations timezone */
						date_time?: string | null;
					}> | null;
					/** End date for multi-day events */
					end_date?: string | null;
					/** End time */
					end_time?: string | null;
					/** The name of the event */
					title?: string | null;
					/** Description for event */
					description?: string | null;
					/** A hex number representing the color */
					color?: string | null;
					/** If true, the event is a multi-day event */
					is_multi_day?: boolean | null;
					/** Recurrence rules as defined by the RFC 5545 spec */
					recurrence?: string | null;
					/** If true, the event is an all day event */
					all_day?: boolean | null;
			  })
			| null;
	};
	'events.list': {
		data?: Array<
			{
				id?: number | null;
				event_type?: string | null;
			} & {
				/** The list of locations where this event occurs */
				location_ids?: Array<number> | null;
				/** The events start date-time for each locations timezone */
				start?: Array<{
					/** Location ID */
					location_id?: number | null;
					/** The events start date-time for the locations timezone */
					date_time?: string | null;
				}> | null;
				/** Start date */
				start_date?: string | null;
				/** Start time */
				start_time?: string | null;
				/** The events end date-time for each locations timezone */
				end?: Array<{
					/** Location ID */
					location_id?: number | null;
					/** The events end date-time for the locations timezone */
					date_time?: string | null;
				}> | null;
				/** End date for multi-day events */
				end_date?: string | null;
				/** End time */
				end_time?: string | null;
				/** The name of the event */
				title?: string | null;
				/** Description for event */
				description?: string | null;
				/** A hex number representing the color */
				color?: string | null;
				/** If true, the event is a multi-day event */
				is_multi_day?: boolean | null;
				/** Recurrence rules as defined by the RFC 5545 spec */
				recurrence?: string | null;
				/** If true, the event is an all day event */
				all_day?: boolean | null;
			}
		> | null;
	};
	'events.update': {
		data?: Array<
			{
				id?: number | null;
				event_type?: string | null;
			} & {
				/** The list of locations where this event occurs */
				location_ids?: Array<number> | null;
				/** The events start date-time for each locations timezone */
				start?: Array<{
					/** Location ID */
					location_id?: number | null;
					/** The events start date-time for the locations timezone */
					date_time?: string | null;
				}> | null;
				/** Start date */
				start_date?: string | null;
				/** Start time */
				start_time?: string | null;
				/** The events end date-time for each locations timezone */
				end?: Array<{
					/** Location ID */
					location_id?: number | null;
					/** The events end date-time for the locations timezone */
					date_time?: string | null;
				}> | null;
				/** End date for multi-day events */
				end_date?: string | null;
				/** End time */
				end_time?: string | null;
				/** The name of the event */
				title?: string | null;
				/** Description for event */
				description?: string | null;
				/** A hex number representing the color */
				color?: string | null;
				/** If true, the event is a multi-day event */
				is_multi_day?: boolean | null;
				/** Recurrence rules as defined by the RFC 5545 spec */
				recurrence?: string | null;
				/** If true, the event is an all day event */
				all_day?: boolean | null;
			}
		> | null;
	};
	'externalUserMappings.create': {
		object?: string | null;
		data?: {
			/** Mapping ID */
			id?: number | null;
			/** User ID in 7Shifts */
			user_id?: number | null;
			/** User ID in External System */
			external_user_id?: string | null;
			/** Company ID */
			company_id?: number | null;
			/** Location ID */
			location_id?: number | null;
			/** Name key of the application this mapping is connected with */
			application_name?: string | null;
			/** The ISO8601 date and time in UTC when the mapping was created */
			created?: string | null;
			/** The ISO8601 date and time in UTC when the mapping was modified */
			modified?: string | null;
			/** Boolean indicating whether the mapped 7Shift user is currently active */
			user_active?: boolean | null;
		} | null;
	};
	'externalUserMappings.createMany': {
		object?: string | null;
		data?: {
			mapped?: Array<{
				/** External User ID */
				external_user_id?: string | null;
				/** 7shifts User ID */
				user_id?: number | null;
			}> | null;
			exceptions?: Array<{
				external_user_id?: string | null;
				reason?: string | null;
			}> | null;
		} | null;
	};
	'externalUserMappings.delete': {
		/** Sevenshifts accepted the call; it answered with no body. */
		success: true;
	};
	'externalUserMappings.get': {
		object?: string | null;
		data?: {
			/** Mapping ID */
			id?: number | null;
			/** User ID in 7Shifts */
			user_id?: number | null;
			/** User ID in External System */
			external_user_id?: string | null;
			/** Company ID */
			company_id?: number | null;
			/** Location ID */
			location_id?: number | null;
			/** Name key of the application this mapping is connected with */
			application_name?: string | null;
			/** The ISO8601 date and time in UTC when the mapping was created */
			created?: string | null;
			/** The ISO8601 date and time in UTC when the mapping was modified */
			modified?: string | null;
			/** Boolean indicating whether the mapped 7Shift user is currently active */
			user_active?: boolean | null;
		} | null;
	};
	'externalUserMappings.list': {
		object?: string | null;
		data?: Array<{
			/** Mapping ID */
			id?: number | null;
			/** User ID in 7Shifts */
			user_id?: number | null;
			/** User ID in External System */
			external_user_id?: string | null;
			/** Company ID */
			company_id?: number | null;
			/** Location ID */
			location_id?: number | null;
			/** Name key of the application this mapping is connected with */
			application_name?: string | null;
			/** The ISO8601 date and time in UTC when the mapping was created */
			created?: string | null;
			/** The ISO8601 date and time in UTC when the mapping was modified */
			modified?: string | null;
			/** Boolean indicating whether the mapped 7Shift user is currently active */
			user_active?: boolean | null;
		}> | null;
		meta?: {
			cursor?: {
				/** The current cursor. */
				current?: string | null;
				/** A cursor for navigating to the previous page. */
				prev?: string | null;
				/** A cursor for navigating to the next page. */
				next?: string | null;
				/** The total items in the current cursor. */
				count?: number | null;
			} | null;
		} | null;
	};
	'externalUserMappings.update': {
		object?: string | null;
		data?: {
			/** Mapping ID */
			id?: number | null;
			/** User ID in 7Shifts */
			user_id?: number | null;
			/** User ID in External System */
			external_user_id?: string | null;
			/** Company ID */
			company_id?: number | null;
			/** Location ID */
			location_id?: number | null;
			/** Name key of the application this mapping is connected with */
			application_name?: string | null;
			/** The ISO8601 date and time in UTC when the mapping was created */
			created?: string | null;
			/** The ISO8601 date and time in UTC when the mapping was modified */
			modified?: string | null;
			/** Boolean indicating whether the mapped 7Shift user is currently active */
			user_active?: boolean | null;
		} | null;
	};
	'forecastIntervals.createMany': {
		/** Sevenshifts accepted the call; it answered with no body. */
		success: true;
	};
	'forecastIntervals.delete': {
		/** Sevenshifts accepted the call; it answered with no body. */
		success: true;
	};
	'forecastIntervals.upsert': {
		/** Sevenshifts accepted the call; it answered with no body. */
		success: true;
	};
	'forecastOverrides.create': {
		data?: {
			/** Location ID */
			location_id?: number | null;
			/** Department ID */
			department_id?: number | null;
			/** The date of the override data. Format YYYY-MM-DD */
			date?: string | null;
			/** Override value. Currency values are in cents */
			value?: number | null;
			/** Type of override */
			report_type?: string | null;
		} | null;
		object?: string | null;
	};
	'forecastOverrides.createMany': {
		data?: {
			forecast_overrides?: Array<{
				/** Location ID */
				location_id?: number | null;
				/** Department ID */
				department_id?: number | null;
				/** A date with YYYY-MM-DD format */
				date?: string | null;
				/** Override value. Currency values are in cents */
				value?: number | null;
				/** Edited value type. Default is sales */
				report_type?: string | null;
			}> | null;
			exceptions?: Array<{
				/** A date with YYYY-MM-DD format */
				date?: string | null;
				/** Department ID */
				department_id?: number | null;
				/** The reason the data was not updated */
				reason?: string | null;
			}> | null;
		} | null;
		object?: string | null;
	};
	'forecastOverrides.delete': {
		/** Sevenshifts accepted the call; it answered with no body. */
		success: true;
	};
	'identity.get': {
		object?: string | null;
		data?: {
			/** The identity ID for your authenticated user */
			identity_id?: number | null;
			users?: Array<{
				/** User ID */
				id?: number | null;
				/** Internal use */
				identity_id?: number | null;
				/** Company ID */
				company_id?: number | null;
				/** First Name */
				first_name?: string | null;
				/** Last Name */
				last_name?: string | null;
				/** Preferred first name */
				preferred_first_name?: string | null;
				/** Preferred last name */
				preferred_last_name?: string | null;
				/** Pronouns */
				pronouns?: string | null;
				/** Email Address */
				email?: string | null;
				/** Mobile Number */
				mobile_number?: string | null;
				/** Home Number */
				home_number?: string | null;
				/** Birthdate. Format YYYY-MM-DD */
				birth_date?: string | null;
				/** Address */
				address?: string | null;
				/** Zip or postal code */
				postal_zip?: string | null;
				/** City */
				city?: string | null;
				/** State or province */
				prov_state?: string | null;
				/** Invitation status to join 7shifts for the first time */
				invite_status?: string | null;
				/** If true user is active in allowed to login. If false the user has been deactivated/deleted */
				active?: boolean | null;
				/** Photo url */
				photo?: string | null;
				/** User notes */
				notes?: string | null;
				/** Timezone. Valid zone info name */
				timezone?: string | null;
				/** User type */
				type?: string | null;
				/** Employee ID */
				employee_id?: string | null;
				/** Maximum weekly hours user is set to work */
				max_weekly_hours?: string | null;
				/** Value used during clock in/out in 7shifts applications */
				punch_id?: string | null;
				created?: string | null;
				modified?: string | null;
				/** The date that the user has been sent an invitation to join 7shifts, null if not invited. */
				invited?: string | null;
				/** The date that the user accepted their 7shifts invitation, null if not accepted. */
				invite_accepted?: string | null;
				/** If true user is new */
				is_new?: boolean | null;
				/** If true user can be assigned shifts. This applies to managers, asst_manager and employers. */
				appear_as_employee?: boolean | null;
				/** If true this user is subscribed to updates from 7shifts. This includes announcing new features for 7shifts */
				subscribe_to_updates?: boolean | null;
				/** Specified language. In ISO 639-1 format */
				language?: string | null;
				/** Are mobile push notifications enabled for the user */
				push?: boolean | null;
				/** Current assigned skill level */
				skill_level?: number | null;
				/** Users current hourly wage in cents */
				hourly_wage?: number | null;
				/** The type of wage the user will receive */
				wage_type?: string | null;
				/** If the user should receive sms notifications for shifts */
				sms_me_schedules?: boolean | null;
				/** Should notifications be sent if the user is at risk of overtime hours */
				notify_ot_risk?: boolean | null;
				/** The ID of the permission template currently assigned to the user. */
				permissions_template_id?: number | null;
				/** Invitation status to re-join 7shifts after initially being deactivated */
				reactivation_status?: string | null;
				meta?: {
					readonly_fields?: Array<string> | null;
					/** Indicates whether an identity was created, updated, or lead to an Identity merge from the preceding request */
					identity_status?: string | null;
				} | null;
			}> | null;
		} | null;
	};
	'locationAssignments.create': {
		object?: string | null;
		data?: {
			/** Location ID */
			location_id?: number | null;
			/** Location Name */
			name?: string | null;
		} | null;
	};
	'locationAssignments.delete': {
		/** Sevenshifts accepted the call; it answered with no body. */
		success: true;
	};
	'locationAssignments.list': {
		object?: string | null;
		data?: Array<{
			/** Location ID */
			location_id?: number | null;
			/** Location Name */
			name?: string | null;
		}> | null;
	};
	'locations.create': {
		object?: string | null;
		data?: {
			/** Location ID */
			id?: number | null;
			/** Company ID */
			company_id?: number | null;
			/** Location name */
			name?: string | null;
			/** Country */
			country?: string | null;
			/** State or province */
			state?: string | null;
			/** City */
			city?: string | null;
			/** Full formatted address */
			formatted_address?: string | null;
			/** Latitude */
			lat?: number | null;
			/** Longitude */
			lng?: number | null;
			/** Internal use */
			place_id?: string | null;
			/** Timezone. Valid zone info name */
			timezone?: string | null;
			/** Internal use */
			timezone_updated?: boolean | null;
			/** Internal use */
			hash?: string | null;
			/** Internal use */
			mapping_id?: string | null;
			/** When true, department based budgeting is enabled */
			department_based_budget?: boolean | null;
			/** When true, holiday pay is enabled */
			holiday_pay?: boolean | null;
			/** Time the log book is automatically send */
			auto_send_log_book_time?: string | null;
			/** Sunday closing time */
			sun_hours_close?: string | null;
			/** Monday closing time */
			mon_hours_close?: string | null;
			/** Tuesday closing time */
			tue_hours_close?: string | null;
			/** Wednesday closing time */
			wed_hours_close?: string | null;
			/** Thursday closing time */
			thu_hours_close?: string | null;
			/** Friday closing time */
			fri_hours_close?: string | null;
			/** Saturday closing time */
			sat_hours_close?: string | null;
			/** Sunday opening time */
			sun_hours_open?: string | null;
			/** Monday opening time */
			mon_hours_open?: string | null;
			/** Tuesday opening time */
			tue_hours_open?: string | null;
			/** Wednesday opening time */
			wed_hours_open?: string | null;
			/** Thursday opening time */
			thu_hours_open?: string | null;
			/** Friday opening time */
			fri_hours_open?: string | null;
			/** Saturday opening time */
			sat_hours_open?: string | null;
			/** If true, location is closed on Sunday */
			sun_is_closed?: boolean | null;
			/** If true, location is closed on Monday */
			mon_is_closed?: boolean | null;
			/** If true, location is closed on Tuesday */
			tue_is_closed?: boolean | null;
			/** If true, location is closed on Wednesday */
			wed_is_closed?: boolean | null;
			/** If true, location is closed on Thursday */
			thu_is_closed?: boolean | null;
			/** If true, location is closed on Friday */
			fri_is_closed?: boolean | null;
			/** If true, location is closed on Saturday */
			sat_is_closed?: boolean | null;
			/** If true end of shift feedback requests are enabled */
			shift_feedback?: boolean | null;
			/** Message visible to all employees */
			message?: string | null;
			/** If true the location is deleted */
			deleted?: boolean | null;
			created?: string | null;
			modified?: string | null;
		} | null;
	};
	'locations.delete': {
		/** Sevenshifts accepted the call; it answered with no body. */
		success: true;
	};
	'locations.get': {
		object?: string | null;
		data?: {
			/** Location ID */
			id?: number | null;
			/** Company ID */
			company_id?: number | null;
			/** Location name */
			name?: string | null;
			/** Country */
			country?: string | null;
			/** State or province */
			state?: string | null;
			/** City */
			city?: string | null;
			/** Full formatted address */
			formatted_address?: string | null;
			/** Latitude */
			lat?: number | null;
			/** Longitude */
			lng?: number | null;
			/** Internal use */
			place_id?: string | null;
			/** Timezone. Valid zone info name */
			timezone?: string | null;
			/** Internal use */
			timezone_updated?: boolean | null;
			/** Internal use */
			hash?: string | null;
			/** Internal use */
			mapping_id?: string | null;
			/** When true, department based budgeting is enabled */
			department_based_budget?: boolean | null;
			/** When true, holiday pay is enabled */
			holiday_pay?: boolean | null;
			/** Time the log book is automatically send */
			auto_send_log_book_time?: string | null;
			/** Sunday closing time */
			sun_hours_close?: string | null;
			/** Monday closing time */
			mon_hours_close?: string | null;
			/** Tuesday closing time */
			tue_hours_close?: string | null;
			/** Wednesday closing time */
			wed_hours_close?: string | null;
			/** Thursday closing time */
			thu_hours_close?: string | null;
			/** Friday closing time */
			fri_hours_close?: string | null;
			/** Saturday closing time */
			sat_hours_close?: string | null;
			/** Sunday opening time */
			sun_hours_open?: string | null;
			/** Monday opening time */
			mon_hours_open?: string | null;
			/** Tuesday opening time */
			tue_hours_open?: string | null;
			/** Wednesday opening time */
			wed_hours_open?: string | null;
			/** Thursday opening time */
			thu_hours_open?: string | null;
			/** Friday opening time */
			fri_hours_open?: string | null;
			/** Saturday opening time */
			sat_hours_open?: string | null;
			/** If true, location is closed on Sunday */
			sun_is_closed?: boolean | null;
			/** If true, location is closed on Monday */
			mon_is_closed?: boolean | null;
			/** If true, location is closed on Tuesday */
			tue_is_closed?: boolean | null;
			/** If true, location is closed on Wednesday */
			wed_is_closed?: boolean | null;
			/** If true, location is closed on Thursday */
			thu_is_closed?: boolean | null;
			/** If true, location is closed on Friday */
			fri_is_closed?: boolean | null;
			/** If true, location is closed on Saturday */
			sat_is_closed?: boolean | null;
			/** If true end of shift feedback requests are enabled */
			shift_feedback?: boolean | null;
			/** Message visible to all employees */
			message?: string | null;
			/** If true the location is deleted */
			deleted?: boolean | null;
			created?: string | null;
			modified?: string | null;
		} | null;
	};
	'locations.list': {
		object?: string | null;
		data?: Array<{
			/** Location ID */
			id?: number | null;
			/** Company ID */
			company_id?: number | null;
			/** Location name */
			name?: string | null;
			/** Country */
			country?: string | null;
			/** State or province */
			state?: string | null;
			/** City */
			city?: string | null;
			/** Full formatted address */
			formatted_address?: string | null;
			/** Latitude */
			lat?: number | null;
			/** Longitude */
			lng?: number | null;
			/** Internal use */
			place_id?: string | null;
			/** Timezone. Valid zone info name */
			timezone?: string | null;
			/** Internal use */
			timezone_updated?: boolean | null;
			/** Internal use */
			hash?: string | null;
			/** Internal use */
			mapping_id?: string | null;
			/** When true, department based budgeting is enabled */
			department_based_budget?: boolean | null;
			/** When true, holiday pay is enabled */
			holiday_pay?: boolean | null;
			/** Time the log book is automatically send */
			auto_send_log_book_time?: string | null;
			/** Sunday closing time */
			sun_hours_close?: string | null;
			/** Monday closing time */
			mon_hours_close?: string | null;
			/** Tuesday closing time */
			tue_hours_close?: string | null;
			/** Wednesday closing time */
			wed_hours_close?: string | null;
			/** Thursday closing time */
			thu_hours_close?: string | null;
			/** Friday closing time */
			fri_hours_close?: string | null;
			/** Saturday closing time */
			sat_hours_close?: string | null;
			/** Sunday opening time */
			sun_hours_open?: string | null;
			/** Monday opening time */
			mon_hours_open?: string | null;
			/** Tuesday opening time */
			tue_hours_open?: string | null;
			/** Wednesday opening time */
			wed_hours_open?: string | null;
			/** Thursday opening time */
			thu_hours_open?: string | null;
			/** Friday opening time */
			fri_hours_open?: string | null;
			/** Saturday opening time */
			sat_hours_open?: string | null;
			/** If true, location is closed on Sunday */
			sun_is_closed?: boolean | null;
			/** If true, location is closed on Monday */
			mon_is_closed?: boolean | null;
			/** If true, location is closed on Tuesday */
			tue_is_closed?: boolean | null;
			/** If true, location is closed on Wednesday */
			wed_is_closed?: boolean | null;
			/** If true, location is closed on Thursday */
			thu_is_closed?: boolean | null;
			/** If true, location is closed on Friday */
			fri_is_closed?: boolean | null;
			/** If true, location is closed on Saturday */
			sat_is_closed?: boolean | null;
			/** If true end of shift feedback requests are enabled */
			shift_feedback?: boolean | null;
			/** Message visible to all employees */
			message?: string | null;
			/** If true the location is deleted */
			deleted?: boolean | null;
			created?: string | null;
			modified?: string | null;
		}> | null;
		meta?: {
			cursor?: {
				/** The current cursor. */
				current?: string | null;
				/** A cursor for navigating to the previous page. */
				prev?: string | null;
				/** A cursor for navigating to the next page. */
				next?: string | null;
				/** The total items in the current cursor. */
				count?: number | null;
			} | null;
		} | null;
	};
	'locations.update': {
		object?: string | null;
		data?: {
			/** Location ID */
			id?: number | null;
			/** Company ID */
			company_id?: number | null;
			/** Location name */
			name?: string | null;
			/** Country */
			country?: string | null;
			/** State or province */
			state?: string | null;
			/** City */
			city?: string | null;
			/** Full formatted address */
			formatted_address?: string | null;
			/** Latitude */
			lat?: number | null;
			/** Longitude */
			lng?: number | null;
			/** Internal use */
			place_id?: string | null;
			/** Timezone. Valid zone info name */
			timezone?: string | null;
			/** Internal use */
			timezone_updated?: boolean | null;
			/** Internal use */
			hash?: string | null;
			/** Internal use */
			mapping_id?: string | null;
			/** When true, department based budgeting is enabled */
			department_based_budget?: boolean | null;
			/** When true, holiday pay is enabled */
			holiday_pay?: boolean | null;
			/** Time the log book is automatically send */
			auto_send_log_book_time?: string | null;
			/** Sunday closing time */
			sun_hours_close?: string | null;
			/** Monday closing time */
			mon_hours_close?: string | null;
			/** Tuesday closing time */
			tue_hours_close?: string | null;
			/** Wednesday closing time */
			wed_hours_close?: string | null;
			/** Thursday closing time */
			thu_hours_close?: string | null;
			/** Friday closing time */
			fri_hours_close?: string | null;
			/** Saturday closing time */
			sat_hours_close?: string | null;
			/** Sunday opening time */
			sun_hours_open?: string | null;
			/** Monday opening time */
			mon_hours_open?: string | null;
			/** Tuesday opening time */
			tue_hours_open?: string | null;
			/** Wednesday opening time */
			wed_hours_open?: string | null;
			/** Thursday opening time */
			thu_hours_open?: string | null;
			/** Friday opening time */
			fri_hours_open?: string | null;
			/** Saturday opening time */
			sat_hours_open?: string | null;
			/** If true, location is closed on Sunday */
			sun_is_closed?: boolean | null;
			/** If true, location is closed on Monday */
			mon_is_closed?: boolean | null;
			/** If true, location is closed on Tuesday */
			tue_is_closed?: boolean | null;
			/** If true, location is closed on Wednesday */
			wed_is_closed?: boolean | null;
			/** If true, location is closed on Thursday */
			thu_is_closed?: boolean | null;
			/** If true, location is closed on Friday */
			fri_is_closed?: boolean | null;
			/** If true, location is closed on Saturday */
			sat_is_closed?: boolean | null;
			/** If true end of shift feedback requests are enabled */
			shift_feedback?: boolean | null;
			/** Message visible to all employees */
			message?: string | null;
			/** If true the location is deleted */
			deleted?: boolean | null;
			created?: string | null;
			modified?: string | null;
		} | null;
	};
	'logBookCategories.create': {
		data?: {
			id?: number | null;
			company_id?: number | null;
			name?: string | null;
			col?: number | null;
			sort?: number | null;
			field_type?: string | null;
			notify?: boolean | null;
			required?: boolean | null;
			created?: string | null;
			uuid?: string | null;
		} | null;
		object?: string | null;
	};
	'logBookCategories.delete': {
		/** Sevenshifts accepted the call; it answered with no body. */
		success: true;
	};
	'logBookCategories.list': {
		data?: Array<{
			id?: number | null;
			company_id?: number | null;
			name?: string | null;
			col?: number | null;
			sort?: number | null;
			field_type?: string | null;
			notify?: boolean | null;
			required?: boolean | null;
			created?: string | null;
			uuid?: string | null;
		}> | null;
		object?: string | null;
	};
	'logBookCategories.update': {
		data?: {
			id?: number | null;
			company_id?: number | null;
			name?: string | null;
			col?: number | null;
			sort?: number | null;
			field_type?: string | null;
			notify?: boolean | null;
			required?: boolean | null;
			created?: string | null;
			uuid?: string | null;
		} | null;
		object?: string | null;
	};
	'logBookComments.create': {
		object?: string | null;
		data?: {
			id?: number | null;
			uuid?: string | null;
			log_book_id?: number | null;
			user_id?: number | null;
			message?: string | null;
			created?: string | null;
			company_id?: number | null;
		} | null;
	};
	'logBookComments.delete': {
		/** Sevenshifts accepted the call; it answered with no body. */
		success: true;
	};
	'logBookComments.get': {
		object?: string | null;
		data?: {
			id?: number | null;
			uuid?: string | null;
			log_book_id?: number | null;
			user_id?: number | null;
			message?: string | null;
			created?: string | null;
			company_id?: number | null;
		} | null;
	};
	'logBookComments.list': {
		data?: Array<{
			id?: number | null;
			uuid?: string | null;
			log_book_id?: number | null;
			user_id?: number | null;
			message?: string | null;
			created?: string | null;
			company_id?: number | null;
		}> | null;
		object?: string | null;
	};
	'logBookPosts.create': {
		data?: {
			id?: number | null;
			uuid?: string | null;
			location_id?: number | null;
			user_id?: number | null;
			log_book_category_id?: number | null;
			/** The posted date. Format YYYY-MM-DD */
			date?: string | null;
			message?: string | null;
			attachments?: Array<{
				file_name?: string | null;
				/** fully qualified URL for requesting the attachment */
				full_path?: string | null;
				file_id?: string | null;
			}> | null;
			log_book_comment_count?: number | null;
			created?: string | null;
			company_id?: number | null;
		} | null;
		object?: string | null;
	};
	'logBookPosts.delete': {
		/** Sevenshifts accepted the call; it answered with no body. */
		success: true;
	};
	'logBookPosts.get': {
		data?: {
			id?: number | null;
			uuid?: string | null;
			location_id?: number | null;
			user_id?: number | null;
			log_book_category_id?: number | null;
			/** The posted date. Format YYYY-MM-DD */
			date?: string | null;
			message?: string | null;
			attachments?: Array<{
				file_name?: string | null;
				/** fully qualified URL for requesting the attachment */
				full_path?: string | null;
				file_id?: string | null;
			}> | null;
			log_book_comment_count?: number | null;
			created?: string | null;
			company_id?: number | null;
		} | null;
		object?: string | null;
	};
	'logBookPosts.list': {
		data?: Array<{
			id?: number | null;
			uuid?: string | null;
			location_id?: number | null;
			user_id?: number | null;
			log_book_category_id?: number | null;
			/** The posted date. Format YYYY-MM-DD */
			date?: string | null;
			message?: string | null;
			attachments?: Array<{
				file_name?: string | null;
				/** fully qualified URL for requesting the attachment */
				full_path?: string | null;
				file_id?: string | null;
			}> | null;
			log_book_comment_count?: number | null;
			created?: string | null;
			company_id?: number | null;
		}> | null;
		object?: string | null;
		meta?: {
			cursor?: {
				/** The current cursor. */
				current?: string | null;
				/** A cursor for navigating to the previous page. */
				prev?: string | null;
				/** A cursor for navigating to the next page. */
				next?: string | null;
				/** The total items in the current cursor. */
				count?: number | null;
			} | null;
		} | null;
	};
	'orders.delete': {
		/** Sevenshifts accepted the call; it answered with no body. */
		success: true;
	};
	'orders.get': SevenshiftsPosOrderItem;
	'orders.list': SevenshiftsPosOrderPaginated;
	'orders.upsert': SevenshiftsPosOrderItem;
	'payrollPeriods.get': {
		object?: string | null;
		data?: {
			/** The id of the payroll period. */
			id?: number | null;
			/** The id of the company for the payroll period. */
			company_id?: number | null;
			/** Whether the payroll period has been finalized. */
			closed?: boolean | null;
			/** The start date of the payroll period. */
			start?: string | null;
			/** The end date of the payroll period. */
			end?: string | null;
			states?: Array<{
				/** The id of the pay period state. */
				id?: number | null;
				/** The location id of the company. */
				location_id?: number | null;
				/** Whether or not the pay period is closed */
				closed?: boolean | null;
				/** The date the pay period was processed for an export. */
				processed?: string | null;
				/** The user id of the user who modified the pay period. This may indicate an employee or a server process. Server processes will have a negative user id. */
				modified_by_user_id?: number | null;
				/** The date the pay period was closed or reopened for the last time. */
				closed_or_reopened_at?: string | null;
			}> | null;
		} | null;
	};
	'payrollPeriods.list': {
		data?: Array<{
			/** The id of the pay period state */
			id?: number | null;
			/** The id of the company that the pay period belongs to */
			company_id?: number | null;
			/** The start date of the payroll period */
			start?: string | null;
			/** The end date of the payroll period */
			end?: string | null;
			/** Whether or not the pay period is closed */
			closed?: boolean | null;
			/** Whether or not the pay period is finalized (all location states are closed) */
			finalized?: boolean | null;
			/** Whether or not the location pay period is closed/processed */
			states?: Array<{
				/** The id of the pay period state. */
				id?: number | null;
				/** The location id of the company. */
				location_id?: number | null;
				/** Whether or not the pay period is closed */
				closed?: boolean | null;
				/** The date the pay period was processed for an export. */
				processed?: string | null;
				/** The user id of the user who modified the pay period. This may indicate an employee or a server process. Server processes will have a negative user id. */
				modified_by_user_id?: number | null;
				/** The date the pay period was closed or reopened for the last time. */
				closed_or_reopened_at?: string | null;
			}> | null;
			/** Whether all the punches in the payroll period that the user can see have been approved. Query parameter include_punches_status must be true. */
			all_punches_approved?: boolean | null;
			/** Identify if all punches were reviewed by the employee. Query parameter include_punches_status must be true. If Compliance is not available or the feature is disabled the property will be null. */
			employee_punch_approvals?: string | null;
			/** The datetime the payroll period was created (in UTC) */
			created?: string | null;
			/** The datetime the payroll period was last modified (in UTC) */
			modified?: string | null;
		}> | null;
		meta?: {
			cursor?: {
				/** The current cursor. */
				current?: string | null;
				/** A cursor for navigating to the previous page. */
				prev?: string | null;
				/** A cursor for navigating to the next page. */
				next?: string | null;
				/** The total items in the current cursor. */
				count?: number | null;
			} | null;
		} | null;
	};
	'reports.getDailySalesAndLabor': {
		data?: Array<{
			/** The date of the actual and projected data (y-m-d) */
			date?: string | null;
			/** Actual Sales (in cents) */
			actual_sales?: number | null;
			/** Projected Sales (in cents) */
			projected_sales?: number | null;
			/** User specified override for projected sales */
			projected_sales_override?: number | null;
			/** Actual Labor Cost (in cents) */
			actual_labor_cost?: number | null;
			/** Projected Labor Cost (in cents) */
			projected_labor_cost?: number | null;
			/** Sales Per Labor Hour (in cents, not rounded) */
			sales_per_labor_hour?: number | null;
			/** Projected Sales Per Labor Hour (in cents, not rounded) */
			projected_sales_per_labor_hour?: number | null;
			/** Items Per Labor Hour */
			items_per_labor_hour?: number | null;
			/** Projected Items Per Labor Hour */
			projected_items_per_labor_hour?: number | null;
			/** Labor Percent */
			labor_percent?: number | null;
			/** ID of the Daily Report */
			id?: number | null;
			/** Location ID for the Daily Report */
			location_id?: number | null;
			/** Department ID for the Daily Report */
			department_id?: number | null;
			/** Number of items sold */
			actual_items?: number | null;
			/** Projected number of items sold */
			projected_items?: number | null;
			/** User specified override for projected number of items sold */
			projected_items_override?: number | null;
			/** the labor target */
			labor_target?: number | null;
			/** Actual number of minutes worked */
			actual_labor_minutes?: number | null;
			/** Projected number of minutes worked */
			projected_labor_minutes?: number | null;
			/** Actual number of overtime minutes worked */
			actual_ot_minutes?: number | null;
		}> | null;
	};
	'reports.getDailyStats': {
		data?: {
			summary?: {
				/** The current actual sales in cents */
				current_actual_sales?: number | null;
				/** The current projected sales in cents */
				current_projected_sales?: number | null;
				/** The past actual sales in cents */
				past_actual_sales?: number | null;
				/** The past projected sales in cents */
				past_projected_sales?: number | null;
				/** The current actual labor in cents */
				current_actual_labor?: number | null;
				/** The current projected labor in cents */
				current_projected_labor?: number | null;
				/** The past actual labor in cents */
				past_actual_labor?: number | null;
				/** The current labor ratio */
				current_labor_ratio?: number | null;
				/** The current labor target */
				current_labor_target?: number | null;
				/** The current labor ratio */
				past_labor_ratio?: number | null;
				/** The current sales per man hour */
				current_spmh?: number | null;
				/** The past sales per man hour */
				past_spmh?: number | null;
			} | null;
			intervals?: Array<{
				day?: string | null;
				start?: string | null;
				end?: string | null;
				/** The actual sales in cents */
				actual_sales?: number | null;
				/** The projected sales in cents */
				projected_sales?: number | null;
				/** The past actual sales in cents */
				past_actual_sales?: number | null;
				/** The past projected sales in cents */
				past_projected_sales?: number | null;
				/** The actual labor in cents */
				actual_labor?: number | null;
				/** The projected labor in cents */
				projected_labor?: number | null;
				/** The projected labor minutes */
				projected_labor_minutes?: number | null;
				/** The current labor ratio */
				labor_ratio?: number | null;
				/** The projected labor ratio */
				projected_labor_ratio?: number | null;
				/** The actual sales per man hour */
				actual_spmh?: number | null;
				/** The projected sales per man hour */
				projected_spmh?: number | null;
			}> | null;
		} | null;
		object?: string | null;
	};
	'reports.getHoursAndWages': {
		/** Report data for each employee */
		users?: Array<{
			/** Employee info */
			user?: {
				/** User ID */
				id?: number | null;
				/** Employee payroll ID */
				employee_id?: string | null;
				/** First name */
				first_name?: string | null;
				/** Last name */
				last_name?: string | null;
			} | null;
			/** Report data for each work week */
			weeks?: Array<{
				/** Work week (first day of week) */
				week?: string | null;
				/** Whether employee is salaried during the entire week */
				salaried?: boolean | null;
				/** Report data for each shift or time punch */
				shifts?: Array<{
					/** User ID */
					user_id?: number | null;
					/** Date and time the shift or time punch started on */
					date?: string | null;
					/** Work week the shift or time punch occurred in */
					week_label?: string | null;
					/** Formatted day the shift or time punch started on */
					day_label?: string | null;
					/** Start and end times of shift or time punch */
					label?: string | null;
					/** Breaks */
					breaks?: Array<string> | null;
					/** Location ID */
					location_id?: number | null;
					/** Location name */
					location_label?: string | null;
					/** Role ID */
					role_id?: number | null;
					/** Role name */
					role_label?: string | null;
					/** Hourly wage */
					wage?: number | null;
					/** Shift flag (late, no-show, sick) */
					status?: number | null;
					/** Whether the employee was salaried during this shift */
					salaried?: boolean | null;
					/** Compliance exceptions for the shift */
					compliance_exceptions?: Array<{
						/** Exception date */
						date?: string | null;
						/** Violation type of this exception */
						violation_type?: string | null;
						/** The cost of this exception (in dollars) */
						cost?: number | null;
					}> | null;
					/** Hours and pay info for a shift or group of shifts */
					total?: {
						/** Regular hours */
						regular_hours?: number | null;
						/** Regular pay */
						regular_pay?: number | null;
						/** Overtime hours */
						overtime_hours?: number | null;
						/** Premium / Double overtime hours */
						premium_overtime_hours?: number | null;
						/** Daily + Weekly + Consecutive overtime hours */
						non_premium_overtime_hours?: number | null;
						/** Overtime pay */
						overtime_pay?: number | null;
						/** Premium / Double overtime pay */
						premium_overtime_pay?: number | null;
						/** Daily + Weekly + Consecutive overtime pay */
						non_premium_overtime_pay?: number | null;
						/** Holiday hours */
						holiday_hours?: number | null;
						/** Holiday pay */
						holiday_pay?: number | null;
						/** Compliance exceptions pay */
						compliance_exceptions_pay?: number | null;
						/** Total hours */
						total_hours?: number | null;
						/** Qualified overtime earned */
						qualified_ot_premium?: string | null;
						/** Total pay */
						total_pay?: number | null;
						/** Tips declared by employee through 7punches */
						total_tips?: number | null;
						/** Cash tips */
						cash_tips?: number | null;
						/** Credit card tips */
						credit_card_tips?: number | null;
						/** DEPRECATED - same value as credit_card_tips */
						total_payment_tips?: number | null;
						/** Declared tips either from 7punches or POS */
						declared_tips?: number | null;
						/** Declared tips from POS */
						pos_declared_tips?: number | null;
						/** Autogratuity */
						auto_gratuity?: number | null;
						/** Withheld CC amount */
						withheld_cc_amount?: number | null;
						/** Tip in amount */
						tip_in?: number | null;
						/** Tip out amount */
						tip_out?: number | null;
						/** Earned Tips */
						earned_tips?: number | null;
						/** Tips that have been paid by employer */
						tips_paid?: number | null;
						/** Tips that have been paid on shift */
						tips_paid_on_shift?: number | null;
						/** Tips that have been paid through tip payouts */
						tips_paid_on_payouts?: number | null;
						/** Tips owed that have not been paid by employer */
						tips_to_be_paid?: number | null;
					} | null;
				}> | null;
				/** Compliance exceptions that aren't associated with any shift or time punch */
				lone_compliance_exceptions?: Array<
					Record<string, SevenshiftsJsonValue>
				> | null;
			}> | null;
			/** Hours and pay totals for each role the employee worked */
			roles?: Array<{
				/** Role ID */
				role_id?: number | null;
				/** Role name */
				role_label?: string | null;
				/** Hours and pay info for a shift or group of shifts */
				total?: {
					/** Regular hours */
					regular_hours?: number | null;
					/** Regular pay */
					regular_pay?: number | null;
					/** Overtime hours */
					overtime_hours?: number | null;
					/** Premium / Double overtime hours */
					premium_overtime_hours?: number | null;
					/** Daily + Weekly + Consecutive overtime hours */
					non_premium_overtime_hours?: number | null;
					/** Overtime pay */
					overtime_pay?: number | null;
					/** Premium / Double overtime pay */
					premium_overtime_pay?: number | null;
					/** Daily + Weekly + Consecutive overtime pay */
					non_premium_overtime_pay?: number | null;
					/** Holiday hours */
					holiday_hours?: number | null;
					/** Holiday pay */
					holiday_pay?: number | null;
					/** Compliance exceptions pay */
					compliance_exceptions_pay?: number | null;
					/** Total hours */
					total_hours?: number | null;
					/** Total pay */
					total_pay?: number | null;
					/** Qualified overtime earned */
					qualified_ot_premium?: string | null;
					/** Tips declared by employee through 7punches */
					total_tips?: number | null;
					/** Cash tips */
					cash_tips?: number | null;
					/** Credit card tips */
					credit_card_tips?: number | null;
					/** DEPRECATED - same value as credit_card_tips */
					total_payment_tips?: number | null;
					/** Declared tips either from 7punches or POS */
					declared_tips?: number | null;
					/** Declared tips from POS */
					pos_declared_tips?: number | null;
					/** Autogratuity */
					auto_gratuity?: number | null;
					/** Withheld CC amount */
					withheld_cc_amount?: number | null;
					/** Tip in amount */
					tip_in?: number | null;
					/** Tip out amount */
					tip_out?: number | null;
					/** Earned Tips */
					earned_tips?: number | null;
					/** Tips that have been paid by employer */
					tips_paid?: number | null;
					/** Tips that have been paid on shift */
					tips_paid_on_shift?: number | null;
					/** Tips that have been paid through tip payouts */
					tips_paid_on_payouts?: number | null;
					/** Tips owed that have not been paid by employer */
					tips_to_be_paid?: number | null;
				} | null;
				/** Location name */
				location_label?: string | null;
			}> | null;
			/** Hours and pay info for a shift or group of shifts */
			total?: {
				/** Regular hours */
				regular_hours?: number | null;
				/** Regular pay */
				regular_pay?: number | null;
				/** Overtime hours */
				overtime_hours?: number | null;
				/** Premium / Double overtime hours */
				premium_overtime_hours?: number | null;
				/** Daily + Weekly + Consecutive overtime hours */
				non_premium_overtime_hours?: number | null;
				/** Overtime pay */
				overtime_pay?: number | null;
				/** Premium / Double overtime pay */
				premium_overtime_pay?: number | null;
				/** Daily + Weekly + Consecutive overtime pay */
				non_premium_overtime_pay?: number | null;
				/** Holiday hours */
				holiday_hours?: number | null;
				/** Holiday pay */
				holiday_pay?: number | null;
				/** Compliance exceptions pay */
				compliance_exceptions_pay?: number | null;
				/** Total hours */
				total_hours?: number | null;
				/** Total pay */
				total_pay?: number | null;
				/** Tips declared by employee through 7punches */
				total_tips?: number | null;
				/** Cash tips */
				cash_tips?: number | null;
				/** Credit card tips */
				credit_card_tips?: number | null;
				/** DEPRECATED - same value as credit_card_tips */
				total_payment_tips?: number | null;
				/** Declared tips either from 7punches or POS */
				declared_tips?: number | null;
				/** Declared tips from POS */
				pos_declared_tips?: number | null;
				/** Autogratuity */
				auto_gratuity?: number | null;
				/** Withheld CC amount */
				withheld_cc_amount?: number | null;
				/** Tip in amount */
				tip_in?: number | null;
				/** Tip out amount */
				tip_out?: number | null;
				/** Earned Tips */
				earned_tips?: number | null;
				/** Tips that have been paid by employer */
				tips_paid?: number | null;
				/** Tips that have been paid on shift */
				tips_paid_on_shift?: number | null;
				/** Tips that have been paid through tip payouts */
				tips_paid_on_payouts?: number | null;
				/** Tips owed that have not been paid by employer */
				tips_to_be_paid?: number | null;
			} | null;
			/** Whether employee is salaried during the entire date range of the report */
			salaried?: boolean | null;
		}> | null;
		/** Whether compliance exceptions and their costs should be shown */
		show_exception_costs?: boolean | null;
		/** Whether tips from integrations should be shown */
		tip_tracking_enabled?: boolean | null;
		/** Whether we should render the tips column */
		show_tips?: boolean | null;
		/** Hours and pay info for a shift or group of shifts */
		total?: {
			/** Regular hours */
			regular_hours?: number | null;
			/** Regular pay */
			regular_pay?: number | null;
			/** Overtime hours */
			overtime_hours?: number | null;
			/** Premium / Double overtime hours */
			premium_overtime_hours?: number | null;
			/** Daily + Weekly + Consecutive overtime hours */
			non_premium_overtime_hours?: number | null;
			/** Overtime pay */
			overtime_pay?: number | null;
			/** Premium / Double overtime pay */
			premium_overtime_pay?: number | null;
			/** Daily + Weekly + Consecutive overtime pay */
			non_premium_overtime_pay?: number | null;
			/** Holiday hours */
			holiday_hours?: number | null;
			/** Holiday pay */
			holiday_pay?: number | null;
			/** Compliance exceptions pay */
			compliance_exceptions_pay?: number | null;
			/** Total hours */
			total_hours?: number | null;
			/** Total pay */
			total_pay?: number | null;
			/** Tips declared by employee through 7punches */
			total_tips?: number | null;
			/** Cash tips */
			cash_tips?: number | null;
			/** Credit card tips */
			credit_card_tips?: number | null;
			/** DEPRECATED - same value as credit_card_tips */
			total_payment_tips?: number | null;
			/** Declared tips either from 7punches or POS */
			declared_tips?: number | null;
			/** Declared tips from POS */
			pos_declared_tips?: number | null;
			/** Autogratuity */
			auto_gratuity?: number | null;
			/** Withheld CC amount */
			withheld_cc_amount?: number | null;
			/** Tip in amount */
			tip_in?: number | null;
			/** Tip out amount */
			tip_out?: number | null;
			/** Earned Tips */
			earned_tips?: number | null;
			/** Tips that have been paid by employer */
			tips_paid?: number | null;
			/** Tips that have been paid on shift */
			tips_paid_on_shift?: number | null;
			/** Tips that have been paid through tip payouts */
			tips_paid_on_payouts?: number | null;
			/** Tips owed that have not been paid by employer */
			tips_to_be_paid?: number | null;
		} | null;
		/** Start date of report date range */
		start?: string | null;
		/** End date of report date range */
		end?: string | null;
	};
	'revenueCenters.get': SevenshiftsPosRevenueCenterItem;
	'revenueCenters.list': SevenshiftsPosRevenueCenterPaginated;
	'revenueCenters.upsert': SevenshiftsPosRevenueCenterItem;
	'roleAssignments.create': {
		object?: string | null;
		data?: {
			/** Role ID */
			role_id?: number | null;
			/** Location ID */
			location_id?: number | null;
			/** Department ID */
			department_id?: number | null;
			/** Role name */
			name?: string | null;
			/** If true this will be the primary role for the user */
			is_primary?: boolean | null;
			skill_level?: number | null;
			sort?: number | null;
		} | null;
	};
	'roleAssignments.createMany': {
		object?: string | null;
		data?: {
			user_roles?: Array<{
				user_id?: number | null;
				/** Role ID */
				role_id?: number | null;
				/** Location ID */
				location_id?: number | null;
				/** Department ID */
				department_id?: number | null;
				/** Role name */
				name?: string | null;
				/** If true this will be the primary role for the user */
				is_primary?: boolean | null;
				skill_level?: number | null;
				sort?: number | null;
			}> | null;
			exceptions?: Array<{
				user_id?: number | null;
				reason?: string | null;
			}> | null;
		} | null;
	};
	'roleAssignments.delete': {
		/** Sevenshifts accepted the call; it answered with no body. */
		success: true;
	};
	'roleAssignments.list': {
		object?: string | null;
		data?: Array<{
			/** Role ID */
			role_id?: number | null;
			/** Location ID */
			location_id?: number | null;
			/** Department ID */
			department_id?: number | null;
			/** Role name */
			name?: string | null;
			/** If true this will be the primary role for the user */
			is_primary?: boolean | null;
			skill_level?: number | null;
			sort?: number | null;
		}> | null;
	};
	'roleAssignments.update': {
		object?: string | null;
		data?: {
			/** Role ID */
			role_id?: number | null;
			/** Location ID */
			location_id?: number | null;
			/** Department ID */
			department_id?: number | null;
			/** Role name */
			name?: string | null;
			/** If true this will be the primary role for the user */
			is_primary?: boolean | null;
			skill_level?: number | null;
			sort?: number | null;
		} | null;
	};
	'roles.create': {
		object?: string | null;
		data?: {
			/** Role ID */
			id?: number | null;
			/** Company ID */
			company_id?: number | null;
			/** Location ID */
			location_id?: number | null;
			/** Department ID */
			department_id?: number | null;
			/** Hex colour adapted for light mode backgrounds via WCAG contrast adjustment */
			color?: string | null;
			/** The number of stations this role contains */
			num_stations?: number | null;
			/** Role name */
			name?: string | null;
			/** Job code */
			job_code?: string | null;
			/** The order in which the roles will be listed in the web app */
			sort?: number | null;
			stations?: Array<{
				/** Station ID */
				id?: number | null;
				station_number?: number | null;
				/** The name of this station */
				name?: string | null;
			}> | null;
			/** The ISO8601 date and time in UTC when the role was created */
			created?: string | null;
			/** The ISO8601 date and time in UTC when the role was modified */
			modified?: string | null;
			/** When true, role is tipped. Otherwise the role is non tipped */
			is_tipped_role?: boolean | null;
			/** Color code */
			color_code?: string | null;
			/** Hex colour adapted for dark mode backgrounds via WCAG contrast adjustment */
			color_dark?: string | null;
		} | null;
	};
	'roles.delete': {
		/** Sevenshifts accepted the call; it answered with no body. */
		success: true;
	};
	'roles.get': {
		object?: string | null;
		data?: {
			/** Role ID */
			id?: number | null;
			/** Company ID */
			company_id?: number | null;
			/** Location ID */
			location_id?: number | null;
			/** Department ID */
			department_id?: number | null;
			/** Hex colour adapted for light mode backgrounds via WCAG contrast adjustment */
			color?: string | null;
			/** The number of stations this role contains */
			num_stations?: number | null;
			/** Role name */
			name?: string | null;
			/** Job code */
			job_code?: string | null;
			/** The order in which the roles will be listed in the web app */
			sort?: number | null;
			stations?: Array<{
				/** Station ID */
				id?: number | null;
				station_number?: number | null;
				/** The name of this station */
				name?: string | null;
			}> | null;
			/** The ISO8601 date and time in UTC when the role was created */
			created?: string | null;
			/** The ISO8601 date and time in UTC when the role was modified */
			modified?: string | null;
			/** When true, role is tipped. Otherwise the role is non tipped */
			is_tipped_role?: boolean | null;
			/** Color code */
			color_code?: string | null;
			/** Hex colour adapted for dark mode backgrounds via WCAG contrast adjustment */
			color_dark?: string | null;
		} | null;
	};
	'roles.list': {
		object?: string | null;
		data?: Array<{
			/** Role ID */
			id?: number | null;
			/** Company ID */
			company_id?: number | null;
			/** Location ID */
			location_id?: number | null;
			/** Department ID */
			department_id?: number | null;
			/** Hex colour adapted for light mode backgrounds via WCAG contrast adjustment */
			color?: string | null;
			/** The number of stations this role contains */
			num_stations?: number | null;
			/** Role name */
			name?: string | null;
			/** Job code */
			job_code?: string | null;
			/** The order in which the roles will be listed in the web app */
			sort?: number | null;
			stations?: Array<{
				/** Station ID */
				id?: number | null;
				station_number?: number | null;
				/** The name of this station */
				name?: string | null;
			}> | null;
			/** The ISO8601 date and time in UTC when the role was created */
			created?: string | null;
			/** The ISO8601 date and time in UTC when the role was modified */
			modified?: string | null;
			/** When true, role is tipped. Otherwise the role is non tipped */
			is_tipped_role?: boolean | null;
			/** Color code */
			color_code?: string | null;
			/** Hex colour adapted for dark mode backgrounds via WCAG contrast adjustment */
			color_dark?: string | null;
		}> | null;
		meta?: {
			cursor?: {
				/** The current cursor. */
				current?: string | null;
				/** A cursor for navigating to the previous page. */
				prev?: string | null;
				/** A cursor for navigating to the next page. */
				next?: string | null;
				/** The total items in the current cursor. */
				count?: number | null;
			} | null;
		} | null;
	};
	'roles.update': {
		object?: string | null;
		data?: {
			/** Role ID */
			id?: number | null;
			/** Company ID */
			company_id?: number | null;
			/** Location ID */
			location_id?: number | null;
			/** Department ID */
			department_id?: number | null;
			/** Hex colour adapted for light mode backgrounds via WCAG contrast adjustment */
			color?: string | null;
			/** The number of stations this role contains */
			num_stations?: number | null;
			/** Role name */
			name?: string | null;
			/** Job code */
			job_code?: string | null;
			/** The order in which the roles will be listed in the web app */
			sort?: number | null;
			stations?: Array<{
				/** Station ID */
				id?: number | null;
				station_number?: number | null;
				/** The name of this station */
				name?: string | null;
			}> | null;
			/** The ISO8601 date and time in UTC when the role was created */
			created?: string | null;
			/** The ISO8601 date and time in UTC when the role was modified */
			modified?: string | null;
			/** When true, role is tipped. Otherwise the role is non tipped */
			is_tipped_role?: boolean | null;
			/** Color code */
			color_code?: string | null;
			/** Hex colour adapted for dark mode backgrounds via WCAG contrast adjustment */
			color_dark?: string | null;
		} | null;
	};
	'salesCategories.get': SevenshiftsPosSalesCategoryItem;
	'salesCategories.list': SevenshiftsPosSalesCategoryPaginated;
	'salesCategories.upsert': SevenshiftsPosSalesCategoryItem;
	'scheduledShifts.list': {
		object?: string | null;
		data?: Array<{
			id?: number | null;
			location_id?: number | null;
			user_id?: number | null;
			department_id?: number | null;
			role_id?: number | null;
			station_id?: number | null;
			station_name?: string | null;
			start?: string | null;
			end?: string | null;
			close?: boolean | null;
			business_decline?: boolean | null;
			notes?: string | null;
			publish_status?: string | null;
			open?: boolean | null;
			attendance_status?: string | null;
			company_id?: number | null;
		}> | null;
	};
	'shiftFeedback.list': {
		object?: string | null;
		data?: Array<{
			/** ID for the shift feedback */
			id?: number | null;
			/** Location ID */
			location_id?: number | null;
			/** Department ID */
			department_id?: number | null;
			/** Role ID */
			role_id?: number | null;
			/** Shift start time */
			start?: string | null;
			/** Shift end time */
			end?: string | null;
			/** Shift ID */
			shift_id?: number | null;
			/** User ID */
			user_id?: number | null;
			/** If the user was notified to provide shift feedback */
			notified?: boolean | null;
			/** Rating of the shift */
			rating?: number | null;
			/** Comments about the shift */
			comments?: string | null;
			/** If the shift feedback request was dismissed */
			dismissed?: boolean | null;
			/** Station name */
			station_name?: string | null;
		}> | null;
		meta?: {
			cursor?: {
				/** The current cursor. */
				current?: string | null;
				/** A cursor for navigating to the previous page. */
				prev?: string | null;
				/** A cursor for navigating to the next page. */
				next?: string | null;
				/** The total items in the current cursor. */
				count?: number | null;
			} | null;
		} | null;
	};
	'shifts.create': {
		object?: string | null;
		data?: {
			/** Shift ID */
			id?: number | null;
			/** User ID */
			user_id?: number | null;
			/** Start date time of the shift. UTC in ISO8601 format */
			start?: string | null;
			/** End date time of the shift. UTC in ISO8601 format */
			end?: string | null;
			/** If true the shift ends at closing time. If set end is not used. */
			close?: boolean | null;
			/** If true the shift ends at business decline. */
			business_decline?: boolean | null;
			/** Read Only. The hourly wage for this shift. In cents. */
			hourly_wage?: number | null;
			/** Department ID. Required if the location uses departments. */
			department_id?: number | null;
			/** The ID of the location that the shift is assigned to. */
			location_id?: number | null;
			/** Role ID. Required if the location uses roles. */
			role_id?: number | null;
			/** Notes displayed on a shift */
			notes?: string | null;
			/** Whether or not the shift is a draft shift. Draft shifts are shifts that have not yet been published. */
			draft?: boolean | null;
			/** Whether or not the individual assigned to the shift has been notified of the shifts existence. */
			notified?: boolean | null;
			/** If true the shift is not assigned to any user. Open shifts can be requested by users. */
			open?: boolean | null;
			/** Shifts in a template that could not be assigned to any eligible employees. */
			unassigned?: boolean | null;
			/** Specify the minimum user skill level required for the shift. Levels 1 - beginner, 2 - intermediate, 3 - Experienced. */
			unassigned_skill_level?: number | null;
			/** Specifies the scope of who can pick up the shift. */
			open_offer_type?: string | null;
			/** Specified shift flags to track employee attendance */
			attendance_status?: string | null;
			/** Custom shift flag assigned to this shift, present when attendance_status is 'custom' */
			custom_flag?: {
				id?: number | null;
				name?: string | null;
				color?: string | null;
			} | null;
			/** Current publication status of the shift */
			publish_status?: string | null;
			/** Specify the grace minutes they can clock-in late. */
			late_minuets?: number | null;
			/** The created date of the shift in UTC */
			created?: string | null;
			/** The last modified date of the shift in UTC */
			modified?: string | null;
			/** Whether or not this shift is deleted. */
			deleted?: boolean | null;
			/** Whether or not this shift is soft-deleted. */
			soft_deleted?: string | null;
			/** Station Number */
			station?: number | null;
			/** Station name */
			station_name?: string | null;
			/** Station id */
			station_id?: number | null;
			/** Breaks on the shift */
			breaks?: Array<{
				/** Break ID */
				id?: number | null;
				/** Shift ID */
				shift_id?: number | null;
				/** Start date time of the break. UTC in ISO8601 format. */
				start?: string | null;
				/** End date time of the break. UTC in ISO8601 format. */
				end?: string | null;
				/** Break type name */
				name?: string | null;
				/** Break type length in minutes */
				length?: number | null;
				/** Break type ID */
				break_type_id?: number | null;
				/** Break type paid or unpaid */
				type?: string | null;
			}> | null;
		} | null;
	};
	'shifts.delete': {
		/** Sevenshifts accepted the call; it answered with no body. */
		success: true;
	};
	'shifts.get': {
		object?: string | null;
		data?: {
			/** Shift ID */
			id?: number | null;
			/** User ID */
			user_id?: number | null;
			/** Start date time of the shift. UTC in ISO8601 format */
			start?: string | null;
			/** End date time of the shift. UTC in ISO8601 format */
			end?: string | null;
			/** If true the shift ends at closing time. If set end is not used. */
			close?: boolean | null;
			/** If true the shift ends at business decline. */
			business_decline?: boolean | null;
			/** Read Only. The hourly wage for this shift. In cents. */
			hourly_wage?: number | null;
			/** Department ID. Required if the location uses departments. */
			department_id?: number | null;
			/** The ID of the location that the shift is assigned to. */
			location_id?: number | null;
			/** Role ID. Required if the location uses roles. */
			role_id?: number | null;
			/** Notes displayed on a shift */
			notes?: string | null;
			/** Whether or not the shift is a draft shift. Draft shifts are shifts that have not yet been published. */
			draft?: boolean | null;
			/** Whether or not the individual assigned to the shift has been notified of the shifts existence. */
			notified?: boolean | null;
			/** If true the shift is not assigned to any user. Open shifts can be requested by users. */
			open?: boolean | null;
			/** Shifts in a template that could not be assigned to any eligible employees. */
			unassigned?: boolean | null;
			/** Specify the minimum user skill level required for the shift. Levels 1 - beginner, 2 - intermediate, 3 - Experienced. */
			unassigned_skill_level?: number | null;
			/** Specifies the scope of who can pick up the shift. */
			open_offer_type?: string | null;
			/** Specified shift flags to track employee attendance */
			attendance_status?: string | null;
			/** Custom shift flag assigned to this shift, present when attendance_status is 'custom' */
			custom_flag?: {
				id?: number | null;
				name?: string | null;
				color?: string | null;
			} | null;
			/** Current publication status of the shift */
			publish_status?: string | null;
			/** Specify the grace minutes they can clock-in late. */
			late_minuets?: number | null;
			/** The created date of the shift in UTC */
			created?: string | null;
			/** The last modified date of the shift in UTC */
			modified?: string | null;
			/** Whether or not this shift is deleted. */
			deleted?: boolean | null;
			/** Whether or not this shift is soft-deleted. */
			soft_deleted?: string | null;
			/** Station Number */
			station?: number | null;
			/** Station name */
			station_name?: string | null;
			/** Station id */
			station_id?: number | null;
			/** Breaks on the shift */
			breaks?: Array<{
				/** Break ID */
				id?: number | null;
				/** Shift ID */
				shift_id?: number | null;
				/** Start date time of the break. UTC in ISO8601 format. */
				start?: string | null;
				/** End date time of the break. UTC in ISO8601 format. */
				end?: string | null;
				/** Break type name */
				name?: string | null;
				/** Break type length in minutes */
				length?: number | null;
				/** Break type ID */
				break_type_id?: number | null;
				/** Break type paid or unpaid */
				type?: string | null;
			}> | null;
		} | null;
	};
	'shifts.list': {
		object?: string | null;
		data?: Array<{
			/** Shift ID */
			id?: number | null;
			/** User ID */
			user_id?: number | null;
			/** Start date time of the shift. UTC in ISO8601 format */
			start?: string | null;
			/** End date time of the shift. UTC in ISO8601 format */
			end?: string | null;
			/** If true the shift ends at closing time. If set end is not used. */
			close?: boolean | null;
			/** If true the shift ends at business decline. */
			business_decline?: boolean | null;
			/** Read Only. The hourly wage for this shift. In cents. */
			hourly_wage?: number | null;
			/** Department ID. Required if the location uses departments. */
			department_id?: number | null;
			/** The ID of the location that the shift is assigned to. */
			location_id?: number | null;
			/** Role ID. Required if the location uses roles. */
			role_id?: number | null;
			/** Notes displayed on a shift */
			notes?: string | null;
			/** Whether or not the shift is a draft shift. Draft shifts are shifts that have not yet been published. */
			draft?: boolean | null;
			/** Whether or not the individual assigned to the shift has been notified of the shifts existence. */
			notified?: boolean | null;
			/** If true the shift is not assigned to any user. Open shifts can be requested by users. */
			open?: boolean | null;
			/** Shifts in a template that could not be assigned to any eligible employees. */
			unassigned?: boolean | null;
			/** Specify the minimum user skill level required for the shift. Levels 1 - beginner, 2 - intermediate, 3 - Experienced. */
			unassigned_skill_level?: number | null;
			/** Specifies the scope of who can pick up the shift. */
			open_offer_type?: string | null;
			/** Specified shift flags to track employee attendance */
			attendance_status?: string | null;
			/** Custom shift flag assigned to this shift, present when attendance_status is 'custom' */
			custom_flag?: {
				id?: number | null;
				name?: string | null;
				color?: string | null;
			} | null;
			/** Current publication status of the shift */
			publish_status?: string | null;
			/** Specify the grace minutes they can clock-in late. */
			late_minuets?: number | null;
			/** The created date of the shift in UTC */
			created?: string | null;
			/** The last modified date of the shift in UTC */
			modified?: string | null;
			/** Whether or not this shift is deleted. */
			deleted?: boolean | null;
			/** Whether or not this shift is soft-deleted. */
			soft_deleted?: string | null;
			/** Station Number */
			station?: number | null;
			/** Station name */
			station_name?: string | null;
			/** Station id */
			station_id?: number | null;
			/** Breaks on the shift */
			breaks?: Array<{
				/** Break ID */
				id?: number | null;
				/** Shift ID */
				shift_id?: number | null;
				/** Start date time of the break. UTC in ISO8601 format. */
				start?: string | null;
				/** End date time of the break. UTC in ISO8601 format. */
				end?: string | null;
				/** Break type name */
				name?: string | null;
				/** Break type length in minutes */
				length?: number | null;
				/** Break type ID */
				break_type_id?: number | null;
				/** Break type paid or unpaid */
				type?: string | null;
			}> | null;
		}> | null;
		meta?: {
			cursor?: {
				/** The current cursor. */
				current?: string | null;
				/** A cursor for navigating to the previous page. */
				prev?: string | null;
				/** A cursor for navigating to the next page. */
				next?: string | null;
				/** The total items in the current cursor. */
				count?: number | null;
			} | null;
		} | null;
	};
	'shifts.update': {
		object?: string | null;
		data?: {
			/** Shift ID */
			id?: number | null;
			/** User ID */
			user_id?: number | null;
			/** Start date time of the shift. UTC in ISO8601 format */
			start?: string | null;
			/** End date time of the shift. UTC in ISO8601 format */
			end?: string | null;
			/** If true the shift ends at closing time. If set end is not used. */
			close?: boolean | null;
			/** If true the shift ends at business decline. */
			business_decline?: boolean | null;
			/** Read Only. The hourly wage for this shift. In cents. */
			hourly_wage?: number | null;
			/** Department ID. Required if the location uses departments. */
			department_id?: number | null;
			/** The ID of the location that the shift is assigned to. */
			location_id?: number | null;
			/** Role ID. Required if the location uses roles. */
			role_id?: number | null;
			/** Notes displayed on a shift */
			notes?: string | null;
			/** Whether or not the shift is a draft shift. Draft shifts are shifts that have not yet been published. */
			draft?: boolean | null;
			/** Whether or not the individual assigned to the shift has been notified of the shifts existence. */
			notified?: boolean | null;
			/** If true the shift is not assigned to any user. Open shifts can be requested by users. */
			open?: boolean | null;
			/** Shifts in a template that could not be assigned to any eligible employees. */
			unassigned?: boolean | null;
			/** Specify the minimum user skill level required for the shift. Levels 1 - beginner, 2 - intermediate, 3 - Experienced. */
			unassigned_skill_level?: number | null;
			/** Specifies the scope of who can pick up the shift. */
			open_offer_type?: string | null;
			/** Specified shift flags to track employee attendance */
			attendance_status?: string | null;
			/** Custom shift flag assigned to this shift, present when attendance_status is 'custom' */
			custom_flag?: {
				id?: number | null;
				name?: string | null;
				color?: string | null;
			} | null;
			/** Current publication status of the shift */
			publish_status?: string | null;
			/** Specify the grace minutes they can clock-in late. */
			late_minuets?: number | null;
			/** The created date of the shift in UTC */
			created?: string | null;
			/** The last modified date of the shift in UTC */
			modified?: string | null;
			/** Whether or not this shift is deleted. */
			deleted?: boolean | null;
			/** Whether or not this shift is soft-deleted. */
			soft_deleted?: string | null;
			/** Station Number */
			station?: number | null;
			/** Station name */
			station_name?: string | null;
			/** Station id */
			station_id?: number | null;
			/** Breaks on the shift */
			breaks?: Array<{
				/** Break ID */
				id?: number | null;
				/** Shift ID */
				shift_id?: number | null;
				/** Start date time of the break. UTC in ISO8601 format. */
				start?: string | null;
				/** End date time of the break. UTC in ISO8601 format. */
				end?: string | null;
				/** Break type name */
				name?: string | null;
				/** Break type length in minutes */
				length?: number | null;
				/** Break type ID */
				break_type_id?: number | null;
				/** Break type paid or unpaid */
				type?: string | null;
			}> | null;
		} | null;
	};
	'status.update': {
		/** Sevenshifts accepted the call; it answered with no body. */
		success: true;
	};
	'taskListTemplates.create': {
		object?: string | null;
		data?: {
			id?: number | null;
			company_id?: number | null;
			uuid?: string | null;
			title?: string | null;
			description?: string | null;
			status?: number | null;
			due?: string | null;
			created?: string | null;
			activated_at?: string | null;
			task_templates?: Array<{
				uuid?: string | null;
				title?: string | null;
				description?: string | null;
				sort?: number | null;
				created?: string | null;
				task_completion?: {
					type?: string | null;
					primitive_type?: string | null;
					unit?: string | null;
				} | null;
			}> | null;
			assignments?: Array<{
				location_id?: number | null;
				department_id?: number | null;
				role_id?: number | null;
				user_id?: number | null;
			}> | null;
			/** recurrence rules as defined by the RFC 5545 spec */
			recurrence?: string | null;
			time_frame?: {
				/** The time when this task starts */
				start?: string | null;
				/** The time when this task ends */
				end?: string | null;
			} | null;
		} | null;
	};
	'taskListTemplates.delete': {
		/** Sevenshifts accepted the call; it answered with no body. */
		success: true;
	};
	'taskListTemplates.get': {
		object?: string | null;
		data?: {
			id?: number | null;
			company_id?: number | null;
			uuid?: string | null;
			title?: string | null;
			description?: string | null;
			status?: number | null;
			due?: string | null;
			created?: string | null;
			activated_at?: string | null;
			task_templates?: Array<{
				uuid?: string | null;
				title?: string | null;
				description?: string | null;
				sort?: number | null;
				created?: string | null;
				task_completion?: {
					type?: string | null;
					primitive_type?: string | null;
					unit?: string | null;
				} | null;
			}> | null;
			assignments?: Array<{
				location_id?: number | null;
				department_id?: number | null;
				role_id?: number | null;
				user_id?: number | null;
			}> | null;
			/** recurrence rules as defined by the RFC 5545 spec */
			recurrence?: string | null;
			time_frame?: {
				/** The time when this task starts */
				start?: string | null;
				/** The time when this task ends */
				end?: string | null;
			} | null;
		} | null;
	};
	'taskListTemplates.list': {
		object?: string | null;
		data?: Array<{
			id?: number | null;
			company_id?: number | null;
			uuid?: string | null;
			title?: string | null;
			description?: string | null;
			status?: number | null;
			due?: string | null;
			created?: string | null;
			activated_at?: string | null;
			task_templates?: Array<{
				uuid?: string | null;
				title?: string | null;
				description?: string | null;
				sort?: number | null;
				created?: string | null;
				task_completion?: {
					type?: string | null;
					primitive_type?: string | null;
					unit?: string | null;
				} | null;
			}> | null;
			assignments?: Array<{
				location_id?: number | null;
				department_id?: number | null;
				role_id?: number | null;
				user_id?: number | null;
			}> | null;
			/** recurrence rules as defined by the RFC 5545 spec */
			recurrence?: string | null;
			time_frame?: {
				/** The time when this task starts */
				start?: string | null;
				/** The time when this task ends */
				end?: string | null;
			} | null;
		}> | null;
		meta?: {
			cursor?: {
				/** The current cursor. */
				current?: string | null;
				/** A cursor for navigating to the previous page. */
				prev?: string | null;
				/** A cursor for navigating to the next page. */
				next?: string | null;
				/** The total items in the current cursor. */
				count?: number | null;
			} | null;
		} | null;
	};
	'taskListTemplates.update': {
		object?: string | null;
		data?: {
			id?: number | null;
			company_id?: number | null;
			uuid?: string | null;
			title?: string | null;
			description?: string | null;
			status?: number | null;
			due?: string | null;
			created?: string | null;
			activated_at?: string | null;
			task_templates?: Array<{
				uuid?: string | null;
				title?: string | null;
				description?: string | null;
				sort?: number | null;
				created?: string | null;
				task_completion?: {
					type?: string | null;
					primitive_type?: string | null;
					unit?: string | null;
				} | null;
			}> | null;
			assignments?: Array<{
				location_id?: number | null;
				department_id?: number | null;
				role_id?: number | null;
				user_id?: number | null;
			}> | null;
			/** recurrence rules as defined by the RFC 5545 spec */
			recurrence?: string | null;
			time_frame?: {
				/** The time when this task starts */
				start?: string | null;
				/** The time when this task ends */
				end?: string | null;
			} | null;
		} | null;
	};
	'taskLists.get': {
		object?: string | null;
		data?: {
			id?: number | null;
			task_list_template_uuid?: string | null;
			title?: string | null;
			description?: string | null;
			start?: string | null;
			due?: string | null;
			due_date?: {
				start?: string | null;
				end?: string | null;
			} | null;
			tasks?: Array<{
				id?: number | null;
				task_template_uuid?: string | null;
				title?: string | null;
				description?: string | null;
				user_id?: number | null;
				completed_at?: string | null;
				tags?: Array<{
					uuid?: string | null;
					user_id?: number | null;
					task_id?: number | null;
				}> | null;
				task_completion?: {
					type?: string | null;
					primitive_type?: string | null;
					unit?: string | null;
				} | null;
				task_completion_event?: {
					user_id?: number | null;
					completed_at?: string | null;
					completion_value?: string | null;
				} | null;
			}> | null;
			recurrence?: {
				interval?: string | null;
				/** recurrence rules as defined by the RFC 5545 spec */
				rrule?: string | null;
			} | null;
			assignments?: Array<{
				company_id?: number | null;
				location_id?: number | null;
				department_id?: number | null;
				role_id?: number | null;
				user_id?: number | null;
			}> | null;
			time_frame?: {
				/** The time when this task starts */
				start?: string | null;
				/** The time when this task ends */
				end?: string | null;
				/** The date and time when this task starts */
				start_time?: string | null;
				/** The date and time when this task ends */
				end_time?: string | null;
			} | null;
		} | null;
	};
	'taskLists.getDailySummary': {
		object?: string | null;
		data?: {
			total_completed_percentage?: number | null;
			total_in_progress_percentage?: number | null;
			total_incomplete_percentage?: number | null;
			report_time?: string | null;
			/** A date with YYYY-MM-DD format */
			date?: string | null;
			has_recent_task_completed?: boolean | null;
			task_lists?: Array<{
				id?: number | null;
				title?: string | null;
				description?: string | null;
				completion_status?: string | null;
				total_tasks_completed?: number | null;
				total_tasks?: number | null;
				completion_percentage?: number | null;
				/** True when the task list's due time is before `report_time`. */
				is_overdue?: boolean | null;
				/** Whole minutes elapsed since the due time. `null` when not overdue. */
				minutes_overdue?: number | null;
				/** Whole minutes remaining until the due time. `null` when already overdue. */
				minutes_until_due?: number | null;
				/** Names of departments assigned to the task list. `null` when no department assignments exist. */
				departments?: Array<string> | null;
				/** Names of roles assigned to the task list. `null` when no role assignments exist. */
				roles?: Array<string> | null;
			}> | null;
		} | null;
	};
	'taskLists.list': {
		object?: string | null;
		data?: Array<{
			id?: number | null;
			task_list_template_uuid?: string | null;
			title?: string | null;
			description?: string | null;
			start?: string | null;
			due?: string | null;
			due_date?: {
				start?: string | null;
				end?: string | null;
			} | null;
			tasks?: Array<{
				id?: number | null;
				task_template_uuid?: string | null;
				title?: string | null;
				description?: string | null;
				user_id?: number | null;
				completed_at?: string | null;
				tags?: Array<{
					uuid?: string | null;
					user_id?: number | null;
					task_id?: number | null;
				}> | null;
				task_completion?: {
					type?: string | null;
					primitive_type?: string | null;
					unit?: string | null;
				} | null;
				task_completion_event?: {
					user_id?: number | null;
					completed_at?: string | null;
					completion_value?: string | null;
				} | null;
			}> | null;
			recurrence?: {
				interval?: string | null;
				/** recurrence rules as defined by the RFC 5545 spec */
				rrule?: string | null;
			} | null;
			assignments?: Array<{
				company_id?: number | null;
				location_id?: number | null;
				department_id?: number | null;
				role_id?: number | null;
				user_id?: number | null;
			}> | null;
			time_frame?: {
				/** The time when this task starts */
				start?: string | null;
				/** The time when this task ends */
				end?: string | null;
				/** The date and time when this task starts */
				start_time?: string | null;
				/** The date and time when this task ends */
				end_time?: string | null;
			} | null;
		}> | null;
	};
	'taskManagementSettings.get': {
		object?: string | null;
		data?: {
			id?: number | null;
			company_id?: number | null;
			enabled?: boolean | null;
			prompted_auto_assign_ids?: boolean | null;
			has_created_list?: boolean | null;
			can_use_task_management?: boolean | null;
			employee_login?: boolean | null;
			employee_reminder?: boolean | null;
			overdue_alert?: boolean | null;
		} | null;
	};
	'taskTags.create': {
		/** Sevenshifts accepted the call; it answered with no body. */
		success: true;
	};
	'taskTags.deleteMany': {
		/** Sevenshifts accepted the call; it answered with no body. */
		success: true;
	};
	'tasks.clear': {
		object?: string | null;
		data?: {
			id?: number | null;
			task_template_uuid?: string | null;
			title?: string | null;
			description?: string | null;
			user_id?: number | null;
			completed_at?: string | null;
			tags?: Array<{
				uuid?: string | null;
				user_id?: number | null;
				task_id?: number | null;
			}> | null;
			task_completion?: {
				type?: string | null;
				primitive_type?: string | null;
				unit?: string | null;
			} | null;
			task_completion_event?: {
				user_id?: number | null;
				completed_at?: string | null;
				completion_value?: string | null;
			} | null;
		} | null;
	};
	'tasks.complete': {
		object?: string | null;
		data?: {
			id?: number | null;
			task_template_uuid?: string | null;
			title?: string | null;
			description?: string | null;
			user_id?: number | null;
			completed_at?: string | null;
			tags?: Array<{
				uuid?: string | null;
				user_id?: number | null;
				task_id?: number | null;
			}> | null;
			task_completion?: {
				type?: string | null;
				primitive_type?: string | null;
				unit?: string | null;
			} | null;
			task_completion_event?: {
				user_id?: number | null;
				completed_at?: string | null;
				completion_value?: string | null;
			} | null;
		} | null;
	};
	'timeOff.approve': {
		id?: number | null;
		user_id?: number | null;
		company_id?: number | null;
		from_date?: string | null;
		to_date?: string | null;
		partial?: boolean | null;
		partial_from?: string | null;
		partial_to?: string | null;
		comments?: string | null;
		status?: number | null;
		status_action_user_id?: number | null;
		status_action_message?: string | null;
		category?: string | null;
		created?: string | null;
		amount_of_hours?: number | null;
		hours?: Array<{
			date?: string | null;
			hours?: number | null;
		}> | null;
	};
	'timeOff.create': {
		id?: number | null;
		user_id?: number | null;
		company_id?: number | null;
		from_date?: string | null;
		to_date?: string | null;
		partial?: boolean | null;
		partial_from?: string | null;
		partial_to?: string | null;
		comments?: string | null;
		status?: number | null;
		status_action_user_id?: number | null;
		status_action_message?: string | null;
		category?: string | null;
		created?: string | null;
		amount_of_hours?: number | null;
		hours?: Array<{
			date?: string | null;
			hours?: number | null;
		}> | null;
	};
	'timeOff.decline': {
		id?: number | null;
		user_id?: number | null;
		company_id?: number | null;
		from_date?: string | null;
		to_date?: string | null;
		partial?: boolean | null;
		partial_from?: string | null;
		partial_to?: string | null;
		comments?: string | null;
		status?: number | null;
		status_action_user_id?: number | null;
		status_action_message?: string | null;
		category?: string | null;
		created?: string | null;
		amount_of_hours?: number | null;
		hours?: Array<{
			date?: string | null;
			hours?: number | null;
		}> | null;
	};
	'timeOff.delete': {
		/** Sevenshifts accepted the call; it answered with no body. */
		success: true;
	};
	'timeOff.get': {
		id?: number | null;
		user_id?: number | null;
		company_id?: number | null;
		from_date?: string | null;
		to_date?: string | null;
		partial?: boolean | null;
		partial_from?: string | null;
		partial_to?: string | null;
		comments?: string | null;
		status?: number | null;
		status_action_user_id?: number | null;
		status_action_message?: string | null;
		category?: string | null;
		created?: string | null;
		amount_of_hours?: number | null;
		hours?: Array<{
			date?: string | null;
			hours?: number | null;
		}> | null;
	};
	'timeOff.getTotalHours': {
		data?: Array<{
			user_id?: number | null;
			category?: string | null;
			hours?: number | null;
		}> | null;
	};
	'timeOff.list': {
		data?: Array<{
			id?: number | null;
			user_id?: number | null;
			company_id?: number | null;
			from_date?: string | null;
			to_date?: string | null;
			partial?: boolean | null;
			partial_from?: string | null;
			partial_to?: string | null;
			comments?: string | null;
			status?: number | null;
			status_action_user_id?: number | null;
			status_action_message?: string | null;
			category?: string | null;
			created?: string | null;
			amount_of_hours?: number | null;
			hours?: Array<{
				date?: string | null;
				hours?: number | null;
			}> | null;
		}> | null;
		meta?: {
			cursor?: {
				/** The current cursor. */
				current?: string | null;
				/** A cursor for navigating to the previous page. */
				prev?: string | null;
				/** A cursor for navigating to the next page. */
				next?: string | null;
				/** The total items in the current cursor. */
				count?: number | null;
			} | null;
		} | null;
	};
	'timeOff.update': {
		id?: number | null;
		user_id?: number | null;
		company_id?: number | null;
		from_date?: string | null;
		to_date?: string | null;
		partial?: boolean | null;
		partial_from?: string | null;
		partial_to?: string | null;
		comments?: string | null;
		status?: number | null;
		status_action_user_id?: number | null;
		status_action_message?: string | null;
		category?: string | null;
		created?: string | null;
		amount_of_hours?: number | null;
		hours?: Array<{
			date?: string | null;
			hours?: number | null;
		}> | null;
	};
	'timeOffSettings.get': {
		company_id?: number | null;
		time_off_request_comment?: boolean | null;
		time_off_request_notice?: number | null;
		categories?: Array<{
			label?: string | null;
			value?: string | null;
			require_hours?: boolean | null;
			active?: boolean | null;
		}> | null;
	};
	'timeOffSettings.update': {
		company_id?: number | null;
		time_off_request_comment?: boolean | null;
		time_off_request_notice?: number | null;
		categories?: Array<{
			label?: string | null;
			value?: string | null;
			require_hours?: boolean | null;
			active?: boolean | null;
		}> | null;
	};
	'timePunches.create': {
		object?: string | null;
		data?: {
			/** Time punch ID */
			id?: number | null;
			/** Shift ID. Can be unassigned */
			shift_id?: number | null;
			/** The 7shifts ID of the user who is clocking in. */
			user_id?: number | null;
			/** If true the time punch can be edited by a manager. Set to false via POS integrations */
			editable_punch?: boolean | null;
			/** Role ID */
			role_id?: number | null;
			/** Company ID */
			company_id?: number | null;
			/** Location ID */
			location_id?: number | null;
			/** Department ID. Defaults to 0 if not defined. */
			department_id?: number | null;
			/** Calculated hourly wage. Use the users_wages endpoint value for accuracy */
			hourly_wage?: number | null;
			/** If true the time punch is approved */
			approved?: boolean | null;
			/** The start date and time when the user clocked in. Formatted as ISO8601 datetime in UTC timezone. */
			clocked_in?: string | null;
			/** The start date and time when the user clocked out. Formatted as ISO8601 datetime in UTC timezone. */
			clocked_out?: string | null;
			/** Additional notes for a shift */
			notes?: string | null;
			/** If true the time punch was auto clocked out */
			auto_clocked_out?: boolean | null;
			/** If true the time punch was clocked in offline */
			clocked_in_offline?: boolean | null;
			/** If true the time punch was clocked out offline */
			clocked_out_offline?: boolean | null;
			/** Tips declared for the shift in cents */
			tips?: number | null;
			/** The source of the time punch. 7shift apps will be web */
			pos_type?: string | null;
			breaks?: Array<{
				id?: number | null;
				user_id?: number | null;
				custom_break_id?: number | null;
				paid?: boolean | null;
				in?: string | null;
				out?: string | null;
			}> | null;
			/** The date and time when created. Formatted as ISO8601 datetime in UTC timezone. */
			created?: string | null;
			/** The date and time when last modified. Formatted as ISO8601 datetime in UTC timezone. */
			modified?: string | null;
			/** If true the time punch is deleted */
			deleted?: boolean | null;
		} | null;
	};
	'timePunches.delete': {
		/** Sevenshifts accepted the call; it answered with no body. */
		success: true;
	};
	'timePunches.get': {
		object?: string | null;
		data?: {
			/** Time punch ID */
			id?: number | null;
			/** Shift ID. Can be unassigned */
			shift_id?: number | null;
			/** The 7shifts ID of the user who is clocking in. */
			user_id?: number | null;
			/** If true the time punch can be edited by a manager. Set to false via POS integrations */
			editable_punch?: boolean | null;
			/** Role ID */
			role_id?: number | null;
			/** Company ID */
			company_id?: number | null;
			/** Location ID */
			location_id?: number | null;
			/** Department ID. Defaults to 0 if not defined. */
			department_id?: number | null;
			/** Calculated hourly wage. Use the users_wages endpoint value for accuracy */
			hourly_wage?: number | null;
			/** If true the time punch is approved */
			approved?: boolean | null;
			/** The start date and time when the user clocked in. Formatted as ISO8601 datetime in UTC timezone. */
			clocked_in?: string | null;
			/** The start date and time when the user clocked out. Formatted as ISO8601 datetime in UTC timezone. */
			clocked_out?: string | null;
			/** Additional notes for a shift */
			notes?: string | null;
			/** If true the time punch was auto clocked out */
			auto_clocked_out?: boolean | null;
			/** If true the time punch was clocked in offline */
			clocked_in_offline?: boolean | null;
			/** If true the time punch was clocked out offline */
			clocked_out_offline?: boolean | null;
			/** Tips declared for the shift in cents */
			tips?: number | null;
			/** The source of the time punch. 7shift apps will be web */
			pos_type?: string | null;
			breaks?: Array<{
				id?: number | null;
				user_id?: number | null;
				custom_break_id?: number | null;
				paid?: boolean | null;
				in?: string | null;
				out?: string | null;
			}> | null;
			/** The date and time when created. Formatted as ISO8601 datetime in UTC timezone. */
			created?: string | null;
			/** The date and time when last modified. Formatted as ISO8601 datetime in UTC timezone. */
			modified?: string | null;
			/** If true the time punch is deleted */
			deleted?: boolean | null;
		} | null;
	};
	'timePunches.list': {
		data?: Array<{
			/** Time punch ID */
			id?: number | null;
			/** Shift ID. Can be unassigned */
			shift_id?: number | null;
			/** The 7shifts ID of the user who is clocking in. */
			user_id?: number | null;
			/** If true the time punch can be edited by a manager. Set to false via POS integrations */
			editable_punch?: boolean | null;
			/** Role ID */
			role_id?: number | null;
			/** Company ID */
			company_id?: number | null;
			/** Location ID */
			location_id?: number | null;
			/** Department ID. Defaults to 0 if not defined. */
			department_id?: number | null;
			/** Calculated hourly wage. Use the users_wages endpoint value for accuracy */
			hourly_wage?: number | null;
			/** If true the time punch is approved */
			approved?: boolean | null;
			/** The start date and time when the user clocked in. Formatted as ISO8601 datetime in UTC timezone. */
			clocked_in?: string | null;
			/** The start date and time when the user clocked out. Formatted as ISO8601 datetime in UTC timezone. */
			clocked_out?: string | null;
			/** Additional notes for a shift */
			notes?: string | null;
			/** If true the time punch was auto clocked out */
			auto_clocked_out?: boolean | null;
			/** If true the time punch was clocked in offline */
			clocked_in_offline?: boolean | null;
			/** If true the time punch was clocked out offline */
			clocked_out_offline?: boolean | null;
			/** Tips declared for the shift in cents */
			tips?: number | null;
			/** The source of the time punch. 7shift apps will be web */
			pos_type?: string | null;
			breaks?: Array<{
				id?: number | null;
				user_id?: number | null;
				custom_break_id?: number | null;
				paid?: boolean | null;
				in?: string | null;
				out?: string | null;
			}> | null;
			/** The date and time when created. Formatted as ISO8601 datetime in UTC timezone. */
			created?: string | null;
			/** The date and time when last modified. Formatted as ISO8601 datetime in UTC timezone. */
			modified?: string | null;
			/** If true the time punch is deleted */
			deleted?: boolean | null;
		}> | null;
		meta?: {
			cursor?: {
				/** The current cursor. */
				current?: string | null;
				/** A cursor for navigating to the previous page. */
				prev?: string | null;
				/** A cursor for navigating to the next page. */
				next?: string | null;
				/** The total items in the current cursor. */
				count?: number | null;
			} | null;
		} | null;
		object?: string | null;
	};
	'timePunches.update': {
		object?: string | null;
		data?: {
			/** Time punch ID */
			id?: number | null;
			/** Shift ID. Can be unassigned */
			shift_id?: number | null;
			/** The 7shifts ID of the user who is clocking in. */
			user_id?: number | null;
			/** If true the time punch can be edited by a manager. Set to false via POS integrations */
			editable_punch?: boolean | null;
			/** Role ID */
			role_id?: number | null;
			/** Company ID */
			company_id?: number | null;
			/** Location ID */
			location_id?: number | null;
			/** Department ID. Defaults to 0 if not defined. */
			department_id?: number | null;
			/** Calculated hourly wage. Use the users_wages endpoint value for accuracy */
			hourly_wage?: number | null;
			/** If true the time punch is approved */
			approved?: boolean | null;
			/** The start date and time when the user clocked in. Formatted as ISO8601 datetime in UTC timezone. */
			clocked_in?: string | null;
			/** The start date and time when the user clocked out. Formatted as ISO8601 datetime in UTC timezone. */
			clocked_out?: string | null;
			/** Additional notes for a shift */
			notes?: string | null;
			/** If true the time punch was auto clocked out */
			auto_clocked_out?: boolean | null;
			/** If true the time punch was clocked in offline */
			clocked_in_offline?: boolean | null;
			/** If true the time punch was clocked out offline */
			clocked_out_offline?: boolean | null;
			/** Tips declared for the shift in cents */
			tips?: number | null;
			/** The source of the time punch. 7shift apps will be web */
			pos_type?: string | null;
			breaks?: Array<{
				id?: number | null;
				user_id?: number | null;
				custom_break_id?: number | null;
				paid?: boolean | null;
				in?: string | null;
				out?: string | null;
			}> | null;
			/** The date and time when created. Formatted as ISO8601 datetime in UTC timezone. */
			created?: string | null;
			/** The date and time when last modified. Formatted as ISO8601 datetime in UTC timezone. */
			modified?: string | null;
			/** If true the time punch is deleted */
			deleted?: boolean | null;
		} | null;
	};
	'tipPoolEntries.get': {
		object?: string | null;
		data?: Array<{
			/** Manual Entry UUID */
			uuid?: string | null;
			/** UUID for the associated Tip Pool */
			tip_pool_settings_uuid?: string | null;
			/** UUID for the associated Day Part (if any) */
			day_part_uuid?: string | null;
			/** The date of the manually entered tips */
			entry_date?: string | null;
			/** The tip amount for the given manual entry */
			tip_amount?: number | null;
			/** When this manual entry record was created */
			created?: string | null;
			/** When this manual entry record was last modified */
			modified?: string | null;
		}> | null;
	};
	'tipPoolEntries.update': {
		object?: string | null;
		data?: Array<{
			/** Manual Entry UUID */
			uuid?: string | null;
			/** UUID for the associated Tip Pool */
			tip_pool_settings_uuid?: string | null;
			/** UUID for the associated Day Part (if any) */
			day_part_uuid?: string | null;
			/** The date of the manually entered tips */
			entry_date?: string | null;
			/** The tip amount for the given manual entry */
			tip_amount?: number | null;
			/** When this manual entry record was created */
			created?: string | null;
			/** When this manual entry record was last modified */
			modified?: string | null;
		}> | null;
	};
	'tipPools.getDetails': {
		object?: string | null;
		data?: {
			/** Location ID */
			location_id?: number | null;
			location_name?: string | null;
			report_rows?: Array<{
				/** A date with YYYY-MM-DD format */
				date?: string | null;
				tip_pools?: Array<{
					/** The tip pool UUID */
					tip_pool_uuid?: string | null;
					/** The tip pool name */
					tip_pool_name?: string | null;
					/** Unassigned tips */
					unassigned_tips?: Array<
						{
							/** The net sales (in cents) */
							net_sales?: number | null;
							/** Tips from credit card (in cents) */
							cc_tips?: number | null;
							/** Tips from credit card withheld (in cents) */
							cc_tips_withheld?: number | null;
							/** Auto gratuity tips (in cents) */
							auto_grat_tips?: number | null;
							/** Tips in cash (in cents) */
							cash_tips?: number | null;
							/** Declared tips (in cents) */
							declared_tips?: number | null;
						} & {
							sales_filters?: Array<string> | null;
							/** Filtered sales in cents */
							filtered_sales?: number | null;
							/** Sales contribution percertage */
							sales_contribution_percent?: Array<number> | null;
							tips_filters?: Array<string> | null;
							/** Filtered tips in cents */
							filtered_tips?: number | null;
							/** Sales contribution percertage */
							tips_contribution_percent?: Array<number> | null;
							/** The amount of hours worked */
							hours_worked?: number | null;
							/** Tip in amount (in cents) */
							tip_in?: number | null;
							/** Tip out amount (in cents) */
							tip_out?: number | null;
						}
					> | null;
					assigned_tips?: Array<
						{
							/** The net sales (in cents) */
							net_sales?: number | null;
							/** Tips from credit card (in cents) */
							cc_tips?: number | null;
							/** Tips from credit card withheld (in cents) */
							cc_tips_withheld?: number | null;
							/** Auto gratuity tips (in cents) */
							auto_grat_tips?: number | null;
							/** Tips in cash (in cents) */
							cash_tips?: number | null;
							/** Declared tips (in cents) */
							declared_tips?: number | null;
						} & {
							sales_filters?: Array<string> | null;
							/** Filtered sales in cents */
							filtered_sales?: number | null;
							/** Sales contribution percertage */
							sales_contribution_percent?: Array<number> | null;
							tips_filters?: Array<string> | null;
							/** Filtered tips in cents */
							filtered_tips?: number | null;
							/** Sales contribution percertage */
							tips_contribution_percent?: Array<number> | null;
							/** The amount of hours worked */
							hours_worked?: number | null;
							/** Tip in amount (in cents) */
							tip_in?: number | null;
							/** Tip out amount (in cents) */
							tip_out?: number | null;
						} & {
							/** Employee ID */
							employee_id?: string | null;
							/** User ID */
							user_id?: number | null;
							/** Employee first name */
							first_name?: string | null;
							/** Employee last name */
							last_name?: string | null;
							/** Role name */
							role_name?: string | null;
							/** Department name */
							department_name?: string | null;
							/** Time punch ID */
							time_punch_id?: number | null;
							/** Start date and time when the user clocked in. Formatted as ISO8601 datetime in UTC timezone. */
							clocked_in?: string | null;
							/** End date and time when the user clocked out. Formatted as ISO8601 datetime in UTC timezone. */
							clocked_out?: string | null;
							/** If true the time punch is approved */
							approved?: boolean | null;
						}
					> | null;
				}> | null;
			}> | null;
		} | null;
	};
	'tipPools.getSummary': {
		object?: string | null;
		data?: Array<{
			/** The tip pool UUID */
			tip_pool_uuid?: string | null;
			/** The tip pool name */
			tip_pool_name?: string | null;
			unassigned_tips?:
				| ({
						/** The net sales (in cents) */
						net_sales?: number | null;
						/** Tips from credit card (in cents) */
						cc_tips?: number | null;
						/** Tips from credit card withheld (in cents) */
						cc_tips_withheld?: number | null;
						/** Auto gratuity tips (in cents) */
						auto_grat_tips?: number | null;
						/** Tips in cash (in cents) */
						cash_tips?: number | null;
						/** Declared tips (in cents) */
						declared_tips?: number | null;
				  } & {
						/** The amount of hours worked */
						hours_worked?: number | null;
						/** Tip in amount (in cents) */
						tip_in?: number | null;
				  })
				| null;
			assigned_tips?: Array<
				{
					/** The net sales (in cents) */
					net_sales?: number | null;
					/** Tips from credit card (in cents) */
					cc_tips?: number | null;
					/** Tips from credit card withheld (in cents) */
					cc_tips_withheld?: number | null;
					/** Auto gratuity tips (in cents) */
					auto_grat_tips?: number | null;
					/** Tips in cash (in cents) */
					cash_tips?: number | null;
					/** Declared tips (in cents) */
					declared_tips?: number | null;
				} & {
					/** Employee ID */
					employee_id?: string | null;
					/** User ID */
					user_id?: number | null;
					/** The Employee first name */
					first_name?: string | null;
					/** The Employee last name */
					last_name?: string | null;
					/** The amount of hours worked */
					hours_worked?: number | null;
					/** Tip in amount (in cents) */
					tip_in?: number | null;
					/** Tip out amount (in cents) */
					tip_out?: number | null;
				}
			> | null;
			total?: {
				/** The amount of hours worked */
				hours_worked?: number | null;
				/** Tip in amount (in cents) */
				tip_in?: number | null;
				/** Tip out amount (in cents) */
				tip_out?: number | null;
			} | null;
		}> | null;
	};
	'tipPools.listSettings': {
		data?: Array<{
			/** Tip pool settings UUID */
			uuid?: string | null;
			/** Company ID */
			company_id?: number | null;
			/** Location ID */
			location_id?: number | null;
			/** Day parts associated with this tip pool */
			day_part_uuids?: Array<string> | null;
			/** Tip pool contribution type */
			contribution_type?: string | null;
			/** Tip pool distribution type */
			distribution_type?: string | null;
			/** The proportion of sales tips or tips for unassigned roles (in percentage) you wish to contribute to the tip pool */
			sales_tip_percentage?: number | null;
			/** A field representing whether we source our unmapped contribution amounts from tips, sales receipts or remaining tips */
			unmapped_contribution_method?: string | null;
			unmapped_contribution_filters?: Array<{
				/** Tip pool unmapped contribution filter UUID */
				uuid?: string | null;
				/** Tip pool settings UUID */
				tip_pool_settings_uuid?: string | null;
				/** The type of stakeholder filter - whether it is from a revenue center, dining option, or sales category */
				filter_type?: string | null;
				/** The ID that we will represent the filter with */
				filter_value?: string | null;
				/** The display name that the end user will see */
				filter_name?: string | null;
			}> | null;
			/** Tip pool name */
			name?: string | null;
			/** Whether the tip pool is enabled */
			enabled?: boolean | null;
			tip_pool_stakeholders?: Array<{
				/** Tip pool stakeholder UUID */
				uuid?: string | null;
				/** Tip pool settings UUID */
				tip_pool_settings_uuid?: string | null;
				/** Whether this is a contributor or a receiver */
				stakeholder_type?: string | null;
				/** Whether this stakeholder represents a role or a department */
				stakeholder_subtype?: string | null;
				/** Role ID (null if stakeholder subtype is not 'ROLE') */
				role_id?: number | null;
				/** Department ID (null if stakeholder subtype is not 'DEPARTMENT') */
				department_id?: number | null;
				/** Amount of tips they contribute or receive (may be a percentage, number of points, or null, depending on stakeholder type and tip pool distribution type) */
				stake_amount?: number | null;
				/** If the stakeholder is a contribution stakeholder, this field represents whether they contribute based on percent tips, percent sales or percent remaining tips */
				contribution_method?: string | null;
				filters?: Array<{
					/** Tip pool stakeholder filter UUID */
					uuid?: string | null;
					/** Tip pool stakeholder UUID */
					tip_pool_stakeholder_uuid?: string | null;
					/** Tip pool settings UUID */
					tip_pool_settings_uuid?: string | null;
					/** The type of stakeholder filter - whether it is from a revenue center, dining option, or sales category */
					filter_type?: string | null;
					/** The ID that we will represent the filter with */
					filter_value?: string | null;
					/** The display name that the end user will see */
					filter_name?: string | null;
				}> | null;
			}> | null;
			tip_pool_contributions?: Array<{
				/** Tip pool contribution UUID */
				uuid?: string | null;
				/** Tip pool settings UUID */
				tip_pool_settings_uuid?: string | null;
				/** Source of tip */
				source?: string | null;
			}> | null;
			/** Tip pool cadence settings - denotes the frequency of tip pool period calculations */
			tip_pool_cadence_settings?: {
				/** Tip pool cadence settings UUID */
				uuid?: string | null;
				/** Tip pool settings UUID */
				tip_pool_settings_uuid?: string | null;
				/** The frequency/cadence of each tip pool settings period */
				cadence_type?: string | null;
				/** What effective date does the cadence period start (only for WEEKLY, BIWEEKLY) */
				period_start_date?: string | null;
			} | null;
			/** When this tip pool was created in UTC timezone and Zulu format */
			created?: string | null;
			/** When this tip pool was last modified in UTC timezone and Zulu format */
			modified?: string | null;
		}> | null;
	};
	'userContacts.get': {
		object?: string | null;
		data?: {
			id?: number | null;
			company_id?: number | null;
			first_name?: string | null;
			last_name?: string | null;
			pronouns?: string | null;
			/** File name of the User's display picture */
			photo?: string | null;
			mobile_phone?: string | null;
			home_phone?: string | null;
			email?: string | null;
			type?: string | null;
		} | null;
	};
	'userContacts.list': {
		object?: string | null;
		data?: Array<{
			id?: number | null;
			company_id?: number | null;
			first_name?: string | null;
			last_name?: string | null;
			pronouns?: string | null;
			/** File name of the User's display picture */
			photo?: string | null;
			mobile_phone?: string | null;
			home_phone?: string | null;
			email?: string | null;
			type?: string | null;
		}> | null;
		meta?: {
			cursor?: {
				/** The current cursor. */
				current?: string | null;
				/** A cursor for navigating to the previous page. */
				prev?: string | null;
				/** A cursor for navigating to the next page. */
				next?: string | null;
				/** The total items in the current cursor. */
				count?: number | null;
			} | null;
		} | null;
	};
	'users.create': {
		object?: string | null;
		data?: {
			/** User ID */
			id?: number | null;
			/** Internal use */
			identity_id?: number | null;
			/** Company ID */
			company_id?: number | null;
			/** First Name */
			first_name?: string | null;
			/** Last Name */
			last_name?: string | null;
			/** Preferred first name */
			preferred_first_name?: string | null;
			/** Preferred last name */
			preferred_last_name?: string | null;
			/** Pronouns */
			pronouns?: string | null;
			/** Email Address */
			email?: string | null;
			/** Mobile Number */
			mobile_number?: string | null;
			/** Home Number */
			home_number?: string | null;
			/** Birthdate. Format YYYY-MM-DD */
			birth_date?: string | null;
			/** Address */
			address?: string | null;
			/** Zip or postal code */
			postal_zip?: string | null;
			/** City */
			city?: string | null;
			/** State or province */
			prov_state?: string | null;
			/** Invitation status to join 7shifts for the first time */
			invite_status?: string | null;
			/** If true user is active in allowed to login. If false the user has been deactivated/deleted */
			active?: boolean | null;
			/** Photo url */
			photo?: string | null;
			/** User notes */
			notes?: string | null;
			/** Timezone. Valid zone info name */
			timezone?: string | null;
			/** User type */
			type?: string | null;
			/** Employee ID */
			employee_id?: string | null;
			/** Maximum weekly hours user is set to work */
			max_weekly_hours?: string | null;
			/** Value used during clock in/out in 7shifts applications */
			punch_id?: string | null;
			created?: string | null;
			modified?: string | null;
			/** The date that the user has been sent an invitation to join 7shifts, null if not invited. */
			invited?: string | null;
			/** The date that the user accepted their 7shifts invitation, null if not accepted. */
			invite_accepted?: string | null;
			/** If true user is new */
			is_new?: boolean | null;
			/** If true user can be assigned shifts. This applies to managers, asst_manager and employers. */
			appear_as_employee?: boolean | null;
			/** If true this user is subscribed to updates from 7shifts. This includes announcing new features for 7shifts */
			subscribe_to_updates?: boolean | null;
			/** Specified language. In ISO 639-1 format */
			language?: string | null;
			/** Are mobile push notifications enabled for the user */
			push?: boolean | null;
			/** Current assigned skill level */
			skill_level?: number | null;
			/** Users current hourly wage in cents */
			hourly_wage?: number | null;
			/** The type of wage the user will receive */
			wage_type?: string | null;
			/** If the user should receive sms notifications for shifts */
			sms_me_schedules?: boolean | null;
			/** Should notifications be sent if the user is at risk of overtime hours */
			notify_ot_risk?: boolean | null;
			/** The ID of the permission template currently assigned to the user. */
			permissions_template_id?: number | null;
			/** Invitation status to re-join 7shifts after initially being deactivated */
			reactivation_status?: string | null;
			meta?: {
				readonly_fields?: Array<string> | null;
				/** Indicates whether an identity was created, updated, or lead to an Identity merge from the preceding request */
				identity_status?: string | null;
			} | null;
		} | null;
	};
	'users.createMany': {
		object?: string | null;
		data?: Array<{
			/** User ID */
			id?: number | null;
			/** Internal use */
			identity_id?: number | null;
			/** Company ID */
			company_id?: number | null;
			/** First Name */
			first_name?: string | null;
			/** Last Name */
			last_name?: string | null;
			/** Preferred first name */
			preferred_first_name?: string | null;
			/** Preferred last name */
			preferred_last_name?: string | null;
			/** Pronouns */
			pronouns?: string | null;
			/** Email Address */
			email?: string | null;
			/** Mobile Number */
			mobile_number?: string | null;
			/** Home Number */
			home_number?: string | null;
			/** Birthdate. Format YYYY-MM-DD */
			birth_date?: string | null;
			/** Address */
			address?: string | null;
			/** Zip or postal code */
			postal_zip?: string | null;
			/** City */
			city?: string | null;
			/** State or province */
			prov_state?: string | null;
			/** Invitation status to join 7shifts for the first time */
			invite_status?: string | null;
			/** If true user is active in allowed to login. If false the user has been deactivated/deleted */
			active?: boolean | null;
			/** Photo url */
			photo?: string | null;
			/** User notes */
			notes?: string | null;
			/** Timezone. Valid zone info name */
			timezone?: string | null;
			/** User type */
			type?: string | null;
			/** Employee ID */
			employee_id?: string | null;
			/** Maximum weekly hours user is set to work */
			max_weekly_hours?: string | null;
			/** Value used during clock in/out in 7shifts applications */
			punch_id?: string | null;
			created?: string | null;
			modified?: string | null;
			/** The date that the user has been sent an invitation to join 7shifts, null if not invited. */
			invited?: string | null;
			/** The date that the user accepted their 7shifts invitation, null if not accepted. */
			invite_accepted?: string | null;
			/** If true user is new */
			is_new?: boolean | null;
			/** If true user can be assigned shifts. This applies to managers, asst_manager and employers. */
			appear_as_employee?: boolean | null;
			/** If true this user is subscribed to updates from 7shifts. This includes announcing new features for 7shifts */
			subscribe_to_updates?: boolean | null;
			/** Specified language. In ISO 639-1 format */
			language?: string | null;
			/** Are mobile push notifications enabled for the user */
			push?: boolean | null;
			/** Current assigned skill level */
			skill_level?: number | null;
			/** Users current hourly wage in cents */
			hourly_wage?: number | null;
			/** The type of wage the user will receive */
			wage_type?: string | null;
			/** If the user should receive sms notifications for shifts */
			sms_me_schedules?: boolean | null;
			/** Should notifications be sent if the user is at risk of overtime hours */
			notify_ot_risk?: boolean | null;
			/** The ID of the permission template currently assigned to the user. */
			permissions_template_id?: number | null;
			/** Invitation status to re-join 7shifts after initially being deactivated */
			reactivation_status?: string | null;
			meta?: {
				readonly_fields?: Array<string> | null;
				/** Indicates whether an identity was created, updated, or lead to an Identity merge from the preceding request */
				identity_status?: string | null;
			} | null;
		}> | null;
	};
	'users.deactivate': {
		/** Sevenshifts accepted the call; it answered with no body. */
		success: true;
	};
	'users.get': {
		object?: string | null;
		data?: {
			/** User ID */
			id?: number | null;
			/** Internal use */
			identity_id?: number | null;
			/** Company ID */
			company_id?: number | null;
			/** First Name */
			first_name?: string | null;
			/** Last Name */
			last_name?: string | null;
			/** Preferred first name */
			preferred_first_name?: string | null;
			/** Preferred last name */
			preferred_last_name?: string | null;
			/** Pronouns */
			pronouns?: string | null;
			/** Email Address */
			email?: string | null;
			/** Mobile Number */
			mobile_number?: string | null;
			/** Home Number */
			home_number?: string | null;
			/** Birthdate. Format YYYY-MM-DD */
			birth_date?: string | null;
			/** Address */
			address?: string | null;
			/** Zip or postal code */
			postal_zip?: string | null;
			/** City */
			city?: string | null;
			/** State or province */
			prov_state?: string | null;
			/** Invitation status to join 7shifts for the first time */
			invite_status?: string | null;
			/** If true user is active in allowed to login. If false the user has been deactivated/deleted */
			active?: boolean | null;
			/** Photo url */
			photo?: string | null;
			/** User notes */
			notes?: string | null;
			/** Timezone. Valid zone info name */
			timezone?: string | null;
			/** User type */
			type?: string | null;
			/** Employee ID */
			employee_id?: string | null;
			/** Maximum weekly hours user is set to work */
			max_weekly_hours?: string | null;
			/** Value used during clock in/out in 7shifts applications */
			punch_id?: string | null;
			created?: string | null;
			modified?: string | null;
			/** The date that the user has been sent an invitation to join 7shifts, null if not invited. */
			invited?: string | null;
			/** The date that the user accepted their 7shifts invitation, null if not accepted. */
			invite_accepted?: string | null;
			/** If true user is new */
			is_new?: boolean | null;
			/** If true user can be assigned shifts. This applies to managers, asst_manager and employers. */
			appear_as_employee?: boolean | null;
			/** If true this user is subscribed to updates from 7shifts. This includes announcing new features for 7shifts */
			subscribe_to_updates?: boolean | null;
			/** Specified language. In ISO 639-1 format */
			language?: string | null;
			/** Are mobile push notifications enabled for the user */
			push?: boolean | null;
			/** Current assigned skill level */
			skill_level?: number | null;
			/** Users current hourly wage in cents */
			hourly_wage?: number | null;
			/** The type of wage the user will receive */
			wage_type?: string | null;
			/** If the user should receive sms notifications for shifts */
			sms_me_schedules?: boolean | null;
			/** Should notifications be sent if the user is at risk of overtime hours */
			notify_ot_risk?: boolean | null;
			/** The ID of the permission template currently assigned to the user. */
			permissions_template_id?: number | null;
			/** Invitation status to re-join 7shifts after initially being deactivated */
			reactivation_status?: string | null;
			meta?: {
				readonly_fields?: Array<string> | null;
				/** Indicates whether an identity was created, updated, or lead to an Identity merge from the preceding request */
				identity_status?: string | null;
			} | null;
		} | null;
	};
	'users.list': {
		object?: string | null;
		data?: Array<{
			/** User ID */
			id?: number | null;
			/** Internal use */
			identity_id?: number | null;
			/** Company ID */
			company_id?: number | null;
			/** First Name */
			first_name?: string | null;
			/** Last Name */
			last_name?: string | null;
			/** Preferred first name */
			preferred_first_name?: string | null;
			/** Preferred last name */
			preferred_last_name?: string | null;
			/** Pronouns */
			pronouns?: string | null;
			/** Email Address */
			email?: string | null;
			/** Mobile Number */
			mobile_number?: string | null;
			/** Home Number */
			home_number?: string | null;
			/** Birthdate. Format YYYY-MM-DD */
			birth_date?: string | null;
			/** Address */
			address?: string | null;
			/** Zip or postal code */
			postal_zip?: string | null;
			/** City */
			city?: string | null;
			/** State or province */
			prov_state?: string | null;
			/** Invitation status to join 7shifts for the first time */
			invite_status?: string | null;
			/** If true user is active in allowed to login. If false the user has been deactivated/deleted */
			active?: boolean | null;
			/** Photo url */
			photo?: string | null;
			/** User notes */
			notes?: string | null;
			/** Timezone. Valid zone info name */
			timezone?: string | null;
			/** User type */
			type?: string | null;
			/** Employee ID */
			employee_id?: string | null;
			/** Maximum weekly hours user is set to work */
			max_weekly_hours?: string | null;
			/** Value used during clock in/out in 7shifts applications */
			punch_id?: string | null;
			created?: string | null;
			modified?: string | null;
			/** The date that the user has been sent an invitation to join 7shifts, null if not invited. */
			invited?: string | null;
			/** The date that the user accepted their 7shifts invitation, null if not accepted. */
			invite_accepted?: string | null;
			/** If true user is new */
			is_new?: boolean | null;
			/** If true user can be assigned shifts. This applies to managers, asst_manager and employers. */
			appear_as_employee?: boolean | null;
			/** If true this user is subscribed to updates from 7shifts. This includes announcing new features for 7shifts */
			subscribe_to_updates?: boolean | null;
			/** Specified language. In ISO 639-1 format */
			language?: string | null;
			/** Are mobile push notifications enabled for the user */
			push?: boolean | null;
			/** Current assigned skill level */
			skill_level?: number | null;
			/** Users current hourly wage in cents */
			hourly_wage?: number | null;
			/** The type of wage the user will receive */
			wage_type?: string | null;
			/** If the user should receive sms notifications for shifts */
			sms_me_schedules?: boolean | null;
			/** Should notifications be sent if the user is at risk of overtime hours */
			notify_ot_risk?: boolean | null;
			/** The ID of the permission template currently assigned to the user. */
			permissions_template_id?: number | null;
			/** Invitation status to re-join 7shifts after initially being deactivated */
			reactivation_status?: string | null;
			meta?: {
				readonly_fields?: Array<string> | null;
				/** Indicates whether an identity was created, updated, or lead to an Identity merge from the preceding request */
				identity_status?: string | null;
			} | null;
		}> | null;
		meta?: {
			cursor?: {
				/** The current cursor. */
				current?: string | null;
				/** A cursor for navigating to the previous page. */
				prev?: string | null;
				/** A cursor for navigating to the next page. */
				next?: string | null;
				/** The total items in the current cursor. */
				count?: number | null;
			} | null;
		} | null;
	};
	'users.listAuthorizedLocations': {
		object?: string | null;
		data?: Array<{
			/** Location ID */
			id?: number | null;
			/** Company ID */
			company_id?: number | null;
			/** Location name */
			name?: string | null;
			/** Country */
			country?: string | null;
			/** State or province */
			state?: string | null;
			/** City */
			city?: string | null;
			/** Full formatted address */
			formatted_address?: string | null;
			/** Latitude */
			lat?: number | null;
			/** Longitude */
			lng?: number | null;
			/** Internal use */
			place_id?: string | null;
			/** Timezone. Valid zone info name */
			timezone?: string | null;
			/** Internal use */
			timezone_updated?: boolean | null;
			/** Internal use */
			hash?: string | null;
			/** Internal use */
			mapping_id?: string | null;
			/** When true, department based budgeting is enabled */
			department_based_budget?: boolean | null;
			/** When true, holiday pay is enabled */
			holiday_pay?: boolean | null;
			/** Time the log book is automatically send */
			auto_send_log_book_time?: string | null;
			/** Sunday closing time */
			sun_hours_close?: string | null;
			/** Monday closing time */
			mon_hours_close?: string | null;
			/** Tuesday closing time */
			tue_hours_close?: string | null;
			/** Wednesday closing time */
			wed_hours_close?: string | null;
			/** Thursday closing time */
			thu_hours_close?: string | null;
			/** Friday closing time */
			fri_hours_close?: string | null;
			/** Saturday closing time */
			sat_hours_close?: string | null;
			/** Sunday opening time */
			sun_hours_open?: string | null;
			/** Monday opening time */
			mon_hours_open?: string | null;
			/** Tuesday opening time */
			tue_hours_open?: string | null;
			/** Wednesday opening time */
			wed_hours_open?: string | null;
			/** Thursday opening time */
			thu_hours_open?: string | null;
			/** Friday opening time */
			fri_hours_open?: string | null;
			/** Saturday opening time */
			sat_hours_open?: string | null;
			/** If true, location is closed on Sunday */
			sun_is_closed?: boolean | null;
			/** If true, location is closed on Monday */
			mon_is_closed?: boolean | null;
			/** If true, location is closed on Tuesday */
			tue_is_closed?: boolean | null;
			/** If true, location is closed on Wednesday */
			wed_is_closed?: boolean | null;
			/** If true, location is closed on Thursday */
			thu_is_closed?: boolean | null;
			/** If true, location is closed on Friday */
			fri_is_closed?: boolean | null;
			/** If true, location is closed on Saturday */
			sat_is_closed?: boolean | null;
			/** If true end of shift feedback requests are enabled */
			shift_feedback?: boolean | null;
			/** Message visible to all employees */
			message?: string | null;
			/** If true the location is deleted */
			deleted?: boolean | null;
			created?: string | null;
			modified?: string | null;
		}> | null;
	};
	'users.update': {
		object?: string | null;
		data?: {
			/** User ID */
			id?: number | null;
			/** Internal use */
			identity_id?: number | null;
			/** Company ID */
			company_id?: number | null;
			/** First Name */
			first_name?: string | null;
			/** Last Name */
			last_name?: string | null;
			/** Preferred first name */
			preferred_first_name?: string | null;
			/** Preferred last name */
			preferred_last_name?: string | null;
			/** Pronouns */
			pronouns?: string | null;
			/** Email Address */
			email?: string | null;
			/** Mobile Number */
			mobile_number?: string | null;
			/** Home Number */
			home_number?: string | null;
			/** Birthdate. Format YYYY-MM-DD */
			birth_date?: string | null;
			/** Address */
			address?: string | null;
			/** Zip or postal code */
			postal_zip?: string | null;
			/** City */
			city?: string | null;
			/** State or province */
			prov_state?: string | null;
			/** Invitation status to join 7shifts for the first time */
			invite_status?: string | null;
			/** If true user is active in allowed to login. If false the user has been deactivated/deleted */
			active?: boolean | null;
			/** Photo url */
			photo?: string | null;
			/** User notes */
			notes?: string | null;
			/** Timezone. Valid zone info name */
			timezone?: string | null;
			/** User type */
			type?: string | null;
			/** Employee ID */
			employee_id?: string | null;
			/** Maximum weekly hours user is set to work */
			max_weekly_hours?: string | null;
			/** Value used during clock in/out in 7shifts applications */
			punch_id?: string | null;
			created?: string | null;
			modified?: string | null;
			/** The date that the user has been sent an invitation to join 7shifts, null if not invited. */
			invited?: string | null;
			/** The date that the user accepted their 7shifts invitation, null if not accepted. */
			invite_accepted?: string | null;
			/** If true user is new */
			is_new?: boolean | null;
			/** If true user can be assigned shifts. This applies to managers, asst_manager and employers. */
			appear_as_employee?: boolean | null;
			/** If true this user is subscribed to updates from 7shifts. This includes announcing new features for 7shifts */
			subscribe_to_updates?: boolean | null;
			/** Specified language. In ISO 639-1 format */
			language?: string | null;
			/** Are mobile push notifications enabled for the user */
			push?: boolean | null;
			/** Current assigned skill level */
			skill_level?: number | null;
			/** Users current hourly wage in cents */
			hourly_wage?: number | null;
			/** The type of wage the user will receive */
			wage_type?: string | null;
			/** If the user should receive sms notifications for shifts */
			sms_me_schedules?: boolean | null;
			/** Should notifications be sent if the user is at risk of overtime hours */
			notify_ot_risk?: boolean | null;
			/** The ID of the permission template currently assigned to the user. */
			permissions_template_id?: number | null;
			/** Invitation status to re-join 7shifts after initially being deactivated */
			reactivation_status?: string | null;
			meta?: {
				readonly_fields?: Array<string> | null;
				/** Indicates whether an identity was created, updated, or lead to an Identity merge from the preceding request */
				identity_status?: string | null;
			} | null;
		} | null;
	};
	'wages.create': {
		object?: string | null;
		data?: {
			/** Wage ID */
			id?: number | null;
			/** The wage effective date. Format YYYY-MM-DD */
			effective_date?: string | null;
			/** Role ID */
			role_id?: number | null;
			/** The wage type */
			wage_type?: string | null;
			/** The wage value. In cents */
			wage_cents?: number | null;
			/** Days of the week when the wage is applicable. All days keyed by full name (Sunday-Saturday). */
			enabled_days?: {
				Sunday?: boolean | null;
				Monday?: boolean | null;
				Tuesday?: boolean | null;
				Wednesday?: boolean | null;
				Thursday?: boolean | null;
				Friday?: boolean | null;
				Saturday?: boolean | null;
			} | null;
			/** Salary allocation breakdown by location. Only applicable for salary wage types. All amount_tenths values must sum to 1000. */
			allocations?: Array<{
				/** Location ID */
				location_id?: number | null;
				/** Allocation amount in tenths of a percent (1–1000). All entries must sum to 1000. */
				amount_tenths?: number | null;
			}> | null;
			/** The created date and time of the wage. Formatted as ISO8601 datetime in UTC timezone. */
			created?: string | null;
			/** The modified date and time of the wage. Formatted as ISO8601 datetime in UTC timezone. */
			modified?: string | null;
		} | null;
	};
	'wages.list': {
		object?: string | null;
		data?: {
			wage_type?: string | null;
			current_wages?: Array<{
				/** Wage ID */
				id?: number | null;
				/** The wage effective date. Format YYYY-MM-DD */
				effective_date?: string | null;
				/** Role ID */
				role_id?: number | null;
				/** The wage type */
				wage_type?: string | null;
				/** The wage value. In cents */
				wage_cents?: number | null;
				/** Days of the week when the wage is applicable. All days keyed by full name (Sunday-Saturday). */
				enabled_days?: {
					Sunday?: boolean | null;
					Monday?: boolean | null;
					Tuesday?: boolean | null;
					Wednesday?: boolean | null;
					Thursday?: boolean | null;
					Friday?: boolean | null;
					Saturday?: boolean | null;
				} | null;
				/** Salary allocation breakdown by location. Only applicable for salary wage types. All amount_tenths values must sum to 1000. */
				allocations?: Array<{
					/** Location ID */
					location_id?: number | null;
					/** Allocation amount in tenths of a percent (1–1000). All entries must sum to 1000. */
					amount_tenths?: number | null;
				}> | null;
				/** The created date and time of the wage. Formatted as ISO8601 datetime in UTC timezone. */
				created?: string | null;
				/** The modified date and time of the wage. Formatted as ISO8601 datetime in UTC timezone. */
				modified?: string | null;
			}> | null;
			upcoming_wages?: Array<{
				/** Wage ID */
				id?: number | null;
				/** The wage effective date. Format YYYY-MM-DD */
				effective_date?: string | null;
				/** Role ID */
				role_id?: number | null;
				/** The wage type */
				wage_type?: string | null;
				/** The wage value. In cents */
				wage_cents?: number | null;
				/** Days of the week when the wage is applicable. All days keyed by full name (Sunday-Saturday). */
				enabled_days?: {
					Sunday?: boolean | null;
					Monday?: boolean | null;
					Tuesday?: boolean | null;
					Wednesday?: boolean | null;
					Thursday?: boolean | null;
					Friday?: boolean | null;
					Saturday?: boolean | null;
				} | null;
				/** Salary allocation breakdown by location. Only applicable for salary wage types. All amount_tenths values must sum to 1000. */
				allocations?: Array<{
					/** Location ID */
					location_id?: number | null;
					/** Allocation amount in tenths of a percent (1–1000). All entries must sum to 1000. */
					amount_tenths?: number | null;
				}> | null;
				/** The created date and time of the wage. Formatted as ISO8601 datetime in UTC timezone. */
				created?: string | null;
				/** The modified date and time of the wage. Formatted as ISO8601 datetime in UTC timezone. */
				modified?: string | null;
			}> | null;
		} | null;
	};
	'webhooks.create': {
		object?: string | null;
		data?: {
			/** Webhook ID */
			id?: number | null;
			/** Company ID */
			company_id?: number | null;
			/** Webhook URL */
			url?: string | null;
			/** Webhook method */
			method?: string | null;
			/** Webhook event */
			event?: string | null;
			/** Webhook create date time. UTC date time in ISO8601 format */
			created?: string | null;
			/** Webhook modified date time. UTC date time in ISO8601 format */
			modified?: string | null;
		} | null;
	};
	'webhooks.delete': {
		/** Sevenshifts accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.list': {
		object?: string | null;
		data?: Array<{
			/** Webhook ID */
			id?: number | null;
			/** Company ID */
			company_id?: number | null;
			/** Webhook URL */
			url?: string | null;
			/** Webhook method */
			method?: string | null;
			/** Webhook event */
			event?: string | null;
			/** Webhook create date time. UTC date time in ISO8601 format */
			created?: string | null;
			/** Webhook modified date time. UTC date time in ISO8601 format */
			modified?: string | null;
		}> | null;
		meta?: {
			cursor?: {
				/** The current cursor. */
				current?: string | null;
				/** A cursor for navigating to the previous page. */
				prev?: string | null;
				/** A cursor for navigating to the next page. */
				next?: string | null;
				/** The total items in the current cursor. */
				count?: number | null;
			} | null;
		} | null;
	};
	'webhooks.sendTest': Record<string, SevenshiftsJsonValue>;
	'webhooks.update': {
		object?: string | null;
		data?: {
			/** Webhook ID */
			id?: number | null;
			/** Company ID */
			company_id?: number | null;
			/** Webhook URL */
			url?: string | null;
			/** Webhook method */
			method?: string | null;
			/** Webhook event */
			event?: string | null;
			/** Webhook create date time. UTC date time in ISO8601 format */
			created?: string | null;
			/** Webhook modified date time. UTC date time in ISO8601 format */
			modified?: string | null;
		} | null;
	};
};

export type SevenshiftsWriteReceipt = {
	ok: true;
	status: number;
	response?: unknown;
};

export type SevenshiftsOperationOutputs = {
	[Id in SevenshiftsOperationId]:
		| SevenshiftsDocumentedOutputs[Id]
		| (Id extends
				| 'availabilities.create'
				| 'availabilities.delete'
				| 'availabilities.update'
				| 'availabilityReasons.create'
				| 'availabilityReasons.delete'
				| 'availabilityReasons.update'
				| 'companies.update'
				| 'departmentAssignments.create'
				| 'departmentAssignments.delete'
				| 'departments.create'
				| 'departments.delete'
				| 'departments.update'
				| 'diningOptions.upsert'
				| 'employmentRecords.create'
				| 'employmentRecords.delete'
				| 'employmentRecords.update'
				| 'employmentRecords.upsertMany'
				| 'events.create'
				| 'events.delete'
				| 'events.update'
				| 'externalUserMappings.create'
				| 'externalUserMappings.createMany'
				| 'externalUserMappings.delete'
				| 'externalUserMappings.update'
				| 'forecastIntervals.createMany'
				| 'forecastIntervals.delete'
				| 'forecastIntervals.upsert'
				| 'forecastOverrides.create'
				| 'forecastOverrides.createMany'
				| 'forecastOverrides.delete'
				| 'locationAssignments.create'
				| 'locationAssignments.delete'
				| 'locations.create'
				| 'locations.delete'
				| 'locations.update'
				| 'logBookCategories.create'
				| 'logBookCategories.delete'
				| 'logBookCategories.update'
				| 'logBookComments.create'
				| 'logBookComments.delete'
				| 'logBookPosts.create'
				| 'logBookPosts.delete'
				| 'orders.delete'
				| 'orders.upsert'
				| 'revenueCenters.upsert'
				| 'roleAssignments.create'
				| 'roleAssignments.createMany'
				| 'roleAssignments.delete'
				| 'roleAssignments.update'
				| 'roles.create'
				| 'roles.delete'
				| 'roles.update'
				| 'salesCategories.upsert'
				| 'shifts.create'
				| 'shifts.delete'
				| 'shifts.update'
				| 'status.update'
				| 'taskListTemplates.create'
				| 'taskListTemplates.delete'
				| 'taskListTemplates.update'
				| 'taskTags.create'
				| 'taskTags.deleteMany'
				| 'tasks.clear'
				| 'tasks.complete'
				| 'timeOff.approve'
				| 'timeOff.create'
				| 'timeOff.decline'
				| 'timeOff.delete'
				| 'timeOff.update'
				| 'timeOffSettings.update'
				| 'timePunches.create'
				| 'timePunches.delete'
				| 'timePunches.update'
				| 'tipPoolEntries.update'
				| 'users.create'
				| 'users.createMany'
				| 'users.deactivate'
				| 'users.update'
				| 'wages.create'
				| 'webhooks.create'
				| 'webhooks.delete'
				| 'webhooks.update'
				| 'webhooks.sendTest'
				? SevenshiftsWriteReceipt
				: never);
};
