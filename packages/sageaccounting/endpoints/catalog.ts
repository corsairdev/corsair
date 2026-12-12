// Generated with endpoints/operation-types.ts from SageAccounting's OpenAPI spec:
// one entry per operation in sageaccounting-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { sageaccountingSchemaEntry } from './openapi-schema';
import { createSageAccountingOperation as op } from './operations';

export const sageaccountingEndpointsNested = {
	addressRegions: {
		get: op('addressRegions.get'),
		list: op('addressRegions.list'),
	},
	addressTypes: {
		get: op('addressTypes.get'),
		list: op('addressTypes.list'),
	},
	addresses: {
		create: op('addresses.create'),
		delete: op('addresses.delete'),
		get: op('addresses.get'),
		list: op('addresses.list'),
		update: op('addresses.update'),
	},
	analysisTypeCategories: {
		create: op('analysisTypeCategories.create'),
		delete: op('analysisTypeCategories.delete'),
		get: op('analysisTypeCategories.get'),
		list: op('analysisTypeCategories.list'),
		update: op('analysisTypeCategories.update'),
	},
	analysisTypes: {
		get: op('analysisTypes.get'),
		list: op('analysisTypes.list'),
		update: op('analysisTypes.update'),
	},
	artefactStatuses: {
		get: op('artefactStatuses.get'),
		list: op('artefactStatuses.list'),
	},
	attachmentContextTypes: {
		get: op('attachmentContextTypes.get'),
		list: op('attachmentContextTypes.list'),
	},
	attachments: {
		create: op('attachments.create'),
		delete: op('attachments.delete'),
		download: op('attachments.download'),
		get: op('attachments.get'),
		list: op('attachments.list'),
		update: op('attachments.update'),
	},
	bankAccountTypes: {
		get: op('bankAccountTypes.get'),
		list: op('bankAccountTypes.list'),
	},
	bankAccounts: {
		create: op('bankAccounts.create'),
		delete: op('bankAccounts.delete'),
		get: op('bankAccounts.get'),
		getBankFeed: op('bankAccounts.getBankFeed'),
		list: op('bankAccounts.list'),
		update: op('bankAccounts.update'),
	},
	bankDeposits: {
		create: op('bankDeposits.create'),
		delete: op('bankDeposits.delete'),
		get: op('bankDeposits.get'),
		list: op('bankDeposits.list'),
	},
	bankOpeningBalances: {
		create: op('bankOpeningBalances.create'),
		delete: op('bankOpeningBalances.delete'),
		get: op('bankOpeningBalances.get'),
		list: op('bankOpeningBalances.list'),
		update: op('bankOpeningBalances.update'),
	},
	bankReconciliations: {
		create: op('bankReconciliations.create'),
		get: op('bankReconciliations.get'),
		list: op('bankReconciliations.list'),
		update: op('bankReconciliations.update'),
	},
	bankTransfers: {
		create: op('bankTransfers.create'),
		delete: op('bankTransfers.delete'),
		get: op('bankTransfers.get'),
		list: op('bankTransfers.list'),
		update: op('bankTransfers.update'),
	},
	businessActivityTypes: {
		get: op('businessActivityTypes.get'),
		list: op('businessActivityTypes.list'),
	},
	businessExchangeRates: {
		create: op('businessExchangeRates.create'),
		delete: op('businessExchangeRates.delete'),
		get: op('businessExchangeRates.get'),
		list: op('businessExchangeRates.list'),
		update: op('businessExchangeRates.update'),
	},
	businessSettings: {
		get: op('businessSettings.get'),
		update: op('businessSettings.update'),
	},
	businessTypes: {
		get: op('businessTypes.get'),
		list: op('businessTypes.list'),
	},
	businesses: {
		get: op('businesses.get'),
		list: op('businesses.list'),
		update: op('businesses.update'),
	},
	catalogItemTypes: {
		get: op('catalogItemTypes.get'),
		list: op('catalogItemTypes.list'),
	},
	cisSettings: {
		list: op('cisSettings.list'),
		update: op('cisSettings.update'),
	},
	coaAccounts: {
		get: op('coaAccounts.get'),
		list: op('coaAccounts.list'),
	},
	coaTemplates: {
		get: op('coaTemplates.get'),
		list: op('coaTemplates.list'),
	},
	contactAllocations: {
		create: op('contactAllocations.create'),
		delete: op('contactAllocations.delete'),
		get: op('contactAllocations.get'),
		list: op('contactAllocations.list'),
		update: op('contactAllocations.update'),
	},
	contactOpeningBalanceTypes: {
		get: op('contactOpeningBalanceTypes.get'),
		list: op('contactOpeningBalanceTypes.list'),
	},
	contactOpeningBalances: {
		create: op('contactOpeningBalances.create'),
		delete: op('contactOpeningBalances.delete'),
		get: op('contactOpeningBalances.get'),
		list: op('contactOpeningBalances.list'),
		update: op('contactOpeningBalances.update'),
	},
	contactPayments: {
		create: op('contactPayments.create'),
		delete: op('contactPayments.delete'),
		get: op('contactPayments.get'),
		list: op('contactPayments.list'),
		update: op('contactPayments.update'),
	},
	contactPersonTypes: {
		get: op('contactPersonTypes.get'),
		list: op('contactPersonTypes.list'),
	},
	contactPersons: {
		create: op('contactPersons.create'),
		delete: op('contactPersons.delete'),
		get: op('contactPersons.get'),
		list: op('contactPersons.list'),
		update: op('contactPersons.update'),
	},
	contactTypes: {
		get: op('contactTypes.get'),
		list: op('contactTypes.list'),
	},
	contacts: {
		create: op('contacts.create'),
		delete: op('contacts.delete'),
		get: op('contacts.get'),
		list: op('contacts.list'),
		update: op('contacts.update'),
	},
	countries: {
		get: op('countries.get'),
		list: op('countries.list'),
	},
	countriesOfRegistration: {
		get: op('countriesOfRegistration.get'),
		list: op('countriesOfRegistration.list'),
	},
	countryGroups: {
		get: op('countryGroups.get'),
		list: op('countryGroups.list'),
	},
	currencies: {
		get: op('currencies.get'),
		list: op('currencies.list'),
	},
	draftTaxReturns: {
		create: op('draftTaxReturns.create'),
		delete: op('draftTaxReturns.delete'),
		get: op('draftTaxReturns.get'),
		list: op('draftTaxReturns.list'),
	},
	emailSettings: {
		get: op('emailSettings.get'),
		update: op('emailSettings.update'),
	},
	euGoodsServicesTypes: {
		get: op('euGoodsServicesTypes.get'),
		list: op('euGoodsServicesTypes.list'),
	},
	euSalesDescriptions: {
		get: op('euSalesDescriptions.get'),
		list: op('euSalesDescriptions.list'),
	},
	exchangeRates: {
		get: op('exchangeRates.get'),
		list: op('exchangeRates.list'),
	},
	financialSettings: {
		get: op('financialSettings.get'),
		update: op('financialSettings.update'),
	},
	hostedArtefactPaymentSettings: {
		create: op('hostedArtefactPaymentSettings.create'),
		delete: op('hostedArtefactPaymentSettings.delete'),
		get: op('hostedArtefactPaymentSettings.get'),
		list: op('hostedArtefactPaymentSettings.list'),
	},
	incomeTaxSettings: {
		list: op('incomeTaxSettings.list'),
	},
	invoiceSettings: {
		get: op('invoiceSettings.get'),
		update: op('invoiceSettings.update'),
	},
	journalCodeTypes: {
		get: op('journalCodeTypes.get'),
		list: op('journalCodeTypes.list'),
	},
	journalCodes: {
		create: op('journalCodes.create'),
		delete: op('journalCodes.delete'),
		get: op('journalCodes.get'),
		list: op('journalCodes.list'),
		update: op('journalCodes.update'),
	},
	journals: {
		create: op('journals.create'),
		delete: op('journals.delete'),
		get: op('journals.get'),
		list: op('journals.list'),
		reissue: op('journals.reissue'),
	},
	ledgerAccountClassifications: {
		get: op('ledgerAccountClassifications.get'),
		list: op('ledgerAccountClassifications.list'),
	},
	ledgerAccountOpeningBalances: {
		create: op('ledgerAccountOpeningBalances.create'),
		delete: op('ledgerAccountOpeningBalances.delete'),
		get: op('ledgerAccountOpeningBalances.get'),
		list: op('ledgerAccountOpeningBalances.list'),
		update: op('ledgerAccountOpeningBalances.update'),
	},
	ledgerAccountTypes: {
		get: op('ledgerAccountTypes.get'),
		list: op('ledgerAccountTypes.list'),
	},
	ledgerAccounts: {
		create: op('ledgerAccounts.create'),
		get: op('ledgerAccounts.get'),
		list: op('ledgerAccounts.list'),
		update: op('ledgerAccounts.update'),
	},
	ledgerEntries: {
		get: op('ledgerEntries.get'),
		list: op('ledgerEntries.list'),
	},
	legalFormTypes: {
		get: op('legalFormTypes.get'),
		list: op('legalFormTypes.list'),
	},
	liveExchangeRates: {
		get: op('liveExchangeRates.get'),
		list: op('liveExchangeRates.list'),
	},
	openingBalanceJournals: {
		create: op('openingBalanceJournals.create'),
		delete: op('openingBalanceJournals.delete'),
		get: op('openingBalanceJournals.get'),
		list: op('openingBalanceJournals.list'),
	},
	otherPayments: {
		create: op('otherPayments.create'),
		delete: op('otherPayments.delete'),
		get: op('otherPayments.get'),
		list: op('otherPayments.list'),
		update: op('otherPayments.update'),
	},
	paymentMethods: {
		get: op('paymentMethods.get'),
		list: op('paymentMethods.list'),
	},
	productSalesPriceTypes: {
		create: op('productSalesPriceTypes.create'),
		delete: op('productSalesPriceTypes.delete'),
		get: op('productSalesPriceTypes.get'),
		list: op('productSalesPriceTypes.list'),
		update: op('productSalesPriceTypes.update'),
	},
	products: {
		create: op('products.create'),
		delete: op('products.delete'),
		get: op('products.get'),
		list: op('products.list'),
		update: op('products.update'),
	},
	purchaseCreditNotes: {
		create: op('purchaseCreditNotes.create'),
		delete: op('purchaseCreditNotes.delete'),
		get: op('purchaseCreditNotes.get'),
		list: op('purchaseCreditNotes.list'),
		release: op('purchaseCreditNotes.release'),
		update: op('purchaseCreditNotes.update'),
	},
	purchaseInvoices: {
		create: op('purchaseInvoices.create'),
		delete: op('purchaseInvoices.delete'),
		get: op('purchaseInvoices.get'),
		list: op('purchaseInvoices.list'),
		release: op('purchaseInvoices.release'),
		update: op('purchaseInvoices.update'),
	},
	purchaseQuickEntries: {
		create: op('purchaseQuickEntries.create'),
		delete: op('purchaseQuickEntries.delete'),
		get: op('purchaseQuickEntries.get'),
		list: op('purchaseQuickEntries.list'),
		update: op('purchaseQuickEntries.update'),
	},
	quickEntryTypes: {
		get: op('quickEntryTypes.get'),
		list: op('quickEntryTypes.list'),
	},
	salesCreditNotes: {
		create: op('salesCreditNotes.create'),
		delete: op('salesCreditNotes.delete'),
		get: op('salesCreditNotes.get'),
		list: op('salesCreditNotes.list'),
		release: op('salesCreditNotes.release'),
		update: op('salesCreditNotes.update'),
	},
	salesEstimates: {
		create: op('salesEstimates.create'),
		delete: op('salesEstimates.delete'),
		get: op('salesEstimates.get'),
		list: op('salesEstimates.list'),
		update: op('salesEstimates.update'),
	},
	salesInvoices: {
		create: op('salesInvoices.create'),
		delete: op('salesInvoices.delete'),
		get: op('salesInvoices.get'),
		list: op('salesInvoices.list'),
		release: op('salesInvoices.release'),
		update: op('salesInvoices.update'),
	},
	salesQuickEntries: {
		create: op('salesQuickEntries.create'),
		delete: op('salesQuickEntries.delete'),
		get: op('salesQuickEntries.get'),
		list: op('salesQuickEntries.list'),
		update: op('salesQuickEntries.update'),
	},
	salesQuotes: {
		create: op('salesQuotes.create'),
		delete: op('salesQuotes.delete'),
		get: op('salesQuotes.get'),
		list: op('salesQuotes.list'),
		update: op('salesQuotes.update'),
	},
	serviceRateTypes: {
		create: op('serviceRateTypes.create'),
		delete: op('serviceRateTypes.delete'),
		get: op('serviceRateTypes.get'),
		list: op('serviceRateTypes.list'),
		update: op('serviceRateTypes.update'),
	},
	services: {
		create: op('services.create'),
		delete: op('services.delete'),
		get: op('services.get'),
		list: op('services.list'),
		update: op('services.update'),
	},
	stockItems: {
		create: op('stockItems.create'),
		delete: op('stockItems.delete'),
		get: op('stockItems.get'),
		list: op('stockItems.list'),
		update: op('stockItems.update'),
	},
	stockMovementTypes: {
		get: op('stockMovementTypes.get'),
		list: op('stockMovementTypes.list'),
	},
	stockMovements: {
		create: op('stockMovements.create'),
		delete: op('stockMovements.delete'),
		get: op('stockMovements.get'),
		list: op('stockMovements.list'),
		update: op('stockMovements.update'),
	},
	taxDeterminations: {
		list: op('taxDeterminations.list'),
	},
	taxOffices: {
		get: op('taxOffices.get'),
		list: op('taxOffices.list'),
	},
	taxProfiles: {
		get: op('taxProfiles.get'),
		list: op('taxProfiles.list'),
		update: op('taxProfiles.update'),
	},
	taxRates: {
		create: op('taxRates.create'),
		delete: op('taxRates.delete'),
		get: op('taxRates.get'),
		list: op('taxRates.list'),
		update: op('taxRates.update'),
	},
	taxReturnFrequencies: {
		get: op('taxReturnFrequencies.get'),
		list: op('taxReturnFrequencies.list'),
	},
	taxReturns: {
		get: op('taxReturns.get'),
		list: op('taxReturns.list'),
		requestObligationPeriods: op('taxReturns.requestObligationPeriods'),
	},
	taxSchemes: {
		get: op('taxSchemes.get'),
		list: op('taxSchemes.list'),
	},
	taxTypes: {
		get: op('taxTypes.get'),
		list: op('taxTypes.list'),
	},
	transactionTypes: {
		get: op('transactionTypes.get'),
		list: op('transactionTypes.list'),
	},
	transactions: {
		get: op('transactions.get'),
		list: op('transactions.list'),
	},
	trialBalance: {
		get: op('trialBalance.get'),
	},
	unallocatedArtefacts: {
		get: op('unallocatedArtefacts.get'),
		list: op('unallocatedArtefacts.list'),
	},
	user: {
		get: op('user.get'),
		update: op('user.update'),
	},
} as const;

