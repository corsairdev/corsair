// Generated with endpoints/operation-types.ts from Holded's OpenAPI spec:
// one entry per operation in holded-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { holdedSchemaEntry } from './openapi-schema';
import { createHoldedOperation as op } from './operations';

export const holdedEndpointsNested = {
	account: {
		deleteAccountUser: op('account.deleteAccountUser'),
		deleteAccountUserInvitation: op('account.deleteAccountUserInvitation'),
		get: op('account.get'),
		inviteAccountUser: op('account.inviteAccountUser'),
		listAccountUsers: op('account.listAccountUsers'),
		updateAccountUser: op('account.updateAccountUser'),
	},
	accounting: {
		createAccountingAccount: op('accounting.createAccountingAccount'),
		createLedgerEntry: op('accounting.createLedgerEntry'),
		deleteLedgerEntry: op('accounting.deleteLedgerEntry'),
		getLedgerEntry: op('accounting.getLedgerEntry'),
		listAccountingAccounts: op('accounting.listAccountingAccounts'),
		listLedgerEntries: op('accounting.listLedgerEntries'),
	},
	bankingAccounts: {
		archive: op('bankingAccounts.archive'),
		create: op('bankingAccounts.create'),
		createBankMovement: op('bankingAccounts.createBankMovement'),
		delete: op('bankingAccounts.delete'),
		get: op('bankingAccounts.get'),
		list: op('bankingAccounts.list'),
		listBankingAccountBankMovements: op(
			'bankingAccounts.listBankingAccountBankMovements',
		),
		listBankingAccountCashMovements: op(
			'bankingAccounts.listBankingAccountCashMovements',
		),
		reconcileTransactionWithDocument: op(
			'bankingAccounts.reconcileTransactionWithDocument',
		),
		reconcileTransactionWithEntry: op(
			'bankingAccounts.reconcileTransactionWithEntry',
		),
		sync: op('bankingAccounts.sync'),
		update: op('bankingAccounts.update'),
	},
	bookings: {
		create: op('bookings.create'),
		delete: op('bookings.delete'),
		get: op('bookings.get'),
		getBookingLocationSlots: op('bookings.getBookingLocationSlots'),
		list: op('bookings.list'),
		listBookingLocations: op('bookings.listBookingLocations'),
		update: op('bookings.update'),
	},
	businessPlan: {
		listBusinessPlanGoals: op('businessPlan.listBusinessPlanGoals'),
		listBusinessPlanScenarios: op('businessPlan.listBusinessPlanScenarios'),
	},
	contactGroups: {
		create: op('contactGroups.create'),
		delete: op('contactGroups.delete'),
		get: op('contactGroups.get'),
		listContactGroups: op('contactGroups.listContactGroups'),
		update: op('contactGroups.update'),
	},
	contacts: {
		attachContactFile: op('contacts.attachContactFile'),
		bulkArchiveContacts: op('contacts.bulkArchiveContacts'),
		bulkDeleteContacts: op('contacts.bulkDeleteContacts'),
		create: op('contacts.create'),
		createContactShippingAddress: op('contacts.createContactShippingAddress'),
		delete: op('contacts.delete'),
		deleteContactShippingAddress: op('contacts.deleteContactShippingAddress'),
		get: op('contacts.get'),
		getContactAttachment: op('contacts.getContactAttachment'),
		getContactPortalLink: op('contacts.getContactPortalLink'),
		listContactAttachments: op('contacts.listContactAttachments'),
		listContactShippingAddresses: op('contacts.listContactShippingAddresses'),
		listContacts: op('contacts.listContacts'),
		patch: op('contacts.patch'),
		searchContacts: op('contacts.searchContacts'),
		update: op('contacts.update'),
		updateContactShippingAddress: op('contacts.updateContactShippingAddress'),
	},
	creditNotes: {
		approve: op('creditNotes.approve'),
		attachCreditNoteFile: op('creditNotes.attachCreditNoteFile'),
		create: op('creditNotes.create'),
		createCreditNotePayment: op('creditNotes.createCreditNotePayment'),
		delete: op('creditNotes.delete'),
		get: op('creditNotes.get'),
		getCreditNoteAttachment: op('creditNotes.getCreditNoteAttachment'),
		getCreditNotePdf: op('creditNotes.getCreditNotePdf'),
		list: op('creditNotes.list'),
		listCreditNoteAttachments: op('creditNotes.listCreditNoteAttachments'),
		send: op('creditNotes.send'),
		setCreditNotePipeline: op('creditNotes.setCreditNotePipeline'),
		update: op('creditNotes.update'),
	},
	crmFunnels: {
		create: op('crmFunnels.create'),
		delete: op('crmFunnels.delete'),
		get: op('crmFunnels.get'),
		list: op('crmFunnels.list'),
		update: op('crmFunnels.update'),
	},
	deals: {
		createCrm: op('deals.createCrm'),
		createCrmDealActivity: op('deals.createCrmDealActivity'),
		createCrmDealNote: op('deals.createCrmDealNote'),
		deleteCrm: op('deals.deleteCrm'),
		deleteCrmDealActivity: op('deals.deleteCrmDealActivity'),
		deleteCrmDealNote: op('deals.deleteCrmDealNote'),
		getCrm: op('deals.getCrm'),
		getCrmDealActivity: op('deals.getCrmDealActivity'),
		listCrmDealActivities: op('deals.listCrmDealActivities'),
		listCrmDealNotes: op('deals.listCrmDealNotes'),
		listCrmDeals: op('deals.listCrmDeals'),
		loseCrm: op('deals.loseCrm'),
		moveCrmDealToStage: op('deals.moveCrmDealToStage'),
		reopenCrm: op('deals.reopenCrm'),
		setCrmDealActivityStatus: op('deals.setCrmDealActivityStatus'),
		updateCrm: op('deals.updateCrm'),
		updateCrmDealActivity: op('deals.updateCrmDealActivity'),
		updateCrmDealNote: op('deals.updateCrmDealNote'),
		winCrm: op('deals.winCrm'),
	},
	developers: {
		getUsage: op('developers.getUsage'),
		getUsageByType: op('developers.getUsageByType'),
	},
	documents: {
		convert: op('documents.convert'),
	},
	employeeShifts: {
		getNext: op('employeeShifts.getNext'),
		list: op('employeeShifts.list'),
	},
	employeeTimeTracking: {
		clockIn: op('employeeTimeTracking.clockIn'),
		clockOut: op('employeeTimeTracking.clockOut'),
		createEmployeeTime: op('employeeTimeTracking.createEmployeeTime'),
		deleteEmployeeTime: op('employeeTimeTracking.deleteEmployeeTime'),
		getEmployeeTime: op('employeeTimeTracking.getEmployeeTime'),
		listAllEmployeeTimes: op('employeeTimeTracking.listAllEmployeeTimes'),
		listEmployeeTimes: op('employeeTimeTracking.listEmployeeTimes'),
		pause: op('employeeTimeTracking.pause'),
		unpause: op('employeeTimeTracking.unpause'),
		updateEmployeeTime: op('employeeTimeTracking.updateEmployeeTime'),
	},
	employees: {
		create: op('employees.create'),
		delete: op('employees.delete'),
		get: op('employees.get'),
		getEmployeeContract: op('employees.getEmployeeContract'),
		list: op('employees.list'),
		update: op('employees.update'),
		updateEmployeeContract: op('employees.updateEmployeeContract'),
	},
	estimates: {
		accept: op('estimates.accept'),
		approve: op('estimates.approve'),
		attachEstimateFile: op('estimates.attachEstimateFile'),
		create: op('estimates.create'),
		delete: op('estimates.delete'),
		get: op('estimates.get'),
		getEstimateAttachment: op('estimates.getEstimateAttachment'),
		getEstimatePdf: op('estimates.getEstimatePdf'),
		list: op('estimates.list'),
		listEstimateAttachments: op('estimates.listEstimateAttachments'),
		reject: op('estimates.reject'),
		send: op('estimates.send'),
		setEstimatePipeline: op('estimates.setEstimatePipeline'),
		update: op('estimates.update'),
	},
	events: {
		create: op('events.create'),
		delete: op('events.delete'),
		get: op('events.get'),
		list: op('events.list'),
		update: op('events.update'),
	},
	expenseAccounts: {
		createExpensesAccount: op('expenseAccounts.createExpensesAccount'),
		deleteExpensesAccount: op('expenseAccounts.deleteExpensesAccount'),
		getExpensesAccount: op('expenseAccounts.getExpensesAccount'),
		list: op('expenseAccounts.list'),
		updateExpensesAccount: op('expenseAccounts.updateExpensesAccount'),
	},
	funnels: {
		createCrm: op('funnels.createCrm'),
		deleteCrm: op('funnels.deleteCrm'),
		getCrm: op('funnels.getCrm'),
		listCrmFunnels: op('funnels.listCrmFunnels'),
		updateCrm: op('funnels.updateCrm'),
	},
	inbox: {
		attach: op('inbox.attach'),
		delete: op('inbox.delete'),
		downloadInboxFile: op('inbox.downloadInboxFile'),
		export: op('inbox.export'),
		get: op('inbox.get'),
		list: op('inbox.list'),
		previewInboxFile: op('inbox.previewInboxFile'),
		update: op('inbox.update'),
		upload: op('inbox.upload'),
	},
	invoices: {
		approve: op('invoices.approve'),
		attachInvoiceFile: op('invoices.attachInvoiceFile'),
		bulkApprove: op('invoices.bulkApprove'),
		bulkCancel: op('invoices.bulkCancel'),
		bulkDelete: op('invoices.bulkDelete'),
		cancel: op('invoices.cancel'),
		create: op('invoices.create'),
		createInvoicePayment: op('invoices.createInvoicePayment'),
		delete: op('invoices.delete'),
		findInvoicesByDocumentNumber: op('invoices.findInvoicesByDocumentNumber'),
		get: op('invoices.get'),
		getInvoiceAttachment: op('invoices.getInvoiceAttachment'),
		getInvoicePdf: op('invoices.getInvoicePdf'),
		list: op('invoices.list'),
		listInvoiceAttachments: op('invoices.listInvoiceAttachments'),
		send: op('invoices.send'),
		setInvoicePipeline: op('invoices.setInvoicePipeline'),
		update: op('invoices.update'),
	},
	invoicingForecast: {
		create: op('invoicingForecast.create'),
		delete: op('invoicingForecast.delete'),
		edit: op('invoicingForecast.edit'),
		get: op('invoicingForecast.get'),
		listInvoicingForecasts: op('invoicingForecast.listInvoicingForecasts'),
	},
	leads: {
		create: op('leads.create'),
		createLeadNote: op('leads.createLeadNote'),
		createLeadTask: op('leads.createLeadTask'),
		delete: op('leads.delete'),
		deleteLeadTask: op('leads.deleteLeadTask'),
		get: op('leads.get'),
		list: op('leads.list'),
		update: op('leads.update'),
		updateLeadDates: op('leads.updateLeadDates'),
		updateLeadNote: op('leads.updateLeadNote'),
		updateLeadStage: op('leads.updateLeadStage'),
		updateLeadTask: op('leads.updateLeadTask'),
	},
	numberingSeries: {
		create: op('numberingSeries.create'),
		delete: op('numberingSeries.delete'),
		list: op('numberingSeries.list'),
		update: op('numberingSeries.update'),
	},
	partners: {
		deleteClientToken: op('partners.deleteClientToken'),
		getClientToken: op('partners.getClientToken'),
		listClientTokens: op('partners.listClientTokens'),
		listPartnerAccounts: op('partners.listPartnerAccounts'),
		updateClientToken: op('partners.updateClientToken'),
	},
	paymentMethods: {
		create: op('paymentMethods.create'),
		delete: op('paymentMethods.delete'),
		get: op('paymentMethods.get'),
		list: op('paymentMethods.list'),
		update: op('paymentMethods.update'),
	},
	payments: {
		create: op('payments.create'),
		delete: op('payments.delete'),
		get: op('payments.get'),
		listPayments: op('payments.listPayments'),
		update: op('payments.update'),
	},
	payslips: {
		approve: op('payslips.approve'),
		create: op('payslips.create'),
		createPayslipPayment: op('payslips.createPayslipPayment'),
		createStrike: op('payslips.createStrike'),
		delete: op('payslips.delete'),
		deletePayslipPayment: op('payslips.deletePayslipPayment'),
		get: op('payslips.get'),
		getPayslipPdf: op('payslips.getPayslipPdf'),
		list: op('payslips.list'),
	},
	priceLists: {
		create: op('priceLists.create'),
		delete: op('priceLists.delete'),
		get: op('priceLists.get'),
		list: op('priceLists.list'),
		update: op('priceLists.update'),
	},
	productionOrders: {
		create: op('productionOrders.create'),
		delete: op('productionOrders.delete'),
		get: op('productionOrders.get'),
		list: op('productionOrders.list'),
		update: op('productionOrders.update'),
	},
	products: {
		create: op('products.create'),
		delete: op('products.delete'),
		get: op('products.get'),
		getProductImage: op('products.getProductImage'),
		getProductMainImage: op('products.getProductMainImage'),
		getProductStock: op('products.getProductStock'),
		getProductStockTransit: op('products.getProductStockTransit'),
		list: op('products.list'),
		listProductImages: op('products.listProductImages'),
		update: op('products.update'),
		updateProductStock: op('products.updateProductStock'),
		uploadProductImage: op('products.uploadProductImage'),
	},
	proformas: {
		approve: op('proformas.approve'),
		attachProformaFile: op('proformas.attachProformaFile'),
		create: op('proformas.create'),
		delete: op('proformas.delete'),
		get: op('proformas.get'),
		getProformaAttachment: op('proformas.getProformaAttachment'),
		getProformaPdf: op('proformas.getProformaPdf'),
		list: op('proformas.list'),
		listProformaAttachments: op('proformas.listProformaAttachments'),
		send: op('proformas.send'),
		setProformaPipeline: op('proformas.setProformaPipeline'),
		update: op('proformas.update'),
	},
	projectTimeTracking: {
		createProjectTime: op('projectTimeTracking.createProjectTime'),
		deleteProjectTime: op('projectTimeTracking.deleteProjectTime'),
		getProjectTime: op('projectTimeTracking.getProjectTime'),
		listAllProjectTimes: op('projectTimeTracking.listAllProjectTimes'),
		listProjectTimes: op('projectTimeTracking.listProjectTimes'),
		updateProjectTime: op('projectTimeTracking.updateProjectTime'),
	},
	projects: {
		create: op('projects.create'),
		delete: op('projects.delete'),
		get: op('projects.get'),
		getProjectSummary: op('projects.getProjectSummary'),
		list: op('projects.list'),
		update: op('projects.update'),
	},
	purchaseOrders: {
		approve: op('purchaseOrders.approve'),
		attachPurchaseOrderFile: op('purchaseOrders.attachPurchaseOrderFile'),
		create: op('purchaseOrders.create'),
		delete: op('purchaseOrders.delete'),
		get: op('purchaseOrders.get'),
		getPurchaseOrderAttachment: op('purchaseOrders.getPurchaseOrderAttachment'),
		getPurchaseOrderPdf: op('purchaseOrders.getPurchaseOrderPdf'),
		getPurchaseOrderReceivedItems: op(
			'purchaseOrders.getPurchaseOrderReceivedItems',
		),
		list: op('purchaseOrders.list'),
		listPurchaseOrderAttachments: op(
			'purchaseOrders.listPurchaseOrderAttachments',
		),
		receive: op('purchaseOrders.receive'),
		send: op('purchaseOrders.send'),
		setPurchaseOrderPipeline: op('purchaseOrders.setPurchaseOrderPipeline'),
		update: op('purchaseOrders.update'),
	},
	purchaseReceipts: {
		create: op('purchaseReceipts.create'),
		delete: op('purchaseReceipts.delete'),
		get: op('purchaseReceipts.get'),
		list: op('purchaseReceipts.list'),
		update: op('purchaseReceipts.update'),
	},
	purchaseShipments: {
		approve: op('purchaseShipments.approve'),
		create: op('purchaseShipments.create'),
		delete: op('purchaseShipments.delete'),
		get: op('purchaseShipments.get'),
		list: op('purchaseShipments.list'),
		update: op('purchaseShipments.update'),
	},
	purchases: {
		approve: op('purchases.approve'),
		attachPurchaseFile: op('purchases.attachPurchaseFile'),
		create: op('purchases.create'),
		createPurchasePayment: op('purchases.createPurchasePayment'),
		createPurchaseRefund: op('purchases.createPurchaseRefund'),
		delete: op('purchases.delete'),
		get: op('purchases.get'),
		getPurchaseAttachment: op('purchases.getPurchaseAttachment'),
		getPurchaseRefund: op('purchases.getPurchaseRefund'),
		list: op('purchases.list'),
		listPurchaseAttachments: op('purchases.listPurchaseAttachments'),
		listPurchaseRefunds: op('purchases.listPurchaseRefunds'),
		setPurchasePipeline: op('purchases.setPurchasePipeline'),
		update: op('purchases.update'),
	},
	receiptNotes: {
		approve: op('receiptNotes.approve'),
		attachReceiptNoteFile: op('receiptNotes.attachReceiptNoteFile'),
		create: op('receiptNotes.create'),
		createReceiptNotePayment: op('receiptNotes.createReceiptNotePayment'),
		delete: op('receiptNotes.delete'),
		get: op('receiptNotes.get'),
		getReceiptNoteAttachment: op('receiptNotes.getReceiptNoteAttachment'),
		getReceiptNotePdf: op('receiptNotes.getReceiptNotePdf'),
		list: op('receiptNotes.list'),
		listReceiptNoteAttachments: op('receiptNotes.listReceiptNoteAttachments'),
		send: op('receiptNotes.send'),
		setReceiptNotePipeline: op('receiptNotes.setReceiptNotePipeline'),
		update: op('receiptNotes.update'),
	},
	recurringInvoices: {
		createInvoiceRecurring: op('recurringInvoices.createInvoiceRecurring'),
		deleteInvoiceRecurring: op('recurringInvoices.deleteInvoiceRecurring'),
		getInvoiceRecurring: op('recurringInvoices.getInvoiceRecurring'),
		getRecurringSchedule: op('recurringInvoices.getRecurringSchedule'),
		listInvoiceRecurrings: op('recurringInvoices.listInvoiceRecurrings'),
		skipRecurringOccurrence: op('recurringInvoices.skipRecurringOccurrence'),
		updateInvoiceRecurring: op('recurringInvoices.updateInvoiceRecurring'),
	},
	remittances: {
		get: op('remittances.get'),
		list: op('remittances.list'),
	},
	salaryRecords: {
		create: op('salaryRecords.create'),
		delete: op('salaryRecords.delete'),
		get: op('salaryRecords.get'),
		getSalaryRecordFormData: op('salaryRecords.getSalaryRecordFormData'),
		getSalaryRecordPdf: op('salaryRecords.getSalaryRecordPdf'),
		list: op('salaryRecords.list'),
		update: op('salaryRecords.update'),
	},
	salesChannels: {
		create: op('salesChannels.create'),
		delete: op('salesChannels.delete'),
		get: op('salesChannels.get'),
		list: op('salesChannels.list'),
		update: op('salesChannels.update'),
	},
	salesOrders: {
		accept: op('salesOrders.accept'),
		approve: op('salesOrders.approve'),
		attachSalesOrderFile: op('salesOrders.attachSalesOrderFile'),
		cancel: op('salesOrders.cancel'),
		create: op('salesOrders.create'),
		delete: op('salesOrders.delete'),
		get: op('salesOrders.get'),
		getSalesOrderAttachment: op('salesOrders.getSalesOrderAttachment'),
		getSalesOrderPdf: op('salesOrders.getSalesOrderPdf'),
		getSalesOrderShippedItems: op('salesOrders.getSalesOrderShippedItems'),
		list: op('salesOrders.list'),
		listSalesOrderAttachments: op('salesOrders.listSalesOrderAttachments'),
		send: op('salesOrders.send'),
		setSalesOrderPipeline: op('salesOrders.setSalesOrderPipeline'),
		ship: op('salesOrders.ship'),
		shipSalesOrderByLines: op('salesOrders.shipSalesOrderByLines'),
		update: op('salesOrders.update'),
		updateSalesOrderTracking: op('salesOrders.updateSalesOrderTracking'),
	},
	salesReceipts: {
		approve: op('salesReceipts.approve'),
		attachSalesReceiptFile: op('salesReceipts.attachSalesReceiptFile'),
		create: op('salesReceipts.create'),
		createSalesReceiptPayment: op('salesReceipts.createSalesReceiptPayment'),
		delete: op('salesReceipts.delete'),
		get: op('salesReceipts.get'),
		getSalesReceiptAttachment: op('salesReceipts.getSalesReceiptAttachment'),
		getSalesReceiptPdf: op('salesReceipts.getSalesReceiptPdf'),
		list: op('salesReceipts.list'),
		listSalesReceiptAttachments: op(
			'salesReceipts.listSalesReceiptAttachments',
		),
		send: op('salesReceipts.send'),
		setSalesReceiptPipeline: op('salesReceipts.setSalesReceiptPipeline'),
		update: op('salesReceipts.update'),
	},
	services: {
		create: op('services.create'),
		delete: op('services.delete'),
		get: op('services.get'),
		list: op('services.list'),
		update: op('services.update'),
	},
	shiftAssignments: {
		batchDeleteAssignments: op('shiftAssignments.batchDeleteAssignments'),
		createAssignment: op('shiftAssignments.createAssignment'),
		deleteAssignment: op('shiftAssignments.deleteAssignment'),
		getAssignment: op('shiftAssignments.getAssignment'),
		listAssignments: op('shiftAssignments.listAssignments'),
		updateAssignment: op('shiftAssignments.updateAssignment'),
	},
	shiftCalendars: {
		create: op('shiftCalendars.create'),
		delete: op('shiftCalendars.delete'),
		get: op('shiftCalendars.get'),
		list: op('shiftCalendars.list'),
		publish: op('shiftCalendars.publish'),
		update: op('shiftCalendars.update'),
	},
	shiftRecurrencies: {
		deleteRecurrency: op('shiftRecurrencies.deleteRecurrency'),
		getRecurrency: op('shiftRecurrencies.getRecurrency'),
		updateRecurrency: op('shiftRecurrencies.updateRecurrency'),
	},
	shifts: {
		create: op('shifts.create'),
		delete: op('shifts.delete'),
		get: op('shifts.get'),
		list: op('shifts.list'),
		update: op('shifts.update'),
	},
	tags: {
		create: op('tags.create'),
		delete: op('tags.delete'),
		list: op('tags.list'),
	},
	tasks: {
		create: op('tasks.create'),
		delete: op('tasks.delete'),
		get: op('tasks.get'),
		list: op('tasks.list'),
		update: op('tasks.update'),
	},
	taxes: {
		getTaxPerCountrySortedKeys: op('taxes.getTaxPerCountrySortedKeys'),
		listTaxes: op('taxes.listTaxes'),
	},
	timeOff: {
		approve: op('timeOff.approve'),
		create: op('timeOff.create'),
		get: op('timeOff.get'),
		listAllTimeOffs: op('timeOff.listAllTimeOffs'),
		listEmployeeTimeOffs: op('timeOff.listEmployeeTimeOffs'),
		reject: op('timeOff.reject'),
		update: op('timeOff.update'),
	},
	warehouses: {
		create: op('warehouses.create'),
		delete: op('warehouses.delete'),
		get: op('warehouses.get'),
		getWarehouseStock: op('warehouses.getWarehouseStock'),
		list: op('warehouses.list'),
		update: op('warehouses.update'),
	},
	waybills: {
		approve: op('waybills.approve'),
		attachWaybillFile: op('waybills.attachWaybillFile'),
		create: op('waybills.create'),
		delete: op('waybills.delete'),
		get: op('waybills.get'),
		getWaybillAttachment: op('waybills.getWaybillAttachment'),
		getWaybillPdf: op('waybills.getWaybillPdf'),
		list: op('waybills.list'),
		listWaybillAttachments: op('waybills.listWaybillAttachments'),
		send: op('waybills.send'),
		setWaybillPipeline: op('waybills.setWaybillPipeline'),
		update: op('waybills.update'),
		updateWaybillTracking: op('waybills.updateWaybillTracking'),
	},
	webhooks: {
		delete: op('webhooks.delete'),
		disable: op('webhooks.disable'),
		enable: op('webhooks.enable'),
		get: op('webhooks.get'),
		getWebhookEvents: op('webhooks.getWebhookEvents'),
		list: op('webhooks.list'),
		update: op('webhooks.update'),
	},
} as const;

