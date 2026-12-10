// One entry per operation in sageintacct-manifest.json, generated from Intacct's published
// API description (https://developer.sage.com/intacct/apis/intacct/1/intacct-openapi). Risk levels follow .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { sageintacctSchemaEntry } from './openapi-schema';
import { createSageIntacctOperation as op } from './operations';

export const sageintacctEndpointsNested = {
	accountsPayable: {
		approveBill: op('accountsPayable.approveBill'),
		approvePayment: op('accountsPayable.approvePayment'),
		approveVendor: op('accountsPayable.approveVendor'),
		confirmPayment: op('accountsPayable.confirmPayment'),
		createAccountLabel: op('accountsPayable.createAccountLabel'),
		createAdjustment: op('accountsPayable.createAdjustment'),
		createAdjustmentLine: op('accountsPayable.createAdjustmentLine'),
		createAdvance: op('accountsPayable.createAdvance'),
		createAdvanceLine: op('accountsPayable.createAdvanceLine'),
		createAmortizationTemplate: op(
			'accountsPayable.createAmortizationTemplate',
		),
		createBill: op('accountsPayable.createBill'),
		createBillLine: op('accountsPayable.createBillLine'),
		createCheckRun: op('accountsPayable.createCheckRun'),
		createJointPayee: op('accountsPayable.createJointPayee'),
		createPayment: op('accountsPayable.createPayment'),
		createRecurringBill: op('accountsPayable.createRecurringBill'),
		createRecurringBillLine: op('accountsPayable.createRecurringBillLine'),
		createSummary: op('accountsPayable.createSummary'),
		createTerm: op('accountsPayable.createTerm'),
		createVendor: op('accountsPayable.createVendor'),
		createVendorAccountNumber: op('accountsPayable.createVendorAccountNumber'),
		createVendorContact: op('accountsPayable.createVendorContact'),
		createVendorEmailTemplate: op('accountsPayable.createVendorEmailTemplate'),
		createVendorGroup: op('accountsPayable.createVendorGroup'),
		createVendorPaymentProvider: op(
			'accountsPayable.createVendorPaymentProvider',
		),
		createVendorType: op('accountsPayable.createVendorType'),
		declineBill: op('accountsPayable.declineBill'),
		declinePayment: op('accountsPayable.declinePayment'),
		declineVendor: op('accountsPayable.declineVendor'),
		deleteAccountLabel: op('accountsPayable.deleteAccountLabel'),
		deleteAdjustment: op('accountsPayable.deleteAdjustment'),
		deleteAdjustmentLine: op('accountsPayable.deleteAdjustmentLine'),
		deleteAdvance: op('accountsPayable.deleteAdvance'),
		deleteAdvanceLine: op('accountsPayable.deleteAdvanceLine'),
		deleteAmortizationTemplate: op(
			'accountsPayable.deleteAmortizationTemplate',
		),
		deleteBill: op('accountsPayable.deleteBill'),
		deleteBillLine: op('accountsPayable.deleteBillLine'),
		deleteCheckRun: op('accountsPayable.deleteCheckRun'),
		deleteJointPayee: op('accountsPayable.deleteJointPayee'),
		deletePayment: op('accountsPayable.deletePayment'),
		deleteRecurringBill: op('accountsPayable.deleteRecurringBill'),
		deleteRecurringBillLine: op('accountsPayable.deleteRecurringBillLine'),
		deleteSummary: op('accountsPayable.deleteSummary'),
		deleteTerm: op('accountsPayable.deleteTerm'),
		deleteVendor: op('accountsPayable.deleteVendor'),
		deleteVendorAccountNumber: op('accountsPayable.deleteVendorAccountNumber'),
		deleteVendorContact: op('accountsPayable.deleteVendorContact'),
		deleteVendorEmailTemplate: op('accountsPayable.deleteVendorEmailTemplate'),
		deleteVendorGroup: op('accountsPayable.deleteVendorGroup'),
		deleteVendorType: op('accountsPayable.deleteVendorType'),
		getAccountLabel: op('accountsPayable.getAccountLabel'),
		getAdjustment: op('accountsPayable.getAdjustment'),
		getAdjustmentLine: op('accountsPayable.getAdjustmentLine'),
		getAdjustmentSummary: op('accountsPayable.getAdjustmentSummary'),
		getAdjustmentTaxEntry: op('accountsPayable.getAdjustmentTaxEntry'),
		getAdvance: op('accountsPayable.getAdvance'),
		getAdvanceLine: op('accountsPayable.getAdvanceLine'),
		getAmortizationTemplate: op('accountsPayable.getAmortizationTemplate'),
		getBill: op('accountsPayable.getBill'),
		getBillLine: op('accountsPayable.getBillLine'),
		getBillSummary: op('accountsPayable.getBillSummary'),
		getBillTaxEntry: op('accountsPayable.getBillTaxEntry'),
		getCheckRun: op('accountsPayable.getCheckRun'),
		getJointPayee: op('accountsPayable.getJointPayee'),
		getPayment: op('accountsPayable.getPayment'),
		getPaymentDetail: op('accountsPayable.getPaymentDetail'),
		getPaymentLine: op('accountsPayable.getPaymentLine'),
		getRecurringBill: op('accountsPayable.getRecurringBill'),
		getRecurringBillLine: op('accountsPayable.getRecurringBillLine'),
		getRecurringBillTaxEntry: op('accountsPayable.getRecurringBillTaxEntry'),
		getSummary: op('accountsPayable.getSummary'),
		getTerm: op('accountsPayable.getTerm'),
		getVendor: op('accountsPayable.getVendor'),
		getVendorAccountNumber: op('accountsPayable.getVendorAccountNumber'),
		getVendorBankFileSetup: op('accountsPayable.getVendorBankFileSetup'),
		getVendorContact: op('accountsPayable.getVendorContact'),
		getVendorEmailTemplate: op('accountsPayable.getVendorEmailTemplate'),
		getVendorGroup: op('accountsPayable.getVendorGroup'),
		getVendorPaymentProvider: op('accountsPayable.getVendorPaymentProvider'),
		getVendorRestrictedDepartment: op(
			'accountsPayable.getVendorRestrictedDepartment',
		),
		getVendorRestrictedLocation: op(
			'accountsPayable.getVendorRestrictedLocation',
		),
		getVendorTotal: op('accountsPayable.getVendorTotal'),
		getVendorType: op('accountsPayable.getVendorType'),
		listAccountLabels: op('accountsPayable.listAccountLabels'),
		listAdjustmentLines: op('accountsPayable.listAdjustmentLines'),
		listAdjustmentSummaries: op('accountsPayable.listAdjustmentSummaries'),
		listAdjustmentTaxEntries: op('accountsPayable.listAdjustmentTaxEntries'),
		listAdjustments: op('accountsPayable.listAdjustments'),
		listAdvanceLines: op('accountsPayable.listAdvanceLines'),
		listAdvances: op('accountsPayable.listAdvances'),
		listAmortizationTemplates: op('accountsPayable.listAmortizationTemplates'),
		listBillLines: op('accountsPayable.listBillLines'),
		listBillSummaries: op('accountsPayable.listBillSummaries'),
		listBillTaxEntries: op('accountsPayable.listBillTaxEntries'),
		listBills: op('accountsPayable.listBills'),
		listCheckRuns: op('accountsPayable.listCheckRuns'),
		listJointPayees: op('accountsPayable.listJointPayees'),
		listPaymentDetails: op('accountsPayable.listPaymentDetails'),
		listPaymentLines: op('accountsPayable.listPaymentLines'),
		listPayments: op('accountsPayable.listPayments'),
		listRecurringBillLines: op('accountsPayable.listRecurringBillLines'),
		listRecurringBillTaxEntries: op(
			'accountsPayable.listRecurringBillTaxEntries',
		),
		listRecurringBills: op('accountsPayable.listRecurringBills'),
		listSummaries: op('accountsPayable.listSummaries'),
		listTerms: op('accountsPayable.listTerms'),
		listVendorAccountNumbers: op('accountsPayable.listVendorAccountNumbers'),
		listVendorBankFileSetups: op('accountsPayable.listVendorBankFileSetups'),
		listVendorContacts: op('accountsPayable.listVendorContacts'),
		listVendorEmailTemplates: op('accountsPayable.listVendorEmailTemplates'),
		listVendorGroups: op('accountsPayable.listVendorGroups'),
		listVendorPaymentProviders: op(
			'accountsPayable.listVendorPaymentProviders',
		),
		listVendorRestrictedDepartments: op(
			'accountsPayable.listVendorRestrictedDepartments',
		),
		listVendorRestrictedLocations: op(
			'accountsPayable.listVendorRestrictedLocations',
		),
		listVendorTotals: op('accountsPayable.listVendorTotals'),
		listVendorTypes: op('accountsPayable.listVendorTypes'),
		listVendors: op('accountsPayable.listVendors'),
		printPayment: op('accountsPayable.printPayment'),
		recallBill: op('accountsPayable.recallBill'),
		releaseBillLine: op('accountsPayable.releaseBillLine'),
		reverseAdjustment: op('accountsPayable.reverseAdjustment'),
		reverseAdvance: op('accountsPayable.reverseAdvance'),
		reverseBill: op('accountsPayable.reverseBill'),
		reversePayment: op('accountsPayable.reversePayment'),
		submitAdjustment: op('accountsPayable.submitAdjustment'),
		submitAdvance: op('accountsPayable.submitAdvance'),
		submitBill: op('accountsPayable.submitBill'),
		submitPayment: op('accountsPayable.submitPayment'),
		updateAccountLabel: op('accountsPayable.updateAccountLabel'),
		updateAdjustment: op('accountsPayable.updateAdjustment'),
		updateAdjustmentLine: op('accountsPayable.updateAdjustmentLine'),
		updateAdvance: op('accountsPayable.updateAdvance'),
		updateAdvanceLine: op('accountsPayable.updateAdvanceLine'),
		updateAmortizationTemplate: op(
			'accountsPayable.updateAmortizationTemplate',
		),
		updateBill: op('accountsPayable.updateBill'),
		updateBillLine: op('accountsPayable.updateBillLine'),
		updateCheckRun: op('accountsPayable.updateCheckRun'),
		updateJointPayee: op('accountsPayable.updateJointPayee'),
		updatePayment: op('accountsPayable.updatePayment'),
		updateRecurringBill: op('accountsPayable.updateRecurringBill'),
		updateRecurringBillLine: op('accountsPayable.updateRecurringBillLine'),
		updateSummary: op('accountsPayable.updateSummary'),
		updateTerm: op('accountsPayable.updateTerm'),
		updateVendor: op('accountsPayable.updateVendor'),
		updateVendorAccountNumber: op('accountsPayable.updateVendorAccountNumber'),
		updateVendorContact: op('accountsPayable.updateVendorContact'),
		updateVendorEmailTemplate: op('accountsPayable.updateVendorEmailTemplate'),
		updateVendorGroup: op('accountsPayable.updateVendorGroup'),
		updateVendorPaymentProvider: op(
			'accountsPayable.updateVendorPaymentProvider',
		),
		updateVendorType: op('accountsPayable.updateVendorType'),
	},
	accountsReceivable: {
		createAccountLabel: op('accountsReceivable.createAccountLabel'),
		createAdjustment: op('accountsReceivable.createAdjustment'),
		createAdjustmentLine: op('accountsReceivable.createAdjustmentLine'),
		createAdvance: op('accountsReceivable.createAdvance'),
		createAdvanceLine: op('accountsReceivable.createAdvanceLine'),
		createBillbackTemplate: op('accountsReceivable.createBillbackTemplate'),
		createBillbackTemplateLine: op(
			'accountsReceivable.createBillbackTemplateLine',
		),
		createCustomer: op('accountsReceivable.createCustomer'),
		createCustomerEmailTemplate: op(
			'accountsReceivable.createCustomerEmailTemplate',
		),
		createCustomerGroup: op('accountsReceivable.createCustomerGroup'),
		createCustomerItemCrossReference: op(
			'accountsReceivable.createCustomerItemCrossReference',
		),
		createCustomerMessage: op('accountsReceivable.createCustomerMessage'),
		createCustomerRefund: op('accountsReceivable.createCustomerRefund'),
		createCustomerType: op('accountsReceivable.createCustomerType'),
		createDunningLevel: op('accountsReceivable.createDunningLevel'),
		createDunningNotice: op('accountsReceivable.createDunningNotice'),
		createInvoice: op('accountsReceivable.createInvoice'),
		createInvoiceLine: op('accountsReceivable.createInvoiceLine'),
		createManualDeposit: op('accountsReceivable.createManualDeposit'),
		createPayment: op('accountsReceivable.createPayment'),
		createPaymentSummary: op('accountsReceivable.createPaymentSummary'),
		createRecurringInvoice: op('accountsReceivable.createRecurringInvoice'),
		createRecurringInvoiceLine: op(
			'accountsReceivable.createRecurringInvoiceLine',
		),
		createRevenueRecognitionTemplate: op(
			'accountsReceivable.createRevenueRecognitionTemplate',
		),
		createShippingMethod: op('accountsReceivable.createShippingMethod'),
		createSummary: op('accountsReceivable.createSummary'),
		createTerm: op('accountsReceivable.createTerm'),
		createTerritory: op('accountsReceivable.createTerritory'),
		createTerritoryGroup: op('accountsReceivable.createTerritoryGroup'),
		deleteAccountLabel: op('accountsReceivable.deleteAccountLabel'),
		deleteAdjustment: op('accountsReceivable.deleteAdjustment'),
		deleteAdjustmentLine: op('accountsReceivable.deleteAdjustmentLine'),
		deleteAdvance: op('accountsReceivable.deleteAdvance'),
		deleteBillbackTemplate: op('accountsReceivable.deleteBillbackTemplate'),
		deleteBillbackTemplateLine: op(
			'accountsReceivable.deleteBillbackTemplateLine',
		),
		deleteCustomer: op('accountsReceivable.deleteCustomer'),
		deleteCustomerEmailTemplate: op(
			'accountsReceivable.deleteCustomerEmailTemplate',
		),
		deleteCustomerGroup: op('accountsReceivable.deleteCustomerGroup'),
		deleteCustomerItemCrossReference: op(
			'accountsReceivable.deleteCustomerItemCrossReference',
		),
		deleteCustomerRefund: op('accountsReceivable.deleteCustomerRefund'),
		deleteCustomerType: op('accountsReceivable.deleteCustomerType'),
		deleteDunningLevel: op('accountsReceivable.deleteDunningLevel'),
		deleteInvoice: op('accountsReceivable.deleteInvoice'),
		deleteInvoiceLine: op('accountsReceivable.deleteInvoiceLine'),
		deletePayment: op('accountsReceivable.deletePayment'),
		deletePaymentSummary: op('accountsReceivable.deletePaymentSummary'),
		deleteRecurringInvoice: op('accountsReceivable.deleteRecurringInvoice'),
		deleteRecurringInvoiceLine: op(
			'accountsReceivable.deleteRecurringInvoiceLine',
		),
		deleteRevenueRecognitionTemplate: op(
			'accountsReceivable.deleteRevenueRecognitionTemplate',
		),
		deleteShippingMethod: op('accountsReceivable.deleteShippingMethod'),
		deleteSummary: op('accountsReceivable.deleteSummary'),
		deleteTerm: op('accountsReceivable.deleteTerm'),
		deleteTerritory: op('accountsReceivable.deleteTerritory'),
		deleteTerritoryGroup: op('accountsReceivable.deleteTerritoryGroup'),
		generatePdfInvoice: op('accountsReceivable.generatePdfInvoice'),
		getAccountLabel: op('accountsReceivable.getAccountLabel'),
		getAdjustment: op('accountsReceivable.getAdjustment'),
		getAdjustmentLine: op('accountsReceivable.getAdjustmentLine'),
		getAdjustmentTaxEntry: op('accountsReceivable.getAdjustmentTaxEntry'),
		getAdvance: op('accountsReceivable.getAdvance'),
		getAdvanceLine: op('accountsReceivable.getAdvanceLine'),
		getBillbackTemplate: op('accountsReceivable.getBillbackTemplate'),
		getBillbackTemplateLine: op('accountsReceivable.getBillbackTemplateLine'),
		getCustomer: op('accountsReceivable.getCustomer'),
		getCustomerContact: op('accountsReceivable.getCustomerContact'),
		getCustomerElectronicPayment: op(
			'accountsReceivable.getCustomerElectronicPayment',
		),
		getCustomerEmailTemplate: op('accountsReceivable.getCustomerEmailTemplate'),
		getCustomerGroup: op('accountsReceivable.getCustomerGroup'),
		getCustomerItemCrossReference: op(
			'accountsReceivable.getCustomerItemCrossReference',
		),
		getCustomerMessage: op('accountsReceivable.getCustomerMessage'),
		getCustomerRefund: op('accountsReceivable.getCustomerRefund'),
		getCustomerRefundDetail: op('accountsReceivable.getCustomerRefundDetail'),
		getCustomerRefundLine: op('accountsReceivable.getCustomerRefundLine'),
		getCustomerRestrictedDepartment: op(
			'accountsReceivable.getCustomerRestrictedDepartment',
		),
		getCustomerRestrictedLocation: op(
			'accountsReceivable.getCustomerRestrictedLocation',
		),
		getCustomerTotal: op('accountsReceivable.getCustomerTotal'),
		getCustomerType: op('accountsReceivable.getCustomerType'),
		getDeliveryHistory: op('accountsReceivable.getDeliveryHistory'),
		getDunningCustomer: op('accountsReceivable.getDunningCustomer'),
		getDunningInvoice: op('accountsReceivable.getDunningInvoice'),
		getDunningLevel: op('accountsReceivable.getDunningLevel'),
		getDunningNotice: op('accountsReceivable.getDunningNotice'),
		getInvoice: op('accountsReceivable.getInvoice'),
		getInvoiceLine: op('accountsReceivable.getInvoiceLine'),
		getInvoiceSummary: op('accountsReceivable.getInvoiceSummary'),
		getInvoiceTaxEntry: op('accountsReceivable.getInvoiceTaxEntry'),
		getManualDeposit: op('accountsReceivable.getManualDeposit'),
		getManualDepositLine: op('accountsReceivable.getManualDepositLine'),
		getManualDepositSummary: op('accountsReceivable.getManualDepositSummary'),
		getPayment: op('accountsReceivable.getPayment'),
		getPaymentDetail: op('accountsReceivable.getPaymentDetail'),
		getPaymentLine: op('accountsReceivable.getPaymentLine'),
		getPaymentSummary: op('accountsReceivable.getPaymentSummary'),
		getRecurringInvoice: op('accountsReceivable.getRecurringInvoice'),
		getRecurringInvoiceLine: op('accountsReceivable.getRecurringInvoiceLine'),
		getRecurringInvoiceTaxEntry: op(
			'accountsReceivable.getRecurringInvoiceTaxEntry',
		),
		getRevenueRecognitionTemplate: op(
			'accountsReceivable.getRevenueRecognitionTemplate',
		),
		getShippingMethod: op('accountsReceivable.getShippingMethod'),
		getSummary: op('accountsReceivable.getSummary'),
		getTerm: op('accountsReceivable.getTerm'),
		getTerritory: op('accountsReceivable.getTerritory'),
		getTerritoryGroup: op('accountsReceivable.getTerritoryGroup'),
		listAccountLabels: op('accountsReceivable.listAccountLabels'),
		listAdjustmentLines: op('accountsReceivable.listAdjustmentLines'),
		listAdjustmentTaxEntries: op('accountsReceivable.listAdjustmentTaxEntries'),
		listAdjustments: op('accountsReceivable.listAdjustments'),
		listAdvanceLines: op('accountsReceivable.listAdvanceLines'),
		listAdvances: op('accountsReceivable.listAdvances'),
		listBillbackTemplateLines: op(
			'accountsReceivable.listBillbackTemplateLines',
		),
		listBillbackTemplates: op('accountsReceivable.listBillbackTemplates'),
		listCustomerContacts: op('accountsReceivable.listCustomerContacts'),
		listCustomerElectronicPayments: op(
			'accountsReceivable.listCustomerElectronicPayments',
		),
		listCustomerEmailTemplates: op(
			'accountsReceivable.listCustomerEmailTemplates',
		),
		listCustomerGroups: op('accountsReceivable.listCustomerGroups'),
		listCustomerItemCrossReferences: op(
			'accountsReceivable.listCustomerItemCrossReferences',
		),
		listCustomerMessages: op('accountsReceivable.listCustomerMessages'),
		listCustomerRefundDetails: op(
			'accountsReceivable.listCustomerRefundDetails',
		),
		listCustomerRefundLines: op('accountsReceivable.listCustomerRefundLines'),
		listCustomerRefunds: op('accountsReceivable.listCustomerRefunds'),
		listCustomerRestrictedDepartments: op(
			'accountsReceivable.listCustomerRestrictedDepartments',
		),
		listCustomerRestrictedLocations: op(
			'accountsReceivable.listCustomerRestrictedLocations',
		),
		listCustomerTotals: op('accountsReceivable.listCustomerTotals'),
		listCustomerTypes: op('accountsReceivable.listCustomerTypes'),
		listCustomers: op('accountsReceivable.listCustomers'),
		listDeliveryHistories: op('accountsReceivable.listDeliveryHistories'),
		listDunningCustomers: op('accountsReceivable.listDunningCustomers'),
		listDunningInvoices: op('accountsReceivable.listDunningInvoices'),
		listDunningLevels: op('accountsReceivable.listDunningLevels'),
		listDunningNotices: op('accountsReceivable.listDunningNotices'),
		listInvoiceLines: op('accountsReceivable.listInvoiceLines'),
		listInvoiceSummaries: op('accountsReceivable.listInvoiceSummaries'),
		listInvoiceTaxEntries: op('accountsReceivable.listInvoiceTaxEntries'),
		listInvoices: op('accountsReceivable.listInvoices'),
		listManualDepositLines: op('accountsReceivable.listManualDepositLines'),
		listManualDepositSummaries: op(
			'accountsReceivable.listManualDepositSummaries',
		),
		listManualDeposits: op('accountsReceivable.listManualDeposits'),
		listPaymentDetails: op('accountsReceivable.listPaymentDetails'),
		listPaymentLines: op('accountsReceivable.listPaymentLines'),
		listPaymentSummaries: op('accountsReceivable.listPaymentSummaries'),
		listPayments: op('accountsReceivable.listPayments'),
		listRecurringInvoiceLines: op(
			'accountsReceivable.listRecurringInvoiceLines',
		),
		listRecurringInvoiceTaxEntries: op(
			'accountsReceivable.listRecurringInvoiceTaxEntries',
		),
		listRecurringInvoices: op('accountsReceivable.listRecurringInvoices'),
		listRevenueRecognitionTemplates: op(
			'accountsReceivable.listRevenueRecognitionTemplates',
		),
		listShippingMethods: op('accountsReceivable.listShippingMethods'),
		listSummaries: op('accountsReceivable.listSummaries'),
		listTerms: op('accountsReceivable.listTerms'),
		listTerritories: op('accountsReceivable.listTerritories'),
		listTerritoryGroups: op('accountsReceivable.listTerritoryGroups'),
		reclassifyAdjustment: op('accountsReceivable.reclassifyAdjustment'),
		reclassifyInvoice: op('accountsReceivable.reclassifyInvoice'),
		reverseAdjustment: op('accountsReceivable.reverseAdjustment'),
		reverseAdvance: op('accountsReceivable.reverseAdvance'),
		reverseCustomerRefund: op('accountsReceivable.reverseCustomerRefund'),
		reverseInvoice: op('accountsReceivable.reverseInvoice'),
		reversePayment: op('accountsReceivable.reversePayment'),
		submitAdjustment: op('accountsReceivable.submitAdjustment'),
		submitAdvance: op('accountsReceivable.submitAdvance'),
		submitCustomerRefund: op('accountsReceivable.submitCustomerRefund'),
		submitInvoice: op('accountsReceivable.submitInvoice'),
		submitPayment: op('accountsReceivable.submitPayment'),
		updateAccountLabel: op('accountsReceivable.updateAccountLabel'),
		updateAdjustment: op('accountsReceivable.updateAdjustment'),
		updateAdjustmentLine: op('accountsReceivable.updateAdjustmentLine'),
		updateAdvance: op('accountsReceivable.updateAdvance'),
		updateAdvanceLine: op('accountsReceivable.updateAdvanceLine'),
		updateBillbackTemplate: op('accountsReceivable.updateBillbackTemplate'),
		updateBillbackTemplateLine: op(
			'accountsReceivable.updateBillbackTemplateLine',
		),
		updateCustomer: op('accountsReceivable.updateCustomer'),
		updateCustomerEmailTemplate: op(
			'accountsReceivable.updateCustomerEmailTemplate',
		),
		updateCustomerGroup: op('accountsReceivable.updateCustomerGroup'),
		updateCustomerItemCrossReference: op(
			'accountsReceivable.updateCustomerItemCrossReference',
		),
		updateCustomerMessage: op('accountsReceivable.updateCustomerMessage'),
		updateCustomerRefund: op('accountsReceivable.updateCustomerRefund'),
		updateCustomerType: op('accountsReceivable.updateCustomerType'),
		updateDunningLevel: op('accountsReceivable.updateDunningLevel'),
		updateInvoice: op('accountsReceivable.updateInvoice'),
		updateInvoiceLine: op('accountsReceivable.updateInvoiceLine'),
		updatePaymentSummary: op('accountsReceivable.updatePaymentSummary'),
		updateRecurringInvoice: op('accountsReceivable.updateRecurringInvoice'),
		updateRecurringInvoiceLine: op(
			'accountsReceivable.updateRecurringInvoiceLine',
		),
		updateRevenueRecognitionTemplate: op(
			'accountsReceivable.updateRevenueRecognitionTemplate',
		),
		updateShippingMethod: op('accountsReceivable.updateShippingMethod'),
		updateSummary: op('accountsReceivable.updateSummary'),
		updateTerm: op('accountsReceivable.updateTerm'),
		updateTerritory: op('accountsReceivable.updateTerritory'),
		updateTerritoryGroup: op('accountsReceivable.updateTerritoryGroup'),
	},
	bulk: {
		createJob: op('bulk.createJob'),
		getJobStatus: op('bulk.getJobStatus'),
	},
	cashManagement: {
		assignCustomerBankTransaction: op(
			'cashManagement.assignCustomerBankTransaction',
		),
		createArAdvanceTxnTemplate: op('cashManagement.createArAdvanceTxnTemplate'),
		createBankFee: op('cashManagement.createBankFee'),
		createBankFeed: op('cashManagement.createBankFeed'),
		createBankReconciliation: op('cashManagement.createBankReconciliation'),
		createBankTxnAssignmentRule: op(
			'cashManagement.createBankTxnAssignmentRule',
		),
		createBankTxnRule: op('cashManagement.createBankTxnRule'),
		createBankTxnRuleSet: op('cashManagement.createBankTxnRuleSet'),
		createBankTxnRuleSetRunLog: op('cashManagement.createBankTxnRuleSetRunLog'),
		createCheckingAccount: op('cashManagement.createCheckingAccount'),
		createCreditCardAccount: op('cashManagement.createCreditCardAccount'),
		createCreditCardFee: op('cashManagement.createCreditCardFee'),
		createCreditCardReconciliation: op(
			'cashManagement.createCreditCardReconciliation',
		),
		createCreditCardTxn: op('cashManagement.createCreditCardTxn'),
		createCreditCardTxnTemplate: op(
			'cashManagement.createCreditCardTxnTemplate',
		),
		createDeposit: op('cashManagement.createDeposit'),
		createFinancialInstitution: op('cashManagement.createFinancialInstitution'),
		createFundsTransfer: op('cashManagement.createFundsTransfer'),
		createJournalEntryTemplate: op('cashManagement.createJournalEntryTemplate'),
		createOtherReceipt: op('cashManagement.createOtherReceipt'),
		createPaymentProviderBankAccount: op(
			'cashManagement.createPaymentProviderBankAccount',
		),
		createReceivedPayment: op('cashManagement.createReceivedPayment'),
		createSavingsAccount: op('cashManagement.createSavingsAccount'),
		deleteArAdvanceTxnTemplate: op('cashManagement.deleteArAdvanceTxnTemplate'),
		deleteBankFeed: op('cashManagement.deleteBankFeed'),
		deleteBankFile: op('cashManagement.deleteBankFile'),
		deleteBankTxnAssignmentRule: op(
			'cashManagement.deleteBankTxnAssignmentRule',
		),
		deleteBankTxnRule: op('cashManagement.deleteBankTxnRule'),
		deleteBankTxnRuleMap: op('cashManagement.deleteBankTxnRuleMap'),
		deleteBankTxnRuleSet: op('cashManagement.deleteBankTxnRuleSet'),
		deleteCheckingAccount: op('cashManagement.deleteCheckingAccount'),
		deleteCreditCardAccount: op('cashManagement.deleteCreditCardAccount'),
		deleteCreditCardReconciliation: op(
			'cashManagement.deleteCreditCardReconciliation',
		),
		deleteCreditCardTxn: op('cashManagement.deleteCreditCardTxn'),
		deleteCreditCardTxnTemplate: op(
			'cashManagement.deleteCreditCardTxnTemplate',
		),
		deleteFinancialInstitution: op('cashManagement.deleteFinancialInstitution'),
		deleteJournalEntryTemplate: op('cashManagement.deleteJournalEntryTemplate'),
		deleteOtherReceipt: op('cashManagement.deleteOtherReceipt'),
		deleteSavingsAccount: op('cashManagement.deleteSavingsAccount'),
		generateBankFile: op('cashManagement.generateBankFile'),
		getArAdvanceTxnLineTemplate: op(
			'cashManagement.getArAdvanceTxnLineTemplate',
		),
		getArAdvanceTxnTemplate: op('cashManagement.getArAdvanceTxnTemplate'),
		getBankAccount: op('cashManagement.getBankAccount'),
		getBankFee: op('cashManagement.getBankFee'),
		getBankFeeLine: op('cashManagement.getBankFeeLine'),
		getBankFeeTaxEntry: op('cashManagement.getBankFeeTaxEntry'),
		getBankFeed: op('cashManagement.getBankFeed'),
		getBankFile: op('cashManagement.getBankFile'),
		getBankFileDetail: op('cashManagement.getBankFileDetail'),
		getBankReconciliation: op('cashManagement.getBankReconciliation'),
		getBankReconciliationRecord: op(
			'cashManagement.getBankReconciliationRecord',
		),
		getBankTransaction: op('cashManagement.getBankTransaction'),
		getBankTxnAssignmentRule: op('cashManagement.getBankTxnAssignmentRule'),
		getBankTxnAssignmentRuleFilter: op(
			'cashManagement.getBankTxnAssignmentRuleFilter',
		),
		getBankTxnRule: op('cashManagement.getBankTxnRule'),
		getBankTxnRuleFilter: op('cashManagement.getBankTxnRuleFilter'),
		getBankTxnRuleGroup: op('cashManagement.getBankTxnRuleGroup'),
		getBankTxnRuleMap: op('cashManagement.getBankTxnRuleMap'),
		getBankTxnRuleMatch: op('cashManagement.getBankTxnRuleMatch'),
		getBankTxnRuleSet: op('cashManagement.getBankTxnRuleSet'),
		getBankTxnRuleSetRunDetail: op('cashManagement.getBankTxnRuleSetRunDetail'),
		getBankTxnRuleSetRunLog: op('cashManagement.getBankTxnRuleSetRunLog'),
		getCheckingAccount: op('cashManagement.getCheckingAccount'),
		getCreditCardAccount: op('cashManagement.getCreditCardAccount'),
		getCreditCardFee: op('cashManagement.getCreditCardFee'),
		getCreditCardFeeLine: op('cashManagement.getCreditCardFeeLine'),
		getCreditCardFeeTaxEntry: op('cashManagement.getCreditCardFeeTaxEntry'),
		getCreditCardReconciliation: op(
			'cashManagement.getCreditCardReconciliation',
		),
		getCreditCardReconciliationRecord: op(
			'cashManagement.getCreditCardReconciliationRecord',
		),
		getCreditCardTxn: op('cashManagement.getCreditCardTxn'),
		getCreditCardTxnLine: op('cashManagement.getCreditCardTxnLine'),
		getCreditCardTxnLineTemplate: op(
			'cashManagement.getCreditCardTxnLineTemplate',
		),
		getCreditCardTxnTaxEntry: op('cashManagement.getCreditCardTxnTaxEntry'),
		getCreditCardTxnTemplate: op('cashManagement.getCreditCardTxnTemplate'),
		getDeposit: op('cashManagement.getDeposit'),
		getDepositDetail: op('cashManagement.getDepositDetail'),
		getDepositLine: op('cashManagement.getDepositLine'),
		getFinancialInstitution: op('cashManagement.getFinancialInstitution'),
		getFundsTransfer: op('cashManagement.getFundsTransfer'),
		getFundsTransferLine: op('cashManagement.getFundsTransferLine'),
		getInitialOpenItem: op('cashManagement.getInitialOpenItem'),
		getJournalEntryLineTemplate: op(
			'cashManagement.getJournalEntryLineTemplate',
		),
		getJournalEntryTemplate: op('cashManagement.getJournalEntryTemplate'),
		getOtherReceipt: op('cashManagement.getOtherReceipt'),
		getOtherReceiptLine: op('cashManagement.getOtherReceiptLine'),
		getOtherReceiptTaxEntry: op('cashManagement.getOtherReceiptTaxEntry'),
		getPaymentProvider: op('cashManagement.getPaymentProvider'),
		getPaymentProviderBankAccount: op(
			'cashManagement.getPaymentProviderBankAccount',
		),
		getProviderPaymentMethod: op('cashManagement.getProviderPaymentMethod'),
		getReceivedPayment: op('cashManagement.getReceivedPayment'),
		getReceivedPaymentLine: op('cashManagement.getReceivedPaymentLine'),
		getReconciliationSourceRecord: op(
			'cashManagement.getReconciliationSourceRecord',
		),
		getSavingsAccount: op('cashManagement.getSavingsAccount'),
		getUndepositedFund: op('cashManagement.getUndepositedFund'),
		ignoreBankTransaction: op('cashManagement.ignoreBankTransaction'),
		listArAdvanceTxnLineTemplates: op(
			'cashManagement.listArAdvanceTxnLineTemplates',
		),
		listArAdvanceTxnTemplates: op('cashManagement.listArAdvanceTxnTemplates'),
		listBankAccounts: op('cashManagement.listBankAccounts'),
		listBankFeeLines: op('cashManagement.listBankFeeLines'),
		listBankFeeTaxEntries: op('cashManagement.listBankFeeTaxEntries'),
		listBankFeeds: op('cashManagement.listBankFeeds'),
		listBankFees: op('cashManagement.listBankFees'),
		listBankFileDetails: op('cashManagement.listBankFileDetails'),
		listBankFiles: op('cashManagement.listBankFiles'),
		listBankReconciliationRecords: op(
			'cashManagement.listBankReconciliationRecords',
		),
		listBankReconciliations: op('cashManagement.listBankReconciliations'),
		listBankTransactions: op('cashManagement.listBankTransactions'),
		listBankTxnAssignmentRuleFilters: op(
			'cashManagement.listBankTxnAssignmentRuleFilters',
		),
		listBankTxnAssignmentRules: op('cashManagement.listBankTxnAssignmentRules'),
		listBankTxnRuleFilters: op('cashManagement.listBankTxnRuleFilters'),
		listBankTxnRuleGroups: op('cashManagement.listBankTxnRuleGroups'),
		listBankTxnRuleMaps: op('cashManagement.listBankTxnRuleMaps'),
		listBankTxnRuleMatches: op('cashManagement.listBankTxnRuleMatches'),
		listBankTxnRuleSetRunDetails: op(
			'cashManagement.listBankTxnRuleSetRunDetails',
		),
		listBankTxnRuleSetRunLogs: op('cashManagement.listBankTxnRuleSetRunLogs'),
		listBankTxnRuleSets: op('cashManagement.listBankTxnRuleSets'),
		listBankTxnRules: op('cashManagement.listBankTxnRules'),
		listCheckingAccounts: op('cashManagement.listCheckingAccounts'),
		listCreditCardAccounts: op('cashManagement.listCreditCardAccounts'),
		listCreditCardFeeLines: op('cashManagement.listCreditCardFeeLines'),
		listCreditCardFeeTaxEntries: op(
			'cashManagement.listCreditCardFeeTaxEntries',
		),
		listCreditCardFees: op('cashManagement.listCreditCardFees'),
		listCreditCardReconciliationRecords: op(
			'cashManagement.listCreditCardReconciliationRecords',
		),
		listCreditCardReconciliations: op(
			'cashManagement.listCreditCardReconciliations',
		),
		listCreditCardTxnLineTemplates: op(
			'cashManagement.listCreditCardTxnLineTemplates',
		),
		listCreditCardTxnLines: op('cashManagement.listCreditCardTxnLines'),
		listCreditCardTxnTaxEntries: op(
			'cashManagement.listCreditCardTxnTaxEntries',
		),
		listCreditCardTxnTemplates: op('cashManagement.listCreditCardTxnTemplates'),
		listCreditCardTxns: op('cashManagement.listCreditCardTxns'),
		listDepositDetails: op('cashManagement.listDepositDetails'),
		listDepositLines: op('cashManagement.listDepositLines'),
		listDeposits: op('cashManagement.listDeposits'),
		listFinancialInstitutions: op('cashManagement.listFinancialInstitutions'),
		listFundsTransferLines: op('cashManagement.listFundsTransferLines'),
		listFundsTransfers: op('cashManagement.listFundsTransfers'),
		listInitialOpenItems: op('cashManagement.listInitialOpenItems'),
		listJournalEntryLineTemplates: op(
			'cashManagement.listJournalEntryLineTemplates',
		),
		listJournalEntryTemplates: op('cashManagement.listJournalEntryTemplates'),
		listOtherReceiptLines: op('cashManagement.listOtherReceiptLines'),
		listOtherReceiptTaxEntries: op('cashManagement.listOtherReceiptTaxEntries'),
		listOtherReceipts: op('cashManagement.listOtherReceipts'),
		listPaymentProviderBankAccounts: op(
			'cashManagement.listPaymentProviderBankAccounts',
		),
		listPaymentProviders: op('cashManagement.listPaymentProviders'),
		listProviderPaymentMethods: op('cashManagement.listProviderPaymentMethods'),
		listReceivedPaymentLines: op('cashManagement.listReceivedPaymentLines'),
		listReceivedPayments: op('cashManagement.listReceivedPayments'),
		listReconciliationSourceRecords: op(
			'cashManagement.listReconciliationSourceRecords',
		),
		listSavingsAccounts: op('cashManagement.listSavingsAccounts'),
		listUndepositedFunds: op('cashManagement.listUndepositedFunds'),
		reopenBankReconciliation: op('cashManagement.reopenBankReconciliation'),
		reopenCreditCardReconciliation: op(
			'cashManagement.reopenCreditCardReconciliation',
		),
		reverseBankFee: op('cashManagement.reverseBankFee'),
		reverseCreditCardFee: op('cashManagement.reverseCreditCardFee'),
		reverseCreditCardTxn: op('cashManagement.reverseCreditCardTxn'),
		reverseDeposit: op('cashManagement.reverseDeposit'),
		reverseFundsTransfer: op('cashManagement.reverseFundsTransfer'),
		reverseOtherReceipt: op('cashManagement.reverseOtherReceipt'),
		stopIgnoringBankTransaction: op(
			'cashManagement.stopIgnoringBankTransaction',
		),
		updateArAdvanceTxnTemplate: op('cashManagement.updateArAdvanceTxnTemplate'),
		updateBankFee: op('cashManagement.updateBankFee'),
		updateBankTxnAssignmentRule: op(
			'cashManagement.updateBankTxnAssignmentRule',
		),
		updateBankTxnRule: op('cashManagement.updateBankTxnRule'),
		updateBankTxnRuleSet: op('cashManagement.updateBankTxnRuleSet'),
		updateCheckingAccount: op('cashManagement.updateCheckingAccount'),
		updateCreditCardAccount: op('cashManagement.updateCreditCardAccount'),
		updateCreditCardFee: op('cashManagement.updateCreditCardFee'),
		updateCreditCardTxn: op('cashManagement.updateCreditCardTxn'),
		updateCreditCardTxnTemplate: op(
			'cashManagement.updateCreditCardTxnTemplate',
		),
		updateFinancialInstitution: op('cashManagement.updateFinancialInstitution'),
		updateJournalEntryTemplate: op('cashManagement.updateJournalEntryTemplate'),
		updateOtherReceipt: op('cashManagement.updateOtherReceipt'),
		updatePaymentProviderBankAccount: op(
			'cashManagement.updatePaymentProviderBankAccount',
		),
		updateSavingsAccount: op('cashManagement.updateSavingsAccount'),
	},
	companyConfig: {
		createAffiliateEntityGroup: op('companyConfig.createAffiliateEntityGroup'),
		createAttachment: op('companyConfig.createAttachment'),
		createClass: op('companyConfig.createClass'),
		createClassGroup: op('companyConfig.createClassGroup'),
		createCloudStorage: op('companyConfig.createCloudStorage'),
		createCompanyMessage: op('companyConfig.createCompanyMessage'),
		createContact: op('companyConfig.createContact'),
		createCoverLetterTemplate: op('companyConfig.createCoverLetterTemplate'),
		createDepartment: op('companyConfig.createDepartment'),
		createDepartmentGroup: op('companyConfig.createDepartmentGroup'),
		createDocumentSequence: op('companyConfig.createDocumentSequence'),
		createEarningType: op('companyConfig.createEarningType'),
		createEmailTemplate: op('companyConfig.createEmailTemplate'),
		createEmployee: op('companyConfig.createEmployee'),
		createEmployeeGroup: op('companyConfig.createEmployeeGroup'),
		createEmployeeType: op('companyConfig.createEmployeeType'),
		createEntity: op('companyConfig.createEntity'),
		createExchangeRate: op('companyConfig.createExchangeRate'),
		createExchangeRateLine: op('companyConfig.createExchangeRateLine'),
		createExchangeRateType: op('companyConfig.createExchangeRateType'),
		createExternalAuthorization: op(
			'companyConfig.createExternalAuthorization',
		),
		createFolder: op('companyConfig.createFolder'),
		createHolidaySchedule: op('companyConfig.createHolidaySchedule'),
		createLocation: op('companyConfig.createLocation'),
		createLocationGroup: op('companyConfig.createLocationGroup'),
		createRole: op('companyConfig.createRole'),
		createSandbox: op('companyConfig.createSandbox'),
		createTxnCurrency: op('companyConfig.createTxnCurrency'),
		createUser: op('companyConfig.createUser'),
		createUserGroup: op('companyConfig.createUserGroup'),
		createUserGroupMember: op('companyConfig.createUserGroupMember'),
		deleteAffiliateEntityGroup: op('companyConfig.deleteAffiliateEntityGroup'),
		deleteAttachment: op('companyConfig.deleteAttachment'),
		deleteClass: op('companyConfig.deleteClass'),
		deleteClassGroup: op('companyConfig.deleteClassGroup'),
		deleteCloudStorage: op('companyConfig.deleteCloudStorage'),
		deleteCompanyMessage: op('companyConfig.deleteCompanyMessage'),
		deleteContact: op('companyConfig.deleteContact'),
		deleteCoverLetterTemplate: op('companyConfig.deleteCoverLetterTemplate'),
		deleteDepartment: op('companyConfig.deleteDepartment'),
		deleteDepartmentGroup: op('companyConfig.deleteDepartmentGroup'),
		deleteDocumentSequence: op('companyConfig.deleteDocumentSequence'),
		deleteEarningType: op('companyConfig.deleteEarningType'),
		deleteEmailTemplate: op('companyConfig.deleteEmailTemplate'),
		deleteEmployee: op('companyConfig.deleteEmployee'),
		deleteEmployeeGroup: op('companyConfig.deleteEmployeeGroup'),
		deleteEmployeeRate: op('companyConfig.deleteEmployeeRate'),
		deleteEmployeeType: op('companyConfig.deleteEmployeeType'),
		deleteEntity: op('companyConfig.deleteEntity'),
		deleteExchangeRate: op('companyConfig.deleteExchangeRate'),
		deleteExchangeRateLine: op('companyConfig.deleteExchangeRateLine'),
		deleteExchangeRateType: op('companyConfig.deleteExchangeRateType'),
		deleteFile: op('companyConfig.deleteFile'),
		deleteFolder: op('companyConfig.deleteFolder'),
		deleteHolidaySchedule: op('companyConfig.deleteHolidaySchedule'),
		deleteInterEntityAdvancedMap: op(
			'companyConfig.deleteInterEntityAdvancedMap',
		),
		deleteInterEntityBasicMap: op('companyConfig.deleteInterEntityBasicMap'),
		deleteLocation: op('companyConfig.deleteLocation'),
		deleteLocationGroup: op('companyConfig.deleteLocationGroup'),
		deleteRole: op('companyConfig.deleteRole'),
		deleteSandbox: op('companyConfig.deleteSandbox'),
		deleteTxnCurrency: op('companyConfig.deleteTxnCurrency'),
		deleteUser: op('companyConfig.deleteUser'),
		deleteUserGroup: op('companyConfig.deleteUserGroup'),
		deleteUserGroupMember: op('companyConfig.deleteUserGroupMember'),
		generateNextDocumentSequenceValue: op(
			'companyConfig.generateNextDocumentSequenceValue',
		),
		getAdvancedAuditHistory: op('companyConfig.getAdvancedAuditHistory'),
		getAdvancedConsolidationPreference: op(
			'companyConfig.getAdvancedConsolidationPreference',
		),
		getAffiliateEntity: op('companyConfig.getAffiliateEntity'),
		getAffiliateEntityGroup: op('companyConfig.getAffiliateEntityGroup'),
		getAttachment: op('companyConfig.getAttachment'),
		getAuditHistory: op('companyConfig.getAuditHistory'),
		getClass: op('companyConfig.getClass'),
		getClassGroup: op('companyConfig.getClassGroup'),
		getCloudStorage: op('companyConfig.getCloudStorage'),
		getCompanyMessage: op('companyConfig.getCompanyMessage'),
		getCompanyPreference: op('companyConfig.getCompanyPreference'),
		getConsolidationPreference: op('companyConfig.getConsolidationPreference'),
		getContact: op('companyConfig.getContact'),
		getContactVersion: op('companyConfig.getContactVersion'),
		getCoverLetterTemplate: op('companyConfig.getCoverLetterTemplate'),
		getDepartment: op('companyConfig.getDepartment'),
		getDepartmentGroup: op('companyConfig.getDepartmentGroup'),
		getDepartmentGroupMember: op('companyConfig.getDepartmentGroupMember'),
		getDocumentSequence: op('companyConfig.getDocumentSequence'),
		getDocumentSequenceRollover: op(
			'companyConfig.getDocumentSequenceRollover',
		),
		getEarningType: op('companyConfig.getEarningType'),
		getEmailDeliveryRecord: op('companyConfig.getEmailDeliveryRecord'),
		getEmailTemplate: op('companyConfig.getEmailTemplate'),
		getEmployee: op('companyConfig.getEmployee'),
		getEmployeeBankFileSetup: op('companyConfig.getEmployeeBankFileSetup'),
		getEmployeeGroup: op('companyConfig.getEmployeeGroup'),
		getEmployeeRate: op('companyConfig.getEmployeeRate'),
		getEmployeeType: op('companyConfig.getEmployeeType'),
		getEntity: op('companyConfig.getEntity'),
		getExchangeRate: op('companyConfig.getExchangeRate'),
		getExchangeRateLine: op('companyConfig.getExchangeRateLine'),
		getExchangeRateType: op('companyConfig.getExchangeRateType'),
		getExternalAuthorization: op('companyConfig.getExternalAuthorization'),
		getFile: op('companyConfig.getFile'),
		getFolder: op('companyConfig.getFolder'),
		getHoliday: op('companyConfig.getHoliday'),
		getHolidaySchedule: op('companyConfig.getHolidaySchedule'),
		getInterEntityAccountMapping: op(
			'companyConfig.getInterEntityAccountMapping',
		),
		getInterEntityAdvancedMap: op('companyConfig.getInterEntityAdvancedMap'),
		getInterEntityBasicMap: op('companyConfig.getInterEntityBasicMap'),
		getLocation: op('companyConfig.getLocation'),
		getLocationGroup: op('companyConfig.getLocationGroup'),
		getLocationGroupMember: op('companyConfig.getLocationGroupMember'),
		getMultiEntityPreference: op('companyConfig.getMultiEntityPreference'),
		getOrderEntryPreference: op('companyConfig.getOrderEntryPreference'),
		getPaymentProviderNotification: op(
			'companyConfig.getPaymentProviderNotification',
		),
		getPermission: op('companyConfig.getPermission'),
		getPurchasingPreference: op('companyConfig.getPurchasingPreference'),
		getRole: op('companyConfig.getRole'),
		getRolePermissionAssignment: op(
			'companyConfig.getRolePermissionAssignment',
		),
		getRoleUserGroupMap: op('companyConfig.getRoleUserGroupMap'),
		getRoleUserMap: op('companyConfig.getRoleUserMap'),
		getSandbox: op('companyConfig.getSandbox'),
		getTxnCurrency: op('companyConfig.getTxnCurrency'),
		getUser: op('companyConfig.getUser'),
		getUserGroup: op('companyConfig.getUserGroup'),
		getUserGroupMember: op('companyConfig.getUserGroupMember'),
		listAdvancedAuditHistories: op('companyConfig.listAdvancedAuditHistories'),
		listAffiliateEntities: op('companyConfig.listAffiliateEntities'),
		listAffiliateEntityGroups: op('companyConfig.listAffiliateEntityGroups'),
		listAttachments: op('companyConfig.listAttachments'),
		listAuditHistories: op('companyConfig.listAuditHistories'),
		listClassGroups: op('companyConfig.listClassGroups'),
		listClasses: op('companyConfig.listClasses'),
		listCloudStorages: op('companyConfig.listCloudStorages'),
		listCompanyMessages: op('companyConfig.listCompanyMessages'),
		listContactVersions: op('companyConfig.listContactVersions'),
		listContacts: op('companyConfig.listContacts'),
		listCoverLetterTemplates: op('companyConfig.listCoverLetterTemplates'),
		listDepartmentGroupMembers: op('companyConfig.listDepartmentGroupMembers'),
		listDepartmentGroups: op('companyConfig.listDepartmentGroups'),
		listDepartments: op('companyConfig.listDepartments'),
		listDimensions: op('companyConfig.listDimensions'),
		listDocumentSequenceRollovers: op(
			'companyConfig.listDocumentSequenceRollovers',
		),
		listDocumentSequences: op('companyConfig.listDocumentSequences'),
		listEarningTypes: op('companyConfig.listEarningTypes'),
		listEmailDeliveryRecords: op('companyConfig.listEmailDeliveryRecords'),
		listEmailTemplates: op('companyConfig.listEmailTemplates'),
		listEmployeeBankFileSetups: op('companyConfig.listEmployeeBankFileSetups'),
		listEmployeeGroups: op('companyConfig.listEmployeeGroups'),
		listEmployeeRates: op('companyConfig.listEmployeeRates'),
		listEmployeeTypes: op('companyConfig.listEmployeeTypes'),
		listEmployees: op('companyConfig.listEmployees'),
		listEntities: op('companyConfig.listEntities'),
		listExchangeRateLines: op('companyConfig.listExchangeRateLines'),
		listExchangeRateTypes: op('companyConfig.listExchangeRateTypes'),
		listExchangeRates: op('companyConfig.listExchangeRates'),
		listExternalAuthorizations: op('companyConfig.listExternalAuthorizations'),
		listFiles: op('companyConfig.listFiles'),
		listFolders: op('companyConfig.listFolders'),
		listHolidaySchedules: op('companyConfig.listHolidaySchedules'),
		listHolidays: op('companyConfig.listHolidays'),
		listInterEntityAccountMappings: op(
			'companyConfig.listInterEntityAccountMappings',
		),
		listInterEntityAdvancedMaps: op(
			'companyConfig.listInterEntityAdvancedMaps',
		),
		listInterEntityBasicMaps: op('companyConfig.listInterEntityBasicMaps'),
		listLocationGroupMembers: op('companyConfig.listLocationGroupMembers'),
		listLocationGroups: op('companyConfig.listLocationGroups'),
		listLocations: op('companyConfig.listLocations'),
		listPaymentProviderNotifications: op(
			'companyConfig.listPaymentProviderNotifications',
		),
		listPermissions: op('companyConfig.listPermissions'),
		listRolePermissionAssignments: op(
			'companyConfig.listRolePermissionAssignments',
		),
		listRoleUserGroupMaps: op('companyConfig.listRoleUserGroupMaps'),
		listRoleUserMaps: op('companyConfig.listRoleUserMaps'),
		listRoles: op('companyConfig.listRoles'),
		listSandboxes: op('companyConfig.listSandboxes'),
		listTxnCurrencies: op('companyConfig.listTxnCurrencies'),
		listUserGroupMembers: op('companyConfig.listUserGroupMembers'),
		listUserGroups: op('companyConfig.listUserGroups'),
		listUsers: op('companyConfig.listUsers'),
		refreshSandbox: op('companyConfig.refreshSandbox'),
		setupAdvancedConsolidationPreference: op(
			'companyConfig.setupAdvancedConsolidationPreference',
		),
		updateAdvancedConsolidationPreference: op(
			'companyConfig.updateAdvancedConsolidationPreference',
		),
		updateAffiliateEntityGroup: op('companyConfig.updateAffiliateEntityGroup'),
		updateAttachment: op('companyConfig.updateAttachment'),
		updateClass: op('companyConfig.updateClass'),
		updateClassGroup: op('companyConfig.updateClassGroup'),
		updateCloudStorage: op('companyConfig.updateCloudStorage'),
		updateCompanyMessage: op('companyConfig.updateCompanyMessage'),
		updateCompanyPreference: op('companyConfig.updateCompanyPreference'),
		updateConsolidationPreference: op(
			'companyConfig.updateConsolidationPreference',
		),
		updateContact: op('companyConfig.updateContact'),
		updateCoverLetterTemplate: op('companyConfig.updateCoverLetterTemplate'),
		updateDepartment: op('companyConfig.updateDepartment'),
		updateDepartmentGroup: op('companyConfig.updateDepartmentGroup'),
		updateDocumentSequence: op('companyConfig.updateDocumentSequence'),
		updateEarningType: op('companyConfig.updateEarningType'),
		updateEmailTemplate: op('companyConfig.updateEmailTemplate'),
		updateEmployee: op('companyConfig.updateEmployee'),
		updateEmployeeGroup: op('companyConfig.updateEmployeeGroup'),
		updateEmployeeType: op('companyConfig.updateEmployeeType'),
		updateEntity: op('companyConfig.updateEntity'),
		updateExchangeRate: op('companyConfig.updateExchangeRate'),
		updateExchangeRateLine: op('companyConfig.updateExchangeRateLine'),
		updateExchangeRateType: op('companyConfig.updateExchangeRateType'),
		updateExternalAuthorization: op(
			'companyConfig.updateExternalAuthorization',
		),
		updateFolder: op('companyConfig.updateFolder'),
		updateHolidaySchedule: op('companyConfig.updateHolidaySchedule'),
		updateInterEntityAccountMapping: op(
			'companyConfig.updateInterEntityAccountMapping',
		),
		updateLocation: op('companyConfig.updateLocation'),
		updateLocationGroup: op('companyConfig.updateLocationGroup'),
		updateMultiEntityPreference: op(
			'companyConfig.updateMultiEntityPreference',
		),
		updateOrderEntryPreference: op('companyConfig.updateOrderEntryPreference'),
		updatePurchasingPreference: op('companyConfig.updatePurchasingPreference'),
		updateRole: op('companyConfig.updateRole'),
		updateRolePermissionAssignment: op(
			'companyConfig.updateRolePermissionAssignment',
		),
		updateSandbox: op('companyConfig.updateSandbox'),
		updateTxnCurrency: op('companyConfig.updateTxnCurrency'),
		updateUser: op('companyConfig.updateUser'),
		updateUserGroup: op('companyConfig.updateUserGroup'),
	},
	consolidation: {
		consolidateBook: op('consolidation.consolidateBook'),
		consolidateOwnershipStructure: op(
			'consolidation.consolidateOwnershipStructure',
		),
		createAdjustmentJournal: op('consolidation.createAdjustmentJournal'),
		createBook: op('consolidation.createBook'),
		createEliminationAccount: op('consolidation.createEliminationAccount'),
		createEntity: op('consolidation.createEntity'),
		createOverrideAccount: op('consolidation.createOverrideAccount'),
		createOwnershipStructure: op('consolidation.createOwnershipStructure'),
		createOwnershipStructurePeriod: op(
			'consolidation.createOwnershipStructurePeriod',
		),
		deleteAdjustmentJournal: op('consolidation.deleteAdjustmentJournal'),
		deleteBook: op('consolidation.deleteBook'),
		deleteEliminationAccount: op('consolidation.deleteEliminationAccount'),
		deleteEntity: op('consolidation.deleteEntity'),
		deleteOverrideAccount: op('consolidation.deleteOverrideAccount'),
		deleteOwnershipEntity: op('consolidation.deleteOwnershipEntity'),
		deleteOwnershipStructure: op('consolidation.deleteOwnershipStructure'),
		deleteOwnershipStructurePeriod: op(
			'consolidation.deleteOwnershipStructurePeriod',
		),
		deleteOwnershipSubsidiaryEntity: op(
			'consolidation.deleteOwnershipSubsidiaryEntity',
		),
		getAdjustmentJournal: op('consolidation.getAdjustmentJournal'),
		getBook: op('consolidation.getBook'),
		getEliminationAccount: op('consolidation.getEliminationAccount'),
		getEntity: op('consolidation.getEntity'),
		getOverrideAccount: op('consolidation.getOverrideAccount'),
		getOwnershipEntity: op('consolidation.getOwnershipEntity'),
		getOwnershipStructure: op('consolidation.getOwnershipStructure'),
		getOwnershipStructurePeriod: op(
			'consolidation.getOwnershipStructurePeriod',
		),
		getOwnershipSubsidiaryEntity: op(
			'consolidation.getOwnershipSubsidiaryEntity',
		),
		getRunStatus: op('consolidation.getRunStatus'),
		getTimePeriod: op('consolidation.getTimePeriod'),
		listAdjustmentJournals: op('consolidation.listAdjustmentJournals'),
		listBooks: op('consolidation.listBooks'),
		listEliminationAccounts: op('consolidation.listEliminationAccounts'),
		listEntities: op('consolidation.listEntities'),
		listOverrideAccounts: op('consolidation.listOverrideAccounts'),
		listOwnershipEntities: op('consolidation.listOwnershipEntities'),
		listOwnershipStructurePeriods: op(
			'consolidation.listOwnershipStructurePeriods',
		),
		listOwnershipStructures: op('consolidation.listOwnershipStructures'),
		listOwnershipSubsidiaryEntities: op(
			'consolidation.listOwnershipSubsidiaryEntities',
		),
		listRunStatuses: op('consolidation.listRunStatuses'),
		listTimePeriods: op('consolidation.listTimePeriods'),
		updateAdjustmentJournal: op('consolidation.updateAdjustmentJournal'),
		updateBook: op('consolidation.updateBook'),
		updateEliminationAccount: op('consolidation.updateEliminationAccount'),
		updateEntity: op('consolidation.updateEntity'),
		updateOverrideAccount: op('consolidation.updateOverrideAccount'),
		updateOwnershipStructure: op('consolidation.updateOwnershipStructure'),
		updateOwnershipStructurePeriod: op(
			'consolidation.updateOwnershipStructurePeriod',
		),
	},
	construction: {
		createAccumulationType: op('construction.createAccumulationType'),
		createAdvancedRetainageStep: op('construction.createAdvancedRetainageStep'),
		createApRetainageRelease: op('construction.createApRetainageRelease'),
		createArRetainageRelease: op('construction.createArRetainageRelease'),
		createChangeRequest: op('construction.createChangeRequest'),
		createChangeRequestStatus: op('construction.createChangeRequestStatus'),
		createChangeRequestType: op('construction.createChangeRequestType'),
		createComplianceDefinition: op('construction.createComplianceDefinition'),
		createComplianceRecord: op('construction.createComplianceRecord'),
		createComplianceType: op('construction.createComplianceType'),
		createCostType: op('construction.createCostType'),
		createCostTypeObservedPercentCompleted: op(
			'construction.createCostTypeObservedPercentCompleted',
		),
		createEmployeePosition: op('construction.createEmployeePosition'),
		createLaborClass: op('construction.createLaborClass'),
		createLaborShift: op('construction.createLaborShift'),
		createLaborUnion: op('construction.createLaborUnion'),
		createProjectBillableExpense: op(
			'construction.createProjectBillableExpense',
		),
		createProjectChangeOrder: op('construction.createProjectChangeOrder'),
		createProjectContract: op('construction.createProjectContract'),
		createProjectContractLine: op('construction.createProjectContractLine'),
		createProjectContractLineTaskMap: op(
			'construction.createProjectContractLineTaskMap',
		),
		createProjectContractType: op('construction.createProjectContractType'),
		createProjectEstimate: op('construction.createProjectEstimate'),
		createProjectEstimateType: op('construction.createProjectEstimateType'),
		createPropertyLease: op('construction.createPropertyLease'),
		createPropertyLeaseBusinessCategory: op(
			'construction.createPropertyLeaseBusinessCategory',
		),
		createPropertyLeaseState: op('construction.createPropertyLeaseState'),
		createPropertyLeaseTerminationReason: op(
			'construction.createPropertyLeaseTerminationReason',
		),
		createPropertyLeaseType: op('construction.createPropertyLeaseType'),
		createRateTable: op('construction.createRateTable'),
		createStandardCostType: op('construction.createStandardCostType'),
		createStandardTask: op('construction.createStandardTask'),
		createWorkOrder: op('construction.createWorkOrder'),
		createWorkOrderCallType: op('construction.createWorkOrderCallType'),
		createWorkOrderProblemCode: op('construction.createWorkOrderProblemCode'),
		createWorkOrderState: op('construction.createWorkOrderState'),
		createWorkOrderType: op('construction.createWorkOrderType'),
		deleteAccumulationType: op('construction.deleteAccumulationType'),
		deleteAdvancedRetainageStep: op('construction.deleteAdvancedRetainageStep'),
		deleteApRetainageRelease: op('construction.deleteApRetainageRelease'),
		deleteArRetainageRelease: op('construction.deleteArRetainageRelease'),
		deleteChangeRequest: op('construction.deleteChangeRequest'),
		deleteChangeRequestStatus: op('construction.deleteChangeRequestStatus'),
		deleteChangeRequestType: op('construction.deleteChangeRequestType'),
		deleteComplianceDefinition: op('construction.deleteComplianceDefinition'),
		deleteComplianceRecord: op('construction.deleteComplianceRecord'),
		deleteComplianceType: op('construction.deleteComplianceType'),
		deleteCostType: op('construction.deleteCostType'),
		deleteCostTypeObservedPercentCompleted: op(
			'construction.deleteCostTypeObservedPercentCompleted',
		),
		deleteEmployeePosition: op('construction.deleteEmployeePosition'),
		deleteLaborClass: op('construction.deleteLaborClass'),
		deleteLaborShift: op('construction.deleteLaborShift'),
		deleteLaborUnion: op('construction.deleteLaborUnion'),
		deleteProjectBillableExpense: op(
			'construction.deleteProjectBillableExpense',
		),
		deleteProjectChangeOrder: op('construction.deleteProjectChangeOrder'),
		deleteProjectContract: op('construction.deleteProjectContract'),
		deleteProjectContractLine: op('construction.deleteProjectContractLine'),
		deleteProjectContractLineEntry: op(
			'construction.deleteProjectContractLineEntry',
		),
		deleteProjectContractLineTaskMap: op(
			'construction.deleteProjectContractLineTaskMap',
		),
		deleteProjectContractType: op('construction.deleteProjectContractType'),
		deleteProjectEstimate: op('construction.deleteProjectEstimate'),
		deleteProjectEstimateType: op('construction.deleteProjectEstimateType'),
		deletePropertyLease: op('construction.deletePropertyLease'),
		deletePropertyLeaseBusinessCategory: op(
			'construction.deletePropertyLeaseBusinessCategory',
		),
		deletePropertyLeaseState: op('construction.deletePropertyLeaseState'),
		deletePropertyLeaseTerminationReason: op(
			'construction.deletePropertyLeaseTerminationReason',
		),
		deletePropertyLeaseType: op('construction.deletePropertyLeaseType'),
		deleteRateTable: op('construction.deleteRateTable'),
		deleteStandardCostType: op('construction.deleteStandardCostType'),
		deleteStandardTask: op('construction.deleteStandardTask'),
		deleteWorkOrder: op('construction.deleteWorkOrder'),
		deleteWorkOrderCallType: op('construction.deleteWorkOrderCallType'),
		deleteWorkOrderProblemCode: op('construction.deleteWorkOrderProblemCode'),
		deleteWorkOrderState: op('construction.deleteWorkOrderState'),
		deleteWorkOrderType: op('construction.deleteWorkOrderType'),
		getAccumulationType: op('construction.getAccumulationType'),
		getAdvancedRetainageStep: op('construction.getAdvancedRetainageStep'),
		getApReleasableRetainage: op('construction.getApReleasableRetainage'),
		getApRetainageRelease: op('construction.getApRetainageRelease'),
		getApRetainageReleaseLine: op('construction.getApRetainageReleaseLine'),
		getArReleasableRetainage: op('construction.getArReleasableRetainage'),
		getArRetainageRelease: op('construction.getArRetainageRelease'),
		getArRetainageReleaseLine: op('construction.getArRetainageReleaseLine'),
		getChangeRequest: op('construction.getChangeRequest'),
		getChangeRequestLine: op('construction.getChangeRequestLine'),
		getChangeRequestStatus: op('construction.getChangeRequestStatus'),
		getChangeRequestType: op('construction.getChangeRequestType'),
		getComplianceDefinition: op('construction.getComplianceDefinition'),
		getComplianceDefinitionAssociation: op(
			'construction.getComplianceDefinitionAssociation',
		),
		getComplianceRecord: op('construction.getComplianceRecord'),
		getComplianceType: op('construction.getComplianceType'),
		getCostType: op('construction.getCostType'),
		getCostTypeObservedPercentCompleted: op(
			'construction.getCostTypeObservedPercentCompleted',
		),
		getEmployeePosition: op('construction.getEmployeePosition'),
		getLaborClass: op('construction.getLaborClass'),
		getLaborShift: op('construction.getLaborShift'),
		getLaborUnion: op('construction.getLaborUnion'),
		getPrimaryDocumentAccountsPayableBill: op(
			'construction.getPrimaryDocumentAccountsPayableBill',
		),
		getPrimaryDocumentAccountsPayablePayment: op(
			'construction.getPrimaryDocumentAccountsPayablePayment',
		),
		getPrimaryDocumentDetail: op('construction.getPrimaryDocumentDetail'),
		getPrimaryDocumentRetainageRelease: op(
			'construction.getPrimaryDocumentRetainageRelease',
		),
		getPrimaryDocumentSummary: op('construction.getPrimaryDocumentSummary'),
		getProjectBillableExpense: op('construction.getProjectBillableExpense'),
		getProjectChangeOrder: op('construction.getProjectChangeOrder'),
		getProjectContract: op('construction.getProjectContract'),
		getProjectContractBillingInvoiceDetail: op(
			'construction.getProjectContractBillingInvoiceDetail',
		),
		getProjectContractBillingInvoiceSummary: op(
			'construction.getProjectContractBillingInvoiceSummary',
		),
		getProjectContractLine: op('construction.getProjectContractLine'),
		getProjectContractLineEntry: op('construction.getProjectContractLineEntry'),
		getProjectContractLineTaskMap: op(
			'construction.getProjectContractLineTaskMap',
		),
		getProjectContractType: op('construction.getProjectContractType'),
		getProjectEstimate: op('construction.getProjectEstimate'),
		getProjectEstimateLine: op('construction.getProjectEstimateLine'),
		getProjectEstimateType: op('construction.getProjectEstimateType'),
		getProjectExpense: op('construction.getProjectExpense'),
		getPropertyLease: op('construction.getPropertyLease'),
		getPropertyLeaseBusinessCategory: op(
			'construction.getPropertyLeaseBusinessCategory',
		),
		getPropertyLeaseState: op('construction.getPropertyLeaseState'),
		getPropertyLeaseTenant: op('construction.getPropertyLeaseTenant'),
		getPropertyLeaseTerminationReason: op(
			'construction.getPropertyLeaseTerminationReason',
		),
		getPropertyLeaseType: op('construction.getPropertyLeaseType'),
		getPropertyLeaseUnit: op('construction.getPropertyLeaseUnit'),
		getRateTable: op('construction.getRateTable'),
		getRateTableAccountsPayableLine: op(
			'construction.getRateTableAccountsPayableLine',
		),
		getRateTableCreditCardLine: op('construction.getRateTableCreditCardLine'),
		getRateTableEmployeeExpenseLine: op(
			'construction.getRateTableEmployeeExpenseLine',
		),
		getRateTableJournalLine: op('construction.getRateTableJournalLine'),
		getRateTablePurchasingLine: op('construction.getRateTablePurchasingLine'),
		getRateTableTimesheetLine: op('construction.getRateTableTimesheetLine'),
		getStandardCostType: op('construction.getStandardCostType'),
		getStandardTask: op('construction.getStandardTask'),
		getWorkOrder: op('construction.getWorkOrder'),
		getWorkOrderCallType: op('construction.getWorkOrderCallType'),
		getWorkOrderProblemCode: op('construction.getWorkOrderProblemCode'),
		getWorkOrderState: op('construction.getWorkOrderState'),
		getWorkOrderType: op('construction.getWorkOrderType'),
		listAccumulationTypes: op('construction.listAccumulationTypes'),
		listAdvancedRetainageSteps: op('construction.listAdvancedRetainageSteps'),
		listApReleasableRetainages: op('construction.listApReleasableRetainages'),
		listApRetainageReleaseLines: op('construction.listApRetainageReleaseLines'),
		listApRetainageReleases: op('construction.listApRetainageReleases'),
		listArReleasableRetainages: op('construction.listArReleasableRetainages'),
		listArRetainageReleaseLines: op('construction.listArRetainageReleaseLines'),
		listArRetainageReleases: op('construction.listArRetainageReleases'),
		listChangeRequestLines: op('construction.listChangeRequestLines'),
		listChangeRequestStatuses: op('construction.listChangeRequestStatuses'),
		listChangeRequestTypes: op('construction.listChangeRequestTypes'),
		listChangeRequests: op('construction.listChangeRequests'),
		listComplianceDefinitionAssociations: op(
			'construction.listComplianceDefinitionAssociations',
		),
		listComplianceDefinitions: op('construction.listComplianceDefinitions'),
		listComplianceRecords: op('construction.listComplianceRecords'),
		listComplianceTypes: op('construction.listComplianceTypes'),
		listCostTypeObservedPercentCompleteds: op(
			'construction.listCostTypeObservedPercentCompleteds',
		),
		listCostTypes: op('construction.listCostTypes'),
		listEmployeePositions: op('construction.listEmployeePositions'),
		listLaborClasses: op('construction.listLaborClasses'),
		listLaborShifts: op('construction.listLaborShifts'),
		listLaborUnions: op('construction.listLaborUnions'),
		listPrimaryDocumentAccountsPayableBills: op(
			'construction.listPrimaryDocumentAccountsPayableBills',
		),
		listPrimaryDocumentAccountsPayablePayments: op(
			'construction.listPrimaryDocumentAccountsPayablePayments',
		),
		listPrimaryDocumentDetails: op('construction.listPrimaryDocumentDetails'),
		listPrimaryDocumentRetainageReleases: op(
			'construction.listPrimaryDocumentRetainageReleases',
		),
		listPrimaryDocumentSummaries: op(
			'construction.listPrimaryDocumentSummaries',
		),
		listProjectBillableExpenses: op('construction.listProjectBillableExpenses'),
		listProjectChangeOrders: op('construction.listProjectChangeOrders'),
		listProjectContractBillingInvoiceDetails: op(
			'construction.listProjectContractBillingInvoiceDetails',
		),
		listProjectContractBillingInvoiceSummaries: op(
			'construction.listProjectContractBillingInvoiceSummaries',
		),
		listProjectContractLineEntries: op(
			'construction.listProjectContractLineEntries',
		),
		listProjectContractLineTaskMaps: op(
			'construction.listProjectContractLineTaskMaps',
		),
		listProjectContractLines: op('construction.listProjectContractLines'),
		listProjectContractTypes: op('construction.listProjectContractTypes'),
		listProjectContracts: op('construction.listProjectContracts'),
		listProjectEstimateLines: op('construction.listProjectEstimateLines'),
		listProjectEstimateTypes: op('construction.listProjectEstimateTypes'),
		listProjectEstimates: op('construction.listProjectEstimates'),
		listProjectExpenses: op('construction.listProjectExpenses'),
		listPropertyLeaseBusinessCategories: op(
			'construction.listPropertyLeaseBusinessCategories',
		),
		listPropertyLeaseStates: op('construction.listPropertyLeaseStates'),
		listPropertyLeaseTenants: op('construction.listPropertyLeaseTenants'),
		listPropertyLeaseTerminationReasons: op(
			'construction.listPropertyLeaseTerminationReasons',
		),
		listPropertyLeaseTypes: op('construction.listPropertyLeaseTypes'),
		listPropertyLeaseUnits: op('construction.listPropertyLeaseUnits'),
		listPropertyLeases: op('construction.listPropertyLeases'),
		listRateTableAccountsPayableLines: op(
			'construction.listRateTableAccountsPayableLines',
		),
		listRateTableCreditCardLines: op(
			'construction.listRateTableCreditCardLines',
		),
		listRateTableEmployeeExpenseLines: op(
			'construction.listRateTableEmployeeExpenseLines',
		),
		listRateTableJournalLines: op('construction.listRateTableJournalLines'),
		listRateTablePurchasingLines: op(
			'construction.listRateTablePurchasingLines',
		),
		listRateTableTimesheetLines: op('construction.listRateTableTimesheetLines'),
		listRateTables: op('construction.listRateTables'),
		listStandardCostTypes: op('construction.listStandardCostTypes'),
		listStandardTasks: op('construction.listStandardTasks'),
		listWorkOrderCallTypes: op('construction.listWorkOrderCallTypes'),
		listWorkOrderProblemCodes: op('construction.listWorkOrderProblemCodes'),
		listWorkOrderStates: op('construction.listWorkOrderStates'),
		listWorkOrderTypes: op('construction.listWorkOrderTypes'),
		listWorkOrders: op('construction.listWorkOrders'),
		updateAccumulationType: op('construction.updateAccumulationType'),
		updateAdvancedRetainageStep: op('construction.updateAdvancedRetainageStep'),
		updateApRetainageRelease: op('construction.updateApRetainageRelease'),
		updateArRetainageRelease: op('construction.updateArRetainageRelease'),
		updateChangeRequest: op('construction.updateChangeRequest'),
		updateChangeRequestStatus: op('construction.updateChangeRequestStatus'),
		updateChangeRequestType: op('construction.updateChangeRequestType'),
		updateComplianceDefinition: op('construction.updateComplianceDefinition'),
		updateComplianceRecord: op('construction.updateComplianceRecord'),
		updateComplianceType: op('construction.updateComplianceType'),
		updateCostType: op('construction.updateCostType'),
		updateCostTypeObservedPercentCompleted: op(
			'construction.updateCostTypeObservedPercentCompleted',
		),
		updateEmployeePosition: op('construction.updateEmployeePosition'),
		updateLaborClass: op('construction.updateLaborClass'),
		updateLaborShift: op('construction.updateLaborShift'),
		updateLaborUnion: op('construction.updateLaborUnion'),
		updateProjectBillableExpense: op(
			'construction.updateProjectBillableExpense',
		),
		updateProjectChangeOrder: op('construction.updateProjectChangeOrder'),
		updateProjectContract: op('construction.updateProjectContract'),
		updateProjectContractLine: op('construction.updateProjectContractLine'),
		updateProjectContractType: op('construction.updateProjectContractType'),
		updateProjectEstimate: op('construction.updateProjectEstimate'),
		updateProjectEstimateType: op('construction.updateProjectEstimateType'),
		updatePropertyLease: op('construction.updatePropertyLease'),
		updatePropertyLeaseBusinessCategory: op(
			'construction.updatePropertyLeaseBusinessCategory',
		),
		updatePropertyLeaseState: op('construction.updatePropertyLeaseState'),
		updatePropertyLeaseTerminationReason: op(
			'construction.updatePropertyLeaseTerminationReason',
		),
		updatePropertyLeaseType: op('construction.updatePropertyLeaseType'),
		updateRateTable: op('construction.updateRateTable'),
		updateStandardCostType: op('construction.updateStandardCostType'),
		updateStandardTask: op('construction.updateStandardTask'),
		updateWorkOrder: op('construction.updateWorkOrder'),
		updateWorkOrderCallType: op('construction.updateWorkOrderCallType'),
		updateWorkOrderProblemCode: op('construction.updateWorkOrderProblemCode'),
		updateWorkOrderState: op('construction.updateWorkOrderState'),
		updateWorkOrderType: op('construction.updateWorkOrderType'),
	},
	constructionForecasting: {
		calculateWipProject: op('constructionForecasting.calculateWipProject'),
		canPostWipPeriod: op('constructionForecasting.canPostWipPeriod'),
		createWipPeriod: op('constructionForecasting.createWipPeriod'),
		createWipProject: op('constructionForecasting.createWipProject'),
		createWipProjectManagerForecast: op(
			'constructionForecasting.createWipProjectManagerForecast',
		),
		createWipProjectSetting: op(
			'constructionForecasting.createWipProjectSetting',
		),
		createWipSetup: op('constructionForecasting.createWipSetup'),
		createWipSetupAccount: op('constructionForecasting.createWipSetupAccount'),
		deleteWipPeriod: op('constructionForecasting.deleteWipPeriod'),
		deleteWipProjectManagerForecast: op(
			'constructionForecasting.deleteWipProjectManagerForecast',
		),
		deleteWipProjectSetting: op(
			'constructionForecasting.deleteWipProjectSetting',
		),
		deleteWipSetupAccount: op('constructionForecasting.deleteWipSetupAccount'),
		excludeRollupProjectFromWip: op(
			'constructionForecasting.excludeRollupProjectFromWip',
		),
		findRollupProjects: op('constructionForecasting.findRollupProjects'),
		generateWipPeriod: op('constructionForecasting.generateWipPeriod'),
		getAvailableWipReportingPeriods: op(
			'constructionForecasting.getAvailableWipReportingPeriods',
		),
		getNextWipReportingPeriod: op(
			'constructionForecasting.getNextWipReportingPeriod',
		),
		getWipForecastDetail: op('constructionForecasting.getWipForecastDetail'),
		getWipJournalEntryHistory: op(
			'constructionForecasting.getWipJournalEntryHistory',
		),
		getWipPeriod: op('constructionForecasting.getWipPeriod'),
		getWipPeriodWarnings: op('constructionForecasting.getWipPeriodWarnings'),
		getWipProject: op('constructionForecasting.getWipProject'),
		getWipProjectManagerForecast: op(
			'constructionForecasting.getWipProjectManagerForecast',
		),
		getWipProjectSetting: op('constructionForecasting.getWipProjectSetting'),
		getWipSetup: op('constructionForecasting.getWipSetup'),
		getWipSetupAccount: op('constructionForecasting.getWipSetupAccount'),
		getWipTargetProject: op('constructionForecasting.getWipTargetProject'),
		includeRollupProjectAsWip: op(
			'constructionForecasting.includeRollupProjectAsWip',
		),
		includeRollupProjectInProject: op(
			'constructionForecasting.includeRollupProjectInProject',
		),
		includeRollupProjectInRoot: op(
			'constructionForecasting.includeRollupProjectInRoot',
		),
		listPriorWipPeriods: op('constructionForecasting.listPriorWipPeriods'),
		listWipForecastDetails: op(
			'constructionForecasting.listWipForecastDetails',
		),
		listWipPeriods: op('constructionForecasting.listWipPeriods'),
		listWipProjectManagerForecasts: op(
			'constructionForecasting.listWipProjectManagerForecasts',
		),
		listWipProjectSettings: op(
			'constructionForecasting.listWipProjectSettings',
		),
		listWipProjects: op('constructionForecasting.listWipProjects'),
		listWipSetupAccounts: op('constructionForecasting.listWipSetupAccounts'),
		listWipSetups: op('constructionForecasting.listWipSetups'),
		listWipTargetProjects: op('constructionForecasting.listWipTargetProjects'),
		postWipJournalPeriod: op('constructionForecasting.postWipJournalPeriod'),
		previewWipJournal: op('constructionForecasting.previewWipJournal'),
		refreshWipPeriod: op('constructionForecasting.refreshWipPeriod'),
		revertWipJournalPost: op('constructionForecasting.revertWipJournalPost'),
		updateWipForecastDetail: op(
			'constructionForecasting.updateWipForecastDetail',
		),
		updateWipPeriod: op('constructionForecasting.updateWipPeriod'),
		updateWipProject: op('constructionForecasting.updateWipProject'),
		updateWipProjectManagerForecast: op(
			'constructionForecasting.updateWipProjectManagerForecast',
		),
		updateWipProjectSetting: op(
			'constructionForecasting.updateWipProjectSetting',
		),
		updateWipSetup: op('constructionForecasting.updateWipSetup'),
		updateWipSetupAccount: op('constructionForecasting.updateWipSetupAccount'),
		updateWipTargetProject: op(
			'constructionForecasting.updateWipTargetProject',
		),
	},
	contracts: {
		cancelContract: op('contracts.cancelContract'),
		clearAllMeaContract: op('contracts.clearAllMeaContract'),
		clearLastActiveMeaContract: op('contracts.clearLastActiveMeaContract'),
		createBillingPriceList: op('contracts.createBillingPriceList'),
		createBillingPriceListEntry: op('contracts.createBillingPriceListEntry'),
		createBillingPriceListEntryLineTier: op(
			'contracts.createBillingPriceListEntryLineTier',
		),
		createBillingTemplate: op('contracts.createBillingTemplate'),
		createComplianceChecklistTask: op(
			'contracts.createComplianceChecklistTask',
		),
		createComplianceNote: op('contracts.createComplianceNote'),
		createComplianceTask: op('contracts.createComplianceTask'),
		createContract: op('contracts.createContract'),
		createContractGroup: op('contracts.createContractGroup'),
		createContractLine: op('contracts.createContractLine'),
		createContractMeaAllocation: op('contracts.createContractMeaAllocation'),
		createContractRenewalTemplate: op(
			'contracts.createContractRenewalTemplate',
		),
		createContractType: op('contracts.createContractType'),
		createContractUsage: op('contracts.createContractUsage'),
		createEvergreenTemplate: op('contracts.createEvergreenTemplate'),
		createExpense: op('contracts.createExpense'),
		createExpenseTemplate: op('contracts.createExpenseTemplate'),
		createMeaCategory: op('contracts.createMeaCategory'),
		createMeaPriceList: op('contracts.createMeaPriceList'),
		createMeaPriceListEntry: op('contracts.createMeaPriceListEntry'),
		createRevenueTemplate: op('contracts.createRevenueTemplate'),
		deleteBillingPriceList: op('contracts.deleteBillingPriceList'),
		deleteBillingPriceListEntry: op('contracts.deleteBillingPriceListEntry'),
		deleteBillingPriceListEntryLine: op(
			'contracts.deleteBillingPriceListEntryLine',
		),
		deleteBillingPriceListEntryLineTier: op(
			'contracts.deleteBillingPriceListEntryLineTier',
		),
		deleteBillingTemplate: op('contracts.deleteBillingTemplate'),
		deleteComplianceChecklistTask: op(
			'contracts.deleteComplianceChecklistTask',
		),
		deleteComplianceNote: op('contracts.deleteComplianceNote'),
		deleteComplianceTask: op('contracts.deleteComplianceTask'),
		deleteContract: op('contracts.deleteContract'),
		deleteContractGroup: op('contracts.deleteContractGroup'),
		deleteContractLine: op('contracts.deleteContractLine'),
		deleteContractRenewalTemplate: op(
			'contracts.deleteContractRenewalTemplate',
		),
		deleteContractType: op('contracts.deleteContractType'),
		deleteContractUsage: op('contracts.deleteContractUsage'),
		deleteEvergreenTemplate: op('contracts.deleteEvergreenTemplate'),
		deleteExpense: op('contracts.deleteExpense'),
		deleteExpenseTemplate: op('contracts.deleteExpenseTemplate'),
		deleteMeaCategory: op('contracts.deleteMeaCategory'),
		deleteMeaPriceList: op('contracts.deleteMeaPriceList'),
		deleteMeaPriceListEntry: op('contracts.deleteMeaPriceListEntry'),
		deleteMeaPriceListEntryLine: op('contracts.deleteMeaPriceListEntryLine'),
		deleteRevenueTemplate: op('contracts.deleteRevenueTemplate'),
		deliverContractLine: op('contracts.deliverContractLine'),
		expireContract: op('contracts.expireContract'),
		getBillingPriceList: op('contracts.getBillingPriceList'),
		getBillingPriceListEntry: op('contracts.getBillingPriceListEntry'),
		getBillingPriceListEntryLine: op('contracts.getBillingPriceListEntryLine'),
		getBillingPriceListEntryLineTier: op(
			'contracts.getBillingPriceListEntryLineTier',
		),
		getBillingSchedule: op('contracts.getBillingSchedule'),
		getBillingScheduleLine: op('contracts.getBillingScheduleLine'),
		getBillingTemplate: op('contracts.getBillingTemplate'),
		getBillingTemplateLine: op('contracts.getBillingTemplateLine'),
		getBulkActionRunSummary: op('contracts.getBulkActionRunSummary'),
		getComplianceChecklistTask: op('contracts.getComplianceChecklistTask'),
		getComplianceNote: op('contracts.getComplianceNote'),
		getComplianceTask: op('contracts.getComplianceTask'),
		getContract: op('contracts.getContract'),
		getContractGroup: op('contracts.getContractGroup'),
		getContractGroupMember: op('contracts.getContractGroupMember'),
		getContractLine: op('contracts.getContractLine'),
		getContractMeaAllocation: op('contracts.getContractMeaAllocation'),
		getContractRenewalTemplate: op('contracts.getContractRenewalTemplate'),
		getContractTxnHistory: op('contracts.getContractTxnHistory'),
		getContractType: op('contracts.getContractType'),
		getContractUsage: op('contracts.getContractUsage'),
		getEvergreenTemplate: op('contracts.getEvergreenTemplate'),
		getExpense: op('contracts.getExpense'),
		getExpenseSchedule: op('contracts.getExpenseSchedule'),
		getExpenseScheduleLine: op('contracts.getExpenseScheduleLine'),
		getExpenseTemplate: op('contracts.getExpenseTemplate'),
		getExpenseTemplateLine: op('contracts.getExpenseTemplateLine'),
		getHistoricalScheduleRun: op('contracts.getHistoricalScheduleRun'),
		getMeaCategory: op('contracts.getMeaCategory'),
		getMeaPriceList: op('contracts.getMeaPriceList'),
		getMeaPriceListEntry: op('contracts.getMeaPriceListEntry'),
		getMeaPriceListEntryLine: op('contracts.getMeaPriceListEntryLine'),
		getRevenueSchedule: op('contracts.getRevenueSchedule'),
		getRevenueScheduleLine: op('contracts.getRevenueScheduleLine'),
		getRevenueTemplate: op('contracts.getRevenueTemplate'),
		holdSchedulesContract: op('contracts.holdSchedulesContract'),
		holdSchedulesContractLine: op('contracts.holdSchedulesContractLine'),
		holdSchedulesExpense: op('contracts.holdSchedulesExpense'),
		listBillingPriceListEntries: op('contracts.listBillingPriceListEntries'),
		listBillingPriceListEntryLineTiers: op(
			'contracts.listBillingPriceListEntryLineTiers',
		),
		listBillingPriceListEntryLines: op(
			'contracts.listBillingPriceListEntryLines',
		),
		listBillingPriceLists: op('contracts.listBillingPriceLists'),
		listBillingScheduleLines: op('contracts.listBillingScheduleLines'),
		listBillingSchedules: op('contracts.listBillingSchedules'),
		listBillingTemplateLines: op('contracts.listBillingTemplateLines'),
		listBillingTemplates: op('contracts.listBillingTemplates'),
		listBulkActionRunSummaries: op('contracts.listBulkActionRunSummaries'),
		listComplianceChecklistTasks: op('contracts.listComplianceChecklistTasks'),
		listComplianceNotes: op('contracts.listComplianceNotes'),
		listComplianceTasks: op('contracts.listComplianceTasks'),
		listContractGroupMembers: op('contracts.listContractGroupMembers'),
		listContractGroups: op('contracts.listContractGroups'),
		listContractLines: op('contracts.listContractLines'),
		listContractMeaAllocations: op('contracts.listContractMeaAllocations'),
		listContractRenewalTemplates: op('contracts.listContractRenewalTemplates'),
		listContractTxnHistories: op('contracts.listContractTxnHistories'),
		listContractTypes: op('contracts.listContractTypes'),
		listContractUsages: op('contracts.listContractUsages'),
		listContracts: op('contracts.listContracts'),
		listEvergreenTemplates: op('contracts.listEvergreenTemplates'),
		listExpenseScheduleLines: op('contracts.listExpenseScheduleLines'),
		listExpenseSchedules: op('contracts.listExpenseSchedules'),
		listExpenseTemplateLines: op('contracts.listExpenseTemplateLines'),
		listExpenseTemplates: op('contracts.listExpenseTemplates'),
		listExpenses: op('contracts.listExpenses'),
		listHistoricalScheduleRuns: op('contracts.listHistoricalScheduleRuns'),
		listMeaCategories: op('contracts.listMeaCategories'),
		listMeaPriceListEntries: op('contracts.listMeaPriceListEntries'),
		listMeaPriceListEntryLines: op('contracts.listMeaPriceListEntryLines'),
		listMeaPriceLists: op('contracts.listMeaPriceLists'),
		listRevenueScheduleLines: op('contracts.listRevenueScheduleLines'),
		listRevenueSchedules: op('contracts.listRevenueSchedules'),
		listRevenueTemplates: op('contracts.listRevenueTemplates'),
		postContract: op('contracts.postContract'),
		postContractLine: op('contracts.postContractLine'),
		postExpense: op('contracts.postExpense'),
		postExpenseScheduleLine: op('contracts.postExpenseScheduleLine'),
		postRevenueScheduleLine: op('contracts.postRevenueScheduleLine'),
		reallocateExpenseSchedule: op('contracts.reallocateExpenseSchedule'),
		reallocateRevenueSchedule: op('contracts.reallocateRevenueSchedule'),
		reestimateContractLine: op('contracts.reestimateContractLine'),
		renewContract: op('contracts.renewContract'),
		resumeSchedulesContract: op('contracts.resumeSchedulesContract'),
		resumeSchedulesContractLine: op('contracts.resumeSchedulesContractLine'),
		resumeSchedulesExpense: op('contracts.resumeSchedulesExpense'),
		revalueContractLine: op('contracts.revalueContractLine'),
		uncancelContract: op('contracts.uncancelContract'),
		uncancelContractLine: op('contracts.uncancelContractLine'),
		unpostExpenseScheduleLine: op('contracts.unpostExpenseScheduleLine'),
		unpostRevenueScheduleLine: op('contracts.unpostRevenueScheduleLine'),
		updateBillingPriceList: op('contracts.updateBillingPriceList'),
		updateBillingPriceListEntry: op('contracts.updateBillingPriceListEntry'),
		updateBillingPriceListEntryLine: op(
			'contracts.updateBillingPriceListEntryLine',
		),
		updateBillingPriceListEntryLineTier: op(
			'contracts.updateBillingPriceListEntryLineTier',
		),
		updateBillingSchedule: op('contracts.updateBillingSchedule'),
		updateBillingTemplate: op('contracts.updateBillingTemplate'),
		updateComplianceChecklistTask: op(
			'contracts.updateComplianceChecklistTask',
		),
		updateComplianceNote: op('contracts.updateComplianceNote'),
		updateComplianceTask: op('contracts.updateComplianceTask'),
		updateContract: op('contracts.updateContract'),
		updateContractGroup: op('contracts.updateContractGroup'),
		updateContractLine: op('contracts.updateContractLine'),
		updateContractRenewalTemplate: op(
			'contracts.updateContractRenewalTemplate',
		),
		updateContractType: op('contracts.updateContractType'),
		updateContractUsage: op('contracts.updateContractUsage'),
		updateEvergreenTemplate: op('contracts.updateEvergreenTemplate'),
		updateExpense: op('contracts.updateExpense'),
		updateExpenseSchedule: op('contracts.updateExpenseSchedule'),
		updateExpenseTemplate: op('contracts.updateExpenseTemplate'),
		updateMeaCategory: op('contracts.updateMeaCategory'),
		updateMeaPriceList: op('contracts.updateMeaPriceList'),
		updateMeaPriceListEntry: op('contracts.updateMeaPriceListEntry'),
		updateMeaPriceListEntryLine: op('contracts.updateMeaPriceListEntryLine'),
		updateRevenueSchedule: op('contracts.updateRevenueSchedule'),
		updateRevenueTemplate: op('contracts.updateRevenueTemplate'),
	},
	core: {
		composite: op('core.composite'),
		createOperation: op('core.createOperation'),
		createSchedule: op('core.createSchedule'),
		createScheduledOperation: op('core.createScheduledOperation'),
		createTxnDefinition: op('core.createTxnDefinition'),
		createUserView: op('core.createUserView'),
		deleteOperation: op('core.deleteOperation'),
		deleteSchedule: op('core.deleteSchedule'),
		deleteScheduledOperation: op('core.deleteScheduledOperation'),
		deleteTxnDefinition: op('core.deleteTxnDefinition'),
		deleteUserView: op('core.deleteUserView'),
		export: op('core.export'),
		getModel: op('core.getModel'),
		getOperation: op('core.getOperation'),
		getSchedule: op('core.getSchedule'),
		getScheduledOperation: op('core.getScheduledOperation'),
		getTxnDefinition: op('core.getTxnDefinition'),
		getUserView: op('core.getUserView'),
		listAllowedOperations: op('core.listAllowedOperations'),
		listOperations: op('core.listOperations'),
		listScheduledOperations: op('core.listScheduledOperations'),
		listSchedules: op('core.listSchedules'),
		listSystemViews: op('core.listSystemViews'),
		listTxnDefinitions: op('core.listTxnDefinitions'),
		listUserViews: op('core.listUserViews'),
		query: op('core.query'),
		updateOperation: op('core.updateOperation'),
		updateSchedule: op('core.updateSchedule'),
		updateScheduledOperation: op('core.updateScheduledOperation'),
		updateTxnDefinition: op('core.updateTxnDefinition'),
		updateUserView: op('core.updateUserView'),
		view: op('core.view'),
	},
	expenses: {
		createElectronicReceipt: op('expenses.createElectronicReceipt'),
		createEmployeeExpense: op('expenses.createEmployeeExpense'),
		createEmployeeExpenseAdjustment: op(
			'expenses.createEmployeeExpenseAdjustment',
		),
		createEmployeeExpenseAdjustmentLine: op(
			'expenses.createEmployeeExpenseAdjustmentLine',
		),
		createEmployeeExpenseLine: op('expenses.createEmployeeExpenseLine'),
		createEmployeeExpensePaymentType: op(
			'expenses.createEmployeeExpensePaymentType',
		),
		createEmployeeExpenseSummary: op('expenses.createEmployeeExpenseSummary'),
		createEmployeeExpenseType: op('expenses.createEmployeeExpenseType'),
		deleteElectronicReceipt: op('expenses.deleteElectronicReceipt'),
		deleteEmployeeExpense: op('expenses.deleteEmployeeExpense'),
		deleteEmployeeExpenseAdjustment: op(
			'expenses.deleteEmployeeExpenseAdjustment',
		),
		deleteEmployeeExpenseAdjustmentLine: op(
			'expenses.deleteEmployeeExpenseAdjustmentLine',
		),
		deleteEmployeeExpenseLine: op('expenses.deleteEmployeeExpenseLine'),
		deleteEmployeeExpensePaymentType: op(
			'expenses.deleteEmployeeExpensePaymentType',
		),
		deleteEmployeeExpenseSummary: op('expenses.deleteEmployeeExpenseSummary'),
		deleteEmployeeExpenseType: op('expenses.deleteEmployeeExpenseType'),
		getElectronicReceipt: op('expenses.getElectronicReceipt'),
		getElectronicReceiptLine: op('expenses.getElectronicReceiptLine'),
		getEmployeeExpense: op('expenses.getEmployeeExpense'),
		getEmployeeExpenseAdjustment: op('expenses.getEmployeeExpenseAdjustment'),
		getEmployeeExpenseAdjustmentLine: op(
			'expenses.getEmployeeExpenseAdjustmentLine',
		),
		getEmployeeExpenseApprovalRecord: op(
			'expenses.getEmployeeExpenseApprovalRecord',
		),
		getEmployeeExpenseLine: op('expenses.getEmployeeExpenseLine'),
		getEmployeeExpensePaymentType: op('expenses.getEmployeeExpensePaymentType'),
		getEmployeeExpenseSummary: op('expenses.getEmployeeExpenseSummary'),
		getEmployeeExpenseTaxEntry: op('expenses.getEmployeeExpenseTaxEntry'),
		getEmployeeExpenseType: op('expenses.getEmployeeExpenseType'),
		getExpenseToApprove: op('expenses.getExpenseToApprove'),
		getExpenseToApproveLine: op('expenses.getExpenseToApproveLine'),
		getUnitRate: op('expenses.getUnitRate'),
		listElectronicReceiptLines: op('expenses.listElectronicReceiptLines'),
		listElectronicReceipts: op('expenses.listElectronicReceipts'),
		listEmployeeExpenseAdjustmentLines: op(
			'expenses.listEmployeeExpenseAdjustmentLines',
		),
		listEmployeeExpenseAdjustments: op(
			'expenses.listEmployeeExpenseAdjustments',
		),
		listEmployeeExpenseApprovalRecords: op(
			'expenses.listEmployeeExpenseApprovalRecords',
		),
		listEmployeeExpenseLines: op('expenses.listEmployeeExpenseLines'),
		listEmployeeExpensePaymentTypes: op(
			'expenses.listEmployeeExpensePaymentTypes',
		),
		listEmployeeExpenseSummaries: op('expenses.listEmployeeExpenseSummaries'),
		listEmployeeExpenseTaxEntries: op('expenses.listEmployeeExpenseTaxEntries'),
		listEmployeeExpenseTypes: op('expenses.listEmployeeExpenseTypes'),
		listEmployeeExpenses: op('expenses.listEmployeeExpenses'),
		listExpenseToApproveLines: op('expenses.listExpenseToApproveLines'),
		listExpenseToApproves: op('expenses.listExpenseToApproves'),
		listUnitRates: op('expenses.listUnitRates'),
		recallEmployeeExpense: op('expenses.recallEmployeeExpense'),
		reverseEmployeeExpense: op('expenses.reverseEmployeeExpense'),
		updateElectronicReceipt: op('expenses.updateElectronicReceipt'),
		updateEmployeeExpense: op('expenses.updateEmployeeExpense'),
		updateEmployeeExpenseAdjustment: op(
			'expenses.updateEmployeeExpenseAdjustment',
		),
		updateEmployeeExpenseAdjustmentLine: op(
			'expenses.updateEmployeeExpenseAdjustmentLine',
		),
		updateEmployeeExpenseLine: op('expenses.updateEmployeeExpenseLine'),
		updateEmployeeExpensePaymentType: op(
			'expenses.updateEmployeeExpensePaymentType',
		),
		updateEmployeeExpenseSummary: op('expenses.updateEmployeeExpenseSummary'),
		updateEmployeeExpenseType: op('expenses.updateEmployeeExpenseType'),
	},
	fixedAssets: {
		createAsset: op('fixedAssets.createAsset'),
		createAssetClassification: op('fixedAssets.createAssetClassification'),
		createAssetDepreciationRule: op('fixedAssets.createAssetDepreciationRule'),
		createClassificationDepreciationRule: op(
			'fixedAssets.createClassificationDepreciationRule',
		),
		createSetup: op('fixedAssets.createSetup'),
		createSetupPostingRule: op('fixedAssets.createSetupPostingRule'),
		createTransferHistory: op('fixedAssets.createTransferHistory'),
		deleteAsset: op('fixedAssets.deleteAsset'),
		deleteAssetClassification: op('fixedAssets.deleteAssetClassification'),
		deleteAssetDepreciationRule: op('fixedAssets.deleteAssetDepreciationRule'),
		deleteClassificationDepreciationRule: op(
			'fixedAssets.deleteClassificationDepreciationRule',
		),
		deleteDisposal: op('fixedAssets.deleteDisposal'),
		deleteSetup: op('fixedAssets.deleteSetup'),
		deleteSetupPostingRule: op('fixedAssets.deleteSetupPostingRule'),
		deleteTransferHistory: op('fixedAssets.deleteTransferHistory'),
		getAsset: op('fixedAssets.getAsset'),
		getAssetClassification: op('fixedAssets.getAssetClassification'),
		getAssetDepreciationRule: op('fixedAssets.getAssetDepreciationRule'),
		getClassificationDepreciationRule: op(
			'fixedAssets.getClassificationDepreciationRule',
		),
		getDepreciationMethod: op('fixedAssets.getDepreciationMethod'),
		getDepreciationSchedule: op('fixedAssets.getDepreciationSchedule'),
		getDepreciationScheduleEntry: op(
			'fixedAssets.getDepreciationScheduleEntry',
		),
		getDisposal: op('fixedAssets.getDisposal'),
		getDisposalDepreciationScheduleMap: op(
			'fixedAssets.getDisposalDepreciationScheduleMap',
		),
		getSetup: op('fixedAssets.getSetup'),
		getSetupPostingRule: op('fixedAssets.getSetupPostingRule'),
		getTransferHistory: op('fixedAssets.getTransferHistory'),
		getTransferJournalEntryMap: op('fixedAssets.getTransferJournalEntryMap'),
		listAssetClassifications: op('fixedAssets.listAssetClassifications'),
		listAssetDepreciationRules: op('fixedAssets.listAssetDepreciationRules'),
		listAssets: op('fixedAssets.listAssets'),
		listClassificationDepreciationRules: op(
			'fixedAssets.listClassificationDepreciationRules',
		),
		listDepreciationMethods: op('fixedAssets.listDepreciationMethods'),
		listDepreciationScheduleEntries: op(
			'fixedAssets.listDepreciationScheduleEntries',
		),
		listDepreciationSchedules: op('fixedAssets.listDepreciationSchedules'),
		listDisposalDepreciationScheduleMaps: op(
			'fixedAssets.listDisposalDepreciationScheduleMaps',
		),
		listDisposals: op('fixedAssets.listDisposals'),
		listSetupPostingRules: op('fixedAssets.listSetupPostingRules'),
		listSetups: op('fixedAssets.listSetups'),
		listTransferHistories: op('fixedAssets.listTransferHistories'),
		listTransferJournalEntryMaps: op(
			'fixedAssets.listTransferJournalEntryMaps',
		),
		updateAsset: op('fixedAssets.updateAsset'),
		updateAssetClassification: op('fixedAssets.updateAssetClassification'),
		updateAssetDepreciationRule: op('fixedAssets.updateAssetDepreciationRule'),
		updateClassificationDepreciationRule: op(
			'fixedAssets.updateClassificationDepreciationRule',
		),
		updateSetup: op('fixedAssets.updateSetup'),
		updateSetupPostingRule: op('fixedAssets.updateSetupPostingRule'),
		updateTransferHistory: op('fixedAssets.updateTransferHistory'),
	},
	generalLedger: {
		createAccount: op('generalLedger.createAccount'),
		createAccountAllocation: op('generalLedger.createAccountAllocation'),
		createAccountAllocationGroup: op(
			'generalLedger.createAccountAllocationGroup',
		),
		createAccountAllocationRun: op('generalLedger.createAccountAllocationRun'),
		createAccountGroup: op('generalLedger.createAccountGroup'),
		createAccountGroupPurpose: op('generalLedger.createAccountGroupPurpose'),
		createAccountNameEntityMap: op('generalLedger.createAccountNameEntityMap'),
		createAccountingSequence: op('generalLedger.createAccountingSequence'),
		createAccountingSequenceLine: op(
			'generalLedger.createAccountingSequenceLine',
		),
		createAdjustmentJournal: op('generalLedger.createAdjustmentJournal'),
		createBudget: op('generalLedger.createBudget'),
		createGaapAdjustmentJournal: op(
			'generalLedger.createGaapAdjustmentJournal',
		),
		createJournal: op('generalLedger.createJournal'),
		createJournalEntry: op('generalLedger.createJournalEntry'),
		createJournalEntryTxnTemplate: op(
			'generalLedger.createJournalEntryTxnTemplate',
		),
		createRecurringAccountAllocation: op(
			'generalLedger.createRecurringAccountAllocation',
		),
		createRecurringJournalEntry: op(
			'generalLedger.createRecurringJournalEntry',
		),
		createReportAudience: op('generalLedger.createReportAudience'),
		createReportType: op('generalLedger.createReportType'),
		createReportingAccountSet: op('generalLedger.createReportingAccountSet'),
		createReportingPeriod: op('generalLedger.createReportingPeriod'),
		createStatisticalAccount: op('generalLedger.createStatisticalAccount'),
		createStatisticalAdjustmentJournal: op(
			'generalLedger.createStatisticalAdjustmentJournal',
		),
		createStatisticalJournal: op('generalLedger.createStatisticalJournal'),
		createStatisticalJournalEntry: op(
			'generalLedger.createStatisticalJournalEntry',
		),
		createTaxAdjustmentJournal: op('generalLedger.createTaxAdjustmentJournal'),
		createTxnAllocationTemplate: op(
			'generalLedger.createTxnAllocationTemplate',
		),
		createUserDefinedBook: op('generalLedger.createUserDefinedBook'),
		createUserDefinedJournal: op('generalLedger.createUserDefinedJournal'),
		deleteAccount: op('generalLedger.deleteAccount'),
		deleteAccountAllocation: op('generalLedger.deleteAccountAllocation'),
		deleteAccountAllocationGroup: op(
			'generalLedger.deleteAccountAllocationGroup',
		),
		deleteAccountAllocationRun: op('generalLedger.deleteAccountAllocationRun'),
		deleteAccountGroup: op('generalLedger.deleteAccountGroup'),
		deleteAccountGroupPurpose: op('generalLedger.deleteAccountGroupPurpose'),
		deleteAccountNameEntityMap: op('generalLedger.deleteAccountNameEntityMap'),
		deleteAccountingSequence: op('generalLedger.deleteAccountingSequence'),
		deleteAccountingSequenceLine: op(
			'generalLedger.deleteAccountingSequenceLine',
		),
		deleteAdjustmentJournal: op('generalLedger.deleteAdjustmentJournal'),
		deleteBudget: op('generalLedger.deleteBudget'),
		deleteFinancialGraph: op('generalLedger.deleteFinancialGraph'),
		deleteGaapAdjustmentJournal: op(
			'generalLedger.deleteGaapAdjustmentJournal',
		),
		deleteJournal: op('generalLedger.deleteJournal'),
		deleteJournalEntry: op('generalLedger.deleteJournalEntry'),
		deleteJournalEntryLine: op('generalLedger.deleteJournalEntryLine'),
		deleteJournalEntryTxnTemplate: op(
			'generalLedger.deleteJournalEntryTxnTemplate',
		),
		deleteJournalEntryTxnTemplateLine: op(
			'generalLedger.deleteJournalEntryTxnTemplateLine',
		),
		deleteRecurringAccountAllocation: op(
			'generalLedger.deleteRecurringAccountAllocation',
		),
		deleteRecurringJournalEntry: op(
			'generalLedger.deleteRecurringJournalEntry',
		),
		deleteRecurringJournalEntryLine: op(
			'generalLedger.deleteRecurringJournalEntryLine',
		),
		deleteReportAudience: op('generalLedger.deleteReportAudience'),
		deleteReportType: op('generalLedger.deleteReportType'),
		deleteReportingAccount: op('generalLedger.deleteReportingAccount'),
		deleteReportingAccountSet: op('generalLedger.deleteReportingAccountSet'),
		deleteReportingAccountSetPermission: op(
			'generalLedger.deleteReportingAccountSetPermission',
		),
		deleteReportingPeriod: op('generalLedger.deleteReportingPeriod'),
		deleteStatisticalAccount: op('generalLedger.deleteStatisticalAccount'),
		deleteStatisticalAdjustmentJournal: op(
			'generalLedger.deleteStatisticalAdjustmentJournal',
		),
		deleteStatisticalJournal: op('generalLedger.deleteStatisticalJournal'),
		deleteStatisticalJournalEntry: op(
			'generalLedger.deleteStatisticalJournalEntry',
		),
		deleteTaxAdjustmentJournal: op('generalLedger.deleteTaxAdjustmentJournal'),
		deleteTxnAllocationTemplate: op(
			'generalLedger.deleteTxnAllocationTemplate',
		),
		deleteUserDefinedBook: op('generalLedger.deleteUserDefinedBook'),
		deleteUserDefinedJournal: op('generalLedger.deleteUserDefinedJournal'),
		getAccount: op('generalLedger.getAccount'),
		getAccountAllocation: op('generalLedger.getAccountAllocation'),
		getAccountAllocationBasis: op('generalLedger.getAccountAllocationBasis'),
		getAccountAllocationGroup: op('generalLedger.getAccountAllocationGroup'),
		getAccountAllocationGroupMember: op(
			'generalLedger.getAccountAllocationGroupMember',
		),
		getAccountAllocationReverse: op(
			'generalLedger.getAccountAllocationReverse',
		),
		getAccountAllocationRun: op('generalLedger.getAccountAllocationRun'),
		getAccountAllocationSource: op('generalLedger.getAccountAllocationSource'),
		getAccountAllocationTarget: op('generalLedger.getAccountAllocationTarget'),
		getAccountCategory: op('generalLedger.getAccountCategory'),
		getAccountGroup: op('generalLedger.getAccountGroup'),
		getAccountGroupCategoryMember: op(
			'generalLedger.getAccountGroupCategoryMember',
		),
		getAccountGroupComputation: op('generalLedger.getAccountGroupComputation'),
		getAccountGroupHierarchy: op('generalLedger.getAccountGroupHierarchy'),
		getAccountGroupMap: op('generalLedger.getAccountGroupMap'),
		getAccountGroupMember: op('generalLedger.getAccountGroupMember'),
		getAccountGroupPurpose: op('generalLedger.getAccountGroupPurpose'),
		getAccountNameEntityMap: op('generalLedger.getAccountNameEntityMap'),
		getAccountRange: op('generalLedger.getAccountRange'),
		getAccountingSequence: op('generalLedger.getAccountingSequence'),
		getAccountingSequenceLine: op('generalLedger.getAccountingSequenceLine'),
		getAdjustmentJournal: op('generalLedger.getAdjustmentJournal'),
		getBudget: op('generalLedger.getBudget'),
		getBudgetDetail: op('generalLedger.getBudgetDetail'),
		getFinancialGraph: op('generalLedger.getFinancialGraph'),
		getGaapAdjustmentJournal: op('generalLedger.getGaapAdjustmentJournal'),
		getJournal: op('generalLedger.getJournal'),
		getJournalEntry: op('generalLedger.getJournalEntry'),
		getJournalEntryLine: op('generalLedger.getJournalEntryLine'),
		getJournalEntryTaxEntry: op('generalLedger.getJournalEntryTaxEntry'),
		getJournalEntryTxnTemplate: op('generalLedger.getJournalEntryTxnTemplate'),
		getJournalEntryTxnTemplateLine: op(
			'generalLedger.getJournalEntryTxnTemplateLine',
		),
		getRecurringAccountAllocation: op(
			'generalLedger.getRecurringAccountAllocation',
		),
		getRecurringJournalEntry: op('generalLedger.getRecurringJournalEntry'),
		getRecurringJournalEntryLine: op(
			'generalLedger.getRecurringJournalEntryLine',
		),
		getReportAudience: op('generalLedger.getReportAudience'),
		getReportType: op('generalLedger.getReportType'),
		getReportingAccount: op('generalLedger.getReportingAccount'),
		getReportingAccountMap: op('generalLedger.getReportingAccountMap'),
		getReportingAccountSet: op('generalLedger.getReportingAccountSet'),
		getReportingAccountSetPermission: op(
			'generalLedger.getReportingAccountSetPermission',
		),
		getReportingCategory: op('generalLedger.getReportingCategory'),
		getReportingPeriod: op('generalLedger.getReportingPeriod'),
		getStatisticalAccount: op('generalLedger.getStatisticalAccount'),
		getStatisticalAdjustmentJournal: op(
			'generalLedger.getStatisticalAdjustmentJournal',
		),
		getStatisticalJournal: op('generalLedger.getStatisticalJournal'),
		getStatisticalJournalEntry: op('generalLedger.getStatisticalJournalEntry'),
		getStatisticalJournalEntryLine: op(
			'generalLedger.getStatisticalJournalEntryLine',
		),
		getTaxAdjustmentJournal: op('generalLedger.getTaxAdjustmentJournal'),
		getTxnAllocationTemplate: op('generalLedger.getTxnAllocationTemplate'),
		getTxnAllocationTemplateLine: op(
			'generalLedger.getTxnAllocationTemplateLine',
		),
		getUserDefinedBook: op('generalLedger.getUserDefinedBook'),
		getUserDefinedJournal: op('generalLedger.getUserDefinedJournal'),
		listAccountAllocationBasises: op(
			'generalLedger.listAccountAllocationBasises',
		),
		listAccountAllocationGroupMembers: op(
			'generalLedger.listAccountAllocationGroupMembers',
		),
		listAccountAllocationGroups: op(
			'generalLedger.listAccountAllocationGroups',
		),
		listAccountAllocationReverses: op(
			'generalLedger.listAccountAllocationReverses',
		),
		listAccountAllocationRuns: op('generalLedger.listAccountAllocationRuns'),
		listAccountAllocationSources: op(
			'generalLedger.listAccountAllocationSources',
		),
		listAccountAllocationTargets: op(
			'generalLedger.listAccountAllocationTargets',
		),
		listAccountAllocations: op('generalLedger.listAccountAllocations'),
		listAccountCategories: op('generalLedger.listAccountCategories'),
		listAccountGroupCategoryMembers: op(
			'generalLedger.listAccountGroupCategoryMembers',
		),
		listAccountGroupComputations: op(
			'generalLedger.listAccountGroupComputations',
		),
		listAccountGroupHierarchies: op(
			'generalLedger.listAccountGroupHierarchies',
		),
		listAccountGroupMaps: op('generalLedger.listAccountGroupMaps'),
		listAccountGroupMembers: op('generalLedger.listAccountGroupMembers'),
		listAccountGroupPurposes: op('generalLedger.listAccountGroupPurposes'),
		listAccountGroups: op('generalLedger.listAccountGroups'),
		listAccountNameEntityMaps: op('generalLedger.listAccountNameEntityMaps'),
		listAccountRanges: op('generalLedger.listAccountRanges'),
		listAccountingSequenceLines: op(
			'generalLedger.listAccountingSequenceLines',
		),
		listAccountingSequences: op('generalLedger.listAccountingSequences'),
		listAccounts: op('generalLedger.listAccounts'),
		listAdjustmentJournals: op('generalLedger.listAdjustmentJournals'),
		listBudgetDetails: op('generalLedger.listBudgetDetails'),
		listBudgets: op('generalLedger.listBudgets'),
		listFinancialGraphs: op('generalLedger.listFinancialGraphs'),
		listGaapAdjustmentJournals: op('generalLedger.listGaapAdjustmentJournals'),
		listJournalEntries: op('generalLedger.listJournalEntries'),
		listJournalEntryLines: op('generalLedger.listJournalEntryLines'),
		listJournalEntryTaxEntries: op('generalLedger.listJournalEntryTaxEntries'),
		listJournalEntryTxnTemplateLines: op(
			'generalLedger.listJournalEntryTxnTemplateLines',
		),
		listJournalEntryTxnTemplates: op(
			'generalLedger.listJournalEntryTxnTemplates',
		),
		listJournals: op('generalLedger.listJournals'),
		listRecurringAccountAllocations: op(
			'generalLedger.listRecurringAccountAllocations',
		),
		listRecurringJournalEntries: op(
			'generalLedger.listRecurringJournalEntries',
		),
		listRecurringJournalEntryLines: op(
			'generalLedger.listRecurringJournalEntryLines',
		),
		listReportAudiences: op('generalLedger.listReportAudiences'),
		listReportTypes: op('generalLedger.listReportTypes'),
		listReportingAccountMaps: op('generalLedger.listReportingAccountMaps'),
		listReportingAccountSetPermissions: op(
			'generalLedger.listReportingAccountSetPermissions',
		),
		listReportingAccountSets: op('generalLedger.listReportingAccountSets'),
		listReportingAccounts: op('generalLedger.listReportingAccounts'),
		listReportingCategories: op('generalLedger.listReportingCategories'),
		listReportingPeriods: op('generalLedger.listReportingPeriods'),
		listStatisticalAccounts: op('generalLedger.listStatisticalAccounts'),
		listStatisticalAdjustmentJournals: op(
			'generalLedger.listStatisticalAdjustmentJournals',
		),
		listStatisticalJournalEntries: op(
			'generalLedger.listStatisticalJournalEntries',
		),
		listStatisticalJournalEntryLines: op(
			'generalLedger.listStatisticalJournalEntryLines',
		),
		listStatisticalJournals: op('generalLedger.listStatisticalJournals'),
		listTaxAdjustmentJournals: op('generalLedger.listTaxAdjustmentJournals'),
		listTxnAllocationTemplateLines: op(
			'generalLedger.listTxnAllocationTemplateLines',
		),
		listTxnAllocationTemplates: op('generalLedger.listTxnAllocationTemplates'),
		listUserDefinedBooks: op('generalLedger.listUserDefinedBooks'),
		listUserDefinedJournals: op('generalLedger.listUserDefinedJournals'),
		restartAccountAllocationRun: op(
			'generalLedger.restartAccountAllocationRun',
		),
		updateAccount: op('generalLedger.updateAccount'),
		updateAccountAllocation: op('generalLedger.updateAccountAllocation'),
		updateAccountAllocationBasis: op(
			'generalLedger.updateAccountAllocationBasis',
		),
		updateAccountAllocationGroup: op(
			'generalLedger.updateAccountAllocationGroup',
		),
		updateAccountAllocationReverse: op(
			'generalLedger.updateAccountAllocationReverse',
		),
		updateAccountAllocationSource: op(
			'generalLedger.updateAccountAllocationSource',
		),
		updateAccountAllocationTarget: op(
			'generalLedger.updateAccountAllocationTarget',
		),
		updateAccountGroup: op('generalLedger.updateAccountGroup'),
		updateAccountGroupPurpose: op('generalLedger.updateAccountGroupPurpose'),
		updateAccountNameEntityMap: op('generalLedger.updateAccountNameEntityMap'),
		updateAccountingSequence: op('generalLedger.updateAccountingSequence'),
		updateAccountingSequenceLine: op(
			'generalLedger.updateAccountingSequenceLine',
		),
		updateAdjustmentJournal: op('generalLedger.updateAdjustmentJournal'),
		updateBudget: op('generalLedger.updateBudget'),
		updateGaapAdjustmentJournal: op(
			'generalLedger.updateGaapAdjustmentJournal',
		),
		updateJournal: op('generalLedger.updateJournal'),
		updateJournalEntry: op('generalLedger.updateJournalEntry'),
		updateJournalEntryTxnTemplate: op(
			'generalLedger.updateJournalEntryTxnTemplate',
		),
		updateRecurringAccountAllocation: op(
			'generalLedger.updateRecurringAccountAllocation',
		),
		updateRecurringJournalEntry: op(
			'generalLedger.updateRecurringJournalEntry',
		),
		updateRecurringJournalEntryLine: op(
			'generalLedger.updateRecurringJournalEntryLine',
		),
		updateReportAudience: op('generalLedger.updateReportAudience'),
		updateReportType: op('generalLedger.updateReportType'),
		updateReportingAccountSet: op('generalLedger.updateReportingAccountSet'),
		updateReportingPeriod: op('generalLedger.updateReportingPeriod'),
		updateStatisticalAccount: op('generalLedger.updateStatisticalAccount'),
		updateStatisticalAdjustmentJournal: op(
			'generalLedger.updateStatisticalAdjustmentJournal',
		),
		updateStatisticalJournal: op('generalLedger.updateStatisticalJournal'),
		updateStatisticalJournalEntry: op(
			'generalLedger.updateStatisticalJournalEntry',
		),
		updateTaxAdjustmentJournal: op('generalLedger.updateTaxAdjustmentJournal'),
		updateTxnAllocationTemplate: op(
			'generalLedger.updateTxnAllocationTemplate',
		),
		updateUserDefinedBook: op('generalLedger.updateUserDefinedBook'),
		updateUserDefinedJournal: op('generalLedger.updateUserDefinedJournal'),
	},
	inventoryControl: {
		createAisle: op('inventoryControl.createAisle'),
		createBin: op('inventoryControl.createBin'),
		createBinFace: op('inventoryControl.createBinFace'),
		createBinSize: op('inventoryControl.createBinSize'),
		createCycle: op('inventoryControl.createCycle'),
		createCycleCount: op('inventoryControl.createCycleCount'),
		createItem: op('inventoryControl.createItem'),
		createItemCrossReference: op('inventoryControl.createItemCrossReference'),
		createItemGlGroup: op('inventoryControl.createItemGlGroup'),
		createItemGroup: op('inventoryControl.createItemGroup'),
		createItemWarehouseInventory: op(
			'inventoryControl.createItemWarehouseInventory',
		),
		createItemWarehouseStandardCost: op(
			'inventoryControl.createItemWarehouseStandardCost',
		),
		createItemWarehouseVendor: op('inventoryControl.createItemWarehouseVendor'),
		createKitComponent: op('inventoryControl.createKitComponent'),
		createLandedCostCategory: op('inventoryControl.createLandedCostCategory'),
		createLotCategory: op('inventoryControl.createLotCategory'),
		createNamedDocument: op('inventoryControl.createNamedDocument'),
		createPriceList: op('inventoryControl.createPriceList'),
		createPriceListEntry: op('inventoryControl.createPriceListEntry'),
		createProductLine: op('inventoryControl.createProductLine'),
		createReplenishmentForecast: op(
			'inventoryControl.createReplenishmentForecast',
		),
		createRow: op('inventoryControl.createRow'),
		createSerialMask: op('inventoryControl.createSerialMask'),
		createStockableKitDocument: op(
			'inventoryControl.createStockableKitDocument',
		),
		createTotal: op('inventoryControl.createTotal'),
		createTxnDefinition: op('inventoryControl.createTxnDefinition'),
		createTxnDefinitionCogsGlDetail: op(
			'inventoryControl.createTxnDefinitionCogsGlDetail',
		),
		createTxnDefinitionEntityDetail: op(
			'inventoryControl.createTxnDefinitionEntityDetail',
		),
		createTxnDefinitionSource: op('inventoryControl.createTxnDefinitionSource'),
		createTxnDefinitionSubtotalDetail: op(
			'inventoryControl.createTxnDefinitionSubtotalDetail',
		),
		createTxnDefinitionTotalDetail: op(
			'inventoryControl.createTxnDefinitionTotalDetail',
		),
		createUnitOfMeasure: op('inventoryControl.createUnitOfMeasure'),
		createUnitOfMeasureGroup: op('inventoryControl.createUnitOfMeasureGroup'),
		createValuationMaintenance: op(
			'inventoryControl.createValuationMaintenance',
		),
		createWarehouse: op('inventoryControl.createWarehouse'),
		createWarehouseGroup: op('inventoryControl.createWarehouseGroup'),
		createWarehouseTransfer: op('inventoryControl.createWarehouseTransfer'),
		createZone: op('inventoryControl.createZone'),
		deleteAisle: op('inventoryControl.deleteAisle'),
		deleteBin: op('inventoryControl.deleteBin'),
		deleteBinFace: op('inventoryControl.deleteBinFace'),
		deleteBinSize: op('inventoryControl.deleteBinSize'),
		deleteCycle: op('inventoryControl.deleteCycle'),
		deleteCycleCount: op('inventoryControl.deleteCycleCount'),
		deleteCycleCountLine: op('inventoryControl.deleteCycleCountLine'),
		deleteItem: op('inventoryControl.deleteItem'),
		deleteItemCrossReference: op('inventoryControl.deleteItemCrossReference'),
		deleteItemGlGroup: op('inventoryControl.deleteItemGlGroup'),
		deleteItemGroup: op('inventoryControl.deleteItemGroup'),
		deleteItemWarehouseInventory: op(
			'inventoryControl.deleteItemWarehouseInventory',
		),
		deleteItemWarehouseStandardCost: op(
			'inventoryControl.deleteItemWarehouseStandardCost',
		),
		deleteItemWarehouseVendor: op('inventoryControl.deleteItemWarehouseVendor'),
		deleteKitComponent: op('inventoryControl.deleteKitComponent'),
		deleteLandedCostCategory: op('inventoryControl.deleteLandedCostCategory'),
		deleteLotCategory: op('inventoryControl.deleteLotCategory'),
		deleteNamedDocument: op('inventoryControl.deleteNamedDocument'),
		deletePriceList: op('inventoryControl.deletePriceList'),
		deletePriceListEntry: op('inventoryControl.deletePriceListEntry'),
		deleteProductLine: op('inventoryControl.deleteProductLine'),
		deleteReplenishmentForecast: op(
			'inventoryControl.deleteReplenishmentForecast',
		),
		deleteReplenishmentForecastLine: op(
			'inventoryControl.deleteReplenishmentForecastLine',
		),
		deleteRow: op('inventoryControl.deleteRow'),
		deleteSerialMask: op('inventoryControl.deleteSerialMask'),
		deleteStockableKitDocument: op(
			'inventoryControl.deleteStockableKitDocument',
		),
		deleteTotal: op('inventoryControl.deleteTotal'),
		deleteTxnDefinition: op('inventoryControl.deleteTxnDefinition'),
		deleteTxnDefinitionCogsGlDetail: op(
			'inventoryControl.deleteTxnDefinitionCogsGlDetail',
		),
		deleteTxnDefinitionEntityDetail: op(
			'inventoryControl.deleteTxnDefinitionEntityDetail',
		),
		deleteTxnDefinitionSource: op('inventoryControl.deleteTxnDefinitionSource'),
		deleteTxnDefinitionSubtotalDetail: op(
			'inventoryControl.deleteTxnDefinitionSubtotalDetail',
		),
		deleteTxnDefinitionTotalDetail: op(
			'inventoryControl.deleteTxnDefinitionTotalDetail',
		),
		deleteUnitOfMeasure: op('inventoryControl.deleteUnitOfMeasure'),
		deleteUnitOfMeasureGroup: op('inventoryControl.deleteUnitOfMeasureGroup'),
		deleteValuationMaintenance: op(
			'inventoryControl.deleteValuationMaintenance',
		),
		deleteWarehouse: op('inventoryControl.deleteWarehouse'),
		deleteWarehouseGroup: op('inventoryControl.deleteWarehouseGroup'),
		deleteWarehouseTransfer: op('inventoryControl.deleteWarehouseTransfer'),
		deleteZone: op('inventoryControl.deleteZone'),
		getAisle: op('inventoryControl.getAisle'),
		getBin: op('inventoryControl.getBin'),
		getBinFace: op('inventoryControl.getBinFace'),
		getBinSize: op('inventoryControl.getBinSize'),
		getCycle: op('inventoryControl.getCycle'),
		getCycleCount: op('inventoryControl.getCycleCount'),
		getCycleCountLine: op('inventoryControl.getCycleCountLine'),
		getDocument: op('inventoryControl.getDocument'),
		getDocumentHistory: op('inventoryControl.getDocumentHistory'),
		getDocumentLine: op('inventoryControl.getDocumentLine'),
		getDocumentLineDetail: op('inventoryControl.getDocumentLineDetail'),
		getDocumentLineSuppliesDetail: op(
			'inventoryControl.getDocumentLineSuppliesDetail',
		),
		getDocumentSubtotal: op('inventoryControl.getDocumentSubtotal'),
		getItem: op('inventoryControl.getItem'),
		getItemCrossReference: op('inventoryControl.getItemCrossReference'),
		getItemGlGroup: op('inventoryControl.getItemGlGroup'),
		getItemGroup: op('inventoryControl.getItemGroup'),
		getItemLandedCost: op('inventoryControl.getItemLandedCost'),
		getItemVendor: op('inventoryControl.getItemVendor'),
		getItemWarehouseAvailableInventory: op(
			'inventoryControl.getItemWarehouseAvailableInventory',
		),
		getItemWarehouseInventory: op('inventoryControl.getItemWarehouseInventory'),
		getItemWarehouseStandardCost: op(
			'inventoryControl.getItemWarehouseStandardCost',
		),
		getItemWarehouseVendor: op('inventoryControl.getItemWarehouseVendor'),
		getKitComponent: op('inventoryControl.getKitComponent'),
		getLandedCostCategory: op('inventoryControl.getLandedCostCategory'),
		getLotCategory: op('inventoryControl.getLotCategory'),
		getNamedDocument: op('inventoryControl.getNamedDocument'),
		getNamedDocumentLine: op('inventoryControl.getNamedDocumentLine'),
		getPostingSummary: op('inventoryControl.getPostingSummary'),
		getPriceList: op('inventoryControl.getPriceList'),
		getPriceListEntry: op('inventoryControl.getPriceListEntry'),
		getProductLine: op('inventoryControl.getProductLine'),
		getReplenishmentForecast: op('inventoryControl.getReplenishmentForecast'),
		getReplenishmentForecastLine: op(
			'inventoryControl.getReplenishmentForecastLine',
		),
		getReplenishmentRun: op('inventoryControl.getReplenishmentRun'),
		getReplenishmentRunLine: op('inventoryControl.getReplenishmentRunLine'),
		getRow: op('inventoryControl.getRow'),
		getSerialMask: op('inventoryControl.getSerialMask'),
		getStockableKitDocument: op('inventoryControl.getStockableKitDocument'),
		getStockableKitDocumentLine: op(
			'inventoryControl.getStockableKitDocumentLine',
		),
		getSuppliesDocument: op('inventoryControl.getSuppliesDocument'),
		getSuppliesDocumentDetail: op('inventoryControl.getSuppliesDocumentDetail'),
		getTotal: op('inventoryControl.getTotal'),
		getTxnDefinition: op('inventoryControl.getTxnDefinition'),
		getTxnDefinitionCogsGlDetail: op(
			'inventoryControl.getTxnDefinitionCogsGlDetail',
		),
		getTxnDefinitionEntityDetail: op(
			'inventoryControl.getTxnDefinitionEntityDetail',
		),
		getTxnDefinitionSource: op('inventoryControl.getTxnDefinitionSource'),
		getTxnDefinitionSubtotalDetail: op(
			'inventoryControl.getTxnDefinitionSubtotalDetail',
		),
		getTxnDefinitionTotalDetail: op(
			'inventoryControl.getTxnDefinitionTotalDetail',
		),
		getUnitOfMeasure: op('inventoryControl.getUnitOfMeasure'),
		getUnitOfMeasureGroup: op('inventoryControl.getUnitOfMeasureGroup'),
		getValuationMaintenance: op('inventoryControl.getValuationMaintenance'),
		getWarehouse: op('inventoryControl.getWarehouse'),
		getWarehouseGroup: op('inventoryControl.getWarehouseGroup'),
		getWarehouseTransfer: op('inventoryControl.getWarehouseTransfer'),
		getWarehouseTransferLine: op('inventoryControl.getWarehouseTransferLine'),
		getZone: op('inventoryControl.getZone'),
		listAisles: op('inventoryControl.listAisles'),
		listBinFaces: op('inventoryControl.listBinFaces'),
		listBinSizes: op('inventoryControl.listBinSizes'),
		listBins: op('inventoryControl.listBins'),
		listCycleCountLines: op('inventoryControl.listCycleCountLines'),
		listCycleCounts: op('inventoryControl.listCycleCounts'),
		listCycles: op('inventoryControl.listCycles'),
		listDocumentHistories: op('inventoryControl.listDocumentHistories'),
		listDocumentLineDetails: op('inventoryControl.listDocumentLineDetails'),
		listDocumentLineSuppliesDetails: op(
			'inventoryControl.listDocumentLineSuppliesDetails',
		),
		listDocumentLines: op('inventoryControl.listDocumentLines'),
		listDocumentSubtotals: op('inventoryControl.listDocumentSubtotals'),
		listDocuments: op('inventoryControl.listDocuments'),
		listItemCrossReferences: op('inventoryControl.listItemCrossReferences'),
		listItemGlGroups: op('inventoryControl.listItemGlGroups'),
		listItemGroups: op('inventoryControl.listItemGroups'),
		listItemLandedCosts: op('inventoryControl.listItemLandedCosts'),
		listItemVendors: op('inventoryControl.listItemVendors'),
		listItemWarehouseAvailableInventories: op(
			'inventoryControl.listItemWarehouseAvailableInventories',
		),
		listItemWarehouseInventories: op(
			'inventoryControl.listItemWarehouseInventories',
		),
		listItemWarehouseStandardCosts: op(
			'inventoryControl.listItemWarehouseStandardCosts',
		),
		listItemWarehouseVendors: op('inventoryControl.listItemWarehouseVendors'),
		listItems: op('inventoryControl.listItems'),
		listKitComponents: op('inventoryControl.listKitComponents'),
		listLandedCostCategories: op('inventoryControl.listLandedCostCategories'),
		listLotCategories: op('inventoryControl.listLotCategories'),
		listNamedDocumentLines: op('inventoryControl.listNamedDocumentLines'),
		listNamedDocuments: op('inventoryControl.listNamedDocuments'),
		listPostingSummaries: op('inventoryControl.listPostingSummaries'),
		listPriceListEntries: op('inventoryControl.listPriceListEntries'),
		listPriceLists: op('inventoryControl.listPriceLists'),
		listProductLines: op('inventoryControl.listProductLines'),
		listReplenishmentForecastLines: op(
			'inventoryControl.listReplenishmentForecastLines',
		),
		listReplenishmentForecasts: op(
			'inventoryControl.listReplenishmentForecasts',
		),
		listReplenishmentRunLines: op('inventoryControl.listReplenishmentRunLines'),
		listReplenishmentRuns: op('inventoryControl.listReplenishmentRuns'),
		listRows: op('inventoryControl.listRows'),
		listSerialMasks: op('inventoryControl.listSerialMasks'),
		listStockableKitDocumentLines: op(
			'inventoryControl.listStockableKitDocumentLines',
		),
		listStockableKitDocuments: op('inventoryControl.listStockableKitDocuments'),
		listSuppliesDocumentDetails: op(
			'inventoryControl.listSuppliesDocumentDetails',
		),
		listSuppliesDocuments: op('inventoryControl.listSuppliesDocuments'),
		listTotals: op('inventoryControl.listTotals'),
		listTxnDefinitionCogsGlDetails: op(
			'inventoryControl.listTxnDefinitionCogsGlDetails',
		),
		listTxnDefinitionEntityDetails: op(
			'inventoryControl.listTxnDefinitionEntityDetails',
		),
		listTxnDefinitionSources: op('inventoryControl.listTxnDefinitionSources'),
		listTxnDefinitionSubtotalDetails: op(
			'inventoryControl.listTxnDefinitionSubtotalDetails',
		),
		listTxnDefinitionTotalDetails: op(
			'inventoryControl.listTxnDefinitionTotalDetails',
		),
		listTxnDefinitions: op('inventoryControl.listTxnDefinitions'),
		listUnitOfMeasureGroups: op('inventoryControl.listUnitOfMeasureGroups'),
		listUnitOfMeasures: op('inventoryControl.listUnitOfMeasures'),
		listValuationMaintenances: op('inventoryControl.listValuationMaintenances'),
		listWarehouseGroups: op('inventoryControl.listWarehouseGroups'),
		listWarehouseTransferLines: op(
			'inventoryControl.listWarehouseTransferLines',
		),
		listWarehouseTransfers: op('inventoryControl.listWarehouseTransfers'),
		listWarehouses: op('inventoryControl.listWarehouses'),
		listZones: op('inventoryControl.listZones'),
		updateAisle: op('inventoryControl.updateAisle'),
		updateBin: op('inventoryControl.updateBin'),
		updateBinFace: op('inventoryControl.updateBinFace'),
		updateBinSize: op('inventoryControl.updateBinSize'),
		updateCycle: op('inventoryControl.updateCycle'),
		updateCycleCount: op('inventoryControl.updateCycleCount'),
		updateItem: op('inventoryControl.updateItem'),
		updateItemCrossReference: op('inventoryControl.updateItemCrossReference'),
		updateItemGlGroup: op('inventoryControl.updateItemGlGroup'),
		updateItemGroup: op('inventoryControl.updateItemGroup'),
		updateItemWarehouseInventory: op(
			'inventoryControl.updateItemWarehouseInventory',
		),
		updateItemWarehouseStandardCost: op(
			'inventoryControl.updateItemWarehouseStandardCost',
		),
		updateItemWarehouseVendor: op('inventoryControl.updateItemWarehouseVendor'),
		updateKitComponent: op('inventoryControl.updateKitComponent'),
		updateLandedCostCategory: op('inventoryControl.updateLandedCostCategory'),
		updateLotCategory: op('inventoryControl.updateLotCategory'),
		updateNamedDocument: op('inventoryControl.updateNamedDocument'),
		updatePriceList: op('inventoryControl.updatePriceList'),
		updatePriceListEntry: op('inventoryControl.updatePriceListEntry'),
		updateProductLine: op('inventoryControl.updateProductLine'),
		updateReplenishmentForecast: op(
			'inventoryControl.updateReplenishmentForecast',
		),
		updateRow: op('inventoryControl.updateRow'),
		updateSerialMask: op('inventoryControl.updateSerialMask'),
		updateStockableKitDocument: op(
			'inventoryControl.updateStockableKitDocument',
		),
		updateTotal: op('inventoryControl.updateTotal'),
		updateTxnDefinition: op('inventoryControl.updateTxnDefinition'),
		updateTxnDefinitionCogsGlDetail: op(
			'inventoryControl.updateTxnDefinitionCogsGlDetail',
		),
		updateTxnDefinitionEntityDetail: op(
			'inventoryControl.updateTxnDefinitionEntityDetail',
		),
		updateTxnDefinitionSource: op('inventoryControl.updateTxnDefinitionSource'),
		updateTxnDefinitionSubtotalDetail: op(
			'inventoryControl.updateTxnDefinitionSubtotalDetail',
		),
		updateTxnDefinitionTotalDetail: op(
			'inventoryControl.updateTxnDefinitionTotalDetail',
		),
		updateUnitOfMeasure: op('inventoryControl.updateUnitOfMeasure'),
		updateUnitOfMeasureGroup: op('inventoryControl.updateUnitOfMeasureGroup'),
		updateWarehouse: op('inventoryControl.updateWarehouse'),
		updateWarehouseGroup: op('inventoryControl.updateWarehouseGroup'),
		updateWarehouseTransfer: op('inventoryControl.updateWarehouseTransfer'),
		updateZone: op('inventoryControl.updateZone'),
	},
	orderEntry: {
		createCustomerGlGroup: op('orderEntry.createCustomerGlGroup'),
		createNamedDocument: op('orderEntry.createNamedDocument'),
		createNamedDocumentLine: op('orderEntry.createNamedDocumentLine'),
		createNamedRecurringDocument: op('orderEntry.createNamedRecurringDocument'),
		createPriceList: op('orderEntry.createPriceList'),
		createPriceListEntry: op('orderEntry.createPriceListEntry'),
		createPriceListEntryTier: op('orderEntry.createPriceListEntryTier'),
		createPriceSchedule: op('orderEntry.createPriceSchedule'),
		createRecurringSchedule: op('orderEntry.createRecurringSchedule'),
		createRenewalTemplate: op('orderEntry.createRenewalTemplate'),
		createSubtotalTemplate: op('orderEntry.createSubtotalTemplate'),
		createSubtotalTemplateLine: op('orderEntry.createSubtotalTemplateLine'),
		createTxnDefinition: op('orderEntry.createTxnDefinition'),
		createTxnDefinitionEntitySettingDetail: op(
			'orderEntry.createTxnDefinitionEntitySettingDetail',
		),
		createTxnDefinitionInventoryTotalDetail: op(
			'orderEntry.createTxnDefinitionInventoryTotalDetail',
		),
		createTxnDefinitionSourceDocumentDetail: op(
			'orderEntry.createTxnDefinitionSourceDocumentDetail',
		),
		createTxnDefinitionSubtotalDetail: op(
			'orderEntry.createTxnDefinitionSubtotalDetail',
		),
		deleteCustomerGlGroup: op('orderEntry.deleteCustomerGlGroup'),
		deleteNamedDocument: op('orderEntry.deleteNamedDocument'),
		deleteNamedDocumentLine: op('orderEntry.deleteNamedDocumentLine'),
		deleteNamedRecurringDocument: op('orderEntry.deleteNamedRecurringDocument'),
		deletePriceList: op('orderEntry.deletePriceList'),
		deletePriceListEntry: op('orderEntry.deletePriceListEntry'),
		deletePriceListEntryTier: op('orderEntry.deletePriceListEntryTier'),
		deletePriceSchedule: op('orderEntry.deletePriceSchedule'),
		deleteRecurringDocumentLine: op('orderEntry.deleteRecurringDocumentLine'),
		deleteRecurringSchedule: op('orderEntry.deleteRecurringSchedule'),
		deleteRenewalTemplate: op('orderEntry.deleteRenewalTemplate'),
		deleteSubtotalTemplate: op('orderEntry.deleteSubtotalTemplate'),
		deleteSubtotalTemplateLine: op('orderEntry.deleteSubtotalTemplateLine'),
		deleteTxnBuyToOrderPreference: op(
			'orderEntry.deleteTxnBuyToOrderPreference',
		),
		deleteTxnDefinition: op('orderEntry.deleteTxnDefinition'),
		deleteTxnDefinitionAdditionalGlDetail: op(
			'orderEntry.deleteTxnDefinitionAdditionalGlDetail',
		),
		deleteTxnDefinitionArDirectGlDetail: op(
			'orderEntry.deleteTxnDefinitionArDirectGlDetail',
		),
		deleteTxnDefinitionCogsGlDetail: op(
			'orderEntry.deleteTxnDefinitionCogsGlDetail',
		),
		deleteTxnDefinitionEntitySettingDetail: op(
			'orderEntry.deleteTxnDefinitionEntitySettingDetail',
		),
		deleteTxnDefinitionInventoryTotalDetail: op(
			'orderEntry.deleteTxnDefinitionInventoryTotalDetail',
		),
		deleteTxnDefinitionSourceDocumentDetail: op(
			'orderEntry.deleteTxnDefinitionSourceDocumentDetail',
		),
		deleteTxnDefinitionSubtotalDetail: op(
			'orderEntry.deleteTxnDefinitionSubtotalDetail',
		),
		deleteTxnDropShipPreference: op('orderEntry.deleteTxnDropShipPreference'),
		generatePdfDocument: op('orderEntry.generatePdfDocument'),
		getCustomerGlGroup: op('orderEntry.getCustomerGlGroup'),
		getDocument: op('orderEntry.getDocument'),
		getDocumentConfigurationPreference: op(
			'orderEntry.getDocumentConfigurationPreference',
		),
		getDocumentHistory: op('orderEntry.getDocumentHistory'),
		getDocumentLine: op('orderEntry.getDocumentLine'),
		getDocumentLineDetail: op('orderEntry.getDocumentLineDetail'),
		getDocumentLineSubtotal: op('orderEntry.getDocumentLineSubtotal'),
		getDocumentSubtotal: op('orderEntry.getDocumentSubtotal'),
		getNamedDocument: op('orderEntry.getNamedDocument'),
		getNamedDocumentLine: op('orderEntry.getNamedDocumentLine'),
		getNamedRecurringDocument: op('orderEntry.getNamedRecurringDocument'),
		getPriceList: op('orderEntry.getPriceList'),
		getPriceListEntry: op('orderEntry.getPriceListEntry'),
		getPriceListEntryTier: op('orderEntry.getPriceListEntryTier'),
		getPriceSchedule: op('orderEntry.getPriceSchedule'),
		getRecurringDocument: op('orderEntry.getRecurringDocument'),
		getRecurringDocumentLine: op('orderEntry.getRecurringDocumentLine'),
		getRecurringDocumentSubtotal: op('orderEntry.getRecurringDocumentSubtotal'),
		getRecurringSchedule: op('orderEntry.getRecurringSchedule'),
		getRenewalTemplate: op('orderEntry.getRenewalTemplate'),
		getSubtotalTemplate: op('orderEntry.getSubtotalTemplate'),
		getSubtotalTemplateLine: op('orderEntry.getSubtotalTemplateLine'),
		getTxnBuyToOrderPreference: op('orderEntry.getTxnBuyToOrderPreference'),
		getTxnDefinition: op('orderEntry.getTxnDefinition'),
		getTxnDefinitionAdditionalGlDetail: op(
			'orderEntry.getTxnDefinitionAdditionalGlDetail',
		),
		getTxnDefinitionArDirectGlDetail: op(
			'orderEntry.getTxnDefinitionArDirectGlDetail',
		),
		getTxnDefinitionCogsGlDetail: op('orderEntry.getTxnDefinitionCogsGlDetail'),
		getTxnDefinitionEntitySettingDetail: op(
			'orderEntry.getTxnDefinitionEntitySettingDetail',
		),
		getTxnDefinitionInventoryTotalDetail: op(
			'orderEntry.getTxnDefinitionInventoryTotalDetail',
		),
		getTxnDefinitionSourceDocumentDetail: op(
			'orderEntry.getTxnDefinitionSourceDocumentDetail',
		),
		getTxnDefinitionSubtotalDetail: op(
			'orderEntry.getTxnDefinitionSubtotalDetail',
		),
		getTxnDropShipPreference: op('orderEntry.getTxnDropShipPreference'),
		listCustomerGlGroups: op('orderEntry.listCustomerGlGroups'),
		listDocumentConfigurationPreferences: op(
			'orderEntry.listDocumentConfigurationPreferences',
		),
		listDocumentHistories: op('orderEntry.listDocumentHistories'),
		listDocumentLineDetails: op('orderEntry.listDocumentLineDetails'),
		listDocumentLineSubtotals: op('orderEntry.listDocumentLineSubtotals'),
		listDocumentLines: op('orderEntry.listDocumentLines'),
		listDocumentSubtotals: op('orderEntry.listDocumentSubtotals'),
		listDocuments: op('orderEntry.listDocuments'),
		listNamedDocumentLines: op('orderEntry.listNamedDocumentLines'),
		listNamedDocuments: op('orderEntry.listNamedDocuments'),
		listNamedRecurringDocuments: op('orderEntry.listNamedRecurringDocuments'),
		listPriceListEntries: op('orderEntry.listPriceListEntries'),
		listPriceListEntryTiers: op('orderEntry.listPriceListEntryTiers'),
		listPriceLists: op('orderEntry.listPriceLists'),
		listPriceSchedules: op('orderEntry.listPriceSchedules'),
		listRecurringDocumentLines: op('orderEntry.listRecurringDocumentLines'),
		listRecurringDocumentSubtotals: op(
			'orderEntry.listRecurringDocumentSubtotals',
		),
		listRecurringDocuments: op('orderEntry.listRecurringDocuments'),
		listRecurringSchedules: op('orderEntry.listRecurringSchedules'),
		listRenewalTemplates: op('orderEntry.listRenewalTemplates'),
		listSubtotalTemplateLines: op('orderEntry.listSubtotalTemplateLines'),
		listSubtotalTemplates: op('orderEntry.listSubtotalTemplates'),
		listTxnBuyToOrderPreferences: op('orderEntry.listTxnBuyToOrderPreferences'),
		listTxnDefinitionAdditionalGlDetails: op(
			'orderEntry.listTxnDefinitionAdditionalGlDetails',
		),
		listTxnDefinitionArDirectGlDetails: op(
			'orderEntry.listTxnDefinitionArDirectGlDetails',
		),
		listTxnDefinitionCogsGlDetails: op(
			'orderEntry.listTxnDefinitionCogsGlDetails',
		),
		listTxnDefinitionEntitySettingDetails: op(
			'orderEntry.listTxnDefinitionEntitySettingDetails',
		),
		listTxnDefinitionInventoryTotalDetails: op(
			'orderEntry.listTxnDefinitionInventoryTotalDetails',
		),
		listTxnDefinitionSourceDocumentDetails: op(
			'orderEntry.listTxnDefinitionSourceDocumentDetails',
		),
		listTxnDefinitionSubtotalDetails: op(
			'orderEntry.listTxnDefinitionSubtotalDetails',
		),
		listTxnDefinitions: op('orderEntry.listTxnDefinitions'),
		listTxnDropShipPreferences: op('orderEntry.listTxnDropShipPreferences'),
		updateCustomerGlGroup: op('orderEntry.updateCustomerGlGroup'),
		updateDocumentConfigurationPreference: op(
			'orderEntry.updateDocumentConfigurationPreference',
		),
		updateNamedDocument: op('orderEntry.updateNamedDocument'),
		updateNamedDocumentLine: op('orderEntry.updateNamedDocumentLine'),
		updateNamedRecurringDocument: op('orderEntry.updateNamedRecurringDocument'),
		updatePriceList: op('orderEntry.updatePriceList'),
		updatePriceListEntry: op('orderEntry.updatePriceListEntry'),
		updatePriceListEntryTier: op('orderEntry.updatePriceListEntryTier'),
		updatePriceSchedule: op('orderEntry.updatePriceSchedule'),
		updateRecurringSchedule: op('orderEntry.updateRecurringSchedule'),
		updateRenewalTemplate: op('orderEntry.updateRenewalTemplate'),
		updateSubtotalTemplate: op('orderEntry.updateSubtotalTemplate'),
		updateSubtotalTemplateLine: op('orderEntry.updateSubtotalTemplateLine'),
		updateTxnBuyToOrderPreference: op(
			'orderEntry.updateTxnBuyToOrderPreference',
		),
		updateTxnDefinition: op('orderEntry.updateTxnDefinition'),
		updateTxnDefinitionAdditionalGlDetail: op(
			'orderEntry.updateTxnDefinitionAdditionalGlDetail',
		),
		updateTxnDefinitionArDirectGlDetail: op(
			'orderEntry.updateTxnDefinitionArDirectGlDetail',
		),
		updateTxnDefinitionCogsGlDetail: op(
			'orderEntry.updateTxnDefinitionCogsGlDetail',
		),
		updateTxnDefinitionEntitySettingDetail: op(
			'orderEntry.updateTxnDefinitionEntitySettingDetail',
		),
		updateTxnDefinitionInventoryTotalDetail: op(
			'orderEntry.updateTxnDefinitionInventoryTotalDetail',
		),
		updateTxnDefinitionSourceDocumentDetail: op(
			'orderEntry.updateTxnDefinitionSourceDocumentDetail',
		),
		updateTxnDefinitionSubtotalDetail: op(
			'orderEntry.updateTxnDefinitionSubtotalDetail',
		),
		updateTxnDropShipPreference: op('orderEntry.updateTxnDropShipPreference'),
	},
	projects: {
		createEmployeeOutOfOffice: op('projects.createEmployeeOutOfOffice'),
		createPositionSkill: op('projects.createPositionSkill'),
		createProject: op('projects.createProject'),
		createProjectBillingTemplate: op('projects.createProjectBillingTemplate'),
		createProjectGroup: op('projects.createProjectGroup'),
		createProjectObservedPercentCompleted: op(
			'projects.createProjectObservedPercentCompleted',
		),
		createProjectResource: op('projects.createProjectResource'),
		createProjectStatus: op('projects.createProjectStatus'),
		createProjectType: op('projects.createProjectType'),
		createTask: op('projects.createTask'),
		createTaskGroup: op('projects.createTaskGroup'),
		createTaskObservedPercentCompleted: op(
			'projects.createTaskObservedPercentCompleted',
		),
		createTaskResource: op('projects.createTaskResource'),
		deleteEmployeeOutOfOffice: op('projects.deleteEmployeeOutOfOffice'),
		deletePositionSkill: op('projects.deletePositionSkill'),
		deleteProject: op('projects.deleteProject'),
		deleteProjectBillingTemplate: op('projects.deleteProjectBillingTemplate'),
		deleteProjectGroup: op('projects.deleteProjectGroup'),
		deleteProjectObservedPercentCompleted: op(
			'projects.deleteProjectObservedPercentCompleted',
		),
		deleteProjectResource: op('projects.deleteProjectResource'),
		deleteProjectStatus: op('projects.deleteProjectStatus'),
		deleteProjectType: op('projects.deleteProjectType'),
		deleteTask: op('projects.deleteTask'),
		deleteTaskGroup: op('projects.deleteTaskGroup'),
		deleteTaskObservedPercentCompleted: op(
			'projects.deleteTaskObservedPercentCompleted',
		),
		deleteTaskResource: op('projects.deleteTaskResource'),
		deleteTxnRule: op('projects.deleteTxnRule'),
		getEmployeeOutOfOffice: op('projects.getEmployeeOutOfOffice'),
		getEmployeeOutOfOfficeLine: op('projects.getEmployeeOutOfOfficeLine'),
		getInvoiceRun: op('projects.getInvoiceRun'),
		getPositionSkill: op('projects.getPositionSkill'),
		getProject: op('projects.getProject'),
		getProjectBillingTemplate: op('projects.getProjectBillingTemplate'),
		getProjectBillingTemplateMilestone: op(
			'projects.getProjectBillingTemplateMilestone',
		),
		getProjectGroup: op('projects.getProjectGroup'),
		getProjectGroupMember: op('projects.getProjectGroupMember'),
		getProjectObservedPercentCompleted: op(
			'projects.getProjectObservedPercentCompleted',
		),
		getProjectResource: op('projects.getProjectResource'),
		getProjectStatus: op('projects.getProjectStatus'),
		getProjectType: op('projects.getProjectType'),
		getTask: op('projects.getTask'),
		getTaskGroup: op('projects.getTaskGroup'),
		getTaskObservedPercentCompleted: op(
			'projects.getTaskObservedPercentCompleted',
		),
		getTaskResource: op('projects.getTaskResource'),
		getTxnRule: op('projects.getTxnRule'),
		getTxnRuleDetail: op('projects.getTxnRuleDetail'),
		listEmployeeOutOfOfficeLines: op('projects.listEmployeeOutOfOfficeLines'),
		listEmployeeOutOfOffices: op('projects.listEmployeeOutOfOffices'),
		listInvoiceRuns: op('projects.listInvoiceRuns'),
		listPositionSkills: op('projects.listPositionSkills'),
		listProjectBillingTemplateMilestones: op(
			'projects.listProjectBillingTemplateMilestones',
		),
		listProjectBillingTemplates: op('projects.listProjectBillingTemplates'),
		listProjectGroupMembers: op('projects.listProjectGroupMembers'),
		listProjectGroups: op('projects.listProjectGroups'),
		listProjectObservedPercentCompleteds: op(
			'projects.listProjectObservedPercentCompleteds',
		),
		listProjectResources: op('projects.listProjectResources'),
		listProjectStatuses: op('projects.listProjectStatuses'),
		listProjectTypes: op('projects.listProjectTypes'),
		listProjects: op('projects.listProjects'),
		listTaskGroups: op('projects.listTaskGroups'),
		listTaskObservedPercentCompleteds: op(
			'projects.listTaskObservedPercentCompleteds',
		),
		listTaskResources: op('projects.listTaskResources'),
		listTasks: op('projects.listTasks'),
		listTxnRuleDetails: op('projects.listTxnRuleDetails'),
		listTxnRules: op('projects.listTxnRules'),
		updateEmployeeOutOfOffice: op('projects.updateEmployeeOutOfOffice'),
		updatePositionSkill: op('projects.updatePositionSkill'),
		updateProject: op('projects.updateProject'),
		updateProjectBillingTemplate: op('projects.updateProjectBillingTemplate'),
		updateProjectGroup: op('projects.updateProjectGroup'),
		updateProjectObservedPercentCompleted: op(
			'projects.updateProjectObservedPercentCompleted',
		),
		updateProjectResource: op('projects.updateProjectResource'),
		updateProjectStatus: op('projects.updateProjectStatus'),
		updateProjectType: op('projects.updateProjectType'),
		updateTask: op('projects.updateTask'),
		updateTaskGroup: op('projects.updateTaskGroup'),
		updateTaskObservedPercentCompleted: op(
			'projects.updateTaskObservedPercentCompleted',
		),
		updateTaskResource: op('projects.updateTaskResource'),
	},
	purchasing: {
		approveDocument: op('purchasing.approveDocument'),
		createNamedDocument: op('purchasing.createNamedDocument'),
		createNamedDocumentLine: op('purchasing.createNamedDocumentLine'),
		createNamedRecurringDocument: op('purchasing.createNamedRecurringDocument'),
		createPriceList: op('purchasing.createPriceList'),
		createPriceListEntry: op('purchasing.createPriceListEntry'),
		createPriceSchedule: op('purchasing.createPriceSchedule'),
		createSecondaryVendor: op('purchasing.createSecondaryVendor'),
		createSubtotalTemplate: op('purchasing.createSubtotalTemplate'),
		createSubtotalTemplateLine: op('purchasing.createSubtotalTemplateLine'),
		createTxnDefinitionApDirectGlDetail: op(
			'purchasing.createTxnDefinitionApDirectGlDetail',
		),
		createTxnDefinitionEntitySettingDetail: op(
			'purchasing.createTxnDefinitionEntitySettingDetail',
		),
		createTxnDefinitionInventoryTotalDetail: op(
			'purchasing.createTxnDefinitionInventoryTotalDetail',
		),
		createTxnDefinitionSourceDocumentDetail: op(
			'purchasing.createTxnDefinitionSourceDocumentDetail',
		),
		createTxnDefinitionSubtotalDetail: op(
			'purchasing.createTxnDefinitionSubtotalDetail',
		),
		createVendorGlGroup: op('purchasing.createVendorGlGroup'),
		declineDocument: op('purchasing.declineDocument'),
		deleteNamedDocument: op('purchasing.deleteNamedDocument'),
		deleteNamedDocumentLine: op('purchasing.deleteNamedDocumentLine'),
		deleteNamedRecurringDocument: op('purchasing.deleteNamedRecurringDocument'),
		deletePriceList: op('purchasing.deletePriceList'),
		deletePriceListEntry: op('purchasing.deletePriceListEntry'),
		deletePriceSchedule: op('purchasing.deletePriceSchedule'),
		deleteRecurringDocumentLine: op('purchasing.deleteRecurringDocumentLine'),
		deleteSecondaryVendor: op('purchasing.deleteSecondaryVendor'),
		deleteSubtotalTemplate: op('purchasing.deleteSubtotalTemplate'),
		deleteSubtotalTemplateLine: op('purchasing.deleteSubtotalTemplateLine'),
		deleteTxnDefinition: op('purchasing.deleteTxnDefinition'),
		deleteTxnDefinitionAdditionalGlDetail: op(
			'purchasing.deleteTxnDefinitionAdditionalGlDetail',
		),
		deleteTxnDefinitionApDirectGlDetail: op(
			'purchasing.deleteTxnDefinitionApDirectGlDetail',
		),
		deleteTxnDefinitionEntitySettingDetail: op(
			'purchasing.deleteTxnDefinitionEntitySettingDetail',
		),
		deleteTxnDefinitionInventoryTotalDetail: op(
			'purchasing.deleteTxnDefinitionInventoryTotalDetail',
		),
		deleteTxnDefinitionSourceDocumentDetail: op(
			'purchasing.deleteTxnDefinitionSourceDocumentDetail',
		),
		deleteTxnDefinitionSubtotalDetail: op(
			'purchasing.deleteTxnDefinitionSubtotalDetail',
		),
		deleteVendorGlGroup: op('purchasing.deleteVendorGlGroup'),
		getDocument: op('purchasing.getDocument'),
		getDocumentConfigurationPreference: op(
			'purchasing.getDocumentConfigurationPreference',
		),
		getDocumentHistory: op('purchasing.getDocumentHistory'),
		getDocumentLine: op('purchasing.getDocumentLine'),
		getDocumentLineDetail: op('purchasing.getDocumentLineDetail'),
		getDocumentLineSubtotal: op('purchasing.getDocumentLineSubtotal'),
		getDocumentSubtotal: op('purchasing.getDocumentSubtotal'),
		getNamedDocument: op('purchasing.getNamedDocument'),
		getNamedDocumentLine: op('purchasing.getNamedDocumentLine'),
		getNamedRecurringDocument: op('purchasing.getNamedRecurringDocument'),
		getPriceList: op('purchasing.getPriceList'),
		getPriceListEntry: op('purchasing.getPriceListEntry'),
		getPriceSchedule: op('purchasing.getPriceSchedule'),
		getRecurringDocument: op('purchasing.getRecurringDocument'),
		getRecurringDocumentLine: op('purchasing.getRecurringDocumentLine'),
		getRecurringDocumentSubtotal: op('purchasing.getRecurringDocumentSubtotal'),
		getSecondaryVendor: op('purchasing.getSecondaryVendor'),
		getSubtotalTemplate: op('purchasing.getSubtotalTemplate'),
		getSubtotalTemplateLine: op('purchasing.getSubtotalTemplateLine'),
		getTxnAutomationPreference: op('purchasing.getTxnAutomationPreference'),
		getTxnAutomationWithoutMatchPreference: op(
			'purchasing.getTxnAutomationWithoutMatchPreference',
		),
		getTxnDefinition: op('purchasing.getTxnDefinition'),
		getTxnDefinitionAdditionalGlDetail: op(
			'purchasing.getTxnDefinitionAdditionalGlDetail',
		),
		getTxnDefinitionApDirectGlDetail: op(
			'purchasing.getTxnDefinitionApDirectGlDetail',
		),
		getTxnDefinitionEntitySettingDetail: op(
			'purchasing.getTxnDefinitionEntitySettingDetail',
		),
		getTxnDefinitionInventoryTotalDetail: op(
			'purchasing.getTxnDefinitionInventoryTotalDetail',
		),
		getTxnDefinitionSourceDocumentDetail: op(
			'purchasing.getTxnDefinitionSourceDocumentDetail',
		),
		getTxnDefinitionSubtotalDetail: op(
			'purchasing.getTxnDefinitionSubtotalDetail',
		),
		getTxnMatchTolerancePreference: op(
			'purchasing.getTxnMatchTolerancePreference',
		),
		getVendorGlGroup: op('purchasing.getVendorGlGroup'),
		listDocumentConfigurationPreferences: op(
			'purchasing.listDocumentConfigurationPreferences',
		),
		listDocumentHistories: op('purchasing.listDocumentHistories'),
		listDocumentLineDetails: op('purchasing.listDocumentLineDetails'),
		listDocumentLineSubtotals: op('purchasing.listDocumentLineSubtotals'),
		listDocumentLines: op('purchasing.listDocumentLines'),
		listDocumentSubtotals: op('purchasing.listDocumentSubtotals'),
		listDocuments: op('purchasing.listDocuments'),
		listNamedDocumentLines: op('purchasing.listNamedDocumentLines'),
		listNamedDocuments: op('purchasing.listNamedDocuments'),
		listNamedRecurringDocuments: op('purchasing.listNamedRecurringDocuments'),
		listPriceListEntries: op('purchasing.listPriceListEntries'),
		listPriceLists: op('purchasing.listPriceLists'),
		listPriceSchedules: op('purchasing.listPriceSchedules'),
		listRecurringDocumentLines: op('purchasing.listRecurringDocumentLines'),
		listRecurringDocumentSubtotals: op(
			'purchasing.listRecurringDocumentSubtotals',
		),
		listRecurringDocuments: op('purchasing.listRecurringDocuments'),
		listSecondaryVendors: op('purchasing.listSecondaryVendors'),
		listSubtotalTemplateLines: op('purchasing.listSubtotalTemplateLines'),
		listSubtotalTemplates: op('purchasing.listSubtotalTemplates'),
		listTxnAutomationPreferences: op('purchasing.listTxnAutomationPreferences'),
		listTxnAutomationWithoutMatchPreferences: op(
			'purchasing.listTxnAutomationWithoutMatchPreferences',
		),
		listTxnDefinitionAdditionalGlDetails: op(
			'purchasing.listTxnDefinitionAdditionalGlDetails',
		),
		listTxnDefinitionApDirectGlDetails: op(
			'purchasing.listTxnDefinitionApDirectGlDetails',
		),
		listTxnDefinitionEntitySettingDetails: op(
			'purchasing.listTxnDefinitionEntitySettingDetails',
		),
		listTxnDefinitionInventoryTotalDetails: op(
			'purchasing.listTxnDefinitionInventoryTotalDetails',
		),
		listTxnDefinitionSourceDocumentDetails: op(
			'purchasing.listTxnDefinitionSourceDocumentDetails',
		),
		listTxnDefinitionSubtotalDetails: op(
			'purchasing.listTxnDefinitionSubtotalDetails',
		),
		listTxnDefinitions: op('purchasing.listTxnDefinitions'),
		listTxnMatchTolerancePreferences: op(
			'purchasing.listTxnMatchTolerancePreferences',
		),
		listVendorGlGroups: op('purchasing.listVendorGlGroups'),
		postTxnDefinition: op('purchasing.postTxnDefinition'),
		submitDocument: op('purchasing.submitDocument'),
		updateDocumentConfigurationPreference: op(
			'purchasing.updateDocumentConfigurationPreference',
		),
		updateNamedDocument: op('purchasing.updateNamedDocument'),
		updateNamedDocumentLine: op('purchasing.updateNamedDocumentLine'),
		updateNamedRecurringDocument: op('purchasing.updateNamedRecurringDocument'),
		updatePriceList: op('purchasing.updatePriceList'),
		updatePriceListEntry: op('purchasing.updatePriceListEntry'),
		updatePriceSchedule: op('purchasing.updatePriceSchedule'),
		updateSecondaryVendor: op('purchasing.updateSecondaryVendor'),
		updateSubtotalTemplate: op('purchasing.updateSubtotalTemplate'),
		updateSubtotalTemplateLine: op('purchasing.updateSubtotalTemplateLine'),
		updateTxnAutomationPreference: op(
			'purchasing.updateTxnAutomationPreference',
		),
		updateTxnAutomationWithoutMatchPreference: op(
			'purchasing.updateTxnAutomationWithoutMatchPreference',
		),
		updateTxnDefinition: op('purchasing.updateTxnDefinition'),
		updateTxnDefinitionAdditionalGlDetail: op(
			'purchasing.updateTxnDefinitionAdditionalGlDetail',
		),
		updateTxnDefinitionApDirectGlDetail: op(
			'purchasing.updateTxnDefinitionApDirectGlDetail',
		),
		updateTxnDefinitionEntitySettingDetail: op(
			'purchasing.updateTxnDefinitionEntitySettingDetail',
		),
		updateTxnDefinitionInventoryTotalDetail: op(
			'purchasing.updateTxnDefinitionInventoryTotalDetail',
		),
		updateTxnDefinitionSourceDocumentDetail: op(
			'purchasing.updateTxnDefinitionSourceDocumentDetail',
		),
		updateTxnDefinitionSubtotalDetail: op(
			'purchasing.updateTxnDefinitionSubtotalDetail',
		),
		updateTxnMatchTolerancePreference: op(
			'purchasing.updateTxnMatchTolerancePreference',
		),
		updateVendorGlGroup: op('purchasing.updateVendorGlGroup'),
	},
	reports: {
		cancel: op('reports.cancel'),
		cashManagementBankRegister: op('reports.cashManagementBankRegister'),
		cashManagementCheckRegister: op('reports.cashManagementCheckRegister'),
		createInteractiveCustomReport: op('reports.createInteractiveCustomReport'),
		deleteInteractiveCustomReport: op('reports.deleteInteractiveCustomReport'),
		deleteStoredReport: op('reports.deleteStoredReport'),
		download: op('reports.download'),
		generalLedgerAccountBalance: op('reports.generalLedgerAccountBalance'),
		generalLedgerAccountBalanceByDimension: op(
			'reports.generalLedgerAccountBalanceByDimension',
		),
		generalLedgerAccountGroupHierarchy: op(
			'reports.generalLedgerAccountGroupHierarchy',
		),
		generalLedgerDetails: op('reports.generalLedgerDetails'),
		generalLedgerTrialBalance: op('reports.generalLedgerTrialBalance'),
		getInteractiveCustomReport: op('reports.getInteractiveCustomReport'),
		getStatus: op('reports.getStatus'),
		getStoredReport: op('reports.getStoredReport'),
		getStoredReportErrorRecord: op('reports.getStoredReportErrorRecord'),
		inventoryControlInventoryValuation: op(
			'reports.inventoryControlInventoryValuation',
		),
		inventoryControlItemActivity: op('reports.inventoryControlItemActivity'),
		listInteractiveCustomReports: op('reports.listInteractiveCustomReports'),
		listStoredReportErrorRecords: op('reports.listStoredReportErrorRecords'),
		listStoredReports: op('reports.listStoredReports'),
		retrieveStoredReport: op('reports.retrieveStoredReport'),
		updateInteractiveCustomReport: op('reports.updateInteractiveCustomReport'),
	},
	tax: {
		createAccountLabelTaxGroup: op('tax.createAccountLabelTaxGroup'),
		createContactTaxGroup: op('tax.createContactTaxGroup'),
		createItemTaxGroup: op('tax.createItemTaxGroup'),
		createOrderEntryTaxDetail: op('tax.createOrderEntryTaxDetail'),
		createOrderEntryTaxSchedule: op('tax.createOrderEntryTaxSchedule'),
		createPurchasingTaxDetail: op('tax.createPurchasingTaxDetail'),
		createPurchasingTaxSchedule: op('tax.createPurchasingTaxSchedule'),
		createTaxAuthority: op('tax.createTaxAuthority'),
		createTaxReturn: op('tax.createTaxReturn'),
		deleteAccountLabelTaxGroup: op('tax.deleteAccountLabelTaxGroup'),
		deleteContactTaxGroup: op('tax.deleteContactTaxGroup'),
		deleteItemTaxGroup: op('tax.deleteItemTaxGroup'),
		deleteOrderEntryTaxDetail: op('tax.deleteOrderEntryTaxDetail'),
		deleteOrderEntryTaxSchedule: op('tax.deleteOrderEntryTaxSchedule'),
		deletePurchasingTaxDetail: op('tax.deletePurchasingTaxDetail'),
		deletePurchasingTaxSchedule: op('tax.deletePurchasingTaxSchedule'),
		deleteTaxAuthority: op('tax.deleteTaxAuthority'),
		deleteTaxReturn: op('tax.deleteTaxReturn'),
		deleteTaxSolution: op('tax.deleteTaxSolution'),
		getAccountLabelTaxGroup: op('tax.getAccountLabelTaxGroup'),
		getContactTaxGroup: op('tax.getContactTaxGroup'),
		getItemTaxGroup: op('tax.getItemTaxGroup'),
		getItemTaxGroupItemMap: op('tax.getItemTaxGroupItemMap'),
		getOrderEntryTaxDetail: op('tax.getOrderEntryTaxDetail'),
		getOrderEntryTaxSchedule: op('tax.getOrderEntryTaxSchedule'),
		getOrderEntryTaxScheduleDetail: op('tax.getOrderEntryTaxScheduleDetail'),
		getPurchasingTaxDetail: op('tax.getPurchasingTaxDetail'),
		getPurchasingTaxSchedule: op('tax.getPurchasingTaxSchedule'),
		getPurchasingTaxScheduleDetail: op('tax.getPurchasingTaxScheduleDetail'),
		getTaxAuthority: op('tax.getTaxAuthority'),
		getTaxDetail: op('tax.getTaxDetail'),
		getTaxRecord: op('tax.getTaxRecord'),
		getTaxReturn: op('tax.getTaxReturn'),
		getTaxSolution: op('tax.getTaxSolution'),
		listAccountLabelTaxGroups: op('tax.listAccountLabelTaxGroups'),
		listContactTaxGroups: op('tax.listContactTaxGroups'),
		listItemTaxGroupItemMaps: op('tax.listItemTaxGroupItemMaps'),
		listItemTaxGroups: op('tax.listItemTaxGroups'),
		listOrderEntryTaxDetails: op('tax.listOrderEntryTaxDetails'),
		listOrderEntryTaxScheduleDetails: op(
			'tax.listOrderEntryTaxScheduleDetails',
		),
		listOrderEntryTaxSchedules: op('tax.listOrderEntryTaxSchedules'),
		listPurchasingTaxDetails: op('tax.listPurchasingTaxDetails'),
		listPurchasingTaxScheduleDetails: op(
			'tax.listPurchasingTaxScheduleDetails',
		),
		listPurchasingTaxSchedules: op('tax.listPurchasingTaxSchedules'),
		listTaxAuthorities: op('tax.listTaxAuthorities'),
		listTaxDetails: op('tax.listTaxDetails'),
		listTaxRecords: op('tax.listTaxRecords'),
		listTaxReturns: op('tax.listTaxReturns'),
		listTaxSolutions: op('tax.listTaxSolutions'),
		updateAccountLabelTaxGroup: op('tax.updateAccountLabelTaxGroup'),
		updateContactTaxGroup: op('tax.updateContactTaxGroup'),
		updateItemTaxGroup: op('tax.updateItemTaxGroup'),
		updateOrderEntryTaxDetail: op('tax.updateOrderEntryTaxDetail'),
		updateOrderEntryTaxSchedule: op('tax.updateOrderEntryTaxSchedule'),
		updatePurchasingTaxDetail: op('tax.updatePurchasingTaxDetail'),
		updatePurchasingTaxSchedule: op('tax.updatePurchasingTaxSchedule'),
		updateTaxAuthority: op('tax.updateTaxAuthority'),
		updateTaxReturn: op('tax.updateTaxReturn'),
	},
	time: {
		createTimeType: op('time.createTimeType'),
		createTimesheet: op('time.createTimesheet'),
		createTimesheetLine: op('time.createTimesheetLine'),
		createTimesheetRule: op('time.createTimesheetRule'),
		deleteTimeType: op('time.deleteTimeType'),
		deleteTimesheet: op('time.deleteTimesheet'),
		deleteTimesheetLine: op('time.deleteTimesheetLine'),
		deleteTimesheetRule: op('time.deleteTimesheetRule'),
		getTimeType: op('time.getTimeType'),
		getTimesheet: op('time.getTimesheet'),
		getTimesheetApprovalRecord: op('time.getTimesheetApprovalRecord'),
		getTimesheetLine: op('time.getTimesheetLine'),
		getTimesheetRule: op('time.getTimesheetRule'),
		getTimesheetToApprove: op('time.getTimesheetToApprove'),
		listTimeTypes: op('time.listTimeTypes'),
		listTimesheetApprovalRecords: op('time.listTimesheetApprovalRecords'),
		listTimesheetLines: op('time.listTimesheetLines'),
		listTimesheetRules: op('time.listTimesheetRules'),
		listTimesheetToApproves: op('time.listTimesheetToApproves'),
		listTimesheets: op('time.listTimesheets'),
		updateTimeType: op('time.updateTimeType'),
		updateTimesheet: op('time.updateTimesheet'),
		updateTimesheetLine: op('time.updateTimesheetLine'),
		updateTimesheetRule: op('time.updateTimesheetRule'),
	},
} as const;

export const sageintacctEndpointMeta = {
	'accountsPayable.approveBill': {
		riskLevel: 'destructive',
		description:
			"Approve a bill. Users with appropriate permissions can approve a bill. To be approved, a bill must have a state of `submitted` or `partiallyApproved`. Once approved, a `submitted` bill's state transitions to either `posted` or `partiallyApproved`, depending on whether all lines on the bill are released for payment.",
	},
	'accountsPayable.approvePayment': {
		riskLevel: 'destructive',
		description:
			'Approve a payment. When payment approval is enabled, approvals are based on the payment amount. Payments of a certain amount must be approved before they can be paid. When approving or declining a payment request, you can add a comment, such as the reason why a payment request is being declined.',
	},
	'accountsPayable.approveVendor': {
		riskLevel: 'destructive',
		description:
			'Approve a vendor. When vendor approval is enabled, new and recently edited vendors are automatically submitted to an approval queue. Vendors submitted to the approval queue have a state of `submitted`. Designated approvers review those vendors and either approve or decline them.',
	},
	'accountsPayable.confirmPayment': {
		riskLevel: 'destructive',
		description:
			'Confirm a payment. Payments with a status of `delivered` indicate that the payment process has been started, but the payment has not yet been confirmed and posted. For example, a check has been printed or an ACH/bank file has been generated, but the payment has not yet been confirmed in the system. When the payment is confirmed, the status changes from `delivered` to `confirmed`.',
	},
	'accountsPayable.createAccountLabel': {
		riskLevel: 'write',
		description: 'Create an account label. Creates a new account label.',
	},
	'accountsPayable.createAdjustment': {
		riskLevel: 'write',
		description: 'Create an adjustment. Creates a new adjustment.',
	},
	'accountsPayable.createAdjustmentLine': {
		riskLevel: 'write',
		description: 'Create an adjustment line. Creates a new adjustment line.',
	},
	'accountsPayable.createAdvance': {
		riskLevel: 'destructive',
		description: 'Create an advance. Creates a new advance.',
	},
	'accountsPayable.createAdvanceLine': {
		riskLevel: 'destructive',
		description: 'Create an advance line. Creates a new advance line.',
	},
	'accountsPayable.createAmortizationTemplate': {
		riskLevel: 'write',
		description:
			'Create an amortization template. Creates a new amortization template.',
	},
	'accountsPayable.createBill': {
		riskLevel: 'write',
		description:
			'Create a bill. Creates a new bill. After you create a bill, it can be moved through the normal Accounts Payable workflow.',
	},
	'accountsPayable.createBillLine': {
		riskLevel: 'write',
		description: 'Create a bill line. Creates a new bill line.',
	},
	'accountsPayable.createCheckRun': {
		riskLevel: 'write',
		description: 'Create a check run. Creates a new check run.',
	},
	'accountsPayable.createJointPayee': {
		riskLevel: 'write',
		description: 'Create a joint payee. Creates a new joint payee.',
	},
	'accountsPayable.createPayment': {
		riskLevel: 'destructive',
		description: 'Create a payment. Creates a new payment.',
	},
	'accountsPayable.createRecurringBill': {
		riskLevel: 'write',
		description:
			'Create a recurring bill. Creates a new recurring bill. Sage Intacct supports non-standard recurring transaction schedules and automatically enters and posts bills based on the defined schedule. The transaction and GL posting date for an automatically generated bill are the same, but you can change either.',
	},
	'accountsPayable.createRecurringBillLine': {
		riskLevel: 'write',
		description:
			'Create a recurring bill line. Creates a new recurring bill line.',
	},
	'accountsPayable.createSummary': {
		riskLevel: 'write',
		description: 'Create a summary. Creates a new summary.',
	},
	'accountsPayable.createTerm': {
		riskLevel: 'write',
		description: 'Create a term. Creates a new term.',
	},
	'accountsPayable.createVendor': {
		riskLevel: 'destructive',
		description:
			'Create a vendor. Creates a new vendor. When adding a new vendor, you can provide key descriptive information about that vendor and establish how you want to pay them.',
	},
	'accountsPayable.createVendorAccountNumber': {
		riskLevel: 'write',
		description:
			'Create a vendor account number. Creates a new vendor account number.',
	},
	'accountsPayable.createVendorContact': {
		riskLevel: 'write',
		description: 'Create a vendor contact. Creates a new vendor contact.',
	},
	'accountsPayable.createVendorEmailTemplate': {
		riskLevel: 'write',
		description:
			'Create a vendor email template. Creates a new vendor email template.',
	},
	'accountsPayable.createVendorGroup': {
		riskLevel: 'write',
		description: 'Create a vendor group. Creates a new vendor group.',
	},
	'accountsPayable.createVendorPaymentProvider': {
		riskLevel: 'destructive',
		description:
			'Create a vendor payment provider. Creates a new vendor payment provider.',
	},
	'accountsPayable.createVendorType': {
		riskLevel: 'write',
		description: 'Create a vendor type. Creates a new vendor type.',
	},
	'accountsPayable.declineBill': {
		riskLevel: 'destructive',
		description:
			"Decline a bill. Users with appropriate permissions can decline a bill after it's been submitted for approval. Bills with a state of `submitted` or `partiallyApproved` can be declined. Declining a bill changes the bill's state to `declined`.",
	},
	'accountsPayable.declinePayment': {
		riskLevel: 'destructive',
		description:
			'Decline a payment. When payment approval is enabled, approvals are based on the payment amount. Payments of a certain amount must be approved before they can be paid. When approving or declining a payment request, you can add a comment, such as the reason why a payment request is being declined.',
	},
	'accountsPayable.declineVendor': {
		riskLevel: 'destructive',
		description:
			'Decline a vendor. When vendor approval is enabled, new and recently edited vendors are automatically submitted to an approval queue. Vendors submitted to the approval queue have a state of `submitted`. Designated approvers review those vendors and either approve or decline them.',
	},
	'accountsPayable.deleteAccountLabel': {
		riskLevel: 'destructive',
		description: 'Delete an account label. Deletes an account label.',
	},
	'accountsPayable.deleteAdjustment': {
		riskLevel: 'destructive',
		description:
			'Delete an adjustment. Deletes an adjustment. Adjustments not applied to a bill can be deleted.',
	},
	'accountsPayable.deleteAdjustmentLine': {
		riskLevel: 'destructive',
		description: 'Delete an adjustment line. Deletes an adjustment line.',
	},
	'accountsPayable.deleteAdvance': {
		riskLevel: 'destructive',
		description:
			'Delete an advance. Deletes an advance. Only draft advances can be deleted.',
	},
	'accountsPayable.deleteAdvanceLine': {
		riskLevel: 'destructive',
		description: 'Delete an advance line. Deletes an advance line.',
	},
	'accountsPayable.deleteAmortizationTemplate': {
		riskLevel: 'destructive',
		description:
			'Delete an amortization template. Deletes an amortization template.',
	},
	'accountsPayable.deleteBill': {
		riskLevel: 'destructive',
		description:
			"Delete a bill. Deletes a bill. You can only delete unpaid bills that are in a `posted`, `draft`, or `declined` state. For partially paid bills, first cancel the payment request, which changes the bill's state to `posted`.",
	},
	'accountsPayable.deleteBillLine': {
		riskLevel: 'destructive',
		description: 'Delete a bill line. Deletes a bill line.',
	},
	'accountsPayable.deleteCheckRun': {
		riskLevel: 'destructive',
		description:
			'Delete a check run. Deletes a check run. For more information about when check runs can be deleted, see Delete a check run in the Sage Intacct Help Center.',
	},
	'accountsPayable.deleteJointPayee': {
		riskLevel: 'destructive',
		description:
			'Delete a joint payee. Deletes a joint payee. A joint payee cannot be deleted if it has been used on an AP payment.',
	},
	'accountsPayable.deletePayment': {
		riskLevel: 'destructive',
		description: 'Delete a payment. Deletes a payment.',
	},
	'accountsPayable.deleteRecurringBill': {
		riskLevel: 'destructive',
		description: 'Delete a recurring bill. Deletes a recurring bill.',
	},
	'accountsPayable.deleteRecurringBillLine': {
		riskLevel: 'destructive',
		description: 'Delete a recurring bill line. Deletes a recurring bill line.',
	},
	'accountsPayable.deleteSummary': {
		riskLevel: 'destructive',
		description:
			'Delete a summary. Deletes a summary. Only summaries with an open status that do not contain any transactions can be deleted.',
	},
	'accountsPayable.deleteTerm': {
		riskLevel: 'destructive',
		description: 'Delete a term. Deletes a term.',
	},
	'accountsPayable.deleteVendor': {
		riskLevel: 'destructive',
		description:
			"Delete a vendor. Deletes a vendor. You can only delete vendors that aren't tied to any transactions or payments.",
	},
	'accountsPayable.deleteVendorAccountNumber': {
		riskLevel: 'destructive',
		description:
			'Delete a vendor account number. Deletes a vendor account number.',
	},
	'accountsPayable.deleteVendorContact': {
		riskLevel: 'destructive',
		description: 'Delete a vendor contact. Deletes a vendor contact.',
	},
	'accountsPayable.deleteVendorEmailTemplate': {
		riskLevel: 'destructive',
		description:
			'Delete a vendor email template. Deletes a vendor email template.',
	},
	'accountsPayable.deleteVendorGroup': {
		riskLevel: 'destructive',
		description:
			'Delete a vendor group. Deletes a vendor group. Vendor groups that are not being used for reporting can be deleted.',
	},
	'accountsPayable.deleteVendorType': {
		riskLevel: 'destructive',
		description: 'Delete a vendor type. Deletes a vendor type.',
	},
	'accountsPayable.getAccountLabel': {
		riskLevel: 'read',
		description:
			'Get an account label. Returns detailed information for a specified account label.',
	},
	'accountsPayable.getAdjustment': {
		riskLevel: 'read',
		description:
			'Get an adjustment. Returns detailed information for a specified adjustment.',
	},
	'accountsPayable.getAdjustmentLine': {
		riskLevel: 'read',
		description:
			'Get an adjustment line. Returns detailed information for a specified adjustment line.',
	},
	'accountsPayable.getAdjustmentSummary': {
		riskLevel: 'read',
		description:
			'Get an adjustment summary. Returns detailed information for a specified adjustment summary.',
	},
	'accountsPayable.getAdjustmentTaxEntry': {
		riskLevel: 'read',
		description:
			'Get an adjustment tax entry. Returns detailed information for a specified adjustment tax entry.',
	},
	'accountsPayable.getAdvance': {
		riskLevel: 'read',
		description:
			'Get an advance. Returns detailed information for a specified advance.',
	},
	'accountsPayable.getAdvanceLine': {
		riskLevel: 'read',
		description:
			'Get an advance line. Returns detailed information for a specified advance line.',
	},
	'accountsPayable.getAmortizationTemplate': {
		riskLevel: 'read',
		description:
			'Get an amortization template. Returns detailed information for a specified amortization template.',
	},
	'accountsPayable.getBill': {
		riskLevel: 'read',
		description:
			'Get a bill. Returns detailed information for a specified bill.',
	},
	'accountsPayable.getBillLine': {
		riskLevel: 'read',
		description:
			'Get a bill line. Returns detailed information for a specified bill line.',
	},
	'accountsPayable.getBillSummary': {
		riskLevel: 'read',
		description:
			'Get a bill summary. Returns detailed information for a specified bill summary.',
	},
	'accountsPayable.getBillTaxEntry': {
		riskLevel: 'read',
		description:
			'Get a bill tax entry. Returns detailed information for a specified bill tax entry.',
	},
	'accountsPayable.getCheckRun': {
		riskLevel: 'read',
		description:
			'Get a check run. Returns detailed information for a specified check run.',
	},
	'accountsPayable.getJointPayee': {
		riskLevel: 'read',
		description:
			'Get a joint payee. Returns detailed information for a specified joint payee.',
	},
	'accountsPayable.getPayment': {
		riskLevel: 'read',
		description:
			'Get a payment. Returns detailed information for a specified payment.',
	},
	'accountsPayable.getPaymentDetail': {
		riskLevel: 'read',
		description:
			'Get a payment detail. Returns detailed information for a specified payment detail.',
	},
	'accountsPayable.getPaymentLine': {
		riskLevel: 'read',
		description:
			'Get a payment line. Returns detailed information for a specified payment line.',
	},
	'accountsPayable.getRecurringBill': {
		riskLevel: 'read',
		description:
			'Get a recurring bill. Returns detailed information for a specified recurring bill.',
	},
	'accountsPayable.getRecurringBillLine': {
		riskLevel: 'read',
		description:
			'Get a recurring bill line. Returns detailed information for a specified recurring bill line.',
	},
	'accountsPayable.getRecurringBillTaxEntry': {
		riskLevel: 'read',
		description:
			'Get a recurring bill tax entry. Returns detailed information for a specified recurring bill tax entry.',
	},
	'accountsPayable.getSummary': {
		riskLevel: 'read',
		description:
			'Get a summary. Returns detailed information for a specified summary.',
	},
	'accountsPayable.getTerm': {
		riskLevel: 'read',
		description:
			'Get a term. Returns detailed information for a specified term.',
	},
	'accountsPayable.getVendor': {
		riskLevel: 'read',
		description:
			'Get a vendor. Returns detailed information for a specified vendor.',
	},
	'accountsPayable.getVendorAccountNumber': {
		riskLevel: 'read',
		description:
			'Get a vendor account number. Returns detailed information for a specified vendor account number.',
	},
	'accountsPayable.getVendorBankFileSetup': {
		riskLevel: 'read',
		description:
			'Get a vendor bank file setup. Returns detailed information for a specified vendor bank file setup.',
	},
	'accountsPayable.getVendorContact': {
		riskLevel: 'read',
		description:
			'Get a vendor contact. Returns detailed information for a specified vendor contact.',
	},
	'accountsPayable.getVendorEmailTemplate': {
		riskLevel: 'read',
		description:
			'Get a vendor email template. Returns detailed information for a specified vendor email template.',
	},
	'accountsPayable.getVendorGroup': {
		riskLevel: 'read',
		description:
			'Get a vendor group. Returns detailed information for a specified vendor group.',
	},
	'accountsPayable.getVendorPaymentProvider': {
		riskLevel: 'read',
		description:
			'Get a vendor payment provider. Returns detailed information for a specified vendor payment provider.',
	},
	'accountsPayable.getVendorRestrictedDepartment': {
		riskLevel: 'read',
		description:
			'Get a vendor restricted department. Returns detailed information for a specified vendor restricted department.',
	},
	'accountsPayable.getVendorRestrictedLocation': {
		riskLevel: 'read',
		description:
			'Get a vendor restricted location. Returns detailed information for a specified vendor restricted location.',
	},
	'accountsPayable.getVendorTotal': {
		riskLevel: 'read',
		description:
			'Get a vendor total. Returns detailed information for a specified vendor total.',
	},
	'accountsPayable.getVendorType': {
		riskLevel: 'read',
		description:
			'Get a vendor type. Returns detailed information for a specified vendor type.',
	},
	'accountsPayable.listAccountLabels': {
		riskLevel: 'read',
		description:
			'List account labels. Returns a collection with a key, ID, and link for each account label.',
	},
	'accountsPayable.listAdjustmentLines': {
		riskLevel: 'read',
		description:
			'List adjustment lines. Returns a collection with a key, ID, and link for each adjustment line.',
	},
	'accountsPayable.listAdjustmentSummaries': {
		riskLevel: 'read',
		description:
			'List adjustment summaries. Returns a collection with a key, ID, and link for each adjustment summary.',
	},
	'accountsPayable.listAdjustmentTaxEntries': {
		riskLevel: 'read',
		description:
			'List adjustment tax entries. Returns a collection with a key, ID, and link for each adjustment tax entry.',
	},
	'accountsPayable.listAdjustments': {
		riskLevel: 'read',
		description:
			'List adjustments. Returns a collection with a key, ID, and link for each adjustment.',
	},
	'accountsPayable.listAdvanceLines': {
		riskLevel: 'read',
		description:
			'List advance lines. Returns a collection with a key, ID, and link for each advance line.',
	},
	'accountsPayable.listAdvances': {
		riskLevel: 'read',
		description:
			'List advances. Returns a collection with a key, ID, and link for each advance.',
	},
	'accountsPayable.listAmortizationTemplates': {
		riskLevel: 'read',
		description:
			'List amortization templates. Returns a collection with a key, ID, and link for each amortization template.',
	},
	'accountsPayable.listBillLines': {
		riskLevel: 'read',
		description:
			'List bill lines. Returns a collection with a key, ID, and link for each bill line.',
	},
	'accountsPayable.listBillSummaries': {
		riskLevel: 'read',
		description:
			'List bill summaries. Returns a collection with a key, ID, and link for each bill summary.',
	},
	'accountsPayable.listBillTaxEntries': {
		riskLevel: 'read',
		description:
			'List bill tax entries. Returns a collection with a key, ID, and link for each bill tax entry.',
	},
	'accountsPayable.listBills': {
		riskLevel: 'read',
		description:
			'List bills. Returns a collection with a key, ID, and link for each bill.',
	},
	'accountsPayable.listCheckRuns': {
		riskLevel: 'read',
		description:
			'List check runs. Returns a collection with a key, ID, and link for each check run.',
	},
	'accountsPayable.listJointPayees': {
		riskLevel: 'read',
		description:
			'List joint payees. Returns a collection with a key, ID, and link for each joint payee.',
	},
	'accountsPayable.listPaymentDetails': {
		riskLevel: 'read',
		description:
			'List payment details. Returns a collection with a key, ID, and link for each payment detail.',
	},
	'accountsPayable.listPaymentLines': {
		riskLevel: 'read',
		description:
			'List payment lines. Returns a collection with a key, ID, and link for each payment line.',
	},
	'accountsPayable.listPayments': {
		riskLevel: 'read',
		description:
			'List payments. Returns a collection with a key, ID, and link for each payment.',
	},
	'accountsPayable.listRecurringBillLines': {
		riskLevel: 'read',
		description:
			'List recurring bill lines. Returns a collection with a key, ID, and link for each recurring bill line.',
	},
	'accountsPayable.listRecurringBillTaxEntries': {
		riskLevel: 'read',
		description:
			'List recurring bill tax entries. Returns a collection with a key, ID, and link for each recurring bill tax entry.',
	},
	'accountsPayable.listRecurringBills': {
		riskLevel: 'read',
		description:
			'List recurring bills. Returns a collection with a key, ID, and link for each recurring bill.',
	},
	'accountsPayable.listSummaries': {
		riskLevel: 'read',
		description:
			'List summaries. Returns a collection with a key, ID, and link for each summary.',
	},
	'accountsPayable.listTerms': {
		riskLevel: 'read',
		description:
			'List terms. Returns a collection with a key, ID, and link for each term.',
	},
	'accountsPayable.listVendorAccountNumbers': {
		riskLevel: 'read',
		description:
			'List vendor account numbers. Returns a collection with a key, ID, and link for each vendor account number.',
	},
	'accountsPayable.listVendorBankFileSetups': {
		riskLevel: 'read',
		description:
			'List vendor bank file setups. Returns a collection with a key, ID, and link for each vendor bank file setup.',
	},
	'accountsPayable.listVendorContacts': {
		riskLevel: 'read',
		description:
			'List vendor contacts. Returns a collection with a key, ID, and link for each vendor contact.',
	},
	'accountsPayable.listVendorEmailTemplates': {
		riskLevel: 'read',
		description:
			'List vendor email templates. Returns a collection with a key, ID, and link for each vendor email template.',
	},
	'accountsPayable.listVendorGroups': {
		riskLevel: 'read',
		description:
			'List vendor groups. Returns a collection with a key, ID, and link for each vendor group.',
	},
	'accountsPayable.listVendorPaymentProviders': {
		riskLevel: 'read',
		description:
			'List vendor payment providers. Returns a collection with a key, ID, and link for each vendor payment provider.',
	},
	'accountsPayable.listVendorRestrictedDepartments': {
		riskLevel: 'read',
		description:
			'List vendor restricted departments. Returns a collection with a key, ID, and link for each vendor restricted department.',
	},
	'accountsPayable.listVendorRestrictedLocations': {
		riskLevel: 'read',
		description:
			'List vendor restricted locations. Returns a collection with a key, ID, and link for each vendor restricted location.',
	},
	'accountsPayable.listVendorTotals': {
		riskLevel: 'read',
		description:
			'List vendor totals. Returns a collection with a key, ID, and link for each vendor total.',
	},
	'accountsPayable.listVendorTypes': {
		riskLevel: 'read',
		description:
			'List vendor types. Returns a collection with a key, ID, and link for each vendor type.',
	},
	'accountsPayable.listVendors': {
		riskLevel: 'read',
		description:
			'List vendors. Returns a collection with a key, ID, and link for each vendor.',
	},
	'accountsPayable.printPayment': {
		riskLevel: 'destructive',
		description:
			'Print a payment. Print a payment when a payment method requires a physical or generated output to move the payment forward in the workflow. For example, printing a check when the payment method is check. When a payment is printed, the status changes from `approved` to `delivered`.',
	},
	'accountsPayable.recallBill': {
		riskLevel: 'write',
		description:
			'Recall a bill. To edit a bill previously submitted for approval, recall the bill. A bill can be recalled only when it is in `submitted` state. Once recalled, the bill will be in `draft` state.',
	},
	'accountsPayable.releaseBillLine': {
		riskLevel: 'destructive',
		description:
			'Release a bill line. Release a bill line for payment. If your company has enabled Release to pay, bill line items are unavailable for payment until you release them. After you release a line item, it is available for payment as part of the bill pay workflow.',
	},
	'accountsPayable.reverseAdjustment': {
		riskLevel: 'destructive',
		description:
			'Reverse an adjustment. To cancel a posted adjustment, reverse it. To cancel a paid adjustment, void the payment and then reverse the adjustment. When you reverse an adjustment, the state changes from `posted` or `paid` to `reversed`.',
	},
	'accountsPayable.reverseAdvance': {
		riskLevel: 'destructive',
		description:
			'Reverse an AP advance. To cancel a posted advance, reverse it. To cancel a paid advance, void the payment and then reverse the advance. When you reverse an advance, the state changes from `posted` or `paid` to `reversed`.',
	},
	'accountsPayable.reverseBill': {
		riskLevel: 'destructive',
		description:
			'Reverse a bill. Reverses a bill. Reversing a bill creates a record in the system for audit trail purposes. Bills with a state of `posted` or `paid` can be reversed, and the state of the bill will be updated to `reversed` after the reversal.',
	},
	'accountsPayable.reversePayment': {
		riskLevel: 'destructive',
		description:
			'Reverse a payment or void a check. Reverse a payment when a completed or in-progress payment is invalid or canceled. For example, a physical check may be lost or destroyed. In this example, if the payment had not yet been confirmed, reversing it would change the status from `delivered` back to `approved`.',
	},
	'accountsPayable.submitAdjustment': {
		riskLevel: 'write',
		description:
			'Submit an adjustment. You can submit a draft adjustment to post it. Draft adjustments are adjustments that have been created, but were not yet ready to post. When you submit a draft adjustment, the state of the adjustment changes from `draft` to `posted`.',
	},
	'accountsPayable.submitAdvance': {
		riskLevel: 'write',
		description:
			'Submit an advance. You can submit a draft advance to post it. Draft advances are advances that have been created, but were not yet ready to post. When you submit a draft advance, the state of the advance changes from `draft` to `posted`.',
	},
	'accountsPayable.submitBill': {
		riskLevel: 'write',
		description:
			'Submit a bill. Submit a bill to move it to the next stage in the approval process. For example, submit a bill to move it from the `draft` state to the `submitted` state. When in the `submitted` state, the bill can then be approved or declined.',
	},
	'accountsPayable.submitPayment': {
		riskLevel: 'write',
		description:
			'Submit a payment. Submit a payment to move it to the next phase of the payment workflow. For example, submit a payment to move it from the `draft` state to the `submitted` state. When in the `submitted` state, the payment can then be approved or declined.',
	},
	'accountsPayable.updateAccountLabel': {
		riskLevel: 'write',
		description:
			'Update an account label. Updates an existing account label by setting field values.',
	},
	'accountsPayable.updateAdjustment': {
		riskLevel: 'write',
		description:
			'Update an adjustment. Updates an existing adjustment by setting field values. With appropriate permissions, you can edit an adjustment if it is in the `posted` state and the books are not yet closed.',
	},
	'accountsPayable.updateAdjustmentLine': {
		riskLevel: 'write',
		description:
			'Update an adjustment line. Updates an existing adjustment line by setting field values.',
	},
	'accountsPayable.updateAdvance': {
		riskLevel: 'destructive',
		description:
			'Update an advance. Updates an existing advance by setting field values. You can only update advances in a draft state or advances that were declined during the approval process.',
	},
	'accountsPayable.updateAdvanceLine': {
		riskLevel: 'destructive',
		description:
			'Update an advance line. Updates an existing advance line by setting field values.',
	},
	'accountsPayable.updateAmortizationTemplate': {
		riskLevel: 'write',
		description:
			'Update an amortization template. Updates an existing amortization template by setting field values.',
	},
	'accountsPayable.updateBill': {
		riskLevel: 'write',
		description:
			"Update a bill. Updates an existing bill by setting field values. Several factors, such as a bill's workflow state, determine whether a bill can be updated and, if so, which fields can be edited.",
	},
	'accountsPayable.updateBillLine': {
		riskLevel: 'write',
		description:
			'Update a bill line. Updates an existing bill line by setting field values.',
	},
	'accountsPayable.updateCheckRun': {
		riskLevel: 'write',
		description:
			'Update a check run. Updates an existing check run by setting field values.',
	},
	'accountsPayable.updateJointPayee': {
		riskLevel: 'write',
		description:
			'Update a joint payee. Updates an existing joint payee by setting field values. The `printAs` value cannot be updated if it has been used on an AP payment.',
	},
	'accountsPayable.updatePayment': {
		riskLevel: 'destructive',
		description:
			'Update a payment. Updates an existing payment by setting field values.',
	},
	'accountsPayable.updateRecurringBill': {
		riskLevel: 'write',
		description:
			'Update a recurring bill. Updates an existing recurring bill by setting field values.',
	},
	'accountsPayable.updateRecurringBillLine': {
		riskLevel: 'write',
		description:
			'Update a recurring bill line. Updates an existing recurring bill line by setting field values.',
	},
	'accountsPayable.updateSummary': {
		riskLevel: 'write',
		description:
			'Update a summary. Updates an existing summary by setting field values. You can change the name, GL posting date, and status of manual summaries.',
	},
	'accountsPayable.updateTerm': {
		riskLevel: 'write',
		description:
			'Update a term. Updates an existing term by setting field values. Updating a term already applied to bills may affect payment scheduling for those bills.',
	},
	'accountsPayable.updateVendor': {
		riskLevel: 'destructive',
		description:
			'Update a vendor. Updates an existing vendor by setting field values.',
	},
	'accountsPayable.updateVendorAccountNumber': {
		riskLevel: 'write',
		description:
			'Update a vendor account number. Updates an existing vendor account number by setting field values.',
	},
	'accountsPayable.updateVendorContact': {
		riskLevel: 'write',
		description:
			'Update a vendor contact. Updates an existing vendor contact by setting field values. Note that updates to a vendor contact are visible only in transactions that occur after the update.',
	},
	'accountsPayable.updateVendorEmailTemplate': {
		riskLevel: 'write',
		description:
			'Update a vendor email template. Updates an existing vendor email template by setting field values.',
	},
	'accountsPayable.updateVendorGroup': {
		riskLevel: 'write',
		description:
			'Update a vendor group. Updates an existing vendor group by setting field values.',
	},
	'accountsPayable.updateVendorPaymentProvider': {
		riskLevel: 'destructive',
		description:
			'Update a vendor payment provider. Updates an existing vendor payment provider by setting field values.',
	},
	'accountsPayable.updateVendorType': {
		riskLevel: 'write',
		description:
			'Update a vendor type. Updates an existing vendor type by setting field values.',
	},
	'accountsReceivable.createAccountLabel': {
		riskLevel: 'write',
		description: 'Create an account label. Creates a new account label.',
	},
	'accountsReceivable.createAdjustment': {
		riskLevel: 'write',
		description: 'Create an adjustment. Creates a new adjustment.',
	},
	'accountsReceivable.createAdjustmentLine': {
		riskLevel: 'write',
		description: 'Create an adjustment line. Creates a new adjustment line.',
	},
	'accountsReceivable.createAdvance': {
		riskLevel: 'destructive',
		description:
			'Create an advance. Creates a new advance. If Accounts Receivable automatic summaries are enabled, you must include either a `financialEntity` in `paymentInformation` or a `glAccount` with an `undepositedGLAccountNumber` to successfully create an advance. If the Accounts Receivable application is configured to Enable Account Labels, you must include an `accountLabel` in the items array to create an advance.',
	},
	'accountsReceivable.createAdvanceLine': {
		riskLevel: 'destructive',
		description: 'Create an advance line. Creates a new advance line.',
	},
	'accountsReceivable.createBillbackTemplate': {
		riskLevel: 'write',
		description:
			'Create a bill back template. Creates a new bill back template. Several configuration steps must be completed before creating bill back templates. For more information, see Set up inter-entity bill back in the Sage Intacct Help Center.',
	},
	'accountsReceivable.createBillbackTemplateLine': {
		riskLevel: 'write',
		description:
			'Create a bill back template line. Creates a new bill back template line.',
	},
	'accountsReceivable.createCustomer': {
		riskLevel: 'write',
		description: 'Create a customer. Creates a new customer.',
	},
	'accountsReceivable.createCustomerEmailTemplate': {
		riskLevel: 'write',
		description:
			'Create a customer email template. Creates a new customer email template.',
	},
	'accountsReceivable.createCustomerGroup': {
		riskLevel: 'write',
		description: 'Create a customer group. Creates a new customer group.',
	},
	'accountsReceivable.createCustomerItemCrossReference': {
		riskLevel: 'write',
		description:
			'Create a customer item cross reference. Creates a new customer item cross reference.',
	},
	'accountsReceivable.createCustomerMessage': {
		riskLevel: 'write',
		description: 'Create a customer message. Creates a new customer message.',
	},
	'accountsReceivable.createCustomerRefund': {
		riskLevel: 'destructive',
		description: 'Create a customer refund. Creates a new customer refund.',
	},
	'accountsReceivable.createCustomerType': {
		riskLevel: 'write',
		description: 'Create a customer type. Creates a new customer type.',
	},
	'accountsReceivable.createDunningLevel': {
		riskLevel: 'write',
		description:
			'Create a dunning level. Creates a new dunning level. Use naming conventions to establish levels for different customer types, company entities, and amount owed ranges. To learn more, see Add dunning levels in the Sage Intacct Help Center.',
	},
	'accountsReceivable.createDunningNotice': {
		riskLevel: 'write',
		description: 'Create a dunning notice. Creates a new dunning notice.',
	},
	'accountsReceivable.createInvoice': {
		riskLevel: 'write',
		description:
			'Create an invoice. Creates a new invoice. For the invoice to be posted, you must specify at least the account and an amount for each line item.',
	},
	'accountsReceivable.createInvoiceLine': {
		riskLevel: 'write',
		description: 'Create an invoice line. Creates a new invoice line.',
	},
	'accountsReceivable.createManualDeposit': {
		riskLevel: 'destructive',
		description: 'Create a manual deposit. Creates a new manual deposit.',
	},
	'accountsReceivable.createPayment': {
		riskLevel: 'destructive',
		description:
			'Create a payment. Creates a new payment. To successfully create a payment, you must include either the `entityId` for a `financialEntity` or the `id` for an `undepositedGLAccount` in your request.',
	},
	'accountsReceivable.createPaymentSummary': {
		riskLevel: 'destructive',
		description:
			'Create a payment summary. Creates a new payment summary. To learn about permissions and other requirements to create a summary, see Create a summary - Accounts Receivable in the Sage Intacct Help Center.',
	},
	'accountsReceivable.createRecurringInvoice': {
		riskLevel: 'write',
		description: 'Create a recurring invoice. Creates a new recurring invoice.',
	},
	'accountsReceivable.createRecurringInvoiceLine': {
		riskLevel: 'write',
		description:
			'Create a recurring invoice line. Creates a new recurring invoice line.',
	},
	'accountsReceivable.createRevenueRecognitionTemplate': {
		riskLevel: 'write',
		description:
			'Create a revenue recognition template. Creates a new revenue recognition template. For more information about permissions and other requirements, see Revenue recognition templates - AR or Order Entry in the Sage Intacct Help Center.',
	},
	'accountsReceivable.createShippingMethod': {
		riskLevel: 'write',
		description: 'Create a shipping method. Creates a new shipping method.',
	},
	'accountsReceivable.createSummary': {
		riskLevel: 'write',
		description:
			'Create a summary. Creates a new summary. To learn about permissions and other requirements to create a summary, see Create a summary - Accounts Receivable in the Sage Intacct Help Center.',
	},
	'accountsReceivable.createTerm': {
		riskLevel: 'write',
		description: 'Create a term. Creates a new term.',
	},
	'accountsReceivable.createTerritory': {
		riskLevel: 'write',
		description: 'Create a territory. Creates a new territory.',
	},
	'accountsReceivable.createTerritoryGroup': {
		riskLevel: 'write',
		description: 'Create a territory group. Creates a new territory group.',
	},
	'accountsReceivable.deleteAccountLabel': {
		riskLevel: 'destructive',
		description: 'Delete an account label. Deletes an account label.',
	},
	'accountsReceivable.deleteAdjustment': {
		riskLevel: 'destructive',
		description:
			'Delete an adjustment. Deletes an adjustment. An adjustment can be deleted if it has not yet been applied to an invoice.',
	},
	'accountsReceivable.deleteAdjustmentLine': {
		riskLevel: 'destructive',
		description: 'Delete an adjustment line. Deletes an adjustment line.',
	},
	'accountsReceivable.deleteAdvance': {
		riskLevel: 'destructive',
		description: 'Delete an advance. Deletes an advance.',
	},
	'accountsReceivable.deleteBillbackTemplate': {
		riskLevel: 'destructive',
		description: 'Delete a bill back template. Deletes a bill back template.',
	},
	'accountsReceivable.deleteBillbackTemplateLine': {
		riskLevel: 'destructive',
		description:
			'Delete a bill back template line. Deletes a bill back template line.',
	},
	'accountsReceivable.deleteCustomer': {
		riskLevel: 'destructive',
		description:
			'Delete a customer. Deletes a customer. Customers that have already been used in a transaction cannot be deleted. Instead, you can update customers that have already been used to make them inactive.',
	},
	'accountsReceivable.deleteCustomerEmailTemplate': {
		riskLevel: 'destructive',
		description:
			'Delete a customer email template. Deletes a customer email template.',
	},
	'accountsReceivable.deleteCustomerGroup': {
		riskLevel: 'destructive',
		description: 'Delete a customer group. Deletes a customer group.',
	},
	'accountsReceivable.deleteCustomerItemCrossReference': {
		riskLevel: 'destructive',
		description:
			'Delete a customer item cross reference. Deletes a customer item cross reference.',
	},
	'accountsReceivable.deleteCustomerRefund': {
		riskLevel: 'destructive',
		description: 'Delete a customer refund. Deletes a customer refund.',
	},
	'accountsReceivable.deleteCustomerType': {
		riskLevel: 'destructive',
		description: 'Delete a customer type. Deletes a customer type.',
	},
	'accountsReceivable.deleteDunningLevel': {
		riskLevel: 'destructive',
		description: 'Delete a dunning level. Deletes a dunning level.',
	},
	'accountsReceivable.deleteInvoice': {
		riskLevel: 'destructive',
		description:
			'Delete an invoice. Deletes an invoice. Only invoices with a `draft` or `posted` state can be deleted.',
	},
	'accountsReceivable.deleteInvoiceLine': {
		riskLevel: 'destructive',
		description: 'Delete an invoice line. Deletes an invoice line.',
	},
	'accountsReceivable.deletePayment': {
		riskLevel: 'destructive',
		description: 'Delete a draft payment. Deletes a draft payment.',
	},
	'accountsReceivable.deletePaymentSummary': {
		riskLevel: 'destructive',
		description:
			"Delete a payment summary. Deletes a payment summary. To be deleted, a summary's status must be `open` and it must not contain any transactions.",
	},
	'accountsReceivable.deleteRecurringInvoice': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a recurring invoice. Deletes a recurring invoice. If a recurring invoice is no longer in use, you can delete it instead of ending the recurring schedule. For example, if a contract with a customer is permanently canceled, you can delete the recurring invoice for that customer.',
	},
	'accountsReceivable.deleteRecurringInvoiceLine': {
		riskLevel: 'destructive',
		description:
			'Delete a recurring invoice line. Deletes a recurring invoice line.',
	},
	'accountsReceivable.deleteRevenueRecognitionTemplate': {
		riskLevel: 'destructive',
		description:
			'Delete a revenue recognition template. Deletes a revenue recognition template. Only templates that are not tied to a transaction can be deleted.',
	},
	'accountsReceivable.deleteShippingMethod': {
		riskLevel: 'destructive',
		description: 'Delete a shipping method. Deletes a shipping method.',
	},
	'accountsReceivable.deleteSummary': {
		riskLevel: 'destructive',
		description:
			"Delete a summary. Deletes a summary. To be deleted, a summary's status must be `open` and it must not contain any transactions.",
	},
	'accountsReceivable.deleteTerm': {
		riskLevel: 'destructive',
		description:
			'Delete a term. Deletes a term. Delete terms that are no longer in use to avoid cluttering the list of active terms.',
	},
	'accountsReceivable.deleteTerritory': {
		riskLevel: 'destructive',
		description:
			"Delete a territory. Deletes a territory. A territory can be deleted if it hasn't been associated with a customer, transaction, or other record.",
	},
	'accountsReceivable.deleteTerritoryGroup': {
		riskLevel: 'destructive',
		description:
			'Delete a territory group. Deletes a territory group. Territory groups used in transactions cannot be deleted. For more information, see Territory groups in the Sage Intacct Help Center.',
	},
	'accountsReceivable.generatePdfInvoice': {
		riskLevel: 'read',
		description:
			'Generate a PDF of an invoice. This workflow enables you to generate a PDF of an AR invoice. The response includes a download link for the generated PDF.',
	},
	'accountsReceivable.getAccountLabel': {
		riskLevel: 'read',
		description:
			'Get an account label. Returns detailed information for a specified account label.',
	},
	'accountsReceivable.getAdjustment': {
		riskLevel: 'read',
		description:
			'Get an adjustment. Returns detailed information for a specified adjustment.',
	},
	'accountsReceivable.getAdjustmentLine': {
		riskLevel: 'read',
		description:
			'Get an adjustment line. Returns detailed information for a specified adjustment line.',
	},
	'accountsReceivable.getAdjustmentTaxEntry': {
		riskLevel: 'read',
		description:
			'Get an adjustment tax entry. Returns detailed information for a specified adjustment tax entry.',
	},
	'accountsReceivable.getAdvance': {
		riskLevel: 'read',
		description:
			'Get an advance. Returns detailed information for a specified advance.',
	},
	'accountsReceivable.getAdvanceLine': {
		riskLevel: 'read',
		description:
			'Get an advance line. Returns detailed information for a specified advance line.',
	},
	'accountsReceivable.getBillbackTemplate': {
		riskLevel: 'read',
		description:
			'Get a bill back template. Returns detailed information for a specified bill back template.',
	},
	'accountsReceivable.getBillbackTemplateLine': {
		riskLevel: 'read',
		description:
			'Get a bill back template line. Returns detailed information for a specified bill back template line.',
	},
	'accountsReceivable.getCustomer': {
		riskLevel: 'read',
		description:
			'Get a customer. Returns detailed information for a specified customer.',
	},
	'accountsReceivable.getCustomerContact': {
		riskLevel: 'read',
		description:
			'Get a customer contact. Returns detailed information for a specified customer contact.',
	},
	'accountsReceivable.getCustomerElectronicPayment': {
		riskLevel: 'read',
		description:
			'Get a customer electronic payment. Returns detailed information for a specified customer electronic payment.',
	},
	'accountsReceivable.getCustomerEmailTemplate': {
		riskLevel: 'read',
		description:
			'Get a customer email template. Returns detailed information for a specified customer email template.',
	},
	'accountsReceivable.getCustomerGroup': {
		riskLevel: 'read',
		description:
			'Get a customer group. Returns detailed information for a specified customer group.',
	},
	'accountsReceivable.getCustomerItemCrossReference': {
		riskLevel: 'read',
		description:
			'Get a customer item cross reference. Returns detailed information for a specified customer item cross reference.',
	},
	'accountsReceivable.getCustomerMessage': {
		riskLevel: 'read',
		description:
			'Get a customer message. Returns detailed information for a specified customer message.',
	},
	'accountsReceivable.getCustomerRefund': {
		riskLevel: 'read',
		description:
			'Get a customer refund. Returns detailed information for a specified customer refund.',
	},
	'accountsReceivable.getCustomerRefundDetail': {
		riskLevel: 'read',
		description:
			'Get a customer refund detail. Returns detailed information for a specified customer refund detail.',
	},
	'accountsReceivable.getCustomerRefundLine': {
		riskLevel: 'read',
		description:
			'Get a customer refund line. Returns detailed information for a specified customer refund line.',
	},
	'accountsReceivable.getCustomerRestrictedDepartment': {
		riskLevel: 'read',
		description:
			'Get a customer restricted department. Returns detailed information for a specified customer restricted department.',
	},
	'accountsReceivable.getCustomerRestrictedLocation': {
		riskLevel: 'read',
		description:
			'Get a customer restricted location. Returns detailed information for a specified customer restricted location.',
	},
	'accountsReceivable.getCustomerTotal': {
		riskLevel: 'read',
		description:
			'Get a customer total. Returns detailed information for a specified customer total.',
	},
	'accountsReceivable.getCustomerType': {
		riskLevel: 'read',
		description:
			'Get a customer type. Returns detailed information for a specified customer type.',
	},
	'accountsReceivable.getDeliveryHistory': {
		riskLevel: 'read',
		description:
			'Get a delivery history. Returns detailed information for a specified delivery history.',
	},
	'accountsReceivable.getDunningCustomer': {
		riskLevel: 'read',
		description:
			'Get a dunning customer. Returns detailed information for a specified dunning customer.',
	},
	'accountsReceivable.getDunningInvoice': {
		riskLevel: 'read',
		description:
			'Get a dunning invoice. Returns detailed information for a specified dunning invoice.',
	},
	'accountsReceivable.getDunningLevel': {
		riskLevel: 'read',
		description:
			'Get a dunning level. Returns detailed information for a specified dunning level.',
	},
	'accountsReceivable.getDunningNotice': {
		riskLevel: 'read',
		description:
			'Get a dunning notice. Returns detailed information for a specified dunning notice.',
	},
	'accountsReceivable.getInvoice': {
		riskLevel: 'read',
		description:
			'Get an invoice. Returns detailed information for a specified invoice.',
	},
	'accountsReceivable.getInvoiceLine': {
		riskLevel: 'read',
		description:
			'Get an invoice line. Returns detailed information for a specified invoice line item.',
	},
	'accountsReceivable.getInvoiceSummary': {
		riskLevel: 'read',
		description:
			'Get an invoice summary. Returns detailed information for a specified AR invoice summary.',
	},
	'accountsReceivable.getInvoiceTaxEntry': {
		riskLevel: 'read',
		description:
			'Get an invoice tax entry. Returns detailed information for a specified invoice tax entry.',
	},
	'accountsReceivable.getManualDeposit': {
		riskLevel: 'read',
		description:
			'Get a manual deposit. Returns detailed information for a specified manual deposit.',
	},
	'accountsReceivable.getManualDepositLine': {
		riskLevel: 'read',
		description:
			'Get a manual deposit line. Returns detailed information for a specified manual deposit line.',
	},
	'accountsReceivable.getManualDepositSummary': {
		riskLevel: 'read',
		description:
			'Get a manual deposit summary. Returns detailed information for a specified manual deposit summary.',
	},
	'accountsReceivable.getPayment': {
		riskLevel: 'read',
		description:
			'Get a payment. Returns detailed information for a specified payment.',
	},
	'accountsReceivable.getPaymentDetail': {
		riskLevel: 'read',
		description:
			'Get a payment detail. Returns detailed information for a specified payment detail.',
	},
	'accountsReceivable.getPaymentLine': {
		riskLevel: 'read',
		description:
			'Get a payment line. Returns detailed information for a specified payment line.',
	},
	'accountsReceivable.getPaymentSummary': {
		riskLevel: 'read',
		description:
			'Get a payment summary. Returns detailed information for a specified payment summary.',
	},
	'accountsReceivable.getRecurringInvoice': {
		riskLevel: 'read',
		description:
			'Get a recurring invoice. Returns detailed information for a specified recurring invoice.',
	},
	'accountsReceivable.getRecurringInvoiceLine': {
		riskLevel: 'read',
		description:
			'Get a recurring invoice line. Returns detailed information for a specified recurring invoice line.',
	},
	'accountsReceivable.getRecurringInvoiceTaxEntry': {
		riskLevel: 'read',
		description:
			'Get a recurring invoice tax entry. Returns detailed information for a specified recurring invoice tax entry.',
	},
	'accountsReceivable.getRevenueRecognitionTemplate': {
		riskLevel: 'read',
		description:
			'Get a revenue recognition template. Returns detailed information for a specified revenue recognition template.',
	},
	'accountsReceivable.getShippingMethod': {
		riskLevel: 'read',
		description:
			'Get a shipping method. Returns detailed information for a specified shipping method.',
	},
	'accountsReceivable.getSummary': {
		riskLevel: 'read',
		description:
			'Get a summary. Returns detailed information for a specified summary.',
	},
	'accountsReceivable.getTerm': {
		riskLevel: 'read',
		description:
			'Get a term. Returns detailed information for a specified term.',
	},
	'accountsReceivable.getTerritory': {
		riskLevel: 'read',
		description:
			'Get a territory. Returns detailed information for a specified territory.',
	},
	'accountsReceivable.getTerritoryGroup': {
		riskLevel: 'read',
		description:
			'Get a territory group. Returns detailed information for a specified territory group.',
	},
	'accountsReceivable.listAccountLabels': {
		riskLevel: 'read',
		description:
			'List account labels. Returns a collection with a key, ID, and link for each account label.',
	},
	'accountsReceivable.listAdjustmentLines': {
		riskLevel: 'read',
		description:
			'List adjustment lines. Returns a collection with a key, ID, and link for each adjustment line.',
	},
	'accountsReceivable.listAdjustmentTaxEntries': {
		riskLevel: 'read',
		description:
			'List adjustment tax entries. Returns a collection with a key, ID, and link for each adjustment tax entry.',
	},
	'accountsReceivable.listAdjustments': {
		riskLevel: 'read',
		description:
			'List adjustments. Returns a collection with a key, ID, and link for each adjustment.',
	},
	'accountsReceivable.listAdvanceLines': {
		riskLevel: 'read',
		description:
			'List advance lines. Returns a collection with a key, ID, and link for each advance line item.',
	},
	'accountsReceivable.listAdvances': {
		riskLevel: 'read',
		description:
			'List advances. Returns a collection with a key, ID, and link for each advance.',
	},
	'accountsReceivable.listBillbackTemplateLines': {
		riskLevel: 'read',
		description:
			'List bill back template lines. Returns a collection with a key, ID, and link for each bill back template line.',
	},
	'accountsReceivable.listBillbackTemplates': {
		riskLevel: 'read',
		description:
			'List bill back templates. Returns a collection with a key, ID, and link for each bill back template.',
	},
	'accountsReceivable.listCustomerContacts': {
		riskLevel: 'read',
		description:
			'List customer contacts. Returns a collection with a key, ID, and link for each customer contact.',
	},
	'accountsReceivable.listCustomerElectronicPayments': {
		riskLevel: 'read',
		description:
			'List customer electronic payments. Returns a collection with a key, ID, and link for each customer electronic payment.',
	},
	'accountsReceivable.listCustomerEmailTemplates': {
		riskLevel: 'read',
		description:
			'List customer email templates. Returns a collection with a key, ID, and link for each customer email template.',
	},
	'accountsReceivable.listCustomerGroups': {
		riskLevel: 'read',
		description:
			'List customer groups. Returns a collection with a key, ID, and link for each customer group.',
	},
	'accountsReceivable.listCustomerItemCrossReferences': {
		riskLevel: 'read',
		description:
			'List customer item cross references. Returns a collection with a key, ID, and link for each customer item cross reference.',
	},
	'accountsReceivable.listCustomerMessages': {
		riskLevel: 'read',
		description:
			'List customer messages. Returns a collection with a key, ID, and link for each customer message.',
	},
	'accountsReceivable.listCustomerRefundDetails': {
		riskLevel: 'read',
		description:
			'List customer refund details. Returns a collection with a key, ID, and link for each customer refund detail.',
	},
	'accountsReceivable.listCustomerRefundLines': {
		riskLevel: 'read',
		description:
			'List customer refund lines. Returns a collection with a key, ID, and link for each customer refund line.',
	},
	'accountsReceivable.listCustomerRefunds': {
		riskLevel: 'read',
		description:
			'List customer refunds. Returns a collection with a key, ID, and link for each customer refund.',
	},
	'accountsReceivable.listCustomerRestrictedDepartments': {
		riskLevel: 'read',
		description:
			'List customer restricted departments. Returns a collection with a key, ID, and link for each customer restricted department.',
	},
	'accountsReceivable.listCustomerRestrictedLocations': {
		riskLevel: 'read',
		description:
			'List customer restricted locations. Returns a collection with a key, ID, and link for each customer restricted location.',
	},
	'accountsReceivable.listCustomerTotals': {
		riskLevel: 'read',
		description:
			'List customer totals. Returns a collection with a key, ID, and link for each customer total.',
	},
	'accountsReceivable.listCustomerTypes': {
		riskLevel: 'read',
		description:
			'List customer types. Returns a collection with a key, ID, and link for each customer type.',
	},
	'accountsReceivable.listCustomers': {
		riskLevel: 'read',
		description:
			'List customers. Returns a collection with a key, ID, and link for each customer.',
	},
	'accountsReceivable.listDeliveryHistories': {
		riskLevel: 'read',
		description:
			'List delivery histories. Returns a collection with a key, ID, and link for each delivery history.',
	},
	'accountsReceivable.listDunningCustomers': {
		riskLevel: 'read',
		description:
			'List dunning customers. Returns a collection with a key, ID, and link for each dunning customer.',
	},
	'accountsReceivable.listDunningInvoices': {
		riskLevel: 'read',
		description:
			'List dunning invoices. Returns a collection with a key, ID, and link for each dunning invoice.',
	},
	'accountsReceivable.listDunningLevels': {
		riskLevel: 'read',
		description:
			'List dunning levels. Returns a collection with a key, ID, and link for each dunning level.',
	},
	'accountsReceivable.listDunningNotices': {
		riskLevel: 'read',
		description:
			'List dunning notices. Returns a collection with a key, ID, and link for each dunning notice.',
	},
	'accountsReceivable.listInvoiceLines': {
		riskLevel: 'read',
		description:
			'List invoice lines. Returns a collection with a key, ID, and link for each invoice line item.',
	},
	'accountsReceivable.listInvoiceSummaries': {
		riskLevel: 'read',
		description:
			'List invoice summaries. Returns a collection with a key, ID, and link for each AR invoice summary.',
	},
	'accountsReceivable.listInvoiceTaxEntries': {
		riskLevel: 'read',
		description:
			'List invoice tax entries. Returns a collection with a key, ID, and link for each invoice tax entry.',
	},
	'accountsReceivable.listInvoices': {
		riskLevel: 'read',
		description:
			'List invoices. Returns a collection with a key, ID, and link for each invoice.',
	},
	'accountsReceivable.listManualDepositLines': {
		riskLevel: 'read',
		description:
			'List manual deposit lines. Returns a collection with a key, ID, and link for each manual deposit line.',
	},
	'accountsReceivable.listManualDepositSummaries': {
		riskLevel: 'read',
		description:
			'List manual deposit summaries. Returns a collection with a key, ID, and link for each AR manual deposit summary.',
	},
	'accountsReceivable.listManualDeposits': {
		riskLevel: 'read',
		description:
			'List manual deposits. Returns a collection with a key, ID, and link for each manual deposit.',
	},
	'accountsReceivable.listPaymentDetails': {
		riskLevel: 'read',
		description:
			'List payment details. Returns a collection with a key, ID, and link for each payment detail.',
	},
	'accountsReceivable.listPaymentLines': {
		riskLevel: 'read',
		description:
			'List payment lines. Returns a collection with a key, ID, and link for each payment line.',
	},
	'accountsReceivable.listPaymentSummaries': {
		riskLevel: 'read',
		description:
			'List payment summaries. Returns a collection with a key, ID, and link for each payment summary.',
	},
	'accountsReceivable.listPayments': {
		riskLevel: 'read',
		description:
			'List payments. Returns a collection with a key, ID, and link for each payment.',
	},
	'accountsReceivable.listRecurringInvoiceLines': {
		riskLevel: 'read',
		description:
			'List recurring invoice lines. Returns a collection with a key, ID, and link for each recurring invoice line.',
	},
	'accountsReceivable.listRecurringInvoiceTaxEntries': {
		riskLevel: 'read',
		description:
			'List recurring invoice tax entries. Returns a collection with a key, ID, and link for each recurring invoice tax entry.',
	},
	'accountsReceivable.listRecurringInvoices': {
		riskLevel: 'read',
		description:
			'List recurring invoices. Returns a collection with a key, ID, and link for each recurring invoice.',
	},
	'accountsReceivable.listRevenueRecognitionTemplates': {
		riskLevel: 'read',
		description:
			'List revenue recognition templates. Returns a collection with a key, ID, and link for each revenue recognition template.',
	},
	'accountsReceivable.listShippingMethods': {
		riskLevel: 'read',
		description:
			'List shipping methods. Returns a collection with a key, ID, and link for each shipping method.',
	},
	'accountsReceivable.listSummaries': {
		riskLevel: 'read',
		description:
			'List summaries. Returns a collection with a key, ID, and link for each summary.',
	},
	'accountsReceivable.listTerms': {
		riskLevel: 'read',
		description:
			'List terms. Returns a collection with a key, ID, and link for each term.',
	},
	'accountsReceivable.listTerritories': {
		riskLevel: 'read',
		description:
			'List territories. Returns a collection with a key, ID, and link for each territory.',
	},
	'accountsReceivable.listTerritoryGroups': {
		riskLevel: 'read',
		description:
			'List territory groups. Returns a collection with a key, ID, and link for each territory group.',
	},
	'accountsReceivable.reclassifyAdjustment': {
		riskLevel: 'destructive',
		description:
			'Reclassify an adjustment. You can reclassify a `posted` adjustment to update it. Only authorized users can reclassify an adjustment and the option to reclassify must be enabled for your company. When an adjustment reclassification is complete the `posted` state does not change, but the adjustment is updated.',
	},
	'accountsReceivable.reclassifyInvoice': {
		riskLevel: 'destructive',
		description:
			'Reclassify an invoice. You can reclassify a `posted` invoice to update it. Only authorized users can reclassify an invoice and the option to reclassify must be enabled for your company. When an invoice reclassification is complete the `posted` state does not change, but the invoice is updated.',
	},
	'accountsReceivable.reverseAdjustment': {
		riskLevel: 'destructive',
		description:
			'Reverse an adjustment. Reversing an adjustment tracks the changes and maintains an audit trail. You can reverse `posted` or `paid` adjustments. When an adjustment reversal is complete, the state changes from `posted` or `paid` to `reversed`.',
	},
	'accountsReceivable.reverseAdvance': {
		riskLevel: 'destructive',
		description:
			'Reverse an advance. Reversing an advance tracks the changes and maintains an audit trail. You can reverse `posted` or `paid` advances. When an advance reversal is complete, the state changes from `posted` or `paid` to `reversed`.',
	},
	'accountsReceivable.reverseCustomerRefund': {
		riskLevel: 'destructive',
		description:
			'Reverse a customer refund. If a customer refund was posted by mistake, reverse the refund. When a refund is reversed, the state changes from `posted` to `voided`. For more information, see Customer refunds overview in the Sage Intacct Help Center.',
	},
	'accountsReceivable.reverseInvoice': {
		riskLevel: 'destructive',
		description:
			'Reverse an invoice. Reversing an invoice tracks the changes and maintains an audit trail. You can reverse `posted` or `paid` invoices. To reverse a `paid` invoice, first reverse the payment.',
	},
	'accountsReceivable.reversePayment': {
		riskLevel: 'destructive',
		description:
			'Reverse a payment. Reversing a payment tracks the changes and maintains an audit trail. You can reverse a `posted` or `paid` AR payment in cases where payments were misapplied. For more information, see About reversing posted payments - Accounts Receivable.',
	},
	'accountsReceivable.submitAdjustment': {
		riskLevel: 'write',
		description:
			'Submit an adjustment. You can submit a draft adjustment to post it. Draft adjustments are adjustments that have been created, but were not yet ready to post. For more information, see Save an adjustment as draft.',
	},
	'accountsReceivable.submitAdvance': {
		riskLevel: 'write',
		description:
			'Submit an advance. Submit a draft AR advance when it is ready to be posted. When an advance is submitted, the state changes from `draft` to `posted`.',
	},
	'accountsReceivable.submitCustomerRefund': {
		riskLevel: 'write',
		description:
			'Submit a customer refund. Submit a draft customer refund when it is ready to be posted. When a refund is submitted, the state changes from `draft` to `posted` and the credits in the refund are paid. For more information, see Customer refunds overview in the Sage Intacct Help Center.',
	},
	'accountsReceivable.submitInvoice': {
		riskLevel: 'write',
		description:
			'Submit an invoice. You can submit a draft invoice to post it. Draft invoices are invoices that have been created, but were not yet ready to post. For more information, see Save an invoice as draft in the Sage Intacct Help Center.',
	},
	'accountsReceivable.submitPayment': {
		riskLevel: 'write',
		description:
			'Submit an AR payment. Submits a `draft` AR payment for completion. After a successful submission, the state of the payment is `completed`. Completed payments are posted to the General Ledger and are listed on the Posted payments page in Sage Intacct.',
	},
	'accountsReceivable.updateAccountLabel': {
		riskLevel: 'write',
		description:
			'Update an account label. Updates an existing account label by setting field values.',
	},
	'accountsReceivable.updateAdjustment': {
		riskLevel: 'write',
		description:
			'Update an adjustment. Updates an existing adjustment by setting field values.',
	},
	'accountsReceivable.updateAdjustmentLine': {
		riskLevel: 'write',
		description:
			'Update an adjustment line. Updates an existing adjustment line by setting field values.',
	},
	'accountsReceivable.updateAdvance': {
		riskLevel: 'destructive',
		description:
			'Update an advance. Updates an existing advance by setting field values. Advances that have not yet been applied to an invoice can be updated.',
	},
	'accountsReceivable.updateAdvanceLine': {
		riskLevel: 'destructive',
		description:
			'Update an advance line. Updates an existing advance line by setting field values.',
	},
	'accountsReceivable.updateBillbackTemplate': {
		riskLevel: 'write',
		description:
			'Update a bill back template. Updates an existing bill back template by setting field values.',
	},
	'accountsReceivable.updateBillbackTemplateLine': {
		riskLevel: 'write',
		description:
			'Update a bill back template line. Updates an existing bill back template line by setting field values.',
	},
	'accountsReceivable.updateCustomer': {
		riskLevel: 'write',
		description:
			'Update a customer. Updates an existing customer by setting field values. Customers included in posted transactions will not be updated.',
	},
	'accountsReceivable.updateCustomerEmailTemplate': {
		riskLevel: 'write',
		description:
			'Update a customer email template. Updates an existing customer email template by setting field values.',
	},
	'accountsReceivable.updateCustomerGroup': {
		riskLevel: 'write',
		description:
			'Update a customer group. Updates an existing customer group by setting field values. Providing a new value for the `groupMembers` array replaces the entire array.',
	},
	'accountsReceivable.updateCustomerItemCrossReference': {
		riskLevel: 'write',
		description:
			'Update a customer item cross reference. Updates an existing customer item cross reference by setting field values.',
	},
	'accountsReceivable.updateCustomerMessage': {
		riskLevel: 'write',
		description:
			'Update a customer message. Updates an existing customer message by setting field values.',
	},
	'accountsReceivable.updateCustomerRefund': {
		riskLevel: 'destructive',
		description:
			'Update a customer refund. Updates an existing customer refund by setting field values.',
	},
	'accountsReceivable.updateCustomerType': {
		riskLevel: 'write',
		description:
			'Update a customer type. Updates an existing customer type by setting field values.',
	},
	'accountsReceivable.updateDunningLevel': {
		riskLevel: 'write',
		description:
			'Update a dunning level. Updates an existing dunning level by setting field values.',
	},
	'accountsReceivable.updateInvoice': {
		riskLevel: 'write',
		description:
			'Update an invoice. Updates an existing invoice by setting field values. Allowed edits depend on the state an invoice is in.',
	},
	'accountsReceivable.updateInvoiceLine': {
		riskLevel: 'write',
		description:
			'Update an invoice line. Updates an existing invoice line by setting field values.',
	},
	'accountsReceivable.updatePaymentSummary': {
		riskLevel: 'destructive',
		description:
			'Update a payment summary. Updates an existing payment summary by setting field values. Automatic summaries generated by Sage Intacct cannot be updated.',
	},
	'accountsReceivable.updateRecurringInvoice': {
		riskLevel: 'write',
		description:
			'Update a recurring invoice. Updates an existing recurring invoice by setting field values.',
	},
	'accountsReceivable.updateRecurringInvoiceLine': {
		riskLevel: 'write',
		description:
			'Update a recurring invoice line. Updates an existing recurring invoice line by setting field values.',
	},
	'accountsReceivable.updateRevenueRecognitionTemplate': {
		riskLevel: 'write',
		description:
			'Update a revenue recognition template. Updates an existing revenue recognition template by setting field values. Changes made to a revenue recognition template apply to schedules created after the change is made.',
	},
	'accountsReceivable.updateShippingMethod': {
		riskLevel: 'write',
		description:
			'Update a shipping method. Updates an existing shipping method by setting field values.',
	},
	'accountsReceivable.updateSummary': {
		riskLevel: 'write',
		description:
			'Update a summary. Updates an existing summary by setting field values. Automatic summaries generated by Sage Intacct cannot be updated.',
	},
	'accountsReceivable.updateTerm': {
		riskLevel: 'write',
		description:
			'Update a term. Updates an existing term by setting field values.',
	},
	'accountsReceivable.updateTerritory': {
		riskLevel: 'write',
		description:
			'Update a territory. Updates an existing territory by setting field values.',
	},
	'accountsReceivable.updateTerritoryGroup': {
		riskLevel: 'write',
		description:
			'Update a territory group. Updates an existing territory group by setting field values.',
	},
	'bulk.createJob': {
		riskLevel: 'destructive',
		description:
			'Send a bulk request. Send a bulk request for asynchronous processing.',
	},
	'bulk.getJobStatus': {
		riskLevel: 'read',
		description:
			'Get a bulk request status. Monitor the status of a bulk request.',
	},
	'cashManagement.assignCustomerBankTransaction': {
		riskLevel: 'write',
		description:
			'Assign customer to a bank transaction. Assign a customer to a bank transaction that has been imported from a bank feed or file import. When a bank transaction is assigned to a customer, the bank transaction state changes from `unassigned` to `assigned`. For more information, read about about assignment rules for bank transactions in the Sage Intacct Help Center.',
	},
	'cashManagement.createArAdvanceTxnTemplate': {
		riskLevel: 'destructive',
		description:
			'Create an AR advance transaction template. Creates a new AR advance transaction template.',
	},
	'cashManagement.createBankFee': {
		riskLevel: 'write',
		description: 'Create a bank fee. Creates a new bank fee transaction.',
	},
	'cashManagement.createBankFeed': {
		riskLevel: 'write',
		description:
			'Create a bank feed. Create a bank feed using one of the following methods, by fetching fetch transactions from a bank account or credit card account subscribed to Sage Cloud Services, or by manually providing XML bank transactions. For more information read about managing bank feed connections in the Sage Intacct Help Center.',
	},
	'cashManagement.createBankReconciliation': {
		riskLevel: 'destructive',
		description:
			'Create a bank reconciliation. Creates a new bank reconciliation.',
	},
	'cashManagement.createBankTxnAssignmentRule': {
		riskLevel: 'write',
		description:
			'Create a bank transaction assignment rule. Creates a new bank transaction assignment rule.',
	},
	'cashManagement.createBankTxnRule': {
		riskLevel: 'write',
		description:
			'Create a bank transaction rule. Creates a new bank transaction rule.',
	},
	'cashManagement.createBankTxnRuleSet': {
		riskLevel: 'write',
		description:
			'Create a bank transaction rule set. Creates a new bank transaction rule set.',
	},
	'cashManagement.createBankTxnRuleSetRunLog': {
		riskLevel: 'write',
		description:
			'Create a bank transaction rule set run log. Creates a new bank transaction rule set run log.',
	},
	'cashManagement.createCheckingAccount': {
		riskLevel: 'destructive',
		description: 'Create a checking account. Creates a new checking account.',
	},
	'cashManagement.createCreditCardAccount': {
		riskLevel: 'destructive',
		description:
			'Create a credit card account. Creates a new credit card account.',
	},
	'cashManagement.createCreditCardFee': {
		riskLevel: 'write',
		description:
			'Create a credit card fee. Creates a new credit card fee transaction.',
	},
	'cashManagement.createCreditCardReconciliation': {
		riskLevel: 'destructive',
		description:
			'Create a credit card reconciliation. Creates a new credit card reconciliation.',
	},
	'cashManagement.createCreditCardTxn': {
		riskLevel: 'write',
		description:
			'Create a credit card transaction. Creates a new credit card transaction.',
	},
	'cashManagement.createCreditCardTxnTemplate': {
		riskLevel: 'write',
		description:
			'Create a credit card transaction template. Creates a new credit card transaction template.',
	},
	'cashManagement.createDeposit': {
		riskLevel: 'destructive',
		description: 'Create a deposit. Creates a new deposit.',
	},
	'cashManagement.createFinancialInstitution': {
		riskLevel: 'write',
		description:
			'Create a financial institution. Creates a new financial institution.',
	},
	'cashManagement.createFundsTransfer': {
		riskLevel: 'destructive',
		description: 'Create a funds transfer. Creates a new funds transfer.',
	},
	'cashManagement.createJournalEntryTemplate': {
		riskLevel: 'destructive',
		description:
			'Create a journal entry template. Creates a new journal entry template.',
	},
	'cashManagement.createOtherReceipt': {
		riskLevel: 'write',
		description: 'Create an other receipt. Creates a new other receipt.',
	},
	'cashManagement.createPaymentProviderBankAccount': {
		riskLevel: 'destructive',
		description:
			'Create a payment provider bank account. Creates a new payment provider bank account.',
	},
	'cashManagement.createReceivedPayment': {
		riskLevel: 'destructive',
		description:
			'Create a new received payment. Creates a new received payment.',
	},
	'cashManagement.createSavingsAccount': {
		riskLevel: 'destructive',
		description: 'Create a savings account. Create a new savings account.',
	},
	'cashManagement.deleteArAdvanceTxnTemplate': {
		riskLevel: 'destructive',
		description:
			'Delete an AR advance transaction template. Deletes an AR advance transaction template.',
	},
	'cashManagement.deleteBankFeed': {
		riskLevel: 'destructive',
		description:
			'Delete a bank feed. Deletes a bank feed. You can delete a bank feed created with a `feedType` of `xml` if the transactions have not yet been reconciled. You cannot delete an online bank feed from Sage Cloud Services.',
	},
	'cashManagement.deleteBankFile': {
		riskLevel: 'destructive',
		description: 'Delete a Bank file. Deletes a Bank file.',
	},
	'cashManagement.deleteBankTxnAssignmentRule': {
		riskLevel: 'destructive',
		description:
			'Delete a bank transaction assignment rule. Deletes a bank transaction assignment rule.',
	},
	'cashManagement.deleteBankTxnRule': {
		riskLevel: 'destructive',
		description:
			'Delete a bank transaction rule. Deletes a bank transaction rule.',
	},
	'cashManagement.deleteBankTxnRuleMap': {
		riskLevel: 'destructive',
		description:
			'Delete a bank transaction rule map. Deletes a bank transaction rule map.',
	},
	'cashManagement.deleteBankTxnRuleSet': {
		riskLevel: 'destructive',
		description:
			'Delete a bank transaction rule set. Deletes a bank transaction rule set.',
	},
	'cashManagement.deleteCheckingAccount': {
		riskLevel: 'destructive',
		description: 'Delete a checking account. Deletes a checking account.',
	},
	'cashManagement.deleteCreditCardAccount': {
		riskLevel: 'destructive',
		description:
			'Delete a credit card account. Deletes a credit card account. You cannot delete a credit card account that has subledger transactions associated with it.',
	},
	'cashManagement.deleteCreditCardReconciliation': {
		riskLevel: 'destructive',
		description:
			'Delete a credit card reconciliation. Deletes a credit card reconciliation.',
	},
	'cashManagement.deleteCreditCardTxn': {
		riskLevel: 'destructive',
		description:
			'Delete a credit card transaction. Deletes a credit card transaction. For more information, see Delete a credit card transaction in the Sage Intacct Help Center.',
	},
	'cashManagement.deleteCreditCardTxnTemplate': {
		riskLevel: 'destructive',
		description:
			'Delete a credit card transaction template. Deletes a credit card transaction template.',
	},
	'cashManagement.deleteFinancialInstitution': {
		riskLevel: 'destructive',
		description:
			'Delete a financial institution. Deletes a financial institution.',
	},
	'cashManagement.deleteJournalEntryTemplate': {
		riskLevel: 'destructive',
		description:
			'Delete a journal entry template. Deletes a journal entry template.',
	},
	'cashManagement.deleteOtherReceipt': {
		riskLevel: 'destructive',
		description:
			'Delete an other receipt. Deletes an other receipt. Only those receipts that have not yet been deposited or reconciled that are in an open period can be deleted.',
	},
	'cashManagement.deleteSavingsAccount': {
		riskLevel: 'destructive',
		description:
			'Delete a savings account. Deletes a savings account. You can only delete accounts that are not tied to any transactions or payments.',
	},
	'cashManagement.generateBankFile': {
		riskLevel: 'destructive',
		description:
			'Generate a bank file. A bank file is generated based on the provided payment keys. Each payment key corresponds to a specific payment for which the bank file needs to be generated. For more information, read about generating bank files in the Sage Intacct Help Center.',
	},
	'cashManagement.getArAdvanceTxnLineTemplate': {
		riskLevel: 'read',
		description:
			'Get an AR advance transaction line template. Returns detailed information for a specified AR advance transaction line template.',
	},
	'cashManagement.getArAdvanceTxnTemplate': {
		riskLevel: 'read',
		description:
			'Get an AR advance transaction template. Returns detailed information for a specified AR advance transaction template.',
	},
	'cashManagement.getBankAccount': {
		riskLevel: 'read',
		description:
			'Get a bank account. Returns detailed information for a specified bank account.',
	},
	'cashManagement.getBankFee': {
		riskLevel: 'read',
		description:
			'Get a bank fee. Returns detailed information for a specified bank fee.',
	},
	'cashManagement.getBankFeeLine': {
		riskLevel: 'read',
		description:
			'Get a bank fee line. Returns detailed information for a specified bank fee line.',
	},
	'cashManagement.getBankFeeTaxEntry': {
		riskLevel: 'read',
		description:
			'Get a bank fee tax entry. Returns detailed information for a specified bank fee tax entry.',
	},
	'cashManagement.getBankFeed': {
		riskLevel: 'read',
		description:
			'Get a bank feed. Returns detailed information for a specified bank feed.',
	},
	'cashManagement.getBankFile': {
		riskLevel: 'read',
		description:
			'Get a bank file. Returns detailed information for a specified bank file.',
	},
	'cashManagement.getBankFileDetail': {
		riskLevel: 'read',
		description:
			'Get a bank file detail object. Returns detailed information for a specified bank file detail object.',
	},
	'cashManagement.getBankReconciliation': {
		riskLevel: 'read',
		description:
			'Get a bank reconciliation. Returns detailed information for a specified bank reconciliation.',
	},
	'cashManagement.getBankReconciliationRecord': {
		riskLevel: 'read',
		description:
			'Get a bank reconciliation record. Returns detailed information for a specified bank reconciliation record.',
	},
	'cashManagement.getBankTransaction': {
		riskLevel: 'read',
		description:
			'Get a bank transaction. Returns detailed information for a specified bank transaction.',
	},
	'cashManagement.getBankTxnAssignmentRule': {
		riskLevel: 'read',
		description:
			'Get a bank transaction assignment rule. Returns detailed information for a specified bank transaction assignment rule.',
	},
	'cashManagement.getBankTxnAssignmentRuleFilter': {
		riskLevel: 'read',
		description:
			'Get a bank transaction assignment rule filter. Returns detailed information for a specified bank transaction assignment rule filter.',
	},
	'cashManagement.getBankTxnRule': {
		riskLevel: 'read',
		description:
			'Get a bank transaction rule. Returns detailed information for a specified bank transaction rule.',
	},
	'cashManagement.getBankTxnRuleFilter': {
		riskLevel: 'read',
		description:
			'Get a bank transaction rule filter. Returns detailed information for a specified bank transaction rule filter.',
	},
	'cashManagement.getBankTxnRuleGroup': {
		riskLevel: 'read',
		description:
			'Get a bank transaction rule group. Returns detailed information for a specified bank transaction rule group.',
	},
	'cashManagement.getBankTxnRuleMap': {
		riskLevel: 'read',
		description:
			'Get a bank transaction rule map. Returns detailed information for a specified bank transaction rule map.',
	},
	'cashManagement.getBankTxnRuleMatch': {
		riskLevel: 'read',
		description:
			'Get a bank transaction rule match entry. Returns detailed information for a specified bank transaction rule match entry.',
	},
	'cashManagement.getBankTxnRuleSet': {
		riskLevel: 'read',
		description:
			'Get a bank transaction rule set. Returns detailed information for a specified bank transaction rule set.',
	},
	'cashManagement.getBankTxnRuleSetRunDetail': {
		riskLevel: 'read',
		description:
			'Get a bank transaction rule set run detail. Returns detailed information for a specified bank transaction rule set run detail.',
	},
	'cashManagement.getBankTxnRuleSetRunLog': {
		riskLevel: 'read',
		description:
			'Get a bank transaction rule set run log. Returns detailed information for a specified bank transaction rule set run log.',
	},
	'cashManagement.getCheckingAccount': {
		riskLevel: 'read',
		description:
			'Get a checking account. Returns detailed information for a specified checking account.',
	},
	'cashManagement.getCreditCardAccount': {
		riskLevel: 'read',
		description:
			'Get a credit card account. Returns detailed information for a specified credit card account.',
	},
	'cashManagement.getCreditCardFee': {
		riskLevel: 'read',
		description:
			'Get a credit card fee. Returns detailed information for a specified credit card fee transaction.',
	},
	'cashManagement.getCreditCardFeeLine': {
		riskLevel: 'read',
		description:
			'Get a credit card fee line. Returns detailed information for a specified credit card fee line.',
	},
	'cashManagement.getCreditCardFeeTaxEntry': {
		riskLevel: 'read',
		description:
			'Get a credit card fee tax entry. Returns detailed information for a specified credit card fee tax entry.',
	},
	'cashManagement.getCreditCardReconciliation': {
		riskLevel: 'read',
		description:
			'Get a credit card reconciliation. Returns detailed information for a specified credit card reconciliation.',
	},
	'cashManagement.getCreditCardReconciliationRecord': {
		riskLevel: 'read',
		description:
			'Get a credit card reconciliation record. Returns detailed information for a specified credit card reconciliation record.',
	},
	'cashManagement.getCreditCardTxn': {
		riskLevel: 'read',
		description:
			'Get a credit card transaction. Returns detailed information for a specified credit card transaction.',
	},
	'cashManagement.getCreditCardTxnLine': {
		riskLevel: 'read',
		description:
			'Get a credit card transaction line. Returns detailed information for a specified credit card transaction line item.',
	},
	'cashManagement.getCreditCardTxnLineTemplate': {
		riskLevel: 'read',
		description:
			'Get a credit card transaction line template. Returns detailed information for a specified credit card transaction line template.',
	},
	'cashManagement.getCreditCardTxnTaxEntry': {
		riskLevel: 'read',
		description:
			'Get a credit card transaction tax entry. Returns detailed information for a particular credit card transaction tax entry.',
	},
	'cashManagement.getCreditCardTxnTemplate': {
		riskLevel: 'read',
		description:
			'Get a credit card transaction template. Returns detailed information for a specified credit card transaction template.',
	},
	'cashManagement.getDeposit': {
		riskLevel: 'read',
		description:
			'Get a deposit. Returns detailed information for a specified deposit.',
	},
	'cashManagement.getDepositDetail': {
		riskLevel: 'read',
		description:
			'Get a deposit detail. Returns detailed information for a specified deposit detail.',
	},
	'cashManagement.getDepositLine': {
		riskLevel: 'read',
		description:
			'Get a deposit line. Returns detailed information for a specified deposit line.',
	},
	'cashManagement.getFinancialInstitution': {
		riskLevel: 'read',
		description:
			'Get a financial institution. Returns detailed information for a specified financial institution.',
	},
	'cashManagement.getFundsTransfer': {
		riskLevel: 'read',
		description:
			'Get a funds transfer. Returns detailed information for a specified funds transfer.',
	},
	'cashManagement.getFundsTransferLine': {
		riskLevel: 'read',
		description: 'Get a funds transfer line.',
	},
	'cashManagement.getInitialOpenItem': {
		riskLevel: 'read',
		description:
			'Get an initial open item. Returns detailed information for a specified initial open item.',
	},
	'cashManagement.getJournalEntryLineTemplate': {
		riskLevel: 'read',
		description:
			'Get a journal entry line template. Returns detailed information for a specified journal entry line template.',
	},
	'cashManagement.getJournalEntryTemplate': {
		riskLevel: 'read',
		description:
			'Get a journal entry template. Returns detailed information for a specified journal entry template.',
	},
	'cashManagement.getOtherReceipt': {
		riskLevel: 'read',
		description:
			'Get an other receipt. Returns detailed information for a specified other receipt.',
	},
	'cashManagement.getOtherReceiptLine': {
		riskLevel: 'read',
		description:
			'Get an other receipt line. Returns detailed information for a specified other receipt line item.',
	},
	'cashManagement.getOtherReceiptTaxEntry': {
		riskLevel: 'read',
		description:
			'Get other receipt tax entries. Returns detailed information for a specified other receipt tax entry.',
	},
	'cashManagement.getPaymentProvider': {
		riskLevel: 'read',
		description:
			'Get a payment provider. Returns detailed information for a specified payment provider, including name, ID, payment withdrawal type, and payment methods.',
	},
	'cashManagement.getPaymentProviderBankAccount': {
		riskLevel: 'read',
		description:
			'Get a payment provider bank account. Returns detailed information for a specified payment provider bank account.',
	},
	'cashManagement.getProviderPaymentMethod': {
		riskLevel: 'read',
		description:
			'Get a provider payment method. Returns detailed information for a specified provider payment method.',
	},
	'cashManagement.getReceivedPayment': {
		riskLevel: 'read',
		description:
			'Get a received payment. Returns detailed information for a specified received payment.',
	},
	'cashManagement.getReceivedPaymentLine': {
		riskLevel: 'read',
		description:
			'Get a received payment line. Returns detailed information for a specified received payment line.',
	},
	'cashManagement.getReconciliationSourceRecord': {
		riskLevel: 'read',
		description:
			'Get an account reconciliation source record. Returns detailed information for a specified account reconciliation source record.',
	},
	'cashManagement.getSavingsAccount': {
		riskLevel: 'read',
		description:
			'Get a savings account. Returns detailed information for a specified savings account.',
	},
	'cashManagement.getUndepositedFund': {
		riskLevel: 'read',
		description:
			'Get an undeposited fund. Returns detailed information for a specified undeposited fund.',
	},
	'cashManagement.ignoreBankTransaction': {
		riskLevel: 'write',
		description:
			'Ignore a bank transaction. Ignore a bank transaction that has been imported from a bank feed or file import. When a bank transaction is ignored, the bank transaction state changes from `unmatched` to `ignored`. For more information, read about ignoring bank transactions in the Sage Intacct Help Center.',
	},
	'cashManagement.listArAdvanceTxnLineTemplates': {
		riskLevel: 'read',
		description:
			'List AR advance transaction line templates. Returns a collection with a key, ID, and link for each AR advance transaction line template.',
	},
	'cashManagement.listArAdvanceTxnTemplates': {
		riskLevel: 'read',
		description:
			'List AR advance transaction templates. Returns a collection with a key, ID, and link for each AR advance transaction template.',
	},
	'cashManagement.listBankAccounts': {
		riskLevel: 'read',
		description:
			'List bank accounts. Returns a collection with a key, ID, and link for each bank account.',
	},
	'cashManagement.listBankFeeLines': {
		riskLevel: 'read',
		description:
			'List bank fee lines. Returns a collection with a key, ID, and link for each bank fee line.',
	},
	'cashManagement.listBankFeeTaxEntries': {
		riskLevel: 'read',
		description:
			'List bank fee tax entries. Returns a collection with a key, ID, and link for each bank fee tax entry.',
	},
	'cashManagement.listBankFeeds': {
		riskLevel: 'read',
		description:
			'List bank feeds. Returns a collection with a key, ID, and link for each bank feed.',
	},
	'cashManagement.listBankFees': {
		riskLevel: 'read',
		description:
			'List bank fees. Returns a collection with a key, ID, and link for each bank fee.',
	},
	'cashManagement.listBankFileDetails': {
		riskLevel: 'read',
		description:
			'List bank file details. Returns a collection with a key, ID, and link for each bank file detail object.',
	},
	'cashManagement.listBankFiles': {
		riskLevel: 'read',
		description:
			'List bank files. Returns a collection with a key, ID, and link for each bank file.',
	},
	'cashManagement.listBankReconciliationRecords': {
		riskLevel: 'read',
		description:
			'List bank reconciliation records. Returns a collection with a key, ID, and link for each bank reconciliation record.',
	},
	'cashManagement.listBankReconciliations': {
		riskLevel: 'read',
		description:
			'List bank reconciliations. Returns a collection with a key, ID, and link for each bank reconciliation.',
	},
	'cashManagement.listBankTransactions': {
		riskLevel: 'read',
		description:
			'List bank transactions. Returns a collection with a key, ID, and link for each bank transaction.',
	},
	'cashManagement.listBankTxnAssignmentRuleFilters': {
		riskLevel: 'read',
		description:
			'List bank transaction assignment rule filters. Returns a collection with a key, ID, and link for each bank transaction assignment rule filter.',
	},
	'cashManagement.listBankTxnAssignmentRules': {
		riskLevel: 'read',
		description:
			'List bank transaction assignment rules. Returns a collection with a key, ID, and link for each bank transaction assignment rule.',
	},
	'cashManagement.listBankTxnRuleFilters': {
		riskLevel: 'read',
		description:
			'List bank transaction rule filters. Returns a collection of bank transaction rule filters with a key, ID, and link for each filter.',
	},
	'cashManagement.listBankTxnRuleGroups': {
		riskLevel: 'read',
		description:
			'List bank transaction rule groups. Returns a collection of bank transaction rule groups with a key, ID, and link for each group.',
	},
	'cashManagement.listBankTxnRuleMaps': {
		riskLevel: 'read',
		description:
			'List bank transaction rule maps. Returns a collection with a key, ID, and link for each bank transaction rule map.',
	},
	'cashManagement.listBankTxnRuleMatches': {
		riskLevel: 'read',
		description:
			'List bank transaction rule matches. Returns a collection of bank transaction rule match entries with a key, ID, and link for each match entry.',
	},
	'cashManagement.listBankTxnRuleSetRunDetails': {
		riskLevel: 'read',
		description:
			'List bank transaction rule set run details. Returns a collection with a key, ID, and link for each bank transaction rule set run detail record.',
	},
	'cashManagement.listBankTxnRuleSetRunLogs': {
		riskLevel: 'read',
		description:
			'List bank transaction rule set run logs. Returns a collection with a key, ID, and link for each bank transaction rule set run log.',
	},
	'cashManagement.listBankTxnRuleSets': {
		riskLevel: 'read',
		description:
			'List bank transaction rule sets. Returns a collection with a key, ID, and link for each bank transaction rule set.',
	},
	'cashManagement.listBankTxnRules': {
		riskLevel: 'read',
		description:
			'List bank transaction rules. Returns a collection of bank transaction rules with a key, ID, and link for each rule.',
	},
	'cashManagement.listCheckingAccounts': {
		riskLevel: 'read',
		description:
			'List checking accounts. Returns up to 100 object references from the collection with a key, ID, and link for each checking account.',
	},
	'cashManagement.listCreditCardAccounts': {
		riskLevel: 'read',
		description:
			'List credit card accounts. Returns a collection with a key, ID, and link for each credit card account.',
	},
	'cashManagement.listCreditCardFeeLines': {
		riskLevel: 'read',
		description:
			'List credit card fee lines. Returns a collection with a key, ID, and link for each credit card fee line.',
	},
	'cashManagement.listCreditCardFeeTaxEntries': {
		riskLevel: 'read',
		description:
			'List credit card fee tax entries. Returns a collection with a key, ID, and link for each credit card fee tax entry.',
	},
	'cashManagement.listCreditCardFees': {
		riskLevel: 'read',
		description:
			'List credit card fees. Returns a collection with a key, ID, and link for each credit card fee.',
	},
	'cashManagement.listCreditCardReconciliationRecords': {
		riskLevel: 'read',
		description:
			'List credit card reconciliation records. Returns a collection with a key, ID, and link for each credit card reconciliation record.',
	},
	'cashManagement.listCreditCardReconciliations': {
		riskLevel: 'read',
		description:
			'List credit card reconciliations. Returns a collection with a key, ID, and link for each credit card reconciliation.',
	},
	'cashManagement.listCreditCardTxnLineTemplates': {
		riskLevel: 'read',
		description:
			'List credit card transaction line templates. Returns a collection of credit card transaction line templates with a key, ID, and link for each template.',
	},
	'cashManagement.listCreditCardTxnLines': {
		riskLevel: 'read',
		description:
			'List credit card transaction lines. Returns a collection of credit card transaction lines with a key, ID, and link for each item.',
	},
	'cashManagement.listCreditCardTxnTaxEntries': {
		riskLevel: 'read',
		description:
			'List credit card transaction tax entries. Returns a collection of credit card transaction tax entries with a key, ID, and link for each tax entry.',
	},
	'cashManagement.listCreditCardTxnTemplates': {
		riskLevel: 'read',
		description:
			'List credit card transaction templates. Returns a collection of credit card transaction templates with a key, ID, and link for each template.',
	},
	'cashManagement.listCreditCardTxns': {
		riskLevel: 'read',
		description:
			'List credit card transactions. Returns a collection with a key, ID, and link for each credit card transaction.',
	},
	'cashManagement.listDepositDetails': {
		riskLevel: 'read',
		description:
			'List deposit details. Returns a collection with a key, ID, and link for each deposit detail.',
	},
	'cashManagement.listDepositLines': {
		riskLevel: 'read',
		description:
			'List deposit lines. Returns a collection with a key, ID, and link for each deposit line.',
	},
	'cashManagement.listDeposits': {
		riskLevel: 'read',
		description:
			'List deposits. Returns a collection with a key, ID, and link for each deposit.',
	},
	'cashManagement.listFinancialInstitutions': {
		riskLevel: 'read',
		description:
			'List financial institutions. Returns up to 100 object references from the collection with a key, ID, and link for each financial institution.',
	},
	'cashManagement.listFundsTransferLines': {
		riskLevel: 'read',
		description:
			'List funds transfer lines. Returns a collection with a key, ID, and link for each funds transfer line.',
	},
	'cashManagement.listFundsTransfers': {
		riskLevel: 'read',
		description:
			'List funds transfers. Returns a collection with a key, ID, and link for each funds transfer.',
	},
	'cashManagement.listInitialOpenItems': {
		riskLevel: 'read',
		description:
			'List initial open items. Returns a collection with a key, ID, and link for each initial open item.',
	},
	'cashManagement.listJournalEntryLineTemplates': {
		riskLevel: 'read',
		description:
			'List journal entry line templates. Returns a collection with a key, ID, and link for each journal entry line template.',
	},
	'cashManagement.listJournalEntryTemplates': {
		riskLevel: 'read',
		description:
			'List journal entry templates. Returns a collection of journal entry templates with a key, ID, and link for each template.',
	},
	'cashManagement.listOtherReceiptLines': {
		riskLevel: 'read',
		description:
			'List other receipt lines. Returns a collection with a key, ID, and link for each other receipt line.',
	},
	'cashManagement.listOtherReceiptTaxEntries': {
		riskLevel: 'read',
		description:
			'List other receipts tax entries. Returns a collection with a key, ID, and link for each other receipt tax entry.',
	},
	'cashManagement.listOtherReceipts': {
		riskLevel: 'read',
		description:
			'List other receipts. Returns a collection with a key, ID, and link for each receipt.',
	},
	'cashManagement.listPaymentProviderBankAccounts': {
		riskLevel: 'read',
		description:
			'List payment provider bank accounts. Returns up to 100 object references from the collection with a key, ID, and link for each payment provider bank account.',
	},
	'cashManagement.listPaymentProviders': {
		riskLevel: 'read',
		description:
			'List payment providers. Returns up to 100 object references from the collection with a key, ID, and link for each payment provider.',
	},
	'cashManagement.listProviderPaymentMethods': {
		riskLevel: 'read',
		description:
			'List provider payment methods. Returns up to 100 object references from the collection with a key, ID, and link for each provider payment method.',
	},
	'cashManagement.listReceivedPaymentLines': {
		riskLevel: 'read',
		description:
			'List received payment lines. Returns a collection with a key, ID, and link for each received payment line.',
	},
	'cashManagement.listReceivedPayments': {
		riskLevel: 'read',
		description:
			'List received payments. Returns a collection with a key, ID, and link for each received payment.',
	},
	'cashManagement.listReconciliationSourceRecords': {
		riskLevel: 'read',
		description:
			'List account reconciliation source records. Returns a collection with a key, ID, and link for each account reconciliation source record.',
	},
	'cashManagement.listSavingsAccounts': {
		riskLevel: 'read',
		description:
			'List savings accounts. Returns up to 100 object references from the collection with a key, ID, and link for each savings account.',
	},
	'cashManagement.listUndepositedFunds': {
		riskLevel: 'read',
		description:
			'List undeposited funds. Returns a collection with a key, ID, and link for each undeposited fund.',
	},
	'cashManagement.reopenBankReconciliation': {
		riskLevel: 'destructive',
		description:
			'Reopen a bank reconciliation. Reopens a bank reconciliation that has a state of `reconciled`. When reopened, the bank reconciliation transitions to the `reopened` state so changes can be made. For more information, read about reconciliation in the Sage Intacct Help Center.',
	},
	'cashManagement.reopenCreditCardReconciliation': {
		riskLevel: 'destructive',
		description:
			'Reopen a credit card reconciliation. Reopens a credit card reconciliation that has a state of `reconciled`. When reopened, the credit card reconciliation transitions to the `reopened` state so changes can be made. For more information, read about reconciliation in the Sage Intacct Help Center.',
	},
	'cashManagement.reverseBankFee': {
		riskLevel: 'destructive',
		description:
			'Reverse a bank fee. When a bank fee has been issued and is in a `posted` state, it can be reversed. Once the transaction is reversed, the original `posted` transaction immediately enters the `reversal` state. It transitions to the `reversed` state once the reversal date is reached.',
	},
	'cashManagement.reverseCreditCardFee': {
		riskLevel: 'destructive',
		description:
			'Reverse a credit card fee. When a credit card fee has been issued and is in a `posted` state, it can be reversed. Once the transaction is reversed, the original `posted` transaction immediately enters the `reversal` state. It transitions to the `reversed` state once the reversal date is reached.',
	},
	'cashManagement.reverseCreditCardTxn': {
		riskLevel: 'destructive',
		description:
			'Reverse a credit card transaction. When a credit card transaction has been issued and is in a `posted` state, it can be reversed. When the transaction is reversed, the original `posted` transaction immediately enters the `reversal` state. It transitions to the `reversed` state once the reversal date is reached.',
	},
	'cashManagement.reverseDeposit': {
		riskLevel: 'destructive',
		description:
			'Reverse a deposit. When a deposit has been issued and is in a `posted` state, it can be reversed. Once the transaction is reversed, the original `posted` transaction immediately enters the `reversal` state. It transitions to the `reversed` state once the reversal date is reached.',
	},
	'cashManagement.reverseFundsTransfer': {
		riskLevel: 'destructive',
		description:
			'Reverse a funds transfer. When a funds transfer transaction has been issued and is in a `posted` state, it can be reversed. Once the transaction is reversed, the original `posted` transaction immediately enters the `reversal` state. It transitions to the `reversed` state once the reversal date is reached.',
	},
	'cashManagement.reverseOtherReceipt': {
		riskLevel: 'destructive',
		description:
			'Reverse an other receipt. When an other receipt has been issued and is in an `approved` state, it can be reversed. Once the transaction is reversed, the original `approved` transaction immediately enters the `reversal` state. It transitions to the `reversed` state once the reversal date is reached.',
	},
	'cashManagement.stopIgnoringBankTransaction': {
		riskLevel: 'write',
		description:
			'Stop ignoring a bank transaction. Stop ignoring a bank transaction that was previously ignored. When a bank transaction is no longer ignored, the bank transaction state changes from `ignored` to `unmatched`. For more information, read about stopping ignoring bank transactions in the Sage Intacct Help Center.',
	},
	'cashManagement.updateArAdvanceTxnTemplate': {
		riskLevel: 'destructive',
		description:
			'Update an AR advance transaction template. Updates an existing AR advance transaction template by setting field values.',
	},
	'cashManagement.updateBankFee': {
		riskLevel: 'write',
		description:
			'Update a bank fee. Updates an existing bank fee transaction by setting field values.',
	},
	'cashManagement.updateBankTxnAssignmentRule': {
		riskLevel: 'write',
		description:
			'Update a bank transaction assignment rule. Updates an existing bank transaction assignment rule by setting field values.',
	},
	'cashManagement.updateBankTxnRule': {
		riskLevel: 'write',
		description:
			'Update a bank transaction rule. Updates an existing bank transaction rule by setting field values.',
	},
	'cashManagement.updateBankTxnRuleSet': {
		riskLevel: 'write',
		description:
			'Update a bank transaction rule set. Updates an existing bank transaction rule set by setting field values. Updating a rule set affects matches for incoming transactions going forward for every associated account that uses the rule set.',
	},
	'cashManagement.updateCheckingAccount': {
		riskLevel: 'destructive',
		description:
			'Update a checking account. Updates an existing checking account by setting field values.',
	},
	'cashManagement.updateCreditCardAccount': {
		riskLevel: 'destructive',
		description:
			'Update a credit card account. Updates an existing credit card account by setting field values.',
	},
	'cashManagement.updateCreditCardFee': {
		riskLevel: 'write',
		description:
			'Update a credit card fee. Updates an existing credit card fee transaction by setting field values.',
	},
	'cashManagement.updateCreditCardTxn': {
		riskLevel: 'write',
		description:
			'Update a credit card transaction. Updates an existing credit card transaction by setting field values. For more information, see Edit a credit card transaction in the Sage Intacct Help Center.',
	},
	'cashManagement.updateCreditCardTxnTemplate': {
		riskLevel: 'write',
		description:
			'Update a credit card transaction template. Updates an existing credit card transaction template by setting field values.',
	},
	'cashManagement.updateFinancialInstitution': {
		riskLevel: 'write',
		description:
			'Update a financial institution. Updates an existing financial institution by setting field values.',
	},
	'cashManagement.updateJournalEntryTemplate': {
		riskLevel: 'destructive',
		description:
			'Update a journal entry template. Updates an existing journal entry template by setting field values.',
	},
	'cashManagement.updateOtherReceipt': {
		riskLevel: 'write',
		description:
			'Update an other receipt. Updates an existing other receipt by setting field values. Only transactions in an open sub-ledger period, which have not yet been deposited, can be updated.',
	},
	'cashManagement.updatePaymentProviderBankAccount': {
		riskLevel: 'destructive',
		description:
			'Update a payment provider bank account. Updates an existing payment provider bank account by setting field values.',
	},
	'cashManagement.updateSavingsAccount': {
		riskLevel: 'destructive',
		description:
			'Update a savings account. Updates an existing savings account by setting field values.',
	},
	'companyConfig.createAffiliateEntityGroup': {
		riskLevel: 'write',
		description:
			'Create an affiliate entity group. Creates a new affiliate entity group.',
	},
	'companyConfig.createAttachment': {
		riskLevel: 'write',
		description:
			'Create an attachment. Creates a new attachment in a specified folder. The folder must exist before you create the attachment. You can add files when you create an attachment, or use a PATCH request to add files later.',
	},
	'companyConfig.createClass': {
		riskLevel: 'write',
		description:
			'Create a class. Creates a new class. You can think of this as adding a new value to the dimension that you can use to tag transactions for reporting.',
	},
	'companyConfig.createClassGroup': {
		riskLevel: 'write',
		description:
			'Create a class group. Creates a new class group. You can create a class group of type `all` or `specific`. If you create a class group of type `all`, you must provide a `memberFilter` to select the classes to include in the group.',
	},
	'companyConfig.createCloudStorage': {
		riskLevel: 'destructive',
		description: 'Create a cloud storage. Creates a new cloud storage.',
	},
	'companyConfig.createCompanyMessage': {
		riskLevel: 'write',
		description: 'Create a company message. Creates a new company message.',
	},
	'companyConfig.createContact': {
		riskLevel: 'write',
		description:
			"Create a contact. Creates a new contact. The contact's `entity` fields will be set to the entity that the OAuth access token is associated with when the contact is created.",
	},
	'companyConfig.createCoverLetterTemplate': {
		riskLevel: 'write',
		description:
			'Create a cover letter template. Creates a new cover letter template.',
	},
	'companyConfig.createDepartment': {
		riskLevel: 'write',
		description: 'Create a department. Creates a new department.',
	},
	'companyConfig.createDepartmentGroup': {
		riskLevel: 'write',
		description: 'Create a department group. Creates a new department group.',
	},
	'companyConfig.createDocumentSequence': {
		riskLevel: 'destructive',
		description: 'Create a document sequence. Creates a new document sequence.',
	},
	'companyConfig.createEarningType': {
		riskLevel: 'write',
		description: 'Create an earning type. Creates a new earning type.',
	},
	'companyConfig.createEmailTemplate': {
		riskLevel: 'write',
		description: 'Create an email template. Creates a new email template.',
	},
	'companyConfig.createEmployee': {
		riskLevel: 'destructive',
		description:
			'Create an employee. Creates a new employee. If the employee is also a user in Sage Intacct (which is required if they will be entering time or expenses), set the `primaryContact` to the same contact that is associated with the user.',
	},
	'companyConfig.createEmployeeGroup': {
		riskLevel: 'write',
		description: 'Create an employee group. Creates a new employee group.',
	},
	'companyConfig.createEmployeeType': {
		riskLevel: 'write',
		description: 'Create an employee type. Creates a new employee type.',
	},
	'companyConfig.createEntity': {
		riskLevel: 'write',
		description: 'Create an entity. Creates a new entity.',
	},
	'companyConfig.createExchangeRate': {
		riskLevel: 'write',
		description: 'Create an exchange rate. Creates a new exchange rate.',
	},
	'companyConfig.createExchangeRateLine': {
		riskLevel: 'write',
		description:
			'Create an exchange rate line. Creates a new exchange rate line.',
	},
	'companyConfig.createExchangeRateType': {
		riskLevel: 'destructive',
		description:
			'Create an exchange rate type. Creates a new exchange rate type.',
	},
	'companyConfig.createExternalAuthorization': {
		riskLevel: 'destructive',
		description:
			'Create an external authorization. Creates a new external authorization.',
	},
	'companyConfig.createFolder': {
		riskLevel: 'write',
		description:
			'Create a folder. Creates a new folder. The folder stores attachments.',
	},
	'companyConfig.createHolidaySchedule': {
		riskLevel: 'write',
		description: 'Create a holiday schedule. Creates a new holiday schedule.',
	},
	'companyConfig.createLocation': {
		riskLevel: 'write',
		description:
			'Create a location. Creates a new location. This adds a new value to the dimension that you can use to tag transactions for reporting.',
	},
	'companyConfig.createLocationGroup': {
		riskLevel: 'write',
		description: 'Create a location group. Creates a new location group.',
	},
	'companyConfig.createRole': {
		riskLevel: 'destructive',
		description: 'Create a role. Creates a new role.',
	},
	'companyConfig.createSandbox': {
		riskLevel: 'destructive',
		description:
			'Create a sandbox. Creates a new sandbox. When the sandbox creation begins, the state of the sandbox is `inProgress`. After the sandbox is created, its state changes to `ready`.',
	},
	'companyConfig.createTxnCurrency': {
		riskLevel: 'write',
		description:
			'Create a transaction currency. Creates a new transaction currency.',
	},
	'companyConfig.createUser': {
		riskLevel: 'destructive',
		description:
			'Create a user. Creates a new user. The user must be associated with a new or existing contact.',
	},
	'companyConfig.createUserGroup': {
		riskLevel: 'destructive',
		description: 'Create a user group. Creates a new user group.',
	},
	'companyConfig.createUserGroupMember': {
		riskLevel: 'destructive',
		description: 'Create a user group member. Creates a new user group member.',
	},
	'companyConfig.deleteAffiliateEntityGroup': {
		riskLevel: 'destructive',
		description:
			'Delete an affiliate entity group. Deletes an affiliate entity group.',
	},
	'companyConfig.deleteAttachment': {
		riskLevel: 'destructive',
		description:
			'Delete an attachment. Deletes an attachment and all files that it contains. You must first remove the attachment from any objects or transactions.',
	},
	'companyConfig.deleteClass': {
		riskLevel: 'destructive',
		description:
			'Delete a class. Deletes a class. You can delete a class if it is not being used or referenced. Deleted classes cannot be recovered.',
	},
	'companyConfig.deleteClassGroup': {
		riskLevel: 'destructive',
		description: 'Delete a class group. Deletes a class group.',
	},
	'companyConfig.deleteCloudStorage': {
		riskLevel: 'destructive',
		description: 'Delete a cloud storage. Deletes a cloud storage.',
	},
	'companyConfig.deleteCompanyMessage': {
		riskLevel: 'destructive',
		description: 'Delete a company message. Deletes a company message.',
	},
	'companyConfig.deleteContact': {
		riskLevel: 'destructive',
		description:
			'Delete a contact. Deletes a contact. You can delete a contact if it is not being used or referenced. Deleted contacts cannot be recovered.',
	},
	'companyConfig.deleteCoverLetterTemplate': {
		riskLevel: 'destructive',
		description:
			'Delete a cover letter template. Deletes a cover letter template.',
	},
	'companyConfig.deleteDepartment': {
		riskLevel: 'destructive',
		description:
			'Delete a department. Deletes a department. You can delete a department if it is not being used or referenced. Deleted departments cannot be recovered.',
	},
	'companyConfig.deleteDepartmentGroup': {
		riskLevel: 'destructive',
		description: 'Delete a department group. Deletes a department group.',
	},
	'companyConfig.deleteDocumentSequence': {
		riskLevel: 'destructive',
		description: 'Delete a document sequence. Deletes a document sequence.',
	},
	'companyConfig.deleteEarningType': {
		riskLevel: 'destructive',
		description: 'Delete an earning type. Deletes an earning type.',
	},
	'companyConfig.deleteEmailTemplate': {
		riskLevel: 'destructive',
		description: 'Delete an email template. Deletes an email template.',
	},
	'companyConfig.deleteEmployee': {
		riskLevel: 'destructive',
		description: 'Delete an employee. Deletes an employee.',
	},
	'companyConfig.deleteEmployeeGroup': {
		riskLevel: 'destructive',
		description: 'Delete an employee group. Deletes an employee group.',
	},
	'companyConfig.deleteEmployeeRate': {
		riskLevel: 'destructive',
		description: 'Delete an employee rate. Deletes an employee rate.',
	},
	'companyConfig.deleteEmployeeType': {
		riskLevel: 'destructive',
		description: 'Delete an employee type. Deletes an employee type.',
	},
	'companyConfig.deleteEntity': {
		riskLevel: 'destructive',
		description:
			'Delete an entity. Deletes an entity. Consider deactivating the entity instead. For additional information see Inactivate or delete an entity in the Sage Intacct Help Center.',
	},
	'companyConfig.deleteExchangeRate': {
		riskLevel: 'destructive',
		description: 'Delete an exchange rate. Deletes an exchange rate.',
	},
	'companyConfig.deleteExchangeRateLine': {
		riskLevel: 'destructive',
		description: 'Delete an exchange rate line. Deletes an exchange rate line.',
	},
	'companyConfig.deleteExchangeRateType': {
		riskLevel: 'destructive',
		description: 'Delete an exchange rate type. Deletes an exchange rate type.',
	},
	'companyConfig.deleteFile': {
		riskLevel: 'destructive',
		description: 'Delete a file. Deletes a file.',
	},
	'companyConfig.deleteFolder': {
		riskLevel: 'destructive',
		description:
			'Delete a folder. Deletes a folder and all of its sub-folders and attachments. You must first remove the attachments from any objects or transactions.',
	},
	'companyConfig.deleteHolidaySchedule': {
		riskLevel: 'destructive',
		description: 'Delete a holiday schedule. Deletes a holiday schedule.',
	},
	'companyConfig.deleteInterEntityAdvancedMap': {
		riskLevel: 'destructive',
		description:
			'Delete an inter-entity advanced map. Deletes an inter-entity advanced map.',
	},
	'companyConfig.deleteInterEntityBasicMap': {
		riskLevel: 'destructive',
		description:
			'Delete an inter-entity basic map. Deletes an inter-entity basic map.',
	},
	'companyConfig.deleteLocation': {
		riskLevel: 'destructive',
		description:
			'Delete a location. Deletes a location. You can delete a location if it is not being used or referenced. Deleted locations cannot be recovered.',
	},
	'companyConfig.deleteLocationGroup': {
		riskLevel: 'destructive',
		description: 'Delete a location group. Deletes a location group.',
	},
	'companyConfig.deleteRole': {
		riskLevel: 'destructive',
		description: 'Delete a role. Deletes a role.',
	},
	'companyConfig.deleteSandbox': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a sandbox. Deletes a sandbox. A sandbox is a separate copy of your production environment, and deleting it has no impact on your production environment. Deleting a sandbox is permanent and cannot be undone.',
	},
	'companyConfig.deleteTxnCurrency': {
		riskLevel: 'destructive',
		description:
			'Delete a transaction currency. Deletes a transaction currency.',
	},
	'companyConfig.deleteUser': {
		riskLevel: 'destructive',
		description:
			'Delete a user. Deletes a user. After a user logs in to Sage Intacct, the user cannot be deleted. User records are retained to maintain the audit trail throughout Intacct.',
	},
	'companyConfig.deleteUserGroup': {
		riskLevel: 'destructive',
		description:
			'Delete a user group. Deletes a user group. If you no longer need a user group, you can delete it. After deletion, members automatically lose all permissions assigned to the group, and you cannot restore the group.',
	},
	'companyConfig.deleteUserGroupMember': {
		riskLevel: 'destructive',
		description: 'Delete a user group member. Deletes a user group member.',
	},
	'companyConfig.generateNextDocumentSequenceValue': {
		riskLevel: 'write',
		description:
			'Generate next value. Increments the value for a specified document sequence.',
	},
	'companyConfig.getAdvancedAuditHistory': {
		riskLevel: 'read',
		description:
			'Get an advanced audit history. Returns detailed information for a specified advanced audit history.',
	},
	'companyConfig.getAdvancedConsolidationPreference': {
		riskLevel: 'read',
		description:
			'Get advanced consolidation preferences. Returns detailed information for the advanced consolidation preferences.',
	},
	'companyConfig.getAffiliateEntity': {
		riskLevel: 'read',
		description:
			'Get an affiliate entity. Returns detailed information for a specified affiliate entity.',
	},
	'companyConfig.getAffiliateEntityGroup': {
		riskLevel: 'read',
		description:
			'Get an affiliate entity group. Returns detailed information for a specified affiliate entity group.',
	},
	'companyConfig.getAttachment': {
		riskLevel: 'read',
		description:
			'Get an attachment. Returns detailed information for a specified attachment, including Base64-encoded versions of all files in the attachment.',
	},
	'companyConfig.getAuditHistory': {
		riskLevel: 'read',
		description:
			'Get an audit history. Returns detailed information for a specified audit history.',
	},
	'companyConfig.getClass': {
		riskLevel: 'read',
		description:
			'Get a class. Returns detailed information for a specified class.',
	},
	'companyConfig.getClassGroup': {
		riskLevel: 'read',
		description:
			'Get a class group. Returns detailed information for a specified class group.',
	},
	'companyConfig.getCloudStorage': {
		riskLevel: 'read',
		description:
			'Get a cloud storage. Returns detailed information for a specified cloud storage.',
	},
	'companyConfig.getCompanyMessage': {
		riskLevel: 'read',
		description:
			'Get a company message. Returns detailed information for a specified company message.',
	},
	'companyConfig.getCompanyPreference': {
		riskLevel: 'read',
		description:
			'Get company preferences. Returns detailed information for company preferences.',
	},
	'companyConfig.getConsolidationPreference': {
		riskLevel: 'read',
		description:
			'Get consolidation preferences. Returns detailed information for the consolidation preferences.',
	},
	'companyConfig.getContact': {
		riskLevel: 'read',
		description:
			'Get a contact. Returns detailed information for a specified contact.',
	},
	'companyConfig.getContactVersion': {
		riskLevel: 'read',
		description:
			'Get a contact version. Returns detailed information for a specified contact version.',
	},
	'companyConfig.getCoverLetterTemplate': {
		riskLevel: 'read',
		description:
			'Get a cover letter template. Returns detailed information for a specified cover letter template.',
	},
	'companyConfig.getDepartment': {
		riskLevel: 'read',
		description:
			'Get a department. Returns detailed information for a specified department.',
	},
	'companyConfig.getDepartmentGroup': {
		riskLevel: 'read',
		description:
			'Get a department group. Returns detailed information for a specified department group.',
	},
	'companyConfig.getDepartmentGroupMember': {
		riskLevel: 'read',
		description:
			'Get a department group member. Returns detailed information for a specified department group member.',
	},
	'companyConfig.getDocumentSequence': {
		riskLevel: 'read',
		description:
			'Get a document sequence. Returns detailed information for a specified document sequence.',
	},
	'companyConfig.getDocumentSequenceRollover': {
		riskLevel: 'read',
		description:
			'Get a document sequence rollover. Returns detailed information for a specified document sequence rollover.',
	},
	'companyConfig.getEarningType': {
		riskLevel: 'read',
		description:
			'Get an earning type. Returns detailed information for a specified earning type.',
	},
	'companyConfig.getEmailDeliveryRecord': {
		riskLevel: 'read',
		description:
			'Get an email delivery record. Returns detailed information for a specified email delivery record.',
	},
	'companyConfig.getEmailTemplate': {
		riskLevel: 'read',
		description:
			'Get an email template. Returns detailed information for a specified email template.',
	},
	'companyConfig.getEmployee': {
		riskLevel: 'read',
		description:
			'Get an employee. Returns detailed information for a specified employee.',
	},
	'companyConfig.getEmployeeBankFileSetup': {
		riskLevel: 'read',
		description:
			'Get an employee bank file setup. Returns detailed information for a specified employee bank file setup.',
	},
	'companyConfig.getEmployeeGroup': {
		riskLevel: 'read',
		description:
			'Get an employee group. Returns detailed information for a specified employee group.',
	},
	'companyConfig.getEmployeeRate': {
		riskLevel: 'read',
		description:
			'Get an employee rate. Returns detailed information for a specified employee rate.',
	},
	'companyConfig.getEmployeeType': {
		riskLevel: 'read',
		description:
			'Get an employee type. Returns detailed information for a specified employee type.',
	},
	'companyConfig.getEntity': {
		riskLevel: 'read',
		description:
			'Get an entity. Returns detailed information for a specified entity.',
	},
	'companyConfig.getExchangeRate': {
		riskLevel: 'read',
		description:
			'Get an exchange rate. Returns detailed information for a specified exchange rate.',
	},
	'companyConfig.getExchangeRateLine': {
		riskLevel: 'read',
		description:
			'Get an exchange rate line. Returns detailed information for a specified exchange rate line.',
	},
	'companyConfig.getExchangeRateType': {
		riskLevel: 'read',
		description:
			'Get an exchange rate type. Returns detailed information for a specified exchange rate type.',
	},
	'companyConfig.getExternalAuthorization': {
		riskLevel: 'read',
		description:
			'Get an external authorization. Returns detailed information for a specified external authorization.',
	},
	'companyConfig.getFile': {
		riskLevel: 'read',
		description:
			'Get a file. Returns detailed information for a specified file.',
	},
	'companyConfig.getFolder': {
		riskLevel: 'read',
		description:
			'Get a folder. Returns detailed information for a specified folder.',
	},
	'companyConfig.getHoliday': {
		riskLevel: 'read',
		description:
			'Get a holiday. Returns detailed information for a specified holiday.',
	},
	'companyConfig.getHolidaySchedule': {
		riskLevel: 'read',
		description:
			'Get a holiday schedule. Returns detailed information for a specified holiday schedule.',
	},
	'companyConfig.getInterEntityAccountMapping': {
		riskLevel: 'read',
		description:
			'Get an inter-entity account mapping. Returns detailed information for a specified inter-entity account mapping. There is only one inter entity account mapping object for a company, and the `key` is always `1`.',
	},
	'companyConfig.getInterEntityAdvancedMap': {
		riskLevel: 'read',
		description:
			'Get an inter-entity advanced map. Returns detailed information for a specified inter-entity advanced map.',
	},
	'companyConfig.getInterEntityBasicMap': {
		riskLevel: 'read',
		description:
			'Get an inter-entity basic map. Returns detailed information for a specified inter-entity basic map.',
	},
	'companyConfig.getLocation': {
		riskLevel: 'read',
		description:
			'Get a location. Returns detailed information for a specified location.',
	},
	'companyConfig.getLocationGroup': {
		riskLevel: 'read',
		description:
			'Get a location group. Returns detailed information for a specified location group.',
	},
	'companyConfig.getLocationGroupMember': {
		riskLevel: 'read',
		description:
			'Get a location group member. Returns detailed information for a specified location group member.',
	},
	'companyConfig.getMultiEntityPreference': {
		riskLevel: 'read',
		description:
			'Get a multi-entity preference. Returns detailed information for a specified multi-entity preference.',
	},
	'companyConfig.getOrderEntryPreference': {
		riskLevel: 'read',
		description:
			'Get an Order Entry preference. Returns detailed information for a specified Order Entry preference.',
	},
	'companyConfig.getPaymentProviderNotification': {
		riskLevel: 'read',
		description:
			'Get a payment provider notification. Returns detailed information for a specified payment provider notification.',
	},
	'companyConfig.getPermission': {
		riskLevel: 'read',
		description:
			'Get a permission. Returns detailed information for a specified permission.',
	},
	'companyConfig.getPurchasingPreference': {
		riskLevel: 'read',
		description:
			'Get a Purchasing preference. Returns detailed information for the Purchasing preference.',
	},
	'companyConfig.getRole': {
		riskLevel: 'read',
		description:
			'Get a role. Returns detailed information for a specified role.',
	},
	'companyConfig.getRolePermissionAssignment': {
		riskLevel: 'read',
		description:
			'Get a role permission assignment. Returns detailed information for a specified role permission assignment.',
	},
	'companyConfig.getRoleUserGroupMap': {
		riskLevel: 'read',
		description:
			'Get a role user group map. Returns detailed information for a specified role user group map.',
	},
	'companyConfig.getRoleUserMap': {
		riskLevel: 'read',
		description:
			'Get a role user map. Returns detailed information for a specified role user map.',
	},
	'companyConfig.getSandbox': {
		riskLevel: 'read',
		description:
			'Get a sandbox. Returns detailed information for a specified sandbox.',
	},
	'companyConfig.getTxnCurrency': {
		riskLevel: 'read',
		description:
			'Get a transaction currency. Returns detailed information for a specified transaction currency.',
	},
	'companyConfig.getUser': {
		riskLevel: 'read',
		description:
			'Get a user. Returns detailed information for a specified user.',
	},
	'companyConfig.getUserGroup': {
		riskLevel: 'read',
		description:
			'Get a user group. Returns detailed information for a specified user group, including the role-based permissions assigned to the group.',
	},
	'companyConfig.getUserGroupMember': {
		riskLevel: 'read',
		description:
			'Get a user group member. Returns detailed information for a specified user group member.',
	},
	'companyConfig.listAdvancedAuditHistories': {
		riskLevel: 'read',
		description:
			'List advanced audit histories. Returns a collection with a key, ID, and link for each advanced audit history.',
	},
	'companyConfig.listAffiliateEntities': {
		riskLevel: 'read',
		description:
			'List affiliate entities. Returns a collection with a key, ID, and link for each affiliate entity.',
	},
	'companyConfig.listAffiliateEntityGroups': {
		riskLevel: 'read',
		description:
			'List affiliate entity groups. Returns a collection with a key, ID, and link for each affiliate entity group.',
	},
	'companyConfig.listAttachments': {
		riskLevel: 'read',
		description:
			'List attachments. Returns a collection with a key, ID, and link for each attachment.',
	},
	'companyConfig.listAuditHistories': {
		riskLevel: 'read',
		description:
			'List audit histories. Returns a collection with a key, ID, and link for each audit history.',
	},
	'companyConfig.listClassGroups': {
		riskLevel: 'read',
		description:
			'List class groups. Returns a collection with a key, ID, and link for each class group.',
	},
	'companyConfig.listClasses': {
		riskLevel: 'read',
		description:
			'List classes. Returns up to 100 object references from the collection with a key, ID, and link for each object.',
	},
	'companyConfig.listCloudStorages': {
		riskLevel: 'read',
		description:
			'List cloud storage. Returns a collection with a key, ID, and link for each cloud storage.',
	},
	'companyConfig.listCompanyMessages': {
		riskLevel: 'read',
		description:
			'List company messages. Returns a collection with a key, ID, and link for each company message.',
	},
	'companyConfig.listContactVersions': {
		riskLevel: 'read',
		description:
			'List contact versions. Returns a collection with a key, ID, and link for each contact version.',
	},
	'companyConfig.listContacts': {
		riskLevel: 'read',
		description:
			'List contacts. Returns a collection with a key, ID, and link for each contact. Returns up to 100 contacts.',
	},
	'companyConfig.listCoverLetterTemplates': {
		riskLevel: 'read',
		description:
			'List cover letter templates. Returns a collection with a key, ID, and link for each cover letter template.',
	},
	'companyConfig.listDepartmentGroupMembers': {
		riskLevel: 'read',
		description:
			'List department group members. Returns a collection with a key, ID, and link for each department group member.',
	},
	'companyConfig.listDepartmentGroups': {
		riskLevel: 'read',
		description:
			'List department groups. Returns a collection with a key, ID, and link for each department group. Returns up to 100 department groups.',
	},
	'companyConfig.listDepartments': {
		riskLevel: 'read',
		description:
			'List departments. Returns a collection with a key, ID, and link for each department. Returns up to 100 department references.',
	},
	'companyConfig.listDimensions': {
		riskLevel: 'read',
		description:
			'List dimensions. Lists all standard and user-defined dimensions in a company along with integration information about each one.',
	},
	'companyConfig.listDocumentSequenceRollovers': {
		riskLevel: 'read',
		description:
			'List document sequence rollovers. Returns a collection with a key, ID, and link for each document sequence rollover.',
	},
	'companyConfig.listDocumentSequences': {
		riskLevel: 'read',
		description:
			'List document sequences. Returns a collection with a key, ID, and link for each document sequence. Returns up to 100 document sequences.',
	},
	'companyConfig.listEarningTypes': {
		riskLevel: 'read',
		description:
			'List earning types. Returns a collection with a key, ID, and link for each earning type.',
	},
	'companyConfig.listEmailDeliveryRecords': {
		riskLevel: 'read',
		description:
			'List email delivery records. Returns a collection with a key, ID, and link for each email delivery record.',
	},
	'companyConfig.listEmailTemplates': {
		riskLevel: 'read',
		description:
			'List email templates. Returns a collection with a key, ID, and link for each email template.',
	},
	'companyConfig.listEmployeeBankFileSetups': {
		riskLevel: 'read',
		description:
			'List employee bank file setups. Returns a collection with a key, ID, and link for each employee bank file setup.',
	},
	'companyConfig.listEmployeeGroups': {
		riskLevel: 'read',
		description:
			'List employee groups. Returns a collection with a key, ID, and link for each employee group. Returns up to 100 results.',
	},
	'companyConfig.listEmployeeRates': {
		riskLevel: 'read',
		description:
			'List employee rates. Returns a collection with a key, ID, and link for each employee rate.',
	},
	'companyConfig.listEmployeeTypes': {
		riskLevel: 'read',
		description:
			'List employee types. Returns a collection with a key, ID, and link for each employee type.',
	},
	'companyConfig.listEmployees': {
		riskLevel: 'read',
		description:
			'List employees. Returns a collection with a key, ID, and link for each employee.',
	},
	'companyConfig.listEntities': {
		riskLevel: 'read',
		description:
			'List entities. Returns a collection with a key, ID, and link for each entity.',
	},
	'companyConfig.listExchangeRateLines': {
		riskLevel: 'read',
		description:
			'List exchange rate lines. Returns a collection with a key, ID, and link for each exchange rate line.',
	},
	'companyConfig.listExchangeRateTypes': {
		riskLevel: 'read',
		description:
			'List exchange rate types. Returns a collection with a key, ID, and link for each exchange rate type.',
	},
	'companyConfig.listExchangeRates': {
		riskLevel: 'read',
		description:
			'List exchange rates. Returns a collection with a key, ID, and link for each exchange rate.',
	},
	'companyConfig.listExternalAuthorizations': {
		riskLevel: 'read',
		description:
			'List external authorizations. Returns a collection with a key, ID, and link for each external authorization.',
	},
	'companyConfig.listFiles': {
		riskLevel: 'read',
		description:
			'List files. Returns a collection with a key, ID, and link for each file.',
	},
	'companyConfig.listFolders': {
		riskLevel: 'read',
		description:
			'List folders. Returns a collection with a key, ID, and link for each folder.',
	},
	'companyConfig.listHolidaySchedules': {
		riskLevel: 'read',
		description:
			'List holiday schedules. Returns a collection with a key, ID, and link for each holiday schedule.',
	},
	'companyConfig.listHolidays': {
		riskLevel: 'read',
		description:
			'List holidays. Returns a collection with a key, ID, and link for each holiday.',
	},
	'companyConfig.listInterEntityAccountMappings': {
		riskLevel: 'read',
		description:
			'List inter-entity account mappings. Returns a reference with a key, ID, and link for this inter-entity account mapping.',
	},
	'companyConfig.listInterEntityAdvancedMaps': {
		riskLevel: 'read',
		description:
			'List inter-entity advanced maps. Returns a collection with a key, ID, and link for each inter-entity advanced map.',
	},
	'companyConfig.listInterEntityBasicMaps': {
		riskLevel: 'read',
		description:
			'List inter-entity basic maps. Returns a collection with a key, ID, and link for each inter-entity basic map.',
	},
	'companyConfig.listLocationGroupMembers': {
		riskLevel: 'read',
		description:
			'List location group members. Returns a collection with a key, ID, and link for each location group member.',
	},
	'companyConfig.listLocationGroups': {
		riskLevel: 'read',
		description:
			'List location groups. Returns a collection with a key, ID, and link for each location group.',
	},
	'companyConfig.listLocations': {
		riskLevel: 'read',
		description:
			'List locations. Returns a collection with a key, ID, and link for each location. The operation returns up to 100 locations.',
	},
	'companyConfig.listPaymentProviderNotifications': {
		riskLevel: 'read',
		description:
			'List payment provider notifications. Returns a collection with a key, ID, and link for each payment provider notification.',
	},
	'companyConfig.listPermissions': {
		riskLevel: 'read',
		description:
			'List permissions. Returns a collection with a key, ID, and link for each permission.',
	},
	'companyConfig.listRolePermissionAssignments': {
		riskLevel: 'read',
		description:
			'List role permission assignments. Returns a collection with a key, ID, and link for each role permission assignment.',
	},
	'companyConfig.listRoleUserGroupMaps': {
		riskLevel: 'read',
		description:
			'List role user group maps. Returns a collection with a key, ID, and link for each role user group map.',
	},
	'companyConfig.listRoleUserMaps': {
		riskLevel: 'read',
		description:
			'List role user maps. Returns a collection with a key, ID, and link for each role user map.',
	},
	'companyConfig.listRoles': {
		riskLevel: 'read',
		description:
			'List roles. Returns a collection with a key, ID, and link for each role. System-generated roles are denoted by \"::SYS::\" in the ID.',
	},
	'companyConfig.listSandboxes': {
		riskLevel: 'read',
		description:
			'List sandboxes. Returns a collection with a key, ID, and link for each sandbox.',
	},
	'companyConfig.listTxnCurrencies': {
		riskLevel: 'read',
		description:
			'List transaction currencies. Returns a collection with a key, ID, and link for each transaction currency.',
	},
	'companyConfig.listUserGroupMembers': {
		riskLevel: 'read',
		description:
			'List user group members. Returns a collection with a key, ID, and link for each user group member.',
	},
	'companyConfig.listUserGroups': {
		riskLevel: 'read',
		description:
			'List user groups. Returns a collection with a key, ID, and link for each user group.',
	},
	'companyConfig.listUsers': {
		riskLevel: 'read',
		description:
			'List users. Returns a collection with a key, ID, and link for each user.',
	},
	'companyConfig.refreshSandbox': {
		riskLevel: 'destructive',
		description:
			'Refresh a sandbox. As work continues in your production environment, your sandbox can become out of date. Refreshing the sandbox updates it to reflect your production environment changes. Sandboxes can be created and refreshed up to 4 times annually.',
	},
	'companyConfig.setupAdvancedConsolidationPreference': {
		riskLevel: 'destructive',
		description:
			'Create advanced consolidation preferences. Creates advanced consolidation preferences for a company. You only define the consolidation preferences once for a company.',
	},
	'companyConfig.updateAdvancedConsolidationPreference': {
		riskLevel: 'destructive',
		description:
			'Update advanced consolidation preferences. Updates existing advanced consolidation preferences by setting field values. Any field values not provided remain unchanged.',
	},
	'companyConfig.updateAffiliateEntityGroup': {
		riskLevel: 'write',
		description:
			'Update an affiliate entity group. Updates an existing affiliate entity group by setting field values.',
	},
	'companyConfig.updateAttachment': {
		riskLevel: 'write',
		description:
			'Update an attachment. Updates an existing attachment by setting field values. Use this operation to add, update, and delete files in attachments.',
	},
	'companyConfig.updateClass': {
		riskLevel: 'write',
		description:
			'Update a class. Updates an existing class by setting field values.',
	},
	'companyConfig.updateClassGroup': {
		riskLevel: 'write',
		description:
			'Update a class group. Updates an existing class group by setting field values.',
	},
	'companyConfig.updateCloudStorage': {
		riskLevel: 'destructive',
		description:
			'Update a cloud storage. Updates an existing cloud storage by setting field values.',
	},
	'companyConfig.updateCompanyMessage': {
		riskLevel: 'write',
		description:
			'Update a company message. Updates an existing company message by setting field values.',
	},
	'companyConfig.updateCompanyPreference': {
		riskLevel: 'destructive',
		description:
			'Update company preferences. Updates company preferences by setting field values.',
	},
	'companyConfig.updateConsolidationPreference': {
		riskLevel: 'destructive',
		description:
			'Update consolidation preferences. Updates existing consolidation preferences by setting field values.',
	},
	'companyConfig.updateContact': {
		riskLevel: 'write',
		description:
			'Update a contact. Updates an existing contact by setting field values.',
	},
	'companyConfig.updateCoverLetterTemplate': {
		riskLevel: 'write',
		description:
			'Update a cover letter template. Updates an existing cover letter template by setting field values.',
	},
	'companyConfig.updateDepartment': {
		riskLevel: 'write',
		description:
			'Update a department. Updates an existing department by setting field values.',
	},
	'companyConfig.updateDepartmentGroup': {
		riskLevel: 'write',
		description:
			'Update a department group. Updates an existing department group by setting field values. New values for any arrays will replace the existing array.',
	},
	'companyConfig.updateDocumentSequence': {
		riskLevel: 'destructive',
		description:
			'Update a document sequence. Updates an existing document sequence by setting field values.',
	},
	'companyConfig.updateEarningType': {
		riskLevel: 'write',
		description:
			'Update an earning type. Updates an existing earning type by setting field values.',
	},
	'companyConfig.updateEmailTemplate': {
		riskLevel: 'write',
		description:
			'Update an email template. Updates an existing email template by setting field values.',
	},
	'companyConfig.updateEmployee': {
		riskLevel: 'destructive',
		description:
			'Update an employee. Updates an existing employee by setting field values.',
	},
	'companyConfig.updateEmployeeGroup': {
		riskLevel: 'write',
		description:
			'Update an employee group. Updates an existing employee group by setting field values.',
	},
	'companyConfig.updateEmployeeType': {
		riskLevel: 'write',
		description:
			'Update an employee type. Updates an existing employee type by setting field values.',
	},
	'companyConfig.updateEntity': {
		riskLevel: 'write',
		description:
			'Update an entity. Updates an existing entity by setting field values.',
	},
	'companyConfig.updateExchangeRate': {
		riskLevel: 'write',
		description:
			'Update an exchange rate. Updates an existing exchange rate by setting field values.',
	},
	'companyConfig.updateExchangeRateLine': {
		riskLevel: 'write',
		description:
			'Update an exchange rate line. Updates an existing exchange rate line by setting field values.',
	},
	'companyConfig.updateExchangeRateType': {
		riskLevel: 'destructive',
		description:
			'Update an exchange rate type. Updates an existing exchange rate type by setting field values.',
	},
	'companyConfig.updateExternalAuthorization': {
		riskLevel: 'destructive',
		description:
			'Update an external authorization. Updates an existing external authorization by setting field values.',
	},
	'companyConfig.updateFolder': {
		riskLevel: 'write',
		description:
			'Update a folder. Updates an existing folder by setting field values.',
	},
	'companyConfig.updateHolidaySchedule': {
		riskLevel: 'write',
		description:
			'Update a holiday schedule. Updates an existing holiday schedule by setting field values.',
	},
	'companyConfig.updateInterEntityAccountMapping': {
		riskLevel: 'destructive',
		description:
			'Update an inter-entity account mapping. Updates an existing inter-entity account mapping by setting field values.',
	},
	'companyConfig.updateLocation': {
		riskLevel: 'write',
		description:
			'Update a location. Updates an existing location by setting field values. Use this endpoint to update locations with a `locationType` of `location`, which is a standard company geographic or divisional location.',
	},
	'companyConfig.updateLocationGroup': {
		riskLevel: 'write',
		description:
			'Update a location group. Updates an existing location group by setting field values. New values for any arrays will replace the existing array.',
	},
	'companyConfig.updateMultiEntityPreference': {
		riskLevel: 'destructive',
		description:
			'Update a multi-entity preference. Updates an existing multi-entity preference by setting field values.',
	},
	'companyConfig.updateOrderEntryPreference': {
		riskLevel: 'destructive',
		description:
			'Update an Order Entry preference. Updates an existing Order Entry preference by setting field values.',
	},
	'companyConfig.updatePurchasingPreference': {
		riskLevel: 'destructive',
		description:
			'Update a Purchasing preference. Updates an existing Purchasing preference by setting field values.',
	},
	'companyConfig.updateRole': {
		riskLevel: 'destructive',
		description:
			'Update a role. Updates an existing role by setting field values.',
	},
	'companyConfig.updateRolePermissionAssignment': {
		riskLevel: 'destructive',
		description:
			'Update a role permission assignment. Updates an existing role permission assignment by setting field values.',
	},
	'companyConfig.updateSandbox': {
		riskLevel: 'destructive',
		description:
			'Update a sandbox. Updates an existing sandbox by setting field values. Depending on the sandbox state, you may be able to update the sandbox name or description.',
	},
	'companyConfig.updateTxnCurrency': {
		riskLevel: 'write',
		description:
			'Update a transaction currency. Updates an existing transaction currency by setting field values.',
	},
	'companyConfig.updateUser': {
		riskLevel: 'destructive',
		description:
			'Update a user. Updates an existing user by setting field values. External users cannot be updated using this operation.',
	},
	'companyConfig.updateUserGroup': {
		riskLevel: 'destructive',
		description:
			'Update a user group. Updates an existing user group by setting field values. You can update the role-based permissions assigned to the group.',
	},
	'consolidation.consolidateBook': {
		riskLevel: 'destructive',
		description:
			'Consolidate a book for a specified period. Service to consolidate a book for a specified period.',
	},
	'consolidation.consolidateOwnershipStructure': {
		riskLevel: 'destructive',
		description:
			'Consolidate an ownership structure. This operation consolidates the ownership structure based on the provided time period and ownership structure. For more information, read about consolidating an ownership structure in the Sage Intacct Help Center.',
	},
	'consolidation.createAdjustmentJournal': {
		riskLevel: 'write',
		description: 'Create an adjustment journal. Creates an adjustment journal.',
	},
	'consolidation.createBook': {
		riskLevel: 'write',
		description: 'Create a consolidation book. Creates a consolidation book.',
	},
	'consolidation.createEliminationAccount': {
		riskLevel: 'write',
		description:
			'Create an elimination account. Creates an elimination account.',
	},
	'consolidation.createEntity': {
		riskLevel: 'write',
		description:
			'Create a consolidation entity. Creates a consolidation entity.',
	},
	'consolidation.createOverrideAccount': {
		riskLevel: 'write',
		description: 'Create an override account. Creates an override account.',
	},
	'consolidation.createOwnershipStructure': {
		riskLevel: 'destructive',
		description:
			'Create an ownership structure. Creates an ownership structure.',
	},
	'consolidation.createOwnershipStructurePeriod': {
		riskLevel: 'destructive',
		description:
			'Create an ownership structure period. Creates an ownership structure period.',
	},
	'consolidation.deleteAdjustmentJournal': {
		riskLevel: 'destructive',
		description: 'Delete an adjustment journal. Deletes an adjustment journal.',
	},
	'consolidation.deleteBook': {
		riskLevel: 'destructive',
		description: 'Delete a consolidation book. Deletes a consolidation book.',
	},
	'consolidation.deleteEliminationAccount': {
		riskLevel: 'destructive',
		description:
			'Delete an elimination account. Deletes an elimination account.',
	},
	'consolidation.deleteEntity': {
		riskLevel: 'destructive',
		description:
			'Delete a consolidation entity. Deletes a consolidation entity.',
	},
	'consolidation.deleteOverrideAccount': {
		riskLevel: 'destructive',
		description: 'Delete an override account. Deletes an override account.',
	},
	'consolidation.deleteOwnershipEntity': {
		riskLevel: 'destructive',
		description: 'Delete an ownership entity. Deletes an ownership entity.',
	},
	'consolidation.deleteOwnershipStructure': {
		riskLevel: 'destructive',
		description:
			'Delete an ownership structure. Deletes an ownership structure.',
	},
	'consolidation.deleteOwnershipStructurePeriod': {
		riskLevel: 'destructive',
		description:
			'Delete an ownership structure period. Deletes an ownership structure period.',
	},
	'consolidation.deleteOwnershipSubsidiaryEntity': {
		riskLevel: 'destructive',
		description:
			'Delete an ownership subsidiary entity. Deletes an ownership subsidiary entity.',
	},
	'consolidation.getAdjustmentJournal': {
		riskLevel: 'read',
		description:
			'Get an adjustment journal. Returns detailed information for a specified adjustment journal.',
	},
	'consolidation.getBook': {
		riskLevel: 'read',
		description:
			'Get a consolidation book. Returns detailed information for a specified consolidation book.',
	},
	'consolidation.getEliminationAccount': {
		riskLevel: 'read',
		description:
			'Get an elimination account. Returns detailed information for a specified elimination account.',
	},
	'consolidation.getEntity': {
		riskLevel: 'read',
		description:
			'Get a consolidation entity. Returns detailed information for a specified consolidation entity.',
	},
	'consolidation.getOverrideAccount': {
		riskLevel: 'read',
		description:
			'Get an override account. Returns detailed information for a specified override account.',
	},
	'consolidation.getOwnershipEntity': {
		riskLevel: 'read',
		description:
			'Get an ownership entity. Returns detailed information for a specified ownership entity.',
	},
	'consolidation.getOwnershipStructure': {
		riskLevel: 'read',
		description:
			'Get an ownership structure. Returns information for a specified ownership structure.',
	},
	'consolidation.getOwnershipStructurePeriod': {
		riskLevel: 'read',
		description:
			'Get an ownership structure period. Returns detailed information for a specified ownership structure period.',
	},
	'consolidation.getOwnershipSubsidiaryEntity': {
		riskLevel: 'read',
		description:
			'Get an ownership subsidiary entity. Returns detailed information for a specified ownership subsidiary entity.',
	},
	'consolidation.getRunStatus': {
		riskLevel: 'read',
		description:
			'Get a consolidation run-status. Returns detailed information for a specified consolidation run-status.',
	},
	'consolidation.getTimePeriod': {
		riskLevel: 'read',
		description:
			'Get a consolidation time period. Returns detailed information for a specified consolidation time period.',
	},
	'consolidation.listAdjustmentJournals': {
		riskLevel: 'read',
		description:
			'List adjustment journals. Returns a collection with a key, ID, and link for each adjustment journal.',
	},
	'consolidation.listBooks': {
		riskLevel: 'read',
		description:
			'List consolidation books. Returns a collection with a key, ID, and link for each consolidation book.',
	},
	'consolidation.listEliminationAccounts': {
		riskLevel: 'read',
		description:
			'List elimination accounts. Returns a collection with a key, ID, and link for each elimination account.',
	},
	'consolidation.listEntities': {
		riskLevel: 'read',
		description:
			'List consolidation entities. Returns a collection with a key, ID, and link for each consolidation entity.',
	},
	'consolidation.listOverrideAccounts': {
		riskLevel: 'read',
		description:
			'List override accounts. Returns a collection with a key, ID, and link for each override account.',
	},
	'consolidation.listOwnershipEntities': {
		riskLevel: 'read',
		description:
			'List ownership entities. Returns a collection with a key, ID, and link for each ownership entity.',
	},
	'consolidation.listOwnershipStructurePeriods': {
		riskLevel: 'read',
		description:
			'List ownership structure periods. Returns a collection with a key, ID, and link for each ownership structure period.',
	},
	'consolidation.listOwnershipStructures': {
		riskLevel: 'read',
		description:
			'List ownership structures. Returns a collection with a key, ID, and link for each ownership structure.',
	},
	'consolidation.listOwnershipSubsidiaryEntities': {
		riskLevel: 'read',
		description:
			'List ownership subsidiary entity. Returns a collection with a key, ID, and link for each ownership subsidiary entity.',
	},
	'consolidation.listRunStatuses': {
		riskLevel: 'read',
		description:
			'List consolidation run statuses. Returns a collection with a key, ID, and link for each consolidation run status.',
	},
	'consolidation.listTimePeriods': {
		riskLevel: 'read',
		description:
			'List time periods. Returns a collection with a key, ID, and link for each consolidation time period.',
	},
	'consolidation.updateAdjustmentJournal': {
		riskLevel: 'write',
		description:
			'Update an adjustment journal. Updates an existing adjustment journal by setting field values. Any field values not provided remain unchanged.',
	},
	'consolidation.updateBook': {
		riskLevel: 'write',
		description:
			'Update a consolidation book. Updates an existing consolidation book by setting field values. Any field values not provided remain unchanged.',
	},
	'consolidation.updateEliminationAccount': {
		riskLevel: 'write',
		description:
			'Update an elimination account. Updates an existing elimination account by setting field values. Any field values not provided remain unchanged.',
	},
	'consolidation.updateEntity': {
		riskLevel: 'write',
		description:
			'Update a consolidation entity. Updates an existing consolidation entity by setting field values. Any field values not provided remain unchanged.',
	},
	'consolidation.updateOverrideAccount': {
		riskLevel: 'write',
		description:
			'Update an override account. Updates an existing override account by setting field values. Any field values not provided remain unchanged.',
	},
	'consolidation.updateOwnershipStructure': {
		riskLevel: 'destructive',
		description:
			'Update an ownership structure. Updates an existing ownership structure by setting field values. Any field values not provided remain unchanged.',
	},
	'consolidation.updateOwnershipStructurePeriod': {
		riskLevel: 'destructive',
		description:
			'Update an ownership structure period. Updates an existing ownership structure period by setting field values. Any field values not provided remain unchanged.',
	},
	'construction.createAccumulationType': {
		riskLevel: 'write',
		description:
			'Create an accumulation type. Creates a new accumulation type.',
	},
	'construction.createAdvancedRetainageStep': {
		riskLevel: 'destructive',
		description:
			'Create an advanced retainage step. Creates a new advanced retainage step.',
	},
	'construction.createApRetainageRelease': {
		riskLevel: 'write',
		description:
			'Create an AP retainage release. Creates a new AP retainage release with lines.',
	},
	'construction.createArRetainageRelease': {
		riskLevel: 'write',
		description:
			'Create an AR retainage release. Creates a new AR retainage release with lines.',
	},
	'construction.createChangeRequest': {
		riskLevel: 'write',
		description: 'Create a change request. Creates a new change request.',
	},
	'construction.createChangeRequestStatus': {
		riskLevel: 'write',
		description:
			'Create a change request status. Creates a new change request status.',
	},
	'construction.createChangeRequestType': {
		riskLevel: 'write',
		description:
			'Create a change request type. Creates a new change request type.',
	},
	'construction.createComplianceDefinition': {
		riskLevel: 'write',
		description:
			'Create a compliance definition. Creates a new compliance definition.',
	},
	'construction.createComplianceRecord': {
		riskLevel: 'write',
		description: 'Create a compliance record. Creates a new compliance record.',
	},
	'construction.createComplianceType': {
		riskLevel: 'write',
		description: 'Create a compliance type. Creates a new compliance type.',
	},
	'construction.createCostType': {
		riskLevel: 'write',
		description:
			'Create a cost type. Creates a new cost type. When you create a cost type, the following field values from the given standard cost type are used unless you override them: `accumulationType` `glAccount` `parent` `item` Custom field values from the standard cost type can also be used by the cost type. For this to work, the standard cost type and the cost type must have same custom fields with the same IDs, types, and lengths.',
	},
	'construction.createCostTypeObservedPercentCompleted': {
		riskLevel: 'write',
		description:
			'Create a cost type observed percent completed. Creates a new cost type observed percent completed.',
	},
	'construction.createEmployeePosition': {
		riskLevel: 'write',
		description:
			'Create an employee position. Creates a new employee position.',
	},
	'construction.createLaborClass': {
		riskLevel: 'write',
		description: 'Create a labor class. Creates a new labor class.',
	},
	'construction.createLaborShift': {
		riskLevel: 'write',
		description: 'Create a labor shift. Creates a new labor shift.',
	},
	'construction.createLaborUnion': {
		riskLevel: 'write',
		description: 'Create a labor union. Creates a new labor union.',
	},
	'construction.createProjectBillableExpense': {
		riskLevel: 'write',
		description:
			'Create a project billable expense. Creates a new project billable expense.',
	},
	'construction.createProjectChangeOrder': {
		riskLevel: 'write',
		description:
			'Create a project change order. Creates a new project change order. You must specify a unique ID when creating a project change order unless document sequencing is configured, in which case the ID is auto-generated.',
	},
	'construction.createProjectContract': {
		riskLevel: 'write',
		description:
			'Create a project contract. Creates a new project contract. You must specify a unique ID when creating a project contract unless document sequencing is configured, in which case the ID is auto-generated.',
	},
	'construction.createProjectContractLine': {
		riskLevel: 'write',
		description:
			'Create a project contract line. Creates a new project contract line.',
	},
	'construction.createProjectContractLineTaskMap': {
		riskLevel: 'write',
		description:
			'Create a project contract line task map. Creates a new project contract line task map.',
	},
	'construction.createProjectContractType': {
		riskLevel: 'write',
		description:
			'Create a project contract type. Creates a new project contract type.',
	},
	'construction.createProjectEstimate': {
		riskLevel: 'write',
		description:
			'Create a project estimate. Creates a new project estimate. You must specify a unique ID when creating a project estimate unless document sequencing is configured, in which case the ID is auto-generated.',
	},
	'construction.createProjectEstimateType': {
		riskLevel: 'write',
		description:
			'Create a project estimate type. Creates a new project estimate type.',
	},
	'construction.createPropertyLease': {
		riskLevel: 'write',
		description: 'Create a property lease. Creates a new property lease.',
	},
	'construction.createPropertyLeaseBusinessCategory': {
		riskLevel: 'write',
		description:
			'Create a property lease business category. Creates a new property lease business category.',
	},
	'construction.createPropertyLeaseState': {
		riskLevel: 'write',
		description:
			'Create a property lease state. Creates a new property lease state.',
	},
	'construction.createPropertyLeaseTerminationReason': {
		riskLevel: 'write',
		description:
			'Create a property lease termination reason. Creates a new property lease termination reason.',
	},
	'construction.createPropertyLeaseType': {
		riskLevel: 'write',
		description:
			'Create a property lease type. Creates a new property lease type.',
	},
	'construction.createRateTable': {
		riskLevel: 'write',
		description:
			'Create a construction rate table. Creates a new construction rate table.',
	},
	'construction.createStandardCostType': {
		riskLevel: 'write',
		description:
			'Create a standard cost type. Creates a new standard cost type.',
	},
	'construction.createStandardTask': {
		riskLevel: 'write',
		description: 'Create a standard task. Creates a new standard task.',
	},
	'construction.createWorkOrder': {
		riskLevel: 'write',
		description: 'Create a work order. Creates a new work order.',
	},
	'construction.createWorkOrderCallType': {
		riskLevel: 'write',
		description:
			'Create a work order call type. Creates a new work order call type.',
	},
	'construction.createWorkOrderProblemCode': {
		riskLevel: 'write',
		description:
			'Create a work order problem code. Creates a new work order problem code.',
	},
	'construction.createWorkOrderState': {
		riskLevel: 'write',
		description: 'Create a work order state. Creates a new work order state.',
	},
	'construction.createWorkOrderType': {
		riskLevel: 'write',
		description: 'Create a work order type. Creates a new work order type.',
	},
	'construction.deleteAccumulationType': {
		riskLevel: 'destructive',
		description: 'Delete an accumulation type. Deletes an accumulation type.',
	},
	'construction.deleteAdvancedRetainageStep': {
		riskLevel: 'destructive',
		description:
			'Delete an advanced retainage step. Deletes an advanced retainage step.',
	},
	'construction.deleteApRetainageRelease': {
		riskLevel: 'destructive',
		description:
			'Delete an AP retainage release. Deletes an AP retainage release.',
	},
	'construction.deleteArRetainageRelease': {
		riskLevel: 'destructive',
		description:
			'Delete an AR retainage release. Deletes an AR retainage release.',
	},
	'construction.deleteChangeRequest': {
		riskLevel: 'destructive',
		description: 'Delete a change request. Deletes a change request.',
	},
	'construction.deleteChangeRequestStatus': {
		riskLevel: 'destructive',
		description:
			'Delete a change request status. Deletes a change request status.',
	},
	'construction.deleteChangeRequestType': {
		riskLevel: 'destructive',
		description: 'Delete a change request type. Deletes a change request type.',
	},
	'construction.deleteComplianceDefinition': {
		riskLevel: 'destructive',
		description:
			'Delete a compliance definition. Deletes a compliance definition. You can delete a compliance definition only when it is not associated with a compliance type.',
	},
	'construction.deleteComplianceRecord': {
		riskLevel: 'destructive',
		description: 'Delete a compliance record. Deletes a compliance record.',
	},
	'construction.deleteComplianceType': {
		riskLevel: 'destructive',
		description:
			'Delete a compliance type. Deletes a compliance type. You can delete a compliance type only when it is not associated with a compliance record.',
	},
	'construction.deleteCostType': {
		riskLevel: 'destructive',
		description: 'Delete a cost type. Deletes a cost type.',
	},
	'construction.deleteCostTypeObservedPercentCompleted': {
		riskLevel: 'destructive',
		description:
			'Delete a cost type observed percent completed. Deletes a cost type observed percent completed.',
	},
	'construction.deleteEmployeePosition': {
		riskLevel: 'destructive',
		description: 'Delete an employee position. Deletes an employee position.',
	},
	'construction.deleteLaborClass': {
		riskLevel: 'destructive',
		description: 'Delete a labor class. Deletes a labor class.',
	},
	'construction.deleteLaborShift': {
		riskLevel: 'destructive',
		description: 'Delete a labor shift. Deletes a labor shift.',
	},
	'construction.deleteLaborUnion': {
		riskLevel: 'destructive',
		description: 'Delete a labor union. Deletes a labor union.',
	},
	'construction.deleteProjectBillableExpense': {
		riskLevel: 'destructive',
		description:
			'Delete a project billable expense. Deletes a project billable expense.',
	},
	'construction.deleteProjectChangeOrder': {
		riskLevel: 'destructive',
		description:
			'Delete a project change order. Deletes a project change order.',
	},
	'construction.deleteProjectContract': {
		riskLevel: 'destructive',
		description: 'Delete a project contract. Deletes a project contract.',
	},
	'construction.deleteProjectContractLine': {
		riskLevel: 'destructive',
		description:
			'Delete a project contract line. Deletes a project contract line.',
	},
	'construction.deleteProjectContractLineEntry': {
		riskLevel: 'destructive',
		description:
			'Delete a project contract line entry. Deletes a project contract line entry.',
	},
	'construction.deleteProjectContractLineTaskMap': {
		riskLevel: 'destructive',
		description:
			'Delete a project contract line task map. Deletes a project contract line task map.',
	},
	'construction.deleteProjectContractType': {
		riskLevel: 'destructive',
		description:
			'Delete a project contract type. Deletes a project contract type.',
	},
	'construction.deleteProjectEstimate': {
		riskLevel: 'destructive',
		description:
			'Delete a project estimate. Deletes a project estimate. A primary project estimate cannot be deleted.',
	},
	'construction.deleteProjectEstimateType': {
		riskLevel: 'destructive',
		description:
			'Delete a project estimate type. Deletes a project estimate type.',
	},
	'construction.deletePropertyLease': {
		riskLevel: 'destructive',
		description: 'Delete a property lease. Deletes a property lease.',
	},
	'construction.deletePropertyLeaseBusinessCategory': {
		riskLevel: 'destructive',
		description:
			'Delete a property lease business category. Deletes a property lease business category.',
	},
	'construction.deletePropertyLeaseState': {
		riskLevel: 'destructive',
		description:
			'Delete a property lease state. Deletes a property lease state.',
	},
	'construction.deletePropertyLeaseTerminationReason': {
		riskLevel: 'destructive',
		description:
			'Delete a property lease termination reason. Deletes a property lease termination reason.',
	},
	'construction.deletePropertyLeaseType': {
		riskLevel: 'destructive',
		description: 'Delete a property lease type. Deletes a property lease type.',
	},
	'construction.deleteRateTable': {
		riskLevel: 'destructive',
		description:
			'Delete a construction rate table. Deletes a construction rate table.',
	},
	'construction.deleteStandardCostType': {
		riskLevel: 'destructive',
		description:
			'Delete a standard cost type. Deletes a standard cost type. You cannot delete a standard cost type if it has been used to create a cost type in a project.',
	},
	'construction.deleteStandardTask': {
		riskLevel: 'destructive',
		description: 'Delete a standard task. Deletes a standard task.',
	},
	'construction.deleteWorkOrder': {
		riskLevel: 'destructive',
		description: 'Delete a work order. Deletes a work order.',
	},
	'construction.deleteWorkOrderCallType': {
		riskLevel: 'destructive',
		description:
			'Delete a work order call type. Deletes a work order call type.',
	},
	'construction.deleteWorkOrderProblemCode': {
		riskLevel: 'destructive',
		description:
			'Delete a work order problem code. Deletes a work order problem code.',
	},
	'construction.deleteWorkOrderState': {
		riskLevel: 'destructive',
		description: 'Delete a work order state. Deletes a work order state.',
	},
	'construction.deleteWorkOrderType': {
		riskLevel: 'destructive',
		description: 'Delete a work order type. Deletes a work order type.',
	},
	'construction.getAccumulationType': {
		riskLevel: 'read',
		description:
			'Get an accumulation type. Returns detailed information for a specified accumulation type.',
	},
	'construction.getAdvancedRetainageStep': {
		riskLevel: 'read',
		description:
			'Get an advanced retainage step. Returns detailed information for a specified advanced retainage step.',
	},
	'construction.getApReleasableRetainage': {
		riskLevel: 'read',
		description:
			'Get an AP releasable retainage. Returns detailed information for a specified AP releasable retainage.',
	},
	'construction.getApRetainageRelease': {
		riskLevel: 'read',
		description:
			'Get an AP retainage release. Returns detailed information for a specified AP retainage release.',
	},
	'construction.getApRetainageReleaseLine': {
		riskLevel: 'read',
		description:
			'Get an AP retainage release line. Returns detailed information for a specified AP retainage release line.',
	},
	'construction.getArReleasableRetainage': {
		riskLevel: 'read',
		description:
			'Get an AR releasable retainage. Returns detailed information for a specified AR releasable retainage.',
	},
	'construction.getArRetainageRelease': {
		riskLevel: 'read',
		description:
			'Get an AR retainage release. Returns detailed information for a specified AR retainage release.',
	},
	'construction.getArRetainageReleaseLine': {
		riskLevel: 'read',
		description:
			'Get an AR retainage release line. Returns detailed information for a specified AR retainage release line.',
	},
	'construction.getChangeRequest': {
		riskLevel: 'read',
		description:
			'Get a change request. Returns detailed information for a particular change request.',
	},
	'construction.getChangeRequestLine': {
		riskLevel: 'read',
		description:
			'Get a change request line. Returns detailed information for a specified change request line.',
	},
	'construction.getChangeRequestStatus': {
		riskLevel: 'read',
		description:
			'Get a change request status. Returns detailed information for a specified change request status.',
	},
	'construction.getChangeRequestType': {
		riskLevel: 'read',
		description:
			'Get a change request type. Returns detailed information for a specified change request type.',
	},
	'construction.getComplianceDefinition': {
		riskLevel: 'read',
		description:
			'Get a compliance definition. Returns detailed information for a specified compliance definition.',
	},
	'construction.getComplianceDefinitionAssociation': {
		riskLevel: 'read',
		description:
			'Get a compliance definition association. Returns detailed information for a specified compliance definition association.',
	},
	'construction.getComplianceRecord': {
		riskLevel: 'read',
		description:
			'Get a compliance record. Returns detailed information for a specified compliance record.',
	},
	'construction.getComplianceType': {
		riskLevel: 'read',
		description:
			'Get a compliance type. Returns detailed information for a specified compliance type.',
	},
	'construction.getCostType': {
		riskLevel: 'read',
		description:
			'Get a cost type. Returns detailed information for a specified cost type.',
	},
	'construction.getCostTypeObservedPercentCompleted': {
		riskLevel: 'read',
		description:
			'Get a cost type observed percent completed. Returns detailed information for a specified cost type observed percent completed.',
	},
	'construction.getEmployeePosition': {
		riskLevel: 'read',
		description:
			'Get an employee position. Returns detailed information for a specified employee position.',
	},
	'construction.getLaborClass': {
		riskLevel: 'read',
		description:
			'Get a labor class. Returns detailed information for a specified labor class.',
	},
	'construction.getLaborShift': {
		riskLevel: 'read',
		description:
			'Get a labor shift. Returns detailed information for a specified labor shift.',
	},
	'construction.getLaborUnion': {
		riskLevel: 'read',
		description:
			'Get a labor union. Returns detailed information for a specified labor union.',
	},
	'construction.getPrimaryDocumentAccountsPayableBill': {
		riskLevel: 'read',
		description:
			'Get a primary document AP bill. Returns detailed information for a specified primary document AP bill.',
	},
	'construction.getPrimaryDocumentAccountsPayablePayment': {
		riskLevel: 'read',
		description:
			'Get a primary document AP payment. Returns detailed information for a specified primary document AP payment.',
	},
	'construction.getPrimaryDocumentDetail': {
		riskLevel: 'read',
		description:
			'Get a primary document detail. Returns detailed information for a specified primary document detail.',
	},
	'construction.getPrimaryDocumentRetainageRelease': {
		riskLevel: 'read',
		description:
			'Get a primary document retainage release. Returns detailed information for a specified primary document retainage release.',
	},
	'construction.getPrimaryDocumentSummary': {
		riskLevel: 'read',
		description:
			'Get a primary document summary. Returns detailed information for a specified primary document summary.',
	},
	'construction.getProjectBillableExpense': {
		riskLevel: 'read',
		description:
			'Get a project billable expense. Returns detailed information for a specified project billable expense.',
	},
	'construction.getProjectChangeOrder': {
		riskLevel: 'read',
		description:
			'Get a project change order. Returns detailed information for a specified project change order.',
	},
	'construction.getProjectContract': {
		riskLevel: 'read',
		description:
			'Get a project contract. Returns detailed information for a specified project contract.',
	},
	'construction.getProjectContractBillingInvoiceDetail': {
		riskLevel: 'read',
		description:
			'Get a project contract billing invoice detail. Returns detailed information for a specified project contract billing invoice detail.',
	},
	'construction.getProjectContractBillingInvoiceSummary': {
		riskLevel: 'read',
		description:
			'Get a Project contract billing invoice Summary. Returns detailed information for a specified project contract billing invoice summary.',
	},
	'construction.getProjectContractLine': {
		riskLevel: 'read',
		description:
			'Get a project contract line. Returns detailed information for a specified project contract line.',
	},
	'construction.getProjectContractLineEntry': {
		riskLevel: 'read',
		description:
			'Get a project contract line entry. Returns detailed information for a specified project contract line entry.',
	},
	'construction.getProjectContractLineTaskMap': {
		riskLevel: 'read',
		description:
			'Get a project contract line task map. Returns detailed information for a specified project contract line task map.',
	},
	'construction.getProjectContractType': {
		riskLevel: 'read',
		description:
			'Get a project contract type. Returns detailed information for a specified project contract type.',
	},
	'construction.getProjectEstimate': {
		riskLevel: 'read',
		description:
			'Get a project estimate. Returns detailed information for a specified project estimate.',
	},
	'construction.getProjectEstimateLine': {
		riskLevel: 'read',
		description:
			'Get a project estimate line. Returns detailed information for a specified project estimate line.',
	},
	'construction.getProjectEstimateType': {
		riskLevel: 'read',
		description:
			'Get a project estimate type. Returns detailed information for a specified project estimate type.',
	},
	'construction.getProjectExpense': {
		riskLevel: 'read',
		description:
			'Get a project expense. Returns detailed information for a specified project expense.',
	},
	'construction.getPropertyLease': {
		riskLevel: 'read',
		description:
			'Get a property lease. Returns detailed information for a specified property lease.',
	},
	'construction.getPropertyLeaseBusinessCategory': {
		riskLevel: 'read',
		description:
			'Get a property lease business category. Returns detailed information for a specified property lease business category.',
	},
	'construction.getPropertyLeaseState': {
		riskLevel: 'read',
		description:
			'Get a property lease state. Returns detailed information for a specified property lease state.',
	},
	'construction.getPropertyLeaseTenant': {
		riskLevel: 'read',
		description:
			'Get a property lease tenant. Returns detailed information for a specified property lease tenant.',
	},
	'construction.getPropertyLeaseTerminationReason': {
		riskLevel: 'read',
		description:
			'Get a property lease termination reason. Returns detailed information for a specified property lease termination reason.',
	},
	'construction.getPropertyLeaseType': {
		riskLevel: 'read',
		description:
			'Get a property lease type. Returns detailed information for a specified property lease type.',
	},
	'construction.getPropertyLeaseUnit': {
		riskLevel: 'read',
		description:
			'Get a property lease unit. Returns detailed information for a specified property lease unit.',
	},
	'construction.getRateTable': {
		riskLevel: 'read',
		description:
			'Get a construction rate table. Returns detailed information for a specified construction rate table.',
	},
	'construction.getRateTableAccountsPayableLine': {
		riskLevel: 'read',
		description:
			'Get a rate table accounts payable line. Returns detailed information for a specified rate table accounts payable line.',
	},
	'construction.getRateTableCreditCardLine': {
		riskLevel: 'read',
		description:
			'Get a rate table credit card line. Returns detailed information for a specified rate table credit card line.',
	},
	'construction.getRateTableEmployeeExpenseLine': {
		riskLevel: 'read',
		description:
			'Get a rate table employee expense line. Returns detailed information for a specified rate table employee expense line.',
	},
	'construction.getRateTableJournalLine': {
		riskLevel: 'read',
		description:
			'Get a rate table journal line. Returns detailed information for a specified rate table journal line.',
	},
	'construction.getRateTablePurchasingLine': {
		riskLevel: 'read',
		description:
			'Get a rate table purchasing line. Returns detailed information for a specified rate table purchasing line.',
	},
	'construction.getRateTableTimesheetLine': {
		riskLevel: 'read',
		description:
			'Get a rate table timesheet line. Returns detailed information for a specified rate table timesheet line.',
	},
	'construction.getStandardCostType': {
		riskLevel: 'read',
		description:
			'Get a standard cost type. Returns detailed information for a specified standard cost type.',
	},
	'construction.getStandardTask': {
		riskLevel: 'read',
		description:
			'Get a standard task. Returns detailed information for a specified standard task.',
	},
	'construction.getWorkOrder': {
		riskLevel: 'read',
		description:
			'Get a work order. Returns detailed information for a specified work order.',
	},
	'construction.getWorkOrderCallType': {
		riskLevel: 'read',
		description:
			'Get a work order call type. Returns detailed information for a specified work order call type.',
	},
	'construction.getWorkOrderProblemCode': {
		riskLevel: 'read',
		description:
			'Get a work order problem code. Returns detailed information for a specified work order problem code.',
	},
	'construction.getWorkOrderState': {
		riskLevel: 'read',
		description:
			'Get a work order state. Returns detailed information for a specified work order state.',
	},
	'construction.getWorkOrderType': {
		riskLevel: 'read',
		description:
			'Get a work order type. Returns detailed information for a specified work order type.',
	},
	'construction.listAccumulationTypes': {
		riskLevel: 'read',
		description:
			'List accumulation types. Returns up to 100 object references from the collection with a key, ID, and link for each accumulation type.',
	},
	'construction.listAdvancedRetainageSteps': {
		riskLevel: 'read',
		description:
			'List advanced retainage steps. Returns up to 100 advanced retainage steps from the collection with a key, ID, and link for each step. This operation is mostly for use in testing; use the query service to find steps that meet specific criteria and to specify the properties that you want in the response.',
	},
	'construction.listApReleasableRetainages': {
		riskLevel: 'read',
		description:
			'List AP releasable retainage. Returns up to 100 object references from the collection with a key, ID, and link for each AP releasable retainage object.',
	},
	'construction.listApRetainageReleaseLines': {
		riskLevel: 'read',
		description:
			'List AP retainage release lines. Returns up to 100 object references from the collection with a key, ID, and link for each AP retainage release line object.',
	},
	'construction.listApRetainageReleases': {
		riskLevel: 'read',
		description:
			'List AP retainage releases. Returns up to 100 object references from the collection with a key, ID, and link for each AP retainage release object.',
	},
	'construction.listArReleasableRetainages': {
		riskLevel: 'read',
		description:
			'List AR releasable retainage. Returns up to 100 object references from the collection with a key, ID, and link for each AR releasable retainage object.',
	},
	'construction.listArRetainageReleaseLines': {
		riskLevel: 'read',
		description:
			'List AR retainage release lines. Returns up to 100 object references from the collection with a key, ID, and link for each AR retainage release line.',
	},
	'construction.listArRetainageReleases': {
		riskLevel: 'read',
		description:
			'List AR retainage releases. Returns up to 100 object references from the collection with a key, ID, and link for each AR retainage release object.',
	},
	'construction.listChangeRequestLines': {
		riskLevel: 'read',
		description:
			'List change request lines. Returns up to 100 object references from the collection with a key, ID, and link for each change request line.',
	},
	'construction.listChangeRequestStatuses': {
		riskLevel: 'read',
		description:
			'List change request statuses. Returns up to 100 object references from the collection with a key, ID, and link for each change request status.',
	},
	'construction.listChangeRequestTypes': {
		riskLevel: 'read',
		description:
			'List change request types. Returns up to 100 object references from the collection with a key, ID, and link for each change request type.',
	},
	'construction.listChangeRequests': {
		riskLevel: 'read',
		description:
			'List change requests. Returns up to 100 object references from the collection with a key, ID, and link for each change request.',
	},
	'construction.listComplianceDefinitionAssociations': {
		riskLevel: 'read',
		description:
			'List compliance definition associations. Returns a collection with a key, ID, and link for each compliance definition association.',
	},
	'construction.listComplianceDefinitions': {
		riskLevel: 'read',
		description:
			'List compliance definitions. Returns a collection with a key, ID, and link for each compliance definition.',
	},
	'construction.listComplianceRecords': {
		riskLevel: 'read',
		description:
			'List compliance records. Returns a collection with a key, ID, and link for each compliance record.',
	},
	'construction.listComplianceTypes': {
		riskLevel: 'read',
		description:
			'List compliance types. Returns a collection with a key, ID, and link for each compliance type.',
	},
	'construction.listCostTypeObservedPercentCompleteds': {
		riskLevel: 'read',
		description:
			'List observed percent completed. Returns up to 100 object references from the collection with a key, ID, and link for each cost type observed percent completed.',
	},
	'construction.listCostTypes': {
		riskLevel: 'read',
		description:
			'List cost types. Returns up to 100 object references from the collection with a key, ID, and link for each cost type.',
	},
	'construction.listEmployeePositions': {
		riskLevel: 'read',
		description:
			'List employee positions. Returns up to 100 object references from the collection with a key, ID, and link for each employee position. This operation is mostly for use in testing; use the query service to find employee positions that meet certain criteria and to specify properties that are returned.',
	},
	'construction.listLaborClasses': {
		riskLevel: 'read',
		description:
			'List labor classes. Returns up to 100 object references from the collection with a key, ID, and link for each labor class. This operation is mostly for use in testing; use the query service to find labor classes that meet certain criteria and to specify properties that are returned.',
	},
	'construction.listLaborShifts': {
		riskLevel: 'read',
		description:
			'List labor shifts. Returns up to 100 object references from the collection with a key, ID, and link for each labor shift. This operation is mostly for use in testing; use the query service to find labor shifts that meet certain criteria and to specify properties that are returned.',
	},
	'construction.listLaborUnions': {
		riskLevel: 'read',
		description:
			'List labor unions. Returns up to 100 object references from the collection with a key, ID, and link for each labor union. This operation is mostly for use in testing; use the query service to find labor unions that meet certain criteria and to specify properties that are returned.',
	},
	'construction.listPrimaryDocumentAccountsPayableBills': {
		riskLevel: 'read',
		description:
			'List primary document AP bills. Returns a collection with a key, ID, and link for each primary document AP bill.',
	},
	'construction.listPrimaryDocumentAccountsPayablePayments': {
		riskLevel: 'read',
		description:
			'List primary document AP payments. Returns a collection with a key, ID, and link for each primary document AP payment.',
	},
	'construction.listPrimaryDocumentDetails': {
		riskLevel: 'read',
		description:
			'List primary document details. Returns a collection with a key, ID, and link for each primary document detail.',
	},
	'construction.listPrimaryDocumentRetainageReleases': {
		riskLevel: 'read',
		description:
			'List primary document retainage releases. Returns a collection with a key, ID, and link for each primary document retainage release.',
	},
	'construction.listPrimaryDocumentSummaries': {
		riskLevel: 'read',
		description:
			'List primary document summaries. Returns a collection with a key, ID, and link for each primary document summary.',
	},
	'construction.listProjectBillableExpenses': {
		riskLevel: 'read',
		description:
			'List project billable expenses. Returns a collection with a key, ID, and link for each project billable expense.',
	},
	'construction.listProjectChangeOrders': {
		riskLevel: 'read',
		description:
			'List project change orders. Returns up to 100 object references from the collection with a key, ID, and link for each object.',
	},
	'construction.listProjectContractBillingInvoiceDetails': {
		riskLevel: 'read',
		description:
			'List project contract billing invoice details. Returns up to 100 object references from the collection with a key, ID, and link for each project contract billing invoice detail. This operation is mostly for use in testing; use the query service to find objects that meet certain criteria and to specify the properties that are returned.',
	},
	'construction.listProjectContractBillingInvoiceSummaries': {
		riskLevel: 'read',
		description:
			'List Project contract billing invoice summaries. Returns up to 100 object references from the collection with a key, ID, and link for each project contract billing invoice summary. This operation is mostly for use in testing; use the query service to find objects that meet certain criteria and to specify the properties that are returned.',
	},
	'construction.listProjectContractLineEntries': {
		riskLevel: 'read',
		description:
			'List project contract line entries. Returns up to 100 object references from the collection with a key, ID, and link for each object.',
	},
	'construction.listProjectContractLineTaskMaps': {
		riskLevel: 'read',
		description:
			'List project contract line task maps. Returns a collection with a key, ID, and link for each project contract line task map.',
	},
	'construction.listProjectContractLines': {
		riskLevel: 'read',
		description:
			'List project contract lines. Returns up to 100 object references from the collection with a key, ID, and link for each object.',
	},
	'construction.listProjectContractTypes': {
		riskLevel: 'read',
		description:
			'List project contract types. Returns up to 100 object references from the collection with a key, ID, and link for each object.',
	},
	'construction.listProjectContracts': {
		riskLevel: 'read',
		description:
			'List project contracts. Returns up to 100 object references from the collection with a key, ID, and link for each object.',
	},
	'construction.listProjectEstimateLines': {
		riskLevel: 'read',
		description:
			'List project estimate lines. Returns up to 100 object references from the collection with a key, ID, and link for each object.',
	},
	'construction.listProjectEstimateTypes': {
		riskLevel: 'read',
		description:
			'List project estimate types. Returns up to 100 object references from the collection with a key, ID, and link for each project estimate type.',
	},
	'construction.listProjectEstimates': {
		riskLevel: 'read',
		description:
			'List project estimates. Returns up to 100 object references from the collection with a key, ID, and link for each object.',
	},
	'construction.listProjectExpenses': {
		riskLevel: 'read',
		description:
			'List project expenses. Returns a collection with a key, ID, and link for each project expense.',
	},
	'construction.listPropertyLeaseBusinessCategories': {
		riskLevel: 'read',
		description:
			'List property lease business categories. Returns a collection with a key, ID, and link for each property lease business category.',
	},
	'construction.listPropertyLeaseStates': {
		riskLevel: 'read',
		description:
			'List property lease states. Returns a collection with a key, ID, and link for each property lease state.',
	},
	'construction.listPropertyLeaseTenants': {
		riskLevel: 'read',
		description:
			'List property lease tenants. Returns a collection with a key, ID, and link for each property lease tenant.',
	},
	'construction.listPropertyLeaseTerminationReasons': {
		riskLevel: 'read',
		description:
			'List property lease termination reasons. Returns a collection with a key, ID, and link for each property lease termination reason.',
	},
	'construction.listPropertyLeaseTypes': {
		riskLevel: 'read',
		description:
			'List property lease types. Returns a collection with a key, ID, and link for each property lease type.',
	},
	'construction.listPropertyLeaseUnits': {
		riskLevel: 'read',
		description:
			'List property lease units. Returns a collection with a key, ID, and link for each property lease unit.',
	},
	'construction.listPropertyLeases': {
		riskLevel: 'read',
		description:
			'List property leases. Returns a collection with a key, ID, and link for each property lease.',
	},
	'construction.listRateTableAccountsPayableLines': {
		riskLevel: 'read',
		description:
			'List rate table accounts payable lines. Returns up to 100 object references from the collection with a key, ID, and link for each accounts payable line.',
	},
	'construction.listRateTableCreditCardLines': {
		riskLevel: 'read',
		description:
			'List rate table credit card lines. Returns up to 100 object references from the collection with a key, ID, and link for each credit card line.',
	},
	'construction.listRateTableEmployeeExpenseLines': {
		riskLevel: 'read',
		description:
			'List rate table employee expense lines. Returns up to 100 object references from the collection with a key, ID, and link for each employee expense line.',
	},
	'construction.listRateTableJournalLines': {
		riskLevel: 'read',
		description:
			'List rate table journal lines. Returns up to 100 object references from the collection with a key, ID, and link for each journal line.',
	},
	'construction.listRateTablePurchasingLines': {
		riskLevel: 'read',
		description:
			'List rate table purchasing lines. Returns up to 100 object references from the collection with a key, ID, and link for each purchasing line.',
	},
	'construction.listRateTableTimesheetLines': {
		riskLevel: 'read',
		description:
			'List rate table timesheet lines. Returns up to 100 object references from the collection with a key, ID, and link for each timesheet line.',
	},
	'construction.listRateTables': {
		riskLevel: 'read',
		description:
			'List construction rate tables. Returns up to 100 object references from the collection with a key, ID, and link for each construction rate table.',
	},
	'construction.listStandardCostTypes': {
		riskLevel: 'read',
		description:
			'List standard cost types. Returns up to 100 object references from the collection with a key, ID, and link for each standard cost type.',
	},
	'construction.listStandardTasks': {
		riskLevel: 'read',
		description:
			'List standard tasks. Returns up to 100 object references from the collection with a key, ID, and link for each standard task.',
	},
	'construction.listWorkOrderCallTypes': {
		riskLevel: 'read',
		description:
			'List work order call types. Returns a collection with a key, ID, and link for each work order call type.',
	},
	'construction.listWorkOrderProblemCodes': {
		riskLevel: 'read',
		description:
			'List work order problem codes. Returns a collection with a key, ID, and link for each work order problem code.',
	},
	'construction.listWorkOrderStates': {
		riskLevel: 'read',
		description:
			'List work order states. Returns a collection with a key, ID, and link for each work order state.',
	},
	'construction.listWorkOrderTypes': {
		riskLevel: 'read',
		description:
			'List work order types. Returns a collection with a key, ID, and link for each work order type.',
	},
	'construction.listWorkOrders': {
		riskLevel: 'read',
		description:
			'List work orders. Returns a collection with a key, ID, and link for each work order.',
	},
	'construction.updateAccumulationType': {
		riskLevel: 'write',
		description:
			'Update an accumulation type. Updates an existing accumulation type by setting field values.',
	},
	'construction.updateAdvancedRetainageStep': {
		riskLevel: 'destructive',
		description:
			'Update an advanced retainage step. Updates an existing advanced retainage step by setting field values.',
	},
	'construction.updateApRetainageRelease': {
		riskLevel: 'write',
		description:
			'Update an AP retainage release. Updates an existing AP retainage release by setting field values.',
	},
	'construction.updateArRetainageRelease': {
		riskLevel: 'write',
		description:
			'Update an AR retainage release. Updates an existing AR retainage release by setting field values.',
	},
	'construction.updateChangeRequest': {
		riskLevel: 'write',
		description:
			'Update a change request. Updates an existing change request by setting field values.',
	},
	'construction.updateChangeRequestStatus': {
		riskLevel: 'write',
		description:
			'Update a change request status. Updates an existing change request status by setting field values.',
	},
	'construction.updateChangeRequestType': {
		riskLevel: 'write',
		description:
			'Update a change request type. Updates an existing change request type by setting field values.',
	},
	'construction.updateComplianceDefinition': {
		riskLevel: 'write',
		description:
			'Update a compliance definition. Updates an existing compliance definition by setting field values.',
	},
	'construction.updateComplianceRecord': {
		riskLevel: 'write',
		description:
			'Update a compliance record. Updates an existing compliance record by setting field values.',
	},
	'construction.updateComplianceType': {
		riskLevel: 'write',
		description:
			'Update a compliance type. Updates an existing compliance type by setting field values.',
	},
	'construction.updateCostType': {
		riskLevel: 'write',
		description:
			'Update a cost type. Updates an existing cost type by setting field values.',
	},
	'construction.updateCostTypeObservedPercentCompleted': {
		riskLevel: 'write',
		description:
			'Update a cost type observed percent completed. Updates an existing cost type observed percent completed by setting field values.',
	},
	'construction.updateEmployeePosition': {
		riskLevel: 'write',
		description:
			'Update an employee position. Updates an existing employee position by setting field values.',
	},
	'construction.updateLaborClass': {
		riskLevel: 'write',
		description:
			'Update a labor class. Updates an existing labor class by setting field values.',
	},
	'construction.updateLaborShift': {
		riskLevel: 'write',
		description:
			'Update a labor shift. Updates an existing labor shift by setting field values.',
	},
	'construction.updateLaborUnion': {
		riskLevel: 'write',
		description:
			'Update a labor union. Updates an existing labor union by setting field values.',
	},
	'construction.updateProjectBillableExpense': {
		riskLevel: 'write',
		description:
			'Update a project billable expense. Updates an existing project billable expense by setting field values.',
	},
	'construction.updateProjectChangeOrder': {
		riskLevel: 'write',
		description:
			'Update a project change order. Updates an existing project change order by setting field values.',
	},
	'construction.updateProjectContract': {
		riskLevel: 'write',
		description:
			'Update a project contract. Updates an existing project contract by setting field values.',
	},
	'construction.updateProjectContractLine': {
		riskLevel: 'write',
		description:
			'Update a project contract line. Updates an existing project contract line by setting field values.',
	},
	'construction.updateProjectContractType': {
		riskLevel: 'write',
		description:
			'Update a project contract type. Updates an existing project contract type by setting field values.',
	},
	'construction.updateProjectEstimate': {
		riskLevel: 'write',
		description:
			'Update a project estimate. Updates an existing project estimate by setting field values. If the `budget` reference is change when `isPosted` is `true`, the estimate is unposted from the first budget and posted to the new budget.',
	},
	'construction.updateProjectEstimateType': {
		riskLevel: 'write',
		description:
			'Update a project estimate type. Updates an existing project estimate type by setting field values.',
	},
	'construction.updatePropertyLease': {
		riskLevel: 'write',
		description:
			'Update a property lease. Updates an existing property lease by setting field values.',
	},
	'construction.updatePropertyLeaseBusinessCategory': {
		riskLevel: 'write',
		description:
			'Update a property lease business category. Updates an existing property lease business category by setting field values.',
	},
	'construction.updatePropertyLeaseState': {
		riskLevel: 'write',
		description:
			'Update a property lease state. Updates an existing property lease state by setting field values.',
	},
	'construction.updatePropertyLeaseTerminationReason': {
		riskLevel: 'write',
		description:
			'Update a property lease termination reason. Updates an existing property lease termination reason by setting field values.',
	},
	'construction.updatePropertyLeaseType': {
		riskLevel: 'write',
		description:
			'Update a property lease type. Updates an existing property lease type by setting field values.',
	},
	'construction.updateRateTable': {
		riskLevel: 'write',
		description:
			'Update a construction rate table. Updates an existing construction rate table by setting field values. Any field values not provided remain unchanged.',
	},
	'construction.updateStandardCostType': {
		riskLevel: 'write',
		description:
			'Update a standard cost type. Updates an existing standard cost type by setting field values.',
	},
	'construction.updateStandardTask': {
		riskLevel: 'write',
		description:
			'Update a standard task. Updates an existing standard task by setting field values.',
	},
	'construction.updateWorkOrder': {
		riskLevel: 'write',
		description:
			'Update a work order. Updates an existing work order by setting field values.',
	},
	'construction.updateWorkOrderCallType': {
		riskLevel: 'write',
		description:
			'Update a work order call type. Updates an existing work order call type by setting field values.',
	},
	'construction.updateWorkOrderProblemCode': {
		riskLevel: 'write',
		description:
			'Update a work order problem code. Updates an existing work order problem code by setting field values.',
	},
	'construction.updateWorkOrderState': {
		riskLevel: 'write',
		description:
			'Update a work order state. Updates an existing work order state by setting field values.',
	},
	'construction.updateWorkOrderType': {
		riskLevel: 'write',
		description:
			'Update a work order type. Updates an existing work order type by setting field values.',
	},
	'constructionForecasting.calculateWipProject': {
		riskLevel: 'write',
		description: 'Calculate a WIP project. Calculate WIP project fields.',
	},
	'constructionForecasting.canPostWipPeriod': {
		riskLevel: 'read',
		description:
			'Preview a WIP period. Determine whether a preview of a WIP period is ready to be posted to the GL or contains any problems that must be resolved.',
	},
	'constructionForecasting.createWipPeriod': {
		riskLevel: 'destructive',
		description:
			'Create a WIP period. Creates a new WIP period. You can only create one WIP period for a specified `assignedEntity` in a given reporting period.',
	},
	'constructionForecasting.createWipProject': {
		riskLevel: 'write',
		description: 'Create a WIP project. Creates a new WIP project.',
	},
	'constructionForecasting.createWipProjectManagerForecast': {
		riskLevel: 'write',
		description:
			'Create a WIP project manager forecast. Creates a new WIP project manager forecast.',
	},
	'constructionForecasting.createWipProjectSetting': {
		riskLevel: 'write',
		description:
			'Create a WIP project setting. Creates a new WIP project setting.',
	},
	'constructionForecasting.createWipSetup': {
		riskLevel: 'write',
		description: 'Create a WIP setup. Creates a new WIP setup.',
	},
	'constructionForecasting.createWipSetupAccount': {
		riskLevel: 'write',
		description: 'Create a WIP setup account. Creates a new WIP setup account.',
	},
	'constructionForecasting.deleteWipPeriod': {
		riskLevel: 'destructive',
		description: 'Delete a WIP period. Deletes a WIP period.',
	},
	'constructionForecasting.deleteWipProjectManagerForecast': {
		riskLevel: 'destructive',
		description:
			'Delete a WIP project manager forecast. Deletes a WIP project manager forecast.',
	},
	'constructionForecasting.deleteWipProjectSetting': {
		riskLevel: 'destructive',
		description: 'Delete a WIP project setting. Deletes a WIP project setting.',
	},
	'constructionForecasting.deleteWipSetupAccount': {
		riskLevel: 'destructive',
		description: 'Delete a WIP setup account. Deletes a WIP setup account.',
	},
	'constructionForecasting.excludeRollupProjectFromWip': {
		riskLevel: 'write',
		description:
			'Exclude projects from WIP schedule. Exclude projects from a WIP schedule. See Include projects in work in progress (WIP) schedules for details.',
	},
	'constructionForecasting.findRollupProjects': {
		riskLevel: 'read',
		description:
			"Get rollup projects. Given a list of subprojects, find the target projects that can aggregate the subprojects' financial actuals in the WIP schedule period.",
	},
	'constructionForecasting.generateWipPeriod': {
		riskLevel: 'write',
		description:
			'Generate WIP projects. Generate WIP projects for a WIP schedule period.',
	},
	'constructionForecasting.getAvailableWipReportingPeriods': {
		riskLevel: 'read',
		description:
			'Get available periods. Retrieve a list of available periods for creating a WIP report.',
	},
	'constructionForecasting.getNextWipReportingPeriod': {
		riskLevel: 'read',
		description:
			'Get next period. Retrieve the next available reporting period.',
	},
	'constructionForecasting.getWipForecastDetail': {
		riskLevel: 'read',
		description:
			'Get a WIP forecast detail. Returns WIP forecast details for a specified combination of project, task, and cost type.',
	},
	'constructionForecasting.getWipJournalEntryHistory': {
		riskLevel: 'read',
		description:
			'List a WIP posting history. Provide the posting history for a WIP period.',
	},
	'constructionForecasting.getWipPeriod': {
		riskLevel: 'read',
		description:
			'Get a WIP period. Returns detailed information for a specified WIP period.',
	},
	'constructionForecasting.getWipPeriodWarnings': {
		riskLevel: 'read',
		description:
			'Get warnings. Get warnings for WIP projects in a specified WIP period.',
	},
	'constructionForecasting.getWipProject': {
		riskLevel: 'read',
		description:
			'Get a WIP project. Returns detailed information for a particular WIP project.',
	},
	'constructionForecasting.getWipProjectManagerForecast': {
		riskLevel: 'read',
		description:
			'Get a WIP project manager forecast. Returns detailed information for a specified WIP project manager forecast.',
	},
	'constructionForecasting.getWipProjectSetting': {
		riskLevel: 'read',
		description:
			'Get a WIP project setting. Returns detailed information for a specified WIP project setting.',
	},
	'constructionForecasting.getWipSetup': {
		riskLevel: 'read',
		description:
			'Get a WIP setup. Returns detailed information for a specified WIP setup.',
	},
	'constructionForecasting.getWipSetupAccount': {
		riskLevel: 'read',
		description:
			'Get a WIP setup account. Returns detailed information for a specified WIP setup account.',
	},
	'constructionForecasting.getWipTargetProject': {
		riskLevel: 'read',
		description:
			'Get a WIP target project. Returns detailed information for a specified WIP target project.',
	},
	'constructionForecasting.includeRollupProjectAsWip': {
		riskLevel: 'write',
		description:
			'Include in a WIP schedule project. Include projects in a WIP schedule project. Provide totals for itself plus any subprojects that are included as part of this project.',
	},
	'constructionForecasting.includeRollupProjectInProject': {
		riskLevel: 'write',
		description:
			'Include in a WIP project. Include projects in a specified WIP schedule project.',
	},
	'constructionForecasting.includeRollupProjectInRoot': {
		riskLevel: 'write',
		description:
			'Include projects with root project. Include projects with their root project for WIP schedules.',
	},
	'constructionForecasting.listPriorWipPeriods': {
		riskLevel: 'read',
		description: 'Prior WIP periods. Retrieve a list of prior WIP periods.',
	},
	'constructionForecasting.listWipForecastDetails': {
		riskLevel: 'read',
		description:
			'List WIP forecast details. Returns a collection with a key, ID, and link for each WIP forecast detail entry.',
	},
	'constructionForecasting.listWipPeriods': {
		riskLevel: 'read',
		description:
			'List WIP periods. Returns a collection with a key, ID, and link for each WIP period.',
	},
	'constructionForecasting.listWipProjectManagerForecasts': {
		riskLevel: 'read',
		description:
			'List WIP project manager forecasts. Returns a collection with a key, ID, and link for each WIP project manager forecast.',
	},
	'constructionForecasting.listWipProjectSettings': {
		riskLevel: 'read',
		description:
			'List WIP project settings. Returns a collection with a key, ID, and link for each WIP project setting.',
	},
	'constructionForecasting.listWipProjects': {
		riskLevel: 'read',
		description:
			'List WIP projects. Returns a collection with a key, ID, and link for each WIP project.',
	},
	'constructionForecasting.listWipSetupAccounts': {
		riskLevel: 'read',
		description:
			'List WIP setup accounts. Returns a collection with a key, ID, and link for each WIP setup account.',
	},
	'constructionForecasting.listWipSetups': {
		riskLevel: 'read',
		description:
			'List WIP setups. Returns a collection with a key, ID, and link for each WIP setup.',
	},
	'constructionForecasting.listWipTargetProjects': {
		riskLevel: 'read',
		description:
			'List WIP target projects. Returns a collection with a key, ID, and link for each WIP target project.',
	},
	'constructionForecasting.postWipJournalPeriod': {
		riskLevel: 'destructive',
		description:
			'Post a WIP period. Post a GL journal entry for a specified WIP period.',
	},
	'constructionForecasting.previewWipJournal': {
		riskLevel: 'read',
		description:
			'Preview a WIP posting. Generate a GL journal entry preview for posting a WIP schedule period.',
	},
	'constructionForecasting.refreshWipPeriod': {
		riskLevel: 'write',
		description: 'Refresh WIP projects. Refresh WIP projects for a WIP period.',
	},
	'constructionForecasting.revertWipJournalPost': {
		riskLevel: 'destructive',
		description:
			'Revert a WIP journal posting. Post a journal entry for a specified WIP schedule period to revert a previously posted journal entry.',
	},
	'constructionForecasting.updateWipForecastDetail': {
		riskLevel: 'write',
		description:
			'Update a WIP forecast detail. Updates an existing WIP forecast detail object by setting the field values.',
	},
	'constructionForecasting.updateWipPeriod': {
		riskLevel: 'destructive',
		description:
			'Update a WIP period. Updates an existing WIP period by setting the field values.',
	},
	'constructionForecasting.updateWipProject': {
		riskLevel: 'write',
		description:
			'Update a WIP project. Updates an existing WIP project by setting the field values.',
	},
	'constructionForecasting.updateWipProjectManagerForecast': {
		riskLevel: 'write',
		description:
			'Update a WIP project manager forecast. Updates an existing WIP project manager forecast by setting the field values.',
	},
	'constructionForecasting.updateWipProjectSetting': {
		riskLevel: 'write',
		description:
			'Update a WIP project setting. Updates an existing WIP project setting by setting field values.',
	},
	'constructionForecasting.updateWipSetup': {
		riskLevel: 'write',
		description:
			'Update a WIP setup. Updates an existing WIP setup object by setting the field values.',
	},
	'constructionForecasting.updateWipSetupAccount': {
		riskLevel: 'write',
		description:
			'Update a WIP setup account. Updates an existing WIP setup account object by setting the field values.',
	},
	'constructionForecasting.updateWipTargetProject': {
		riskLevel: 'write',
		description:
			'Update a WIP target project. Updates an existing WIP target project by setting field values.',
	},
	'contracts.cancelContract': {
		riskLevel: 'destructive',
		description:
			'Cancel a contract. Cancels a contract. This action changes the contract state to `canceled` and unwinds all system-created journal entries related to the contract.',
	},
	'contracts.clearAllMeaContract': {
		riskLevel: 'destructive',
		description:
			'Clear all MEA allocations. Clears all multiple element arrangement (MEA) allocations. This action resets the applicable revenue schedules to the amounts that existed prior to all MEA allocations. The contract status remains `inProgress` when MEA allocations are cleared.',
	},
	'contracts.clearLastActiveMeaContract': {
		riskLevel: 'destructive',
		description:
			'Clear last active MEA allocation. Clears the last active multiple element arrangement (MEA) allocation. This action resets the applicable revenue schedules to the amounts that existed prior to the MEA allocation. The contract status remains `inProgress` when an MEA allocation is cleared.',
	},
	'contracts.createBillingPriceList': {
		riskLevel: 'write',
		description:
			'Create a billing price list. Creates a new billing price list.',
	},
	'contracts.createBillingPriceListEntry': {
		riskLevel: 'write',
		description:
			'Create a billing price list entry. Creates a new billing price list entry.',
	},
	'contracts.createBillingPriceListEntryLineTier': {
		riskLevel: 'write',
		description:
			'Create a billing price list entry line tier. Creates a new billing price list entry line tier.',
	},
	'contracts.createBillingTemplate': {
		riskLevel: 'write',
		description: 'Create a billing template. Creates a new billing template.',
	},
	'contracts.createComplianceChecklistTask': {
		riskLevel: 'write',
		description:
			'Create a compliance checklist task. Creates a new compliance checklist task.',
	},
	'contracts.createComplianceNote': {
		riskLevel: 'write',
		description: 'Create a compliance note. Creates a new compliance note.',
	},
	'contracts.createComplianceTask': {
		riskLevel: 'write',
		description: 'Create a compliance task. Creates a new compliance task.',
	},
	'contracts.createContract': {
		riskLevel: 'write',
		description:
			'Create a contract. Creates a new contract. If document sequencing is not enabled for contracts, `id` is required. If it is enabled, `id` is optional unless you want to override the system-generated `id`.',
	},
	'contracts.createContractGroup': {
		riskLevel: 'write',
		description: 'Create a contract group. Creates a new contract group.',
	},
	'contracts.createContractLine': {
		riskLevel: 'write',
		description: 'Create a contract line. Creates a new contract line.',
	},
	'contracts.createContractMeaAllocation': {
		riskLevel: 'destructive',
		description: 'Create an MEA allocation. Creates a new MEA allocation.',
	},
	'contracts.createContractRenewalTemplate': {
		riskLevel: 'write',
		description:
			'Create a contract renewal template. Creates a new contract renewal template.',
	},
	'contracts.createContractType': {
		riskLevel: 'write',
		description: 'Create a contract type. Creates a new contract type.',
	},
	'contracts.createContractUsage': {
		riskLevel: 'write',
		description:
			'Create contract usage object. Creates a new contract usage object.',
	},
	'contracts.createEvergreenTemplate': {
		riskLevel: 'write',
		description:
			'Create an evergreen template. Creates a new evergreen template.',
	},
	'contracts.createExpense': {
		riskLevel: 'write',
		description: 'Create an expense. Creates a new expense.',
	},
	'contracts.createExpenseTemplate': {
		riskLevel: 'write',
		description: 'Create an expense template. Creates an expense template.',
	},
	'contracts.createMeaCategory': {
		riskLevel: 'write',
		description: 'Create an MEA category. Creates a new MEA category.',
	},
	'contracts.createMeaPriceList': {
		riskLevel: 'write',
		description: 'Create an MEA price list. Creates a new MEA price list.',
	},
	'contracts.createMeaPriceListEntry': {
		riskLevel: 'write',
		description:
			'Create an MEA price list entry. Creates a new MEA price list entry.',
	},
	'contracts.createRevenueTemplate': {
		riskLevel: 'write',
		description: 'Create a revenue template. Creates a new revenue template.',
	},
	'contracts.deleteBillingPriceList': {
		riskLevel: 'destructive',
		description:
			'Delete a billing price list. Deletes a billing price list. You can delete a billing price list if it has not been used by any contracts. Deleted price lists cannot be recovered.',
	},
	'contracts.deleteBillingPriceListEntry': {
		riskLevel: 'destructive',
		description:
			'Delete a/an billing price list entry. Deletes a billing price list entry.',
	},
	'contracts.deleteBillingPriceListEntryLine': {
		riskLevel: 'destructive',
		description:
			'Delete a billing price list entry line. Deletes a billing price list entry line.',
	},
	'contracts.deleteBillingPriceListEntryLineTier': {
		riskLevel: 'destructive',
		description:
			'Delete a billing price list entry line tier. Deletes a billing price list entry line tier.',
	},
	'contracts.deleteBillingTemplate': {
		riskLevel: 'destructive',
		description: 'Delete a billing template. Deletes a billing template.',
	},
	'contracts.deleteComplianceChecklistTask': {
		riskLevel: 'destructive',
		description:
			'Delete a compliance checklist task. Deletes a compliance checklist task.',
	},
	'contracts.deleteComplianceNote': {
		riskLevel: 'destructive',
		description: 'Delete a compliance note. Deletes a compliance note.',
	},
	'contracts.deleteComplianceTask': {
		riskLevel: 'destructive',
		description: 'Delete a compliance task. Deletes a compliance task.',
	},
	'contracts.deleteContract': {
		riskLevel: 'destructive',
		description:
			'Delete a contract. Deletes a contract (if there are no related records). You can delete a contract only if there are no related records, such as contract lines, expense lines or other associated records. If related records exist, your must delete them before deleting the contract.',
	},
	'contracts.deleteContractGroup': {
		riskLevel: 'destructive',
		description: 'Delete a contract group. Deletes a contract group.',
	},
	'contracts.deleteContractLine': {
		riskLevel: 'destructive',
		description: 'Delete a contract line. Deletes a contract line.',
	},
	'contracts.deleteContractRenewalTemplate': {
		riskLevel: 'destructive',
		description:
			'Delete a contract renewal template. Deletes a contract renewal template. A template cannot be deleted if it is associated with active contracts.',
	},
	'contracts.deleteContractType': {
		riskLevel: 'destructive',
		description:
			'Delete a contract type. Deletes a contract type. You cannot delete a contract type that is currently assigned to any contracts.',
	},
	'contracts.deleteContractUsage': {
		riskLevel: 'destructive',
		description:
			'Delete contract usage. Delete a contract usage. See the Intacct Help for restrictions on deleting contract usage.',
	},
	'contracts.deleteEvergreenTemplate': {
		riskLevel: 'destructive',
		description: 'Delete an evergreen template. Deletes an evergreen template.',
	},
	'contracts.deleteExpense': {
		riskLevel: 'destructive',
		description: 'Delete an expense. Deletes an expense.',
	},
	'contracts.deleteExpenseTemplate': {
		riskLevel: 'destructive',
		description: 'Delete an expense template. Deletes an expense template.',
	},
	'contracts.deleteMeaCategory': {
		riskLevel: 'destructive',
		description: 'Delete an MEA category. Deletes an MEA category.',
	},
	'contracts.deleteMeaPriceList': {
		riskLevel: 'destructive',
		description:
			'Delete an MEA price list. Deletes an MEA price list. You can delete an MEA price list if it has not been used by any contracts. Deleted price lists cannot be recovered.',
	},
	'contracts.deleteMeaPriceListEntry': {
		riskLevel: 'destructive',
		description:
			'Delete an MEA price list entry. Deletes an MEA price list entry.',
	},
	'contracts.deleteMeaPriceListEntryLine': {
		riskLevel: 'destructive',
		description:
			'Delete an MEA price list entry line. Deletes an MEA price list entry line.',
	},
	'contracts.deleteRevenueTemplate': {
		riskLevel: 'destructive',
		description: 'Delete a revenue template. Deletes a revenue template.',
	},
	'contracts.deliverContractLine': {
		riskLevel: 'destructive',
		description:
			'Deliver a contract line. Delivering a contract line will change the `state` from `undelivered` to `delivered`. For more information, read about delivering contract lines in the Sage Intacct Help Center.',
	},
	'contracts.expireContract': {
		riskLevel: 'destructive',
		description:
			'Expire a contract. Expires a contract. If a contract completes its term without being renewed, Sage Intacct changes the contract state from `inProgress` to `notRenewed`. You cannot make changes to a contract that is `notRenewed`, but you can continue to generate invoices and recognize revenue and expenses as applicable.',
	},
	'contracts.getBillingPriceList': {
		riskLevel: 'read',
		description:
			'Get a billing price list. Returns detailed information for a specified billing price list.',
	},
	'contracts.getBillingPriceListEntry': {
		riskLevel: 'read',
		description:
			'Get a billing price list entry. Returns detailed information for a specified billing price list entry.',
	},
	'contracts.getBillingPriceListEntryLine': {
		riskLevel: 'read',
		description:
			'Get a billing price list entry line. Returns detailed information for a specified billing price list entry line.',
	},
	'contracts.getBillingPriceListEntryLineTier': {
		riskLevel: 'read',
		description:
			'Get a billing price list entry line tier. Returns detailed information for a specified billing price list entry line tier.',
	},
	'contracts.getBillingSchedule': {
		riskLevel: 'read',
		description:
			'Get a billing schedule. Returns detailed information for a specified billing schedule.',
	},
	'contracts.getBillingScheduleLine': {
		riskLevel: 'read',
		description:
			'Get a billing schedule line. Returns detailed information for a particular billing schedule line.',
	},
	'contracts.getBillingTemplate': {
		riskLevel: 'read',
		description:
			'Get a billing template. Returns detailed information for a specified billing template.',
	},
	'contracts.getBillingTemplateLine': {
		riskLevel: 'read',
		description:
			'Get a billing template line. Returns detailed information for a specified billing template line.',
	},
	'contracts.getBulkActionRunSummary': {
		riskLevel: 'read',
		description:
			'Get a bulk action run summary. Returns detailed information for a particular bulk action run summary.',
	},
	'contracts.getComplianceChecklistTask': {
		riskLevel: 'read',
		description:
			'Get a compliance checklist task. Returns detailed information for a specified compliance checklist task.',
	},
	'contracts.getComplianceNote': {
		riskLevel: 'read',
		description:
			'Get a compliance note. Returns detailed information for a specified compliance note.',
	},
	'contracts.getComplianceTask': {
		riskLevel: 'read',
		description:
			'Get a compliance task. Returns detailed information for a specified compliance task.',
	},
	'contracts.getContract': {
		riskLevel: 'read',
		description:
			'Get a contract. Returns detailed information for a specified contract.',
	},
	'contracts.getContractGroup': {
		riskLevel: 'read',
		description:
			'Get a contract group. Returns detailed information for a specified contract group.',
	},
	'contracts.getContractGroupMember': {
		riskLevel: 'read',
		description:
			'Get a contract group member. Returns detailed information for a specified contract group member.',
	},
	'contracts.getContractLine': {
		riskLevel: 'read',
		description:
			'Get a contract line. Returns detailed information for a specified contract line.',
	},
	'contracts.getContractMeaAllocation': {
		riskLevel: 'read',
		description:
			'Get an MEA allocation. Returns detailed information for a specified MEA allocation.',
	},
	'contracts.getContractRenewalTemplate': {
		riskLevel: 'read',
		description:
			'Get a contract renewal template. Returns detailed information for a specified contract renewal template.',
	},
	'contracts.getContractTxnHistory': {
		riskLevel: 'read',
		description:
			'Get a contract transaction history. Returns detailed information for a specified contract transaction history.',
	},
	'contracts.getContractType': {
		riskLevel: 'read',
		description:
			'Get a contract type. Returns detailed information for a specified contract type.',
	},
	'contracts.getContractUsage': {
		riskLevel: 'read',
		description:
			'Get a contract usage. Returns detailed information for a specified contract usage.',
	},
	'contracts.getEvergreenTemplate': {
		riskLevel: 'read',
		description:
			'Get an evergreen template. Returns detailed information for a specified evergreen template.',
	},
	'contracts.getExpense': {
		riskLevel: 'read',
		description:
			'Get an expense. Returns detailed information for a specified expense.',
	},
	'contracts.getExpenseSchedule': {
		riskLevel: 'read',
		description:
			'Get an expense schedule. Returns detailed information for a specified expense schedule.',
	},
	'contracts.getExpenseScheduleLine': {
		riskLevel: 'read',
		description:
			'Get an expense schedule line. Returns detailed information for a specified expense schedule line.',
	},
	'contracts.getExpenseTemplate': {
		riskLevel: 'read',
		description:
			'Get an expense template. Returns detailed information for a specified expense template.',
	},
	'contracts.getExpenseTemplateLine': {
		riskLevel: 'read',
		description:
			'Get an expense template line. Returns detailed information for a specified expense template line.',
	},
	'contracts.getHistoricalScheduleRun': {
		riskLevel: 'read',
		description:
			'Get a historical schedule run. Returns detailed information for a specified historical schedule run.',
	},
	'contracts.getMeaCategory': {
		riskLevel: 'read',
		description:
			'Get an MEA category. Returns detailed information for a specified MEA category.',
	},
	'contracts.getMeaPriceList': {
		riskLevel: 'read',
		description:
			'Get an MEA price list. Returns detailed information for a specified MEA price list.',
	},
	'contracts.getMeaPriceListEntry': {
		riskLevel: 'read',
		description:
			'Get an MEA price list entry. Returns detailed information for a specified MEA price list entry.',
	},
	'contracts.getMeaPriceListEntryLine': {
		riskLevel: 'read',
		description:
			'Get an MEA price list entry line. Returns detailed information for a specified MEA price list entry line.',
	},
	'contracts.getRevenueSchedule': {
		riskLevel: 'read',
		description:
			'Get a revenue schedule. Returns detailed information for a specified revenue schedule.',
	},
	'contracts.getRevenueScheduleLine': {
		riskLevel: 'read',
		description:
			'Get a revenue schedule line. Returns detailed information for a specified revenue schedule line.',
	},
	'contracts.getRevenueTemplate': {
		riskLevel: 'read',
		description:
			'Get a revenue template. Returns detailed information for a specified revenue template.',
	},
	'contracts.holdSchedulesContract': {
		riskLevel: 'write',
		description:
			'Hold contract schedules. Placing a contract schedule on hold temporarily pauses the revenue, billing, or expense schedule. This action sets the status of the contract schedule and its entries to `onHold`. The contract status remains `inProgress` when a contract schedule is placed on hold.',
	},
	'contracts.holdSchedulesContractLine': {
		riskLevel: 'write',
		description:
			'Hold schedules for a contract line. Hold billing, revenue, and expense schedules for a specified contract line. This workflow temporarily pauses the revenue, billing, or expense schedules. While the schedules are on hold, the contract line will remain in the `inProgress` state.',
	},
	'contracts.holdSchedulesExpense': {
		riskLevel: 'write',
		description:
			'Hold a schedule for an expense. Holds a schedule for an expense. Placing an expense schedule on hold temporarily pauses the expense schedule and sets the status of the schedule and its entries to `onHold`. For more information, read about holding expense schedules in the Sage Intacct Help Center.',
	},
	'contracts.listBillingPriceListEntries': {
		riskLevel: 'read',
		description:
			'List billing price list entries. Returns a collection with a key, ID, and link for each billing price entry.',
	},
	'contracts.listBillingPriceListEntryLineTiers': {
		riskLevel: 'read',
		description:
			'List billing price list entry line tiers. Returns a collection with a key, ID, and link for each billing price list entry line tier.',
	},
	'contracts.listBillingPriceListEntryLines': {
		riskLevel: 'read',
		description:
			'List billing price list entry lines. Returns a collection with a key, ID, and link for each billing price entry line.',
	},
	'contracts.listBillingPriceLists': {
		riskLevel: 'read',
		description:
			'List billing price lists. Returns a collection with a key, ID, and link for each billing price list. This operation is mostly for use in testing; use the query service to find billing price lists that meet specific criteria and to specify the properties that you want in the response.',
	},
	'contracts.listBillingScheduleLines': {
		riskLevel: 'read',
		description:
			'List billing schedule lines. Returns a collection with a key, ID, and link for each billing schedule line.',
	},
	'contracts.listBillingSchedules': {
		riskLevel: 'read',
		description:
			'List billing schedules. Returns a collection with a key, ID, and link for each billing schedule.',
	},
	'contracts.listBillingTemplateLines': {
		riskLevel: 'read',
		description:
			'List billing template lines. Returns a collection with a key, ID, and link for each billing template line.',
	},
	'contracts.listBillingTemplates': {
		riskLevel: 'read',
		description:
			'List billing templates. Returns a collection with a key, ID, and link for each billing template. This operation is mostly for use in testing. Use the query service to find objects that meet certain criteria and to specify properties that are returned.',
	},
	'contracts.listBulkActionRunSummaries': {
		riskLevel: 'read',
		description:
			'List bulk action run summaries. Returns a collection with a key, ID, and link for each bulk action run summary.',
	},
	'contracts.listComplianceChecklistTasks': {
		riskLevel: 'read',
		description:
			'List compliance checklist tasks. Returns a collection with a key, ID, and link for each compliance checklist task.',
	},
	'contracts.listComplianceNotes': {
		riskLevel: 'read',
		description:
			'List compliance notes. Returns a collection with a key, ID, and link for each compliance note.',
	},
	'contracts.listComplianceTasks': {
		riskLevel: 'read',
		description:
			'List compliance tasks. Returns a collection with a key, ID, and link for each compliance task.',
	},
	'contracts.listContractGroupMembers': {
		riskLevel: 'read',
		description:
			'List contract group members. Returns a collection with a key, ID, and link for each contract group member.',
	},
	'contracts.listContractGroups': {
		riskLevel: 'read',
		description:
			'List contract groups. Returns a collection with a key, ID, and link for each contract group.',
	},
	'contracts.listContractLines': {
		riskLevel: 'read',
		description:
			'List contract lines. Returns a collection with a key, ID, and link for each contract line.',
	},
	'contracts.listContractMeaAllocations': {
		riskLevel: 'read',
		description:
			'List MEA allocations. Returns a collection with a key, ID, and link for each MEA allocation.',
	},
	'contracts.listContractRenewalTemplates': {
		riskLevel: 'read',
		description:
			'List contract renewal templates. Returns a collection with a key, ID, and link for each contract renewal template.',
	},
	'contracts.listContractTxnHistories': {
		riskLevel: 'read',
		description:
			'List contract transaction histories. Returns a collection with a key, ID, and link for each contract transaction history.',
	},
	'contracts.listContractTypes': {
		riskLevel: 'read',
		description:
			'List contract types. Returns a collection with a key, ID, and link for each contract type.',
	},
	'contracts.listContractUsages': {
		riskLevel: 'read',
		description:
			'List contract usage. Returns a collection with a key, ID, and link for each contract usage object.',
	},
	'contracts.listContracts': {
		riskLevel: 'read',
		description:
			'List contracts. Returns a collection with a key, ID, and link for each contract.',
	},
	'contracts.listEvergreenTemplates': {
		riskLevel: 'read',
		description:
			'List Evergreen templates. Returns a collection with a key, ID, and link for each evergreen template.',
	},
	'contracts.listExpenseScheduleLines': {
		riskLevel: 'read',
		description:
			'List expense schedule lines. Returns a collection with a key, ID, and link for each expense schedule line.',
	},
	'contracts.listExpenseSchedules': {
		riskLevel: 'read',
		description:
			'List expense schedules. Returns a collection with a key, ID, and link for each expense schedule.',
	},
	'contracts.listExpenseTemplateLines': {
		riskLevel: 'read',
		description:
			'List expense template lines. Returns a collection with a key, ID, and link for each expense template line.',
	},
	'contracts.listExpenseTemplates': {
		riskLevel: 'read',
		description:
			'List expense templates. Returns a collection with a key, ID, and link for each expense template.',
	},
	'contracts.listExpenses': {
		riskLevel: 'read',
		description:
			'List expenses. Returns a collection with a key, ID, and link for each expense.',
	},
	'contracts.listHistoricalScheduleRuns': {
		riskLevel: 'read',
		description:
			'List historical schedule runs. Returns a collection with a key, ID, and link for each historical schedule run.',
	},
	'contracts.listMeaCategories': {
		riskLevel: 'read',
		description:
			'List MEA fair value categories. Returns a collection with a key, ID, and link for each MEA category.',
	},
	'contracts.listMeaPriceListEntries': {
		riskLevel: 'read',
		description:
			'List MEA price list entries. Returns a collection with a key, ID, and link for each MEA price list entry.',
	},
	'contracts.listMeaPriceListEntryLines': {
		riskLevel: 'read',
		description:
			'List MEA price list entry lines. Returns a collection with a key, ID, and link for each MEA price list entry line.',
	},
	'contracts.listMeaPriceLists': {
		riskLevel: 'read',
		description:
			'List MEA price lists. Returns a collection with a key, ID, and link for each MEA price list.',
	},
	'contracts.listRevenueScheduleLines': {
		riskLevel: 'read',
		description:
			'List revenue schedule lines. Returns a collection with a key, ID, and link for each revenue schedule line.',
	},
	'contracts.listRevenueSchedules': {
		riskLevel: 'read',
		description:
			'List revenue schedules. Returns a collection with a key, ID, and link for each revenue schedule.',
	},
	'contracts.listRevenueTemplates': {
		riskLevel: 'read',
		description:
			'List revenue templates. Returns a collection with a key, ID, and link for each revenue template.',
	},
	'contracts.postContract': {
		riskLevel: 'destructive',
		description:
			'Post a contract. Posts a contract. You can save a contract as a `draft` without affecting the General Ledger (GL) or the Contracts subledger. Posting a draft contract changes the status of the contract from `draft` to `inProgress` and sets all existing draft contract lines and expense lines to `inProgress` also.',
	},
	'contracts.postContractLine': {
		riskLevel: 'destructive',
		description:
			'Post a contract line. Posts a contract line. Posting a `draft` contract line sets the line to `inProgress`. For more information, read about posting a draft contract line in the Sage Intacct Help Center.',
	},
	'contracts.postExpense': {
		riskLevel: 'destructive',
		description:
			'Post an expense. Posts an expense. You can save an expense as a `draft` without affecting the General Ledger (GL) or the Contracts subledger. Posting a draft expense changes the status of the expense from `draft` to `inProgress`.',
	},
	'contracts.postExpenseScheduleLine': {
		riskLevel: 'destructive',
		description:
			'Post an expense schedule line. Posts a single Expense Journal 1 (J1) entry generated from an expense schedule, by posting an individual expense schedule line. Posting an expense schedule line changes the status from `open` to `posted`. For more information, read about expense schedules in the Sage Intacct Help Center.',
	},
	'contracts.postRevenueScheduleLine': {
		riskLevel: 'destructive',
		description:
			'Post a revenue schedule line. Posts a revenue schedule line. Posting a revenue schedule line recognizes revenue from an `open` line, changing the state to `posted`. When created, but not yet `posted` (recognized) it remains `open` until `posted`.',
	},
	'contracts.reallocateExpenseSchedule': {
		riskLevel: 'destructive',
		description:
			'Reallocate an expense schedule. Reallocates an expense schedule based on different start and/or end dates. Applies to expense schedules where the `journal` is set to `J1`, `status` is set to `inProgress`, and the `recognitionMethod` is set to either `straightLine` or `dailyRate`. For more information, read about reallocating expense schedules in the Sage Intacct Help Center.',
	},
	'contracts.reallocateRevenueSchedule': {
		riskLevel: 'destructive',
		description:
			'Reallocate a revenue schedule. Reallocates a revenue schedule based on different start and/or end dates. Applies to revenue schedules where the `journal` is set to `J1`, `status` is set to `inProgress`, and the `recognitionMethod` is set to either `straightLine` or `dailyRate`. For more information, read about reallocating revenue schedules in the Sage Intacct Help Center.',
	},
	'contracts.reestimateContractLine': {
		riskLevel: 'destructive',
		description:
			'Re-estimate a contract line. Re-estimating a contract line will update the estimated `quantity`, `rate`, and `flatFixedAmount` for the contract line without changing the actual amounts and dates. The contract line must be in the `inProgress` state to be re-estimated. Once re-estimated, the contract line will be in the `revalued` state.',
	},
	'contracts.renewContract': {
		riskLevel: 'destructive',
		description:
			'Renew a contract. Renews an existing contract. Renewable contracts that are current and active, have the `inProgress` status. On the renewal trigger date, Sage Intacct sets the state of the original (source) contract to `renewed` and creates a new child contract, which only contains contract lines that were selected for renewal.',
	},
	'contracts.resumeSchedulesContract': {
		riskLevel: 'write',
		description:
			'Resume contract schedules. Resumes a contract schedule. This releases the hold on a contract schedule and is effective as of the the resume date. This action sets the status of the contract schedule and its entries back to `inProgress` and allows the open periods to be available for posting or invoicing.',
	},
	'contracts.resumeSchedulesContractLine': {
		riskLevel: 'write',
		description:
			'Resume schedules for a contract line. Resume billing, revenue, and expense schedules for a specified contract line. Releases the hold effective as of the resume date and makes open periods available for posting or invoicing. When the schedules are resumed, the contract line will remain in the `inProgress` state.',
	},
	'contracts.resumeSchedulesExpense': {
		riskLevel: 'write',
		description:
			'Resume an expense schedule. Resumes a schedule for an expense. Releases the hold effective as of the resume date, and allows the open periods to be available for posting. The workflow action sets the status of the schedule and its entries to `inProgress`.',
	},
	'contracts.revalueContractLine': {
		riskLevel: 'destructive',
		description:
			'Revalue a contract line. Revaluing a contract line will update the `revaluedDate` for the contract line. The contract line must be in the `inProgress` state to be revalued. Once revalued, the contract line will be in the `revalued` state.',
	},
	'contracts.uncancelContract': {
		riskLevel: 'destructive',
		description:
			'Uncancel a contract. Uncancels a contract. When you uncancel a contract, Sage Intacct changes the contract state from `canceled` to `inProgress` and reverts all of the system-created journal entries that resulted from the cancellation. For more information, read about the uncancel process in the Sage Intacct Help Center.',
	},
	'contracts.uncancelContractLine': {
		riskLevel: 'destructive',
		description:
			'Uncancel a contract line. Uncanceling a contract line reverses the cancellation process by unwinding all of the system-created journal entries that resulted from the cancellation. For more information, read about uncanceling a contract line in the Sage Intacct Help Center.',
	},
	'contracts.unpostExpenseScheduleLine': {
		riskLevel: 'destructive',
		description:
			'Unpost an expense schedule line. Reverses a single Expense Journal 1 (J1) entry generated from an expense schedule, by un-posting an individual expense schedule line. Unposting an expense schedule line changes the status from `posted` to `open`. For more information, read about expense schedules in the Sage Intacct Help Center.',
	},
	'contracts.unpostRevenueScheduleLine': {
		riskLevel: 'destructive',
		description:
			'Unpost a revenue schedule line. Unposts a revenue schedule line. Unposting a revenue schedule line clears recognized revenue from a `posted` line, changing the state to `open`. When `posted`, it can then be unposted (cleared), returning it to the `open` state.',
	},
	'contracts.updateBillingPriceList': {
		riskLevel: 'write',
		description:
			'Update a billing price list. Updates an existing billing price list by setting field values.',
	},
	'contracts.updateBillingPriceListEntry': {
		riskLevel: 'write',
		description:
			'Update a billing price list entry. Updates an existing billing price list entry by setting field values.',
	},
	'contracts.updateBillingPriceListEntryLine': {
		riskLevel: 'write',
		description:
			'Update a billing price list entry line. Updates an existing billing price list entry line by setting field values.',
	},
	'contracts.updateBillingPriceListEntryLineTier': {
		riskLevel: 'write',
		description:
			'Update a billing price list entry line tier. Updates an existing billing price list entry line tier by setting field values.',
	},
	'contracts.updateBillingSchedule': {
		riskLevel: 'write',
		description:
			'Update a billing schedule. Updates an existing billing schedule by setting field values.',
	},
	'contracts.updateBillingTemplate': {
		riskLevel: 'write',
		description:
			'Update a billing template. Updates an existing billing template by setting field values.',
	},
	'contracts.updateComplianceChecklistTask': {
		riskLevel: 'write',
		description:
			'Update a compliance checklist task. Updates an existing compliance checklist task by setting field values.',
	},
	'contracts.updateComplianceNote': {
		riskLevel: 'write',
		description:
			'Update a compliance note. Updates an existing compliance note by setting field values.',
	},
	'contracts.updateComplianceTask': {
		riskLevel: 'write',
		description:
			'Update a compliance task. Updates an existing compliance task by setting field values.',
	},
	'contracts.updateContract': {
		riskLevel: 'write',
		description:
			'Update a contract. Updates an existing contract by setting field values.',
	},
	'contracts.updateContractGroup': {
		riskLevel: 'write',
		description:
			'Update a contract group. Updates an existing contract group by setting field values.',
	},
	'contracts.updateContractLine': {
		riskLevel: 'write',
		description:
			'Update a contract line. Updates an existing contract line by setting field values.',
	},
	'contracts.updateContractRenewalTemplate': {
		riskLevel: 'write',
		description:
			'Update a contract renewal template. Updates an existing contract renewal template by setting field values.',
	},
	'contracts.updateContractType': {
		riskLevel: 'write',
		description:
			'Update a contract type. Updates an existing contract type by setting field values.',
	},
	'contracts.updateContractUsage': {
		riskLevel: 'write',
		description:
			'Update a contract usage. Updates an existing contract usage by setting field values.',
	},
	'contracts.updateEvergreenTemplate': {
		riskLevel: 'write',
		description:
			'Update an evergreen template. Updates an existing evergreen template by setting field values. Any field values not provided remain unchanged.',
	},
	'contracts.updateExpense': {
		riskLevel: 'write',
		description:
			'Update an expense. Updates an existing expense by setting field values.',
	},
	'contracts.updateExpenseSchedule': {
		riskLevel: 'write',
		description:
			'Update an expense schedule. Updates an existing expense schedule by setting field values.',
	},
	'contracts.updateExpenseTemplate': {
		riskLevel: 'write',
		description:
			'Update an expense template. Updates an existing expense template by setting field values.',
	},
	'contracts.updateMeaCategory': {
		riskLevel: 'write',
		description:
			'Update an MEA category. Updates an existing MEA category by setting field values.',
	},
	'contracts.updateMeaPriceList': {
		riskLevel: 'write',
		description:
			'Update an MEA price list. Update an existing MEA price list by setting field values.',
	},
	'contracts.updateMeaPriceListEntry': {
		riskLevel: 'write',
		description:
			'Update an MEA price list entry. Updates an existing MEA price list entry by setting field values.',
	},
	'contracts.updateMeaPriceListEntryLine': {
		riskLevel: 'write',
		description:
			'Update an MEA price list entry line. Updates an existing MEA price list entry line by setting field values.',
	},
	'contracts.updateRevenueSchedule': {
		riskLevel: 'write',
		description:
			'Update a revenue schedule. Updates an existing revenue schedule by setting field values.',
	},
	'contracts.updateRevenueTemplate': {
		riskLevel: 'write',
		description:
			'Update a revenue template. Updates an existing revenue template by setting field values.',
	},
	'core.composite': {
		riskLevel: 'destructive',
		description:
			'Send a composite request. Sends multiple requests within a single POST request.',
	},
	'core.createOperation': {
		riskLevel: 'write',
		description: 'Create an operation. Creates a new operation.',
	},
	'core.createSchedule': {
		riskLevel: 'write',
		description: 'Create a schedule. Creates a new schedule.',
	},
	'core.createScheduledOperation': {
		riskLevel: 'write',
		description:
			'Create a scheduled operation. Creates a new scheduled operation.',
	},
	'core.createTxnDefinition': {
		riskLevel: 'destructive',
		description:
			'Create a transaction definition. Creates a new transaction definition.',
	},
	'core.createUserView': {
		riskLevel: 'destructive',
		description: 'Create a user view. Creates a new user view.',
	},
	'core.deleteOperation': {
		riskLevel: 'destructive',
		description: 'Delete an operation. Deletes an operation.',
	},
	'core.deleteSchedule': {
		riskLevel: 'destructive',
		description: 'Delete a schedule. Deletes a schedule.',
	},
	'core.deleteScheduledOperation': {
		riskLevel: 'destructive',
		description: 'Delete a scheduled operation. Deletes a scheduled operation.',
	},
	'core.deleteTxnDefinition': {
		riskLevel: 'destructive',
		description:
			'Delete a transaction definition. Deletes a transaction definition.',
	},
	'core.deleteUserView': {
		riskLevel: 'destructive',
		description: 'Delete a user view. Deletes a user view.',
	},
	'core.export': {
		riskLevel: 'read',
		description:
			'Export objects. Export a collection of objects. Use the `query` property to filter data.',
	},
	'core.getModel': {
		riskLevel: 'read',
		description:
			'Get an object model definition. List all the fields and relationships for an object, service, or other resource. Example requests: - Short definition of all resources in the current version: `/services/core/model` - Full model of a specified resource: `/services/core/model?name=company-config/department` - Full model or a resource in a specific API version: `/services/core/model?name=projects/task&version=v1` - Full model for all resources of a specified type in a version: `/services/core/model?version=v1&schema=true&type=workflow`.',
	},
	'core.getOperation': {
		riskLevel: 'read',
		description:
			'Get an operation. Returns detailed information for a specified operation.',
	},
	'core.getSchedule': {
		riskLevel: 'read',
		description:
			'Get a schedule. Returns detailed information for a specified schedule.',
	},
	'core.getScheduledOperation': {
		riskLevel: 'read',
		description:
			'Get a scheduled operation. Returns detailed information for a specified scheduled operation.',
	},
	'core.getTxnDefinition': {
		riskLevel: 'read',
		description:
			'Get a transaction definition. Returns detailed information for a specified transaction definition.',
	},
	'core.getUserView': {
		riskLevel: 'read',
		description:
			'Get a user view. Returns detailed information for a specified user view.',
	},
	'core.listAllowedOperations': {
		riskLevel: 'read',
		description:
			'Get allowed operations. Returns allowed operations for specified objects.',
	},
	'core.listOperations': {
		riskLevel: 'read',
		description:
			'List operations. Returns a collection with a key, ID, and link for each operation.',
	},
	'core.listScheduledOperations': {
		riskLevel: 'read',
		description:
			'List scheduled operations. Returns a collection with a key, ID, and link for each scheduled operation.',
	},
	'core.listSchedules': {
		riskLevel: 'read',
		description:
			'List schedules. Returns a collection with a key, ID, and link for each schedule.',
	},
	'core.listSystemViews': {
		riskLevel: 'read',
		description:
			'Get a system view. Returns all system views for an object or a specified system view.',
	},
	'core.listTxnDefinitions': {
		riskLevel: 'read',
		description:
			'List transaction definitions. Returns a collection with a key, ID, and link for each transaction definition. This operation is mostly for use in testing; use the query service to find users that meet certain criteria and specify the properties that are returned.',
	},
	'core.listUserViews': {
		riskLevel: 'read',
		description:
			'List user views. Returns a collection with a key, ID, and link for each user view. This operation is mostly for use in testing; use the query service to find user views that meet specific criteria and to specify the properties that you want in the response.',
	},
	'core.query': {
		riskLevel: 'read',
		description: 'Query an object. Queries an object for filtered data.',
	},
	'core.updateOperation': {
		riskLevel: 'write',
		description:
			'Update an operation. Updates an existing operation by setting field values.',
	},
	'core.updateSchedule': {
		riskLevel: 'write',
		description:
			'Update a schedule. Updates an existing schedule by setting field values.',
	},
	'core.updateScheduledOperation': {
		riskLevel: 'write',
		description:
			'Update a scheduled operation. Updates an existing scheduled operation by setting field values.',
	},
	'core.updateTxnDefinition': {
		riskLevel: 'destructive',
		description:
			'Update a transaction definition. Updates an existing transaction definition by setting field values.',
	},
	'core.updateUserView': {
		riskLevel: 'destructive',
		description:
			'Update a user view. Updates an existing user view by setting field values. To change one or more `metadata` values and preserve the rest, you must provide the entire `metadata` object, not just the fields you want to change. Any `metadata` fields that you do not include in the request will be reset to their default values.',
	},
	'core.view': {
		riskLevel: 'read',
		description:
			'Execute a view. Requests current data that matches the filter and sort options defined in a system view or user view, modified by any parameters in the request body.',
	},
	'expenses.createElectronicReceipt': {
		riskLevel: 'write',
		description:
			'Create an electronic receipt. Creates a new electronic receipt. Specify a unique electronic receipt ID when creating an electronic receipt unless document sequencing is configured. If document sequencing is configured, then the ID is auto-generated.',
	},
	'expenses.createEmployeeExpense': {
		riskLevel: 'write',
		description:
			'Create an employee expense. Creates a new employee expense. You must specify a unique employee expense ID when creating an employee expense unless document sequencing is configured, in which case the ID is auto-generated. Allowed values for the `state` field are `draft` and `submitted`.',
	},
	'expenses.createEmployeeExpenseAdjustment': {
		riskLevel: 'write',
		description:
			'Create an employee expense adjustment. Creates a new employee expense adjustment. You must specify a unique employee expense ID when creating an employee expense unless document sequencing is configured, in which case the ID is auto-generated.',
	},
	'expenses.createEmployeeExpenseAdjustmentLine': {
		riskLevel: 'write',
		description:
			'Create an employee expense adjustment line. Creates a new employee expense adjustment line.',
	},
	'expenses.createEmployeeExpenseLine': {
		riskLevel: 'write',
		description:
			"Create an employee expense line. Creates a new employee expense line. Note that Sage Intacct doesn't calculate VAT/GST amounts for REST-created tax entries. The tax values you provide, such as `baseTaxAmount`, `txnTaxAmount`, and `taxRate`, are accepted as given.",
	},
	'expenses.createEmployeeExpensePaymentType': {
		riskLevel: 'destructive',
		description:
			'Create an employee expense payment type. Creates a new employee expense payment type.',
	},
	'expenses.createEmployeeExpenseSummary': {
		riskLevel: 'write',
		description:
			'Create an employee expense summary. Creates a new employee expense summary.',
	},
	'expenses.createEmployeeExpenseType': {
		riskLevel: 'write',
		description:
			'Create an employee expense type. Creates a new employee expense type.',
	},
	'expenses.deleteElectronicReceipt': {
		riskLevel: 'destructive',
		description: 'Delete an electronic receipt. Deletes an electronic receipt.',
	},
	'expenses.deleteEmployeeExpense': {
		riskLevel: 'destructive',
		description: 'Delete an employee expense. Deletes an employee expense.',
	},
	'expenses.deleteEmployeeExpenseAdjustment': {
		riskLevel: 'destructive',
		description:
			'Delete an employee expense adjustment. Deletes an employee expense adjustment.',
	},
	'expenses.deleteEmployeeExpenseAdjustmentLine': {
		riskLevel: 'destructive',
		description:
			'Delete an employee expense adjustment line. Deletes an employee expense adjustment line.',
	},
	'expenses.deleteEmployeeExpenseLine': {
		riskLevel: 'destructive',
		description:
			'Delete an employee expense line. Deletes an employee expense line.',
	},
	'expenses.deleteEmployeeExpensePaymentType': {
		riskLevel: 'destructive',
		description:
			'Delete an employee expense payment type. Deletes an employee expense payment type.',
	},
	'expenses.deleteEmployeeExpenseSummary': {
		riskLevel: 'destructive',
		description:
			'Delete an employee expense summary. Deletes an employee expense summary.',
	},
	'expenses.deleteEmployeeExpenseType': {
		riskLevel: 'destructive',
		description:
			'Delete an employee expense type. Deletes an employee expense type.',
	},
	'expenses.getElectronicReceipt': {
		riskLevel: 'read',
		description:
			'Get an electronic receipt. Returns detailed information for a specified electronic receipt.',
	},
	'expenses.getElectronicReceiptLine': {
		riskLevel: 'read',
		description:
			'Get an electronic receipt line. Returns detailed information for a specified electronic receipt line.',
	},
	'expenses.getEmployeeExpense': {
		riskLevel: 'read',
		description:
			'Get an employee expense. Returns detailed information for a specified employee expense.',
	},
	'expenses.getEmployeeExpenseAdjustment': {
		riskLevel: 'read',
		description:
			'Get an employee expense adjustment. Returns detailed information for a specified employee expense adjustment.',
	},
	'expenses.getEmployeeExpenseAdjustmentLine': {
		riskLevel: 'read',
		description:
			'Get an employee expense adjustment line. Returns detailed information for a specified employee expense adjustment line.',
	},
	'expenses.getEmployeeExpenseApprovalRecord': {
		riskLevel: 'read',
		description:
			'Get an employee expense approval record. Returns detailed information for a specified employee expense approval record.',
	},
	'expenses.getEmployeeExpenseLine': {
		riskLevel: 'read',
		description:
			'Get an employee expense line. Returns detailed information for a specified employee expense line.',
	},
	'expenses.getEmployeeExpensePaymentType': {
		riskLevel: 'read',
		description:
			'Get an employee expense payment type. Returns detailed information for a specified employee expense payment type.',
	},
	'expenses.getEmployeeExpenseSummary': {
		riskLevel: 'read',
		description:
			'Get an employee expense summary. Returns detailed information for a specified employee expense summary.',
	},
	'expenses.getEmployeeExpenseTaxEntry': {
		riskLevel: 'read',
		description:
			'Get an employee expense tax entry. Returns detailed information for a specified employee expense tax entry.',
	},
	'expenses.getEmployeeExpenseType': {
		riskLevel: 'read',
		description:
			'Get an employee expense type. Returns detailed information for a specified employee expense type.',
	},
	'expenses.getExpenseToApprove': {
		riskLevel: 'read',
		description:
			'Get an employee expense to approve. Returns detailed information for a specified expense to approve.',
	},
	'expenses.getExpenseToApproveLine': {
		riskLevel: 'read',
		description:
			'Get an approve employee expense line. Returns detailed information for a specified expense to approve line.',
	},
	'expenses.getUnitRate': {
		riskLevel: 'read',
		description:
			'Get a unit rate. Returns detailed information for a specified unit rate.',
	},
	'expenses.listElectronicReceiptLines': {
		riskLevel: 'read',
		description:
			'List electronic receipt lines. Returns a collection with a key, ID, and link for each electronic receipt line.',
	},
	'expenses.listElectronicReceipts': {
		riskLevel: 'read',
		description:
			'List electronic receipts. Returns a collection with a key, ID, and link for each electronic receipt.',
	},
	'expenses.listEmployeeExpenseAdjustmentLines': {
		riskLevel: 'read',
		description:
			'List employee expense adjustment lines. Returns a collection with a key, ID, and link for each employee expense adjustment line.',
	},
	'expenses.listEmployeeExpenseAdjustments': {
		riskLevel: 'read',
		description:
			'List employee expense adjustments. Returns a collection with a key, ID, and link for each employee expense adjustment.',
	},
	'expenses.listEmployeeExpenseApprovalRecords': {
		riskLevel: 'read',
		description:
			'List employee expense approval records. Returns a collection with a key, ID, and link for each employee expense approval record.',
	},
	'expenses.listEmployeeExpenseLines': {
		riskLevel: 'read',
		description:
			'List employee expense lines. Returns a collection with a key, ID, and link for each employee expense line.',
	},
	'expenses.listEmployeeExpensePaymentTypes': {
		riskLevel: 'read',
		description:
			'List employee expense payment types. Returns a collection with a key, ID, and link for each employee expense payment type.',
	},
	'expenses.listEmployeeExpenseSummaries': {
		riskLevel: 'read',
		description:
			'List employee expense summaries. Returns a collection with a key, ID, and link for each expense summary.',
	},
	'expenses.listEmployeeExpenseTaxEntries': {
		riskLevel: 'read',
		description:
			'List employee expense tax entries. Returns a collection with a key, ID, and link for each employee expense tax entry.',
	},
	'expenses.listEmployeeExpenseTypes': {
		riskLevel: 'read',
		description:
			'List employee expense types. Returns a collection with a key, ID, and link for each employee expense type.',
	},
	'expenses.listEmployeeExpenses': {
		riskLevel: 'read',
		description:
			'List employee expenses. Returns a collection with a key, ID, and link for each employee expense.',
	},
	'expenses.listExpenseToApproveLines': {
		riskLevel: 'read',
		description:
			'List employee expense lines to approve. Returns a collection with a key, ID, and link for each expense to approve line.',
	},
	'expenses.listExpenseToApproves': {
		riskLevel: 'read',
		description:
			'List employee expenses to approve. Returns a collection with a key, ID, and link for each expense to approve.',
	},
	'expenses.listUnitRates': {
		riskLevel: 'read',
		description:
			'List unit rates. Returns a collection with a key, ID, and link for each unit rate.',
	},
	'expenses.recallEmployeeExpense': {
		riskLevel: 'write',
		description:
			'Recall an employee expense. Recalls an employee expense that has a state of `submitted`. When recalled, the employee expense transitions to `draft` so that it can be edited and resubmitted for approval.',
	},
	'expenses.reverseEmployeeExpense': {
		riskLevel: 'destructive',
		description:
			'Reverse an employee expense. Reverses an employee expense that has a state of `posted`, `paid`, `partiallyPaid`, `approved`, or `selected`. When reversed, the employee expense transitions to `reversed`. Reversing an employee expense instead of deleting it creates a record for audit trail purposes.',
	},
	'expenses.updateElectronicReceipt': {
		riskLevel: 'write',
		description:
			'Update an electronic receipt. Updates an existing electronic receipt by setting field values.',
	},
	'expenses.updateEmployeeExpense': {
		riskLevel: 'write',
		description:
			'Update an employee expense. Updates an existing employee expense by setting field values. Allowed values for the `state` field are `draft` and `submitted`.',
	},
	'expenses.updateEmployeeExpenseAdjustment': {
		riskLevel: 'write',
		description:
			'Update an employee expense adjustment. Updates an existing employee expense adjustment by setting field values. Allowed values for the `state` field are `draft` and `submitted`.',
	},
	'expenses.updateEmployeeExpenseAdjustmentLine': {
		riskLevel: 'write',
		description:
			'Update an employee expense adjustment line. Updates an existing employee expense adjustment line by setting field values.',
	},
	'expenses.updateEmployeeExpenseLine': {
		riskLevel: 'write',
		description:
			'Update an employee expense line. Updates an existing employee expense line by setting field values.',
	},
	'expenses.updateEmployeeExpensePaymentType': {
		riskLevel: 'destructive',
		description:
			'Update an employee expense payment type. Updates an existing employee expense payment type by setting field values.',
	},
	'expenses.updateEmployeeExpenseSummary': {
		riskLevel: 'write',
		description:
			'Update an employee expense summary. Updates an existing employee expense summary by setting field values.',
	},
	'expenses.updateEmployeeExpenseType': {
		riskLevel: 'write',
		description:
			'Update an employee expense type. Updates an existing employee expense type by setting field values.',
	},
	'fixedAssets.createAsset': {
		riskLevel: 'write',
		description: 'Create an asset. Creates a new asset.',
	},
	'fixedAssets.createAssetClassification': {
		riskLevel: 'write',
		description:
			'Create an asset classification. Creates a new asset classification.',
	},
	'fixedAssets.createAssetDepreciationRule': {
		riskLevel: 'write',
		description:
			'Create an asset depreciation rule. Creates a new asset depreciation rule.',
	},
	'fixedAssets.createClassificationDepreciationRule': {
		riskLevel: 'write',
		description:
			'Create a classification depreciation rule. Creates a new classification depreciation rule.',
	},
	'fixedAssets.createSetup': {
		riskLevel: 'write',
		description: 'Create a setup. Creates a new setup.',
	},
	'fixedAssets.createSetupPostingRule': {
		riskLevel: 'write',
		description:
			'Create a setup posting rule. Creates a new setup posting rule.',
	},
	'fixedAssets.createTransferHistory': {
		riskLevel: 'destructive',
		description: 'Create a transfer history. Creates a new transfer history.',
	},
	'fixedAssets.deleteAsset': {
		riskLevel: 'destructive',
		description:
			'Delete an asset. Deletes an asset. You can delete assets that are in the `readyForReview` state. Assets that are `inService` or `disposed` cannot be deleted.',
	},
	'fixedAssets.deleteAssetClassification': {
		riskLevel: 'destructive',
		description:
			'Delete an asset classification. Deletes an asset classification.',
	},
	'fixedAssets.deleteAssetDepreciationRule': {
		riskLevel: 'destructive',
		description:
			'Delete an asset depreciation rule. Deletes an asset depreciation rule.',
	},
	'fixedAssets.deleteClassificationDepreciationRule': {
		riskLevel: 'destructive',
		description:
			'Delete a classification depreciation rule. Deletes a classification depreciation rule.',
	},
	'fixedAssets.deleteDisposal': {
		riskLevel: 'destructive',
		description:
			'Delete a disposal. Deletes a disposal. You can delete or revert the most recent disposal of an asset, whether it is a partial disposal or a full disposal.',
	},
	'fixedAssets.deleteSetup': {
		riskLevel: 'destructive',
		description: 'Delete a setup. This operation is not supported.',
	},
	'fixedAssets.deleteSetupPostingRule': {
		riskLevel: 'destructive',
		description:
			'Delete a setup posting rule. Deletes a setup posting rule. Before deleting a setup posting rule, ensure that there are no depreciation rules using that posting rule. Edit the depreciation rule on the classification or asset to remove the setup posting rule first.',
	},
	'fixedAssets.deleteTransferHistory': {
		riskLevel: 'destructive',
		description:
			'Delete a transfer history. Deletes a transfer history. You can delete latest transfer history of an asset.',
	},
	'fixedAssets.getAsset': {
		riskLevel: 'read',
		description:
			'Get an asset. Returns detailed information for a specified asset.',
	},
	'fixedAssets.getAssetClassification': {
		riskLevel: 'read',
		description:
			'Get an asset classification. Returns detailed information for a specified asset classification.',
	},
	'fixedAssets.getAssetDepreciationRule': {
		riskLevel: 'read',
		description:
			'Get an asset depreciation rule. Returns detailed information for a specified asset depreciation rule.',
	},
	'fixedAssets.getClassificationDepreciationRule': {
		riskLevel: 'read',
		description:
			'Get a classification depreciation rule. Returns detailed information for a specified classification depreciation rule.',
	},
	'fixedAssets.getDepreciationMethod': {
		riskLevel: 'read',
		description:
			'Get a depreciation method. Returns detailed information for a specified depreciation method.',
	},
	'fixedAssets.getDepreciationSchedule': {
		riskLevel: 'read',
		description:
			'Get a depreciation schedule. Returns detailed information for a specified depreciation schedule.',
	},
	'fixedAssets.getDepreciationScheduleEntry': {
		riskLevel: 'read',
		description:
			'Get a depreciation schedule entry. Returns detailed information for a specified depreciation schedule entry.',
	},
	'fixedAssets.getDisposal': {
		riskLevel: 'read',
		description:
			'Get a disposal. Returns detailed information for a specified disposal.',
	},
	'fixedAssets.getDisposalDepreciationScheduleMap': {
		riskLevel: 'read',
		description: 'Get a disposal depreciation schedule map.',
	},
	'fixedAssets.getSetup': {
		riskLevel: 'read',
		description:
			'Get a setup. Returns detailed information for a specified setup.',
	},
	'fixedAssets.getSetupPostingRule': {
		riskLevel: 'read',
		description:
			'Get a setup posting rule. Returns detailed information for a specified setup posting rule.',
	},
	'fixedAssets.getTransferHistory': {
		riskLevel: 'read',
		description:
			'Get a transfer history. Returns detailed information for a specified transfer history.',
	},
	'fixedAssets.getTransferJournalEntryMap': {
		riskLevel: 'read',
		description:
			'Get a transfer journal entry map. Returns detailed information for a specified transfer journal entry map.',
	},
	'fixedAssets.listAssetClassifications': {
		riskLevel: 'read',
		description:
			'List asset classifications. Returns a collection with a key, ID, and link for each asset classification.',
	},
	'fixedAssets.listAssetDepreciationRules': {
		riskLevel: 'read',
		description:
			'List asset depreciation rules. Returns a collection with a key, ID, and link for each asset depreciation rule.',
	},
	'fixedAssets.listAssets': {
		riskLevel: 'read',
		description:
			'List assets. Returns a collection with a key, ID, and link for each asset.',
	},
	'fixedAssets.listClassificationDepreciationRules': {
		riskLevel: 'read',
		description:
			'List classification depreciation rules. Returns a collection with a key, ID, and link for each classification depreciation rule.',
	},
	'fixedAssets.listDepreciationMethods': {
		riskLevel: 'read',
		description:
			'List depreciation methods. Returns a collection with a key, ID, and link for each depreciation method.',
	},
	'fixedAssets.listDepreciationScheduleEntries': {
		riskLevel: 'read',
		description:
			'List depreciation schedule entries. Returns a collection with a key, ID, and link for each depreciation schedule entry.',
	},
	'fixedAssets.listDepreciationSchedules': {
		riskLevel: 'read',
		description:
			'List depreciation schedules. Returns a collection with a key, ID, and link for each depreciation schedule.',
	},
	'fixedAssets.listDisposalDepreciationScheduleMaps': {
		riskLevel: 'read',
		description: 'List disposal depreciation schedule maps.',
	},
	'fixedAssets.listDisposals': {
		riskLevel: 'read',
		description:
			'List disposals. Returns a collection with a key, ID, and link for each disposal.',
	},
	'fixedAssets.listSetupPostingRules': {
		riskLevel: 'read',
		description:
			'List setup posting rules. Returns a collection with a key, ID, and link for each setup posting rule.',
	},
	'fixedAssets.listSetups': {
		riskLevel: 'read',
		description:
			'List setups. Returns a collection with a key, ID, and link for each setup.',
	},
	'fixedAssets.listTransferHistories': {
		riskLevel: 'read',
		description:
			'List transfer histories. Returns a collection with a key, ID, and link for each transfer operation.',
	},
	'fixedAssets.listTransferJournalEntryMaps': {
		riskLevel: 'read',
		description:
			'List transfer journal entry maps. Returns a collection with a key, ID, and link for each transfer journal entry map.',
	},
	'fixedAssets.updateAsset': {
		riskLevel: 'write',
		description:
			'Update an asset. Updates an existing asset by setting field values. The asset `state` determines which fields of the asset may be edited.',
	},
	'fixedAssets.updateAssetClassification': {
		riskLevel: 'write',
		description:
			'Update an asset classification. Updates an existing asset classification by setting field values.',
	},
	'fixedAssets.updateAssetDepreciationRule': {
		riskLevel: 'write',
		description:
			'Update an asset depreciation rule. Updates an existing asset depreciation rule by setting field values.',
	},
	'fixedAssets.updateClassificationDepreciationRule': {
		riskLevel: 'write',
		description:
			'Update a classification depreciation rule. Updates an existing classification depreciation rule by setting field values.',
	},
	'fixedAssets.updateSetup': {
		riskLevel: 'write',
		description:
			'Update a setup. Updates an existing setup by setting field values.',
	},
	'fixedAssets.updateSetupPostingRule': {
		riskLevel: 'write',
		description:
			'Update a setup posting rule. Updates an existing setup posting rule by setting field values. Before editing a setup posting rule, ensure that there are no depreciation rules using that posting rule.',
	},
	'fixedAssets.updateTransferHistory': {
		riskLevel: 'destructive',
		description:
			'Update a transfer history. Updates an existing transfer history by setting field values.',
	},
	'generalLedger.createAccount': {
		riskLevel: 'write',
		description: 'Create an account. Creates a new account.',
	},
	'generalLedger.createAccountAllocation': {
		riskLevel: 'destructive',
		description:
			'Create an account allocation. Creates a new account allocation.',
	},
	'generalLedger.createAccountAllocationGroup': {
		riskLevel: 'destructive',
		description:
			'Create an account allocation group. Creates a new account allocation group.',
	},
	'generalLedger.createAccountAllocationRun': {
		riskLevel: 'destructive',
		description:
			'Create an account allocation run. Creates a new account allocation run.',
	},
	'generalLedger.createAccountGroup': {
		riskLevel: 'write',
		description: 'Create an account group. Creates a new account group.',
	},
	'generalLedger.createAccountGroupPurpose': {
		riskLevel: 'write',
		description:
			'Create an account group purpose. Creates a new account group purpose.',
	},
	'generalLedger.createAccountNameEntityMap': {
		riskLevel: 'write',
		description:
			'Create an account name entity map. Creates a new account name entity map.',
	},
	'generalLedger.createAccountingSequence': {
		riskLevel: 'write',
		description:
			'Create an accounting sequence. Creates a new accounting sequence.',
	},
	'generalLedger.createAccountingSequenceLine': {
		riskLevel: 'write',
		description:
			'Create an accounting sequence line. Creates a new accounting sequence line.',
	},
	'generalLedger.createAdjustmentJournal': {
		riskLevel: 'write',
		description:
			'Create an adjustment journal. Creates a new adjustment journal.',
	},
	'generalLedger.createBudget': {
		riskLevel: 'write',
		description:
			'Create a budget. Creates a new budget. The API does not compute amounts for calculated budgets, so an `amount` must be provided for each budget detail object.',
	},
	'generalLedger.createGaapAdjustmentJournal': {
		riskLevel: 'write',
		description:
			'Create a GAAP adjustment journal. Creates a new GAAP adjustment journal.',
	},
	'generalLedger.createJournal': {
		riskLevel: 'write',
		description:
			'Create a journal. Creates a new journal. New journals are immediately available for users to enter journal entries through the General Ledger and to configure other applications. For example, you can create a Labor Cost journal for the Projects application.',
	},
	'generalLedger.createJournalEntry': {
		riskLevel: 'destructive',
		description:
			'Create a journal entry. Creates a new journal entry. When creating a journal entry, you can either post it immediately or save it as a draft for review. Draft entries can be updated before posting, but all required information must be provided.',
	},
	'generalLedger.createJournalEntryTxnTemplate': {
		riskLevel: 'destructive',
		description:
			'Create a journal entry transaction template. Creates a new journal entry transaction template.',
	},
	'generalLedger.createRecurringAccountAllocation': {
		riskLevel: 'destructive',
		description:
			'Create a recurring account allocation. Creates a new recurring account allocation.',
	},
	'generalLedger.createRecurringJournalEntry': {
		riskLevel: 'destructive',
		description:
			'Create a recurring journal entry. Creates a new recurring journal entry.',
	},
	'generalLedger.createReportAudience': {
		riskLevel: 'write',
		description: 'Create a report audience. Creates a new report audience.',
	},
	'generalLedger.createReportType': {
		riskLevel: 'write',
		description: 'Create a report type. Creates a new report type.',
	},
	'generalLedger.createReportingAccountSet': {
		riskLevel: 'write',
		description:
			'Create a reporting account set. Creates a new reporting account set.',
	},
	'generalLedger.createReportingPeriod': {
		riskLevel: 'destructive',
		description: 'Create a reporting period. Creates a new reporting period.',
	},
	'generalLedger.createStatisticalAccount': {
		riskLevel: 'write',
		description:
			'Create a statistical account. Creates a new statistical account. Assign a different account range to statistical accounts to prevent them from being grouped with General Ledger accounts inadvertently. Statistical accounts can be consolidated similarly to General Ledger accounts when the company structure includes subsidiaries.',
	},
	'generalLedger.createStatisticalAdjustmentJournal': {
		riskLevel: 'write',
		description:
			'Create a statistical adjustment journal. Creates a new statistical adjustment journal.',
	},
	'generalLedger.createStatisticalJournal': {
		riskLevel: 'write',
		description:
			'Create a statistical journal. Creates a new statistical journal.',
	},
	'generalLedger.createStatisticalJournalEntry': {
		riskLevel: 'destructive',
		description:
			'Create a statistical journal entry. Creates a new statistical journal entry. You can post the entry immediately or save it as a draft for review. Draft entries can be updated before posting, but all required information must be provided to post.',
	},
	'generalLedger.createTaxAdjustmentJournal': {
		riskLevel: 'write',
		description:
			'Create a tax adjustment journal. Creates a new tax adjustment journal.',
	},
	'generalLedger.createTxnAllocationTemplate': {
		riskLevel: 'destructive',
		description:
			'Create a transaction allocation template. Creates a new transaction allocation template. You can include transaction allocation template lines.',
	},
	'generalLedger.createUserDefinedBook': {
		riskLevel: 'destructive',
		description: 'Create a user-defined book. Creates a new user-defined book.',
	},
	'generalLedger.createUserDefinedJournal': {
		riskLevel: 'destructive',
		description:
			'Create a user-defined journal. Creates a new user-defined journal.',
	},
	'generalLedger.deleteAccount': {
		riskLevel: 'destructive',
		description:
			'Delete an account. Deletes an account. You cannot delete an account if the account is used in a book transaction. Deleted accounts cannot be recovered.',
	},
	'generalLedger.deleteAccountAllocation': {
		riskLevel: 'destructive',
		description: 'Delete an account allocation. Deletes an account allocation.',
	},
	'generalLedger.deleteAccountAllocationGroup': {
		riskLevel: 'destructive',
		description:
			'Delete an account allocation group. Deletes an account allocation group.',
	},
	'generalLedger.deleteAccountAllocationRun': {
		riskLevel: 'destructive',
		description:
			'Delete an account allocation run. Deletes an account allocation run.',
	},
	'generalLedger.deleteAccountGroup': {
		riskLevel: 'destructive',
		description: 'Delete an account group. Deletes an account group.',
	},
	'generalLedger.deleteAccountGroupPurpose': {
		riskLevel: 'destructive',
		description:
			'Delete an account group purpose. Deletes an account group purpose.',
	},
	'generalLedger.deleteAccountNameEntityMap': {
		riskLevel: 'destructive',
		description:
			'Delete an account name entity map. Deletes an account name entity map.',
	},
	'generalLedger.deleteAccountingSequence': {
		riskLevel: 'destructive',
		description:
			'Delete an accounting sequence. Deletes an accounting sequence.',
	},
	'generalLedger.deleteAccountingSequenceLine': {
		riskLevel: 'destructive',
		description:
			'Delete an accounting sequence line. Deletes an accounting sequence line.',
	},
	'generalLedger.deleteAdjustmentJournal': {
		riskLevel: 'destructive',
		description:
			'Delete an adjustment journal. Deletes an adjustment journal. You can only delete a journal if there are no transactions in it.',
	},
	'generalLedger.deleteBudget': {
		riskLevel: 'destructive',
		description:
			'Delete a budget. Deletes a budget. You cannot delete the default budget or any budget that is being used by a financial report. Carefully consider the implications before you delete a budget.',
	},
	'generalLedger.deleteFinancialGraph': {
		riskLevel: 'destructive',
		description: 'Delete a financial graph. Deletes a financial graph.',
	},
	'generalLedger.deleteGaapAdjustmentJournal': {
		riskLevel: 'destructive',
		description:
			'Delete a GAAP adjustment journal. Deletes a GAAP adjustment journal. You can only delete a journal if there are no transactions in it.',
	},
	'generalLedger.deleteJournal': {
		riskLevel: 'destructive',
		description:
			'Delete a journal. Deletes a journal. You can delete a journal only if it has no transactions. Deleted journals cannot be recovered.',
	},
	'generalLedger.deleteJournalEntry': {
		riskLevel: 'destructive',
		description: 'Delete a journal entry. Deletes a journal entry.',
	},
	'generalLedger.deleteJournalEntryLine': {
		riskLevel: 'destructive',
		description: 'Delete a journal entry line. Deletes a journal entry line.',
	},
	'generalLedger.deleteJournalEntryTxnTemplate': {
		riskLevel: 'destructive',
		description:
			'Delete a journal entry transaction template. Deletes a journal entry transaction template. A template cannot be deleted if it has been used to create transactions, or if it is a previous version of another template.',
	},
	'generalLedger.deleteJournalEntryTxnTemplateLine': {
		riskLevel: 'destructive',
		description:
			'Delete a journal entry transaction template line. Deletes a journal entry transaction template line. A line cannot be deleted if it is the last remaining line on the template. Templates must have at least one line.',
	},
	'generalLedger.deleteRecurringAccountAllocation': {
		riskLevel: 'destructive',
		description:
			'Delete a recurring account allocation. Deletes a recurring account allocation.',
	},
	'generalLedger.deleteRecurringJournalEntry': {
		riskLevel: 'destructive',
		description:
			'Delete a recurring journal entry. Deletes a recurring journal entry.',
	},
	'generalLedger.deleteRecurringJournalEntryLine': {
		riskLevel: 'destructive',
		description:
			'Delete a recurring journal entry line. Deletes a recurring journal entry line.',
	},
	'generalLedger.deleteReportAudience': {
		riskLevel: 'destructive',
		description: 'Delete a report audience. Deletes a report audience.',
	},
	'generalLedger.deleteReportType': {
		riskLevel: 'destructive',
		description: 'Delete a report type. Deletes a report type.',
	},
	'generalLedger.deleteReportingAccount': {
		riskLevel: 'destructive',
		description: 'Delete a reporting account. Deletes a reporting account.',
	},
	'generalLedger.deleteReportingAccountSet': {
		riskLevel: 'destructive',
		description:
			'Delete a reporting account set. Deletes a reporting account set.',
	},
	'generalLedger.deleteReportingAccountSetPermission': {
		riskLevel: 'destructive',
		description:
			'Delete a reporting account set permission. Deletes a reporting account set permission.',
	},
	'generalLedger.deleteReportingPeriod': {
		riskLevel: 'destructive',
		description: 'Delete a reporting period. Deletes a reporting period.',
	},
	'generalLedger.deleteStatisticalAccount': {
		riskLevel: 'destructive',
		description:
			'Delete a statistical account. Deletes a statistical account. Accounts used in a book transaction cannot be deleted. Deleted accounts cannot be recovered.',
	},
	'generalLedger.deleteStatisticalAdjustmentJournal': {
		riskLevel: 'destructive',
		description:
			'Delete a statistical adjustment journal. Deletes a statistical adjustment journal.',
	},
	'generalLedger.deleteStatisticalJournal': {
		riskLevel: 'destructive',
		description:
			'Delete a statistical journal. Deletes a statistical journal. You can only delete a journal if there are no transactions in it.',
	},
	'generalLedger.deleteStatisticalJournalEntry': {
		riskLevel: 'destructive',
		description:
			'Delete a statistical journal entry. Deletes a statistical journal entry.',
	},
	'generalLedger.deleteTaxAdjustmentJournal': {
		riskLevel: 'destructive',
		description:
			'Delete a tax adjustment journal. Deletes a tax adjustment journal. You can only delete a journal if there are no transactions in it.',
	},
	'generalLedger.deleteTxnAllocationTemplate': {
		riskLevel: 'destructive',
		description:
			'Delete a transaction allocation template. Deletes a transaction allocation template.',
	},
	'generalLedger.deleteUserDefinedBook': {
		riskLevel: 'destructive',
		description:
			'Delete a user-defined book. Deletes a user-defined book. You cannot delete a user-defined book if it is in use.',
	},
	'generalLedger.deleteUserDefinedJournal': {
		riskLevel: 'destructive',
		description:
			'Delete a user-defined journal. Deletes a user-defined journal. You can delete a user-defined journal only if it has no transactions.',
	},
	'generalLedger.getAccount': {
		riskLevel: 'read',
		description:
			'Get an account. Returns detailed information for a specified account.',
	},
	'generalLedger.getAccountAllocation': {
		riskLevel: 'read',
		description:
			'Get an account allocation. Returns detailed information for a specified account allocation.',
	},
	'generalLedger.getAccountAllocationBasis': {
		riskLevel: 'read',
		description:
			'Get an account allocation basis. Returns detailed information for a specified account allocation basis.',
	},
	'generalLedger.getAccountAllocationGroup': {
		riskLevel: 'read',
		description:
			'Get an account allocation group. Returns detailed information for a specified account allocation group.',
	},
	'generalLedger.getAccountAllocationGroupMember': {
		riskLevel: 'read',
		description:
			'Get an account allocation group member. Returns detailed information for a specified account allocation group member.',
	},
	'generalLedger.getAccountAllocationReverse': {
		riskLevel: 'read',
		description:
			'Get an account allocation reversal. Returns detailed information for a specified account allocation reversal.',
	},
	'generalLedger.getAccountAllocationRun': {
		riskLevel: 'read',
		description:
			'Get an account allocation run. Returns detailed information for a specified account allocation run.',
	},
	'generalLedger.getAccountAllocationSource': {
		riskLevel: 'read',
		description:
			'Get an account allocation source. Returns detailed information for a specified account allocation source.',
	},
	'generalLedger.getAccountAllocationTarget': {
		riskLevel: 'read',
		description:
			'Get an account allocation target. Returns detailed information for a specified account allocation target.',
	},
	'generalLedger.getAccountCategory': {
		riskLevel: 'read',
		description:
			'Get an account category. Returns detailed information for a specified account category.',
	},
	'generalLedger.getAccountGroup': {
		riskLevel: 'read',
		description:
			'Get an account group. Returns detailed information for a specified account group.',
	},
	'generalLedger.getAccountGroupCategoryMember': {
		riskLevel: 'read',
		description:
			'Get an account group category member. Returns detailed information for a specified account group category member.',
	},
	'generalLedger.getAccountGroupComputation': {
		riskLevel: 'read',
		description:
			'Get a computation account group. Returns detailed information for a specified computation account group.',
	},
	'generalLedger.getAccountGroupHierarchy': {
		riskLevel: 'read',
		description:
			'Get an account group hierarchy. Returns detailed information for a specified account group hierarchy.',
	},
	'generalLedger.getAccountGroupMap': {
		riskLevel: 'read',
		description:
			'Get an account group map. Returns detailed information for a specified account group map.',
	},
	'generalLedger.getAccountGroupMember': {
		riskLevel: 'read',
		description:
			'Get an account group member. Returns detailed information for a specified account group member.',
	},
	'generalLedger.getAccountGroupPurpose': {
		riskLevel: 'read',
		description:
			'Get an account group purpose. Returns detailed information for a specified account group purpose.',
	},
	'generalLedger.getAccountNameEntityMap': {
		riskLevel: 'read',
		description:
			'Get an account name entity map. Returns detailed information for a specified account name entity map.',
	},
	'generalLedger.getAccountRange': {
		riskLevel: 'read',
		description:
			'Get an account range. Returns detailed information for a specified account range.',
	},
	'generalLedger.getAccountingSequence': {
		riskLevel: 'read',
		description:
			'Get an accounting sequence. Returns detailed information for a specified accounting sequence.',
	},
	'generalLedger.getAccountingSequenceLine': {
		riskLevel: 'read',
		description:
			'Get an accounting sequence line. Returns detailed information for a specified accounting sequence line.',
	},
	'generalLedger.getAdjustmentJournal': {
		riskLevel: 'read',
		description:
			'Get an adjustment journal. Returns detailed information for a specified adjustment journal.',
	},
	'generalLedger.getBudget': {
		riskLevel: 'read',
		description:
			'Get a budget. Returns detailed information for a specified budget.',
	},
	'generalLedger.getBudgetDetail': {
		riskLevel: 'read',
		description:
			'Get a budget detail. Returns detailed information for a specified budget detail.',
	},
	'generalLedger.getFinancialGraph': {
		riskLevel: 'read',
		description:
			'Get a financial graph. Returns detailed information for a specified financial graph.',
	},
	'generalLedger.getGaapAdjustmentJournal': {
		riskLevel: 'read',
		description:
			'Get a GAAP adjustment journal. Returns detailed information for a specified GAAP adjustment journal.',
	},
	'generalLedger.getJournal': {
		riskLevel: 'read',
		description:
			'Get a journal. Returns detailed information for a specified journal.',
	},
	'generalLedger.getJournalEntry': {
		riskLevel: 'read',
		description:
			'Get a journal entry. Returns detailed information for a specified journal entry.',
	},
	'generalLedger.getJournalEntryLine': {
		riskLevel: 'read',
		description:
			'Get a journal entry line. Returns detailed information for a specified journal entry line.',
	},
	'generalLedger.getJournalEntryTaxEntry': {
		riskLevel: 'read',
		description:
			'Get a journal entry tax entry. Returns detailed information for a specified journal entry tax entry.',
	},
	'generalLedger.getJournalEntryTxnTemplate': {
		riskLevel: 'read',
		description:
			'Get a journal entry transaction template. Returns detailed information for a specified journal entry transaction template.',
	},
	'generalLedger.getJournalEntryTxnTemplateLine': {
		riskLevel: 'read',
		description:
			'Get a journal entry transaction template line. Returns detailed information for a specified journal entry transaction template line.',
	},
	'generalLedger.getRecurringAccountAllocation': {
		riskLevel: 'read',
		description:
			'Get a recurring account allocation. Returns detailed information for a specified recurring account allocation.',
	},
	'generalLedger.getRecurringJournalEntry': {
		riskLevel: 'read',
		description:
			'Get a recurring journal entry. Returns detailed information for a specified recurring journal entry.',
	},
	'generalLedger.getRecurringJournalEntryLine': {
		riskLevel: 'read',
		description:
			'Get a recurring journal entry line. Returns detailed information for a specified recurring journal entry line.',
	},
	'generalLedger.getReportAudience': {
		riskLevel: 'read',
		description:
			'Get a report audience. Returns detailed information for a specified report audience.',
	},
	'generalLedger.getReportType': {
		riskLevel: 'read',
		description:
			'Get a report type. Returns detailed information for a specified report type.',
	},
	'generalLedger.getReportingAccount': {
		riskLevel: 'read',
		description:
			'Get a reporting account. Returns detailed information for a specified reporting account.',
	},
	'generalLedger.getReportingAccountMap': {
		riskLevel: 'read',
		description:
			'Get a reporting account map. Returns detailed information for a specified reporting account map.',
	},
	'generalLedger.getReportingAccountSet': {
		riskLevel: 'read',
		description:
			'Get a reporting account set. Returns detailed information for a specified reporting account set.',
	},
	'generalLedger.getReportingAccountSetPermission': {
		riskLevel: 'read',
		description:
			'Get a reporting account set permission. Returns detailed information for a specified reporting account set permission.',
	},
	'generalLedger.getReportingCategory': {
		riskLevel: 'read',
		description:
			'Get a reporting category. Returns detailed information for a specified reporting category.',
	},
	'generalLedger.getReportingPeriod': {
		riskLevel: 'read',
		description:
			'Get a reporting period. Returns detailed information for a specified reporting period.',
	},
	'generalLedger.getStatisticalAccount': {
		riskLevel: 'read',
		description:
			'Get a statistical account. Returns detailed information for a specified statistical account.',
	},
	'generalLedger.getStatisticalAdjustmentJournal': {
		riskLevel: 'read',
		description:
			'Get a statistical adjustment journal. Returns detailed information for a specified statistical adjustment journal.',
	},
	'generalLedger.getStatisticalJournal': {
		riskLevel: 'read',
		description:
			'Get a statistical journal. Returns detailed information for a specified statistical journal.',
	},
	'generalLedger.getStatisticalJournalEntry': {
		riskLevel: 'read',
		description:
			'Get a statistical journal entry. Returns detailed information for a specified statistical journal entry.',
	},
	'generalLedger.getStatisticalJournalEntryLine': {
		riskLevel: 'read',
		description:
			'Get a statistical journal entry line. Returns detailed information for a specified statistical journal entry line.',
	},
	'generalLedger.getTaxAdjustmentJournal': {
		riskLevel: 'read',
		description:
			'Get a tax adjustment journal. Returns detailed information for a specified tax adjustment journal.',
	},
	'generalLedger.getTxnAllocationTemplate': {
		riskLevel: 'read',
		description:
			'Get a transaction allocation template. Returns detailed information for a specified transaction allocation template.',
	},
	'generalLedger.getTxnAllocationTemplateLine': {
		riskLevel: 'read',
		description:
			'Get a transaction allocation template line. Returns detailed information for a specified transaction allocation template line.',
	},
	'generalLedger.getUserDefinedBook': {
		riskLevel: 'read',
		description:
			'Get a user-defined book. Returns detailed information for a specified user-defined book.',
	},
	'generalLedger.getUserDefinedJournal': {
		riskLevel: 'read',
		description:
			'Get a user-defined journal. Returns detailed information for a specified user-defined journal.',
	},
	'generalLedger.listAccountAllocationBasises': {
		riskLevel: 'read',
		description:
			'List account allocation basis objects. Returns a collection with a key, ID, and link for each account allocation basis.',
	},
	'generalLedger.listAccountAllocationGroupMembers': {
		riskLevel: 'read',
		description:
			'List account allocation group members. Returns a collection with a key, ID, and link for each account allocation group member.',
	},
	'generalLedger.listAccountAllocationGroups': {
		riskLevel: 'read',
		description:
			'List account allocation groups. Returns a collection with a key, ID, and link for each account allocation group.',
	},
	'generalLedger.listAccountAllocationReverses': {
		riskLevel: 'read',
		description:
			'List account allocation reversals. Returns a collection with a key, ID, and link for each account allocation reversal.',
	},
	'generalLedger.listAccountAllocationRuns': {
		riskLevel: 'read',
		description:
			'List account allocation runs. Returns a collection with a key, ID, and link for each account allocation run.',
	},
	'generalLedger.listAccountAllocationSources': {
		riskLevel: 'read',
		description:
			'List account allocation sources. Returns a collection with a key, ID, and link for each account allocation source.',
	},
	'generalLedger.listAccountAllocationTargets': {
		riskLevel: 'read',
		description:
			'List account allocation targets. Returns a collection with a key, ID, and link for each account allocation target.',
	},
	'generalLedger.listAccountAllocations': {
		riskLevel: 'read',
		description:
			'List account allocations. Returns a collection with a key, ID, and link for each account allocation.',
	},
	'generalLedger.listAccountCategories': {
		riskLevel: 'read',
		description:
			'List account categories. Returns a collection with a key, ID, and link for each account category.',
	},
	'generalLedger.listAccountGroupCategoryMembers': {
		riskLevel: 'read',
		description:
			'List account group category members. Returns a collection with a key, ID, and link for each account group category member.',
	},
	'generalLedger.listAccountGroupComputations': {
		riskLevel: 'read',
		description:
			'List computation account groups. Returns a collection with a key, ID, and link for each computation account group.',
	},
	'generalLedger.listAccountGroupHierarchies': {
		riskLevel: 'read',
		description:
			'List account group hierarchies. Returns a collection with a key, ID, and link for each account group hierarchy.',
	},
	'generalLedger.listAccountGroupMaps': {
		riskLevel: 'read',
		description:
			'List account group maps. Returns a collection with a key, ID, and link for each account group map.',
	},
	'generalLedger.listAccountGroupMembers': {
		riskLevel: 'read',
		description:
			'List account group members. Returns a collection with a key, ID, and link for each account group member.',
	},
	'generalLedger.listAccountGroupPurposes': {
		riskLevel: 'read',
		description:
			'List account group purposes. Returns a collection with a key, ID, and link for each account group purpose. This operation is mostly for use in testing; use the query service to find objects that meet certain criteria and to specify the properties that are returned.',
	},
	'generalLedger.listAccountGroups': {
		riskLevel: 'read',
		description:
			'List account groups. Returns a collection with a key, ID, and link for each account group.',
	},
	'generalLedger.listAccountNameEntityMaps': {
		riskLevel: 'read',
		description:
			'List account name entity maps. Returns a collection with a key, ID, and link for each account name entity map.',
	},
	'generalLedger.listAccountRanges': {
		riskLevel: 'read',
		description:
			'List account ranges. Returns a collection with a key, ID, and link for each account range.',
	},
	'generalLedger.listAccountingSequenceLines': {
		riskLevel: 'read',
		description:
			'List accounting sequence lines. Returns a collection with a key, ID, and link for each accounting sequence line.',
	},
	'generalLedger.listAccountingSequences': {
		riskLevel: 'read',
		description:
			'List accounting sequences. Returns a collection with a key, ID, and link for each accounting sequence.',
	},
	'generalLedger.listAccounts': {
		riskLevel: 'read',
		description:
			'List accounts. Returns a collection with a key, ID, and link for each account. This operation is mostly for use in testing; use the query service to find objects that meet certain criteria and to specify the properties that are returned.',
	},
	'generalLedger.listAdjustmentJournals': {
		riskLevel: 'read',
		description:
			'List adjustment journals. Returns a collection with a key, ID, and link for each adjustment journal.',
	},
	'generalLedger.listBudgetDetails': {
		riskLevel: 'read',
		description:
			'List budget details. Returns a collection with a key, ID, and link for each budget detail. This operation is mostly for use in testing; use the query service to find objects that meet certain criteria and to specify the properties that are returned.',
	},
	'generalLedger.listBudgets': {
		riskLevel: 'read',
		description:
			'List budgets. Returns a collection with a key, ID, and link for each budget. This operation is mostly for use in testing; use the query service to find objects that meet certain criteria and to specify the properties that are returned.',
	},
	'generalLedger.listFinancialGraphs': {
		riskLevel: 'read',
		description:
			'List financial graphs. Returns a collection with a key, ID, and link for each financial graph.',
	},
	'generalLedger.listGaapAdjustmentJournals': {
		riskLevel: 'read',
		description:
			'List GAAP adjustment journals. Returns a collection with a key, ID, and link for each GAAP adjustment journal.',
	},
	'generalLedger.listJournalEntries': {
		riskLevel: 'read',
		description:
			'List journal entries. Returns a collection with a key, ID, and link for each journal entry.',
	},
	'generalLedger.listJournalEntryLines': {
		riskLevel: 'read',
		description:
			'List journal entry lines. Returns a collection with a key, ID, and link for each journal entry line.',
	},
	'generalLedger.listJournalEntryTaxEntries': {
		riskLevel: 'read',
		description:
			'List journal entry tax entries. Returns a collection with a key, ID, and link for each journal entry tax entry.',
	},
	'generalLedger.listJournalEntryTxnTemplateLines': {
		riskLevel: 'read',
		description:
			'List journal entry transaction template lines. Returns a collection with a key, ID, and link for each journal entry transaction template line.',
	},
	'generalLedger.listJournalEntryTxnTemplates': {
		riskLevel: 'read',
		description:
			'List journal entry transaction templates. Returns a collection with a key, ID, and link for each journal entry transaction template.',
	},
	'generalLedger.listJournals': {
		riskLevel: 'read',
		description:
			'List journals. Returns a collection with a key, ID, and link for each journal. This operation is mostly for use in testing; use the query service to find objects that meet certain criteria and to specify the properties that are returned.',
	},
	'generalLedger.listRecurringAccountAllocations': {
		riskLevel: 'read',
		description:
			'List recurring account allocations. Returns a collection with a key, ID, and link for each recurring account allocation.',
	},
	'generalLedger.listRecurringJournalEntries': {
		riskLevel: 'read',
		description:
			'List recurring journal entries. Returns a collection with a key, ID, and link for each recurring journal entry.',
	},
	'generalLedger.listRecurringJournalEntryLines': {
		riskLevel: 'read',
		description:
			'List recurring journal entry lines. Returns a collection with a key, ID, and link for each recurring journal entry line.',
	},
	'generalLedger.listReportAudiences': {
		riskLevel: 'read',
		description:
			'List report audiences. Returns a collection with a key, ID, and link for each report audience.',
	},
	'generalLedger.listReportTypes': {
		riskLevel: 'read',
		description:
			'List report types. Returns a collection with a key, ID, and link for each report type.',
	},
	'generalLedger.listReportingAccountMaps': {
		riskLevel: 'read',
		description:
			'List reporting account maps. Returns a collection with a key, ID, and link for each reporting account map.',
	},
	'generalLedger.listReportingAccountSetPermissions': {
		riskLevel: 'read',
		description:
			'List reporting account set permissions. Returns a collection with a key, ID, and link for each reporting account set permission.',
	},
	'generalLedger.listReportingAccountSets': {
		riskLevel: 'read',
		description:
			'List reporting account sets. Returns a collection with a key, ID, and link for each reporting account set.',
	},
	'generalLedger.listReportingAccounts': {
		riskLevel: 'read',
		description:
			'List reporting accounts. Returns a collection with a key, ID, and link for each reporting account.',
	},
	'generalLedger.listReportingCategories': {
		riskLevel: 'read',
		description:
			'List reporting categories. Returns a collection with a key, ID, and link for each reporting category.',
	},
	'generalLedger.listReportingPeriods': {
		riskLevel: 'read',
		description:
			'List reporting periods. Returns a collection with a key, ID, and link for each reporting period.',
	},
	'generalLedger.listStatisticalAccounts': {
		riskLevel: 'read',
		description:
			'List statistical accounts. Returns a collection with a key, ID, and link for each statistical account.',
	},
	'generalLedger.listStatisticalAdjustmentJournals': {
		riskLevel: 'read',
		description:
			'List statistical adjustment journals. Returns a collection with a key, ID, and link for each statistical adjustment journal.',
	},
	'generalLedger.listStatisticalJournalEntries': {
		riskLevel: 'read',
		description:
			'List statistical journal entries. Returns a collection with a key, ID, and link for each statistical journal entry.',
	},
	'generalLedger.listStatisticalJournalEntryLines': {
		riskLevel: 'read',
		description:
			'List statistical journal entry lines. Returns a collection with a key, ID, and link for each statistical journal entry line.',
	},
	'generalLedger.listStatisticalJournals': {
		riskLevel: 'read',
		description:
			'List statistical journals. Returns a collection with a key, ID, and link for each statistical journal.',
	},
	'generalLedger.listTaxAdjustmentJournals': {
		riskLevel: 'read',
		description:
			'List tax adjustment journals. Returns a collection with a key, ID, and link for each tax adjustment journal.',
	},
	'generalLedger.listTxnAllocationTemplateLines': {
		riskLevel: 'read',
		description:
			'List transaction allocation template lines. Returns a collection with a key, ID, and link for each transaction allocation template line.',
	},
	'generalLedger.listTxnAllocationTemplates': {
		riskLevel: 'read',
		description:
			'List transaction allocation templates. Returns a collection with a key, ID, and link for each transaction allocation template.',
	},
	'generalLedger.listUserDefinedBooks': {
		riskLevel: 'read',
		description:
			'List user-defined books. Returns a collection with a key, ID, and link for each user-defined book. This operation is mostly for use in testing; use the query service to find objects that meet certain criteria and to specify the properties that are returned.',
	},
	'generalLedger.listUserDefinedJournals': {
		riskLevel: 'read',
		description:
			'List user-defined journals. Returns a collection with a key, ID, and link for each user-defined journal. This operation is mostly for use in testing; use the query service to find objects that meet certain criteria and to specify the properties that are returned.',
	},
	'generalLedger.restartAccountAllocationRun': {
		riskLevel: 'destructive',
		description:
			'Restart an account allocation run. Restarts an `inProgress` account allocation run. When restarted, the account allocation run is set to `queued` and the allocation process starts from the beginning.',
	},
	'generalLedger.updateAccount': {
		riskLevel: 'write',
		description:
			'Update an account. Updates an existing account by setting field values. An account `id` (account number) can only be changed if the General Ledger is configured to allow changes to account numbers and by users who have permission to change financial account numbers.',
	},
	'generalLedger.updateAccountAllocation': {
		riskLevel: 'destructive',
		description:
			'Update an account allocation. Updates an existing account allocation by setting field values.',
	},
	'generalLedger.updateAccountAllocationBasis': {
		riskLevel: 'destructive',
		description:
			'Update an account allocation basis. Updates an existing account allocation basis by setting field values.',
	},
	'generalLedger.updateAccountAllocationGroup': {
		riskLevel: 'destructive',
		description:
			'Update an account allocation group. Updates an existing account allocation group by setting field values.',
	},
	'generalLedger.updateAccountAllocationReverse': {
		riskLevel: 'destructive',
		description:
			'Update an account allocation reversal. Updates an existing account allocation reversal by setting field values.',
	},
	'generalLedger.updateAccountAllocationSource': {
		riskLevel: 'destructive',
		description:
			'Update an account allocation source. Updates an existing account allocation source by setting field values.',
	},
	'generalLedger.updateAccountAllocationTarget': {
		riskLevel: 'destructive',
		description:
			'Update an account allocation target. Updates an existing account allocation target by setting field values.',
	},
	'generalLedger.updateAccountGroup': {
		riskLevel: 'write',
		description:
			'Update an account group. Updates an existing account group by setting field values.',
	},
	'generalLedger.updateAccountGroupPurpose': {
		riskLevel: 'write',
		description:
			'Update an account group purpose. Updates an existing account group purpose by setting field values.',
	},
	'generalLedger.updateAccountNameEntityMap': {
		riskLevel: 'write',
		description:
			'Update an account name entity map. Updates an existing account name entity map by setting field values.',
	},
	'generalLedger.updateAccountingSequence': {
		riskLevel: 'write',
		description:
			'Update an accounting sequence. Updates an existing accounting sequence by setting field values.',
	},
	'generalLedger.updateAccountingSequenceLine': {
		riskLevel: 'write',
		description:
			'Update an accounting sequence line. Updates an existing accounting sequence line by setting field values.',
	},
	'generalLedger.updateAdjustmentJournal': {
		riskLevel: 'write',
		description:
			'Update an adjustment journal. Updates an existing adjustment journal by setting field values.',
	},
	'generalLedger.updateBudget': {
		riskLevel: 'write',
		description:
			'Update a budget. Updates an existing budget by setting field values. You can also update or add associated budget details: To update an existing budget detail, provide the `key` value for the object.',
	},
	'generalLedger.updateGaapAdjustmentJournal': {
		riskLevel: 'write',
		description:
			'Update a GAAP adjustment journal. Updates an existing GAAP adjustment journal by setting field values.',
	},
	'generalLedger.updateJournal': {
		riskLevel: 'write',
		description:
			'Update a journal. Updates an existing journal by setting field values.',
	},
	'generalLedger.updateJournalEntry': {
		riskLevel: 'destructive',
		description:
			'Update a journal entry. Updates an existing journal entry by setting field values. When updating an existing journal entry, you cannot use this operation to change the `state` field.',
	},
	'generalLedger.updateJournalEntryTxnTemplate': {
		riskLevel: 'destructive',
		description:
			'Update a journal entry transaction template. Updates an existing journal entry transaction template by setting field values.',
	},
	'generalLedger.updateRecurringAccountAllocation': {
		riskLevel: 'destructive',
		description:
			'Update a recurring account allocation. Updates an existing recurring account allocation by setting field values.',
	},
	'generalLedger.updateRecurringJournalEntry': {
		riskLevel: 'destructive',
		description:
			'Update a recurring journal entry. Updates an existing recurring journal entry by setting field values.',
	},
	'generalLedger.updateRecurringJournalEntryLine': {
		riskLevel: 'destructive',
		description:
			'Update a recurring journal entry line. Updates an existing recurring journal entry line by setting field values.',
	},
	'generalLedger.updateReportAudience': {
		riskLevel: 'write',
		description:
			'Update a report audience. Updates an existing report audience by setting field values.',
	},
	'generalLedger.updateReportType': {
		riskLevel: 'write',
		description:
			'Update a report type. Updates an existing report type by setting field values.',
	},
	'generalLedger.updateReportingAccountSet': {
		riskLevel: 'write',
		description:
			'Update a reporting account set. Updates an existing reporting account set by setting field values.',
	},
	'generalLedger.updateReportingPeriod': {
		riskLevel: 'destructive',
		description:
			'Update a reporting period. Updates an existing reporting period by setting field values.',
	},
	'generalLedger.updateStatisticalAccount': {
		riskLevel: 'write',
		description:
			'Update a statistical account. Updates an existing statistical account by setting field values.',
	},
	'generalLedger.updateStatisticalAdjustmentJournal': {
		riskLevel: 'write',
		description:
			'Update a statistical adjustment journal. Updates an existing statistical adjustment journal by setting field values.',
	},
	'generalLedger.updateStatisticalJournal': {
		riskLevel: 'write',
		description:
			'Update a statistical journal. Updates an existing statistical journal by setting field values.',
	},
	'generalLedger.updateStatisticalJournalEntry': {
		riskLevel: 'destructive',
		description:
			'Update a statistical journal entry. Updates an existing statistical journal entry by setting field values.',
	},
	'generalLedger.updateTaxAdjustmentJournal': {
		riskLevel: 'write',
		description:
			'Update a tax adjustment journal. Updates an existing tax adjustment journal by setting field values.',
	},
	'generalLedger.updateTxnAllocationTemplate': {
		riskLevel: 'destructive',
		description:
			'Update a transaction allocation template. Updates an existing transaction allocation template by setting field values. This operation can also update transaction allocation template lines.',
	},
	'generalLedger.updateUserDefinedBook': {
		riskLevel: 'destructive',
		description:
			'Update a user-defined book. Updates an existing user-defined book by setting field values.',
	},
	'generalLedger.updateUserDefinedJournal': {
		riskLevel: 'destructive',
		description:
			'Update a user-defined journal. Updates an existing user-defined journal by setting field values.',
	},
	'inventoryControl.createAisle': {
		riskLevel: 'write',
		description: 'Create an aisle. Creates a new aisle.',
	},
	'inventoryControl.createBin': {
		riskLevel: 'write',
		description: 'Create a bin. Creates a new bin.',
	},
	'inventoryControl.createBinFace': {
		riskLevel: 'write',
		description: 'Create a bin face. Creates a new bin face.',
	},
	'inventoryControl.createBinSize': {
		riskLevel: 'write',
		description: 'Create a bin size. Creates a new bin size.',
	},
	'inventoryControl.createCycle': {
		riskLevel: 'write',
		description: 'Create an inventory cycle. Creates a new inventory cycle.',
	},
	'inventoryControl.createCycleCount': {
		riskLevel: 'write',
		description:
			'Create an inventory control cycle count. Creates a new inventory control cycle count.',
	},
	'inventoryControl.createItem': {
		riskLevel: 'write',
		description: 'Create an item. Creates a new item.',
	},
	'inventoryControl.createItemCrossReference': {
		riskLevel: 'write',
		description:
			'Create an item cross reference. Creates a new item cross reference.',
	},
	'inventoryControl.createItemGlGroup': {
		riskLevel: 'write',
		description: 'Create an item GL group. Creates a new item GL group.',
	},
	'inventoryControl.createItemGroup': {
		riskLevel: 'write',
		description: 'Create an item group. Creates a new item group.',
	},
	'inventoryControl.createItemWarehouseInventory': {
		riskLevel: 'write',
		description:
			'Create an item warehouse inventory information object. Creates a new item warehouse inventory information object.',
	},
	'inventoryControl.createItemWarehouseStandardCost': {
		riskLevel: 'write',
		description:
			'Create an item warehouse standard cost object. Creates a new item warehouse standard cost object.',
	},
	'inventoryControl.createItemWarehouseVendor': {
		riskLevel: 'write',
		description:
			'Create an item warehouse vendor. Creates a new item warehouse vendor.',
	},
	'inventoryControl.createKitComponent': {
		riskLevel: 'write',
		description: 'Create a kit component. Creates a new kit component.',
	},
	'inventoryControl.createLandedCostCategory': {
		riskLevel: 'write',
		description:
			'Create a landed cost category. Creates a new landed cost category.',
	},
	'inventoryControl.createLotCategory': {
		riskLevel: 'write',
		description: 'Create a lot category. Creates a new lot category.',
	},
	'inventoryControl.createNamedDocument': {
		riskLevel: 'write',
		description:
			'Create an inventory document. Creates a new Inventory Control document. To create a new inventory document, specify the transaction definition that is the template for the new document as `documentName` in the request URL. To access a list of available transaction definitions, use the list operation of the transaction definition object.',
	},
	'inventoryControl.createPriceList': {
		riskLevel: 'write',
		description: 'Create a price list. Creates a new price list.',
	},
	'inventoryControl.createPriceListEntry': {
		riskLevel: 'write',
		description: 'Create a price list entry. Creates a new price list entry.',
	},
	'inventoryControl.createProductLine': {
		riskLevel: 'write',
		description: 'Create a product line. Creates a new product line.',
	},
	'inventoryControl.createReplenishmentForecast': {
		riskLevel: 'write',
		description:
			'Create a replenishment forecast. Creates a new replenishment forecast. Each item can have one active replenishment forecast.',
	},
	'inventoryControl.createRow': {
		riskLevel: 'write',
		description: 'Create a row. Creates a new row.',
	},
	'inventoryControl.createSerialMask': {
		riskLevel: 'write',
		description:
			'Create a serial mask. Creates a new inventory control serial mask.',
	},
	'inventoryControl.createStockableKitDocument': {
		riskLevel: 'write',
		description:
			'Create a stockable kit document. Creates a new stockable kit document.',
	},
	'inventoryControl.createTotal': {
		riskLevel: 'write',
		description: 'Create an inventory total. Creates a new inventory total.',
	},
	'inventoryControl.createTxnDefinition': {
		riskLevel: 'destructive',
		description:
			'Create an inventory transaction definition. Creates a new inventory transaction definition. Advanced workflows must be enabled to add new transaction definitions.',
	},
	'inventoryControl.createTxnDefinitionCogsGlDetail': {
		riskLevel: 'destructive',
		description:
			'Create an inventory transaction definition COGS GL detail. Creates a new inventory transaction definition COGS GL detail.',
	},
	'inventoryControl.createTxnDefinitionEntityDetail': {
		riskLevel: 'destructive',
		description:
			'Create an inventory transaction definition entity detail. Creates a new inventory transaction definition entity detail.',
	},
	'inventoryControl.createTxnDefinitionSource': {
		riskLevel: 'destructive',
		description:
			'Create an inventory transaction definition source. Creates a new inventory transaction definition source.',
	},
	'inventoryControl.createTxnDefinitionSubtotalDetail': {
		riskLevel: 'destructive',
		description:
			'Create an inventory transaction definition subtotal detail. Creates a new inventory transaction definition subtotal detail.',
	},
	'inventoryControl.createTxnDefinitionTotalDetail': {
		riskLevel: 'destructive',
		description:
			'Create an inventory transaction definition total detail. Creates a new inventory transaction definition total detail.',
	},
	'inventoryControl.createUnitOfMeasure': {
		riskLevel: 'write',
		description:
			'Create a unit of measure. Create one or more custom units of measure within an existing unit of measure group.',
	},
	'inventoryControl.createUnitOfMeasureGroup': {
		riskLevel: 'write',
		description:
			'Create a unit of measure group. Creates a new custom unit of measure group.',
	},
	'inventoryControl.createValuationMaintenance': {
		riskLevel: 'write',
		description:
			'Create a valuation maintenance object. Creates a new valuation maintenance object. If not specified, the valuation maintenance `action` will default to `analyze`, and the `valuationFilters` will default to all items in all warehouses for all cost methods.',
	},
	'inventoryControl.createWarehouse': {
		riskLevel: 'write',
		description:
			'Create a warehouse. Creates a new warehouse. For a warehouse hierarchy, create the parent warehouses before adding child warehouses.',
	},
	'inventoryControl.createWarehouseGroup': {
		riskLevel: 'write',
		description: 'Create a warehouse group. Creates a new warehouse group.',
	},
	'inventoryControl.createWarehouseTransfer': {
		riskLevel: 'destructive',
		description:
			'Create a warehouse transfer. Creates a new warehouse transfer. Fields required to create a warehouse transfer depend on the type of transfer, `immediate` or `inTransit`. And lines within the transfer must include one or more matched pair with one outgoing and one incoming line.',
	},
	'inventoryControl.createZone': {
		riskLevel: 'write',
		description: 'Create a zone. Creates a new zone.',
	},
	'inventoryControl.deleteAisle': {
		riskLevel: 'destructive',
		description:
			'Delete an aisle. Deletes an aisle. You can delete an aisle if it is not being used and you no longer need it. Deleted aisles cannot be recovered.',
	},
	'inventoryControl.deleteBin': {
		riskLevel: 'destructive',
		description:
			'Delete a bin. Deletes a bin. You can delete a bin if it is not being used and you no longer need it.',
	},
	'inventoryControl.deleteBinFace': {
		riskLevel: 'destructive',
		description: 'Delete a bin face. Deletes a bin face.',
	},
	'inventoryControl.deleteBinSize': {
		riskLevel: 'destructive',
		description:
			'Delete a bin size. Deletes a bin size. You can delete a bin size if it is not being used and you no longer need it.',
	},
	'inventoryControl.deleteCycle': {
		riskLevel: 'destructive',
		description: 'Delete an inventory cycle. Deletes an inventory cycle.',
	},
	'inventoryControl.deleteCycleCount': {
		riskLevel: 'destructive',
		description:
			'Delete an inventory control cycle count. Deletes an inventory control cycle count.',
	},
	'inventoryControl.deleteCycleCountLine': {
		riskLevel: 'destructive',
		description:
			'Delete an inventory control cycle count line. Deletes an inventory control cycle count line.',
	},
	'inventoryControl.deleteItem': {
		riskLevel: 'destructive',
		description: 'Delete an item. Deletes an item.',
	},
	'inventoryControl.deleteItemCrossReference': {
		riskLevel: 'destructive',
		description:
			"Delete an item cross reference. Deletes an item cross reference. An item cross reference can be deleted if it hasn't been used in a transaction. Deleting an item cross reference removes it from the system so that it cannot be recovered.",
	},
	'inventoryControl.deleteItemGlGroup': {
		riskLevel: 'destructive',
		description:
			'Delete an item GL group. Deletes a item GL group. An item GL group can be deleted if it has not been used by any transactions or assigned to any items.',
	},
	'inventoryControl.deleteItemGroup': {
		riskLevel: 'destructive',
		description:
			'Delete an item group. Deletes an item group. An item group can be deleted if it is not being used for reporting.',
	},
	'inventoryControl.deleteItemWarehouseInventory': {
		riskLevel: 'destructive',
		description:
			'Delete item warehouse inventory information. Deletes an item warehouse inventory information object.',
	},
	'inventoryControl.deleteItemWarehouseStandardCost': {
		riskLevel: 'destructive',
		description:
			'Delete an item warehouse standard cost object. Deletes an item warehouse standard cost object.',
	},
	'inventoryControl.deleteItemWarehouseVendor': {
		riskLevel: 'destructive',
		description:
			'Delete an item warehouse vendor. Deletes an item warehouse vendor.',
	},
	'inventoryControl.deleteKitComponent': {
		riskLevel: 'destructive',
		description: 'Delete a kit component. Deletes a kit component.',
	},
	'inventoryControl.deleteLandedCostCategory': {
		riskLevel: 'destructive',
		description:
			'Delete a landed cost category. Deletes a landed cost category. You can delete a landed cost category only if it has not been used in a transaction. If you no longer want to use a landed cost category and cannot delete it because it has been used in a transaction, you can deactivate it by changing its `status` to `inactive` using the PATCH operation.',
	},
	'inventoryControl.deleteLotCategory': {
		riskLevel: 'destructive',
		description: 'Delete a lot category. Deletes a lot category.',
	},
	'inventoryControl.deleteNamedDocument': {
		riskLevel: 'destructive',
		description:
			'Delete an inventory document. Deletes an Inventory Control document. In most cases draft documents can be deleted, but several factors determine whether an inventory document can be deleted. See Edit inventory transactions in the Sage Intacct Help Center for more information.',
	},
	'inventoryControl.deletePriceList': {
		riskLevel: 'destructive',
		description: 'Delete a price list. Deletes an inventory price list.',
	},
	'inventoryControl.deletePriceListEntry': {
		riskLevel: 'destructive',
		description: 'Delete a price list entry. Deletes a price list entry.',
	},
	'inventoryControl.deleteProductLine': {
		riskLevel: 'destructive',
		description: 'Delete a Product line. Deletes a product line.',
	},
	'inventoryControl.deleteReplenishmentForecast': {
		riskLevel: 'destructive',
		description:
			'Delete a replenishment forecast. Deletes a replenishment forecast. You can delete a forecast if its `forecastStatus` is `inactive`.',
	},
	'inventoryControl.deleteReplenishmentForecastLine': {
		riskLevel: 'destructive',
		description:
			'Delete a replenishment forecast line. Deletes a replenishment forecast line.',
	},
	'inventoryControl.deleteRow': {
		riskLevel: 'destructive',
		description:
			'Delete a row. Deletes a row. You can delete a row if it is not being used and you no longer need it. Deleted rows cannot be recovered.',
	},
	'inventoryControl.deleteSerialMask': {
		riskLevel: 'destructive',
		description:
			'Delete a serial mask. Deletes an inventory control serial mask.',
	},
	'inventoryControl.deleteStockableKitDocument': {
		riskLevel: 'destructive',
		description:
			'Delete a stockable kit document. Deletes a stockable kit document.',
	},
	'inventoryControl.deleteTotal': {
		riskLevel: 'destructive',
		description:
			'Delete an inventory total. Deletes an inventory total. Only user-defined inventory totals can be deleted.',
	},
	'inventoryControl.deleteTxnDefinition': {
		riskLevel: 'destructive',
		description:
			'Delete an inventory transaction definition. Deletes an inventory transaction definition.',
	},
	'inventoryControl.deleteTxnDefinitionCogsGlDetail': {
		riskLevel: 'destructive',
		description:
			'Delete an inventory transaction definition COGS GL detail. Deletes an inventory transaction definition COGS GL detail.',
	},
	'inventoryControl.deleteTxnDefinitionEntityDetail': {
		riskLevel: 'destructive',
		description:
			'Delete an inventory transaction definition entity detail. Deletes an inventory transaction definition entity detail.',
	},
	'inventoryControl.deleteTxnDefinitionSource': {
		riskLevel: 'destructive',
		description:
			'Delete an inventory transaction definition source. Deletes an inventory transaction definition source.',
	},
	'inventoryControl.deleteTxnDefinitionSubtotalDetail': {
		riskLevel: 'destructive',
		description:
			'Delete an inventory transaction definition subtotal detail. Deletes an inventory transaction definition subtotal detail.',
	},
	'inventoryControl.deleteTxnDefinitionTotalDetail': {
		riskLevel: 'destructive',
		description:
			'Delete an inventory transaction definition total detail. Deletes an inventory transaction definition total detail.',
	},
	'inventoryControl.deleteUnitOfMeasure': {
		riskLevel: 'destructive',
		description:
			'Delete a unit of measure. Deletes a unit of measure. Units of measure that are provided with Sage Intacct and included in default unit of measure groups such as Time, Area, and Count cannot be deleted. Only custom units of measure that are not in use can be deleted.',
	},
	'inventoryControl.deleteUnitOfMeasureGroup': {
		riskLevel: 'destructive',
		description:
			'Delete a unit of measure group. Deletes a unit of measure group. Unit of measure groups that come with Sage Intacct such as Length,Time, Area, and Count cannot be deleted. Only custom unit of measure groups that are not in use can be deleted.',
	},
	'inventoryControl.deleteValuationMaintenance': {
		riskLevel: 'destructive',
		description:
			'Delete a valuation maintenance object. Deletes a valuation maintenance object.',
	},
	'inventoryControl.deleteWarehouse': {
		riskLevel: 'destructive',
		description: 'Delete a warehouse. Deletes a warehouse.',
	},
	'inventoryControl.deleteWarehouseGroup': {
		riskLevel: 'destructive',
		description:
			'Delete a warehouse group. Deletes a warehouse group. A warehouse group can be deleted if it is not being used for reporting.',
	},
	'inventoryControl.deleteWarehouseTransfer': {
		riskLevel: 'destructive',
		description:
			'Delete a warehouse transfer. Deletes a warehouse transfer. Warehouse transfers that are in `draft` or `inTransit` state can be deleted. And, warehouse transfers that are in `posted` state can be deleted if the inventory that was transferred still exists at the destination warehouse.',
	},
	'inventoryControl.deleteZone': {
		riskLevel: 'destructive',
		description:
			'Delete a zone. Deletes a zone. You can delete a zone if it is not being used and you no longer need it. Deleted zones cannot be recovered.',
	},
	'inventoryControl.getAisle': {
		riskLevel: 'read',
		description:
			'Get an aisle. Returns detailed information for a specified aisle.',
	},
	'inventoryControl.getBin': {
		riskLevel: 'read',
		description: 'Get a bin. Returns detailed information for a specified bin.',
	},
	'inventoryControl.getBinFace': {
		riskLevel: 'read',
		description:
			'Get a bin face. Returns detailed information for a specified bin face.',
	},
	'inventoryControl.getBinSize': {
		riskLevel: 'read',
		description:
			'Get a bin size. Returns detailed information for a specified bin size.',
	},
	'inventoryControl.getCycle': {
		riskLevel: 'read',
		description:
			'Get an inventory cycle. Returns detailed information for a specified inventory cycle.',
	},
	'inventoryControl.getCycleCount': {
		riskLevel: 'read',
		description:
			'Get an inventory control cycle count. Returns detailed information for a specified inventory control cycle count.',
	},
	'inventoryControl.getCycleCountLine': {
		riskLevel: 'read',
		description:
			'Get an inventory control cycle count line. Returns detailed information for a specified inventory control cycle count line.',
	},
	'inventoryControl.getDocument': {
		riskLevel: 'read',
		description:
			'Get an inventory document. Returns detailed information for a specified Inventory Control document.',
	},
	'inventoryControl.getDocumentHistory': {
		riskLevel: 'read',
		description:
			'Get an inventory document history. Returns detailed information for a specified inventory document history object.',
	},
	'inventoryControl.getDocumentLine': {
		riskLevel: 'read',
		description:
			'Get an inventory document line. Returns detailed information for a specified Inventory Control document line.',
	},
	'inventoryControl.getDocumentLineDetail': {
		riskLevel: 'read',
		description:
			'Get an inventory document line detail object. Returns detailed information for a specified inventory document line detail object.',
	},
	'inventoryControl.getDocumentLineSuppliesDetail': {
		riskLevel: 'read',
		description:
			'Get a document line supplies detail. Returns detailed information for a specified document line supplies detail object.',
	},
	'inventoryControl.getDocumentSubtotal': {
		riskLevel: 'read',
		description:
			'Get an inventory document subtotal. Returns detailed information for a specified inventory document subtotal.',
	},
	'inventoryControl.getItem': {
		riskLevel: 'read',
		description:
			'Get an item. Returns detailed information for a specified item.',
	},
	'inventoryControl.getItemCrossReference': {
		riskLevel: 'read',
		description:
			'Get an item cross reference. Returns detailed information for a specified item cross reference.',
	},
	'inventoryControl.getItemGlGroup': {
		riskLevel: 'read',
		description:
			'Get an item GL group. Returns detailed information for a specified item GL group.',
	},
	'inventoryControl.getItemGroup': {
		riskLevel: 'read',
		description:
			'Get an item group. Returns detailed information for a specified item group.',
	},
	'inventoryControl.getItemLandedCost': {
		riskLevel: 'read',
		description:
			'Get an item landed cost. Returns detailed information for a specified item landed cost.',
	},
	'inventoryControl.getItemVendor': {
		riskLevel: 'read',
		description:
			'Get an item vendor. Returns detailed information for a specified item vendor.',
	},
	'inventoryControl.getItemWarehouseAvailableInventory': {
		riskLevel: 'read',
		description:
			'Get an item warehouse available inventory object. Returns detailed information for a specified item warehouse available inventory object.',
	},
	'inventoryControl.getItemWarehouseInventory': {
		riskLevel: 'read',
		description:
			'Get item warehouse inventory information. Returns detailed information for a specified item warehouse inventory object.',
	},
	'inventoryControl.getItemWarehouseStandardCost': {
		riskLevel: 'read',
		description:
			'Get an item warehouse standard cost object. Returns detailed information for a specified item warehouse standard cost object.',
	},
	'inventoryControl.getItemWarehouseVendor': {
		riskLevel: 'read',
		description:
			'Get an item warehouse vendor. Returns detailed information for a specified item warehouse vendor.',
	},
	'inventoryControl.getKitComponent': {
		riskLevel: 'read',
		description:
			'Get a kit component. Returns detailed information for a specified kit component.',
	},
	'inventoryControl.getLandedCostCategory': {
		riskLevel: 'read',
		description:
			'Get a landed cost category. Returns detailed information for a specified landed cost category.',
	},
	'inventoryControl.getLotCategory': {
		riskLevel: 'read',
		description:
			'Get a lot category. Returns detailed information for a specified lot category.',
	},
	'inventoryControl.getNamedDocument': {
		riskLevel: 'read',
		description:
			'Get a named inventory document. Returns detailed information for a specified Inventory Control document. For example, to return details about an inventory document that uses the Inventory Transfer In transaction definition as a template, specify `Inventory Transfer In` for the `documentName` in the request URL.',
	},
	'inventoryControl.getNamedDocumentLine': {
		riskLevel: 'read',
		description:
			'Get a line in a named inventory document. Returns detailed information for a specified Inventory Control document line. For example, to get a line within a document that is based on the Inventory Transfer In transaction definition, specify `Inventory Transfer In` as the `documentName` in the request URL.',
	},
	'inventoryControl.getPostingSummary': {
		riskLevel: 'read',
		description:
			'Get a posting summary. Returns detailed information for a specified posting summary.',
	},
	'inventoryControl.getPriceList': {
		riskLevel: 'read',
		description:
			'Get a price list. Returns detailed information for a specified price list.',
	},
	'inventoryControl.getPriceListEntry': {
		riskLevel: 'read',
		description:
			'Get a price list entry. Returns detailed information for a specified price list entry.',
	},
	'inventoryControl.getProductLine': {
		riskLevel: 'read',
		description:
			'Get a product line. Returns detailed information for a specified product line.',
	},
	'inventoryControl.getReplenishmentForecast': {
		riskLevel: 'read',
		description:
			'Get a replenishment forecast. Returns detailed information for a specified replenishment forecast.',
	},
	'inventoryControl.getReplenishmentForecastLine': {
		riskLevel: 'read',
		description:
			'Get a replenishment forecast line. Returns detailed information for a specified replenishment forecast line.',
	},
	'inventoryControl.getReplenishmentRun': {
		riskLevel: 'read',
		description:
			'Get a replenishment run. Returns detailed information for a specified replenishment run.',
	},
	'inventoryControl.getReplenishmentRunLine': {
		riskLevel: 'read',
		description:
			'Get a replenishment run line. Returns detailed information for a specified replenishment run line.',
	},
	'inventoryControl.getRow': {
		riskLevel: 'read',
		description: 'Get a row. Returns detailed information for a specified row.',
	},
	'inventoryControl.getSerialMask': {
		riskLevel: 'read',
		description:
			'Get a serial mask. Returns detailed information for a specified inventory control serial mask.',
	},
	'inventoryControl.getStockableKitDocument': {
		riskLevel: 'read',
		description:
			'Get a stockable kit document. Returns detailed information for a specified stockable kit document.',
	},
	'inventoryControl.getStockableKitDocumentLine': {
		riskLevel: 'read',
		description:
			'Get a stockable kit document line. Returns detailed information for a specified stockable kit document line.',
	},
	'inventoryControl.getSuppliesDocument': {
		riskLevel: 'read',
		description:
			'Get a supplies document. Returns detailed information for a specified supplies document.',
	},
	'inventoryControl.getSuppliesDocumentDetail': {
		riskLevel: 'read',
		description:
			'Get a supplies document detail. Returns detailed information for a specified supplies document detail object.',
	},
	'inventoryControl.getTotal': {
		riskLevel: 'read',
		description:
			'Get an inventory total. Returns detailed information for a specified inventory total.',
	},
	'inventoryControl.getTxnDefinition': {
		riskLevel: 'read',
		description:
			'Get an inventory transaction definition. Returns detailed information for a specified inventory transaction definition.',
	},
	'inventoryControl.getTxnDefinitionCogsGlDetail': {
		riskLevel: 'read',
		description:
			'Get an inventory transaction definition COGS GL detail. Returns detailed information for a specified inventory transaction definition COGS GL detail.',
	},
	'inventoryControl.getTxnDefinitionEntityDetail': {
		riskLevel: 'read',
		description:
			'Get an inventory transaction definition entity detail. Returns detailed information for a specified inventory transaction definition entity detail.',
	},
	'inventoryControl.getTxnDefinitionSource': {
		riskLevel: 'read',
		description:
			'Get an inventory transaction definition source. Returns detailed information for a specified inventory transaction definition source.',
	},
	'inventoryControl.getTxnDefinitionSubtotalDetail': {
		riskLevel: 'read',
		description:
			'Get an inventory transaction definition subtotal detail. Returns detailed information for a specified inventory transaction definition subtotal detail.',
	},
	'inventoryControl.getTxnDefinitionTotalDetail': {
		riskLevel: 'read',
		description:
			'Get an inventory transaction definition total detail. Returns detailed information for a specified inventory transaction definition total detail.',
	},
	'inventoryControl.getUnitOfMeasure': {
		riskLevel: 'read',
		description:
			'Get a unit of measure. Returns detailed information for a specified unit of measure.',
	},
	'inventoryControl.getUnitOfMeasureGroup': {
		riskLevel: 'read',
		description:
			'Get a unit of measure group. Returns detailed information for a specified unit of measure group.',
	},
	'inventoryControl.getValuationMaintenance': {
		riskLevel: 'read',
		description:
			'Get a valuation maintenance object. Returns detailed information for a specified valuation maintenance object.',
	},
	'inventoryControl.getWarehouse': {
		riskLevel: 'read',
		description:
			'Get a warehouse. Returns detailed information for a specified warehouse.',
	},
	'inventoryControl.getWarehouseGroup': {
		riskLevel: 'read',
		description:
			'Get a warehouse group. Returns detailed information for a specified warehouse group.',
	},
	'inventoryControl.getWarehouseTransfer': {
		riskLevel: 'read',
		description:
			'Get a warehouse transfer. Returns detailed information for a specified warehouse transfer.',
	},
	'inventoryControl.getWarehouseTransferLine': {
		riskLevel: 'read',
		description:
			'Get a warehouse transfer line. Returns detailed information for a specified warehouse transfer line.',
	},
	'inventoryControl.getZone': {
		riskLevel: 'read',
		description:
			'Get a zone. Returns detailed information for a specified zone.',
	},
	'inventoryControl.listAisles': {
		riskLevel: 'read',
		description:
			'List aisles. Returns up to 100 object references from the collection with a key, ID, and link for each aisle.',
	},
	'inventoryControl.listBinFaces': {
		riskLevel: 'read',
		description:
			'List bin faces. Returns up to 100 object references from the collection with a key, ID, and link for each bin face.',
	},
	'inventoryControl.listBinSizes': {
		riskLevel: 'read',
		description:
			'List all bin sizes. Returns up to 100 object references from the collection with a key, ID, and link for each bin size.',
	},
	'inventoryControl.listBins': {
		riskLevel: 'read',
		description:
			'List bins. Returns up to 100 objects from the collection with a key, ID, and link for each bin.',
	},
	'inventoryControl.listCycleCountLines': {
		riskLevel: 'read',
		description:
			'List inventory control cycle count lines. Returns a collection with a key, ID, and link for each inventory control cycle count line.',
	},
	'inventoryControl.listCycleCounts': {
		riskLevel: 'read',
		description:
			'List inventory control cycle counts. Returns a collection with a key, ID, and link for each inventory control cycle count.',
	},
	'inventoryControl.listCycles': {
		riskLevel: 'read',
		description:
			'List inventory cycles. Returns a collection with a key, ID, and link for each inventory cycle.',
	},
	'inventoryControl.listDocumentHistories': {
		riskLevel: 'read',
		description:
			'List inventory document histories. Returns a collection with a key, ID, and link for each inventory document history object.',
	},
	'inventoryControl.listDocumentLineDetails': {
		riskLevel: 'read',
		description:
			'List inventory document line details. Returns a collection with a key, ID, and link for each inventory document line detail object.',
	},
	'inventoryControl.listDocumentLineSuppliesDetails': {
		riskLevel: 'read',
		description:
			'List document line supplies details. Returns a collection with a key, ID, and link for each document line supplies detail object.',
	},
	'inventoryControl.listDocumentLines': {
		riskLevel: 'read',
		description:
			'List inventory document lines. Returns a collection with a key, ID, and link for each Inventory Control document line.',
	},
	'inventoryControl.listDocumentSubtotals': {
		riskLevel: 'read',
		description:
			'List inventory document subtotals. Returns a collection with a key, ID, and link for each inventory document subtotal.',
	},
	'inventoryControl.listDocuments': {
		riskLevel: 'read',
		description:
			'List inventory documents. Returns a collection with a key, ID, and link for each inventory document.',
	},
	'inventoryControl.listItemCrossReferences': {
		riskLevel: 'read',
		description:
			'List item cross references. Returns a collection with a key, ID, and link for each item cross reference.',
	},
	'inventoryControl.listItemGlGroups': {
		riskLevel: 'read',
		description:
			'List item GL groups. Returns up to 100 object references from the collection with a key, ID, and link for each item GL group.',
	},
	'inventoryControl.listItemGroups': {
		riskLevel: 'read',
		description:
			'List item group objects. Returns up to 100 item group references from the collection with a key, ID, and link for each item group.',
	},
	'inventoryControl.listItemLandedCosts': {
		riskLevel: 'read',
		description:
			'List item landed costs. Returns a collection with a key, ID, and link for each item landed cost.',
	},
	'inventoryControl.listItemVendors': {
		riskLevel: 'read',
		description:
			'List item vendors. Returns a collection with a key, ID, and link for each item vendor.',
	},
	'inventoryControl.listItemWarehouseAvailableInventories': {
		riskLevel: 'read',
		description:
			'List item warehouse available inventories. Returns a collection with a key, ID, and link for each item warehouse available inventory object.',
	},
	'inventoryControl.listItemWarehouseInventories': {
		riskLevel: 'read',
		description:
			'List item warehouse inventory information objects. Returns a collection with a key, ID, and link for each item warehouse inventory information object.',
	},
	'inventoryControl.listItemWarehouseStandardCosts': {
		riskLevel: 'read',
		description:
			'List item warehouse standard cost objects. Returns a collection with a key, ID, and link for each item warehouse standard cost.',
	},
	'inventoryControl.listItemWarehouseVendors': {
		riskLevel: 'read',
		description:
			'List item warehouse vendors. Returns a collection with a key, ID, and link for each item warehouse vendor. This operation is mostly for use in testing; use the query service to find item warehouse vendors that meet certain criteria and to specify the properties that you want in the response.',
	},
	'inventoryControl.listItems': {
		riskLevel: 'read',
		description:
			'List items. Returns up to 100 object references from the collection with a key, ID, and link for each item.',
	},
	'inventoryControl.listKitComponents': {
		riskLevel: 'read',
		description:
			'List kit components. Returns a collection with a key, ID, and link for each kit component. This operation is mostly for use in testing; use the query service to find kit components that meet certain criteria and to specify the properties that you want in the response.',
	},
	'inventoryControl.listLandedCostCategories': {
		riskLevel: 'read',
		description:
			'List landed cost categories. Returns a collection with a key, ID, and link for each landed cost category.',
	},
	'inventoryControl.listLotCategories': {
		riskLevel: 'read',
		description:
			'List lot categories. Returns a collection with a key, ID, and link for each lot category.',
	},
	'inventoryControl.listNamedDocumentLines': {
		riskLevel: 'read',
		description:
			'List lines for named inventory documents. Returns a collection with a key, ID, and link for each Inventory Control document line that exists in inventory documents with the specified name. For example, to list all lines within documents that are based on the Inventory Receipt transaction definition, specify `Inventory Receipt` as the `documentName` in the request URL.',
	},
	'inventoryControl.listNamedDocuments': {
		riskLevel: 'read',
		description:
			'List named inventory documents. Returns a collection with a key, ID, and link for each inventory document with the specified name. For example, to list all documents that are based on the Inventory Receipt transaction definition, specify `Inventory Receipt` as the `documentName` in the request URL.',
	},
	'inventoryControl.listPostingSummaries': {
		riskLevel: 'read',
		description:
			'List posting summaries. Returns a collection with a key, ID, and link for each posting summary.',
	},
	'inventoryControl.listPriceListEntries': {
		riskLevel: 'read',
		description:
			'List price list entries. Returns a collection with a key, ID, and link for each price list entry.',
	},
	'inventoryControl.listPriceLists': {
		riskLevel: 'read',
		description:
			'List price lists. Returns a collection with a key, ID, and link for each price list.',
	},
	'inventoryControl.listProductLines': {
		riskLevel: 'read',
		description:
			'List product lines. Returns up to 100 object references from the collection with a key, ID, and link for each product line.',
	},
	'inventoryControl.listReplenishmentForecastLines': {
		riskLevel: 'read',
		description:
			'List replenishment forecast lines. Returns a collection with a key, ID, and link for each replenishment forecast line.',
	},
	'inventoryControl.listReplenishmentForecasts': {
		riskLevel: 'read',
		description:
			'List replenishment forecasts. Returns a collection with a key, ID, and link for each replenishment forecast.',
	},
	'inventoryControl.listReplenishmentRunLines': {
		riskLevel: 'read',
		description:
			'List replenishment run lines. Returns a collection with a key, ID, and link for each replenishment run line.',
	},
	'inventoryControl.listReplenishmentRuns': {
		riskLevel: 'read',
		description:
			'List replenishment runs. Returns a collection with a key, ID, and link for each replenishment run.',
	},
	'inventoryControl.listRows': {
		riskLevel: 'read',
		description:
			'List rows. Returns up to 100 object references from the collection with a key, ID, and link for each row.',
	},
	'inventoryControl.listSerialMasks': {
		riskLevel: 'read',
		description:
			'List serial masks. Returns a collection with a key, ID, and link for each inventory control serial mask.',
	},
	'inventoryControl.listStockableKitDocumentLines': {
		riskLevel: 'read',
		description:
			'List stockable kit document lines. Returns a collection with a key, ID, and link for each stockable kit document line.',
	},
	'inventoryControl.listStockableKitDocuments': {
		riskLevel: 'read',
		description:
			'List stockable kit documents. Returns a collection with a key, ID, and link for each stockable kit document.',
	},
	'inventoryControl.listSuppliesDocumentDetails': {
		riskLevel: 'read',
		description:
			'List supplies document details. Returns a collection with a key, ID, and link for each supplies document detail.',
	},
	'inventoryControl.listSuppliesDocuments': {
		riskLevel: 'read',
		description:
			'List supplies documents. Returns a collection with a key, ID, and link for each supplies document.',
	},
	'inventoryControl.listTotals': {
		riskLevel: 'read',
		description:
			'List inventory totals. Returns a collection with a key, ID, and link for each inventory total.',
	},
	'inventoryControl.listTxnDefinitionCogsGlDetails': {
		riskLevel: 'read',
		description:
			'List inventory transaction definition COGS GL details. Returns a collection with a key, ID, and link for each inventory transaction definition COGS GL detail.',
	},
	'inventoryControl.listTxnDefinitionEntityDetails': {
		riskLevel: 'read',
		description:
			'List inventory transaction definition entity details. Returns a collection with a key, ID, and link for each inventory transaction definition entity detail.',
	},
	'inventoryControl.listTxnDefinitionSources': {
		riskLevel: 'read',
		description:
			'List inventory transaction definition sources. Returns a collection with a key, ID, and link for each inventory transaction definition source.',
	},
	'inventoryControl.listTxnDefinitionSubtotalDetails': {
		riskLevel: 'read',
		description:
			'List inventory transaction definition subtotal details. Returns a collection with a key, ID, and link for each inventory transaction definition subtotal detail.',
	},
	'inventoryControl.listTxnDefinitionTotalDetails': {
		riskLevel: 'read',
		description:
			'List inventory transaction definition total details. Returns a collection with a key, ID, and link for each inventory transaction definition total detail.',
	},
	'inventoryControl.listTxnDefinitions': {
		riskLevel: 'read',
		description:
			'List inventory transaction definitions. Returns a collection with a key, ID, and link for each inventory transaction definition.',
	},
	'inventoryControl.listUnitOfMeasureGroups': {
		riskLevel: 'read',
		description:
			'List all unit of measure groups. Returns up to 100 object references from the collection with a key, ID, and link for each unit of measure group.',
	},
	'inventoryControl.listUnitOfMeasures': {
		riskLevel: 'read',
		description:
			'List unit of measure objects. Returns a collection with a key, ID, and link for each unit of measure.',
	},
	'inventoryControl.listValuationMaintenances': {
		riskLevel: 'read',
		description:
			'List valuation maintenance objects. Returns a collection with a key, ID, and link for each valuation maintenance object.',
	},
	'inventoryControl.listWarehouseGroups': {
		riskLevel: 'read',
		description:
			'List warehouse groups. Returns a collection with a key, ID, and link for each warehouse group.',
	},
	'inventoryControl.listWarehouseTransferLines': {
		riskLevel: 'read',
		description:
			'List warehouse transfer lines. Returns a collection with a key, ID, and link for each warehouse transfer line.',
	},
	'inventoryControl.listWarehouseTransfers': {
		riskLevel: 'read',
		description:
			'List warehouse transfers. Returns a collection with a key, ID, and link for each warehouse transfer.',
	},
	'inventoryControl.listWarehouses': {
		riskLevel: 'read',
		description:
			'List warehouses. Returns up to 100 object references from the collection with a key, ID, and link for each warehouse.',
	},
	'inventoryControl.listZones': {
		riskLevel: 'read',
		description:
			'List zones. Returns up to 100 object references from the collection with a key, ID, and link for each zone.',
	},
	'inventoryControl.updateAisle': {
		riskLevel: 'write',
		description:
			'Update an aisle. Updates an existing aisle by setting field values.',
	},
	'inventoryControl.updateBin': {
		riskLevel: 'write',
		description:
			'Update a bin. Updates an existing bin by setting field values.',
	},
	'inventoryControl.updateBinFace': {
		riskLevel: 'write',
		description:
			'Update a bin face. Updates an existing bin face by setting field values.',
	},
	'inventoryControl.updateBinSize': {
		riskLevel: 'write',
		description:
			'Update a bin size. Updates an existing bin size by setting field values.',
	},
	'inventoryControl.updateCycle': {
		riskLevel: 'write',
		description:
			'Update an inventory cycle. Updates an existing inventory cycle by setting field values. The cycle ID cannot be modified.',
	},
	'inventoryControl.updateCycleCount': {
		riskLevel: 'write',
		description:
			'Update an inventory control cycle count. Updates an existing inventory control cycle count by setting field values.',
	},
	'inventoryControl.updateItem': {
		riskLevel: 'write',
		description:
			'Update an item. Updates an existing item by setting field values.',
	},
	'inventoryControl.updateItemCrossReference': {
		riskLevel: 'write',
		description:
			'Update an item cross reference. Updates an existing item cross reference by setting field values.',
	},
	'inventoryControl.updateItemGlGroup': {
		riskLevel: 'write',
		description:
			'Update an item GL group. Updates an existing item GL group by setting field values.',
	},
	'inventoryControl.updateItemGroup': {
		riskLevel: 'write',
		description:
			'Update an item group. Updates an existing item group by setting field values.',
	},
	'inventoryControl.updateItemWarehouseInventory': {
		riskLevel: 'write',
		description:
			'Update item warehouse inventory information. Updates an existing item warehouse inventory information object by setting field values.',
	},
	'inventoryControl.updateItemWarehouseStandardCost': {
		riskLevel: 'write',
		description:
			'Update an item warehouse standard cost object. Updates an existing item warehouse standard cost object by setting field values.',
	},
	'inventoryControl.updateItemWarehouseVendor': {
		riskLevel: 'write',
		description:
			'Update an item warehouse vendor. Updates an existing item warehouse vendor by setting field values.',
	},
	'inventoryControl.updateKitComponent': {
		riskLevel: 'write',
		description:
			'Update a kit component. Updates an existing kit component by setting field values.',
	},
	'inventoryControl.updateLandedCostCategory': {
		riskLevel: 'write',
		description:
			'Update a landed cost category. Updates an existing landed cost category by setting field values. After a landed cost category has been used in a transaction, its distribution method cannot be changed.',
	},
	'inventoryControl.updateLotCategory': {
		riskLevel: 'write',
		description:
			'Update a lot category. Updates an existing lot category by setting field values.',
	},
	'inventoryControl.updateNamedDocument': {
		riskLevel: 'write',
		description:
			'Update an inventory document. Updates an existing Inventory Control document by setting field values. With Edit permissions to Inventory Control transactions, most details for a transaction that has a state of Draft or Pending can be edited.',
	},
	'inventoryControl.updatePriceList': {
		riskLevel: 'write',
		description:
			'Update a price list. Updates an existing price list by setting field values.',
	},
	'inventoryControl.updatePriceListEntry': {
		riskLevel: 'write',
		description:
			'Update a price list entry. Updates an existing price list entry by setting field values.',
	},
	'inventoryControl.updateProductLine': {
		riskLevel: 'write',
		description:
			'Update a product line. Updates an existing product line by setting field values.',
	},
	'inventoryControl.updateReplenishmentForecast': {
		riskLevel: 'write',
		description:
			'Update a replenishment forecast. Updates an existing replenishment forecast by setting field values.',
	},
	'inventoryControl.updateRow': {
		riskLevel: 'write',
		description:
			'Update a row. Updates an existing row by setting field values.',
	},
	'inventoryControl.updateSerialMask': {
		riskLevel: 'write',
		description:
			'Update a serial mask. Updates an existing inventory control serial mask by setting field values.',
	},
	'inventoryControl.updateStockableKitDocument': {
		riskLevel: 'write',
		description:
			'Update a stockable kit document. Updates an existing stockable kit document by setting field values.',
	},
	'inventoryControl.updateTotal': {
		riskLevel: 'write',
		description:
			'Update an inventory total. Updates an existing inventory total by setting field values. User-defined totals can be edited, but only the status of preset inventory totals can be edited.',
	},
	'inventoryControl.updateTxnDefinition': {
		riskLevel: 'destructive',
		description:
			'Update an inventory transaction definition. Updates an existing inventory transaction definition by setting field values. Advanced workflows must be enabled to edit transaction definitions.',
	},
	'inventoryControl.updateTxnDefinitionCogsGlDetail': {
		riskLevel: 'destructive',
		description:
			'Update an inventory transaction definition COGS GL detail. Updates an existing inventory transaction definition COGS GL detail by setting field values.',
	},
	'inventoryControl.updateTxnDefinitionEntityDetail': {
		riskLevel: 'destructive',
		description:
			'Update an inventory transaction definition entity detail. Updates an existing inventory transaction definition entity detail by setting field values.',
	},
	'inventoryControl.updateTxnDefinitionSource': {
		riskLevel: 'destructive',
		description:
			'Update an inventory transaction definition source. Updates an existing inventory transaction definition source by setting field values.',
	},
	'inventoryControl.updateTxnDefinitionSubtotalDetail': {
		riskLevel: 'destructive',
		description:
			'Update an inventory transaction definition subtotal detail. Updates an existing inventory transaction definition subtotal detail by setting field values.',
	},
	'inventoryControl.updateTxnDefinitionTotalDetail': {
		riskLevel: 'destructive',
		description:
			'Update an inventory transaction definition total detail. Updates an existing inventory transaction definition total detail by setting field values.',
	},
	'inventoryControl.updateUnitOfMeasure': {
		riskLevel: 'write',
		description:
			'Update a unit of measure. Updates an existing custom unit of measure by setting field values. Units of measure already in use cannot be modified.',
	},
	'inventoryControl.updateUnitOfMeasureGroup': {
		riskLevel: 'write',
		description:
			'Update a unit of measure group. Updates an existing unit of measure group by setting field values.',
	},
	'inventoryControl.updateWarehouse': {
		riskLevel: 'write',
		description:
			'Update a warehouse. Updates an existing warehouse by setting field values.',
	},
	'inventoryControl.updateWarehouseGroup': {
		riskLevel: 'write',
		description:
			'Update a warehouse group. Updates an existing warehouse group by setting field values.',
	},
	'inventoryControl.updateWarehouseTransfer': {
		riskLevel: 'destructive',
		description:
			'Update a warehouse transfer. Updates an existing warehouse transfer by setting field values. Any field not provided remains unchanged. For `inTransit` transfers, edit the transfer when the inventory arrives at the destination warehouse to increase ONHAND quantities and value.',
	},
	'inventoryControl.updateZone': {
		riskLevel: 'write',
		description:
			'Update a zone. Updates an existing zone by setting field values.',
	},
	'orderEntry.createCustomerGlGroup': {
		riskLevel: 'write',
		description: 'Create a customer GL group. Creates a new customer GL group.',
	},
	'orderEntry.createNamedDocument': {
		riskLevel: 'write',
		description:
			'Create an Order Entry document. Creates a new Order Entry document. To create a new document, specify the transaction definition that is the template for the new document as `documentName` in the request URL. When creating a new document, the field `state` must be set to one of these values: `pending`, `draft`, or `submitted`.',
	},
	'orderEntry.createNamedDocumentLine': {
		riskLevel: 'write',
		description:
			'Create a document line. Creates a new Order Entry document line.',
	},
	'orderEntry.createNamedRecurringDocument': {
		riskLevel: 'write',
		description:
			'Create a recurring document. Creates a new recurring document. To create a new recurring document, specify the transaction definition that is the template for the new document as `documentName` in the request URL. To access a list of available transaction definitions, use the list operation of the transaction definition object.',
	},
	'orderEntry.createPriceList': {
		riskLevel: 'write',
		description: 'Create a price list. Creates a new order entry price list.',
	},
	'orderEntry.createPriceListEntry': {
		riskLevel: 'write',
		description:
			'Create a price list entry. Creates a new price list entry. When creating a price list entry, include an `item` or a `productLine`, but not both. Specify an `employee` only when defining a billing rate for a company subscribed to Projects and Time and Expenses.',
	},
	'orderEntry.createPriceListEntryTier': {
		riskLevel: 'write',
		description:
			'Create a price list entry tier. Creates a new price list entry tier.',
	},
	'orderEntry.createPriceSchedule': {
		riskLevel: 'write',
		description:
			'Create a price schedule. Creates a new order entry price schedule.',
	},
	'orderEntry.createRecurringSchedule': {
		riskLevel: 'write',
		description:
			'Create a recurring schedule. Creates a new recurring schedule.',
	},
	'orderEntry.createRenewalTemplate': {
		riskLevel: 'write',
		description: 'Create a renewal template. Creates a new renewal template.',
	},
	'orderEntry.createSubtotalTemplate': {
		riskLevel: 'write',
		description:
			'Create a subtotal template. Creates a new order entry subtotal template.',
	},
	'orderEntry.createSubtotalTemplateLine': {
		riskLevel: 'write',
		description:
			'Create a subtotal template line. Creates a new subtotal template line.',
	},
	'orderEntry.createTxnDefinition': {
		riskLevel: 'destructive',
		description:
			'Create a transaction definition. Creates a new order entry transaction definition. Advanced workflows must be enabled to add new transaction definitions. See Order Entry transaction definitions in the Sage Intacct Help Center for more information.',
	},
	'orderEntry.createTxnDefinitionEntitySettingDetail': {
		riskLevel: 'destructive',
		description:
			'Create a transaction definition entity detail object. Creates a new transaction definition entity detail object.',
	},
	'orderEntry.createTxnDefinitionInventoryTotalDetail': {
		riskLevel: 'destructive',
		description:
			'Create a transaction definition inventory total detail object. Creates a new transaction definition inventory total detail object.',
	},
	'orderEntry.createTxnDefinitionSourceDocumentDetail': {
		riskLevel: 'destructive',
		description:
			'Create a transaction definition source document detail object. Creates a new transaction definition source document detail object.',
	},
	'orderEntry.createTxnDefinitionSubtotalDetail': {
		riskLevel: 'destructive',
		description:
			'Create a transaction definition subtotal detail object. Creates a new transaction definition subtotal detail object.',
	},
	'orderEntry.deleteCustomerGlGroup': {
		riskLevel: 'destructive',
		description:
			'Delete a customer GL group. Deletes a customer GL group. Customer GL groups can be deleted if they are not used by any transaction or are not assigned to any customers. Deleting a customer GL group removes it from the system.',
	},
	'orderEntry.deleteNamedDocument': {
		riskLevel: 'destructive',
		description:
			'Delete an Order Entry document. Deletes an Order Entry document. Several factors determine whether an Order Entry document can be deleted. See Order Entry transactions in the Sage Intacct Help Center for more information.',
	},
	'orderEntry.deleteNamedDocumentLine': {
		riskLevel: 'destructive',
		description: 'Delete a document line. Deletes a document line.',
	},
	'orderEntry.deleteNamedRecurringDocument': {
		riskLevel: 'destructive',
		description: 'Delete a recurring document. Deletes a recurring document.',
	},
	'orderEntry.deletePriceList': {
		riskLevel: 'destructive',
		description:
			'Delete a price list. Deletes an order entry price list. A price list can be deleted if it has not been assigned to any objects. This removes the price list and all of its associated price list entries from the system.',
	},
	'orderEntry.deletePriceListEntry': {
		riskLevel: 'destructive',
		description:
			'Delete a price list entry. Deletes a price list entry. A price list entry can be deleted if it has not been used by any transactions. This removes the price list entry from the system.',
	},
	'orderEntry.deletePriceListEntryTier': {
		riskLevel: 'destructive',
		description:
			'Delete a price list entry tier. Deletes a price list entry tier.',
	},
	'orderEntry.deletePriceSchedule': {
		riskLevel: 'destructive',
		description:
			'Delete a price schedule. Deletes an order entry price schedule.',
	},
	'orderEntry.deleteRecurringDocumentLine': {
		riskLevel: 'destructive',
		description:
			'Delete a recurring document line. Deletes a recurring document line.',
	},
	'orderEntry.deleteRecurringSchedule': {
		riskLevel: 'destructive',
		description:
			'Delete a recurring schedule. Deletes a recurring schedule. If your company is in a multi-entity organization, you can only delete a recurring schedule if you are in the level of the multi-entity structure where the recurring schedule was created.',
	},
	'orderEntry.deleteRenewalTemplate': {
		riskLevel: 'destructive',
		description:
			'Delete a renewal template. Deletes a renewal template. You can delete a renewal template if it has not been used by any sales transactions. This removes the template from Sage Intacct.',
	},
	'orderEntry.deleteSubtotalTemplate': {
		riskLevel: 'destructive',
		description:
			'Delete a subtotal template. Deletes an order entry subtotal template.',
	},
	'orderEntry.deleteSubtotalTemplateLine': {
		riskLevel: 'destructive',
		description:
			'Delete a subtotal template line. Deletes a subtotal template line.',
	},
	'orderEntry.deleteTxnBuyToOrderPreference': {
		riskLevel: 'destructive',
		description:
			'Delete a transaction buy to order preference. Deletes a transaction buy to order preference.',
	},
	'orderEntry.deleteTxnDefinition': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a transaction definition. Deletes a transaction definition. You can delete a transaction definition when it is no longer needed or relevant. Deleting a transaction definition is irreversible.',
	},
	'orderEntry.deleteTxnDefinitionAdditionalGlDetail': {
		riskLevel: 'destructive',
		description:
			'Delete an additional GL detail object. Deletes an additional GL detail object.',
	},
	'orderEntry.deleteTxnDefinitionArDirectGlDetail': {
		riskLevel: 'destructive',
		description:
			'Delete an Accounts Receivable or direct GL account detail object. Delete a transaction definition Accounts Receivable or direct GL account detail object.',
	},
	'orderEntry.deleteTxnDefinitionCogsGlDetail': {
		riskLevel: 'destructive',
		description:
			'Delete a transaction definition COGS detail object. Deletes a transaction definition COGS detail object.',
	},
	'orderEntry.deleteTxnDefinitionEntitySettingDetail': {
		riskLevel: 'destructive',
		description:
			'Delete a transaction definition entity detail object. Deletes a transaction definition entity detail object.',
	},
	'orderEntry.deleteTxnDefinitionInventoryTotalDetail': {
		riskLevel: 'destructive',
		description:
			'Delete a transaction definition inventory total detail object. Deletes a transaction definition inventory total detail object.',
	},
	'orderEntry.deleteTxnDefinitionSourceDocumentDetail': {
		riskLevel: 'destructive',
		description:
			'Delete a transaction definition source document detail object. Deletes a transaction definition source document detail object.',
	},
	'orderEntry.deleteTxnDefinitionSubtotalDetail': {
		riskLevel: 'destructive',
		description:
			'Delete a transaction definition subtotal detail object. Deletes a transaction definition subtotal detail object.',
	},
	'orderEntry.deleteTxnDropShipPreference': {
		riskLevel: 'destructive',
		description:
			'Delete a transaction drop ship preference. Deletes a transaction drop ship preference.',
	},
	'orderEntry.generatePdfDocument': {
		riskLevel: 'read',
		description:
			'Generate a PDF of a document. This workflow enables you to generate a PDF of an Order Entry document. The response includes a download link for the generated PDF.',
	},
	'orderEntry.getCustomerGlGroup': {
		riskLevel: 'read',
		description:
			'Get a customer GL group. Returns detailed information for a specified customer GL group.',
	},
	'orderEntry.getDocument': {
		riskLevel: 'read',
		description:
			'Get an Order Entry document. Returns detailed information for a specified Order Entry document.',
	},
	'orderEntry.getDocumentConfigurationPreference': {
		riskLevel: 'read',
		description:
			'Get a document configuration preference. Returns detailed information for a specified document configuration preference.',
	},
	'orderEntry.getDocumentHistory': {
		riskLevel: 'read',
		description:
			'Get a document history. Returns detailed information for a specified Order Entry document history.',
	},
	'orderEntry.getDocumentLine': {
		riskLevel: 'read',
		description:
			'Get a document line. Returns detailed information for a specified Order Entry document line.',
	},
	'orderEntry.getDocumentLineDetail': {
		riskLevel: 'read',
		description:
			'Get a document line detail object. Returns detailed information for a specified Order Entry document line detail object.',
	},
	'orderEntry.getDocumentLineSubtotal': {
		riskLevel: 'read',
		description:
			'Get a document line subtotal. Returns detailed information for a specified document line subtotal.',
	},
	'orderEntry.getDocumentSubtotal': {
		riskLevel: 'read',
		description:
			'Get a document subtotal. Returns detailed information for a specified Order Entry document subtotal.',
	},
	'orderEntry.getNamedDocument': {
		riskLevel: 'read',
		description:
			'Get a named Order Entry document. Returns detailed information for a specified Order Entry document. For example, to return details about an order entry document that uses the Sales Invoice transaction definition as a template, specify `Sales Invoice` for the `documentName` in the request URL.',
	},
	'orderEntry.getNamedDocumentLine': {
		riskLevel: 'read',
		description:
			'Get a line in a named document. Returns detailed information for a specified document line. For example, to get a line within a document that is based on the Sales Invoice transaction definition, specify `Sales Invoice` for the `documentName` in the request URL.',
	},
	'orderEntry.getNamedRecurringDocument': {
		riskLevel: 'read',
		description:
			'Get a named recurring document. Returns detailed information for a specified recurring document. For example, to return details about an order entry document that uses the Sales Invoice transaction definition as a template, specify `Sales Invoice` for the `documentName` in the request URL.',
	},
	'orderEntry.getPriceList': {
		riskLevel: 'read',
		description:
			'Get a price list. Returns detailed information for a specified order entry price list.',
	},
	'orderEntry.getPriceListEntry': {
		riskLevel: 'read',
		description:
			'Get a price list entry. Returns detailed information for a specified price list entry.',
	},
	'orderEntry.getPriceListEntryTier': {
		riskLevel: 'read',
		description:
			'Get a price list entry tier. Returns detailed information for a specified price list entry tier.',
	},
	'orderEntry.getPriceSchedule': {
		riskLevel: 'read',
		description:
			'Get a price schedule. Returns detailed information for a specified order entry price schedule.',
	},
	'orderEntry.getRecurringDocument': {
		riskLevel: 'read',
		description:
			'Get a recurring document. Returns detailed information for a specified recurring document.',
	},
	'orderEntry.getRecurringDocumentLine': {
		riskLevel: 'read',
		description:
			'Get a recurring document line. Returns detailed information for a specified recurring document line.',
	},
	'orderEntry.getRecurringDocumentSubtotal': {
		riskLevel: 'read',
		description:
			'Get a recurring document subtotal. Returns detailed information for a specified recurring document subtotal.',
	},
	'orderEntry.getRecurringSchedule': {
		riskLevel: 'read',
		description:
			'Get a recurring schedule. Returns detailed information for a specified recurring schedule.',
	},
	'orderEntry.getRenewalTemplate': {
		riskLevel: 'read',
		description:
			'Get a renewal template. Returns detailed information for a specified renewal template.',
	},
	'orderEntry.getSubtotalTemplate': {
		riskLevel: 'read',
		description:
			'Get a subtotal template. Returns detailed information for a specified order entry subtotal template.',
	},
	'orderEntry.getSubtotalTemplateLine': {
		riskLevel: 'read',
		description:
			'Get a subtotal template line. Returns detailed information for a specified subtotal template line.',
	},
	'orderEntry.getTxnBuyToOrderPreference': {
		riskLevel: 'read',
		description:
			'Get a transaction buy to order preference. Returns detailed information for a specified transaction buy to order preference.',
	},
	'orderEntry.getTxnDefinition': {
		riskLevel: 'read',
		description:
			'Get a transaction definition. Returns detailed information for a specified transaction definition.',
	},
	'orderEntry.getTxnDefinitionAdditionalGlDetail': {
		riskLevel: 'read',
		description:
			'Get an additional GL detail object. Returns detailed information for a specified transaction definition additional GL detail object.',
	},
	'orderEntry.getTxnDefinitionArDirectGlDetail': {
		riskLevel: 'read',
		description:
			'Get an Accounts Receivable or direct GL account detail object. Returns detailed information for a specified transaction definition Accounts Receivable or direct GL account detail object.',
	},
	'orderEntry.getTxnDefinitionCogsGlDetail': {
		riskLevel: 'read',
		description:
			'Get a transaction definition COGS detail object. Returns detailed information for a specified transaction definition COGS detail object.',
	},
	'orderEntry.getTxnDefinitionEntitySettingDetail': {
		riskLevel: 'read',
		description:
			'Get a transaction definition entity detail object. Returns detailed information for a specified transaction definition entity detail object.',
	},
	'orderEntry.getTxnDefinitionInventoryTotalDetail': {
		riskLevel: 'read',
		description:
			'Get a transaction definition inventory total detail object. Returns detailed information for a specified transaction definition inventory total detail object.',
	},
	'orderEntry.getTxnDefinitionSourceDocumentDetail': {
		riskLevel: 'read',
		description:
			'Get a transaction definition source document detail object. Returns detailed information for a specified transaction definition source document detail object.',
	},
	'orderEntry.getTxnDefinitionSubtotalDetail': {
		riskLevel: 'read',
		description:
			'Get a transaction definition subtotal detail object. Returns detailed information for a specified transaction definition subtotal detail object.',
	},
	'orderEntry.getTxnDropShipPreference': {
		riskLevel: 'read',
		description:
			'Get a transaction drop ship preference. Returns detailed information for a specified transaction drop ship preference.',
	},
	'orderEntry.listCustomerGlGroups': {
		riskLevel: 'read',
		description:
			'List customer GL groups. Returns a collection with a key, ID, and link for each customer GL group.',
	},
	'orderEntry.listDocumentConfigurationPreferences': {
		riskLevel: 'read',
		description:
			'List document configuration preferences. Returns a collection with a key, ID, and link for each document configuration preference.',
	},
	'orderEntry.listDocumentHistories': {
		riskLevel: 'read',
		description:
			'List document histories. Returns a collection with a key, ID, and link for each Order Entry document history.',
	},
	'orderEntry.listDocumentLineDetails': {
		riskLevel: 'read',
		description:
			'List document line detail objects. Returns a collection with a key, ID, and link for each Order Entry document line detail object.',
	},
	'orderEntry.listDocumentLineSubtotals': {
		riskLevel: 'read',
		description:
			'List document line subtotals. Returns a collection with a key, ID, and link for each document line subtotal.',
	},
	'orderEntry.listDocumentLines': {
		riskLevel: 'read',
		description:
			'List document lines. Returns a collection with a key, ID, and link for each Order Entry document line.',
	},
	'orderEntry.listDocumentSubtotals': {
		riskLevel: 'read',
		description:
			'List document subtotals. Returns a collection with a key, ID, and link for each Order Entry document subtotal.',
	},
	'orderEntry.listDocuments': {
		riskLevel: 'read',
		description:
			'List Order Entry documents. Returns a collection with a key, ID, and link for each order entry document.',
	},
	'orderEntry.listNamedDocumentLines': {
		riskLevel: 'read',
		description:
			'List lines for named documents. Returns a collection with a key, ID, and link for each line that exists in documents with the specified name. For example, to list all lines within documents that are based on the Sales Invoice transaction definition, specify `Sales Invoice` as the `documentName` in the request URL.',
	},
	'orderEntry.listNamedDocuments': {
		riskLevel: 'read',
		description:
			'List named Order Entry documents. Returns a collection with a key, ID, and link for each Order Entry document with the specified name. For example, to list all documents that are based on the Sales Invoice transaction definition, specify `Sales Invoice` as the `documentName` in the request URL.',
	},
	'orderEntry.listNamedRecurringDocuments': {
		riskLevel: 'read',
		description:
			'List named recurring documents. Returns a collection with a key, ID, and link for each recurring document with the specified name. For example, to list all recurring documents that are based on the Sales Invoice transaction definition, specify `Sales Invoice` as the `documentName` in the request URL.',
	},
	'orderEntry.listPriceListEntries': {
		riskLevel: 'read',
		description:
			'List price list entries. Returns a collection with a key, ID, and link for each price list entry.',
	},
	'orderEntry.listPriceListEntryTiers': {
		riskLevel: 'read',
		description:
			'List price list entry tiers. Returns a collection with a key, ID, and link for each price list entry tier.',
	},
	'orderEntry.listPriceLists': {
		riskLevel: 'read',
		description:
			'List price lists. Returns up to 100 object references from the collection with a key, ID, and link for each order entry price list.',
	},
	'orderEntry.listPriceSchedules': {
		riskLevel: 'read',
		description:
			'List price schedules. Returns a collection with a key, ID, and link for each order entry price schedule.',
	},
	'orderEntry.listRecurringDocumentLines': {
		riskLevel: 'read',
		description:
			'List recurring document lines. Returns a collection with a key, ID, and link for each recurring document line.',
	},
	'orderEntry.listRecurringDocumentSubtotals': {
		riskLevel: 'read',
		description:
			'List recurring document subtotals. Returns a collection with a key, ID, and link for each recurring document subtotal.',
	},
	'orderEntry.listRecurringDocuments': {
		riskLevel: 'read',
		description:
			'List recurring documents. Returns a collection with a key, ID, and link for each recurring document.',
	},
	'orderEntry.listRecurringSchedules': {
		riskLevel: 'read',
		description:
			'List recurring schedule. Returns a collection with a key, ID, and link for each recurring schedule.',
	},
	'orderEntry.listRenewalTemplates': {
		riskLevel: 'read',
		description:
			'List renewal templates. Returns a collection with a key, ID, and link for each renewal template.',
	},
	'orderEntry.listSubtotalTemplateLines': {
		riskLevel: 'read',
		description:
			'List subtotal template lines. Returns a collection with a key, ID, and link for each subtotal template line.',
	},
	'orderEntry.listSubtotalTemplates': {
		riskLevel: 'read',
		description:
			'List subtotal templates. Returns a collection with a key, ID, and link for each order entry subtotal template.',
	},
	'orderEntry.listTxnBuyToOrderPreferences': {
		riskLevel: 'read',
		description:
			'List transaction buy to order preferences. Returns a collection with a key, ID, and link for each transaction buy to order preference.',
	},
	'orderEntry.listTxnDefinitionAdditionalGlDetails': {
		riskLevel: 'read',
		description:
			'List additional GL detail objects. Returns a collection with a key, ID, and link for each transaction definition additional GL detail object.',
	},
	'orderEntry.listTxnDefinitionArDirectGlDetails': {
		riskLevel: 'read',
		description:
			'List Accounts Receivable or direct GL account detail objects. Returns a collection with a key, ID, and link for each transaction definition Accounts Receivable or direct GL account detail object.',
	},
	'orderEntry.listTxnDefinitionCogsGlDetails': {
		riskLevel: 'read',
		description:
			'List transaction definition COGS detail objects. Returns a collection with a key, ID, and link for each transaction definition COGS detail object.',
	},
	'orderEntry.listTxnDefinitionEntitySettingDetails': {
		riskLevel: 'read',
		description:
			'List transaction definition entity detail objects. Returns a collection with a key, ID, and link for each transaction definition entity detail object.',
	},
	'orderEntry.listTxnDefinitionInventoryTotalDetails': {
		riskLevel: 'read',
		description:
			'List transaction definition inventory total detail objects. Returns a collection with a key, ID, and link for each transaction definition inventory total detail object.',
	},
	'orderEntry.listTxnDefinitionSourceDocumentDetails': {
		riskLevel: 'read',
		description:
			'List transaction definition source document detail objects. Returns a collection with a key, ID, and link for each transaction definition source document detail object.',
	},
	'orderEntry.listTxnDefinitionSubtotalDetails': {
		riskLevel: 'read',
		description:
			'List transaction definition subtotal detail objects. Returns a collection with a key, ID, and link for each transaction definition subtotal detail object.',
	},
	'orderEntry.listTxnDefinitions': {
		riskLevel: 'read',
		description:
			'List transaction definitions. Returns a collection with a key, ID, and link for each order entry transaction definition.',
	},
	'orderEntry.listTxnDropShipPreferences': {
		riskLevel: 'read',
		description:
			'List transaction drop ship preferences. Returns a collection with a key, ID, and link for each transaction drop ship preference.',
	},
	'orderEntry.updateCustomerGlGroup': {
		riskLevel: 'write',
		description:
			'Update a customer GL group. Updates an existing customer GL group by setting field values.',
	},
	'orderEntry.updateDocumentConfigurationPreference': {
		riskLevel: 'destructive',
		description:
			'Update a document configuration preference. Updates an existing document configuration preference by setting field values.',
	},
	'orderEntry.updateNamedDocument': {
		riskLevel: 'write',
		description:
			'Update an Order Entry document. Updates an existing Order Entry document by setting field values. With Edit permissions to Order Entry transactions, most details for a transaction that has a state of Draft or Pending can be edited.',
	},
	'orderEntry.updateNamedDocumentLine': {
		riskLevel: 'write',
		description:
			'Update a document line. Updates an existing document line by setting field values.',
	},
	'orderEntry.updateNamedRecurringDocument': {
		riskLevel: 'write',
		description:
			'Update a recurring document. Updates an existing recurring document by setting field values.',
	},
	'orderEntry.updatePriceList': {
		riskLevel: 'write',
		description:
			'Update a price list. Updates an existing order entry price list by setting field values.',
	},
	'orderEntry.updatePriceListEntry': {
		riskLevel: 'write',
		description:
			"Update a price list entry. Updates an existing price list entry by setting field values. If there are changes to an item's price, it will be immediately available to all new or modified transactions that occur after the price revision.",
	},
	'orderEntry.updatePriceListEntryTier': {
		riskLevel: 'write',
		description:
			'Update a price list entry tier. Updates an existing price list entry tier by setting field values.',
	},
	'orderEntry.updatePriceSchedule': {
		riskLevel: 'write',
		description:
			'Update a price schedule. Updates an existing order entry price schedule by setting field values.',
	},
	'orderEntry.updateRecurringSchedule': {
		riskLevel: 'write',
		description:
			'Update a recurring schedule. Updates an existing recurring schedule by setting field values. Changes made to a recurring schedule will apply to transaction lines converted after the changes were made and not to any recurring templates that are in progress.',
	},
	'orderEntry.updateRenewalTemplate': {
		riskLevel: 'write',
		description:
			'Update a renewal template. Updates an existing renewal template by setting field values. Changes made to a renewal template will apply the next time the renewal template is associated with a transaction line item.',
	},
	'orderEntry.updateSubtotalTemplate': {
		riskLevel: 'write',
		description:
			'Update a subtotal template. Updates an existing order entry subtotal template by setting field values.',
	},
	'orderEntry.updateSubtotalTemplateLine': {
		riskLevel: 'write',
		description:
			'Update a subtotal template line. Updates an existing subtotal template line by setting field values.',
	},
	'orderEntry.updateTxnBuyToOrderPreference': {
		riskLevel: 'destructive',
		description:
			'Update a transaction buy to order preference. Updates an existing transaction buy to order preference by setting field values.',
	},
	'orderEntry.updateTxnDefinition': {
		riskLevel: 'destructive',
		description:
			'Update a transaction definition. Updates an existing transaction definition by setting field values. The changes you make to a transaction definition apply to transactions that are created after the changes are made.',
	},
	'orderEntry.updateTxnDefinitionAdditionalGlDetail': {
		riskLevel: 'destructive',
		description:
			'Update an additional GL detail object. Updates an existing transaction definition additional GL detail object by setting field values.',
	},
	'orderEntry.updateTxnDefinitionArDirectGlDetail': {
		riskLevel: 'destructive',
		description:
			'Update an Accounts Receivable or direct GL account detail object. Updates an existing transaction definition Accounts Receivable or direct GL account detail object by setting field values. When the update is successful, the original object is replaced by the updated object, which has a new key value.',
	},
	'orderEntry.updateTxnDefinitionCogsGlDetail': {
		riskLevel: 'destructive',
		description:
			'Update a transaction definition COGS detail object. Updates an existing transaction definition COGS detail object by setting field values. When the update is successful, the original object is replaced by the updated object, which has a new key value.',
	},
	'orderEntry.updateTxnDefinitionEntitySettingDetail': {
		riskLevel: 'destructive',
		description:
			'Update a transaction definition entity detail object. Updates an existing transaction definition entity detail object. When the update is successful, the original object is replaced by the updated object, which has a new key value.',
	},
	'orderEntry.updateTxnDefinitionInventoryTotalDetail': {
		riskLevel: 'destructive',
		description:
			'Update a transaction definition inventory total detail object. Updates an existing transaction definition inventory total detail object by setting field values. When the update is successful, the original object is replaced by the updated object, which has a new key value.',
	},
	'orderEntry.updateTxnDefinitionSourceDocumentDetail': {
		riskLevel: 'destructive',
		description:
			'Update a transaction definition source document detail object. Updates an existing transaction definition source document detail object by setting field values. When the update is successful, the original object is replaced by the updated object, which has a new key value.',
	},
	'orderEntry.updateTxnDefinitionSubtotalDetail': {
		riskLevel: 'destructive',
		description:
			'Update a transaction definition subtotal detail object. Updates an existing transaction definition subtotal detail object by setting field values. When the update is successful, the original object is replaced by the updated object, which has a new key value.',
	},
	'orderEntry.updateTxnDropShipPreference': {
		riskLevel: 'destructive',
		description:
			'Update a transaction drop ship preference. Updates an existing transaction drop ship preference by setting field values.',
	},
	'projects.createEmployeeOutOfOffice': {
		riskLevel: 'write',
		description:
			'Create an employee out of office schedule. Creates a new employee out of office schedule.',
	},
	'projects.createPositionSkill': {
		riskLevel: 'write',
		description: 'Create a position skill. Creates a new position skill.',
	},
	'projects.createProject': {
		riskLevel: 'write',
		description:
			'Create a project. Creates a new project. If document sequencing is enabled for projects in the company, the `id` property is optional. If you do not provide an `id` value, the next value in the document sequence is used.',
	},
	'projects.createProjectBillingTemplate': {
		riskLevel: 'write',
		description:
			'Create a project billing template. Creates a new project billing template.',
	},
	'projects.createProjectGroup': {
		riskLevel: 'write',
		description:
			"Create a project group. Creates a new project group. Project groups created at the top level of a company can't include projects that belong to entities. You must create a project group from the entity to include those projects.",
	},
	'projects.createProjectObservedPercentCompleted': {
		riskLevel: 'write',
		description:
			'Create a project observed percent completed object. Creates a new project observed percent completed object.',
	},
	'projects.createProjectResource': {
		riskLevel: 'write',
		description: 'Create a project resource. Creates a new project resource.',
	},
	'projects.createProjectStatus': {
		riskLevel: 'write',
		description: 'Create a project status. Creates a new project status.',
	},
	'projects.createProjectType': {
		riskLevel: 'write',
		description: 'Create a project type. Creates a new project type.',
	},
	'projects.createTask': {
		riskLevel: 'write',
		description:
			"Create a task. Creates a new project task within a specified project. You may provide either a project task 'id' or a standard task `id`. If a standard task is used, `key` or `id` is optional - when provided, the task is created based on that standard task template.",
	},
	'projects.createTaskGroup': {
		riskLevel: 'write',
		description: 'Create a task group. Creates a new task group.',
	},
	'projects.createTaskObservedPercentCompleted': {
		riskLevel: 'write',
		description:
			'Create a task observed percent completed object. Creates a new task observed percent completed object.',
	},
	'projects.createTaskResource': {
		riskLevel: 'write',
		description: 'Create a task resource. Creates a new task resource.',
	},
	'projects.deleteEmployeeOutOfOffice': {
		riskLevel: 'destructive',
		description:
			'Delete an employee out of office schedule. Deletes an employee out of office schedule.',
	},
	'projects.deletePositionSkill': {
		riskLevel: 'destructive',
		description:
			'Delete a position skill. Deletes a position skill. You can only delete unassigned position skills. If you no longer use a permission or skill, change its `status` to `inactive`.',
	},
	'projects.deleteProject': {
		riskLevel: 'destructive',
		description:
			'Delete a project. Deletes a project. You can only delete projects without posted transactions. If posted transactions exist for the project, you can make the project inactive but cannot delete it.',
	},
	'projects.deleteProjectBillingTemplate': {
		riskLevel: 'destructive',
		description: 'Delete a billing template. Deletes a billing template.',
	},
	'projects.deleteProjectGroup': {
		riskLevel: 'destructive',
		description: 'Delete a project group. Deletes a project group.',
	},
	'projects.deleteProjectObservedPercentCompleted': {
		riskLevel: 'destructive',
		description:
			'Delete a project observed percent completed object. Deletes a project observed percent completed object.',
	},
	'projects.deleteProjectResource': {
		riskLevel: 'destructive',
		description: 'Delete a project resource. Deletes a project resource.',
	},
	'projects.deleteProjectStatus': {
		riskLevel: 'destructive',
		description: 'Delete a project status. Deletes a project status.',
	},
	'projects.deleteProjectType': {
		riskLevel: 'destructive',
		description: 'Delete a project type. Deletes a project type.',
	},
	'projects.deleteTask': {
		riskLevel: 'destructive',
		description: 'Delete a task. Deletes a task.',
	},
	'projects.deleteTaskGroup': {
		riskLevel: 'destructive',
		description: 'Delete a task group. Deletes a task group.',
	},
	'projects.deleteTaskObservedPercentCompleted': {
		riskLevel: 'destructive',
		description:
			'Delete a task observed percent completed object. Deletes a task observed percent completed object.',
	},
	'projects.deleteTaskResource': {
		riskLevel: 'destructive',
		description: 'Delete a task resource. Deletes a task resource.',
	},
	'projects.deleteTxnRule': {
		riskLevel: 'destructive',
		description: 'Delete a transaction rule. Deletes a transaction rule.',
	},
	'projects.getEmployeeOutOfOffice': {
		riskLevel: 'read',
		description:
			'Get an employee out of office. Returns detailed information for a specified employee out of office schedule.',
	},
	'projects.getEmployeeOutOfOfficeLine': {
		riskLevel: 'read',
		description:
			'Get an employee out of office line. Returns detailed information for a specified employee out of office line.',
	},
	'projects.getInvoiceRun': {
		riskLevel: 'read',
		description:
			'Get an invoice run. Returns detailed information for a specified invoice run.',
	},
	'projects.getPositionSkill': {
		riskLevel: 'read',
		description:
			'Get a position skill. Returns detailed information for a specified position skill.',
	},
	'projects.getProject': {
		riskLevel: 'read',
		description:
			'Get a project. Returns detailed information for a specified project.',
	},
	'projects.getProjectBillingTemplate': {
		riskLevel: 'read',
		description:
			'Get a billing template. Returns detailed information for a specified billing template.',
	},
	'projects.getProjectBillingTemplateMilestone': {
		riskLevel: 'read',
		description:
			'Get a Project billing template milestone. Returns detailed information for a particular project billing template milestone.',
	},
	'projects.getProjectGroup': {
		riskLevel: 'read',
		description:
			'Get a project group. Returns detailed information for a specified project group.',
	},
	'projects.getProjectGroupMember': {
		riskLevel: 'read',
		description:
			'Get a project group member. Returns detailed information for a specified project group member.',
	},
	'projects.getProjectObservedPercentCompleted': {
		riskLevel: 'read',
		description:
			'Get a project observed percent completed object. Returns detailed information for a specified project observed percent completed object.',
	},
	'projects.getProjectResource': {
		riskLevel: 'read',
		description:
			'Get a project resource. Returns detailed information for a specified project resource.',
	},
	'projects.getProjectStatus': {
		riskLevel: 'read',
		description:
			'Get a project status. Returns detailed information for a specified project status.',
	},
	'projects.getProjectType': {
		riskLevel: 'read',
		description:
			'Get a project type. Returns detailed information for a specified project type.',
	},
	'projects.getTask': {
		riskLevel: 'read',
		description:
			'Get a task. Returns detailed information for a specified task.',
	},
	'projects.getTaskGroup': {
		riskLevel: 'read',
		description:
			'Get a task group. Returns detailed information for a specified task group.',
	},
	'projects.getTaskObservedPercentCompleted': {
		riskLevel: 'read',
		description:
			'Get a task observed percent completed object. Returns detailed information for a specified task observed percent completed object.',
	},
	'projects.getTaskResource': {
		riskLevel: 'read',
		description:
			'Get a task resource. Returns detailed information for a specified task resource.',
	},
	'projects.getTxnRule': {
		riskLevel: 'read',
		description:
			'Get a transaction rule. Returns detailed information for a specified transaction rule.',
	},
	'projects.getTxnRuleDetail': {
		riskLevel: 'read',
		description:
			'Get a transaction rule detail. Returns detailed information for a specified transaction rule detail.',
	},
	'projects.listEmployeeOutOfOfficeLines': {
		riskLevel: 'read',
		description:
			'List employee out of office lines. Returns a collection with a key, ID, and link for each employee out of office line.',
	},
	'projects.listEmployeeOutOfOffices': {
		riskLevel: 'read',
		description:
			'List employee out of office schedules. Returns a collection with a key, ID, and link for each employee out of office schedule.',
	},
	'projects.listInvoiceRuns': {
		riskLevel: 'read',
		description:
			'List invoice runs. Returns a collection with a key, ID, and link for each invoice run. This operation is mostly for use in testing; use the query service to find tasks that meet certain criteria and to specify properties that are returned.',
	},
	'projects.listPositionSkills': {
		riskLevel: 'read',
		description:
			'List position skills. Returns up to 100 position-skills from the collection with a key, ID, and link for each one. This operation is mostly for use in testing; use the query service to find position-skills that meet certain criteria and specify the properties that are returned.',
	},
	'projects.listProjectBillingTemplateMilestones': {
		riskLevel: 'read',
		description:
			'List billing template milestones. Returns a collection with a key, ID, and link for each project billing template milestone. This operation is mostly for use in testing; use the query service to find tasks that meet certain criteria and to specify properties that are returned.',
	},
	'projects.listProjectBillingTemplates': {
		riskLevel: 'read',
		description:
			'List billing templates. Returns a collection with a key, ID, and link for each project billing template. This operation is mostly for use in testing; use the query service to find tasks that meet certain criteria and to specify properties that are returned.',
	},
	'projects.listProjectGroupMembers': {
		riskLevel: 'read',
		description:
			'List project group members. Returns a collection with a key, ID, and link for each project group member.',
	},
	'projects.listProjectGroups': {
		riskLevel: 'read',
		description:
			'List project groups. Returns a collection with a key, ID, and link for each project group. This operation is mostly for use in testing; use the query service to find project groups that meet certain criteria and specify the properties that are returned.',
	},
	'projects.listProjectObservedPercentCompleteds': {
		riskLevel: 'read',
		description:
			'List project observed percent completed. Returns a collection with a key, ID, and link for each project observed percent completed object.',
	},
	'projects.listProjectResources': {
		riskLevel: 'read',
		description:
			'List project resources. Returns a collection with a key, ID, and link for each resource. This operation is mostly for use in testing; use the query service to find project resources that meet certain criteria and specify the properties that are returned.',
	},
	'projects.listProjectStatuses': {
		riskLevel: 'read',
		description:
			'List project statuses. Returns a collection with a key, ID, and link for each project status.',
	},
	'projects.listProjectTypes': {
		riskLevel: 'read',
		description:
			'List project types. Returns a collection with a key, ID, and link for each project type.',
	},
	'projects.listProjects': {
		riskLevel: 'read',
		description:
			'List projects. Returns a collection with a key, ID, and link for each project.',
	},
	'projects.listTaskGroups': {
		riskLevel: 'read',
		description:
			'List task groups. Returns a collection with a key, ID, and link for each task group. This operation is mostly for use in testing; use the query service to find tasks that meet certain criteria and to specify properties that are returned.',
	},
	'projects.listTaskObservedPercentCompleteds': {
		riskLevel: 'read',
		description:
			'List task observed percent completed objects. Returns a collection with a key, ID, and link for each task observed percent completed object.',
	},
	'projects.listTaskResources': {
		riskLevel: 'read',
		description:
			'List task resources. Returns a collection with a key, ID, and link for each task resource.',
	},
	'projects.listTasks': {
		riskLevel: 'read',
		description:
			'List tasks. Returns a collection with a key, ID, and link for each task. This operation is mostly for use in testing; use the query service to find tasks that meet certain criteria and to specify properties that are returned.',
	},
	'projects.listTxnRuleDetails': {
		riskLevel: 'read',
		description:
			'List transaction rule details. Returns a collection with a key, ID, and link for each transaction rule detail.',
	},
	'projects.listTxnRules': {
		riskLevel: 'read',
		description:
			'List transaction rules. Returns a collection with a key, ID, and link for each transaction rule.',
	},
	'projects.updateEmployeeOutOfOffice': {
		riskLevel: 'write',
		description:
			'Update an employee out of office schedule. Updates an existing employee out of office schedule by setting field values.',
	},
	'projects.updatePositionSkill': {
		riskLevel: 'write',
		description:
			'Update a position skill. Updates an existing position skill by setting field values.',
	},
	'projects.updateProject': {
		riskLevel: 'write',
		description:
			'Update a project. Updates an existing project by setting field values.',
	},
	'projects.updateProjectBillingTemplate': {
		riskLevel: 'write',
		description:
			'Update a billing template. Updates an existing billing template by setting field values.',
	},
	'projects.updateProjectGroup': {
		riskLevel: 'write',
		description:
			'Update a project group. Updates an existing project group by setting field values. Providing a new value for the `groupMembers` array replaces the entire array.',
	},
	'projects.updateProjectObservedPercentCompleted': {
		riskLevel: 'write',
		description:
			'Update a project observed percent completed object. Updates an existing project observed percent completed object by setting field values.',
	},
	'projects.updateProjectResource': {
		riskLevel: 'write',
		description:
			'Update a project resource. Updates an existing project resource by setting field values.',
	},
	'projects.updateProjectStatus': {
		riskLevel: 'write',
		description:
			'Update a project status. Updates an existing project status by setting field values.',
	},
	'projects.updateProjectType': {
		riskLevel: 'write',
		description:
			'Update a project type. Updates an existing project type by setting field values.',
	},
	'projects.updateTask': {
		riskLevel: 'write',
		description:
			'Update a task. Updates an existing task by setting field values. If the task does not already reference a standard task, you may assign one by by providing a standard task `id`.',
	},
	'projects.updateTaskGroup': {
		riskLevel: 'write',
		description:
			'Update a task group. Updates an existing task group by setting field values.',
	},
	'projects.updateTaskObservedPercentCompleted': {
		riskLevel: 'write',
		description:
			'Update a task observed percent completed object. Updates an existing task observed percent completed object by setting field values.',
	},
	'projects.updateTaskResource': {
		riskLevel: 'write',
		description:
			'Update a task resource. Updates an existing task resource by setting field values.',
	},
	'purchasing.approveDocument': {
		riskLevel: 'destructive',
		description:
			'Approve a purchasing document. Designated approvers can approve a `submitted` or `partiallyApproved` purchasing document after ensuring that the transactions within are correct. When a document is approved, the state changes from `submitted` or `partiallyApproved` to `approved`. For more information, see Approve Purchasing transactions in the Sage Intacct Help Center.',
	},
	'purchasing.createNamedDocument': {
		riskLevel: 'write',
		description:
			'Create a purchasing document. Creates a new purchasing document. To create a new purchasing document, specify the transaction definition that is the template for the new document as `documentName` in the request URL. When creating a new document, the field `state` must be set to one of these values: pending, draft, or submitted.',
	},
	'purchasing.createNamedDocumentLine': {
		riskLevel: 'write',
		description:
			'Create a document line. Creates a new purchasing document line.',
	},
	'purchasing.createNamedRecurringDocument': {
		riskLevel: 'write',
		description:
			'Create a recurring document. Creates a new recurring document. To create a new recurring document, specify the transaction definition that is the template for the new document as `documentName` in the request URL. To access a list of available transaction definitions, use the list operation of the transaction definition object.',
	},
	'purchasing.createPriceList': {
		riskLevel: 'write',
		description: 'Create a price list. Creates a new purchasing price list.',
	},
	'purchasing.createPriceListEntry': {
		riskLevel: 'write',
		description:
			'Create a price list entry. Creates a new price list entry. See About price list entries in the Sage Intacct Help Center for more information.',
	},
	'purchasing.createPriceSchedule': {
		riskLevel: 'write',
		description:
			'Create a price schedule. Creates a new purchasing price schedule.',
	},
	'purchasing.createSecondaryVendor': {
		riskLevel: 'write',
		description: 'Create a secondary vendor. Creates a new secondary vendor.',
	},
	'purchasing.createSubtotalTemplate': {
		riskLevel: 'write',
		description:
			'Create a subtotal template. Creates a new subtotal template. If Purchasing is configured for subtotal templates, you can add a subtotal template. For more information, see About subtotal templates in the Sage Intacct Help Center.',
	},
	'purchasing.createSubtotalTemplateLine': {
		riskLevel: 'write',
		description:
			'Create a subtotal template line. Creates a new subtotal template line object.',
	},
	'purchasing.createTxnDefinitionApDirectGlDetail': {
		riskLevel: 'destructive',
		description:
			'Create an Accounts Payable or direct GL account detail object. Creates a new transaction definition Accounts Payable or direct GL account detail object.',
	},
	'purchasing.createTxnDefinitionEntitySettingDetail': {
		riskLevel: 'destructive',
		description:
			'Create a transaction definition entity detail object. Creates a new transaction definition entity detail object.',
	},
	'purchasing.createTxnDefinitionInventoryTotalDetail': {
		riskLevel: 'destructive',
		description:
			'Create a transaction definition inventory total detail object. Creates a new transaction definition inventory total detail object.',
	},
	'purchasing.createTxnDefinitionSourceDocumentDetail': {
		riskLevel: 'destructive',
		description:
			'Create a transaction definition source document detail object. Creates a new transaction definition source document detail object.',
	},
	'purchasing.createTxnDefinitionSubtotalDetail': {
		riskLevel: 'destructive',
		description:
			'Create a transaction definition subtotal detail object. Creates a new transaction definition subtotal detail object.',
	},
	'purchasing.createVendorGlGroup': {
		riskLevel: 'write',
		description: 'Create a vendor GL group. Creates a new vendor GL group.',
	},
	'purchasing.declineDocument': {
		riskLevel: 'destructive',
		description:
			'Decline a purchasing document. Designated approvers can decline a `submitted` or `partiallyApproved` purchasing document if the transactions within are not correct. When a document is declined, the state changes from `submitted` or `partiallyApproved` to `declined`. For more information, see Approve Purchasing transactions in the Sage Intacct Help Center.',
	},
	'purchasing.deleteNamedDocument': {
		riskLevel: 'destructive',
		description:
			'Delete a purchasing document. Deletes a purchasing document. Several factors determine whether a purchasing transaction can be deleted. See Purchasing transactions in the Sage Intacct Help Center for more information.',
	},
	'purchasing.deleteNamedDocumentLine': {
		riskLevel: 'destructive',
		description: 'Delete a document line. Deletes a purchasing document line.',
	},
	'purchasing.deleteNamedRecurringDocument': {
		riskLevel: 'destructive',
		description: 'Delete a recurring document. Deletes a recurring document.',
	},
	'purchasing.deletePriceList': {
		riskLevel: 'destructive',
		description:
			'Delete a price list. Deletes a purchasing price list. A price list can be deleted if it has not been assigned to any objects. This removes the price list and all of its associated price list entries from the system.',
	},
	'purchasing.deletePriceListEntry': {
		riskLevel: 'destructive',
		description:
			'Delete a price list entry. Deletes a price list entry. A price list entry can be deleted if it has not been used by any transactions. This removes the price list entry from the system.',
	},
	'purchasing.deletePriceSchedule': {
		riskLevel: 'destructive',
		description:
			'Delete a price schedule. Deletes a purchasing price schedule. A price schedule can be deleted if it is no longer in use and it needs to be removed from the system.',
	},
	'purchasing.deleteRecurringDocumentLine': {
		riskLevel: 'destructive',
		description:
			'Delete a recurring document line. Deletes a recurring document line.',
	},
	'purchasing.deleteSecondaryVendor': {
		riskLevel: 'destructive',
		description: 'Delete a secondary vendor. Deletes a secondary vendor.',
	},
	'purchasing.deleteSubtotalTemplate': {
		riskLevel: 'destructive',
		description:
			'Delete a subtotal template. Deletes a subtotal template. You can delete a subtotal template if no transactions have been created with a transaction definition that refers to the template.',
	},
	'purchasing.deleteSubtotalTemplateLine': {
		riskLevel: 'destructive',
		description:
			'Delete a subtotal template line. Deletes a subtotal template line.',
	},
	'purchasing.deleteTxnDefinition': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a transaction definition. Deletes a purchasing transaction definition. You can delete a transaction definition when it is no longer needed or relevant. Deleting a transaction definition is irreversible.',
	},
	'purchasing.deleteTxnDefinitionAdditionalGlDetail': {
		riskLevel: 'destructive',
		description:
			'Delete an additional GL detail object. Deletes a transaction definition additional GL detail object.',
	},
	'purchasing.deleteTxnDefinitionApDirectGlDetail': {
		riskLevel: 'destructive',
		description:
			'Delete an Accounts Payable or direct GL account detail object. Delete a transaction definition Accounts Payable or direct GL account detail object.',
	},
	'purchasing.deleteTxnDefinitionEntitySettingDetail': {
		riskLevel: 'destructive',
		description:
			'Delete a transaction definition entity detail object. Deletes a transaction definition entity detail object.',
	},
	'purchasing.deleteTxnDefinitionInventoryTotalDetail': {
		riskLevel: 'destructive',
		description:
			'Delete a transaction definition inventory total detail object. Deletes a transaction definition inventory total detail object.',
	},
	'purchasing.deleteTxnDefinitionSourceDocumentDetail': {
		riskLevel: 'destructive',
		description:
			'Delete a transaction definition source document detail object. Deletes a transaction definition source document detail object.',
	},
	'purchasing.deleteTxnDefinitionSubtotalDetail': {
		riskLevel: 'destructive',
		description:
			'Delete a transaction definition subtotal detail object. Deletes a transaction definition subtotal detail object.',
	},
	'purchasing.deleteVendorGlGroup': {
		riskLevel: 'destructive',
		description:
			'Delete a vendor GL group. Deletes a vendor GL group. Vendor GL groups can be deleted if they are not used by any transaction or are not assigned to any vendors. Deleting a vendor GL group removes it from the system.',
	},
	'purchasing.getDocument': {
		riskLevel: 'read',
		description:
			'Get a purchasing document. Returns detailed information for a specified purchasing document.',
	},
	'purchasing.getDocumentConfigurationPreference': {
		riskLevel: 'read',
		description:
			'Get a document configuration preference. Returns detailed information for a specified document configuration preference.',
	},
	'purchasing.getDocumentHistory': {
		riskLevel: 'read',
		description:
			'Get a document history. Returns detailed information for a specified Purchasing document history.',
	},
	'purchasing.getDocumentLine': {
		riskLevel: 'read',
		description:
			'Get a document line. Returns detailed information for a specified purchasing document line.',
	},
	'purchasing.getDocumentLineDetail': {
		riskLevel: 'read',
		description:
			'Get a document line detail object. Returns detailed information for a specified purchasing document line detail object.',
	},
	'purchasing.getDocumentLineSubtotal': {
		riskLevel: 'read',
		description:
			'Get a document line subtotal. Returns detailed information for a specified document line subtotal object.',
	},
	'purchasing.getDocumentSubtotal': {
		riskLevel: 'read',
		description:
			'Get a document subtotal. Returns detailed information for a specified purchasing document subtotal.',
	},
	'purchasing.getNamedDocument': {
		riskLevel: 'read',
		description:
			'Get a named purchasing document. Returns detailed information for a specified purchasing document. For example, to return details about a purchasing document that uses the PO Receiver Invoice transaction definition as a template, specify `PO Receiver Invoice` for the `documentName` in the request URL.',
	},
	'purchasing.getNamedDocumentLine': {
		riskLevel: 'read',
		description:
			'Get a line in a named document. Returns detailed information for a specified purchasing document line. For example, to get a line within a document that is based on the PO Receiver Invoice transaction definition, specify `PO Receiver Invoice` for the `documentName` in the request URL.',
	},
	'purchasing.getNamedRecurringDocument': {
		riskLevel: 'read',
		description:
			'Get a named recurring document. Returns detailed information for a specified recurring document. For example, to return details about a purchasing document that uses the Purchase Invoice transaction definition as a template, specify `Purchase Invoice` for the `documentName` in the request URL.',
	},
	'purchasing.getPriceList': {
		riskLevel: 'read',
		description:
			'Get a price list. Returns detailed information for a specified purchasing price list.',
	},
	'purchasing.getPriceListEntry': {
		riskLevel: 'read',
		description:
			'Get a price list entry. Returns detailed information for a specified price list entry.',
	},
	'purchasing.getPriceSchedule': {
		riskLevel: 'read',
		description:
			'Get a price schedule. Returns detailed information for a specified purchasing price schedule.',
	},
	'purchasing.getRecurringDocument': {
		riskLevel: 'read',
		description:
			'Get a recurring document. Returns detailed information for a specified recurring document.',
	},
	'purchasing.getRecurringDocumentLine': {
		riskLevel: 'read',
		description:
			'Get a recurring document line. Returns detailed information for a specified recurring document line.',
	},
	'purchasing.getRecurringDocumentSubtotal': {
		riskLevel: 'read',
		description:
			'Get a recurring document subtotal. Returns detailed information for a specified recurring document subtotal.',
	},
	'purchasing.getSecondaryVendor': {
		riskLevel: 'read',
		description:
			'Get a secondary vendor. Returns detailed information for a specified secondary vendor.',
	},
	'purchasing.getSubtotalTemplate': {
		riskLevel: 'read',
		description:
			'Get a subtotal template. Returns detailed information for a specified subtotal template.',
	},
	'purchasing.getSubtotalTemplateLine': {
		riskLevel: 'read',
		description:
			'Get a subtotal template line. Returns detailed information for a specified subtotal template line.',
	},
	'purchasing.getTxnAutomationPreference': {
		riskLevel: 'read',
		description:
			'Get a transaction automation preference. Returns detailed information for a specified transaction automation preference.',
	},
	'purchasing.getTxnAutomationWithoutMatchPreference': {
		riskLevel: 'read',
		description:
			'Get a transaction automation without match preference. Returns detailed information for a specified transaction automation without match preference.',
	},
	'purchasing.getTxnDefinition': {
		riskLevel: 'read',
		description:
			'Get a transaction definition. Returns detailed information for a specified purchasing transaction definition.',
	},
	'purchasing.getTxnDefinitionAdditionalGlDetail': {
		riskLevel: 'read',
		description:
			'Get an additional GL detail object. Returns detailed information for a specified transaction definition additional GL detail object.',
	},
	'purchasing.getTxnDefinitionApDirectGlDetail': {
		riskLevel: 'read',
		description:
			'Get an Accounts Payable or direct GL account detail object. Returns detailed information for a specified transaction definition Accounts Payable or direct GL account detail object.',
	},
	'purchasing.getTxnDefinitionEntitySettingDetail': {
		riskLevel: 'read',
		description:
			'Get a transaction definition entity detail object. Returns detailed information for a specified transaction definition entity detail object.',
	},
	'purchasing.getTxnDefinitionInventoryTotalDetail': {
		riskLevel: 'read',
		description:
			'Get a transaction definition inventory total detail object. Returns detailed information for a specified transaction definition inventory total detail object.',
	},
	'purchasing.getTxnDefinitionSourceDocumentDetail': {
		riskLevel: 'read',
		description:
			'Get a transaction definition source document detail object. Returns detailed information for a specified transaction definition source document detail object.',
	},
	'purchasing.getTxnDefinitionSubtotalDetail': {
		riskLevel: 'read',
		description:
			'Get a transaction definition subtotal detail object. Returns detailed information for a specified transaction definition subtotal detail object.',
	},
	'purchasing.getTxnMatchTolerancePreference': {
		riskLevel: 'read',
		description:
			'Get a transaction match tolerance preference. Returns detailed information for a specified transaction match tolerance preference.',
	},
	'purchasing.getVendorGlGroup': {
		riskLevel: 'read',
		description:
			'Get a vendor GL group. Returns detailed information for a specified vendor GL group.',
	},
	'purchasing.listDocumentConfigurationPreferences': {
		riskLevel: 'read',
		description:
			'List document configuration preferences. Returns a collection with a key, ID, and link for each document configuration preference.',
	},
	'purchasing.listDocumentHistories': {
		riskLevel: 'read',
		description:
			'List document histories. Returns a collection with a key, ID, and link for each Purchasing document history.',
	},
	'purchasing.listDocumentLineDetails': {
		riskLevel: 'read',
		description:
			'List document line detail objects. Returns a collection with a key, ID, and link for each Purchasing document line detail object.',
	},
	'purchasing.listDocumentLineSubtotals': {
		riskLevel: 'read',
		description:
			'List document line subtotals. Returns a collection with a key, ID, and link for each document line subtotal object.',
	},
	'purchasing.listDocumentLines': {
		riskLevel: 'read',
		description:
			'List document lines. Returns a collection with a key, ID, and link for each document line.',
	},
	'purchasing.listDocumentSubtotals': {
		riskLevel: 'read',
		description:
			'List document subtotals. Returns a collection with a key, ID, and link for each purchasing document subtotal.',
	},
	'purchasing.listDocuments': {
		riskLevel: 'read',
		description:
			'List purchasing documents. Returns a collection with a key, ID, and link for each purchasing document.',
	},
	'purchasing.listNamedDocumentLines': {
		riskLevel: 'read',
		description:
			'List lines for named documents. Returns a collection with a key, ID, and link for each line that exists in purchasing documents with the specified name. For example, to list all lines within documents that are based on the Purchase Order transaction definition, specify `Purchase Order` as the `documentName` in the request URL.',
	},
	'purchasing.listNamedDocuments': {
		riskLevel: 'read',
		description:
			'List named purchasing documents. Returns a collection with a key, ID, and link for each purchasing document with the specified name. For example, to list all documents that are based on the Purchase Order transaction definition, specify `Purchase Order` as the `documentName` in the request URL.',
	},
	'purchasing.listNamedRecurringDocuments': {
		riskLevel: 'read',
		description:
			'List named recurring documents. Returns a collection with a key, ID, and link for each recurring document with the specified name. For example, to list all recurring documents that are based on the Purchase Order transaction definition, specify `Purchase Order` as the `documentName` in the request URL.',
	},
	'purchasing.listPriceListEntries': {
		riskLevel: 'read',
		description:
			'List price list entries. Returns a collection with a key, ID, and link for each price list entry.',
	},
	'purchasing.listPriceLists': {
		riskLevel: 'read',
		description:
			'List price lists. Returns a collection with a key, ID, and link for each purchasing price list.',
	},
	'purchasing.listPriceSchedules': {
		riskLevel: 'read',
		description:
			'List price schedules. Returns a collection with a key, ID, and link for each purchasing price schedule.',
	},
	'purchasing.listRecurringDocumentLines': {
		riskLevel: 'read',
		description:
			'List recurring document lines. Returns a collection with a key, ID, and link for each recurring document line.',
	},
	'purchasing.listRecurringDocumentSubtotals': {
		riskLevel: 'read',
		description:
			'List recurring document subtotals. Returns a collection with a key, ID, and link for each recurring document subtotal.',
	},
	'purchasing.listRecurringDocuments': {
		riskLevel: 'read',
		description:
			'List recurring documents. Returns a collection with a key, ID, and link for each recurring document.',
	},
	'purchasing.listSecondaryVendors': {
		riskLevel: 'read',
		description:
			'List secondary vendors. Returns a collection with a key, ID, and link for each secondary vendor.',
	},
	'purchasing.listSubtotalTemplateLines': {
		riskLevel: 'read',
		description:
			'List subtotal template line objects. Returns a collection with a key, ID, and link for each subtotal template line.',
	},
	'purchasing.listSubtotalTemplates': {
		riskLevel: 'read',
		description:
			'List subtotal templates. Returns a collection with a key, ID, and link for each subtotal template.',
	},
	'purchasing.listTxnAutomationPreferences': {
		riskLevel: 'read',
		description:
			'List transaction automation preferences. Returns a collection with a key, ID, and link for each transaction automation preference.',
	},
	'purchasing.listTxnAutomationWithoutMatchPreferences': {
		riskLevel: 'read',
		description:
			'List transaction automation without match preferences. Returns a collection with a key, ID, and link for each transaction automation without match preference.',
	},
	'purchasing.listTxnDefinitionAdditionalGlDetails': {
		riskLevel: 'read',
		description:
			'List additional GL detail objects. Returns a collection with a key, ID, and link for each transaction definition additional GL detail object.',
	},
	'purchasing.listTxnDefinitionApDirectGlDetails': {
		riskLevel: 'read',
		description:
			'List Accounts Payable or direct GL account detail objects. Returns a collection with a key, ID, and link for each transaction definition Accounts Payable or direct GL account detail object.',
	},
	'purchasing.listTxnDefinitionEntitySettingDetails': {
		riskLevel: 'read',
		description:
			'List transaction definition entity details. Returns a collection with a key, ID, and link for each transaction definition entity detail object.',
	},
	'purchasing.listTxnDefinitionInventoryTotalDetails': {
		riskLevel: 'read',
		description:
			'List transaction definition inventory total detail objects. Returns a collection with a key, ID, and link for each transaction definition inventory total detail object.',
	},
	'purchasing.listTxnDefinitionSourceDocumentDetails': {
		riskLevel: 'read',
		description:
			'List transaction source document detail objects. Returns a collection with a key, ID, and link for each transaction definition source document detail object.',
	},
	'purchasing.listTxnDefinitionSubtotalDetails': {
		riskLevel: 'read',
		description:
			'List transaction definition subtotal detail objects. Returns a collection with a key, ID, and link for each transaction definition subtotal detail object.',
	},
	'purchasing.listTxnDefinitions': {
		riskLevel: 'read',
		description:
			'List transaction definitions. Returns a collection with a key, ID, and link for each purchasing transaction definition.',
	},
	'purchasing.listTxnMatchTolerancePreferences': {
		riskLevel: 'read',
		description:
			'List transaction match tolerance preferences. Returns a collection with a key, ID, and link for each transaction match tolerance preference.',
	},
	'purchasing.listVendorGlGroups': {
		riskLevel: 'read',
		description:
			'List vendor GL groups. Returns a collection with a key, ID, and link for each vendor GL group.',
	},
	'purchasing.postTxnDefinition': {
		riskLevel: 'destructive',
		description:
			'Create a transaction definition. Creates a new purchasing transaction definition.',
	},
	'purchasing.submitDocument': {
		riskLevel: 'write',
		description:
			'Submit a purchasing document. Submit a `draft` or `declined` purchasing document for approval to ensure that spending is authorized and correct. When a document is submitted for approval, the state changes to `submitted`. For more information, see Approve Purchasing transactions in the Sage Intacct Help Center.',
	},
	'purchasing.updateDocumentConfigurationPreference': {
		riskLevel: 'destructive',
		description:
			'Update a document configuration preference. Updates an existing document configuration preference by setting field values.',
	},
	'purchasing.updateNamedDocument': {
		riskLevel: 'write',
		description:
			'Update a purchasing document. Updates an existing purchasing document by setting field values. With Edit permissions to Purchasing transactions, most details for a transaction that has a state of Draft or Pending can be edited.',
	},
	'purchasing.updateNamedDocumentLine': {
		riskLevel: 'write',
		description:
			'Update a document line. Updates an existing purchasing document line by setting field values.',
	},
	'purchasing.updateNamedRecurringDocument': {
		riskLevel: 'write',
		description:
			'Update a recurring document. Updates an existing recurring document by setting field values.',
	},
	'purchasing.updatePriceList': {
		riskLevel: 'write',
		description:
			'Update a price list. Updates an existing purchasing price list by setting field values.',
	},
	'purchasing.updatePriceListEntry': {
		riskLevel: 'write',
		description:
			"Update a price list entry. Updates an existing price list entry by setting field values. If there are changes to an item's price, it will be immediately available to all new or modified transactions that occur after the price revision.",
	},
	'purchasing.updatePriceSchedule': {
		riskLevel: 'write',
		description:
			'Update a price schedule. Updates an existing purchasing price schedule by setting field values.',
	},
	'purchasing.updateSecondaryVendor': {
		riskLevel: 'write',
		description:
			'Update a secondary vendor. Updates an existing secondary vendor by setting field values.',
	},
	'purchasing.updateSubtotalTemplate': {
		riskLevel: 'write',
		description:
			'Update a subtotal template. Updates an existing subtotal template by setting field values. Changes that are made to a subtotal template that affect the amount or percent of a subtotal line will not apply to existing transaction definitions.',
	},
	'purchasing.updateSubtotalTemplateLine': {
		riskLevel: 'write',
		description:
			'Update a subtotal template line. Updates an existing subtotal template line object by setting field values. Changes that are made to a subtotal template that affect the amount or percent of a subtotal line will not apply to existing transaction definitions.',
	},
	'purchasing.updateTxnAutomationPreference': {
		riskLevel: 'destructive',
		description:
			'Update a transaction automation preference. Updates an existing transaction automation preference by setting field values.',
	},
	'purchasing.updateTxnAutomationWithoutMatchPreference': {
		riskLevel: 'destructive',
		description:
			'Update a transaction automation without match preference. Updates an existing transaction automation without match preference by setting field values.',
	},
	'purchasing.updateTxnDefinition': {
		riskLevel: 'destructive',
		description:
			'Update a transaction definition. Updates an existing purchasing transaction definition by setting field values.',
	},
	'purchasing.updateTxnDefinitionAdditionalGlDetail': {
		riskLevel: 'destructive',
		description:
			'Update an additional GL detail object. Updates an existing transaction definition additional GL detail object by setting field values.',
	},
	'purchasing.updateTxnDefinitionApDirectGlDetail': {
		riskLevel: 'destructive',
		description:
			'Update an Accounts Payable or direct GL account detail object. Updates an existing transaction definition Accounts Payable or direct GL account detail object.',
	},
	'purchasing.updateTxnDefinitionEntitySettingDetail': {
		riskLevel: 'destructive',
		description:
			'Update a transaction definition entity detail object. Updates an existing transaction definition entity detail object.',
	},
	'purchasing.updateTxnDefinitionInventoryTotalDetail': {
		riskLevel: 'destructive',
		description:
			'Update a transaction definition inventory total detail object. Updates an existing transaction definition inventory total detail object by setting field values.',
	},
	'purchasing.updateTxnDefinitionSourceDocumentDetail': {
		riskLevel: 'destructive',
		description:
			'Update a transaction definition source document detail object. Updates an existing transaction definition source document detail object by setting field values.',
	},
	'purchasing.updateTxnDefinitionSubtotalDetail': {
		riskLevel: 'destructive',
		description:
			'Update a transaction definition subtotal detail object. Updates an existing transaction definition subtotal detail object by setting field values.',
	},
	'purchasing.updateTxnMatchTolerancePreference': {
		riskLevel: 'destructive',
		description:
			'Update a transaction match tolerance preference. Updates an existing transaction match tolerance preference by setting field values.',
	},
	'purchasing.updateVendorGlGroup': {
		riskLevel: 'write',
		description:
			'Update a vendor GL group. Updates an existing vendor GL group by setting field values.',
	},
	'reports.cancel': {
		riskLevel: 'write',
		description:
			'Cancel a report. Cancel a queued report. The `status` of the report will change from `submitted` to `canceled`. In-progress reports cannot be canceled.',
	},
	'reports.cashManagementBankRegister': {
		riskLevel: 'read',
		description: 'Run the bank register report.',
	},
	'reports.cashManagementCheckRegister': {
		riskLevel: 'read',
		description: 'Run the check register report.',
	},
	'reports.createInteractiveCustomReport': {
		riskLevel: 'write',
		description:
			'Create an interactive custom report. Creates a new interactive custom report.',
	},
	'reports.deleteInteractiveCustomReport': {
		riskLevel: 'destructive',
		description:
			'Delete an interactive custom report. Deletes an interactive custom report.',
	},
	'reports.deleteStoredReport': {
		riskLevel: 'destructive',
		description: 'Delete a stored report. Deletes a stored report.',
	},
	'reports.download': {
		riskLevel: 'read',
		description: 'Download a report. Download a report stored in Intacct.',
	},
	'reports.generalLedgerAccountBalance': {
		riskLevel: 'read',
		description: 'Run the account balance report.',
	},
	'reports.generalLedgerAccountBalanceByDimension': {
		riskLevel: 'read',
		description: 'Run the account balance by dimension report.',
	},
	'reports.generalLedgerAccountGroupHierarchy': {
		riskLevel: 'read',
		description: 'Run the account group hierarchy report.',
	},
	'reports.generalLedgerDetails': {
		riskLevel: 'read',
		description: 'Run the GL details report.',
	},
	'reports.generalLedgerTrialBalance': {
		riskLevel: 'read',
		description: 'Run the trial balance report.',
	},
	'reports.getInteractiveCustomReport': {
		riskLevel: 'read',
		description:
			'Get an interactive custom report. Returns detailed information for a specified interactive custom report.',
	},
	'reports.getStatus': {
		riskLevel: 'read',
		description: 'Report status. Retrieve status for a specified report job.',
	},
	'reports.getStoredReport': {
		riskLevel: 'read',
		description:
			'Get a stored report. Returns detailed information for a specified stored report.',
	},
	'reports.getStoredReportErrorRecord': {
		riskLevel: 'read',
		description:
			'Get a stored report error record. Returns detailed information for a specified stored report error record.',
	},
	'reports.inventoryControlInventoryValuation': {
		riskLevel: 'read',
		description:
			'Run an inventory valuation report. Runs an inventory valuation report.',
	},
	'reports.inventoryControlItemActivity': {
		riskLevel: 'read',
		description: 'Run an item activity report. Runs an item activity report.',
	},
	'reports.listInteractiveCustomReports': {
		riskLevel: 'read',
		description:
			'List interactive custom reports. Returns a collection with a key, ID, and link for each interactive custom report.',
	},
	'reports.listStoredReportErrorRecords': {
		riskLevel: 'read',
		description:
			'List stored report error records. Returns a collection with a key, ID, and link for each stored report error record.',
	},
	'reports.listStoredReports': {
		riskLevel: 'read',
		description:
			'List stored reports. Returns a collection with a key, ID, and link for each stored report.',
	},
	'reports.retrieveStoredReport': {
		riskLevel: 'read',
		description:
			'Retrieve a stored report. Retrieve a stored report in different format or location.',
	},
	'reports.updateInteractiveCustomReport': {
		riskLevel: 'write',
		description:
			'Update an interactive custom report. Updates an existing interactive custom report by setting field values.',
	},
	'tax.createAccountLabelTaxGroup': {
		riskLevel: 'write',
		description:
			'Create an account label tax group. Creates a new account label tax group.',
	},
	'tax.createContactTaxGroup': {
		riskLevel: 'write',
		description: 'Create a contact tax group. Creates a new contact tax group.',
	},
	'tax.createItemTaxGroup': {
		riskLevel: 'write',
		description: 'Create an item tax group. Creates a new item tax group.',
	},
	'tax.createOrderEntryTaxDetail': {
		riskLevel: 'destructive',
		description:
			'Create an Order Entry tax detail. Creates a new Order Entry tax detail.',
	},
	'tax.createOrderEntryTaxSchedule': {
		riskLevel: 'destructive',
		description:
			'Create an Order Entry tax schedule. Creates a new Order Entry tax schedule.',
	},
	'tax.createPurchasingTaxDetail': {
		riskLevel: 'destructive',
		description:
			'Create a Purchasing tax detail. Creates a new Purchasing tax detail.',
	},
	'tax.createPurchasingTaxSchedule': {
		riskLevel: 'destructive',
		description:
			'Create a Purchasing tax schedule. Creates a new Purchasing tax schedule.',
	},
	'tax.createTaxAuthority': {
		riskLevel: 'write',
		description: 'Create a tax authority. Creates a new tax authority.',
	},
	'tax.createTaxReturn': {
		riskLevel: 'write',
		description: 'Create a tax return. Creates a new tax return.',
	},
	'tax.deleteAccountLabelTaxGroup': {
		riskLevel: 'destructive',
		description:
			'Delete an account label tax group. Deletes an account label tax group.',
	},
	'tax.deleteContactTaxGroup': {
		riskLevel: 'destructive',
		description: 'Delete a contact tax group. Deletes a contact tax group.',
	},
	'tax.deleteItemTaxGroup': {
		riskLevel: 'destructive',
		description: 'Delete an item tax group. Deletes an item tax group.',
	},
	'tax.deleteOrderEntryTaxDetail': {
		riskLevel: 'destructive',
		description:
			"Delete an Order Entry tax detail. Deletes an Order Entry tax detail. Deleted tax details are removed from the system and can't be recovered.",
	},
	'tax.deleteOrderEntryTaxSchedule': {
		riskLevel: 'destructive',
		description:
			"Delete an Order Entry tax schedule. Deletes an Order Entry tax schedule. Delete a tax schedule if it is no longer needed. Deleting a tax schedule removes it from the system so that it can't be recovered.",
	},
	'tax.deletePurchasingTaxDetail': {
		riskLevel: 'destructive',
		description:
			"Delete a Purchasing tax detail. Deletes a Purchasing tax detail. Deleted tax details are removed from the system and can't be recovered.",
	},
	'tax.deletePurchasingTaxSchedule': {
		riskLevel: 'destructive',
		description:
			"Delete a Purchasing tax schedule. Deletes a Purchasing tax schedule. Delete a tax schedule if it is no longer needed. Deleting a tax schedule removes it from the system so that it can't be recovered.",
	},
	'tax.deleteTaxAuthority': {
		riskLevel: 'destructive',
		description:
			"Delete a tax authority. Delete a tax authority that is no longer in use. After a tax authority is deleted, it can't be recovered.",
	},
	'tax.deleteTaxReturn': {
		riskLevel: 'destructive',
		description: 'Delete a tax return. Deletes a tax return.',
	},
	'tax.deleteTaxSolution': {
		riskLevel: 'destructive',
		description:
			"Delete a tax solution. Deletes a tax solution. You must first delete any dependent objects such as tax schedules, tax groups, and tax details. Deleted tax solutions are removed from the system and can't be recovered.",
	},
	'tax.getAccountLabelTaxGroup': {
		riskLevel: 'read',
		description:
			'Get an account label tax group. Returns detailed information for a specified account label tax group.',
	},
	'tax.getContactTaxGroup': {
		riskLevel: 'read',
		description:
			'Get a contact tax group. Returns detailed information for a specified contact tax group.',
	},
	'tax.getItemTaxGroup': {
		riskLevel: 'read',
		description:
			'Get an item tax group. Returns detailed information for a specified item tax group.',
	},
	'tax.getItemTaxGroupItemMap': {
		riskLevel: 'read',
		description:
			'Get a item tax group item map. Returns detailed information for a specified item tax group item map.',
	},
	'tax.getOrderEntryTaxDetail': {
		riskLevel: 'read',
		description:
			'Get an Order Entry tax detail. Returns detailed information for a specified Order Entry tax detail.',
	},
	'tax.getOrderEntryTaxSchedule': {
		riskLevel: 'read',
		description:
			'Get an Order Entry tax schedule. Returns detailed information for a specified Order Entry tax schedule.',
	},
	'tax.getOrderEntryTaxScheduleDetail': {
		riskLevel: 'read',
		description:
			'Get an Order Entry tax schedule detail. Returns detailed information for a specified Order Entry tax schedule detail.',
	},
	'tax.getPurchasingTaxDetail': {
		riskLevel: 'read',
		description:
			'Get a Purchasing tax detail. Returns detailed information for a specified Purchasing tax detail.',
	},
	'tax.getPurchasingTaxSchedule': {
		riskLevel: 'read',
		description:
			'Get a Purchasing tax schedule. Returns detailed information for a specified Purchasing tax schedule.',
	},
	'tax.getPurchasingTaxScheduleDetail': {
		riskLevel: 'read',
		description:
			'Get a Purchasing tax schedule detail. Returns detailed information for a specified Purchasing tax schedule detail.',
	},
	'tax.getTaxAuthority': {
		riskLevel: 'read',
		description:
			'Get a tax authority. Returns detailed information for a specified tax authority.',
	},
	'tax.getTaxDetail': {
		riskLevel: 'read',
		description:
			'Get a tax detail. Returns detailed information for a specified tax detail.',
	},
	'tax.getTaxRecord': {
		riskLevel: 'read',
		description:
			'Get a tax record. Returns detailed information for a specified tax record.',
	},
	'tax.getTaxReturn': {
		riskLevel: 'read',
		description:
			'Get a tax return. Returns detailed information for a specified tax return.',
	},
	'tax.getTaxSolution': {
		riskLevel: 'read',
		description:
			'Get a tax solution. Returns detailed information for a specified tax solution.',
	},
	'tax.listAccountLabelTaxGroups': {
		riskLevel: 'read',
		description:
			'List account label tax groups. Returns a collection with a key, ID, and link for each account label tax group.',
	},
	'tax.listContactTaxGroups': {
		riskLevel: 'read',
		description:
			'List contact tax groups. Returns a collection with a key, ID, and link for each contact tax group.',
	},
	'tax.listItemTaxGroupItemMaps': {
		riskLevel: 'read',
		description:
			'List item tax group item maps. Returns a collection with a key, ID, and link for each item tax group item map.',
	},
	'tax.listItemTaxGroups': {
		riskLevel: 'read',
		description:
			'List item tax groups. Returns a collection with a key, ID, and link for each item tax group.',
	},
	'tax.listOrderEntryTaxDetails': {
		riskLevel: 'read',
		description:
			'List Order Entry tax details. Returns a collection with a key, ID, and link for each Order Entry tax detail.',
	},
	'tax.listOrderEntryTaxScheduleDetails': {
		riskLevel: 'read',
		description:
			'List Order Entry tax schedule details. Returns a collection with a key, ID, and link for each Order Entry tax schedule detail.',
	},
	'tax.listOrderEntryTaxSchedules': {
		riskLevel: 'read',
		description:
			'List Order Entry tax schedules. Returns a collection with a key, ID, and link for each Order Entry tax schedule.',
	},
	'tax.listPurchasingTaxDetails': {
		riskLevel: 'read',
		description:
			'List Purchasing tax details. Returns a collection with a key, ID, and link for each purchasing tax detail.',
	},
	'tax.listPurchasingTaxScheduleDetails': {
		riskLevel: 'read',
		description:
			'List Purchasing tax schedule details. Returns a collection with a key, ID, and link for each Purchasing tax schedule detail.',
	},
	'tax.listPurchasingTaxSchedules': {
		riskLevel: 'read',
		description:
			'List Purchasing tax schedules. Returns a collection with a key, ID, and link for each Purchasing tax schedule.',
	},
	'tax.listTaxAuthorities': {
		riskLevel: 'read',
		description:
			'List tax authorities. Returns a collection with a key, ID, and link for each tax authority.',
	},
	'tax.listTaxDetails': {
		riskLevel: 'read',
		description:
			'List tax details. Returns a collection with a key, ID, and link for each tax detail.',
	},
	'tax.listTaxRecords': {
		riskLevel: 'read',
		description:
			'List tax records. Returns a collection with a key, ID, and link for each tax record.',
	},
	'tax.listTaxReturns': {
		riskLevel: 'read',
		description:
			'List tax returns. Returns a collection with a key, ID, and link for each tax return.',
	},
	'tax.listTaxSolutions': {
		riskLevel: 'read',
		description:
			'List tax solutions. Returns a collection with a key, ID, and link for each solution. This operation is mostly for use in testing; use the query service to find tax solutions that meet certain criteria and specify the properties that are returned.',
	},
	'tax.updateAccountLabelTaxGroup': {
		riskLevel: 'write',
		description:
			'Update an account label tax group. Updates an existing account label tax group by setting field values.',
	},
	'tax.updateContactTaxGroup': {
		riskLevel: 'write',
		description:
			'Update a contact tax group. Updates an existing contact tax group by setting field values.',
	},
	'tax.updateItemTaxGroup': {
		riskLevel: 'write',
		description:
			'Update an item tax group. Updates an existing item tax group by setting field values.',
	},
	'tax.updateOrderEntryTaxDetail': {
		riskLevel: 'destructive',
		description:
			'Update an Order Entry tax detail. Updates an existing Order Entry tax detail by setting field values.',
	},
	'tax.updateOrderEntryTaxSchedule': {
		riskLevel: 'destructive',
		description:
			'Update an Order Entry tax schedule. Updates an existing Order Entry tax schedule by setting field values.',
	},
	'tax.updatePurchasingTaxDetail': {
		riskLevel: 'destructive',
		description:
			'Update a Purchasing tax detail. Updates an existing Purchasing tax detail by setting field values.',
	},
	'tax.updatePurchasingTaxSchedule': {
		riskLevel: 'destructive',
		description:
			'Update a Purchasing tax schedule. Updates an existing Purchasing tax schedule by setting field values.',
	},
	'tax.updateTaxAuthority': {
		riskLevel: 'write',
		description:
			'Update a tax authority. Updates an existing tax authority by setting field values.',
	},
	'tax.updateTaxReturn': {
		riskLevel: 'write',
		description:
			'Update a tax return. Updates an existing tax return by setting field values.',
	},
	'time.createTimeType': {
		riskLevel: 'write',
		description: 'Create a time type. Creates a new time type.',
	},
	'time.createTimesheet': {
		riskLevel: 'write',
		description: 'Create a timesheet. Creates a new timesheet.',
	},
	'time.createTimesheetLine': {
		riskLevel: 'write',
		description: 'Create a timesheet line. Creates a new timesheet line.',
	},
	'time.createTimesheetRule': {
		riskLevel: 'write',
		description: 'Create a timesheet rule. Creates a new timesheet rule.',
	},
	'time.deleteTimeType': {
		riskLevel: 'destructive',
		description: 'Delete a time type. Deletes a time type.',
	},
	'time.deleteTimesheet': {
		riskLevel: 'destructive',
		description: 'Delete a timesheet. Deletes a timesheet.',
	},
	'time.deleteTimesheetLine': {
		riskLevel: 'destructive',
		description:
			'Delete a timesheet line. Deletes a timesheet line. If a timesheet has posted to the General Ledger or has been invoiced, it cannot be deleted.',
	},
	'time.deleteTimesheetRule': {
		riskLevel: 'destructive',
		description: 'Delete a timesheet rule. Deletes a timesheet rule.',
	},
	'time.getTimeType': {
		riskLevel: 'read',
		description:
			'Get a time type. Returns detailed information for a specified time type.',
	},
	'time.getTimesheet': {
		riskLevel: 'read',
		description:
			'Get a timesheet. Returns detailed information for a specified timesheet.',
	},
	'time.getTimesheetApprovalRecord': {
		riskLevel: 'read',
		description:
			'Get a timesheet approval record. Returns detailed information for a specified timesheet approval record.',
	},
	'time.getTimesheetLine': {
		riskLevel: 'read',
		description:
			'Get a timesheet line. Returns detailed information for a specified timesheet line.',
	},
	'time.getTimesheetRule': {
		riskLevel: 'read',
		description:
			'Get a timesheet rule. Returns detailed information for a specified timesheet rule.',
	},
	'time.getTimesheetToApprove': {
		riskLevel: 'read',
		description:
			'Get a timesheet to approve. Returns detailed information for a specified timesheet to approve.',
	},
	'time.listTimeTypes': {
		riskLevel: 'read',
		description:
			'List time types. Returns a collection with a key, ID, and link for each time type.',
	},
	'time.listTimesheetApprovalRecords': {
		riskLevel: 'read',
		description:
			'List timesheet approval records. Returns a collection with a key, ID, and link for each timesheet approval record.',
	},
	'time.listTimesheetLines': {
		riskLevel: 'read',
		description:
			'List timesheet lines. Returns up to 100 object references from the collection with a key, ID, and link for each timesheet line. This operation is mostly for use in testing; use the query service to find timesheet lines that meet certain criteria and to specify properties that are returned.',
	},
	'time.listTimesheetRules': {
		riskLevel: 'read',
		description:
			'List timersheet rules. Returns a collection with a key, ID, and link for each timesheet rule.',
	},
	'time.listTimesheetToApproves': {
		riskLevel: 'read',
		description:
			'List timesheets to approve. Returns a collection with a key, ID, and link for each timesheet to approve.',
	},
	'time.listTimesheets': {
		riskLevel: 'read',
		description:
			'List timesheets. Returns a collection with a key, ID, and link for each timesheet.',
	},
	'time.updateTimeType': {
		riskLevel: 'write',
		description:
			'Update a time type. Updates an existing time type by setting field values.',
	},
	'time.updateTimesheet': {
		riskLevel: 'write',
		description:
			'Update a timesheet. Updates an existing timesheet by setting field values.',
	},
	'time.updateTimesheetLine': {
		riskLevel: 'write',
		description:
			'Update a timesheet line. Updates an existing timesheet line by setting field values. Whether approvals are turned on for a company, and where a timesheet is in the approval process determines if a timesheet line can be edited.',
	},
	'time.updateTimesheetRule': {
		riskLevel: 'write',
		description:
			'Update a timesheet rule. Updates an existing timesheet rule by setting field values.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof sageintacctEndpointsNested
>;

/** `input` and `output` are getters: a schema is built the first time something reads it. */
export const sageintacctEndpointSchemas = {
	'accountsPayable.approveBill': sageintacctSchemaEntry(
		'accountsPayable.approveBill',
	),
	'accountsPayable.approvePayment': sageintacctSchemaEntry(
		'accountsPayable.approvePayment',
	),
	'accountsPayable.approveVendor': sageintacctSchemaEntry(
		'accountsPayable.approveVendor',
	),
	'accountsPayable.confirmPayment': sageintacctSchemaEntry(
		'accountsPayable.confirmPayment',
	),
	'accountsPayable.createAccountLabel': sageintacctSchemaEntry(
		'accountsPayable.createAccountLabel',
	),
	'accountsPayable.createAdjustment': sageintacctSchemaEntry(
		'accountsPayable.createAdjustment',
	),
	'accountsPayable.createAdjustmentLine': sageintacctSchemaEntry(
		'accountsPayable.createAdjustmentLine',
	),
	'accountsPayable.createAdvance': sageintacctSchemaEntry(
		'accountsPayable.createAdvance',
	),
	'accountsPayable.createAdvanceLine': sageintacctSchemaEntry(
		'accountsPayable.createAdvanceLine',
	),
	'accountsPayable.createAmortizationTemplate': sageintacctSchemaEntry(
		'accountsPayable.createAmortizationTemplate',
	),
	'accountsPayable.createBill': sageintacctSchemaEntry(
		'accountsPayable.createBill',
	),
	'accountsPayable.createBillLine': sageintacctSchemaEntry(
		'accountsPayable.createBillLine',
	),
	'accountsPayable.createCheckRun': sageintacctSchemaEntry(
		'accountsPayable.createCheckRun',
	),
	'accountsPayable.createJointPayee': sageintacctSchemaEntry(
		'accountsPayable.createJointPayee',
	),
	'accountsPayable.createPayment': sageintacctSchemaEntry(
		'accountsPayable.createPayment',
	),
	'accountsPayable.createRecurringBill': sageintacctSchemaEntry(
		'accountsPayable.createRecurringBill',
	),
	'accountsPayable.createRecurringBillLine': sageintacctSchemaEntry(
		'accountsPayable.createRecurringBillLine',
	),
	'accountsPayable.createSummary': sageintacctSchemaEntry(
		'accountsPayable.createSummary',
	),
	'accountsPayable.createTerm': sageintacctSchemaEntry(
		'accountsPayable.createTerm',
	),
	'accountsPayable.createVendor': sageintacctSchemaEntry(
		'accountsPayable.createVendor',
	),
	'accountsPayable.createVendorAccountNumber': sageintacctSchemaEntry(
		'accountsPayable.createVendorAccountNumber',
	),
	'accountsPayable.createVendorContact': sageintacctSchemaEntry(
		'accountsPayable.createVendorContact',
	),
	'accountsPayable.createVendorEmailTemplate': sageintacctSchemaEntry(
		'accountsPayable.createVendorEmailTemplate',
	),
	'accountsPayable.createVendorGroup': sageintacctSchemaEntry(
		'accountsPayable.createVendorGroup',
	),
	'accountsPayable.createVendorPaymentProvider': sageintacctSchemaEntry(
		'accountsPayable.createVendorPaymentProvider',
	),
	'accountsPayable.createVendorType': sageintacctSchemaEntry(
		'accountsPayable.createVendorType',
	),
	'accountsPayable.declineBill': sageintacctSchemaEntry(
		'accountsPayable.declineBill',
	),
	'accountsPayable.declinePayment': sageintacctSchemaEntry(
		'accountsPayable.declinePayment',
	),
	'accountsPayable.declineVendor': sageintacctSchemaEntry(
		'accountsPayable.declineVendor',
	),
	'accountsPayable.deleteAccountLabel': sageintacctSchemaEntry(
		'accountsPayable.deleteAccountLabel',
	),
	'accountsPayable.deleteAdjustment': sageintacctSchemaEntry(
		'accountsPayable.deleteAdjustment',
	),
	'accountsPayable.deleteAdjustmentLine': sageintacctSchemaEntry(
		'accountsPayable.deleteAdjustmentLine',
	),
	'accountsPayable.deleteAdvance': sageintacctSchemaEntry(
		'accountsPayable.deleteAdvance',
	),
	'accountsPayable.deleteAdvanceLine': sageintacctSchemaEntry(
		'accountsPayable.deleteAdvanceLine',
	),
	'accountsPayable.deleteAmortizationTemplate': sageintacctSchemaEntry(
		'accountsPayable.deleteAmortizationTemplate',
	),
	'accountsPayable.deleteBill': sageintacctSchemaEntry(
		'accountsPayable.deleteBill',
	),
	'accountsPayable.deleteBillLine': sageintacctSchemaEntry(
		'accountsPayable.deleteBillLine',
	),
	'accountsPayable.deleteCheckRun': sageintacctSchemaEntry(
		'accountsPayable.deleteCheckRun',
	),
	'accountsPayable.deleteJointPayee': sageintacctSchemaEntry(
		'accountsPayable.deleteJointPayee',
	),
	'accountsPayable.deletePayment': sageintacctSchemaEntry(
		'accountsPayable.deletePayment',
	),
	'accountsPayable.deleteRecurringBill': sageintacctSchemaEntry(
		'accountsPayable.deleteRecurringBill',
	),
	'accountsPayable.deleteRecurringBillLine': sageintacctSchemaEntry(
		'accountsPayable.deleteRecurringBillLine',
	),
	'accountsPayable.deleteSummary': sageintacctSchemaEntry(
		'accountsPayable.deleteSummary',
	),
	'accountsPayable.deleteTerm': sageintacctSchemaEntry(
		'accountsPayable.deleteTerm',
	),
	'accountsPayable.deleteVendor': sageintacctSchemaEntry(
		'accountsPayable.deleteVendor',
	),
	'accountsPayable.deleteVendorAccountNumber': sageintacctSchemaEntry(
		'accountsPayable.deleteVendorAccountNumber',
	),
	'accountsPayable.deleteVendorContact': sageintacctSchemaEntry(
		'accountsPayable.deleteVendorContact',
	),
	'accountsPayable.deleteVendorEmailTemplate': sageintacctSchemaEntry(
		'accountsPayable.deleteVendorEmailTemplate',
	),
	'accountsPayable.deleteVendorGroup': sageintacctSchemaEntry(
		'accountsPayable.deleteVendorGroup',
	),
	'accountsPayable.deleteVendorType': sageintacctSchemaEntry(
		'accountsPayable.deleteVendorType',
	),
	'accountsPayable.getAccountLabel': sageintacctSchemaEntry(
		'accountsPayable.getAccountLabel',
	),
	'accountsPayable.getAdjustment': sageintacctSchemaEntry(
		'accountsPayable.getAdjustment',
	),
	'accountsPayable.getAdjustmentLine': sageintacctSchemaEntry(
		'accountsPayable.getAdjustmentLine',
	),
	'accountsPayable.getAdjustmentSummary': sageintacctSchemaEntry(
		'accountsPayable.getAdjustmentSummary',
	),
	'accountsPayable.getAdjustmentTaxEntry': sageintacctSchemaEntry(
		'accountsPayable.getAdjustmentTaxEntry',
	),
	'accountsPayable.getAdvance': sageintacctSchemaEntry(
		'accountsPayable.getAdvance',
	),
	'accountsPayable.getAdvanceLine': sageintacctSchemaEntry(
		'accountsPayable.getAdvanceLine',
	),
	'accountsPayable.getAmortizationTemplate': sageintacctSchemaEntry(
		'accountsPayable.getAmortizationTemplate',
	),
	'accountsPayable.getBill': sageintacctSchemaEntry('accountsPayable.getBill'),
	'accountsPayable.getBillLine': sageintacctSchemaEntry(
		'accountsPayable.getBillLine',
	),
	'accountsPayable.getBillSummary': sageintacctSchemaEntry(
		'accountsPayable.getBillSummary',
	),
	'accountsPayable.getBillTaxEntry': sageintacctSchemaEntry(
		'accountsPayable.getBillTaxEntry',
	),
	'accountsPayable.getCheckRun': sageintacctSchemaEntry(
		'accountsPayable.getCheckRun',
	),
	'accountsPayable.getJointPayee': sageintacctSchemaEntry(
		'accountsPayable.getJointPayee',
	),
	'accountsPayable.getPayment': sageintacctSchemaEntry(
		'accountsPayable.getPayment',
	),
	'accountsPayable.getPaymentDetail': sageintacctSchemaEntry(
		'accountsPayable.getPaymentDetail',
	),
	'accountsPayable.getPaymentLine': sageintacctSchemaEntry(
		'accountsPayable.getPaymentLine',
	),
	'accountsPayable.getRecurringBill': sageintacctSchemaEntry(
		'accountsPayable.getRecurringBill',
	),
	'accountsPayable.getRecurringBillLine': sageintacctSchemaEntry(
		'accountsPayable.getRecurringBillLine',
	),
	'accountsPayable.getRecurringBillTaxEntry': sageintacctSchemaEntry(
		'accountsPayable.getRecurringBillTaxEntry',
	),
	'accountsPayable.getSummary': sageintacctSchemaEntry(
		'accountsPayable.getSummary',
	),
	'accountsPayable.getTerm': sageintacctSchemaEntry('accountsPayable.getTerm'),
	'accountsPayable.getVendor': sageintacctSchemaEntry(
		'accountsPayable.getVendor',
	),
	'accountsPayable.getVendorAccountNumber': sageintacctSchemaEntry(
		'accountsPayable.getVendorAccountNumber',
	),
	'accountsPayable.getVendorBankFileSetup': sageintacctSchemaEntry(
		'accountsPayable.getVendorBankFileSetup',
	),
	'accountsPayable.getVendorContact': sageintacctSchemaEntry(
		'accountsPayable.getVendorContact',
	),
	'accountsPayable.getVendorEmailTemplate': sageintacctSchemaEntry(
		'accountsPayable.getVendorEmailTemplate',
	),
	'accountsPayable.getVendorGroup': sageintacctSchemaEntry(
		'accountsPayable.getVendorGroup',
	),
	'accountsPayable.getVendorPaymentProvider': sageintacctSchemaEntry(
		'accountsPayable.getVendorPaymentProvider',
	),
	'accountsPayable.getVendorRestrictedDepartment': sageintacctSchemaEntry(
		'accountsPayable.getVendorRestrictedDepartment',
	),
	'accountsPayable.getVendorRestrictedLocation': sageintacctSchemaEntry(
		'accountsPayable.getVendorRestrictedLocation',
	),
	'accountsPayable.getVendorTotal': sageintacctSchemaEntry(
		'accountsPayable.getVendorTotal',
	),
	'accountsPayable.getVendorType': sageintacctSchemaEntry(
		'accountsPayable.getVendorType',
	),
	'accountsPayable.listAccountLabels': sageintacctSchemaEntry(
		'accountsPayable.listAccountLabels',
	),
	'accountsPayable.listAdjustmentLines': sageintacctSchemaEntry(
		'accountsPayable.listAdjustmentLines',
	),
	'accountsPayable.listAdjustmentSummaries': sageintacctSchemaEntry(
		'accountsPayable.listAdjustmentSummaries',
	),
	'accountsPayable.listAdjustmentTaxEntries': sageintacctSchemaEntry(
		'accountsPayable.listAdjustmentTaxEntries',
	),
	'accountsPayable.listAdjustments': sageintacctSchemaEntry(
		'accountsPayable.listAdjustments',
	),
	'accountsPayable.listAdvanceLines': sageintacctSchemaEntry(
		'accountsPayable.listAdvanceLines',
	),
	'accountsPayable.listAdvances': sageintacctSchemaEntry(
		'accountsPayable.listAdvances',
	),
	'accountsPayable.listAmortizationTemplates': sageintacctSchemaEntry(
		'accountsPayable.listAmortizationTemplates',
	),
	'accountsPayable.listBillLines': sageintacctSchemaEntry(
		'accountsPayable.listBillLines',
	),
	'accountsPayable.listBillSummaries': sageintacctSchemaEntry(
		'accountsPayable.listBillSummaries',
	),
	'accountsPayable.listBillTaxEntries': sageintacctSchemaEntry(
		'accountsPayable.listBillTaxEntries',
	),
	'accountsPayable.listBills': sageintacctSchemaEntry(
		'accountsPayable.listBills',
	),
	'accountsPayable.listCheckRuns': sageintacctSchemaEntry(
		'accountsPayable.listCheckRuns',
	),
	'accountsPayable.listJointPayees': sageintacctSchemaEntry(
		'accountsPayable.listJointPayees',
	),
	'accountsPayable.listPaymentDetails': sageintacctSchemaEntry(
		'accountsPayable.listPaymentDetails',
	),
	'accountsPayable.listPaymentLines': sageintacctSchemaEntry(
		'accountsPayable.listPaymentLines',
	),
	'accountsPayable.listPayments': sageintacctSchemaEntry(
		'accountsPayable.listPayments',
	),
	'accountsPayable.listRecurringBillLines': sageintacctSchemaEntry(
		'accountsPayable.listRecurringBillLines',
	),
	'accountsPayable.listRecurringBillTaxEntries': sageintacctSchemaEntry(
		'accountsPayable.listRecurringBillTaxEntries',
	),
	'accountsPayable.listRecurringBills': sageintacctSchemaEntry(
		'accountsPayable.listRecurringBills',
	),
	'accountsPayable.listSummaries': sageintacctSchemaEntry(
		'accountsPayable.listSummaries',
	),
	'accountsPayable.listTerms': sageintacctSchemaEntry(
		'accountsPayable.listTerms',
	),
	'accountsPayable.listVendorAccountNumbers': sageintacctSchemaEntry(
		'accountsPayable.listVendorAccountNumbers',
	),
	'accountsPayable.listVendorBankFileSetups': sageintacctSchemaEntry(
		'accountsPayable.listVendorBankFileSetups',
	),
	'accountsPayable.listVendorContacts': sageintacctSchemaEntry(
		'accountsPayable.listVendorContacts',
	),
	'accountsPayable.listVendorEmailTemplates': sageintacctSchemaEntry(
		'accountsPayable.listVendorEmailTemplates',
	),
	'accountsPayable.listVendorGroups': sageintacctSchemaEntry(
		'accountsPayable.listVendorGroups',
	),
	'accountsPayable.listVendorPaymentProviders': sageintacctSchemaEntry(
		'accountsPayable.listVendorPaymentProviders',
	),
	'accountsPayable.listVendorRestrictedDepartments': sageintacctSchemaEntry(
		'accountsPayable.listVendorRestrictedDepartments',
	),
	'accountsPayable.listVendorRestrictedLocations': sageintacctSchemaEntry(
		'accountsPayable.listVendorRestrictedLocations',
	),
	'accountsPayable.listVendorTotals': sageintacctSchemaEntry(
		'accountsPayable.listVendorTotals',
	),
	'accountsPayable.listVendorTypes': sageintacctSchemaEntry(
		'accountsPayable.listVendorTypes',
	),
	'accountsPayable.listVendors': sageintacctSchemaEntry(
		'accountsPayable.listVendors',
	),
	'accountsPayable.printPayment': sageintacctSchemaEntry(
		'accountsPayable.printPayment',
	),
	'accountsPayable.recallBill': sageintacctSchemaEntry(
		'accountsPayable.recallBill',
	),
	'accountsPayable.releaseBillLine': sageintacctSchemaEntry(
		'accountsPayable.releaseBillLine',
	),
	'accountsPayable.reverseAdjustment': sageintacctSchemaEntry(
		'accountsPayable.reverseAdjustment',
	),
	'accountsPayable.reverseAdvance': sageintacctSchemaEntry(
		'accountsPayable.reverseAdvance',
	),
	'accountsPayable.reverseBill': sageintacctSchemaEntry(
		'accountsPayable.reverseBill',
	),
	'accountsPayable.reversePayment': sageintacctSchemaEntry(
		'accountsPayable.reversePayment',
	),
	'accountsPayable.submitAdjustment': sageintacctSchemaEntry(
		'accountsPayable.submitAdjustment',
	),
	'accountsPayable.submitAdvance': sageintacctSchemaEntry(
		'accountsPayable.submitAdvance',
	),
	'accountsPayable.submitBill': sageintacctSchemaEntry(
		'accountsPayable.submitBill',
	),
	'accountsPayable.submitPayment': sageintacctSchemaEntry(
		'accountsPayable.submitPayment',
	),
	'accountsPayable.updateAccountLabel': sageintacctSchemaEntry(
		'accountsPayable.updateAccountLabel',
	),
	'accountsPayable.updateAdjustment': sageintacctSchemaEntry(
		'accountsPayable.updateAdjustment',
	),
	'accountsPayable.updateAdjustmentLine': sageintacctSchemaEntry(
		'accountsPayable.updateAdjustmentLine',
	),
	'accountsPayable.updateAdvance': sageintacctSchemaEntry(
		'accountsPayable.updateAdvance',
	),
	'accountsPayable.updateAdvanceLine': sageintacctSchemaEntry(
		'accountsPayable.updateAdvanceLine',
	),
	'accountsPayable.updateAmortizationTemplate': sageintacctSchemaEntry(
		'accountsPayable.updateAmortizationTemplate',
	),
	'accountsPayable.updateBill': sageintacctSchemaEntry(
		'accountsPayable.updateBill',
	),
	'accountsPayable.updateBillLine': sageintacctSchemaEntry(
		'accountsPayable.updateBillLine',
	),
	'accountsPayable.updateCheckRun': sageintacctSchemaEntry(
		'accountsPayable.updateCheckRun',
	),
	'accountsPayable.updateJointPayee': sageintacctSchemaEntry(
		'accountsPayable.updateJointPayee',
	),
	'accountsPayable.updatePayment': sageintacctSchemaEntry(
		'accountsPayable.updatePayment',
	),
	'accountsPayable.updateRecurringBill': sageintacctSchemaEntry(
		'accountsPayable.updateRecurringBill',
	),
	'accountsPayable.updateRecurringBillLine': sageintacctSchemaEntry(
		'accountsPayable.updateRecurringBillLine',
	),
	'accountsPayable.updateSummary': sageintacctSchemaEntry(
		'accountsPayable.updateSummary',
	),
	'accountsPayable.updateTerm': sageintacctSchemaEntry(
		'accountsPayable.updateTerm',
	),
	'accountsPayable.updateVendor': sageintacctSchemaEntry(
		'accountsPayable.updateVendor',
	),
	'accountsPayable.updateVendorAccountNumber': sageintacctSchemaEntry(
		'accountsPayable.updateVendorAccountNumber',
	),
	'accountsPayable.updateVendorContact': sageintacctSchemaEntry(
		'accountsPayable.updateVendorContact',
	),
	'accountsPayable.updateVendorEmailTemplate': sageintacctSchemaEntry(
		'accountsPayable.updateVendorEmailTemplate',
	),
	'accountsPayable.updateVendorGroup': sageintacctSchemaEntry(
		'accountsPayable.updateVendorGroup',
	),
	'accountsPayable.updateVendorPaymentProvider': sageintacctSchemaEntry(
		'accountsPayable.updateVendorPaymentProvider',
	),
	'accountsPayable.updateVendorType': sageintacctSchemaEntry(
		'accountsPayable.updateVendorType',
	),
	'accountsReceivable.createAccountLabel': sageintacctSchemaEntry(
		'accountsReceivable.createAccountLabel',
	),
	'accountsReceivable.createAdjustment': sageintacctSchemaEntry(
		'accountsReceivable.createAdjustment',
	),
	'accountsReceivable.createAdjustmentLine': sageintacctSchemaEntry(
		'accountsReceivable.createAdjustmentLine',
	),
	'accountsReceivable.createAdvance': sageintacctSchemaEntry(
		'accountsReceivable.createAdvance',
	),
	'accountsReceivable.createAdvanceLine': sageintacctSchemaEntry(
		'accountsReceivable.createAdvanceLine',
	),
	'accountsReceivable.createBillbackTemplate': sageintacctSchemaEntry(
		'accountsReceivable.createBillbackTemplate',
	),
	'accountsReceivable.createBillbackTemplateLine': sageintacctSchemaEntry(
		'accountsReceivable.createBillbackTemplateLine',
	),
	'accountsReceivable.createCustomer': sageintacctSchemaEntry(
		'accountsReceivable.createCustomer',
	),
	'accountsReceivable.createCustomerEmailTemplate': sageintacctSchemaEntry(
		'accountsReceivable.createCustomerEmailTemplate',
	),
	'accountsReceivable.createCustomerGroup': sageintacctSchemaEntry(
		'accountsReceivable.createCustomerGroup',
	),
	'accountsReceivable.createCustomerItemCrossReference': sageintacctSchemaEntry(
		'accountsReceivable.createCustomerItemCrossReference',
	),
	'accountsReceivable.createCustomerMessage': sageintacctSchemaEntry(
		'accountsReceivable.createCustomerMessage',
	),
	'accountsReceivable.createCustomerRefund': sageintacctSchemaEntry(
		'accountsReceivable.createCustomerRefund',
	),
	'accountsReceivable.createCustomerType': sageintacctSchemaEntry(
		'accountsReceivable.createCustomerType',
	),
	'accountsReceivable.createDunningLevel': sageintacctSchemaEntry(
		'accountsReceivable.createDunningLevel',
	),
	'accountsReceivable.createDunningNotice': sageintacctSchemaEntry(
		'accountsReceivable.createDunningNotice',
	),
	'accountsReceivable.createInvoice': sageintacctSchemaEntry(
		'accountsReceivable.createInvoice',
	),
	'accountsReceivable.createInvoiceLine': sageintacctSchemaEntry(
		'accountsReceivable.createInvoiceLine',
	),
	'accountsReceivable.createManualDeposit': sageintacctSchemaEntry(
		'accountsReceivable.createManualDeposit',
	),
	'accountsReceivable.createPayment': sageintacctSchemaEntry(
		'accountsReceivable.createPayment',
	),
	'accountsReceivable.createPaymentSummary': sageintacctSchemaEntry(
		'accountsReceivable.createPaymentSummary',
	),
	'accountsReceivable.createRecurringInvoice': sageintacctSchemaEntry(
		'accountsReceivable.createRecurringInvoice',
	),
	'accountsReceivable.createRecurringInvoiceLine': sageintacctSchemaEntry(
		'accountsReceivable.createRecurringInvoiceLine',
	),
	'accountsReceivable.createRevenueRecognitionTemplate': sageintacctSchemaEntry(
		'accountsReceivable.createRevenueRecognitionTemplate',
	),
	'accountsReceivable.createShippingMethod': sageintacctSchemaEntry(
		'accountsReceivable.createShippingMethod',
	),
	'accountsReceivable.createSummary': sageintacctSchemaEntry(
		'accountsReceivable.createSummary',
	),
	'accountsReceivable.createTerm': sageintacctSchemaEntry(
		'accountsReceivable.createTerm',
	),
	'accountsReceivable.createTerritory': sageintacctSchemaEntry(
		'accountsReceivable.createTerritory',
	),
	'accountsReceivable.createTerritoryGroup': sageintacctSchemaEntry(
		'accountsReceivable.createTerritoryGroup',
	),
	'accountsReceivable.deleteAccountLabel': sageintacctSchemaEntry(
		'accountsReceivable.deleteAccountLabel',
	),
	'accountsReceivable.deleteAdjustment': sageintacctSchemaEntry(
		'accountsReceivable.deleteAdjustment',
	),
	'accountsReceivable.deleteAdjustmentLine': sageintacctSchemaEntry(
		'accountsReceivable.deleteAdjustmentLine',
	),
	'accountsReceivable.deleteAdvance': sageintacctSchemaEntry(
		'accountsReceivable.deleteAdvance',
	),
	'accountsReceivable.deleteBillbackTemplate': sageintacctSchemaEntry(
		'accountsReceivable.deleteBillbackTemplate',
	),
	'accountsReceivable.deleteBillbackTemplateLine': sageintacctSchemaEntry(
		'accountsReceivable.deleteBillbackTemplateLine',
	),
	'accountsReceivable.deleteCustomer': sageintacctSchemaEntry(
		'accountsReceivable.deleteCustomer',
	),
	'accountsReceivable.deleteCustomerEmailTemplate': sageintacctSchemaEntry(
		'accountsReceivable.deleteCustomerEmailTemplate',
	),
	'accountsReceivable.deleteCustomerGroup': sageintacctSchemaEntry(
		'accountsReceivable.deleteCustomerGroup',
	),
	'accountsReceivable.deleteCustomerItemCrossReference': sageintacctSchemaEntry(
		'accountsReceivable.deleteCustomerItemCrossReference',
	),
	'accountsReceivable.deleteCustomerRefund': sageintacctSchemaEntry(
		'accountsReceivable.deleteCustomerRefund',
	),
	'accountsReceivable.deleteCustomerType': sageintacctSchemaEntry(
		'accountsReceivable.deleteCustomerType',
	),
	'accountsReceivable.deleteDunningLevel': sageintacctSchemaEntry(
		'accountsReceivable.deleteDunningLevel',
	),
	'accountsReceivable.deleteInvoice': sageintacctSchemaEntry(
		'accountsReceivable.deleteInvoice',
	),
	'accountsReceivable.deleteInvoiceLine': sageintacctSchemaEntry(
		'accountsReceivable.deleteInvoiceLine',
	),
	'accountsReceivable.deletePayment': sageintacctSchemaEntry(
		'accountsReceivable.deletePayment',
	),
	'accountsReceivable.deletePaymentSummary': sageintacctSchemaEntry(
		'accountsReceivable.deletePaymentSummary',
	),
	'accountsReceivable.deleteRecurringInvoice': sageintacctSchemaEntry(
		'accountsReceivable.deleteRecurringInvoice',
	),
	'accountsReceivable.deleteRecurringInvoiceLine': sageintacctSchemaEntry(
		'accountsReceivable.deleteRecurringInvoiceLine',
	),
	'accountsReceivable.deleteRevenueRecognitionTemplate': sageintacctSchemaEntry(
		'accountsReceivable.deleteRevenueRecognitionTemplate',
	),
	'accountsReceivable.deleteShippingMethod': sageintacctSchemaEntry(
		'accountsReceivable.deleteShippingMethod',
	),
	'accountsReceivable.deleteSummary': sageintacctSchemaEntry(
		'accountsReceivable.deleteSummary',
	),
	'accountsReceivable.deleteTerm': sageintacctSchemaEntry(
		'accountsReceivable.deleteTerm',
	),
	'accountsReceivable.deleteTerritory': sageintacctSchemaEntry(
		'accountsReceivable.deleteTerritory',
	),
	'accountsReceivable.deleteTerritoryGroup': sageintacctSchemaEntry(
		'accountsReceivable.deleteTerritoryGroup',
	),
	'accountsReceivable.generatePdfInvoice': sageintacctSchemaEntry(
		'accountsReceivable.generatePdfInvoice',
	),
	'accountsReceivable.getAccountLabel': sageintacctSchemaEntry(
		'accountsReceivable.getAccountLabel',
	),
	'accountsReceivable.getAdjustment': sageintacctSchemaEntry(
		'accountsReceivable.getAdjustment',
	),
	'accountsReceivable.getAdjustmentLine': sageintacctSchemaEntry(
		'accountsReceivable.getAdjustmentLine',
	),
	'accountsReceivable.getAdjustmentTaxEntry': sageintacctSchemaEntry(
		'accountsReceivable.getAdjustmentTaxEntry',
	),
	'accountsReceivable.getAdvance': sageintacctSchemaEntry(
		'accountsReceivable.getAdvance',
	),
	'accountsReceivable.getAdvanceLine': sageintacctSchemaEntry(
		'accountsReceivable.getAdvanceLine',
	),
	'accountsReceivable.getBillbackTemplate': sageintacctSchemaEntry(
		'accountsReceivable.getBillbackTemplate',
	),
	'accountsReceivable.getBillbackTemplateLine': sageintacctSchemaEntry(
		'accountsReceivable.getBillbackTemplateLine',
	),
	'accountsReceivable.getCustomer': sageintacctSchemaEntry(
		'accountsReceivable.getCustomer',
	),
	'accountsReceivable.getCustomerContact': sageintacctSchemaEntry(
		'accountsReceivable.getCustomerContact',
	),
	'accountsReceivable.getCustomerElectronicPayment': sageintacctSchemaEntry(
		'accountsReceivable.getCustomerElectronicPayment',
	),
	'accountsReceivable.getCustomerEmailTemplate': sageintacctSchemaEntry(
		'accountsReceivable.getCustomerEmailTemplate',
	),
	'accountsReceivable.getCustomerGroup': sageintacctSchemaEntry(
		'accountsReceivable.getCustomerGroup',
	),
	'accountsReceivable.getCustomerItemCrossReference': sageintacctSchemaEntry(
		'accountsReceivable.getCustomerItemCrossReference',
	),
	'accountsReceivable.getCustomerMessage': sageintacctSchemaEntry(
		'accountsReceivable.getCustomerMessage',
	),
	'accountsReceivable.getCustomerRefund': sageintacctSchemaEntry(
		'accountsReceivable.getCustomerRefund',
	),
	'accountsReceivable.getCustomerRefundDetail': sageintacctSchemaEntry(
		'accountsReceivable.getCustomerRefundDetail',
	),
	'accountsReceivable.getCustomerRefundLine': sageintacctSchemaEntry(
		'accountsReceivable.getCustomerRefundLine',
	),
	'accountsReceivable.getCustomerRestrictedDepartment': sageintacctSchemaEntry(
		'accountsReceivable.getCustomerRestrictedDepartment',
	),
	'accountsReceivable.getCustomerRestrictedLocation': sageintacctSchemaEntry(
		'accountsReceivable.getCustomerRestrictedLocation',
	),
	'accountsReceivable.getCustomerTotal': sageintacctSchemaEntry(
		'accountsReceivable.getCustomerTotal',
	),
	'accountsReceivable.getCustomerType': sageintacctSchemaEntry(
		'accountsReceivable.getCustomerType',
	),
	'accountsReceivable.getDeliveryHistory': sageintacctSchemaEntry(
		'accountsReceivable.getDeliveryHistory',
	),
	'accountsReceivable.getDunningCustomer': sageintacctSchemaEntry(
		'accountsReceivable.getDunningCustomer',
	),
	'accountsReceivable.getDunningInvoice': sageintacctSchemaEntry(
		'accountsReceivable.getDunningInvoice',
	),
	'accountsReceivable.getDunningLevel': sageintacctSchemaEntry(
		'accountsReceivable.getDunningLevel',
	),
	'accountsReceivable.getDunningNotice': sageintacctSchemaEntry(
		'accountsReceivable.getDunningNotice',
	),
	'accountsReceivable.getInvoice': sageintacctSchemaEntry(
		'accountsReceivable.getInvoice',
	),
	'accountsReceivable.getInvoiceLine': sageintacctSchemaEntry(
		'accountsReceivable.getInvoiceLine',
	),
	'accountsReceivable.getInvoiceSummary': sageintacctSchemaEntry(
		'accountsReceivable.getInvoiceSummary',
	),
	'accountsReceivable.getInvoiceTaxEntry': sageintacctSchemaEntry(
		'accountsReceivable.getInvoiceTaxEntry',
	),
	'accountsReceivable.getManualDeposit': sageintacctSchemaEntry(
		'accountsReceivable.getManualDeposit',
	),
	'accountsReceivable.getManualDepositLine': sageintacctSchemaEntry(
		'accountsReceivable.getManualDepositLine',
	),
	'accountsReceivable.getManualDepositSummary': sageintacctSchemaEntry(
		'accountsReceivable.getManualDepositSummary',
	),
	'accountsReceivable.getPayment': sageintacctSchemaEntry(
		'accountsReceivable.getPayment',
	),
	'accountsReceivable.getPaymentDetail': sageintacctSchemaEntry(
		'accountsReceivable.getPaymentDetail',
	),
	'accountsReceivable.getPaymentLine': sageintacctSchemaEntry(
		'accountsReceivable.getPaymentLine',
	),
	'accountsReceivable.getPaymentSummary': sageintacctSchemaEntry(
		'accountsReceivable.getPaymentSummary',
	),
	'accountsReceivable.getRecurringInvoice': sageintacctSchemaEntry(
		'accountsReceivable.getRecurringInvoice',
	),
	'accountsReceivable.getRecurringInvoiceLine': sageintacctSchemaEntry(
		'accountsReceivable.getRecurringInvoiceLine',
	),
	'accountsReceivable.getRecurringInvoiceTaxEntry': sageintacctSchemaEntry(
		'accountsReceivable.getRecurringInvoiceTaxEntry',
	),
	'accountsReceivable.getRevenueRecognitionTemplate': sageintacctSchemaEntry(
		'accountsReceivable.getRevenueRecognitionTemplate',
	),
	'accountsReceivable.getShippingMethod': sageintacctSchemaEntry(
		'accountsReceivable.getShippingMethod',
	),
	'accountsReceivable.getSummary': sageintacctSchemaEntry(
		'accountsReceivable.getSummary',
	),
	'accountsReceivable.getTerm': sageintacctSchemaEntry(
		'accountsReceivable.getTerm',
	),
	'accountsReceivable.getTerritory': sageintacctSchemaEntry(
		'accountsReceivable.getTerritory',
	),
	'accountsReceivable.getTerritoryGroup': sageintacctSchemaEntry(
		'accountsReceivable.getTerritoryGroup',
	),
	'accountsReceivable.listAccountLabels': sageintacctSchemaEntry(
		'accountsReceivable.listAccountLabels',
	),
	'accountsReceivable.listAdjustmentLines': sageintacctSchemaEntry(
		'accountsReceivable.listAdjustmentLines',
	),
	'accountsReceivable.listAdjustmentTaxEntries': sageintacctSchemaEntry(
		'accountsReceivable.listAdjustmentTaxEntries',
	),
	'accountsReceivable.listAdjustments': sageintacctSchemaEntry(
		'accountsReceivable.listAdjustments',
	),
	'accountsReceivable.listAdvanceLines': sageintacctSchemaEntry(
		'accountsReceivable.listAdvanceLines',
	),
	'accountsReceivable.listAdvances': sageintacctSchemaEntry(
		'accountsReceivable.listAdvances',
	),
	'accountsReceivable.listBillbackTemplateLines': sageintacctSchemaEntry(
		'accountsReceivable.listBillbackTemplateLines',
	),
	'accountsReceivable.listBillbackTemplates': sageintacctSchemaEntry(
		'accountsReceivable.listBillbackTemplates',
	),
	'accountsReceivable.listCustomerContacts': sageintacctSchemaEntry(
		'accountsReceivable.listCustomerContacts',
	),
	'accountsReceivable.listCustomerElectronicPayments': sageintacctSchemaEntry(
		'accountsReceivable.listCustomerElectronicPayments',
	),
	'accountsReceivable.listCustomerEmailTemplates': sageintacctSchemaEntry(
		'accountsReceivable.listCustomerEmailTemplates',
	),
	'accountsReceivable.listCustomerGroups': sageintacctSchemaEntry(
		'accountsReceivable.listCustomerGroups',
	),
	'accountsReceivable.listCustomerItemCrossReferences': sageintacctSchemaEntry(
		'accountsReceivable.listCustomerItemCrossReferences',
	),
	'accountsReceivable.listCustomerMessages': sageintacctSchemaEntry(
		'accountsReceivable.listCustomerMessages',
	),
	'accountsReceivable.listCustomerRefundDetails': sageintacctSchemaEntry(
		'accountsReceivable.listCustomerRefundDetails',
	),
	'accountsReceivable.listCustomerRefundLines': sageintacctSchemaEntry(
		'accountsReceivable.listCustomerRefundLines',
	),
	'accountsReceivable.listCustomerRefunds': sageintacctSchemaEntry(
		'accountsReceivable.listCustomerRefunds',
	),
	'accountsReceivable.listCustomerRestrictedDepartments':
		sageintacctSchemaEntry(
			'accountsReceivable.listCustomerRestrictedDepartments',
		),
	'accountsReceivable.listCustomerRestrictedLocations': sageintacctSchemaEntry(
		'accountsReceivable.listCustomerRestrictedLocations',
	),
	'accountsReceivable.listCustomerTotals': sageintacctSchemaEntry(
		'accountsReceivable.listCustomerTotals',
	),
	'accountsReceivable.listCustomerTypes': sageintacctSchemaEntry(
		'accountsReceivable.listCustomerTypes',
	),
	'accountsReceivable.listCustomers': sageintacctSchemaEntry(
		'accountsReceivable.listCustomers',
	),
	'accountsReceivable.listDeliveryHistories': sageintacctSchemaEntry(
		'accountsReceivable.listDeliveryHistories',
	),
	'accountsReceivable.listDunningCustomers': sageintacctSchemaEntry(
		'accountsReceivable.listDunningCustomers',
	),
	'accountsReceivable.listDunningInvoices': sageintacctSchemaEntry(
		'accountsReceivable.listDunningInvoices',
	),
	'accountsReceivable.listDunningLevels': sageintacctSchemaEntry(
		'accountsReceivable.listDunningLevels',
	),
	'accountsReceivable.listDunningNotices': sageintacctSchemaEntry(
		'accountsReceivable.listDunningNotices',
	),
	'accountsReceivable.listInvoiceLines': sageintacctSchemaEntry(
		'accountsReceivable.listInvoiceLines',
	),
	'accountsReceivable.listInvoiceSummaries': sageintacctSchemaEntry(
		'accountsReceivable.listInvoiceSummaries',
	),
	'accountsReceivable.listInvoiceTaxEntries': sageintacctSchemaEntry(
		'accountsReceivable.listInvoiceTaxEntries',
	),
	'accountsReceivable.listInvoices': sageintacctSchemaEntry(
		'accountsReceivable.listInvoices',
	),
	'accountsReceivable.listManualDepositLines': sageintacctSchemaEntry(
		'accountsReceivable.listManualDepositLines',
	),
	'accountsReceivable.listManualDepositSummaries': sageintacctSchemaEntry(
		'accountsReceivable.listManualDepositSummaries',
	),
	'accountsReceivable.listManualDeposits': sageintacctSchemaEntry(
		'accountsReceivable.listManualDeposits',
	),
	'accountsReceivable.listPaymentDetails': sageintacctSchemaEntry(
		'accountsReceivable.listPaymentDetails',
	),
	'accountsReceivable.listPaymentLines': sageintacctSchemaEntry(
		'accountsReceivable.listPaymentLines',
	),
	'accountsReceivable.listPaymentSummaries': sageintacctSchemaEntry(
		'accountsReceivable.listPaymentSummaries',
	),
	'accountsReceivable.listPayments': sageintacctSchemaEntry(
		'accountsReceivable.listPayments',
	),
	'accountsReceivable.listRecurringInvoiceLines': sageintacctSchemaEntry(
		'accountsReceivable.listRecurringInvoiceLines',
	),
	'accountsReceivable.listRecurringInvoiceTaxEntries': sageintacctSchemaEntry(
		'accountsReceivable.listRecurringInvoiceTaxEntries',
	),
	'accountsReceivable.listRecurringInvoices': sageintacctSchemaEntry(
		'accountsReceivable.listRecurringInvoices',
	),
	'accountsReceivable.listRevenueRecognitionTemplates': sageintacctSchemaEntry(
		'accountsReceivable.listRevenueRecognitionTemplates',
	),
	'accountsReceivable.listShippingMethods': sageintacctSchemaEntry(
		'accountsReceivable.listShippingMethods',
	),
	'accountsReceivable.listSummaries': sageintacctSchemaEntry(
		'accountsReceivable.listSummaries',
	),
	'accountsReceivable.listTerms': sageintacctSchemaEntry(
		'accountsReceivable.listTerms',
	),
	'accountsReceivable.listTerritories': sageintacctSchemaEntry(
		'accountsReceivable.listTerritories',
	),
	'accountsReceivable.listTerritoryGroups': sageintacctSchemaEntry(
		'accountsReceivable.listTerritoryGroups',
	),
	'accountsReceivable.reclassifyAdjustment': sageintacctSchemaEntry(
		'accountsReceivable.reclassifyAdjustment',
	),
	'accountsReceivable.reclassifyInvoice': sageintacctSchemaEntry(
		'accountsReceivable.reclassifyInvoice',
	),
	'accountsReceivable.reverseAdjustment': sageintacctSchemaEntry(
		'accountsReceivable.reverseAdjustment',
	),
	'accountsReceivable.reverseAdvance': sageintacctSchemaEntry(
		'accountsReceivable.reverseAdvance',
	),
	'accountsReceivable.reverseCustomerRefund': sageintacctSchemaEntry(
		'accountsReceivable.reverseCustomerRefund',
	),
	'accountsReceivable.reverseInvoice': sageintacctSchemaEntry(
		'accountsReceivable.reverseInvoice',
	),
	'accountsReceivable.reversePayment': sageintacctSchemaEntry(
		'accountsReceivable.reversePayment',
	),
	'accountsReceivable.submitAdjustment': sageintacctSchemaEntry(
		'accountsReceivable.submitAdjustment',
	),
	'accountsReceivable.submitAdvance': sageintacctSchemaEntry(
		'accountsReceivable.submitAdvance',
	),
	'accountsReceivable.submitCustomerRefund': sageintacctSchemaEntry(
		'accountsReceivable.submitCustomerRefund',
	),
	'accountsReceivable.submitInvoice': sageintacctSchemaEntry(
		'accountsReceivable.submitInvoice',
	),
	'accountsReceivable.submitPayment': sageintacctSchemaEntry(
		'accountsReceivable.submitPayment',
	),
	'accountsReceivable.updateAccountLabel': sageintacctSchemaEntry(
		'accountsReceivable.updateAccountLabel',
	),
	'accountsReceivable.updateAdjustment': sageintacctSchemaEntry(
		'accountsReceivable.updateAdjustment',
	),
	'accountsReceivable.updateAdjustmentLine': sageintacctSchemaEntry(
		'accountsReceivable.updateAdjustmentLine',
	),
	'accountsReceivable.updateAdvance': sageintacctSchemaEntry(
		'accountsReceivable.updateAdvance',
	),
	'accountsReceivable.updateAdvanceLine': sageintacctSchemaEntry(
		'accountsReceivable.updateAdvanceLine',
	),
	'accountsReceivable.updateBillbackTemplate': sageintacctSchemaEntry(
		'accountsReceivable.updateBillbackTemplate',
	),
	'accountsReceivable.updateBillbackTemplateLine': sageintacctSchemaEntry(
		'accountsReceivable.updateBillbackTemplateLine',
	),
	'accountsReceivable.updateCustomer': sageintacctSchemaEntry(
		'accountsReceivable.updateCustomer',
	),
	'accountsReceivable.updateCustomerEmailTemplate': sageintacctSchemaEntry(
		'accountsReceivable.updateCustomerEmailTemplate',
	),
	'accountsReceivable.updateCustomerGroup': sageintacctSchemaEntry(
		'accountsReceivable.updateCustomerGroup',
	),
	'accountsReceivable.updateCustomerItemCrossReference': sageintacctSchemaEntry(
		'accountsReceivable.updateCustomerItemCrossReference',
	),
	'accountsReceivable.updateCustomerMessage': sageintacctSchemaEntry(
		'accountsReceivable.updateCustomerMessage',
	),
	'accountsReceivable.updateCustomerRefund': sageintacctSchemaEntry(
		'accountsReceivable.updateCustomerRefund',
	),
	'accountsReceivable.updateCustomerType': sageintacctSchemaEntry(
		'accountsReceivable.updateCustomerType',
	),
	'accountsReceivable.updateDunningLevel': sageintacctSchemaEntry(
		'accountsReceivable.updateDunningLevel',
	),
	'accountsReceivable.updateInvoice': sageintacctSchemaEntry(
		'accountsReceivable.updateInvoice',
	),
	'accountsReceivable.updateInvoiceLine': sageintacctSchemaEntry(
		'accountsReceivable.updateInvoiceLine',
	),
	'accountsReceivable.updatePaymentSummary': sageintacctSchemaEntry(
		'accountsReceivable.updatePaymentSummary',
	),
	'accountsReceivable.updateRecurringInvoice': sageintacctSchemaEntry(
		'accountsReceivable.updateRecurringInvoice',
	),
	'accountsReceivable.updateRecurringInvoiceLine': sageintacctSchemaEntry(
		'accountsReceivable.updateRecurringInvoiceLine',
	),
	'accountsReceivable.updateRevenueRecognitionTemplate': sageintacctSchemaEntry(
		'accountsReceivable.updateRevenueRecognitionTemplate',
	),
	'accountsReceivable.updateShippingMethod': sageintacctSchemaEntry(
		'accountsReceivable.updateShippingMethod',
	),
	'accountsReceivable.updateSummary': sageintacctSchemaEntry(
		'accountsReceivable.updateSummary',
	),
	'accountsReceivable.updateTerm': sageintacctSchemaEntry(
		'accountsReceivable.updateTerm',
	),
	'accountsReceivable.updateTerritory': sageintacctSchemaEntry(
		'accountsReceivable.updateTerritory',
	),
	'accountsReceivable.updateTerritoryGroup': sageintacctSchemaEntry(
		'accountsReceivable.updateTerritoryGroup',
	),
	'bulk.createJob': sageintacctSchemaEntry('bulk.createJob'),
	'bulk.getJobStatus': sageintacctSchemaEntry('bulk.getJobStatus'),
	'cashManagement.assignCustomerBankTransaction': sageintacctSchemaEntry(
		'cashManagement.assignCustomerBankTransaction',
	),
	'cashManagement.createArAdvanceTxnTemplate': sageintacctSchemaEntry(
		'cashManagement.createArAdvanceTxnTemplate',
	),
	'cashManagement.createBankFee': sageintacctSchemaEntry(
		'cashManagement.createBankFee',
	),
	'cashManagement.createBankFeed': sageintacctSchemaEntry(
		'cashManagement.createBankFeed',
	),
	'cashManagement.createBankReconciliation': sageintacctSchemaEntry(
		'cashManagement.createBankReconciliation',
	),
	'cashManagement.createBankTxnAssignmentRule': sageintacctSchemaEntry(
		'cashManagement.createBankTxnAssignmentRule',
	),
	'cashManagement.createBankTxnRule': sageintacctSchemaEntry(
		'cashManagement.createBankTxnRule',
	),
	'cashManagement.createBankTxnRuleSet': sageintacctSchemaEntry(
		'cashManagement.createBankTxnRuleSet',
	),
	'cashManagement.createBankTxnRuleSetRunLog': sageintacctSchemaEntry(
		'cashManagement.createBankTxnRuleSetRunLog',
	),
	'cashManagement.createCheckingAccount': sageintacctSchemaEntry(
		'cashManagement.createCheckingAccount',
	),
	'cashManagement.createCreditCardAccount': sageintacctSchemaEntry(
		'cashManagement.createCreditCardAccount',
	),
	'cashManagement.createCreditCardFee': sageintacctSchemaEntry(
		'cashManagement.createCreditCardFee',
	),
	'cashManagement.createCreditCardReconciliation': sageintacctSchemaEntry(
		'cashManagement.createCreditCardReconciliation',
	),
	'cashManagement.createCreditCardTxn': sageintacctSchemaEntry(
		'cashManagement.createCreditCardTxn',
	),
	'cashManagement.createCreditCardTxnTemplate': sageintacctSchemaEntry(
		'cashManagement.createCreditCardTxnTemplate',
	),
	'cashManagement.createDeposit': sageintacctSchemaEntry(
		'cashManagement.createDeposit',
	),
	'cashManagement.createFinancialInstitution': sageintacctSchemaEntry(
		'cashManagement.createFinancialInstitution',
	),
	'cashManagement.createFundsTransfer': sageintacctSchemaEntry(
		'cashManagement.createFundsTransfer',
	),
	'cashManagement.createJournalEntryTemplate': sageintacctSchemaEntry(
		'cashManagement.createJournalEntryTemplate',
	),
	'cashManagement.createOtherReceipt': sageintacctSchemaEntry(
		'cashManagement.createOtherReceipt',
	),
	'cashManagement.createPaymentProviderBankAccount': sageintacctSchemaEntry(
		'cashManagement.createPaymentProviderBankAccount',
	),
	'cashManagement.createReceivedPayment': sageintacctSchemaEntry(
		'cashManagement.createReceivedPayment',
	),
	'cashManagement.createSavingsAccount': sageintacctSchemaEntry(
		'cashManagement.createSavingsAccount',
	),
	'cashManagement.deleteArAdvanceTxnTemplate': sageintacctSchemaEntry(
		'cashManagement.deleteArAdvanceTxnTemplate',
	),
	'cashManagement.deleteBankFeed': sageintacctSchemaEntry(
		'cashManagement.deleteBankFeed',
	),
	'cashManagement.deleteBankFile': sageintacctSchemaEntry(
		'cashManagement.deleteBankFile',
	),
	'cashManagement.deleteBankTxnAssignmentRule': sageintacctSchemaEntry(
		'cashManagement.deleteBankTxnAssignmentRule',
	),
	'cashManagement.deleteBankTxnRule': sageintacctSchemaEntry(
		'cashManagement.deleteBankTxnRule',
	),
	'cashManagement.deleteBankTxnRuleMap': sageintacctSchemaEntry(
		'cashManagement.deleteBankTxnRuleMap',
	),
	'cashManagement.deleteBankTxnRuleSet': sageintacctSchemaEntry(
		'cashManagement.deleteBankTxnRuleSet',
	),
	'cashManagement.deleteCheckingAccount': sageintacctSchemaEntry(
		'cashManagement.deleteCheckingAccount',
	),
	'cashManagement.deleteCreditCardAccount': sageintacctSchemaEntry(
		'cashManagement.deleteCreditCardAccount',
	),
	'cashManagement.deleteCreditCardReconciliation': sageintacctSchemaEntry(
		'cashManagement.deleteCreditCardReconciliation',
	),
	'cashManagement.deleteCreditCardTxn': sageintacctSchemaEntry(
		'cashManagement.deleteCreditCardTxn',
	),
	'cashManagement.deleteCreditCardTxnTemplate': sageintacctSchemaEntry(
		'cashManagement.deleteCreditCardTxnTemplate',
	),
	'cashManagement.deleteFinancialInstitution': sageintacctSchemaEntry(
		'cashManagement.deleteFinancialInstitution',
	),
	'cashManagement.deleteJournalEntryTemplate': sageintacctSchemaEntry(
		'cashManagement.deleteJournalEntryTemplate',
	),
	'cashManagement.deleteOtherReceipt': sageintacctSchemaEntry(
		'cashManagement.deleteOtherReceipt',
	),
	'cashManagement.deleteSavingsAccount': sageintacctSchemaEntry(
		'cashManagement.deleteSavingsAccount',
	),
	'cashManagement.generateBankFile': sageintacctSchemaEntry(
		'cashManagement.generateBankFile',
	),
	'cashManagement.getArAdvanceTxnLineTemplate': sageintacctSchemaEntry(
		'cashManagement.getArAdvanceTxnLineTemplate',
	),
	'cashManagement.getArAdvanceTxnTemplate': sageintacctSchemaEntry(
		'cashManagement.getArAdvanceTxnTemplate',
	),
	'cashManagement.getBankAccount': sageintacctSchemaEntry(
		'cashManagement.getBankAccount',
	),
	'cashManagement.getBankFee': sageintacctSchemaEntry(
		'cashManagement.getBankFee',
	),
	'cashManagement.getBankFeeLine': sageintacctSchemaEntry(
		'cashManagement.getBankFeeLine',
	),
	'cashManagement.getBankFeeTaxEntry': sageintacctSchemaEntry(
		'cashManagement.getBankFeeTaxEntry',
	),
	'cashManagement.getBankFeed': sageintacctSchemaEntry(
		'cashManagement.getBankFeed',
	),
	'cashManagement.getBankFile': sageintacctSchemaEntry(
		'cashManagement.getBankFile',
	),
	'cashManagement.getBankFileDetail': sageintacctSchemaEntry(
		'cashManagement.getBankFileDetail',
	),
	'cashManagement.getBankReconciliation': sageintacctSchemaEntry(
		'cashManagement.getBankReconciliation',
	),
	'cashManagement.getBankReconciliationRecord': sageintacctSchemaEntry(
		'cashManagement.getBankReconciliationRecord',
	),
	'cashManagement.getBankTransaction': sageintacctSchemaEntry(
		'cashManagement.getBankTransaction',
	),
	'cashManagement.getBankTxnAssignmentRule': sageintacctSchemaEntry(
		'cashManagement.getBankTxnAssignmentRule',
	),
	'cashManagement.getBankTxnAssignmentRuleFilter': sageintacctSchemaEntry(
		'cashManagement.getBankTxnAssignmentRuleFilter',
	),
	'cashManagement.getBankTxnRule': sageintacctSchemaEntry(
		'cashManagement.getBankTxnRule',
	),
	'cashManagement.getBankTxnRuleFilter': sageintacctSchemaEntry(
		'cashManagement.getBankTxnRuleFilter',
	),
	'cashManagement.getBankTxnRuleGroup': sageintacctSchemaEntry(
		'cashManagement.getBankTxnRuleGroup',
	),
	'cashManagement.getBankTxnRuleMap': sageintacctSchemaEntry(
		'cashManagement.getBankTxnRuleMap',
	),
	'cashManagement.getBankTxnRuleMatch': sageintacctSchemaEntry(
		'cashManagement.getBankTxnRuleMatch',
	),
	'cashManagement.getBankTxnRuleSet': sageintacctSchemaEntry(
		'cashManagement.getBankTxnRuleSet',
	),
	'cashManagement.getBankTxnRuleSetRunDetail': sageintacctSchemaEntry(
		'cashManagement.getBankTxnRuleSetRunDetail',
	),
	'cashManagement.getBankTxnRuleSetRunLog': sageintacctSchemaEntry(
		'cashManagement.getBankTxnRuleSetRunLog',
	),
	'cashManagement.getCheckingAccount': sageintacctSchemaEntry(
		'cashManagement.getCheckingAccount',
	),
	'cashManagement.getCreditCardAccount': sageintacctSchemaEntry(
		'cashManagement.getCreditCardAccount',
	),
	'cashManagement.getCreditCardFee': sageintacctSchemaEntry(
		'cashManagement.getCreditCardFee',
	),
	'cashManagement.getCreditCardFeeLine': sageintacctSchemaEntry(
		'cashManagement.getCreditCardFeeLine',
	),
	'cashManagement.getCreditCardFeeTaxEntry': sageintacctSchemaEntry(
		'cashManagement.getCreditCardFeeTaxEntry',
	),
	'cashManagement.getCreditCardReconciliation': sageintacctSchemaEntry(
		'cashManagement.getCreditCardReconciliation',
	),
	'cashManagement.getCreditCardReconciliationRecord': sageintacctSchemaEntry(
		'cashManagement.getCreditCardReconciliationRecord',
	),
	'cashManagement.getCreditCardTxn': sageintacctSchemaEntry(
		'cashManagement.getCreditCardTxn',
	),
	'cashManagement.getCreditCardTxnLine': sageintacctSchemaEntry(
		'cashManagement.getCreditCardTxnLine',
	),
	'cashManagement.getCreditCardTxnLineTemplate': sageintacctSchemaEntry(
		'cashManagement.getCreditCardTxnLineTemplate',
	),
	'cashManagement.getCreditCardTxnTaxEntry': sageintacctSchemaEntry(
		'cashManagement.getCreditCardTxnTaxEntry',
	),
	'cashManagement.getCreditCardTxnTemplate': sageintacctSchemaEntry(
		'cashManagement.getCreditCardTxnTemplate',
	),
	'cashManagement.getDeposit': sageintacctSchemaEntry(
		'cashManagement.getDeposit',
	),
	'cashManagement.getDepositDetail': sageintacctSchemaEntry(
		'cashManagement.getDepositDetail',
	),
	'cashManagement.getDepositLine': sageintacctSchemaEntry(
		'cashManagement.getDepositLine',
	),
	'cashManagement.getFinancialInstitution': sageintacctSchemaEntry(
		'cashManagement.getFinancialInstitution',
	),
	'cashManagement.getFundsTransfer': sageintacctSchemaEntry(
		'cashManagement.getFundsTransfer',
	),
	'cashManagement.getFundsTransferLine': sageintacctSchemaEntry(
		'cashManagement.getFundsTransferLine',
	),
	'cashManagement.getInitialOpenItem': sageintacctSchemaEntry(
		'cashManagement.getInitialOpenItem',
	),
	'cashManagement.getJournalEntryLineTemplate': sageintacctSchemaEntry(
		'cashManagement.getJournalEntryLineTemplate',
	),
	'cashManagement.getJournalEntryTemplate': sageintacctSchemaEntry(
		'cashManagement.getJournalEntryTemplate',
	),
	'cashManagement.getOtherReceipt': sageintacctSchemaEntry(
		'cashManagement.getOtherReceipt',
	),
	'cashManagement.getOtherReceiptLine': sageintacctSchemaEntry(
		'cashManagement.getOtherReceiptLine',
	),
	'cashManagement.getOtherReceiptTaxEntry': sageintacctSchemaEntry(
		'cashManagement.getOtherReceiptTaxEntry',
	),
	'cashManagement.getPaymentProvider': sageintacctSchemaEntry(
		'cashManagement.getPaymentProvider',
	),
	'cashManagement.getPaymentProviderBankAccount': sageintacctSchemaEntry(
		'cashManagement.getPaymentProviderBankAccount',
	),
	'cashManagement.getProviderPaymentMethod': sageintacctSchemaEntry(
		'cashManagement.getProviderPaymentMethod',
	),
	'cashManagement.getReceivedPayment': sageintacctSchemaEntry(
		'cashManagement.getReceivedPayment',
	),
	'cashManagement.getReceivedPaymentLine': sageintacctSchemaEntry(
		'cashManagement.getReceivedPaymentLine',
	),
	'cashManagement.getReconciliationSourceRecord': sageintacctSchemaEntry(
		'cashManagement.getReconciliationSourceRecord',
	),
	'cashManagement.getSavingsAccount': sageintacctSchemaEntry(
		'cashManagement.getSavingsAccount',
	),
	'cashManagement.getUndepositedFund': sageintacctSchemaEntry(
		'cashManagement.getUndepositedFund',
	),
	'cashManagement.ignoreBankTransaction': sageintacctSchemaEntry(
		'cashManagement.ignoreBankTransaction',
	),
	'cashManagement.listArAdvanceTxnLineTemplates': sageintacctSchemaEntry(
		'cashManagement.listArAdvanceTxnLineTemplates',
	),
	'cashManagement.listArAdvanceTxnTemplates': sageintacctSchemaEntry(
		'cashManagement.listArAdvanceTxnTemplates',
	),
	'cashManagement.listBankAccounts': sageintacctSchemaEntry(
		'cashManagement.listBankAccounts',
	),
	'cashManagement.listBankFeeLines': sageintacctSchemaEntry(
		'cashManagement.listBankFeeLines',
	),
	'cashManagement.listBankFeeTaxEntries': sageintacctSchemaEntry(
		'cashManagement.listBankFeeTaxEntries',
	),
	'cashManagement.listBankFeeds': sageintacctSchemaEntry(
		'cashManagement.listBankFeeds',
	),
	'cashManagement.listBankFees': sageintacctSchemaEntry(
		'cashManagement.listBankFees',
	),
	'cashManagement.listBankFileDetails': sageintacctSchemaEntry(
		'cashManagement.listBankFileDetails',
	),
	'cashManagement.listBankFiles': sageintacctSchemaEntry(
		'cashManagement.listBankFiles',
	),
	'cashManagement.listBankReconciliationRecords': sageintacctSchemaEntry(
		'cashManagement.listBankReconciliationRecords',
	),
	'cashManagement.listBankReconciliations': sageintacctSchemaEntry(
		'cashManagement.listBankReconciliations',
	),
	'cashManagement.listBankTransactions': sageintacctSchemaEntry(
		'cashManagement.listBankTransactions',
	),
	'cashManagement.listBankTxnAssignmentRuleFilters': sageintacctSchemaEntry(
		'cashManagement.listBankTxnAssignmentRuleFilters',
	),
	'cashManagement.listBankTxnAssignmentRules': sageintacctSchemaEntry(
		'cashManagement.listBankTxnAssignmentRules',
	),
	'cashManagement.listBankTxnRuleFilters': sageintacctSchemaEntry(
		'cashManagement.listBankTxnRuleFilters',
	),
	'cashManagement.listBankTxnRuleGroups': sageintacctSchemaEntry(
		'cashManagement.listBankTxnRuleGroups',
	),
	'cashManagement.listBankTxnRuleMaps': sageintacctSchemaEntry(
		'cashManagement.listBankTxnRuleMaps',
	),
	'cashManagement.listBankTxnRuleMatches': sageintacctSchemaEntry(
		'cashManagement.listBankTxnRuleMatches',
	),
	'cashManagement.listBankTxnRuleSetRunDetails': sageintacctSchemaEntry(
		'cashManagement.listBankTxnRuleSetRunDetails',
	),
	'cashManagement.listBankTxnRuleSetRunLogs': sageintacctSchemaEntry(
		'cashManagement.listBankTxnRuleSetRunLogs',
	),
	'cashManagement.listBankTxnRuleSets': sageintacctSchemaEntry(
		'cashManagement.listBankTxnRuleSets',
	),
	'cashManagement.listBankTxnRules': sageintacctSchemaEntry(
		'cashManagement.listBankTxnRules',
	),
	'cashManagement.listCheckingAccounts': sageintacctSchemaEntry(
		'cashManagement.listCheckingAccounts',
	),
	'cashManagement.listCreditCardAccounts': sageintacctSchemaEntry(
		'cashManagement.listCreditCardAccounts',
	),
	'cashManagement.listCreditCardFeeLines': sageintacctSchemaEntry(
		'cashManagement.listCreditCardFeeLines',
	),
	'cashManagement.listCreditCardFeeTaxEntries': sageintacctSchemaEntry(
		'cashManagement.listCreditCardFeeTaxEntries',
	),
	'cashManagement.listCreditCardFees': sageintacctSchemaEntry(
		'cashManagement.listCreditCardFees',
	),
	'cashManagement.listCreditCardReconciliationRecords': sageintacctSchemaEntry(
		'cashManagement.listCreditCardReconciliationRecords',
	),
	'cashManagement.listCreditCardReconciliations': sageintacctSchemaEntry(
		'cashManagement.listCreditCardReconciliations',
	),
	'cashManagement.listCreditCardTxnLineTemplates': sageintacctSchemaEntry(
		'cashManagement.listCreditCardTxnLineTemplates',
	),
	'cashManagement.listCreditCardTxnLines': sageintacctSchemaEntry(
		'cashManagement.listCreditCardTxnLines',
	),
	'cashManagement.listCreditCardTxnTaxEntries': sageintacctSchemaEntry(
		'cashManagement.listCreditCardTxnTaxEntries',
	),
	'cashManagement.listCreditCardTxnTemplates': sageintacctSchemaEntry(
		'cashManagement.listCreditCardTxnTemplates',
	),
	'cashManagement.listCreditCardTxns': sageintacctSchemaEntry(
		'cashManagement.listCreditCardTxns',
	),
	'cashManagement.listDepositDetails': sageintacctSchemaEntry(
		'cashManagement.listDepositDetails',
	),
	'cashManagement.listDepositLines': sageintacctSchemaEntry(
		'cashManagement.listDepositLines',
	),
	'cashManagement.listDeposits': sageintacctSchemaEntry(
		'cashManagement.listDeposits',
	),
	'cashManagement.listFinancialInstitutions': sageintacctSchemaEntry(
		'cashManagement.listFinancialInstitutions',
	),
	'cashManagement.listFundsTransferLines': sageintacctSchemaEntry(
		'cashManagement.listFundsTransferLines',
	),
	'cashManagement.listFundsTransfers': sageintacctSchemaEntry(
		'cashManagement.listFundsTransfers',
	),
	'cashManagement.listInitialOpenItems': sageintacctSchemaEntry(
		'cashManagement.listInitialOpenItems',
	),
	'cashManagement.listJournalEntryLineTemplates': sageintacctSchemaEntry(
		'cashManagement.listJournalEntryLineTemplates',
	),
	'cashManagement.listJournalEntryTemplates': sageintacctSchemaEntry(
		'cashManagement.listJournalEntryTemplates',
	),
	'cashManagement.listOtherReceiptLines': sageintacctSchemaEntry(
		'cashManagement.listOtherReceiptLines',
	),
	'cashManagement.listOtherReceiptTaxEntries': sageintacctSchemaEntry(
		'cashManagement.listOtherReceiptTaxEntries',
	),
	'cashManagement.listOtherReceipts': sageintacctSchemaEntry(
		'cashManagement.listOtherReceipts',
	),
	'cashManagement.listPaymentProviderBankAccounts': sageintacctSchemaEntry(
		'cashManagement.listPaymentProviderBankAccounts',
	),
	'cashManagement.listPaymentProviders': sageintacctSchemaEntry(
		'cashManagement.listPaymentProviders',
	),
	'cashManagement.listProviderPaymentMethods': sageintacctSchemaEntry(
		'cashManagement.listProviderPaymentMethods',
	),
	'cashManagement.listReceivedPaymentLines': sageintacctSchemaEntry(
		'cashManagement.listReceivedPaymentLines',
	),
	'cashManagement.listReceivedPayments': sageintacctSchemaEntry(
		'cashManagement.listReceivedPayments',
	),
	'cashManagement.listReconciliationSourceRecords': sageintacctSchemaEntry(
		'cashManagement.listReconciliationSourceRecords',
	),
	'cashManagement.listSavingsAccounts': sageintacctSchemaEntry(
		'cashManagement.listSavingsAccounts',
	),
	'cashManagement.listUndepositedFunds': sageintacctSchemaEntry(
		'cashManagement.listUndepositedFunds',
	),
	'cashManagement.reopenBankReconciliation': sageintacctSchemaEntry(
		'cashManagement.reopenBankReconciliation',
	),
	'cashManagement.reopenCreditCardReconciliation': sageintacctSchemaEntry(
		'cashManagement.reopenCreditCardReconciliation',
	),
	'cashManagement.reverseBankFee': sageintacctSchemaEntry(
		'cashManagement.reverseBankFee',
	),
	'cashManagement.reverseCreditCardFee': sageintacctSchemaEntry(
		'cashManagement.reverseCreditCardFee',
	),
	'cashManagement.reverseCreditCardTxn': sageintacctSchemaEntry(
		'cashManagement.reverseCreditCardTxn',
	),
	'cashManagement.reverseDeposit': sageintacctSchemaEntry(
		'cashManagement.reverseDeposit',
	),
	'cashManagement.reverseFundsTransfer': sageintacctSchemaEntry(
		'cashManagement.reverseFundsTransfer',
	),
	'cashManagement.reverseOtherReceipt': sageintacctSchemaEntry(
		'cashManagement.reverseOtherReceipt',
	),
	'cashManagement.stopIgnoringBankTransaction': sageintacctSchemaEntry(
		'cashManagement.stopIgnoringBankTransaction',
	),
	'cashManagement.updateArAdvanceTxnTemplate': sageintacctSchemaEntry(
		'cashManagement.updateArAdvanceTxnTemplate',
	),
	'cashManagement.updateBankFee': sageintacctSchemaEntry(
		'cashManagement.updateBankFee',
	),
	'cashManagement.updateBankTxnAssignmentRule': sageintacctSchemaEntry(
		'cashManagement.updateBankTxnAssignmentRule',
	),
	'cashManagement.updateBankTxnRule': sageintacctSchemaEntry(
		'cashManagement.updateBankTxnRule',
	),
	'cashManagement.updateBankTxnRuleSet': sageintacctSchemaEntry(
		'cashManagement.updateBankTxnRuleSet',
	),
	'cashManagement.updateCheckingAccount': sageintacctSchemaEntry(
		'cashManagement.updateCheckingAccount',
	),
	'cashManagement.updateCreditCardAccount': sageintacctSchemaEntry(
		'cashManagement.updateCreditCardAccount',
	),
	'cashManagement.updateCreditCardFee': sageintacctSchemaEntry(
		'cashManagement.updateCreditCardFee',
	),
	'cashManagement.updateCreditCardTxn': sageintacctSchemaEntry(
		'cashManagement.updateCreditCardTxn',
	),
	'cashManagement.updateCreditCardTxnTemplate': sageintacctSchemaEntry(
		'cashManagement.updateCreditCardTxnTemplate',
	),
	'cashManagement.updateFinancialInstitution': sageintacctSchemaEntry(
		'cashManagement.updateFinancialInstitution',
	),
	'cashManagement.updateJournalEntryTemplate': sageintacctSchemaEntry(
		'cashManagement.updateJournalEntryTemplate',
	),
	'cashManagement.updateOtherReceipt': sageintacctSchemaEntry(
		'cashManagement.updateOtherReceipt',
	),
	'cashManagement.updatePaymentProviderBankAccount': sageintacctSchemaEntry(
		'cashManagement.updatePaymentProviderBankAccount',
	),
	'cashManagement.updateSavingsAccount': sageintacctSchemaEntry(
		'cashManagement.updateSavingsAccount',
	),
	'companyConfig.createAffiliateEntityGroup': sageintacctSchemaEntry(
		'companyConfig.createAffiliateEntityGroup',
	),
	'companyConfig.createAttachment': sageintacctSchemaEntry(
		'companyConfig.createAttachment',
	),
	'companyConfig.createClass': sageintacctSchemaEntry(
		'companyConfig.createClass',
	),
	'companyConfig.createClassGroup': sageintacctSchemaEntry(
		'companyConfig.createClassGroup',
	),
	'companyConfig.createCloudStorage': sageintacctSchemaEntry(
		'companyConfig.createCloudStorage',
	),
	'companyConfig.createCompanyMessage': sageintacctSchemaEntry(
		'companyConfig.createCompanyMessage',
	),
	'companyConfig.createContact': sageintacctSchemaEntry(
		'companyConfig.createContact',
	),
	'companyConfig.createCoverLetterTemplate': sageintacctSchemaEntry(
		'companyConfig.createCoverLetterTemplate',
	),
	'companyConfig.createDepartment': sageintacctSchemaEntry(
		'companyConfig.createDepartment',
	),
	'companyConfig.createDepartmentGroup': sageintacctSchemaEntry(
		'companyConfig.createDepartmentGroup',
	),
	'companyConfig.createDocumentSequence': sageintacctSchemaEntry(
		'companyConfig.createDocumentSequence',
	),
	'companyConfig.createEarningType': sageintacctSchemaEntry(
		'companyConfig.createEarningType',
	),
	'companyConfig.createEmailTemplate': sageintacctSchemaEntry(
		'companyConfig.createEmailTemplate',
	),
	'companyConfig.createEmployee': sageintacctSchemaEntry(
		'companyConfig.createEmployee',
	),
	'companyConfig.createEmployeeGroup': sageintacctSchemaEntry(
		'companyConfig.createEmployeeGroup',
	),
	'companyConfig.createEmployeeType': sageintacctSchemaEntry(
		'companyConfig.createEmployeeType',
	),
	'companyConfig.createEntity': sageintacctSchemaEntry(
		'companyConfig.createEntity',
	),
	'companyConfig.createExchangeRate': sageintacctSchemaEntry(
		'companyConfig.createExchangeRate',
	),
	'companyConfig.createExchangeRateLine': sageintacctSchemaEntry(
		'companyConfig.createExchangeRateLine',
	),
	'companyConfig.createExchangeRateType': sageintacctSchemaEntry(
		'companyConfig.createExchangeRateType',
	),
	'companyConfig.createExternalAuthorization': sageintacctSchemaEntry(
		'companyConfig.createExternalAuthorization',
	),
	'companyConfig.createFolder': sageintacctSchemaEntry(
		'companyConfig.createFolder',
	),
	'companyConfig.createHolidaySchedule': sageintacctSchemaEntry(
		'companyConfig.createHolidaySchedule',
	),
	'companyConfig.createLocation': sageintacctSchemaEntry(
		'companyConfig.createLocation',
	),
	'companyConfig.createLocationGroup': sageintacctSchemaEntry(
		'companyConfig.createLocationGroup',
	),
	'companyConfig.createRole': sageintacctSchemaEntry(
		'companyConfig.createRole',
	),
	'companyConfig.createSandbox': sageintacctSchemaEntry(
		'companyConfig.createSandbox',
	),
	'companyConfig.createTxnCurrency': sageintacctSchemaEntry(
		'companyConfig.createTxnCurrency',
	),
	'companyConfig.createUser': sageintacctSchemaEntry(
		'companyConfig.createUser',
	),
	'companyConfig.createUserGroup': sageintacctSchemaEntry(
		'companyConfig.createUserGroup',
	),
	'companyConfig.createUserGroupMember': sageintacctSchemaEntry(
		'companyConfig.createUserGroupMember',
	),
	'companyConfig.deleteAffiliateEntityGroup': sageintacctSchemaEntry(
		'companyConfig.deleteAffiliateEntityGroup',
	),
	'companyConfig.deleteAttachment': sageintacctSchemaEntry(
		'companyConfig.deleteAttachment',
	),
	'companyConfig.deleteClass': sageintacctSchemaEntry(
		'companyConfig.deleteClass',
	),
	'companyConfig.deleteClassGroup': sageintacctSchemaEntry(
		'companyConfig.deleteClassGroup',
	),
	'companyConfig.deleteCloudStorage': sageintacctSchemaEntry(
		'companyConfig.deleteCloudStorage',
	),
	'companyConfig.deleteCompanyMessage': sageintacctSchemaEntry(
		'companyConfig.deleteCompanyMessage',
	),
	'companyConfig.deleteContact': sageintacctSchemaEntry(
		'companyConfig.deleteContact',
	),
	'companyConfig.deleteCoverLetterTemplate': sageintacctSchemaEntry(
		'companyConfig.deleteCoverLetterTemplate',
	),
	'companyConfig.deleteDepartment': sageintacctSchemaEntry(
		'companyConfig.deleteDepartment',
	),
	'companyConfig.deleteDepartmentGroup': sageintacctSchemaEntry(
		'companyConfig.deleteDepartmentGroup',
	),
	'companyConfig.deleteDocumentSequence': sageintacctSchemaEntry(
		'companyConfig.deleteDocumentSequence',
	),
	'companyConfig.deleteEarningType': sageintacctSchemaEntry(
		'companyConfig.deleteEarningType',
	),
	'companyConfig.deleteEmailTemplate': sageintacctSchemaEntry(
		'companyConfig.deleteEmailTemplate',
	),
	'companyConfig.deleteEmployee': sageintacctSchemaEntry(
		'companyConfig.deleteEmployee',
	),
	'companyConfig.deleteEmployeeGroup': sageintacctSchemaEntry(
		'companyConfig.deleteEmployeeGroup',
	),
	'companyConfig.deleteEmployeeRate': sageintacctSchemaEntry(
		'companyConfig.deleteEmployeeRate',
	),
	'companyConfig.deleteEmployeeType': sageintacctSchemaEntry(
		'companyConfig.deleteEmployeeType',
	),
	'companyConfig.deleteEntity': sageintacctSchemaEntry(
		'companyConfig.deleteEntity',
	),
	'companyConfig.deleteExchangeRate': sageintacctSchemaEntry(
		'companyConfig.deleteExchangeRate',
	),
	'companyConfig.deleteExchangeRateLine': sageintacctSchemaEntry(
		'companyConfig.deleteExchangeRateLine',
	),
	'companyConfig.deleteExchangeRateType': sageintacctSchemaEntry(
		'companyConfig.deleteExchangeRateType',
	),
	'companyConfig.deleteFile': sageintacctSchemaEntry(
		'companyConfig.deleteFile',
	),
	'companyConfig.deleteFolder': sageintacctSchemaEntry(
		'companyConfig.deleteFolder',
	),
	'companyConfig.deleteHolidaySchedule': sageintacctSchemaEntry(
		'companyConfig.deleteHolidaySchedule',
	),
	'companyConfig.deleteInterEntityAdvancedMap': sageintacctSchemaEntry(
		'companyConfig.deleteInterEntityAdvancedMap',
	),
	'companyConfig.deleteInterEntityBasicMap': sageintacctSchemaEntry(
		'companyConfig.deleteInterEntityBasicMap',
	),
	'companyConfig.deleteLocation': sageintacctSchemaEntry(
		'companyConfig.deleteLocation',
	),
	'companyConfig.deleteLocationGroup': sageintacctSchemaEntry(
		'companyConfig.deleteLocationGroup',
	),
	'companyConfig.deleteRole': sageintacctSchemaEntry(
		'companyConfig.deleteRole',
	),
	'companyConfig.deleteSandbox': sageintacctSchemaEntry(
		'companyConfig.deleteSandbox',
	),
	'companyConfig.deleteTxnCurrency': sageintacctSchemaEntry(
		'companyConfig.deleteTxnCurrency',
	),
	'companyConfig.deleteUser': sageintacctSchemaEntry(
		'companyConfig.deleteUser',
	),
	'companyConfig.deleteUserGroup': sageintacctSchemaEntry(
		'companyConfig.deleteUserGroup',
	),
	'companyConfig.deleteUserGroupMember': sageintacctSchemaEntry(
		'companyConfig.deleteUserGroupMember',
	),
	'companyConfig.generateNextDocumentSequenceValue': sageintacctSchemaEntry(
		'companyConfig.generateNextDocumentSequenceValue',
	),
	'companyConfig.getAdvancedAuditHistory': sageintacctSchemaEntry(
		'companyConfig.getAdvancedAuditHistory',
	),
	'companyConfig.getAdvancedConsolidationPreference': sageintacctSchemaEntry(
		'companyConfig.getAdvancedConsolidationPreference',
	),
	'companyConfig.getAffiliateEntity': sageintacctSchemaEntry(
		'companyConfig.getAffiliateEntity',
	),
	'companyConfig.getAffiliateEntityGroup': sageintacctSchemaEntry(
		'companyConfig.getAffiliateEntityGroup',
	),
	'companyConfig.getAttachment': sageintacctSchemaEntry(
		'companyConfig.getAttachment',
	),
	'companyConfig.getAuditHistory': sageintacctSchemaEntry(
		'companyConfig.getAuditHistory',
	),
	'companyConfig.getClass': sageintacctSchemaEntry('companyConfig.getClass'),
	'companyConfig.getClassGroup': sageintacctSchemaEntry(
		'companyConfig.getClassGroup',
	),
	'companyConfig.getCloudStorage': sageintacctSchemaEntry(
		'companyConfig.getCloudStorage',
	),
	'companyConfig.getCompanyMessage': sageintacctSchemaEntry(
		'companyConfig.getCompanyMessage',
	),
	'companyConfig.getCompanyPreference': sageintacctSchemaEntry(
		'companyConfig.getCompanyPreference',
	),
	'companyConfig.getConsolidationPreference': sageintacctSchemaEntry(
		'companyConfig.getConsolidationPreference',
	),
	'companyConfig.getContact': sageintacctSchemaEntry(
		'companyConfig.getContact',
	),
	'companyConfig.getContactVersion': sageintacctSchemaEntry(
		'companyConfig.getContactVersion',
	),
	'companyConfig.getCoverLetterTemplate': sageintacctSchemaEntry(
		'companyConfig.getCoverLetterTemplate',
	),
	'companyConfig.getDepartment': sageintacctSchemaEntry(
		'companyConfig.getDepartment',
	),
	'companyConfig.getDepartmentGroup': sageintacctSchemaEntry(
		'companyConfig.getDepartmentGroup',
	),
	'companyConfig.getDepartmentGroupMember': sageintacctSchemaEntry(
		'companyConfig.getDepartmentGroupMember',
	),
	'companyConfig.getDocumentSequence': sageintacctSchemaEntry(
		'companyConfig.getDocumentSequence',
	),
	'companyConfig.getDocumentSequenceRollover': sageintacctSchemaEntry(
		'companyConfig.getDocumentSequenceRollover',
	),
	'companyConfig.getEarningType': sageintacctSchemaEntry(
		'companyConfig.getEarningType',
	),
	'companyConfig.getEmailDeliveryRecord': sageintacctSchemaEntry(
		'companyConfig.getEmailDeliveryRecord',
	),
	'companyConfig.getEmailTemplate': sageintacctSchemaEntry(
		'companyConfig.getEmailTemplate',
	),
	'companyConfig.getEmployee': sageintacctSchemaEntry(
		'companyConfig.getEmployee',
	),
	'companyConfig.getEmployeeBankFileSetup': sageintacctSchemaEntry(
		'companyConfig.getEmployeeBankFileSetup',
	),
	'companyConfig.getEmployeeGroup': sageintacctSchemaEntry(
		'companyConfig.getEmployeeGroup',
	),
	'companyConfig.getEmployeeRate': sageintacctSchemaEntry(
		'companyConfig.getEmployeeRate',
	),
	'companyConfig.getEmployeeType': sageintacctSchemaEntry(
		'companyConfig.getEmployeeType',
	),
	'companyConfig.getEntity': sageintacctSchemaEntry('companyConfig.getEntity'),
	'companyConfig.getExchangeRate': sageintacctSchemaEntry(
		'companyConfig.getExchangeRate',
	),
	'companyConfig.getExchangeRateLine': sageintacctSchemaEntry(
		'companyConfig.getExchangeRateLine',
	),
	'companyConfig.getExchangeRateType': sageintacctSchemaEntry(
		'companyConfig.getExchangeRateType',
	),
	'companyConfig.getExternalAuthorization': sageintacctSchemaEntry(
		'companyConfig.getExternalAuthorization',
	),
	'companyConfig.getFile': sageintacctSchemaEntry('companyConfig.getFile'),
	'companyConfig.getFolder': sageintacctSchemaEntry('companyConfig.getFolder'),
	'companyConfig.getHoliday': sageintacctSchemaEntry(
		'companyConfig.getHoliday',
	),
	'companyConfig.getHolidaySchedule': sageintacctSchemaEntry(
		'companyConfig.getHolidaySchedule',
	),
	'companyConfig.getInterEntityAccountMapping': sageintacctSchemaEntry(
		'companyConfig.getInterEntityAccountMapping',
	),
	'companyConfig.getInterEntityAdvancedMap': sageintacctSchemaEntry(
		'companyConfig.getInterEntityAdvancedMap',
	),
	'companyConfig.getInterEntityBasicMap': sageintacctSchemaEntry(
		'companyConfig.getInterEntityBasicMap',
	),
	'companyConfig.getLocation': sageintacctSchemaEntry(
		'companyConfig.getLocation',
	),
	'companyConfig.getLocationGroup': sageintacctSchemaEntry(
		'companyConfig.getLocationGroup',
	),
	'companyConfig.getLocationGroupMember': sageintacctSchemaEntry(
		'companyConfig.getLocationGroupMember',
	),
	'companyConfig.getMultiEntityPreference': sageintacctSchemaEntry(
		'companyConfig.getMultiEntityPreference',
	),
	'companyConfig.getOrderEntryPreference': sageintacctSchemaEntry(
		'companyConfig.getOrderEntryPreference',
	),
	'companyConfig.getPaymentProviderNotification': sageintacctSchemaEntry(
		'companyConfig.getPaymentProviderNotification',
	),
	'companyConfig.getPermission': sageintacctSchemaEntry(
		'companyConfig.getPermission',
	),
	'companyConfig.getPurchasingPreference': sageintacctSchemaEntry(
		'companyConfig.getPurchasingPreference',
	),
	'companyConfig.getRole': sageintacctSchemaEntry('companyConfig.getRole'),
	'companyConfig.getRolePermissionAssignment': sageintacctSchemaEntry(
		'companyConfig.getRolePermissionAssignment',
	),
	'companyConfig.getRoleUserGroupMap': sageintacctSchemaEntry(
		'companyConfig.getRoleUserGroupMap',
	),
	'companyConfig.getRoleUserMap': sageintacctSchemaEntry(
		'companyConfig.getRoleUserMap',
	),
	'companyConfig.getSandbox': sageintacctSchemaEntry(
		'companyConfig.getSandbox',
	),
	'companyConfig.getTxnCurrency': sageintacctSchemaEntry(
		'companyConfig.getTxnCurrency',
	),
	'companyConfig.getUser': sageintacctSchemaEntry('companyConfig.getUser'),
	'companyConfig.getUserGroup': sageintacctSchemaEntry(
		'companyConfig.getUserGroup',
	),
	'companyConfig.getUserGroupMember': sageintacctSchemaEntry(
		'companyConfig.getUserGroupMember',
	),
	'companyConfig.listAdvancedAuditHistories': sageintacctSchemaEntry(
		'companyConfig.listAdvancedAuditHistories',
	),
	'companyConfig.listAffiliateEntities': sageintacctSchemaEntry(
		'companyConfig.listAffiliateEntities',
	),
	'companyConfig.listAffiliateEntityGroups': sageintacctSchemaEntry(
		'companyConfig.listAffiliateEntityGroups',
	),
	'companyConfig.listAttachments': sageintacctSchemaEntry(
		'companyConfig.listAttachments',
	),
	'companyConfig.listAuditHistories': sageintacctSchemaEntry(
		'companyConfig.listAuditHistories',
	),
	'companyConfig.listClassGroups': sageintacctSchemaEntry(
		'companyConfig.listClassGroups',
	),
	'companyConfig.listClasses': sageintacctSchemaEntry(
		'companyConfig.listClasses',
	),
	'companyConfig.listCloudStorages': sageintacctSchemaEntry(
		'companyConfig.listCloudStorages',
	),
	'companyConfig.listCompanyMessages': sageintacctSchemaEntry(
		'companyConfig.listCompanyMessages',
	),
	'companyConfig.listContactVersions': sageintacctSchemaEntry(
		'companyConfig.listContactVersions',
	),
	'companyConfig.listContacts': sageintacctSchemaEntry(
		'companyConfig.listContacts',
	),
	'companyConfig.listCoverLetterTemplates': sageintacctSchemaEntry(
		'companyConfig.listCoverLetterTemplates',
	),
	'companyConfig.listDepartmentGroupMembers': sageintacctSchemaEntry(
		'companyConfig.listDepartmentGroupMembers',
	),
	'companyConfig.listDepartmentGroups': sageintacctSchemaEntry(
		'companyConfig.listDepartmentGroups',
	),
	'companyConfig.listDepartments': sageintacctSchemaEntry(
		'companyConfig.listDepartments',
	),
	'companyConfig.listDimensions': sageintacctSchemaEntry(
		'companyConfig.listDimensions',
	),
	'companyConfig.listDocumentSequenceRollovers': sageintacctSchemaEntry(
		'companyConfig.listDocumentSequenceRollovers',
	),
	'companyConfig.listDocumentSequences': sageintacctSchemaEntry(
		'companyConfig.listDocumentSequences',
	),
	'companyConfig.listEarningTypes': sageintacctSchemaEntry(
		'companyConfig.listEarningTypes',
	),
	'companyConfig.listEmailDeliveryRecords': sageintacctSchemaEntry(
		'companyConfig.listEmailDeliveryRecords',
	),
	'companyConfig.listEmailTemplates': sageintacctSchemaEntry(
		'companyConfig.listEmailTemplates',
	),
	'companyConfig.listEmployeeBankFileSetups': sageintacctSchemaEntry(
		'companyConfig.listEmployeeBankFileSetups',
	),
	'companyConfig.listEmployeeGroups': sageintacctSchemaEntry(
		'companyConfig.listEmployeeGroups',
	),
	'companyConfig.listEmployeeRates': sageintacctSchemaEntry(
		'companyConfig.listEmployeeRates',
	),
	'companyConfig.listEmployeeTypes': sageintacctSchemaEntry(
		'companyConfig.listEmployeeTypes',
	),
	'companyConfig.listEmployees': sageintacctSchemaEntry(
		'companyConfig.listEmployees',
	),
	'companyConfig.listEntities': sageintacctSchemaEntry(
		'companyConfig.listEntities',
	),
	'companyConfig.listExchangeRateLines': sageintacctSchemaEntry(
		'companyConfig.listExchangeRateLines',
	),
	'companyConfig.listExchangeRateTypes': sageintacctSchemaEntry(
		'companyConfig.listExchangeRateTypes',
	),
	'companyConfig.listExchangeRates': sageintacctSchemaEntry(
		'companyConfig.listExchangeRates',
	),
	'companyConfig.listExternalAuthorizations': sageintacctSchemaEntry(
		'companyConfig.listExternalAuthorizations',
	),
	'companyConfig.listFiles': sageintacctSchemaEntry('companyConfig.listFiles'),
	'companyConfig.listFolders': sageintacctSchemaEntry(
		'companyConfig.listFolders',
	),
	'companyConfig.listHolidaySchedules': sageintacctSchemaEntry(
		'companyConfig.listHolidaySchedules',
	),
	'companyConfig.listHolidays': sageintacctSchemaEntry(
		'companyConfig.listHolidays',
	),
	'companyConfig.listInterEntityAccountMappings': sageintacctSchemaEntry(
		'companyConfig.listInterEntityAccountMappings',
	),
	'companyConfig.listInterEntityAdvancedMaps': sageintacctSchemaEntry(
		'companyConfig.listInterEntityAdvancedMaps',
	),
	'companyConfig.listInterEntityBasicMaps': sageintacctSchemaEntry(
		'companyConfig.listInterEntityBasicMaps',
	),
	'companyConfig.listLocationGroupMembers': sageintacctSchemaEntry(
		'companyConfig.listLocationGroupMembers',
	),
	'companyConfig.listLocationGroups': sageintacctSchemaEntry(
		'companyConfig.listLocationGroups',
	),
	'companyConfig.listLocations': sageintacctSchemaEntry(
		'companyConfig.listLocations',
	),
	'companyConfig.listPaymentProviderNotifications': sageintacctSchemaEntry(
		'companyConfig.listPaymentProviderNotifications',
	),
	'companyConfig.listPermissions': sageintacctSchemaEntry(
		'companyConfig.listPermissions',
	),
	'companyConfig.listRolePermissionAssignments': sageintacctSchemaEntry(
		'companyConfig.listRolePermissionAssignments',
	),
	'companyConfig.listRoleUserGroupMaps': sageintacctSchemaEntry(
		'companyConfig.listRoleUserGroupMaps',
	),
	'companyConfig.listRoleUserMaps': sageintacctSchemaEntry(
		'companyConfig.listRoleUserMaps',
	),
	'companyConfig.listRoles': sageintacctSchemaEntry('companyConfig.listRoles'),
	'companyConfig.listSandboxes': sageintacctSchemaEntry(
		'companyConfig.listSandboxes',
	),
	'companyConfig.listTxnCurrencies': sageintacctSchemaEntry(
		'companyConfig.listTxnCurrencies',
	),
	'companyConfig.listUserGroupMembers': sageintacctSchemaEntry(
		'companyConfig.listUserGroupMembers',
	),
	'companyConfig.listUserGroups': sageintacctSchemaEntry(
		'companyConfig.listUserGroups',
	),
	'companyConfig.listUsers': sageintacctSchemaEntry('companyConfig.listUsers'),
	'companyConfig.refreshSandbox': sageintacctSchemaEntry(
		'companyConfig.refreshSandbox',
	),
	'companyConfig.setupAdvancedConsolidationPreference': sageintacctSchemaEntry(
		'companyConfig.setupAdvancedConsolidationPreference',
	),
	'companyConfig.updateAdvancedConsolidationPreference': sageintacctSchemaEntry(
		'companyConfig.updateAdvancedConsolidationPreference',
	),
	'companyConfig.updateAffiliateEntityGroup': sageintacctSchemaEntry(
		'companyConfig.updateAffiliateEntityGroup',
	),
	'companyConfig.updateAttachment': sageintacctSchemaEntry(
		'companyConfig.updateAttachment',
	),
	'companyConfig.updateClass': sageintacctSchemaEntry(
		'companyConfig.updateClass',
	),
	'companyConfig.updateClassGroup': sageintacctSchemaEntry(
		'companyConfig.updateClassGroup',
	),
	'companyConfig.updateCloudStorage': sageintacctSchemaEntry(
		'companyConfig.updateCloudStorage',
	),
	'companyConfig.updateCompanyMessage': sageintacctSchemaEntry(
		'companyConfig.updateCompanyMessage',
	),
	'companyConfig.updateCompanyPreference': sageintacctSchemaEntry(
		'companyConfig.updateCompanyPreference',
	),
	'companyConfig.updateConsolidationPreference': sageintacctSchemaEntry(
		'companyConfig.updateConsolidationPreference',
	),
	'companyConfig.updateContact': sageintacctSchemaEntry(
		'companyConfig.updateContact',
	),
	'companyConfig.updateCoverLetterTemplate': sageintacctSchemaEntry(
		'companyConfig.updateCoverLetterTemplate',
	),
	'companyConfig.updateDepartment': sageintacctSchemaEntry(
		'companyConfig.updateDepartment',
	),
	'companyConfig.updateDepartmentGroup': sageintacctSchemaEntry(
		'companyConfig.updateDepartmentGroup',
	),
	'companyConfig.updateDocumentSequence': sageintacctSchemaEntry(
		'companyConfig.updateDocumentSequence',
	),
	'companyConfig.updateEarningType': sageintacctSchemaEntry(
		'companyConfig.updateEarningType',
	),
	'companyConfig.updateEmailTemplate': sageintacctSchemaEntry(
		'companyConfig.updateEmailTemplate',
	),
	'companyConfig.updateEmployee': sageintacctSchemaEntry(
		'companyConfig.updateEmployee',
	),
	'companyConfig.updateEmployeeGroup': sageintacctSchemaEntry(
		'companyConfig.updateEmployeeGroup',
	),
	'companyConfig.updateEmployeeType': sageintacctSchemaEntry(
		'companyConfig.updateEmployeeType',
	),
	'companyConfig.updateEntity': sageintacctSchemaEntry(
		'companyConfig.updateEntity',
	),
	'companyConfig.updateExchangeRate': sageintacctSchemaEntry(
		'companyConfig.updateExchangeRate',
	),
	'companyConfig.updateExchangeRateLine': sageintacctSchemaEntry(
		'companyConfig.updateExchangeRateLine',
	),
	'companyConfig.updateExchangeRateType': sageintacctSchemaEntry(
		'companyConfig.updateExchangeRateType',
	),
	'companyConfig.updateExternalAuthorization': sageintacctSchemaEntry(
		'companyConfig.updateExternalAuthorization',
	),
	'companyConfig.updateFolder': sageintacctSchemaEntry(
		'companyConfig.updateFolder',
	),
	'companyConfig.updateHolidaySchedule': sageintacctSchemaEntry(
		'companyConfig.updateHolidaySchedule',
	),
	'companyConfig.updateInterEntityAccountMapping': sageintacctSchemaEntry(
		'companyConfig.updateInterEntityAccountMapping',
	),
	'companyConfig.updateLocation': sageintacctSchemaEntry(
		'companyConfig.updateLocation',
	),
	'companyConfig.updateLocationGroup': sageintacctSchemaEntry(
		'companyConfig.updateLocationGroup',
	),
	'companyConfig.updateMultiEntityPreference': sageintacctSchemaEntry(
		'companyConfig.updateMultiEntityPreference',
	),
	'companyConfig.updateOrderEntryPreference': sageintacctSchemaEntry(
		'companyConfig.updateOrderEntryPreference',
	),
	'companyConfig.updatePurchasingPreference': sageintacctSchemaEntry(
		'companyConfig.updatePurchasingPreference',
	),
	'companyConfig.updateRole': sageintacctSchemaEntry(
		'companyConfig.updateRole',
	),
	'companyConfig.updateRolePermissionAssignment': sageintacctSchemaEntry(
		'companyConfig.updateRolePermissionAssignment',
	),
	'companyConfig.updateSandbox': sageintacctSchemaEntry(
		'companyConfig.updateSandbox',
	),
	'companyConfig.updateTxnCurrency': sageintacctSchemaEntry(
		'companyConfig.updateTxnCurrency',
	),
	'companyConfig.updateUser': sageintacctSchemaEntry(
		'companyConfig.updateUser',
	),
	'companyConfig.updateUserGroup': sageintacctSchemaEntry(
		'companyConfig.updateUserGroup',
	),
	'consolidation.consolidateBook': sageintacctSchemaEntry(
		'consolidation.consolidateBook',
	),
	'consolidation.consolidateOwnershipStructure': sageintacctSchemaEntry(
		'consolidation.consolidateOwnershipStructure',
	),
	'consolidation.createAdjustmentJournal': sageintacctSchemaEntry(
		'consolidation.createAdjustmentJournal',
	),
	'consolidation.createBook': sageintacctSchemaEntry(
		'consolidation.createBook',
	),
	'consolidation.createEliminationAccount': sageintacctSchemaEntry(
		'consolidation.createEliminationAccount',
	),
	'consolidation.createEntity': sageintacctSchemaEntry(
		'consolidation.createEntity',
	),
	'consolidation.createOverrideAccount': sageintacctSchemaEntry(
		'consolidation.createOverrideAccount',
	),
	'consolidation.createOwnershipStructure': sageintacctSchemaEntry(
		'consolidation.createOwnershipStructure',
	),
	'consolidation.createOwnershipStructurePeriod': sageintacctSchemaEntry(
		'consolidation.createOwnershipStructurePeriod',
	),
	'consolidation.deleteAdjustmentJournal': sageintacctSchemaEntry(
		'consolidation.deleteAdjustmentJournal',
	),
	'consolidation.deleteBook': sageintacctSchemaEntry(
		'consolidation.deleteBook',
	),
	'consolidation.deleteEliminationAccount': sageintacctSchemaEntry(
		'consolidation.deleteEliminationAccount',
	),
	'consolidation.deleteEntity': sageintacctSchemaEntry(
		'consolidation.deleteEntity',
	),
	'consolidation.deleteOverrideAccount': sageintacctSchemaEntry(
		'consolidation.deleteOverrideAccount',
	),
	'consolidation.deleteOwnershipEntity': sageintacctSchemaEntry(
		'consolidation.deleteOwnershipEntity',
	),
	'consolidation.deleteOwnershipStructure': sageintacctSchemaEntry(
		'consolidation.deleteOwnershipStructure',
	),
	'consolidation.deleteOwnershipStructurePeriod': sageintacctSchemaEntry(
		'consolidation.deleteOwnershipStructurePeriod',
	),
	'consolidation.deleteOwnershipSubsidiaryEntity': sageintacctSchemaEntry(
		'consolidation.deleteOwnershipSubsidiaryEntity',
	),
	'consolidation.getAdjustmentJournal': sageintacctSchemaEntry(
		'consolidation.getAdjustmentJournal',
	),
	'consolidation.getBook': sageintacctSchemaEntry('consolidation.getBook'),
	'consolidation.getEliminationAccount': sageintacctSchemaEntry(
		'consolidation.getEliminationAccount',
	),
	'consolidation.getEntity': sageintacctSchemaEntry('consolidation.getEntity'),
	'consolidation.getOverrideAccount': sageintacctSchemaEntry(
		'consolidation.getOverrideAccount',
	),
	'consolidation.getOwnershipEntity': sageintacctSchemaEntry(
		'consolidation.getOwnershipEntity',
	),
	'consolidation.getOwnershipStructure': sageintacctSchemaEntry(
		'consolidation.getOwnershipStructure',
	),
	'consolidation.getOwnershipStructurePeriod': sageintacctSchemaEntry(
		'consolidation.getOwnershipStructurePeriod',
	),
	'consolidation.getOwnershipSubsidiaryEntity': sageintacctSchemaEntry(
		'consolidation.getOwnershipSubsidiaryEntity',
	),
	'consolidation.getRunStatus': sageintacctSchemaEntry(
		'consolidation.getRunStatus',
	),
	'consolidation.getTimePeriod': sageintacctSchemaEntry(
		'consolidation.getTimePeriod',
	),
	'consolidation.listAdjustmentJournals': sageintacctSchemaEntry(
		'consolidation.listAdjustmentJournals',
	),
	'consolidation.listBooks': sageintacctSchemaEntry('consolidation.listBooks'),
	'consolidation.listEliminationAccounts': sageintacctSchemaEntry(
		'consolidation.listEliminationAccounts',
	),
	'consolidation.listEntities': sageintacctSchemaEntry(
		'consolidation.listEntities',
	),
	'consolidation.listOverrideAccounts': sageintacctSchemaEntry(
		'consolidation.listOverrideAccounts',
	),
	'consolidation.listOwnershipEntities': sageintacctSchemaEntry(
		'consolidation.listOwnershipEntities',
	),
	'consolidation.listOwnershipStructurePeriods': sageintacctSchemaEntry(
		'consolidation.listOwnershipStructurePeriods',
	),
	'consolidation.listOwnershipStructures': sageintacctSchemaEntry(
		'consolidation.listOwnershipStructures',
	),
	'consolidation.listOwnershipSubsidiaryEntities': sageintacctSchemaEntry(
		'consolidation.listOwnershipSubsidiaryEntities',
	),
	'consolidation.listRunStatuses': sageintacctSchemaEntry(
		'consolidation.listRunStatuses',
	),
	'consolidation.listTimePeriods': sageintacctSchemaEntry(
		'consolidation.listTimePeriods',
	),
	'consolidation.updateAdjustmentJournal': sageintacctSchemaEntry(
		'consolidation.updateAdjustmentJournal',
	),
	'consolidation.updateBook': sageintacctSchemaEntry(
		'consolidation.updateBook',
	),
	'consolidation.updateEliminationAccount': sageintacctSchemaEntry(
		'consolidation.updateEliminationAccount',
	),
	'consolidation.updateEntity': sageintacctSchemaEntry(
		'consolidation.updateEntity',
	),
	'consolidation.updateOverrideAccount': sageintacctSchemaEntry(
		'consolidation.updateOverrideAccount',
	),
	'consolidation.updateOwnershipStructure': sageintacctSchemaEntry(
		'consolidation.updateOwnershipStructure',
	),
	'consolidation.updateOwnershipStructurePeriod': sageintacctSchemaEntry(
		'consolidation.updateOwnershipStructurePeriod',
	),
	'construction.createAccumulationType': sageintacctSchemaEntry(
		'construction.createAccumulationType',
	),
	'construction.createAdvancedRetainageStep': sageintacctSchemaEntry(
		'construction.createAdvancedRetainageStep',
	),
	'construction.createApRetainageRelease': sageintacctSchemaEntry(
		'construction.createApRetainageRelease',
	),
	'construction.createArRetainageRelease': sageintacctSchemaEntry(
		'construction.createArRetainageRelease',
	),
	'construction.createChangeRequest': sageintacctSchemaEntry(
		'construction.createChangeRequest',
	),
	'construction.createChangeRequestStatus': sageintacctSchemaEntry(
		'construction.createChangeRequestStatus',
	),
	'construction.createChangeRequestType': sageintacctSchemaEntry(
		'construction.createChangeRequestType',
	),
	'construction.createComplianceDefinition': sageintacctSchemaEntry(
		'construction.createComplianceDefinition',
	),
	'construction.createComplianceRecord': sageintacctSchemaEntry(
		'construction.createComplianceRecord',
	),
	'construction.createComplianceType': sageintacctSchemaEntry(
		'construction.createComplianceType',
	),
	'construction.createCostType': sageintacctSchemaEntry(
		'construction.createCostType',
	),
	'construction.createCostTypeObservedPercentCompleted': sageintacctSchemaEntry(
		'construction.createCostTypeObservedPercentCompleted',
	),
	'construction.createEmployeePosition': sageintacctSchemaEntry(
		'construction.createEmployeePosition',
	),
	'construction.createLaborClass': sageintacctSchemaEntry(
		'construction.createLaborClass',
	),
	'construction.createLaborShift': sageintacctSchemaEntry(
		'construction.createLaborShift',
	),
	'construction.createLaborUnion': sageintacctSchemaEntry(
		'construction.createLaborUnion',
	),
	'construction.createProjectBillableExpense': sageintacctSchemaEntry(
		'construction.createProjectBillableExpense',
	),
	'construction.createProjectChangeOrder': sageintacctSchemaEntry(
		'construction.createProjectChangeOrder',
	),
	'construction.createProjectContract': sageintacctSchemaEntry(
		'construction.createProjectContract',
	),
	'construction.createProjectContractLine': sageintacctSchemaEntry(
		'construction.createProjectContractLine',
	),
	'construction.createProjectContractLineTaskMap': sageintacctSchemaEntry(
		'construction.createProjectContractLineTaskMap',
	),
	'construction.createProjectContractType': sageintacctSchemaEntry(
		'construction.createProjectContractType',
	),
	'construction.createProjectEstimate': sageintacctSchemaEntry(
		'construction.createProjectEstimate',
	),
	'construction.createProjectEstimateType': sageintacctSchemaEntry(
		'construction.createProjectEstimateType',
	),
	'construction.createPropertyLease': sageintacctSchemaEntry(
		'construction.createPropertyLease',
	),
	'construction.createPropertyLeaseBusinessCategory': sageintacctSchemaEntry(
		'construction.createPropertyLeaseBusinessCategory',
	),
	'construction.createPropertyLeaseState': sageintacctSchemaEntry(
		'construction.createPropertyLeaseState',
	),
	'construction.createPropertyLeaseTerminationReason': sageintacctSchemaEntry(
		'construction.createPropertyLeaseTerminationReason',
	),
	'construction.createPropertyLeaseType': sageintacctSchemaEntry(
		'construction.createPropertyLeaseType',
	),
	'construction.createRateTable': sageintacctSchemaEntry(
		'construction.createRateTable',
	),
	'construction.createStandardCostType': sageintacctSchemaEntry(
		'construction.createStandardCostType',
	),
	'construction.createStandardTask': sageintacctSchemaEntry(
		'construction.createStandardTask',
	),
	'construction.createWorkOrder': sageintacctSchemaEntry(
		'construction.createWorkOrder',
	),
	'construction.createWorkOrderCallType': sageintacctSchemaEntry(
		'construction.createWorkOrderCallType',
	),
	'construction.createWorkOrderProblemCode': sageintacctSchemaEntry(
		'construction.createWorkOrderProblemCode',
	),
	'construction.createWorkOrderState': sageintacctSchemaEntry(
		'construction.createWorkOrderState',
	),
	'construction.createWorkOrderType': sageintacctSchemaEntry(
		'construction.createWorkOrderType',
	),
	'construction.deleteAccumulationType': sageintacctSchemaEntry(
		'construction.deleteAccumulationType',
	),
	'construction.deleteAdvancedRetainageStep': sageintacctSchemaEntry(
		'construction.deleteAdvancedRetainageStep',
	),
	'construction.deleteApRetainageRelease': sageintacctSchemaEntry(
		'construction.deleteApRetainageRelease',
	),
	'construction.deleteArRetainageRelease': sageintacctSchemaEntry(
		'construction.deleteArRetainageRelease',
	),
	'construction.deleteChangeRequest': sageintacctSchemaEntry(
		'construction.deleteChangeRequest',
	),
	'construction.deleteChangeRequestStatus': sageintacctSchemaEntry(
		'construction.deleteChangeRequestStatus',
	),
	'construction.deleteChangeRequestType': sageintacctSchemaEntry(
		'construction.deleteChangeRequestType',
	),
	'construction.deleteComplianceDefinition': sageintacctSchemaEntry(
		'construction.deleteComplianceDefinition',
	),
	'construction.deleteComplianceRecord': sageintacctSchemaEntry(
		'construction.deleteComplianceRecord',
	),
	'construction.deleteComplianceType': sageintacctSchemaEntry(
		'construction.deleteComplianceType',
	),
	'construction.deleteCostType': sageintacctSchemaEntry(
		'construction.deleteCostType',
	),
	'construction.deleteCostTypeObservedPercentCompleted': sageintacctSchemaEntry(
		'construction.deleteCostTypeObservedPercentCompleted',
	),
	'construction.deleteEmployeePosition': sageintacctSchemaEntry(
		'construction.deleteEmployeePosition',
	),
	'construction.deleteLaborClass': sageintacctSchemaEntry(
		'construction.deleteLaborClass',
	),
	'construction.deleteLaborShift': sageintacctSchemaEntry(
		'construction.deleteLaborShift',
	),
	'construction.deleteLaborUnion': sageintacctSchemaEntry(
		'construction.deleteLaborUnion',
	),
	'construction.deleteProjectBillableExpense': sageintacctSchemaEntry(
		'construction.deleteProjectBillableExpense',
	),
	'construction.deleteProjectChangeOrder': sageintacctSchemaEntry(
		'construction.deleteProjectChangeOrder',
	),
	'construction.deleteProjectContract': sageintacctSchemaEntry(
		'construction.deleteProjectContract',
	),
	'construction.deleteProjectContractLine': sageintacctSchemaEntry(
		'construction.deleteProjectContractLine',
	),
	'construction.deleteProjectContractLineEntry': sageintacctSchemaEntry(
		'construction.deleteProjectContractLineEntry',
	),
	'construction.deleteProjectContractLineTaskMap': sageintacctSchemaEntry(
		'construction.deleteProjectContractLineTaskMap',
	),
	'construction.deleteProjectContractType': sageintacctSchemaEntry(
		'construction.deleteProjectContractType',
	),
	'construction.deleteProjectEstimate': sageintacctSchemaEntry(
		'construction.deleteProjectEstimate',
	),
	'construction.deleteProjectEstimateType': sageintacctSchemaEntry(
		'construction.deleteProjectEstimateType',
	),
	'construction.deletePropertyLease': sageintacctSchemaEntry(
		'construction.deletePropertyLease',
	),
	'construction.deletePropertyLeaseBusinessCategory': sageintacctSchemaEntry(
		'construction.deletePropertyLeaseBusinessCategory',
	),
	'construction.deletePropertyLeaseState': sageintacctSchemaEntry(
		'construction.deletePropertyLeaseState',
	),
	'construction.deletePropertyLeaseTerminationReason': sageintacctSchemaEntry(
		'construction.deletePropertyLeaseTerminationReason',
	),
	'construction.deletePropertyLeaseType': sageintacctSchemaEntry(
		'construction.deletePropertyLeaseType',
	),
	'construction.deleteRateTable': sageintacctSchemaEntry(
		'construction.deleteRateTable',
	),
	'construction.deleteStandardCostType': sageintacctSchemaEntry(
		'construction.deleteStandardCostType',
	),
	'construction.deleteStandardTask': sageintacctSchemaEntry(
		'construction.deleteStandardTask',
	),
	'construction.deleteWorkOrder': sageintacctSchemaEntry(
		'construction.deleteWorkOrder',
	),
	'construction.deleteWorkOrderCallType': sageintacctSchemaEntry(
		'construction.deleteWorkOrderCallType',
	),
	'construction.deleteWorkOrderProblemCode': sageintacctSchemaEntry(
		'construction.deleteWorkOrderProblemCode',
	),
	'construction.deleteWorkOrderState': sageintacctSchemaEntry(
		'construction.deleteWorkOrderState',
	),
	'construction.deleteWorkOrderType': sageintacctSchemaEntry(
		'construction.deleteWorkOrderType',
	),
	'construction.getAccumulationType': sageintacctSchemaEntry(
		'construction.getAccumulationType',
	),
	'construction.getAdvancedRetainageStep': sageintacctSchemaEntry(
		'construction.getAdvancedRetainageStep',
	),
	'construction.getApReleasableRetainage': sageintacctSchemaEntry(
		'construction.getApReleasableRetainage',
	),
	'construction.getApRetainageRelease': sageintacctSchemaEntry(
		'construction.getApRetainageRelease',
	),
	'construction.getApRetainageReleaseLine': sageintacctSchemaEntry(
		'construction.getApRetainageReleaseLine',
	),
	'construction.getArReleasableRetainage': sageintacctSchemaEntry(
		'construction.getArReleasableRetainage',
	),
	'construction.getArRetainageRelease': sageintacctSchemaEntry(
		'construction.getArRetainageRelease',
	),
	'construction.getArRetainageReleaseLine': sageintacctSchemaEntry(
		'construction.getArRetainageReleaseLine',
	),
	'construction.getChangeRequest': sageintacctSchemaEntry(
		'construction.getChangeRequest',
	),
	'construction.getChangeRequestLine': sageintacctSchemaEntry(
		'construction.getChangeRequestLine',
	),
	'construction.getChangeRequestStatus': sageintacctSchemaEntry(
		'construction.getChangeRequestStatus',
	),
	'construction.getChangeRequestType': sageintacctSchemaEntry(
		'construction.getChangeRequestType',
	),
	'construction.getComplianceDefinition': sageintacctSchemaEntry(
		'construction.getComplianceDefinition',
	),
	'construction.getComplianceDefinitionAssociation': sageintacctSchemaEntry(
		'construction.getComplianceDefinitionAssociation',
	),
	'construction.getComplianceRecord': sageintacctSchemaEntry(
		'construction.getComplianceRecord',
	),
	'construction.getComplianceType': sageintacctSchemaEntry(
		'construction.getComplianceType',
	),
	'construction.getCostType': sageintacctSchemaEntry(
		'construction.getCostType',
	),
	'construction.getCostTypeObservedPercentCompleted': sageintacctSchemaEntry(
		'construction.getCostTypeObservedPercentCompleted',
	),
	'construction.getEmployeePosition': sageintacctSchemaEntry(
		'construction.getEmployeePosition',
	),
	'construction.getLaborClass': sageintacctSchemaEntry(
		'construction.getLaborClass',
	),
	'construction.getLaborShift': sageintacctSchemaEntry(
		'construction.getLaborShift',
	),
	'construction.getLaborUnion': sageintacctSchemaEntry(
		'construction.getLaborUnion',
	),
	'construction.getPrimaryDocumentAccountsPayableBill': sageintacctSchemaEntry(
		'construction.getPrimaryDocumentAccountsPayableBill',
	),
	'construction.getPrimaryDocumentAccountsPayablePayment':
		sageintacctSchemaEntry(
			'construction.getPrimaryDocumentAccountsPayablePayment',
		),
	'construction.getPrimaryDocumentDetail': sageintacctSchemaEntry(
		'construction.getPrimaryDocumentDetail',
	),
	'construction.getPrimaryDocumentRetainageRelease': sageintacctSchemaEntry(
		'construction.getPrimaryDocumentRetainageRelease',
	),
	'construction.getPrimaryDocumentSummary': sageintacctSchemaEntry(
		'construction.getPrimaryDocumentSummary',
	),
	'construction.getProjectBillableExpense': sageintacctSchemaEntry(
		'construction.getProjectBillableExpense',
	),
	'construction.getProjectChangeOrder': sageintacctSchemaEntry(
		'construction.getProjectChangeOrder',
	),
	'construction.getProjectContract': sageintacctSchemaEntry(
		'construction.getProjectContract',
	),
	'construction.getProjectContractBillingInvoiceDetail': sageintacctSchemaEntry(
		'construction.getProjectContractBillingInvoiceDetail',
	),
	'construction.getProjectContractBillingInvoiceSummary':
		sageintacctSchemaEntry(
			'construction.getProjectContractBillingInvoiceSummary',
		),
	'construction.getProjectContractLine': sageintacctSchemaEntry(
		'construction.getProjectContractLine',
	),
	'construction.getProjectContractLineEntry': sageintacctSchemaEntry(
		'construction.getProjectContractLineEntry',
	),
	'construction.getProjectContractLineTaskMap': sageintacctSchemaEntry(
		'construction.getProjectContractLineTaskMap',
	),
	'construction.getProjectContractType': sageintacctSchemaEntry(
		'construction.getProjectContractType',
	),
	'construction.getProjectEstimate': sageintacctSchemaEntry(
		'construction.getProjectEstimate',
	),
	'construction.getProjectEstimateLine': sageintacctSchemaEntry(
		'construction.getProjectEstimateLine',
	),
	'construction.getProjectEstimateType': sageintacctSchemaEntry(
		'construction.getProjectEstimateType',
	),
	'construction.getProjectExpense': sageintacctSchemaEntry(
		'construction.getProjectExpense',
	),
	'construction.getPropertyLease': sageintacctSchemaEntry(
		'construction.getPropertyLease',
	),
	'construction.getPropertyLeaseBusinessCategory': sageintacctSchemaEntry(
		'construction.getPropertyLeaseBusinessCategory',
	),
	'construction.getPropertyLeaseState': sageintacctSchemaEntry(
		'construction.getPropertyLeaseState',
	),
	'construction.getPropertyLeaseTenant': sageintacctSchemaEntry(
		'construction.getPropertyLeaseTenant',
	),
	'construction.getPropertyLeaseTerminationReason': sageintacctSchemaEntry(
		'construction.getPropertyLeaseTerminationReason',
	),
	'construction.getPropertyLeaseType': sageintacctSchemaEntry(
		'construction.getPropertyLeaseType',
	),
	'construction.getPropertyLeaseUnit': sageintacctSchemaEntry(
		'construction.getPropertyLeaseUnit',
	),
	'construction.getRateTable': sageintacctSchemaEntry(
		'construction.getRateTable',
	),
	'construction.getRateTableAccountsPayableLine': sageintacctSchemaEntry(
		'construction.getRateTableAccountsPayableLine',
	),
	'construction.getRateTableCreditCardLine': sageintacctSchemaEntry(
		'construction.getRateTableCreditCardLine',
	),
	'construction.getRateTableEmployeeExpenseLine': sageintacctSchemaEntry(
		'construction.getRateTableEmployeeExpenseLine',
	),
	'construction.getRateTableJournalLine': sageintacctSchemaEntry(
		'construction.getRateTableJournalLine',
	),
	'construction.getRateTablePurchasingLine': sageintacctSchemaEntry(
		'construction.getRateTablePurchasingLine',
	),
	'construction.getRateTableTimesheetLine': sageintacctSchemaEntry(
		'construction.getRateTableTimesheetLine',
	),
	'construction.getStandardCostType': sageintacctSchemaEntry(
		'construction.getStandardCostType',
	),
	'construction.getStandardTask': sageintacctSchemaEntry(
		'construction.getStandardTask',
	),
	'construction.getWorkOrder': sageintacctSchemaEntry(
		'construction.getWorkOrder',
	),
	'construction.getWorkOrderCallType': sageintacctSchemaEntry(
		'construction.getWorkOrderCallType',
	),
	'construction.getWorkOrderProblemCode': sageintacctSchemaEntry(
		'construction.getWorkOrderProblemCode',
	),
	'construction.getWorkOrderState': sageintacctSchemaEntry(
		'construction.getWorkOrderState',
	),
	'construction.getWorkOrderType': sageintacctSchemaEntry(
		'construction.getWorkOrderType',
	),
	'construction.listAccumulationTypes': sageintacctSchemaEntry(
		'construction.listAccumulationTypes',
	),
	'construction.listAdvancedRetainageSteps': sageintacctSchemaEntry(
		'construction.listAdvancedRetainageSteps',
	),
	'construction.listApReleasableRetainages': sageintacctSchemaEntry(
		'construction.listApReleasableRetainages',
	),
	'construction.listApRetainageReleaseLines': sageintacctSchemaEntry(
		'construction.listApRetainageReleaseLines',
	),
	'construction.listApRetainageReleases': sageintacctSchemaEntry(
		'construction.listApRetainageReleases',
	),
	'construction.listArReleasableRetainages': sageintacctSchemaEntry(
		'construction.listArReleasableRetainages',
	),
	'construction.listArRetainageReleaseLines': sageintacctSchemaEntry(
		'construction.listArRetainageReleaseLines',
	),
	'construction.listArRetainageReleases': sageintacctSchemaEntry(
		'construction.listArRetainageReleases',
	),
	'construction.listChangeRequestLines': sageintacctSchemaEntry(
		'construction.listChangeRequestLines',
	),
	'construction.listChangeRequestStatuses': sageintacctSchemaEntry(
		'construction.listChangeRequestStatuses',
	),
	'construction.listChangeRequestTypes': sageintacctSchemaEntry(
		'construction.listChangeRequestTypes',
	),
	'construction.listChangeRequests': sageintacctSchemaEntry(
		'construction.listChangeRequests',
	),
	'construction.listComplianceDefinitionAssociations': sageintacctSchemaEntry(
		'construction.listComplianceDefinitionAssociations',
	),
	'construction.listComplianceDefinitions': sageintacctSchemaEntry(
		'construction.listComplianceDefinitions',
	),
	'construction.listComplianceRecords': sageintacctSchemaEntry(
		'construction.listComplianceRecords',
	),
	'construction.listComplianceTypes': sageintacctSchemaEntry(
		'construction.listComplianceTypes',
	),
	'construction.listCostTypeObservedPercentCompleteds': sageintacctSchemaEntry(
		'construction.listCostTypeObservedPercentCompleteds',
	),
	'construction.listCostTypes': sageintacctSchemaEntry(
		'construction.listCostTypes',
	),
	'construction.listEmployeePositions': sageintacctSchemaEntry(
		'construction.listEmployeePositions',
	),
	'construction.listLaborClasses': sageintacctSchemaEntry(
		'construction.listLaborClasses',
	),
	'construction.listLaborShifts': sageintacctSchemaEntry(
		'construction.listLaborShifts',
	),
	'construction.listLaborUnions': sageintacctSchemaEntry(
		'construction.listLaborUnions',
	),
	'construction.listPrimaryDocumentAccountsPayableBills':
		sageintacctSchemaEntry(
			'construction.listPrimaryDocumentAccountsPayableBills',
		),
	'construction.listPrimaryDocumentAccountsPayablePayments':
		sageintacctSchemaEntry(
			'construction.listPrimaryDocumentAccountsPayablePayments',
		),
	'construction.listPrimaryDocumentDetails': sageintacctSchemaEntry(
		'construction.listPrimaryDocumentDetails',
	),
	'construction.listPrimaryDocumentRetainageReleases': sageintacctSchemaEntry(
		'construction.listPrimaryDocumentRetainageReleases',
	),
	'construction.listPrimaryDocumentSummaries': sageintacctSchemaEntry(
		'construction.listPrimaryDocumentSummaries',
	),
	'construction.listProjectBillableExpenses': sageintacctSchemaEntry(
		'construction.listProjectBillableExpenses',
	),
	'construction.listProjectChangeOrders': sageintacctSchemaEntry(
		'construction.listProjectChangeOrders',
	),
	'construction.listProjectContractBillingInvoiceDetails':
		sageintacctSchemaEntry(
			'construction.listProjectContractBillingInvoiceDetails',
		),
	'construction.listProjectContractBillingInvoiceSummaries':
		sageintacctSchemaEntry(
			'construction.listProjectContractBillingInvoiceSummaries',
		),
	'construction.listProjectContractLineEntries': sageintacctSchemaEntry(
		'construction.listProjectContractLineEntries',
	),
	'construction.listProjectContractLineTaskMaps': sageintacctSchemaEntry(
		'construction.listProjectContractLineTaskMaps',
	),
	'construction.listProjectContractLines': sageintacctSchemaEntry(
		'construction.listProjectContractLines',
	),
	'construction.listProjectContractTypes': sageintacctSchemaEntry(
		'construction.listProjectContractTypes',
	),
	'construction.listProjectContracts': sageintacctSchemaEntry(
		'construction.listProjectContracts',
	),
	'construction.listProjectEstimateLines': sageintacctSchemaEntry(
		'construction.listProjectEstimateLines',
	),
	'construction.listProjectEstimateTypes': sageintacctSchemaEntry(
		'construction.listProjectEstimateTypes',
	),
	'construction.listProjectEstimates': sageintacctSchemaEntry(
		'construction.listProjectEstimates',
	),
	'construction.listProjectExpenses': sageintacctSchemaEntry(
		'construction.listProjectExpenses',
	),
	'construction.listPropertyLeaseBusinessCategories': sageintacctSchemaEntry(
		'construction.listPropertyLeaseBusinessCategories',
	),
	'construction.listPropertyLeaseStates': sageintacctSchemaEntry(
		'construction.listPropertyLeaseStates',
	),
	'construction.listPropertyLeaseTenants': sageintacctSchemaEntry(
		'construction.listPropertyLeaseTenants',
	),
	'construction.listPropertyLeaseTerminationReasons': sageintacctSchemaEntry(
		'construction.listPropertyLeaseTerminationReasons',
	),
	'construction.listPropertyLeaseTypes': sageintacctSchemaEntry(
		'construction.listPropertyLeaseTypes',
	),
	'construction.listPropertyLeaseUnits': sageintacctSchemaEntry(
		'construction.listPropertyLeaseUnits',
	),
	'construction.listPropertyLeases': sageintacctSchemaEntry(
		'construction.listPropertyLeases',
	),
	'construction.listRateTableAccountsPayableLines': sageintacctSchemaEntry(
		'construction.listRateTableAccountsPayableLines',
	),
	'construction.listRateTableCreditCardLines': sageintacctSchemaEntry(
		'construction.listRateTableCreditCardLines',
	),
	'construction.listRateTableEmployeeExpenseLines': sageintacctSchemaEntry(
		'construction.listRateTableEmployeeExpenseLines',
	),
	'construction.listRateTableJournalLines': sageintacctSchemaEntry(
		'construction.listRateTableJournalLines',
	),
	'construction.listRateTablePurchasingLines': sageintacctSchemaEntry(
		'construction.listRateTablePurchasingLines',
	),
	'construction.listRateTableTimesheetLines': sageintacctSchemaEntry(
		'construction.listRateTableTimesheetLines',
	),
	'construction.listRateTables': sageintacctSchemaEntry(
		'construction.listRateTables',
	),
	'construction.listStandardCostTypes': sageintacctSchemaEntry(
		'construction.listStandardCostTypes',
	),
	'construction.listStandardTasks': sageintacctSchemaEntry(
		'construction.listStandardTasks',
	),
	'construction.listWorkOrderCallTypes': sageintacctSchemaEntry(
		'construction.listWorkOrderCallTypes',
	),
	'construction.listWorkOrderProblemCodes': sageintacctSchemaEntry(
		'construction.listWorkOrderProblemCodes',
	),
	'construction.listWorkOrderStates': sageintacctSchemaEntry(
		'construction.listWorkOrderStates',
	),
	'construction.listWorkOrderTypes': sageintacctSchemaEntry(
		'construction.listWorkOrderTypes',
	),
	'construction.listWorkOrders': sageintacctSchemaEntry(
		'construction.listWorkOrders',
	),
	'construction.updateAccumulationType': sageintacctSchemaEntry(
		'construction.updateAccumulationType',
	),
	'construction.updateAdvancedRetainageStep': sageintacctSchemaEntry(
		'construction.updateAdvancedRetainageStep',
	),
	'construction.updateApRetainageRelease': sageintacctSchemaEntry(
		'construction.updateApRetainageRelease',
	),
	'construction.updateArRetainageRelease': sageintacctSchemaEntry(
		'construction.updateArRetainageRelease',
	),
	'construction.updateChangeRequest': sageintacctSchemaEntry(
		'construction.updateChangeRequest',
	),
	'construction.updateChangeRequestStatus': sageintacctSchemaEntry(
		'construction.updateChangeRequestStatus',
	),
	'construction.updateChangeRequestType': sageintacctSchemaEntry(
		'construction.updateChangeRequestType',
	),
	'construction.updateComplianceDefinition': sageintacctSchemaEntry(
		'construction.updateComplianceDefinition',
	),
	'construction.updateComplianceRecord': sageintacctSchemaEntry(
		'construction.updateComplianceRecord',
	),
	'construction.updateComplianceType': sageintacctSchemaEntry(
		'construction.updateComplianceType',
	),
	'construction.updateCostType': sageintacctSchemaEntry(
		'construction.updateCostType',
	),
	'construction.updateCostTypeObservedPercentCompleted': sageintacctSchemaEntry(
		'construction.updateCostTypeObservedPercentCompleted',
	),
	'construction.updateEmployeePosition': sageintacctSchemaEntry(
		'construction.updateEmployeePosition',
	),
	'construction.updateLaborClass': sageintacctSchemaEntry(
		'construction.updateLaborClass',
	),
	'construction.updateLaborShift': sageintacctSchemaEntry(
		'construction.updateLaborShift',
	),
	'construction.updateLaborUnion': sageintacctSchemaEntry(
		'construction.updateLaborUnion',
	),
	'construction.updateProjectBillableExpense': sageintacctSchemaEntry(
		'construction.updateProjectBillableExpense',
	),
	'construction.updateProjectChangeOrder': sageintacctSchemaEntry(
		'construction.updateProjectChangeOrder',
	),
	'construction.updateProjectContract': sageintacctSchemaEntry(
		'construction.updateProjectContract',
	),
	'construction.updateProjectContractLine': sageintacctSchemaEntry(
		'construction.updateProjectContractLine',
	),
	'construction.updateProjectContractType': sageintacctSchemaEntry(
		'construction.updateProjectContractType',
	),
	'construction.updateProjectEstimate': sageintacctSchemaEntry(
		'construction.updateProjectEstimate',
	),
	'construction.updateProjectEstimateType': sageintacctSchemaEntry(
		'construction.updateProjectEstimateType',
	),
	'construction.updatePropertyLease': sageintacctSchemaEntry(
		'construction.updatePropertyLease',
	),
	'construction.updatePropertyLeaseBusinessCategory': sageintacctSchemaEntry(
		'construction.updatePropertyLeaseBusinessCategory',
	),
	'construction.updatePropertyLeaseState': sageintacctSchemaEntry(
		'construction.updatePropertyLeaseState',
	),
	'construction.updatePropertyLeaseTerminationReason': sageintacctSchemaEntry(
		'construction.updatePropertyLeaseTerminationReason',
	),
	'construction.updatePropertyLeaseType': sageintacctSchemaEntry(
		'construction.updatePropertyLeaseType',
	),
	'construction.updateRateTable': sageintacctSchemaEntry(
		'construction.updateRateTable',
	),
	'construction.updateStandardCostType': sageintacctSchemaEntry(
		'construction.updateStandardCostType',
	),
	'construction.updateStandardTask': sageintacctSchemaEntry(
		'construction.updateStandardTask',
	),
	'construction.updateWorkOrder': sageintacctSchemaEntry(
		'construction.updateWorkOrder',
	),
	'construction.updateWorkOrderCallType': sageintacctSchemaEntry(
		'construction.updateWorkOrderCallType',
	),
	'construction.updateWorkOrderProblemCode': sageintacctSchemaEntry(
		'construction.updateWorkOrderProblemCode',
	),
	'construction.updateWorkOrderState': sageintacctSchemaEntry(
		'construction.updateWorkOrderState',
	),
	'construction.updateWorkOrderType': sageintacctSchemaEntry(
		'construction.updateWorkOrderType',
	),
	'constructionForecasting.calculateWipProject': sageintacctSchemaEntry(
		'constructionForecasting.calculateWipProject',
	),
	'constructionForecasting.canPostWipPeriod': sageintacctSchemaEntry(
		'constructionForecasting.canPostWipPeriod',
	),
	'constructionForecasting.createWipPeriod': sageintacctSchemaEntry(
		'constructionForecasting.createWipPeriod',
	),
	'constructionForecasting.createWipProject': sageintacctSchemaEntry(
		'constructionForecasting.createWipProject',
	),
	'constructionForecasting.createWipProjectManagerForecast':
		sageintacctSchemaEntry(
			'constructionForecasting.createWipProjectManagerForecast',
		),
	'constructionForecasting.createWipProjectSetting': sageintacctSchemaEntry(
		'constructionForecasting.createWipProjectSetting',
	),
	'constructionForecasting.createWipSetup': sageintacctSchemaEntry(
		'constructionForecasting.createWipSetup',
	),
	'constructionForecasting.createWipSetupAccount': sageintacctSchemaEntry(
		'constructionForecasting.createWipSetupAccount',
	),
	'constructionForecasting.deleteWipPeriod': sageintacctSchemaEntry(
		'constructionForecasting.deleteWipPeriod',
	),
	'constructionForecasting.deleteWipProjectManagerForecast':
		sageintacctSchemaEntry(
			'constructionForecasting.deleteWipProjectManagerForecast',
		),
	'constructionForecasting.deleteWipProjectSetting': sageintacctSchemaEntry(
		'constructionForecasting.deleteWipProjectSetting',
	),
	'constructionForecasting.deleteWipSetupAccount': sageintacctSchemaEntry(
		'constructionForecasting.deleteWipSetupAccount',
	),
	'constructionForecasting.excludeRollupProjectFromWip': sageintacctSchemaEntry(
		'constructionForecasting.excludeRollupProjectFromWip',
	),
	'constructionForecasting.findRollupProjects': sageintacctSchemaEntry(
		'constructionForecasting.findRollupProjects',
	),
	'constructionForecasting.generateWipPeriod': sageintacctSchemaEntry(
		'constructionForecasting.generateWipPeriod',
	),
	'constructionForecasting.getAvailableWipReportingPeriods':
		sageintacctSchemaEntry(
			'constructionForecasting.getAvailableWipReportingPeriods',
		),
	'constructionForecasting.getNextWipReportingPeriod': sageintacctSchemaEntry(
		'constructionForecasting.getNextWipReportingPeriod',
	),
	'constructionForecasting.getWipForecastDetail': sageintacctSchemaEntry(
		'constructionForecasting.getWipForecastDetail',
	),
	'constructionForecasting.getWipJournalEntryHistory': sageintacctSchemaEntry(
		'constructionForecasting.getWipJournalEntryHistory',
	),
	'constructionForecasting.getWipPeriod': sageintacctSchemaEntry(
		'constructionForecasting.getWipPeriod',
	),
	'constructionForecasting.getWipPeriodWarnings': sageintacctSchemaEntry(
		'constructionForecasting.getWipPeriodWarnings',
	),
	'constructionForecasting.getWipProject': sageintacctSchemaEntry(
		'constructionForecasting.getWipProject',
	),
	'constructionForecasting.getWipProjectManagerForecast':
		sageintacctSchemaEntry(
			'constructionForecasting.getWipProjectManagerForecast',
		),
	'constructionForecasting.getWipProjectSetting': sageintacctSchemaEntry(
		'constructionForecasting.getWipProjectSetting',
	),
	'constructionForecasting.getWipSetup': sageintacctSchemaEntry(
		'constructionForecasting.getWipSetup',
	),
	'constructionForecasting.getWipSetupAccount': sageintacctSchemaEntry(
		'constructionForecasting.getWipSetupAccount',
	),
	'constructionForecasting.getWipTargetProject': sageintacctSchemaEntry(
		'constructionForecasting.getWipTargetProject',
	),
	'constructionForecasting.includeRollupProjectAsWip': sageintacctSchemaEntry(
		'constructionForecasting.includeRollupProjectAsWip',
	),
	'constructionForecasting.includeRollupProjectInProject':
		sageintacctSchemaEntry(
			'constructionForecasting.includeRollupProjectInProject',
		),
	'constructionForecasting.includeRollupProjectInRoot': sageintacctSchemaEntry(
		'constructionForecasting.includeRollupProjectInRoot',
	),
	'constructionForecasting.listPriorWipPeriods': sageintacctSchemaEntry(
		'constructionForecasting.listPriorWipPeriods',
	),
	'constructionForecasting.listWipForecastDetails': sageintacctSchemaEntry(
		'constructionForecasting.listWipForecastDetails',
	),
	'constructionForecasting.listWipPeriods': sageintacctSchemaEntry(
		'constructionForecasting.listWipPeriods',
	),
	'constructionForecasting.listWipProjectManagerForecasts':
		sageintacctSchemaEntry(
			'constructionForecasting.listWipProjectManagerForecasts',
		),
	'constructionForecasting.listWipProjectSettings': sageintacctSchemaEntry(
		'constructionForecasting.listWipProjectSettings',
	),
	'constructionForecasting.listWipProjects': sageintacctSchemaEntry(
		'constructionForecasting.listWipProjects',
	),
	'constructionForecasting.listWipSetupAccounts': sageintacctSchemaEntry(
		'constructionForecasting.listWipSetupAccounts',
	),
	'constructionForecasting.listWipSetups': sageintacctSchemaEntry(
		'constructionForecasting.listWipSetups',
	),
	'constructionForecasting.listWipTargetProjects': sageintacctSchemaEntry(
		'constructionForecasting.listWipTargetProjects',
	),
	'constructionForecasting.postWipJournalPeriod': sageintacctSchemaEntry(
		'constructionForecasting.postWipJournalPeriod',
	),
	'constructionForecasting.previewWipJournal': sageintacctSchemaEntry(
		'constructionForecasting.previewWipJournal',
	),
	'constructionForecasting.refreshWipPeriod': sageintacctSchemaEntry(
		'constructionForecasting.refreshWipPeriod',
	),
	'constructionForecasting.revertWipJournalPost': sageintacctSchemaEntry(
		'constructionForecasting.revertWipJournalPost',
	),
	'constructionForecasting.updateWipForecastDetail': sageintacctSchemaEntry(
		'constructionForecasting.updateWipForecastDetail',
	),
	'constructionForecasting.updateWipPeriod': sageintacctSchemaEntry(
		'constructionForecasting.updateWipPeriod',
	),
	'constructionForecasting.updateWipProject': sageintacctSchemaEntry(
		'constructionForecasting.updateWipProject',
	),
	'constructionForecasting.updateWipProjectManagerForecast':
		sageintacctSchemaEntry(
			'constructionForecasting.updateWipProjectManagerForecast',
		),
	'constructionForecasting.updateWipProjectSetting': sageintacctSchemaEntry(
		'constructionForecasting.updateWipProjectSetting',
	),
	'constructionForecasting.updateWipSetup': sageintacctSchemaEntry(
		'constructionForecasting.updateWipSetup',
	),
	'constructionForecasting.updateWipSetupAccount': sageintacctSchemaEntry(
		'constructionForecasting.updateWipSetupAccount',
	),
	'constructionForecasting.updateWipTargetProject': sageintacctSchemaEntry(
		'constructionForecasting.updateWipTargetProject',
	),
	'contracts.cancelContract': sageintacctSchemaEntry(
		'contracts.cancelContract',
	),
	'contracts.clearAllMeaContract': sageintacctSchemaEntry(
		'contracts.clearAllMeaContract',
	),
	'contracts.clearLastActiveMeaContract': sageintacctSchemaEntry(
		'contracts.clearLastActiveMeaContract',
	),
	'contracts.createBillingPriceList': sageintacctSchemaEntry(
		'contracts.createBillingPriceList',
	),
	'contracts.createBillingPriceListEntry': sageintacctSchemaEntry(
		'contracts.createBillingPriceListEntry',
	),
	'contracts.createBillingPriceListEntryLineTier': sageintacctSchemaEntry(
		'contracts.createBillingPriceListEntryLineTier',
	),
	'contracts.createBillingTemplate': sageintacctSchemaEntry(
		'contracts.createBillingTemplate',
	),
	'contracts.createComplianceChecklistTask': sageintacctSchemaEntry(
		'contracts.createComplianceChecklistTask',
	),
	'contracts.createComplianceNote': sageintacctSchemaEntry(
		'contracts.createComplianceNote',
	),
	'contracts.createComplianceTask': sageintacctSchemaEntry(
		'contracts.createComplianceTask',
	),
	'contracts.createContract': sageintacctSchemaEntry(
		'contracts.createContract',
	),
	'contracts.createContractGroup': sageintacctSchemaEntry(
		'contracts.createContractGroup',
	),
	'contracts.createContractLine': sageintacctSchemaEntry(
		'contracts.createContractLine',
	),
	'contracts.createContractMeaAllocation': sageintacctSchemaEntry(
		'contracts.createContractMeaAllocation',
	),
	'contracts.createContractRenewalTemplate': sageintacctSchemaEntry(
		'contracts.createContractRenewalTemplate',
	),
	'contracts.createContractType': sageintacctSchemaEntry(
		'contracts.createContractType',
	),
	'contracts.createContractUsage': sageintacctSchemaEntry(
		'contracts.createContractUsage',
	),
	'contracts.createEvergreenTemplate': sageintacctSchemaEntry(
		'contracts.createEvergreenTemplate',
	),
	'contracts.createExpense': sageintacctSchemaEntry('contracts.createExpense'),
	'contracts.createExpenseTemplate': sageintacctSchemaEntry(
		'contracts.createExpenseTemplate',
	),
	'contracts.createMeaCategory': sageintacctSchemaEntry(
		'contracts.createMeaCategory',
	),
	'contracts.createMeaPriceList': sageintacctSchemaEntry(
		'contracts.createMeaPriceList',
	),
	'contracts.createMeaPriceListEntry': sageintacctSchemaEntry(
		'contracts.createMeaPriceListEntry',
	),
	'contracts.createRevenueTemplate': sageintacctSchemaEntry(
		'contracts.createRevenueTemplate',
	),
	'contracts.deleteBillingPriceList': sageintacctSchemaEntry(
		'contracts.deleteBillingPriceList',
	),
	'contracts.deleteBillingPriceListEntry': sageintacctSchemaEntry(
		'contracts.deleteBillingPriceListEntry',
	),
	'contracts.deleteBillingPriceListEntryLine': sageintacctSchemaEntry(
		'contracts.deleteBillingPriceListEntryLine',
	),
	'contracts.deleteBillingPriceListEntryLineTier': sageintacctSchemaEntry(
		'contracts.deleteBillingPriceListEntryLineTier',
	),
	'contracts.deleteBillingTemplate': sageintacctSchemaEntry(
		'contracts.deleteBillingTemplate',
	),
	'contracts.deleteComplianceChecklistTask': sageintacctSchemaEntry(
		'contracts.deleteComplianceChecklistTask',
	),
	'contracts.deleteComplianceNote': sageintacctSchemaEntry(
		'contracts.deleteComplianceNote',
	),
	'contracts.deleteComplianceTask': sageintacctSchemaEntry(
		'contracts.deleteComplianceTask',
	),
	'contracts.deleteContract': sageintacctSchemaEntry(
		'contracts.deleteContract',
	),
	'contracts.deleteContractGroup': sageintacctSchemaEntry(
		'contracts.deleteContractGroup',
	),
	'contracts.deleteContractLine': sageintacctSchemaEntry(
		'contracts.deleteContractLine',
	),
	'contracts.deleteContractRenewalTemplate': sageintacctSchemaEntry(
		'contracts.deleteContractRenewalTemplate',
	),
	'contracts.deleteContractType': sageintacctSchemaEntry(
		'contracts.deleteContractType',
	),
	'contracts.deleteContractUsage': sageintacctSchemaEntry(
		'contracts.deleteContractUsage',
	),
	'contracts.deleteEvergreenTemplate': sageintacctSchemaEntry(
		'contracts.deleteEvergreenTemplate',
	),
	'contracts.deleteExpense': sageintacctSchemaEntry('contracts.deleteExpense'),
	'contracts.deleteExpenseTemplate': sageintacctSchemaEntry(
		'contracts.deleteExpenseTemplate',
	),
	'contracts.deleteMeaCategory': sageintacctSchemaEntry(
		'contracts.deleteMeaCategory',
	),
	'contracts.deleteMeaPriceList': sageintacctSchemaEntry(
		'contracts.deleteMeaPriceList',
	),
	'contracts.deleteMeaPriceListEntry': sageintacctSchemaEntry(
		'contracts.deleteMeaPriceListEntry',
	),
	'contracts.deleteMeaPriceListEntryLine': sageintacctSchemaEntry(
		'contracts.deleteMeaPriceListEntryLine',
	),
	'contracts.deleteRevenueTemplate': sageintacctSchemaEntry(
		'contracts.deleteRevenueTemplate',
	),
	'contracts.deliverContractLine': sageintacctSchemaEntry(
		'contracts.deliverContractLine',
	),
	'contracts.expireContract': sageintacctSchemaEntry(
		'contracts.expireContract',
	),
	'contracts.getBillingPriceList': sageintacctSchemaEntry(
		'contracts.getBillingPriceList',
	),
	'contracts.getBillingPriceListEntry': sageintacctSchemaEntry(
		'contracts.getBillingPriceListEntry',
	),
	'contracts.getBillingPriceListEntryLine': sageintacctSchemaEntry(
		'contracts.getBillingPriceListEntryLine',
	),
	'contracts.getBillingPriceListEntryLineTier': sageintacctSchemaEntry(
		'contracts.getBillingPriceListEntryLineTier',
	),
	'contracts.getBillingSchedule': sageintacctSchemaEntry(
		'contracts.getBillingSchedule',
	),
	'contracts.getBillingScheduleLine': sageintacctSchemaEntry(
		'contracts.getBillingScheduleLine',
	),
	'contracts.getBillingTemplate': sageintacctSchemaEntry(
		'contracts.getBillingTemplate',
	),
	'contracts.getBillingTemplateLine': sageintacctSchemaEntry(
		'contracts.getBillingTemplateLine',
	),
	'contracts.getBulkActionRunSummary': sageintacctSchemaEntry(
		'contracts.getBulkActionRunSummary',
	),
	'contracts.getComplianceChecklistTask': sageintacctSchemaEntry(
		'contracts.getComplianceChecklistTask',
	),
	'contracts.getComplianceNote': sageintacctSchemaEntry(
		'contracts.getComplianceNote',
	),
	'contracts.getComplianceTask': sageintacctSchemaEntry(
		'contracts.getComplianceTask',
	),
	'contracts.getContract': sageintacctSchemaEntry('contracts.getContract'),
	'contracts.getContractGroup': sageintacctSchemaEntry(
		'contracts.getContractGroup',
	),
	'contracts.getContractGroupMember': sageintacctSchemaEntry(
		'contracts.getContractGroupMember',
	),
	'contracts.getContractLine': sageintacctSchemaEntry(
		'contracts.getContractLine',
	),
	'contracts.getContractMeaAllocation': sageintacctSchemaEntry(
		'contracts.getContractMeaAllocation',
	),
	'contracts.getContractRenewalTemplate': sageintacctSchemaEntry(
		'contracts.getContractRenewalTemplate',
	),
	'contracts.getContractTxnHistory': sageintacctSchemaEntry(
		'contracts.getContractTxnHistory',
	),
	'contracts.getContractType': sageintacctSchemaEntry(
		'contracts.getContractType',
	),
	'contracts.getContractUsage': sageintacctSchemaEntry(
		'contracts.getContractUsage',
	),
	'contracts.getEvergreenTemplate': sageintacctSchemaEntry(
		'contracts.getEvergreenTemplate',
	),
	'contracts.getExpense': sageintacctSchemaEntry('contracts.getExpense'),
	'contracts.getExpenseSchedule': sageintacctSchemaEntry(
		'contracts.getExpenseSchedule',
	),
	'contracts.getExpenseScheduleLine': sageintacctSchemaEntry(
		'contracts.getExpenseScheduleLine',
	),
	'contracts.getExpenseTemplate': sageintacctSchemaEntry(
		'contracts.getExpenseTemplate',
	),
	'contracts.getExpenseTemplateLine': sageintacctSchemaEntry(
		'contracts.getExpenseTemplateLine',
	),
	'contracts.getHistoricalScheduleRun': sageintacctSchemaEntry(
		'contracts.getHistoricalScheduleRun',
	),
	'contracts.getMeaCategory': sageintacctSchemaEntry(
		'contracts.getMeaCategory',
	),
	'contracts.getMeaPriceList': sageintacctSchemaEntry(
		'contracts.getMeaPriceList',
	),
	'contracts.getMeaPriceListEntry': sageintacctSchemaEntry(
		'contracts.getMeaPriceListEntry',
	),
	'contracts.getMeaPriceListEntryLine': sageintacctSchemaEntry(
		'contracts.getMeaPriceListEntryLine',
	),
	'contracts.getRevenueSchedule': sageintacctSchemaEntry(
		'contracts.getRevenueSchedule',
	),
	'contracts.getRevenueScheduleLine': sageintacctSchemaEntry(
		'contracts.getRevenueScheduleLine',
	),
	'contracts.getRevenueTemplate': sageintacctSchemaEntry(
		'contracts.getRevenueTemplate',
	),
	'contracts.holdSchedulesContract': sageintacctSchemaEntry(
		'contracts.holdSchedulesContract',
	),
	'contracts.holdSchedulesContractLine': sageintacctSchemaEntry(
		'contracts.holdSchedulesContractLine',
	),
	'contracts.holdSchedulesExpense': sageintacctSchemaEntry(
		'contracts.holdSchedulesExpense',
	),
	'contracts.listBillingPriceListEntries': sageintacctSchemaEntry(
		'contracts.listBillingPriceListEntries',
	),
	'contracts.listBillingPriceListEntryLineTiers': sageintacctSchemaEntry(
		'contracts.listBillingPriceListEntryLineTiers',
	),
	'contracts.listBillingPriceListEntryLines': sageintacctSchemaEntry(
		'contracts.listBillingPriceListEntryLines',
	),
	'contracts.listBillingPriceLists': sageintacctSchemaEntry(
		'contracts.listBillingPriceLists',
	),
	'contracts.listBillingScheduleLines': sageintacctSchemaEntry(
		'contracts.listBillingScheduleLines',
	),
	'contracts.listBillingSchedules': sageintacctSchemaEntry(
		'contracts.listBillingSchedules',
	),
	'contracts.listBillingTemplateLines': sageintacctSchemaEntry(
		'contracts.listBillingTemplateLines',
	),
	'contracts.listBillingTemplates': sageintacctSchemaEntry(
		'contracts.listBillingTemplates',
	),
	'contracts.listBulkActionRunSummaries': sageintacctSchemaEntry(
		'contracts.listBulkActionRunSummaries',
	),
	'contracts.listComplianceChecklistTasks': sageintacctSchemaEntry(
		'contracts.listComplianceChecklistTasks',
	),
	'contracts.listComplianceNotes': sageintacctSchemaEntry(
		'contracts.listComplianceNotes',
	),
	'contracts.listComplianceTasks': sageintacctSchemaEntry(
		'contracts.listComplianceTasks',
	),
	'contracts.listContractGroupMembers': sageintacctSchemaEntry(
		'contracts.listContractGroupMembers',
	),
	'contracts.listContractGroups': sageintacctSchemaEntry(
		'contracts.listContractGroups',
	),
	'contracts.listContractLines': sageintacctSchemaEntry(
		'contracts.listContractLines',
	),
	'contracts.listContractMeaAllocations': sageintacctSchemaEntry(
		'contracts.listContractMeaAllocations',
	),
	'contracts.listContractRenewalTemplates': sageintacctSchemaEntry(
		'contracts.listContractRenewalTemplates',
	),
	'contracts.listContractTxnHistories': sageintacctSchemaEntry(
		'contracts.listContractTxnHistories',
	),
	'contracts.listContractTypes': sageintacctSchemaEntry(
		'contracts.listContractTypes',
	),
	'contracts.listContractUsages': sageintacctSchemaEntry(
		'contracts.listContractUsages',
	),
	'contracts.listContracts': sageintacctSchemaEntry('contracts.listContracts'),
	'contracts.listEvergreenTemplates': sageintacctSchemaEntry(
		'contracts.listEvergreenTemplates',
	),
	'contracts.listExpenseScheduleLines': sageintacctSchemaEntry(
		'contracts.listExpenseScheduleLines',
	),
	'contracts.listExpenseSchedules': sageintacctSchemaEntry(
		'contracts.listExpenseSchedules',
	),
	'contracts.listExpenseTemplateLines': sageintacctSchemaEntry(
		'contracts.listExpenseTemplateLines',
	),
	'contracts.listExpenseTemplates': sageintacctSchemaEntry(
		'contracts.listExpenseTemplates',
	),
	'contracts.listExpenses': sageintacctSchemaEntry('contracts.listExpenses'),
	'contracts.listHistoricalScheduleRuns': sageintacctSchemaEntry(
		'contracts.listHistoricalScheduleRuns',
	),
	'contracts.listMeaCategories': sageintacctSchemaEntry(
		'contracts.listMeaCategories',
	),
	'contracts.listMeaPriceListEntries': sageintacctSchemaEntry(
		'contracts.listMeaPriceListEntries',
	),
	'contracts.listMeaPriceListEntryLines': sageintacctSchemaEntry(
		'contracts.listMeaPriceListEntryLines',
	),
	'contracts.listMeaPriceLists': sageintacctSchemaEntry(
		'contracts.listMeaPriceLists',
	),
	'contracts.listRevenueScheduleLines': sageintacctSchemaEntry(
		'contracts.listRevenueScheduleLines',
	),
	'contracts.listRevenueSchedules': sageintacctSchemaEntry(
		'contracts.listRevenueSchedules',
	),
	'contracts.listRevenueTemplates': sageintacctSchemaEntry(
		'contracts.listRevenueTemplates',
	),
	'contracts.postContract': sageintacctSchemaEntry('contracts.postContract'),
	'contracts.postContractLine': sageintacctSchemaEntry(
		'contracts.postContractLine',
	),
	'contracts.postExpense': sageintacctSchemaEntry('contracts.postExpense'),
	'contracts.postExpenseScheduleLine': sageintacctSchemaEntry(
		'contracts.postExpenseScheduleLine',
	),
	'contracts.postRevenueScheduleLine': sageintacctSchemaEntry(
		'contracts.postRevenueScheduleLine',
	),
	'contracts.reallocateExpenseSchedule': sageintacctSchemaEntry(
		'contracts.reallocateExpenseSchedule',
	),
	'contracts.reallocateRevenueSchedule': sageintacctSchemaEntry(
		'contracts.reallocateRevenueSchedule',
	),
	'contracts.reestimateContractLine': sageintacctSchemaEntry(
		'contracts.reestimateContractLine',
	),
	'contracts.renewContract': sageintacctSchemaEntry('contracts.renewContract'),
	'contracts.resumeSchedulesContract': sageintacctSchemaEntry(
		'contracts.resumeSchedulesContract',
	),
	'contracts.resumeSchedulesContractLine': sageintacctSchemaEntry(
		'contracts.resumeSchedulesContractLine',
	),
	'contracts.resumeSchedulesExpense': sageintacctSchemaEntry(
		'contracts.resumeSchedulesExpense',
	),
	'contracts.revalueContractLine': sageintacctSchemaEntry(
		'contracts.revalueContractLine',
	),
	'contracts.uncancelContract': sageintacctSchemaEntry(
		'contracts.uncancelContract',
	),
	'contracts.uncancelContractLine': sageintacctSchemaEntry(
		'contracts.uncancelContractLine',
	),
	'contracts.unpostExpenseScheduleLine': sageintacctSchemaEntry(
		'contracts.unpostExpenseScheduleLine',
	),
	'contracts.unpostRevenueScheduleLine': sageintacctSchemaEntry(
		'contracts.unpostRevenueScheduleLine',
	),
	'contracts.updateBillingPriceList': sageintacctSchemaEntry(
		'contracts.updateBillingPriceList',
	),
	'contracts.updateBillingPriceListEntry': sageintacctSchemaEntry(
		'contracts.updateBillingPriceListEntry',
	),
	'contracts.updateBillingPriceListEntryLine': sageintacctSchemaEntry(
		'contracts.updateBillingPriceListEntryLine',
	),
	'contracts.updateBillingPriceListEntryLineTier': sageintacctSchemaEntry(
		'contracts.updateBillingPriceListEntryLineTier',
	),
	'contracts.updateBillingSchedule': sageintacctSchemaEntry(
		'contracts.updateBillingSchedule',
	),
	'contracts.updateBillingTemplate': sageintacctSchemaEntry(
		'contracts.updateBillingTemplate',
	),
	'contracts.updateComplianceChecklistTask': sageintacctSchemaEntry(
		'contracts.updateComplianceChecklistTask',
	),
	'contracts.updateComplianceNote': sageintacctSchemaEntry(
		'contracts.updateComplianceNote',
	),
	'contracts.updateComplianceTask': sageintacctSchemaEntry(
		'contracts.updateComplianceTask',
	),
	'contracts.updateContract': sageintacctSchemaEntry(
		'contracts.updateContract',
	),
	'contracts.updateContractGroup': sageintacctSchemaEntry(
		'contracts.updateContractGroup',
	),
	'contracts.updateContractLine': sageintacctSchemaEntry(
		'contracts.updateContractLine',
	),
	'contracts.updateContractRenewalTemplate': sageintacctSchemaEntry(
		'contracts.updateContractRenewalTemplate',
	),
	'contracts.updateContractType': sageintacctSchemaEntry(
		'contracts.updateContractType',
	),
	'contracts.updateContractUsage': sageintacctSchemaEntry(
		'contracts.updateContractUsage',
	),
	'contracts.updateEvergreenTemplate': sageintacctSchemaEntry(
		'contracts.updateEvergreenTemplate',
	),
	'contracts.updateExpense': sageintacctSchemaEntry('contracts.updateExpense'),
	'contracts.updateExpenseSchedule': sageintacctSchemaEntry(
		'contracts.updateExpenseSchedule',
	),
	'contracts.updateExpenseTemplate': sageintacctSchemaEntry(
		'contracts.updateExpenseTemplate',
	),
	'contracts.updateMeaCategory': sageintacctSchemaEntry(
		'contracts.updateMeaCategory',
	),
	'contracts.updateMeaPriceList': sageintacctSchemaEntry(
		'contracts.updateMeaPriceList',
	),
	'contracts.updateMeaPriceListEntry': sageintacctSchemaEntry(
		'contracts.updateMeaPriceListEntry',
	),
	'contracts.updateMeaPriceListEntryLine': sageintacctSchemaEntry(
		'contracts.updateMeaPriceListEntryLine',
	),
	'contracts.updateRevenueSchedule': sageintacctSchemaEntry(
		'contracts.updateRevenueSchedule',
	),
	'contracts.updateRevenueTemplate': sageintacctSchemaEntry(
		'contracts.updateRevenueTemplate',
	),
	'core.composite': sageintacctSchemaEntry('core.composite'),
	'core.createOperation': sageintacctSchemaEntry('core.createOperation'),
	'core.createSchedule': sageintacctSchemaEntry('core.createSchedule'),
	'core.createScheduledOperation': sageintacctSchemaEntry(
		'core.createScheduledOperation',
	),
	'core.createTxnDefinition': sageintacctSchemaEntry(
		'core.createTxnDefinition',
	),
	'core.createUserView': sageintacctSchemaEntry('core.createUserView'),
	'core.deleteOperation': sageintacctSchemaEntry('core.deleteOperation'),
	'core.deleteSchedule': sageintacctSchemaEntry('core.deleteSchedule'),
	'core.deleteScheduledOperation': sageintacctSchemaEntry(
		'core.deleteScheduledOperation',
	),
	'core.deleteTxnDefinition': sageintacctSchemaEntry(
		'core.deleteTxnDefinition',
	),
	'core.deleteUserView': sageintacctSchemaEntry('core.deleteUserView'),
	'core.export': sageintacctSchemaEntry('core.export'),
	'core.getModel': sageintacctSchemaEntry('core.getModel'),
	'core.getOperation': sageintacctSchemaEntry('core.getOperation'),
	'core.getSchedule': sageintacctSchemaEntry('core.getSchedule'),
	'core.getScheduledOperation': sageintacctSchemaEntry(
		'core.getScheduledOperation',
	),
	'core.getTxnDefinition': sageintacctSchemaEntry('core.getTxnDefinition'),
	'core.getUserView': sageintacctSchemaEntry('core.getUserView'),
	'core.listAllowedOperations': sageintacctSchemaEntry(
		'core.listAllowedOperations',
	),
	'core.listOperations': sageintacctSchemaEntry('core.listOperations'),
	'core.listScheduledOperations': sageintacctSchemaEntry(
		'core.listScheduledOperations',
	),
	'core.listSchedules': sageintacctSchemaEntry('core.listSchedules'),
	'core.listSystemViews': sageintacctSchemaEntry('core.listSystemViews'),
	'core.listTxnDefinitions': sageintacctSchemaEntry('core.listTxnDefinitions'),
	'core.listUserViews': sageintacctSchemaEntry('core.listUserViews'),
	'core.query': sageintacctSchemaEntry('core.query'),
	'core.updateOperation': sageintacctSchemaEntry('core.updateOperation'),
	'core.updateSchedule': sageintacctSchemaEntry('core.updateSchedule'),
	'core.updateScheduledOperation': sageintacctSchemaEntry(
		'core.updateScheduledOperation',
	),
	'core.updateTxnDefinition': sageintacctSchemaEntry(
		'core.updateTxnDefinition',
	),
	'core.updateUserView': sageintacctSchemaEntry('core.updateUserView'),
	'core.view': sageintacctSchemaEntry('core.view'),
	'expenses.createElectronicReceipt': sageintacctSchemaEntry(
		'expenses.createElectronicReceipt',
	),
	'expenses.createEmployeeExpense': sageintacctSchemaEntry(
		'expenses.createEmployeeExpense',
	),
	'expenses.createEmployeeExpenseAdjustment': sageintacctSchemaEntry(
		'expenses.createEmployeeExpenseAdjustment',
	),
	'expenses.createEmployeeExpenseAdjustmentLine': sageintacctSchemaEntry(
		'expenses.createEmployeeExpenseAdjustmentLine',
	),
	'expenses.createEmployeeExpenseLine': sageintacctSchemaEntry(
		'expenses.createEmployeeExpenseLine',
	),
	'expenses.createEmployeeExpensePaymentType': sageintacctSchemaEntry(
		'expenses.createEmployeeExpensePaymentType',
	),
	'expenses.createEmployeeExpenseSummary': sageintacctSchemaEntry(
		'expenses.createEmployeeExpenseSummary',
	),
	'expenses.createEmployeeExpenseType': sageintacctSchemaEntry(
		'expenses.createEmployeeExpenseType',
	),
	'expenses.deleteElectronicReceipt': sageintacctSchemaEntry(
		'expenses.deleteElectronicReceipt',
	),
	'expenses.deleteEmployeeExpense': sageintacctSchemaEntry(
		'expenses.deleteEmployeeExpense',
	),
	'expenses.deleteEmployeeExpenseAdjustment': sageintacctSchemaEntry(
		'expenses.deleteEmployeeExpenseAdjustment',
	),
	'expenses.deleteEmployeeExpenseAdjustmentLine': sageintacctSchemaEntry(
		'expenses.deleteEmployeeExpenseAdjustmentLine',
	),
	'expenses.deleteEmployeeExpenseLine': sageintacctSchemaEntry(
		'expenses.deleteEmployeeExpenseLine',
	),
	'expenses.deleteEmployeeExpensePaymentType': sageintacctSchemaEntry(
		'expenses.deleteEmployeeExpensePaymentType',
	),
	'expenses.deleteEmployeeExpenseSummary': sageintacctSchemaEntry(
		'expenses.deleteEmployeeExpenseSummary',
	),
	'expenses.deleteEmployeeExpenseType': sageintacctSchemaEntry(
		'expenses.deleteEmployeeExpenseType',
	),
	'expenses.getElectronicReceipt': sageintacctSchemaEntry(
		'expenses.getElectronicReceipt',
	),
	'expenses.getElectronicReceiptLine': sageintacctSchemaEntry(
		'expenses.getElectronicReceiptLine',
	),
	'expenses.getEmployeeExpense': sageintacctSchemaEntry(
		'expenses.getEmployeeExpense',
	),
	'expenses.getEmployeeExpenseAdjustment': sageintacctSchemaEntry(
		'expenses.getEmployeeExpenseAdjustment',
	),
	'expenses.getEmployeeExpenseAdjustmentLine': sageintacctSchemaEntry(
		'expenses.getEmployeeExpenseAdjustmentLine',
	),
	'expenses.getEmployeeExpenseApprovalRecord': sageintacctSchemaEntry(
		'expenses.getEmployeeExpenseApprovalRecord',
	),
	'expenses.getEmployeeExpenseLine': sageintacctSchemaEntry(
		'expenses.getEmployeeExpenseLine',
	),
	'expenses.getEmployeeExpensePaymentType': sageintacctSchemaEntry(
		'expenses.getEmployeeExpensePaymentType',
	),
	'expenses.getEmployeeExpenseSummary': sageintacctSchemaEntry(
		'expenses.getEmployeeExpenseSummary',
	),
	'expenses.getEmployeeExpenseTaxEntry': sageintacctSchemaEntry(
		'expenses.getEmployeeExpenseTaxEntry',
	),
	'expenses.getEmployeeExpenseType': sageintacctSchemaEntry(
		'expenses.getEmployeeExpenseType',
	),
	'expenses.getExpenseToApprove': sageintacctSchemaEntry(
		'expenses.getExpenseToApprove',
	),
	'expenses.getExpenseToApproveLine': sageintacctSchemaEntry(
		'expenses.getExpenseToApproveLine',
	),
	'expenses.getUnitRate': sageintacctSchemaEntry('expenses.getUnitRate'),
	'expenses.listElectronicReceiptLines': sageintacctSchemaEntry(
		'expenses.listElectronicReceiptLines',
	),
	'expenses.listElectronicReceipts': sageintacctSchemaEntry(
		'expenses.listElectronicReceipts',
	),
	'expenses.listEmployeeExpenseAdjustmentLines': sageintacctSchemaEntry(
		'expenses.listEmployeeExpenseAdjustmentLines',
	),
	'expenses.listEmployeeExpenseAdjustments': sageintacctSchemaEntry(
		'expenses.listEmployeeExpenseAdjustments',
	),
	'expenses.listEmployeeExpenseApprovalRecords': sageintacctSchemaEntry(
		'expenses.listEmployeeExpenseApprovalRecords',
	),
	'expenses.listEmployeeExpenseLines': sageintacctSchemaEntry(
		'expenses.listEmployeeExpenseLines',
	),
	'expenses.listEmployeeExpensePaymentTypes': sageintacctSchemaEntry(
		'expenses.listEmployeeExpensePaymentTypes',
	),
	'expenses.listEmployeeExpenseSummaries': sageintacctSchemaEntry(
		'expenses.listEmployeeExpenseSummaries',
	),
	'expenses.listEmployeeExpenseTaxEntries': sageintacctSchemaEntry(
		'expenses.listEmployeeExpenseTaxEntries',
	),
	'expenses.listEmployeeExpenseTypes': sageintacctSchemaEntry(
		'expenses.listEmployeeExpenseTypes',
	),
	'expenses.listEmployeeExpenses': sageintacctSchemaEntry(
		'expenses.listEmployeeExpenses',
	),
	'expenses.listExpenseToApproveLines': sageintacctSchemaEntry(
		'expenses.listExpenseToApproveLines',
	),
	'expenses.listExpenseToApproves': sageintacctSchemaEntry(
		'expenses.listExpenseToApproves',
	),
	'expenses.listUnitRates': sageintacctSchemaEntry('expenses.listUnitRates'),
	'expenses.recallEmployeeExpense': sageintacctSchemaEntry(
		'expenses.recallEmployeeExpense',
	),
	'expenses.reverseEmployeeExpense': sageintacctSchemaEntry(
		'expenses.reverseEmployeeExpense',
	),
	'expenses.updateElectronicReceipt': sageintacctSchemaEntry(
		'expenses.updateElectronicReceipt',
	),
	'expenses.updateEmployeeExpense': sageintacctSchemaEntry(
		'expenses.updateEmployeeExpense',
	),
	'expenses.updateEmployeeExpenseAdjustment': sageintacctSchemaEntry(
		'expenses.updateEmployeeExpenseAdjustment',
	),
	'expenses.updateEmployeeExpenseAdjustmentLine': sageintacctSchemaEntry(
		'expenses.updateEmployeeExpenseAdjustmentLine',
	),
	'expenses.updateEmployeeExpenseLine': sageintacctSchemaEntry(
		'expenses.updateEmployeeExpenseLine',
	),
	'expenses.updateEmployeeExpensePaymentType': sageintacctSchemaEntry(
		'expenses.updateEmployeeExpensePaymentType',
	),
	'expenses.updateEmployeeExpenseSummary': sageintacctSchemaEntry(
		'expenses.updateEmployeeExpenseSummary',
	),
	'expenses.updateEmployeeExpenseType': sageintacctSchemaEntry(
		'expenses.updateEmployeeExpenseType',
	),
	'fixedAssets.createAsset': sageintacctSchemaEntry('fixedAssets.createAsset'),
	'fixedAssets.createAssetClassification': sageintacctSchemaEntry(
		'fixedAssets.createAssetClassification',
	),
	'fixedAssets.createAssetDepreciationRule': sageintacctSchemaEntry(
		'fixedAssets.createAssetDepreciationRule',
	),
	'fixedAssets.createClassificationDepreciationRule': sageintacctSchemaEntry(
		'fixedAssets.createClassificationDepreciationRule',
	),
	'fixedAssets.createSetup': sageintacctSchemaEntry('fixedAssets.createSetup'),
	'fixedAssets.createSetupPostingRule': sageintacctSchemaEntry(
		'fixedAssets.createSetupPostingRule',
	),
	'fixedAssets.createTransferHistory': sageintacctSchemaEntry(
		'fixedAssets.createTransferHistory',
	),
	'fixedAssets.deleteAsset': sageintacctSchemaEntry('fixedAssets.deleteAsset'),
	'fixedAssets.deleteAssetClassification': sageintacctSchemaEntry(
		'fixedAssets.deleteAssetClassification',
	),
	'fixedAssets.deleteAssetDepreciationRule': sageintacctSchemaEntry(
		'fixedAssets.deleteAssetDepreciationRule',
	),
	'fixedAssets.deleteClassificationDepreciationRule': sageintacctSchemaEntry(
		'fixedAssets.deleteClassificationDepreciationRule',
	),
	'fixedAssets.deleteDisposal': sageintacctSchemaEntry(
		'fixedAssets.deleteDisposal',
	),
	'fixedAssets.deleteSetup': sageintacctSchemaEntry('fixedAssets.deleteSetup'),
	'fixedAssets.deleteSetupPostingRule': sageintacctSchemaEntry(
		'fixedAssets.deleteSetupPostingRule',
	),
	'fixedAssets.deleteTransferHistory': sageintacctSchemaEntry(
		'fixedAssets.deleteTransferHistory',
	),
	'fixedAssets.getAsset': sageintacctSchemaEntry('fixedAssets.getAsset'),
	'fixedAssets.getAssetClassification': sageintacctSchemaEntry(
		'fixedAssets.getAssetClassification',
	),
	'fixedAssets.getAssetDepreciationRule': sageintacctSchemaEntry(
		'fixedAssets.getAssetDepreciationRule',
	),
	'fixedAssets.getClassificationDepreciationRule': sageintacctSchemaEntry(
		'fixedAssets.getClassificationDepreciationRule',
	),
	'fixedAssets.getDepreciationMethod': sageintacctSchemaEntry(
		'fixedAssets.getDepreciationMethod',
	),
	'fixedAssets.getDepreciationSchedule': sageintacctSchemaEntry(
		'fixedAssets.getDepreciationSchedule',
	),
	'fixedAssets.getDepreciationScheduleEntry': sageintacctSchemaEntry(
		'fixedAssets.getDepreciationScheduleEntry',
	),
	'fixedAssets.getDisposal': sageintacctSchemaEntry('fixedAssets.getDisposal'),
	'fixedAssets.getDisposalDepreciationScheduleMap': sageintacctSchemaEntry(
		'fixedAssets.getDisposalDepreciationScheduleMap',
	),
	'fixedAssets.getSetup': sageintacctSchemaEntry('fixedAssets.getSetup'),
	'fixedAssets.getSetupPostingRule': sageintacctSchemaEntry(
		'fixedAssets.getSetupPostingRule',
	),
	'fixedAssets.getTransferHistory': sageintacctSchemaEntry(
		'fixedAssets.getTransferHistory',
	),
	'fixedAssets.getTransferJournalEntryMap': sageintacctSchemaEntry(
		'fixedAssets.getTransferJournalEntryMap',
	),
	'fixedAssets.listAssetClassifications': sageintacctSchemaEntry(
		'fixedAssets.listAssetClassifications',
	),
	'fixedAssets.listAssetDepreciationRules': sageintacctSchemaEntry(
		'fixedAssets.listAssetDepreciationRules',
	),
	'fixedAssets.listAssets': sageintacctSchemaEntry('fixedAssets.listAssets'),
	'fixedAssets.listClassificationDepreciationRules': sageintacctSchemaEntry(
		'fixedAssets.listClassificationDepreciationRules',
	),
	'fixedAssets.listDepreciationMethods': sageintacctSchemaEntry(
		'fixedAssets.listDepreciationMethods',
	),
	'fixedAssets.listDepreciationScheduleEntries': sageintacctSchemaEntry(
		'fixedAssets.listDepreciationScheduleEntries',
	),
	'fixedAssets.listDepreciationSchedules': sageintacctSchemaEntry(
		'fixedAssets.listDepreciationSchedules',
	),
	'fixedAssets.listDisposalDepreciationScheduleMaps': sageintacctSchemaEntry(
		'fixedAssets.listDisposalDepreciationScheduleMaps',
	),
	'fixedAssets.listDisposals': sageintacctSchemaEntry(
		'fixedAssets.listDisposals',
	),
	'fixedAssets.listSetupPostingRules': sageintacctSchemaEntry(
		'fixedAssets.listSetupPostingRules',
	),
	'fixedAssets.listSetups': sageintacctSchemaEntry('fixedAssets.listSetups'),
	'fixedAssets.listTransferHistories': sageintacctSchemaEntry(
		'fixedAssets.listTransferHistories',
	),
	'fixedAssets.listTransferJournalEntryMaps': sageintacctSchemaEntry(
		'fixedAssets.listTransferJournalEntryMaps',
	),
	'fixedAssets.updateAsset': sageintacctSchemaEntry('fixedAssets.updateAsset'),
	'fixedAssets.updateAssetClassification': sageintacctSchemaEntry(
		'fixedAssets.updateAssetClassification',
	),
	'fixedAssets.updateAssetDepreciationRule': sageintacctSchemaEntry(
		'fixedAssets.updateAssetDepreciationRule',
	),
	'fixedAssets.updateClassificationDepreciationRule': sageintacctSchemaEntry(
		'fixedAssets.updateClassificationDepreciationRule',
	),
	'fixedAssets.updateSetup': sageintacctSchemaEntry('fixedAssets.updateSetup'),
	'fixedAssets.updateSetupPostingRule': sageintacctSchemaEntry(
		'fixedAssets.updateSetupPostingRule',
	),
	'fixedAssets.updateTransferHistory': sageintacctSchemaEntry(
		'fixedAssets.updateTransferHistory',
	),
	'generalLedger.createAccount': sageintacctSchemaEntry(
		'generalLedger.createAccount',
	),
	'generalLedger.createAccountAllocation': sageintacctSchemaEntry(
		'generalLedger.createAccountAllocation',
	),
	'generalLedger.createAccountAllocationGroup': sageintacctSchemaEntry(
		'generalLedger.createAccountAllocationGroup',
	),
	'generalLedger.createAccountAllocationRun': sageintacctSchemaEntry(
		'generalLedger.createAccountAllocationRun',
	),
	'generalLedger.createAccountGroup': sageintacctSchemaEntry(
		'generalLedger.createAccountGroup',
	),
	'generalLedger.createAccountGroupPurpose': sageintacctSchemaEntry(
		'generalLedger.createAccountGroupPurpose',
	),
	'generalLedger.createAccountNameEntityMap': sageintacctSchemaEntry(
		'generalLedger.createAccountNameEntityMap',
	),
	'generalLedger.createAccountingSequence': sageintacctSchemaEntry(
		'generalLedger.createAccountingSequence',
	),
	'generalLedger.createAccountingSequenceLine': sageintacctSchemaEntry(
		'generalLedger.createAccountingSequenceLine',
	),
	'generalLedger.createAdjustmentJournal': sageintacctSchemaEntry(
		'generalLedger.createAdjustmentJournal',
	),
	'generalLedger.createBudget': sageintacctSchemaEntry(
		'generalLedger.createBudget',
	),
	'generalLedger.createGaapAdjustmentJournal': sageintacctSchemaEntry(
		'generalLedger.createGaapAdjustmentJournal',
	),
	'generalLedger.createJournal': sageintacctSchemaEntry(
		'generalLedger.createJournal',
	),
	'generalLedger.createJournalEntry': sageintacctSchemaEntry(
		'generalLedger.createJournalEntry',
	),
	'generalLedger.createJournalEntryTxnTemplate': sageintacctSchemaEntry(
		'generalLedger.createJournalEntryTxnTemplate',
	),
	'generalLedger.createRecurringAccountAllocation': sageintacctSchemaEntry(
		'generalLedger.createRecurringAccountAllocation',
	),
	'generalLedger.createRecurringJournalEntry': sageintacctSchemaEntry(
		'generalLedger.createRecurringJournalEntry',
	),
	'generalLedger.createReportAudience': sageintacctSchemaEntry(
		'generalLedger.createReportAudience',
	),
	'generalLedger.createReportType': sageintacctSchemaEntry(
		'generalLedger.createReportType',
	),
	'generalLedger.createReportingAccountSet': sageintacctSchemaEntry(
		'generalLedger.createReportingAccountSet',
	),
	'generalLedger.createReportingPeriod': sageintacctSchemaEntry(
		'generalLedger.createReportingPeriod',
	),
	'generalLedger.createStatisticalAccount': sageintacctSchemaEntry(
		'generalLedger.createStatisticalAccount',
	),
	'generalLedger.createStatisticalAdjustmentJournal': sageintacctSchemaEntry(
		'generalLedger.createStatisticalAdjustmentJournal',
	),
	'generalLedger.createStatisticalJournal': sageintacctSchemaEntry(
		'generalLedger.createStatisticalJournal',
	),
	'generalLedger.createStatisticalJournalEntry': sageintacctSchemaEntry(
		'generalLedger.createStatisticalJournalEntry',
	),
	'generalLedger.createTaxAdjustmentJournal': sageintacctSchemaEntry(
		'generalLedger.createTaxAdjustmentJournal',
	),
	'generalLedger.createTxnAllocationTemplate': sageintacctSchemaEntry(
		'generalLedger.createTxnAllocationTemplate',
	),
	'generalLedger.createUserDefinedBook': sageintacctSchemaEntry(
		'generalLedger.createUserDefinedBook',
	),
	'generalLedger.createUserDefinedJournal': sageintacctSchemaEntry(
		'generalLedger.createUserDefinedJournal',
	),
	'generalLedger.deleteAccount': sageintacctSchemaEntry(
		'generalLedger.deleteAccount',
	),
	'generalLedger.deleteAccountAllocation': sageintacctSchemaEntry(
		'generalLedger.deleteAccountAllocation',
	),
	'generalLedger.deleteAccountAllocationGroup': sageintacctSchemaEntry(
		'generalLedger.deleteAccountAllocationGroup',
	),
	'generalLedger.deleteAccountAllocationRun': sageintacctSchemaEntry(
		'generalLedger.deleteAccountAllocationRun',
	),
	'generalLedger.deleteAccountGroup': sageintacctSchemaEntry(
		'generalLedger.deleteAccountGroup',
	),
	'generalLedger.deleteAccountGroupPurpose': sageintacctSchemaEntry(
		'generalLedger.deleteAccountGroupPurpose',
	),
	'generalLedger.deleteAccountNameEntityMap': sageintacctSchemaEntry(
		'generalLedger.deleteAccountNameEntityMap',
	),
	'generalLedger.deleteAccountingSequence': sageintacctSchemaEntry(
		'generalLedger.deleteAccountingSequence',
	),
	'generalLedger.deleteAccountingSequenceLine': sageintacctSchemaEntry(
		'generalLedger.deleteAccountingSequenceLine',
	),
	'generalLedger.deleteAdjustmentJournal': sageintacctSchemaEntry(
		'generalLedger.deleteAdjustmentJournal',
	),
	'generalLedger.deleteBudget': sageintacctSchemaEntry(
		'generalLedger.deleteBudget',
	),
	'generalLedger.deleteFinancialGraph': sageintacctSchemaEntry(
		'generalLedger.deleteFinancialGraph',
	),
	'generalLedger.deleteGaapAdjustmentJournal': sageintacctSchemaEntry(
		'generalLedger.deleteGaapAdjustmentJournal',
	),
	'generalLedger.deleteJournal': sageintacctSchemaEntry(
		'generalLedger.deleteJournal',
	),
	'generalLedger.deleteJournalEntry': sageintacctSchemaEntry(
		'generalLedger.deleteJournalEntry',
	),
	'generalLedger.deleteJournalEntryLine': sageintacctSchemaEntry(
		'generalLedger.deleteJournalEntryLine',
	),
	'generalLedger.deleteJournalEntryTxnTemplate': sageintacctSchemaEntry(
		'generalLedger.deleteJournalEntryTxnTemplate',
	),
	'generalLedger.deleteJournalEntryTxnTemplateLine': sageintacctSchemaEntry(
		'generalLedger.deleteJournalEntryTxnTemplateLine',
	),
	'generalLedger.deleteRecurringAccountAllocation': sageintacctSchemaEntry(
		'generalLedger.deleteRecurringAccountAllocation',
	),
	'generalLedger.deleteRecurringJournalEntry': sageintacctSchemaEntry(
		'generalLedger.deleteRecurringJournalEntry',
	),
	'generalLedger.deleteRecurringJournalEntryLine': sageintacctSchemaEntry(
		'generalLedger.deleteRecurringJournalEntryLine',
	),
	'generalLedger.deleteReportAudience': sageintacctSchemaEntry(
		'generalLedger.deleteReportAudience',
	),
	'generalLedger.deleteReportType': sageintacctSchemaEntry(
		'generalLedger.deleteReportType',
	),
	'generalLedger.deleteReportingAccount': sageintacctSchemaEntry(
		'generalLedger.deleteReportingAccount',
	),
	'generalLedger.deleteReportingAccountSet': sageintacctSchemaEntry(
		'generalLedger.deleteReportingAccountSet',
	),
	'generalLedger.deleteReportingAccountSetPermission': sageintacctSchemaEntry(
		'generalLedger.deleteReportingAccountSetPermission',
	),
	'generalLedger.deleteReportingPeriod': sageintacctSchemaEntry(
		'generalLedger.deleteReportingPeriod',
	),
	'generalLedger.deleteStatisticalAccount': sageintacctSchemaEntry(
		'generalLedger.deleteStatisticalAccount',
	),
	'generalLedger.deleteStatisticalAdjustmentJournal': sageintacctSchemaEntry(
		'generalLedger.deleteStatisticalAdjustmentJournal',
	),
	'generalLedger.deleteStatisticalJournal': sageintacctSchemaEntry(
		'generalLedger.deleteStatisticalJournal',
	),
	'generalLedger.deleteStatisticalJournalEntry': sageintacctSchemaEntry(
		'generalLedger.deleteStatisticalJournalEntry',
	),
	'generalLedger.deleteTaxAdjustmentJournal': sageintacctSchemaEntry(
		'generalLedger.deleteTaxAdjustmentJournal',
	),
	'generalLedger.deleteTxnAllocationTemplate': sageintacctSchemaEntry(
		'generalLedger.deleteTxnAllocationTemplate',
	),
	'generalLedger.deleteUserDefinedBook': sageintacctSchemaEntry(
		'generalLedger.deleteUserDefinedBook',
	),
	'generalLedger.deleteUserDefinedJournal': sageintacctSchemaEntry(
		'generalLedger.deleteUserDefinedJournal',
	),
	'generalLedger.getAccount': sageintacctSchemaEntry(
		'generalLedger.getAccount',
	),
	'generalLedger.getAccountAllocation': sageintacctSchemaEntry(
		'generalLedger.getAccountAllocation',
	),
	'generalLedger.getAccountAllocationBasis': sageintacctSchemaEntry(
		'generalLedger.getAccountAllocationBasis',
	),
	'generalLedger.getAccountAllocationGroup': sageintacctSchemaEntry(
		'generalLedger.getAccountAllocationGroup',
	),
	'generalLedger.getAccountAllocationGroupMember': sageintacctSchemaEntry(
		'generalLedger.getAccountAllocationGroupMember',
	),
	'generalLedger.getAccountAllocationReverse': sageintacctSchemaEntry(
		'generalLedger.getAccountAllocationReverse',
	),
	'generalLedger.getAccountAllocationRun': sageintacctSchemaEntry(
		'generalLedger.getAccountAllocationRun',
	),
	'generalLedger.getAccountAllocationSource': sageintacctSchemaEntry(
		'generalLedger.getAccountAllocationSource',
	),
	'generalLedger.getAccountAllocationTarget': sageintacctSchemaEntry(
		'generalLedger.getAccountAllocationTarget',
	),
	'generalLedger.getAccountCategory': sageintacctSchemaEntry(
		'generalLedger.getAccountCategory',
	),
	'generalLedger.getAccountGroup': sageintacctSchemaEntry(
		'generalLedger.getAccountGroup',
	),
	'generalLedger.getAccountGroupCategoryMember': sageintacctSchemaEntry(
		'generalLedger.getAccountGroupCategoryMember',
	),
	'generalLedger.getAccountGroupComputation': sageintacctSchemaEntry(
		'generalLedger.getAccountGroupComputation',
	),
	'generalLedger.getAccountGroupHierarchy': sageintacctSchemaEntry(
		'generalLedger.getAccountGroupHierarchy',
	),
	'generalLedger.getAccountGroupMap': sageintacctSchemaEntry(
		'generalLedger.getAccountGroupMap',
	),
	'generalLedger.getAccountGroupMember': sageintacctSchemaEntry(
		'generalLedger.getAccountGroupMember',
	),
	'generalLedger.getAccountGroupPurpose': sageintacctSchemaEntry(
		'generalLedger.getAccountGroupPurpose',
	),
	'generalLedger.getAccountNameEntityMap': sageintacctSchemaEntry(
		'generalLedger.getAccountNameEntityMap',
	),
	'generalLedger.getAccountRange': sageintacctSchemaEntry(
		'generalLedger.getAccountRange',
	),
	'generalLedger.getAccountingSequence': sageintacctSchemaEntry(
		'generalLedger.getAccountingSequence',
	),
	'generalLedger.getAccountingSequenceLine': sageintacctSchemaEntry(
		'generalLedger.getAccountingSequenceLine',
	),
	'generalLedger.getAdjustmentJournal': sageintacctSchemaEntry(
		'generalLedger.getAdjustmentJournal',
	),
	'generalLedger.getBudget': sageintacctSchemaEntry('generalLedger.getBudget'),
	'generalLedger.getBudgetDetail': sageintacctSchemaEntry(
		'generalLedger.getBudgetDetail',
	),
	'generalLedger.getFinancialGraph': sageintacctSchemaEntry(
		'generalLedger.getFinancialGraph',
	),
	'generalLedger.getGaapAdjustmentJournal': sageintacctSchemaEntry(
		'generalLedger.getGaapAdjustmentJournal',
	),
	'generalLedger.getJournal': sageintacctSchemaEntry(
		'generalLedger.getJournal',
	),
	'generalLedger.getJournalEntry': sageintacctSchemaEntry(
		'generalLedger.getJournalEntry',
	),
	'generalLedger.getJournalEntryLine': sageintacctSchemaEntry(
		'generalLedger.getJournalEntryLine',
	),
	'generalLedger.getJournalEntryTaxEntry': sageintacctSchemaEntry(
		'generalLedger.getJournalEntryTaxEntry',
	),
	'generalLedger.getJournalEntryTxnTemplate': sageintacctSchemaEntry(
		'generalLedger.getJournalEntryTxnTemplate',
	),
	'generalLedger.getJournalEntryTxnTemplateLine': sageintacctSchemaEntry(
		'generalLedger.getJournalEntryTxnTemplateLine',
	),
	'generalLedger.getRecurringAccountAllocation': sageintacctSchemaEntry(
		'generalLedger.getRecurringAccountAllocation',
	),
	'generalLedger.getRecurringJournalEntry': sageintacctSchemaEntry(
		'generalLedger.getRecurringJournalEntry',
	),
	'generalLedger.getRecurringJournalEntryLine': sageintacctSchemaEntry(
		'generalLedger.getRecurringJournalEntryLine',
	),
	'generalLedger.getReportAudience': sageintacctSchemaEntry(
		'generalLedger.getReportAudience',
	),
	'generalLedger.getReportType': sageintacctSchemaEntry(
		'generalLedger.getReportType',
	),
	'generalLedger.getReportingAccount': sageintacctSchemaEntry(
		'generalLedger.getReportingAccount',
	),
	'generalLedger.getReportingAccountMap': sageintacctSchemaEntry(
		'generalLedger.getReportingAccountMap',
	),
	'generalLedger.getReportingAccountSet': sageintacctSchemaEntry(
		'generalLedger.getReportingAccountSet',
	),
	'generalLedger.getReportingAccountSetPermission': sageintacctSchemaEntry(
		'generalLedger.getReportingAccountSetPermission',
	),
	'generalLedger.getReportingCategory': sageintacctSchemaEntry(
		'generalLedger.getReportingCategory',
	),
	'generalLedger.getReportingPeriod': sageintacctSchemaEntry(
		'generalLedger.getReportingPeriod',
	),
	'generalLedger.getStatisticalAccount': sageintacctSchemaEntry(
		'generalLedger.getStatisticalAccount',
	),
	'generalLedger.getStatisticalAdjustmentJournal': sageintacctSchemaEntry(
		'generalLedger.getStatisticalAdjustmentJournal',
	),
	'generalLedger.getStatisticalJournal': sageintacctSchemaEntry(
		'generalLedger.getStatisticalJournal',
	),
	'generalLedger.getStatisticalJournalEntry': sageintacctSchemaEntry(
		'generalLedger.getStatisticalJournalEntry',
	),
	'generalLedger.getStatisticalJournalEntryLine': sageintacctSchemaEntry(
		'generalLedger.getStatisticalJournalEntryLine',
	),
	'generalLedger.getTaxAdjustmentJournal': sageintacctSchemaEntry(
		'generalLedger.getTaxAdjustmentJournal',
	),
	'generalLedger.getTxnAllocationTemplate': sageintacctSchemaEntry(
		'generalLedger.getTxnAllocationTemplate',
	),
	'generalLedger.getTxnAllocationTemplateLine': sageintacctSchemaEntry(
		'generalLedger.getTxnAllocationTemplateLine',
	),
	'generalLedger.getUserDefinedBook': sageintacctSchemaEntry(
		'generalLedger.getUserDefinedBook',
	),
	'generalLedger.getUserDefinedJournal': sageintacctSchemaEntry(
		'generalLedger.getUserDefinedJournal',
	),
	'generalLedger.listAccountAllocationBasises': sageintacctSchemaEntry(
		'generalLedger.listAccountAllocationBasises',
	),
	'generalLedger.listAccountAllocationGroupMembers': sageintacctSchemaEntry(
		'generalLedger.listAccountAllocationGroupMembers',
	),
	'generalLedger.listAccountAllocationGroups': sageintacctSchemaEntry(
		'generalLedger.listAccountAllocationGroups',
	),
	'generalLedger.listAccountAllocationReverses': sageintacctSchemaEntry(
		'generalLedger.listAccountAllocationReverses',
	),
	'generalLedger.listAccountAllocationRuns': sageintacctSchemaEntry(
		'generalLedger.listAccountAllocationRuns',
	),
	'generalLedger.listAccountAllocationSources': sageintacctSchemaEntry(
		'generalLedger.listAccountAllocationSources',
	),
	'generalLedger.listAccountAllocationTargets': sageintacctSchemaEntry(
		'generalLedger.listAccountAllocationTargets',
	),
	'generalLedger.listAccountAllocations': sageintacctSchemaEntry(
		'generalLedger.listAccountAllocations',
	),
	'generalLedger.listAccountCategories': sageintacctSchemaEntry(
		'generalLedger.listAccountCategories',
	),
	'generalLedger.listAccountGroupCategoryMembers': sageintacctSchemaEntry(
		'generalLedger.listAccountGroupCategoryMembers',
	),
	'generalLedger.listAccountGroupComputations': sageintacctSchemaEntry(
		'generalLedger.listAccountGroupComputations',
	),
	'generalLedger.listAccountGroupHierarchies': sageintacctSchemaEntry(
		'generalLedger.listAccountGroupHierarchies',
	),
	'generalLedger.listAccountGroupMaps': sageintacctSchemaEntry(
		'generalLedger.listAccountGroupMaps',
	),
	'generalLedger.listAccountGroupMembers': sageintacctSchemaEntry(
		'generalLedger.listAccountGroupMembers',
	),
	'generalLedger.listAccountGroupPurposes': sageintacctSchemaEntry(
		'generalLedger.listAccountGroupPurposes',
	),
	'generalLedger.listAccountGroups': sageintacctSchemaEntry(
		'generalLedger.listAccountGroups',
	),
	'generalLedger.listAccountNameEntityMaps': sageintacctSchemaEntry(
		'generalLedger.listAccountNameEntityMaps',
	),
	'generalLedger.listAccountRanges': sageintacctSchemaEntry(
		'generalLedger.listAccountRanges',
	),
	'generalLedger.listAccountingSequenceLines': sageintacctSchemaEntry(
		'generalLedger.listAccountingSequenceLines',
	),
	'generalLedger.listAccountingSequences': sageintacctSchemaEntry(
		'generalLedger.listAccountingSequences',
	),
	'generalLedger.listAccounts': sageintacctSchemaEntry(
		'generalLedger.listAccounts',
	),
	'generalLedger.listAdjustmentJournals': sageintacctSchemaEntry(
		'generalLedger.listAdjustmentJournals',
	),
	'generalLedger.listBudgetDetails': sageintacctSchemaEntry(
		'generalLedger.listBudgetDetails',
	),
	'generalLedger.listBudgets': sageintacctSchemaEntry(
		'generalLedger.listBudgets',
	),
	'generalLedger.listFinancialGraphs': sageintacctSchemaEntry(
		'generalLedger.listFinancialGraphs',
	),
	'generalLedger.listGaapAdjustmentJournals': sageintacctSchemaEntry(
		'generalLedger.listGaapAdjustmentJournals',
	),
	'generalLedger.listJournalEntries': sageintacctSchemaEntry(
		'generalLedger.listJournalEntries',
	),
	'generalLedger.listJournalEntryLines': sageintacctSchemaEntry(
		'generalLedger.listJournalEntryLines',
	),
	'generalLedger.listJournalEntryTaxEntries': sageintacctSchemaEntry(
		'generalLedger.listJournalEntryTaxEntries',
	),
	'generalLedger.listJournalEntryTxnTemplateLines': sageintacctSchemaEntry(
		'generalLedger.listJournalEntryTxnTemplateLines',
	),
	'generalLedger.listJournalEntryTxnTemplates': sageintacctSchemaEntry(
		'generalLedger.listJournalEntryTxnTemplates',
	),
	'generalLedger.listJournals': sageintacctSchemaEntry(
		'generalLedger.listJournals',
	),
	'generalLedger.listRecurringAccountAllocations': sageintacctSchemaEntry(
		'generalLedger.listRecurringAccountAllocations',
	),
	'generalLedger.listRecurringJournalEntries': sageintacctSchemaEntry(
		'generalLedger.listRecurringJournalEntries',
	),
	'generalLedger.listRecurringJournalEntryLines': sageintacctSchemaEntry(
		'generalLedger.listRecurringJournalEntryLines',
	),
	'generalLedger.listReportAudiences': sageintacctSchemaEntry(
		'generalLedger.listReportAudiences',
	),
	'generalLedger.listReportTypes': sageintacctSchemaEntry(
		'generalLedger.listReportTypes',
	),
	'generalLedger.listReportingAccountMaps': sageintacctSchemaEntry(
		'generalLedger.listReportingAccountMaps',
	),
	'generalLedger.listReportingAccountSetPermissions': sageintacctSchemaEntry(
		'generalLedger.listReportingAccountSetPermissions',
	),
	'generalLedger.listReportingAccountSets': sageintacctSchemaEntry(
		'generalLedger.listReportingAccountSets',
	),
	'generalLedger.listReportingAccounts': sageintacctSchemaEntry(
		'generalLedger.listReportingAccounts',
	),
	'generalLedger.listReportingCategories': sageintacctSchemaEntry(
		'generalLedger.listReportingCategories',
	),
	'generalLedger.listReportingPeriods': sageintacctSchemaEntry(
		'generalLedger.listReportingPeriods',
	),
	'generalLedger.listStatisticalAccounts': sageintacctSchemaEntry(
		'generalLedger.listStatisticalAccounts',
	),
	'generalLedger.listStatisticalAdjustmentJournals': sageintacctSchemaEntry(
		'generalLedger.listStatisticalAdjustmentJournals',
	),
	'generalLedger.listStatisticalJournalEntries': sageintacctSchemaEntry(
		'generalLedger.listStatisticalJournalEntries',
	),
	'generalLedger.listStatisticalJournalEntryLines': sageintacctSchemaEntry(
		'generalLedger.listStatisticalJournalEntryLines',
	),
	'generalLedger.listStatisticalJournals': sageintacctSchemaEntry(
		'generalLedger.listStatisticalJournals',
	),
	'generalLedger.listTaxAdjustmentJournals': sageintacctSchemaEntry(
		'generalLedger.listTaxAdjustmentJournals',
	),
	'generalLedger.listTxnAllocationTemplateLines': sageintacctSchemaEntry(
		'generalLedger.listTxnAllocationTemplateLines',
	),
	'generalLedger.listTxnAllocationTemplates': sageintacctSchemaEntry(
		'generalLedger.listTxnAllocationTemplates',
	),
	'generalLedger.listUserDefinedBooks': sageintacctSchemaEntry(
		'generalLedger.listUserDefinedBooks',
	),
	'generalLedger.listUserDefinedJournals': sageintacctSchemaEntry(
		'generalLedger.listUserDefinedJournals',
	),
	'generalLedger.restartAccountAllocationRun': sageintacctSchemaEntry(
		'generalLedger.restartAccountAllocationRun',
	),
	'generalLedger.updateAccount': sageintacctSchemaEntry(
		'generalLedger.updateAccount',
	),
	'generalLedger.updateAccountAllocation': sageintacctSchemaEntry(
		'generalLedger.updateAccountAllocation',
	),
	'generalLedger.updateAccountAllocationBasis': sageintacctSchemaEntry(
		'generalLedger.updateAccountAllocationBasis',
	),
	'generalLedger.updateAccountAllocationGroup': sageintacctSchemaEntry(
		'generalLedger.updateAccountAllocationGroup',
	),
	'generalLedger.updateAccountAllocationReverse': sageintacctSchemaEntry(
		'generalLedger.updateAccountAllocationReverse',
	),
	'generalLedger.updateAccountAllocationSource': sageintacctSchemaEntry(
		'generalLedger.updateAccountAllocationSource',
	),
	'generalLedger.updateAccountAllocationTarget': sageintacctSchemaEntry(
		'generalLedger.updateAccountAllocationTarget',
	),
	'generalLedger.updateAccountGroup': sageintacctSchemaEntry(
		'generalLedger.updateAccountGroup',
	),
	'generalLedger.updateAccountGroupPurpose': sageintacctSchemaEntry(
		'generalLedger.updateAccountGroupPurpose',
	),
	'generalLedger.updateAccountNameEntityMap': sageintacctSchemaEntry(
		'generalLedger.updateAccountNameEntityMap',
	),
	'generalLedger.updateAccountingSequence': sageintacctSchemaEntry(
		'generalLedger.updateAccountingSequence',
	),
	'generalLedger.updateAccountingSequenceLine': sageintacctSchemaEntry(
		'generalLedger.updateAccountingSequenceLine',
	),
	'generalLedger.updateAdjustmentJournal': sageintacctSchemaEntry(
		'generalLedger.updateAdjustmentJournal',
	),
	'generalLedger.updateBudget': sageintacctSchemaEntry(
		'generalLedger.updateBudget',
	),
	'generalLedger.updateGaapAdjustmentJournal': sageintacctSchemaEntry(
		'generalLedger.updateGaapAdjustmentJournal',
	),
	'generalLedger.updateJournal': sageintacctSchemaEntry(
		'generalLedger.updateJournal',
	),
	'generalLedger.updateJournalEntry': sageintacctSchemaEntry(
		'generalLedger.updateJournalEntry',
	),
	'generalLedger.updateJournalEntryTxnTemplate': sageintacctSchemaEntry(
		'generalLedger.updateJournalEntryTxnTemplate',
	),
	'generalLedger.updateRecurringAccountAllocation': sageintacctSchemaEntry(
		'generalLedger.updateRecurringAccountAllocation',
	),
	'generalLedger.updateRecurringJournalEntry': sageintacctSchemaEntry(
		'generalLedger.updateRecurringJournalEntry',
	),
	'generalLedger.updateRecurringJournalEntryLine': sageintacctSchemaEntry(
		'generalLedger.updateRecurringJournalEntryLine',
	),
	'generalLedger.updateReportAudience': sageintacctSchemaEntry(
		'generalLedger.updateReportAudience',
	),
	'generalLedger.updateReportType': sageintacctSchemaEntry(
		'generalLedger.updateReportType',
	),
	'generalLedger.updateReportingAccountSet': sageintacctSchemaEntry(
		'generalLedger.updateReportingAccountSet',
	),
	'generalLedger.updateReportingPeriod': sageintacctSchemaEntry(
		'generalLedger.updateReportingPeriod',
	),
	'generalLedger.updateStatisticalAccount': sageintacctSchemaEntry(
		'generalLedger.updateStatisticalAccount',
	),
	'generalLedger.updateStatisticalAdjustmentJournal': sageintacctSchemaEntry(
		'generalLedger.updateStatisticalAdjustmentJournal',
	),
	'generalLedger.updateStatisticalJournal': sageintacctSchemaEntry(
		'generalLedger.updateStatisticalJournal',
	),
	'generalLedger.updateStatisticalJournalEntry': sageintacctSchemaEntry(
		'generalLedger.updateStatisticalJournalEntry',
	),
	'generalLedger.updateTaxAdjustmentJournal': sageintacctSchemaEntry(
		'generalLedger.updateTaxAdjustmentJournal',
	),
	'generalLedger.updateTxnAllocationTemplate': sageintacctSchemaEntry(
		'generalLedger.updateTxnAllocationTemplate',
	),
	'generalLedger.updateUserDefinedBook': sageintacctSchemaEntry(
		'generalLedger.updateUserDefinedBook',
	),
	'generalLedger.updateUserDefinedJournal': sageintacctSchemaEntry(
		'generalLedger.updateUserDefinedJournal',
	),
	'inventoryControl.createAisle': sageintacctSchemaEntry(
		'inventoryControl.createAisle',
	),
	'inventoryControl.createBin': sageintacctSchemaEntry(
		'inventoryControl.createBin',
	),
	'inventoryControl.createBinFace': sageintacctSchemaEntry(
		'inventoryControl.createBinFace',
	),
	'inventoryControl.createBinSize': sageintacctSchemaEntry(
		'inventoryControl.createBinSize',
	),
	'inventoryControl.createCycle': sageintacctSchemaEntry(
		'inventoryControl.createCycle',
	),
	'inventoryControl.createCycleCount': sageintacctSchemaEntry(
		'inventoryControl.createCycleCount',
	),
	'inventoryControl.createItem': sageintacctSchemaEntry(
		'inventoryControl.createItem',
	),
	'inventoryControl.createItemCrossReference': sageintacctSchemaEntry(
		'inventoryControl.createItemCrossReference',
	),
	'inventoryControl.createItemGlGroup': sageintacctSchemaEntry(
		'inventoryControl.createItemGlGroup',
	),
	'inventoryControl.createItemGroup': sageintacctSchemaEntry(
		'inventoryControl.createItemGroup',
	),
	'inventoryControl.createItemWarehouseInventory': sageintacctSchemaEntry(
		'inventoryControl.createItemWarehouseInventory',
	),
	'inventoryControl.createItemWarehouseStandardCost': sageintacctSchemaEntry(
		'inventoryControl.createItemWarehouseStandardCost',
	),
	'inventoryControl.createItemWarehouseVendor': sageintacctSchemaEntry(
		'inventoryControl.createItemWarehouseVendor',
	),
	'inventoryControl.createKitComponent': sageintacctSchemaEntry(
		'inventoryControl.createKitComponent',
	),
	'inventoryControl.createLandedCostCategory': sageintacctSchemaEntry(
		'inventoryControl.createLandedCostCategory',
	),
	'inventoryControl.createLotCategory': sageintacctSchemaEntry(
		'inventoryControl.createLotCategory',
	),
	'inventoryControl.createNamedDocument': sageintacctSchemaEntry(
		'inventoryControl.createNamedDocument',
	),
	'inventoryControl.createPriceList': sageintacctSchemaEntry(
		'inventoryControl.createPriceList',
	),
	'inventoryControl.createPriceListEntry': sageintacctSchemaEntry(
		'inventoryControl.createPriceListEntry',
	),
	'inventoryControl.createProductLine': sageintacctSchemaEntry(
		'inventoryControl.createProductLine',
	),
	'inventoryControl.createReplenishmentForecast': sageintacctSchemaEntry(
		'inventoryControl.createReplenishmentForecast',
	),
	'inventoryControl.createRow': sageintacctSchemaEntry(
		'inventoryControl.createRow',
	),
	'inventoryControl.createSerialMask': sageintacctSchemaEntry(
		'inventoryControl.createSerialMask',
	),
	'inventoryControl.createStockableKitDocument': sageintacctSchemaEntry(
		'inventoryControl.createStockableKitDocument',
	),
	'inventoryControl.createTotal': sageintacctSchemaEntry(
		'inventoryControl.createTotal',
	),
	'inventoryControl.createTxnDefinition': sageintacctSchemaEntry(
		'inventoryControl.createTxnDefinition',
	),
	'inventoryControl.createTxnDefinitionCogsGlDetail': sageintacctSchemaEntry(
		'inventoryControl.createTxnDefinitionCogsGlDetail',
	),
	'inventoryControl.createTxnDefinitionEntityDetail': sageintacctSchemaEntry(
		'inventoryControl.createTxnDefinitionEntityDetail',
	),
	'inventoryControl.createTxnDefinitionSource': sageintacctSchemaEntry(
		'inventoryControl.createTxnDefinitionSource',
	),
	'inventoryControl.createTxnDefinitionSubtotalDetail': sageintacctSchemaEntry(
		'inventoryControl.createTxnDefinitionSubtotalDetail',
	),
	'inventoryControl.createTxnDefinitionTotalDetail': sageintacctSchemaEntry(
		'inventoryControl.createTxnDefinitionTotalDetail',
	),
	'inventoryControl.createUnitOfMeasure': sageintacctSchemaEntry(
		'inventoryControl.createUnitOfMeasure',
	),
	'inventoryControl.createUnitOfMeasureGroup': sageintacctSchemaEntry(
		'inventoryControl.createUnitOfMeasureGroup',
	),
	'inventoryControl.createValuationMaintenance': sageintacctSchemaEntry(
		'inventoryControl.createValuationMaintenance',
	),
	'inventoryControl.createWarehouse': sageintacctSchemaEntry(
		'inventoryControl.createWarehouse',
	),
	'inventoryControl.createWarehouseGroup': sageintacctSchemaEntry(
		'inventoryControl.createWarehouseGroup',
	),
	'inventoryControl.createWarehouseTransfer': sageintacctSchemaEntry(
		'inventoryControl.createWarehouseTransfer',
	),
	'inventoryControl.createZone': sageintacctSchemaEntry(
		'inventoryControl.createZone',
	),
	'inventoryControl.deleteAisle': sageintacctSchemaEntry(
		'inventoryControl.deleteAisle',
	),
	'inventoryControl.deleteBin': sageintacctSchemaEntry(
		'inventoryControl.deleteBin',
	),
	'inventoryControl.deleteBinFace': sageintacctSchemaEntry(
		'inventoryControl.deleteBinFace',
	),
	'inventoryControl.deleteBinSize': sageintacctSchemaEntry(
		'inventoryControl.deleteBinSize',
	),
	'inventoryControl.deleteCycle': sageintacctSchemaEntry(
		'inventoryControl.deleteCycle',
	),
	'inventoryControl.deleteCycleCount': sageintacctSchemaEntry(
		'inventoryControl.deleteCycleCount',
	),
	'inventoryControl.deleteCycleCountLine': sageintacctSchemaEntry(
		'inventoryControl.deleteCycleCountLine',
	),
	'inventoryControl.deleteItem': sageintacctSchemaEntry(
		'inventoryControl.deleteItem',
	),
	'inventoryControl.deleteItemCrossReference': sageintacctSchemaEntry(
		'inventoryControl.deleteItemCrossReference',
	),
	'inventoryControl.deleteItemGlGroup': sageintacctSchemaEntry(
		'inventoryControl.deleteItemGlGroup',
	),
	'inventoryControl.deleteItemGroup': sageintacctSchemaEntry(
		'inventoryControl.deleteItemGroup',
	),
	'inventoryControl.deleteItemWarehouseInventory': sageintacctSchemaEntry(
		'inventoryControl.deleteItemWarehouseInventory',
	),
	'inventoryControl.deleteItemWarehouseStandardCost': sageintacctSchemaEntry(
		'inventoryControl.deleteItemWarehouseStandardCost',
	),
	'inventoryControl.deleteItemWarehouseVendor': sageintacctSchemaEntry(
		'inventoryControl.deleteItemWarehouseVendor',
	),
	'inventoryControl.deleteKitComponent': sageintacctSchemaEntry(
		'inventoryControl.deleteKitComponent',
	),
	'inventoryControl.deleteLandedCostCategory': sageintacctSchemaEntry(
		'inventoryControl.deleteLandedCostCategory',
	),
	'inventoryControl.deleteLotCategory': sageintacctSchemaEntry(
		'inventoryControl.deleteLotCategory',
	),
	'inventoryControl.deleteNamedDocument': sageintacctSchemaEntry(
		'inventoryControl.deleteNamedDocument',
	),
	'inventoryControl.deletePriceList': sageintacctSchemaEntry(
		'inventoryControl.deletePriceList',
	),
	'inventoryControl.deletePriceListEntry': sageintacctSchemaEntry(
		'inventoryControl.deletePriceListEntry',
	),
	'inventoryControl.deleteProductLine': sageintacctSchemaEntry(
		'inventoryControl.deleteProductLine',
	),
	'inventoryControl.deleteReplenishmentForecast': sageintacctSchemaEntry(
		'inventoryControl.deleteReplenishmentForecast',
	),
	'inventoryControl.deleteReplenishmentForecastLine': sageintacctSchemaEntry(
		'inventoryControl.deleteReplenishmentForecastLine',
	),
	'inventoryControl.deleteRow': sageintacctSchemaEntry(
		'inventoryControl.deleteRow',
	),
	'inventoryControl.deleteSerialMask': sageintacctSchemaEntry(
		'inventoryControl.deleteSerialMask',
	),
	'inventoryControl.deleteStockableKitDocument': sageintacctSchemaEntry(
		'inventoryControl.deleteStockableKitDocument',
	),
	'inventoryControl.deleteTotal': sageintacctSchemaEntry(
		'inventoryControl.deleteTotal',
	),
	'inventoryControl.deleteTxnDefinition': sageintacctSchemaEntry(
		'inventoryControl.deleteTxnDefinition',
	),
	'inventoryControl.deleteTxnDefinitionCogsGlDetail': sageintacctSchemaEntry(
		'inventoryControl.deleteTxnDefinitionCogsGlDetail',
	),
	'inventoryControl.deleteTxnDefinitionEntityDetail': sageintacctSchemaEntry(
		'inventoryControl.deleteTxnDefinitionEntityDetail',
	),
	'inventoryControl.deleteTxnDefinitionSource': sageintacctSchemaEntry(
		'inventoryControl.deleteTxnDefinitionSource',
	),
	'inventoryControl.deleteTxnDefinitionSubtotalDetail': sageintacctSchemaEntry(
		'inventoryControl.deleteTxnDefinitionSubtotalDetail',
	),
	'inventoryControl.deleteTxnDefinitionTotalDetail': sageintacctSchemaEntry(
		'inventoryControl.deleteTxnDefinitionTotalDetail',
	),
	'inventoryControl.deleteUnitOfMeasure': sageintacctSchemaEntry(
		'inventoryControl.deleteUnitOfMeasure',
	),
	'inventoryControl.deleteUnitOfMeasureGroup': sageintacctSchemaEntry(
		'inventoryControl.deleteUnitOfMeasureGroup',
	),
	'inventoryControl.deleteValuationMaintenance': sageintacctSchemaEntry(
		'inventoryControl.deleteValuationMaintenance',
	),
	'inventoryControl.deleteWarehouse': sageintacctSchemaEntry(
		'inventoryControl.deleteWarehouse',
	),
	'inventoryControl.deleteWarehouseGroup': sageintacctSchemaEntry(
		'inventoryControl.deleteWarehouseGroup',
	),
	'inventoryControl.deleteWarehouseTransfer': sageintacctSchemaEntry(
		'inventoryControl.deleteWarehouseTransfer',
	),
	'inventoryControl.deleteZone': sageintacctSchemaEntry(
		'inventoryControl.deleteZone',
	),
	'inventoryControl.getAisle': sageintacctSchemaEntry(
		'inventoryControl.getAisle',
	),
	'inventoryControl.getBin': sageintacctSchemaEntry('inventoryControl.getBin'),
	'inventoryControl.getBinFace': sageintacctSchemaEntry(
		'inventoryControl.getBinFace',
	),
	'inventoryControl.getBinSize': sageintacctSchemaEntry(
		'inventoryControl.getBinSize',
	),
	'inventoryControl.getCycle': sageintacctSchemaEntry(
		'inventoryControl.getCycle',
	),
	'inventoryControl.getCycleCount': sageintacctSchemaEntry(
		'inventoryControl.getCycleCount',
	),
	'inventoryControl.getCycleCountLine': sageintacctSchemaEntry(
		'inventoryControl.getCycleCountLine',
	),
	'inventoryControl.getDocument': sageintacctSchemaEntry(
		'inventoryControl.getDocument',
	),
	'inventoryControl.getDocumentHistory': sageintacctSchemaEntry(
		'inventoryControl.getDocumentHistory',
	),
	'inventoryControl.getDocumentLine': sageintacctSchemaEntry(
		'inventoryControl.getDocumentLine',
	),
	'inventoryControl.getDocumentLineDetail': sageintacctSchemaEntry(
		'inventoryControl.getDocumentLineDetail',
	),
	'inventoryControl.getDocumentLineSuppliesDetail': sageintacctSchemaEntry(
		'inventoryControl.getDocumentLineSuppliesDetail',
	),
	'inventoryControl.getDocumentSubtotal': sageintacctSchemaEntry(
		'inventoryControl.getDocumentSubtotal',
	),
	'inventoryControl.getItem': sageintacctSchemaEntry(
		'inventoryControl.getItem',
	),
	'inventoryControl.getItemCrossReference': sageintacctSchemaEntry(
		'inventoryControl.getItemCrossReference',
	),
	'inventoryControl.getItemGlGroup': sageintacctSchemaEntry(
		'inventoryControl.getItemGlGroup',
	),
	'inventoryControl.getItemGroup': sageintacctSchemaEntry(
		'inventoryControl.getItemGroup',
	),
	'inventoryControl.getItemLandedCost': sageintacctSchemaEntry(
		'inventoryControl.getItemLandedCost',
	),
	'inventoryControl.getItemVendor': sageintacctSchemaEntry(
		'inventoryControl.getItemVendor',
	),
	'inventoryControl.getItemWarehouseAvailableInventory': sageintacctSchemaEntry(
		'inventoryControl.getItemWarehouseAvailableInventory',
	),
	'inventoryControl.getItemWarehouseInventory': sageintacctSchemaEntry(
		'inventoryControl.getItemWarehouseInventory',
	),
	'inventoryControl.getItemWarehouseStandardCost': sageintacctSchemaEntry(
		'inventoryControl.getItemWarehouseStandardCost',
	),
	'inventoryControl.getItemWarehouseVendor': sageintacctSchemaEntry(
		'inventoryControl.getItemWarehouseVendor',
	),
	'inventoryControl.getKitComponent': sageintacctSchemaEntry(
		'inventoryControl.getKitComponent',
	),
	'inventoryControl.getLandedCostCategory': sageintacctSchemaEntry(
		'inventoryControl.getLandedCostCategory',
	),
	'inventoryControl.getLotCategory': sageintacctSchemaEntry(
		'inventoryControl.getLotCategory',
	),
	'inventoryControl.getNamedDocument': sageintacctSchemaEntry(
		'inventoryControl.getNamedDocument',
	),
	'inventoryControl.getNamedDocumentLine': sageintacctSchemaEntry(
		'inventoryControl.getNamedDocumentLine',
	),
	'inventoryControl.getPostingSummary': sageintacctSchemaEntry(
		'inventoryControl.getPostingSummary',
	),
	'inventoryControl.getPriceList': sageintacctSchemaEntry(
		'inventoryControl.getPriceList',
	),
	'inventoryControl.getPriceListEntry': sageintacctSchemaEntry(
		'inventoryControl.getPriceListEntry',
	),
	'inventoryControl.getProductLine': sageintacctSchemaEntry(
		'inventoryControl.getProductLine',
	),
	'inventoryControl.getReplenishmentForecast': sageintacctSchemaEntry(
		'inventoryControl.getReplenishmentForecast',
	),
	'inventoryControl.getReplenishmentForecastLine': sageintacctSchemaEntry(
		'inventoryControl.getReplenishmentForecastLine',
	),
	'inventoryControl.getReplenishmentRun': sageintacctSchemaEntry(
		'inventoryControl.getReplenishmentRun',
	),
	'inventoryControl.getReplenishmentRunLine': sageintacctSchemaEntry(
		'inventoryControl.getReplenishmentRunLine',
	),
	'inventoryControl.getRow': sageintacctSchemaEntry('inventoryControl.getRow'),
	'inventoryControl.getSerialMask': sageintacctSchemaEntry(
		'inventoryControl.getSerialMask',
	),
	'inventoryControl.getStockableKitDocument': sageintacctSchemaEntry(
		'inventoryControl.getStockableKitDocument',
	),
	'inventoryControl.getStockableKitDocumentLine': sageintacctSchemaEntry(
		'inventoryControl.getStockableKitDocumentLine',
	),
	'inventoryControl.getSuppliesDocument': sageintacctSchemaEntry(
		'inventoryControl.getSuppliesDocument',
	),
	'inventoryControl.getSuppliesDocumentDetail': sageintacctSchemaEntry(
		'inventoryControl.getSuppliesDocumentDetail',
	),
	'inventoryControl.getTotal': sageintacctSchemaEntry(
		'inventoryControl.getTotal',
	),
	'inventoryControl.getTxnDefinition': sageintacctSchemaEntry(
		'inventoryControl.getTxnDefinition',
	),
	'inventoryControl.getTxnDefinitionCogsGlDetail': sageintacctSchemaEntry(
		'inventoryControl.getTxnDefinitionCogsGlDetail',
	),
	'inventoryControl.getTxnDefinitionEntityDetail': sageintacctSchemaEntry(
		'inventoryControl.getTxnDefinitionEntityDetail',
	),
	'inventoryControl.getTxnDefinitionSource': sageintacctSchemaEntry(
		'inventoryControl.getTxnDefinitionSource',
	),
	'inventoryControl.getTxnDefinitionSubtotalDetail': sageintacctSchemaEntry(
		'inventoryControl.getTxnDefinitionSubtotalDetail',
	),
	'inventoryControl.getTxnDefinitionTotalDetail': sageintacctSchemaEntry(
		'inventoryControl.getTxnDefinitionTotalDetail',
	),
	'inventoryControl.getUnitOfMeasure': sageintacctSchemaEntry(
		'inventoryControl.getUnitOfMeasure',
	),
	'inventoryControl.getUnitOfMeasureGroup': sageintacctSchemaEntry(
		'inventoryControl.getUnitOfMeasureGroup',
	),
	'inventoryControl.getValuationMaintenance': sageintacctSchemaEntry(
		'inventoryControl.getValuationMaintenance',
	),
	'inventoryControl.getWarehouse': sageintacctSchemaEntry(
		'inventoryControl.getWarehouse',
	),
	'inventoryControl.getWarehouseGroup': sageintacctSchemaEntry(
		'inventoryControl.getWarehouseGroup',
	),
	'inventoryControl.getWarehouseTransfer': sageintacctSchemaEntry(
		'inventoryControl.getWarehouseTransfer',
	),
	'inventoryControl.getWarehouseTransferLine': sageintacctSchemaEntry(
		'inventoryControl.getWarehouseTransferLine',
	),
	'inventoryControl.getZone': sageintacctSchemaEntry(
		'inventoryControl.getZone',
	),
	'inventoryControl.listAisles': sageintacctSchemaEntry(
		'inventoryControl.listAisles',
	),
	'inventoryControl.listBinFaces': sageintacctSchemaEntry(
		'inventoryControl.listBinFaces',
	),
	'inventoryControl.listBinSizes': sageintacctSchemaEntry(
		'inventoryControl.listBinSizes',
	),
	'inventoryControl.listBins': sageintacctSchemaEntry(
		'inventoryControl.listBins',
	),
	'inventoryControl.listCycleCountLines': sageintacctSchemaEntry(
		'inventoryControl.listCycleCountLines',
	),
	'inventoryControl.listCycleCounts': sageintacctSchemaEntry(
		'inventoryControl.listCycleCounts',
	),
	'inventoryControl.listCycles': sageintacctSchemaEntry(
		'inventoryControl.listCycles',
	),
	'inventoryControl.listDocumentHistories': sageintacctSchemaEntry(
		'inventoryControl.listDocumentHistories',
	),
	'inventoryControl.listDocumentLineDetails': sageintacctSchemaEntry(
		'inventoryControl.listDocumentLineDetails',
	),
	'inventoryControl.listDocumentLineSuppliesDetails': sageintacctSchemaEntry(
		'inventoryControl.listDocumentLineSuppliesDetails',
	),
	'inventoryControl.listDocumentLines': sageintacctSchemaEntry(
		'inventoryControl.listDocumentLines',
	),
	'inventoryControl.listDocumentSubtotals': sageintacctSchemaEntry(
		'inventoryControl.listDocumentSubtotals',
	),
	'inventoryControl.listDocuments': sageintacctSchemaEntry(
		'inventoryControl.listDocuments',
	),
	'inventoryControl.listItemCrossReferences': sageintacctSchemaEntry(
		'inventoryControl.listItemCrossReferences',
	),
	'inventoryControl.listItemGlGroups': sageintacctSchemaEntry(
		'inventoryControl.listItemGlGroups',
	),
	'inventoryControl.listItemGroups': sageintacctSchemaEntry(
		'inventoryControl.listItemGroups',
	),
	'inventoryControl.listItemLandedCosts': sageintacctSchemaEntry(
		'inventoryControl.listItemLandedCosts',
	),
	'inventoryControl.listItemVendors': sageintacctSchemaEntry(
		'inventoryControl.listItemVendors',
	),
	'inventoryControl.listItemWarehouseAvailableInventories':
		sageintacctSchemaEntry(
			'inventoryControl.listItemWarehouseAvailableInventories',
		),
	'inventoryControl.listItemWarehouseInventories': sageintacctSchemaEntry(
		'inventoryControl.listItemWarehouseInventories',
	),
	'inventoryControl.listItemWarehouseStandardCosts': sageintacctSchemaEntry(
		'inventoryControl.listItemWarehouseStandardCosts',
	),
	'inventoryControl.listItemWarehouseVendors': sageintacctSchemaEntry(
		'inventoryControl.listItemWarehouseVendors',
	),
	'inventoryControl.listItems': sageintacctSchemaEntry(
		'inventoryControl.listItems',
	),
	'inventoryControl.listKitComponents': sageintacctSchemaEntry(
		'inventoryControl.listKitComponents',
	),
	'inventoryControl.listLandedCostCategories': sageintacctSchemaEntry(
		'inventoryControl.listLandedCostCategories',
	),
	'inventoryControl.listLotCategories': sageintacctSchemaEntry(
		'inventoryControl.listLotCategories',
	),
	'inventoryControl.listNamedDocumentLines': sageintacctSchemaEntry(
		'inventoryControl.listNamedDocumentLines',
	),
	'inventoryControl.listNamedDocuments': sageintacctSchemaEntry(
		'inventoryControl.listNamedDocuments',
	),
	'inventoryControl.listPostingSummaries': sageintacctSchemaEntry(
		'inventoryControl.listPostingSummaries',
	),
	'inventoryControl.listPriceListEntries': sageintacctSchemaEntry(
		'inventoryControl.listPriceListEntries',
	),
	'inventoryControl.listPriceLists': sageintacctSchemaEntry(
		'inventoryControl.listPriceLists',
	),
	'inventoryControl.listProductLines': sageintacctSchemaEntry(
		'inventoryControl.listProductLines',
	),
	'inventoryControl.listReplenishmentForecastLines': sageintacctSchemaEntry(
		'inventoryControl.listReplenishmentForecastLines',
	),
	'inventoryControl.listReplenishmentForecasts': sageintacctSchemaEntry(
		'inventoryControl.listReplenishmentForecasts',
	),
	'inventoryControl.listReplenishmentRunLines': sageintacctSchemaEntry(
		'inventoryControl.listReplenishmentRunLines',
	),
	'inventoryControl.listReplenishmentRuns': sageintacctSchemaEntry(
		'inventoryControl.listReplenishmentRuns',
	),
	'inventoryControl.listRows': sageintacctSchemaEntry(
		'inventoryControl.listRows',
	),
	'inventoryControl.listSerialMasks': sageintacctSchemaEntry(
		'inventoryControl.listSerialMasks',
	),
	'inventoryControl.listStockableKitDocumentLines': sageintacctSchemaEntry(
		'inventoryControl.listStockableKitDocumentLines',
	),
	'inventoryControl.listStockableKitDocuments': sageintacctSchemaEntry(
		'inventoryControl.listStockableKitDocuments',
	),
	'inventoryControl.listSuppliesDocumentDetails': sageintacctSchemaEntry(
		'inventoryControl.listSuppliesDocumentDetails',
	),
	'inventoryControl.listSuppliesDocuments': sageintacctSchemaEntry(
		'inventoryControl.listSuppliesDocuments',
	),
	'inventoryControl.listTotals': sageintacctSchemaEntry(
		'inventoryControl.listTotals',
	),
	'inventoryControl.listTxnDefinitionCogsGlDetails': sageintacctSchemaEntry(
		'inventoryControl.listTxnDefinitionCogsGlDetails',
	),
	'inventoryControl.listTxnDefinitionEntityDetails': sageintacctSchemaEntry(
		'inventoryControl.listTxnDefinitionEntityDetails',
	),
	'inventoryControl.listTxnDefinitionSources': sageintacctSchemaEntry(
		'inventoryControl.listTxnDefinitionSources',
	),
	'inventoryControl.listTxnDefinitionSubtotalDetails': sageintacctSchemaEntry(
		'inventoryControl.listTxnDefinitionSubtotalDetails',
	),
	'inventoryControl.listTxnDefinitionTotalDetails': sageintacctSchemaEntry(
		'inventoryControl.listTxnDefinitionTotalDetails',
	),
	'inventoryControl.listTxnDefinitions': sageintacctSchemaEntry(
		'inventoryControl.listTxnDefinitions',
	),
	'inventoryControl.listUnitOfMeasureGroups': sageintacctSchemaEntry(
		'inventoryControl.listUnitOfMeasureGroups',
	),
	'inventoryControl.listUnitOfMeasures': sageintacctSchemaEntry(
		'inventoryControl.listUnitOfMeasures',
	),
	'inventoryControl.listValuationMaintenances': sageintacctSchemaEntry(
		'inventoryControl.listValuationMaintenances',
	),
	'inventoryControl.listWarehouseGroups': sageintacctSchemaEntry(
		'inventoryControl.listWarehouseGroups',
	),
	'inventoryControl.listWarehouseTransferLines': sageintacctSchemaEntry(
		'inventoryControl.listWarehouseTransferLines',
	),
	'inventoryControl.listWarehouseTransfers': sageintacctSchemaEntry(
		'inventoryControl.listWarehouseTransfers',
	),
	'inventoryControl.listWarehouses': sageintacctSchemaEntry(
		'inventoryControl.listWarehouses',
	),
	'inventoryControl.listZones': sageintacctSchemaEntry(
		'inventoryControl.listZones',
	),
	'inventoryControl.updateAisle': sageintacctSchemaEntry(
		'inventoryControl.updateAisle',
	),
	'inventoryControl.updateBin': sageintacctSchemaEntry(
		'inventoryControl.updateBin',
	),
	'inventoryControl.updateBinFace': sageintacctSchemaEntry(
		'inventoryControl.updateBinFace',
	),
	'inventoryControl.updateBinSize': sageintacctSchemaEntry(
		'inventoryControl.updateBinSize',
	),
	'inventoryControl.updateCycle': sageintacctSchemaEntry(
		'inventoryControl.updateCycle',
	),
	'inventoryControl.updateCycleCount': sageintacctSchemaEntry(
		'inventoryControl.updateCycleCount',
	),
	'inventoryControl.updateItem': sageintacctSchemaEntry(
		'inventoryControl.updateItem',
	),
	'inventoryControl.updateItemCrossReference': sageintacctSchemaEntry(
		'inventoryControl.updateItemCrossReference',
	),
	'inventoryControl.updateItemGlGroup': sageintacctSchemaEntry(
		'inventoryControl.updateItemGlGroup',
	),
	'inventoryControl.updateItemGroup': sageintacctSchemaEntry(
		'inventoryControl.updateItemGroup',
	),
	'inventoryControl.updateItemWarehouseInventory': sageintacctSchemaEntry(
		'inventoryControl.updateItemWarehouseInventory',
	),
	'inventoryControl.updateItemWarehouseStandardCost': sageintacctSchemaEntry(
		'inventoryControl.updateItemWarehouseStandardCost',
	),
	'inventoryControl.updateItemWarehouseVendor': sageintacctSchemaEntry(
		'inventoryControl.updateItemWarehouseVendor',
	),
	'inventoryControl.updateKitComponent': sageintacctSchemaEntry(
		'inventoryControl.updateKitComponent',
	),
	'inventoryControl.updateLandedCostCategory': sageintacctSchemaEntry(
		'inventoryControl.updateLandedCostCategory',
	),
	'inventoryControl.updateLotCategory': sageintacctSchemaEntry(
		'inventoryControl.updateLotCategory',
	),
	'inventoryControl.updateNamedDocument': sageintacctSchemaEntry(
		'inventoryControl.updateNamedDocument',
	),
	'inventoryControl.updatePriceList': sageintacctSchemaEntry(
		'inventoryControl.updatePriceList',
	),
	'inventoryControl.updatePriceListEntry': sageintacctSchemaEntry(
		'inventoryControl.updatePriceListEntry',
	),
	'inventoryControl.updateProductLine': sageintacctSchemaEntry(
		'inventoryControl.updateProductLine',
	),
	'inventoryControl.updateReplenishmentForecast': sageintacctSchemaEntry(
		'inventoryControl.updateReplenishmentForecast',
	),
	'inventoryControl.updateRow': sageintacctSchemaEntry(
		'inventoryControl.updateRow',
	),
	'inventoryControl.updateSerialMask': sageintacctSchemaEntry(
		'inventoryControl.updateSerialMask',
	),
	'inventoryControl.updateStockableKitDocument': sageintacctSchemaEntry(
		'inventoryControl.updateStockableKitDocument',
	),
	'inventoryControl.updateTotal': sageintacctSchemaEntry(
		'inventoryControl.updateTotal',
	),
	'inventoryControl.updateTxnDefinition': sageintacctSchemaEntry(
		'inventoryControl.updateTxnDefinition',
	),
	'inventoryControl.updateTxnDefinitionCogsGlDetail': sageintacctSchemaEntry(
		'inventoryControl.updateTxnDefinitionCogsGlDetail',
	),
	'inventoryControl.updateTxnDefinitionEntityDetail': sageintacctSchemaEntry(
		'inventoryControl.updateTxnDefinitionEntityDetail',
	),
	'inventoryControl.updateTxnDefinitionSource': sageintacctSchemaEntry(
		'inventoryControl.updateTxnDefinitionSource',
	),
	'inventoryControl.updateTxnDefinitionSubtotalDetail': sageintacctSchemaEntry(
		'inventoryControl.updateTxnDefinitionSubtotalDetail',
	),
	'inventoryControl.updateTxnDefinitionTotalDetail': sageintacctSchemaEntry(
		'inventoryControl.updateTxnDefinitionTotalDetail',
	),
	'inventoryControl.updateUnitOfMeasure': sageintacctSchemaEntry(
		'inventoryControl.updateUnitOfMeasure',
	),
	'inventoryControl.updateUnitOfMeasureGroup': sageintacctSchemaEntry(
		'inventoryControl.updateUnitOfMeasureGroup',
	),
	'inventoryControl.updateWarehouse': sageintacctSchemaEntry(
		'inventoryControl.updateWarehouse',
	),
	'inventoryControl.updateWarehouseGroup': sageintacctSchemaEntry(
		'inventoryControl.updateWarehouseGroup',
	),
	'inventoryControl.updateWarehouseTransfer': sageintacctSchemaEntry(
		'inventoryControl.updateWarehouseTransfer',
	),
	'inventoryControl.updateZone': sageintacctSchemaEntry(
		'inventoryControl.updateZone',
	),
	'orderEntry.createCustomerGlGroup': sageintacctSchemaEntry(
		'orderEntry.createCustomerGlGroup',
	),
	'orderEntry.createNamedDocument': sageintacctSchemaEntry(
		'orderEntry.createNamedDocument',
	),
	'orderEntry.createNamedDocumentLine': sageintacctSchemaEntry(
		'orderEntry.createNamedDocumentLine',
	),
	'orderEntry.createNamedRecurringDocument': sageintacctSchemaEntry(
		'orderEntry.createNamedRecurringDocument',
	),
	'orderEntry.createPriceList': sageintacctSchemaEntry(
		'orderEntry.createPriceList',
	),
	'orderEntry.createPriceListEntry': sageintacctSchemaEntry(
		'orderEntry.createPriceListEntry',
	),
	'orderEntry.createPriceListEntryTier': sageintacctSchemaEntry(
		'orderEntry.createPriceListEntryTier',
	),
	'orderEntry.createPriceSchedule': sageintacctSchemaEntry(
		'orderEntry.createPriceSchedule',
	),
	'orderEntry.createRecurringSchedule': sageintacctSchemaEntry(
		'orderEntry.createRecurringSchedule',
	),
	'orderEntry.createRenewalTemplate': sageintacctSchemaEntry(
		'orderEntry.createRenewalTemplate',
	),
	'orderEntry.createSubtotalTemplate': sageintacctSchemaEntry(
		'orderEntry.createSubtotalTemplate',
	),
	'orderEntry.createSubtotalTemplateLine': sageintacctSchemaEntry(
		'orderEntry.createSubtotalTemplateLine',
	),
	'orderEntry.createTxnDefinition': sageintacctSchemaEntry(
		'orderEntry.createTxnDefinition',
	),
	'orderEntry.createTxnDefinitionEntitySettingDetail': sageintacctSchemaEntry(
		'orderEntry.createTxnDefinitionEntitySettingDetail',
	),
	'orderEntry.createTxnDefinitionInventoryTotalDetail': sageintacctSchemaEntry(
		'orderEntry.createTxnDefinitionInventoryTotalDetail',
	),
	'orderEntry.createTxnDefinitionSourceDocumentDetail': sageintacctSchemaEntry(
		'orderEntry.createTxnDefinitionSourceDocumentDetail',
	),
	'orderEntry.createTxnDefinitionSubtotalDetail': sageintacctSchemaEntry(
		'orderEntry.createTxnDefinitionSubtotalDetail',
	),
	'orderEntry.deleteCustomerGlGroup': sageintacctSchemaEntry(
		'orderEntry.deleteCustomerGlGroup',
	),
	'orderEntry.deleteNamedDocument': sageintacctSchemaEntry(
		'orderEntry.deleteNamedDocument',
	),
	'orderEntry.deleteNamedDocumentLine': sageintacctSchemaEntry(
		'orderEntry.deleteNamedDocumentLine',
	),
	'orderEntry.deleteNamedRecurringDocument': sageintacctSchemaEntry(
		'orderEntry.deleteNamedRecurringDocument',
	),
	'orderEntry.deletePriceList': sageintacctSchemaEntry(
		'orderEntry.deletePriceList',
	),
	'orderEntry.deletePriceListEntry': sageintacctSchemaEntry(
		'orderEntry.deletePriceListEntry',
	),
	'orderEntry.deletePriceListEntryTier': sageintacctSchemaEntry(
		'orderEntry.deletePriceListEntryTier',
	),
	'orderEntry.deletePriceSchedule': sageintacctSchemaEntry(
		'orderEntry.deletePriceSchedule',
	),
	'orderEntry.deleteRecurringDocumentLine': sageintacctSchemaEntry(
		'orderEntry.deleteRecurringDocumentLine',
	),
	'orderEntry.deleteRecurringSchedule': sageintacctSchemaEntry(
		'orderEntry.deleteRecurringSchedule',
	),
	'orderEntry.deleteRenewalTemplate': sageintacctSchemaEntry(
		'orderEntry.deleteRenewalTemplate',
	),
	'orderEntry.deleteSubtotalTemplate': sageintacctSchemaEntry(
		'orderEntry.deleteSubtotalTemplate',
	),
	'orderEntry.deleteSubtotalTemplateLine': sageintacctSchemaEntry(
		'orderEntry.deleteSubtotalTemplateLine',
	),
	'orderEntry.deleteTxnBuyToOrderPreference': sageintacctSchemaEntry(
		'orderEntry.deleteTxnBuyToOrderPreference',
	),
	'orderEntry.deleteTxnDefinition': sageintacctSchemaEntry(
		'orderEntry.deleteTxnDefinition',
	),
	'orderEntry.deleteTxnDefinitionAdditionalGlDetail': sageintacctSchemaEntry(
		'orderEntry.deleteTxnDefinitionAdditionalGlDetail',
	),
	'orderEntry.deleteTxnDefinitionArDirectGlDetail': sageintacctSchemaEntry(
		'orderEntry.deleteTxnDefinitionArDirectGlDetail',
	),
	'orderEntry.deleteTxnDefinitionCogsGlDetail': sageintacctSchemaEntry(
		'orderEntry.deleteTxnDefinitionCogsGlDetail',
	),
	'orderEntry.deleteTxnDefinitionEntitySettingDetail': sageintacctSchemaEntry(
		'orderEntry.deleteTxnDefinitionEntitySettingDetail',
	),
	'orderEntry.deleteTxnDefinitionInventoryTotalDetail': sageintacctSchemaEntry(
		'orderEntry.deleteTxnDefinitionInventoryTotalDetail',
	),
	'orderEntry.deleteTxnDefinitionSourceDocumentDetail': sageintacctSchemaEntry(
		'orderEntry.deleteTxnDefinitionSourceDocumentDetail',
	),
	'orderEntry.deleteTxnDefinitionSubtotalDetail': sageintacctSchemaEntry(
		'orderEntry.deleteTxnDefinitionSubtotalDetail',
	),
	'orderEntry.deleteTxnDropShipPreference': sageintacctSchemaEntry(
		'orderEntry.deleteTxnDropShipPreference',
	),
	'orderEntry.generatePdfDocument': sageintacctSchemaEntry(
		'orderEntry.generatePdfDocument',
	),
	'orderEntry.getCustomerGlGroup': sageintacctSchemaEntry(
		'orderEntry.getCustomerGlGroup',
	),
	'orderEntry.getDocument': sageintacctSchemaEntry('orderEntry.getDocument'),
	'orderEntry.getDocumentConfigurationPreference': sageintacctSchemaEntry(
		'orderEntry.getDocumentConfigurationPreference',
	),
	'orderEntry.getDocumentHistory': sageintacctSchemaEntry(
		'orderEntry.getDocumentHistory',
	),
	'orderEntry.getDocumentLine': sageintacctSchemaEntry(
		'orderEntry.getDocumentLine',
	),
	'orderEntry.getDocumentLineDetail': sageintacctSchemaEntry(
		'orderEntry.getDocumentLineDetail',
	),
	'orderEntry.getDocumentLineSubtotal': sageintacctSchemaEntry(
		'orderEntry.getDocumentLineSubtotal',
	),
	'orderEntry.getDocumentSubtotal': sageintacctSchemaEntry(
		'orderEntry.getDocumentSubtotal',
	),
	'orderEntry.getNamedDocument': sageintacctSchemaEntry(
		'orderEntry.getNamedDocument',
	),
	'orderEntry.getNamedDocumentLine': sageintacctSchemaEntry(
		'orderEntry.getNamedDocumentLine',
	),
	'orderEntry.getNamedRecurringDocument': sageintacctSchemaEntry(
		'orderEntry.getNamedRecurringDocument',
	),
	'orderEntry.getPriceList': sageintacctSchemaEntry('orderEntry.getPriceList'),
	'orderEntry.getPriceListEntry': sageintacctSchemaEntry(
		'orderEntry.getPriceListEntry',
	),
	'orderEntry.getPriceListEntryTier': sageintacctSchemaEntry(
		'orderEntry.getPriceListEntryTier',
	),
	'orderEntry.getPriceSchedule': sageintacctSchemaEntry(
		'orderEntry.getPriceSchedule',
	),
	'orderEntry.getRecurringDocument': sageintacctSchemaEntry(
		'orderEntry.getRecurringDocument',
	),
	'orderEntry.getRecurringDocumentLine': sageintacctSchemaEntry(
		'orderEntry.getRecurringDocumentLine',
	),
	'orderEntry.getRecurringDocumentSubtotal': sageintacctSchemaEntry(
		'orderEntry.getRecurringDocumentSubtotal',
	),
	'orderEntry.getRecurringSchedule': sageintacctSchemaEntry(
		'orderEntry.getRecurringSchedule',
	),
	'orderEntry.getRenewalTemplate': sageintacctSchemaEntry(
		'orderEntry.getRenewalTemplate',
	),
	'orderEntry.getSubtotalTemplate': sageintacctSchemaEntry(
		'orderEntry.getSubtotalTemplate',
	),
	'orderEntry.getSubtotalTemplateLine': sageintacctSchemaEntry(
		'orderEntry.getSubtotalTemplateLine',
	),
	'orderEntry.getTxnBuyToOrderPreference': sageintacctSchemaEntry(
		'orderEntry.getTxnBuyToOrderPreference',
	),
	'orderEntry.getTxnDefinition': sageintacctSchemaEntry(
		'orderEntry.getTxnDefinition',
	),
	'orderEntry.getTxnDefinitionAdditionalGlDetail': sageintacctSchemaEntry(
		'orderEntry.getTxnDefinitionAdditionalGlDetail',
	),
	'orderEntry.getTxnDefinitionArDirectGlDetail': sageintacctSchemaEntry(
		'orderEntry.getTxnDefinitionArDirectGlDetail',
	),
	'orderEntry.getTxnDefinitionCogsGlDetail': sageintacctSchemaEntry(
		'orderEntry.getTxnDefinitionCogsGlDetail',
	),
	'orderEntry.getTxnDefinitionEntitySettingDetail': sageintacctSchemaEntry(
		'orderEntry.getTxnDefinitionEntitySettingDetail',
	),
	'orderEntry.getTxnDefinitionInventoryTotalDetail': sageintacctSchemaEntry(
		'orderEntry.getTxnDefinitionInventoryTotalDetail',
	),
	'orderEntry.getTxnDefinitionSourceDocumentDetail': sageintacctSchemaEntry(
		'orderEntry.getTxnDefinitionSourceDocumentDetail',
	),
	'orderEntry.getTxnDefinitionSubtotalDetail': sageintacctSchemaEntry(
		'orderEntry.getTxnDefinitionSubtotalDetail',
	),
	'orderEntry.getTxnDropShipPreference': sageintacctSchemaEntry(
		'orderEntry.getTxnDropShipPreference',
	),
	'orderEntry.listCustomerGlGroups': sageintacctSchemaEntry(
		'orderEntry.listCustomerGlGroups',
	),
	'orderEntry.listDocumentConfigurationPreferences': sageintacctSchemaEntry(
		'orderEntry.listDocumentConfigurationPreferences',
	),
	'orderEntry.listDocumentHistories': sageintacctSchemaEntry(
		'orderEntry.listDocumentHistories',
	),
	'orderEntry.listDocumentLineDetails': sageintacctSchemaEntry(
		'orderEntry.listDocumentLineDetails',
	),
	'orderEntry.listDocumentLineSubtotals': sageintacctSchemaEntry(
		'orderEntry.listDocumentLineSubtotals',
	),
	'orderEntry.listDocumentLines': sageintacctSchemaEntry(
		'orderEntry.listDocumentLines',
	),
	'orderEntry.listDocumentSubtotals': sageintacctSchemaEntry(
		'orderEntry.listDocumentSubtotals',
	),
	'orderEntry.listDocuments': sageintacctSchemaEntry(
		'orderEntry.listDocuments',
	),
	'orderEntry.listNamedDocumentLines': sageintacctSchemaEntry(
		'orderEntry.listNamedDocumentLines',
	),
	'orderEntry.listNamedDocuments': sageintacctSchemaEntry(
		'orderEntry.listNamedDocuments',
	),
	'orderEntry.listNamedRecurringDocuments': sageintacctSchemaEntry(
		'orderEntry.listNamedRecurringDocuments',
	),
	'orderEntry.listPriceListEntries': sageintacctSchemaEntry(
		'orderEntry.listPriceListEntries',
	),
	'orderEntry.listPriceListEntryTiers': sageintacctSchemaEntry(
		'orderEntry.listPriceListEntryTiers',
	),
	'orderEntry.listPriceLists': sageintacctSchemaEntry(
		'orderEntry.listPriceLists',
	),
	'orderEntry.listPriceSchedules': sageintacctSchemaEntry(
		'orderEntry.listPriceSchedules',
	),
	'orderEntry.listRecurringDocumentLines': sageintacctSchemaEntry(
		'orderEntry.listRecurringDocumentLines',
	),
	'orderEntry.listRecurringDocumentSubtotals': sageintacctSchemaEntry(
		'orderEntry.listRecurringDocumentSubtotals',
	),
	'orderEntry.listRecurringDocuments': sageintacctSchemaEntry(
		'orderEntry.listRecurringDocuments',
	),
	'orderEntry.listRecurringSchedules': sageintacctSchemaEntry(
		'orderEntry.listRecurringSchedules',
	),
	'orderEntry.listRenewalTemplates': sageintacctSchemaEntry(
		'orderEntry.listRenewalTemplates',
	),
	'orderEntry.listSubtotalTemplateLines': sageintacctSchemaEntry(
		'orderEntry.listSubtotalTemplateLines',
	),
	'orderEntry.listSubtotalTemplates': sageintacctSchemaEntry(
		'orderEntry.listSubtotalTemplates',
	),
	'orderEntry.listTxnBuyToOrderPreferences': sageintacctSchemaEntry(
		'orderEntry.listTxnBuyToOrderPreferences',
	),
	'orderEntry.listTxnDefinitionAdditionalGlDetails': sageintacctSchemaEntry(
		'orderEntry.listTxnDefinitionAdditionalGlDetails',
	),
	'orderEntry.listTxnDefinitionArDirectGlDetails': sageintacctSchemaEntry(
		'orderEntry.listTxnDefinitionArDirectGlDetails',
	),
	'orderEntry.listTxnDefinitionCogsGlDetails': sageintacctSchemaEntry(
		'orderEntry.listTxnDefinitionCogsGlDetails',
	),
	'orderEntry.listTxnDefinitionEntitySettingDetails': sageintacctSchemaEntry(
		'orderEntry.listTxnDefinitionEntitySettingDetails',
	),
	'orderEntry.listTxnDefinitionInventoryTotalDetails': sageintacctSchemaEntry(
		'orderEntry.listTxnDefinitionInventoryTotalDetails',
	),
	'orderEntry.listTxnDefinitionSourceDocumentDetails': sageintacctSchemaEntry(
		'orderEntry.listTxnDefinitionSourceDocumentDetails',
	),
	'orderEntry.listTxnDefinitionSubtotalDetails': sageintacctSchemaEntry(
		'orderEntry.listTxnDefinitionSubtotalDetails',
	),
	'orderEntry.listTxnDefinitions': sageintacctSchemaEntry(
		'orderEntry.listTxnDefinitions',
	),
	'orderEntry.listTxnDropShipPreferences': sageintacctSchemaEntry(
		'orderEntry.listTxnDropShipPreferences',
	),
	'orderEntry.updateCustomerGlGroup': sageintacctSchemaEntry(
		'orderEntry.updateCustomerGlGroup',
	),
	'orderEntry.updateDocumentConfigurationPreference': sageintacctSchemaEntry(
		'orderEntry.updateDocumentConfigurationPreference',
	),
	'orderEntry.updateNamedDocument': sageintacctSchemaEntry(
		'orderEntry.updateNamedDocument',
	),
	'orderEntry.updateNamedDocumentLine': sageintacctSchemaEntry(
		'orderEntry.updateNamedDocumentLine',
	),
	'orderEntry.updateNamedRecurringDocument': sageintacctSchemaEntry(
		'orderEntry.updateNamedRecurringDocument',
	),
	'orderEntry.updatePriceList': sageintacctSchemaEntry(
		'orderEntry.updatePriceList',
	),
	'orderEntry.updatePriceListEntry': sageintacctSchemaEntry(
		'orderEntry.updatePriceListEntry',
	),
	'orderEntry.updatePriceListEntryTier': sageintacctSchemaEntry(
		'orderEntry.updatePriceListEntryTier',
	),
	'orderEntry.updatePriceSchedule': sageintacctSchemaEntry(
		'orderEntry.updatePriceSchedule',
	),
	'orderEntry.updateRecurringSchedule': sageintacctSchemaEntry(
		'orderEntry.updateRecurringSchedule',
	),
	'orderEntry.updateRenewalTemplate': sageintacctSchemaEntry(
		'orderEntry.updateRenewalTemplate',
	),
	'orderEntry.updateSubtotalTemplate': sageintacctSchemaEntry(
		'orderEntry.updateSubtotalTemplate',
	),
	'orderEntry.updateSubtotalTemplateLine': sageintacctSchemaEntry(
		'orderEntry.updateSubtotalTemplateLine',
	),
	'orderEntry.updateTxnBuyToOrderPreference': sageintacctSchemaEntry(
		'orderEntry.updateTxnBuyToOrderPreference',
	),
	'orderEntry.updateTxnDefinition': sageintacctSchemaEntry(
		'orderEntry.updateTxnDefinition',
	),
	'orderEntry.updateTxnDefinitionAdditionalGlDetail': sageintacctSchemaEntry(
		'orderEntry.updateTxnDefinitionAdditionalGlDetail',
	),
	'orderEntry.updateTxnDefinitionArDirectGlDetail': sageintacctSchemaEntry(
		'orderEntry.updateTxnDefinitionArDirectGlDetail',
	),
	'orderEntry.updateTxnDefinitionCogsGlDetail': sageintacctSchemaEntry(
		'orderEntry.updateTxnDefinitionCogsGlDetail',
	),
	'orderEntry.updateTxnDefinitionEntitySettingDetail': sageintacctSchemaEntry(
		'orderEntry.updateTxnDefinitionEntitySettingDetail',
	),
	'orderEntry.updateTxnDefinitionInventoryTotalDetail': sageintacctSchemaEntry(
		'orderEntry.updateTxnDefinitionInventoryTotalDetail',
	),
	'orderEntry.updateTxnDefinitionSourceDocumentDetail': sageintacctSchemaEntry(
		'orderEntry.updateTxnDefinitionSourceDocumentDetail',
	),
	'orderEntry.updateTxnDefinitionSubtotalDetail': sageintacctSchemaEntry(
		'orderEntry.updateTxnDefinitionSubtotalDetail',
	),
	'orderEntry.updateTxnDropShipPreference': sageintacctSchemaEntry(
		'orderEntry.updateTxnDropShipPreference',
	),
	'projects.createEmployeeOutOfOffice': sageintacctSchemaEntry(
		'projects.createEmployeeOutOfOffice',
	),
	'projects.createPositionSkill': sageintacctSchemaEntry(
		'projects.createPositionSkill',
	),
	'projects.createProject': sageintacctSchemaEntry('projects.createProject'),
	'projects.createProjectBillingTemplate': sageintacctSchemaEntry(
		'projects.createProjectBillingTemplate',
	),
	'projects.createProjectGroup': sageintacctSchemaEntry(
		'projects.createProjectGroup',
	),
	'projects.createProjectObservedPercentCompleted': sageintacctSchemaEntry(
		'projects.createProjectObservedPercentCompleted',
	),
	'projects.createProjectResource': sageintacctSchemaEntry(
		'projects.createProjectResource',
	),
	'projects.createProjectStatus': sageintacctSchemaEntry(
		'projects.createProjectStatus',
	),
	'projects.createProjectType': sageintacctSchemaEntry(
		'projects.createProjectType',
	),
	'projects.createTask': sageintacctSchemaEntry('projects.createTask'),
	'projects.createTaskGroup': sageintacctSchemaEntry(
		'projects.createTaskGroup',
	),
	'projects.createTaskObservedPercentCompleted': sageintacctSchemaEntry(
		'projects.createTaskObservedPercentCompleted',
	),
	'projects.createTaskResource': sageintacctSchemaEntry(
		'projects.createTaskResource',
	),
	'projects.deleteEmployeeOutOfOffice': sageintacctSchemaEntry(
		'projects.deleteEmployeeOutOfOffice',
	),
	'projects.deletePositionSkill': sageintacctSchemaEntry(
		'projects.deletePositionSkill',
	),
	'projects.deleteProject': sageintacctSchemaEntry('projects.deleteProject'),
	'projects.deleteProjectBillingTemplate': sageintacctSchemaEntry(
		'projects.deleteProjectBillingTemplate',
	),
	'projects.deleteProjectGroup': sageintacctSchemaEntry(
		'projects.deleteProjectGroup',
	),
	'projects.deleteProjectObservedPercentCompleted': sageintacctSchemaEntry(
		'projects.deleteProjectObservedPercentCompleted',
	),
	'projects.deleteProjectResource': sageintacctSchemaEntry(
		'projects.deleteProjectResource',
	),
	'projects.deleteProjectStatus': sageintacctSchemaEntry(
		'projects.deleteProjectStatus',
	),
	'projects.deleteProjectType': sageintacctSchemaEntry(
		'projects.deleteProjectType',
	),
	'projects.deleteTask': sageintacctSchemaEntry('projects.deleteTask'),
	'projects.deleteTaskGroup': sageintacctSchemaEntry(
		'projects.deleteTaskGroup',
	),
	'projects.deleteTaskObservedPercentCompleted': sageintacctSchemaEntry(
		'projects.deleteTaskObservedPercentCompleted',
	),
	'projects.deleteTaskResource': sageintacctSchemaEntry(
		'projects.deleteTaskResource',
	),
	'projects.deleteTxnRule': sageintacctSchemaEntry('projects.deleteTxnRule'),
	'projects.getEmployeeOutOfOffice': sageintacctSchemaEntry(
		'projects.getEmployeeOutOfOffice',
	),
	'projects.getEmployeeOutOfOfficeLine': sageintacctSchemaEntry(
		'projects.getEmployeeOutOfOfficeLine',
	),
	'projects.getInvoiceRun': sageintacctSchemaEntry('projects.getInvoiceRun'),
	'projects.getPositionSkill': sageintacctSchemaEntry(
		'projects.getPositionSkill',
	),
	'projects.getProject': sageintacctSchemaEntry('projects.getProject'),
	'projects.getProjectBillingTemplate': sageintacctSchemaEntry(
		'projects.getProjectBillingTemplate',
	),
	'projects.getProjectBillingTemplateMilestone': sageintacctSchemaEntry(
		'projects.getProjectBillingTemplateMilestone',
	),
	'projects.getProjectGroup': sageintacctSchemaEntry(
		'projects.getProjectGroup',
	),
	'projects.getProjectGroupMember': sageintacctSchemaEntry(
		'projects.getProjectGroupMember',
	),
	'projects.getProjectObservedPercentCompleted': sageintacctSchemaEntry(
		'projects.getProjectObservedPercentCompleted',
	),
	'projects.getProjectResource': sageintacctSchemaEntry(
		'projects.getProjectResource',
	),
	'projects.getProjectStatus': sageintacctSchemaEntry(
		'projects.getProjectStatus',
	),
	'projects.getProjectType': sageintacctSchemaEntry('projects.getProjectType'),
	'projects.getTask': sageintacctSchemaEntry('projects.getTask'),
	'projects.getTaskGroup': sageintacctSchemaEntry('projects.getTaskGroup'),
	'projects.getTaskObservedPercentCompleted': sageintacctSchemaEntry(
		'projects.getTaskObservedPercentCompleted',
	),
	'projects.getTaskResource': sageintacctSchemaEntry(
		'projects.getTaskResource',
	),
	'projects.getTxnRule': sageintacctSchemaEntry('projects.getTxnRule'),
	'projects.getTxnRuleDetail': sageintacctSchemaEntry(
		'projects.getTxnRuleDetail',
	),
	'projects.listEmployeeOutOfOfficeLines': sageintacctSchemaEntry(
		'projects.listEmployeeOutOfOfficeLines',
	),
	'projects.listEmployeeOutOfOffices': sageintacctSchemaEntry(
		'projects.listEmployeeOutOfOffices',
	),
	'projects.listInvoiceRuns': sageintacctSchemaEntry(
		'projects.listInvoiceRuns',
	),
	'projects.listPositionSkills': sageintacctSchemaEntry(
		'projects.listPositionSkills',
	),
	'projects.listProjectBillingTemplateMilestones': sageintacctSchemaEntry(
		'projects.listProjectBillingTemplateMilestones',
	),
	'projects.listProjectBillingTemplates': sageintacctSchemaEntry(
		'projects.listProjectBillingTemplates',
	),
	'projects.listProjectGroupMembers': sageintacctSchemaEntry(
		'projects.listProjectGroupMembers',
	),
	'projects.listProjectGroups': sageintacctSchemaEntry(
		'projects.listProjectGroups',
	),
	'projects.listProjectObservedPercentCompleteds': sageintacctSchemaEntry(
		'projects.listProjectObservedPercentCompleteds',
	),
	'projects.listProjectResources': sageintacctSchemaEntry(
		'projects.listProjectResources',
	),
	'projects.listProjectStatuses': sageintacctSchemaEntry(
		'projects.listProjectStatuses',
	),
	'projects.listProjectTypes': sageintacctSchemaEntry(
		'projects.listProjectTypes',
	),
	'projects.listProjects': sageintacctSchemaEntry('projects.listProjects'),
	'projects.listTaskGroups': sageintacctSchemaEntry('projects.listTaskGroups'),
	'projects.listTaskObservedPercentCompleteds': sageintacctSchemaEntry(
		'projects.listTaskObservedPercentCompleteds',
	),
	'projects.listTaskResources': sageintacctSchemaEntry(
		'projects.listTaskResources',
	),
	'projects.listTasks': sageintacctSchemaEntry('projects.listTasks'),
	'projects.listTxnRuleDetails': sageintacctSchemaEntry(
		'projects.listTxnRuleDetails',
	),
	'projects.listTxnRules': sageintacctSchemaEntry('projects.listTxnRules'),
	'projects.updateEmployeeOutOfOffice': sageintacctSchemaEntry(
		'projects.updateEmployeeOutOfOffice',
	),
	'projects.updatePositionSkill': sageintacctSchemaEntry(
		'projects.updatePositionSkill',
	),
	'projects.updateProject': sageintacctSchemaEntry('projects.updateProject'),
	'projects.updateProjectBillingTemplate': sageintacctSchemaEntry(
		'projects.updateProjectBillingTemplate',
	),
	'projects.updateProjectGroup': sageintacctSchemaEntry(
		'projects.updateProjectGroup',
	),
	'projects.updateProjectObservedPercentCompleted': sageintacctSchemaEntry(
		'projects.updateProjectObservedPercentCompleted',
	),
	'projects.updateProjectResource': sageintacctSchemaEntry(
		'projects.updateProjectResource',
	),
	'projects.updateProjectStatus': sageintacctSchemaEntry(
		'projects.updateProjectStatus',
	),
	'projects.updateProjectType': sageintacctSchemaEntry(
		'projects.updateProjectType',
	),
	'projects.updateTask': sageintacctSchemaEntry('projects.updateTask'),
	'projects.updateTaskGroup': sageintacctSchemaEntry(
		'projects.updateTaskGroup',
	),
	'projects.updateTaskObservedPercentCompleted': sageintacctSchemaEntry(
		'projects.updateTaskObservedPercentCompleted',
	),
	'projects.updateTaskResource': sageintacctSchemaEntry(
		'projects.updateTaskResource',
	),
	'purchasing.approveDocument': sageintacctSchemaEntry(
		'purchasing.approveDocument',
	),
	'purchasing.createNamedDocument': sageintacctSchemaEntry(
		'purchasing.createNamedDocument',
	),
	'purchasing.createNamedDocumentLine': sageintacctSchemaEntry(
		'purchasing.createNamedDocumentLine',
	),
	'purchasing.createNamedRecurringDocument': sageintacctSchemaEntry(
		'purchasing.createNamedRecurringDocument',
	),
	'purchasing.createPriceList': sageintacctSchemaEntry(
		'purchasing.createPriceList',
	),
	'purchasing.createPriceListEntry': sageintacctSchemaEntry(
		'purchasing.createPriceListEntry',
	),
	'purchasing.createPriceSchedule': sageintacctSchemaEntry(
		'purchasing.createPriceSchedule',
	),
	'purchasing.createSecondaryVendor': sageintacctSchemaEntry(
		'purchasing.createSecondaryVendor',
	),
	'purchasing.createSubtotalTemplate': sageintacctSchemaEntry(
		'purchasing.createSubtotalTemplate',
	),
	'purchasing.createSubtotalTemplateLine': sageintacctSchemaEntry(
		'purchasing.createSubtotalTemplateLine',
	),
	'purchasing.createTxnDefinitionApDirectGlDetail': sageintacctSchemaEntry(
		'purchasing.createTxnDefinitionApDirectGlDetail',
	),
	'purchasing.createTxnDefinitionEntitySettingDetail': sageintacctSchemaEntry(
		'purchasing.createTxnDefinitionEntitySettingDetail',
	),
	'purchasing.createTxnDefinitionInventoryTotalDetail': sageintacctSchemaEntry(
		'purchasing.createTxnDefinitionInventoryTotalDetail',
	),
	'purchasing.createTxnDefinitionSourceDocumentDetail': sageintacctSchemaEntry(
		'purchasing.createTxnDefinitionSourceDocumentDetail',
	),
	'purchasing.createTxnDefinitionSubtotalDetail': sageintacctSchemaEntry(
		'purchasing.createTxnDefinitionSubtotalDetail',
	),
	'purchasing.createVendorGlGroup': sageintacctSchemaEntry(
		'purchasing.createVendorGlGroup',
	),
	'purchasing.declineDocument': sageintacctSchemaEntry(
		'purchasing.declineDocument',
	),
	'purchasing.deleteNamedDocument': sageintacctSchemaEntry(
		'purchasing.deleteNamedDocument',
	),
	'purchasing.deleteNamedDocumentLine': sageintacctSchemaEntry(
		'purchasing.deleteNamedDocumentLine',
	),
	'purchasing.deleteNamedRecurringDocument': sageintacctSchemaEntry(
		'purchasing.deleteNamedRecurringDocument',
	),
	'purchasing.deletePriceList': sageintacctSchemaEntry(
		'purchasing.deletePriceList',
	),
	'purchasing.deletePriceListEntry': sageintacctSchemaEntry(
		'purchasing.deletePriceListEntry',
	),
	'purchasing.deletePriceSchedule': sageintacctSchemaEntry(
		'purchasing.deletePriceSchedule',
	),
	'purchasing.deleteRecurringDocumentLine': sageintacctSchemaEntry(
		'purchasing.deleteRecurringDocumentLine',
	),
	'purchasing.deleteSecondaryVendor': sageintacctSchemaEntry(
		'purchasing.deleteSecondaryVendor',
	),
	'purchasing.deleteSubtotalTemplate': sageintacctSchemaEntry(
		'purchasing.deleteSubtotalTemplate',
	),
	'purchasing.deleteSubtotalTemplateLine': sageintacctSchemaEntry(
		'purchasing.deleteSubtotalTemplateLine',
	),
	'purchasing.deleteTxnDefinition': sageintacctSchemaEntry(
		'purchasing.deleteTxnDefinition',
	),
	'purchasing.deleteTxnDefinitionAdditionalGlDetail': sageintacctSchemaEntry(
		'purchasing.deleteTxnDefinitionAdditionalGlDetail',
	),
	'purchasing.deleteTxnDefinitionApDirectGlDetail': sageintacctSchemaEntry(
		'purchasing.deleteTxnDefinitionApDirectGlDetail',
	),
	'purchasing.deleteTxnDefinitionEntitySettingDetail': sageintacctSchemaEntry(
		'purchasing.deleteTxnDefinitionEntitySettingDetail',
	),
	'purchasing.deleteTxnDefinitionInventoryTotalDetail': sageintacctSchemaEntry(
		'purchasing.deleteTxnDefinitionInventoryTotalDetail',
	),
	'purchasing.deleteTxnDefinitionSourceDocumentDetail': sageintacctSchemaEntry(
		'purchasing.deleteTxnDefinitionSourceDocumentDetail',
	),
	'purchasing.deleteTxnDefinitionSubtotalDetail': sageintacctSchemaEntry(
		'purchasing.deleteTxnDefinitionSubtotalDetail',
	),
	'purchasing.deleteVendorGlGroup': sageintacctSchemaEntry(
		'purchasing.deleteVendorGlGroup',
	),
	'purchasing.getDocument': sageintacctSchemaEntry('purchasing.getDocument'),
	'purchasing.getDocumentConfigurationPreference': sageintacctSchemaEntry(
		'purchasing.getDocumentConfigurationPreference',
	),
	'purchasing.getDocumentHistory': sageintacctSchemaEntry(
		'purchasing.getDocumentHistory',
	),
	'purchasing.getDocumentLine': sageintacctSchemaEntry(
		'purchasing.getDocumentLine',
	),
	'purchasing.getDocumentLineDetail': sageintacctSchemaEntry(
		'purchasing.getDocumentLineDetail',
	),
	'purchasing.getDocumentLineSubtotal': sageintacctSchemaEntry(
		'purchasing.getDocumentLineSubtotal',
	),
	'purchasing.getDocumentSubtotal': sageintacctSchemaEntry(
		'purchasing.getDocumentSubtotal',
	),
	'purchasing.getNamedDocument': sageintacctSchemaEntry(
		'purchasing.getNamedDocument',
	),
	'purchasing.getNamedDocumentLine': sageintacctSchemaEntry(
		'purchasing.getNamedDocumentLine',
	),
	'purchasing.getNamedRecurringDocument': sageintacctSchemaEntry(
		'purchasing.getNamedRecurringDocument',
	),
	'purchasing.getPriceList': sageintacctSchemaEntry('purchasing.getPriceList'),
	'purchasing.getPriceListEntry': sageintacctSchemaEntry(
		'purchasing.getPriceListEntry',
	),
	'purchasing.getPriceSchedule': sageintacctSchemaEntry(
		'purchasing.getPriceSchedule',
	),
	'purchasing.getRecurringDocument': sageintacctSchemaEntry(
		'purchasing.getRecurringDocument',
	),
	'purchasing.getRecurringDocumentLine': sageintacctSchemaEntry(
		'purchasing.getRecurringDocumentLine',
	),
	'purchasing.getRecurringDocumentSubtotal': sageintacctSchemaEntry(
		'purchasing.getRecurringDocumentSubtotal',
	),
	'purchasing.getSecondaryVendor': sageintacctSchemaEntry(
		'purchasing.getSecondaryVendor',
	),
	'purchasing.getSubtotalTemplate': sageintacctSchemaEntry(
		'purchasing.getSubtotalTemplate',
	),
	'purchasing.getSubtotalTemplateLine': sageintacctSchemaEntry(
		'purchasing.getSubtotalTemplateLine',
	),
	'purchasing.getTxnAutomationPreference': sageintacctSchemaEntry(
		'purchasing.getTxnAutomationPreference',
	),
	'purchasing.getTxnAutomationWithoutMatchPreference': sageintacctSchemaEntry(
		'purchasing.getTxnAutomationWithoutMatchPreference',
	),
	'purchasing.getTxnDefinition': sageintacctSchemaEntry(
		'purchasing.getTxnDefinition',
	),
	'purchasing.getTxnDefinitionAdditionalGlDetail': sageintacctSchemaEntry(
		'purchasing.getTxnDefinitionAdditionalGlDetail',
	),
	'purchasing.getTxnDefinitionApDirectGlDetail': sageintacctSchemaEntry(
		'purchasing.getTxnDefinitionApDirectGlDetail',
	),
	'purchasing.getTxnDefinitionEntitySettingDetail': sageintacctSchemaEntry(
		'purchasing.getTxnDefinitionEntitySettingDetail',
	),
	'purchasing.getTxnDefinitionInventoryTotalDetail': sageintacctSchemaEntry(
		'purchasing.getTxnDefinitionInventoryTotalDetail',
	),
	'purchasing.getTxnDefinitionSourceDocumentDetail': sageintacctSchemaEntry(
		'purchasing.getTxnDefinitionSourceDocumentDetail',
	),
	'purchasing.getTxnDefinitionSubtotalDetail': sageintacctSchemaEntry(
		'purchasing.getTxnDefinitionSubtotalDetail',
	),
	'purchasing.getTxnMatchTolerancePreference': sageintacctSchemaEntry(
		'purchasing.getTxnMatchTolerancePreference',
	),
	'purchasing.getVendorGlGroup': sageintacctSchemaEntry(
		'purchasing.getVendorGlGroup',
	),
	'purchasing.listDocumentConfigurationPreferences': sageintacctSchemaEntry(
		'purchasing.listDocumentConfigurationPreferences',
	),
	'purchasing.listDocumentHistories': sageintacctSchemaEntry(
		'purchasing.listDocumentHistories',
	),
	'purchasing.listDocumentLineDetails': sageintacctSchemaEntry(
		'purchasing.listDocumentLineDetails',
	),
	'purchasing.listDocumentLineSubtotals': sageintacctSchemaEntry(
		'purchasing.listDocumentLineSubtotals',
	),
	'purchasing.listDocumentLines': sageintacctSchemaEntry(
		'purchasing.listDocumentLines',
	),
	'purchasing.listDocumentSubtotals': sageintacctSchemaEntry(
		'purchasing.listDocumentSubtotals',
	),
	'purchasing.listDocuments': sageintacctSchemaEntry(
		'purchasing.listDocuments',
	),
	'purchasing.listNamedDocumentLines': sageintacctSchemaEntry(
		'purchasing.listNamedDocumentLines',
	),
	'purchasing.listNamedDocuments': sageintacctSchemaEntry(
		'purchasing.listNamedDocuments',
	),
	'purchasing.listNamedRecurringDocuments': sageintacctSchemaEntry(
		'purchasing.listNamedRecurringDocuments',
	),
	'purchasing.listPriceListEntries': sageintacctSchemaEntry(
		'purchasing.listPriceListEntries',
	),
	'purchasing.listPriceLists': sageintacctSchemaEntry(
		'purchasing.listPriceLists',
	),
	'purchasing.listPriceSchedules': sageintacctSchemaEntry(
		'purchasing.listPriceSchedules',
	),
	'purchasing.listRecurringDocumentLines': sageintacctSchemaEntry(
		'purchasing.listRecurringDocumentLines',
	),
	'purchasing.listRecurringDocumentSubtotals': sageintacctSchemaEntry(
		'purchasing.listRecurringDocumentSubtotals',
	),
	'purchasing.listRecurringDocuments': sageintacctSchemaEntry(
		'purchasing.listRecurringDocuments',
	),
	'purchasing.listSecondaryVendors': sageintacctSchemaEntry(
		'purchasing.listSecondaryVendors',
	),
	'purchasing.listSubtotalTemplateLines': sageintacctSchemaEntry(
		'purchasing.listSubtotalTemplateLines',
	),
	'purchasing.listSubtotalTemplates': sageintacctSchemaEntry(
		'purchasing.listSubtotalTemplates',
	),
	'purchasing.listTxnAutomationPreferences': sageintacctSchemaEntry(
		'purchasing.listTxnAutomationPreferences',
	),
	'purchasing.listTxnAutomationWithoutMatchPreferences': sageintacctSchemaEntry(
		'purchasing.listTxnAutomationWithoutMatchPreferences',
	),
	'purchasing.listTxnDefinitionAdditionalGlDetails': sageintacctSchemaEntry(
		'purchasing.listTxnDefinitionAdditionalGlDetails',
	),
	'purchasing.listTxnDefinitionApDirectGlDetails': sageintacctSchemaEntry(
		'purchasing.listTxnDefinitionApDirectGlDetails',
	),
	'purchasing.listTxnDefinitionEntitySettingDetails': sageintacctSchemaEntry(
		'purchasing.listTxnDefinitionEntitySettingDetails',
	),
	'purchasing.listTxnDefinitionInventoryTotalDetails': sageintacctSchemaEntry(
		'purchasing.listTxnDefinitionInventoryTotalDetails',
	),
	'purchasing.listTxnDefinitionSourceDocumentDetails': sageintacctSchemaEntry(
		'purchasing.listTxnDefinitionSourceDocumentDetails',
	),
	'purchasing.listTxnDefinitionSubtotalDetails': sageintacctSchemaEntry(
		'purchasing.listTxnDefinitionSubtotalDetails',
	),
	'purchasing.listTxnDefinitions': sageintacctSchemaEntry(
		'purchasing.listTxnDefinitions',
	),
	'purchasing.listTxnMatchTolerancePreferences': sageintacctSchemaEntry(
		'purchasing.listTxnMatchTolerancePreferences',
	),
	'purchasing.listVendorGlGroups': sageintacctSchemaEntry(
		'purchasing.listVendorGlGroups',
	),
	'purchasing.postTxnDefinition': sageintacctSchemaEntry(
		'purchasing.postTxnDefinition',
	),
	'purchasing.submitDocument': sageintacctSchemaEntry(
		'purchasing.submitDocument',
	),
	'purchasing.updateDocumentConfigurationPreference': sageintacctSchemaEntry(
		'purchasing.updateDocumentConfigurationPreference',
	),
	'purchasing.updateNamedDocument': sageintacctSchemaEntry(
		'purchasing.updateNamedDocument',
	),
	'purchasing.updateNamedDocumentLine': sageintacctSchemaEntry(
		'purchasing.updateNamedDocumentLine',
	),
	'purchasing.updateNamedRecurringDocument': sageintacctSchemaEntry(
		'purchasing.updateNamedRecurringDocument',
	),
	'purchasing.updatePriceList': sageintacctSchemaEntry(
		'purchasing.updatePriceList',
	),
	'purchasing.updatePriceListEntry': sageintacctSchemaEntry(
		'purchasing.updatePriceListEntry',
	),
	'purchasing.updatePriceSchedule': sageintacctSchemaEntry(
		'purchasing.updatePriceSchedule',
	),
	'purchasing.updateSecondaryVendor': sageintacctSchemaEntry(
		'purchasing.updateSecondaryVendor',
	),
	'purchasing.updateSubtotalTemplate': sageintacctSchemaEntry(
		'purchasing.updateSubtotalTemplate',
	),
	'purchasing.updateSubtotalTemplateLine': sageintacctSchemaEntry(
		'purchasing.updateSubtotalTemplateLine',
	),
	'purchasing.updateTxnAutomationPreference': sageintacctSchemaEntry(
		'purchasing.updateTxnAutomationPreference',
	),
	'purchasing.updateTxnAutomationWithoutMatchPreference':
		sageintacctSchemaEntry(
			'purchasing.updateTxnAutomationWithoutMatchPreference',
		),
	'purchasing.updateTxnDefinition': sageintacctSchemaEntry(
		'purchasing.updateTxnDefinition',
	),
	'purchasing.updateTxnDefinitionAdditionalGlDetail': sageintacctSchemaEntry(
		'purchasing.updateTxnDefinitionAdditionalGlDetail',
	),
	'purchasing.updateTxnDefinitionApDirectGlDetail': sageintacctSchemaEntry(
		'purchasing.updateTxnDefinitionApDirectGlDetail',
	),
	'purchasing.updateTxnDefinitionEntitySettingDetail': sageintacctSchemaEntry(
		'purchasing.updateTxnDefinitionEntitySettingDetail',
	),
	'purchasing.updateTxnDefinitionInventoryTotalDetail': sageintacctSchemaEntry(
		'purchasing.updateTxnDefinitionInventoryTotalDetail',
	),
	'purchasing.updateTxnDefinitionSourceDocumentDetail': sageintacctSchemaEntry(
		'purchasing.updateTxnDefinitionSourceDocumentDetail',
	),
	'purchasing.updateTxnDefinitionSubtotalDetail': sageintacctSchemaEntry(
		'purchasing.updateTxnDefinitionSubtotalDetail',
	),
	'purchasing.updateTxnMatchTolerancePreference': sageintacctSchemaEntry(
		'purchasing.updateTxnMatchTolerancePreference',
	),
	'purchasing.updateVendorGlGroup': sageintacctSchemaEntry(
		'purchasing.updateVendorGlGroup',
	),
	'reports.cancel': sageintacctSchemaEntry('reports.cancel'),
	'reports.cashManagementBankRegister': sageintacctSchemaEntry(
		'reports.cashManagementBankRegister',
	),
	'reports.cashManagementCheckRegister': sageintacctSchemaEntry(
		'reports.cashManagementCheckRegister',
	),
	'reports.createInteractiveCustomReport': sageintacctSchemaEntry(
		'reports.createInteractiveCustomReport',
	),
	'reports.deleteInteractiveCustomReport': sageintacctSchemaEntry(
		'reports.deleteInteractiveCustomReport',
	),
	'reports.deleteStoredReport': sageintacctSchemaEntry(
		'reports.deleteStoredReport',
	),
	'reports.download': sageintacctSchemaEntry('reports.download'),
	'reports.generalLedgerAccountBalance': sageintacctSchemaEntry(
		'reports.generalLedgerAccountBalance',
	),
	'reports.generalLedgerAccountBalanceByDimension': sageintacctSchemaEntry(
		'reports.generalLedgerAccountBalanceByDimension',
	),
	'reports.generalLedgerAccountGroupHierarchy': sageintacctSchemaEntry(
		'reports.generalLedgerAccountGroupHierarchy',
	),
	'reports.generalLedgerDetails': sageintacctSchemaEntry(
		'reports.generalLedgerDetails',
	),
	'reports.generalLedgerTrialBalance': sageintacctSchemaEntry(
		'reports.generalLedgerTrialBalance',
	),
	'reports.getInteractiveCustomReport': sageintacctSchemaEntry(
		'reports.getInteractiveCustomReport',
	),
	'reports.getStatus': sageintacctSchemaEntry('reports.getStatus'),
	'reports.getStoredReport': sageintacctSchemaEntry('reports.getStoredReport'),
	'reports.getStoredReportErrorRecord': sageintacctSchemaEntry(
		'reports.getStoredReportErrorRecord',
	),
	'reports.inventoryControlInventoryValuation': sageintacctSchemaEntry(
		'reports.inventoryControlInventoryValuation',
	),
	'reports.inventoryControlItemActivity': sageintacctSchemaEntry(
		'reports.inventoryControlItemActivity',
	),
	'reports.listInteractiveCustomReports': sageintacctSchemaEntry(
		'reports.listInteractiveCustomReports',
	),
	'reports.listStoredReportErrorRecords': sageintacctSchemaEntry(
		'reports.listStoredReportErrorRecords',
	),
	'reports.listStoredReports': sageintacctSchemaEntry(
		'reports.listStoredReports',
	),
	'reports.retrieveStoredReport': sageintacctSchemaEntry(
		'reports.retrieveStoredReport',
	),
	'reports.updateInteractiveCustomReport': sageintacctSchemaEntry(
		'reports.updateInteractiveCustomReport',
	),
	'tax.createAccountLabelTaxGroup': sageintacctSchemaEntry(
		'tax.createAccountLabelTaxGroup',
	),
	'tax.createContactTaxGroup': sageintacctSchemaEntry(
		'tax.createContactTaxGroup',
	),
	'tax.createItemTaxGroup': sageintacctSchemaEntry('tax.createItemTaxGroup'),
	'tax.createOrderEntryTaxDetail': sageintacctSchemaEntry(
		'tax.createOrderEntryTaxDetail',
	),
	'tax.createOrderEntryTaxSchedule': sageintacctSchemaEntry(
		'tax.createOrderEntryTaxSchedule',
	),
	'tax.createPurchasingTaxDetail': sageintacctSchemaEntry(
		'tax.createPurchasingTaxDetail',
	),
	'tax.createPurchasingTaxSchedule': sageintacctSchemaEntry(
		'tax.createPurchasingTaxSchedule',
	),
	'tax.createTaxAuthority': sageintacctSchemaEntry('tax.createTaxAuthority'),
	'tax.createTaxReturn': sageintacctSchemaEntry('tax.createTaxReturn'),
	'tax.deleteAccountLabelTaxGroup': sageintacctSchemaEntry(
		'tax.deleteAccountLabelTaxGroup',
	),
	'tax.deleteContactTaxGroup': sageintacctSchemaEntry(
		'tax.deleteContactTaxGroup',
	),
	'tax.deleteItemTaxGroup': sageintacctSchemaEntry('tax.deleteItemTaxGroup'),
	'tax.deleteOrderEntryTaxDetail': sageintacctSchemaEntry(
		'tax.deleteOrderEntryTaxDetail',
	),
	'tax.deleteOrderEntryTaxSchedule': sageintacctSchemaEntry(
		'tax.deleteOrderEntryTaxSchedule',
	),
	'tax.deletePurchasingTaxDetail': sageintacctSchemaEntry(
		'tax.deletePurchasingTaxDetail',
	),
	'tax.deletePurchasingTaxSchedule': sageintacctSchemaEntry(
		'tax.deletePurchasingTaxSchedule',
	),
	'tax.deleteTaxAuthority': sageintacctSchemaEntry('tax.deleteTaxAuthority'),
	'tax.deleteTaxReturn': sageintacctSchemaEntry('tax.deleteTaxReturn'),
	'tax.deleteTaxSolution': sageintacctSchemaEntry('tax.deleteTaxSolution'),
	'tax.getAccountLabelTaxGroup': sageintacctSchemaEntry(
		'tax.getAccountLabelTaxGroup',
	),
	'tax.getContactTaxGroup': sageintacctSchemaEntry('tax.getContactTaxGroup'),
	'tax.getItemTaxGroup': sageintacctSchemaEntry('tax.getItemTaxGroup'),
	'tax.getItemTaxGroupItemMap': sageintacctSchemaEntry(
		'tax.getItemTaxGroupItemMap',
	),
	'tax.getOrderEntryTaxDetail': sageintacctSchemaEntry(
		'tax.getOrderEntryTaxDetail',
	),
	'tax.getOrderEntryTaxSchedule': sageintacctSchemaEntry(
		'tax.getOrderEntryTaxSchedule',
	),
	'tax.getOrderEntryTaxScheduleDetail': sageintacctSchemaEntry(
		'tax.getOrderEntryTaxScheduleDetail',
	),
	'tax.getPurchasingTaxDetail': sageintacctSchemaEntry(
		'tax.getPurchasingTaxDetail',
	),
	'tax.getPurchasingTaxSchedule': sageintacctSchemaEntry(
		'tax.getPurchasingTaxSchedule',
	),
	'tax.getPurchasingTaxScheduleDetail': sageintacctSchemaEntry(
		'tax.getPurchasingTaxScheduleDetail',
	),
	'tax.getTaxAuthority': sageintacctSchemaEntry('tax.getTaxAuthority'),
	'tax.getTaxDetail': sageintacctSchemaEntry('tax.getTaxDetail'),
	'tax.getTaxRecord': sageintacctSchemaEntry('tax.getTaxRecord'),
	'tax.getTaxReturn': sageintacctSchemaEntry('tax.getTaxReturn'),
	'tax.getTaxSolution': sageintacctSchemaEntry('tax.getTaxSolution'),
	'tax.listAccountLabelTaxGroups': sageintacctSchemaEntry(
		'tax.listAccountLabelTaxGroups',
	),
	'tax.listContactTaxGroups': sageintacctSchemaEntry(
		'tax.listContactTaxGroups',
	),
	'tax.listItemTaxGroupItemMaps': sageintacctSchemaEntry(
		'tax.listItemTaxGroupItemMaps',
	),
	'tax.listItemTaxGroups': sageintacctSchemaEntry('tax.listItemTaxGroups'),
	'tax.listOrderEntryTaxDetails': sageintacctSchemaEntry(
		'tax.listOrderEntryTaxDetails',
	),
	'tax.listOrderEntryTaxScheduleDetails': sageintacctSchemaEntry(
		'tax.listOrderEntryTaxScheduleDetails',
	),
	'tax.listOrderEntryTaxSchedules': sageintacctSchemaEntry(
		'tax.listOrderEntryTaxSchedules',
	),
	'tax.listPurchasingTaxDetails': sageintacctSchemaEntry(
		'tax.listPurchasingTaxDetails',
	),
	'tax.listPurchasingTaxScheduleDetails': sageintacctSchemaEntry(
		'tax.listPurchasingTaxScheduleDetails',
	),
	'tax.listPurchasingTaxSchedules': sageintacctSchemaEntry(
		'tax.listPurchasingTaxSchedules',
	),
	'tax.listTaxAuthorities': sageintacctSchemaEntry('tax.listTaxAuthorities'),
	'tax.listTaxDetails': sageintacctSchemaEntry('tax.listTaxDetails'),
	'tax.listTaxRecords': sageintacctSchemaEntry('tax.listTaxRecords'),
	'tax.listTaxReturns': sageintacctSchemaEntry('tax.listTaxReturns'),
	'tax.listTaxSolutions': sageintacctSchemaEntry('tax.listTaxSolutions'),
	'tax.updateAccountLabelTaxGroup': sageintacctSchemaEntry(
		'tax.updateAccountLabelTaxGroup',
	),
	'tax.updateContactTaxGroup': sageintacctSchemaEntry(
		'tax.updateContactTaxGroup',
	),
	'tax.updateItemTaxGroup': sageintacctSchemaEntry('tax.updateItemTaxGroup'),
	'tax.updateOrderEntryTaxDetail': sageintacctSchemaEntry(
		'tax.updateOrderEntryTaxDetail',
	),
	'tax.updateOrderEntryTaxSchedule': sageintacctSchemaEntry(
		'tax.updateOrderEntryTaxSchedule',
	),
	'tax.updatePurchasingTaxDetail': sageintacctSchemaEntry(
		'tax.updatePurchasingTaxDetail',
	),
	'tax.updatePurchasingTaxSchedule': sageintacctSchemaEntry(
		'tax.updatePurchasingTaxSchedule',
	),
	'tax.updateTaxAuthority': sageintacctSchemaEntry('tax.updateTaxAuthority'),
	'tax.updateTaxReturn': sageintacctSchemaEntry('tax.updateTaxReturn'),
	'time.createTimeType': sageintacctSchemaEntry('time.createTimeType'),
	'time.createTimesheet': sageintacctSchemaEntry('time.createTimesheet'),
	'time.createTimesheetLine': sageintacctSchemaEntry(
		'time.createTimesheetLine',
	),
	'time.createTimesheetRule': sageintacctSchemaEntry(
		'time.createTimesheetRule',
	),
	'time.deleteTimeType': sageintacctSchemaEntry('time.deleteTimeType'),
	'time.deleteTimesheet': sageintacctSchemaEntry('time.deleteTimesheet'),
	'time.deleteTimesheetLine': sageintacctSchemaEntry(
		'time.deleteTimesheetLine',
	),
	'time.deleteTimesheetRule': sageintacctSchemaEntry(
		'time.deleteTimesheetRule',
	),
	'time.getTimeType': sageintacctSchemaEntry('time.getTimeType'),
	'time.getTimesheet': sageintacctSchemaEntry('time.getTimesheet'),
	'time.getTimesheetApprovalRecord': sageintacctSchemaEntry(
		'time.getTimesheetApprovalRecord',
	),
	'time.getTimesheetLine': sageintacctSchemaEntry('time.getTimesheetLine'),
	'time.getTimesheetRule': sageintacctSchemaEntry('time.getTimesheetRule'),
	'time.getTimesheetToApprove': sageintacctSchemaEntry(
		'time.getTimesheetToApprove',
	),
	'time.listTimeTypes': sageintacctSchemaEntry('time.listTimeTypes'),
	'time.listTimesheetApprovalRecords': sageintacctSchemaEntry(
		'time.listTimesheetApprovalRecords',
	),
	'time.listTimesheetLines': sageintacctSchemaEntry('time.listTimesheetLines'),
	'time.listTimesheetRules': sageintacctSchemaEntry('time.listTimesheetRules'),
	'time.listTimesheetToApproves': sageintacctSchemaEntry(
		'time.listTimesheetToApproves',
	),
	'time.listTimesheets': sageintacctSchemaEntry('time.listTimesheets'),
	'time.updateTimeType': sageintacctSchemaEntry('time.updateTimeType'),
	'time.updateTimesheet': sageintacctSchemaEntry('time.updateTimesheet'),
	'time.updateTimesheetLine': sageintacctSchemaEntry(
		'time.updateTimesheetLine',
	),
	'time.updateTimesheetRule': sageintacctSchemaEntry(
		'time.updateTimesheetRule',
	),
} as const satisfies RequiredPluginEndpointSchemas<
	typeof sageintacctEndpointsNested
>;