export const sageaccountingEndpointSchemas = {
	'addressRegions.get': sageaccountingSchemaEntry('addressRegions.get'),
	'addressRegions.list': sageaccountingSchemaEntry('addressRegions.list'),
	'addressTypes.get': sageaccountingSchemaEntry('addressTypes.get'),
	'addressTypes.list': sageaccountingSchemaEntry('addressTypes.list'),
	'addresses.create': sageaccountingSchemaEntry('addresses.create'),
	'addresses.delete': sageaccountingSchemaEntry('addresses.delete'),
	'addresses.get': sageaccountingSchemaEntry('addresses.get'),
	'addresses.list': sageaccountingSchemaEntry('addresses.list'),
	'addresses.update': sageaccountingSchemaEntry('addresses.update'),
	'analysisTypeCategories.create': sageaccountingSchemaEntry(
		'analysisTypeCategories.create',
	),
	'analysisTypeCategories.delete': sageaccountingSchemaEntry(
		'analysisTypeCategories.delete',
	),
	'analysisTypeCategories.get': sageaccountingSchemaEntry(
		'analysisTypeCategories.get',
	),
	'analysisTypeCategories.list': sageaccountingSchemaEntry(
		'analysisTypeCategories.list',
	),
	'analysisTypeCategories.update': sageaccountingSchemaEntry(
		'analysisTypeCategories.update',
	),
	'analysisTypes.get': sageaccountingSchemaEntry('analysisTypes.get'),
	'analysisTypes.list': sageaccountingSchemaEntry('analysisTypes.list'),
	'analysisTypes.update': sageaccountingSchemaEntry('analysisTypes.update'),
	'artefactStatuses.get': sageaccountingSchemaEntry('artefactStatuses.get'),
	'artefactStatuses.list': sageaccountingSchemaEntry('artefactStatuses.list'),
	'attachmentContextTypes.get': sageaccountingSchemaEntry(
		'attachmentContextTypes.get',
	),
	'attachmentContextTypes.list': sageaccountingSchemaEntry(
		'attachmentContextTypes.list',
	),
	'attachments.create': sageaccountingSchemaEntry('attachments.create'),
	'attachments.delete': sageaccountingSchemaEntry('attachments.delete'),
	'attachments.download': sageaccountingSchemaEntry('attachments.download'),
	'attachments.get': sageaccountingSchemaEntry('attachments.get'),
	'attachments.list': sageaccountingSchemaEntry('attachments.list'),
	'attachments.update': sageaccountingSchemaEntry('attachments.update'),
	'bankAccountTypes.get': sageaccountingSchemaEntry('bankAccountTypes.get'),
	'bankAccountTypes.list': sageaccountingSchemaEntry('bankAccountTypes.list'),
	'bankAccounts.create': sageaccountingSchemaEntry('bankAccounts.create'),
	'bankAccounts.delete': sageaccountingSchemaEntry('bankAccounts.delete'),
	'bankAccounts.get': sageaccountingSchemaEntry('bankAccounts.get'),
	'bankAccounts.getBankFeed': sageaccountingSchemaEntry(
		'bankAccounts.getBankFeed',
	),
	'bankAccounts.list': sageaccountingSchemaEntry('bankAccounts.list'),
	'bankAccounts.update': sageaccountingSchemaEntry('bankAccounts.update'),
	'bankDeposits.create': sageaccountingSchemaEntry('bankDeposits.create'),
	'bankDeposits.delete': sageaccountingSchemaEntry('bankDeposits.delete'),
	'bankDeposits.get': sageaccountingSchemaEntry('bankDeposits.get'),
	'bankDeposits.list': sageaccountingSchemaEntry('bankDeposits.list'),
	'bankOpeningBalances.create': sageaccountingSchemaEntry(
		'bankOpeningBalances.create',
	),
	'bankOpeningBalances.delete': sageaccountingSchemaEntry(
		'bankOpeningBalances.delete',
	),
	'bankOpeningBalances.get': sageaccountingSchemaEntry(
		'bankOpeningBalances.get',
	),
	'bankOpeningBalances.list': sageaccountingSchemaEntry(
		'bankOpeningBalances.list',
	),
	'bankOpeningBalances.update': sageaccountingSchemaEntry(
		'bankOpeningBalances.update',
	),
	'bankReconciliations.create': sageaccountingSchemaEntry(
		'bankReconciliations.create',
	),
	'bankReconciliations.get': sageaccountingSchemaEntry(
		'bankReconciliations.get',
	),
	'bankReconciliations.list': sageaccountingSchemaEntry(
		'bankReconciliations.list',
	),
	'bankReconciliations.update': sageaccountingSchemaEntry(
		'bankReconciliations.update',
	),
	'bankTransfers.create': sageaccountingSchemaEntry('bankTransfers.create'),
	'bankTransfers.delete': sageaccountingSchemaEntry('bankTransfers.delete'),
	'bankTransfers.get': sageaccountingSchemaEntry('bankTransfers.get'),
	'bankTransfers.list': sageaccountingSchemaEntry('bankTransfers.list'),
	'bankTransfers.update': sageaccountingSchemaEntry('bankTransfers.update'),
	'businessActivityTypes.get': sageaccountingSchemaEntry(
		'businessActivityTypes.get',
	),
	'businessActivityTypes.list': sageaccountingSchemaEntry(
		'businessActivityTypes.list',
	),
	'businessExchangeRates.create': sageaccountingSchemaEntry(
		'businessExchangeRates.create',
	),
	'businessExchangeRates.delete': sageaccountingSchemaEntry(
		'businessExchangeRates.delete',
	),
	'businessExchangeRates.get': sageaccountingSchemaEntry(
		'businessExchangeRates.get',
	),
	'businessExchangeRates.list': sageaccountingSchemaEntry(
		'businessExchangeRates.list',
	),
	'businessExchangeRates.update': sageaccountingSchemaEntry(
		'businessExchangeRates.update',
	),
	'businessSettings.get': sageaccountingSchemaEntry('businessSettings.get'),
	'businessSettings.update': sageaccountingSchemaEntry(
		'businessSettings.update',
	),
	'businessTypes.get': sageaccountingSchemaEntry('businessTypes.get'),
	'businessTypes.list': sageaccountingSchemaEntry('businessTypes.list'),
	'businesses.get': sageaccountingSchemaEntry('businesses.get'),
	'businesses.list': sageaccountingSchemaEntry('businesses.list'),
	'businesses.update': sageaccountingSchemaEntry('businesses.update'),
	'catalogItemTypes.get': sageaccountingSchemaEntry('catalogItemTypes.get'),
	'catalogItemTypes.list': sageaccountingSchemaEntry('catalogItemTypes.list'),
	'cisSettings.list': sageaccountingSchemaEntry('cisSettings.list'),
	'cisSettings.update': sageaccountingSchemaEntry('cisSettings.update'),
	'coaAccounts.get': sageaccountingSchemaEntry('coaAccounts.get'),
	'coaAccounts.list': sageaccountingSchemaEntry('coaAccounts.list'),
	'coaTemplates.get': sageaccountingSchemaEntry('coaTemplates.get'),
	'coaTemplates.list': sageaccountingSchemaEntry('coaTemplates.list'),
	'contactAllocations.create': sageaccountingSchemaEntry(
		'contactAllocations.create',
	),
	'contactAllocations.delete': sageaccountingSchemaEntry(
		'contactAllocations.delete',
	),
	'contactAllocations.get': sageaccountingSchemaEntry('contactAllocations.get'),
	'contactAllocations.list': sageaccountingSchemaEntry(
		'contactAllocations.list',
	),
	'contactAllocations.update': sageaccountingSchemaEntry(
		'contactAllocations.update',
	),
	'contactOpeningBalanceTypes.get': sageaccountingSchemaEntry(
		'contactOpeningBalanceTypes.get',
	),
	'contactOpeningBalanceTypes.list': sageaccountingSchemaEntry(
		'contactOpeningBalanceTypes.list',
	),
	'contactOpeningBalances.create': sageaccountingSchemaEntry(
		'contactOpeningBalances.create',
	),
	'contactOpeningBalances.delete': sageaccountingSchemaEntry(
		'contactOpeningBalances.delete',
	),
	'contactOpeningBalances.get': sageaccountingSchemaEntry(
		'contactOpeningBalances.get',
	),
	'contactOpeningBalances.list': sageaccountingSchemaEntry(
		'contactOpeningBalances.list',
	),
	'contactOpeningBalances.update': sageaccountingSchemaEntry(
		'contactOpeningBalances.update',
	),
	'contactPayments.create': sageaccountingSchemaEntry('contactPayments.create'),
	'contactPayments.delete': sageaccountingSchemaEntry('contactPayments.delete'),
	'contactPayments.get': sageaccountingSchemaEntry('contactPayments.get'),
	'contactPayments.list': sageaccountingSchemaEntry('contactPayments.list'),
	'contactPayments.update': sageaccountingSchemaEntry('contactPayments.update'),
	'contactPersonTypes.get': sageaccountingSchemaEntry('contactPersonTypes.get'),
	'contactPersonTypes.list': sageaccountingSchemaEntry(
		'contactPersonTypes.list',
	),
	'contactPersons.create': sageaccountingSchemaEntry('contactPersons.create'),
	'contactPersons.delete': sageaccountingSchemaEntry('contactPersons.delete'),
	'contactPersons.get': sageaccountingSchemaEntry('contactPersons.get'),
	'contactPersons.list': sageaccountingSchemaEntry('contactPersons.list'),
	'contactPersons.update': sageaccountingSchemaEntry('contactPersons.update'),
	'contactTypes.get': sageaccountingSchemaEntry('contactTypes.get'),
	'contactTypes.list': sageaccountingSchemaEntry('contactTypes.list'),
	'contacts.create': sageaccountingSchemaEntry('contacts.create'),
	'contacts.delete': sageaccountingSchemaEntry('contacts.delete'),
	'contacts.get': sageaccountingSchemaEntry('contacts.get'),
	'contacts.list': sageaccountingSchemaEntry('contacts.list'),
	'contacts.update': sageaccountingSchemaEntry('contacts.update'),
	'countries.get': sageaccountingSchemaEntry('countries.get'),
	'countries.list': sageaccountingSchemaEntry('countries.list'),
	'countriesOfRegistration.get': sageaccountingSchemaEntry(
		'countriesOfRegistration.get',
	),
	'countriesOfRegistration.list': sageaccountingSchemaEntry(
		'countriesOfRegistration.list',
	),
	'countryGroups.get': sageaccountingSchemaEntry('countryGroups.get'),
	'countryGroups.list': sageaccountingSchemaEntry('countryGroups.list'),
	'currencies.get': sageaccountingSchemaEntry('currencies.get'),
	'currencies.list': sageaccountingSchemaEntry('currencies.list'),
	'draftTaxReturns.create': sageaccountingSchemaEntry('draftTaxReturns.create'),
	'draftTaxReturns.delete': sageaccountingSchemaEntry('draftTaxReturns.delete'),
	'draftTaxReturns.get': sageaccountingSchemaEntry('draftTaxReturns.get'),
	'draftTaxReturns.list': sageaccountingSchemaEntry('draftTaxReturns.list'),
	'emailSettings.get': sageaccountingSchemaEntry('emailSettings.get'),
	'emailSettings.update': sageaccountingSchemaEntry('emailSettings.update'),
	'euGoodsServicesTypes.get': sageaccountingSchemaEntry(
		'euGoodsServicesTypes.get',
	),
	'euGoodsServicesTypes.list': sageaccountingSchemaEntry(
		'euGoodsServicesTypes.list',
	),
	'euSalesDescriptions.get': sageaccountingSchemaEntry(
		'euSalesDescriptions.get',
	),
	'euSalesDescriptions.list': sageaccountingSchemaEntry(
		'euSalesDescriptions.list',
	),
	'exchangeRates.get': sageaccountingSchemaEntry('exchangeRates.get'),
	'exchangeRates.list': sageaccountingSchemaEntry('exchangeRates.list'),
	'financialSettings.get': sageaccountingSchemaEntry('financialSettings.get'),
	'financialSettings.update': sageaccountingSchemaEntry(
		'financialSettings.update',
	),
	'hostedArtefactPaymentSettings.create': sageaccountingSchemaEntry(
		'hostedArtefactPaymentSettings.create',
	),
	'hostedArtefactPaymentSettings.delete': sageaccountingSchemaEntry(
		'hostedArtefactPaymentSettings.delete',
	),
	'hostedArtefactPaymentSettings.get': sageaccountingSchemaEntry(
		'hostedArtefactPaymentSettings.get',
	),
	'hostedArtefactPaymentSettings.list': sageaccountingSchemaEntry(
		'hostedArtefactPaymentSettings.list',
	),
	'incomeTaxSettings.list': sageaccountingSchemaEntry('incomeTaxSettings.list'),
	'invoiceSettings.get': sageaccountingSchemaEntry('invoiceSettings.get'),
	'invoiceSettings.update': sageaccountingSchemaEntry('invoiceSettings.update'),
	'journalCodeTypes.get': sageaccountingSchemaEntry('journalCodeTypes.get'),
	'journalCodeTypes.list': sageaccountingSchemaEntry('journalCodeTypes.list'),
	'journalCodes.create': sageaccountingSchemaEntry('journalCodes.create'),
	'journalCodes.delete': sageaccountingSchemaEntry('journalCodes.delete'),
	'journalCodes.get': sageaccountingSchemaEntry('journalCodes.get'),
	'journalCodes.list': sageaccountingSchemaEntry('journalCodes.list'),
	'journalCodes.update': sageaccountingSchemaEntry('journalCodes.update'),
	'journals.create': sageaccountingSchemaEntry('journals.create'),
	'journals.delete': sageaccountingSchemaEntry('journals.delete'),
	'journals.get': sageaccountingSchemaEntry('journals.get'),
	'journals.list': sageaccountingSchemaEntry('journals.list'),
	'journals.reissue': sageaccountingSchemaEntry('journals.reissue'),
	'ledgerAccountClassifications.get': sageaccountingSchemaEntry(
		'ledgerAccountClassifications.get',
	),
	'ledgerAccountClassifications.list': sageaccountingSchemaEntry(
		'ledgerAccountClassifications.list',
	),
	'ledgerAccountOpeningBalances.create': sageaccountingSchemaEntry(
		'ledgerAccountOpeningBalances.create',
	),
	'ledgerAccountOpeningBalances.delete': sageaccountingSchemaEntry(
		'ledgerAccountOpeningBalances.delete',
	),
	'ledgerAccountOpeningBalances.get': sageaccountingSchemaEntry(
		'ledgerAccountOpeningBalances.get',
	),
	'ledgerAccountOpeningBalances.list': sageaccountingSchemaEntry(
		'ledgerAccountOpeningBalances.list',
	),
	'ledgerAccountOpeningBalances.update': sageaccountingSchemaEntry(
		'ledgerAccountOpeningBalances.update',
	),
	'ledgerAccountTypes.get': sageaccountingSchemaEntry('ledgerAccountTypes.get'),
	'ledgerAccountTypes.list': sageaccountingSchemaEntry(
		'ledgerAccountTypes.list',
	),
	'ledgerAccounts.create': sageaccountingSchemaEntry('ledgerAccounts.create'),
	'ledgerAccounts.get': sageaccountingSchemaEntry('ledgerAccounts.get'),
	'ledgerAccounts.list': sageaccountingSchemaEntry('ledgerAccounts.list'),
	'ledgerAccounts.update': sageaccountingSchemaEntry('ledgerAccounts.update'),
	'ledgerEntries.get': sageaccountingSchemaEntry('ledgerEntries.get'),
	'ledgerEntries.list': sageaccountingSchemaEntry('ledgerEntries.list'),
	'legalFormTypes.get': sageaccountingSchemaEntry('legalFormTypes.get'),
	'legalFormTypes.list': sageaccountingSchemaEntry('legalFormTypes.list'),
	'liveExchangeRates.get': sageaccountingSchemaEntry('liveExchangeRates.get'),
	'liveExchangeRates.list': sageaccountingSchemaEntry('liveExchangeRates.list'),
	'openingBalanceJournals.create': sageaccountingSchemaEntry(
		'openingBalanceJournals.create',
	),
	'openingBalanceJournals.delete': sageaccountingSchemaEntry(
		'openingBalanceJournals.delete',
	),
	'openingBalanceJournals.get': sageaccountingSchemaEntry(
		'openingBalanceJournals.get',
	),
	'openingBalanceJournals.list': sageaccountingSchemaEntry(
		'openingBalanceJournals.list',
	),
	'otherPayments.create': sageaccountingSchemaEntry('otherPayments.create'),
	'otherPayments.delete': sageaccountingSchemaEntry('otherPayments.delete'),
	'otherPayments.get': sageaccountingSchemaEntry('otherPayments.get'),
	'otherPayments.list': sageaccountingSchemaEntry('otherPayments.list'),
	'otherPayments.update': sageaccountingSchemaEntry('otherPayments.update'),
	'paymentMethods.get': sageaccountingSchemaEntry('paymentMethods.get'),
	'paymentMethods.list': sageaccountingSchemaEntry('paymentMethods.list'),
	'productSalesPriceTypes.create': sageaccountingSchemaEntry(
		'productSalesPriceTypes.create',
	),
	'productSalesPriceTypes.delete': sageaccountingSchemaEntry(
		'productSalesPriceTypes.delete',
	),
	'productSalesPriceTypes.get': sageaccountingSchemaEntry(
		'productSalesPriceTypes.get',
	),
	'productSalesPriceTypes.list': sageaccountingSchemaEntry(
		'productSalesPriceTypes.list',
	),
	'productSalesPriceTypes.update': sageaccountingSchemaEntry(
		'productSalesPriceTypes.update',
	),
	'products.create': sageaccountingSchemaEntry('products.create'),
	'products.delete': sageaccountingSchemaEntry('products.delete'),
	'products.get': sageaccountingSchemaEntry('products.get'),
	'products.list': sageaccountingSchemaEntry('products.list'),
	'products.update': sageaccountingSchemaEntry('products.update'),
	'purchaseCreditNotes.create': sageaccountingSchemaEntry(
		'purchaseCreditNotes.create',
	),
	'purchaseCreditNotes.delete': sageaccountingSchemaEntry(
		'purchaseCreditNotes.delete',
	),
	'purchaseCreditNotes.get': sageaccountingSchemaEntry(
		'purchaseCreditNotes.get',
	),
	'purchaseCreditNotes.list': sageaccountingSchemaEntry(
		'purchaseCreditNotes.list',
	),
	'purchaseCreditNotes.release': sageaccountingSchemaEntry(
		'purchaseCreditNotes.release',
	),
	'purchaseCreditNotes.update': sageaccountingSchemaEntry(
		'purchaseCreditNotes.update',
	),
	'purchaseInvoices.create': sageaccountingSchemaEntry(
		'purchaseInvoices.create',
	),
	'purchaseInvoices.delete': sageaccountingSchemaEntry(
		'purchaseInvoices.delete',
	),
	'purchaseInvoices.get': sageaccountingSchemaEntry('purchaseInvoices.get'),
	'purchaseInvoices.list': sageaccountingSchemaEntry('purchaseInvoices.list'),
	'purchaseInvoices.release': sageaccountingSchemaEntry(
		'purchaseInvoices.release',
	),
	'purchaseInvoices.update': sageaccountingSchemaEntry(
		'purchaseInvoices.update',
	),
	'purchaseQuickEntries.create': sageaccountingSchemaEntry(
		'purchaseQuickEntries.create',
	),
	'purchaseQuickEntries.delete': sageaccountingSchemaEntry(
		'purchaseQuickEntries.delete',
	),
	'purchaseQuickEntries.get': sageaccountingSchemaEntry(
		'purchaseQuickEntries.get',
	),
	'purchaseQuickEntries.list': sageaccountingSchemaEntry(
		'purchaseQuickEntries.list',
	),
	'purchaseQuickEntries.update': sageaccountingSchemaEntry(
		'purchaseQuickEntries.update',
	),
	'quickEntryTypes.get': sageaccountingSchemaEntry('quickEntryTypes.get'),
	'quickEntryTypes.list': sageaccountingSchemaEntry('quickEntryTypes.list'),
	'salesCreditNotes.create': sageaccountingSchemaEntry(
		'salesCreditNotes.create',
	),
	'salesCreditNotes.delete': sageaccountingSchemaEntry(
		'salesCreditNotes.delete',
	),
	'salesCreditNotes.get': sageaccountingSchemaEntry('salesCreditNotes.get'),
	'salesCreditNotes.list': sageaccountingSchemaEntry('salesCreditNotes.list'),
	'salesCreditNotes.release': sageaccountingSchemaEntry(
		'salesCreditNotes.release',
	),
	'salesCreditNotes.update': sageaccountingSchemaEntry(
		'salesCreditNotes.update',
	),
	'salesEstimates.create': sageaccountingSchemaEntry('salesEstimates.create'),
	'salesEstimates.delete': sageaccountingSchemaEntry('salesEstimates.delete'),
	'salesEstimates.get': sageaccountingSchemaEntry('salesEstimates.get'),
	'salesEstimates.list': sageaccountingSchemaEntry('salesEstimates.list'),
	'salesEstimates.update': sageaccountingSchemaEntry('salesEstimates.update'),
	'salesInvoices.create': sageaccountingSchemaEntry('salesInvoices.create'),
	'salesInvoices.delete': sageaccountingSchemaEntry('salesInvoices.delete'),
	'salesInvoices.get': sageaccountingSchemaEntry('salesInvoices.get'),
	'salesInvoices.list': sageaccountingSchemaEntry('salesInvoices.list'),
	'salesInvoices.release': sageaccountingSchemaEntry('salesInvoices.release'),
	'salesInvoices.update': sageaccountingSchemaEntry('salesInvoices.update'),
	'salesQuickEntries.create': sageaccountingSchemaEntry(
		'salesQuickEntries.create',
	),
	'salesQuickEntries.delete': sageaccountingSchemaEntry(
		'salesQuickEntries.delete',
	),
	'salesQuickEntries.get': sageaccountingSchemaEntry('salesQuickEntries.get'),
	'salesQuickEntries.list': sageaccountingSchemaEntry('salesQuickEntries.list'),
	'salesQuickEntries.update': sageaccountingSchemaEntry(
		'salesQuickEntries.update',
	),
	'salesQuotes.create': sageaccountingSchemaEntry('salesQuotes.create'),
	'salesQuotes.delete': sageaccountingSchemaEntry('salesQuotes.delete'),
	'salesQuotes.get': sageaccountingSchemaEntry('salesQuotes.get'),
	'salesQuotes.list': sageaccountingSchemaEntry('salesQuotes.list'),
	'salesQuotes.update': sageaccountingSchemaEntry('salesQuotes.update'),
	'serviceRateTypes.create': sageaccountingSchemaEntry(
		'serviceRateTypes.create',
	),
	'serviceRateTypes.delete': sageaccountingSchemaEntry(
		'serviceRateTypes.delete',
	),
	'serviceRateTypes.get': sageaccountingSchemaEntry('serviceRateTypes.get'),
	'serviceRateTypes.list': sageaccountingSchemaEntry('serviceRateTypes.list'),
	'serviceRateTypes.update': sageaccountingSchemaEntry(
		'serviceRateTypes.update',
	),
	'services.create': sageaccountingSchemaEntry('services.create'),
	'services.delete': sageaccountingSchemaEntry('services.delete'),
	'services.get': sageaccountingSchemaEntry('services.get'),
	'services.list': sageaccountingSchemaEntry('services.list'),
	'services.update': sageaccountingSchemaEntry('services.update'),
	'stockItems.create': sageaccountingSchemaEntry('stockItems.create'),
	'stockItems.delete': sageaccountingSchemaEntry('stockItems.delete'),
	'stockItems.get': sageaccountingSchemaEntry('stockItems.get'),
	'stockItems.list': sageaccountingSchemaEntry('stockItems.list'),
	'stockItems.update': sageaccountingSchemaEntry('stockItems.update'),
	'stockMovementTypes.get': sageaccountingSchemaEntry('stockMovementTypes.get'),
	'stockMovementTypes.list': sageaccountingSchemaEntry(
		'stockMovementTypes.list',
	),
	'stockMovements.create': sageaccountingSchemaEntry('stockMovements.create'),
	'stockMovements.delete': sageaccountingSchemaEntry('stockMovements.delete'),
	'stockMovements.get': sageaccountingSchemaEntry('stockMovements.get'),
	'stockMovements.list': sageaccountingSchemaEntry('stockMovements.list'),
	'stockMovements.update': sageaccountingSchemaEntry('stockMovements.update'),
	'taxDeterminations.list': sageaccountingSchemaEntry('taxDeterminations.list'),
	'taxOffices.get': sageaccountingSchemaEntry('taxOffices.get'),
	'taxOffices.list': sageaccountingSchemaEntry('taxOffices.list'),
	'taxProfiles.get': sageaccountingSchemaEntry('taxProfiles.get'),
	'taxProfiles.list': sageaccountingSchemaEntry('taxProfiles.list'),
	'taxProfiles.update': sageaccountingSchemaEntry('taxProfiles.update'),
	'taxRates.create': sageaccountingSchemaEntry('taxRates.create'),
	'taxRates.delete': sageaccountingSchemaEntry('taxRates.delete'),
	'taxRates.get': sageaccountingSchemaEntry('taxRates.get'),
	'taxRates.list': sageaccountingSchemaEntry('taxRates.list'),
	'taxRates.update': sageaccountingSchemaEntry('taxRates.update'),
	'taxReturnFrequencies.get': sageaccountingSchemaEntry(
		'taxReturnFrequencies.get',
	),
	'taxReturnFrequencies.list': sageaccountingSchemaEntry(
		'taxReturnFrequencies.list',
	),
	'taxReturns.get': sageaccountingSchemaEntry('taxReturns.get'),
	'taxReturns.list': sageaccountingSchemaEntry('taxReturns.list'),
	'taxReturns.requestObligationPeriods': sageaccountingSchemaEntry(
		'taxReturns.requestObligationPeriods',
	),
	'taxSchemes.get': sageaccountingSchemaEntry('taxSchemes.get'),
	'taxSchemes.list': sageaccountingSchemaEntry('taxSchemes.list'),
	'taxTypes.get': sageaccountingSchemaEntry('taxTypes.get'),
	'taxTypes.list': sageaccountingSchemaEntry('taxTypes.list'),
	'transactionTypes.get': sageaccountingSchemaEntry('transactionTypes.get'),
	'transactionTypes.list': sageaccountingSchemaEntry('transactionTypes.list'),
	'transactions.get': sageaccountingSchemaEntry('transactions.get'),
	'transactions.list': sageaccountingSchemaEntry('transactions.list'),
	'trialBalance.get': sageaccountingSchemaEntry('trialBalance.get'),
	'unallocatedArtefacts.get': sageaccountingSchemaEntry(
		'unallocatedArtefacts.get',
	),
	'unallocatedArtefacts.list': sageaccountingSchemaEntry(
		'unallocatedArtefacts.list',
	),
	'user.get': sageaccountingSchemaEntry('user.get'),
	'user.update': sageaccountingSchemaEntry('user.update'),
} satisfies RequiredPluginEndpointSchemas<typeof sageaccountingEndpointsNested>;