export const holdedEndpointSchemas = {
	'account.deleteAccountUser': holdedSchemaEntry('account.deleteAccountUser'),
	'account.deleteAccountUserInvitation': holdedSchemaEntry(
		'account.deleteAccountUserInvitation',
	),
	'account.get': holdedSchemaEntry('account.get'),
	'account.inviteAccountUser': holdedSchemaEntry('account.inviteAccountUser'),
	'account.listAccountUsers': holdedSchemaEntry('account.listAccountUsers'),
	'account.updateAccountUser': holdedSchemaEntry('account.updateAccountUser'),
	'accounting.createAccountingAccount': holdedSchemaEntry(
		'accounting.createAccountingAccount',
	),
	'accounting.createLedgerEntry': holdedSchemaEntry(
		'accounting.createLedgerEntry',
	),
	'accounting.deleteLedgerEntry': holdedSchemaEntry(
		'accounting.deleteLedgerEntry',
	),
	'accounting.getLedgerEntry': holdedSchemaEntry('accounting.getLedgerEntry'),
	'accounting.listAccountingAccounts': holdedSchemaEntry(
		'accounting.listAccountingAccounts',
	),
	'accounting.listLedgerEntries': holdedSchemaEntry(
		'accounting.listLedgerEntries',
	),
	'bankingAccounts.archive': holdedSchemaEntry('bankingAccounts.archive'),
	'bankingAccounts.create': holdedSchemaEntry('bankingAccounts.create'),
	'bankingAccounts.createBankMovement': holdedSchemaEntry(
		'bankingAccounts.createBankMovement',
	),
	'bankingAccounts.delete': holdedSchemaEntry('bankingAccounts.delete'),
	'bankingAccounts.get': holdedSchemaEntry('bankingAccounts.get'),
	'bankingAccounts.list': holdedSchemaEntry('bankingAccounts.list'),
	'bankingAccounts.listBankingAccountBankMovements': holdedSchemaEntry(
		'bankingAccounts.listBankingAccountBankMovements',
	),
	'bankingAccounts.listBankingAccountCashMovements': holdedSchemaEntry(
		'bankingAccounts.listBankingAccountCashMovements',
	),
	'bankingAccounts.reconcileTransactionWithDocument': holdedSchemaEntry(
		'bankingAccounts.reconcileTransactionWithDocument',
	),
	'bankingAccounts.reconcileTransactionWithEntry': holdedSchemaEntry(
		'bankingAccounts.reconcileTransactionWithEntry',
	),
	'bankingAccounts.sync': holdedSchemaEntry('bankingAccounts.sync'),
	'bankingAccounts.update': holdedSchemaEntry('bankingAccounts.update'),
	'bookings.create': holdedSchemaEntry('bookings.create'),
	'bookings.delete': holdedSchemaEntry('bookings.delete'),
	'bookings.get': holdedSchemaEntry('bookings.get'),
	'bookings.getBookingLocationSlots': holdedSchemaEntry(
		'bookings.getBookingLocationSlots',
	),
	'bookings.list': holdedSchemaEntry('bookings.list'),
	'bookings.listBookingLocations': holdedSchemaEntry(
		'bookings.listBookingLocations',
	),
	'bookings.update': holdedSchemaEntry('bookings.update'),
	'businessPlan.listBusinessPlanGoals': holdedSchemaEntry(
		'businessPlan.listBusinessPlanGoals',
	),
	'businessPlan.listBusinessPlanScenarios': holdedSchemaEntry(
		'businessPlan.listBusinessPlanScenarios',
	),
	'contactGroups.create': holdedSchemaEntry('contactGroups.create'),
	'contactGroups.delete': holdedSchemaEntry('contactGroups.delete'),
	'contactGroups.get': holdedSchemaEntry('contactGroups.get'),
	'contactGroups.listContactGroups': holdedSchemaEntry(
		'contactGroups.listContactGroups',
	),
	'contactGroups.update': holdedSchemaEntry('contactGroups.update'),
	'contacts.attachContactFile': holdedSchemaEntry('contacts.attachContactFile'),
	'contacts.bulkArchiveContacts': holdedSchemaEntry(
		'contacts.bulkArchiveContacts',
	),
	'contacts.bulkDeleteContacts': holdedSchemaEntry(
		'contacts.bulkDeleteContacts',
	),
	'contacts.create': holdedSchemaEntry('contacts.create'),
	'contacts.createContactShippingAddress': holdedSchemaEntry(
		'contacts.createContactShippingAddress',
	),
	'contacts.delete': holdedSchemaEntry('contacts.delete'),
	'contacts.deleteContactShippingAddress': holdedSchemaEntry(
		'contacts.deleteContactShippingAddress',
	),
	'contacts.get': holdedSchemaEntry('contacts.get'),
	'contacts.getContactAttachment': holdedSchemaEntry(
		'contacts.getContactAttachment',
	),
	'contacts.getContactPortalLink': holdedSchemaEntry(
		'contacts.getContactPortalLink',
	),
	'contacts.listContactAttachments': holdedSchemaEntry(
		'contacts.listContactAttachments',
	),
	'contacts.listContactShippingAddresses': holdedSchemaEntry(
		'contacts.listContactShippingAddresses',
	),
	'contacts.listContacts': holdedSchemaEntry('contacts.listContacts'),
	'contacts.patch': holdedSchemaEntry('contacts.patch'),
	'contacts.searchContacts': holdedSchemaEntry('contacts.searchContacts'),
	'contacts.update': holdedSchemaEntry('contacts.update'),
	'contacts.updateContactShippingAddress': holdedSchemaEntry(
		'contacts.updateContactShippingAddress',
	),
	'creditNotes.approve': holdedSchemaEntry('creditNotes.approve'),
	'creditNotes.attachCreditNoteFile': holdedSchemaEntry(
		'creditNotes.attachCreditNoteFile',
	),
	'creditNotes.create': holdedSchemaEntry('creditNotes.create'),
	'creditNotes.createCreditNotePayment': holdedSchemaEntry(
		'creditNotes.createCreditNotePayment',
	),
	'creditNotes.delete': holdedSchemaEntry('creditNotes.delete'),
	'creditNotes.get': holdedSchemaEntry('creditNotes.get'),
	'creditNotes.getCreditNoteAttachment': holdedSchemaEntry(
		'creditNotes.getCreditNoteAttachment',
	),
	'creditNotes.getCreditNotePdf': holdedSchemaEntry(
		'creditNotes.getCreditNotePdf',
	),
	'creditNotes.list': holdedSchemaEntry('creditNotes.list'),
	'creditNotes.listCreditNoteAttachments': holdedSchemaEntry(
		'creditNotes.listCreditNoteAttachments',
	),
	'creditNotes.send': holdedSchemaEntry('creditNotes.send'),
	'creditNotes.setCreditNotePipeline': holdedSchemaEntry(
		'creditNotes.setCreditNotePipeline',
	),
	'creditNotes.update': holdedSchemaEntry('creditNotes.update'),
	'crmFunnels.create': holdedSchemaEntry('crmFunnels.create'),
	'crmFunnels.delete': holdedSchemaEntry('crmFunnels.delete'),
	'crmFunnels.get': holdedSchemaEntry('crmFunnels.get'),
	'crmFunnels.list': holdedSchemaEntry('crmFunnels.list'),
	'crmFunnels.update': holdedSchemaEntry('crmFunnels.update'),
	'deals.createCrm': holdedSchemaEntry('deals.createCrm'),
	'deals.createCrmDealActivity': holdedSchemaEntry(
		'deals.createCrmDealActivity',
	),
	'deals.createCrmDealNote': holdedSchemaEntry('deals.createCrmDealNote'),
	'deals.deleteCrm': holdedSchemaEntry('deals.deleteCrm'),
	'deals.deleteCrmDealActivity': holdedSchemaEntry(
		'deals.deleteCrmDealActivity',
	),
	'deals.deleteCrmDealNote': holdedSchemaEntry('deals.deleteCrmDealNote'),
	'deals.getCrm': holdedSchemaEntry('deals.getCrm'),
	'deals.getCrmDealActivity': holdedSchemaEntry('deals.getCrmDealActivity'),
	'deals.listCrmDealActivities': holdedSchemaEntry(
		'deals.listCrmDealActivities',
	),
	'deals.listCrmDealNotes': holdedSchemaEntry('deals.listCrmDealNotes'),
	'deals.listCrmDeals': holdedSchemaEntry('deals.listCrmDeals'),
	'deals.loseCrm': holdedSchemaEntry('deals.loseCrm'),
	'deals.moveCrmDealToStage': holdedSchemaEntry('deals.moveCrmDealToStage'),
	'deals.reopenCrm': holdedSchemaEntry('deals.reopenCrm'),
	'deals.setCrmDealActivityStatus': holdedSchemaEntry(
		'deals.setCrmDealActivityStatus',
	),
	'deals.updateCrm': holdedSchemaEntry('deals.updateCrm'),
	'deals.updateCrmDealActivity': holdedSchemaEntry(
		'deals.updateCrmDealActivity',
	),
	'deals.updateCrmDealNote': holdedSchemaEntry('deals.updateCrmDealNote'),
	'deals.winCrm': holdedSchemaEntry('deals.winCrm'),
	'developers.getUsage': holdedSchemaEntry('developers.getUsage'),
	'developers.getUsageByType': holdedSchemaEntry('developers.getUsageByType'),
	'documents.convert': holdedSchemaEntry('documents.convert'),
	'employeeShifts.getNext': holdedSchemaEntry('employeeShifts.getNext'),
	'employeeShifts.list': holdedSchemaEntry('employeeShifts.list'),
	'employeeTimeTracking.clockIn': holdedSchemaEntry(
		'employeeTimeTracking.clockIn',
	),
	'employeeTimeTracking.clockOut': holdedSchemaEntry(
		'employeeTimeTracking.clockOut',
	),
	'employeeTimeTracking.createEmployeeTime': holdedSchemaEntry(
		'employeeTimeTracking.createEmployeeTime',
	),
	'employeeTimeTracking.deleteEmployeeTime': holdedSchemaEntry(
		'employeeTimeTracking.deleteEmployeeTime',
	),
	'employeeTimeTracking.getEmployeeTime': holdedSchemaEntry(
		'employeeTimeTracking.getEmployeeTime',
	),
	'employeeTimeTracking.listAllEmployeeTimes': holdedSchemaEntry(
		'employeeTimeTracking.listAllEmployeeTimes',
	),
	'employeeTimeTracking.listEmployeeTimes': holdedSchemaEntry(
		'employeeTimeTracking.listEmployeeTimes',
	),
	'employeeTimeTracking.pause': holdedSchemaEntry('employeeTimeTracking.pause'),
	'employeeTimeTracking.unpause': holdedSchemaEntry(
		'employeeTimeTracking.unpause',
	),
	'employeeTimeTracking.updateEmployeeTime': holdedSchemaEntry(
		'employeeTimeTracking.updateEmployeeTime',
	),
	'employees.create': holdedSchemaEntry('employees.create'),
	'employees.delete': holdedSchemaEntry('employees.delete'),
	'employees.get': holdedSchemaEntry('employees.get'),
	'employees.getEmployeeContract': holdedSchemaEntry(
		'employees.getEmployeeContract',
	),
	'employees.list': holdedSchemaEntry('employees.list'),
	'employees.update': holdedSchemaEntry('employees.update'),
	'employees.updateEmployeeContract': holdedSchemaEntry(
		'employees.updateEmployeeContract',
	),
	'estimates.accept': holdedSchemaEntry('estimates.accept'),
	'estimates.approve': holdedSchemaEntry('estimates.approve'),
	'estimates.attachEstimateFile': holdedSchemaEntry(
		'estimates.attachEstimateFile',
	),
	'estimates.create': holdedSchemaEntry('estimates.create'),
	'estimates.delete': holdedSchemaEntry('estimates.delete'),
	'estimates.get': holdedSchemaEntry('estimates.get'),
	'estimates.getEstimateAttachment': holdedSchemaEntry(
		'estimates.getEstimateAttachment',
	),
	'estimates.getEstimatePdf': holdedSchemaEntry('estimates.getEstimatePdf'),
	'estimates.list': holdedSchemaEntry('estimates.list'),
	'estimates.listEstimateAttachments': holdedSchemaEntry(
		'estimates.listEstimateAttachments',
	),
	'estimates.reject': holdedSchemaEntry('estimates.reject'),
	'estimates.send': holdedSchemaEntry('estimates.send'),
	'estimates.setEstimatePipeline': holdedSchemaEntry(
		'estimates.setEstimatePipeline',
	),
	'estimates.update': holdedSchemaEntry('estimates.update'),
	'events.create': holdedSchemaEntry('events.create'),
	'events.delete': holdedSchemaEntry('events.delete'),
	'events.get': holdedSchemaEntry('events.get'),
	'events.list': holdedSchemaEntry('events.list'),
	'events.update': holdedSchemaEntry('events.update'),
	'expenseAccounts.createExpensesAccount': holdedSchemaEntry(
		'expenseAccounts.createExpensesAccount',
	),
	'expenseAccounts.deleteExpensesAccount': holdedSchemaEntry(
		'expenseAccounts.deleteExpensesAccount',
	),
	'expenseAccounts.getExpensesAccount': holdedSchemaEntry(
		'expenseAccounts.getExpensesAccount',
	),
	'expenseAccounts.list': holdedSchemaEntry('expenseAccounts.list'),
	'expenseAccounts.updateExpensesAccount': holdedSchemaEntry(
		'expenseAccounts.updateExpensesAccount',
	),
	'funnels.createCrm': holdedSchemaEntry('funnels.createCrm'),
	'funnels.deleteCrm': holdedSchemaEntry('funnels.deleteCrm'),
	'funnels.getCrm': holdedSchemaEntry('funnels.getCrm'),
	'funnels.listCrmFunnels': holdedSchemaEntry('funnels.listCrmFunnels'),
	'funnels.updateCrm': holdedSchemaEntry('funnels.updateCrm'),
	'inbox.attach': holdedSchemaEntry('inbox.attach'),
	'inbox.delete': holdedSchemaEntry('inbox.delete'),
	'inbox.downloadInboxFile': holdedSchemaEntry('inbox.downloadInboxFile'),
	'inbox.export': holdedSchemaEntry('inbox.export'),
	'inbox.get': holdedSchemaEntry('inbox.get'),
	'inbox.list': holdedSchemaEntry('inbox.list'),
	'inbox.previewInboxFile': holdedSchemaEntry('inbox.previewInboxFile'),
	'inbox.update': holdedSchemaEntry('inbox.update'),
	'inbox.upload': holdedSchemaEntry('inbox.upload'),
	'invoices.approve': holdedSchemaEntry('invoices.approve'),
	'invoices.attachInvoiceFile': holdedSchemaEntry('invoices.attachInvoiceFile'),
	'invoices.bulkApprove': holdedSchemaEntry('invoices.bulkApprove'),
	'invoices.bulkCancel': holdedSchemaEntry('invoices.bulkCancel'),
	'invoices.bulkDelete': holdedSchemaEntry('invoices.bulkDelete'),
	'invoices.cancel': holdedSchemaEntry('invoices.cancel'),
	'invoices.create': holdedSchemaEntry('invoices.create'),
	'invoices.createInvoicePayment': holdedSchemaEntry(
		'invoices.createInvoicePayment',
	),
	'invoices.delete': holdedSchemaEntry('invoices.delete'),
	'invoices.findInvoicesByDocumentNumber': holdedSchemaEntry(
		'invoices.findInvoicesByDocumentNumber',
	),
	'invoices.get': holdedSchemaEntry('invoices.get'),
	'invoices.getInvoiceAttachment': holdedSchemaEntry(
		'invoices.getInvoiceAttachment',
	),
	'invoices.getInvoicePdf': holdedSchemaEntry('invoices.getInvoicePdf'),
	'invoices.list': holdedSchemaEntry('invoices.list'),
	'invoices.listInvoiceAttachments': holdedSchemaEntry(
		'invoices.listInvoiceAttachments',
	),
	'invoices.send': holdedSchemaEntry('invoices.send'),
	'invoices.setInvoicePipeline': holdedSchemaEntry(
		'invoices.setInvoicePipeline',
	),
	'invoices.update': holdedSchemaEntry('invoices.update'),
	'invoicingForecast.create': holdedSchemaEntry('invoicingForecast.create'),
	'invoicingForecast.delete': holdedSchemaEntry('invoicingForecast.delete'),
	'invoicingForecast.edit': holdedSchemaEntry('invoicingForecast.edit'),
	'invoicingForecast.get': holdedSchemaEntry('invoicingForecast.get'),
	'invoicingForecast.listInvoicingForecasts': holdedSchemaEntry(
		'invoicingForecast.listInvoicingForecasts',
	),
	'leads.create': holdedSchemaEntry('leads.create'),
	'leads.createLeadNote': holdedSchemaEntry('leads.createLeadNote'),
	'leads.createLeadTask': holdedSchemaEntry('leads.createLeadTask'),
	'leads.delete': holdedSchemaEntry('leads.delete'),
	'leads.deleteLeadTask': holdedSchemaEntry('leads.deleteLeadTask'),
	'leads.get': holdedSchemaEntry('leads.get'),
	'leads.list': holdedSchemaEntry('leads.list'),
	'leads.update': holdedSchemaEntry('leads.update'),
	'leads.updateLeadDates': holdedSchemaEntry('leads.updateLeadDates'),
	'leads.updateLeadNote': holdedSchemaEntry('leads.updateLeadNote'),
	'leads.updateLeadStage': holdedSchemaEntry('leads.updateLeadStage'),
	'leads.updateLeadTask': holdedSchemaEntry('leads.updateLeadTask'),
	'numberingSeries.create': holdedSchemaEntry('numberingSeries.create'),
	'numberingSeries.delete': holdedSchemaEntry('numberingSeries.delete'),
	'numberingSeries.list': holdedSchemaEntry('numberingSeries.list'),
	'numberingSeries.update': holdedSchemaEntry('numberingSeries.update'),
	'partners.deleteClientToken': holdedSchemaEntry('partners.deleteClientToken'),
	'partners.getClientToken': holdedSchemaEntry('partners.getClientToken'),
	'partners.listClientTokens': holdedSchemaEntry('partners.listClientTokens'),
	'partners.listPartnerAccounts': holdedSchemaEntry(
		'partners.listPartnerAccounts',
	),
	'partners.updateClientToken': holdedSchemaEntry('partners.updateClientToken'),
	'paymentMethods.create': holdedSchemaEntry('paymentMethods.create'),
	'paymentMethods.delete': holdedSchemaEntry('paymentMethods.delete'),
	'paymentMethods.get': holdedSchemaEntry('paymentMethods.get'),
	'paymentMethods.list': holdedSchemaEntry('paymentMethods.list'),
	'paymentMethods.update': holdedSchemaEntry('paymentMethods.update'),
	'payments.create': holdedSchemaEntry('payments.create'),
	'payments.delete': holdedSchemaEntry('payments.delete'),
	'payments.get': holdedSchemaEntry('payments.get'),
	'payments.listPayments': holdedSchemaEntry('payments.listPayments'),
	'payments.update': holdedSchemaEntry('payments.update'),
	'payslips.approve': holdedSchemaEntry('payslips.approve'),
	'payslips.create': holdedSchemaEntry('payslips.create'),
	'payslips.createPayslipPayment': holdedSchemaEntry(
		'payslips.createPayslipPayment',
	),
	'payslips.createStrike': holdedSchemaEntry('payslips.createStrike'),
	'payslips.delete': holdedSchemaEntry('payslips.delete'),
	'payslips.deletePayslipPayment': holdedSchemaEntry(
		'payslips.deletePayslipPayment',
	),
	'payslips.get': holdedSchemaEntry('payslips.get'),
	'payslips.getPayslipPdf': holdedSchemaEntry('payslips.getPayslipPdf'),
	'payslips.list': holdedSchemaEntry('payslips.list'),
	'priceLists.create': holdedSchemaEntry('priceLists.create'),
	'priceLists.delete': holdedSchemaEntry('priceLists.delete'),
	'priceLists.get': holdedSchemaEntry('priceLists.get'),
	'priceLists.list': holdedSchemaEntry('priceLists.list'),
	'priceLists.update': holdedSchemaEntry('priceLists.update'),
	'productionOrders.create': holdedSchemaEntry('productionOrders.create'),
	'productionOrders.delete': holdedSchemaEntry('productionOrders.delete'),
	'productionOrders.get': holdedSchemaEntry('productionOrders.get'),
	'productionOrders.list': holdedSchemaEntry('productionOrders.list'),
	'productionOrders.update': holdedSchemaEntry('productionOrders.update'),
	'products.create': holdedSchemaEntry('products.create'),
	'products.delete': holdedSchemaEntry('products.delete'),
	'products.get': holdedSchemaEntry('products.get'),
	'products.getProductImage': holdedSchemaEntry('products.getProductImage'),
	'products.getProductMainImage': holdedSchemaEntry(
		'products.getProductMainImage',
	),
	'products.getProductStock': holdedSchemaEntry('products.getProductStock'),
	'products.getProductStockTransit': holdedSchemaEntry(
		'products.getProductStockTransit',
	),
	'products.list': holdedSchemaEntry('products.list'),
	'products.listProductImages': holdedSchemaEntry('products.listProductImages'),
	'products.update': holdedSchemaEntry('products.update'),
	'products.updateProductStock': holdedSchemaEntry(
		'products.updateProductStock',
	),
	'products.uploadProductImage': holdedSchemaEntry(
		'products.uploadProductImage',
	),
	'proformas.approve': holdedSchemaEntry('proformas.approve'),
	'proformas.attachProformaFile': holdedSchemaEntry(
		'proformas.attachProformaFile',
	),
	'proformas.create': holdedSchemaEntry('proformas.create'),
	'proformas.delete': holdedSchemaEntry('proformas.delete'),
	'proformas.get': holdedSchemaEntry('proformas.get'),
	'proformas.getProformaAttachment': holdedSchemaEntry(
		'proformas.getProformaAttachment',
	),
	'proformas.getProformaPdf': holdedSchemaEntry('proformas.getProformaPdf'),
	'proformas.list': holdedSchemaEntry('proformas.list'),
	'proformas.listProformaAttachments': holdedSchemaEntry(
		'proformas.listProformaAttachments',
	),
	'proformas.send': holdedSchemaEntry('proformas.send'),
	'proformas.setProformaPipeline': holdedSchemaEntry(
		'proformas.setProformaPipeline',
	),
	'proformas.update': holdedSchemaEntry('proformas.update'),
	'projectTimeTracking.createProjectTime': holdedSchemaEntry(
		'projectTimeTracking.createProjectTime',
	),
	'projectTimeTracking.deleteProjectTime': holdedSchemaEntry(
		'projectTimeTracking.deleteProjectTime',
	),
	'projectTimeTracking.getProjectTime': holdedSchemaEntry(
		'projectTimeTracking.getProjectTime',
	),
	'projectTimeTracking.listAllProjectTimes': holdedSchemaEntry(
		'projectTimeTracking.listAllProjectTimes',
	),
	'projectTimeTracking.listProjectTimes': holdedSchemaEntry(
		'projectTimeTracking.listProjectTimes',
	),
	'projectTimeTracking.updateProjectTime': holdedSchemaEntry(
		'projectTimeTracking.updateProjectTime',
	),
	'projects.create': holdedSchemaEntry('projects.create'),
	'projects.delete': holdedSchemaEntry('projects.delete'),
	'projects.get': holdedSchemaEntry('projects.get'),
	'projects.getProjectSummary': holdedSchemaEntry('projects.getProjectSummary'),
	'projects.list': holdedSchemaEntry('projects.list'),
	'projects.update': holdedSchemaEntry('projects.update'),
	'purchaseOrders.approve': holdedSchemaEntry('purchaseOrders.approve'),
	'purchaseOrders.attachPurchaseOrderFile': holdedSchemaEntry(
		'purchaseOrders.attachPurchaseOrderFile',
	),
	'purchaseOrders.create': holdedSchemaEntry('purchaseOrders.create'),
	'purchaseOrders.delete': holdedSchemaEntry('purchaseOrders.delete'),
	'purchaseOrders.get': holdedSchemaEntry('purchaseOrders.get'),
	'purchaseOrders.getPurchaseOrderAttachment': holdedSchemaEntry(
		'purchaseOrders.getPurchaseOrderAttachment',
	),
	'purchaseOrders.getPurchaseOrderPdf': holdedSchemaEntry(
		'purchaseOrders.getPurchaseOrderPdf',
	),
	'purchaseOrders.getPurchaseOrderReceivedItems': holdedSchemaEntry(
		'purchaseOrders.getPurchaseOrderReceivedItems',
	),
	'purchaseOrders.list': holdedSchemaEntry('purchaseOrders.list'),
	'purchaseOrders.listPurchaseOrderAttachments': holdedSchemaEntry(
		'purchaseOrders.listPurchaseOrderAttachments',
	),
	'purchaseOrders.receive': holdedSchemaEntry('purchaseOrders.receive'),
	'purchaseOrders.send': holdedSchemaEntry('purchaseOrders.send'),
	'purchaseOrders.setPurchaseOrderPipeline': holdedSchemaEntry(
		'purchaseOrders.setPurchaseOrderPipeline',
	),
	'purchaseOrders.update': holdedSchemaEntry('purchaseOrders.update'),
	'purchaseReceipts.create': holdedSchemaEntry('purchaseReceipts.create'),
	'purchaseReceipts.delete': holdedSchemaEntry('purchaseReceipts.delete'),
	'purchaseReceipts.get': holdedSchemaEntry('purchaseReceipts.get'),
	'purchaseReceipts.list': holdedSchemaEntry('purchaseReceipts.list'),
	'purchaseReceipts.update': holdedSchemaEntry('purchaseReceipts.update'),
	'purchaseShipments.approve': holdedSchemaEntry('purchaseShipments.approve'),
	'purchaseShipments.create': holdedSchemaEntry('purchaseShipments.create'),
	'purchaseShipments.delete': holdedSchemaEntry('purchaseShipments.delete'),
	'purchaseShipments.get': holdedSchemaEntry('purchaseShipments.get'),
	'purchaseShipments.list': holdedSchemaEntry('purchaseShipments.list'),
	'purchaseShipments.update': holdedSchemaEntry('purchaseShipments.update'),
	'purchases.approve': holdedSchemaEntry('purchases.approve'),
	'purchases.attachPurchaseFile': holdedSchemaEntry(
		'purchases.attachPurchaseFile',
	),
	'purchases.create': holdedSchemaEntry('purchases.create'),
	'purchases.createPurchasePayment': holdedSchemaEntry(
		'purchases.createPurchasePayment',
	),
	'purchases.createPurchaseRefund': holdedSchemaEntry(
		'purchases.createPurchaseRefund',
	),
	'purchases.delete': holdedSchemaEntry('purchases.delete'),
	'purchases.get': holdedSchemaEntry('purchases.get'),
	'purchases.getPurchaseAttachment': holdedSchemaEntry(
		'purchases.getPurchaseAttachment',
	),
	'purchases.getPurchaseRefund': holdedSchemaEntry(
		'purchases.getPurchaseRefund',
	),
	'purchases.list': holdedSchemaEntry('purchases.list'),
	'purchases.listPurchaseAttachments': holdedSchemaEntry(
		'purchases.listPurchaseAttachments',
	),
	'purchases.listPurchaseRefunds': holdedSchemaEntry(
		'purchases.listPurchaseRefunds',
	),
	'purchases.setPurchasePipeline': holdedSchemaEntry(
		'purchases.setPurchasePipeline',
	),
	'purchases.update': holdedSchemaEntry('purchases.update'),
	'receiptNotes.approve': holdedSchemaEntry('receiptNotes.approve'),
	'receiptNotes.attachReceiptNoteFile': holdedSchemaEntry(
		'receiptNotes.attachReceiptNoteFile',
	),
	'receiptNotes.create': holdedSchemaEntry('receiptNotes.create'),
	'receiptNotes.createReceiptNotePayment': holdedSchemaEntry(
		'receiptNotes.createReceiptNotePayment',
	),
	'receiptNotes.delete': holdedSchemaEntry('receiptNotes.delete'),
	'receiptNotes.get': holdedSchemaEntry('receiptNotes.get'),
	'receiptNotes.getReceiptNoteAttachment': holdedSchemaEntry(
		'receiptNotes.getReceiptNoteAttachment',
	),
	'receiptNotes.getReceiptNotePdf': holdedSchemaEntry(
		'receiptNotes.getReceiptNotePdf',
	),
	'receiptNotes.list': holdedSchemaEntry('receiptNotes.list'),
	'receiptNotes.listReceiptNoteAttachments': holdedSchemaEntry(
		'receiptNotes.listReceiptNoteAttachments',
	),
	'receiptNotes.send': holdedSchemaEntry('receiptNotes.send'),
	'receiptNotes.setReceiptNotePipeline': holdedSchemaEntry(
		'receiptNotes.setReceiptNotePipeline',
	),
	'receiptNotes.update': holdedSchemaEntry('receiptNotes.update'),
	'recurringInvoices.createInvoiceRecurring': holdedSchemaEntry(
		'recurringInvoices.createInvoiceRecurring',
	),
	'recurringInvoices.deleteInvoiceRecurring': holdedSchemaEntry(
		'recurringInvoices.deleteInvoiceRecurring',
	),
	'recurringInvoices.getInvoiceRecurring': holdedSchemaEntry(
		'recurringInvoices.getInvoiceRecurring',
	),
	'recurringInvoices.getRecurringSchedule': holdedSchemaEntry(
		'recurringInvoices.getRecurringSchedule',
	),
	'recurringInvoices.listInvoiceRecurrings': holdedSchemaEntry(
		'recurringInvoices.listInvoiceRecurrings',
	),
	'recurringInvoices.skipRecurringOccurrence': holdedSchemaEntry(
		'recurringInvoices.skipRecurringOccurrence',
	),
	'recurringInvoices.updateInvoiceRecurring': holdedSchemaEntry(
		'recurringInvoices.updateInvoiceRecurring',
	),
	'remittances.get': holdedSchemaEntry('remittances.get'),
	'remittances.list': holdedSchemaEntry('remittances.list'),
	'salaryRecords.create': holdedSchemaEntry('salaryRecords.create'),
	'salaryRecords.delete': holdedSchemaEntry('salaryRecords.delete'),
	'salaryRecords.get': holdedSchemaEntry('salaryRecords.get'),
	'salaryRecords.getSalaryRecordFormData': holdedSchemaEntry(
		'salaryRecords.getSalaryRecordFormData',
	),
	'salaryRecords.getSalaryRecordPdf': holdedSchemaEntry(
		'salaryRecords.getSalaryRecordPdf',
	),
	'salaryRecords.list': holdedSchemaEntry('salaryRecords.list'),
	'salaryRecords.update': holdedSchemaEntry('salaryRecords.update'),
	'salesChannels.create': holdedSchemaEntry('salesChannels.create'),
	'salesChannels.delete': holdedSchemaEntry('salesChannels.delete'),
	'salesChannels.get': holdedSchemaEntry('salesChannels.get'),
	'salesChannels.list': holdedSchemaEntry('salesChannels.list'),
	'salesChannels.update': holdedSchemaEntry('salesChannels.update'),
	'salesOrders.accept': holdedSchemaEntry('salesOrders.accept'),
	'salesOrders.approve': holdedSchemaEntry('salesOrders.approve'),
	'salesOrders.attachSalesOrderFile': holdedSchemaEntry(
		'salesOrders.attachSalesOrderFile',
	),
	'salesOrders.cancel': holdedSchemaEntry('salesOrders.cancel'),
	'salesOrders.create': holdedSchemaEntry('salesOrders.create'),
	'salesOrders.delete': holdedSchemaEntry('salesOrders.delete'),
	'salesOrders.get': holdedSchemaEntry('salesOrders.get'),
	'salesOrders.getSalesOrderAttachment': holdedSchemaEntry(
		'salesOrders.getSalesOrderAttachment',
	),
	'salesOrders.getSalesOrderPdf': holdedSchemaEntry(
		'salesOrders.getSalesOrderPdf',
	),
	'salesOrders.getSalesOrderShippedItems': holdedSchemaEntry(
		'salesOrders.getSalesOrderShippedItems',
	),
	'salesOrders.list': holdedSchemaEntry('salesOrders.list'),
	'salesOrders.listSalesOrderAttachments': holdedSchemaEntry(
		'salesOrders.listSalesOrderAttachments',
	),
	'salesOrders.send': holdedSchemaEntry('salesOrders.send'),
	'salesOrders.setSalesOrderPipeline': holdedSchemaEntry(
		'salesOrders.setSalesOrderPipeline',
	),
	'salesOrders.ship': holdedSchemaEntry('salesOrders.ship'),
	'salesOrders.shipSalesOrderByLines': holdedSchemaEntry(
		'salesOrders.shipSalesOrderByLines',
	),
	'salesOrders.update': holdedSchemaEntry('salesOrders.update'),
	'salesOrders.updateSalesOrderTracking': holdedSchemaEntry(
		'salesOrders.updateSalesOrderTracking',
	),
	'salesReceipts.approve': holdedSchemaEntry('salesReceipts.approve'),
	'salesReceipts.attachSalesReceiptFile': holdedSchemaEntry(
		'salesReceipts.attachSalesReceiptFile',
	),
	'salesReceipts.create': holdedSchemaEntry('salesReceipts.create'),
	'salesReceipts.createSalesReceiptPayment': holdedSchemaEntry(
		'salesReceipts.createSalesReceiptPayment',
	),
	'salesReceipts.delete': holdedSchemaEntry('salesReceipts.delete'),
	'salesReceipts.get': holdedSchemaEntry('salesReceipts.get'),
	'salesReceipts.getSalesReceiptAttachment': holdedSchemaEntry(
		'salesReceipts.getSalesReceiptAttachment',
	),
	'salesReceipts.getSalesReceiptPdf': holdedSchemaEntry(
		'salesReceipts.getSalesReceiptPdf',
	),
	'salesReceipts.list': holdedSchemaEntry('salesReceipts.list'),
	'salesReceipts.listSalesReceiptAttachments': holdedSchemaEntry(
		'salesReceipts.listSalesReceiptAttachments',
	),
	'salesReceipts.send': holdedSchemaEntry('salesReceipts.send'),
	'salesReceipts.setSalesReceiptPipeline': holdedSchemaEntry(
		'salesReceipts.setSalesReceiptPipeline',
	),
	'salesReceipts.update': holdedSchemaEntry('salesReceipts.update'),
	'services.create': holdedSchemaEntry('services.create'),
	'services.delete': holdedSchemaEntry('services.delete'),
	'services.get': holdedSchemaEntry('services.get'),
	'services.list': holdedSchemaEntry('services.list'),
	'services.update': holdedSchemaEntry('services.update'),
	'shiftAssignments.batchDeleteAssignments': holdedSchemaEntry(
		'shiftAssignments.batchDeleteAssignments',
	),
	'shiftAssignments.createAssignment': holdedSchemaEntry(
		'shiftAssignments.createAssignment',
	),
	'shiftAssignments.deleteAssignment': holdedSchemaEntry(
		'shiftAssignments.deleteAssignment',
	),
	'shiftAssignments.getAssignment': holdedSchemaEntry(
		'shiftAssignments.getAssignment',
	),
	'shiftAssignments.listAssignments': holdedSchemaEntry(
		'shiftAssignments.listAssignments',
	),
	'shiftAssignments.updateAssignment': holdedSchemaEntry(
		'shiftAssignments.updateAssignment',
	),
	'shiftCalendars.create': holdedSchemaEntry('shiftCalendars.create'),
	'shiftCalendars.delete': holdedSchemaEntry('shiftCalendars.delete'),
	'shiftCalendars.get': holdedSchemaEntry('shiftCalendars.get'),
	'shiftCalendars.list': holdedSchemaEntry('shiftCalendars.list'),
	'shiftCalendars.publish': holdedSchemaEntry('shiftCalendars.publish'),
	'shiftCalendars.update': holdedSchemaEntry('shiftCalendars.update'),
	'shiftRecurrencies.deleteRecurrency': holdedSchemaEntry(
		'shiftRecurrencies.deleteRecurrency',
	),
	'shiftRecurrencies.getRecurrency': holdedSchemaEntry(
		'shiftRecurrencies.getRecurrency',
	),
	'shiftRecurrencies.updateRecurrency': holdedSchemaEntry(
		'shiftRecurrencies.updateRecurrency',
	),
	'shifts.create': holdedSchemaEntry('shifts.create'),
	'shifts.delete': holdedSchemaEntry('shifts.delete'),
	'shifts.get': holdedSchemaEntry('shifts.get'),
	'shifts.list': holdedSchemaEntry('shifts.list'),
	'shifts.update': holdedSchemaEntry('shifts.update'),
	'tags.create': holdedSchemaEntry('tags.create'),
	'tags.delete': holdedSchemaEntry('tags.delete'),
	'tags.list': holdedSchemaEntry('tags.list'),
	'tasks.create': holdedSchemaEntry('tasks.create'),
	'tasks.delete': holdedSchemaEntry('tasks.delete'),
	'tasks.get': holdedSchemaEntry('tasks.get'),
	'tasks.list': holdedSchemaEntry('tasks.list'),
	'tasks.update': holdedSchemaEntry('tasks.update'),
	'taxes.getTaxPerCountrySortedKeys': holdedSchemaEntry(
		'taxes.getTaxPerCountrySortedKeys',
	),
	'taxes.listTaxes': holdedSchemaEntry('taxes.listTaxes'),
	'timeOff.approve': holdedSchemaEntry('timeOff.approve'),
	'timeOff.create': holdedSchemaEntry('timeOff.create'),
	'timeOff.get': holdedSchemaEntry('timeOff.get'),
	'timeOff.listAllTimeOffs': holdedSchemaEntry('timeOff.listAllTimeOffs'),
	'timeOff.listEmployeeTimeOffs': holdedSchemaEntry(
		'timeOff.listEmployeeTimeOffs',
	),
	'timeOff.reject': holdedSchemaEntry('timeOff.reject'),
	'timeOff.update': holdedSchemaEntry('timeOff.update'),
	'warehouses.create': holdedSchemaEntry('warehouses.create'),
	'warehouses.delete': holdedSchemaEntry('warehouses.delete'),
	'warehouses.get': holdedSchemaEntry('warehouses.get'),
	'warehouses.getWarehouseStock': holdedSchemaEntry(
		'warehouses.getWarehouseStock',
	),
	'warehouses.list': holdedSchemaEntry('warehouses.list'),
	'warehouses.update': holdedSchemaEntry('warehouses.update'),
	'waybills.approve': holdedSchemaEntry('waybills.approve'),
	'waybills.attachWaybillFile': holdedSchemaEntry('waybills.attachWaybillFile'),
	'waybills.create': holdedSchemaEntry('waybills.create'),
	'waybills.delete': holdedSchemaEntry('waybills.delete'),
	'waybills.get': holdedSchemaEntry('waybills.get'),
	'waybills.getWaybillAttachment': holdedSchemaEntry(
		'waybills.getWaybillAttachment',
	),
	'waybills.getWaybillPdf': holdedSchemaEntry('waybills.getWaybillPdf'),
	'waybills.list': holdedSchemaEntry('waybills.list'),
	'waybills.listWaybillAttachments': holdedSchemaEntry(
		'waybills.listWaybillAttachments',
	),
	'waybills.send': holdedSchemaEntry('waybills.send'),
	'waybills.setWaybillPipeline': holdedSchemaEntry(
		'waybills.setWaybillPipeline',
	),
	'waybills.update': holdedSchemaEntry('waybills.update'),
	'waybills.updateWaybillTracking': holdedSchemaEntry(
		'waybills.updateWaybillTracking',
	),
	'webhooks.delete': holdedSchemaEntry('webhooks.delete'),
	'webhooks.disable': holdedSchemaEntry('webhooks.disable'),
	'webhooks.enable': holdedSchemaEntry('webhooks.enable'),
	'webhooks.get': holdedSchemaEntry('webhooks.get'),
	'webhooks.getWebhookEvents': holdedSchemaEntry('webhooks.getWebhookEvents'),
	'webhooks.list': holdedSchemaEntry('webhooks.list'),
	'webhooks.update': holdedSchemaEntry('webhooks.update'),
} satisfies RequiredPluginEndpointSchemas<typeof holdedEndpointsNested>;

