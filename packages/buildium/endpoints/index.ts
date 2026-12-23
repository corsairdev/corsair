import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { BuildiumContext } from '../index';
import { routes } from './routes';
import {
	buildiumEndpointInputSchemas as inputs,
	buildiumEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<BuildiumContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Buildium ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Buildium ' +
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
	applicationTransactions: {
		list: operation('applicationTransactions.list'),
		getLeaseLedgerTransaction: operation(
			'applicationTransactions.getLeaseLedgerTransaction',
		),
		getApplicationOutstandingBalances: operation(
			'applicationTransactions.getApplicationOutstandingBalances',
		),
		getApplicationCharges: operation(
			'applicationTransactions.getApplicationCharges',
		),
		createApplicationLedgerCharge: operation(
			'applicationTransactions.createApplicationLedgerCharge',
		),
		getApplicationLedgerCharge: operation(
			'applicationTransactions.getApplicationLedgerCharge',
		),
		updateApplicationLedgerCharge: operation(
			'applicationTransactions.updateApplicationLedgerCharge',
		),
		createApplicationLedgerPayment: operation(
			'applicationTransactions.createApplicationLedgerPayment',
		),
		createApplicationAutoAllocatedPayment: operation(
			'applicationTransactions.createApplicationAutoAllocatedPayment',
		),
		updateApplicationLedgerPayment: operation(
			'applicationTransactions.updateApplicationLedgerPayment',
		),
		createApplicationLedgerReversePayment: operation(
			'applicationTransactions.createApplicationLedgerReversePayment',
		),
		getApplicationLedgerRefund: operation(
			'applicationTransactions.getApplicationLedgerRefund',
		),
		createApplicationLedgerRefund: operation(
			'applicationTransactions.createApplicationLedgerRefund',
		),
	},
	associations: {
		list: operation('associations.list'),
		create: operation('associations.create'),
		get: operation('associations.get'),
		update: operation('associations.update'),
		getEPaySettings: operation('associations.getEPaySettings'),
		updateEPaySettings: operation('associations.updateEPaySettings'),
		inactivate: operation('associations.inactivate'),
		getNotes: operation('associations.getNotes'),
		createNote: operation('associations.createNote'),
		getNote: operation('associations.getNote'),
		updateNote: operation('associations.updateNote'),
		reactivate: operation('associations.reactivate'),
		getPreferredVendors: operation('associations.getPreferredVendors'),
		updatePreferredVendors: operation('associations.updatePreferredVendors'),
		getBankLockBoxData: operation('associations.getBankLockBoxData'),
	},
	committees: {
		list: operation('committees.list'),
		get: operation('committees.get'),
	},
	ownershipAccountTransactions: {
		getOwnershipAccountLedger: operation(
			'ownershipAccountTransactions.getOwnershipAccountLedger',
		),
		get: operation('ownershipAccountTransactions.get'),
		getOwnershipAccountOutstandingBalances: operation(
			'ownershipAccountTransactions.getOwnershipAccountOutstandingBalances',
		),
		listOwnershipAccountCharges: operation(
			'ownershipAccountTransactions.listOwnershipAccountCharges',
		),
		createCharge: operation('ownershipAccountTransactions.createCharge'),
		getOwnershipAccountCharge: operation(
			'ownershipAccountTransactions.getOwnershipAccountCharge',
		),
		updateOwnershipAccountCharge: operation(
			'ownershipAccountTransactions.updateOwnershipAccountCharge',
		),
		createOwnershipAccountLedgerPayment: operation(
			'ownershipAccountTransactions.createOwnershipAccountLedgerPayment',
		),
		createOwnershipAccountAutoAllocatedPayment: operation(
			'ownershipAccountTransactions.createOwnershipAccountAutoAllocatedPayment',
		),
		updateOwnershipAccountLedgerPayment: operation(
			'ownershipAccountTransactions.updateOwnershipAccountLedgerPayment',
		),
		createOwnershipAccountCredit: operation(
			'ownershipAccountTransactions.createOwnershipAccountCredit',
		),
		getOwnershipAccountRefund: operation(
			'ownershipAccountTransactions.getOwnershipAccountRefund',
		),
		createOwnershipAccountRefund: operation(
			'ownershipAccountTransactions.createOwnershipAccountRefund',
		),
		createOwnershipAccountDepositWithholding: operation(
			'ownershipAccountTransactions.createOwnershipAccountDepositWithholding',
		),
		updateOwnershipAccountDepositWithholding: operation(
			'ownershipAccountTransactions.updateOwnershipAccountDepositWithholding',
		),
		getAssociationRecurringTransaction: operation(
			'ownershipAccountTransactions.getAssociationRecurringTransaction',
		),
		createOwnershipAccountsChargeRecurringTransaction: operation(
			'ownershipAccountTransactions.createOwnershipAccountsChargeRecurringTransaction',
		),
		getOwnershipAccountsChargeRecurringTransaction: operation(
			'ownershipAccountTransactions.getOwnershipAccountsChargeRecurringTransaction',
		),
		createOwnershipAccountCreditRecurringTransaction: operation(
			'ownershipAccountTransactions.createOwnershipAccountCreditRecurringTransaction',
		),
		getOwnershipAccountRecurringCredit: operation(
			'ownershipAccountTransactions.getOwnershipAccountRecurringCredit',
		),
		createOwnershipAccountRecurringPayment: operation(
			'ownershipAccountTransactions.createOwnershipAccountRecurringPayment',
		),
		getRecurringOwnershipAccountPayments: operation(
			'ownershipAccountTransactions.getRecurringOwnershipAccountPayments',
		),
		getRecurringTransactionsForAllOwnershipAccounts: operation(
			'ownershipAccountTransactions.getRecurringTransactionsForAllOwnershipAccounts',
		),
	},
	architecturalRequests: {
		list: operation('architecturalRequests.list'),
		create: operation('architecturalRequests.create'),
		get: operation('architecturalRequests.get'),
		getFilesHistoryPaged: operation(
			'architecturalRequests.getFilesHistoryPaged',
		),
		getFile: operation('architecturalRequests.getFile'),
		downloadFile: operation('architecturalRequests.downloadFile'),
		createPreAuthenticatedFileUploadRequest: operation(
			'architecturalRequests.createPreAuthenticatedFileUploadRequest',
		),
	},
	files: {
		list: operation('files.list'),
		get: operation('files.get'),
		update: operation('files.update'),
		getDownloadUrl: operation('files.getDownloadUrl'),
		getShareSettings: operation('files.getShareSettings'),
		updateSharingSetting: operation('files.updateSharingSetting'),
		getCategories: operation('files.getCategories'),
		createCategory: operation('files.createCategory'),
		getCategory: operation('files.getCategory'),
		updateCategory: operation('files.updateCategory'),
		createUploadRequest: operation('files.createUploadRequest'),
	},
	inventoryAndAssets: {
		getInventoryAssets: operation('inventoryAndAssets.getInventoryAssets'),
		createInventoryAsset: operation('inventoryAndAssets.createInventoryAsset'),
		updateInventoryAsset: operation('inventoryAndAssets.updateInventoryAsset'),
		getInventoryAsset: operation('inventoryAndAssets.getInventoryAsset'),
		deleteInventoryAsset: operation('inventoryAndAssets.deleteInventoryAsset'),
		getAssetServiceHistory: operation(
			'inventoryAndAssets.getAssetServiceHistory',
		),
		createAssetServiceHistory: operation(
			'inventoryAndAssets.createAssetServiceHistory',
		),
		getAssetServiceHistoryById: operation(
			'inventoryAndAssets.getAssetServiceHistoryById',
		),
		listAssetCategories: operation('inventoryAndAssets.listAssetCategories'),
		getInventoryStorages: operation('inventoryAndAssets.getInventoryStorages'),
	},
	leases: {
		list: operation('leases.list'),
		create: operation('leases.create'),
		get: operation('leases.get'),
		update: operation('leases.update'),
		getMoveOutInformation: operation('leases.getMoveOutInformation'),
		createMoveOutData: operation('leases.createMoveOutData'),
		getMoveOutData: operation('leases.getMoveOutData'),
		undoTenantMoveout: operation('leases.undoTenantMoveout'),
		getNotes: operation('leases.getNotes'),
		createNote: operation('leases.createNote'),
		getNote: operation('leases.getNote'),
		updateNote: operation('leases.updateNote'),
		listRenewalsForAllProperties: operation(
			'leases.listRenewalsForAllProperties',
		),
		listRenewals: operation('leases.listRenewals'),
		createRenewal: operation('leases.createRenewal'),
		getRenewal: operation('leases.getRenewal'),
		getEpaySettings: operation('leases.getEpaySettings'),
		updateEpaySettings: operation('leases.updateEpaySettings'),
		getPartialPaymentSettings: operation('leases.getPartialPaymentSettings'),
		patchPartialPaymentSettings: operation(
			'leases.patchPartialPaymentSettings',
		),
		getRent: operation('leases.getRent'),
		createRentSchedule: operation('leases.createRentSchedule'),
		getRentById: operation('leases.getRentById'),
		updateRentSchedule: operation('leases.updateRentSchedule'),
		getRentersInsurancePolicies: operation(
			'leases.getRentersInsurancePolicies',
		),
		getRentersInsurancePolicy: operation('leases.getRentersInsurancePolicy'),
		getRenewalHistory: operation('leases.getRenewalHistory'),
		getRentPaged: operation('leases.getRentPaged'),
	},
	leaseTransactions: {
		getLeaseLedgers: operation('leaseTransactions.getLeaseLedgers'),
		getLeaseLedgerTransaction: operation(
			'leaseTransactions.getLeaseLedgerTransaction',
		),
		getLeaseOutstandingBalances: operation(
			'leaseTransactions.getLeaseOutstandingBalances',
		),
		listCharges: operation('leaseTransactions.listCharges'),
		createCharge: operation('leaseTransactions.createCharge'),
		getCharge: operation('leaseTransactions.getCharge'),
		updateLeaseCharge: operation('leaseTransactions.updateLeaseCharge'),
		createPayment: operation('leaseTransactions.createPayment'),
		createLeaseAutoAllocatedPayment: operation(
			'leaseTransactions.createLeaseAutoAllocatedPayment',
		),
		updateLeaseLedgerPayment: operation(
			'leaseTransactions.updateLeaseLedgerPayment',
		),
		createLeaseReversePayment: operation(
			'leaseTransactions.createLeaseReversePayment',
		),
		getLeaseLedgerRefund: operation('leaseTransactions.getLeaseLedgerRefund'),
		createLeaseLedgerRefund: operation(
			'leaseTransactions.createLeaseLedgerRefund',
		),
		createLeaseCredit: operation('leaseTransactions.createLeaseCredit'),
		createLeaseLedgerDepositWithholding: operation(
			'leaseTransactions.createLeaseLedgerDepositWithholding',
		),
		updateDepositWithholding: operation(
			'leaseTransactions.updateDepositWithholding',
		),
		getLeaseRecurringTransactions: operation(
			'leaseTransactions.getLeaseRecurringTransactions',
		),
		createLeaseChargeRecurringTransaction: operation(
			'leaseTransactions.createLeaseChargeRecurringTransaction',
		),
		getLeaseChargeRecurringTransaction: operation(
			'leaseTransactions.getLeaseChargeRecurringTransaction',
		),
		createLeaseCreditRecurringTransaction: operation(
			'leaseTransactions.createLeaseCreditRecurringTransaction',
		),
		getLeaseRecurringCredit: operation(
			'leaseTransactions.getLeaseRecurringCredit',
		),
		createLeaseRecurringPayment: operation(
			'leaseTransactions.createLeaseRecurringPayment',
		),
		getRecurringLeasePayments: operation(
			'leaseTransactions.getRecurringLeasePayments',
		),
		getRecurringTransactionsForAllLeases: operation(
			'leaseTransactions.getRecurringTransactionsForAllLeases',
		),
	},
	rentalProperties: {
		list: operation('rentalProperties.list'),
		create: operation('rentalProperties.create'),
		get: operation('rentalProperties.get'),
		update: operation('rentalProperties.update'),
		inactivate: operation('rentalProperties.inactivate'),
		reactivate: operation('rentalProperties.reactivate'),
		getPreferredVendors: operation('rentalProperties.getPreferredVendors'),
		updatePreferredVendors: operation(
			'rentalProperties.updatePreferredVendors',
		),
		getFeatures: operation('rentalProperties.getFeatures'),
		updateFeatures: operation('rentalProperties.updateFeatures'),
		getEPaySettings: operation('rentalProperties.getEPaySettings'),
		updateEPaySettings: operation('rentalProperties.updateEPaySettings'),
		getImages: operation('rentalProperties.getImages'),
		getImage: operation('rentalProperties.getImage'),
		updateImage: operation('rentalProperties.updateImage'),
		deleteImage: operation('rentalProperties.deleteImage'),
		getImageDownloadUrl: operation('rentalProperties.getImageDownloadUrl'),
		reorderImages: operation('rentalProperties.reorderImages'),
		createUploadRequest: operation('rentalProperties.createUploadRequest'),
		createVideoLinkRequest: operation(
			'rentalProperties.createVideoLinkRequest',
		),
		getNotes: operation('rentalProperties.getNotes'),
		createNote: operation('rentalProperties.createNote'),
		getNote: operation('rentalProperties.getNote'),
		updateNote: operation('rentalProperties.updateNote'),
	},
	listings: {
		list: operation('listings.list'),
		getForUnit: operation('listings.getForUnit'),
		upsert: operation('listings.upsert'),
		delistUnit: operation('listings.delistUnit'),
		listContacts: operation('listings.listContacts'),
		createContact: operation('listings.createContact'),
		getContact: operation('listings.getContact'),
		updateContact: operation('listings.updateContact'),
	},
	administration: {
		listUsers: operation('administration.listUsers'),
		getUser: operation('administration.getUser'),
		listUserRoles: operation('administration.listUserRoles'),
		getUserRole: operation('administration.getUserRole'),
		getAccountingLockPeriodSettings: operation(
			'administration.getAccountingLockPeriodSettings',
		),
		getGlobalPartialPaymentSettings: operation(
			'administration.getGlobalPartialPaymentSettings',
		),
		patchGlobalPartialPaymentSettings: operation(
			'administration.patchGlobalPartialPaymentSettings',
		),
	},
	associationUnits: {
		list: operation('associationUnits.list'),
		create: operation('associationUnits.create'),
		get: operation('associationUnits.get'),
		update: operation('associationUnits.update'),
		getNotes: operation('associationUnits.getNotes'),
		createNote: operation('associationUnits.createNote'),
		getNote: operation('associationUnits.getNote'),
		updateNote: operation('associationUnits.updateNote'),
	},
	ownershipAccounts: {
		list: operation('ownershipAccounts.list'),
		createAssociation: operation('ownershipAccounts.createAssociation'),
		get: operation('ownershipAccounts.get'),
		updateAssociation: operation('ownershipAccounts.updateAssociation'),
		getAssociationNotes: operation('ownershipAccounts.getAssociationNotes'),
		createAssociationNote: operation('ownershipAccounts.createAssociationNote'),
		getAssociationNote: operation('ownershipAccounts.getAssociationNote'),
		updateAssociationNote: operation('ownershipAccounts.updateAssociationNote'),
		getPartialPaymentSettings: operation(
			'ownershipAccounts.getPartialPaymentSettings',
		),
		patchPartialPayment: operation('ownershipAccounts.patchPartialPayment'),
	},
	associationOwners: {
		list: operation('associationOwners.list'),
		create: operation('associationOwners.create'),
		get: operation('associationOwners.get'),
		update: operation('associationOwners.update'),
		getNotes: operation('associationOwners.getNotes'),
		createNote: operation('associationOwners.createNote'),
		getNote: operation('associationOwners.getNote'),
		updateNote: operation('associationOwners.updateNote'),
		getUnitOccupancyStatuses: operation(
			'associationOwners.getUnitOccupancyStatuses',
		),
		getUnitOccupancyStatusesById: operation(
			'associationOwners.getUnitOccupancyStatusesById',
		),
		updateOccupancyStatus: operation('associationOwners.updateOccupancyStatus'),
	},
	associationTenants: {
		list: operation('associationTenants.list'),
		create: operation('associationTenants.create'),
		get: operation('associationTenants.get'),
		update: operation('associationTenants.update'),
		getNotes: operation('associationTenants.getNotes'),
		createNote: operation('associationTenants.createNote'),
		getNote: operation('associationTenants.getNote'),
		updateNote: operation('associationTenants.updateNote'),
	},
	account: { get: operation('account.get') },
	applicants: {
		list: operation('applicants.list'),
		create: operation('applicants.create'),
		get: operation('applicants.get'),
		update: operation('applicants.update'),
		getApplications: operation('applicants.getApplications'),
		getApplication: operation('applicants.getApplication'),
		updateApplication: operation('applicants.updateApplication'),
		listNotes: operation('applicants.listNotes'),
		createNote: operation('applicants.createNote'),
		getNote: operation('applicants.getNote'),
		getGroups: operation('applicants.getGroups'),
		createGroup: operation('applicants.createGroup'),
		getGroup: operation('applicants.getGroup'),
		updateGroup: operation('applicants.updateGroup'),
		getGroupNotes: operation('applicants.getGroupNotes'),
		createApplicationGroupNote: operation(
			'applicants.createApplicationGroupNote',
		),
		getGroupNote: operation('applicants.getGroupNote'),
		updateApplicationGroupNote: operation(
			'applicants.updateApplicationGroupNote',
		),
	},
	boardMembers: {
		listAssociation: operation('boardMembers.listAssociation'),
		create: operation('boardMembers.create'),
		getAssociation: operation('boardMembers.getAssociation'),
		update: operation('boardMembers.update'),
		delete: operation('boardMembers.delete'),
	},
	associationMeterReadings: {
		getMeterReadingsForAssociation: operation(
			'associationMeterReadings.getMeterReadingsForAssociation',
		),
		deleteMeterReadingDetailsForAssociation: operation(
			'associationMeterReadings.deleteMeterReadingDetailsForAssociation',
		),
		getDetails: operation('associationMeterReadings.getDetails'),
		upsertDetails: operation('associationMeterReadings.upsertDetails'),
	},
	bankAccounts: {
		list: operation('bankAccounts.list'),
		create: operation('bankAccounts.create'),
		get: operation('bankAccounts.get'),
		update: operation('bankAccounts.update'),
		getChecks: operation('bankAccounts.getChecks'),
		createCheck: operation('bankAccounts.createCheck'),
		getCheck: operation('bankAccounts.getCheck'),
		updateCheck: operation('bankAccounts.updateCheck'),
		getFilesForCheck: operation('bankAccounts.getFilesForCheck'),
		getCheckFile: operation('bankAccounts.getCheckFile'),
		deleteCheckFile: operation('bankAccounts.deleteCheckFile'),
		downloadCheckFile: operation('bankAccounts.downloadCheckFile'),
		createUploadRequestV2: operation('bankAccounts.createUploadRequestV2'),
		getDeposits: operation('bankAccounts.getDeposits'),
		createDeposit: operation('bankAccounts.createDeposit'),
		getDeposit: operation('bankAccounts.getDeposit'),
		updateDeposit: operation('bankAccounts.updateDeposit'),
		listQuickDeposits: operation('bankAccounts.listQuickDeposits'),
		createQuickDeposit: operation('bankAccounts.createQuickDeposit'),
		getQuickDeposit: operation('bankAccounts.getQuickDeposit'),
		updateQuickDeposit: operation('bankAccounts.updateQuickDeposit'),
		createPendingReconciliations: operation(
			'bankAccounts.createPendingReconciliations',
		),
		getReconciliations: operation('bankAccounts.getReconciliations'),
		getReconciliation: operation('bankAccounts.getReconciliation'),
		updateReconciliation: operation('bankAccounts.updateReconciliation'),
		getReconciliationBalance: operation(
			'bankAccounts.getReconciliationBalance',
		),
		updateReconciliationBalances: operation(
			'bankAccounts.updateReconciliationBalances',
		),
		clearTransactions: operation('bankAccounts.clearTransactions'),
		finalizeReconciliation: operation('bankAccounts.finalizeReconciliation'),
		getReconciliationTransactions: operation(
			'bankAccounts.getReconciliationTransactions',
		),
		unclearTransactions: operation('bankAccounts.unclearTransactions'),
		getTransactions: operation('bankAccounts.getTransactions'),
		getTransaction: operation('bankAccounts.getTransaction'),
		getTransfers: operation('bankAccounts.getTransfers'),
		createTransfer: operation('bankAccounts.createTransfer'),
		getTransfer: operation('bankAccounts.getTransfer'),
		updateTransfer: operation('bankAccounts.updateTransfer'),
		getUndepositedFunds: operation('bankAccounts.getUndepositedFunds'),
		getWithdrawals: operation('bankAccounts.getWithdrawals'),
		createWithdrawal: operation('bankAccounts.createWithdrawal'),
		getWithdrawal: operation('bankAccounts.getWithdrawal'),
		updateWithdrawal: operation('bankAccounts.updateWithdrawal'),
	},
	bills: {
		list: operation('bills.list'),
		create: operation('bills.create'),
		get: operation('bills.get'),
		update: operation('bills.update'),
		patch: operation('bills.patch'),
		listFiles: operation('bills.listFiles'),
		getFile: operation('bills.getFile'),
		deleteFile: operation('bills.deleteFile'),
		downloadFile: operation('bills.downloadFile'),
		createUploadRequest: operation('bills.createUploadRequest'),
		getPayments: operation('bills.getPayments'),
		createPayment: operation('bills.createPayment'),
		getPayment: operation('bills.getPayment'),
		createMultiplePayments: operation('bills.createMultiplePayments'),
	},
	budgets: {
		list: operation('budgets.list'),
		create: operation('budgets.create'),
		get: operation('budgets.get'),
		update: operation('budgets.update'),
	},
	clientLeads: {
		list: operation('clientLeads.list'),
		getProspectiveClient: operation('clientLeads.getProspectiveClient'),
	},
	communications: {
		listAnnouncements: operation('communications.listAnnouncements'),
		createAnnouncement: operation('communications.createAnnouncement'),
		getAnnouncement: operation('communications.getAnnouncement'),
		expireAnnouncement: operation('communications.expireAnnouncement'),
		getAnnouncementProperties: operation(
			'communications.getAnnouncementProperties',
		),
		getEmails: operation('communications.getEmails'),
		createEmail: operation('communications.createEmail'),
		getEmail: operation('communications.getEmail'),
		getEmailRecipients: operation('communications.getEmailRecipients'),
		getPhoneLogs: operation('communications.getPhoneLogs'),
		createPhoneLog: operation('communications.createPhoneLog'),
		getPhoneLog: operation('communications.getPhoneLog'),
		updatePhoneLog: operation('communications.updatePhoneLog'),
		getMailingTemplates: operation('communications.getMailingTemplates'),
		getMailingTemplatesById: operation(
			'communications.getMailingTemplatesById',
		),
	},
	creditCardAccounts: {
		list: operation('creditCardAccounts.list'),
		create: operation('creditCardAccounts.create'),
		get: operation('creditCardAccounts.get'),
		update: operation('creditCardAccounts.update'),
		createBalancePayment: operation('creditCardAccounts.createBalancePayment'),
		editBalancePayment: operation('creditCardAccounts.editBalancePayment'),
		getBalancePayment: operation('creditCardAccounts.getBalancePayment'),
		createAccountPurchase: operation(
			'creditCardAccounts.createAccountPurchase',
		),
		getPurchase: operation('creditCardAccounts.getPurchase'),
		editPurchase: operation('creditCardAccounts.editPurchase'),
		getTransactions: operation('creditCardAccounts.getTransactions'),
		getTransaction: operation('creditCardAccounts.getTransaction'),
	},
	customFields: {
		getDefinition: operation('customFields.getDefinition'),
		patchDefinition: operation('customFields.patchDefinition'),
		deleteDefinition: operation('customFields.deleteDefinition'),
		getDefinitionsByEntityType: operation(
			'customFields.getDefinitionsByEntityType',
		),
		createDefinition: operation('customFields.createDefinition'),
		getValues: operation('customFields.getValues'),
		upsertValues: operation('customFields.upsertValues'),
		getGroups: operation('customFields.getGroups'),
		createGroup: operation('customFields.createGroup'),
		getGroup: operation('customFields.getGroup'),
		patchGroup: operation('customFields.patchGroup'),
	},
	generalLedger: {
		getEntries: operation('generalLedger.getEntries'),
		createGeneralJournalEntry: operation(
			'generalLedger.createGeneralJournalEntry',
		),
		updateGeneralJournalEntry: operation(
			'generalLedger.updateGeneralJournalEntry',
		),
		listTransactions: operation('generalLedger.listTransactions'),
		getTransaction: operation('generalLedger.getTransaction'),
		listGLAccounts: operation('generalLedger.listGLAccounts'),
		createAccount: operation('generalLedger.createAccount'),
		getGlAccount: operation('generalLedger.getGlAccount'),
		updateGLAccount: operation('generalLedger.updateGLAccount'),
		getGlAccountBalances: operation('generalLedger.getGlAccountBalances'),
	},
	rentalTenants: {
		listTenants: operation('rentalTenants.listTenants'),
		create: operation('rentalTenants.create'),
		getTenant: operation('rentalTenants.getTenant'),
		update: operation('rentalTenants.update'),
		listTenantNotes: operation('rentalTenants.listTenantNotes'),
		createTenantNote: operation('rentalTenants.createTenantNote'),
		getTenantNote: operation('rentalTenants.getTenantNote'),
		updateLeaseTenantNote: operation('rentalTenants.updateLeaseTenantNote'),
	},
	propertyGroups: {
		list: operation('propertyGroups.list'),
		create: operation('propertyGroups.create'),
		get: operation('propertyGroups.get'),
		update: operation('propertyGroups.update'),
	},
	rentalMeterReadings: {
		getMeterReadingsForRental: operation(
			'rentalMeterReadings.getMeterReadingsForRental',
		),
		deleteMeterReadingDetailsForRental: operation(
			'rentalMeterReadings.deleteMeterReadingDetailsForRental',
		),
		getMeterReadingDetailsForRental: operation(
			'rentalMeterReadings.getMeterReadingDetailsForRental',
		),
		upsertMeterReadingDetailsForRental: operation(
			'rentalMeterReadings.upsertMeterReadingDetailsForRental',
		),
	},
	rentalOwners: {
		list: operation('rentalOwners.list'),
		create: operation('rentalOwners.create'),
		get: operation('rentalOwners.get'),
		update: operation('rentalOwners.update'),
		getNotes: operation('rentalOwners.getNotes'),
		createNote: operation('rentalOwners.createNote'),
		getNote: operation('rentalOwners.getNote'),
		updateNote: operation('rentalOwners.updateNote'),
	},
	rentalUnits: {
		list: operation('rentalUnits.list'),
		create: operation('rentalUnits.create'),
		get: operation('rentalUnits.get'),
		update: operation('rentalUnits.update'),
		getFeatures: operation('rentalUnits.getFeatures'),
		updateFeatures: operation('rentalUnits.updateFeatures'),
		getImages: operation('rentalUnits.getImages'),
		getImage: operation('rentalUnits.getImage'),
		updateImage: operation('rentalUnits.updateImage'),
		deleteImage: operation('rentalUnits.deleteImage'),
		getImageDownloadUrl: operation('rentalUnits.getImageDownloadUrl'),
		reorderImages: operation('rentalUnits.reorderImages'),
		createUploadRequest: operation('rentalUnits.createUploadRequest'),
		createUnitVideoLinkRequest: operation(
			'rentalUnits.createUnitVideoLinkRequest',
		),
		getNotes: operation('rentalUnits.getNotes'),
		createNote: operation('rentalUnits.createNote'),
		getNote: operation('rentalUnits.getNote'),
		updateNote: operation('rentalUnits.updateNote'),
	},
	residentCenter: {
		getUsers: operation('residentCenter.getUsers'),
		getRetailCashUsers: operation('residentCenter.getRetailCashUsers'),
		getRetailCashUser: operation('residentCenter.getRetailCashUser'),
		updateRetailCashUser: operation('residentCenter.updateRetailCashUser'),
	},
	tasks: {
		list: operation('tasks.list'),
		get: operation('tasks.get'),
		getHistories: operation('tasks.getHistories'),
		getHistory: operation('tasks.getHistory'),
		updateHistory: operation('tasks.updateHistory'),
		listHistoryFiles: operation('tasks.listHistoryFiles'),
		getHistoryFile: operation('tasks.getHistoryFile'),
		deleteHistoryFile: operation('tasks.deleteHistoryFile'),
		getFileDownloadRequest: operation('tasks.getFileDownloadRequest'),
		createUploadRequest: operation('tasks.createUploadRequest'),
		listCategories: operation('tasks.listCategories'),
		createCategory: operation('tasks.createCategory'),
		getCategory: operation('tasks.getCategory'),
		updateCategory: operation('tasks.updateCategory'),
	},
	contactRequests: {
		getTasks: operation('contactRequests.getTasks'),
		createTask: operation('contactRequests.createTask'),
		getTask: operation('contactRequests.getTask'),
		updateTask: operation('contactRequests.updateTask'),
	},
	rentalOwnerRequests: {
		listTasks: operation('rentalOwnerRequests.listTasks'),
		createTask: operation('rentalOwnerRequests.createTask'),
		getTask: operation('rentalOwnerRequests.getTask'),
		updateTask: operation('rentalOwnerRequests.updateTask'),
		getTaskContributionData: operation(
			'rentalOwnerRequests.getTaskContributionData',
		),
		updateTaskContributionData: operation(
			'rentalOwnerRequests.updateTaskContributionData',
		),
	},
	residentRequests: {
		getTasks: operation('residentRequests.getTasks'),
		createResource: operation('residentRequests.createResource'),
		getTask: operation('residentRequests.getTask'),
		updateResource: operation('residentRequests.updateResource'),
	},
	toDoRequests: {
		getToDoTasks: operation('toDoRequests.getToDoTasks'),
		createToDoTask: operation('toDoRequests.createToDoTask'),
		getToDoTask: operation('toDoRequests.getToDoTask'),
		updateToDoTask: operation('toDoRequests.updateToDoTask'),
	},
	vendors: {
		list: operation('vendors.list'),
		create: operation('vendors.create'),
		get: operation('vendors.get'),
		update: operation('vendors.update'),
		createCredit: operation('vendors.createCredit'),
		getCredit: operation('vendors.getCredit'),
		getNotes: operation('vendors.getNotes'),
		createNote: operation('vendors.createNote'),
		getNote: operation('vendors.getNote'),
		updateNote: operation('vendors.updateNote'),
		createRefund: operation('vendors.createRefund'),
		getRefund: operation('vendors.getRefund'),
		listTransactions: operation('vendors.listTransactions'),
		listCategories: operation('vendors.listCategories'),
		createCategory: operation('vendors.createCategory'),
		getCategory: operation('vendors.getCategory'),
		updateCategory: operation('vendors.updateCategory'),
	},
	workOrders: {
		list: operation('workOrders.list'),
		create: operation('workOrders.create'),
		get: operation('workOrders.get'),
		update: operation('workOrders.update'),
	},
};