export const sageaccountingEndpointMeta = {
	'addressRegions.get': {
		riskLevel: 'read',
		description:
			'Returns a Address Region in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'addressRegions.list': {
		riskLevel: 'read',
		description:
			'Returns all Address Regions in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'addressTypes.get': {
		riskLevel: 'read',
		description:
			'Returns a Address Type in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'addressTypes.list': {
		riskLevel: 'read',
		description:
			'Returns all Address Types in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'addresses.create': {
		riskLevel: 'write',
		description:
			'Creates a Address in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'addresses.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a Address in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'addresses.get': {
		riskLevel: 'read',
		description:
			'Returns a Address in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'addresses.list': {
		riskLevel: 'read',
		description:
			'Returns all Addresses in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'addresses.update': {
		riskLevel: 'write',
		description:
			'Updates a Address in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'analysisTypeCategories.create': {
		riskLevel: 'write',
		description:
			'Creates a Analysis Type Category in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE.',
	},
	'analysisTypeCategories.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a Analysis Type Category in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE.',
	},
	'analysisTypeCategories.get': {
		riskLevel: 'read',
		description:
			'Returns a Analysis Type Category in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE.',
	},
	'analysisTypeCategories.list': {
		riskLevel: 'read',
		description:
			'Returns all Analysis Type Categories in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE.',
	},
	'analysisTypeCategories.update': {
		riskLevel: 'write',
		description:
			'Updates a Analysis Type Category in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE.',
	},
	'analysisTypes.get': {
		riskLevel: 'read',
		description:
			'Returns a Analysis Type in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE.',
	},
	'analysisTypes.list': {
		riskLevel: 'read',
		description:
			'Returns all Analysis Types in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE.',
	},
	'analysisTypes.update': {
		riskLevel: 'write',
		description:
			'Updates a Analysis Type in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE.',
	},
	'artefactStatuses.get': {
		riskLevel: 'read',
		description:
			'Returns a Artefact Status in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'artefactStatuses.list': {
		riskLevel: 'read',
		description:
			'Returns all Artefact Statuses in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'attachmentContextTypes.get': {
		riskLevel: 'read',
		description:
			'Returns a Attachment Context Type in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'attachmentContextTypes.list': {
		riskLevel: 'read',
		description:
			'Returns all Attachment Context Types in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'attachments.create': {
		riskLevel: 'destructive',
		description:
			'Creates a Attachment in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'attachments.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a Attachment in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'attachments.download': {
		riskLevel: 'read',
		description:
			'Returns an Attachment File in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'attachments.get': {
		riskLevel: 'read',
		description:
			'Returns a Attachment in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'attachments.list': {
		riskLevel: 'read',
		description:
			'Returns all Attachments in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'attachments.update': {
		riskLevel: 'destructive',
		description:
			'Updates a Attachment in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'bankAccountTypes.get': {
		riskLevel: 'read',
		description:
			'Returns a Bank Account Type in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'bankAccountTypes.list': {
		riskLevel: 'read',
		description:
			'Returns all Bank Account Types in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'bankAccounts.create': {
		riskLevel: 'destructive',
		description:
			'Creates a Bank Account in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'bankAccounts.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a Bank Account in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'bankAccounts.get': {
		riskLevel: 'read',
		description:
			'Returns a Bank Account in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'bankAccounts.getBankFeed': {
		riskLevel: 'read',
		description:
			'Bank feed endpoint for Banking Cloud Bank accounts in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'bankAccounts.list': {
		riskLevel: 'read',
		description:
			'Returns all Bank Accounts in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'bankAccounts.update': {
		riskLevel: 'destructive',
		description:
			'Updates a Bank Account in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'bankDeposits.create': {
		riskLevel: 'destructive',
		description:
			'Creates a Bank Deposit in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'bankDeposits.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a Bank Deposit in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'bankDeposits.get': {
		riskLevel: 'read',
		description:
			'Returns a Bank Deposit in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'bankDeposits.list': {
		riskLevel: 'read',
		description:
			'Returns all Bank Deposits in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'bankOpeningBalances.create': {
		riskLevel: 'destructive',
		description:
			'Creates a Bank Opening Balance in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'bankOpeningBalances.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a Bank Opening Balance in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'bankOpeningBalances.get': {
		riskLevel: 'read',
		description:
			'Returns a Bank Opening Balance in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'bankOpeningBalances.list': {
		riskLevel: 'read',
		description:
			'Returns all Bank Opening Balances in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'bankOpeningBalances.update': {
		riskLevel: 'destructive',
		description:
			'Updates a Bank Opening Balance in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'bankReconciliations.create': {
		riskLevel: 'destructive',
		description:
			'Creates a Bank Reconciliation in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'bankReconciliations.get': {
		riskLevel: 'read',
		description:
			'Returns a Bank Reconciliation in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'bankReconciliations.list': {
		riskLevel: 'read',
		description:
			'Returns all Bank Reconciliations in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'bankReconciliations.update': {
		riskLevel: 'destructive',
		description:
			'Updates a Bank Reconciliation in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'bankTransfers.create': {
		riskLevel: 'destructive',
		description:
			'Creates a Bank Transfer in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'bankTransfers.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a Bank Transfer in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'bankTransfers.get': {
		riskLevel: 'read',
		description:
			'Returns a Bank Transfer in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'bankTransfers.list': {
		riskLevel: 'read',
		description:
			'Returns all Bank Transfers in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'bankTransfers.update': {
		riskLevel: 'destructive',
		description:
			'Updates a Bank Transfer in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'businessActivityTypes.get': {
		riskLevel: 'read',
		description:
			'Returns a Business Activity Type in Sage Accounting. Available for Accounting Plus: 🇫🇷; Accounting Standard: 🇫🇷; Accounting Start: 🇫🇷.',
	},
	'businessActivityTypes.list': {
		riskLevel: 'read',
		description:
			'Returns all Business Activity Types in Sage Accounting. Available for Accounting Plus: 🇫🇷; Accounting Standard: 🇫🇷; Accounting Start: 🇫🇷.',
	},
	'businessExchangeRates.create': {
		riskLevel: 'destructive',
		description:
			'Creates a Business Exchange Rate in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'businessExchangeRates.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a Business Exchange Rate in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'businessExchangeRates.get': {
		riskLevel: 'read',
		description:
			'Returns a Business Exchange Rate in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'businessExchangeRates.list': {
		riskLevel: 'read',
		description:
			'Returns all Business Exchange Rates in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'businessExchangeRates.update': {
		riskLevel: 'destructive',
		description:
			'Updates a Business Exchange Rate in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'businessSettings.get': {
		riskLevel: 'read',
		description:
			'Returns all Business Settings in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'businessSettings.update': {
		riskLevel: 'destructive',
		description:
			'Updates a Business Settings in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'businessTypes.get': {
		riskLevel: 'read',
		description:
			'Returns a Business Type in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'businessTypes.list': {
		riskLevel: 'read',
		description:
			'Returns all Business Types in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'businesses.get': {
		riskLevel: 'read',
		description:
			'Returns a business in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE.',
	},
	'businesses.list': {
		riskLevel: 'read',
		description:
			'Returns all businesses available to the user in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE.',
	},
	'businesses.update': {
		riskLevel: 'destructive',
		description:
			'Updates a Business in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE.',
	},
	'catalogItemTypes.get': {
		riskLevel: 'read',
		description:
			'Returns a Catalog Item Type in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'catalogItemTypes.list': {
		riskLevel: 'read',
		description:
			'Returns all Catalog Item Types in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'cisSettings.list': {
		riskLevel: 'read',
		description:
			'Returns all Cis Settings in Sage Accounting. Available for Accounting Plus: GB; Accounting Standard: GB; Accounting Start: GB.',
	},
	'cisSettings.update': {
		riskLevel: 'write',
		description:
			'Updates a Cis Settings in Sage Accounting. Available for Accounting Plus: GB; Accounting Standard: GB; Accounting Start: GB.',
	},
	'coaAccounts.get': {
		riskLevel: 'read',
		description:
			'Returns a Coa Account in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'coaAccounts.list': {
		riskLevel: 'read',
		description:
			'Returns all Coa Accounts in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'coaTemplates.get': {
		riskLevel: 'read',
		description:
			'Returns a Coa Template in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'coaTemplates.list': {
		riskLevel: 'read',
		description:
			'Returns all Coa Templates in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'contactAllocations.create': {
		riskLevel: 'destructive',
		description:
			'Creates a Contact Allocation in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE.',
	},
	'contactAllocations.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a Contact Allocation in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE.',
	},
	'contactAllocations.get': {
		riskLevel: 'read',
		description:
			'Returns a Contact Allocation in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'contactAllocations.list': {
		riskLevel: 'read',
		description:
			'Returns all Contact Allocations in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'contactAllocations.update': {
		riskLevel: 'destructive',
		description:
			'Updates a Contact Allocation in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE.',
	},
	'contactOpeningBalanceTypes.get': {
		riskLevel: 'read',
		description:
			'Returns a Contact Opening Balance Type in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'contactOpeningBalanceTypes.list': {
		riskLevel: 'read',
		description:
			'Returns all Contact Opening Balance Types in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'contactOpeningBalances.create': {
		riskLevel: 'destructive',
		description:
			'Creates a Contact Opening Balance in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE.',
	},
	'contactOpeningBalances.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a Contact Opening Balance in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE.',
	},
	'contactOpeningBalances.get': {
		riskLevel: 'read',
		description:
			'Returns a Contact Opening Balance in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'contactOpeningBalances.list': {
		riskLevel: 'read',
		description:
			'Returns all Contact Opening Balances in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'contactOpeningBalances.update': {
		riskLevel: 'destructive',
		description:
			'Updates a Contact Opening Balance in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE.',
	},
	'contactPayments.create': {
		riskLevel: 'destructive',
		description:
			'Creates a Contact Payment in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'contactPayments.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a Contact Payment in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'contactPayments.get': {
		riskLevel: 'read',
		description:
			'Returns a Contact Payment in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'contactPayments.list': {
		riskLevel: 'read',
		description:
			'Returns all Contact Payments in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'contactPayments.update': {
		riskLevel: 'destructive',
		description:
			'Updates a Contact Payment in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'contactPersonTypes.get': {
		riskLevel: 'read',
		description:
			'Returns a Contact Person Type in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'contactPersonTypes.list': {
		riskLevel: 'read',
		description:
			'Returns all Contact Person Types in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'contactPersons.create': {
		riskLevel: 'write',
		description:
			'Creates a Contact Person in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'contactPersons.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a Contact Person in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'contactPersons.get': {
		riskLevel: 'read',
		description:
			'Returns a Contact Person in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'contactPersons.list': {
		riskLevel: 'read',
		description:
			'Returns all Contact People in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'contactPersons.update': {
		riskLevel: 'write',
		description:
			'Updates a Contact Person in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'contactTypes.get': {
		riskLevel: 'read',
		description:
			'Returns a Contact Type in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'contactTypes.list': {
		riskLevel: 'read',
		description:
			'Returns all Contact Types in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'contacts.create': {
		riskLevel: 'write',
		description:
			'Creates a Contact in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'contacts.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a Contact in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'contacts.get': {
		riskLevel: 'read',
		description:
			'Returns a Contact in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'contacts.list': {
		riskLevel: 'read',
		description:
			'Returns all Contacts in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'contacts.update': {
		riskLevel: 'write',
		description:
			'Updates a Contact in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'countries.get': {
		riskLevel: 'read',
		description:
			'Returns a Country in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'countries.list': {
		riskLevel: 'read',
		description:
			'Returns all Countries in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'countriesOfRegistration.get': {
		riskLevel: 'read',
		description:
			'Returns a Country Of Registration in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'countriesOfRegistration.list': {
		riskLevel: 'read',
		description:
			'Returns all Country Of Registrations in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'countryGroups.get': {
		riskLevel: 'read',
		description:
			'Returns a Country Group in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'countryGroups.list': {
		riskLevel: 'read',
		description:
			'Returns all Country Groups in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'currencies.get': {
		riskLevel: 'read',
		description:
			'Returns a Currency in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'currencies.list': {
		riskLevel: 'read',
		description:
			'Returns all Currencies in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'draftTaxReturns.create': {
		riskLevel: 'destructive',
		description: 'Create a Draft Tax Return in the connected Sage business.',
	},
	'draftTaxReturns.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a Draft Tax Return in Sage Accounting. Available for Accounting Plus: GB; Accounting Standard: GB; Accounting Start: GB.',
	},
	'draftTaxReturns.get': {
		riskLevel: 'read',
		description:
			'Returns a Draft Tax Return in Sage Accounting. Available for Accounting Plus: GB; Accounting Standard: GB; Accounting Start: GB.',
	},
	'draftTaxReturns.list': {
		riskLevel: 'read',
		description:
			'Returns all Draft Tax Returns in Sage Accounting. Available for Accounting Plus: GB; Accounting Standard: GB; Accounting Start: GB.',
	},
	'emailSettings.get': {
		riskLevel: 'read',
		description:
			'Returns all Email Settings in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'emailSettings.update': {
		riskLevel: 'destructive',
		description:
			'Updates a Email Settings in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'euGoodsServicesTypes.get': {
		riskLevel: 'read',
		description:
			'Returns a EU Goods Services Type in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'euGoodsServicesTypes.list': {
		riskLevel: 'read',
		description:
			'Returns all EU Goods Services Types in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'euSalesDescriptions.get': {
		riskLevel: 'read',
		description:
			'Returns a EU Sales Description in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'euSalesDescriptions.list': {
		riskLevel: 'read',
		description:
			'Returns all EU Sales Descriptions in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'exchangeRates.get': {
		riskLevel: 'read',
		description:
			'Returns a Exchange Rate in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'exchangeRates.list': {
		riskLevel: 'read',
		description:
			'Returns all Exchange Rates in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'financialSettings.get': {
		riskLevel: 'read',
		description:
			'Returns all Financial Settings in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'financialSettings.update': {
		riskLevel: 'destructive',
		description:
			'Updates a Financial Settings in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'hostedArtefactPaymentSettings.create': {
		riskLevel: 'destructive',
		description:
			'Creates a Hosted Artefact Payment Setting in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'hostedArtefactPaymentSettings.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a Hosted Artefact Payment Setting in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'hostedArtefactPaymentSettings.get': {
		riskLevel: 'read',
		description:
			'Returns a Hosted Artefact Payment Setting in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'hostedArtefactPaymentSettings.list': {
		riskLevel: 'read',
		description:
			'Returns all Hosted Artefact Payment Settings in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'incomeTaxSettings.list': {
		riskLevel: 'read',
		description:
			'Returns Income Tax Settings in Sage Accounting. Available for Accounting Plus: GB; Accounting Standard: GB; Accounting Start: GB.',
	},
	'invoiceSettings.get': {
		riskLevel: 'read',
		description:
			'Returns all Invoice Settings in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'invoiceSettings.update': {
		riskLevel: 'destructive',
		description:
			'Updates a Invoice Settings in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'journalCodeTypes.get': {
		riskLevel: 'read',
		description:
			'Returns a Journal Code Type in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'journalCodeTypes.list': {
		riskLevel: 'read',
		description:
			'Returns all Journal Code Types in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'journalCodes.create': {
		riskLevel: 'destructive',
		description:
			'Creates a Journal Code in Sage Accounting. Available for Accounting Plus: 🇫🇷; Accounting Standard: 🇫🇷; Accounting Start: 🇫🇷.',
	},
	'journalCodes.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a Journal Code in Sage Accounting. Available for Accounting Plus: 🇫🇷; Accounting Standard: 🇫🇷; Accounting Start: 🇫🇷.',
	},
	'journalCodes.get': {
		riskLevel: 'read',
		description:
			'Returns a Journal Code in Sage Accounting. Available for Accounting Plus: 🇫🇷; Accounting Standard: 🇫🇷; Accounting Start: 🇫🇷.',
	},
	'journalCodes.list': {
		riskLevel: 'read',
		description:
			'Returns all Journal Codes in Sage Accounting. Available for Accounting Plus: 🇫🇷; Accounting Standard: 🇫🇷; Accounting Start: 🇫🇷.',
	},
	'journalCodes.update': {
		riskLevel: 'destructive',
		description:
			'Updates a Journal Code in Sage Accounting. Available for Accounting Plus: 🇫🇷; Accounting Standard: 🇫🇷; Accounting Start: 🇫🇷.',
	},
	'journals.create': {
		riskLevel: 'destructive',
		description:
			'Creates a Journal in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'journals.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a Journal in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'journals.get': {
		riskLevel: 'read',
		description:
			'Returns a Journal in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'journals.list': {
		riskLevel: 'read',
		description:
			'Returns all Journals in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'journals.reissue': {
		riskLevel: 'destructive',
		description:
			'Reissues an existing Journal by voiding the existing one and creating a new one in the connected Sage business.',
	},
	'ledgerAccountClassifications.get': {
		riskLevel: 'read',
		description:
			'Returns a Ledger Account Classification in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'ledgerAccountClassifications.list': {
		riskLevel: 'read',
		description:
			'Returns all Ledger Account Classifications in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'ledgerAccountOpeningBalances.create': {
		riskLevel: 'destructive',
		description:
			'Creates a Ledger Account Opening Balance in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'ledgerAccountOpeningBalances.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a Ledger Account Opening Balance in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'ledgerAccountOpeningBalances.get': {
		riskLevel: 'read',
		description:
			'Returns a Ledger Account Opening Balance in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'ledgerAccountOpeningBalances.list': {
		riskLevel: 'read',
		description:
			'Returns all Ledger Account Opening Balances in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'ledgerAccountOpeningBalances.update': {
		riskLevel: 'destructive',
		description:
			'Updates a Ledger Account Opening Balance in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'ledgerAccountTypes.get': {
		riskLevel: 'read',
		description:
			'Returns a Ledger Account Type in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'ledgerAccountTypes.list': {
		riskLevel: 'read',
		description:
			'Returns all Ledger Account Types in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'ledgerAccounts.create': {
		riskLevel: 'destructive',
		description:
			'Creates a Ledger Account in Sage Accounting. Available for Accounting Plus: CA, 🇫🇷, GB, IE, 🇺🇸; Accounting Standard: CA, 🇫🇷, GB, IE, 🇺🇸; Accounting Start: CA, 🇫🇷, GB, IE, 🇺🇸.',
	},
	'ledgerAccounts.get': {
		riskLevel: 'read',
		description:
			'Returns a Ledger Account in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'ledgerAccounts.list': {
		riskLevel: 'read',
		description:
			'Returns all Ledger Accounts in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'ledgerAccounts.update': {
		riskLevel: 'destructive',
		description:
			'Updates a Ledger Account in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'ledgerEntries.get': {
		riskLevel: 'read',
		description:
			'Returns a Ledger Entry in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'ledgerEntries.list': {
		riskLevel: 'read',
		description:
			'Returns all Ledger Entries in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'legalFormTypes.get': {
		riskLevel: 'read',
		description:
			'Returns a Legal Form Type in Sage Accounting. Available for Accounting Plus: 🇫🇷; Accounting Standard: 🇫🇷; Accounting Start: 🇫🇷.',
	},
	'legalFormTypes.list': {
		riskLevel: 'read',
		description:
			'Returns all Legal Form Types in Sage Accounting. Available for Accounting Plus: 🇫🇷; Accounting Standard: 🇫🇷; Accounting Start: 🇫🇷.',
	},
	'liveExchangeRates.get': {
		riskLevel: 'read',
		description:
			'Returns a Live Exchange Rate in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'liveExchangeRates.list': {
		riskLevel: 'read',
		description:
			'Returns all Live Exchange Rates in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'openingBalanceJournals.create': {
		riskLevel: 'destructive',
		description:
			'Creates a Opening Balance Journal in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'openingBalanceJournals.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a Opening Balance Journal in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'openingBalanceJournals.get': {
		riskLevel: 'read',
		description:
			'Returns a Opening Balance Journal in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'openingBalanceJournals.list': {
		riskLevel: 'read',
		description:
			'Returns all Opening Balance Journals in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'otherPayments.create': {
		riskLevel: 'destructive',
		description:
			'Creates a Other Payment in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'otherPayments.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a Other Payment in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'otherPayments.get': {
		riskLevel: 'read',
		description:
			'Returns a Other Payment in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'otherPayments.list': {
		riskLevel: 'read',
		description:
			'Returns all Other Payments in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'otherPayments.update': {
		riskLevel: 'destructive',
		description:
			'Updates a Other Payment in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'paymentMethods.get': {
		riskLevel: 'read',
		description:
			'Returns a Payment Method in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'paymentMethods.list': {
		riskLevel: 'read',
		description:
			'Returns all Payment Methods in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'productSalesPriceTypes.create': {
		riskLevel: 'write',
		description:
			'Creates a Product Sales Price Type in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE.',
	},
	'productSalesPriceTypes.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a Product Sales Price Type in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE.',
	},
	'productSalesPriceTypes.get': {
		riskLevel: 'read',
		description:
			'Returns a Product Sales Price Type in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'productSalesPriceTypes.list': {
		riskLevel: 'read',
		description:
			'Returns all Product Sales Price Types in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'productSalesPriceTypes.update': {
		riskLevel: 'write',
		description:
			'Updates a Product Sales Price Type in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE.',
	},
	'products.create': {
		riskLevel: 'write',
		description:
			'Creates a Product in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE.',
	},
	'products.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a Product in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE.',
	},
	'products.get': {
		riskLevel: 'read',
		description:
			'Returns a Product in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'products.list': {
		riskLevel: 'read',
		description:
			'Returns all Products in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'products.update': {
		riskLevel: 'write',
		description:
			'Updates a Product in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE.',
	},
	'purchaseCreditNotes.create': {
		riskLevel: 'destructive',
		description:
			'Creates a Purchase Credit Note in Sage Accounting. Available for Accounting Plus: CA, 🇫🇷, IE, GB, 🇺🇸.',
	},
	'purchaseCreditNotes.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a Purchase Credit Note in Sage Accounting. Available for Accounting Plus: CA, 🇫🇷, IE, GB, 🇺🇸.',
	},
	'purchaseCreditNotes.get': {
		riskLevel: 'read',
		description:
			'Returns a Purchase Credit Note in Sage Accounting. Available for Accounting Plus: CA, 🇫🇷, IE, GB, 🇺🇸; Accounting Standard: CA, 🇫🇷, IE, GB, 🇺🇸; Accounting Start: CA, 🇫🇷, IE, GB, 🇺🇸.',
	},
	'purchaseCreditNotes.list': {
		riskLevel: 'read',
		description:
			'Returns all Purchase Credit Notes in Sage Accounting. Available for Accounting Plus: CA, 🇫🇷, IE, GB, 🇺🇸; Accounting Standard: CA, 🇫🇷, IE, GB, 🇺🇸; Accounting Start: CA, 🇫🇷, IE, GB, 🇺🇸.',
	},
	'purchaseCreditNotes.release': {
		riskLevel: 'destructive',
		description:
			'Releases a Purchase Credit Note in Sage Accounting. Available for Accounting Plus: CA, 🇫🇷, IE, GB, 🇺🇸.',
	},
	'purchaseCreditNotes.update': {
		riskLevel: 'destructive',
		description:
			'Updates a Purchase Credit Note in Sage Accounting. Available for Accounting Plus: CA, 🇫🇷, IE, GB, 🇺🇸.',
	},
	'purchaseInvoices.create': {
		riskLevel: 'destructive',
		description:
			'Creates a Purchase Invoice in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE.',
	},
	'purchaseInvoices.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a Purchase Invoice in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE.',
	},
	'purchaseInvoices.get': {
		riskLevel: 'read',
		description:
			'Returns a Purchase Invoice in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'purchaseInvoices.list': {
		riskLevel: 'read',
		description:
			'Returns all Purchase Invoices in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'purchaseInvoices.release': {
		riskLevel: 'destructive',
		description:
			'Releases a Purchase Invoice in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE.',
	},
	'purchaseInvoices.update': {
		riskLevel: 'destructive',
		description:
			'Updates a Purchase Invoice in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE.',
	},
	'purchaseQuickEntries.create': {
		riskLevel: 'write',
		description:
			'Creates a Purchase Quick Entry in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE.',
	},
	'purchaseQuickEntries.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a Purchase Quick Entry in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE.',
	},
	'purchaseQuickEntries.get': {
		riskLevel: 'read',
		description:
			'Returns a Purchase Quick Entry in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'purchaseQuickEntries.list': {
		riskLevel: 'read',
		description:
			'Returns all Purchase Quick Entries in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'purchaseQuickEntries.update': {
		riskLevel: 'write',
		description:
			'Updates a Purchase Quick Entry in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE.',
	},
	'quickEntryTypes.get': {
		riskLevel: 'read',
		description:
			'Returns a Quick Entry Type in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'quickEntryTypes.list': {
		riskLevel: 'read',
		description:
			'Returns all Quick Entry Types in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'salesCreditNotes.create': {
		riskLevel: 'destructive',
		description:
			'Creates a Sales Credit Note in Sage Accounting. Available for Accounting Plus: CA, 🇫🇷, IE, GB, 🇺🇸; Accounting Start: CA, GB, IE.',
	},
	'salesCreditNotes.delete': {
		riskLevel: 'destructive',
		description:
			'Voids a Sales Credit Note in Sage Accounting. Available for Accounting Plus: CA, 🇫🇷, IE, GB, 🇺🇸; Accounting Start: CA, GB, IE.',
	},
	'salesCreditNotes.get': {
		riskLevel: 'destructive',
		description:
			'Returns a Sales Credit Note in Sage Accounting. Available for Accounting Plus: CA, 🇫🇷, IE, GB, 🇺🇸; Accounting Standard: CA, 🇫🇷, IE, GB, 🇺🇸; Accounting Start: CA, 🇫🇷, IE, GB, 🇺🇸.',
	},
	'salesCreditNotes.list': {
		riskLevel: 'read',
		description:
			'Returns all Sales Credit Notes in Sage Accounting. Available for Accounting Plus: CA, 🇫🇷, IE, GB, 🇺🇸; Accounting Standard: CA, 🇫🇷, IE, GB, 🇺🇸; Accounting Start: CA, 🇫🇷, IE, GB, 🇺🇸.',
	},
	'salesCreditNotes.release': {
		riskLevel: 'destructive',
		description:
			'Releases a Sales Credit Note in Sage Accounting. Available for Accounting Plus: CA, 🇫🇷, IE, GB, 🇺🇸.',
	},
	'salesCreditNotes.update': {
		riskLevel: 'destructive',
		description:
			'Updates a Sales Credit Note in Sage Accounting. Available for Accounting Plus: CA, 🇫🇷, IE, GB, 🇺🇸.',
	},
	'salesEstimates.create': {
		riskLevel: 'write',
		description:
			'Creates a Sales Estimate in Sage Accounting. Available for Accounting Plus: CA, 🇫🇷, IE, GB, 🇺🇸.',
	},
	'salesEstimates.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a Sales Estimate in Sage Accounting. Available for Accounting Plus: CA, 🇫🇷, IE, GB, 🇺🇸.',
	},
	'salesEstimates.get': {
		riskLevel: 'read',
		description:
			'Returns a Sales Estimate in Sage Accounting. Available for Accounting Plus: CA, 🇫🇷, IE, GB, 🇺🇸; Accounting Standard: CA, 🇫🇷, IE, GB, 🇺🇸; Accounting Start: CA, 🇫🇷, IE, GB, 🇺🇸.',
	},
	'salesEstimates.list': {
		riskLevel: 'read',
		description:
			'Returns all Sales Estimates in Sage Accounting. Available for Accounting Plus: CA, 🇫🇷, IE, GB, 🇺🇸; Accounting Standard: CA, 🇫🇷, IE, GB, 🇺🇸; Accounting Start: CA, 🇫🇷, IE, GB, 🇺🇸.',
	},
	'salesEstimates.update': {
		riskLevel: 'write',
		description:
			'Updates a Sales Estimate in Sage Accounting. Available for Accounting Plus: CA, 🇫🇷, IE, GB, 🇺🇸.',
	},
	'salesInvoices.create': {
		riskLevel: 'destructive',
		description:
			'Creates a Sales Invoice in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'salesInvoices.delete': {
		riskLevel: 'destructive',
		description:
			'Voids a Sales Invoice in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'salesInvoices.get': {
		riskLevel: 'destructive',
		description:
			'Returns a Sales Invoice in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'salesInvoices.list': {
		riskLevel: 'read',
		description:
			'Returns all Sales Invoices in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'salesInvoices.release': {
		riskLevel: 'destructive',
		description:
			'Releases a Sales Invoice in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'salesInvoices.update': {
		riskLevel: 'destructive',
		description:
			'Updates a Sales Invoice in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'salesQuickEntries.create': {
		riskLevel: 'write',
		description:
			'Creates a Sales Quick Entry in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE.',
	},
	'salesQuickEntries.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a Sales Quick Entry in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE.',
	},
	'salesQuickEntries.get': {
		riskLevel: 'read',
		description:
			'Returns a Sales Quick Entry in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'salesQuickEntries.list': {
		riskLevel: 'read',
		description:
			'Returns all Sales Quick Entries in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'salesQuickEntries.update': {
		riskLevel: 'write',
		description:
			'Updates a Sales Quick Entry in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE.',
	},
	'salesQuotes.create': {
		riskLevel: 'write',
		description:
			'Creates a Sales Quote in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE.',
	},
	'salesQuotes.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a Sales Quote in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE.',
	},
	'salesQuotes.get': {
		riskLevel: 'read',
		description:
			'Returns a Sales Quote in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'salesQuotes.list': {
		riskLevel: 'read',
		description:
			'Returns all Sales Quotes in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'salesQuotes.update': {
		riskLevel: 'write',
		description:
			'Updates a Sales Quote in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE.',
	},
	'serviceRateTypes.create': {
		riskLevel: 'write',
		description:
			'Creates a Service Rate Type in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE.',
	},
	'serviceRateTypes.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a Service Rate Type in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE.',
	},
	'serviceRateTypes.get': {
		riskLevel: 'read',
		description:
			'Returns a Service Rate Type in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'serviceRateTypes.list': {
		riskLevel: 'read',
		description:
			'Returns all Service Rate Types in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'serviceRateTypes.update': {
		riskLevel: 'write',
		description:
			'Updates a Service Rate Type in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE.',
	},
	'services.create': {
		riskLevel: 'write',
		description:
			'Creates a Service in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE.',
	},
	'services.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a Service in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE.',
	},
	'services.get': {
		riskLevel: 'read',
		description:
			'Returns a Service in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'services.list': {
		riskLevel: 'read',
		description:
			'Returns all Services in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'services.update': {
		riskLevel: 'write',
		description:
			'Updates a Service in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE.',
	},
	'stockItems.create': {
		riskLevel: 'write',
		description:
			'Creates a Stock Item in Sage Accounting. Available for Accounting Plus: CA, GB, IE.',
	},
	'stockItems.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a Stock Item in Sage Accounting. Available for Accounting Plus: CA, GB, IE.',
	},
	'stockItems.get': {
		riskLevel: 'read',
		description:
			'Returns a Stock Item in Sage Accounting. Available for Accounting Plus: CA, GB, IE.',
	},
	'stockItems.list': {
		riskLevel: 'read',
		description:
			'Returns all Stock Items in Sage Accounting. Available for Accounting Plus: CA, GB, IE.',
	},
	'stockItems.update': {
		riskLevel: 'write',
		description:
			'Updates a Stock Item in Sage Accounting. Available for Accounting Plus: CA, GB, IE.',
	},
	'stockMovementTypes.get': {
		riskLevel: 'read',
		description:
			'Returns a Stock Movement Type in Sage Accounting. Available for Accounting Plus: CA, GB, IE.',
	},
	'stockMovementTypes.list': {
		riskLevel: 'read',
		description:
			'Returns all Stock Movement Types in Sage Accounting. Available for Accounting Plus: CA, GB, IE.',
	},
	'stockMovements.create': {
		riskLevel: 'destructive',
		description:
			'Creates a Stock Movement in Sage Accounting. Available for Accounting Plus: CA, GB, IE.',
	},
	'stockMovements.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a Stock Movement in Sage Accounting. Available for Accounting Plus: CA, GB, IE.',
	},
	'stockMovements.get': {
		riskLevel: 'read',
		description:
			'Returns a Stock Movement in Sage Accounting. Available for Accounting Plus: CA, GB, IE.',
	},
	'stockMovements.list': {
		riskLevel: 'read',
		description:
			'Returns all Stock Movements in Sage Accounting. Available for Accounting Plus: CA, GB, IE.',
	},
	'stockMovements.update': {
		riskLevel: 'destructive',
		description:
			'Updates a Stock Movement in Sage Accounting. Available for Accounting Plus: CA, GB, IE.',
	},
	'taxDeterminations.list': {
		riskLevel: 'read',
		description:
			'Returns all Tax Determinations in Sage Accounting. Available for Accounting Plus: 🇫🇷, 🇪🇸, GB, IE; Accounting Standard: 🇫🇷, 🇪🇸, GB, IE; Accounting Start: 🇫🇷, 🇪🇸, GB, IE.',
	},
	'taxOffices.get': {
		riskLevel: 'read',
		description:
			'Returns a Tax Office in Sage Accounting. Available for Accounting Plus: 🇩🇪; Accounting Standard: 🇩🇪; Accounting Start: 🇩🇪.',
	},
	'taxOffices.list': {
		riskLevel: 'read',
		description:
			'Returns all Tax Offices in Sage Accounting. Available for Accounting Plus: 🇩🇪; Accounting Standard: 🇩🇪; Accounting Start: 🇩🇪.',
	},
	'taxProfiles.get': {
		riskLevel: 'read',
		description:
			'Returns a Tax Profile in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: CA, GB, IE; Accounting Start: CA, GB, IE.',
	},
	'taxProfiles.list': {
		riskLevel: 'read',
		description:
			'Returns all Tax Profiles in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: CA, GB, IE; Accounting Start: CA, GB, IE.',
	},
	'taxProfiles.update': {
		riskLevel: 'write',
		description:
			'Updates a Tax Profile in Sage Accounting. Available for Accounting Plus: CA; Accounting Standard: CA; Accounting Start: CA.',
	},
	'taxRates.create': {
		riskLevel: 'write',
		description: 'Creates a Tax Rate (US only) in the connected Sage business.',
	},
	'taxRates.delete': {
		riskLevel: 'destructive',
		description: 'Deletes a Tax Rate (US only) in the connected Sage business.',
	},
	'taxRates.get': {
		riskLevel: 'read',
		description:
			'Returns a Tax Rate in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'taxRates.list': {
		riskLevel: 'read',
		description:
			'Returns all Tax Rates in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'taxRates.update': {
		riskLevel: 'write',
		description: 'Updates a Tax Rate (US only) in the connected Sage business.',
	},
	'taxReturnFrequencies.get': {
		riskLevel: 'read',
		description:
			'Returns a Tax Return Frequency in Sage Accounting. Available for Accounting Plus: CA, 🇫🇷, GB, IE, 🇪🇸; Accounting Standard: CA, 🇫🇷, GB, IE, 🇪🇸; Accounting Start: CA, 🇫🇷, GB, IE, 🇪🇸.',
	},
	'taxReturnFrequencies.list': {
		riskLevel: 'read',
		description:
			'Returns all Tax Return Frequencies in Sage Accounting. Available for Accounting Plus: CA, 🇫🇷, GB, IE, 🇪🇸; Accounting Standard: CA, 🇫🇷, GB, IE, 🇪🇸; Accounting Start: CA, 🇫🇷, GB, IE, 🇪🇸.',
	},
	'taxReturns.get': {
		riskLevel: 'read',
		description:
			'Returns a Tax Return in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'taxReturns.list': {
		riskLevel: 'read',
		description:
			'Returns all Tax Returns in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'taxReturns.requestObligationPeriods': {
		riskLevel: 'destructive',
		description:
			'Returns a Tax Return of the Obligation Period in the connected Sage business.',
	},
	'taxSchemes.get': {
		riskLevel: 'read',
		description:
			'Returns a Tax Scheme in Sage Accounting. Available for Accounting Plus: 🇫🇷, GB, IE, 🇪🇸; Accounting Standard: 🇫🇷, GB, IE, 🇪🇸; Accounting Start: 🇫🇷, GB, IE, 🇪🇸.',
	},
	'taxSchemes.list': {
		riskLevel: 'read',
		description:
			'Returns all Tax Schemes in Sage Accounting. Available for Accounting Plus: 🇫🇷, GB, IE, 🇪🇸; Accounting Standard: 🇫🇷, GB, IE, 🇪🇸; Accounting Start: 🇫🇷, GB, IE, 🇪🇸.',
	},
	'taxTypes.get': {
		riskLevel: 'read',
		description:
			'Returns a Tax Type in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'taxTypes.list': {
		riskLevel: 'read',
		description:
			'Returns all Tax Types in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'transactionTypes.get': {
		riskLevel: 'read',
		description:
			'Returns a Transaction Type in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'transactionTypes.list': {
		riskLevel: 'read',
		description:
			'Returns all Transaction Types in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'transactions.get': {
		riskLevel: 'read',
		description:
			'Returns a Transaction in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'transactions.list': {
		riskLevel: 'read',
		description:
			'Returns all Transactions in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'trialBalance.get': {
		riskLevel: 'read',
		description:
			'Returns a trial balance for a date range in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'unallocatedArtefacts.get': {
		riskLevel: 'read',
		description:
			'Returns a Unallocated Artefact in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'unallocatedArtefacts.list': {
		riskLevel: 'read',
		description:
			'Returns all Unallocated Artefacts in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE; Accounting Start: CA, GB, IE.',
	},
	'user.get': {
		riskLevel: 'read',
		description:
			'Returns the user details of the access_token passed in the request header in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE.',
	},
	'user.update': {
		riskLevel: 'destructive',
		description:
			'Updates the User in Sage Accounting. Available for Accounting Plus: CA, GB, IE; Accounting Standard: GB, IE.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof sageaccountingEndpointsNested
>;