export const holdedEndpointMeta = {
	'account.deleteAccountUser': {
		riskLevel: 'destructive',
		description:
			'Required permission: `system:users.write` Removes a team member from the account.',
	},
	'account.deleteAccountUserInvitation': {
		riskLevel: 'destructive',
		description:
			'Required permission: `system:users.write` Revokes a pending user invitation.',
	},
	'account.get': {
		riskLevel: 'read',
		description:
			'Required permission: `account:info.read` Returns basic information about the account associated with the Bearer token.',
	},
	'account.inviteAccountUser': {
		riskLevel: 'destructive',
		description:
			'Required permission: `system:users.write` Sends an invitation email to the specified address and creates a pending membership for the account.',
	},
	'account.listAccountUsers': {
		riskLevel: 'read',
		description:
			'Required permission: `system:users.read` Returns a list of active members and pending invitations for the account.',
	},
	'account.updateAccountUser': {
		riskLevel: 'destructive',
		description:
			'Required permission: `system:users.write` Updates the role of an account team member.',
	},
	'accounting.createAccountingAccount': {
		riskLevel: 'destructive',
		description:
			"Required permission: `accounting:chart-of-accounts.write` Creates a new accounting account in your chart of accounts. Accounting accounts categorize financial transactions for reporting and comply with your country's accounting plan. The response returns the new account `id`. Provide `number` to assign a specific account number. Provide `prefix` alone to auto-assign the next available number within that group. AI assistant note: `prefix` is the chart-of-accounts GROUP code (1–4 digits), NOT the full account number. To create an account with a specific number, use the `number` field and set `prefix` to the group it belongs to (the leading digits of the number, e.g. for number 70000013 use prefix 7000).",
	},
	'accounting.createLedgerEntry': {
		riskLevel: 'destructive',
		description:
			'Required permission: `accounting:daily-ledger.write` Creates a new ledger entry (journal entry) in your accounting books. Each entry records a debit and credit for double-entry bookkeeping. Ledger entries are the foundation of your accounting — every financial transaction ultimately maps to one or more entries. The response returns the new entry identifier.',
	},
	'accounting.deleteLedgerEntry': {
		riskLevel: 'destructive',
		description:
			'Required permission: `accounting:daily-ledger.write` Permanently deletes a ledger entry (asiento contable) — the journal entry with all its debit/credit lines. This action cannot be undone. Use when the user wants to remove or cancel an accounting entry (eliminar asiento, borrar asiento contable). Deletion is blocked if the entry is linked to a non-cancelled approved document, has reconciled (dotted) lines, falls in a locked accounting period, or is a closing/regularization entry of an already-closed fiscal year.',
	},
	'accounting.getLedgerEntry': {
		riskLevel: 'read',
		description:
			'Required permission: `accounting:daily-ledger.read` Retrieves a single ledger entry (asiento contable) by its ID, including every debit/credit line that makes up the entry.',
	},
	'accounting.listAccountingAccounts': {
		riskLevel: 'read',
		description:
			"Required permission: `accounting:chart-of-accounts.read` Returns the list of all accounting accounts in your chart of accounts. The response includes each account's number, name, and group. Use this endpoint to discover available accounts before creating ledger entries.",
	},
	'accounting.listLedgerEntries': {
		riskLevel: 'read',
		description:
			'Required permission: `accounting:daily-ledger.read` Returns a paginated list of ledger entries in your accounting books. Results are cursor-paginated: the response includes a `cursor` value and a `has_more` boolean. Default page size is 50, configurable up to 200 with `limit`.',
	},
	'bankingAccounts.archive': {
		riskLevel: 'destructive',
		description:
			'Required permission: `accounting:banks.write` Archives a banking account, hiding it from active views while preserving its transaction history. Archiving is reversible. A banking account must be archived before it can be permanently deleted.',
	},
	'bankingAccounts.create': {
		riskLevel: 'destructive',
		description:
			"Required permission: `accounting:banks.write` Creates a new banking account in your account. Banking accounts represent your bank accounts, credit cards, cash registers, or payment gateways — they track cash positions and transaction history. The response returns the new banking account `id`. You must specify a `type` (bank, card, gateway, or cash) and optionally provide bank details like IBAN and BIC. Accounts created through this endpoint are manually-managed: they have no bank connection and won't auto-sync movements. To onboard a bank-connected account, use the in-app Banking onboarding flow.",
	},
	'bankingAccounts.createBankMovement': {
		riskLevel: 'destructive',
		description:
			'Required permission: `accounting:banks.write` Creates one or multiple manual bank movements on a banking account. Pass a single JSON object to create one movement, or a JSON array (up to 100 items) to create movements in bulk. All items are validated upfront; if any fails validation, nothing is created. Movements are created with `origin: manual` and a `pending` reconciliation status, ready to be matched against documents via the `/match` endpoint. Holded Wallet accounts are not supported by this endpoint.',
	},
	'bankingAccounts.delete': {
		riskLevel: 'destructive',
		description:
			'Required permission: `accounting:banks.write` Permanently deletes a banking account. The account must be archived first via the `Archive a banking account` endpoint — attempting to delete a non-archived account returns 422. Deletion is irreversible: associated transactions are removed and cannot be recovered. If you want to hide the account while preserving its transaction history, archive it without deleting.',
	},
	'bankingAccounts.get': {
		riskLevel: 'read',
		description:
			'Required permission: `accounting:banks.read` Retrieves the full details of a single banking account by its unique identifier. The response includes the current balance, bank details (IBAN, BIC), synchronization status, and archived state.',
	},
	'bankingAccounts.list': {
		riskLevel: 'read',
		description:
			'Required permission: `accounting:banks.read` Returns a cursor-paginated list of banking accounts in your account. Use `archived=true` to retrieve only archived accounts, `archived=false` for only active accounts, or omit the parameter to return both. Use the `cursor` returned by `ApiListResponse` to fetch the next page; `limit` defaults to the standard list page size and is capped at the API-wide maximum.',
	},
	'bankingAccounts.listBankingAccountBankMovements': {
		riskLevel: 'read',
		description:
			'Required permission: `accounting:banks.read` Returns a cursor-paginated list of raw bank movements for a banking account, with the bank-reported amount, balance after the movement, value date and reconciliation status. Use this endpoint to build reconciliation flows, cash-flow analysis, balance alerts or banking dashboards. Unlike Payment records (available at `/api/v2/payments`), which link bank movements to invoices and documents, this endpoint exposes the raw entries that come from the bank statement. Results are ordered by value date descending (then by id descending to break ties). Returns an empty list for cash-type accounts (their movements live in the ledger, not the bank statement) — use `GET /api/v2/treasury/accounts/{id}/cash-movements` instead.',
	},
	'bankingAccounts.listBankingAccountCashMovements': {
		riskLevel: 'read',
		description:
			'Required permission: `accounting:banks.read` Returns a cursor-paginated list of ledger entries for a cash-type banking account. Use this endpoint to list cash register movements — entries created manually or automatically from payments linked to a cash account. This endpoint only works for accounts of type cash; for bank, card, or gateway accounts use `/api/v2/treasury/accounts/{id}/bank-movements` instead (which returns raw bank-statement entries from providers).',
	},
	'bankingAccounts.reconcileTransactionWithDocument': {
		riskLevel: 'destructive',
		description:
			'Required permission: `accounting:banks.write` Reconciles a bank movement. With a `documents` payload, links the movement to one or more existing Holded documents (invoices, sales receipts, purchases, credit notes, payments, remittances, and more). Pass a single document to close it in one step, or pass multiple documents to split the movement across several entries. Every document must already exist in Holded and belong to the same account. With an empty or missing body, marks the movement as reconciled without linking it to any document — useful to clear a movement from the pending-reconciliation list when no matching document exists in Holded. This operation is not idempotent: reconciling the same (movement, document) pair twice returns a 422 because the document is already paid or the remaining amount is zero.',
	},
	'bankingAccounts.reconcileTransactionWithEntry': {
		riskLevel: 'destructive',
		description:
			"Required permission: `accounting:banks.write` Reconciles a bank movement that has no document by booking an accounting entry for it: the banking account's accounting account against the accounting accounts given in `lines`. Use it for a movement that is not a purchase or a sale: a bank fee or interest, a tax or social security payment, a loan instalment split into principal and interest. To link the movement to a document that already exists, use the reconcile operation instead. Send only what the movement is booked against. The banking account's own line is added for you, on the side the movement's sign decides (money going out credits the bank and debits your lines; money coming in does the opposite), so the entry is always balanced. The amounts of `lines` add up to what the movement still has to reconcile, or to less, which leaves the rest pending. The entry takes the movement's date. This operation is not idempotent: once the movement is reconciled, by any means, a second call returns a 422.",
	},
	'bankingAccounts.sync': {
		riskLevel: 'destructive',
		description:
			'Required permission: `accounting:banks.write` Asks the bank provider to synchronize a connected banking account, like the Sync button of the app. The synchronization runs in the background: the response only confirms that it was accepted. Without a body the account is synchronized from where its last synchronization left off. To fetch a specific period instead, send `since` and, optionally, `until`. `until` needs `since`. The account must be connected to a bank and must not be waiting for the user to act on its connection. Manual and cash accounts, archived accounts and connections that need the user to reauthenticate are refused with a 422.',
	},
	'bankingAccounts.update': {
		riskLevel: 'destructive',
		description:
			'Required permission: `accounting:banks.write` Updates an existing banking account (manual or bank-connected). You can change the name, currency, accounting account, default flag, auto-sync flag and bank details (IBAN, BIC, creditor/issuer IDs). For bank-connected accounts (synced via Bridge / Account Bridge), changing `iban` or `bic` may disrupt incoming-movement matching — modify only when you understand the impact. The `currency` of a bank-connected account that already has movements cannot be changed (422). The `auto_sync` flag has no effect on manual accounts. Changing the currency does not convert existing transaction amounts — it only affects how new transactions are displayed.',
	},
	'bookings.create': {
		riskLevel: 'destructive',
		description:
			'Required permission: `crm:booking-services.write` Workflow: Always call `GET /api/v2/booking-locations/{locationId}/slots` first to retrieve available time slots. Use the exact `from` value of a slot as `date_time`. Collect any fields from the `form` array before calling this endpoint. Creates a new booking for a specific service at a location. Requires a valid location, service, date/time, timezone and language.',
	},
	'bookings.delete': {
		riskLevel: 'destructive',
		description:
			'Required permission: `crm:booking-services.write` Cancels an existing booking. This operation cannot be undone.',
	},
	'bookings.get': {
		riskLevel: 'read',
		description:
			'Required permission: `crm:booking-services.read` Returns a single booking identified by its unique ID.',
	},
	'bookings.getBookingLocationSlots': {
		riskLevel: 'read',
		description:
			'Required permission: `crm:booking-services.read` Returns available time slots for a specific service at a location on a given day. The response also includes the booking form fields (under `form`) that must be collected from the user before calling Create a booking.',
	},
	'bookings.list': {
		riskLevel: 'read',
		description:
			'Required permission: `crm:booking-services.read` Returns a paginated list of bookings for your account. Results are cursor-paginated: the response includes a `cursor` value and a `has_more` boolean. Default page size is 50, configurable up to 200 with `limit`. You can filter by date range and service. To query bookings for a single day pass the same date for both `start_date` and `end_date` (e.g. `start_date=2024-01-15&end_date=2024-01-15`). A date-only value for `end_date` automatically includes the full day up to 23:59:59. When `items` is an empty array and `has_more` is false, there are no bookings matching the given criteria — this is a definitive result, do not retry with different parameters.',
	},
	'bookings.listBookingLocations': {
		riskLevel: 'read',
		description:
			'Required permission: `crm:booking-services.read` Returns all booking locations for your account. Locations are not paginated — all are returned in a single response.',
	},
	'bookings.update': {
		riskLevel: 'destructive',
		description:
			'Required permission: `crm:booking-services.write` Updates the date/time and/or custom fields of an existing booking. At least one of `date_time` or `custom_fields` must be provided.',
	},
	'businessPlan.listBusinessPlanGoals': {
		riskLevel: 'read',
		description:
			"Required permission: `accounting:cashflow.read` Returns Business Plan goals for the authenticated account, one row per accounting account, broken down by month. Each month carries both the `goal` (the target the account set for itself) and the `actual` (what really happened, from the ledger) for the same period, so goal and reality can be compared without a second call. Use when the user wants to compare a client's Business Plan targets against what actually happened, e.g. to prepare a monthly review. Only `tree=profit_and_loss` is supported today; Cashflow goals are not available through this endpoint yet. `start_date` must not be after `end_date`, and the range between them must not exceed 36 months. Returns an empty list, not an error, when the account has no Business Plan configured or no goals exist in the requested range.",
	},
	'businessPlan.listBusinessPlanScenarios': {
		riskLevel: 'read',
		description:
			'Required permission: `accounting:cashflow.read` Returns the Business Plan scenarios configured for the authenticated account. A Business Plan can hold several scenarios, each with its own goals; use the returned `id` as `scenario_id` when calling the goals endpoint. Use when the user asks which business plan scenarios exist, or before requesting goals for a scenario other than the main one. Returns an empty list, not an error, when the account has no Business Plan configured yet.',
	},
	'contactGroups.create': {
		riskLevel: 'write',
		description:
			'Required permission: `contacts:contacts.write` Creates a new contact group. The response returns the new contact group `id`.',
	},
	'contactGroups.delete': {
		riskLevel: 'destructive',
		description:
			'Required permission: `contacts:contacts.write` Deletes an existing contact group.',
	},
	'contactGroups.get': {
		riskLevel: 'read',
		description:
			'Required permission: `contacts:contacts.read` Returns a single contact group by its ID.',
	},
	'contactGroups.listContactGroups': {
		riskLevel: 'read',
		description:
			'Required permission: `contacts:contacts.read` Returns a paginated list of contact groups. Results are cursor-paginated: the response includes a `cursor` value and a `has_more` boolean. Pass the `cursor` to the next request to fetch the following page.',
	},
	'contactGroups.update': {
		riskLevel: 'write',
		description:
			'Required permission: `contacts:contacts.write` Updates an existing contact group.',
	},
	'contacts.attachContactFile': {
		riskLevel: 'write',
		description:
			'Required permission: `contacts:contacts.write` Attaches a file to a contact. Send the file as `multipart/form-data`. The file name is sanitised (special characters and spaces are removed). If a file with the same sanitised name already exists, the file content is overwritten but no duplicate entry is created in the attachments list.',
	},
	'contacts.bulkArchiveContacts': {
		riskLevel: 'destructive',
		description:
			'Required permission: `contacts:contacts.write` Archives multiple contacts in a single request. Archived contacts are hidden from default listings but can be retrieved with the `archived` filter. Contacts that do not exist or are already archived are silently skipped, and so are those a user with limited access to contacts cannot see. If any contact ID belongs to a different account the request fails with 400.',
	},
	'contacts.bulkDeleteContacts': {
		riskLevel: 'destructive',
		description:
			'Required permission: `contacts:contacts.write` Permanently deletes multiple contacts in a single request. This action cannot be undone. Contacts that do not exist are silently skipped, and so are those a user with limited access to contacts cannot see. If any contact ID belongs to a different account the request fails with 400. Existing documents linked to deleted contacts retain the contact name for display, but the live association is removed.',
	},
	'contacts.create': {
		riskLevel: 'write',
		description:
			'Required permission: `contacts:contacts.write` Creates a new contact in your account. Contacts represent the people and companies you do business with — customers, suppliers, leads, debtors, or creditors. At minimum you must provide a `name`. The `type` field controls how the contact appears in your accounting (e.g. client, supplier). If omitted, the contact is created without a type and can be classified later. The response returns the new contact `id`. Use it to create invoices, purchases, or any other document linked to this contact.',
	},
	'contacts.createContactShippingAddress': {
		riskLevel: 'write',
		description:
			'Required permission: `contacts:contacts.write` Adds a shipping address to an existing contact. The address gets a new `shipping_id`, returned in the response. The rest of the contact and its other addresses are left untouched.',
	},
	'contacts.delete': {
		riskLevel: 'destructive',
		description:
			'Required permission: `contacts:contacts.write` Permanently deletes a contact from your account. This action cannot be undone. Existing documents (invoices, estimates, etc.) linked to this contact will retain the contact name for display purposes, but the live association is removed. You will not be able to filter documents by this contact after deletion. A user with limited access to contacts can only delete the contacts they can see; any other contact is reported as not found.',
	},
	'contacts.deleteContactShippingAddress': {
		riskLevel: 'destructive',
		description:
			'Required permission: `contacts:contacts.write` Removes one shipping address of a contact. The rest of the contact and its other addresses are left untouched. If it was the default address, the contact is left without a default one. Deleting an address that no longer exists is not an error: the response is the same.',
	},
	'contacts.get': {
		riskLevel: 'read',
		description:
			'Required permission: `contacts:contacts.read` Retrieves the full details of a single contact by its unique identifier. The response includes all contact data: billing address, shipping addresses, contact persons, custom fields, default invoicing settings, social networks, and accounting records. Use this endpoint when you need the complete contact profile — for list views, prefer the List contacts endpoint which returns the same fields but paginated.',
	},
	'contacts.getContactAttachment': {
		riskLevel: 'read',
		description:
			'Required permission: `contacts:contacts.read` Downloads a single attachment from a contact. The response body contains the raw file bytes. Use the `Content-Disposition` header to obtain the original file name.',
	},
	'contacts.getContactPortalLink': {
		riskLevel: 'read',
		description:
			'Required permission: `contacts:contacts.read` Generates a portal access link for a specific contact. The link allows the contact to access their client portal where they can view documents. The link expires after 2 days.',
	},
	'contacts.listContactAttachments': {
		riskLevel: 'read',
		description:
			'Required permission: `contacts:contacts.read` Returns the list of file names attached to a contact. Each item is a plain file name string (e.g. `invoice.pdf`). Use the file name to download individual files via the Get attachment endpoint.',
	},
	'contacts.listContactShippingAddresses': {
		riskLevel: 'read',
		description:
			'Required permission: `contacts:contacts.read` Returns the shipping addresses of a contact. Each one carries the `shipping_id` that identifies it.',
	},
	'contacts.listContacts': {
		riskLevel: 'read',
		description:
			'Required permission: `contacts:contacts.read` Returns a paginated list of contacts in your account. You can filter by `phone`, `mobile`, `email`, `code`, or `custom_id` to find specific contacts, and by `type` to list one kind of contact (`type=client` for clients, clientes). All filters use exact matching. Results are in creation order, oldest first unless `sort=-created_at` asks for the newest first, and cursor-paginated: the response includes a `cursor` value and a `has_more` boolean. Pass the `cursor` to the next request to fetch the following page. The default page size is 50 contacts. You can increase it up to 200 using the `limit` parameter.',
	},
	'contacts.patch': {
		riskLevel: 'write',
		description:
			'Required permission: `contacts:contacts.write` Updates only the fields sent in the request body: any field you omit keeps its current value. Inside `bill_address`, `defaults` and `social_networks`, only the keys you send change. To add or remove tags, send only those tags in `add_tags` or `remove_tags`: the other tags stay. `tags`, `custom_fields` and `contact_persons` are lists: the list you send replaces the stored one, so to add an item to `custom_fields` or `contact_persons` first fetch the contact with GET and send the whole list. To empty a field, send an empty string; `null` also works. To remove one social network, send it as an empty string. `name`, `is_person` and `defaults` cannot be emptied, and `tax_operation` and `defaults.accumulate_in_form_347` keep their value when sent as `null`. A request that changes no field returns 400. A user with limited access to contacts can only update the contacts they can see; any other contact is refused with 403.',
	},
	'contacts.searchContacts': {
		riskLevel: 'read',
		description:
			'Required permission: `contacts:contacts.read` Search for contacts by name. Matches against the `name` field using prefix matching (autocomplete-style): `?name=Joh` matches `John Due`, `John Smith`, etc. Token-aware, case- and diacritic-insensitive. The response includes a `cursor` value and a `has_more` boolean. Pass the `cursor` to the next request to fetch the following page. The default page size is 50 contacts. You can increase it up to 200 using the `limit` parameter.',
	},
	'contacts.update': {
		riskLevel: 'write',
		description:
			'Required permission: `contacts:contacts.write` Replaces all mutable fields of an existing contact. This is a full replacement — any field you omit from the request body will be reset to its default value. To avoid accidentally clearing data, first fetch the contact with GET, modify the fields you need, and send back the full object. Partial updates are not supported on this endpoint. A user with limited access to contacts can only update the contacts they can see; any other contact is refused with 403.',
	},
	'contacts.updateContactShippingAddress': {
		riskLevel: 'write',
		description:
			'Required permission: `contacts:contacts.write` Replaces the data of one shipping address of a contact; the fields you omit are cleared. The address keeps its `shipping_id` and its position, and the rest of the contact and its other addresses are left untouched. `name` is required.',
	},
	'creditNotes.approve': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:invoices.write` Approves a single credit note by setting its approval date. To approve multiple credit notes, use the bulk endpoint (bulk_approve_credit_notes) rather than calling this once per document.',
	},
	'creditNotes.attachCreditNoteFile': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:invoices.write` Attaches a file to a credit note. Send the file as `multipart/form-data`. Maximum file size is 10 MB.',
	},
	'creditNotes.create': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:invoices.write` Creates a new credit note for a contact. Credit notes reduce the balance owed by a customer — typically issued to correct an error, apply a discount, or cancel a previously issued invoice. You must provide a `contact_id` referring to an existing contact. Include line items in the `items` array. The response returns the new credit note `id`.',
	},
	'creditNotes.createCreditNotePayment': {
		riskLevel: 'destructive',
		description:
			"Required permission: `sales:invoices.write` Records a payment against the credit note. The payment amount is deducted from the pending balance. You can record partial payments by specifying an amount less than the total outstanding. The response carries the credit note's status once the payment is applied: `completed` when nothing is left pending, `partial` while part is.",
	},
	'creditNotes.delete': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:invoices.write` Permanently deletes a credit note. This action cannot be undone. The document number will not be reused by the numbering series.',
	},
	'creditNotes.get': {
		riskLevel: 'read',
		description:
			'Required permission: `sales:invoices.read` Retrieves the full details of a single credit note by its unique identifier. The response includes line items, payment status and breakdown, custom fields, and the source document if the credit note was created from an invoice.',
	},
	'creditNotes.getCreditNoteAttachment': {
		riskLevel: 'read',
		description:
			'Required permission: `sales:invoices.read` Downloads a specific attachment from a credit note. The response contains the raw binary content of the file.',
	},
	'creditNotes.getCreditNotePdf': {
		riskLevel: 'read',
		description:
			'Required permission: `sales:invoices.read` Downloads the credit note as a PDF file. The response Content-Type is `application/pdf`. The PDF is generated using the template configured in your account settings.',
	},
	'creditNotes.list': {
		riskLevel: 'read',
		description:
			'Required permission: `sales:invoices.read` Returns a paginated list of credit notes in your account. Results are cursor-paginated: the response includes a `cursor` value and a `has_more` boolean. Pass the `cursor` to the next request to fetch the following page.',
	},
	'creditNotes.listCreditNoteAttachments': {
		riskLevel: 'read',
		description:
			'Required permission: `sales:invoices.read` Returns the list of files attached to a credit note. Each attachment includes its identifier, file name, and size.',
	},
	'creditNotes.send': {
		riskLevel: 'destructive',
		description:
			"Required permission: `sales:invoices.write` Sends the credit note by email to the contact, with an optional custom subject and message; without them, the template configured in your account settings is used. Leave `emails` out to send it to the addresses on the document's contact, as the app's send dialog fills them in; if the contact has none, the request is refused.",
	},
	'creditNotes.setCreditNotePipeline': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:invoices.write` Moves the credit note to a specific pipeline stage. You must provide the `pipeline_id` of the target stage.',
	},
	'creditNotes.update': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:invoices.write` Replaces all mutable fields of an existing credit note. This is a full replacement — any field you omit will be reset to its default value. To avoid accidentally clearing data, first fetch the credit note with GET, modify the fields you need, and send back the full object.',
	},
	'crmFunnels.create': {
		riskLevel: 'write',
		description:
			'Required permission: `crm:funnels.write` Creates a new funnel. The response returns the new funnel `id`.',
	},
	'crmFunnels.delete': {
		riskLevel: 'destructive',
		description:
			'Required permission: `crm:funnels.write` Deletes an existing funnel.',
	},
	'crmFunnels.get': {
		riskLevel: 'read',
		description:
			'Required permission: `crm:funnels.read` Returns a single funnel by its ID.',
	},
	'crmFunnels.list': {
		riskLevel: 'read',
		description:
			'Required permission: `crm:funnels.read` Returns a paginated list of funnels. Results are paginated with `limit` and `cursor` parameters. Default page size is 50, configurable up to 200.',
	},
	'crmFunnels.update': {
		riskLevel: 'write',
		description:
			'Required permission: `crm:funnels.write` Updates an existing funnel.',
	},
	'deals.createCrm': {
		riskLevel: 'write',
		description:
			"Required permission: `crm:deals.write` Creates a CRM deal (oportunidad) in a stage of a funnel. The deal starts open, at the end of its stage, and the caller is recorded as its creator. The response returns the new deal `id`. Read the funnel (see 'Get a CRM funnel') to find its stage ids. A funnel the caller cannot write, or an archived one, is refused.",
	},
	'deals.createCrmDealActivity': {
		riskLevel: 'write',
		description:
			'Required permission: `crm:deals.write` Adds an activity (a call, a meeting, a task...) to a CRM deal (oportunidad). It starts pending and shows in the Activities tab of the deal and in the calendar. The response returns the new activity `id`. A deal of an archived funnel cannot get activities.',
	},
	'deals.createCrmDealNote': {
		riskLevel: 'write',
		description:
			'Required permission: `crm:deals.write` Adds a note to a CRM deal (oportunidad). The caller is recorded as its author, and it shows in the Notes tab of the deal. The response returns the new note `id`. A deal of an archived funnel cannot get notes.',
	},
	'deals.deleteCrm': {
		riskLevel: 'destructive',
		description:
			'Required permission: `crm:deals.write` Deletes a CRM deal (oportunidad). This action cannot be undone. A deal of an archived funnel cannot be deleted.',
	},
	'deals.deleteCrmDealActivity': {
		riskLevel: 'destructive',
		description:
			'Required permission: `crm:deals.write` Deletes an activity of a CRM deal (oportunidad). This action cannot be undone. An activity that no longer exists or belongs to another deal answers 404, and one of a deal of an archived funnel cannot be deleted.',
	},
	'deals.deleteCrmDealNote': {
		riskLevel: 'destructive',
		description:
			'Required permission: `crm:deals.write` Deletes a note of a CRM deal (oportunidad). This action cannot be undone. Only its author, or an owner or admin of the account, can delete a note; an API key, or any other token, acts as the account owner and can delete any note. A note that no longer exists or belongs to another deal answers 404, and a note of a deal of an archived funnel cannot be deleted.',
	},
	'deals.getCrm': {
		riskLevel: 'read',
		description:
			'Required permission: `crm:deals.read` Returns a single CRM deal (oportunidad) with its funnel, stage, status, amount, owner, contacts and dates. Use it to read the current state of a deal before changing it. A deal whose funnel the caller cannot see answers 403.',
	},
	'deals.getCrmDealActivity': {
		riskLevel: 'read',
		description:
			'Required permission: `crm:deals.read` Returns one activity of a CRM deal (oportunidad). An activity that does not belong to the deal answers 404.',
	},
	'deals.listCrmDealActivities': {
		riskLevel: 'read',
		description:
			'Required permission: `crm:deals.read` Returns the activities of a CRM deal (oportunidad), done or pending, latest start first, with their owner and their contact. These are the activities shown in the Activities tab of the deal. Results are paginated with `limit` and `cursor`. Default page size is 50, up to 200.',
	},
	'deals.listCrmDealNotes': {
		riskLevel: 'read',
		description:
			'Required permission: `crm:deals.read` Returns the notes of a CRM deal (oportunidad), newest first, with their author and their dates. These are the notes shown in the Notes tab of the deal. Results are paginated with `limit` and `cursor`. Default page size is 50, up to 200.',
	},
	'deals.listCrmDeals': {
		riskLevel: 'read',
		description:
			'Required permission: `crm:deals.read` Returns the deals (oportunidades) of the CRM, newest first, narrowed by funnel, stage, contact, status, owner or a text. Use it to read the pipeline of a funnel, or to find the deals of a contact and the funnel they are in: `contact_id` matches the person or the company of the deal, and each deal carries its `funnel_id`. Without `funnel_id` the deals of every active funnel the caller reaches are listed; with it, only those of that funnel, which may be archived, and a funnel the caller cannot see answers 403. Without `status` the open, won and lost deals are all returned. Results are paginated with `limit` and `cursor`. Default page size is 50, up to 100.',
	},
	'deals.loseCrm': {
		riskLevel: 'write',
		description:
			"Required permission: `crm:deals.write` Closes a CRM deal (oportunidad) as lost, with an optional reason. Its closing date is set to now when the deal was open. Use it when the sale will not happen. `lost_reason_id` must be one of the `lost_reasons` of the funnel of the deal (see 'Get a CRM funnel'), otherwise the answer is 400. Marking as lost a deal that is already lost replaces its reason and note with the ones sent, or clears them when none are sent. A deal of an archived funnel cannot be closed.",
	},
	'deals.moveCrmDealToStage': {
		riskLevel: 'write',
		description:
			"Required permission: `crm:deals.write` Moves a CRM deal (oportunidad) to another stage of its funnel, at the end of that stage. Moving it does not change its status. Use it to advance or step back a deal in the pipeline; the stage must belong to the funnel the deal is in (see 'Get a CRM funnel'). A deal of an archived funnel cannot be moved.",
	},
	'deals.reopenCrm': {
		riskLevel: 'write',
		description:
			'Required permission: `crm:deals.write` Reopens a CRM deal (oportunidad) that was closed as won or lost: it becomes open again and its closing date, lost reason and lost note are cleared. A deal of an archived funnel cannot be reopened.',
	},
	'deals.setCrmDealActivityStatus': {
		riskLevel: 'write',
		description:
			'Required permission: `crm:deals.write` Marks an activity of a CRM deal (oportunidad) as done or as pending again. An activity that does not belong to the deal answers 404, and one of a deal of an archived funnel cannot be changed.',
	},
	'deals.updateCrm': {
		riskLevel: 'write',
		description:
			"Required permission: `crm:deals.write` Updates a CRM deal (oportunidad). Only the fields included in the request body change; omitted fields keep their value. It does not move the deal between stages or change its status: use 'Move a CRM deal to a stage' and the won, lost and reopen operations for that. A deal of an archived funnel cannot be changed.",
	},
	'deals.updateCrmDealActivity': {
		riskLevel: 'write',
		description:
			"Required permission: `crm:deals.write` Replaces an activity of a CRM deal (oportunidad) with the fields of the request: a field left out is emptied, so send every field the activity keeps, except `owner_id`: left out or null, it keeps the current owner. Its status does not change; use 'Set the status of an activity of a CRM deal' for that. The activity stays in the deal, and the owner of an activity of a calendar does not change. An activity that does not belong to the deal answers 404, and one of a deal of an archived funnel cannot be changed.",
	},
	'deals.updateCrmDealNote': {
		riskLevel: 'write',
		description:
			'Required permission: `crm:deals.write` Replaces the text of a note of a CRM deal (oportunidad). Only its author, or an owner or admin of the account, can edit a note; an API key, or any other token, acts as the account owner and can edit any note. A note of a deal of an archived funnel cannot be edited.',
	},
	'deals.winCrm': {
		riskLevel: 'write',
		description:
			'Required permission: `crm:deals.write` Closes a CRM deal (oportunidad) as won. It stays in its stage, and its closing date is set to now when the deal was open. Use it when the sale was made. Marking as won a deal that is already won changes nothing, and a lost deal can be marked as won directly. A deal of an archived funnel cannot be closed.',
	},
	'developers.getUsage': {
		riskLevel: 'read',
		description:
			'Required permission: `developers:usage.read` Returns the current month API usage for the API.',
	},
	'developers.getUsageByType': {
		riskLevel: 'read',
		description:
			'Required permission: `developers:usage.read` Returns the current month API usage for the given type.',
	},
	'documents.convert': {
		riskLevel: 'destructive',
		description:
			"Required permission: `sales:invoices.write` Converts an existing document into a new document of a different type. For example, convert an estimate into an invoice or a sales order into a waybill. The source document remains unchanged; a new document of the target type is created and linked to the source. Not all conversion pairs are supported — the available conversions depend on the document types configured in your account. This is the only way to create a document that preserves the parent-child relationship with the source. For partial conversions (e.g. invoicing only a portion of a proforma), use this endpoint to create the linked document and then update the resulting document's line quantities or prices accordingly.",
	},
	'employeeShifts.getNext': {
		riskLevel: 'read',
		description:
			"Required permission: `team:shifts.read` Returns the employee's next published shift from today onwards, regardless of how far in the future it falls. Draft calendars are never included. Returns `next_shift: null` when there is no future published shift — this is a valid result, not an error.",
	},
	'employeeShifts.list': {
		riskLevel: 'read',
		description:
			"Required permission: `team:shifts.read` Returns the published shift assignments of the given employee within a date range, grouped by day. Draft calendars are never included. A soft-deleted assignment that has already been republished is still returned, marked with `deleted: true`. Time-off entries are limited to the employee-visible audience, regardless of the caller's own permissions. The range between `start_date` and `end_date` spans at most 92 days (both inclusive): a wider range returns 400. This endpoint is not paginated — `cursor` is always null and `has_more` always false.",
	},
	'employeeTimeTracking.clockIn': {
		riskLevel: 'write',
		description:
			'Required permission: `team:time-tracking.write` Starts a new time tracking session for the employee. Fails if a session is already running.',
	},
	'employeeTimeTracking.clockOut': {
		riskLevel: 'write',
		description:
			'Required permission: `team:time-tracking.write` Stops the current running time tracking session for the employee.',
	},
	'employeeTimeTracking.createEmployeeTime': {
		riskLevel: 'write',
		description:
			'Required permission: `team:time-tracking.write` Creates a completed time tracking entry with start and end times. The response returns the new time entry `id`. ## Error handling When this tool returns a 422 error, the error message contains the reason. Surface it verbatim to the user and stop — do NOT offer to retry with different parameters. Common errors: - "start_at cannot be a future date": future time entries are not allowed — inform the user and stop. - "overlaps with an existing time entry": there is already an entry for that period — inform the user and stop.',
	},
	'employeeTimeTracking.deleteEmployeeTime': {
		riskLevel: 'destructive',
		description:
			'Required permission: `team:time-tracking.write` Deletes an existing employee time tracking entry.',
	},
	'employeeTimeTracking.getEmployeeTime': {
		riskLevel: 'read',
		description:
			'Required permission: `team:time-tracking.read` Returns a single employee time tracking entry by its ID.',
	},
	'employeeTimeTracking.listAllEmployeeTimes': {
		riskLevel: 'read',
		description:
			'Required permission: `team:time-tracking.read` Returns a paginated list of all employee time tracking entries for the account. Results are cursor-paginated: the response includes a `cursor` value and a `has_more` boolean. Pass the `cursor` to the next request to fetch the following page. Default page size is 50, configurable up to 200.',
	},
	'employeeTimeTracking.listEmployeeTimes': {
		riskLevel: 'read',
		description:
			'Required permission: `team:time-tracking.read` Returns a paginated list of time tracking entries for a specific employee. Results are cursor-paginated: the response includes a `cursor` value and a `has_more` boolean. Pass the `cursor` to the next request to fetch the following page.',
	},
	'employeeTimeTracking.pause': {
		riskLevel: 'write',
		description:
			'Required permission: `team:time-tracking.write` Pauses the current running time tracking session for the employee.',
	},
	'employeeTimeTracking.unpause': {
		riskLevel: 'write',
		description:
			'Required permission: `team:time-tracking.write` Resumes a paused time tracking session for the employee.',
	},
	'employeeTimeTracking.updateEmployeeTime': {
		riskLevel: 'write',
		description:
			'Required permission: `team:time-tracking.write` Updates the start and end times of an existing time tracking entry.',
	},
	'employees.create': {
		riskLevel: 'destructive',
		description:
			'Required permission: `team:employees.write` Creates a new employee. The response returns the new employee `id`.',
	},
	'employees.delete': {
		riskLevel: 'destructive',
		description:
			'Required permission: `team:employees.write` Deletes an existing employee.',
	},
	'employees.get': {
		riskLevel: 'read',
		description:
			'Required permission: `team:employees.read` Returns a single employee by its ID.',
	},
	'employees.getEmployeeContract': {
		riskLevel: 'read',
		description:
			"Required permission: `team:employees.read` Returns all fields of the employee's active contract. Use this as the first step before updating a contract field: fetch the current data here, then send ALL fields back to the PUT endpoint modifying only what you want to change. Field names in this response match exactly the field names expected by the PUT endpoint.",
	},
	'employees.list': {
		riskLevel: 'read',
		description:
			'Required permission: `team:employees.read` Returns a paginated list of employees. Results are paginated with `limit` and `cursor` parameters. Default page size is 50, configurable up to 200. When resolving an employee the user named, match against BOTH first name and surname, accent- and case-insensitively, and gather ALL matches — never stop at the first result. If more than one employee matches, present the complete list of matches (name plus email or employee code) and let the user choose; never pick one on your own.',
	},
	'employees.update': {
		riskLevel: 'destructive',
		description:
			'Required permission: `team:employees.write` Updates basic personal data of an employee (name, email, phone, nationality, workplace, etc.). Does NOT update job title, position (puesto/cargo), or any other contract data — use the "Update contract data" endpoint for those fields.',
	},
	'employees.updateEmployeeContract': {
		riskLevel: 'destructive',
		description:
			'Required permission: `team:employees.write` Updates the active contract of an employee. This is a full-replacement operation — ALL fields must be provided. Workflow: (1) Call GET /api/v2/employees/{employeeId}/contract to get current contract data. (2) Send ALL fields from that response back here, modifying only the ones you want to change. Use when the user asks to update "puesto", "cargo", "salario", "jornada", or any contract field. Does not modify salary history — use the salary-increase endpoints for that. 402: the account has no access to contracts (needs Human Resources or TeamPro, or an active trial). Do not retry.',
	},
	'estimates.accept': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:estimates.write` Marks the estimate as accepted. This changes the estimate status to accepted and records who accepted it. Once accepted, the estimate can be converted into an invoice, sales order, or other document. A signed-in user with limited access to estimates only reaches the estimates assigned to them or created by them; any other is reported as not found. API keys still need the scope of this endpoint.',
	},
	'estimates.approve': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:estimates.write` Approves the estimate by setting the approval date. A signed-in user with limited access to estimates only reaches the estimates assigned to them or created by them; any other is reported as not found. API keys still need the scope of this endpoint.',
	},
	'estimates.attachEstimateFile': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:estimates.write` Attaches a file to an estimate. Send the file as `multipart/form-data`. Maximum file size is 10 MB. Attached files are visible in the estimate detail view. A signed-in user with limited access to estimates only reaches the estimates assigned to them or created by them; any other is reported as not found. API keys still need the scope of this endpoint.',
	},
	'estimates.create': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:estimates.write` Creates a new estimate (quote) for a contact. Estimates are proposals you send to clients before confirming a sale. They can later be converted into invoices or sales orders. You must provide a `contact_id` referring to an existing contact. Include line items in the `items` array. The response returns the new estimate `id`. A signed-in user with limited access to estimates can create one, and it is assigned to them. API keys still need the scope of this endpoint.',
	},
	'estimates.delete': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:estimates.write` Permanently deletes an estimate. This action cannot be undone. The document number will not be reused by the numbering series. Deleting needs write access to estimates: a signed-in user with limited access cannot delete one, even their own, as in the app.',
	},
	'estimates.get': {
		riskLevel: 'read',
		description:
			'Required permission: `sales:estimates.read` Retrieves the full details of a single estimate by its unique identifier. The response includes line items, custom fields, pipeline stage, and the source document if the estimate was converted from another document. A signed-in user with limited access to estimates only reaches the estimates assigned to them or created by them; any other is reported as not found. API keys still need the scope of this endpoint.',
	},
	'estimates.getEstimateAttachment': {
		riskLevel: 'read',
		description:
			'Required permission: `sales:estimates.read` Downloads a specific attachment from an estimate. The response contains the raw binary content of the file. A signed-in user with limited access to estimates only reaches the estimates assigned to them or created by them; any other is reported as not found. API keys still need the scope of this endpoint.',
	},
	'estimates.getEstimatePdf': {
		riskLevel: 'read',
		description:
			'Required permission: `sales:estimates.read` Downloads the estimate as a PDF file. The response Content-Type is `application/pdf`. The PDF is generated using the template configured in your account settings and reflects the current state of the estimate. A signed-in user with limited access to estimates only reaches the estimates assigned to them or created by them; any other is reported as not found. API keys still need the scope of this endpoint.',
	},
	'estimates.list': {
		riskLevel: 'read',
		description:
			'Required permission: `sales:estimates.read` Returns a paginated list of estimates in your account. Results are cursor-paginated: the response includes a `cursor` value and a `has_more` boolean. Pass the `cursor` to the next request to fetch the following page. A signed-in user with limited access to estimates gets only the estimates assigned to them. API keys still need the scope of this endpoint.',
	},
	'estimates.listEstimateAttachments': {
		riskLevel: 'read',
		description:
			'Required permission: `sales:estimates.read` Returns the list of files attached to an estimate. Each attachment includes its identifier, file name, and size. A signed-in user with limited access to estimates only reaches the estimates assigned to them or created by them; any other is reported as not found. API keys still need the scope of this endpoint.',
	},
	'estimates.reject': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:estimates.write` Marks the estimate as rejected. This changes the estimate status to rejected and records who rejected it. Rejected estimates remain in your account for reference but are excluded from active pipeline views. A signed-in user with limited access to estimates only reaches the estimates assigned to them or created by them; any other is reported as not found. API keys still need the scope of this endpoint.',
	},
	'estimates.send': {
		riskLevel: 'destructive',
		description:
			"Required permission: `sales:estimates.write` Sends the estimate by email to the contact, with an optional custom subject and message; without them, the template configured in your account settings is used. Leave `emails` out to send it to the addresses on the document's contact, as the app's send dialog fills them in; if the contact has none, the request is refused. A signed-in user with limited access to estimates only reaches the estimates assigned to them or created by them; any other is reported as not found. API keys still need the scope of this endpoint.",
	},
	'estimates.setEstimatePipeline': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:estimates.write` Moves the estimate to a specific pipeline stage. Pipelines let you track estimates through custom workflows (e.g. Draft → Sent → Accepted). You must provide the `pipeline_id` of the target stage. A signed-in user with limited access to estimates only reaches the estimates assigned to them or created by them; any other is reported as not found. API keys still need the scope of this endpoint.',
	},
	'estimates.update': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:estimates.write` Replaces all mutable fields of an existing estimate. This is a full replacement — any field you omit will be reset to its default value. To avoid accidentally clearing data, first fetch the estimate with GET, modify the fields you need, and send back the full object. A signed-in user with limited access to estimates only reaches the estimates assigned to them or created by them; any other is reported as not found. API keys still need the scope of this endpoint.',
	},
	'events.create': {
		riskLevel: 'write',
		description:
			'Required permission: `crm:events.write` Creates a new CRM event. Events represent activities such as calls, meetings, or tasks associated with contacts and deals. The response returns the new event `id`.',
	},
	'events.delete': {
		riskLevel: 'destructive',
		description:
			'Required permission: `crm:events.write` Permanently deletes a CRM event. This action cannot be undone.',
	},
	'events.get': {
		riskLevel: 'read',
		description:
			'Required permission: `crm:events.read` Retrieves the full details of a single CRM event by its unique identifier.',
	},
	'events.list': {
		riskLevel: 'read',
		description:
			'Required permission: `crm:events.read` Returns a paginated list of CRM events. Results are cursor-paginated: the response includes a `cursor` value and a `has_more` boolean. Default page size is 50, configurable up to 200 with `limit`.',
	},
	'events.update': {
		riskLevel: 'write',
		description:
			'Required permission: `crm:events.write` Updates an existing CRM event. All fields are optional — only provided fields are updated. The response returns the event `id`.',
	},
	'expenseAccounts.createExpensesAccount': {
		riskLevel: 'destructive',
		description:
			'Required permission: `accounting:expenses-accounts.write` Creates a new expenses account. Expenses accounts categorize your purchase costs for reporting and analysis — for example, Office Supplies, Travel, or Professional Services. The response returns the new expenses account `id`.',
	},
	'expenseAccounts.deleteExpensesAccount': {
		riskLevel: 'destructive',
		description:
			'Required permission: `accounting:expenses-accounts.write` Permanently deletes an expenses account. You cannot delete an account that is assigned to contacts or documents. Consider archiving it instead to preserve existing references.',
	},
	'expenseAccounts.getExpensesAccount': {
		riskLevel: 'read',
		description:
			'Required permission: `accounting:expenses-accounts.read` Retrieves the details of a single expenses account by its unique identifier. The response includes the account name, color, accounting number, and archived status.',
	},
	'expenseAccounts.list': {
		riskLevel: 'read',
		description:
			'Required permission: `accounting:expenses-accounts.read` Returns the list of all expenses accounts in your account. The response includes both active and archived expenses accounts. Use expenses account IDs when setting defaults on contacts or assigning costs to purchase lines.',
	},
	'expenseAccounts.updateExpensesAccount': {
		riskLevel: 'destructive',
		description:
			'Required permission: `accounting:expenses-accounts.write` Updates an existing expenses account. You can change the name, color, and account number. Updating an expenses account does not affect documents or contacts that already reference it.',
	},
	'funnels.createCrm': {
		riskLevel: 'write',
		description:
			"Required permission: `crm:funnels.write` Creates a CRM funnel (embudo) with its stages. The caller becomes the owner of the funnel. The response returns the new funnel `id`. Use the stages of the funnel (see 'Get a CRM funnel') to create deals in it.",
	},
	'funnels.deleteCrm': {
		riskLevel: 'destructive',
		description:
			'Required permission: `crm:funnels.write` Deletes a CRM funnel (embudo). A funnel that holds deals can only be deleted by moving them to another funnel with `reassign_to_funnel_id`; they join the first stage of that funnel, which must be active. Only the owner of the funnel and the owners and admins of the account can delete it. An archived funnel cannot be deleted.',
	},
	'funnels.getCrm': {
		riskLevel: 'read',
		description:
			'Required permission: `crm:funnels.read` Returns a single CRM funnel (embudo) with its stages, members and the reasons a deal can be lost with. Use it to read the stages of a funnel before creating or moving a deal, or to check who reaches it. A funnel the caller cannot see answers 403.',
	},
	'funnels.listCrmFunnels': {
		riskLevel: 'read',
		description:
			'Required permission: `crm:funnels.read` Returns the CRM funnels (embudos) the caller can see, each with its stages, members and the reasons a deal can be lost with. Use it to find the `funnel_id` and the `stage_id` of a stage before creating or moving a deal. Archived funnels are left out unless `include_archived` is true. Results are paginated with `limit` and `cursor`. Default page size is 50, up to 200.',
	},
	'funnels.updateCrm': {
		riskLevel: 'write',
		description:
			'Required permission: `crm:funnels.write` Updates a CRM funnel (embudo). Only the fields included in the request body change; omitted fields keep their value. Only the owner of the funnel and the owners and admins of the account can change it. An archived funnel cannot be changed.',
	},
	'inbox.attach': {
		riskLevel: 'write',
		description:
			'Required permission: `inbox:inbox.write` Attaches an incoming document to an existing purchase document (purchase, purchase order, purchase refund, or receipt). Use this to link an invoice or receipt scanned through the inbox to a corresponding document in your accounting records.',
	},
	'inbox.delete': {
		riskLevel: 'destructive',
		description:
			'Required permission: `accounting:purchases.write` Permanently deletes an incoming document and its associated files from the inbox. This action cannot be undone. Incoming documents are scanned purchase documents that have not yet been exported or attached to a Holded document.',
	},
	'inbox.downloadInboxFile': {
		riskLevel: 'read',
		description:
			'Required permission: `inbox:inbox.read` Returns the raw content of a file attached to an incoming document. Use `?variant=inline` to display the file in-browser with 24-hour caching instead of triggering a download.',
	},
	'inbox.export': {
		riskLevel: 'write',
		description:
			'Required permission: `inbox:inbox.write` Converts an incoming document into the purchase document its scan detected, with the data the scan extracted: supplier, dates, lines, taxes, totals and accounting account. The resulting document type is not chosen by the caller, it comes from the scan: a purchase invoice (`purchase`), a purchase refund (`purchaseRefund`), a purchase order (`purchaseOrder`) or a receipt (`receipt`). Read it on the incoming document before converting. The document is created as a draft when the account is configured to create documents in draft mode, when the incoming document came from a bank transaction, or when the fiscal validation (TicketBAI, VeriFactu) rejects a direct creation. The `draft` field of the response says which of the two happened, so a draft can be approved afterwards. Conversion needs a document type, an issued date and — for every type but `receipt` and `salesReceipt` — a supplier or customer already linked to the incoming document. When the scan could not resolve one of them the answer is 422: fill it in with `PUT /api/v2/inbox/{incomingDocumentId}` and convert again. An incoming document is converted once: converting an already converted one answers 409 instead of creating a second document. A sale is always created as a draft. When the account cannot create sales as drafts the conversion is not performed and the answer is 422, leaving the incoming document unconverted. Two permissions are required: writing on the inbox, and writing on the area that owns the document the scan detected — `accounting:purchases` for `purchase`, `purchaseRefund` and `receipt`, `inventory:purchase-orders` for `purchaseOrder`. Holding only the inbox one answers 403. A sale also needs `sales:invoices` for `invoice` and `creditNote`, and `sales:receipts` for `salesReceipt`.',
	},
	'inbox.get': {
		riskLevel: 'read',
		description:
			'Required permission: `inbox:inbox.read` Retrieves the full details of a single incoming document by its unique identifier.',
	},
	'inbox.list': {
		riskLevel: 'read',
		description:
			'Required permission: `inbox:inbox.read` Returns a cursor-paginated list of incoming documents in your inbox. Optional filters: `status` (comma-separated list of statuses: `new`, `processing`, `error`, `pending_to_verify`, `done`, `rejected`), `start_date`/`end_date` (ISO 8601 date range on creation date), `user_id` (comma-separated user IDs). Results are ordered by creation date descending (newest first). Pass `cursor` from the previous response to fetch the next page.',
	},
	'inbox.previewInboxFile': {
		riskLevel: 'read',
		description:
			'Required permission: `inbox:inbox.read` Returns a PNG thumbnail of the file, resized to one of a closed set of platform widths. Omitting both width and height returns the original image unresized.',
	},
	'inbox.update': {
		riskLevel: 'write',
		description:
			'Required permission: `inbox:inbox.write` Updates the details of an incoming document. Send only the fields you want to update; omitted fields are left unchanged. Use this to modify document information such as type, document number, dates, totals, contact, tags, etc.',
	},
	'inbox.upload': {
		riskLevel: 'write',
		description:
			'Required permission: `inbox:inbox.write` Uploads a document file to the inbox. Accepts a single file in multipart/form-data format. Use this when the user uploads a document file from your application.',
	},
	'invoices.approve': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:invoices.write` Approves the invoice by setting the approval date.',
	},
	'invoices.attachInvoiceFile': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:invoices.write` Attaches a file to an invoice. Send the file as `multipart/form-data`. Maximum file size is 10 MB. Attached files are visible in the invoice detail view and can be downloaded by your team. They are not included in emails sent to the contact.',
	},
	'invoices.bulkApprove': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:invoices.write` Approve multiple invoices in a single request. Provide either `filter` — the server resolves and approves every matching invoice still pending approval (use for "approve all pending", optionally narrowed by date range or contact; no need to list ids) — or an explicit list of `ids` (1–100). Each invoice is approved independently: a failure on one does not block the others. Returns 204 when all succeed, 207 (with the failed ids) when some could not be approved, 422 when none could.',
	},
	'invoices.bulkCancel': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:invoices.write` Cancels multiple invoices (facturas) in a single request; returns 207 when some could not be cancelled (e.g. drafts or already cancelled) and 422 when all fail. Use when the user asks to cancel several invoices at once, or "cancelar facturas en bloque". See the single-invoice cancel endpoint for individual cancellations.',
	},
	'invoices.bulkDelete': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:invoices.write` Deletes up to 100 invoices in a single request. Returns 207 when some could not be deleted and 422 when all fail.',
	},
	'invoices.cancel': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:invoices.write` Cancels a sales invoice, preventing further edits or payments. Returns 200 on success and 422 when the invoice state does not allow cancellation (e.g. already paid or voided). Use when the user asks to cancel or void an invoice, or says "quiero anular esta factura" or "cancelar factura".',
	},
	'invoices.create': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:invoices.write` Creates a new sales invoice for an existing contact. Invoices track amounts owed to you by customers and are the primary document for revenue recognition. You must provide a `contact_id` referring to an existing contact. Include line items in the `items` array with product/service details, quantities, and prices. Taxes are calculated automatically based on the tax keys provided. The response returns the new invoice `id`. The invoice is created in draft status unless your account settings auto-approve new documents. Use the numbering series (`number_line_id`) to control the document number format.',
	},
	'invoices.createInvoicePayment': {
		riskLevel: 'destructive',
		description:
			"Required permission: `sales:invoices.write` Records a payment against the invoice. The payment amount is deducted from the pending balance. You can record partial payments by specifying an amount less than the total outstanding. A payment can be linked to a treasury account (`treasury_id`) for cash-flow tracking; if omitted, the account's default treasury is used. The response carries the invoice's status once the payment is applied: `completed` when nothing is left pending, `partial` while part is.",
	},
	'invoices.delete': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:invoices.write` Permanently deletes an invoice. This action cannot be undone. If the invoice has recorded payments, they will also be removed. Deleting an invoice does not affect the contact or any other documents. The document number will not be reused by the numbering series.',
	},
	'invoices.findInvoicesByDocumentNumber': {
		riskLevel: 'read',
		description:
			'Required permission: `sales:invoices.read` Returns invoices in your account whose document number matches the given value. The match is fuzzy autocomplete: partial prefixes (e.g. `F260`) return all invoices that start with that token, and minor typos are tolerated. Results are scored by relevance and limited to the authenticated account. Draft, deleted and cancelled invoices are excluded. Results are cursor-paginated: the response includes a `cursor` value and a `has_more` boolean. Pass the `cursor` to the next request to fetch the following page.',
	},
	'invoices.get': {
		riskLevel: 'read',
		description:
			'Required permission: `sales:invoices.read` Retrieves the full details of a single invoice by its unique identifier. The response includes line items, payment status and breakdown, custom fields, pipeline stage, and the source document if the invoice was converted from an estimate or sales order. A signed-in user with limited access to invoices only reaches the invoices assigned to them or created by them; any other is reported as not found. API keys still need the scope of this endpoint.',
	},
	'invoices.getInvoiceAttachment': {
		riskLevel: 'read',
		description:
			'Required permission: `sales:invoices.read` Downloads a specific attachment from an invoice. The response contains the raw binary content of the file.',
	},
	'invoices.getInvoicePdf': {
		riskLevel: 'read',
		description:
			'Required permission: `sales:invoices.read` Downloads the invoice as a PDF file. The response Content-Type is `application/pdf`. The PDF is generated using the template configured in your account settings. It reflects the current state of the invoice, including any updates made after creation.',
	},
	'invoices.list': {
		riskLevel: 'read',
		description:
			'Required permission: `sales:invoices.read` Returns a paginated list of invoices in your account. Results are cursor-paginated: the response includes a `cursor` value and a `has_more` boolean. Pass the `cursor` to the next request to fetch the following page. The list includes payment summary fields (`payments_total`, `payments_pending`) so you can display outstanding balances without fetching each invoice individually. Payment status: an invoice with no payment recorded is `pending`, one collected in part is `partial`, and both still owe a balance. `status=outstanding` returns the two together; `status=overdue` narrows that set to invoices whose due date has passed. Date parameters (`start_date`, `end_date`) filter by ISSUE date; `due_date_start`/`due_date_end` filter by DUE date; all are optional and unfiltered means the whole account. Use `status=overdue` to list all unpaid invoices (pending or partial) whose due date has passed. All date parameters accept RFC 3339 (e.g. `2026-01-01T00:00:00+00:00`) or date-only (`2026-01-01`). A signed-in user with limited access to invoices gets only the invoices assigned to them. API keys still need the scope of this endpoint.',
	},
	'invoices.listInvoiceAttachments': {
		riskLevel: 'read',
		description:
			'Required permission: `sales:invoices.read` Returns the list of files attached to an invoice. Each attachment includes its identifier, file name, and size. Use the attachment ID to download or delete individual files.',
	},
	'invoices.send': {
		riskLevel: 'destructive',
		description:
			"Required permission: `sales:invoices.write` Sends the invoice by email to the contact, with an optional custom subject and message; without them, the template configured in your account settings is used. Leave `emails` out to send it to the addresses on the document's contact, as the app's send dialog fills them in; if the contact has none, the request is refused.",
	},
	'invoices.setInvoicePipeline': {
		riskLevel: 'destructive',
		description:
			"Required permission: `sales:invoices.write` Moves the invoice to a specific pipeline stage. Pipelines let you track invoices through custom workflows (e.g. Draft → Sent → Paid). You must provide the `pipeline_id` of the target stage. The invoice's status is updated accordingly.",
	},
	'invoices.update': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:invoices.write` Replaces all mutable fields of an existing invoice. This is a full replacement — any field you omit from the request body will be reset to its default value. To avoid accidentally clearing data, first fetch the invoice with GET, modify the fields you need, and send back the full object. Partial updates are not supported. Updating an invoice does not affect payments already recorded against it.',
	},
	'invoicingForecast.create': {
		riskLevel: 'destructive',
		description:
			'Required permission: `accounting:cashflow.write` Creates a new invoicing forecast linked to an existing estimate or purchase order. A forecast represents a scheduled payment milestone with an expected date and amount. Use when the user wants to add a cashflow forecast entry for an open document. Distinct from creating a payment: a forecast is a future projection, not a recorded transaction.',
	},
	'invoicingForecast.delete': {
		riskLevel: 'destructive',
		description:
			'Required permission: `accounting:cashflow.write` Permanently deletes an invoicing forecast. This action cannot be undone. Use when the user wants to remove a cashflow forecast entry that is no longer needed. Distinct from the Edit endpoint: this removes the forecast entirely rather than updating it.',
	},
	'invoicingForecast.edit': {
		riskLevel: 'destructive',
		description:
			'Required permission: `accounting:cashflow.write` Replaces all editable fields of an existing invoicing forecast. This is a full resource replacement. Use when the user wants to update the dates, amount, percentage or description of an existing cashflow forecast. Distinct from the Create endpoint: the forecast must already exist and is identified by forecastId.',
	},
	'invoicingForecast.get': {
		riskLevel: 'read',
		description:
			'Required permission: `accounting:cashflow.read` Returns the full details of a single invoicing forecast by its unique identifier. An invoicing forecast represents a scheduled payment milestone on an estimate or purchase order. Use when the user asks for the details of a specific cashflow forecast by id. Distinct from the List endpoint: this returns one complete forecast record rather than a paginated collection.',
	},
	'invoicingForecast.listInvoicingForecasts': {
		riskLevel: 'read',
		description:
			'Required permission: `accounting:cashflow.read` Returns a cursor-paginated list of invoicing forecasts for the authenticated account. Each forecast represents a scheduled payment milestone linked to an estimate or purchase order. Use when the user asks to list, search or browse cashflow invoicing forecasts, optionally filtered by the source document. Distinct from the Remittances endpoint: invoicing forecasts model future payment milestones on open documents, not batch SEPA transfers.',
	},
	'leads.create': {
		riskLevel: 'write',
		description:
			'Required permission: `crm:deals.write` Creates a new lead. The response returns the new lead `id`.',
	},
	'leads.createLeadNote': {
		riskLevel: 'write',
		description:
			'Required permission: `crm:deals.write` Creates a new note for a lead.',
	},
	'leads.createLeadTask': {
		riskLevel: 'write',
		description:
			'Required permission: `crm:deals.write` Creates a new task for a lead.',
	},
	'leads.delete': {
		riskLevel: 'destructive',
		description:
			'Required permission: `crm:deals.write` Deletes an existing lead.',
	},
	'leads.deleteLeadTask': {
		riskLevel: 'destructive',
		description:
			'Required permission: `crm:deals.write` Deletes an existing task from a lead.',
	},
	'leads.get': {
		riskLevel: 'read',
		description:
			'Required permission: `crm:deals.read` Returns a single lead by its ID.',
	},
	'leads.list': {
		riskLevel: 'read',
		description:
			'Required permission: `crm:deals.read` Returns a paginated list of leads. Use `contact_id`, `funnel_id` and `stage_id` for the leads of one contact, funnel or stage; they filter server-side across every page. Results are paginated with `limit` and `cursor` parameters. Default page size is 50, configurable up to 200.',
	},
	'leads.update': {
		riskLevel: 'write',
		description:
			'Required permission: `crm:deals.write` Updates an existing lead.',
	},
	'leads.updateLeadDates': {
		riskLevel: 'write',
		description:
			'Required permission: `crm:deals.write` Updates the due date of an existing lead.',
	},
	'leads.updateLeadNote': {
		riskLevel: 'write',
		description:
			'Required permission: `crm:deals.write` Updates an existing note for a lead.',
	},
	'leads.updateLeadStage': {
		riskLevel: 'write',
		description:
			'Required permission: `crm:deals.write` Updates the stage of an existing lead.',
	},
	'leads.updateLeadTask': {
		riskLevel: 'write',
		description:
			'Required permission: `crm:deals.write` Updates an existing task for a lead.',
	},
	'numberingSeries.create': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:invoicing-settings.write` Creates a new numbering series for a document type. Numbering series control the format and sequence of document numbers (e.g. INV-2024-001). Each series tracks its own counter independently.',
	},
	'numberingSeries.delete': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:invoicing-settings.write` Permanently deletes a numbering series. You cannot delete a series that is currently in use by documents. If you need to stop using a series, consider renaming it to indicate it is retired rather than deleting it.',
	},
	'numberingSeries.list': {
		riskLevel: 'read',
		description:
			'Required permission: `sales:invoicing-settings.read` Returns the list of all numbering series configured in your account, grouped by document type. Use this endpoint to discover available series before creating documents with a specific `number_line_id`.',
	},
	'numberingSeries.update': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:invoicing-settings.write` Updates an existing numbering series. Omitting `last` leaves the counter unchanged. `refund_numbering_series_id` and `verifactu_excluded` are the exception: omit them and the refund series is unlinked, and an excluded series comes back into VeriFactu scope. Read the series first and send back every field you are not changing. Changing the format does not affect previously issued document numbers — only new documents will use the updated format.',
	},
	'partners.deleteClientToken': {
		riskLevel: 'destructive',
		description:
			'Required permission: `partner:client-tokens.write` Revokes a token your partner account issued on a client account. It stops working immediately.',
	},
	'partners.getClientToken': {
		riskLevel: 'read',
		description:
			'Required permission: `partner:client-tokens.read` Returns one API token your partner account has issued on a client account. The secret is never returned again after creation.',
	},
	'partners.listClientTokens': {
		riskLevel: 'read',
		description:
			'Required permission: `partner:client-tokens.read` Returns the API tokens your partner account has issued on a client account. Tokens issued by other partners or by the client itself are not listed.',
	},
	'partners.listPartnerAccounts': {
		riskLevel: 'read',
		description:
			'Required permission: `partner:client-accounts.read` Returns basic information of the client accounts your partner account has active access to. Use this endpoint to discover which accounts you can operate on behalf of as a partner.',
	},
	'partners.updateClientToken': {
		riskLevel: 'destructive',
		description:
			"Required permission: `partner:client-tokens.write` Replaces the description and scopes of a token your partner account issued on a client account. Scopes cannot exceed the token owner's access to the client account.",
	},
	'paymentMethods.create': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:invoicing-settings.write` Creates a new manual payment method.',
	},
	'paymentMethods.delete': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:invoicing-settings.write` Deletes a manual payment method.',
	},
	'paymentMethods.get': {
		riskLevel: 'read',
		description:
			"Required permission: `sales:invoicing-settings.read` Returns a single configured payment method by its ID. The ID comes from the 'id' field in the list endpoint response. Note: this returns a configured payment method (manual or connected gateway such as Stripe, PayPal, GoCardless, Square, Monei, or Wallet) — not an individual transaction. Use /api/v2/payments/{id} to fetch a specific payment transaction.",
	},
	'paymentMethods.list': {
		riskLevel: 'read',
		description:
			'Required permission: `sales:invoicing-settings.read` Returns all payment methods configured for the account, including both manual methods (bank transfer, cash on delivery, cheque) and online connected providers (Stripe, PayPal, GoCardless, Square, Monei, Wallet). Use when the user asks which payment methods they have set up or how they collect payments from customers. Different from the payments endpoint which returns individual transactions — this returns the configured methods themselves. A signed-in user who can write estimates reads them too, as the estimate editor shows them every payment method. API keys still need the scope of this endpoint.',
	},
	'paymentMethods.update': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:invoicing-settings.write` Updates an existing manual payment method.',
	},
	'payments.create': {
		riskLevel: 'destructive',
		description:
			'Required permission: `accounting:payments.write` Creates a new payment movement in your account. Use `type: "payment"` for outgoing money (money you send out, e.g. paying a supplier) and `type: "collection"` for incoming money (money you receive, e.g. collecting from a customer). The response returns the new payment movement `id`.',
	},
	'payments.delete': {
		riskLevel: 'destructive',
		description:
			'Required permission: `accounting:payments.write` Permanently deletes a payment method. You cannot delete a payment method that is currently set as default on contacts or documents. Consider archiving the payment method instead if you want to stop using it but preserve existing references.',
	},
	'payments.get': {
		riskLevel: 'read',
		description:
			'Required permission: `accounting:payments.read` Retrieves the full details of a single payment record by its unique identifier. The response includes amount, date, status, reconciliation status, and the linked contact and source document.',
	},
	'payments.listPayments': {
		riskLevel: 'read',
		description:
			'Required permission: `accounting:payments.read` Lists the money received (cobros) and paid out (pagos) recorded in the account, newest first, with its date, amount, banking account and the document it settles. Use it when the user asks about a collection or a payment, e.g. "show me the last collection" (último cobro) or "payments made this month" (pagos de este mes): pass `type` collection or payment, and narrow by dates, banking account or document. Not the payment methods configured in the account (métodos de pago: transfer, card, cash), which have their own list. It lists recorded movements, not what is still owed: for supplier bills or invoices pending payment, list purchases or invoices with `status=outstanding` and their due dates.',
	},
	'payments.update': {
		riskLevel: 'destructive',
		description:
			'Required permission: `accounting:payments.write` Updates an existing payment movement. All fields are optional; only provided fields are updated. If `type` is provided it changes the movement direction and flips the stored sign accordingly. If `amount` is provided it must be a positive absolute value.',
	},
	'payslips.approve': {
		riskLevel: 'destructive',
		description:
			'Required permission: `accounting:payrolls.write` Approves a draft payslip: it stops being a draft and is posted to the ledger. Payroll is what the Human Resources gem sells, so this endpoint requires it to be active on the account and answers 402 when it is not. The operation is not idempotent: approving a payslip that is already approved answers 409 rather than reporting a success that did not happen. It also answers 409 when the accounting period of the payslip date is closed, or when the payslip is a retroactive receipt (`gratificacion_no_cuantificable` or `atrasos`) whose accumulated contribution bases have changed since it was calculated — that one has to be regenerated before it can be approved. A payslip is not a salary record: asking this endpoint for a salary-record id answers 404 naming the resource that serves it.',
	},
	'payslips.create': {
		riskLevel: 'destructive',
		description:
			'Required permission: `accounting:payrolls.write` Creates payslips (nóminas) in bulk for a collection of employees in a given liquidation period. This creates PAYSLIPS, NOT salary records (registros salariales) — use /api/v2/salary-records for those. Never call this endpoint when the user asks for a salary record, and never call the salary-record endpoint when the user asks for a payslip. Creation is asynchronous and the response body is empty: there is no job id and no endpoint to poll for status or results. An employee id that cannot be resolved for the account, whose liquidation period is locked, or who already has an approved payslip of any kind overlapping the liquidation month (the calendar month of liquidation_period_start_date), is silently skipped for that employee only — the rest of the batch still succeeds. The same happens for every employee in the batch when the account has no payroll scheme or its default accounting account cannot be resolved. If every employee id in the batch is skipped, the response is still 202 and there is no way to confirm what was actually created. Generating over an approved payslip is not supported: the approved payslip must be deleted first, explicitly, by the user. This endpoint is not idempotent: calling it twice with the same employees and period creates duplicate draft payslips. Do not retry a call whose outcome is unknown.',
	},
	'payslips.createPayslipPayment': {
		riskLevel: 'destructive',
		description:
			"Required permission: `accounting:payrolls.write` Records a payment against a payslip that already exists, deducting the amount from its pending balance. Partial payments are allowed (an `amount` below the outstanding total). All three body fields are optional: an omitted `amount` defaults to the full pending balance, and an omitted `date` defaults to the payslip's own payment date (the start of the month after the liquidation period ends, or the contract end date when it falls inside that period). `bank_account_id` ties the movement to a treasury account, and must belong to this account. Payroll is what the Human Resources gem sells, so this endpoint requires it to be active on the account and answers 402 when it is not. A payslip is not a salary record: asking this endpoint for a salary-record id answers 404 naming the resource that serves it.",
	},
	'payslips.createStrike': {
		riskLevel: 'destructive',
		description:
			'Required permission: `accounting:payrolls.write` Registers a strike (huelga) day or range of days for the employee as a payroll modification. The strike days are deducted from the days the employee contributes to Social Security (días cotizados) in the payslip of that month. A strike is NOT a time off (ausencia): never use /api/v2/employees/{employeeId}/time-offs to record a strike, and never use this endpoint for holidays, vacations, sick leaves or other absences. The strike is created pending, waiting for HR to approve it, unless initial_status is "approved". Only send "approved" when the user explicitly asks to register it as already approved. Errors are application/problem+json (RFC 7807) and their type, https://api.holded.com/problems/<name>, says why. Returns 409 when the dates overlap another strike, a leave (baja) or a partial-time modification of the employee: team-strike-overlap-with-strike, team-strike-overlap-with-temporary-leave or team-strike-overlap-with-partial-time. Returns 422 when the request body is invalid (for example end_date before start_date), with the field errors in errors, and 422 when the employee cannot have a strike on those dates: team-modification-requires-full-time-contract (the dates are not covered by a full-time contract), team-modification-contract-out-of-period (no approved contract covers the dates), team-modification-without-approved-contract (the employee has no approved contract), team-modification-paid-internship-contract (paid internship contract) or team-modification-excluded-from-general-regime-contract (contract excluded from the General Regime). Returns 402 when the Human Resources gem is not active for the account. Once a call has answered, repeating it with the same dates does not create a duplicate: it answers 409 with team-strike-overlap-with-strike.',
	},
	'payslips.delete': {
		riskLevel: 'destructive',
		description:
			'Required permission: `accounting:payrolls.write` Deletes a payslip (nómina). Draft payslips are deleted permanently; posted payslips reverse their ledger entries. This deletes a PAYSLIP, NOT a salary record (registro salarial) — use DELETE /api/v2/salary-records/{id} for those. Never call this endpoint when the user asks to delete a salary record, and never call the salary-record endpoint when the user asks to delete a payslip.',
	},
	'payslips.deletePayslipPayment': {
		riskLevel: 'destructive',
		description:
			"Required permission: `accounting:payrolls.write` Removes a payment already registered against a payslip, returning its amount to the payslip's pending balance and moving `payment_status` back accordingly. `paymentId` comes from the `payments` array of `GET /api/v2/payslips/{payslipId}`; nothing else exposes it. When a payslip carries several payments, read that array and confirm which one to remove before calling this endpoint — the amounts and dates are what tell them apart. Payroll is what the Human Resources gem sells, so this endpoint requires it to be active on the account and answers 402 when it is not. A payslip is not a salary record: asking this endpoint for a salary-record id answers 404 naming the resource that serves it.",
	},
	'payslips.get': {
		riskLevel: 'read',
		description:
			'Required permission: `accounting:payrolls.read` Returns a single payslip with the breakdown the payroll engine computed for it: earning lines, deductions, employer contributions, the contribution bases and the net the employee receives. A payslip (Spanish *nómina*) is NOT a salary record (*registro salarial*), which is served by `/api/v2/salary-records`. Ids of both look identical, so asking this endpoint for a salary-record id returns 404 naming the resource that does serve it. Money and rates are decimal strings. Percentages are expressed as the number, so "12.50" means 12.5%.',
	},
	'payslips.getPayslipPdf': {
		riskLevel: 'read',
		description:
			"Required permission: `accounting:payrolls.read` Generates and returns the PDF Holded's payroll engine produces for a payslip. A payslip (Spanish *nómina*) is NOT a salary record (*registro salarial*), which is served by `/api/v2/salary-records`. Ids of both look identical, so asking this endpoint for a salary-record id returns 404 naming the resource that does serve it.",
	},
	'payslips.list': {
		riskLevel: 'read',
		description:
			"Required permission: `accounting:payrolls.read` Returns payslips ordered by creation (newest first). Results are cursor-paginated: the response carries a `cursor` value and a `has_more` boolean. Pass the `cursor` to the next request to fetch the following page. A payslip (Spanish *nómina*) is the calculated payroll document produced by Holded's payroll engine for a liquidation period, with its own social-security and IRPF breakdown. It is NOT the same document as a salary record (*registro salarial*), which is the manually entered accounting record served by `/api/v2/salary-records`. This endpoint never returns salary records, and `/api/v2/salary-records` never returns payslips: pick the endpoint that matches the document the user actually named. Payslips only exist in accounts that create payroll through the Human Resources gem; an account without that gem cannot create new ones, but this endpoint keeps returning the payslips it already has. An empty list therefore means either no payslips in range or an account that never used payroll. The `start_date` / `end_date` filter applies to the accrual date, not the creation date and not the liquidation period.",
	},
	'priceLists.create': {
		riskLevel: 'destructive',
		description:
			'Required permission: `inventory:rates.write` Creates a new price list (rate). Price lists let you offer different prices to different customer segments — for example, Retail, Wholesale, or VIP. The response returns the new price list `id`.',
	},
	'priceLists.delete': {
		riskLevel: 'destructive',
		description:
			'Required permission: `inventory:rates.write` Deletes a price list (rate) by its unique identifier. References from products, contacts, or POS stores are not cleaned up; consumers must tolerate missing rates on read.',
	},
	'priceLists.get': {
		riskLevel: 'read',
		description:
			'Required permission: `inventory:rates.read` Retrieves the details of a single price list (rate) by its unique identifier. The response includes the price list name and optional description.',
	},
	'priceLists.list': {
		riskLevel: 'read',
		description:
			'Required permission: `inventory:rates.read` Lists all price lists (rates) of the authenticated account.',
	},
	'priceLists.update': {
		riskLevel: 'destructive',
		description:
			'Required permission: `inventory:rates.write` Partially updates an existing price list (rate). Fields not present in the request body keep their current values.',
	},
	'productionOrders.create': {
		riskLevel: 'destructive',
		description:
			'Required permission: `inventory:production-orders.write` Creates a new production order.',
	},
	'productionOrders.delete': {
		riskLevel: 'destructive',
		description:
			'Required permission: `inventory:production-orders.write` Permanently deletes a production order. This action cannot be undone.',
	},
	'productionOrders.get': {
		riskLevel: 'read',
		description:
			'Required permission: `inventory:production-orders.read` Retrieves the full details of a single production order by its unique identifier.',
	},
	'productionOrders.list': {
		riskLevel: 'read',
		description:
			'Required permission: `inventory:production-orders.read` Returns a paginated list of production orders in your account. Results are cursor-paginated: the response includes a `cursor` value and a `has_more` boolean. Pass the `cursor` to the next request to fetch the following page.',
	},
	'productionOrders.update': {
		riskLevel: 'destructive',
		description:
			'Required permission: `inventory:production-orders.write` Updates an existing production order.',
	},
	'products.create': {
		riskLevel: 'write',
		description:
			'Required permission: `inventory:products.write` Creates a new product in your catalog. Products track inventory, pricing, and tax configuration. They can be physical goods with stock tracking or non-stockable items. The response returns the new product `id`. You can then use this ID when adding line items to invoices, sales orders, and other documents.',
	},
	'products.delete': {
		riskLevel: 'destructive',
		description:
			'Required permission: `inventory:products.write` Permanently deletes a product from your catalog. This action cannot be undone. Products referenced in existing documents will retain the product name in line items but lose the live association. Stock records for this product are also removed.',
	},
	'products.get': {
		riskLevel: 'read',
		description:
			'Required permission: `inventory:products.read` Retrieves the full details of a single product by its unique identifier. The response includes variants, stock levels across warehouses, custom fields, tax configuration, and pricing information.',
	},
	'products.getProductImage': {
		riskLevel: 'read',
		description:
			'Required permission: `inventory:products.read` Retrieves a single image from a product by its image identifier. The response includes the image URL, available sizes with dimensions, position, and description.',
	},
	'products.getProductMainImage': {
		riskLevel: 'read',
		description:
			'Required permission: `inventory:products.read` Retrieves the main (first) image of a product. Returns 404 if the product has no images.',
	},
	'products.getProductStock': {
		riskLevel: 'read',
		description:
			'Required permission: `inventory:products.read` Returns the stock availability of a product, broken down into total, available, reserved and in-transit quantities across all warehouses, plus the physical stock stored in each warehouse. Reserved stock represents units committed to pending sales orders. In-transit stock represents units incoming from purchase orders. Available stock equals total minus reserved.',
	},
	'products.getProductStockTransit': {
		riskLevel: 'read',
		description:
			"Required permission: `inventory:products.read` Returns the stock in transit for a product, including per-document movement details. Each movement represents a document (purchase order, sales order or production order) that affects the product's transit stock. Incoming movements come from purchase orders. Compromised movements come from sales or production orders. For pack products, the response aggregates transit data from all component products.",
	},
	'products.list': {
		riskLevel: 'read',
		description:
			'Required permission: `inventory:products.read` Returns a cursor-paginated list of products in your catalog. Default page size is 50, configurable up to 200 with `limit`. Pass the returned `cursor` value to retrieve the next page. Provide `name` to return only products whose name matches, searched across your whole catalog. Pagination works the same way (`cursor` + `limit`).',
	},
	'products.listProductImages': {
		riskLevel: 'read',
		description:
			'Required permission: `inventory:products.read` Retrieves the list of all images associated with a product. Each image includes its URL, available sizes (original, large, medium, small, thumbnail), position in the gallery, and description.',
	},
	'products.update': {
		riskLevel: 'write',
		description:
			'Required permission: `inventory:products.write` Replaces all mutable fields of an existing product. This is a full replacement — any field you omit will be reset to its default value. To avoid accidentally clearing data, first fetch the product with GET, modify the fields you need, and send back the full object. Stock levels are managed separately via the stock endpoint.',
	},
	'products.updateProductStock': {
		riskLevel: 'write',
		description:
			'Required permission: `inventory:products.write` Adjusts the stock level of a product in a specific warehouse. You can set an absolute value or apply a relative adjustment. Stock changes are recorded as movements for traceability. If the product has variants, you must specify the variant ID.',
	},
	'products.uploadProductImage': {
		riskLevel: 'write',
		description:
			'Required permission: `inventory:products.write` Uploads an image and associates it with the specified product. Send the file as `multipart/form-data` using the `file` field. Allowed image types: jpeg, png, gif. Maximum 200 images per product.',
	},
	'proformas.approve': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:proforms.write` Approves the proforma by setting the approval date.',
	},
	'proformas.attachProformaFile': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:proforms.write` Attaches a file to a proforma invoice. Send the file as `multipart/form-data`. Maximum file size is 10 MB.',
	},
	'proformas.create': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:proforms.write` Creates a new proforma invoice for a contact. Proforma invoices are preliminary bills sent before the final invoice — commonly used for advance payments, customs declarations, or order confirmations. You must provide a `contact_id` referring to an existing contact. Include line items in the `items` array. The response returns the new proforma `id`.',
	},
	'proformas.delete': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:proforms.write` Permanently deletes a proforma invoice. This action cannot be undone. The document number will not be reused by the numbering series.',
	},
	'proformas.get': {
		riskLevel: 'read',
		description:
			'Required permission: `sales:proforms.read` Retrieves the full details of a single proforma invoice by its unique identifier. The response includes line items, custom fields, pipeline stage, and the source document if the proforma was converted from another document.',
	},
	'proformas.getProformaAttachment': {
		riskLevel: 'read',
		description:
			'Required permission: `sales:proforms.read` Downloads a specific attachment from a proforma. The response contains the raw binary content of the file.',
	},
	'proformas.getProformaPdf': {
		riskLevel: 'read',
		description:
			'Required permission: `sales:proforms.read` Downloads the proforma invoice as a PDF file. The response Content-Type is `application/pdf`. The PDF reflects the current state of the proforma.',
	},
	'proformas.list': {
		riskLevel: 'read',
		description:
			'Required permission: `sales:proforms.read` Returns a paginated list of proforma invoices in your account. Results are cursor-paginated: the response includes a `cursor` value and a `has_more` boolean. Pass the `cursor` to the next request to fetch the following page.',
	},
	'proformas.listProformaAttachments': {
		riskLevel: 'read',
		description:
			'Required permission: `sales:proforms.read` Returns the list of files attached to a proforma invoice. Each attachment includes its identifier, file name, and size.',
	},
	'proformas.send': {
		riskLevel: 'destructive',
		description:
			"Required permission: `sales:proforms.write` Sends the proforma invoice by email to the contact, with an optional custom subject and message; without them, the template configured in your account settings is used. Leave `emails` out to send it to the addresses on the document's contact, as the app's send dialog fills them in; if the contact has none, the request is refused.",
	},
	'proformas.setProformaPipeline': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:proforms.write` Moves the proforma invoice to a specific pipeline stage. You must provide the `pipeline_id` of the target stage.',
	},
	'proformas.update': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:proforms.write` Replaces all mutable fields of an existing proforma invoice. This is a full replacement — any field you omit will be reset to its default value. First fetch the proforma with GET, modify the fields you need, and send back the full object.',
	},
	'projectTimeTracking.createProjectTime': {
		riskLevel: 'write',
		description:
			"Required permission: `projects:projects.write` Creates a new project time tracking entry. The response returns the new time entry `id`. The cost is not part of the request: it is taken from the project's cost configuration for the member (or category).",
	},
	'projectTimeTracking.deleteProjectTime': {
		riskLevel: 'destructive',
		description:
			'Required permission: `projects:projects.write` Deletes an existing project time tracking entry.',
	},
	'projectTimeTracking.getProjectTime': {
		riskLevel: 'read',
		description:
			'Required permission: `projects:projects.read` Returns a single project time tracking entry by its ID.',
	},
	'projectTimeTracking.listAllProjectTimes': {
		riskLevel: 'read',
		description:
			'Required permission: `projects:projects.read` Returns a paginated list of the project time tracking entries of the account, across every project the caller can see. Without `startDate`, only entries from the 18 months before `endDate` (or before today) are returned; without `endDate`, entries dated after now are left out. Results are paginated with `limit` and `cursor` parameters. Default page size is 50, configurable up to 200.',
	},
	'projectTimeTracking.listProjectTimes': {
		riskLevel: 'read',
		description:
			'Required permission: `projects:projects.read` Returns a paginated list of time tracking entries for a specific project. Results are paginated with `limit` and `cursor` parameters.',
	},
	'projectTimeTracking.updateProjectTime': {
		riskLevel: 'write',
		description:
			"Required permission: `projects:projects.write` Updates an existing project time tracking entry. The cost cannot be set here: it is taken from the project's cost configuration for the member (or category).",
	},
	'projects.create': {
		riskLevel: 'write',
		description:
			'Required permission: `projects:projects.write` Creates a new project. The response returns the new project `id`.',
	},
	'projects.delete': {
		riskLevel: 'destructive',
		description:
			'Required permission: `projects:projects.write` Deletes an existing project.',
	},
	'projects.get': {
		riskLevel: 'read',
		description:
			'Required permission: `projects:projects.read` Returns a single project by its ID.',
	},
	'projects.getProjectSummary': {
		riskLevel: 'read',
		description:
			'Required permission: `projects:projects.read` Returns the summary of a project by its ID.',
	},
	'projects.list': {
		riskLevel: 'read',
		description:
			'Required permission: `projects:projects.read` Returns a paginated list of projects. Supports filtering by status to retrieve active (in-progress), completed, cancelled, waiting, or budgeted projects. Use `status=active` or `status=in_progress` to list only active projects. Results are paginated with `limit` and `cursor` parameters. Default page size is 50, configurable up to 200.',
	},
	'projects.update': {
		riskLevel: 'write',
		description:
			'Required permission: `projects:projects.write` Updates an existing project.',
	},
	'purchaseOrders.approve': {
		riskLevel: 'destructive',
		description:
			'Required permission: `inventory:purchase-orders.write` Approves the purchase order by setting the approval date.',
	},
	'purchaseOrders.attachPurchaseOrderFile': {
		riskLevel: 'destructive',
		description:
			'Required permission: `inventory:purchase-orders.write` Attaches a file to a purchase order. Send the file as `multipart/form-data`. Maximum file size is 10 MB.',
	},
	'purchaseOrders.create': {
		riskLevel: 'destructive',
		description:
			'Required permission: `inventory:purchase-orders.write` Creates a new purchase order for a supplier. Purchase orders formalize your intent to buy goods or services before the supplier issues an invoice — use them to control procurement and track expected deliveries. You must provide a `contact_id` referring to an existing contact. Include line items in the `items` array. The response returns the new purchase order `id`.',
	},
	'purchaseOrders.delete': {
		riskLevel: 'destructive',
		description:
			'Required permission: `inventory:purchase-orders.write` Permanently deletes a purchase order. This action cannot be undone. The document number will not be reused.',
	},
	'purchaseOrders.get': {
		riskLevel: 'read',
		description:
			'Required permission: `inventory:purchase-orders.read` Retrieves the full details of a single purchase order by its unique identifier. The response includes line items, delivery tracking information, custom fields, and pipeline stage.',
	},
	'purchaseOrders.getPurchaseOrderAttachment': {
		riskLevel: 'read',
		description:
			'Required permission: `inventory:purchase-orders.read` Downloads a specific attachment from a purchase order. The response contains the raw binary content of the file.',
	},
	'purchaseOrders.getPurchaseOrderPdf': {
		riskLevel: 'read',
		description:
			'Required permission: `inventory:purchase-orders.read` Downloads the purchase order as a PDF file. The response Content-Type is `application/pdf`.',
	},
	'purchaseOrders.getPurchaseOrderReceivedItems': {
		riskLevel: 'read',
		description:
			'Required permission: `inventory:purchase-orders.read` Returns the items that have already been received for this purchase order. The response includes received quantities and pending quantities for each line item, so you can track receipt progress.',
	},
	'purchaseOrders.list': {
		riskLevel: 'read',
		description:
			'Required permission: `inventory:purchase-orders.read` Returns a paginated list of purchase orders in your account. Results are cursor-paginated: the response includes a `cursor` value and a `has_more` boolean. Pass the `cursor` to the next request to fetch the following page.',
	},
	'purchaseOrders.listPurchaseOrderAttachments': {
		riskLevel: 'read',
		description:
			'Required permission: `inventory:purchase-orders.read` Returns the list of files attached to a purchase order. Each attachment includes its identifier, file name, and size.',
	},
	'purchaseOrders.receive': {
		riskLevel: 'destructive',
		description:
			"Required permission: `inventory:purchase-orders.write` Registers the receipt of units for a purchase order. Internally creates a linked purchase shipment (albarán de compra) and updates the purchase order's pending units accordingly. Provide the lines you want to receive in the `items` array. Each item references an existing purchase order line by `line_id` together with the `units` being received. Partial reception is supported: any line of the purchase order that is not listed in `items` remains untouched and pending, and you can call this endpoint again later to receive the remaining units.",
	},
	'purchaseOrders.send': {
		riskLevel: 'destructive',
		description:
			"Required permission: `inventory:purchase-orders.write` Sends the purchase order by email to the supplier, with an optional custom subject and message; without them, the template configured in your account settings is used. Leave `emails` out to send it to the addresses on the document's contact, as the app's send dialog fills them in; if the contact has none, the request is refused.",
	},
	'purchaseOrders.setPurchaseOrderPipeline': {
		riskLevel: 'destructive',
		description:
			'Required permission: `inventory:purchase-orders.write` Moves the purchase order to a specific pipeline stage. You must provide the `pipeline_id` of the target stage.',
	},
	'purchaseOrders.update': {
		riskLevel: 'destructive',
		description:
			'Required permission: `inventory:purchase-orders.write` Replaces all mutable fields of an existing purchase order. This is a full replacement — any field you omit will be reset to its default value. First fetch the purchase order with GET, modify the fields you need, and send back the full object.',
	},
	'purchaseReceipts.create': {
		riskLevel: 'destructive',
		description:
			'Required permission: `accounting:purchases.write` Creates a new purchase receipt from a supplier. Purchase receipts are simplified purchase documents (tickets de compra). You must provide a `contact_id` referring to an existing contact. Include line items in the `items` array. The response returns the new receipt `id`.',
	},
	'purchaseReceipts.delete': {
		riskLevel: 'destructive',
		description:
			'Required permission: `accounting:purchases.write` Permanently deletes a purchase receipt. This action cannot be undone. Recorded payments will also be removed. The document number will not be reused.',
	},
	'purchaseReceipts.get': {
		riskLevel: 'read',
		description:
			'Required permission: `accounting:purchases.read` Retrieves the full details of a single purchase receipt by its unique identifier.',
	},
	'purchaseReceipts.list': {
		riskLevel: 'read',
		description:
			'Required permission: `accounting:purchases.read` Returns a paginated list of purchase receipts (tickets) in your account. Receipts are not returned by `/api/v2/purchases`; they have their own listing here. Results are cursor-paginated: the response includes a `cursor` value and a `has_more` boolean. Pass the `cursor` to the next request to fetch the following page.',
	},
	'purchaseReceipts.update': {
		riskLevel: 'destructive',
		description:
			'Required permission: `accounting:purchases.write` Updates an existing purchase receipt. Only the fields you send are modified; any field you omit keeps its current value. When you send `items`, the existing lines are replaced by the ones you send. Fetch the receipt with GET first if you need its current values.',
	},
	'purchaseShipments.approve': {
		riskLevel: 'destructive',
		description:
			'Required permission: `inventory:purchase-shipments.write` Approves the purchase shipment by setting the approval date.',
	},
	'purchaseShipments.create': {
		riskLevel: 'destructive',
		description:
			'Required permission: `inventory:purchase-shipments.write` Creates a new purchase shipment (albarán de compra). Purchase shipments record the receipt of goods from a supplier. You must provide a `contact_id` referring to an existing contact. Include line items in the `items` array. The response returns the new purchase shipment `id`.',
	},
	'purchaseShipments.delete': {
		riskLevel: 'destructive',
		description:
			'Required permission: `inventory:purchase-shipments.write` Permanently deletes a purchase shipment. This action cannot be undone. The document number will not be reused.',
	},
	'purchaseShipments.get': {
		riskLevel: 'read',
		description:
			'Required permission: `inventory:purchase-shipments.read` Retrieves the full details of a single purchase shipment by its unique identifier. The response includes line items, custom fields, and warehouse information.',
	},
	'purchaseShipments.list': {
		riskLevel: 'read',
		description:
			'Required permission: `inventory:purchase-shipments.read` Returns a paginated list of purchase shipments in your account. Results are cursor-paginated: the response includes a `cursor` value and a `has_more` boolean. Pass the `cursor` to the next request to fetch the following page.',
	},
	'purchaseShipments.update': {
		riskLevel: 'destructive',
		description:
			'Required permission: `inventory:purchase-shipments.write` Updates an existing purchase shipment. Only the fields included in the request body will be modified.',
	},
	'purchases.approve': {
		riskLevel: 'destructive',
		description:
			'Required permission: `accounting:purchases.write` Approves the purchase by setting the approval date.',
	},
	'purchases.attachPurchaseFile': {
		riskLevel: 'destructive',
		description:
			'Required permission: `accounting:purchases.write` Attaches a file to a purchase invoice. Send the file as `multipart/form-data`. Maximum file size is 10 MB.',
	},
	'purchases.create': {
		riskLevel: 'destructive',
		description:
			'Required permission: `accounting:purchases.write` Creates a new purchase invoice from a supplier. Purchase invoices track amounts you owe to vendors and are the primary document for expense recognition. You must provide a `contact_id` referring to an existing contact. Include line items in the `items` array. The response returns the new purchase `id`.',
	},
	'purchases.createPurchasePayment': {
		riskLevel: 'destructive',
		description:
			"Required permission: `accounting:purchases.write` Records a payment against the purchase invoice. The payment amount is deducted from the pending balance. You can record partial payments by specifying an amount less than the total outstanding. The response carries the purchase's status once the payment is applied: `completed` when nothing is left pending, `partial` while part is.",
	},
	'purchases.createPurchaseRefund': {
		riskLevel: 'destructive',
		description:
			'Required permission: `accounting:purchases.write` Creates a new purchase refund (compra rectificativa). Use when a supplier issues a credit note against an existing purchase. You must provide a `contact_id` referring to an existing contact. Include line items in the `items` array. The response returns the new purchase refund `id`.',
	},
	'purchases.delete': {
		riskLevel: 'destructive',
		description:
			'Required permission: `accounting:purchases.write` Permanently deletes a purchase invoice. This action cannot be undone. Recorded payments will also be removed. The document number will not be reused.',
	},
	'purchases.get': {
		riskLevel: 'read',
		description:
			'Required permission: `accounting:purchases.read` Retrieves the full details of a single purchase invoice by its unique identifier. The response includes line items, payment status and breakdown, custom fields, and the source document if the purchase was created from a purchase order.',
	},
	'purchases.getPurchaseAttachment': {
		riskLevel: 'read',
		description:
			'Required permission: `accounting:purchases.read` Downloads a specific attachment from a purchase. The response contains the raw binary content of the file.',
	},
	'purchases.getPurchaseRefund': {
		riskLevel: 'read',
		description:
			'Required permission: `accounting:purchases.read` Retrieves the full details of a single purchase refund (compra rectificativa) by its unique identifier. The response includes line items, payment status and breakdown, custom fields, and the source purchase document if the refund was created from an existing purchase.',
	},
	'purchases.list': {
		riskLevel: 'read',
		description:
			'Required permission: `accounting:purchases.read` Returns a paginated list of purchase invoices in your account. Purchase receipts (tickets) are not included: list them with `/api/v2/purchase-receipts`, and purchase refunds with `/api/v2/purchase-refunds`. Results are cursor-paginated: the response includes a `cursor` value and a `has_more` boolean. Pass the `cursor` to the next request to fetch the following page. Payment status: a purchase with no payment recorded is `pending`, one paid in part is `partial`, and both still owe a balance. `status=outstanding` returns the two together; `status=overdue` narrows that set to purchases whose due date has passed. Date parameters (`start_date`, `end_date`) filter by ISSUE date; `due_date_start`/`due_date_end` filter by DUE date; all are optional and unfiltered means the whole account. `status=overdue` is applied server-side across the whole account and matches pending and partially paid purchases whose due date has passed.',
	},
	'purchases.listPurchaseAttachments': {
		riskLevel: 'read',
		description:
			'Required permission: `accounting:purchases.read` Returns the list of files attached to a purchase invoice. Each attachment includes its identifier, file name, and size.',
	},
	'purchases.listPurchaseRefunds': {
		riskLevel: 'read',
		description:
			'Required permission: `accounting:purchases.read` Returns a paginated list of purchase refunds (credit notes received) in your account. Refunds are not returned by `/api/v2/purchases`; they have their own listing here. Results are cursor-paginated: the response includes a `cursor` value and a `has_more` boolean. Pass the `cursor` to the next request to fetch the following page. Results are ordered by creation time, newest first.',
	},
	'purchases.setPurchasePipeline': {
		riskLevel: 'destructive',
		description:
			'Required permission: `accounting:purchases.write` Moves the purchase invoice to a specific pipeline stage. You must provide the `pipeline_id` of the target stage.',
	},
	'purchases.update': {
		riskLevel: 'destructive',
		description:
			'Required permission: `accounting:purchases.write` Replaces all mutable fields of an existing purchase invoice. This is a full replacement — any field you omit will be reset to its default value. First fetch the purchase with GET, modify the fields you need, and send back the full object. Updating a purchase does not affect payments already recorded.',
	},
	'receiptNotes.approve': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:invoices.write` Approves the receipt note by setting the approval date.',
	},
	'receiptNotes.attachReceiptNoteFile': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:invoices.write` Attaches a file to a receipt note. Send the file as `multipart/form-data`. Maximum file size is 10 MB.',
	},
	'receiptNotes.create': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:invoices.write` Creates a new receipt note. Receipt notes reduce the balance owed by a customer — typically issued to correct a sales receipt. Optionally provide a `contact_id` to link to an existing contact. When omitted, the receipt note is created without a linked contact. Include line items in the `items` array. The response returns the new receipt note `id`.',
	},
	'receiptNotes.createReceiptNotePayment': {
		riskLevel: 'destructive',
		description:
			"Required permission: `sales:invoices.write` Records a payment against the receipt note. The payment amount is deducted from the pending balance. You can record partial payments by specifying an amount less than the total outstanding. The response carries the receipt note's status once the payment is applied: `completed` when nothing is left pending, `partial` while part is.",
	},
	'receiptNotes.delete': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:invoices.write` Permanently deletes a receipt note. This action cannot be undone. The document number will not be reused by the numbering series.',
	},
	'receiptNotes.get': {
		riskLevel: 'read',
		description:
			'Required permission: `sales:invoices.read` Retrieves the full details of a single receipt note by its unique identifier. The response includes line items, payment status and breakdown, custom fields, and the source document if the receipt note was created from a sales receipt.',
	},
	'receiptNotes.getReceiptNoteAttachment': {
		riskLevel: 'read',
		description:
			'Required permission: `sales:invoices.read` Downloads a specific attachment from a receipt note. The response contains the raw binary content of the file.',
	},
	'receiptNotes.getReceiptNotePdf': {
		riskLevel: 'read',
		description:
			'Required permission: `sales:invoices.read` Downloads the receipt note as a PDF file. The response Content-Type is `application/pdf`. The PDF is generated using the template configured in your account settings.',
	},
	'receiptNotes.list': {
		riskLevel: 'read',
		description:
			'Required permission: `sales:invoices.read` Returns a paginated list of receipt notes for the account. Use the `cursor` from the response to fetch the next page. Filter by contact, status, or date range.',
	},
	'receiptNotes.listReceiptNoteAttachments': {
		riskLevel: 'read',
		description:
			'Required permission: `sales:invoices.read` Returns the list of files attached to a receipt note. Each attachment includes its identifier, file name, and size.',
	},
	'receiptNotes.send': {
		riskLevel: 'destructive',
		description:
			"Required permission: `sales:invoices.write` Sends the receipt note by email to the contact, with an optional custom subject and message; without them, the template configured in your account settings is used. Leave `emails` out to send it to the addresses on the document's contact, as the app's send dialog fills them in; if the contact has none, the request is refused.",
	},
	'receiptNotes.setReceiptNotePipeline': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:invoices.write` Moves the receipt note to a specific pipeline stage. You must provide the `pipeline_id` of the target stage.',
	},
	'receiptNotes.update': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:invoices.write` Replaces all mutable fields of an existing receipt note. This is a full replacement — any field you omit will be reset to its default value. To avoid accidentally clearing data, first fetch the receipt note with GET, modify the fields you need, and send back the full object.',
	},
	'recurringInvoices.createInvoiceRecurring': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:invoices.write` Creates a new recurring invoice template. A recurring invoice automatically generates invoices at the specified interval. You must provide a `contact_id`, `items`, and a `periodicity` value. The `periodicity` controls how often invoices are generated (e.g. `monthly`, `yearly`). The response returns the new recurring invoice `id`.',
	},
	'recurringInvoices.deleteInvoiceRecurring': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:invoices.write` Permanently deletes a recurring invoice. This action cannot be undone. Deleting a recurring invoice will stop future invoice generation. Already-created invoices from this recurring template are not affected.',
	},
	'recurringInvoices.getInvoiceRecurring': {
		riskLevel: 'read',
		description:
			'Required permission: `sales:invoices.read` Retrieves the full details of a single recurring invoice by its unique identifier.',
	},
	'recurringInvoices.getRecurringSchedule': {
		riskLevel: 'read',
		description:
			'Required permission: `sales:invoices.read` Returns the occurrence schedule for a recurring invoice, including past converted, skipped, and future pending dates.',
	},
	'recurringInvoices.listInvoiceRecurrings': {
		riskLevel: 'read',
		description:
			'Required permission: `sales:invoices.read` Returns a paginated list of recurring invoices in your account. Results are cursor-paginated: the response includes a `cursor` value and a `has_more` boolean. Pass the `cursor` to the next request to fetch the following page.',
	},
	'recurringInvoices.skipRecurringOccurrence': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:invoices.write` Marks a specific occurrence date of a recurring invoice as skipped so it will not be converted to an invoice.',
	},
	'recurringInvoices.updateInvoiceRecurring': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:invoices.write` Updates an existing recurring invoice, including its document fields (items, description, contact, date, tags, etc.) and its recurrence configuration (periodicity, convert_automatically, due_days, end_date, contact_payment_day). This is a partial update — only the fields you include in the request body will be changed. Changing the recurrence configuration only affects future occurrences; invoices already generated are not modified.',
	},
	'remittances.get': {
		riskLevel: 'read',
		description:
			'Required permission: `accounting:remittances.read` Retrieves the full details of a remittance by its unique identifier. A remittance groups multiple invoices or purchases into a single SEPA direct debit or credit transfer for batch processing. The response includes the list of documents bundled in the remittance, each with its contact, amount, and payment status.',
	},
	'remittances.list': {
		riskLevel: 'read',
		description:
			'Required permission: `accounting:remittances.read` Returns a paginated list of bank remittances for the account, filterable by direction (`type`), processing `status`, date range, treasury bank account, creditor (SWIFT/IBAN/SEPA id) or issuer. Use when the user asks to list, view, or filter their remittances. This endpoint returns remittance batches only; for individual invoices use the invoices list, and for individual payments not grouped into a remittance use the payments list.',
	},
	'salaryRecords.create': {
		riskLevel: 'destructive',
		description:
			'Required permission: `accounting:payrolls.write` Creates a salary record (payroll) for an employee. Provide the employee by name or code in `employee_id` — it is resolved automatically; if several employees match, the candidates are surfaced so the user can choose. Never fabricate an id. The top-level `accounting_account_id` and the four `lines` (their accounts, tax keys and labels) come from the salary-record form data for that employee — read it, use its `default_accounting_account_id` as the top-level account (the result/counterpart account, NOT the salary expense one), and copy each `default_lines` entry verbatim, replacing only each `amount` with the value the user provides. When the employee\'s `payroll_accounts` is populated, it takes precedence over those defaults. Never invent an accounting account id and never ask the user for one — always resolve it from the form data. ALWAYS include all four lines. Deduction lines (`tax`, `retention`) are negative amounts: when the user states one as a positive number (e.g. "IRPF 150"), send it as -150. You MUST ask the user for the four amounts before creating — never leave a line at zero, never use a placeholder, and never create the record until you have a real amount for each line. Present the lines as a numbered list using each form line\'s EXACT label (do not paraphrase): 1. Salario 2. Total S.S. 3. Gasto S.S. Empresa 4. IRPF Default the accrual `date` to today; if you ask the user, accept a plain "hoy"/"today" as the answer. Leave `is_draft` unset unless the user explicitly asks to finalize/post the record — the default already saves it as a draft.',
	},
	'salaryRecords.delete': {
		riskLevel: 'destructive',
		description:
			'Required permission: `accounting:payrolls.write` Draft records are deleted permanently. Posted records reverse their ledger entries.',
	},
	'salaryRecords.get': {
		riskLevel: 'read',
		description: 'Required permission: `accounting:payrolls.read`.',
	},
	'salaryRecords.getSalaryRecordFormData': {
		riskLevel: 'read',
		description:
			'Required permission: `accounting:payrolls.read` Returns the defaults needed to create a salary record: the top-level result/counterpart account (`default_accounting_account_id`, e.g. "465 Remuneraciones pendientes de pago") and the default payroll lines (`default_lines`) with the accounting account, tax key and description per line type, resolved from the account\'s payroll scheme. Call this before creating a salary record and use the returned accounting account IDs — never ask the user for them. They come from here, or from the employee\'s `payroll_accounts` when configured (employee-specific accounts take precedence). Amounts in `default_lines` are placeholders ("0") and must be replaced with the amounts the user provides.',
	},
	'salaryRecords.getSalaryRecordPdf': {
		riskLevel: 'read',
		description:
			"Required permission: `accounting:payrolls.read` Returns the PDF uploaded for a salary record (Spanish *registro salarial*). A salary record is a manually entered accounting record, not a document produced by Holded's payroll engine, so it has no exported PDF of its own: if no file has been uploaded, the response is 422. A salary record is NOT a payslip (*nómina*), which is served by `/api/v2/payslips`. Ids of both look identical, so asking this endpoint for a payslip id also returns 404.",
	},
	'salaryRecords.list': {
		riskLevel: 'read',
		description:
			'Required permission: `accounting:payrolls.read` Returns salary records ordered by creation (newest first). The `start_date` / `end_date` filter applies to the accrual date, not the creation date.',
	},
	'salaryRecords.update': {
		riskLevel: 'destructive',
		description:
			"Required permission: `accounting:payrolls.write` Setting `is_draft` from `true` to `false` finalizes the draft and posts it to the ledger. Once posted, a record cannot be reverted to draft. Leave `is_draft` unset unless the user explicitly asks to finalize/post the record. This endpoint cannot move a record to a different employee, or change its accrual date — there is no field for either. If the user asks to reassign the employee or change the date, tell them a salary record can't do that; create a new record with the correct employee/date instead (and optionally delete the old one). When you do send `accounting_account_id` or `lines`, source them the same way as on creation: from the salary-record form data for that employee, or `payroll_accounts` when configured — never invent an accounting account id and never ask the user for one. Deduction lines (`tax`, `retention`) are negative amounts: when the user states one as a positive number, send it as negative. Ask the user for each amount you are changing; never send a placeholder.",
	},
	'salesChannels.create': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:sales-channels.write` Creates a new sales channel. Sales channels categorize your revenue streams — for example, Online Store, Retail, or Wholesale — so you can track performance by channel. The response returns the new sales channel `id`.',
	},
	'salesChannels.delete': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:sales-channels.write` Permanently deletes a sales channel. You cannot delete a channel that is assigned to contacts or documents. Consider archiving it instead to preserve existing references.',
	},
	'salesChannels.get': {
		riskLevel: 'read',
		description:
			'Required permission: `sales:sales-channels.read` Retrieves the details of a single sales channel by its unique identifier. The response includes the channel name, color, accounting number, and archived status.',
	},
	'salesChannels.list': {
		riskLevel: 'read',
		description:
			'Required permission: `sales:sales-channels.read` Returns the list of all sales channels in your account. The response includes both active and archived sales channels. Use sales channel IDs when setting defaults on contacts or assigning revenue to document lines.',
	},
	'salesChannels.update': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:sales-channels.write` Updates an existing sales channel. You can change the name, color, and account number. Updating a sales channel does not affect documents or contacts that already reference it.',
	},
	'salesOrders.accept': {
		riskLevel: 'destructive',
		description:
			'Required permission: `inventory:sales-orders.write` Marks the sales order as accepted, the same as choosing "Accepted" in the status selector of the sales order. It does not approve the sales order, use the approve endpoint for that. A cancelled sales order can be accepted again, which commits the stock of its pending units again.',
	},
	'salesOrders.approve': {
		riskLevel: 'destructive',
		description:
			'Required permission: `inventory:sales-orders.write` Approves the sales order by setting the approval date.',
	},
	'salesOrders.attachSalesOrderFile': {
		riskLevel: 'destructive',
		description:
			'Required permission: `inventory:sales-orders.write` Attaches a file to a sales order. Send the file as `multipart/form-data`. Maximum file size is 10 MB.',
	},
	'salesOrders.cancel': {
		riskLevel: 'destructive',
		description:
			'Required permission: `inventory:sales-orders.write` Marks the sales order as cancelled, the same as choosing "Cancelled" in the status selector of the sales order. It releases the stock the sales order commits for its pending units; it does not undo conversions to other documents or touch units already shipped. A cancelled sales order can be accepted again, which commits its pending units again.',
	},
	'salesOrders.create': {
		riskLevel: 'destructive',
		description:
			"Required permission: `inventory:sales-orders.write` Creates a new sales order for a contact. Sales orders confirm a customer's intent to purchase and are typically created after an estimate is accepted. They can later be converted into invoices or waybills. You must provide a `contact_id` referring to an existing contact. Include line items in the `items` array. The response returns the new sales order `id`.",
	},
	'salesOrders.delete': {
		riskLevel: 'destructive',
		description:
			'Required permission: `inventory:sales-orders.write` Permanently deletes a sales order. This action cannot be undone. The document number will not be reused.',
	},
	'salesOrders.get': {
		riskLevel: 'read',
		description:
			'Required permission: `inventory:sales-orders.read` Retrieves the full details of a single sales order by its unique identifier. The response includes line items, shipping tracking information, custom fields, pipeline stage, and shipped item quantities.',
	},
	'salesOrders.getSalesOrderAttachment': {
		riskLevel: 'read',
		description:
			'Required permission: `inventory:sales-orders.read` Downloads a specific attachment from a sales order. The response contains the raw binary content of the file.',
	},
	'salesOrders.getSalesOrderPdf': {
		riskLevel: 'read',
		description:
			'Required permission: `inventory:sales-orders.read` Downloads the sales order as a PDF file. The response Content-Type is `application/pdf`.',
	},
	'salesOrders.getSalesOrderShippedItems': {
		riskLevel: 'read',
		description:
			'Required permission: `inventory:sales-orders.read` Returns the items that have already been shipped for this sales order. The response includes shipped quantities and dates for each line item, so you can track fulfillment progress.',
	},
	'salesOrders.list': {
		riskLevel: 'read',
		description:
			'Required permission: `inventory:sales-orders.read` Returns a paginated list of sales orders in your account. Results are cursor-paginated: the response includes a `cursor` value and a `has_more` boolean. Pass the `cursor` to the next request to fetch the following page.',
	},
	'salesOrders.listSalesOrderAttachments': {
		riskLevel: 'read',
		description:
			'Required permission: `inventory:sales-orders.read` Returns the list of files attached to a sales order. Each attachment includes its identifier, file name, and size.',
	},
	'salesOrders.send': {
		riskLevel: 'destructive',
		description:
			"Required permission: `inventory:sales-orders.write` Sends the sales order by email to the contact, with an optional custom subject and message; without them, the template configured in your account settings is used. Leave `emails` out to send it to the addresses on the document's contact, as the app's send dialog fills them in; if the contact has none, the request is refused.",
	},
	'salesOrders.setSalesOrderPipeline': {
		riskLevel: 'destructive',
		description:
			'Required permission: `inventory:sales-orders.write` Moves the sales order to a specific pipeline stage. You must provide the `pipeline_id` of the target stage.',
	},
	'salesOrders.ship': {
		riskLevel: 'destructive',
		description:
			'Required permission: `inventory:sales-orders.write` Marks the entire sales order as shipped. This creates stock movements in the associated warehouse, reducing inventory for all line items. Use this when all items in the order are shipped at once. For partial shipments, use the ship-by-lines endpoint instead.',
	},
	'salesOrders.shipSalesOrderByLines': {
		riskLevel: 'destructive',
		description:
			'Required permission: `inventory:sales-orders.write` Partially ships specific line items of a sales order. Use this when you can only fulfill part of the order. Specify which lines and quantities to ship. Stock movements are created only for the shipped items. The order remains open until all lines are fully shipped.',
	},
	'salesOrders.update': {
		riskLevel: 'destructive',
		description:
			'Required permission: `inventory:sales-orders.write` Replaces all mutable fields of an existing sales order. This is a full replacement — any field you omit will be reset to its default value. First fetch the sales order with GET, modify the fields you need, and send back the full object.',
	},
	'salesOrders.updateSalesOrderTracking': {
		riskLevel: 'destructive',
		description:
			'Required permission: `inventory:sales-orders.write` Updates the shipment tracking information for a sales order. It is included when you send the sales order by email. Fields you leave out keep their current value. A known `tracking_key` sets the carrier name automatically. For any other carrier, send `tracking_key` as null together with `tracking_name`.',
	},
	'salesReceipts.approve': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:receipts.write` Approves the sales receipt by setting the approval date.',
	},
	'salesReceipts.attachSalesReceiptFile': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:receipts.write` Attaches a file to a sales receipt. Send the file as `multipart/form-data`. Maximum file size is 10 MB.',
	},
	'salesReceipts.create': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:receipts.write` Creates a new sales receipt. Sales receipts represent immediate payment transactions — unlike invoices, they do not track a pending balance. Use them for point-of-sale transactions or cash payments. Optionally provide a `contact_id` to link to an existing contact. When omitted, the receipt is created without a linked contact. Include line items in the `items` array. The response returns the new sales receipt `id`.',
	},
	'salesReceipts.createSalesReceiptPayment': {
		riskLevel: 'destructive',
		description:
			"Required permission: `sales:receipts.write` Records a payment against the sales receipt. The payment amount is deducted from the pending balance. You can record partial payments by specifying an amount less than the total outstanding. The response carries the sales receipt's status once the payment is applied: `completed` when nothing is left pending, `partial` while part is.",
	},
	'salesReceipts.delete': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:receipts.write` Permanently deletes a sales receipt. This action cannot be undone. Recorded payments will also be removed. The document number will not be reused.',
	},
	'salesReceipts.get': {
		riskLevel: 'read',
		description:
			'Required permission: `sales:receipts.read` Retrieves the full details of a single sales receipt by its unique identifier. The response includes line items, payment status and breakdown, custom fields, and pipeline stage.',
	},
	'salesReceipts.getSalesReceiptAttachment': {
		riskLevel: 'read',
		description:
			'Required permission: `sales:receipts.read` Downloads a specific attachment from a sales receipt. The response contains the raw binary content of the file.',
	},
	'salesReceipts.getSalesReceiptPdf': {
		riskLevel: 'read',
		description:
			'Required permission: `sales:receipts.read` Downloads the sales receipt as a PDF file. The response Content-Type is `application/pdf`.',
	},
	'salesReceipts.list': {
		riskLevel: 'read',
		description:
			'Required permission: `sales:receipts.read` Returns a paginated list of sales receipts in your account. Results are cursor-paginated: the response includes a `cursor` value and a `has_more` boolean. Pass the `cursor` to the next request to fetch the following page.',
	},
	'salesReceipts.listSalesReceiptAttachments': {
		riskLevel: 'read',
		description:
			'Required permission: `sales:receipts.read` Returns the list of files attached to a sales receipt. Each attachment includes its identifier, file name, and size.',
	},
	'salesReceipts.send': {
		riskLevel: 'destructive',
		description:
			"Required permission: `sales:receipts.write` Sends the sales receipt by email to the contact, with an optional custom subject and message; without them, the template configured in your account settings is used. Leave `emails` out to send it to the addresses on the document's contact, as the app's send dialog fills them in; if the contact has none, the request is refused.",
	},
	'salesReceipts.setSalesReceiptPipeline': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:receipts.write` Moves the sales receipt to a specific pipeline stage. You must provide the `pipeline_id` of the target stage.',
	},
	'salesReceipts.update': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:receipts.write` Replaces all mutable fields of an existing sales receipt. This is a full replacement — any field you omit will be reset to its default value. First fetch the sales receipt with GET, modify the fields you need, and send back the full object.',
	},
	'services.create': {
		riskLevel: 'write',
		description:
			'Required permission: `sales:services.write` Creates a new service in your catalog. Services represent non-physical items you sell or purchase, such as consulting hours, subscriptions, or support contracts. The response returns the new service `id`. You can then use this ID when adding line items to invoices and other documents.',
	},
	'services.delete': {
		riskLevel: 'destructive',
		description:
			'Required permission: `sales:services.write` Permanently deletes a service from your catalog. This action cannot be undone. Services referenced in existing documents will retain the service name in line items but lose the live association.',
	},
	'services.get': {
		riskLevel: 'read',
		description:
			'Required permission: `sales:services.read` Retrieves the full details of a single service by its unique identifier. The response includes pricing, tax configuration, sales channel assignment, and duration.',
	},
	'services.list': {
		riskLevel: 'read',
		description:
			'Required permission: `sales:services.read` Returns a paginated list of services in your catalog. Results are cursor-paginated. Default page size is 50, configurable up to 200 with `limit`.',
	},
	'services.update': {
		riskLevel: 'write',
		description:
			'Required permission: `sales:services.write` Updates an existing service. Only the fields included in the request body will be modified — omitted fields will keep their current value.',
	},
	'shiftAssignments.batchDeleteAssignments': {
		riskLevel: 'destructive',
		description:
			'Required permission: `team:shifts.write` Deletes a batch of shift assignments from a single calendar in one call. For a draft calendar each assignment is removed without leaving a trace. For a published calendar each assignment is archived instead, so it stays out of the calendar matrix without being physically removed. Non-existent assignments, and assignments belonging to a different calendar or account, are silently skipped: the response always returns 200 with the count of assignments actually deleted or archived, never a per-id error report.',
	},
	'shiftAssignments.createAssignment': {
		riskLevel: 'write',
		description:
			'Required permission: `team:shifts.write` Assigns a shift to one or more employees over a date range within a shift calendar. Each assignment copies the shift data (name, color, times) at the moment of creation. end_date defaults to start_date; frequency and work_days pick the dates of the range. When start_date differs from end_date, the assignments are grouped under a shared series (recurrency). Pairs listed in exclusions are left out of the range and never appear in the response. Assignments are created unpublished (draft), so they are not yet visible to employees. Returns in items one entry per created (employee, date) pair with its assignment id. The number of employees multiplied by the number of dates of the range cannot exceed 2000.',
	},
	'shiftAssignments.deleteAssignment': {
		riskLevel: 'destructive',
		description:
			'Required permission: `team:shifts.write` Deletes a shift assignment. If its calendar is a draft, the assignment is soft-deleted. If the calendar is published, the assignment is flagged as deleted instead, keeping it visible in the calendar matrix. If the assignment belongs to a recurring series, only this occurrence is affected and it is kept linked to the series as an exception. Idempotent: deleting an already-deleted assignment also returns 204.',
	},
	'shiftAssignments.getAssignment': {
		riskLevel: 'read',
		description:
			'Required permission: `team:shifts.read` Returns a single shift assignment with its shift, employee, date, status and, when the assignment belongs to a recurring series, its recurrency. Soft-deleted assignments are returned with `status: "deleted"`.',
	},
	'shiftAssignments.listAssignments': {
		riskLevel: 'read',
		description:
			'Required permission: `team:shifts.read` Returns shift assignments across every calendar of the account, ordered by identifier. Soft-deleted assignments are included and reported with `status: "deleted"`.',
	},
	'shiftAssignments.updateAssignment': {
		riskLevel: 'write',
		description:
			'Required permission: `team:shifts.write` Updates a single assignment occurrence: its shift, employee, date, schedule, breaks, note and location. The shift calendar is immutable — move the assignment to a different calendar by deleting it and creating a new one there. When the assignment belongs to a recurring series, it is marked as an exception linked to that series (it keeps its recurrency id) instead of being detached from it. A deleted assignment can still be updated: the request responds 204 and the assignment stays deleted.',
	},
	'shiftCalendars.create': {
		riskLevel: 'write',
		description:
			'Required permission: `team:shifts.write` Creates a shift calendar. It is created empty — no shifts are assigned yet. A workplace and members can optionally be set at creation time, and changed later via PUT.',
	},
	'shiftCalendars.delete': {
		riskLevel: 'destructive',
		description:
			'Required permission: `team:shifts.write` Deletes a shift calendar. If it was published, its assigned shifts are flagged as deleted instead of being removed. If it was a draft, they are deleted along with it.',
	},
	'shiftCalendars.get': {
		riskLevel: 'read',
		description:
			'Required permission: `team:shifts.read` Returns a single shift calendar with its name, workplace, image, assigned members and publication status. The scheduling matrix (calendar x week) is not part of this endpoint.',
	},
	'shiftCalendars.list': {
		riskLevel: 'read',
		description:
			'Required permission: `team:shifts.read` Returns the shift calendars configured in your account. The list is not paginated: a calendar maps roughly one-to-one with a workplace, so the cardinality per account is small.',
	},
	'shiftCalendars.publish': {
		riskLevel: 'write',
		description:
			'Required permission: `team:shifts.write` Publishes a shift calendar: all its pending assignments (new, edited or deleted) become visible to the affected employees. Publishing a calendar that has no pending changes is a safe, idempotent operation — it returns the same result without side effects.',
	},
	'shiftCalendars.update': {
		riskLevel: 'write',
		description:
			"Required permission: `team:shifts.write` Updates a shift calendar's name, workplace, members and image. `employee_ids` and `workplace_id` fully replace the existing values — omit them to clear, or send the complete desired list/value. Removing a member from an already published calendar archives their published shifts instead of deleting them.",
	},
	'shiftRecurrencies.deleteRecurrency': {
		riskLevel: 'destructive',
		description:
			'Required permission: `team:shifts.write` Deletes the assignments of a shift recurrency. Without "from_date" every occurrence is removed, whatever its date — past ones too. With "from_date" only the occurrences on that date and after it are removed; earlier ones are left untouched, and the recurrency\'s date range is truncated to end right before "from_date". If the calendar is a draft, each removed assignment is soft-deleted. If the calendar is published, each is flagged as deleted instead, keeping it visible in the calendar matrix. The recurrency itself is kept, even after deleting its whole series. Idempotent: returns 204 even when there is nothing left to delete.',
	},
	'shiftRecurrencies.getRecurrency': {
		riskLevel: 'read',
		description:
			'Required permission: `team:shifts.read` Returns the recurring pattern of a shift series — its work days, frequency, date range and schedule — together with the employees currently assigned to an active occurrence of the series, and the dates within the range that still have a live occurrence.',
	},
	'shiftRecurrencies.updateRecurrency': {
		riskLevel: 'write',
		description:
			'Required permission: `team:shifts.write` Updates a shift recurrency\'s pattern. Behavior depends on scope: "series" mutates the series in place — it never partitions, and its own definition (schedule, frequency, work days, range, metadata) is fully replaced by the request; occurrences that fall outside the new pattern are removed. "this_and_following" applies from start_date onward: a relevant change (schedule, frequency, work days, range) partitions the series unless start_date is on or before the series\' own start date — in that case it covers every occurrence there is, so the series keeps its id and absorbs the change in place instead. When it does partition, the original is truncated to the day before start_date and a new recurrency is created, which the assignments from start_date onward then reference through recurrency_id; either way, occurrences outside the new pattern are removed. A metadata-only change (name, note, employees) never partitions, whatever start_date is. In both scopes: employees removed from employee_ids have their in-range assignments deleted; employees added receive new assignments; employees kept have their in-range assignments updated. A cancelled occurrence is never recreated. An occurrence that was manually edited or moved survives outside the new pattern instead of being removed.',
	},
	'shifts.create': {
		riskLevel: 'write',
		description:
			"Required permission: `team:shifts.write` Creates a shift (work schedule template) in the account catalog. The shift can then be assigned to employees via a shift calendar. A shift is either fixed (has start_time and end_time — end_time earlier than start_time is a valid overnight shift) or flexible (flexible_schedule=true, no fixed times, duration_minutes required instead). Breaks are only allowed on fixed shifts and must fit within the shift's duration.",
	},
	'shifts.delete': {
		riskLevel: 'destructive',
		description:
			'Required permission: `team:shifts.write` Deletes a shift from the account catalog. Assignments already using it are left untouched.',
	},
	'shifts.get': {
		riskLevel: 'read',
		description:
			'Required permission: `team:shifts.read` Returns the full detail of a shift, including its breaks.',
	},
	'shifts.list': {
		riskLevel: 'read',
		description:
			'Required permission: `team:shifts.read` Returns a paginated list of shifts (work schedule templates) in the account catalog, in their summary form. Use GET /api/v2/shifts/{shiftId} for the full detail of a single shift, including its breaks. Results are cursor-paginated: the response includes a `cursor` value and a `has_more` boolean. Pass the `cursor` to the next request to fetch the following page.',
	},
	'shifts.update': {
		riskLevel: 'write',
		description:
			'Required permission: `team:shifts.write` Updates a shift (work schedule template) in the account catalog. Assignments already using this shift are affected: those in NORMAL status (past and future) are automatically recalculated with the new values; MODIFIED or ARCHIVED assignments are left untouched.',
	},
	'tags.create': {
		riskLevel: 'write',
		description:
			'Required permission: `account:tags.write` Creates a new tag in your account.',
	},
	'tags.delete': {
		riskLevel: 'destructive',
		description:
			'Required permission: `account:tags.write` Deletes a tag from your account.',
	},
	'tags.list': {
		riskLevel: 'read',
		description:
			'Required permission: `account:tags.read` Returns the complete list of tags configured in your account. Tags without a stored display name keep their normalized form as name.',
	},
	'tasks.create': {
		riskLevel: 'write',
		description:
			'Required permission: `projects:projects.write` Creates a new task. The response returns the new task `id`.',
	},
	'tasks.delete': {
		riskLevel: 'destructive',
		description:
			'Required permission: `projects:projects.write` Deletes an existing task.',
	},
	'tasks.get': {
		riskLevel: 'read',
		description:
			'Required permission: `projects:projects.read` Returns a single task by its ID.',
	},
	'tasks.list': {
		riskLevel: 'read',
		description:
			'Required permission: `projects:projects.read` Returns a paginated list of tasks. Use `project_id` for the tasks of one project and `text` to search the task name; both filter server-side across every page. Use `status=open` for the tasks still to do: not in a done status and not archived. Requests authenticated as a user also include the private projects that user is a member of; requests made with an API key list public projects only. Results are paginated with `limit` and `cursor` parameters. Default page size is 50, configurable up to 200.',
	},
	'tasks.update': {
		riskLevel: 'write',
		description:
			'Required permission: `projects:projects.write` Updates an existing task.',
	},
	'taxes.getTaxPerCountrySortedKeys': {
		riskLevel: 'read',
		description:
			'Required permission: `accounting:taxes.read` Returns the ordered list of tax keys applicable for a given country and ecommerce section. Combines default country rules with section-specific overrides.',
	},
	'taxes.listTaxes': {
		riskLevel: 'read',
		description:
			'Required permission: `accounting:taxes.read` Returns the complete list of taxes configured in your account. Taxes define the VAT, GST, or other rates applied to document line items. Use this endpoint to discover available tax IDs before creating documents. Each tax includes its percentage rate, type, and applicable region. A signed-in user who can write estimates reads them too, as the estimate editor shows them every tax. API keys still need the scope of this endpoint.',
	},
	'timeOff.approve': {
		riskLevel: 'destructive',
		description:
			'Required permission: `team:time-off.write` Approves a pending time off request (absence, holiday, vacation, sick leave, etc.) and records the review as HR > Absences does. The resolution email to the employee is only sent when the reviewer is also an employee of the account; with an API key it is not sent. Answers 422 when the request is not pending (already approved, rejected or cancelled).',
	},
	'timeOff.create': {
		riskLevel: 'destructive',
		description:
			'Required permission: `team:time-off.write` Creates a new time off request (absence, holiday, vacation, sick leave, etc.) for the specified employee.',
	},
	'timeOff.get': {
		riskLevel: 'read',
		description:
			'Required permission: `team:time-off.read` Returns a single time off request (absence, holiday, vacation, sick leave, etc.) for the specified employee.',
	},
	'timeOff.listAllTimeOffs': {
		riskLevel: 'read',
		description:
			'Required permission: `team:time-off.read` Returns time off requests (absences, holidays, vacations, sick leave, etc.) across all employees in the account, ordered by start date descending. The `start_date_from` / `start_date_to` range is required.',
	},
	'timeOff.listEmployeeTimeOffs': {
		riskLevel: 'read',
		description:
			'Required permission: `team:time-off.read` Returns time off requests (absences, holidays, vacations, sick leave, etc.) for the specified employee, ordered by start date descending. The `start_date_from` / `start_date_to` range is required.',
	},
	'timeOff.reject': {
		riskLevel: 'destructive',
		description:
			'Required permission: `team:time-off.write` Rejects a pending time off request (absence, holiday, vacation, sick leave, etc.) and records the review as HR > Absences does. The resolution email to the employee is only sent when the reviewer is also an employee of the account; with an API key it is not sent. The reason is optional, but the request body must be a JSON object: send `{}` when there is no reason. Answers 422 when the request is not pending (already approved, rejected or cancelled).',
	},
	'timeOff.update': {
		riskLevel: 'destructive',
		description:
			'Required permission: `team:time-off.write` Updates the end date of a time off request (absence, holiday, vacation, sick leave, etc.). Only `end_date` is accepted; all other fields in the body are ignored.',
	},
	'warehouses.create': {
		riskLevel: 'write',
		description:
			"Required permission: `inventory:warehouses.write` Creates a new warehouse in your account. Warehouses are locations where you store inventory — each product's stock is tracked per warehouse. The response returns the new warehouse `id`. The first warehouse created is automatically set as the default.",
	},
	'warehouses.delete': {
		riskLevel: 'destructive',
		description:
			'Required permission: `inventory:warehouses.write` Permanently deletes a warehouse. You cannot delete a warehouse that still holds stock. Transfer all stock to another warehouse before deleting. You also cannot delete the default warehouse.',
	},
	'warehouses.get': {
		riskLevel: 'read',
		description:
			'Required permission: `inventory:warehouses.read` Retrieves the details of a single warehouse by its unique identifier. The response includes the warehouse name, contact information, address, and whether it is the default warehouse.',
	},
	'warehouses.getWarehouseStock': {
		riskLevel: 'read',
		description:
			"Required permission: `inventory:warehouses.read` Returns the stock levels for all products stored in a specific warehouse. The response includes each product's ID, variant ID (if applicable), and current stock quantity. Use this endpoint to audit inventory or synchronize stock with external systems.",
	},
	'warehouses.list': {
		riskLevel: 'read',
		description:
			"Required permission: `inventory:warehouses.read` Returns the list of all warehouses in your account. The response includes each warehouse's name, address, and default status. Unlike document endpoints, warehouses are not paginated — all warehouses are returned in a single response.",
	},
	'warehouses.update': {
		riskLevel: 'write',
		description:
			'Required permission: `inventory:warehouses.write` Updates an existing warehouse. You can change the name, contact information, and address. The default warehouse flag cannot be changed via this endpoint.',
	},
	'waybills.approve': {
		riskLevel: 'destructive',
		description:
			'Required permission: `inventory:shipments.write` Approves the waybill by setting the approval date.',
	},
	'waybills.attachWaybillFile': {
		riskLevel: 'destructive',
		description:
			'Required permission: `inventory:shipments.write` Attaches a file to a waybill. Send the file as `multipart/form-data`. Maximum file size is 10 MB.',
	},
	'waybills.create': {
		riskLevel: 'destructive',
		description:
			'Required permission: `inventory:shipments.write` Creates a new waybill (delivery note) for a contact. Waybills accompany goods during shipment and serve as proof of delivery. They are typically created from a sales order after the goods are ready to ship. You must provide a `contact_id` referring to an existing contact. Include line items in the `items` array. The response returns the new waybill `id`.',
	},
	'waybills.delete': {
		riskLevel: 'destructive',
		description:
			'Required permission: `inventory:shipments.write` Permanently deletes a waybill. This action cannot be undone. The document number will not be reused.',
	},
	'waybills.get': {
		riskLevel: 'read',
		description:
			'Required permission: `inventory:shipments.read` Retrieves the full details of a single waybill by its unique identifier. The response includes line items, shipping tracking information, custom fields, and pipeline stage.',
	},
	'waybills.getWaybillAttachment': {
		riskLevel: 'read',
		description:
			'Required permission: `inventory:shipments.read` Downloads a specific attachment from a waybill. The response contains the raw binary content of the file.',
	},
	'waybills.getWaybillPdf': {
		riskLevel: 'read',
		description:
			'Required permission: `inventory:shipments.read` Downloads the waybill as a PDF file. The response Content-Type is `application/pdf`.',
	},
	'waybills.list': {
		riskLevel: 'read',
		description:
			'Required permission: `inventory:shipments.read` Returns a paginated list of waybills in your account. Results are cursor-paginated: the response includes a `cursor` value and a `has_more` boolean. Pass the `cursor` to the next request to fetch the following page.',
	},
	'waybills.listWaybillAttachments': {
		riskLevel: 'read',
		description:
			'Required permission: `inventory:shipments.read` Returns the list of files attached to a waybill. Each attachment includes its identifier, file name, and size.',
	},
	'waybills.send': {
		riskLevel: 'destructive',
		description:
			"Required permission: `inventory:shipments.write` Sends the waybill by email to the contact, with an optional custom subject and message; without them, the template configured in your account settings is used. Leave `emails` out to send it to the addresses on the document's contact, as the app's send dialog fills them in; if the contact has none, the request is refused.",
	},
	'waybills.setWaybillPipeline': {
		riskLevel: 'destructive',
		description:
			'Required permission: `inventory:shipments.write` Moves the waybill to a specific pipeline stage. You must provide the `pipeline_id` of the target stage.',
	},
	'waybills.update': {
		riskLevel: 'destructive',
		description:
			'Required permission: `inventory:shipments.write` Replaces all mutable fields of an existing waybill. This is a full replacement — any field you omit will be reset to its default value. First fetch the waybill with GET, modify the fields you need, and send back the full object.',
	},
	'waybills.updateWaybillTracking': {
		riskLevel: 'destructive',
		description:
			'Required permission: `inventory:shipments.write` Updates the shipment tracking information for a waybill. It is included when you send the waybill by email. Fields you leave out keep their current value. A known `tracking_key` sets the carrier name automatically. For any other carrier, send `tracking_key` as null together with `tracking_name`.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		description:
			'Required permission: `developers:webhooks.write` Permanently deletes a webhook subscription.',
	},
	'webhooks.disable': {
		riskLevel: 'destructive',
		description:
			'Required permission: `developers:webhooks.write` Disables a webhook subscription, recording who disabled it and why.',
	},
	'webhooks.enable': {
		riskLevel: 'destructive',
		description:
			'Required permission: `developers:webhooks.write` Re-enables a previously disabled webhook.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description:
			'Required permission: `developers:webhooks.read` Retrieves a webhook by its unique identifier.',
	},
	'webhooks.getWebhookEvents': {
		riskLevel: 'read',
		description:
			'Required permission: `developers:webhooks.read` Returns all supported webhook event types grouped by domain.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description:
			'Required permission: `developers:webhooks.read` Returns a paginated list of webhooks for the account.',
	},
	'webhooks.update': {
		riskLevel: 'destructive',
		description:
			'Required permission: `developers:webhooks.write` Updates the URL, events and description of a webhook.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof holdedEndpointsNested>;
