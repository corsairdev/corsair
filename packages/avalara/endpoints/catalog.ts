// Generated with endpoints/operation-types.ts from Avalara's OpenAPI spec:
// one entry per operation in avalara-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { avalaraSchemaEntry } from './openapi-schema';
import { createAvalaraOperation as op } from './operations';

export const avalaraEndpointsNested = {
	accounts: {
		audit: op('accounts.audit'),
		deleteLicenseKey: op('accounts.deleteLicenseKey'),
		get: op('accounts.get'),
		getConfiguration: op('accounts.getConfiguration'),
		getLicenseKey: op('accounts.getLicenseKey'),
		list: op('accounts.list'),
		listLicenseKeys: op('accounts.listLicenseKeys'),
		listManagedReturnsAccounts: op('accounts.listManagedReturnsAccounts'),
		setConfiguration: op('accounts.setConfiguration'),
	},
	addresses: {
		resolve: op('addresses.resolve'),
		resolveMany: op('addresses.resolveMany'),
	},
	apConfigSettings: {
		create: op('apConfigSettings.create'),
		get: op('apConfigSettings.get'),
		list: op('apConfigSettings.list'),
		update: op('apConfigSettings.update'),
	},
	avaFileForms: {
		get: op('avaFileForms.get'),
		list: op('avaFileForms.list'),
	},
	batches: {
		cancel: op('batches.cancel'),
		create: op('batches.create'),
		createAdvancedRules: op('batches.createAdvancedRules'),
		createCustomRules: op('batches.createCustomRules'),
		createItemImport: op('batches.createItemImport'),
		createTransaction: op('batches.createTransaction'),
		download: op('batches.download'),
		get: op('batches.get'),
		list: op('batches.list'),
		listAll: op('batches.listAll'),
	},
	certExpressInvites: {
		create: op('certExpressInvites.create'),
		get: op('certExpressInvites.get'),
		list: op('certExpressInvites.list'),
	},
	certificates: {
		create: op('certificates.create'),
		delete: op('certificates.delete'),
		deleteCustomFields: op('certificates.deleteCustomFields'),
		deletePoNumbers: op('certificates.deletePoNumbers'),
		downloadImage: op('certificates.downloadImage'),
		get: op('certificates.get'),
		getSetup: op('certificates.getSetup'),
		linkAttributes: op('certificates.linkAttributes'),
		linkCustomers: op('certificates.linkCustomers'),
		list: op('certificates.list'),
		listAttributes: op('certificates.listAttributes'),
		listCustomFields: op('certificates.listCustomFields'),
		listCustomers: op('certificates.listCustomers'),
		listExemptionMatrix: op('certificates.listExemptionMatrix'),
		listLocalExemptJurisdictions: op(
			'certificates.listLocalExemptJurisdictions',
		),
		listTaxTypes: op('certificates.listTaxTypes'),
		requestSetup: op('certificates.requestSetup'),
		unlinkAttributes: op('certificates.unlinkAttributes'),
		unlinkCustomers: op('certificates.unlinkCustomers'),
		update: op('certificates.update'),
		updateCustomFields: op('certificates.updateCustomFields'),
		uploadImage: op('certificates.uploadImage'),
	},
	clerk: {
		listLocations: op('clerk.listLocations'),
	},
	communicationCertificates: {
		get: op('communicationCertificates.get'),
		list: op('communicationCertificates.list'),
	},
	companies: {
		certifyIntegration: op('companies.certifyIntegration'),
		changeFilingStatus: op('companies.changeFilingStatus'),
		create: op('companies.create'),
		createFundingRequest: op('companies.createFundingRequest'),
		createParameters: op('companies.createParameters'),
		createVatNumbers: op('companies.createVatNumbers'),
		delete: op('companies.delete'),
		deleteParameter: op('companies.deleteParameter'),
		deleteVatNumber: op('companies.deleteVatNumber'),
		get: op('companies.get'),
		getConfiguration: op('companies.getConfiguration'),
		getFilingStatus: op('companies.getFilingStatus'),
		getFundingConfiguration: op('companies.getFundingConfiguration'),
		getParameterDetail: op('companies.getParameterDetail'),
		getVatNumber: op('companies.getVatNumber'),
		initialize: op('companies.initialize'),
		list: op('companies.list'),
		listAchEntryDetails: op('companies.listAchEntryDetails'),
		listCustomersAndSuppliers: op('companies.listCustomersAndSuppliers'),
		listFundingConfigurations: op('companies.listFundingConfigurations'),
		listFundingRequests: op('companies.listFundingRequests'),
		listManagedReturnsCompanies: op('companies.listManagedReturnsCompanies'),
		listParameterDetails: op('companies.listParameterDetails'),
		listVatNumbers: op('companies.listVatNumbers'),
		setConfiguration: op('companies.setConfiguration'),
		update: op('companies.update'),
		updateParameterDetail: op('companies.updateParameterDetail'),
		updateVatNumber: op('companies.updateVatNumber'),
		validateVatNumber: op('companies.validateVatNumber'),
	},
	compliance: {
		listJurisdictionNames: op('compliance.listJurisdictionNames'),
		listRateOptions: op('compliance.listRateOptions'),
		listStateConfigs: op('compliance.listStateConfigs'),
		listStateReportingCodes: op('compliance.listStateReportingCodes'),
		listTaxTypeMappings: op('compliance.listTaxTypeMappings'),
	},
	contacts: {
		create: op('contacts.create'),
		delete: op('contacts.delete'),
		get: op('contacts.get'),
		list: op('contacts.list'),
		listAll: op('contacts.listAll'),
		update: op('contacts.update'),
	},
	costCenters: {
		bulkUpload: op('costCenters.bulkUpload'),
		create: op('costCenters.create'),
		delete: op('costCenters.delete'),
		get: op('costCenters.get'),
		list: op('costCenters.list'),
		listAll: op('costCenters.listAll'),
		update: op('costCenters.update'),
	},
	currencyRoundingRules: {
		create: op('currencyRoundingRules.create'),
		delete: op('currencyRoundingRules.delete'),
		get: op('currencyRoundingRules.get'),
		list: op('currencyRoundingRules.list'),
		update: op('currencyRoundingRules.update'),
	},
	customRules: {
		create: op('customRules.create'),
		delete: op('customRules.delete'),
		export: op('customRules.export'),
		get: op('customRules.get'),
		getComponents: op('customRules.getComponents'),
		getFields: op('customRules.getFields'),
		getTemplate: op('customRules.getTemplate'),
		getTokens: op('customRules.getTokens'),
		list: op('customRules.list'),
		update: op('customRules.update'),
		validate: op('customRules.validate'),
	},
	customers: {
		addShipToStates: op('customers.addShipToStates'),
		create: op('customers.create'),
		delete: op('customers.delete'),
		deleteCustomFields: op('customers.deleteCustomFields'),
		get: op('customers.get'),
		linkAttributes: op('customers.linkAttributes'),
		linkCertificates: op('customers.linkCertificates'),
		linkShipToCustomers: op('customers.linkShipToCustomers'),
		list: op('customers.list'),
		listActiveCertificates: op('customers.listActiveCertificates'),
		listAttributes: op('customers.listAttributes'),
		listCertificates: op('customers.listCertificates'),
		listCustomFields: op('customers.listCustomFields'),
		listInactiveCertificates: op('customers.listInactiveCertificates'),
		listShipToStates: op('customers.listShipToStates'),
		listValidCertificates: op('customers.listValidCertificates'),
		removeShipToStates: op('customers.removeShipToStates'),
		unlinkAttributes: op('customers.unlinkAttributes'),
		unlinkCertificates: op('customers.unlinkCertificates'),
		update: op('customers.update'),
		updateCustomFields: op('customers.updateCustomFields'),
	},
	dataSources: {
		create: op('dataSources.create'),
		delete: op('dataSources.delete'),
		get: op('dataSources.get'),
		list: op('dataSources.list'),
		listAll: op('dataSources.listAll'),
		update: op('dataSources.update'),
	},
	definitions: {
		getCrossBorderCode: op('definitions.getCrossBorderCode'),
		listAllMarketplaceLocations: op('definitions.listAllMarketplaceLocations'),
		listAllUnitOfBasis: op('definitions.listAllUnitOfBasis'),
		listAvaFileForms: op('definitions.listAvaFileForms'),
		listCertificateAttributes: op('definitions.listCertificateAttributes'),
		listCertificateExemptReasons: op(
			'definitions.listCertificateExemptReasons',
		),
		listCertificateExposureZones: op(
			'definitions.listCertificateExposureZones',
		),
		listCertificateProductExemptionCategories: op(
			'definitions.listCertificateProductExemptionCategories',
		),
		listClassificationParametersUsage: op(
			'definitions.listClassificationParametersUsage',
		),
		listCommunicationsServiceTypes: op(
			'definitions.listCommunicationsServiceTypes',
		),
		listCommunicationsTransactionTypes: op(
			'definitions.listCommunicationsTransactionTypes',
		),
		listCommunicationsTsPairs: op('definitions.listCommunicationsTsPairs'),
		listCountries: op('definitions.listCountries'),
		listCoverLetters: op('definitions.listCoverLetters'),
		listCrossBorderCodes: op('definitions.listCrossBorderCodes'),
		listCrossBorderSections: op('definitions.listCrossBorderSections'),
		listCurrencies: op('definitions.listCurrencies'),
		listCurrencyRoundingRuleDefaults: op(
			'definitions.listCurrencyRoundingRuleDefaults',
		),
		listEntityUseCodes: op('definitions.listEntityUseCodes'),
		listExchangeRateProviderDefinitions: op(
			'definitions.listExchangeRateProviderDefinitions',
		),
		listFilingFrequencies: op('definitions.listFilingFrequencies'),
		listItemHsCodeClassificationStatus: op(
			'definitions.listItemHsCodeClassificationStatus',
		),
		listItemReverseSyncEvents: op('definitions.listItemReverseSyncEvents'),
		listItemsRecommendationsStatus: op(
			'definitions.listItemsRecommendationsStatus',
		),
		listItemsStatus: op('definitions.listItemsStatus'),
		listJurisdictionTaxTypesAndSubTypes: op(
			'definitions.listJurisdictionTaxTypesAndSubTypes',
		),
		listJurisdictionTypesByRateTypeTaxTypeMapping: op(
			'definitions.listJurisdictionTypesByRateTypeTaxTypeMapping',
		),
		listJurisdictions: op('definitions.listJurisdictions'),
		listJurisdictionsByAddress: op('definitions.listJurisdictionsByAddress'),
		listJurisdictionsByRateTypeTaxTypeMapping: op(
			'definitions.listJurisdictionsByRateTypeTaxTypeMapping',
		),
		listJurisdictionsHierarchy: op('definitions.listJurisdictionsHierarchy'),
		listLocationQuestionsByAddress: op(
			'definitions.listLocationQuestionsByAddress',
		),
		listMarketplaceLocations: op('definitions.listMarketplaceLocations'),
		listNexus: op('definitions.listNexus'),
		listNexusByAddress: op('definitions.listNexusByAddress'),
		listNexusByCountry: op('definitions.listNexusByCountry'),
		listNexusByCountryAndRegion: op('definitions.listNexusByCountryAndRegion'),
		listNexusByFormCode: op('definitions.listNexusByFormCode'),
		listNexusByTaxTypeGroup: op('definitions.listNexusByTaxTypeGroup'),
		listNexusTaxTypeGroups: op('definitions.listNexusTaxTypeGroups'),
		listNoticeCustomerFundingOptions: op(
			'definitions.listNoticeCustomerFundingOptions',
		),
		listNoticeCustomerTypes: op('definitions.listNoticeCustomerTypes'),
		listNoticeFilingtypes: op('definitions.listNoticeFilingtypes'),
		listNoticePriorities: op('definitions.listNoticePriorities'),
		listNoticeReasons: op('definitions.listNoticeReasons'),
		listNoticeResponsibilities: op('definitions.listNoticeResponsibilities'),
		listNoticeRootCauses: op('definitions.listNoticeRootCauses'),
		listNoticeStatuses: op('definitions.listNoticeStatuses'),
		listNoticeTypes: op('definitions.listNoticeTypes'),
		listParameters: op('definitions.listParameters'),
		listParametersByAccount: op('definitions.listParametersByAccount'),
		listParametersByItem: op('definitions.listParametersByItem'),
		listParametersUsage: op('definitions.listParametersUsage'),
		listPermissions: op('definitions.listPermissions'),
		listPostalCodes: op('definitions.listPostalCodes'),
		listPreferredPrograms: op('definitions.listPreferredPrograms'),
		listProductClassificationSystems: op(
			'definitions.listProductClassificationSystems',
		),
		listProductClassificationSystemsByCompany: op(
			'definitions.listProductClassificationSystemsByCompany',
		),
		listRateTypesByCountry: op('definitions.listRateTypesByCountry'),
		listRateTypesByCountryTaxTypeTaxSubType: op(
			'definitions.listRateTypesByCountryTaxTypeTaxSubType',
		),
		listRegions: op('definitions.listRegions'),
		listRegionsByCountry: op('definitions.listRegionsByCountry'),
		listRegionsByCountryAndTaxTypeAndTaxSubTypeAndRateType: op(
			'definitions.listRegionsByCountryAndTaxTypeAndTaxSubTypeAndRateType',
		),
		listReturnsParametersUsage: op('definitions.listReturnsParametersUsage'),
		listSecurityRoles: op('definitions.listSecurityRoles'),
		listSubscriptionTypes: op('definitions.listSubscriptionTypes'),
		listTags: op('definitions.listTags'),
		listTaxAuthorities: op('definitions.listTaxAuthorities'),
		listTaxAuthorityForms: op('definitions.listTaxAuthorityForms'),
		listTaxAuthorityTypes: op('definitions.listTaxAuthorityTypes'),
		listTaxCodeTypes: op('definitions.listTaxCodeTypes'),
		listTaxCodes: op('definitions.listTaxCodes'),
		listTaxForms: op('definitions.listTaxForms'),
		listTaxSubTypes: op('definitions.listTaxSubTypes'),
		listTaxSubTypesByCountryAndTaxType: op(
			'definitions.listTaxSubTypesByCountryAndTaxType',
		),
		listTaxSubTypesByJurisdictionAndRegion: op(
			'definitions.listTaxSubTypesByJurisdictionAndRegion',
		),
		listTaxTypeGroups: op('definitions.listTaxTypeGroups'),
		listTaxTypesByNexusAndCountry: op(
			'definitions.listTaxTypesByNexusAndCountry',
		),
		listUnitOfBasisByCountryAndTaxTypeAndTaxSubTypeAndRateType: op(
			'definitions.listUnitOfBasisByCountryAndTaxTypeAndTaxSubTypeAndRateType',
		),
		listUnitOfMeasurement: op('definitions.listUnitOfMeasurement'),
	},
	distanceThresholds: {
		create: op('distanceThresholds.create'),
		delete: op('distanceThresholds.delete'),
		get: op('distanceThresholds.get'),
		list: op('distanceThresholds.list'),
		listAll: op('distanceThresholds.listAll'),
		update: op('distanceThresholds.update'),
	},
	domainVerifications: {
		create: op('domainVerifications.create'),
		get: op('domainVerifications.get'),
		list: op('domainVerifications.list'),
	},
	ecoNexusThresholds: {
		list: op('ecoNexusThresholds.list'),
	},
	eventNotifications: {
		delete: op('eventNotifications.delete'),
		deleteCommunications: op('eventNotifications.deleteCommunications'),
		list: op('eventNotifications.list'),
		listCommunications: op('eventNotifications.listCommunications'),
	},
	exchangeRateProviderConfigs: {
		create: op('exchangeRateProviderConfigs.create'),
		delete: op('exchangeRateProviderConfigs.delete'),
		get: op('exchangeRateProviderConfigs.get'),
		list: op('exchangeRateProviderConfigs.list'),
		update: op('exchangeRateProviderConfigs.update'),
	},
	firmClientLinkages: {
		approve: op('firmClientLinkages.approve'),
		get: op('firmClientLinkages.get'),
		list: op('firmClientLinkages.list'),
		reject: op('firmClientLinkages.reject'),
		revoke: op('firmClientLinkages.revoke'),
	},
	formTypeMappings: {
		resolveTask: op('formTypeMappings.resolveTask'),
	},
	fundingRequests: {
		get: op('fundingRequests.get'),
		getWidget: op('fundingRequests.getWidget'),
	},
	glAccounts: {
		bulkUpload: op('glAccounts.bulkUpload'),
		create: op('glAccounts.create'),
		delete: op('glAccounts.delete'),
		get: op('glAccounts.get'),
		list: op('glAccounts.list'),
		update: op('glAccounts.update'),
	},
	globalCompliance: {
		getTaxRegion: op('globalCompliance.getTaxRegion'),
		listStateConfigs: op('globalCompliance.listStateConfigs'),
		listTaxRates: op('globalCompliance.listTaxRates'),
		listTaxRegionJurisdictions: op(
			'globalCompliance.listTaxRegionJurisdictions',
		),
		listTaxRegions: op('globalCompliance.listTaxRegions'),
	},
	itemSyncRegistrations: {
		create: op('itemSyncRegistrations.create'),
		delete: op('itemSyncRegistrations.delete'),
		get: op('itemSyncRegistrations.get'),
		list: op('itemSyncRegistrations.list'),
		update: op('itemSyncRegistrations.update'),
	},
	items: {
		aiSearch: op('items.aiSearch'),
		batchDeleteClassifications: op('items.batchDeleteClassifications'),
		batchDeleteCustomParameters: op('items.batchDeleteCustomParameters'),
		batchDeleteParameters: op('items.batchDeleteParameters'),
		bulkUpload: op('items.bulkUpload'),
		create: op('items.create'),
		createClassifications: op('items.createClassifications'),
		createCustomParameters: op('items.createCustomParameters'),
		createHsDutyDetail: op('items.createHsDutyDetail'),
		createParameters: op('items.createParameters'),
		createTags: op('items.createTags'),
		createTaxCodeBatch: op('items.createTaxCodeBatch'),
		createTaxCodeClassificationRequest: op(
			'items.createTaxCodeClassificationRequest',
		),
		delete: op('items.delete'),
		deleteBatchTaxCodeRecommendations: op(
			'items.deleteBatchTaxCodeRecommendations',
		),
		deleteCatalogue: op('items.deleteCatalogue'),
		deleteClassification: op('items.deleteClassification'),
		deleteCustomParameter: op('items.deleteCustomParameter'),
		deleteHsCodeClassificationStatus: op(
			'items.deleteHsCodeClassificationStatus',
		),
		deleteHsDutyDetail: op('items.deleteHsDutyDetail'),
		deleteImage: op('items.deleteImage'),
		deleteParameter: op('items.deleteParameter'),
		deleteTag: op('items.deleteTag'),
		deleteTags: op('items.deleteTags'),
		dismissHsCodeClassificationStatus: op(
			'items.dismissHsCodeClassificationStatus',
		),
		fetchHsDutyDetail: op('items.fetchHsDutyDetail'),
		get: op('items.get'),
		getBatchTaxCodeRecommendations: op('items.getBatchTaxCodeRecommendations'),
		getClassification: op('items.getClassification'),
		getCustomParameter: op('items.getCustomParameter'),
		getHsCodeClassificationSla: op('items.getHsCodeClassificationSla'),
		getHsDutyDetail: op('items.getHsDutyDetail'),
		getParameter: op('items.getParameter'),
		getPremiumClassification: op('items.getPremiumClassification'),
		getProductImage: op('items.getProductImage'),
		getSyncTaxCodeRecommendations: op('items.getSyncTaxCodeRecommendations'),
		getTags: op('items.getTags'),
		getTaxCodeRecommendations: op('items.getTaxCodeRecommendations'),
		initiateHsCodeClassification: op('items.initiateHsCodeClassification'),
		list: op('items.list'),
		listAll: op('items.listAll'),
		listBySystemCode: op('items.listBySystemCode'),
		listByTag: op('items.listByTag'),
		listClassifications: op('items.listClassifications'),
		listCustomParameters: op('items.listCustomParameters'),
		listImportRestrictions: op('items.listImportRestrictions'),
		listParameters: op('items.listParameters'),
		listPremiumClassifications: op('items.listPremiumClassifications'),
		listRecommendedParameters: op('items.listRecommendedParameters'),
		patch: op('items.patch'),
		syncCatalogue: op('items.syncCatalogue'),
		update: op('items.update'),
		updateClassification: op('items.updateClassification'),
		updateCustomParameter: op('items.updateCustomParameter'),
		updateHsDutyDetail: op('items.updateHsDutyDetail'),
		updateImage: op('items.updateImage'),
		updateParameter: op('items.updateParameter'),
		uploadImage: op('items.uploadImage'),
		upsertClassifications: op('items.upsertClassifications'),
		upsertCustomParameter: op('items.upsertCustomParameter'),
		upsertParameter: op('items.upsertParameter'),
		verifyHsCode: op('items.verifyHsCode'),
	},
	jobs: {
		create: op('jobs.create'),
		createPhase: op('jobs.createPhase'),
		createTask: op('jobs.createTask'),
		delete: op('jobs.delete'),
		deletePhase: op('jobs.deletePhase'),
		deleteTask: op('jobs.deleteTask'),
		get: op('jobs.get'),
		list: op('jobs.list'),
		update: op('jobs.update'),
		updatePhase: op('jobs.updatePhase'),
		updateTask: op('jobs.updateTask'),
	},
	jurisdictionOverrides: {
		create: op('jurisdictionOverrides.create'),
		delete: op('jurisdictionOverrides.delete'),
		get: op('jurisdictionOverrides.get'),
		list: op('jurisdictionOverrides.list'),
		listByAccount: op('jurisdictionOverrides.listByAccount'),
		update: op('jurisdictionOverrides.update'),
	},
	locations: {
		create: op('locations.create'),
		createParameters: op('locations.createParameters'),
		delete: op('locations.delete'),
		deleteParameter: op('locations.deleteParameter'),
		get: op('locations.get'),
		getParameter: op('locations.getParameter'),
		list: op('locations.list'),
		listAll: op('locations.listAll'),
		listParameters: op('locations.listParameters'),
		update: op('locations.update'),
		updateParameter: op('locations.updateParameter'),
		validate: op('locations.validate'),
	},
	multiDocument: {
		adjust: op('multiDocument.adjust'),
		audit: op('multiDocument.audit'),
		commit: op('multiDocument.commit'),
		create: op('multiDocument.create'),
		get: op('multiDocument.get'),
		getByCode: op('multiDocument.getByCode'),
		list: op('multiDocument.list'),
		refund: op('multiDocument.refund'),
		verify: op('multiDocument.verify'),
		void: op('multiDocument.void'),
	},
	nexus: {
		create: op('nexus.create'),
		createParameters: op('nexus.createParameters'),
		declareByAddress: op('nexus.declareByAddress'),
		delete: op('nexus.delete'),
		deleteParameter: op('nexus.deleteParameter'),
		deleteParameters: op('nexus.deleteParameters'),
		get: op('nexus.get'),
		getByFormCode: op('nexus.getByFormCode'),
		getParameter: op('nexus.getParameter'),
		list: op('nexus.list'),
		listAll: op('nexus.listAll'),
		listByTaxTypeGroup: op('nexus.listByTaxTypeGroup'),
		listParameters: op('nexus.listParameters'),
		update: op('nexus.update'),
		updateParameter: op('nexus.updateParameter'),
	},
	notices: {
		createResponsibilityType: op('notices.createResponsibilityType'),
		createRootCauseType: op('notices.createRootCauseType'),
		deleteResponsibilityType: op('notices.deleteResponsibilityType'),
		deleteRootCauseType: op('notices.deleteRootCauseType'),
	},
	notifications: {
		dismiss: op('notifications.dismiss'),
		get: op('notifications.get'),
		list: op('notifications.list'),
	},
	registrar: {
		listServiceTypes: op('registrar.listServiceTypes'),
	},
	reports: {
		download: op('reports.download'),
		downloadAuditLog: op('reports.downloadAuditLog'),
		exportAuditLogs: op('reports.exportAuditLogs'),
		exportDocumentLines: op('reports.exportDocumentLines'),
		get: op('reports.get'),
		getAuditLog: op('reports.getAuditLog'),
		list: op('reports.list'),
	},
	settings: {
		create: op('settings.create'),
		delete: op('settings.delete'),
		get: op('settings.get'),
		list: op('settings.list'),
		listAll: op('settings.listAll'),
		update: op('settings.update'),
	},
	subscriptions: {
		get: op('subscriptions.get'),
		list: op('subscriptions.list'),
		listByAccount: op('subscriptions.listByAccount'),
	},
	taxCodes: {
		create: op('taxCodes.create'),
		delete: op('taxCodes.delete'),
		get: op('taxCodes.get'),
		list: op('taxCodes.list'),
		listAll: op('taxCodes.listAll'),
		update: op('taxCodes.update'),
	},
	taxContent: {
		buildFile: op('taxContent.buildFile'),
		buildFileForLocation: op('taxContent.buildFileForLocation'),
		downloadRatesByZipCode: op('taxContent.downloadRatesByZipCode'),
		getRatesByAddress: op('taxContent.getRatesByAddress'),
		getRatesByPostalCode: op('taxContent.getRatesByPostalCode'),
		listVatRates: op('taxContent.listVatRates'),
	},
	taxRules: {
		create: op('taxRules.create'),
		createCountryCoefficients: op('taxRules.createCountryCoefficients'),
		delete: op('taxRules.delete'),
		get: op('taxRules.get'),
		list: op('taxRules.list'),
		listAll: op('taxRules.listAll'),
		listCountryCoefficients: op('taxRules.listCountryCoefficients'),
		update: op('taxRules.update'),
	},
	transactions: {
		addLines: op('transactions.addLines'),
		adjust: op('transactions.adjust'),
		audit: op('transactions.audit'),
		auditWithType: op('transactions.auditWithType'),
		changeCode: op('transactions.changeCode'),
		commit: op('transactions.commit'),
		create: op('transactions.create'),
		createOrAdjust: op('transactions.createOrAdjust'),
		createVarianceReport: op('transactions.createVarianceReport'),
		deleteLines: op('transactions.deleteLines'),
		get: op('transactions.get'),
		getByCode: op('transactions.getByCode'),
		getByCodeAndType: op('transactions.getByCodeAndType'),
		getVarianceReport: op('transactions.getVarianceReport'),
		list: op('transactions.list'),
		listVarianceReports: op('transactions.listVarianceReports'),
		refund: op('transactions.refund'),
		settle: op('transactions.settle'),
		uncommit: op('transactions.uncommit'),
		unvoid: op('transactions.unvoid'),
		verify: op('transactions.verify'),
		void: op('transactions.void'),
	},
	upcs: {
		create: op('upcs.create'),
		delete: op('upcs.delete'),
		get: op('upcs.get'),
		list: op('upcs.list'),
		listAll: op('upcs.listAll'),
		update: op('upcs.update'),
	},
	userDefinedFields: {
		delete: op('userDefinedFields.delete'),
		list: op('userDefinedFields.list'),
		update: op('userDefinedFields.update'),
	},
	users: {
		create: op('users.create'),
		delete: op('users.delete'),
		get: op('users.get'),
		getEntitlements: op('users.getEntitlements'),
		list: op('users.list'),
		listAll: op('users.listAll'),
		update: op('users.update'),
	},
	utilities: {
		getMySubscription: op('utilities.getMySubscription'),
		listMySubscriptions: op('utilities.listMySubscriptions'),
		ping: op('utilities.ping'),
	},
	vendorCertificates: {
		list: op('vendorCertificates.list'),
	},
	vendors: {
		create: op('vendors.create'),
		delete: op('vendors.delete'),
		get: op('vendors.get'),
		list: op('vendors.list'),
		listCertificates: op('vendors.listCertificates'),
		update: op('vendors.update'),
	},
} as const;

