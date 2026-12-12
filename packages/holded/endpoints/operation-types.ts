// Generated from Holded's OpenAPI spec (https://api.holded.com/openapi/api2.json,
// fetched 2026-12-11); holded-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type HoldedJsonValue =
	| null
	| boolean
	| number
	| string
	| HoldedJsonValue[]
	| { [key: string]: HoldedJsonValue | undefined };

export const HOLDED_OPERATION_IDS = [
	'account.deleteAccountUser',
	'account.deleteAccountUserInvitation',
	'account.get',
	'account.inviteAccountUser',
	'account.listAccountUsers',
	'account.updateAccountUser',
	'accounting.createAccountingAccount',
	'accounting.createLedgerEntry',
	'accounting.deleteLedgerEntry',
	'accounting.getLedgerEntry',
	'accounting.listAccountingAccounts',
	'accounting.listLedgerEntries',
	'bankingAccounts.archive',
	'bankingAccounts.create',
	'bankingAccounts.createBankMovement',
	'bankingAccounts.delete',
	'bankingAccounts.get',
	'bankingAccounts.list',
	'bankingAccounts.listBankingAccountBankMovements',
	'bankingAccounts.listBankingAccountCashMovements',
	'bankingAccounts.reconcileTransactionWithDocument',
	'bankingAccounts.reconcileTransactionWithEntry',
	'bankingAccounts.sync',
	'bankingAccounts.update',
	'bookings.create',
	'bookings.delete',
	'bookings.get',
	'bookings.getBookingLocationSlots',
	'bookings.list',
	'bookings.listBookingLocations',
	'bookings.update',
	'businessPlan.listBusinessPlanGoals',
	'businessPlan.listBusinessPlanScenarios',
	'contactGroups.create',
	'contactGroups.delete',
	'contactGroups.get',
	'contactGroups.listContactGroups',
	'contactGroups.update',
	'contacts.attachContactFile',
	'contacts.bulkArchiveContacts',
	'contacts.bulkDeleteContacts',
	'contacts.create',
	'contacts.createContactShippingAddress',
	'contacts.delete',
	'contacts.deleteContactShippingAddress',
	'contacts.get',
	'contacts.getContactAttachment',
	'contacts.getContactPortalLink',
	'contacts.listContactAttachments',
	'contacts.listContactShippingAddresses',
	'contacts.listContacts',
	'contacts.patch',
	'contacts.searchContacts',
	'contacts.update',
	'contacts.updateContactShippingAddress',
	'creditNotes.approve',
	'creditNotes.attachCreditNoteFile',
	'creditNotes.create',
	'creditNotes.createCreditNotePayment',
	'creditNotes.delete',
	'creditNotes.get',
	'creditNotes.getCreditNoteAttachment',
	'creditNotes.getCreditNotePdf',
	'creditNotes.list',
	'creditNotes.listCreditNoteAttachments',
	'creditNotes.send',
	'creditNotes.setCreditNotePipeline',
	'creditNotes.update',
	'crmFunnels.create',
	'crmFunnels.delete',
	'crmFunnels.get',
	'crmFunnels.list',
	'crmFunnels.update',
	'deals.createCrm',
	'deals.createCrmDealActivity',
	'deals.createCrmDealNote',
	'deals.deleteCrm',
	'deals.deleteCrmDealActivity',
	'deals.deleteCrmDealNote',
	'deals.getCrm',
	'deals.getCrmDealActivity',
	'deals.listCrmDealActivities',
	'deals.listCrmDealNotes',
	'deals.listCrmDeals',
	'deals.loseCrm',
	'deals.moveCrmDealToStage',
	'deals.reopenCrm',
	'deals.setCrmDealActivityStatus',
	'deals.updateCrm',
	'deals.updateCrmDealActivity',
	'deals.updateCrmDealNote',
	'deals.winCrm',
	'developers.getUsage',
	'developers.getUsageByType',
	'documents.convert',
	'employeeShifts.getNext',
	'employeeShifts.list',
	'employeeTimeTracking.clockIn',
	'employeeTimeTracking.clockOut',
	'employeeTimeTracking.createEmployeeTime',
	'employeeTimeTracking.deleteEmployeeTime',
	'employeeTimeTracking.getEmployeeTime',
	'employeeTimeTracking.listAllEmployeeTimes',
	'employeeTimeTracking.listEmployeeTimes',
	'employeeTimeTracking.pause',
	'employeeTimeTracking.unpause',
	'employeeTimeTracking.updateEmployeeTime',
	'employees.create',
	'employees.delete',
	'employees.get',
	'employees.getEmployeeContract',
	'employees.list',
	'employees.update',
	'employees.updateEmployeeContract',
	'estimates.accept',
	'estimates.approve',
	'estimates.attachEstimateFile',
	'estimates.create',
	'estimates.delete',
	'estimates.get',
	'estimates.getEstimateAttachment',
	'estimates.getEstimatePdf',
	'estimates.list',
	'estimates.listEstimateAttachments',
	'estimates.reject',
	'estimates.send',
	'estimates.setEstimatePipeline',
	'estimates.update',
	'events.create',
	'events.delete',
	'events.get',
	'events.list',
	'events.update',
	'expenseAccounts.createExpensesAccount',
	'expenseAccounts.deleteExpensesAccount',
	'expenseAccounts.getExpensesAccount',
	'expenseAccounts.list',
	'expenseAccounts.updateExpensesAccount',
	'funnels.createCrm',
	'funnels.deleteCrm',
	'funnels.getCrm',
	'funnels.listCrmFunnels',
	'funnels.updateCrm',
	'inbox.attach',
	'inbox.delete',
	'inbox.downloadInboxFile',
	'inbox.export',
	'inbox.get',
	'inbox.list',
	'inbox.previewInboxFile',
	'inbox.update',
	'inbox.upload',
	'invoices.approve',
	'invoices.attachInvoiceFile',
	'invoices.bulkApprove',
	'invoices.bulkCancel',
	'invoices.bulkDelete',
	'invoices.cancel',
	'invoices.create',
	'invoices.createInvoicePayment',
	'invoices.delete',
	'invoices.findInvoicesByDocumentNumber',
	'invoices.get',
	'invoices.getInvoiceAttachment',
	'invoices.getInvoicePdf',
	'invoices.list',
	'invoices.listInvoiceAttachments',
	'invoices.send',
	'invoices.setInvoicePipeline',
	'invoices.update',
	'invoicingForecast.create',
	'invoicingForecast.delete',
	'invoicingForecast.edit',
	'invoicingForecast.get',
	'invoicingForecast.listInvoicingForecasts',
	'leads.create',
	'leads.createLeadNote',
	'leads.createLeadTask',
	'leads.delete',
	'leads.deleteLeadTask',
	'leads.get',
	'leads.list',
	'leads.update',
	'leads.updateLeadDates',
	'leads.updateLeadNote',
	'leads.updateLeadStage',
	'leads.updateLeadTask',
	'numberingSeries.create',
	'numberingSeries.delete',
	'numberingSeries.list',
	'numberingSeries.update',
	'partners.deleteClientToken',
	'partners.getClientToken',
	'partners.listClientTokens',
	'partners.listPartnerAccounts',
	'partners.updateClientToken',
	'paymentMethods.create',
	'paymentMethods.delete',
	'paymentMethods.get',
	'paymentMethods.list',
	'paymentMethods.update',
	'payments.create',
	'payments.delete',
	'payments.get',
	'payments.listPayments',
	'payments.update',
	'payslips.approve',
	'payslips.create',
	'payslips.createPayslipPayment',
	'payslips.createStrike',
	'payslips.delete',
	'payslips.deletePayslipPayment',
	'payslips.get',
	'payslips.getPayslipPdf',
	'payslips.list',
	'priceLists.create',
	'priceLists.delete',
	'priceLists.get',
	'priceLists.list',
	'priceLists.update',
	'productionOrders.create',
	'productionOrders.delete',
	'productionOrders.get',
	'productionOrders.list',
	'productionOrders.update',
	'products.create',
	'products.delete',
	'products.get',
	'products.getProductImage',
	'products.getProductMainImage',
	'products.getProductStock',
	'products.getProductStockTransit',
	'products.list',
	'products.listProductImages',
	'products.update',
	'products.updateProductStock',
	'products.uploadProductImage',
	'proformas.approve',
	'proformas.attachProformaFile',
	'proformas.create',
	'proformas.delete',
	'proformas.get',
	'proformas.getProformaAttachment',
	'proformas.getProformaPdf',
	'proformas.list',
	'proformas.listProformaAttachments',
	'proformas.send',
	'proformas.setProformaPipeline',
	'proformas.update',
	'projectTimeTracking.createProjectTime',
	'projectTimeTracking.deleteProjectTime',
	'projectTimeTracking.getProjectTime',
	'projectTimeTracking.listAllProjectTimes',
	'projectTimeTracking.listProjectTimes',
	'projectTimeTracking.updateProjectTime',
	'projects.create',
	'projects.delete',
	'projects.get',
	'projects.getProjectSummary',
	'projects.list',
	'projects.update',
	'purchaseOrders.approve',
	'purchaseOrders.attachPurchaseOrderFile',
	'purchaseOrders.create',
	'purchaseOrders.delete',
	'purchaseOrders.get',
	'purchaseOrders.getPurchaseOrderAttachment',
	'purchaseOrders.getPurchaseOrderPdf',
	'purchaseOrders.getPurchaseOrderReceivedItems',
	'purchaseOrders.list',
	'purchaseOrders.listPurchaseOrderAttachments',
	'purchaseOrders.receive',
	'purchaseOrders.send',
	'purchaseOrders.setPurchaseOrderPipeline',
	'purchaseOrders.update',
	'purchaseReceipts.create',
	'purchaseReceipts.delete',
	'purchaseReceipts.get',
	'purchaseReceipts.list',
	'purchaseReceipts.update',
	'purchaseShipments.approve',
	'purchaseShipments.create',
	'purchaseShipments.delete',
	'purchaseShipments.get',
	'purchaseShipments.list',
	'purchaseShipments.update',
	'purchases.approve',
	'purchases.attachPurchaseFile',
	'purchases.create',
	'purchases.createPurchasePayment',
	'purchases.createPurchaseRefund',
	'purchases.delete',
	'purchases.get',
	'purchases.getPurchaseAttachment',
	'purchases.getPurchaseRefund',
	'purchases.list',
	'purchases.listPurchaseAttachments',
	'purchases.listPurchaseRefunds',
	'purchases.setPurchasePipeline',
	'purchases.update',
	'receiptNotes.approve',
	'receiptNotes.attachReceiptNoteFile',
	'receiptNotes.create',
	'receiptNotes.createReceiptNotePayment',
	'receiptNotes.delete',
	'receiptNotes.get',
	'receiptNotes.getReceiptNoteAttachment',
	'receiptNotes.getReceiptNotePdf',
	'receiptNotes.list',
	'receiptNotes.listReceiptNoteAttachments',
	'receiptNotes.send',
	'receiptNotes.setReceiptNotePipeline',
	'receiptNotes.update',
	'recurringInvoices.createInvoiceRecurring',
	'recurringInvoices.deleteInvoiceRecurring',
	'recurringInvoices.getInvoiceRecurring',
	'recurringInvoices.getRecurringSchedule',
	'recurringInvoices.listInvoiceRecurrings',
	'recurringInvoices.skipRecurringOccurrence',
	'recurringInvoices.updateInvoiceRecurring',
	'remittances.get',
	'remittances.list',
	'salaryRecords.create',
	'salaryRecords.delete',
	'salaryRecords.get',
	'salaryRecords.getSalaryRecordFormData',
	'salaryRecords.getSalaryRecordPdf',
	'salaryRecords.list',
	'salaryRecords.update',
	'salesChannels.create',
	'salesChannels.delete',
	'salesChannels.get',
	'salesChannels.list',
	'salesChannels.update',
	'salesOrders.accept',
	'salesOrders.approve',
	'salesOrders.attachSalesOrderFile',
	'salesOrders.cancel',
	'salesOrders.create',
	'salesOrders.delete',
	'salesOrders.get',
	'salesOrders.getSalesOrderAttachment',
	'salesOrders.getSalesOrderPdf',
	'salesOrders.getSalesOrderShippedItems',
	'salesOrders.list',
	'salesOrders.listSalesOrderAttachments',
	'salesOrders.send',
	'salesOrders.setSalesOrderPipeline',
	'salesOrders.ship',
	'salesOrders.shipSalesOrderByLines',
	'salesOrders.update',
	'salesOrders.updateSalesOrderTracking',
	'salesReceipts.approve',
	'salesReceipts.attachSalesReceiptFile',
	'salesReceipts.create',
	'salesReceipts.createSalesReceiptPayment',
	'salesReceipts.delete',
	'salesReceipts.get',
	'salesReceipts.getSalesReceiptAttachment',
	'salesReceipts.getSalesReceiptPdf',
	'salesReceipts.list',
	'salesReceipts.listSalesReceiptAttachments',
	'salesReceipts.send',
	'salesReceipts.setSalesReceiptPipeline',
	'salesReceipts.update',
	'services.create',
	'services.delete',
	'services.get',
	'services.list',
	'services.update',
	'shiftAssignments.batchDeleteAssignments',
	'shiftAssignments.createAssignment',
	'shiftAssignments.deleteAssignment',
	'shiftAssignments.getAssignment',
	'shiftAssignments.listAssignments',
	'shiftAssignments.updateAssignment',
	'shiftCalendars.create',
	'shiftCalendars.delete',
	'shiftCalendars.get',
	'shiftCalendars.list',
	'shiftCalendars.publish',
	'shiftCalendars.update',
	'shiftRecurrencies.deleteRecurrency',
	'shiftRecurrencies.getRecurrency',
	'shiftRecurrencies.updateRecurrency',
	'shifts.create',
	'shifts.delete',
	'shifts.get',
	'shifts.list',
	'shifts.update',
	'tags.create',
	'tags.delete',
	'tags.list',
	'tasks.create',
	'tasks.delete',
	'tasks.get',
	'tasks.list',
	'tasks.update',
	'taxes.getTaxPerCountrySortedKeys',
	'taxes.listTaxes',
	'timeOff.approve',
	'timeOff.create',
	'timeOff.get',
	'timeOff.listAllTimeOffs',
	'timeOff.listEmployeeTimeOffs',
	'timeOff.reject',
	'timeOff.update',
	'warehouses.create',
	'warehouses.delete',
	'warehouses.get',
	'warehouses.getWarehouseStock',
	'warehouses.list',
	'warehouses.update',
	'waybills.approve',
	'waybills.attachWaybillFile',
	'waybills.create',
	'waybills.delete',
	'waybills.get',
	'waybills.getWaybillAttachment',
	'waybills.getWaybillPdf',
	'waybills.list',
	'waybills.listWaybillAttachments',
	'waybills.send',
	'waybills.setWaybillPipeline',
	'waybills.update',
	'waybills.updateWaybillTracking',
	'webhooks.delete',
	'webhooks.disable',
	'webhooks.enable',
	'webhooks.get',
	'webhooks.getWebhookEvents',
	'webhooks.list',
	'webhooks.update',
] as const;

export type HoldedOperationId = (typeof HOLDED_OPERATION_IDS)[number];

export type HoldedAccountApiDto = Record<string, HoldedJsonValue>;

export type HoldedContactGroupApiDto = {
	/** Unique identifier */
	id?: string | null;
	/** Group name */
	name?: string | null;
	/** Group description */
	description?: string | null;
	/** Group color */
	color?: string | null;
};

export type HoldedEmployeeApiDto = {
	/** Unique identifier */
	id?: string | null;
	/** Linked Holded user ID */
	holded_user_id?: string | null;
	/** First name */
	name?: string | null;
	/** Last name */
	last_name?: string | null;
	/** Full name (first name + last name). Use this field to search or filter employees by name. */
	full_name?: string | null;
	/** Date of birth */
	date_of_birth?: string | null;
	/** Nationality code */
	nationality?: string | null;
	/** Social security number */
	social_security_number?: string | null;
	/** Academic level */
	academic_level?: string | null;
	/** Languages spoken */
	languages?: Array<string> | null;
	/** Main language code */
	main_language?: string | null;
	/** Employee code */
	code?: string | null;
	/** Gender */
	gender?: string | null;
	/** Primary email */
	email?: string | null;
	/** Secondary email */
	secondary_email?: string | null;
	/** Phone number */
	phone?: string | null;
	/** Mobile number */
	mobile?: string | null;
	/** Employee address */
	address?: {
		/** Street address */
		address?: string | null;
		/** City */
		city?: string | null;
		/** Postal code */
		postal_code?: string | null;
		/** Province or state */
		province?: string | null;
		/** Country code */
		country?: string | null;
	} | null;
	/** Team IDs */
	team_ids?: Array<string> | null;
	/** Workplace ID */
	workplace_id?: string | null;
	/** IBAN */
	iban?: string | null;
	/** Notes */
	notes?: string | null;
	/** Current employment contract */
	current_contract?: {
		/** Contract ID */
		id?: string | null;
		/** Contract type */
		type?: string | null;
		/** Start date in ISO 8601 format (YYYY-MM-DD) */
		start_date?: string | null;
		/** End date in ISO 8601 format (YYYY-MM-DD) */
		end_date?: string | null;
		/** Job title */
		job_title?: string | null;
		/** Schedule hours per week */
		schedule_hours?: number | null;
		/** Schedule mode */
		schedule_mode?: string | null;
		/** Working days */
		working_days?: Array<string> | null;
		/** Salary amount as a decimal string */
		salary?: string | null;
		/** Salary interval (monthly, yearly) */
		salary_interval?: string | null;
		/** Number of salary payments per year */
		salary_payments?: number | null;
		/** Extra salary components */
		salary_extra?: Array<Record<string, HoldedJsonValue>> | null;
	} | null;
	/** Reporting-to employee ID */
	reporting_to?: string | null;
	/** Time-off supervisor IDs */
	time_off_supervisors?: Array<string> | null;
	/** Time-off policy ID */
	time_off_policy_id?: string | null;
	/** Termination timestamp */
	terminated?: number | null;
	/** Termination type */
	terminated_type?: string | null;
	/** Termination reason */
	terminated_reason?: string | null;
	/** Fiscal residence flag */
	fiscal_residence?: boolean | null;
	/** Fiscal address for tax purposes */
	fiscal_address?: {
		/** Tax identification number */
		id_number?: string | null;
		/** Street address */
		address?: string | null;
		/** City */
		city?: string | null;
		/** Postal code */
		postal_code?: string | null;
		/** Province or state */
		province?: string | null;
		/** Country code */
		country?: string | null;
		/** Deadline */
		deadline?: string | null;
		/** City of birth */
		city_of_birth?: string | null;
		/** Country of birth */
		country_of_birth?: string | null;
	} | null;
	/** Job title */
	job_title?: string | null;
	/** Tags */
	tags?: Array<string> | null;
	/** Company phone */
	company_phone?: string | null;
	/** Custom fields */
	custom_fields?: Array<Record<string, HoldedJsonValue>> | null;
	/** Per-scheme payroll accounting account IDs, empty when none are configured. Keys are scheme identifiers; each maps line types (salary, tax, companytax, retention, result) to accounting account IDs. The `result` account is the top-level accounting_account_id for a salary record. When populated,… */
	payroll_accounts?: Record<string, Record<string, string | null>> | null;
};

export type HoldedEmployeeShiftApiDto = {
	/** Assignment identifier */
	id?: string | null;
	/** The shift's own date (the day it starts). An overnight shift (end_time earlier than start_time, e.g. 22:00-06:00) is listed under both the day it starts and the following day, always with this same value and its original start_time/end_time in both places; compare it against the date of the day… */
	date?: string | null;
	/** Shift name */
	name?: string | null;
	/** Shift start time in HH:MM format, null for flexible shifts */
	start_time?: string | null;
	/** Shift end time in HH:MM format, null for flexible shifts */
	end_time?: string | null;
	/** Total duration in minutes for flexible shifts (the assignment's own override when set, otherwise the shift type's duration). Null for non-flexible shifts. */
	duration_minutes?: number | null;
	/** Identifier of the shift calendar this assignment belongs to */
	calendar_id?: string | null;
	/** Name of the shift calendar this assignment belongs to */
	calendar_name?: string | null;
	/** True when this is the shift calendar HR marked as default for the account */
	is_default?: boolean | null;
	/** Assignment colour (stored on the assignment at creation time) */
	color?: string | null;
	/** True when the assignment has been archived (employee unlinked from a published calendar) */
	deleted?: boolean | null;
	/** True when the assignment has been modified after the calendar was published */
	modified?: boolean | null;
	/** True when this assignment has already been published at least once, i.e. employees currently see it. Deleting a published assignment is reversible via the calendar's discard-pending-changes action until it is republished; deleting an assignment that was never published is immediate and permanent. */
	is_published?: boolean | null;
	/** Optional note for the assignment */
	note?: string | null;
	/** Shift type identifier this assignment was created from */
	shift_type_id?: string | null;
	/** Breaks of the assigned shift. Each break is defined either by a duration or by a time range. Empty for flexible shifts or shifts without breaks. */
	breaks?: Array<HoldedEmployeeShiftBreakApiDto> | null;
	/** Recurrency identifier if this assignment belongs to a recurring batch, null otherwise */
	recurrency_id?: string | null;
	/** Workplace name of the shift calendar this assignment belongs to, null when unavailable */
	location?: string | null;
	/** Name of the user who assigned this shift, null for assignments created before this field existed */
	assigned_by_name?: string | null;
	/** What the shift looked like before the last publish that changed it, so the detail can render a before/after diff. Null unless modified is true — a deletion or an unchanged shift carries no previous version. */
	previous_version?: HoldedEmployeeShiftPreviousVersionApiDto | null;
};

export type HoldedEmployeeShiftBreakApiDto = {
	/** Break duration in minutes. Null for time-range breaks. */
	duration_minutes?: number | null;
	/** Break start time in HH:MM format. Null for duration breaks. */
	start_time?: string | null;
	/** Break end time in HH:MM format. Null for duration breaks. */
	end_time?: string | null;
};

export type HoldedEmployeeShiftDayApiDto = {
	/** Date in yyyy-MM-dd format */
	date?: string | null;
	/** Shift assignments for this day */
	shifts?: Array<HoldedEmployeeShiftApiDto> | null;
	/** Time-off entries for this day, limited to the employee-visible audience regardless of the caller's own permissions */
	timeoffs?: Array<HoldedEmployeeShiftTimeoffApiDto> | null;
	/** Workplace holiday name, or null if not a holiday */
	holiday_name?: string | null;
};

export type HoldedEmployeeShiftPreviousVersionApiDto = {
	/** Date the shift had before the last publish that changed it, in yyyy-MM-dd format, null when the shift kept its date */
	date?: string | null;
	/** Shift name before the last publish that changed it */
	name?: string | null;
	/** Shift start time before the last publish that changed it, in HH:MM format, null for flexible shifts */
	start_time?: string | null;
	/** Shift end time before the last publish that changed it, in HH:MM format, null for flexible shifts */
	end_time?: string | null;
	/** Total duration in minutes before the last publish that changed it, for flexible shifts. Null for non-flexible shifts. */
	duration_minutes?: number | null;
	/** Note before the last publish that changed it, null when there was none */
	note?: string | null;
	/** Full name of the employee the shift was assigned to before the change, null when the assignee did not change or is no longer on the calendar */
	employee_name?: string | null;
};

export type HoldedEmployeeShiftTimeoffApiDto = {
	/** Timeoff identifier */
	id?: string | null;
	/** Timeoff type name */
	type?: string | null;
	/** Timeoff type color as hex string, or null if unknown */
	color?: string | null;
	/** Day period for time-offs (morning, afternoon, full_day or hourly) */
	day_period?: string | null;
	/** Start hour for HOURS absences (HH:MM format). Null for DAYS absences. */
	start_hour?: string | null;
	/** End hour for HOURS absences (HH:MM format). Null for DAYS absences. */
	end_hour?: string | null;
	/** Total hours for HOURS absences. Null for DAYS absences. */
	num_hours?: number | null;
};

export type HoldedEmployeeTimeApiDto = {
	/** Unique identifier */
	id?: string | null;
	/** Employee ID */
	employee_id?: string | null;
	/** Employee display name */
	employee_name?: string | null;
	/** Date of the time entry in ISO 8601 */
	date?: string | null;
	/** Start time in ISO 8601 */
	start_at?: string | null;
	/** End time in ISO 8601 */
	end_at?: string | null;
	/** Duration in seconds */
	duration?: number | null;
	/** Tracker status (running, done) */
	status?: string | null;
	/** Whether the entry is approved */
	approved?: boolean | null;
	/** User ID who approved */
	approved_by?: string | null;
	/** Approval date in ISO 8601 */
	approved_at?: string | null;
};

export type HoldedEventApiDto = {
	/** Unique identifier of the event */
	id?: string | null;
	/** Event name */
	name?: string | null;
	/** Associated contact ID */
	contact_id?: string | null;
	/** Contact display name */
	contact_name?: string | null;
	/** Activity type key (e.g. call, meeting, task) */
	kind?: string | null;
	/** Event description */
	description?: string | null;
	/** Start date in ISO 8601 format */
	start_date?: string | null;
	/** End date in ISO 8601 format */
	end_date?: string | null;
	/** Event status (0 = pending, 1 = completed) */
	status?: number | null;
	/** List of tag names */
	tags?: Array<string> | null;
	/** Event location */
	location?: string | null;
	/** Associated deal/lead ID */
	lead_id?: string | null;
	/** Associated funnel ID */
	funnel_id?: string | null;
	/** ID of the user assigned to the event */
	user_id?: string | null;
	/** Creation date in ISO 8601 format */
	created_at?: string | null;
	/** Last update date in ISO 8601 format */
	updated_at?: string | null;
};

export type HoldedFunnelApiDto = {
	/** Unique identifier */
	id?: string | null;
	/** Funnel name */
	name?: string | null;
	/** Whether the funnel is archived: it is read-only and its leads cannot be changed */
	archived?: boolean | null;
	/** Funnel stages */
	stages?: Array<{
		id?: string | null;
		name?: string | null;
		key?: string | null;
		description?: string | null;
		deal_probability?: number | null;
		rotting_days?: number | null;
	}> | null;
	/** Funnel labels */
	labels?: Array<Record<string, HoldedJsonValue>> | null;
	/** Creation date in ISO 8601 format */
	created_at?: string | null;
	/** Last update date in ISO 8601 format */
	updated_at?: string | null;
};

export type HoldedImageApiDto = {
	/** Unique identifier of the image */
	id?: string | null;
	/** Position of the image in the product gallery (1-indexed) */
	position?: number | null;
	/** Alt text or description of the image */
	description?: string | null;
	/** Primary image URL (original size or raw URL) */
	url?: string | null;
	/** Available image sizes with URLs and dimensions */
	sizes?: {
		original?: {
			url?: string | null;
			width?: number | null;
			height?: number | null;
		} | null;
		large?: {
			url?: string | null;
			width?: number | null;
			height?: number | null;
		} | null;
		medium?: {
			url?: string | null;
			width?: number | null;
			height?: number | null;
		} | null;
		small?: {
			url?: string | null;
			width?: number | null;
			height?: number | null;
		} | null;
		thumbnail?: {
			url?: string | null;
			width?: number | null;
			height?: number | null;
		} | null;
	} | null;
};

export type HoldedLeadApiDto = {
	/** Unique identifier */
	id?: string | null;
	/** Owner user ID */
	user_id?: string | null;
	/** Creator user ID */
	created_by?: string | null;
	/** Assigned user ID */
	assigned_to?: string | null;
	/** Funnel ID */
	funnel_id?: string | null;
	/** Whether the funnel of the lead is archived: the lead is read-only */
	funnel_archived?: boolean | null;
	/** Contact ID */
	contact_id?: string | null;
	/** Contact name */
	contact_name?: string | null;
	/** Lead name */
	name?: string | null;
	/** Person ID */
	person_id?: string | null;
	/** Person name */
	person_name?: string | null;
	/** Deal value as decimal string */
	value?: string | null;
	/** Deal potential as a decimal string */
	potential?: string | null;
	/** Due date in ISO 8601 format */
	due_date?: string | null;
	/** Current stage ID */
	stage_id?: string | null;
	/** Creation date in ISO 8601 format */
	created_at?: string | null;
	/** Last update date in ISO 8601 format */
	updated_at?: string | null;
	/** Custom fields */
	custom_fields?: Array<Record<string, HoldedJsonValue>> | null;
	/** Lead status */
	status?: string | null;
	/** Lead events */
	events?: Array<Record<string, HoldedJsonValue>> | null;
	/** Lead tasks */
	tasks?: Array<Record<string, HoldedJsonValue>> | null;
	/** Attached file IDs */
	files?: Array<string> | null;
};

export type HoldedLeadSummaryApiDto = {
	/** Unique identifier */
	id?: string | null;
	/** Owner user ID */
	user_id?: string | null;
	/** Creator user ID */
	created_by?: string | null;
	/** Assigned user ID */
	assigned_to?: string | null;
	/** Funnel ID */
	funnel_id?: string | null;
	/** Whether the funnel of the lead is archived: the lead is read-only */
	funnel_archived?: boolean | null;
	/** Contact ID */
	contact_id?: string | null;
	/** Contact name */
	contact_name?: string | null;
	/** Lead name */
	name?: string | null;
	/** Person ID */
	person_id?: string | null;
	/** Person name */
	person_name?: string | null;
	/** Deal value as decimal string */
	value?: string | null;
	/** Deal potential as a decimal string */
	potential?: string | null;
	/** Due date in ISO 8601 format */
	due_date?: string | null;
	/** Current stage ID */
	stage_id?: string | null;
	/** Creation date in ISO 8601 format */
	created_at?: string | null;
	/** Last update date in ISO 8601 format */
	updated_at?: string | null;
	/** Custom fields */
	custom_fields?: Array<Record<string, HoldedJsonValue>> | null;
	/** Lead status */
	status?: string | null;
};

export type HoldedNextEmployeeShiftApiDto = {
	/** Date of the next published shift, in yyyy-MM-dd format */
	date?: string | null;
	/** The next published shift */
	shift?: HoldedEmployeeShiftApiDto | null;
};

export type HoldedPaymentMethodApiDto = {
	/** Unique identifier of the payment method */
	id?: string | null;
	/** Display name of the payment method */
	name?: string | null;
	/** Discriminator for the payment method kind: 'manual' for manually created methods, or the provider slug for connected gateways (stripe, paypal, gocardless, square, monei, wallet) */
	type?: string | null;
	/** Current status of the payment method: 'connected' means active and usable. Online gateways may also have disconnected, access_denied, verification_required, or verification_in_review. */
	status?: string | null;
	/** Whether this method is the account default for online payments */
	isDefault?: boolean | null;
	/** Associated banking account ID, if configured */
	bankingAccountId?: string | null;
	/** Number of days until payment is due (manual methods only) */
	dueDays?: number | null;
	/** Gateway connection identifier (online methods only) */
	connectionId?: string | null;
};

export type HoldedProjectApiDto = {
	/** Unique identifier */
	id?: string | null;
	/** Project name */
	name?: string | null;
	/** Project description */
	description?: string | null;
	/** Project type */
	type?: string | null;
	/** Project icon */
	icon?: string | null;
	/** Project color */
	color?: string | null;
	/** Project key */
	key?: string | null;
	/** Project scope */
	scope?: string | null;
	/** Project members keyed by user ID */
	users?: Record<
		string,
		{
			/** User display name */
			name?: string | null;
			/** Member role in the project */
			role?: string | null;
		}
	> | null;
	/** Contact ID */
	contact_id?: string | null;
	/** Contact name */
	contact_name?: string | null;
	/** Start date, formatted according to the account's date settings */
	start_date?: string | null;
	/** Due date, formatted according to the account's date settings */
	due_date?: string | null;
	/** Tags */
	tags?: Array<string> | null;
	/** Whether the project is archived */
	archived?: boolean | null;
	/** Project status */
	status?: number | null;
	/** Total number of tasks */
	number_of_tasks?: number | null;
	/** Number of completed tasks */
	completed_tasks?: number | null;
	/** Whether the project is billable */
	billable?: boolean | null;
};

export type HoldedProjectTimeApiDto = {
	/** Unique identifier */
	id?: string | null;
	/** ID of the project the entry belongs to */
	project_id?: string | null;
	/** Name of the project the entry belongs to */
	project_name?: string | null;
	/** Duration in seconds */
	duration?: number | null;
	/** Display name of the user who logged the entry, also once they left the team; empty when that user no longer exists or has no name */
	user_name?: string | null;
	/** Description */
	description?: string | null;
	/** Cost per hour as a decimal string, resolved from the project cost configuration */
	cost_per_hour?: string | null;
	/** Id of the user who logged the entry; not an employee id. To filter by employee, pass `employee_id`. */
	user_id?: string | null;
	/** Task ID */
	task_id?: string | null;
	/** Date, formatted according to the account's date settings */
	date?: string | null;
	/** Whether the entry is approved */
	approved?: boolean | null;
	/** Total cost as a decimal string, resolved from the project cost configuration */
	total_cost?: string | null;
	/** Category */
	category?: string | null;
};

export type HoldedReceivedItemApiDto = {
	/** Stock Keeping Unit code */
	sku?: string | null;
	/** Product name */
	name?: string | null;
	/** Total units ordered */
	total?: number | null;
	/** Units already received */
	received?: number | null;
	/** Units pending receipt */
	pending?: number | null;
};

export type HoldedRecurrencyDetailApiDto = {
	/** Unique identifier of the recurrency */
	id?: string | null;
	/** Recurrency name */
	name?: string | null;
	/** Hex color code used to display the recurrency */
	color?: string | null;
	/** Start date of the recurrency range (ISO 8601) */
	start_date?: string | null;
	/** End date of the recurrency range (ISO 8601) */
	end_date?: string | null;
	/** Start time of each occurrence (HH:MM). Null for flexible schedules. */
	start_time?: string | null;
	/** End time of each occurrence (HH:MM). Null for flexible schedules. A value earlier than start_time is a valid overnight shift. */
	end_time?: string | null;
	/** Free-text note attached to the recurrency */
	note?: string | null;
	/** Whether each occurrence has a flexible schedule (no fixed start/end times) */
	flexible_schedule?: boolean | null;
	/** Total duration in minutes of each occurrence. For fixed schedules this is computed from start_time/end_time; for flexible schedules it is the value provided at creation. */
	duration_minutes?: number | null;
	/** Repetition frequency of the pattern */
	frequency?: string | null;
	/** Identifiers of the employees currently assigned to an active occurrence of this series. Employees whose occurrence was individually edited (a recurrency exception) or removed are not included. */
	employee_ids?: Array<string> | null;
	/** Days of the week the pattern repeats on (e.g. "mon", "wed"). Always empty for "daily" and "monthly" frequencies — it only applies to "weekly". */
	work_days?: Array<string> | null;
	/** Breaks of each fixed-schedule occurrence. Always empty for flexible schedules. */
	breaks?: Array<{
		duration_minutes?: number | null;
		start_time?: string | null;
		end_time?: string | null;
	}> | null;
	/** Dates (ISO 8601, ascending) within the recurrency range that still have a live occurrence — cancelled or archived shifts are excluded. May include dates whose only live occurrence belongs to an employee no longer listed in employee_ids: a recurrency exception (an occurrence individually edited… */
	occurrence_dates?: Array<string> | null;
	/** Creation date of the recurrency (ISO 8601) */
	created_at?: string | null;
	/** Last modification date of the recurrency (ISO 8601). Null when it has never been modified. */
	updated_at?: string | null;
};

export type HoldedShiftSummaryApiDto = {
	/** Unique identifier of the shift */
	id?: string | null;
	/** Shift name */
	name?: string | null;
	/** Hex color code used to display the shift */
	color?: string | null;
	/** Whether the shift has a flexible schedule (no fixed start/end times) */
	flexible_schedule?: boolean | null;
	/** Shift start time (HH:MM). Null for flexible shifts. */
	start_time?: string | null;
	/** Shift end time (HH:MM). Null for flexible shifts. */
	end_time?: string | null;
	/** Shift duration in minutes. Computed for fixed shifts; user-defined total for flexible shifts. */
	duration_minutes?: number | null;
};

export type HoldedTaskApiDto = {
	/** Unique identifier */
	id?: string | null;
	/** Project ID */
	project_id?: string | null;
	/** List ID */
	list_id?: string | null;
	/** Task name */
	name?: string | null;
	/** Task description */
	description?: string | null;
	/** Task index as a decimal string */
	index?: string | null;
	/** Task status */
	status?: string | null;
	/** The status's display name in the account, as the user sees it */
	status_name?: string | null;
	/** Task priority */
	priority?: number | null;
	/** Story points */
	story_points?: number | null;
	/** Task type */
	type?: string | null;
	/** Start date, formatted according to the account's date settings */
	start_date?: string | null;
	/** Due date, formatted according to the account's date settings */
	due_date?: string | null;
	/** Whether the task is archived */
	archived?: boolean | null;
	/** Last update date in ISO 8601 */
	updated_at?: string | null;
	/** Creation date in ISO 8601 */
	created_at?: string | null;
	/** Assigned user IDs */
	assigned_to?: Array<string> | null;
	/** Task comments */
	comments?: Array<Record<string, HoldedJsonValue>> | null;
	/** Whether the task is featured */
	featured?: boolean | null;
	/** Task reference */
	reference?: string | null;
};

export type HoldedUsageApiDto = {
	/** Usage type identifier */
	type?: string | null;
	/** Period in YYYY-MM format */
	period?: string | null;
	/** Total API calls in this period */
	usage?: number | null;
	/** Maximum allowed calls for this period */
	limit?: number | null;
	/** Number of usage records aggregated */
	count?: number | null;
	/** Breakdown by API endpoint type */
	secondary_usages?: Record<string, HoldedJsonValue> | null;
	/** Token usage aggregated by user id */
	user_usages?: Record<string, HoldedJsonValue> | null;
	/** Next plan with a higher limit, null if already at the top tier */
	next_plan?: string | null;
	/** Base plan limit for next_plan, null when next_plan is null */
	next_limit?: number | null;
};

export type HoldedOperationInputs = {
	'account.deleteAccountUser': {
		/** User ID (24-character hex ObjectId) */
		userId: string;
	};
	'account.deleteAccountUserInvitation': {
		/** Invitation ID (24-character hex ObjectId) */
		invitationId: string;
	};
	'account.get': Record<string, never>;
	'account.inviteAccountUser': {
		/** Email address of the user to invite */
		email: string;
		/** Role identifier to assign to the invited user */
		role_id: string;
	};
	'account.listAccountUsers': {
		/** Opaque cursor for pagination */
		cursor?: string;
		/** Maximum number of users to return per page. Defaults to 50, maximum 200. */
		limit?: number;
	};
	'account.updateAccountUser': {
		/** User ID (24-character hex ObjectId) */
		userId: string;
		/** Role to assign to the user */
		role: string;
	};
	'accounting.createAccountingAccount': {
		/** Chart-of-accounts group code (1–4 digits). The full account number is auto-assigned within this group when `number` is absent. Must be 1–4 digits. */
		prefix: number;
		/** Exact account number to assign (e.g. 70000013). Must start with `prefix`. When provided the number is used as-is and must be unique; otherwise the next available number in the group is assigned. */
		number?: number | null;
		/** Display name for the accounting account */
		name: string;
		/** Optional description of the account purpose */
		description?: string | null;
		/** Hex color code for UI display */
		color?: string | null;
	};
	'accounting.createLedgerEntry': {
		/** Ledger entry date in ISO 8601 format */
		date: string;
		/** Free-text notes for the ledger entry */
		notes?: string | null;
		/** Contact identifier linked to this entry */
		contact_id?: string | null;
		lines: Array<{
			/** Full account number from the chart of accounts — the number field, not the prefix */
			account: number;
			/** Line description */
			description?: string | null;
			/** Debit amount as decimal string */
			debit: string;
			/** Credit amount as decimal string */
			credit: string;
			/** List of tags to categorize this line */
			tags?: Array<string>;
		}>;
	};
	'accounting.deleteLedgerEntry': {
		/** Ledger entry ID (24-char hex ObjectId) */
		ledgerEntryId: string;
	};
	'accounting.getLedgerEntry': {
		/** Ledger entry ID (24-char hex ObjectId) */
		ledgerEntryId: string;
	};
	'accounting.listAccountingAccounts': {
		/** Include archived accounts when true */
		archived?: boolean;
		/** Filter accounts with activity from this date (YYYY-MM-DD) */
		start_date?: string;
		/** Filter accounts with activity up to this date (YYYY-MM-DD) */
		end_date?: string;
		/** Include accounts with no transactions when true */
		include_empty?: boolean;
		/** Case-insensitive partial search on account name or number */
		text?: string;
	};
	'accounting.listLedgerEntries': {
		/** Filter entries from this date onward */
		start_date: string;
		/** Filter entries up to and including this date */
		end_date: string;
		/** Opaque cursor for pagination */
		cursor?: string;
		/** Maximum number of ledger entries to return per page. Defaults to 50, maximum 200. */
		limit?: number;
		/** Filter entries by accounting account number (e.g. 70500001). Returns only entries posted to this exact account. */
		account?: number;
	};
	'bankingAccounts.archive': {
		/** Banking account identifier */
		id: string;
	};
	'bankingAccounts.create': {
		/** Display name for the banking account */
		name: string;
		/** Banking account type */
		type: 'bank' | 'card' | 'gateway' | 'cash';
		/** ISO 4217 currency code */
		currency?: string;
		/** International Bank Account Number */
		iban?: string | null;
		/** Bank Identifier Code (SWIFT) */
		bic?: string | null;
		/** Local bank account number */
		account_number?: string | null;
		/** SEPA creditor identifier for direct debits */
		creditor_id?: string | null;
		/** Issuer identifier for payment orders */
		issuer_id?: string | null;
	};
	'bankingAccounts.createBankMovement': {
		/** Banking account identifier */
		bankingAccountId: string;
		data:
			| {
					/** Movement amount in the banking account currency. Positive for credits (money in), negative for debits (money out). Decimal as string or JSON number, with a dot as the decimal separator and no thousands separator: `10,50` or `1,000.50` is rejected with 400. Without `balance`, it moves the stored… */
					amount: string;
					/** Free-text description of the movement */
					description: string;
					/** Value date of the movement (ISO 8601 date or date-time). Defaults to today if omitted. */
					value_date?: string | null;
					/** Bank balance after the movement (saldo), in the banking account currency, as the bank statement shows it. Decimal as string. Omit it unless the user gives it: never compute or guess it. When given, the stored balance of the banking account follows the latest bank balance. Same number format as… */
					balance?: string | null;
			  }
			| Array<{
					/** Movement amount. Positive for credits, negative for debits. Decimal as string or JSON number, with a dot as the decimal separator and no thousands separator: `10,50` or `1,000.50` is rejected with 400. */
					amount: string;
					description: string;
					value_date?: string | null;
					/** Bank balance after the movement (saldo), as the bank statement shows it. Decimal as string. Omit it unless the user gives it: never compute or guess it. Same number format as `amount`. */
					balance?: string | null;
			  }>;
	};
	'bankingAccounts.delete': {
		/** Banking account identifier */
		id: string;
	};
	'bankingAccounts.get': {
		/** Banking account identifier */
		id: string;
	};
	'bankingAccounts.list': {
		/** Opaque cursor for pagination */
		cursor?: string;
		/** Maximum number of banking accounts to return per page */
		limit?: number;
		/** Filter banking accounts by account type. Allowed values: `bank` (bank account), `card` (credit or debit card), `gateway` (payment gateway such as Stripe or PayPal), `cash` (cash register / petty cash). */
		type?: 'bank' | 'card' | 'gateway' | 'cash';
		/** Filter by archived state. `true` returns only archived accounts, `false` returns only active accounts. Omit to return both (default). */
		archived?: boolean;
	};
	'bankingAccounts.listBankingAccountBankMovements': {
		/** Banking account identifier */
		id: string;
		/** Opaque cursor returned by the previous page */
		cursor?: string;
		/** Maximum number of movements per page. Defaults to 50, maximum 200. */
		limit?: number;
		/** Inclusive lower bound on the movement value date (ISO 8601 date or date-time) */
		start_date?: string;
		/** Inclusive upper bound on the movement value date (ISO 8601 date or date-time) */
		end_date?: string;
		/** Reconciliation statuses to filter by: 'pending' (not reconciled), 'reconciled' (fully matched), 'partial' (partially matched), 'forced_reconciled' (manually marked). */
		status?: Array<'pending' | 'reconciled' | 'partial' | 'forced_reconciled'>;
	};
	'bankingAccounts.listBankingAccountCashMovements': {
		/** Banking account identifier */
		id: string;
		/** Opaque cursor returned by the previous page */
		cursor?: string;
		/** Maximum number of movements per page. Defaults to 50, maximum 200. */
		limit?: number;
		/** Inclusive lower bound on the movement accounting date (ISO 8601 date or date-time) */
		start_date?: string;
		/** Inclusive upper bound on the movement accounting date (ISO 8601 date or date-time) */
		end_date?: string;
	};
	'bankingAccounts.reconcileTransactionWithDocument': {
		/** Banking account identifier */
		bankingAccountId: string;
		/** Bank movement identifier */
		movementId: string;
		/** Documents to reconcile against the bank movement. Provide one or more entries when splitting a single movement across multiple documents. Omit to mark the movement as reconciled without linking any document. */
		documents?: Array<{
			/** Identifier of the Holded document to match against */
			document_id: string;
			/** Document type */
			document_type:
				| 'invoice'
				| 'salesreceipt'
				| 'purchase'
				| 'creditnote'
				| 'purchaserefund'
				| 'payroll'
				| 'payment'
				| 'remittance'
				| 'purchasereceipt'
				| 'collection'
				| 'receipt'
				| 'entry';
		}>;
	};
	'bankingAccounts.reconcileTransactionWithEntry': {
		/** Banking account identifier */
		bankingAccountId: string;
		/** Bank movement identifier */
		movementId: string;
		/** What the movement is booked against. Never the banking account's own accounting account. */
		lines: Array<{
			/** Accounting account the line is booked to */
			accounting_account_id: string;
			/** Amount of the line, positive whatever the movement's sign, as a decimal string with at most two decimals, in the account's accounting currency (the movement's own unless the banking account is held in a foreign currency) */
			amount: string;
			/** What the line is for, usually the movement's description */
			description: string;
		}>;
		/** Notes kept on the entry */
		notes?: string | null;
	};
	'bankingAccounts.sync': {
		/** Banking account identifier */
		id: string;
		/** First day to synchronize, as an ISO 8601 date (YYYY-MM-DD) or datetime. A datetime is converted to the account timezone and its day is used */
		since?: string;
		/** Last day to synchronize, as an ISO 8601 date (YYYY-MM-DD) or datetime. A datetime is converted to the account timezone and its day is used. Requires `since` and cannot be earlier than it */
		until?: string;
	};
	'bankingAccounts.update': {
		/** Banking account identifier */
		id: string;
		/** Display name for the banking account */
		name: string;
		/** ISO 4217 currency code */
		currency: string;
		/** Linked accounting account identifier */
		accounting_account_id: string;
		/** Whether to automatically sync transactions from the bank */
		auto_sync: boolean;
		/** International Bank Account Number */
		iban?: string | null;
		/** Bank Identifier Code (SWIFT) */
		bic?: string | null;
		/** SEPA creditor identifier for direct debits */
		creditor_id?: string | null;
		/** Issuer identifier for payment orders */
		issuer_id?: string | null;
		/** Whether this is the default banking account */
		default_account?: boolean;
	};
	'bookings.create': {
		/** Location identifier */
		location_id: string;
		/** Service identifier */
		service_id: string;
		/** Booking start time as ISO 8601 datetime. Use the exact `from` value returned by the slots endpoint (e.g. 2024-01-15T10:30:00+01:00). The timezone offset must match the slot timezone — do not convert to UTC. */
		date_time: string;
		/** ISO 639-1 language code */
		language: string;
		/** Custom field values */
		custom_fields?: Array<{
			/** Custom field key */
			key?: string;
			/** Custom field value */
			value?: string | null;
		}>;
	};
	'bookings.delete': {
		/** Booking ID (24-char hex ObjectId) */
		bookingId: string;
	};
	'bookings.get': {
		/** Booking ID (24-char hex ObjectId) */
		bookingId: string;
	};
	'bookings.getBookingLocationSlots': {
		/** Location ID (24-char hex ObjectId) */
		locationId: string;
		/** Service identifier */
		service_id: string;
		/** Date in YYYY-MM-DD format */
		day: string;
	};
	'bookings.list': {
		/** Filter bookings starting from this date. Accepts ISO 8601 datetime (e.g. 2024-01-01T00:00:00+00:00) or date only (e.g. 2024-01-01) */
		start_date?: string;
		/** Filter bookings up to this date (inclusive). Accepts ISO 8601 datetime (e.g. 2024-12-31T23:59:59+00:00) or date only (e.g. 2024-12-31). A date-only value includes the full day up to 23:59:59. */
		end_date?: string;
		/** Filter by service identifier */
		service_id?: string;
		/** Field to sort by */
		sort_field?: 'start_time' | 'created_at';
		/** Sort direction */
		sort_order?: 'asc' | 'desc';
		/** Opaque cursor for pagination */
		cursor?: string;
		/** Number of items per page */
		limit?: number;
	};
	'bookings.listBookingLocations': Record<string, never>;
	'bookings.update': {
		/** Booking ID (24-char hex ObjectId) */
		bookingId: string;
		/** New booking start time in the user's local timezone. Use ISO 8601 format without UTC offset (e.g. 2024-01-15T10:30:00) so the API interprets it in the account timezone. Do not use +00:00 — it will shift the stored time by the account's UTC offset. Date-only (e.g. 2024-01-15) is also accepted. */
		date_time?: string | null;
		/** Updated custom field values */
		custom_fields?: Array<{
			/** Custom field key */
			key?: string;
			/** Custom field value */
			value?: string | null;
		}> | null;
	};
	'businessPlan.listBusinessPlanGoals': {
		/** Start of the reporting range (inclusive, snapped to the first day of its month) */
		start_date: string;
		/** End of the reporting range (inclusive — any day within the last desired month) */
		end_date: string;
		/** Goal tree to query. Only "profit_and_loss" is supported today. */
		tree: 'profit_and_loss';
		/** Business Plan scenario to query — see GET /api/v2/business-plan/scenarios. Defaults to the account's main scenario. */
		scenario_id?: string;
		/** Restrict the response to a single accounting account. Omit to return every account in the tree. */
		accounting_account_id?: string;
		/** When true, excludes accounting accounts with no goal set anywhere in the requested range. Without it, a chart of accounts with few goals mostly returns rows with goal: null — this filters those out before pagination, so pages are not spent on empty accounts. */
		only_with_goals?: boolean;
		/** Opaque cursor for pagination */
		cursor?: string;
		/** Maximum number of accounting accounts to return per page. Defaults to 50, maximum 200. */
		limit?: number;
	};
	'businessPlan.listBusinessPlanScenarios': Record<string, never>;
	'contactGroups.create': {
		/** Group name */
		name: string;
		/** Group description */
		description?: string;
		/** Group color (hex code) */
		color?: string;
	};
	'contactGroups.delete': {
		/** Contact Group ID (24-char hex ObjectId) */
		contactGroupId: string;
	};
	'contactGroups.get': {
		/** Contact Group ID (24-char hex ObjectId) */
		contactGroupId: string;
	};
	'contactGroups.listContactGroups': {
		/** Pagination cursor returned by the previous response. Omit to start from the first page. */
		cursor?: string;
		/** Maximum number of items to return */
		limit?: number;
	};
	'contactGroups.update': {
		/** Contact Group ID (24-char hex ObjectId) */
		contactGroupId: string;
		/** Group name */
		name?: string;
		/** Group description */
		description?: string;
		/** Group color (hex code) */
		color?: string;
	};
	'contacts.attachContactFile': {
		/** Contact ID (24-char hex ObjectId) */
		contactId: string;
		file: FileInput;
	};
	'contacts.bulkArchiveContacts': {
		/** List of contact IDs to archive (24-char hex ObjectId each) */
		contact_ids: Array<string>;
	};
	'contacts.bulkDeleteContacts': {
		/** List of contact IDs to delete (24-char hex ObjectId each) */
		contact_ids: Array<string>;
	};
	'contacts.create': {
		/** Contact full name or company name */
		name: string;
		/** Tax identification number (NIF, CIF, etc.) */
		code?: string | null;
		/** EU VAT number */
		vat_number?: string | null;
		/** Commercial or trade name, if different from legal name */
		trade_name?: string | null;
		/** Your external reference identifier for this contact */
		custom_id?: string | null;
		/** True if the contact is an individual, false if a company */
		is_person?: boolean;
		/** Email address. Several can be sent separated by commas or semicolons: the first is the primary, the rest are returned in `extra_emails`. Invalid ones are ignored (400 if none is valid). */
		email?: string | null;
		/** Landline phone number */
		phone?: string | null;
		/** Mobile phone number */
		mobile?: string | null;
		/** Website URL */
		website?: string | null;
		/** Contact classification */
		type?: 'client' | 'debtor' | 'supplier' | 'creditor' | 'lead' | null;
		/** Number of the accounting account (chart of accounts) used when this contact acts as a client */
		client_record?: number | null;
		/** Number of the accounting account (chart of accounts) used when this contact acts as a supplier */
		supplier_record?: number | null;
		/** IBAN bank account number */
		iban?: string | null;
		/** SWIFT/BIC code of the bank */
		swift?: string | null;
		/** SEPA mandate reference for direct debit collections */
		sepa_ref?: string | null;
		/** Date the SEPA direct debit mandate was signed */
		sepa_date?: string | null;
		/** Fiscal operation type of the contact (e.g. general, intra, receq, exento). Must be one of the operations defined by the account tax scheme */
		tax_operation?: string | null;
		/** Billing address */
		bill_address?: {
			/** Street address */
			address?: string | null;
			/** City */
			city?: string | null;
			/** Postal or ZIP code */
			postal_code?: string | null;
			/** Province or state */
			province?: string | null;
			/** Country name */
			country?: string | null;
			/** ISO 3166-1 alpha-2 country code */
			country_code?: string | null;
			/** Additional address information */
			info?: string | null;
		} | null;
		/** Shipping addresses of the contact */
		shipping_addresses?: Array<{
			/** Label for this shipping address */
			name: string;
			/** Street address */
			address?: string | null;
			/** City name */
			city?: string | null;
			/** Postal or ZIP code */
			postal_code?: string | null;
			/** State or province */
			province?: string | null;
			/** Country name */
			country?: string | null;
			/** ISO 3166-1 alpha-2 country code */
			country_code?: string | null;
			/** Public notes about this address */
			notes?: string | null;
			/** Internal notes not visible to the contact */
			private_notes?: string | null;
		}>;
		/** Social network profiles of the contact. `website` is also used as the contact website when the top-level `website` is not sent */
		social_networks?: {
			/** Handle or URL for `facebook` */
			facebook?: string | null;
			/** Handle or URL for `twitter` */
			twitter?: string | null;
			/** Handle or URL for `instagram` */
			instagram?: string | null;
			/** Handle or URL for `google` */
			google?: string | null;
			/** Handle or URL for `linkedin` */
			linkedin?: string | null;
			/** Handle or URL for `pinterest` */
			pinterest?: string | null;
			/** Handle or URL for `foursquare` */
			foursquare?: string | null;
			/** Handle or URL for `youtube` */
			youtube?: string | null;
			/** Handle or URL for `vimeo` */
			vimeo?: string | null;
			/** Handle or URL for `wordpress` */
			wordpress?: string | null;
			/** Handle or URL for `website` */
			website?: string | null;
		} | null;
		/** Tags attached to the contact */
		tags?: Array<string> | null;
		/** Internal notes attached to the contact. */
		notes?: Array<{
			/** Identifier of an existing note to update. Omit it to create a new note */
			note_id?: string | null;
			/** Title of the note */
			name: string;
			/** Content of the note */
			description: string;
			/** Color label of the note */
			color?: string | null;
		}> | null;
		/** User-defined custom fields */
		custom_fields?: Array<{
			/** Custom field identifier */
			field?: string;
			/** Value stored in the custom field */
			value?: (string | number | boolean) | null;
		}> | null;
		/** Default settings applied to documents created for this contact */
		defaults?: {
			/** Id of an active sales accounting account of this account, as GET /api/v2/sales-channels lists them. Its account number, sent as a string, is also accepted and stored as the id. An invalid value returns 400; an unknown, archived or non-sales account returns 422. */
			sales_channel?: string | null;
			/** Id of an active expenses accounting account of this account, as GET /api/v2/expenses-accounts lists them. Its account number, sent as a string, is also accepted and stored as the id. An invalid value returns 400; an unknown, archived or non-expenses account returns 422. */
			expenses_account?: string | null;
			/** Default payment due days */
			due_days?: number | null;
			/** Default fixed payment day of the month */
			payment_day?: number | null;
			/** Default payment method identifier */
			payment_method?: string | null;
			/** Default discount percentage */
			discount?: number | null;
			/** Default document language code */
			language?: string | null;
			/** Default currency code */
			currency?: string | null;
			/** Default sales tax keys applied to sales documents */
			sales_tax?: Array<string> | null;
			/** Default purchases tax keys applied to purchase documents */
			purchases_tax?: Array<string> | null;
			/** Whether the contact accumulates in tax form 347. Defaults to true when omitted. */
			accumulate_in_form_347?: boolean | null;
			/** Default numbering series applied to new documents of each type created for this contact. Each value must be a valid numbering series ID; invalid or unrecognized IDs are silently ignored (stored as null). */
			numbering_series?: {
				/** Numbering series ID for invoices */
				invoice?: string | null;
				/** Numbering series ID for receipts */
				receipt?: string | null;
				/** Numbering series ID for sales orders */
				salesorder?: string | null;
				/** Numbering series ID for estimates */
				estimate?: string | null;
				/** Numbering series ID for purchase orders */
				order?: string | null;
				/** Numbering series ID for proforma invoices */
				proform?: string | null;
				/** Numbering series ID for waybills */
				waybill?: string | null;
			} | null;
		} | null;
	};
	'contacts.createContactShippingAddress': {
		/** Contact ID (24-char hex ObjectId) */
		contactId: string;
		/** Label for this shipping address */
		name: string;
		/** Street address */
		address?: string | null;
		/** City name */
		city?: string | null;
		/** Postal or ZIP code */
		postal_code?: string | null;
		/** State or province */
		province?: string | null;
		/** Country name */
		country?: string | null;
		/** ISO 3166-1 alpha-2 country code */
		country_code?: string | null;
		/** Public notes about this address */
		notes?: string | null;
		/** Internal notes not visible to the contact */
		private_notes?: string | null;
	};
	'contacts.delete': {
		/** Contact ID (24-char hex ObjectId) */
		contactId: string;
	};
	'contacts.deleteContactShippingAddress': {
		/** Contact ID (24-char hex ObjectId) */
		contactId: string;
		/** Shipping address ID (24-char hex ObjectId) */
		shippingId: string;
	};
	'contacts.get': {
		/** Contact ID (24-char hex ObjectId) */
		contactId: string;
	};
	'contacts.getContactAttachment': {
		/** Contact ID (24-char hex ObjectId) */
		contactId: string;
		/** Attachment file name (case-insensitive match) */
		filename: string;
	};
	'contacts.getContactPortalLink': {
		/** Contact ID (24-char hex ObjectId) */
		contactId: string;
	};
	'contacts.listContactAttachments': {
		/** Contact ID (24-char hex ObjectId) */
		contactId: string;
	};
	'contacts.listContactShippingAddresses': {
		/** Contact ID (24-char hex ObjectId) */
		contactId: string;
	};
	'contacts.listContacts': {
		/** Filter contacts by exact phone number match */
		phone?: string;
		/** Filter contacts by exact mobile number match */
		mobile?: string;
		/** Filter contacts by exact email address match */
		email?: string;
		/** Filter contacts by your external reference identifier */
		custom_id?: string;
		/** Filter contacts by exact tax identification number (NIF/CIF) */
		code?: string;
		/** Only the contacts of this type, matched exactly: `client` is clients only and `debtor` is a type of its own. Contacts without a type match none, and an empty value applies no filter. Archived contacts are included, as everywhere in this list. */
		type?: 'client' | 'debtor' | 'supplier' | 'creditor' | 'lead';
		/** Order by when the contacts were created, as the contact id records it (to the second; the `created_at` field can be empty on old contacts): `created_at` oldest first (the default), `-created_at` newest first. `sort=-created_at&limit=1` is the most recently created contact. Keep the same `sort`… */
		sort?: 'created_at' | '-created_at';
		/** Opaque cursor for pagination. Use the value returned in the previous response to fetch the next page. */
		cursor?: string;
		/** Maximum number of contacts to return per page. Defaults to 50, maximum 200. */
		limit?: number;
	};
	'contacts.patch': {
		/** Contact ID (24-char hex ObjectId) */
		contactId: string;
		/** Contact full name or company name */
		name?: string;
		/** Tax identification number (NIF, CIF, etc.) */
		code?: string | null;
		/** EU VAT number */
		vat_number?: string | null;
		/** Commercial or trade name, if different from legal name */
		trade_name?: string | null;
		/** Your external reference identifier for this contact. Omitting it on an update keeps the current value; send it empty or null to clear it */
		custom_id?: string | null;
		/** True if the contact is an individual, false if a company */
		is_person?: boolean;
		/** Email address. Several can be sent separated by commas or semicolons: the first is the primary, the rest are returned in `extra_emails`. Invalid ones are ignored (400 if none is valid). */
		email?: string | null;
		/** Landline phone number */
		phone?: string | null;
		/** Mobile phone number */
		mobile?: string | null;
		/** Website URL */
		website?: string | null;
		/** Contact classification */
		type?: 'client' | 'debtor' | 'supplier' | 'creditor' | 'lead' | null;
		/** Number of the accounting account (chart of accounts) used when this contact acts as a client */
		client_record?: number | null;
		/** Number of the accounting account (chart of accounts) used when this contact acts as a supplier */
		supplier_record?: number | null;
		/** IBAN bank account number */
		iban?: string | null;
		/** SWIFT/BIC code of the bank */
		swift?: string | null;
		/** SEPA mandate reference for direct debit collections */
		sepa_ref?: string | null;
		/** Date the SEPA direct debit mandate was signed */
		sepa_date?: string | null;
		/** Fiscal operation type of the contact (e.g. general, intra, receq, exento). Must be one of the operations defined by the account tax scheme. On update, omitting it (or sending null) keeps the current value */
		tax_operation?: string | null;
		/** Billing address */
		bill_address?: {
			/** Street address */
			address?: string | null;
			/** City */
			city?: string | null;
			/** Postal or ZIP code */
			postal_code?: string | null;
			/** Province or state */
			province?: string | null;
			/** Country name */
			country?: string | null;
			/** ISO 3166-1 alpha-2 country code */
			country_code?: string | null;
			/** Additional address information */
			info?: string | null;
		} | null;
		/** Social network profiles of the contact. Omit it to keep the current values. `website` is also used as the contact website when the top-level `website` is not sent */
		social_networks?: {
			/** Handle or URL for `facebook` */
			facebook?: string | null;
			/** Handle or URL for `twitter` */
			twitter?: string | null;
			/** Handle or URL for `instagram` */
			instagram?: string | null;
			/** Handle or URL for `google` */
			google?: string | null;
			/** Handle or URL for `linkedin` */
			linkedin?: string | null;
			/** Handle or URL for `pinterest` */
			pinterest?: string | null;
			/** Handle or URL for `foursquare` */
			foursquare?: string | null;
			/** Handle or URL for `youtube` */
			youtube?: string | null;
			/** Handle or URL for `vimeo` */
			vimeo?: string | null;
			/** Handle or URL for `wordpress` */
			wordpress?: string | null;
			/** Handle or URL for `website` */
			website?: string | null;
		} | null;
		/** The whole list of tags: it replaces the stored one. To add or remove a tag, use `add_tags` or `remove_tags` instead. */
		tags?: Array<string> | null;
		/** Tags to add, keeping the ones the contact already has. A tag it already has is not added twice. */
		add_tags?: Array<string> | null;
		/** Tags to remove, keeping the other ones. Case does not matter. */
		remove_tags?: Array<string> | null;
		/** Linked contact persons (by their contact ID). Only `person_id` is read; the other fields the GET returns for each person are kept as stored. */
		contact_persons?: Array<{
			/** Contact ID of the person */
			person_id: string;
		}>;
		/** User-defined custom fields */
		custom_fields?: Array<{
			/** Custom field identifier */
			field?: string;
			/** Value stored in the custom field */
			value?: (string | number | boolean) | null;
		}> | null;
		/** Default settings applied to documents created for this contact */
		defaults?: {
			/** Id of an active sales accounting account of this account, as GET /api/v2/sales-channels lists them. Its account number, sent as a string, is also accepted and stored as the id. An invalid value returns 400; an unknown, archived or non-sales account returns 422. */
			sales_channel?: string | null;
			/** Id of an active expenses accounting account of this account, as GET /api/v2/expenses-accounts lists them. Its account number, sent as a string, is also accepted and stored as the id. An invalid value returns 400; an unknown, archived or non-expenses account returns 422. */
			expenses_account?: string | null;
			/** Default payment due days */
			due_days?: number | null;
			/** Default fixed payment day of the month */
			payment_day?: number | null;
			/** Default payment method identifier */
			payment_method?: string | null;
			/** Default discount percentage */
			discount?: number | null;
			/** Default document language code */
			language?: string | null;
			/** Default currency code */
			currency?: string | null;
			/** Default sales tax keys applied to sales documents */
			sales_tax?: Array<string> | null;
			/** Default purchases tax keys applied to purchase documents */
			purchases_tax?: Array<string> | null;
			/** Whether the contact accumulates in tax form 347. Omit it (or send null) to keep the current value. */
			accumulate_in_form_347?: boolean | null;
			/** Default numbering series applied to new documents of each type created for this contact. Each value must be a valid numbering series ID; invalid or unrecognized IDs are silently ignored (stored as null). Omit this field entirely to keep the numbering series already configured for this contact. */
			numbering_series?: {
				/** Numbering series ID for invoices */
				invoice?: string | null;
				/** Numbering series ID for receipts */
				receipt?: string | null;
				/** Numbering series ID for sales orders */
				salesorder?: string | null;
				/** Numbering series ID for estimates */
				estimate?: string | null;
				/** Numbering series ID for purchase orders */
				order?: string | null;
				/** Numbering series ID for proforma invoices */
				proform?: string | null;
				/** Numbering series ID for waybills */
				waybill?: string | null;
			} | null;
		} | null;
	};
	'contacts.searchContacts': {
		/** Search term matched against the contact `name` field (prefix matching, case- and diacritic-insensitive) */
		name: string;
		/** Opaque cursor for pagination. Use the value returned in the previous response to fetch the next page. */
		cursor?: string;
		/** Maximum number of contacts to return per page. Defaults to 50, maximum 200. */
		limit?: number;
	};
	'contacts.update': {
		/** Contact ID (24-char hex ObjectId) */
		contactId: string;
		/** Contact full name or company name */
		name: string;
		/** Tax identification number (NIF, CIF, etc.) */
		code?: string | null;
		/** EU VAT number */
		vat_number?: string | null;
		/** Commercial or trade name, if different from legal name */
		trade_name?: string | null;
		/** Your external reference identifier for this contact. Omitting it on an update keeps the current value; send it empty or null to clear it */
		custom_id?: string | null;
		/** True if the contact is an individual, false if a company */
		is_person?: boolean;
		/** Email address. Several can be sent separated by commas or semicolons: the first is the primary, the rest are returned in `extra_emails`. Invalid ones are ignored (400 if none is valid). */
		email?: string | null;
		/** Landline phone number */
		phone?: string | null;
		/** Mobile phone number */
		mobile?: string | null;
		/** Website URL */
		website?: string | null;
		/** Contact classification */
		type?: 'client' | 'debtor' | 'supplier' | 'creditor' | 'lead' | null;
		/** Number of the accounting account (chart of accounts) used when this contact acts as a client */
		client_record?: number | null;
		/** Number of the accounting account (chart of accounts) used when this contact acts as a supplier */
		supplier_record?: number | null;
		/** IBAN bank account number */
		iban?: string | null;
		/** SWIFT/BIC code of the bank */
		swift?: string | null;
		/** SEPA mandate reference for direct debit collections */
		sepa_ref?: string | null;
		/** Date the SEPA direct debit mandate was signed */
		sepa_date?: string | null;
		/** Fiscal operation type of the contact (e.g. general, intra, receq, exento). Must be one of the operations defined by the account tax scheme. On update, omitting it (or sending null) keeps the current value */
		tax_operation?: string | null;
		/** Billing address */
		bill_address?: {
			/** Street address */
			address?: string | null;
			/** City */
			city?: string | null;
			/** Postal or ZIP code */
			postal_code?: string | null;
			/** Province or state */
			province?: string | null;
			/** Country name */
			country?: string | null;
			/** ISO 3166-1 alpha-2 country code */
			country_code?: string | null;
			/** Additional address information */
			info?: string | null;
		} | null;
		/** Social network profiles of the contact. Omit it to keep the current values. `website` is also used as the contact website when the top-level `website` is not sent */
		social_networks?: {
			/** Handle or URL for `facebook` */
			facebook?: string | null;
			/** Handle or URL for `twitter` */
			twitter?: string | null;
			/** Handle or URL for `instagram` */
			instagram?: string | null;
			/** Handle or URL for `google` */
			google?: string | null;
			/** Handle or URL for `linkedin` */
			linkedin?: string | null;
			/** Handle or URL for `pinterest` */
			pinterest?: string | null;
			/** Handle or URL for `foursquare` */
			foursquare?: string | null;
			/** Handle or URL for `youtube` */
			youtube?: string | null;
			/** Handle or URL for `vimeo` */
			vimeo?: string | null;
			/** Handle or URL for `wordpress` */
			wordpress?: string | null;
			/** Handle or URL for `website` */
			website?: string | null;
		} | null;
		/** Tags attached to the contact */
		tags?: Array<string> | null;
		/** Linked contact persons (by their contact ID). Only `person_id` is read; the other fields the GET returns for each person are kept as stored. */
		contact_persons?: Array<{
			/** Contact ID of the person */
			person_id: string;
		}>;
		/** User-defined custom fields */
		custom_fields?: Array<{
			/** Custom field identifier */
			field?: string;
			/** Value stored in the custom field */
			value?: (string | number | boolean) | null;
		}> | null;
		/** Default settings applied to documents created for this contact */
		defaults?: {
			/** Id of an active sales accounting account of this account, as GET /api/v2/sales-channels lists them. Its account number, sent as a string, is also accepted and stored as the id. An invalid value returns 400; an unknown, archived or non-sales account returns 422. */
			sales_channel?: string | null;
			/** Id of an active expenses accounting account of this account, as GET /api/v2/expenses-accounts lists them. Its account number, sent as a string, is also accepted and stored as the id. An invalid value returns 400; an unknown, archived or non-expenses account returns 422. */
			expenses_account?: string | null;
			/** Default payment due days */
			due_days?: number | null;
			/** Default fixed payment day of the month */
			payment_day?: number | null;
			/** Default payment method identifier */
			payment_method?: string | null;
			/** Default discount percentage */
			discount?: number | null;
			/** Default document language code */
			language?: string | null;
			/** Default currency code */
			currency?: string | null;
			/** Default sales tax keys applied to sales documents */
			sales_tax?: Array<string> | null;
			/** Default purchases tax keys applied to purchase documents */
			purchases_tax?: Array<string> | null;
			/** Whether the contact accumulates in tax form 347. Omit it (or send null) to keep the current value. */
			accumulate_in_form_347?: boolean | null;
			/** Default numbering series applied to new documents of each type created for this contact. Each value must be a valid numbering series ID; invalid or unrecognized IDs are silently ignored (stored as null). Omit this field entirely to keep the numbering series already configured for this contact. */
			numbering_series?: {
				/** Numbering series ID for invoices */
				invoice?: string | null;
				/** Numbering series ID for receipts */
				receipt?: string | null;
				/** Numbering series ID for sales orders */
				salesorder?: string | null;
				/** Numbering series ID for estimates */
				estimate?: string | null;
				/** Numbering series ID for purchase orders */
				order?: string | null;
				/** Numbering series ID for proforma invoices */
				proform?: string | null;
				/** Numbering series ID for waybills */
				waybill?: string | null;
			} | null;
		} | null;
		/** Internal notes attached to the contact. The array is the full set: notes that are not included are deleted, and an empty array removes them all. Omit it (or send null) to keep the current notes. Every note you send gets a new updated_at, even if its content did not change. */
		notes?: Array<{
			/** Identifier of an existing note to update. Omit it to create a new note */
			note_id?: string | null;
			/** Title of the note */
			name: string;
			/** Content of the note */
			description: string;
			/** Color label of the note */
			color?: string | null;
		}> | null;
	};
	'contacts.updateContactShippingAddress': {
		/** Contact ID (24-char hex ObjectId) */
		contactId: string;
		/** Shipping address ID (24-char hex ObjectId) */
		shippingId: string;
		/** Label for this shipping address */
		name: string;
		/** Street address */
		address?: string | null;
		/** City name */
		city?: string | null;
		/** Postal or ZIP code */
		postal_code?: string | null;
		/** State or province */
		province?: string | null;
		/** Country name */
		country?: string | null;
		/** ISO 3166-1 alpha-2 country code */
		country_code?: string | null;
		/** Public notes about this address */
		notes?: string | null;
		/** Internal notes not visible to the contact */
		private_notes?: string | null;
	};
	'creditNotes.approve': {
		/** Credit Note ID (24-char hex ObjectId) */
		creditNoteId: string;
	};
	'creditNotes.attachCreditNoteFile': {
		/** Credit Note ID (24-char hex ObjectId) */
		creditNoteId: string;
		file: FileInput;
	};
	'creditNotes.create': {
		/** Identifier of an existing contact */
		contact_id: string;
		/** Name of the contact */
		contact_name?: string;
		/** Free-text description */
		description?: string | null;
		/** Issue date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2026-01-15T00:00:00+00:00) */
		date?: string;
		/** Due date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2026-01-15T00:00:00+00:00) */
		due_date?: string | null;
		/** Internal notes visible only to your team */
		notes?: string | null;
		/** When true, a line with no taxes of its own, not linked to a catalog product or service, for a contact without default taxes takes the account's default taxes: its sales taxes on a sales document, its purchases taxes on a purchase document. When false or omitted, such a line is created untaxed. */
		default_taxes?: boolean;
		/** Rich-text content printed on the credit note */
		body?: string | null;
		/** ISO 639-1 language code */
		language?: string | null;
		/** ISO 4217 currency code */
		currency?: string | null;
		/** Exchange rate */
		currency_change?: number | null;
		/** Line items to include */
		items: Array<{
			name?: string;
			/** Kind of line. `product` and `service` are billable lines whose amount (`units` × `price`, less `discount`, plus `taxes`) is added to the document total. `title` is a section-header line that shows only its `name` and carries no amount — it does not contribute to the total. Other values are… */
			type?: 'product' | 'title' | 'service' | null;
			description?: string | null;
			/** Identifier of an existing catalog product to link this line to. The id is stored as a reference associating the line with the product (used for stock and reporting). Each line field (`price`, `taxes`, ...) is taken as sent; api2 stores the line values you provide and does not itself read them… */
			product_id?: string | null;
			/** Identifier of the variant of `product_id` to link this line to. Requires `product_id`. Leave unset for a line without variant. */
			variant_id?: string | null;
			/** Identifier of an existing catalog service to link this line to. When provided, the line type is automatically set to `service`. Leave unset for a free-text line that is not a catalog service. */
			service_id?: string | null;
			units?: number | null;
			/** Unit price, as a number or as a decimal string with a dot (12.50). */
			price?: (number | string) | null;
			discount?: number | null;
			/** Tax keys applied to this line. When omitted, the contact default tax applies, or, if the contact has none, the account default tax when the request asks for it, else no tax. */
			taxes?: Array<string> | null;
			sku?: string | null;
			account?: string | null;
			project_id?: string | null;
			unit_type?: string | null;
			/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base. */
			supplied?: boolean | null;
		}>;
		/** Tags to attach */
		tags?: Array<string>;
		/** Custom field values */
		custom_fields?: Array<{
			/** Custom field identifier */
			field?: string;
			/** Value stored in the custom field */
			value?: string;
		}>;
		/** Custom document number. Use only if you do not want to assign the number via one of the numbering series created in Holded (e.g. to replicate exactly the number from another platform). The value is saved as-is, without correlativity validation. If this field is sent, number_line_id is ignored.… */
		number?: string | null;
		/** Identifier of the numbering series used to automatically assign the next correlative number. This is the recommended option, as it preserves the document order and correlativity. If both fields are sent, number takes priority and number_line_id is ignored. */
		number_line_id?: string | null;
		/** Identifier of the warehouse */
		warehouse_id?: string | null;
		/** Identifier of the sales channel */
		sales_channel_id?: string | null;
		/** Global discount percentage */
		discount?: number | null;
		/** Identifier of the default payment method */
		payment_method_id?: string | null;
		/** Identifier of the design template to apply to the document */
		design_id?: string | null;
		/** Structured shipping address. Omit to leave unchanged (update) or unset (create). Pass null to clear it. The address fields (name, address_line_1, city, ...) are only used with type=manual; with billing, hidden or contact they are ignored. Use type=contact with contact_address_id to point to an… */
		shipping_address?: {
			/** Address mode: manual (uses the address fields), billing (the billing address of the contact), hidden (no address displayed) or contact (an address saved on the contact, requires contact_address_id) */
			type: 'billing' | 'hidden' | 'manual' | 'contact';
			/** Name of the shipping recipient (the given name when family_name is also sent) */
			name?: string | null;
			/** Family name of the shipping recipient */
			family_name?: string | null;
			/** Company or organization of the shipping recipient */
			organization?: string | null;
			/** Primary address line */
			address_line_1?: string | null;
			/** Secondary address line */
			address_line_2?: string | null;
			/** City or locality */
			city?: string | null;
			/** Postal or ZIP code */
			postal_code?: string | null;
			/** State, province, or region */
			province?: string | null;
			/** Country name */
			country?: string | null;
			/** ISO 3166-1 alpha-2 country code */
			country_code?: string | null;
			/** Contact email for shipping */
			email?: string | null;
			/** Contact phone number for shipping */
			phone?: string | null;
			/** Mobile number for shipping */
			mobile?: string | null;
			/** Identifier of an address saved on the contact (shipping_id in the contact shipping_addresses). Required when type is contact */
			contact_address_id?: string | null;
		} | null;
	};
	'creditNotes.createCreditNotePayment': {
		/** Credit Note ID (24-char hex ObjectId) */
		creditNoteId: string;
		/** Payment amount, with a dot as decimal separator, in the currency given in `currency` (the account base currency if omitted). If omitted, the document total is recorded. */
		amount?: string | null;
		/** ISO 4217 code of the currency `amount` is in: the document's own currency (the one the API returns its amounts in), converted with the document's `currency_change`, or the account base currency, recorded as is. Any other currency is rejected. If omitted, `amount` is in the account base currency.… */
		currency?: string | null;
		/** Payment date in ISO 8601 format */
		date?: string;
		/** Identifier of the treasury account. If omitted, the account default treasury is used. */
		treasury_id?: string | null;
		description?: string | null;
	};
	'creditNotes.delete': {
		/** Credit Note ID (24-char hex ObjectId) */
		creditNoteId: string;
	};
	'creditNotes.get': {
		/** Credit Note ID (24-char hex ObjectId) */
		creditNoteId: string;
	};
	'creditNotes.getCreditNoteAttachment': {
		/** Credit Note ID (24-char hex ObjectId) */
		creditNoteId: string;
		/** Attachment identifier (filename) */
		attachmentId: string;
	};
	'creditNotes.getCreditNotePdf': {
		/** Credit Note ID (24-char hex ObjectId) */
		creditNoteId: string;
	};
	'creditNotes.list': {
		/** Maximum number of credit notes to return per page. Defaults to 50, maximum 200. */
		limit?: number;
		/** Pagination cursor returned by the previous response. Omit to start from the first page. */
		cursor?: string;
		/** Filter credit notes by contact identifier */
		contact_id?: string;
		/** Filter credit notes by payment status. "pending" matches credit notes with no payment recorded and "partial" those paid in part; both still owe a balance. "outstanding" returns the two together, and "overdue" narrows that set to a due date already past. */
		status?:
			| 'pending'
			| 'completed'
			| 'partial'
			| 'cancelled'
			| 'failed'
			| 'overdue'
			| 'outstanding';
		/** Return only credit notes issued on or after this date. Accepts ISO 8601 datetime (e.g. 2026-01-01T00:00:00+00:00) or date only (e.g. 2026-01-01) */
		start_date?: string;
		/** Return only credit notes issued on or before this date. Accepts ISO 8601 datetime (e.g. 2026-12-31T23:59:59+00:00) or date only (e.g. 2026-12-31). A date without a time (YYYY-MM-DD) includes that whole day; a value with a time is applied exactly as sent. */
		end_date?: string;
		/** Sort order for results. Prefix with - for descending. */
		sort?: 'date' | '-date' | 'dueDate' | '-dueDate' | 'total' | '-total';
		/** Filter by approval status. Use "draft" for unapproved credit notes, "approved" for approved ones. */
		approval_status?: 'draft' | 'approved';
		/** Internal. `true` answers every amount as stored, in the account base currency, instead of in each document's own currency (aggregates then return ONE bucket under the account currency). Default `false`. */
		convert_to_account_currency?: boolean;
	};
	'creditNotes.listCreditNoteAttachments': {
		/** Credit Note ID (24-char hex ObjectId) */
		creditNoteId: string;
	};
	'creditNotes.send': {
		/** Credit Note ID (24-char hex ObjectId) */
		creditNoteId: string;
		/** List of recipient email addresses. Leave it out to send to the email addresses on the document's contact; an empty list is refused. */
		emails?: Array<string> | null;
		/** Custom email subject line */
		subject?: string | null;
		/** Custom email body message */
		message?: string | null;
		/** Identifier of the email template to use */
		mail_template_id?: string | null;
		/** List of CC email addresses */
		cc?: Array<string> | null;
		/** List of BCC email addresses */
		bcc?: Array<string> | null;
	};
	'creditNotes.setCreditNotePipeline': {
		/** Credit Note ID (24-char hex ObjectId) */
		creditNoteId: string;
		pipeline_id: string;
	};
	'creditNotes.update': {
		/** Credit Note ID (24-char hex ObjectId) */
		creditNoteId: string;
		/** Issue date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2026-01-15T00:00:00+00:00) */
		date?: string;
		/** Payment due date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2026-01-15T00:00:00+00:00) */
		due_date?: string | null;
		/** Line items to include */
		items?: Array<{
			name?: string;
			/** Kind of line. `product` and `service` are billable lines whose amount (`units` × `price`, less `discount`, plus `taxes`) is added to the document total. `title` is a section-header line that shows only its `name` and carries no amount — it does not contribute to the total. Other values are… */
			type?:
				| 'product'
				| 'shipping'
				| 'title'
				| 'rounding'
				| 'refund'
				| 'ecotax'
				| 'wrapping'
				| 'service'
				| null;
			description?: string | null;
			/** Identifier of an existing catalog product to link this line to. The id is stored as a reference associating the line with the product (used for stock and reporting). Each line field (`price`, `taxes`, ...) is taken as sent; api2 stores the line values you provide and does not itself read them… */
			product_id?: string | null;
			/** Identifier of the variant of `product_id` to link this line to. Requires `product_id`. Leave unset for a line without variant. */
			variant_id?: string | null;
			units?: number | null;
			/** Unit price, as a number or as a decimal string with a dot (12.50). */
			price?: (number | string) | null;
			discount?: number | null;
			/** Tax keys applied to this line. When omitted, the contact default tax applies, or, if the contact has none, the account default tax when the request asks for it, else no tax. */
			taxes?: Array<string> | null;
			sku?: string | null;
			account?: string | null;
			project_id?: string | null;
			unit_type?: string | null;
			/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base. */
			supplied?: boolean | null;
		}>;
		/** Identifier of the design template to apply to the document */
		design_id?: string | null;
		/** Structured shipping address. Omit to leave unchanged (update) or unset (create). Pass null to clear it. The address fields (name, address_line_1, city, ...) are only used with type=manual; with billing, hidden or contact they are ignored. Use type=contact with contact_address_id to point to an… */
		shipping_address?: {
			/** Address mode: manual (uses the address fields), billing (the billing address of the contact), hidden (no address displayed) or contact (an address saved on the contact, requires contact_address_id) */
			type: 'billing' | 'hidden' | 'manual' | 'contact';
			/** Name of the shipping recipient (the given name when family_name is also sent) */
			name?: string | null;
			/** Family name of the shipping recipient */
			family_name?: string | null;
			/** Company or organization of the shipping recipient */
			organization?: string | null;
			/** Primary address line */
			address_line_1?: string | null;
			/** Secondary address line */
			address_line_2?: string | null;
			/** City or locality */
			city?: string | null;
			/** Postal or ZIP code */
			postal_code?: string | null;
			/** State, province, or region */
			province?: string | null;
			/** Country name */
			country?: string | null;
			/** ISO 3166-1 alpha-2 country code */
			country_code?: string | null;
			/** Contact email for shipping */
			email?: string | null;
			/** Contact phone number for shipping */
			phone?: string | null;
			/** Mobile number for shipping */
			mobile?: string | null;
			/** Identifier of an address saved on the contact (shipping_id in the contact shipping_addresses). Required when type is contact */
			contact_address_id?: string | null;
		} | null;
	};
	'crmFunnels.create': {
		/** Funnel name */
		name: string;
	};
	'crmFunnels.delete': {
		/** Funnel ID */
		funnelId: string;
	};
	'crmFunnels.get': {
		/** Funnel ID */
		funnelId: string;
	};
	'crmFunnels.list': {
		/** Pagination cursor returned by the previous response. Omit to start from the first page. */
		cursor?: string;
		/** Maximum number of items to return */
		limit?: number;
	};
	'crmFunnels.update': {
		/** Funnel ID */
		funnelId: string;
		/** Funnel name */
		name?: string;
		/** Funnel stages */
		stages?: Array<{
			/** Existing stage ID to update */
			id?: string;
			/** Stage name */
			name?: string;
			/** Stage description */
			description?: string;
			/** Deal probability percentage */
			deal_probability?: number;
			/** Days before a deal is considered rotting */
			rotting_days?: number;
		}>;
	};
	'deals.createCrm': {
		/** Name of the deal */
		name: string;
		/** Funnel to create the deal in; the caller must be able to write it */
		funnel_id: string;
		/** Stage of that funnel the deal starts in */
		stage_id: string;
		/** Expected value of the deal, as a decimal string and never negative */
		amount?: string;
		/** ISO 4217 currency code of `amount`; when omitted, a new deal takes the currency of the account and an existing deal keeps its own. Needs `amount` */
		currency?: string | null;
		/** Date the deal is expected to close, as `YYYY-MM-DD` or an ISO 8601 date-time; null clears it */
		expected_close_date?: string | null;
		/** User in charge of the deal, a member of the account; null clears it */
		owner_id?: string | null;
		/** Contact of the deal that is a person; null clears it */
		person_id?: string | null;
		/** Contact of the deal that is a company; null clears it */
		company_id?: string | null;
		/** Replaces the tags of the deal */
		tags?: Array<string>;
		/** Whether to mark the deal as hot */
		hot?: boolean;
		/** Probability, from 0 to 100, that the deal is won; null makes it follow its stage */
		probability?: number | null;
		/** Values to set, as a list of `{field, value}` entries: `field` is an enabled field of the funnel (see 'Get a CRM funnel'). A field sent twice is refused (400). A number field takes a number (a JSON number of at most 15 significant digits and no exponent, or a string of digits with an optional `-`… */
		custom_fields?: Array<{
			/** Identifier of the custom field: one of the funnel's `custom_fields` or of the deal's `own_custom_fields` */
			field: string;
			/** Value to set; null or an empty value clears the field */
			value: (string | number | Array<string>) | null;
		}>;
	};
	'deals.createCrmDealActivity': {
		/** Deal ID (24-char hex ObjectId) */
		dealId: string;
		/** Title of the activity, up to 200 characters */
		title: string;
		/** When the activity starts, in ISO 8601 (for example `2026-06-17T11:00:00+02:00`); a value without offset is read as UTC */
		start_date_time: string;
		/** When the activity ends, in ISO 8601; after `start_date_time`. Left out or null, the activity ends at its start */
		end_date_time?: string | null;
		/** Whether the activity takes whole days: start and end are then midnight UTC, the end being the midnight after the last day. Defaults to false */
		all_day?: boolean;
		/** Key of an activity type configured in the account, for example `call` or `meeting`, up to 100 characters */
		type_key?: string | null;
		/** Identifier of the user in charge of the activity; on create, left out or null leaves the activity without an owner, and on an update it keeps the current owner */
		owner_id?: string | null;
		/** Identifier of the contact of the activity */
		contact_id?: string | null;
		/** Where the activity takes place, up to 200 characters */
		location?: string | null;
		/** Notes of the activity, as plain text or HTML, up to 20000 characters; the HTML is sanitized */
		notes?: string | null;
	};
	'deals.createCrmDealNote': {
		/** Deal ID (24-char hex ObjectId) */
		dealId: string;
		/** Text of the note, up to 20000 characters. Line breaks are kept; HTML tags are removed. */
		body: string;
	};
	'deals.deleteCrm': {
		/** Deal ID (24-char hex ObjectId) */
		dealId: string;
	};
	'deals.deleteCrmDealActivity': {
		/** Deal ID (24-char hex ObjectId) */
		dealId: string;
		/** Activity ID (24-char hex ObjectId) */
		activityId: string;
	};
	'deals.deleteCrmDealNote': {
		/** Deal ID (24-char hex ObjectId) */
		dealId: string;
		/** Note ID (24-char hex ObjectId) */
		noteId: string;
	};
	'deals.getCrm': {
		/** Deal ID (24-char hex ObjectId) */
		dealId: string;
	};
	'deals.getCrmDealActivity': {
		/** Deal ID (24-char hex ObjectId) */
		dealId: string;
		/** Activity ID (24-char hex ObjectId) */
		activityId: string;
	};
	'deals.listCrmDealActivities': {
		/** Deal ID (24-char hex ObjectId) */
		dealId: string;
		/** Maximum number of activities to return per page. Defaults to 50, maximum 200. */
		limit?: number;
		/** Pagination cursor returned by the previous response. Omit to start from the first page. */
		cursor?: string;
	};
	'deals.listCrmDealNotes': {
		/** Deal ID (24-char hex ObjectId) */
		dealId: string;
		/** Maximum number of notes to return per page. Defaults to 50, maximum 200. */
		limit?: number;
		/** Pagination cursor returned by the previous response. Omit to start from the first page. */
		cursor?: string;
	};
	'deals.listCrmDeals': {
		/** Only the deals of this funnel; omit it for those of every active funnel the caller reaches */
		funnel_id?: string;
		/** Only the deals in this stage */
		stage_id?: string;
		/** Only the deals in this status; omit it for every status */
		status?: 'open' | 'won' | 'lost';
		/** Only the deals whose person or company is this contact */
		contact_id?: string;
		/** Only the deals in charge of this user */
		owner_id?: string;
		/** Only the deals whose name contains this text, up to 200 characters */
		search?: string;
		/** Maximum number of deals to return per page. Defaults to 50, maximum 100. */
		limit?: number;
		/** Pagination cursor returned by the previous response. Omit to start from the first page. */
		cursor?: string;
	};
	'deals.loseCrm': {
		/** Deal ID (24-char hex ObjectId) */
		dealId: string;
		/** Reason the deal was lost with, one of `lost_reasons` of its funnel */
		lost_reason_id?: string | null;
		/** Free note on why the deal was lost */
		lost_note?: string | null;
	};
	'deals.moveCrmDealToStage': {
		/** Deal ID (24-char hex ObjectId) */
		dealId: string;
		/** Stage of the funnel of the deal to move it to */
		stage_id: string;
	};
	'deals.reopenCrm': {
		/** Deal ID (24-char hex ObjectId) */
		dealId: string;
	};
	'deals.setCrmDealActivityStatus': {
		/** Deal ID (24-char hex ObjectId) */
		dealId: string;
		/** Activity ID (24-char hex ObjectId) */
		activityId: string;
		/** True marks the activity as done, false as pending */
		done: boolean;
	};
	'deals.updateCrm': {
		/** Deal ID (24-char hex ObjectId) */
		dealId: string;
		/** New name of the deal */
		name?: string;
		/** Expected value of the deal, as a decimal string and never negative */
		amount?: string;
		/** ISO 4217 currency code of `amount`; when omitted, a new deal takes the currency of the account and an existing deal keeps its own. Needs `amount` */
		currency?: string | null;
		/** Date the deal is expected to close, as `YYYY-MM-DD` or an ISO 8601 date-time; null clears it */
		expected_close_date?: string | null;
		/** User in charge of the deal, a member of the account; null clears it */
		owner_id?: string | null;
		/** Contact of the deal that is a person; null clears it */
		person_id?: string | null;
		/** Contact of the deal that is a company; null clears it */
		company_id?: string | null;
		/** Replaces the tags of the deal */
		tags?: Array<string>;
		/** Whether to mark the deal as hot */
		hot?: boolean;
		/** Probability, from 0 to 100, that the deal is won; null makes it follow its stage */
		probability?: number | null;
		/** Values to set, as a list of `{field, value}` entries: `field` is an enabled field of the funnel (see 'Get a CRM funnel') or a field of the deal itself. Only the fields sent change; null or an empty value clears a field, also one the deal can no longer be given a new value for, and a value sent… */
		custom_fields?: Array<{
			/** Identifier of the custom field: one of the funnel's `custom_fields` or of the deal's `own_custom_fields` */
			field: string;
			/** Value to set; null or an empty value clears the field */
			value: (string | number | Array<string>) | null;
		}>;
	};
	'deals.updateCrmDealActivity': {
		/** Deal ID (24-char hex ObjectId) */
		dealId: string;
		/** Activity ID (24-char hex ObjectId) */
		activityId: string;
		/** Title of the activity, up to 200 characters */
		title: string;
		/** When the activity starts, in ISO 8601 (for example `2026-06-17T11:00:00+02:00`); a value without offset is read as UTC */
		start_date_time: string;
		/** When the activity ends, in ISO 8601; after `start_date_time`. Left out or null, the activity ends at its start */
		end_date_time?: string | null;
		/** Whether the activity takes whole days: start and end are then midnight UTC, the end being the midnight after the last day. Defaults to false */
		all_day?: boolean;
		/** Key of an activity type configured in the account, for example `call` or `meeting`, up to 100 characters */
		type_key?: string | null;
		/** Identifier of the user in charge of the activity; on create, left out or null leaves the activity without an owner, and on an update it keeps the current owner */
		owner_id?: string | null;
		/** Identifier of the contact of the activity */
		contact_id?: string | null;
		/** Where the activity takes place, up to 200 characters */
		location?: string | null;
		/** Notes of the activity, as plain text or HTML, up to 20000 characters; the HTML is sanitized */
		notes?: string | null;
	};
	'deals.updateCrmDealNote': {
		/** Deal ID (24-char hex ObjectId) */
		dealId: string;
		/** Note ID (24-char hex ObjectId) */
		noteId: string;
		/** Text of the note, up to 20000 characters. Line breaks are kept; HTML tags are removed. */
		body: string;
	};
	'deals.winCrm': {
		/** Deal ID (24-char hex ObjectId) */
		dealId: string;
	};
	'developers.getUsage': Record<string, never>;
	'developers.getUsageByType': {
		/** Usage type identifier */
		type:
			| 'automation_token'
			| 'digital_signature'
			| 'ai_banking_rule_suggestion'
			| 'llm_tokens';
	};
	'documents.convert': {
		/** Type of the source document to convert from */
		source_type:
			| 'invoice'
			| 'creditnote'
			| 'estimate'
			| 'salesorder'
			| 'salesreceipt'
			| 'purchase'
			| 'order'
			| 'proform'
			| 'waybill';
		/** Identifier of the source document */
		source_id: string;
		/** Type of the target document to convert to */
		target_type:
			| 'invoice'
			| 'creditnote'
			| 'estimate'
			| 'salesorder'
			| 'salesreceipt'
			| 'purchase'
			| 'order'
			| 'proform'
			| 'waybill';
		/** Issue date for the new document in ISO 8601 format */
		date?: string | null;
		/** Due date for the new document in ISO 8601 format */
		due_date?: string | null;
		/** Identifier of the numbering series to use */
		number_line_id?: string | null;
		/** Description for the new document */
		description?: string | null;
		/** Internal notes for the new document */
		notes?: string | null;
		/** Whether to create the new document as a draft */
		draft?: boolean | null;
	};
	'employeeShifts.getNext': {
		/** Employee identifier */
		employeeId: string;
	};
	'employeeShifts.list': {
		/** Employee identifier */
		employeeId: string;
		/** Inclusive start of the range (ISO 8601). The instant is converted to the account time zone and only its calendar day is used. */
		start_date: string;
		/** Inclusive end of the range (ISO 8601), not before start_date. The instant is converted to the account time zone and only its calendar day is used. */
		end_date: string;
		/** Filter to a single shift calendar. */
		calendar_id?: string;
	};
	'employeeTimeTracking.clockIn': {
		/** Employee ID */
		employeeId: string;
		/** Latitude coordinate */
		latitude?: number | null;
		/** Longitude coordinate */
		longitude?: number | null;
	};
	'employeeTimeTracking.clockOut': {
		/** Employee ID */
		employeeId: string;
		/** Latitude coordinate */
		latitude?: number | null;
		/** Longitude coordinate */
		longitude?: number | null;
	};
	'employeeTimeTracking.createEmployeeTime': {
		/** Employee ID */
		employeeId: string;
		/** Start time in the user's local timezone. Use ISO 8601 format without UTC offset (e.g. 2026-03-01T09:00:00) so the API interprets it in the account timezone. Do not use +00:00 — it will shift the stored time by the account's UTC offset. Date-only (e.g. 2026-03-01) is also accepted. */
		start_at: string;
		/** End time in the user's local timezone. Use ISO 8601 format without UTC offset (e.g. 2026-03-01T17:00:00) so the API interprets it in the account timezone. Do not use +00:00 — it will shift the stored time by the account's UTC offset. Date-only (e.g. 2026-03-01) is also accepted. */
		end_at: string;
		/** Optional list of pauses within the time entry. Each pause must be within the start/end range. */
		pauses?: Array<{
			/** Pause start time in local time without timezone offset (e.g. 2026-03-01T14:00:00). Do NOT append +00:00 or Z. */
			start_at: string;
			/** Pause end time in local time without timezone offset (e.g. 2026-03-01T15:00:00). Do NOT append +00:00 or Z. */
			end_at: string;
		}>;
	};
	'employeeTimeTracking.deleteEmployeeTime': {
		/** Employee time entry ID */
		timeId: string;
	};
	'employeeTimeTracking.getEmployeeTime': {
		/** Employee time entry ID */
		timeId: string;
	};
	'employeeTimeTracking.listAllEmployeeTimes': {
		/** Opaque cursor for pagination. Use the value returned in the previous response to fetch the next page. */
		cursor?: string;
		/** Maximum number of items to return */
		limit?: number;
	};
	'employeeTimeTracking.listEmployeeTimes': {
		/** Employee ID */
		employeeId: string;
		/** Opaque cursor for pagination. Use the value returned in the previous response to fetch the next page. */
		cursor?: string;
		/** Maximum number of items to return */
		limit?: number;
		/** Filter entries starting on or after this date (ISO 8601, YYYY-MM-DD) */
		startDate?: string;
		/** Filter entries starting on or before this date (ISO 8601, YYYY-MM-DD) */
		endDate?: string;
	};
	'employeeTimeTracking.pause': {
		/** Employee ID */
		employeeId: string;
		/** Latitude coordinate */
		latitude?: number | null;
		/** Longitude coordinate */
		longitude?: number | null;
	};
	'employeeTimeTracking.unpause': {
		/** Employee ID */
		employeeId: string;
		/** Latitude coordinate */
		latitude?: number | null;
		/** Longitude coordinate */
		longitude?: number | null;
	};
	'employeeTimeTracking.updateEmployeeTime': {
		/** Employee time entry ID */
		timeId: string;
		/** Start time in the user's local timezone. Use ISO 8601 format without UTC offset (e.g. 2026-03-01T09:00:00) so the API interprets it in the account timezone. Do not use +00:00 — it will shift the stored time by the account's UTC offset. Date-only (e.g. 2026-03-01) is also accepted. */
		start_at: string;
		/** End time in the user's local timezone. Use ISO 8601 format without UTC offset (e.g. 2026-03-01T17:00:00) so the API interprets it in the account timezone. Do not use +00:00 — it will shift the stored time by the account's UTC offset. Date-only (e.g. 2026-03-01) is also accepted. */
		end_at: string;
		/** Optional list of pauses within the time entry. Each pause must be within the start/end range. */
		pauses?: Array<{
			/** Pause start time in local time without timezone offset (e.g. 2026-03-01T14:00:00). Do NOT append +00:00 or Z. */
			start_at: string;
			/** Pause end time in local time without timezone offset (e.g. 2026-03-01T15:00:00). Do NOT append +00:00 or Z. */
			end_at: string;
		}>;
	};
	'employees.create': {
		/** First name */
		name: string;
		/** Last name */
		last_name: string;
		/** Primary email */
		email: string;
		/** Workplace ID */
		workplace_id?: string | null;
		/** Phone number */
		phone?: string | null;
		/** Mobile number */
		mobile?: string | null;
		/** Date of birth */
		date_of_birth?: string | null;
		/** Gender */
		gender?: string | null;
		/** Main language code */
		main_language?: string | null;
		/** Nationality code */
		nationality?: string | null;
		/** Employee code */
		code?: string | null;
		/** Social security number */
		social_security_number?: string | null;
		/** IBAN */
		iban?: string | null;
		/** Reporting-to employee ID */
		reporting_to?: string | null;
		/** Team IDs */
		team_ids?: Array<string> | null;
	};
	'employees.delete': {
		/** Employee ID */
		employeeId: string;
	};
	'employees.get': {
		/** Employee ID */
		employeeId: string;
	};
	'employees.getEmployeeContract': {
		/** Employee ID */
		employeeId: string;
	};
	'employees.list': {
		/** Server-side free-text filter over name, surname, email and code, ignoring case and accents (e.g. "pablo diaz" matches "Pablo Díaz"). ALWAYS use this parameter to resolve an employee the user named — pass the user's exact text. Do NOT filter by name yourself client-side (jmespath/contains): that… */
		search?: string;
		/** Pagination cursor returned by the previous response. Omit to start from the first page. */
		cursor?: string;
		/** Maximum number of items to return */
		limit?: number;
	};
	'employees.update': {
		/** Employee ID */
		employeeId: string;
		/** First name */
		name?: string;
		/** Last name */
		last_name?: string;
		/** Primary email */
		email?: string;
		/** Workplace ID */
		workplace_id?: string | null;
		/** Phone number */
		phone?: string | null;
		/** Mobile number */
		mobile?: string | null;
		/** Date of birth */
		date_of_birth?: string | null;
		/** Gender */
		gender?: string | null;
		/** Main language code */
		main_language?: string | null;
		/** Nationality code */
		nationality?: string | null;
		/** Employee code */
		code?: string | null;
		/** Social security number */
		social_security_number?: string | null;
		/** IBAN */
		iban?: string | null;
		/** Reporting-to employee ID */
		reporting_to?: string | null;
		/** Team IDs */
		team_ids?: Array<string> | null;
	};
	'employees.updateEmployeeContract': {
		/** Employee ID */
		employeeId: string;
		/** Employee full name */
		employee?: string | null;
		/** Tax identification number (NIF/NIE) */
		nif?: string | null;
		/** Regulatory contract type code (tipo de contrato SEPE) */
		contractType: number;
		/** Social Security contribution type (e.g. "general") */
		contributionType?: string | null;
		/** Royal Decree code (Real Decreto) */
		royalDecree?: string | null;
		/** Contract start date in ISO 8601 format */
		startDate: string;
		/** Employee real seniority (antigüedad) date in ISO 8601 format; must be on or before startDate. When omitted or null, the stored seniority date of the contract is kept, so moving startDate before it requires sending seniorityDate as well. To correct startDate, send seniorityDate as well: it is not… */
		seniorityDate?: string | null;
		/** Contract end date; must be on or after startDate. Null for open-ended contracts */
		endDate?: string | null;
		/** Educational level code */
		educationalLevel?: string | null;
		/** Job title (puesto/cargo) */
		jobTitle?: string | null;
		/** Professional category */
		professionalCategory?: string | null;
		/** Weekly scheduled hours */
		scheduleHours?: number | null;
		/** Schedule mode string (e.g. "week", "fixed") */
		scheduleMode?: string | null;
		/** Working days of the week */
		workingDays?: Array<string> | null;
		/** Probation period in days */
		probationPeriodDays?: number | null;
		/** Vacation days per year */
		vacationDays?: number | null;
		/** Whether the contract was manually activated */
		isManuallyActivated?: boolean | null;
		/** Work modality (e.g. "office", "remote", "hybrid") */
		workModality?: string | null;
		/** Gross salary amount */
		salary?: number;
		/** Salary interval string (e.g. "yearly", "monthly") */
		salaryInterval?: string;
		/** Number of salary payments per year */
		salaryPayments?: number | null;
	};
	'estimates.accept': {
		/** Estimate ID (24-char hex ObjectId) */
		estimateId: string;
		/** Name of the person accepting the estimate */
		name?: string | null;
		/** Optional comment from the client */
		comment?: string | null;
	};
	'estimates.approve': {
		/** Estimate ID (24-char hex ObjectId) */
		estimateId: string;
	};
	'estimates.attachEstimateFile': {
		/** Estimate ID (24-char hex ObjectId) */
		estimateId: string;
		/** The file to attach */
		file: FileInput;
	};
	'estimates.create': {
		/** Identifier of an existing contact */
		contact_id: string;
		/** Name of the contact */
		contact_name?: string;
		/** Free-text description */
		description?: string | null;
		/** Issue date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2026-01-15T00:00:00+00:00) */
		date?: string;
		/** Expiry date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2026-01-15T00:00:00+00:00) */
		due_date?: string | null;
		/** Internal notes visible only to your team */
		notes?: string | null;
		/** When true, a line with no taxes of its own, not linked to a catalog product or service, for a contact without default taxes takes the account's default taxes: its sales taxes on a sales document, its purchases taxes on a purchase document. When false or omitted, such a line is created untaxed. */
		default_taxes?: boolean;
		/** Rich-text content printed on the estimate */
		body?: string | null;
		/** ISO 639-1 language code */
		language?: string | null;
		/** ISO 4217 currency code */
		currency?: string | null;
		/** Exchange rate */
		currency_change?: number | null;
		/** Line items to include */
		items: Array<{
			name?: string;
			/** Kind of line. `product` and `service` are billable lines whose amount (`units` × `price`, less `discount`, plus `taxes`) is added to the document total. `title` is a section-header line that shows only its `name` and carries no amount — it does not contribute to the total. Other values are… */
			type?: 'product' | 'title' | 'service' | null;
			description?: string | null;
			/** Identifier of an existing catalog product to link this line to. The id is stored as a reference associating the line with the product (used for stock and reporting). Each line field (`price`, `taxes`, ...) is taken as sent; api2 stores the line values you provide and does not itself read them… */
			product_id?: string | null;
			/** Identifier of the variant of `product_id` to link this line to. Requires `product_id`. Leave unset for a line without variant. */
			variant_id?: string | null;
			/** Identifier of an existing catalog service to link this line to. When provided, the line type is automatically set to `service`. Leave unset for a free-text line that is not a catalog service. */
			service_id?: string | null;
			units?: number | null;
			/** Unit price, as a number or as a decimal string with a dot (12.50). */
			price?: (number | string) | null;
			discount?: number | null;
			/** Tax keys applied to this line. When omitted, the contact default tax applies, or, if the contact has none, the account default tax when the request asks for it, else no tax. */
			taxes?: Array<string> | null;
			sku?: string | null;
			account?: string | null;
			project_id?: string | null;
			unit_type?: string | null;
			/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base. */
			supplied?: boolean | null;
		}>;
		/** Tags to attach */
		tags?: Array<string>;
		/** Custom field values */
		custom_fields?: Array<{
			/** Custom field identifier */
			field?: string;
			/** Value stored in the custom field */
			value?: string;
		}>;
		/** Custom document number. Use only if you do not want to assign the number via one of the numbering series created in Holded (e.g. to replicate exactly the number from another platform). The value is saved as-is, without correlativity validation. If this field is sent, number_line_id is ignored.… */
		number?: string | null;
		/** Identifier of the numbering series used to automatically assign the next correlative number. This is the recommended option, as it preserves the document order and correlativity. If both fields are sent, number takes priority and number_line_id is ignored. */
		number_line_id?: string | null;
		/** Identifier of the sales channel */
		sales_channel_id?: string | null;
		/** Global discount percentage */
		discount?: number | null;
		/** Identifier of the default payment method */
		payment_method_id?: string | null;
		/** Identifier of the design template to apply to the document */
		design_id?: string | null;
		/** Whether to show the total row in the PDF */
		show_total?: boolean | null;
		/** Whether prices are tax-included */
		tax_included?: boolean | null;
		/** Whether to show the discount rows in the PDF, including the per-item discount summary */
		show_discount?: boolean | null;
		/** Structured shipping address. Omit to leave unchanged (update) or unset (create). Pass null to clear it. The address fields (name, address_line_1, city, ...) are only used with type=manual; with billing, hidden or contact they are ignored. Use type=contact with contact_address_id to point to an… */
		shipping_address?: {
			/** Address mode: manual (uses the address fields), billing (the billing address of the contact), hidden (no address displayed) or contact (an address saved on the contact, requires contact_address_id) */
			type: 'billing' | 'hidden' | 'manual' | 'contact';
			/** Name of the shipping recipient (the given name when family_name is also sent) */
			name?: string | null;
			/** Family name of the shipping recipient */
			family_name?: string | null;
			/** Company or organization of the shipping recipient */
			organization?: string | null;
			/** Primary address line */
			address_line_1?: string | null;
			/** Secondary address line */
			address_line_2?: string | null;
			/** City or locality */
			city?: string | null;
			/** Postal or ZIP code */
			postal_code?: string | null;
			/** State, province, or region */
			province?: string | null;
			/** Country name */
			country?: string | null;
			/** ISO 3166-1 alpha-2 country code */
			country_code?: string | null;
			/** Contact email for shipping */
			email?: string | null;
			/** Contact phone number for shipping */
			phone?: string | null;
			/** Mobile number for shipping */
			mobile?: string | null;
			/** Identifier of an address saved on the contact (shipping_id in the contact shipping_addresses). Required when type is contact */
			contact_address_id?: string | null;
		} | null;
	};
	'estimates.delete': {
		/** Estimate ID (24-char hex ObjectId) */
		estimateId: string;
	};
	'estimates.get': {
		/** Estimate ID (24-char hex ObjectId) */
		estimateId: string;
	};
	'estimates.getEstimateAttachment': {
		/** Estimate ID (24-char hex ObjectId) */
		estimateId: string;
		/** Attachment identifier (filename) */
		attachmentId: string;
	};
	'estimates.getEstimatePdf': {
		/** Estimate ID (24-char hex ObjectId) */
		estimateId: string;
	};
	'estimates.list': {
		/** Maximum number of estimates to return per page. Defaults to 50, maximum 200. */
		limit?: number;
		/** Pagination cursor returned by the previous response. Omit to start from the first page. */
		cursor?: string;
		/** Filter estimates by contact identifier */
		contact_id?: string;
		/** Filter estimates by the customer's decision on the quote: "completed" is shown as **Accepted** in the app, "failed" as **Rejected**, "pending" as awaiting an answer. Independent of `billing_status`. */
		status?:
			| 'pending'
			| 'completed'
			| 'partial'
			| 'cancelled'
			| 'failed'
			| 'overdue';
		/** Filter estimates by their invoicing status (the **Billed** column in Sales > Quotes). Independent of `status`. */
		billing_status?: 'pending' | 'paid' | 'partial';
		/** Filter from this date. Accepts ISO 8601 datetime or date only (YYYY-MM-DD) */
		start_date?: string;
		/** Filter up to this date. Accepts ISO 8601 datetime or date only (YYYY-MM-DD). A date without a time (YYYY-MM-DD) includes that whole day; a value with a time is applied exactly as sent. */
		end_date?: string;
		/** Sort order for results. Prefix with - for descending. */
		sort?: 'date' | '-date' | 'dueDate' | '-dueDate' | 'total' | '-total';
		/** Filter by approval status. Use "draft" for unapproved estimates, "approved" for approved ones. */
		approval_status?: 'draft' | 'approved';
		/** Internal. `true` answers every amount as stored, in the account base currency, instead of in each document's own currency (aggregates then return ONE bucket under the account currency). Default `false`. */
		convert_to_account_currency?: boolean;
	};
	'estimates.listEstimateAttachments': {
		/** Estimate ID (24-char hex ObjectId) */
		estimateId: string;
	};
	'estimates.reject': {
		/** Estimate ID (24-char hex ObjectId) */
		estimateId: string;
		/** Name of the person rejecting the estimate */
		name?: string | null;
		/** Optional comment from the client */
		comment?: string | null;
	};
	'estimates.send': {
		/** Estimate ID (24-char hex ObjectId) */
		estimateId: string;
		/** List of recipient email addresses. Leave it out to send to the email addresses on the document's contact; an empty list is refused. */
		emails?: Array<string> | null;
		/** Custom email subject line */
		subject?: string | null;
		/** Custom email body message */
		message?: string | null;
		/** Identifier of the email template to use */
		mail_template_id?: string | null;
		/** List of CC email addresses */
		cc?: Array<string> | null;
		/** List of BCC email addresses */
		bcc?: Array<string> | null;
	};
	'estimates.setEstimatePipeline': {
		/** Estimate ID (24-char hex ObjectId) */
		estimateId: string;
		/** Identifier of the target pipeline stage */
		pipeline_id: string;
	};
	'estimates.update': {
		/** Estimate ID (24-char hex ObjectId) */
		estimateId: string;
		/** Issue date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2026-01-15T00:00:00+00:00) */
		date?: string;
		/** Payment due date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2026-01-15T00:00:00+00:00) */
		due_date?: string | null;
		/** Whether to show the total row in the PDF */
		show_total?: boolean | null;
		/** Whether prices are tax-included */
		tax_included?: boolean | null;
		/** Whether to show the discount rows in the PDF, including the per-item discount summary */
		show_discount?: boolean | null;
		/** Rich-text content printed on the estimate */
		body?: string | null;
		/** Line items to include */
		items?: Array<{
			name?: string;
			/** Kind of line. `product` and `service` are billable lines whose amount (`units` × `price`, less `discount`, plus `taxes`) is added to the document total. `title` is a section-header line that shows only its `name` and carries no amount — it does not contribute to the total. Other values are… */
			type?:
				| 'product'
				| 'shipping'
				| 'title'
				| 'rounding'
				| 'refund'
				| 'ecotax'
				| 'wrapping'
				| 'service'
				| null;
			description?: string | null;
			/** Identifier of an existing catalog product to link this line to. The id is stored as a reference associating the line with the product (used for stock and reporting). Each line field (`price`, `taxes`, ...) is taken as sent; api2 stores the line values you provide and does not itself read them… */
			product_id?: string | null;
			/** Identifier of the variant of `product_id` to link this line to. Requires `product_id`. Leave unset for a line without variant. */
			variant_id?: string | null;
			units?: number | null;
			/** Unit price, as a number or as a decimal string with a dot (12.50). */
			price?: (number | string) | null;
			discount?: number | null;
			/** Tax keys applied to this line. When omitted, the contact default tax applies, or, if the contact has none, the account default tax when the request asks for it, else no tax. */
			taxes?: Array<string> | null;
			sku?: string | null;
			account?: string | null;
			project_id?: string | null;
			unit_type?: string | null;
			/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base. */
			supplied?: boolean | null;
		}>;
		/** Identifier of the design template to apply to the document */
		design_id?: string | null;
		/** Structured shipping address. Omit to leave unchanged (update) or unset (create). Pass null to clear it. The address fields (name, address_line_1, city, ...) are only used with type=manual; with billing, hidden or contact they are ignored. Use type=contact with contact_address_id to point to an… */
		shipping_address?: {
			/** Address mode: manual (uses the address fields), billing (the billing address of the contact), hidden (no address displayed) or contact (an address saved on the contact, requires contact_address_id) */
			type: 'billing' | 'hidden' | 'manual' | 'contact';
			/** Name of the shipping recipient (the given name when family_name is also sent) */
			name?: string | null;
			/** Family name of the shipping recipient */
			family_name?: string | null;
			/** Company or organization of the shipping recipient */
			organization?: string | null;
			/** Primary address line */
			address_line_1?: string | null;
			/** Secondary address line */
			address_line_2?: string | null;
			/** City or locality */
			city?: string | null;
			/** Postal or ZIP code */
			postal_code?: string | null;
			/** State, province, or region */
			province?: string | null;
			/** Country name */
			country?: string | null;
			/** ISO 3166-1 alpha-2 country code */
			country_code?: string | null;
			/** Contact email for shipping */
			email?: string | null;
			/** Contact phone number for shipping */
			phone?: string | null;
			/** Mobile number for shipping */
			mobile?: string | null;
			/** Identifier of an address saved on the contact (shipping_id in the contact shipping_addresses). Required when type is contact */
			contact_address_id?: string | null;
		} | null;
	};
	'events.create': {
		/** Event name */
		name: string;
		/** Owner user ID */
		user_id?: string | null;
		/** Associated contact ID */
		contact_id?: string | null;
		/** Contact display name, kept only together with `contact_id` */
		contact_name?: string | null;
		/** Activity type key (e.g. call, meeting, task) */
		kind?: string | null;
		/** Event description */
		description?: string | null;
		/** Start date and time of the event in local time, without timezone offset (e.g. 2026-04-01T09:00:00 for 9am). Date only also accepted (e.g. 2026-04-01). */
		start_date: string;
		/** End date and time of the event in local time, without timezone offset (e.g. 2026-04-01T10:00:00 for 10am). Preferred over duration. Date only also accepted (e.g. 2026-04-01). */
		end_date?: string | null;
		/** Duration in seconds (used if end_date is not provided, default 3600) */
		duration?: number | null;
		/** Event status (0 = pending, 1 = completed) */
		status?: number | null;
		/** List of tag names */
		tags?: Array<string> | null;
		/** Associated deal/lead ID */
		lead_id?: string | null;
		/** Event location */
		location?: string | null;
		/** List of participants/invitees to add to the event */
		participants?: Array<{
			/** Participant email address */
			email: string;
			/** Participant display name */
			name?: string | null;
		}> | null;
	};
	'events.delete': {
		/** Event ID (24-char hex ObjectId) */
		eventId: string;
	};
	'events.get': {
		/** Event ID (24-char hex ObjectId) */
		eventId: string;
	};
	'events.list': {
		/** Pagination cursor from a previous response */
		cursor?: string;
		/** Maximum number of items to return */
		limit?: number;
	};
	'events.update': {
		/** Event ID (24-char hex ObjectId) */
		eventId: string;
		/** Event name */
		name?: string;
		/** Owner user ID */
		user_id?: string | null;
		/** Associated contact ID */
		contact_id?: string | null;
		/** Contact display name, kept only together with `contact_id` */
		contact_name?: string | null;
		/** Activity type key (e.g. call, meeting, task) */
		kind?: string | null;
		/** Event description */
		description?: string | null;
		/** Start date and time of the event in local time, without timezone offset (e.g. 2026-04-01T09:00:00 for 9am). Date only also accepted (e.g. 2026-04-01). */
		start_date?: string;
		/** End date and time of the event in local time, without timezone offset (e.g. 2026-04-01T10:00:00 for 10am). Preferred over duration. Date only also accepted (e.g. 2026-04-01). */
		end_date?: string | null;
		/** Duration in seconds (used if end_date is not provided, default 3600) */
		duration?: number | null;
		/** Event status (0 = pending, 1 = completed) */
		status?: number | null;
		/** List of tag names */
		tags?: Array<string> | null;
		/** Associated deal/lead ID */
		lead_id?: string | null;
		/** Event location */
		location?: string | null;
		/** List of participants/invitees to add to the event */
		participants?: Array<{
			/** Participant email address */
			email: string;
			/** Participant display name */
			name?: string | null;
		}> | null;
	};
	'expenseAccounts.createExpensesAccount': {
		/** Display name for the expenses account */
		name: string;
		/** Accounting account number */
		account_num: number;
		/** Hex color code for UI display */
		color?: string | null;
	};
	'expenseAccounts.deleteExpensesAccount': {
		/** Expenses Account ID (24-char hex ObjectId) */
		expensesAccountId: string;
	};
	'expenseAccounts.getExpensesAccount': {
		/** Expenses Account ID (24-char hex ObjectId) */
		expensesAccountId: string;
	};
	'expenseAccounts.list': Record<string, never>;
	'expenseAccounts.updateExpensesAccount': {
		/** Expenses Account ID (24-char hex ObjectId) */
		expensesAccountId: string;
		/** Display name for the expenses account */
		name?: string;
		/** Hex color code for UI display */
		color?: string | null;
	};
	'funnels.createCrm': {
		/** Name of the funnel, up to 100 characters */
		name: string;
		/** Stages of the funnel, in order; at least one and at most 50 */
		stages: Array<{
			/** On update, identifier of a stage of the funnel to keep (400 if the funnel has no such stage); omit it or send null to create a stage. Ignored when creating a funnel */
			id?: string | null;
			/** Name of the stage, up to 100 characters */
			name: string;
			/** Probability, from 0 to 100, that a deal in this stage is won */
			probability: number;
			/** Description of the stage */
			description?: string;
			/** Color of the stage; null removes it. On update, omit it to keep the color the stage already has */
			color?:
				| 'blue'
				| 'green'
				| 'red'
				| 'orange'
				| 'amber'
				| 'purple'
				| 'teal'
				| 'pink'
				| 'lime'
				| 'brown'
				| 'gray'
				| null;
		}>;
		/** Users that reach the funnel besides its owner, who is the caller */
		member_ids?: Array<string>;
	};
	'funnels.deleteCrm': {
		/** Funnel ID (24-char hex ObjectId) */
		funnelId: string;
		/** Funnel that receives the deals of the funnel being deleted; required only when it holds deals */
		reassign_to_funnel_id?: string;
	};
	'funnels.getCrm': {
		/** Funnel ID (24-char hex ObjectId) */
		funnelId: string;
	};
	'funnels.listCrmFunnels': {
		/** Maximum number of funnels to return per page. Defaults to 50, maximum 200. */
		limit?: number;
		/** Pagination cursor returned by the previous response. Omit to start from the first page. */
		cursor?: string;
		/** Whether to include archived funnels in the results */
		include_archived?: boolean;
	};
	'funnels.updateCrm': {
		/** Funnel ID (24-char hex ObjectId) */
		funnelId: string;
		/** New name of the funnel, up to 100 characters */
		name?: string;
		/** Replaces the stages of the funnel. Send the `id` of every stage to keep, in the new order; a stage without `id` is created and a stage left out is removed, which is refused while it holds deals */
		stages?: Array<{
			/** On update, identifier of a stage of the funnel to keep (400 if the funnel has no such stage); omit it or send null to create a stage. Ignored when creating a funnel */
			id?: string | null;
			/** Name of the stage, up to 100 characters */
			name: string;
			/** Probability, from 0 to 100, that a deal in this stage is won */
			probability: number;
			/** Description of the stage */
			description?: string;
			/** Color of the stage; null removes it. On update, omit it to keep the color the stage already has */
			color?:
				| 'blue'
				| 'green'
				| 'red'
				| 'orange'
				| 'amber'
				| 'purple'
				| 'teal'
				| 'pink'
				| 'lime'
				| 'brown'
				| 'gray'
				| null;
		}>;
		/** Replaces the users that reach the funnel besides its owner */
		member_ids?: Array<string>;
		/** Days without activity after which an open deal is flagged as rotting, from 1 to 365; null or 0 turns the flag off */
		rotting_days?: number | null;
	};
	'inbox.attach': {
		/** Incoming document identifier (24-char hex ObjectId) */
		incomingDocumentId: string;
		/** Document identifier */
		documentId: string;
		/** Document type */
		documentType: 'purchase' | 'order' | 'purchaserefund' | 'receipt';
	};
	'inbox.delete': {
		/** Incoming document identifier (24-char hex ObjectId) */
		incomingDocumentId: string;
	};
	'inbox.downloadInboxFile': {
		/** Incoming document identifier */
		incomingDocumentId: string;
		/** Name of the file to retrieve */
		filename: string;
		/** Delivery mode: download (attachment) or inline (display with cache) */
		variant?: 'download' | 'inline';
	};
	'inbox.export': {
		/** Incoming document identifier (24-char hex ObjectId) */
		incomingDocumentId: string;
	};
	'inbox.get': {
		/** Incoming document identifier (24-char hex ObjectId) */
		incomingDocumentId: string;
	};
	'inbox.list': {
		/** Opaque pagination cursor from the previous response */
		cursor?: string;
		/** Number of items per page. Defaults to 50, maximum 200. */
		limit?: number;
		/** Comma-separated statuses to filter by (e.g. pending_to_verify,done) */
		status?: string;
		/** Filter documents created on or after this ISO 8601 date */
		start_date?: string;
		/** Filter documents created on or before this ISO 8601 date. A date without a time (YYYY-MM-DD) includes that whole day; a value with a time is applied exactly as sent. */
		end_date?: string;
		/** Comma-separated user IDs to filter by uploader */
		user_id?: string;
	};
	'inbox.previewInboxFile': {
		/** Incoming document identifier */
		incomingDocumentId: string;
		/** Name of the file to retrieve */
		filename: string;
		/** Target width in pixels. Must be one of the allowed platform presets; any other value returns 404. Omit together with height to get the original image unresized. */
		width?: 32 | 40 | 86 | 248;
		/** Target height in pixels. Optional: only allowed when equal to width and width is one of the platform square presets, to request an exact square crop instead of an auto height. */
		height?: 32 | 40;
	};
	'inbox.update': {
		/** Incoming document identifier (24-char hex ObjectId) */
		incomingDocumentId: string;
		/** Document type */
		type?:
			| 'invoice'
			| 'salesreceipt'
			| 'creditnote'
			| 'purchase'
			| 'order'
			| 'purchaseshipment'
			| 'salesorder'
			| 'receipt'
			| 'purchaserefund'
			| 'estimate'
			| 'waybill'
			| 'proform'
			| 'receiptnote'
			| 'invoicerecurring'
			| 'purchaserecurring'
			| 'payroll'
			| 'payrollrecurring'
			| 'amazonorder'
			| 'productionorder'
			| 'invoicingforecast'
			| null;
		/** Document number as it appears on the document */
		documentNumber?: string | null;
		/** Free-text description or concept */
		description?: string | null;
		/** Document issue date (ISO 8601) */
		issuedDate?: string | null;
		/** Document due date (ISO 8601) */
		dueDate?: string | null;
		/** Payment date when the document is marked as paid (ISO 8601) */
		paymentDate?: string | null;
		/** ISO 4217 currency code */
		currency?: string | null;
		/** Total amount including taxes */
		total?: number | null;
		/** Discount amount */
		discount?: number | null;
		/** Taxable base amount before taxes */
		taxBase?: number | null;
		/** Whether the document has multiple line items */
		multiline?: boolean | null;
		/** Line items of the document */
		lines?: Array<Record<string, HoldedJsonValue>> | null;
		/** List of applicable tax keys */
		taxes?: Array<string> | null;
		/** Contact identifier */
		contactId?: string | null;
		/** Accounting account identifier */
		accountingAccountId?: string | null;
		/** List of tags to assign to the document */
		tags?: Array<string> | null;
		/** Project identifier */
		projectId?: string | null;
	};
	'inbox.upload': {
		/** Document file to upload: PDF, JPEG, PNG, GIF, WebP or BMP (converted to PDF); TIFF is not accepted, up to 20 MB, images at least 200 px wide and high */
		document: FileInput;
	};
	'invoices.approve': {
		/** Invoice ID (24-char hex ObjectId) */
		invoiceId: string;
	};
	'invoices.attachInvoiceFile': {
		/** Invoice ID (24-char hex ObjectId) */
		invoiceId: string;
		file: FileInput;
	};
	'invoices.bulkApprove': {
		/** Optional scoping filter for the invoices to approve. This endpoint ALREADY targets only invoices pending approval, so for "approve all pending" pass an EMPTY object `{}` — do NOT add a payment status. Narrow only by date range (start_date/end_date) and/or contact (contact_id). The server… */
		filter?: {
			start_date?: string;
			end_date?: string;
			contact_id?: string | null;
		} | null;
		/** Explicit invoice ids to approve (alternative to `filter`, for a specific selection). Max 100. */
		ids?: Array<string> | null;
	};
	'invoices.bulkCancel': {
		/** List of invoice IDs to cancel */
		ids: Array<string>;
	};
	'invoices.bulkDelete': {
		/** List of invoice IDs to delete */
		ids?: Array<string>;
	};
	'invoices.cancel': {
		/** Invoice ID (24-char hex ObjectId) */
		invoiceId: string;
	};
	'invoices.create': {
		/** Identifier of an existing contact */
		contact_id: string;
		/** Name of the contact */
		contact_name?: string;
		/** Free-text description of the invoice */
		description?: string | null;
		/** Issue date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2026-01-15T00:00:00+00:00) */
		date?: string;
		/** Payment due date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2026-01-15T00:00:00+00:00) */
		due_date?: string | null;
		/** Internal notes visible only to your team */
		notes?: string | null;
		/** When true, a line with no taxes of its own, not linked to a catalog product or service, for a contact without default taxes takes the account's default taxes: its sales taxes on a sales document, its purchases taxes on a purchase document. When false or omitted, such a line is created untaxed. */
		default_taxes?: boolean;
		/** Rich-text content printed on the invoice */
		body?: string | null;
		/** ISO 639-1 language code for the invoice */
		language?: string | null;
		/** ISO 4217 currency code */
		currency?: string | null;
		/** Exchange rate to apply when the currency differs from your account currency */
		currency_change?: number | null;
		/** Line items to include in the invoice */
		items: Array<{
			name?: string;
			/** Kind of line. `product` and `service` are billable lines whose amount (`units` × `price`, less `discount`, plus `taxes`) is added to the document total. `title` is a section-header line that shows only its `name` and carries no amount — it does not contribute to the total. Other values are… */
			type?: 'product' | 'service' | 'title' | null;
			description?: string | null;
			/** Identifier of an existing catalog product to link this line to. The id is stored as a reference associating the line with the product (used for stock and reporting). Each line field (`price`, `taxes`, ...) is taken as sent; api2 stores the line values you provide and does not itself read them… */
			product_id?: string | null;
			/** Identifier of the variant of `product_id` to link this line to. Requires `product_id`. Leave unset for a line without variant. */
			variant_id?: string | null;
			/** Identifier of an existing catalog service to link this line to. When provided, the line type is automatically set to `service`. Leave unset for a free-text line that is not a catalog service. */
			service_id?: string | null;
			units?: number | null;
			/** Unit price, as a number or as a decimal string with a dot (12.50). */
			price?: (number | string) | null;
			discount?: number | null;
			/** Tax keys applied to this line. When omitted, the contact default tax applies, or, if the contact has none, the account default tax when the request asks for it, else no tax. */
			taxes?: Array<string> | null;
			tags?: Array<string> | null;
			sku?: string | null;
			weight?: number | null;
			/** Unit cost price for margin calculations */
			cost_price?: number | null;
			account?: string | null;
			project_id?: string | null;
			unit_type?: string | null;
			/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base. */
			supplied?: boolean | null;
			/** IRPF withholding percentage to apply to this line. Reduces the invoice total. */
			retention?: number | null;
		}>;
		/** Tags to attach to the invoice */
		tags?: Array<string>;
		/** Custom field values to set on the invoice */
		custom_fields?: Array<{
			/** Custom field identifier */
			field?: string;
			/** Value stored in the custom field */
			value?: string;
		}>;
		/** Custom document number. Use only if you do not want to assign the number via one of the numbering series created in Holded (e.g. to replicate exactly the number from another platform). The value is saved as-is, without correlativity validation. If this field is sent, number_line_id is ignored.… */
		number?: string | null;
		/** Identifier of the numbering series used to automatically assign the next correlative number. This is the recommended option, as it preserves the document order and correlativity. If both fields are sent, number takes priority and number_line_id is ignored. */
		number_line_id?: string | null;
		/** Identifier of the warehouse for stock movements */
		warehouse_id?: string | null;
		/** Identifier of the sales channel */
		sales_channel_id?: string | null;
		/** Global discount percentage to apply */
		discount?: number | null;
		/** Identifier of the default payment method */
		payment_method_id?: string | null;
		/** Direct debit provider used to collect the document. Requires `contact_id` and a `payment_method_id` matching the provider connection, and the contact must have an active mandate. The payment is requested when the document is approved; on accounts without sales draft mode, saving approves the… */
		direct_debit_provider?: 'gocardless' | null;
		/** Identifier of the design template to apply to the document */
		design_id?: string | null;
		/** Structured shipping address. Omit to leave unchanged (update) or unset (create). Pass null to clear it. The address fields (name, address_line_1, city, ...) are only used with type=manual; with billing, hidden or contact they are ignored. Use type=contact with contact_address_id to point to an… */
		shipping_address?: {
			/** Address mode: manual (uses the address fields), billing (the billing address of the contact), hidden (no address displayed) or contact (an address saved on the contact, requires contact_address_id) */
			type: 'billing' | 'hidden' | 'manual' | 'contact';
			/** Name of the shipping recipient (the given name when family_name is also sent) */
			name?: string | null;
			/** Family name of the shipping recipient */
			family_name?: string | null;
			/** Company or organization of the shipping recipient */
			organization?: string | null;
			/** Primary address line */
			address_line_1?: string | null;
			/** Secondary address line */
			address_line_2?: string | null;
			/** City or locality */
			city?: string | null;
			/** Postal or ZIP code */
			postal_code?: string | null;
			/** State, province, or region */
			province?: string | null;
			/** Country name */
			country?: string | null;
			/** ISO 3166-1 alpha-2 country code */
			country_code?: string | null;
			/** Contact email for shipping */
			email?: string | null;
			/** Contact phone number for shipping */
			phone?: string | null;
			/** Mobile number for shipping */
			mobile?: string | null;
			/** Identifier of an address saved on the contact (shipping_id in the contact shipping_addresses). Required when type is contact */
			contact_address_id?: string | null;
		} | null;
	};
	'invoices.createInvoicePayment': {
		/** Invoice ID (24-char hex ObjectId) */
		invoiceId: string;
		/** Payment amount, with a dot as decimal separator, in the currency given in `currency` (the account base currency if omitted). If omitted, the document total is recorded. */
		amount?: string | null;
		/** ISO 4217 code of the currency `amount` is in: the document's own currency (the one the API returns its amounts in), converted with the document's `currency_change`, or the account base currency, recorded as is. Any other currency is rejected. If omitted, `amount` is in the account base currency.… */
		currency?: string | null;
		/** Identifier of the treasury account. If omitted, the account default treasury is used. */
		treasury_id?: string | null;
		/** Payment date in ISO 8601 format */
		date?: string;
		/** Free-text description of the payment */
		description?: string | null;
	};
	'invoices.delete': {
		/** Invoice ID (24-char hex ObjectId) */
		invoiceId: string;
	};
	'invoices.findInvoicesByDocumentNumber': {
		/** Document number to look up. Supports prefixes (e.g. `F260`) and tolerates minor typos. */
		document_number: string;
		/** Maximum number of invoices to return per page. */
		limit?: number;
		/** Pagination cursor returned by the previous response. Omit to start from the first page. */
		cursor?: string;
	};
	'invoices.get': {
		/** Invoice ID (24-char hex ObjectId) */
		invoiceId: string;
	};
	'invoices.getInvoiceAttachment': {
		/** Invoice ID (24-char hex ObjectId) */
		invoiceId: string;
		/** Attachment identifier (filename) */
		attachmentId: string;
	};
	'invoices.getInvoicePdf': {
		/** Invoice ID (24-char hex ObjectId) */
		invoiceId: string;
	};
	'invoices.list': {
		/** Maximum number of invoices to return per page. Defaults to 50, maximum 200. */
		limit?: number;
		/** Pagination cursor returned by the previous response. Omit to start from the first page. */
		cursor?: string;
		/** Filter invoices by contact identifier */
		contact_id?: string;
		/** Filter invoices by payment status. "pending" matches invoices with no payment recorded and "partial" those collected in part; both still owe a balance. "outstanding" returns the two together, "overdue" narrows that set to a due date already past, and "completed" returns the settled ones. */
		status?:
			| 'pending'
			| 'completed'
			| 'partial'
			| 'cancelled'
			| 'failed'
			| 'overdue'
			| 'outstanding';
		/** Filter invoices from this date. Accepts ISO 8601 datetime (e.g. 2026-01-01T00:00:00+00:00) or date only (e.g. 2026-01-01) */
		start_date?: string;
		/** Filter invoices up to this date. Accepts ISO 8601 datetime (e.g. 2026-12-31T23:59:59+00:00) or date only (e.g. 2026-12-31). A date without a time (YYYY-MM-DD) includes that whole day; a value with a time is applied exactly as sent. */
		end_date?: string;
		/** Filter invoices whose DUE date is on or after this date. Accepts ISO 8601 datetime or date only (e.g. 2026-01-01). */
		due_date_start?: string;
		/** Filter invoices whose DUE date is on or before this date. Accepts ISO 8601 datetime or date only (e.g. 2026-03-12). A date without a time (YYYY-MM-DD) includes that whole day; a value with a time is applied exactly as sent. */
		due_date_end?: string;
		/** Sort order for results. Prefix with - for descending. */
		sort?: 'date' | '-date' | 'dueDate' | '-dueDate' | 'total' | '-total';
		/** Filter by approval status. Use "draft" for unapproved invoices, "approved" for approved ones. */
		approval_status?: 'draft' | 'approved';
		/** Filter invoices that have at least one line booked to this accounting account, identified by its numeric PGC code (e.g. 70000000 for "Ventas de mercaderias"). Only the numeric code is accepted; a non-numeric value returns 400. Returns 404 if no accounting account with that number exists in the… */
		accounting_account_num?: number;
		/** Internal. `true` answers every amount as stored, in the account base currency, instead of in each document's own currency (aggregates then return ONE bucket under the account currency). Default `false`. */
		convert_to_account_currency?: boolean;
	};
	'invoices.listInvoiceAttachments': {
		/** Invoice ID (24-char hex ObjectId) */
		invoiceId: string;
	};
	'invoices.send': {
		/** Invoice ID (24-char hex ObjectId) */
		invoiceId: string;
		/** List of recipient email addresses. Leave it out to send to the email addresses on the document's contact; an empty list is refused. */
		emails?: Array<string> | null;
		/** Custom email subject line */
		subject?: string | null;
		/** Custom email body message */
		message?: string | null;
		/** Identifier of the email template to use */
		mail_template_id?: string | null;
		/** List of CC email addresses */
		cc?: Array<string> | null;
		/** List of BCC email addresses */
		bcc?: Array<string> | null;
	};
	'invoices.setInvoicePipeline': {
		/** Invoice ID (24-char hex ObjectId) */
		invoiceId: string;
		pipeline_id: string;
	};
	'invoices.update': {
		/** Invoice ID (24-char hex ObjectId) */
		invoiceId: string;
		/** Identifier of an existing contact */
		contact_id?: string;
		/** Name of the contact */
		contact_name?: string;
		/** Free-text description of the invoice */
		description?: string | null;
		/** Issue date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2026-01-15T00:00:00+00:00) */
		date?: string;
		/** Payment due date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2026-01-15T00:00:00+00:00) */
		due_date?: string | null;
		/** Internal notes visible only to your team */
		notes?: string | null;
		/** Rich-text content printed on the invoice */
		body?: string | null;
		/** ISO 639-1 language code for the invoice */
		language?: string | null;
		/** ISO 4217 currency code */
		currency?: string | null;
		/** Exchange rate to apply when the currency differs from your account currency */
		currency_change?: number | null;
		/** Line items to include in the invoice */
		items?: Array<{
			name?: string;
			/** Kind of line. `product` and `service` are billable lines whose amount (`units` × `price`, less `discount`, plus `taxes`) is added to the document total. `title` is a section-header line that shows only its `name` and carries no amount — it does not contribute to the total. Other values are… */
			type?:
				| 'product'
				| 'shipping'
				| 'title'
				| 'rounding'
				| 'refund'
				| 'ecotax'
				| 'wrapping'
				| 'service'
				| null;
			description?: string | null;
			/** Identifier of an existing catalog product to link this line to. The id is stored as a reference associating the line with the product (used for stock and reporting). Each line field (`price`, `taxes`, ...) is taken as sent; api2 stores the line values you provide and does not itself read them… */
			product_id?: string | null;
			/** Identifier of the variant of `product_id` to link this line to. Requires `product_id`. Leave unset for a line without variant. */
			variant_id?: string | null;
			/** Service identifier. When provided, the line type is automatically set to "service" */
			service_id?: string | null;
			units?: number | null;
			/** Unit price, as a number or as a decimal string with a dot (12.50). */
			price?: (number | string) | null;
			discount?: number | null;
			/** Tax keys applied to this line. When omitted, the contact default tax applies, or, if the contact has none, the account default tax when the request asks for it, else no tax. */
			taxes?: Array<string> | null;
			tags?: Array<string> | null;
			sku?: string | null;
			weight?: number | null;
			/** Unit cost price for margin calculations */
			cost_price?: number | null;
			account?: string | null;
			project_id?: string | null;
			unit_type?: string | null;
			/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base. */
			supplied?: boolean | null;
			/** IRPF withholding percentage to apply to this line. Reduces the invoice total. */
			retention?: number | null;
		}>;
		/** Tags to attach to the invoice */
		tags?: Array<string>;
		/** Custom field values to set on the invoice */
		custom_fields?: Array<{
			/** Custom field identifier */
			field?: string;
			/** Value stored in the custom field */
			value?: string;
		}>;
		/** Identifier of the numbering series to use */
		number_line_id?: string | null;
		/** Identifier of the warehouse for stock movements */
		warehouse_id?: string | null;
		/** Identifier of the sales channel */
		sales_channel_id?: string | null;
		/** Global discount percentage to apply */
		discount?: number | null;
		/** Identifier of the default payment method */
		payment_method_id?: string | null;
		/** Identifier of the design template to apply to the document */
		design_id?: string | null;
		/** Structured shipping address. Omit to leave unchanged (update) or unset (create). Pass null to clear it. The address fields (name, address_line_1, city, ...) are only used with type=manual; with billing, hidden or contact they are ignored. Use type=contact with contact_address_id to point to an… */
		shipping_address?: {
			/** Address mode: manual (uses the address fields), billing (the billing address of the contact), hidden (no address displayed) or contact (an address saved on the contact, requires contact_address_id) */
			type: 'billing' | 'hidden' | 'manual' | 'contact';
			/** Name of the shipping recipient (the given name when family_name is also sent) */
			name?: string | null;
			/** Family name of the shipping recipient */
			family_name?: string | null;
			/** Company or organization of the shipping recipient */
			organization?: string | null;
			/** Primary address line */
			address_line_1?: string | null;
			/** Secondary address line */
			address_line_2?: string | null;
			/** City or locality */
			city?: string | null;
			/** Postal or ZIP code */
			postal_code?: string | null;
			/** State, province, or region */
			province?: string | null;
			/** Country name */
			country?: string | null;
			/** ISO 3166-1 alpha-2 country code */
			country_code?: string | null;
			/** Contact email for shipping */
			email?: string | null;
			/** Contact phone number for shipping */
			phone?: string | null;
			/** Mobile number for shipping */
			mobile?: string | null;
			/** Identifier of an address saved on the contact (shipping_id in the contact shipping_addresses). Required when type is contact */
			contact_address_id?: string | null;
		} | null;
	};
	'invoicingForecast.create': {
		/** Identifier of the related estimate or purchase order (24-character hex ObjectId) */
		relatedDocumentId: string;
		/** Type of the related document */
		relatedDocumentType: 'estimate' | 'order';
		/** Expected issue date in ISO 8601 format (YYYY-MM-DD) */
		issueDate: string;
		/** Payment due date in ISO 8601 format (YYYY-MM-DD) */
		dueDate: string;
		/** Optional description of the forecast entry */
		description?: string;
		/** Forecast amount as decimal string. Provide a positive value; forecasts linked to a purchase order are stored and returned as negative (cash outflow). */
		amount: string;
		/** Percentage of the total document amount this forecast covers (0–100) */
		percentage: number;
	};
	'invoicingForecast.delete': {
		/** Invoicing forecast identifier (24-character hex ObjectId) */
		forecastId: string;
	};
	'invoicingForecast.edit': {
		/** Invoicing forecast identifier (24-character hex ObjectId) */
		forecastId: string;
		/** Expected issue date in ISO 8601 format (YYYY-MM-DD) */
		issueDate: string;
		/** Payment due date in ISO 8601 format (YYYY-MM-DD) */
		dueDate: string;
		/** Optional description of the forecast entry */
		description?: string;
		/** Forecast amount as decimal string. Provide a positive value; forecasts linked to a purchase order are stored and returned as negative (cash outflow). */
		amount: string;
		/** Percentage of the total document amount this forecast covers (0–100) */
		percentage: number;
	};
	'invoicingForecast.get': {
		/** Invoicing forecast identifier (24-character hex ObjectId) */
		forecastId: string;
	};
	'invoicingForecast.listInvoicingForecasts': {
		/** Filter by the related estimate or purchase order identifier */
		document_id?: string;
		/** Filter by related document type */
		document_type?: 'estimate' | 'order';
		/** Opaque cursor for pagination */
		cursor?: string;
		/** Maximum number of forecasts to return per page. Defaults to 50, maximum 200. */
		limit?: number;
	};
	'leads.create': {
		/** Funnel ID */
		funnel_id: string;
		/** Contact ID */
		contact_id: string;
		/** Lead name */
		name: string;
		/** Stage ID */
		stage_id?: string | null;
		/** Deal value */
		value?: number | null;
		/** Deal potential */
		potential?: number | null;
		/** Due date (YYYY-MM-DD) */
		due_date?: string | null;
		/** Assigned user ID */
		assigned_to?: string | null;
		/** Custom fields */
		custom_fields?: Array<Record<string, HoldedJsonValue>> | null;
	};
	'leads.createLeadNote': {
		/** Lead ID */
		leadId: string;
		/** Note title */
		title: string;
		/** Note body (required — the legacy note store rejects an empty description) */
		description: string;
	};
	'leads.createLeadTask': {
		/** Lead ID */
		leadId: string;
		/** Task name */
		name: string;
	};
	'leads.delete': {
		/** Lead ID */
		leadId: string;
	};
	'leads.deleteLeadTask': {
		/** Lead ID */
		leadId: string;
		/** Task ID */
		task_id: string;
	};
	'leads.get': {
		/** Lead ID */
		leadId: string;
	};
	'leads.list': {
		/** Pagination cursor returned by the previous response. Omit to start from the first page. */
		cursor?: string;
		/** Maximum number of items to return */
		limit?: number;
		/** Only the leads of this contact, whether it is the lead's company or its person. Filters server-side across every page. */
		contact_id?: string;
		/** Only the leads of this funnel. Filters server-side across every page. */
		funnel_id?: string;
		/** Only the leads in this stage: the `id` of one of the funnel's `stages`, as listed by the funnels list. Filters server-side across every page. */
		stage_id?: string;
	};
	'leads.update': {
		/** Lead ID */
		leadId: string;
		/** Funnel ID */
		funnel_id?: string;
		/** Contact ID */
		contact_id?: string;
		/** Lead name */
		name?: string;
		/** Stage ID */
		stage_id?: string | null;
		/** Deal value */
		value?: number | null;
		/** Deal potential */
		potential?: number | null;
		/** Due date (YYYY-MM-DD) */
		due_date?: string | null;
		/** Assigned user ID */
		assigned_to?: string | null;
		/** Custom fields */
		custom_fields?: Array<Record<string, HoldedJsonValue>> | null;
		/** Lead status */
		status?: 'open' | 'won' | 'lost';
	};
	'leads.updateLeadDates': {
		/** Lead ID */
		leadId: string;
		/** Required. Expected close date of the opportunity. Accepts a bare date (YYYY-MM-DD) or an ISO 8601 datetime; the time component is normalised to 00:00:00 in the account timezone. */
		due_date?: string;
	};
	'leads.updateLeadNote': {
		/** Lead ID */
		leadId: string;
		/** Note ID */
		note_id: string;
		/** Note title */
		title?: string | null;
		/** Note description */
		description?: string | null;
	};
	'leads.updateLeadStage': {
		/** Lead ID */
		leadId: string;
		/** New stage ID */
		stage_id: string;
	};
	'leads.updateLeadTask': {
		/** Lead ID */
		leadId: string;
		/** Task ID */
		task_id: string;
		/** Task name */
		name: string;
	};
	'numberingSeries.create': {
		/** Document type for the numbering series */
		type:
			| 'invoice'
			| 'salesreceipt'
			| 'creditnote'
			| 'estimate'
			| 'proform'
			| 'waybill'
			| 'salesorder'
			| 'purchase'
			| 'purchaserefund'
			| 'order'
			| 'purchaseshipment'
			| 'receiptnote'
			| 'productionorder';
		/** Name shown for this series in the invoicing settings. */
		name: string;
		/** Pattern the document number is built from. Exactly one group of consecutive `%` holds the counter, and its length is the minimum number of digits: `%%%` numbers 001, and 1000 once past 999. `[YYYY]` and `[YY]` are the only placeholders and expand to the year. A format with no `%`, or with two… */
		format: string;
		/** Last number already used in this series. The next document takes `last + 1`, so a series whose last invoice was INV-2026-1234 carries `last: 1234`, not 1235. */
		last?: number;
		/** Id of the credit note series used for refunds of documents in this series. Null when no refund series is linked. */
		refund_numbering_series_id?: string | null;
		/** Whether documents in this series stay outside VeriFactu reporting. */
		verifactu_excluded?: boolean;
	};
	'numberingSeries.delete': {
		/** Document type for the numbering series */
		type:
			| 'invoice'
			| 'salesreceipt'
			| 'creditnote'
			| 'estimate'
			| 'proform'
			| 'waybill'
			| 'salesorder'
			| 'purchase'
			| 'purchaserefund'
			| 'order'
			| 'purchaseshipment'
			| 'receiptnote'
			| 'productionorder';
		/** Numbering series ID (24-char hex ObjectId) */
		numberingSeriesId: string;
	};
	'numberingSeries.list': {
		/** Document type for the numbering series */
		type:
			| 'invoice'
			| 'salesreceipt'
			| 'creditnote'
			| 'estimate'
			| 'proform'
			| 'waybill'
			| 'salesorder'
			| 'purchase'
			| 'purchaserefund'
			| 'order'
			| 'purchaseshipment'
			| 'receiptnote'
			| 'productionorder';
	};
	'numberingSeries.update': {
		/** Document type for the numbering series */
		type:
			| 'invoice'
			| 'salesreceipt'
			| 'creditnote'
			| 'estimate'
			| 'proform'
			| 'waybill'
			| 'salesorder'
			| 'purchase'
			| 'purchaserefund'
			| 'order'
			| 'purchaseshipment'
			| 'receiptnote'
			| 'productionorder';
		/** Numbering series ID (24-char hex ObjectId) */
		numberingSeriesId: string;
		/** Name shown for this series in the invoicing settings. */
		name: string;
		/** Pattern the document number is built from. Exactly one group of consecutive `%` holds the counter, and its length is the minimum number of digits: `%%%` numbers 001, and 1000 once past 999. `[YYYY]` and `[YY]` are the only placeholders and expand to the year. A format with no `%`, or with two… */
		format: string;
		/** Last number already used in this series. The next document takes `last + 1`, so a series whose last invoice was INV-2026-1234 carries `last: 1234`, not 1235. */
		last?: number;
		/** Id of the credit note series used for refunds of documents in this series. Null when no refund series is linked. */
		refund_numbering_series_id?: string | null;
		/** Whether documents in this series stay outside VeriFactu reporting. */
		verifactu_excluded?: boolean;
	};
	'partners.deleteClientToken': {
		/** Client account ID (24-character hex ObjectId) */
		accountId: string;
		/** Token ID (24-character hex ObjectId) */
		tokenId: string;
	};
	'partners.getClientToken': {
		/** Client account ID (24-character hex ObjectId) */
		accountId: string;
		/** Token ID (24-character hex ObjectId) */
		tokenId: string;
	};
	'partners.listClientTokens': {
		/** Client account ID (24-character hex ObjectId) */
		accountId: string;
	};
	'partners.listPartnerAccounts': {
		/** Opaque cursor for pagination: the id of the last client account from the previous page */
		cursor?: string;
		/** Maximum number of accounts to return per page. Defaults to 50, maximum 200. */
		limit?: number;
	};
	'partners.updateClientToken': {
		/** Client account ID (24-character hex ObjectId) */
		accountId: string;
		/** Token ID (24-character hex ObjectId) */
		tokenId: string;
		/** Description of the token */
		description: string;
		/** Scopes to grant on the client account. They cannot exceed the access of the user who owns the token to that account, and partner scopes are not allowed */
		scopes: Array<string>;
	};
	'paymentMethods.create': {
		/** Display name for the payment method */
		name: string;
		/** Number of days until due */
		dueDays?: number | null;
		/** Associated banking account ID */
		bankingAccountId?: string | null;
	};
	'paymentMethods.delete': {
		/** Payment method identifier */
		paymentMethodId: string;
	};
	'paymentMethods.get': {
		/** Payment method identifier */
		paymentMethodId: string;
	};
	'paymentMethods.list': {
		/** Opaque cursor for pagination. Pass the value returned in the previous response to fetch the next page. */
		cursor?: string;
		/** Maximum number of payment methods to return per page. Defaults to 50, maximum 200. */
		limit?: number;
	};
	'paymentMethods.update': {
		/** Payment method identifier */
		paymentMethodId: string;
		/** Display name for the payment method */
		name?: string;
		/** Number of days until due */
		dueDays?: number | null;
		/** Associated banking account ID */
		bankingAccountId?: string | null;
	};
	'payments.create': {
		/** Movement direction: "payment" for outgoing money, "collection" for incoming money */
		type: 'payment' | 'collection';
		/** Absolute payment amount as decimal string (must be greater than zero) */
		amount: string;
		/** Payment date in ISO 8601 format (YYYY-MM-DD) */
		date: string;
		/** Treasury account identifier */
		bank_account_id?: string | null;
		/** Contact identifier */
		contact_id?: string | null;
		/** Payment description */
		description?: string | null;
	};
	'payments.delete': {
		/** Payment ID (24-char hex ObjectId) */
		paymentId: string;
	};
	'payments.get': {
		/** Payment ID (24-char hex ObjectId) */
		paymentId: string;
	};
	'payments.listPayments': {
		/** Filter payments from this date onward. Accepts ISO 8601 datetime (e.g. 2024-01-01T00:00:00+00:00) or date only (e.g. 2024-01-01). A value with a time is applied exactly as sent. */
		start_date?: string;
		/** Filter payments up to this date. Accepts ISO 8601 datetime (e.g. 2024-12-31T23:59:59+00:00) or date only (e.g. 2024-12-31). A date without a time (YYYY-MM-DD) includes that whole day; a value with a time is applied exactly as sent. */
		end_date?: string;
		/** Filter payments linked to this document. Combine with document_type to match a specific document */
		document_id?: string;
		/** Filter payments by document type. Can be used alone, or combined with document_id to match a specific document */
		document_type?: string;
		/** Filter by direction: "collection" for money received (cobro), "payment" for money paid out (pago) */
		type?: 'collection' | 'payment';
		/** Filter payments linked to this banking account */
		banking_account_id?: string;
		/** Opaque cursor for pagination */
		cursor?: string;
		/** Maximum number of payments to return per page */
		limit?: number;
	};
	'payments.update': {
		/** Payment ID (24-char hex ObjectId) */
		paymentId: string;
		/** Movement direction: "payment" for outgoing money, "collection" for incoming money */
		type?: 'payment' | 'collection';
		/** Absolute payment amount as decimal string (must be greater than zero) */
		amount?: string;
		/** Payment date in ISO 8601 format (YYYY-MM-DD) */
		date?: string;
		/** Treasury account identifier */
		bank_account_id?: string | null;
		/** Contact identifier */
		contact_id?: string | null;
		/** Payment description */
		description?: string | null;
	};
	'payslips.approve': {
		/** Payslip ID (24-character hexadecimal ObjectId) */
		payslipId: string;
	};
	'payslips.create': {
		/** Internal ids (24-char hex ObjectId) of the employees to create a payslip for (must be active in the same account). Resolve a name or code to an id first via GET /api/v2/employees — never invent an id. One request creates one payslip per employee. Duplicate ids are collapsed to a single payslip. */
		employee_ids: Array<string>;
		/** Any date within the liquidation period to create payslips for (ISO 8601, YYYY-MM-DD). The whole calendar month is used — day-of-month is ignored. Periods before 2025 are not supported. */
		liquidation_period_start_date: string;
	};
	'payslips.createPayslipPayment': {
		/** Payslip ID (24-character hexadecimal ObjectId) */
		payslipId: string;
		/** Payment amount. Defaults to the payslip pending balance. */
		amount?: string | null;
		/** Payment date in ISO 8601 format. Defaults to the payslip's own payment date. */
		date?: string | null;
		/** Identifier of the treasury account the payment is tied to. */
		bank_account_id?: string | null;
	};
	'payslips.createStrike': {
		/** Employee ID (24-character hexadecimal ObjectId) */
		employeeId: string;
		/** First day of the strike (YYYY-MM-DD) */
		start_date: string;
		/** Last day of the strike (YYYY-MM-DD), on or after start_date. Equal to start_date for a single-day strike. */
		end_date: string;
		/** Optional note about the strike */
		description?: string | null;
		/** Status the strike is created with. Defaults to "pending". Use "approved" only when the user explicitly asks for it. */
		initial_status?: 'pending' | 'approved' | null;
	};
	'payslips.delete': {
		/** Payslip ID (24-character hexadecimal ObjectId) */
		payslipId: string;
	};
	'payslips.deletePayslipPayment': {
		/** Payslip ID (24-character hexadecimal ObjectId) */
		payslipId: string;
		/** Payment ID (24-character hexadecimal ObjectId), as returned in the `payments` array of GET /api/v2/payslips/{payslipId} */
		paymentId: string;
	};
	'payslips.get': {
		/** Payslip ID (24-character hexadecimal ObjectId) */
		payslipId: string;
	};
	'payslips.getPayslipPdf': {
		/** Payslip ID (24-character hexadecimal ObjectId) */
		payslipId: string;
	};
	'payslips.list': {
		/** Pagination cursor returned by the previous response. Omit to start from the first page. */
		cursor?: string;
		/** Maximum number of payslips to return per page. Defaults to 50, maximum 200. */
		limit?: number;
		/** Filter by employee. Accepts the employee name, resolved server-side to its identifier. */
		employee_id?: string;
		/** Accrual date lower bound (ISO 8601). */
		start_date?: string;
		/** Accrual date upper bound (ISO 8601). */
		end_date?: string;
		/** Filter by payslip kind. */
		kind?:
			| 'nomina_ordinaria'
			| 'gratificacion_no_cuantificable'
			| 'finiquito'
			| 'atrasos';
		/** Filter by draft state: `true` returns only unapproved payslips, `false` only approved ones. Omit to return both. */
		is_draft?: boolean;
	};
	'priceLists.create': {
		/** Display name for the price list */
		name: string;
		/** Optional description */
		description?: string | null;
	};
	'priceLists.delete': {
		/** Price List ID (24-char hex ObjectId) */
		priceListId: string;
	};
	'priceLists.get': {
		/** Price List ID (24-char hex ObjectId) */
		priceListId: string;
	};
	'priceLists.list': Record<string, never>;
	'priceLists.update': {
		/** Price List ID (24-char hex ObjectId) */
		priceListId: string;
		/** Display name for the price list */
		name?: string;
		/** Optional description */
		description?: string | null;
	};
	'productionOrders.create': {
		description?: string;
		/** Issue date in ISO 8601 format */
		date?: string;
		/** Due date in ISO 8601 format */
		due_date?: string;
		contact_id?: string;
		contact_name?: string;
		supplier_id?: string;
		supplier_name?: string;
		notes?: string;
		currency?: string;
		language?: string;
		tags?: Array<string>;
		source_warehouse_id?: string;
		destination_warehouse_id?: string;
		manufacturing_pipeline_id?: string;
		manufactured_product: {
			product_id: string;
			name: string;
			sku?: string;
			/** Product kind. Use "serialnumbers" (one word) for serial-number-tracked products. */
			kind?: 'simple' | 'lots' | 'pack' | 'variants' | 'serialnumbers';
			quantity?: number;
			variant_ids?: Array<{
				/** Variant identifier */
				id: string;
				/** Units for this variant. Optional; if all variants provide units, their sum must equal quantity. */
				units?: number | null;
			}>;
		};
		materials?: Array<{
			name?: string;
			description?: string;
			type?: 'product' | 'service' | 'line';
			/** Product kind. Required for lots and serialnumbers to enforce secondary_ids. */
			kind?: 'simple' | 'lots' | 'variants' | 'serialnumbers' | 'pack';
			product_id?: string | null;
			units?: number;
			price?: number;
			sku?: string;
			barcode?: string;
			factory_code?: string;
			/** Required when "type" is "product" (the default when omitted). Must contain exactly 1 item unless "kind" is "lots" or "serialnumbers", and the sum of "units" must equal the material's "units". */
			secondary_ids?: Array<{
				/** Variant, lot or serial number id of the material's product. For kind "variants", must be an existing variant id of the product; for kind "simple", use the material's product_id. */
				id: string;
				units: number;
				sku: string;
			}>;
		}>;
		is_valued?: boolean;
	};
	'productionOrders.delete': {
		/** Production Order ID (24-char hex ObjectId) */
		productionOrderId: string;
	};
	'productionOrders.get': {
		/** Production Order ID (24-char hex ObjectId) */
		productionOrderId: string;
	};
	'productionOrders.list': {
		/** Maximum number of production orders to return per page. Defaults to 50, maximum 200. */
		limit?: number;
		/** Pagination cursor returned by the previous response. Omit to start from the first page. */
		cursor?: string;
	};
	'productionOrders.update': {
		/** Production Order ID (24-char hex ObjectId) */
		productionOrderId: string;
		description?: string;
		/** Issue date in ISO 8601 format */
		date?: string;
		/** Due date in ISO 8601 format */
		due_date?: string;
		contact_id?: string;
		contact_name?: string;
		supplier_id?: string;
		supplier_name?: string;
		notes?: string;
		currency?: string;
		language?: string;
		tags?: Array<string>;
		source_warehouse_id?: string;
		destination_warehouse_id?: string;
		manufacturing_pipeline_id?: string;
		manufactured_product?: {
			product_id: string;
			name: string;
			sku?: string;
			/** Product kind. Use "serialnumbers" (one word) for serial-number-tracked products. */
			kind?: 'simple' | 'lots' | 'pack' | 'variants' | 'serialnumbers';
			quantity?: number;
			variant_ids?: Array<{
				/** Variant identifier */
				id: string;
				/** Units for this variant. Optional; if all variants provide units, their sum must equal quantity. */
				units?: number | null;
			}>;
		};
		materials?: Array<{
			name?: string;
			description?: string;
			type?: 'product' | 'service' | 'line';
			/** Product kind. Required for lots and serialnumbers to enforce secondary_ids. */
			kind?: 'simple' | 'lots' | 'variants' | 'serialnumbers' | 'pack';
			product_id?: string | null;
			units?: number;
			price?: number;
			sku?: string;
			barcode?: string;
			factory_code?: string;
			/** Required when "type" is "product" (the default when omitted). Must contain exactly 1 item unless "kind" is "lots" or "serialnumbers", and the sum of "units" must equal the material's "units". */
			secondary_ids?: Array<{
				/** Variant, lot or serial number id of the material's product. For kind "variants", must be an existing variant id of the product; for kind "simple", use the material's product_id. */
				id: string;
				units: number;
				sku: string;
			}>;
		}>;
		is_valued?: boolean;
	};
	'products.create': {
		/** Product name */
		name: string;
		/** Product kind: 'simple' for standard products, 'variants' for products with attributes (color/size), 'lots' for batch-tracked products, 'serialnumbers' for individually tracked products, 'pack' for product bundles. */
		kind: 'simple' | 'lots' | 'pack' | 'variants' | 'serialnumbers';
		/** Product description */
		description?: string | null;
		/** Stock keeping unit code */
		sku?: string | null;
		/** Barcode value */
		barcode?: string | null;
		/** Unit sale price as a decimal string */
		price?: string | null;
		/** Unit cost price as a decimal string */
		cost?: string | null;
		/** Unit purchase price as a decimal string */
		purchase_price?: string | null;
		/** List of tag names */
		tags?: Array<string> | null;
		/** Tax keys applied to this product. Accepts the human tax name (e.g. "IVA 21%") or the internal key (e.g. "s_iva_21"); resolved automatically. */
		taxes?: Array<string> | null;
		/** Initial stock quantity */
		stock?: number | null;
		/** Weight in account default unit */
		weight?: number | null;
		/** Whether stock tracking is enabled */
		has_stock: boolean;
		/** Whether the product is available for sale */
		for_sale: boolean;
		/** Whether the product is available for purchase */
		for_purchase: boolean;
		/** Variants of the product (for variants, lots and serial numbers product types). */
		variants?: Array<{
			sku?: string | null;
			barcode?: string | null;
			price?: string | null;
			cost?: string | null;
			purchase_price?: string | null;
			stock?: number | null;
			description?: string | null;
			weight?: number | null;
			factory_code?: string | null;
			archived?: boolean | null;
			/** Only for LOTS products */
			lot_number?: string | null;
			/** Only for LOTS and serial number products. ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2025-01-01T00:00:00+00:00) */
			start_date?: string | null;
			/** Only for LOTS and serial number products. ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2025-12-31T00:00:00+00:00) */
			end_date?: string | null;
		}> | null;
		/** Items included in this pack product. */
		pack_items?: Array<{
			/** Product ID or "productId#variantId" */
			product_selection?: string;
			units?: number;
		}> | null;
		/** Product attributes (account-level custom fields such as "Material"). `id` must be an attribute of the account. */
		attributes?: Array<{
			id: string;
			value: string;
		}> | null;
		/** Show lot start date in documents. Only for LOTS products. */
		show_start_date?: boolean | null;
		/** Show lot end date in documents. Only for LOTS products. */
		show_end_date?: boolean | null;
		/** Default warehouse identifier for this product */
		warehouse_id?: string | null;
		/** Id of an active sales accounting account of this account, as GET /api/v2/sales-channels lists them. Its account number, sent as a string, is also accepted and stored as the id. An invalid value returns 400; an unknown, archived or non-sales account returns 422. */
		sales_channel_id?: string | null;
		/** Id of an active expenses accounting account of this account, as GET /api/v2/expenses-accounts lists them. Its account number, sent as a string, is also accepted and stored as the id. An invalid value returns 400; an unknown, archived or non-expenses account returns 422. */
		exp_account_id?: string | null;
	};
	'products.delete': {
		/** Product ID (24-char hex ObjectId) */
		productId: string;
	};
	'products.get': {
		/** Product ID (24-char hex ObjectId) */
		productId: string;
	};
	'products.getProductImage': {
		/** Product ID (24-char hex ObjectId) */
		productId: string;
		/** Image ID (24-char hex ObjectId) */
		imageId: string;
	};
	'products.getProductMainImage': {
		/** Product ID (24-char hex ObjectId) */
		productId: string;
	};
	'products.getProductStock': {
		/** Product ID (24-char hex ObjectId) */
		productId: string;
	};
	'products.getProductStockTransit': {
		/** Product ID (24-char hex ObjectId) */
		productId: string;
	};
	'products.list': {
		/** Search products by name across your whole catalog. Optional. */
		name?: string;
		/** Opaque cursor for pagination */
		cursor?: string;
		/** Number of products per page. Defaults to 50, maximum 200. */
		limit?: number;
	};
	'products.listProductImages': {
		/** Product ID (24-char hex ObjectId) */
		productId: string;
	};
	'products.update': {
		/** Product ID (24-char hex ObjectId) */
		productId: string;
		/** Product name */
		name: string;
		/** Product description */
		description?: string | null;
		/** Stock keeping unit code */
		sku?: string | null;
		/** Barcode value */
		barcode?: string | null;
		/** Unit sale price as a decimal string */
		price?: string | null;
		/** Unit cost price as a decimal string */
		cost?: string | null;
		/** Unit purchase price as a decimal string */
		purchase_price?: string | null;
		/** Weight in account default unit */
		weight?: number | null;
		/** List of tag names */
		tags?: Array<string> | null;
		/** Tax keys applied to this product. Accepts the human tax name (e.g. "IVA 21%") or the internal key (e.g. "s_iva_21"); resolved automatically. */
		taxes?: Array<string> | null;
		/** Whether the product is available for sale */
		for_sale: boolean;
		/** Whether the product is available for purchase */
		for_purchase: boolean;
		/** Whether the product is archived */
		archived: boolean;
		/** Variants of the product (for variants, lots and serial numbers product types). Sending this field replaces all existing variants. */
		variants?: Array<{
			/** Variant identifier */
			id?: string;
			sku?: string | null;
			barcode?: string | null;
			price?: string | null;
			cost?: string | null;
			purchase_price?: string | null;
			stock?: number | null;
			description?: string | null;
			weight?: number | null;
			factory_code?: string | null;
			archived?: boolean | null;
			/** Only for LOTS products */
			lot_number?: string | null;
			/** Only for LOTS and serial number products. ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2025-01-01T00:00:00+00:00) */
			start_date?: string | null;
			/** Only for LOTS and serial number products. ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2025-12-31T00:00:00+00:00) */
			end_date?: string | null;
		}> | null;
		/** Items included in this pack product. Sending this field replaces all existing pack items. */
		pack_items?: Array<{
			/** Product ID or "productId#variantId" */
			product_selection?: string;
			units?: number;
		}> | null;
		/** Product attributes (account-level custom fields such as "Material"). `id` must be an attribute of the account. Sending this field replaces all existing attribute values. */
		attributes?: Array<{
			id: string;
			value: string;
		}> | null;
		/** Show lot start date in documents. Only for LOTS products. */
		show_start_date?: boolean | null;
		/** Show lot end date in documents. Only for LOTS products. */
		show_end_date?: boolean | null;
		/** Default warehouse identifier for this product */
		warehouse_id?: string | null;
		/** Id of an active sales accounting account of this account, as GET /api/v2/sales-channels lists them. Its account number, sent as a string, is also accepted and stored as the id. An invalid value returns 400; an unknown, archived or non-sales account returns 422. */
		sales_channel_id?: string | null;
		/** Id of an active expenses accounting account of this account, as GET /api/v2/expenses-accounts lists them. Its account number, sent as a string, is also accepted and stored as the id. An invalid value returns 400; an unknown, archived or non-expenses account returns 422. */
		exp_account_id?: string | null;
	};
	'products.updateProductStock': {
		/** Product ID (24-char hex ObjectId) */
		productId: string;
		/** Warehouse ID */
		warehouse_id: string;
		/** Variant ID (null for simple products) */
		variant_id?: string | null;
		/** Stock quantity to add (positive) or remove (negative) */
		stock_variation: number;
		/** Reason for stock change */
		description?: string | null;
	};
	'products.uploadProductImage': {
		/** Product ID (24-char hex ObjectId) */
		productId: string;
		/** Image file (jpeg, png, gif) */
		file: FileInput;
	};
	'proformas.approve': {
		/** Proforma ID (24-char hex ObjectId) */
		proformaId: string;
	};
	'proformas.attachProformaFile': {
		/** Proforma ID (24-char hex ObjectId) */
		proformaId: string;
		file: FileInput;
	};
	'proformas.create': {
		/** Identifier of an existing contact */
		contact_id: string;
		/** Name of the contact */
		contact_name?: string;
		/** Free-text description */
		description?: string | null;
		/** Issue date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2026-01-15T00:00:00+00:00) */
		date?: string;
		/** Due date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2026-01-15T00:00:00+00:00) */
		due_date?: string | null;
		/** Internal notes visible only to your team */
		notes?: string | null;
		/** When true, a line with no taxes of its own, not linked to a catalog product or service, for a contact without default taxes takes the account's default taxes: its sales taxes on a sales document, its purchases taxes on a purchase document. When false or omitted, such a line is created untaxed. */
		default_taxes?: boolean;
		/** ISO 639-1 language code */
		language?: string | null;
		/** ISO 4217 currency code */
		currency?: string | null;
		/** Exchange rate */
		currency_change?: number | null;
		/** Line items to include */
		items: Array<{
			name?: string;
			/** Kind of line. `product` and `service` are billable lines whose amount (`units` × `price`, less `discount`, plus `taxes`) is added to the document total. `title` is a section-header line that shows only its `name` and carries no amount — it does not contribute to the total. Other values are… */
			type?: 'product' | 'title' | 'service' | null;
			description?: string | null;
			/** Identifier of an existing catalog product to link this line to. The id is stored as a reference associating the line with the product (used for stock and reporting). Each line field (`price`, `taxes`, ...) is taken as sent; api2 stores the line values you provide and does not itself read them… */
			product_id?: string | null;
			/** Identifier of the variant of `product_id` to link this line to. Requires `product_id`. Leave unset for a line without variant. */
			variant_id?: string | null;
			/** Identifier of an existing catalog service to link this line to. When provided, the line type is automatically set to `service`. Leave unset for a free-text line that is not a catalog service. */
			service_id?: string | null;
			units?: number | null;
			/** Unit price, as a number or as a decimal string with a dot (12.50). */
			price?: (number | string) | null;
			discount?: number | null;
			/** Tax keys applied to this line. When omitted, the contact default tax applies, or, if the contact has none, the account default tax when the request asks for it, else no tax. */
			taxes?: Array<string> | null;
			sku?: string | null;
			account?: string | null;
			project_id?: string | null;
			unit_type?: string | null;
			/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base. */
			supplied?: boolean | null;
		}>;
		/** Tags to attach */
		tags?: Array<string>;
		/** Custom field values */
		custom_fields?: Array<{
			/** Custom field identifier */
			field?: string;
			/** Value stored in the custom field */
			value?: string;
		}>;
		/** Custom document number. Use only if you do not want to assign the number via one of the numbering series created in Holded (e.g. to replicate exactly the number from another platform). The value is saved as-is, without correlativity validation. If this field is sent, number_line_id is ignored.… */
		number?: string | null;
		/** Identifier of the numbering series used to automatically assign the next correlative number. This is the recommended option, as it preserves the document order and correlativity. If both fields are sent, number takes priority and number_line_id is ignored. */
		number_line_id?: string | null;
		/** Identifier of the warehouse */
		warehouse_id?: string | null;
		/** Identifier of the sales channel */
		sales_channel_id?: string | null;
		/** Global discount percentage */
		discount?: number | null;
		/** Identifier of the design template to apply to the document */
		design_id?: string | null;
		/** Structured shipping address. Omit to leave unchanged (update) or unset (create). Pass null to clear it. The address fields (name, address_line_1, city, ...) are only used with type=manual; with billing, hidden or contact they are ignored. Use type=contact with contact_address_id to point to an… */
		shipping_address?: {
			/** Address mode: manual (uses the address fields), billing (the billing address of the contact), hidden (no address displayed) or contact (an address saved on the contact, requires contact_address_id) */
			type: 'billing' | 'hidden' | 'manual' | 'contact';
			/** Name of the shipping recipient (the given name when family_name is also sent) */
			name?: string | null;
			/** Family name of the shipping recipient */
			family_name?: string | null;
			/** Company or organization of the shipping recipient */
			organization?: string | null;
			/** Primary address line */
			address_line_1?: string | null;
			/** Secondary address line */
			address_line_2?: string | null;
			/** City or locality */
			city?: string | null;
			/** Postal or ZIP code */
			postal_code?: string | null;
			/** State, province, or region */
			province?: string | null;
			/** Country name */
			country?: string | null;
			/** ISO 3166-1 alpha-2 country code */
			country_code?: string | null;
			/** Contact email for shipping */
			email?: string | null;
			/** Contact phone number for shipping */
			phone?: string | null;
			/** Mobile number for shipping */
			mobile?: string | null;
			/** Identifier of an address saved on the contact (shipping_id in the contact shipping_addresses). Required when type is contact */
			contact_address_id?: string | null;
		} | null;
	};
	'proformas.delete': {
		/** Proforma ID (24-char hex ObjectId) */
		proformaId: string;
	};
	'proformas.get': {
		/** Proforma ID (24-char hex ObjectId) */
		proformaId: string;
	};
	'proformas.getProformaAttachment': {
		/** Proforma ID (24-char hex ObjectId) */
		proformaId: string;
		/** Attachment identifier (filename) */
		attachmentId: string;
	};
	'proformas.getProformaPdf': {
		/** Proforma ID (24-char hex ObjectId) */
		proformaId: string;
	};
	'proformas.list': {
		/** Maximum number of proformas to return per page. Defaults to 50, maximum 200. */
		limit?: number;
		/** Pagination cursor returned by the previous response. Omit to start from the first page. */
		cursor?: string;
		/** Filter proformas by contact identifier */
		contact_id?: string;
		/** Filter proformas by status */
		status?:
			| 'pending'
			| 'completed'
			| 'partial'
			| 'cancelled'
			| 'failed'
			| 'overdue';
		/** Filter from this date. Accepts ISO 8601 datetime or date only (YYYY-MM-DD) */
		start_date?: string;
		/** Filter up to this date. Accepts ISO 8601 datetime or date only (YYYY-MM-DD). A date without a time (YYYY-MM-DD) includes that whole day; a value with a time is applied exactly as sent. */
		end_date?: string;
		/** Sort order for results. Prefix with - for descending. */
		sort?: 'date' | '-date' | 'dueDate' | '-dueDate' | 'total' | '-total';
	};
	'proformas.listProformaAttachments': {
		/** Proforma ID (24-char hex ObjectId) */
		proformaId: string;
	};
	'proformas.send': {
		/** Proforma ID (24-char hex ObjectId) */
		proformaId: string;
		/** List of recipient email addresses. Leave it out to send to the email addresses on the document's contact; an empty list is refused. */
		emails?: Array<string> | null;
		/** Custom email subject line */
		subject?: string | null;
		/** Custom email body message */
		message?: string | null;
		/** Identifier of the email template to use */
		mail_template_id?: string | null;
		/** List of CC email addresses */
		cc?: Array<string> | null;
		/** List of BCC email addresses */
		bcc?: Array<string> | null;
	};
	'proformas.setProformaPipeline': {
		/** Proforma ID (24-char hex ObjectId) */
		proformaId: string;
		pipeline_id: string;
	};
	'proformas.update': {
		/** Proforma ID (24-char hex ObjectId) */
		proformaId: string;
		/** Issue date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2026-01-15T00:00:00+00:00) */
		date?: string;
		/** Payment due date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2026-01-15T00:00:00+00:00) */
		due_date?: string | null;
		/** Line items to include */
		items?: Array<{
			name?: string;
			/** Kind of line. `product` and `service` are billable lines whose amount (`units` × `price`, less `discount`, plus `taxes`) is added to the document total. `title` is a section-header line that shows only its `name` and carries no amount — it does not contribute to the total. Other values are… */
			type?:
				| 'product'
				| 'shipping'
				| 'title'
				| 'rounding'
				| 'refund'
				| 'ecotax'
				| 'wrapping'
				| 'service'
				| null;
			description?: string | null;
			/** Identifier of an existing catalog product to link this line to. The id is stored as a reference associating the line with the product (used for stock and reporting). Each line field (`price`, `taxes`, ...) is taken as sent; api2 stores the line values you provide and does not itself read them… */
			product_id?: string | null;
			/** Identifier of the variant of `product_id` to link this line to. Requires `product_id`. Leave unset for a line without variant. */
			variant_id?: string | null;
			units?: number | null;
			/** Unit price, as a number or as a decimal string with a dot (12.50). */
			price?: (number | string) | null;
			discount?: number | null;
			/** Tax keys applied to this line. When omitted, the contact default tax applies, or, if the contact has none, the account default tax when the request asks for it, else no tax. */
			taxes?: Array<string> | null;
			sku?: string | null;
			account?: string | null;
			project_id?: string | null;
			unit_type?: string | null;
			/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base. */
			supplied?: boolean | null;
		}>;
		/** Identifier of the design template to apply to the document */
		design_id?: string | null;
		/** Structured shipping address. Omit to leave unchanged (update) or unset (create). Pass null to clear it. The address fields (name, address_line_1, city, ...) are only used with type=manual; with billing, hidden or contact they are ignored. Use type=contact with contact_address_id to point to an… */
		shipping_address?: {
			/** Address mode: manual (uses the address fields), billing (the billing address of the contact), hidden (no address displayed) or contact (an address saved on the contact, requires contact_address_id) */
			type: 'billing' | 'hidden' | 'manual' | 'contact';
			/** Name of the shipping recipient (the given name when family_name is also sent) */
			name?: string | null;
			/** Family name of the shipping recipient */
			family_name?: string | null;
			/** Company or organization of the shipping recipient */
			organization?: string | null;
			/** Primary address line */
			address_line_1?: string | null;
			/** Secondary address line */
			address_line_2?: string | null;
			/** City or locality */
			city?: string | null;
			/** Postal or ZIP code */
			postal_code?: string | null;
			/** State, province, or region */
			province?: string | null;
			/** Country name */
			country?: string | null;
			/** ISO 3166-1 alpha-2 country code */
			country_code?: string | null;
			/** Contact email for shipping */
			email?: string | null;
			/** Contact phone number for shipping */
			phone?: string | null;
			/** Mobile number for shipping */
			mobile?: string | null;
			/** Identifier of an address saved on the contact (shipping_id in the contact shipping_addresses). Required when type is contact */
			contact_address_id?: string | null;
		} | null;
	};
	'projectTimeTracking.createProjectTime': {
		/** Project ID */
		projectId: string;
		/** Duration in seconds */
		duration: number;
		/** User id of the person whose time this is. Required on direct API calls; when omitted, the assistant resolves the acting user automatically. Set it explicitly to log time for another account team member. */
		user_id?: string;
		/** Description */
		description?: string | null;
		/** Date in ISO 8601 */
		date?: string | null;
		/** Task ID */
		task_id?: string | null;
		/** Category */
		category?: string | null;
	};
	'projectTimeTracking.deleteProjectTime': {
		/** Project time entry ID */
		timeId: string;
		/** Project ID */
		projectId: string;
	};
	'projectTimeTracking.getProjectTime': {
		/** Project time entry ID */
		timeId: string;
		/** Project ID */
		projectId: string;
	};
	'projectTimeTracking.listAllProjectTimes': {
		/** Pagination cursor returned by the previous response. Omit to start from the first page. */
		cursor?: string;
		/** Maximum number of items to return */
		limit?: number;
		/** Filter entries on or after this date (ISO 8601, YYYY-MM-DD) */
		startDate?: string;
		/** Filter entries on or before this date (ISO 8601, YYYY-MM-DD) */
		endDate?: string;
		/** Filter by employee: only the entries logged by the employee's linked user are returned, and an employee with no linked user has none. Takes an employee id, not a user id (neither an entry's `user_id` nor an employee's `holded_user_id`). An id that is not an employee of the account returns 404. */
		employee_id?: string;
	};
	'projectTimeTracking.listProjectTimes': {
		/** Project ID */
		projectId: string;
		/** Pagination cursor returned by the previous response. Omit to start from the first page. */
		cursor?: string;
		/** Maximum number of items to return */
		limit?: number;
		/** Filter entries on or after this date (ISO 8601, YYYY-MM-DD) */
		startDate?: string;
		/** Filter entries on or before this date (ISO 8601, YYYY-MM-DD) */
		endDate?: string;
		/** Filter by employee: only the entries logged by the employee's linked user are returned, and an employee with no linked user has none. Takes an employee id, not a user id (neither an entry's `user_id` nor an employee's `holded_user_id`). An id that is not an employee of the account returns 404. */
		employee_id?: string;
	};
	'projectTimeTracking.updateProjectTime': {
		/** Project time entry ID */
		timeId: string;
		/** Project ID */
		projectId: string;
		/** Duration in seconds */
		duration?: number;
		/** User id of the person whose time this is. Required on direct API calls; when omitted, the assistant resolves the acting user automatically. Set it explicitly to log time for another account team member. */
		user_id?: string;
		/** Description */
		description?: string | null;
		/** Date in ISO 8601 */
		date?: string | null;
		/** Task ID */
		task_id?: string | null;
		/** Category */
		category?: string | null;
	};
	'projects.create': {
		/** Project name */
		name: string;
		/** Project description */
		description?: string | null;
		/** Due date in ISO 8601 */
		due_date?: string | null;
		/** Contact ID */
		contact_id?: string | null;
	};
	'projects.delete': {
		/** Project ID */
		projectId: string;
	};
	'projects.get': {
		/** Project ID */
		projectId: string;
	};
	'projects.getProjectSummary': {
		/** Project ID */
		projectId: string;
	};
	'projects.list': {
		/** Pagination cursor returned by the previous response. Omit to start from the first page. */
		cursor?: string;
		/** Maximum number of items to return */
		limit?: number;
		/** Filter projects by status. Use "active" or "in_progress" to retrieve only active/in-progress projects. */
		status?:
			| 'active'
			| 'in_progress'
			| 'completed'
			| 'cancelled'
			| 'waiting'
			| 'budgeted';
		/** Search on the project name, case and accents aside: every word (up to eight) must appear. */
		text?: string;
	};
	'projects.update': {
		/** Project ID */
		projectId: string;
		/** Project name */
		name?: string;
		/** Project description */
		description?: string | null;
		/** Due date in ISO 8601 */
		due_date?: string | null;
		/** Contact ID */
		contact_id?: string | null;
		/** Project status (0–4) */
		status?: number | null;
		/** Start date in ISO 8601 format (YYYY-MM-DD) */
		start_date?: string | null;
		/** Whether the project is billable */
		billable?: boolean | null;
		/** List of tags */
		tags?: Array<string> | null;
		/** Whether notifications are enabled */
		allow_notifications?: boolean | null;
		/** Project lists */
		lists?: Array<{
			/** List ID */
			id: string;
			/** List key */
			key: string;
			/** List name */
			name: string;
			/** List description */
			desc: string;
			/** List statuses */
			statuses?: Array<string> | null;
			/** Whether the list is completed */
			completed?: boolean | null;
		}> | null;
	};
	'purchaseOrders.approve': {
		/** Purchase Order ID (24-char hex ObjectId) */
		purchaseOrderId: string;
	};
	'purchaseOrders.attachPurchaseOrderFile': {
		/** Purchase Order ID (24-char hex ObjectId) */
		purchaseOrderId: string;
		/** The file to attach */
		file: FileInput;
	};
	'purchaseOrders.create': {
		/** Identifier of an existing contact */
		contact_id: string;
		/** Name of the contact */
		contact_name?: string;
		/** Free-text description */
		description?: string | null;
		/** Issue date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2026-01-15T00:00:00+00:00) */
		date?: string;
		/** Payment due date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2026-01-15T00:00:00+00:00) */
		due_date?: string | null;
		/** Internal notes visible only to your team */
		notes?: string | null;
		/** When true, a line with no taxes of its own, not linked to a catalog product or service, for a contact without default taxes takes the account's default taxes: its sales taxes on a sales document, its purchases taxes on a purchase document. When false or omitted, such a line is created untaxed. */
		default_taxes?: boolean;
		/** ISO 639-1 language code */
		language?: string | null;
		/** ISO 4217 currency code */
		currency?: string | null;
		/** Exchange rate */
		currency_change?: number | null;
		/** Line items to include */
		items: Array<{
			name?: string;
			/** Kind of line. `product` and `service` are billable lines whose amount (`units` × `price`, less `discount`, plus `taxes`) is added to the document total. `title` is a section-header line that shows only its `name` and carries no amount — it does not contribute to the total. Other values are… */
			type?: 'product' | 'title' | 'service' | null;
			description?: string | null;
			/** Identifier of an existing catalog product to link this line to. The id is stored as a reference associating the line with the product (used for stock and reporting). Each line field (`price`, `taxes`, ...) is taken as sent; api2 stores the line values you provide and does not itself read them… */
			product_id?: string | null;
			/** Identifier of the variant of `product_id` to link this line to. Requires `product_id`. Leave unset for a line without variant. */
			variant_id?: string | null;
			/** Identifier of an existing catalog service to link this line to. When provided, the line type is automatically set to `service`. Leave unset for a free-text line that is not a catalog service. */
			service_id?: string | null;
			units?: number | null;
			/** Unit price, as a number or as a decimal string with a dot (12.50). */
			price?: (number | string) | null;
			discount?: number | null;
			/** Tax keys applied to this line. When omitted, the contact default tax applies, or, if the contact has none, the account default tax when the request asks for it, else no tax. */
			taxes?: Array<string> | null;
			sku?: string | null;
			account?: string | null;
			project_id?: string | null;
			unit_type?: string | null;
			/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base. */
			supplied?: boolean | null;
		}>;
		/** Tags to attach */
		tags?: Array<string>;
		/** Custom field values */
		custom_fields?: Array<{
			/** Custom field identifier */
			field?: string;
			/** Value stored in the custom field */
			value?: string;
		}>;
		/** Custom document number (e.g. the supplier's order reference). */
		number?: string | null;
		/** Identifier of the warehouse */
		warehouse_id?: string | null;
		/** Global discount percentage */
		discount?: number | null;
	};
	'purchaseOrders.delete': {
		/** Purchase Order ID (24-char hex ObjectId) */
		purchaseOrderId: string;
	};
	'purchaseOrders.get': {
		/** Purchase Order ID (24-char hex ObjectId) */
		purchaseOrderId: string;
	};
	'purchaseOrders.getPurchaseOrderAttachment': {
		/** Purchase Order ID (24-char hex ObjectId) */
		purchaseOrderId: string;
		/** Attachment identifier (filename) */
		attachmentId: string;
	};
	'purchaseOrders.getPurchaseOrderPdf': {
		/** Purchase Order ID (24-char hex ObjectId) */
		purchaseOrderId: string;
	};
	'purchaseOrders.getPurchaseOrderReceivedItems': {
		/** Purchase Order ID (24-char hex ObjectId) */
		purchaseOrderId: string;
	};
	'purchaseOrders.list': {
		/** Maximum number of purchase orders to return per page. Defaults to 50, maximum 200. */
		limit?: number;
		/** Pagination cursor returned by the previous response. Omit to start from the first page. */
		cursor?: string;
		/** Filter by contact identifier */
		contact_id?: string;
		/** Filter by payment status */
		status?:
			| 'pending'
			| 'completed'
			| 'partial'
			| 'cancelled'
			| 'failed'
			| 'overdue';
		/** Return only purchase orders issued on or after this date. Accepts ISO 8601 datetime or date only (YYYY-MM-DD) */
		start_date?: string;
		/** Return only purchase orders issued on or before this date. Accepts ISO 8601 datetime or date only (YYYY-MM-DD). A date without a time (YYYY-MM-DD) includes that whole day; a value with a time is applied exactly as sent. */
		end_date?: string;
		/** Sort field and direction. Prefix with - for descending order. */
		sort?: 'date' | '-date' | 'dueDate' | '-dueDate' | 'total' | '-total';
	};
	'purchaseOrders.listPurchaseOrderAttachments': {
		/** Purchase Order ID (24-char hex ObjectId) */
		purchaseOrderId: string;
	};
	'purchaseOrders.receive': {
		/** Purchase Order ID (24-char hex ObjectId) */
		purchaseOrderId: string;
		/** Lines being received. Each item must reference an existing purchase order line. */
		items: Array<{
			/** Identifier of the purchase order line being received */
			line_id: string;
			/** Number of units being received. Must be greater than zero and not exceed the line's pending units. */
			units: number;
		}>;
		/** Reception date in ISO 8601 format (YYYY-MM-DD). Defaults to today. */
		date?: string | null;
		/** Warehouse where the units are received. Defaults to the purchase order warehouse. */
		warehouse_id?: string | null;
	};
	'purchaseOrders.send': {
		/** Purchase Order ID (24-char hex ObjectId) */
		purchaseOrderId: string;
		/** List of recipient email addresses. Leave it out to send to the email addresses on the document's contact; an empty list is refused. */
		emails?: Array<string> | null;
		/** Custom email subject line */
		subject?: string | null;
		/** Custom email body message */
		message?: string | null;
		/** Identifier of the email template to use */
		mail_template_id?: string | null;
		/** List of CC email addresses */
		cc?: Array<string> | null;
		/** List of BCC email addresses */
		bcc?: Array<string> | null;
	};
	'purchaseOrders.setPurchaseOrderPipeline': {
		/** Purchase Order ID (24-char hex ObjectId) */
		purchaseOrderId: string;
		/** Identifier of the pipeline stage */
		pipeline_id: string;
	};
	'purchaseOrders.update': {
		/** Purchase Order ID (24-char hex ObjectId) */
		purchaseOrderId: string;
		/** Custom document number (e.g. the supplier's order reference). */
		number?: string | null;
		/** Issue date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2026-01-15T00:00:00+00:00) */
		date?: string;
		/** Payment due date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2026-01-15T00:00:00+00:00) */
		due_date?: string | null;
		/** Line items to include */
		items?: Array<{
			name?: string;
			/** Kind of line. `product` and `service` are billable lines whose amount (`units` × `price`, less `discount`, plus `taxes`) is added to the document total. `title` is a section-header line that shows only its `name` and carries no amount — it does not contribute to the total. Other values are… */
			type?:
				| 'product'
				| 'shipping'
				| 'title'
				| 'rounding'
				| 'refund'
				| 'ecotax'
				| 'wrapping'
				| 'service'
				| null;
			description?: string | null;
			/** Identifier of an existing catalog product to link this line to. The id is stored as a reference associating the line with the product (used for stock and reporting). Each line field (`price`, `taxes`, ...) is taken as sent; api2 stores the line values you provide and does not itself read them… */
			product_id?: string | null;
			/** Identifier of the variant of `product_id` to link this line to. Requires `product_id`. Leave unset for a line without variant. */
			variant_id?: string | null;
			units?: number | null;
			/** Unit price, as a number or as a decimal string with a dot (12.50). */
			price?: (number | string) | null;
			discount?: number | null;
			/** Tax keys applied to this line. When omitted, the contact default tax applies, or, if the contact has none, the account default tax when the request asks for it, else no tax. */
			taxes?: Array<string> | null;
			sku?: string | null;
			account?: string | null;
			project_id?: string | null;
			unit_type?: string | null;
			/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base. */
			supplied?: boolean | null;
		}>;
	};
	'purchaseReceipts.create': {
		/** Identifier of an existing contact */
		contact_id: string;
		/** Name of the contact */
		contact_name?: string;
		/** Free-text description */
		description?: string | null;
		/** Issue date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2026-01-15T00:00:00+00:00) */
		date?: string;
		/** Payment due date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2026-01-15T00:00:00+00:00) */
		due_date?: string | null;
		/** Internal notes visible only to your team */
		notes?: string | null;
		/** When true, a line with no taxes of its own, not linked to a catalog product or service, for a contact without default taxes takes the account's default taxes: its sales taxes on a sales document, its purchases taxes on a purchase document. When false or omitted, such a line is created untaxed. */
		default_taxes?: boolean;
		/** ISO 639-1 language code */
		language?: string | null;
		/** ISO 4217 currency code */
		currency?: string | null;
		/** Exchange rate */
		currency_change?: number | null;
		/** Line items to include */
		items: Array<{
			name?: string;
			/** Kind of line. `product` and `service` are billable lines whose amount (`units` × `price`, less `discount`, plus `taxes`) is added to the document total. `title` is a section-header line that shows only its `name` and carries no amount — it does not contribute to the total. Other values are… */
			type?: 'product' | 'title' | 'service' | null;
			description?: string | null;
			/** Identifier of an existing catalog product to link this line to. The id is stored as a reference associating the line with the product (used for stock and reporting). Each line field (`price`, `taxes`, ...) is taken as sent; api2 stores the line values you provide and does not itself read them… */
			product_id?: string | null;
			/** Identifier of the variant of `product_id` to link this line to. Requires `product_id`. Leave unset for a line without variant. */
			variant_id?: string | null;
			/** Identifier of an existing catalog service to link this line to. When provided, the line type is automatically set to `service`. Leave unset for a free-text line that is not a catalog service. */
			service_id?: string | null;
			units?: number | null;
			/** Unit price, as a number or as a decimal string with a dot (12.50). */
			price?: (number | string) | null;
			discount?: number | null;
			/** Tax keys applied to this line. When omitted, the contact default tax applies, or, if the contact has none, the account default tax when the request asks for it, else no tax. */
			taxes?: Array<string> | null;
			sku?: string | null;
			account?: string | null;
			project_id?: string | null;
			unit_type?: string | null;
			/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base. */
			supplied?: boolean | null;
		}>;
		/** Tags to attach */
		tags?: Array<string>;
		/** Custom field values */
		custom_fields?: Array<{
			/** Custom field identifier */
			field?: string;
			/** Value stored in the custom field */
			value?: string;
		}>;
		/** Custom document number (e.g. the supplier's receipt reference). */
		number?: string | null;
		/** Identifier of the default payment method */
		payment_method_id?: string | null;
		/** Global discount percentage */
		discount?: number | null;
	};
	'purchaseReceipts.delete': {
		/** Purchase receipt ID (24-char hex ObjectId) */
		purchaseReceiptId: string;
	};
	'purchaseReceipts.get': {
		/** Purchase receipt ID (24-char hex ObjectId) */
		purchaseReceiptId: string;
	};
	'purchaseReceipts.list': {
		/** Maximum number of purchase receipts to return per page. Defaults to 50, maximum 200. */
		limit?: number;
		/** Pagination cursor returned by the previous response. Omit to start from the first page. */
		cursor?: string;
		/** Filter by contact identifier */
		contact_id?: string;
		/** Filter by payment status. */
		status?:
			| 'pending'
			| 'completed'
			| 'partial'
			| 'cancelled'
			| 'failed'
			| 'overdue'
			| 'outstanding';
		/** Return only purchase receipts issued on or after this date. Accepts ISO 8601 datetime or date only (YYYY-MM-DD) */
		start_date?: string;
		/** Return only purchase receipts issued on or before this date. Accepts ISO 8601 datetime or date only (YYYY-MM-DD). A date without a time (YYYY-MM-DD) includes that whole day; a value with a time is applied exactly as sent. */
		end_date?: string;
		/** Sort field and direction. Prefix with - for descending order. */
		sort?: 'date' | '-date' | 'total' | '-total';
		/** Filter by approval status. Use "draft" for unapproved purchase receipts, "approved" for approved ones. */
		approval_status?: 'draft' | 'approved';
	};
	'purchaseReceipts.update': {
		/** Purchase receipt ID (24-char hex ObjectId) */
		purchaseReceiptId: string;
		/** Identifier of an existing contact */
		contact_id?: string | null;
		/** Name of the contact */
		contact_name?: string;
		/** Free-text description */
		description?: string | null;
		/** Custom document number (e.g. the supplier's receipt reference). */
		number?: string | null;
		/** Issue date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2026-01-15T00:00:00+00:00) */
		date?: string;
		/** Payment due date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2026-01-15T00:00:00+00:00) */
		due_date?: string | null;
		/** Internal notes visible only to your team */
		notes?: string | null;
		/** ISO 639-1 language code */
		language?: string | null;
		/** ISO 4217 currency code */
		currency?: string | null;
		/** Exchange rate */
		currency_change?: number | null;
		/** Line items to include */
		items?: Array<{
			name?: string;
			/** Kind of line. `product` and `service` are billable lines whose amount (`units` × `price`, less `discount`, plus `taxes`) is added to the document total. `title` is a section-header line that shows only its `name` and carries no amount — it does not contribute to the total. Other values are… */
			type?:
				| 'product'
				| 'shipping'
				| 'title'
				| 'rounding'
				| 'refund'
				| 'ecotax'
				| 'wrapping'
				| 'service'
				| null;
			description?: string | null;
			/** Identifier of an existing catalog product to link this line to. The id is stored as a reference associating the line with the product (used for stock and reporting). Each line field (`price`, `taxes`, ...) is taken as sent; api2 stores the line values you provide and does not itself read them… */
			product_id?: string | null;
			/** Identifier of the variant of `product_id` to link this line to. Requires `product_id`. Leave unset for a line without variant. */
			variant_id?: string | null;
			/** Identifier of an existing catalog service to link this line to. When provided, the line type is automatically set to `service`. Leave unset for a free-text line that is not a catalog service. */
			service_id?: string | null;
			units?: number | null;
			/** Unit price, as a number or as a decimal string with a dot (12.50). */
			price?: (number | string) | null;
			discount?: number | null;
			/** Tax keys applied to this line. When omitted, the contact default tax applies, or, if the contact has none, the account default tax when the request asks for it, else no tax. */
			taxes?: Array<string> | null;
			sku?: string | null;
			account?: string | null;
			project_id?: string | null;
			unit_type?: string | null;
			/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base. */
			supplied?: boolean | null;
		}>;
		/** Tags to attach */
		tags?: Array<string>;
		/** Custom field values */
		custom_fields?: Array<{
			/** Custom field identifier */
			field?: string;
			/** Value stored in the custom field */
			value?: string;
		}>;
		/** Identifier of the default payment method */
		payment_method_id?: string | null;
		/** Global discount percentage */
		discount?: number | null;
	};
	'purchaseShipments.approve': {
		/** Purchase Shipment ID (24-char hex ObjectId) */
		purchaseShipmentId: string;
	};
	'purchaseShipments.create': {
		/** Identifier of an existing contact (supplier) */
		contact_id: string;
		/** Name of the contact */
		contact_name?: string;
		/** Free-text description */
		description?: string | null;
		/** Issue date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2026-01-15T00:00:00+00:00) */
		date?: string;
		/** Payment due date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2026-01-15T00:00:00+00:00) */
		due_date?: string | null;
		/** Internal notes visible only to your team */
		notes?: string | null;
		/** When true, a line with no taxes of its own, not linked to a catalog product or service, for a contact without default taxes takes the account's default taxes: its sales taxes on a sales document, its purchases taxes on a purchase document. When false or omitted, such a line is created untaxed. */
		default_taxes?: boolean;
		/** ISO 639-1 language code */
		language?: string | null;
		/** ISO 4217 currency code */
		currency?: string | null;
		/** Exchange rate */
		currency_change?: number | null;
		/** Line items to include */
		items: Array<{
			name?: string;
			/** Kind of line. `product` and `service` are billable lines whose amount (`units` × `price`, less `discount`, plus `taxes`) is added to the document total. `title` is a section-header line that shows only its `name` and carries no amount — it does not contribute to the total. Other values are… */
			type?: 'product' | 'title' | 'service' | null;
			description?: string | null;
			/** Identifier of an existing catalog product to link this line to. The id is stored as a reference associating the line with the product (used for stock and reporting). Each line field (`price`, `taxes`, ...) is taken as sent; api2 stores the line values you provide and does not itself read them… */
			product_id?: string | null;
			/** Identifier of the variant of `product_id` to link this line to. Requires `product_id`. Leave unset for a line without variant. */
			variant_id?: string | null;
			/** Identifier of an existing catalog service to link this line to. When provided, the line type is automatically set to `service`. Leave unset for a free-text line that is not a catalog service. */
			service_id?: string | null;
			units?: number | null;
			/** Unit price, as a number or as a decimal string with a dot (12.50). */
			price?: (number | string) | null;
			discount?: number | null;
			/** Tax keys applied to this line. When omitted, the contact default tax applies, or, if the contact has none, the account default tax when the request asks for it, else no tax. */
			taxes?: Array<string> | null;
			sku?: string | null;
			account?: string | null;
			project_id?: string | null;
			unit_type?: string | null;
			/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base. */
			supplied?: boolean | null;
		}>;
		/** Tags to attach */
		tags?: Array<string>;
		/** Custom field values */
		custom_fields?: Array<{
			/** Custom field identifier */
			field?: string;
			/** Value stored in the custom field */
			value?: string;
		}>;
		/** Custom document number (e.g. the supplier's delivery note reference). */
		number?: string | null;
		/** Identifier of the warehouse */
		warehouse_id?: string | null;
		/** Global discount percentage */
		discount?: number | null;
	};
	'purchaseShipments.delete': {
		/** Purchase Shipment ID (24-char hex ObjectId) */
		purchaseShipmentId: string;
	};
	'purchaseShipments.get': {
		/** Purchase Shipment ID (24-char hex ObjectId) */
		purchaseShipmentId: string;
	};
	'purchaseShipments.list': {
		/** Maximum number of purchase shipments to return per page. Defaults to 50, maximum 200. */
		limit?: number;
		/** Pagination cursor returned by the previous response. Omit to start from the first page. */
		cursor?: string;
		/** Filter by contact (supplier) identifier */
		contact_id?: string;
		/** Filter by status. "pending" matches purchase shipments with no payment recorded and "partial" those paid in part; both still owe a balance. "outstanding" returns the two together, and "overdue" narrows that set to a due date already past. */
		status?:
			| 'pending'
			| 'completed'
			| 'partial'
			| 'cancelled'
			| 'failed'
			| 'overdue'
			| 'outstanding';
		/** Filter purchase shipments issued on or after this date. Accepts ISO 8601 datetime or date only (YYYY-MM-DD) */
		start_date?: string;
		/** Filter purchase shipments issued on or before this date. Accepts ISO 8601 datetime or date only (YYYY-MM-DD). A date without a time (YYYY-MM-DD) includes that whole day; a value with a time is applied exactly as sent. */
		end_date?: string;
		/** Sort order for results. Prefix with - for descending. */
		sort?: 'date' | '-date' | 'dueDate' | '-dueDate' | 'total' | '-total';
	};
	'purchaseShipments.update': {
		/** Purchase Shipment ID (24-char hex ObjectId) */
		purchaseShipmentId: string;
		/** Custom document number (e.g. the supplier's delivery note reference). */
		number?: string | null;
		/** Issue date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2026-01-15T00:00:00+00:00) */
		date?: string;
		/** Payment due date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2026-01-15T00:00:00+00:00) */
		due_date?: string | null;
		/** Line items to include */
		items?: Array<{
			name?: string;
			/** Kind of line. `product` and `service` are billable lines whose amount (`units` × `price`, less `discount`, plus `taxes`) is added to the document total. `title` is a section-header line that shows only its `name` and carries no amount — it does not contribute to the total. Other values are… */
			type?:
				| 'product'
				| 'shipping'
				| 'title'
				| 'rounding'
				| 'refund'
				| 'ecotax'
				| 'wrapping'
				| 'service'
				| null;
			description?: string | null;
			/** Identifier of an existing catalog product to link this line to. The id is stored as a reference associating the line with the product (used for stock and reporting). Each line field (`price`, `taxes`, ...) is taken as sent; api2 stores the line values you provide and does not itself read them… */
			product_id?: string | null;
			/** Identifier of the variant of `product_id` to link this line to. Requires `product_id`. Leave unset for a line without variant. */
			variant_id?: string | null;
			units?: number | null;
			/** Unit price, as a number or as a decimal string with a dot (12.50). */
			price?: (number | string) | null;
			discount?: number | null;
			/** Tax keys applied to this line. When omitted, the contact default tax applies, or, if the contact has none, the account default tax when the request asks for it, else no tax. */
			taxes?: Array<string> | null;
			sku?: string | null;
			account?: string | null;
			project_id?: string | null;
			unit_type?: string | null;
			/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base. */
			supplied?: boolean | null;
		}>;
	};
	'purchases.approve': {
		/** Purchase ID (24-char hex ObjectId) */
		purchaseId: string;
	};
	'purchases.attachPurchaseFile': {
		/** Purchase ID (24-char hex ObjectId) */
		purchaseId: string;
		/** The file to attach */
		file: FileInput;
	};
	'purchases.create': {
		/** Identifier of an existing contact */
		contact_id: string;
		/** Name of the contact */
		contact_name?: string;
		/** Free-text description */
		description?: string | null;
		/** Issue date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2026-01-15T00:00:00+00:00) */
		date?: string;
		/** Payment due date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2026-01-15T00:00:00+00:00) */
		due_date?: string | null;
		/** Internal notes visible only to your team */
		notes?: string | null;
		/** When true, a line with no taxes of its own, not linked to a catalog product or service, for a contact without default taxes takes the account's default taxes: its sales taxes on a sales document, its purchases taxes on a purchase document. When false or omitted, such a line is created untaxed. */
		default_taxes?: boolean;
		/** ISO 639-1 language code */
		language?: string | null;
		/** ISO 4217 currency code */
		currency?: string | null;
		/** Exchange rate */
		currency_change?: number | null;
		/** Line items to include */
		items: Array<{
			name?: string;
			/** Kind of line. `product` and `service` are billable lines whose amount (`units` × `price`, less `discount`, plus `taxes`) is added to the document total. `title` is a section-header line that shows only its `name` and carries no amount — it does not contribute to the total. Other values are… */
			type?: 'product' | 'title' | 'service' | null;
			description?: string | null;
			/** Identifier of an existing catalog product to link this line to. The id is stored as a reference associating the line with the product (used for stock and reporting). Each line field (`price`, `taxes`, ...) is taken as sent; api2 stores the line values you provide and does not itself read them… */
			product_id?: string | null;
			/** Identifier of the variant of `product_id` to link this line to. Requires `product_id`. Leave unset for a line without variant. */
			variant_id?: string | null;
			/** Identifier of an existing catalog service to link this line to. When provided, the line type is automatically set to `service`. Leave unset for a free-text line that is not a catalog service. */
			service_id?: string | null;
			units?: number | null;
			/** Unit price, as a number or as a decimal string with a dot (12.50). */
			price?: (number | string) | null;
			discount?: number | null;
			/** Tax keys applied to this line. When omitted, the contact default tax applies, or, if the contact has none, the account default tax when the request asks for it, else no tax. */
			taxes?: Array<string> | null;
			sku?: string | null;
			account?: string | null;
			project_id?: string | null;
			unit_type?: string | null;
			/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base. */
			supplied?: boolean | null;
		}>;
		/** Tags to attach */
		tags?: Array<string>;
		/** Custom field values */
		custom_fields?: Array<{
			/** Custom field identifier */
			field?: string;
			/** Value stored in the custom field */
			value?: string;
		}>;
		/** Custom document number (e.g. the supplier's invoice reference). */
		number?: string | null;
		/** Identifier of the numbering series (from GET /api/v2/numbering-series/purchase) the internal number is taken from when internal numbering is enabled for purchases. It does not affect `number`, which holds the supplier number. If omitted, the first purchase series is used. The internal number is… */
		number_line_id?: string | null;
		/** Identifier of the warehouse */
		warehouse_id?: string | null;
		/** Identifier of the default payment method */
		payment_method_id?: string | null;
		/** Global discount percentage */
		discount?: number | null;
	};
	'purchases.createPurchasePayment': {
		/** Purchase ID (24-char hex ObjectId) */
		purchaseId: string;
		/** Payment amount, with a dot as decimal separator, in the currency given in `currency` (the account base currency if omitted). */
		amount: string;
		/** ISO 4217 code of the currency `amount` is in: the document's own currency (the one the API returns its amounts in), converted with the document's `currency_change`, or the account base currency, recorded as is. Any other currency is rejected. If omitted, `amount` is in the account base currency. */
		currency?: string | null;
		/** Identifier of the treasury account. If omitted, the account default treasury is used. */
		treasury_id?: string | null;
		/** Payment date in ISO 8601 format */
		date?: string;
		/** Free-text description of the payment */
		description?: string | null;
	};
	'purchases.createPurchaseRefund': {
		/** Identifier of an existing contact */
		contact_id: string;
		/** Name of the contact */
		contact_name?: string;
		/** Free-text description */
		description?: string | null;
		/** Issue date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2026-01-15T00:00:00+00:00) */
		date?: string;
		/** Payment due date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2026-01-15T00:00:00+00:00) */
		due_date?: string | null;
		/** Internal notes visible only to your team */
		notes?: string | null;
		/** When true, a line with no taxes of its own, not linked to a catalog product or service, for a contact without default taxes takes the account's default taxes: its sales taxes on a sales document, its purchases taxes on a purchase document. When false or omitted, such a line is created untaxed. */
		default_taxes?: boolean;
		/** ISO 639-1 language code */
		language?: string | null;
		/** ISO 4217 currency code */
		currency?: string | null;
		/** Exchange rate */
		currency_change?: number | null;
		/** Line items to include */
		items: Array<{
			name?: string;
			/** Kind of line. `product` and `service` are billable lines whose amount (`units` × `price`, less `discount`, plus `taxes`) is added to the document total. `title` is a section-header line that shows only its `name` and carries no amount — it does not contribute to the total. Other values are… */
			type?: 'product' | 'title' | 'service' | null;
			description?: string | null;
			/** Identifier of an existing catalog product to link this line to. The id is stored as a reference associating the line with the product (used for stock and reporting). Each line field (`price`, `taxes`, ...) is taken as sent; api2 stores the line values you provide and does not itself read them… */
			product_id?: string | null;
			/** Identifier of the variant of `product_id` to link this line to. Requires `product_id`. Leave unset for a line without variant. */
			variant_id?: string | null;
			/** Identifier of an existing catalog service to link this line to. When provided, the line type is automatically set to `service`. Leave unset for a free-text line that is not a catalog service. */
			service_id?: string | null;
			units?: number | null;
			/** Unit price, as a number or as a decimal string with a dot (12.50). */
			price?: (number | string) | null;
			discount?: number | null;
			/** Tax keys applied to this line. When omitted, the contact default tax applies, or, if the contact has none, the account default tax when the request asks for it, else no tax. */
			taxes?: Array<string> | null;
			sku?: string | null;
			account?: string | null;
			project_id?: string | null;
			unit_type?: string | null;
			/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base. */
			supplied?: boolean | null;
		}>;
		/** Tags to attach */
		tags?: Array<string>;
		/** Custom field values */
		custom_fields?: Array<{
			/** Custom field identifier */
			field?: string;
			/** Value stored in the custom field */
			value?: string;
		}>;
		/** Identifier of the numbering series */
		number_line_id?: string | null;
		/** Identifier of the default payment method */
		payment_method_id?: string | null;
		/** Global discount percentage */
		discount?: number | null;
	};
	'purchases.delete': {
		/** Purchase ID (24-char hex ObjectId) */
		purchaseId: string;
	};
	'purchases.get': {
		/** Purchase ID (24-char hex ObjectId) */
		purchaseId: string;
	};
	'purchases.getPurchaseAttachment': {
		/** Purchase ID (24-char hex ObjectId) */
		purchaseId: string;
		/** Attachment identifier (filename) */
		attachmentId: string;
	};
	'purchases.getPurchaseRefund': {
		/** Purchase Refund ID (24-char hex ObjectId) */
		purchaseRefundId: string;
	};
	'purchases.list': {
		/** Maximum number of purchases to return per page. Defaults to 50, maximum 200. */
		limit?: number;
		/** Pagination cursor returned by the previous response. Omit to start from the first page. */
		cursor?: string;
		/** Filter by contact identifier */
		contact_id?: string;
		/** Filter by payment status. "pending" matches purchases with no payment recorded and "partial" those paid in part; both still owe a balance. "outstanding" returns the two together, "overdue" narrows that set to a due date already past, and "completed" returns the settled ones. */
		status?:
			| 'pending'
			| 'completed'
			| 'partial'
			| 'cancelled'
			| 'failed'
			| 'overdue'
			| 'outstanding';
		/** Return only purchases issued on or after this date. Accepts ISO 8601 datetime or date only (YYYY-MM-DD) */
		start_date?: string;
		/** Return only purchases issued on or before this date. Accepts ISO 8601 datetime or date only (YYYY-MM-DD). A date without a time (YYYY-MM-DD) includes that whole day; a value with a time is applied exactly as sent. */
		end_date?: string;
		/** Return only purchases whose DUE date is on or after this date. Accepts ISO 8601 datetime or date only (YYYY-MM-DD). */
		due_date_start?: string;
		/** Return only purchases whose DUE date is on or before this date. Combine with status=pending to list overdue purchases (set this to the cut-off date). Accepts ISO 8601 datetime or date only (YYYY-MM-DD). A date without a time (YYYY-MM-DD) includes that whole day; a value with a time is applied… */
		due_date_end?: string;
		/** Sort field and direction. Prefix with - for descending order. */
		sort?: 'date' | '-date' | 'dueDate' | '-dueDate' | 'total' | '-total';
		/** Filter by approval status. Use "draft" for unapproved purchases, "approved" for approved ones. */
		approval_status?: 'draft' | 'approved';
		/** Internal. `true` answers every amount as stored, in the account base currency, instead of in each document's own currency (aggregates then return ONE bucket under the account currency). Default `false`. */
		convert_to_account_currency?: boolean;
	};
	'purchases.listPurchaseAttachments': {
		/** Purchase ID (24-char hex ObjectId) */
		purchaseId: string;
	};
	'purchases.listPurchaseRefunds': {
		/** Maximum number of purchase refunds to return per page. Defaults to 50, maximum 200. */
		limit?: number;
		/** Pagination cursor returned by the previous response. Omit to start from the first page. */
		cursor?: string;
		/** Filter by contact identifier */
		contact_id?: string;
		/** Filter by payment status. "pending" matches purchase refunds with no payment recorded and "partial" those paid in part; both still owe a balance. "outstanding" returns the two together, "overdue" narrows that set to a due date already past, and "completed" returns the settled ones. */
		status?:
			| 'pending'
			| 'completed'
			| 'partial'
			| 'cancelled'
			| 'failed'
			| 'overdue'
			| 'outstanding';
		/** Filter by approval status. Use "draft" for unapproved purchase refunds, "approved" for approved ones. */
		approval_status?: 'draft' | 'approved';
		/** Return only purchase refunds issued on or after this date. Accepts ISO 8601 datetime or date only (YYYY-MM-DD) */
		start_date?: string;
		/** Return only purchase refunds issued on or before this date. Accepts ISO 8601 datetime or date only (YYYY-MM-DD). A date without a time (YYYY-MM-DD) includes that whole day; a value with a time is applied exactly as sent. */
		end_date?: string;
		/** Internal. `true` answers every amount as stored, in the account base currency, instead of in each document's own currency (aggregates then return ONE bucket under the account currency). Default `false`. */
		convert_to_account_currency?: boolean;
	};
	'purchases.setPurchasePipeline': {
		/** Purchase ID (24-char hex ObjectId) */
		purchaseId: string;
		/** Identifier of the pipeline stage */
		pipeline_id: string;
	};
	'purchases.update': {
		/** Purchase ID (24-char hex ObjectId) */
		purchaseId: string;
		/** Custom document number (e.g. the supplier's invoice reference). */
		number?: string | null;
		/** Identifier of the numbering series (from GET /api/v2/numbering-series/purchase) the internal number is taken from when internal numbering is enabled for purchases. It does not affect `number`, which holds the supplier number. */
		number_line_id?: string | null;
		/** Issue date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime */
		date?: string;
		/** Payment due date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime */
		due_date?: string | null;
		/** Accounting date of the purchase, which drives the tax deduction period, in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime */
		deduction_date?: string | null;
		/** Line items to include */
		items?: Array<{
			name?: string;
			/** Kind of line. `product` and `service` are billable lines whose amount (`units` × `price`, less `discount`, plus `taxes`) is added to the document total. `title` is a section-header line that shows only its `name` and carries no amount — it does not contribute to the total. Other values are… */
			type?:
				| 'product'
				| 'shipping'
				| 'title'
				| 'rounding'
				| 'refund'
				| 'ecotax'
				| 'wrapping'
				| 'service'
				| null;
			description?: string | null;
			/** Identifier of an existing catalog product to link this line to. The id is stored as a reference associating the line with the product (used for stock and reporting). Each line field (`price`, `taxes`, ...) is taken as sent; api2 stores the line values you provide and does not itself read them… */
			product_id?: string | null;
			/** Identifier of the variant of `product_id` to link this line to. Requires `product_id`. Leave unset for a line without variant. */
			variant_id?: string | null;
			units?: number | null;
			/** Unit price, as a number or as a decimal string with a dot (12.50). */
			price?: (number | string) | null;
			discount?: number | null;
			/** Tax keys applied to this line. When omitted, the contact default tax applies, or, if the contact has none, the account default tax when the request asks for it, else no tax. */
			taxes?: Array<string> | null;
			sku?: string | null;
			account?: string | null;
			project_id?: string | null;
			unit_type?: string | null;
			/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base. */
			supplied?: boolean | null;
		}>;
	};
	'receiptNotes.approve': {
		/** Receipt Note ID (24-char hex ObjectId) */
		receiptNoteId: string;
	};
	'receiptNotes.attachReceiptNoteFile': {
		/** Receipt Note ID (24-char hex ObjectId) */
		receiptNoteId: string;
		file: FileInput;
	};
	'receiptNotes.create': {
		/** Identifier of an existing contact. Optional — when omitted the receipt note is created without a linked contact */
		contact_id?: string | null;
		/** Name of the contact */
		contact_name?: string;
		/** Free-text description */
		description?: string | null;
		/** Issue date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2026-01-15T00:00:00+00:00) */
		date?: string;
		/** Due date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2026-01-15T00:00:00+00:00) */
		due_date?: string | null;
		/** Internal notes visible only to your team */
		notes?: string | null;
		/** When true, a line with no taxes of its own, not linked to a catalog product or service, for a contact without default taxes takes the account's default taxes: its sales taxes on a sales document, its purchases taxes on a purchase document. When false or omitted, such a line is created untaxed. */
		default_taxes?: boolean;
		/** Rich-text content printed on the receipt note */
		body?: string | null;
		/** ISO 639-1 language code */
		language?: string | null;
		/** ISO 4217 currency code */
		currency?: string | null;
		/** Exchange rate */
		currency_change?: number | null;
		/** Line items to include */
		items: Array<{
			name?: string;
			/** Kind of line. `product` and `service` are billable lines whose amount (`units` × `price`, less `discount`, plus `taxes`) is added to the document total. `title` is a section-header line that shows only its `name` and carries no amount — it does not contribute to the total. Other values are… */
			type?: 'product' | 'title' | 'service' | null;
			description?: string | null;
			/** Identifier of an existing catalog product to link this line to. The id is stored as a reference associating the line with the product (used for stock and reporting). Each line field (`price`, `taxes`, ...) is taken as sent; api2 stores the line values you provide and does not itself read them… */
			product_id?: string | null;
			/** Identifier of the variant of `product_id` to link this line to. Requires `product_id`. Leave unset for a line without variant. */
			variant_id?: string | null;
			/** Identifier of an existing catalog service to link this line to. When provided, the line type is automatically set to `service`. Leave unset for a free-text line that is not a catalog service. */
			service_id?: string | null;
			units?: number | null;
			/** Unit price, as a number or as a decimal string with a dot (12.50). */
			price?: (number | string) | null;
			discount?: number | null;
			/** Tax keys applied to this line. When omitted, the contact default tax applies, or, if the contact has none, the account default tax when the request asks for it, else no tax. */
			taxes?: Array<string> | null;
			sku?: string | null;
			account?: string | null;
			project_id?: string | null;
			unit_type?: string | null;
			/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base. */
			supplied?: boolean | null;
		}>;
		/** Tags to attach */
		tags?: Array<string>;
		/** Custom field values */
		custom_fields?: Array<{
			/** Custom field identifier */
			field?: string;
			/** Value stored in the custom field */
			value?: string;
		}>;
		/** Custom document number. Use only if you do not want to assign the number via one of the numbering series created in Holded (e.g. to replicate exactly the number from another platform). The value is saved as-is, without correlativity validation. If this field is sent, number_line_id is ignored.… */
		number?: string | null;
		/** Identifier of the numbering series used to automatically assign the next correlative number. This is the recommended option, as it preserves the document order and correlativity. If both fields are sent, number takes priority and number_line_id is ignored. */
		number_line_id?: string | null;
		/** Identifier of the warehouse */
		warehouse_id?: string | null;
		/** Identifier of the sales channel */
		sales_channel_id?: string | null;
		/** Global discount percentage */
		discount?: number | null;
		/** Identifier of the default payment method */
		payment_method_id?: string | null;
		/** Identifier of the design template to apply to the document */
		design_id?: string | null;
		/** Structured shipping address. Omit to leave unchanged (update) or unset (create). Pass null to clear it. The address fields (name, address_line_1, city, ...) are only used with type=manual; with billing, hidden or contact they are ignored. Use type=contact with contact_address_id to point to an… */
		shipping_address?: {
			/** Address mode: manual (uses the address fields), billing (the billing address of the contact), hidden (no address displayed) or contact (an address saved on the contact, requires contact_address_id) */
			type: 'billing' | 'hidden' | 'manual' | 'contact';
			/** Name of the shipping recipient (the given name when family_name is also sent) */
			name?: string | null;
			/** Family name of the shipping recipient */
			family_name?: string | null;
			/** Company or organization of the shipping recipient */
			organization?: string | null;
			/** Primary address line */
			address_line_1?: string | null;
			/** Secondary address line */
			address_line_2?: string | null;
			/** City or locality */
			city?: string | null;
			/** Postal or ZIP code */
			postal_code?: string | null;
			/** State, province, or region */
			province?: string | null;
			/** Country name */
			country?: string | null;
			/** ISO 3166-1 alpha-2 country code */
			country_code?: string | null;
			/** Contact email for shipping */
			email?: string | null;
			/** Contact phone number for shipping */
			phone?: string | null;
			/** Mobile number for shipping */
			mobile?: string | null;
			/** Identifier of an address saved on the contact (shipping_id in the contact shipping_addresses). Required when type is contact */
			contact_address_id?: string | null;
		} | null;
	};
	'receiptNotes.createReceiptNotePayment': {
		/** Receipt Note ID (24-char hex ObjectId) */
		receiptNoteId: string;
		/** Payment amount, with a dot as decimal separator, in the currency given in `currency` (the account base currency if omitted). If omitted, the document total is recorded. */
		amount?: string | null;
		/** ISO 4217 code of the currency `amount` is in: the document's own currency (the one the API returns its amounts in), converted with the document's `currency_change`, or the account base currency, recorded as is. Any other currency is rejected. If omitted, `amount` is in the account base currency.… */
		currency?: string | null;
		/** Payment date in ISO 8601 format */
		date?: string;
		/** Identifier of the treasury account. If omitted, the account default treasury is used. */
		treasury_id?: string | null;
		description?: string | null;
	};
	'receiptNotes.delete': {
		/** Receipt Note ID (24-char hex ObjectId) */
		receiptNoteId: string;
	};
	'receiptNotes.get': {
		/** Receipt Note ID (24-char hex ObjectId) */
		receiptNoteId: string;
	};
	'receiptNotes.getReceiptNoteAttachment': {
		/** Receipt Note ID (24-char hex ObjectId) */
		receiptNoteId: string;
		/** Attachment identifier (filename) */
		attachmentId: string;
	};
	'receiptNotes.getReceiptNotePdf': {
		/** Receipt Note ID (24-char hex ObjectId) */
		receiptNoteId: string;
	};
	'receiptNotes.list': {
		/** Filter receipt notes by contact identifier */
		contact_id?: string;
		/** Filter receipt notes by status. "pending" matches receipt notes with no payment recorded and "partial" those paid in part; both still owe a balance. "outstanding" returns the two together, and "overdue" narrows that set to a due date already past. */
		status?:
			| 'pending'
			| 'completed'
			| 'partial'
			| 'cancelled'
			| 'failed'
			| 'overdue'
			| 'outstanding';
		/** Filter from this date. Accepts ISO 8601 datetime (e.g. 2026-01-01T00:00:00+00:00) or date only (e.g. 2026-01-01) */
		start_date?: string;
		/** Filter up to this date. Accepts ISO 8601 datetime (e.g. 2026-12-31T23:59:59+00:00) or date only (e.g. 2026-12-31). A date without a time (YYYY-MM-DD) includes that whole day; a value with a time is applied exactly as sent. */
		end_date?: string;
		/** Filter by approval status. Use "draft" for unapproved receipt notes, "approved" for approved ones. */
		approval_status?: 'draft' | 'approved';
		/** Maximum number of receipt notes to return per page. Defaults to 50, maximum 200. */
		limit?: number;
		/** Pagination cursor returned by the previous response. Omit to start from the first page. */
		cursor?: string;
		/** Sort order for results. Prefix with - for descending. */
		sort?: 'date' | '-date' | 'dueDate' | '-dueDate' | 'total' | '-total';
	};
	'receiptNotes.listReceiptNoteAttachments': {
		/** Receipt Note ID (24-char hex ObjectId) */
		receiptNoteId: string;
	};
	'receiptNotes.send': {
		/** Receipt Note ID (24-char hex ObjectId) */
		receiptNoteId: string;
		/** List of recipient email addresses. Leave it out to send to the email addresses on the document's contact; an empty list is refused. */
		emails?: Array<string> | null;
		/** Custom email subject line */
		subject?: string | null;
		/** Custom email body message */
		message?: string | null;
		/** Identifier of the email template to use */
		mail_template_id?: string | null;
		/** List of CC email addresses */
		cc?: Array<string> | null;
		/** List of BCC email addresses */
		bcc?: Array<string> | null;
	};
	'receiptNotes.setReceiptNotePipeline': {
		/** Receipt Note ID (24-char hex ObjectId) */
		receiptNoteId: string;
		pipeline_id: string;
	};
	'receiptNotes.update': {
		/** Receipt Note ID (24-char hex ObjectId) */
		receiptNoteId: string;
		/** Issue date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2026-01-15T00:00:00+00:00) */
		date?: string;
		/** Payment due date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2026-01-15T00:00:00+00:00) */
		due_date?: string | null;
		/** Line items to include */
		items?: Array<{
			name?: string;
			/** Kind of line. `product` and `service` are billable lines whose amount (`units` × `price`, less `discount`, plus `taxes`) is added to the document total. `title` is a section-header line that shows only its `name` and carries no amount — it does not contribute to the total. Other values are… */
			type?:
				| 'product'
				| 'shipping'
				| 'title'
				| 'rounding'
				| 'refund'
				| 'ecotax'
				| 'wrapping'
				| 'service'
				| null;
			description?: string | null;
			/** Identifier of an existing catalog product to link this line to. The id is stored as a reference associating the line with the product (used for stock and reporting). Each line field (`price`, `taxes`, ...) is taken as sent; api2 stores the line values you provide and does not itself read them… */
			product_id?: string | null;
			/** Identifier of the variant of `product_id` to link this line to. Requires `product_id`. Leave unset for a line without variant. */
			variant_id?: string | null;
			units?: number | null;
			/** Unit price, as a number or as a decimal string with a dot (12.50). */
			price?: (number | string) | null;
			discount?: number | null;
			/** Tax keys applied to this line. When omitted, the contact default tax applies, or, if the contact has none, the account default tax when the request asks for it, else no tax. */
			taxes?: Array<string> | null;
			sku?: string | null;
			account?: string | null;
			project_id?: string | null;
			unit_type?: string | null;
			/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base. */
			supplied?: boolean | null;
		}>;
		/** Identifier of the design template to apply to the document */
		design_id?: string | null;
		/** Structured shipping address. Omit to leave unchanged (update) or unset (create). Pass null to clear it. The address fields (name, address_line_1, city, ...) are only used with type=manual; with billing, hidden or contact they are ignored. Use type=contact with contact_address_id to point to an… */
		shipping_address?: {
			/** Address mode: manual (uses the address fields), billing (the billing address of the contact), hidden (no address displayed) or contact (an address saved on the contact, requires contact_address_id) */
			type: 'billing' | 'hidden' | 'manual' | 'contact';
			/** Name of the shipping recipient (the given name when family_name is also sent) */
			name?: string | null;
			/** Family name of the shipping recipient */
			family_name?: string | null;
			/** Company or organization of the shipping recipient */
			organization?: string | null;
			/** Primary address line */
			address_line_1?: string | null;
			/** Secondary address line */
			address_line_2?: string | null;
			/** City or locality */
			city?: string | null;
			/** Postal or ZIP code */
			postal_code?: string | null;
			/** State, province, or region */
			province?: string | null;
			/** Country name */
			country?: string | null;
			/** ISO 3166-1 alpha-2 country code */
			country_code?: string | null;
			/** Contact email for shipping */
			email?: string | null;
			/** Contact phone number for shipping */
			phone?: string | null;
			/** Mobile number for shipping */
			mobile?: string | null;
			/** Identifier of an address saved on the contact (shipping_id in the contact shipping_addresses). Required when type is contact */
			contact_address_id?: string | null;
		} | null;
	};
	'recurringInvoices.createInvoiceRecurring': {
		/** Identifier of an existing contact */
		contact_id: string;
		/** Name of the contact */
		contact_name?: string;
		/** Recurrence interval. Accepted values: `daily` (d), `weekly` (w), `biweekly` (bw), `monthly` (m), `bimonthly` (bm), `quarterly` (q), `half-yearly` (ba), `yearly` (a) */
		periodicity: string;
		/** Whether to automatically convert occurrences into invoices */
		convert_automatically?: boolean;
		/** Number of days after the invoice date that payment is due */
		due_days?: number | null;
		/** Day of the month on which the contact pays */
		contact_payment_day?: number | null;
		/** Date on which the recurrence ends (inclusive). ISO 8601 format (YYYY-MM-DD) */
		end_date?: string | null;
		/** Free-text description */
		description?: string | null;
		/** Start date / first invoice date. ISO 8601 format (YYYY-MM-DD) */
		date?: string;
		/** Internal notes visible only to your team */
		notes?: string | null;
		/** When true, a line with no taxes of its own, not linked to a catalog product or service, for a contact without default taxes takes the account's default taxes: its sales taxes on a sales document, its purchases taxes on a purchase document. When false or omitted, such a line is created untaxed. */
		default_taxes?: boolean;
		/** Rich-text content printed on the generated invoices */
		body?: string | null;
		/** ISO 639-1 language code */
		language?: string | null;
		/** ISO 4217 currency code */
		currency?: string | null;
		/** Exchange rate when currency differs from account currency */
		currency_change?: number | null;
		/** Line items for the recurring invoice */
		items: Array<{
			name?: string;
			/** Kind of line. `product` and `service` are billable lines whose amount (`units` × `price`, less `discount`, plus `taxes`) is added to the document total. `title` is a section-header line that shows only its `name` and carries no amount — it does not contribute to the total. Other values are… */
			type?: 'product' | 'service' | 'title' | null;
			description?: string | null;
			/** Identifier of an existing catalog product to link this line to. The id is stored as a reference associating the line with the product (used for stock and reporting). Each line field (`price`, `taxes`, ...) is taken as sent; api2 stores the line values you provide and does not itself read them… */
			product_id?: string | null;
			/** Identifier of the variant of `product_id` to link this line to. Requires `product_id`. Leave unset for a line without variant. */
			variant_id?: string | null;
			/** Identifier of an existing catalog service to link this line to. When provided, the line type is automatically set to `service`. Leave unset for a free-text line that is not a catalog service. */
			service_id?: string | null;
			units?: number | null;
			/** Unit price, as a number or as a decimal string with a dot (12.50). */
			price?: (number | string) | null;
			discount?: number | null;
			/** Tax keys applied to this line. When omitted, the contact default tax applies, or, if the contact has none, the account default tax when the request asks for it, else no tax. */
			taxes?: Array<string> | null;
			tags?: Array<string> | null;
			sku?: string | null;
			account?: string | null;
			project_id?: string | null;
		}>;
		/** Tags to attach */
		tags?: Array<string>;
		/** Identifier of the numbering series to use */
		number_line_id?: string | null;
		/** Global discount percentage */
		discount?: number | null;
		/** Identifier of the design template to apply to the document */
		design_id?: string | null;
	};
	'recurringInvoices.deleteInvoiceRecurring': {
		/** Recurring invoice ID (24-char hex ObjectId) */
		invoiceRecurringId: string;
	};
	'recurringInvoices.getInvoiceRecurring': {
		/** Recurring invoice ID (24-char hex ObjectId) */
		invoiceRecurringId: string;
	};
	'recurringInvoices.getRecurringSchedule': {
		/** Recurring invoice ID (24-char hex ObjectId) */
		invoiceRecurringId: string;
		/** Upper date boundary (YYYY-MM-DD). Defaults to one year from today. */
		until?: string;
	};
	'recurringInvoices.listInvoiceRecurrings': {
		/** Maximum number of recurring invoices to return per page. Defaults to 50, maximum 200. */
		limit?: number;
		/** Pagination cursor returned by the previous response. Omit to start from the first page. */
		cursor?: string;
		contact_id?: string;
	};
	'recurringInvoices.skipRecurringOccurrence': {
		/** Recurring invoice ID (24-char hex ObjectId) */
		invoiceRecurringId: string;
		date: string;
	};
	'recurringInvoices.updateInvoiceRecurring': {
		/** Recurring invoice ID (24-char hex ObjectId) */
		invoiceRecurringId: string;
		/** Identifier of an existing contact */
		contact_id?: string;
		/** Name of the contact */
		contact_name?: string;
		/** Recurrence interval. Accepted values: `daily` (d), `weekly` (w), `biweekly` (bw), `monthly` (m), `bimonthly` (bm), `quarterly` (q), `half-yearly` (ba), `yearly` (a) */
		periodicity?: string;
		/** Whether to automatically convert occurrences into invoices */
		convert_automatically?: boolean;
		/** Number of days after the invoice date that payment is due */
		due_days?: number | null;
		/** Day of the month on which the contact pays */
		contact_payment_day?: number | null;
		/** Date on which the recurrence ends (inclusive). ISO 8601 format (YYYY-MM-DD) */
		end_date?: string | null;
		/** Free-text description */
		description?: string | null;
		/** Start date in ISO 8601 format (YYYY-MM-DD) */
		date?: string;
		/** Internal notes visible only to your team */
		notes?: string | null;
		/** Rich-text content printed on generated invoices */
		body?: string | null;
		/** ISO 639-1 language code */
		language?: string | null;
		/** ISO 4217 currency code */
		currency?: string | null;
		/** Exchange rate when currency differs from account currency */
		currency_change?: number | null;
		/** Line items for the recurring invoice */
		items?: Array<{
			name?: string;
			/** Kind of line. `product` and `service` are billable lines whose amount (`units` × `price`, less `discount`, plus `taxes`) is added to the document total. `title` is a section-header line that shows only its `name` and carries no amount — it does not contribute to the total. Other values are… */
			type?:
				| 'product'
				| 'shipping'
				| 'title'
				| 'rounding'
				| 'refund'
				| 'ecotax'
				| 'wrapping'
				| 'service'
				| null;
			description?: string | null;
			/** Identifier of an existing catalog product to link this line to. The id is stored as a reference associating the line with the product (used for stock and reporting). Each line field (`price`, `taxes`, ...) is taken as sent; api2 stores the line values you provide and does not itself read them… */
			product_id?: string | null;
			/** Identifier of the variant of `product_id` to link this line to. Requires `product_id`. Leave unset for a line without variant. */
			variant_id?: string | null;
			service_id?: string | null;
			units?: number | null;
			/** Unit price, as a number or as a decimal string with a dot (12.50). */
			price?: (number | string) | null;
			discount?: number | null;
			/** Tax keys applied to this line. When omitted, the contact default tax applies, or, if the contact has none, the account default tax when the request asks for it, else no tax. */
			taxes?: Array<string> | null;
			tags?: Array<string> | null;
			sku?: string | null;
			account?: string | null;
			project_id?: string | null;
		}>;
		/** Tags to attach */
		tags?: Array<string>;
		/** Identifier of the numbering series to use */
		number_line_id?: string | null;
		/** Global discount percentage */
		discount?: number | null;
		/** Identifier of the design template to apply to the document */
		design_id?: string | null;
	};
	'remittances.get': {
		/** Remittance ID */
		remittanceId: string;
	};
	'remittances.list': {
		/** Filter by remittance direction. `inbound` returns collection remittances received from customers. `outbound` returns payment remittances issued to suppliers. */
		type?: 'inbound' | 'outbound';
		/** Filter by processing status */
		status?: 'pending' | 'completed' | 'processing';
		/** Inclusive lower bound on the remittance date (ISO 8601 date, e.g. 2026-01-01) */
		start_date?: string;
		/** Inclusive upper bound on the remittance date (ISO 8601 date, e.g. 2026-12-31) */
		end_date?: string;
		/** Filter by treasury bank account identifier */
		bank_id?: string;
		/** Filter by creditor SWIFT/BIC code (8 or 11 alphanumeric characters) */
		creditor_swift?: string;
		/** Filter by creditor IBAN */
		creditor_iban?: string;
		/** Filter by SEPA creditor identifier */
		creditor_id?: string;
		/** Filter by issuer identifier */
		issuer_id?: string;
		/** Opaque cursor for pagination */
		cursor?: string;
		/** Maximum number of remittances to return per page. Defaults to 50, maximum 200. */
		limit?: number;
	};
	'salaryRecords.create': {
		/** The employee this salary record belongs to (must be active in the same account). Accepts the employee name or code — resolved automatically to the internal id. */
		employee_id: string;
		/** Accrual date of the salary record (ISO 8601, YYYY-MM-DD). */
		date: string;
		/** Top-level accounting account where the net payable is posted (result/counterpart account, e.g. "465 Remuneraciones pendientes de pago"). */
		accounting_account_id: string;
		/** When true (the default), the record is saved as a draft and is NOT posted to the ledger. When false, it is finalized immediately. */
		is_draft?: boolean;
		/** On creation this field is ignored and left empty — the system always generates the localized default description. Do not set it. */
		description?: string | null;
		/** Optional list of tags to attach to the record. */
		tags?: Array<string> | null;
		/** Payroll line breakdown: earning and deduction lines. A standard payroll includes all four line types — salary and companytax (positive), tax and retention (negative). */
		lines?: Array<{
			/** Line type. A standard payroll uses salary, tax, companytax and retention; see the enum for all supported values. */
			type:
				| 'salary'
				| 'tax'
				| 'companytax'
				| 'retention'
				| 'extra'
				| 'result'
				| 'advance'
				| 'wage_garnishment'
				| 'pago_delegado_it'
				| 'salary_in_kind'
				| 'salary_in_kind_retention'
				| 'salary_in_kind_income';
			/** Line amount as a decimal string (use negative values for deductions, e.g. "-150.00"). Prefer the string form: it avoids floating-point precision loss. A plain JSON number is also accepted. */
			amount: string | number;
			/** Accounting account for this line. */
			accounting_account_id: string;
			/** Optional tax key applied to this line. */
			tax_key?: string | null;
			/** Line description shown as the concept label. */
			description?: string | null;
		}> | null;
	};
	'salaryRecords.delete': {
		/** Salary record ID (24-character hexadecimal ObjectId) */
		salaryRecordId: string;
	};
	'salaryRecords.get': {
		/** Salary record ID (24-character hexadecimal ObjectId) */
		salaryRecordId: string;
	};
	'salaryRecords.getSalaryRecordFormData': Record<string, never>;
	'salaryRecords.getSalaryRecordPdf': {
		/** Salary record ID (24-character hexadecimal ObjectId) */
		salaryRecordId: string;
	};
	'salaryRecords.list': {
		cursor?: string;
		limit?: number;
		/** Filter by employee. */
		employee_id?: string;
		/** Accrual date lower bound (ISO 8601). */
		start_date?: string;
		/** Accrual date upper bound (ISO 8601). */
		end_date?: string;
	};
	'salaryRecords.update': {
		/** Salary record ID (24-character hexadecimal ObjectId) */
		salaryRecordId: string;
		/** Top-level accounting account where the net payable is posted (result/counterpart account, e.g. "465 Remuneraciones pendientes de pago"). */
		accounting_account_id: string;
		/** When true (the default), the record is saved as a draft and is NOT posted to the ledger. When false, it is finalized immediately. */
		is_draft: boolean;
		/** Free-text description stored on the record. Sending it REPLACES the current one; omitting it CLEARS it — there is no fallback to the record's existing value, so resend the current description if you want it to survive the update. */
		description?: string | null;
		/** Tags attached to the record. Sending a list REPLACES the current one; omitting it CLEARS all tags — there is no fallback to the record's existing value, so resend the current tags if you want them to survive the update. */
		tags?: Array<string> | null;
		/** Payroll line breakdown: earning and deduction lines. A standard payroll includes all four line types — salary and companytax (positive), tax and retention (negative). Sending lines REPLACES the current breakdown; omitting `lines` CLEARS it — there is no fallback to the record's existing lines,… */
		lines?: Array<{
			/** Line type. A standard payroll uses salary, tax, companytax and retention; see the enum for all supported values. */
			type:
				| 'salary'
				| 'tax'
				| 'companytax'
				| 'retention'
				| 'extra'
				| 'result'
				| 'advance'
				| 'wage_garnishment'
				| 'pago_delegado_it'
				| 'salary_in_kind'
				| 'salary_in_kind_retention'
				| 'salary_in_kind_income';
			/** Line amount as a decimal string (use negative values for deductions, e.g. "-150.00"). Prefer the string form: it avoids floating-point precision loss. A plain JSON number is also accepted. */
			amount: string | number;
			/** Accounting account for this line. */
			accounting_account_id: string;
			/** Optional tax key applied to this line. */
			tax_key?: string | null;
			/** Line description shown as the concept label. */
			description?: string | null;
		}> | null;
	};
	'salesChannels.create': {
		/** Display name for the sales channel */
		name: string;
		/** Accounting account number */
		account_num: number;
		/** Hex color code for UI display */
		color?: string | null;
	};
	'salesChannels.delete': {
		/** Sales Channel ID (24-char hex ObjectId) */
		salesChannelId: string;
	};
	'salesChannels.get': {
		/** Sales Channel ID (24-char hex ObjectId) */
		salesChannelId: string;
	};
	'salesChannels.list': Record<string, never>;
	'salesChannels.update': {
		/** Sales Channel ID (24-char hex ObjectId) */
		salesChannelId: string;
		/** Display name for the sales channel */
		name?: string;
		/** Hex color code for UI display */
		color?: string | null;
	};
	'salesOrders.accept': {
		/** Sales Order ID (24-char hex ObjectId) */
		salesOrderId: string;
	};
	'salesOrders.approve': {
		/** Sales Order ID (24-char hex ObjectId) */
		salesOrderId: string;
	};
	'salesOrders.attachSalesOrderFile': {
		/** Sales Order ID (24-char hex ObjectId) */
		salesOrderId: string;
		/** The file to attach */
		file: FileInput;
	};
	'salesOrders.cancel': {
		/** Sales Order ID (24-char hex ObjectId) */
		salesOrderId: string;
	};
	'salesOrders.create': {
		/** Identifier of an existing contact */
		contact_id: string;
		/** Name of the contact */
		contact_name?: string;
		/** Free-text description */
		description?: string | null;
		/** Issue date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2026-01-15T00:00:00+00:00) */
		date?: string;
		/** Expected delivery date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2026-01-15T00:00:00+00:00) */
		due_date?: string | null;
		/** Internal notes visible only to your team */
		notes?: string | null;
		/** When true, a line with no taxes of its own, not linked to a catalog product or service, for a contact without default taxes takes the account's default taxes: its sales taxes on a sales document, its purchases taxes on a purchase document. When false or omitted, such a line is created untaxed. */
		default_taxes?: boolean;
		/** ISO 639-1 language code */
		language?: string | null;
		/** ISO 4217 currency code */
		currency?: string | null;
		/** Exchange rate */
		currency_change?: number | null;
		/** Line items to include */
		items: Array<{
			name?: string;
			/** Kind of line. `product` and `service` are billable lines whose amount (`units` × `price`, less `discount`, plus `taxes`) is added to the document total. `title` is a section-header line that shows only its `name` and carries no amount — it does not contribute to the total. Other values are… */
			type?: 'product' | 'title' | 'service' | null;
			description?: string | null;
			/** Identifier of an existing catalog product to link this line to. The id is stored as a reference associating the line with the product (used for stock and reporting). Each line field (`price`, `taxes`, ...) is taken as sent; api2 stores the line values you provide and does not itself read them… */
			product_id?: string | null;
			/** Identifier of the variant of `product_id` to link this line to. Requires `product_id`. Leave unset for a line without variant. */
			variant_id?: string | null;
			/** Identifier of an existing catalog service to link this line to. When provided, the line type is automatically set to `service`. Leave unset for a free-text line that is not a catalog service. */
			service_id?: string | null;
			units?: number | null;
			/** Unit price, as a number or as a decimal string with a dot (12.50). */
			price?: (number | string) | null;
			discount?: number | null;
			/** Tax keys applied to this line. When omitted, the contact default tax applies, or, if the contact has none, the account default tax when the request asks for it, else no tax. */
			taxes?: Array<string> | null;
			sku?: string | null;
			account?: string | null;
			project_id?: string | null;
			unit_type?: string | null;
			/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base. */
			supplied?: boolean | null;
		}>;
		/** Tags to attach */
		tags?: Array<string>;
		/** Custom field values */
		custom_fields?: Array<{
			/** Custom field identifier */
			field?: string;
			/** Value stored in the custom field */
			value?: string;
		}>;
		/** Custom document number. Use only if you do not want to assign the number via one of the numbering series created in Holded (e.g. to replicate exactly the number from another platform). The value is saved as-is, without correlativity validation. If this field is sent, number_line_id is ignored.… */
		number?: string | null;
		/** Identifier of the numbering series used to automatically assign the next correlative number. This is the recommended option, as it preserves the document order and correlativity. If both fields are sent, number takes priority and number_line_id is ignored. */
		number_line_id?: string | null;
		/** Identifier of the warehouse */
		warehouse_id?: string | null;
		/** Identifier of the sales channel */
		sales_channel_id?: string | null;
		/** Global discount percentage */
		discount?: number | null;
		/** Identifier of the design template to apply to the document */
		design_id?: string | null;
		/** Structured shipping address. Omit to leave unchanged (update) or unset (create). Pass null to clear it. The address fields (name, address_line_1, city, ...) are only used with type=manual; with billing, hidden or contact they are ignored. Use type=contact with contact_address_id to point to an… */
		shipping_address?: {
			/** Address mode: manual (uses the address fields), billing (the billing address of the contact), hidden (no address displayed) or contact (an address saved on the contact, requires contact_address_id) */
			type: 'billing' | 'hidden' | 'manual' | 'contact';
			/** Name of the shipping recipient (the given name when family_name is also sent) */
			name?: string | null;
			/** Family name of the shipping recipient */
			family_name?: string | null;
			/** Company or organization of the shipping recipient */
			organization?: string | null;
			/** Primary address line */
			address_line_1?: string | null;
			/** Secondary address line */
			address_line_2?: string | null;
			/** City or locality */
			city?: string | null;
			/** Postal or ZIP code */
			postal_code?: string | null;
			/** State, province, or region */
			province?: string | null;
			/** Country name */
			country?: string | null;
			/** ISO 3166-1 alpha-2 country code */
			country_code?: string | null;
			/** Contact email for shipping */
			email?: string | null;
			/** Contact phone number for shipping */
			phone?: string | null;
			/** Mobile number for shipping */
			mobile?: string | null;
			/** Identifier of an address saved on the contact (shipping_id in the contact shipping_addresses). Required when type is contact */
			contact_address_id?: string | null;
		} | null;
	};
	'salesOrders.delete': {
		/** Sales Order ID (24-char hex ObjectId) */
		salesOrderId: string;
	};
	'salesOrders.get': {
		/** Sales Order ID (24-char hex ObjectId) */
		salesOrderId: string;
	};
	'salesOrders.getSalesOrderAttachment': {
		/** Sales Order ID (24-char hex ObjectId) */
		salesOrderId: string;
		/** Attachment identifier (filename) */
		attachmentId: string;
	};
	'salesOrders.getSalesOrderPdf': {
		/** Sales Order ID (24-char hex ObjectId) */
		salesOrderId: string;
	};
	'salesOrders.getSalesOrderShippedItems': {
		/** Sales Order ID (24-char hex ObjectId) */
		salesOrderId: string;
	};
	'salesOrders.list': {
		/** Maximum number of sales orders to return per page. Defaults to 50, maximum 200. */
		limit?: number;
		/** Pagination cursor returned by the previous response. Omit to start from the first page. */
		cursor?: string;
		/** Filter by contact identifier */
		contact_id?: string;
		/** Filter by sales order status */
		status?:
			| 'pending'
			| 'completed'
			| 'partial'
			| 'cancelled'
			| 'failed'
			| 'overdue';
		/** Filter by approval status. Use "draft" for unapproved sales orders, "approved" for approved ones. */
		approval_status?: 'draft' | 'approved';
		/** Filter from this date. Accepts ISO 8601 datetime (e.g. 2026-01-01T00:00:00+00:00) or date only (e.g. 2026-01-01) */
		start_date?: string;
		/** Filter up to this date. Accepts ISO 8601 datetime (e.g. 2026-12-31T23:59:59+00:00) or date only (e.g. 2026-12-31). A date without a time (YYYY-MM-DD) includes that whole day; a value with a time is applied exactly as sent. */
		end_date?: string;
		/** Sort field and direction */
		sort?: 'date' | '-date' | 'dueDate' | '-dueDate' | 'total' | '-total';
		/** Internal. `true` answers every amount as stored, in the account base currency, instead of in each document's own currency (aggregates then return ONE bucket under the account currency). Default `false`. */
		convert_to_account_currency?: boolean;
	};
	'salesOrders.listSalesOrderAttachments': {
		/** Sales Order ID (24-char hex ObjectId) */
		salesOrderId: string;
	};
	'salesOrders.send': {
		/** Sales Order ID (24-char hex ObjectId) */
		salesOrderId: string;
		/** List of recipient email addresses. Leave it out to send to the email addresses on the document's contact; an empty list is refused. */
		emails?: Array<string> | null;
		/** Custom email subject line */
		subject?: string | null;
		/** Custom email body message */
		message?: string | null;
		/** Identifier of the email template to use */
		mail_template_id?: string | null;
		/** List of CC email addresses */
		cc?: Array<string> | null;
		/** List of BCC email addresses */
		bcc?: Array<string> | null;
	};
	'salesOrders.setSalesOrderPipeline': {
		/** Sales Order ID (24-char hex ObjectId) */
		salesOrderId: string;
		/** Identifier of the target pipeline stage */
		pipeline_id: string;
	};
	'salesOrders.ship': {
		/** Sales Order ID (24-char hex ObjectId) */
		salesOrderId: string;
	};
	'salesOrders.shipSalesOrderByLines': {
		/** Sales Order ID (24-char hex ObjectId) */
		salesOrderId: string;
		/** Line items to ship */
		lines?: Array<{
			/** Zero-based position of the line item */
			item_line_position?: number;
			/** Number of units to ship */
			units?: number;
		}>;
	};
	'salesOrders.update': {
		/** Sales Order ID (24-char hex ObjectId) */
		salesOrderId: string;
		/** Issue date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2026-01-15T00:00:00+00:00) */
		date?: string;
		/** Payment due date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2026-01-15T00:00:00+00:00) */
		due_date?: string | null;
		/** Line items to include */
		items?: Array<{
			name?: string;
			/** Kind of line. `product` and `service` are billable lines whose amount (`units` × `price`, less `discount`, plus `taxes`) is added to the document total. `title` is a section-header line that shows only its `name` and carries no amount — it does not contribute to the total. Other values are… */
			type?:
				| 'product'
				| 'shipping'
				| 'title'
				| 'rounding'
				| 'refund'
				| 'ecotax'
				| 'wrapping'
				| 'service'
				| null;
			description?: string | null;
			/** Identifier of an existing catalog product to link this line to. The id is stored as a reference associating the line with the product (used for stock and reporting). Each line field (`price`, `taxes`, ...) is taken as sent; api2 stores the line values you provide and does not itself read them… */
			product_id?: string | null;
			/** Identifier of the variant of `product_id` to link this line to. Requires `product_id`. Leave unset for a line without variant. */
			variant_id?: string | null;
			units?: number | null;
			/** Unit price, as a number or as a decimal string with a dot (12.50). */
			price?: (number | string) | null;
			discount?: number | null;
			/** Tax keys applied to this line. When omitted, the contact default tax applies, or, if the contact has none, the account default tax when the request asks for it, else no tax. */
			taxes?: Array<string> | null;
			sku?: string | null;
			account?: string | null;
			project_id?: string | null;
			unit_type?: string | null;
			/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base. */
			supplied?: boolean | null;
		}>;
		/** Identifier of the design template to apply to the document */
		design_id?: string | null;
		/** Structured shipping address. Omit to leave unchanged (update) or unset (create). Pass null to clear it. The address fields (name, address_line_1, city, ...) are only used with type=manual; with billing, hidden or contact they are ignored. Use type=contact with contact_address_id to point to an… */
		shipping_address?: {
			/** Address mode: manual (uses the address fields), billing (the billing address of the contact), hidden (no address displayed) or contact (an address saved on the contact, requires contact_address_id) */
			type: 'billing' | 'hidden' | 'manual' | 'contact';
			/** Name of the shipping recipient (the given name when family_name is also sent) */
			name?: string | null;
			/** Family name of the shipping recipient */
			family_name?: string | null;
			/** Company or organization of the shipping recipient */
			organization?: string | null;
			/** Primary address line */
			address_line_1?: string | null;
			/** Secondary address line */
			address_line_2?: string | null;
			/** City or locality */
			city?: string | null;
			/** Postal or ZIP code */
			postal_code?: string | null;
			/** State, province, or region */
			province?: string | null;
			/** Country name */
			country?: string | null;
			/** ISO 3166-1 alpha-2 country code */
			country_code?: string | null;
			/** Contact email for shipping */
			email?: string | null;
			/** Contact phone number for shipping */
			phone?: string | null;
			/** Mobile number for shipping */
			mobile?: string | null;
			/** Identifier of an address saved on the contact (shipping_id in the contact shipping_addresses). Required when type is contact */
			contact_address_id?: string | null;
		} | null;
	};
	'salesOrders.updateSalesOrderTracking': {
		/** Sales Order ID (24-char hex ObjectId) */
		salesOrderId: string;
		/** Carrier from the supported list; sets the carrier name. Null selects a custom carrier or clears the carrier */
		tracking_key?:
			| 'mrw'
			| 'ups'
			| 'fedex'
			| 'tnt'
			| 'seur'
			| 'nacex'
			| 'correos'
			| 'asm'
			| 'uspostalservice'
			| 'dbschenker'
			| 'royalmail'
			| 'bluedart'
			| 'palletways'
			| 'correosexpress'
			| 'tourline'
			| null;
		/** Name of a custom carrier, only used when tracking_key is null */
		tracking_name?: string | null;
		/** Shipment tracking number */
		tracking_number?: string | null;
		/** Scheduled pickup date in ISO 8601 format */
		pickup_date?: string | null;
		/** Scheduled delivery date in ISO 8601 format */
		delivery_date?: string | null;
		/** Internal notes about the shipment */
		internal_notes?: string | null;
	};
	'salesReceipts.approve': {
		/** Sales Receipt ID (24-char hex ObjectId) */
		salesReceiptId: string;
	};
	'salesReceipts.attachSalesReceiptFile': {
		/** Sales Receipt ID (24-char hex ObjectId) */
		salesReceiptId: string;
		/** The file to attach */
		file: FileInput;
	};
	'salesReceipts.create': {
		/** Identifier of an existing contact. Optional — when omitted the receipt is created without a linked contact */
		contact_id?: string | null;
		/** Name of the contact */
		contact_name?: string;
		/** Free-text description */
		description?: string | null;
		/** Issue date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2026-01-15T00:00:00+00:00) */
		date?: string;
		/** Expected delivery date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2026-01-15T00:00:00+00:00) */
		due_date?: string | null;
		/** Internal notes visible only to your team */
		notes?: string | null;
		/** When true, a line with no taxes of its own, not linked to a catalog product or service, for a contact without default taxes takes the account's default taxes: its sales taxes on a sales document, its purchases taxes on a purchase document. When false or omitted, such a line is created untaxed. */
		default_taxes?: boolean;
		/** Body text of the sales receipt */
		body?: string | null;
		/** ISO 639-1 language code */
		language?: string | null;
		/** ISO 4217 currency code */
		currency?: string | null;
		/** Exchange rate */
		currency_change?: number | null;
		/** Line items to include */
		items: Array<{
			name?: string;
			/** Kind of line. `product` and `service` are billable lines whose amount (`units` × `price`, less `discount`, plus `taxes`) is added to the document total. `title` is a section-header line that shows only its `name` and carries no amount — it does not contribute to the total. Other values are… */
			type?: 'product' | 'title' | 'service' | null;
			description?: string | null;
			/** Identifier of an existing catalog product to link this line to. The id is stored as a reference associating the line with the product (used for stock and reporting). Each line field (`price`, `taxes`, ...) is taken as sent; api2 stores the line values you provide and does not itself read them… */
			product_id?: string | null;
			/** Identifier of the variant of `product_id` to link this line to. Requires `product_id`. Leave unset for a line without variant. */
			variant_id?: string | null;
			/** Identifier of an existing catalog service to link this line to. When provided, the line type is automatically set to `service`. Leave unset for a free-text line that is not a catalog service. */
			service_id?: string | null;
			units?: number | null;
			/** Unit price, as a number or as a decimal string with a dot (12.50). */
			price?: (number | string) | null;
			discount?: number | null;
			/** Tax keys applied to this line. When omitted, the contact default tax applies, or, if the contact has none, the account default tax when the request asks for it, else no tax. */
			taxes?: Array<string> | null;
			sku?: string | null;
			account?: string | null;
			project_id?: string | null;
			unit_type?: string | null;
			/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base. */
			supplied?: boolean | null;
		}>;
		/** Tags to attach */
		tags?: Array<string>;
		/** Custom field values */
		custom_fields?: Array<{
			/** Custom field identifier */
			field?: string;
			/** Value stored in the custom field */
			value?: string;
		}>;
		/** Custom document number. Use only if you do not want to assign the number via one of the numbering series created in Holded (e.g. to replicate exactly the number from another platform). The value is saved as-is, without correlativity validation. If this field is sent, number_line_id is ignored.… */
		number?: string | null;
		/** Identifier of the numbering series used to automatically assign the next correlative number. This is the recommended option, as it preserves the document order and correlativity. If both fields are sent, number takes priority and number_line_id is ignored. */
		number_line_id?: string | null;
		/** Identifier of the warehouse */
		warehouse_id?: string | null;
		/** Identifier of the sales channel */
		sales_channel_id?: string | null;
		/** Global discount percentage */
		discount?: number | null;
		/** Identifier of the default payment method */
		payment_method_id?: string | null;
		/** Direct debit provider used to collect the document. Requires `contact_id` and a `payment_method_id` matching the provider connection, and the contact must have an active mandate. The payment is requested when the document is approved; on accounts without sales draft mode, saving approves the… */
		direct_debit_provider?: 'gocardless' | null;
		/** Identifier of the design template to apply to the document */
		design_id?: string | null;
		/** Structured shipping address. Omit to leave unchanged (update) or unset (create). Pass null to clear it. The address fields (name, address_line_1, city, ...) are only used with type=manual; with billing, hidden or contact they are ignored. Use type=contact with contact_address_id to point to an… */
		shipping_address?: {
			/** Address mode: manual (uses the address fields), billing (the billing address of the contact), hidden (no address displayed) or contact (an address saved on the contact, requires contact_address_id) */
			type: 'billing' | 'hidden' | 'manual' | 'contact';
			/** Name of the shipping recipient (the given name when family_name is also sent) */
			name?: string | null;
			/** Family name of the shipping recipient */
			family_name?: string | null;
			/** Company or organization of the shipping recipient */
			organization?: string | null;
			/** Primary address line */
			address_line_1?: string | null;
			/** Secondary address line */
			address_line_2?: string | null;
			/** City or locality */
			city?: string | null;
			/** Postal or ZIP code */
			postal_code?: string | null;
			/** State, province, or region */
			province?: string | null;
			/** Country name */
			country?: string | null;
			/** ISO 3166-1 alpha-2 country code */
			country_code?: string | null;
			/** Contact email for shipping */
			email?: string | null;
			/** Contact phone number for shipping */
			phone?: string | null;
			/** Mobile number for shipping */
			mobile?: string | null;
			/** Identifier of an address saved on the contact (shipping_id in the contact shipping_addresses). Required when type is contact */
			contact_address_id?: string | null;
		} | null;
	};
	'salesReceipts.createSalesReceiptPayment': {
		/** Sales Receipt ID (24-char hex ObjectId) */
		salesReceiptId: string;
		/** Payment amount, with a dot as decimal separator, in the currency given in `currency` (the account base currency if omitted). If omitted, the document total is recorded. */
		amount?: string | null;
		/** ISO 4217 code of the currency `amount` is in: the document's own currency (the one the API returns its amounts in), converted with the document's `currency_change`, or the account base currency, recorded as is. Any other currency is rejected. If omitted, `amount` is in the account base currency.… */
		currency?: string | null;
		/** Payment date in ISO 8601 format */
		date?: string;
		/** Identifier of the treasury account. If omitted, the account default treasury is used. */
		treasury_id?: string | null;
		/** Free-text description of the payment */
		description?: string | null;
	};
	'salesReceipts.delete': {
		/** Sales Receipt ID (24-char hex ObjectId) */
		salesReceiptId: string;
	};
	'salesReceipts.get': {
		/** Sales Receipt ID (24-char hex ObjectId) */
		salesReceiptId: string;
	};
	'salesReceipts.getSalesReceiptAttachment': {
		/** Sales Receipt ID (24-char hex ObjectId) */
		salesReceiptId: string;
		/** Attachment identifier (filename) */
		attachmentId: string;
	};
	'salesReceipts.getSalesReceiptPdf': {
		/** Sales Receipt ID (24-char hex ObjectId) */
		salesReceiptId: string;
	};
	'salesReceipts.list': {
		/** Maximum number of sales receipts to return per page. Defaults to 50, maximum 200. */
		limit?: number;
		/** Pagination cursor returned by the previous response. Omit to start from the first page. */
		cursor?: string;
		/** Filter by contact identifier */
		contact_id?: string;
		/** Filter by sales receipt status. "pending" matches sales receipts with no payment recorded and "partial" those paid in part; both still owe a balance. "outstanding" returns the two together, and "overdue" narrows that set to a due date already past. */
		status?:
			| 'pending'
			| 'completed'
			| 'partial'
			| 'cancelled'
			| 'failed'
			| 'overdue'
			| 'outstanding';
		/** Filter from this date. Accepts ISO 8601 datetime (e.g. 2026-01-01T00:00:00+00:00) or date only (e.g. 2026-01-01) */
		start_date?: string;
		/** Filter up to this date. Accepts ISO 8601 datetime (e.g. 2026-12-31T23:59:59+00:00) or date only (e.g. 2026-12-31). A date without a time (YYYY-MM-DD) includes that whole day; a value with a time is applied exactly as sent. */
		end_date?: string;
		/** Sort field and direction */
		sort?: 'date' | '-date' | 'dueDate' | '-dueDate' | 'total' | '-total';
		/** Filter by approval status. Use "draft" for unapproved sales receipts, "approved" for approved ones. */
		approval_status?: 'draft' | 'approved';
		/** Internal. `true` answers every amount as stored, in the account base currency, instead of in each document's own currency (aggregates then return ONE bucket under the account currency). Default `false`. */
		convert_to_account_currency?: boolean;
	};
	'salesReceipts.listSalesReceiptAttachments': {
		/** Sales Receipt ID (24-char hex ObjectId) */
		salesReceiptId: string;
	};
	'salesReceipts.send': {
		/** Sales Receipt ID (24-char hex ObjectId) */
		salesReceiptId: string;
		/** List of recipient email addresses. Leave it out to send to the email addresses on the document's contact; an empty list is refused. */
		emails?: Array<string> | null;
		/** Custom email subject line */
		subject?: string | null;
		/** Custom email body message */
		message?: string | null;
		/** Identifier of the email template to use */
		mail_template_id?: string | null;
		/** List of CC email addresses */
		cc?: Array<string> | null;
		/** List of BCC email addresses */
		bcc?: Array<string> | null;
	};
	'salesReceipts.setSalesReceiptPipeline': {
		/** Sales Receipt ID (24-char hex ObjectId) */
		salesReceiptId: string;
		/** Identifier of the target pipeline stage */
		pipeline_id: string;
	};
	'salesReceipts.update': {
		/** Sales Receipt ID (24-char hex ObjectId) */
		salesReceiptId: string;
		/** Issue date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2026-01-15T00:00:00+00:00) */
		date?: string;
		/** Payment due date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2026-01-15T00:00:00+00:00) */
		due_date?: string | null;
		/** Line items to include */
		items?: Array<{
			name?: string;
			/** Kind of line. `product` and `service` are billable lines whose amount (`units` × `price`, less `discount`, plus `taxes`) is added to the document total. `title` is a section-header line that shows only its `name` and carries no amount — it does not contribute to the total. Other values are… */
			type?:
				| 'product'
				| 'shipping'
				| 'title'
				| 'rounding'
				| 'refund'
				| 'ecotax'
				| 'wrapping'
				| 'service'
				| null;
			description?: string | null;
			/** Identifier of an existing catalog product to link this line to. The id is stored as a reference associating the line with the product (used for stock and reporting). Each line field (`price`, `taxes`, ...) is taken as sent; api2 stores the line values you provide and does not itself read them… */
			product_id?: string | null;
			/** Identifier of the variant of `product_id` to link this line to. Requires `product_id`. Leave unset for a line without variant. */
			variant_id?: string | null;
			units?: number | null;
			/** Unit price, as a number or as a decimal string with a dot (12.50). */
			price?: (number | string) | null;
			discount?: number | null;
			/** Tax keys applied to this line. When omitted, the contact default tax applies, or, if the contact has none, the account default tax when the request asks for it, else no tax. */
			taxes?: Array<string> | null;
			sku?: string | null;
			account?: string | null;
			project_id?: string | null;
			unit_type?: string | null;
			/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base. */
			supplied?: boolean | null;
		}>;
		/** Identifier of the design template to apply to the document */
		design_id?: string | null;
		/** Structured shipping address. Omit to leave unchanged (update) or unset (create). Pass null to clear it. The address fields (name, address_line_1, city, ...) are only used with type=manual; with billing, hidden or contact they are ignored. Use type=contact with contact_address_id to point to an… */
		shipping_address?: {
			/** Address mode: manual (uses the address fields), billing (the billing address of the contact), hidden (no address displayed) or contact (an address saved on the contact, requires contact_address_id) */
			type: 'billing' | 'hidden' | 'manual' | 'contact';
			/** Name of the shipping recipient (the given name when family_name is also sent) */
			name?: string | null;
			/** Family name of the shipping recipient */
			family_name?: string | null;
			/** Company or organization of the shipping recipient */
			organization?: string | null;
			/** Primary address line */
			address_line_1?: string | null;
			/** Secondary address line */
			address_line_2?: string | null;
			/** City or locality */
			city?: string | null;
			/** Postal or ZIP code */
			postal_code?: string | null;
			/** State, province, or region */
			province?: string | null;
			/** Country name */
			country?: string | null;
			/** ISO 3166-1 alpha-2 country code */
			country_code?: string | null;
			/** Contact email for shipping */
			email?: string | null;
			/** Contact phone number for shipping */
			phone?: string | null;
			/** Mobile number for shipping */
			mobile?: string | null;
			/** Identifier of an address saved on the contact (shipping_id in the contact shipping_addresses). Required when type is contact */
			contact_address_id?: string | null;
		} | null;
	};
	'services.create': {
		/** Service name */
		name: string;
		/** Service description */
		description?: string | null;
		/** Unit sale price */
		price?: number;
		/** Unit cost price */
		cost?: number | null;
		/** Tax percentage */
		tax?: number | null;
		/** List of tax identifiers to apply */
		taxes?: Array<string> | null;
		/** List of tag names */
		tags?: Array<string> | null;
		/** Id of an active sales accounting account of this account, as GET /api/v2/sales-channels lists them. Its account number, sent as a string, is also accepted and stored as the id. An invalid value returns 400; an unknown, archived or non-sales account returns 422. */
		sales_channel_id?: string | null;
		/** Internal reference code */
		code?: string | null;
		/** Display color */
		color?: string | null;
		/** Duration in minutes */
		duration?: number | null;
	};
	'services.delete': {
		/** Service ID (24-char hex ObjectId) */
		serviceId: string;
	};
	'services.get': {
		/** Service ID (24-char hex ObjectId) */
		serviceId: string;
	};
	'services.list': {
		/** Maximum number of services to return per page. Defaults to 50, maximum 200. */
		limit?: number;
		/** Pagination cursor returned by the previous response. Omit to start from the first page. */
		cursor?: string;
		/** Whether to include archived services in the results */
		include_archived?: boolean;
	};
	'services.update': {
		/** Service ID (24-char hex ObjectId) */
		serviceId: string;
		name?: string;
		description?: string | null;
		price?: number;
		cost?: number | null;
		tax?: number | null;
		/** Array of tax keys to apply. Retrieve valid keys from GET /api/v2/taxes before setting this field. */
		taxes?: Array<string> | null;
		tags?: Array<string> | null;
		/** Id of an active sales accounting account of this account, as GET /api/v2/sales-channels lists them. Its account number, sent as a string, is also accepted and stored as the id. An invalid value returns 400; an unknown, archived or non-sales account returns 422. */
		sales_channel_id?: string | null;
		code?: string | null;
		color?: string | null;
		duration?: number | null;
	};
	'shiftAssignments.batchDeleteAssignments': {
		/** Shift calendar every assignment belongs to. */
		calendar_id: string;
		/** Assignments to delete, up to 100 items. */
		assignment_ids?: Array<string>;
	};
	'shiftAssignments.createAssignment': {
		/** Shift calendar the assignments belong to. */
		calendar_id: string;
		/** Shift template to assign. */
		shift_id: string;
		/** Employees to assign. Each one gets an assignment for every date of the range; employees multiplied by dates cannot exceed 2000. */
		employee_ids: Array<string>;
		/** First date of the assignment range. */
		start_date: string;
		/** Last date of the assignment range, not earlier than start_date. Defaults to start_date when omitted. */
		end_date?: string | null;
		/** How often the series repeats. "weekly" repeats on the given work_days; "daily" repeats every day; "monthly" repeats on the same day of month as start_date, clamped to the last day in shorter months. Defaults to "weekly" when omitted. */
		frequency?: 'daily' | 'weekly' | 'monthly' | null;
		/** Days of the week to create assignments for. Only allowed when frequency is "weekly"; every day is used when omitted. */
		work_days?: Array<'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun'>;
		/** Optional note (max 1000 characters). */
		note?: string | null;
		/** Start time in HH:MM format, sent together with end_time. Defaults to the shift start time when omitted. */
		start_time?: string | null;
		/** End time in HH:MM format, sent together with start_time. Defaults to the shift end time when omitted. */
		end_time?: string | null;
		/** Whether the assignments have a flexible schedule. Defaults to the shift setting when omitted. */
		flexible_schedule?: boolean | null;
		/** Manual override of the total duration in minutes for a flexible schedule; must be positive. Ignored for non-flexible schedules. */
		duration_minutes?: number | null;
		/** Employee/date pairs to leave out of the range. A pair covered by a series is kept as a cancelled occurrence, so a later edit of that series never recreates it. */
		exclusions?: Array<{
			employee_id: string;
			date: string;
		}>;
	};
	'shiftAssignments.deleteAssignment': {
		/** Shift calendar ID (24-character hexadecimal ObjectId) */
		calendarId: string;
		/** Shift assignment ID (24-character hexadecimal ObjectId) */
		assignmentId: string;
	};
	'shiftAssignments.getAssignment': {
		/** Shift calendar ID (24-character hexadecimal ObjectId) */
		calendarId: string;
		/** Shift assignment ID (24-character hexadecimal ObjectId) */
		assignmentId: string;
	};
	'shiftAssignments.listAssignments': {
		cursor?: string;
		limit?: number;
		/** Filter by employee. */
		employee_id?: string;
		/** Inclusive lower bound of the assignment date (ISO 8601). The instant is converted to the account time zone and only its calendar day is used. */
		start_date?: string;
		/** Inclusive upper bound of the assignment date (ISO 8601), not before start_date. The instant is converted to the account time zone and only its calendar day is used. */
		end_date?: string;
	};
	'shiftAssignments.updateAssignment': {
		/** Shift calendar ID (24-character hexadecimal ObjectId) */
		calendarId: string;
		/** Shift assignment ID (24-character hexadecimal ObjectId) */
		assignmentId: string;
		/** Shift template the assignment is linked to. */
		shift_id: string;
		/** Employee to assign. Must exist in the account. */
		employee_id: string;
		/** Date the assignment applies to. */
		date: string;
		/** Name shown for this assignment. */
		name: string;
		/** Hex color code shown for this assignment. */
		color: string;
		/** Whether the assignment has a flexible schedule (no fixed start/end times). Defaults to false. */
		flexible_schedule?: boolean;
		/** Start time (HH:MM). Required unless flexible_schedule is true. */
		start_time?: string | null;
		/** End time (HH:MM). Required unless flexible_schedule is true. A value earlier than start_time is a valid overnight shift. */
		end_time?: string | null;
		/** Total duration in minutes for a flexible schedule; must be positive. */
		duration_minutes?: number | null;
		/** Optional note (max 500 characters). */
		note?: string | null;
		/** Optional location (max 255 characters). */
		location?: string | null;
		/** Breaks of a fixed schedule. Each break defines either "duration_minutes" or a "start_time"/"end_time" range, never both. Must be empty for flexible schedules. */
		breaks?: Array<{
			duration_minutes?: number | null;
			start_time?: string | null;
			end_time?: string | null;
		}> | null;
	};
	'shiftCalendars.create': {
		/** Calendar name. */
		name: string;
		/** Workplace this calendar belongs to. Optional — a calendar can exist without a workplace. */
		workplace_id?: string | null;
		/** Employees to assign to this calendar (must exist in the same account). Optional — a calendar can be created without any member. */
		employee_ids?: Array<string>;
		/** Optional calendar image as a base64 data URI (e.g. "data:image/png;base64,..."), JPEG/PNG/WEBP/GIF, max 5 MB. */
		image?: string | null;
	};
	'shiftCalendars.delete': {
		/** Shift calendar ID (24-character hexadecimal ObjectId) */
		calendarId: string;
	};
	'shiftCalendars.get': {
		/** Shift calendar ID (24-character hexadecimal ObjectId) */
		calendarId: string;
	};
	'shiftCalendars.list': Record<string, never>;
	'shiftCalendars.publish': {
		/** Shift calendar ID (24-character hexadecimal ObjectId) */
		calendarId: string;
	};
	'shiftCalendars.update': {
		/** Shift calendar ID (24-character hexadecimal ObjectId) */
		calendarId: string;
		/** Calendar name. */
		name: string;
		/** Workplace this calendar belongs to. Omit or set to null to leave the calendar without a workplace. */
		workplace_id?: string | null;
		/** Complete list of employees assigned to this calendar (must exist in the same account). This replaces the previous list — any employee missing from it is unassigned. */
		employee_ids?: Array<string>;
		/** New calendar image as a base64 data URI (e.g. "data:image/png;base64,..."), JPEG/PNG/WEBP/GIF, max 5 MB. Replaces the current image when provided. */
		image?: string | null;
		/** Set to true to remove the current image. Ignored when "image" is provided. */
		remove_image?: boolean;
	};
	'shiftRecurrencies.deleteRecurrency': {
		/** Shift recurrency ID (24-character hexadecimal ObjectId) */
		recurrencyId: string;
		/** Cut-off date (Y-m-d), included. Omit it to delete the whole series. */
		from_date?: string;
	};
	'shiftRecurrencies.getRecurrency': {
		/** Shift recurrency ID (24-character hexadecimal ObjectId) */
		recurrencyId: string;
	};
	'shiftRecurrencies.updateRecurrency': {
		/** Shift recurrency ID (24-character hexadecimal ObjectId) */
		recurrencyId: string;
		/** What part of the series the edit applies to: "series" edits every occurrence and never partitions the series; "this_and_following" edits from start_date onward and, for a relevant change (schedule, frequency, work days, date range), partitions the series at that date. */
		scope: 'series' | 'this_and_following';
		/** Shift identifier of the shift type/template to apply to this recurrency */
		shift_id: string;
		/** Recurrency name */
		name: string;
		/** Hex color code */
		color: string;
		/** Start date of the recurrency range (ISO 8601) */
		start_date: string;
		/** End date of the recurrency range (ISO 8601) */
		end_date: string;
		/** Whether each occurrence has a flexible schedule (no fixed start/end times). Defaults to false. */
		flexible_schedule?: boolean;
		/** Start time in HH:MM format. Required unless flexible_schedule is true. */
		start_time?: string | null;
		/** End time in HH:MM format. Required unless flexible_schedule is true. A value earlier than start_time is a valid overnight shift. */
		end_time?: string | null;
		/** Manual override of the total duration in minutes for a flexible schedule; must be positive. Ignored for non-flexible schedules. */
		duration_minutes?: number | null;
		/** Optional note (max 1000 characters) */
		note?: string | null;
		/** How often the series repeats. "weekly" repeats on the given work_days; "daily" repeats every day; "monthly" repeats on the same day of month as start_date, clamped to the last day in shorter months. work_days is ignored unless frequency is "weekly". Defaults to "weekly" when omitted. */
		frequency?: 'daily' | 'weekly' | 'monthly' | null;
		/** Days of the week this recurrency applies to. Only allowed when frequency is "weekly". */
		work_days?: Array<'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun'>;
		/** Complete list of employees assigned to this recurrency. This replaces the previous list. */
		employee_ids: Array<string>;
		/** Employee/date pairs to cancel instead of assign, so neither this edit nor a later one recreates them. */
		exclusions?: Array<{
			employee_id: string;
			date: string;
		}>;
		/** Breaks of the shift. Each break is defined either by a duration in minutes or by a time range (start_time + end_time), never both. Must be empty for flexible schedules. */
		breaks?: Array<{
			duration_minutes?: number | null;
			start_time?: string | null;
			end_time?: string | null;
		}>;
	};
	'shifts.create': {
		/** Shift name. */
		name: string;
		/** Hex color code used to display the shift. */
		color: string;
		/** Whether the shift has a flexible schedule (no fixed start/end times). When true, start_time/end_time must be omitted and duration_minutes is required instead; breaks are not allowed. */
		flexible_schedule?: boolean;
		/** Shift start time (HH:MM). Required unless flexible_schedule is true. */
		start_time?: string | null;
		/** Shift end time (HH:MM). Required unless flexible_schedule is true. A value earlier than start_time is a valid overnight shift. */
		end_time?: string | null;
		/** Total shift duration in minutes. Required for flexible shifts; ignored for fixed shifts, whose duration is computed from start_time/end_time. */
		duration_minutes?: number | null;
		/** Breaks of a fixed shift. Each break must define either "duration_minutes" or a "start_time"/"end_time" range, and the total must fit within the shift duration. Must be empty for flexible shifts. */
		breaks?: Array<{
			duration_minutes?: number | null;
			start_time?: string | null;
			end_time?: string | null;
		}> | null;
	};
	'shifts.delete': {
		/** Shift ID (24-character hexadecimal ObjectId) */
		shiftId: string;
	};
	'shifts.get': {
		/** Shift ID (24-character hexadecimal ObjectId) */
		shiftId: string;
	};
	'shifts.list': {
		/** Opaque cursor for pagination. Pass the value returned in the previous response to fetch the next page. */
		cursor?: string;
		/** Maximum number of shifts to return per page. Defaults to 50, maximum 200. */
		limit?: number;
	};
	'shifts.update': {
		/** Shift ID (24-character hexadecimal ObjectId) */
		shiftId: string;
		/** Shift name. */
		name: string;
		/** Hex color code used to display the shift. */
		color: string;
		/** Whether the shift has a flexible schedule (no fixed start/end times). When true, start_time/end_time must be omitted and duration_minutes is required instead; breaks are not allowed. */
		flexible_schedule?: boolean;
		/** Shift start time (HH:MM). Required unless flexible_schedule is true. */
		start_time?: string | null;
		/** Shift end time (HH:MM). Required unless flexible_schedule is true. A value earlier than start_time is a valid overnight shift. */
		end_time?: string | null;
		/** Total shift duration in minutes. Required for flexible shifts; ignored for fixed shifts, whose duration is computed from start_time/end_time. */
		duration_minutes?: number | null;
		/** Breaks of a fixed shift. Each break must define either "duration_minutes" or a "start_time"/"end_time" range, and the total must fit within the shift duration. Must be empty for flexible shifts. */
		breaks?: Array<{
			duration_minutes?: number | null;
			start_time?: string | null;
			end_time?: string | null;
		}> | null;
	};
	'tags.create': {
		name: string;
		/** Hex color of the tag, 7 characters long (for example #2A92ED). Only stored in accounts with the tags catalog, and only when the tag is new or was deleted: an existing tag keeps its appearance. */
		color?: string | null;
		/** FontAwesome icon key of the tag, one of: fa-tag, fa-star, fa-heart, fa-flag, fa-bookmark, fa-bell, fa-user, fa-users, fa-briefcase, fa-shopping-cart, fa-truck, fa-handshake, fa-chart-line, fa-lightbulb, fa-comments, fa-envelope, fa-globe, fa-folder, fa-cog, fa-flask, fa-bullseye,… */
		icon?: string | null;
	};
	'tags.delete': {
		/** Tag name (URL-encoded) */
		tag: string;
	};
	'tags.list': Record<string, never>;
	'tasks.create': {
		/** Project ID */
		project_id: string;
		/** Task name */
		name: string;
		/** Task description */
		description?: string | null;
		/** Due date in ISO 8601 */
		due_date?: string | null;
		/** Task priority */
		priority?: number | null;
		/** Task status */
		status?: string | null;
		/** Assigned user IDs */
		assigned_to?: Array<string> | null;
	};
	'tasks.delete': {
		/** Task ID */
		taskId: string;
	};
	'tasks.get': {
		/** Task ID */
		taskId: string;
	};
	'tasks.list': {
		/** Pagination cursor returned by the previous response. Omit to start from the first page. */
		cursor?: string;
		/** Maximum number of items to return */
		limit?: number;
		/** `open`: tasks not in a done status and not archived. `done`: tasks in a done status, archived ones included. Omit to list every task, archived ones included. */
		status?: 'open' | 'done';
		/** Only the tasks of this project. A project the caller cannot see lists nothing. */
		project_id?: string;
		/** Search on the task name: every word (up to eight) must appear, case and accents aside. Filters server-side across every page. */
		text?: string;
	};
	'tasks.update': {
		/** Task ID */
		taskId: string;
		/** Project ID */
		project_id?: string;
		/** Task name */
		name?: string;
		/** Task description */
		description?: string | null;
		/** Due date in ISO 8601 */
		due_date?: string | null;
		/** Task priority */
		priority?: number | null;
		/** Task status */
		status?: string | null;
		/** Assigned user IDs */
		assigned_to?: Array<string> | null;
	};
	'taxes.getTaxPerCountrySortedKeys': {
		/** ISO 3166-1 alpha-2 country code (e.g. ES, FR, DE) */
		country: string;
		/** Ecommerce section (all|shopify|prestashop|woocommerce|amazon|wix|stripe). Defaults to "all" when omitted. */
		section?: string;
	};
	'taxes.listTaxes': Record<string, never>;
	'timeOff.approve': {
		/** Employee ID (24-character hexadecimal ObjectId) */
		employeeId: string;
		/** Time off request ID (24-character hexadecimal ObjectId) */
		timeOffId: string;
	};
	'timeOff.create': {
		/** Employee ID (24-character hexadecimal ObjectId) */
		employeeId: string;
		/** Time off type identifier (e.g. holiday, sick leave, vacation, parental leave) */
		time_off_type_id: string;
		/** Start date (YYYY-MM-DD) */
		start_date: string;
		/** End date (YYYY-MM-DD). Equal to start_date for single-day requests. */
		end_date: string;
		/** Half-day granularity: morning, afternoon, full_day */
		start_period?: 'morning' | 'afternoon' | 'full_day' | 'hourly' | null;
		/** Optional note or reason */
		reason?: string | null;
		/** Start time for HOURS-granularity types (HH:MM) */
		start_hour?: string | null;
		/** Duration in hours. Multiple of 0.5. */
		num_hours?: number | null;
	};
	'timeOff.get': {
		/** Employee ID (24-character hexadecimal ObjectId) */
		employeeId: string;
		/** Time off request ID (24-character hexadecimal ObjectId) */
		timeOffId: string;
	};
	'timeOff.listAllTimeOffs': {
		cursor?: string;
		limit?: number;
		/** Start date lower bound (YYYY-MM-DD) */
		start_date_from: string;
		/** Start date upper bound (YYYY-MM-DD) */
		start_date_to: string;
		/** Filter by status */
		status?: 'pending' | 'accepted' | 'rejected' | 'cancelled';
		/** Filter by absence / time off type (e.g. holiday, sick leave, vacation) */
		time_off_type_id?: string;
		/** Filter by team */
		team_id?: string;
	};
	'timeOff.listEmployeeTimeOffs': {
		/** Employee ID (24-character hexadecimal ObjectId) */
		employeeId: string;
		cursor?: string;
		limit?: number;
		/** Start date lower bound (YYYY-MM-DD) */
		start_date_from: string;
		/** Start date upper bound (YYYY-MM-DD) */
		start_date_to: string;
		/** Filter by status */
		status?: 'pending' | 'accepted' | 'rejected' | 'cancelled';
		/** Filter by absence / time off type (e.g. holiday, sick leave, vacation) */
		time_off_type_id?: string;
	};
	'timeOff.reject': {
		/** Employee ID (24-character hexadecimal ObjectId) */
		employeeId: string;
		/** Time off request ID (24-character hexadecimal ObjectId) */
		timeOffId: string;
		/** Optional reason for rejecting the request. A blank reason is treated as no reason */
		reason?: string;
	};
	'timeOff.update': {
		/** Employee ID (24-character hexadecimal ObjectId) */
		employeeId: string;
		/** Time off request ID (24-character hexadecimal ObjectId) */
		timeOffId: string;
		/** New end date (YYYY-MM-DD) */
		end_date: string;
	};
	'warehouses.create': {
		name: string;
		email?: string | null;
		phone?: string | null;
		mobile?: string | null;
		default?: boolean;
		address?: {
			address?: string | null;
			city?: string | null;
			province?: string | null;
			postal_code?: string | null;
			country?: string | null;
			country_code?: string | null;
		} | null;
	};
	'warehouses.delete': {
		/** Warehouse ID (24-char hex ObjectId) */
		warehouseId: string;
	};
	'warehouses.get': {
		/** Warehouse ID (24-char hex ObjectId) */
		warehouseId: string;
	};
	'warehouses.getWarehouseStock': {
		/** Warehouse ID (24-char hex ObjectId) */
		warehouseId: string;
	};
	'warehouses.list': Record<string, never>;
	'warehouses.update': {
		/** Warehouse ID (24-char hex ObjectId) */
		warehouseId: string;
		name?: string;
		email?: string | null;
		phone?: string | null;
		mobile?: string | null;
		default?: boolean;
		address?: {
			address?: string | null;
			city?: string | null;
			province?: string | null;
			postal_code?: string | null;
			country?: string | null;
			country_code?: string | null;
		} | null;
	};
	'waybills.approve': {
		/** Waybill ID (24-char hex ObjectId) */
		waybillId: string;
	};
	'waybills.attachWaybillFile': {
		/** Waybill ID (24-char hex ObjectId) */
		waybillId: string;
		/** File to attach */
		file: FileInput;
	};
	'waybills.create': {
		/** Identifier of an existing contact */
		contact_id: string;
		/** Name of the contact */
		contact_name?: string;
		/** Free-text description */
		description?: string | null;
		/** Issue date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2026-01-15T00:00:00+00:00) */
		date?: string;
		/** Due date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2026-01-15T00:00:00+00:00) */
		due_date?: string | null;
		/** Internal notes visible only to your team */
		notes?: string | null;
		/** When true, a line with no taxes of its own, not linked to a catalog product or service, for a contact without default taxes takes the account's default taxes: its sales taxes on a sales document, its purchases taxes on a purchase document. When false or omitted, such a line is created untaxed. */
		default_taxes?: boolean;
		/** ISO 639-1 language code */
		language?: string | null;
		/** ISO 4217 currency code */
		currency?: string | null;
		/** Exchange rate */
		currency_change?: number | null;
		/** Line items to include */
		items: Array<{
			name?: string;
			/** Kind of line. `product` and `service` are billable lines whose amount (`units` × `price`, less `discount`, plus `taxes`) is added to the document total. `title` is a section-header line that shows only its `name` and carries no amount — it does not contribute to the total. Other values are… */
			type?: 'product' | 'title' | 'service' | null;
			description?: string | null;
			/** Identifier of an existing catalog product to link this line to. The id is stored as a reference associating the line with the product (used for stock and reporting). Each line field (`price`, `taxes`, ...) is taken as sent; api2 stores the line values you provide and does not itself read them… */
			product_id?: string | null;
			/** Identifier of the variant of `product_id` to link this line to. Requires `product_id`. Leave unset for a line without variant. */
			variant_id?: string | null;
			/** Identifier of an existing catalog service to link this line to. When provided, the line type is automatically set to `service`. Leave unset for a free-text line that is not a catalog service. */
			service_id?: string | null;
			units?: number | null;
			/** Unit price, as a number or as a decimal string with a dot (12.50). */
			price?: (number | string) | null;
			discount?: number | null;
			/** Tax keys applied to this line. When omitted, the contact default tax applies, or, if the contact has none, the account default tax when the request asks for it, else no tax. */
			taxes?: Array<string> | null;
			sku?: string | null;
			account?: string | null;
			project_id?: string | null;
			unit_type?: string | null;
			/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base. */
			supplied?: boolean | null;
		}>;
		/** Tags to attach */
		tags?: Array<string>;
		/** Custom field values */
		custom_fields?: Array<{
			/** Custom field identifier */
			field?: string;
			/** Value stored in the custom field */
			value?: string;
		}>;
		/** Custom document number. Use only if you do not want to assign the number via one of the numbering series created in Holded (e.g. to replicate exactly the number from another platform). The value is saved as-is, without correlativity validation. If this field is sent, number_line_id is ignored.… */
		number?: string | null;
		/** Identifier of the numbering series used to automatically assign the next correlative number. This is the recommended option, as it preserves the document order and correlativity. If both fields are sent, number takes priority and number_line_id is ignored. */
		number_line_id?: string | null;
		/** Identifier of the warehouse */
		warehouse_id?: string | null;
		/** Identifier of the sales channel */
		sales_channel_id?: string | null;
		/** Global discount percentage */
		discount?: number | null;
		/** Whether the PDF shows line prices and totals. Defaults to the account's waybill preference when omitted. */
		is_valued?: boolean | null;
		/** Identifier of the design template to apply to the document */
		design_id?: string | null;
		/** Structured shipping address. Omit to leave unchanged (update) or unset (create). Pass null to clear it. The address fields (name, address_line_1, city, ...) are only used with type=manual; with billing, hidden or contact they are ignored. Use type=contact with contact_address_id to point to an… */
		shipping_address?: {
			/** Address mode: manual (uses the address fields), billing (the billing address of the contact), hidden (no address displayed) or contact (an address saved on the contact, requires contact_address_id) */
			type: 'billing' | 'hidden' | 'manual' | 'contact';
			/** Name of the shipping recipient (the given name when family_name is also sent) */
			name?: string | null;
			/** Family name of the shipping recipient */
			family_name?: string | null;
			/** Company or organization of the shipping recipient */
			organization?: string | null;
			/** Primary address line */
			address_line_1?: string | null;
			/** Secondary address line */
			address_line_2?: string | null;
			/** City or locality */
			city?: string | null;
			/** Postal or ZIP code */
			postal_code?: string | null;
			/** State, province, or region */
			province?: string | null;
			/** Country name */
			country?: string | null;
			/** ISO 3166-1 alpha-2 country code */
			country_code?: string | null;
			/** Contact email for shipping */
			email?: string | null;
			/** Contact phone number for shipping */
			phone?: string | null;
			/** Mobile number for shipping */
			mobile?: string | null;
			/** Identifier of an address saved on the contact (shipping_id in the contact shipping_addresses). Required when type is contact */
			contact_address_id?: string | null;
		} | null;
	};
	'waybills.delete': {
		/** Waybill ID (24-char hex ObjectId) */
		waybillId: string;
	};
	'waybills.get': {
		/** Waybill ID (24-char hex ObjectId) */
		waybillId: string;
	};
	'waybills.getWaybillAttachment': {
		/** Waybill ID (24-char hex ObjectId) */
		waybillId: string;
		/** Attachment identifier (filename) */
		attachmentId: string;
	};
	'waybills.getWaybillPdf': {
		/** Waybill ID (24-char hex ObjectId) */
		waybillId: string;
	};
	'waybills.list': {
		/** Maximum number of waybills to return per page. Defaults to 50, maximum 200. */
		limit?: number;
		/** Pagination cursor returned by the previous response. Omit to start from the first page. */
		cursor?: string;
		/** Filter by contact identifier */
		contact_id?: string;
		/** Filter by waybill status */
		status?:
			| 'pending'
			| 'completed'
			| 'partial'
			| 'cancelled'
			| 'failed'
			| 'overdue';
		/** Filter waybills issued on or after this date. Accepts ISO 8601 datetime or date only (YYYY-MM-DD) */
		start_date?: string;
		/** Filter waybills issued on or before this date. Accepts ISO 8601 datetime or date only (YYYY-MM-DD). A date without a time (YYYY-MM-DD) includes that whole day; a value with a time is applied exactly as sent. */
		end_date?: string;
		/** Sort order for results. Prefix with - for descending. */
		sort?: 'date' | '-date' | 'dueDate' | '-dueDate' | 'total' | '-total';
	};
	'waybills.listWaybillAttachments': {
		/** Waybill ID (24-char hex ObjectId) */
		waybillId: string;
	};
	'waybills.send': {
		/** Waybill ID (24-char hex ObjectId) */
		waybillId: string;
		/** List of recipient email addresses. Leave it out to send to the email addresses on the document's contact; an empty list is refused. */
		emails?: Array<string> | null;
		/** Custom email subject line */
		subject?: string | null;
		/** Custom email body message */
		message?: string | null;
		/** Identifier of the email template to use */
		mail_template_id?: string | null;
		/** List of CC email addresses */
		cc?: Array<string> | null;
		/** List of BCC email addresses */
		bcc?: Array<string> | null;
	};
	'waybills.setWaybillPipeline': {
		/** Waybill ID (24-char hex ObjectId) */
		waybillId: string;
		/** Identifier of the target pipeline stage */
		pipeline_id: string;
	};
	'waybills.update': {
		/** Waybill ID (24-char hex ObjectId) */
		waybillId: string;
		/** Issue date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2026-01-15T00:00:00+00:00) */
		date?: string;
		/** Payment due date in ISO 8601 format. Accepts date (YYYY-MM-DD) or datetime (e.g. 2026-01-15T00:00:00+00:00) */
		due_date?: string | null;
		/** Line items to include */
		items?: Array<{
			name?: string;
			/** Kind of line. `product` and `service` are billable lines whose amount (`units` × `price`, less `discount`, plus `taxes`) is added to the document total. `title` is a section-header line that shows only its `name` and carries no amount — it does not contribute to the total. Other values are… */
			type?:
				| 'product'
				| 'shipping'
				| 'title'
				| 'rounding'
				| 'refund'
				| 'ecotax'
				| 'wrapping'
				| 'service'
				| null;
			description?: string | null;
			/** Identifier of an existing catalog product to link this line to. The id is stored as a reference associating the line with the product (used for stock and reporting). Each line field (`price`, `taxes`, ...) is taken as sent; api2 stores the line values you provide and does not itself read them… */
			product_id?: string | null;
			/** Identifier of the variant of `product_id` to link this line to. Requires `product_id`. Leave unset for a line without variant. */
			variant_id?: string | null;
			units?: number | null;
			/** Unit price, as a number or as a decimal string with a dot (12.50). */
			price?: (number | string) | null;
			discount?: number | null;
			/** Tax keys applied to this line. When omitted, the contact default tax applies, or, if the contact has none, the account default tax when the request asks for it, else no tax. */
			taxes?: Array<string> | null;
			sku?: string | null;
			account?: string | null;
			project_id?: string | null;
			unit_type?: string | null;
			/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base. */
			supplied?: boolean | null;
		}>;
		/** Whether the PDF shows line prices and totals. Omit to keep the currently stored value. */
		is_valued?: boolean | null;
		/** Identifier of the design template to apply to the document */
		design_id?: string | null;
		/** Structured shipping address. Omit to leave unchanged (update) or unset (create). Pass null to clear it. The address fields (name, address_line_1, city, ...) are only used with type=manual; with billing, hidden or contact they are ignored. Use type=contact with contact_address_id to point to an… */
		shipping_address?: {
			/** Address mode: manual (uses the address fields), billing (the billing address of the contact), hidden (no address displayed) or contact (an address saved on the contact, requires contact_address_id) */
			type: 'billing' | 'hidden' | 'manual' | 'contact';
			/** Name of the shipping recipient (the given name when family_name is also sent) */
			name?: string | null;
			/** Family name of the shipping recipient */
			family_name?: string | null;
			/** Company or organization of the shipping recipient */
			organization?: string | null;
			/** Primary address line */
			address_line_1?: string | null;
			/** Secondary address line */
			address_line_2?: string | null;
			/** City or locality */
			city?: string | null;
			/** Postal or ZIP code */
			postal_code?: string | null;
			/** State, province, or region */
			province?: string | null;
			/** Country name */
			country?: string | null;
			/** ISO 3166-1 alpha-2 country code */
			country_code?: string | null;
			/** Contact email for shipping */
			email?: string | null;
			/** Contact phone number for shipping */
			phone?: string | null;
			/** Mobile number for shipping */
			mobile?: string | null;
			/** Identifier of an address saved on the contact (shipping_id in the contact shipping_addresses). Required when type is contact */
			contact_address_id?: string | null;
		} | null;
	};
	'waybills.updateWaybillTracking': {
		/** Waybill ID (24-char hex ObjectId) */
		waybillId: string;
		/** Carrier from the supported list; sets the carrier name. Null selects a custom carrier or clears the carrier */
		tracking_key?:
			| 'mrw'
			| 'ups'
			| 'fedex'
			| 'tnt'
			| 'seur'
			| 'nacex'
			| 'correos'
			| 'asm'
			| 'uspostalservice'
			| 'dbschenker'
			| 'royalmail'
			| 'bluedart'
			| 'palletways'
			| 'correosexpress'
			| 'tourline'
			| null;
		/** Name of a custom carrier, only used when tracking_key is null */
		tracking_name?: string | null;
		/** Shipment tracking number */
		tracking_number?: string | null;
		/** Scheduled pickup date in ISO 8601 format */
		pickup_date?: string | null;
		/** Scheduled delivery date in ISO 8601 format */
		delivery_date?: string | null;
		/** Internal notes about the shipment */
		internal_notes?: string | null;
	};
	'webhooks.delete': {
		/** Webhook ID */
		webhookId: string;
	};
	'webhooks.disable': {
		/** Webhook ID */
		webhookId: string;
		/** Reason for disabling the webhook */
		reason: string;
	};
	'webhooks.enable': {
		/** Webhook ID */
		webhookId: string;
	};
	'webhooks.get': {
		/** Webhook ID */
		webhookId: string;
	};
	'webhooks.getWebhookEvents': Record<string, never>;
	'webhooks.list': {
		/** Opaque cursor for pagination */
		cursor?: string;
		/** Maximum number of webhooks to return per page. Defaults to 50, maximum 200. */
		limit?: number;
	};
	'webhooks.update': {
		/** Webhook ID */
		webhookId: string;
		/** Callback URL */
		url: string;
		/** Events to subscribe to */
		events: Array<string>;
		/** Human-readable description */
		description?: string;
	};
};

type HoldedDocumentedOutputs = {
	'account.deleteAccountUser': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'account.deleteAccountUserInvitation': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'account.get': HoldedAccountApiDto;
	'account.inviteAccountUser': {
		id?: string | null;
	};
	'account.listAccountUsers': {
		items?: Array<{
			id?: string | null;
			email?: string | null;
			name?: string | null;
			role_id?: string | null;
			status?: string | null;
		}> | null;
		cursor?: string | null;
		has_more?: boolean | null;
	};
	'account.updateAccountUser': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'accounting.createAccountingAccount': {
		id?: string | null;
	};
	'accounting.createLedgerEntry': {
		id?: string | null;
	};
	'accounting.deleteLedgerEntry': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'accounting.getLedgerEntry': {
		/** Ledger entry ID */
		id?: string | null;
		/** Date of the ledger entry */
		date?: string | null;
		/** Type of the ledger entry */
		type?: string | null;
		/** Sequential number of the ledger entry, once the ledger has been numbered */
		entry_number?: number | null;
		/** Description of the document that originated this entry */
		doc_description?: string | null;
		/** Free-text notes for the ledger entry */
		notes?: string | null;
		/** Contact identifier linked to this entry */
		contact_id?: string | null;
		/** Debit/credit lines that make up the ledger entry */
		lines?: Array<{
			/** Line number within the entry */
			line?: number | null;
			/** Full account number from the chart of accounts */
			account?: number | null;
			/** Line description */
			description?: string | null;
			/** Debit amount as decimal string */
			debit?: string | null;
			/** Credit amount as decimal string */
			credit?: string | null;
			/** List of tags attached to this line */
			tags?: Array<string> | null;
		}> | null;
	};
	'accounting.listAccountingAccounts': {
		items?: Array<{
			/** Unique identifier of the accounting account */
			id?: string | null;
			/** Color code for visual identification */
			color?: string | null;
			/** Numeric code from the chart of accounts */
			number?: number | null;
			/** Display name of the account */
			name?: string | null;
			/** Free-text description of the account. Empty when none was set */
			description?: string | null;
			/** Accounting group this account belongs to */
			group?: string | null;
			/** Decimal as string for precision */
			debit?: string | null;
			/** Decimal as string for precision */
			credit?: string | null;
			/** Decimal as string for precision */
			balance?: string | null;
			/** Whether the account has been archived */
			archived?: boolean | null;
			/** Whether this expense account (group 6) is excluded from deductible-expense calculations */
			non_deductible?: boolean | null;
		}> | null;
	};
	'accounting.listLedgerEntries': {
		items?: Array<{
			/** ID of the ledger entry this line belongs to, shared by all its lines; GET /ledger-entries/{id} returns the whole entry */
			id?: string | null;
			/** Number of the ledger entry this line belongs to; 0 while the entry has no number yet, so count entries by `id` */
			entry_number?: number | null;
			/** Number of this line within its entry */
			line?: number | null;
			/** Date of the ledger entry */
			date?: string | null;
			/** Type of the ledger entry */
			type?: string | null;
			/** Description of this line; lines of one entry can differ */
			description?: string | null;
			/** Description from the linked document */
			doc_description?: string | null;
			/** Account number from the chart of accounts */
			account?: number | null;
			/** Debit amount as a decimal string */
			debit?: string | null;
			/** Credit amount as a decimal string */
			credit?: string | null;
			/** Tags on this line; lines of one entry can differ */
			tags?: Array<string> | null;
			/** Whether the entry has been reviewed */
			checked?: boolean | null;
		}> | null;
		cursor?: string | null;
		has_more?: boolean | null;
	};
	'bankingAccounts.archive': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'bankingAccounts.create': {
		id?: string | null;
	};
	'bankingAccounts.createBankMovement': {
		id?: string | null;
	};
	'bankingAccounts.delete': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'bankingAccounts.get': {
		/** Unique identifier of the banking account */
		id?: string | null;
		/** Display name of the banking account */
		name?: string | null;
		/** Type of banking account */
		type?: string | null;
		/** ISO 4217 currency code of the account */
		currency?: string | null;
		/** Decimal as string for precision */
		balance?: string | null;
		/** IBAN number of the bank account */
		iban?: string | null;
		/** SWIFT/BIC code of the bank */
		bic?: string | null;
		/** Bank account number when IBAN is not available */
		account_number?: string | null;
		/** SEPA creditor identifier for direct debits */
		creditor_id?: string | null;
		/** Issuer identifier used in remittances */
		issuer_id?: string | null;
		/** Whether the banking account is archived */
		archived?: boolean | null;
		/** Timestamp of the last bank synchronization */
		synced_at?: string | null;
		/** Number of transactions pending reconciliation in the last 12 months for this account (precomputed, not a live count). */
		transactions_pending_to_reconcile?: number | null;
	};
	'bankingAccounts.list': {
		items?: Array<{
			/** Unique identifier of the banking account */
			id?: string | null;
			/** Display name of the banking account */
			name?: string | null;
			/** Type of banking account */
			type?: string | null;
			/** ISO 4217 currency code of the account */
			currency?: string | null;
			/** Decimal as string for precision */
			balance?: string | null;
			/** IBAN number of the bank account */
			iban?: string | null;
			/** SWIFT/BIC code of the bank */
			bic?: string | null;
			/** Bank account number when IBAN is not available */
			account_number?: string | null;
			/** SEPA creditor identifier for direct debits */
			creditor_id?: string | null;
			/** Issuer identifier used in remittances */
			issuer_id?: string | null;
			/** Whether the banking account is archived */
			archived?: boolean | null;
			/** Timestamp of the last bank synchronization */
			synced_at?: string | null;
			/** Number of transactions pending reconciliation in the last 12 months for this account (precomputed, not a live count). */
			transactions_pending_to_reconcile?: number | null;
		}> | null;
		cursor?: string | null;
		has_more?: boolean | null;
	};
	'bankingAccounts.listBankingAccountBankMovements': {
		items?: Array<{
			/** Unique identifier of the bank movement */
			id?: string | null;
			/** Identifier of the banking account this movement belongs to */
			banking_account_id?: string | null;
			/** Description of the movement as reported by the bank */
			description?: string | null;
			/** Manual annotation added by the user */
			note?: string | null;
			/** Movement amount in the banking account currency. Decimal as string; precision matches the currency (e.g. 2 decimals for EUR/USD, 3 for BHD/KWD). */
			amount?: string | null;
			/** ISO 4217 currency code of the banking account */
			currency?: string | null;
			/** Bank balance after the movement, in the banking account currency. Null if the bank did not report a balance */
			balance?: string | null;
			/** Movement amount converted to the company accounting currency. Null when the movement has no accounting money assigned (e.g. unreconciled foreign-currency entries). */
			accounting_amount?: string | null;
			/** ISO 4217 currency code of the company accounting currency. Null when the movement has no accounting money assigned. */
			accounting_currency?: string | null;
			/** Booking date — when the bank recorded the movement. ISO 8601 timestamp */
			booking_date?: string | null;
			/** Value date as ISO 8601 timestamp */
			value_date?: string | null;
			/** Reconciliation status: 'pending' for not yet reconciled, 'reconciled' for fully matched against documents, 'partial' for partially matched, 'forced_reconciled' when manually marked as reconciled. */
			status?: string | null;
			/** Amount of the movement already reconciled against documents/transactions, in the banking account currency */
			reconciled_amount?: string | null;
			/** Source of the movement (e.g. stripe, paypal, manual, holded). */
			origin?: string | null;
			/** ISO 8601 timestamp when the user manually flagged the movement. Null when not flagged. */
			flagged_at?: string | null;
		}> | null;
		cursor?: string | null;
		has_more?: boolean | null;
	};
	'bankingAccounts.listBankingAccountCashMovements': {
		items?: Array<{
			/** Unique identifier of the ledger entry */
			id?: string | null;
			/** Identifier of the cash banking account this movement belongs to */
			bankingAccountId?: string | null;
			/** Accounting date of the ledger entry as an ISO 8601 timestamp */
			date?: string | null;
			/** Description of the movement. Null when the entry has no description set (common for auto-generated movements such as payment-linked entries). */
			description?: string | null;
			/** Movement amount (debit minus credit) in the cash account currency. Positive for cash-in, negative for cash-out. Decimal as string. */
			amount?: string | null;
			/** ISO 4217 currency code of the cash account */
			currency?: string | null;
			/** PGC accounting account number linked to the cash register (e.g. 570xxxxx for caja) */
			accountingAccountNumber?: number | null;
			/** Direction of the movement: 'in' for cash received (positive amount), 'out' for cash paid (negative amount). Zero-amount entries (e.g. reclassifications) are reported as 'in' by convention. */
			sign?: string | null;
			/** Accounting entry group number (asiento contable). Null for automatically generated entries. */
			entryNumber?: number | null;
			/** Identifier of the source document or accounting operation that produced this ledger entry. 'opening' and 'closing' are special markers for the opening-balance and year-end closing entries; all other values name the originating document (invoice, payment, expense, salesreceipt, etc.). */
			entryType?: string | null;
		}> | null;
		cursor?: string | null;
		has_more?: boolean | null;
	};
	'bankingAccounts.reconcileTransactionWithDocument': Record<
		string,
		HoldedJsonValue
	>;
	'bankingAccounts.reconcileTransactionWithEntry': Record<
		string,
		HoldedJsonValue
	>;
	'bankingAccounts.sync': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'bankingAccounts.update': {
		/** Unique identifier of the banking account */
		id?: string | null;
		/** Display name of the banking account */
		name?: string | null;
		/** Type of banking account */
		type?: string | null;
		/** ISO 4217 currency code of the account */
		currency?: string | null;
		/** Decimal as string for precision */
		balance?: string | null;
		/** IBAN number of the bank account */
		iban?: string | null;
		/** SWIFT/BIC code of the bank */
		bic?: string | null;
		/** Bank account number when IBAN is not available */
		account_number?: string | null;
		/** SEPA creditor identifier for direct debits */
		creditor_id?: string | null;
		/** Issuer identifier used in remittances */
		issuer_id?: string | null;
		/** Whether the banking account is archived */
		archived?: boolean | null;
		/** Timestamp of the last bank synchronization */
		synced_at?: string | null;
		/** Number of transactions pending reconciliation in the last 12 months for this account (precomputed, not a live count). */
		transactions_pending_to_reconcile?: number | null;
	};
	'bookings.create': {
		id?: string | null;
	};
	'bookings.delete': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'bookings.get': {
		/** Unique identifier of the booking */
		id?: string | null;
		/** Start time in ISO 8601 format */
		start_time?: string | null;
		/** End time in ISO 8601 format */
		end_time?: string | null;
		/** Duration in seconds */
		duration?: number | null;
		/** Creation timestamp in ISO 8601 format */
		created_at?: string | null;
		/** Last update timestamp in ISO 8601 format */
		updated_at?: string | null;
		/** Booking status */
		status?: string | null;
		/** Service associated with this booking */
		service?: {
			/** Unique identifier of the service */
			id?: string | null;
			/** Name of the service */
			name?: string | null;
			/** Description of the service */
			description?: string | null;
			/** Duration in seconds */
			duration?: number | null;
			/** Price before taxes */
			subtotal?: {
				/** Amount as decimal string */
				amount?: string | null;
				/** ISO 4217 currency code */
				currency?: string | null;
			} | null;
			/** Price including taxes */
			total?: {
				/** Amount as decimal string */
				amount?: string | null;
				/** ISO 4217 currency code */
				currency?: string | null;
			} | null;
		} | null;
		/** Space where the booking takes place */
		space?: {
			/** Unique identifier of the space */
			id?: string | null;
			/** Name of the space */
			name?: string | null;
		} | null;
		/** Exported document linked to this booking */
		outcome?: {
			/** Identifier of the exported document */
			document_id?: string | null;
			/** Document type */
			type?: string | null;
			/** Export timestamp in ISO 8601 format */
			exported_at?: string | null;
		} | null;
		/** Custom field values associated with the booking */
		custom_fields?: Array<{
			/** Custom field key */
			key?: string | null;
			/** Custom field label */
			label?: string | null;
			/** Custom field type */
			type?: string | null;
			/** Custom field value */
			value?: string | null;
		}> | null;
	};
	'bookings.getBookingLocationSlots': {
		items?: Array<{
			/** Slot start in ISO 8601 format with timezone offset. Pass this value directly as `date_time` when creating a booking. */
			from?: string | null;
			/** Slot end in ISO 8601 format with timezone offset */
			to?: string | null;
			/** Slot duration in seconds */
			duration?: number | null;
		}> | null;
		/** Booking form fields that must be collected from the user and passed as custom_fields when creating the booking. */
		form?: Array<{
			/** Field key to use in custom_fields */
			key?: string | null;
			/** Human-readable field label */
			label?: string | null;
			/** Field type */
			type?: string | null;
			/** Whether the field is required */
			required?: boolean | null;
		}> | null;
	};
	'bookings.list': {
		items?: Array<{
			/** Unique identifier of the booking */
			id?: string | null;
			/** Start time in ISO 8601 format */
			start_time?: string | null;
			/** End time in ISO 8601 format */
			end_time?: string | null;
			/** Duration in seconds */
			duration?: number | null;
			/** Creation timestamp in ISO 8601 format */
			created_at?: string | null;
			/** Last update timestamp in ISO 8601 format */
			updated_at?: string | null;
			/** Booking status */
			status?: string | null;
			/** Service associated with this booking */
			service?: {
				/** Unique identifier of the service */
				id?: string | null;
				/** Name of the service */
				name?: string | null;
				/** Description of the service */
				description?: string | null;
				/** Duration in seconds */
				duration?: number | null;
				/** Price before taxes */
				subtotal?: {
					/** Amount as decimal string */
					amount?: string | null;
					/** ISO 4217 currency code */
					currency?: string | null;
				} | null;
				/** Price including taxes */
				total?: {
					/** Amount as decimal string */
					amount?: string | null;
					/** ISO 4217 currency code */
					currency?: string | null;
				} | null;
			} | null;
			/** Space where the booking takes place */
			space?: {
				/** Unique identifier of the space */
				id?: string | null;
				/** Name of the space */
				name?: string | null;
			} | null;
			/** Exported document linked to this booking */
			outcome?: {
				/** Identifier of the exported document */
				document_id?: string | null;
				/** Document type */
				type?: string | null;
				/** Export timestamp in ISO 8601 format */
				exported_at?: string | null;
			} | null;
			/** Custom field values associated with the booking */
			custom_fields?: Array<{
				/** Custom field key */
				key?: string | null;
				/** Custom field label */
				label?: string | null;
				/** Custom field type */
				type?: string | null;
				/** Custom field value */
				value?: string | null;
			}> | null;
		}> | null;
		cursor?: string | null;
		has_more?: boolean | null;
	};
	'bookings.listBookingLocations': {
		items?: Array<{
			/** Unique identifier of the location */
			id?: string | null;
			/** Name of the location */
			name?: string | null;
			/** Description of the location */
			description?: string | null;
			/** Whether the location is active */
			active?: boolean | null;
			/** List of active service identifiers */
			available_services?: Array<string> | null;
		}> | null;
	};
	'bookings.update': {
		id?: string | null;
	};
	'businessPlan.listBusinessPlanGoals': {
		items?: Array<{
			/** Identifier of the accounting account */
			accounting_account_id?: string | null;
			/** Chart of accounts number */
			accounting_account_number?: number | null;
			/** Name of the accounting account */
			accounting_account_name?: string | null;
			/** One entry per month in the requested range, always present even when both goal and actual are empty for that month */
			months?: Array<{
				/** First day of the month this row reports on (YYYY-MM) */
				month?: string | null;
				/** Target amount set for this accounting account and month. Null when no goal was set — distinct from a goal of zero. */
				goal?: string | null;
				/** Amount actually posted to this accounting account during the month, from the ledger. "0.00" when the account had no movement. */
				actual?: string | null;
			}> | null;
		}> | null;
		/** Opaque cursor pointing to the next page. Pass as `cursor` in the next request. Null when there is no next page. */
		cursor?: string | null;
		/** Whether more pages are available after this one */
		has_more?: boolean | null;
	};
	'businessPlan.listBusinessPlanScenarios': {
		items?: Array<{
			/** Scenario identifier */
			id?: string | null;
			/** Scenario name */
			name?: string | null;
			/** Color assigned to the scenario in the UI */
			color?: string | null;
			/** Whether this is the account's main scenario — the default used when a request does not specify scenario_id */
			is_main?: boolean | null;
		}> | null;
		/** Always null — scenarios are not paginated */
		cursor?: string | null;
		/** Always false — scenarios are not paginated */
		has_more?: boolean | null;
	};
	'contactGroups.create': {
		id?: string | null;
	};
	'contactGroups.delete': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'contactGroups.get': HoldedContactGroupApiDto;
	'contactGroups.listContactGroups': {
		items?: Array<HoldedContactGroupApiDto> | null;
		cursor?: string | null;
		has_more?: boolean | null;
	};
	'contactGroups.update': {
		id?: string | null;
	};
	'contacts.attachContactFile': {
		id?: string | null;
	};
	'contacts.bulkArchiveContacts': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.bulkDeleteContacts': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.create': {
		id?: string | null;
	};
	'contacts.createContactShippingAddress': {
		id?: string | null;
	};
	'contacts.delete': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.deleteContactShippingAddress': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.get': {
		/** Unique identifier of the contact */
		id?: string | null;
		/** Your external reference identifier for this contact */
		custom_id?: string | null;
		/** Full name of the contact or company */
		name?: string | null;
		/** Tax identification number */
		code?: string | null;
		/** EU VAT number for intra-community operations */
		vat_number?: string | null;
		/** Commercial trading name, if different from the legal name */
		trade_name?: string | null;
		/** Whether the contact is an individual person rather than a company */
		is_person?: boolean | null;
		/** Primary email address */
		email?: string | null;
		/** Mobile phone number */
		mobile?: string | null;
		/** Landline phone number */
		phone?: string | null;
		/** Classification of the contact */
		type?: string | null;
		/** IBAN bank account number */
		iban?: string | null;
		/** SWIFT/BIC code of the bank */
		swift?: string | null;
		/** SEPA mandate reference for direct debit collections */
		sepa_ref?: string | null;
		/** Date the SEPA direct debit mandate was signed */
		sepa_date?: string | null;
		/** Fiscal operation type of the contact (e.g. general, intra, receq, exento) */
		tax_operation?: string | null;
		/** Identifier of the contact group this contact belongs to */
		group_id?: string | null;
		/** List of tags attached to the contact */
		tags?: Array<string> | null;
		/** Timestamp when the contact was created */
		created_at?: string | null;
		/** Timestamp when the contact was last modified */
		updated_at?: string | null;
		/** Billing address of the contact */
		bill_address?: {
			/** Street address */
			address?: string | null;
			/** City name */
			city?: string | null;
			/** Postal or ZIP code */
			postal_code?: string | null;
			/** State or province */
			province?: string | null;
			/** Country name */
			country?: string | null;
			/** ISO 3166-1 alpha-2 country code */
			country_code?: string | null;
			/** Additional address information */
			info?: string | null;
		} | null;
		/** Accounting account (chart of accounts) used when this contact acts as a client */
		client_record?: {
			/** Accounting account number */
			num?: number | null;
			/** Accounting account name */
			name?: string | null;
		} | null;
		/** Accounting account (chart of accounts) used when this contact acts as a supplier */
		supplier_record?: {
			/** Accounting account number */
			num?: number | null;
			/** Accounting account name */
			name?: string | null;
		} | null;
		/** Default settings applied to new documents for this contact */
		defaults?: {
			/** Id of the sales accounting account. */
			sales_channel?: string | null;
			/** Id of the expenses accounting account. */
			expenses_account?: string | null;
			/** Default number of days until payment is due */
			due_days?: number | null;
			/** Fixed day of the month for payment */
			payment_day?: number | null;
			/** Default payment method identifier */
			payment_method?: string | null;
			/** Default discount percentage */
			discount?: number | null;
			/** Default language code for documents */
			language?: string | null;
			/** Default ISO 4217 currency code */
			currency?: string | null;
			/** Default sales tax key identifiers */
			sales_tax?: Array<string> | null;
			/** Default purchases tax key identifiers */
			purchases_tax?: Array<string> | null;
			/** Whether the contact accumulates in tax form 347 (read-only) */
			accumulate_in_form_347?: boolean | null;
			/** Default numbering series ID applied to new documents of each type created for this contact */
			numbering_series?: {
				/** Numbering series ID for invoices */
				invoice?: string | null;
				/** Numbering series ID for receipts */
				receipt?: string | null;
				/** Numbering series ID for sales orders */
				salesorder?: string | null;
				/** Numbering series ID for estimates */
				estimate?: string | null;
				/** Numbering series ID for purchase orders */
				order?: string | null;
				/** Numbering series ID for proforma invoices */
				proform?: string | null;
				/** Numbering series ID for waybills */
				waybill?: string | null;
			} | null;
		} | null;
		/** List of shipping addresses */
		shipping_addresses?: Array<{
			/** Unique identifier of the shipping address */
			shipping_id?: string | null;
			/** Label for this shipping address */
			name?: string | null;
			/** Street address */
			address?: string | null;
			/** City name */
			city?: string | null;
			/** Postal or ZIP code */
			postal_code?: string | null;
			/** State or province */
			province?: string | null;
			/** Country name */
			country?: string | null;
			/** ISO 3166-1 alpha-2 country code */
			country_code?: string | null;
			/** Public notes about this address */
			notes?: string | null;
			/** Internal notes not visible to the contact */
			private_notes?: string | null;
		}> | null;
		/** Internal notes attached to the contact */
		notes?: Array<{
			/** Unique identifier of the note */
			note_id?: string | null;
			/** Title of the note */
			name?: string | null;
			/** Content of the note */
			description?: string | null;
			/** Color label of the note */
			color?: string | null;
			/** Timestamp when the note was last modified */
			updated_at?: string | null;
		}> | null;
		/** People associated with this contact */
		contact_persons?: Array<{
			/** Unique identifier of the contact person */
			person_id?: string | null;
			/** Full name */
			name?: string | null;
			/** Job title or role */
			job?: string | null;
			/** Phone number */
			phone?: string | null;
			/** Email address */
			email?: string | null;
			/** Whether documents are sent to this person by default */
			send_documents_by_default?: boolean | null;
		}> | null;
		/** User-defined custom fields */
		custom_fields?: Array<{
			/** Custom field identifier */
			field?: string | null;
			/** Value stored in the custom field */
			value?: (string | number | boolean | Array<string>) | null;
		}> | null;
		/** Additional email addresses for the contact */
		extra_emails?: Array<string> | null;
		/** Website URL of the contact */
		website?: string | null;
		/** Social network profiles of the contact */
		social_networks?: Record<string, HoldedJsonValue> | null;
		/** Price rate assigned to this contact */
		rate?: {
			/** Identifier of the price rate */
			id?: string | null;
			/** Name of the price rate */
			name?: string | null;
			/** Description of the price rate */
			description?: string | null;
		} | null;
	};
	'contacts.getContactAttachment': FileOutput;
	'contacts.getContactPortalLink': {
		/** Portal access URL for the contact */
		url?: string | null;
		/** Expiration date of the portal link in ISO 8601 format */
		expires_at?: string | null;
	};
	'contacts.listContactAttachments': {
		items?: Array<string> | null;
	};
	'contacts.listContactShippingAddresses': {
		items?: Array<{
			/** Unique identifier of the shipping address */
			shipping_id?: string | null;
			/** Label for this shipping address */
			name?: string | null;
			/** Street address */
			address?: string | null;
			/** City name */
			city?: string | null;
			/** Postal or ZIP code */
			postal_code?: string | null;
			/** State or province */
			province?: string | null;
			/** Country name */
			country?: string | null;
			/** ISO 3166-1 alpha-2 country code */
			country_code?: string | null;
			/** Public notes about this address */
			notes?: string | null;
			/** Internal notes not visible to the contact */
			private_notes?: string | null;
		}> | null;
	};
	'contacts.listContacts': {
		items?: Array<{
			/** Unique identifier of the contact */
			id?: string | null;
			/** Your external reference identifier for this contact */
			custom_id?: string | null;
			/** Full name of the contact or company */
			name?: string | null;
			/** Tax identification number */
			code?: string | null;
			/** EU VAT number for intra-community operations */
			vat_number?: string | null;
			/** Commercial trading name, if different from the legal name */
			trade_name?: string | null;
			/** Whether the contact is an individual person rather than a company */
			is_person?: boolean | null;
			/** Primary email address */
			email?: string | null;
			/** Mobile phone number */
			mobile?: string | null;
			/** Landline phone number */
			phone?: string | null;
			/** Classification of the contact */
			type?: string | null;
			/** IBAN bank account number */
			iban?: string | null;
			/** SWIFT/BIC code of the bank */
			swift?: string | null;
			/** SEPA mandate reference for direct debit collections */
			sepa_ref?: string | null;
			/** Date the SEPA direct debit mandate was signed */
			sepa_date?: string | null;
			/** Fiscal operation type of the contact (e.g. general, intra, receq, exento) */
			tax_operation?: string | null;
			/** Identifier of the contact group this contact belongs to */
			group_id?: string | null;
			/** List of tags attached to the contact */
			tags?: Array<string> | null;
			/** Timestamp when the contact was created */
			created_at?: string | null;
			/** Timestamp when the contact was last modified */
			updated_at?: string | null;
			/** Billing address of the contact */
			bill_address?: {
				/** Street address */
				address?: string | null;
				/** City name */
				city?: string | null;
				/** Postal or ZIP code */
				postal_code?: string | null;
				/** State or province */
				province?: string | null;
				/** Country name */
				country?: string | null;
				/** ISO 3166-1 alpha-2 country code */
				country_code?: string | null;
				/** Additional address information */
				info?: string | null;
			} | null;
			/** Accounting account (chart of accounts) used when this contact acts as a client */
			client_record?: {
				/** Accounting account number */
				num?: number | null;
				/** Accounting account name */
				name?: string | null;
			} | null;
			/** Accounting account (chart of accounts) used when this contact acts as a supplier */
			supplier_record?: {
				/** Accounting account number */
				num?: number | null;
				/** Accounting account name */
				name?: string | null;
			} | null;
			/** Default settings applied to new documents for this contact */
			defaults?: {
				/** Id of the sales accounting account. */
				sales_channel?: string | null;
				/** Id of the expenses accounting account. */
				expenses_account?: string | null;
				/** Default number of days until payment is due */
				due_days?: number | null;
				/** Fixed day of the month for payment */
				payment_day?: number | null;
				/** Default payment method identifier */
				payment_method?: string | null;
				/** Default discount percentage */
				discount?: number | null;
				/** Default language code for documents */
				language?: string | null;
				/** Default ISO 4217 currency code */
				currency?: string | null;
				/** Default sales tax key identifiers */
				sales_tax?: Array<string> | null;
				/** Default purchases tax key identifiers */
				purchases_tax?: Array<string> | null;
				/** Whether the contact accumulates in tax form 347 (read-only) */
				accumulate_in_form_347?: boolean | null;
				/** Default numbering series ID applied to new documents of each type created for this contact */
				numbering_series?: {
					/** Numbering series ID for invoices */
					invoice?: string | null;
					/** Numbering series ID for receipts */
					receipt?: string | null;
					/** Numbering series ID for sales orders */
					salesorder?: string | null;
					/** Numbering series ID for estimates */
					estimate?: string | null;
					/** Numbering series ID for purchase orders */
					order?: string | null;
					/** Numbering series ID for proforma invoices */
					proform?: string | null;
					/** Numbering series ID for waybills */
					waybill?: string | null;
				} | null;
			} | null;
			/** List of shipping addresses */
			shipping_addresses?: Array<{
				/** Unique identifier of the shipping address */
				shipping_id?: string | null;
				/** Label for this shipping address */
				name?: string | null;
				/** Street address */
				address?: string | null;
				/** City name */
				city?: string | null;
				/** Postal or ZIP code */
				postal_code?: string | null;
				/** State or province */
				province?: string | null;
				/** Country name */
				country?: string | null;
				/** ISO 3166-1 alpha-2 country code */
				country_code?: string | null;
				/** Public notes about this address */
				notes?: string | null;
				/** Internal notes not visible to the contact */
				private_notes?: string | null;
			}> | null;
			/** Internal notes attached to the contact */
			notes?: Array<{
				/** Unique identifier of the note */
				note_id?: string | null;
				/** Title of the note */
				name?: string | null;
				/** Content of the note */
				description?: string | null;
				/** Color label of the note */
				color?: string | null;
				/** Timestamp when the note was last modified */
				updated_at?: string | null;
			}> | null;
			/** People associated with this contact. Only their ids are returned, get the contact by this `id` for the rest of the fields */
			contact_persons?: Array<{
				/** Unique identifier of the contact */
				id?: string | null;
			}> | null;
			/** User-defined custom fields */
			custom_fields?: Array<{
				/** Custom field identifier */
				field?: string | null;
				/** Value stored in the custom field */
				value?: (string | number | boolean | Array<string>) | null;
			}> | null;
			/** Additional email addresses for the contact */
			extra_emails?: Array<string> | null;
			/** Website URL of the contact */
			website?: string | null;
			/** Social network profiles of the contact */
			social_networks?: Record<string, HoldedJsonValue> | null;
			/** Price rate assigned to this contact */
			rate?: {
				/** Identifier of the price rate */
				id?: string | null;
				/** Name of the price rate */
				name?: string | null;
				/** Description of the price rate */
				description?: string | null;
			} | null;
		}> | null;
		cursor?: string | null;
		has_more?: boolean | null;
	};
	'contacts.patch': {
		/** Operation status */
		status?: number | null;
	};
	'contacts.searchContacts': {
		items?: Array<{
			/** Unique identifier of the contact */
			id?: string | null;
			/** Your external reference identifier for this contact */
			custom_id?: string | null;
			/** Full name of the contact or company */
			name?: string | null;
			/** Tax identification number */
			code?: string | null;
			/** EU VAT number for intra-community operations */
			vat_number?: string | null;
			/** Commercial trading name, if different from the legal name */
			trade_name?: string | null;
			/** Whether the contact is an individual person rather than a company */
			is_person?: boolean | null;
			/** Primary email address */
			email?: string | null;
			/** Mobile phone number */
			mobile?: string | null;
			/** Landline phone number */
			phone?: string | null;
			/** Classification of the contact */
			type?: string | null;
			/** IBAN bank account number */
			iban?: string | null;
			/** SWIFT/BIC code of the bank */
			swift?: string | null;
			/** SEPA mandate reference for direct debit collections */
			sepa_ref?: string | null;
			/** Date the SEPA direct debit mandate was signed */
			sepa_date?: string | null;
			/** Fiscal operation type of the contact (e.g. general, intra, receq, exento) */
			tax_operation?: string | null;
			/** Identifier of the contact group this contact belongs to */
			group_id?: string | null;
			/** List of tags attached to the contact */
			tags?: Array<string> | null;
			/** Timestamp when the contact was created */
			created_at?: string | null;
			/** Timestamp when the contact was last modified */
			updated_at?: string | null;
			/** Billing address of the contact */
			bill_address?: {
				/** Street address */
				address?: string | null;
				/** City name */
				city?: string | null;
				/** Postal or ZIP code */
				postal_code?: string | null;
				/** State or province */
				province?: string | null;
				/** Country name */
				country?: string | null;
				/** ISO 3166-1 alpha-2 country code */
				country_code?: string | null;
				/** Additional address information */
				info?: string | null;
			} | null;
			/** Accounting account (chart of accounts) used when this contact acts as a client */
			client_record?: {
				/** Accounting account number */
				num?: number | null;
				/** Accounting account name */
				name?: string | null;
			} | null;
			/** Accounting account (chart of accounts) used when this contact acts as a supplier */
			supplier_record?: {
				/** Accounting account number */
				num?: number | null;
				/** Accounting account name */
				name?: string | null;
			} | null;
			/** Default settings applied to new documents for this contact */
			defaults?: {
				/** Id of the sales accounting account. */
				sales_channel?: string | null;
				/** Id of the expenses accounting account. */
				expenses_account?: string | null;
				/** Default number of days until payment is due */
				due_days?: number | null;
				/** Fixed day of the month for payment */
				payment_day?: number | null;
				/** Default payment method identifier */
				payment_method?: string | null;
				/** Default discount percentage */
				discount?: number | null;
				/** Default language code for documents */
				language?: string | null;
				/** Default ISO 4217 currency code */
				currency?: string | null;
				/** Default sales tax key identifiers */
				sales_tax?: Array<string> | null;
				/** Default purchases tax key identifiers */
				purchases_tax?: Array<string> | null;
				/** Whether the contact accumulates in tax form 347 (read-only) */
				accumulate_in_form_347?: boolean | null;
				/** Default numbering series ID applied to new documents of each type created for this contact */
				numbering_series?: {
					/** Numbering series ID for invoices */
					invoice?: string | null;
					/** Numbering series ID for receipts */
					receipt?: string | null;
					/** Numbering series ID for sales orders */
					salesorder?: string | null;
					/** Numbering series ID for estimates */
					estimate?: string | null;
					/** Numbering series ID for purchase orders */
					order?: string | null;
					/** Numbering series ID for proforma invoices */
					proform?: string | null;
					/** Numbering series ID for waybills */
					waybill?: string | null;
				} | null;
			} | null;
			/** List of shipping addresses */
			shipping_addresses?: Array<{
				/** Unique identifier of the shipping address */
				shipping_id?: string | null;
				/** Label for this shipping address */
				name?: string | null;
				/** Street address */
				address?: string | null;
				/** City name */
				city?: string | null;
				/** Postal or ZIP code */
				postal_code?: string | null;
				/** State or province */
				province?: string | null;
				/** Country name */
				country?: string | null;
				/** ISO 3166-1 alpha-2 country code */
				country_code?: string | null;
				/** Public notes about this address */
				notes?: string | null;
				/** Internal notes not visible to the contact */
				private_notes?: string | null;
			}> | null;
			/** Internal notes attached to the contact */
			notes?: Array<{
				/** Unique identifier of the note */
				note_id?: string | null;
				/** Title of the note */
				name?: string | null;
				/** Content of the note */
				description?: string | null;
				/** Color label of the note */
				color?: string | null;
				/** Timestamp when the note was last modified */
				updated_at?: string | null;
			}> | null;
			/** People associated with this contact. Only their ids are returned, get the contact by this `id` for the rest of the fields */
			contact_persons?: Array<{
				/** Unique identifier of the contact */
				id?: string | null;
			}> | null;
			/** User-defined custom fields */
			custom_fields?: Array<{
				/** Custom field identifier */
				field?: string | null;
				/** Value stored in the custom field */
				value?: (string | number | boolean | Array<string>) | null;
			}> | null;
			/** Additional email addresses for the contact */
			extra_emails?: Array<string> | null;
			/** Website URL of the contact */
			website?: string | null;
			/** Social network profiles of the contact */
			social_networks?: Record<string, HoldedJsonValue> | null;
			/** Price rate assigned to this contact */
			rate?: {
				/** Identifier of the price rate */
				id?: string | null;
				/** Name of the price rate */
				name?: string | null;
				/** Description of the price rate */
				description?: string | null;
			} | null;
		}> | null;
		cursor?: string | null;
		has_more?: boolean | null;
	};
	'contacts.update': {
		/** Operation status */
		status?: number | null;
	};
	'contacts.updateContactShippingAddress': {
		/** Operation status */
		status?: number | null;
	};
	'creditNotes.approve': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'creditNotes.attachCreditNoteFile': {
		id?: string | null;
	};
	'creditNotes.create': {
		id?: string | null;
	};
	'creditNotes.createCreditNotePayment': {
		/** Status of the document after the payment: `completed` once nothing is pending, `partial` while part is; a document in another state (e.g. `cancelled`) keeps it. */
		status?: string | null;
	};
	'creditNotes.delete': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'creditNotes.get': {
		/** Unique identifier of the document */
		id?: string | null;
		/** Sequential number assigned to the document */
		document_number?: string | null;
		/** Identifier of the contact associated with this document */
		contact_id?: string | null;
		/** Name of the contact associated with this document */
		contact_name?: string | null;
		/** Free-text description of the document */
		description?: string | null;
		/** Issue date of the document in ISO 8601 format */
		date?: string | null;
		/** Payment due date in ISO 8601 format */
		due_date?: string | null;
		/** Sum of all line amounts before tax and discounts, as a decimal string */
		subtotal?: string | null;
		/** Total discount applied to the document, as a decimal string */
		discount?: string | null;
		/** Final amount including taxes and discounts, as a decimal string */
		total?: string | null;
		/** Total tax amount, as a decimal string */
		tax?: string | null;
		/** ISO 4217 currency code */
		currency?: string | null;
		/** Exchange rate between the document currency and the account currency. The amounts are written in the document currency: divide one by this rate to get it in the account currency. 1 when both are the same or no rate was stored */
		currency_change?: string | null;
		/** Current status of the document */
		status?: string | null;
		/** List of tags attached to the document */
		tags?: Array<string> | null;
		/** Identifier of the pipeline stage assigned to this document. Null when no stage is assigned or the document type does not support pipelines (purchase shipments, purchase refunds) */
		pipeline_id?: string | null;
		/** Line items included in the document */
		lines?: Array<{
			/** Unique identifier of the line item */
			line_id?: string | null;
			/** Name or title of the line item */
			name?: string | null;
			/** Detailed description of the line item */
			description?: string | null;
			/** Unit price as a numeric string */
			price?: string | null;
			/** Quantity of units as a numeric string */
			units?: string | null;
			/** Discount percentage applied to this line as a numeric string */
			discount?: string | null;
			/** Primary tax percentage applied to this line as a numeric string */
			tax?: string | null;
			/** List of tax identifiers applied to this line */
			taxes?: Array<string> | null;
			/** Tags attached to this line item */
			tags?: Array<string> | null;
			/** Identifier of the linked product, if any */
			product_id?: string | null;
			/** Identifier of the product variant, if any */
			variant_id?: string | null;
			/** Identifier of the linked service, if any */
			service_id?: string | null;
			/** Stock Keeping Unit code of the product */
			sku?: string | null;
			/** Weight of the item in the account default unit as a numeric string */
			weight?: string | null;
			/** Cost price as a numeric string, or null when the line has no stored cost */
			cost_price?: string | null;
			/** Accounting account code assigned to this line */
			account?: string | null;
			/** Identifier of the project linked to this line */
			project_id?: string | null;
			/** Retention percentage applied to this line as a numeric string */
			retention?: string | null;
			/** Unit of measure for this line item (e.g. kg, units, liters) */
			unit_type?: string | null;
			/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base and posted to account 555. */
			supplied?: boolean | null;
		}> | null;
		/** Internal notes visible only to your team */
		notes?: string | null;
		/** ISO 639-1 language code used for the document */
		language?: string | null;
		/** Date used for accounting purposes, if different from the issue date */
		accounting_date?: string | null;
		/** Timestamp when the document was approved, in Europe/Madrid time with its UTC offset (X-Timezone does not change it) */
		approved_at?: string | null;
		/** Whether the document is still a draft */
		draft?: boolean | null;
		/** User-defined custom fields attached to the document */
		custom_fields?: Array<{
			/** Custom field identifier */
			field?: string | null;
			/** Value stored in the custom field */
			value?: string | null;
		}> | null;
		/** Breakdown of the document subtotal by project, across all its lines */
		projects_summary?: Array<{
			/** Identifier of the project */
			project_id?: string | null;
			/** Subtotal amount allocated to this project, as a decimal string */
			amount?: string | null;
		}> | null;
		/** Identifier of the warehouse associated with this document */
		warehouse_id?: string | null;
		/** DEPRECATED, use shipping_address.type. Shipping display mode: billing, hidden or manual, or the id of an address saved on the contact. */
		shipping?: string | null;
		/** DEPRECATED, use shipping_address. Single-line shipping address text. */
		shipping_data?: string | null;
		/** Structured shipping address for this document. For type billing and contact the address fields come back empty because the data lives on the contact: read it with GET /api/v2/contacts/{contact_id} (bill_address for billing, or the entry of shipping_addresses whose shipping_id equals… */
		shipping_address?: {
			/** Address mode: manual (uses the address fields), billing (the billing address of the contact), hidden (no address displayed) or contact (an address saved on the contact, see contact_address_id) */
			type?: string | null;
			/** Name of the shipping recipient (the given name when family_name is also sent) */
			name?: string | null;
			/** Family name of the shipping recipient */
			family_name?: string | null;
			/** Company or organization of the shipping recipient */
			organization?: string | null;
			/** Primary address line */
			address_line_1?: string | null;
			/** Secondary address line */
			address_line_2?: string | null;
			/** City or locality */
			city?: string | null;
			/** Postal or ZIP code */
			postal_code?: string | null;
			/** State, province, or region */
			province?: string | null;
			/** Country name */
			country?: string | null;
			/** ISO 3166-1 alpha-2 country code */
			country_code?: string | null;
			/** Contact email for shipping */
			email?: string | null;
			/** Contact phone number for shipping */
			phone?: string | null;
			/** Mobile number for shipping */
			mobile?: string | null;
			/** Identifier of an address saved on the contact (shipping_id in the contact shipping_addresses). Required when type is contact */
			contact_address_id?: string | null;
			/** The shipping address as a single line of text */
			full_address?: string | null;
		} | null;
		/** Identifier of the default payment method for this document */
		payment_method_id?: string | null;
		/** Total amount already paid, as a decimal string */
		payments_total?: string | null;
		/** Remaining amount to be paid, as a decimal string */
		payments_pending?: string | null;
		/** Total refunded amount, as a decimal string */
		payments_refunds?: string | null;
		/** Breakdown of individual payments recorded against this document */
		payments_detail?: Array<{
			/** Unique identifier of the payment */
			id?: string | null;
			/** Payment amount as a decimal string */
			amount?: string | null;
			/** Payment date in ISO 8601 format */
			date?: string | null;
			/** Identifier of the treasury account used for this payment */
			bank_id?: string | null;
		}> | null;
		/** Rich-text body content printed on the credit note */
		body?: string | null;
		/** Split payment schedule with individual due dates and amounts */
		multiple_due_dates?: Array<{
			/** Due date for this instalment in ISO 8601 format */
			date?: string | null;
			/** Amount due for this instalment as a decimal string */
			amount?: string | null;
		}> | null;
		/** Expected collection date used for cash-flow forecasting */
		forecast_date?: string | null;
		/** Source document this credit note was created from */
		from?: {
			/** Identifier of the source document */
			id?: string | null;
			/** Type of the source document */
			doc_type?: string | null;
		} | null;
	};
	'creditNotes.getCreditNoteAttachment': FileOutput;
	'creditNotes.getCreditNotePdf': FileOutput;
	'creditNotes.list': {
		items?: Array<{
			/** Unique identifier of the document */
			id?: string | null;
			/** Sequential number assigned to the document */
			document_number?: string | null;
			/** Identifier of the contact associated with this document */
			contact_id?: string | null;
			/** Name of the contact associated with this document */
			contact_name?: string | null;
			/** Free-text description of the document */
			description?: string | null;
			/** Issue date of the document in ISO 8601 format */
			date?: string | null;
			/** Payment due date in ISO 8601 format */
			due_date?: string | null;
			/** Sum of all line amounts before tax and discounts, as a decimal string */
			subtotal?: string | null;
			/** Total discount applied to the document, as a decimal string */
			discount?: string | null;
			/** Final amount including taxes and discounts, as a decimal string */
			total?: string | null;
			/** Total tax amount, as a decimal string */
			tax?: string | null;
			/** ISO 4217 currency code */
			currency?: string | null;
			/** Exchange rate between the document currency and the account currency. The amounts are written in the document currency: divide one by this rate to get it in the account currency. 1 when both are the same or no rate was stored */
			currency_change?: string | null;
			/** Current status of the document */
			status?: string | null;
			/** List of tags attached to the document */
			tags?: Array<string> | null;
			/** Identifier of the pipeline stage assigned to this document. Null when no stage is assigned or the document type does not support pipelines (purchase shipments, purchase refunds) */
			pipeline_id?: string | null;
			/** Line items included in the document */
			lines?: Array<{
				/** Unique identifier of the line item */
				line_id?: string | null;
				/** Name or title of the line item */
				name?: string | null;
				/** Detailed description of the line item */
				description?: string | null;
				/** Unit price as a numeric string */
				price?: string | null;
				/** Quantity of units as a numeric string */
				units?: string | null;
				/** Discount percentage applied to this line as a numeric string */
				discount?: string | null;
				/** Primary tax percentage applied to this line as a numeric string */
				tax?: string | null;
				/** List of tax identifiers applied to this line */
				taxes?: Array<string> | null;
				/** Tags attached to this line item */
				tags?: Array<string> | null;
				/** Identifier of the linked product, if any */
				product_id?: string | null;
				/** Identifier of the product variant, if any */
				variant_id?: string | null;
				/** Identifier of the linked service, if any */
				service_id?: string | null;
				/** Stock Keeping Unit code of the product */
				sku?: string | null;
				/** Weight of the item in the account default unit as a numeric string */
				weight?: string | null;
				/** Cost price as a numeric string, or null when the line has no stored cost */
				cost_price?: string | null;
				/** Accounting account code assigned to this line */
				account?: string | null;
				/** Identifier of the project linked to this line */
				project_id?: string | null;
				/** Retention percentage applied to this line as a numeric string */
				retention?: string | null;
				/** Unit of measure for this line item (e.g. kg, units, liters) */
				unit_type?: string | null;
				/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base and posted to account 555. */
				supplied?: boolean | null;
			}> | null;
			/** Identifier of the default payment method for this credit note */
			payment_method_id?: string | null;
			/** Total amount already paid, as a decimal string */
			payments_total?: string | null;
			/** Remaining amount to be paid, as a decimal string */
			payments_pending?: string | null;
		}> | null;
		has_more?: boolean | null;
		/** Opaque cursor to pass as ?cursor= to fetch the next page. Null on the last page. */
		cursor?: string | null;
	};
	'creditNotes.listCreditNoteAttachments': {
		items?: Array<Record<string, HoldedJsonValue>> | null;
		cursor?: string | null;
		has_more?: boolean | null;
	};
	'creditNotes.send': {
		/** Confirmation status */
		status?: string | null;
	};
	'creditNotes.setCreditNotePipeline': {
		/** Confirmation status */
		status?: string | null;
	};
	'creditNotes.update': {
		id?: string | null;
	};
	'crmFunnels.create': {
		id?: string | null;
	};
	'crmFunnels.delete': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'crmFunnels.get': HoldedFunnelApiDto;
	'crmFunnels.list': {
		items?: Array<HoldedFunnelApiDto> | null;
		/** Whether there are more items on the next page */
		has_more?: boolean | null;
		/** Opaque cursor to pass as ?cursor= to fetch the next page. Null on the last page. */
		cursor?: string | null;
	};
	'crmFunnels.update': {
		id?: string | null;
	};
	'deals.createCrm': {
		id?: string | null;
	};
	'deals.createCrmDealActivity': {
		id?: string | null;
	};
	'deals.createCrmDealNote': {
		id?: string | null;
	};
	'deals.deleteCrm': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'deals.deleteCrmDealActivity': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'deals.deleteCrmDealNote': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'deals.getCrm': {
		/** Unique identifier of the deal */
		id?: string | null;
		/** Name of the deal */
		name?: string | null;
		/** Identifier of the funnel the deal is in */
		funnel_id?: string | null;
		/** Identifier of the stage of the funnel the deal is in */
		stage_id?: string | null;
		/** Where the deal stands: 'open' while it is being worked, 'won' once closed with a sale, 'lost' once closed without one. */
		status?: string | null;
		/** Expected value of the deal as a decimal string, in `currency`; null when it has none */
		amount?: string | null;
		/** ISO 4217 currency code of `amount`; null when the deal has no amount */
		currency?: string | null;
		/** Date the deal is expected to close, in ISO 8601; null when not set */
		expected_close_date?: string | null;
		/** User in charge of the deal; null when it has none */
		owner?: {
			/** Identifier of the user */
			id?: string | null;
			/** Name of the user */
			name?: string | null;
		} | null;
		/** Identifier of the user who created the deal; null when unknown */
		creator_id?: string | null;
		/** Contact of the deal that is a person; null when it has none */
		person?: {
			/** Identifier of the contact */
			id?: string | null;
			/** Name of the contact; null when it cannot be read */
			name?: string | null;
		} | null;
		/** Contact of the deal that is a company; null when it has none */
		company?: {
			/** Identifier of the contact */
			id?: string | null;
			/** Name of the contact; null when it cannot be read */
			name?: string | null;
		} | null;
		/** Tags of the deal */
		tags?: Array<string> | null;
		/** Whether the deal is marked as hot */
		hot?: boolean | null;
		/** Probability, from 0 to 100, that the deal is won when it differs from its stage; null when it follows its stage */
		probability?: number | null;
		/** Reason the deal was lost with, one of `lost_reasons` of its funnel; null unless it is lost */
		lost_reason_id?: string | null;
		/** Free note on why the deal was lost; null when there is none */
		lost_note?: string | null;
		/** When the deal was won or lost, in ISO 8601; null while it is open */
		closed_at?: string | null;
		/** When the deal was created, in ISO 8601 */
		created_at?: string | null;
		/** When the deal entered its current stage, in ISO 8601 */
		stage_entered_at?: string | null;
		/** Whether the deal is open and has had no activity for longer than its funnel allows */
		is_rotting?: boolean | null;
		/** Values of the custom fields of the deal, by field id: the `custom_fields` of its funnel and its `own_custom_fields`. It can also hold values of fields the funnel no longer has or has disabled; a write takes them back unchanged as `{field, value}` entries or clears them with null. A checkbox… */
		custom_fields?: Record<string, string | Array<string>> | null;
		/** Custom fields of the deal itself, beyond those of its funnel */
		own_custom_fields?: Array<{
			/** Identifier of the field, the key of its value in `custom_fields` */
			id?: string | null;
			/** Name of the field */
			name?: string | null;
			/** Type of the field */
			type?: string | null;
			/** Options of a select, radio or checkbox field; empty for any other */
			options?: Array<string> | null;
		}> | null;
	};
	'deals.getCrmDealActivity': {
		/** Unique identifier of the activity */
		id?: string | null;
		/** Title of the activity */
		title?: string | null;
		/** Key of the activity type configured in the account (for example `call` or `meeting`); null when it has none */
		type_key?: string | null;
		/** When the activity starts, in ISO 8601 */
		start_date_time?: string | null;
		/** When the activity ends, in ISO 8601; null when it has no end */
		end_date_time?: string | null;
		/** Whether the activity takes whole days */
		all_day?: boolean | null;
		/** Whether the activity is `done` or still `pending` */
		status?: string | null;
		/** User in charge of the activity; null when it has none or is no longer a user of the account */
		owner?: {
			/** Identifier of the user */
			id?: string | null;
			/** Name of the user */
			name?: string | null;
		} | null;
		/** Contact of the activity; null when it has none */
		contact?: {
			/** Identifier of the contact */
			id?: string | null;
			/** Name of the contact */
			name?: string | null;
		} | null;
		/** Identifier of the deal the activity belongs to */
		deal_id?: string | null;
		/** Where the activity takes place; null when not set */
		location?: string | null;
		/** Notes of the activity, as sanitized HTML (plain text comes back one paragraph per line); null when it has none */
		notes?: string | null;
	};
	'deals.listCrmDealActivities': {
		items?: Array<{
			/** Unique identifier of the activity */
			id?: string | null;
			/** Title of the activity */
			title?: string | null;
			/** Key of the activity type configured in the account (for example `call` or `meeting`); null when it has none */
			type_key?: string | null;
			/** When the activity starts, in ISO 8601 */
			start_date_time?: string | null;
			/** When the activity ends, in ISO 8601; null when it has no end */
			end_date_time?: string | null;
			/** Whether the activity takes whole days */
			all_day?: boolean | null;
			/** Whether the activity is `done` or still `pending` */
			status?: string | null;
			/** User in charge of the activity; null when it has none or is no longer a user of the account */
			owner?: {
				/** Identifier of the user */
				id?: string | null;
				/** Name of the user */
				name?: string | null;
			} | null;
			/** Contact of the activity; null when it has none */
			contact?: {
				/** Identifier of the contact */
				id?: string | null;
				/** Name of the contact */
				name?: string | null;
			} | null;
			/** Identifier of the deal the activity belongs to */
			deal_id?: string | null;
			/** Where the activity takes place; null when not set */
			location?: string | null;
			/** Notes of the activity, as sanitized HTML (plain text comes back one paragraph per line); null when it has none */
			notes?: string | null;
		}> | null;
		/** Whether there are more items on the next page */
		has_more?: boolean | null;
		/** Opaque cursor to pass as ?cursor= to fetch the next page. Null on the last page. */
		cursor?: string | null;
	};
	'deals.listCrmDealNotes': {
		items?: Array<{
			/** Unique identifier of the note */
			id?: string | null;
			/** Text of the note */
			body?: string | null;
			/** User who wrote the note */
			author?: {
				/** Identifier of the user */
				id?: string | null;
				/** Name of the user */
				name?: string | null;
			} | null;
			/** Whether the note is pinned to the top of the deal */
			pinned?: boolean | null;
			/** When the note was written, in ISO 8601 */
			created_at?: string | null;
			/** When the note was last edited, in ISO 8601; null when it was never edited */
			updated_at?: string | null;
		}> | null;
		/** Whether there are more items on the next page */
		has_more?: boolean | null;
		/** Opaque cursor to pass as ?cursor= to fetch the next page. Null on the last page. */
		cursor?: string | null;
	};
	'deals.listCrmDeals': {
		items?: Array<{
			/** Unique identifier of the deal */
			id?: string | null;
			/** Name of the deal */
			name?: string | null;
			/** Identifier of the funnel the deal is in */
			funnel_id?: string | null;
			/** Identifier of the stage of the funnel the deal is in */
			stage_id?: string | null;
			/** Where the deal stands: 'open' while it is being worked, 'won' once closed with a sale, 'lost' once closed without one. */
			status?: string | null;
			/** Expected value of the deal as a decimal string, in `currency`; null when it has none */
			amount?: string | null;
			/** ISO 4217 currency code of `amount`; null when the deal has no amount */
			currency?: string | null;
			/** Date the deal is expected to close, in ISO 8601; null when not set */
			expected_close_date?: string | null;
			/** User in charge of the deal; null when it has none */
			owner?: {
				/** Identifier of the user */
				id?: string | null;
				/** Name of the user */
				name?: string | null;
			} | null;
			/** Identifier of the user who created the deal; null when unknown */
			creator_id?: string | null;
			/** Contact of the deal that is a person; null when it has none */
			person?: {
				/** Identifier of the contact */
				id?: string | null;
				/** Name of the contact; null when it cannot be read */
				name?: string | null;
			} | null;
			/** Contact of the deal that is a company; null when it has none */
			company?: {
				/** Identifier of the contact */
				id?: string | null;
				/** Name of the contact; null when it cannot be read */
				name?: string | null;
			} | null;
			/** Tags of the deal */
			tags?: Array<string> | null;
			/** Whether the deal is marked as hot */
			hot?: boolean | null;
			/** Probability, from 0 to 100, that the deal is won when it differs from its stage; null when it follows its stage */
			probability?: number | null;
			/** Reason the deal was lost with, one of `lost_reasons` of its funnel; null unless it is lost */
			lost_reason_id?: string | null;
			/** Free note on why the deal was lost; null when there is none */
			lost_note?: string | null;
			/** When the deal was won or lost, in ISO 8601; null while it is open */
			closed_at?: string | null;
			/** When the deal was created, in ISO 8601 */
			created_at?: string | null;
			/** When the deal entered its current stage, in ISO 8601 */
			stage_entered_at?: string | null;
			/** Whether the deal is open and has had no activity for longer than its funnel allows */
			is_rotting?: boolean | null;
			/** Values of the custom fields of the deal, by field id: the `custom_fields` of its funnel and its `own_custom_fields`. It can also hold values of fields the funnel no longer has or has disabled; a write takes them back unchanged as `{field, value}` entries or clears them with null. A checkbox… */
			custom_fields?: Record<string, string | Array<string>> | null;
			/** Custom fields of the deal itself, beyond those of its funnel */
			own_custom_fields?: Array<{
				/** Identifier of the field, the key of its value in `custom_fields` */
				id?: string | null;
				/** Name of the field */
				name?: string | null;
				/** Type of the field */
				type?: string | null;
				/** Options of a select, radio or checkbox field; empty for any other */
				options?: Array<string> | null;
			}> | null;
		}> | null;
		/** Whether there are more items on the next page */
		has_more?: boolean | null;
		/** Opaque cursor to pass as ?cursor= to fetch the next page. Null on the last page. */
		cursor?: string | null;
	};
	'deals.loseCrm': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'deals.moveCrmDealToStage': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'deals.reopenCrm': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'deals.setCrmDealActivityStatus': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'deals.updateCrm': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'deals.updateCrmDealActivity': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'deals.updateCrmDealNote': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'deals.winCrm': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'developers.getUsage': HoldedUsageApiDto;
	'developers.getUsageByType': HoldedUsageApiDto;
	'documents.convert': {
		id?: string | null;
	};
	'employeeShifts.getNext': {
		next_shift?: HoldedNextEmployeeShiftApiDto | null;
	};
	'employeeShifts.list': {
		items?: Array<HoldedEmployeeShiftDayApiDto> | null;
		/** Always null — this endpoint is not paginated, from/to already bound the result to a date range. */
		cursor?: string | null;
		/** Always false — this endpoint is not paginated. */
		has_more?: boolean | null;
	};
	'employeeTimeTracking.clockIn': {
		id?: string | null;
	};
	'employeeTimeTracking.clockOut': {
		id?: string | null;
	};
	'employeeTimeTracking.createEmployeeTime': {
		id?: string | null;
	};
	'employeeTimeTracking.deleteEmployeeTime': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'employeeTimeTracking.getEmployeeTime': HoldedEmployeeTimeApiDto;
	'employeeTimeTracking.listAllEmployeeTimes': {
		items?: Array<HoldedEmployeeTimeApiDto> | null;
		/** Whether there are more items on the next page */
		has_more?: boolean | null;
		/** Opaque cursor to pass as ?cursor= to fetch the next page. Null on the last page. */
		cursor?: string | null;
	};
	'employeeTimeTracking.listEmployeeTimes': {
		items?: Array<HoldedEmployeeTimeApiDto> | null;
		/** Whether there are more items on the next page */
		has_more?: boolean | null;
		/** Opaque cursor to pass as ?cursor= to fetch the next page. Null on the last page. */
		cursor?: string | null;
	};
	'employeeTimeTracking.pause': {
		id?: string | null;
	};
	'employeeTimeTracking.unpause': {
		id?: string | null;
	};
	'employeeTimeTracking.updateEmployeeTime': {
		id?: string | null;
	};
	'employees.create': {
		id?: string | null;
	};
	'employees.delete': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'employees.get': HoldedEmployeeApiDto;
	'employees.getEmployeeContract': Record<string, HoldedJsonValue>;
	'employees.list': {
		items?: Array<HoldedEmployeeApiDto> | null;
		/** Whether there are more items on the next page */
		has_more?: boolean | null;
		/** Opaque cursor to pass as ?cursor= to fetch the next page. Null on the last page. */
		cursor?: string | null;
	};
	'employees.update': {
		id?: string | null;
	};
	'employees.updateEmployeeContract': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'estimates.accept': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'estimates.approve': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'estimates.attachEstimateFile': {
		id?: string | null;
	};
	'estimates.create': {
		id?: string | null;
	};
	'estimates.delete': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'estimates.get': {
		/** Unique identifier of the document */
		id?: string | null;
		/** Sequential number assigned to the document */
		document_number?: string | null;
		/** Identifier of the contact associated with this document */
		contact_id?: string | null;
		/** Name of the contact associated with this document */
		contact_name?: string | null;
		/** Free-text description of the document */
		description?: string | null;
		/** Issue date of the document in ISO 8601 format */
		date?: string | null;
		/** Payment due date in ISO 8601 format */
		due_date?: string | null;
		/** Sum of all line amounts before tax and discounts, as a decimal string */
		subtotal?: string | null;
		/** Total discount applied to the document, as a decimal string */
		discount?: string | null;
		/** Final amount including taxes and discounts, as a decimal string */
		total?: string | null;
		/** Total tax amount, as a decimal string */
		tax?: string | null;
		/** ISO 4217 currency code */
		currency?: string | null;
		/** Exchange rate between the document currency and the account currency. The amounts are written in the document currency: divide one by this rate to get it in the account currency. 1 when both are the same or no rate was stored */
		currency_change?: string | null;
		/** Current status of the document */
		status?: string | null;
		/** List of tags attached to the document */
		tags?: Array<string> | null;
		/** Identifier of the pipeline stage assigned to this document. Null when no stage is assigned or the document type does not support pipelines (purchase shipments, purchase refunds) */
		pipeline_id?: string | null;
		/** Line items included in the document */
		lines?: Array<{
			/** Unique identifier of the line item */
			line_id?: string | null;
			/** Name or title of the line item */
			name?: string | null;
			/** Detailed description of the line item */
			description?: string | null;
			/** Unit price as a numeric string */
			price?: string | null;
			/** Quantity of units as a numeric string */
			units?: string | null;
			/** Discount percentage applied to this line as a numeric string */
			discount?: string | null;
			/** Primary tax percentage applied to this line as a numeric string */
			tax?: string | null;
			/** List of tax identifiers applied to this line */
			taxes?: Array<string> | null;
			/** Tags attached to this line item */
			tags?: Array<string> | null;
			/** Identifier of the linked product, if any */
			product_id?: string | null;
			/** Identifier of the product variant, if any */
			variant_id?: string | null;
			/** Identifier of the linked service, if any */
			service_id?: string | null;
			/** Stock Keeping Unit code of the product */
			sku?: string | null;
			/** Weight of the item in the account default unit as a numeric string */
			weight?: string | null;
			/** Cost price as a numeric string, or null when the line has no stored cost */
			cost_price?: string | null;
			/** Accounting account code assigned to this line */
			account?: string | null;
			/** Identifier of the project linked to this line */
			project_id?: string | null;
			/** Retention percentage applied to this line as a numeric string */
			retention?: string | null;
			/** Unit of measure for this line item (e.g. kg, units, liters) */
			unit_type?: string | null;
			/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base and posted to account 555. */
			supplied?: boolean | null;
		}> | null;
		/** Internal notes visible only to your team */
		notes?: string | null;
		/** ISO 639-1 language code used for the document */
		language?: string | null;
		/** Date used for accounting purposes, if different from the issue date */
		accounting_date?: string | null;
		/** Timestamp when the document was approved, in Europe/Madrid time with its UTC offset (X-Timezone does not change it) */
		approved_at?: string | null;
		/** Whether the document is still a draft */
		draft?: boolean | null;
		/** User-defined custom fields attached to the document */
		custom_fields?: Array<{
			/** Custom field identifier */
			field?: string | null;
			/** Value stored in the custom field */
			value?: string | null;
		}> | null;
		/** Breakdown of the document subtotal by project, across all its lines */
		projects_summary?: Array<{
			/** Identifier of the project */
			project_id?: string | null;
			/** Subtotal amount allocated to this project, as a decimal string */
			amount?: string | null;
		}> | null;
		/** Identifier of the warehouse associated with this document */
		warehouse_id?: string | null;
		/** DEPRECATED, use shipping_address.type. Shipping display mode: billing, hidden or manual, or the id of an address saved on the contact. */
		shipping?: string | null;
		/** DEPRECATED, use shipping_address. Single-line shipping address text. */
		shipping_data?: string | null;
		/** Structured shipping address for this document. For type billing and contact the address fields come back empty because the data lives on the contact: read it with GET /api/v2/contacts/{contact_id} (bill_address for billing, or the entry of shipping_addresses whose shipping_id equals… */
		shipping_address?: {
			/** Address mode: manual (uses the address fields), billing (the billing address of the contact), hidden (no address displayed) or contact (an address saved on the contact, see contact_address_id) */
			type?: string | null;
			/** Name of the shipping recipient (the given name when family_name is also sent) */
			name?: string | null;
			/** Family name of the shipping recipient */
			family_name?: string | null;
			/** Company or organization of the shipping recipient */
			organization?: string | null;
			/** Primary address line */
			address_line_1?: string | null;
			/** Secondary address line */
			address_line_2?: string | null;
			/** City or locality */
			city?: string | null;
			/** Postal or ZIP code */
			postal_code?: string | null;
			/** State, province, or region */
			province?: string | null;
			/** Country name */
			country?: string | null;
			/** ISO 3166-1 alpha-2 country code */
			country_code?: string | null;
			/** Contact email for shipping */
			email?: string | null;
			/** Contact phone number for shipping */
			phone?: string | null;
			/** Mobile number for shipping */
			mobile?: string | null;
			/** Identifier of an address saved on the contact (shipping_id in the contact shipping_addresses). Required when type is contact */
			contact_address_id?: string | null;
			/** The shipping address as a single line of text */
			full_address?: string | null;
		} | null;
		/** Source document this estimate was created from */
		from?: {
			/** Identifier of the source document */
			id?: string | null;
			/** Type of the source document */
			doc_type?: string | null;
		} | null;
	};
	'estimates.getEstimateAttachment': FileOutput;
	'estimates.getEstimatePdf': FileOutput;
	'estimates.list': {
		items?: Array<{
			/** Unique identifier of the document */
			id?: string | null;
			/** Sequential number assigned to the document */
			document_number?: string | null;
			/** Identifier of the contact associated with this document */
			contact_id?: string | null;
			/** Name of the contact associated with this document */
			contact_name?: string | null;
			/** Free-text description of the document */
			description?: string | null;
			/** Issue date of the document in ISO 8601 format */
			date?: string | null;
			/** Payment due date in ISO 8601 format */
			due_date?: string | null;
			/** Sum of all line amounts before tax and discounts, as a decimal string */
			subtotal?: string | null;
			/** Total discount applied to the document, as a decimal string */
			discount?: string | null;
			/** Final amount including taxes and discounts, as a decimal string */
			total?: string | null;
			/** Total tax amount, as a decimal string */
			tax?: string | null;
			/** ISO 4217 currency code */
			currency?: string | null;
			/** Exchange rate between the document currency and the account currency. The amounts are written in the document currency: divide one by this rate to get it in the account currency. 1 when both are the same or no rate was stored */
			currency_change?: string | null;
			/** Current status of the document */
			status?: string | null;
			/** List of tags attached to the document */
			tags?: Array<string> | null;
			/** Identifier of the pipeline stage assigned to this document. Null when no stage is assigned or the document type does not support pipelines (purchase shipments, purchase refunds) */
			pipeline_id?: string | null;
			/** Line items included in the document */
			lines?: Array<{
				/** Unique identifier of the line item */
				line_id?: string | null;
				/** Name or title of the line item */
				name?: string | null;
				/** Detailed description of the line item */
				description?: string | null;
				/** Unit price as a numeric string */
				price?: string | null;
				/** Quantity of units as a numeric string */
				units?: string | null;
				/** Discount percentage applied to this line as a numeric string */
				discount?: string | null;
				/** Primary tax percentage applied to this line as a numeric string */
				tax?: string | null;
				/** List of tax identifiers applied to this line */
				taxes?: Array<string> | null;
				/** Tags attached to this line item */
				tags?: Array<string> | null;
				/** Identifier of the linked product, if any */
				product_id?: string | null;
				/** Identifier of the product variant, if any */
				variant_id?: string | null;
				/** Identifier of the linked service, if any */
				service_id?: string | null;
				/** Stock Keeping Unit code of the product */
				sku?: string | null;
				/** Weight of the item in the account default unit as a numeric string */
				weight?: string | null;
				/** Cost price as a numeric string, or null when the line has no stored cost */
				cost_price?: string | null;
				/** Accounting account code assigned to this line */
				account?: string | null;
				/** Identifier of the project linked to this line */
				project_id?: string | null;
				/** Retention percentage applied to this line as a numeric string */
				retention?: string | null;
				/** Unit of measure for this line item (e.g. kg, units, liters) */
				unit_type?: string | null;
				/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base and posted to account 555. */
				supplied?: boolean | null;
			}> | null;
		}> | null;
		has_more?: boolean | null;
		/** Opaque cursor to pass as ?cursor= to fetch the next page. Null on the last page. */
		cursor?: string | null;
	};
	'estimates.listEstimateAttachments': {
		items?: Array<Record<string, HoldedJsonValue>> | null;
		cursor?: string | null;
		has_more?: boolean | null;
	};
	'estimates.reject': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'estimates.send': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'estimates.setEstimatePipeline': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'estimates.update': {
		id?: string | null;
	};
	'events.create': {
		id?: string | null;
	};
	'events.delete': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'events.get': HoldedEventApiDto;
	'events.list': {
		items?: Array<HoldedEventApiDto> | null;
		cursor?: string | null;
		has_more?: boolean | null;
	};
	'events.update': {
		id?: string | null;
	};
	'expenseAccounts.createExpensesAccount': {
		id?: string | null;
	};
	'expenseAccounts.deleteExpensesAccount': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'expenseAccounts.getExpensesAccount': {
		/** Unique identifier of the accounting account */
		id?: string | null;
		/** Display name of the accounting account */
		name?: string | null;
		/** Hex color code used in the UI */
		color?: string | null;
		/** Numeric accounting code from the chart of accounts */
		account_num?: number | null;
		/** Whether the account is archived */
		archived?: boolean | null;
		/** Description of the accounting account */
		description?: string | null;
	};
	'expenseAccounts.list': {
		items?: Array<{
			/** Unique identifier of the accounting account */
			id?: string | null;
			/** Display name of the accounting account */
			name?: string | null;
			/** Hex color code used in the UI */
			color?: string | null;
			/** Numeric accounting code from the chart of accounts */
			account_num?: number | null;
			/** Whether the account is archived */
			archived?: boolean | null;
			/** Description of the accounting account */
			description?: string | null;
		}> | null;
	};
	'expenseAccounts.updateExpensesAccount': {
		id?: string | null;
	};
	'funnels.createCrm': {
		id?: string | null;
	};
	'funnels.deleteCrm': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'funnels.getCrm': {
		/** Unique identifier of the funnel */
		id?: string | null;
		/** Name of the funnel */
		name?: string | null;
		/** Identifier of the user who owns the funnel; null for funnels that have no owner */
		owner_id?: string | null;
		/** Days without activity after which an open deal is flagged as rotting; null when the funnel does not flag them */
		rotting_days?: number | null;
		/** Stages of the funnel, in order */
		stages?: Array<{
			/** Unique identifier of the stage */
			id?: string | null;
			/** Name of the stage */
			name?: string | null;
			/** Probability, from 0 to 100, that a deal in this stage is won */
			probability?: number | null;
			/** Description of the stage; empty when it has none */
			description?: string | null;
			/** Color of the stage; null when it has none */
			color?: string | null;
		}> | null;
		/** Users that reach the funnel besides its owner and the owners and admins of the account */
		members?: Array<{
			/** Identifier of the user */
			id?: string | null;
			/** Name of the user */
			name?: string | null;
		}> | null;
		/** Reasons a deal of this funnel can be marked as lost with: the ones every funnel has and the ones of this funnel */
		lost_reasons?: Array<{
			/** Identifier to send as `lost_reason_id` */
			id?: string | null;
			/** Name of the reason */
			label?: string | null;
			/** Whether every funnel has this reason */
			is_system?: boolean | null;
		}> | null;
		/** When the funnel was archived, in ISO 8601; null while it is active */
		archived_at?: string | null;
		/** Custom fields the deals of the funnel can hold: its own and those of the account. Their `id` is the key of the value in the `custom_fields` of a deal */
		custom_fields?: Array<{
			/** Identifier of the field */
			id?: string | null;
			/** Name of the field */
			name?: string | null;
			/** Type of the field */
			type?: string | null;
			/** Options of a select, radio or checkbox field; empty for any other */
			options?: Array<string> | null;
			/** Whether the field belongs to the account rather than to the funnel */
			is_inherited?: boolean | null;
			/** Whether the deals of the funnel use it; a disabled field takes no new values */
			is_enabled?: boolean | null;
		}> | null;
	};
	'funnels.listCrmFunnels': {
		items?: Array<{
			/** Unique identifier of the funnel */
			id?: string | null;
			/** Name of the funnel */
			name?: string | null;
			/** Identifier of the user who owns the funnel; null for funnels that have no owner */
			owner_id?: string | null;
			/** Days without activity after which an open deal is flagged as rotting; null when the funnel does not flag them */
			rotting_days?: number | null;
			/** Stages of the funnel, in order */
			stages?: Array<{
				/** Unique identifier of the stage */
				id?: string | null;
				/** Name of the stage */
				name?: string | null;
				/** Probability, from 0 to 100, that a deal in this stage is won */
				probability?: number | null;
				/** Description of the stage; empty when it has none */
				description?: string | null;
				/** Color of the stage; null when it has none */
				color?: string | null;
			}> | null;
			/** Users that reach the funnel besides its owner and the owners and admins of the account */
			members?: Array<{
				/** Identifier of the user */
				id?: string | null;
				/** Name of the user */
				name?: string | null;
			}> | null;
			/** Reasons a deal of this funnel can be marked as lost with: the ones every funnel has and the ones of this funnel */
			lost_reasons?: Array<{
				/** Identifier to send as `lost_reason_id` */
				id?: string | null;
				/** Name of the reason */
				label?: string | null;
				/** Whether every funnel has this reason */
				is_system?: boolean | null;
			}> | null;
			/** When the funnel was archived, in ISO 8601; null while it is active */
			archived_at?: string | null;
			/** Custom fields the deals of the funnel can hold: its own and those of the account. Their `id` is the key of the value in the `custom_fields` of a deal */
			custom_fields?: Array<{
				/** Identifier of the field */
				id?: string | null;
				/** Name of the field */
				name?: string | null;
				/** Type of the field */
				type?: string | null;
				/** Options of a select, radio or checkbox field; empty for any other */
				options?: Array<string> | null;
				/** Whether the field belongs to the account rather than to the funnel */
				is_inherited?: boolean | null;
				/** Whether the deals of the funnel use it; a disabled field takes no new values */
				is_enabled?: boolean | null;
			}> | null;
		}> | null;
		/** Whether there are more items on the next page */
		has_more?: boolean | null;
		/** Opaque cursor to pass as ?cursor= to fetch the next page. Null on the last page. */
		cursor?: string | null;
	};
	'funnels.updateCrm': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'inbox.attach': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'inbox.delete': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'inbox.downloadInboxFile': FileOutput;
	'inbox.export': {
		/** Identifier of the created document */
		id?: string | null;
		/** Whether the document was created as a draft and still has to be approved */
		draft?: boolean | null;
	};
	'inbox.get': {
		/** Unique identifier of the incoming document */
		id?: string | null;
		/** Current status */
		status?: string | null;
		/** Origin metadata */
		origin?: {
			id?: string | null;
			name?: string | null;
			type?: string | null;
			source?: string | null;
		} | null;
		/** Document number extracted from the file */
		document_number?: string | null;
		/** Document type */
		type?: string | null;
		/** Linked document outcome if the document has been processed */
		outcome?: {
			documentId?: string | null;
			documentNumber?: string | null;
			type?: string | null;
			isDraft?: boolean | null;
			exportedAt?: string | null;
			/** True if the incoming document was attached to an existing document (as opposed to creating a new one) */
			attached?: boolean | null;
			/** True if the document was created but its payment could not be registered */
			paymentFailed?: boolean | null;
		} | null;
		/** Creation date in ISO 8601 format */
		date?: string | null;
		/** Name of the associated contact */
		contact_name?: string | null;
		/** Total amount as decimal string */
		total?: string | null;
		/** Primary file associated with the document */
		file?: {
			filename?: string | null;
			path?: string | null;
		} | null;
		/** Thumbnail URL (reserved for future use) */
		thumbnail?: string | null;
		/** Certified digitization signature file */
		signature?: {
			filename?: string | null;
			path?: string | null;
		} | null;
		/** Date the document was scanned (ISO 8601) */
		scanned_at?: string | null;
		/** Date the document was first seen (ISO 8601) */
		seen_at?: string | null;
		/** List of error codes if the scan failed */
		errors?: Array<string> | null;
		/** Draft metadata extracted from the document */
		draft?: {
			description?: string | null;
		} | null;
	};
	'inbox.list': {
		items?: Array<{
			/** Unique identifier of the incoming document */
			id?: string | null;
			/** Current status */
			status?: string | null;
			/** Origin metadata */
			origin?: {
				id?: string | null;
				name?: string | null;
				type?: string | null;
				source?: string | null;
			} | null;
			/** Document number extracted from the file */
			document_number?: string | null;
			/** Document type */
			type?: string | null;
			/** Linked document outcome if the document has been processed */
			outcome?: {
				documentId?: string | null;
				documentNumber?: string | null;
				type?: string | null;
				isDraft?: boolean | null;
				exportedAt?: string | null;
				/** True if the incoming document was attached to an existing document (as opposed to creating a new one) */
				attached?: boolean | null;
				/** True if the document was created but its payment could not be registered */
				paymentFailed?: boolean | null;
			} | null;
			/** Creation date in ISO 8601 format */
			date?: string | null;
			/** Name of the associated contact */
			contact_name?: string | null;
			/** Total amount as decimal string */
			total?: string | null;
			/** Primary file associated with the document */
			file?: {
				filename?: string | null;
				path?: string | null;
			} | null;
			/** Thumbnail URL (reserved for future use) */
			thumbnail?: string | null;
			/** Certified digitization signature file */
			signature?: {
				filename?: string | null;
				path?: string | null;
			} | null;
			/** Date the document was scanned (ISO 8601) */
			scanned_at?: string | null;
			/** Date the document was first seen (ISO 8601) */
			seen_at?: string | null;
			/** List of error codes if the scan failed */
			errors?: Array<string> | null;
			/** Draft metadata extracted from the document */
			draft?: {
				description?: string | null;
			} | null;
		}> | null;
		cursor?: string | null;
		has_more?: boolean | null;
	};
	'inbox.previewInboxFile': FileOutput;
	'inbox.update': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'inbox.upload': {
		/** Unique identifier of the incoming document */
		id?: string | null;
		/** Current status */
		status?: string | null;
		/** Origin metadata */
		origin?: {
			id?: string | null;
			name?: string | null;
			type?: string | null;
			source?: string | null;
		} | null;
		/** Document number extracted from the file */
		document_number?: string | null;
		/** Document type */
		type?: string | null;
		/** Linked document outcome if the document has been processed */
		outcome?: {
			documentId?: string | null;
			documentNumber?: string | null;
			type?: string | null;
			isDraft?: boolean | null;
			exportedAt?: string | null;
			/** True if the incoming document was attached to an existing document (as opposed to creating a new one) */
			attached?: boolean | null;
			/** True if the document was created but its payment could not be registered */
			paymentFailed?: boolean | null;
		} | null;
		/** Creation date in ISO 8601 format */
		date?: string | null;
		/** Name of the associated contact */
		contact_name?: string | null;
		/** Total amount as decimal string */
		total?: string | null;
		/** Primary file associated with the document */
		file?: {
			filename?: string | null;
			path?: string | null;
		} | null;
		/** Thumbnail URL (reserved for future use) */
		thumbnail?: string | null;
		/** Certified digitization signature file */
		signature?: {
			filename?: string | null;
			path?: string | null;
		} | null;
		/** Date the document was scanned (ISO 8601) */
		scanned_at?: string | null;
		/** Date the document was first seen (ISO 8601) */
		seen_at?: string | null;
		/** List of error codes if the scan failed */
		errors?: Array<string> | null;
		/** Draft metadata extracted from the document */
		draft?: {
			description?: string | null;
		} | null;
	};
	'invoices.approve': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'invoices.attachInvoiceFile': {
		id?: string | null;
	};
	'invoices.bulkApprove':
		| {
				/** Human-readable summary */
				message?: string | null;
				/** Failed document ids (with any reason produced) */
				errors?: Array<string> | null;
				/** Invoices approved (or already approved) */
				success_count?: number | null;
				/** Invoices attempted in this request */
				total_count?: number | null;
				/** Present and true when more invoices matched than the per-call limit; narrow the filter to approve the rest */
				truncated?: boolean | null;
		  }
		| {
				/** Holded accepted the call; it answered with no body. */ success: true;
		  };
	'invoices.bulkCancel':
		| {
				/** Human-readable description of the partial failure */
				message?: string | null;
		  }
		| {
				/** Holded accepted the call; it answered with no body. */ success: true;
		  };
	'invoices.bulkDelete': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'invoices.cancel': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'invoices.create': {
		id?: string | null;
	};
	'invoices.createInvoicePayment': {
		/** Status of the document after the payment: `completed` once nothing is pending, `partial` while part is; a document in another state (e.g. `cancelled`) keeps it. */
		status?: string | null;
	};
	'invoices.delete': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'invoices.findInvoicesByDocumentNumber': {
		items?: Array<{
			/** Unique identifier of the document */
			id?: string | null;
			/** Sequential number assigned to the document */
			document_number?: string | null;
			/** Identifier of the contact associated with this document */
			contact_id?: string | null;
			/** Name of the contact associated with this document */
			contact_name?: string | null;
			/** Free-text description of the document */
			description?: string | null;
			/** Issue date of the document in ISO 8601 format */
			date?: string | null;
			/** Payment due date in ISO 8601 format */
			due_date?: string | null;
			/** Sum of all line amounts before tax and discounts, as a decimal string */
			subtotal?: string | null;
			/** Total discount applied to the document, as a decimal string */
			discount?: string | null;
			/** Final amount including taxes and discounts, as a decimal string */
			total?: string | null;
			/** Total tax amount, as a decimal string */
			tax?: string | null;
			/** ISO 4217 currency code */
			currency?: string | null;
			/** Exchange rate between the document currency and the account currency. The amounts are written in the document currency: divide one by this rate to get it in the account currency. 1 when both are the same or no rate was stored */
			currency_change?: string | null;
			/** Current status of the document */
			status?: string | null;
			/** List of tags attached to the document */
			tags?: Array<string> | null;
			/** Identifier of the pipeline stage assigned to this document. Null when no stage is assigned or the document type does not support pipelines (purchase shipments, purchase refunds) */
			pipeline_id?: string | null;
			/** Line items included in the document */
			lines?: Array<{
				/** Unique identifier of the line item */
				line_id?: string | null;
				/** Name or title of the line item */
				name?: string | null;
				/** Detailed description of the line item */
				description?: string | null;
				/** Unit price as a numeric string */
				price?: string | null;
				/** Quantity of units as a numeric string */
				units?: string | null;
				/** Discount percentage applied to this line as a numeric string */
				discount?: string | null;
				/** Primary tax percentage applied to this line as a numeric string */
				tax?: string | null;
				/** List of tax identifiers applied to this line */
				taxes?: Array<string> | null;
				/** Tags attached to this line item */
				tags?: Array<string> | null;
				/** Identifier of the linked product, if any */
				product_id?: string | null;
				/** Identifier of the product variant, if any */
				variant_id?: string | null;
				/** Identifier of the linked service, if any */
				service_id?: string | null;
				/** Stock Keeping Unit code of the product */
				sku?: string | null;
				/** Weight of the item in the account default unit as a numeric string */
				weight?: string | null;
				/** Cost price as a numeric string, or null when the line has no stored cost */
				cost_price?: string | null;
				/** Accounting account code assigned to this line */
				account?: string | null;
				/** Identifier of the project linked to this line */
				project_id?: string | null;
				/** Retention percentage applied to this line as a numeric string */
				retention?: string | null;
				/** Unit of measure for this line item (e.g. kg, units, liters) */
				unit_type?: string | null;
				/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base and posted to account 555. */
				supplied?: boolean | null;
			}> | null;
			/** Identifier of the default payment method for this invoice */
			payment_method_id?: string | null;
			/** Total amount already paid, as a decimal string */
			payments_total?: string | null;
			/** Remaining amount to be paid, as a decimal string */
			payments_pending?: string | null;
		}> | null;
		has_more?: boolean | null;
		/** Opaque cursor to pass as ?cursor= to fetch the next page. Null on the last page. */
		cursor?: string | null;
	};
	'invoices.get': {
		/** Unique identifier of the document */
		id?: string | null;
		/** Sequential number assigned to the document */
		document_number?: string | null;
		/** Identifier of the contact associated with this document */
		contact_id?: string | null;
		/** Name of the contact associated with this document */
		contact_name?: string | null;
		/** Free-text description of the document */
		description?: string | null;
		/** Issue date of the document in ISO 8601 format */
		date?: string | null;
		/** Payment due date in ISO 8601 format */
		due_date?: string | null;
		/** Sum of all line amounts before tax and discounts, as a decimal string */
		subtotal?: string | null;
		/** Total discount applied to the document, as a decimal string */
		discount?: string | null;
		/** Final amount including taxes and discounts, as a decimal string */
		total?: string | null;
		/** Total tax amount, as a decimal string */
		tax?: string | null;
		/** ISO 4217 currency code */
		currency?: string | null;
		/** Exchange rate between the document currency and the account currency. The amounts are written in the document currency: divide one by this rate to get it in the account currency. 1 when both are the same or no rate was stored */
		currency_change?: string | null;
		/** Current status of the document */
		status?: string | null;
		/** List of tags attached to the document */
		tags?: Array<string> | null;
		/** Identifier of the pipeline stage assigned to this document. Null when no stage is assigned or the document type does not support pipelines (purchase shipments, purchase refunds) */
		pipeline_id?: string | null;
		/** Line items included in the document */
		lines?: Array<{
			/** Unique identifier of the line item */
			line_id?: string | null;
			/** Name or title of the line item */
			name?: string | null;
			/** Detailed description of the line item */
			description?: string | null;
			/** Unit price as a numeric string */
			price?: string | null;
			/** Quantity of units as a numeric string */
			units?: string | null;
			/** Discount percentage applied to this line as a numeric string */
			discount?: string | null;
			/** Primary tax percentage applied to this line as a numeric string */
			tax?: string | null;
			/** List of tax identifiers applied to this line */
			taxes?: Array<string> | null;
			/** Tags attached to this line item */
			tags?: Array<string> | null;
			/** Identifier of the linked product, if any */
			product_id?: string | null;
			/** Identifier of the product variant, if any */
			variant_id?: string | null;
			/** Identifier of the linked service, if any */
			service_id?: string | null;
			/** Stock Keeping Unit code of the product */
			sku?: string | null;
			/** Weight of the item in the account default unit as a numeric string */
			weight?: string | null;
			/** Cost price as a numeric string, or null when the line has no stored cost */
			cost_price?: string | null;
			/** Accounting account code assigned to this line */
			account?: string | null;
			/** Identifier of the project linked to this line */
			project_id?: string | null;
			/** Retention percentage applied to this line as a numeric string */
			retention?: string | null;
			/** Unit of measure for this line item (e.g. kg, units, liters) */
			unit_type?: string | null;
			/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base and posted to account 555. */
			supplied?: boolean | null;
		}> | null;
		/** Internal notes visible only to your team */
		notes?: string | null;
		/** ISO 639-1 language code used for the document */
		language?: string | null;
		/** Date used for accounting purposes, if different from the issue date */
		accounting_date?: string | null;
		/** Timestamp when the document was approved, in Europe/Madrid time with its UTC offset (X-Timezone does not change it) */
		approved_at?: string | null;
		/** Whether the document is still a draft */
		draft?: boolean | null;
		/** User-defined custom fields attached to the document */
		custom_fields?: Array<{
			/** Custom field identifier */
			field?: string | null;
			/** Value stored in the custom field */
			value?: string | null;
		}> | null;
		/** Breakdown of the document subtotal by project, across all its lines */
		projects_summary?: Array<{
			/** Identifier of the project */
			project_id?: string | null;
			/** Subtotal amount allocated to this project, as a decimal string */
			amount?: string | null;
		}> | null;
		/** Identifier of the warehouse associated with this document */
		warehouse_id?: string | null;
		/** DEPRECATED, use shipping_address.type. Shipping display mode: billing, hidden or manual, or the id of an address saved on the contact. */
		shipping?: string | null;
		/** DEPRECATED, use shipping_address. Single-line shipping address text. */
		shipping_data?: string | null;
		/** Structured shipping address for this document. For type billing and contact the address fields come back empty because the data lives on the contact: read it with GET /api/v2/contacts/{contact_id} (bill_address for billing, or the entry of shipping_addresses whose shipping_id equals… */
		shipping_address?: {
			/** Address mode: manual (uses the address fields), billing (the billing address of the contact), hidden (no address displayed) or contact (an address saved on the contact, see contact_address_id) */
			type?: string | null;
			/** Name of the shipping recipient (the given name when family_name is also sent) */
			name?: string | null;
			/** Family name of the shipping recipient */
			family_name?: string | null;
			/** Company or organization of the shipping recipient */
			organization?: string | null;
			/** Primary address line */
			address_line_1?: string | null;
			/** Secondary address line */
			address_line_2?: string | null;
			/** City or locality */
			city?: string | null;
			/** Postal or ZIP code */
			postal_code?: string | null;
			/** State, province, or region */
			province?: string | null;
			/** Country name */
			country?: string | null;
			/** ISO 3166-1 alpha-2 country code */
			country_code?: string | null;
			/** Contact email for shipping */
			email?: string | null;
			/** Contact phone number for shipping */
			phone?: string | null;
			/** Mobile number for shipping */
			mobile?: string | null;
			/** Identifier of an address saved on the contact (shipping_id in the contact shipping_addresses). Required when type is contact */
			contact_address_id?: string | null;
			/** The shipping address as a single line of text */
			full_address?: string | null;
		} | null;
		/** Identifier of the default payment method for this document */
		payment_method_id?: string | null;
		/** Total amount already paid, as a decimal string */
		payments_total?: string | null;
		/** Remaining amount to be paid, as a decimal string */
		payments_pending?: string | null;
		/** Total refunded amount, as a decimal string */
		payments_refunds?: string | null;
		/** Breakdown of individual payments recorded against this document */
		payments_detail?: Array<{
			/** Unique identifier of the payment */
			id?: string | null;
			/** Payment amount as a decimal string */
			amount?: string | null;
			/** Payment date in ISO 8601 format */
			date?: string | null;
			/** Identifier of the treasury account used for this payment */
			bank_id?: string | null;
		}> | null;
		/** Rich-text body content printed on the invoice */
		body?: string | null;
		/** Split payment schedule with individual due dates and amounts */
		multiple_due_dates?: Array<{
			/** Due date for this instalment in ISO 8601 format */
			date?: string | null;
			/** Amount due for this instalment as a decimal string */
			amount?: string | null;
		}> | null;
		/** Expected collection date used for cash-flow forecasting */
		forecast_date?: string | null;
		/** Source document this invoice was created from */
		from?: {
			/** Identifier of the source document */
			id?: string | null;
			/** Type of the source document */
			doc_type?: string | null;
		} | null;
	};
	'invoices.getInvoiceAttachment': FileOutput;
	'invoices.getInvoicePdf': FileOutput;
	'invoices.list': {
		items?: Array<{
			/** Unique identifier of the document */
			id?: string | null;
			/** Sequential number assigned to the document */
			document_number?: string | null;
			/** Identifier of the contact associated with this document */
			contact_id?: string | null;
			/** Name of the contact associated with this document */
			contact_name?: string | null;
			/** Free-text description of the document */
			description?: string | null;
			/** Issue date of the document in ISO 8601 format */
			date?: string | null;
			/** Payment due date in ISO 8601 format */
			due_date?: string | null;
			/** Sum of all line amounts before tax and discounts, as a decimal string */
			subtotal?: string | null;
			/** Total discount applied to the document, as a decimal string */
			discount?: string | null;
			/** Final amount including taxes and discounts, as a decimal string */
			total?: string | null;
			/** Total tax amount, as a decimal string */
			tax?: string | null;
			/** ISO 4217 currency code */
			currency?: string | null;
			/** Exchange rate between the document currency and the account currency. The amounts are written in the document currency: divide one by this rate to get it in the account currency. 1 when both are the same or no rate was stored */
			currency_change?: string | null;
			/** Current status of the document */
			status?: string | null;
			/** List of tags attached to the document */
			tags?: Array<string> | null;
			/** Identifier of the pipeline stage assigned to this document. Null when no stage is assigned or the document type does not support pipelines (purchase shipments, purchase refunds) */
			pipeline_id?: string | null;
			/** Line items included in the document */
			lines?: Array<{
				/** Unique identifier of the line item */
				line_id?: string | null;
				/** Name or title of the line item */
				name?: string | null;
				/** Detailed description of the line item */
				description?: string | null;
				/** Unit price as a numeric string */
				price?: string | null;
				/** Quantity of units as a numeric string */
				units?: string | null;
				/** Discount percentage applied to this line as a numeric string */
				discount?: string | null;
				/** Primary tax percentage applied to this line as a numeric string */
				tax?: string | null;
				/** List of tax identifiers applied to this line */
				taxes?: Array<string> | null;
				/** Tags attached to this line item */
				tags?: Array<string> | null;
				/** Identifier of the linked product, if any */
				product_id?: string | null;
				/** Identifier of the product variant, if any */
				variant_id?: string | null;
				/** Identifier of the linked service, if any */
				service_id?: string | null;
				/** Stock Keeping Unit code of the product */
				sku?: string | null;
				/** Weight of the item in the account default unit as a numeric string */
				weight?: string | null;
				/** Cost price as a numeric string, or null when the line has no stored cost */
				cost_price?: string | null;
				/** Accounting account code assigned to this line */
				account?: string | null;
				/** Identifier of the project linked to this line */
				project_id?: string | null;
				/** Retention percentage applied to this line as a numeric string */
				retention?: string | null;
				/** Unit of measure for this line item (e.g. kg, units, liters) */
				unit_type?: string | null;
				/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base and posted to account 555. */
				supplied?: boolean | null;
			}> | null;
			/** Identifier of the default payment method for this invoice */
			payment_method_id?: string | null;
			/** Total amount already paid, as a decimal string */
			payments_total?: string | null;
			/** Remaining amount to be paid, as a decimal string */
			payments_pending?: string | null;
		}> | null;
		has_more?: boolean | null;
		/** Opaque cursor to pass as ?cursor= to fetch the next page. Null on the last page. */
		cursor?: string | null;
	};
	'invoices.listInvoiceAttachments': {
		items?: Array<Record<string, HoldedJsonValue>> | null;
		cursor?: string | null;
		has_more?: boolean | null;
	};
	'invoices.send': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'invoices.setInvoicePipeline': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'invoices.update': {
		id?: string | null;
	};
	'invoicingForecast.create': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'invoicingForecast.delete': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'invoicingForecast.edit': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'invoicingForecast.get': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'invoicingForecast.listInvoicingForecasts': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'leads.create': {
		id?: string | null;
	};
	'leads.createLeadNote': {
		id?: string | null;
	};
	'leads.createLeadTask': {
		id?: string | null;
	};
	'leads.delete': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'leads.deleteLeadTask': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'leads.get': HoldedLeadApiDto;
	'leads.list': {
		items?: Array<HoldedLeadSummaryApiDto> | null;
		/** Whether there are more items on the next page */
		has_more?: boolean | null;
		/** Opaque cursor to pass as ?cursor= to fetch the next page. Null on the last page. */
		cursor?: string | null;
	};
	'leads.update': {
		id?: string | null;
	};
	'leads.updateLeadDates': {
		id?: string | null;
	};
	'leads.updateLeadNote': {
		id?: string | null;
	};
	'leads.updateLeadStage': {
		id?: string | null;
	};
	'leads.updateLeadTask': {
		id?: string | null;
	};
	'numberingSeries.create': {
		id?: string | null;
	};
	'numberingSeries.delete': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'numberingSeries.list': {
		items?: Array<{
			/** Unique identifier of the numbering series */
			id?: string | null;
			/** Display name of the numbering series */
			name?: string | null;
			/** Pattern the document number is built from: one group of `%` for the counter and `[YYYY]` or `[YY]` for the year */
			format?: string | null;
			/** Last number used in the series */
			last?: number | null;
			/** Document type this series applies to */
			type?: string | null;
			/** Identifier of the linked refund numbering series, if any */
			refund_numbering_series_id?: string | null;
			/** Whether this series is excluded from VeriFactu reporting */
			verifactu_excluded?: boolean | null;
		}> | null;
	};
	'numberingSeries.update': {
		/** Unique identifier of the numbering series */
		id?: string | null;
		/** Display name of the numbering series */
		name?: string | null;
		/** Pattern the document number is built from: one group of `%` for the counter and `[YYYY]` or `[YY]` for the year */
		format?: string | null;
		/** Last number used in the series */
		last?: number | null;
		/** Document type this series applies to */
		type?: string | null;
		/** Identifier of the linked refund numbering series, if any */
		refund_numbering_series_id?: string | null;
		/** Whether this series is excluded from VeriFactu reporting */
		verifactu_excluded?: boolean | null;
	};
	'partners.deleteClientToken': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'partners.getClientToken': {
		/** Unique identifier of the token */
		id?: string | null;
		/** Description of the token */
		description?: string | null;
		/** Scopes granted to the token on the client account */
		scopes?: Array<string> | null;
		/** Partner user the token belongs to; its scopes never exceed this user's access to the client account */
		owner_id?: string | null;
		/** Whether the token can currently be used */
		enabled?: boolean | null;
		/** Creation date in ISO 8601 format */
		created_at?: string | null;
	};
	'partners.listClientTokens': {
		items?: Array<{
			/** Unique identifier of the token */
			id?: string | null;
			/** Description of the token */
			description?: string | null;
			/** Scopes granted to the token on the client account */
			scopes?: Array<string> | null;
			/** Partner user the token belongs to; its scopes never exceed this user's access to the client account */
			owner_id?: string | null;
			/** Whether the token can currently be used */
			enabled?: boolean | null;
			/** Creation date in ISO 8601 format */
			created_at?: string | null;
		}> | null;
		/** Always null: every token is returned in a single page */
		cursor?: string | null;
		/** Always false: every token is returned in a single page */
		has_more?: boolean | null;
	};
	'partners.listPartnerAccounts': {
		items?: Array<{
			/** Unique identifier of the client account */
			id?: string | null;
			/** Company or trade name of the client account */
			name?: string | null;
			/** Main contact email of the client account */
			email?: string | null;
			/** Plan the client account is subscribed to */
			plan?: string | null;
			/** Tax identification code of the client account */
			code?: string | null;
		}> | null;
		/** Opaque cursor to fetch the next page, or null when there are no more results */
		cursor?: string | null;
		/** Whether more results are available beyond this page */
		has_more?: boolean | null;
	};
	'partners.updateClientToken': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'paymentMethods.create': {
		id?: string | null;
	};
	'paymentMethods.delete': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'paymentMethods.get': HoldedPaymentMethodApiDto;
	'paymentMethods.list': {
		items?: Array<HoldedPaymentMethodApiDto> | null;
		cursor?: string | null;
		has_more?: boolean | null;
	};
	'paymentMethods.update': {
		id?: string | null;
	};
	'payments.create': {
		id?: string | null;
	};
	'payments.delete': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'payments.get': {
		/** Payment unique identifier */
		id?: string | null;
		/** Banking account identifier */
		bank_account_id?: string | null;
		/** Contact identifier */
		contact_id?: string | null;
		/** Contact display name */
		contact_name?: string | null;
		/** Payment amount as decimal string in the account's base currency (multi-currency invoices are pre-converted at recording time). */
		amount?: string | null;
		/** Payment description */
		description?: string | null;
		/** Payment date in ISO 8601 format */
		date?: string | null;
		/** Payment status */
		status?: string | null;
		/** Bank reconciliation status */
		reconciliation_status?: string | null;
		/** Total amount linked to documents */
		total_documents?: string | null;
		/** Total amount linked to transactions */
		total_transactions?: string | null;
		/** Total amount linked to advance payments */
		total_advance?: string | null;
		/** Type of the linked source document. Legacy alias `eg` is normalized to `entry` before exposure. */
		document_type?: string | null;
		/** Identifier of the linked document */
		document_id?: string | null;
	};
	'payments.listPayments': {
		items?: Array<{
			/** Payment unique identifier */
			id?: string | null;
			/** Banking account identifier */
			bank_account_id?: string | null;
			/** Contact identifier */
			contact_id?: string | null;
			/** Contact display name */
			contact_name?: string | null;
			/** Payment amount as decimal string in the account's base currency (multi-currency invoices are pre-converted at recording time). */
			amount?: string | null;
			/** Payment description */
			description?: string | null;
			/** Payment date in ISO 8601 format */
			date?: string | null;
			/** Payment status */
			status?: string | null;
			/** Bank reconciliation status */
			reconciliation_status?: string | null;
			/** Total amount linked to documents */
			total_documents?: string | null;
			/** Total amount linked to transactions */
			total_transactions?: string | null;
			/** Total amount linked to advance payments */
			total_advance?: string | null;
			/** Type of the linked source document. Legacy alias `eg` is normalized to `entry` before exposure. */
			document_type?: string | null;
			/** Identifier of the linked document */
			document_id?: string | null;
		}> | null;
		cursor?: string | null;
		has_more?: boolean | null;
	};
	'payments.update': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'payslips.approve': {
		status?: string | null;
	};
	'payslips.create': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'payslips.createPayslipPayment': {
		/** Null when the payslip could not be re-read after the payment was registered — the write itself still succeeded. */
		payment_status?: string | null;
		/** Remaining pending balance after this payment. Null when the payslip could not be re-read after the payment was registered — the write itself still succeeded. */
		payment_pending?: string | null;
	};
	'payslips.createStrike': {
		id?: string | null;
	};
	'payslips.delete': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'payslips.deletePayslipPayment': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'payslips.get': {
		/** Unique identifier of the payslip */
		id?: string | null;
		/** Identifier of the employee this payslip belongs to. Null when the employee has been deleted. */
		employee_id?: string | null;
		/** Snapshot of the employee's full name at the time the payslip was created */
		employee_name?: string | null;
		/** Kind of payslip: `nomina_ordinaria` (ordinary monthly payslip), `gratificacion_no_cuantificable` (non-quantifiable bonus regularisation), `finiquito` (final settlement) or `atrasos` (back pay for months already settled, typically a retroactive collective-agreement increase). */
		payslip_kind?: string | null;
		/** Accrual date of the payslip (ISO 8601) */
		date?: string | null;
		/** First day of the liquidation period covered by the payslip. Null on payslips created before periods were stored. */
		period_start?: string | null;
		/** Last day of the liquidation period covered by the payslip. Null on payslips created before periods were stored. */
		period_end?: string | null;
		/** Days contributed in the liquidation period, strike days excluded (0 when a strike covers the whole period). The same total printed on the payslip receipt. */
		total_days?: number | null;
		/** Free-form description of the payslip */
		description?: string | null;
		/** List of tags attached to the payslip */
		tags?: Array<string> | null;
		/** Accounting account where the payroll expense is posted */
		accounting_account_id?: string | null;
		/** Whether the payslip is still a draft. A draft has not been approved and is not posted to the ledger. */
		is_draft?: boolean | null;
		/** Amount the employee receives (salario neto), as a decimal string. Equals the sum of `earnings` minus the sum of `deductions`. */
		net_salary?: string | null;
		/** Total cost for the company (gross salary plus employer contributions), as a decimal string. */
		total_company_cost?: string | null;
		/** Total amount already paid, as a decimal string */
		payment_total?: string | null;
		/** Amount still pending payment, as a decimal string */
		payment_pending?: string | null;
		/** Payment status of the payslip */
		payment_status?: string | null;
		/** Whether the employee has since left the company */
		is_ex_employee?: boolean | null;
		/** Income tax rate applied, as a decimal string percentage (e.g. "12.50" means 12.5%) */
		irpf_rate?: string | null;
		/** Share of the extra payments (pagas extra) accrued in this period, as a decimal string */
		extra_payments_prorata?: string | null;
		/** Contribution and tax bases the payslip was computed on, one row per base. On a retroactive receipt (`gratificacion_no_cuantificable` or `atrasos`) they come from the bases the employee has accumulated in the months the amount accrued in, not from the lines in this payslip, so a line can feed one… */
		bases?: Array<{
			/** Base identifier, the same values used by `earnings[].bases` */
			concept?: string | null;
			/** Base amount, as a decimal string */
			amount?: string | null;
		}> | null;
		/** Earning lines (percepciones). `amount` is the line total; `units` and `price` are only set on lines computed from a quantity. */
		earnings?: Array<{
			/** Concept name as stored on the payslip */
			name?: string | null;
			/** Opaque identifier of the payroll concept: treat it as a string and do not parse it. Concepts from the Holded catalogue use a `<type>.<id>` key such as `earning.salario_base`, and concepts an account creates are usually 24-character ObjectIds, but neither shape is guaranteed and neither tells you… */
			payroll_item_id?: string | null;
			/** Units the line is computed from, as a decimal string */
			units?: string | null;
			/** Amount per unit, as a decimal string */
			price?: string | null;
			/** Line total, as a decimal string */
			amount?: string | null;
			/** Contribution and tax bases this line feeds */
			bases?: Array<string> | null;
			/** Whether the line is remuneration (percepción salarial) */
			is_remuneration?: boolean | null;
			/** Whether the company pays this line, as opposed to social security */
			is_paid_by_company?: boolean | null;
		}> | null;
		/** Deduction lines. Every `amount` is a positive magnitude to subtract, so `net_salary` equals the sum of `earnings` minus the sum of this array. `type` tells them apart: `discount` is a deduction entered on the payslip, `contribution` is an employee social-security contribution and `retention` is… */
		deductions?: Array<{
			/** Deduction family */
			type?: string | null;
			/** Stable concept key. Set on `contribution` and `retention` lines, null on `discount` lines, which carry `payroll_item_id` instead. */
			concept?: string | null;
			/** Opaque identifier of the payroll concept, set on `discount` lines: treat it as a string and do not parse it. It may be a `<type>.<id>` catalogue key or a 24-character ObjectId, and the shape is not part of the contract. */
			payroll_item_id?: string | null;
			/** Human-readable concept name in the account language. Null when the concept has no label available. */
			name?: string | null;
			/** Units the line is computed from, as a decimal string */
			units?: string | null;
			/** Amount per unit, as a decimal string */
			price?: string | null;
			/** Rate applied, as a decimal string percentage. Null when the domain exposes no rate for the concept. */
			percentage?: string | null;
			/** Deducted amount as a positive decimal string */
			amount?: string | null;
		}> | null;
		/** Employer social-security contributions, one row per concept. Every row carries its own amount, so the array sums with no double counting. */
		company_contributions?: Array<{
			/** Stable contribution concept key */
			concept?: string | null;
			/** Human-readable concept name in the account language. Null when the concept has no label available. */
			name?: string | null;
			/** Base the contribution is computed on, as a decimal string */
			base?: string | null;
			/** Rate applied, as a decimal string percentage. Null when the domain exposes no rate for the concept. */
			percentage?: string | null;
			/** Contribution amount, as a decimal string */
			amount?: string | null;
		}> | null;
		/** Payments registered against this payslip. Empty when nothing has been paid yet. `id` is the only place a payment id is exposed, and it is what `DELETE /api/v2/payslips/{payslipId}/payments/{paymentId}` takes. The order of this array is not part of the contract: identify a payment by its `amount`… */
		payments?: Array<{
			/** Payment identifier (24-character hexadecimal ObjectId) */
			id?: string | null;
			/** Amount paid, as a decimal string */
			amount?: string | null;
			/** Payment date */
			date?: string | null;
			/** Treasury account the payment is tied to. Null when the payment was registered without one. */
			bank_account_id?: string | null;
		}> | null;
	};
	'payslips.getPayslipPdf': FileOutput;
	'payslips.list': {
		items?: Array<{
			/** Unique identifier of the payslip */
			id?: string | null;
			/** Identifier of the employee this payslip belongs to. Null when the employee has been deleted. */
			employee_id?: string | null;
			/** Snapshot of the employee's full name at the time the payslip was created */
			employee_name?: string | null;
			/** Kind of payslip: `nomina_ordinaria` (ordinary monthly payslip), `gratificacion_no_cuantificable` (non-quantifiable bonus regularisation), `finiquito` (final settlement) or `atrasos` (back pay for months already settled, typically a retroactive collective-agreement increase). */
			payslip_kind?: string | null;
			/** Accrual date of the payslip (ISO 8601) */
			date?: string | null;
			/** First day of the liquidation period covered by the payslip. Null on payslips created before periods were stored. */
			period_start?: string | null;
			/** Last day of the liquidation period covered by the payslip. Null on payslips created before periods were stored. */
			period_end?: string | null;
			/** Days contributed in the liquidation period, strike days excluded (0 when a strike covers the whole period). The same total printed on the payslip receipt. */
			total_days?: number | null;
			/** Free-form description of the payslip */
			description?: string | null;
			/** List of tags attached to the payslip */
			tags?: Array<string> | null;
			/** Accounting account where the payroll expense is posted */
			accounting_account_id?: string | null;
			/** Whether the payslip is still a draft. A draft has not been approved and is not posted to the ledger. */
			is_draft?: boolean | null;
			/** Amount the employee receives (salario neto), as a decimal string. Equals the sum of `earnings` minus the sum of `deductions`. */
			net_salary?: string | null;
			/** Total cost for the company (gross salary plus employer contributions), as a decimal string. */
			total_company_cost?: string | null;
			/** Total amount already paid, as a decimal string */
			payment_total?: string | null;
			/** Amount still pending payment, as a decimal string */
			payment_pending?: string | null;
			/** Payment status of the payslip */
			payment_status?: string | null;
		}> | null;
		/** Opaque cursor pointing to the next page. Pass this value as the `cursor` query parameter in the next request. Null when there is no next page. */
		cursor?: string | null;
		/** Whether more pages are available after this one */
		has_more?: boolean | null;
	};
	'priceLists.create': {
		id?: string | null;
	};
	'priceLists.delete': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'priceLists.get': {
		/** Unique identifier of the price list */
		id?: string | null;
		/** Display name of the price list */
		name?: string | null;
		/** Optional description of the price list */
		description?: string | null;
	};
	'priceLists.list': {
		items?: Array<{
			/** Unique identifier of the price list */
			id?: string | null;
			/** Display name of the price list */
			name?: string | null;
			/** Optional description of the price list */
			description?: string | null;
		}> | null;
	};
	'priceLists.update': {
		id?: string | null;
	};
	'productionOrders.create': {
		id?: string | null;
	};
	'productionOrders.delete': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'productionOrders.get': {
		id?: string | null;
		document_number?: string | null;
		contact_id?: string | null;
		contact_name?: string | null;
		supplier_id?: string | null;
		supplier_name?: string | null;
		description?: string | null;
		/** Issue date in ISO 8601 format */
		date?: string | null;
		/** Due date in ISO 8601 format */
		due_date?: string | null;
		/** Total cost as a decimal string */
		cost?: string | null;
		currency?: string | null;
		tags?: Array<string> | null;
		manufacturing_pipeline_id?: string | null;
		manufactured_product?: {
			product_id?: string | null;
			name?: string | null;
			sku?: string | null;
			kind?: string | null;
			quantity?: string | null;
			variant_ids?: Array<{
				id?: string | null;
				/** Units for this variant. Optional on creation; if all variants provide units, their sum must equal quantity. */
				units?: number | null;
			}> | null;
		} | null;
		source_warehouse_id?: string | null;
		destination_warehouse_id?: string | null;
		is_built?: boolean | null;
		is_valued?: boolean | null;
		notes?: string | null;
		language?: string | null;
		/** Subtotal as a decimal string */
		subtotal?: string | null;
		/** Total as a decimal string */
		total?: string | null;
		materials?: Array<{
			product_id?: string | null;
			service_id?: string | null;
			name?: string | null;
			description?: string | null;
			price?: string | null;
			units?: string | null;
			type?: string | null;
			sku?: string | null;
			barcode?: string | null;
			factory_code?: string | null;
		}> | null;
		files?: Array<string> | null;
		/** Source document this production order was created from */
		from?: {
			id?: string | null;
			doc_type?: string | null;
		} | null;
		converted_to?: Array<{
			id?: string | null;
			doc_type?: string | null;
		}> | null;
		number_line_id?: string | null;
		design_id?: string | null;
		is_pdf?: boolean | null;
		user_id?: string | null;
	};
	'productionOrders.list': {
		items?: Array<{
			id?: string | null;
			document_number?: string | null;
			contact_id?: string | null;
			contact_name?: string | null;
			supplier_id?: string | null;
			supplier_name?: string | null;
			description?: string | null;
			/** Issue date in ISO 8601 format */
			date?: string | null;
			/** Due date in ISO 8601 format */
			due_date?: string | null;
			/** Total cost as a decimal string */
			cost?: string | null;
			currency?: string | null;
			tags?: Array<string> | null;
			manufacturing_pipeline_id?: string | null;
			manufactured_product?: {
				product_id?: string | null;
				name?: string | null;
				sku?: string | null;
				kind?: string | null;
				quantity?: string | null;
				variant_ids?: Array<{
					id?: string | null;
					/** Units for this variant. Optional on creation; if all variants provide units, their sum must equal quantity. */
					units?: number | null;
				}> | null;
			} | null;
			source_warehouse_id?: string | null;
			destination_warehouse_id?: string | null;
			is_built?: boolean | null;
			is_valued?: boolean | null;
		}> | null;
		cursor?: string | null;
		has_more?: boolean | null;
	};
	'productionOrders.update': {
		id?: string | null;
	};
	'products.create': {
		id?: string | null;
	};
	'products.delete': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'products.get': {
		/** Unique identifier of the product */
		id?: string | null;
		/** Type of item */
		kind?: string | null;
		/** Name of the product */
		name?: string | null;
		/** Description of the product */
		description?: string | null;
		/** Identifier of the product type */
		type_id?: string | null;
		/** Sale price as a decimal string */
		price?: string | null;
		/** List of tax identifiers applied to the product */
		taxes?: Array<string> | null;
		/** Total price including taxes as a decimal string */
		total?: string | null;
		/** Whether the product has stock tracking enabled */
		has_stock?: boolean | null;
		/** Current total stock across all warehouses as a decimal string */
		stock?: string | null;
		/** Barcode value (EAN, UPC, etc.) */
		barcode?: string | null;
		/** Stock Keeping Unit code */
		sku?: string | null;
		/** Cost price as a decimal string */
		cost?: string | null;
		/** Purchase price as a decimal string */
		purchase_price?: string | null;
		/** Weight in the account default unit as a decimal string */
		weight?: string | null;
		/** List of tags attached to the product */
		tags?: Array<string> | null;
		/** Identifier of the product category */
		category_id?: string | null;
		/** Manufacturer or factory reference code */
		factory_code?: string | null;
		/** Whether the product is available for sale */
		for_sale?: boolean | null;
		/** Whether the product is available for purchase */
		for_purchase?: boolean | null;
		/** Id of the sales accounting account. */
		sales_channel_id?: string | null;
		/** Id of the expenses accounting account. */
		exp_account_id?: string | null;
		/** Identifier of the default warehouse */
		warehouse_id?: string | null;
		/** Whether the product is archived */
		archived?: boolean | null;
		/** List of tax identifiers applied to purchases */
		purchase_taxes?: Array<string> | null;
		/** Minimum stock threshold as a decimal string */
		min_stock?: string | null;
		/** Whether the minimum stock alarm is enabled */
		min_stock_alarm?: boolean | null;
		/** Whether the product is available in point of sale */
		in_pos?: boolean | null;
		/** Identifier of the default supplier */
		supplier_id?: string | null;
		/** Product name translations by locale */
		translations?: Array<Record<string, HoldedJsonValue>> | null;
		/** Price rates with different subtotals and taxes */
		rates?: Array<{
			id?: string | null;
			subtotal?: string | null;
			taxes?: Array<string> | null;
		}> | null;
		/** Product attributes */
		attributes?: Array<{
			id?: string | null;
			name?: string | null;
			value?: string | null;
		}> | null;
		/** Variants of the product. Present for kinds: variants, lots, serialnumbers. Each item contains fields relevant to the kind. */
		variants?: Array<{
			id?: string | null;
			sku?: string | null;
			barcode?: string | null;
			price?: string | null;
			cost?: string | null;
			purchase_price?: string | null;
			stock?: string | null;
			description?: string | null;
			weight?: string | null;
			factory_code?: string | null;
			archived?: boolean | null;
			/** Attribute options for this variant (e.g. Color=Red, Size=M). Only present for variants products. */
			options?: Array<{
				name?: string | null;
				value?: string | null;
				originId?: string | null;
			}> | null;
			/** Values of your own variant-group fields for this variant (e.g. Size=M, Color=Red) — the fields you configure under your product categories. Unrelated to `options`, which is ecommerce-synced data. Only present for variants products. */
			category_fields?: Array<{
				id?: string | null;
				name?: string | null;
				value?: string | null;
			}> | null;
			/** Price rates with tax breakdown for this variant. */
			sales_rates?: Array<{
				id?: string | null;
				subtotal?: string | null;
				taxes?: Array<string> | null;
			}> | null;
		}> | null;
		/** Component items included in this pack product. Only present for pack products. */
		pack_items?: Array<{
			/** Product ID or "productId#variantId" */
			product_selection?: string | null;
			/** Units of the component per pack, as a decimal string */
			units?: string | null;
		}> | null;
		/** Stock per warehouse. Each entry has warehouse_id and stock. Variant products also include variant_id. */
		stocks?: Array<{
			warehouse_id?: string | null;
			stock?: string | null;
			/** Only present for variant/lots/serialnumbers products. */
			variant_id?: string | null;
		}> | null;
		/** Main product image with its resolved URLs. Null when the product has no images. */
		image?: HoldedImageApiDto | null;
	};
	'products.getProductImage': HoldedImageApiDto;
	'products.getProductMainImage': HoldedImageApiDto;
	'products.getProductStock': {
		/** Unique identifier of the product */
		product_id?: string | null;
		/** Whether the product has stock tracking enabled */
		has_stock?: boolean | null;
		/** Total stock across all warehouses as a decimal string */
		total?: string | null;
		/** Stock available for sale (total minus reserved) as a decimal string */
		available?: string | null;
		/** Stock committed to pending sales orders as a decimal string */
		reserved?: string | null;
		/** Stock incoming from purchase orders as a decimal string */
		in_transit?: string | null;
		/** Physical stock per warehouse */
		warehouses?: Array<{
			/** Identifier of the warehouse */
			warehouse_id?: string | null;
			/** Stock stored in this warehouse as a decimal string */
			stock?: string | null;
			/** Stock per variant in this warehouse. Only present for products with variants (variants, lots, serialnumbers). */
			variants?: Array<{
				/** Identifier of the variant */
				variant_id?: string | null;
				/** Stock of this variant in the warehouse as a decimal string */
				stock?: string | null;
			}> | null;
		}> | null;
		/** Stock per variant across all warehouses. Only present for products with variants (variants, lots, serialnumbers). A variant with no stock recorded in any warehouse is not listed. */
		variants?: Array<{
			/** Identifier of the variant */
			variant_id?: string | null;
			/** Total stock of this variant across all warehouses as a decimal string */
			total?: string | null;
			/** Stock of this variant available for sale (total minus reserved) as a decimal string */
			available?: string | null;
			/** Stock of this variant committed to pending sales orders as a decimal string */
			reserved?: string | null;
			/** Stock of this variant incoming from purchase orders as a decimal string */
			in_transit?: string | null;
		}> | null;
	};
	'products.getProductStockTransit': {
		/** Unique identifier of the product */
		product_id?: string | null;
		/** Net incoming stock (in transit minus compromised) as a decimal string */
		in_transit?: string | null;
		/** Stock committed to pending sales or production orders as a decimal string */
		compromised?: string | null;
		/** Document movements contributing to the transit totals */
		movements?: Array<{
			/** Identifier of the source document */
			document_id?: string | null;
			/** Type of the source document (e.g. salesorder, order, productionorder) */
			document_type?: string | null;
			/** Whether this movement is incoming or compromise */
			movement_type?: string | null;
			/** Total quantity of this movement as a decimal string */
			total?: string | null;
			/** Date of the movement in ISO 8601 format */
			date?: string | null;
			/** Per-variant breakdown of the movement */
			variants?: Array<{
				/** Identifier of the variant, null for non-variant products */
				variant_id?: string | null;
				/** Total units on the document as a decimal string */
				virtual?: string | null;
				/** Units already received/fulfilled as a decimal string */
				real?: string | null;
				/** Units still in transit (virtual minus real) as a decimal string */
				transit?: string | null;
			}> | null;
		}> | null;
	};
	'products.list': {
		items?: Array<{
			/** Unique identifier of the product */
			id?: string | null;
			/** Type of item */
			kind?: string | null;
			/** Name of the product */
			name?: string | null;
			/** Description of the product */
			description?: string | null;
			/** Identifier of the product type */
			type_id?: string | null;
			/** Sale price as a decimal string */
			price?: string | null;
			/** List of tax identifiers applied to the product */
			taxes?: Array<string> | null;
			/** Total price including taxes as a decimal string */
			total?: string | null;
			/** Whether the product has stock tracking enabled */
			has_stock?: boolean | null;
			/** Current total stock across all warehouses as a decimal string */
			stock?: string | null;
			/** Barcode value (EAN, UPC, etc.) */
			barcode?: string | null;
			/** Stock Keeping Unit code */
			sku?: string | null;
			/** Cost price as a decimal string */
			cost?: string | null;
			/** Purchase price as a decimal string */
			purchase_price?: string | null;
			/** Weight in the account default unit as a decimal string */
			weight?: string | null;
			/** List of tags attached to the product */
			tags?: Array<string> | null;
			/** Identifier of the product category */
			category_id?: string | null;
			/** Manufacturer or factory reference code */
			factory_code?: string | null;
			/** Whether the product is available for sale */
			for_sale?: boolean | null;
			/** Whether the product is available for purchase */
			for_purchase?: boolean | null;
			/** Id of the sales accounting account. */
			sales_channel_id?: string | null;
			/** Id of the expenses accounting account. */
			exp_account_id?: string | null;
			/** Identifier of the default warehouse */
			warehouse_id?: string | null;
			/** Whether the product is archived */
			archived?: boolean | null;
			/** List of tax identifiers applied to purchases */
			purchase_taxes?: Array<string> | null;
			/** Minimum stock threshold as a decimal string */
			min_stock?: string | null;
			/** Whether the minimum stock alarm is enabled */
			min_stock_alarm?: boolean | null;
			/** Whether the product is available in point of sale */
			in_pos?: boolean | null;
			/** Identifier of the default supplier */
			supplier_id?: string | null;
			/** Product name translations by locale */
			translations?: Array<Record<string, HoldedJsonValue>> | null;
			/** Price rates with different subtotals and taxes */
			rates?: Array<{
				id?: string | null;
				subtotal?: string | null;
				taxes?: Array<string> | null;
			}> | null;
			/** Product attributes */
			attributes?: Array<{
				id?: string | null;
				name?: string | null;
				value?: string | null;
			}> | null;
			/** Variants of the product. Present for kinds: variants, lots, serialnumbers. Each item contains fields relevant to the kind. */
			variants?: Array<{
				id?: string | null;
				sku?: string | null;
				barcode?: string | null;
				price?: string | null;
				cost?: string | null;
				purchase_price?: string | null;
				stock?: string | null;
				description?: string | null;
				weight?: string | null;
				factory_code?: string | null;
				archived?: boolean | null;
				/** Attribute options for this variant (e.g. Color=Red, Size=M). Only present for variants products. */
				options?: Array<{
					name?: string | null;
					value?: string | null;
					originId?: string | null;
				}> | null;
				/** Values of your own variant-group fields for this variant (e.g. Size=M, Color=Red) — the fields you configure under your product categories. Unrelated to `options`, which is ecommerce-synced data. Only present for variants products. */
				category_fields?: Array<{
					id?: string | null;
					name?: string | null;
					value?: string | null;
				}> | null;
				/** Price rates with tax breakdown for this variant. */
				sales_rates?: Array<{
					id?: string | null;
					subtotal?: string | null;
					taxes?: Array<string> | null;
				}> | null;
			}> | null;
			/** Component items included in this pack product. Only present for pack products. */
			pack_items?: Array<{
				/** Product ID or "productId#variantId" */
				product_selection?: string | null;
				/** Units of the component per pack, as a decimal string */
				units?: string | null;
			}> | null;
			/** Stock per warehouse. Each entry has warehouse_id and stock. Variant products also include variant_id. */
			stocks?: Array<{
				warehouse_id?: string | null;
				stock?: string | null;
				/** Only present for variant/lots/serialnumbers products. */
				variant_id?: string | null;
			}> | null;
			/** Main product image with its resolved URLs. Null when the product has no images. */
			image?: HoldedImageApiDto | null;
		}> | null;
		/** Opaque cursor to pass as the `cursor` query parameter to retrieve the next page. Null when there are no more results. */
		cursor?: string | null;
		/** Whether there are more results beyond this page. */
		has_more?: boolean | null;
	};
	'products.listProductImages': {
		/** Array of product images */
		items?: Array<HoldedImageApiDto> | null;
	};
	'products.update': {
		id?: string | null;
	};
	'products.updateProductStock': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'products.uploadProductImage': {
		id?: string | null;
	};
	'proformas.approve': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'proformas.attachProformaFile': {
		id?: string | null;
	};
	'proformas.create': {
		id?: string | null;
	};
	'proformas.delete': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'proformas.get': {
		/** Unique identifier of the document */
		id?: string | null;
		/** Sequential number assigned to the document */
		document_number?: string | null;
		/** Identifier of the contact associated with this document */
		contact_id?: string | null;
		/** Name of the contact associated with this document */
		contact_name?: string | null;
		/** Free-text description of the document */
		description?: string | null;
		/** Issue date of the document in ISO 8601 format */
		date?: string | null;
		/** Payment due date in ISO 8601 format */
		due_date?: string | null;
		/** Sum of all line amounts before tax and discounts, as a decimal string */
		subtotal?: string | null;
		/** Total discount applied to the document, as a decimal string */
		discount?: string | null;
		/** Final amount including taxes and discounts, as a decimal string */
		total?: string | null;
		/** Total tax amount, as a decimal string */
		tax?: string | null;
		/** ISO 4217 currency code */
		currency?: string | null;
		/** Exchange rate between the document currency and the account currency. The amounts are written in the document currency: divide one by this rate to get it in the account currency. 1 when both are the same or no rate was stored */
		currency_change?: string | null;
		/** Current status of the document */
		status?: string | null;
		/** List of tags attached to the document */
		tags?: Array<string> | null;
		/** Identifier of the pipeline stage assigned to this document. Null when no stage is assigned or the document type does not support pipelines (purchase shipments, purchase refunds) */
		pipeline_id?: string | null;
		/** Line items included in the document */
		lines?: Array<{
			/** Unique identifier of the line item */
			line_id?: string | null;
			/** Name or title of the line item */
			name?: string | null;
			/** Detailed description of the line item */
			description?: string | null;
			/** Unit price as a numeric string */
			price?: string | null;
			/** Quantity of units as a numeric string */
			units?: string | null;
			/** Discount percentage applied to this line as a numeric string */
			discount?: string | null;
			/** Primary tax percentage applied to this line as a numeric string */
			tax?: string | null;
			/** List of tax identifiers applied to this line */
			taxes?: Array<string> | null;
			/** Tags attached to this line item */
			tags?: Array<string> | null;
			/** Identifier of the linked product, if any */
			product_id?: string | null;
			/** Identifier of the product variant, if any */
			variant_id?: string | null;
			/** Identifier of the linked service, if any */
			service_id?: string | null;
			/** Stock Keeping Unit code of the product */
			sku?: string | null;
			/** Weight of the item in the account default unit as a numeric string */
			weight?: string | null;
			/** Cost price as a numeric string, or null when the line has no stored cost */
			cost_price?: string | null;
			/** Accounting account code assigned to this line */
			account?: string | null;
			/** Identifier of the project linked to this line */
			project_id?: string | null;
			/** Retention percentage applied to this line as a numeric string */
			retention?: string | null;
			/** Unit of measure for this line item (e.g. kg, units, liters) */
			unit_type?: string | null;
			/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base and posted to account 555. */
			supplied?: boolean | null;
		}> | null;
		/** Internal notes visible only to your team */
		notes?: string | null;
		/** ISO 639-1 language code used for the document */
		language?: string | null;
		/** Date used for accounting purposes, if different from the issue date */
		accounting_date?: string | null;
		/** Timestamp when the document was approved, in Europe/Madrid time with its UTC offset (X-Timezone does not change it) */
		approved_at?: string | null;
		/** Whether the document is still a draft */
		draft?: boolean | null;
		/** User-defined custom fields attached to the document */
		custom_fields?: Array<{
			/** Custom field identifier */
			field?: string | null;
			/** Value stored in the custom field */
			value?: string | null;
		}> | null;
		/** Breakdown of the document subtotal by project, across all its lines */
		projects_summary?: Array<{
			/** Identifier of the project */
			project_id?: string | null;
			/** Subtotal amount allocated to this project, as a decimal string */
			amount?: string | null;
		}> | null;
		/** Identifier of the warehouse associated with this document */
		warehouse_id?: string | null;
		/** DEPRECATED, use shipping_address.type. Shipping display mode: billing, hidden or manual, or the id of an address saved on the contact. */
		shipping?: string | null;
		/** DEPRECATED, use shipping_address. Single-line shipping address text. */
		shipping_data?: string | null;
		/** Structured shipping address for this document. For type billing and contact the address fields come back empty because the data lives on the contact: read it with GET /api/v2/contacts/{contact_id} (bill_address for billing, or the entry of shipping_addresses whose shipping_id equals… */
		shipping_address?: {
			/** Address mode: manual (uses the address fields), billing (the billing address of the contact), hidden (no address displayed) or contact (an address saved on the contact, see contact_address_id) */
			type?: string | null;
			/** Name of the shipping recipient (the given name when family_name is also sent) */
			name?: string | null;
			/** Family name of the shipping recipient */
			family_name?: string | null;
			/** Company or organization of the shipping recipient */
			organization?: string | null;
			/** Primary address line */
			address_line_1?: string | null;
			/** Secondary address line */
			address_line_2?: string | null;
			/** City or locality */
			city?: string | null;
			/** Postal or ZIP code */
			postal_code?: string | null;
			/** State, province, or region */
			province?: string | null;
			/** Country name */
			country?: string | null;
			/** ISO 3166-1 alpha-2 country code */
			country_code?: string | null;
			/** Contact email for shipping */
			email?: string | null;
			/** Contact phone number for shipping */
			phone?: string | null;
			/** Mobile number for shipping */
			mobile?: string | null;
			/** Identifier of an address saved on the contact (shipping_id in the contact shipping_addresses). Required when type is contact */
			contact_address_id?: string | null;
			/** The shipping address as a single line of text */
			full_address?: string | null;
		} | null;
		/** Source document this proforma was created from */
		from?: {
			/** Identifier of the source document */
			id?: string | null;
			/** Type of the source document */
			doc_type?: string | null;
		} | null;
	};
	'proformas.getProformaAttachment': FileOutput;
	'proformas.getProformaPdf': FileOutput;
	'proformas.list': {
		items?: Array<{
			/** Unique identifier of the document */
			id?: string | null;
			/** Sequential number assigned to the document */
			document_number?: string | null;
			/** Identifier of the contact associated with this document */
			contact_id?: string | null;
			/** Name of the contact associated with this document */
			contact_name?: string | null;
			/** Free-text description of the document */
			description?: string | null;
			/** Issue date of the document in ISO 8601 format */
			date?: string | null;
			/** Payment due date in ISO 8601 format */
			due_date?: string | null;
			/** Sum of all line amounts before tax and discounts, as a decimal string */
			subtotal?: string | null;
			/** Total discount applied to the document, as a decimal string */
			discount?: string | null;
			/** Final amount including taxes and discounts, as a decimal string */
			total?: string | null;
			/** Total tax amount, as a decimal string */
			tax?: string | null;
			/** ISO 4217 currency code */
			currency?: string | null;
			/** Exchange rate between the document currency and the account currency. The amounts are written in the document currency: divide one by this rate to get it in the account currency. 1 when both are the same or no rate was stored */
			currency_change?: string | null;
			/** Current status of the document */
			status?: string | null;
			/** List of tags attached to the document */
			tags?: Array<string> | null;
			/** Identifier of the pipeline stage assigned to this document. Null when no stage is assigned or the document type does not support pipelines (purchase shipments, purchase refunds) */
			pipeline_id?: string | null;
			/** Line items included in the document */
			lines?: Array<{
				/** Unique identifier of the line item */
				line_id?: string | null;
				/** Name or title of the line item */
				name?: string | null;
				/** Detailed description of the line item */
				description?: string | null;
				/** Unit price as a numeric string */
				price?: string | null;
				/** Quantity of units as a numeric string */
				units?: string | null;
				/** Discount percentage applied to this line as a numeric string */
				discount?: string | null;
				/** Primary tax percentage applied to this line as a numeric string */
				tax?: string | null;
				/** List of tax identifiers applied to this line */
				taxes?: Array<string> | null;
				/** Tags attached to this line item */
				tags?: Array<string> | null;
				/** Identifier of the linked product, if any */
				product_id?: string | null;
				/** Identifier of the product variant, if any */
				variant_id?: string | null;
				/** Identifier of the linked service, if any */
				service_id?: string | null;
				/** Stock Keeping Unit code of the product */
				sku?: string | null;
				/** Weight of the item in the account default unit as a numeric string */
				weight?: string | null;
				/** Cost price as a numeric string, or null when the line has no stored cost */
				cost_price?: string | null;
				/** Accounting account code assigned to this line */
				account?: string | null;
				/** Identifier of the project linked to this line */
				project_id?: string | null;
				/** Retention percentage applied to this line as a numeric string */
				retention?: string | null;
				/** Unit of measure for this line item (e.g. kg, units, liters) */
				unit_type?: string | null;
				/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base and posted to account 555. */
				supplied?: boolean | null;
			}> | null;
		}> | null;
		has_more?: boolean | null;
		/** Opaque cursor to pass as ?cursor= to fetch the next page. Null on the last page. */
		cursor?: string | null;
	};
	'proformas.listProformaAttachments': {
		items?: Array<Record<string, HoldedJsonValue>> | null;
		cursor?: string | null;
		has_more?: boolean | null;
	};
	'proformas.send': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'proformas.setProformaPipeline': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'proformas.update': {
		id?: string | null;
	};
	'projectTimeTracking.createProjectTime': {
		id?: string | null;
	};
	'projectTimeTracking.deleteProjectTime': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'projectTimeTracking.getProjectTime': HoldedProjectTimeApiDto;
	'projectTimeTracking.listAllProjectTimes': {
		items?: Array<HoldedProjectTimeApiDto> | null;
		/** Whether there are more items on the next page */
		has_more?: boolean | null;
		/** Opaque cursor to pass as ?cursor= to fetch the next page. Null on the last page. */
		cursor?: string | null;
	};
	'projectTimeTracking.listProjectTimes': {
		items?: Array<HoldedProjectTimeApiDto> | null;
		/** Whether there are more items on the next page */
		has_more?: boolean | null;
		/** Opaque cursor to pass as ?cursor= to fetch the next page. Null on the last page. */
		cursor?: string | null;
	};
	'projectTimeTracking.updateProjectTime': {
		id?: string | null;
	};
	'projects.create': {
		id?: string | null;
	};
	'projects.delete': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'projects.get': HoldedProjectApiDto;
	'projects.getProjectSummary': Record<string, HoldedJsonValue>;
	'projects.list': {
		items?: Array<HoldedProjectApiDto> | null;
		/** Whether there are more items on the next page */
		has_more?: boolean | null;
		/** Opaque cursor to pass as ?cursor= to fetch the next page. Null on the last page. */
		cursor?: string | null;
	};
	'projects.update': {
		id?: string | null;
	};
	'purchaseOrders.approve': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'purchaseOrders.attachPurchaseOrderFile': {
		id?: string | null;
	};
	'purchaseOrders.create': {
		id?: string | null;
	};
	'purchaseOrders.delete': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'purchaseOrders.get': {
		/** Unique identifier of the document */
		id?: string | null;
		/** Sequential number assigned to the document */
		document_number?: string | null;
		/** Identifier of the contact associated with this document */
		contact_id?: string | null;
		/** Name of the contact associated with this document */
		contact_name?: string | null;
		/** Free-text description of the document */
		description?: string | null;
		/** Issue date of the document in ISO 8601 format */
		date?: string | null;
		/** Payment due date in ISO 8601 format */
		due_date?: string | null;
		/** Sum of all line amounts before tax and discounts, as a decimal string */
		subtotal?: string | null;
		/** Total discount applied to the document, as a decimal string */
		discount?: string | null;
		/** Final amount including taxes and discounts, as a decimal string */
		total?: string | null;
		/** Total tax amount, as a decimal string */
		tax?: string | null;
		/** ISO 4217 currency code */
		currency?: string | null;
		/** Exchange rate between the document currency and the account currency. The amounts are written in the document currency: divide one by this rate to get it in the account currency. 1 when both are the same or no rate was stored */
		currency_change?: string | null;
		/** Current status of the document */
		status?: string | null;
		/** List of tags attached to the document */
		tags?: Array<string> | null;
		/** Identifier of the pipeline stage assigned to this document. Null when no stage is assigned or the document type does not support pipelines (purchase shipments, purchase refunds) */
		pipeline_id?: string | null;
		/** Line items included in the document */
		lines?: Array<{
			/** Unique identifier of the line item */
			line_id?: string | null;
			/** Name or title of the line item */
			name?: string | null;
			/** Detailed description of the line item */
			description?: string | null;
			/** Unit price as a numeric string */
			price?: string | null;
			/** Quantity of units as a numeric string */
			units?: string | null;
			/** Discount percentage applied to this line as a numeric string */
			discount?: string | null;
			/** Primary tax percentage applied to this line as a numeric string */
			tax?: string | null;
			/** List of tax identifiers applied to this line */
			taxes?: Array<string> | null;
			/** Tags attached to this line item */
			tags?: Array<string> | null;
			/** Identifier of the linked product, if any */
			product_id?: string | null;
			/** Identifier of the product variant, if any */
			variant_id?: string | null;
			/** Identifier of the linked service, if any */
			service_id?: string | null;
			/** Stock Keeping Unit code of the product */
			sku?: string | null;
			/** Weight of the item in the account default unit as a numeric string */
			weight?: string | null;
			/** Cost price as a numeric string, or null when the line has no stored cost */
			cost_price?: string | null;
			/** Accounting account code assigned to this line */
			account?: string | null;
			/** Identifier of the project linked to this line */
			project_id?: string | null;
			/** Retention percentage applied to this line as a numeric string */
			retention?: string | null;
			/** Unit of measure for this line item (e.g. kg, units, liters) */
			unit_type?: string | null;
			/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base and posted to account 555. */
			supplied?: boolean | null;
		}> | null;
		/** Internal notes visible only to your team */
		notes?: string | null;
		/** ISO 639-1 language code used for the document */
		language?: string | null;
		/** Date used for accounting purposes, if different from the issue date */
		accounting_date?: string | null;
		/** Timestamp when the document was approved, in Europe/Madrid time with its UTC offset (X-Timezone does not change it) */
		approved_at?: string | null;
		/** Whether the document is still a draft */
		draft?: boolean | null;
		/** User-defined custom fields attached to the document */
		custom_fields?: Array<{
			/** Custom field identifier */
			field?: string | null;
			/** Value stored in the custom field */
			value?: string | null;
		}> | null;
		/** Breakdown of the document subtotal by project, across all its lines */
		projects_summary?: Array<{
			/** Identifier of the project */
			project_id?: string | null;
			/** Subtotal amount allocated to this project, as a decimal string */
			amount?: string | null;
		}> | null;
		/** Identifier of the warehouse associated with this document */
		warehouse_id?: string | null;
		/** DEPRECATED, use shipping_address.type. Shipping display mode: billing, hidden or manual, or the id of an address saved on the contact. */
		shipping?: string | null;
		/** DEPRECATED, use shipping_address. Single-line shipping address text. */
		shipping_data?: string | null;
		/** Structured shipping address for this document. For type billing and contact the address fields come back empty because the data lives on the contact: read it with GET /api/v2/contacts/{contact_id} (bill_address for billing, or the entry of shipping_addresses whose shipping_id equals… */
		shipping_address?: {
			/** Address mode: manual (uses the address fields), billing (the billing address of the contact), hidden (no address displayed) or contact (an address saved on the contact, see contact_address_id) */
			type?: string | null;
			/** Name of the shipping recipient (the given name when family_name is also sent) */
			name?: string | null;
			/** Family name of the shipping recipient */
			family_name?: string | null;
			/** Company or organization of the shipping recipient */
			organization?: string | null;
			/** Primary address line */
			address_line_1?: string | null;
			/** Secondary address line */
			address_line_2?: string | null;
			/** City or locality */
			city?: string | null;
			/** Postal or ZIP code */
			postal_code?: string | null;
			/** State, province, or region */
			province?: string | null;
			/** Country name */
			country?: string | null;
			/** ISO 3166-1 alpha-2 country code */
			country_code?: string | null;
			/** Contact email for shipping */
			email?: string | null;
			/** Contact phone number for shipping */
			phone?: string | null;
			/** Mobile number for shipping */
			mobile?: string | null;
			/** Identifier of an address saved on the contact (shipping_id in the contact shipping_addresses). Required when type is contact */
			contact_address_id?: string | null;
			/** The shipping address as a single line of text */
			full_address?: string | null;
		} | null;
		/** Carrier-specific tracking key or code */
		tracking_key?: string | null;
		/** Name of the shipping carrier */
		tracking_name?: string | null;
		/** Shipment tracking number provided by the carrier */
		tracking_number?: string | null;
		/** Scheduled pickup date in ISO 8601 format */
		pickup_date?: string | null;
		/** Expected delivery date in ISO 8601 format */
		delivery_date?: string | null;
		/** Internal notes about the shipment, not visible to the recipient */
		internal_notes?: string | null;
		/** Source document this purchase order was created from */
		from?: {
			/** Identifier of the source document */
			id?: string | null;
			/** Type of the source document */
			doc_type?: string | null;
		} | null;
		/** Purchase shipments generated from this purchase order */
		to?: Array<{
			/** Identifier of the purchase shipment */
			id?: string | null;
			/** Type of the related document */
			doc_type?: string | null;
		}> | null;
	};
	'purchaseOrders.getPurchaseOrderAttachment': FileOutput;
	'purchaseOrders.getPurchaseOrderPdf': FileOutput;
	'purchaseOrders.getPurchaseOrderReceivedItems': {
		items?: Array<HoldedReceivedItemApiDto> | null;
	};
	'purchaseOrders.list': {
		items?: Array<{
			/** Unique identifier of the document */
			id?: string | null;
			/** Sequential number assigned to the document */
			document_number?: string | null;
			/** Identifier of the contact associated with this document */
			contact_id?: string | null;
			/** Name of the contact associated with this document */
			contact_name?: string | null;
			/** Free-text description of the document */
			description?: string | null;
			/** Issue date of the document in ISO 8601 format */
			date?: string | null;
			/** Payment due date in ISO 8601 format */
			due_date?: string | null;
			/** Sum of all line amounts before tax and discounts, as a decimal string */
			subtotal?: string | null;
			/** Total discount applied to the document, as a decimal string */
			discount?: string | null;
			/** Final amount including taxes and discounts, as a decimal string */
			total?: string | null;
			/** Total tax amount, as a decimal string */
			tax?: string | null;
			/** ISO 4217 currency code */
			currency?: string | null;
			/** Exchange rate between the document currency and the account currency. The amounts are written in the document currency: divide one by this rate to get it in the account currency. 1 when both are the same or no rate was stored */
			currency_change?: string | null;
			/** Current status of the document */
			status?: string | null;
			/** List of tags attached to the document */
			tags?: Array<string> | null;
			/** Identifier of the pipeline stage assigned to this document. Null when no stage is assigned or the document type does not support pipelines (purchase shipments, purchase refunds) */
			pipeline_id?: string | null;
			/** Line items included in the document */
			lines?: Array<{
				/** Unique identifier of the line item */
				line_id?: string | null;
				/** Name or title of the line item */
				name?: string | null;
				/** Detailed description of the line item */
				description?: string | null;
				/** Unit price as a numeric string */
				price?: string | null;
				/** Quantity of units as a numeric string */
				units?: string | null;
				/** Discount percentage applied to this line as a numeric string */
				discount?: string | null;
				/** Primary tax percentage applied to this line as a numeric string */
				tax?: string | null;
				/** List of tax identifiers applied to this line */
				taxes?: Array<string> | null;
				/** Tags attached to this line item */
				tags?: Array<string> | null;
				/** Identifier of the linked product, if any */
				product_id?: string | null;
				/** Identifier of the product variant, if any */
				variant_id?: string | null;
				/** Identifier of the linked service, if any */
				service_id?: string | null;
				/** Stock Keeping Unit code of the product */
				sku?: string | null;
				/** Weight of the item in the account default unit as a numeric string */
				weight?: string | null;
				/** Cost price as a numeric string, or null when the line has no stored cost */
				cost_price?: string | null;
				/** Accounting account code assigned to this line */
				account?: string | null;
				/** Identifier of the project linked to this line */
				project_id?: string | null;
				/** Retention percentage applied to this line as a numeric string */
				retention?: string | null;
				/** Unit of measure for this line item (e.g. kg, units, liters) */
				unit_type?: string | null;
				/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base and posted to account 555. */
				supplied?: boolean | null;
			}> | null;
		}> | null;
		has_more?: boolean | null;
		/** Opaque cursor to pass as ?cursor= to fetch the next page. Null on the last page. */
		cursor?: string | null;
	};
	'purchaseOrders.listPurchaseOrderAttachments': {
		items?: Array<Record<string, HoldedJsonValue>> | null;
		cursor?: string | null;
		has_more?: boolean | null;
	};
	'purchaseOrders.receive': {
		id?: string | null;
	};
	'purchaseOrders.send': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'purchaseOrders.setPurchaseOrderPipeline': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'purchaseOrders.update': {
		id?: string | null;
	};
	'purchaseReceipts.create': {
		id?: string | null;
	};
	'purchaseReceipts.delete': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'purchaseReceipts.get': {
		/** Unique identifier of the document */
		id?: string | null;
		/** Sequential number assigned to the document */
		document_number?: string | null;
		/** Identifier of the contact associated with this document */
		contact_id?: string | null;
		/** Name of the contact associated with this document */
		contact_name?: string | null;
		/** Free-text description of the document */
		description?: string | null;
		/** Issue date of the document in ISO 8601 format */
		date?: string | null;
		/** Payment due date in ISO 8601 format */
		due_date?: string | null;
		/** Sum of all line amounts before tax and discounts, as a decimal string */
		subtotal?: string | null;
		/** Total discount applied to the document, as a decimal string */
		discount?: string | null;
		/** Final amount including taxes and discounts, as a decimal string */
		total?: string | null;
		/** Total tax amount, as a decimal string */
		tax?: string | null;
		/** ISO 4217 currency code */
		currency?: string | null;
		/** Exchange rate between the document currency and the account currency. The amounts are written in the document currency: divide one by this rate to get it in the account currency. 1 when both are the same or no rate was stored */
		currency_change?: string | null;
		/** Current status of the document */
		status?: string | null;
		/** List of tags attached to the document */
		tags?: Array<string> | null;
		/** Identifier of the pipeline stage assigned to this document. Null when no stage is assigned or the document type does not support pipelines (purchase shipments, purchase refunds) */
		pipeline_id?: string | null;
		/** Line items included in the document */
		lines?: Array<{
			/** Unique identifier of the line item */
			line_id?: string | null;
			/** Name or title of the line item */
			name?: string | null;
			/** Detailed description of the line item */
			description?: string | null;
			/** Unit price as a numeric string */
			price?: string | null;
			/** Quantity of units as a numeric string */
			units?: string | null;
			/** Discount percentage applied to this line as a numeric string */
			discount?: string | null;
			/** Primary tax percentage applied to this line as a numeric string */
			tax?: string | null;
			/** List of tax identifiers applied to this line */
			taxes?: Array<string> | null;
			/** Tags attached to this line item */
			tags?: Array<string> | null;
			/** Identifier of the linked product, if any */
			product_id?: string | null;
			/** Identifier of the product variant, if any */
			variant_id?: string | null;
			/** Identifier of the linked service, if any */
			service_id?: string | null;
			/** Stock Keeping Unit code of the product */
			sku?: string | null;
			/** Weight of the item in the account default unit as a numeric string */
			weight?: string | null;
			/** Cost price as a numeric string, or null when the line has no stored cost */
			cost_price?: string | null;
			/** Accounting account code assigned to this line */
			account?: string | null;
			/** Identifier of the project linked to this line */
			project_id?: string | null;
			/** Retention percentage applied to this line as a numeric string */
			retention?: string | null;
			/** Unit of measure for this line item (e.g. kg, units, liters) */
			unit_type?: string | null;
			/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base and posted to account 555. */
			supplied?: boolean | null;
		}> | null;
		/** Internal notes visible only to your team */
		notes?: string | null;
		/** ISO 639-1 language code used for the document */
		language?: string | null;
		/** Date used for accounting purposes, if different from the issue date */
		accounting_date?: string | null;
		/** Timestamp when the document was approved, in Europe/Madrid time with its UTC offset (X-Timezone does not change it) */
		approved_at?: string | null;
		/** Whether the document is still a draft */
		draft?: boolean | null;
		/** User-defined custom fields attached to the document */
		custom_fields?: Array<{
			/** Custom field identifier */
			field?: string | null;
			/** Value stored in the custom field */
			value?: string | null;
		}> | null;
		/** Breakdown of the document subtotal by project, across all its lines */
		projects_summary?: Array<{
			/** Identifier of the project */
			project_id?: string | null;
			/** Subtotal amount allocated to this project, as a decimal string */
			amount?: string | null;
		}> | null;
		/** Identifier of the warehouse associated with this document */
		warehouse_id?: string | null;
		/** DEPRECATED, use shipping_address.type. Shipping display mode: billing, hidden or manual, or the id of an address saved on the contact. */
		shipping?: string | null;
		/** DEPRECATED, use shipping_address. Single-line shipping address text. */
		shipping_data?: string | null;
		/** Structured shipping address for this document. For type billing and contact the address fields come back empty because the data lives on the contact: read it with GET /api/v2/contacts/{contact_id} (bill_address for billing, or the entry of shipping_addresses whose shipping_id equals… */
		shipping_address?: {
			/** Address mode: manual (uses the address fields), billing (the billing address of the contact), hidden (no address displayed) or contact (an address saved on the contact, see contact_address_id) */
			type?: string | null;
			/** Name of the shipping recipient (the given name when family_name is also sent) */
			name?: string | null;
			/** Family name of the shipping recipient */
			family_name?: string | null;
			/** Company or organization of the shipping recipient */
			organization?: string | null;
			/** Primary address line */
			address_line_1?: string | null;
			/** Secondary address line */
			address_line_2?: string | null;
			/** City or locality */
			city?: string | null;
			/** Postal or ZIP code */
			postal_code?: string | null;
			/** State, province, or region */
			province?: string | null;
			/** Country name */
			country?: string | null;
			/** ISO 3166-1 alpha-2 country code */
			country_code?: string | null;
			/** Contact email for shipping */
			email?: string | null;
			/** Contact phone number for shipping */
			phone?: string | null;
			/** Mobile number for shipping */
			mobile?: string | null;
			/** Identifier of an address saved on the contact (shipping_id in the contact shipping_addresses). Required when type is contact */
			contact_address_id?: string | null;
			/** The shipping address as a single line of text */
			full_address?: string | null;
		} | null;
		/** Identifier of the default payment method for this document */
		payment_method_id?: string | null;
		/** Total amount already paid, as a decimal string */
		payments_total?: string | null;
		/** Remaining amount to be paid, as a decimal string */
		payments_pending?: string | null;
		/** Total refunded amount, as a decimal string */
		payments_refunds?: string | null;
		/** Breakdown of individual payments recorded against this document */
		payments_detail?: Array<{
			/** Unique identifier of the payment */
			id?: string | null;
			/** Payment amount as a decimal string */
			amount?: string | null;
			/** Payment date in ISO 8601 format */
			date?: string | null;
			/** Identifier of the treasury account used for this payment */
			bank_id?: string | null;
		}> | null;
		/** Rich-text body content printed on the purchase receipt */
		body?: string | null;
		/** Split payment schedule with individual due dates and amounts */
		multiple_due_dates?: Array<{
			/** Due date for this instalment in ISO 8601 format */
			date?: string | null;
			/** Amount due for this instalment as a decimal string */
			amount?: string | null;
		}> | null;
		/** Source document this purchase receipt was created from */
		from?: {
			/** Identifier of the source document */
			id?: string | null;
			/** Type of the source document */
			doc_type?: string | null;
		} | null;
	};
	'purchaseReceipts.list': {
		items?: Array<{
			/** Unique identifier of the document */
			id?: string | null;
			/** Sequential number assigned to the document */
			document_number?: string | null;
			/** Identifier of the contact associated with this document */
			contact_id?: string | null;
			/** Name of the contact associated with this document */
			contact_name?: string | null;
			/** Free-text description of the document */
			description?: string | null;
			/** Issue date of the document in ISO 8601 format */
			date?: string | null;
			/** Payment due date in ISO 8601 format */
			due_date?: string | null;
			/** Sum of all line amounts before tax and discounts, as a decimal string */
			subtotal?: string | null;
			/** Total discount applied to the document, as a decimal string */
			discount?: string | null;
			/** Final amount including taxes and discounts, as a decimal string */
			total?: string | null;
			/** Total tax amount, as a decimal string */
			tax?: string | null;
			/** ISO 4217 currency code */
			currency?: string | null;
			/** Exchange rate between the document currency and the account currency. The amounts are written in the document currency: divide one by this rate to get it in the account currency. 1 when both are the same or no rate was stored */
			currency_change?: string | null;
			/** Current status of the document */
			status?: string | null;
			/** List of tags attached to the document */
			tags?: Array<string> | null;
			/** Identifier of the pipeline stage assigned to this document. Null when no stage is assigned or the document type does not support pipelines (purchase shipments, purchase refunds) */
			pipeline_id?: string | null;
			/** Line items included in the document */
			lines?: Array<{
				/** Unique identifier of the line item */
				line_id?: string | null;
				/** Name or title of the line item */
				name?: string | null;
				/** Detailed description of the line item */
				description?: string | null;
				/** Unit price as a numeric string */
				price?: string | null;
				/** Quantity of units as a numeric string */
				units?: string | null;
				/** Discount percentage applied to this line as a numeric string */
				discount?: string | null;
				/** Primary tax percentage applied to this line as a numeric string */
				tax?: string | null;
				/** List of tax identifiers applied to this line */
				taxes?: Array<string> | null;
				/** Tags attached to this line item */
				tags?: Array<string> | null;
				/** Identifier of the linked product, if any */
				product_id?: string | null;
				/** Identifier of the product variant, if any */
				variant_id?: string | null;
				/** Identifier of the linked service, if any */
				service_id?: string | null;
				/** Stock Keeping Unit code of the product */
				sku?: string | null;
				/** Weight of the item in the account default unit as a numeric string */
				weight?: string | null;
				/** Cost price as a numeric string, or null when the line has no stored cost */
				cost_price?: string | null;
				/** Accounting account code assigned to this line */
				account?: string | null;
				/** Identifier of the project linked to this line */
				project_id?: string | null;
				/** Retention percentage applied to this line as a numeric string */
				retention?: string | null;
				/** Unit of measure for this line item (e.g. kg, units, liters) */
				unit_type?: string | null;
				/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base and posted to account 555. */
				supplied?: boolean | null;
			}> | null;
			/** Identifier of the default payment method for this purchase receipt */
			payment_method_id?: string | null;
			/** Total amount already paid, as a decimal string */
			payments_total?: string | null;
			/** Remaining amount to be paid, as a decimal string */
			payments_pending?: string | null;
		}> | null;
		has_more?: boolean | null;
		/** Opaque cursor to pass as ?cursor= to fetch the next page. Null on the last page. */
		cursor?: string | null;
	};
	'purchaseReceipts.update': {
		id?: string | null;
	};
	'purchaseShipments.approve': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'purchaseShipments.create': {
		id?: string | null;
	};
	'purchaseShipments.delete': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'purchaseShipments.get': {
		/** Unique identifier of the document */
		id?: string | null;
		/** Sequential number assigned to the document */
		document_number?: string | null;
		/** Identifier of the contact associated with this document */
		contact_id?: string | null;
		/** Name of the contact associated with this document */
		contact_name?: string | null;
		/** Free-text description of the document */
		description?: string | null;
		/** Issue date of the document in ISO 8601 format */
		date?: string | null;
		/** Payment due date in ISO 8601 format */
		due_date?: string | null;
		/** Sum of all line amounts before tax and discounts, as a decimal string */
		subtotal?: string | null;
		/** Total discount applied to the document, as a decimal string */
		discount?: string | null;
		/** Final amount including taxes and discounts, as a decimal string */
		total?: string | null;
		/** Total tax amount, as a decimal string */
		tax?: string | null;
		/** ISO 4217 currency code */
		currency?: string | null;
		/** Exchange rate between the document currency and the account currency. The amounts are written in the document currency: divide one by this rate to get it in the account currency. 1 when both are the same or no rate was stored */
		currency_change?: string | null;
		/** Current status of the document */
		status?: string | null;
		/** List of tags attached to the document */
		tags?: Array<string> | null;
		/** Identifier of the pipeline stage assigned to this document. Null when no stage is assigned or the document type does not support pipelines (purchase shipments, purchase refunds) */
		pipeline_id?: string | null;
		/** Line items included in the document */
		lines?: Array<{
			/** Unique identifier of the line item */
			line_id?: string | null;
			/** Name or title of the line item */
			name?: string | null;
			/** Detailed description of the line item */
			description?: string | null;
			/** Unit price as a numeric string */
			price?: string | null;
			/** Quantity of units as a numeric string */
			units?: string | null;
			/** Discount percentage applied to this line as a numeric string */
			discount?: string | null;
			/** Primary tax percentage applied to this line as a numeric string */
			tax?: string | null;
			/** List of tax identifiers applied to this line */
			taxes?: Array<string> | null;
			/** Tags attached to this line item */
			tags?: Array<string> | null;
			/** Identifier of the linked product, if any */
			product_id?: string | null;
			/** Identifier of the product variant, if any */
			variant_id?: string | null;
			/** Identifier of the linked service, if any */
			service_id?: string | null;
			/** Stock Keeping Unit code of the product */
			sku?: string | null;
			/** Weight of the item in the account default unit as a numeric string */
			weight?: string | null;
			/** Cost price as a numeric string, or null when the line has no stored cost */
			cost_price?: string | null;
			/** Accounting account code assigned to this line */
			account?: string | null;
			/** Identifier of the project linked to this line */
			project_id?: string | null;
			/** Retention percentage applied to this line as a numeric string */
			retention?: string | null;
			/** Unit of measure for this line item (e.g. kg, units, liters) */
			unit_type?: string | null;
			/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base and posted to account 555. */
			supplied?: boolean | null;
		}> | null;
		/** Internal notes visible only to your team */
		notes?: string | null;
		/** ISO 639-1 language code used for the document */
		language?: string | null;
		/** Date used for accounting purposes, if different from the issue date */
		accounting_date?: string | null;
		/** Timestamp when the document was approved, in Europe/Madrid time with its UTC offset (X-Timezone does not change it) */
		approved_at?: string | null;
		/** Whether the document is still a draft */
		draft?: boolean | null;
		/** User-defined custom fields attached to the document */
		custom_fields?: Array<{
			/** Custom field identifier */
			field?: string | null;
			/** Value stored in the custom field */
			value?: string | null;
		}> | null;
		/** Breakdown of the document subtotal by project, across all its lines */
		projects_summary?: Array<{
			/** Identifier of the project */
			project_id?: string | null;
			/** Subtotal amount allocated to this project, as a decimal string */
			amount?: string | null;
		}> | null;
		/** Identifier of the warehouse associated with this document */
		warehouse_id?: string | null;
		/** DEPRECATED, use shipping_address.type. Shipping display mode: billing, hidden or manual, or the id of an address saved on the contact. */
		shipping?: string | null;
		/** DEPRECATED, use shipping_address. Single-line shipping address text. */
		shipping_data?: string | null;
		/** Structured shipping address for this document. For type billing and contact the address fields come back empty because the data lives on the contact: read it with GET /api/v2/contacts/{contact_id} (bill_address for billing, or the entry of shipping_addresses whose shipping_id equals… */
		shipping_address?: {
			/** Address mode: manual (uses the address fields), billing (the billing address of the contact), hidden (no address displayed) or contact (an address saved on the contact, see contact_address_id) */
			type?: string | null;
			/** Name of the shipping recipient (the given name when family_name is also sent) */
			name?: string | null;
			/** Family name of the shipping recipient */
			family_name?: string | null;
			/** Company or organization of the shipping recipient */
			organization?: string | null;
			/** Primary address line */
			address_line_1?: string | null;
			/** Secondary address line */
			address_line_2?: string | null;
			/** City or locality */
			city?: string | null;
			/** Postal or ZIP code */
			postal_code?: string | null;
			/** State, province, or region */
			province?: string | null;
			/** Country name */
			country?: string | null;
			/** ISO 3166-1 alpha-2 country code */
			country_code?: string | null;
			/** Contact email for shipping */
			email?: string | null;
			/** Contact phone number for shipping */
			phone?: string | null;
			/** Mobile number for shipping */
			mobile?: string | null;
			/** Identifier of an address saved on the contact (shipping_id in the contact shipping_addresses). Required when type is contact */
			contact_address_id?: string | null;
			/** The shipping address as a single line of text */
			full_address?: string | null;
		} | null;
		/** Whether this purchase shipment is a dropshipping delivery */
		dropshipping?: boolean | null;
		/** Tax deduction date in ISO 8601 format */
		deduction_date?: string | null;
		/** Source document this purchase shipment was created from */
		from?: {
			/** Identifier of the source document */
			id?: string | null;
			/** Type of the source document */
			doc_type?: string | null;
		} | null;
	};
	'purchaseShipments.list': {
		items?: Array<{
			/** Unique identifier of the document */
			id?: string | null;
			/** Sequential number assigned to the document */
			document_number?: string | null;
			/** Identifier of the contact associated with this document */
			contact_id?: string | null;
			/** Name of the contact associated with this document */
			contact_name?: string | null;
			/** Free-text description of the document */
			description?: string | null;
			/** Issue date of the document in ISO 8601 format */
			date?: string | null;
			/** Payment due date in ISO 8601 format */
			due_date?: string | null;
			/** Sum of all line amounts before tax and discounts, as a decimal string */
			subtotal?: string | null;
			/** Total discount applied to the document, as a decimal string */
			discount?: string | null;
			/** Final amount including taxes and discounts, as a decimal string */
			total?: string | null;
			/** Total tax amount, as a decimal string */
			tax?: string | null;
			/** ISO 4217 currency code */
			currency?: string | null;
			/** Exchange rate between the document currency and the account currency. The amounts are written in the document currency: divide one by this rate to get it in the account currency. 1 when both are the same or no rate was stored */
			currency_change?: string | null;
			/** Current status of the document */
			status?: string | null;
			/** List of tags attached to the document */
			tags?: Array<string> | null;
			/** Identifier of the pipeline stage assigned to this document. Null when no stage is assigned or the document type does not support pipelines (purchase shipments, purchase refunds) */
			pipeline_id?: string | null;
			/** Line items included in the document */
			lines?: Array<{
				/** Unique identifier of the line item */
				line_id?: string | null;
				/** Name or title of the line item */
				name?: string | null;
				/** Detailed description of the line item */
				description?: string | null;
				/** Unit price as a numeric string */
				price?: string | null;
				/** Quantity of units as a numeric string */
				units?: string | null;
				/** Discount percentage applied to this line as a numeric string */
				discount?: string | null;
				/** Primary tax percentage applied to this line as a numeric string */
				tax?: string | null;
				/** List of tax identifiers applied to this line */
				taxes?: Array<string> | null;
				/** Tags attached to this line item */
				tags?: Array<string> | null;
				/** Identifier of the linked product, if any */
				product_id?: string | null;
				/** Identifier of the product variant, if any */
				variant_id?: string | null;
				/** Identifier of the linked service, if any */
				service_id?: string | null;
				/** Stock Keeping Unit code of the product */
				sku?: string | null;
				/** Weight of the item in the account default unit as a numeric string */
				weight?: string | null;
				/** Cost price as a numeric string, or null when the line has no stored cost */
				cost_price?: string | null;
				/** Accounting account code assigned to this line */
				account?: string | null;
				/** Identifier of the project linked to this line */
				project_id?: string | null;
				/** Retention percentage applied to this line as a numeric string */
				retention?: string | null;
				/** Unit of measure for this line item (e.g. kg, units, liters) */
				unit_type?: string | null;
				/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base and posted to account 555. */
				supplied?: boolean | null;
			}> | null;
		}> | null;
		has_more?: boolean | null;
		/** Opaque cursor to pass as ?cursor= to fetch the next page. Null on the last page. */
		cursor?: string | null;
	};
	'purchaseShipments.update': {
		id?: string | null;
	};
	'purchases.approve': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'purchases.attachPurchaseFile': {
		id?: string | null;
	};
	'purchases.create': {
		id?: string | null;
	};
	'purchases.createPurchasePayment': {
		/** Status of the document after the payment: `completed` once nothing is pending, `partial` while part is; a document in another state (e.g. `cancelled`) keeps it. */
		status?: string | null;
	};
	'purchases.createPurchaseRefund': {
		id?: string | null;
	};
	'purchases.delete': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'purchases.get': {
		/** Unique identifier of the document */
		id?: string | null;
		/** Sequential number assigned to the document */
		document_number?: string | null;
		/** Identifier of the contact associated with this document */
		contact_id?: string | null;
		/** Name of the contact associated with this document */
		contact_name?: string | null;
		/** Free-text description of the document */
		description?: string | null;
		/** Issue date of the document in ISO 8601 format */
		date?: string | null;
		/** Payment due date in ISO 8601 format */
		due_date?: string | null;
		/** Sum of all line amounts before tax and discounts, as a decimal string */
		subtotal?: string | null;
		/** Total discount applied to the document, as a decimal string */
		discount?: string | null;
		/** Final amount including taxes and discounts, as a decimal string */
		total?: string | null;
		/** Total tax amount, as a decimal string */
		tax?: string | null;
		/** ISO 4217 currency code */
		currency?: string | null;
		/** Exchange rate between the document currency and the account currency. The amounts are written in the document currency: divide one by this rate to get it in the account currency. 1 when both are the same or no rate was stored */
		currency_change?: string | null;
		/** Current status of the document */
		status?: string | null;
		/** List of tags attached to the document */
		tags?: Array<string> | null;
		/** Identifier of the pipeline stage assigned to this document. Null when no stage is assigned or the document type does not support pipelines (purchase shipments, purchase refunds) */
		pipeline_id?: string | null;
		/** Line items included in the document */
		lines?: Array<{
			/** Unique identifier of the line item */
			line_id?: string | null;
			/** Name or title of the line item */
			name?: string | null;
			/** Detailed description of the line item */
			description?: string | null;
			/** Unit price as a numeric string */
			price?: string | null;
			/** Quantity of units as a numeric string */
			units?: string | null;
			/** Discount percentage applied to this line as a numeric string */
			discount?: string | null;
			/** Primary tax percentage applied to this line as a numeric string */
			tax?: string | null;
			/** List of tax identifiers applied to this line */
			taxes?: Array<string> | null;
			/** Tags attached to this line item */
			tags?: Array<string> | null;
			/** Identifier of the linked product, if any */
			product_id?: string | null;
			/** Identifier of the product variant, if any */
			variant_id?: string | null;
			/** Identifier of the linked service, if any */
			service_id?: string | null;
			/** Stock Keeping Unit code of the product */
			sku?: string | null;
			/** Weight of the item in the account default unit as a numeric string */
			weight?: string | null;
			/** Cost price as a numeric string, or null when the line has no stored cost */
			cost_price?: string | null;
			/** Accounting account code assigned to this line */
			account?: string | null;
			/** Identifier of the project linked to this line */
			project_id?: string | null;
			/** Retention percentage applied to this line as a numeric string */
			retention?: string | null;
			/** Unit of measure for this line item (e.g. kg, units, liters) */
			unit_type?: string | null;
			/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base and posted to account 555. */
			supplied?: boolean | null;
		}> | null;
		/** Internal notes visible only to your team */
		notes?: string | null;
		/** ISO 639-1 language code used for the document */
		language?: string | null;
		/** Date used for accounting purposes, if different from the issue date */
		accounting_date?: string | null;
		/** Timestamp when the document was approved, in Europe/Madrid time with its UTC offset (X-Timezone does not change it) */
		approved_at?: string | null;
		/** Whether the document is still a draft */
		draft?: boolean | null;
		/** User-defined custom fields attached to the document */
		custom_fields?: Array<{
			/** Custom field identifier */
			field?: string | null;
			/** Value stored in the custom field */
			value?: string | null;
		}> | null;
		/** Breakdown of the document subtotal by project, across all its lines */
		projects_summary?: Array<{
			/** Identifier of the project */
			project_id?: string | null;
			/** Subtotal amount allocated to this project, as a decimal string */
			amount?: string | null;
		}> | null;
		/** Identifier of the warehouse associated with this document */
		warehouse_id?: string | null;
		/** DEPRECATED, use shipping_address.type. Shipping display mode: billing, hidden or manual, or the id of an address saved on the contact. */
		shipping?: string | null;
		/** DEPRECATED, use shipping_address. Single-line shipping address text. */
		shipping_data?: string | null;
		/** Structured shipping address for this document. For type billing and contact the address fields come back empty because the data lives on the contact: read it with GET /api/v2/contacts/{contact_id} (bill_address for billing, or the entry of shipping_addresses whose shipping_id equals… */
		shipping_address?: {
			/** Address mode: manual (uses the address fields), billing (the billing address of the contact), hidden (no address displayed) or contact (an address saved on the contact, see contact_address_id) */
			type?: string | null;
			/** Name of the shipping recipient (the given name when family_name is also sent) */
			name?: string | null;
			/** Family name of the shipping recipient */
			family_name?: string | null;
			/** Company or organization of the shipping recipient */
			organization?: string | null;
			/** Primary address line */
			address_line_1?: string | null;
			/** Secondary address line */
			address_line_2?: string | null;
			/** City or locality */
			city?: string | null;
			/** Postal or ZIP code */
			postal_code?: string | null;
			/** State, province, or region */
			province?: string | null;
			/** Country name */
			country?: string | null;
			/** ISO 3166-1 alpha-2 country code */
			country_code?: string | null;
			/** Contact email for shipping */
			email?: string | null;
			/** Contact phone number for shipping */
			phone?: string | null;
			/** Mobile number for shipping */
			mobile?: string | null;
			/** Identifier of an address saved on the contact (shipping_id in the contact shipping_addresses). Required when type is contact */
			contact_address_id?: string | null;
			/** The shipping address as a single line of text */
			full_address?: string | null;
		} | null;
		/** Identifier of the default payment method for this document */
		payment_method_id?: string | null;
		/** Total amount already paid, as a decimal string */
		payments_total?: string | null;
		/** Remaining amount to be paid, as a decimal string */
		payments_pending?: string | null;
		/** Total refunded amount, as a decimal string */
		payments_refunds?: string | null;
		/** Breakdown of individual payments recorded against this document */
		payments_detail?: Array<{
			/** Unique identifier of the payment */
			id?: string | null;
			/** Payment amount as a decimal string */
			amount?: string | null;
			/** Payment date in ISO 8601 format */
			date?: string | null;
			/** Identifier of the treasury account used for this payment */
			bank_id?: string | null;
		}> | null;
		/** Rich-text body content printed on the purchase */
		body?: string | null;
		/** Internal number ("Num interno" in Holded) assigned from the numbering series when internal numbering is enabled for purchases. Distinct from document_number, which holds the supplier number. Null when none has been assigned */
		internal_number?: string | null;
		/** Identifier of the numbering series the purchase belongs to. Null when the purchase has no series */
		number_line_id?: string | null;
		/** Accounting date of the purchase ("Fecha contable" in Holded), which drives the tax deduction period. Null when not explicitly set on the document */
		deduction_date?: string | null;
		/** Split payment schedule with individual due dates and amounts */
		multiple_due_dates?: Array<{
			/** Due date for this instalment in ISO 8601 format */
			date?: string | null;
			/** Amount due for this instalment as a decimal string */
			amount?: string | null;
		}> | null;
		/** Expected payment date used for cash-flow forecasting */
		forecast_date?: string | null;
		/** Source document this purchase was created from */
		from?: {
			/** Identifier of the source document */
			id?: string | null;
			/** Type of the source document */
			doc_type?: string | null;
		} | null;
	};
	'purchases.getPurchaseAttachment': FileOutput;
	'purchases.getPurchaseRefund': {
		/** Unique identifier of the document */
		id?: string | null;
		/** Sequential number assigned to the document */
		document_number?: string | null;
		/** Identifier of the contact associated with this document */
		contact_id?: string | null;
		/** Name of the contact associated with this document */
		contact_name?: string | null;
		/** Free-text description of the document */
		description?: string | null;
		/** Issue date of the document in ISO 8601 format */
		date?: string | null;
		/** Payment due date in ISO 8601 format */
		due_date?: string | null;
		/** Sum of all line amounts before tax and discounts, as a decimal string */
		subtotal?: string | null;
		/** Total discount applied to the document, as a decimal string */
		discount?: string | null;
		/** Final amount including taxes and discounts, as a decimal string */
		total?: string | null;
		/** Total tax amount, as a decimal string */
		tax?: string | null;
		/** ISO 4217 currency code */
		currency?: string | null;
		/** Exchange rate between the document currency and the account currency. The amounts are written in the document currency: divide one by this rate to get it in the account currency. 1 when both are the same or no rate was stored */
		currency_change?: string | null;
		/** Current status of the document */
		status?: string | null;
		/** List of tags attached to the document */
		tags?: Array<string> | null;
		/** Identifier of the pipeline stage assigned to this document. Null when no stage is assigned or the document type does not support pipelines (purchase shipments, purchase refunds) */
		pipeline_id?: string | null;
		/** Line items included in the document */
		lines?: Array<{
			/** Unique identifier of the line item */
			line_id?: string | null;
			/** Name or title of the line item */
			name?: string | null;
			/** Detailed description of the line item */
			description?: string | null;
			/** Unit price as a numeric string */
			price?: string | null;
			/** Quantity of units as a numeric string */
			units?: string | null;
			/** Discount percentage applied to this line as a numeric string */
			discount?: string | null;
			/** Primary tax percentage applied to this line as a numeric string */
			tax?: string | null;
			/** List of tax identifiers applied to this line */
			taxes?: Array<string> | null;
			/** Tags attached to this line item */
			tags?: Array<string> | null;
			/** Identifier of the linked product, if any */
			product_id?: string | null;
			/** Identifier of the product variant, if any */
			variant_id?: string | null;
			/** Identifier of the linked service, if any */
			service_id?: string | null;
			/** Stock Keeping Unit code of the product */
			sku?: string | null;
			/** Weight of the item in the account default unit as a numeric string */
			weight?: string | null;
			/** Cost price as a numeric string, or null when the line has no stored cost */
			cost_price?: string | null;
			/** Accounting account code assigned to this line */
			account?: string | null;
			/** Identifier of the project linked to this line */
			project_id?: string | null;
			/** Retention percentage applied to this line as a numeric string */
			retention?: string | null;
			/** Unit of measure for this line item (e.g. kg, units, liters) */
			unit_type?: string | null;
			/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base and posted to account 555. */
			supplied?: boolean | null;
		}> | null;
		/** Internal notes visible only to your team */
		notes?: string | null;
		/** ISO 639-1 language code used for the document */
		language?: string | null;
		/** Date used for accounting purposes, if different from the issue date */
		accounting_date?: string | null;
		/** Timestamp when the document was approved, in Europe/Madrid time with its UTC offset (X-Timezone does not change it) */
		approved_at?: string | null;
		/** Whether the document is still a draft */
		draft?: boolean | null;
		/** User-defined custom fields attached to the document */
		custom_fields?: Array<{
			/** Custom field identifier */
			field?: string | null;
			/** Value stored in the custom field */
			value?: string | null;
		}> | null;
		/** Breakdown of the document subtotal by project, across all its lines */
		projects_summary?: Array<{
			/** Identifier of the project */
			project_id?: string | null;
			/** Subtotal amount allocated to this project, as a decimal string */
			amount?: string | null;
		}> | null;
		/** Identifier of the warehouse associated with this document */
		warehouse_id?: string | null;
		/** DEPRECATED, use shipping_address.type. Shipping display mode: billing, hidden or manual, or the id of an address saved on the contact. */
		shipping?: string | null;
		/** DEPRECATED, use shipping_address. Single-line shipping address text. */
		shipping_data?: string | null;
		/** Structured shipping address for this document. For type billing and contact the address fields come back empty because the data lives on the contact: read it with GET /api/v2/contacts/{contact_id} (bill_address for billing, or the entry of shipping_addresses whose shipping_id equals… */
		shipping_address?: {
			/** Address mode: manual (uses the address fields), billing (the billing address of the contact), hidden (no address displayed) or contact (an address saved on the contact, see contact_address_id) */
			type?: string | null;
			/** Name of the shipping recipient (the given name when family_name is also sent) */
			name?: string | null;
			/** Family name of the shipping recipient */
			family_name?: string | null;
			/** Company or organization of the shipping recipient */
			organization?: string | null;
			/** Primary address line */
			address_line_1?: string | null;
			/** Secondary address line */
			address_line_2?: string | null;
			/** City or locality */
			city?: string | null;
			/** Postal or ZIP code */
			postal_code?: string | null;
			/** State, province, or region */
			province?: string | null;
			/** Country name */
			country?: string | null;
			/** ISO 3166-1 alpha-2 country code */
			country_code?: string | null;
			/** Contact email for shipping */
			email?: string | null;
			/** Contact phone number for shipping */
			phone?: string | null;
			/** Mobile number for shipping */
			mobile?: string | null;
			/** Identifier of an address saved on the contact (shipping_id in the contact shipping_addresses). Required when type is contact */
			contact_address_id?: string | null;
			/** The shipping address as a single line of text */
			full_address?: string | null;
		} | null;
		/** Identifier of the default payment method for this document */
		payment_method_id?: string | null;
		/** Total amount already paid, as a decimal string */
		payments_total?: string | null;
		/** Remaining amount to be paid, as a decimal string */
		payments_pending?: string | null;
		/** Total refunded amount, as a decimal string */
		payments_refunds?: string | null;
		/** Breakdown of individual payments recorded against this document */
		payments_detail?: Array<{
			/** Unique identifier of the payment */
			id?: string | null;
			/** Payment amount as a decimal string */
			amount?: string | null;
			/** Payment date in ISO 8601 format */
			date?: string | null;
			/** Identifier of the treasury account used for this payment */
			bank_id?: string | null;
		}> | null;
		/** Rich-text body content printed on the purchase refund */
		body?: string | null;
		/** Source document this purchase refund was created from */
		from?: {
			/** Identifier of the source document */
			id?: string | null;
			/** Type of the source document */
			doc_type?: string | null;
		} | null;
	};
	'purchases.list': {
		items?: Array<{
			/** Unique identifier of the document */
			id?: string | null;
			/** Sequential number assigned to the document */
			document_number?: string | null;
			/** Identifier of the contact associated with this document */
			contact_id?: string | null;
			/** Name of the contact associated with this document */
			contact_name?: string | null;
			/** Free-text description of the document */
			description?: string | null;
			/** Issue date of the document in ISO 8601 format */
			date?: string | null;
			/** Payment due date in ISO 8601 format */
			due_date?: string | null;
			/** Sum of all line amounts before tax and discounts, as a decimal string */
			subtotal?: string | null;
			/** Total discount applied to the document, as a decimal string */
			discount?: string | null;
			/** Final amount including taxes and discounts, as a decimal string */
			total?: string | null;
			/** Total tax amount, as a decimal string */
			tax?: string | null;
			/** ISO 4217 currency code */
			currency?: string | null;
			/** Exchange rate between the document currency and the account currency. The amounts are written in the document currency: divide one by this rate to get it in the account currency. 1 when both are the same or no rate was stored */
			currency_change?: string | null;
			/** Current status of the document */
			status?: string | null;
			/** List of tags attached to the document */
			tags?: Array<string> | null;
			/** Identifier of the pipeline stage assigned to this document. Null when no stage is assigned or the document type does not support pipelines (purchase shipments, purchase refunds) */
			pipeline_id?: string | null;
			/** Line items included in the document */
			lines?: Array<{
				/** Unique identifier of the line item */
				line_id?: string | null;
				/** Name or title of the line item */
				name?: string | null;
				/** Detailed description of the line item */
				description?: string | null;
				/** Unit price as a numeric string */
				price?: string | null;
				/** Quantity of units as a numeric string */
				units?: string | null;
				/** Discount percentage applied to this line as a numeric string */
				discount?: string | null;
				/** Primary tax percentage applied to this line as a numeric string */
				tax?: string | null;
				/** List of tax identifiers applied to this line */
				taxes?: Array<string> | null;
				/** Tags attached to this line item */
				tags?: Array<string> | null;
				/** Identifier of the linked product, if any */
				product_id?: string | null;
				/** Identifier of the product variant, if any */
				variant_id?: string | null;
				/** Identifier of the linked service, if any */
				service_id?: string | null;
				/** Stock Keeping Unit code of the product */
				sku?: string | null;
				/** Weight of the item in the account default unit as a numeric string */
				weight?: string | null;
				/** Cost price as a numeric string, or null when the line has no stored cost */
				cost_price?: string | null;
				/** Accounting account code assigned to this line */
				account?: string | null;
				/** Identifier of the project linked to this line */
				project_id?: string | null;
				/** Retention percentage applied to this line as a numeric string */
				retention?: string | null;
				/** Unit of measure for this line item (e.g. kg, units, liters) */
				unit_type?: string | null;
				/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base and posted to account 555. */
				supplied?: boolean | null;
			}> | null;
			/** Identifier of the default payment method for this purchase */
			payment_method_id?: string | null;
			/** Total amount already paid, as a decimal string */
			payments_total?: string | null;
			/** Remaining amount to be paid, as a decimal string */
			payments_pending?: string | null;
			/** Accounting date of the purchase ("Fecha contable" in Holded), which drives the tax deduction period. Null when not explicitly set on the document */
			deduction_date?: string | null;
			/** Internal number ("Num interno" in Holded) assigned from the numbering series when internal numbering is enabled for purchases. Distinct from document_number, which holds the supplier number. Null when none has been assigned */
			internal_number?: string | null;
		}> | null;
		has_more?: boolean | null;
		/** Opaque cursor to pass as ?cursor= to fetch the next page. Null on the last page. */
		cursor?: string | null;
	};
	'purchases.listPurchaseAttachments': {
		items?: Array<Record<string, HoldedJsonValue>> | null;
		cursor?: string | null;
		has_more?: boolean | null;
	};
	'purchases.listPurchaseRefunds': {
		items?: Array<{
			/** Unique identifier of the document */
			id?: string | null;
			/** Sequential number assigned to the document */
			document_number?: string | null;
			/** Identifier of the contact associated with this document */
			contact_id?: string | null;
			/** Name of the contact associated with this document */
			contact_name?: string | null;
			/** Free-text description of the document */
			description?: string | null;
			/** Issue date of the document in ISO 8601 format */
			date?: string | null;
			/** Payment due date in ISO 8601 format */
			due_date?: string | null;
			/** Sum of all line amounts before tax and discounts, as a decimal string */
			subtotal?: string | null;
			/** Total discount applied to the document, as a decimal string */
			discount?: string | null;
			/** Final amount including taxes and discounts, as a decimal string */
			total?: string | null;
			/** Total tax amount, as a decimal string */
			tax?: string | null;
			/** ISO 4217 currency code */
			currency?: string | null;
			/** Exchange rate between the document currency and the account currency. The amounts are written in the document currency: divide one by this rate to get it in the account currency. 1 when both are the same or no rate was stored */
			currency_change?: string | null;
			/** Current status of the document */
			status?: string | null;
			/** List of tags attached to the document */
			tags?: Array<string> | null;
			/** Identifier of the pipeline stage assigned to this document. Null when no stage is assigned or the document type does not support pipelines (purchase shipments, purchase refunds) */
			pipeline_id?: string | null;
			/** Line items included in the document */
			lines?: Array<{
				/** Unique identifier of the line item */
				line_id?: string | null;
				/** Name or title of the line item */
				name?: string | null;
				/** Detailed description of the line item */
				description?: string | null;
				/** Unit price as a numeric string */
				price?: string | null;
				/** Quantity of units as a numeric string */
				units?: string | null;
				/** Discount percentage applied to this line as a numeric string */
				discount?: string | null;
				/** Primary tax percentage applied to this line as a numeric string */
				tax?: string | null;
				/** List of tax identifiers applied to this line */
				taxes?: Array<string> | null;
				/** Tags attached to this line item */
				tags?: Array<string> | null;
				/** Identifier of the linked product, if any */
				product_id?: string | null;
				/** Identifier of the product variant, if any */
				variant_id?: string | null;
				/** Identifier of the linked service, if any */
				service_id?: string | null;
				/** Stock Keeping Unit code of the product */
				sku?: string | null;
				/** Weight of the item in the account default unit as a numeric string */
				weight?: string | null;
				/** Cost price as a numeric string, or null when the line has no stored cost */
				cost_price?: string | null;
				/** Accounting account code assigned to this line */
				account?: string | null;
				/** Identifier of the project linked to this line */
				project_id?: string | null;
				/** Retention percentage applied to this line as a numeric string */
				retention?: string | null;
				/** Unit of measure for this line item (e.g. kg, units, liters) */
				unit_type?: string | null;
				/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base and posted to account 555. */
				supplied?: boolean | null;
			}> | null;
		}> | null;
		has_more?: boolean | null;
		/** Opaque cursor to pass as ?cursor= to fetch the next page. Null on the last page. */
		cursor?: string | null;
	};
	'purchases.setPurchasePipeline': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'purchases.update': {
		id?: string | null;
	};
	'receiptNotes.approve': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'receiptNotes.attachReceiptNoteFile': {
		id?: string | null;
	};
	'receiptNotes.create': {
		id?: string | null;
	};
	'receiptNotes.createReceiptNotePayment': {
		/** Status of the document after the payment: `completed` once nothing is pending, `partial` while part is; a document in another state (e.g. `cancelled`) keeps it. */
		status?: string | null;
	};
	'receiptNotes.delete': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'receiptNotes.get': {
		/** Unique identifier of the document */
		id?: string | null;
		/** Sequential number assigned to the document */
		document_number?: string | null;
		/** Identifier of the contact associated with this document */
		contact_id?: string | null;
		/** Name of the contact associated with this document */
		contact_name?: string | null;
		/** Free-text description of the document */
		description?: string | null;
		/** Issue date of the document in ISO 8601 format */
		date?: string | null;
		/** Payment due date in ISO 8601 format */
		due_date?: string | null;
		/** Sum of all line amounts before tax and discounts, as a decimal string */
		subtotal?: string | null;
		/** Total discount applied to the document, as a decimal string */
		discount?: string | null;
		/** Final amount including taxes and discounts, as a decimal string */
		total?: string | null;
		/** Total tax amount, as a decimal string */
		tax?: string | null;
		/** ISO 4217 currency code */
		currency?: string | null;
		/** Exchange rate between the document currency and the account currency. The amounts are written in the document currency: divide one by this rate to get it in the account currency. 1 when both are the same or no rate was stored */
		currency_change?: string | null;
		/** Current status of the document */
		status?: string | null;
		/** List of tags attached to the document */
		tags?: Array<string> | null;
		/** Identifier of the pipeline stage assigned to this document. Null when no stage is assigned or the document type does not support pipelines (purchase shipments, purchase refunds) */
		pipeline_id?: string | null;
		/** Line items included in the document */
		lines?: Array<{
			/** Unique identifier of the line item */
			line_id?: string | null;
			/** Name or title of the line item */
			name?: string | null;
			/** Detailed description of the line item */
			description?: string | null;
			/** Unit price as a numeric string */
			price?: string | null;
			/** Quantity of units as a numeric string */
			units?: string | null;
			/** Discount percentage applied to this line as a numeric string */
			discount?: string | null;
			/** Primary tax percentage applied to this line as a numeric string */
			tax?: string | null;
			/** List of tax identifiers applied to this line */
			taxes?: Array<string> | null;
			/** Tags attached to this line item */
			tags?: Array<string> | null;
			/** Identifier of the linked product, if any */
			product_id?: string | null;
			/** Identifier of the product variant, if any */
			variant_id?: string | null;
			/** Identifier of the linked service, if any */
			service_id?: string | null;
			/** Stock Keeping Unit code of the product */
			sku?: string | null;
			/** Weight of the item in the account default unit as a numeric string */
			weight?: string | null;
			/** Cost price as a numeric string, or null when the line has no stored cost */
			cost_price?: string | null;
			/** Accounting account code assigned to this line */
			account?: string | null;
			/** Identifier of the project linked to this line */
			project_id?: string | null;
			/** Retention percentage applied to this line as a numeric string */
			retention?: string | null;
			/** Unit of measure for this line item (e.g. kg, units, liters) */
			unit_type?: string | null;
			/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base and posted to account 555. */
			supplied?: boolean | null;
		}> | null;
		/** Internal notes visible only to your team */
		notes?: string | null;
		/** ISO 639-1 language code used for the document */
		language?: string | null;
		/** Date used for accounting purposes, if different from the issue date */
		accounting_date?: string | null;
		/** Timestamp when the document was approved, in Europe/Madrid time with its UTC offset (X-Timezone does not change it) */
		approved_at?: string | null;
		/** Whether the document is still a draft */
		draft?: boolean | null;
		/** User-defined custom fields attached to the document */
		custom_fields?: Array<{
			/** Custom field identifier */
			field?: string | null;
			/** Value stored in the custom field */
			value?: string | null;
		}> | null;
		/** Breakdown of the document subtotal by project, across all its lines */
		projects_summary?: Array<{
			/** Identifier of the project */
			project_id?: string | null;
			/** Subtotal amount allocated to this project, as a decimal string */
			amount?: string | null;
		}> | null;
		/** Identifier of the warehouse associated with this document */
		warehouse_id?: string | null;
		/** DEPRECATED, use shipping_address.type. Shipping display mode: billing, hidden or manual, or the id of an address saved on the contact. */
		shipping?: string | null;
		/** DEPRECATED, use shipping_address. Single-line shipping address text. */
		shipping_data?: string | null;
		/** Structured shipping address for this document. For type billing and contact the address fields come back empty because the data lives on the contact: read it with GET /api/v2/contacts/{contact_id} (bill_address for billing, or the entry of shipping_addresses whose shipping_id equals… */
		shipping_address?: {
			/** Address mode: manual (uses the address fields), billing (the billing address of the contact), hidden (no address displayed) or contact (an address saved on the contact, see contact_address_id) */
			type?: string | null;
			/** Name of the shipping recipient (the given name when family_name is also sent) */
			name?: string | null;
			/** Family name of the shipping recipient */
			family_name?: string | null;
			/** Company or organization of the shipping recipient */
			organization?: string | null;
			/** Primary address line */
			address_line_1?: string | null;
			/** Secondary address line */
			address_line_2?: string | null;
			/** City or locality */
			city?: string | null;
			/** Postal or ZIP code */
			postal_code?: string | null;
			/** State, province, or region */
			province?: string | null;
			/** Country name */
			country?: string | null;
			/** ISO 3166-1 alpha-2 country code */
			country_code?: string | null;
			/** Contact email for shipping */
			email?: string | null;
			/** Contact phone number for shipping */
			phone?: string | null;
			/** Mobile number for shipping */
			mobile?: string | null;
			/** Identifier of an address saved on the contact (shipping_id in the contact shipping_addresses). Required when type is contact */
			contact_address_id?: string | null;
			/** The shipping address as a single line of text */
			full_address?: string | null;
		} | null;
		/** Identifier of the default payment method for this document */
		payment_method_id?: string | null;
		/** Total amount already paid, as a decimal string */
		payments_total?: string | null;
		/** Remaining amount to be paid, as a decimal string */
		payments_pending?: string | null;
		/** Total refunded amount, as a decimal string */
		payments_refunds?: string | null;
		/** Breakdown of individual payments recorded against this document */
		payments_detail?: Array<{
			/** Unique identifier of the payment */
			id?: string | null;
			/** Payment amount as a decimal string */
			amount?: string | null;
			/** Payment date in ISO 8601 format */
			date?: string | null;
			/** Identifier of the treasury account used for this payment */
			bank_id?: string | null;
		}> | null;
		/** Rich-text body content printed on the receipt note */
		body?: string | null;
		/** Split payment schedule with individual due dates and amounts */
		multiple_due_dates?: Array<{
			/** Due date for this instalment in ISO 8601 format */
			date?: string | null;
			/** Amount due for this instalment as a decimal string */
			amount?: string | null;
		}> | null;
		/** Expected collection date used for cash-flow forecasting */
		forecast_date?: string | null;
		/** Source document this receipt note was created from */
		from?: {
			/** Identifier of the source document */
			id?: string | null;
			/** Type of the source document */
			doc_type?: string | null;
		} | null;
	};
	'receiptNotes.getReceiptNoteAttachment': FileOutput;
	'receiptNotes.getReceiptNotePdf': FileOutput;
	'receiptNotes.list': {
		items?: Array<{
			/** Unique identifier of the document */
			id?: string | null;
			/** Sequential number assigned to the document */
			document_number?: string | null;
			/** Identifier of the contact associated with this document */
			contact_id?: string | null;
			/** Name of the contact associated with this document */
			contact_name?: string | null;
			/** Free-text description of the document */
			description?: string | null;
			/** Issue date of the document in ISO 8601 format */
			date?: string | null;
			/** Payment due date in ISO 8601 format */
			due_date?: string | null;
			/** Sum of all line amounts before tax and discounts, as a decimal string */
			subtotal?: string | null;
			/** Total discount applied to the document, as a decimal string */
			discount?: string | null;
			/** Final amount including taxes and discounts, as a decimal string */
			total?: string | null;
			/** Total tax amount, as a decimal string */
			tax?: string | null;
			/** ISO 4217 currency code */
			currency?: string | null;
			/** Exchange rate between the document currency and the account currency. The amounts are written in the document currency: divide one by this rate to get it in the account currency. 1 when both are the same or no rate was stored */
			currency_change?: string | null;
			/** Current status of the document */
			status?: string | null;
			/** List of tags attached to the document */
			tags?: Array<string> | null;
			/** Identifier of the pipeline stage assigned to this document. Null when no stage is assigned or the document type does not support pipelines (purchase shipments, purchase refunds) */
			pipeline_id?: string | null;
			/** Line items included in the document */
			lines?: Array<{
				/** Unique identifier of the line item */
				line_id?: string | null;
				/** Name or title of the line item */
				name?: string | null;
				/** Detailed description of the line item */
				description?: string | null;
				/** Unit price as a numeric string */
				price?: string | null;
				/** Quantity of units as a numeric string */
				units?: string | null;
				/** Discount percentage applied to this line as a numeric string */
				discount?: string | null;
				/** Primary tax percentage applied to this line as a numeric string */
				tax?: string | null;
				/** List of tax identifiers applied to this line */
				taxes?: Array<string> | null;
				/** Tags attached to this line item */
				tags?: Array<string> | null;
				/** Identifier of the linked product, if any */
				product_id?: string | null;
				/** Identifier of the product variant, if any */
				variant_id?: string | null;
				/** Identifier of the linked service, if any */
				service_id?: string | null;
				/** Stock Keeping Unit code of the product */
				sku?: string | null;
				/** Weight of the item in the account default unit as a numeric string */
				weight?: string | null;
				/** Cost price as a numeric string, or null when the line has no stored cost */
				cost_price?: string | null;
				/** Accounting account code assigned to this line */
				account?: string | null;
				/** Identifier of the project linked to this line */
				project_id?: string | null;
				/** Retention percentage applied to this line as a numeric string */
				retention?: string | null;
				/** Unit of measure for this line item (e.g. kg, units, liters) */
				unit_type?: string | null;
				/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base and posted to account 555. */
				supplied?: boolean | null;
			}> | null;
			/** Identifier of the default payment method for this receipt note */
			payment_method_id?: string | null;
			/** Total amount already paid, as a decimal string */
			payments_total?: string | null;
			/** Remaining amount to be paid, as a decimal string */
			payments_pending?: string | null;
		}> | null;
		has_more?: boolean | null;
	};
	'receiptNotes.listReceiptNoteAttachments': {
		items?: Array<Record<string, HoldedJsonValue>> | null;
		cursor?: string | null;
		has_more?: boolean | null;
	};
	'receiptNotes.send': {
		/** Confirmation status */
		status?: string | null;
	};
	'receiptNotes.setReceiptNotePipeline': {
		/** Confirmation status */
		status?: string | null;
	};
	'receiptNotes.update': {
		id?: string | null;
	};
	'recurringInvoices.createInvoiceRecurring': {
		id?: string | null;
	};
	'recurringInvoices.deleteInvoiceRecurring': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'recurringInvoices.getInvoiceRecurring': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'recurringInvoices.getRecurringSchedule': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'recurringInvoices.listInvoiceRecurrings': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'recurringInvoices.skipRecurringOccurrence': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'recurringInvoices.updateInvoiceRecurring': {
		id?: string | null;
	};
	'remittances.get': {
		/** Unique identifier of the remittance */
		id?: string | null;
		/** Direction of the remittance */
		type?: string | null;
		/** Identifier of the treasury account used */
		treasury_id?: string | null;
		/** Free-text description of the remittance */
		description?: string | null;
		/** Remittance date in ISO 8601 format */
		date?: string | null;
		/** SEPA direct debit scheme used for the remittance */
		mode?: string | null;
		/** IBAN of the creditor bank account */
		iban?: string | null;
		/** SWIFT/BIC code of the creditor bank */
		swift?: string | null;
		/** SEPA creditor identifier */
		creditor_id?: string | null;
		/** Issuer identifier for the remittance */
		issuer_id?: string | null;
		/** Total amount of the remittance as a decimal string */
		total?: string | null;
		/** Current processing status of the remittance */
		status?: string | null;
		/** List of documents included in this remittance */
		documents?: Array<{
			/** Unique identifier of the document included in the remittance */
			id?: string | null;
			/** Type of the document */
			type?: string | null;
			/** Identifier of the contact associated with the document */
			contact_id?: string | null;
			/** Name of the contact */
			contact_name?: string | null;
			/** Document number */
			number?: string | null;
			/** Description of the document */
			description?: string | null;
			/** Pending amount as a decimal string */
			pending?: string | null;
			/** Total amount as a decimal string */
			total?: string | null;
			/** Document issue date in ISO 8601 format */
			date?: string | null;
			/** Document due date in ISO 8601 format */
			due_date?: string | null;
		}> | null;
	};
	'remittances.list': {
		items?: Array<{
			/** Unique identifier of the remittance */
			id?: string | null;
			/** Direction of the remittance */
			type?: string | null;
			/** Identifier of the treasury account used */
			treasury_id?: string | null;
			/** Free-text description of the remittance */
			description?: string | null;
			/** Remittance date in ISO 8601 format */
			date?: string | null;
			/** SEPA direct debit scheme used for the remittance */
			mode?: string | null;
			/** IBAN of the creditor bank account */
			iban?: string | null;
			/** SWIFT/BIC code of the creditor bank */
			swift?: string | null;
			/** SEPA creditor identifier */
			creditor_id?: string | null;
			/** Issuer identifier for the remittance */
			issuer_id?: string | null;
			/** Total amount of the remittance as a decimal string */
			total?: string | null;
			/** Current processing status of the remittance */
			status?: string | null;
		}> | null;
		cursor?: string | null;
		has_more?: boolean | null;
	};
	'salaryRecords.create': {
		id?: string | null;
	};
	'salaryRecords.delete': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'salaryRecords.get': {
		/** Unique identifier of the salary record */
		id?: string | null;
		/** Identifier of the employee this salary record belongs to. Null when the employee has been deleted. */
		employee_id?: string | null;
		/** Snapshot of the employee's full name at the time the record was created */
		employee_name?: string | null;
		/** Whether the employee has since left the company */
		is_ex_employee?: boolean | null;
		/** Accrual date of the salary record (ISO 8601) */
		date?: string | null;
		/** Free-form description of the record */
		description?: string | null;
		/** List of tags attached to the record */
		tags?: Array<string> | null;
		/** Accounting account where the payroll expense is posted */
		accounting_account_id?: string | null;
		/** Whether the record is still a draft and has not been posted to the ledger */
		is_draft?: boolean | null;
		/** Type of payroll document. Salary records always return "salary_record". */
		payroll_type?: string | null;
		/** Breakdown of the salary record into earning and deduction lines */
		lines?: Array<{
			/** Classification of the line (earning or deduction) */
			type?: string | null;
			/** Line amount as a decimal string. Deductions (`tax`, `retention`) are negative (e.g. "-150.00"); `salary` and `companytax` are positive. Writes use the same signed convention. */
			amount?: string | null;
			/** Accounting account for this line */
			accounting_account_id?: string | null;
			/** Optional tax key applied to this line */
			tax_key?: string | null;
			/** Optional free-form line description */
			description?: string | null;
		}> | null;
		/** Amount payable, as a decimal string. Read-only; the algebraic sum of every line amount (`salary` + `companytax` - `tax` - `retention`), so it includes the employer social-security cost. */
		total_payable?: string | null;
		/** Total amount already paid, as a decimal string */
		payment_total?: string | null;
		/** Amount still pending payment, as a decimal string */
		payment_pending?: string | null;
		/** Payment status of the record */
		payment_status?: string | null;
	};
	'salaryRecords.getSalaryRecordFormData': {
		/** Default top-level accounting account for the salary record: the result/counterpart account where the net payable is posted (e.g. "465 Remuneraciones pendientes de pago"). Use it as `accounting_account_id` when creating, unless the employee has its own `payroll_accounts.result` configured. */
		default_accounting_account_id?: string | null;
		/** Default payroll lines from the account payroll scheme. One entry per line type with the accounting account, tax key and description already resolved — copy them verbatim into the create request. The "0" amounts are NOT usable values: you MUST ask the user for the real amount of every line and… */
		default_lines?: Array<{
			/** Line type (e.g. salary, retention, tax, companytax) */
			type?: string | null;
			/** Placeholder amount, always "0" */
			amount?: string | null;
			/** Default accounting account for this line type */
			accounting_account_id?: string | null;
			/** Default tax key for this line type (e.g. e_salario, e_retencion). Copy it verbatim into the create request. */
			tax_key?: string | null;
			/** Default line description (concept label, e.g. "Salario", "Total S.S."). Copy it verbatim into the create request. */
			description?: string | null;
		}> | null;
	};
	'salaryRecords.getSalaryRecordPdf': FileOutput;
	'salaryRecords.list': {
		items?: Array<{
			/** Unique identifier of the salary record */
			id?: string | null;
			/** Identifier of the employee this salary record belongs to. Null when the employee has been deleted. */
			employee_id?: string | null;
			/** Snapshot of the employee's full name at the time the record was created */
			employee_name?: string | null;
			/** Accrual date of the salary record (ISO 8601) */
			date?: string | null;
			/** Free-form description of the record */
			description?: string | null;
			/** List of tags attached to the record */
			tags?: Array<string> | null;
			/** Accounting account where the payroll expense is posted */
			accounting_account_id?: string | null;
			/** Whether the record is still a draft and has not been posted to the ledger */
			is_draft?: boolean | null;
			/** Amount payable, as a decimal string. Read-only; the algebraic sum of every line amount (`salary` + `companytax` - `tax` - `retention`), so it includes the employer social-security cost. */
			total_payable?: string | null;
			/** Total amount already paid, as a decimal string */
			payment_total?: string | null;
			/** Amount still pending payment, as a decimal string */
			payment_pending?: string | null;
			/** Payment status of the record */
			payment_status?: string | null;
		}> | null;
		/** Opaque cursor pointing to the next page. Pass this value as the `cursor` query parameter in the next request. Null when there is no next page. */
		cursor?: string | null;
		/** Whether more pages are available after this one */
		has_more?: boolean | null;
	};
	'salaryRecords.update': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'salesChannels.create': {
		id?: string | null;
	};
	'salesChannels.delete': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'salesChannels.get': {
		/** Unique identifier of the accounting account */
		id?: string | null;
		/** Display name of the accounting account */
		name?: string | null;
		/** Hex color code used in the UI */
		color?: string | null;
		/** Numeric accounting code from the chart of accounts */
		account_num?: number | null;
		/** Whether the account is archived */
		archived?: boolean | null;
		/** Description of the accounting account */
		description?: string | null;
	};
	'salesChannels.list': {
		items?: Array<{
			/** Unique identifier of the accounting account */
			id?: string | null;
			/** Display name of the accounting account */
			name?: string | null;
			/** Hex color code used in the UI */
			color?: string | null;
			/** Numeric accounting code from the chart of accounts */
			account_num?: number | null;
			/** Whether the account is archived */
			archived?: boolean | null;
			/** Description of the accounting account */
			description?: string | null;
		}> | null;
	};
	'salesChannels.update': {
		id?: string | null;
	};
	'salesOrders.accept': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'salesOrders.approve': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'salesOrders.attachSalesOrderFile': {
		id?: string | null;
	};
	'salesOrders.cancel': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'salesOrders.create': {
		id?: string | null;
	};
	'salesOrders.delete': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'salesOrders.get': {
		/** Unique identifier of the document */
		id?: string | null;
		/** Sequential number assigned to the document */
		document_number?: string | null;
		/** Identifier of the contact associated with this document */
		contact_id?: string | null;
		/** Name of the contact associated with this document */
		contact_name?: string | null;
		/** Free-text description of the document */
		description?: string | null;
		/** Issue date of the document in ISO 8601 format */
		date?: string | null;
		/** Payment due date in ISO 8601 format */
		due_date?: string | null;
		/** Sum of all line amounts before tax and discounts, as a decimal string */
		subtotal?: string | null;
		/** Total discount applied to the document, as a decimal string */
		discount?: string | null;
		/** Final amount including taxes and discounts, as a decimal string */
		total?: string | null;
		/** Total tax amount, as a decimal string */
		tax?: string | null;
		/** ISO 4217 currency code */
		currency?: string | null;
		/** Exchange rate between the document currency and the account currency. The amounts are written in the document currency: divide one by this rate to get it in the account currency. 1 when both are the same or no rate was stored */
		currency_change?: string | null;
		/** Current status of the document */
		status?: string | null;
		/** List of tags attached to the document */
		tags?: Array<string> | null;
		/** Identifier of the pipeline stage assigned to this document. Null when no stage is assigned or the document type does not support pipelines (purchase shipments, purchase refunds) */
		pipeline_id?: string | null;
		/** Line items included in the document */
		lines?: Array<{
			/** Unique identifier of the line item */
			line_id?: string | null;
			/** Name or title of the line item */
			name?: string | null;
			/** Detailed description of the line item */
			description?: string | null;
			/** Unit price as a numeric string */
			price?: string | null;
			/** Quantity of units as a numeric string */
			units?: string | null;
			/** Discount percentage applied to this line as a numeric string */
			discount?: string | null;
			/** Primary tax percentage applied to this line as a numeric string */
			tax?: string | null;
			/** List of tax identifiers applied to this line */
			taxes?: Array<string> | null;
			/** Tags attached to this line item */
			tags?: Array<string> | null;
			/** Identifier of the linked product, if any */
			product_id?: string | null;
			/** Identifier of the product variant, if any */
			variant_id?: string | null;
			/** Identifier of the linked service, if any */
			service_id?: string | null;
			/** Stock Keeping Unit code of the product */
			sku?: string | null;
			/** Weight of the item in the account default unit as a numeric string */
			weight?: string | null;
			/** Cost price as a numeric string, or null when the line has no stored cost */
			cost_price?: string | null;
			/** Accounting account code assigned to this line */
			account?: string | null;
			/** Identifier of the project linked to this line */
			project_id?: string | null;
			/** Retention percentage applied to this line as a numeric string */
			retention?: string | null;
			/** Unit of measure for this line item (e.g. kg, units, liters) */
			unit_type?: string | null;
			/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base and posted to account 555. */
			supplied?: boolean | null;
		}> | null;
		/** Internal notes visible only to your team */
		notes?: string | null;
		/** ISO 639-1 language code used for the document */
		language?: string | null;
		/** Date used for accounting purposes, if different from the issue date */
		accounting_date?: string | null;
		/** Timestamp when the document was approved, in Europe/Madrid time with its UTC offset (X-Timezone does not change it) */
		approved_at?: string | null;
		/** Whether the document is still a draft */
		draft?: boolean | null;
		/** User-defined custom fields attached to the document */
		custom_fields?: Array<{
			/** Custom field identifier */
			field?: string | null;
			/** Value stored in the custom field */
			value?: string | null;
		}> | null;
		/** Breakdown of the document subtotal by project, across all its lines */
		projects_summary?: Array<{
			/** Identifier of the project */
			project_id?: string | null;
			/** Subtotal amount allocated to this project, as a decimal string */
			amount?: string | null;
		}> | null;
		/** Identifier of the warehouse associated with this document */
		warehouse_id?: string | null;
		/** DEPRECATED, use shipping_address.type. Shipping display mode: billing, hidden or manual, or the id of an address saved on the contact. */
		shipping?: string | null;
		/** DEPRECATED, use shipping_address. Single-line shipping address text. */
		shipping_data?: string | null;
		/** Structured shipping address for this document. For type billing and contact the address fields come back empty because the data lives on the contact: read it with GET /api/v2/contacts/{contact_id} (bill_address for billing, or the entry of shipping_addresses whose shipping_id equals… */
		shipping_address?: {
			/** Address mode: manual (uses the address fields), billing (the billing address of the contact), hidden (no address displayed) or contact (an address saved on the contact, see contact_address_id) */
			type?: string | null;
			/** Name of the shipping recipient (the given name when family_name is also sent) */
			name?: string | null;
			/** Family name of the shipping recipient */
			family_name?: string | null;
			/** Company or organization of the shipping recipient */
			organization?: string | null;
			/** Primary address line */
			address_line_1?: string | null;
			/** Secondary address line */
			address_line_2?: string | null;
			/** City or locality */
			city?: string | null;
			/** Postal or ZIP code */
			postal_code?: string | null;
			/** State, province, or region */
			province?: string | null;
			/** Country name */
			country?: string | null;
			/** ISO 3166-1 alpha-2 country code */
			country_code?: string | null;
			/** Contact email for shipping */
			email?: string | null;
			/** Contact phone number for shipping */
			phone?: string | null;
			/** Mobile number for shipping */
			mobile?: string | null;
			/** Identifier of an address saved on the contact (shipping_id in the contact shipping_addresses). Required when type is contact */
			contact_address_id?: string | null;
			/** The shipping address as a single line of text */
			full_address?: string | null;
		} | null;
		/** Carrier-specific tracking key or code */
		tracking_key?: string | null;
		/** Name of the shipping carrier */
		tracking_name?: string | null;
		/** Shipment tracking number provided by the carrier */
		tracking_number?: string | null;
		/** Scheduled pickup date in ISO 8601 format */
		pickup_date?: string | null;
		/** Expected delivery date in ISO 8601 format */
		delivery_date?: string | null;
		/** Internal notes about the shipment, not visible to the recipient */
		internal_notes?: string | null;
		/** Source document this sales order was created from */
		from?: {
			/** Identifier of the source document */
			id?: string | null;
			/** Type of the source document */
			doc_type?: string | null;
		} | null;
		/** Waybills generated from this sales order */
		to?: Array<{
			/** Identifier of the waybill */
			id?: string | null;
			/** Type of the related document */
			doc_type?: string | null;
		}> | null;
	};
	'salesOrders.getSalesOrderAttachment': FileOutput;
	'salesOrders.getSalesOrderPdf': FileOutput;
	'salesOrders.getSalesOrderShippedItems': {
		items?: Array<Record<string, HoldedJsonValue>> | null;
	};
	'salesOrders.list': {
		items?: Array<{
			/** Unique identifier of the document */
			id?: string | null;
			/** Sequential number assigned to the document */
			document_number?: string | null;
			/** Identifier of the contact associated with this document */
			contact_id?: string | null;
			/** Name of the contact associated with this document */
			contact_name?: string | null;
			/** Free-text description of the document */
			description?: string | null;
			/** Issue date of the document in ISO 8601 format */
			date?: string | null;
			/** Payment due date in ISO 8601 format */
			due_date?: string | null;
			/** Sum of all line amounts before tax and discounts, as a decimal string */
			subtotal?: string | null;
			/** Total discount applied to the document, as a decimal string */
			discount?: string | null;
			/** Final amount including taxes and discounts, as a decimal string */
			total?: string | null;
			/** Total tax amount, as a decimal string */
			tax?: string | null;
			/** ISO 4217 currency code */
			currency?: string | null;
			/** Exchange rate between the document currency and the account currency. The amounts are written in the document currency: divide one by this rate to get it in the account currency. 1 when both are the same or no rate was stored */
			currency_change?: string | null;
			/** Current status of the document */
			status?: string | null;
			/** List of tags attached to the document */
			tags?: Array<string> | null;
			/** Identifier of the pipeline stage assigned to this document. Null when no stage is assigned or the document type does not support pipelines (purchase shipments, purchase refunds) */
			pipeline_id?: string | null;
			/** Line items included in the document */
			lines?: Array<{
				/** Unique identifier of the line item */
				line_id?: string | null;
				/** Name or title of the line item */
				name?: string | null;
				/** Detailed description of the line item */
				description?: string | null;
				/** Unit price as a numeric string */
				price?: string | null;
				/** Quantity of units as a numeric string */
				units?: string | null;
				/** Discount percentage applied to this line as a numeric string */
				discount?: string | null;
				/** Primary tax percentage applied to this line as a numeric string */
				tax?: string | null;
				/** List of tax identifiers applied to this line */
				taxes?: Array<string> | null;
				/** Tags attached to this line item */
				tags?: Array<string> | null;
				/** Identifier of the linked product, if any */
				product_id?: string | null;
				/** Identifier of the product variant, if any */
				variant_id?: string | null;
				/** Identifier of the linked service, if any */
				service_id?: string | null;
				/** Stock Keeping Unit code of the product */
				sku?: string | null;
				/** Weight of the item in the account default unit as a numeric string */
				weight?: string | null;
				/** Cost price as a numeric string, or null when the line has no stored cost */
				cost_price?: string | null;
				/** Accounting account code assigned to this line */
				account?: string | null;
				/** Identifier of the project linked to this line */
				project_id?: string | null;
				/** Retention percentage applied to this line as a numeric string */
				retention?: string | null;
				/** Unit of measure for this line item (e.g. kg, units, liters) */
				unit_type?: string | null;
				/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base and posted to account 555. */
				supplied?: boolean | null;
			}> | null;
		}> | null;
		has_more?: boolean | null;
		/** Opaque cursor to pass as ?cursor= to fetch the next page. Null on the last page. */
		cursor?: string | null;
	};
	'salesOrders.listSalesOrderAttachments': {
		items?: Array<Record<string, HoldedJsonValue>> | null;
	};
	'salesOrders.send': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'salesOrders.setSalesOrderPipeline': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'salesOrders.ship': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'salesOrders.shipSalesOrderByLines': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'salesOrders.update': {
		id?: string | null;
	};
	'salesOrders.updateSalesOrderTracking': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'salesReceipts.approve': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'salesReceipts.attachSalesReceiptFile': {
		id?: string | null;
	};
	'salesReceipts.create': {
		id?: string | null;
	};
	'salesReceipts.createSalesReceiptPayment': {
		/** Status of the document after the payment: `completed` once nothing is pending, `partial` while part is; a document in another state (e.g. `cancelled`) keeps it. */
		status?: string | null;
	};
	'salesReceipts.delete': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'salesReceipts.get': {
		/** Unique identifier of the document */
		id?: string | null;
		/** Sequential number assigned to the document */
		document_number?: string | null;
		/** Identifier of the contact associated with this document */
		contact_id?: string | null;
		/** Name of the contact associated with this document */
		contact_name?: string | null;
		/** Free-text description of the document */
		description?: string | null;
		/** Issue date of the document in ISO 8601 format */
		date?: string | null;
		/** Payment due date in ISO 8601 format */
		due_date?: string | null;
		/** Sum of all line amounts before tax and discounts, as a decimal string */
		subtotal?: string | null;
		/** Total discount applied to the document, as a decimal string */
		discount?: string | null;
		/** Final amount including taxes and discounts, as a decimal string */
		total?: string | null;
		/** Total tax amount, as a decimal string */
		tax?: string | null;
		/** ISO 4217 currency code */
		currency?: string | null;
		/** Exchange rate between the document currency and the account currency. The amounts are written in the document currency: divide one by this rate to get it in the account currency. 1 when both are the same or no rate was stored */
		currency_change?: string | null;
		/** Current status of the document */
		status?: string | null;
		/** List of tags attached to the document */
		tags?: Array<string> | null;
		/** Identifier of the pipeline stage assigned to this document. Null when no stage is assigned or the document type does not support pipelines (purchase shipments, purchase refunds) */
		pipeline_id?: string | null;
		/** Line items included in the document */
		lines?: Array<{
			/** Unique identifier of the line item */
			line_id?: string | null;
			/** Name or title of the line item */
			name?: string | null;
			/** Detailed description of the line item */
			description?: string | null;
			/** Unit price as a numeric string */
			price?: string | null;
			/** Quantity of units as a numeric string */
			units?: string | null;
			/** Discount percentage applied to this line as a numeric string */
			discount?: string | null;
			/** Primary tax percentage applied to this line as a numeric string */
			tax?: string | null;
			/** List of tax identifiers applied to this line */
			taxes?: Array<string> | null;
			/** Tags attached to this line item */
			tags?: Array<string> | null;
			/** Identifier of the linked product, if any */
			product_id?: string | null;
			/** Identifier of the product variant, if any */
			variant_id?: string | null;
			/** Identifier of the linked service, if any */
			service_id?: string | null;
			/** Stock Keeping Unit code of the product */
			sku?: string | null;
			/** Weight of the item in the account default unit as a numeric string */
			weight?: string | null;
			/** Cost price as a numeric string, or null when the line has no stored cost */
			cost_price?: string | null;
			/** Accounting account code assigned to this line */
			account?: string | null;
			/** Identifier of the project linked to this line */
			project_id?: string | null;
			/** Retention percentage applied to this line as a numeric string */
			retention?: string | null;
			/** Unit of measure for this line item (e.g. kg, units, liters) */
			unit_type?: string | null;
			/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base and posted to account 555. */
			supplied?: boolean | null;
		}> | null;
		/** Internal notes visible only to your team */
		notes?: string | null;
		/** ISO 639-1 language code used for the document */
		language?: string | null;
		/** Date used for accounting purposes, if different from the issue date */
		accounting_date?: string | null;
		/** Timestamp when the document was approved, in Europe/Madrid time with its UTC offset (X-Timezone does not change it) */
		approved_at?: string | null;
		/** Whether the document is still a draft */
		draft?: boolean | null;
		/** User-defined custom fields attached to the document */
		custom_fields?: Array<{
			/** Custom field identifier */
			field?: string | null;
			/** Value stored in the custom field */
			value?: string | null;
		}> | null;
		/** Breakdown of the document subtotal by project, across all its lines */
		projects_summary?: Array<{
			/** Identifier of the project */
			project_id?: string | null;
			/** Subtotal amount allocated to this project, as a decimal string */
			amount?: string | null;
		}> | null;
		/** Identifier of the warehouse associated with this document */
		warehouse_id?: string | null;
		/** DEPRECATED, use shipping_address.type. Shipping display mode: billing, hidden or manual, or the id of an address saved on the contact. */
		shipping?: string | null;
		/** DEPRECATED, use shipping_address. Single-line shipping address text. */
		shipping_data?: string | null;
		/** Structured shipping address for this document. For type billing and contact the address fields come back empty because the data lives on the contact: read it with GET /api/v2/contacts/{contact_id} (bill_address for billing, or the entry of shipping_addresses whose shipping_id equals… */
		shipping_address?: {
			/** Address mode: manual (uses the address fields), billing (the billing address of the contact), hidden (no address displayed) or contact (an address saved on the contact, see contact_address_id) */
			type?: string | null;
			/** Name of the shipping recipient (the given name when family_name is also sent) */
			name?: string | null;
			/** Family name of the shipping recipient */
			family_name?: string | null;
			/** Company or organization of the shipping recipient */
			organization?: string | null;
			/** Primary address line */
			address_line_1?: string | null;
			/** Secondary address line */
			address_line_2?: string | null;
			/** City or locality */
			city?: string | null;
			/** Postal or ZIP code */
			postal_code?: string | null;
			/** State, province, or region */
			province?: string | null;
			/** Country name */
			country?: string | null;
			/** ISO 3166-1 alpha-2 country code */
			country_code?: string | null;
			/** Contact email for shipping */
			email?: string | null;
			/** Contact phone number for shipping */
			phone?: string | null;
			/** Mobile number for shipping */
			mobile?: string | null;
			/** Identifier of an address saved on the contact (shipping_id in the contact shipping_addresses). Required when type is contact */
			contact_address_id?: string | null;
			/** The shipping address as a single line of text */
			full_address?: string | null;
		} | null;
		/** Identifier of the default payment method for this document */
		payment_method_id?: string | null;
		/** Total amount already paid, as a decimal string */
		payments_total?: string | null;
		/** Remaining amount to be paid, as a decimal string */
		payments_pending?: string | null;
		/** Total refunded amount, as a decimal string */
		payments_refunds?: string | null;
		/** Breakdown of individual payments recorded against this document */
		payments_detail?: Array<{
			/** Unique identifier of the payment */
			id?: string | null;
			/** Payment amount as a decimal string */
			amount?: string | null;
			/** Payment date in ISO 8601 format */
			date?: string | null;
			/** Identifier of the treasury account used for this payment */
			bank_id?: string | null;
		}> | null;
		/** Rich-text body content printed on the sales receipt */
		body?: string | null;
		/** Split payment schedule with individual due dates and amounts */
		multiple_due_dates?: Array<{
			/** Due date for this instalment in ISO 8601 format */
			date?: string | null;
			/** Amount due for this instalment as a decimal string */
			amount?: string | null;
		}> | null;
		/** Expected collection date used for cash-flow forecasting */
		forecast_date?: string | null;
		/** Source document this sales receipt was created from */
		from?: {
			/** Identifier of the source document */
			id?: string | null;
			/** Type of the source document */
			doc_type?: string | null;
		} | null;
	};
	'salesReceipts.getSalesReceiptAttachment': FileOutput;
	'salesReceipts.getSalesReceiptPdf': FileOutput;
	'salesReceipts.list': {
		items?: Array<{
			/** Unique identifier of the document */
			id?: string | null;
			/** Sequential number assigned to the document */
			document_number?: string | null;
			/** Identifier of the contact associated with this document */
			contact_id?: string | null;
			/** Name of the contact associated with this document */
			contact_name?: string | null;
			/** Free-text description of the document */
			description?: string | null;
			/** Issue date of the document in ISO 8601 format */
			date?: string | null;
			/** Payment due date in ISO 8601 format */
			due_date?: string | null;
			/** Sum of all line amounts before tax and discounts, as a decimal string */
			subtotal?: string | null;
			/** Total discount applied to the document, as a decimal string */
			discount?: string | null;
			/** Final amount including taxes and discounts, as a decimal string */
			total?: string | null;
			/** Total tax amount, as a decimal string */
			tax?: string | null;
			/** ISO 4217 currency code */
			currency?: string | null;
			/** Exchange rate between the document currency and the account currency. The amounts are written in the document currency: divide one by this rate to get it in the account currency. 1 when both are the same or no rate was stored */
			currency_change?: string | null;
			/** Current status of the document */
			status?: string | null;
			/** List of tags attached to the document */
			tags?: Array<string> | null;
			/** Identifier of the pipeline stage assigned to this document. Null when no stage is assigned or the document type does not support pipelines (purchase shipments, purchase refunds) */
			pipeline_id?: string | null;
			/** Line items included in the document */
			lines?: Array<{
				/** Unique identifier of the line item */
				line_id?: string | null;
				/** Name or title of the line item */
				name?: string | null;
				/** Detailed description of the line item */
				description?: string | null;
				/** Unit price as a numeric string */
				price?: string | null;
				/** Quantity of units as a numeric string */
				units?: string | null;
				/** Discount percentage applied to this line as a numeric string */
				discount?: string | null;
				/** Primary tax percentage applied to this line as a numeric string */
				tax?: string | null;
				/** List of tax identifiers applied to this line */
				taxes?: Array<string> | null;
				/** Tags attached to this line item */
				tags?: Array<string> | null;
				/** Identifier of the linked product, if any */
				product_id?: string | null;
				/** Identifier of the product variant, if any */
				variant_id?: string | null;
				/** Identifier of the linked service, if any */
				service_id?: string | null;
				/** Stock Keeping Unit code of the product */
				sku?: string | null;
				/** Weight of the item in the account default unit as a numeric string */
				weight?: string | null;
				/** Cost price as a numeric string, or null when the line has no stored cost */
				cost_price?: string | null;
				/** Accounting account code assigned to this line */
				account?: string | null;
				/** Identifier of the project linked to this line */
				project_id?: string | null;
				/** Retention percentage applied to this line as a numeric string */
				retention?: string | null;
				/** Unit of measure for this line item (e.g. kg, units, liters) */
				unit_type?: string | null;
				/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base and posted to account 555. */
				supplied?: boolean | null;
			}> | null;
			/** Identifier of the default payment method for this sales receipt */
			payment_method_id?: string | null;
			/** Total amount already paid, as a decimal string */
			payments_total?: string | null;
			/** Remaining amount to be paid, as a decimal string */
			payments_pending?: string | null;
		}> | null;
		has_more?: boolean | null;
		/** Opaque cursor to pass as ?cursor= to fetch the next page. Null on the last page. */
		cursor?: string | null;
	};
	'salesReceipts.listSalesReceiptAttachments': {
		items?: Array<Record<string, HoldedJsonValue>> | null;
		cursor?: string | null;
		has_more?: boolean | null;
	};
	'salesReceipts.send': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'salesReceipts.setSalesReceiptPipeline': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'salesReceipts.update': {
		id?: string | null;
	};
	'services.create': {
		id?: string | null;
	};
	'services.delete': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'services.get': {
		/** Unique identifier of the service */
		id?: string | null;
		/** Name of the service */
		name?: string | null;
		/** Internal reference code for the service */
		code?: string | null;
		/** Description of the service */
		description?: string | null;
		/** Sale price as a decimal string */
		price?: string | null;
		/** Cost price as a decimal string */
		cost?: string | null;
		/** List of tags attached to the service */
		tags?: Array<string> | null;
		/** List of tax identifiers applied to the service */
		taxes?: Array<string> | null;
		/** Id of the sales accounting account. */
		sales_channel_id?: string | null;
		/** Hex color code used in the UI */
		color?: string | null;
		/** Duration in minutes as a decimal string */
		duration?: string | null;
		/** Whether the service is archived */
		archived?: boolean | null;
	};
	'services.list': {
		items?: Array<{
			/** Unique identifier of the service */
			id?: string | null;
			/** Name of the service */
			name?: string | null;
			/** Internal reference code for the service */
			code?: string | null;
			/** Description of the service */
			description?: string | null;
			/** Sale price as a decimal string */
			price?: string | null;
			/** Cost price as a decimal string */
			cost?: string | null;
			/** List of tags attached to the service */
			tags?: Array<string> | null;
			/** List of tax identifiers applied to the service */
			taxes?: Array<string> | null;
			/** Id of the sales accounting account. */
			sales_channel_id?: string | null;
			/** Hex color code used in the UI */
			color?: string | null;
			/** Duration in minutes as a decimal string */
			duration?: string | null;
			/** Whether the service is archived */
			archived?: boolean | null;
		}> | null;
		/** Whether there are more items on the next page */
		has_more?: boolean | null;
		/** Opaque cursor to pass as ?cursor= to fetch the next page. Null on the last page. */
		cursor?: string | null;
	};
	'services.update': {
		id?: string | null;
	};
	'shiftAssignments.batchDeleteAssignments': {
		/** Number of assignments deleted or archived. */
		deleted?: number | null;
	};
	'shiftAssignments.createAssignment': {
		items?: Array<{
			employee_id?: string | null;
			date?: string | null;
			id?: string | null;
		}> | null;
	};
	'shiftAssignments.deleteAssignment': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'shiftAssignments.getAssignment': {
		/** Unique identifier of the assignment */
		id?: string | null;
		/** Identifier of the shift calendar this assignment belongs to */
		calendar_id?: string | null;
		/** Identifier of the shift assigned */
		shift_id?: string | null;
		/** Name of the shift at the time of assignment */
		shift_name?: string | null;
		/** Identifier of the assigned employee */
		employee_id?: string | null;
		/** Date of the assignment (ISO 8601) */
		date?: string | null;
		/** Assignment status. Deleted assignments are included in the listing. */
		status?: string | null;
		/** Identifier of the recurrency this assignment belongs to. Null when the assignment is not part of a recurring series. */
		recurrency_id?: string | null;
		/** Whether this occurrence has been edited independently of its recurring series */
		is_recurrency_exception?: boolean | null;
		/** Creation date of the assignment (ISO 8601) */
		created_at?: string | null;
		/** Last modification date of the assignment (ISO 8601). Null when it has never been modified. */
		updated_at?: string | null;
	};
	'shiftAssignments.listAssignments': {
		items?: Array<{
			/** Unique identifier of the assignment */
			id?: string | null;
			/** Identifier of the shift calendar this assignment belongs to */
			calendar_id?: string | null;
			/** Identifier of the shift assigned */
			shift_id?: string | null;
			/** Name of the shift at the time of assignment */
			shift_name?: string | null;
			/** Identifier of the assigned employee */
			employee_id?: string | null;
			/** Date of the assignment (ISO 8601) */
			date?: string | null;
			/** Assignment status. Deleted assignments are included in the listing. */
			status?: string | null;
		}> | null;
		/** Opaque cursor pointing to the next page. Pass this value as the `cursor` query parameter in the next request. Null when there is no next page. */
		cursor?: string | null;
		/** Whether more pages are available after this one */
		has_more?: boolean | null;
	};
	'shiftAssignments.updateAssignment': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'shiftCalendars.create': {
		id?: string | null;
	};
	'shiftCalendars.delete': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'shiftCalendars.get': {
		/** Unique identifier of the shift calendar */
		id?: string | null;
		/** Name of the shift calendar */
		name?: string | null;
		/** Public URL of the calendar image */
		image?: string | null;
		/** Publication status of the calendar */
		status?: string | null;
		/** Workplace this calendar belongs to */
		workplace_id?: string | null;
		/** Identifiers of the employees assigned to this calendar */
		employee_ids?: Array<string> | null;
	};
	'shiftCalendars.list': {
		items?: Array<{
			/** Unique identifier of the shift calendar */
			id?: string | null;
			/** Name of the shift calendar */
			name?: string | null;
			/** Publication status of the calendar */
			status?: string | null;
			/** Number of employees assigned to this calendar */
			employee_count?: number | null;
		}> | null;
		/** Always null — this endpoint is not paginated. */
		cursor?: string | null;
		/** Always false — this endpoint is not paginated. */
		has_more?: boolean | null;
	};
	'shiftCalendars.publish': {
		/** Unique identifier of the shift calendar */
		id?: string | null;
		/** Name of the shift calendar */
		name?: string | null;
		/** Public URL of the calendar image */
		image?: string | null;
		/** Publication status of the calendar */
		status?: string | null;
		/** Workplace this calendar belongs to */
		workplace_id?: string | null;
		/** Identifiers of the employees assigned to this calendar */
		employee_ids?: Array<string> | null;
	};
	'shiftCalendars.update': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'shiftRecurrencies.deleteRecurrency': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'shiftRecurrencies.getRecurrency': HoldedRecurrencyDetailApiDto;
	'shiftRecurrencies.updateRecurrency': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'shifts.create': {
		id?: string | null;
	};
	'shifts.delete': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'shifts.get': {
		/** Unique identifier of the shift */
		id?: string | null;
		/** Shift name */
		name?: string | null;
		/** Hex color code used to display the shift */
		color?: string | null;
		/** Whether the shift has a flexible schedule (no fixed start/end times) */
		flexible_schedule?: boolean | null;
		/** Shift start time (HH:MM). Null for flexible shifts. */
		start_time?: string | null;
		/** Shift end time (HH:MM). Null for flexible shifts. A value earlier than start_time is a valid overnight shift. */
		end_time?: string | null;
		/** Total shift duration in minutes. For fixed shifts this is computed from start_time/end_time; for flexible shifts it is the value provided at creation. */
		duration_minutes?: number | null;
		/** Breaks of a fixed shift. Always empty for flexible shifts. */
		breaks?: Array<{
			duration_minutes?: number | null;
			start_time?: string | null;
			end_time?: string | null;
		}> | null;
	};
	'shifts.list': {
		items?: Array<HoldedShiftSummaryApiDto> | null;
		cursor?: string | null;
		has_more?: boolean | null;
	};
	'shifts.update': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'tags.create': {
		/** Tag name */
		name?: string | null;
	};
	'tags.delete': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'tags.list': {
		items?: Array<{
			/** Tag name */
			name?: string | null;
		}> | null;
	};
	'tasks.create': {
		id?: string | null;
	};
	'tasks.delete': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'tasks.get': HoldedTaskApiDto;
	'tasks.list': {
		items?: Array<HoldedTaskApiDto> | null;
		/** Whether there are more items on the next page */
		has_more?: boolean | null;
		/** Opaque cursor to pass as ?cursor= to fetch the next page. Null on the last page. */
		cursor?: string | null;
	};
	'tasks.update': {
		id?: string | null;
	};
	'taxes.getTaxPerCountrySortedKeys': {
		items?: Array<string> | null;
	};
	'taxes.listTaxes': {
		items?: Array<{
			/** Tax unique identifier. Use this value in the `taxes` array when creating products or document line items. */
			id?: string | null;
			/** Tax name */
			name?: string | null;
			/** Tax percentage as string for precision */
			amount?: string | null;
			/** Tax scope */
			scope?: string | null;
			/** Tax key identifier */
			key?: string | null;
			/** Tax group */
			group?: string | null;
			/** Tax type */
			type?: string | null;
			/** Tax sub-item keys */
			items?: Array<string> | null;
			/** Whether the tax is active */
			status?: boolean | null;
			/** Whether the tax is visible */
			visible?: boolean | null;
		}> | null;
	};
	'timeOff.approve': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'timeOff.create': {
		id?: string | null;
	};
	'timeOff.get': {
		/** Unique identifier of the time off request */
		id?: string | null;
		/** Identifier of the employee. Null when assigned to a workplace. */
		employee_id?: string | null;
		/** Identifier of the time off type */
		time_off_type_id?: string | null;
		/** Name of the time off type */
		time_off_type_name?: string | null;
		/** Start date of the absence (YYYY-MM-DD, Europe/Madrid) */
		start_date?: string | null;
		/** End date of the absence (YYYY-MM-DD, Europe/Madrid). Null for single-day requests. */
		end_date?: string | null;
		/** Half-day granularity for single-day requests */
		day_period?: string | null;
		/** Current approval status */
		status?: string | null;
		/** Number of days consumed (as a decimal string) */
		days?: string | null;
		/** Free-form note attached to the request */
		description?: string | null;
		/** Rejection or cancellation reason */
		reason?: string | null;
		/** Start time for HOURS-granularity absences (HH:MM, Europe/Madrid) */
		start_hour?: string | null;
		/** End time for HOURS-granularity absences (HH:MM, Europe/Madrid) */
		end_hour?: string | null;
		/** Total hours duration for HOURS-granularity absences */
		num_hours?: string | null;
		/** Attached files (currently always empty) */
		attachments?: Array<Record<string, HoldedJsonValue>> | null;
	};
	'timeOff.listAllTimeOffs': {
		items?: Array<{
			/** Unique identifier of the time off request */
			id?: string | null;
			/** Identifier of the employee. Null when assigned to a workplace. */
			employee_id?: string | null;
			/** Identifier of the time off type */
			time_off_type_id?: string | null;
			/** Name of the time off type */
			time_off_type_name?: string | null;
			/** Start date of the absence (YYYY-MM-DD, Europe/Madrid) */
			start_date?: string | null;
			/** End date of the absence (YYYY-MM-DD, Europe/Madrid). Null for single-day requests. */
			end_date?: string | null;
			/** Current approval status */
			status?: string | null;
			/** Number of days consumed (as a decimal string) */
			days?: string | null;
		}> | null;
		/** Opaque cursor pointing to the next page. Pass as `cursor` in the next request. Null when there is no next page. */
		cursor?: string | null;
		/** Whether more pages are available after this one */
		has_more?: boolean | null;
	};
	'timeOff.listEmployeeTimeOffs': {
		items?: Array<{
			/** Unique identifier of the time off request */
			id?: string | null;
			/** Identifier of the employee. Null when assigned to a workplace. */
			employee_id?: string | null;
			/** Identifier of the time off type */
			time_off_type_id?: string | null;
			/** Name of the time off type */
			time_off_type_name?: string | null;
			/** Start date of the absence (YYYY-MM-DD, Europe/Madrid) */
			start_date?: string | null;
			/** End date of the absence (YYYY-MM-DD, Europe/Madrid). Null for single-day requests. */
			end_date?: string | null;
			/** Current approval status */
			status?: string | null;
			/** Number of days consumed (as a decimal string) */
			days?: string | null;
		}> | null;
		/** Opaque cursor pointing to the next page. Pass as `cursor` in the next request. Null when there is no next page. */
		cursor?: string | null;
		/** Whether more pages are available after this one */
		has_more?: boolean | null;
	};
	'timeOff.reject': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'timeOff.update': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'warehouses.create': {
		id?: string | null;
	};
	'warehouses.delete': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'warehouses.get': {
		/** Unique identifier of the warehouse */
		id?: string | null;
		/** Identifier of the user managing this warehouse */
		user_id?: string | null;
		/** Name of the warehouse */
		name?: string | null;
		/** Additional notes about the warehouse */
		notes?: string | null;
		/** Contact email for the warehouse */
		email?: string | null;
		/** Phone number of the warehouse */
		phone?: string | null;
		/** Mobile phone number of the warehouse */
		mobile?: string | null;
		/** Whether this is the default warehouse */
		default?: boolean | null;
		/** Color assigned to the warehouse for visual identification */
		color?: string | null;
		/** Icon identifier for the warehouse */
		icon?: string | null;
		/** Physical address of the warehouse */
		address?: {
			address?: string | null;
			city?: string | null;
			province?: string | null;
			postal_code?: string | null;
			country?: string | null;
			country_code?: string | null;
		} | null;
	};
	'warehouses.getWarehouseStock': {
		items?: Array<{
			/** Identifier of the product */
			product_id?: string | null;
			/** Identifier of the product variant, if applicable */
			variant_id?: string | null;
			/** Current stock quantity in this warehouse as a decimal string */
			stock?: string | null;
		}> | null;
		cursor?: string | null;
		has_more?: boolean | null;
	};
	'warehouses.list': {
		items?: Array<{
			/** Unique identifier of the warehouse */
			id?: string | null;
			/** Identifier of the user managing this warehouse */
			user_id?: string | null;
			/** Name of the warehouse */
			name?: string | null;
			/** Additional notes about the warehouse */
			notes?: string | null;
			/** Contact email for the warehouse */
			email?: string | null;
			/** Phone number of the warehouse */
			phone?: string | null;
			/** Mobile phone number of the warehouse */
			mobile?: string | null;
			/** Whether this is the default warehouse */
			default?: boolean | null;
			/** Color assigned to the warehouse for visual identification */
			color?: string | null;
			/** Icon identifier for the warehouse */
			icon?: string | null;
			/** Physical address of the warehouse */
			address?: {
				address?: string | null;
				city?: string | null;
				province?: string | null;
				postal_code?: string | null;
				country?: string | null;
				country_code?: string | null;
			} | null;
		}> | null;
	};
	'warehouses.update': {
		id?: string | null;
	};
	'waybills.approve': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'waybills.attachWaybillFile': {
		id?: string | null;
	};
	'waybills.create': {
		id?: string | null;
	};
	'waybills.delete': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'waybills.get': {
		/** Unique identifier of the document */
		id?: string | null;
		/** Sequential number assigned to the document */
		document_number?: string | null;
		/** Identifier of the contact associated with this document */
		contact_id?: string | null;
		/** Name of the contact associated with this document */
		contact_name?: string | null;
		/** Free-text description of the document */
		description?: string | null;
		/** Issue date of the document in ISO 8601 format */
		date?: string | null;
		/** Payment due date in ISO 8601 format */
		due_date?: string | null;
		/** Sum of all line amounts before tax and discounts, as a decimal string */
		subtotal?: string | null;
		/** Total discount applied to the document, as a decimal string */
		discount?: string | null;
		/** Final amount including taxes and discounts, as a decimal string */
		total?: string | null;
		/** Total tax amount, as a decimal string */
		tax?: string | null;
		/** ISO 4217 currency code */
		currency?: string | null;
		/** Exchange rate between the document currency and the account currency. The amounts are written in the document currency: divide one by this rate to get it in the account currency. 1 when both are the same or no rate was stored */
		currency_change?: string | null;
		/** Current status of the document */
		status?: string | null;
		/** List of tags attached to the document */
		tags?: Array<string> | null;
		/** Identifier of the pipeline stage assigned to this document. Null when no stage is assigned or the document type does not support pipelines (purchase shipments, purchase refunds) */
		pipeline_id?: string | null;
		/** Line items included in the document */
		lines?: Array<{
			/** Unique identifier of the line item */
			line_id?: string | null;
			/** Name or title of the line item */
			name?: string | null;
			/** Detailed description of the line item */
			description?: string | null;
			/** Unit price as a numeric string */
			price?: string | null;
			/** Quantity of units as a numeric string */
			units?: string | null;
			/** Discount percentage applied to this line as a numeric string */
			discount?: string | null;
			/** Primary tax percentage applied to this line as a numeric string */
			tax?: string | null;
			/** List of tax identifiers applied to this line */
			taxes?: Array<string> | null;
			/** Tags attached to this line item */
			tags?: Array<string> | null;
			/** Identifier of the linked product, if any */
			product_id?: string | null;
			/** Identifier of the product variant, if any */
			variant_id?: string | null;
			/** Identifier of the linked service, if any */
			service_id?: string | null;
			/** Stock Keeping Unit code of the product */
			sku?: string | null;
			/** Weight of the item in the account default unit as a numeric string */
			weight?: string | null;
			/** Cost price as a numeric string, or null when the line has no stored cost */
			cost_price?: string | null;
			/** Accounting account code assigned to this line */
			account?: string | null;
			/** Identifier of the project linked to this line */
			project_id?: string | null;
			/** Retention percentage applied to this line as a numeric string */
			retention?: string | null;
			/** Unit of measure for this line item (e.g. kg, units, liters) */
			unit_type?: string | null;
			/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base and posted to account 555. */
			supplied?: boolean | null;
		}> | null;
		/** Internal notes visible only to your team */
		notes?: string | null;
		/** ISO 639-1 language code used for the document */
		language?: string | null;
		/** Date used for accounting purposes, if different from the issue date */
		accounting_date?: string | null;
		/** Timestamp when the document was approved, in Europe/Madrid time with its UTC offset (X-Timezone does not change it) */
		approved_at?: string | null;
		/** Whether the document is still a draft */
		draft?: boolean | null;
		/** User-defined custom fields attached to the document */
		custom_fields?: Array<{
			/** Custom field identifier */
			field?: string | null;
			/** Value stored in the custom field */
			value?: string | null;
		}> | null;
		/** Breakdown of the document subtotal by project, across all its lines */
		projects_summary?: Array<{
			/** Identifier of the project */
			project_id?: string | null;
			/** Subtotal amount allocated to this project, as a decimal string */
			amount?: string | null;
		}> | null;
		/** Identifier of the warehouse associated with this document */
		warehouse_id?: string | null;
		/** DEPRECATED, use shipping_address.type. Shipping display mode: billing, hidden or manual, or the id of an address saved on the contact. */
		shipping?: string | null;
		/** DEPRECATED, use shipping_address. Single-line shipping address text. */
		shipping_data?: string | null;
		/** Structured shipping address for this document. For type billing and contact the address fields come back empty because the data lives on the contact: read it with GET /api/v2/contacts/{contact_id} (bill_address for billing, or the entry of shipping_addresses whose shipping_id equals… */
		shipping_address?: {
			/** Address mode: manual (uses the address fields), billing (the billing address of the contact), hidden (no address displayed) or contact (an address saved on the contact, see contact_address_id) */
			type?: string | null;
			/** Name of the shipping recipient (the given name when family_name is also sent) */
			name?: string | null;
			/** Family name of the shipping recipient */
			family_name?: string | null;
			/** Company or organization of the shipping recipient */
			organization?: string | null;
			/** Primary address line */
			address_line_1?: string | null;
			/** Secondary address line */
			address_line_2?: string | null;
			/** City or locality */
			city?: string | null;
			/** Postal or ZIP code */
			postal_code?: string | null;
			/** State, province, or region */
			province?: string | null;
			/** Country name */
			country?: string | null;
			/** ISO 3166-1 alpha-2 country code */
			country_code?: string | null;
			/** Contact email for shipping */
			email?: string | null;
			/** Contact phone number for shipping */
			phone?: string | null;
			/** Mobile number for shipping */
			mobile?: string | null;
			/** Identifier of an address saved on the contact (shipping_id in the contact shipping_addresses). Required when type is contact */
			contact_address_id?: string | null;
			/** The shipping address as a single line of text */
			full_address?: string | null;
		} | null;
		/** Carrier-specific tracking key or code */
		tracking_key?: string | null;
		/** Name of the shipping carrier */
		tracking_name?: string | null;
		/** Shipment tracking number provided by the carrier */
		tracking_number?: string | null;
		/** Scheduled pickup date in ISO 8601 format */
		pickup_date?: string | null;
		/** Expected delivery date in ISO 8601 format */
		delivery_date?: string | null;
		/** Internal notes about the shipment, not visible to the recipient */
		internal_notes?: string | null;
		/** Source document this waybill was created from */
		from?: {
			/** Identifier of the source document */
			id?: string | null;
			/** Type of the source document */
			doc_type?: string | null;
		} | null;
		/** Whether the PDF shows line prices and totals */
		is_valued?: boolean | null;
	};
	'waybills.getWaybillAttachment': FileOutput;
	'waybills.getWaybillPdf': FileOutput;
	'waybills.list': {
		items?: Array<{
			/** Unique identifier of the document */
			id?: string | null;
			/** Sequential number assigned to the document */
			document_number?: string | null;
			/** Identifier of the contact associated with this document */
			contact_id?: string | null;
			/** Name of the contact associated with this document */
			contact_name?: string | null;
			/** Free-text description of the document */
			description?: string | null;
			/** Issue date of the document in ISO 8601 format */
			date?: string | null;
			/** Payment due date in ISO 8601 format */
			due_date?: string | null;
			/** Sum of all line amounts before tax and discounts, as a decimal string */
			subtotal?: string | null;
			/** Total discount applied to the document, as a decimal string */
			discount?: string | null;
			/** Final amount including taxes and discounts, as a decimal string */
			total?: string | null;
			/** Total tax amount, as a decimal string */
			tax?: string | null;
			/** ISO 4217 currency code */
			currency?: string | null;
			/** Exchange rate between the document currency and the account currency. The amounts are written in the document currency: divide one by this rate to get it in the account currency. 1 when both are the same or no rate was stored */
			currency_change?: string | null;
			/** Current status of the document */
			status?: string | null;
			/** List of tags attached to the document */
			tags?: Array<string> | null;
			/** Identifier of the pipeline stage assigned to this document. Null when no stage is assigned or the document type does not support pipelines (purchase shipments, purchase refunds) */
			pipeline_id?: string | null;
			/** Line items included in the document */
			lines?: Array<{
				/** Unique identifier of the line item */
				line_id?: string | null;
				/** Name or title of the line item */
				name?: string | null;
				/** Detailed description of the line item */
				description?: string | null;
				/** Unit price as a numeric string */
				price?: string | null;
				/** Quantity of units as a numeric string */
				units?: string | null;
				/** Discount percentage applied to this line as a numeric string */
				discount?: string | null;
				/** Primary tax percentage applied to this line as a numeric string */
				tax?: string | null;
				/** List of tax identifiers applied to this line */
				taxes?: Array<string> | null;
				/** Tags attached to this line item */
				tags?: Array<string> | null;
				/** Identifier of the linked product, if any */
				product_id?: string | null;
				/** Identifier of the product variant, if any */
				variant_id?: string | null;
				/** Identifier of the linked service, if any */
				service_id?: string | null;
				/** Stock Keeping Unit code of the product */
				sku?: string | null;
				/** Weight of the item in the account default unit as a numeric string */
				weight?: string | null;
				/** Cost price as a numeric string, or null when the line has no stored cost */
				cost_price?: string | null;
				/** Accounting account code assigned to this line */
				account?: string | null;
				/** Identifier of the project linked to this line */
				project_id?: string | null;
				/** Retention percentage applied to this line as a numeric string */
				retention?: string | null;
				/** Unit of measure for this line item (e.g. kg, units, liters) */
				unit_type?: string | null;
				/** Whether this line is a supply expense (suplido) paid on behalf of the client. Excluded from the tax base and posted to account 555. */
				supplied?: boolean | null;
			}> | null;
		}> | null;
		has_more?: boolean | null;
		/** Opaque cursor to pass as ?cursor= to fetch the next page. Null on the last page. */
		cursor?: string | null;
	};
	'waybills.listWaybillAttachments': {
		items?: Array<Record<string, HoldedJsonValue>> | null;
	};
	'waybills.send': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'waybills.setWaybillPipeline': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'waybills.update': {
		id?: string | null;
	};
	'waybills.updateWaybillTracking': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.delete': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.disable': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.enable': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.get': {
		id?: string | null;
		url?: string | null;
		events?: Array<string> | null;
		version?: string | null;
		description?: string | null;
		enabled?: boolean | null;
		created_at?: string | null;
		updated_at?: string | null;
		secret?: string | null;
		disable?: {
			at?: string | null;
			reason?: string | null;
			by?: {
				id?: string | null;
				type?: string | null;
			} | null;
		} | null;
	};
	'webhooks.getWebhookEvents': {
		data?: Record<string, Array<string>> | null;
	};
	'webhooks.list': {
		items?: Array<{
			id?: string | null;
			url?: string | null;
			events?: Array<string> | null;
			version?: string | null;
			description?: string | null;
			enabled?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		cursor?: string | null;
		has_more?: boolean | null;
	};
	'webhooks.update': {
		/** Holded accepted the call; it answered with no body. */
		success: true;
	};
};

export type HoldedCompletedResponse = {
	success: true;
	status: number;
	body?: unknown;
};
export type HoldedOperationOutputs = {
	[Id in HoldedOperationId]:
		| HoldedDocumentedOutputs[Id]
		| HoldedCompletedResponse;
};
