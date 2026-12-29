// Generated from Avalara's OpenAPI spec (https://rest.avatax.com/swagger/v2/swagger.json (AvaTax REST v2, 476 of 509 operations),
// fetched 2026-12-10); avalara-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type AvalaraJsonValue =
	| null
	| boolean
	| number
	| string
	| AvalaraJsonValue[]
	| { [key: string]: AvalaraJsonValue | undefined };

export const AVALARA_OPERATION_IDS = [
	'accounts.audit',
	'accounts.deleteLicenseKey',
	'accounts.get',
	'accounts.getConfiguration',
	'accounts.getLicenseKey',
	'accounts.list',
	'accounts.listLicenseKeys',
	'accounts.listManagedReturnsAccounts',
	'accounts.setConfiguration',
	'addresses.resolve',
	'addresses.resolveMany',
	'apConfigSettings.create',
	'apConfigSettings.get',
	'apConfigSettings.list',
	'apConfigSettings.update',
	'avaFileForms.get',
	'avaFileForms.list',
	'batches.cancel',
	'batches.create',
	'batches.createAdvancedRules',
	'batches.createCustomRules',
	'batches.createItemImport',
	'batches.createTransaction',
	'batches.download',
	'batches.get',
	'batches.list',
	'batches.listAll',
	'certExpressInvites.create',
	'certExpressInvites.get',
	'certExpressInvites.list',
	'certificates.create',
	'certificates.delete',
	'certificates.deleteCustomFields',
	'certificates.deletePoNumbers',
	'certificates.downloadImage',
	'certificates.get',
	'certificates.getSetup',
	'certificates.linkAttributes',
	'certificates.linkCustomers',
	'certificates.list',
	'certificates.listAttributes',
	'certificates.listCustomFields',
	'certificates.listCustomers',
	'certificates.listExemptionMatrix',
	'certificates.listLocalExemptJurisdictions',
	'certificates.listTaxTypes',
	'certificates.requestSetup',
	'certificates.unlinkAttributes',
	'certificates.unlinkCustomers',
	'certificates.update',
	'certificates.updateCustomFields',
	'certificates.uploadImage',
	'clerk.listLocations',
	'communicationCertificates.get',
	'communicationCertificates.list',
	'companies.certifyIntegration',
	'companies.changeFilingStatus',
	'companies.create',
	'companies.createFundingRequest',
	'companies.createParameters',
	'companies.createVatNumbers',
	'companies.delete',
	'companies.deleteParameter',
	'companies.deleteVatNumber',
	'companies.get',
	'companies.getConfiguration',
	'companies.getFilingStatus',
	'companies.getFundingConfiguration',
	'companies.getParameterDetail',
	'companies.getVatNumber',
	'companies.initialize',
	'companies.list',
	'companies.listAchEntryDetails',
	'companies.listCustomersAndSuppliers',
	'companies.listFundingConfigurations',
	'companies.listFundingRequests',
	'companies.listManagedReturnsCompanies',
	'companies.listParameterDetails',
	'companies.listVatNumbers',
	'companies.setConfiguration',
	'companies.update',
	'companies.updateParameterDetail',
	'companies.updateVatNumber',
	'companies.validateVatNumber',
	'compliance.listJurisdictionNames',
	'compliance.listRateOptions',
	'compliance.listStateConfigs',
	'compliance.listStateReportingCodes',
	'compliance.listTaxTypeMappings',
	'contacts.create',
	'contacts.delete',
	'contacts.get',
	'contacts.list',
	'contacts.listAll',
	'contacts.update',
	'costCenters.bulkUpload',
	'costCenters.create',
	'costCenters.delete',
	'costCenters.get',
	'costCenters.list',
	'costCenters.listAll',
	'costCenters.update',
	'currencyRoundingRules.create',
	'currencyRoundingRules.delete',
	'currencyRoundingRules.get',
	'currencyRoundingRules.list',
	'currencyRoundingRules.update',
	'customRules.create',
	'customRules.delete',
	'customRules.export',
	'customRules.get',
	'customRules.getComponents',
	'customRules.getFields',
	'customRules.getTemplate',
	'customRules.getTokens',
	'customRules.list',
	'customRules.update',
	'customRules.validate',
	'customers.addShipToStates',
	'customers.create',
	'customers.delete',
	'customers.deleteCustomFields',
	'customers.get',
	'customers.linkAttributes',
	'customers.linkCertificates',
	'customers.linkShipToCustomers',
	'customers.list',
	'customers.listActiveCertificates',
	'customers.listAttributes',
	'customers.listCertificates',
	'customers.listCustomFields',
	'customers.listInactiveCertificates',
	'customers.listShipToStates',
	'customers.listValidCertificates',
	'customers.removeShipToStates',
	'customers.unlinkAttributes',
	'customers.unlinkCertificates',
	'customers.update',
	'customers.updateCustomFields',
	'dataSources.create',
	'dataSources.delete',
	'dataSources.get',
	'dataSources.list',
	'dataSources.listAll',
	'dataSources.update',
	'definitions.getCrossBorderCode',
	'definitions.listAllMarketplaceLocations',
	'definitions.listAllUnitOfBasis',
	'definitions.listAvaFileForms',
	'definitions.listCertificateAttributes',
	'definitions.listCertificateExemptReasons',
	'definitions.listCertificateExposureZones',
	'definitions.listCertificateProductExemptionCategories',
	'definitions.listClassificationParametersUsage',
	'definitions.listCommunicationsServiceTypes',
	'definitions.listCommunicationsTransactionTypes',
	'definitions.listCommunicationsTsPairs',
	'definitions.listCountries',
	'definitions.listCoverLetters',
	'definitions.listCrossBorderCodes',
	'definitions.listCrossBorderSections',
	'definitions.listCurrencies',
	'definitions.listCurrencyRoundingRuleDefaults',
	'definitions.listEntityUseCodes',
	'definitions.listExchangeRateProviderDefinitions',
	'definitions.listFilingFrequencies',
	'definitions.listItemHsCodeClassificationStatus',
	'definitions.listItemReverseSyncEvents',
	'definitions.listItemsRecommendationsStatus',
	'definitions.listItemsStatus',
	'definitions.listJurisdictionTaxTypesAndSubTypes',
	'definitions.listJurisdictionTypesByRateTypeTaxTypeMapping',
	'definitions.listJurisdictions',
	'definitions.listJurisdictionsByAddress',
	'definitions.listJurisdictionsByRateTypeTaxTypeMapping',
	'definitions.listJurisdictionsHierarchy',
	'definitions.listLocationQuestionsByAddress',
	'definitions.listMarketplaceLocations',
	'definitions.listNexus',
	'definitions.listNexusByAddress',
	'definitions.listNexusByCountry',
	'definitions.listNexusByCountryAndRegion',
	'definitions.listNexusByFormCode',
	'definitions.listNexusByTaxTypeGroup',
	'definitions.listNexusTaxTypeGroups',
	'definitions.listNoticeCustomerFundingOptions',
	'definitions.listNoticeCustomerTypes',
	'definitions.listNoticeFilingtypes',
	'definitions.listNoticePriorities',
	'definitions.listNoticeReasons',
	'definitions.listNoticeResponsibilities',
	'definitions.listNoticeRootCauses',
	'definitions.listNoticeStatuses',
	'definitions.listNoticeTypes',
	'definitions.listParameters',
	'definitions.listParametersByAccount',
	'definitions.listParametersByItem',
	'definitions.listParametersUsage',
	'definitions.listPermissions',
	'definitions.listPostalCodes',
	'definitions.listPreferredPrograms',
	'definitions.listProductClassificationSystems',
	'definitions.listProductClassificationSystemsByCompany',
	'definitions.listRateTypesByCountry',
	'definitions.listRateTypesByCountryTaxTypeTaxSubType',
	'definitions.listRegions',
	'definitions.listRegionsByCountry',
	'definitions.listRegionsByCountryAndTaxTypeAndTaxSubTypeAndRateType',
	'definitions.listReturnsParametersUsage',
	'definitions.listSecurityRoles',
	'definitions.listSubscriptionTypes',
	'definitions.listTags',
	'definitions.listTaxAuthorities',
	'definitions.listTaxAuthorityForms',
	'definitions.listTaxAuthorityTypes',
	'definitions.listTaxCodeTypes',
	'definitions.listTaxCodes',
	'definitions.listTaxForms',
	'definitions.listTaxSubTypes',
	'definitions.listTaxSubTypesByCountryAndTaxType',
	'definitions.listTaxSubTypesByJurisdictionAndRegion',
	'definitions.listTaxTypeGroups',
	'definitions.listTaxTypesByNexusAndCountry',
	'definitions.listUnitOfBasisByCountryAndTaxTypeAndTaxSubTypeAndRateType',
	'definitions.listUnitOfMeasurement',
	'distanceThresholds.create',
	'distanceThresholds.delete',
	'distanceThresholds.get',
	'distanceThresholds.list',
	'distanceThresholds.listAll',
	'distanceThresholds.update',
	'domainVerifications.create',
	'domainVerifications.get',
	'domainVerifications.list',
	'ecoNexusThresholds.list',
	'eventNotifications.delete',
	'eventNotifications.deleteCommunications',
	'eventNotifications.list',
	'eventNotifications.listCommunications',
	'exchangeRateProviderConfigs.create',
	'exchangeRateProviderConfigs.delete',
	'exchangeRateProviderConfigs.get',
	'exchangeRateProviderConfigs.list',
	'exchangeRateProviderConfigs.update',
	'firmClientLinkages.approve',
	'firmClientLinkages.get',
	'firmClientLinkages.list',
	'firmClientLinkages.reject',
	'firmClientLinkages.revoke',
	'formTypeMappings.resolveTask',
	'fundingRequests.get',
	'fundingRequests.getWidget',
	'glAccounts.bulkUpload',
	'glAccounts.create',
	'glAccounts.delete',
	'glAccounts.get',
	'glAccounts.list',
	'glAccounts.update',
	'globalCompliance.getTaxRegion',
	'globalCompliance.listStateConfigs',
	'globalCompliance.listTaxRates',
	'globalCompliance.listTaxRegionJurisdictions',
	'globalCompliance.listTaxRegions',
	'itemSyncRegistrations.create',
	'itemSyncRegistrations.delete',
	'itemSyncRegistrations.get',
	'itemSyncRegistrations.list',
	'itemSyncRegistrations.update',
	'items.aiSearch',
	'items.batchDeleteClassifications',
	'items.batchDeleteCustomParameters',
	'items.batchDeleteParameters',
	'items.bulkUpload',
	'items.create',
	'items.createClassifications',
	'items.createCustomParameters',
	'items.createHsDutyDetail',
	'items.createParameters',
	'items.createTags',
	'items.createTaxCodeBatch',
	'items.createTaxCodeClassificationRequest',
	'items.delete',
	'items.deleteBatchTaxCodeRecommendations',
	'items.deleteCatalogue',
	'items.deleteClassification',
	'items.deleteCustomParameter',
	'items.deleteHsCodeClassificationStatus',
	'items.deleteHsDutyDetail',
	'items.deleteImage',
	'items.deleteParameter',
	'items.deleteTag',
	'items.deleteTags',
	'items.dismissHsCodeClassificationStatus',
	'items.fetchHsDutyDetail',
	'items.get',
	'items.getBatchTaxCodeRecommendations',
	'items.getClassification',
	'items.getCustomParameter',
	'items.getHsCodeClassificationSla',
	'items.getHsDutyDetail',
	'items.getParameter',
	'items.getPremiumClassification',
	'items.getProductImage',
	'items.getSyncTaxCodeRecommendations',
	'items.getTags',
	'items.getTaxCodeRecommendations',
	'items.initiateHsCodeClassification',
	'items.list',
	'items.listAll',
	'items.listBySystemCode',
	'items.listByTag',
	'items.listClassifications',
	'items.listCustomParameters',
	'items.listImportRestrictions',
	'items.listParameters',
	'items.listPremiumClassifications',
	'items.listRecommendedParameters',
	'items.patch',
	'items.syncCatalogue',
	'items.update',
	'items.updateClassification',
	'items.updateCustomParameter',
	'items.updateHsDutyDetail',
	'items.updateImage',
	'items.updateParameter',
	'items.uploadImage',
	'items.upsertClassifications',
	'items.upsertCustomParameter',
	'items.upsertParameter',
	'items.verifyHsCode',
	'jobs.create',
	'jobs.createPhase',
	'jobs.createTask',
	'jobs.delete',
	'jobs.deletePhase',
	'jobs.deleteTask',
	'jobs.get',
	'jobs.list',
	'jobs.update',
	'jobs.updatePhase',
	'jobs.updateTask',
	'jurisdictionOverrides.create',
	'jurisdictionOverrides.delete',
	'jurisdictionOverrides.get',
	'jurisdictionOverrides.list',
	'jurisdictionOverrides.listByAccount',
	'jurisdictionOverrides.update',
	'locations.create',
	'locations.createParameters',
	'locations.delete',
	'locations.deleteParameter',
	'locations.get',
	'locations.getParameter',
	'locations.list',
	'locations.listAll',
	'locations.listParameters',
	'locations.update',
	'locations.updateParameter',
	'locations.validate',
	'multiDocument.adjust',
	'multiDocument.audit',
	'multiDocument.commit',
	'multiDocument.create',
	'multiDocument.get',
	'multiDocument.getByCode',
	'multiDocument.list',
	'multiDocument.refund',
	'multiDocument.verify',
	'multiDocument.void',
	'nexus.create',
	'nexus.createParameters',
	'nexus.declareByAddress',
	'nexus.delete',
	'nexus.deleteParameter',
	'nexus.deleteParameters',
	'nexus.get',
	'nexus.getByFormCode',
	'nexus.getParameter',
	'nexus.list',
	'nexus.listAll',
	'nexus.listByTaxTypeGroup',
	'nexus.listParameters',
	'nexus.update',
	'nexus.updateParameter',
	'notices.createResponsibilityType',
	'notices.createRootCauseType',
	'notices.deleteResponsibilityType',
	'notices.deleteRootCauseType',
	'notifications.dismiss',
	'notifications.get',
	'notifications.list',
	'registrar.listServiceTypes',
	'reports.download',
	'reports.downloadAuditLog',
	'reports.exportAuditLogs',
	'reports.exportDocumentLines',
	'reports.get',
	'reports.getAuditLog',
	'reports.list',
	'settings.create',
	'settings.delete',
	'settings.get',
	'settings.list',
	'settings.listAll',
	'settings.update',
	'subscriptions.get',
	'subscriptions.list',
	'subscriptions.listByAccount',
	'taxCodes.create',
	'taxCodes.delete',
	'taxCodes.get',
	'taxCodes.list',
	'taxCodes.listAll',
	'taxCodes.update',
	'taxContent.buildFile',
	'taxContent.buildFileForLocation',
	'taxContent.downloadRatesByZipCode',
	'taxContent.getRatesByAddress',
	'taxContent.getRatesByPostalCode',
	'taxContent.listVatRates',
	'taxRules.create',
	'taxRules.createCountryCoefficients',
	'taxRules.delete',
	'taxRules.get',
	'taxRules.list',
	'taxRules.listAll',
	'taxRules.listCountryCoefficients',
	'taxRules.update',
	'transactions.addLines',
	'transactions.adjust',
	'transactions.audit',
	'transactions.auditWithType',
	'transactions.changeCode',
	'transactions.commit',
	'transactions.create',
	'transactions.createOrAdjust',
	'transactions.createVarianceReport',
	'transactions.deleteLines',
	'transactions.get',
	'transactions.getByCode',
	'transactions.getByCodeAndType',
	'transactions.getVarianceReport',
	'transactions.list',
	'transactions.listVarianceReports',
	'transactions.refund',
	'transactions.settle',
	'transactions.uncommit',
	'transactions.unvoid',
	'transactions.verify',
	'transactions.void',
	'upcs.create',
	'upcs.delete',
	'upcs.get',
	'upcs.list',
	'upcs.listAll',
	'upcs.update',
	'userDefinedFields.delete',
	'userDefinedFields.list',
	'userDefinedFields.update',
	'users.create',
	'users.delete',
	'users.get',
	'users.getEntitlements',
	'users.list',
	'users.listAll',
	'users.update',
	'utilities.getMySubscription',
	'utilities.listMySubscriptions',
	'utilities.ping',
	'vendorCertificates.list',
	'vendors.create',
	'vendors.delete',
	'vendors.get',
	'vendors.list',
	'vendors.listCertificates',
	'vendors.update',
] as const;

export type AvalaraOperationId = (typeof AVALARA_OPERATION_IDS)[number];

/** Represents one configuration setting for this account */
export type AvalaraAccountConfigurationModelInput = {
	/** The category of the configuration setting. Avalara-defined categories include `AddressServiceConfig` and `TaxServiceConfig`. Customer-defined categories begin with `X-`. */
	category: string;
	/** The name of the configuration setting */
	name: string;
	/** The current value of the configuration setting */
	value?: string;
};

/** A currency-rounding-rule model controls how AvaTax rounds calculated tax for a given account and currency. Each rule is effective-dated: it applies to transactions whose tax date falls within the `effDate`/`endDate` window. When no account-specific rule applies for a currency on a transaction's… */
export type AvalaraAccountCurrencyRoundingRuleModelInput = {
	/** The three-character ISO 4217 currency code this rule applies to, for example `INR`, `TWD`, or `JPY`. */
	currencyCode: string;
	/** The number of decimal places the tax is rounded to: `0` for the whole currency unit, or `2` for standard decimal cents. This is the only control over the rounding method. */
	precision: number;
	/** The first tax date, inclusive, for which this rule applies. */
	effDate: string;
	/** The last tax date, inclusive, for which this rule applies. If omitted, the rule applies through `9998-12-31`; a later date is also stored as `9998-12-31`. */
	endDate?: string;
};

/** Certificate with exemption reason and exposure zone. This is exposed in the URL's `$includes`. */
export type AvalaraActiveCertificateModelInput = {
	/** The unique ID number of this certificate. */
	id?: number;
	/** The date/time when this certificate was created. */
	created?: string;
	/** The date/time when this certificate was last modified. */
	modified?: string;
	/** The expected tax number for this certificate. */
	expectedTaxNumber?: string;
	/** The actual tax number for this certificate. */
	actualTaxNumber?: string;
	exposureZone?: AvalaraExposureZoneModelInput;
	expectedTaxCode?: AvalaraExemptionReasonModelInput;
	actualTaxCode?: AvalaraExemptionReasonModelInput;
	certificate?: AvalaraCertificateModelInput;
};

/** Represents an address to resolve. */
export type AvalaraAddressLocationInfoInput = {
	/** If you wish to use the address of an existing location for this company, specify the address here. Otherwise, leave this value empty. The `locationCode` field on this object allows you to quickly use the address of an existing `locationModel` object instead of having to retype the address… */
	locationCode?: string;
	/** First line of the street address */
	line1?: string;
	/** Second line of the street address */
	line2?: string;
	/** Third line of the street address */
	line3?: string;
	/** City component of the address */
	city?: string;
	/** Name or ISO 3166 code identifying the region within the country. This field supports many different region identifiers: * Two and three character ISO 3166 region codes * Fully spelled out names of the region in ISO supported languages * Common alternative spellings for many regions For a full… */
	region?: string;
	/** Name or ISO 3166 code identifying the country. This field supports many different country identifiers: * Two character ISO 3166 codes * Three character ISO 3166 codes * Fully spelled out names of the country in ISO supported languages * Common alternative spellings for many countries For a full… */
	country?: string;
	/** Postal Code / Zip Code component of the address. */
	postalCode?: string;
	/** Geospatial latitude measurement, in Decimal Degrees floating point format. */
	latitude?: number;
	/** Geospatial longitude measurement, in Decimal Degrees floating point format. */
	longitude?: number;
};

/** Information about all the addresses involved in this transaction. For a physical in-person transaction at a retail point-of-sale location, please specify only one address using the `singleLocation` field. For a transaction that was shipped, delivered, or provided from an origin location such as… */
export type AvalaraAddressesModelInput = {
	singleLocation?: AvalaraAddressLocationInfoInput;
	shipFrom?: AvalaraAddressLocationInfoInput;
	shipTo?: AvalaraAddressLocationInfoInput;
	pointOfOrderOrigin?: AvalaraAddressLocationInfoInput;
	pointOfOrderAcceptance?: AvalaraAddressLocationInfoInput;
	goodsPlaceOrServiceRendered?: AvalaraAddressLocationInfoInput;
	import?: AvalaraAddressLocationInfoInput;
	billTo?: AvalaraAddressLocationInfoInput;
};

/** Model representing an execution of an advanced rule for a company */
export type AvalaraAdvancedRuleExecutionModelInput = {
	/** Name of rule execution */
	name: string;
	/** Date rule execution starts */
	startDate?: string;
	/** Date rule execution ends */
	endDate?: string;
	/** Is rule execution enabled */
	enabled?: boolean;
	/** Should we keep running if we hit an exception */
	continueOnError?: boolean;
	/** Unique identifier of rule to execute */
	ruleId: string;
	rule?: AvalaraAdvancedRuleModelInput;
	/** Json data used for rule execution */
	customerData?: string;
};

/** A generic global advanced rule encapsulating a script */
export type AvalaraAdvancedRuleModelInput = {
	/** Unique identifier for a rule */
	ruleId?: string;
	/** Rule name */
	name: string;
	/** Description of the rule */
	description?: string;
	/** Advance Rules limited availability */
	arEntitlementRequired?: boolean;
	/** Execution position. Both, Before or After */
	executionPosition?: string;
};

/** Replace an existing transaction recorded in AvaTax with a new one. */
export type AvalaraBatchAdjustTransactionModelInput = {
	/** Specifies the code of the company for this transaction. */
	companyCode: string;
	/** Please specify the transaction code of the transaction to void. */
	transactionCode: string;
	/** Specifies the type of document to void. */
	documentType?:
		| 'SalesOrder'
		| 'SalesInvoice'
		| 'PurchaseOrder'
		| 'PurchaseInvoice'
		| 'ReturnOrder'
		| 'ReturnInvoice'
		| 'InventoryTransferOrder'
		| 'InventoryTransferInvoice'
		| 'ReverseChargeOrder'
		| 'ReverseChargeInvoice'
		| 'CustomsInvoice'
		| 'CustomsOrder'
		| 'InventoryTransferOutboundInvoice'
		| 'InventoryTransferOutboundOrder'
		| 'Any';
	/** A reason code indicating why this adjustment was made */
	adjustmentReason:
		| 'NotAdjusted'
		| 'SourcingIssue'
		| 'ReconciledWithGeneralLedger'
		| 'ExemptCertApplied'
		| 'PriceAdjusted'
		| 'ProductReturned'
		| 'ProductExchanged'
		| 'BadDebt'
		| 'Other'
		| 'Offline'
		| 'Offset';
	/** If the AdjustmentReason is "Other", specify the reason here. This is required when the AdjustmentReason is 8 (Other). */
	adjustmentDescription?: string;
	newTransaction: AvalaraCreateTransactionModelInput;
};

/** Represents one file in a batch upload. */
export type AvalaraBatchFileModelInput = {
	/** Logical Name of file (e.g. "Input" or "Error"). */
	name?: string;
	/** Content of the batch file. */
	content: string;
	/** Content mime type (e.g. text/csv). This is used for HTTP downloading. */
	contentType?: string;
	/** File extension (e.g. CSV). */
	fileExtension?: string;
	/** Path to the file - name/S3 key */
	filePath?: string;
	/** Number of errors that occurred when processing this file. */
	errorCount?: number;
};

/** Represents a batch of uploaded documents. */
export type AvalaraBatchModelInput = {
	/** The type of this batch. */
	type:
		| 'AvaCertUpdate'
		| 'AvaCertUpdateAll'
		| 'BatchMaintenance'
		| 'CompanyLocationImport'
		| 'DocumentImport'
		| 'ExemptCertImport'
		| 'ItemImport'
		| 'SalesAuditExport'
		| 'SstpTestDeckImport'
		| 'TaxRuleImport'
		| 'TransactionImport'
		| 'UPCBulkImport'
		| 'UPCValidationImport'
		| 'CustomerSupplierImport'
		| 'VarianceImport'
		| 'CostCenterImport'
		| 'GLAccountImport'
		| 'AdvancedRulesImport'
		| 'ItemImportV2'
		| 'VatValidationImport'
		| 'TxnWithDynamicParamBag'
		| 'CustomRuleImport';
	/** The agent used to create this batch */
	batchAgent?: string;
	/** Any optional flags provided for this batch */
	options?: string;
	/** The user-friendly readable name for this batch. */
	name: string;
	/** The Account ID number of the account that owns this batch. */
	accountId?: number;
	/** The Company ID number of the company that owns this batch. */
	companyId?: number;
	/** The list of files contained in this batch. */
	files?: Array<AvalaraBatchFileModelInput>;
};

/** A request to void a previously created transaction. */
export type AvalaraBatchVoidTransactionModelInput = {
	/** Company Code - Specify the code of the company for this transaction. */
	companyCode: string;
	/** Please specify the transaction code of the transaction to void. */
	transactionCode: string;
	/** Specifies the type of document to void. */
	documentType?:
		| 'SalesOrder'
		| 'SalesInvoice'
		| 'PurchaseOrder'
		| 'PurchaseInvoice'
		| 'ReturnOrder'
		| 'ReturnInvoice'
		| 'InventoryTransferOrder'
		| 'InventoryTransferInvoice'
		| 'ReverseChargeOrder'
		| 'ReverseChargeInvoice'
		| 'CustomsInvoice'
		| 'CustomsOrder'
		| 'InventoryTransferOutboundInvoice'
		| 'InventoryTransferOutboundOrder'
		| 'Any';
	/** Please specify the reason for voiding or cancelling this transaction. To void the transaction, please specify the reason 'DocVoided'. If you do not provide a reason, the void command will fail. */
	code:
		| 'Unspecified'
		| 'PostFailed'
		| 'DocDeleted'
		| 'DocVoided'
		| 'AdjustmentCancelled';
};

/** A certificate attribute can be thought of as a feature or flag that is applied to a certificate. A single certificate can be linked to zero, one, or many certificate attributes. The full list of attributes can be obtained by calling the `ListCertificateAttributes` API. */
export type AvalaraCertificateAttributeModelInput = {
	/** A unique ID number representing this certificate attribute. */
	id?: number;
	/** A friendly readable name for this certificate attribute. */
	name?: string;
	/** A full help text description of the certificate attribute. */
	description?: string;
	/** This value is true if this is a system-defined certificate attribute. System-defined attributes cannot be modified or deleted on the CertCapture website. */
	isSystemCode?: boolean;
};

/** The reason the certificate is invalid. */
export type AvalaraCertificateInvalidReasonModelInput = {
	/** The unique ID of this invalid reason. */
	id?: number;
	/** The name of this certificate invalid reason. */
	name?: string;
	/** A description of the certificate invalid reason. */
	description?: string;
	/** This value is `true` if the invalid reason is a system code. */
	systemCode?: boolean;
};

/** A job associated with a certificate. Used as both the input shape on certificate POST/PUT (only `id` and the nested Avalara.AvaTax.AccountServices.Models.v2.CertificateJobModel.phases ids are required to link existing jobs/phases/tasks to the certificate) and the response shape on certificate… */
export type AvalaraCertificateJobModelInput = {
	/** The unique ID of this job. Required on POST/PUT to link an existing job to the certificate. */
	id?: number;
	/** The nested list of phases for this job (each phase containing its own tasks). On GET, populated by CertCapture only when `$include=jobs.phases` or `$include=jobs.tasks` is requested; null otherwise. On POST/PUT, supply the phase / task `id` values to link them to the certificate alongside the job. */
	phases?: Array<AvalaraJobPhaseModelInput>;
};

/** Represents a jurisdiction associated with a certificate. A certificate can be linked to one or more jurisdictions indicating the tax authority regions where the certificate applies. */
export type AvalaraCertificateJurisdictionModelInput = {
	/** The type of the jurisdiction (e.g., State, County, City). */
	type?: string;
	/** The name of the jurisdiction. */
	name?: string;
	/** The FIPS code or identifier for the jurisdiction. */
	code?: string;
	/** Whether sales-tax exemption applies for this jurisdiction. Default `true`. Set `false` to opt the jurisdiction out of the sales-tax validator while keeping any `taxTypeMappings` rows in scope. */
	isSalesTaxApplicable?: boolean;
	/** List of multi-tax mapping rows attached to this jurisdiction. Each row references a TPS tax-type / sub-tax-type combination sourced from `GET /v2/tax-types`. */
	taxTypeMappings?: Array<AvalaraCertificateJurisdictionTaxMappingModelInput>;
};

/** Represents one multi-tax mapping row attached to a certificate jurisdiction. Each row references a TPS tax-type / sub-tax-type combination that the certificate is exempt for. */
export type AvalaraCertificateJurisdictionTaxMappingModelInput = {
	/** TPS surrogate identifier for the tax type. */
	taxTypeId?: number;
	/** TPS label for the tax type (e.g. `"Automotive"`). */
	taxType?: string;
	/** TPS surrogate identifier for the sub-tax type. */
	subTaxTypeId?: number;
	/** TPS label for the sub-tax type. */
	subTaxType?: string;
	/** TPS `taxTypeMappingId`. Used as the diff key on PUT. */
	sourceMappingId?: number;
};

/** The certificate log for a customer. This is exposed in the URL's `$includes`. */
export type AvalaraCertificateLogModelInput = {
	/** The unique ID number of this log entry. */
	id?: number;
	/** The unique ID number of this certificate. */
	certificateId?: number;
	/** The name of this account. */
	account?: string;
	/** The log entry description. */
	entry?: string;
	/** The date/time when this certificate log was created. */
	created?: string;
};

/** A certificate is a document stored in either AvaTax Exemptions or CertCapture. The certificate document can contain information about a customer's eligibility for exemption from sales or use taxes based on criteria you specify when you store the certificate. To view or manage your certificates… */
export type AvalaraCertificateModelInput = {
	/** The unique ID number of this certificate. */
	id?: number;
	/** The unique ID number of the AvaTax company that recorded this certificate. */
	companyId?: number;
	/** The date when this certificate was signed. */
	signedDate: string;
	/** Expiration date when this certificate will no longer be valid. */
	expirationDate?: string;
	/** File name for the image of this certificate. When creating a certificate, if you do not upload a PDF or JPG image, you must specify the filename of the certificate as it is tracked in your repository. To create a certificate, you must provide one of the following fields: either a `filename`, a… */
	filename?: string;
	/** True if this certificate is marked as valid. A valid certificate can be considered for exemption purposes. When a certificate is marked invalid, it will no longer be considered when calculating exemption for a customer. */
	valid?: boolean;
	/** If this certificate provides exemption from transactional taxes, what percentage of the transaction is considered exempt? For a fully exempt certificate, this percentage should be 100. */
	exemptPercentage?: number;
	/** Indicates the tax number passed in for the certificate. */
	exemptionNumber?: string;
	validatedExemptionReason?: AvalaraExemptionReasonModelInput;
	exemptionReason: AvalaraExemptionReasonModelInput;
	/** The date/time when this record was last modified. */
	modifiedDate?: string;
	/** The tax number type for the certificate. For example, `FEIN`, `Social Security Number`, or `Employer Identification Number`. */
	taxNumberType?: string;
	/** Description of business for the certificate. For example, `Retail trade`, `Professional services`, or `Construction`. */
	businessNumberType?: string;
	/** A list of customers to which this certificate applies. You can fetch this data by specifying `$include=customers` when calling a certificate fetch API. */
	customers?: Array<AvalaraCustomerModelInput>;
	/** A list of purchase order numbers that are valid for use with this certificate. If this certificate is applicable for all purchase order numbers, this field will be empty. You can fetch this data by specifying `$include=po_numbers` when calling a certificate fetch API. */
	poNumbers?: Array<AvalaraPoNumberModelInput>;
	exposureZone: AvalaraExposureZoneModelInput;
	/** A list of jurisdictions associated with this certificate, indicating the tax authority regions where the certificate applies. A certificate can have one or more jurisdictions. You can fetch this data by specifying `$include=jurisdictions` when calling a certificate fetch API. This collection… */
	jurisdictions?: Array<AvalaraCertificateJurisdictionModelInput>;
	/** A list of certificate attributes that apply to this certificate. You can fetch this data by specifying `$include=attributes` when calling a certificate fetch API. */
	attributes?: Array<AvalaraCertificateAttributeModelInput>;
	/** A list of update histories for this certificate. You can fetch this data by specifying `$include=histories` when calling a certificate fetch API. */
	histories?: Array<AvalaraHistoryModelInput>;
	/** The jobs (and their phases / tasks) associated with this certificate. On POST / PUT: supply the `id` of each existing job — and optionally nested phase / task `id`s — to link them to this certificate. All other fields on each entry (`name`, `jobNumber`, `isExplicit`, etc.) are server-computed… */
	jobs?: Array<AvalaraCertificateJobModelInput>;
	/** A list of logs for this certificate. You can fetch this data by specifying `$include=logs` when calling a certificate fetch API. */
	logs?: Array<AvalaraCertificateLogModelInput>;
	/** For a certificate with an invalid status, this lists the reasons why the certificate is invalid. You can fetch this data by specifying `$include=invalid_reasons` when calling a certificate fetch API. */
	invalidReasons?: Array<AvalaraCertificateInvalidReasonModelInput>;
	/** A list of custom defined fields for this certificate. You can fetch this data by specifying `$include=custom_fields` when calling a certificate fetch API. */
	customFields?: Array<AvalaraCustomFieldModelInput>;
	/** The product exemption categories this certificate is limited to. When this list is not empty, the certificate is only exempt for transaction lines whose tax code belongs to one of these categories. An empty list means the certificate is not limited to any category. You can fetch this data by… */
	productExemptionCategories?: Array<AvalaraCertificateProductExemptionCategoryModelInput>;
	/** The unique ID number of current AvaTax Exemption Certificate that refers this certificate. */
	ecmsId?: number;
	/** The status of current AvaTax Exemption Certificate that refers to this certificate. */
	ecmsStatus?: string;
	/** This field is available for input only. To retrieve the image after creation, use the `DownloadCertificateImage` API. When creating a certificate, you may optionally provide a PDF image in Base64 URLEncoded format. PDFs are automatically parsed into individual page JPG images and can be… */
	pdf?: string;
	/** This field is available for input only. To retrieve the image after creation, use the `DownloadCertificateImage` API. When creating a certificate, you may optionally provide a list of JPG images, one per page, in Base64 URLEncoded format. These JPG images are automatically combined into a single… */
	pages?: Array<string>;
};

/** A product exemption category groups the tax codes an exemption certificate can be limited to. A certificate limited to one or more categories is only exempt for transaction lines whose tax code belongs to one of those categories. Categories are configured in the exemption certificate management… */
export type AvalaraCertificateProductExemptionCategoryModelInput = {
	/** The name of the product exemption category. Names are matched exactly. */
	name?: string;
};

/** Settle this transaction with your ledger by verifying its amounts. If the transaction is not yet committed, you may specify the "commit" value to commit it to the ledger and allow it to be reported. You may also optionally change the transaction's code by specifying the "newTransactionCode" value. */
export type AvalaraChangeTransactionCodeModelInput = {
	/** To change the transaction code for this transaction, specify the new transaction code here. */
	newCode: string;
};

/** Represents a classification for a given item. */
export type AvalaraClassificationModelInput = {
	/** The unique ID of the classification. */
	id?: number;
	/** The product code of an item in a given system. */
	productCode: string;
	/** The system code in which the product belongs. */
	systemCode?: string;
	/** The country where the product belongs. */
	country?: string;
	/** If there is an premium classification justification present for this classification */
	isPremium?: boolean;
};

/** Commit this transaction as permanent so that it can be reported on a tax filing. */
export type AvalaraCommitTransactionModelInput = {
	/** Set this value to be `true` to commit this transaction. Committing a transaction allows it to be reported on a tax filing. Uncommitted transactions will not be reported. */
	commit: boolean;
};

/** Represents one configuration setting for this company */
export type AvalaraCompanyConfigurationModelInput = {
	/** The category of the configuration setting. Avalara-defined categories include `AddressServiceConfig` and `TaxServiceConfig`. Customer-defined categories begin with `X-`. */
	category: string;
	/** The name of the configuration setting */
	name: string;
	/** The current value of the configuration setting */
	value?: string;
};

/** A company-distance-threshold model indicates the distance between a company and the taxing borders of various countries. Distance thresholds are necessary to correctly calculate some value-added taxes. Distance thresholds only apply to sales of goods in certain countries. A distance threshold is… */
export type AvalaraCompanyDistanceThresholdModelInput = {
	/** The origin country for this threshold. This field supports many different country identifiers: * Two character ISO 3166 codes * Three character ISO 3166 codes * Fully spelled out names of the country in ISO supported languages * Common alternative spellings for many countries For a full list of… */
	originCountry: string;
	/** The destination country for this threshold. This field supports many different country identifiers: * Two character ISO 3166 codes * Three character ISO 3166 codes * Fully spelled out names of the country in ISO supported languages * Common alternative spellings for many countries For a full… */
	destinationCountry: string;
	/** For distance threshold values that change over time, this is the earliest date for which this distance threshold is valid. If null, this distance threshold is valid for all dates earlier than the `endDate` field. */
	effDate?: string;
	/** For distance threshold values that change over time, this is the latest date for which this distance threshold is valid. If null, this distance threshold is valid for all dates later than the `effDate` field. */
	endDate?: string;
	/** True if your tax professional has determined that the value-added tax distance threshold is exceeded for this pair of countries. If you set this value to `false`, your value added taxes will be calculated using the origin country. Otherwise, value added taxes will be calculated on the… */
	thresholdExceeded?: boolean;
	/** Indicates the distance threshold type. This value can be either `Sale` or `Purchase`. */
	type: string;
};

/** A company or business entity. */
export type AvalaraCompanyModelInput = {
	/** The unique ID number of this company. */
	id: number;
	/** The unique ID number of the account this company belongs to. */
	accountId: number;
	/** If this company is fully owned by another company, this is the unique identity of the parent company. */
	parentCompanyId?: number;
	/** If this company files Streamlined Sales Tax, this is the PID of this company as defined by the Streamlined Sales Tax governing board. */
	sstPid?: string;
	/** A unique code that references this company within your account. */
	companyCode?: string;
	/** The name of this company, as shown to customers. */
	name: string;
	/** This flag is true if this company is the default company for this account. Only one company may be set as the default. */
	isDefault?: boolean;
	/** If set, this is the unique ID number of the default location for this company. */
	defaultLocationId?: number;
	/** This flag indicates whether tax activity can occur for this company. Set this flag to true to permit the company to process transactions. */
	isActive?: boolean;
	/** For United States companies, this field contains your Taxpayer Identification Number. This is a nine digit number that is usually called an EIN for an Employer Identification Number if this company is a corporation, or SSN for a Social Security Number if this company is a person. This value is… */
	taxpayerIdNumber?: string;
	/** Set this field to true if the taxPayerIdNumber is a FEIN. */
	isFein?: boolean;
	/** Set this flag to true to give this company its own unique tax profile. If this flag is true, this company will have its own Nexus, TaxRule, TaxCode, and Item definitions. If this flag is false, this company will inherit all profile values from its parent. */
	hasProfile?: boolean;
	/** Set this flag to true if this company must file its own tax returns. For users who have Returns enabled, this flag turns on monthly Worksheet generation for the company. */
	isReportingEntity?: boolean;
	/** If this company participates in Streamlined Sales Tax, this is the date when the company joined the SST program. */
	sstEffectiveDate?: string;
	/** The two character ISO-3166 country code of the default country for this company. */
	defaultCountry: string;
	/** This is the three character ISO-4217 currency code of the default currency used by this company. */
	baseCurrencyCode?: string;
	/** Indicates whether this company prefers to round amounts at the document level or line level. */
	roundingLevelId?: 'Line' | 'Document';
	/** Set this value to true to receive warnings in API calls via SOAP. */
	warningsEnabled?: boolean;
	/** Set this flag to true to indicate that this company is a test company. If you have Returns enabled, Test companies will not file tax returns and can be used for validation purposes. */
	isTest?: boolean;
	/** Used to apply tax detail dependency at a jurisdiction level. */
	taxDependencyLevelId?: 'Document' | 'State' | 'TaxRegion' | 'Address';
	/** Set this value to true to indicate that you are still working to finish configuring this company. While this value is true, no tax reporting will occur and the company will not be usable for transactions. */
	inProgress?: boolean;
	/** Business Identification No */
	businessIdentificationNo?: string;
	/** Optional: A list of contacts defined for this company. To fetch this list, add the query string `?$include=Contacts` to your URL. When calling `CreateCompany`, you may provide a list of objects in this element and they will be created alongside the company. The `UpdateCompany` API does not… */
	contacts?: Array<AvalaraContactModelInput>;
	/** Optional: A list of items defined for this company. To fetch this list, add the query string `?$include=Items` to your URL. When calling `CreateCompany`, you may provide a list of objects in this element and they will be created alongside the company. The `UpdateCompany` API does not permit… */
	items?: Array<AvalaraItemModelInput>;
	/** Optional: A list of locations defined for this company. To fetch this list, add the query string `?$include=Locations` to your URL. When calling `CreateCompany`, you may provide a list of objects in this element and they will be created alongside the company. The `UpdateCompany` API does not… */
	locations?: Array<AvalaraLocationModelInput>;
	/** Optional: A list of nexus defined for this company. To fetch this list, add the query string `?$include=Nexus` to your URL. When calling `CreateCompany`, you may provide a list of objects in this element and they will be created alongside the company. The `UpdateCompany` API does not permit… */
	nexus?: Array<AvalaraNexusModelInput>;
	/** Optional: A list of settings defined for this company. To fetch this list, add the query string `?$include=Settings` to your URL. When calling `CreateCompany`, you may provide a list of objects in this element and they will be created alongside the company. The `UpdateCompany` API does not… */
	settings?: Array<AvalaraSettingModelInput>;
	/** Optional: A list of tax codes defined for this company. To fetch this list, add the query string `?$include=TaxCodes` to your URL. When calling `CreateCompany`, you may provide a list of objects in this element and they will be created alongside the company. The `UpdateCompany` API does not… */
	taxCodes?: Array<AvalaraTaxCodeModelInput>;
	/** Optional: A list of tax rules defined for this company. To fetch this list, add the query string `?$include=TaxRules` to your URL. When calling `CreateCompany`, you may provide a list of objects in this element and they will be created alongside the company. The `UpdateCompany` API does not… */
	taxRules?: Array<AvalaraTaxRuleModelInput>;
	/** Optional: A list of UPCs defined for this company. To fetch this list, add the query string `?$include=UPCs` to your URL. When calling `CreateCompany`, you may provide a list of objects in this element and they will be created alongside the company. The `UpdateCompany` API does not permit… */
	upcs?: Array<AvalaraUPCModelInput>;
	/** The unique identifier of the mini-one-stop-shop used for Value Added Tax (VAT) processing. */
	mossId?: string;
	/** The country code of the mini-one-stop-shop used for Value Added Tax (VAT) processing. */
	mossCountry?: string;
	/** A boolean flag to identify if the company is deleted */
	isDeleted?: boolean;
	/** A boolean flag to identify if the company saves advanced rules after calculation. */
	isAdvSave?: boolean;
	/** The url of the company. */
	companyUrl?: string;
	/** The description of the company. */
	companyDescription?: string;
};

/** Represents a parameter associated with a company. */
export type AvalaraCompanyParameterDetailModelInput = {
	/** CompanyId associated with the parameter */
	companyId?: number;
	/** The parameter's name */
	name: string;
	/** The value of the parameter */
	value: string;
	/** The unit of measurement code for the parameter */
	unit?: string;
};

/** A contact person for a company. */
export type AvalaraContactModelInput = {
	/** A unique code for this contact which is unique throughout company. */
	contactCode: string;
	/** The first or given name of this contact. */
	firstName?: string;
	/** The middle name of this contact. */
	middleName?: string;
	/** The last or family name of this contact. */
	lastName?: string;
	/** Professional title of this contact. */
	title?: string;
	/** The first line of the postal mailing address of this contact. */
	line1?: string;
	/** The second line of the postal mailing address of this contact. */
	line2?: string;
	/** The third line of the postal mailing address of this contact. */
	line3?: string;
	/** The city of the postal mailing address of this contact. */
	city?: string;
	/** Name or ISO 3166 code identifying the region within the country. This field supports many different region identifiers: * Two and three character ISO 3166 region codes * Fully spelled out names of the region in ISO supported languages * Common alternative spellings for many regions For a full… */
	region?: string;
	/** The postal code or zip code of the postal mailing address of this contact. */
	postalCode?: string;
	/** Name or ISO 3166 code identifying the country. This field supports many different country identifiers: * Two character ISO 3166 codes * Three character ISO 3166 codes * Fully spelled out names of the country in ISO supported languages * Common alternative spellings for many countries For a full… */
	country?: string;
	/** The email address of this contact. */
	email?: string;
	/** The main phone number for this contact. */
	phone?: string;
	/** The mobile phone number for this contact. */
	mobile?: string;
	/** The facsimile phone number for this contact. */
	fax?: string;
};

/** Cost Center Request Model */
export type AvalaraCostCenterRequestModelInput = {
	/** The Entity Use Code */
	entityUseCode?: string;
	/** Effective from Date */
	effectiveDate?: string;
	/** End Date */
	endDate?: string;
	defaultItem?: AvalaraInt64TaxProfileObjectReferenceModelInput;
	/** The Cost center Name */
	costCenterCode: string;
};

/** Represents the Country coefficients model, using which tax rules rates can be modified dynamically for CB transaciotns while applying tax rules in order to reduce the variance for all the transactions at country level. */
export type AvalaraCountryCoefficientsRequestModelInput = {
	/** CompanyCode */
	companyCode: string;
	/** The country for which coefficient will be applied. */
	country: string;
	/** Value by which rates need to be altered while calculating taxes. */
	coefficient: number;
	/** TaxSubTypeId */
	taxSubTypeId: string;
	/** CurrencyCode */
	currencyCode: string;
	/** UnitOfBasisId */
	unitOfBasisId: number;
	/** IsApplicable Flag that is being used to mark the effectiveness of the specific entry for the particular date. */
	isApplicable: boolean;
	/** StartDate */
	startDate: string;
	endDate: string;
};

/** Defines a country as known to Avalara's certificate management system. */
export type AvalaraCountryModelInput = {
	/** The unique ID number of this country as defined in Avalara's certificate management system. */
	id?: number;
	/** The name of this country in US English. */
	name?: string;
	/** The three-character ISO 3166 code for this country. */
	initials?: string;
	/** The two-character ISO 3166 code for this country. */
	abbreviation?: string;
};

/** Represents an invitation for a customer to use CertExpress to self-report their own certificates. This invitation is delivered by your choice of method, or you can present a hyperlink to the user directly in your connector. Your customer will be redirected to https://app.certexpress.com/ where… */
export type AvalaraCreateCertExpressInvitationModelInput = {
	/** If the value of `deliveryMethod` is set to `Email`, please specify the email address of the recipient for the request. */
	recipient?: string;
	/** If this invitation is sent via email or download, please specify the cover letter to use when building this invitation. For a list of cover letters, please call `ListCoverLetters`. */
	coverLetterTitle?: string;
	/** You may optionally specify a list of exposure zones to request in this CertExpress invitation. If you list more than one exposure zone, the customer will be prompted to provide an exemption certificate for each one. If you do not provide a list of exposure zones, the customer will be prompted to… */
	exposureZones?: Array<number>;
	/** You may optionally specify a list of exemption reasons to pre-populate in this CertExpress invitation. If you list exemption reasons, the customer will have part of their form already filled in when they visit the CertExpress website. For a list of available exemption reasons, please call… */
	exemptReasons?: Array<number>;
	/** How the invitation reaches the customer: `Email` (to the recipient address) or `Fax` (to the customer's fax number on file). AvaTax's `Download` (a web link) isn't offered: the link only comes later, and the plugin leaves `requestLink` out of every answer. */
	deliveryMethod?: 'Email' | 'Fax';
};

/** A MultiDocument transaction represents a sale or purchase that occurred between more than two companies. A traditional transaction requires exactly two parties: a seller and a buyer. MultiDocument transactions can involve a marketplace of vendors, each of which contributes some portion of the… */
export type AvalaraCreateMultiDocumentModelInput = {
	/** The transaction code of the MultiDocument transaction. All individual transactions within this MultiDocument object will have this code as a prefix. If you leave the `code` field blank, a GUID will be assigned. */
	code?: string;
	/** Lines that will appear on the invoice. For a MultiDocument transaction, each line may represent a different company or reporting location code. AvaTax will separate this MultiDocument transaction object into many different transactions, one for each pair of legal entities, so that each legal… */
	lines: Array<AvalaraMultiDocumentLineItemModelInput>;
	/** Set this value to true to allow this API call to adjust the MultiDocument model if one already exists. If you omit this field, or if the value is `null`, you will receive an error if you try to create two MultiDocument objects with the same `code`. */
	allowAdjust?: boolean;
	/** Specifies the type of document to create. A document type ending with `Invoice` is a permanent transaction that will be recorded in AvaTax. A document type ending with `Order` is a temporary estimate that will not be preserved. If you omit this value, the API will assume you want to create a… */
	type?:
		| 'SalesOrder'
		| 'SalesInvoice'
		| 'PurchaseOrder'
		| 'PurchaseInvoice'
		| 'ReturnOrder'
		| 'ReturnInvoice'
		| 'InventoryTransferOrder'
		| 'InventoryTransferInvoice'
		| 'ReverseChargeOrder'
		| 'ReverseChargeInvoice'
		| 'CustomsInvoice'
		| 'CustomsOrder'
		| 'InventoryTransferOutboundInvoice'
		| 'InventoryTransferOutboundOrder'
		| 'Any';
	/** Company Code - Specify the code of the company creating this transaction here. If you leave this value null, your account's default company will be used instead. */
	companyCode?: string;
	/** Transaction Date - The date on the invoice, purchase order, etc. AvaTax accepts date values in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format and stores the date as `yyyy-MM-dd`. By default, this date will be used to calculate the tax rates for the transaction. If you want to use a… */
	date: string;
	/** Salesperson Code - The client application salesperson reference code. */
	salespersonCode?: string;
	/** Customer Code - The client application customer reference code. Note: This field is case sensitive. To have exemption certificates apply, this value should be the same as the one passed to create a customer. */
	customerCode: string;
	/** DEPRECATED - Date: 10/16/2017, Version: 17.11, Message: Please use entityUseCode instead. Customer Usage Type - The client application customer or usage type. */
	customerUsageType?: string;
	/** Entity Use Code - The client application customer or usage type. For a list of available usage types, use [ListEntityUseCodes](https://developer.avalara.com/api-reference/avatax/rest/v2/methods/Definitions/ListEntityUseCodes/) API. */
	entityUseCode?: string;
	/** Discount - The discount amount to apply to the document. This value will be applied only to lines that have the `discounted` flag set to true. If no lines have `discounted` set to true, this discount cannot be applied. */
	discount?: number;
	/** Purchase Order Number for this document. This is required for single use exemption certificates to match the order and invoice with the certificate. */
	purchaseOrderNo?: string;
	/** Exemption Number for this document. If you specify an exemption number for this document, this document will be considered exempt, and you may be asked to provide proof of this exemption certificate in the event that you are asked by an auditor to verify your exemptions. Note: This is same as… */
	exemptionNo?: string;
	addresses?: AvalaraAddressesModelInput;
	/** Special parameters for this transaction. To get a full list of available parameters, please use the [ListParameters](https://developer.avalara.com/api-reference/avatax/rest/v2/methods/Definitions/ListParameters/) endpoint. */
	parameters?: Array<AvalaraTransactionParameterModelInput>;
	/** Custom user fields/flex fields for this transaction. */
	userDefinedFields?: Array<AvalaraTransactionUserDefinedFieldModelInput>;
	/** Customer-provided Reference Code with information about this transaction. This field could be used to reference the original document for a return invoice, or for any other reference purpose. */
	referenceCode?: string;
	/** Sets the sale location code (Outlet ID) for reporting this document to the tax authority. This value is used by Avalara Managed Returns to group documents together by reporting locations for tax authorities that require location-based reporting. */
	reportingLocationCode?: string;
	/** Causes the document to be committed if true. This option is only applicable for invoice document types, not orders. */
	commit?: boolean;
	/** BatchCode for batch operations. */
	batchCode?: string;
	taxOverride?: AvalaraTaxOverrideModelInput;
	taxReconciliation?: AvalaraTaxReconciliationModelInput;
	/** The three-character ISO 4217 currency code representing the ‘invoice currency’ (the currency the transaction was invoiced in). If this is different than the currency the tax liability needs to be reported in, you’ll also need to provide the `exchangeRateCurrencyCode` and the `exchangeRate` for… */
	currencyCode?: string;
	/** Specifies whether the tax calculation is handled Local, Remote, or Automatic (default). This only applies when using an AvaLocal server. */
	serviceMode?: 'Automatic' | 'Local' | 'Remote';
	/** The currency exchange rate from the invoice currency (`currencyCode`) to the reporting currency (`exchangeRateCurrencyCode`). This only needs to be set if the invoice currency and the reporting currency are different. It defaults to 1.0. */
	exchangeRate?: number;
	/** Effective date of the exchange rate. */
	exchangeRateEffectiveDate?: string;
	/** The three-character ISO 4217 currency code representing the ‘reporting currency’ (the currency the transaction’s tax liability needs to be reported in). You can leave this blank if the invoice currency provided in the `currencyCode` field is also the reporting currency. */
	exchangeRateCurrencyCode?: string;
	/** Sets the Point of Sale Lane Code sent by the User for this document. */
	posLaneCode?: string;
	/** VAT business identification number for the customer for this transaction. This number will be used for all lines in the transaction, except for those lines where you have defined a different business identification number. If you specify a VAT business identification number for the customer in… */
	businessIdentificationNo?: string;
	/** Specifies if the transaction should have value-added and cross-border taxes calculated with the seller as the importer of record. Some taxes only apply if the seller is the importer of record for a product. In cases where companies are working together to ship products, there may be mutual… */
	isSellerImporterOfRecord?: boolean;
	/** User-supplied description for this transaction. */
	description?: string;
	/** User-supplied email address relevant for this transaction. */
	email?: string;
	/** If the user wishes to request additional debug information from this transaction, specify a level higher than `normal`. */
	debugLevel?: 'Normal' | 'Diagnostic';
	/** The name of the supplier / exporter / seller. For sales doctype enter the name of your own company for which you are reporting. For purchases doctype enter the name of the supplier you have purchased from. */
	customerSupplierName?: string;
	/** Vendor name for accounts payable transactions when no active ECM vendor exists. */
	vendorName?: string;
	/** The Id of the datasource from which this transaction originated. This value will be overridden by the system to take the datasource Id from the call header. */
	dataSourceId?: number;
	/** Delivery Terms (or Incoterms) refer to agreed-upon conditions between a buyer and a seller for the delivery of goods. They are three-letter trade terms that describe the practical arrangements for the delivery of goods from sellers to buyers and set out the obligations, costs, and risks between… */
	deliveryTerms?:
		| 'DAP'
		| 'DDP'
		| 'FOB'
		| 'FCA'
		| 'FAS'
		| 'EXW'
		| 'DPU'
		| 'CPT'
		| 'CIP'
		| 'CIF'
		| 'CFR';
};

/** Create or adjust transaction model */
export type AvalaraCreateOrAdjustTransactionModelInput = {
	/** A reason code indicating why this adjustment was made */
	adjustmentReason?:
		| 'NotAdjusted'
		| 'SourcingIssue'
		| 'ReconciledWithGeneralLedger'
		| 'ExemptCertApplied'
		| 'PriceAdjusted'
		| 'ProductReturned'
		| 'ProductExchanged'
		| 'BadDebt'
		| 'Other'
		| 'Offline'
		| 'Offset';
	/** If the AdjustmentReason is "Other", specify the reason here. This is required when the AdjustmentReason is 8 (Other). */
	adjustmentDescription?: string;
	createTransactionModel: AvalaraCreateTransactionModelInput;
};

/** Create a transaction */
export type AvalaraCreateTransactionModelInput = {
	/** The internal reference code used by the client application. This is used for operations such as Get, Adjust, Settle, and Void. If you leave the transaction code blank, a GUID will be assigned to each transaction. */
	code?: string;
	/** A list of line items that will appear on this transaction. */
	lines: Array<AvalaraLineItemModelInput>;
	/** Specifies the type of document to create. A document type ending with `Invoice` is a permanent transaction that will be recorded in AvaTax. A document type ending with `Order` is a temporary estimate that will not be preserved. If you omit this value, the API will assume you want to create a… */
	type?:
		| 'SalesOrder'
		| 'SalesInvoice'
		| 'PurchaseOrder'
		| 'PurchaseInvoice'
		| 'ReturnOrder'
		| 'ReturnInvoice'
		| 'InventoryTransferOrder'
		| 'InventoryTransferInvoice'
		| 'ReverseChargeOrder'
		| 'ReverseChargeInvoice'
		| 'CustomsInvoice'
		| 'CustomsOrder'
		| 'InventoryTransferOutboundInvoice'
		| 'InventoryTransferOutboundOrder'
		| 'Any';
	/** Company Code - Specify the code of the company creating this transaction here. If you leave this value null, your account's default company will be used instead. */
	companyCode?: string;
	/** Transaction Date - The date on the invoice, purchase order, etc. AvaTax accepts date values in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format and stores the date as `yyyy-MM-dd`. By default, this date will be used to calculate the tax rates for the transaction. If you want to use a… */
	date: string;
	/** Salesperson Code - The client application salesperson reference code. */
	salespersonCode?: string;
	/** Customer Code - The client application customer reference code. Note: This field is case sensitive. To have exemption certificates apply, this value should be the same as the one passed to create a customer. */
	customerCode: string;
	/** DEPRECATED - Date: 10/16/2017, Version: 17.11, Message: Please use entityUseCode instead. Customer Usage Type - The client application customer or usage type. */
	customerUsageType?: string;
	/** Entity Use Code - The client application customer or usage type. For a list of available usage types, use [ListEntityUseCodes](https://developer.avalara.com/api-reference/avatax/rest/v2/methods/Definitions/ListEntityUseCodes/) API. */
	entityUseCode?: string;
	/** Discount - The discount amount to apply to the document. This value will be applied only to lines that have the `discounted` flag set to true. If no lines have `discounted` set to true, this discount cannot be applied. */
	discount?: number;
	/** Purchase Order Number for this document. This is required for single use exemption certificates to match the order and invoice with the certificate. */
	purchaseOrderNo?: string;
	/** Exemption Number for this document. If you specify an exemption number for this document, this document will be considered exempt, and you may be asked to provide proof of this exemption certificate in the event that you are asked by an auditor to verify your exemptions. Note: This is same as… */
	exemptionNo?: string;
	addresses?: AvalaraAddressesModelInput;
	/** Special parameters for this transaction. To get a full list of available parameters, please use the [ListParameters](https://developer.avalara.com/api-reference/avatax/rest/v2/methods/Definitions/ListParameters/) endpoint. */
	parameters?: Array<AvalaraTransactionParameterModelInput>;
	/** Custom user fields/flex fields for this transaction. */
	userDefinedFields?: Array<AvalaraTransactionUserDefinedFieldModelInput>;
	/** Customer-provided Reference Code with information about this transaction. This field could be used to reference the original document for a return invoice, or for any other reference purpose. */
	referenceCode?: string;
	/** Sets the sale location code (Outlet ID) for reporting this document to the tax authority. This value is used by Avalara Managed Returns to group documents together by reporting locations for tax authorities that require location-based reporting. */
	reportingLocationCode?: string;
	/** Causes the document to be committed if true. This option is only applicable for invoice document types, not orders. */
	commit?: boolean;
	/** BatchCode for batch operations. */
	batchCode?: string;
	taxOverride?: AvalaraTaxOverrideModelInput;
	taxReconciliation?: AvalaraTaxReconciliationModelInput;
	/** The three-character ISO 4217 currency code representing the ‘invoice currency’ (the currency the transaction was invoiced in). If this is different than the currency the tax liability needs to be reported in, you’ll also need to provide the `exchangeRateCurrencyCode` and the `exchangeRate` for… */
	currencyCode?: string;
	/** Specifies whether the tax calculation is handled Local, Remote, or Automatic (default). This only applies when using an AvaLocal server. */
	serviceMode?: 'Automatic' | 'Local' | 'Remote';
	/** The currency exchange rate from the invoice currency (`currencyCode`) to the reporting currency (`exchangeRateCurrencyCode`). This only needs to be set if the invoice currency and the reporting currency are different. It defaults to 1.0. */
	exchangeRate?: number;
	/** Effective date of the exchange rate. */
	exchangeRateEffectiveDate?: string;
	/** The three-character ISO 4217 currency code representing the ‘reporting currency’ (the currency the transaction’s tax liability needs to be reported in). You can leave this blank if the invoice currency provided in the `currencyCode` field is also the reporting currency. */
	exchangeRateCurrencyCode?: string;
	/** Sets the Point of Sale Lane Code sent by the User for this document. */
	posLaneCode?: string;
	/** VAT business identification number for the customer for this transaction. This number will be used for all lines in the transaction, except for those lines where you have defined a different business identification number. If you specify a VAT business identification number for the customer in… */
	businessIdentificationNo?: string;
	/** Specifies if the transaction should have value-added and cross-border taxes calculated with the seller as the importer of record. Some taxes only apply if the seller is the importer of record for a product. In cases where companies are working together to ship products, there may be mutual… */
	isSellerImporterOfRecord?: boolean;
	/** User-supplied description for this transaction. */
	description?: string;
	/** User-supplied email address relevant for this transaction. */
	email?: string;
	/** If the user wishes to request additional debug information from this transaction, specify a level higher than `normal`. */
	debugLevel?: 'Normal' | 'Diagnostic';
	/** The name of the supplier / exporter / seller. For sales doctype enter the name of your own company for which you are reporting. For purchases doctype enter the name of the supplier you have purchased from. */
	customerSupplierName?: string;
	/** Vendor name for accounts payable transactions when no active ECM vendor exists. */
	vendorName?: string;
	/** The Id of the datasource from which this transaction originated. This value will be overridden by the system to take the datasource Id from the call header. */
	dataSourceId?: number;
	/** Delivery Terms (or Incoterms) refer to agreed-upon conditions between a buyer and a seller for the delivery of goods. They are three-letter trade terms that describe the practical arrangements for the delivery of goods from sellers to buyers and set out the obligations, costs, and risks between… */
	deliveryTerms?:
		| 'DAP'
		| 'DDP'
		| 'FOB'
		| 'FCA'
		| 'FAS'
		| 'EXW'
		| 'DPU'
		| 'CPT'
		| 'CIP'
		| 'CIF'
		| 'CFR';
};

/** A custom field provides extra information about a customer or certificate. Custom fields are provided to permit you to store additional information about an exemption certificate or customer. They are available to support additional use cases beyond that supported directly by Avalara's exemption… */
export type AvalaraCustomFieldModelInput = {
	/** The unique ID of this custom field. */
	id?: number;
	/** The name of the custom field. */
	name?: string;
	/** The type of custom field. */
	type?: string;
	/** The possible values the custom field can have. */
	possibleValues?: string;
	/** This value is `true` if the custom field uses a data entry. */
	usesDataEntry?: boolean;
	/** Shows whether the custom field is required in data entry. */
	requiredInDataEntry?: boolean;
	/** The value of the custom field. */
	value?: string;
};

/** Represents a component within a Custom Rule definition. Components define the logic and flow of a rule, and include condition nodes, action nodes, and rule-wide variables. */
export type AvalaraCustomRuleComponentInputModelInput = {
	/** Unique identifier for the component. This ID is used to reference the component and establish connections between components via the 'next' property. */
	id: string;
	/** The primary type of the component, determining its role in the rule execution. This is typically one of the following: Condition, Action, or Variable. */
	type: 'Unknown' | 'Condition' | 'Action' | 'Variable';
	/** The specific subtype of the component, which describes the specific behavior of the component within the main type. For example, MatchField is a subtype of Condition, and UpdateField is a subtype of Action. The subtype determines the expected format of the data property. */
	subtype:
		| 'Unknown'
		| 'Condition'
		| 'MatchExpression'
		| 'MatchField'
		| 'MatchCustomerCode'
		| 'MatchDocumentType'
		| 'MatchUserDefinedField'
		| 'MatchParameter'
		| 'MatchTaxOverride'
		| 'MatchAddress'
		| 'MatchTariffCode'
		| 'MatchTaxCode'
		| 'MatchTax'
		| 'CustomTax'
		| 'MatchJurisdiction'
		| 'MatchEntityUseCode'
		| 'MatchMessage'
		| 'MatchSellerRemits'
		| 'Action'
		| 'UpdateField'
		| 'CopyField'
		| 'UpdateAddress'
		| 'CopyAddress'
		| 'UpdateParameter'
		| 'UpdateUserDefinedField'
		| 'UpdateTaxOverride'
		| 'UpdateLocationCode'
		| 'UpdateMarketplace'
		| 'AllocateByField'
		| 'AllocateByAddress'
		| 'AllocateConsumerUse'
		| 'AggregateLines'
		| 'TaxRuleRateOverride'
		| 'TaxRuleBaseOverride'
		| 'TaxRuleProductTaxability'
		| 'TaxRuleExemptEntity'
		| 'UpdateLiabilityDecision'
		| 'AddMessage'
		| 'AddLine'
		| 'AdvancedRule'
		| 'Variable'
		| 'Expression'
		| 'Aggregation';
	/** Escaped JSON-formatted string containing the configuration data for the component. The structure of this data varies based on the component type and subtype. Use the `GetCustomRuleComponents` endpoint to retrieve the expected schema by subtype. */
	data: string;
	/** Array of component IDs that represent the next components in the rule execution flow. This property defines the outgoing edges in the rule graph, allowing for conditional branching and sequential processing of components. */
	next: Array<string>;
};

/** Represents the definition of a Custom Rule, which defines its execution flow. */
export type AvalaraCustomRuleDefinitionInputModelInput = {
	/** Define fixed components with rule-wide scope. */
	variables?: Array<AvalaraCustomRuleComponentInputModelInput>;
	/** Define components which make up the execution graph. The graph must be directed and acyclic. */
	nodes: Array<AvalaraCustomRuleComponentInputModelInput>;
};

/** Identity of the user that produced an export, captured at request time. */
export type AvalaraCustomRuleExportUserInput = {
	/** Avalara UserId of the requester. */
	userId?: number;
	/** Username (login) of the requester. May be null if not available on the authenticated principal. */
	userName?: string;
};

/** A Custom Rule customizes AvaTax's default tax calculation to match a company's specific requirements. It is composed of modular conditions and actions that can adjust an item's taxability, tax base, and tax rate, modify transaction fields and addresses, allocate or split line items, update… */
export type AvalaraCustomRuleInputModelInput = {
	/** Unique integer ID for this rule. */
	id?: number;
	definition: AvalaraCustomRuleDefinitionInputModelInput;
	/** The name of the rule. Must be unique within a company. */
	name: string;
	/** Optional description of the rule. */
	description?: string;
	/** The first date at which this rule applies. Within each execution step, each rule executes in effective date order by default. Rules effective on the same date execute alphabetically based on their name. */
	effectiveDate: string;
	/** The last date for which this rule applies. This must be on or after the effective date for the rule to be valid. */
	endDate: string;
	/** Whether the rule is ever allowed to execute. */
	enabled: boolean;
	/** Whether to continue the transaction if this rule fails. If set to `false`, a failure will cause the entire transaction to return an error. If set to `true`, a failure will only stop execution of this rule. */
	continueOnError: boolean;
	/** Whether this is a draft rule. Draft rules are not executed on transactions by default. To execute a draft rule, it must be enabled and the `TestTransaction` endpoint must be used with appropriate settings. */
	isDraft?: boolean;
};

/** A Customer's linked attribute denoting what features applied to the customer. A customer can be linked to multiple customer attributes and vice versa. */
export type AvalaraCustomerAttributeModelInput = {
	/** A unique ID number representing this attribute. */
	id?: number;
	/** A friendly readable name for this attribute. */
	name?: string;
	/** A full help text description of the attribute. */
	description?: string;
	/** This value is true if this is a system-defined attribute. System-defined attributes cannot be modified or deleted on the CertCapture website. */
	isSystemCode?: boolean;
	/** A flag denotes that future exemption certificate request won't be mailed to the customer */
	isNonDeliver?: boolean;
	/** A flag denotes that this attribute can't be removed/added to a customer record */
	isChangeable?: boolean;
};

/** Represents a customer to whom you sell products and/or services. */
export type AvalaraCustomerModelInput = {
	/** The unique ID number of the AvaTax company that recorded this customer. */
	companyId: number;
	/** The unique code identifying this customer. Must be unique within your company. This code should be used in the `customerCode` field of any call that creates or adjusts a transaction in order to ensure that all exemptions that apply to this customer are correctly considered. Note: This field is… */
	customerCode: string;
	/** A customer-configurable alternate ID number for this customer. You may set this value to match any other system that would like to reference this customer record. */
	alternateId?: string;
	/** A friendly name identifying this customer. */
	name: string;
	/** Indicates the "Attn:" component of the address for this customer, if this customer requires mailings to be shipped to the attention of a specific person or department name. */
	attnName?: string;
	/** First line of the street address of this customer. */
	line1: string;
	/** Second line of the street address of this customer. */
	line2?: string;
	/** City component of the street address of this customer. */
	city: string;
	/** Postal Code / Zip Code component of the address of this customer. */
	postalCode: string;
	/** The main phone number for this customer. */
	phoneNumber?: string;
	/** The fax phone number for this customer, if any. */
	faxNumber?: string;
	/** The main email address for this customer. */
	emailAddress?: string;
	/** The name of the main contact person for this customer. */
	contactName?: string;
	/** Name or ISO 3166 code identifying the country. This field supports many different country identifiers: * Two character ISO 3166 codes * Three character ISO 3166 codes * Fully spelled out names of the country in ISO supported languages * Common alternative spellings for many countries For a full… */
	country: string;
	/** ISO 3166 code identifying the region within the country. Two and three character ISO 3166 region codes. This is a required field if the country is US or CA. For other countries, this is an optional field. For a full list of all supported codes, please see the Definitions API `ListRegions`. */
	region?: string;
	/** True if this customer record is specifically used for bill-to purposes. */
	isBill?: boolean;
	/** True if this customer record is specifically used for ship-to purposes. */
	isShip?: boolean;
	/** For customers in the United States, this field is the federal taxpayer ID number. For businesses, this is a Federal Employer Identification Number. For individuals, this will be a Social Security Number. */
	taxpayerIdNumber?: string;
	/** A list of exemption certficates that apply to this customer. You can fetch this data by specifying `$include=certificates` when calling a customer fetch API. */
	certificates?: Array<AvalaraCertificateModelInput>;
	/** A list of custom fields defined on this customer. For more information about custom fields, see the [Avalara Help Center article about custom fields](https://help.avalara.com/0021_Avalara_CertCapture/All_About_CertCapture/Edit_or_Remove_Details_about_Customers). */
	customFields?: Array<AvalaraCustomFieldModelInput>;
	/** A list of exposure zones where you do business with this customer. To keep track of certificates that are needed for each customer, set this value to a list of all exposure zones where you sell products to this customer. You can find a list of exposure zones by calling `ListExposureZones`. This… */
	exposureZones?: Array<AvalaraExposureZoneModelInput>;
	/** A list of bill-to customer records that are connected to this ship-to customer. Customer records represent businesses or individuals who can provide exemption certificates. Some customers may have certificates that are linked to their shipping address or their billing address. To group these… */
	billTos?: Array<AvalaraCustomerModelInput>;
	/** A list of ship-to customer records that are connected to this bill-to customer. Customer records represent businesses or individuals who can provide exemption certificates. Some customers may have certificates that are linked to their shipping address or their billing address. To group these… */
	shipTos?: Array<AvalaraCustomerModelInput>;
	/** A list of attributes that apply to this customer. You can fetch this data by specifying `$include=attributes` when calling a customer fetch API. */
	attributes?: Array<AvalaraCustomerAttributeModelInput>;
	/** A list of active certificates with exemption reasons. */
	activeCertificates?: Array<AvalaraActiveCertificateModelInput>;
	/** A list of field update histories for this customer. */
	histories?: Array<AvalaraHistoryModelInput>;
	/** A list of logs for this customer. */
	logs?: Array<AvalaraCertificateLogModelInput>;
	/** A list of states where this customer ships to. */
	shipToStates?: Array<AvalaraStateModelInput>;
};

/** Represents a VAT Number record for a company. */
export type AvalaraCustomerVatNumberModelInput = {
	/** Company ID associated with this VAT number */
	companyId?: number;
	/** VAT identification number */
	vatNumber: string;
	/** User input business/company name */
	businessName?: string;
	/** ISO 2-character country code */
	country: string;
};

/** Represents a single data quality issue detected for an item during tax code recommendation. */
export type AvalaraDataQualityIssueModelInput = {
	/** The data quality issue code. For example: "DQ_MISSING_PRODUCT_ATTRIBUTES". */
	code?: string;
	/** A human-readable description of the data quality issue. May be null when no description is configured for the code. */
	description?: string;
};

/** Data source object */
export type AvalaraDataSourceModelInput = {
	/** The id of the company to which the datasource belongs to. */
	companyId: number;
	/** The extractor/connector id. */
	source: string;
	/** The unique ID number of this connection. */
	instance?: string;
	/** The connection using the connection_id is enabled. The customer is responsible to enable or disable. */
	isEnabled?: boolean;
	/** If all the information has been transferred from the extractor to the database. */
	isSynced?: boolean;
	/** True if this data source is authorized. */
	isAuthorized?: boolean;
	/** The date when the information was last synched. */
	lastSyncedDate?: string;
	/** Specifies whether transactions created by this data source needs to re-calculate tax or not */
	recalculate?: boolean;
	/** Specifies the name of the extractor */
	name?: string;
	/** Specifies any implementation-specific information along with the DataSource.This field has no internal meaning in AvaTax and is purely for the convenience of the DataSource API user */
	externalState?: string;
};

/** Use this object to provide an address and date range where your company does business. This address will be used to determine what jurisdictions you should declare nexus and calculate tax. */
export type AvalaraDeclareNexusByAddressModelInput = {
	/** The earliest date on which your company does business at this address. If you omit a value in this field, nexus will be declared at the earliest possible date for this jurisdiction. */
	effectiveDate?: string;
	/** The date on which your company stopped doing business at this address, or empty if your company has no plans to stop doing business at this address. */
	endDate?: string;
	/** The type group of nexus that this company is declaring Use [ListTaxTypeGroups](https://developer.avalara.com/api-reference/avatax/rest/v2/methods/Definitions/ListTaxTypeGroups/) API for a list of nexus tax type groups. This field is defined by Avalara. All Avalara-defined fields must match an… */
	taxTypeGroup?: string;
	/** The type of nexus that this company is declaring.Replaces NexusTypeId. Use [ListNexusTaxTypeGroups](https://developer.avalara.com/api-reference/avatax/rest/v2/methods/Definitions/ListNexusTaxTypeGroups/) API for a list of nexus tax type groups. This field is defined by Avalara. All… */
	nexusTaxTypeGroup?: string;
	/** First line of the street address */
	line1?: string;
	/** Specify the text case for the validated address result. If not specified, will return uppercase. */
	textCase?: 'Default' | 'Upper' | 'Mixed';
	/** Second line of the street address */
	line2?: string;
	/** Third line of the street address */
	line3?: string;
	/** City component of the address */
	city?: string;
	/** Name or ISO 3166 code identifying the region within the country. This field supports many different region identifiers: * Two and three character ISO 3166 region codes * Fully spelled out names of the region in ISO supported languages * Common alternative spellings for many regions For a full… */
	region?: string;
	/** Name or ISO 3166 code identifying the country. This field supports many different country identifiers: * Two character ISO 3166 codes * Three character ISO 3166 codes * Fully spelled out names of the country in ISO supported languages * Common alternative spellings for many countries For a full… */
	country?: string;
	/** Postal Code / Zip Code component of the address. */
	postalCode?: string;
	/** Geospatial latitude measurement, in Decimal Degrees floating point format. */
	latitude?: number;
	/** Geospatial longitude measurement, in Decimal Degrees floating point format. */
	longitude?: number;
};

/** Delete Custom Field request model */
export type AvalaraDeleteCustomFieldsInput = {
	/** Custom field id */
	id?: number;
};

/** Identifies a purchase order number to remove from a certificate. Provide id or poNumber. When id is present, it is used. */
export type AvalaraDeletePoNumberModelInput = {
	/** Unique ID of the purchase order number. */
	id?: number;
	/** Purchase order number. */
	poNumber?: string;
};

/** Model to delete message */
export type AvalaraEventDeleteBatchMessageModelInput = {
	/** The receipt handle associated with the message to delete. */
	receiptHandle?: string;
	/** A system-assigned message ID */
	messageId?: string;
};

/** An exemption reason defines why a certificate allows a customer to be exempt for purposes of tax calculation. For a full list of defined exemption reasons, please call the `ListCertificateExemptionReasons` API. */
export type AvalaraExemptionReasonModelInput = {
	/** A unique ID number representing this exemption reason. */
	id?: number;
	/** A friendly name describing this exemption reason. */
	name?: string;
};

/** Information about a physical area or zone in which a certificate can apply. An exposure zone for an exemption certificate will generally be a tax authority such as a state, country, or local government entity. */
export type AvalaraExposureZoneModelInput = {
	/** The unique ID number of the AvaTax company that recorded this customer. */
	companyId?: number;
	/** The short name of this exposure zone, suitable for use in a drop-down list. */
	name?: string;
	/** A tag indicating */
	tag?: string;
	/** A more complete description of this exposure zone, suitable for use as a tooltip or help text. */
	description?: string;
	/** The date when this record was created. */
	created?: string;
	/** The date/time when this record was last modified. */
	modified?: string;
};

/** GL account request model */
export type AvalaraGLAccountRequestModelInput = {
	/** The entity use code */
	entityUseCode?: string;
	/** The "effective from" date */
	effectiveDate?: string;
	/** The end date */
	endDate?: string;
	defaultItem?: AvalaraInt64TaxProfileObjectReferenceModelInput;
	/** The GL account code */
	glAccountCode: string;
};

/** Update history for Avalara.AvaTax.AccountServices.Models.v2.CustomerModel and Avalara.AvaTax.AccountServices.Models.v2.CertificateModel. This is exposed in the URL's `$includes`. */
export type AvalaraHistoryModelInput = {
	/** The unique ID number of this history. */
	id?: number;
	/** The account name this history belongs to. */
	account?: string;
	/** The name of the field to update. */
	field?: string;
	/** The old value of the field. */
	oldValue?: string;
	/** The new value of the field. */
	newValue?: string;
	/** The date/time when this history was created. */
	created?: string;
};

/** TaxProfile Service Object Reference Model */
export type AvalaraInt64TaxProfileObjectReferenceModelInput = {
	/** Identifier or Id of data */
	identifier?: number;
	/** Display name */
	displayName?: string;
	/** Location */
	location?: string;
};

/** Represents an item in your company's product catalog. */
export type AvalaraItemCatalogueInputModelInput = {
	/** The unique ID number of this item. */
	itemId?: number;
	/** A unique code representing this item. */
	itemCode: string;
	/** A friendly description of this item in your product catalog. */
	description: string;
	/** The tax code of the item. */
	taxCode?: string;
	/** Type of item */
	itemType?: string;
	/** The universal product code of the item. Deprecated - As of 6/25/2024, this field is deprecated. Instead of using this field, you can pass this value as a parameter. The parameter name is UPC. */
	upc?: string;
	/** Long Summary for Item Deprecated - As of 6/25/2024, this field is deprecated. Instead of using this field, you can pass this value as a parameter. The parameter name is Summary. */
	summary?: string;
	/** A way to group similar items. */
	itemGroup?: string;
	/** A path to the category where item is included. */
	category?: string;
	/** The source of creation of this item. */
	source: string;
	/** The unique identifier of this item at the source */
	sourceEntityId?: string;
	/** Additional key-description of the product. */
	properties?: Record<string, string>;
	/** Classifications Attached to the Product Please note: `taxCode` (ProductCode for SystemCode `AVATAXCODE`) is being removed from `classifications`. You can still find it in the `taxCode` field. */
	classifications?: Array<AvalaraClassificationModelInput>;
	/** Parameters Attached to the Product */
	parameters?: Array<AvalaraItemParameterModelInput>;
	/** List of item custom parameters */
	customParameters?: Array<AvalaraItemCustomParametersModelInput>;
};

/** Product classification input model. */
export type AvalaraItemClassificationInputModelInput = {
	/** The product code of an item in a given system. */
	productCode: string;
	/** The system code in which the product belongs. */
	systemCode?: string;
	/** The country associated with the product. */
	country?: string;
};

/** Class to accommodate Custom defined parameters */
export type AvalaraItemCustomParametersModelInput = {
	/** A unique code representing this item custom parameter. */
	name: string;
	/** The value of the custom parameter for this item. When creating or updating an item, you can specify custom parameter values to store additional metadata or business-specific information. */
	value: string;
};

/** Input model of the HS code classification. */
export type AvalaraItemHSCodeClassificationInputModelInput = {
	/** The unique item ID. */
	itemId: number;
	/** Country of destination for this HS code classification. Please provide all the values as valid 2-letter ISO 3166 country code. Refer to 'ListCountries' api to get valid country code for any country if needed. */
	countryOfDestinations: Array<string>;
	/** Used for checking the premium classification status. */
	isPremiumClassification?: boolean;
	/** A field for checking whether this is a reclassification. */
	isReclassification?: boolean;
	/** Whether this item classification is disputed. */
	isDisputed?: boolean;
	/** Whether this item classification is a priority classification. */
	isPriority?: boolean;
	/** the item is exported to other countries. */
	isExport?: boolean;
	/** IsExportControl flag to identify cross border classification */
	isExportControl?: boolean;
	/** Indicates whether this classification is for compliance purposes. */
	isCompliance: boolean;
	/** Instructions related to this item classification. */
	instructions?: string;
	/** The language used in this item classification. */
	language?: string;
};

/** Represent HS code classification for a given item. */
export type AvalaraItemHSCodeClassificationStatusModelInput = {
	/** The country for which the item is getting classified. */
	country?: string;
	/** The status of the HS code classification */
	status: string;
	/** The description for the HS code classification being created/updated. */
	details?: string;
};

/** Represents a HsCodeClassification SLA Response for a given company. */
export type AvalaraItemHSCodeVerificationInputModelInput = {
	/** The unique ID of this item. */
	itemId: number;
	/** The country code for HS code verification (2-letter ISO 3166 country code). */
	country: string;
	/** The HS code to verify. */
	hsCode: string;
	/** Verifies the HS code against the Schedule B / HTSB (export) code set instead of the default HTS (import) code set. Only country = 'US' is supported when isExport is true. */
	isExport?: boolean;
};

/** Represents input model for the JSON pass-through HS Duty Detail fetch request. */
export type AvalaraItemHSDutyDetailFetchInputModelInput = {
	/** The country of import (ISO 3166-1 alpha-2). */
	countryOfImport: string;
	/** The country of export (ISO 3166-1 alpha-2). */
	countryOfExport: string;
	/** The country of origin (ISO 3166-1 alpha-2). */
	countryOfOrigin: string;
	/** The manufacturer name. */
	manufacturerName?: string;
	/** The Harmonized System (HS) code, 6 to 12 characters. */
	hscode: string;
	/** The import date to pin the duty snapshot (date-only, yyyy-MM-dd). Optional; the UI "Import date" maps to both startDate and endDate. If omitted, current date is sent downstream. */
	startDate?: string;
	/** The import date to pin the duty snapshot (date-only, yyyy-MM-dd). Optional; the UI "Import date" maps to both startDate and endDate. If omitted, current date is sent downstream. */
	endDate?: string;
};

/** Represents the JSON pass-through duty quote envelope for an item: a small set of typed, stable fields plus the raw quoting/MTCC response body carried verbatim in Avalara.ItemMasterCoreService.Models.v2.ItemHSDutyDetailModel.payload. */
export type AvalaraItemHSDutyDetailModelInput = {
	/** The country of import (ISO 3166-1 alpha-2). */
	countryOfImport: string;
	/** The country of export (ISO 3166-1 alpha-2). */
	countryOfExport: string;
	/** The country of origin (ISO 3166-1 alpha-2). */
	countryOfOrigin: string;
	/** The raw quoting/MTCC duty quote response, carried verbatim. Its internal fields are owned by quoting/MTCC, not IMCS, and are not validated or typed by this service. */
	payload: Record<string, AvalaraJsonValue>;
};

/** Item image details model */
export type AvalaraItemImageDetailsModelInput = {
	/** Guid Primary key for ItemImage */
	itemImageId?: string;
	/** Numeric primary key for ItemImage */
	itemImageDetailId?: number;
	/** Gets or sets the company ID associated with the item image. */
	companyId?: number;
	/** Gets or sets the item ID. */
	itemId?: number;
	/** Gets or sets the creation timestamp of the item image. */
	createdAt?: string;
	/** Gets or sets the ID of the user who created the item image. */
	createdUserId?: number;
	/** Gets or sets the last modification timestamp of the item image. */
	modifiedAt?: string;
	/** Gets or sets the ID of the user who last modified the item image. */
	modifiedUserId?: number;
};

/** Represents an item in your company's product catalog. */
export type AvalaraItemModelInput = {
	/** The unique ID number of this item. */
	id: number;
	/** A unique code representing this item. */
	itemCode: string;
	/** The unique ID number of the tax code that is applied when selling this item. When creating or updating an item, you can either specify the Tax Code ID number or the Tax Code string; you do not need to specify both values. */
	taxCodeId?: number;
	/** The unique code string of the Tax Code that is applied when selling this item. When creating or updating an item, you can either specify the Tax Code ID number or the Tax Code string; you do not need to specify both values. Supports $filter (e.g. taxCode eq 'P0000000') for Avalara system tax… */
	taxCode?: string;
	/** A friendly description of this item in your product catalog. */
	description: string;
	/** A way to group similar items. */
	itemGroup?: string;
	/** A category of product */
	category?: string;
	/** Source of creation of this. */
	source?: string;
	/** The unique identifier of this item at the source */
	sourceEntityId?: string;
	/** Type of item */
	itemType?: string;
	/** Universal unique code for item Deprecated - As of 6/25/2024, this field is deprecated. Instead of using this field, you can pass this value as a parameter. `The parameter name is UPC`. */
	upc?: string;
	/** Long Summary for Item Deprecated - As of 6/25/2024, this field is deprecated. Instead of using this field, you can pass this value as a parameter. `The parameter name is Summary`. */
	summary?: string;
	/** List of classifications that belong to this item. A single classification consists of a productCode and a systemCode for a particular item. Please note: `taxCode` (ProductCode for SystemCode `AVATAXCODE`) is being removed from `classifications`. You can still find it in the `taxCode` field. */
	classifications?: Array<AvalaraClassificationModelInput>;
	/** List of item parameters. */
	parameters?: Array<AvalaraItemParameterModelInput>;
	/** List of item custom parameters */
	customParameters?: Array<AvalaraItemCustomParametersModelInput>;
	/** List of item tags. */
	tags?: Array<AvalaraItemTagDetailInputModelInput>;
	/** Additional key-description of the product. */
	properties?: Record<string, string>;
	/** List of item status */
	itemStatus?: Array<AvalaraItemStatusOutputModelInput>;
	taxCodeRecommendationStatus?: AvalaraTaxCodeRecommendationStatusOutputModelInput;
	/** Item tax code recommendations */
	taxCodeRecommendations?: Array<AvalaraTaxCodeRecommendationOutputModelInput>;
	taxCodeDetails?: AvalaraItemTaxCodeDetailsOutputModelInput;
	/** List of item parameters */
	hsCodeClassificationStatus?: Array<AvalaraItemHSCodeClassificationStatusModelInput>;
	image?: AvalaraItemImageDetailsModelInput;
};

/** Represents a parameter associated with an item. */
export type AvalaraItemParameterModelInput = {
	/** The parameter's name. */
	name: string;
	/** The value for the parameter. */
	value: string;
	/** The unit of measurement code for the parameter. */
	unit?: string;
	/** The item id */
	itemId?: number;
};

/** Input model used to create a Connector Data Sync (reverse sync) webhook registration. A registration tells Avalara which connector should be notified when an item-related event occurs (currently `HSCodeAssigned`), the callback URL to invoke, and the events the connector wishes to subscribe to. */
export type AvalaraItemReverseSyncRegistrationInputModelInput = {
	/** The connector name. This value is also used as the OAuth scope for the registration. */
	connectorName: string;
	/** The webhook callback URL that the connector exposes to receive notifications. */
	url: string;
	/** The registration delivery channel (for example, Webhook). */
	typeName: 'Webhook';
	/** The list of events this registration subscribes to. */
	events: Array<'HSCodeAssigned'>;
};

/** Output model for item status */
export type AvalaraItemStatusOutputModelInput = {
	/** Item Status */
	status?: string;
	/** Last modified date */
	modifiedDate?: string;
};

export type AvalaraItemTagDetailInputModelInput = {
	/** The tag name. */
	tagName: string;
	/** The unique ID number of this item. */
	itemId?: number;
	/** The unique ID number of the company that owns this item. */
	companyId?: number;
};

/** ItemTaxCodeDetailsOutputModel */
export type AvalaraItemTaxCodeDetailsOutputModelInput = {
	/** TaxCode assigned to Item */
	taxCode?: string;
	/** Description for the TaxCode */
	description?: string;
	/** Provides if the TaxCode is Active or Not */
	isActive?: boolean;
};

/** Represents an input model of a single item for tax code recommendation batches (both synchronous and asynchronous). */
export type AvalaraItemTaxcodeRecommendationBatchesInputModelInput = {
	/** The primary key of an existing item within this company. Required when X-Avalara-Client is AVATAXUI (case-insensitive; only the portion before the first semicolon is evaluated); optional and ignored for all other callers. When provided by an AVATAXUI caller, the recommendation is persisted… */
	itemId?: number;
	/** A brief description of the item. */
	description: string;
	/** The category of the item. For example: "Home > Kitchen > Mugs" */
	category?: string;
	/** The type of item. (optional) Examples: "Physical", "Digital", "Service", "Freight" */
	itemType?: string;
	/** The Universal Product Code (UPC) associated with the item. (optional) */
	upc?: string;
	/** A summary or detailed description of the item. (optional) */
	summary?: string;
};

/** A phase within a certificate job. */
export type AvalaraJobPhaseModelInput = {
	/** The name of this phase. */
	name?: string;
	/** The unique code for this phase. */
	phaseCode?: string;
	/** A list of tasks within this phase. */
	tasks?: Array<AvalaraJobTaskModelInput>;
};

/** A task within a certificate job phase. */
export type AvalaraJobTaskModelInput = {
	/** The name of this task. */
	name?: string;
	/** The unique code for this task. */
	taskCode?: string;
};

/** Represents information about a single legal taxing jurisdiction */
export type AvalaraJurisdictionModelInput = {
	/** The code that is used to identify this jurisdiction */
	code: string;
	/** The name of this jurisdiction */
	name: string;
	/** The type of the jurisdiction, indicating whether it is a country, state/region, city, for example. */
	type: 'Country' | 'State' | 'County' | 'City' | 'Special';
	/** The base rate of tax specific to this jurisdiction. */
	rate?: number;
	/** The "Sales" tax rate specific to this jurisdiction. */
	salesRate?: number;
	/** The Avalara-supplied signature code for this jurisdiction. */
	signatureCode: string;
	/** Name or ISO 3166 code identifying the region within the country. This field supports many different region identifiers: * Two and three character ISO 3166 region codes * Fully spelled out names of the region in ISO supported languages * Common alternative spellings for many regions For a full… */
	region?: string;
	/** The "Seller's Use" tax rate specific to this jurisdiction. */
	useRate?: number;
	/** The city name of this jurisdiction */
	city?: string;
	/** The county name of this jurisdiction */
	county?: string;
	/** Name or ISO 3166 code identifying the country of this jurisdiction. This field supports many different country identifiers: * Two character ISO 3166 codes * Three character ISO 3166 codes * Fully spelled out names of the country in ISO supported languages * Common alternative spellings for many… */
	country?: string;
	/** A short name of the jurisidiction */
	shortName?: string;
	/** State FIPS code */
	stateFips?: string;
	/** County FIPS code */
	countyFips?: string;
	/** City FIPS code */
	placeFips?: string;
	/** Unique AvaTax Id of this Jurisdiction */
	id?: number;
	/** The date this jurisdiction starts to take effect on tax calculations */
	effectiveDate?: string;
	/** The date this jurisdiction stops to take effect on tax calculations */
	endDate?: string;
	/** The isAcm specific to this jurisdiction. */
	isAcm?: boolean;
	/** The isSst specific to this jurisdiction. */
	isSst?: boolean;
};

/** Represents an override of tax jurisdictions for a specific address. During the time period represented by EffDate through EndDate, all tax decisions for addresses matching this override object will be assigned to the list of jurisdictions designated in this object. */
export type AvalaraJurisdictionOverrideModelInput = {
	/** The unique ID number assigned to this account. */
	accountId?: number;
	/** A description of why this jurisdiction override was created. */
	description: string;
	/** The street address of the physical location affected by this override. */
	line1?: string;
	/** The city address of the physical location affected by this override. */
	city?: string;
	/** Name or ISO 3166 code identifying the region within the country to be affected by this override. Note that only United States addresses are affected by the jurisdiction override system. This field supports many different region identifiers: * Two and three character ISO 3166 region codes * Fully… */
	region: string;
	/** The postal code of the physical location affected by this override. */
	postalCode: string;
	/** The date when this override first takes effect. Set this value to null to affect all dates up to the end date. */
	effectiveDate?: string;
	/** The date when this override will cease to take effect. Set this value to null to never expire. */
	endDate?: string;
	/** A list of the tax jurisdictions that will be assigned to this overridden address. */
	jurisdictions: Array<AvalaraJurisdictionModelInput>;
	/** The TaxRegionId of the new location affected by this jurisdiction override. */
	taxRegionId: number;
	/** The radius, in miles, associated with this jurisdiction override. Supported values are 5, 10, 20, 30, and 40. New overrides default to 5 when omitted */
	radius?: 5 | 10 | 20 | 30 | 40;
	/** True if this is a default boundary */
	isDefault?: boolean;
};

/** The model for liability parameters definitions */
export type AvalaraLiabilityParametersModelInput = {
	/** The type of Returns liability report to be generated */
	liabilityType?: 'ALL' | 'ORIGINAL' | 'AMENDED';
	/** The type of Returns report to be generated */
	returnsReportType?:
		| 'LIABILITYSUMMARYRETURNDETAILHOSPITALITY'
		| 'LIABILITYSUMMARYRETURNDETAIL'
		| 'LIABILITYCARRYOVERCREDIT';
	/** The Hospitality Account ID with Subscription Type as AvaLoding */
	hospitalityAccountId?: number;
	/** Filter report based on the year */
	year?: number;
	/** Filter report based on the month. Accepts a single integer value between 1 and 12 representing the calendar month. Validation behavior: - If an invalid value is provided, the Execute button will be disabled in Swagger UI - Invalid month value will result in a JsonFormatError when called through… */
	month?: number;
	/** Filter report based on the country code */
	country?: string;
	/** Filter report based on the region code or state code */
	region?: string;
};

/** Represents one line item in a transaction */
export type AvalaraLineItemModelInput = {
	/** The line number of this line within the document. This can be any text that is useful to you, such as numeric line numbers, alphabetic line numbers, or other text. */
	number?: string;
	/** Quantity of items in this line. This quantity value should always be a positive value representing the quantity of product that changed hands, even when handling returns or refunds. If not provided, or if set to zero, the quantity value is assumed to be one (1). */
	quantity?: number;
	/** Total amount for this line. The amount represents the net currency value that changed hands from the customer (represented by the `customerCode` field) to the company (represented by the `companyCode`) field. For sale transactions, this value must be positive. It indicates the amount of money… */
	amount: number;
	addresses?: AvalaraAddressesModelInput;
	/** Tax Code - System or Custom Tax Code. You can use your own tax code mapping or standard Avalara tax codes. For a full list of tax codes, see `ListTaxCodes`. */
	taxCode?: string;
	/** DEPRECATED - Date: 10/16/2017, Version: 17.11, Message: Please use `entityUseCode` instead. */
	customerUsageType?: string;
	/** Entity Use Code - The client application customer or usage type. This field allows you to designate a type of usage that may make this transaction considered exempt by reason of exempt usage. For a list of entity use codes, see the Definitions API `ListEntityUseCodes`. */
	entityUseCode?: string;
	/** Item Code (SKU). If you provide an `itemCode` field, the AvaTax API will look up the item you created with the `CreateItems` API call and use all the information available about that item for this transaction. */
	itemCode?: string;
	/** The customer Tax Id Number (tax_number) associated with a certificate - Sales tax calculation requests first determine if there is an applicable ECMS entry available, and will utilize it for exemption processing. If no applicable ECMS entry is available, the AvaTax service will determine if an… */
	exemptionCode?: string;
	/** True if the document discount should be applied to this line. If this value is false, or not provided, discounts will not be applied to this line even if they are specified on the root `discount` element. */
	discounted?: boolean;
	/** Indicates whether the `amount` for this line already includes tax. If this value is `true`, the final price of this line including tax will equal the value in `amount`. If this value is `null` or `false`, the final price will equal `amount` plus whatever taxes apply to this line. */
	taxIncluded?: boolean;
	/** Revenue Account (Customer Defined Field). This field is available for you to use to provide whatever information your implementation requires. It does not affect tax calculation. */
	revenueAccount?: string;
	/** Ref1 (Customer Defined Field) This field is available for you to use to provide whatever information your implementation requires. It does not affect tax calculation. */
	ref1?: string;
	/** Ref2 (Customer Defined Field) This field is available for you to use to provide whatever information your implementation requires. It does not affect tax calculation. */
	ref2?: string;
	/** Item description. For Streamlined Sales Tax (SST) customers, this field is required if an unmapped `itemCode` is used. */
	description?: string;
	/** VAT business identification number for the customer for this line item. If you leave this field empty, this line item will use whatever business identification number you provided at the transaction level. If you specify a VAT business identification number for the customer in this transaction… */
	businessIdentificationNo?: string;
	taxOverride?: AvalaraTaxOverrideModelInput;
	/** Special parameters that apply to this line within this transaction. To get a full list of available parameters, please use the `ListParameters` API. */
	parameters?: Array<AvalaraTransactionLineParameterModelInput>;
	/** Custom user fields/flex fields for this line. */
	userDefinedFields?: Array<AvalaraTransactionLineUserDefinedFieldModelInput>;
	/** The Item code for Custom Duty / Global Import tax determination Harmonized Tariff System code for this transaction. For a list of harmonized tariff codes, see the Definitions API for harmonized tariff codes. */
	hsCode?: string;
	/** DEPRECATED - Date: 04/15/2021, Version: 21.4, Message: Please use merchantSellerIdentifier instead. ID of the merchant selling on the Marketplace. This field must be populated by Marketplace. */
	merchantSellerId?: number;
	/** ID of the merchant selling on the Marketplace. This field must be populated by Marketplace. */
	merchantSellerIdentifier?: string;
	/** This field will identify who is remitting Marketplace or Seller. This field must be populated by Marketplace. */
	marketplaceLiabilityType?: 'Marketplace' | 'Seller';
	/** The transaction's original ID in its origination system */
	originationDocumentId?: string;
	/** Synonym of Marketplace Origination. Name of the Marketplace where the transaction originated from. */
	originationSite?: string;
	/** Product category breadcrumbs. This is the full path to the category where item is included. Categories should be separated by “ > “. Multiple category paths per item are accepted. In this case, category paths should be separated by “;”. */
	category?: string;
	/** A long description of the product. */
	summary?: string;
};

/** A location where this company does business. Some jurisdictions may require you to list all locations where your company does business. */
export type AvalaraLocationModelInput = {
	/** The unique ID number of this location. */
	id: number;
	/** A code that identifies this location. Must be unique within your company. */
	locationCode: string;
	/** A friendly name for this location. */
	description?: string;
	/** Indicates whether this location is a physical place of business or a temporary salesperson location. */
	addressTypeId: 'Location' | 'Salesperson' | 'Marketplace';
	/** Indicates the type of place of business represented by this location. */
	addressCategoryId:
		| 'Storefront'
		| 'MainOffice'
		| 'Warehouse'
		| 'Salesperson'
		| 'Other'
		| 'SellerRemitsTax'
		| 'MarketplaceRemitsTax'
		| 'NonPhysical'
		| 'Vendor';
	/** Indicates whether the Marketplace is outside or in USA */
	isMarketplaceOutsideUsa?: boolean;
	/** The first line of the physical address of this location. */
	line1?: string;
	/** The second line of the physical address of this location. */
	line2?: string;
	/** The third line of the physical address of this location. */
	line3?: string;
	/** The city of the physical address of this location. */
	city?: string;
	/** The county name of the physical address of this location. Not required. */
	county?: string;
	/** Name or ISO 3166 code identifying the region within the country of the physical address of this location. This field supports many different region identifiers: * Two and three character ISO 3166 region codes * Fully spelled out names of the region in ISO supported languages * Common alternative… */
	region?: string;
	/** The postal code or zip code of the physical address of this location. */
	postalCode?: string;
	/** Name or ISO 3166 code identifying the country of the physical address of this location. This field supports many different country identifiers: * Two character ISO 3166 codes * Three character ISO 3166 codes * Fully spelled out names of the country in ISO supported languages * Common alternative… */
	country?: string;
	/** Geospatial latitude measurement, in Decimal Degrees floating point format. If provided along with longitude, these coordinates will be used for tax calculations and will take precedence over the address fields. */
	latitude?: number;
	/** Geospatial longitude measurement, in Decimal Degrees floating point format. If provided along with latitude, these coordinates will be used for tax calculations and will take precedence over the address fields. */
	longitude?: number;
	/** Set this flag to true to indicate that this is the default location for this company. */
	isDefault?: boolean;
	/** Set this flag to true to indicate that this location has been registered with a tax authority. */
	isRegistered?: boolean;
	/** If this location has a different business name from its legal entity name, specify the "Doing Business As" name for this location. */
	dbaName?: string;
	/** A friendly name for this location. */
	outletName?: string;
	/** The date when this location was opened for business, or null if not known. */
	effectiveDate?: string;
	/** If this place of business has closed, the date when this location closed business. */
	endDate?: string;
	/** The date when this location was registered with a tax authority. Not required. */
	registeredDate?: string;
	/** Extra information required by certain jurisdictions for filing. For a list of settings recognized by Avalara, query the endpoint "/api/v2/definitions/locationquestions". To determine the list of settings required for this location, query the endpoint "/api/v2/companies/(id)/locations/(id)/validate". */
	settings?: Array<AvalaraLocationSettingModelInput>;
};

/** The parameter associated with a company location. */
export type AvalaraLocationParameterModelInput = {
	/** The ID number of the parameter. */
	id?: number;
	/** The parameter's name. */
	name: string;
	/** The parameter's value. */
	unit?: string;
	/** The value of the parameter. */
	value: string;
};

/** Represents the answer to one local jurisdiction question for a location. */
export type AvalaraLocationSettingModelInput = {
	/** The unique ID number of the location question answered. */
	questionId?: number;
	/** The name of the question */
	questionName?: string;
	/** The answer the user provided. */
	value?: string;
	/** The date when this record was created. */
	createdDate?: string;
	/** The User ID of the user who created this record. */
	createdUserId?: number;
	/** The date when this record was last modified. */
	modifiedDate?: string;
	/** The User ID of the user who last modified this record. */
	modifiedUserId?: number;
};

/** Represents one line item in a MultiDocument transaction */
export type AvalaraMultiDocumentLineItemModelInput = {
	/** Specify the code of the company for this line of transaction. If you leave this value null, the `companyCode` at the root level will be used instead. */
	companyCode?: string;
	/** Sets the sale location code (Outlet ID) for reporting this document to the tax authority. If you leave this value `null`, the `reportingLocationCode` at the root level will be used instead. */
	reportingLocationCode?: string;
	/** The line number of this line within the document. This can be any text that is useful to you, such as numeric line numbers, alphabetic line numbers, or other text. */
	number?: string;
	/** Quantity of items in this line. This quantity value should always be a positive value representing the quantity of product that changed hands, even when handling returns or refunds. If not provided, or if set to zero, the quantity value is assumed to be one (1). */
	quantity?: number;
	/** Total amount for this line. The amount represents the net currency value that changed hands from the customer (represented by the `customerCode` field) to the company (represented by the `companyCode`) field. For sale transactions, this value must be positive. It indicates the amount of money… */
	amount: number;
	addresses?: AvalaraAddressesModelInput;
	/** Tax Code - System or Custom Tax Code. You can use your own tax code mapping or standard Avalara tax codes. For a full list of tax codes, see `ListTaxCodes`. */
	taxCode?: string;
	/** DEPRECATED - Date: 10/16/2017, Version: 17.11, Message: Please use `entityUseCode` instead. */
	customerUsageType?: string;
	/** Entity Use Code - The client application customer or usage type. This field allows you to designate a type of usage that may make this transaction considered exempt by reason of exempt usage. For a list of entity use codes, see the Definitions API `ListEntityUseCodes`. */
	entityUseCode?: string;
	/** Item Code (SKU). If you provide an `itemCode` field, the AvaTax API will look up the item you created with the `CreateItems` API call and use all the information available about that item for this transaction. */
	itemCode?: string;
	/** The customer Tax Id Number (tax_number) associated with a certificate - Sales tax calculation requests first determine if there is an applicable ECMS entry available, and will utilize it for exemption processing. If no applicable ECMS entry is available, the AvaTax service will determine if an… */
	exemptionCode?: string;
	/** True if the document discount should be applied to this line. If this value is false, or not provided, discounts will not be applied to this line even if they are specified on the root `discount` element. */
	discounted?: boolean;
	/** Indicates whether the `amount` for this line already includes tax. If this value is `true`, the final price of this line including tax will equal the value in `amount`. If this value is `null` or `false`, the final price will equal `amount` plus whatever taxes apply to this line. */
	taxIncluded?: boolean;
	/** Revenue Account (Customer Defined Field). This field is available for you to use to provide whatever information your implementation requires. It does not affect tax calculation. */
	revenueAccount?: string;
	/** Ref1 (Customer Defined Field) This field is available for you to use to provide whatever information your implementation requires. It does not affect tax calculation. */
	ref1?: string;
	/** Ref2 (Customer Defined Field) This field is available for you to use to provide whatever information your implementation requires. It does not affect tax calculation. */
	ref2?: string;
	/** Item description. For Streamlined Sales Tax (SST) customers, this field is required if an unmapped `itemCode` is used. */
	description?: string;
	/** VAT business identification number for the customer for this line item. If you leave this field empty, this line item will use whatever business identification number you provided at the transaction level. If you specify a VAT business identification number for the customer in this transaction… */
	businessIdentificationNo?: string;
	taxOverride?: AvalaraTaxOverrideModelInput;
	/** Special parameters that apply to this line within this transaction. To get a full list of available parameters, please use the `ListParameters` API. */
	parameters?: Array<AvalaraTransactionLineParameterModelInput>;
	/** Custom user fields/flex fields for this line. */
	userDefinedFields?: Array<AvalaraTransactionLineUserDefinedFieldModelInput>;
	/** The Item code for Custom Duty / Global Import tax determination Harmonized Tariff System code for this transaction. For a list of harmonized tariff codes, see the Definitions API for harmonized tariff codes. */
	hsCode?: string;
	/** DEPRECATED - Date: 04/15/2021, Version: 21.4, Message: Please use merchantSellerIdentifier instead. ID of the merchant selling on the Marketplace. This field must be populated by Marketplace. */
	merchantSellerId?: number;
	/** ID of the merchant selling on the Marketplace. This field must be populated by Marketplace. */
	merchantSellerIdentifier?: string;
	/** This field will identify who is remitting Marketplace or Seller. This field must be populated by Marketplace. */
	marketplaceLiabilityType?: 'Marketplace' | 'Seller';
	/** The transaction's original ID in its origination system */
	originationDocumentId?: string;
	/** Synonym of Marketplace Origination. Name of the Marketplace where the transaction originated from. */
	originationSite?: string;
	/** Product category breadcrumbs. This is the full path to the category where item is included. Categories should be separated by “ > “. Multiple category paths per item are accepted. In this case, category paths should be separated by “;”. */
	category?: string;
	/** A long description of the product. */
	summary?: string;
};

/** Represents a declaration of nexus within a particular taxing jurisdiction. To create a nexus declaration for your company, you must first call the Definitions API `ListNexus` to obtain a list of Avalara-defined nexus. Once you have determined which nexus you wish to declare, you should customize… */
export type AvalaraNexusModelInput = {
	/** The unique ID number of the company that declared nexus. This field is user-selectable and should be provided when creating or updating a nexus object. */
	companyId?: number;
	/** Name or ISO 3166 code identifying the country in which this company declared nexus. This field is defined by Avalara. All Avalara-defined fields must match an Avalara-defined nexus object found by calling `ListNexus`. */
	country: string;
	/** Name or ISO 3166 code identifying the region within the country. This field is defined by Avalara. All Avalara-defined fields must match an Avalara-defined nexus object found by calling `ListNexus`. */
	region: string;
	/** DEPRECATED - Date: 12/20/2017, Version: 18.1, Message: Please use jurisdictionTypeId instead. The jurisdiction type of the jurisdiction in which this company declared nexus. */
	jurisTypeId?: 'STA' | 'CTY' | 'CIT' | 'STJ' | 'CNT';
	/** The type of the jurisdiction in which this company declared nexus. This field is defined by Avalara. All Avalara-defined fields must match an Avalara-defined nexus object found by calling `ListNexus`. */
	jurisdictionTypeId: 'Country' | 'State' | 'County' | 'City' | 'Special';
	/** The code identifying the jurisdiction in which this company declared nexus. This field is defined by Avalara. All Avalara-defined fields must match an Avalara-defined nexus object found by calling `ListNexus`. */
	jurisCode: string;
	/** The common name of the jurisdiction in which this company declared nexus. This field is defined by Avalara. All Avalara-defined fields must match an Avalara-defined nexus object found by calling `ListNexus`. */
	jurisName: string;
	/** The date when this nexus began. If not known, set to null. This field is user-selectable and should be provided when creating or updating a nexus object. */
	effectiveDate?: string;
	/** If this nexus will end or has ended on a specific date, set this to the date when this nexus ends. This field is user-selectable and should be provided when creating or updating a nexus object. */
	endDate?: string;
	/** The type of nexus that this company is declaring. If you are voluntarily declaring nexus in a jurisdiction, you should select `SalesOrSellersUseTax` for your nexus type option. This option allows you to calculate tax correctly whether you are selling in-state or shipping from an out-of-state… */
	nexusTypeId?:
		| 'None'
		| 'SalesOrSellersUseTax'
		| 'SalesTax'
		| 'SSTVolunteer'
		| 'SSTNonVolunteer'
		| 'SellersUseTax';
	/** Indicates whether this nexus is defined as origin or destination nexus. This field is defined by Avalara. All Avalara-defined fields must match an Avalara-defined nexus object found by calling `ListNexus`. */
	sourcing?: 'Mixed' | 'Destination' | 'Origin';
	/** True if you are also declaring local nexus within this jurisdiction. Many U.S. states have options for declaring nexus in local jurisdictions as well as within the state. This field is defined by Avalara. All Avalara-defined fields must match an Avalara-defined nexus object found by calling… */
	hasLocalNexus?: boolean;
	/** If you are declaring local nexus within this jurisdiction, this indicates whether you are declaring only a specified list of local jurisdictions, all state-administered local jurisdictions, or all local jurisdictions. This field is user-selectable and should be provided when creating or updating… */
	localNexusTypeId?: 'Selected' | 'StateAdministered' | 'All';
	/** Set this value to true if your company has a permanent establishment within this jurisdiction. This field is user-selectable and should be provided when creating or updating a nexus object. */
	hasPermanentEstablishment?: boolean;
	/** Optional - the tax identification number under which you declared nexus. This field is user-selectable and should be provided when creating or updating a nexus object. */
	taxId?: string;
	/** The type group of nexus that this company is declaring Use [ListTaxTypeGroups](https://developer.avalara.com/api-reference/avatax/rest/v2/methods/Definitions/ListTaxTypeGroups/) API for a list of nexus tax type groups. This field is defined by Avalara. All Avalara-defined fields must match an… */
	taxTypeGroup?: string;
	/** The type of nexus that this company is declaring.Replaces NexusTypeId. Use [ListNexusTaxTypeGroups](https://developer.avalara.com/api-reference/avatax/rest/v2/methods/Definitions/ListNexusTaxTypeGroups/) API for a list of nexus tax type groups. This field is defined by Avalara. All… */
	nexusTaxTypeGroup?: string;
	/** A unique ID number of the tax authority that is associated with this nexus. This field is defined by Avalara. All Avalara-defined fields must match an Avalara-defined nexus object found by calling `ListNexus`. */
	taxAuthorityId?: number;
	/** For nexus declarations at the country level, specifies whether this company is considered the importer of record in this nexus region. Some taxes only apply if the seller is the importer of record for a product. In cases where companies are working together to ship products, there may be mutual… */
	isSellerImporterOfRecord?: boolean;
};

/** Represents a parameter associated with a nexus. */
export type AvalaraNexusParameterDetailModelInput = {
	/** The parameter's name. */
	name: string;
	/** The value for the parameter. */
	value: string;
	/** The unit of measurement code for the parameter. */
	unit?: string;
	/** The nexus id */
	nexusId?: number;
};

/** One JSON Patch (RFC 6902) operation on the item. */
export type AvalaraOperationInput = {
	/** The JSON Patch operation. */
	op: 'add' | 'remove' | 'replace' | 'move' | 'copy' | 'test';
	/** JSON Pointer to the item field, e.g. `/description`. */
	path: string;
	/** The new value (any JSON) for `add`, `replace` and `test`. */
	value?: AvalaraJsonValue;
	/** JSON Pointer to the source field for `move` and `copy`. */
	from?: string;
};

/** Represents a purchase order number for a transaction */
export type AvalaraPoNumberModelInput = {
	/** Purchase order number. */
	poNumber?: string;
};

/** Represents a filter within audit log report input parameters. */
export type AvalaraReportAuditLogFilterInputModelInput = {
	/** The name of the filter (column name). */
	name?: string;
	/** The values for this filter. */
	values?: Array<string>;
};

/** Represents a report within audit log report input parameters. */
export type AvalaraReportAuditLogReportInputModelInput = {
	/** The report sub-type (e.g., "account"). */
	reportSubType?: string;
	/** The filters for this report. */
	filters?: Array<AvalaraReportAuditLogFilterInputModelInput>;
};

/** This object is used to keep track of custom information about a company. The company settings system is a metadata system that you can use to store extra information about a company. Your integration or connector could use this data storage to keep track of preference information, reminders, or… */
export type AvalaraSettingModelInput = {
	/** The unique ID number of this setting. */
	id: number;
	/** A user-defined "set" containing this setting. Avalara defines some sets that cannot be changed. To create your own set, choose a set name that begins with `X-` to indicate that this is an extension value. We recommend that you choose a set name that clearly identifies your application, and then… */
	set: string;
	/** A user-defined "name" for this name-value pair. */
	name: string;
	/** The value of this name-value pair. */
	value?: string;
};

/** Defines a state, region, or province as known to Avalara's certificate management system. */
export type AvalaraStateModelInput = {
	/** A unique ID number that represents this state, region, or province. */
	id?: number;
	/** The state, region, or province name as known in US English. */
	name?: string;
	/** The abbreviated two or three character ISO 3166 state, province, or region code. */
	initials?: string;
	/** A geocoding identification number for this state */
	geoCode?: number;
	country?: AvalaraCountryModelInput;
};

/** Represents a tax code that can be applied to items on a transaction. A tax code can have specific rules for specific jurisdictions that change the tax calculation behavior. */
export type AvalaraTaxCodeModelInput = {
	/** A code string that identifies this tax code. */
	taxCode: string;
	/** The type of this tax code. */
	taxCodeTypeId: string;
	/** A friendly description of this tax code. */
	description?: string;
	/** If this tax code is a subset of a different tax code, this identifies the parent code. */
	parentTaxCode?: string;
	/** The Avalara Goods and Service Code represented by this tax code. */
	goodsServiceCode?: number;
	/** The Avalara Entity Use Code represented by this tax code. */
	entityUseCode?: string;
	/** True if this tax code is active and can be used in transactions. */
	isActive?: boolean;
	/** True if this tax code has been certified by the Streamlined Sales Tax governing board. By default, you should leave this value empty. */
	isSSTCertified?: boolean;
};

/** Tax Code Recommendation Output Model */
export type AvalaraTaxCodeRecommendationOutputModelInput = {
	/** Recommended TaxCode */
	taxCode?: string;
	/** Recommended TaxCode Level */
	level?: string;
	/** The overall data quality label for the item (for example: "GOOD", "FAIR"). */
	dqLabel?: string;
	/** The list of data quality issues detected for the item. */
	dqIssues?: Array<AvalaraDataQualityIssueModelInput>;
	/** The timestamp when this recommendation was generated. */
	modifiedDate?: string;
};

/** Output model for item tax code recommendation status */
export type AvalaraTaxCodeRecommendationStatusOutputModelInput = {
	/** Recommendation status */
	status?: string;
	/** Status message */
	message?: string;
};

/** Represents a tax override for a transaction */
export type AvalaraTaxOverrideModelInput = {
	/** Identifies the type of tax override */
	type?:
		| 'None'
		| 'TaxAmount'
		| 'Exemption'
		| 'TaxDate'
		| 'AccruedTaxAmount'
		| 'DeriveTaxable'
		| 'OutOfHarbor'
		| 'TaxAmountByTaxType'
		| 'VendorChargedTax';
	/** Indicates a total override of the calculated tax on the document. AvaTax will distribute the override across all the lines. Tax will be distributed on a best effort basis. It may not always be possible to override all taxes. Please consult your account manager for information about overrides. */
	taxAmount?: number;
	/** The override tax date to use This is used when the tax has been previously calculated as in the case of a layaway, return or other reason indicated by the Reason element. If the date is not overridden, then it should be set to the same as the DocDate. */
	taxDate?: string;
	/** This provides the reason for a tax override for audit purposes. It is required for types 2-4. Typical reasons include: "Return" "Layaway" */
	reason?: string;
	/** Indicates a total override of the calculated tax on the line with TaxType. AvaTax will distribute the override across all the line details for that TaxType. TaxAmountByTaxType can be used only at the Line level. */
	taxAmountByTaxTypes?: Array<AvalaraTransactionLineTaxAmountByTaxTypeModelInput>;
};

/** Nested tax-reconciliation input block. Presence of this node signals that the transaction should be reconciled against a previously collected tax amount. */
export type AvalaraTaxReconciliationModelInput = {
	/** Tax collected at booking on the original transaction, in the transaction currency. Required whenever this block is present. */
	collectedTax: number;
	/** The original transaction date reported by the caller. Reported and persisted only; does not affect calculation. */
	originalTransactionDate?: string;
	/** Transaction code of the original transaction being reconciled. */
	originalTransactionCode?: string;
};

/** Represents a tax rule that changes the behavior of Avalara's tax engine for certain products and/or entity use codes in certain jurisdictions. Avalara supports a few different types of tax rules. For information about tax rule types, see… */
export type AvalaraTaxRuleModelInput = {
	/** The unique ID number of this tax rule. */
	id: number;
	/** The unique ID number of the company that owns this tax rule. */
	companyId?: number;
	/** For rules that apply to a specific tax code only, this specifies which tax code is affected by this rule. You can choose to specify a tax code either by passing its unique ID number in the `taxCodeId` field or by passing its alphanumeric code in the `taxCode` field. To search for the appropriate… */
	taxCodeId?: number;
	/** For rules that apply to a specific tax code only, this specifies which tax code is affected by this rule. You can choose to specify a tax code either by passing its unique ID number in the `taxCodeId` field or by passing its alphanumeric code in the `taxCode` field. To search for the appropriate… */
	taxCode?: string;
	/** For U.S. tax rules, this is the state's Federal Information Processing Standard (FIPS) code. This field is required for rules that apply to specific jurisdictions in the United States. It is not required if you set the `isAllJuris` flag to true. */
	stateFIPS?: string;
	/** The name of the jurisdiction to which this tax rule applies. Custom tax rules can apply to a specific jurisdiction or to all jurisdictions. To select a jurisdiction, use the [ListJurisdictions API](https://developer.avalara.com/api-reference/avatax/rest/v2/methods/Definitions/ListJurisdictions/)… */
	jurisName?: string;
	/** The code of the jurisdiction to which this tax rule applies. Custom tax rules can apply to a specific jurisdiction or to all jurisdictions. To select a jurisdiction, use the [ListJurisdictions API](https://developer.avalara.com/api-reference/avatax/rest/v2/methods/Definitions/ListJurisdictions/)… */
	jurisCode: string;
	/** DEPRECATED - Date: 12/20/2017, Version: 18.1, Message: Please use `jurisdictionTypeId` instead. */
	jurisTypeId?: 'STA' | 'CTY' | 'CIT' | 'STJ' | 'CNT';
	/** The type of the jurisdiction to which this tax rule applies. Custom tax rules can apply to a specific jurisdiction or to all jurisdictions. To select a jurisdiction, use the [ListJurisdictions API](https://developer.avalara.com/api-reference/avatax/rest/v2/methods/Definitions/ListJurisdictions/)… */
	jurisdictionTypeId?: 'Country' | 'State' | 'County' | 'City' | 'Special';
	/** DEPRECATED - Date: 10/16/2017, Version: 17.11, Message: Please use `entityUseCode` instead. */
	customerUsageType?: string;
	/** The entity use code to which this rule applies. You can create custom `entityUseCode` values with specific behavior using this API, or you can change the behavior of Avalara's system-defined entity use codes. For a full list of Avalara-defined entity use codes, see the [ListEntityUseCodes… */
	entityUseCode?: string;
	/** DEPRECATED - Date: 09/30/2021, Version: 21.9.0, Message: Please use `taxTypeCode` instead. Some tax type groups contain multiple different types of tax. To create a rule that affects only one type of tax within a tax type group, set this value to the code matching the specific tax type within… */
	taxTypeId?:
		| 'E'
		| 'Lodging'
		| 'Bottle'
		| 'RentToOwn'
		| 'BikeTax'
		| 'LandedCost'
		| 'CheckoutBag'
		| 'Alcohol'
		| 'Amusement'
		| 'Hospitality'
		| 'RentalLeasing'
		| 'GrossReceipts'
		| 'Mattress'
		| 'Lumber'
		| 'Paint'
		| 'Tires'
		| 'EI'
		| 'All'
		| 'BothSalesAndUseTax'
		| 'ConsumerUseTax'
		| 'ConsumersUseAndSellersUseTax'
		| 'ConsumerUseAndSalesTax'
		| 'Fee'
		| 'VATInputTax'
		| 'LightBulbs'
		| 'Meals'
		| 'VATNonrecoverableInputTax'
		| 'VATOutputTax'
		| 'PIF'
		| 'Rental'
		| 'SalesTax'
		| 'UseTax'
		| 'EWaste'
		| 'Batteries';
	/** Indicates the code of the tax type that applies to this rule. Use /api/v2/definitions/taxtypes endpoint to retrieve the list of tax types applicable for your company. */
	taxTypeCode?: string;
	/** TaxRule Product Detail indicates the HSCode(s) to which the tax rule applies. */
	taxRuleProductDetail?: Array<AvalaraTaxRuleProductDetailModelInput>;
	/** DEPRECATED - Date: 8/27/2018, Version: 18.9, Message: Please use `rateTypeCode`, `taxTypeGroup` and `subTaxType` instead. */
	rateTypeId?:
		| 'ReducedA'
		| 'ReducedB'
		| 'Food'
		| 'General'
		| 'IncreasedStandard'
		| 'LinenRental'
		| 'Medical'
		| 'Construction'
		| 'Parking'
		| 'SuperReduced'
		| 'ReducedR'
		| 'Standard'
		| 'Leasing'
		| 'LeasingLow'
		| 'Services'
		| 'Zero';
	/** Indicates the code of the rate type that applies to this rule. Use [ListRateTypesByCountry](https://developer.avalara.com/api-reference/avatax/rest/v2/methods/Definitions/ListRateTypesByCountry/) API for a full list of rate type codes. If you specify a value in the rateTypeCode field, this rule… */
	rateTypeCode?: string;
	/** This type value determines the behavior of the tax rule. You can specify that this rule controls the product's taxability or exempt / nontaxable status, the product's rate (for example, if you have been granted an official ruling for your product's rate that differs from the official rate), or… */
	taxRuleTypeId:
		| 'RateRule'
		| 'RateOverrideRule'
		| 'BaseRule'
		| 'ExemptEntityRule'
		| 'ProductTaxabilityRule'
		| 'NexusRule'
		| 'RateCapRule'
		| 'TaxOverrideRule'
		| 'FeeRule'
		| 'OtherRule';
	/** Allows you to make tax rules apply to lower jurisdictions. This feature is only available in the United States and Canada. * In the United States, this value can be used for rules written at the `State` jurisdictional level. If set to `true`, this rule will at the state level, county level, city… */
	isAllJuris?: boolean;
	/** This field has different behavior based on the type of the tax rule. * For a product taxability rule, this value is either 1 or 0, indicating taxable or non-taxable. * For a rate override rule, this value is the corrected rate stored as a decimal, for example, a rate of 5% would be stored as… */
	value?: number;
	/** The maximum cap for the price of this item according to this rule. Any amount above this cap will not be subject to this rule. For example, if you must pay 5% of a product's value up to a maximum value of $1000, you would set the `cap` to `1000.00` and the `value` to `0.05`. */
	cap?: number;
	/** The per-unit threshold that must be met before this rule applies. For example, if your product is nontaxable unless it is above $100 per product, you would set the `threshold` value to `100`. In this case, the rate for the rule would apply to the entire amount above $100. You can also create… */
	threshold?: number;
	/** Supports custom options for your tax rule. Supported options include: * `TaxAll` - This value indicates that the entire amount of the line becomes taxable when the line amount exceeds the `threshold`. */
	options?: string;
	/** The first date at which this rule applies. If `null`, this rule will apply to all dates prior to the end date. */
	effectiveDate?: string;
	/** The last date for which this rule applies. If `null`, this rule will apply to all dates after the effective date. */
	endDate?: string;
	/** A friendly name for this tax rule. */
	description?: string;
	/** For U.S. tax rules, this is the county's Federal Information Processing Standard (FIPS) code. This field is required for rules that apply to specific jurisdictions in the United States. It is not required if you set the `isAllJuris` flag to true. */
	countyFIPS?: string;
	/** DEPRECATED - Date: 8/27/2018, Version: 18.9, Message: This field is no longer required. */
	isSTPro?: boolean;
	/** Name or ISO 3166 code identifying the country where this rule will apply. This field supports many different country identifiers: * Two character ISO 3166 codes * Three character ISO 3166 codes * Fully spelled out names of the country in ISO supported languages * Common alternative spellings for… */
	country: string;
	/** Name or ISO 3166 code identifying the region where this rule will apply. This field supports many different region identifiers: * Two and three character ISO 3166 region codes * Fully spelled out names of the region in ISO supported languages * Common alternative spellings for many regions For a… */
	region?: string;
	/** The sourcing types to which this rule applies. */
	sourcing?: 'Mixed' | 'Destination' | 'Origin';
	/** This field has different behavior based on the type of rule. * For a product taxability rule, if the rule applies to an item, this value will override the tax type group of the original product. * For other rules, this value determines what tax type groups will be affected by the rule. Refer to… */
	taxTypeGroup?: string;
	/** This field has different behavior based on the type of rule. * For a product taxability rule, if the rule applies to an item, this value will override the tax sub type of the original product. * For other rules, this value determines what tax sub types will be affected by the rule. Refer to… */
	taxSubType?: string;
	/** Reserved for Avalara internal usage. Leave this field null. */
	nonPassthroughExpression?: string;
	/** The currency code to use for this rule. For a list of currencies supported by AvaTax, use the [ListCurrencies API](https://developer.avalara.com/api-reference/avatax/rest/v2/methods/Definitions/ListCurrencies/). */
	currencyCode?: string;
	/** Reserved for Avalara internal usage. Leave this field null. */
	preferredProgramId?: number;
	/** For tax rules that are calculated using units of measurement, this indicates the unit of measurement type used to calculate the amounts for this rule. For a list of units of measurement, use the [ListUnitsOfMeasurement… */
	uomId?: number;
	/** The UnitOfBasis for the TaxRule */
	unitOfBasis?: string;
};

/** Represents a tax rule product detail that changes the behavior of Avalara's tax engine for certain tax rules. Avalara supports a two types of tax product detail. For information about tax rule Product Types HSCode and TaxCode Because different types of tax rules have different behavior, some… */
export type AvalaraTaxRuleProductDetailModelInput = {
	/** The unique ID number of this Tax rule product detail. */
	taxRuleProductDetailId?: number;
	/** TaxRule Id of TaxRule Product Detail entry */
	taxRuleId?: number;
	/** Product Code value */
	productCode?: string;
	/** The first date at which this product detail applies. If `null`, this product detail will apply to all dates prior to the end date. */
	effectiveDate?: string;
	/** The last date for which this product detail applies. If `null`, this product detail will apply to all dates after the effective date. */
	endDate?: string;
	/** Represents the system Id the detail is applicable for. */
	systemId?: number;
};

/** Represents a transaction batch item. Only one child transaction model should contain data. */
export type AvalaraTransactionBatchItemModelInput = {
	/** Represents a transaction memo. */
	memo?: string;
	createTransactionModel?: AvalaraCreateTransactionModelInput;
	adjustTransactionModel?: AvalaraBatchAdjustTransactionModelInput;
	createOrAdjustTransactionModel?: AvalaraCreateOrAdjustTransactionModelInput;
	voidTransactionModel?: AvalaraBatchVoidTransactionModelInput;
};

/** Represents a transaction parameter. */
export type AvalaraTransactionLineParameterModelInput = {
	/** The name of the parameter. */
	name?: string;
	/** The value of the parameter. */
	value?: string;
	/** The unit of measure of the parameter value. */
	unit?: string;
};

/** Represents a transaction parameter. */
export type AvalaraTransactionLineTaxAmountByTaxTypeModelInput = {
	/** The name of the TaxType. */
	taxTypeId?: string;
	/** The value of the TaxOverrideAmount. */
	taxAmount?: number;
};

/** User Defined fields/Flex Fields at Transaction Line level. */
export type AvalaraTransactionLineUserDefinedFieldModelInput = {
	/** The name of the user defined field. */
	name?: string;
	/** The value of the user defined field. */
	value?: string;
};

/** Represents a transaction parameter. */
export type AvalaraTransactionParameterModelInput = {
	/** The name of the parameter. */
	name?: string;
	/** The value of the parameter. */
	value?: string;
	/** The unit of measure of the parameter value. */
	unit?: string;
};

/** User Defined fields/Flex Fields at Transaction level. */
export type AvalaraTransactionUserDefinedFieldModelInput = {
	/** The name of the user defined field. */
	name?: string;
	/** The value of the user defined field. */
	value?: string;
};

/** One Universal Product Code object as defined for your company. */
export type AvalaraUPCModelInput = {
	/** The 12-14 character Universal Product Code, European Article Number, or Global Trade Identification Number. */
	upc: string;
	/** Legacy Tax Code applied to any product sold with this UPC. */
	legacyTaxCode?: string;
	/** Description of the product to which this UPC applies. */
	description: string;
	/** If this UPC became effective on a certain date, this contains the first date on which the UPC was effective. */
	effectiveDate?: string;
	/** If this UPC expired or will expire on a certain date, this contains the last date on which the UPC was effective. */
	endDate?: string;
	/** A usage identifier for this UPC code. */
	usage?: number;
	/** A flag indicating whether this UPC code is attached to the AvaTax system or to a company. */
	isSystem?: number;
};

/** Update custom fields model */
export type AvalaraUpdateCustomFieldsInput = {
	/** Id of the custom field */
	id?: number;
	/** Value of the custom field */
	value?: string;
};

/** An account user who is permitted to use AvaTax. */
export type AvalaraUserModelInput = {
	/** The unique ID number of this user. */
	id: number;
	/** The unique ID number of the account to which this user belongs. */
	accountId: number;
	/** If this user is locked to one company (and its children), this is the unique ID number of the company to which this user belongs. */
	companyId?: number;
	/** The username which is used to log on to the AvaTax website, or to authenticate against API calls. */
	userName: string;
	/** The first or given name of the user. */
	firstName: string;
	/** The last or family name of the user. */
	lastName: string;
	/** The email address to be used to contact this user. If the user has forgotten a password, an email can be sent to this email address with information on how to reset this password. */
	email: string;
	/** The postal code in which this user resides. */
	postalCode?: string;
	/** The security level for this user. */
	securityRoleId:
		| 'NoAccess'
		| 'SiteAdmin'
		| 'AccountOperator'
		| 'AccountAdmin'
		| 'AccountUser'
		| 'SystemAdmin'
		| 'Registrar'
		| 'CSPTester'
		| 'CSPAdmin'
		| 'SystemOperator'
		| 'TechnicalSupportUser'
		| 'TechnicalSupportAdmin'
		| 'TreasuryUser'
		| 'TreasuryAdmin'
		| 'ComplianceUser'
		| 'ComplianceAdmin'
		| 'ProStoresOperator'
		| 'CompanyUser'
		| 'CompanyAdmin'
		| 'ComplianceTempUser'
		| 'ComplianceRootUser'
		| 'ComplianceOperator'
		| 'SSTAdmin'
		| 'FirmUser'
		| 'FirmAdmin'
		| 'BatchServiceAdmin'
		| 'ECMAccountUser'
		| 'ECMCompanyUser'
		| 'ReturnsOnlyAccountAdmin'
		| 'ReturnsOnlyAccountUser'
		| 'ReturnsOnlyCompanyAdmin'
		| 'ReturnsOnlyCompanyUser'
		| 'AvaTaxOnlyAccountAdmin'
		| 'AvaTaxOnlyAccountUser'
		| 'AvaTaxOnlyCompanyAdmin'
		| 'AvaTaxOnlyCompanyUser'
		| 'AvaTaxOnlyUserAdmin'
		| 'CustomRole';
	/** The status of the user's password. For a new user created, this is always going to be `UserMustChange` */
	passwordStatus?: 'UserCannotChange' | 'UserCanChange' | 'UserMustChange';
	/** True if this user is currently active. */
	isActive?: boolean;
	/** Matches the subjectId of corresponding user record in AI. */
	subjectId?: string;
	/** The date/time when this record was migrated to Avalara Identity modified. */
	migratedDate?: string;
	/** Suppress new user email */
	suppressNewUserEmail?: boolean;
	/** A boolean flag to identify if the user is deleted */
	isDeleted?: boolean;
};

export type AvalaraVarianceDetailInput = {
	taxSubType?: string;
	amount?: number;
	currency?: string;
};

export type AvalaraVarianceLineInput = {
	lineNo?: string;
	hsCode?: string;
	dutyRate?: number;
	taxRate?: number;
	amount?: AvalaraVarianceUnitInput;
	taxableAmount?: AvalaraVarianceUnitInput;
	dutyPaid?: AvalaraVarianceUnitInput;
	taxPaid?: AvalaraVarianceUnitInput;
	totalTaxPaid?: AvalaraVarianceUnitInput;
	details?: Array<AvalaraVarianceDetailInput>;
};

/** Request model used as input for Variance API. */
export type AvalaraVarianceRequestModelInput = {
	documentId?: number;
	documentCode?: string;
	purchaseOrderNo?: string;
	referenceNo?: string;
	exchangeRate?: number;
	lines?: Array<AvalaraVarianceLineInput>;
	amount?: AvalaraVarianceUnitInput;
	taxableAmount?: AvalaraVarianceUnitInput;
	dutyPaid?: AvalaraVarianceUnitInput;
	taxPaid?: AvalaraVarianceUnitInput;
	totalTaxPaid?: AvalaraVarianceUnitInput;
	details?: Array<AvalaraVarianceDetailInput>;
};

export type AvalaraVarianceUnitInput = {
	amount?: number;
	currency?: string;
};

/** Represents additional information for vendor */
export type AvalaraVendorAdditionalInfoModelInput = {
	/** The unique ID number of this vendor additional info record. */
	id?: number;
	/** The ID of the vendor (customer) this additional information is associated with. */
	vendorId?: number;
	/** The identifier for the cost center associated with this vendor. */
	costCenterId?: number;
	/** The cost center code associated with this vendor. */
	costCenterCode?: string;
	/** The identifier for the item code associated with this vendor. */
	itemCodeId?: number;
	/** The item code associated with this vendor. */
	itemCode?: string;
	/** The default tax exemption for this vendor. */
	defaultTaxExemption?: string;
	/** The ID of the ship-from location for this vendor. */
	shipFromLocationId?: number;
	/** The code identifying the ship-from location for this vendor. */
	shipFromLocationCode?: string;
	/** Street address line of the ship-from location for this vendor. */
	shipFromAddressLine?: string;
	/** City component of the ship-from address for this vendor. */
	shipFromAddressCity?: string;
	/** State or region component of the ship-from address for this vendor. */
	shipFromAddressState?: string;
	/** Postal code / zip code component of the ship-from address for this vendor. */
	shipFromAddressZip?: string;
	/** Country component of the ship-from address for this vendor. */
	shipFromAddressCountry?: string;
	/** The unique ID of the ship-to location for this vendor. */
	shipToLocationId?: number;
	/** The code identifying the ship-to location for this vendor. */
	shipToLocationCode?: string;
	/** Street address line of the ship-to location for this vendor. */
	shipToAddressLine?: string;
	/** City component of the ship-to address for this vendor. */
	shipToAddressCity?: string;
	/** State or region component of the ship-to address for this vendor. */
	shipToAddressState?: string;
	/** Postal code / zip code component of the ship-to address for this vendor. */
	shipToAddressZip?: string;
	/** Country component of the ship-to address for this vendor. */
	shipToAddressCountry?: string;
	/** This value is `true` if this vendor is marked as a trusted vendor. */
	isTrustedVendor?: boolean;
	/** This value is `true` if accrual accounting is enabled for this vendor. */
	isAccrual?: boolean;
	/** This value is `true` if tax liability is on the vendor rather than the purchaser. */
	isTaxOnVendor?: boolean;
};

/** Represents a vendor from whom you purchase products and/or services. This model inherits all properties from CustomerModel and adds vendor-specific functionality. */
export type AvalaraVendorModelInput = {
	/** The unique code identifying this vendor. Must be unique within your company. This code should be used in the `customerCode` field of any call that creates or adjusts a transaction in order to ensure that this vendor's tax determination (trusted, auto-accrue, or always-tax) is correctly applied. */
	customerCode: string;
	/** Indicates whether this entity is a vendor. This flag helps distinguish vendors from regular customers in the system. Note: This field is automatically set to true for vendor endpoints and cannot be overridden by user filters. */
	isVendor?: boolean;
	vendorAdditionalInfo?: AvalaraVendorAdditionalInfoModelInput;
	/** The unique ID number of the AvaTax company that recorded this customer. */
	companyId: number;
	/** A customer-configurable alternate ID number for this customer. You may set this value to match any other system that would like to reference this customer record. */
	alternateId?: string;
	/** A friendly name identifying this customer. */
	name: string;
	/** Indicates the "Attn:" component of the address for this customer, if this customer requires mailings to be shipped to the attention of a specific person or department name. */
	attnName?: string;
	/** First line of the street address of this customer. */
	line1: string;
	/** Second line of the street address of this customer. */
	line2?: string;
	/** City component of the street address of this customer. */
	city: string;
	/** Postal Code / Zip Code component of the address of this customer. */
	postalCode: string;
	/** The main phone number for this customer. */
	phoneNumber?: string;
	/** The fax phone number for this customer, if any. */
	faxNumber?: string;
	/** The main email address for this customer. */
	emailAddress?: string;
	/** The name of the main contact person for this customer. */
	contactName?: string;
	/** Name or ISO 3166 code identifying the country. This field supports many different country identifiers: * Two character ISO 3166 codes * Three character ISO 3166 codes * Fully spelled out names of the country in ISO supported languages * Common alternative spellings for many countries For a full… */
	country: string;
	/** ISO 3166 code identifying the region within the country. Two and three character ISO 3166 region codes. This is a required field if the country is US or CA. For other countries, this is an optional field. For a full list of all supported codes, please see the Definitions API `ListRegions`. */
	region?: string;
	/** True if this customer record is specifically used for bill-to purposes. */
	isBill?: boolean;
	/** True if this customer record is specifically used for ship-to purposes. */
	isShip?: boolean;
	/** For customers in the United States, this field is the federal taxpayer ID number. For businesses, this is a Federal Employer Identification Number. For individuals, this will be a Social Security Number. */
	taxpayerIdNumber?: string;
	/** A list of exemption certficates that apply to this customer. You can fetch this data by specifying `$include=certificates` when calling a customer fetch API. */
	certificates?: Array<AvalaraCertificateModelInput>;
	/** A list of custom fields defined on this customer. For more information about custom fields, see the [Avalara Help Center article about custom fields](https://help.avalara.com/0021_Avalara_CertCapture/All_About_CertCapture/Edit_or_Remove_Details_about_Customers). */
	customFields?: Array<AvalaraCustomFieldModelInput>;
	/** A list of exposure zones where you do business with this customer. To keep track of certificates that are needed for each customer, set this value to a list of all exposure zones where you sell products to this customer. You can find a list of exposure zones by calling `ListExposureZones`. This… */
	exposureZones?: Array<AvalaraExposureZoneModelInput>;
	/** A list of bill-to customer records that are connected to this ship-to customer. Customer records represent businesses or individuals who can provide exemption certificates. Some customers may have certificates that are linked to their shipping address or their billing address. To group these… */
	billTos?: Array<AvalaraCustomerModelInput>;
	/** A list of ship-to customer records that are connected to this bill-to customer. Customer records represent businesses or individuals who can provide exemption certificates. Some customers may have certificates that are linked to their shipping address or their billing address. To group these… */
	shipTos?: Array<AvalaraCustomerModelInput>;
	/** A list of attributes that apply to this customer. You can fetch this data by specifying `$include=attributes` when calling a customer fetch API. */
	attributes?: Array<AvalaraCustomerAttributeModelInput>;
	/** A list of active certificates with exemption reasons. */
	activeCertificates?: Array<AvalaraActiveCertificateModelInput>;
	/** A list of field update histories for this customer. */
	histories?: Array<AvalaraHistoryModelInput>;
	/** A list of logs for this customer. */
	logs?: Array<AvalaraCertificateLogModelInput>;
	/** A list of states where this customer ships to. */
	shipToStates?: Array<AvalaraStateModelInput>;
};

/** Verify this transaction by matching it to values in your accounting system. You may specify one or more of the following fields to verify: `date`, `totalAmount`, or `totalTax`. This call will report an error if there is any difference between the data stored in AvaTax and the data stored in your… */
export type AvalaraVerifyTransactionModelInput = {
	/** Set this value if you wish to verify a match between `verifyTransactionDate` and the `documentDate` value on the transaction recorded in AvaTax. If you leave this field empty, we will skip verification for this field. */
	verifyTransactionDate?: string;
	/** Set this value if you wish to verify a match between `verifyTotalAmount` and the `totalAmount` value on the transaction recorded in AvaTax. If you leave this field empty, we will skip verification for this field. */
	verifyTotalAmount?: number;
	/** Set this value if you wish to verify a match between `verifyTotalTax` and the `totalTax` value on the transaction recorded in AvaTax. If you leave this field empty, we will skip verification for this field. */
	verifyTotalTax?: number;
};

/** An edit to be made on a filing calendar. */
export type AvalaraACHEntryDetailModel = {
	/** Company Id */
	companyId?: number | null;
	/** Company Name */
	companyName?: string | null;
	/** State */
	state?: string | null;
	/** State Region */
	stateRegion?: string | null;
	/** Individual Id */
	individualId?: string | null;
	/** IndividualName */
	individualName?: string | null;
	/** Amount */
	amount?: number | null;
	/** TraceNumber */
	traceNumber?: string | null;
};

/** AP Config Setting Response Model */
export type AvalaraAPConfigSettingSuccessResponseModel = {
	/** The Rule Id */
	ruleId?: number | null;
	/** CompanyId to which the rule belongs */
	companyId?: number | null;
	meta?: AvalaraTaxProfileMetaDataModel | null;
	/** The Amount Threshold To Ignore Transaction */
	amount?: number | null;
	/** The Amount Threshold To Mark Transaction For Manual Review */
	amountToMarkForReview?: number | null;
	/** Ignore threshold when Vendor Charged Tax is zero */
	ignoreThresholdWhenVCTZero?: boolean | null;
	/** The Variance For Ignore */
	varianceForIgnore?: number | null;
	/** The Variance For Accrue */
	varianceForAccrue?: number | null;
	/** The Variance Percent */
	variancePercent?: number | null;
	/** The Ap Config Tolerance Type BATCH or REALTIME */
	apConfigToleranceType?: string | null;
	/** Pay Billed Do Not Accrue */
	payAsBilledNoAccrual?: number | null;
	/** Pay Billed Accrue */
	payAsBilledAccrueUndercharge?: number | null;
	/** ShortPay Items UnderCharge */
	shortPayItemsAccrueUndercharge?: number | null;
	/** Review UnderCharge */
	markForReviewUndercharge?: number | null;
	/** Reject UnderCharge */
	rejectUndercharge?: number | null;
	/** Pay As BilledOvercharge */
	payAsBilledOvercharge?: number | null;
	/** Short Pay Avalara CalculatedTax */
	shortPayAvalaraCalculated?: number | null;
	/** Short Pay Items */
	shortPayItemsAccrueOvercharge?: number | null;
	/** Review OverCharge */
	markForReviewOvercharge?: number | null;
	/** Reject OverCharge */
	rejectOvercharge?: number | null;
	/** Is Active */
	isActive?: boolean | null;
};

export type AvalaraAPConfigSettingSuccessResponseModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraAPConfigSettingSuccessResponseModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents one configuration setting for this account */
export type AvalaraAccountConfigurationModel = {
	/** The unique ID number of the account to which this setting applies */
	accountId?: number | null;
	/** The category of the configuration setting. Avalara-defined categories include `AddressServiceConfig` and `TaxServiceConfig`. Customer-defined categories begin with `X-`. */
	category?: string | null;
	/** The name of the configuration setting */
	name?: string | null;
	/** The current value of the configuration setting */
	value?: string | null;
	/** The date when this record was created. */
	createdDate?: string | null;
	/** The User ID of the user who created this record. */
	createdUserId?: number | null;
	/** The date/time when this record was last modified. */
	modifiedDate?: string | null;
	/** The user ID of the user who last modified this record. */
	modifiedUserId?: number | null;
};

/** A currency-rounding-rule model controls how AvaTax rounds calculated tax for a given account and currency. Each rule is effective-dated: it applies to transactions whose tax date falls within the `effDate`/`endDate` window. When no account-specific rule applies for a currency on a transaction's… */
export type AvalaraAccountCurrencyRoundingRuleModel = {
	/** A unique ID number representing this currency rounding rule. */
	id?: number | null;
	/** The ID number of the account that owns this currency rounding rule. */
	accountId?: number | null;
	/** The three-character ISO 4217 currency code this rule applies to, for example `INR`, `TWD`, or `JPY`. */
	currencyCode?: string | null;
	/** The number of decimal places the tax is rounded to: `0` for the whole currency unit, or `2` for standard decimal cents. This is the only control over the rounding method. */
	precision?: number | null;
	/** The first tax date, inclusive, for which this rule applies. */
	effDate?: string | null;
	/** The last tax date, inclusive, for which this rule applies. If omitted, the rule applies through `9998-12-31`; a later date is also stored as `9998-12-31`. */
	endDate?: string | null;
	/** The date when this record was created. */
	createdDate?: string | null;
	/** The user ID of the user who created this record. */
	createdUserId?: number | null;
	/** The date/time when this record was last modified. */
	modifiedDate?: string | null;
	/** The user ID of the user who last modified this record. */
	modifiedUserId?: number | null;
};

export type AvalaraAccountCurrencyRoundingRuleModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraAccountCurrencyRoundingRuleModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** An account user who is permitted to use AvaTax. */
export type AvalaraAccountLicenseKeyModel = {
	/** The unique name for license key per account */
	name?: string | null;
	/** AccountId for required license key */
	accountId?: number | null;
	/** The date when this record was created. */
	createdDate?: string | null;
	/** The user id for the user who created this record. */
	createdUserId?: number | null;
	/** The date/time when this record was last modified. */
	modifiedDate?: string | null;
	/** The user id of user who last modified this record. */
	modifiedUserId?: number | null;
};

/** An AvaTax account. */
export type AvalaraAccountModel = {
	/** The unique ID number assigned to this account. */
	id?: number | null;
	/** For system registrar use only. */
	crmid?: string | null;
	/** The name of this account. */
	name?: string | null;
	/** The earliest date on which this account may be used. */
	effectiveDate?: string | null;
	/** If this account has been closed, this is the last date the account was open. */
	endDate?: string | null;
	/** The current status of this account. */
	accountStatusId?: string | null;
	/** The type of this account. */
	accountTypeId?: string | null;
	/** The date when this record was created. */
	createdDate?: string | null;
	/** The User ID of the user who created this record. */
	createdUserId?: number | null;
	/** The date/time when this record was last modified. */
	modifiedDate?: string | null;
	/** The user ID of the user who last modified this record. */
	modifiedUserId?: number | null;
	/** Optional: A list of subscriptions granted to this account. To fetch this list, add the query string "?$include=Subscriptions" to your URL. */
	subscriptions?: Array<AvalaraSubscriptionModel> | null;
	/** Optional: A list of all the users belonging to this account. To fetch this list, add the query string "?$include=Users" to your URL. */
	users?: Array<AvalaraUserModel> | null;
	/** Is Saml based authentication used by this account for user to login via AI. */
	isSamlEnabled?: boolean | null;
	/** A boolean flag to identify if the account is deleted */
	isDeleted?: boolean | null;
};

export type AvalaraAccountModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraAccountModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Certificate with exemption reason and exposure zone. This is exposed in the URL's `$includes`. */
export type AvalaraActiveCertificateModel = {
	/** The unique ID number of this certificate. */
	id?: number | null;
	/** The date/time when this certificate was created. */
	created?: string | null;
	/** The date/time when this certificate was last modified. */
	modified?: string | null;
	/** The expected tax number for this certificate. */
	expectedTaxNumber?: string | null;
	/** The actual tax number for this certificate. */
	actualTaxNumber?: string | null;
	exposureZone?: AvalaraExposureZoneModel | null;
	expectedTaxCode?: AvalaraExemptionReasonModel | null;
	actualTaxCode?: AvalaraExemptionReasonModel | null;
	certificate?: AvalaraCertificateModel | null;
};

/** Represents a base address element. */
export type AvalaraAddressInfo = {
	/** First line of the street address */
	line1?: string | null;
	/** Second line of the street address */
	line2?: string | null;
	/** Third line of the street address */
	line3?: string | null;
	/** City component of the address */
	city?: string | null;
	/** Name or ISO 3166 code identifying the region within the country. This field supports many different region identifiers: * Two and three character ISO 3166 region codes * Fully spelled out names of the region in ISO supported languages * Common alternative spellings for many regions For a full… */
	region?: string | null;
	/** Name or ISO 3166 code identifying the country. This field supports many different country identifiers: * Two character ISO 3166 codes * Three character ISO 3166 codes * Fully spelled out names of the country in ISO supported languages * Common alternative spellings for many countries For a full… */
	country?: string | null;
	/** Postal Code / Zip Code component of the address. */
	postalCode?: string | null;
	/** Geospatial latitude measurement, in Decimal Degrees floating point format. */
	latitude?: number | null;
	/** Geospatial longitude measurement, in Decimal Degrees floating point format. */
	longitude?: number | null;
};

/** Represents an address to resolve. */
export type AvalaraAddressLocationInfo = {
	/** If you wish to use the address of an existing location for this company, specify the address here. Otherwise, leave this value empty. The `locationCode` field on this object allows you to quickly use the address of an existing `locationModel` object instead of having to retype the address… */
	locationCode?: string | null;
	/** First line of the street address */
	line1?: string | null;
	/** Second line of the street address */
	line2?: string | null;
	/** Third line of the street address */
	line3?: string | null;
	/** City component of the address */
	city?: string | null;
	/** Name or ISO 3166 code identifying the region within the country. This field supports many different region identifiers: * Two and three character ISO 3166 region codes * Fully spelled out names of the region in ISO supported languages * Common alternative spellings for many regions For a full… */
	region?: string | null;
	/** Name or ISO 3166 code identifying the country. This field supports many different country identifiers: * Two character ISO 3166 codes * Three character ISO 3166 codes * Fully spelled out names of the country in ISO supported languages * Common alternative spellings for many countries For a full… */
	country?: string | null;
	/** Postal Code / Zip Code component of the address. */
	postalCode?: string | null;
	/** Geospatial latitude measurement, in Decimal Degrees floating point format. */
	latitude?: number | null;
	/** Geospatial longitude measurement, in Decimal Degrees floating point format. */
	longitude?: number | null;
};

/** Address Resolution Model */
export type AvalaraAddressResolutionModel = {
	address?: AvalaraAddressInfo | null;
	/** The validated address or addresses */
	validatedAddresses?: Array<AvalaraValidatedAddressInfo> | null;
	coordinates?: AvalaraCoordinateInfo | null;
	/** The resolution quality of the geospatial coordinates */
	resolutionQuality?: string | null;
	/** List of informational and warning messages regarding this address */
	taxAuthorities?: Array<AvalaraTaxAuthorityInfo> | null;
	/** List of informational and warning messages regarding this address */
	messages?: Array<AvalaraAvaTaxMessage> | null;
};

/** Information about all the addresses involved in this transaction. For a physical in-person transaction at a retail point-of-sale location, please specify only one address using the `singleLocation` field. For a transaction that was shipped, delivered, or provided from an origin location such as… */
export type AvalaraAddressesModel = {
	singleLocation?: AvalaraAddressLocationInfo | null;
	shipFrom?: AvalaraAddressLocationInfo | null;
	shipTo?: AvalaraAddressLocationInfo | null;
	pointOfOrderOrigin?: AvalaraAddressLocationInfo | null;
	pointOfOrderAcceptance?: AvalaraAddressLocationInfo | null;
	goodsPlaceOrServiceRendered?: AvalaraAddressLocationInfo | null;
	import?: AvalaraAddressLocationInfo | null;
	billTo?: AvalaraAddressLocationInfo | null;
};

/** Model representing an execution of an advanced rule for a company */
export type AvalaraAdvancedRuleExecutionModel = {
	/** Rule execution unique identifier */
	ruleExecutionId?: string | null;
	/** Name of rule execution */
	name?: string | null;
	/** Date rule execution starts */
	startDate?: string | null;
	/** Date rule execution ends */
	endDate?: string | null;
	/** Is rule execution enabled */
	enabled?: boolean | null;
	/** Should we keep running if we hit an exception */
	continueOnError?: boolean | null;
	/** Unique identifier of rule to execute */
	ruleId?: string | null;
	rule?: AvalaraAdvancedRuleModel | null;
	/** Json data used for rule execution */
	customerData?: string | null;
	/** Unique identifier of customer data used in rule execution */
	customerDataId?: string | null;
	/** Creator of the rule */
	createdBy?: string | null;
	/** When the rule execution was created */
	createdOn?: string | null;
	/** Last updater of the rule execution */
	modifiedBy?: string | null;
	/** When the rule execution was last updated */
	modifiedOn?: string | null;
};

/** A generic global advanced rule encapsulating a script */
export type AvalaraAdvancedRuleModel = {
	/** Unique identifier for a rule */
	ruleId?: string | null;
	/** Rule name */
	name?: string | null;
	/** Description of the rule */
	description?: string | null;
	/** Advance Rules limited availability */
	arEntitlementRequired?: boolean | null;
	/** Execution position. Both, Before or After */
	executionPosition?: string | null;
};

export type AvalaraAssociatedObjectDeletedErrorDetailsModel = {
	code?: string | null;
	number?: number | null;
	message?: string | null;
	description?: string | null;
	faultCode?: string | null;
	faultSubCode?: string | null;
	helpLink?: string | null;
	refersTo?: string | null;
	severity?: string | null;
};

export type AvalaraAuditEvent = {
	auditEventId?: number | null;
	transactionId?: number | null;
	correlationId?: string | null;
	avalaraUid?: string | null;
	auditEventLevelId?: number | null;
	eventTimestamp?: string | null;
	source?: string | null;
	summary?: string | null;
	details?: string | null;
};

/** Provides detailed information about an API call. The information on this record was captured by AvaTax when your API call was made. If you are unsure why you received an error, you can fetch these audit objects and examine the `RequestUrl`, `RequestBody`, and `ErrorMessage` fields to determine… */
export type AvalaraAuditModel = {
	/** A unique ID number referring to this individual API call. */
	transactionId?: number | null;
	/** The unique ID number of the account to which the user belongs. */
	accountId?: number | null;
	/** The unique ID number of the user that performed this API call. */
	userId?: number | null;
	/** The origin IP address from which AvaTax received this API call. If you use a proxy layer or other gateway, this IP address may be the address of the gateway. This information is not guaranteed to be accurate and may change based on network conditions between your site and AvaTax. */
	ipAddress?: string | null;
	/** If your API call specified a `MachineName` in the [Client Profile Headers](https://developer.avalara.com/avatax/client-headers/), this variable will contain its value. This information is self-reported by the client and is not guaranteed to be present. */
	machineName?: string | null;
	/** If your API call specified a `ClientName` in the [Client Profile Headers](https://developer.avalara.com/avatax/client-headers/), this variable will contain its value. This information is self-reported by the client and is not guaranteed to be present. */
	clientName?: string | null;
	/** If your API call specified a `ClientVersion` in the [Client Profile Headers](https://developer.avalara.com/avatax/client-headers/), this variable will contain its value. This information is self-reported by the client and is not guaranteed to be present. */
	clientVersion?: string | null;
	/** If your API call specified a `AdapterName` in the [Client Profile Headers](https://developer.avalara.com/avatax/client-headers/), this variable will contain its value. This information is self-reported by the client and is not guaranteed to be present. */
	adapterName?: string | null;
	/** If your API call specified a `AdapterVersion` in the [Client Profile Headers](https://developer.avalara.com/avatax/client-headers/), this variable will contain its value. This information is self-reported by the client and is not guaranteed to be present. */
	adapterVersion?: string | null;
	/** The server name of the AvaTax server that responded to this API call. */
	serverName?: string | null;
	/** The software version number of the currently deployed AvaTax API software on the server that responded to this API call. */
	serverVersion?: string | null;
	/** A context-dependent reference ID for this API call. This reference ID is not guaranteed to contain a specific value and may be used differently by various API calls. */
	referenceId?: number | null;
	/** If the API contained a specific type of error code, this value would contain the unique ID number of the severity level of the response returned to the client. */
	severityLevelId?: number | null;
	/** The server timestamp, in UTC, of the time when the server received this API call. */
	serverTimestamp?: string | null;
	/** The number of milliseconds that the AvaTax server took to respond to this API call. */
	serverDuration?: number | null;
	/** The service name of the AvaTax API service that responded to this API call. */
	serviceName?: string | null;
	/** The operation name of this API call. */
	operation?: string | null;
	/** A context-dependent reference code for this API call. This reference code is not guaranteed to contain a specific value and may be used differently by various API calls. */
	referenceCode?: string | null;
	/** If this API call reported an error, this contains the name of the error that was returned. You can look up more information about AvaTax error messages on the [AvaTax REST Error Page](https://developer.avalara.com/avatax/errors/). */
	errorMessage?: string | null;
	/** Reserved for Avalara internal usage. */
	auditMessage?: string | null;
	/** Reserved for Avalara internal usage. */
	loadBalancerDuration?: number | null;
	/** If this API call returned an array of information, this value contains the number of records returned. */
	recordCount?: number | null;
	/** Reserved for Avalara internal usage. */
	referenceAuthorization?: string | null;
	/** Reserved for Avalara internal usage. */
	isQueued?: boolean | null;
	/** If this API call included requests made to any of the AvaTax data layers, this contains the number of requests that were traced. Please note that not all data layers support this measurement. */
	databaseCallCount?: number | null;
	/** If this API call included requests made to any of the AvaTax data layers, this contains the total duration time measured for all the requests. Please note that not all data layers support this measurement. */
	databaseCallDuration?: string | null;
	/** If this API call included interoperation with other Avalara services, this contains the amount of time taken by those services. */
	remoteCallDuration?: string | null;
	/** Reserved for Avalara internal usage. */
	events?: Array<AvalaraAuditEvent> | null;
	/** The original request URL as provided by the client. */
	requestUrl?: string | null;
	/** If this request was an HTTP request that included a body such as a POST or a PUT, this will contain the request body sent by the client. This request body is represented as a string, exactly as it was received from the client. Regardless of whether the request was JSON, Base64 encoded bytes, or… */
	requestBody?: string | null;
	/** The HTTP response code that was sent by the server. */
	responseStatus?: number | null;
	/** The entire response body sent from the AvaTax server to the client. This value is returned as a string regardless of whether the results were JSON-formatted text, CSV files, or raw strings. */
	responseBody?: string | null;
	/** Reserved for Avalara internal usage. */
	remoteCalls?: Array<AvalaraAuditModel> | null;
};

export type AvalaraAuditModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraAuditModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Information about a previously created MultiDocument transaction */
export type AvalaraAuditMultiDocumentModel = {
	reconstructed?: AvalaraReconstructedMultiDocumentModel | null;
	/** Represents the unique code of this MultiDocument transaction. A MultiDocument transaction is uniquely identified by its `accountId`, `code`, and `type`. */
	code?: string | null;
	/** Represents the document type of this MultiDocument transaction. For more information about document types, see [DocumentType](https://developer.avalara.com/api-reference/avatax/rest/v2/models/enums/DocumentType/). A MultiDocument transaction is uniquely identified by its `accountId`, `code`, and… */
	type?: string | null;
	/** Server timestamp, in UTC, of the date/time when the original transaction was created */
	serverTimestamp?: string | null;
	/** Length of time the original API call took */
	serverDuration?: string | null;
	/** api call status */
	apiCallStatus?: string | null;
	original?: AvalaraOriginalApiRequestResponseModel | null;
};

/** Information about a previously created transaction */
export type AvalaraAuditTransactionModel = {
	/** Unique ID number of the company that created this transaction */
	companyId?: number | null;
	reconstructed?: AvalaraReconstructedApiRequestResponseModel | null;
	/** Server timestamp, in UTC, of the date/time when the original transaction was created */
	serverTimestamp?: string | null;
	/** Length of time the original API call took */
	serverDuration?: string | null;
	/** api call status */
	apiCallStatus?: string | null;
	original?: AvalaraOriginalApiRequestResponseModel | null;
};

/** Represents information about a tax form known to Avalara */
export type AvalaraAvaFileFormModel = {
	/** Unique Id of the form */
	id?: number | null;
	/** Name of the file being returned */
	returnName?: string | null;
	/** Name of the submitted form */
	formName?: string | null;
	/** A description of the submitted form */
	description?: string | null;
	/** The date this form starts to take effect */
	effDate?: string | null;
	/** The date the form finishes to take effect */
	endDate?: string | null;
	/** State/Province/Region where the form is submitted for */
	region?: string | null;
	/** The country this form is submitted for */
	country?: string | null;
	/** The type of the form being submitted */
	formTypeId?: string | null;
	/** The type of Filing option */
	filingOptionTypeId?: string | null;
	/** The type of the due date */
	dueDateTypeId?: string | null;
	/** Due date */
	dueDay?: number | null;
	/** The type of E-file due date. */
	efileDueDateTypeId?: string | null;
	/** The date by when the E-filing should be submitted */
	efileDueDay?: number | null;
	/** The time of day by when the E-filing should be submitted */
	efileDueTime?: string | null;
	/** Whether the customer has discount */
	hasVendorDiscount?: boolean | null;
	/** The way system does the rounding */
	roundingTypeId?: string | null;
	/** The outlet type of the form */
	outletTypeId?: string | null;
};

export type AvalaraAvaFileFormModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraAvaFileFormModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Informational or warning messages returned by AvaTax with a transaction */
export type AvalaraAvaTaxMessage = {
	/** A brief summary of what this message tells us */
	summary?: string | null;
	/** Detailed information that explains what the summary provided */
	details?: string | null;
	/** Information about what object in your request this message refers to */
	refersTo?: string | null;
	/** A category that indicates how severely this message affects the results */
	severity?: string | null;
	/** The name of the code or service that generated this message */
	source?: string | null;
};

/** Represents one file in a batch upload. */
export type AvalaraBatchFileModel = {
	/** The unique ID number assigned to this batch file. */
	id?: number | null;
	/** The unique ID number of the batch that this file belongs to. */
	batchId?: number | null;
	/** Logical Name of file (e.g. "Input" or "Error"). */
	name?: string | null;
	/** Content of the batch file. */
	content?: string | null;
	/** Size of content, in bytes. */
	contentLength?: number | null;
	/** Content mime type (e.g. text/csv). This is used for HTTP downloading. */
	contentType?: string | null;
	/** File extension (e.g. CSV). */
	fileExtension?: string | null;
	/** Path to the file - name/S3 key */
	filePath?: string | null;
	/** Number of errors that occurred when processing this file. */
	errorCount?: number | null;
};

/** Represents a batch of uploaded documents. */
export type AvalaraBatchModel = {
	/** The type of this batch. */
	type?: string | null;
	/** The agent used to create this batch */
	batchAgent?: string | null;
	/** The unique ID number of this batch. */
	id?: number | null;
	/** Any optional flags provided for this batch */
	options?: string | null;
	/** The user-friendly readable name for this batch. */
	name?: string | null;
	/** The Account ID number of the account that owns this batch. */
	accountId?: number | null;
	/** The Company ID number of the company that owns this batch. */
	companyId?: number | null;
	/** This batch's current processing status */
	status?: string | null;
	/** The date/time when this batch started processing */
	startedDate?: string | null;
	/** The number of records in this batch; determined by the server */
	recordCount?: number | null;
	/** The current record being processed */
	currentRecord?: number | null;
	/** The date/time when this batch was completely processed */
	completedDate?: string | null;
	/** The date when this record was created. */
	createdDate?: string | null;
	/** The User ID of the user who created this record. */
	createdUserId?: number | null;
	/** The date/time when this record was last modified. */
	modifiedDate?: string | null;
	/** The user ID of the user who last modified this record. */
	modifiedUserId?: number | null;
	/** The list of files contained in this batch. */
	files?: Array<AvalaraBatchFileModel> | null;
};

export type AvalaraBatchModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraBatchModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents an invitation for a customer to use CertExpress to self-report their own certificates. This invitation is delivered by your choice of method, or you can present a hyperlink to the user directly in your connector. Your customer will be redirected to https://app.certexpress.com/ where… */
export type AvalaraCertExpressInvitationModel = {
	/** A unique ID number representing this CertExpress invitation. */
	id?: number | null;
	/** The unique ID number of the AvaTax company that sent this invitation. */
	companyId?: number | null;
	/** The email address to which this invitation was sent. If this invitation was presented as a weblink, this value will be null. */
	recipient?: string | null;
	/** The unique code of the customer that received this invitation. Note: This field is case sensitive. To have exemption certificates apply, this value should be the same as the one passed to create a customer. */
	customerCode?: string | null;
	customer?: AvalaraCustomerModel | null;
	coverLetter?: AvalaraCoverLetterModel | null;
	/** The status of the emails associated with this invitation. If this invitation was sent via email, this value will change to `Sent` when the email message has been sent. */
	emailStatus?: string | null;
	/** True if this invitation contained a cover letter only. */
	coverLettersOnly?: boolean | null;
	/** When an invitation is sent, it contains a list of exposure zones for which the customer is invited to upload their exemption certificates. This list contains the ID numbers of the exposure zones identified. For a list of exposure zones, please call `ListCertificateExposureZones`. */
	exposureZones?: Array<number> | null;
	/** The list of exemption reasons identified by this CertExpress invitation. For a list of reason codes, please call `ListCertificateExemptReasons`. */
	exemptReasons?: Array<number> | null;
	/** Indicates the method that was used to deliver this CertExpress invitation. */
	deliveryMethod?: string | null;
	/** The custom message delivered with this invitation. */
	message?: string | null;
	/** The date of the invitation. */
	date?: string | null;
	/** The web link (URL) that a customer can click on or visit to begin using this CertExpress invitation. This value is only usable if the status of this invitation is `Ready` and the request was created with type `Download`. NOTE: This link usually takes a few minutes to be available. */
	requestLink?: string | null;
};

export type AvalaraCertExpressInvitationModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraCertExpressInvitationModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represent what is the current status of certificate request */
export type AvalaraCertExpressInvitationStatusModel = {
	/** The status of the CertExpress invitation for this customer. If this status says InProgress then CertExpress website is currently building a landing page for the customer. Please wait about 10 seconds and fetch this request again to see when it will be ready. */
	status?: string | null;
	invitation?: AvalaraCertExpressInvitationModel | null;
};

/** A certificate attribute can be thought of as a feature or flag that is applied to a certificate. A single certificate can be linked to zero, one, or many certificate attributes. The full list of attributes can be obtained by calling the `ListCertificateAttributes` API. */
export type AvalaraCertificateAttributeModel = {
	/** A unique ID number representing this certificate attribute. */
	id?: number | null;
	/** A friendly readable name for this certificate attribute. */
	name?: string | null;
	/** A full help text description of the certificate attribute. */
	description?: string | null;
	/** This value is true if this is a system-defined certificate attribute. System-defined attributes cannot be modified or deleted on the CertCapture website. */
	isSystemCode?: boolean | null;
};

export type AvalaraCertificateAttributeModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraCertificateAttributeModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** The reason the certificate is invalid. */
export type AvalaraCertificateInvalidReasonModel = {
	/** The unique ID of this invalid reason. */
	id?: number | null;
	/** The name of this certificate invalid reason. */
	name?: string | null;
	/** A description of the certificate invalid reason. */
	description?: string | null;
	/** This value is `true` if the invalid reason is a system code. */
	systemCode?: boolean | null;
};

/** A job associated with a certificate. Used as both the input shape on certificate POST/PUT (only `id` and the nested Avalara.AvaTax.AccountServices.Models.v2.CertificateJobModel.phases ids are required to link existing jobs/phases/tasks to the certificate) and the response shape on certificate… */
export type AvalaraCertificateJobModel = {
	/** Indicates whether this job was explicitly linked to the certificate. Populated by CertCapture on GET responses; ignored on POST/PUT. */
	isExplicit?: boolean | null;
	/** Indicates whether this is a direct association. Populated by CertCapture on GET responses; ignored on POST/PUT. */
	isDirect?: boolean | null;
	/** The unique ID of this job. Required on POST/PUT to link an existing job to the certificate. */
	id?: number | null;
	/** The name of this job. Populated by CertCapture on GET responses; ignored on POST/PUT (the job is identified by Avalara.AvaTax.AccountServices.Models.v2.CertificateJobModel.id). */
	name?: string | null;
	/** The job number. Populated by CertCapture on GET responses; ignored on POST/PUT (the job is identified by Avalara.AvaTax.AccountServices.Models.v2.CertificateJobModel.id). */
	jobNumber?: string | null;
	/** The name of the exposure zone associated with this job. Populated by CertCapture on GET responses; ignored on POST/PUT. */
	exposureZoneName?: string | null;
	/** The nested list of phases for this job (each phase containing its own tasks). On GET, populated by CertCapture only when `$include=jobs.phases` or `$include=jobs.tasks` is requested; null otherwise. On POST/PUT, supply the phase / task `id` values to link them to the certificate alongside the job. */
	phases?: Array<AvalaraJobPhaseModel> | null;
};

/** Represents a valid jurisdiction that can be linked to a certificate. This model is returned by the `ListJurisdictions` API, which lists the jurisdictions that are valid for a given exposure zone and exemption tax code. The returned jurisdictions can then be used to add valid jurisdictions to a… */
export type AvalaraCertificateJurisdictionListModel = {
	/** The code identifying the jurisdiction. */
	code?: string | null;
	/** The name of the jurisdiction. */
	name?: string | null;
	/** The type of the jurisdiction (e.g., Special, State, County, City). */
	type?: string | null;
	/** The region (for example, the two-letter state or province abbreviation) where this jurisdiction applies. */
	region?: string | null;
	/** The ISO country code for this jurisdiction. */
	country?: string | null;
	/** The customer usage type (entity use code) associated with this jurisdiction. */
	customerUsageType?: string | null;
};

export type AvalaraCertificateJurisdictionListModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraCertificateJurisdictionListModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents a jurisdiction associated with a certificate. A certificate can be linked to one or more jurisdictions indicating the tax authority regions where the certificate applies. */
export type AvalaraCertificateJurisdictionModel = {
	/** Unique ID number */
	id?: number | null;
	/** The type of the jurisdiction (e.g., State, County, City). */
	type?: string | null;
	/** The name of the jurisdiction. */
	name?: string | null;
	/** The FIPS code or identifier for the jurisdiction. */
	code?: string | null;
	/** Whether sales-tax exemption applies for this jurisdiction. Default `true`. Set `false` to opt the jurisdiction out of the sales-tax validator while keeping any `taxTypeMappings` rows in scope. */
	isSalesTaxApplicable?: boolean | null;
	/** List of multi-tax mapping rows attached to this jurisdiction. Each row references a TPS tax-type / sub-tax-type combination sourced from `GET /v2/tax-types`. */
	taxTypeMappings?: Array<AvalaraCertificateJurisdictionTaxMappingModel> | null;
};

/** Represents one multi-tax mapping row attached to a certificate jurisdiction. Each row references a TPS tax-type / sub-tax-type combination that the certificate is exempt for. */
export type AvalaraCertificateJurisdictionTaxMappingModel = {
	/** Unique ID number of this mapping row. */
	id?: number | null;
	/** TPS surrogate identifier for the tax type. */
	taxTypeId?: number | null;
	/** TPS label for the tax type (e.g. `"Automotive"`). */
	taxType?: string | null;
	/** TPS surrogate identifier for the sub-tax type. */
	subTaxTypeId?: number | null;
	/** TPS label for the sub-tax type. */
	subTaxType?: string | null;
	/** TPS `taxTypeMappingId`. Used as the diff key on PUT. */
	sourceMappingId?: number | null;
};

/** The certificate log for a customer. This is exposed in the URL's `$includes`. */
export type AvalaraCertificateLogModel = {
	/** The unique ID number of this log entry. */
	id?: number | null;
	/** The unique ID number of this certificate. */
	certificateId?: number | null;
	/** The name of this account. */
	account?: string | null;
	/** The log entry description. */
	entry?: string | null;
	/** The date/time when this certificate log was created. */
	created?: string | null;
};

/** A certificate is a document stored in either AvaTax Exemptions or CertCapture. The certificate document can contain information about a customer's eligibility for exemption from sales or use taxes based on criteria you specify when you store the certificate. To view or manage your certificates… */
export type AvalaraCertificateModel = {
	/** The unique ID number of this certificate. */
	id?: number | null;
	/** The unique ID number of the AvaTax company that recorded this certificate. */
	companyId?: number | null;
	/** The date when this certificate was signed. */
	signedDate?: string | null;
	/** Expiration date when this certificate will no longer be valid. */
	expirationDate?: string | null;
	/** File name for the image of this certificate. When creating a certificate, if you do not upload a PDF or JPG image, you must specify the filename of the certificate as it is tracked in your repository. To create a certificate, you must provide one of the following fields: either a `filename`, a… */
	filename?: string | null;
	/** The name of the file as it was originally uploaded by the customer, when available. This is read-only and is null for certificates that were not uploaded with a captured original file name. */
	originalFilename?: string | null;
	/** This value is true if there exists scanned PDF copy of this certificate or the PDF version of the form that the customer filled via the CertCapture wizard on S3 bucket. */
	documentExists?: boolean | null;
	/** True if this certificate is marked as valid. A valid certificate can be considered for exemption purposes. When a certificate is marked invalid, it will no longer be considered when calculating exemption for a customer. */
	valid?: boolean | null;
	/** This value is true if the certificate has gone through the certificate validation process. For more information on the certificate validation process, please see the Avalara Help Center. */
	verified?: boolean | null;
	/** If this certificate provides exemption from transactional taxes, what percentage of the transaction is considered exempt? For a fully exempt certificate, this percentage should be 100. */
	exemptPercentage?: number | null;
	/** This value is true if this certificate is a single (or standalone) certificate. This value is set during the audit stage of the certificate validation process. */
	isSingleCertificate?: boolean | null;
	/** Indicates the tax number passed in for the certificate. */
	exemptionNumber?: string | null;
	validatedExemptionReason?: AvalaraExemptionReasonModel | null;
	exemptionReason?: AvalaraExemptionReasonModel | null;
	/** The status of the certificate. Possible values for status COMPLETE,PENDING,PENDING-FUTURE,PENDING-MULTI,PENDING-SINGLE,REVOKED */
	status?: string | null;
	/** The status of the certificate as displayed on https://exemptions.avalara.com. The values in `CertificateEcmStatus` include all the possible status values. */
	ecmStatus?: string | null;
	/** The date/time when this record was created. */
	createdDate?: string | null;
	/** The date/time when this record was last modified. */
	modifiedDate?: string | null;
	/** The tax number type for the certificate. For example, `FEIN`, `Social Security Number`, or `Employer Identification Number`. */
	taxNumberType?: string | null;
	/** Description of business for the certificate. For example, `Retail trade`, `Professional services`, or `Construction`. */
	businessNumberType?: string | null;
	/** The number of pages contained within this certificate. */
	pageCount?: number | null;
	/** A list of customers to which this certificate applies. You can fetch this data by specifying `$include=customers` when calling a certificate fetch API. */
	customers?: Array<AvalaraCustomerModel> | null;
	/** A list of purchase order numbers that are valid for use with this certificate. If this certificate is applicable for all purchase order numbers, this field will be empty. You can fetch this data by specifying `$include=po_numbers` when calling a certificate fetch API. */
	poNumbers?: Array<AvalaraPoNumberModel> | null;
	exposureZone?: AvalaraExposureZoneModel | null;
	/** The name of the exposure zone where this certificate is valid. This is a computed property for filtering purposes. */
	exposureZoneName?: string | null;
	/** A list of jurisdictions associated with this certificate, indicating the tax authority regions where the certificate applies. A certificate can have one or more jurisdictions. You can fetch this data by specifying `$include=jurisdictions` when calling a certificate fetch API. This collection… */
	jurisdictions?: Array<AvalaraCertificateJurisdictionModel> | null;
	/** A list of certificate attributes that apply to this certificate. You can fetch this data by specifying `$include=attributes` when calling a certificate fetch API. */
	attributes?: Array<AvalaraCertificateAttributeModel> | null;
	/** A list of update histories for this certificate. You can fetch this data by specifying `$include=histories` when calling a certificate fetch API. */
	histories?: Array<AvalaraHistoryModel> | null;
	/** The jobs (and their phases / tasks) associated with this certificate. On POST / PUT: supply the `id` of each existing job — and optionally nested phase / task `id`s — to link them to this certificate. All other fields on each entry (`name`, `jobNumber`, `isExplicit`, etc.) are server-computed… */
	jobs?: Array<AvalaraCertificateJobModel> | null;
	/** A list of logs for this certificate. You can fetch this data by specifying `$include=logs` when calling a certificate fetch API. */
	logs?: Array<AvalaraCertificateLogModel> | null;
	/** For a certificate with an invalid status, this lists the reasons why the certificate is invalid. You can fetch this data by specifying `$include=invalid_reasons` when calling a certificate fetch API. */
	invalidReasons?: Array<AvalaraCertificateInvalidReasonModel> | null;
	/** A list of custom defined fields for this certificate. You can fetch this data by specifying `$include=custom_fields` when calling a certificate fetch API. */
	customFields?: Array<AvalaraCustomFieldModel> | null;
	/** The product exemption categories this certificate is limited to. When this list is not empty, the certificate is only exempt for transaction lines whose tax code belongs to one of these categories. An empty list means the certificate is not limited to any category. You can fetch this data by… */
	productExemptionCategories?: Array<AvalaraCertificateProductExemptionCategoryModel> | null;
	/** The unique ID number of current AvaTax Exemption Certificate that refers this certificate. */
	ecmsId?: number | null;
	/** The status of current AvaTax Exemption Certificate that refers to this certificate. */
	ecmsStatus?: string | null;
	/** This field is available for input only. To retrieve the image after creation, use the `DownloadCertificateImage` API. When creating a certificate, you may optionally provide a PDF image in Base64 URLEncoded format. PDFs are automatically parsed into individual page JPG images and can be… */
	pdf?: string | null;
	/** This field is available for input only. To retrieve the image after creation, use the `DownloadCertificateImage` API. When creating a certificate, you may optionally provide a list of JPG images, one per page, in Base64 URLEncoded format. These JPG images are automatically combined into a single… */
	pages?: Array<string> | null;
};

export type AvalaraCertificateModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraCertificateModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** A product exemption category groups the tax codes an exemption certificate can be limited to. A certificate limited to one or more categories is only exempt for transaction lines whose tax code belongs to one of those categories. Categories are configured in the exemption certificate management… */
export type AvalaraCertificateProductExemptionCategoryModel = {
	/** The name of the product exemption category. Names are matched exactly. */
	name?: string | null;
	/** The tax codes covered by this product exemption category. Ignored when creating or updating a certificate. */
	taxCodes?: Array<AvalaraCertificateProductExemptionTaxCodeModel> | null;
};

export type AvalaraCertificateProductExemptionCategoryModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraCertificateProductExemptionCategoryModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** A tax code covered by a product exemption category. Read-only: ignored when sent on certificate create / update. */
export type AvalaraCertificateProductExemptionTaxCodeModel = {
	/** A unique ID number representing this tax code within the product exemption category. */
	id?: number | null;
	/** The tax code. */
	taxCode?: string | null;
};

/** Represents one TPS sub-tax-type node nested under a Avalara.AvaTax.AccountServices.Models.v2.CertificateTaxTypeModel. */
export type AvalaraCertificateTaxSubTypeModel = {
	/** TPS label for the sub-tax type. */
	subTaxType?: string | null;
	/** TPS surrogate identifier for the sub-tax type. */
	subTaxTypeId?: number | null;
	/** TPS source mapping identifier for this (tax_type, sub_tax_type) pair. Round-trips into `CertificateJurisdictionTaxMappingModel.sourceMappingId` on POST/PUT certificates and is the diff key the CertCapture API uses to reconcile PUT updates. */
	sourceMappingId?: number | null;
	/** Jurisdictions in which the (tax_type, sub_tax_type) pair is registered. */
	jurisdictions?: Array<AvalaraCertificateTaxTypeJurisdictionModel> | null;
};

/** Represents one TPS-Nexus jurisdiction node nested under a Avalara.AvaTax.AccountServices.Models.v2.CertificateTaxSubTypeModel. */
export type AvalaraCertificateTaxTypeJurisdictionModel = {
	/** ISO-2 country code (e.g. `"US"`). */
	country?: string | null;
	/** Region code within the country (e.g. two-letter state abbreviation). */
	region?: string | null;
	/** Jurisdiction type (e.g. `"State"`, `"County"`, `"City"`). */
	type?: string | null;
	/** FIPS-style jurisdiction code. */
	code?: string | null;
	/** Human-readable name of the jurisdiction. */
	name?: string | null;
	/** Short display name. */
	shortName?: string | null;
};

/** Represents one TPS tax-type node returned by the `ListCertificateTaxTypes` API. The pair (`taxType`, `taxTypeId`) is what the caller uses to populate `taxTypeMappings` on a certificate jurisdiction. */
export type AvalaraCertificateTaxTypeModel = {
	/** TPS label for the tax type (e.g. `"Automotive"`). */
	taxType?: string | null;
	/** TPS surrogate identifier for the tax type. */
	taxTypeId?: number | null;
	/** ISO-2 country code (e.g. `"US"`). */
	country?: string | null;
	/** Sub-tax-type details under this tax type. */
	taxSubTypeDetails?: Array<AvalaraCertificateTaxSubTypeModel> | null;
};

export type AvalaraCertificateTaxTypeModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraCertificateTaxTypeModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents a classification for a given item. */
export type AvalaraClassificationModel = {
	/** The unique ID of the classification. */
	id?: number | null;
	/** The product code of an item in a given system. */
	productCode?: string | null;
	/** The system code in which the product belongs. */
	systemCode?: string | null;
	/** The country where the product belongs. */
	country?: string | null;
	/** If there is an premium classification justification present for this classification */
	isPremium?: boolean | null;
};

/** usage of system defined parameters. */
export type AvalaraClassificationParameterUsageMapModel = {
	/** The unique ID number of this property. */
	id?: number | null;
	/** The id of the parameter. */
	parameterId?: number | null;
	/** tax type group id for the classification parameter usage item. */
	taxTypeGroupId?: string | null;
	/** This defines if the parameter is recommended ,optional or mandatory */
	visibility?: string | null;
	/** The type of parameter as determined by its application, e.g. Product, Transaction, Calculated */
	attributeType?: string | null;
	/** The sub-type of parameter as determined by its application. */
	attributeSubType?: string | null;
	/** The name of the property. To use this property, add a field on the `parameters` object of a [CreateTransaction](https://developer.avalara.com/api-reference/avatax/rest/v2/methods/Transactions/CreateTransaction/) call. */
	name?: string | null;
	/** The data type of the property. */
	dataType?: string | null;
	/** Help text to be shown to the user when they are filling out this parameter. Help text may include HTML links to additional content with more information about a parameter. */
	helpText?: string | null;
	/** Label that helps the user to identify a parameter */
	label?: string | null;
	/** A help url that provides more information about the parameter */
	helpUrl?: string | null;
	/** If the parameter is of enumeration data type, then this list will be populated with all of the possible enumeration values. */
	values?: Array<string> | null;
	/** The unit of measurement type of the parameter */
	measurementType?: string | null;
};

export type AvalaraClassificationParameterUsageMapModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraClassificationParameterUsageMapModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents a physical location used in exemption certificate management. */
export type AvalaraClerkLocationModel = {
	/** Unique identifier for the location. */
	id?: number | null;
	/** Display name of the location. */
	name?: string | null;
	/** Code used to reference this location. */
	code?: string | null;
	/** Primary street address of the location. */
	addressLine1?: string | null;
	/** Additional address details (e.g., suite, building). */
	addressLine2?: string | null;
	/** City in which the location is situated. */
	city?: string | null;
	/** Postal or ZIP code of the location. */
	zip?: string | null;
	/** A unique ID number that represents this state, region, or province. */
	stateId?: number | null;
	/** The state, region, or province name as known in US English. */
	stateName?: string | null;
	/** The abbreviated two or three character ISO 3166 state, province, or region code. */
	stateInitials?: string | null;
	/** The unique ID number of this country as defined in Avalara's certificate management system. */
	countryId?: number | null;
	/** The name of this country in US English. */
	countryName?: string | null;
	/** The three-character ISO 3166 code for this country. */
	countryInitials?: string | null;
	/** id of the client (client_id) */
	clientId?: number | null;
	/** name of the client */
	clientName?: string | null;
	/** The Avalara AvaTax™ CompanyId this client maps to. */
	avataxCompanyId?: string | null;
};

export type AvalaraClerkLocationModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraClerkLocationModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Encloses communication certificate details */
export type AvalaraCommunicationCertificateResponse = {
	/** Certificate Id */
	id?: number | null;
	/** Certificate effective date */
	effectiveDate?: string | null;
	/** Certificate expiration date */
	expirationDate?: string | null;
	/** Certificate exemption reason */
	exemptionReason?: string | null;
	/** Certificate exemption region */
	exemptionRegion?: string | null;
	/** Certificate tax number */
	taxNumber?: string | null;
	/** Certificate status */
	certificateStatus?: string | null;
	/** Customers which have this certificate */
	customers?: Array<AvalaraCommunicationCustomerResponse> | null;
	/** Tax details of this certificate */
	exemptions?: Array<AvalaraCommunicationTaxTypeResponse> | null;
};

/** Encloses count and model value details */
export type AvalaraCommunicationCertificateResponsePage = {
	/** Count of records */
	count?: number | null;
	/** Requested model list */
	value?: Array<AvalaraCommunicationCertificateResponse> | null;
};

/** Encloses communication certificate customer */
export type AvalaraCommunicationCustomerResponse = {
	/** Customer Id */
	id?: number | null;
	/** Customer number */
	customerNumber?: string | null;
	/** Customer name */
	name?: string | null;
};

/** Encloses Communication exemption designator details */
export type AvalaraCommunicationExemptionDesignatorResponse = {
	/** Communication category Id */
	id?: number | null;
	/** Tax category */
	type?: string | null;
	/** Communication category name */
	name?: string | null;
};

/** Encloses communication location details */
export type AvalaraCommunicationLocationResponse = {
	/** Communication tax country */
	country?: string | null;
	/** Communication tax state */
	state?: string | null;
	/** Communication tax County */
	county?: string | null;
	/** Communication tax city */
	city?: string | null;
};

/** Encloses communication tax type details */
export type AvalaraCommunicationTaxTypeResponse = {
	location?: AvalaraCommunicationLocationResponse | null;
	exemptionDesignator?: AvalaraCommunicationExemptionDesignatorResponse | null;
	/** Communication scope */
	scope?: Array<string> | null;
	/** Communication domain */
	domain?: string | null;
};

/** Represents a transaction/service type pair for telecommunications tax */
export type AvalaraCommunicationsTSPairModel = {
	/** The numeric Id of the transaction type. */
	transactionTypeId?: number | null;
	/** The numeric Id of the service type. */
	serviceTypeId?: number | null;
	/** The name of the transaction type. */
	'AvaTax.Communications.TransactionType'?: string | null;
	/** The name of the service type. */
	'AvaTax.Communications.ServiceType'?: string | null;
	/** The description of the transaction/service type pair. */
	description?: string | null;
	/** List of the parameters (among Charge, Minutes and Lines) that will be used for calculation for this T/S pair. */
	requiredParameters?: Array<string> | null;
};

export type AvalaraCommunicationsTSPairModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraCommunicationsTSPairModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents information about a type of telecommunications transaction */
export type AvalaraCommunicationsTransactionTypeModel = {
	/** The numeric Id of the transaction type. */
	transactionTypeId?: number | null;
	/** The name of the transaction type. */
	'AvaTax.Communications.TransactionType'?: string | null;
};

export type AvalaraCommunicationsTransactionTypeModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraCommunicationsTransactionTypeModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents one configuration setting for this company */
export type AvalaraCompanyConfigurationModel = {
	/** The unique ID number of the account to which this setting applies */
	companyId?: number | null;
	/** The category of the configuration setting. Avalara-defined categories include `AddressServiceConfig` and `TaxServiceConfig`. Customer-defined categories begin with `X-`. */
	category?: string | null;
	/** The name of the configuration setting */
	name?: string | null;
	/** The current value of the configuration setting */
	value?: string | null;
	/** The date when this record was created. */
	createdDate?: string | null;
	/** The User ID of the user who created this record. */
	createdUserId?: number | null;
	/** The date/time when this record was last modified. */
	modifiedDate?: string | null;
	/** The user ID of the user who last modified this record. */
	modifiedUserId?: number | null;
};

/** A company-distance-threshold model indicates the distance between a company and the taxing borders of various countries. Distance thresholds are necessary to correctly calculate some value-added taxes. Distance thresholds only apply to sales of goods in certain countries. A distance threshold is… */
export type AvalaraCompanyDistanceThresholdModel = {
	/** A unique ID number representing this distance threshold object. */
	id?: number | null;
	/** The ID number of the company that defined this distance threshold. */
	companyId?: number | null;
	/** The origin country for this threshold. This field supports many different country identifiers: * Two character ISO 3166 codes * Three character ISO 3166 codes * Fully spelled out names of the country in ISO supported languages * Common alternative spellings for many countries For a full list of… */
	originCountry?: string | null;
	/** The destination country for this threshold. This field supports many different country identifiers: * Two character ISO 3166 codes * Three character ISO 3166 codes * Fully spelled out names of the country in ISO supported languages * Common alternative spellings for many countries For a full… */
	destinationCountry?: string | null;
	/** For distance threshold values that change over time, this is the earliest date for which this distance threshold is valid. If null, this distance threshold is valid for all dates earlier than the `endDate` field. */
	effDate?: string | null;
	/** For distance threshold values that change over time, this is the latest date for which this distance threshold is valid. If null, this distance threshold is valid for all dates later than the `effDate` field. */
	endDate?: string | null;
	/** True if your tax professional has determined that the value-added tax distance threshold is exceeded for this pair of countries. If you set this value to `false`, your value added taxes will be calculated using the origin country. Otherwise, value added taxes will be calculated on the… */
	thresholdExceeded?: boolean | null;
	/** Indicates the distance threshold type. This value can be either `Sale` or `Purchase`. */
	type?: string | null;
};

export type AvalaraCompanyDistanceThresholdModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraCompanyDistanceThresholdModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** A company or business entity. */
export type AvalaraCompanyModel = {
	/** The unique ID number of this company. */
	id?: number | null;
	/** The unique ID number of the account this company belongs to. */
	accountId?: number | null;
	/** If this company is fully owned by another company, this is the unique identity of the parent company. */
	parentCompanyId?: number | null;
	/** If this company files Streamlined Sales Tax, this is the PID of this company as defined by the Streamlined Sales Tax governing board. */
	sstPid?: string | null;
	/** A unique code that references this company within your account. */
	companyCode?: string | null;
	/** The name of this company, as shown to customers. */
	name?: string | null;
	/** This flag is true if this company is the default company for this account. Only one company may be set as the default. */
	isDefault?: boolean | null;
	/** If set, this is the unique ID number of the default location for this company. */
	defaultLocationId?: number | null;
	/** This flag indicates whether tax activity can occur for this company. Set this flag to true to permit the company to process transactions. */
	isActive?: boolean | null;
	/** For United States companies, this field contains your Taxpayer Identification Number. This is a nine digit number that is usually called an EIN for an Employer Identification Number if this company is a corporation, or SSN for a Social Security Number if this company is a person. This value is… */
	taxpayerIdNumber?: string | null;
	/** Set this field to true if the taxPayerIdNumber is a FEIN. */
	isFein?: boolean | null;
	/** Set this flag to true to give this company its own unique tax profile. If this flag is true, this company will have its own Nexus, TaxRule, TaxCode, and Item definitions. If this flag is false, this company will inherit all profile values from its parent. */
	hasProfile?: boolean | null;
	/** Set this flag to true if this company must file its own tax returns. For users who have Returns enabled, this flag turns on monthly Worksheet generation for the company. */
	isReportingEntity?: boolean | null;
	/** If this company participates in Streamlined Sales Tax, this is the date when the company joined the SST program. */
	sstEffectiveDate?: string | null;
	/** The two character ISO-3166 country code of the default country for this company. */
	defaultCountry?: string | null;
	/** This is the three character ISO-4217 currency code of the default currency used by this company. */
	baseCurrencyCode?: string | null;
	/** Indicates whether this company prefers to round amounts at the document level or line level. */
	roundingLevelId?: string | null;
	/** Set this value to true to receive warnings in API calls via SOAP. */
	warningsEnabled?: boolean | null;
	/** Set this flag to true to indicate that this company is a test company. If you have Returns enabled, Test companies will not file tax returns and can be used for validation purposes. */
	isTest?: boolean | null;
	/** Used to apply tax detail dependency at a jurisdiction level. */
	taxDependencyLevelId?: string | null;
	/** Set this value to true to indicate that you are still working to finish configuring this company. While this value is true, no tax reporting will occur and the company will not be usable for transactions. */
	inProgress?: boolean | null;
	/** Business Identification No */
	businessIdentificationNo?: string | null;
	/** The date when this record was created. */
	createdDate?: string | null;
	/** The User ID of the user who created this record. */
	createdUserId?: number | null;
	/** The date/time when this record was last modified. */
	modifiedDate?: string | null;
	/** The user ID of the user who last modified this record. */
	modifiedUserId?: number | null;
	/** Optional: A list of contacts defined for this company. To fetch this list, add the query string `?$include=Contacts` to your URL. When calling `CreateCompany`, you may provide a list of objects in this element and they will be created alongside the company. The `UpdateCompany` API does not… */
	contacts?: Array<AvalaraContactModel> | null;
	/** Optional: A list of items defined for this company. To fetch this list, add the query string `?$include=Items` to your URL. When calling `CreateCompany`, you may provide a list of objects in this element and they will be created alongside the company. The `UpdateCompany` API does not permit… */
	items?: Array<AvalaraItemModel> | null;
	/** Optional: A list of locations defined for this company. To fetch this list, add the query string `?$include=Locations` to your URL. When calling `CreateCompany`, you may provide a list of objects in this element and they will be created alongside the company. The `UpdateCompany` API does not… */
	locations?: Array<AvalaraLocationModel> | null;
	/** Optional: A list of nexus defined for this company. To fetch this list, add the query string `?$include=Nexus` to your URL. When calling `CreateCompany`, you may provide a list of objects in this element and they will be created alongside the company. The `UpdateCompany` API does not permit… */
	nexus?: Array<AvalaraNexusModel> | null;
	/** Optional: A list of settings defined for this company. To fetch this list, add the query string `?$include=Settings` to your URL. When calling `CreateCompany`, you may provide a list of objects in this element and they will be created alongside the company. The `UpdateCompany` API does not… */
	settings?: Array<AvalaraSettingModel> | null;
	/** Optional: A list of tax codes defined for this company. To fetch this list, add the query string `?$include=TaxCodes` to your URL. When calling `CreateCompany`, you may provide a list of objects in this element and they will be created alongside the company. The `UpdateCompany` API does not… */
	taxCodes?: Array<AvalaraTaxCodeModel> | null;
	/** Optional: A list of tax rules defined for this company. To fetch this list, add the query string `?$include=TaxRules` to your URL. When calling `CreateCompany`, you may provide a list of objects in this element and they will be created alongside the company. The `UpdateCompany` API does not… */
	taxRules?: Array<AvalaraTaxRuleModel> | null;
	/** Optional: A list of UPCs defined for this company. To fetch this list, add the query string `?$include=UPCs` to your URL. When calling `CreateCompany`, you may provide a list of objects in this element and they will be created alongside the company. The `UpdateCompany` API does not permit… */
	upcs?: Array<AvalaraUPCModel> | null;
	/** Optional: A list of non reporting child companies associated with this company. To fetch this list, add the query string `?$include=NonReportingChildren` to your URL. */
	nonReportingChildCompanies?: Array<AvalaraCompanyModel> | null;
	/** DEPRECATED - Date: 9/15/2017, Version: 17.10, Message: Please use the `ListCertificates` API. */
	exemptCerts?: Array<AvalaraEcmsModel> | null;
	/** The unique identifier of the mini-one-stop-shop used for Value Added Tax (VAT) processing. */
	mossId?: string | null;
	/** The country code of the mini-one-stop-shop used for Value Added Tax (VAT) processing. */
	mossCountry?: string | null;
	/** The parameters of a company */
	parameters?: Array<AvalaraCompanyParameterDetailModel> | null;
	/** The customers and suppliers of a company */
	supplierandcustomers?: Array<AvalaraCustomerSupplierModel> | null;
	/** A boolean flag to identify if the company is deleted */
	isDeleted?: boolean | null;
	/** A boolean flag to identify if the company saves advanced rules after calculation. */
	isAdvSave?: boolean | null;
	/** The url of the company. */
	companyUrl?: string | null;
	/** The description of the company. */
	companyDescription?: string | null;
};

export type AvalaraCompanyModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraCompanyModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents a parameter associated with a company. */
export type AvalaraCompanyParameterDetailModel = {
	/** Identifier for company parameter */
	id?: number | null;
	/** CompanyId associated with the parameter */
	companyId?: number | null;
	/** The parameter's name */
	name?: string | null;
	/** The value of the parameter */
	value?: string | null;
	/** The unit of measurement code for the parameter */
	unit?: string | null;
	/** The date when this record was created. */
	createdDate?: string | null;
	/** The User ID of the user who created this record. */
	createdUserId?: number | null;
	/** The date when this record was last modified. */
	modifiedDate?: string | null;
	/** The User ID of the user who last modified this record. */
	modifiedUserId?: number | null;
};

export type AvalaraCompanyParameterDetailModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraCompanyParameterDetailModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

export type AvalaraCompanyUserDefinedFieldModel = {
	/** The id of the datasource. */
	id?: number | null;
	/** The id of the company to which the datasource belongs to. */
	companyId?: number | null;
	/** The extractor/connector id. */
	name?: string | null;
	/** The unique ID number of this connection. */
	friendlyName?: string | null;
	/** The unique ID number of this connection. */
	dataType?: string | null;
	/** The scope of the user-defined field: Document, Line, or Detail. */
	userDefinedFieldType?: string | null;
	/** The User ID of the user who created this record. */
	createdUserId?: number | null;
	/** The date when this record was created. */
	createdDate?: string | null;
	/** The user ID of the user who last modified this record. */
	modifiedUserId?: number | null;
	/** The date/time when this record was last modified. */
	modifiedDate?: string | null;
};

export type AvalaraCompanyUserDefinedFieldModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraCompanyUserDefinedFieldModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Model for RateOption. */
export type AvalaraComplianceRateOptionModel = {
	/** The name of the Jurisdiction */
	jurisName?: string | null;
	/** The Group Code */
	groupCode?: string | null;
	/** The id of the tax region. */
	taxRegionId?: number | null;
	/** The name of the tax region. */
	taxRegionName?: string | null;
	/** The report level. */
	reportLevel?: string | null;
	/** The Tax Type Code. */
	taxTypeCode?: string | null;
	/** The name of the Tax Type Code. */
	taxTypeCodeName?: string | null;
	/** The Sub Type Code. */
	taxSubTypeCode?: string | null;
	/** The name of Sub Type. */
	taxSubTypeCodeName?: string | null;
	/** The rate type of the rate. */
	rateTypeCode?: string | null;
	/** The rate type description. */
	rateTypeCodeName?: string | null;
	/** The Stack Rate */
	stackRate?: number | null;
	/** The Component Rate */
	componentRate?: number | null;
	/** The id of the tax authority. */
	taxAuthorityId?: number | null;
	/** City */
	cityName?: string | null;
	/** County */
	countyName?: string | null;
	/** Effective Date */
	effDate?: string | null;
	/** End date */
	endDate?: string | null;
};

export type AvalaraComplianceRateOptionModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraComplianceRateOptionModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** A flattened model for State Config. */
export type AvalaraComplianceStateConfigModel = {
	/** The Id of the StateConfig. */
	stateConfigId?: number | null;
	/** The Effective Date */
	effDate?: string | null;
	/** The End Date */
	endDate?: string | null;
	/** Has Boundary */
	hasBoundary?: boolean | null;
	/** Has Rates */
	hasRates?: boolean | null;
	/** Is Local Admin */
	isLocalAdmin?: boolean | null;
	/** Is Local Nexus */
	isLocalNexus?: boolean | null;
	/** IsSerState */
	isSerState?: boolean | null;
	/** Min Boundary LevelId */
	minBoundaryLevelId?: number | null;
	/** Sst Status Id */
	sstStatusId?: number | null;
	/** Short name of State. */
	state?: string | null;
	/** StateFips */
	stateFips?: string | null;
	/** The name of the State. */
	stateName?: string | null;
	/** Boundary Table BaseName */
	boundaryTableBaseName?: string | null;
	/** STJCount */
	stjCount?: number | null;
	/** TsState Id */
	tsStateId?: string | null;
	/** The name of the country. */
	country?: string | null;
	/** IsJaasEnabled */
	isJaasEnabled?: boolean | null;
	/** The name of the country. */
	hasSSTBoundary?: boolean | null;
	/** The name of the country. */
	modifiedDate?: string | null;
};

export type AvalaraComplianceStateConfigModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraComplianceStateConfigModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** A contact person for a company. */
export type AvalaraContactModel = {
	/** The unique ID number of this contact. */
	id?: number | null;
	/** The unique ID number of the company to which this contact belongs. */
	companyId?: number | null;
	/** A unique code for this contact which is unique throughout company. */
	contactCode?: string | null;
	/** The first or given name of this contact. */
	firstName?: string | null;
	/** The middle name of this contact. */
	middleName?: string | null;
	/** The last or family name of this contact. */
	lastName?: string | null;
	/** Professional title of this contact. */
	title?: string | null;
	/** The first line of the postal mailing address of this contact. */
	line1?: string | null;
	/** The second line of the postal mailing address of this contact. */
	line2?: string | null;
	/** The third line of the postal mailing address of this contact. */
	line3?: string | null;
	/** The city of the postal mailing address of this contact. */
	city?: string | null;
	/** Name or ISO 3166 code identifying the region within the country. This field supports many different region identifiers: * Two and three character ISO 3166 region codes * Fully spelled out names of the region in ISO supported languages * Common alternative spellings for many regions For a full… */
	region?: string | null;
	/** The postal code or zip code of the postal mailing address of this contact. */
	postalCode?: string | null;
	/** Name or ISO 3166 code identifying the country. This field supports many different country identifiers: * Two character ISO 3166 codes * Three character ISO 3166 codes * Fully spelled out names of the country in ISO supported languages * Common alternative spellings for many countries For a full… */
	country?: string | null;
	/** The email address of this contact. */
	email?: string | null;
	/** The main phone number for this contact. */
	phone?: string | null;
	/** The mobile phone number for this contact. */
	mobile?: string | null;
	/** The facsimile phone number for this contact. */
	fax?: string | null;
	/** The date when this record was created. */
	createdDate?: string | null;
	/** The User ID of the user who created this record. */
	createdUserId?: number | null;
	/** The date/time when this record was last modified. */
	modifiedDate?: string | null;
	/** The user ID of the user who last modified this record. */
	modifiedUserId?: number | null;
};

export type AvalaraContactModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraContactModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Model to represent the system */
export type AvalaraContext = {
	/** Unique id of the system */
	id?: string | null;
	/** System name */
	system?: string | null;
};

/** Coordinate Info */
export type AvalaraCoordinateInfo = {
	/** Latitude */
	latitude?: number | null;
	/** Longitude */
	longitude?: number | null;
};

/** Represents a bulk upload response model. */
export type AvalaraCostCenterBulkUploadOutputModel = {
	/** Count of processed objects */
	total?: number | null;
	/** Dictionary of object and respective list of errors */
	failed?: Array<AvalaraCostCenterUploadErrorModel> | null;
};

/** Cost Center Response Model */
export type AvalaraCostCenterSuccessResponseModel = {
	/** The Cost center Id */
	costCenterId?: number | null;
	/** CompanyId to which the cost center belongs */
	companyId?: number | null;
	meta?: AvalaraTaxProfileMetaDataModel | null;
	/** The Entity Use Code */
	entityUseCode?: string | null;
	/** Effective from Date */
	effectiveDate?: string | null;
	/** End Date */
	endDate?: string | null;
	defaultItem?: AvalaraInt64TaxProfileObjectReferenceModel | null;
	/** The Cost center Name */
	costCenterCode?: string | null;
};

export type AvalaraCostCenterSuccessResponseModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraCostCenterSuccessResponseModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents a costCenter upload error model. */
export type AvalaraCostCenterUploadErrorModel = {
	/** Row index of a costCenter */
	rowIndex?: number | null;
	/** Cost Center name */
	costCenterCode?: string | null;
	/** List of errors for against given costCenter name */
	errors?: Array<string> | null;
};

/** Represents the Country coefficients model, using which tax rules rates can be modified dynamically for CB transaciotns while applying tax rules in order to reduce the variance for all the transactions at country level. */
export type AvalaraCountryCoefficientsEntity = {
	/** CoefficientsId */
	coefficientsId?: number | null;
	/** AccountId */
	accountId?: number | null;
	/** The CompanyId of company for which coefficient will be applied. */
	companyId?: number | null;
	/** The country for which coefficient will be applied. */
	country?: string | null;
	/** Value by which rates need to be altered while calculating taxes. */
	coefficient?: number | null;
	/** TaxSubTypeId */
	taxSubTypeId?: string | null;
	/** CurrencyCode */
	currencyCode?: string | null;
	/** UnitOfBasisId */
	unitOfBasisId?: number | null;
	/** IsApplicable Flag that is being used to mark the effectiveness of the specific entry for the particular date. */
	isApplicable?: boolean | null;
	/** ModifiedDate */
	modifiedDate?: string | null;
	/** StartDate */
	startDate?: string | null;
	endDate?: string | null;
	/** ModifiedUserId. To track the user by which the records have been modified in the past. This will allow us to track the historical changes made to particular record. */
	modifiedUserId?: number | null;
	/** StartDate */
	createdDate?: string | null;
	/** CreatedUserId. To track the user who created the record at first place */
	createdUserId?: number | null;
};

export type AvalaraCountryCoefficientsEntityFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraCountryCoefficientsEntity> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents the coefficient, using which tax rules rates can be modified dynamically while applying tax rules in order to reduce the variance for all the transactions at country level. Avalara supports a few different types of tax rules. For information about tax rule types, see… */
export type AvalaraCountryCoefficientsResponseModel = {
	/** Total Number of Country Coefficients records inserted/updated. */
	count?: number | null;
	/** Message */
	message?: string | null;
};

/** Defines a country as known to Avalara's certificate management system. */
export type AvalaraCountryModel = {
	/** The unique ID number of this country as defined in Avalara's certificate management system. */
	id?: number | null;
	/** The name of this country in US English. */
	name?: string | null;
	/** The three-character ISO 3166 code for this country. */
	initials?: string | null;
	/** The two-character ISO 3166 code for this country. */
	abbreviation?: string | null;
};

/** The CoverLetter model represents a message sent along with an invitation to use CertExpress to upload certificates. An invitation allows customers to use CertExpress to upload their exemption certificates directly; this cover letter explains why the invitation was sent. */
export type AvalaraCoverLetterModel = {
	/** A unique ID number representing a cover letter sent with a CertExpress invitation. */
	id?: number | null;
	/** The unique ID number of the AvaTax company that received this certificate. */
	companyId?: number | null;
	/** The title used when sending the cover letter. */
	title?: string | null;
	/** The subject message used when sending the cover letter via email. */
	subject?: string | null;
	/** A full description of the cover letter's contents and message. */
	description?: string | null;
	/** The date when this record was created. */
	createdDate?: string | null;
	/** The date/time when this record was last modified. */
	modifiedDate?: string | null;
	/** Is this cover letter active */
	active?: boolean | null;
	/** How many pages this cover letter encompasses */
	pageCount?: number | null;
	/** The file name of the cover letter template */
	templateFilename?: string | null;
	/** The version number of the template */
	version?: number | null;
};

export type AvalaraCoverLetterModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraCoverLetterModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents a create advanced rules batch response model. */
export type AvalaraCreateAdvancedRulesBatchResponseModel = {
	/** The unique ID number of this batch. */
	id?: number | null;
	/** Any optional flags provided for this batch */
	options?: string | null;
	/** The user-friendly readable name for this batch. */
	name?: string | null;
	/** The Account ID number of the account that owns this batch. */
	accountId?: number | null;
	/** The Company ID number of the company that owns this batch. */
	companyId?: number | null;
	/** This batch's current processing status */
	status?: string | null;
	/** The date/time when this batch started processing */
	startedDate?: string | null;
	/** The number of records in this batch; determined by the server */
	recordCount?: number | null;
	/** The current record being processed */
	currentRecord?: number | null;
	/** The date/time when this batch was completely processed */
	completedDate?: string | null;
	/** The date when this record was created. */
	createdDate?: string | null;
	/** The User ID of the user who created this record. */
	createdUserId?: number | null;
	/** The date/time when this record was last modified. */
	modifiedDate?: string | null;
	/** The user ID of the user who last modified this record. */
	modifiedUserId?: number | null;
	/** The list of files contained in this batch. */
	files?: Array<AvalaraBatchFileModel> | null;
};

/** Represents a create Custom Rules import batch response model. */
export type AvalaraCreateCustomRulesBatchResponseModel = {
	/** The unique ID number of this batch. */
	id?: number | null;
	/** Any optional flags provided for this batch */
	options?: string | null;
	/** The user-friendly readable name for this batch. */
	name?: string | null;
	/** The Account ID number of the account that owns this batch. */
	accountId?: number | null;
	/** The Company ID number of the company that owns this batch. */
	companyId?: number | null;
	/** This batch's current processing status */
	status?: string | null;
	/** The date/time when this batch started processing */
	startedDate?: string | null;
	/** The number of records in this batch; determined by the server */
	recordCount?: number | null;
	/** The current record being processed */
	currentRecord?: number | null;
	/** The date/time when this batch was completely processed */
	completedDate?: string | null;
	/** The date when this record was created. */
	createdDate?: string | null;
	/** The User ID of the user who created this record. */
	createdUserId?: number | null;
	/** The date/time when this record was last modified. */
	modifiedDate?: string | null;
	/** The user ID of the user who last modified this record. */
	modifiedUserId?: number | null;
	/** The list of files contained in this batch. */
	files?: Array<AvalaraBatchFileModel> | null;
};

/** Represents a create item import batch response model. */
export type AvalaraCreateItemImportBatchResponseModel = {
	/** The unique ID number of this batch. */
	id?: number | null;
	/** Any optional flags provided for this batch */
	options?: string | null;
	/** The user-friendly readable name for this batch. */
	name?: string | null;
	/** The Account ID number of the account that owns this batch. */
	accountId?: number | null;
	/** The Company ID number of the company that owns this batch. */
	companyId?: number | null;
	/** This batch's current processing status */
	status?: string | null;
	/** The date/time when this batch started processing */
	startedDate?: string | null;
	/** The number of records in this batch; determined by the server */
	recordCount?: number | null;
	/** The current record being processed */
	currentRecord?: number | null;
	/** The date/time when this batch was completely processed */
	completedDate?: string | null;
	/** The date when this record was created. */
	createdDate?: string | null;
	/** The User ID of the user who created this record. */
	createdUserId?: number | null;
	/** The date/time when this record was last modified. */
	modifiedDate?: string | null;
	/** The user ID of the user who last modified this record. */
	modifiedUserId?: number | null;
	/** The list of files contained in this batch. */
	files?: Array<AvalaraBatchFileModel> | null;
};

/** A MultiDocument transaction represents a sale or purchase that occurred between more than two companies. A traditional transaction requires exactly two parties: a seller and a buyer. MultiDocument transactions can involve a marketplace of vendors, each of which contributes some portion of the… */
export type AvalaraCreateMultiDocumentModel = {
	/** The transaction code of the MultiDocument transaction. All individual transactions within this MultiDocument object will have this code as a prefix. If you leave the `code` field blank, a GUID will be assigned. */
	code?: string | null;
	/** Lines that will appear on the invoice. For a MultiDocument transaction, each line may represent a different company or reporting location code. AvaTax will separate this MultiDocument transaction object into many different transactions, one for each pair of legal entities, so that each legal… */
	lines?: Array<AvalaraMultiDocumentLineItemModel> | null;
	/** Set this value to true to allow this API call to adjust the MultiDocument model if one already exists. If you omit this field, or if the value is `null`, you will receive an error if you try to create two MultiDocument objects with the same `code`. */
	allowAdjust?: boolean | null;
	/** Specifies the type of document to create. A document type ending with `Invoice` is a permanent transaction that will be recorded in AvaTax. A document type ending with `Order` is a temporary estimate that will not be preserved. If you omit this value, the API will assume you want to create a… */
	type?: string | null;
	/** Company Code - Specify the code of the company creating this transaction here. If you leave this value null, your account's default company will be used instead. */
	companyCode?: string | null;
	/** Transaction Date - The date on the invoice, purchase order, etc. AvaTax accepts date values in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format and stores the date as `yyyy-MM-dd`. By default, this date will be used to calculate the tax rates for the transaction. If you want to use a… */
	date?: string | null;
	/** Salesperson Code - The client application salesperson reference code. */
	salespersonCode?: string | null;
	/** Customer Code - The client application customer reference code. Note: This field is case sensitive. To have exemption certificates apply, this value should be the same as the one passed to create a customer. */
	customerCode?: string | null;
	/** DEPRECATED - Date: 10/16/2017, Version: 17.11, Message: Please use entityUseCode instead. Customer Usage Type - The client application customer or usage type. */
	customerUsageType?: string | null;
	/** Entity Use Code - The client application customer or usage type. For a list of available usage types, use [ListEntityUseCodes](https://developer.avalara.com/api-reference/avatax/rest/v2/methods/Definitions/ListEntityUseCodes/) API. */
	entityUseCode?: string | null;
	/** Discount - The discount amount to apply to the document. This value will be applied only to lines that have the `discounted` flag set to true. If no lines have `discounted` set to true, this discount cannot be applied. */
	discount?: number | null;
	/** Purchase Order Number for this document. This is required for single use exemption certificates to match the order and invoice with the certificate. */
	purchaseOrderNo?: string | null;
	/** Exemption Number for this document. If you specify an exemption number for this document, this document will be considered exempt, and you may be asked to provide proof of this exemption certificate in the event that you are asked by an auditor to verify your exemptions. Note: This is same as… */
	exemptionNo?: string | null;
	addresses?: AvalaraAddressesModel | null;
	/** Special parameters for this transaction. To get a full list of available parameters, please use the [ListParameters](https://developer.avalara.com/api-reference/avatax/rest/v2/methods/Definitions/ListParameters/) endpoint. */
	parameters?: Array<AvalaraTransactionParameterModel> | null;
	/** Custom user fields/flex fields for this transaction. */
	userDefinedFields?: Array<AvalaraTransactionUserDefinedFieldModel> | null;
	/** Customer-provided Reference Code with information about this transaction. This field could be used to reference the original document for a return invoice, or for any other reference purpose. */
	referenceCode?: string | null;
	/** Sets the sale location code (Outlet ID) for reporting this document to the tax authority. This value is used by Avalara Managed Returns to group documents together by reporting locations for tax authorities that require location-based reporting. */
	reportingLocationCode?: string | null;
	/** Causes the document to be committed if true. This option is only applicable for invoice document types, not orders. */
	commit?: boolean | null;
	/** BatchCode for batch operations. */
	batchCode?: string | null;
	taxOverride?: AvalaraTaxOverrideModel | null;
	taxReconciliation?: AvalaraTaxReconciliationModel | null;
	/** The three-character ISO 4217 currency code representing the ‘invoice currency’ (the currency the transaction was invoiced in). If this is different than the currency the tax liability needs to be reported in, you’ll also need to provide the `exchangeRateCurrencyCode` and the `exchangeRate` for… */
	currencyCode?: string | null;
	/** Specifies whether the tax calculation is handled Local, Remote, or Automatic (default). This only applies when using an AvaLocal server. */
	serviceMode?: string | null;
	/** The currency exchange rate from the invoice currency (`currencyCode`) to the reporting currency (`exchangeRateCurrencyCode`). This only needs to be set if the invoice currency and the reporting currency are different. It defaults to 1.0. */
	exchangeRate?: number | null;
	/** Effective date of the exchange rate. */
	exchangeRateEffectiveDate?: string | null;
	/** The three-character ISO 4217 currency code representing the ‘reporting currency’ (the currency the transaction’s tax liability needs to be reported in). You can leave this blank if the invoice currency provided in the `currencyCode` field is also the reporting currency. */
	exchangeRateCurrencyCode?: string | null;
	/** Sets the Point of Sale Lane Code sent by the User for this document. */
	posLaneCode?: string | null;
	/** VAT business identification number for the customer for this transaction. This number will be used for all lines in the transaction, except for those lines where you have defined a different business identification number. If you specify a VAT business identification number for the customer in… */
	businessIdentificationNo?: string | null;
	/** Specifies if the transaction should have value-added and cross-border taxes calculated with the seller as the importer of record. Some taxes only apply if the seller is the importer of record for a product. In cases where companies are working together to ship products, there may be mutual… */
	isSellerImporterOfRecord?: boolean | null;
	/** User-supplied description for this transaction. */
	description?: string | null;
	/** User-supplied email address relevant for this transaction. */
	email?: string | null;
	/** If the user wishes to request additional debug information from this transaction, specify a level higher than `normal`. */
	debugLevel?: string | null;
	/** The name of the supplier / exporter / seller. For sales doctype enter the name of your own company for which you are reporting. For purchases doctype enter the name of the supplier you have purchased from. */
	customerSupplierName?: string | null;
	/** Vendor name for accounts payable transactions when no active ECM vendor exists. */
	vendorName?: string | null;
	/** The Id of the datasource from which this transaction originated. This value will be overridden by the system to take the datasource Id from the call header. */
	dataSourceId?: number | null;
	/** Delivery Terms (or Incoterms) refer to agreed-upon conditions between a buyer and a seller for the delivery of goods. They are three-letter trade terms that describe the practical arrangements for the delivery of goods from sellers to buyers and set out the obligations, costs, and risks between… */
	deliveryTerms?: string | null;
};

/** Represents a create transaction batch response model. */
export type AvalaraCreateTransactionBatchResponseModel = {
	/** The unique ID number of this batch. */
	id?: number | null;
	/** Any optional flags provided for this batch */
	options?: string | null;
	/** The user-friendly readable name for this batch. */
	name?: string | null;
	/** The Account ID number of the account that owns this batch. */
	accountId?: number | null;
	/** The Company ID number of the company that owns this batch. */
	companyId?: number | null;
	/** This batch's current processing status */
	status?: string | null;
	/** The date/time when this batch started processing */
	startedDate?: string | null;
	/** The number of records in this batch; determined by the server */
	recordCount?: number | null;
	/** The current record being processed */
	currentRecord?: number | null;
	/** The date/time when this batch was completely processed */
	completedDate?: string | null;
	/** The date when this record was created. */
	createdDate?: string | null;
	/** The User ID of the user who created this record. */
	createdUserId?: number | null;
	/** The date/time when this record was last modified. */
	modifiedDate?: string | null;
	/** The user ID of the user who last modified this record. */
	modifiedUserId?: number | null;
	/** The list of files contained in this batch. */
	files?: Array<AvalaraBatchFileModel> | null;
};

/** Create a transaction */
export type AvalaraCreateTransactionModel = {
	/** The internal reference code used by the client application. This is used for operations such as Get, Adjust, Settle, and Void. If you leave the transaction code blank, a GUID will be assigned to each transaction. */
	code?: string | null;
	/** A list of line items that will appear on this transaction. */
	lines?: Array<AvalaraLineItemModel> | null;
	/** Specifies the type of document to create. A document type ending with `Invoice` is a permanent transaction that will be recorded in AvaTax. A document type ending with `Order` is a temporary estimate that will not be preserved. If you omit this value, the API will assume you want to create a… */
	type?: string | null;
	/** Company Code - Specify the code of the company creating this transaction here. If you leave this value null, your account's default company will be used instead. */
	companyCode?: string | null;
	/** Transaction Date - The date on the invoice, purchase order, etc. AvaTax accepts date values in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format and stores the date as `yyyy-MM-dd`. By default, this date will be used to calculate the tax rates for the transaction. If you want to use a… */
	date?: string | null;
	/** Salesperson Code - The client application salesperson reference code. */
	salespersonCode?: string | null;
	/** Customer Code - The client application customer reference code. Note: This field is case sensitive. To have exemption certificates apply, this value should be the same as the one passed to create a customer. */
	customerCode?: string | null;
	/** DEPRECATED - Date: 10/16/2017, Version: 17.11, Message: Please use entityUseCode instead. Customer Usage Type - The client application customer or usage type. */
	customerUsageType?: string | null;
	/** Entity Use Code - The client application customer or usage type. For a list of available usage types, use [ListEntityUseCodes](https://developer.avalara.com/api-reference/avatax/rest/v2/methods/Definitions/ListEntityUseCodes/) API. */
	entityUseCode?: string | null;
	/** Discount - The discount amount to apply to the document. This value will be applied only to lines that have the `discounted` flag set to true. If no lines have `discounted` set to true, this discount cannot be applied. */
	discount?: number | null;
	/** Purchase Order Number for this document. This is required for single use exemption certificates to match the order and invoice with the certificate. */
	purchaseOrderNo?: string | null;
	/** Exemption Number for this document. If you specify an exemption number for this document, this document will be considered exempt, and you may be asked to provide proof of this exemption certificate in the event that you are asked by an auditor to verify your exemptions. Note: This is same as… */
	exemptionNo?: string | null;
	addresses?: AvalaraAddressesModel | null;
	/** Special parameters for this transaction. To get a full list of available parameters, please use the [ListParameters](https://developer.avalara.com/api-reference/avatax/rest/v2/methods/Definitions/ListParameters/) endpoint. */
	parameters?: Array<AvalaraTransactionParameterModel> | null;
	/** Custom user fields/flex fields for this transaction. */
	userDefinedFields?: Array<AvalaraTransactionUserDefinedFieldModel> | null;
	/** Customer-provided Reference Code with information about this transaction. This field could be used to reference the original document for a return invoice, or for any other reference purpose. */
	referenceCode?: string | null;
	/** Sets the sale location code (Outlet ID) for reporting this document to the tax authority. This value is used by Avalara Managed Returns to group documents together by reporting locations for tax authorities that require location-based reporting. */
	reportingLocationCode?: string | null;
	/** Causes the document to be committed if true. This option is only applicable for invoice document types, not orders. */
	commit?: boolean | null;
	/** BatchCode for batch operations. */
	batchCode?: string | null;
	taxOverride?: AvalaraTaxOverrideModel | null;
	taxReconciliation?: AvalaraTaxReconciliationModel | null;
	/** The three-character ISO 4217 currency code representing the ‘invoice currency’ (the currency the transaction was invoiced in). If this is different than the currency the tax liability needs to be reported in, you’ll also need to provide the `exchangeRateCurrencyCode` and the `exchangeRate` for… */
	currencyCode?: string | null;
	/** Specifies whether the tax calculation is handled Local, Remote, or Automatic (default). This only applies when using an AvaLocal server. */
	serviceMode?: string | null;
	/** The currency exchange rate from the invoice currency (`currencyCode`) to the reporting currency (`exchangeRateCurrencyCode`). This only needs to be set if the invoice currency and the reporting currency are different. It defaults to 1.0. */
	exchangeRate?: number | null;
	/** Effective date of the exchange rate. */
	exchangeRateEffectiveDate?: string | null;
	/** The three-character ISO 4217 currency code representing the ‘reporting currency’ (the currency the transaction’s tax liability needs to be reported in). You can leave this blank if the invoice currency provided in the `currencyCode` field is also the reporting currency. */
	exchangeRateCurrencyCode?: string | null;
	/** Sets the Point of Sale Lane Code sent by the User for this document. */
	posLaneCode?: string | null;
	/** VAT business identification number for the customer for this transaction. This number will be used for all lines in the transaction, except for those lines where you have defined a different business identification number. If you specify a VAT business identification number for the customer in… */
	businessIdentificationNo?: string | null;
	/** Specifies if the transaction should have value-added and cross-border taxes calculated with the seller as the importer of record. Some taxes only apply if the seller is the importer of record for a product. In cases where companies are working together to ship products, there may be mutual… */
	isSellerImporterOfRecord?: boolean | null;
	/** User-supplied description for this transaction. */
	description?: string | null;
	/** User-supplied email address relevant for this transaction. */
	email?: string | null;
	/** If the user wishes to request additional debug information from this transaction, specify a level higher than `normal`. */
	debugLevel?: string | null;
	/** The name of the supplier / exporter / seller. For sales doctype enter the name of your own company for which you are reporting. For purchases doctype enter the name of the supplier you have purchased from. */
	customerSupplierName?: string | null;
	/** Vendor name for accounts payable transactions when no active ECM vendor exists. */
	vendorName?: string | null;
	/** The Id of the datasource from which this transaction originated. This value will be overridden by the system to take the datasource Id from the call header. */
	dataSourceId?: number | null;
	/** Delivery Terms (or Incoterms) refer to agreed-upon conditions between a buyer and a seller for the delivery of goods. They are three-letter trade terms that describe the practical arrangements for the delivery of goods from sellers to buyers and set out the obligations, costs, and risks between… */
	deliveryTerms?: string | null;
};

/** Represents an ISO 4217 currency code used for designating the currency of a transaction. */
export type AvalaraCurrencyModel = {
	/** The ISO 4217 currency code for this currency. */
	code?: string | null;
	/** A friendly human-readable name representing this currency. */
	description?: string | null;
	/** The number of decimal digits to use when formatting a currency value for display. */
	decimalDigits?: number | null;
};

export type AvalaraCurrencyModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraCurrencyModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** An Avalara system default currency-rounding-rule. These describe the rounding behavior AvaTax applies to a currency when an account has no rule of its own, and are the set of currencies for which an account may create its own… */
export type AvalaraCurrencyRoundingRuleDefaultModel = {
	/** The three-character ISO 4217 currency code this default applies to, for example `INR`, `TWD`, or `JPY`. */
	currencyCode?: string | null;
	/** The number of decimal places tax is rounded to by default: `0` for the whole currency unit, or `2` for standard decimal cents. */
	precision?: number | null;
	/** The first tax date, inclusive, for which this default applies. */
	effDate?: string | null;
	/** The last tax date, inclusive, for which this default applies. */
	endDate?: string | null;
};

export type AvalaraCurrencyRoundingRuleDefaultModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraCurrencyRoundingRuleDefaultModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Customs / clearance fee from landed-cost Global Compliance quoting. */
export type AvalaraCustomClearanceFeeModel = {
	/** The name of the customs / clearance fee. */
	name?: string | null;
	/** The resolved customs / clearance fee value. */
	value?: string | null;
	/** The currency code for the customs / clearance fee value. */
	currencyCode?: string | null;
};

/** A custom field provides extra information about a customer or certificate. Custom fields are provided to permit you to store additional information about an exemption certificate or customer. They are available to support additional use cases beyond that supported directly by Avalara's exemption… */
export type AvalaraCustomFieldModel = {
	/** The unique ID of this custom field. */
	id?: number | null;
	/** The name of the custom field. */
	name?: string | null;
	/** The type of custom field. */
	type?: string | null;
	/** The possible values the custom field can have. */
	possibleValues?: string | null;
	/** This value is `true` if the custom field uses a data entry. */
	usesDataEntry?: boolean | null;
	/** Shows whether the custom field is required in data entry. */
	requiredInDataEntry?: boolean | null;
	/** The value of the custom field. */
	value?: string | null;
};

/** Represents the definition and schema of a Custom Rule component. */
export type AvalaraCustomRuleComponentDefinitionModel = {
	/** The primary type of the component, determining its role in the rule execution. This is typically one of the following: Condition, Action, or Variable. */
	type?: string | null;
	/** The specific subtype of the component, providing more detailed classification within the main type. For example, a Condition type might have subtypes like MatchCustomerCode, MatchProductCode, etc. The subtype determines the expected format of the data property. */
	subtype?: string | null;
	/** Display name of this component */
	name?: string | null;
	/** A description of the component's purpose and usage */
	description?: string | null;
	/** The JSON schema defining the component's configuration structure, as a string */
	dataSchema?: string | null;
	/** The execution steps in which the component is usable */
	validSteps?: Array<string> | null;
	/** Array of node subtypes which are required to be present when this node type is present */
	requires?: Array<string> | null;
};

export type AvalaraCustomRuleComponentDefinitionModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraCustomRuleComponentDefinitionModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents a component within a Custom Rule definition. Components define the logic and flow of a rule, and include condition nodes, action nodes, and rule-wide variables. */
export type AvalaraCustomRuleComponentOutputModel = {
	/** Unique identifier for the component. This ID is used to reference the component and establish connections between components via the 'next' property. */
	id?: string | null;
	/** The primary type of the component, determining its role in the rule execution. This is typically one of the following: Condition, Action, or Variable. */
	type?: string | null;
	/** The specific subtype of the component, which describes the specific behavior of the component within the main type. For example, MatchField is a subtype of Condition, and UpdateField is a subtype of Action. The subtype determines the expected format of the data property. */
	subtype?: string | null;
	/** Escaped JSON-formatted string containing the configuration data for the component. The structure of this data varies based on the component type and subtype. Use the `GetCustomRuleComponents` endpoint to retrieve the expected schema by subtype. */
	data?: string | null;
	/** Array of component IDs that represent the next components in the rule execution flow. This property defines the outgoing edges in the rule graph, allowing for conditional branching and sequential processing of components. */
	next?: Array<string> | null;
};

/** Represents the definition of a Custom Rule, which defines its execution flow. */
export type AvalaraCustomRuleDefinitionOutputModel = {
	/** Define fixed components with rule-wide scope. */
	variables?: Array<AvalaraCustomRuleComponentOutputModel> | null;
	/** Define components which make up the execution graph. The graph must be directed and acyclic. */
	nodes?: Array<AvalaraCustomRuleComponentOutputModel> | null;
};

/** Represents an enumeration value with title and value. */
export type AvalaraCustomRuleEnumValueModel = {
	/** The display title for the enum value. */
	title?: string | null;
	/** The actual enum value. */
	value?: string | null;
};

/** Identity of the user that produced an export, captured at request time. */
export type AvalaraCustomRuleExportUser = {
	/** Avalara UserId of the requester. */
	userId?: number | null;
	/** Username (login) of the requester. May be null if not available on the authenticated principal. */
	userName?: string | null;
};

/** Represents the a field available in the Custom Rules interface. */
export type AvalaraCustomRuleFieldDefinitionModel = {
	/** The internal name of the field. This is also the field's name as it appears in tokens. */
	name?: string | null;
	/** Formatted display or "nice" name of the field. */
	title?: string | null;
	/** A description of the field's usage and purpose. */
	description?: string | null;
	/** The category of the field; useful for filtering. */
	category?: string | null;
	documentLevel?: AvalaraCustomRuleFieldLevelDefinitionModel | null;
	lineLevel?: AvalaraCustomRuleFieldLevelDefinitionModel | null;
	detailLevel?: AvalaraCustomRuleFieldLevelDefinitionModel | null;
};

export type AvalaraCustomRuleFieldDefinitionModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraCustomRuleFieldDefinitionModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Information about a field at a specific "level" (Document or Line). */
export type AvalaraCustomRuleFieldLevelDefinitionModel = {
	/** The JSON type of the field. */
	type?: string | null;
	/** The internal expression type of the field. */
	expressionType?: string | null;
	/** Whether the field is deprecated or not. */
	deprecated?: boolean | null;
	/** Optional list of enumerated values. */
	anyOf?: Array<AvalaraCustomRuleEnumValueModel> | null;
	/** The execution steps in which the field is readable. */
	readSteps?: Array<string> | null;
	/** Whether the field is read-only. */
	readOnly?: boolean | null;
	/** The execution steps in which the field is writable. */
	writeSteps?: Array<string> | null;
	/** Whether the field is write-only. */
	writeOnly?: boolean | null;
};

/** Represents a tax rule that is generated or affected by a custom rule. This model mirrors the structure of a standard tax rule with relevant fields. */
export type AvalaraCustomRuleGeneratedTaxRuleModel = {
	/** The unique ID number of the company that owns this tax rule. */
	companyId?: number | null;
	/** For rules that apply to a specific tax code only, this specifies which tax code is affected by this rule. The `RateOverrideRule`, `BaseRule`, and `ExemptEntityRule` rule types can be applied to all tax codes. To make a rule that applies to all tax codes, leave both fields blank. The… */
	taxCode?: string | null;
	/** For U.S. tax rules, this is the state's Federal Information Processing Standard (FIPS) code. This field is required for rules that apply to specific jurisdictions in the United States. It is not required if you set the `isAllJuris` flag to true. */
	stateFIPS?: string | null;
	/** The name of the jurisdiction to which this tax rule applies. */
	jurisName?: string | null;
	/** The code of the jurisdiction to which this tax rule applies. */
	jurisCode?: string | null;
	/** The type of the jurisdiction to which this tax rule applies. Custom tax rules can apply to a specific jurisdiction or to all jurisdictions. To make a custom tax rule for US or Canada that applies to all jurisdictions of a specific type, see the `isAllJuris` field for more information. */
	jurisdictionTypeId?: string | null;
	/** Some tax type groups contain multiple different types of tax. To create a rule that affects only one type of tax within a tax type group, set this value to the code matching the specific tax type within that group. The custom tax rule will then only apply to taxes calculated for that specific… */
	taxTypeId?: string | null;
	/** Indicates the code of the tax type that applies to this rule. */
	taxTypeCode?: string | null;
	/** This type value determines the behavior of the tax rule. */
	taxRuleTypeId?: string | null;
	/** Indicates the code of the rate type that applies to this rule. If you specify a value in the rateTypeCode field, this rule will cause tax lines that are affected by the rule to change to a different rate type code. */
	rateTypeCode?: string | null;
	/** Allows you to make tax rules apply to lower jurisdictions. This feature is only available in the United States and Canada. * In the United States, this value can be used for rules written at the `State` jurisdictional level. If set to `true`, this rule will apply at the state level, county… */
	isAllJuris?: boolean | null;
	/** This field has different behavior based on the type of the tax rule. * For a product taxability rule, this value is either 1 or 0, indicating taxable or non-taxable. * For a rate override rule, this value is the corrected rate stored as a decimal, for example, a rate of 5% would be stored as… */
	value?: number | null;
	/** The maximum cap for the price of this item according to this rule. Any amount above this cap will not be subject to this rule. For example, if you must pay 5% of a product's value up to a maximum value of $1000, you would set the `cap` to `1000.00` and the `value` to `0.05`. */
	cap?: number | null;
	/** The per-unit threshold that must be met before this rule applies. For example, if your product is nontaxable unless it is above $100 per product, you would set the `threshold` value to `100`. In this case, the rate for the rule would apply to the entire amount above $100. You can also create… */
	threshold?: number | null;
	/** The first date at which this rule applies. If `null`, this rule will apply to all dates prior to the end date. */
	effectiveDate?: string | null;
	/** The last date for which this rule applies. If `null`, this rule will apply to all dates after the effective date. */
	endDate?: string | null;
	/** A friendly name for this tax rule. */
	description?: string | null;
	/** The entity use code to which this rule applies. */
	entityUseCode?: string | null;
	/** The sourcing types to which this rule applies. */
	sourcing?: string | null;
	/** For U.S. tax rules, this is the county's Federal Information Processing Standard (FIPS) code. This field is required for rules that apply to specific jurisdictions in the United States. It is not required if you set the `isAllJuris` flag to true. */
	countyFIPS?: string | null;
	/** Name or ISO 3166 code identifying the country where this rule will apply. This field supports many different country identifiers: * Two character ISO 3166 codes * Three character ISO 3166 codes * Fully spelled out names of the country in ISO supported languages * Common alternative spellings for… */
	country?: string | null;
	/** Name or ISO 3166 code identifying the region where this rule will apply. This field supports many different region identifiers: * Two and three character ISO 3166 region codes * Fully spelled out names of the region in ISO supported languages * Common alternative spellings for many regions */
	region?: string | null;
	/** This field has different behavior based on the type of rule. * For a product taxability rule, if the rule applies to an item, this value will override the tax type group of the original product. * For other rules, this value determines what tax type groups will be affected by the rule. */
	taxTypeGroup?: string | null;
	/** This field has different behavior based on the type of rule. * For a product taxability rule, if the rule applies to an item, this value will override the tax sub type of the original product. * For other rules, this value determines what tax sub types will be affected by the rule. */
	taxSubType?: string | null;
	/** The currency code to use for this rule. */
	currencyCode?: string | null;
	/** Supports custom options for your tax rule. */
	options?: string | null;
	/** The tariff code (HS Code) associated with this tax rule. On the TaxRuleModel, this must be converted to TaxRuleProductDetailModel. */
	tariffCode?: string | null;
	/** For tax rules that are calculated using units of measurement, this indicates the unit of measurement type used to calculate the amounts for this rule. */
	unitOfBasis?: string | null;
	/** For tax rules that are calculated using units of measurement which are neither per-currency nor dimensionless, this indicates the unit of measurement used when evaluating tax rates. For a list of units of measurement, use the [ListUnitsOfMeasurement… */
	uomId?: number | null;
};

/** A Custom Rule customizes AvaTax's default tax calculation to match a company's specific requirements. It is composed of modular conditions and actions that can adjust an item's taxability, tax base, and tax rate, modify transaction fields and addresses, allocate or split line items, update… */
export type AvalaraCustomRuleOutputModel = {
	/** Unique integer ID for this rule. */
	id?: number | null;
	definition?: AvalaraCustomRuleDefinitionOutputModel | null;
	/** The ID of the company this rule belongs to. */
	companyId?: number | null;
	/** The name of the rule. Must be unique within a company. */
	name?: string | null;
	/** Optional description of the rule. */
	description?: string | null;
	/** The first date at which this rule applies. Within each execution step, each rule executes in effective date order by default. Rules effective on the same date execute alphabetically based on their name. */
	effectiveDate?: string | null;
	/** The last date for which this rule applies. This must be on or after the effective date for the rule to be valid. */
	endDate?: string | null;
	/** Whether the rule is ever allowed to execute. */
	enabled?: boolean | null;
	/** Whether to continue the transaction if this rule fails. If set to `false`, a failure will cause the entire transaction to return an error. If set to `true`, a failure will only stop execution of this rule. */
	continueOnError?: boolean | null;
	/** Whether this is a draft rule. Draft rules are not executed on transactions by default. To execute a draft rule, it must be enabled and the `TestTransaction` endpoint must be used with appropriate settings. */
	isDraft?: boolean | null;
	/** Version number of the rule */
	version?: number | null;
	/** The date when the rule was created. */
	createdDate?: string | null;
	/** The ID of the user who created the rule. */
	createdUserId?: number | null;
	/** The date when the rule was last modified. */
	modifiedDate?: string | null;
	/** The ID of the user who last modified the rule. */
	modifiedUserId?: number | null;
};

/** Provides a unified, normalized summary of a custom rule, independent of its underlying type. It surfaces the common identifying and applicability fields - such as name, status, jurisdictions, tax types, and effective dates - so that a company's rules can be listed, filtered, and reviewed together. */
export type AvalaraCustomRuleSummaryModel = {
	/** The unique identifier for this custom rule. */
	id?: string | null;
	/** The company ID that the custom rule belongs to. */
	companyId?: number | null;
	/** The name of the custom rule. */
	name?: string | null;
	/** The status of the custom rule. */
	status?: string | null;
	/** The type of rule entity which this custom rule is. */
	type?: string | null;
	/** The subtypes (categories or actions) of the custom rule. */
	subtype?: Array<string> | null;
	/** The description of the subtypes of the custom rule. */
	subtypeDescription?: Array<string> | null;
	/** Name or ISO 3166 codes identifying the country or countries where this rule will apply. */
	country?: Array<string> | null;
	/** Name or ISO 3166 code identifying the region or regions where this rule will apply. */
	region?: Array<string> | null;
	/** The type(s) of the jurisdiction(s) to which this rule applies. */
	jurisdictionTypeId?: string | null;
	/** The name(s) of the jurisdiction(s) to which this rule applies. */
	jurisName?: Array<string> | null;
	/** The code(s) of the jurisdiction(s) to which this rule applies. */
	jurisCode?: Array<string> | null;
	/** For rules that apply to a specific tax code only, this specifies which tax code is affected by this rule. */
	taxCode?: Array<string> | null;
	/** Indicates the codes of the tax type that this rule applies to. */
	taxType?: Array<string> | null;
	/** Indicates the codes of the tax sub types that this rule applies to. */
	taxSubType?: Array<string> | null;
	/** Indicates the rate types that this rule applies to. */
	rateTypeCode?: Array<string> | null;
	/** The entity use code to which this rule applies. */
	entityUseCode?: Array<string> | null;
	/** The company location codes to which this rule is associated with. */
	companyLocationCode?: Array<string> | null;
	/** The index order of the rule's execution relative to other rules. Advanced Rules are numbered first (in their AvaTax-defined execution order), followed by Custom Rules (ordered by priority, then effective date, then name). Not applicable to Tax Rules. */
	order?: number | null;
	/** The execution position of the rule relative to tax calculation ("Before", "After", or "Both"). Only applicable to Advanced Rules; null for Custom Rules and Tax Rules. */
	executionPosition?: string | null;
	/** The first date at which this rule applies. If null, this rule will apply to all dates prior to the end date. */
	effectiveDate?: string | null;
	/** The last date for which this rule applies. If null, this rule will apply to all dates after the effective date. */
	endDate?: string | null;
	/** The date the rule was last modified. */
	modifiedDate?: string | null;
	/** The date the rule was created. */
	createdDate?: string | null;
	/** The rule entity data, which can be either a TaxRuleModel, a CustomRuleOutputModel, or an AdvancedRuleExecutionModel. */
	ruleEntity?: Record<string, AvalaraJsonValue> | null;
};

export type AvalaraCustomRuleSummaryModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraCustomRuleSummaryModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents a valid expression token in Custom Rules, i.e. the variables, delimited by double curly braces, that may be used when performing string manipulation or evaluating formulas within a Custom Rule. */
export type AvalaraCustomRuleTokenDefinitionModel = {
	/** Full contents of the token, including the prefix, but excluding functions. */
	token?: string | null;
	/** The type of the token before evaluation. Usually this corresponds to the prefix. */
	tokenType?: string | null;
	/** The type of the token after evaluation. */
	evaluatedType?: string | null;
	/** Filterable token category. */
	category?: string | null;
	/** Details about the token's purpose or usage. */
	description?: string | null;
};

export type AvalaraCustomRuleTokenDefinitionModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraCustomRuleTokenDefinitionModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents a single validation message for a custom rule. */
export type AvalaraCustomRuleValidationMessageModel = {
	/** The severity level of the message (error, warning, or info). */
	level?: string | null;
	/** The detailed message content. */
	message?: string | null;
	/** An optional reference indicating what part of the rule or configuration this message pertains to. This is usually a node identifier, but may be empty if the message is not related to a specific node. */
	refersTo?: string | null;
};

/** Represents a single step in the execution plan of a custom rule. */
export type AvalaraCustomRuleValidationPlanStepModel = {
	/** Describes which calculation phase this step executes in. Generally, this is one of the following steps, listed below in order of execution: - `OnRequest`: On the API request values, before document validation. - `AfterAddressValidation`: After addresses have been geo-coded / validated once. -… */
	step?: string | null;
	/** The order in which this step will be executed. */
	order?: number | null;
	/** A list of node identifiers that are part of this execution step, in the order they will be executed. These refer to specific conditions or actions. */
	nodes?: Array<string> | null;
};

/** Represents the complete validation result for a custom rule, including a summary, individual messages, an execution plan, and affected tax rules. */
export type AvalaraCustomRuleValidationResultModel = {
	summary?: AvalaraCustomRuleValidationSummaryModel | null;
	/** A list of detailed validation messages (errors, warnings, info). */
	messages?: Array<AvalaraCustomRuleValidationMessageModel> | null;
	/** A list of steps outlining the execution plan for the custom rule. This can help in understanding how the rule will be processed. */
	executionPlan?: Array<AvalaraCustomRuleValidationPlanStepModel> | null;
	/** A list of tax rules that would be generated or affected by this custom rule if it were saved. */
	taxRules?: Array<AvalaraCustomRuleGeneratedTaxRuleModel> | null;
	/** The list of lookup files used by this rule. */
	lookupFilesUsed?: Array<string> | null;
};

/** Represents a summary of the validation results for a custom rule. */
export type AvalaraCustomRuleValidationSummaryModel = {
	/** A high-level message describing the overall validation status. */
	message?: string | null;
	/** The total number of errors found during validation. */
	errorCount?: number | null;
	/** The total number of warnings found during validation. */
	warningCount?: number | null;
	/** The total number of informational messages generated during validation. */
	infoCount?: number | null;
	/** The total number of tax rules that would be generated or affected by this custom rule. */
	taxRuleCount?: number | null;
};

/** A portable export envelope containing the custom rules (tax rules, custom rules, and advanced rules) matched by an ExportCustomRules request. This envelope can be re-imported into another company or account using the CreateCustomRulesBatch endpoint. */
export type AvalaraCustomRulesExportModel = {
	/** The kind of export this payload represents (e.g. "CustomRulesExport"). */
	kind?: string | null;
	/** The schema version of the export payload. */
	schemaVersion?: string | null;
	/** The UTC timestamp when the rules were exported. */
	exportedAt?: string | null;
	exportedBy?: AvalaraCustomRuleExportUser | null;
	/** The account the rules were exported from. */
	sourceAccountId?: number | null;
	/** The company the rules were exported from. */
	sourceCompanyId?: number | null;
	/** The overall filter used to produce the export, if any. */
	filter?: string | null;
	/** The tax-rule-specific filter used to produce the export, if any. */
	taxRuleFilter?: string | null;
	/** The advanced-rule-specific filter used to produce the export, if any. */
	advancedRuleFilter?: string | null;
	/** The custom-rule-specific filter used to produce the export, if any. */
	customRuleFilter?: string | null;
	/** The order-by clause used to produce the export, if any. */
	orderBy?: string | null;
	/** The page size used when producing the export. */
	top?: number | null;
	/** The number of records skipped when producing the export. */
	skip?: number | null;
	/** The total number of rules contained in this payload. */
	totalCount?: number | null;
	/** The number of traditional tax rules contained in this payload. */
	taxRuleCount?: number | null;
	/** The number of custom rules contained in this payload. */
	customRuleCount?: number | null;
	/** The number of advanced rules contained in this payload. */
	advancedRuleCount?: number | null;
	/** The traditional tax rules matched by this export. */
	taxRules?: Array<AvalaraTaxRuleModel> | null;
	/** The custom (graph-based) rules matched by this export. */
	customRules?: Array<AvalaraCustomRuleOutputModel> | null;
	/** The advanced rules matched by this export. */
	advancedRules?: Array<AvalaraAdvancedRuleExecutionModel> | null;
};

/** A Customer's linked attribute denoting what features applied to the customer. A customer can be linked to multiple customer attributes and vice versa. */
export type AvalaraCustomerAttributeModel = {
	/** A unique ID number representing this attribute. */
	id?: number | null;
	/** A friendly readable name for this attribute. */
	name?: string | null;
	/** A full help text description of the attribute. */
	description?: string | null;
	/** This value is true if this is a system-defined attribute. System-defined attributes cannot be modified or deleted on the CertCapture website. */
	isSystemCode?: boolean | null;
	/** A flag denotes that future exemption certificate request won't be mailed to the customer */
	isNonDeliver?: boolean | null;
	/** A flag denotes that this attribute can't be removed/added to a customer record */
	isChangeable?: boolean | null;
};

export type AvalaraCustomerAttributeModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraCustomerAttributeModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents a customer to whom you sell products and/or services. */
export type AvalaraCustomerModel = {
	/** The unique ID number of this customer. */
	id?: number | null;
	/** The unique ID number of the AvaTax company that recorded this customer. */
	companyId?: number | null;
	/** The unique code identifying this customer. Must be unique within your company. This code should be used in the `customerCode` field of any call that creates or adjusts a transaction in order to ensure that all exemptions that apply to this customer are correctly considered. Note: This field is… */
	customerCode?: string | null;
	/** A customer-configurable alternate ID number for this customer. You may set this value to match any other system that would like to reference this customer record. */
	alternateId?: string | null;
	/** A friendly name identifying this customer. */
	name?: string | null;
	/** Indicates the "Attn:" component of the address for this customer, if this customer requires mailings to be shipped to the attention of a specific person or department name. */
	attnName?: string | null;
	/** First line of the street address of this customer. */
	line1?: string | null;
	/** Second line of the street address of this customer. */
	line2?: string | null;
	/** City component of the street address of this customer. */
	city?: string | null;
	/** Postal Code / Zip Code component of the address of this customer. */
	postalCode?: string | null;
	/** The main phone number for this customer. */
	phoneNumber?: string | null;
	/** The fax phone number for this customer, if any. */
	faxNumber?: string | null;
	/** The main email address for this customer. */
	emailAddress?: string | null;
	/** The name of the main contact person for this customer. */
	contactName?: string | null;
	/** Date when this customer last executed a transaction. */
	lastTransaction?: string | null;
	/** The date when this record was created. */
	createdDate?: string | null;
	/** The date/time when this record was last modified. */
	modifiedDate?: string | null;
	/** Name or ISO 3166 code identifying the country. This field supports many different country identifiers: * Two character ISO 3166 codes * Three character ISO 3166 codes * Fully spelled out names of the country in ISO supported languages * Common alternative spellings for many countries For a full… */
	country?: string | null;
	/** ISO 3166 code identifying the region within the country. Two and three character ISO 3166 region codes. This is a required field if the country is US or CA. For other countries, this is an optional field. For a full list of all supported codes, please see the Definitions API `ListRegions`. */
	region?: string | null;
	/** ISO 3166 code of the region, as recorded by CertCapture for the region in the `region` field. This value is set automatically and cannot be specified when creating or updating a customer. */
	isoCode?: string | null;
	/** True if this customer record is specifically used for bill-to purposes. */
	isBill?: boolean | null;
	/** True if this customer record is specifically used for ship-to purposes. */
	isShip?: boolean | null;
	/** For customers in the United States, this field is the federal taxpayer ID number. For businesses, this is a Federal Employer Identification Number. For individuals, this will be a Social Security Number. */
	taxpayerIdNumber?: string | null;
	/** A list of exemption certficates that apply to this customer. You can fetch this data by specifying `$include=certificates` when calling a customer fetch API. */
	certificates?: Array<AvalaraCertificateModel> | null;
	/** A list of custom fields defined on this customer. For more information about custom fields, see the [Avalara Help Center article about custom fields](https://help.avalara.com/0021_Avalara_CertCapture/All_About_CertCapture/Edit_or_Remove_Details_about_Customers). */
	customFields?: Array<AvalaraCustomFieldModel> | null;
	/** A list of exposure zones where you do business with this customer. To keep track of certificates that are needed for each customer, set this value to a list of all exposure zones where you sell products to this customer. You can find a list of exposure zones by calling `ListExposureZones`. This… */
	exposureZones?: Array<AvalaraExposureZoneModel> | null;
	/** A list of bill-to customer records that are connected to this ship-to customer. Customer records represent businesses or individuals who can provide exemption certificates. Some customers may have certificates that are linked to their shipping address or their billing address. To group these… */
	billTos?: Array<AvalaraCustomerModel> | null;
	/** A list of ship-to customer records that are connected to this bill-to customer. Customer records represent businesses or individuals who can provide exemption certificates. Some customers may have certificates that are linked to their shipping address or their billing address. To group these… */
	shipTos?: Array<AvalaraCustomerModel> | null;
	/** A list of attributes that apply to this customer. You can fetch this data by specifying `$include=attributes` when calling a customer fetch API. */
	attributes?: Array<AvalaraCustomerAttributeModel> | null;
	/** A list of active certificates with exemption reasons. */
	activeCertificates?: Array<AvalaraActiveCertificateModel> | null;
	/** A list of field update histories for this customer. */
	histories?: Array<AvalaraHistoryModel> | null;
	/** A list of logs for this customer. */
	logs?: Array<AvalaraCertificateLogModel> | null;
	/** A list of states where this customer ships to. */
	shipToStates?: Array<AvalaraStateModel> | null;
};

export type AvalaraCustomerModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraCustomerModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents a parameter associated with a company. */
export type AvalaraCustomerSupplierModel = {
	/** Identifier for company parameter */
	id?: number | null;
	/** CompanyId associated with the parameter */
	companyId?: number | null;
	/** CustomerCode */
	customerCode?: string | null;
};

/** Represents a customer with its country parameter information. This model combines CustomerSupplier and CustomerSupplierCountryParam data. */
export type AvalaraCustomerSupplierWithCountryParamModel = {
	/** Customer ID */
	customerId?: number | null;
	/** Customer Code */
	customerCode?: string | null;
	/** Company ID */
	companyId?: number | null;
	/** Customer Type ID (1=Customer, 2=Supplier) */
	customerTypeId?: number | null;
	/** Customer Supplier Country Parameter ID */
	customerSupplierCountryParamId?: number | null;
	/** Country code */
	country?: string | null;
	/** Whether the customer is established in this country */
	isEstablished?: boolean | null;
	/** Business Identification Number */
	businessIdentificationNo?: string | null;
	/** Whether registered through fiscal representative */
	isRegisteredThroughFiscalRep?: boolean | null;
	/** VAT number for the customer in this country */
	vatNumber?: string | null;
	/** Status of VAT number validation (0=NotValidated, 1=Valid, 2=Invalid, 3=Unverifiable, 4=ValidationError, 5=UnsupportedCountry) */
	vatNumberStatus?: number | null;
};

export type AvalaraCustomerSupplierWithCountryParamModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraCustomerSupplierWithCountryParamModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents a VAT Number record for a company. */
export type AvalaraCustomerVatNumberModel = {
	/** Unique identifier for the VAT number record */
	id?: number | null;
	/** Company ID associated with this VAT number */
	companyId?: number | null;
	/** VAT identification number */
	vatNumber?: string | null;
	/** User input business/company name */
	businessName?: string | null;
	/** ISO 2-character country code */
	country?: string | null;
	/** VAT number validation status: 0=NotValidated, 1=Valid, 2=Invalid, 3=Error */
	vatNumberStatus?: number | null;
	/** Registered business name from the validation service (VIES for EU/NI, ABR for Australia, GSTIN for India, Israel Tax Authority for Israel) */
	registeredBusinessName?: string | null;
	/** Business name comparison status: 0=NotValidated, 1=Valid, 2=Invalid, 3=Error */
	businessNameStatus?: number | null;
	/** Last validation timestamp */
	validationDate?: string | null;
	/** Validation scheme: 'VIES' for EU/NI VAT, 'ABN' for Australia, 'GSTIN' for India, 'ITA' for Israel. */
	validationSource?: string | null;
	/** Date/time when this record was created */
	createdDate?: string | null;
	/** Date/time when this record was last modified */
	modifiedDate?: string | null;
};

export type AvalaraCustomerVatNumberModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraCustomerVatNumberModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents a single data quality issue detected for an item during tax code recommendation. */
export type AvalaraDataQualityIssueModel = {
	/** The data quality issue code. For example: "DQ_MISSING_PRODUCT_ATTRIBUTES". */
	code?: string | null;
	/** A human-readable description of the data quality issue. May be null when no description is configured for the code. */
	description?: string | null;
};

/** Data source object */
export type AvalaraDataSourceModel = {
	/** The id of the datasource. */
	id?: number | null;
	/** The id of the company to which the datasource belongs to. */
	companyId?: number | null;
	/** The extractor/connector id. */
	source?: string | null;
	/** The unique ID number of this connection. */
	instance?: string | null;
	/** The connection using the connection_id is enabled. The customer is responsible to enable or disable. */
	isEnabled?: boolean | null;
	/** If all the information has been transferred from the extractor to the database. */
	isSynced?: boolean | null;
	/** True if this data source is authorized. */
	isAuthorized?: boolean | null;
	/** The date when the information was last synched. */
	lastSyncedDate?: string | null;
	/** The User ID of the user who created this record. */
	createdUserId?: number | null;
	/** The date when this record was created. */
	createdDate?: string | null;
	/** The user ID of the user who last modified this record. */
	modifiedUserId?: number | null;
	/** The date/time when this record was last modified. */
	modifiedDate?: string | null;
	/** The date when this record was deleted. */
	deletedDate?: string | null;
	/** Specifies whether transactions created by this data source needs to re-calculate tax or not */
	recalculate?: boolean | null;
	/** Specifies the name of the extractor */
	name?: string | null;
	/** Specifies any implementation-specific information along with the DataSource.This field has no internal meaning in AvaTax and is purely for the convenience of the DataSource API user */
	externalState?: string | null;
};

export type AvalaraDataSourceModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraDataSourceModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Model used for Domain control verification response */
export type AvalaraDcvCreationResponse = {
	/** Domain control verification is already exist or newly created */
	message?: string | null;
	dcvViewModel?: AvalaraDcvViewModel | null;
};

/** ViewModel to get Domain control verification */
export type AvalaraDcvViewModel = {
	/** Unique id of the Domain control verification */
	id?: string | null;
	/** Domain name for which Domain control verification record is created */
	domainName?: string | null;
	context?: AvalaraContext | null;
	/** Unique token for Domain control verification */
	token?: string | null;
	/** Status of the domain Verified/Pending/Cancelled */
	status?: string | null;
	/** Email id of the user who create Domain control verification */
	emailId?: string | null;
};

/** Use this object to provide an address and date range where your company does business. This address will be used to determine what jurisdictions you should declare nexus and calculate tax. */
export type AvalaraDeclareNexusByAddressModel = {
	/** The earliest date on which your company does business at this address. If you omit a value in this field, nexus will be declared at the earliest possible date for this jurisdiction. */
	effectiveDate?: string | null;
	/** The date on which your company stopped doing business at this address, or empty if your company has no plans to stop doing business at this address. */
	endDate?: string | null;
	/** The type group of nexus that this company is declaring Use [ListTaxTypeGroups](https://developer.avalara.com/api-reference/avatax/rest/v2/methods/Definitions/ListTaxTypeGroups/) API for a list of nexus tax type groups. This field is defined by Avalara. All Avalara-defined fields must match an… */
	taxTypeGroup?: string | null;
	/** The type of nexus that this company is declaring.Replaces NexusTypeId. Use [ListNexusTaxTypeGroups](https://developer.avalara.com/api-reference/avatax/rest/v2/methods/Definitions/ListNexusTaxTypeGroups/) API for a list of nexus tax type groups. This field is defined by Avalara. All… */
	nexusTaxTypeGroup?: string | null;
	/** First line of the street address */
	line1?: string | null;
	/** Specify the text case for the validated address result. If not specified, will return uppercase. */
	textCase?: string | null;
	/** Second line of the street address */
	line2?: string | null;
	/** Third line of the street address */
	line3?: string | null;
	/** City component of the address */
	city?: string | null;
	/** Name or ISO 3166 code identifying the region within the country. This field supports many different region identifiers: * Two and three character ISO 3166 region codes * Fully spelled out names of the region in ISO supported languages * Common alternative spellings for many regions For a full… */
	region?: string | null;
	/** Name or ISO 3166 code identifying the country. This field supports many different country identifiers: * Two character ISO 3166 codes * Three character ISO 3166 codes * Fully spelled out names of the country in ISO supported languages * Common alternative spellings for many countries For a full… */
	country?: string | null;
	/** Postal Code / Zip Code component of the address. */
	postalCode?: string | null;
	/** Geospatial latitude measurement, in Decimal Degrees floating point format. */
	latitude?: number | null;
	/** Geospatial longitude measurement, in Decimal Degrees floating point format. */
	longitude?: number | null;
};

/** Represents an ECMS record, used internally by AvaTax to track information about exemptions. */
export type AvalaraEcmsDetailModel = {
	/** Unique, system-assigned identifier of a ExemptCertDetail record. */
	exemptCertDetailId?: number | null;
	/** The calc_id associated with a certificate in CertCapture. */
	exemptCertId?: number | null;
	/** State FIPS */
	stateFips?: string | null;
	/** Name or ISO 3166 code identifying the region within the country. This field supports many different region identifiers: * Two and three character ISO 3166 region codes * Fully spelled out names of the region in ISO supported languages * Common alternative spellings for many regions For a full… */
	region?: string | null;
	/** The customer Tax Id Number (tax_number) associated with a certificate. This is same as exemptionNo in Transactions. */
	idNo?: string | null;
	/** Name or ISO 3166 code identifying the country. This field supports many different country identifiers: * Two character ISO 3166 codes * Three character ISO 3166 codes * Fully spelled out names of the country in ISO supported languages * Common alternative spellings for many countries For a full… */
	country?: string | null;
	/** End date of this exempt certificate */
	endDate?: string | null;
	/** The type of idNo (tax_number) associated with a certificate. Example: Driver's Licence Number, Permit Number. */
	idType?: string | null;
	/** Is the tax code list an exculsion list? */
	isTaxCodeListExclusionList?: number | null;
	/** optional: list of tax code associated with this exempt certificate detail */
	taxCodes?: Array<AvalaraEcmsDetailTaxCodeModel> | null;
};

export type AvalaraEcmsDetailTaxCodeModel = {
	/** Id of the exempt certificate detail tax code */
	exemptCertDetailTaxCodeId?: number | null;
	/** exempt certificate detail id */
	exemptCertDetailId?: number | null;
	/** tax code id */
	taxCodeId?: number | null;
};

/** Exempt certificate */
export type AvalaraEcmsModel = {
	/** The calc_id associated with a certificate in CertCapture. */
	exemptCertId?: number | null;
	/** Company ID */
	companyId?: number | null;
	/** Customer code */
	customerCode?: string | null;
	/** Customer name */
	customerName?: string | null;
	/** Address line 1 */
	address1?: string | null;
	/** Address line 2 */
	address2?: string | null;
	/** Address line 3 */
	address3?: string | null;
	/** City */
	city?: string | null;
	/** Name or ISO 3166 code identifying the region within the country. This field supports many different region identifiers: * Two and three character ISO 3166 region codes * Fully spelled out names of the region in ISO supported languages * Common alternative spellings for many regions For a full… */
	region?: string | null;
	/** Postal code / zip code */
	postalCode?: string | null;
	/** Name or ISO 3166 code identifying the country. This field supports many different country identifiers: * Two character ISO 3166 codes * Three character ISO 3166 codes * Fully spelled out names of the country in ISO supported languages * Common alternative spellings for many countries For a full… */
	country?: string | null;
	/** The type of exemption certificate. Permitted values are: Blanket and Single. */
	exemptCertTypeId?: string | null;
	/** Document Reference Number, in the case of single-use exemption certificates, the DocumentCode or PurchaseOrderNo to which the certificate should apply. */
	documentRefNo?: string | null;
	/** Business type the customer belongs to. */
	businessTypeId?: number | null;
	/** Other description for this business type */
	businessTypeOtherDescription?: string | null;
	/** Exempt reason associated with the certificate, coded by CustomerUsageType. Example: A - Federal Government. */
	exemptReasonId?: string | null;
	/** Other description for exempt reason i.e. Populated on if exemptReasonId is 'L' - Other. */
	exemptReasonOtherDescription?: string | null;
	/** Effective date for this exempt certificate */
	effectiveDate?: string | null;
	/** A list of applicable regions for this exempt certificate. To list more than one applicable region, separate the list of region codes with commas. */
	regionsApplicable?: string | null;
	/** Status for this exempt certificate */
	exemptCertStatusId?: string | null;
	/** Date when this exempt certificate was created */
	createdDate?: string | null;
	/** Date when last transaction with this exempt certificate happened */
	lastTransactionDate?: string | null;
	/** When this exempt certificate will expire */
	expiryDate?: string | null;
	/** User that creates the certificate */
	createdUserId?: number | null;
	/** Date when this exempt certificate was modified */
	modifiedDate?: string | null;
	/** Who modified this exempt certificate */
	modifiedUserId?: number | null;
	/** Name or ISO 3166 code identifying the country that issued this ECMS certificate. This field supports many different country identifiers: * Two character ISO 3166 codes * Three character ISO 3166 codes * Fully spelled out names of the country in ISO supported languages * Common alternative… */
	countryIssued?: string | null;
	/** If the certificate record was synced from an AvaTax Certs account(as opposed to being entered in ECMS directly), the unique AvaTax Certs identifier for the certificate record. Usually same as the Id of a Certificate. */
	avaCertId?: string | null;
	/** Review status for this exempt certificate */
	exemptCertReviewStatusId?: string | null;
	/** Exempt Cert details */
	details?: Array<AvalaraEcmsDetailModel> | null;
};

/** The economic nexus threshold statuses evaluated for a company. */
export type AvalaraEcoNexusThresholdsModel = {
	/** The unique ID number of the company to which these threshold statuses belong. */
	companyId?: number | null;
	/** The per-region threshold statuses for this company. Empty when no threshold status has been evaluated for the company. */
	states?: Array<AvalaraThresholdStateSummaryModel> | null;
	/** The UTC date and time when these threshold statuses were last updated. Omitted when the age of the data is not known. */
	lastRefreshedAt?: string | null;
};

/** Represents a code describing the intended use for a product that may affect its taxability */
export type AvalaraEntityUseCodeModel = {
	/** The Avalara-recognized entity use code for this definition */
	code?: string | null;
	/** The name of this entity use code */
	name?: string | null;
	/** Text describing the meaning of this use code */
	description?: string | null;
	/** A list of countries where this use code is valid */
	validCountries?: Array<string> | null;
};

export type AvalaraEntityUseCodeModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraEntityUseCodeModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

export type AvalaraErrorDetail = {
	code?: string | null;
	number?: number | null;
	message?: string | null;
	description?: string | null;
	faultCode?: string | null;
	faultSubCode?: string | null;
	helpLink?: string | null;
	refersTo?: string | null;
	severity?: string | null;
};

/** Encloses event message details */
export type AvalaraEventMessageResponse = {
	/** Message content */
	body?: string | null;
	/** A system-assigned message ID */
	messageId?: string | null;
	/** The receipt handle associated with the message to delete. */
	receiptHandle?: string | null;
};

export type AvalaraEventMessageResponseFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraEventMessageResponse> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** An exchange rate provider configuration: which ERS provider feed and refresh frequency a company uses when converting a given currency, optionally narrowed to a country. <br>`currencyCode` is derived from the resolved provider's base currency. The internal mapping id is not returned.… */
export type AvalaraExchangeRateProviderConfigOutputModel = {
	/** The unique ID of this exchange rate provider configuration row. */
	id?: number | null;
	/** The ID of the company that owns this configuration. Inherited defaults are system-owned. */
	companyId?: number | null;
	/** ISO 4217 alpha-3 code of the currency this configuration applies to. Derived from the resolved provider's base currency; not supplied by the caller. */
	currencyCode?: string | null;
	/** ISO 3166-1 alpha-2 country code this configuration applies to. Null appears only on system default rows. */
	countryCode?: string | null;
	/** The provider feed this configuration selects (for example `SNB` or `ECB`). */
	providerCode?: string | null;
	/** The refresh frequency this configuration selects (for example `Daily` or `Monthly`). */
	frequency?: string | null;
	/** The date from which this configuration takes effect. */
	effDate?: string | null;
	/** The date on which this configuration expires. A stored open-ended row uses 9999-12-31. */
	endDate?: string | null;
	/** Whether this row's country and provider combination is available for customer configuration. System-default rows return the stored policy value; customer rows return a value computed from their country and provider. In the first release, this is true only for Switzerland with SNB. This value is… */
	isConfigurable?: boolean | null;
	/** The date when this record was created. */
	createdDate?: string | null;
	/** The user ID of the user who created this record. */
	createdUserId?: number | null;
	/** The date when this record was last modified. */
	modifiedDate?: string | null;
	/** The user ID of the user who last modified this record. */
	modifiedUserId?: number | null;
};

export type AvalaraExchangeRateProviderConfigOutputModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraExchangeRateProviderConfigOutputModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** One (provider, frequency) pair that AvaTax offers for exchange rate provider configuration. <br> Read this catalogue before writing an `ExchangeRateProviderConfig`: the write contract carries Avalara.AvaTax.AccountServices.Models.v2.ExchangeRateProviderDefinitionOutputModel.providerCode and… */
export type AvalaraExchangeRateProviderDefinitionOutputModel = {
	/** The provider's code, for example `SNB` or `ECB`. Supply this as `providerCode` when creating a configuration. */
	providerCode?: string | null;
	/** The provider's display name, for example `Swiss National Bank`. */
	providerName?: string | null;
	/** The refresh frequency this provider is offered at, for example `Daily` or `Monthly`. Supply this as `frequency` when creating a configuration. */
	frequency?: string | null;
	/** The currency this provider publishes rates against. A configuration's `currencyCode` is derived from this, which is why the write contract does not accept a currency. */
	baseCurrency?: string | null;
};

export type AvalaraExchangeRateProviderDefinitionOutputModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraExchangeRateProviderDefinitionOutputModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** A single entry in a company's exemption matrix. The exemption matrix holds, for each combination of exposure zone and exempt reason that a company has configured, the rule used to work out when a certificate for that combination expires, and the qualifying statement shown to the customer. */
export type AvalaraExemptionMatrixModel = {
	/** A unique ID number representing this exemption matrix entry. */
	id?: number | null;
	/** The ID number of the exposure zone this entry applies to. */
	exposureZoneId?: number | null;
	/** The name of the exposure zone this entry applies to, for example "Alabama". */
	exposureZoneName?: string | null;
	/** The Avalara tag of the exposure zone, for example "AV_US_AL". */
	exposureZoneTag?: string | null;
	/** The ID number of the exempt reason this entry applies to. */
	exemptReasonId?: number | null;
	/** The name of the exempt reason this entry applies to, for example "Resale". */
	exemptReasonName?: string | null;
	/** The Avalara tag of the exempt reason, for example "AV_OO_RESL". */
	exemptReasonTag?: string | null;
	/** The encoded rule used to calculate a certificate's expiration date from its signed date. One of five markers, optionally combined with an interval: * `IMM` - expires on the signed date. * `NVR` - never expires; the expiration date is `9999-12-31`. * `OVR` - no rule configured; an expiration date… */
	timeLength?: string | null;
	/** The statement the customer qualifies themselves against when they request a certificate for this exposure zone and exempt reason, for display to the customer. Null when none is configured. */
	qualifyingStatement?: string | null;
};

export type AvalaraExemptionMatrixModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraExemptionMatrixModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** An exemption reason defines why a certificate allows a customer to be exempt for purposes of tax calculation. For a full list of defined exemption reasons, please call the `ListCertificateExemptionReasons` API. */
export type AvalaraExemptionReasonModel = {
	/** A unique ID number representing this exemption reason. */
	id?: number | null;
	/** A friendly name describing this exemption reason. */
	name?: string | null;
};

export type AvalaraExemptionReasonModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraExemptionReasonModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Indicates the customer's exemption status in a specific country and region. */
export type AvalaraExemptionStatusModel = {
	/** The exemption status of this customer in this country/region. */
	status?: string | null;
	certificate?: AvalaraCertificateModel | null;
};

/** Information about a physical area or zone in which a certificate can apply. An exposure zone for an exemption certificate will generally be a tax authority such as a state, country, or local government entity. */
export type AvalaraExposureZoneModel = {
	/** A unique ID number representing this exposure zone. */
	id?: number | null;
	/** The unique ID number of the AvaTax company that recorded this customer. */
	companyId?: number | null;
	/** The short name of this exposure zone, suitable for use in a drop-down list. */
	name?: string | null;
	/** A tag indicating */
	tag?: string | null;
	/** A more complete description of this exposure zone, suitable for use as a tooltip or help text. */
	description?: string | null;
	/** The date when this record was created. */
	created?: string | null;
	/** The date/time when this record was last modified. */
	modified?: string | null;
	/** Two or three character ISO 3166 region, province, or state name of this exposure zone. */
	region?: string | null;
	/** Two character ISO 3166 county code for the country component of this exposure zone. */
	country?: string | null;
};

export type AvalaraExposureZoneModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraExposureZoneModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Failed HS code classification model. */
export type AvalaraFailedHSCodeClassificationModel = {
	/** The failed item ID. */
	itemId?: number | null;
	/** A list of errors, if any. */
	errors?: Array<AvalaraHSCodeClassificationError> | null;
};

/** FilingFrequency Model */
export type AvalaraFilingFrequencyModel = {
	/** The unique ID number of this filing frequency. */
	id?: number | null;
	/** The description name of this filing frequency */
	description?: string | null;
};

export type AvalaraFilingFrequencyModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraFilingFrequencyModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents a filter value that can be a string, array, or object */
export type AvalaraFilterValue = {
	/** The filter value - can be string, array, or object */
	value?:
		| (string | Array<AvalaraJsonValue> | Record<string, AvalaraJsonValue>)
		| null;
};

/** Account Linkage output model */
export type AvalaraFirmClientLinkageOutputModel = {
	/** The unique ID number of firm-client linkage. */
	id?: number | null;
	/** Firm Account to be linked with the firm */
	firmAccountId?: number | null;
	/** FIrm Account name */
	firmAccountName?: string | null;
	/** Client Account to be linked with the firm */
	clientAccountId?: number | null;
	/** Client Account name */
	clientAccountName?: string | null;
	/** Created date of the linkage */
	createdDate?: string | null;
	/** User who created the linkage */
	createdUserId?: number | null;
	/** Modified date of the linkage */
	modifiedDate?: string | null;
	/** User who modified the linkage */
	modifiedUserId?: number | null;
	/** The status of the account linkage. The following are the available statuses * Requested - When a linkage is requested * Approved - When the linkage is approved * Rejected - When the linkage is rejected * Revoked - When the linkage is revoked. */
	status?: string | null;
	/** This is set to 1 if the linkage is deleted. */
	isDeleted?: boolean | null;
	/** Name of the firm's point of contact person for the client */
	firmContactName?: string | null;
	/** Email of the firm's point of contact person for the client */
	firmContactEmail?: string | null;
};

export type AvalaraFirmClientLinkageOutputModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraFirmClientLinkageOutputModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents information about a tax form known to Avalara */
export type AvalaraFormMasterModel = {
	/** Unique ID number of this form master object */
	id?: number | null;
	/** The type of the form being submitted */
	formTypeId?: number | null;
	/** Unique tax form code representing this tax form */
	taxFormCode?: string | null;
	/** Legacy return name as known in the AvaFileForm table */
	legacyReturnName?: string | null;
	/** Human readable form summary name */
	taxFormName?: string | null;
	/** Description of this tax form */
	description?: string | null;
	/** True if this form is available for use */
	isEffective?: boolean | null;
	/** ISO 3166 code of the country that issued this tax form */
	country?: string | null;
	/** The region within which this form was issued */
	region?: string | null;
	/** Tax authority that issued the form */
	authorityName?: string | null;
	/** DEPRECATED */
	shortCode?: string | null;
	/** Day of the month when the form is due */
	dueDay?: number | null;
	/** Day of the month on which the form is considered delinquent. Almost always the same as DueDay */
	delinquentDay?: number | null;
	/** Month of the year the state considers as the first fiscal month */
	fiscalYearStartMonth?: number | null;
	/** Can form support multi frequencies */
	hasMultiFrequencies?: boolean | null;
	/** Does this tax authority require a power of attorney in order to speak to Avalara */
	isPOARequired?: boolean | null;
	/** True if this form requires that the customer register with the authority */
	isRegistrationRequired?: boolean | null;
	/** Unused */
	hasMultiRegistrationMethods?: boolean | null;
	/** Unused */
	hasSchedules?: boolean | null;
	/** Unused */
	hasMultiFilingMethods?: boolean | null;
	/** Unused */
	hasMultiPayMethods?: boolean | null;
	/** Unused */
	isEFTRequired?: boolean | null;
	/** Unused */
	isFilePayMethodLinked?: boolean | null;
	/** Unused */
	mailingReceivedRuleId?: number | null;
	/** Unused */
	proofOfMailingId?: number | null;
	/** True if you can report a negative amount in a single jurisdiction on the form */
	isNegAmountAllowed?: boolean | null;
	/** True if the form overall can go negative */
	allowNegativeOverallTax?: boolean | null;
	/** Unused */
	isNettingRequired?: boolean | null;
	/** Unused */
	roundingMethodId?: number | null;
	/** Total amount of discounts that can be received by a vendor each year */
	vendorDiscountAnnualMax?: number | null;
	/** Unused */
	versionsRequireAuthorityApproval?: boolean | null;
	/** Type of outlet reporting for this form */
	outletReportingMethodId?: number | null;
	/** Unused */
	hasReportingCodes?: boolean | null;
	/** Not sure if used */
	hasPrepayments?: boolean | null;
	/** Unused */
	grossIncludesInterstateSales?: boolean | null;
	/** Unused */
	grossIncludesTax?: string | null;
	/** Unused */
	hasEfileFee?: boolean | null;
	/** Unused */
	hasEpayFee?: boolean | null;
	/** Unused */
	hasDependencies?: boolean | null;
	/** Unused */
	requiredEfileTrigger?: string | null;
	/** Unused */
	requiredEftTrigger?: string | null;
	/** Unused */
	vendorDiscountEfile?: boolean | null;
	/** Unused */
	vendorDiscountPaper?: boolean | null;
	/** Unused */
	peerReviewed?: string | null;
	/** Unused */
	peerReviewedId?: string | null;
	/** Unused */
	peerReviewedDate?: string | null;
	/** ID of the Avalara user who created the form */
	createdUserId?: number | null;
	/** Date when form was created */
	createdDate?: string | null;
	/** ID of the Avalara user who modified the form */
	modifiedUserId?: number | null;
	/** Date when form was modified */
	modifiedDate?: string | null;
	/** Mailing address of the department of revenue */
	dorAddressMailTo?: string | null;
	/** Mailing address of the department of revenue */
	dorAddress1?: string | null;
	/** Mailing address of the department of revenue */
	dorAddress2?: string | null;
	/** Mailing address of the department of revenue */
	dorAddressCity?: string | null;
	/** Mailing address of the department of revenue */
	dorAddressRegion?: string | null;
	/** Mailing address of the department of revenue */
	dorAddressPostalCode?: string | null;
	/** Mailing address of the department of revenue */
	dorAddressCountry?: string | null;
	/** Mailing address to use when a zero dollar form is filed */
	zeroAddressMailTo?: string | null;
	/** Mailing address to use when a zero dollar form is filed */
	zeroAddress1?: string | null;
	/** Mailing address to use when a zero dollar form is filed */
	zeroAddress2?: string | null;
	/** Mailing address to use when a zero dollar form is filed */
	zeroAddressCity?: string | null;
	/** Mailing address to use when a zero dollar form is filed */
	zeroAddressRegion?: string | null;
	/** Mailing address to use when a zero dollar form is filed */
	zeroAddressPostalCode?: string | null;
	/** Mailing address to use when a zero dollar form is filed */
	zeroAddressCountry?: string | null;
	/** Mailing address to use when filing an amended return */
	amendedAddressMailTo?: string | null;
	/** Mailing address to use when filing an amended return */
	amendedAddress1?: string | null;
	/** Mailing address to use when filing an amended return */
	amendedAddress2?: string | null;
	/** Mailing address to use when filing an amended return */
	amendedAddressCity?: string | null;
	/** Mailing address to use when filing an amended return */
	amendedAddressRegion?: string | null;
	/** Mailing address to use when filing an amended return */
	amendedAddressPostalCode?: string | null;
	/** Mailing address to use when filing an amended return */
	amendedAddressCountry?: string | null;
	/** Unused */
	onlineBackFiling?: boolean | null;
	/** Unused */
	onlineAmendedReturns?: boolean | null;
	/** --Need Further Clarification */
	prepaymentFrequency?: string | null;
	/** Unused */
	outletLocationIdentifiersRequired?: boolean | null;
	/** --Need Further Clarification */
	listingSortOrder?: string | null;
	/** Link to the state department of revenue website, if available */
	dorWebsite?: string | null;
	/** --Need Further Clarification */
	fileForAllOutlets?: boolean | null;
	/** --Need Further Clarification */
	paperFormsDoNotHaveDiscounts?: boolean | null;
	/** Internal behavior */
	stackAggregation?: boolean | null;
	/** --Need Further Clarification */
	roundingPrecision?: string | null;
	/** --Need Further Clarification */
	inconsistencyTolerance?: string | null;
	/** Date when this form became effective */
	effDate?: string | null;
	/** Date when this form expired */
	endDate?: string | null;
	/** True if this form can be shown to customers */
	visibleToCustomers?: boolean | null;
	/** True if this form requires that you set up outlets in the state */
	requiresOutletSetup?: boolean | null;
	/** True if this state permits payment by ACH Credit */
	achCreditAllowed?: boolean | null;
	/** Jurisdiction level of the state */
	reportLevel?: string | null;
	/** True if this form is verified filed via email */
	postOfficeValidated?: boolean | null;
	/** Internal Avalara flag */
	stackAggregationOption?: string | null;
	/** Internal Avalara flag */
	sstBehavior?: string | null;
	/** Internal Avalara flag */
	nonSstBehavior?: string | null;
	/** Phone number of the department of revenue */
	dorPhoneNumber?: string | null;
	/** Unused */
	averageCheckClearDays?: string | null;
	/** Unused */
	filterZeroRatedLineDetails?: boolean | null;
	/** Unused */
	allowsBulkFilingAccounts?: boolean | null;
	/** Unused */
	bulkAccountInstructionLink?: string | null;
	/** Unused */
	registrationIdFormat?: string | null;
	/** Unused */
	thresholdTrigger?: string | null;
	/** Unused */
	transactionSortingOption?: string | null;
	/** Unused */
	contentReviewFrequencyId?: number | null;
	/** Unused */
	aliasForFormMasterId?: string | null;
};

export type AvalaraFormMasterModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraFormMasterModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents the resolved extraction task information for a given form type. */
export type AvalaraFormTypeMappingModel = {
	/** The extraction task identifier resolved from the form type. */
	taskId?: string | null;
	/** The form type that was resolved. */
	formType?: string | null;
	/** The mapped key associated with the form type. */
	mappedKey?: string | null;
};

/** Status of an Avalara Managed Returns funding configuration for a company */
export type AvalaraFundingConfigurationModel = {
	/** CompanyID */
	companyId?: number | null;
	/** Domain */
	systemType?: string | null;
	/** Recipient */
	currency?: string | null;
	/** Sender */
	isFundingSetup?: boolean | null;
	/** DocumentKey */
	fundingMethod?: string | null;
	/** LastPolled */
	lastUpdated?: string | null;
};

/** Represents the current status of a funding ESign method */
export type AvalaraFundingESignMethodReturn = {
	/** Method */
	method?: string | null;
	/** JavaScriptReady */
	javaScriptReady?: boolean | null;
	/** The actual javascript to use to render this object */
	javaScript?: string | null;
};

/** Status of an Avalara Managed Returns funding configuration for a company */
export type AvalaraFundingStatusModel = {
	/** The unique ID number of this funding request */
	requestId?: number | null;
	/** SubledgerProfileID */
	subledgerProfileID?: number | null;
	/** CompanyID */
	companyID?: string | null;
	/** Domain */
	domain?: string | null;
	/** Recipient */
	recipient?: string | null;
	/** Sender */
	sender?: string | null;
	/** DocumentKey */
	documentKey?: string | null;
	/** DocumentType */
	documentType?: string | null;
	/** DocumentName */
	documentName?: string | null;
	methodReturn?: AvalaraFundingESignMethodReturn | null;
	/** Status */
	status?: string | null;
	/** ErrorMessage */
	errorMessage?: string | null;
	/** LastPolled */
	lastPolled?: string | null;
	/** LastSigned */
	lastSigned?: string | null;
	/** LastActivated */
	lastActivated?: string | null;
	/** TemplateRequestId */
	templateRequestId?: number | null;
	/** Currency */
	currency?: string | null;
	/** AgreementType */
	agreementType?: string | null;
};

/** Represents a bulk upload response model. */
export type AvalaraGLAccountBulkUploadOutputModel = {
	/** The total number of processed objects */
	total?: number | null;
	/** A dictionary of the object and a respective list of errors */
	failed?: Array<AvalaraGLAccountUploadErrorModel> | null;
};

/** GL account response model */
export type AvalaraGLAccountSuccessResponseModel = {
	/** The GL account ID */
	glAccountId?: number | null;
	/** The company ID to which this GL account belongs */
	companyId?: number | null;
	meta?: AvalaraTaxProfileMetaDataModel | null;
	/** The entity use code */
	entityUseCode?: string | null;
	/** The "effective from" date */
	effectiveDate?: string | null;
	/** The end date */
	endDate?: string | null;
	defaultItem?: AvalaraInt64TaxProfileObjectReferenceModel | null;
	/** The GL account code */
	glAccountCode?: string | null;
};

export type AvalaraGLAccountSuccessResponseModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraGLAccountSuccessResponseModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents a GL account upload error model */
export type AvalaraGLAccountUploadErrorModel = {
	/** Row index of a GL account */
	rowIndex?: number | null;
	/** GL Account code */
	glAccountCode?: string | null;
	/** List of errors for against given GL account code */
	errors?: Array<string> | null;
};

/** Represents a single legal taxing jurisdiction within a specific tax region, sourced from the AvaTaxGlobal database. */
export type AvalaraGlobalDenormalizedJurisModel = {
	/** The jurisdiction's id. */
	jurisdictionId?: number | null;
	/** The jurisdiction's code. */
	jurisdictionCode?: string | null;
	/** The jurisdiction's type, for example `CNT`, `STA`, `CTY` or `CIT`. */
	jurisdictionTypeId?: string | null;
	/** The jurisdiction's full name. */
	longName?: string | null;
	/** The jurisdiction's abbreviated name. */
	shortName?: string | null;
	/** Name or ISO 3166 code identifying the country of this jurisdiction. */
	country?: string | null;
	/** Name or ISO 3166 code identifying the region within the country. */
	state?: string | null;
	/** The name of the county. */
	county?: string | null;
	/** The name of the city. */
	city?: string | null;
	/** The date the jurisdiction starts to take effect within the tax region. */
	effDate?: string | null;
	/** The date the jurisdiction stops to take effect within the tax region. */
	endDate?: string | null;
	/** The signature code of the jurisdiction within the tax region. */
	signatureCode?: string | null;
	/** The level at which this jurisdiction is reported within the tax region. */
	reportLevel?: number | null;
	/** The date this jurisdiction was created (UTC). */
	createDate?: string | null;
	/** The date this jurisdiction was last modified (UTC). */
	modifiedDate?: string | null;
};

/** A flattened model for State Config sourced from the AvaTaxGlobal database. */
export type AvalaraGlobalStateConfigModel = {
	/** Short name of the state/region. Part of the composite key. */
	state?: string | null;
	/** The name of the state/region. */
	stateName?: string | null;
	/** The country (ISO-2) the state/region belongs to. Part of the composite key. */
	country?: string | null;
	/** The effective date of this configuration. Part of the composite key. */
	effDate?: string | null;
	/** The end date of this configuration. */
	endDate?: string | null;
	/** Whether the state/region has boundary data. */
	hasBoundary?: boolean | null;
	/** The date this record was created (UTC). */
	createDate?: string | null;
	/** The date this record was last modified (UTC). */
	modifiedDate?: string | null;
};

export type AvalaraGlobalStateConfigModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraGlobalStateConfigModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** The tax rate model for data sourced from the AvaTaxGlobal database. */
export type AvalaraGlobalTaxRateModel = {
	/** The unique id of the rate. */
	taxRateId?: number | null;
	/** The tax rate. */
	rate?: number | null;
	/** The id of the jurisdiction. */
	jurisdictionId?: number | null;
	/** The id of the tax region. */
	taxRegionId?: number | null;
	/** The date this rate starts to take effect. */
	effDate?: string | null;
	/** The date this rate is no longer active. */
	endDate?: string | null;
	/** The rate type. */
	rateTypeId?: string | null;
	/** The tax type. */
	taxTypeId?: string | null;
	/** The name of the tax. */
	taxName?: string | null;
	/** The unit of basis. */
	unitOfBasisId?: number | null;
	/** The rate type tax type mapping id. */
	rateTypeTaxTypeMappingId?: number | null;
	/** The date this rate was created (UTC). */
	createDate?: string | null;
	/** The source. */
	source?: string | null;
	/** The currency code. */
	currencyCode?: string | null;
	/** The unit of measure id. */
	uomId?: number | null;
	/** The date this rate was last modified (UTC). */
	modifiedDate?: string | null;
	/** The country (ISO-2) of the tax region this rate belongs to. Not a column on TaxRate itself; projected via a join to TaxRegion so callers can scope results with $filter=Country eq 'CA'. AvaTaxGlobal is not Canada-only, so this is null only if the referenced tax region is missing. */
	country?: string | null;
};

export type AvalaraGlobalTaxRateModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraGlobalTaxRateModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** The tax region jurisdiction model for data sourced from the AvaTaxGlobal database. */
export type AvalaraGlobalTaxRegionJurisdictionModel = {
	/** The id of the jurisdiction. Part of the composite key. */
	jurisdictionId?: number | null;
	/** The id of the tax region. Part of the composite key. */
	taxRegionId?: number | null;
	/** The date this tax region jurisdiction starts to take effect. Part of the composite key. */
	effDate?: string | null;
	/** The date this tax region jurisdiction stops to take effect. */
	endDate?: string | null;
	/** The signature code of this tax region jurisdiction relationship. */
	signatureCode?: string | null;
	/** The report level of this tax region jurisdiction relationship. */
	reportLevel?: number | null;
	/** The date this tax region jurisdiction was created (UTC). */
	createDate?: string | null;
	/** The date this tax region jurisdiction was last modified (UTC). */
	modifiedDate?: string | null;
	/** The country (ISO-2) of the tax region this relationship belongs to. Not a column on TaxRegionJurisdiction itself; projected via a join to TaxRegion so callers can scope results with $filter=Country eq 'CA'. AvaTaxGlobal is not Canada-only, so this is null only if the referenced tax region is… */
	country?: string | null;
};

export type AvalaraGlobalTaxRegionJurisdictionModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraGlobalTaxRegionJurisdictionModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** The tax region model for data sourced from the AvaTaxGlobal database. */
export type AvalaraGlobalTaxRegionModel = {
	/** The id of the tax region. */
	taxRegionId?: number | null;
	/** Name or ISO 3166 code identifying the country of this tax region. */
	country?: string | null;
	/** Name or ISO 3166 code identifying the region within the country. */
	state?: string | null;
	/** The name of the county. */
	county?: string | null;
	/** The name of the city. */
	city?: string | null;
	/** The name of the tax region. */
	taxRegionName?: string | null;
	/** The tax region signature code. */
	taxRegionSignatureCode?: string | null;
	/** The date this tax region starts to take effect. */
	effDate?: string | null;
	/** The date this tax region stops to take effect. */
	endDate?: string | null;
	/** The date this tax region was created (UTC). */
	createDate?: string | null;
	/** List of jurisdictions associated with this tax region. Only populated when `$include=Jurisdictions` is requested. */
	jurisdictions?: Array<AvalaraGlobalDenormalizedJurisModel> | null;
};

export type AvalaraGlobalTaxRegionModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraGlobalTaxRegionModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Granular duty detail containing dynamic string key-value pairs from TCS landed-cost quoting. Keys are not fixed and may be added without an API version change. */
export type AvalaraGranularDutyDetailModel = Record<string, string>;

/** The HS code classification error model. */
export type AvalaraHSCodeClassificationError = {
	/** The error code. */
	code?: string | null;
	/** The error message */
	message?: string | null;
	/** Target is source where failure is happened. */
	target?: string | null;
	/** The fault code */
	faultCode?: string | null;
};

/** Update history for Avalara.AvaTax.AccountServices.Models.v2.CustomerModel and Avalara.AvaTax.AccountServices.Models.v2.CertificateModel. This is exposed in the URL's `$includes`. */
export type AvalaraHistoryModel = {
	/** The unique ID number of this history. */
	id?: number | null;
	/** The account name this history belongs to. */
	account?: string | null;
	/** The name of the field to update. */
	field?: string | null;
	/** The old value of the field. */
	oldValue?: string | null;
	/** The new value of the field. */
	newValue?: string | null;
	/** The date/time when this history was created. */
	created?: string | null;
};

export type AvalaraHsCode = {
	original?: string | null;
	modified?: string | null;
};

/** Describes an element in the harmonized tariff system. According to the [United States International Trade Commission](https://www.usitc.gov), the harmonized tariff schedule is defined as follows: The HTS is a U.S. nomenclature system used to classify traded goods based on their material… */
export type AvalaraHsCodeModel = {
	/** The harmonized tariff system code for this section and chapter. A full HS code contains more than six characters. Partial HS codes with two, four, or six characters may have child codes underneath them. A child code is one that contains greater specificity than a parent code. It is recommended… */
	hsCode?: string | null;
	/** A unique identifier for this harmonized tariff system code. To search for a list of child codes underneath a specific HS code, search for codes where the child's `parentHsCodeId` value matches the parent's `id` value. */
	id?: number | null;
	/** The unique ID number of the parent HS code or HS code prefix. To search for a list of child codes underneath a specific HS code, search for codes where the child's `parentHsCodeId` value matches the parent's `id` value. */
	parentHsCodeId?: number | null;
	/** A human readable description that identifies Code descriptive text for this Section, Chapter, Heading, or Subheading. */
	description?: string | null;
	/** The system to which this HS code belongs. */
	system?: string | null;
	/** The destination country identified with this HS Code. This value applies when certain products are classified in specific ways by bilateral trade agreements. */
	destinationCountry?: string | null;
	/** For codes that have been expired or defined on specific dates, this value indicates the earliest date for which this code is considered valid. If this value is null, this code can be used for any valid date earlier than its end date. */
	effDate?: string | null;
	/** For codes that have been expired or defined on specific dates, this value indicates the latest date for which this code is considered valid. If this value is null, this code can be used for any valid date later than its effective date. */
	endDate?: string | null;
};

export type AvalaraHsCodeModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraHsCodeModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** TaxProfile Service Object Reference Model */
export type AvalaraInt64TaxProfileObjectReferenceModel = {
	/** Identifier or Id of data */
	identifier?: number | null;
	/** Display name */
	displayName?: string | null;
	/** Location */
	location?: string | null;
};

/** Represents a message to be displayed on an invoice. */
export type AvalaraInvoiceMessageModel = {
	/** The content of the invoice message. */
	content?: string | null;
	/** The applicable tax line numbers and codes. */
	lineNumbers?: Array<string> | null;
};

/** Represents an ISO 3166 recognized country */
export type AvalaraIsoCountryModel = {
	/** The two character ISO 3166 country code */
	code?: string | null;
	/** The three character ISO 3166 country code */
	alpha3Code?: string | null;
	/** The full name of this country in uppercase. For names in proper or formal case, or for names in other languages, please examine the `localizedNames` element for an appropriate name. */
	name?: string | null;
	/** True if this country is a member of the European Union */
	isEuropeanUnion?: boolean | null;
	/** A list of localized names in a variety of languages. This list is maintained by the International Standards Organization. */
	localizedNames?: Array<AvalaraIsoLocalizedName> | null;
	/** Whether or not this country requires a region in postal addresses. */
	addressesRequireRegion?: boolean | null;
};

export type AvalaraIsoCountryModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraIsoCountryModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents a language-specific localized name of a particular geographic entity such as a country or a region. */
export type AvalaraIsoLocalizedName = {
	/** The two-character alphanumeric code identifying the language in which this name is used. Note that languageAlpha2Code and language3AlphaCode refer to the same language. */
	languageAlpha2Code?: string | null;
	/** The three-character alphanumeric code identifying the language in which this name is used. Note that languageAlpha2Code and language3AlphaCode refer to the same language. */
	languageAlpha3Code?: string | null;
	/** The name of this geographic entity as known in this language. */
	name?: string | null;
};

/** Represents a region, province, or state within a country */
export type AvalaraIsoRegionModel = {
	/** The two-character ISO 3166 country code this region belongs to */
	countryCode?: string | null;
	/** The three character ISO 3166 region code */
	code?: string | null;
	/** The full name, using localized characters, for this region, in uppercase. For names in proper or formal case, or for names in other languages, please examine the `localizedNames` element for an appropriate name. */
	name?: string | null;
	/** The word in the local language that classifies what type of a region this represents */
	classification?: string | null;
	/** For the United States, this flag indicates whether a U.S. State participates in the Streamlined Sales Tax program. For countries other than the US, this flag is null. */
	streamlinedSalesTax?: boolean | null;
	/** A list of localized names in a variety of languages. This list is maintained by the International Standards Organization. */
	localizedNames?: Array<AvalaraIsoLocalizedName> | null;
	/** Whether the region collects tax or not. This field will be populated for US country only and will be null for all the other countries. */
	isRegionTaxable?: boolean | null;
};

export type AvalaraIsoRegionModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraIsoRegionModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents a bulk upload response model. */
export type AvalaraItemBulkUploadOutputModel = {
	/** Count of processed objects */
	total?: number | null;
	/** Dictionary of object and respective list of errors */
	failed?: Array<AvalaraItemUploadErrorModel> | null;
};

/** Item Catalogue output model. */
export type AvalaraItemCatalogueOutputModel = {
	/** Total number of items processed. */
	total?: number | null;
	/** List of the items that is created, updated, deleted or failed (error) */
	result?: Array<AvalaraItemCatalogueResultModel> | null;
};

export type AvalaraItemCatalogueResultModel = {
	/** The unique ID number of this item. */
	itemId?: number | null;
	/** A unique code representing this item. */
	itemCode?: string | null;
	/** The unique identifier of this item at the source */
	sourceEntityId?: string | null;
	/** A CRUD event for item db operations */
	itemEvent?: string | null;
	/** Contains list of errors for item catalogue entry */
	errors?: Array<string> | null;
};

/** Product classification output model. */
export type AvalaraItemClassificationOutputModel = {
	/** The unique ID number of this product. */
	id?: number | null;
	/** The unique ID number of the item this product belongs to. */
	itemId?: number | null;
	/** The system id which the product belongs. */
	systemId?: number | null;
	/** A unique code representing this item. */
	productCode?: string | null;
	/** A unique code representing this item. */
	systemCode?: string | null;
	/** A unique code representing this item. */
	country?: string | null;
	/** If there is an premium classification justification present for this classification */
	isPremium?: boolean | null;
	/** This represents the type of classification event. */
	classificationEvent?: string | null;
};

export type AvalaraItemClassificationOutputModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraItemClassificationOutputModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Class to accommodate Custom defined parameters */
export type AvalaraItemCustomParametersModel = {
	/** The unique ID number of this item custom parameter */
	id?: number | null;
	/** A unique code representing this item custom parameter. */
	name?: string | null;
	/** The value of the custom parameter for this item. When creating or updating an item, you can specify custom parameter values to store additional metadata or business-specific information. */
	value?: string | null;
};

export type AvalaraItemCustomParametersModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraItemCustomParametersModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** The output model for an HS code classification. */
export type AvalaraItemHSCodeClassificationOutputModel = {
	/** The total items requested for classification. */
	total?: number | null;
	/** A list of failed HS code classifications. */
	failed?: Array<AvalaraFailedHSCodeClassificationModel> | null;
};

/** Represents a HsCodeClassification SLA Response for a given company. */
export type AvalaraItemHSCodeClassificationSlaOutputModel = {
	/** The SLA time in hours */
	slaInHours?: number | null;
};

/** Represent HS code classification for a given item. */
export type AvalaraItemHSCodeClassificationStatusModel = {
	/** The unique ID of this HS code classification. */
	id?: string | null;
	/** The unique ID of the company that owns this HS code classification. */
	companyId?: number | null;
	/** A unique code representing the item */
	itemId?: number | null;
	/** The country for which the item is getting classified. */
	country?: string | null;
	/** The status of the HS code classification */
	status?: string | null;
	/** The description for the HS code classification being created/updated. */
	details?: string | null;
	/** The date when this record was created. */
	createdAt?: string | null;
	/** The ID of the user who created this record. */
	createdUserId?: number | null;
	/** The date/time when this record was last modified. */
	modifiedAt?: string | null;
	/** The ID of the user who last modified this record. */
	modifiedUserId?: number | null;
	/** The date/time when the request for this record was completed. */
	completedAt?: string | null;
};

/** Item HSCode Classification Status Output Model */
export type AvalaraItemHSCodeClassificationStatusOutputModel = {
	/** Status */
	name?: string | null;
	/** Description */
	description?: string | null;
};

/** A single failed row from an HS code verification batch request. */
export type AvalaraItemHSCodeVerificationFailedRowModel = {
	/** Zero-based index of the element in the request array. */
	rowIndex?: number | null;
	/** Item id for the row when available (string for JSON consistency). */
	itemId?: string | null;
	/** All error descriptions for this row. */
	errors?: Array<string> | null;
	/** Primary error code for the row (when available). */
	errorCode?: string | null;
};

/** Response for HS code verification batch requests. When Avalara.ItemMasterCoreService.Models.v2.ItemHSCodeVerificationOutputModel.failed is non-empty, no rows were persisted or published. */
export type AvalaraItemHSCodeVerificationOutputModel = {
	/** Number of rows in the request (same as request array length). */
	total?: number | null;
	/** Rows that failed validation; empty when the full batch was accepted. */
	failed?: Array<AvalaraItemHSCodeVerificationFailedRowModel> | null;
};

/** Represents the JSON pass-through duty quote envelope for an item: a small set of typed, stable fields plus the raw quoting/MTCC response body carried verbatim in Avalara.ItemMasterCoreService.Models.v2.ItemHSDutyDetailModel.payload. */
export type AvalaraItemHSDutyDetailModel = {
	/** The unique ID of the item. Sourced from the URL path, not the request body — callers should not (and per the generated spec, cannot) set this here. */
	itemId?: number | null;
	/** The unique ID of the company. Sourced from the URL path, not the request body — callers should not (and per the generated spec, cannot) set this here. */
	companyId?: number | null;
	/** The country of import (ISO 3166-1 alpha-2). */
	countryOfImport?: string | null;
	/** The country of export (ISO 3166-1 alpha-2). */
	countryOfExport?: string | null;
	/** The country of origin (ISO 3166-1 alpha-2). */
	countryOfOrigin?: string | null;
	/** The date this row was first created. */
	createdDate?: string | null;
	/** The raw quoting/MTCC duty quote response, carried verbatim. Its internal fields are owned by quoting/MTCC, not IMCS, and are not validated or typed by this service. */
	payload?: Record<string, AvalaraJsonValue> | null;
};

/** Item image output model with the image URL */
export type AvalaraItemImageDetailOutputModel = {
	/** The image url */
	imageUrl?: string | null;
	/** Guid Primary key for ItemImage */
	itemImageId?: string | null;
	/** Numeric primary key for ItemImage */
	itemImageDetailId?: number | null;
	/** Gets or sets the company ID associated with the item image. */
	companyId?: number | null;
	/** Gets or sets the item ID. */
	itemId?: number | null;
	/** Gets or sets the creation timestamp of the item image. */
	createdAt?: string | null;
	/** Gets or sets the ID of the user who created the item image. */
	createdUserId?: number | null;
	/** Gets or sets the last modification timestamp of the item image. */
	modifiedAt?: string | null;
	/** Gets or sets the ID of the user who last modified the item image. */
	modifiedUserId?: number | null;
};

/** Item image details model */
export type AvalaraItemImageDetailsModel = {
	/** Guid Primary key for ItemImage */
	itemImageId?: string | null;
	/** Numeric primary key for ItemImage */
	itemImageDetailId?: number | null;
	/** Gets or sets the company ID associated with the item image. */
	companyId?: number | null;
	/** Gets or sets the item ID. */
	itemId?: number | null;
	/** Gets or sets the creation timestamp of the item image. */
	createdAt?: string | null;
	/** Gets or sets the ID of the user who created the item image. */
	createdUserId?: number | null;
	/** Gets or sets the last modification timestamp of the item image. */
	modifiedAt?: string | null;
	/** Gets or sets the ID of the user who last modified the item image. */
	modifiedUserId?: number | null;
};

/** Represents an item in your company's product catalog. */
export type AvalaraItemModel = {
	/** The unique ID number of this item. */
	id?: number | null;
	/** The unique ID number of the company that owns this item. */
	companyId?: number | null;
	/** A unique code representing this item. */
	itemCode?: string | null;
	/** The unique ID number of the tax code that is applied when selling this item. When creating or updating an item, you can either specify the Tax Code ID number or the Tax Code string; you do not need to specify both values. */
	taxCodeId?: number | null;
	/** The unique code string of the Tax Code that is applied when selling this item. When creating or updating an item, you can either specify the Tax Code ID number or the Tax Code string; you do not need to specify both values. Supports $filter (e.g. taxCode eq 'P0000000') for Avalara system tax… */
	taxCode?: string | null;
	/** A friendly description of this item in your product catalog. */
	description?: string | null;
	/** A way to group similar items. */
	itemGroup?: string | null;
	/** A category of product */
	category?: string | null;
	/** The date when this record was created. */
	createdDate?: string | null;
	/** The User ID of the user who created this record. */
	createdUserId?: number | null;
	/** The date/time when this record was last modified. */
	modifiedDate?: string | null;
	/** The user ID of the user who last modified this record. */
	modifiedUserId?: number | null;
	/** Source of creation of this. */
	source?: string | null;
	/** The unique identifier of this item at the source */
	sourceEntityId?: string | null;
	/** Type of item */
	itemType?: string | null;
	/** Universal unique code for item Deprecated - As of 6/25/2024, this field is deprecated. Instead of using this field, you can pass this value as a parameter. `The parameter name is UPC`. */
	upc?: string | null;
	/** Long Summary for Item Deprecated - As of 6/25/2024, this field is deprecated. Instead of using this field, you can pass this value as a parameter. `The parameter name is Summary`. */
	summary?: string | null;
	/** List of classifications that belong to this item. A single classification consists of a productCode and a systemCode for a particular item. Please note: `taxCode` (ProductCode for SystemCode `AVATAXCODE`) is being removed from `classifications`. You can still find it in the `taxCode` field. */
	classifications?: Array<AvalaraClassificationModel> | null;
	/** List of item parameters. */
	parameters?: Array<AvalaraItemParameterModel> | null;
	/** List of item custom parameters */
	customParameters?: Array<AvalaraItemCustomParametersModel> | null;
	/** List of item tags. */
	tags?: Array<AvalaraItemTagDetailInputModel> | null;
	/** Additional key-description of the product. */
	properties?: Record<string, string> | null;
	/** List of item status */
	itemStatus?: Array<AvalaraItemStatusOutputModel> | null;
	taxCodeRecommendationStatus?: AvalaraTaxCodeRecommendationStatusOutputModel | null;
	/** Item tax code recommendations */
	taxCodeRecommendations?: Array<AvalaraTaxCodeRecommendationOutputModel> | null;
	taxCodeDetails?: AvalaraItemTaxCodeDetailsOutputModel | null;
	/** List of item parameters */
	hsCodeClassificationStatus?: Array<AvalaraItemHSCodeClassificationStatusModel> | null;
	image?: AvalaraItemImageDetailsModel | null;
};

export type AvalaraItemModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraItemModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents a parameter associated with an item. */
export type AvalaraItemParameterModel = {
	/** The id of the parameter. */
	id?: number | null;
	/** The parameter's name. */
	name?: string | null;
	/** The value for the parameter. */
	value?: string | null;
	/** The unit of measurement code for the parameter. */
	unit?: string | null;
	/** The item id */
	itemId?: number | null;
	/** This field identifies if parameter is needed for calculation */
	isNeededForCalculation?: boolean | null;
	/** This field identifies if parameter is needed for returns */
	isNeededForReturns?: boolean | null;
	/** This field identifies if parameter is needed for classification */
	isNeededForClassification?: boolean | null;
};

export type AvalaraItemParameterModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraItemParameterModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents a Premium Classification output model associated with an item's SystemCode.. */
export type AvalaraItemPremiumClassificationOutputModel = {
	/** ItemPremiumClassificationDetailId */
	id?: string | null;
	/** Item associated with this premium classification. */
	itemCode?: string | null;
	/** CompanyId with which the Item is associated. */
	companyId?: number | null;
	/** The HS code associated with this item's premium classification. */
	hsCode?: string | null;
	/** SystemCode associated with this premium classificaitons. */
	systemCode?: string | null;
	/** Justification why this HsCode is attached to this item. */
	justification?: string | null;
	/** The date when this record was created. */
	createdDate?: string | null;
	/** The user who created the record. */
	createdUserId?: number | null;
	/** The country code associated with this premium classification. */
	country?: string | null;
};

export type AvalaraItemPremiumClassificationOutputModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraItemPremiumClassificationOutputModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents a parameter associated with an item. */
export type AvalaraItemRestrictionOutputModel = {
	id?: string | null;
	/** The Country Of Import for which this restriction is there */
	countryOfImport?: string | null;
	/** The Country Of Export for which this restriction is there */
	countryOfExport?: string | null;
	/** The Country Of Manufacture for which this restriction is there */
	countryOfManufacture?: string | null;
	/** The HsCode for which this restriction is getting created */
	hsCode?: string | null;
	/** Item for which this restrictions exists */
	itemCode?: string | null;
	/** CompanyId associated with the item */
	companyId?: number | null;
	/** Restriction Type of the Item */
	restrictionType?: string | null;
	/** Regulation of the Item */
	regulation?: string | null;
	/** Government agency which is related for this restriction */
	governmentAgency?: string | null;
	/** Message */
	complianceMessage?: string | null;
	/** The date when this record was created. */
	createdDate?: string | null;
	/** The user which created the record */
	createdUserId?: number | null;
};

export type AvalaraItemRestrictionOutputModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraItemRestrictionOutputModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Item Reverse Sync Event Definition Output Model */
export type AvalaraItemReverseSyncEventDefinitionOutputModel = {
	/** Id */
	id?: number | null;
	/** Name */
	name?: string | null;
	/** Description */
	description?: string | null;
};

/** Output model representing a Connector Data Sync (reverse sync) webhook registration. */
export type AvalaraItemReverseSyncRegistrationOutputModel = {
	/** The unique identifier for this registration. */
	registrationId?: number | null;
	/** The connector name. This value is also used as the OAuth scope for the registration. */
	connectorName?: string | null;
	/** The Avalara company identifier that owns this registration. */
	companyId?: number | null;
	/** The webhook callback URL that the connector exposes to receive notifications. */
	url?: string | null;
	/** The registration delivery channel (for example, Webhook). */
	typeName?: string | null;
	/** Indicates whether this registration is currently active. */
	isActive?: boolean | null;
	/** The list of events this registration subscribes to. */
	events?: Array<string> | null;
	/** The date and time when this record was last modified. */
	modifiedDate?: string | null;
	/** The user ID who last modified this record. */
	modifiedUserId?: number | null;
	/** The date and time when this record was created. */
	createdDate?: string | null;
	/** The user ID who created this record. */
	createdUserId?: number | null;
};

export type AvalaraItemReverseSyncRegistrationOutputModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraItemReverseSyncRegistrationOutputModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Status Output Model */
export type AvalaraItemStatusModel = {
	/** Status */
	name?: string | null;
	/** Description */
	description?: string | null;
};

/** Output model for item status */
export type AvalaraItemStatusOutputModel = {
	/** Item Status */
	status?: string | null;
	/** Last modified date */
	modifiedDate?: string | null;
};

export type AvalaraItemTagDetailInputModel = {
	/** The tag name. */
	tagName?: string | null;
	/** The unique ID number of this item. */
	itemId?: number | null;
	/** The unique ID number of the company that owns this item. */
	companyId?: number | null;
};

/** Represents a tag for an item in your company's product catalog. */
export type AvalaraItemTagDetailOutputModel = {
	/** The tag name. */
	tagName?: string | null;
	/** The unique ID number of this item. */
	itemId?: number | null;
	/** The unique ID number of the company that owns this item. */
	companyId?: number | null;
	/** The unique ID number of the item-tag relation. */
	itemTagDetailId?: number | null;
	/** The unique tag Id for the tags. */
	tagId?: number | null;
	/** The date when this record was created. */
	createdDate?: string | null;
};

export type AvalaraItemTagDetailOutputModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraItemTagDetailOutputModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents a tax code classification request output model */
export type AvalaraItemTaxCodeClassificationRequestOutputModel = {
	/** The unique Request Id of classification request */
	requestId?: number | null;
	/** The unique ID number of the company that has created classification request. */
	companyId?: number | null;
	/** The classification request */
	request?: string | null;
	/** The status of classification request */
	status?: string | null;
	/** The request type of classification request */
	requestType?: string | null;
	/** The User ID of the user who created this classification request. */
	createdUserId?: number | null;
	/** The date/time when this request was created. */
	createdDate?: string | null;
	/** The date/time when this record was last modified. */
	modifiedDate?: string | null;
};

/** ItemTaxCodeDetailsOutputModel */
export type AvalaraItemTaxCodeDetailsOutputModel = {
	/** TaxCode assigned to Item */
	taxCode?: string | null;
	/** Description for the TaxCode */
	description?: string | null;
	/** Provides if the TaxCode is Active or Not */
	isActive?: boolean | null;
};

/** Status Output Model */
export type AvalaraItemTaxCodeRecommendationStatusModel = {
	/** Status */
	name?: string | null;
	/** Description */
	description?: string | null;
};

/** One recommended tax code (code, level, and Indix description) for bulk tax code recommendation responses. */
export type AvalaraItemTaxcodeRecommendationBaseBatchOutputModel = {
	/** Recommended TaxCode */
	taxCode?: string | null;
	/** Confidence level of the recommendation (H/M/L) */
	level?: string | null;
	/** Recommended TaxCode description (from Indix) */
	taxCodeDescription?: string | null;
	/** Data quality label. Returned only to certain clients, with the same value as the item-level dqLabel. */
	dqLabel?: string | null;
	/** Data quality issues. Returned only to certain clients, with the same values as the item-level dqIssues. */
	dqIssues?: Array<AvalaraDataQualityIssueModel> | null;
	/** When this recommendation response was generated. Returned only to certain clients, with the same value as the item-level modifiedDate. */
	modifiedDate?: string | null;
};

/** Represents the output model containing the status and results of a tax code recommendation batch. */
export type AvalaraItemTaxcodeRecommendationBatchStatusOutputModel = {
	/** The unique ID of the batch. */
	batchId?: number | null;
	/** The current processing status of the batch. Possible values: "Pending", "InProgress", "Completed", "Failed". New values may be added, so clients must handle values they do not recognize. */
	batchStatus?: string | null;
	/** The list of items with their tax code recommendations. This property is populated only when the batch status is "Completed". */
	value?: Array<AvalaraItemTaxcodeRecommendationBatchesOutputModel> | null;
	/** An optional message providing additional information about the batch. */
	message?: string | null;
};

/** Represents the output model for tax code recommendation batches (both synchronous and asynchronous). */
export type AvalaraItemTaxcodeRecommendationBatchesOutputModel = {
	/** The itemId supplied on the request item, echoed back; null when not supplied. */
	itemId?: number | null;
	/** A brief description of the item. */
	description?: string | null;
	/** The category of the item. */
	category?: string | null;
	/** The type of item. Examples: "Physical", "Digital", "Service", "Freight" */
	itemType?: string | null;
	/** The Universal Product Code (UPC) associated with the item. */
	upc?: string | null;
	/** A summary or detailed description of the item. */
	summary?: string | null;
	/** The data quality label for the input supplied for this item (for example: "FAIR"). The value is determined by the classification service; new values may be added at any time, so clients must handle values they do not recognize. Returned for every client and thinking mode whenever data-quality… */
	dqLabel?: string | null;
	/** The data quality issues for the input supplied for this item. Returned for every client and thinking mode whenever data-quality information is available for the item. */
	dqIssues?: Array<AvalaraDataQualityIssueModel> | null;
	/** The timestamp when this recommendation response was generated. */
	modifiedDate?: string | null;
	/** The list of generated tax code recommendations for this item. */
	taxCodeRecommendations?: Array<AvalaraItemTaxcodeRecommendationBaseBatchOutputModel> | null;
};

/** Represents a item upload error model. */
export type AvalaraItemUploadErrorModel = {
	/** Row index of an item */
	rowIndex?: number | null;
	/** Item code */
	itemCode?: string | null;
	/** List of errors for against given item code */
	errors?: Array<string> | null;
};

/** A job associated with a certificate or customer. Used for $include=jobs on certificate/customer fetch APIs, and as the request/response body for the standalone Jobs CRUD endpoints. */
export type AvalaraJobModel = {
	/** The unique ID number of this job. */
	id?: number | null;
	/** The job number of this job. */
	jobNumber?: string | null;
	/** The name of this job. */
	name?: string | null;
	/** The date when this job was created. */
	createdDate?: string | null;
	/** The date when this job was last modified. */
	modifiedDate?: string | null;
	exposureZone?: AvalaraExposureZoneModel | null;
	/** A list of phases associated with this job. You can fetch this data by specifying `$include=phases` when calling a job fetch API. Use `$include=phases,tasks` to also expand the tasks within each phase. */
	phases?: Array<AvalaraJobPhaseModel> | null;
};

export type AvalaraJobModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraJobModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** A phase within a certificate job. */
export type AvalaraJobPhaseModel = {
	/** The unique ID number of this phase. */
	id?: number | null;
	/** The name of this phase. */
	name?: string | null;
	/** The ID of the job this phase belongs to. */
	jobId?: number | null;
	/** The unique code for this phase. */
	phaseCode?: string | null;
	/** The date when this phase was created. */
	createdDate?: string | null;
	/** The date when this phase was last modified. */
	modifiedDate?: string | null;
	/** A list of tasks within this phase. */
	tasks?: Array<AvalaraJobTaskModel> | null;
};

/** A task within a certificate job phase. */
export type AvalaraJobTaskModel = {
	/** The unique ID number of this task. */
	id?: number | null;
	/** The ID of the phase this task belongs to. */
	phaseId?: number | null;
	/** The name of this task. */
	name?: string | null;
	/** The unique code for this task. */
	taskCode?: string | null;
	/** The date when this task was created. */
	createdDate?: string | null;
	/** The date when this task was last modified. */
	modifiedDate?: string | null;
};

/** Represents JurisName Model */
export type AvalaraJurisNameModel = {
	/** Value */
	jurisName?: string | null;
};

export type AvalaraJurisNameModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraJurisNameModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents information about a single legal taxing jurisdiction with parent jurisdiction */
export type AvalaraJurisdictionHierarchyModel = {
	/** ParentId of the Jurisdiction */
	parentId?: number | null;
	/** List of Nexus details associated with the jurisdiction */
	nexus?: Array<AvalaraJurisdictionNexusModel> | null;
	/** The code that is used to identify this jurisdiction */
	code?: string | null;
	/** The name of this jurisdiction */
	name?: string | null;
	/** The type of the jurisdiction, indicating whether it is a country, state/region, city, for example. */
	type?: string | null;
	/** The base rate of tax specific to this jurisdiction. */
	rate?: number | null;
	/** The "Sales" tax rate specific to this jurisdiction. */
	salesRate?: number | null;
	/** The Avalara-supplied signature code for this jurisdiction. */
	signatureCode?: string | null;
	/** Name or ISO 3166 code identifying the region within the country. This field supports many different region identifiers: * Two and three character ISO 3166 region codes * Fully spelled out names of the region in ISO supported languages * Common alternative spellings for many regions For a full… */
	region?: string | null;
	/** The "Seller's Use" tax rate specific to this jurisdiction. */
	useRate?: number | null;
	/** The city name of this jurisdiction */
	city?: string | null;
	/** The county name of this jurisdiction */
	county?: string | null;
	/** Name or ISO 3166 code identifying the country of this jurisdiction. This field supports many different country identifiers: * Two character ISO 3166 codes * Three character ISO 3166 codes * Fully spelled out names of the country in ISO supported languages * Common alternative spellings for many… */
	country?: string | null;
	/** A short name of the jurisidiction */
	shortName?: string | null;
	/** State FIPS code */
	stateFips?: string | null;
	/** County FIPS code */
	countyFips?: string | null;
	/** City FIPS code */
	placeFips?: string | null;
	/** Unique AvaTax Id of this Jurisdiction */
	id?: number | null;
	/** The date this jurisdiction starts to take effect on tax calculations */
	effectiveDate?: string | null;
	/** The date this jurisdiction stops to take effect on tax calculations */
	endDate?: string | null;
	/** The isAcm specific to this jurisdiction. */
	isAcm?: boolean | null;
	/** The isSst specific to this jurisdiction. */
	isSst?: boolean | null;
	/** The CreateDate specific to this jurisdiction. */
	createDate?: string | null;
	/** IsLocalAdmin. */
	isLocalAdmin?: boolean | null;
	/** ModifiedDate */
	modifiedDate?: string | null;
	/** TaxAuthorityTypeId. */
	taxAuthorityTypeId?: number | null;
};

export type AvalaraJurisdictionHierarchyModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraJurisdictionHierarchyModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents information about a single legal taxing jurisdiction */
export type AvalaraJurisdictionModel = {
	/** The code that is used to identify this jurisdiction */
	code?: string | null;
	/** The name of this jurisdiction */
	name?: string | null;
	/** The type of the jurisdiction, indicating whether it is a country, state/region, city, for example. */
	type?: string | null;
	/** The base rate of tax specific to this jurisdiction. */
	rate?: number | null;
	/** The "Sales" tax rate specific to this jurisdiction. */
	salesRate?: number | null;
	/** The Avalara-supplied signature code for this jurisdiction. */
	signatureCode?: string | null;
	/** Name or ISO 3166 code identifying the region within the country. This field supports many different region identifiers: * Two and three character ISO 3166 region codes * Fully spelled out names of the region in ISO supported languages * Common alternative spellings for many regions For a full… */
	region?: string | null;
	/** The "Seller's Use" tax rate specific to this jurisdiction. */
	useRate?: number | null;
	/** The city name of this jurisdiction */
	city?: string | null;
	/** The county name of this jurisdiction */
	county?: string | null;
	/** Name or ISO 3166 code identifying the country of this jurisdiction. This field supports many different country identifiers: * Two character ISO 3166 codes * Three character ISO 3166 codes * Fully spelled out names of the country in ISO supported languages * Common alternative spellings for many… */
	country?: string | null;
	/** A short name of the jurisidiction */
	shortName?: string | null;
	/** State FIPS code */
	stateFips?: string | null;
	/** County FIPS code */
	countyFips?: string | null;
	/** City FIPS code */
	placeFips?: string | null;
	/** Unique AvaTax Id of this Jurisdiction */
	id?: number | null;
	/** The date this jurisdiction starts to take effect on tax calculations */
	effectiveDate?: string | null;
	/** The date this jurisdiction stops to take effect on tax calculations */
	endDate?: string | null;
	/** The isAcm specific to this jurisdiction. */
	isAcm?: boolean | null;
	/** The isSst specific to this jurisdiction. */
	isSst?: boolean | null;
	/** The CreateDate specific to this jurisdiction. */
	createDate?: string | null;
	/** IsLocalAdmin. */
	isLocalAdmin?: boolean | null;
	/** ModifiedDate */
	modifiedDate?: string | null;
	/** TaxAuthorityTypeId. */
	taxAuthorityTypeId?: number | null;
};

export type AvalaraJurisdictionModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraJurisdictionModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Model to represent the detail of NexusTaxTpeGroup and TaxName for Jurisdiction */
export type AvalaraJurisdictionNexusModel = {
	/** TaxTypeGroupId for Nexus of Jurisdiction */
	taxTypeGroupId?: string | null;
	/** NexusTaxTypeGroupId for Nexus of Jurisdiction */
	nexusTaxTypeGroupId?: string | null;
	/** TaxName for Nexus of Jurisdiction */
	taxName?: string | null;
	/** Shows if system nexus records are associated with tax collection */
	taxableNexus?: boolean | null;
};

/** Represents an override of tax jurisdictions for a specific address. During the time period represented by EffDate through EndDate, all tax decisions for addresses matching this override object will be assigned to the list of jurisdictions designated in this object. */
export type AvalaraJurisdictionOverrideModel = {
	/** The unique ID number of this override. */
	id?: number | null;
	/** The unique ID number assigned to this account. */
	accountId?: number | null;
	/** A description of why this jurisdiction override was created. */
	description?: string | null;
	/** The street address of the physical location affected by this override. */
	line1?: string | null;
	/** The city address of the physical location affected by this override. */
	city?: string | null;
	/** Name or ISO 3166 code identifying the region within the country to be affected by this override. Note that only United States addresses are affected by the jurisdiction override system. This field supports many different region identifiers: * Two and three character ISO 3166 region codes * Fully… */
	region?: string | null;
	/** The two character ISO-3166 country code of the country affected by this override. Note that only United States addresses are affected by the jurisdiction override system. */
	country?: string | null;
	/** The postal code of the physical location affected by this override. */
	postalCode?: string | null;
	/** The date when this override first takes effect. Set this value to null to affect all dates up to the end date. */
	effectiveDate?: string | null;
	/** The date when this override will cease to take effect. Set this value to null to never expire. */
	endDate?: string | null;
	/** The date when this record was created. */
	createdDate?: string | null;
	/** The User ID of the user who created this record. */
	createdUserId?: number | null;
	/** The date/time when this record was last modified. */
	modifiedDate?: string | null;
	/** The user ID of the user who last modified this record. */
	modifiedUserId?: number | null;
	/** A list of the tax jurisdictions that will be assigned to this overridden address. */
	jurisdictions?: Array<AvalaraJurisdictionModel> | null;
	/** The TaxRegionId of the new location affected by this jurisdiction override. */
	taxRegionId?: number | null;
	/** The radius, in miles, associated with this jurisdiction override. Supported values are 5, 10, 20, 30, and 40. New overrides default to 5 when omitted */
	radius?: number | null;
	/** The boundary level of this override */
	boundaryLevel?: string | null;
	/** True if this is a default boundary */
	isDefault?: boolean | null;
};

export type AvalaraJurisdictionOverrideModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraJurisdictionOverrideModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents a Jurisdiction with applicable TaxType, TaxSubType and RateType. */
export type AvalaraJurisdictionRateTypeTaxTypeMappingModel = {
	/** The unique ID number of this Jurisdiction RateType TaxType Mapping. */
	id?: number | null;
	/** Name or ISO 3166 code identifying the country of this jurisdiction. This field supports many different country identifiers: * Two character ISO 3166 codes * Three character ISO 3166 codes * Fully spelled out names of the country in ISO supported languages * Common alternative spellings for many… */
	country?: string | null;
	/** Name or ISO 3166 code identifying the region of this jurisdiction. This field supports many different region identifiers: * Two and three character ISO 3166 region codes * Fully spelled out names of the region in ISO supported languages * Common alternative spellings for many regions For a full… */
	state?: string | null;
	/** Jurisdiction TypeId */
	jurisdictionType?: string | null;
	/** Jurisdiction Code */
	jurisdictionCode?: string | null;
	/** Jurisdiction long name */
	longName?: string | null;
	/** Tax Type to which this jurisdiction is applicable */
	taxTypeId?: string | null;
	/** Tax Type to which this jurisdiction is applicable */
	taxSubTypeId?: string | null;
	/** Tax Type Group to which this jurisdiction is applicable */
	taxTypeGroupId?: string | null;
	/** Rate Type to which this jurisdiction is applicable */
	rateTypeId?: string | null;
	/** StateFips value of this jurisdiction */
	stateFips?: string | null;
	/** The date this jurisdiction starts to take effect on tax calculations */
	effectiveDate?: string | null;
	/** The date this jurisdiction stops to take effect on tax calculations */
	endDate?: string | null;
};

export type AvalaraJurisdictionRateTypeTaxTypeMappingModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraJurisdictionRateTypeTaxTypeMappingModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** One tax type + subtype combination for a jurisdiction. */
export type AvalaraJurisdictionTaxTypesAndSubTypesModel = {
	/** ID of the tax type. */
	taxTypeId?: string | null;
	/** Text description of the tax type. */
	taxTypeDescription?: string | null;
	/** ID of the tax subtype. */
	taxSubTypeId?: string | null;
	/** Text description of the tax subtype. */
	taxSubTypeDescription?: string | null;
	/** Summary tax type display name derived from tax type and subtype. */
	jurisdictionTaxTypeSubtypeDescription?: string | null;
	/** Populated when `$includeRateTypes=true` (default). Empty when rate types are omitted. */
	rateTypes?: Array<AvalaraRateTypesModel> | null;
};

export type AvalaraJurisdictionTaxTypesAndSubTypesModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraJurisdictionTaxTypesAndSubTypesModel> | null;
	'@nextLink'?: string | null;
};

/** The model for liability parameters definitions */
export type AvalaraLiabilityParametersModel = {
	/** The type of Returns liability report to be generated */
	liabilityType?: string | null;
	/** The type of Returns report to be generated */
	returnsReportType?: string | null;
	/** The Hospitality Account ID with Subscription Type as AvaLoding */
	hospitalityAccountId?: number | null;
	/** Filter report based on the year */
	year?: number | null;
	/** Filter report based on the month. Accepts a single integer value between 1 and 12 representing the calendar month. Validation behavior: - If an invalid value is provided, the Execute button will be disabled in Swagger UI - Invalid month value will result in a JsonFormatError when called through… */
	month?: number | null;
	/** Filter report based on the country code */
	country?: string | null;
	/** Filter report based on the region code or state code */
	region?: string | null;
};

/** Represents one line item in a transaction */
export type AvalaraLineItemModel = {
	/** The line number of this line within the document. This can be any text that is useful to you, such as numeric line numbers, alphabetic line numbers, or other text. */
	number?: string | null;
	/** Quantity of items in this line. This quantity value should always be a positive value representing the quantity of product that changed hands, even when handling returns or refunds. If not provided, or if set to zero, the quantity value is assumed to be one (1). */
	quantity?: number | null;
	/** Total amount for this line. The amount represents the net currency value that changed hands from the customer (represented by the `customerCode` field) to the company (represented by the `companyCode`) field. For sale transactions, this value must be positive. It indicates the amount of money… */
	amount?: number | null;
	addresses?: AvalaraAddressesModel | null;
	/** Tax Code - System or Custom Tax Code. You can use your own tax code mapping or standard Avalara tax codes. For a full list of tax codes, see `ListTaxCodes`. */
	taxCode?: string | null;
	/** DEPRECATED - Date: 10/16/2017, Version: 17.11, Message: Please use `entityUseCode` instead. */
	customerUsageType?: string | null;
	/** Entity Use Code - The client application customer or usage type. This field allows you to designate a type of usage that may make this transaction considered exempt by reason of exempt usage. For a list of entity use codes, see the Definitions API `ListEntityUseCodes`. */
	entityUseCode?: string | null;
	/** Item Code (SKU). If you provide an `itemCode` field, the AvaTax API will look up the item you created with the `CreateItems` API call and use all the information available about that item for this transaction. */
	itemCode?: string | null;
	/** The customer Tax Id Number (tax_number) associated with a certificate - Sales tax calculation requests first determine if there is an applicable ECMS entry available, and will utilize it for exemption processing. If no applicable ECMS entry is available, the AvaTax service will determine if an… */
	exemptionCode?: string | null;
	/** True if the document discount should be applied to this line. If this value is false, or not provided, discounts will not be applied to this line even if they are specified on the root `discount` element. */
	discounted?: boolean | null;
	/** Indicates whether the `amount` for this line already includes tax. If this value is `true`, the final price of this line including tax will equal the value in `amount`. If this value is `null` or `false`, the final price will equal `amount` plus whatever taxes apply to this line. */
	taxIncluded?: boolean | null;
	/** Revenue Account (Customer Defined Field). This field is available for you to use to provide whatever information your implementation requires. It does not affect tax calculation. */
	revenueAccount?: string | null;
	/** Ref1 (Customer Defined Field) This field is available for you to use to provide whatever information your implementation requires. It does not affect tax calculation. */
	ref1?: string | null;
	/** Ref2 (Customer Defined Field) This field is available for you to use to provide whatever information your implementation requires. It does not affect tax calculation. */
	ref2?: string | null;
	/** Item description. For Streamlined Sales Tax (SST) customers, this field is required if an unmapped `itemCode` is used. */
	description?: string | null;
	/** VAT business identification number for the customer for this line item. If you leave this field empty, this line item will use whatever business identification number you provided at the transaction level. If you specify a VAT business identification number for the customer in this transaction… */
	businessIdentificationNo?: string | null;
	taxOverride?: AvalaraTaxOverrideModel | null;
	/** Special parameters that apply to this line within this transaction. To get a full list of available parameters, please use the `ListParameters` API. */
	parameters?: Array<AvalaraTransactionLineParameterModel> | null;
	/** Custom user fields/flex fields for this line. */
	userDefinedFields?: Array<AvalaraTransactionLineUserDefinedFieldModel> | null;
	/** The Item code for Custom Duty / Global Import tax determination Harmonized Tariff System code for this transaction. For a list of harmonized tariff codes, see the Definitions API for harmonized tariff codes. */
	hsCode?: string | null;
	/** DEPRECATED - Date: 04/15/2021, Version: 21.4, Message: Please use merchantSellerIdentifier instead. ID of the merchant selling on the Marketplace. This field must be populated by Marketplace. */
	merchantSellerId?: number | null;
	/** ID of the merchant selling on the Marketplace. This field must be populated by Marketplace. */
	merchantSellerIdentifier?: string | null;
	/** This field will identify who is remitting Marketplace or Seller. This field must be populated by Marketplace. */
	marketplaceLiabilityType?: string | null;
	/** The transaction's original ID in its origination system */
	originationDocumentId?: string | null;
	/** Synonym of Marketplace Origination. Name of the Marketplace where the transaction originated from. */
	originationSite?: string | null;
	/** Product category breadcrumbs. This is the full path to the category where item is included. Categories should be separated by “ > “. Multiple category paths per item are accepted. In this case, category paths should be separated by “;”. */
	category?: string | null;
	/** A long description of the product. */
	summary?: string | null;
};

/** A location where this company does business. Some jurisdictions may require you to list all locations where your company does business. */
export type AvalaraLocationModel = {
	/** The unique ID number of this location. */
	id?: number | null;
	/** The unique ID number of the company that operates at this location. */
	companyId?: number | null;
	/** A code that identifies this location. Must be unique within your company. */
	locationCode?: string | null;
	/** A friendly name for this location. */
	description?: string | null;
	/** Indicates whether this location is a physical place of business or a temporary salesperson location. */
	addressTypeId?: string | null;
	/** Indicates the type of place of business represented by this location. */
	addressCategoryId?: string | null;
	/** Indicates whether the Marketplace is outside or in USA */
	isMarketplaceOutsideUsa?: boolean | null;
	/** The first line of the physical address of this location. */
	line1?: string | null;
	/** The second line of the physical address of this location. */
	line2?: string | null;
	/** The third line of the physical address of this location. */
	line3?: string | null;
	/** The city of the physical address of this location. */
	city?: string | null;
	/** The county name of the physical address of this location. Not required. */
	county?: string | null;
	/** Name or ISO 3166 code identifying the region within the country of the physical address of this location. This field supports many different region identifiers: * Two and three character ISO 3166 region codes * Fully spelled out names of the region in ISO supported languages * Common alternative… */
	region?: string | null;
	/** The postal code or zip code of the physical address of this location. */
	postalCode?: string | null;
	/** Name or ISO 3166 code identifying the country of the physical address of this location. This field supports many different country identifiers: * Two character ISO 3166 codes * Three character ISO 3166 codes * Fully spelled out names of the country in ISO supported languages * Common alternative… */
	country?: string | null;
	/** Geospatial latitude measurement, in Decimal Degrees floating point format. If provided along with longitude, these coordinates will be used for tax calculations and will take precedence over the address fields. */
	latitude?: number | null;
	/** Geospatial longitude measurement, in Decimal Degrees floating point format. If provided along with latitude, these coordinates will be used for tax calculations and will take precedence over the address fields. */
	longitude?: number | null;
	/** Set this flag to true to indicate that this is the default location for this company. */
	isDefault?: boolean | null;
	/** Set this flag to true to indicate that this location has been registered with a tax authority. */
	isRegistered?: boolean | null;
	/** If this location has a different business name from its legal entity name, specify the "Doing Business As" name for this location. */
	dbaName?: string | null;
	/** A friendly name for this location. */
	outletName?: string | null;
	/** The date when this location was opened for business, or null if not known. */
	effectiveDate?: string | null;
	/** If this place of business has closed, the date when this location closed business. */
	endDate?: string | null;
	/** The most recent date when a transaction was processed for this location. Set by AvaTax. */
	lastTransactionDate?: string | null;
	/** The date when this location was registered with a tax authority. Not required. */
	registeredDate?: string | null;
	/** The date when this record was created. */
	createdDate?: string | null;
	/** The User ID of the user who created this record. */
	createdUserId?: number | null;
	/** The date/time when this record was last modified. */
	modifiedDate?: string | null;
	/** The user ID of the user who last modified this record. */
	modifiedUserId?: number | null;
	/** Extra information required by certain jurisdictions for filing. For a list of settings recognized by Avalara, query the endpoint "/api/v2/definitions/locationquestions". To determine the list of settings required for this location, query the endpoint "/api/v2/companies/(id)/locations/(id)/validate". */
	settings?: Array<AvalaraLocationSettingModel> | null;
	/** List of location parameters. */
	parameters?: Array<AvalaraLocationParameterModel> | null;
};

export type AvalaraLocationModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraLocationModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** The parameter associated with a company location. */
export type AvalaraLocationParameterModel = {
	/** The ID number of the parameter. */
	id?: number | null;
	/** The parameter's name. */
	name?: string | null;
	/** The parameter's value. */
	unit?: string | null;
	/** The value of the parameter. */
	value?: string | null;
	/** The ID of the company location the parameter associated with. */
	locationId?: number | null;
	/** The date when this record was created. */
	createdDate?: string | null;
	/** The User ID of the user who created this record. */
	createdUserId?: number | null;
	/** The date when this record was last modified. */
	modifiedDate?: string | null;
	/** The User ID of the user who last modified this record. */
	modifiedUserId?: number | null;
};

export type AvalaraLocationParameterModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraLocationParameterModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Information about questions that the local jurisdictions require for each location */
export type AvalaraLocationQuestionModel = {
	/** The unique ID number of this location setting type */
	id?: number | null;
	/** This is the prompt for this question */
	question?: string | null;
	/** If additional information is available about the location setting, this contains descriptive text to help you identify the correct value to provide in this setting. */
	description?: string | null;
	/** If available, this regular expression will verify that the input from the user is in the expected format. */
	regularExpression?: string | null;
	/** If available, this is an example value that you can demonstrate to the user to show what is expected. */
	exampleValue?: string | null;
	/** Indicates which jurisdiction requires this question */
	jurisdictionName?: string | null;
	/** Indicates which type of jurisdiction requires this question */
	jurisdictionType?: string | null;
	/** Indicates the country that this jurisdiction belongs to */
	jurisdictionCountry?: string | null;
	/** Indicates the state, region, or province that this jurisdiction belongs to */
	jurisdictionRegion?: string | null;
	/** Help and guidance for this specific question */
	helpText?: string | null;
	/** Maximum length of the answer string */
	maxLength?: number | null;
	/** True if this question must be answered for this filing calendar */
	required?: boolean | null;
	/** Data type of the answer */
	dataType?: string | null;
	staticOptions?: string | null;
	unique?: boolean | null;
};

export type AvalaraLocationQuestionModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraLocationQuestionModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents the answer to one local jurisdiction question for a location. */
export type AvalaraLocationSettingModel = {
	/** The unique ID number of the location question answered. */
	questionId?: number | null;
	/** The name of the question */
	questionName?: string | null;
	/** The answer the user provided. */
	value?: string | null;
	/** The date when this record was created. */
	createdDate?: string | null;
	/** The User ID of the user who created this record. */
	createdUserId?: number | null;
	/** The date when this record was last modified. */
	modifiedDate?: string | null;
	/** The User ID of the user who last modified this record. */
	modifiedUserId?: number | null;
};

/** Tells you whether this location object has been correctly set up to the local jurisdiction's standards */
export type AvalaraLocationValidationModel = {
	/** True if the location has a value for each jurisdiction-required setting. The user is required to ensure that the values are correct according to the jurisdiction; this flag does not indicate whether the taxing jurisdiction has accepted the data you have provided. */
	settingsValidated?: boolean | null;
	/** A list of settings that must be defined for this location */
	requiredSettings?: Array<AvalaraLocationQuestionModel> | null;
};

/** Marketplace Location Output model */
export type AvalaraMarketplaceLocationModel = {
	/** Marketplace Location State */
	region?: string | null;
	/** Marketplace Location Country */
	country?: string | null;
	/** Marketplace Location Id */
	marketplaceId?: string | null;
	/** Marketplace Location */
	marketplace?: string | null;
	/** Marketplace Location Adoption Date */
	marketplaceAdoptionDate?: string | null;
	/** Marketplace Location End Date */
	marketplaceEndDate?: string | null;
	/** Marketplace Location Legislative Effective Date */
	legislativeEffectiveDate?: string | null;
	/** Marketplace Location Enforcement Date */
	enforcementDate?: string | null;
	/** Marketplace Location Created Date */
	createdDate?: string | null;
	/** Marketplace Location Modified Date */
	modifiedDate?: string | null;
};

export type AvalaraMarketplaceLocationModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraMarketplaceLocationModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Marketplace Location Output model */
export type AvalaraMarketplaceModel = {
	/** Marketplace Location Id */
	marketplaceId?: string | null;
	/** Marketplace Location */
	marketplace?: string | null;
};

export type AvalaraMarketplaceModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraMarketplaceModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** A company and account */
export type AvalaraMrsCompanyModel = {
	/** The unique ID number of this company. */
	companyId?: number | null;
	/** The name of this company, as shown to customers. */
	companyName?: string | null;
	/** The unique ID number of the account this company belongs to. */
	accountId?: number | null;
	/** The name of this account, as shown to customers. */
	accountName?: string | null;
	/** The taxpayer identification number for the company */
	tin?: string | null;
	/** The company code for the company */
	companyCode?: string | null;
	/** The date when this record was created. */
	createdDate?: string | null;
	/** The User ID of the user who created this record. */
	createdUserId?: number | null;
	/** The date/time when this record was last modified. */
	modifiedDate?: string | null;
	/** The user ID of the user who last modified this record. */
	modifiedUserId?: number | null;
};

export type AvalaraMrsCompanyModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraMrsCompanyModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents one line item in a MultiDocument transaction */
export type AvalaraMultiDocumentLineItemModel = {
	/** Specify the code of the company for this line of transaction. If you leave this value null, the `companyCode` at the root level will be used instead. */
	companyCode?: string | null;
	/** Sets the sale location code (Outlet ID) for reporting this document to the tax authority. If you leave this value `null`, the `reportingLocationCode` at the root level will be used instead. */
	reportingLocationCode?: string | null;
	/** The line number of this line within the document. This can be any text that is useful to you, such as numeric line numbers, alphabetic line numbers, or other text. */
	number?: string | null;
	/** Quantity of items in this line. This quantity value should always be a positive value representing the quantity of product that changed hands, even when handling returns or refunds. If not provided, or if set to zero, the quantity value is assumed to be one (1). */
	quantity?: number | null;
	/** Total amount for this line. The amount represents the net currency value that changed hands from the customer (represented by the `customerCode` field) to the company (represented by the `companyCode`) field. For sale transactions, this value must be positive. It indicates the amount of money… */
	amount?: number | null;
	addresses?: AvalaraAddressesModel | null;
	/** Tax Code - System or Custom Tax Code. You can use your own tax code mapping or standard Avalara tax codes. For a full list of tax codes, see `ListTaxCodes`. */
	taxCode?: string | null;
	/** DEPRECATED - Date: 10/16/2017, Version: 17.11, Message: Please use `entityUseCode` instead. */
	customerUsageType?: string | null;
	/** Entity Use Code - The client application customer or usage type. This field allows you to designate a type of usage that may make this transaction considered exempt by reason of exempt usage. For a list of entity use codes, see the Definitions API `ListEntityUseCodes`. */
	entityUseCode?: string | null;
	/** Item Code (SKU). If you provide an `itemCode` field, the AvaTax API will look up the item you created with the `CreateItems` API call and use all the information available about that item for this transaction. */
	itemCode?: string | null;
	/** The customer Tax Id Number (tax_number) associated with a certificate - Sales tax calculation requests first determine if there is an applicable ECMS entry available, and will utilize it for exemption processing. If no applicable ECMS entry is available, the AvaTax service will determine if an… */
	exemptionCode?: string | null;
	/** True if the document discount should be applied to this line. If this value is false, or not provided, discounts will not be applied to this line even if they are specified on the root `discount` element. */
	discounted?: boolean | null;
	/** Indicates whether the `amount` for this line already includes tax. If this value is `true`, the final price of this line including tax will equal the value in `amount`. If this value is `null` or `false`, the final price will equal `amount` plus whatever taxes apply to this line. */
	taxIncluded?: boolean | null;
	/** Revenue Account (Customer Defined Field). This field is available for you to use to provide whatever information your implementation requires. It does not affect tax calculation. */
	revenueAccount?: string | null;
	/** Ref1 (Customer Defined Field) This field is available for you to use to provide whatever information your implementation requires. It does not affect tax calculation. */
	ref1?: string | null;
	/** Ref2 (Customer Defined Field) This field is available for you to use to provide whatever information your implementation requires. It does not affect tax calculation. */
	ref2?: string | null;
	/** Item description. For Streamlined Sales Tax (SST) customers, this field is required if an unmapped `itemCode` is used. */
	description?: string | null;
	/** VAT business identification number for the customer for this line item. If you leave this field empty, this line item will use whatever business identification number you provided at the transaction level. If you specify a VAT business identification number for the customer in this transaction… */
	businessIdentificationNo?: string | null;
	taxOverride?: AvalaraTaxOverrideModel | null;
	/** Special parameters that apply to this line within this transaction. To get a full list of available parameters, please use the `ListParameters` API. */
	parameters?: Array<AvalaraTransactionLineParameterModel> | null;
	/** Custom user fields/flex fields for this line. */
	userDefinedFields?: Array<AvalaraTransactionLineUserDefinedFieldModel> | null;
	/** The Item code for Custom Duty / Global Import tax determination Harmonized Tariff System code for this transaction. For a list of harmonized tariff codes, see the Definitions API for harmonized tariff codes. */
	hsCode?: string | null;
	/** DEPRECATED - Date: 04/15/2021, Version: 21.4, Message: Please use merchantSellerIdentifier instead. ID of the merchant selling on the Marketplace. This field must be populated by Marketplace. */
	merchantSellerId?: number | null;
	/** ID of the merchant selling on the Marketplace. This field must be populated by Marketplace. */
	merchantSellerIdentifier?: string | null;
	/** This field will identify who is remitting Marketplace or Seller. This field must be populated by Marketplace. */
	marketplaceLiabilityType?: string | null;
	/** The transaction's original ID in its origination system */
	originationDocumentId?: string | null;
	/** Synonym of Marketplace Origination. Name of the Marketplace where the transaction originated from. */
	originationSite?: string | null;
	/** Product category breadcrumbs. This is the full path to the category where item is included. Categories should be separated by “ > “. Multiple category paths per item are accepted. In this case, category paths should be separated by “;”. */
	category?: string | null;
	/** A long description of the product. */
	summary?: string | null;
};

/** A MultiDocument transaction represents a sale or purchase that occurred between more than two companies. A traditional transaction requires exactly two parties: a seller and a buyer. MultiDocument transactions can involve a marketplace of vendors, each of which contributes some portion of the… */
export type AvalaraMultiDocumentModel = {
	/** The unique ID number of this MultiDocument object. */
	id?: number | null;
	/** The unique ID number of the AvaTax customer account that created this MultiDocument object. */
	accountId?: number | null;
	/** The transaction code of the MultiDocument transaction. All individual transactions within this MultiDocument object will have this code as a prefix. */
	code?: string | null;
	/** Indicates the type of MultiDocument transaction. Common values are: * SalesOrder - An estimate that is not permanently recorded * SalesInvoice - An invoice that can be reported on a tax return For more information about document types, see… */
	type?: string | null;
	/** The user ID of the user who created this record. */
	createdUserId?: number | null;
	/** The date/time when this record was created. */
	createdDate?: string | null;
	/** The date/time when this record was last modified. */
	modifiedDate?: string | null;
	/** The user ID of the user who last modified this record. */
	modifiedUserId?: number | null;
	/** A separate document will exist for each unique combination of buyer and seller in this MultiDocument transaction. */
	documents?: Array<AvalaraTransactionModel> | null;
};

export type AvalaraMultiDocumentModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraMultiDocumentModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Response model for natural language search */
export type AvalaraNaturalLanguageSearchResponseModel = {
	/** Intent of the search query (e.g., "GET" for read operations, "WRITE" for write operations) */
	intent?: string | null;
	/** Structured filters extracted from the natural language query */
	filters?: Record<string, AvalaraFilterValue> | null;
};

/** Contains information about nexus jurisdictions that were declared as a result of a call to `DeclareNexusByAddress`. For each address, this object model contains a list of the nexus objects that were declared according to the geocoding that corresponds to this address. */
export type AvalaraNexusByAddressModel = {
	address?: AvalaraDeclareNexusByAddressModel | null;
	/** List of all nexus objects that were affected by declaring nexus at the address specified by `address`. */
	declaredNexus?: Array<AvalaraNexusModel> | null;
};

/** Identifies all nexus that match a particular tax form */
export type AvalaraNexusByTaxFormModel = {
	/** The code of the tax form that was requested */
	formCode?: string | null;
	/** The company ID of the company that was used to load the companyNexus array. If this value is null, no company data was loaded. */
	companyId?: number | null;
	/** A list of all Avalara-defined nexus that are relevant to this tax form */
	nexusDefinitions?: Array<AvalaraNexusModel> | null;
	/** A list of all currently-defined company nexus that are related to this tax form */
	companyNexus?: Array<AvalaraNexusModel> | null;
};

/** Represents a declaration of nexus within a particular taxing jurisdiction. To create a nexus declaration for your company, you must first call the Definitions API `ListNexus` to obtain a list of Avalara-defined nexus. Once you have determined which nexus you wish to declare, you should customize… */
export type AvalaraNexusModel = {
	/** The unique ID number of this declaration of nexus. This field is defined automatically when you declare nexus. You do not need to provide a value for this field. */
	id?: number | null;
	/** The unique ID number of the company that declared nexus. This field is user-selectable and should be provided when creating or updating a nexus object. */
	companyId?: number | null;
	/** Name or ISO 3166 code identifying the country in which this company declared nexus. This field is defined by Avalara. All Avalara-defined fields must match an Avalara-defined nexus object found by calling `ListNexus`. */
	country?: string | null;
	/** Name or ISO 3166 code identifying the region within the country. This field is defined by Avalara. All Avalara-defined fields must match an Avalara-defined nexus object found by calling `ListNexus`. */
	region?: string | null;
	/** DEPRECATED - Date: 12/20/2017, Version: 18.1, Message: Please use jurisdictionTypeId instead. The jurisdiction type of the jurisdiction in which this company declared nexus. */
	jurisTypeId?: string | null;
	/** The type of the jurisdiction in which this company declared nexus. This field is defined by Avalara. All Avalara-defined fields must match an Avalara-defined nexus object found by calling `ListNexus`. */
	jurisdictionTypeId?: string | null;
	/** The code identifying the jurisdiction in which this company declared nexus. This field is defined by Avalara. All Avalara-defined fields must match an Avalara-defined nexus object found by calling `ListNexus`. */
	jurisCode?: string | null;
	/** The common name of the jurisdiction in which this company declared nexus. This field is defined by Avalara. All Avalara-defined fields must match an Avalara-defined nexus object found by calling `ListNexus`. */
	jurisName?: string | null;
	/** The date when this nexus began. If not known, set to null. This field is user-selectable and should be provided when creating or updating a nexus object. */
	effectiveDate?: string | null;
	/** If this nexus will end or has ended on a specific date, set this to the date when this nexus ends. This field is user-selectable and should be provided when creating or updating a nexus object. */
	endDate?: string | null;
	/** The short name of the jurisdiction. This field is defined by Avalara. All Avalara-defined fields must match an Avalara-defined nexus object found by calling `ListNexus`. */
	shortName?: string | null;
	/** The signature code of the boundary region as defined by Avalara. This field is defined by Avalara. All Avalara-defined fields must match an Avalara-defined nexus object found by calling `ListNexus`. */
	signatureCode?: string | null;
	/** The state assigned number of this jurisdiction. This field is defined by Avalara. All Avalara-defined fields must match an Avalara-defined nexus object found by calling `ListNexus`. */
	stateAssignedNo?: string | null;
	/** The type of nexus that this company is declaring. If you are voluntarily declaring nexus in a jurisdiction, you should select `SalesOrSellersUseTax` for your nexus type option. This option allows you to calculate tax correctly whether you are selling in-state or shipping from an out-of-state… */
	nexusTypeId?: string | null;
	/** Indicates whether this nexus is defined as origin or destination nexus. This field is defined by Avalara. All Avalara-defined fields must match an Avalara-defined nexus object found by calling `ListNexus`. */
	sourcing?: string | null;
	/** True if you are also declaring local nexus within this jurisdiction. Many U.S. states have options for declaring nexus in local jurisdictions as well as within the state. This field is defined by Avalara. All Avalara-defined fields must match an Avalara-defined nexus object found by calling… */
	hasLocalNexus?: boolean | null;
	/** If you are declaring local nexus within this jurisdiction, this indicates whether you are declaring only a specified list of local jurisdictions, all state-administered local jurisdictions, or all local jurisdictions. This field is user-selectable and should be provided when creating or updating… */
	localNexusTypeId?: string | null;
	/** Set this value to true if your company has a permanent establishment within this jurisdiction. This field is user-selectable and should be provided when creating or updating a nexus object. */
	hasPermanentEstablishment?: boolean | null;
	/** Optional - the tax identification number under which you declared nexus. This field is user-selectable and should be provided when creating or updating a nexus object. */
	taxId?: string | null;
	/** DEPRECATED - Date: 4/29/2017, Version: 19.4, Message: Please use isSSTActive instead. For the United States, this flag indicates whether this particular nexus falls within a U.S. State that participates in the Streamlined Sales Tax program. For countries other than the US, this flag is null.… */
	streamlinedSalesTax?: boolean | null;
	/** For the United States, this flag indicates whether this particular nexus falls within a U.S. State that participates in the Streamlined Sales Tax program and if the account associated with the Nexus has an active AvaTaxCsp subscription. For countries other than the US, this flag is null. This… */
	isSSTActive?: boolean | null;
	/** The date when this record was created. This field is defined automatically when you declare nexus. You do not need to provide a value for this field. */
	createdDate?: string | null;
	/** The User ID of the user who created this record. This field is defined automatically when you declare nexus. You do not need to provide a value for this field. */
	createdUserId?: number | null;
	/** The date/time when this record was last modified. This field is defined automatically when you declare nexus. You do not need to provide a value for this field. */
	modifiedDate?: string | null;
	/** The user ID of the user who last modified this record. This field is defined automatically when you declare nexus. You do not need to provide a value for this field. */
	modifiedUserId?: number | null;
	/** The type group of nexus that this company is declaring Use [ListTaxTypeGroups](https://developer.avalara.com/api-reference/avatax/rest/v2/methods/Definitions/ListTaxTypeGroups/) API for a list of nexus tax type groups. This field is defined by Avalara. All Avalara-defined fields must match an… */
	taxTypeGroup?: string | null;
	/** The type of nexus that this company is declaring.Replaces NexusTypeId. Use [ListNexusTaxTypeGroups](https://developer.avalara.com/api-reference/avatax/rest/v2/methods/Definitions/ListNexusTaxTypeGroups/) API for a list of nexus tax type groups. This field is defined by Avalara. All… */
	nexusTaxTypeGroup?: string | null;
	/** A unique ID number of the tax authority that is associated with this nexus. This field is defined by Avalara. All Avalara-defined fields must match an Avalara-defined nexus object found by calling `ListNexus`. */
	taxAuthorityId?: number | null;
	/** For nexus declarations at the country level, specifies whether this company is considered the importer of record in this nexus region. Some taxes only apply if the seller is the importer of record for a product. In cases where companies are working together to ship products, there may be mutual… */
	isSellerImporterOfRecord?: boolean | null;
	/** A description of corresponding tax type applied to the nexus. When a custom nexus is created, it'll have to be matched to a system nexus to be validated successfully. The matched system nexus has a field to describe the tax type applied to it, that field will be copied over to the nexus that is… */
	taxName?: string | null;
	/** List of nexus parameters. */
	parameters?: Array<AvalaraNexusParameterDetailModel> | null;
	/** Shows if system nexus records are associated with tax collection */
	taxableNexus?: boolean | null;
};

export type AvalaraNexusModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraNexusModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents a parameter associated with a nexus. */
export type AvalaraNexusParameterDetailModel = {
	/** The id of the parameter. */
	id?: number | null;
	/** The parameter's name. */
	name?: string | null;
	/** The value for the parameter. */
	value?: string | null;
	/** The unit of measurement code for the parameter. */
	unit?: string | null;
	/** The nexus id */
	nexusId?: number | null;
};

export type AvalaraNexusParameterDetailModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraNexusParameterDetailModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents a group of tax types */
export type AvalaraNexusTaxTypeGroupModel = {
	/** The unique ID number of this nexus tax type group. */
	id?: number | null;
	/** The unique human readable Id of this nexus tax type group. */
	nexusTaxTypeGroupId?: string | null;
	/** The description of this nexus tax type group. */
	description?: string | null;
	/** If this tax type group requires a subscription, this contains the ID number of the subscription type required to use it. */
	subscriptionTypeId?: number | null;
	/** If this tax type group requires a subscription, this contains the friendly name of the subscription type required to use it. */
	subscriptionDescription?: string | null;
	/** The name of the tab in the AvaTax website corresponding to this tax type group. */
	tabName?: string | null;
	/** True if this tax type group is displayed in the user interface of the AvaTax website. */
	showColumn?: boolean | null;
};

export type AvalaraNexusTaxTypeGroupModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraNexusTaxTypeGroupModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Tax Authority Model */
export type AvalaraNoticeCustomerFundingOptionModel = {
	/** The unique ID number of this tax notice customer FundingOption. */
	id?: number | null;
	/** The description name of this tax authority FundingOption. */
	description?: string | null;
	/** A flag if the FundingOption is active */
	activeFlag?: boolean | null;
	/** sort order of the FundingOptions */
	sortOrder?: number | null;
};

export type AvalaraNoticeCustomerFundingOptionModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraNoticeCustomerFundingOptionModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Tax Authority Model */
export type AvalaraNoticeCustomerTypeModel = {
	/** The unique ID number of this tax notice customer type. */
	id?: number | null;
	/** The description name of this tax authority type. */
	description?: string | null;
	/** A flag if the type is active */
	activeFlag?: boolean | null;
	/** sort order of the types */
	sortOrder?: number | null;
};

export type AvalaraNoticeCustomerTypeModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraNoticeCustomerTypeModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Tax Notice FilingType Model */
export type AvalaraNoticeFilingTypeModel = {
	/** The unique ID number of this tax notice customer type. */
	id?: number | null;
	/** The description name of this tax authority type. */
	description?: string | null;
	/** A flag if the type is active */
	activeFlag?: boolean | null;
	/** sort order of the types */
	sortOrder?: number | null;
};

export type AvalaraNoticeFilingTypeModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraNoticeFilingTypeModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Tax Notice Priority Model */
export type AvalaraNoticePriorityModel = {
	/** The unique ID number of this tax notice customer Priority. */
	id?: number | null;
	/** The description name of this tax authority Priority. */
	description?: string | null;
	/** A flag if the Priority is active */
	activeFlag?: boolean | null;
	/** sort order of the Prioritys */
	sortOrder?: number | null;
};

export type AvalaraNoticePriorityModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraNoticePriorityModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Tax Notice Reason Model */
export type AvalaraNoticeReasonModel = {
	/** The unique ID number of this tax notice customer type. */
	id?: number | null;
	/** The description name of this tax authority type. */
	description?: string | null;
	/** A flag if the type is active */
	activeFlag?: boolean | null;
	/** sort order of the types */
	sortOrder?: number | null;
};

export type AvalaraNoticeReasonModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraNoticeReasonModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** NoticeResponsibility Model */
export type AvalaraNoticeResponsibilityModel = {
	/** The unique ID number of this notice responsibility. */
	id?: number | null;
	/** The description name of this notice responsibility */
	description?: string | null;
	/** Defines if the responsibility is active */
	isActive?: boolean | null;
	/** The sort order of this responsibility */
	sortOrder?: number | null;
};

export type AvalaraNoticeResponsibilityModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraNoticeResponsibilityModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** NoticeRootCause Model */
export type AvalaraNoticeRootCauseModel = {
	/** The unique ID number of this notice RootCause. */
	id?: number | null;
	/** The description name of this notice RootCause */
	description?: string | null;
	/** Defines if the RootCause is active */
	isActive?: boolean | null;
	/** The sort order of this RootCause */
	sortOrder?: number | null;
};

export type AvalaraNoticeRootCauseModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraNoticeRootCauseModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Tax Notice Status Model */
export type AvalaraNoticeStatusModel = {
	/** The unique ID number of this tax authority type. */
	id?: number | null;
	/** The description name of this tax authority type. */
	description?: string | null;
	/** True if a tax notice in this status is considered 'open' and has more work expected to be done before it is closed. */
	isOpen?: boolean | null;
	/** If a list of status values is to be displayed in a dropdown, they should be displayed in this numeric order. */
	sortOrder?: number | null;
	/** The active Flag of this tax authority type. */
	activeFlag?: boolean | null;
};

export type AvalaraNoticeStatusModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraNoticeStatusModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Tax Notice Type Model */
export type AvalaraNoticeTypeModel = {
	/** The unique ID number of this tax notice customer type. */
	id?: number | null;
	/** The description name of this tax authority type. */
	description?: string | null;
	/** A flag if the type is active */
	activeFlag?: boolean | null;
	/** sort order of the types */
	sortOrder?: number | null;
};

export type AvalaraNoticeTypeModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraNoticeTypeModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents a single notification. A notification is a message from Avalara that may have relevance to your business. You may want to regularly review notifications and then dismiss them when you are certain that you have addressed any relevant concerns raised by this notification. An example of… */
export type AvalaraNotificationModel = {
	/** The unique id of the notification. */
	id?: number | null;
	/** The unique ID number of the account that received this notification. */
	accountId?: number | null;
	/** If this notification was tied to a specific company, this will be the unique ID number of the company that received the notification. Notifications that are tied to accounts will have a `NULL` value for `companyId`. */
	companyId?: number | null;
	/** The type name of object referred to by this notification, if any. Some notifications may include information about a related data object. For example, if this notification was related to a nexus declaration, the `referenceObject` field would be `Nexus` and the `referenceId` field would be the… */
	referenceObject?: string | null;
	/** The unique reference Id number of the object referred to by this notification, if any. Some notifications may include information about a related data object. For example, if this notification was related to a nexus declaration, the `referenceObject` field would be `Nexus` and the `referenceId`… */
	referenceId?: number | null;
	/** The severity level of the notification. */
	severityLevelId?: string | null;
	/** The category of this notification. Notification categories are a useful way to group related notifications together. Category names may change over time. For Example: "Backdated Transactions" or "Nexus Jurisdiction Alerts", or "Certificate Expiration". */
	category?: string | null;
	/** The topic of this notification. Notification topics contain information about the notification. They are a summary of the issue and can help you decide what type of action to take. For Example: "Backdated Transactions" or "Nexus Jurisdiction Alerts", or "Certificate Expiration". */
	topic?: string | null;
	/** The message for this notification. This is a friendly description of the notification and any relevant information that can help you decide what kind of action, if any, to take in response. */
	message?: string | null;
	/** If this notification object requires user action to resolve, this value will be set to true. */
	needsAction?: boolean | null;
	/** If there is a specific action suggested by this notification, this is the name of the action. An action is a suggested next step such as "Review Your Tax Profile." If an action is suggested, you should give the viewer a hyperlink to the location referred to by `actionLink` and give the hyperlink… */
	actionName?: string | null;
	/** If there is a specific action suggested by this notification, this is the URL of the action. An action is a suggested next step such as "Review Your Tax Profile." If an action is suggested, you should give the viewer a hyperlink to the location referred to by `actionLink` and give the hyperlink… */
	actionLink?: string | null;
	/** If there is a specific action suggested by this notification, and if this action is requested by a specific due date, this value will be the due date for the action. An action is a suggested next step such as "Review Your Tax Profile." If an action is suggested, you should give the viewer a… */
	actionDueDate?: string | null;
	/** When a user has finished reviewing a notification, they may opt to dismiss it by calling the `DismissNotification` API. This API marks the notification as dismissed, and dismissed notifications will generally not appear in most user interfaces. */
	dismissed?: boolean | null;
	/** If this notification has been dismissed, this indicates the unique ID number of the user that dismissed the notification. */
	dismissedByUserId?: number | null;
	/** If this notification has been dismissed, this indicates the timestamp (in UTC time) when the user dismissed the notification. */
	dismissedDate?: string | null;
	/** If this notification is time sensitive, this is the latest date when the notification should be displayed to the user. */
	expireDate?: string | null;
	/** The unique ID number of the user who created the notification. */
	createdUserId?: number | null;
	/** The UTC timestamp of the time when this notification was created. */
	createdDate?: string | null;
	/** The unique ID number of the user who most recently modified this notification. */
	modifiedUserId?: number | null;
	/** The UTC timestamp of the time when this notification was last modified. */
	modifiedDate?: string | null;
};

export type AvalaraNotificationModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraNotificationModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

export type AvalaraObjectDeletedErrorModel = {
	code?: string | null;
	number?: number | null;
	message?: string | null;
	description?: string | null;
	faultCode?: string | null;
	faultSubCode?: string | null;
	helpLink?: string | null;
	refersTo?: string | null;
	severity?: string | null;
};

/** Represents the exact API request and response from the original transaction API call, if available */
export type AvalaraOriginalApiRequestResponseModel = {
	request?: AvalaraCreateTransactionModel | null;
	response?: AvalaraTransactionModel | null;
};

/** Metadata for a parameter (attribute) a UnitOfBasis uses for tax calculation, sourced from the parameter dictionary. Provided for every attribute present in the dictionary, including engine-derived ("Calculated") attributes such as Qty. */
export type AvalaraParameterMetadataModel = {
	/** The parameter name, matching an entry in the owning UnitOfBasis attributesUsed list. */
	name?: string | null;
	/** The expected data type of the parameter value (e.g. NumericMeasured, Boolean, Enumeration). */
	dataType?: string | null;
	/** A human-readable label for the parameter. */
	label?: string | null;
	/** Descriptive help text for the parameter. */
	helpText?: string | null;
	/** The attribute type (e.g. Product, Company, Transaction, Nexus). */
	attributeType?: string | null;
	/** The measurement type code for the parameter (e.g. Quantity), when applicable. */
	measurementType?: string | null;
	/** Whether the parameter is currently active. */
	isActive?: boolean | null;
	/** Whether the parameter is needed for calculation. */
	isNeededForCalculation?: boolean | null;
};

/** An extra property that can change the behavior of tax transactions. */
export type AvalaraParameterModel = {
	/** The unique ID number of this property. */
	id?: number | null;
	/** DEPRECATED - Date: 07/25/2018, Version: 18.7, Message: This field is deprecated and will return null. The category grouping of this parameter. When your user interface displays a large number of parameters, they should be grouped by their category value. */
	category?: string | null;
	/** The name of the property. To use this property, add a field on the `parameters` object of a [CreateTransaction](https://developer.avalara.com/api-reference/avatax/rest/v2/methods/Transactions/CreateTransaction/) call. */
	name?: string | null;
	/** The data type of the property. */
	dataType?: string | null;
	/** Help text to be shown to the user when they are filling out this parameter. Help text may include HTML links to additional content with more information about a parameter. */
	helpText?: string | null;
	/** A list of service types to which this parameter applies. */
	serviceTypes?: Array<string> | null;
	/** DEPRECATED - Date: 07/25/2018, Version: 18.7, Message: This field is deprecated and will return null. The prompt you should use when displaying this parameter to a user. For example, if your user interface displays a parameter in a text box, this is the label you should use to identify that text… */
	prompt?: string | null;
	/** DEPRECATED - Date: 07/25/2018, Version: 18.7, Message: This field is deprecated and will return null. If your user interface permits client-side validation of parameters, this string is a regular expression you can use to validate the user's data entry prior to submitting a tax request. */
	regularExpression?: string | null;
	/** Label that helps the user to identify a parameter */
	label?: string | null;
	/** A help url that provides more information about the parameter */
	helpUrl?: string | null;
	/** The type of parameter as determined by its application, e.g. Product, Transaction, Calculated */
	attributeType?: string | null;
	/** The sub-type of parameter as determined by its application. */
	attributeSubType?: string | null;
	/** If the parameter is of enumeration data type, then this list will be populated with all of the possible enumeration values. */
	values?: Array<string> | null;
	/** The unit of measurement type of the parameter */
	measurementType?: string | null;
	/** This field identifies if parameter is needed for calculation */
	isNeededForCalculation?: boolean | null;
	/** This field identifies if parameter is needed for returns */
	isNeededForReturns?: boolean | null;
	/** This field identifies if parameter is needed for classification */
	isNeededForClassification?: boolean | null;
};

export type AvalaraParameterModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraParameterModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** usage of system defined parameters. */
export type AvalaraParameterUsageModel = {
	/** The unique ID number of this property. */
	id?: number | null;
	/** The id of the parameter. */
	parameterId?: number | null;
	/** Product code for the parameter usage item. */
	productCode?: string | null;
	/** The country for the parameter usage item. */
	country?: string | null;
	/** The state for the parameter usage item. */
	region?: string | null;
	/** System Id for the parameter usage item */
	systemId?: number | null;
	/** tax type for the parameter usage item. */
	taxTypeId?: string | null;
	/** The type of parameter as determined by its application, e.g. Product, Transaction, Calculated */
	attributeType?: string | null;
	/** The sub-type of parameter as determined by its application. */
	attributeSubType?: string | null;
	/** The name of the property. To use this property, add a field on the `parameters` object of a [CreateTransaction](https://developer.avalara.com/api-reference/avatax/rest/v2/methods/Transactions/CreateTransaction/) call. */
	name?: string | null;
	/** The data type of the property. */
	dataType?: string | null;
	/** Help text to be shown to the user when they are filling out this parameter. Help text may include HTML links to additional content with more information about a parameter. */
	helpText?: string | null;
	/** Label that helps the user to identify a parameter */
	label?: string | null;
	/** A help url that provides more information about the parameter */
	helpUrl?: string | null;
	/** If the parameter is of enumeration data type, then this list will be populated with all of the possible enumeration values. */
	values?: Array<string> | null;
	/** If the parameter is of enumeration data type, then this list will be populated with description for each enum value. */
	valueDescriptions?: Array<string> | null;
	/** The unit of measurement type of the parameter */
	measurementType?: string | null;
	/** The jurisdiction type for the parameter usage item (e.g. Country, State, City), populated only when the request includes $include=jurisdictionDetail. Sourced live from ParameterUsageMapLocalJuris (AVT-103797) - it is not cached and is therefore intentionally NOT filterable/sortable. */
	jurisdictionTypeId?: string | null;
	/** The jurisdiction code for the parameter usage item, populated only when the request includes $include=jurisdictionDetail. Sourced live from ParameterUsageMapLocalJuris (AVT-103797) - it is not cached and is therefore intentionally NOT filterable/sortable. */
	jurisdictionCode?: string | null;
	/** The jurisdiction name for the parameter usage item (e.g. "Oakland"), populated only when the request includes $include=jurisdictionDetail. Sourced live from ParameterUsageMapLocalJuris (AVT-103797) - it is not cached and is therefore intentionally NOT filterable/sortable. */
	jurisdictionName?: string | null;
	/** The unit of basis for the parameter usage item, populated only when the request includes $include=jurisdictionDetail. Sourced live from ParameterUsageMapLocalJuris (AVT-103797) - it is not cached and is therefore intentionally NOT filterable/sortable. */
	unitOfBasis?: string | null;
	/** The tax sub type for the parameter usage item, populated only when the request includes $include=jurisdictionDetail. Sourced live from ParameterUsageMapLocalJuris (AVT-103797) - it is not cached and is therefore intentionally NOT filterable/sortable. */
	taxSubTypeId?: string | null;
};

export type AvalaraParameterUsageModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraParameterUsageModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Ping Result Model */
export type AvalaraPingResultModel = {
	/** Version number */
	version?: string | null;
	/** Returns true if you provided authentication for this API call; false if you did not. */
	authenticated?: boolean | null;
	/** Returns the type of authentication you provided, if authenticated */
	authenticationType?: string | null;
	/** The username of the currently authenticated user, if any. */
	authenticatedUserName?: string | null;
	/** The ID number of the currently authenticated user, if any. */
	authenticatedUserId?: number | null;
	/** The ID number of the currently authenticated user's account, if any. */
	authenticatedAccountId?: number | null;
	/** The ID number of the currently authenticated user's company, if any. */
	authenticatedCompanyId?: number | null;
	/** The connected Salesforce account. */
	crmid?: string | null;
};

/** Represents a purchase order number for a transaction */
export type AvalaraPoNumberModel = {
	/** Unique ID number */
	id?: number | null;
	/** Purchase order number. */
	poNumber?: string | null;
};

/** Represents a PostalCode and its associated data like: country, region, effective dates, etc. */
export type AvalaraPostalCodeModel = {
	/** Country this PostalCode locates in */
	country?: string | null;
	/** The Region/State/Province this PostalCode locates in */
	region?: string | null;
	/** An Avalara assigned TaxRegion Id associated to the PostalCode */
	taxRegionId?: number | null;
	/** The date when the PostalCode becomes effective */
	effDate?: string | null;
	/** The date when the PostalCode becomes expired */
	endDate?: string | null;
	/** The postalCode */
	postalCode?: string | null;
};

export type AvalaraPostalCodeModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraPostalCodeModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** A preferred program is a customs and/or duty program that can be used to handle cross-border transactions. Customers who sign up for a preferred program may obtain better terms for their customs and duty payments. To indicate that your company has signed up for a preferred program, specify the… */
export type AvalaraPreferredProgramModel = {
	/** The unique ID number representing this preferred program. */
	id?: number | null;
	/** A code that identifies this preferred program. To select this program, specify this code value in the `AvaTax.LC.PreferredProgram` parameter. */
	code?: string | null;
	/** The ISO 3166 country code for the origin permitted by this program */
	originCountry?: string | null;
	/** The ISO 3166 country code for the destination permitted by this program */
	destinationCountry?: string | null;
	/** The earliest date for which this preferred program can be used in AvaTax. If `null`, this preferred program is valid for all dates earlier than `endDate`. */
	effectiveDate?: string | null;
	/** The latest date for which this preferred program can be used in AvaTax. If `null`, this preferred program is valid for all dates later than `effectiveDate`. */
	endDate?: string | null;
};

export type AvalaraPreferredProgramModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraPreferredProgramModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents a product classification system. */
export type AvalaraProductClassificationSystemModel = {
	/** Its Integer SystemId value for System */
	systemId?: number | null;
	/** The System code for this System. */
	systemCode?: string | null;
	/** A friendly human-readable name representing this System. */
	description?: string | null;
	/** custom value set for the system */
	customsValue?: string | null;
	/** List of all countries that belong to the system including */
	countries?: Array<AvalaraProductSystemCountryModel> | null;
};

export type AvalaraProductClassificationSystemModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraProductClassificationSystemModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents a System Country. */
export type AvalaraProductSystemCountryModel = {
	/** Its Integer SystemCountryId value for SystemCountry */
	systemCountryId?: number | null;
	/** Its Integer SystemId value for SystemCountry */
	systemId?: number | null;
	/** string value of country code for SystemCountry */
	country?: string | null;
	/** DateTime as EffDate for SystemCountry */
	effDate?: string | null;
	/** DateTime as EffDate for SystemCountry */
	endDate?: string | null;
};

/** Contains information about a company's exemption certificate status. This model can be used to determine if your company is able to use the Customers, Certificates, and CertExpressInvites APIs within AvaTax. */
export type AvalaraProvisionStatusModel = {
	/** The status of exemption certificate setup for this company. If this value is `Finished`, this company will then be able to use the Customers, Certificates, and CertExpressInvites APIs within AvaTax. */
	status?: string | null;
	/** The accountId of the company represented by this status */
	accountId?: number | null;
	/** The AvaTax company represented by this status */
	companyId?: number | null;
};

/** Represents a single tax rate item */
export type AvalaraRateItemModel = {
	/** The tax rate as a decimal (e.g., 0.20 for 20%) */
	rate?: number | null;
	/** The display name formatted as "<rate> (<taxName>)" (e.g., "20.0% (VAT/GST)") */
	displayName?: string | null;
	/** The tax name (e.g., "VAT/GST") */
	taxName?: string | null;
	/** The jurisdiction code */
	jurisCode?: string | null;
	/** The jurisdiction name */
	jurisName?: string | null;
	/** The jurisdiction type ID */
	jurisdictionTypeId?: string | null;
	/** The country code */
	country?: string | null;
	/** The rate type ID */
	rateTypeId?: string | null;
	/** The tax type group ID */
	taxTypeGroupId?: string | null;
	/** The tax sub type ID */
	taxSubType?: string | null;
};

export type AvalaraRateItemModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraRateItemModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Indicates one element of a sales tax rate. */
export type AvalaraRateModel = {
	/** The sales tax rate for general tangible personal property in this jurisdiction. */
	rate?: number | null;
	/** A readable name of the tax or taxing jurisdiction related to this tax rate. */
	name?: string | null;
	/** The type of jurisdiction associated with this tax rate. */
	type?: string | null;
};

/** Rate type Model */
export type AvalaraRateTypeModel = {
	/** The unique ID number of this rate type. */
	id?: string | null;
	/** Description of this rate type. */
	description?: string | null;
	/** Country code for this rate type */
	country?: string | null;
};

export type AvalaraRateTypeModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraRateTypeModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Rate types Model */
export type AvalaraRateTypesModel = {
	/** The unique ID number of this rate type. */
	id?: number | null;
	/** The name of this rateType */
	rateType?: string | null;
	/** The description of this rate type. */
	description?: string | null;
};

export type AvalaraRateTypesModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraRateTypesModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** This model contains a reconstructed CreateTransaction request object that could potentially be used to recreate this transaction. Note that the API changes over time, and this reconstructed model is likely different from the exact request that was originally used to create this transaction. */
export type AvalaraReconstructedApiRequestResponseModel = {
	request?: AvalaraCreateTransactionModel | null;
};

/** Contains information about the original API request and response that created a MultiDocument object. */
export type AvalaraReconstructedMultiDocumentModel = {
	request?: AvalaraCreateMultiDocumentModel | null;
};

/** Represents a filter within audit log report parameters. */
export type AvalaraReportAuditLogFilterModel = {
	/** The name of the filter (column name). */
	name?: string | null;
	/** The values for this filter. */
	values?: Array<string> | null;
};

/** The output model for audit log report parameter definitions. */
export type AvalaraReportAuditLogParametersModel = {
	/** The type of the report (e.g., "audit"). */
	reportType?: string | null;
	/** The list of reports for this audit log report. */
	reports?: Array<AvalaraReportAuditLogReportModel> | null;
	/** The start date for the audit log report. */
	startDate?: string | null;
	/** The end date for the audit log report. */
	endDate?: string | null;
	/** The compression type for the report output (e.g., "NONE", "GZIP"). */
	compression?: string | null;
};

/** Represents a report within audit log report parameters. */
export type AvalaraReportAuditLogReportModel = {
	/** The report sub-type (e.g., "account"). */
	reportSubType?: string | null;
	/** The filters for this report. */
	filters?: Array<AvalaraReportAuditLogFilterModel> | null;
};

/** A model for displaying audit log report task metadata */
export type AvalaraReportAuditLogResponseModel = {
	/** The unique identifier of the report task */
	id?: number | null;
	/** The account id associated with the report */
	accountId?: number | null;
	parameters?: AvalaraReportAuditLogParametersModel | null;
	/** The current status of the report building task */
	status?: string | null;
	/** The size of the report file, if available */
	size?: number | null;
	/** The format of the report file */
	format?: string | null;
	/** The name of the report file, if available */
	file?: string | null;
	/** The time when the report task was initiated */
	createdDate?: string | null;
	/** The Id of the user who initiated this task */
	createdUserId?: number | null;
	/** The userName of the user who initiated the report task */
	createdUser?: string | null;
	/** The time when the report was finished building, if completed */
	completedDate?: string | null;
	/** The source of the report */
	reportSource?: string | null;
};

/** Represents ReportCodeOption Model */
export type AvalaraReportCodeOptionModel = {
	/** Value */
	stateAssignedCode?: string | null;
	/** Label */
	label?: string | null;
	/** JurisName */
	jurisName?: string | null;
};

export type AvalaraReportCodeOptionModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraReportCodeOptionModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** A model for displaying report task metadata */
export type AvalaraReportModel = {
	/** The unique identifier of the report task */
	id?: number | null;
	/** The ID of the account the reported transactions are from */
	accountId?: number | null;
	/** The ID of the company the reported transactions are from */
	companyId?: number | null;
	/** The type of the report: ExportDocumentLine, etc. */
	reportType?: string | null;
	parameters?: AvalaraReportParametersModel | null;
	/** The current status of the report building task */
	status?: string | null;
	/** The size of the report file, if available */
	size?: number | null;
	/** The format of the report file */
	format?: string | null;
	/** The name of the report file, if available */
	file?: string | null;
	/** The time when the report task was initiated */
	createdDate?: string | null;
	/** The Id of the user who initiated this task */
	createdUserId?: number | null;
	/** The userName of the user who initiated the report task */
	createdUser?: string | null;
	/** The time when the report was finished building, if completed */
	completedDate?: string | null;
};

export type AvalaraReportModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraReportModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** The output model for report parameter definitions */
export type AvalaraReportParametersModel = {
	/** The start date filter used for your report */
	startDate?: string | null;
	/** The end date filter used for your report */
	endDate?: string | null;
	/** The country filter used for your report */
	country?: string | null;
	/** The state filter used for your report */
	state?: string | null;
	/** The date type filter used for your report */
	dateFilter?: string | null;
	/** The doc type filter used for your report */
	docType?: string | null;
	/** The date format used for your report */
	dateFormat?: string | null;
	/** The currency code used for your report */
	currencyCode?: string | null;
	/** DEPRECATED - Date: 02/18/2026, Version: 26.3.0, Message: This field is deprecated. Please do not use it. This will be removed from the model on 08/18/2027. Number of partitions to split the report into. */
	numberOfPartitions?: number | null;
	/** DEPRECATED - Date: 02/18/2026, Version: 26.3.0, Message: This field is deprecated. Please do not use it. This will be removed from the model on 08/18/2027. The zero-based partition number to retrieve in this export request. */
	partition?: number | null;
	/** If true, include only documents that are locked. If false, include only documents that are not locked. Defaults to false if not specified. */
	isLocked?: boolean | null;
	/** If set, include only documents associated with this merchantSellerId. */
	merchantSellerId?: string | null;
	/** The Document status filter used for report For documentStatus, accepted values are: Temporary, Saved, Posted, Committed, Cancelled, Adjusted, Queued, PendingApproval, Uncommitted, All */
	documentStatus?: string | null;
	/** If true, modified date will be same as document date If false, modified date will not be same as document date Defaults to false if not specified. */
	isModifiedDateSameAsDocumentDate?: boolean | null;
	/** TaxGroup is required to support Sales tax (Sales + SellersUse) and VAT (Input+ Output). TaxTypes, such as Lodging, Bottle, LandedCost, Ewaste, BevAlc, etc */
	taxGroup?: string | null;
	/** The description of the tax */
	taxName?: string | null;
	/** The AvaTax tax code or customer tax code associated with the item or SKU in the transaction */
	taxCode?: string | null;
	/** The code your business application uses to identify a customer or vendor */
	customerVendorCode?: string | null;
	/** Defines the individual taxes associated with a TaxType category, such as Lodging TaxType which supports numerous TaxSubTypes, including Hotel, Occupancy, ConventionCenter, Accommotations, etc. */
	taxSubType?: string | null;
	liabilityParameters?: AvalaraLiabilityParametersModel | null;
	/** Defines the compression mode of the result file For compression, the accepted values are: NONE, GZIP */
	compression?: string | null;
	/** If true, include document line details in the generated report. If false, include only document line in the generated report. Defaults to false if not specified. */
	includeDocumentLineDetails?: boolean | null;
	/** If true, include multi tax line details in the generated report. If false, include document or document line in the generated report based on includeDocumentLineDetails. Defaults to false if not specified. */
	includeMultiTaxLineDetails?: boolean | null;
	/** If true, shows all transactions that are in the incorrect currency. If false, hides all transactions that are in the incorrect currency. Defaults to false if not specified. */
	incorrectCurrencyOnly?: boolean | null;
	/** If true, shows all additional transaction attributes. If false, hides all additional transaction attributes. Defaults to false if not specified. */
	includeAdditionalAttributes?: boolean | null;
	/** If true, shows all user defined fields. If false, hides all user defined fields. Defaults to false if not specified. */
	includeUserDefinedFields?: boolean | null;
	/** If true, shows document level user defined fields. If false, hides document level user defined fields. Only honored for DocumentLineDetailAllTaxes and DocumentLineDetail reports. Defaults to false if not specified. */
	isDocUdfFlag?: boolean | null;
	/** If true, shows document line level user defined fields. If false, hides document line level user defined fields. Only honored for DocumentLineDetailAllTaxes and DocumentLineDetail reports. Defaults to false if not specified. */
	isDLUdfFlag?: boolean | null;
	/** If true, shows line level tax breakdown. If false, hides line level tax breakdown. Only honored for DocumentLineDetailAllTaxes and DocumentLineDetail reports. Defaults to false if not specified. */
	isLineLevelTaxbreakdown?: boolean | null;
	/** If true, shows document level parameter bag fields. If false, hides document level parameter bag fields. Only honored for DocumentLineDetailAllTaxes reports. Defaults to false if not specified. */
	isDocParameterBag?: boolean | null;
	/** If true, shows document line level parameter bag fields. If false, hides document line level parameter bag fields. Only honored for DocumentLineDetailAllTaxes reports. Defaults to false if not specified. */
	isDLParameterBag?: boolean | null;
	/** If true, excludes expanded data fields from the report. If false, includes expanded data fields in the report. Only honored for DocumentLineDetailAllTaxes reports. Defaults to false if not specified. */
	excludeExpandedDataFields?: boolean | null;
	/** Sets the ImportId for Accounts Payable reports. Defaults to an empty string if not specified. */
	importId?: string | null;
	/** If true, filter using the user-defined field at the document line level. If false, filter using the user-defined field at the document level. Defaults to true if not specified. */
	filterAtLineLevel?: boolean | null;
	/** Sets a user-defined field filter as a name/value pair. Only one name/value pair is allowed. Returns null if both name and value are not set. */
	udfFilter?: Record<string, string> | null;
	/** The names of the jurisdictions for which document lines are fetched. Defaults to null if not specified. */
	jurisdictionNames?: Array<string> | null;
	/** If true, include Point of Order Acceptance (POA) and Point of Order Origin (POO) in the generated report. If false, exclude POA and POO from the generated report. Defaults to false if not specified. */
	includePOAandPOO?: boolean | null;
	/** List of company IDs included in the report. */
	companyIds?: Array<number> | null;
	/** Only set for the SVR export (reportSource = SVREXPORT). If true, the requested window was re-exported even if it had already been exported. */
	isOverwrite?: boolean | null;
};

/** usage of system defined parameters for returns. */
export type AvalaraReturnsParameterUsageModel = {
	/** The unique ID number of this property. */
	id?: number | null;
	/** The id of the parameter. */
	parameterId?: number | null;
	/** Product code for the return parameter usage item. */
	productCode?: string | null;
	/** tax type for the returns parameter usage item. */
	taxTypeId?: string | null;
	/** The type of parameter as determined by its application, e.g. Product, Transaction, Calculated */
	attributeType?: string | null;
	/** The sub-type of parameter as determined by its application. */
	attributeSubType?: string | null;
	/** The name of the property. To use this property, add a field on the `parameters` object of a [CreateTransaction](https://developer.avalara.com/api-reference/avatax/rest/v2/methods/Transactions/CreateTransaction/) call. */
	name?: string | null;
	/** The data type of the property. */
	dataType?: string | null;
	/** Help text to be shown to the user when they are filling out this parameter. Help text may include HTML links to additional content with more information about a parameter. */
	helpText?: string | null;
	/** Label that helps the user to identify a parameter */
	label?: string | null;
	/** A help url that provides more information about the parameter */
	helpUrl?: string | null;
	/** If the parameter is of enumeration data type, then this list will be populated with all of the possible enumeration values. */
	values?: Array<string> | null;
	/** The unit of measurement type of the parameter */
	measurementType?: string | null;
};

export type AvalaraReturnsParameterUsageModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraReturnsParameterUsageModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents a single security role. */
export type AvalaraSecurityRoleModel = {
	/** The unique ID number of this security role. */
	id?: number | null;
	/** A description of this security role */
	description?: string | null;
};

export type AvalaraSecurityRoleModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraSecurityRoleModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** This object is used to keep track of custom information about a company. The company settings system is a metadata system that you can use to store extra information about a company. Your integration or connector could use this data storage to keep track of preference information, reminders, or… */
export type AvalaraSettingModel = {
	/** The unique ID number of this setting. */
	id?: number | null;
	/** The unique ID number of the company this setting refers to. */
	companyId?: number | null;
	/** A user-defined "set" containing this setting. Avalara defines some sets that cannot be changed. To create your own set, choose a set name that begins with `X-` to indicate that this is an extension value. We recommend that you choose a set name that clearly identifies your application, and then… */
	set?: string | null;
	/** A user-defined "name" for this name-value pair. */
	name?: string | null;
	/** The value of this name-value pair. */
	value?: string | null;
	/** The date when this record was created. */
	createdDate?: string | null;
	/** The User ID of the user who created this record. */
	createdUserId?: number | null;
	/** The value when the entry was last modified. */
	modifiedDate?: string | null;
	/** The value identifying who last modified the entry. */
	modifiedUserId?: number | null;
};

export type AvalaraSettingModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraSettingModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Defines a state, region, or province as known to Avalara's certificate management system. */
export type AvalaraStateModel = {
	/** A unique ID number that represents this state, region, or province. */
	id?: number | null;
	/** The state, region, or province name as known in US English. */
	name?: string | null;
	/** The abbreviated two or three character ISO 3166 state, province, or region code. */
	initials?: string | null;
	/** A geocoding identification number for this state */
	geoCode?: number | null;
	country?: AvalaraCountryModel | null;
};

export type AvalaraStateModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraStateModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

export type AvalaraStringFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<string> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents a service that this account has subscribed to. */
export type AvalaraSubscriptionModel = {
	/** The unique ID number of this subscription. */
	id?: number | null;
	/** The unique ID number of the account this subscription belongs to. */
	accountId?: number | null;
	/** The unique ID number of the service that the account is subscribed to. If this is provided, subscription description is ignored. */
	subscriptionTypeId?: number | null;
	/** A friendly description of the service that the account is subscribed to. You can either provide the subscription type Id or this but not both. If subscription type Id is provided, then this information is ignored and this field will be updated with the information from subscription type id. */
	subscriptionDescription?: string | null;
	/** The date when the subscription began. */
	effectiveDate?: string | null;
	/** If the subscription has ended or will end, this date indicates when the subscription ends. */
	endDate?: string | null;
	/** The date when this record was created. */
	createdDate?: string | null;
	/** The User ID of the user who created this record. */
	createdUserId?: number | null;
	/** The date/time when this record was last modified. */
	modifiedDate?: string | null;
	/** The user ID of the user who last modified this record. */
	modifiedUserId?: number | null;
};

export type AvalaraSubscriptionModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraSubscriptionModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents a service or a subscription type. */
export type AvalaraSubscriptionTypeModel = {
	/** The unique ID number of this subscription type. */
	id?: number | null;
	/** The friendly name of the service this subscription type represents. */
	description?: string | null;
	/** Identifies the system this ServiceType belongs to - Avatax, ECM, Avatax-Returns etc, */
	system?: string | null;
	/** TaxTypeGroupIdSK to be associated with ServiceType */
	taxTypeGroupIdSK?: number | null;
};

export type AvalaraSubscriptionTypeModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraSubscriptionTypeModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents a tag for an item in your company's product catalog. */
export type AvalaraTagsModel = {
	/** The unique ID number of the tag. */
	id?: number | null;
	/** The tag name. */
	tagName?: string | null;
};

export type AvalaraTagsModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraTagsModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents a form that can be filed with a tax authority. */
export type AvalaraTaxAuthorityFormModel = {
	/** The unique ID number of the tax authority. */
	taxAuthorityId?: number | null;
	/** The form name of the form for this tax authority. */
	formName?: string | null;
};

export type AvalaraTaxAuthorityFormModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraTaxAuthorityFormModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Information about a tax authority relevant for an address. */
export type AvalaraTaxAuthorityInfo = {
	/** A unique ID number assigned by Avalara to this tax authority. */
	avalaraId?: string | null;
	/** The friendly jurisdiction name for this tax authority. */
	jurisdictionName?: string | null;
	/** The type of jurisdiction referenced by this tax authority. */
	jurisdictionType?: string | null;
	/** An Avalara-assigned signature code for this tax authority. */
	signatureCode?: string | null;
};

/** Tax Authority Model */
export type AvalaraTaxAuthorityModel = {
	/** The unique ID number of this tax authority. */
	id?: number | null;
	/** The friendly name of this tax authority. */
	name?: string | null;
	/** The type of this tax authority. */
	taxAuthorityTypeId?: number | null;
	/** The unique ID number of the jurisdiction for this tax authority. */
	jurisdictionId?: number | null;
};

export type AvalaraTaxAuthorityModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraTaxAuthorityModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Tax Authority Type Model */
export type AvalaraTaxAuthorityTypeModel = {
	/** The unique ID number of this tax Authority customer type. */
	id?: number | null;
	/** The description name of this tax authority type. */
	description?: string | null;
	/** Tax Authority Group */
	taxAuthorityGroup?: string | null;
};

export type AvalaraTaxAuthorityTypeModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraTaxAuthorityTypeModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents an Avalara-supported system tax code as returned by the ListTaxCodes definitions API. Extends Avalara.AvaTax.AccountServices.Models.v2.TaxCodeModel with fields that are exposed only on `GET /api/definitions/taxcodes`. */
export type AvalaraTaxCodeDefinitionModel = {
	/** The unique ID number of this tax code. */
	id?: number | null;
	/** The unique ID number of the company that owns this tax code. */
	companyId?: number | null;
	/** A code string that identifies this tax code. */
	taxCode?: string | null;
	/** The type of this tax code. */
	taxCodeTypeId?: string | null;
	/** A friendly description of this tax code. */
	description?: string | null;
	/** If this tax code is a subset of a different tax code, this identifies the parent code. */
	parentTaxCode?: string | null;
	/** True if this tax code type refers to a physical object. Read only field. */
	isPhysical?: boolean | null;
	/** The Avalara Goods and Service Code represented by this tax code. */
	goodsServiceCode?: number | null;
	/** The Avalara Entity Use Code represented by this tax code. */
	entityUseCode?: string | null;
	/** True if this tax code is active and can be used in transactions. */
	isActive?: boolean | null;
	/** True if this tax code has been certified by the Streamlined Sales Tax governing board. By default, you should leave this value empty. */
	isSSTCertified?: boolean | null;
	/** The date when this record was created. */
	createdDate?: string | null;
	/** The User ID of the user who created this record. */
	createdUserId?: number | null;
	/** The date/time when this record was last modified. */
	modifiedDate?: string | null;
	/** The user ID of the user who last modified this record. */
	modifiedUserId?: number | null;
	/** The vertical market / category this tax code belongs to, for example "Medical care". Null when the tax code is not classified in Content Studio. */
	category?: string | null;
	/** The sub-category within Avalara.AvaTax.AccountServices.Models.v2.TaxCodeDefinitionModel.category, for example "Diabetic medical supplies". Null when the tax code is not classified in Content Studio. */
	subCategory?: string | null;
	/** True if this tax code has associated parameters, so a caller knows a follow-up ListParameterUsage call is worthwhile. Read only field. */
	hasParameters?: boolean | null;
};

export type AvalaraTaxCodeDefinitionModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraTaxCodeDefinitionModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents a tax code that can be applied to items on a transaction. A tax code can have specific rules for specific jurisdictions that change the tax calculation behavior. */
export type AvalaraTaxCodeModel = {
	/** The unique ID number of this tax code. */
	id?: number | null;
	/** The unique ID number of the company that owns this tax code. */
	companyId?: number | null;
	/** A code string that identifies this tax code. */
	taxCode?: string | null;
	/** The type of this tax code. */
	taxCodeTypeId?: string | null;
	/** A friendly description of this tax code. */
	description?: string | null;
	/** If this tax code is a subset of a different tax code, this identifies the parent code. */
	parentTaxCode?: string | null;
	/** True if this tax code type refers to a physical object. Read only field. */
	isPhysical?: boolean | null;
	/** The Avalara Goods and Service Code represented by this tax code. */
	goodsServiceCode?: number | null;
	/** The Avalara Entity Use Code represented by this tax code. */
	entityUseCode?: string | null;
	/** True if this tax code is active and can be used in transactions. */
	isActive?: boolean | null;
	/** True if this tax code has been certified by the Streamlined Sales Tax governing board. By default, you should leave this value empty. */
	isSSTCertified?: boolean | null;
	/** The date when this record was created. */
	createdDate?: string | null;
	/** The User ID of the user who created this record. */
	createdUserId?: number | null;
	/** The date/time when this record was last modified. */
	modifiedDate?: string | null;
	/** The user ID of the user who last modified this record. */
	modifiedUserId?: number | null;
};

export type AvalaraTaxCodeModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraTaxCodeModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Tax Code Recommendation Output Model */
export type AvalaraTaxCodeRecommendationOutputModel = {
	/** Recommended TaxCode */
	taxCode?: string | null;
	/** Recommended TaxCode Level */
	level?: string | null;
	/** The overall data quality label for the item (for example: "GOOD", "FAIR"). */
	dqLabel?: string | null;
	/** The list of data quality issues detected for the item. */
	dqIssues?: Array<AvalaraDataQualityIssueModel> | null;
	/** The timestamp when this recommendation was generated. */
	modifiedDate?: string | null;
};

/** Output model for item tax code recommendation status */
export type AvalaraTaxCodeRecommendationStatusOutputModel = {
	/** Recommendation status */
	status?: string | null;
	/** Status message */
	message?: string | null;
};

/** Information about Avalara-defined tax code types. This list is used when creating tax codes and tax rules. */
export type AvalaraTaxCodeTypesModel = {
	/** The list of Avalara-defined tax code types. */
	types?: Record<string, string> | null;
};

/** Tax Details by Tax subtype */
export type AvalaraTaxDetailsByTaxSubType = {
	/** Tax subtype */
	taxSubType?: string | null;
	/** Total taxable amount by tax type */
	totalTaxable?: number | null;
	/** Total exempt by tax type */
	totalExempt?: number | null;
	/** Total non taxable by tax type */
	totalNonTaxable?: number | null;
	/** Total tax by tax type */
	totalTax?: number | null;
};

/** Tax Details by Tax Type */
export type AvalaraTaxDetailsByTaxType = {
	/** Tax Type */
	taxType?: string | null;
	/** Total taxable amount by tax type */
	totalTaxable?: number | null;
	/** Total exempt by tax type */
	totalExempt?: number | null;
	/** Total non taxable by tax type */
	totalNonTaxable?: number | null;
	/** Total tax by tax type */
	totalTax?: number | null;
	/** Tax subtype details */
	taxSubTypeDetails?: Array<AvalaraTaxDetailsByTaxSubType> | null;
};

/** Represents a tax override for a transaction */
export type AvalaraTaxOverrideModel = {
	/** Identifies the type of tax override */
	type?: string | null;
	/** Indicates a total override of the calculated tax on the document. AvaTax will distribute the override across all the lines. Tax will be distributed on a best effort basis. It may not always be possible to override all taxes. Please consult your account manager for information about overrides. */
	taxAmount?: number | null;
	/** The override tax date to use This is used when the tax has been previously calculated as in the case of a layaway, return or other reason indicated by the Reason element. If the date is not overridden, then it should be set to the same as the DocDate. */
	taxDate?: string | null;
	/** This provides the reason for a tax override for audit purposes. It is required for types 2-4. Typical reasons include: "Return" "Layaway" */
	reason?: string | null;
	/** Indicates a total override of the calculated tax on the line with TaxType. AvaTax will distribute the override across all the line details for that TaxType. TaxAmountByTaxType can be used only at the Line level. */
	taxAmountByTaxTypes?: Array<AvalaraTransactionLineTaxAmountByTaxTypeModel> | null;
};

/** Info model for Problem Detail */
export type AvalaraTaxProfileErrorResponseModel = {
	/** Title */
	title?: string | null;
	/** Status */
	status?: string | null;
	/** Detail */
	detail?: string | null;
};

/** Tax Profile Service Meta data information */
export type AvalaraTaxProfileMetaDataModel = {
	/** Created By User */
	createdUser?: string | null;
	/** Created Date */
	createdDate?: string | null;
	/** Modified User */
	modifiedUser?: string | null;
	/** Modified Date */
	modifiedDate?: string | null;
};

/** Contains information about the general tangible personal property sales tax rates for this jurisdiction. This rate is calculated by making assumptions about the tax calculation process. It does not account for: * Sourcing rules, such as origin-and-destination based transactions. * Product… */
export type AvalaraTaxRateModel = {
	/** The total sales tax rate for general tangible personal property sold at a retail point of presence in this jurisdiction on this date. */
	totalRate?: number | null;
	/** The list of individual rate elements for general tangible personal property sold at a retail point of presence in this jurisdiction on this date. */
	rates?: Array<AvalaraRateModel> | null;
};

/** Nested tax-reconciliation input block. Presence of this node signals that the transaction should be reconciled against a previously collected tax amount. */
export type AvalaraTaxReconciliationModel = {
	/** Tax collected at booking on the original transaction, in the transaction currency. Required whenever this block is present. */
	collectedTax?: number | null;
	/** The original transaction date reported by the caller. Reported and persisted only; does not affect calculation. */
	originalTransactionDate?: string | null;
	/** Transaction code of the original transaction being reconciled. */
	originalTransactionCode?: string | null;
};

/** Nested tax-reconciliation response block. Returned whenever the request carried a Avalara.AvaTax.AccountServices.Models.Actions.TaxReconciliationModel. */
export type AvalaraTaxReconciliationOutputModel = {
	/** Tax collected at booking on the original transaction, echoed from the request. */
	collectedTax?: number | null;
	/** Response-only tax the engine calculated for the reconciled transaction. Derived at response-build time; not persisted. */
	calculatedTax?: number | null;
	/** Response-only final tax amount to remit, chosen per Avalara.AvaTax.AccountServices.Models.v2.TaxReconciliationOutputModel.finalTaxBasis. Derived at response-build time; not persisted. */
	finalTaxToRemit?: number | null;
	/** The basis on which Avalara.AvaTax.AccountServices.Models.v2.TaxReconciliationOutputModel.finalTaxToRemit was chosen. */
	finalTaxBasis?: string | null;
	/** The absolute difference between Avalara.AvaTax.AccountServices.Models.v2.TaxReconciliationOutputModel.calculatedTax and Avalara.AvaTax.AccountServices.Models.v2.TaxReconciliationOutputModel.collectedTax. */
	taxVariance?: number | null;
	/** The original transaction date reported by the caller, echoed from the request. Reported and persisted only; does not affect calculation. */
	originalTransactionDate?: string | null;
	/** Transaction code of the original transaction being reconciled, echoed from the request. */
	originalTransactionCode?: string | null;
	/** Human-readable explanation of the variance-resolution decision. */
	varianceResolutionReason?: string | null;
};

/** Represents a tax rule that changes the behavior of Avalara's tax engine for certain products and/or entity use codes in certain jurisdictions. Avalara supports a few different types of tax rules. For information about tax rule types, see… */
export type AvalaraTaxRuleModel = {
	/** The unique ID number of this tax rule. */
	id?: number | null;
	/** The unique ID number of the company that owns this tax rule. */
	companyId?: number | null;
	/** For rules that apply to a specific tax code only, this specifies which tax code is affected by this rule. You can choose to specify a tax code either by passing its unique ID number in the `taxCodeId` field or by passing its alphanumeric code in the `taxCode` field. To search for the appropriate… */
	taxCodeId?: number | null;
	/** For rules that apply to a specific tax code only, this specifies which tax code is affected by this rule. You can choose to specify a tax code either by passing its unique ID number in the `taxCodeId` field or by passing its alphanumeric code in the `taxCode` field. To search for the appropriate… */
	taxCode?: string | null;
	/** For U.S. tax rules, this is the state's Federal Information Processing Standard (FIPS) code. This field is required for rules that apply to specific jurisdictions in the United States. It is not required if you set the `isAllJuris` flag to true. */
	stateFIPS?: string | null;
	/** The name of the jurisdiction to which this tax rule applies. Custom tax rules can apply to a specific jurisdiction or to all jurisdictions. To select a jurisdiction, use the [ListJurisdictions API](https://developer.avalara.com/api-reference/avatax/rest/v2/methods/Definitions/ListJurisdictions/)… */
	jurisName?: string | null;
	/** The code of the jurisdiction to which this tax rule applies. Custom tax rules can apply to a specific jurisdiction or to all jurisdictions. To select a jurisdiction, use the [ListJurisdictions API](https://developer.avalara.com/api-reference/avatax/rest/v2/methods/Definitions/ListJurisdictions/)… */
	jurisCode?: string | null;
	/** DEPRECATED - Date: 12/20/2017, Version: 18.1, Message: Please use `jurisdictionTypeId` instead. */
	jurisTypeId?: string | null;
	/** The type of the jurisdiction to which this tax rule applies. Custom tax rules can apply to a specific jurisdiction or to all jurisdictions. To select a jurisdiction, use the [ListJurisdictions API](https://developer.avalara.com/api-reference/avatax/rest/v2/methods/Definitions/ListJurisdictions/)… */
	jurisdictionTypeId?: string | null;
	/** DEPRECATED - Date: 10/16/2017, Version: 17.11, Message: Please use `entityUseCode` instead. */
	customerUsageType?: string | null;
	/** The entity use code to which this rule applies. You can create custom `entityUseCode` values with specific behavior using this API, or you can change the behavior of Avalara's system-defined entity use codes. For a full list of Avalara-defined entity use codes, see the [ListEntityUseCodes… */
	entityUseCode?: string | null;
	/** DEPRECATED - Date: 09/30/2021, Version: 21.9.0, Message: Please use `taxTypeCode` instead. Some tax type groups contain multiple different types of tax. To create a rule that affects only one type of tax within a tax type group, set this value to the code matching the specific tax type within… */
	taxTypeId?: string | null;
	/** Indicates the code of the tax type that applies to this rule. Use /api/v2/definitions/taxtypes endpoint to retrieve the list of tax types applicable for your company. */
	taxTypeCode?: string | null;
	/** TaxRule Product Detail indicates the HSCode(s) to which the tax rule applies. */
	taxRuleProductDetail?: Array<AvalaraTaxRuleProductDetailModel> | null;
	/** DEPRECATED - Date: 8/27/2018, Version: 18.9, Message: Please use `rateTypeCode`, `taxTypeGroup` and `subTaxType` instead. */
	rateTypeId?: string | null;
	/** Indicates the code of the rate type that applies to this rule. Use [ListRateTypesByCountry](https://developer.avalara.com/api-reference/avatax/rest/v2/methods/Definitions/ListRateTypesByCountry/) API for a full list of rate type codes. If you specify a value in the rateTypeCode field, this rule… */
	rateTypeCode?: string | null;
	/** This type value determines the behavior of the tax rule. You can specify that this rule controls the product's taxability or exempt / nontaxable status, the product's rate (for example, if you have been granted an official ruling for your product's rate that differs from the official rate), or… */
	taxRuleTypeId?: string | null;
	/** Allows you to make tax rules apply to lower jurisdictions. This feature is only available in the United States and Canada. * In the United States, this value can be used for rules written at the `State` jurisdictional level. If set to `true`, this rule will at the state level, county level, city… */
	isAllJuris?: boolean | null;
	/** This field has different behavior based on the type of the tax rule. * For a product taxability rule, this value is either 1 or 0, indicating taxable or non-taxable. * For a rate override rule, this value is the corrected rate stored as a decimal, for example, a rate of 5% would be stored as… */
	value?: number | null;
	/** The maximum cap for the price of this item according to this rule. Any amount above this cap will not be subject to this rule. For example, if you must pay 5% of a product's value up to a maximum value of $1000, you would set the `cap` to `1000.00` and the `value` to `0.05`. */
	cap?: number | null;
	/** The per-unit threshold that must be met before this rule applies. For example, if your product is nontaxable unless it is above $100 per product, you would set the `threshold` value to `100`. In this case, the rate for the rule would apply to the entire amount above $100. You can also create… */
	threshold?: number | null;
	/** Supports custom options for your tax rule. Supported options include: * `TaxAll` - This value indicates that the entire amount of the line becomes taxable when the line amount exceeds the `threshold`. */
	options?: string | null;
	/** The first date at which this rule applies. If `null`, this rule will apply to all dates prior to the end date. */
	effectiveDate?: string | null;
	/** The last date for which this rule applies. If `null`, this rule will apply to all dates after the effective date. */
	endDate?: string | null;
	/** A friendly name for this tax rule. */
	description?: string | null;
	/** For U.S. tax rules, this is the county's Federal Information Processing Standard (FIPS) code. This field is required for rules that apply to specific jurisdictions in the United States. It is not required if you set the `isAllJuris` flag to true. */
	countyFIPS?: string | null;
	/** DEPRECATED - Date: 8/27/2018, Version: 18.9, Message: This field is no longer required. */
	isSTPro?: boolean | null;
	/** Name or ISO 3166 code identifying the country where this rule will apply. This field supports many different country identifiers: * Two character ISO 3166 codes * Three character ISO 3166 codes * Fully spelled out names of the country in ISO supported languages * Common alternative spellings for… */
	country?: string | null;
	/** Name or ISO 3166 code identifying the region where this rule will apply. This field supports many different region identifiers: * Two and three character ISO 3166 region codes * Fully spelled out names of the region in ISO supported languages * Common alternative spellings for many regions For a… */
	region?: string | null;
	/** The sourcing types to which this rule applies. */
	sourcing?: string | null;
	/** This field has different behavior based on the type of rule. * For a product taxability rule, if the rule applies to an item, this value will override the tax type group of the original product. * For other rules, this value determines what tax type groups will be affected by the rule. Refer to… */
	taxTypeGroup?: string | null;
	/** This field has different behavior based on the type of rule. * For a product taxability rule, if the rule applies to an item, this value will override the tax sub type of the original product. * For other rules, this value determines what tax sub types will be affected by the rule. Refer to… */
	taxSubType?: string | null;
	/** Reserved for Avalara internal usage. Leave this field null. */
	nonPassthroughExpression?: string | null;
	/** The currency code to use for this rule. For a list of currencies supported by AvaTax, use the [ListCurrencies API](https://developer.avalara.com/api-reference/avatax/rest/v2/methods/Definitions/ListCurrencies/). */
	currencyCode?: string | null;
	/** Reserved for Avalara internal usage. Leave this field null. */
	preferredProgramId?: number | null;
	/** For tax rules that are calculated using units of measurement, this indicates the unit of measurement type used to calculate the amounts for this rule. For a list of units of measurement, use the [ListUnitsOfMeasurement… */
	uomId?: number | null;
	/** The date when this record was created. */
	createdDate?: string | null;
	/** The User ID of the user who created this record. */
	createdUserId?: number | null;
	/** The date/time when this record was last modified. */
	modifiedDate?: string | null;
	/** The user ID of the user who last modified this record. */
	modifiedUserId?: number | null;
	/** The UnitOfBasis for the TaxRule */
	unitOfBasis?: string | null;
};

export type AvalaraTaxRuleModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraTaxRuleModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents a tax rule product detail that changes the behavior of Avalara's tax engine for certain tax rules. Avalara supports a two types of tax product detail. For information about tax rule Product Types HSCode and TaxCode Because different types of tax rules have different behavior, some… */
export type AvalaraTaxRuleProductDetailModel = {
	/** The unique ID number of this Tax rule product detail. */
	taxRuleProductDetailId?: number | null;
	/** TaxRule Id of TaxRule Product Detail entry */
	taxRuleId?: number | null;
	/** Product Code value */
	productCode?: string | null;
	/** The first date at which this product detail applies. If `null`, this product detail will apply to all dates prior to the end date. */
	effectiveDate?: string | null;
	/** The last date for which this product detail applies. If `null`, this product detail will apply to all dates after the effective date. */
	endDate?: string | null;
	/** Represents the system Id the detail is applicable for. */
	systemId?: number | null;
};

/** Represents a tax subtype */
export type AvalaraTaxSubTypeModel = {
	/** The unique ID number of this tax sub-type. */
	id?: number | null;
	/** The unique human readable Id of this tax sub-type. */
	taxSubType?: string | null;
	/** The description of this tax sub-type. */
	description?: string | null;
	/** The upper level group of tax types. */
	taxTypeGroup?: string | null;
};

export type AvalaraTaxSubTypeModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraTaxSubTypeModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents a tax type group */
export type AvalaraTaxTypeGroupModel = {
	/** The unique ID number of this tax type group. */
	id?: number | null;
	/** The unique human readable Id of this tax type group. */
	taxTypeGroup?: string | null;
	/** The description of this tax type group. */
	description?: string | null;
	/** If this tax type group requires a subscription, this contains the ID number of the subscription type required to use it. */
	subscriptionTypeId?: number | null;
	/** If this tax type group requires a subscription, this contains the friendly name of the subscription type required to use it. */
	subscriptionDescription?: string | null;
	/** The name of the tab in the AvaTax website corresponding to this tax type group. */
	tabName?: string | null;
	/** True if this tax type group is displayed in the user interface of the AvaTax website. */
	showColumn?: boolean | null;
	/** The order this record is being returned in the response */
	displaySequence?: number | null;
};

export type AvalaraTaxTypeGroupModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraTaxTypeGroupModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents TaxTypeMapping Model */
export type AvalaraTaxTypeMappingModel = {
	/** TaxTypeMappingId */
	taxTypeMappingId?: number | null;
	/** TaxTypeGroupIdSK */
	taxTypeGroupIdSK?: number | null;
	/** TaxTypeIdSK */
	taxTypeIdSK?: number | null;
	/** TaxSubTypeIdSK */
	taxSubTypeIdSK?: number | null;
	/** GeneralOrStandardRateTypeIdSK */
	generalOrStandardRateTypeIdSK?: number | null;
	/** TaxTypeGroupId */
	taxTypeGroupId?: string | null;
	/** TaxTypeId */
	taxTypeId?: string | null;
	/** TaxSubTypeId */
	taxSubTypeId?: string | null;
	/** Country */
	country?: string | null;
	/** GeneralOrStandardRateTypeId */
	generalOrStandardRateTypeId?: string | null;
};

export type AvalaraTaxTypeMappingModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraTaxTypeMappingModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents a tax type */
export type AvalaraTaxTypeModel = {
	/** The unique ID number of this tax type. */
	id?: number | null;
	/** The name of this tax type. */
	taxType?: string | null;
	/** The description of this tax type. */
	description?: string | null;
};

export type AvalaraTaxTypeModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraTaxTypeModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents the output model for tax code batches creation. */
export type AvalaraTaxcodeBatchOutputModel = {
	/** The unique ID of the company. */
	companyId?: number | null;
	/** The batch identifier. */
	batchId?: number | null;
};

/** Economic nexus threshold status for a single US region. */
export type AvalaraThresholdStateSummaryModel = {
	/** The unique identifier of this threshold status. */
	id?: string | null;
	/** Two-letter US region postal code (e.g. CA, TX, WA). */
	region?: string | null;
	/** Full display name of the region. */
	regionName?: string | null;
	/** Whether the economic nexus threshold has been met for this region. Typical values: 'met', 'notmet'. */
	status?: string | null;
	/** Label describing the measurement window used to evaluate the threshold (e.g. 'Prior calendar year'). */
	thresholdTimeframe?: string | null;
	/** The start of the measurement window. */
	thresholdStartDate?: string | null;
	/** The end of the measurement window. */
	thresholdEndDate?: string | null;
	/** The measure the threshold is evaluated against. Typical values: 'Sales', 'Transactions'. */
	triggerType?: string | null;
	/** The configured transaction count threshold for this region, if applicable. */
	transactionThreshold?: number | null;
	/** The configured sales amount threshold for this region, if applicable. */
	salesThreshold?: number | null;
	/** The company's total sales amount within the measurement window. */
	totalSalesAmount?: number | null;
	/** The company's total transaction count within the measurement window. */
	totalTransactions?: number | null;
	/** The UTC date and time when this threshold status was last modified. */
	sourceLastUpdatedAt?: string | null;
};

/** An address used within this transaction. */
export type AvalaraTransactionAddressModel = {
	/** The unique ID number of this address. */
	id?: number | null;
	/** The unique ID number of the document to which this address belongs. */
	transactionId?: number | null;
	/** The boundary level at which this address was validated. */
	boundaryLevel?: string | null;
	/** The first line of the address. */
	line1?: string | null;
	/** The second line of the address. */
	line2?: string | null;
	/** The third line of the address. */
	line3?: string | null;
	/** The city for the address. */
	city?: string | null;
	/** The ISO 3166 region code. E.g., the second part of ISO 3166-2. */
	region?: string | null;
	/** The postal code or zip code for the address. */
	postalCode?: string | null;
	/** The ISO 3166 country code */
	country?: string | null;
	/** The unique ID number of the tax region for this address. */
	taxRegionId?: number | null;
	/** Latitude for this address */
	latitude?: string | null;
	/** Longitude for this address */
	longitude?: string | null;
	/** List of all the qualified jurisdictions for the TaxRegionId. */
	jurisdictions?: Array<AvalaraJurisdictionModel> | null;
};

/** An individual tax detail element. Represents the amount of tax calculated for a particular jurisdiction, for a particular line in an invoice. */
export type AvalaraTransactionLineDetailModel = {
	/** The unique ID number of this tax detail. */
	id?: number | null;
	/** The unique ID number of the line within this transaction. */
	transactionLineId?: number | null;
	/** The unique ID number of this transaction. */
	transactionId?: number | null;
	/** The unique ID number of the address used for this tax detail. */
	addressId?: number | null;
	/** The two character ISO 3166 country code of the country where this tax detail is assigned. */
	country?: string | null;
	/** The two-or-three character ISO region code for the region where this tax detail is assigned. */
	region?: string | null;
	/** For U.S. transactions, the Federal Information Processing Standard (FIPS) code for the county where this tax detail is assigned. */
	countyFIPS?: string | null;
	/** For U.S. transactions, the Federal Information Processing Standard (FIPS) code for the state where this tax detail is assigned. */
	stateFIPS?: string | null;
	/** The amount of this line that was considered exempt in this tax detail. */
	exemptAmount?: number | null;
	/** The unique ID number of the exemption reason for this tax detail. */
	exemptReasonId?: number | null;
	/** The rule according to which portion of this detail was considered exempt. */
	exemptRuleId?: number | null;
	/** True if this detail element represented an in-state transaction. */
	inState?: boolean | null;
	/** The code of the jurisdiction to which this tax detail applies. */
	jurisCode?: string | null;
	/** The name of the jurisdiction to which this tax detail applies. */
	jurisName?: string | null;
	/** The unique ID number of the jurisdiction to which this tax detail applies. */
	jurisdictionId?: number | null;
	/** The Avalara-specified signature code of the jurisdiction to which this tax detail applies. */
	signatureCode?: string | null;
	/** The state assigned number of the jurisdiction to which this tax detail applies. */
	stateAssignedNo?: string | null;
	/** DEPRECATED - Date: 12/20/2017, Version: 18.1, Message: Use jurisdictionTypeId instead. The type of the jurisdiction to which this tax detail applies. */
	jurisType?: string | null;
	/** The type of the jurisdiction in which this tax detail applies. */
	jurisdictionType?: string | null;
	/** The amount of this line item that was considered nontaxable in this tax detail. */
	nonTaxableAmount?: number | null;
	/** The rule according to which portion of this detail was considered nontaxable. */
	nonTaxableRuleId?: number | null;
	/** The type of nontaxability that was applied to this tax detail. */
	nonTaxableType?: string | null;
	/** The rate at which this tax detail was calculated. */
	rate?: number | null;
	/** The unique ID number of the rule according to which this tax detail was calculated. */
	rateRuleId?: number | null;
	/** The unique ID number of the source of the rate according to which this tax detail was calculated. */
	rateSourceId?: number | null;
	/** For Streamlined Sales Tax customers, the SST Electronic Return code under which this tax detail should be applied. */
	serCode?: string | null;
	/** Indicates whether this tax detail applies to the origin or destination of the transaction. */
	sourcing?: string | null;
	/** The amount of tax for this tax detail. */
	tax?: number | null;
	/** The taxable amount of this tax detail. */
	taxableAmount?: number | null;
	/** The type of tax that was calculated. Depends on the company's nexus settings as well as the jurisdiction's tax laws. */
	taxType?: string | null;
	/** The id of the tax subtype. */
	taxSubTypeId?: string | null;
	/** The id of the tax type group. */
	taxTypeGroupId?: string | null;
	/** The name of the tax against which this tax amount was calculated. Note: This output field is informational, and the values in this field may change. As such, we discourage hardcoding any string matching on this field. */
	taxName?: string | null;
	/** The type of the tax authority to which this tax will be remitted. */
	taxAuthorityTypeId?: number | null;
	/** The unique ID of the tax authority to which this tax will be remitted. */
	taxAuthorityId?: number | null;
	/** The unique ID number of the tax region. */
	taxRegionId?: number | null;
	/** The amount of tax that AvaTax calculated. If an override for tax amount is used, there may be a difference between the tax field which applies your override, and the this amount that is calculated without override. */
	taxCalculated?: number | null;
	/** The amount of tax override that was specified for this tax line. */
	taxOverride?: number | null;
	/** DEPRECATED - Date: 12/20/2017, Version: 18.1, Message: Please use rateTypeCode instead. The rate type for this tax detail. */
	rateType?: string | null;
	/** Indicates the code of the rate type that was used to calculate this tax detail. Use [ListRateTypesByCountry](https://developer.avalara.com/api-reference/avatax/rest/v2/methods/Definitions/ListRateTypesByCountry/) API for a full list of rate type codes. */
	rateTypeCode?: string | null;
	/** Number of units in this line item that were calculated to be taxable according to this rate detail. */
	taxableUnits?: number | null;
	/** Number of units in this line item that were calculated to be nontaxable according to this rate detail. */
	nonTaxableUnits?: number | null;
	/** Number of units in this line item that were calculated to be exempt according to this rate detail. */
	exemptUnits?: number | null;
	/** When calculating units, what basis of measurement did we use for calculating the units? */
	unitOfBasis?: string | null;
	/** True if this value is a non-passthrough tax. A non-passthrough tax is a tax that may not be charged to a customer; it must be paid directly by the company. */
	isNonPassThru?: boolean | null;
	/** The Taxes/Fee component. True if the fee is applied. When `isFee` is `false`, this represents a tax rate percentage. For example, `"rate": 0.022500` represents a 2.25% tax rate. When `isFee` is `true`, this represents a specific monetary amount. For example, for `"currencyCode": "USD"` and… */
	isFee?: boolean | null;
	/** Number of units in this line item that were calculated to be taxable according to this rate detail in the reporting currency. */
	reportingTaxableUnits?: number | null;
	/** Number of units in this line item that were calculated to be nontaxable according to this rate detail in the reporting currency. */
	reportingNonTaxableUnits?: number | null;
	/** Number of units in this line item that were calculated to be exempt according to this rate detail in the reporting currency. */
	reportingExemptUnits?: number | null;
	/** The amount of tax for this tax detail in the reporting currency. */
	reportingTax?: number | null;
	/** The amount of tax that AvaTax calculated in the reporting currency. If an override for tax amount is used, there may be a difference between the tax field which applies your override, and the this amount that is calculated without override. */
	reportingTaxCalculated?: number | null;
	/** LiabilityType identifies the party liable to file the tax. This field is used to filter taxes from reports and tax filings as appropriate. */
	liabilityType?: string | null;
	/** ChargedTo identifies the party responsible for covering the tax. This field is used to filter taxes from reports and tax filings as appropriate. */
	chargedTo?: string | null;
	/** CollectedBy identifies the party that collects the tax from the consumer */
	collectedBy?: string | null;
	/** ID of the AvaTax user creating the transaction. This field will be calculated by AvaTax based on the Company settings and the transaction details. */
	avtUserBIN?: string | null;
	/** The percentage of input VAT/GST that is recoverable. */
	recoverabilityPercentage?: number | null;
	/** The amount of input VAT/GST that is recoverable based on the recoverability percentage. */
	recoverableAmount?: number | null;
	/** The amount of input VAT/GST that is not recoverable. */
	nonRecoverableAmount?: number | null;
	/** Indicates the VAT code for this detail. */
	vatCode?: string | null;
	/** The gross sales (line) amount for this detail in the reporting currency. */
	reportingLineAmount?: number | null;
	/** The recoverable VAT amount for this detail in the reporting currency. */
	reportingRecoverableAmount?: number | null;
	/** The non-recoverable VAT amount for this detail in the reporting currency. */
	reportingNonrecoverableAmount?: number | null;
	/** The exchange rate used to convert this detail to the reporting currency, as distinct from the transaction-level exchangeRate, which only reflects customer input. */
	exchangeRateUsed?: number | null;
	/** The effective date of the exchange rate used for this detail. */
	exchangeRateEffDateUsed?: string | null;
	/** The currency code of the exchange rate used for this detail. */
	exchangeRateCurrencyCodeUsed?: string | null;
	/** The provider of the exchange rate used for this detail (an ERS provider code, or "Custom" when the customer supplied the rate). */
	exchangeRateProvider?: string | null;
	/** Custom user-defined fields assigned to this tax detail. */
	userDefinedFields?: Array<AvalaraTransactionLineDetailUserDefinedFieldModel> | null;
	/** Granular duty detail breakup containing dynamic string key-value pairs from TCS landed-cost quoting. Each dictionary may include any keys returned by Global Compliance (for example `description`, `rate`, `value`) and may gain new keys without an API version change. */
	granularDutyDetails?: Array<AvalaraGranularDutyDetailModel> | null;
};

/** A user-defined field value assigned to a tax detail. */
export type AvalaraTransactionLineDetailUserDefinedFieldModel = {
	/** The name of the user defined field. */
	name?: string | null;
	/** The value of the user defined field. */
	value?: string | null;
	/** The customer-friendly name of the user defined field. */
	friendlyName?: string | null;
};

/** Represents information about location types stored in a line */
export type AvalaraTransactionLineLocationTypeModel = {
	/** The unique ID number of this line location address model */
	documentLineLocationTypeId?: number | null;
	/** The unique ID number of the document line associated with this line location address model */
	documentLineId?: number | null;
	/** The address ID corresponding to this model */
	documentAddressId?: number | null;
	/** The location type code corresponding to this model */
	locationTypeCode?: string | null;
};

/** One line item on this transaction. */
export type AvalaraTransactionLineModel = {
	/** The unique ID number of this transaction line item. */
	id?: number | null;
	/** The unique ID number of the transaction to which this line item belongs. */
	transactionId?: number | null;
	/** The line number or code indicating the line on this invoice or receipt or document. */
	lineNumber?: string | null;
	/** The unique ID number of the boundary override applied to this line item. */
	boundaryOverrideId?: number | null;
	/** DEPRECATED - Date: 10/16/2017, Version: 17.11, Message: Please use entityUseCode instead. The customer usage type for this line item. Usage type often affects taxability rules. */
	customerUsageType?: string | null;
	/** The entity use code for this line item. Usage type often affects taxability rules. */
	entityUseCode?: string | null;
	/** A description of the item or service represented by this line. */
	description?: string | null;
	/** The unique ID number of the destination address where this line was delivered or sold. In the case of a point-of-sale transaction, the destination address and origin address will be the same. In the case of a shipped transaction, they will be different. */
	destinationAddressId?: number | null;
	/** The unique ID number of the origin address where this line was delivered or sold. In the case of a point-of-sale transaction, the origin address and destination address will be the same. In the case of a shipped transaction, they will be different. */
	originAddressId?: number | null;
	/** The amount of discount that was applied to this line item. This represents the difference between list price and sale price of the item. In general, a discount represents money that did not change hands; tax is calculated on only the amount of money that changed hands. */
	discountAmount?: number | null;
	/** The type of discount, if any, that was applied to this line item. */
	discountTypeId?: number | null;
	/** The amount of this line item that was exempt. */
	exemptAmount?: number | null;
	/** The unique ID number of the exemption certificate that applied to this line item. It is the calc_id associated with a certificate in CertCapture. */
	exemptCertId?: number | null;
	/** The CertCapture Certificate ID */
	certificateId?: string | null;
	/** The customer Tax Id Number (tax_number) associated with a certificate - Sales tax calculation requests first determine if there is an applicable ECMS entry available, and will utilize it for exemption processing. If no applicable ECMS entry is available, the AvaTax service will determine if an… */
	exemptNo?: string | null;
	/** True if this item is taxable. */
	isItemTaxable?: boolean | null;
	/** True if this item is a Streamlined Sales Tax line item. */
	isSSTP?: boolean | null;
	/** The code string of the item represented by this line item. */
	itemCode?: string | null;
	/** The total amount of the transaction, including both taxable and exempt. This is the total price for all items. To determine the individual item price, divide this by quantity. */
	lineAmount?: number | null;
	/** The quantity of products sold on this line item. */
	quantity?: number | null;
	/** A user-defined reference identifier for this transaction line item. */
	ref1?: string | null;
	/** A user-defined reference identifier for this transaction line item. */
	ref2?: string | null;
	/** The date when this transaction should be reported. By default, all transactions are reported on the date when the actual transaction took place. In some cases, line items may be reported later due to delayed shipments or other business reasons. */
	reportingDate?: string | null;
	/** The revenue account number for this line item. */
	revAccount?: string | null;
	/** Indicates whether this line item was taxed according to the origin or destination. */
	sourcing?: string | null;
	/** The tax for this line in this transaction. If you used a `taxOverride` of type `taxAmount` for this line, this value will represent the amount of your override. AvaTax will still attempt to calculate the correct tax for this line and will store that calculated value in the `taxCalculated` field.… */
	tax?: number | null;
	/** The taxable amount of this line item. */
	taxableAmount?: number | null;
	/** The amount of tax that AvaTax calculated for the transaction. If you used a `taxOverride` of type `taxAmount`, there may be a difference between the `tax` field which applies your override, and the `taxCalculated` field which represents the amount of tax that AvaTax calculated without the… */
	taxCalculated?: number | null;
	/** The code string for the tax code that was used to calculate this line item. */
	taxCode?: string | null;
	/** The unique ID number for the tax code that was used to calculate this line item. */
	taxCodeId?: number | null;
	/** The date that was used for calculating tax amounts for this line item. By default, this date should be the same as the document date. In some cases, for example when a consumer returns a product purchased previously, line items may be calculated using a tax date in the past so that the consumer… */
	taxDate?: string | null;
	/** The tax engine identifier that was used to calculate this line item. */
	taxEngine?: string | null;
	/** If a tax override was specified, this indicates the type of tax override. */
	taxOverrideType?: string | null;
	/** VAT business identification number used for this transaction. */
	businessIdentificationNo?: string | null;
	/** If a tax override was specified, this indicates the amount of tax that was requested. */
	taxOverrideAmount?: number | null;
	/** If a tax override was specified, represents the reason for the tax override. */
	taxOverrideReason?: string | null;
	/** Indicates whether the `amount` for this line already includes tax. If this value is `true`, the final price of this line including tax will equal the value in `amount`. If this value is `null` or `false`, the final price will equal `amount` plus whatever taxes apply to this line. */
	taxIncluded?: boolean | null;
	/** DEPRECATED - Date: 04/15/2021, Version: 21.4, Message: Please use merchantSellerIdentifier instead. ID of the merchant selling on the Marketplace. This field must be populated by Marketplace. */
	merchantSellerId?: number | null;
	/** ID of the merchant selling on the Marketplace. This field must be populated by Marketplace. */
	merchantSellerIdentifier?: string | null;
	/** This field will identify who is remitting Marketplace or Seller. This field must be populated by Marketplace. */
	marketplaceLiabilityType?: string | null;
	/** The transaction's original ID in its origination system */
	originationDocumentId?: string | null;
	/** Synonym of Marketplace Origination. Name of the Marketplace where the transaction originated from. */
	originationSite?: string | null;
	/** Optional: A list of tax details for this line item. Tax details represent taxes being charged by various tax authorities. Taxes that appear in the `details` collection are intended to be displayed to the customer and charged as a 'tax' on the invoice. To fetch this list, add the query string… */
	details?: Array<AvalaraTransactionLineDetailModel> | null;
	/** Optional: A list of Account payable Sales tax details for this line item. To fetch this list, add the query string `?$include=AccountPayableSalesTaxDetails` to your URL. */
	accountPayableSalesTaxDetails?: Array<AvalaraTransactionLineDetailModel> | null;
	/** Optional: A list of non-passthrough tax details for this line item. Tax details represent taxes being charged by various tax authorities. Taxes that appear in the `nonPassthroughDetails` collection are taxes that must be paid directly by the company and not shown to the customer. */
	nonPassthroughDetails?: Array<AvalaraTransactionLineDetailModel> | null;
	/** Optional: A list of location types for this line item. To fetch this list, add the query string "?$include=LineLocationTypes" to your URL. */
	lineLocationTypes?: Array<AvalaraTransactionLineLocationTypeModel> | null;
	/** Contains a list of extra parameters that were set when the transaction was created. */
	parameters?: Array<AvalaraTransactionLineParameterModel> | null;
	/** Custom user fields/flex fields for this transaction. */
	userDefinedFields?: Array<AvalaraTransactionLineUserDefinedFieldModel> | null;
	/** The cross-border harmonized system code (HSCode) used to calculate tariffs and duties for this line item. For a full list of HS codes, see `ListCrossBorderCodes()`. */
	hsCode?: string | null;
	/** Indicates the cost of insurance and freight for this line. */
	costInsuranceFreight?: number | null;
	/** Indicates the VAT code for this line item. */
	vatCode?: string | null;
	/** Indicates the VAT number type for this line item. */
	vatNumberTypeId?: number | null;
	/** Contains a list of TaxType that are to be overridden with their respective TaxOverrideAmount. */
	taxAmountByTaxTypes?: Array<AvalaraTransactionLineTaxAmountByTaxTypeModel> | null;
	/** Deemed Supplier field indicates which party on the marketplace transaction is liable for collecting and reporting the VAT. This is based on the 2021 E-commerce legislative reforms in EU and UK. This field will not be used until after July 1, 2021. */
	deemedSupplier?: string | null;
	/** Product category breadcrumbs. This is the full path to the category where item is included. Categories should be separated by “ > “. Multiple category paths per item are accepted. In this case, category paths should be separated by “;”. */
	category?: string | null;
	/** A long description of the product. */
	summary?: string | null;
	/** The percentage of input VAT/GST that is recoverable. */
	recoverabilityPercentage?: number | null;
	/** The amount of input VAT/GST that is recoverable based on the recoverability percentage. */
	recoverableAmount?: number | null;
	/** The amount of input VAT/GST that is not recoverable. */
	nonRecoverableAmount?: number | null;
	/** Custom clearance fees from Global Compliance landed-cost quoting for this line: the line-level LandedCostFee cost lines, with any attributeExpression resolved. */
	customClearanceFees?: Array<AvalaraCustomClearanceFeeModel> | null;
};

/** Represents a transaction parameter. */
export type AvalaraTransactionLineParameterModel = {
	/** The name of the parameter. */
	name?: string | null;
	/** The value of the parameter. */
	value?: string | null;
	/** The unit of measure of the parameter value. */
	unit?: string | null;
};

/** Represents a transaction parameter. */
export type AvalaraTransactionLineTaxAmountByTaxTypeModel = {
	/** The name of the TaxType. */
	taxTypeId?: string | null;
	/** The value of the TaxOverrideAmount. */
	taxAmount?: number | null;
};

/** User Defined fields/Flex Fields at Transaction Line level. */
export type AvalaraTransactionLineUserDefinedFieldModel = {
	/** The name of the user defined field. */
	name?: string | null;
	/** The value of the user defined field. */
	value?: string | null;
};

/** Information about a location type */
export type AvalaraTransactionLocationTypeModel = {
	/** Location type ID for this location type in transaction */
	documentLocationTypeId?: number | null;
	/** Transaction ID */
	documentId?: number | null;
	/** Address ID for the transaction */
	documentAddressId?: number | null;
	/** Location type code */
	locationTypeCode?: string | null;
};

/** This object represents a single transaction; for example, a sales invoice or purchase order. */
export type AvalaraTransactionModel = {
	/** The unique ID number of this transaction. */
	id?: number | null;
	/** A unique customer-provided code identifying this transaction. */
	code?: string | null;
	/** The unique ID number of the company that recorded this transaction. */
	companyId?: number | null;
	/** The date on which this transaction occurred. */
	date?: string | null;
	/** DEPRECATED - Date: 07/25/2018, Version: 18.7, Message: This field is deprecated and will return null till its removed. The date when payment was made on this transaction. By default, this should be the same as the date of the transaction. */
	paymentDate?: string | null;
	/** The status of the transaction. */
	status?: string | null;
	/** The type of the transaction. Transactions of type `SalesOrder`, `ReturnOrder`, and so on are temporary estimates and will not be saved. Transactions of type `SalesInvoice, `ReturnInvoice`, and so on are permanent transactions that can be reported to tax authorities if they are in status… */
	type?: string | null;
	/** If this transaction was created as part of a batch, this code indicates which batch. */
	batchCode?: string | null;
	/** The three-character ISO 4217 currency code representing the ‘invoice currency’ (the currency the transaction was invoiced in). If this is different than the currency the tax liability needs to be reported in, you’ll also need to provide the `exchangeRateCurrencyCode` and the `exchangeRate` for… */
	currencyCode?: string | null;
	/** The three-character ISO 4217 currency code representing the ‘reporting currency’ (the currency the transaction’s tax liability needs to be reported in). You can leave this blank if the invoice currency provided in the `currencyCode` field is also the reporting currency. */
	exchangeRateCurrencyCode?: string | null;
	/** DEPRECATED - Date: 10/15/2026, Version: 26.10, Message: A single document-level provider cannot represent a multi-currency document, where each detail can resolve a different provider. Use the detail-level exchangeRateProvider on TransactionLineDetailModel instead. The name of the exchange rate… */
	exchangeRateProvider?: string | null;
	/** DEPRECATED - Date: 10/16/2017, Version: 17.11, Message: Please use entityUseCode instead. The customer usage type for this transaction. Customer usage types often affect exemption or taxability rules. */
	customerUsageType?: string | null;
	/** The entity use code for this transaction. Entity use codes often affect exemption or taxability rules. */
	entityUseCode?: string | null;
	/** DEPRECATED - Date: 3/1/2018, Version: 18.3, Message: Please use `customerCode` This field has been renamed to `customerCode` to match documentation for other APIs related to exemption customers. */
	customerVendorCode?: string | null;
	/** Unique code identifying the customer that requested this transaction. When you specify a `customerCode`, AvaTax will look to see if a customer exists with this code in the exemption certificate system. If that customer exists, and if that customer has uploaded an exemption certificate that… */
	customerCode?: string | null;
	/** The customer Tax Id Number (tax_number) associated with a certificate - Sales tax calculation requests first determine if there is an applicable ECMS entry available, and will utilize it for exemption processing. If no applicable ECMS entry is available, the AvaTax service will determine if an… */
	exemptNo?: string | null;
	/** If this transaction has been reconciled against the company's ledger, this value is set to true. */
	reconciled?: boolean | null;
	/** DEPRECATED - Date: 3/1/2018, Version: 18.3, Message: In order to ensure consistency of field names, Please use reportingLocationCode instead. This field has been replaced by the reportingLocationCode field */
	locationCode?: string | null;
	/** For customers who use [location-based tax reporting](https://developer.avalara.com/avatax/dev-guide/locations/location-based-reporting), this field controls how this transaction will be filed for multi-location tax filings. If you specify a non-null value for this field, AvaTax will ensure that… */
	reportingLocationCode?: string | null;
	/** The customer-supplied purchase order number of this transaction. */
	purchaseOrderNo?: string | null;
	/** A user-defined reference code for this transaction. */
	referenceCode?: string | null;
	/** The salesperson who provided this transaction. Not required. */
	salespersonCode?: string | null;
	/** If a tax override was applied to this transaction, indicates what type of tax override was applied. */
	taxOverrideType?: string | null;
	/** If a tax override was applied to this transaction, indicates the amount of tax that was requested by the customer. */
	taxOverrideAmount?: number | null;
	/** If a tax override was applied to this transaction, indicates the reason for the tax override. */
	taxOverrideReason?: string | null;
	/** The total amount of this transaction. */
	totalAmount?: number | null;
	/** The amount of this transaction that was exempt. */
	totalExempt?: number | null;
	/** The total amount of discounts applied to all lines within this transaction. */
	totalDiscount?: number | null;
	/** The total tax for all lines in this transaction. If you used a `taxOverride` of type `taxAmount` for any lines in this transaction, this value may be different than the amount of tax calculated by AvaTax. The amount of tax calculated by AvaTax will be stored in the `totalTaxCalculated` field,… */
	totalTax?: number | null;
	/** The portion of the total amount of this transaction that was taxable. */
	totalTaxable?: number | null;
	/** The amount of tax that AvaTax calculated for the transaction. If you used a `taxOverride` of type `taxAmount` for any lines in this transaction, this value will represent the amount that AvaTax calculated for this transaction without applying the override. The field `totalTax` will be the total… */
	totalTaxCalculated?: number | null;
	/** If this transaction was adjusted, indicates the unique ID number of the reason why the transaction was adjusted. */
	adjustmentReason?: string | null;
	/** If this transaction was adjusted, indicates a description of the reason why the transaction was adjusted. */
	adjustmentDescription?: string | null;
	/** If this transaction has been reported to a tax authority, this transaction is considered locked and may not be adjusted after reporting. */
	locked?: boolean | null;
	/** The two-or-three character ISO region code of the region for this transaction. */
	region?: string | null;
	/** The two-character ISO 3166 code of the country for this transaction. */
	country?: string | null;
	/** If this transaction was adjusted, this indicates the version number of this transaction. Incremented each time the transaction is adjusted. */
	version?: number | null;
	/** The software version used to calculate this transaction. */
	softwareVersion?: string | null;
	/** The unique ID number of the origin address for this transaction. */
	originAddressId?: number | null;
	/** The unique ID number of the destination address for this transaction. */
	destinationAddressId?: number | null;
	/** If this transaction included foreign currency exchange, this is the date as of which the exchange rate was calculated. */
	exchangeRateEffectiveDate?: string | null;
	/** The currency exchange rate from the invoice currency (`currencyCode`) to the reporting currency (`exchangeRateCurrencyCode`). This only needs to be set if the invoice currency and the reporting currency are different. It defaults to 1.0. */
	exchangeRate?: number | null;
	/** By default, the value is null, when the value is null, the value can be set at nexus level and used. If the value is not null, it will override the value at nexus level. If true, this seller was considered the importer of record of a product shipped internationally. If this transaction is not an… */
	isSellerImporterOfRecord?: boolean | null;
	/** Description of this transaction. Field permits unicode values. */
	description?: string | null;
	/** Email address associated with this transaction. */
	email?: string | null;
	/** VAT business identification number used for this transaction. */
	businessIdentificationNo?: string | null;
	/** The date/time when this record was last modified. */
	modifiedDate?: string | null;
	/** The user ID of the user who last modified this record. */
	modifiedUserId?: number | null;
	/** Tax date for this transaction */
	taxDate?: string | null;
	/** A list of line items in this transaction. To fetch this list, add the query string `?$include=Lines` or `?$include=Details` to your URL. */
	lines?: Array<AvalaraTransactionLineModel> | null;
	/** A list of line items in this transaction. To fetch this list, add the query string `?$include=Addresses` to your URL. For more information about transaction addresses, please see [Using Address Types](https://developer.avalara.com/avatax/dev-guide/customizing-transaction/address-types/) in the… */
	addresses?: Array<AvalaraTransactionAddressModel> | null;
	/** A list of location types in this transaction. To fetch this list, add the query string `?$include=Addresses` to your URL. */
	locationTypes?: Array<AvalaraTransactionLocationTypeModel> | null;
	/** Contains a summary of tax on this transaction. */
	summary?: Array<AvalaraTransactionSummary> | null;
	/** Contains the tax details per tax type */
	taxDetailsByTaxType?: Array<AvalaraTaxDetailsByTaxType> | null;
	/** Contains a list of extra parameters that were set when the transaction was created. */
	parameters?: Array<AvalaraTransactionParameterModel> | null;
	/** Custom user fields/flex fields for this transaction. */
	userDefinedFields?: Array<AvalaraTransactionUserDefinedFieldModel> | null;
	/** List of informational and warning messages regarding this API call. These messages are only relevant to the current API call. */
	messages?: Array<AvalaraAvaTaxMessage> | null;
	/** Invoice messages associated with this document. Currently, this stores legally-required VAT messages. */
	invoiceMessages?: Array<AvalaraInvoiceMessageModel> | null;
	/** The name of the supplier / exporter / seller. For sales doctype this will be the name of your own company for which you are reporting. For purchases doctype this will be the name of the supplier you have purchased from. */
	customerSupplierName?: string | null;
	/** The Id of the datasource from which this transaction originated. This value will be overridden by the system to take the datasource Id from the call header. */
	dataSourceId?: number | null;
	/** Delivery Terms (or Incoterms) refer to agreed-upon conditions between a buyer and a seller for the delivery of goods. They are three-letter trade terms that describe the practical arrangements for the delivery of goods from sellers to buyers and set out the obligations, costs, and risks between… */
	deliveryTerms?: string | null;
	/** Users can set tolerance or threshold limits on transactions and inform users of appropriate actions to take if a transaction falls outside of these values. An Accounts Payable (AP) status code indicates the action that needs to be taken when the tolerance/threshold falls above or below the… */
	apStatusCode?: string | null;
	/** An Accounts Payable (AP) status indicates an action that needs to be taken when the tolerance amount falls above or below certain threshold limits. */
	apStatus?: string | null;
	/** The name of the vendor */
	vendorName?: string | null;
	/** The transaction-level variance (the difference between Vendor Charged Tax and AvaTax Calculated Tax) that has been calculated for this AP transaction. */
	varianceAmount?: number | null;
	/** Custom clearance fees from Global Compliance landed-cost quoting: the document-level LandedCostFee cost lines, with any attributeExpression resolved. */
	customClearanceFees?: Array<AvalaraCustomClearanceFeeModel> | null;
	taxReconciliation?: AvalaraTaxReconciliationOutputModel | null;
};

export type AvalaraTransactionModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraTransactionModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents a transaction parameter. */
export type AvalaraTransactionParameterModel = {
	/** The name of the parameter. */
	name?: string | null;
	/** The value of the parameter. */
	value?: string | null;
	/** The unit of measure of the parameter value. */
	unit?: string | null;
};

/** Summary information about an overall transaction. */
export type AvalaraTransactionSummary = {
	/** Two character ISO-3166 country code. */
	country?: string | null;
	/** Two or three character ISO region, state or province code, if applicable. */
	region?: string | null;
	/** The type of jurisdiction that collects this tax. */
	jurisType?: string | null;
	/** Jurisdiction Code for the taxing jurisdiction */
	jurisCode?: string | null;
	/** The name of the jurisdiction that collects this tax. */
	jurisName?: string | null;
	/** The unique ID of the Tax Authority Type that collects this tax. */
	taxAuthorityType?: number | null;
	/** The state assigned number of the jurisdiction that collects this tax. */
	stateAssignedNo?: string | null;
	/** The tax type of this tax. */
	taxType?: string | null;
	/** The tax subtype of this tax. */
	taxSubType?: string | null;
	/** The name of the tax. */
	taxName?: string | null;
	/** Group code when special grouping is enabled. */
	taxGroup?: string | null;
	/** DEPRECATED - Date: 3/1/2018, Version: 18.3, Message: Please use rateTypeCode instead. Indicates the tax rate type. */
	rateType?: string | null;
	/** Indicates the code of the rate type. Use [ListRateTypesByCountry](https://developer.avalara.com/api-reference/avatax/rest/v2/methods/Definitions/ListRateTypesByCountry/) API for a full list of rate type codes. */
	rateTypeCode?: string | null;
	/** Tax Base - The adjusted taxable amount. */
	taxable?: number | null;
	/** Tax Rate - The rate of taxation, as a fraction of the amount. */
	rate?: number | null;
	/** Tax amount - The calculated tax (Base * Rate). */
	tax?: number | null;
	/** The amount of tax that AvaTax calculated for the transaction. If you used a `taxOverride` of type `taxAmount`, there may be a difference between the `tax` field which applies your override, and the `TaxCalculated` field which represents the amount of tax that AvaTax calculated for this… */
	taxCalculated?: number | null;
	/** The amount of the transaction that was non-taxable. */
	nonTaxable?: number | null;
	/** The amount of the transaction that was exempt. */
	exemption?: number | null;
};

/** User Defined fields/Flex Fields at Transaction level. */
export type AvalaraTransactionUserDefinedFieldModel = {
	/** The name of the user defined field. */
	name?: string | null;
	/** The value of the user defined field. */
	value?: string | null;
};

/** One Universal Product Code object as defined for your company. */
export type AvalaraUPCModel = {
	/** The unique ID number for this UPC. */
	id?: number | null;
	/** The unique ID number of the company to which this UPC belongs. */
	companyId?: number | null;
	/** The 12-14 character Universal Product Code, European Article Number, or Global Trade Identification Number. */
	upc?: string | null;
	/** Legacy Tax Code applied to any product sold with this UPC. */
	legacyTaxCode?: string | null;
	/** Description of the product to which this UPC applies. */
	description?: string | null;
	/** If this UPC became effective on a certain date, this contains the first date on which the UPC was effective. */
	effectiveDate?: string | null;
	/** If this UPC expired or will expire on a certain date, this contains the last date on which the UPC was effective. */
	endDate?: string | null;
	/** A usage identifier for this UPC code. */
	usage?: number | null;
	/** A flag indicating whether this UPC code is attached to the AvaTax system or to a company. */
	isSystem?: number | null;
	/** The date when this record was created. */
	createdDate?: string | null;
	/** The User ID of the user who created this record. */
	createdUserId?: number | null;
	/** The date/time when this record was last modified. */
	modifiedDate?: string | null;
	/** The user ID of the user who last modified this record. */
	modifiedUserId?: number | null;
};

export type AvalaraUPCModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraUPCModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

export type AvalaraUnitOfBasisModel = {
	/** UnitOfBasisId */
	unitOfBasisId?: number | null;
	/** UnitOfBasis Name */
	unitOfBasis?: string | null;
	/** UnitOfBasis measurement type ID */
	measurementTypeId?: number | null;
	/** UnitOfBasis measurement type code */
	measurementTypeCode?: string | null;
	/** UnitOfBasis attributes used */
	attributesUsed?: Array<string> | null;
	/** A boolean value based on the current definition of a Fee in AvaTax */
	isFee?: boolean | null;
	/** Metadata for the parameters (attributes) this unit of basis uses for tax calculation. Each entry describes an attribute listed in Avalara.AvaTax.AccountServices.Models.v2.UnitOfBasisModel.attributesUsed that is present in the parameter dictionary, including engine-derived attributes such as Qty. */
	parameterMetadata?: Array<AvalaraParameterMetadataModel> | null;
};

export type AvalaraUnitOfBasisModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraUnitOfBasisModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** The "Unit of Measurement" model captures information about a type of measurement. Types of measurement refer to different scales for the same dimension. For example, measurements of type "Distance" may include units of measurement such as meters, feet, inches, and miles. */
export type AvalaraUomModel = {
	/** The unique ID number of this unit of measurement. */
	id?: number | null;
	/** The code that refers to this unit of measurement. */
	code?: string | null;
	/** A short description of this unit of measurement. */
	shortDesc?: string | null;
	/** A longer description of this unit of measurement. */
	description?: string | null;
	/** The ID number of the measurement type, such as "Distance" or "Mass". */
	measurementTypeId?: number | null;
	/** The code describing the measurement type. */
	measurementTypeCode?: string | null;
	/** For a particular measurement type, this is the ID number of the unit of measurement object corresponding to the International System of Units (abbreviated SI) unit of measurement standard. This pointer allows you to select the SI unit of measurement for a particular measurement type. */
	siUOM?: string | null;
	/** A description of the measurement type system. */
	measurementTypeDescription?: string | null;
	/** True if this measurement is an International System of Units (abbreviated SI) defined standard. */
	isSiUom?: boolean | null;
};

export type AvalaraUomModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraUomModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** User Entitlement Model */
export type AvalaraUserEntitlementModel = {
	/** List of API names and categories that this user is permitted to access */
	permissions?: Array<string> | null;
	/** What access privileges does the current user have to see companies? */
	accessLevel?: string | null;
	/** The identities of all companies this user is permitted to access */
	companies?: Array<number> | null;
};

/** An account user who is permitted to use AvaTax. */
export type AvalaraUserModel = {
	/** The unique ID number of this user. */
	id?: number | null;
	/** The unique ID number of the account to which this user belongs. */
	accountId?: number | null;
	/** If this user is locked to one company (and its children), this is the unique ID number of the company to which this user belongs. */
	companyId?: number | null;
	/** The username which is used to log on to the AvaTax website, or to authenticate against API calls. */
	userName?: string | null;
	/** The first or given name of the user. */
	firstName?: string | null;
	/** The last or family name of the user. */
	lastName?: string | null;
	/** The email address to be used to contact this user. If the user has forgotten a password, an email can be sent to this email address with information on how to reset this password. */
	email?: string | null;
	/** The postal code in which this user resides. */
	postalCode?: string | null;
	/** The security level for this user. */
	securityRoleId?: string | null;
	/** The status of the user's password. For a new user created, this is always going to be `UserMustChange` */
	passwordStatus?: string | null;
	/** True if this user is currently active. */
	isActive?: boolean | null;
	/** The date when this record was created. */
	createdDate?: string | null;
	/** The date/time when this record was last modified. */
	modifiedDate?: string | null;
	/** Matches the subjectId of corresponding user record in AI. */
	subjectId?: string | null;
	/** The date/time when this record was migrated to Avalara Identity modified. */
	migratedDate?: string | null;
	/** Suppress new user email */
	suppressNewUserEmail?: boolean | null;
	/** A boolean flag to identify if the user is deleted */
	isDeleted?: boolean | null;
};

export type AvalaraUserModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraUserModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents a validated address */
export type AvalaraValidatedAddressInfo = {
	/** Address type code. One of: * Firm or company address * General Delivery address * High-rise or business complex * PO Box address * Rural route address * Street or residential address */
	addressType?: string | null;
	/** Residential/Business Delivery Indicator. One of: * Business * Residential * Unknown */
	deliveryIndicator?: string | null;
	/** First line of the street address */
	line1?: string | null;
	/** Second line of the street address */
	line2?: string | null;
	/** Third line of the street address */
	line3?: string | null;
	/** City component of the address */
	city?: string | null;
	/** Name or ISO 3166 code identifying the region within the country. This field supports many different region identifiers: * Two and three character ISO 3166 region codes * Fully spelled out names of the region in ISO supported languages * Common alternative spellings for many regions For a full… */
	region?: string | null;
	/** Name or ISO 3166 code identifying the country. This field supports many different country identifiers: * Two character ISO 3166 codes * Three character ISO 3166 codes * Fully spelled out names of the country in ISO supported languages * Common alternative spellings for many countries For a full… */
	country?: string | null;
	/** Postal Code / Zip Code component of the address. */
	postalCode?: string | null;
	/** Geospatial latitude measurement, in Decimal Degrees floating point format. */
	latitude?: number | null;
	/** Geospatial longitude measurement, in Decimal Degrees floating point format. */
	longitude?: number | null;
};

export type AvalaraVarianceDetail = {
	taxSubType?: string | null;
	amount?: number | null;
	currency?: string | null;
};

export type AvalaraVarianceResponseEntity = {
	documentId?: number | null;
	documentCode?: string | null;
	customInvoiceId?: number | null;
	varianceId?: number | null;
	status?: string | null;
	errorMessage?: string | null;
	taxableVariance?: number | null;
	dutyVariance?: number | null;
	taxVariance?: number | null;
	totalTaxVariance?: number | null;
	unMappedDetails?: Array<AvalaraVarianceDetail> | null;
	varianceLines?: Array<AvalaraVarianceResponseLine> | null;
};

export type AvalaraVarianceResponseLine = {
	lineNo?: string | null;
	hsCodeVariance?: AvalaraHsCode | null;
	dutyRateVariance?: string | null;
	taxableVariance?: number | null;
	dutyVariance?: number | null;
	taxVariance?: number | null;
	totalTaxVariance?: number | null;
	unMappedDetails?: Array<AvalaraVarianceDetail> | null;
};

export type AvalaraVarianceResponseModel = {
	totalRequest?: number | null;
	variance?: Array<AvalaraVarianceResponseEntity> | null;
};

/** Represents additional information for vendor */
export type AvalaraVendorAdditionalInfoModel = {
	/** The unique ID number of this vendor additional info record. */
	id?: number | null;
	/** The ID of the vendor (customer) this additional information is associated with. */
	vendorId?: number | null;
	/** The identifier for the cost center associated with this vendor. */
	costCenterId?: number | null;
	/** The cost center code associated with this vendor. */
	costCenterCode?: string | null;
	/** The identifier for the item code associated with this vendor. */
	itemCodeId?: number | null;
	/** The item code associated with this vendor. */
	itemCode?: string | null;
	/** The default tax exemption for this vendor. */
	defaultTaxExemption?: string | null;
	/** The ID of the ship-from location for this vendor. */
	shipFromLocationId?: number | null;
	/** The code identifying the ship-from location for this vendor. */
	shipFromLocationCode?: string | null;
	/** Street address line of the ship-from location for this vendor. */
	shipFromAddressLine?: string | null;
	/** City component of the ship-from address for this vendor. */
	shipFromAddressCity?: string | null;
	/** State or region component of the ship-from address for this vendor. */
	shipFromAddressState?: string | null;
	/** Postal code / zip code component of the ship-from address for this vendor. */
	shipFromAddressZip?: string | null;
	/** Country component of the ship-from address for this vendor. */
	shipFromAddressCountry?: string | null;
	/** The unique ID of the ship-to location for this vendor. */
	shipToLocationId?: number | null;
	/** The code identifying the ship-to location for this vendor. */
	shipToLocationCode?: string | null;
	/** Street address line of the ship-to location for this vendor. */
	shipToAddressLine?: string | null;
	/** City component of the ship-to address for this vendor. */
	shipToAddressCity?: string | null;
	/** State or region component of the ship-to address for this vendor. */
	shipToAddressState?: string | null;
	/** Postal code / zip code component of the ship-to address for this vendor. */
	shipToAddressZip?: string | null;
	/** Country component of the ship-to address for this vendor. */
	shipToAddressCountry?: string | null;
	/** This value is `true` if this vendor is marked as a trusted vendor. */
	isTrustedVendor?: boolean | null;
	/** This value is `true` if accrual accounting is enabled for this vendor. */
	isAccrual?: boolean | null;
	/** This value is `true` if tax liability is on the vendor rather than the purchaser. */
	isTaxOnVendor?: boolean | null;
};

/** Represents a certificate document for vendors. This model inherits all properties from CertificateModel and adds vendor-specific functionality. */
export type AvalaraVendorCertificateModel = {
	/** The unique ID number of the document type for this vendor certificate. */
	documentTypeId?: number | null;
	/** The name of the document type for this vendor certificate. */
	documentTypeName?: string | null;
	/** The description of the document type for this vendor certificate. */
	documentTypeDescription?: string | null;
	/** Indicates whether this document type is for outgoing documents. */
	documentTypeOutgoing?: boolean | null;
	/** The unique ID number of this certificate. */
	id?: number | null;
	/** The unique ID number of the AvaTax company that recorded this certificate. */
	companyId?: number | null;
	/** The date when this certificate was signed. */
	signedDate?: string | null;
	/** Expiration date when this certificate will no longer be valid. */
	expirationDate?: string | null;
	/** File name for the image of this certificate. When creating a certificate, if you do not upload a PDF or JPG image, you must specify the filename of the certificate as it is tracked in your repository. To create a certificate, you must provide one of the following fields: either a `filename`, a… */
	filename?: string | null;
	/** The name of the file as it was originally uploaded by the customer, when available. This is read-only and is null for certificates that were not uploaded with a captured original file name. */
	originalFilename?: string | null;
	/** This value is true if there exists scanned PDF copy of this certificate or the PDF version of the form that the customer filled via the CertCapture wizard on S3 bucket. */
	documentExists?: boolean | null;
	/** True if this certificate is marked as valid. A valid certificate can be considered for exemption purposes. When a certificate is marked invalid, it will no longer be considered when calculating exemption for a customer. */
	valid?: boolean | null;
	/** This value is true if the certificate has gone through the certificate validation process. For more information on the certificate validation process, please see the Avalara Help Center. */
	verified?: boolean | null;
	/** If this certificate provides exemption from transactional taxes, what percentage of the transaction is considered exempt? For a fully exempt certificate, this percentage should be 100. */
	exemptPercentage?: number | null;
	/** This value is true if this certificate is a single (or standalone) certificate. This value is set during the audit stage of the certificate validation process. */
	isSingleCertificate?: boolean | null;
	/** Indicates the tax number passed in for the certificate. */
	exemptionNumber?: string | null;
	validatedExemptionReason?: AvalaraExemptionReasonModel | null;
	exemptionReason?: AvalaraExemptionReasonModel | null;
	/** The status of the certificate. Possible values for status COMPLETE,PENDING,PENDING-FUTURE,PENDING-MULTI,PENDING-SINGLE,REVOKED */
	status?: string | null;
	/** The status of the certificate as displayed on https://exemptions.avalara.com. The values in `CertificateEcmStatus` include all the possible status values. */
	ecmStatus?: string | null;
	/** The date/time when this record was created. */
	createdDate?: string | null;
	/** The date/time when this record was last modified. */
	modifiedDate?: string | null;
	/** The tax number type for the certificate. For example, `FEIN`, `Social Security Number`, or `Employer Identification Number`. */
	taxNumberType?: string | null;
	/** Description of business for the certificate. For example, `Retail trade`, `Professional services`, or `Construction`. */
	businessNumberType?: string | null;
	/** The number of pages contained within this certificate. */
	pageCount?: number | null;
	/** A list of customers to which this certificate applies. You can fetch this data by specifying `$include=customers` when calling a certificate fetch API. */
	customers?: Array<AvalaraCustomerModel> | null;
	/** A list of purchase order numbers that are valid for use with this certificate. If this certificate is applicable for all purchase order numbers, this field will be empty. You can fetch this data by specifying `$include=po_numbers` when calling a certificate fetch API. */
	poNumbers?: Array<AvalaraPoNumberModel> | null;
	exposureZone?: AvalaraExposureZoneModel | null;
	/** The name of the exposure zone where this certificate is valid. This is a computed property for filtering purposes. */
	exposureZoneName?: string | null;
	/** A list of jurisdictions associated with this certificate, indicating the tax authority regions where the certificate applies. A certificate can have one or more jurisdictions. You can fetch this data by specifying `$include=jurisdictions` when calling a certificate fetch API. This collection… */
	jurisdictions?: Array<AvalaraCertificateJurisdictionModel> | null;
	/** A list of certificate attributes that apply to this certificate. You can fetch this data by specifying `$include=attributes` when calling a certificate fetch API. */
	attributes?: Array<AvalaraCertificateAttributeModel> | null;
	/** A list of update histories for this certificate. You can fetch this data by specifying `$include=histories` when calling a certificate fetch API. */
	histories?: Array<AvalaraHistoryModel> | null;
	/** The jobs (and their phases / tasks) associated with this certificate. On POST / PUT: supply the `id` of each existing job — and optionally nested phase / task `id`s — to link them to this certificate. All other fields on each entry (`name`, `jobNumber`, `isExplicit`, etc.) are server-computed… */
	jobs?: Array<AvalaraCertificateJobModel> | null;
	/** A list of logs for this certificate. You can fetch this data by specifying `$include=logs` when calling a certificate fetch API. */
	logs?: Array<AvalaraCertificateLogModel> | null;
	/** For a certificate with an invalid status, this lists the reasons why the certificate is invalid. You can fetch this data by specifying `$include=invalid_reasons` when calling a certificate fetch API. */
	invalidReasons?: Array<AvalaraCertificateInvalidReasonModel> | null;
	/** A list of custom defined fields for this certificate. You can fetch this data by specifying `$include=custom_fields` when calling a certificate fetch API. */
	customFields?: Array<AvalaraCustomFieldModel> | null;
	/** The product exemption categories this certificate is limited to. When this list is not empty, the certificate is only exempt for transaction lines whose tax code belongs to one of these categories. An empty list means the certificate is not limited to any category. You can fetch this data by… */
	productExemptionCategories?: Array<AvalaraCertificateProductExemptionCategoryModel> | null;
	/** The unique ID number of current AvaTax Exemption Certificate that refers this certificate. */
	ecmsId?: number | null;
	/** The status of current AvaTax Exemption Certificate that refers to this certificate. */
	ecmsStatus?: string | null;
	/** This field is available for input only. To retrieve the image after creation, use the `DownloadCertificateImage` API. When creating a certificate, you may optionally provide a PDF image in Base64 URLEncoded format. PDFs are automatically parsed into individual page JPG images and can be… */
	pdf?: string | null;
	/** This field is available for input only. To retrieve the image after creation, use the `DownloadCertificateImage` API. When creating a certificate, you may optionally provide a list of JPG images, one per page, in Base64 URLEncoded format. These JPG images are automatically combined into a single… */
	pages?: Array<string> | null;
};

export type AvalaraVendorCertificateModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraVendorCertificateModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

/** Represents a vendor from whom you purchase products and/or services. This model inherits all properties from CustomerModel and adds vendor-specific functionality. */
export type AvalaraVendorModel = {
	/** The unique code identifying this vendor. Must be unique within your company. This code should be used in the `customerCode` field of any call that creates or adjusts a transaction in order to ensure that this vendor's tax determination (trusted, auto-accrue, or always-tax) is correctly applied. */
	customerCode?: string | null;
	/** Indicates whether this entity is a vendor. This flag helps distinguish vendors from regular customers in the system. Note: This field is automatically set to true for vendor endpoints and cannot be overridden by user filters. */
	isVendor?: boolean | null;
	vendorAdditionalInfo?: AvalaraVendorAdditionalInfoModel | null;
	/** The unique ID number of this customer. */
	id?: number | null;
	/** The unique ID number of the AvaTax company that recorded this customer. */
	companyId?: number | null;
	/** A customer-configurable alternate ID number for this customer. You may set this value to match any other system that would like to reference this customer record. */
	alternateId?: string | null;
	/** A friendly name identifying this customer. */
	name?: string | null;
	/** Indicates the "Attn:" component of the address for this customer, if this customer requires mailings to be shipped to the attention of a specific person or department name. */
	attnName?: string | null;
	/** First line of the street address of this customer. */
	line1?: string | null;
	/** Second line of the street address of this customer. */
	line2?: string | null;
	/** City component of the street address of this customer. */
	city?: string | null;
	/** Postal Code / Zip Code component of the address of this customer. */
	postalCode?: string | null;
	/** The main phone number for this customer. */
	phoneNumber?: string | null;
	/** The fax phone number for this customer, if any. */
	faxNumber?: string | null;
	/** The main email address for this customer. */
	emailAddress?: string | null;
	/** The name of the main contact person for this customer. */
	contactName?: string | null;
	/** Date when this customer last executed a transaction. */
	lastTransaction?: string | null;
	/** The date when this record was created. */
	createdDate?: string | null;
	/** The date/time when this record was last modified. */
	modifiedDate?: string | null;
	/** Name or ISO 3166 code identifying the country. This field supports many different country identifiers: * Two character ISO 3166 codes * Three character ISO 3166 codes * Fully spelled out names of the country in ISO supported languages * Common alternative spellings for many countries For a full… */
	country?: string | null;
	/** ISO 3166 code identifying the region within the country. Two and three character ISO 3166 region codes. This is a required field if the country is US or CA. For other countries, this is an optional field. For a full list of all supported codes, please see the Definitions API `ListRegions`. */
	region?: string | null;
	/** ISO 3166 code of the region, as recorded by CertCapture for the region in the `region` field. This value is set automatically and cannot be specified when creating or updating a customer. */
	isoCode?: string | null;
	/** True if this customer record is specifically used for bill-to purposes. */
	isBill?: boolean | null;
	/** True if this customer record is specifically used for ship-to purposes. */
	isShip?: boolean | null;
	/** For customers in the United States, this field is the federal taxpayer ID number. For businesses, this is a Federal Employer Identification Number. For individuals, this will be a Social Security Number. */
	taxpayerIdNumber?: string | null;
	/** A list of exemption certficates that apply to this customer. You can fetch this data by specifying `$include=certificates` when calling a customer fetch API. */
	certificates?: Array<AvalaraCertificateModel> | null;
	/** A list of custom fields defined on this customer. For more information about custom fields, see the [Avalara Help Center article about custom fields](https://help.avalara.com/0021_Avalara_CertCapture/All_About_CertCapture/Edit_or_Remove_Details_about_Customers). */
	customFields?: Array<AvalaraCustomFieldModel> | null;
	/** A list of exposure zones where you do business with this customer. To keep track of certificates that are needed for each customer, set this value to a list of all exposure zones where you sell products to this customer. You can find a list of exposure zones by calling `ListExposureZones`. This… */
	exposureZones?: Array<AvalaraExposureZoneModel> | null;
	/** A list of bill-to customer records that are connected to this ship-to customer. Customer records represent businesses or individuals who can provide exemption certificates. Some customers may have certificates that are linked to their shipping address or their billing address. To group these… */
	billTos?: Array<AvalaraCustomerModel> | null;
	/** A list of ship-to customer records that are connected to this bill-to customer. Customer records represent businesses or individuals who can provide exemption certificates. Some customers may have certificates that are linked to their shipping address or their billing address. To group these… */
	shipTos?: Array<AvalaraCustomerModel> | null;
	/** A list of attributes that apply to this customer. You can fetch this data by specifying `$include=attributes` when calling a customer fetch API. */
	attributes?: Array<AvalaraCustomerAttributeModel> | null;
	/** A list of active certificates with exemption reasons. */
	activeCertificates?: Array<AvalaraActiveCertificateModel> | null;
	/** A list of field update histories for this customer. */
	histories?: Array<AvalaraHistoryModel> | null;
	/** A list of logs for this customer. */
	logs?: Array<AvalaraCertificateLogModel> | null;
	/** A list of states where this customer ships to. */
	shipToStates?: Array<AvalaraStateModel> | null;
};

export type AvalaraVendorModelFetchResult = {
	'@recordsetCount'?: number | null;
	value?: Array<AvalaraVendorModel> | null;
	'@nextLink'?: string | null;
	pageKey?: string | null;
};

export type AvalaraOperationInputs = {
	'accounts.audit': {
		/** The ID of the account you wish to audit. */
		id: number;
		/** The start datetime of audit history you with to retrieve, e.g. "2018-06-08T17:00:00Z". Defaults to the past 15 minutes. */
		start?: string;
		/** The end datetime of audit history you with to retrieve, e.g. "2018-06-08T17:15:00Z. Defaults to the current time. Maximum of an hour after the start time. */
		end?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
	};
	'accounts.deleteLicenseKey': {
		/** The ID of the account you wish to update. */
		id: number;
		/** The license key name you wish to update. */
		licensekeyname: string;
	};
	'accounts.get': {
		/** The ID of the account to retrieve */
		id: number;
		/** A comma separated list of special fetch options */
		include?: string;
	};
	'accounts.getConfiguration': {
		id: number;
	};
	'accounts.getLicenseKey': {
		/** The ID of the account to retrieve */
		id: number;
		/** The license key name to be retrieved */
		licensekeyname: string;
	};
	'accounts.list': {
		/** A comma separated list of objects to fetch underneath this account. Any object with a URL path underneath this account can be fetched by specifying its name. */
		include?: string;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* subscriptions, users */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'accounts.listLicenseKeys': {
		/** The ID of the account to retrieve */
		id: number;
	};
	'accounts.listManagedReturnsAccounts': Record<string, never>;
	'accounts.setConfiguration': {
		id: number;
		items: Array<AvalaraAccountConfigurationModelInput>;
	};
	'addresses.resolve': {
		/** Line 1 */
		line1?: string;
		/** Line 2 */
		line2?: string;
		/** Line 3 */
		line3?: string;
		/** City */
		city?: string;
		/** State / Province / Region */
		region?: string;
		/** Postal Code / Zip Code */
		postalCode?: string;
		/** Two character ISO 3166 Country Code (see /api/v2/definitions/countries for a full list) */
		country?: string;
		/** selectable text case for address validation */
		textCase?: 'Default' | 'Upper' | 'Mixed';
	};
	'addresses.resolveMany': {
		/** First line of the street address */
		line1?: string;
		/** Specify the text case for the validated address result. If not specified, will return uppercase. */
		textCase?: 'Default' | 'Upper' | 'Mixed';
		/** Second line of the street address */
		line2?: string;
		/** Third line of the street address */
		line3?: string;
		/** City component of the address */
		city?: string;
		/** Name or ISO 3166 code identifying the region within the country. This field supports many different region identifiers: * Two and three character ISO 3166 region codes * Fully spelled out names of the region in ISO supported languages * Common alternative spellings for many regions For a full… */
		region?: string;
		/** Name or ISO 3166 code identifying the country. This field supports many different country identifiers: * Two character ISO 3166 codes * Three character ISO 3166 codes * Fully spelled out names of the country in ISO supported languages * Common alternative spellings for many countries For a full… */
		country?: string;
		/** Postal Code / Zip Code component of the address. */
		postalCode?: string;
		/** Geospatial latitude measurement, in Decimal Degrees floating point format. */
		latitude?: number;
		/** Geospatial longitude measurement, in Decimal Degrees floating point format. */
		longitude?: number;
	};
	'apConfigSettings.create': {
		/** The ID of the company that owns this AP Config Setting object */
		companyid: number;
		/** The Amount Threshold To Ignore Transaction */
		amount?: number;
		/** The Amount Threshold To Mark Transaction For Manual Review */
		amountToMarkForReview?: number;
		/** Ignore threshold when Vendor Charged Tax is zero */
		ignoreThresholdWhenVCTZero?: boolean;
		/** The Variance For Ignore */
		varianceForIgnore?: number;
		/** The Variance For Accrue */
		varianceForAccrue?: number;
		/** The Variance Percent */
		variancePercent?: number;
		/** The Ap Config Tolerance Type BATCH or REALTIME */
		apConfigToleranceType?: 'RealTime' | 'Batch';
		/** Pay Billed Do Not Accrue */
		payAsBilledNoAccrual?: number;
		/** Pay Billed Accrue */
		payAsBilledAccrueUndercharge?: number;
		/** ShortPay Items UnderCharge */
		shortPayItemsAccrueUndercharge?: number;
		/** Review UnderCharge */
		markForReviewUndercharge?: number;
		/** Reject UnderCharge */
		rejectUndercharge?: number;
		/** Pay As BilledOvercharge */
		payAsBilledOvercharge?: number;
		/** Short Pay Avalara CalculatedTax */
		shortPayAvalaraCalculated?: number;
		/** Short Pay Items */
		shortPayItemsAccrueOvercharge?: number;
		/** Review OverCharge */
		markForReviewOvercharge?: number;
		/** Reject OverCharge */
		rejectOvercharge?: number;
		/** Is Active */
		isActive?: boolean;
	};
	'apConfigSettings.get': {
		/** The ID of the company that defined this rule */
		companyid: number;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* meta, amount, amountToMarkForReview, ignoreThresholdWhenVCTZero, varianceForIgnore,… */
		filter?: string;
		/** A comma separated list of additional data to retrieve. */
		include?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'apConfigSettings.list': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* meta, amount, amountToMarkForReview, ignoreThresholdWhenVCTZero, varianceForIgnore,… */
		filter?: string;
		/** A comma separated list of additional data to retrieve. */
		include?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'apConfigSettings.update': {
		/** The ID of the company that owns this AP config setting object */
		companyid: number;
		/** The Amount Threshold To Ignore Transaction */
		amount?: number;
		/** The Amount Threshold To Mark Transaction For Manual Review */
		amountToMarkForReview?: number;
		/** Ignore threshold when Vendor Charged Tax is zero */
		ignoreThresholdWhenVCTZero?: boolean;
		/** The Variance For Ignore */
		varianceForIgnore?: number;
		/** The Variance For Accrue */
		varianceForAccrue?: number;
		/** The Variance Percent */
		variancePercent?: number;
		/** The Ap Config Tolerance Type BATCH or REALTIME */
		apConfigToleranceType?: 'RealTime' | 'Batch';
		/** Pay Billed Do Not Accrue */
		payAsBilledNoAccrual?: number;
		/** Pay Billed Accrue */
		payAsBilledAccrueUndercharge?: number;
		/** ShortPay Items UnderCharge */
		shortPayItemsAccrueUndercharge?: number;
		/** Review UnderCharge */
		markForReviewUndercharge?: number;
		/** Reject UnderCharge */
		rejectUndercharge?: number;
		/** Pay As BilledOvercharge */
		payAsBilledOvercharge?: number;
		/** Short Pay Avalara CalculatedTax */
		shortPayAvalaraCalculated?: number;
		/** Short Pay Items */
		shortPayItemsAccrueOvercharge?: number;
		/** Review OverCharge */
		markForReviewOvercharge?: number;
		/** Reject OverCharge */
		rejectOvercharge?: number;
		/** Is Active */
		isActive?: boolean;
	};
	'avaFileForms.get': {
		/** The primary key of this AvaFileForm */
		id: number;
	};
	'avaFileForms.list': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* outletTypeId */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'batches.cancel': {
		/** The ID of the company that owns this batch. */
		companyId: number;
		/** The ID of the batch to cancel. */
		id: number;
	};
	'batches.create': {
		/** The ID of the company that owns this batch. */
		companyId: number;
		items: Array<AvalaraBatchModelInput>;
	};
	'batches.createAdvancedRules': {
		/** The ID of the company that owns this batch. */
		companyId: number;
		/** The user-friendly readable name for this batch. */
		name: string;
		/** Flag to try updating existing rules instead of just append */
		replaceExisting?: boolean;
		/** Any optional flags provided for this batch */
		options?: string;
		/** List of rule executions to import */
		executions: Array<AvalaraAdvancedRuleExecutionModelInput>;
	};
	'batches.createCustomRules': {
		/** The ID of the company that owns this batch. */
		companyId: number;
		/** The user-friendly readable name for this batch. Optional - when omitted it is derived from Avalara.AvaTax.AccountServices.Models.v2.CreateCustomRulesBatchRequestModel.kind and Avalara.AvaTax.AccountServices.Models.v2.CreateCustomRulesBatchRequestModel.exportedAt. */
		name?: string;
		/** The kind of export this payload represents (e.g. "CustomRulesExport"). */
		kind?: string;
		/** The schema version of the export payload. */
		schemaVersion?: string;
		/** The UTC timestamp when the source rules were exported. */
		exportedAt?: string;
		exportedBy?: AvalaraCustomRuleExportUserInput;
		/** The account the rules were exported from. */
		sourceAccountId?: number;
		/** The company the rules were exported from. */
		sourceCompanyId?: number;
		/** The overall filter used to produce the export, if any. */
		filter?: string;
		/** The tax-rule-specific filter used to produce the export, if any. */
		taxRuleFilter?: string;
		/** The advanced-rule-specific filter used to produce the export, if any. */
		advancedRuleFilter?: string;
		/** The custom-rule-specific filter used to produce the export, if any. */
		customRuleFilter?: string;
		/** The order-by clause used to produce the export, if any. */
		orderBy?: string;
		/** The page size used when producing the export. */
		top?: number;
		/** The number of records skipped when producing the export. */
		skip?: number;
		/** The total number of rules contained in this payload. */
		totalCount?: number;
		/** The number of traditional tax rules contained in this payload. */
		taxRuleCount?: number;
		/** The number of custom rules contained in this payload. */
		customRuleCount?: number;
		/** The number of advanced rules contained in this payload. */
		advancedRuleCount?: number;
		/** The traditional tax rules to import. Stored verbatim so downstream processing receives the exact exported shape. */
		taxRules?: Array<AvalaraTaxRuleModelInput>;
		/** The custom (graph-based) rules to import. Stored verbatim so downstream processing receives the exact exported shape. */
		customRules?: Array<AvalaraCustomRuleInputModelInput>;
		/** The advanced rules to import. Stored verbatim so downstream processing receives the exact exported shape. */
		advancedRules?: Array<AvalaraAdvancedRuleExecutionModelInput>;
	};
	'batches.createItemImport': {
		/** The ID of the company that owns this batch. */
		companyId: number;
		/** The user-friendly readable name for this batch */
		name: string;
		/** List of items to import */
		items: Array<AvalaraItemModelInput>;
	};
	'batches.createTransaction': {
		/** The ID of the company that owns this batch. */
		companyId: number;
		/** The user-friendly readable name for this batch. */
		name: string;
		/** The list of transactions contained in this batch. */
		transactions: Array<AvalaraTransactionBatchItemModelInput>;
		/** Any optional flags provided for this batch */
		options?: string;
		/** Skips upload-time transaction type, company code existence, and nested model validation when true. The transactions are instead validated individually while BatchV2 processes the batch, and transaction validation failures are written to the batch error file. This only defers validation.… */
		skipTransactionValidation?: boolean;
	};
	'batches.download': {
		/** The ID of the company that owns this batch */
		companyId: number;
		/** The ID of the batch object */
		batchId: number;
		/** The primary key of this batch file object */
		id: number;
	};
	'batches.get': {
		/** The ID of the company that owns this batch */
		companyId: number;
		/** The primary key of this batch */
		id: number;
	};
	'batches.list': {
		/** The ID of the company that owns these batches */
		companyId: number;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* files */
		filter?: string;
		/** A comma separated list of additional data to retrieve. */
		include?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'batches.listAll': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* files */
		filter?: string;
		/** A comma separated list of additional data to retrieve. */
		include?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'certExpressInvites.create': {
		/** The unique ID number of the company that will record certificates */
		companyId: number;
		/** The number of the customer where the request is sent to */
		customerCode: string;
		items: Array<AvalaraCreateCertExpressInvitationModelInput>;
	};
	'certExpressInvites.get': {
		/** The unique ID number of the company that issued this invitation */
		companyId: number;
		/** The number of the customer where the request is sent to */
		customerCode: string;
		/** The unique ID number of this CertExpress invitation */
		id: number;
		/** OPTIONAL: A comma separated list of special fetch options. No options are defined at this time. */
		include?: string;
	};
	'certExpressInvites.list': {
		/** The unique ID number of the company that issued this invitation */
		companyId: number;
		/** OPTIONAL: A comma separated list of special fetch options. No options are defined at this time. */
		include?: string;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* companyId, customer, coverLetter, exposureZones, exemptReasons, requestLink */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'certificates.create': {
		/** The ID number of the company recording this certificate */
		companyId: number;
		/** If set to true, the certificate will bypass the human verification process. */
		preValidatedExemptionReason?: boolean;
		items: Array<AvalaraCertificateModelInput>;
	};
	'certificates.delete': {
		/** The unique ID number of the company that recorded this certificate */
		companyId: number;
		/** The unique ID number of this certificate */
		id: number;
	};
	'certificates.deleteCustomFields': {
		/** The unique ID number of the company that recorded this certificate */
		companyId: number;
		/** The unique ID number of this certificate */
		id: number;
		items?: Array<AvalaraDeleteCustomFieldsInput>;
	};
	'certificates.deletePoNumbers': {
		/** The unique ID number of the company that recorded this certificate */
		companyId: number;
		/** The unique ID number of this certificate */
		id: number;
		items: Array<AvalaraDeletePoNumberModelInput>;
	};
	'certificates.downloadImage': {
		/** The unique ID number of the company that recorded this certificate */
		companyId: number;
		/** The unique ID number of this certificate */
		id: number;
		/** If you choose `$type`=`Jpeg`, you must specify which page number to retrieve. */
		page?: number;
		/** The data format in which to retrieve the certificate image */
		type?: 'Pdf' | 'Jpeg';
	};
	'certificates.get': {
		/** The ID number of the company that recorded this certificate */
		companyId: number;
		/** The unique ID number of this certificate */
		id: number;
		/** OPTIONAL: A comma separated list of special fetch options. You can specify one or more of the following: * customers - Retrieves the list of customers linked to the certificate. * po_numbers - Retrieves all PO numbers tied to the certificate. * attributes - Retrieves all attributes applied to… */
		include?: string;
	};
	'certificates.getSetup': {
		/** The company ID to check */
		companyId: number;
	};
	'certificates.linkAttributes': {
		/** The unique ID number of the company that recorded this certificate */
		companyId: number;
		/** The unique ID number of this certificate */
		id: number;
		items: Array<AvalaraCertificateAttributeModelInput>;
	};
	'certificates.linkCustomers': {
		/** The unique ID number of the company that recorded this certificate */
		companyId: number;
		/** The unique ID number of this certificate */
		id: number;
		/** An array of customerCodes that are exempted by this certificate */
		customers?: Array<string>;
	};
	'certificates.list': {
		/** The ID number of the company to search */
		companyId: number;
		/** OPTIONAL: A comma separated list of special fetch options. You can specify one or more of the following: * customers - Retrieves the list of customers linked to the certificate. * po_numbers - Retrieves all PO numbers tied to the certificate. * attributes - Retrieves all attributes applied to… */
		include?: string;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* originalFilename, exemptionNumber, jurisdictions, productExemptionCategories, ecmsId,… */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'certificates.listAttributes': {
		/** The unique ID number of the company that recorded this certificate */
		companyId: number;
		/** The unique ID number of this certificate */
		id: number;
	};
	'certificates.listCustomFields': {
		/** The unique ID number of the company that recorded this certificate */
		companyId: number;
		/** The unique ID number of this certificate */
		id: number;
	};
	'certificates.listCustomers': {
		/** The unique ID number of the company that recorded this certificate */
		companyId: number;
		/** The unique ID number of this certificate */
		id: number;
		/** OPTIONAL: A comma separated list of special fetch options. No options are currently available when fetching customers. */
		include?: string;
	};
	'certificates.listExemptionMatrix': {
		/** The ID number of the company */
		companyId: number;
		/** Required. The ID number of the exposure zone. */
		exposureZoneId?: number;
		/** Optional. The ID number of an exempt reason. Omit to return every exempt reason configured for the exposure zone. */
		exemptReasonId?: number;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
	};
	'certificates.listLocalExemptJurisdictions': {
		/** The ID number of the company */
		companyId: number;
		/** Required. The exposure zone name used to filter valid jurisdictions (e.g., "California"). */
		exposureZone: string;
		/** Required. The exemption tax code used to filter valid jurisdictions (e.g., "RESALE"). */
		taxCode: string;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* region, country, customerUsageType */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'certificates.listTaxTypes': {
		/** The ID number of the company */
		companyId: number;
		/** Required. ISO-2 country code used to filter the tax-type hierarchy (e.g., "US"). */
		country: string;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* taxTypeId, country, taxSubTypeDetails */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'certificates.requestSetup': {
		companyId: number;
	};
	'certificates.unlinkAttributes': {
		/** The unique ID number of the company that recorded this certificate */
		companyId: number;
		/** The unique ID number of this certificate */
		id: number;
		items: Array<AvalaraCertificateAttributeModelInput>;
	};
	'certificates.unlinkCustomers': {
		/** The unique ID number of the company that recorded this certificate */
		companyId: number;
		/** The unique ID number of this certificate */
		id: number;
		/** An array of customerCodes that are exempted by this certificate */
		customers?: Array<string>;
	};
	'certificates.update': {
		/** The ID number of the company that recorded this certificate */
		companyId: number;
		/** The unique ID number of this certificate */
		id: number;
		/** The date when this certificate was signed. */
		signedDate: string;
		/** Expiration date when this certificate will no longer be valid. */
		expirationDate?: string;
		/** File name for the image of this certificate. When creating a certificate, if you do not upload a PDF or JPG image, you must specify the filename of the certificate as it is tracked in your repository. To create a certificate, you must provide one of the following fields: either a `filename`, a… */
		filename?: string;
		/** True if this certificate is marked as valid. A valid certificate can be considered for exemption purposes. When a certificate is marked invalid, it will no longer be considered when calculating exemption for a customer. */
		valid?: boolean;
		/** If this certificate provides exemption from transactional taxes, what percentage of the transaction is considered exempt? For a fully exempt certificate, this percentage should be 100. */
		exemptPercentage?: number;
		/** Indicates the tax number passed in for the certificate. */
		exemptionNumber?: string;
		validatedExemptionReason?: AvalaraExemptionReasonModelInput;
		exemptionReason: AvalaraExemptionReasonModelInput;
		/** The date/time when this record was last modified. */
		modifiedDate?: string;
		/** The tax number type for the certificate. For example, `FEIN`, `Social Security Number`, or `Employer Identification Number`. */
		taxNumberType?: string;
		/** Description of business for the certificate. For example, `Retail trade`, `Professional services`, or `Construction`. */
		businessNumberType?: string;
		/** A list of customers to which this certificate applies. You can fetch this data by specifying `$include=customers` when calling a certificate fetch API. */
		customers?: Array<AvalaraCustomerModelInput>;
		/** A list of purchase order numbers that are valid for use with this certificate. If this certificate is applicable for all purchase order numbers, this field will be empty. You can fetch this data by specifying `$include=po_numbers` when calling a certificate fetch API. */
		poNumbers?: Array<AvalaraPoNumberModelInput>;
		exposureZone: AvalaraExposureZoneModelInput;
		/** A list of jurisdictions associated with this certificate, indicating the tax authority regions where the certificate applies. A certificate can have one or more jurisdictions. You can fetch this data by specifying `$include=jurisdictions` when calling a certificate fetch API. This collection… */
		jurisdictions?: Array<AvalaraCertificateJurisdictionModelInput>;
		/** A list of certificate attributes that apply to this certificate. You can fetch this data by specifying `$include=attributes` when calling a certificate fetch API. */
		attributes?: Array<AvalaraCertificateAttributeModelInput>;
		/** A list of update histories for this certificate. You can fetch this data by specifying `$include=histories` when calling a certificate fetch API. */
		histories?: Array<AvalaraHistoryModelInput>;
		/** The jobs (and their phases / tasks) associated with this certificate. On POST / PUT: supply the `id` of each existing job — and optionally nested phase / task `id`s — to link them to this certificate. All other fields on each entry (`name`, `jobNumber`, `isExplicit`, etc.) are server-computed… */
		jobs?: Array<AvalaraCertificateJobModelInput>;
		/** A list of logs for this certificate. You can fetch this data by specifying `$include=logs` when calling a certificate fetch API. */
		logs?: Array<AvalaraCertificateLogModelInput>;
		/** For a certificate with an invalid status, this lists the reasons why the certificate is invalid. You can fetch this data by specifying `$include=invalid_reasons` when calling a certificate fetch API. */
		invalidReasons?: Array<AvalaraCertificateInvalidReasonModelInput>;
		/** A list of custom defined fields for this certificate. You can fetch this data by specifying `$include=custom_fields` when calling a certificate fetch API. */
		customFields?: Array<AvalaraCustomFieldModelInput>;
		/** The product exemption categories this certificate is limited to. When this list is not empty, the certificate is only exempt for transaction lines whose tax code belongs to one of these categories. An empty list means the certificate is not limited to any category. You can fetch this data by… */
		productExemptionCategories?: Array<AvalaraCertificateProductExemptionCategoryModelInput>;
		/** The unique ID number of current AvaTax Exemption Certificate that refers this certificate. */
		ecmsId?: number;
		/** The status of current AvaTax Exemption Certificate that refers to this certificate. */
		ecmsStatus?: string;
		/** This field is available for input only. To retrieve the image after creation, use the `DownloadCertificateImage` API. When creating a certificate, you may optionally provide a PDF image in Base64 URLEncoded format. PDFs are automatically parsed into individual page JPG images and can be… */
		pdf?: string;
		/** This field is available for input only. To retrieve the image after creation, use the `DownloadCertificateImage` API. When creating a certificate, you may optionally provide a list of JPG images, one per page, in Base64 URLEncoded format. These JPG images are automatically combined into a single… */
		pages?: Array<string>;
	};
	'certificates.updateCustomFields': {
		/** The unique ID number of the company that recorded this certificate */
		companyId: number;
		/** The unique ID number of this certificate */
		id: number;
		/** List of UpdateCustomFields */
		customFields?: Array<AvalaraUpdateCustomFieldsInput>;
	};
	'certificates.uploadImage': {
		/** The unique ID number of the company that recorded this certificate */
		companyId: number;
		/** The unique ID number of this certificate */
		id: number;
		/** The exemption certificate file you wanted to upload. Accepted formats are: PDF, JPEG, TIFF, PNG. */
		file: FileInput;
	};
	'clerk.listLocations': {
		/** The unique identifier of the account whose locations are being requested. */
		accountId: number;
		/** OPTIONAL: A comma separated list of special fetch options. You can specify one or more of the following: */
		include?: string;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* id */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'communicationCertificates.get': {
		/** The ID number of the company to search */
		companyId: number;
		/** The ID number of the certificate to search */
		certificateId: number;
	};
	'communicationCertificates.list': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* EffectiveDate, ExpirationDate, TaxNumber, Exemptions */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
		/** The ID number of the company to search */
		companyId: number;
	};
	'companies.certifyIntegration': {
		/** The ID of the company to check if its integration is certified. */
		id: number;
	};
	'companies.changeFilingStatus': {
		id: number;
		/** Indicates the filing status you are requesting for this company */
		requestedStatus?:
			| 'NotConfiguredForCompliance'
			| 'NotYetFiling'
			| 'FilingRequested'
			| 'FirstFiling'
			| 'Active'
			| 'NoReporting'
			| 'Inactive';
	};
	'companies.create': {
		items: Array<AvalaraCompanyModelInput>;
	};
	'companies.createFundingRequest': {
		/** The unique identifier of the company */
		id: number;
		/** The company's business unit */
		businessUnit?: 'Returns' | 'Lodging' | 'Telecom';
		/** The company's subscription type */
		subscriptionType?:
			| 'Mrs'
			| 'AvaComms'
			| 'AvaHospitality'
			| 'AvaLodging'
			| 'MRSComplianceManager'
			| 'AMRA'
			| 'MRSPremium'
			| 'MRSPremier';
		/** Set this value to true to request an email to the recipient */
		requestEmail?: boolean;
		/** If you have requested an email for funding setup, this is the recipient who will receive an email inviting them to setup funding configuration for Avalara Managed Returns. The recipient can then click on a link in the email and setup funding configuration for this company. */
		fundingEmailRecipient: string;
		/** Set this value to true to request an HTML-based funding widget that can be embedded within an existing user interface. A user can then interact with the HTML-based funding widget to set up funding information for the company. */
		requestWidget?: boolean;
		/** Currency */
		currency?: string;
		/** AgreementType */
		agreementType?: string;
	};
	'companies.createParameters': {
		/** The ID of the company that owns this company parameter. */
		companyId: number;
		items: Array<AvalaraCompanyParameterDetailModelInput>;
	};
	'companies.createVatNumbers': {
		/** The ID of the company that owns these VAT numbers */
		companyId: number;
		items: Array<AvalaraCustomerVatNumberModelInput>;
	};
	'companies.delete': {
		/** The ID of the company you wish to delete. */
		id: number;
	};
	'companies.deleteParameter': {
		/** The company id */
		companyId: number;
		/** The parameter id */
		id: number;
	};
	'companies.deleteVatNumber': {
		/** The ID of the company that owns this VAT number */
		companyId: number;
		/** The unique ID of the VAT number record to delete */
		id: number;
	};
	'companies.get': {
		/** The ID of the company to retrieve. */
		id: number;
		/** OPTIONAL: A comma separated list of special fetch options. * Child objects - Specify one or more of the following to retrieve objects related to each company: "Contacts", "FilingCalendars", "Items", "Locations", "Nexus", "TaxCodes", "NonReportingChildren" or "TaxRules". * Deleted objects -… */
		include?: string;
	};
	'companies.getConfiguration': {
		id: number;
	};
	'companies.getFilingStatus': {
		id: number;
	};
	'companies.getFundingConfiguration': {
		/** The unique identifier of the company */
		companyId: number;
	};
	'companies.getParameterDetail': {
		companyId: number;
		id: number;
	};
	'companies.getVatNumber': {
		/** The ID of the company that owns this VAT number */
		companyId: number;
		/** The unique ID of the VAT number record */
		id: number;
	};
	'companies.initialize': {
		/** Company Name */
		name: string;
		/** Company Code - used to distinguish between companies within your accounting system */
		companyCode?: string;
		/** Vat Registration Id - leave blank if not known. */
		vatRegistrationId?: string;
		/** United States Taxpayer ID number, usually your Employer Identification Number if you are a business or your Social Security Number if you are an individual. This value is required if the address provided is inside the US and if you subscribed to the Avalara Managed Returns or SST Certified… */
		taxpayerIdNumber?: string;
		/** Set this field to true if the taxPayerIdNumber is a FEIN. */
		isFein?: boolean;
		/** Address Line1 */
		line1: string;
		/** Line2 */
		line2?: string;
		/** Line3 */
		line3?: string;
		/** City */
		city: string;
		/** Name or ISO 3166 code identifying the region within the country. This field supports many different region identifiers: * Two and three character ISO 3166 region codes * Fully spelled out names of the region in ISO supported languages * Common alternative spellings for many regions For a full… */
		region: string;
		/** Postal Code */
		postalCode: string;
		/** Name or ISO 3166 code identifying the country. This field supports many different country identifiers: * Two character ISO 3166 codes * Three character ISO 3166 codes * Fully spelled out names of the country in ISO supported languages * Common alternative spellings for many countries For a full… */
		country: string;
		/** First Name */
		firstName: string;
		/** Last Name */
		lastName: string;
		/** Title */
		title?: string;
		/** Email */
		email: string;
		/** Phone Number */
		phoneNumber: string;
		/** Mobile Number */
		mobileNumber?: string;
		/** Fax Number */
		faxNumber?: string;
		/** Parent Company ID */
		parentCompanyId?: number;
	};
	'companies.list': {
		/** A comma separated list of objects to fetch underneath this company. Any object with a URL path underneath this company can be fetched by specifying its name. */
		include?: string;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* IsFein, contacts, items, locations, nexus, settings, taxCodes, taxRules, upcs,… */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'companies.listAchEntryDetails': {
		/** The unique identifier of the company */
		id: number;
		/** The period year */
		periodyear: number;
		/** The period month */
		periodmonth: number;
	};
	'companies.listCustomersAndSuppliers': {
		/** Company Id */
		companyId: number;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* CustomerId, CompanyId, CustomerTypeId, CustomerSupplierCountryParamId, Country, IsEstablished,… */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'companies.listFundingConfigurations': {
		/** The unique identifier of the company */
		companyId: number;
		/** The currency of the funding. USD and CAD are the only valid currencies */
		currency?: string;
	};
	'companies.listFundingRequests': {
		/** The unique identifier of the company */
		id: number;
	};
	'companies.listManagedReturnsCompanies': Record<string, never>;
	'companies.listParameterDetails': {
		/** The company id */
		companyId: number;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* name, unit */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'companies.listVatNumbers': {
		/** The ID of the company */
		companyId: number;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/). */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'companies.setConfiguration': {
		id: number;
		items: Array<AvalaraCompanyConfigurationModelInput>;
	};
	'companies.update': {
		/** The ID of the company you wish to update. */
		id: number;
		/** The unique ID number of the account this company belongs to. */
		accountId: number;
		/** If this company is fully owned by another company, this is the unique identity of the parent company. */
		parentCompanyId?: number;
		/** If this company files Streamlined Sales Tax, this is the PID of this company as defined by the Streamlined Sales Tax governing board. */
		sstPid?: string;
		/** A unique code that references this company within your account. */
		companyCode?: string;
		/** The name of this company, as shown to customers. */
		name: string;
		/** This flag is true if this company is the default company for this account. Only one company may be set as the default. */
		isDefault?: boolean;
		/** If set, this is the unique ID number of the default location for this company. */
		defaultLocationId?: number;
		/** This flag indicates whether tax activity can occur for this company. Set this flag to true to permit the company to process transactions. */
		isActive?: boolean;
		/** For United States companies, this field contains your Taxpayer Identification Number. This is a nine digit number that is usually called an EIN for an Employer Identification Number if this company is a corporation, or SSN for a Social Security Number if this company is a person. This value is… */
		taxpayerIdNumber?: string;
		/** Set this field to true if the taxPayerIdNumber is a FEIN. */
		isFein?: boolean;
		/** Set this flag to true to give this company its own unique tax profile. If this flag is true, this company will have its own Nexus, TaxRule, TaxCode, and Item definitions. If this flag is false, this company will inherit all profile values from its parent. */
		hasProfile?: boolean;
		/** Set this flag to true if this company must file its own tax returns. For users who have Returns enabled, this flag turns on monthly Worksheet generation for the company. */
		isReportingEntity?: boolean;
		/** If this company participates in Streamlined Sales Tax, this is the date when the company joined the SST program. */
		sstEffectiveDate?: string;
		/** The two character ISO-3166 country code of the default country for this company. */
		defaultCountry: string;
		/** This is the three character ISO-4217 currency code of the default currency used by this company. */
		baseCurrencyCode?: string;
		/** Indicates whether this company prefers to round amounts at the document level or line level. */
		roundingLevelId?: 'Line' | 'Document';
		/** Set this value to true to receive warnings in API calls via SOAP. */
		warningsEnabled?: boolean;
		/** Set this flag to true to indicate that this company is a test company. If you have Returns enabled, Test companies will not file tax returns and can be used for validation purposes. */
		isTest?: boolean;
		/** Used to apply tax detail dependency at a jurisdiction level. */
		taxDependencyLevelId?: 'Document' | 'State' | 'TaxRegion' | 'Address';
		/** Set this value to true to indicate that you are still working to finish configuring this company. While this value is true, no tax reporting will occur and the company will not be usable for transactions. */
		inProgress?: boolean;
		/** Business Identification No */
		businessIdentificationNo?: string;
		/** Optional: A list of contacts defined for this company. To fetch this list, add the query string `?$include=Contacts` to your URL. When calling `CreateCompany`, you may provide a list of objects in this element and they will be created alongside the company. The `UpdateCompany` API does not… */
		contacts?: Array<AvalaraContactModelInput>;
		/** Optional: A list of items defined for this company. To fetch this list, add the query string `?$include=Items` to your URL. When calling `CreateCompany`, you may provide a list of objects in this element and they will be created alongside the company. The `UpdateCompany` API does not permit… */
		items?: Array<AvalaraItemModelInput>;
		/** Optional: A list of locations defined for this company. To fetch this list, add the query string `?$include=Locations` to your URL. When calling `CreateCompany`, you may provide a list of objects in this element and they will be created alongside the company. The `UpdateCompany` API does not… */
		locations?: Array<AvalaraLocationModelInput>;
		/** Optional: A list of nexus defined for this company. To fetch this list, add the query string `?$include=Nexus` to your URL. When calling `CreateCompany`, you may provide a list of objects in this element and they will be created alongside the company. The `UpdateCompany` API does not permit… */
		nexus?: Array<AvalaraNexusModelInput>;
		/** Optional: A list of settings defined for this company. To fetch this list, add the query string `?$include=Settings` to your URL. When calling `CreateCompany`, you may provide a list of objects in this element and they will be created alongside the company. The `UpdateCompany` API does not… */
		settings?: Array<AvalaraSettingModelInput>;
		/** Optional: A list of tax codes defined for this company. To fetch this list, add the query string `?$include=TaxCodes` to your URL. When calling `CreateCompany`, you may provide a list of objects in this element and they will be created alongside the company. The `UpdateCompany` API does not… */
		taxCodes?: Array<AvalaraTaxCodeModelInput>;
		/** Optional: A list of tax rules defined for this company. To fetch this list, add the query string `?$include=TaxRules` to your URL. When calling `CreateCompany`, you may provide a list of objects in this element and they will be created alongside the company. The `UpdateCompany` API does not… */
		taxRules?: Array<AvalaraTaxRuleModelInput>;
		/** Optional: A list of UPCs defined for this company. To fetch this list, add the query string `?$include=UPCs` to your URL. When calling `CreateCompany`, you may provide a list of objects in this element and they will be created alongside the company. The `UpdateCompany` API does not permit… */
		upcs?: Array<AvalaraUPCModelInput>;
		/** The unique identifier of the mini-one-stop-shop used for Value Added Tax (VAT) processing. */
		mossId?: string;
		/** The country code of the mini-one-stop-shop used for Value Added Tax (VAT) processing. */
		mossCountry?: string;
		/** A boolean flag to identify if the company is deleted */
		isDeleted?: boolean;
		/** A boolean flag to identify if the company saves advanced rules after calculation. */
		isAdvSave?: boolean;
		/** The url of the company. */
		companyUrl?: string;
		/** The description of the company. */
		companyDescription?: string;
	};
	'companies.updateParameterDetail': {
		/** The company id. */
		companyId: number;
		/** The company parameter id */
		id: number;
		/** The parameter's name */
		name: string;
		/** The value of the parameter */
		value: string;
		/** The unit of measurement code for the parameter */
		unit?: string;
	};
	'companies.updateVatNumber': {
		/** The ID of the company that owns this VAT number */
		companyId: number;
		/** The unique ID of the VAT number record to update */
		id: number;
		/** VAT identification number */
		vatNumber: string;
		/** User input business/company name */
		businessName?: string;
		/** ISO 2-character country code */
		country: string;
	};
	'companies.validateVatNumber': {
		/** The ID of the company on whose behalf the validation is performed */
		companyId: number;
		/** VAT identification number */
		vatNumber: string;
		/** User input business/company name */
		businessName?: string;
		/** ISO 2-character country code */
		country: string;
	};
	'compliance.listJurisdictionNames': {
		/** The two-character ISO-3166 code for the country. */
		country: string;
		/** The two or three character region code for the region. */
		region: string;
		/** Used to limit the jurisnames returned. */
		effectiveDate?: string;
		/** Used to limit the jurisnames returned. */
		endDate?: string;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/). */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'compliance.listRateOptions': {
		/** The two-character ISO-3166 code for the country. */
		country: string;
		/** The two or three character region code for the region. */
		region: string;
		/** Used to limit the jurisdictions or rates returned. */
		effectiveDate?: string;
		/** Used to limit the jurisdictions or rates returned. */
		endDate?: string;
		/** Aggregation method used. */
		aggregationOption?:
			| 'NoStackAggregation'
			| 'FullStackAggregation'
			| 'AggregateStateAndCounty'
			| 'AggregateCityAndCounty';
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* taxRegionId, taxTypeCodeName, taxSubTypeCode, taxSubTypeCodeName, rateTypeCodeName,… */
		filter?: string;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'compliance.listStateConfigs': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* effDate, endDate, hasBoundary, hasRates, isLocalAdmin, isLocalNexus, isSerState,… */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'compliance.listStateReportingCodes': {
		/** The two-character ISO-3166 code for the country. */
		country: string;
		/** The two or three character region code for the region. */
		region: string;
		/** Used to limit the StateReportingCodes or rates returned. */
		effectiveDate?: string;
		/** Used to limit the StateReportingCodes or rates returned. */
		endDate?: string;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* label */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'compliance.listTaxTypeMappings': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* taxTypeGroupIdSK, taxTypeIdSK, taxSubTypeIdSK, generalOrStandardRateTypeIdSK, taxTypeGroupId,… */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'contacts.create': {
		/** The ID of the company that owns this contact. */
		companyId: number;
		items: Array<AvalaraContactModelInput>;
	};
	'contacts.delete': {
		/** The ID of the company that owns this contact. */
		companyId: number;
		/** The ID of the contact you wish to delete. */
		id: number;
	};
	'contacts.get': {
		/** The ID of the company for this contact */
		companyId: number;
		/** The primary key of this contact */
		id: number;
	};
	'contacts.list': {
		/** The ID of the company that owns these contacts */
		companyId: number;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* scsContactId */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'contacts.listAll': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* scsContactId */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'contacts.update': {
		/** The ID of the company that this contact belongs to. */
		companyId: number;
		/** The ID of the contact you wish to update */
		id: number;
		/** A unique code for this contact which is unique throughout company. */
		contactCode: string;
		/** The first or given name of this contact. */
		firstName?: string;
		/** The middle name of this contact. */
		middleName?: string;
		/** The last or family name of this contact. */
		lastName?: string;
		/** Professional title of this contact. */
		title?: string;
		/** The first line of the postal mailing address of this contact. */
		line1?: string;
		/** The second line of the postal mailing address of this contact. */
		line2?: string;
		/** The third line of the postal mailing address of this contact. */
		line3?: string;
		/** The city of the postal mailing address of this contact. */
		city?: string;
		/** Name or ISO 3166 code identifying the region within the country. This field supports many different region identifiers: * Two and three character ISO 3166 region codes * Fully spelled out names of the region in ISO supported languages * Common alternative spellings for many regions For a full… */
		region?: string;
		/** The postal code or zip code of the postal mailing address of this contact. */
		postalCode?: string;
		/** Name or ISO 3166 code identifying the country. This field supports many different country identifiers: * Two character ISO 3166 codes * Three character ISO 3166 codes * Fully spelled out names of the country in ISO supported languages * Common alternative spellings for many countries For a full… */
		country?: string;
		/** The email address of this contact. */
		email?: string;
		/** The main phone number for this contact. */
		phone?: string;
		/** The mobile phone number for this contact. */
		mobile?: string;
		/** The facsimile phone number for this contact. */
		fax?: string;
	};
	'costCenters.bulkUpload': {
		/** The ID of the company that owns this cost center object */
		companyid: number;
		/** List of costCenters */
		costCenters?: Array<AvalaraCostCenterRequestModelInput>;
	};
	'costCenters.create': {
		/** The ID of the company that owns this cost center object */
		companyid: number;
		/** The Entity Use Code */
		entityUseCode?: string;
		/** Effective from Date */
		effectiveDate?: string;
		/** End Date */
		endDate?: string;
		defaultItem?: AvalaraInt64TaxProfileObjectReferenceModelInput;
		/** The Cost center Name */
		costCenterCode: string;
	};
	'costCenters.delete': {
		/** The ID of the company that owns this cost center object */
		companyid: number;
		/** The primary key of this cost center */
		costcenterid: number;
	};
	'costCenters.get': {
		/** The ID of the company that owns this cost center object */
		companyid: number;
		/** The primary key of this cost center */
		costcenterid: number;
	};
	'costCenters.list': {
		/** The ID of the company that defined these cost centers */
		companyid: number;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* companyId, meta, defaultItem */
		filter?: string;
		/** A comma separated list of objects to fetch underneath this company. Any object with a URL path underneath this company can be fetched by specifying its name. */
		include?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'costCenters.listAll': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* companyId, meta, defaultItem */
		filter?: string;
		/** A comma separated list of objects to fetch underneath this company. Any object with a URL path underneath this company can be fetched by specifying its name. */
		include?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'costCenters.update': {
		/** The ID of the company that owns this cost center object */
		companyid: number;
		/** The primary key of this cost center */
		costcenterid: number;
		/** The Entity Use Code */
		entityUseCode?: string;
		/** Effective from Date */
		effectiveDate?: string;
		/** End Date */
		endDate?: string;
		defaultItem?: AvalaraInt64TaxProfileObjectReferenceModelInput;
		/** The Cost center Name */
		costCenterCode: string;
	};
	'currencyRoundingRules.create': {
		/** The unique ID number of the account that owns these currency rounding rules. */
		accountId: number;
		items: Array<AvalaraAccountCurrencyRoundingRuleModelInput>;
	};
	'currencyRoundingRules.delete': {
		/** The unique ID number of the account that owns this currency rounding rule. */
		accountId: number;
		/** The unique ID number of the currency rounding rule to delete. */
		id: number;
	};
	'currencyRoundingRules.get': {
		/** The ID of the account that owns this currency rounding rule. */
		accountId: number;
		/** The unique ID number of the currency rounding rule to retrieve. */
		id: number;
	};
	'currencyRoundingRules.list': {
		/** The ID of the account whose currency rounding rules you wish to list. */
		accountId: number;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* createdDate, createdUserId, modifiedUserId */
		filter?: string;
		/** A comma separated list of additional data to retrieve. */
		include?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'currencyRoundingRules.update': {
		/** The unique ID number of the account that owns this currency rounding rule. */
		accountId: number;
		/** The unique ID number of the currency rounding rule to replace. */
		id: number;
		/** The three-character ISO 4217 currency code this rule applies to, for example `INR`, `TWD`, or `JPY`. */
		currencyCode: string;
		/** The number of decimal places the tax is rounded to: `0` for the whole currency unit, or `2` for standard decimal cents. This is the only control over the rounding method. */
		precision: number;
		/** The first tax date, inclusive, for which this rule applies. */
		effDate: string;
		/** The last tax date, inclusive, for which this rule applies. If omitted, the rule applies through `9998-12-31`; a later date is also stored as `9998-12-31`. */
		endDate?: string;
	};
	'customRules.create': {
		/** The ID of the company to create the rule for. */
		companyId: number;
		/** Unique integer ID for this rule. */
		id?: number;
		definition: AvalaraCustomRuleDefinitionInputModelInput;
		/** The name of the rule. Must be unique within a company. */
		name: string;
		/** Optional description of the rule. */
		description?: string;
		/** The first date at which this rule applies. Within each execution step, each rule executes in effective date order by default. Rules effective on the same date execute alphabetically based on their name. */
		effectiveDate: string;
		/** The last date for which this rule applies. This must be on or after the effective date for the rule to be valid. */
		endDate: string;
		/** Whether the rule is ever allowed to execute. */
		enabled: boolean;
		/** Whether to continue the transaction if this rule fails. If set to `false`, a failure will cause the entire transaction to return an error. If set to `true`, a failure will only stop execution of this rule. */
		continueOnError: boolean;
		/** Whether this is a draft rule. Draft rules are not executed on transactions by default. To execute a draft rule, it must be enabled and the `TestTransaction` endpoint must be used with appropriate settings. */
		isDraft?: boolean;
	};
	'customRules.delete': {
		/** The ID of the company that owns the rule. */
		companyId: number;
		/** The ID of the rule to delete. */
		id: number;
	};
	'customRules.export': {
		/** The ID of the company to produce a rule export for. */
		companyId: number;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/). */
		filter?: string;
		/** A simple filter statement to select specific TaxRuleModel records. Applied to the underlying Legacy Tax Rule entities before they are converted into summary records; evaluated before `filter`. */
		taxRuleFilter?: string;
		/** A simple filter statement to select specific AdvancedRuleExecutionModel records. Applied to the underlying Advanced Rule entities before they are converted into summary records; evaluated before `filter`. */
		advancedRuleFilter?: string;
		/** A simple filter statement to select specific CustomRuleOutputModel records. Applied to the underlying Custom Rule entities before they are converted into summary records; evaluated before `filter`. */
		customRuleFilter?: string;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
	};
	'customRules.get': {
		/** The ID of the company that owns the rule. */
		companyId: number;
		/** The ID of the rule. */
		id: number;
	};
	'customRules.getComponents': {
		/** The ID of the company to retrieve supported definitions for. */
		companyId: number;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/). */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'customRules.getFields': {
		/** The ID of the company to retrieve supported fields for. */
		companyId: number;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/). */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'customRules.getTemplate': {
		/** The ID of the company */
		companyId: number;
		/** The node types that must be included in the resulting template */
		nodeSubtypes: Array<string>;
	};
	'customRules.getTokens': {
		/** The ID of the company to retrieve supported tokens for. */
		companyId: number;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/). */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'customRules.list': {
		/** The ID of the company to query the custom rules for. */
		companyId: number;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* ruleEntity */
		filter?: string;
		/** A simple filter statement to select specific TaxRuleModel records. Applied to the underlying Legacy Tax Rule entities before they are converted into summary records; evaluated before `filter`. */
		taxRuleFilter?: string;
		/** A simple filter statement to select specific AdvancedRuleExecutionModel records. Applied to the underlying Advanced Rule entities before they are converted into summary records; evaluated before `filter`. */
		advancedRuleFilter?: string;
		/** A simple filter statement to select specific CustomRuleOutputModel records. Applied to the underlying Custom Rule entities before they are converted into summary records; evaluated before `filter`. */
		customRuleFilter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
		/** Whether or not to include the full entity definitions in the response; otherwise, only summary information is returned. */
		includeEntities?: boolean;
	};
	'customRules.update': {
		/** The ID of the company that owns the rule to update. */
		companyId: number;
		/** The ID of the rule to update. Must match the rule ID passed in the request body. */
		id: number;
		definition: AvalaraCustomRuleDefinitionInputModelInput;
		/** The name of the rule. Must be unique within a company. */
		name: string;
		/** Optional description of the rule. */
		description?: string;
		/** The first date at which this rule applies. Within each execution step, each rule executes in effective date order by default. Rules effective on the same date execute alphabetically based on their name. */
		effectiveDate: string;
		/** The last date for which this rule applies. This must be on or after the effective date for the rule to be valid. */
		endDate: string;
		/** Whether the rule is ever allowed to execute. */
		enabled: boolean;
		/** Whether to continue the transaction if this rule fails. If set to `false`, a failure will cause the entire transaction to return an error. If set to `true`, a failure will only stop execution of this rule. */
		continueOnError: boolean;
		/** Whether this is a draft rule. Draft rules are not executed on transactions by default. To execute a draft rule, it must be enabled and the `TestTransaction` endpoint must be used with appropriate settings. */
		isDraft?: boolean;
	};
	'customRules.validate': {
		/** The ID of the company to validate the rule for. */
		companyId: number;
		/** Unique integer ID for this rule. */
		id?: number;
		definition: AvalaraCustomRuleDefinitionInputModelInput;
		/** The name of the rule. Must be unique within a company. */
		name: string;
		/** Optional description of the rule. */
		description?: string;
		/** The first date at which this rule applies. Within each execution step, each rule executes in effective date order by default. Rules effective on the same date execute alphabetically based on their name. */
		effectiveDate: string;
		/** The last date for which this rule applies. This must be on or after the effective date for the rule to be valid. */
		endDate: string;
		/** Whether the rule is ever allowed to execute. */
		enabled: boolean;
		/** Whether to continue the transaction if this rule fails. If set to `false`, a failure will cause the entire transaction to return an error. If set to `true`, a failure will only stop execution of this rule. */
		continueOnError: boolean;
		/** Whether this is a draft rule. Draft rules are not executed on transactions by default. To execute a draft rule, it must be enabled and the `TestTransaction` endpoint must be used with appropriate settings. */
		isDraft?: boolean;
	};
	'customers.addShipToStates': {
		/** The unique ID number of the company that recorded this customer */
		companyId: number;
		/** The unique code representing this customer */
		customerCode: string;
		items: Array<AvalaraStateModelInput>;
	};
	'customers.create': {
		/** The unique ID number of the company that recorded this customer */
		companyId: number;
		items: Array<AvalaraCustomerModelInput>;
	};
	'customers.delete': {
		/** The unique ID number of the company that recorded this customer */
		companyId: number;
		/** The unique code representing this customer */
		customerCode: string;
	};
	'customers.deleteCustomFields': {
		/** The unique ID number of the company that recorded this customer */
		companyId: number;
		/** The unique code representing this customer */
		customerCode: string;
		items?: Array<AvalaraDeleteCustomFieldsInput>;
	};
	'customers.get': {
		/** The unique ID number of the company that recorded this customer */
		companyId: number;
		/** The unique code representing this customer */
		customerCode: string;
		/** Specify optional additional objects to include in this fetch request */
		include?: string;
	};
	'customers.linkAttributes': {
		/** The unique ID number of the company that recorded the provided customer */
		companyId: number;
		/** The unique code representing the current customer */
		customerCode: string;
		items: Array<AvalaraCustomerAttributeModelInput>;
	};
	'customers.linkCertificates': {
		/** The unique ID number of the company that recorded this customer */
		companyId: number;
		/** The unique code representing this customer */
		customerCode: string;
		/** An array of certificate ID numbers to link */
		certificates: Array<number>;
	};
	'customers.linkShipToCustomers': {
		/** The unique ID number of the company defining customers. */
		companyId: number;
		/** The code of the bill-to customer to link. */
		code: string;
		/** An array of customerCodes that are exempted by this certificate */
		customers?: Array<string>;
	};
	'customers.list': {
		/** The unique ID number of the company that recorded this customer */
		companyId: number;
		/** OPTIONAL - You can specify any of the values in `certificates`, `attributes`, `active_certificates`, `histories`, `logs`, `jobs`, `billTos`, `shipTos`, `shipToStates`, and `custom_fields` to fetch additional information for this certificate. */
		include?: string;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* isoCode */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'customers.listActiveCertificates': {
		/** The unique ID number of the company that recorded this customer */
		companyId: number;
		/** The unique code representing this customer */
		customerCode: string;
	};
	'customers.listAttributes': {
		/** The unique ID number of the company that recorded the provided customer */
		companyId: number;
		/** The unique code representing the current customer */
		customerCode: string;
	};
	'customers.listCertificates': {
		/** The unique ID number of the company that recorded this customer */
		companyId: number;
		/** The unique code representing this customer */
		customerCode: string;
		/** OPTIONAL: A comma separated list of special fetch options. You can specify one or more of the following: * customers - Retrieves the list of customers linked to the certificate. * po_numbers - Retrieves all PO numbers tied to the certificate. * attributes - Retrieves all attributes applied to… */
		include?: string;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* originalFilename, exemptionNumber, jurisdictions, productExemptionCategories, ecmsId,… */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'customers.listCustomFields': {
		/** The unique ID number of the company that recorded this customer */
		companyId: number;
		/** The unique code representing this customer */
		customerCode: string;
	};
	'customers.listInactiveCertificates': {
		/** The unique ID number of the company that recorded this customer */
		companyId: number;
		/** The unique code representing this customer */
		customerCode: string;
	};
	'customers.listShipToStates': {
		/** The unique ID number of the company that recorded this customer */
		companyId: number;
		/** The unique code representing this customer */
		customerCode: string;
	};
	'customers.listValidCertificates': {
		/** The unique ID number of the company that recorded this customer */
		companyId: number;
		/** The unique code representing this customer */
		customerCode: string;
		/** Search for certificates matching this country. Uses the ISO 3166 two character country code. */
		country: string;
		/** Search for certificates matching this region. Uses the ISO 3166 two or three character state, region, or province code. */
		region: string;
	};
	'customers.removeShipToStates': {
		/** The unique ID number of the company that recorded this customer */
		companyId: number;
		/** The unique code representing this customer */
		customerCode: string;
		items: Array<AvalaraStateModelInput>;
	};
	'customers.unlinkAttributes': {
		/** The unique ID number of the company that recorded the customer */
		companyId: number;
		/** The unique code representing the current customer */
		customerCode: string;
		items: Array<AvalaraCustomerAttributeModelInput>;
	};
	'customers.unlinkCertificates': {
		/** The unique ID number of the company that recorded this customer */
		companyId: number;
		/** The unique code representing this customer */
		customerCode: string;
		/** An array of certificate ID numbers to link */
		certificates: Array<number>;
	};
	'customers.update': {
		/** The unique ID number of the company that recorded this customer */
		companyId: number;
		/** The unique code representing this customer */
		customerCode: string;
		/** A customer-configurable alternate ID number for this customer. You may set this value to match any other system that would like to reference this customer record. */
		alternateId?: string;
		/** A friendly name identifying this customer. */
		name: string;
		/** Indicates the "Attn:" component of the address for this customer, if this customer requires mailings to be shipped to the attention of a specific person or department name. */
		attnName?: string;
		/** First line of the street address of this customer. */
		line1: string;
		/** Second line of the street address of this customer. */
		line2?: string;
		/** City component of the street address of this customer. */
		city: string;
		/** Postal Code / Zip Code component of the address of this customer. */
		postalCode: string;
		/** The main phone number for this customer. */
		phoneNumber?: string;
		/** The fax phone number for this customer, if any. */
		faxNumber?: string;
		/** The main email address for this customer. */
		emailAddress?: string;
		/** The name of the main contact person for this customer. */
		contactName?: string;
		/** Name or ISO 3166 code identifying the country. This field supports many different country identifiers: * Two character ISO 3166 codes * Three character ISO 3166 codes * Fully spelled out names of the country in ISO supported languages * Common alternative spellings for many countries For a full… */
		country: string;
		/** ISO 3166 code identifying the region within the country. Two and three character ISO 3166 region codes. This is a required field if the country is US or CA. For other countries, this is an optional field. For a full list of all supported codes, please see the Definitions API `ListRegions`. */
		region?: string;
		/** True if this customer record is specifically used for bill-to purposes. */
		isBill?: boolean;
		/** True if this customer record is specifically used for ship-to purposes. */
		isShip?: boolean;
		/** For customers in the United States, this field is the federal taxpayer ID number. For businesses, this is a Federal Employer Identification Number. For individuals, this will be a Social Security Number. */
		taxpayerIdNumber?: string;
		/** A list of exemption certficates that apply to this customer. You can fetch this data by specifying `$include=certificates` when calling a customer fetch API. */
		certificates?: Array<AvalaraCertificateModelInput>;
		/** A list of custom fields defined on this customer. For more information about custom fields, see the [Avalara Help Center article about custom fields](https://help.avalara.com/0021_Avalara_CertCapture/All_About_CertCapture/Edit_or_Remove_Details_about_Customers). */
		customFields?: Array<AvalaraCustomFieldModelInput>;
		/** A list of exposure zones where you do business with this customer. To keep track of certificates that are needed for each customer, set this value to a list of all exposure zones where you sell products to this customer. You can find a list of exposure zones by calling `ListExposureZones`. This… */
		exposureZones?: Array<AvalaraExposureZoneModelInput>;
		/** A list of bill-to customer records that are connected to this ship-to customer. Customer records represent businesses or individuals who can provide exemption certificates. Some customers may have certificates that are linked to their shipping address or their billing address. To group these… */
		billTos?: Array<AvalaraCustomerModelInput>;
		/** A list of ship-to customer records that are connected to this bill-to customer. Customer records represent businesses or individuals who can provide exemption certificates. Some customers may have certificates that are linked to their shipping address or their billing address. To group these… */
		shipTos?: Array<AvalaraCustomerModelInput>;
		/** A list of attributes that apply to this customer. You can fetch this data by specifying `$include=attributes` when calling a customer fetch API. */
		attributes?: Array<AvalaraCustomerAttributeModelInput>;
		/** A list of active certificates with exemption reasons. */
		activeCertificates?: Array<AvalaraActiveCertificateModelInput>;
		/** A list of field update histories for this customer. */
		histories?: Array<AvalaraHistoryModelInput>;
		/** A list of logs for this customer. */
		logs?: Array<AvalaraCertificateLogModelInput>;
		/** A list of states where this customer ships to. */
		shipToStates?: Array<AvalaraStateModelInput>;
	};
	'customers.updateCustomFields': {
		/** The unique ID number of the company that recorded this customer */
		companyId: number;
		/** The unique code representing this customer */
		customerCode: string;
		/** List of UpdateCustomFields */
		customFields?: Array<AvalaraUpdateCustomFieldsInput>;
	};
	'dataSources.create': {
		/** The id of the company you which to create the datasources */
		companyId: number;
		items: Array<AvalaraDataSourceModelInput>;
	};
	'dataSources.delete': {
		/** The id of the company the datasource belongs to. */
		companyId: number;
		/** The id of the datasource you wish to delete. */
		id: number;
	};
	'dataSources.get': {
		companyId: number;
		/** data source id */
		id: number;
	};
	'dataSources.list': {
		/** The id of the company you wish to retrieve the datasources. */
		companyId: number;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* isEnabled, isSynced, isAuthorized, name, externalState */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'dataSources.listAll': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* isEnabled, isSynced, isAuthorized, name, externalState */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'dataSources.update': {
		/** The id of the company the datasource belongs to. */
		companyId: number;
		/** The id of the datasource you wish to delete. */
		id: number;
		/** The extractor/connector id. */
		source: string;
		/** The unique ID number of this connection. */
		instance?: string;
		/** The connection using the connection_id is enabled. The customer is responsible to enable or disable. */
		isEnabled?: boolean;
		/** If all the information has been transferred from the extractor to the database. */
		isSynced?: boolean;
		/** True if this data source is authorized. */
		isAuthorized?: boolean;
		/** The date when the information was last synched. */
		lastSyncedDate?: string;
		/** Specifies whether transactions created by this data source needs to re-calculate tax or not */
		recalculate?: boolean;
		/** Specifies the name of the extractor */
		name?: string;
		/** Specifies any implementation-specific information along with the DataSource.This field has no internal meaning in AvaTax and is purely for the convenience of the DataSource API user */
		externalState?: string;
	};
	'definitions.getCrossBorderCode': {
		/** The name or code of the destination country. */
		country: string;
		/** The partial or full HS Code for which you would like to view all of the parents. */
		hsCode: string;
	};
	'definitions.listAllMarketplaceLocations': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/). */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listAllUnitOfBasis': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* attributesUsed, parameterMetadata */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listAvaFileForms': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* outletTypeId */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listCertificateAttributes': {
		/** Id of the company the user wish to fetch the certificates' attributes from. If not specified the API will use user's default company. */
		companyid?: number;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/). */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listCertificateExemptReasons': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/). */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listCertificateExposureZones': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* id, companyId, tag, description, created, modified, region, country */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listCertificateProductExemptionCategories': {
		/** Id of the company the user wish to fetch the product exemption categories from. If not specified the API will use user's default company. */
		companyid?: number;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* taxCodes */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listClassificationParametersUsage': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* attributeSubType, values */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listCommunicationsServiceTypes': {
		/** The transaction type ID to examine */
		id: number;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* requiredParameters */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listCommunicationsTransactionTypes': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/). */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listCommunicationsTsPairs': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* requiredParameters */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listCountries': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* alpha3Code, isEuropeanUnion, localizedNames, addressesRequireRegion */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
		/** Optional query parameter to filter by Custom or All countries (default: All) */
		scope?: 'System' | 'Custom' | 'All';
	};
	'definitions.listCoverLetters': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* id, companyId, subject, description, createdDate, modifiedDate, pageCount, templateFilename, version */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listCrossBorderCodes': {
		/** The name or code of the destination country. */
		country: string;
		/** The Section or partial HS Code for which you would like to view the next level of HS Code detail, if more detail is available. */
		hsCode: string;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* hsCodeSource, system, destinationCountry, isDecisionNode, zeroPaddingCount, isSystemDefined,… */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listCrossBorderSections': Record<string, never>;
	'definitions.listCurrencies': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/). */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listCurrencyRoundingRuleDefaults': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/). */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listEntityUseCodes': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* validCountries */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listExchangeRateProviderDefinitions': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/). */
		filter?: string;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
	};
	'definitions.listFilingFrequencies': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/). */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listItemHsCodeClassificationStatus': Record<string, never>;
	'definitions.listItemReverseSyncEvents': Record<string, never>;
	'definitions.listItemsRecommendationsStatus': Record<string, never>;
	'definitions.listItemsStatus': Record<string, never>;
	'definitions.listJurisdictionTaxTypesAndSubTypes': {
		/** ISO country code (e.g. `US`) */
		country: string;
		/** ISO region or state/province code (e.g. `CA` for California) */
		region: string;
		/** Jurisdiction type identifier (e.g. `STA` for state) */
		jurisdictionTypeId: string;
		/** Code identifying a specific jurisdiction */
		jurisdictionCode: string;
		/** Optional query parameter. When set, tax type/subtype pairs are filtered to those which correspond to the company's configured nexus. When omitted, no nexus-based filtering is applied. */
		companyId?: number;
		/** Optional query parameter. When companyId is not provided, this is the date used to filter effective tax types and rate types. Defaults to the current date. */
		effectiveDate?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* rateTypes */
		filter?: string;
		/** When true, merges in potentially applicable custom tax types and subtypes into result (i.e. for which no system content is defined). Defaults to false. */
		includeCustomContent?: boolean;
		/** Query parameter `$includeRateTypes`. When true (default), returns the rate types available for each tax type + subtype pair in the result. */
		includeRateTypes?: boolean;
	};
	'definitions.listJurisdictionTypesByRateTypeTaxTypeMapping': {
		/** The country for which you want to retrieve the jurisdiction information */
		country: string;
		/** The taxtype for which you want to retrieve the jurisdiction information */
		taxTypeId: string;
		/** The taxsubtype for which you want to retrieve the jurisdiction information */
		taxSubTypeId: string;
		/** The ratetype for which you want to retrieve the jurisdiction information */
		rateTypeId: string;
		/** Optional query parameter to include custom content jurisdiction types (default: false) */
		includeCustomContent?: boolean;
	};
	'definitions.listJurisdictions': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* rate, salesRate, signatureCode, useRate, isAcm, isSst, createDate, isLocalAdmin, taxAuthorityTypeId */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
		/** Optional query parameter; when set, the result set is restricted to jurisdictions in regions where the company has nexus. When omitted, all jurisdiction rows are eligible before filter is applied. */
		companyId?: number;
	};
	'definitions.listJurisdictionsByAddress': {
		/** The first address line portion of this address. */
		line1?: string;
		/** The second address line portion of this address. */
		line2?: string;
		/** The third address line portion of this address. */
		line3?: string;
		/** The city portion of this address. */
		city?: string;
		/** The region, state, or province code portion of this address. */
		region?: string;
		/** The postal code or zip code portion of this address. */
		postalCode?: string;
		/** The two-character ISO-3166 code of the country portion of this address. */
		country: string;
		/** Optional. The search radius in miles used to find nearby tax regions. Allowed values are 5, 10, 20, 30, and 40; when omitted the default of 5 miles is used. A larger radius widens the search for this request only and does not change the default behavior for other requests. Any other value is… */
		radius?: 5 | 10 | 20 | 30 | 40;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* country, Jurisdictions */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listJurisdictionsByRateTypeTaxTypeMapping': {
		/** The country for which you want to retrieve the jurisdiction information */
		country: string;
		/** The taxtype for which you want to retrieve the jurisdiction information */
		taxTypeId: string;
		/** The taxsubtype for which you want to retrieve the jurisdiction information */
		taxSubTypeId: string;
		/** The ratetype for which you want to retrieve the jurisdiction information */
		rateTypeId: number;
		/** The region for which you want to retrieve the jurisdiction information */
		region?: string;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* id, country, state, jurisdictionCode, longName, taxTypeId, taxSubTypeId, taxTypeGroupId,… */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
		/** Optional query parameter to include custom content jurisdictions (default: false) */
		includeCustomContent?: boolean;
	};
	'definitions.listJurisdictionsHierarchy': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* parentId, nexus, rate, salesRate, signatureCode, useRate, isAcm, isSst, createDate,… */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listLocationQuestionsByAddress': {
		/** The first line of this location's address. */
		line1?: string;
		/** The second line of this location's address. */
		line2?: string;
		/** The third line of this location's address. */
		line3?: string;
		/** The city part of this location's address. */
		city?: string;
		/** The region, state, or province part of this location's address. */
		region?: string;
		/** The postal code of this location's address. */
		postalCode?: string;
		/** The country part of this location's address. */
		country?: string;
		/** Optionally identify the location via latitude/longitude instead of via address. */
		latitude?: number;
		/** Optionally identify the location via latitude/longitude instead of via address. */
		longitude?: number;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/). */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listMarketplaceLocations': {
		/** MarketplaceId of a marketplace */
		marketplaceId: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listNexus': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* streamlinedSalesTax, isSSTActive, taxTypeGroup, taxAuthorityId, taxName, parameters */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listNexusByAddress': {
		/** The first address line portion of this address. */
		line1?: string;
		/** The first address line portion of this address. */
		line2?: string;
		/** The first address line portion of this address. */
		line3?: string;
		/** The city portion of this address. */
		city?: string;
		/** Name or ISO 3166 code identifying the region portion of the address. This field supports many different region identifiers: * Two and three character ISO 3166 region codes * Fully spelled out names of the region in ISO supported languages * Common alternative spellings for many regions For a… */
		region: string;
		/** The postal code or zip code portion of this address. */
		postalCode?: string;
		/** Name or ISO 3166 code identifying the country portion of this address. This field supports many different country identifiers: * Two character ISO 3166 codes * Three character ISO 3166 codes * Fully spelled out names of the country in ISO supported languages * Common alternative spellings for… */
		country: string;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* streamlinedSalesTax, isSSTActive, taxTypeGroup, taxAuthorityId, taxName, parameters */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listNexusByCountry': {
		/** The country in which you want to fetch the system nexus */
		country: string;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* streamlinedSalesTax, isSSTActive, taxTypeGroup, taxAuthorityId, taxName, parameters */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listNexusByCountryAndRegion': {
		/** The two-character ISO-3166 code for the country. */
		country: string;
		/** The two or three character region code for the region. */
		region: string;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* streamlinedSalesTax, isSSTActive, taxTypeGroup, taxAuthorityId, taxName, parameters */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listNexusByFormCode': {
		/** The form code that we are looking up the nexus for */
		formCode: string;
	};
	'definitions.listNexusByTaxTypeGroup': {
		/** The tax type group to fetch the supporting system nexus for. */
		taxTypeGroup: string;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* streamlinedSalesTax, isSSTActive, taxTypeGroup, taxAuthorityId, taxName, parameters */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listNexusTaxTypeGroups': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* subscriptionTypeId, subscriptionDescription, tabName, showColumn */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listNoticeCustomerFundingOptions': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* activeFlag, sortOrder */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listNoticeCustomerTypes': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* activeFlag, sortOrder */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listNoticeFilingtypes': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* description, activeFlag, sortOrder */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listNoticePriorities': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* activeFlag, sortOrder */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listNoticeReasons': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* description, activeFlag, sortOrder */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listNoticeResponsibilities': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* sortOrder */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listNoticeRootCauses': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* sortOrder */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listNoticeStatuses': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* isOpen, sortOrder, activeFlag */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listNoticeTypes': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* activeFlag, sortOrder */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listParameters': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* serviceTypes, regularExpression, attributeSubType, values */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listParametersByAccount': {
		/** The ID of the account to retrieve the parameters. */
		accountId: number;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* serviceTypes, regularExpression, attributeSubType, values */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listParametersByItem': {
		/** Company code. */
		companyCode: string;
		/** Item code. */
		itemCode: string;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* serviceTypes, regularExpression, attributeSubType, values */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listParametersUsage': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* attributeSubType, values, valueDescriptions, jurisdictionTypeId, jurisdictionCode,… */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
		/** A comma separated list of additional data to retrieve, for example "jurisdictionDetail" (case-insensitive). When present, the response includes jurisdictionTypeId, jurisdictionCode, jurisdictionName, unitOfBasis and taxSubTypeId for each result. These fields are not available to $filter/$orderBy. */
		include?: string;
	};
	'definitions.listPermissions': {
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
	};
	'definitions.listPostalCodes': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/). */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
		/** If set to true, returns expired postal codes. Defaults to false */
		includeExpiredPostalCodes?: boolean;
	};
	'definitions.listPreferredPrograms': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* effectiveDate, endDate */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listProductClassificationSystems': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* countries */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
		/** If not null, return all records with this code. */
		countryCode?: string;
	};
	'definitions.listProductClassificationSystemsByCompany': {
		/** The company code. */
		companyCode: string;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* countries */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
		/** If not null, return all records with this code. */
		countryCode?: string;
	};
	'definitions.listRateTypesByCountry': {
		/** The country to examine for rate types */
		country: string;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* country */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listRateTypesByCountryTaxTypeTaxSubType': {
		/** The country to examine for rate types */
		country: string;
		/** The taxType for the country to examine for rate types */
		taxTypeId: string;
		/** The taxSubType for the country and taxType to examine for rate types */
		taxSubTypeId: string;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* id, rateType, description */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
		/** Optional query parameter to include custom content rate types (default: false) */
		includeCustomContent?: boolean;
	};
	'definitions.listRegions': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* localizedNames */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listRegionsByCountry': {
		/** The country of which you want to fetch ISO 3166 regions */
		country: string;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* localizedNames */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listRegionsByCountryAndTaxTypeAndTaxSubTypeAndRateType': {
		/** The ID of the company for which you want to retrieve the applicable regions */
		companyId: number;
		/** The country for which you want to retrieve the regions */
		country: string;
		/** The taxTypeId for which you want to retrieve the regions. Example values include Autimotive, tires, Lodging, S, U, I, O, All, etc. Run the "/api/v2/definitions/taxtypes/countries/{country}?companyId=" endpoint for a list of taxTypeId values. */
		taxTypeId: string;
		/** The taxSubType for which you want to retrieve the regions. Example values include Accommodations, BikeTax, IGST, S, U, All, etc. Run the "api/v2/definitions/taxsubtypes" endpoint for a list of taxSubTypes values. */
		taxSubTypeId: string;
		/** The rateTypeId for which you want to retrieve the regions. Note: The rateTypeId is an integer. Run the "/api/v2/definitions/countries/{country}/taxtypes/{taxTypeId}/taxsubtypes/{taxSubTypeId}/ratetypes" endpoint for a list of rateTypeId values." */
		rateTypeId: number;
		/** The JurisdictionTypeId for which you want to retrieve the regions. This is a three-character string. Accepted values are ```CNT``` (country), ```STA``` (state), ```CTY``` (county), ```CIT``` (city), or ```STJ``` (special jurisdiction). */
		jurisdictionTypeId: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
		/** Optional query parameter to filter system, custom content or all regions (default: System) */
		scope?: 'System' | 'Custom' | 'All';
	};
	'definitions.listReturnsParametersUsage': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* attributeSubType, values */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listSecurityRoles': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/). */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listSubscriptionTypes': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* system, taxTypeGroupIdSK */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listTags': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/). */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listTaxAuthorities': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/). */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listTaxAuthorityForms': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/). */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listTaxAuthorityTypes': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/). */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listTaxCodeTypes': {
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
	};
	'definitions.listTaxCodes': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* hasParameters */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listTaxForms': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/). */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listTaxSubTypes': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/). */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listTaxSubTypesByCountryAndTaxType': {
		/** The country to examine for taxsubtype */
		country: string;
		/** The taxType for the country to examine for taxsubtype */
		taxTypeId: string;
		/** Id of the company the user wish to fetch the applicable tax sub types */
		companyId: number;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/). */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
		/** Optional query parameter to filter by System, Custom or All tax sub types (default: System) */
		scope?: 'System' | 'Custom' | 'All';
	};
	'definitions.listTaxSubTypesByJurisdictionAndRegion': {
		/** The jurisdiction code of the tax sub type. */
		jurisdictionCode: string;
		/** The region of the tax sub type. */
		region: string;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/). */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listTaxTypeGroups': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* subscriptionTypeId, subscriptionDescription, tabName, showColumn, displaySequence */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listTaxTypesByNexusAndCountry': {
		/** The country for which you want to retrieve the unitofbasis information */
		country: string;
		/** Your companyId to retrieve the applicable taxtypes */
		companyId: number;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
		/** Optional query parameter to filter by System, Custom or All tax types (default: System) */
		scope?: 'System' | 'Custom' | 'All';
	};
	'definitions.listUnitOfBasisByCountryAndTaxTypeAndTaxSubTypeAndRateType': {
		/** The country for which you want to retrieve the unitofbasis information */
		country: string;
		/** The taxtype for which you want to retrieve the unitofbasis information */
		taxTypeId: string;
		/** The taxsubtype for which you want to retrieve the unitofbasis information */
		taxSubTypeId: string;
		/** The ratetype for which you want to retrieve the unitofbasis information */
		rateTypeId: string;
		/** Optional. The State/region (e.g. ```CO```) to narrow the unitofbasis results to a specific jurisdiction. When omitted, results are not narrowed by state. */
		state?: string;
		/** Optional. The jurisdiction type to filter by. Accepted values are ```STA``` (state), ```CTY``` (county), ```CIT``` (city), or ```STJ``` (special jurisdiction). When omitted, results are not narrowed by jurisdiction type. */
		jurisTypeId?: string;
		/** Optional. The local jurisdiction code to filter by (used together with state/jurisTypeId). When omitted, results are not narrowed by jurisdiction code. */
		jurisCode?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'definitions.listUnitOfMeasurement': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* id */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'distanceThresholds.create': {
		/** The unique ID number of the company that owns this DistanceThreshold */
		companyId: number;
		items: Array<AvalaraCompanyDistanceThresholdModelInput>;
	};
	'distanceThresholds.delete': {
		/** The unique ID number of the company that owns this DistanceThreshold */
		companyId: number;
		/** The unique ID number of the DistanceThreshold object you wish to delete. */
		id: number;
	};
	'distanceThresholds.get': {
		/** The ID of the company that owns this DistanceThreshold object */
		companyId: number;
		/** The unique ID number referring to this DistanceThreshold object */
		id: number;
	};
	'distanceThresholds.list': {
		/** The ID of the company whose DistanceThreshold objects you wish to list. */
		companyId: number;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/). */
		filter?: string;
		/** A comma separated list of additional data to retrieve. */
		include?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'distanceThresholds.listAll': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/). */
		filter?: string;
		/** A comma separated list of additional data to retrieve. */
		include?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'distanceThresholds.update': {
		/** The unique ID number of the company that owns this DistanceThreshold object. */
		companyId: number;
		/** The unique ID number of the DistanceThreshold object to replace. */
		id: number;
		/** The origin country for this threshold. This field supports many different country identifiers: * Two character ISO 3166 codes * Three character ISO 3166 codes * Fully spelled out names of the country in ISO supported languages * Common alternative spellings for many countries For a full list of… */
		originCountry: string;
		/** The destination country for this threshold. This field supports many different country identifiers: * Two character ISO 3166 codes * Three character ISO 3166 codes * Fully spelled out names of the country in ISO supported languages * Common alternative spellings for many countries For a full… */
		destinationCountry: string;
		/** For distance threshold values that change over time, this is the earliest date for which this distance threshold is valid. If null, this distance threshold is valid for all dates earlier than the `endDate` field. */
		effDate?: string;
		/** For distance threshold values that change over time, this is the latest date for which this distance threshold is valid. If null, this distance threshold is valid for all dates later than the `effDate` field. */
		endDate?: string;
		/** True if your tax professional has determined that the value-added tax distance threshold is exceeded for this pair of countries. If you set this value to `false`, your value added taxes will be calculated using the origin country. Otherwise, value added taxes will be calculated on the… */
		thresholdExceeded?: boolean;
		/** Indicates the distance threshold type. This value can be either `Sale` or `Purchase`. */
		type: string;
	};
	'domainVerifications.create': {
		/** Domain Name for which Domain control verification is created */
		domainName: string;
	};
	'domainVerifications.get': {
		domainControlVerificationId: string;
	};
	'domainVerifications.list': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* Id, Context, Token, Status, EmailId */
		filter?: string;
	};
	'ecoNexusThresholds.list': {
		/** The ID of the company to retrieve threshold statuses for. */
		companyId: number;
		/** Optional two-letter US region postal code used to filter the results (case-insensitive). When provided, `states` contains at most one entry, matched against the `region` field of each entry. Must be exactly two characters; otherwise this endpoint returns 400. */
		region?: string;
	};
	'eventNotifications.delete': {
		/** The unique ID number of the company that recorded these event notifications. */
		companyId: number;
		/** Command details for the delete message */
		eventDeleteBatchMessageCommands?: Array<AvalaraEventDeleteBatchMessageModelInput>;
	};
	'eventNotifications.deleteCommunications': {
		/** Specify `true` to delete event notifications from the dead letter queue; otherwise, specify `false`. */
		isDlq?: boolean;
		/** Command details for the delete message */
		eventDeleteBatchMessageCommands?: Array<AvalaraEventDeleteBatchMessageModelInput>;
	};
	'eventNotifications.list': {
		/** The unique ID number of the company that recorded these event notifications. */
		companyId: number;
	};
	'eventNotifications.listCommunications': {
		/** Specify `true` to retrieve event notifications from the dead letter queue; otherwise, specify `false`. */
		isDlq?: boolean;
	};
	'exchangeRateProviderConfigs.create': {
		/** The unique ID number of the company that owns this ExchangeRateProviderConfig */
		companyId: number;
		/** ISO 3166-1 alpha-2 country code this configuration applies to. Required on a customer write. */
		countryCode: string;
		/** The provider feed this configuration selects, as reported by the definition endpoint (for example `SNB` or `ECB`). Matched case-insensitively. */
		providerCode: string;
		/** The refresh frequency this configuration selects, as reported by the definition endpoint (for example `Daily` or `Monthly`). Matched case-insensitively. */
		frequency: string;
		/** The date from which this configuration takes effect. Required on create; must be today or a future date (UTC). Immutable after create. */
		effDate: string;
		/** The date on which this configuration expires. Omitting it on create stores 9999-12-31. Required on update; must be today or a future date (UTC). */
		endDate?: string;
	};
	'exchangeRateProviderConfigs.delete': {
		/** The unique ID number of the company that owns this ExchangeRateProviderConfig */
		companyId: number;
		/** The unique ID number of the ExchangeRateProviderConfig object you wish to delete. */
		id: number;
	};
	'exchangeRateProviderConfigs.get': {
		/** The ID of the company that owns this ExchangeRateProviderConfig object */
		companyId: number;
		/** The unique ID number referring to this ExchangeRateProviderConfig object */
		id: number;
	};
	'exchangeRateProviderConfigs.list': {
		/** The ID of the company whose ExchangeRateProviderConfig objects you wish to list. */
		companyId: number;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* providerCode, frequency, isConfigurable */
		filter?: string;
		/** A comma separated list of additional data to retrieve. */
		include?: string;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
	};
	'exchangeRateProviderConfigs.update': {
		/** The unique ID number of the company that owns this ExchangeRateProviderConfig object. */
		companyId: number;
		/** The unique ID number of the ExchangeRateProviderConfig object to replace. */
		id: number;
		/** ISO 3166-1 alpha-2 country code this configuration applies to. Required on a customer write. */
		countryCode: string;
		/** The provider feed this configuration selects, as reported by the definition endpoint (for example `SNB` or `ECB`). Matched case-insensitively. */
		providerCode: string;
		/** The refresh frequency this configuration selects, as reported by the definition endpoint (for example `Daily` or `Monthly`). Matched case-insensitively. */
		frequency: string;
		/** The date from which this configuration takes effect. Required on create; must be today or a future date (UTC). Immutable after create. */
		effDate: string;
		/** The date on which this configuration expires. Omitting it on create stores 9999-12-31. Required on update; must be today or a future date (UTC). */
		endDate?: string;
	};
	'firmClientLinkages.approve': {
		id: number;
	};
	'firmClientLinkages.get': {
		id: number;
	};
	'firmClientLinkages.list': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* firmAccountName, clientAccountName */
		filter?: string;
	};
	'firmClientLinkages.reject': {
		id: number;
	};
	'firmClientLinkages.revoke': {
		id: number;
	};
	'formTypeMappings.resolveTask': {
		/** The form type to resolve (e.g., "W-9"). */
		form_type?: string;
	};
	'fundingRequests.get': {
		/** The unique ID number of this funding request */
		id: number;
		/** The company's business unit */
		businessUnit?: 'Returns' | 'Lodging' | 'Telecom';
		/** The company's subscription type */
		subscriptionType?:
			| 'Mrs'
			| 'AvaComms'
			| 'AvaHospitality'
			| 'AvaLodging'
			| 'MRSComplianceManager'
			| 'AMRA'
			| 'MRSPremium'
			| 'MRSPremier';
	};
	'fundingRequests.getWidget': {
		/** The unique ID number of this funding request */
		id: number;
		/** The company's business unit */
		businessUnit?: 'Returns' | 'Lodging' | 'Telecom';
		/** The company's subscription type */
		subscriptionType?:
			| 'Mrs'
			| 'AvaComms'
			| 'AvaHospitality'
			| 'AvaLodging'
			| 'MRSComplianceManager'
			| 'AMRA'
			| 'MRSPremium'
			| 'MRSPremier';
		/** Currency */
		currency?: string;
		/** Agreement Type */
		agreementType?: string;
	};
	'glAccounts.bulkUpload': {
		/** The ID of the company that owns this GL account object */
		companyid: number;
		/** List of GL accounts */
		glAccounts?: Array<AvalaraGLAccountRequestModelInput>;
	};
	'glAccounts.create': {
		/** The ID of the company that owns this GL Account object */
		companyid: number;
		/** The entity use code */
		entityUseCode?: string;
		/** The "effective from" date */
		effectiveDate?: string;
		/** The end date */
		endDate?: string;
		defaultItem?: AvalaraInt64TaxProfileObjectReferenceModelInput;
		/** The GL account code */
		glAccountCode: string;
	};
	'glAccounts.delete': {
		/** The ID of the company that owns this GL account object */
		companyid: number;
		/** The primary key of this GL account */
		glaccountid: number;
	};
	'glAccounts.get': {
		/** The ID of the company that owns this GL account object */
		companyid: number;
		/** The primary key of this GL account */
		glaccountid: number;
	};
	'glAccounts.list': {
		/** The ID of the company that owns these GL accounts */
		companyid: number;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* companyId, meta, defaultItem */
		filter?: string;
		/** A comma separated list of objects to fetch underneath this company. Any object with a URL path underneath this company can be fetched by specifying its name. */
		include?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'glAccounts.update': {
		/** The ID of the company that owns this GL Account object */
		companyid: number;
		/** The primary key of this GL Account */
		glaccountid: number;
		/** The entity use code */
		entityUseCode?: string;
		/** The "effective from" date */
		effectiveDate?: string;
		/** The end date */
		endDate?: string;
		defaultItem?: AvalaraInt64TaxProfileObjectReferenceModelInput;
		/** The GL account code */
		glAccountCode: string;
	};
	'globalCompliance.getTaxRegion': {
		/** The ID of the tax region to retrieve. */
		id: number;
	};
	'globalCompliance.listStateConfigs': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* endDate, hasBoundary, createDate */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'globalCompliance.listTaxRates': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* createDate, source, currencyCode, uomId */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'globalCompliance.listTaxRegionJurisdictions': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* createDate */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'globalCompliance.listTaxRegions': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* county, city, taxRegionSignatureCode, effDate, endDate, createDate, jurisdictions */
		filter?: string;
		/** A comma separated list of objects to fetch underneath this tax region. Supports "Jurisdictions". */
		include?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'itemSyncRegistrations.create': {
		/** The ID of the company for which you want to create the registration. */
		companyId: number;
		items: Array<AvalaraItemReverseSyncRegistrationInputModelInput>;
	};
	'itemSyncRegistrations.delete': {
		/** The ID of the company that owns this registration. */
		companyId: number;
		/** The ID of the registration to delete. */
		registrationId: number;
	};
	'itemSyncRegistrations.get': {
		/** The ID of the company that owns this registration. */
		companyId: number;
		/** The ID of the registration. */
		registrationId: number;
	};
	'itemSyncRegistrations.list': {
		/** The ID of the company that owns the webhook registrations. */
		companyId: number;
	};
	'itemSyncRegistrations.update': {
		/** The ID of the company that owns this registration. */
		companyId: number;
		/** The ID of the registration to update. */
		registrationId: number;
		/** The webhook callback URL that the connector exposes to receive notifications. */
		url?: string;
		/** The registration delivery channel (for example, Webhook). Omit to leave the persisted value unchanged. */
		typeName?: 'Webhook';
		/** The list of events this registration subscribes to. */
		events?: Array<'HSCodeAssigned'>;
	};
	'items.aiSearch': {
		/** The ID of the company that owns these items */
		companyId: number;
		/** Natural language query to search for items */
		query: string;
	};
	'items.batchDeleteClassifications': {
		/** The ID of the company that owns this item. */
		companyId: number;
		/** The ID of the item you wish to delete the classifications. */
		itemId: number;
	};
	'items.batchDeleteCustomParameters': {
		/** The ID of the company that owns this item. */
		companyId: number;
		/** The ID of the item you wish to delete the custom parameters. */
		itemId: number;
	};
	'items.batchDeleteParameters': {
		/** The ID of the company that owns this item. */
		companyId: number;
		/** The ID of the item you wish to delete the parameters. */
		itemId: number;
	};
	'items.bulkUpload': {
		/** The ID of the company that owns this items. */
		companyId: number;
		/** Optional. The `X-Avalara-Batch-Id` header (for example: `batchv2-98421`). Ties chunks of one source file together; consumed by downstream services. */
		batchId?: string;
		/** Optional. The `X-Avalara-Is-Last-Chunk` header. Accepts the string values `true` or `false`. Marks the final chunk of a file; consumed by downstream services. */
		isLastChunk?: string;
		/** Optional. The `X-Avalara-Tax-Mode` header (for example: `HIGH`). Governs downstream ICP tax code classification; consumed by downstream services. */
		taxMode?: string;
		/** List of items */
		items?: Array<AvalaraItemModelInput>;
	};
	'items.create': {
		/** The ID of the company that owns this item. */
		companyId: number;
		/** If true then Indix api will be called synchronously to get tax code recommendations. */
		processRecommendationsSynchronously?: boolean;
		/** Optional. The `X-Avalara-Tax-Mode` header (for example: `HIGH`). Governs downstream ICP tax code classification; consumed by downstream services. */
		taxMode?: string;
		items: Array<AvalaraItemModelInput>;
	};
	'items.createClassifications': {
		/** The company id. */
		companyId: number;
		/** The item id. */
		itemId: number;
		items: Array<AvalaraItemClassificationInputModelInput>;
	};
	'items.createCustomParameters': {
		/** The ID of the company that owns this item custom parameter. */
		companyId: number;
		/** The item id. */
		itemId: number;
		items?: Array<AvalaraItemCustomParametersModelInput>;
	};
	'items.createHsDutyDetail': {
		/** The ID of the company for which you want to create these duty quotes. */
		companyId: number;
		/** The ID of the item for which you want to create duty quotes. */
		itemId: number;
		items: Array<AvalaraItemHSDutyDetailModelInput>;
	};
	'items.createParameters': {
		/** The ID of the company that owns this item parameter. */
		companyId: number;
		/** The item id. */
		itemId: number;
		items: Array<AvalaraItemParameterModelInput>;
	};
	'items.createTags': {
		/** The ID of the company that defined these items */
		companyId: number;
		/** The ID of the item as defined by the company that owns this tag. */
		itemId: number;
		items: Array<AvalaraItemTagDetailInputModelInput>;
	};
	'items.createTaxCodeBatch': {
		/** The ID of the company to get tax code recommendations for. */
		companyId: number;
		/** Controls how thorough the tax code recommendation is. `low` is the fastest. `medium` is slower and more thorough. `high` is the slowest and most thorough, can take up to 36 seconds, and accepts only one item per request (more than one returns 400 Bad Request). An unrecognized value returns 400… */
		thinkingMode?: string;
		items: Array<AvalaraItemTaxcodeRecommendationBatchesInputModelInput>;
	};
	'items.createTaxCodeClassificationRequest': {
		/** The ID of the company that creates this request. */
		companyId: number;
		/** Item ids for which classification has to be initiated */
		itemIds?: Array<number>;
	};
	'items.delete': {
		/** The ID of the company that owns this item. */
		companyId: number;
		/** The ID of the item you wish to delete. */
		id: number;
	};
	'items.deleteBatchTaxCodeRecommendations': {
		/** The unique ID of the company. */
		companyId: number;
		/** The unique ID of the batch to delete. */
		batchId: number;
	};
	'items.deleteCatalogue': {
		/** The ID of the company that owns this item. */
		companyId: number;
		/** The code of the item you want to delete. */
		itemCode: string;
	};
	'items.deleteClassification': {
		/** The company id. */
		companyId: number;
		/** The item id. */
		itemId: number;
		/** The item classification id. */
		id: number;
	};
	'items.deleteCustomParameter': {
		/** The company id */
		companyId: number;
		/** The item id */
		itemId: number;
		/** The custom parameter id */
		id: number;
	};
	'items.deleteHsCodeClassificationStatus': {
		/** The ID of the company to which this item belongs */
		companyId: number;
		/** The ID of the item */
		itemId: number;
		/** The HS Code classification status id. */
		id: string;
	};
	'items.deleteHsDutyDetail': {
		/** The ID of the company. */
		companyId: number;
		/** The ID of the item. */
		itemId: number;
		/** The country of import (required). */
		countryOfImport: string;
	};
	'items.deleteImage': {
		/** The unique ID of the company. */
		companyId: number;
		/** The unique ID of the item. */
		itemId: number;
		/** The unique ID of the image to delete. */
		imageId: string;
	};
	'items.deleteParameter': {
		/** The company id */
		companyId: number;
		/** The item id */
		itemId: number;
		/** The parameter id */
		id: number;
	};
	'items.deleteTag': {
		/** The ID of the company that defined these items */
		companyId: number;
		/** The ID of the item as defined by the company that owns this tag. */
		itemId: number;
		/** The ID of the item tag detail you wish to delete. */
		itemTagDetailId: number;
	};
	'items.deleteTags': {
		/** The ID of the company that defined these items. */
		companyId: number;
		/** The ID of the item as defined by the company that owns this tag. */
		itemId: number;
	};
	'items.dismissHsCodeClassificationStatus': {
		/** The ID of the company to which this item belongs. */
		companyId: number;
		/** The ID of the item whose classification status you want to update. */
		itemId: number;
		/** The country of the HS code classification request status record that is to be updated. */
		country: string;
		/** If true, operate against the Schedule B / HTSB (export) code set instead of the default HTS (import) code set. */
		isExport?: boolean;
	};
	'items.fetchHsDutyDetail': {
		/** The ID of the company for which you want to get additional HS Duty Details. */
		companyId: number;
		/** The unique ID of the item for which you want to get additional HS Duty Details. */
		itemId: number;
		items: Array<AvalaraItemHSDutyDetailFetchInputModelInput>;
	};
	'items.get': {
		/** The ID of the company that owns this item object */
		companyId: number;
		/** The primary key of this item */
		id: number;
		/** A comma separated list of additional data to retrieve. */
		include?: string;
	};
	'items.getBatchTaxCodeRecommendations': {
		/** The ID of the company that owns the batch. */
		companyId: number;
		/** The ID of the batch, as returned by CreateTaxcodeBatch. */
		batchId: number;
	};
	'items.getClassification': {
		/** The company id. */
		companyId: number;
		/** The item id. */
		itemId: number;
		/** The item classification id. */
		id: number;
	};
	'items.getCustomParameter': {
		/** The company id */
		companyId: number;
		/** The item id */
		itemId: number;
		/** The custom parameter id */
		id: number;
	};
	'items.getHsCodeClassificationSla': {
		/** The ID of the company for which to retrieve the SLA details. */
		companyId: number;
	};
	'items.getHsDutyDetail': {
		/** The ID of the company. */
		companyId: number;
		/** The ID of the item. */
		itemId: number;
		/** The country of import (required). */
		countryOfImport: string;
	};
	'items.getParameter': {
		/** The company id */
		companyId: number;
		/** The item id */
		itemId: number;
		/** The parameter id */
		id: number;
	};
	'items.getPremiumClassification': {
		/** The ID of the company that owns this item object */
		companyId: number;
		/** The ItemCode of the item for which you want to retrieve premium classification */
		itemCode: string;
		/** The SystemCode for which you want to retrieve premium classification */
		systemCode: string;
		/** Optional: Provide the country for which you want to retrieve the premium classification. */
		country?: string;
	};
	'items.getProductImage': {
		/** The unique ID of the company. */
		companyId: number;
		/** The unique ID of the item. */
		itemId: number;
		/** The unique ID of the image to retrieve. */
		imageId: string;
	};
	'items.getSyncTaxCodeRecommendations': {
		/** The ID of the company to get tax code recommendations for. */
		companyId: number;
		/** Controls how thorough the tax code recommendation is. `low` is the fastest. `medium` is slower and more thorough. `high` is the slowest and most thorough, can take up to 36 seconds, and accepts only one item per request (more than one returns 400 Bad Request). An unrecognized value returns 400… */
		thinkingMode?: string;
		items: Array<AvalaraItemTaxcodeRecommendationBatchesInputModelInput>;
	};
	'items.getTags': {
		/** The ID of the company that defined these items */
		companyId: number;
		/** The ID of the item as defined by the company that owns this tag. */
		itemId: number;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* tagName */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
	};
	'items.getTaxCodeRecommendations': {
		companyId: number;
		itemId: number;
	};
	'items.initiateHsCodeClassification': {
		/** The ID of the company for which you want to create this HS code classification request. */
		companyId: number;
		items?: Array<AvalaraItemHSCodeClassificationInputModelInput>;
	};
	'items.list': {
		/** The ID of the company that defined these items */
		companyId: number;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* source, sourceEntityId, itemType, upc, summary, classifications, parameters, customParameters,… */
		filter?: string;
		/** A comma separated list of additional data to retrieve. */
		include?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
		/** Tag Name on the basis of which you want to filter Items */
		tagName?: string;
		/** A comma separated list of item status on the basis of which you want to filter Items */
		itemStatus?: string;
		/** Tax code recommendation status on the basis of which you want to filter Items */
		taxCodeRecommendationStatus?: string;
		/** HS code classification status on the basis of which you want to filter items. */
		hsCodeClassificationStatus?: string;
		/** A comma-separated list of countries for which the HS code is assigned and based on which you want to filter the items. */
		hsCodeExistsInCountries?: string;
		/** A comma-separated list of countries for which the HS code is not assigned and based on which you want to filter the items. */
		hsCodeDoesNotExistsInCountries?: string;
	};
	'items.listAll': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* source, sourceEntityId, itemType, upc, summary, classifications, parameters, customParameters,… */
		filter?: string;
		/** A comma separated list of additional data to retrieve. */
		include?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'items.listBySystemCode': {
		/** The ID of the company that defined these items */
		companyId: number;
		/** System code on the basis of which you want to filter Items */
		systemCode: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
		/** Filter */
		filter?: string;
	};
	'items.listByTag': {
		/** The ID of the company that defined these items. */
		companyId: number;
		/** The master tag to be associated with item. */
		tag: string;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* source, sourceEntityId, itemType, upc, summary, classifications, parameters, customParameters,… */
		filter?: string;
		/** A comma separated list of additional data to retrieve. */
		include?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'items.listClassifications': {
		/** The company id. */
		companyId: number;
		/** The item id. */
		itemId: number;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* productCode, systemCode, country, IsPremium, ClassificationEvent */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'items.listCustomParameters': {
		/** The company id */
		companyId: number;
		/** The item id */
		itemId: number;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* id, name, value */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'items.listImportRestrictions': {
		/** The ID of the company that owns this item object */
		companyId: number;
		/** ItemCode for the item */
		itemCode: string;
		/** Country for which you want the restrictions for the Item. */
		countryOfImport: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'items.listParameters': {
		/** The company id */
		companyId: number;
		/** The item id */
		itemId: number;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* name, unit, isNeededForCalculation, isNeededForReturns, isNeededForClassification */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'items.listPremiumClassifications': {
		/** The ID of the company that owns this item object. */
		companyId: number;
		/** The item code of the item for which you want to retrieve premium classification. */
		itemCode: string;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* HsCode, justification, createdDate, createdUserId */
		filter?: string;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
	};
	'items.listRecommendedParameters': {
		/** Company Identifier. */
		companyId: number;
		/** Item Identifier. */
		itemId: number;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* serviceTypes, regularExpression, attributeSubType, values */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'items.patch': {
		/** The ID of the company that this item belongs to. */
		companyId: number;
		/** The ID of the item you want to update. */
		id: number;
		operations?: Array<AvalaraOperationInput>;
	};
	'items.syncCatalogue': {
		/** The ID of the company that owns this item. */
		companyId: number;
		items: Array<AvalaraItemCatalogueInputModelInput>;
	};
	'items.update': {
		/** The ID of the company that this item belongs to. */
		companyId: number;
		/** The ID of the item you wish to update */
		id: number;
		/** If true then Set recommendation status to RecommendationSelected */
		isRecommendationSelected?: boolean;
		/** If true then Set recommendation status to RecommendationRejected, When the taxCode recommendation status is RecommendationAvailable. Else will be thrown as error */
		isRecommendationRejected?: boolean;
		/** A unique code representing this item. */
		itemCode: string;
		/** The unique ID number of the tax code that is applied when selling this item. When creating or updating an item, you can either specify the Tax Code ID number or the Tax Code string; you do not need to specify both values. */
		taxCodeId?: number;
		/** The unique code string of the Tax Code that is applied when selling this item. When creating or updating an item, you can either specify the Tax Code ID number or the Tax Code string; you do not need to specify both values. Supports $filter (e.g. taxCode eq 'P0000000') for Avalara system tax… */
		taxCode?: string;
		/** A friendly description of this item in your product catalog. */
		description: string;
		/** A way to group similar items. */
		itemGroup?: string;
		/** A category of product */
		category?: string;
		/** Source of creation of this. */
		source?: string;
		/** The unique identifier of this item at the source */
		sourceEntityId?: string;
		/** Type of item */
		itemType?: string;
		/** Universal unique code for item Deprecated - As of 6/25/2024, this field is deprecated. Instead of using this field, you can pass this value as a parameter. `The parameter name is UPC`. */
		upc?: string;
		/** Long Summary for Item Deprecated - As of 6/25/2024, this field is deprecated. Instead of using this field, you can pass this value as a parameter. `The parameter name is Summary`. */
		summary?: string;
		/** List of classifications that belong to this item. A single classification consists of a productCode and a systemCode for a particular item. Please note: `taxCode` (ProductCode for SystemCode `AVATAXCODE`) is being removed from `classifications`. You can still find it in the `taxCode` field. */
		classifications?: Array<AvalaraClassificationModelInput>;
		/** List of item parameters. */
		parameters?: Array<AvalaraItemParameterModelInput>;
		/** List of item custom parameters */
		customParameters?: Array<AvalaraItemCustomParametersModelInput>;
		/** List of item tags. */
		tags?: Array<AvalaraItemTagDetailInputModelInput>;
		/** Additional key-description of the product. */
		properties?: Record<string, string>;
		/** List of item status */
		itemStatus?: Array<AvalaraItemStatusOutputModelInput>;
		taxCodeRecommendationStatus?: AvalaraTaxCodeRecommendationStatusOutputModelInput;
		/** Item tax code recommendations */
		taxCodeRecommendations?: Array<AvalaraTaxCodeRecommendationOutputModelInput>;
		taxCodeDetails?: AvalaraItemTaxCodeDetailsOutputModelInput;
		/** List of item parameters */
		hsCodeClassificationStatus?: Array<AvalaraItemHSCodeClassificationStatusModelInput>;
		image?: AvalaraItemImageDetailsModelInput;
	};
	'items.updateClassification': {
		/** The company id. */
		companyId: number;
		/** The item id. */
		itemId: number;
		/** The item classification id. */
		id: number;
		/** The product code of an item in a given system. */
		productCode: string;
		/** The system code in which the product belongs. */
		systemCode?: string;
		/** The country associated with the product. */
		country?: string;
	};
	'items.updateCustomParameter': {
		/** The company id. */
		companyId: number;
		/** The item id */
		itemId: number;
		/** The item custom parameter id */
		id: number;
		/** A unique code representing this item custom parameter. */
		name: string;
		/** The value of the custom parameter for this item. When creating or updating an item, you can specify custom parameter values to store additional metadata or business-specific information. */
		value: string;
	};
	'items.updateHsDutyDetail': {
		/** The ID of the company for which you want to update these duty quotes. */
		companyId: number;
		/** The ID of the item for which you want to update duty quotes. */
		itemId: number;
		items: Array<AvalaraItemHSDutyDetailModelInput>;
	};
	'items.updateImage': {
		/** The unique ID of the company. */
		companyId: number;
		/** The unique ID of the item. */
		itemId: number;
		/** The unique ID of the image to update. */
		imageId: string;
		imageFile: FileInput;
	};
	'items.updateParameter': {
		/** The company id. */
		companyId: number;
		/** The item id */
		itemId: number;
		/** The item parameter id */
		id: number;
		/** The parameter's name. */
		name: string;
		/** The value for the parameter. */
		value: string;
		/** The unit of measurement code for the parameter. */
		unit?: string;
	};
	'items.uploadImage': {
		/** The unique ID of the company. */
		companyId: number;
		/** The unique ID of the item. */
		itemId: number;
		imageFile: FileInput;
	};
	'items.upsertClassifications': {
		/** The company ID. */
		companyId: number;
		/** The item ID. */
		itemId: number;
		/** If true, classify against the Schedule B / HTSB (export) code set instead of the default HTS (import) code set. */
		isExport?: boolean;
		items?: Array<AvalaraItemClassificationInputModelInput>;
	};
	'items.upsertCustomParameter': {
		/** The company id. */
		companyId: number;
		/** The item id */
		itemId: number;
		items?: Array<AvalaraItemCustomParametersModelInput>;
	};
	'items.upsertParameter': {
		/** The ID of the company that this item belongs to. */
		companyId: number;
		/** The ID of the item you want to update. */
		itemId: number;
		items?: Array<AvalaraItemParameterModelInput>;
	};
	'items.verifyHsCode': {
		/** The unique ID of the company */
		companyId: number;
		items?: Array<AvalaraItemHSCodeVerificationInputModelInput>;
	};
	'jobs.create': {
		/** The unique ID number of the company */
		companyId: number;
		/** The job number of this job. */
		jobNumber?: string;
		/** The name of this job. */
		name?: string;
		exposureZone?: AvalaraExposureZoneModelInput;
		/** A list of phases associated with this job. You can fetch this data by specifying `$include=phases` when calling a job fetch API. Use `$include=phases,tasks` to also expand the tasks within each phase. */
		phases?: Array<AvalaraJobPhaseModelInput>;
	};
	'jobs.createPhase': {
		/** The unique ID number of the company */
		companyId: number;
		/** The unique ID number of the job */
		jobId: number;
		/** The name of this phase. */
		name?: string;
		/** The unique code for this phase. */
		phaseCode?: string;
		/** A list of tasks within this phase. */
		tasks?: Array<AvalaraJobTaskModelInput>;
	};
	'jobs.createTask': {
		/** The unique ID number of the company */
		companyId: number;
		/** The unique ID number of the job */
		jobId: number;
		/** The unique ID number of the phase */
		phaseId: number;
		/** The name of this task. */
		name?: string;
		/** The unique code for this task. */
		taskCode?: string;
	};
	'jobs.delete': {
		/** The unique ID number of the company */
		companyId: number;
		/** The unique ID number of the job to delete */
		id: number;
	};
	'jobs.deletePhase': {
		/** The unique ID number of the company */
		companyId: number;
		/** The unique ID number of the job */
		jobId: number;
		/** The unique ID number of the phase to delete */
		phaseId: number;
	};
	'jobs.deleteTask': {
		/** The unique ID number of the company */
		companyId: number;
		/** The unique ID number of the job */
		jobId: number;
		/** The unique ID number of the phase */
		phaseId: number;
		/** The unique ID number of the task to delete */
		taskId: number;
	};
	'jobs.get': {
		/** The unique ID number of the company */
		companyId: number;
		/** The unique ID number of the job */
		id: number;
		/** OPTIONAL: A comma separated list of special fetch options. You can specify one or more of the following: * phases - Retrieves the list of phases for this job. * tasks - Retrieves the list of tasks within each phase. Tasks are nested under phases, so requesting `tasks` will also expand `phases`. */
		include?: string;
	};
	'jobs.list': {
		/** The unique ID number of the company */
		companyId: number;
		/** OPTIONAL: A comma separated list of special fetch options. You can specify one or more of the following: * phases - Retrieves the list of phases for each job. * tasks - Retrieves the list of tasks within each phase. Tasks are nested under phases */
		include?: string;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* exposureZone, phases */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'jobs.update': {
		/** The unique ID number of the company */
		companyId: number;
		/** The unique ID number of the job to update */
		id: number;
		/** The job number of this job. */
		jobNumber?: string;
		/** The name of this job. */
		name?: string;
		exposureZone?: AvalaraExposureZoneModelInput;
		/** A list of phases associated with this job. You can fetch this data by specifying `$include=phases` when calling a job fetch API. Use `$include=phases,tasks` to also expand the tasks within each phase. */
		phases?: Array<AvalaraJobPhaseModelInput>;
	};
	'jobs.updatePhase': {
		/** The unique ID number of the company */
		companyId: number;
		/** The unique ID number of the job */
		jobId: number;
		/** The unique ID number of the phase */
		phaseId: number;
		/** The name of this phase. */
		name?: string;
		/** The unique code for this phase. */
		phaseCode?: string;
		/** A list of tasks within this phase. */
		tasks?: Array<AvalaraJobTaskModelInput>;
	};
	'jobs.updateTask': {
		/** The unique ID number of the company */
		companyId: number;
		/** The unique ID number of the job */
		jobId: number;
		/** The unique ID number of the phase */
		phaseId: number;
		/** The unique ID number of the task */
		taskId: number;
		/** The name of this task. */
		name?: string;
		/** The unique code for this task. */
		taskCode?: string;
	};
	'jurisdictionOverrides.create': {
		/** The ID of the account that owns this override */
		accountId: number;
		items: Array<AvalaraJurisdictionOverrideModelInput>;
	};
	'jurisdictionOverrides.delete': {
		/** The ID of the account that owns this override */
		accountId: number;
		/** The ID of the override you wish to delete */
		id: number;
	};
	'jurisdictionOverrides.get': {
		/** The ID of the account that owns this override */
		accountId: number;
		/** The primary key of this override */
		id: number;
	};
	'jurisdictionOverrides.list': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* country, Jurisdictions */
		filter?: string;
		/** A comma separated list of additional data to retrieve. */
		include?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'jurisdictionOverrides.listByAccount': {
		/** The ID of the account that owns this override */
		accountId: number;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* country, Jurisdictions */
		filter?: string;
		/** A comma separated list of additional data to retrieve. */
		include?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'jurisdictionOverrides.update': {
		/** The ID of the account that this jurisdictionoverride belongs to. */
		accountId: number;
		/** The ID of the jurisdictionoverride you wish to update */
		id: number;
		/** A description of why this jurisdiction override was created. */
		description: string;
		/** The street address of the physical location affected by this override. */
		line1?: string;
		/** The city address of the physical location affected by this override. */
		city?: string;
		/** Name or ISO 3166 code identifying the region within the country to be affected by this override. Note that only United States addresses are affected by the jurisdiction override system. This field supports many different region identifiers: * Two and three character ISO 3166 region codes * Fully… */
		region: string;
		/** The postal code of the physical location affected by this override. */
		postalCode: string;
		/** The date when this override first takes effect. Set this value to null to affect all dates up to the end date. */
		effectiveDate?: string | null;
		/** The date when this override will cease to take effect. Set this value to null to never expire. */
		endDate?: string | null;
		/** A list of the tax jurisdictions that will be assigned to this overridden address. */
		jurisdictions: Array<AvalaraJurisdictionModelInput>;
		/** The TaxRegionId of the new location affected by this jurisdiction override. */
		taxRegionId: number;
		/** The radius, in miles, associated with this jurisdiction override. Supported values are 5, 10, 20, 30, and 40. New overrides default to 5 when omitted */
		radius?: 5 | 10 | 20 | 30 | 40;
		/** True if this is a default boundary */
		isDefault?: boolean;
	};
	'locations.create': {
		/** The ID of the company that owns this location. */
		companyId: number;
		items: Array<AvalaraLocationModelInput>;
	};
	'locations.createParameters': {
		/** The ID of the company that owns this location parameter. */
		companyId: number;
		/** The location id. */
		locationId: number;
		items: Array<AvalaraLocationParameterModelInput>;
	};
	'locations.delete': {
		/** The ID of the company that owns this location. */
		companyId: number;
		/** The ID of the location you wish to delete. */
		id: number;
	};
	'locations.deleteParameter': {
		/** The company id */
		companyId: number;
		/** The location id */
		locationId: number;
		/** The parameter id */
		id: number;
	};
	'locations.get': {
		/** The ID of the company that owns this location */
		companyId: number;
		/** The primary key of this location */
		id: number;
		/** A comma separated list of additional data to retrieve. */
		include?: string;
	};
	'locations.getParameter': {
		/** The company id */
		companyId: number;
		/** The location id */
		locationId: number;
		/** The parameter id */
		id: number;
	};
	'locations.list': {
		/** The ID of the company that owns these locations */
		companyId: number;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* isMarketplaceOutsideUsa, settings, parameters */
		filter?: string;
		/** A comma separated list of additional data to retrieve. */
		include?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'locations.listAll': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* isMarketplaceOutsideUsa, settings, parameters */
		filter?: string;
		/** A comma separated list of additional data to retrieve. You may specify `LocationSettings` to retrieve location settings. */
		include?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'locations.listParameters': {
		/** The company id */
		companyId: number;
		/** The ID of the location */
		locationId: number;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* name, unit */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'locations.update': {
		/** The ID of the company that this location belongs to. */
		companyId: number;
		/** The ID of the location you wish to update */
		id: number;
		/** A code that identifies this location. Must be unique within your company. */
		locationCode: string;
		/** A friendly name for this location. */
		description?: string;
		/** Indicates whether this location is a physical place of business or a temporary salesperson location. */
		addressTypeId: 'Location' | 'Salesperson' | 'Marketplace';
		/** Indicates the type of place of business represented by this location. */
		addressCategoryId:
			| 'Storefront'
			| 'MainOffice'
			| 'Warehouse'
			| 'Salesperson'
			| 'Other'
			| 'SellerRemitsTax'
			| 'MarketplaceRemitsTax'
			| 'NonPhysical'
			| 'Vendor';
		/** Indicates whether the Marketplace is outside or in USA */
		isMarketplaceOutsideUsa?: boolean;
		/** The first line of the physical address of this location. */
		line1?: string;
		/** The second line of the physical address of this location. */
		line2?: string;
		/** The third line of the physical address of this location. */
		line3?: string;
		/** The city of the physical address of this location. */
		city?: string;
		/** The county name of the physical address of this location. Not required. */
		county?: string;
		/** Name or ISO 3166 code identifying the region within the country of the physical address of this location. This field supports many different region identifiers: * Two and three character ISO 3166 region codes * Fully spelled out names of the region in ISO supported languages * Common alternative… */
		region?: string;
		/** The postal code or zip code of the physical address of this location. */
		postalCode?: string;
		/** Name or ISO 3166 code identifying the country of the physical address of this location. This field supports many different country identifiers: * Two character ISO 3166 codes * Three character ISO 3166 codes * Fully spelled out names of the country in ISO supported languages * Common alternative… */
		country?: string;
		/** Geospatial latitude measurement, in Decimal Degrees floating point format. If provided along with longitude, these coordinates will be used for tax calculations and will take precedence over the address fields. */
		latitude?: number;
		/** Geospatial longitude measurement, in Decimal Degrees floating point format. If provided along with latitude, these coordinates will be used for tax calculations and will take precedence over the address fields. */
		longitude?: number;
		/** Set this flag to true to indicate that this is the default location for this company. */
		isDefault?: boolean;
		/** Set this flag to true to indicate that this location has been registered with a tax authority. */
		isRegistered?: boolean;
		/** If this location has a different business name from its legal entity name, specify the "Doing Business As" name for this location. */
		dbaName?: string;
		/** A friendly name for this location. */
		outletName?: string;
		/** The date when this location was opened for business, or null if not known. */
		effectiveDate?: string;
		/** If this place of business has closed, the date when this location closed business. */
		endDate?: string;
		/** The date when this location was registered with a tax authority. Not required. */
		registeredDate?: string;
		/** Extra information required by certain jurisdictions for filing. For a list of settings recognized by Avalara, query the endpoint "/api/v2/definitions/locationquestions". To determine the list of settings required for this location, query the endpoint "/api/v2/companies/(id)/locations/(id)/validate". */
		settings?: Array<AvalaraLocationSettingModelInput>;
	};
	'locations.updateParameter': {
		/** The company id. */
		companyId: number;
		/** The location id */
		locationId: number;
		/** The location parameter id */
		id: number;
		/** The parameter's name. */
		name: string;
		/** The parameter's value. */
		unit?: string;
		/** The value of the parameter. */
		value: string;
	};
	'locations.validate': {
		/** The ID of the company that owns this location */
		companyId: number;
		/** The primary key of this location */
		id: number;
	};
	'multiDocument.adjust': {
		/** The transaction code for this MultiDocument transaction */
		code: string;
		/** The transaction type for this MultiDocument transaction */
		type:
			| 'SalesOrder'
			| 'SalesInvoice'
			| 'PurchaseOrder'
			| 'PurchaseInvoice'
			| 'ReturnOrder'
			| 'ReturnInvoice'
			| 'InventoryTransferOrder'
			| 'InventoryTransferInvoice'
			| 'ReverseChargeOrder'
			| 'ReverseChargeInvoice'
			| 'CustomsInvoice'
			| 'CustomsOrder'
			| 'InventoryTransferOutboundInvoice'
			| 'InventoryTransferOutboundOrder'
			| 'Any';
		/** Specifies objects to include in this fetch call */
		include?: string;
		/** A reason code indicating why this adjustment was made */
		adjustmentReason:
			| 'NotAdjusted'
			| 'SourcingIssue'
			| 'ReconciledWithGeneralLedger'
			| 'ExemptCertApplied'
			| 'PriceAdjusted'
			| 'ProductReturned'
			| 'ProductExchanged'
			| 'BadDebt'
			| 'Other'
			| 'Offline'
			| 'Offset';
		/** If the AdjustmentReason is "Other", specify the reason here. This is required when the AdjustmentReason is 8 (Other). */
		adjustDescription?: string;
		newTransaction: AvalaraCreateMultiDocumentModelInput;
	};
	'multiDocument.audit': {
		/** The transaction code for this MultiDocument transaction */
		code: string;
		/** The transaction type for this MultiDocument transaction */
		type:
			| 'SalesOrder'
			| 'SalesInvoice'
			| 'PurchaseOrder'
			| 'PurchaseInvoice'
			| 'ReturnOrder'
			| 'ReturnInvoice'
			| 'InventoryTransferOrder'
			| 'InventoryTransferInvoice'
			| 'ReverseChargeOrder'
			| 'ReverseChargeInvoice'
			| 'CustomsInvoice'
			| 'CustomsOrder'
			| 'InventoryTransferOutboundInvoice'
			| 'InventoryTransferOutboundOrder'
			| 'Any';
	};
	'multiDocument.commit': {
		/** Represents the unique code of this MultiDocument transaction. A MultiDocument transaction is uniquely identified by its `accountId`, `code`, and `type`. /// */
		code: string;
		/** Represents the document type of this MultiDocument transaction. For more information about document types, see [DocumentType](https://developer.avalara.com/api-reference/avatax/rest/v2/models/enums/DocumentType/). A MultiDocument transaction is uniquely identified by its `accountId`, `code`, and… */
		type?:
			| 'SalesOrder'
			| 'SalesInvoice'
			| 'PurchaseOrder'
			| 'PurchaseInvoice'
			| 'ReturnOrder'
			| 'ReturnInvoice'
			| 'InventoryTransferOrder'
			| 'InventoryTransferInvoice'
			| 'ReverseChargeOrder'
			| 'ReverseChargeInvoice'
			| 'CustomsInvoice'
			| 'CustomsOrder'
			| 'InventoryTransferOutboundInvoice'
			| 'InventoryTransferOutboundOrder'
			| 'Any';
		/** Set this value to be `true` to commit this transaction. Committing a transaction allows it to be reported on a tax filing. Uncommitted transactions will not be reported. */
		commit: boolean;
	};
	'multiDocument.create': {
		/** Specifies objects to include in the response after transaction is created */
		include?: string;
		/** The transaction code of the MultiDocument transaction. All individual transactions within this MultiDocument object will have this code as a prefix. If you leave the `code` field blank, a GUID will be assigned. */
		code?: string;
		/** Lines that will appear on the invoice. For a MultiDocument transaction, each line may represent a different company or reporting location code. AvaTax will separate this MultiDocument transaction object into many different transactions, one for each pair of legal entities, so that each legal… */
		lines: Array<AvalaraMultiDocumentLineItemModelInput>;
		/** Set this value to true to allow this API call to adjust the MultiDocument model if one already exists. If you omit this field, or if the value is `null`, you will receive an error if you try to create two MultiDocument objects with the same `code`. */
		allowAdjust?: boolean;
		/** Specifies the type of document to create. A document type ending with `Invoice` is a permanent transaction that will be recorded in AvaTax. A document type ending with `Order` is a temporary estimate that will not be preserved. If you omit this value, the API will assume you want to create a… */
		type?:
			| 'SalesOrder'
			| 'SalesInvoice'
			| 'PurchaseOrder'
			| 'PurchaseInvoice'
			| 'ReturnOrder'
			| 'ReturnInvoice'
			| 'InventoryTransferOrder'
			| 'InventoryTransferInvoice'
			| 'ReverseChargeOrder'
			| 'ReverseChargeInvoice'
			| 'CustomsInvoice'
			| 'CustomsOrder'
			| 'InventoryTransferOutboundInvoice'
			| 'InventoryTransferOutboundOrder'
			| 'Any';
		/** Company Code - Specify the code of the company creating this transaction here. If you leave this value null, your account's default company will be used instead. */
		companyCode?: string;
		/** Transaction Date - The date on the invoice, purchase order, etc. AvaTax accepts date values in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format and stores the date as `yyyy-MM-dd`. By default, this date will be used to calculate the tax rates for the transaction. If you want to use a… */
		date: string;
		/** Salesperson Code - The client application salesperson reference code. */
		salespersonCode?: string;
		/** Customer Code - The client application customer reference code. Note: This field is case sensitive. To have exemption certificates apply, this value should be the same as the one passed to create a customer. */
		customerCode: string;
		/** DEPRECATED - Date: 10/16/2017, Version: 17.11, Message: Please use entityUseCode instead. Customer Usage Type - The client application customer or usage type. */
		customerUsageType?: string;
		/** Entity Use Code - The client application customer or usage type. For a list of available usage types, use [ListEntityUseCodes](https://developer.avalara.com/api-reference/avatax/rest/v2/methods/Definitions/ListEntityUseCodes/) API. */
		entityUseCode?: string;
		/** Discount - The discount amount to apply to the document. This value will be applied only to lines that have the `discounted` flag set to true. If no lines have `discounted` set to true, this discount cannot be applied. */
		discount?: number;
		/** Purchase Order Number for this document. This is required for single use exemption certificates to match the order and invoice with the certificate. */
		purchaseOrderNo?: string;
		/** Exemption Number for this document. If you specify an exemption number for this document, this document will be considered exempt, and you may be asked to provide proof of this exemption certificate in the event that you are asked by an auditor to verify your exemptions. Note: This is same as… */
		exemptionNo?: string;
		addresses?: AvalaraAddressesModelInput;
		/** Special parameters for this transaction. To get a full list of available parameters, please use the [ListParameters](https://developer.avalara.com/api-reference/avatax/rest/v2/methods/Definitions/ListParameters/) endpoint. */
		parameters?: Array<AvalaraTransactionParameterModelInput>;
		/** Custom user fields/flex fields for this transaction. */
		userDefinedFields?: Array<AvalaraTransactionUserDefinedFieldModelInput>;
		/** Customer-provided Reference Code with information about this transaction. This field could be used to reference the original document for a return invoice, or for any other reference purpose. */
		referenceCode?: string;
		/** Sets the sale location code (Outlet ID) for reporting this document to the tax authority. This value is used by Avalara Managed Returns to group documents together by reporting locations for tax authorities that require location-based reporting. */
		reportingLocationCode?: string;
		/** Causes the document to be committed if true. This option is only applicable for invoice document types, not orders. */
		commit?: boolean;
		/** BatchCode for batch operations. */
		batchCode?: string;
		taxOverride?: AvalaraTaxOverrideModelInput;
		taxReconciliation?: AvalaraTaxReconciliationModelInput;
		/** The three-character ISO 4217 currency code representing the ‘invoice currency’ (the currency the transaction was invoiced in). If this is different than the currency the tax liability needs to be reported in, you’ll also need to provide the `exchangeRateCurrencyCode` and the `exchangeRate` for… */
		currencyCode?: string;
		/** Specifies whether the tax calculation is handled Local, Remote, or Automatic (default). This only applies when using an AvaLocal server. */
		serviceMode?: 'Automatic' | 'Local' | 'Remote';
		/** The currency exchange rate from the invoice currency (`currencyCode`) to the reporting currency (`exchangeRateCurrencyCode`). This only needs to be set if the invoice currency and the reporting currency are different. It defaults to 1.0. */
		exchangeRate?: number;
		/** Effective date of the exchange rate. */
		exchangeRateEffectiveDate?: string;
		/** The three-character ISO 4217 currency code representing the ‘reporting currency’ (the currency the transaction’s tax liability needs to be reported in). You can leave this blank if the invoice currency provided in the `currencyCode` field is also the reporting currency. */
		exchangeRateCurrencyCode?: string;
		/** Sets the Point of Sale Lane Code sent by the User for this document. */
		posLaneCode?: string;
		/** VAT business identification number for the customer for this transaction. This number will be used for all lines in the transaction, except for those lines where you have defined a different business identification number. If you specify a VAT business identification number for the customer in… */
		businessIdentificationNo?: string;
		/** Specifies if the transaction should have value-added and cross-border taxes calculated with the seller as the importer of record. Some taxes only apply if the seller is the importer of record for a product. In cases where companies are working together to ship products, there may be mutual… */
		isSellerImporterOfRecord?: boolean;
		/** User-supplied description for this transaction. */
		description?: string;
		/** User-supplied email address relevant for this transaction. */
		email?: string;
		/** If the user wishes to request additional debug information from this transaction, specify a level higher than `normal`. */
		debugLevel?: 'Normal' | 'Diagnostic';
		/** The name of the supplier / exporter / seller. For sales doctype enter the name of your own company for which you are reporting. For purchases doctype enter the name of the supplier you have purchased from. */
		customerSupplierName?: string;
		/** Vendor name for accounts payable transactions when no active ECM vendor exists. */
		vendorName?: string;
		/** The Id of the datasource from which this transaction originated. This value will be overridden by the system to take the datasource Id from the call header. */
		dataSourceId?: number;
		/** Delivery Terms (or Incoterms) refer to agreed-upon conditions between a buyer and a seller for the delivery of goods. They are three-letter trade terms that describe the practical arrangements for the delivery of goods from sellers to buyers and set out the obligations, costs, and risks between… */
		deliveryTerms?:
			| 'DAP'
			| 'DDP'
			| 'FOB'
			| 'FCA'
			| 'FAS'
			| 'EXW'
			| 'DPU'
			| 'CPT'
			| 'CIP'
			| 'CIF'
			| 'CFR';
	};
	'multiDocument.get': {
		/** The unique ID number of the MultiDocument transaction to retrieve */
		id: number;
		/** Specifies objects to include in the response after transaction is created */
		include?: string;
	};
	'multiDocument.getByCode': {
		/** The multidocument code to retrieve */
		code: string;
		/** The transaction type to retrieve */
		type:
			| 'SalesOrder'
			| 'SalesInvoice'
			| 'PurchaseOrder'
			| 'PurchaseInvoice'
			| 'ReturnOrder'
			| 'ReturnInvoice'
			| 'InventoryTransferOrder'
			| 'InventoryTransferInvoice'
			| 'ReverseChargeOrder'
			| 'ReverseChargeInvoice'
			| 'CustomsInvoice'
			| 'CustomsOrder'
			| 'InventoryTransferOutboundInvoice'
			| 'InventoryTransferOutboundOrder'
			| 'Any';
		/** Specifies objects to include in the response after transaction is created */
		include?: string;
	};
	'multiDocument.list': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* documents */
		filter?: string;
		/** Specifies objects to include in the response after transaction is created */
		include?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'multiDocument.refund': {
		/** The code of this MultiDocument transaction */
		code: string;
		/** The type of this MultiDocument transaction */
		type:
			| 'SalesOrder'
			| 'SalesInvoice'
			| 'PurchaseOrder'
			| 'PurchaseInvoice'
			| 'ReturnOrder'
			| 'ReturnInvoice'
			| 'InventoryTransferOrder'
			| 'InventoryTransferInvoice'
			| 'ReverseChargeOrder'
			| 'ReverseChargeInvoice'
			| 'CustomsInvoice'
			| 'CustomsOrder'
			| 'InventoryTransferOutboundInvoice'
			| 'InventoryTransferOutboundOrder'
			| 'Any';
		/** Specifies objects to include in the response after transaction is created */
		include?: string;
		/** The transaction code for the refund. This code will be saved to the `ReturnInvoice` transaction, and does not need to match the code of the original sale. */
		refundTransactionCode?: string;
		/** The date of the refund. For customers using Avalara's Managed Returns Service, this date controls the month in which the refund transaction will be reported on a tax filing. */
		refundDate: string;
		/** Type of this refund. To submit a full refund, specify `Full`. To refund only specific lines from the transaction, specify `Partial` and indicate the lines you wish to apply in the `refundLines` field. To refund the tax that was paid in the previous transaction, specify `TaxOnly`. To issue a… */
		refundType?: 'Full' | 'Partial' | 'TaxOnly' | 'Percentage';
		/** The percentage for refund. This value only applies if you choose `refundType = Percentage` or `refundType = Partial`. */
		refundPercentage?: number;
		/** If you chose a refund of type `Partial`, this indicates which lines from the original transaction are being refunded. */
		refundLines?: Array<string>;
		/** A user-defined reference field containing information about this refund. */
		referenceCode?: string;
	};
	'multiDocument.verify': {
		/** Represents the unique code of this MultiDocument transaction. A MultiDocument transaction is uniquely identified by its `accountId`, `code`, and `type`. */
		code: string;
		/** Represents the document type of this MultiDocument transaction. For more information about document types, see [DocumentType](https://developer.avalara.com/api-reference/avatax/rest/v2/models/enums/DocumentType/). A MultiDocument transaction is uniquely identified by its `accountId`, `code`, and… */
		type:
			| 'SalesOrder'
			| 'SalesInvoice'
			| 'PurchaseOrder'
			| 'PurchaseInvoice'
			| 'ReturnOrder'
			| 'ReturnInvoice'
			| 'InventoryTransferOrder'
			| 'InventoryTransferInvoice'
			| 'ReverseChargeOrder'
			| 'ReverseChargeInvoice'
			| 'CustomsInvoice'
			| 'CustomsOrder'
			| 'InventoryTransferOutboundInvoice'
			| 'InventoryTransferOutboundOrder'
			| 'Any';
		/** Set this value if you wish to verify a match between `verifyTransactionDate` and the `documentDate` value on the transaction recorded in AvaTax. If you leave this field empty, we will skip verification for this field. */
		verifyTransactionDate?: string;
		/** Set this value if you wish to verify a match between `verifyTotalAmount` and the `totalAmount` value on the transaction recorded in AvaTax. If you leave this field empty, we will skip verification for this field. */
		verifyTotalAmount?: number;
		/** Set this value if you wish to verify a match between `verifyTotalTax` and the `totalTax` value on the transaction recorded in AvaTax. If you leave this field empty, we will skip verification for this field. */
		verifyTotalTax?: number;
	};
	'multiDocument.void': {
		/** The transaction code for this MultiDocument transaction */
		code: string;
		/** The transaction type for this MultiDocument transaction */
		type:
			| 'SalesOrder'
			| 'SalesInvoice'
			| 'PurchaseOrder'
			| 'PurchaseInvoice'
			| 'ReturnOrder'
			| 'ReturnInvoice'
			| 'InventoryTransferOrder'
			| 'InventoryTransferInvoice'
			| 'ReverseChargeOrder'
			| 'ReverseChargeInvoice'
			| 'CustomsInvoice'
			| 'CustomsOrder'
			| 'InventoryTransferOutboundInvoice'
			| 'InventoryTransferOutboundOrder'
			| 'Any';
		/** Please specify the reason for voiding or cancelling this transaction. To void the transaction, please specify the reason 'DocVoided'. If you do not provide a reason, the void command will fail. */
		reason:
			| 'Unspecified'
			| 'PostFailed'
			| 'DocDeleted'
			| 'DocVoided'
			| 'AdjustmentCancelled';
	};
	'nexus.create': {
		/** The ID of the company that owns this nexus. */
		companyId: number;
		items: Array<AvalaraNexusModelInput>;
	};
	'nexus.createParameters': {
		/** The ID of the company that owns this nexus parameter. */
		companyId: number;
		/** The nexus id. */
		nexusId: number;
		items: Array<AvalaraNexusParameterDetailModelInput>;
	};
	'nexus.declareByAddress': {
		/** The ID of the company that will own this nexus. */
		companyId: number;
		items: Array<AvalaraDeclareNexusByAddressModelInput>;
	};
	'nexus.delete': {
		/** The ID of the company that owns this nexus. */
		companyId: number;
		/** The ID of the nexus you wish to delete. */
		id: number;
		/** If true, deletes all the child nexus if they exist along with parent nexus */
		cascadeDelete?: boolean;
	};
	'nexus.deleteParameter': {
		/** The company id */
		companyId: number;
		/** The nexus id */
		nexusId: number;
		/** The parameter id */
		id: number;
	};
	'nexus.deleteParameters': {
		/** The ID of the company that owns this nexus. */
		companyId: number;
		/** The ID of the nexus you wish to delete the parameters. */
		nexusId: number;
	};
	'nexus.get': {
		/** The ID of the company that owns this nexus object */
		companyId: number;
		/** The primary key of this nexus */
		id: number;
		include?: string;
	};
	'nexus.getByFormCode': {
		/** The ID of the company that owns this nexus object */
		companyId: number;
		/** The form code that we are looking up the nexus for */
		formCode: string;
		include?: string;
	};
	'nexus.getParameter': {
		/** The company id */
		companyId: number;
		/** The nexus id */
		nexusId: number;
		/** The parameter id */
		id: number;
	};
	'nexus.list': {
		/** The ID of the company that owns these nexus objects */
		companyId: number;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* streamlinedSalesTax, isSSTActive, taxTypeGroup, taxAuthorityId, taxName, parameters */
		filter?: string;
		/** A comma separated list of additional data to retrieve. */
		include?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'nexus.listAll': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* streamlinedSalesTax, isSSTActive, taxTypeGroup, taxAuthorityId, taxName, parameters */
		filter?: string;
		/** A comma separated list of additional data to retrieve. */
		include?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'nexus.listByTaxTypeGroup': {
		/** The ID of the company that owns these nexus objects */
		companyId: number;
		/** Name of TaxTypeGroup to filter by */
		taxTypeGroup: string;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* streamlinedSalesTax, isSSTActive, taxTypeGroup, taxAuthorityId, taxName, parameters */
		filter?: string;
		/** A comma separated list of additional data to retrieve. */
		include?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'nexus.listParameters': {
		/** The company id */
		companyId: number;
		/** The nexus id */
		nexusId: number;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* name, unit */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'nexus.update': {
		/** The ID of the company that this nexus belongs to. */
		companyId: number;
		/** The ID of the nexus you wish to update */
		id: number;
		/** Name or ISO 3166 code identifying the country in which this company declared nexus. This field is defined by Avalara. All Avalara-defined fields must match an Avalara-defined nexus object found by calling `ListNexus`. */
		country: string;
		/** Name or ISO 3166 code identifying the region within the country. This field is defined by Avalara. All Avalara-defined fields must match an Avalara-defined nexus object found by calling `ListNexus`. */
		region: string;
		/** DEPRECATED - Date: 12/20/2017, Version: 18.1, Message: Please use jurisdictionTypeId instead. The jurisdiction type of the jurisdiction in which this company declared nexus. */
		jurisTypeId?: 'STA' | 'CTY' | 'CIT' | 'STJ' | 'CNT';
		/** The type of the jurisdiction in which this company declared nexus. This field is defined by Avalara. All Avalara-defined fields must match an Avalara-defined nexus object found by calling `ListNexus`. */
		jurisdictionTypeId: 'Country' | 'State' | 'County' | 'City' | 'Special';
		/** The code identifying the jurisdiction in which this company declared nexus. This field is defined by Avalara. All Avalara-defined fields must match an Avalara-defined nexus object found by calling `ListNexus`. */
		jurisCode: string;
		/** The common name of the jurisdiction in which this company declared nexus. This field is defined by Avalara. All Avalara-defined fields must match an Avalara-defined nexus object found by calling `ListNexus`. */
		jurisName: string;
		/** The date when this nexus began. If not known, set to null. This field is user-selectable and should be provided when creating or updating a nexus object. */
		effectiveDate?: string | null;
		/** If this nexus will end or has ended on a specific date, set this to the date when this nexus ends. This field is user-selectable and should be provided when creating or updating a nexus object. */
		endDate?: string;
		/** The type of nexus that this company is declaring. If you are voluntarily declaring nexus in a jurisdiction, you should select `SalesOrSellersUseTax` for your nexus type option. This option allows you to calculate tax correctly whether you are selling in-state or shipping from an out-of-state… */
		nexusTypeId?:
			| 'None'
			| 'SalesOrSellersUseTax'
			| 'SalesTax'
			| 'SSTVolunteer'
			| 'SSTNonVolunteer'
			| 'SellersUseTax';
		/** Indicates whether this nexus is defined as origin or destination nexus. This field is defined by Avalara. All Avalara-defined fields must match an Avalara-defined nexus object found by calling `ListNexus`. */
		sourcing?: 'Mixed' | 'Destination' | 'Origin';
		/** True if you are also declaring local nexus within this jurisdiction. Many U.S. states have options for declaring nexus in local jurisdictions as well as within the state. This field is defined by Avalara. All Avalara-defined fields must match an Avalara-defined nexus object found by calling… */
		hasLocalNexus?: boolean;
		/** If you are declaring local nexus within this jurisdiction, this indicates whether you are declaring only a specified list of local jurisdictions, all state-administered local jurisdictions, or all local jurisdictions. This field is user-selectable and should be provided when creating or updating… */
		localNexusTypeId?: 'Selected' | 'StateAdministered' | 'All';
		/** Set this value to true if your company has a permanent establishment within this jurisdiction. This field is user-selectable and should be provided when creating or updating a nexus object. */
		hasPermanentEstablishment?: boolean;
		/** Optional - the tax identification number under which you declared nexus. This field is user-selectable and should be provided when creating or updating a nexus object. */
		taxId?: string;
		/** The type group of nexus that this company is declaring Use [ListTaxTypeGroups](https://developer.avalara.com/api-reference/avatax/rest/v2/methods/Definitions/ListTaxTypeGroups/) API for a list of nexus tax type groups. This field is defined by Avalara. All Avalara-defined fields must match an… */
		taxTypeGroup?: string;
		/** The type of nexus that this company is declaring.Replaces NexusTypeId. Use [ListNexusTaxTypeGroups](https://developer.avalara.com/api-reference/avatax/rest/v2/methods/Definitions/ListNexusTaxTypeGroups/) API for a list of nexus tax type groups. This field is defined by Avalara. All… */
		nexusTaxTypeGroup?: string;
		/** A unique ID number of the tax authority that is associated with this nexus. This field is defined by Avalara. All Avalara-defined fields must match an Avalara-defined nexus object found by calling `ListNexus`. */
		taxAuthorityId?: number;
		/** For nexus declarations at the country level, specifies whether this company is considered the importer of record in this nexus region. Some taxes only apply if the seller is the importer of record for a product. In cases where companies are working together to ship products, there may be mutual… */
		isSellerImporterOfRecord?: boolean;
	};
	'nexus.updateParameter': {
		/** The company id. */
		companyId: number;
		/** The nexus id */
		nexusId: number;
		/** The nexus parameter id */
		id: number;
		/** The parameter's name. */
		name: string;
		/** The value for the parameter. */
		value: string;
		/** The unit of measurement code for the parameter. */
		unit?: string;
	};
	'notices.createResponsibilityType': {
		/** The description name of this notice responsibility */
		description?: string;
		/** Defines if the responsibility is active */
		isActive?: boolean;
		/** The sort order of this responsibility */
		sortOrder?: number;
	};
	'notices.createRootCauseType': {
		/** The description name of this notice RootCause */
		description?: string;
		/** Defines if the RootCause is active */
		isActive?: boolean;
		/** The sort order of this RootCause */
		sortOrder?: number;
	};
	'notices.deleteResponsibilityType': {
		/** The unique ID of the responsibility type */
		responsibilityId: number;
	};
	'notices.deleteRootCauseType': {
		/** The unique ID of the root cause type */
		rootCauseId: number;
	};
	'notifications.dismiss': {
		/** The id of the notification you wish to mark as dismissed. */
		id: number;
	};
	'notifications.get': {
		/** The id of the notification to retrieve. */
		id: number;
	};
	'notifications.list': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/). */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'registrar.listServiceTypes': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* system, taxTypeGroupIdSK */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'reports.download': {
		/** The unique ID number of this report */
		id: number;
	};
	'reports.downloadAuditLog': {
		/** The unique ID number of this report */
		id: string;
	};
	'reports.exportAuditLogs': {
		/** The type of the report (e.g., "audit"). */
		reportType?: string;
		/** The list of reports for this audit log report. */
		reports?: Array<AvalaraReportAuditLogReportInputModelInput>;
		/** The start date for the audit log report. */
		startDate?: string;
		/** The end date for the audit log report. */
		endDate?: string;
		/** The compression type for the report output (e.g., "NONE", "GZIP"). */
		compression?: 'NONE' | 'GZIP';
		/** The source of the report (e.g., "AUDITLOGS"). */
		reportSource?: string;
	};
	'reports.exportDocumentLines': {
		/** The unique ID number of the company to report on. */
		companyId: number;
		/** The file format. */
		format?: 'CSV' | 'JSON';
		/** The start date filter for report execution. If no date provided, same date of last month will be used as the startDate. Accepts date in short format yyyy-mm-dd as well as date time stamp */
		startDate?: string;
		/** The end date filter for report execution. If no date provided, today's date will be used as the endDate. Accepts date in short format yyyy-mm-dd as well as date time stamp */
		endDate?: string;
		/** The transactions in the country you wish to run a report. Use "ALL" for all countries Use "ALL Non-US" for all international countries Or use a single 2-char ISO country code */
		country?: string;
		/** The state associated with the transactions you wish to run a report. Use "ALL" for all states or 2-char state code. */
		state?: string;
		/** The type of date to filter your transactions */
		dateFilter?:
			| 'DocumentDate'
			| 'ModifiedDate'
			| 'PaymentDate'
			| 'ReportingDate'
			| 'TaxDate';
		/** The transaction type you want to run a report on */
		docType?: 'All' | 'ConsumerUse' | 'Sales';
		/** The currency your report is displayed in. Accepts "USD" or leave this blank to get all the documents with all the currencies */
		currencyCode?: string;
		/** DEPRECATED - Date: 02/18/2026, Version: 26.3.0, Message: This field is deprecated. Please do not use it. This will be removed from the model on 08/18/2027. Number of partitions (2 - 250) to split the report into. If a value is provided for this property, a value must also be provided for the… */
		numberOfPartitions?: number;
		/** DEPRECATED - Date: 02/18/2026, Version: 26.3.0, Message: This field is deprecated. Please do not use it. This will be removed from the model on 08/18/2027. The zero-based partition number to retrieve in this export request. If a value is provided for this property, a value must also be provided… */
		partition?: number;
		/** If true, include only documents that are locked. If false, include only documents that are not locked. Defaults to false if not specified. */
		isLocked?: boolean;
		/** If set, include only documents associated with these merchantSellerIds.Multiple merchantSellerIds should be sent by comma separated values. */
		merchantSellerIdentifier?: string;
		/** DocumentStatus For documentStatus, accepted values are: Saved, Posted, Committed, Cancelled, Uncommitted, All. Use All to include documents of every supported status. */
		documentStatus?:
			| 'Temporary'
			| 'Saved'
			| 'Posted'
			| 'Committed'
			| 'Cancelled'
			| 'Adjusted'
			| 'Queued'
			| 'PendingApproval'
			| 'Uncommitted'
			| 'All'
			| 'Any';
		/** Use this parameter when dateFilter = ModifiedDate. For dateFilter = DocumentDate, PaymentDate, TaxDate or ReportingDate, the isModifiedDateSameAsDocumentDate parameter is ignored. Set this parameter to true when you would like to get Documents which have the Document Date same as Modified Date.… */
		isModifiedDateSameAsDocumentDate?: boolean;
		/** TaxGroup is required to support Sales tax (Sales + SellersUse) and VAT (Input+ Output). TaxTypes, such as Lodging, Bottle, LandedCost, Ewaste, BevAlc, etc */
		taxGroup?: string;
		/** The description of the tax */
		taxName?: string;
		/** The AvaTax tax code or customer tax code associated with the item or SKU in the transaction */
		taxCode?: string;
		/** The code your business application uses to identify a customer or vendor */
		customerVendorCode?: string;
		/** Defines the individual taxes associated with a TaxType category, such as Lodging TaxType which supports numerous TaxSubTypes, including Hotel, Occupancy, ConventionCenter, Accommotations, etc. */
		taxSubType?: string;
		/** Defines report source. */
		reportSource?:
			| 'SNOWFLAKE'
			| 'MONGODB'
			| 'RETURNSAPI'
			| 'TAXREGION'
			| 'APDOCUMENT'
			| 'APDOCUMENTLINEDETAIL'
			| 'DOCUMENTLINEDETAILALLTAXES'
			| 'DOCUMENTSUMMARY'
			| 'DOCUMENT'
			| 'SVREXPORT';
		liabilityParameters?: AvalaraLiabilityParametersModelInput;
		/** Defines the compression mode of the result file For compression, the accepted values are: NONE, GZIP */
		compression?: 'NONE' | 'GZIP';
		/** If true, include document line details in the generated report. If false, include only document line in the generated report. Defaults to false if not specified. */
		includeDocumentLineDetails?: boolean;
		/** If true, include multi tax line details in the generated report. If false, include document or document line in the generated report based on includeDocumentLineDetails. Defaults to false if not specified. */
		includeMultiTaxLineDetails?: boolean;
		/** If true, shows all transactions that are in the incorrect currency. If false, hides all transactions that are in the incorrect currency. Defaults to false if not specified. */
		incorrectCurrencyOnly?: boolean;
		/** If true, shows all additional transaction attributes. If false, hides all additional transaction attributes. Defaults to false if not specified. */
		includeAdditionalAttributes?: boolean;
		/** If true, shows all user defined fields. If false, hides all user defined fields. Defaults to false if not specified. */
		includeUserDefinedFields?: boolean;
		/** If true, shows document level user defined fields. If false, hides document level user defined fields. Only honored for DocumentLineDetailAllTaxes and DocumentLineDetail reports. Defaults to false if not specified. */
		isDocUdfFlag?: boolean;
		/** If true, shows document line level user defined fields. If false, hides document line level user defined fields. Only honored for DocumentLineDetailAllTaxes and DocumentLineDetail reports. Defaults to false if not specified. */
		isDLUdfFlag?: boolean;
		/** If true, shows line level tax breakdown. If false, hides line level tax breakdown. Only honored for DocumentLineDetailAllTaxes and DocumentLineDetail reports. Defaults to false if not specified. */
		isLineLevelTaxbreakdown?: boolean;
		/** If true, shows document level parameter bag fields. If false, hides document level parameter bag fields. Only honored for DocumentLineDetailAllTaxes reports. Defaults to false if not specified. */
		isDocParameterBag?: boolean;
		/** If true, shows document line level parameter bag fields. If false, hides document line level parameter bag fields. Only honored for DocumentLineDetailAllTaxes reports. Defaults to false if not specified. */
		isDLParameterBag?: boolean;
		/** If true, excludes expanded data fields from the report. If false, includes expanded data fields in the report. Only honored for DocumentLineDetailAllTaxes reports. Defaults to false if not specified. */
		excludeExpandedDataFields?: boolean;
		/** Sets the ImportId for Accounts Payable reports. Defaults to an empty string if not specified. */
		importId?: string;
		/** If true, filter using the user-defined field at the document line level. If false, filter using the user-defined field at the document level. Defaults to true if not specified. */
		filterAtLineLevel?: boolean;
		/** Sets a user-defined field filter as a name/value pair. Only one name/value pair is allowed. Returns null if both name and value are not set. */
		udfFilter?: Record<string, string>;
		/** The names of the jurisdictions for which document lines are fetched. Defaults to null if not specified. */
		jurisdictionNames?: Array<string> | null;
		/** If true, include Point of Order Acceptance (POA) and Point of Order Origin (POO) in the generated report. If false, exclude POA and POO from the generated report. Defaults to false if not specified. */
		includePOAandPOO?: boolean;
		/** List of company IDs to include in the report. Only supported for the Document Line and Document Line Detail reports (reportSource = SNOWFLAKE with includeMultiTaxLineDetails = false) and the Document Line Detail All Taxes report (reportSource = DOCUMENTLINEDETAILALLTAXES) and the SVR export… */
		companyIds?: Array<number>;
		/** Only supported for the SVR export (reportSource = SVREXPORT). If true, re-exports the requested window even if it was already exported. If false, a window that was already exported is skipped. Defaults to false if not specified. */
		isOverwrite?: boolean;
	};
	'reports.get': {
		/** The unique ID number of the report to retrieve */
		id: number;
	};
	'reports.getAuditLog': {
		/** The unique ID number of the report to retrieve */
		id: string;
	};
	'reports.list': {
		/** The id of the company for which to get reports. */
		companyId?: number;
		/** Provide a page key to retrieve the next page of results. */
		pageKey?: string;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* reportType, parameters, status, size, format, file, createdUser, completedDate */
		filter?: string;
	};
	'settings.create': {
		/** The ID of the company that owns this setting. */
		companyId: number;
		items: Array<AvalaraSettingModelInput>;
	};
	'settings.delete': {
		/** The ID of the company that owns this setting. */
		companyId: number;
		/** The ID of the setting you wish to delete. */
		id: number;
	};
	'settings.get': {
		/** The ID of the company that owns this setting */
		companyId: number;
		/** The primary key of this setting */
		id: number;
	};
	'settings.list': {
		/** The ID of the company that owns these settings */
		companyId: number;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/). */
		filter?: string;
		/** A comma separated list of additional data to retrieve. */
		include?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'settings.listAll': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/). */
		filter?: string;
		/** A comma separated list of additional data to retrieve. */
		include?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'settings.update': {
		/** The ID of the company that this setting belongs to. */
		companyId: number;
		/** The ID of the setting you wish to update */
		id: number;
		/** A user-defined "set" containing this setting. Avalara defines some sets that cannot be changed. To create your own set, choose a set name that begins with `X-` to indicate that this is an extension value. We recommend that you choose a set name that clearly identifies your application, and then… */
		set: string;
		/** A user-defined "name" for this name-value pair. */
		name: string;
		/** The value of this name-value pair. */
		value?: string;
	};
	'subscriptions.get': {
		/** The ID of the account that owns this subscription */
		accountId: number;
		/** The primary key of this subscription */
		id: number;
	};
	'subscriptions.list': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* subscriptionDescription */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'subscriptions.listByAccount': {
		/** The ID of the account that owns these subscriptions */
		accountId: number;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* subscriptionDescription */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'taxCodes.create': {
		/** The ID of the company that owns this tax code. */
		companyId: number;
		items: Array<AvalaraTaxCodeModelInput>;
	};
	'taxCodes.delete': {
		/** The ID of the company that owns this tax code. */
		companyId: number;
		/** The ID of the tax code you wish to delete. */
		id: number;
	};
	'taxCodes.get': {
		/** The ID of the company that owns this tax code */
		companyId: number;
		/** The primary key of this tax code */
		id: number;
	};
	'taxCodes.list': {
		/** The ID of the company that owns these tax codes */
		companyId: number;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/). */
		filter?: string;
		/** A comma separated list of additional data to retrieve. */
		include?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'taxCodes.listAll': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/). */
		filter?: string;
		/** A comma separated list of additional data to retrieve. */
		include?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'taxCodes.update': {
		/** The ID of the company that this tax code belongs to. */
		companyId: number;
		/** The ID of the tax code you wish to update */
		id: number;
		/** A code string that identifies this tax code. */
		taxCode: string;
		/** The type of this tax code. */
		taxCodeTypeId: string;
		/** A friendly description of this tax code. */
		description?: string;
		/** If this tax code is a subset of a different tax code, this identifies the parent code. */
		parentTaxCode?: string;
		/** The Avalara Goods and Service Code represented by this tax code. */
		goodsServiceCode?: number;
		/** The Avalara Entity Use Code represented by this tax code. */
		entityUseCode?: string;
		/** True if this tax code is active and can be used in transactions. */
		isActive?: boolean;
		/** True if this tax code has been certified by the Streamlined Sales Tax governing board. By default, you should leave this value empty. */
		isSSTCertified?: boolean;
	};
	'taxContent.buildFile': {
		/** A unique code that references a company within your account. */
		companyCode: string;
		/** The date associated with the response content. Default is current date. This field can be used to backdate or postdate the response content. */
		documentDate?: string;
		/** The format of your response. Formats include JSON, CSV, and XML. */
		responseType?: 'Json' | 'Csv' | 'Xml';
		/** A list of tax codes to include in this point-of-sale file. If no tax codes are specified, response will include all distinct tax codes associated with the Items within your company. */
		taxCodes?: Array<string>;
		/** A list of item codes to include in this point-of-sale file. If no item codes are specified, responese will include all distinct item codes associated with the Items within your company. */
		itemCodes?: Array<string>;
		/** A list of location codes to include in this point-of-sale file. If no location codes are specified, response will include all locations within your company. */
		locationCodes?: Array<string>;
		/** Set this value to true to include Juris Code in the response. */
		includeJurisCodes?: boolean;
		/** A unique code assoicated with the Partner you may be working with. If you are not working with a Partner or your Partner has not provided you an ID, leave null. */
		partnerId?: 'DMA' | 'AX7';
	};
	'taxContent.buildFileForLocation': {
		/** The ID number of the company that owns this location. */
		companyId: number;
		/** The ID number of the location to retrieve point-of-sale data. */
		id: number;
		/** The date for which point-of-sale data would be calculated (today by default) */
		date?: string;
		/** The format of the file (JSON by default) */
		format?: 'Json' | 'Csv' | 'Xml';
		/** If specified, requests a custom partner-formatted version of the file. */
		partnerId?: 'DMA' | 'AX7';
		/** When true, the file will include jurisdiction codes in the result. */
		includeJurisCodes?: boolean;
	};
	'taxContent.downloadRatesByZipCode': {
		/** The date for which point-of-sale data would be calculated (today by default). Example input: 2016-12-31 */
		date: string;
		/** A two character region code which limits results to a specific region. */
		region?: string;
	};
	'taxContent.getRatesByAddress': {
		/** The street address of the location. */
		line1: string;
		/** The street address of the location. */
		line2?: string;
		/** The street address of the location. */
		line3?: string;
		/** The city name of the location. */
		city?: string;
		/** Name or ISO 3166 code identifying the region within the country. This field supports many different region identifiers: * Two and three character ISO 3166 region codes * Fully spelled out names of the region in ISO supported languages * Common alternative spellings for many regions For a full… */
		region: string;
		/** The postal code of the location. */
		postalCode: string;
		/** Name or ISO 3166 code identifying the country. This field supports many different country identifiers: * Two character ISO 3166 codes * Three character ISO 3166 codes * Fully spelled out names of the country in ISO supported languages * Common alternative spellings for many countries For a full… */
		country: string;
	};
	'taxContent.getRatesByPostalCode': {
		/** Name or ISO 3166 code identifying the country. This field supports many different country identifiers: * Two character ISO 3166 codes * Three character ISO 3166 codes * Fully spelled out names of the country in ISO supported languages * Common alternative spellings for many countries For a full… */
		country: string;
		/** The postal code of the location. */
		postalCode: string;
	};
	'taxContent.listVatRates': {
		/** Country code (e.g., "CA", "BE") */
		country: string;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* displayName, jurisCode, jurisdictionTypeId, country, taxTypeGroupId */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'taxRules.create': {
		/** The ID of the company that owns this tax rule. */
		companyId: number;
		items: Array<AvalaraTaxRuleModelInput>;
	};
	'taxRules.createCountryCoefficients': {
		/** AccountId */
		accountId: number;
		/** CountryCoefficientsRequestModel list */
		coefficientDetails: Array<AvalaraCountryCoefficientsRequestModelInput>;
	};
	'taxRules.delete': {
		/** The ID of the company that owns this tax rule. */
		companyId: number;
		/** The ID of the tax rule you wish to delete. */
		id: number;
	};
	'taxRules.get': {
		/** The ID of the company that owns this tax rule */
		companyId: number;
		/** The primary key of this tax rule */
		id: number;
	};
	'taxRules.list': {
		/** The ID of the company that owns these tax rules */
		companyId: number;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* taxCode, taxTypeCode, taxRuleProductDetail, rateTypeCode, taxTypeGroup, taxSubType, unitOfBasis */
		filter?: string;
		/** A comma separated list of additional data to retrieve. */
		include?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'taxRules.listAll': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* taxCode, taxTypeCode, taxRuleProductDetail, rateTypeCode, taxTypeGroup, taxSubType, unitOfBasis */
		filter?: string;
		/** A comma separated list of additional data to retrieve. */
		include?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'taxRules.listCountryCoefficients': {
		/** Country for which data need to be pulled for. */
		country: string;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* CoefficientsId, AccountId, ModifiedUserId, CreatedUserId */
		filter?: string;
		/** A comma separated list of additional data to retrieve. */
		include?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'taxRules.update': {
		/** The ID of the company that this tax rule belongs to. */
		companyId: number;
		/** The ID of the tax rule you wish to update */
		id: number;
		/** For rules that apply to a specific tax code only, this specifies which tax code is affected by this rule. You can choose to specify a tax code either by passing its unique ID number in the `taxCodeId` field or by passing its alphanumeric code in the `taxCode` field. To search for the appropriate… */
		taxCodeId?: number;
		/** For rules that apply to a specific tax code only, this specifies which tax code is affected by this rule. You can choose to specify a tax code either by passing its unique ID number in the `taxCodeId` field or by passing its alphanumeric code in the `taxCode` field. To search for the appropriate… */
		taxCode?: string;
		/** For U.S. tax rules, this is the state's Federal Information Processing Standard (FIPS) code. This field is required for rules that apply to specific jurisdictions in the United States. It is not required if you set the `isAllJuris` flag to true. */
		stateFIPS?: string;
		/** The name of the jurisdiction to which this tax rule applies. Custom tax rules can apply to a specific jurisdiction or to all jurisdictions. To select a jurisdiction, use the [ListJurisdictions API](https://developer.avalara.com/api-reference/avatax/rest/v2/methods/Definitions/ListJurisdictions/)… */
		jurisName?: string;
		/** The code of the jurisdiction to which this tax rule applies. Custom tax rules can apply to a specific jurisdiction or to all jurisdictions. To select a jurisdiction, use the [ListJurisdictions API](https://developer.avalara.com/api-reference/avatax/rest/v2/methods/Definitions/ListJurisdictions/)… */
		jurisCode: string;
		/** DEPRECATED - Date: 12/20/2017, Version: 18.1, Message: Please use `jurisdictionTypeId` instead. */
		jurisTypeId?: 'STA' | 'CTY' | 'CIT' | 'STJ' | 'CNT';
		/** The type of the jurisdiction to which this tax rule applies. Custom tax rules can apply to a specific jurisdiction or to all jurisdictions. To select a jurisdiction, use the [ListJurisdictions API](https://developer.avalara.com/api-reference/avatax/rest/v2/methods/Definitions/ListJurisdictions/)… */
		jurisdictionTypeId?: 'Country' | 'State' | 'County' | 'City' | 'Special';
		/** DEPRECATED - Date: 10/16/2017, Version: 17.11, Message: Please use `entityUseCode` instead. */
		customerUsageType?: string;
		/** The entity use code to which this rule applies. You can create custom `entityUseCode` values with specific behavior using this API, or you can change the behavior of Avalara's system-defined entity use codes. For a full list of Avalara-defined entity use codes, see the [ListEntityUseCodes… */
		entityUseCode?: string;
		/** DEPRECATED - Date: 09/30/2021, Version: 21.9.0, Message: Please use `taxTypeCode` instead. Some tax type groups contain multiple different types of tax. To create a rule that affects only one type of tax within a tax type group, set this value to the code matching the specific tax type within… */
		taxTypeId?:
			| 'E'
			| 'Lodging'
			| 'Bottle'
			| 'RentToOwn'
			| 'BikeTax'
			| 'LandedCost'
			| 'CheckoutBag'
			| 'Alcohol'
			| 'Amusement'
			| 'Hospitality'
			| 'RentalLeasing'
			| 'GrossReceipts'
			| 'Mattress'
			| 'Lumber'
			| 'Paint'
			| 'Tires'
			| 'EI'
			| 'All'
			| 'BothSalesAndUseTax'
			| 'ConsumerUseTax'
			| 'ConsumersUseAndSellersUseTax'
			| 'ConsumerUseAndSalesTax'
			| 'Fee'
			| 'VATInputTax'
			| 'LightBulbs'
			| 'Meals'
			| 'VATNonrecoverableInputTax'
			| 'VATOutputTax'
			| 'PIF'
			| 'Rental'
			| 'SalesTax'
			| 'UseTax'
			| 'EWaste'
			| 'Batteries';
		/** Indicates the code of the tax type that applies to this rule. Use /api/v2/definitions/taxtypes endpoint to retrieve the list of tax types applicable for your company. */
		taxTypeCode?: string;
		/** TaxRule Product Detail indicates the HSCode(s) to which the tax rule applies. */
		taxRuleProductDetail?: Array<AvalaraTaxRuleProductDetailModelInput>;
		/** DEPRECATED - Date: 8/27/2018, Version: 18.9, Message: Please use `rateTypeCode`, `taxTypeGroup` and `subTaxType` instead. */
		rateTypeId?:
			| 'ReducedA'
			| 'ReducedB'
			| 'Food'
			| 'General'
			| 'IncreasedStandard'
			| 'LinenRental'
			| 'Medical'
			| 'Construction'
			| 'Parking'
			| 'SuperReduced'
			| 'ReducedR'
			| 'Standard'
			| 'Leasing'
			| 'LeasingLow'
			| 'Services'
			| 'Zero';
		/** Indicates the code of the rate type that applies to this rule. Use [ListRateTypesByCountry](https://developer.avalara.com/api-reference/avatax/rest/v2/methods/Definitions/ListRateTypesByCountry/) API for a full list of rate type codes. If you specify a value in the rateTypeCode field, this rule… */
		rateTypeCode?: string;
		/** This type value determines the behavior of the tax rule. You can specify that this rule controls the product's taxability or exempt / nontaxable status, the product's rate (for example, if you have been granted an official ruling for your product's rate that differs from the official rate), or… */
		taxRuleTypeId:
			| 'RateRule'
			| 'RateOverrideRule'
			| 'BaseRule'
			| 'ExemptEntityRule'
			| 'ProductTaxabilityRule'
			| 'NexusRule'
			| 'RateCapRule'
			| 'TaxOverrideRule'
			| 'FeeRule'
			| 'OtherRule';
		/** Allows you to make tax rules apply to lower jurisdictions. This feature is only available in the United States and Canada. * In the United States, this value can be used for rules written at the `State` jurisdictional level. If set to `true`, this rule will at the state level, county level, city… */
		isAllJuris?: boolean;
		/** This field has different behavior based on the type of the tax rule. * For a product taxability rule, this value is either 1 or 0, indicating taxable or non-taxable. * For a rate override rule, this value is the corrected rate stored as a decimal, for example, a rate of 5% would be stored as… */
		value?: number;
		/** The maximum cap for the price of this item according to this rule. Any amount above this cap will not be subject to this rule. For example, if you must pay 5% of a product's value up to a maximum value of $1000, you would set the `cap` to `1000.00` and the `value` to `0.05`. */
		cap?: number;
		/** The per-unit threshold that must be met before this rule applies. For example, if your product is nontaxable unless it is above $100 per product, you would set the `threshold` value to `100`. In this case, the rate for the rule would apply to the entire amount above $100. You can also create… */
		threshold?: number;
		/** Supports custom options for your tax rule. Supported options include: * `TaxAll` - This value indicates that the entire amount of the line becomes taxable when the line amount exceeds the `threshold`. */
		options?: string;
		/** The first date at which this rule applies. If `null`, this rule will apply to all dates prior to the end date. */
		effectiveDate?: string;
		/** The last date for which this rule applies. If `null`, this rule will apply to all dates after the effective date. */
		endDate?: string;
		/** A friendly name for this tax rule. */
		description?: string;
		/** For U.S. tax rules, this is the county's Federal Information Processing Standard (FIPS) code. This field is required for rules that apply to specific jurisdictions in the United States. It is not required if you set the `isAllJuris` flag to true. */
		countyFIPS?: string;
		/** DEPRECATED - Date: 8/27/2018, Version: 18.9, Message: This field is no longer required. */
		isSTPro?: boolean;
		/** Name or ISO 3166 code identifying the country where this rule will apply. This field supports many different country identifiers: * Two character ISO 3166 codes * Three character ISO 3166 codes * Fully spelled out names of the country in ISO supported languages * Common alternative spellings for… */
		country: string;
		/** Name or ISO 3166 code identifying the region where this rule will apply. This field supports many different region identifiers: * Two and three character ISO 3166 region codes * Fully spelled out names of the region in ISO supported languages * Common alternative spellings for many regions For a… */
		region?: string;
		/** The sourcing types to which this rule applies. */
		sourcing?: 'Mixed' | 'Destination' | 'Origin';
		/** This field has different behavior based on the type of rule. * For a product taxability rule, if the rule applies to an item, this value will override the tax type group of the original product. * For other rules, this value determines what tax type groups will be affected by the rule. Refer to… */
		taxTypeGroup?: string;
		/** This field has different behavior based on the type of rule. * For a product taxability rule, if the rule applies to an item, this value will override the tax sub type of the original product. * For other rules, this value determines what tax sub types will be affected by the rule. Refer to… */
		taxSubType?: string;
		/** Reserved for Avalara internal usage. Leave this field null. */
		nonPassthroughExpression?: string;
		/** The currency code to use for this rule. For a list of currencies supported by AvaTax, use the [ListCurrencies API](https://developer.avalara.com/api-reference/avatax/rest/v2/methods/Definitions/ListCurrencies/). */
		currencyCode?: string;
		/** Reserved for Avalara internal usage. Leave this field null. */
		preferredProgramId?: number;
		/** For tax rules that are calculated using units of measurement, this indicates the unit of measurement type used to calculate the amounts for this rule. For a list of units of measurement, use the [ListUnitsOfMeasurement… */
		uomId?: number;
		/** The UnitOfBasis for the TaxRule */
		unitOfBasis?: string;
	};
	'transactions.addLines': {
		/** Specifies objects to include in the response after transaction is created */
		include?: string;
		/** company code */
		companyCode: string;
		/** document code for the transaction to add lines */
		transactionCode: string;
		/** document type */
		documentType?:
			| 'SalesOrder'
			| 'SalesInvoice'
			| 'PurchaseOrder'
			| 'PurchaseInvoice'
			| 'ReturnOrder'
			| 'ReturnInvoice'
			| 'InventoryTransferOrder'
			| 'InventoryTransferInvoice'
			| 'ReverseChargeOrder'
			| 'ReverseChargeInvoice'
			| 'CustomsInvoice'
			| 'CustomsOrder'
			| 'InventoryTransferOutboundInvoice'
			| 'InventoryTransferOutboundOrder'
			| 'Any';
		/** List of lines to be added */
		lines: Array<AvalaraLineItemModelInput>;
		/** Option to renumber lines after add. After renumber, the line number becomes: "1", "2", "3", ... */
		renumber?: boolean;
	};
	'transactions.adjust': {
		/** The company code of the company that recorded this transaction */
		companyCode: string;
		/** The transaction code to adjust */
		transactionCode: string;
		/** (Optional): The document type of the transaction to adjust. */
		documentType?:
			| 'SalesOrder'
			| 'SalesInvoice'
			| 'PurchaseOrder'
			| 'PurchaseInvoice'
			| 'ReturnOrder'
			| 'ReturnInvoice'
			| 'InventoryTransferOrder'
			| 'InventoryTransferInvoice'
			| 'ReverseChargeOrder'
			| 'ReverseChargeInvoice'
			| 'CustomsInvoice'
			| 'CustomsOrder'
			| 'InventoryTransferOutboundInvoice'
			| 'InventoryTransferOutboundOrder'
			| 'Any';
		/** Specifies objects to include in this fetch call */
		include?: string;
		/** A reason code indicating why this adjustment was made */
		adjustmentReason:
			| 'NotAdjusted'
			| 'SourcingIssue'
			| 'ReconciledWithGeneralLedger'
			| 'ExemptCertApplied'
			| 'PriceAdjusted'
			| 'ProductReturned'
			| 'ProductExchanged'
			| 'BadDebt'
			| 'Other'
			| 'Offline'
			| 'Offset';
		/** If the AdjustmentReason is "Other", specify the reason here. This is required when the AdjustmentReason is 8 (Other). */
		adjustmentDescription?: string;
		newTransaction: AvalaraCreateTransactionModelInput;
	};
	'transactions.audit': {
		/** The code identifying the company that owns this transaction */
		companyCode: string;
		/** The code identifying the transaction */
		transactionCode: string;
	};
	'transactions.auditWithType': {
		/** The code identifying the company that owns this transaction */
		companyCode: string;
		/** The code identifying the transaction */
		transactionCode: string;
		/** The document type of the original transaction */
		documentType:
			| 'SalesOrder'
			| 'SalesInvoice'
			| 'PurchaseOrder'
			| 'PurchaseInvoice'
			| 'ReturnOrder'
			| 'ReturnInvoice'
			| 'InventoryTransferOrder'
			| 'InventoryTransferInvoice'
			| 'ReverseChargeOrder'
			| 'ReverseChargeInvoice'
			| 'CustomsInvoice'
			| 'CustomsOrder'
			| 'InventoryTransferOutboundInvoice'
			| 'InventoryTransferOutboundOrder'
			| 'Any';
	};
	'transactions.changeCode': {
		/** The company code of the company that recorded this transaction */
		companyCode: string;
		/** The transaction code to change */
		transactionCode: string;
		/** (Optional): The document type of the transaction to change document code. If not provided, the default is SalesInvoice. */
		documentType?:
			| 'SalesOrder'
			| 'SalesInvoice'
			| 'PurchaseOrder'
			| 'PurchaseInvoice'
			| 'ReturnOrder'
			| 'ReturnInvoice'
			| 'InventoryTransferOrder'
			| 'InventoryTransferInvoice'
			| 'ReverseChargeOrder'
			| 'ReverseChargeInvoice'
			| 'CustomsInvoice'
			| 'CustomsOrder'
			| 'InventoryTransferOutboundInvoice'
			| 'InventoryTransferOutboundOrder'
			| 'Any';
		/** Specifies objects to include in this fetch call */
		include?: string;
		/** To change the transaction code for this transaction, specify the new transaction code here. */
		newCode: string;
	};
	'transactions.commit': {
		/** The company code of the company that recorded this transaction */
		companyCode: string;
		/** The transaction code to commit */
		transactionCode: string;
		/** (Optional): The document type of the transaction to commit. If not provided, the default is SalesInvoice. */
		documentType?:
			| 'SalesOrder'
			| 'SalesInvoice'
			| 'PurchaseOrder'
			| 'PurchaseInvoice'
			| 'ReturnOrder'
			| 'ReturnInvoice'
			| 'InventoryTransferOrder'
			| 'InventoryTransferInvoice'
			| 'ReverseChargeOrder'
			| 'ReverseChargeInvoice'
			| 'CustomsInvoice'
			| 'CustomsOrder'
			| 'InventoryTransferOutboundInvoice'
			| 'InventoryTransferOutboundOrder'
			| 'Any';
		/** Specifies objects to include in this fetch call */
		include?: string;
		/** Set this value to be `true` to commit this transaction. Committing a transaction allows it to be reported on a tax filing. Uncommitted transactions will not be reported. */
		commit: boolean;
	};
	'transactions.create': {
		/** Specifies objects to include in the response after transaction is created */
		include?: string;
		/** The internal reference code used by the client application. This is used for operations such as Get, Adjust, Settle, and Void. If you leave the transaction code blank, a GUID will be assigned to each transaction. */
		code?: string;
		/** A list of line items that will appear on this transaction. */
		lines: Array<AvalaraLineItemModelInput>;
		/** Specifies the type of document to create. A document type ending with `Invoice` is a permanent transaction that will be recorded in AvaTax. A document type ending with `Order` is a temporary estimate that will not be preserved. If you omit this value, the API will assume you want to create a… */
		type?:
			| 'SalesOrder'
			| 'SalesInvoice'
			| 'PurchaseOrder'
			| 'PurchaseInvoice'
			| 'ReturnOrder'
			| 'ReturnInvoice'
			| 'InventoryTransferOrder'
			| 'InventoryTransferInvoice'
			| 'ReverseChargeOrder'
			| 'ReverseChargeInvoice'
			| 'CustomsInvoice'
			| 'CustomsOrder'
			| 'InventoryTransferOutboundInvoice'
			| 'InventoryTransferOutboundOrder'
			| 'Any';
		/** Company Code - Specify the code of the company creating this transaction here. If you leave this value null, your account's default company will be used instead. */
		companyCode?: string;
		/** Transaction Date - The date on the invoice, purchase order, etc. AvaTax accepts date values in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format and stores the date as `yyyy-MM-dd`. By default, this date will be used to calculate the tax rates for the transaction. If you want to use a… */
		date: string;
		/** Salesperson Code - The client application salesperson reference code. */
		salespersonCode?: string;
		/** Customer Code - The client application customer reference code. Note: This field is case sensitive. To have exemption certificates apply, this value should be the same as the one passed to create a customer. */
		customerCode: string;
		/** DEPRECATED - Date: 10/16/2017, Version: 17.11, Message: Please use entityUseCode instead. Customer Usage Type - The client application customer or usage type. */
		customerUsageType?: string;
		/** Entity Use Code - The client application customer or usage type. For a list of available usage types, use [ListEntityUseCodes](https://developer.avalara.com/api-reference/avatax/rest/v2/methods/Definitions/ListEntityUseCodes/) API. */
		entityUseCode?: string;
		/** Discount - The discount amount to apply to the document. This value will be applied only to lines that have the `discounted` flag set to true. If no lines have `discounted` set to true, this discount cannot be applied. */
		discount?: number;
		/** Purchase Order Number for this document. This is required for single use exemption certificates to match the order and invoice with the certificate. */
		purchaseOrderNo?: string;
		/** Exemption Number for this document. If you specify an exemption number for this document, this document will be considered exempt, and you may be asked to provide proof of this exemption certificate in the event that you are asked by an auditor to verify your exemptions. Note: This is same as… */
		exemptionNo?: string;
		addresses?: AvalaraAddressesModelInput;
		/** Special parameters for this transaction. To get a full list of available parameters, please use the [ListParameters](https://developer.avalara.com/api-reference/avatax/rest/v2/methods/Definitions/ListParameters/) endpoint. */
		parameters?: Array<AvalaraTransactionParameterModelInput>;
		/** Custom user fields/flex fields for this transaction. */
		userDefinedFields?: Array<AvalaraTransactionUserDefinedFieldModelInput>;
		/** Customer-provided Reference Code with information about this transaction. This field could be used to reference the original document for a return invoice, or for any other reference purpose. */
		referenceCode?: string;
		/** Sets the sale location code (Outlet ID) for reporting this document to the tax authority. This value is used by Avalara Managed Returns to group documents together by reporting locations for tax authorities that require location-based reporting. */
		reportingLocationCode?: string;
		/** Causes the document to be committed if true. This option is only applicable for invoice document types, not orders. */
		commit?: boolean;
		/** BatchCode for batch operations. */
		batchCode?: string;
		taxOverride?: AvalaraTaxOverrideModelInput;
		taxReconciliation?: AvalaraTaxReconciliationModelInput;
		/** The three-character ISO 4217 currency code representing the ‘invoice currency’ (the currency the transaction was invoiced in). If this is different than the currency the tax liability needs to be reported in, you’ll also need to provide the `exchangeRateCurrencyCode` and the `exchangeRate` for… */
		currencyCode?: string;
		/** Specifies whether the tax calculation is handled Local, Remote, or Automatic (default). This only applies when using an AvaLocal server. */
		serviceMode?: 'Automatic' | 'Local' | 'Remote';
		/** The currency exchange rate from the invoice currency (`currencyCode`) to the reporting currency (`exchangeRateCurrencyCode`). This only needs to be set if the invoice currency and the reporting currency are different. It defaults to 1.0. */
		exchangeRate?: number;
		/** Effective date of the exchange rate. */
		exchangeRateEffectiveDate?: string;
		/** The three-character ISO 4217 currency code representing the ‘reporting currency’ (the currency the transaction’s tax liability needs to be reported in). You can leave this blank if the invoice currency provided in the `currencyCode` field is also the reporting currency. */
		exchangeRateCurrencyCode?: string;
		/** Sets the Point of Sale Lane Code sent by the User for this document. */
		posLaneCode?: string;
		/** VAT business identification number for the customer for this transaction. This number will be used for all lines in the transaction, except for those lines where you have defined a different business identification number. If you specify a VAT business identification number for the customer in… */
		businessIdentificationNo?: string;
		/** Specifies if the transaction should have value-added and cross-border taxes calculated with the seller as the importer of record. Some taxes only apply if the seller is the importer of record for a product. In cases where companies are working together to ship products, there may be mutual… */
		isSellerImporterOfRecord?: boolean;
		/** User-supplied description for this transaction. */
		description?: string;
		/** User-supplied email address relevant for this transaction. */
		email?: string;
		/** If the user wishes to request additional debug information from this transaction, specify a level higher than `normal`. */
		debugLevel?: 'Normal' | 'Diagnostic';
		/** The name of the supplier / exporter / seller. For sales doctype enter the name of your own company for which you are reporting. For purchases doctype enter the name of the supplier you have purchased from. */
		customerSupplierName?: string;
		/** Vendor name for accounts payable transactions when no active ECM vendor exists. */
		vendorName?: string;
		/** The Id of the datasource from which this transaction originated. This value will be overridden by the system to take the datasource Id from the call header. */
		dataSourceId?: number;
		/** Delivery Terms (or Incoterms) refer to agreed-upon conditions between a buyer and a seller for the delivery of goods. They are three-letter trade terms that describe the practical arrangements for the delivery of goods from sellers to buyers and set out the obligations, costs, and risks between… */
		deliveryTerms?:
			| 'DAP'
			| 'DDP'
			| 'FOB'
			| 'FCA'
			| 'FAS'
			| 'EXW'
			| 'DPU'
			| 'CPT'
			| 'CIP'
			| 'CIF'
			| 'CFR';
	};
	'transactions.createOrAdjust': {
		/** Specifies objects to include in the response after transaction is created */
		include?: string;
		/** A reason code indicating why this adjustment was made */
		adjustmentReason?:
			| 'NotAdjusted'
			| 'SourcingIssue'
			| 'ReconciledWithGeneralLedger'
			| 'ExemptCertApplied'
			| 'PriceAdjusted'
			| 'ProductReturned'
			| 'ProductExchanged'
			| 'BadDebt'
			| 'Other'
			| 'Offline'
			| 'Offset';
		/** If the AdjustmentReason is "Other", specify the reason here. This is required when the AdjustmentReason is 8 (Other). */
		adjustmentDescription?: string;
		createTransactionModel: AvalaraCreateTransactionModelInput;
	};
	'transactions.createVarianceReport': {
		companyCode: string;
		items: Array<AvalaraVarianceRequestModelInput>;
	};
	'transactions.deleteLines': {
		/** Specifies objects to include in the response after transaction is created */
		include?: string;
		/** company code */
		companyCode: string;
		/** document code for the transaction to add lines */
		transactionCode: string;
		/** document type */
		documentType?:
			| 'SalesOrder'
			| 'SalesInvoice'
			| 'PurchaseOrder'
			| 'PurchaseInvoice'
			| 'ReturnOrder'
			| 'ReturnInvoice'
			| 'InventoryTransferOrder'
			| 'InventoryTransferInvoice'
			| 'ReverseChargeOrder'
			| 'ReverseChargeInvoice'
			| 'CustomsInvoice'
			| 'CustomsOrder'
			| 'InventoryTransferOutboundInvoice'
			| 'InventoryTransferOutboundOrder'
			| 'Any';
		/** List of line numbers to be removed */
		lines: Array<string>;
		/** ption to renumber lines after removal. After renumber, the line number becomes: "1", "2", "3", ... */
		renumber?: boolean;
	};
	'transactions.get': {
		/** The unique ID number of the transaction to retrieve */
		id: number;
		/** Specifies objects to include in this fetch call */
		include?: string;
	};
	'transactions.getByCode': {
		/** The company code of the company that recorded this transaction */
		companyCode: string;
		/** The transaction code to retrieve */
		transactionCode: string;
		/** (Optional): The document type of the transaction to retrieve */
		documentType?:
			| 'SalesOrder'
			| 'SalesInvoice'
			| 'PurchaseOrder'
			| 'PurchaseInvoice'
			| 'ReturnOrder'
			| 'ReturnInvoice'
			| 'InventoryTransferOrder'
			| 'InventoryTransferInvoice'
			| 'ReverseChargeOrder'
			| 'ReverseChargeInvoice'
			| 'CustomsInvoice'
			| 'CustomsOrder'
			| 'InventoryTransferOutboundInvoice'
			| 'InventoryTransferOutboundOrder'
			| 'Any';
		/** Specifies objects to include in this fetch call */
		include?: string;
	};
	'transactions.getByCodeAndType': {
		/** The company code of the company that recorded this transaction */
		companyCode: string;
		/** The transaction code to retrieve */
		transactionCode: string;
		/** The transaction type to retrieve */
		documentType:
			| 'SalesOrder'
			| 'SalesInvoice'
			| 'PurchaseOrder'
			| 'PurchaseInvoice'
			| 'ReturnOrder'
			| 'ReturnInvoice'
			| 'InventoryTransferOrder'
			| 'InventoryTransferInvoice'
			| 'ReverseChargeOrder'
			| 'ReverseChargeInvoice'
			| 'CustomsInvoice'
			| 'CustomsOrder'
			| 'InventoryTransferOutboundInvoice'
			| 'InventoryTransferOutboundOrder'
			| 'Any';
		/** Specifies objects to include in this fetch call */
		include?: string;
	};
	'transactions.getVarianceReport': {
		companyCode: string;
		transactionId: string;
	};
	'transactions.list': {
		/** The company code of the company that recorded this transaction */
		companyCode: string;
		/** Optionally filter transactions to those from a specific data source. */
		dataSourceId?: number;
		/** Specifies objects to include in this fetch call */
		include?: string;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* exchangeRateCurrencyCode, exchangeRateProvider, totalDiscount, lines, addresses, locationTypes,… */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'transactions.listVarianceReports': {
		companyCode: string;
	};
	'transactions.refund': {
		/** The code of the company that made the original sale */
		companyCode: string;
		/** The transaction code of the original sale */
		transactionCode: string;
		/** Specifies objects to include in the response after transaction is created */
		include?: string;
		/** (Optional): The document type of the transaction to refund. If not provided, the default is SalesInvoice. */
		documentType?:
			| 'SalesOrder'
			| 'SalesInvoice'
			| 'PurchaseOrder'
			| 'PurchaseInvoice'
			| 'ReturnOrder'
			| 'ReturnInvoice'
			| 'InventoryTransferOrder'
			| 'InventoryTransferInvoice'
			| 'ReverseChargeOrder'
			| 'ReverseChargeInvoice'
			| 'CustomsInvoice'
			| 'CustomsOrder'
			| 'InventoryTransferOutboundInvoice'
			| 'InventoryTransferOutboundOrder'
			| 'Any';
		/** (Optional): If set to true, processes refund using taxDateOverride rather than taxAmountOverride (Note: taxAmountOverride is not allowed for SST states). */
		useTaxDateOverride?: boolean;
		/** The transaction code for the refund. This code will be saved to the `ReturnInvoice` transaction, and does not need to match the code of the original sale. */
		refundTransactionCode?: string;
		/** The date of the refund. For customers using Avalara's Managed Returns Service, this date controls the month in which the refund transaction will be reported on a tax filing. */
		refundDate: string;
		/** Type of this refund. To submit a full refund, specify `Full`. To refund only specific lines from the transaction, specify `Partial` and indicate the lines you wish to apply in the `refundLines` field. To refund the tax that was paid in the previous transaction, specify `TaxOnly`. To issue a… */
		refundType?: 'Full' | 'Partial' | 'TaxOnly' | 'Percentage';
		/** The percentage for refund. This value only applies if you choose `refundType = Percentage` or `refundType = Partial`. */
		refundPercentage?: number;
		/** If you chose a refund of type `Partial`, this indicates which lines from the original transaction are being refunded. */
		refundLines?: Array<string>;
		/** A user-defined reference field containing information about this refund. */
		referenceCode?: string;
	};
	'transactions.settle': {
		/** The company code of the company that recorded this transaction */
		companyCode: string;
		/** The transaction code to settle */
		transactionCode: string;
		/** (Optional): The document type of the transaction to settle. If not provided, the default is SalesInvoice. */
		documentType?:
			| 'SalesOrder'
			| 'SalesInvoice'
			| 'PurchaseOrder'
			| 'PurchaseInvoice'
			| 'ReturnOrder'
			| 'ReturnInvoice'
			| 'InventoryTransferOrder'
			| 'InventoryTransferInvoice'
			| 'ReverseChargeOrder'
			| 'ReverseChargeInvoice'
			| 'CustomsInvoice'
			| 'CustomsOrder'
			| 'InventoryTransferOutboundInvoice'
			| 'InventoryTransferOutboundOrder'
			| 'Any';
		/** Specifies objects to include in this fetch call */
		include?: string;
		verify?: AvalaraVerifyTransactionModelInput;
		changeCode?: AvalaraChangeTransactionCodeModelInput;
		commit?: AvalaraCommitTransactionModelInput;
	};
	'transactions.uncommit': {
		/** The company code of the company that recorded this transaction */
		companyCode: string;
		/** The transaction code to Uncommit */
		transactionCode: string;
		/** (Optional): The document type of the transaction to Uncommit. If not provided, the default is SalesInvoice. */
		documentType?:
			| 'SalesOrder'
			| 'SalesInvoice'
			| 'PurchaseOrder'
			| 'PurchaseInvoice'
			| 'ReturnOrder'
			| 'ReturnInvoice'
			| 'InventoryTransferOrder'
			| 'InventoryTransferInvoice'
			| 'ReverseChargeOrder'
			| 'ReverseChargeInvoice'
			| 'CustomsInvoice'
			| 'CustomsOrder'
			| 'InventoryTransferOutboundInvoice'
			| 'InventoryTransferOutboundOrder'
			| 'Any';
		/** Specifies objects to include in this fetch call */
		include?: string;
	};
	'transactions.unvoid': {
		/** The company code of the company that recorded this transaction */
		companyCode: string;
		/** The transaction code to commit */
		transactionCode: string;
		/** (Optional): The document type of the transaction to commit. If not provided, the default is SalesInvoice. */
		documentType?:
			| 'SalesOrder'
			| 'SalesInvoice'
			| 'PurchaseOrder'
			| 'PurchaseInvoice'
			| 'ReturnOrder'
			| 'ReturnInvoice'
			| 'InventoryTransferOrder'
			| 'InventoryTransferInvoice'
			| 'ReverseChargeOrder'
			| 'ReverseChargeInvoice'
			| 'CustomsInvoice'
			| 'CustomsOrder'
			| 'InventoryTransferOutboundInvoice'
			| 'InventoryTransferOutboundOrder'
			| 'Any';
		/** Specifies objects to include in this fetch call */
		include?: string;
	};
	'transactions.verify': {
		/** The company code of the company that recorded this transaction */
		companyCode: string;
		/** The transaction code to settle */
		transactionCode: string;
		/** (Optional): The document type of the transaction to verify. If not provided, the default is SalesInvoice. */
		documentType?:
			| 'SalesOrder'
			| 'SalesInvoice'
			| 'PurchaseOrder'
			| 'PurchaseInvoice'
			| 'ReturnOrder'
			| 'ReturnInvoice'
			| 'InventoryTransferOrder'
			| 'InventoryTransferInvoice'
			| 'ReverseChargeOrder'
			| 'ReverseChargeInvoice'
			| 'CustomsInvoice'
			| 'CustomsOrder'
			| 'InventoryTransferOutboundInvoice'
			| 'InventoryTransferOutboundOrder'
			| 'Any';
		/** Specifies objects to include in this fetch call */
		include?: string;
		/** Set this value if you wish to verify a match between `verifyTransactionDate` and the `documentDate` value on the transaction recorded in AvaTax. If you leave this field empty, we will skip verification for this field. */
		verifyTransactionDate?: string;
		/** Set this value if you wish to verify a match between `verifyTotalAmount` and the `totalAmount` value on the transaction recorded in AvaTax. If you leave this field empty, we will skip verification for this field. */
		verifyTotalAmount?: number;
		/** Set this value if you wish to verify a match between `verifyTotalTax` and the `totalTax` value on the transaction recorded in AvaTax. If you leave this field empty, we will skip verification for this field. */
		verifyTotalTax?: number;
	};
	'transactions.void': {
		/** The company code of the company that recorded this transaction */
		companyCode: string;
		/** The transaction code to void */
		transactionCode: string;
		/** (Optional): The document type of the transaction to void. If not provided, the default is SalesInvoice. */
		documentType?:
			| 'SalesOrder'
			| 'SalesInvoice'
			| 'PurchaseOrder'
			| 'PurchaseInvoice'
			| 'ReturnOrder'
			| 'ReturnInvoice'
			| 'InventoryTransferOrder'
			| 'InventoryTransferInvoice'
			| 'ReverseChargeOrder'
			| 'ReverseChargeInvoice'
			| 'CustomsInvoice'
			| 'CustomsOrder'
			| 'InventoryTransferOutboundInvoice'
			| 'InventoryTransferOutboundOrder'
			| 'Any';
		/** Specifies objects to include in this fetch call */
		include?: string;
		/** Please specify the reason for voiding or cancelling this transaction. To void the transaction, please specify the reason 'DocVoided'. If you do not provide a reason, the void command will fail. */
		code:
			| 'Unspecified'
			| 'PostFailed'
			| 'DocDeleted'
			| 'DocVoided'
			| 'AdjustmentCancelled';
	};
	'upcs.create': {
		/** The ID of the company that owns this UPC. */
		companyId: number;
		items: Array<AvalaraUPCModelInput>;
	};
	'upcs.delete': {
		/** The ID of the company that owns this UPC. */
		companyId: number;
		/** The ID of the UPC you wish to delete. */
		id: number;
	};
	'upcs.get': {
		/** The ID of the company that owns this UPC */
		companyId: number;
		/** The primary key of this UPC */
		id: number;
	};
	'upcs.list': {
		/** The ID of the company that owns these UPCs */
		companyId: number;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/). */
		filter?: string;
		/** A comma separated list of additional data to retrieve. */
		include?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'upcs.listAll': {
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/). */
		filter?: string;
		/** A comma separated list of additional data to retrieve. */
		include?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'upcs.update': {
		/** The ID of the company that this UPC belongs to. */
		companyId: number;
		/** The ID of the UPC you wish to update */
		id: number;
		/** The 12-14 character Universal Product Code, European Article Number, or Global Trade Identification Number. */
		upc: string;
		/** Legacy Tax Code applied to any product sold with this UPC. */
		legacyTaxCode?: string;
		/** Description of the product to which this UPC applies. */
		description: string;
		/** If this UPC became effective on a certain date, this contains the first date on which the UPC was effective. */
		effectiveDate?: string;
		/** If this UPC expired or will expire on a certain date, this contains the last date on which the UPC was effective. */
		endDate?: string;
		/** A usage identifier for this UPC code. */
		usage?: number;
		/** A flag indicating whether this UPC code is attached to the AvaTax system or to a company. */
		isSystem?: number;
	};
	'userDefinedFields.delete': {
		/** The id of the company the User Defined Field belongs to. */
		companyId: number;
		/** The id of the User Defined Field you wish to delete. */
		id: number;
	};
	'userDefinedFields.list': {
		companyId: number;
		/** Document, Line, or Detail level UDF */
		udfType?: 'Document' | 'Line' | 'Detail';
		/** If true this will add defaulted UDFs to the list that are not named yet */
		allowDefaults?: boolean;
	};
	'userDefinedFields.update': {
		/** The id of the company the user defined field belongs to. */
		companyId: number;
		id?: number;
		/** The extractor/connector id. */
		name: string;
		/** The unique ID number of this connection. */
		friendlyName: string;
		/** The unique ID number of this connection. */
		dataType?: 'String' | 'Number' | 'Date' | 'Boolean';
		/** The scope of the user-defined field: Document, Line, or Detail. */
		userDefinedFieldType?: 'Document' | 'Line' | 'Detail';
	};
	'users.create': {
		/** The unique ID number of the account where these users will be created. */
		accountId: number;
		items: Array<AvalaraUserModelInput>;
	};
	'users.delete': {
		/** The ID of the user you wish to delete. */
		id: number;
		/** The accountID of the user you wish to delete. */
		accountId: number;
	};
	'users.get': {
		/** The ID of the user to retrieve. */
		id: number;
		/** The accountID of the user you wish to get. */
		accountId: number;
		/** Optional fetch commands. */
		include?: string;
	};
	'users.getEntitlements': {
		/** The ID of the user to retrieve. */
		id: number;
		/** The accountID of the user you wish to get. */
		accountId: number;
	};
	'users.list': {
		/** The accountID of the user you wish to list. */
		accountId: number;
		/** Optional fetch commands. */
		include?: string;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* SuppressNewUserEmail */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'users.listAll': {
		/** Optional fetch commands. */
		include?: string;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* SuppressNewUserEmail */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'users.update': {
		/** The ID of the user you wish to update. */
		id: number;
		/** The accountID of the user you wish to update. */
		accountId: number;
		/** If this user is locked to one company (and its children), this is the unique ID number of the company to which this user belongs. */
		companyId?: number;
		/** The username which is used to log on to the AvaTax website, or to authenticate against API calls. */
		userName: string;
		/** The first or given name of the user. */
		firstName: string;
		/** The last or family name of the user. */
		lastName: string;
		/** The email address to be used to contact this user. If the user has forgotten a password, an email can be sent to this email address with information on how to reset this password. */
		email: string;
		/** The postal code in which this user resides. */
		postalCode?: string;
		/** The security level for this user. */
		securityRoleId:
			| 'NoAccess'
			| 'SiteAdmin'
			| 'AccountOperator'
			| 'AccountAdmin'
			| 'AccountUser'
			| 'SystemAdmin'
			| 'Registrar'
			| 'CSPTester'
			| 'CSPAdmin'
			| 'SystemOperator'
			| 'TechnicalSupportUser'
			| 'TechnicalSupportAdmin'
			| 'TreasuryUser'
			| 'TreasuryAdmin'
			| 'ComplianceUser'
			| 'ComplianceAdmin'
			| 'ProStoresOperator'
			| 'CompanyUser'
			| 'CompanyAdmin'
			| 'ComplianceTempUser'
			| 'ComplianceRootUser'
			| 'ComplianceOperator'
			| 'SSTAdmin'
			| 'FirmUser'
			| 'FirmAdmin'
			| 'BatchServiceAdmin'
			| 'ECMAccountUser'
			| 'ECMCompanyUser'
			| 'ReturnsOnlyAccountAdmin'
			| 'ReturnsOnlyAccountUser'
			| 'ReturnsOnlyCompanyAdmin'
			| 'ReturnsOnlyCompanyUser'
			| 'AvaTaxOnlyAccountAdmin'
			| 'AvaTaxOnlyAccountUser'
			| 'AvaTaxOnlyCompanyAdmin'
			| 'AvaTaxOnlyCompanyUser'
			| 'AvaTaxOnlyUserAdmin'
			| 'CustomRole';
		/** The status of the user's password. For a new user created, this is always going to be `UserMustChange` */
		passwordStatus?: 'UserCannotChange' | 'UserCanChange' | 'UserMustChange';
		/** True if this user is currently active. */
		isActive?: boolean;
		/** Matches the subjectId of corresponding user record in AI. */
		subjectId?: string;
		/** The date/time when this record was migrated to Avalara Identity modified. */
		migratedDate?: string;
		/** Suppress new user email */
		suppressNewUserEmail?: boolean;
		/** A boolean flag to identify if the user is deleted */
		isDeleted?: boolean;
	};
	'utilities.getMySubscription': {
		/** The service to check */
		serviceTypeId: string;
	};
	'utilities.listMySubscriptions': Record<string, never>;
	'utilities.ping': Record<string, never>;
	'vendorCertificates.list': {
		/** The ID number of the company to search */
		companyId: number;
		/** OPTIONAL: A comma separated list of special fetch options. You can specify one or more of the following: * customers - Retrieves the list of vendors linked to the certificate. * po_numbers - Retrieves all PO numbers tied to the certificate. * attributes - Retrieves all attributes applied to the… */
		include?: string;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* documentTypeId, documentTypeDescription, originalFilename, exemptionNumber, jurisdictions,… */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'vendors.create': {
		/** The unique ID number of the company that recorded this vendor */
		companyId: number;
		items: Array<AvalaraVendorModelInput>;
	};
	'vendors.delete': {
		/** The unique ID number of the company that recorded this vendor */
		companyId: number;
		/** The unique code representing this vendor */
		vendorCode: string;
	};
	'vendors.get': {
		/** The unique ID number of the company that recorded this vendor */
		companyId: number;
		vendorCode: string;
		/** Specify optional additional objects to include in this fetch request */
		include?: string;
	};
	'vendors.list': {
		/** The unique ID number of the company that recorded this vendor */
		companyId: number;
		/** OPTIONAL - You can specify any of the values in `certificates`, `attributes`, `active_certificates`, `histories`, `logs`, `jobs`, `billTos`, `shipTos`, `shipToStates`, and `custom_fields` to fetch additional information for this certificate. */
		include?: string;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* VendorAdditionalInfo, isoCode */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'vendors.listCertificates': {
		/** The unique ID number of the company that recorded this vendor */
		companyId: number;
		/** The unique code representing this vendor */
		vendorCode: string;
		/** OPTIONAL: A comma separated list of special fetch options. You can specify one or more of the following: * vendors - Retrieves the list of vendors linked to the certificate. * po_numbers - Retrieves all PO numbers tied to the certificate. * attributes - Retrieves all attributes applied to the… */
		include?: string;
		/** A filter statement to identify specific records to retrieve. For more information on filtering, see [Filtering in REST](http://developer.avalara.com/avatax/filtering-in-rest/).<br />*Not filterable:* documentTypeId, documentTypeDescription, originalFilename, exemptionNumber, jurisdictions,… */
		filter?: string;
		/** If nonzero, return no more than this number of results. Used with `$skip` to provide pagination for large datasets. Unless otherwise specified, the maximum number of records that can be returned from an API call is 1,000 records. */
		top?: number;
		/** If nonzero, skip this number of results before returning data. Used with `$top` to provide pagination for large datasets. */
		skip?: number;
		/** A comma separated list of sort statements in the format `(fieldname) [ASC|DESC]`, for example `id ASC`. */
		orderBy?: string;
	};
	'vendors.update': {
		/** The unique ID number of the company that recorded this vendor */
		companyId: number;
		/** The unique code representing this vendor */
		vendorCode: string;
		/** The unique code identifying this vendor. Must be unique within your company. This code should be used in the `customerCode` field of any call that creates or adjusts a transaction in order to ensure that this vendor's tax determination (trusted, auto-accrue, or always-tax) is correctly applied. */
		customerCode: string;
		/** Indicates whether this entity is a vendor. This flag helps distinguish vendors from regular customers in the system. Note: This field is automatically set to true for vendor endpoints and cannot be overridden by user filters. */
		isVendor?: boolean;
		vendorAdditionalInfo?: AvalaraVendorAdditionalInfoModelInput;
		/** A customer-configurable alternate ID number for this customer. You may set this value to match any other system that would like to reference this customer record. */
		alternateId?: string;
		/** A friendly name identifying this customer. */
		name: string;
		/** Indicates the "Attn:" component of the address for this customer, if this customer requires mailings to be shipped to the attention of a specific person or department name. */
		attnName?: string;
		/** First line of the street address of this customer. */
		line1: string;
		/** Second line of the street address of this customer. */
		line2?: string;
		/** City component of the street address of this customer. */
		city: string;
		/** Postal Code / Zip Code component of the address of this customer. */
		postalCode: string;
		/** The main phone number for this customer. */
		phoneNumber?: string;
		/** The fax phone number for this customer, if any. */
		faxNumber?: string;
		/** The main email address for this customer. */
		emailAddress?: string;
		/** The name of the main contact person for this customer. */
		contactName?: string;
		/** Name or ISO 3166 code identifying the country. This field supports many different country identifiers: * Two character ISO 3166 codes * Three character ISO 3166 codes * Fully spelled out names of the country in ISO supported languages * Common alternative spellings for many countries For a full… */
		country: string;
		/** ISO 3166 code identifying the region within the country. Two and three character ISO 3166 region codes. This is a required field if the country is US or CA. For other countries, this is an optional field. For a full list of all supported codes, please see the Definitions API `ListRegions`. */
		region?: string;
		/** True if this customer record is specifically used for bill-to purposes. */
		isBill?: boolean;
		/** True if this customer record is specifically used for ship-to purposes. */
		isShip?: boolean;
		/** For customers in the United States, this field is the federal taxpayer ID number. For businesses, this is a Federal Employer Identification Number. For individuals, this will be a Social Security Number. */
		taxpayerIdNumber?: string;
		/** A list of exemption certficates that apply to this customer. You can fetch this data by specifying `$include=certificates` when calling a customer fetch API. */
		certificates?: Array<AvalaraCertificateModelInput>;
		/** A list of custom fields defined on this customer. For more information about custom fields, see the [Avalara Help Center article about custom fields](https://help.avalara.com/0021_Avalara_CertCapture/All_About_CertCapture/Edit_or_Remove_Details_about_Customers). */
		customFields?: Array<AvalaraCustomFieldModelInput>;
		/** A list of exposure zones where you do business with this customer. To keep track of certificates that are needed for each customer, set this value to a list of all exposure zones where you sell products to this customer. You can find a list of exposure zones by calling `ListExposureZones`. This… */
		exposureZones?: Array<AvalaraExposureZoneModelInput>;
		/** A list of bill-to customer records that are connected to this ship-to customer. Customer records represent businesses or individuals who can provide exemption certificates. Some customers may have certificates that are linked to their shipping address or their billing address. To group these… */
		billTos?: Array<AvalaraCustomerModelInput>;
		/** A list of ship-to customer records that are connected to this bill-to customer. Customer records represent businesses or individuals who can provide exemption certificates. Some customers may have certificates that are linked to their shipping address or their billing address. To group these… */
		shipTos?: Array<AvalaraCustomerModelInput>;
		/** A list of attributes that apply to this customer. You can fetch this data by specifying `$include=attributes` when calling a customer fetch API. */
		attributes?: Array<AvalaraCustomerAttributeModelInput>;
		/** A list of active certificates with exemption reasons. */
		activeCertificates?: Array<AvalaraActiveCertificateModelInput>;
		/** A list of field update histories for this customer. */
		histories?: Array<AvalaraHistoryModelInput>;
		/** A list of logs for this customer. */
		logs?: Array<AvalaraCertificateLogModelInput>;
		/** A list of states where this customer ships to. */
		shipToStates?: Array<AvalaraStateModelInput>;
	};
};

export type AvalaraOperationOutputs = {
	'accounts.audit': AvalaraAuditModelFetchResult;
	'accounts.deleteLicenseKey': Array<AvalaraErrorDetail>;
	'accounts.get': AvalaraAccountModel;
	'accounts.getConfiguration': Array<AvalaraAccountConfigurationModel>;
	'accounts.getLicenseKey': AvalaraAccountLicenseKeyModel;
	'accounts.list': AvalaraAccountModelFetchResult;
	'accounts.listLicenseKeys': Array<AvalaraAccountLicenseKeyModel>;
	'accounts.listManagedReturnsAccounts': AvalaraMrsCompanyModelFetchResult;
	'accounts.setConfiguration': Array<AvalaraAccountConfigurationModel>;
	'addresses.resolve': AvalaraAddressResolutionModel;
	'addresses.resolveMany': AvalaraAddressResolutionModel;
	'apConfigSettings.create': AvalaraAPConfigSettingSuccessResponseModel;
	'apConfigSettings.get': AvalaraAPConfigSettingSuccessResponseModelFetchResult;
	'apConfigSettings.list': AvalaraAPConfigSettingSuccessResponseModelFetchResult;
	'apConfigSettings.update': AvalaraAPConfigSettingSuccessResponseModel;
	'avaFileForms.get': AvalaraAvaFileFormModel;
	'avaFileForms.list': AvalaraAvaFileFormModelFetchResult;
	'batches.cancel': AvalaraBatchModel;
	'batches.create': Array<AvalaraBatchModel>;
	'batches.createAdvancedRules': AvalaraCreateAdvancedRulesBatchResponseModel;
	'batches.createCustomRules': AvalaraCreateCustomRulesBatchResponseModel;
	'batches.createItemImport': AvalaraCreateItemImportBatchResponseModel;
	'batches.createTransaction': AvalaraCreateTransactionBatchResponseModel;
	'batches.download': FileOutput;
	'batches.get': AvalaraBatchModel;
	'batches.list': AvalaraBatchModelFetchResult;
	'batches.listAll': AvalaraBatchModelFetchResult;
	'certExpressInvites.create': Array<AvalaraCertExpressInvitationStatusModel>;
	'certExpressInvites.get': AvalaraCertExpressInvitationModel;
	'certExpressInvites.list': AvalaraCertExpressInvitationModelFetchResult;
	'certificates.create': Array<AvalaraCertificateModel>;
	'certificates.delete': Array<AvalaraErrorDetail>;
	'certificates.deleteCustomFields': {
		/** Avalara accepted the call; it answered with no body. */
		success: true;
	};
	'certificates.deletePoNumbers': {
		/** Avalara accepted the call; it answered with no body. */
		success: true;
	};
	'certificates.downloadImage': FileOutput;
	'certificates.get': AvalaraCertificateModel;
	'certificates.getSetup': AvalaraProvisionStatusModel;
	'certificates.linkAttributes': AvalaraCertificateAttributeModelFetchResult;
	'certificates.linkCustomers': AvalaraCustomerModelFetchResult;
	'certificates.list': AvalaraCertificateModelFetchResult;
	'certificates.listAttributes': AvalaraCertificateAttributeModelFetchResult;
	'certificates.listCustomFields': AvalaraExemptionStatusModel;
	'certificates.listCustomers': AvalaraCustomerModelFetchResult;
	'certificates.listExemptionMatrix': AvalaraExemptionMatrixModelFetchResult;
	'certificates.listLocalExemptJurisdictions': AvalaraCertificateJurisdictionListModelFetchResult;
	'certificates.listTaxTypes': AvalaraCertificateTaxTypeModelFetchResult;
	'certificates.requestSetup': AvalaraProvisionStatusModel;
	'certificates.unlinkAttributes': AvalaraCertificateAttributeModelFetchResult;
	'certificates.unlinkCustomers': AvalaraCustomerModelFetchResult;
	'certificates.update': AvalaraCertificateModel;
	'certificates.updateCustomFields': {
		/** Avalara accepted the call; it answered with no body. */
		success: true;
	};
	'certificates.uploadImage': string;
	'clerk.listLocations': AvalaraClerkLocationModelFetchResult;
	'communicationCertificates.get': AvalaraCommunicationCertificateResponse;
	'communicationCertificates.list': AvalaraCommunicationCertificateResponsePage;
	'companies.certifyIntegration': string;
	'companies.changeFilingStatus': string;
	'companies.create': Array<AvalaraCompanyModel>;
	'companies.createFundingRequest': AvalaraFundingStatusModel;
	'companies.createParameters': Array<AvalaraCompanyParameterDetailModel>;
	'companies.createVatNumbers': Array<AvalaraCustomerVatNumberModel>;
	'companies.delete': Array<AvalaraErrorDetail>;
	'companies.deleteParameter': Array<AvalaraErrorDetail>;
	'companies.deleteVatNumber': Array<AvalaraErrorDetail>;
	'companies.get': AvalaraCompanyModel;
	'companies.getConfiguration': Array<AvalaraCompanyConfigurationModel>;
	'companies.getFilingStatus': string;
	'companies.getFundingConfiguration': AvalaraFundingConfigurationModel;
	'companies.getParameterDetail': AvalaraCompanyParameterDetailModel;
	'companies.getVatNumber': AvalaraCustomerVatNumberModel;
	'companies.initialize': AvalaraCompanyModel;
	'companies.list': AvalaraCompanyModelFetchResult;
	'companies.listAchEntryDetails': Array<AvalaraACHEntryDetailModel>;
	'companies.listCustomersAndSuppliers': AvalaraCustomerSupplierWithCountryParamModelFetchResult;
	'companies.listFundingConfigurations': Array<AvalaraFundingConfigurationModel>;
	'companies.listFundingRequests': Array<AvalaraFundingStatusModel>;
	'companies.listManagedReturnsCompanies': AvalaraMrsCompanyModelFetchResult;
	'companies.listParameterDetails': AvalaraCompanyParameterDetailModelFetchResult;
	'companies.listVatNumbers': AvalaraCustomerVatNumberModelFetchResult;
	'companies.setConfiguration': Array<AvalaraCompanyConfigurationModel>;
	'companies.update': AvalaraCompanyModel;
	'companies.updateParameterDetail': AvalaraCompanyParameterDetailModel;
	'companies.updateVatNumber': AvalaraCustomerVatNumberModel;
	'companies.validateVatNumber': AvalaraCustomerVatNumberModel;
	'compliance.listJurisdictionNames': AvalaraJurisNameModelFetchResult;
	'compliance.listRateOptions': AvalaraComplianceRateOptionModelFetchResult;
	'compliance.listStateConfigs': AvalaraComplianceStateConfigModelFetchResult;
	'compliance.listStateReportingCodes': AvalaraReportCodeOptionModelFetchResult;
	'compliance.listTaxTypeMappings': AvalaraTaxTypeMappingModelFetchResult;
	'contacts.create': Array<AvalaraContactModel>;
	'contacts.delete': Array<AvalaraErrorDetail>;
	'contacts.get': AvalaraContactModel;
	'contacts.list': AvalaraContactModelFetchResult;
	'contacts.listAll': AvalaraContactModelFetchResult;
	'contacts.update': AvalaraContactModel;
	'costCenters.bulkUpload': AvalaraCostCenterBulkUploadOutputModel;
	'costCenters.create': AvalaraCostCenterSuccessResponseModel;
	'costCenters.delete': AvalaraTaxProfileErrorResponseModel;
	'costCenters.get': AvalaraCostCenterSuccessResponseModel;
	'costCenters.list': AvalaraCostCenterSuccessResponseModelFetchResult;
	'costCenters.listAll': AvalaraCostCenterSuccessResponseModelFetchResult;
	'costCenters.update': AvalaraCostCenterSuccessResponseModel;
	'currencyRoundingRules.create': Array<AvalaraAccountCurrencyRoundingRuleModel>;
	'currencyRoundingRules.delete': Array<AvalaraErrorDetail>;
	'currencyRoundingRules.get': AvalaraAccountCurrencyRoundingRuleModel;
	'currencyRoundingRules.list': AvalaraAccountCurrencyRoundingRuleModelFetchResult;
	'currencyRoundingRules.update': AvalaraAccountCurrencyRoundingRuleModel;
	'customRules.create': AvalaraCustomRuleOutputModel;
	'customRules.delete': Array<AvalaraErrorDetail>;
	'customRules.export': AvalaraCustomRulesExportModel;
	'customRules.get': AvalaraCustomRuleOutputModel;
	'customRules.getComponents': AvalaraCustomRuleComponentDefinitionModelFetchResult;
	'customRules.getFields': AvalaraCustomRuleFieldDefinitionModelFetchResult;
	'customRules.getTemplate': AvalaraCustomRuleDefinitionOutputModel;
	'customRules.getTokens': AvalaraCustomRuleTokenDefinitionModelFetchResult;
	'customRules.list': AvalaraCustomRuleSummaryModelFetchResult;
	'customRules.update': AvalaraCustomRuleOutputModel;
	'customRules.validate': AvalaraCustomRuleValidationResultModel;
	'customers.addShipToStates': AvalaraStateModelFetchResult;
	'customers.create': Array<AvalaraCustomerModel>;
	'customers.delete': {
		/** Avalara accepted the call; it answered with no body. */
		success: true;
	};
	'customers.deleteCustomFields': {
		/** Avalara accepted the call; it answered with no body. */
		success: true;
	};
	'customers.get': AvalaraCustomerModel;
	'customers.linkAttributes': AvalaraCustomerAttributeModelFetchResult;
	'customers.linkCertificates': AvalaraCertificateModelFetchResult;
	'customers.linkShipToCustomers': AvalaraCustomerModel;
	'customers.list': AvalaraCustomerModelFetchResult;
	'customers.listActiveCertificates': AvalaraExemptionStatusModel;
	'customers.listAttributes': AvalaraCustomerAttributeModelFetchResult;
	'customers.listCertificates': AvalaraCertificateModelFetchResult;
	'customers.listCustomFields': AvalaraExemptionStatusModel;
	'customers.listInactiveCertificates': AvalaraExemptionStatusModel;
	'customers.listShipToStates': AvalaraStateModelFetchResult;
	'customers.listValidCertificates': AvalaraExemptionStatusModel;
	'customers.removeShipToStates': AvalaraStateModelFetchResult;
	'customers.unlinkAttributes': AvalaraCustomerAttributeModelFetchResult;
	'customers.unlinkCertificates': AvalaraCertificateModelFetchResult;
	'customers.update': AvalaraCustomerModel;
	'customers.updateCustomFields': {
		/** Avalara accepted the call; it answered with no body. */
		success: true;
	};
	'dataSources.create': Array<AvalaraDataSourceModel>;
	'dataSources.delete': Array<AvalaraErrorDetail>;
	'dataSources.get': AvalaraDataSourceModel;
	'dataSources.list': AvalaraDataSourceModelFetchResult;
	'dataSources.listAll': AvalaraDataSourceModelFetchResult;
	'dataSources.update': AvalaraDataSourceModel;
	'definitions.getCrossBorderCode': AvalaraHsCodeModelFetchResult;
	'definitions.listAllMarketplaceLocations': AvalaraMarketplaceModelFetchResult;
	'definitions.listAllUnitOfBasis': AvalaraUnitOfBasisModelFetchResult;
	'definitions.listAvaFileForms': AvalaraAvaFileFormModelFetchResult;
	'definitions.listCertificateAttributes': AvalaraCertificateAttributeModelFetchResult;
	'definitions.listCertificateExemptReasons': AvalaraExemptionReasonModelFetchResult;
	'definitions.listCertificateExposureZones': AvalaraExposureZoneModelFetchResult;
	'definitions.listCertificateProductExemptionCategories': AvalaraCertificateProductExemptionCategoryModelFetchResult;
	'definitions.listClassificationParametersUsage': AvalaraClassificationParameterUsageMapModelFetchResult;
	'definitions.listCommunicationsServiceTypes': AvalaraCommunicationsTSPairModelFetchResult;
	'definitions.listCommunicationsTransactionTypes': AvalaraCommunicationsTransactionTypeModelFetchResult;
	'definitions.listCommunicationsTsPairs': AvalaraCommunicationsTSPairModelFetchResult;
	'definitions.listCountries': AvalaraIsoCountryModelFetchResult;
	'definitions.listCoverLetters': AvalaraCoverLetterModelFetchResult;
	'definitions.listCrossBorderCodes': AvalaraHsCodeModelFetchResult;
	'definitions.listCrossBorderSections': AvalaraHsCodeModelFetchResult;
	'definitions.listCurrencies': AvalaraCurrencyModelFetchResult;
	'definitions.listCurrencyRoundingRuleDefaults': AvalaraCurrencyRoundingRuleDefaultModelFetchResult;
	'definitions.listEntityUseCodes': AvalaraEntityUseCodeModelFetchResult;
	'definitions.listExchangeRateProviderDefinitions': AvalaraExchangeRateProviderDefinitionOutputModelFetchResult;
	'definitions.listFilingFrequencies': AvalaraFilingFrequencyModelFetchResult;
	'definitions.listItemHsCodeClassificationStatus': Array<AvalaraItemHSCodeClassificationStatusOutputModel>;
	'definitions.listItemReverseSyncEvents': Array<AvalaraItemReverseSyncEventDefinitionOutputModel>;
	'definitions.listItemsRecommendationsStatus': Array<AvalaraItemTaxCodeRecommendationStatusModel>;
	'definitions.listItemsStatus': Array<AvalaraItemStatusModel>;
	'definitions.listJurisdictionTaxTypesAndSubTypes': AvalaraJurisdictionTaxTypesAndSubTypesModelFetchResult;
	'definitions.listJurisdictionTypesByRateTypeTaxTypeMapping': Array<string>;
	'definitions.listJurisdictions': AvalaraJurisdictionModelFetchResult;
	'definitions.listJurisdictionsByAddress': AvalaraJurisdictionOverrideModelFetchResult;
	'definitions.listJurisdictionsByRateTypeTaxTypeMapping': AvalaraJurisdictionRateTypeTaxTypeMappingModelFetchResult;
	'definitions.listJurisdictionsHierarchy': AvalaraJurisdictionHierarchyModelFetchResult;
	'definitions.listLocationQuestionsByAddress': AvalaraLocationQuestionModelFetchResult;
	'definitions.listMarketplaceLocations': AvalaraMarketplaceLocationModelFetchResult;
	'definitions.listNexus': AvalaraNexusModelFetchResult;
	'definitions.listNexusByAddress': AvalaraNexusModelFetchResult;
	'definitions.listNexusByCountry': AvalaraNexusModelFetchResult;
	'definitions.listNexusByCountryAndRegion': AvalaraNexusModelFetchResult;
	'definitions.listNexusByFormCode': AvalaraNexusByTaxFormModel;
	'definitions.listNexusByTaxTypeGroup': AvalaraNexusModelFetchResult;
	'definitions.listNexusTaxTypeGroups': AvalaraNexusTaxTypeGroupModelFetchResult;
	'definitions.listNoticeCustomerFundingOptions': AvalaraNoticeCustomerFundingOptionModelFetchResult;
	'definitions.listNoticeCustomerTypes': AvalaraNoticeCustomerTypeModelFetchResult;
	'definitions.listNoticeFilingtypes': AvalaraNoticeFilingTypeModelFetchResult;
	'definitions.listNoticePriorities': AvalaraNoticePriorityModelFetchResult;
	'definitions.listNoticeReasons': AvalaraNoticeReasonModelFetchResult;
	'definitions.listNoticeResponsibilities': AvalaraNoticeResponsibilityModelFetchResult;
	'definitions.listNoticeRootCauses': AvalaraNoticeRootCauseModelFetchResult;
	'definitions.listNoticeStatuses': AvalaraNoticeStatusModelFetchResult;
	'definitions.listNoticeTypes': AvalaraNoticeTypeModelFetchResult;
	'definitions.listParameters': AvalaraParameterModelFetchResult;
	'definitions.listParametersByAccount': AvalaraParameterModelFetchResult;
	'definitions.listParametersByItem': AvalaraParameterModelFetchResult;
	'definitions.listParametersUsage': AvalaraParameterUsageModelFetchResult;
	'definitions.listPermissions': AvalaraStringFetchResult;
	'definitions.listPostalCodes': AvalaraPostalCodeModelFetchResult;
	'definitions.listPreferredPrograms': AvalaraPreferredProgramModelFetchResult;
	'definitions.listProductClassificationSystems': AvalaraProductClassificationSystemModelFetchResult;
	'definitions.listProductClassificationSystemsByCompany': AvalaraProductClassificationSystemModelFetchResult;
	'definitions.listRateTypesByCountry': AvalaraRateTypeModelFetchResult;
	'definitions.listRateTypesByCountryTaxTypeTaxSubType': AvalaraRateTypesModelFetchResult;
	'definitions.listRegions': AvalaraIsoRegionModelFetchResult;
	'definitions.listRegionsByCountry': AvalaraIsoRegionModelFetchResult;
	'definitions.listRegionsByCountryAndTaxTypeAndTaxSubTypeAndRateType': AvalaraIsoRegionModelFetchResult;
	'definitions.listReturnsParametersUsage': AvalaraReturnsParameterUsageModelFetchResult;
	'definitions.listSecurityRoles': AvalaraSecurityRoleModelFetchResult;
	'definitions.listSubscriptionTypes': AvalaraSubscriptionTypeModelFetchResult;
	'definitions.listTags': AvalaraTagsModelFetchResult;
	'definitions.listTaxAuthorities': AvalaraTaxAuthorityModelFetchResult;
	'definitions.listTaxAuthorityForms': AvalaraTaxAuthorityFormModelFetchResult;
	'definitions.listTaxAuthorityTypes': AvalaraTaxAuthorityTypeModelFetchResult;
	'definitions.listTaxCodeTypes': AvalaraTaxCodeTypesModel;
	'definitions.listTaxCodes': AvalaraTaxCodeDefinitionModelFetchResult;
	'definitions.listTaxForms': AvalaraFormMasterModelFetchResult;
	'definitions.listTaxSubTypes': AvalaraTaxSubTypeModelFetchResult;
	'definitions.listTaxSubTypesByCountryAndTaxType': AvalaraTaxSubTypeModelFetchResult;
	'definitions.listTaxSubTypesByJurisdictionAndRegion': AvalaraTaxSubTypeModelFetchResult;
	'definitions.listTaxTypeGroups': AvalaraTaxTypeGroupModelFetchResult;
	'definitions.listTaxTypesByNexusAndCountry': AvalaraTaxTypeModelFetchResult;
	'definitions.listUnitOfBasisByCountryAndTaxTypeAndTaxSubTypeAndRateType': AvalaraUnitOfBasisModelFetchResult;
	'definitions.listUnitOfMeasurement': AvalaraUomModelFetchResult;
	'distanceThresholds.create': Array<AvalaraCompanyDistanceThresholdModel>;
	'distanceThresholds.delete': Array<AvalaraErrorDetail>;
	'distanceThresholds.get': AvalaraCompanyDistanceThresholdModel;
	'distanceThresholds.list': AvalaraCompanyDistanceThresholdModelFetchResult;
	'distanceThresholds.listAll': AvalaraCompanyDistanceThresholdModelFetchResult;
	'distanceThresholds.update': AvalaraCompanyDistanceThresholdModel;
	'domainVerifications.create': AvalaraDcvCreationResponse;
	'domainVerifications.get': AvalaraDcvViewModel;
	'domainVerifications.list': Array<AvalaraDcvViewModel>;
	'ecoNexusThresholds.list': AvalaraEcoNexusThresholdsModel;
	'eventNotifications.delete': AvalaraEventMessageResponseFetchResult;
	'eventNotifications.deleteCommunications': AvalaraEventMessageResponseFetchResult;
	'eventNotifications.list': AvalaraEventMessageResponseFetchResult;
	'eventNotifications.listCommunications': AvalaraEventMessageResponseFetchResult;
	'exchangeRateProviderConfigs.create': AvalaraExchangeRateProviderConfigOutputModel;
	'exchangeRateProviderConfigs.delete': Array<AvalaraErrorDetail>;
	'exchangeRateProviderConfigs.get': AvalaraExchangeRateProviderConfigOutputModel;
	'exchangeRateProviderConfigs.list': AvalaraExchangeRateProviderConfigOutputModelFetchResult;
	'exchangeRateProviderConfigs.update': AvalaraExchangeRateProviderConfigOutputModel;
	'firmClientLinkages.approve': AvalaraFirmClientLinkageOutputModel;
	'firmClientLinkages.get': AvalaraFirmClientLinkageOutputModel;
	'firmClientLinkages.list': AvalaraFirmClientLinkageOutputModelFetchResult;
	'firmClientLinkages.reject': AvalaraFirmClientLinkageOutputModel;
	'firmClientLinkages.revoke': AvalaraFirmClientLinkageOutputModel;
	'formTypeMappings.resolveTask': AvalaraFormTypeMappingModel;
	'fundingRequests.get': AvalaraFundingStatusModel;
	'fundingRequests.getWidget': AvalaraFundingStatusModel;
	'glAccounts.bulkUpload': AvalaraGLAccountBulkUploadOutputModel;
	'glAccounts.create': AvalaraGLAccountSuccessResponseModel;
	'glAccounts.delete': AvalaraTaxProfileErrorResponseModel;
	'glAccounts.get': AvalaraGLAccountSuccessResponseModel;
	'glAccounts.list': AvalaraGLAccountSuccessResponseModelFetchResult;
	'glAccounts.update': AvalaraGLAccountSuccessResponseModel;
	'globalCompliance.getTaxRegion': AvalaraGlobalTaxRegionModel;
	'globalCompliance.listStateConfigs': AvalaraGlobalStateConfigModelFetchResult;
	'globalCompliance.listTaxRates': AvalaraGlobalTaxRateModelFetchResult;
	'globalCompliance.listTaxRegionJurisdictions': AvalaraGlobalTaxRegionJurisdictionModelFetchResult;
	'globalCompliance.listTaxRegions': AvalaraGlobalTaxRegionModelFetchResult;
	'itemSyncRegistrations.create': AvalaraItemReverseSyncRegistrationOutputModel;
	'itemSyncRegistrations.delete': Array<AvalaraObjectDeletedErrorModel>;
	'itemSyncRegistrations.get': AvalaraItemReverseSyncRegistrationOutputModel;
	'itemSyncRegistrations.list': AvalaraItemReverseSyncRegistrationOutputModelFetchResult;
	'itemSyncRegistrations.update': AvalaraItemReverseSyncRegistrationOutputModel;
	'items.aiSearch': AvalaraNaturalLanguageSearchResponseModel;
	'items.batchDeleteClassifications': Array<AvalaraAssociatedObjectDeletedErrorDetailsModel>;
	'items.batchDeleteCustomParameters': Array<AvalaraAssociatedObjectDeletedErrorDetailsModel>;
	'items.batchDeleteParameters': Array<AvalaraAssociatedObjectDeletedErrorDetailsModel>;
	'items.bulkUpload': AvalaraItemBulkUploadOutputModel;
	'items.create': Array<AvalaraItemModel>;
	'items.createClassifications': Array<AvalaraItemClassificationOutputModel>;
	'items.createCustomParameters': Array<AvalaraItemCustomParametersModel>;
	'items.createHsDutyDetail': Array<AvalaraItemHSDutyDetailModel>;
	'items.createParameters': Array<AvalaraItemParameterModel>;
	'items.createTags': Array<AvalaraItemTagDetailOutputModel>;
	'items.createTaxCodeBatch': Array<AvalaraTaxcodeBatchOutputModel>;
	'items.createTaxCodeClassificationRequest': AvalaraItemTaxCodeClassificationRequestOutputModel;
	'items.delete': Array<AvalaraObjectDeletedErrorModel>;
	'items.deleteBatchTaxCodeRecommendations': Array<AvalaraObjectDeletedErrorModel>;
	'items.deleteCatalogue': Array<AvalaraObjectDeletedErrorModel>;
	'items.deleteClassification': Array<AvalaraObjectDeletedErrorModel>;
	'items.deleteCustomParameter': Array<AvalaraObjectDeletedErrorModel>;
	'items.deleteHsCodeClassificationStatus': {
		/** Avalara accepted the call; it answered with no body. */
		success: true;
	};
	'items.deleteHsDutyDetail': Array<AvalaraObjectDeletedErrorModel>;
	'items.deleteImage': Array<AvalaraAssociatedObjectDeletedErrorDetailsModel>;
	'items.deleteParameter': Array<AvalaraObjectDeletedErrorModel>;
	'items.deleteTag': Array<AvalaraObjectDeletedErrorModel>;
	'items.deleteTags': Array<AvalaraAssociatedObjectDeletedErrorDetailsModel>;
	'items.dismissHsCodeClassificationStatus': AvalaraItemHSCodeClassificationStatusModel;
	'items.fetchHsDutyDetail': Array<AvalaraItemHSDutyDetailModel>;
	'items.get': AvalaraItemModel;
	'items.getBatchTaxCodeRecommendations': AvalaraItemTaxcodeRecommendationBatchStatusOutputModel;
	'items.getClassification': AvalaraItemClassificationOutputModel;
	'items.getCustomParameter': AvalaraItemCustomParametersModel;
	'items.getHsCodeClassificationSla': AvalaraItemHSCodeClassificationSlaOutputModel;
	'items.getHsDutyDetail': AvalaraItemHSDutyDetailModel;
	'items.getParameter': AvalaraItemParameterModel;
	'items.getPremiumClassification': AvalaraItemPremiumClassificationOutputModel;
	'items.getProductImage': AvalaraItemImageDetailOutputModel;
	'items.getSyncTaxCodeRecommendations': Array<AvalaraItemTaxcodeRecommendationBatchesOutputModel>;
	'items.getTags': AvalaraItemTagDetailOutputModelFetchResult;
	'items.getTaxCodeRecommendations': Array<AvalaraTaxCodeRecommendationOutputModel>;
	'items.initiateHsCodeClassification': Array<AvalaraItemHSCodeClassificationOutputModel>;
	'items.list': AvalaraItemModelFetchResult;
	'items.listAll': AvalaraItemModelFetchResult;
	'items.listBySystemCode': AvalaraItemModelFetchResult;
	'items.listByTag': AvalaraItemModelFetchResult;
	'items.listClassifications': AvalaraItemClassificationOutputModelFetchResult;
	'items.listCustomParameters': AvalaraItemCustomParametersModelFetchResult;
	'items.listImportRestrictions': AvalaraItemRestrictionOutputModelFetchResult;
	'items.listParameters': AvalaraItemParameterModelFetchResult;
	'items.listPremiumClassifications': AvalaraItemPremiumClassificationOutputModelFetchResult;
	'items.listRecommendedParameters': AvalaraParameterModelFetchResult;
	'items.patch': AvalaraItemModel;
	'items.syncCatalogue': AvalaraItemCatalogueOutputModel;
	'items.update': AvalaraItemModel;
	'items.updateClassification': AvalaraItemClassificationOutputModel;
	'items.updateCustomParameter': AvalaraItemCustomParametersModel;
	'items.updateHsDutyDetail': Array<AvalaraItemHSDutyDetailModel>;
	'items.updateImage': AvalaraItemImageDetailsModel;
	'items.updateParameter': AvalaraItemParameterModel;
	'items.uploadImage': AvalaraItemImageDetailsModel;
	'items.upsertClassifications': Array<AvalaraItemClassificationOutputModel>;
	'items.upsertCustomParameter': Array<AvalaraItemCustomParametersModel>;
	'items.upsertParameter': Array<AvalaraItemParameterModel>;
	'items.verifyHsCode': AvalaraItemHSCodeVerificationOutputModel;
	'jobs.create': AvalaraJobModel;
	'jobs.createPhase': AvalaraJobPhaseModel;
	'jobs.createTask': AvalaraJobTaskModel;
	'jobs.delete': AvalaraJobModel;
	'jobs.deletePhase': AvalaraJobPhaseModel;
	'jobs.deleteTask': AvalaraJobTaskModel;
	'jobs.get': AvalaraJobModel;
	'jobs.list': AvalaraJobModelFetchResult;
	'jobs.update': AvalaraJobModel;
	'jobs.updatePhase': AvalaraJobPhaseModel;
	'jobs.updateTask': AvalaraJobTaskModel;
	'jurisdictionOverrides.create': Array<AvalaraJurisdictionOverrideModel>;
	'jurisdictionOverrides.delete': Array<AvalaraErrorDetail>;
	'jurisdictionOverrides.get': AvalaraJurisdictionOverrideModel;
	'jurisdictionOverrides.list': AvalaraJurisdictionOverrideModelFetchResult;
	'jurisdictionOverrides.listByAccount': AvalaraJurisdictionOverrideModelFetchResult;
	'jurisdictionOverrides.update': AvalaraJurisdictionOverrideModel;
	'locations.create': Array<AvalaraLocationModel>;
	'locations.createParameters': Array<AvalaraLocationParameterModel>;
	'locations.delete': Array<AvalaraErrorDetail>;
	'locations.deleteParameter': Array<AvalaraErrorDetail>;
	'locations.get': AvalaraLocationModel;
	'locations.getParameter': AvalaraLocationParameterModel;
	'locations.list': AvalaraLocationModelFetchResult;
	'locations.listAll': AvalaraLocationModelFetchResult;
	'locations.listParameters': AvalaraLocationParameterModelFetchResult;
	'locations.update': AvalaraLocationModel;
	'locations.updateParameter': AvalaraLocationParameterModel;
	'locations.validate': AvalaraLocationValidationModel;
	'multiDocument.adjust': AvalaraMultiDocumentModel;
	'multiDocument.audit': AvalaraAuditMultiDocumentModel;
	'multiDocument.commit': AvalaraMultiDocumentModel;
	'multiDocument.create': AvalaraMultiDocumentModel;
	'multiDocument.get': AvalaraMultiDocumentModel;
	'multiDocument.getByCode': AvalaraMultiDocumentModel;
	'multiDocument.list': AvalaraMultiDocumentModelFetchResult;
	'multiDocument.refund': AvalaraMultiDocumentModel;
	'multiDocument.verify': AvalaraMultiDocumentModel;
	'multiDocument.void': AvalaraMultiDocumentModel;
	'nexus.create': Array<AvalaraNexusModel>;
	'nexus.createParameters': Array<AvalaraNexusParameterDetailModel>;
	'nexus.declareByAddress': Array<AvalaraNexusByAddressModel>;
	'nexus.delete': Array<AvalaraErrorDetail>;
	'nexus.deleteParameter': Array<AvalaraErrorDetail>;
	'nexus.deleteParameters': Array<AvalaraErrorDetail>;
	'nexus.get': AvalaraNexusModel;
	'nexus.getByFormCode': AvalaraNexusByTaxFormModel;
	'nexus.getParameter': AvalaraNexusParameterDetailModel;
	'nexus.list': AvalaraNexusModelFetchResult;
	'nexus.listAll': AvalaraNexusModelFetchResult;
	'nexus.listByTaxTypeGroup': AvalaraNexusModelFetchResult;
	'nexus.listParameters': AvalaraNexusParameterDetailModelFetchResult;
	'nexus.update': AvalaraNexusModel;
	'nexus.updateParameter': AvalaraNexusParameterDetailModel;
	'notices.createResponsibilityType': AvalaraNoticeResponsibilityModel;
	'notices.createRootCauseType': AvalaraNoticeRootCauseModel;
	'notices.deleteResponsibilityType': Array<AvalaraErrorDetail>;
	'notices.deleteRootCauseType': Array<AvalaraErrorDetail>;
	'notifications.dismiss': AvalaraNotificationModel;
	'notifications.get': AvalaraNotificationModel;
	'notifications.list': AvalaraNotificationModelFetchResult;
	'registrar.listServiceTypes': AvalaraSubscriptionTypeModelFetchResult;
	'reports.download': FileOutput;
	'reports.downloadAuditLog': FileOutput;
	'reports.exportAuditLogs': Array<AvalaraReportAuditLogResponseModel>;
	'reports.exportDocumentLines': Array<AvalaraReportModel>;
	'reports.get': AvalaraReportModel;
	'reports.getAuditLog': AvalaraReportAuditLogResponseModel;
	'reports.list': AvalaraReportModelFetchResult;
	'settings.create': Array<AvalaraSettingModel>;
	'settings.delete': Array<AvalaraErrorDetail>;
	'settings.get': AvalaraSettingModel;
	'settings.list': AvalaraSettingModelFetchResult;
	'settings.listAll': AvalaraSettingModelFetchResult;
	'settings.update': AvalaraSettingModel;
	'subscriptions.get': AvalaraSubscriptionModel;
	'subscriptions.list': AvalaraSubscriptionModelFetchResult;
	'subscriptions.listByAccount': AvalaraSubscriptionModelFetchResult;
	'taxCodes.create': Array<AvalaraTaxCodeModel>;
	'taxCodes.delete': Array<AvalaraErrorDetail>;
	'taxCodes.get': AvalaraTaxCodeModel;
	'taxCodes.list': AvalaraTaxCodeModelFetchResult;
	'taxCodes.listAll': AvalaraTaxCodeModelFetchResult;
	'taxCodes.update': AvalaraTaxCodeModel;
	'taxContent.buildFile': FileOutput;
	'taxContent.buildFileForLocation': FileOutput;
	'taxContent.downloadRatesByZipCode': FileOutput;
	'taxContent.getRatesByAddress': AvalaraTaxRateModel;
	'taxContent.getRatesByPostalCode': AvalaraTaxRateModel;
	'taxContent.listVatRates': AvalaraRateItemModelFetchResult;
	'taxRules.create': Array<AvalaraTaxRuleModel>;
	'taxRules.createCountryCoefficients': Array<AvalaraCountryCoefficientsResponseModel>;
	'taxRules.delete': Array<AvalaraErrorDetail>;
	'taxRules.get': AvalaraTaxRuleModel;
	'taxRules.list': AvalaraTaxRuleModelFetchResult;
	'taxRules.listAll': AvalaraTaxRuleModelFetchResult;
	'taxRules.listCountryCoefficients': AvalaraCountryCoefficientsEntityFetchResult;
	'taxRules.update': AvalaraTaxRuleModel;
	'transactions.addLines': AvalaraTransactionModel;
	'transactions.adjust': AvalaraTransactionModel;
	'transactions.audit': AvalaraAuditTransactionModel;
	'transactions.auditWithType': AvalaraAuditTransactionModel;
	'transactions.changeCode': AvalaraTransactionModel;
	'transactions.commit': AvalaraTransactionModel;
	'transactions.create': AvalaraTransactionModel;
	'transactions.createOrAdjust': AvalaraTransactionModel;
	'transactions.createVarianceReport': AvalaraVarianceResponseModel;
	'transactions.deleteLines': AvalaraTransactionModel;
	'transactions.get': AvalaraTransactionModel;
	'transactions.getByCode': AvalaraTransactionModel;
	'transactions.getByCodeAndType': AvalaraTransactionModel;
	'transactions.getVarianceReport': AvalaraVarianceResponseModel;
	'transactions.list': AvalaraTransactionModelFetchResult;
	'transactions.listVarianceReports': AvalaraVarianceResponseModel;
	'transactions.refund': AvalaraTransactionModel;
	'transactions.settle': AvalaraTransactionModel;
	'transactions.uncommit': AvalaraTransactionModel;
	'transactions.unvoid': AvalaraTransactionModel;
	'transactions.verify': AvalaraTransactionModel;
	'transactions.void': AvalaraTransactionModel;
	'upcs.create': Array<AvalaraUPCModel>;
	'upcs.delete': Array<AvalaraErrorDetail>;
	'upcs.get': AvalaraUPCModel;
	'upcs.list': AvalaraUPCModelFetchResult;
	'upcs.listAll': AvalaraUPCModelFetchResult;
	'upcs.update': AvalaraUPCModel;
	'userDefinedFields.delete': Array<AvalaraErrorDetail>;
	'userDefinedFields.list': AvalaraCompanyUserDefinedFieldModelFetchResult;
	'userDefinedFields.update': AvalaraCompanyUserDefinedFieldModel;
	'users.create': Array<AvalaraUserModel>;
	'users.delete': Array<AvalaraErrorDetail>;
	'users.get': AvalaraUserModel;
	'users.getEntitlements': AvalaraUserEntitlementModel;
	'users.list': AvalaraUserModelFetchResult;
	'users.listAll': AvalaraUserModelFetchResult;
	'users.update': AvalaraUserModel;
	'utilities.getMySubscription': AvalaraSubscriptionModel;
	'utilities.listMySubscriptions': AvalaraSubscriptionModelFetchResult;
	'utilities.ping': AvalaraPingResultModel;
	'vendorCertificates.list': AvalaraVendorCertificateModelFetchResult;
	'vendors.create': Array<AvalaraVendorModel>;
	'vendors.delete': {
		/** Avalara accepted the call; it answered with no body. */
		success: true;
	};
	'vendors.get': AvalaraVendorModel;
	'vendors.list': AvalaraVendorModelFetchResult;
	'vendors.listCertificates': AvalaraVendorCertificateModelFetchResult;
	'vendors.update': AvalaraVendorModel;
};