export const avalaraEndpointSchemas = {
	'accounts.audit': avalaraSchemaEntry('accounts.audit'),
	'accounts.deleteLicenseKey': avalaraSchemaEntry('accounts.deleteLicenseKey'),
	'accounts.get': avalaraSchemaEntry('accounts.get'),
	'accounts.getConfiguration': avalaraSchemaEntry('accounts.getConfiguration'),
	'accounts.getLicenseKey': avalaraSchemaEntry('accounts.getLicenseKey'),
	'accounts.list': avalaraSchemaEntry('accounts.list'),
	'accounts.listLicenseKeys': avalaraSchemaEntry('accounts.listLicenseKeys'),
	'accounts.listManagedReturnsAccounts': avalaraSchemaEntry(
		'accounts.listManagedReturnsAccounts',
	),
	'accounts.setConfiguration': avalaraSchemaEntry('accounts.setConfiguration'),
	'addresses.resolve': avalaraSchemaEntry('addresses.resolve'),
	'addresses.resolveMany': avalaraSchemaEntry('addresses.resolveMany'),
	'apConfigSettings.create': avalaraSchemaEntry('apConfigSettings.create'),
	'apConfigSettings.get': avalaraSchemaEntry('apConfigSettings.get'),
	'apConfigSettings.list': avalaraSchemaEntry('apConfigSettings.list'),
	'apConfigSettings.update': avalaraSchemaEntry('apConfigSettings.update'),
	'avaFileForms.get': avalaraSchemaEntry('avaFileForms.get'),
	'avaFileForms.list': avalaraSchemaEntry('avaFileForms.list'),
	'batches.cancel': avalaraSchemaEntry('batches.cancel'),
	'batches.create': avalaraSchemaEntry('batches.create'),
	'batches.createAdvancedRules': avalaraSchemaEntry(
		'batches.createAdvancedRules',
	),
	'batches.createCustomRules': avalaraSchemaEntry('batches.createCustomRules'),
	'batches.createItemImport': avalaraSchemaEntry('batches.createItemImport'),
	'batches.createTransaction': avalaraSchemaEntry('batches.createTransaction'),
	'batches.download': avalaraSchemaEntry('batches.download'),
	'batches.get': avalaraSchemaEntry('batches.get'),
	'batches.list': avalaraSchemaEntry('batches.list'),
	'batches.listAll': avalaraSchemaEntry('batches.listAll'),
	'certExpressInvites.create': avalaraSchemaEntry('certExpressInvites.create'),
	'certExpressInvites.get': avalaraSchemaEntry('certExpressInvites.get'),
	'certExpressInvites.list': avalaraSchemaEntry('certExpressInvites.list'),
	'certificates.create': avalaraSchemaEntry('certificates.create'),
	'certificates.delete': avalaraSchemaEntry('certificates.delete'),
	'certificates.deleteCustomFields': avalaraSchemaEntry(
		'certificates.deleteCustomFields',
	),
	'certificates.deletePoNumbers': avalaraSchemaEntry(
		'certificates.deletePoNumbers',
	),
	'certificates.downloadImage': avalaraSchemaEntry(
		'certificates.downloadImage',
	),
	'certificates.get': avalaraSchemaEntry('certificates.get'),
	'certificates.getSetup': avalaraSchemaEntry('certificates.getSetup'),
	'certificates.linkAttributes': avalaraSchemaEntry(
		'certificates.linkAttributes',
	),
	'certificates.linkCustomers': avalaraSchemaEntry(
		'certificates.linkCustomers',
	),
	'certificates.list': avalaraSchemaEntry('certificates.list'),
	'certificates.listAttributes': avalaraSchemaEntry(
		'certificates.listAttributes',
	),
	'certificates.listCustomFields': avalaraSchemaEntry(
		'certificates.listCustomFields',
	),
	'certificates.listCustomers': avalaraSchemaEntry(
		'certificates.listCustomers',
	),
	'certificates.listExemptionMatrix': avalaraSchemaEntry(
		'certificates.listExemptionMatrix',
	),
	'certificates.listLocalExemptJurisdictions': avalaraSchemaEntry(
		'certificates.listLocalExemptJurisdictions',
	),
	'certificates.listTaxTypes': avalaraSchemaEntry('certificates.listTaxTypes'),
	'certificates.requestSetup': avalaraSchemaEntry('certificates.requestSetup'),
	'certificates.unlinkAttributes': avalaraSchemaEntry(
		'certificates.unlinkAttributes',
	),
	'certificates.unlinkCustomers': avalaraSchemaEntry(
		'certificates.unlinkCustomers',
	),
	'certificates.update': avalaraSchemaEntry('certificates.update'),
	'certificates.updateCustomFields': avalaraSchemaEntry(
		'certificates.updateCustomFields',
	),
	'certificates.uploadImage': avalaraSchemaEntry('certificates.uploadImage'),
	'clerk.listLocations': avalaraSchemaEntry('clerk.listLocations'),
	'communicationCertificates.get': avalaraSchemaEntry(
		'communicationCertificates.get',
	),
	'communicationCertificates.list': avalaraSchemaEntry(
		'communicationCertificates.list',
	),
	'companies.certifyIntegration': avalaraSchemaEntry(
		'companies.certifyIntegration',
	),
	'companies.changeFilingStatus': avalaraSchemaEntry(
		'companies.changeFilingStatus',
	),
	'companies.create': avalaraSchemaEntry('companies.create'),
	'companies.createFundingRequest': avalaraSchemaEntry(
		'companies.createFundingRequest',
	),
	'companies.createParameters': avalaraSchemaEntry(
		'companies.createParameters',
	),
	'companies.createVatNumbers': avalaraSchemaEntry(
		'companies.createVatNumbers',
	),
	'companies.delete': avalaraSchemaEntry('companies.delete'),
	'companies.deleteParameter': avalaraSchemaEntry('companies.deleteParameter'),
	'companies.deleteVatNumber': avalaraSchemaEntry('companies.deleteVatNumber'),
	'companies.get': avalaraSchemaEntry('companies.get'),
	'companies.getConfiguration': avalaraSchemaEntry(
		'companies.getConfiguration',
	),
	'companies.getFilingStatus': avalaraSchemaEntry('companies.getFilingStatus'),
	'companies.getFundingConfiguration': avalaraSchemaEntry(
		'companies.getFundingConfiguration',
	),
	'companies.getParameterDetail': avalaraSchemaEntry(
		'companies.getParameterDetail',
	),
	'companies.getVatNumber': avalaraSchemaEntry('companies.getVatNumber'),
	'companies.initialize': avalaraSchemaEntry('companies.initialize'),
	'companies.list': avalaraSchemaEntry('companies.list'),
	'companies.listAchEntryDetails': avalaraSchemaEntry(
		'companies.listAchEntryDetails',
	),
	'companies.listCustomersAndSuppliers': avalaraSchemaEntry(
		'companies.listCustomersAndSuppliers',
	),
	'companies.listFundingConfigurations': avalaraSchemaEntry(
		'companies.listFundingConfigurations',
	),
	'companies.listFundingRequests': avalaraSchemaEntry(
		'companies.listFundingRequests',
	),
	'companies.listManagedReturnsCompanies': avalaraSchemaEntry(
		'companies.listManagedReturnsCompanies',
	),
	'companies.listParameterDetails': avalaraSchemaEntry(
		'companies.listParameterDetails',
	),
	'companies.listVatNumbers': avalaraSchemaEntry('companies.listVatNumbers'),
	'companies.setConfiguration': avalaraSchemaEntry(
		'companies.setConfiguration',
	),
	'companies.update': avalaraSchemaEntry('companies.update'),
	'companies.updateParameterDetail': avalaraSchemaEntry(
		'companies.updateParameterDetail',
	),
	'companies.updateVatNumber': avalaraSchemaEntry('companies.updateVatNumber'),
	'companies.validateVatNumber': avalaraSchemaEntry(
		'companies.validateVatNumber',
	),
	'compliance.listJurisdictionNames': avalaraSchemaEntry(
		'compliance.listJurisdictionNames',
	),
	'compliance.listRateOptions': avalaraSchemaEntry(
		'compliance.listRateOptions',
	),
	'compliance.listStateConfigs': avalaraSchemaEntry(
		'compliance.listStateConfigs',
	),
	'compliance.listStateReportingCodes': avalaraSchemaEntry(
		'compliance.listStateReportingCodes',
	),
	'compliance.listTaxTypeMappings': avalaraSchemaEntry(
		'compliance.listTaxTypeMappings',
	),
	'contacts.create': avalaraSchemaEntry('contacts.create'),
	'contacts.delete': avalaraSchemaEntry('contacts.delete'),
	'contacts.get': avalaraSchemaEntry('contacts.get'),
	'contacts.list': avalaraSchemaEntry('contacts.list'),
	'contacts.listAll': avalaraSchemaEntry('contacts.listAll'),
	'contacts.update': avalaraSchemaEntry('contacts.update'),
	'costCenters.bulkUpload': avalaraSchemaEntry('costCenters.bulkUpload'),
	'costCenters.create': avalaraSchemaEntry('costCenters.create'),
	'costCenters.delete': avalaraSchemaEntry('costCenters.delete'),
	'costCenters.get': avalaraSchemaEntry('costCenters.get'),
	'costCenters.list': avalaraSchemaEntry('costCenters.list'),
	'costCenters.listAll': avalaraSchemaEntry('costCenters.listAll'),
	'costCenters.update': avalaraSchemaEntry('costCenters.update'),
	'currencyRoundingRules.create': avalaraSchemaEntry(
		'currencyRoundingRules.create',
	),
	'currencyRoundingRules.delete': avalaraSchemaEntry(
		'currencyRoundingRules.delete',
	),
	'currencyRoundingRules.get': avalaraSchemaEntry('currencyRoundingRules.get'),
	'currencyRoundingRules.list': avalaraSchemaEntry(
		'currencyRoundingRules.list',
	),
	'currencyRoundingRules.update': avalaraSchemaEntry(
		'currencyRoundingRules.update',
	),
	'customRules.create': avalaraSchemaEntry('customRules.create'),
	'customRules.delete': avalaraSchemaEntry('customRules.delete'),
	'customRules.export': avalaraSchemaEntry('customRules.export'),
	'customRules.get': avalaraSchemaEntry('customRules.get'),
	'customRules.getComponents': avalaraSchemaEntry('customRules.getComponents'),
	'customRules.getFields': avalaraSchemaEntry('customRules.getFields'),
	'customRules.getTemplate': avalaraSchemaEntry('customRules.getTemplate'),
	'customRules.getTokens': avalaraSchemaEntry('customRules.getTokens'),
	'customRules.list': avalaraSchemaEntry('customRules.list'),
	'customRules.update': avalaraSchemaEntry('customRules.update'),
	'customRules.validate': avalaraSchemaEntry('customRules.validate'),
	'customers.addShipToStates': avalaraSchemaEntry('customers.addShipToStates'),
	'customers.create': avalaraSchemaEntry('customers.create'),
	'customers.delete': avalaraSchemaEntry('customers.delete'),
	'customers.deleteCustomFields': avalaraSchemaEntry(
		'customers.deleteCustomFields',
	),
	'customers.get': avalaraSchemaEntry('customers.get'),
	'customers.linkAttributes': avalaraSchemaEntry('customers.linkAttributes'),
	'customers.linkCertificates': avalaraSchemaEntry(
		'customers.linkCertificates',
	),
	'customers.linkShipToCustomers': avalaraSchemaEntry(
		'customers.linkShipToCustomers',
	),
	'customers.list': avalaraSchemaEntry('customers.list'),
	'customers.listActiveCertificates': avalaraSchemaEntry(
		'customers.listActiveCertificates',
	),
	'customers.listAttributes': avalaraSchemaEntry('customers.listAttributes'),
	'customers.listCertificates': avalaraSchemaEntry(
		'customers.listCertificates',
	),
	'customers.listCustomFields': avalaraSchemaEntry(
		'customers.listCustomFields',
	),
	'customers.listInactiveCertificates': avalaraSchemaEntry(
		'customers.listInactiveCertificates',
	),
	'customers.listShipToStates': avalaraSchemaEntry(
		'customers.listShipToStates',
	),
	'customers.listValidCertificates': avalaraSchemaEntry(
		'customers.listValidCertificates',
	),
	'customers.removeShipToStates': avalaraSchemaEntry(
		'customers.removeShipToStates',
	),
	'customers.unlinkAttributes': avalaraSchemaEntry(
		'customers.unlinkAttributes',
	),
	'customers.unlinkCertificates': avalaraSchemaEntry(
		'customers.unlinkCertificates',
	),
	'customers.update': avalaraSchemaEntry('customers.update'),
	'customers.updateCustomFields': avalaraSchemaEntry(
		'customers.updateCustomFields',
	),
	'dataSources.create': avalaraSchemaEntry('dataSources.create'),
	'dataSources.delete': avalaraSchemaEntry('dataSources.delete'),
	'dataSources.get': avalaraSchemaEntry('dataSources.get'),
	'dataSources.list': avalaraSchemaEntry('dataSources.list'),
	'dataSources.listAll': avalaraSchemaEntry('dataSources.listAll'),
	'dataSources.update': avalaraSchemaEntry('dataSources.update'),
	'definitions.getCrossBorderCode': avalaraSchemaEntry(
		'definitions.getCrossBorderCode',
	),
	'definitions.listAllMarketplaceLocations': avalaraSchemaEntry(
		'definitions.listAllMarketplaceLocations',
	),
	'definitions.listAllUnitOfBasis': avalaraSchemaEntry(
		'definitions.listAllUnitOfBasis',
	),
	'definitions.listAvaFileForms': avalaraSchemaEntry(
		'definitions.listAvaFileForms',
	),
	'definitions.listCertificateAttributes': avalaraSchemaEntry(
		'definitions.listCertificateAttributes',
	),
	'definitions.listCertificateExemptReasons': avalaraSchemaEntry(
		'definitions.listCertificateExemptReasons',
	),
	'definitions.listCertificateExposureZones': avalaraSchemaEntry(
		'definitions.listCertificateExposureZones',
	),
	'definitions.listCertificateProductExemptionCategories': avalaraSchemaEntry(
		'definitions.listCertificateProductExemptionCategories',
	),
	'definitions.listClassificationParametersUsage': avalaraSchemaEntry(
		'definitions.listClassificationParametersUsage',
	),
	'definitions.listCommunicationsServiceTypes': avalaraSchemaEntry(
		'definitions.listCommunicationsServiceTypes',
	),
	'definitions.listCommunicationsTransactionTypes': avalaraSchemaEntry(
		'definitions.listCommunicationsTransactionTypes',
	),
	'definitions.listCommunicationsTsPairs': avalaraSchemaEntry(
		'definitions.listCommunicationsTsPairs',
	),
	'definitions.listCountries': avalaraSchemaEntry('definitions.listCountries'),
	'definitions.listCoverLetters': avalaraSchemaEntry(
		'definitions.listCoverLetters',
	),
	'definitions.listCrossBorderCodes': avalaraSchemaEntry(
		'definitions.listCrossBorderCodes',
	),
	'definitions.listCrossBorderSections': avalaraSchemaEntry(
		'definitions.listCrossBorderSections',
	),
	'definitions.listCurrencies': avalaraSchemaEntry(
		'definitions.listCurrencies',
	),
	'definitions.listCurrencyRoundingRuleDefaults': avalaraSchemaEntry(
		'definitions.listCurrencyRoundingRuleDefaults',
	),
	'definitions.listEntityUseCodes': avalaraSchemaEntry(
		'definitions.listEntityUseCodes',
	),
	'definitions.listExchangeRateProviderDefinitions': avalaraSchemaEntry(
		'definitions.listExchangeRateProviderDefinitions',
	),
	'definitions.listFilingFrequencies': avalaraSchemaEntry(
		'definitions.listFilingFrequencies',
	),
	'definitions.listItemHsCodeClassificationStatus': avalaraSchemaEntry(
		'definitions.listItemHsCodeClassificationStatus',
	),
	'definitions.listItemReverseSyncEvents': avalaraSchemaEntry(
		'definitions.listItemReverseSyncEvents',
	),
	'definitions.listItemsRecommendationsStatus': avalaraSchemaEntry(
		'definitions.listItemsRecommendationsStatus',
	),
	'definitions.listItemsStatus': avalaraSchemaEntry(
		'definitions.listItemsStatus',
	),
	'definitions.listJurisdictionTaxTypesAndSubTypes': avalaraSchemaEntry(
		'definitions.listJurisdictionTaxTypesAndSubTypes',
	),
	'definitions.listJurisdictionTypesByRateTypeTaxTypeMapping':
		avalaraSchemaEntry(
			'definitions.listJurisdictionTypesByRateTypeTaxTypeMapping',
		),
	'definitions.listJurisdictions': avalaraSchemaEntry(
		'definitions.listJurisdictions',
	),
	'definitions.listJurisdictionsByAddress': avalaraSchemaEntry(
		'definitions.listJurisdictionsByAddress',
	),
	'definitions.listJurisdictionsByRateTypeTaxTypeMapping': avalaraSchemaEntry(
		'definitions.listJurisdictionsByRateTypeTaxTypeMapping',
	),
	'definitions.listJurisdictionsHierarchy': avalaraSchemaEntry(
		'definitions.listJurisdictionsHierarchy',
	),
	'definitions.listLocationQuestionsByAddress': avalaraSchemaEntry(
		'definitions.listLocationQuestionsByAddress',
	),
	'definitions.listMarketplaceLocations': avalaraSchemaEntry(
		'definitions.listMarketplaceLocations',
	),
	'definitions.listNexus': avalaraSchemaEntry('definitions.listNexus'),
	'definitions.listNexusByAddress': avalaraSchemaEntry(
		'definitions.listNexusByAddress',
	),
	'definitions.listNexusByCountry': avalaraSchemaEntry(
		'definitions.listNexusByCountry',
	),
	'definitions.listNexusByCountryAndRegion': avalaraSchemaEntry(
		'definitions.listNexusByCountryAndRegion',
	),
	'definitions.listNexusByFormCode': avalaraSchemaEntry(
		'definitions.listNexusByFormCode',
	),
	'definitions.listNexusByTaxTypeGroup': avalaraSchemaEntry(
		'definitions.listNexusByTaxTypeGroup',
	),
	'definitions.listNexusTaxTypeGroups': avalaraSchemaEntry(
		'definitions.listNexusTaxTypeGroups',
	),
	'definitions.listNoticeCustomerFundingOptions': avalaraSchemaEntry(
		'definitions.listNoticeCustomerFundingOptions',
	),
	'definitions.listNoticeCustomerTypes': avalaraSchemaEntry(
		'definitions.listNoticeCustomerTypes',
	),
	'definitions.listNoticeFilingtypes': avalaraSchemaEntry(
		'definitions.listNoticeFilingtypes',
	),
	'definitions.listNoticePriorities': avalaraSchemaEntry(
		'definitions.listNoticePriorities',
	),
	'definitions.listNoticeReasons': avalaraSchemaEntry(
		'definitions.listNoticeReasons',
	),
	'definitions.listNoticeResponsibilities': avalaraSchemaEntry(
		'definitions.listNoticeResponsibilities',
	),
	'definitions.listNoticeRootCauses': avalaraSchemaEntry(
		'definitions.listNoticeRootCauses',
	),
	'definitions.listNoticeStatuses': avalaraSchemaEntry(
		'definitions.listNoticeStatuses',
	),
	'definitions.listNoticeTypes': avalaraSchemaEntry(
		'definitions.listNoticeTypes',
	),
	'definitions.listParameters': avalaraSchemaEntry(
		'definitions.listParameters',
	),
	'definitions.listParametersByAccount': avalaraSchemaEntry(
		'definitions.listParametersByAccount',
	),
	'definitions.listParametersByItem': avalaraSchemaEntry(
		'definitions.listParametersByItem',
	),
	'definitions.listParametersUsage': avalaraSchemaEntry(
		'definitions.listParametersUsage',
	),
	'definitions.listPermissions': avalaraSchemaEntry(
		'definitions.listPermissions',
	),
	'definitions.listPostalCodes': avalaraSchemaEntry(
		'definitions.listPostalCodes',
	),
	'definitions.listPreferredPrograms': avalaraSchemaEntry(
		'definitions.listPreferredPrograms',
	),
	'definitions.listProductClassificationSystems': avalaraSchemaEntry(
		'definitions.listProductClassificationSystems',
	),
	'definitions.listProductClassificationSystemsByCompany': avalaraSchemaEntry(
		'definitions.listProductClassificationSystemsByCompany',
	),
	'definitions.listRateTypesByCountry': avalaraSchemaEntry(
		'definitions.listRateTypesByCountry',
	),
	'definitions.listRateTypesByCountryTaxTypeTaxSubType': avalaraSchemaEntry(
		'definitions.listRateTypesByCountryTaxTypeTaxSubType',
	),
	'definitions.listRegions': avalaraSchemaEntry('definitions.listRegions'),
	'definitions.listRegionsByCountry': avalaraSchemaEntry(
		'definitions.listRegionsByCountry',
	),
	'definitions.listRegionsByCountryAndTaxTypeAndTaxSubTypeAndRateType':
		avalaraSchemaEntry(
			'definitions.listRegionsByCountryAndTaxTypeAndTaxSubTypeAndRateType',
		),
	'definitions.listReturnsParametersUsage': avalaraSchemaEntry(
		'definitions.listReturnsParametersUsage',
	),
	'definitions.listSecurityRoles': avalaraSchemaEntry(
		'definitions.listSecurityRoles',
	),
	'definitions.listSubscriptionTypes': avalaraSchemaEntry(
		'definitions.listSubscriptionTypes',
	),
	'definitions.listTags': avalaraSchemaEntry('definitions.listTags'),
	'definitions.listTaxAuthorities': avalaraSchemaEntry(
		'definitions.listTaxAuthorities',
	),
	'definitions.listTaxAuthorityForms': avalaraSchemaEntry(
		'definitions.listTaxAuthorityForms',
	),
	'definitions.listTaxAuthorityTypes': avalaraSchemaEntry(
		'definitions.listTaxAuthorityTypes',
	),
	'definitions.listTaxCodeTypes': avalaraSchemaEntry(
		'definitions.listTaxCodeTypes',
	),
	'definitions.listTaxCodes': avalaraSchemaEntry('definitions.listTaxCodes'),
	'definitions.listTaxForms': avalaraSchemaEntry('definitions.listTaxForms'),
	'definitions.listTaxSubTypes': avalaraSchemaEntry(
		'definitions.listTaxSubTypes',
	),
	'definitions.listTaxSubTypesByCountryAndTaxType': avalaraSchemaEntry(
		'definitions.listTaxSubTypesByCountryAndTaxType',
	),
	'definitions.listTaxSubTypesByJurisdictionAndRegion': avalaraSchemaEntry(
		'definitions.listTaxSubTypesByJurisdictionAndRegion',
	),
	'definitions.listTaxTypeGroups': avalaraSchemaEntry(
		'definitions.listTaxTypeGroups',
	),
	'definitions.listTaxTypesByNexusAndCountry': avalaraSchemaEntry(
		'definitions.listTaxTypesByNexusAndCountry',
	),
	'definitions.listUnitOfBasisByCountryAndTaxTypeAndTaxSubTypeAndRateType':
		avalaraSchemaEntry(
			'definitions.listUnitOfBasisByCountryAndTaxTypeAndTaxSubTypeAndRateType',
		),
	'definitions.listUnitOfMeasurement': avalaraSchemaEntry(
		'definitions.listUnitOfMeasurement',
	),
	'distanceThresholds.create': avalaraSchemaEntry('distanceThresholds.create'),
	'distanceThresholds.delete': avalaraSchemaEntry('distanceThresholds.delete'),
	'distanceThresholds.get': avalaraSchemaEntry('distanceThresholds.get'),
	'distanceThresholds.list': avalaraSchemaEntry('distanceThresholds.list'),
	'distanceThresholds.listAll': avalaraSchemaEntry(
		'distanceThresholds.listAll',
	),
	'distanceThresholds.update': avalaraSchemaEntry('distanceThresholds.update'),
	'domainVerifications.create': avalaraSchemaEntry(
		'domainVerifications.create',
	),
	'domainVerifications.get': avalaraSchemaEntry('domainVerifications.get'),
	'domainVerifications.list': avalaraSchemaEntry('domainVerifications.list'),
	'ecoNexusThresholds.list': avalaraSchemaEntry('ecoNexusThresholds.list'),
	'eventNotifications.delete': avalaraSchemaEntry('eventNotifications.delete'),
	'eventNotifications.deleteCommunications': avalaraSchemaEntry(
		'eventNotifications.deleteCommunications',
	),
	'eventNotifications.list': avalaraSchemaEntry('eventNotifications.list'),
	'eventNotifications.listCommunications': avalaraSchemaEntry(
		'eventNotifications.listCommunications',
	),
	'exchangeRateProviderConfigs.create': avalaraSchemaEntry(
		'exchangeRateProviderConfigs.create',
	),
	'exchangeRateProviderConfigs.delete': avalaraSchemaEntry(
		'exchangeRateProviderConfigs.delete',
	),
	'exchangeRateProviderConfigs.get': avalaraSchemaEntry(
		'exchangeRateProviderConfigs.get',
	),
	'exchangeRateProviderConfigs.list': avalaraSchemaEntry(
		'exchangeRateProviderConfigs.list',
	),
	'exchangeRateProviderConfigs.update': avalaraSchemaEntry(
		'exchangeRateProviderConfigs.update',
	),
	'firmClientLinkages.approve': avalaraSchemaEntry(
		'firmClientLinkages.approve',
	),
	'firmClientLinkages.get': avalaraSchemaEntry('firmClientLinkages.get'),
	'firmClientLinkages.list': avalaraSchemaEntry('firmClientLinkages.list'),
	'firmClientLinkages.reject': avalaraSchemaEntry('firmClientLinkages.reject'),
	'firmClientLinkages.revoke': avalaraSchemaEntry('firmClientLinkages.revoke'),
	'formTypeMappings.resolveTask': avalaraSchemaEntry(
		'formTypeMappings.resolveTask',
	),
	'fundingRequests.get': avalaraSchemaEntry('fundingRequests.get'),
	'fundingRequests.getWidget': avalaraSchemaEntry('fundingRequests.getWidget'),
	'glAccounts.bulkUpload': avalaraSchemaEntry('glAccounts.bulkUpload'),
	'glAccounts.create': avalaraSchemaEntry('glAccounts.create'),
	'glAccounts.delete': avalaraSchemaEntry('glAccounts.delete'),
	'glAccounts.get': avalaraSchemaEntry('glAccounts.get'),
	'glAccounts.list': avalaraSchemaEntry('glAccounts.list'),
	'glAccounts.update': avalaraSchemaEntry('glAccounts.update'),
	'globalCompliance.getTaxRegion': avalaraSchemaEntry(
		'globalCompliance.getTaxRegion',
	),
	'globalCompliance.listStateConfigs': avalaraSchemaEntry(
		'globalCompliance.listStateConfigs',
	),
	'globalCompliance.listTaxRates': avalaraSchemaEntry(
		'globalCompliance.listTaxRates',
	),
	'globalCompliance.listTaxRegionJurisdictions': avalaraSchemaEntry(
		'globalCompliance.listTaxRegionJurisdictions',
	),
	'globalCompliance.listTaxRegions': avalaraSchemaEntry(
		'globalCompliance.listTaxRegions',
	),
	'itemSyncRegistrations.create': avalaraSchemaEntry(
		'itemSyncRegistrations.create',
	),
	'itemSyncRegistrations.delete': avalaraSchemaEntry(
		'itemSyncRegistrations.delete',
	),
	'itemSyncRegistrations.get': avalaraSchemaEntry('itemSyncRegistrations.get'),
	'itemSyncRegistrations.list': avalaraSchemaEntry(
		'itemSyncRegistrations.list',
	),
	'itemSyncRegistrations.update': avalaraSchemaEntry(
		'itemSyncRegistrations.update',
	),
	'items.aiSearch': avalaraSchemaEntry('items.aiSearch'),
	'items.batchDeleteClassifications': avalaraSchemaEntry(
		'items.batchDeleteClassifications',
	),
	'items.batchDeleteCustomParameters': avalaraSchemaEntry(
		'items.batchDeleteCustomParameters',
	),
	'items.batchDeleteParameters': avalaraSchemaEntry(
		'items.batchDeleteParameters',
	),
	'items.bulkUpload': avalaraSchemaEntry('items.bulkUpload'),
	'items.create': avalaraSchemaEntry('items.create'),
	'items.createClassifications': avalaraSchemaEntry(
		'items.createClassifications',
	),
	'items.createCustomParameters': avalaraSchemaEntry(
		'items.createCustomParameters',
	),
	'items.createHsDutyDetail': avalaraSchemaEntry('items.createHsDutyDetail'),
	'items.createParameters': avalaraSchemaEntry('items.createParameters'),
	'items.createTags': avalaraSchemaEntry('items.createTags'),
	'items.createTaxCodeBatch': avalaraSchemaEntry('items.createTaxCodeBatch'),
	'items.createTaxCodeClassificationRequest': avalaraSchemaEntry(
		'items.createTaxCodeClassificationRequest',
	),
	'items.delete': avalaraSchemaEntry('items.delete'),
	'items.deleteBatchTaxCodeRecommendations': avalaraSchemaEntry(
		'items.deleteBatchTaxCodeRecommendations',
	),
	'items.deleteCatalogue': avalaraSchemaEntry('items.deleteCatalogue'),
	'items.deleteClassification': avalaraSchemaEntry(
		'items.deleteClassification',
	),
	'items.deleteCustomParameter': avalaraSchemaEntry(
		'items.deleteCustomParameter',
	),
	'items.deleteHsCodeClassificationStatus': avalaraSchemaEntry(
		'items.deleteHsCodeClassificationStatus',
	),
	'items.deleteHsDutyDetail': avalaraSchemaEntry('items.deleteHsDutyDetail'),
	'items.deleteImage': avalaraSchemaEntry('items.deleteImage'),
	'items.deleteParameter': avalaraSchemaEntry('items.deleteParameter'),
	'items.deleteTag': avalaraSchemaEntry('items.deleteTag'),
	'items.deleteTags': avalaraSchemaEntry('items.deleteTags'),
	'items.dismissHsCodeClassificationStatus': avalaraSchemaEntry(
		'items.dismissHsCodeClassificationStatus',
	),
	'items.fetchHsDutyDetail': avalaraSchemaEntry('items.fetchHsDutyDetail'),
	'items.get': avalaraSchemaEntry('items.get'),
	'items.getBatchTaxCodeRecommendations': avalaraSchemaEntry(
		'items.getBatchTaxCodeRecommendations',
	),
	'items.getClassification': avalaraSchemaEntry('items.getClassification'),
	'items.getCustomParameter': avalaraSchemaEntry('items.getCustomParameter'),
	'items.getHsCodeClassificationSla': avalaraSchemaEntry(
		'items.getHsCodeClassificationSla',
	),
	'items.getHsDutyDetail': avalaraSchemaEntry('items.getHsDutyDetail'),
	'items.getParameter': avalaraSchemaEntry('items.getParameter'),
	'items.getPremiumClassification': avalaraSchemaEntry(
		'items.getPremiumClassification',
	),
	'items.getProductImage': avalaraSchemaEntry('items.getProductImage'),
	'items.getSyncTaxCodeRecommendations': avalaraSchemaEntry(
		'items.getSyncTaxCodeRecommendations',
	),
	'items.getTags': avalaraSchemaEntry('items.getTags'),
	'items.getTaxCodeRecommendations': avalaraSchemaEntry(
		'items.getTaxCodeRecommendations',
	),
	'items.initiateHsCodeClassification': avalaraSchemaEntry(
		'items.initiateHsCodeClassification',
	),
	'items.list': avalaraSchemaEntry('items.list'),
	'items.listAll': avalaraSchemaEntry('items.listAll'),
	'items.listBySystemCode': avalaraSchemaEntry('items.listBySystemCode'),
	'items.listByTag': avalaraSchemaEntry('items.listByTag'),
	'items.listClassifications': avalaraSchemaEntry('items.listClassifications'),
	'items.listCustomParameters': avalaraSchemaEntry(
		'items.listCustomParameters',
	),
	'items.listImportRestrictions': avalaraSchemaEntry(
		'items.listImportRestrictions',
	),
	'items.listParameters': avalaraSchemaEntry('items.listParameters'),
	'items.listPremiumClassifications': avalaraSchemaEntry(
		'items.listPremiumClassifications',
	),
	'items.listRecommendedParameters': avalaraSchemaEntry(
		'items.listRecommendedParameters',
	),
	'items.patch': avalaraSchemaEntry('items.patch'),
	'items.syncCatalogue': avalaraSchemaEntry('items.syncCatalogue'),
	'items.update': avalaraSchemaEntry('items.update'),
	'items.updateClassification': avalaraSchemaEntry(
		'items.updateClassification',
	),
	'items.updateCustomParameter': avalaraSchemaEntry(
		'items.updateCustomParameter',
	),
	'items.updateHsDutyDetail': avalaraSchemaEntry('items.updateHsDutyDetail'),
	'items.updateImage': avalaraSchemaEntry('items.updateImage'),
	'items.updateParameter': avalaraSchemaEntry('items.updateParameter'),
	'items.uploadImage': avalaraSchemaEntry('items.uploadImage'),
	'items.upsertClassifications': avalaraSchemaEntry(
		'items.upsertClassifications',
	),
	'items.upsertCustomParameter': avalaraSchemaEntry(
		'items.upsertCustomParameter',
	),
	'items.upsertParameter': avalaraSchemaEntry('items.upsertParameter'),
	'items.verifyHsCode': avalaraSchemaEntry('items.verifyHsCode'),
	'jobs.create': avalaraSchemaEntry('jobs.create'),
	'jobs.createPhase': avalaraSchemaEntry('jobs.createPhase'),
	'jobs.createTask': avalaraSchemaEntry('jobs.createTask'),
	'jobs.delete': avalaraSchemaEntry('jobs.delete'),
	'jobs.deletePhase': avalaraSchemaEntry('jobs.deletePhase'),
	'jobs.deleteTask': avalaraSchemaEntry('jobs.deleteTask'),
	'jobs.get': avalaraSchemaEntry('jobs.get'),
	'jobs.list': avalaraSchemaEntry('jobs.list'),
	'jobs.update': avalaraSchemaEntry('jobs.update'),
	'jobs.updatePhase': avalaraSchemaEntry('jobs.updatePhase'),
	'jobs.updateTask': avalaraSchemaEntry('jobs.updateTask'),
	'jurisdictionOverrides.create': avalaraSchemaEntry(
		'jurisdictionOverrides.create',
	),
	'jurisdictionOverrides.delete': avalaraSchemaEntry(
		'jurisdictionOverrides.delete',
	),
	'jurisdictionOverrides.get': avalaraSchemaEntry('jurisdictionOverrides.get'),
	'jurisdictionOverrides.list': avalaraSchemaEntry(
		'jurisdictionOverrides.list',
	),
	'jurisdictionOverrides.listByAccount': avalaraSchemaEntry(
		'jurisdictionOverrides.listByAccount',
	),
	'jurisdictionOverrides.update': avalaraSchemaEntry(
		'jurisdictionOverrides.update',
	),
	'locations.create': avalaraSchemaEntry('locations.create'),
	'locations.createParameters': avalaraSchemaEntry(
		'locations.createParameters',
	),
	'locations.delete': avalaraSchemaEntry('locations.delete'),
	'locations.deleteParameter': avalaraSchemaEntry('locations.deleteParameter'),
	'locations.get': avalaraSchemaEntry('locations.get'),
	'locations.getParameter': avalaraSchemaEntry('locations.getParameter'),
	'locations.list': avalaraSchemaEntry('locations.list'),
	'locations.listAll': avalaraSchemaEntry('locations.listAll'),
	'locations.listParameters': avalaraSchemaEntry('locations.listParameters'),
	'locations.update': avalaraSchemaEntry('locations.update'),
	'locations.updateParameter': avalaraSchemaEntry('locations.updateParameter'),
	'locations.validate': avalaraSchemaEntry('locations.validate'),
	'multiDocument.adjust': avalaraSchemaEntry('multiDocument.adjust'),
	'multiDocument.audit': avalaraSchemaEntry('multiDocument.audit'),
	'multiDocument.commit': avalaraSchemaEntry('multiDocument.commit'),
	'multiDocument.create': avalaraSchemaEntry('multiDocument.create'),
	'multiDocument.get': avalaraSchemaEntry('multiDocument.get'),
	'multiDocument.getByCode': avalaraSchemaEntry('multiDocument.getByCode'),
	'multiDocument.list': avalaraSchemaEntry('multiDocument.list'),
	'multiDocument.refund': avalaraSchemaEntry('multiDocument.refund'),
	'multiDocument.verify': avalaraSchemaEntry('multiDocument.verify'),
	'multiDocument.void': avalaraSchemaEntry('multiDocument.void'),
	'nexus.create': avalaraSchemaEntry('nexus.create'),
	'nexus.createParameters': avalaraSchemaEntry('nexus.createParameters'),
	'nexus.declareByAddress': avalaraSchemaEntry('nexus.declareByAddress'),
	'nexus.delete': avalaraSchemaEntry('nexus.delete'),
	'nexus.deleteParameter': avalaraSchemaEntry('nexus.deleteParameter'),
	'nexus.deleteParameters': avalaraSchemaEntry('nexus.deleteParameters'),
	'nexus.get': avalaraSchemaEntry('nexus.get'),
	'nexus.getByFormCode': avalaraSchemaEntry('nexus.getByFormCode'),
	'nexus.getParameter': avalaraSchemaEntry('nexus.getParameter'),
	'nexus.list': avalaraSchemaEntry('nexus.list'),
	'nexus.listAll': avalaraSchemaEntry('nexus.listAll'),
	'nexus.listByTaxTypeGroup': avalaraSchemaEntry('nexus.listByTaxTypeGroup'),
	'nexus.listParameters': avalaraSchemaEntry('nexus.listParameters'),
	'nexus.update': avalaraSchemaEntry('nexus.update'),
	'nexus.updateParameter': avalaraSchemaEntry('nexus.updateParameter'),
	'notices.createResponsibilityType': avalaraSchemaEntry(
		'notices.createResponsibilityType',
	),
	'notices.createRootCauseType': avalaraSchemaEntry(
		'notices.createRootCauseType',
	),
	'notices.deleteResponsibilityType': avalaraSchemaEntry(
		'notices.deleteResponsibilityType',
	),
	'notices.deleteRootCauseType': avalaraSchemaEntry(
		'notices.deleteRootCauseType',
	),
	'notifications.dismiss': avalaraSchemaEntry('notifications.dismiss'),
	'notifications.get': avalaraSchemaEntry('notifications.get'),
	'notifications.list': avalaraSchemaEntry('notifications.list'),
	'registrar.listServiceTypes': avalaraSchemaEntry(
		'registrar.listServiceTypes',
	),
	'reports.download': avalaraSchemaEntry('reports.download'),
	'reports.downloadAuditLog': avalaraSchemaEntry('reports.downloadAuditLog'),
	'reports.exportAuditLogs': avalaraSchemaEntry('reports.exportAuditLogs'),
	'reports.exportDocumentLines': avalaraSchemaEntry(
		'reports.exportDocumentLines',
	),
	'reports.get': avalaraSchemaEntry('reports.get'),
	'reports.getAuditLog': avalaraSchemaEntry('reports.getAuditLog'),
	'reports.list': avalaraSchemaEntry('reports.list'),
	'settings.create': avalaraSchemaEntry('settings.create'),
	'settings.delete': avalaraSchemaEntry('settings.delete'),
	'settings.get': avalaraSchemaEntry('settings.get'),
	'settings.list': avalaraSchemaEntry('settings.list'),
	'settings.listAll': avalaraSchemaEntry('settings.listAll'),
	'settings.update': avalaraSchemaEntry('settings.update'),
	'subscriptions.get': avalaraSchemaEntry('subscriptions.get'),
	'subscriptions.list': avalaraSchemaEntry('subscriptions.list'),
	'subscriptions.listByAccount': avalaraSchemaEntry(
		'subscriptions.listByAccount',
	),
	'taxCodes.create': avalaraSchemaEntry('taxCodes.create'),
	'taxCodes.delete': avalaraSchemaEntry('taxCodes.delete'),
	'taxCodes.get': avalaraSchemaEntry('taxCodes.get'),
	'taxCodes.list': avalaraSchemaEntry('taxCodes.list'),
	'taxCodes.listAll': avalaraSchemaEntry('taxCodes.listAll'),
	'taxCodes.update': avalaraSchemaEntry('taxCodes.update'),
	'taxContent.buildFile': avalaraSchemaEntry('taxContent.buildFile'),
	'taxContent.buildFileForLocation': avalaraSchemaEntry(
		'taxContent.buildFileForLocation',
	),
	'taxContent.downloadRatesByZipCode': avalaraSchemaEntry(
		'taxContent.downloadRatesByZipCode',
	),
	'taxContent.getRatesByAddress': avalaraSchemaEntry(
		'taxContent.getRatesByAddress',
	),
	'taxContent.getRatesByPostalCode': avalaraSchemaEntry(
		'taxContent.getRatesByPostalCode',
	),
	'taxContent.listVatRates': avalaraSchemaEntry('taxContent.listVatRates'),
	'taxRules.create': avalaraSchemaEntry('taxRules.create'),
	'taxRules.createCountryCoefficients': avalaraSchemaEntry(
		'taxRules.createCountryCoefficients',
	),
	'taxRules.delete': avalaraSchemaEntry('taxRules.delete'),
	'taxRules.get': avalaraSchemaEntry('taxRules.get'),
	'taxRules.list': avalaraSchemaEntry('taxRules.list'),
	'taxRules.listAll': avalaraSchemaEntry('taxRules.listAll'),
	'taxRules.listCountryCoefficients': avalaraSchemaEntry(
		'taxRules.listCountryCoefficients',
	),
	'taxRules.update': avalaraSchemaEntry('taxRules.update'),
	'transactions.addLines': avalaraSchemaEntry('transactions.addLines'),
	'transactions.adjust': avalaraSchemaEntry('transactions.adjust'),
	'transactions.audit': avalaraSchemaEntry('transactions.audit'),
	'transactions.auditWithType': avalaraSchemaEntry(
		'transactions.auditWithType',
	),
	'transactions.changeCode': avalaraSchemaEntry('transactions.changeCode'),
	'transactions.commit': avalaraSchemaEntry('transactions.commit'),
	'transactions.create': avalaraSchemaEntry('transactions.create'),
	'transactions.createOrAdjust': avalaraSchemaEntry(
		'transactions.createOrAdjust',
	),
	'transactions.createVarianceReport': avalaraSchemaEntry(
		'transactions.createVarianceReport',
	),
	'transactions.deleteLines': avalaraSchemaEntry('transactions.deleteLines'),
	'transactions.get': avalaraSchemaEntry('transactions.get'),
	'transactions.getByCode': avalaraSchemaEntry('transactions.getByCode'),
	'transactions.getByCodeAndType': avalaraSchemaEntry(
		'transactions.getByCodeAndType',
	),
	'transactions.getVarianceReport': avalaraSchemaEntry(
		'transactions.getVarianceReport',
	),
	'transactions.list': avalaraSchemaEntry('transactions.list'),
	'transactions.listVarianceReports': avalaraSchemaEntry(
		'transactions.listVarianceReports',
	),
	'transactions.refund': avalaraSchemaEntry('transactions.refund'),
	'transactions.settle': avalaraSchemaEntry('transactions.settle'),
	'transactions.uncommit': avalaraSchemaEntry('transactions.uncommit'),
	'transactions.unvoid': avalaraSchemaEntry('transactions.unvoid'),
	'transactions.verify': avalaraSchemaEntry('transactions.verify'),
	'transactions.void': avalaraSchemaEntry('transactions.void'),
	'upcs.create': avalaraSchemaEntry('upcs.create'),
	'upcs.delete': avalaraSchemaEntry('upcs.delete'),
	'upcs.get': avalaraSchemaEntry('upcs.get'),
	'upcs.list': avalaraSchemaEntry('upcs.list'),
	'upcs.listAll': avalaraSchemaEntry('upcs.listAll'),
	'upcs.update': avalaraSchemaEntry('upcs.update'),
	'userDefinedFields.delete': avalaraSchemaEntry('userDefinedFields.delete'),
	'userDefinedFields.list': avalaraSchemaEntry('userDefinedFields.list'),
	'userDefinedFields.update': avalaraSchemaEntry('userDefinedFields.update'),
	'users.create': avalaraSchemaEntry('users.create'),
	'users.delete': avalaraSchemaEntry('users.delete'),
	'users.get': avalaraSchemaEntry('users.get'),
	'users.getEntitlements': avalaraSchemaEntry('users.getEntitlements'),
	'users.list': avalaraSchemaEntry('users.list'),
	'users.listAll': avalaraSchemaEntry('users.listAll'),
	'users.update': avalaraSchemaEntry('users.update'),
	'utilities.getMySubscription': avalaraSchemaEntry(
		'utilities.getMySubscription',
	),
	'utilities.listMySubscriptions': avalaraSchemaEntry(
		'utilities.listMySubscriptions',
	),
	'utilities.ping': avalaraSchemaEntry('utilities.ping'),
	'vendorCertificates.list': avalaraSchemaEntry('vendorCertificates.list'),
	'vendors.create': avalaraSchemaEntry('vendors.create'),
	'vendors.delete': avalaraSchemaEntry('vendors.delete'),
	'vendors.get': avalaraSchemaEntry('vendors.get'),
	'vendors.list': avalaraSchemaEntry('vendors.list'),
	'vendors.listCertificates': avalaraSchemaEntry('vendors.listCertificates'),
	'vendors.update': avalaraSchemaEntry('vendors.update'),
} satisfies RequiredPluginEndpointSchemas<typeof avalaraEndpointsNested>;

export const avalaraEndpointMeta = {
	'accounts.audit': {
		riskLevel: 'read',
		description:
			'Retrieve audit trace history for an account. Your audit trace history contains a record of all API calls made against the AvaTax REST API that returned an error. You can use this API to investigate problems and see exactly what information was sent back and forth between your code and AvaTax. When specifying a start and end datetime, please include a valid timezone indicator, such as the "Z" present in the examples for the start and end query parameters. You can learn more about valid time zone designators at https://en.wikipedia.org/wiki/ISO_8601#Time_zone_designators. This API enforces limits to the amount of data retrieved. These limits are subject to change. Each record leaves out `referenceAuthorization`, and calls to password, license key, e-commerce token, registrar and provisioning routes come back without their request and response bodies.',
	},
	'accounts.deleteLicenseKey': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the license key for this account using license key name. To delete a license key for your account, you must specify the accountID of the account and license key name. This API is only available to account administrators for the account in question.',
	},
	'accounts.get': {
		riskLevel: 'read',
		description:
			"Get the account object identified by this URL. You may use the 'include' parameter to fetch additional nested data: * Subscriptions * Users",
	},
	'accounts.getConfiguration': {
		riskLevel: 'read',
		description:
			'Retrieve a list of all configuration settings tied to this account. Configuration settings provide you with the ability to control features of your account and of your tax software. The category names `TaxServiceConfig` and `AddressServiceConfig` are reserved for Avalara internal software configuration values; to store your own account-level settings, please create a new category name that begins with `X-`, for example, `X-MyCustomCategory`. Account settings are permanent settings that cannot be deleted. You can set the value of an account setting to null if desired.',
	},
	'accounts.getLicenseKey': {
		riskLevel: 'read',
		description: 'Retrieve license key by license key name.',
	},
	'accounts.list': {
		riskLevel: 'read',
		description:
			'List all account objects that can be seen by the current user. This API lists all accounts you are allowed to see. In general, most users will only be able to see their own account. You may specify one or more of the following values in the `include` parameter to fetch additional nested data, using commas to separate multiple values: * Subscriptions * Users For more information about filtering in REST, please see the documentation at http://developer.avalara.com/avatax/filtering-in-rest/ .',
	},
	'accounts.listLicenseKeys': {
		riskLevel: 'read',
		description: 'Gets list of all the license keys used by the account.',
	},
	'accounts.listManagedReturnsAccounts': {
		riskLevel: 'read',
		description:
			'Get a list of accounts with an active MRS service. Avalara makes it available by invitation only.',
	},
	'accounts.setConfiguration': {
		riskLevel: 'destructive',
		description:
			'Update configuration settings tied to this account. Configuration settings provide you with the ability to control features of your account and of your tax software. The category names `TaxServiceConfig` and `AddressServiceConfig` are reserved for Avalara internal software configuration values; to store your own account-level settings, please create a new category name that begins with `X-`, for example, `X-MyCustomCategory`. Account settings are permanent settings that cannot be deleted. You can set the value of an account setting to null if desired.',
	},
	'addresses.resolve': {
		riskLevel: 'read',
		description:
			"Resolve a US or Canadian address against Avalara's address validation system. Note that this API is valid for US and Canadian addresses only. If the address can be resolved, this API provides the latitude and longitude of the resolved location. The value `resolutionQuality` can be used to identify how closely this address can be located. If the address cannot be clearly located, use the `messages` structure to learn more about problems with this address. This is the same API as the POST /api/v2/addresses/resolve endpoint. Both verbs are supported to provide for flexible implementation. Needs one of these Avalara subscriptions: AutoAddress.",
	},
	'addresses.resolveMany': {
		riskLevel: 'read',
		description:
			"Resolve a US or Canadian address against Avalara's address validation system. Note that this API is valid for US and Canadian addresses only. If the address can be resolved, this API provides the latitude and longitude of the resolved location. The value `resolutionQuality` can be used to identify how closely this address can be located. If the address cannot be clearly located, use the `messages` structure to learn more about problems with this address. This is the same API as the GET /api/v2/addresses/resolve endpoint. Both verbs are supported to provide for flexible implementation. Needs one of these Avalara subscriptions: AutoAddress.",
	},
	'apConfigSettings.create': {
		riskLevel: 'destructive',
		description:
			"Create a company's accounts payable (AP) tax settings: the amount and variance thresholds that decide when a vendor-charged tax is ignored, accrued or marked for review. Needs approval: these thresholds decide whether a vendor-charged tax is ignored, accrued, short-paid, marked for review or rejected on every future purchase.",
	},
	'apConfigSettings.get': {
		riskLevel: 'read',
		description:
			"Get a company's accounts payable (AP) tax settings: the amount and variance thresholds that decide when a vendor-charged tax is ignored, accrued or marked for review.",
	},
	'apConfigSettings.list': {
		riskLevel: 'read',
		description:
			'List the accounts payable (AP) tax settings of every company in the account: the amount and variance thresholds that decide when a vendor-charged tax is ignored, accrued or marked for review.',
	},
	'apConfigSettings.update': {
		riskLevel: 'destructive',
		description:
			"Update a company's accounts payable (AP) tax settings: the amount and variance thresholds that decide when a vendor-charged tax is ignored, accrued or marked for review. Needs approval: these thresholds decide whether a vendor-charged tax is ignored, accrued, short-paid, marked for review or rejected on every future purchase.",
	},
	'avaFileForms.get': {
		riskLevel: 'read',
		description:
			'Get the AvaFileForm object identified by this URL. Needs one of these Avalara subscriptions: Mrs, MRSComplianceManager, AvaTaxCsp, ARA, ARAManaged.',
	},
	'avaFileForms.list': {
		riskLevel: 'read',
		description:
			'Retrieve all AvaFileForms. Needs one of these Avalara subscriptions: Mrs, MRSComplianceManager, AvaTaxCsp, ARA, ARAManaged.',
	},
	'batches.cancel': {
		riskLevel: 'write',
		description:
			'Marks the in progress batch identified by this URL as cancelled. Only JSON batches can be cancelled. If you attempt to cancel a file batch, you will receive an error message. Only in progress batches can be cancelled. If you attempt to cancel a batch that its status is not Waiting or Processing, you will receive an error message. Cancelling an in progress batch does not delete any transactions that were created before the cancellation. Because the batch system processes with a degree of concurrency, and because of batch sizes in the queue vary, AvaTax API is unable to accurately predict when a batch will complete.',
	},
	'batches.create': {
		riskLevel: 'destructive',
		description:
			'Create one or more new batch objects attached to this company. Each batch object may have one or more file objects (currently only one file is supported). When a batch is created, it is added to the AvaTax Batch Queue and will be processed as quickly as possible in the order it was received. To check the status of a batch, fetch the batch and retrieve the results of the batch operation. Because the batch system processes with a degree of concurrency, and because of batch sizes in the queue vary, AvaTax API is unable to accurately predict when a batch will complete. If high performance processing is required, please use the `transactions.create` API.',
	},
	'batches.createAdvancedRules': {
		riskLevel: 'destructive',
		description:
			'Create a new Advanced Rules batch objects attached to this company. When an Advanced Rules batch is created, it is added to the AvaTax Batch v2 Queue and will be processed as quickly as possible in the order it was received. To check the status of a batch, fetch the batch and retrieve the results of the batch operation. The maximum content length of the request body is limited to 28.6 MB. If this limit is exceeded, a 404 Not Found status will be returned (possibly with a CORS error if the API is called from a browser). In this situation, please split the request into smaller batches. Needs approval: the imported advanced rules change every future tax calculation they match.',
	},
	'batches.createCustomRules': {
		riskLevel: 'destructive',
		description:
			'Create a new custom rules import batch object attached to this company. The batch payload is the Custom Rules export envelope (tax rules, custom rules, and advanced rules). It is stored as JSON and processed downstream by BatchV2. When a custom rules import batch is created, it is added to the AvaTax Batch v2 Queue and will be processed in the order it was received. To check the status of a batch, fetch the batch and retrieve the results of the batch operation. The maximum content length of the request body is limited to 28.6 MB. If this limit exceeds then a 404 Not Found status is returned (possibly with a CORS error if the API is called from a browser). Needs approval: the imported custom rules modify the default AvaTax behavior in every future tax calculation they match (same level as `customRules.create`).',
	},
	'batches.createItemImport': {
		riskLevel: 'write',
		description:
			'Create a new item import batch objects attached to this company. When an item import batch is created, it is added to the AvaTax Batch v2 Queue and will be processed in the order it was received. To check the status of a batch, fetch the batch and retrieve the results of the batch operation. The maximum content length of the request body is limited to 28.6 MB. If this limit exceeds then a 404 Not Found status is returned (possibly with a CORS error if the API is called from a browser). In this situation, please split the request into smaller batches.',
	},
	'batches.createTransaction': {
		riskLevel: 'destructive',
		description:
			"Create a new transaction batch objects attached to this company. When a transaction batch is created, it is added to the AvaTax Batch v2 Queue and will be processed as quickly as possible in the order it was received. To check the status of a batch, fetch the batch and retrieve the results of the batch operation. Because the batch system processes with a degree of concurrency, and because of batch sizes in the queue vary, AvaTax API is unable to accurately predict when a batch will complete. If high performance processing is required, please use the `transactions.create` API. Each call calculates tax, and Avalara counts it against the plan's yearly transaction volume (one call, any number of lines, is one transaction), estimates included.",
	},
	'batches.download': {
		riskLevel: 'read',
		description: 'Download a single batch file identified by this URL.',
	},
	'batches.get': {
		riskLevel: 'read',
		description:
			'Get the batch object identified by this URL. A batch object is a large collection of API calls stored in a compact file. Use this endpoint to retrieve the results or check the status of a batch. When a batch is created, it is added to the AvaTax Batch Queue and will be processed as quickly as possible in the order it was received. To check the status of a batch, fetch the batch and retrieve the results of the batch operation. Because the batch system processes with a degree of concurrency, and because of batch sizes in the queue vary, AvaTax API is unable to accurately predict when a batch will complete. If high performance processing is required, please use the `transactions.create` API.',
	},
	'batches.list': {
		riskLevel: 'read',
		description:
			'List all batch objects attached to the specified company. A batch object is a large collection of API calls stored in a compact file. Paginate results using the `top`, `skip`, and `orderBy` parameters. Use `batches.get` to retrieve the results, or check the status, of an individual batch. When a batch is created, it is added to the AvaTax Batch Queue and will be processed as quickly as possible in the order it was received. To check the status of a batch, fetch the batch and retrieve the results of the batch operation.',
	},
	'batches.listAll': {
		riskLevel: 'read',
		description:
			'Get multiple batch objects across all companies. A batch object is a large collection of API calls stored in a compact file. Paginate results using the `top`, `skip`, and `orderBy` parameters. When a batch is created, it is added to the AvaTax Batch Queue and will be processed as quickly as possible in the order it was received. To check the status of a batch, fetch the batch and retrieve the results of the batch operation. Because the batch system processes with a degree of concurrency, and because of batch sizes in the queue vary, AvaTax API is unable to accurately predict when a batch will complete. If high performance processing is required, please use the `transactions.create` API.',
	},
	'certExpressInvites.create': {
		riskLevel: 'destructive',
		description:
			'Creates an invitation for a customer to self-report certificates using the CertExpress website. This invitation is delivered by your choice of method, or you can present a hyperlink to the user directly in your connector. Your customer will be redirected to https://app.certexpress.com/ where they can follow a step-by-step guide to enter information about their exemption certificates. The certificates entered will be recorded and automatically linked to their customer record. The CertExpress website is available for customers to use at any time. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms. The answer leaves out `requestLink` (whoever opens it can file certificates for the customer); with `deliveryMethod` `Email` AvaTax sends it to the customer.',
	},
	'certExpressInvites.get': {
		riskLevel: 'read',
		description:
			'Retrieve an existing CertExpress invitation sent to a customer. A CertExpression invitation allows a customer to follow a helpful step-by-step guide to provide information about their certificates. This step by step guide allows the customer to complete and upload the full certificate in a convenient, friendly web browser experience. When the customer completes their certificates, they will automatically be recorded to your company and linked to the customer record. The CertExpress website is available for customers to use at any time. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms. The answer leaves out `requestLink`.',
	},
	'certExpressInvites.list': {
		riskLevel: 'read',
		description:
			'Retrieve CertExpress invitations sent by this company. A CertExpression invitation allows a customer to follow a helpful step-by-step guide to provide information about their certificates. This step by step guide allows the customer to complete and upload the full certificate in a convenient, friendly web browser experience. When the customer completes their certificates, they will automatically be recorded to your company and linked to the customer record. The CertExpress website is available for customers to use at any time. Using CertExpress with this API will ensure that your certificates are automatically linked correctly into your company so that they can be used for tax exemptions. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms. The answer leaves out `requestLink`.',
	},
	'certificates.create': {
		riskLevel: 'write',
		description:
			"Record one or more certificates document for this company. A certificate is a document stored in either AvaTax Exemptions or CertCapture. The certificate document can contain information about a customer's eligibility for exemption from sales or use taxes based on criteria you specify when you store the certificate. To view or manage your certificates directly, please log onto the administrative website for the product you purchased. When you create a certificate, it will be processed by Avalara and will become available for use in calculating tax exemptions when processing is complete. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.",
	},
	'certificates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Revoke the certificate identified by this URL, then delete it. A certificate is a document stored in either AvaTax Exemptions or CertCapture. The certificate document can contain information about a customer's eligibility for exemption from sales or use taxes based on criteria you specify when you store the certificate. To view or manage your certificates directly, please log onto the administrative website for the product you purchased. Revoked certificates can no longer be used. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.",
	},
	'certificates.deleteCustomFields': {
		riskLevel: 'destructive',
		description:
			'Deletes custom fields for a specified certificate. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.',
	},
	'certificates.deletePoNumbers': {
		riskLevel: 'destructive',
		description:
			'Delete one or more purchase order numbers from this certificate. Send the PO number id returned by `include=po_numbers`, or the PO number itself when that value appears only once on the certificate. When the same PO number is stored more than once, delete by id. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.',
	},
	'certificates.downloadImage': {
		riskLevel: 'read',
		description:
			"Download an image or PDF file for this certificate. This API can be used to download either a single-page preview of the certificate or a full PDF document. To retrieve a preview image, set the `$type` parameter to `Jpeg` and the `$page` parameter to `1`. A certificate is a document stored in either AvaTax Exemptions or CertCapture. The certificate document can contain information about a customer's eligibility for exemption from sales or use taxes based on criteria you specify when you store the certificate. To view or manage your certificates directly, please log onto the administrative website for the product you purchased. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.",
	},
	'certificates.get': {
		riskLevel: 'read',
		description:
			"Get the current certificate identified by this URL. A certificate is a document stored in either AvaTax Exemptions or CertCapture. The certificate document can contain information about a customer's eligibility for exemption from sales or use taxes based on criteria you specify when you store the certificate. To view or manage your certificates directly, please log onto the administrative website for the product you purchased. You can use the `include` parameter to fetch the following additional objects for expansion: * customers - Retrieves the list of customers linked to the certificate. * po_numbers - Retrieves all PO numbers tied to the certificate. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.",
	},
	'certificates.getSetup': {
		riskLevel: 'read',
		description:
			'Checks whether this company is configured to use exemption certificates in AvaTax. Exemption certificates are tracked through a different auditable data store than the one that holds AvaTax transactions. To use the AvaTax exemption certificate document store, please call `certificates.getSetup` to see if your company is configured to use the exemption certificate document store. To request setup, please call `certificates.requestSetup` and your company will be configured with data storage in the auditable certificate system. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.',
	},
	'certificates.linkAttributes': {
		riskLevel: 'write',
		description:
			"Link one or many attributes to a certificate. A certificate may have multiple attributes that control its behavior. You may link or unlink attributes to a certificate at any time. The full list of defined attributes may be found using `definitions.listCertificateAttributes`. A certificate is a document stored in either AvaTax Exemptions or CertCapture. The certificate document can contain information about a customer's eligibility for exemption from sales or use taxes based on criteria you specify when you store the certificate. To view or manage your certificates directly, please log onto the administrative website for the product you purchased. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.",
	},
	'certificates.linkCustomers': {
		riskLevel: 'destructive',
		description:
			"Link one or more customers to an existing certificate. Customers and certificates must be linked before a customer can make use of a certificate to obtain a tax exemption in AvaTax. Since some certificates may cover more than one business entity, a certificate can be connected to multiple customer records using the `certificates.linkCustomers` API. A certificate is a document stored in either AvaTax Exemptions or CertCapture. The certificate document can contain information about a customer's eligibility for exemption from sales or use taxes based on criteria you specify when you store the certificate. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms. Needs approval: a linked certificate makes the customer exempt from tax it covers.",
	},
	'certificates.list': {
		riskLevel: 'read',
		description:
			"List all certificates recorded by a company A certificate is a document stored in either AvaTax Exemptions or CertCapture. The certificate document can contain information about a customer's eligibility for exemption from sales or use taxes based on criteria you specify when you store the certificate. To view or manage your certificates directly, please log onto the administrative website for the product you purchased. You can use the `include` parameter to fetch the following additional objects for expansion: * customers - Retrieves the list of customers linked to the certificate. * po_numbers - Retrieves all PO numbers tied to the certificate. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.",
	},
	'certificates.listAttributes': {
		riskLevel: 'read',
		description:
			"Retrieve the list of attributes that are linked to this certificate. A certificate may have multiple attributes that control its behavior. You may link or unlink attributes to a certificate at any time. The full list of defined attributes may be found using `definitions.listCertificateAttributes` API. A certificate is a document stored in either AvaTax Exemptions or CertCapture. The certificate document can contain information about a customer's eligibility for exemption from sales or use taxes based on criteria you specify when you store the certificate. To view or manage your certificates directly, please log onto the administrative website for the product you purchased. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.",
	},
	'certificates.listCustomFields': {
		riskLevel: 'read',
		description:
			'This API is used to retrieve custom fields for a certificate. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.',
	},
	'certificates.listCustomers': {
		riskLevel: 'read',
		description:
			"List all customers linked to this certificate. Customers must be linked to a certificate in order to make use of its tax exemption features. You can link or unlink customers to a certificate at any time. A certificate is a document stored in either AvaTax Exemptions or CertCapture. The certificate document can contain information about a customer's eligibility for exemption from sales or use taxes based on criteria you specify when you store the certificate. To view or manage your certificates directly, please log onto the administrative website for the product you purchased. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.",
	},
	'certificates.listExemptionMatrix': {
		riskLevel: 'read',
		description:
			"Returns the entries in this company's exemption matrix for one exposure zone. Each entry carries the `timeLength` rule used to work out when a certificate recorded for that exposure zone and exempt reason expires, and the `qualifyingStatement` shown to the customer. See the `timeLength` field description for the meaning of each rule value. `exposureZoneId` is mandatory. Supplying `exemptReasonId` narrows the result to that one exempt reason; omitting it returns every exempt reason configured for the zone. Call `definitions.listCertificateExposureZones` and `definitions.listCertificateExemptReasons` to look up the available ID numbers. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.",
	},
	'certificates.listLocalExemptJurisdictions': {
		riskLevel: 'read',
		description:
			'Returns the list of jurisdictions that are valid for a given combination of exposure zone and exemption tax code. The returned jurisdictions can be used to add valid jurisdictions to a certificate. Both `exposureZone` and `taxCode` are mandatory query parameters. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.',
	},
	'certificates.listTaxTypes': {
		riskLevel: 'read',
		description:
			'Returns the TPS multi-tax type hierarchy that is applicable when configuring exemption certificates for the given country. The returned tax types can be used to populate `taxTypeMappings` entries on a certificate jurisdiction via POST / PUT certificate. This endpoint is scoped to the certificate (CertCapture) domain and does not return the generic AvaTax tax-type catalog. For the generic catalog see the `Definitions` APIs. `country` is a mandatory query parameter. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.',
	},
	'certificates.requestSetup': {
		riskLevel: 'write',
		description:
			'Requests the setup of exemption certificates for this company. Exemption certificates are tracked through a different auditable data store than the one that holds AvaTax transactions. To use the AvaTax exemption certificate document store, please call `certificates.getSetup` to see if your company is configured to use the exemption certificate document store. To request setup, please call `certificates.requestSetup` and your company will be configured with data storage in the auditable certificate system. This API will return the current status of exemption certificate setup for this company. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.',
	},
	'certificates.unlinkAttributes': {
		riskLevel: 'write',
		description:
			"Unlink one or many attributes from a certificate. A certificate may have multiple attributes that control its behavior. You may link or unlink attributes to a certificate at any time. The full list of defined attributes may be found using `definitions.listCertificateAttributes`. A certificate is a document stored in either AvaTax Exemptions or CertCapture. The certificate document can contain information about a customer's eligibility for exemption from sales or use taxes based on criteria you specify when you store the certificate. To view or manage your certificates directly, please log onto the administrative website for the product you purchased. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.",
	},
	'certificates.unlinkCustomers': {
		riskLevel: 'destructive',
		description:
			"Unlinks one or more customers from a certificate. Unlinking a certificate from a customer will prevent the certificate from being used to generate tax exemptions for the customer in the future. If any previous transactions for this customer had used this linked certificate, those transactions will be unchanged and will still have a link to the exemption certificate in question. A certificate is a document stored in either AvaTax Exemptions or CertCapture. The certificate document can contain information about a customer's eligibility for exemption from sales or use taxes based on criteria you specify when you store the certificate. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms. Needs approval: without the certificate the customer is charged the tax it covered.",
	},
	'certificates.update': {
		riskLevel: 'destructive',
		description:
			"Replace the certificate identified by this URL with a new one. A certificate is a document stored in either AvaTax Exemptions or CertCapture. The certificate document can contain information about a customer's eligibility for exemption from sales or use taxes based on criteria you specify when you store the certificate. To view or manage your certificates directly, please log onto the administrative website for the product you purchased. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms. Needs approval: AvaTax replaces the whole record with what you send, so a field left out is cleared. Read the record first and send it back with your changes, leaving out the fields AvaTax sets itself, which this input refuses: `originalFilename`, `documentExists`, `verified`, `isSingleCertificate`, `status`, `ecmStatus`, `createdDate`, `pageCount` and `exposureZoneName`.",
	},
	'certificates.updateCustomFields': {
		riskLevel: 'write',
		description:
			'Updates the values of custom fields for a certificate Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.',
	},
	'certificates.uploadImage': {
		riskLevel: 'write',
		description:
			"Upload an image or PDF attachment for this certificate. Image attachments can be of the format `PDF`, `JPEG`, `TIFF`, or `PNG`. To upload a multi-page image, please use the `PDF` data type. A certificate is a document stored in either AvaTax Exemptions or CertCapture. The certificate document can contain information about a customer's eligibility for exemption from sales or use taxes based on criteria you specify when you store the certificate. To view or manage your certificates directly, please log onto the administrative website for the product you purchased. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.",
	},
	'clerk.listLocations': {
		riskLevel: 'read',
		description:
			'Retrieves a list of location records associated with the specified account.\r\nThis endpoint is secured and requires appropriate subscription and permission levels. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.',
	},
	'communicationCertificates.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single communication certificate. Needs one of these Avalara subscriptions: ECMPremiumComms, ECMProComms.',
	},
	'communicationCertificates.list': {
		riskLevel: 'read',
		description:
			'List all communication certificates that can be seen by the current user. This API lists all communication certificates you are allowed to see. For more information about filtering in REST, please see the documentation at http://developer.avalara.com/avatax/filtering-in-rest/ . Needs one of these Avalara subscriptions: ECMPremiumComms, ECMProComms.',
	},
	'companies.certifyIntegration': {
		riskLevel: 'read',
		description:
			'Examines the most recent 100 transactions or data from the last month when verifying transaction-related integrations. For partners who write integrations against AvaTax for many clients, this API is a way to do a quick self testing to verify whether the written integrations for a company are sufficient enough to be delivered to the respective customers to start using it. This API provides messages specific enough (through predefined checks) to guide the partner on what integrations are still missing from the company to get fully certified. The API makes the following checks to conclude if the company is NOT fully certified: 1. Any past month items contains generic tax code of P0000000. 2.',
	},
	'companies.changeFilingStatus': {
		riskLevel: 'destructive',
		description:
			"Changes the current filing status of this company. For customers using Avalara's Managed Returns Service, each company within their account can request for Avalara to file tax returns on their behalf. Avalara compliance team members will review all requested filing calendars prior to beginning filing tax returns on behalf of this company. The following changes may be requested through this API: * If a company is in `NotYetFiling` status, the customer may request this be changed to `FilingRequested`. * Avalara compliance team members may change a company from `FilingRequested` to `FirstFiling`. * Avalara compliance team members may change a company from `FirstFiling` to `Active`.",
	},
	'companies.create': {
		riskLevel: 'destructive',
		description:
			"Create one or more new company objects. You may attach nested data objects such as contacts, locations, and nexus with this CREATE call, and those objects will be created with the company. Company names and codes can't contain `;`, `\\` or `|`. Needs approval: the company can carry its own nexus declarations and `isReportingEntity`/`isDefault`, which decide where AvaTax charges tax and whether Avalara prepares its returns.",
	},
	'companies.createFundingRequest': {
		riskLevel: 'destructive',
		description:
			'Companies that use the Avalara Managed Returns or the SST Certified Service Provider services are required to setup their funding configuration before Avalara can begin filing tax returns on their behalf. Funding configuration for each company is set up by submitting a funding setup request, which can be sent either via email or via an embedded HTML widget. When the funding configuration is submitted to Avalara, it will be reviewed by treasury team members before approval. This API records that an ambedded HTML funding setup widget was activated. This API requires a subscription to Avalara Managed Returns or SST Certified Service Provider. Avalara makes it available by invitation only. Needs one of these Avalara subscriptions: Mrs, MRSComplianceManager, AvaTaxCsp.',
	},
	'companies.createParameters': {
		riskLevel: 'destructive',
		description:
			'Add parameters to a company. Some companies can be taxed and reported differently depending on the properties of the company, such as IsPrimaryAddress. In AvaTax, these tax-affecting properties are called "parameters". A parameter added to a company will be used by default in tax calculation but will not show on the transaction line referencing the company. A company location parameter specified on a transaction line will override a company parameter if they share the same parameter name. Needs approval: these are tax-affecting properties AvaTax uses by default in every future tax calculation for the record.',
	},
	'companies.createVatNumbers': {
		riskLevel: 'write',
		description:
			'Create one or more VAT number records for a company. Each record is validated synchronously through ELR against the relevant tax authority (VIES for EU/NI, ABR for Australia, GSTN for India, Israel Tax Authority for Israel). The response includes validation results: `vatNumberStatus`, `registeredBusinessName`, `businessNameStatus`, `validationDate`, and `validationSource`.',
	},
	'companies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deleting a company will delete all child companies, and all users attached to this company.',
	},
	'companies.deleteParameter': {
		riskLevel: 'destructive',
		description:
			'Delete a parameter of a company. Some companies can be taxed and reported differently depending on the properties of the company, such as IsPrimaryAddress. In AvaTax, these tax-affecting properties are called "parameters". A parameter added to a company will be used by default in tax calculation but will not show on the transaction line referencing the company. A company location parameter specified on a transaction line will override a company parameter if they share the same parameter name.',
	},
	'companies.deleteVatNumber': {
		riskLevel: 'destructive',
		description:
			'Marks the VAT number record identified by this URL as deleted.',
	},
	'companies.get': {
		riskLevel: 'read',
		description:
			"Get the company object identified by this URL. You may specify one or more of the following values in the 'include' parameter to fetch additional nested data, using commas to separate multiple values: * Contacts * Items * Locations * Nexus * Settings * TaxCodes * TaxRules * UPC * Parameters",
	},
	'companies.getConfiguration': {
		riskLevel: 'read',
		description:
			'Retrieve a list of all configuration settings tied to this company. Configuration settings provide you with the ability to control features of your account and of your tax software. The category name `AvaCertServiceConfig` is reserved for Avalara internal software configuration values; to store your own company-level settings, please create a new category name that begins with `X-`, for example, `X-MyCustomCategory`. Company settings are permanent settings that cannot be deleted. You can set the value of a company setting to null if desired and if the particular setting supports it.',
	},
	'companies.getFilingStatus': {
		riskLevel: 'read',
		description:
			"Retrieve the current filing status of this company. For customers using Avalara's Managed Returns Service, each company within their account can request for Avalara to file tax returns on their behalf. Avalara compliance team members will review all requested filing calendars prior to beginning filing tax returns on behalf of this company. A company's filing status can be one of the following values: * `NoReporting` - This company is not configured to report tax returns; instead, it reports through a parent company. * `NotYetFiling` - This company has not yet begun filing tax returns through Avalara's Managed Returns Service.",
	},
	'companies.getFundingConfiguration': {
		riskLevel: 'read',
		description:
			'Requires a subscription to Avalara Managed Returns or SST Certified Service Provider. Returns the funding configuration of the requested company. . Avalara makes it available by invitation only. Needs one of these Avalara subscriptions: Mrs, MRSComplianceManager, AvaTaxCsp, ARA, ARAManaged.',
	},
	'companies.getParameterDetail': {
		riskLevel: 'read',
		description:
			'Retrieves a single parameter of a company. Some companies can be taxed and reported differently depending on the properties of the company, such as IsPrimaryAddress. In AvaTax, these tax-affecting properties are called "parameters". A parameter added to a company will be used by default in tax calculation but will not show on the transaction line referencing the company. A company location parameter specified on a transaction line will override a company parameter if they share the same parameter name.',
	},
	'companies.getVatNumber': {
		riskLevel: 'read',
		description: 'Retrieve a single VAT Number record by its unique ID.',
	},
	'companies.initialize': {
		riskLevel: 'destructive',
		description:
			"Shortcut to quickly setup a single-physical-location company with critical information and activate it. This API provides quick and simple company setup functionality and does the following things: * Create a company object with its own tax profile * Add a key contact person for the company * Set up one physical location for the main office * Declare nexus in all taxing jurisdictions for that main office address * Activate the company This API only provides a limited subset of functionality compared to the 'Create Company' API call. If you need additional features or options not present in this 'Quick Setup' API call, please use the full 'Create Company' call instead. Needs approval: it creates and activates a company and declares nexus in every taxing jurisdiction for its main office address, so AvaTax charges tax there from then on.",
	},
	'companies.list': {
		riskLevel: 'read',
		description:
			'Get multiple company objects. You may specify one or more of the following values in the `include` parameter to fetch additional nested data, using commas to separate multiple values: * Contacts * Items * Locations * Nexus * Settings * TaxCodes * TaxRules * UPC * Parameters',
	},
	'companies.listAchEntryDetails': {
		riskLevel: 'read',
		description:
			'Requires a subscription to Avalara Managed Returns or SST Certified Service Provider. Returns a list of ACH entry details for the given company and period. Each object in the result is an ach entry trace record for a payment made on behalf of this company. Avalara makes it available by invitation only. Needs one of these Avalara subscriptions: Mrs, MRSComplianceManager, AvaTaxCsp.',
	},
	'companies.listCustomersAndSuppliers': {
		riskLevel: 'read',
		description:
			'Retrieves all customers and suppliers for a company along with their country parameters. Records without country parameters will still be returned with null country parameter fields (LEFT JOIN behavior). Results are ordered by CustomerTypeId, CustomerCode, and Country.',
	},
	'companies.listFundingConfigurations': {
		riskLevel: 'read',
		description:
			'Requires a subscription to Avalara Managed Returns or SST Certified Service Provider. Returns the funding configuration of the requested company. . Avalara makes it available by invitation only. Needs one of these Avalara subscriptions: Mrs, MRSComplianceManager, AvaTaxCsp, ARA, ARAManaged.',
	},
	'companies.listFundingRequests': {
		riskLevel: 'read',
		description:
			'Requires a subscription to Avalara Managed Returns or SST Certified Service Provider. Returns a list of funding setup requests and their current status. Each object in the result is a request that was made to setup or adjust funding status for this company. Avalara makes it available by invitation only. Needs one of these Avalara subscriptions: Mrs, MRSComplianceManager, AvaTaxCsp.',
	},
	'companies.listManagedReturnsCompanies': {
		riskLevel: 'read',
		description:
			'Get a list of companies with an active MRS service. Avalara makes it available by invitation only.',
	},
	'companies.listParameterDetails': {
		riskLevel: 'read',
		description:
			'Retrieve all parameters of a company. Some companies can be taxed and reported differently depending on the properties of the company, such as IsPrimaryAddress. In AvaTax, these tax-affecting properties are called "parameters". A parameter added to a company will be used by default in tax calculation but will not show on the transaction line referencing the company. A company location parameter specified on a transaction line will override a company parameter if they share the same parameter name.',
	},
	'companies.listVatNumbers': {
		riskLevel: 'read',
		description:
			"Retrieve all VAT Numbers associated with this company. A VAT Number represents a customer's VAT identification number that has been validated through ELR against the relevant tax authority (VIES for EU/NI, ABR for Australia, GSTN for India, Israel Tax Authority for Israel). Search for specific records using the `filter` parameter.",
	},
	'companies.setConfiguration': {
		riskLevel: 'destructive',
		description:
			"Update configuration settings tied to this company. Configuration settings provide you with the ability to control features of your account and of your tax software. The category names `AvaCertServiceConfig` is reserved for Avalara internal software configuration values; to store your own company-level settings, please create a new category name that begins with `X-`, for example, `X-MyCustomCategory`. Company settings are permanent settings that cannot be deleted. You can set the value of a company setting to null if desired and if the particular setting supports it. Needs approval: these settings change how AvaTax calculates and reports the company's tax.",
	},
	'companies.update': {
		riskLevel: 'destructive',
		description:
			"Replace the existing company object at this URL with an updated object. A `CompanyModel` represents a single corporation or individual that is registered to handle transactional taxes. All data from the existing object will be replaced with data in the object you PUT. When calling `companies.update`, you are permitted to update the company itself. Updates to the nested objects such as contacts, locations, or settings are not permitted. To update the nested objects To set a field's value to `null`, you may either set its value to `null` or omit that field from the object you PUT. Company names and codes can't contain `;`, `\\` or `|`. Needs approval: `isActive: false` stops the company's transactions, and `isReportingEntity`, `isTest` and `inProgress` decide whether Avalara prepares its tax returns. Needs approval: AvaTax replaces the whole record with what you send, so a field left out is cleared. Read the record first and send it back with your changes, leaving out the fields AvaTax sets itself, which this input refuses: `createdDate`, `createdUserId`, `modifiedDate`, `modifiedUserId`, `nonReportingChildCompanies`, `exemptCerts`, `parameters` and `supplierandcustomers`.",
	},
	'companies.updateParameterDetail': {
		riskLevel: 'destructive',
		description:
			'Update a parameter of a company. Some companies can be taxed and reported differently depending on the properties of the company, such as IsPrimaryAddress. In AvaTax, these tax-affecting properties are called "parameters". A parameter added to a company will be used by default in tax calculation but will not show on the transaction line referencing the company. A company location parameter specified on a transaction line will override a company parameter if they share the same parameter name. Needs approval: these are tax-affecting properties AvaTax uses by default in every future tax calculation for the record.',
	},
	'companies.updateVatNumber': {
		riskLevel: 'destructive',
		description:
			'Replace the existing VAT number record with the data in the object you PUT. Only `vatNumber`, `businessName`, and `country` fields can be updated. The validation-related fields (`vatNumberStatus`, `registeredBusinessName`, `businessNameStatus`, `validationDate`, `validationSource`) are managed by the system and are refreshed automatically: every successful PUT re-triggers a synchronous VAT validation through ELR against the relevant tax authority (VIES for EU/NI, ABR for Australia, GSTN for India, Israel Tax Authority for Israel). This makes "Fix" flows work as expected — correcting an invalid VAT number immediately updates its status. Needs approval: AvaTax replaces the whole record with what you send, so a field left out is cleared. Read the record first and send it back with your changes, leaving out the fields AvaTax sets itself, which this input refuses: `vatNumberStatus`, `registeredBusinessName`, `businessNameStatus`, `validationDate`, `validationSource`, `createdDate` and `modifiedDate`.',
	},
	'companies.validateVatNumber': {
		riskLevel: 'read',
		description:
			'Performs a synchronous VAT number validation through ELR against the relevant tax authority (VIES for EU/NI, ABR for Australia, GSTN for India, Israel Tax Authority for Israel) without persisting any record in the `CustomerVatNumber` table. This is useful for UI flows that allow the user to "test" a VAT number before deciding whether to add it. The response payload mirrors the shape returned by the create/update endpoints, but `id`, `createdDate`, and `modifiedDate` are not set. Business-name comparison is not performed here; use the create endpoint to persist and obtain a `businessNameStatus`.',
	},
	'compliance.listJurisdictionNames': {
		riskLevel: 'read',
		description:
			'Retrieve all unique jurisnames based on filter. Needs one of these Avalara subscriptions: Mrs, MRSComplianceManager, AvaTaxCsp, ARA, ARAManaged.',
	},
	'compliance.listRateOptions': {
		riskLevel: 'read',
		description:
			'Retrieve all RateOptions. Avalara makes it available by invitation only. Needs one of these Avalara subscriptions: Mrs, MRSComplianceManager, AvaTaxCsp, ARA, ARAManaged.',
	},
	'compliance.listStateConfigs': {
		riskLevel: 'read',
		description:
			'Retrieve StateConfig information. Avalara makes it available by invitation only. Needs one of these Avalara subscriptions: Mrs, MRSComplianceManager, AvaTaxCsp, ARA, ARAManaged.',
	},
	'compliance.listStateReportingCodes': {
		riskLevel: 'read',
		description:
			'Retrieve all State Reporting Codes based on filter. Needs one of these Avalara subscriptions: Mrs, MRSComplianceManager, AvaTaxCsp, ARA, ARAManaged.',
	},
	'compliance.listTaxTypeMappings': {
		riskLevel: 'read',
		description:
			'Retrieve all tax type mappings based on filter. Needs one of these Avalara subscriptions: Mrs, MRSComplianceManager, AvaTaxCsp, ARA, ARAManaged.',
	},
	'contacts.create': {
		riskLevel: 'write',
		description:
			"Create one or more new contact objects. A 'contact' is a person associated with a company who is designated to handle certain responsibilities of a tax collecting and filing entity.",
	},
	'contacts.delete': {
		riskLevel: 'destructive',
		description: 'Mark the existing contact object at this URL as deleted.',
	},
	'contacts.get': {
		riskLevel: 'read',
		description:
			"Get the contact object identified by this URL. A 'contact' is a person associated with a company who is designated to handle certain responsibilities of a tax collecting and filing entity.",
	},
	'contacts.list': {
		riskLevel: 'read',
		description: 'List all contact objects assigned to this company.',
	},
	'contacts.listAll': {
		riskLevel: 'read',
		description:
			"Get multiple contact objects across all companies. A 'contact' is a person associated with a company who is designated to handle certain responsibilities of a tax collecting and filing entity.",
	},
	'contacts.update': {
		riskLevel: 'destructive',
		description:
			"Replace the existing contact object at this URL with an updated object. A 'contact' is a person associated with a company who is designated to handle certain responsibilities of a tax collecting and filing entity. All data from the existing object will be replaced with data in the object you PUT. To set a field's value to null, you may either set its value to null or omit that field from the object you post. Needs approval: AvaTax replaces the whole record with what you send, so a field left out is cleared. Read the record first and send it back with your changes, leaving out the fields AvaTax sets itself, which this input refuses: `createdDate`, `createdUserId`, `modifiedDate` and `modifiedUserId`.",
	},
	'costCenters.bulkUpload': {
		riskLevel: 'write',
		description:
			'Allows bulk upload of cost centers for the specified company. Use the companyId path parameter to identify the company for which the cost centers should be uploaded.',
	},
	'costCenters.create': {
		riskLevel: 'write',
		description:
			'Creates one or more new item objects attached to this company. Costcenter is defined as function or department within a company which is not directly going to generate revenues and profits to the company but is still incurring expenses to the company for its operations.',
	},
	'costCenters.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a cost center with the specified costcenterId that belongs to the company.',
	},
	'costCenters.get': {
		riskLevel: 'read',
		description:
			'Retrieves details of a single cost center identified by costcenterId, which is owned by the company.',
	},
	'costCenters.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of cost centers attached to this company. You can apply filters to retrieve specific records.',
	},
	'costCenters.listAll': {
		riskLevel: 'read',
		description:
			'Retrieves all cost centers available. You can apply filters to retrieve specific records.',
	},
	'costCenters.update': {
		riskLevel: 'write',
		description:
			'Updates a single cost center owned by the company. Use the costcenterId path parameter to identify the cost center to update.',
	},
	'currencyRoundingRules.create': {
		riskLevel: 'destructive',
		description:
			'Create one or more currency rounding rules for this account. Each rule sets the rounding precision for a currency over an effective-date window. Windows for the same currency may overlap - for a given tax date the rule with the latest `effDate` whose window contains that date applies. Two rules that share a `currencyCode` and `effDate` are ambiguous and are rejected, whether the duplicate is against an existing rule or against another rule in the same request. A rule can only be created for a currency that already has an Avalara system default (see `GET api/v2/definitions/currencyroundingrules`). Needs approval: the rule changes how AvaTax rounds tax in that currency on every future transaction.',
	},
	'currencyRoundingRules.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes the currency rounding rule identified by this URL. After deletion, calculation for that currency falls back to the Avalara default rule (or standard decimal precision if none).',
	},
	'currencyRoundingRules.get': {
		riskLevel: 'read',
		description:
			'Retrieves a single currency rounding rule identified by this URL.',
	},
	'currencyRoundingRules.list': {
		riskLevel: 'read',
		description:
			"Lists all account-specific currency rounding rules for this account. Only rules created for this account are returned. When no rule exists for a currency on a transaction's tax date, the tax engine automatically applies the Avalara system default for that currency; if no system default exists, standard decimal precision is used (no rounding). Each rule's `precision` is `0` (whole currency unit) or `2` (standard decimal cents). Paginate your results using the `top`, `skip`, and `orderBy` parameters.",
	},
	'currencyRoundingRules.update': {
		riskLevel: 'destructive',
		description:
			'Replace the existing currency rounding rule at this URL with an updated object. All data from the existing object will be replaced with data in the object you PUT. Needs approval: the rule changes how AvaTax rounds tax in that currency on every future transaction. Needs approval: AvaTax replaces the whole record with what you send, so a field left out is cleared. Read the record first and send it back with your changes, leaving out the fields AvaTax sets itself, which this input refuses: `createdDate`, `createdUserId`, `modifiedDate` and `modifiedUserId`.',
	},
	'customRules.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new custom rule object attached to this company. Custom rules modify the default AvaTax behavior during tax calculation, customizing it to match requirements specific to your business. Rules can be used to change the taxability of an item, change the tax base of an item, alter the tax rate, modify transaction fields and addresses, allocate and split line items, update the location code, and more. Please use custom rules carefully and ensure they match the behavior agreed upon with your auditor, legal representative, and accounting team. --- Rules are built from modular _components_. Needs approval: custom rules modify the default AvaTax behavior in every future tax calculation they match.',
	},
	'customRules.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a single custom rule object attached to this company. To maintain tax calculation consistency for recalculation of backdated transactions, it is recommended to expire a rule (set a definite end date) instead of deleting it when the rule requirements remain accurate for a past time period. This will keep the old version of the rule active for that time period so historical transactions re-calculate with the appropriate rule. If only minor changes are required (i.e. the overall purpose of the rule does not change), and historical transactions would not be significantly impacted by the update, prefer using the `customRules.update` operation instead of deleting and re-creating the rule.',
	},
	'customRules.export': {
		riskLevel: 'read',
		description:
			"Export all rule objects defined for this company as a portable JSON envelope. The export set can be filtered and paginated using the same query parameters as the `customRules.list` endpoint. This endpoint uses OData filter syntax in order to support querying nested properties; note the following differences from standard AvaTax filtering: - Instead of the infix form, use the contains() function, e.g. `contains(description, 'Amount')` - Query collection fields with the any()/all() lambda operators, e.g. `subtype/any(r: r eq 'UpdateLocationCode')`. The exported envelope can be re-imported into another company or account using the `batches.createCustomRules` endpoint.",
	},
	'customRules.get': {
		riskLevel: 'read',
		description:
			'Retrieves a single custom rule object attached to this company. Use this endpoint to verify the persisted state of a specific rule given its ID, or to fetch the latest, most detailed definition for editing and auditing. Custom rules modify the default AvaTax behavior during tax calculation, customizing it to match requirements specific to your business. Rules can be used to change the taxability of an item, change the tax base of an item, alter the tax rate, modify transaction fields and addresses, allocate and split line items, update the location code, and more.',
	},
	'customRules.getComponents': {
		riskLevel: 'read',
		description:
			"Retrieve a list of supported custom rule components. Start here to enumerate supported Conditions, Actions, and Variables to design rule graphs. A component may be of the following types: - *Conditions*, which are nodes which evaluate transaction-based criteria - *Actions*, which are nodes that change or update a transaction when preceding conditions pass - *Variables*, which are predefined values or expressions with rule-wide scope A component's subtype is the specific kind of condition, action, or variable it is.",
	},
	'customRules.getFields': {
		riskLevel: 'read',
		description:
			'Query the transaction properties which may be used in custom rules. The following metadata is also included for each property: - A display name and description - The data type - Whether it exists at document and/or line level - Whether it can be read from and/or written to - Whether it is only available in certain steps; examples of such restrictions include: only after address validation, only after tax calculation Note that the name of a field may differ between the rule system and the raw transaction models due to the abstractions the rules system provides.',
	},
	'customRules.getTemplate': {
		riskLevel: 'read',
		description:
			'Generate a starter graph with empty nodes based on parameters specified in the request body. Typically, this is used to initialize an editor interface after selecting basic parameters for rule creation such as the types of conditions and actions to include. Note that this endpoint does not return a complete rule entity, only its behavior definition. The rule definition returned is not guaranteed to pass validation, as most fields for component content are left empty. Fill in any empty fields, then call `customRules.validate` to validate and `customRules.create` to persist.',
	},
	'customRules.getTokens': {
		riskLevel: 'read',
		description:
			'Query the list of supported tokens for use in custom rule expressions. Some rule components support _expressions_, which may have variable values evaluated each time the rule runs on a transaction. An _expression token_ is a sequence delimited by double braces, such as `{{Document.Description}}`, which refers to a variable value and evaluates to that value at transaction time when used within a supporting rule. Expressions can contain formulas using many of these tokens. For example, the expression `{{Document.TotalAmount}} * 0.1` evaluates to 10% of the total document amount for the current transaction.',
	},
	'customRules.list': {
		riskLevel: 'read',
		description:
			"Query the custom rule objects defined for this company. This endpoint uses OData filter syntax in order to support querying nested properties; note the following differences from standard AvaTax filtering: - Instead of the infix form, use the contains() function, e.g. `contains(description, 'Amount')` - Query collection fields with the any()/all() lambda operators, e.g. `subtype/any(r: r eq 'UpdateLocationCode')`.",
	},
	'customRules.update': {
		riskLevel: 'destructive',
		description:
			"Updates an existing custom rule object attached to this company. The rule's ID must be supplied in the request body and must match the request URL path. Prefer updating an existing rule over deletion and re-creation when the overall purpose of the rule is not changing. If required to keep different versions of a rule active (e.g. so historical transactions recalculate consistently), use this endpoint to set an explicit expiry date (end date) for a rule to limit its effective range. Custom rules modify the default AvaTax behavior during tax calculation, customizing it to match requirements specific to your business. Needs approval: custom rules modify the default AvaTax behavior in every future tax calculation they match.",
	},
	'customRules.validate': {
		riskLevel: 'read',
		description:
			'Validates a custom rule and returns a detailed validation result. This endpoint allows running rule validation independently of a create or update operation, enabling checking the validity of a proposed rule without persisting changes. It also returns additional diagnostic information about how a rule will be interpreted by the engine, such as how expressions were parsed and what order the graph nodes will be executed in. Therefore, it can also be used to inspect rule behavior when troubleshooting.',
	},
	'customers.addShipToStates': {
		riskLevel: 'write',
		description:
			'Adds one or more ship-to states to the specified customer. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.',
	},
	'customers.create': {
		riskLevel: 'write',
		description:
			'Create one or more customers for this company. A customer object defines information about a person or business that purchases products from your company. When you create a tax transaction in AvaTax, you can use the `customerCode` from this record in your `transactions.create` API call. AvaTax will search for this `customerCode` value and identify any certificates linked to this `customer` object. If any certificate applies to the transaction, AvaTax will record the appropriate elements of the transaction as exempt and link it to the `certificate`. A nested object such as CustomFields could be specified and created along with the customer object. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.',
	},
	'customers.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes the customer object referenced by this URL. A customer object defines information about a person or business that purchases products from your company. When you create a tax transaction in AvaTax, you can use the `customerCode` from this record in your `transactions.create` API call. AvaTax will search for this `customerCode` value and identify any certificates linked to this `customer` object. If any certificate applies to the transaction, AvaTax will record the appropriate elements of the transaction as exempt and link it to the `certificate`. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.',
	},
	'customers.deleteCustomFields': {
		riskLevel: 'destructive',
		description:
			'Deletes the value of the custom field. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.',
	},
	'customers.get': {
		riskLevel: 'read',
		description:
			'Retrieve the customer identified by this URL. A customer object defines information about a person or business that purchases products from your company. When you create a tax transaction in AvaTax, you can use the `customerCode` from this record in your `transactions.create` API call. AvaTax will search for this `customerCode` value and identify any certificates linked to this customer object. If any certificate applies to the transaction, AvaTax will record the appropriate elements of the transaction as exempt and link it to the `certificate`. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.',
	},
	'customers.linkAttributes': {
		riskLevel: 'write',
		description:
			'Link one or many attributes to a customer. A customer may have multiple attributes that control its behavior. You may link or unlink attributes to a customer at any time. The full list of defined attributes may be found using `QueryCompanyCustomerAttributes` API. A customer object defines information about a person or business that purchases products from your company. When you create a tax transaction in AvaTax, you can use the `customerCode` from this record in your `transactions.create` API call. AvaTax will search for this `customerCode` value and identify any certificates linked to this customer object. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.',
	},
	'customers.linkCertificates': {
		riskLevel: 'destructive',
		description:
			'Link one or more certificates to a customer. A customer object defines information about a person or business that purchases products from your company. When you create a tax transaction in AvaTax, you can use the `customerCode` from this record in your `transactions.create` API call. AvaTax will search for this `customerCode` value and identify any certificates linked to this `customer` object. If any certificate applies to the transaction, AvaTax will record the appropriate elements of the transaction as exempt and link it to the `certificate`. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms. Needs approval: a linked certificate makes the customer exempt from tax it covers.',
	},
	'customers.linkShipToCustomers': {
		riskLevel: 'write',
		description:
			'Links a Ship-To customer record with a Bill-To customer record. Customer records represent businesses or individuals who can provide exemption certificates. Some customers may have certificates that are linked to their shipping address or their billing address. To group these customer records together, you may link multiple bill-to and ship-to addresses together to represent a single entity that has multiple different addresses of different kinds. In general, a customer will have only one primary billing address and multiple ship-to addresses, representing all of the different locations where they receive goods. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.',
	},
	'customers.list': {
		riskLevel: 'read',
		description:
			'List all customers recorded by this company matching the specified criteria. A customer object defines information about a person or business that purchases products from your company. When you create a tax transaction in AvaTax, you can use the `customerCode` from this record in your `transactions.create` API call. AvaTax will search for this `customerCode` value and identify any certificates linked to this `customer` object. If any certificate applies to the transaction, AvaTax will record the appropriate elements of the transaction as exempt and link it to the `certificate`. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.',
	},
	'customers.listActiveCertificates': {
		riskLevel: 'read',
		description:
			'This API is intended to identify whether a customer has any active certificates. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.',
	},
	'customers.listAttributes': {
		riskLevel: 'read',
		description:
			'Retrieve the attributes linked to the customer identified by this URL. A customer may have multiple attributes that control its behavior. You may link or unlink attributes to a customer at any time. The full list of defined attributes may be found using `QueryCompanyCustomerAttributes` API. A customer object defines information about a person or business that purchases products from your company. When you create a tax transaction in AvaTax, you can use the `customerCode` from this record in your `transactions.create` API call. AvaTax will search for this `customerCode` value and identify any certificates linked to this customer object. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.',
	},
	'customers.listCertificates': {
		riskLevel: 'read',
		description:
			'List all certificates linked to a customer. A customer object defines information about a person or business that purchases products from your company. When you create a tax transaction in AvaTax, you can use the `customerCode` from this record in your `transactions.create` API call. AvaTax will search for this `customerCode` value and identify any certificates linked to this `customer` object. If any certificate applies to the transaction, AvaTax will record the appropriate elements of the transaction as exempt and link it to the `certificate`. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.',
	},
	'customers.listCustomFields': {
		riskLevel: 'read',
		description:
			'This API is used to retrieve custom field for a customer. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.',
	},
	'customers.listInactiveCertificates': {
		riskLevel: 'read',
		description:
			'This API is used to retrieve inactive certificates for a customer. Inactive certificates may include expired, revoked, or otherwise non-compliant certificates. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.',
	},
	'customers.listShipToStates': {
		riskLevel: 'read',
		description:
			'Retrieves the ship-to states associated with the specified customer. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.',
	},
	'customers.listValidCertificates': {
		riskLevel: 'read',
		description:
			'List valid certificates linked to a customer in a particular country and region. This API is intended to help identify whether a customer has already provided a certificate that applies to a particular country and region. This API is intended to help you remind a customer when they have or have not provided copies of their exemption certificates to you during the sales order process. If a customer does not have a certificate on file and they wish to provide one, you should send the customer a CertExpress invitation link so that the customer can upload proof of their exemption certificate. Please see the `certExpressInvites.create` API to create an invitation link for this customer. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.',
	},
	'customers.removeShipToStates': {
		riskLevel: 'destructive',
		description:
			'Removes one or more ship-to states from the specified customer. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.',
	},
	'customers.unlinkAttributes': {
		riskLevel: 'write',
		description:
			'Unlink one or many attributes from a customer. A customer may have multiple attributes that control its behavior. You may link or unlink attributes to a customer at any time. The full list of defined attributes may be found using `QueryCompanyCustomerAttributes` API. A customer object defines information about a person or business that purchases products from your company. When you create a tax transaction in AvaTax, you can use the `customerCode` from this record in your `transactions.create` API call. AvaTax will search for this `customerCode` value and identify any certificates linked to this customer object. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.',
	},
	'customers.unlinkCertificates': {
		riskLevel: 'destructive',
		description:
			'Remove one or more certificates to a customer. A customer object defines information about a person or business that purchases products from your company. When you create a tax transaction in AvaTax, you can use the `customerCode` from this record in your `transactions.create` API call. AvaTax will search for this `customerCode` value and identify any certificates linked to this `customer` object. If any certificate applies to the transaction, AvaTax will record the appropriate elements of the transaction as exempt and link it to the `certificate`. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms. Needs approval: without the certificate the customer is charged the tax it covered.',
	},
	'customers.update': {
		riskLevel: 'destructive',
		description:
			'Replace the customer object at this URL with a new record. A customer object defines information about a person or business that purchases products from your company. When you create a tax transaction in AvaTax, you can use the `customerCode` from this record in your `transactions.create` API call. AvaTax will search for this `customerCode` value and identify any certificates linked to this `customer` object. If any certificate applies to the transaction, AvaTax will record the appropriate elements of the transaction as exempt and link it to the `certificate`. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms. Needs approval: AvaTax replaces the whole record with what you send, so a field left out is cleared. Read the record first and send it back with your changes, leaving out the fields AvaTax sets itself, which this input refuses: `id`, `lastTransaction`, `createdDate`, `modifiedDate` and `isoCode`.',
	},
	'customers.updateCustomFields': {
		riskLevel: 'write',
		description:
			'Update the value of the custom field. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.',
	},
	'dataSources.create': {
		riskLevel: 'write',
		description:
			'Create one or more datasource objects. Needs one of these Avalara subscriptions: AvaTaxPro, BasicReturns.',
	},
	'dataSources.delete': {
		riskLevel: 'destructive',
		description:
			'Marks the existing datasource for a company as deleted. Needs one of these Avalara subscriptions: AvaTaxPro, BasicReturns.',
	},
	'dataSources.get': {
		riskLevel: 'read',
		description:
			'Retrieve the data source by its unique ID number. Needs one of these Avalara subscriptions: AvaTaxPro, BasicReturns.',
	},
	'dataSources.list': {
		riskLevel: 'read',
		description:
			'Gets multiple datasource objects for a given company. Needs one of these Avalara subscriptions: AvaTaxPro, BasicReturns.',
	},
	'dataSources.listAll': {
		riskLevel: 'read',
		description:
			'Get multiple datasource objects across all companies. Needs one of these Avalara subscriptions: AvaTaxPro, BasicReturns.',
	},
	'dataSources.update': {
		riskLevel: 'write',
		description:
			'Updates a datasource for a company. Needs one of these Avalara subscriptions: AvaTaxPro, BasicReturns.',
	},
	'definitions.getCrossBorderCode': {
		riskLevel: 'read',
		description:
			'Retrieves the specified HS code and all of its parents, reflecting all sections, chapters, headings, and subheadings a list of HS Codes that are the parents and information branches of the HS Code for the given destination country, if lower detail is available. This API will include information branches if applicable. These do not have HS Codes and cannot be referenced, but can contain information relevant to deciding the correct HS Code. This API is intended to be useful to review the descriptive hierarchy of an HS Code, which can be particularly helpful when HS Codes can have multiple levels of generic descriptions. Needs one of these Avalara subscriptions: AvaTaxGlobal.',
	},
	'definitions.listAllMarketplaceLocations': {
		riskLevel: 'read',
		description: 'List all market place locations.',
	},
	'definitions.listAllUnitOfBasis': {
		riskLevel: 'read',
		description: 'Retrieve the list of all valid unit of basis.',
	},
	'definitions.listAvaFileForms': {
		riskLevel: 'read',
		description:
			'This API is deprecated. Please use the `definitions.listTaxForms` API. Returns the full list of Avalara-supported AvaFile Forms This API is intended to be useful to identify all the different AvaFile Forms',
	},
	'definitions.listCertificateAttributes': {
		riskLevel: 'read',
		description:
			"List the certificate attributes defined by a company either specified by the user or the user's default company. A certificate may have multiple attributes that control its behavior. You may apply or remove attributes to a certificate at any time. If you see the 'CertCaptureNotConfiguredError', please use CheckProvision and RequestProvision endpoints to check and provision account.",
	},
	'definitions.listCertificateExemptReasons': {
		riskLevel: 'read',
		description:
			"List the certificate exempt reasons defined by a company. An exemption reason defines why a certificate allows a customer to be exempt for purposes of tax calculation. If you see the 'CertCaptureNotConfiguredError', please use CheckProvision and RequestProvision endpoints to check and provision account.",
	},
	'definitions.listCertificateExposureZones': {
		riskLevel: 'read',
		description:
			"List the certificate exposure zones defined by a company. An exposure zone is a location where a certificate can be valid. Exposure zones may indicate a taxing authority or other legal entity to which a certificate may apply. If you see the 'CertCaptureNotConfiguredError', please use CheckProvision and RequestProvision endpoints to check and provision account.",
	},
	'definitions.listCertificateProductExemptionCategories': {
		riskLevel: 'read',
		description:
			"List the product exemption categories defined by a company either specified by the user or the user's default company. A product exemption category groups the tax codes an exemption certificate can be limited to. A certificate limited to one or more categories is only exempt for transaction lines whose tax code belongs to one of those categories. Categories are configured in the exemption certificate management portal and are identified by name. To see the categories a certificate is limited to, specify `include=product_exemptions` when calling `certificates.get` or `certificates.list`.",
	},
	'definitions.listClassificationParametersUsage': {
		riskLevel: 'read',
		description:
			'Returns the full list of Avalara-supported usage of extra parameters for item classification. The list of parameters is available for use with Item Classification. Some parameters are only available for use if you have subscribed to certain features of AvaTax.',
	},
	'definitions.listCommunicationsServiceTypes': {
		riskLevel: 'read',
		description:
			'Returns full list of service types for a given transaction type ID.',
	},
	'definitions.listCommunicationsTransactionTypes': {
		riskLevel: 'read',
		description:
			'Returns full list of communications transaction types which are accepted in communication tax calculation requests.',
	},
	'definitions.listCommunicationsTsPairs': {
		riskLevel: 'read',
		description:
			'Returns full list of communications transaction/service type pairs which are accepted in communication tax calculation requests.',
	},
	'definitions.listCountries': {
		riskLevel: 'read',
		description:
			'Returns a list of ISO 3166 country codes based on the scope filter. This API is intended to be useful when presenting a dropdown box in your website to allow customers to select a country for a shipping address. Scope options: - Custom: Return only countries for which there is a TaxTypeMapping with IsCustomContent = true (requires subscription) - All (default): Return all ISO 3166 countries',
	},
	'definitions.listCoverLetters': {
		riskLevel: 'read',
		description:
			"List available cover letters that can be used when sending invitation to use CertExpress to upload certificates. The CoverLetter model represents a message sent along with an invitation to use CertExpress to upload certificates. An invitation allows customers to use CertExpress to upload their exemption certificates directly; this cover letter explains why the invitation was sent. If you see the 'CertCaptureNotConfiguredError', please use CheckProvision and RequestProvision endpoints to check and provision account.",
	},
	'definitions.listCrossBorderCodes': {
		riskLevel: 'read',
		description:
			'Retrieves a list of HS Codes that are the children of the prefix for the given destination country, if additional children are available. HS Code is interchangeable with "tariff code" and definitions are generally unique to a destination country. An HS Code describes an item and its eligibility/rate for tariffs. HS Codes are organized by Section/Chapter/Heading/Subheading/Classification. This API is intended to be useful to identify the correct HS Code to use for your item. Needs one of these Avalara subscriptions: AvaTaxGlobal.',
	},
	'definitions.listCrossBorderSections': {
		riskLevel: 'read',
		description:
			'Returns the full list of top level HS Code Sections. Sections are the broadest level of detail for classifying tariff codes and the items to which they apply. HS Codes are organized by Section/Chapter/Heading/Subheading/Classification. This API is intended to be useful to identify the top level Sections for further LandedCost HS Code lookups. Needs one of these Avalara subscriptions: AvaTaxGlobal.',
	},
	'definitions.listCurrencies': {
		riskLevel: 'read',
		description:
			'Lists all ISO 4217 currencies supported by AvaTax. This API produces a list of currency codes that can be used when calling AvaTax. The values from this API can be used to fill out the `currencyCode` field in a `CreateTransactionModel`.',
	},
	'definitions.listCurrencyRoundingRuleDefaults': {
		riskLevel: 'read',
		description:
			'Lists the Avalara system default currency rounding rules - the rounding Avalara applies to a currency when an account has no rule of its own. Only currencies in this list may have an account-specific `AccountCurrencyRoundingRuleModel` created for them. Paginate your results using the `top`, `skip`, and `orderBy` parameters.',
	},
	'definitions.listEntityUseCodes': {
		riskLevel: 'read',
		description:
			'Returns the full list of Avalara-supported entity use codes. Entity/Use Codes are definitions of the entity who is purchasing something, or the purpose for which the transaction is occurring. This information is generally used to determine taxability of the product. In order to facilitate correct reporting of your taxes, you are encouraged to select the proper entity use codes for all transactions that are exempt.',
	},
	'definitions.listExchangeRateProviderDefinitions': {
		riskLevel: 'read',
		description:
			"Returns one row per (provider, frequency) pair that AvaTax currently offers, so a provider available at more than one frequency appears more than once. Read this list before creating an ExchangeRateProviderConfig: the providerCode and frequency on that request must name a pair returned here. The pair also determines the configuration's currency, which is why baseCurrency is returned but never supplied. Only pairs whose mapping, provider and frequency are all active are listed. Search for specific objects using the criteria in the `filter` parameter. Paginate your results using the `top` and `skip` parameters, and sort them using `orderBy`.",
	},
	'definitions.listFilingFrequencies': {
		riskLevel: 'read',
		description:
			'Returns the full list of Avalara-supported filing frequencies. This API is intended to be useful to identify all the different filing frequencies that can be used in notices.',
	},
	'definitions.listItemHsCodeClassificationStatus': {
		riskLevel: 'read',
		description:
			'List of all HS code classification statuses that can be assigned to an Item.',
	},
	'definitions.listItemReverseSyncEvents': {
		riskLevel: 'read',
		description:
			'List of all event types that can be subscribed to for Item reverse sync webhook registrations.',
	},
	'definitions.listItemsRecommendationsStatus': {
		riskLevel: 'read',
		description:
			'List of all recommendation status which can be assigned to an item.',
	},
	'definitions.listItemsStatus': {
		riskLevel: 'read',
		description:
			'List of all possible status which can be assigned to an item.',
	},
	'definitions.listJurisdictionTaxTypesAndSubTypes': {
		riskLevel: 'read',
		description:
			"Returns a list of tax type and subtype groups, and optionally the available rate types for each group, applicable for a given jurisdiction. This API lets you filter tax types and rate types based on whether they may apply in a given jurisdiction and provides a description of each. If a company ID is provided, then only the tax types for which the company has nexus are shown. If custom content is included, then all available custom tax types are included in the result if the calling user has the appropriate subscription and the tax types are available in the jurisdiction's country.",
	},
	'definitions.listJurisdictionTypesByRateTypeTaxTypeMapping': {
		riskLevel: 'read',
		description:
			'Returns a list of all applicable jurisdiction types based on country, taxTypeId, taxSubTypeId, and rateTypeId',
	},
	'definitions.listJurisdictions': {
		riskLevel: 'read',
		description:
			"Returns a list of all Avalara-supported taxing jurisdictions. This API allows you to examine all Avalara-supported jurisdictions. You can filter your search by supplying SQL-like query for fetching only the ones you concerned about. For example: effectiveDate > '2016-01-01' The rate, salesRate, and useRate fields are not available on the JurisdictionModels returned by this API.",
	},
	'definitions.listJurisdictionsByAddress': {
		riskLevel: 'read',
		description:
			'Returns a list of all Avalara-supported taxing jurisdictions that apply to this address. This API allows you to identify which jurisdictions are nearby a specific address according to the best available geocoding information. It is intended to allow you to create a "Jurisdiction Override", which allows an address to be configured as belonging to a nearby jurisdiction in AvaTax. You can widen the search by supplying the optional `radius` parameter (in miles). Supported values are 5 (default), 10, 20, 30, and 40. If the desired tax region is not found at 5 miles, retry with a larger radius.',
	},
	'definitions.listJurisdictionsByRateTypeTaxTypeMapping': {
		riskLevel: 'read',
		description:
			"Returns a list of all Avalara-supported taxing jurisdictions filtered by taxTypeId, taxSubTypeId, country, and rateTypeId. You can optionally pass region as a query parameter to retrieve jurisdictions that are under that region. This API allows you to examine all Avalara-supported jurisdictions. You can filter your search by supplying SQL-like query for fetching only the ones you concerned about. For example: effectiveDate > '2016-01-01' The jurisdictionType, effectiveDate, and endDate are filterable fields available on the JurisdictionRateTypeTaxTypeMappingModels returned by this API.",
	},
	'definitions.listJurisdictionsHierarchy': {
		riskLevel: 'read',
		description:
			'Returns a list of all Avalara-supported taxing jurisdictions hirearchy. This API Lists the hierarchical relationship of jurisdictions for US states, identifying the cities and special taxing jurisdictions (STJs) for a given county within a state. The rate, salesRate, and useRate fields are not available on the JurisdictionHirearchyModels returned by this API.',
	},
	'definitions.listLocationQuestionsByAddress': {
		riskLevel: 'read',
		description:
			'Returns the list of additional questions you must answer when declaring a location in certain taxing jurisdictions. Some tax jurisdictions require that you register or provide additional information to configure each physical place where your company does business. This information is not usually required in order to calculate tax correctly, but is almost always required to file your tax correctly. You can call this API call for any address and obtain information about what questions must be answered in order to properly file tax in that location.',
	},
	'definitions.listMarketplaceLocations': {
		riskLevel: 'read',
		description: 'Retrieves the list of suggested locations for a marketplace.',
	},
	'definitions.listNexus': {
		riskLevel: 'read',
		description:
			'Returns the full list of all Avalara-supported nexus for all countries and regions. This API is intended to be useful if your user interface needs to display a selectable list of nexus. The `localNexusTypeId` field can be null. Treat null as `Selected`, the same as the Tax Calculation Service does.',
	},
	'definitions.listNexusByAddress': {
		riskLevel: 'read',
		description:
			"Returns a list of all Avalara-supported taxing jurisdictions that apply to this address. This API allows you to identify which tax authorities apply to a physical location, salesperson address, or point of sale. In general, it is usually expected that a company will declare nexus in all the jurisdictions that apply to each physical address where the company does business. The results of this API call can be passed to the 'Create Nexus' API call to declare nexus for this address.",
	},
	'definitions.listNexusByCountry': {
		riskLevel: 'read',
		description:
			'Returns all Avalara-supported nexus for the specified country. This API is intended to be useful if your user interface needs to display a selectable list of nexus filtered by country. The `localNexusTypeId` field can be null. Treat null as `Selected`, the same as the Tax Calculation Service does.',
	},
	'definitions.listNexusByCountryAndRegion': {
		riskLevel: 'read',
		description:
			'Returns all Avalara-supported nexus for the specified country and region. This API is intended to be useful if your user interface needs to display a selectable list of nexus filtered by country and region. The `localNexusTypeId` field can be null. Treat null as `Selected`, the same as the Tax Calculation Service does.',
	},
	'definitions.listNexusByFormCode': {
		riskLevel: 'read',
		description:
			'Retrieves a list of nexus related to a tax form. The concept of `Nexus` indicates a place where your company has sufficient physical presence and is obligated to collect and remit transaction-based taxes. When defining companies in AvaTax, you must declare nexus for your company in order to correctly calculate tax in all jurisdictions affected by your transactions. This API is intended to provide useful information when examining a tax form. If you are about to begin filing a tax form, you may want to know whether you have declared nexus in all the jurisdictions related to that tax form in order to better understand how the form will be filled out.',
	},
	'definitions.listNexusByTaxTypeGroup': {
		riskLevel: 'read',
		description:
			'Returns all Avalara-supported nexus for the specified specified tax type group. This API is intended to be useful if your user interface needs to display a selectable list of nexus filtered by tax type group. The `localNexusTypeId` field can be null. Treat null as `Selected`, the same as the Tax Calculation Service does.',
	},
	'definitions.listNexusTaxTypeGroups': {
		riskLevel: 'read',
		description:
			'Returns the full list of Avalara-supported nexus tax type groups This API is intended to be useful to identify all the different tax sub-types.',
	},
	'definitions.listNoticeCustomerFundingOptions': {
		riskLevel: 'read',
		description:
			'Returns the full list of Avalara-supported tax notice customer funding options. This API is intended to be useful to identify all the different notice customer funding options that can be used in notices.',
	},
	'definitions.listNoticeCustomerTypes': {
		riskLevel: 'read',
		description:
			'Returns the full list of Avalara-supported tax notice customer types. This API is intended to be useful to identify all the different notice customer types.',
	},
	'definitions.listNoticeFilingtypes': {
		riskLevel: 'read',
		description:
			'Returns the full list of Avalara-supported tax notice filing types. This API is intended to be useful to identify all the different notice filing types that can be used in notices.',
	},
	'definitions.listNoticePriorities': {
		riskLevel: 'read',
		description:
			'Returns the full list of Avalara-supported tax notice priorities. This API is intended to be useful to identify all the different notice priorities that can be used in notices.',
	},
	'definitions.listNoticeReasons': {
		riskLevel: 'read',
		description:
			'Returns the full list of Avalara-supported tax notice reasons. This API is intended to be useful to identify all the different tax notice reasons.',
	},
	'definitions.listNoticeResponsibilities': {
		riskLevel: 'read',
		description:
			'Returns the full list of Avalara-supported tax notice responsibility ids This API is intended to be useful to identify all the different tax notice responsibilities.',
	},
	'definitions.listNoticeRootCauses': {
		riskLevel: 'read',
		description:
			'Returns the full list of Avalara-supported tax notice root causes This API is intended to be useful to identify all the different tax notice root causes.',
	},
	'definitions.listNoticeStatuses': {
		riskLevel: 'read',
		description:
			'Returns the full list of Avalara-supported tax notice statuses. This API is intended to be useful to identify all the different tax notice statuses.',
	},
	'definitions.listNoticeTypes': {
		riskLevel: 'read',
		description:
			'Returns the full list of Avalara-supported tax notice types. This API is intended to be useful to identify all the different notice types that can be used in notices.',
	},
	'definitions.listParameters': {
		riskLevel: 'read',
		description:
			"Returns the full list of Avalara-supported extra parameters for the 'Create Transaction' API call. This list of parameters is available for use when configuring your transaction. Some parameters are only available for use if you have subscribed to certain features of AvaTax.",
	},
	'definitions.listParametersByAccount': {
		riskLevel: 'read',
		description:
			'Returns the list of Avalara-supported parameters based on account subscriptions.',
	},
	'definitions.listParametersByItem': {
		riskLevel: 'read',
		description:
			"Returns the list of parameters based on the company's service types and the item code. Ignores nexus if a service type is configured in the 'IgnoreNexusForServiceTypes' configuration section. Ignores nexus for the AvaAlcohol service type.",
	},
	'definitions.listParametersUsage': {
		riskLevel: 'read',
		description:
			"Returns the full list of Avalara-supported usage of extra parameters for the 'Create Transaction' API call. This list of parameters is available for use when configuring your transaction. Some parameters are only available for use if you have subscribed to certain features of AvaTax.",
	},
	'definitions.listPermissions': {
		riskLevel: 'read',
		description:
			'Returns the full list of Avalara-supported permission types. This API is intended to be useful to identify the capabilities of a particular user logon.',
	},
	'definitions.listPostalCodes': {
		riskLevel: 'read',
		description: 'Retrieves the list of Avalara-supported postal codes.',
	},
	'definitions.listPreferredPrograms': {
		riskLevel: 'read',
		description:
			'List all preferred customs duty programs recognized by AvaTax. A customs duty program is an optional program you can use to obtain favorable treatment from customs and duty agents. An example of a preferred program is NAFTA, which provides preferential rates for products being shipped from neighboring countries. To select a preferred program for calculating customs and duty rates, call this API to find the appropriate code for your preferred program. Next, set the parameter `AvaTax.LC.PreferredProgram` in your `transactions.create` call to the code of the program.',
	},
	'definitions.listProductClassificationSystems': {
		riskLevel: 'read',
		description:
			'List all available product classification systems. Tax authorities use product classification systems as a way to identify products and associate them with a tax rate. More than one tax authority might use the same product classification system, but they might charge different tax rates for products.',
	},
	'definitions.listProductClassificationSystemsByCompany': {
		riskLevel: 'read',
		description:
			'Lists all product classification systems available to a company based on its nexus. Tax authorities use product classification systems as a way to identify products and associate them with a tax rate. More than one tax authority might use the same product classification system, but they might charge different tax rates for products.',
	},
	'definitions.listRateTypesByCountry': {
		riskLevel: 'read',
		description:
			'Returns the full list of Avalara-supported rate type file types This API is intended to be useful to identify all the different rate types.',
	},
	'definitions.listRateTypesByCountryTaxTypeTaxSubType': {
		riskLevel: 'read',
		description:
			'Returns the list of Avalara-supported rate type file types This API is intended to be useful to identify all the different rate types.',
	},
	'definitions.listRegions': {
		riskLevel: 'read',
		description:
			'Returns a list of all ISO 3166 region codes and their US English friendly names. This API is intended to be useful when presenting a dropdown box in your website to allow customers to select a region within the country for a shipping addresses.',
	},
	'definitions.listRegionsByCountry': {
		riskLevel: 'read',
		description:
			'Returns a list of all ISO 3166 region codes for a specific country code, and their US English friendly names. This API is intended to be useful when presenting a dropdown box in your website to allow customers to select a region within the country for a shipping addresses.',
	},
	'definitions.listRegionsByCountryAndTaxTypeAndTaxSubTypeAndRateType': {
		riskLevel: 'read',
		description:
			'Returns a list of all ISO 3166 region codes for a specific country code and their US English friendly names. This API is intended to be used as a way to provide a dropdown box in your website to allow customers to select a region within the country for shipping addresses.',
	},
	'definitions.listReturnsParametersUsage': {
		riskLevel: 'read',
		description:
			'Returns the full list of Avalara-supported usage of extra parameters for the returns. This list of parameters is available for use with Returns. Some parameters are only available for use if you have subscribed to certain features of AvaTax.',
	},
	'definitions.listSecurityRoles': {
		riskLevel: 'read',
		description:
			'Returns the full list of Avalara-supported permission types. This API is intended to be useful when designing a user interface for selecting the security role of a user account. Some security roles are restricted for Avalara internal use.',
	},
	'definitions.listSubscriptionTypes': {
		riskLevel: 'read',
		description:
			"Returns the full list of Avalara-supported subscription types. This API is intended to be useful for identifying which features you have added to your account. You may always contact Avalara's sales department for information on available products or services. You cannot change your subscriptions directly through the API.",
	},
	'definitions.listTags': {
		riskLevel: 'read',
		description: 'Retrieves the list of suggested locations for a marketplace.',
	},
	'definitions.listTaxAuthorities': {
		riskLevel: 'read',
		description:
			'Returns the full list of Avalara-supported tax authorities. This API is intended to be useful to identify all the different authorities that receive tax.',
	},
	'definitions.listTaxAuthorityForms': {
		riskLevel: 'read',
		description:
			"Returns the full list of Avalara-supported forms for each tax authority. This list represents tax forms that Avalara recognizes. Customers who subscribe to Avalara Managed Returns Service can request these forms to be filed automatically based on the customer's AvaTax data.",
	},
	'definitions.listTaxAuthorityTypes': {
		riskLevel: 'read',
		description:
			'Returns the full list of Avalara-supported tax authority types. This API is intended to be useful to identify all the different authority types.',
	},
	'definitions.listTaxCodeTypes': {
		riskLevel: 'read',
		description:
			"Returns the full list of recognized tax code types. A 'Tax Code Type' represents a broad category of tax codes, and is less detailed than a single TaxCode. This API is intended to be useful for broadly searching for tax codes by tax code type.",
	},
	'definitions.listTaxCodes': {
		riskLevel: 'read',
		description:
			"Retrieves the list of Avalara-supported system tax codes. A 'TaxCode' represents a uniquely identified type of product, good, or service. Avalara supports correct tax rates and taxability rules for all TaxCodes in all supported jurisdictions. If you identify your products by tax code in your 'Create Transaction' API calls, Avalara will correctly calculate tax rates and taxability rules for this product in all supported jurisdictions.",
	},
	'definitions.listTaxForms': {
		riskLevel: 'read',
		description:
			'Returns the full list of Avalara-supported Tax Forms This API is intended to be useful to identify all the different Tax Forms',
	},
	'definitions.listTaxSubTypes': {
		riskLevel: 'read',
		description:
			'Returns the full list of Avalara-supported tax sub-types This API is intended to be useful to identify all the different tax sub-types.',
	},
	'definitions.listTaxSubTypesByCountryAndTaxType': {
		riskLevel: 'read',
		description:
			'Returns the full list of Avalara-supported tax sub-types This API is intended to be useful to identify all the different tax sub-types for given country and TaxType.',
	},
	'definitions.listTaxSubTypesByJurisdictionAndRegion': {
		riskLevel: 'read',
		description:
			'Returns the full list of Avalara-supported tax sub-types by jurisdiction and region This API is intended to be useful to identify all the different tax sub-types.',
	},
	'definitions.listTaxTypeGroups': {
		riskLevel: 'read',
		description:
			'Returns the full list of Avalara-supported tax type groups This API is intended to be useful to identify all the different tax type groups.',
	},
	'definitions.listTaxTypesByNexusAndCountry': {
		riskLevel: 'read',
		description:
			'Retrieves the list of applicable TaxTypes based on Nexus of the company.',
	},
	'definitions.listUnitOfBasisByCountryAndTaxTypeAndTaxSubTypeAndRateType': {
		riskLevel: 'read',
		description: 'Retrieves the list of applicable UnitOfBasis',
	},
	'definitions.listUnitOfMeasurement': {
		riskLevel: 'read',
		description:
			'List all units of measurement systems defined by Avalara. A unit of measurement system is a method of measuring a quantity, such as distance, mass, or others.',
	},
	'distanceThresholds.create': {
		riskLevel: 'destructive',
		description:
			'Create one or more DistanceThreshold objects for this company. A company-distance-threshold model indicates the distance between a company and the taxing borders of various countries. Distance thresholds are necessary to correctly calculate some value-added taxes. Needs approval: AvaTax uses distance thresholds to calculate some value-added taxes on every future cross-border sale.',
	},
	'distanceThresholds.delete': {
		riskLevel: 'destructive',
		description:
			'Marks the DistanceThreshold object identified by this URL as deleted. A company-distance-threshold model indicates the distance between a company and the taxing borders of various countries. Distance thresholds are necessary to correctly calculate some value-added taxes.',
	},
	'distanceThresholds.get': {
		riskLevel: 'read',
		description:
			'Retrieves a single DistanceThreshold object defined by this URL. A company-distance-threshold model indicates the distance between a company and the taxing borders of various countries. Distance thresholds are necessary to correctly calculate some value-added taxes.',
	},
	'distanceThresholds.list': {
		riskLevel: 'read',
		description:
			'Lists all DistanceThreshold objects that belong to this company. A company-distance-threshold model indicates the distance between a company and the taxing borders of various countries. Distance thresholds are necessary to correctly calculate some value-added taxes.',
	},
	'distanceThresholds.listAll': {
		riskLevel: 'read',
		description:
			'Lists all DistanceThreshold objects that belong to this account. A company-distance-threshold model indicates the distance between a company and the taxing borders of various countries. Distance thresholds are necessary to correctly calculate some value-added taxes.',
	},
	'distanceThresholds.update': {
		riskLevel: 'destructive',
		description:
			"Replace the existing DistanceThreshold object at this URL with an updated object. A company-distance-threshold model indicates the distance between a company and the taxing borders of various countries. Distance thresholds are necessary to correctly calculate some value-added taxes. All data from the existing object will be replaced with data in the object you PUT. To set a field's value to null, you may either set its value to null or omit that field from the object you post. Needs approval: AvaTax uses distance thresholds to calculate some value-added taxes on every future cross-border sale. Needs approval: AvaTax replaces the whole record with what you send, so a field left out is cleared. Read the record first and send it back with your changes.",
	},
	'domainVerifications.create': {
		riskLevel: 'write',
		description: 'Create Domain control verification.',
	},
	'domainVerifications.get': {
		riskLevel: 'read',
		description:
			'Get domain control verification by domainControlVerificationId.',
	},
	'domainVerifications.list': {
		riskLevel: 'read',
		description:
			'Get domain control verifications by logged in user/domain name.',
	},
	'ecoNexusThresholds.list': {
		riskLevel: 'read',
		description:
			"Retrieve the economic nexus threshold status for each US region in which activity has been evaluated for this company. Each entry in `states` describes the measurement window used, the sales and transaction thresholds that apply to that region, the company's totals for the window, and whether the threshold has been met. Threshold statuses are evaluated on a recurring schedule rather than at request time. Use `lastRefreshedAt` to determine how current the returned data is; when it is absent from the response, the age of the data is not known. When the optional `region` query parameter is provided, only the matching region is included in `states`.",
	},
	'eventNotifications.delete': {
		riskLevel: 'destructive',
		description:
			'Delete company event notifications. Needs one of these Avalara subscriptions: ECMPro, ECMPremium.',
	},
	'eventNotifications.deleteCommunications': {
		riskLevel: 'destructive',
		description:
			'Delete AFC event notifications. Needs one of these Avalara subscriptions: ECMPremiumComms, ECMProComms.',
	},
	'eventNotifications.list': {
		riskLevel: 'read',
		description:
			'Retrieve company event notifications. Needs one of these Avalara subscriptions: ECMPro, ECMPremium.',
	},
	'eventNotifications.listCommunications': {
		riskLevel: 'read',
		description:
			'Retrieve AFC event notifications. Needs one of these Avalara subscriptions: ECMPremiumComms, ECMProComms.',
	},
	'exchangeRateProviderConfigs.create': {
		riskLevel: 'destructive',
		description:
			'Create an ExchangeRateProviderConfig object for this company. Name the feed with `providerCode` and `frequency`; both must match a pair from `definitions.listExchangeRateProviderDefinitions`. The server derives `currencyCode`. Customer configuration is currently supported for Switzerland (`countryCode: CH`) using provider `SNB` to select between `Daily` and `Monthly` publishing frequencies. `effDate` must be today or a future date (UTC). If `endDate` is omitted, it defaults to `9999-12-31`. System defaults are read-only. Overlapping date ranges for the same currency and country return 400. Needs approval: the exchange rates it sets are used in future tax calculations.',
	},
	'exchangeRateProviderConfigs.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes the ExchangeRateProviderConfig object identified by this URL. This operation permanently removes a future configuration record. Deletion is permitted only when the configuration has not yet taken effect (`effDate` is strictly after today). Active, currently effective, or historical configurations cannot be deleted because they may have been referenced during transaction calculation. To end an active configuration, use `PUT` to update the `endDate` instead. Currently, this operation applies only to customer configurations for Switzerland (`CH`) using provider `SNB`. System defaults are read-only.',
	},
	'exchangeRateProviderConfigs.get': {
		riskLevel: 'read',
		description:
			'Retrieves a single ExchangeRateProviderConfig object defined by this URL. This endpoint returns only a configuration owned by the company in the URL. Inherited system defaults are available through the company List endpoint. An exchange rate provider configuration selects which Exchange Rate Service provider feed and refresh frequency a company uses when converting a given currency, optionally narrowed to a country.',
	},
	'exchangeRateProviderConfigs.list': {
		riskLevel: 'read',
		description:
			'Lists ExchangeRateProviderConfig objects that apply to this company. The company-scoped list answers "what applies to me": it returns this company\'s configurations together with inherited system defaults. Expired rows (`endDate` before today) are omitted. Future-dated customer rows are kept. A customer configuration replaces an inherited system default with the same currency and country. Inherited system defaults are read-only. The `isConfigurable` value indicates whether a customer configuration may be created for that country and provider; when it is false or null, an override is not permitted. Transaction-time provider resolution is handled separately by the tax engine.',
	},
	'exchangeRateProviderConfigs.update': {
		riskLevel: 'destructive',
		description:
			'Updates the ExchangeRateProviderConfig object at this URL. Only `endDate` may be changed on an existing row. `countryCode`, `effDate`, `providerCode` and `frequency` are immutable once created — end-date the row and create a new one to change any of them — and a PUT must restate them to match the stored row. `endDate` is required and must be today or a future date (UTC). An `endDate` change that creates an overlapping effective date range for the same currency and country returns 400. Currently, this operation applies only to customer configurations for Switzerland (`CH`) using provider `SNB`. System defaults are read-only. Needs approval: the exchange rates it sets are used in future tax calculations.',
	},
	'firmClientLinkages.approve': {
		riskLevel: 'destructive',
		description:
			'This API enables the account admin of a client account to approve linkage request by a firm.',
	},
	'firmClientLinkages.get': {
		riskLevel: 'read',
		description:
			'This API enables the firm admins/firm users to request the linkage of a firm account and a client account.',
	},
	'firmClientLinkages.list': {
		riskLevel: 'read',
		description:
			'This API enables the firm or account users to request the associated linkages to the account.',
	},
	'firmClientLinkages.reject': {
		riskLevel: 'destructive',
		description:
			'This API enables the account admin of a client account to reject linkage request by a firm.',
	},
	'firmClientLinkages.revoke': {
		riskLevel: 'destructive',
		description:
			'This API enables the account admin of a client account to revoke a previously approved linkage request by a firm.',
	},
	'formTypeMappings.resolveTask': {
		riskLevel: 'read',
		description:
			'Resolves a form type to an extraction task identifier. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.',
	},
	'fundingRequests.get': {
		riskLevel: 'read',
		description:
			'Companies that use the Avalara Managed Returns or the SST Certified Service Provider services are required to setup their funding configuration before Avalara can begin filing tax returns on their behalf. Funding configuration for each company is set up by submitting a funding setup request, which can be sent either via email or via an embedded HTML widget. When the funding configuration is submitted to Avalara, it will be reviewed by treasury team members before approval. This API checks the status on an existing funding request. This API requires a subscription to Avalara Managed Returns or SST Certified Service Provider. Avalara makes it available by invitation only. Needs one of these Avalara subscriptions: Mrs, MRSComplianceManager, AvaTaxCsp, ARA, ARAManaged.',
	},
	'fundingRequests.getWidget': {
		riskLevel: 'destructive',
		description:
			"Companies that use the Avalara Managed Returns or the SST Certified Service Provider services are required to setup their funding configuration before Avalara can begin filing tax returns on their behalf. Funding configuration for each company is set up by submitting a funding setup request, which can be sent either via email or via an embedded HTML widget. When the funding configuration is submitted to Avalara, it will be reviewed by treasury team members before approval. This API returns back the actual javascript code to insert into your application to render the JavaScript funding setup widget inline. Avalara makes it available by invitation only. Needs one of these Avalara subscriptions: Mrs, MRSComplianceManager, AvaTaxCsp, ARA, ARAManaged. The answer is the JavaScript of a funding setup widget: whoever loads it can submit the company's bank funding details, so the call needs approval.",
	},
	'glAccounts.bulkUpload': {
		riskLevel: 'write',
		description:
			'Allows a bulk upload of GL accounts for the specified company. Use the companyid path parameter to identify the company for which the GL accounts should be uploaded.',
	},
	'glAccounts.create': {
		riskLevel: 'write',
		description:
			'Creates one or more new GL account objects attached to this company. A GL account is a general ledger account that can be passed to transactions at the line level to apply the multiple rules of the transactions, including exemptions, allocations, etc. to a specific general ledger.',
	},
	'glAccounts.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes the GL account associated with the specified `glaccountid` and `companyid`',
	},
	'glAccounts.get': {
		riskLevel: 'read',
		description:
			'Retrieve details of a single GL account identified by its `glaccountid` and `companyid`',
	},
	'glAccounts.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of GL accounts attached to this company. You can apply filters to retrieve specific records.',
	},
	'glAccounts.update': {
		riskLevel: 'write',
		description:
			'Updates a single GL account owned by the company. Use the glaccountid path parameter to identify the GL account to update.',
	},
	'globalCompliance.getTaxRegion': {
		riskLevel: 'read',
		description:
			'This API is restricted to compliance, tech support, and firm-level users. Data is sourced from the AvaTaxGlobal database. Needs one of these Avalara subscriptions: Mrs, MRSComplianceManager, AvaTaxCsp, ARA, ARAManaged.',
	},
	'globalCompliance.listStateConfigs': {
		riskLevel: 'read',
		description:
			'This API is restricted to compliance, tech support, and firm-level users. Data is sourced from the AvaTaxGlobal database. Needs one of these Avalara subscriptions: Mrs, MRSComplianceManager, AvaTaxCsp, ARA, ARAManaged.',
	},
	'globalCompliance.listTaxRates': {
		riskLevel: 'read',
		description:
			'This API is restricted to compliance, tech support, and firm-level users. Data is sourced from the AvaTaxGlobal database. Needs one of these Avalara subscriptions: Mrs, MRSComplianceManager, AvaTaxCsp, ARA, ARAManaged.',
	},
	'globalCompliance.listTaxRegionJurisdictions': {
		riskLevel: 'read',
		description:
			'This API is restricted to compliance, tech support, and firm-level users. Data is sourced from the AvaTaxGlobal database. Needs one of these Avalara subscriptions: Mrs, MRSComplianceManager, AvaTaxCsp, ARA, ARAManaged.',
	},
	'globalCompliance.listTaxRegions': {
		riskLevel: 'read',
		description:
			'This API is restricted to compliance, tech support, and firm-level users. Data is sourced from the AvaTaxGlobal database. Needs one of these Avalara subscriptions: Mrs, MRSComplianceManager, AvaTaxCsp, ARA, ARAManaged.',
	},
	'itemSyncRegistrations.create': {
		riskLevel: 'destructive',
		description:
			'Creates a webhook registration for the specified company. The registration defines a connector, callback URL, registration type, and subscribed events. The customer must pass the connector name in `connectorName`; this value is also used as the OAuth scope for the registration.',
	},
	'itemSyncRegistrations.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes the webhook registration identified by the specified registration ID for the given company.',
	},
	'itemSyncRegistrations.get': {
		riskLevel: 'read',
		description:
			'Returns the webhook registration identified by the specified registration ID for the given company.',
	},
	'itemSyncRegistrations.list': {
		riskLevel: 'read',
		description: 'Returns all webhook registrations for the specified company.',
	},
	'itemSyncRegistrations.update': {
		riskLevel: 'destructive',
		description:
			'Updates the webhook registration with the provided fields. Only the fields included in the request body are updated.',
	},
	'items.aiSearch': {
		riskLevel: 'read',
		description:
			'Parse natural language queries into structured API filters. This endpoint forwards the query to NLQ (Natural Language Query) service for interpretation and returns only the intent and structured filters. Example queries: - "give me items created in last 1 week which are having status complete" - "show me all items with item code CERMUG" - "find items containing \'mug\' in description" Response format: { "intent": "GET", "filters": { "createdDate": { "value": "from: 2025-09-12 to: 2025-09-19" }, "itemStatus": { "value": ["Complete"] } } } Raw NLQ responses are logged for debugging purposes.',
	},
	'items.batchDeleteClassifications': {
		riskLevel: 'destructive',
		description:
			'Delete all the classifications for a given item. A classification is the code for a product in a particular tax system. Classifications enable an item to be used in multiple tax systems which may have different tax rates for a product. When an item is used in a transaction, the applicable classification will be used to determine the appropriate tax rate.',
	},
	'items.batchDeleteCustomParameters': {
		riskLevel: 'destructive',
		description:
			"Delete all the custom parameters for a given item. Custom parameters provide extra information about an item that can be used for various business purposes. These parameters are stored as key-value pairs where the parameter name is the key and the value is the corresponding data. Custom parameters can be used to store custom attributes, metadata, or any other supplementary information that doesn't fit into the standard item fields.",
	},
	'items.batchDeleteParameters': {
		riskLevel: 'destructive',
		description:
			'Delete all the parameters for a given item. Some items can be taxed differently depending on the properties of that item, such as the item grade or by a particular measurement of that item. In AvaTax, these tax-affecting properties are called "parameters". A parameter added to an item will be used by default in tax calculation but will not show on the transaction line referencing the item . A parameter specified on a transaction line will override an item parameter if they share the same parameter name.',
	},
	'items.bulkUpload': {
		riskLevel: 'write',
		description:
			'Create/Update one or more item objects attached to this company. Recommended number of items to create/update in a single call is upto 100. Currently, the maximum number of items that can be created/updated in a single call is 500 (This limit is subject to change). Items are a way of separating your tax calculation process from your tax configuration details. If you choose, you can provide `itemCode` values for each `transactions.create` API call rather than specifying tax codes, parameters, descriptions, and other data fields. AvaTax will automatically look up each `itemCode` and apply the correct tax codes and parameters from the item table instead.',
	},
	'items.create': {
		riskLevel: 'write',
		description:
			'Creates one or more new item objects attached to this company. Recommended number of items to create in a single call is upto 50. Currently, the maximum number of items that can be created in a single call is 500 (This limit is subject to change). Items are a way of separating your tax calculation process from your tax configuration details. If you choose, you can provide `itemCode` values for each `transactions.create` API call rather than specifying tax codes, parameters, descriptions, and other data fields. AvaTax will automatically look up each `itemCode` and apply the correct tax codes and parameters from the item table instead.',
	},
	'items.createClassifications': {
		riskLevel: 'write',
		description:
			'Add classifications to an item. A classification is the code for a product in a particular tax system. Classifications enable an item to be used in multiple tax systems which may have different tax rates for a product. When an item is used in a transaction, the applicable classification will be used to determine the appropriate tax rate. An item may only have one classification per tax system.',
	},
	'items.createCustomParameters': {
		riskLevel: 'write',
		description:
			"Add custom parameters to an item. Custom parameters provide extra information about an item that can be used for various business purposes. These parameters are stored as key-value pairs where the parameter name is the key and the value is the corresponding data. Custom parameters can be used to store custom attributes, metadata, or any other supplementary information that doesn't fit into the standard item fields.",
	},
	'items.createHsDutyDetail': {
		riskLevel: 'write',
		description: 'Save the HS Duty Detail for an item into the database.',
	},
	'items.createParameters': {
		riskLevel: 'write',
		description:
			'Add parameters to an item. Some items can be taxed differently depending on the properties of that item, such as the item grade or by a particular measurement of that item. In AvaTax, these tax-affecting properties are called "parameters". A parameter added to an item will be used by default in tax calculation but will not show on the transaction line referencing the item . A parameter specified on a transaction line will override an item parameter if they share the same parameter name.',
	},
	'items.createTags': {
		riskLevel: 'write',
		description:
			'Creates one or more new `Tag` objects attached to this Item. Item tags puts multiple labels for an item. So that item can be easily grouped by these tags.',
	},
	'items.createTaxCodeBatch': {
		riskLevel: 'destructive',
		description:
			'Creates a new batch for asynchronous tax code recommendations processing. The batch is processed asynchronously; check its status with the `items.getBatchTaxCodeRecommendations` endpoint. Recommendations (and data quality) are returned from that endpoint, not from this response. The `thinkingMode` query parameter applies to the whole batch and is fixed at batch-creation time. A batch created with `thinkingMode=high` can contain only one item. The `X-Avalara-Client` header is required for this API; a missing header returns 400 Bad Request. The maximum number of items that can be created in a single call is 2,000 (This limit is subject to change). Batches are automatically deleted after 1 day. Needs approval: it starts Avalara Item Classification work, which Avalara bills as a separate service.',
	},
	'items.createTaxCodeClassificationRequest': {
		riskLevel: 'destructive',
		description:
			'Creates a new tax code classification request. Avalara AvaTax system tax codes represent various goods and services classified by industry or consumer categories and major physical similarities. Taxability rules are associated with tax codes. Customers can map their Items to tax codes allowing them to take advantage of thousands of tax rules in the AvaTax engine resulting in accurate taxability determinations. Needs approval: it starts Avalara Item Classification work, which Avalara bills as a separate service.',
	},
	'items.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes the item object at this URL. Items are a way of separating your tax calculation process from your tax configuration details. If you choose, you can provide `itemCode` values for each `transactions.create` API call rather than specifying tax codes, parameters, descriptions, and other data fields. AvaTax will automatically look up each `itemCode` and apply the correct tax codes and parameters from the item table instead. This allows your `transactions.create` call to be as simple as possible, and your tax compliance team can manage your item catalog and adjust the tax behavior of items without having to modify your software.',
	},
	'items.deleteBatchTaxCodeRecommendations': {
		riskLevel: 'destructive',
		description:
			"Deletes the specified tax code recommendation batch. Returns '404 Not Found' if the batch is already deleted, does not exist, or belongs to a different company.",
	},
	'items.deleteCatalogue': {
		riskLevel: 'destructive',
		description:
			'Deletes the item object at this URL. Items are a way of separating your tax calculation process from your tax configuration details. Use this endpoint to delete an existing item with item code. Deleting an item will also delete the parameters, classifications, and product categories associated with that item.',
	},
	'items.deleteClassification': {
		riskLevel: 'destructive',
		description:
			'Delete a single item classification. A classification is the code for a product in a particular tax system. Classifications enable an item to be used in multiple tax systems which may have different tax rates for a product. When an item is used in a transaction, the applicable classification will be used to determine the appropriate tax rate.',
	},
	'items.deleteCustomParameter': {
		riskLevel: 'destructive',
		description:
			"Delete a single item custom parameter. Custom parameters provide extra information about an item that can be used for various business purposes. These parameters are stored as key-value pairs where the parameter name is the key and the value is the corresponding data. Custom parameters can be used to store custom attributes, metadata, or any other supplementary information that doesn't fit into the standard item fields.",
	},
	'items.deleteHsCodeClassificationStatus': {
		riskLevel: 'destructive',
		description:
			'Deletes HS Code classification status for the item by status id.',
	},
	'items.deleteHsDutyDetail': {
		riskLevel: 'destructive',
		description:
			'Delete HS Duty Detail for the CompanyId, ItemId and CountryOfImport.',
	},
	'items.deleteImage': {
		riskLevel: 'destructive',
		description:
			'Delete the image associated with an item. Permanently deletes both the image and its association with the specified item. This endpoint allows users to manage product visual representations by removing outdated or incorrect images, and cleaning up unused resources in the system. Once deleted, the image association cannot be recovered. To use the image again, it must be re-uploaded and re-linked with the item.',
	},
	'items.deleteParameter': {
		riskLevel: 'destructive',
		description:
			'Delete a single item parameter. Some items can be taxed differently depending on the properties of that item, such as the item grade or by a particular measurement of that item. In AvaTax, these tax-affecting properties are called "parameters". A parameter added to an item will be used by default in tax calculation but will not show on the transaction line referencing the item . A parameter specified on a transaction line will override an item parameter if they share the same parameter name.',
	},
	'items.deleteTag': {
		riskLevel: 'destructive',
		description:
			'Deletes the `Tag` object of an Item at this URL. Item tags puts multiple labels for an item. So that item can be easily grouped by these tags.',
	},
	'items.deleteTags': {
		riskLevel: 'destructive',
		description:
			'Deletes all `Tags` objects of an Item at this URL. Item tags puts multiple labels for an item. So that item can be easily grouped by these tags.',
	},
	'items.dismissHsCodeClassificationStatus': {
		riskLevel: 'write',
		description:
			'Dismiss the existing `Status` and `Details` of the ItemHSCodeClassificationStatus object at this URL with an updated object.',
	},
	'items.fetchHsDutyDetail': {
		riskLevel: 'read',
		description:
			'This endpoint does not save data. Use the `items.createHsDutyDetail` endpoint to save it.',
	},
	'items.get': {
		riskLevel: 'read',
		description:
			'Get the `Item` object identified by this URL. Items are a way of separating your tax calculation process from your tax configuration details. If you choose, you can provide `itemCode` values for each `transactions.create` API call rather than specifying tax codes, parameters, descriptions, and other data fields. AvaTax will automatically look up each `itemCode` and apply the correct tax codes and parameters from the item table instead. This allows your `transactions.create` call to be as simple as possible, and your tax compliance team can manage your item catalog and adjust the tax behavior of items without having to modify your software.',
	},
	'items.getBatchTaxCodeRecommendations': {
		riskLevel: 'read',
		description:
			"Retrieves the status of a tax code recommendation batch created with `items.createTaxCodeBatch`. When the batch status is `Completed`, the response also includes the tax code recommendations, and the data quality (`dqLabel` / `dqIssues`) of each item, for all items in the batch. For any other status only the status information is returned. Returns '404 Not Found' if the company or the batch does not exist, or the batch has been deleted. Batches are automatically deleted after 1 day.",
	},
	'items.getClassification': {
		riskLevel: 'read',
		description:
			'Retrieve a single item classification. A classification is the code for a product in a particular tax system. Classifications enable an item to be used in multiple tax systems which may have different tax rates for a product. When an item is used in a transaction, the applicable classification will be used to determine the appropriate tax rate.',
	},
	'items.getCustomParameter': {
		riskLevel: 'read',
		description:
			"Retrieve a single item custom parameter. Custom parameters provide extra information about an item that can be used for various business purposes. These parameters are stored as key-value pairs where the parameter name is the key and the value is the corresponding data. Custom parameters can be used to store custom attributes, metadata, or any other supplementary information that doesn't fit into the standard item fields.",
	},
	'items.getHsCodeClassificationSla': {
		riskLevel: 'read',
		description:
			'This endpoint returns the SLA details for HS code classification for the specified company. The response includes information about processing times, service commitments, and other relevant SLA terms.',
	},
	'items.getHsDutyDetail': {
		riskLevel: 'read',
		description:
			'Fetches the HS Duty Detail for the given CompanyId, ItemId and CountryOfImport.',
	},
	'items.getParameter': {
		riskLevel: 'read',
		description:
			'Retrieve a single item parameter. Some items can be taxed differently depending on the properties of that item, such as the item grade or by a particular measurement of that item. In AvaTax, these tax-affecting properties are called "parameters". A parameter added to an item will be used by default in tax calculation but will not show on the transaction line referencing the item . A parameter specified on a transaction line will override an item parameter if they share the same parameter name.',
	},
	'items.getPremiumClassification': {
		riskLevel: 'read',
		description:
			'Retrieves the premium classification for an ItemCode and SystemCode.',
	},
	'items.getProductImage': {
		riskLevel: 'destructive',
		description:
			"Get the image file for the specified image ID linked to the item. This endpoint allows users to retrieve and display product images in user interfaces or to verify the current image associated with a specific item. The answer's `imageUrl` is the image file's link, which may carry its own access signature, so the call needs approval.",
	},
	'items.getSyncTaxCodeRecommendations': {
		riskLevel: 'read',
		description:
			'Generates real-time tax code recommendations for provided item details. For callers that identify themselves via X-Avalara-Client: AVATAXUI, each item in the request must include itemId (the primary key of an existing item within this company); the recommendation is persisted against that item. For every other caller, itemId is optional and ignored — no data is stored and behavior is unchanged from before. The maximum number of items that can be processed in a single call is 50 (This limit is subject to change). The recommendation depth is controlled by the `thinkingMode` query parameter.',
	},
	'items.getTags': {
		riskLevel: 'read',
		description:
			'Get the `Tag` objects of an Item identified by this URL. Item tags puts multiple labels for an item. So that item can be easily grouped by these tags.',
	},
	'items.getTaxCodeRecommendations': {
		riskLevel: 'read',
		description:
			'Provides at least three tax-code recommendations for the given company ID and item ID',
	},
	'items.initiateHsCodeClassification': {
		riskLevel: 'destructive',
		description:
			'Create an HS code classification request. Needs approval: it starts Avalara Item Classification work, which Avalara bills as a separate service.',
	},
	'items.list': {
		riskLevel: 'read',
		description:
			'List all items defined for the current company. Items are a way of separating your tax calculation process from your tax configuration details. If you choose, you can provide `itemCode` values for each `transactions.create` API call rather than specifying tax codes, parameters, descriptions, and other data fields. AvaTax will automatically look up each `itemCode` and apply the correct tax codes and parameters from the item table instead. This allows your `transactions.create` call to be as simple as possible, and your tax compliance team can manage your item catalog and adjust the tax behavior of items without having to modify your software.',
	},
	'items.listAll': {
		riskLevel: 'read',
		description:
			'Get multiple item objects across all companies. Items are a way of separating your tax calculation process from your tax configuration details. If you choose, you can provide `itemCode` values for each `transactions.create` API call rather than specifying tax codes, parameters, descriptions, and other data fields. AvaTax will automatically look up each `itemCode` and apply the correct tax codes and parameters from the item table instead. This allows your `transactions.create` call to be as simple as possible, and your tax compliance team can manage your item catalog and adjust the tax behavior of items without having to modify your software.',
	},
	'items.listBySystemCode': {
		riskLevel: 'read',
		description:
			'Retrieve items based on System Code Items are a way of separating your tax calculation process from your tax configuration details. If you choose, you can provide `itemCode` values for each `transactions.create` API call rather than specifying tax codes, parameters, descriptions, and other data fields. AvaTax will automatically look up each `itemCode` and apply the correct tax codes and parameters from the item table instead. This allows your `transactions.create` call to be as simple as possible, and your tax compliance team can manage your item catalog and adjust the tax behavior of items without having to modify your software.',
	},
	'items.listByTag': {
		riskLevel: 'read',
		description:
			'Get multiple item objects associated with given tag. Items are a way of separating your tax calculation process from your tax configuration details. If you choose, you can provide `itemCode` values for each `transactions.create` API call rather than specifying tax codes, parameters, descriptions, and other data fields. AvaTax will automatically look up each `itemCode` and apply the correct tax codes and parameters from the item table instead. This allows your `transactions.create` call to be as simple as possible, and your tax compliance team can manage your item catalog and adjust the tax behavior of items without having to modify your software.',
	},
	'items.listClassifications': {
		riskLevel: 'read',
		description:
			'List classifications for an item. A classification is the code for a product in a particular tax system. Classifications enable an item to be used in multiple tax systems which may have different tax rates for a product. When an item is used in a transaction, the applicable classification will be used to determine the appropriate tax rate. Search for specific objects using the criteria in the `filter` classification; full documentation is available on Filtering in REST . Paginate your results using the `top`, `skip`, and `orderBy` classifications.',
	},
	'items.listCustomParameters': {
		riskLevel: 'read',
		description:
			"List custom parameters for an item. Custom parameters provide extra information about an item that can be used for various business purposes. These parameters are stored as key-value pairs where the parameter name is the key and the value is the corresponding data. Custom parameters can be used to store custom attributes, metadata, or any other supplementary information that doesn't fit into the standard item fields.",
	},
	'items.listImportRestrictions': {
		riskLevel: 'read',
		description:
			'Retrieve Restrictions for Item by CountryOfImport. This API will only return import restriction for the countryOfImport.',
	},
	'items.listParameters': {
		riskLevel: 'read',
		description:
			'List parameters for an item. Some items can be taxed differently depending on the properties of that item, such as the item grade or by a particular measurement of that item. In AvaTax, these tax-affecting properties are called "parameters". A parameter added to an item will be used by default in tax calculation but will not show on the transaction line referencing the item . A parameter specified on a transaction line will override an item parameter if they share the same parameter name.',
	},
	'items.listPremiumClassifications': {
		riskLevel: 'read',
		description:
			'Retrieve the premium classification for an Item based on its `itemCode` and `companyId`.',
	},
	'items.listRecommendedParameters': {
		riskLevel: 'read',
		description:
			"Returns the list of parameters based on the company's service types and the item code. Ignores nexus if a service type is configured in the 'IgnoreNexusForServiceTypes' configuration section. Ignores nexus for the AvaAlcohol service type.",
	},
	'items.patch': {
		riskLevel: 'write',
		description:
			'Update the existing item object at this URL with the specified patch changes. Items are a way of separating your tax calculation process from your tax configuration details. If you choose, you can provide `itemCode` values for each `transactions.create` API call rather than specifying tax codes, parameters, descriptions, and other data fields. AvaTax will automatically look up each `itemCode` and apply the correct tax codes and parameters from the item table instead. This allows your `transactions.create` call to be as simple as possible, and your tax compliance team can manage your item catalog and adjust the tax behavior of items without having to modify your software.',
	},
	'items.syncCatalogue': {
		riskLevel: 'write',
		description:
			'Creates/updates one or more item objects with additional properties and the AvaTax category attached to this company. Recommended number of items to create/update in a single call is upto 100. Currently, the maximum number of items that can be created/updated in a single call is 1000 (This limit is subject to change). Items are a way of separating your tax calculation process from your tax configuration details. Use this endpoint to create a new or update an existing item. This can be used to sync the items with Avalara. For example, an accounting software system can use this to sync all their items from an ERP with Avalara. Parameters and Classifications can be added with the Item.',
	},
	'items.update': {
		riskLevel: 'destructive',
		description:
			'Replace the existing `Item` object at this URL with an updated object. Items are a way of separating your tax calculation process from your tax configuration details. If you choose, you can provide `itemCode` values for each `transactions.create` API call rather than specifying tax codes, parameters, descriptions, and other data fields. AvaTax will automatically look up each `itemCode` and apply the correct tax codes and parameters from the item table instead. This allows your `transactions.create` call to be as simple as possible, and your tax compliance team can manage your item catalog and adjust the tax behavior of items without having to modify your software. Needs approval: AvaTax replaces the whole record with what you send, so a field left out is cleared. Read the record first and send it back with your changes, leaving out the fields AvaTax sets itself, which this input refuses: `createdDate`, `createdUserId`, `modifiedDate` and `modifiedUserId`.',
	},
	'items.updateClassification': {
		riskLevel: 'write',
		description:
			'Update an item classification. A classification is the code for a product in a particular tax system. Classifications enable an item to be used in multiple tax systems which may have different tax rates for a product. When an item is used in a transaction, the applicable classification will be used to determine the appropriate tax rate. An item may only have one classification per tax system.',
	},
	'items.updateCustomParameter': {
		riskLevel: 'write',
		description:
			"Update an item custom parameter. Custom parameters provide extra information about an item that can be used for various business purposes. These parameters are stored as key-value pairs where the parameter name is the key and the value is the corresponding data. Custom parameters can be used to store custom attributes, metadata, or any other supplementary information that doesn't fit into the standard item fields.",
	},
	'items.updateHsDutyDetail': {
		riskLevel: 'write',
		description: 'Update the HS Duty detail already saved in the database.',
	},
	'items.updateImage': {
		riskLevel: 'write',
		description:
			"This endpoint allows users to update the existing image associated with a specific item by uploading a new image file. The updated image serves as the item's visual representation and will be used for tax code recommendation purposes. Restrictions: - Supported formats: JPEG, GIF, PNG - Maximum file size: 10MB - Maximum file name length allowed: 200 characters",
	},
	'items.updateParameter': {
		riskLevel: 'write',
		description:
			'Update an item parameter. Some items can be taxed differently depending on the properties of that item, such as the item grade or by a particular measurement of that item. In AvaTax, these tax-affecting properties are called "parameters". A parameter added to an item will be used by default in tax calculation but will not show on the transaction line referencing the item . A parameter specified on a transaction line will override an item parameter if they share the same parameter name. Please provide all the countries parameter values as a valid two letter ISO-3166 country code. Refer to \'`definitions.listCountries`\' api to get valid country code for any country if needed.',
	},
	'items.uploadImage': {
		riskLevel: 'write',
		description:
			"This endpoint allows users to upload an image file for a specific item. The uploaded image serves as the item's visual representation and will be used for tax code recommendation purposes. Restrictions: - Supported formats: JPEG, GIF, PNG - Maximum file size: 10MB - Maximum file name length allowed: 200 characters",
	},
	'items.upsertClassifications': {
		riskLevel: 'write',
		description:
			'Add/update classifications to an item. A classification is the code for a product in a particular tax system. Classifications enable an item to be used in multiple tax systems that may have different tax rates for a product. When an item is used in a transaction, the applicable classification will be used to determine the appropriate tax rate. An item may only have one classification per tax system per country.',
	},
	'items.upsertCustomParameter': {
		riskLevel: 'write',
		description:
			"Add/update an item custom parameter. Custom parameters provide extra information about an item that can be used for various business purposes. These parameters are stored as key-value pairs where the parameter name is the key and the value is the corresponding data. Custom parameters can be used to store custom attributes, metadata, or any other supplementary information that doesn't fit into the standard item fields.",
	},
	'items.upsertParameter': {
		riskLevel: 'write',
		description:
			'Add/update an item parameter. Some items can be taxed differently depending on the properties of that item, such as the item grade or by a particular measurement of that item. In AvaTax, these tax-affecting properties are called "parameters". A parameter added to an item will be used by default in tax calculation but will not show on the transaction line referencing the item . A parameter specified on a transaction line will override an item parameter if they share the same parameter name. Please provide all the countries parameter values as a valid two letter ISO-3166 country code. Refer to \'`definitions.listCountries`\' api to get valid country code for any country if needed.',
	},
	'items.verifyHsCode': {
		riskLevel: 'read',
		description: 'Verify the HSCode to be valid/invalid.',
	},
	'jobs.create': {
		riskLevel: 'write',
		description:
			'Create a new job for a company. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.',
	},
	'jobs.createPhase': {
		riskLevel: 'write',
		description:
			'Create a new phase on a job. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.',
	},
	'jobs.createTask': {
		riskLevel: 'write',
		description:
			'Create a new task on a phase. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.',
	},
	'jobs.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a job. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.',
	},
	'jobs.deletePhase': {
		riskLevel: 'destructive',
		description:
			'Delete a phase from a job. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.',
	},
	'jobs.deleteTask': {
		riskLevel: 'destructive',
		description:
			'Delete a task from a phase. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.',
	},
	'jobs.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single job by its unique ID. A job represents construction or project work that exemption certificates can be associated with. Each job can contain one or more phases, and each phase can contain one or more tasks. You can use the `include` parameter to fetch the following additional objects for expansion: * phases - Retrieves the list of phases for this job. * tasks - Retrieves the list of tasks within each phase. Tasks are nested under phases, so requesting `tasks` will also expand `phases`. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.',
	},
	'jobs.list': {
		riskLevel: 'read',
		description:
			'List all jobs recorded by a company. A job represents construction or project work that exemption certificates can be associated with. Each job can contain one or more phases, and each phase can contain one or more tasks. You can use the `include` parameter to fetch the following additional objects for expansion: * phases - Retrieves the list of phases for each job. * tasks - Retrieves the list of tasks within each phase. Tasks are nested under phases, so requesting `tasks` will also expand `phases`. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.',
	},
	'jobs.update': {
		riskLevel: 'write',
		description:
			'Update an existing job. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.',
	},
	'jobs.updatePhase': {
		riskLevel: 'write',
		description:
			'Update an existing phase on a job. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.',
	},
	'jobs.updateTask': {
		riskLevel: 'write',
		description:
			'Update an existing task on a phase. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.',
	},
	'jurisdictionOverrides.create': {
		riskLevel: 'destructive',
		description:
			'Creates one or more jurisdiction override objects for this account. A Jurisdiction Override is a configuration setting that allows you to select the taxing jurisdiction for a specific address. If you encounter an address that is on the boundary between two different jurisdictions, you can choose to set up a jurisdiction override to switch this address to use different taxing jurisdictions. Needs approval: an override picks the taxing jurisdiction AvaTax uses for the address in every future calculation.',
	},
	'jurisdictionOverrides.delete': {
		riskLevel: 'destructive',
		description: 'Marks the item object at this URL as deleted.',
	},
	'jurisdictionOverrides.get': {
		riskLevel: 'read',
		description:
			'Get the item object identified by this URL. A Jurisdiction Override is a configuration setting that allows you to select the taxing jurisdiction for a specific address. If you encounter an address that is on the boundary between two different jurisdictions, you can choose to set up a jurisdiction override to switch this address to use different taxing jurisdictions.',
	},
	'jurisdictionOverrides.list': {
		riskLevel: 'read',
		description:
			'Get multiple jurisdiction override objects across all companies. A Jurisdiction Override is a configuration setting that allows you to select the taxing jurisdiction for a specific address. If you encounter an address that is on the boundary between two different jurisdictions, you can choose to set up a jurisdiction override to switch this address to use different taxing jurisdictions.',
	},
	'jurisdictionOverrides.listByAccount': {
		riskLevel: 'read',
		description:
			'List all jurisdiction override objects defined for this account. A Jurisdiction Override is a configuration setting that allows you to select the taxing jurisdiction for a specific address. If you encounter an address that is on the boundary between two different jurisdictions, you can choose to set up a jurisdiction override to switch this address to use different taxing jurisdictions.',
	},
	'jurisdictionOverrides.update': {
		riskLevel: 'destructive',
		description:
			'Replace the existing jurisdictionoverride object at this URL with an updated object. Needs approval: an override picks the taxing jurisdiction AvaTax uses for the address in every future calculation. Needs approval: AvaTax replaces the whole record with what you send, so a field left out is cleared. Read the record first and send it back with your changes, leaving out the fields AvaTax sets itself, which this input refuses: `country`, `createdDate`, `createdUserId`, `modifiedDate`, `modifiedUserId` and `boundaryLevel`.',
	},
	'locations.create': {
		riskLevel: 'write',
		description:
			'Create one or more new location objects attached to this company.',
	},
	'locations.createParameters': {
		riskLevel: 'destructive',
		description:
			'Add parameters to a location. Some locations can be taxed differently depending on the properties of that location. In AvaTax, these tax-affecting properties are called "parameters". A parameter added to a location will be used by default in tax calculation but will not show on the transaction line referencing the location. A parameter specified on a transaction line will override a location parameter if they share the same parameter name. To see available parameters for this location, call `/api/v2/definitions/parameters?filter=attributeType eq Company` Some parameters are only available for use if you have subscribed to specific AvaTax services. Needs approval: these are tax-affecting properties AvaTax uses by default in every future tax calculation for the record.',
	},
	'locations.delete': {
		riskLevel: 'destructive',
		description: 'Mark the location object at this URL as deleted.',
	},
	'locations.deleteParameter': {
		riskLevel: 'destructive',
		description:
			'Delete a single location parameter. Some locations can be taxed differently depending on the properties of that location. In AvaTax, these tax-affecting properties are called "parameters". A parameter added to a location will be used by default in tax calculation but will not show on the transaction line referencing the location. A parameter specified on a transaction line will override a location parameter if they share the same parameter name.',
	},
	'locations.get': {
		riskLevel: 'read',
		description:
			"Get the location object identified by this URL. An 'Location' represents a physical address where a company does business. Many taxing authorities require that you define a list of all locations where your company does business. These locations may require additional custom configuration or tax registration with these authorities. For more information on metadata requirements, see the '/api/v2/definitions/locationquestions' API. You may specify one or more of the following values in the `include` parameter to fetch additional nested data, using commas to separate multiple values: * LocationSettings * parameters",
	},
	'locations.getParameter': {
		riskLevel: 'read',
		description:
			'Retrieve a single location parameter. Some locations can be taxed differently depending on the properties of that location. In AvaTax, these tax-affecting properties are called "parameters". A parameter added to a location will be used by default in tax calculation but will not show on the transaction line referencing the location. A parameter specified on a transaction line will override a location parameter if they share the same parameter name.',
	},
	'locations.list': {
		riskLevel: 'read',
		description:
			"List all location objects defined for this company. An 'Location' represents a physical address where a company does business. Many taxing authorities require that you define a list of all locations where your company does business. These locations may require additional custom configuration or tax registration with these authorities. For more information on metadata requirements, see the '/api/v2/definitions/locationquestions' API. You may specify one or more of the following values in the `include` parameter to fetch additional nested data, using commas to separate multiple values: * LocationSettings * parameters",
	},
	'locations.listAll': {
		riskLevel: 'read',
		description:
			"Get multiple location objects across all companies. An 'Location' represents a physical address where a company does business. Many taxing authorities require that you define a list of all locations where your company does business. These locations may require additional custom configuration or tax registration with these authorities. For more information on metadata requirements, see the '/api/v2/definitions/locationquestions' API. You may specify one or more of the following values in the `include` parameter to fetch additional nested data, using commas to separate multiple values: * LocationSettings * parameters",
	},
	'locations.listParameters': {
		riskLevel: 'read',
		description:
			'List parameters for a location. Some locations can be taxed differently depending on the properties of that location. In AvaTax, these tax-affecting properties are called "parameters". A parameter added to a location will be used by default in tax calculation but will not show on the transaction line referencing the location. A parameter specified on a transaction line will override a location parameter if they share the same parameter name.',
	},
	'locations.update': {
		riskLevel: 'destructive',
		description:
			"Replace the existing location object at this URL with an updated object. All data from the existing object will be replaced with data in the object you PUT. To set a field's value to null, you may either set its value to null or omit that field from the object you post. Needs approval: AvaTax replaces the whole record with what you send, so a field left out is cleared. Read the record first and send it back with your changes, leaving out the fields AvaTax sets itself, which this input refuses: `lastTransactionDate`, `createdDate`, `createdUserId`, `modifiedDate`, `modifiedUserId` and `parameters`.",
	},
	'locations.updateParameter': {
		riskLevel: 'destructive',
		description:
			'Update a location parameter. Some locations can be taxed differently depending on the properties of that location. In AvaTax, these tax-affecting properties are called "parameters". A parameter added to a location will be used by default in tax calculation but will not show on the transaction line referencing the location. A parameter specified on a transaction line will override a location parameter if they share the same parameter name. Needs approval: these are tax-affecting properties AvaTax uses by default in every future tax calculation for the record.',
	},
	'locations.validate': {
		riskLevel: 'read',
		description:
			'Returns validation information for this location. This API call is intended to compare this location against the currently known taxing authority rules and regulations, and provide information about what additional work is required to completely setup this location.',
	},
	'multiDocument.adjust': {
		riskLevel: 'destructive',
		description:
			"Adjusts the current MultiDocument transaction uniquely identified by this URL. When you adjust a transaction, that transaction's status is recorded as `Adjusted`. Both the revisions will be available for retrieval based on their code and ID numbers. Only transactions in Committed status can be reported on a tax filing by Avalara's Managed Returns Service. Transactions that have been previously reported to a tax authority by Avalara Managed Returns are considered locked and are no longer available for adjustments. Needs one of these Avalara subscriptions: AvaTaxPro. Each call calculates tax, and Avalara counts it against the plan's yearly transaction volume (one call, any number of lines, is one transaction), estimates included.",
	},
	'multiDocument.audit': {
		riskLevel: 'read',
		description:
			'Retrieve audit information about a MultiDocument transaction stored in AvaTax. The audit API retrieves audit information related to a specific MultiDocument transaction. This audit information includes the following: * The `code` of the MultiDocument transaction * The `type` of the MultiDocument transaction * The server timestamp representing the exact server time when the transaction was created * The server duration - how long it took to process this transaction * Whether exact API call details were logged * A reconstructed API call showing what the original create call looked like Needs one of these Avalara subscriptions: AvaTaxPro.',
	},
	'multiDocument.commit': {
		riskLevel: 'destructive',
		description:
			'Marks a list of transactions by changing its status to `Committed`. Transactions that are committed are available to be reported to a tax authority by Avalara Managed Returns. Any changes made to a committed transaction will generate a transaction history. Needs one of these Avalara subscriptions: AvaTaxPro.',
	},
	'multiDocument.create': {
		riskLevel: 'destructive',
		description:
			"Records a new MultiDocument transaction in AvaTax. A traditional transaction requires exactly two parties: a seller and a buyer. MultiDocument transactions can involve a marketplace of vendors, each of which contributes some portion of the final transaction. Within a MultiDocument transaction, each individual buyer and seller pair are matched up and converted to a separate document. This separation of documents allows each seller to file their taxes separately. This API will report an error if you attempt to create a transaction when one already exists with the specified `code`. Needs one of these Avalara subscriptions: AvaTaxPro. Each call calculates tax, and Avalara counts it against the plan's yearly transaction volume (one call, any number of lines, is one transaction), estimates included.",
	},
	'multiDocument.get': {
		riskLevel: 'read',
		description:
			'Get the unique MultiDocument transaction identified by this URL. A traditional transaction requires exactly two parties: a seller and a buyer. MultiDocument transactions can involve a marketplace of vendors, each of which contributes some portion of the final transaction. Within a MultiDocument transaction, each individual buyer and seller pair are matched up and converted to a separate document. This separation of documents allows each seller to file their taxes separately. This endpoint retrieves the exact transaction identified by this ID number even if that transaction was later adjusted by using the `transactions.adjust` endpoint. Needs one of these Avalara subscriptions: AvaTaxPro.',
	},
	'multiDocument.getByCode': {
		riskLevel: 'read',
		description:
			'Get the current MultiDocument transaction identified by this URL. If this transaction was adjusted, the return value of this API will be the current transaction with this code. You may specify one or more of the following values in the `include` parameter to fetch additional nested data, using commas to separate multiple values: * Lines * Details (implies lines) * Summary (implies details) * Addresses * SummaryOnly (omit lines and details - reduces API response size) * LinesOnly (omit details - reduces API response size) Needs one of these Avalara subscriptions: AvaTaxPro.',
	},
	'multiDocument.list': {
		riskLevel: 'read',
		description:
			'List all MultiDocument transactions within this account. This endpoint is limited to returning 1,000 MultiDocument transactions at a time. To retrieve more than 1,000 MultiDocument transactions, please use the pagination features of the API. You may specify one or more of the following values in the `include` parameter to fetch additional nested data, using commas to separate multiple values: * Lines * Details (implies lines) * Summary (implies details) * Addresses * SummaryOnly (omit lines and details - reduces API response size) * LinesOnly (omit details - reduces API response size) Needs one of these Avalara subscriptions: AvaTaxPro.',
	},
	'multiDocument.refund': {
		riskLevel: 'destructive',
		description:
			"Create a refund for a MultiDocument transaction. A traditional transaction requires exactly two parties: a seller and a buyer. MultiDocument transactions can involve a marketplace of vendors, each of which contributes some portion of the final transaction. Within a MultiDocument transaction, each individual buyer and seller pair are matched up and converted to a separate document. This separation of documents allows each seller to file their taxes separately. The `transactions.refund` API allows you to quickly and easily create a `ReturnInvoice` representing a refund for a previously created `SalesInvoice` transaction. Needs one of these Avalara subscriptions: AvaTaxPro. Each call calculates tax, and Avalara counts it against the plan's yearly transaction volume (one call, any number of lines, is one transaction), estimates included.",
	},
	'multiDocument.verify': {
		riskLevel: 'write',
		description:
			'Verifies that the MultiDocument transaction uniquely identified by this URL matches certain expected values. If the transaction does not match these expected values, this API will return an error code indicating which value did not match. Needs one of these Avalara subscriptions: AvaTaxPro. It moves a `Saved` MultiDocument transaction to `Posted` when its amounts match; it is not only a check.',
	},
	'multiDocument.void': {
		riskLevel: 'destructive',
		description:
			"Voids the current transaction uniquely identified by this URL. When you void a transaction, that transaction's status is recorded as `DocVoided`. Transactions that have been previously reported to a tax authority by Avalara Managed Returns Service are considered `locked`, and they are no longer available to be voided. Needs one of these Avalara subscriptions: AvaTaxPro.",
	},
	'nexus.create': {
		riskLevel: 'destructive',
		description:
			'Creates one or more new nexus declarations attached to this company. The concept of Nexus indicates a place where your company is legally obligated to collect and remit transactional taxes. The legal requirements for nexus may vary per country and per jurisdiction; please seek advice from your accountant or lawyer prior to declaring nexus. To create a nexus declaration for your company, you must first call the Definitions API `definitions.listNexus` to obtain a list of Avalara-defined nexus. Once you have determined which nexus you wish to declare, you should customize only the user-selectable fields in this object. Needs approval: nexus decides where AvaTax charges tax on every future transaction ("a place where your company is legally obligated to collect and remit transactional taxes"; AvaTax asks you to seek advice from your accountant or lawyer before declaring it).',
	},
	'nexus.createParameters': {
		riskLevel: 'destructive',
		description:
			'Add parameters to the nexus. Some tax calculation and reporting are different depending on the properties of the nexus, such as isRemoteSeller. In AvaTax, these tax-affecting properties are called "parameters". A parameter added to a nexus will be used by default in tax calculation but will not show on the transaction line referencing the nexus. A parameter specified on a transaction line will override a nexus parameter if they share the same parameter name. To see available parameters for this item, call `/api/v2/definitions/parameters?filter=attributeType eq Nexus` Some parameters are only available for use if you have subscribed to specific AvaTax services. Needs approval: these are tax-affecting properties AvaTax uses by default in every future tax calculation for the record.',
	},
	'nexus.declareByAddress': {
		riskLevel: 'destructive',
		description:
			'This call is intended to simplify adding all applicable nexus to a company, for an address or addresses. Calling this API declares nexus for this company, for the list of addresses provided, for the date range provided. You may also use this API to extend effective date on an already-declared nexus. The concept of Nexus indicates a place where your company is legally obligated to collect and remit transactional taxes. The legal requirements for nexus may vary per country and per jurisdiction; please seek advice from your accountant or lawyer prior to declaring nexus. Needs approval: nexus decides where AvaTax charges tax on every future transaction ("a place where your company is legally obligated to collect and remit transactional taxes"; AvaTax asks you to seek advice from your accountant or lawyer before declaring it).',
	},
	'nexus.delete': {
		riskLevel: 'destructive',
		description:
			'Marks the existing nexus object at this URL as deleted. The concept of Nexus indicates a place where your company is legally obligated to collect and remit transactional taxes. The legal requirements for nexus may vary per country and per jurisdiction; please seek advice from your accountant or lawyer prior to declaring nexus. Please note that nexus changes may not take effect immediately and you should plan to update your nexus settings in advance of calculating tax for a location.',
	},
	'nexus.deleteParameter': {
		riskLevel: 'destructive',
		description:
			'Delete a single nexus parameter. Some tax calculation and reporting are different depending on the properties of the nexus, such as isRemoteSeller. In AvaTax, these tax-affecting properties are called "parameters". A parameter added to a nexus will be used by default in tax calculation but will not show on the transaction line referencing the nexus. A parameter specified on a transaction line will override a nexus parameter if they share the same parameter name.',
	},
	'nexus.deleteParameters': {
		riskLevel: 'destructive',
		description:
			'Delete all the parameters for a given nexus. Some tax calculation and reporting are different depending on the properties of the nexus, such as isRemoteSeller. In AvaTax, these tax-affecting properties are called "parameters". A parameter added to a nexus will be used by default in tax calculation but will not show on the transaction line referencing the nexus. A parameter specified on a transaction line will override a nexus parameter if they share the same parameter name.',
	},
	'nexus.get': {
		riskLevel: 'read',
		description:
			"Get the nexus object identified by this URL. The concept of Nexus indicates a place where your company is legally obligated to collect and remit transactional taxes. The legal requirements for nexus may vary per country and per jurisdiction; please seek advice from your accountant or lawyer prior to declaring nexus. You may specify one or more of the following values in the 'include' parameter to fetch additional nested data, using commas to separate multiple values: The `localNexusTypeId` field can be null. Treat null as `Selected`, the same as the Tax Calculation Service does. * Parameters",
	},
	'nexus.getByFormCode': {
		riskLevel: 'read',
		description:
			'Retrieves a list of nexus related to a tax form. The concept of Nexus indicates a place where your company is legally obligated to collect and remit transactional taxes. The legal requirements for nexus may vary per country and per jurisdiction; please seek advice from your accountant or lawyer prior to declaring nexus. This API is intended to provide useful information when examining a tax form. If you are about to begin filing a tax form, you may want to know whether you have declared nexus in all the jurisdictions related to that tax form in order to better understand how the form will be filled out.',
	},
	'nexus.getParameter': {
		riskLevel: 'read',
		description:
			'Retrieve a single nexus parameter. Some tax calculation and reporting are different depending on the properties of the nexus, such as isRemoteSeller.In AvaTax, these tax-affecting properties are called "parameters". A parameter added to a nexus will be used by default in tax calculation but will not show on the transaction line referencing the nexus. A parameter specified on a transaction line will override a nexus parameter if they share the same parameter name.',
	},
	'nexus.list': {
		riskLevel: 'read',
		description:
			"List all nexus objects defined for this company. The concept of Nexus indicates a place where your company is legally obligated to collect and remit transactional taxes. The legal requirements for nexus may vary per country and per jurisdiction; please seek advice from your accountant or lawyer prior to declaring nexus. You may specify one or more of the following values in the 'include' parameter to fetch additional nested data, using commas to separate multiple values: The `localNexusTypeId` field can be null. Treat null as `Selected`, the same as the Tax Calculation Service does. * Parameters",
	},
	'nexus.listAll': {
		riskLevel: 'read',
		description:
			"Get multiple nexus objects across all companies. The concept of Nexus indicates a place where your company is legally obligated to collect and remit transactional taxes. The legal requirements for nexus may vary per country and per jurisdiction; please seek advice from your accountant or lawyer prior to declaring nexus. You may specify one or more of the following values in the 'include' parameter to fetch additional nested data, using commas to separate multiple values: The `localNexusTypeId` field can be null. Treat null as `Selected`, the same as the Tax Calculation Service does. * Parameters",
	},
	'nexus.listByTaxTypeGroup': {
		riskLevel: 'read',
		description:
			"List all nexus objects defined for this company filtered by TaxTypeGroup. The concept of Nexus indicates a place where your company is legally obligated to collect and remit transactional taxes. The legal requirements for nexus may vary per country and per jurisdiction; please seek advice from your accountant or lawyer prior to declaring nexus. You may specify one or more of the following values in the 'include' parameter to fetch additional nested data, using commas to separate multiple values: * Parameters",
	},
	'nexus.listParameters': {
		riskLevel: 'read',
		description:
			'List parameters for a nexus. Some tax calculation and reporting are different depending on the properties of the nexus, such as isRemoteSeller. In AvaTax, these tax-affecting properties are called "parameters". A parameter added to a nexus will be used by default in tax calculation but will not show on the transaction line referencing the nexus. A parameter specified on a transaction line will override a nexus parameter if they share the same parameter name.',
	},
	'nexus.update': {
		riskLevel: 'destructive',
		description:
			'Replace the existing nexus declaration object at this URL with an updated object. The concept of Nexus indicates a place where your company is legally obligated to collect and remit transactional taxes. The legal requirements for nexus may vary per country and per jurisdiction; please seek advice from your accountant or lawyer prior to declaring nexus. To create a nexus declaration for your company, you must first call the Definitions API `definitions.listNexus` to obtain a list of Avalara-defined nexus. Once you have determined which nexus you wish to declare, you should customize only the user-selectable fields in this object. Needs approval: nexus decides where AvaTax charges tax on every future transaction ("a place where your company is legally obligated to collect and remit transactional taxes"; AvaTax asks you to seek advice from your accountant or lawyer before declaring it). Needs approval: AvaTax replaces the whole record with what you send, so a field left out is cleared. Read the record first and send it back with your changes, leaving out the fields AvaTax sets itself, which this input refuses: `shortName`, `signatureCode`, `stateAssignedNo`, `streamlinedSalesTax`, `isSSTActive`, `createdDate`, `createdUserId`, `modifiedDate`, `modifiedUserId`, `taxName`, `parameters` and `taxableNexus`.',
	},
	'nexus.updateParameter': {
		riskLevel: 'destructive',
		description:
			'Update a nexus parameter. Some tax calculation and reporting are different depending on the properties of the nexus, such as isRemoteSeller. In AvaTax, these tax-affecting properties are called "parameters". A parameter added to a nexus will be used in tax calculation based on the locationcode and parameter value provided to the transaction. A parameter specified on a transaction line will override a nexus parameter if they share the same parameter name. Needs approval: these are tax-affecting properties AvaTax uses by default in every future tax calculation for the record.',
	},
	'notices.createResponsibilityType': {
		riskLevel: 'write',
		description:
			'and only available for users with Compliance admin access. Avalara makes it available by invitation only. Needs one of these Avalara subscriptions: Mrs, MRSComplianceManager, AvaTaxCsp, ARA, ARAManaged.',
	},
	'notices.createRootCauseType': {
		riskLevel: 'write',
		description:
			'and only available for users with Compliance admin access. Avalara makes it available by invitation only. Needs one of these Avalara subscriptions: Mrs, MRSComplianceManager, AvaTaxCsp, ARA, ARAManaged.',
	},
	'notices.deleteResponsibilityType': {
		riskLevel: 'destructive',
		description:
			'and only available for users with Compliance admin access. Avalara makes it available by invitation only.',
	},
	'notices.deleteRootCauseType': {
		riskLevel: 'destructive',
		description:
			'and only available for users with Compliance admin access. Avalara makes it available by invitation only.',
	},
	'notifications.dismiss': {
		riskLevel: 'write',
		description:
			"Marks the notification identified by this URL as dismissed. A notification is a message from Avalara that may have relevance to your business. You may want to regularly review notifications and then dismiss them when you are certain that you have addressed any relevant concerns raised by this notification. An example of a notification would be a message about new software, or a change to AvaTax that may affect you, or a potential issue with your company's tax profile. When you dismiss a notification, the notification will track the user and time when it was dismissed.",
	},
	'notifications.get': {
		riskLevel: 'read',
		description:
			"Retrieve a single notification by its unique ID number. A notification is a message from Avalara that may have relevance to your business. You may want to regularly review notifications and then dismiss them when you are certain that you have addressed any relevant concerns raised by this notification. An example of a notification would be a message about new software, or a change to AvaTax that may affect you, or a potential issue with your company's tax profile.",
	},
	'notifications.list': {
		riskLevel: 'read',
		description:
			"List all notifications. A notification is a message from Avalara that may have relevance to your business. You may want to regularly review notifications and then dismiss them when you are certain that you have addressed any relevant concerns raised by this notification. An example of a notification would be a message about new software, or a change to AvaTax that may affect you, or a potential issue with your company's tax profile. You may search for specific objects using the criteria in the `filter` parameter; full documentation is available on Filtering in REST .",
	},
	'registrar.listServiceTypes': {
		riskLevel: 'read',
		description:
			"For Registrar Use Only This API is for use by Avalara Registrar administrative users only. Returns the full list of Avalara-supported subscription types. This API is intended to be useful for identifying which features you have added to your account. You may always contact Avalara's sales department for information on available products or services. You cannot change your subscriptions/service directly through the API.",
	},
	'reports.download': {
		riskLevel: 'read',
		description:
			"This API downloads the file associated with a report. If the report is not yet complete, you will receive a `ReportNotFinished` error. To check if a report is complete, use the `reports.get` API. Reports are run as asynchronous report tasks on the server. When complete, the report file will be available for download for up to 30 days after completion. To run an asynchronous report, you should follow these steps: * Begin a report by calling the report's Initiate API. There is a separate initiate API call for each report type. * In the result of the Initiate API, you receive back a report's `id` value. * Check the status of a report by calling `reports.get` and passing in the report's `id` value.",
	},
	'reports.downloadAuditLog': {
		riskLevel: 'read',
		description:
			"This API downloads the file associated with an audit log report. If the report is not yet complete, you will receive a `ReportNotFinished` error. To check if a report is complete, use the `reports.getAuditLog` API. Reports are run on the server. When complete, the report file will be available for download for up to 30 days after completion. To run a report, you should follow these steps: * Begin a report by calling the report's `reports.exportAuditLogs` API. * In the result of the `reports.exportAuditLogs` API, you receive back a report's `id` value. * Check the status of a report by calling `reports.getAuditLog` and passing in the report's `id` value.",
	},
	'reports.exportAuditLogs': {
		riskLevel: 'write',
		description:
			"Begins running an `reports.exportAuditLogs` report task and returns the identity of the report. Reports are run on the server. When complete, the report file will be available for download for up to 30 days after completion. To run a report, you should follow these steps: * Begin a report by calling the report's `reports.exportAuditLogs` API. * In the result of the `reports.exportAuditLogs` API, you receive a report's `id` value. * All reports with `InQueue` status are picked up by the report service and processed in the background. * Reports that are picked up by the report service will have an `InProgress` status. * Reports will be updated to `Completed` status when the report is ready for download.",
	},
	'reports.exportDocumentLines': {
		riskLevel: 'write',
		description:
			"Begins running an `ExportDocumentLine` report task and returns the identity of the report. Reports are run as asynchronous report tasks on the server. When complete, the report file will be available for download for up to 30 days after completion. To run an asynchronous report, you should follow these steps: * Begin a report by calling the report's Initiate API. * In the result of the Initiate API, you receive back a report's `id` value. * All reports with `InQueue` status are picked up by the report service and processed in the background. * Reports that are picked up by the report service will have an `InProgress` status.",
	},
	'reports.get': {
		riskLevel: 'read',
		description:
			"Retrieve a single report by its unique ID number. Reports are run as asynchronous report tasks on the server. When complete, the report file will be available for download for up to 30 days after completion. To run an asynchronous report, you should follow these steps: * Begin a report by calling the report's Initiate API. There is a separate initiate API call for each report type. * In the result of the Initiate API, you receive back a report's `id` value. * Check the status of a report by calling `reports.get` and passing in the report's `id` value. * When a report's status is `Completed`, call `reports.download` to retrieve the file. This API call returns information about any report type.",
	},
	'reports.getAuditLog': {
		riskLevel: 'read',
		description:
			"Retrieve a single audit log report by its unique ID number. Reports are run on the server. When complete, the report file will be available for download for up to 30 days after completion. To run a report, you should follow these steps: * Begin a report by calling the report's `reports.exportAuditLogs` API. * In the result of the `reports.exportAuditLogs` API, you receive back a report's `id` value. * Check the status of a report by calling `reports.getAuditLog` and passing in the report's `id` value. * When a report's status is `Completed`, call `reports.downloadAuditLog` to retrieve the file. This API call returns information about audit log report types.",
	},
	'reports.list': {
		riskLevel: 'read',
		description:
			"List all report tasks for your account. Reports are run as asynchronous report tasks on the server. When complete, the report file will be available for download for up to 30 days after completion. To run an asynchronous report, you should follow these steps: * Begin a report by calling the report's Initiate API. There is a separate initiate API call for each report type. * In the result of the Initiate API, you receive back a report's `id` value. * Check the status of a report by calling `reports.get` and passing in the report's `id` value. * When a report's status is `Completed`, call `reports.download` to retrieve the file.",
	},
	'settings.create': {
		riskLevel: 'write',
		description:
			'Create one or more new setting objects attached to this company. The company settings system is a metadata system that you can use to store extra information about a company. Your integration or connector could use this data storage to keep track of preference information, reminders, or any other storage that would need to persist even if the customer uninstalls your application. A setting can refer to any type of data you need to remember about this company object. When creating this object, you may define your own `set`, `name`, and `value` parameters. To define your own values, please choose a `set` name that begins with `X-` to indicate an extension.',
	},
	'settings.delete': {
		riskLevel: 'destructive',
		description:
			'Mark the setting object at this URL as deleted. The company settings system is a metadata system that you can use to store extra information about a company. Your integration or connector could use this data storage to keep track of preference information, reminders, or any other storage that would need to persist even if the customer uninstalls your application. A setting can refer to any type of data you need to remember about this company object. When creating this object, you may define your own `set`, `name`, and `value` parameters. To define your own values, please choose a `set` name that begins with `X-` to indicate an extension.',
	},
	'settings.get': {
		riskLevel: 'read',
		description:
			'Get a single setting object by its unique ID. The company settings system is a metadata system that you can use to store extra information about a company. Your integration or connector could use this data storage to keep track of preference information, reminders, or any other storage that would need to persist even if the customer uninstalls your application. A setting can refer to any type of data you need to remember about this company object. When creating this object, you may define your own `set`, `name`, and `value` parameters. To define your own values, please choose a `set` name that begins with `X-` to indicate an extension.',
	},
	'settings.list': {
		riskLevel: 'read',
		description:
			'List all setting objects attached to this company. The company settings system is a metadata system that you can use to store extra information about a company. Your integration or connector could use this data storage to keep track of preference information, reminders, or any other storage that would need to persist even if the customer uninstalls your application. A setting can refer to any type of data you need to remember about this company object. When creating this object, you may define your own `set`, `name`, and `value` parameters. To define your own values, please choose a `set` name that begins with `X-` to indicate an extension.',
	},
	'settings.listAll': {
		riskLevel: 'read',
		description:
			'Get multiple setting objects across all companies. The company settings system is a metadata system that you can use to store extra information about a company. Your integration or connector could use this data storage to keep track of preference information, reminders, or any other storage that would need to persist even if the customer uninstalls your application. A setting can refer to any type of data you need to remember about this company object. When creating this object, you may define your own `set`, `name`, and `value` parameters. To define your own values, please choose a `set` name that begins with `X-` to indicate an extension.',
	},
	'settings.update': {
		riskLevel: 'destructive',
		description:
			'Replace the existing setting object at this URL with an updated object. The company settings system is a metadata system that you can use to store extra information about a company. Your integration or connector could use this data storage to keep track of preference information, reminders, or any other storage that would need to persist even if the customer uninstalls your application. A setting can refer to any type of data you need to remember about this company object. When creating this object, you may define your own `set`, `name`, and `value` parameters. To define your own values, please choose a `set` name that begins with `X-` to indicate an extension. Needs approval: AvaTax replaces the whole record with what you send, so a field left out is cleared. Read the record first and send it back with your changes, leaving out the fields AvaTax sets itself, which this input refuses: `createdDate`, `createdUserId`, `modifiedDate` and `modifiedUserId`.',
	},
	'subscriptions.get': {
		riskLevel: 'read',
		description:
			"Get the subscription object identified by this URL. A 'subscription' indicates a licensed subscription to a named Avalara service. To request or remove subscriptions, please contact Avalara sales or your customer account manager.",
	},
	'subscriptions.list': {
		riskLevel: 'read',
		description:
			"Get multiple subscription objects across all accounts. A 'subscription' indicates a licensed subscription to a named Avalara service. To request or remove subscriptions, please contact Avalara sales or your customer account manager.",
	},
	'subscriptions.listByAccount': {
		riskLevel: 'read',
		description:
			"List all subscription objects attached to this account. A 'subscription' indicates a licensed subscription to a named Avalara service. To request or remove subscriptions, please contact Avalara sales or your customer account manager.",
	},
	'taxCodes.create': {
		riskLevel: 'write',
		description:
			"Create one or more new taxcode objects attached to this company. A 'TaxCode' represents a uniquely identified type of product, good, or service. Avalara supports correct tax rates and taxability rules for all TaxCodes in all supported jurisdictions. If you identify your products by tax code in your 'Create Transaction' API calls, Avalara will correctly calculate tax rates and taxability rules for this product in all supported jurisdictions.",
	},
	'taxCodes.delete': {
		riskLevel: 'destructive',
		description: 'Marks the existing TaxCode object at this URL as deleted.',
	},
	'taxCodes.get': {
		riskLevel: 'read',
		description:
			"Get the taxcode object identified by this URL. A 'TaxCode' represents a uniquely identified type of product, good, or service. Avalara supports correct tax rates and taxability rules for all TaxCodes in all supported jurisdictions. If you identify your products by tax code in your 'Create Transaction' API calls, Avalara will correctly calculate tax rates and taxability rules for this product in all supported jurisdictions.",
	},
	'taxCodes.list': {
		riskLevel: 'read',
		description:
			"List all taxcode objects attached to this company. A 'TaxCode' represents a uniquely identified type of product, good, or service. Avalara supports correct tax rates and taxability rules for all TaxCodes in all supported jurisdictions. If you identify your products by tax code in your 'Create Transaction' API calls, Avalara will correctly calculate tax rates and taxability rules for this product in all supported jurisdictions.",
	},
	'taxCodes.listAll': {
		riskLevel: 'read',
		description:
			"Get multiple taxcode objects across all companies. A 'TaxCode' represents a uniquely identified type of product, good, or service. Avalara supports correct tax rates and taxability rules for all TaxCodes in all supported jurisdictions. If you identify your products by tax code in your 'Create Transaction' API calls, Avalara will correctly calculate tax rates and taxability rules for this product in all supported jurisdictions.",
	},
	'taxCodes.update': {
		riskLevel: 'destructive',
		description:
			"Replace the existing taxcode object at this URL with an updated object. A 'TaxCode' represents a uniquely identified type of product, good, or service. Avalara supports correct tax rates and taxability rules for all TaxCodes in all supported jurisdictions. If you identify your products by tax code in your 'Create Transaction' API calls, Avalara will correctly calculate tax rates and taxability rules for this product in all supported jurisdictions. All data from the existing object will be replaced with data in the object you PUT. To set a field's value to null, you may either set its value to null or omit that field from the object you post. Needs approval: AvaTax replaces the whole record with what you send, so a field left out is cleared. Read the record first and send it back with your changes, leaving out the fields AvaTax sets itself, which this input refuses: `isPhysical`, `createdDate`, `createdUserId`, `modifiedDate` and `modifiedUserId`.",
	},
	'taxContent.buildFile': {
		riskLevel: 'read',
		description:
			'Builds a tax content file containing information useful for a retail point-of-sale solution. Since tax rates may change based on decisions made by a variety of tax authorities, Avalara recommends that users of this tax content API download new data every day. Many tax authorities may finalize decisions on tax changes at unexpected times and may make changes in response to legal issues or governmental priorities. Any tax content downloaded for future time periods is subject to change if tax rates or tax laws change. A TaxContent file contains a matrix of the taxes that would be charged when you sell any of your Items at any of your Locations. To create items, use `items.create`. Needs one of these Avalara subscriptions: AvaTaxPro.',
	},
	'taxContent.buildFileForLocation': {
		riskLevel: 'read',
		description:
			'Builds a tax content file containing information useful for a retail point-of-sale solution. Since tax rates may change based on decisions made by a variety of tax authorities, Avalara recommends that users of this tax content API download new data every day. Many tax authorities may finalize decisions on tax changes at unexpected times and may make changes in response to legal issues or governmental priorities. Any tax content downloaded for future time periods is subject to change if tax rates or tax laws change. A TaxContent file contains a matrix of the taxes that would be charged when you sell any of your Items at any of your Locations. To create items, use `items.create`. Needs one of these Avalara subscriptions: AvaTaxPro.',
	},
	'taxContent.downloadRatesByZipCode': {
		riskLevel: 'read',
		description:
			'Download a CSV file containing all five digit postal codes in the United States and their sales and use tax rates for tangible personal property. Since tax rates may change based on decisions made by a variety of tax authorities, Avalara recommends that users of this tax content API download new data every day. Many tax authorities may finalize decisions on tax changes at unexpected times and may make changes in response to legal issues or governmental priorities. Any tax content downloaded for future time periods is subject to change if tax rates or tax laws change.',
	},
	'taxContent.getRatesByAddress': {
		riskLevel: 'read',
		description:
			'This API assumes that you are selling general tangible personal property at a retail point-of-sale location in the United States only. Please be advised that this endpoint is designed for approximate tax rate estimation only and may not yield precise results.',
	},
	'taxContent.getRatesByPostalCode': {
		riskLevel: 'read',
		description:
			'This API is only available for a US postal codes. Usage of this API is subject to rate limits. Users who exceed the rate limit will receive HTTP response code 429 - `Too Many Requests`. This API assumes that you are selling general tangible personal property at a retail point-of-sale location in the United States only. Please be advised that this endpoint is designed for approximate tax rate estimation only and may not yield precise results.',
	},
	'taxContent.listVatRates': {
		riskLevel: 'read',
		description:
			'Returns VAT/GST rates for the specified country. JurisdictionTypeId is always \'CNT\' (Country) for this API. Returns a FetchResult with Rate, DisplayName (formatted as " ( )"), and other fields. Supports filter, top, skip, and orderBy query parameters.',
	},
	'taxRules.create': {
		riskLevel: 'destructive',
		description:
			'Create one or more custom tax rules attached to this company. A tax rule represents a rule that changes the default AvaTax behavior for a product or jurisdiction. Custom tax rules can be used to change the taxability of an item, to change the tax base of an item, or to change the tax rate charged when selling an item. Tax rules can also change tax behavior depending on the `entityUseCode` value submitted with the transaction. You can create custom tax rules to customize the behavior of AvaTax to match specific rules that are custom to your business. Needs approval: a tax rule changes the taxability of an item or the rate charged on every future transaction it matches.',
	},
	'taxRules.createCountryCoefficients': {
		riskLevel: 'destructive',
		description:
			'Create one or more Country Coefficients for particular country. Country coefficients are used during Cross-Border calculations to slightly increase or decrease a calculation for a line based on the tax-subtype and Country of destination for a transaction. This will allow AvaTax to minimize the variance caused between actual transaction taken place on ground Vs Tax Calculated by AvaTax. Make sure to use the same API to update the country coefficients that is already present in the database. This will make existing entry for specific country as ineffective for that date. And new entry created will get applicable to the newer transactions. Needs approval: coefficients raise or lower every future Cross-Border calculation for the tax subtype and country.',
	},
	'taxRules.delete': {
		riskLevel: 'destructive',
		description:
			'Mark the custom tax rule identified by this URL as deleted. A tax rule represents a rule that changes the default AvaTax behavior for a product or jurisdiction. Custom tax rules can be used to change the taxability of an item, to change the tax base of an item, or to change the tax rate charged when selling an item. Tax rules can also change tax behavior depending on the `entityUseCode` value submitted with the transaction. You can create custom tax rules to customize the behavior of AvaTax to match specific rules that are custom to your business.',
	},
	'taxRules.get': {
		riskLevel: 'read',
		description:
			'Get the taxrule object identified by this URL. A tax rule represents a rule that changes the default AvaTax behavior for a product or jurisdiction. Custom tax rules can be used to change the taxability of an item, to change the tax base of an item, or to change the tax rate charged when selling an item. Tax rules can also change tax behavior depending on the `entityUseCode` value submitted with the transaction. You can create custom tax rules to customize the behavior of AvaTax to match specific rules that are custom to your business.',
	},
	'taxRules.list': {
		riskLevel: 'read',
		description:
			'List all taxrule objects attached to this company. A tax rule represents a rule that changes the default AvaTax behavior for a product or jurisdiction. Custom tax rules can be used to change the taxability of an item, to change the tax base of an item, or to change the tax rate charged when selling an item. Tax rules can also change tax behavior depending on the `entityUseCode` value submitted with the transaction. You can create custom tax rules to customize the behavior of AvaTax to match specific rules that are custom to your business.',
	},
	'taxRules.listAll': {
		riskLevel: 'read',
		description:
			'Get multiple taxrule objects across all companies. A tax rule represents a rule that changes the default AvaTax behavior for a product or jurisdiction. Custom tax rules can be used to change the taxability of an item, to change the tax base of an item, or to change the tax rate charged when selling an item. Tax rules can also change tax behavior depending on the `entityUseCode` value submitted with the transaction. You can create custom tax rules to customize the behavior of AvaTax to match specific rules that are custom to your business.',
	},
	'taxRules.listCountryCoefficients': {
		riskLevel: 'read',
		description:
			'Retrieve all or any specific records of Country Coefficients based on the filters(optional) for specific country.',
	},
	'taxRules.update': {
		riskLevel: 'destructive',
		description:
			'Replace the existing custom tax rule object at this URL with an updated object. A tax rule represents a rule that changes the default AvaTax behavior for a product or jurisdiction. Custom tax rules can be used to change the taxability of an item, to change the tax base of an item, or to change the tax rate charged when selling an item. Tax rules can also change tax behavior depending on the `entityUseCode` value submitted with the transaction. You can create custom tax rules to customize the behavior of AvaTax to match specific rules that are custom to your business. Needs approval: a tax rule changes the taxability of an item or the rate charged on every future transaction it matches. Needs approval: AvaTax replaces the whole record with what you send, so a field left out is cleared. Read the record first and send it back with your changes, leaving out the fields AvaTax sets itself, which this input refuses: `createdDate`, `createdUserId`, `modifiedDate` and `modifiedUserId`.',
	},
	'transactions.addLines': {
		riskLevel: 'destructive',
		description:
			'Add lines to an existing unlocked transaction. The `transactions.addLines` API allows you to add additional transaction lines to existing transaction, so that customer will be able to append multiple calls together and form an extremely large transaction. If customer does not specify line number in the lines to be added, a new random Guid string will be generated for line number. If customer are not satisfied with the line number for the transaction lines, they can turn on the renumber switch to have REST v2 automatically renumber all transaction lines for them, in this case, the line number becomes: "1", "2", "3", ... Needs one of these Avalara subscriptions: AvaTaxPro, BasicReturns. Each call calculates tax, and Avalara counts it against the plan\'s yearly transaction volume (one call, any number of lines, is one transaction), estimates included.',
	},
	'transactions.adjust': {
		riskLevel: 'destructive',
		description:
			"Replaces the current transaction uniquely identified by this URL with a new transaction. When you adjust a committed transaction, the original transaction will be updated with the status code `Adjusted`, and both revisions will be available for retrieval based on their code and ID numbers. Only transactions in `Committed` status are reported by Avalara Managed Returns. Transactions that have been previously reported to a tax authority by Avalara Managed Returns are considered `locked` and are no longer available for adjustments. Needs one of these Avalara subscriptions: AvaTaxPro, BasicReturns. Each call calculates tax, and Avalara counts it against the plan's yearly transaction volume (one call, any number of lines, is one transaction), estimates included.",
	},
	'transactions.audit': {
		riskLevel: 'read',
		description:
			'Retrieve audit information about a transaction stored in AvaTax. The `transactions.audit` API retrieves audit information related to a specific transaction. This audit information includes the following: * The `CompanyId` of the company that created the transaction * The server timestamp representing the exact server time when the transaction was created * The server duration - how long it took to process this transaction * Whether exact API call details were logged * A reconstructed API call showing what the original `transactions.create` call looked like This API can be used to examine information about a previously created transaction. Needs one of these Avalara subscriptions: AvaTaxPro, BasicReturns.',
	},
	'transactions.auditWithType': {
		riskLevel: 'read',
		description:
			'Retrieve audit information about a transaction stored in AvaTax. The `transactions.audit` API retrieves audit information related to a specific transaction. This audit information includes the following: * The `CompanyId` of the company that created the transaction * The server timestamp representing the exact server time when the transaction was created * The server duration - how long it took to process this transaction * Whether exact API call details were logged * A reconstructed API call showing what the original `transactions.create` call looked like This API can be used to examine information about a previously created transaction. Needs one of these Avalara subscriptions: AvaTaxPro, BasicReturns.',
	},
	'transactions.changeCode': {
		riskLevel: 'write',
		description:
			'Renames a transaction uniquely identified by this URL by changing its `code` value. This API is available as long as the transaction is in `saved` or `posted` status. When a transaction is `committed`, it can be modified by using the `transactions.adjust` method. After this API call succeeds, the transaction will have a new URL matching its new `code`. Needs one of these Avalara subscriptions: AvaTaxPro, BasicReturns.',
	},
	'transactions.commit': {
		riskLevel: 'destructive',
		description:
			'Marks a transaction by changing its status to `Committed`. Transactions that are committed are available to be reported to a tax authority by Avalara Managed Returns. Any changes made to a committed transaction will generate a transaction history.',
	},
	'transactions.create': {
		riskLevel: 'destructive',
		description:
			"Records a new transaction in AvaTax. The `transactions.create` endpoint uses the tax profile of your company to identify the correct tax rules and rates to apply to all line items in this transaction. The end result will be the total tax calculated by AvaTax based on your company's configuration and the data provided in this API call. The `transactions.create` API will report an error if a committed transaction already exists with the same `code`. To avoid this error, use the `transactions.createOrAdjust` API - it will create the transaction if it does not exist, or update it if it does exist. To generate a refund for a transaction, use the `transactions.refund` API. Needs one of these Avalara subscriptions: AvaTaxPro, BasicReturns. Each call calculates tax, and Avalara counts it against the plan's yearly transaction volume (one call, any number of lines, is one transaction), estimates included. Without `type` the answer is an unrecorded `SalesOrder` estimate; a `SalesInvoice` (or any invoice type) with `commit: true` is reported on the tax returns Avalara files, so the call needs approval.",
	},
	'transactions.createOrAdjust': {
		riskLevel: 'destructive',
		description:
			"Records a new transaction or adjust an existing transaction in AvaTax. The `transactions.createOrAdjust` endpoint is used to create a new transaction or update an existing one. This API can help you create an idempotent service that creates transactions If there exists a transaction identified by code, the original transaction will be adjusted by using the meta data in the input transaction. The `transactions.createOrAdjust` API cannot modify any transaction that has been reported to a tax authority using the Avalara Managed Returns Service or any other tax filing service. Needs one of these Avalara subscriptions: AvaTaxPro, BasicReturns. Each call calculates tax, and Avalara counts it against the plan's yearly transaction volume (one call, any number of lines, is one transaction), estimates included. Without `type` the answer is an unrecorded `SalesOrder` estimate; a `SalesInvoice` (or any invoice type) with `commit: true` is reported on the tax returns Avalara files, so the call needs approval.",
	},
	'transactions.createVarianceReport': {
		riskLevel: 'read',
		description:
			'Generates the Variance report which will capture the difference between "Tax Calculated by Avalara" Vs "Actual Tax" paid at custom clearance at line / header level. Needs one of these Avalara subscriptions: AvaTaxPro, BasicReturns.',
	},
	'transactions.deleteLines': {
		riskLevel: 'destructive',
		description:
			"Remove lines to an existing unlocked transaction. Needs one of these Avalara subscriptions: AvaTaxPro, BasicReturns. Each call calculates tax, and Avalara counts it against the plan's yearly transaction volume (one call, any number of lines, is one transaction), estimates included.",
	},
	'transactions.get': {
		riskLevel: 'read',
		description:
			'Get the unique transaction identified by this URL. This endpoint retrieves the exact transaction identified by this ID number, as long as it is the most version of the transaction. Needs one of these Avalara subscriptions: AvaTaxPro, BasicReturns.',
	},
	'transactions.getByCode': {
		riskLevel: 'read',
		description:
			'Get the current transaction identified by this company code, transaction code, and document type. A transaction is uniquely identified by `companyCode`, `code` (often called Transaction Code), and `documentType`. For compatibility purposes, when this API finds multiple transactions with the same transaction code, and if you have not specified the `type` parameter to this API, it will default to selecting the `SalesInvoices` transaction. To change this behavior, use the optional `documentType` parameter to specify the specific document type you wish to find. If this transaction was adjusted, the return value of this API will be the current transaction with this code. Needs one of these Avalara subscriptions: AvaTaxPro, BasicReturns.',
	},
	'transactions.getByCodeAndType': {
		riskLevel: 'read',
		description:
			'DEPRECATED: Please use the `transactions.getByCode` API instead. Needs one of these Avalara subscriptions: AvaTaxPro, BasicReturns.',
	},
	'transactions.getVarianceReport': {
		riskLevel: 'read',
		description:
			'Fetches the Variance data generated for particular Company by transaction ID. Needs one of these Avalara subscriptions: AvaTaxPro, BasicReturns.',
	},
	'transactions.list': {
		riskLevel: 'read',
		description:
			'List all transactions attached to this company. This endpoint is limited to returning 1,000 transactions at a time maximum. When listing transactions, you must specify a `date` range filter. If you do not specify a `filter` that includes a `date` field criteria, the query will default to looking at only those transactions with `date` in the past 30 days. Needs one of these Avalara subscriptions: AvaTaxPro, BasicReturns.',
	},
	'transactions.listVarianceReports': {
		riskLevel: 'read',
		description:
			'Fetches the Variance data generated for all the transactions done by Company. Needs one of these Avalara subscriptions: AvaTaxPro, BasicReturns.',
	},
	'transactions.refund': {
		riskLevel: 'destructive',
		description:
			"Create a refund for a transaction. The `transactions.refund` API allows you to quickly and easily create a `ReturnInvoice` representing a refund for a previously created `SalesInvoice` transaction. You can choose to create a full or partial refund, and specify individual line items from the original sale for refund. The `transactions.refund` API ensures that the tax amount you refund to the customer exactly matches the tax that was calculated during the original transaction, regardless of any changes to your company's configuration, rules, nexus, or any other setting. Needs one of these Avalara subscriptions: AvaTaxPro, BasicReturns. Each call calculates tax, and Avalara counts it against the plan's yearly transaction volume (one call, any number of lines, is one transaction), estimates included.",
	},
	'transactions.settle': {
		riskLevel: 'destructive',
		description:
			'Performs one or more actions against the current transaction uniquely identified by this URL. The `transactions.settle` API call can perform the work of `ChangeCode`, `transactions.verify`, and `transactions.commit`. This API is available for users who want to execute more than one action at a time.',
	},
	'transactions.uncommit': {
		riskLevel: 'destructive',
		description:
			'Adjusts a transaction by changing it to an uncommitted status. Transactions that have been previously reported to a tax authority by Avalara Managed Returns are considered `locked` and are no longer available to be uncommitted. Needs one of these Avalara subscriptions: AvaTaxPro, BasicReturns.',
	},
	'transactions.unvoid': {
		riskLevel: 'destructive',
		description:
			'Unvoids a voided transaction You may specify one or more of the following values in the `include` parameter to fetch additional nested data, using commas to separate multiple values: * Lines * Details (implies lines) * AccountPayableSalesTaxDetails (implies lines - only for Account Payable transaction) * Summary (implies details) * Addresses * SummaryOnly (omit lines and details - reduces API response size) * LinesOnly (omit details - reduces API response size) * TaxDetailsByTaxType - Includes the aggregated tax, exempt tax, taxable and non-taxable for each tax type returned in the transaction summary. Needs one of these Avalara subscriptions: AvaTaxPro, BasicReturns.',
	},
	'transactions.verify': {
		riskLevel: 'write',
		description:
			"Verifies that the transaction uniquely identified by this URL matches certain expected values. If the transaction does not match these expected values, this API will return an error code indicating which value did not match. Needs one of these Avalara subscriptions: AvaTaxPro, BasicReturns. It moves a `Saved` transaction to `Posted` when its amounts match (AvaTax's DocumentStatus: a transaction becomes `Posted` through this call); it is not only a check.",
	},
	'transactions.void': {
		riskLevel: 'destructive',
		description:
			"Voids the current transaction uniquely identified by this URL. When you void a transaction, that transaction's status is recorded as `DocVoided`. Transactions that have been previously reported to a tax authority by Avalara Managed Returns are no longer available to be voided. Needs one of these Avalara subscriptions: AvaTaxPro, BasicReturns.",
	},
	'upcs.create': {
		riskLevel: 'write',
		description:
			'Create one or more new UPC objects attached to this company. A UPC represents a single UPC code in your catalog and matches this product to the tax code identified by this UPC. Needs one of these Avalara subscriptions: AvaUpc.',
	},
	'upcs.delete': {
		riskLevel: 'destructive',
		description:
			'Marks the UPC object identified by this URL as deleted. Needs one of these Avalara subscriptions: AvaUpc.',
	},
	'upcs.get': {
		riskLevel: 'read',
		description:
			'Get the UPC object identified by this URL. A UPC represents a single UPC code in your catalog and matches this product to the tax code identified by this UPC. Needs one of these Avalara subscriptions: AvaUpc.',
	},
	'upcs.list': {
		riskLevel: 'read',
		description:
			'List all UPC objects attached to this company. A UPC represents a single UPC code in your catalog and matches this product to the tax code identified by this UPC. Needs one of these Avalara subscriptions: AvaUpc.',
	},
	'upcs.listAll': {
		riskLevel: 'read',
		description:
			'Get multiple UPC objects across all companies. A UPC represents a single UPC code in your catalog and matches this product to the tax code identified by this UPC. Needs one of these Avalara subscriptions: AvaUpc.',
	},
	'upcs.update': {
		riskLevel: 'destructive',
		description:
			"Replace the existing UPC object at this URL with an updated object. A UPC represents a single UPC code in your catalog and matches this product to the tax code identified by this UPC. All data from the existing object will be replaced with data in the object you PUT. To set a field's value to null, you may either set its value to null or omit that field from the object you post. Needs one of these Avalara subscriptions: AvaUpc. Needs approval: AvaTax replaces the whole record with what you send, so a field left out is cleared. Read the record first and send it back with your changes, leaving out the fields AvaTax sets itself, which this input refuses: `createdDate`, `createdUserId`, `modifiedDate` and `modifiedUserId`.",
	},
	'userDefinedFields.delete': {
		riskLevel: 'destructive',
		description:
			'Marks the existing user defined field for a company as deleted. Needs one of these Avalara subscriptions: AvaTaxPro, BasicReturns.',
	},
	'userDefinedFields.list': {
		riskLevel: 'read',
		description:
			'. Needs one of these Avalara subscriptions: AvaTaxPro, BasicReturns.',
	},
	'userDefinedFields.update': {
		riskLevel: 'write',
		description:
			'Updates a User Defined Field for a company. Needs one of these Avalara subscriptions: AvaTaxPro, BasicReturns.',
	},
	'users.create': {
		riskLevel: 'destructive',
		description:
			'Create one or more new user objects attached to this account. A user represents one person with access privileges to make API calls and work with a specific account. Users who are account administrators or company users are permitted to create user records to invite additional team members to work with AvaTax. A newly created user will receive an email inviting them to create their password. This means that you must provide a valid email address for all user accounts created.',
	},
	'users.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Mark the user object identified by this URL as deleted. This API is available for use by account and company administrators only. Account and company administrators may only delete users within the appropriate organizations they control.',
	},
	'users.get': {
		riskLevel: 'read',
		description:
			'Get the user object identified by this URL. A user represents one person with access privileges to make API calls and work with a specific account. You may specify one or more of the following values in the `include` parameter to fetch additional nested data, using commas to separate multiple values: * FetchDeleted',
	},
	'users.getEntitlements': {
		riskLevel: 'read',
		description:
			'Return a list of all entitlements to which this user has rights to access. Entitlements are a list of specified API calls the user is permitted to make, a list of identifier numbers for companies the user is allowed to use, and an access level identifier that indicates what types of access roles the user is allowed to use. This API call is intended to provide a validation endpoint to determine, before making an API call, whether this call is likely to succeed.',
	},
	'users.list': {
		riskLevel: 'read',
		description:
			'List all user objects attached to this account. A user represents one person with access privileges to make API calls and work with a specific account. When an API is called using a legacy AvaTax License Key, the API log entry is recorded as being performed by a special user attached to that license key. By default, this API will not return a listing of license key users. Users with registrar-level security may call this API to list license key users. You may specify one or more of the following values in the `include` parameter to fetch additional nested data, using commas to separate multiple values: * FetchDeleted',
	},
	'users.listAll': {
		riskLevel: 'read',
		description:
			'Get multiple user objects across all accounts. A user represents one person or set of credentials with access privileges to make API calls and work with a specific account. A user can be authenticated via either username / password authentication, an OpenID / OAuth Bearer Token, or a legacy AvaTax License Key. When an API is called using a legacy AvaTax License Key, the API log entry is recorded as being performed by a special user attached to that license key. By default, this API will not return a listing of license key users. Users with registrar-level security may call this API to list license key users.',
	},
	'users.update': {
		riskLevel: 'destructive',
		description:
			"Replace the existing user object at this URL with an updated object. A user represents one person with access privileges to make API calls and work with a specific account. All data from the existing object will be replaced with data in the object you PUT. To set a field's value to null, you may either set its value to null or omit that field from the object you post. Needs approval: AvaTax replaces the whole record with what you send, so a field left out is cleared. Read the record first and send it back with your changes, leaving out the fields AvaTax sets itself, which this input refuses: `createdDate` and `modifiedDate`.",
	},
	'utilities.getMySubscription': {
		riskLevel: 'read',
		description:
			'Returns a subscription object for the current account, or 404 Not Found if this subscription is not enabled for this account. This API will return an error if it is called with invalid authentication credentials. This API is intended to help you determine whether you have the necessary subscription to use certain API calls within AvaTax. You can examine the subscriptions returned from this API call to look for a particular product or subscription to provide useful information to the current user as to whether they are entitled to use specific features of AvaTax.',
	},
	'utilities.listMySubscriptions': {
		riskLevel: 'read',
		description:
			'Returns the list of all subscriptions enabled for the currently logged in user. This API will return an error if it is called with invalid authentication credentials. This API is intended to help you determine whether you have the necessary subscription to use certain API calls within AvaTax. You can examine the subscriptions returned from this API call to look for a particular product or subscription to provide useful information to the current user as to whether they are entitled to use specific features of AvaTax.',
	},
	'utilities.ping': {
		riskLevel: 'read',
		description:
			"Check connectivity to AvaTax and return information about the AvaTax API server. This API is intended to help you verify that your connection is working. This API will always succeed and will never return a error. It provides basic information about the server you connect to: * `version` - The version number of the AvaTax API server that responded to your request. The AvaTax API version number is updated once per month during Avalara's update process. * `authenticated` - A boolean flag indicating whether or not you sent valid credentials with your API request.",
	},
	'vendorCertificates.list': {
		riskLevel: 'read',
		description:
			"List all certificates recorded by a company A certificate is a document stored in either AvaTax Exemptions or CertCapture. The certificate document can contain information about a vendor's eligibility for exemption from sales or use taxes based on criteria you specify when you store the certificate. To view or manage your certificates directly, please log onto the administrative website for the product you purchased. You can use the `include` parameter to fetch the following additional objects for expansion: * customers - Retrieves the list of vendors linked to the certificate. * po_numbers - Retrieves all PO numbers tied to the certificate. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.",
	},
	'vendors.create': {
		riskLevel: 'write',
		description:
			'Create one or more vendors for this company. A vendor object defines information about a person or business that purchases products from your company. When you create a tax transaction in AvaTax, you can use the `vendorCode` from this record in your `transactions.create` API call. AvaTax will search for this `vendorCode` value and identify any certificates linked to this `vendor` object. If any certificate applies to the transaction, AvaTax will record the appropriate elements of the transaction as exempt and link it to the `certificate`. A nested object such as CustomFields could be specified and created along with the vendor object. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.',
	},
	'vendors.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes the vendor object referenced by this URL. A vendor object defines information about a person or business that you purchase products from. The same CertCapture customer resource is used for vendors (isVendor flag). Deleting removes the record. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.',
	},
	'vendors.get': {
		riskLevel: 'read',
		description:
			'Retrieve the vendor identified by this URL. A vendor object defines information about a person or business that purchases products from your company. When you create a tax transaction in AvaTax, you can use the `customerCode` from this record in your `transactions.create` API call. AvaTax will search for this `customerCode` value and identify any certificates linked to this vendor object. If any certificate applies to the transaction, AvaTax will record the appropriate elements of the transaction as exempt and link it to the `certificate`. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.',
	},
	'vendors.list': {
		riskLevel: 'read',
		description:
			'List all vendors recorded by this company matching the specified criteria. A vendor object defines information about a person or business that purchases products from your company. When you create a tax transaction in AvaTax, you can use the `vendorCode` from this record in your `transactions.create` API call. AvaTax will search for this `vendorCode` value and identify any certificates linked to this `vendor` object. If any certificate applies to the transaction, AvaTax will record the appropriate elements of the transaction as exempt and link it to the `certificate`. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.',
	},
	'vendors.listCertificates': {
		riskLevel: 'read',
		description:
			'List all certificates linked to a vendor. A vendor object defines information about a person or business that purchases products from your company. When you create a tax transaction in AvaTax, you can use the `vendorCode` from this record in your `transactions.create` API call. AvaTax will search for this `vendorCode` value and identify any certificates linked to this `vendor` object. If any certificate applies to the transaction, AvaTax will record the appropriate elements of the transaction as exempt and link it to the `certificate`. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms.',
	},
	'vendors.update': {
		riskLevel: 'destructive',
		description:
			'Replace the vendor object with a new record. A vendor object defines information about a person or business that you purchase products from. When you create a tax transaction in AvaTax, you can use the `vendorCode` from this record. AvaTax will search for this `vendorCode` value and identify any certificates linked to this vendor object. Needs one of these Avalara subscriptions: AvaTaxPro, ECMEssentials, ECMPro, ECMPremium, VEMPro, VEMPremium, ECMProComms, ECMPremiumComms. Needs approval: AvaTax replaces the whole record with what you send, so a field left out is cleared. Read the record first and send it back with your changes, leaving out the fields AvaTax sets itself, which this input refuses: `id`, `lastTransaction`, `createdDate`, `modifiedDate` and `isoCode`.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof avalaraEndpointsNested>;
