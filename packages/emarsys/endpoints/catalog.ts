// Generated with endpoints/operation-types.ts from Emarsys's OpenAPI spec:
// one entry per operation in emarsys-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { emarsysSchemaEntry } from './openapi-schema';
import { createEmarsysOperation as op } from './operations';

export const emarsysEndpointsNested = {
	accounts: {
		createAdministratorAccount: op('accounts.createAdministratorAccount'),
		getAccountLanguages: op('accounts.getAccountLanguages'),
		getAdministrator: op('accounts.getAdministrator'),
		getSettings: op('accounts.getSettings'),
		getUserInterfaceLanguages: op('accounts.getUserInterfaceLanguages'),
		listAccessLevels: op('accounts.listAccessLevels'),
		listAdministratorAccounts: op('accounts.listAdministratorAccounts'),
		listAdministratorStartPages: op('accounts.listAdministratorStartPages'),
		updateAdministratorAccount: op('accounts.updateAdministratorAccount'),
	},
	autoImportProfiles: {
		create: op('autoImportProfiles.create'),
		deleteAutoimportProfile: op('autoImportProfiles.deleteAutoimportProfile'),
		getAutoimportProfile: op('autoImportProfiles.getAutoimportProfile'),
		listAutoimportProfiles: op('autoImportProfiles.listAutoimportProfiles'),
	},
	conditionalTextRules: {
		listConditionalTextRules: op(
			'conditionalTextRules.listConditionalTextRules',
		),
	},
	contactLists: {
		addContactsToContactList: op('contactLists.addContactsToContactList'),
		countContacts: op('contactLists.countContacts'),
		create: op('contactLists.create'),
		delete: op('contactLists.delete'),
		list: op('contactLists.list'),
		listContactIds: op('contactLists.listContactIds'),
		removeContactsFromContactList: op(
			'contactLists.removeContactsFromContactList',
		),
		rename: op('contactLists.rename'),
		replace: op('contactLists.replace'),
	},
	contactSources: {
		deleteContactSource: op('contactSources.deleteContactSource'),
		listContactSources: op('contactSources.listContactSources'),
	},
	contacts: {
		create: op('contacts.create'),
		delete: op('contacts.delete'),
		getData: op('contacts.getData'),
		listData: op('contacts.listData'),
		update: op('contacts.update'),
		verifyIds: op('contacts.verifyIds'),
	},
	emailCampaigns: {
		blocklistEntries: op('emailCampaigns.blocklistEntries'),
		copyEmailCampaign: op('emailCampaigns.copyEmailCampaign'),
		create: op('emailCampaigns.create'),
		deleteEmailCampaign: op('emailCampaigns.deleteEmailCampaign'),
		finalizeMultilanguageEmailCampaign: op(
			'emailCampaigns.finalizeMultilanguageEmailCampaign',
		),
		get: op('emailCampaigns.get'),
		getEmailCampaignCategories: op('emailCampaigns.getEmailCampaignCategories'),
		getEmailCampaignLanguages: op('emailCampaigns.getEmailCampaignLanguages'),
		getEmailResponseMetricsAndDeliverabilityResults: op(
			'emailCampaigns.getEmailResponseMetricsAndDeliverabilityResults',
		),
		getUrlLaunchedEmailCampaignContent: op(
			'emailCampaigns.getUrlLaunchedEmailCampaignContent',
		),
		launchEmailCampaign: op('emailCampaigns.launchEmailCampaign'),
		launchEmailCampaignVirtualContacts: op(
			'emailCampaigns.launchEmailCampaignVirtualContacts',
		),
		list: op('emailCampaigns.list'),
		listEmailCampaignLaunches: op('emailCampaigns.listEmailCampaignLaunches'),
		listPersonalizationAlternateTexts: op(
			'emailCampaigns.listPersonalizationAlternateTexts',
		),
		listProgramsUsingEmailCampaign: op(
			'emailCampaigns.listProgramsUsingEmailCampaign',
		),
		previewEmailCampaignContents: op(
			'emailCampaigns.previewEmailCampaignContents',
		),
		queryDeliveryStatus: op('emailCampaigns.queryDeliveryStatus'),
		queryEmailResponseMetricsAndDeliverability: op(
			'emailCampaigns.queryEmailResponseMetricsAndDeliverability',
		),
		sendTestEmail: op('emailCampaigns.sendTestEmail'),
		stopEmailCampaign: op('emailCampaigns.stopEmailCampaign'),
		unsubscribeContactFromEmailCampaign: op(
			'emailCampaigns.unsubscribeContactFromEmailCampaign',
		),
		updateEmailCampaign: op('emailCampaigns.updateEmailCampaign'),
		updateEmailCampaignRecipientSource: op(
			'emailCampaigns.updateEmailCampaignRecipientSource',
		),
		versionEmailCampaign: op('emailCampaigns.versionEmailCampaign'),
	},
	emailTemplates: {
		getEmailTemplate: op('emailTemplates.getEmailTemplate'),
		listEmailTemplates: op('emailTemplates.listEmailTemplates'),
	},
	events: {
		create: op('events.create'),
		delete: op('events.delete'),
		get: op('events.get'),
		list: op('events.list'),
		listUsesOfExternalEvent: op('events.listUsesOfExternalEvent'),
		trigger: op('events.trigger'),
		triggerWishlistUpdate: op('events.triggerWishlistUpdate'),
		update: op('events.update'),
	},
	fields: {
		createField: op('fields.createField'),
		deleteField: op('fields.deleteField'),
		listAvailableChoicesOfASingleField: op(
			'fields.listAvailableChoicesOfASingleField',
		),
		listAvailableChoicesOfMultipleField: op(
			'fields.listAvailableChoicesOfMultipleField',
		),
		listAvailableFields: op('fields.listAvailableFields'),
	},
	forms: {
		listCustomerForms: op('forms.listCustomerForms'),
		triggerContactRegistration: op('forms.triggerContactRegistration'),
	},
	media: {
		createMediaDatabaseFolder: op('media.createMediaDatabaseFolder'),
		deleteMediaDatabaseFile: op('media.deleteMediaDatabaseFile'),
		getMediaDatabaseFile: op('media.getMediaDatabaseFile'),
		listMediaDatabaseFiles: op('media.listMediaDatabaseFiles'),
		listMediaDatabaseFolders: op('media.listMediaDatabaseFolders'),
		uploadFileIntoMediaDatabase: op('media.uploadFileIntoMediaDatabase'),
	},
	programs: {
		deleteProgram: op('programs.deleteProgram'),
		listPrograms: op('programs.listPrograms'),
	},
	reporting: {
		requestEmailReportingV2CampaignsResponseSummaryFilter: op(
			'reporting.requestEmailReportingV2CampaignsResponseSummaryFilter',
		),
	},
	sections: {
		createSectionInTemplateBasedEmailCampaign: op(
			'sections.createSectionInTemplateBasedEmailCampaign',
		),
		deleteSectionFromTemplateBasedEmailCampaign: op(
			'sections.deleteSectionFromTemplateBasedEmailCampaign',
		),
		getSectionOfTemplateBasedEmailCampaign: op(
			'sections.getSectionOfTemplateBasedEmailCampaign',
		),
		listSectionsInTemplateBasedEmailCampaign: op(
			'sections.listSectionsInTemplateBasedEmailCampaign',
		),
		updateSectionOfTemplateBasedEmailCampaign: op(
			'sections.updateSectionOfTemplateBasedEmailCampaign',
		),
	},
	segments: {
		countContactsInSegment: op('segments.countContactsInSegment'),
		createSegment: op('segments.createSegment'),
		deleteSegment: op('segments.deleteSegment'),
		getSegmentContactCriteria: op('segments.getSegmentContactCriteria'),
		listSegments: op('segments.listSegments'),
		lookUpContactInSegment: op('segments.lookUpContactInSegment'),
		pollStatusContactSegmentBatch: op('segments.pollStatusContactSegmentBatch'),
		pollStatusContactSegmentSingle: op(
			'segments.pollStatusContactSegmentSingle',
		),
		runContactSegmentBatch: op('segments.runContactSegmentBatch'),
		runContactSegmentSingle: op('segments.runContactSegmentSingle'),
		updateContactCriteriaInSegment: op(
			'segments.updateContactCriteriaInSegment',
		),
	},
	trackedLinks: {
		createTrackedLinkInEmailCampaign: op(
			'trackedLinks.createTrackedLinkInEmailCampaign',
		),
		listLinkCategories: op('trackedLinks.listLinkCategories'),
		listTrackedLinksInEmailCampaign: op(
			'trackedLinks.listTrackedLinksInEmailCampaign',
		),
		updateTrackedLinkInEmailCampaign: op(
			'trackedLinks.updateTrackedLinkInEmailCampaign',
		),
	},
} as const;

export const emarsysEndpointSchemas = {
	'accounts.createAdministratorAccount': emarsysSchemaEntry(
		'accounts.createAdministratorAccount',
	),
	'accounts.getAccountLanguages': emarsysSchemaEntry(
		'accounts.getAccountLanguages',
	),
	'accounts.getAdministrator': emarsysSchemaEntry('accounts.getAdministrator'),
	'accounts.getSettings': emarsysSchemaEntry('accounts.getSettings'),
	'accounts.getUserInterfaceLanguages': emarsysSchemaEntry(
		'accounts.getUserInterfaceLanguages',
	),
	'accounts.listAccessLevels': emarsysSchemaEntry('accounts.listAccessLevels'),
	'accounts.listAdministratorAccounts': emarsysSchemaEntry(
		'accounts.listAdministratorAccounts',
	),
	'accounts.listAdministratorStartPages': emarsysSchemaEntry(
		'accounts.listAdministratorStartPages',
	),
	'accounts.updateAdministratorAccount': emarsysSchemaEntry(
		'accounts.updateAdministratorAccount',
	),
	'autoImportProfiles.create': emarsysSchemaEntry('autoImportProfiles.create'),
	'autoImportProfiles.deleteAutoimportProfile': emarsysSchemaEntry(
		'autoImportProfiles.deleteAutoimportProfile',
	),
	'autoImportProfiles.getAutoimportProfile': emarsysSchemaEntry(
		'autoImportProfiles.getAutoimportProfile',
	),
	'autoImportProfiles.listAutoimportProfiles': emarsysSchemaEntry(
		'autoImportProfiles.listAutoimportProfiles',
	),
	'conditionalTextRules.listConditionalTextRules': emarsysSchemaEntry(
		'conditionalTextRules.listConditionalTextRules',
	),
	'contactLists.addContactsToContactList': emarsysSchemaEntry(
		'contactLists.addContactsToContactList',
	),
	'contactLists.countContacts': emarsysSchemaEntry(
		'contactLists.countContacts',
	),
	'contactLists.create': emarsysSchemaEntry('contactLists.create'),
	'contactLists.delete': emarsysSchemaEntry('contactLists.delete'),
	'contactLists.list': emarsysSchemaEntry('contactLists.list'),
	'contactLists.listContactIds': emarsysSchemaEntry(
		'contactLists.listContactIds',
	),
	'contactLists.removeContactsFromContactList': emarsysSchemaEntry(
		'contactLists.removeContactsFromContactList',
	),
	'contactLists.rename': emarsysSchemaEntry('contactLists.rename'),
	'contactLists.replace': emarsysSchemaEntry('contactLists.replace'),
	'contactSources.deleteContactSource': emarsysSchemaEntry(
		'contactSources.deleteContactSource',
	),
	'contactSources.listContactSources': emarsysSchemaEntry(
		'contactSources.listContactSources',
	),
	'contacts.create': emarsysSchemaEntry('contacts.create'),
	'contacts.delete': emarsysSchemaEntry('contacts.delete'),
	'contacts.getData': emarsysSchemaEntry('contacts.getData'),
	'contacts.listData': emarsysSchemaEntry('contacts.listData'),
	'contacts.update': emarsysSchemaEntry('contacts.update'),
	'contacts.verifyIds': emarsysSchemaEntry('contacts.verifyIds'),
	'emailCampaigns.blocklistEntries': emarsysSchemaEntry(
		'emailCampaigns.blocklistEntries',
	),
	'emailCampaigns.copyEmailCampaign': emarsysSchemaEntry(
		'emailCampaigns.copyEmailCampaign',
	),
	'emailCampaigns.create': emarsysSchemaEntry('emailCampaigns.create'),
	'emailCampaigns.deleteEmailCampaign': emarsysSchemaEntry(
		'emailCampaigns.deleteEmailCampaign',
	),
	'emailCampaigns.finalizeMultilanguageEmailCampaign': emarsysSchemaEntry(
		'emailCampaigns.finalizeMultilanguageEmailCampaign',
	),
	'emailCampaigns.get': emarsysSchemaEntry('emailCampaigns.get'),
	'emailCampaigns.getEmailCampaignCategories': emarsysSchemaEntry(
		'emailCampaigns.getEmailCampaignCategories',
	),
	'emailCampaigns.getEmailCampaignLanguages': emarsysSchemaEntry(
		'emailCampaigns.getEmailCampaignLanguages',
	),
	'emailCampaigns.getEmailResponseMetricsAndDeliverabilityResults':
		emarsysSchemaEntry(
			'emailCampaigns.getEmailResponseMetricsAndDeliverabilityResults',
		),
	'emailCampaigns.getUrlLaunchedEmailCampaignContent': emarsysSchemaEntry(
		'emailCampaigns.getUrlLaunchedEmailCampaignContent',
	),
	'emailCampaigns.launchEmailCampaign': emarsysSchemaEntry(
		'emailCampaigns.launchEmailCampaign',
	),
	'emailCampaigns.launchEmailCampaignVirtualContacts': emarsysSchemaEntry(
		'emailCampaigns.launchEmailCampaignVirtualContacts',
	),
	'emailCampaigns.list': emarsysSchemaEntry('emailCampaigns.list'),
	'emailCampaigns.listEmailCampaignLaunches': emarsysSchemaEntry(
		'emailCampaigns.listEmailCampaignLaunches',
	),
	'emailCampaigns.listPersonalizationAlternateTexts': emarsysSchemaEntry(
		'emailCampaigns.listPersonalizationAlternateTexts',
	),
	'emailCampaigns.listProgramsUsingEmailCampaign': emarsysSchemaEntry(
		'emailCampaigns.listProgramsUsingEmailCampaign',
	),
	'emailCampaigns.previewEmailCampaignContents': emarsysSchemaEntry(
		'emailCampaigns.previewEmailCampaignContents',
	),
	'emailCampaigns.queryDeliveryStatus': emarsysSchemaEntry(
		'emailCampaigns.queryDeliveryStatus',
	),
	'emailCampaigns.queryEmailResponseMetricsAndDeliverability':
		emarsysSchemaEntry(
			'emailCampaigns.queryEmailResponseMetricsAndDeliverability',
		),
	'emailCampaigns.sendTestEmail': emarsysSchemaEntry(
		'emailCampaigns.sendTestEmail',
	),
	'emailCampaigns.stopEmailCampaign': emarsysSchemaEntry(
		'emailCampaigns.stopEmailCampaign',
	),
	'emailCampaigns.unsubscribeContactFromEmailCampaign': emarsysSchemaEntry(
		'emailCampaigns.unsubscribeContactFromEmailCampaign',
	),
	'emailCampaigns.updateEmailCampaign': emarsysSchemaEntry(
		'emailCampaigns.updateEmailCampaign',
	),
	'emailCampaigns.updateEmailCampaignRecipientSource': emarsysSchemaEntry(
		'emailCampaigns.updateEmailCampaignRecipientSource',
	),
	'emailCampaigns.versionEmailCampaign': emarsysSchemaEntry(
		'emailCampaigns.versionEmailCampaign',
	),
	'emailTemplates.getEmailTemplate': emarsysSchemaEntry(
		'emailTemplates.getEmailTemplate',
	),
	'emailTemplates.listEmailTemplates': emarsysSchemaEntry(
		'emailTemplates.listEmailTemplates',
	),
	'events.create': emarsysSchemaEntry('events.create'),
	'events.delete': emarsysSchemaEntry('events.delete'),
	'events.get': emarsysSchemaEntry('events.get'),
	'events.list': emarsysSchemaEntry('events.list'),
	'events.listUsesOfExternalEvent': emarsysSchemaEntry(
		'events.listUsesOfExternalEvent',
	),
	'events.trigger': emarsysSchemaEntry('events.trigger'),
	'events.triggerWishlistUpdate': emarsysSchemaEntry(
		'events.triggerWishlistUpdate',
	),
	'events.update': emarsysSchemaEntry('events.update'),
	'fields.createField': emarsysSchemaEntry('fields.createField'),
	'fields.deleteField': emarsysSchemaEntry('fields.deleteField'),
	'fields.listAvailableChoicesOfASingleField': emarsysSchemaEntry(
		'fields.listAvailableChoicesOfASingleField',
	),
	'fields.listAvailableChoicesOfMultipleField': emarsysSchemaEntry(
		'fields.listAvailableChoicesOfMultipleField',
	),
	'fields.listAvailableFields': emarsysSchemaEntry(
		'fields.listAvailableFields',
	),
	'forms.listCustomerForms': emarsysSchemaEntry('forms.listCustomerForms'),
	'forms.triggerContactRegistration': emarsysSchemaEntry(
		'forms.triggerContactRegistration',
	),
	'media.createMediaDatabaseFolder': emarsysSchemaEntry(
		'media.createMediaDatabaseFolder',
	),
	'media.deleteMediaDatabaseFile': emarsysSchemaEntry(
		'media.deleteMediaDatabaseFile',
	),
	'media.getMediaDatabaseFile': emarsysSchemaEntry(
		'media.getMediaDatabaseFile',
	),
	'media.listMediaDatabaseFiles': emarsysSchemaEntry(
		'media.listMediaDatabaseFiles',
	),
	'media.listMediaDatabaseFolders': emarsysSchemaEntry(
		'media.listMediaDatabaseFolders',
	),
	'media.uploadFileIntoMediaDatabase': emarsysSchemaEntry(
		'media.uploadFileIntoMediaDatabase',
	),
	'programs.deleteProgram': emarsysSchemaEntry('programs.deleteProgram'),
	'programs.listPrograms': emarsysSchemaEntry('programs.listPrograms'),
	'reporting.requestEmailReportingV2CampaignsResponseSummaryFilter':
		emarsysSchemaEntry(
			'reporting.requestEmailReportingV2CampaignsResponseSummaryFilter',
		),
	'sections.createSectionInTemplateBasedEmailCampaign': emarsysSchemaEntry(
		'sections.createSectionInTemplateBasedEmailCampaign',
	),
	'sections.deleteSectionFromTemplateBasedEmailCampaign': emarsysSchemaEntry(
		'sections.deleteSectionFromTemplateBasedEmailCampaign',
	),
	'sections.getSectionOfTemplateBasedEmailCampaign': emarsysSchemaEntry(
		'sections.getSectionOfTemplateBasedEmailCampaign',
	),
	'sections.listSectionsInTemplateBasedEmailCampaign': emarsysSchemaEntry(
		'sections.listSectionsInTemplateBasedEmailCampaign',
	),
	'sections.updateSectionOfTemplateBasedEmailCampaign': emarsysSchemaEntry(
		'sections.updateSectionOfTemplateBasedEmailCampaign',
	),
	'segments.countContactsInSegment': emarsysSchemaEntry(
		'segments.countContactsInSegment',
	),
	'segments.createSegment': emarsysSchemaEntry('segments.createSegment'),
	'segments.deleteSegment': emarsysSchemaEntry('segments.deleteSegment'),
	'segments.getSegmentContactCriteria': emarsysSchemaEntry(
		'segments.getSegmentContactCriteria',
	),
	'segments.listSegments': emarsysSchemaEntry('segments.listSegments'),
	'segments.lookUpContactInSegment': emarsysSchemaEntry(
		'segments.lookUpContactInSegment',
	),
	'segments.pollStatusContactSegmentBatch': emarsysSchemaEntry(
		'segments.pollStatusContactSegmentBatch',
	),
	'segments.pollStatusContactSegmentSingle': emarsysSchemaEntry(
		'segments.pollStatusContactSegmentSingle',
	),
	'segments.runContactSegmentBatch': emarsysSchemaEntry(
		'segments.runContactSegmentBatch',
	),
	'segments.runContactSegmentSingle': emarsysSchemaEntry(
		'segments.runContactSegmentSingle',
	),
	'segments.updateContactCriteriaInSegment': emarsysSchemaEntry(
		'segments.updateContactCriteriaInSegment',
	),
	'trackedLinks.createTrackedLinkInEmailCampaign': emarsysSchemaEntry(
		'trackedLinks.createTrackedLinkInEmailCampaign',
	),
	'trackedLinks.listLinkCategories': emarsysSchemaEntry(
		'trackedLinks.listLinkCategories',
	),
	'trackedLinks.listTrackedLinksInEmailCampaign': emarsysSchemaEntry(
		'trackedLinks.listTrackedLinksInEmailCampaign',
	),
	'trackedLinks.updateTrackedLinkInEmailCampaign': emarsysSchemaEntry(
		'trackedLinks.updateTrackedLinkInEmailCampaign',
	),
} satisfies RequiredPluginEndpointSchemas<typeof emarsysEndpointsNested>;

export const emarsysEndpointMeta = {
	'accounts.createAdministratorAccount': {
		riskLevel: 'destructive',
		description: 'Creates a new administrator account.',
	},
	'accounts.getAccountLanguages': {
		riskLevel: 'read',
		description: 'Returns the list of available languages of the account.',
	},
	'accounts.getAdministrator': {
		riskLevel: 'read',
		description:
			"Returns the details of an admininstrator user of the customer's account.",
	},
	'accounts.getSettings': {
		riskLevel: 'read',
		description:
			'Returns the current settings of the specified customer account, such as timezone or name.',
	},
	'accounts.getUserInterfaceLanguages': {
		riskLevel: 'read',
		description:
			'Returns the list of available user interface languages of the Emarsys application.',
	},
	'accounts.listAccessLevels': {
		riskLevel: 'read',
		description:
			"Returns the list of available access levels for the customer's account.",
	},
	'accounts.listAdministratorAccounts': {
		riskLevel: 'read',
		description:
			"Returns a list of administrator users of the customer's account.",
	},
	'accounts.listAdministratorStartPages': {
		riskLevel: 'read',
		description:
			'Lists the start pages where administrators are redirected to on login.',
	},
	'accounts.updateAdministratorAccount': {
		riskLevel: 'destructive',
		description: 'Modifies the properties of an administrator account.',
	},
	'autoImportProfiles.create': {
		riskLevel: 'write',
		description:
			'Creates a new Auto-import Profile with the parameters you specify in the request body. No need to provide a name, the system names the new profile and it can be read in the reply.',
	},
	'autoImportProfiles.deleteAutoimportProfile': {
		riskLevel: 'destructive',
		description: 'Deletes the specified auto-import profile.',
	},
	'autoImportProfiles.getAutoimportProfile': {
		riskLevel: 'read',
		description: 'Returns the details of the specified auto-import profile.',
	},
	'autoImportProfiles.listAutoimportProfiles': {
		riskLevel: 'read',
		description: 'Lists all auto-import profiles.',
	},
	'conditionalTextRules.listConditionalTextRules': {
		riskLevel: 'read',
		description:
			'Returns a list of conditional text rules. Use conditional text to tailor the content of an email campain to your customers.',
	},
	'contactLists.addContactsToContactList': {
		riskLevel: 'write',
		description:
			'Adds new contacts to an existing contact list. Note: The number of items must not exceed 1000.',
	},
	'contactLists.countContacts': {
		riskLevel: 'read',
		description: 'Returns the number of contacts in a contact list.',
	},
	'contactLists.create': {
		riskLevel: 'write',
		description:
			'Creates or updates a contact list with the provided parameters. Note: The number of items must not exceed 1000.',
	},
	'contactLists.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a contact list. Note: Contacts in the list are not affected. Warning: If a contact list is used in a combined segment, you cannot delete it (error ``400``, reply ``3008``).',
	},
	'contactLists.list': {
		riskLevel: 'read',
		description: 'Returns a list of the available contact lists.',
	},
	'contactLists.listContactIds': {
		riskLevel: 'read',
		description:
			'Returns a list of contact identifiers (`contactIds`) from the contact list. Example https://api.emarsys.net/api/v3/contactlist/123456789/contactIds?$skiptoken=330&$top=10000.',
	},
	'contactLists.removeContactsFromContactList': {
		riskLevel: 'destructive',
		description:
			'Removes contacts from an existing contact list. Note: The number of items must not exceed 1000.',
	},
	'contactLists.rename': {
		riskLevel: 'write',
		description: 'Renames an existing contact list.',
	},
	'contactLists.replace': {
		riskLevel: 'destructive',
		description: 'Overwrites an existing contact list.',
	},
	'contactSources.deleteContactSource': {
		riskLevel: 'destructive',
		description: 'Deletes an existing contact source.',
	},
	'contactSources.listContactSources': {
		riskLevel: 'read',
		description:
			'List Contact Sources in the connected SAP Engagement Cloud account.',
	},
	'contacts.create': {
		riskLevel: 'write',
		description:
			'Creates new contacts, returns their automatically generated unique identifier (`id`), and maps their data to the relevant fields using the respective field identifiers. For details, see Concepts. > Important: If you use a custom field for `key_id` during customer identification, this field has to be indexed. This can be requested by raising a support ticket at our Help Portal. > Caution: The endpoint is sensitive to race conditions for the same contact identifier. Simultaneous or near-simultaneous calls can result in conflicts. If you receive a `Contact with the external id already exists` message but no contact is created, please retry the operation. Note: The example below in the Request Body section shows the scenario when multiple contacts are created. However, when only a single contact is to be added, the following JSON structure must be used: ``` { "key_id" : "3", "3" : "johndoe@example.com", "1" : "John", "2" : "Doe" } ``` To consider: - The maximum payload size is 10 MB, therefore the maximum number of new contacts per call depends on the amount of data per contact. - The maximum batch size is 1000 contacts per call. Note: Due to limitations of API specification languages, dynamic keys are indicated by curly brackets or by a regex pattern. Important: When Exporting updated contacts, contacts that were updated through this endpoint will only be exported if their email address or opt-in status were updated.',
	},
	'contacts.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a single or multiple contacts. If the provided identifier is not unique (such as email or custom field value), duplicate contacts are not deleted. The maximum batch size is 1000 contacts per call. Important: This action cannot be reverted, and removes all existing data associated with the contact. To *unsubscribe* contacts, set their opt-in status to *false* instead. Note: Due to limitations of API specification languages, dynamic keys are indicated by curly brackets or by a regex pattern.',
	},
	'contacts.getData': {
		riskLevel: 'read',
		description:
			'Returns the field values of the contacts specified by either their internal identifiers or by a custom property. It is recommended to use the `id` or `uid` fields to identify contacts in order to avoid conflicts when using a non-unique field, such as `email`. For details about customer identifiers and properties, see Concepts. Note: The maximum number of objects per request is 1000. >When a contact is not found, the reply code is still `200`. The reply text makes this clear by the message: No contact found. > >If all contact identifiers given in a call fail to parse, the result will be ``false`` and not an array. Possible reasons for the ``false`` result: >- incorrect contact ``id`` or ``key`` format >- typo >- contact ``id`` does not exist in the database.',
	},
	'contacts.listData': {
		riskLevel: 'read',
		description:
			'Returns a list of the values of the specified field as well as the related contact identifiers (`id`). See Concepts for details. Example: The field identifier *1* returns the first names of all contacts. >*Tip: You can use the Postman Collection to test the endpoint.',
	},
	'contacts.update': {
		riskLevel: 'write',
		description:
			'Updates multiple contacts, or creates them if they do not exist. It is recommended to use the `id` or `uid` fields to identify contacts in order to avoid conflicts when using a non-unique field, such as `email`. You can also create a new contact and add it to an exsiting contact list *in one go* using this command with the optional `contact_list_id` parameter. For details, see Concepts. > Important: If you use a custom field for `key_id` during customer identification, this field has to be indexed. This can be requested by raising a support ticket at our Help Portal. > Caution: The `create_if_not_exists` parameter is designed as a convenience feature to streamline API integrations by eliminating the need for clients to check a contact\'s existence before updating. When this parameter is enabled, the API will internally verify the contact\'s existence and, if necessary, create a new contact before proceeding with the update. > Key considerations: > - If the contact already exists, the response will return its existing string ID. > - If the contact does not exist, it will be created automatically, and its assigned ID will follow the response format of the Create Contacts API—meaning it will be an integer. > Caution: The `create_if_not_exists` parameter may cause race conditions. Simultaneous or near-simultaneous calls for the same contact identifier can result in conflicts. If you receive a `Contact with the external id already exists` message but no contact is created, please retry the operation. Notes: - The maximum payload size is 8 MB, therefore the maximum number of contacts per call depends on the amount of data per contact. - The maximum batch size is 1000 contacts per call. - Only use the values *1*, *2*, or *null* to update opt-in status. Boolean string literals are not supported. For details, see Automated double opt-in program and the Manage Double Opt-in for Contacts use case. - Updating a contact is an idempotent method, meaning that it can be called multiple times with the same outcome. Note that as a `PUT` request, it replaces all contact information for the contact fields included in the request body (only for the contacts specified in the request), so please make sure that you either: a) include only the fields you want to update, or b) populate all the current field values and then add a new value to the fields that need to be updated. - In case you are using the `setEmail` Web Extend command to identify your customers, whenever an update is done by your customers in their email addresses, please make sure to set the `predictUserID` and the `predictSecret` fields to `""` (empty) in the payload. This is done to make sure that a new Predict user ID is created for them as soon as the web behavior field updates take place, usually within 2 hours. Only in this 2-hour period are personalized recommendations not available to view. - When using this endpoint to unsubscribe contacts from an email campaign, also do register the unsubscribe with the /v3/email/unsubscribe call. - If you want to update a single-choice field, use the `choice` identifier that you can find out via List Available Choices of a Single-choice Field. Do not use `sort_id` to specify a choice or a field. For further details, see our help portal. - Updating multi-choice fields is also possible. The following is a simple verification example for this scenario: `` PUT https://api.emarsys.net/api/v3/contact/?create_if_not_exists=1 `` ```json { "3": "myemail@gmail.com", "8765": [ "foo", "bar", "baz", "qux" ], "key_id": "3" } ``` See Create Contacts for more information on contact details. > Important: Due to limitations of API specification languages, dynamic keys are not yet supported in query strings on the interactive demo page (Try it out). We are working on this issue. Tip: You can use the Postman Collection to test the endpoint. Important: When Exporting updated contacts, contacts that were updated through this endpoint will only be exported if their email address or opt-in status were updated.',
	},
	'contacts.verifyIds': {
		riskLevel: 'read',
		description:
			'Generates a list of existing contacts and errors indexed by the specified key identifier. For details about contact identifiers, see Concepts. Errors are collected in the following cases: - The provided key identifier is invalid - No contact is found - More than one contact is found with the same key value.',
	},
	'emailCampaigns.blocklistEntries': {
		riskLevel: 'destructive',
		description:
			'Adds emails and domains to the internal blocklist. Blocklisted entries are not participating in any campaign. Note: The maximum batch size is 1000 emails and 1000 domains per call.',
	},
	'emailCampaigns.copyEmailCampaign': {
		riskLevel: 'write',
		description:
			'Makes a copy of an email campaign, optionally with a new name.',
	},
	'emailCampaigns.create': {
		riskLevel: 'write',
		description:
			'Creates an email campaign with the specified parameters. Note: For further information about creating emails with transaction-specific content, see Using the API to Create Triggered Messages and Capturing Transactional Content. For the list of possible campaign related placeholders, see Email personalization placeholders. To disable the automatic link-tracking temporarily when creating an email campaign use `keep_raw_html` and `keep_raw_text` with the value of `1` in the call: ``` "keep_raw_html": 1, "keep_raw_text": 1 ```.',
	},
	'emailCampaigns.deleteEmailCampaign': {
		riskLevel: 'destructive',
		description: 'Deletes an email campaign.',
	},
	'emailCampaigns.finalizeMultilanguageEmailCampaign': {
		riskLevel: 'destructive',
		description:
			'During A/B testing of multi-language campaigns, two versions are sent to contacts with the same mother tongue living in the same country. Once the A/B testing is completed, finalize the email campaign using this endpoint. Contacts in the specified countries will then receive the successful version in their own languages. Note: This endpoint is only available if the *Multi-language Email Campaigns* feature is enabled for your account. Contact Emarsys Support for details.',
	},
	'emailCampaigns.get': {
		riskLevel: 'read',
		description:
			'Returns the details of an email campaign, such as content and attributes, including personalized text and HTML source.',
	},
	'emailCampaigns.getEmailCampaignCategories': {
		riskLevel: 'read',
		description:
			'Returns the alphabetized list of email campaign categories available for creating email campaigns.',
	},
	'emailCampaigns.getEmailCampaignLanguages': {
		riskLevel: 'read',
		description:
			'Returns a list of languages available for creating emails. For a list of supported languages, see Language codes.',
	},
	'emailCampaigns.getEmailResponseMetricsAndDeliverabilityResults': {
		riskLevel: 'read',
		description:
			'Returns a list of contacts requested on the Query email response metrics and deliverability endpoint. For more information about response metrics and deliverability, see Email Response Metrics Explained. Note: You must start polling this endpoint within two minutes from the initial request on the Query email response metrics and deliverability endpoint. The results are available for two hours after the initial query.',
	},
	'emailCampaigns.getUrlLaunchedEmailCampaignContent': {
		riskLevel: 'read',
		description:
			'Returns the URL of a launched email campaign’s content for the specified contact. This endpoint does not work for deleted campaigns, it returns the http error `400 6003`. However, deactivated campaigns can still be queried. > Please note that the endpoint does not return campaigns with the status `TESTED`, for example A/B testing campaigns.',
	},
	'emailCampaigns.launchEmailCampaign': {
		riskLevel: 'destructive',
		description:
			'Initiates the launch of an existing email campaign. The actual launch takes place once the request is processed. This endpoint launches a campaign to receipients already in the Emarsys contact database. If the contacts are not imported yet (virtual contacts), use the Launch an Email Campaign to Virtual Contacts (Broadcast) endpoint instead. Important: This is an asynchronous operation, and may take a couple of minutes to complete. The request initiates a background job and returns an identifier. Poll the Get Email Campaign Data endpoint to track the launch progress. Check the `api_status` and `api_error` parameters for the current status. Tip: Configure the recipient segment or contact list using the Create an Email Campaign endpoint. Note: A successful launch request may result in a failed launch, if the campaign is not properly configured. For example, a missing email subject or unspecified recipient list prevents a launch.',
	},
	'emailCampaigns.launchEmailCampaignVirtualContacts': {
		riskLevel: 'destructive',
		description:
			'Launches an email campaign to contacts who are not in the Emarsys contact database (virtual contacts). Important: Because no personalization data is available for virtual contacts, the email address and all personalization data must be provided in the payload of the request. Note: You can launch a campaign to a single contact on this endpoint at a time.',
	},
	'emailCampaigns.list': {
		riskLevel: 'read',
		description:
			'Returns a list of existing email campaigns. Filter the results by specifying a campaign by its identifier, set a date range, or use other query parameters. Note: It is recommended to list campaigns in shorter date ranges when requesting a large amount of data.',
	},
	'emailCampaigns.listEmailCampaignLaunches': {
		riskLevel: 'read',
		description:
			'Lists all launches of an email campaign, including the launch identifier, date, and status of each individual launch.',
	},
	'emailCampaigns.listPersonalizationAlternateTexts': {
		riskLevel: 'read',
		description:
			'Returns the list of email personalization fields with alternative values, and shows if personalization is omitted.',
	},
	'emailCampaigns.listProgramsUsingEmailCampaign': {
		riskLevel: 'read',
		description:
			'Returns a list of AC programs that use the specified email campaign.',
	},
	'emailCampaigns.previewEmailCampaignContents': {
		riskLevel: 'read',
		description: 'Returns the HTML, plain text or mobile version of the email.',
	},
	'emailCampaigns.queryDeliveryStatus': {
		riskLevel: 'read',
		description: 'Returns the delivery status of an email campaign.',
	},
	'emailCampaigns.queryEmailResponseMetricsAndDeliverability': {
		riskLevel: 'read',
		description:
			'Returns a list of contacts based on the requested response metrics or deliverability status. For example, it queries all contacts in the specified campaign who opened emails in the specified timeframe. For more information about response metrics and deliverability, see Email Response Metrics Explained. Important: This is an asynchronous operation, and may take a couple of minutes to complete. The request initiates a background job and returns an identifier. Start polling the Get email response metric and deliverability results endpoint within two minutes using the returned query identifier for metrics and deliverability data. Note: This endpoint is rate limited and accepts only one request per minute. Note: The start and end date values added to the query respect the accounts\' timezone. This means that account timezone is taken into account in the response data. > Important: When specifying a date range, only the `date` part is used for filtering — the time component (HH:MM) is ignored. To specify a single calendar day, set `start_date` to that day and `end_date` to the next day: > > `"start_date": "2026-06-19" "end_date": "2026-06-20"`.',
	},
	'emailCampaigns.sendTestEmail': {
		riskLevel: 'destructive',
		description:
			'Sends a test email to the specified recipient list, segment, or contact list. Recipient list types cannot be combined. Note: The number of recipients must be less than 50. Additional recipients are ignored.',
	},
	'emailCampaigns.stopEmailCampaign': {
		riskLevel: 'destructive',
		description:
			'Stops an exiting email campaign, depending on its type. - Deactivates triggered email campaigns. Until the campaign is reactivated, any associated events are ignored and the campaign is not launched. For details and on-event mail stream statuses, see Triggered Email User Guide. - Aborts or unschedules transactional campaigns. Aborted campaigns cannot be rescheduled, while unscheduled ones revert to *In Design* status. Note: Already launched campaigns used in an Automation Center program cannot be stopped.',
	},
	'emailCampaigns.unsubscribeContactFromEmailCampaign': {
		riskLevel: 'destructive',
		description:
			"This endpoint is for reporting purposes only. No real changes are carried out for any contacts. Opt-in and other values remain the same. The contacts technically remain eligible to receive marketing content. Registers an unsubscribe event to remove the specified contact from an email campaign. Think of this as merely registering a request, no other acion is taken, the removal is not done yet. Use the Update contacts endpoint to perform the actual unsubscribe.'.",
	},
	'emailCampaigns.updateEmailCampaign': {
		riskLevel: 'write',
		description:
			'Updates an email campaign with the specified parameters. Email campaigns are locked during updates to prevent overlapping concurrent updates that may cause problems. A new update process can be started only after the one in progress has finished. You cannot make an update request while there is an on-going update. Note: Already launched campaigns cannot be modified. Important: This endpoint does not work with VCE campaigns. Updating VCE campaigns must be done through the UI.',
	},
	'emailCampaigns.updateEmailCampaignRecipientSource': {
		riskLevel: 'destructive',
		description:
			'The recipient source is filtered by the specified segment or contact list. To narrow the recipient list further, provide exclusion filters. Important: If you do not explicitly set any exclusion filters, all existing exclusions are removed from the campaign.',
	},
	'emailCampaigns.versionEmailCampaign': {
		riskLevel: 'write',
		description:
			'Creates a new child version of the specified email campaign. Versioned campaigns are optimal for A/B testing, and can be manipulated as a separate email campaign through the API. Tip: List all versions of an email campaign with `root_campaign_id` filter on the List email campaigns endpoint.',
	},
	'emailTemplates.getEmailTemplate': {
		riskLevel: 'read',
		description:
			'Returns the data of an email template. Note: This endpoint is not compatible with VCE (block-based) e-mail templates.',
	},
	'emailTemplates.listEmailTemplates': {
		riskLevel: 'read',
		description:
			'Returns a list of all templates, including their names and identifiers. Note: This endpoint is not compatible with VCE (block-based) e-mail templates.',
	},
	'events.create': {
		riskLevel: 'write',
		description:
			'Creates an external event with the specified name in order to allow your external program, such as a CMS or CRM to trigger an Emarsys event.',
	},
	'events.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes an external event. Note: Deleting an event has no effect on any programs or email campaigns linked to the event.',
	},
	'events.get': {
		riskLevel: 'read',
		description:
			'Returns the name of the external event specified by its identifier.',
	},
	'events.list': {
		riskLevel: 'read',
		description:
			'Lists external event names and identifiers. Use the returned identifiers to trigger emails or programs.',
	},
	'events.listUsesOfExternalEvent': {
		riskLevel: 'read',
		description:
			'Lists the identifiers of the automation programs and emails that the specified external event triggers or is used in. Returns Automation Center and Interactions program identifiers and email identifiers. Note: Emails must be in the *launched* state in order to appear.',
	},
	'events.trigger': {
		riskLevel: 'destructive',
		description:
			'Activates a named external event trigger for a specified contact. ### `event_time` parameter If the `event_time` parameter is added to the request, it will be used as the time of event in Interactions. The parameter has to be in one of the following formats: - 2007-03-01T13:00:00Z - 2007-03-01T13:00:00.000Z. If the `event_time` is not provided, we will continue to use the time when the event was processed by Emarsys. If invalid `event_time` is provided (it is set, but not matching the above formats), an error will be provided and the event will not trigger either emails, Automation Center programs, or be used in Interactions. The `event_time` parameter is checked at the same level as `trigger_id`, e.g. in the first level for single contact case and within the contacts array for the batch use case. For more information on the new parameter, please contact Emarsys Support. >Note: The optional field `trigger_id` is used for deduplication that you can define for each trigger. If an event is sent multiple times with the same `trigger_id`, only the first one will be processed. If these IDs differ or are missing, the triggers are considered different and all of them will be processed. From May 15, 2023 on, this change also applies to Automation Center programs starting with the External Event entry point that contains Send email nodes. Please make sure that you use this field appropriately until the mentioned date. Programs using the `trigger_id` field inappropriately might result in unique events being dropped. For further assistance, please contact your Client Success Manager. ### Prerequisites - If you synchronize your contact data using your own unique identifier in your system, a custom contact field `externalId` must exist as the external identifier. To create one, use the Create a field endpoint or go to Admin > Field Editor > New in the Emarsys application. For details on contact identifiers, see Concepts. >Note: Using external field identifiers is the recommended method for identifying contacts. However, you can use other Emasys system fields as well, such as email. For details, see Contact system fields. - The specified contact must exist in the Emarsys database to trigger an event. - The external event has been created using the API endpoint Create an External Event, or in the Emarsys application. See Using External Events for details. - The field identifier is required to create contacts with custom fields. List the field identifiers at the List available fields endpoint or go to Admin > Field Editor in the Emarsys application. Notes - The maximum number of objects per request is 1000. - Do not use the `ems_event_time` key under `data` as this is reserved for internal use. Values sent with this key are ignored. - New to triggered emails? See Triggered Email - Overview for an introduction. - For further information about creating emails with transaction-specific content, see Creating Transactional Emails. - For the list of possible campaign-related placeholders, see Email personalization placeholders. ### Payload Structure >Note: The payload size of external events is limited to 1 MB. You can trigger an event in different ways as a single or batch request, depending on the content of the email. - Global variables are accessible in the entire content of the email, and useful for defining general properties, such the as name of your customer. - The scope of section variables are limited to the defined section group. Each section variable in the group adds a copy of the referenced content. - Emarsys Scripting Language (ESL) variables allow you to define custom content, but not compatible with section groups. The `data` element of the payload contains the variables of the mail, as follows: | Variable Type | Description | Restrictions | | --- | --- | --- | global | Contains variables of global scope of the email. | Applies to all variants. | | {section_group_name} | Contains variables of the named section group. | Can be paired with global variables, but mutually exclusive with ESL variables. | | {twig_variable} | Contains ESL variables. | Can be paired with global variables, but mutually exclusive with section variables. | The payload structure also depends on whether the request is a single or batch call. The following examples show all variants. Note: The definition below and the interactive demo feature illustrates a batch call. ```json { "key_id": 3, "external_id": "test@example.com", "data": { "section_group1": [ { "section_variable1": "some_value", "section_variable2": "another_value" }, { "section_variable1": "yet_another_value", "section_variable2": "one_more_value" } ], "global": { "global_variable1": "global_value", "global_variable2": "another_global_value" } }, "attachment": [ { "filename": "example.pdf", "data": "ZXhhbXBsZQo=" } ] } ``` ```json { "key_id": 3, "external_id": "test@example.com", "data": { "global": { "global_variable1": "global_value", "global_variable2": "another_global_value" }, "twig_variable1": "first_value", "twig_variable2": "another_value" }, "attachment": [ { "filename": "example.pdf", "data": "ZXhhbXBsZQo=" } ] } ``` ```json { "key_id": 3, "contacts": [ { "external_id": "test@example.com", "data": { "section_group1": [ { "section_variable1": "some_value", "section_variable2": "another_value" }, { "section_variable1": "yet_another_value", "section_variable2": "one_more_value" } ], "global": { "global_variable1": "global_value", "global_variable2": "another_global_value" } }, "attachment": [ { "filename": "example.pdf", "data": "ZXhhbXBsZQo=" } ] } ] } ``` ```json { "key_id": 3, "contacts": [ { "external_id": "test@example.com", "data": { "global": { "global_variable1": "global_value", "global_variable2": "another_global_value" }, "twig_variable1": "first_value", "twig_variable2": "another_value" }, "attachment": [ { "filename": "example.pdf", "data": "ZXhhbXBsZQo=" } ] } ] } ``` #### Types of 200 OK messages There are four types of `200 OK` messages we return, depending on whether Interactions advanced features are enabled, and whether the request is a single or a batch call. The four versions differ in what is included in the "data" object. The following table summarizes how the possible `200 OK` versions differ based on the scenario in which they are sent: | | Interactions advanced features not enabled | Interactions advanced features enabled | | ---------------------- | ------------------------ | ------------------------------------ | | Single contact trigger | { } - `200(a)` | { "connectedTo" } - `200(c)` | | Batch contact trigger | { "ids" , "errors" } - `200(b)` | { "ids" , "errors" , "connectedTo" } - `200(d)` | You can find an example for each version (`a`, `b`, `c`, `d`) at the end of this section. For customers who have Interactions advanced features enabled, this endpoint returns a `200 OK` response even if the event is not configured to trigger an automated program or an email campaign launch (e.g. the AC program it was linked to has been deleted). In the response body, it is indicated whether any automated programs (AC or Interactions) or email campaigns are connected to the event. Customers who do not have Interactions advanced features enabled get a `400` error in such scenarios: `No program or campaign is triggered.` If event data is above the limit of 1 MB for the Interactions program, a warning will will inform you of the event not being valid for Interactions under `warnings`. ### Non-executable programs The functionality of this endpoint is status-sensitive with regard to the programs. It performs checks and behaves differently if the triggered external event is connected to a non-executable Automation program (AC or Interactions). To count as executable, the program needs to have one of the following statutses at the time of the event trigger: - Active - Testing - Paused - Failsafe - Error ### Checking Results There are two ways to check if the program was successfully triggered: - In the Emarsys application, go to the Analysis page of the program and verify that the number of sent emails has increased. - Include a test customer in the contact list and check if it receives the relevant email. ### Example Use Case When a customer clicks the *I want to learn more about this product* button in your webshop, call this endpoint to trigger the associated program, which sends out more information about your product. For more use cases, see: Send Batch Emails Personalize Your Email with Placeholders.',
	},
	'events.triggerWishlistUpdate': {
		riskLevel: 'destructive',
		description:
			'Activates a wishlist update event for the specified contacts. ### Prerequisites - If you synchronize your contact data using your own unique identifier in your system, a custom contact field `externalId` must exist as the external identifier. To create one, use the Create a field endpoint or go to Admin > Field Editor > New in the Emarsys application. For details on contact identifiers, see Concepts. >Note: Using external field identifiers is the recommended method for identifying contacts. However, you can use other Emasys system fields as well, such as email. For details, see Contact system fields. - The specified contact must exist in the Emarsys database to trigger an event. Notes - The maximum number of objects per request is 1000. - The maximum size of a single event is 20kB. - For Emarsys to follow-up changes, it is beneficial to have an initial load: we recommend sending through the current wishlist state for all your contacts with their corresponding event time. From that point on, Emarsys can calculate changes from the states (wishlist contents).',
	},
	'events.update': {
		riskLevel: 'write',
		description: 'Updates the name of an external event.',
	},
	'fields.createField': {
		riskLevel: 'write',
		description:
			'Creates a new field in the contact database. Please note that you cannot create single- or multi-choice fields via the API, nor can you create more than one field at a time. Note: The endpoint replicates the functionality of the Field Generator in the Emarsys application. To manage fields, go to Admin > Field Editor > Create Field.',
	},
	'fields.deleteField': {
		riskLevel: 'destructive',
		description:
			'Deletes a custom contact field. Important: This action cannot be reverted, and removes all existing contact data associated with the field.',
	},
	'fields.listAvailableChoicesOfASingleField': {
		riskLevel: 'read',
		description:
			"Gives you a list of all available options for any given single or multi-choice field. Tip: See List customer forms for how to list forms and newsletters. If you want to update a contact's single choice field, use this endpoint to find out the relevant `choice` identifier.",
	},
	'fields.listAvailableChoicesOfMultipleField': {
		riskLevel: 'read',
		description:
			'Generates a list of all available options for the specified multi-choice field. Tip: See List customer forms for how to list forms and newsletters.',
	},
	'fields.listAvailableFields': {
		riskLevel: 'read',
		description: 'Generates a list of the available contact fields.',
	},
	'forms.listCustomerForms': {
		riskLevel: 'read',
		description:
			'Generates a list of all available forms designed to collect data from contacts, such as registration forms in a web page.',
	},
	'forms.triggerContactRegistration': {
		riskLevel: 'destructive',
		description:
			'Registers a contact in a form and triggers assigned campaigns. For details on the functionality, see New Contact Registrations.',
	},
	'media.createMediaDatabaseFolder': {
		riskLevel: 'write',
		description:
			'Creates a new folder in a specified existing parent folder in the Media Database.',
	},
	'media.deleteMediaDatabaseFile': {
		riskLevel: 'destructive',
		description: 'Removes a media file from the Media Database.',
	},
	'media.getMediaDatabaseFile': {
		riskLevel: 'read',
		description:
			'Returns the properties of a media file in the Media Database.',
	},
	'media.listMediaDatabaseFiles': {
		riskLevel: 'read',
		description:
			'Returns a list of all media files in the Media Database. Tip: Use the `folder` query parameter to only list files in a specific folder.',
	},
	'media.listMediaDatabaseFolders': {
		riskLevel: 'read',
		description:
			'Returns a list of all folders in the Media Database. Tip: Use the `folder` query parameter to only list subfolders of a specific folder.',
	},
	'media.uploadFileIntoMediaDatabase': {
		riskLevel: 'destructive',
		description:
			'Uploads a file to the Media Database in Base64 encoding. Notes - File names are case sensitive. - The upload limit is 5 MB for images, 16 MB for animations (including .gif and video formats), 100 MB for documents and 4 MB for other file formats. - Refer to uploaded files in email campaigns in the following format: ``` ``` > Please note that images uploaded before October 14, 2026, were limited to 16 MB.',
	},
	'programs.deleteProgram': {
		riskLevel: 'destructive',
		description: 'Deletes a specified Automation Center program.',
	},
	'programs.listPrograms': {
		riskLevel: 'read',
		description:
			'Returns a list of all available (not deleted) Automation Center programs for a customer.',
	},
	'reporting.requestEmailReportingV2CampaignsResponseSummaryFilter': {
		riskLevel: 'write',
		description:
			'> #### Important! > > Please note that the URL for this endpoint differs from other Emarsys Core API URLs. The host server for this endpoint is at: https://api.emarsys.net/api/email/reporting/v2 The endpoint returns the summary of the responses of multiple email campaigns.',
	},
	'sections.createSectionInTemplateBasedEmailCampaign': {
		riskLevel: 'write',
		description:
			'Adds a new section to a template-based email campaign with the specified parameters. Note: This endpoint is not compatible with VCE (block-based) e-mail templates.',
	},
	'sections.deleteSectionFromTemplateBasedEmailCampaign': {
		riskLevel: 'destructive',
		description:
			'Deletes a section from a template-based email campaign. Note: This endpoint is not compatible with VCE (block-based) e-mail templates.',
	},
	'sections.getSectionOfTemplateBasedEmailCampaign': {
		riskLevel: 'read',
		description:
			'Returns the details of a section of a template-based email campaign. Note: This endpoint is not compatible with VCE (block-based) e-mail templates.',
	},
	'sections.listSectionsInTemplateBasedEmailCampaign': {
		riskLevel: 'read',
		description:
			'Returns a list of sections used in the specified template-based email campaign. Note: This endpoint is not compatible with VCE (block-based) e-mail templates.',
	},
	'sections.updateSectionOfTemplateBasedEmailCampaign': {
		riskLevel: 'write',
		description:
			'Updates a content section of a template-based email campaign using the specified parameters. Note: This endpoint is not compatible with VCE (block-based) e-mail templates.',
	},
	'segments.countContactsInSegment': {
		riskLevel: 'read',
		description:
			'Provides the number of contacts in the specified segment. Note: This endpoint does not return data immediately because it requires further processing.',
	},
	'segments.createSegment': {
		riskLevel: 'write',
		description:
			'Creates a segment based on the specified contact and email behavior criteria. ### Overview Critera are represented as JSON object nodes in the request body. The relationship between the nodes is defined by the following: - Grouping operators link filter conditions with a logical AND or OR operator using the `type` property. - The node hierarchy correspond to the structure of the filters. For easier understanding of the nested contact criteria, see the configuration of filter conditions in the Emarsys application: !Filter conditions in the Emarsys application ### Node Structure Nodes can either be conjunctive or a criteria nodes. The function of each node is defined in the `type` property. - Conjunctive nodes: Nodes with a grouping operator `and` or `or` establish the relationship between parent and children nodes, and do not have any other property. - Criteria nodes: Nodes with the `criteria` property define a filter condition. | Criterion Type | Mandatory Properties | Optional Properties | | --- | --- | --- | | Contact criteria | - field - operator - value || | Behavior criteria | - criteria | - time_restriction | Important: - Either one contact or behavior criteria must be specified in the request. - Nested nodes are specified in a `children` array of the JSON payload. See the Request Body section for details. Note: Mobile behavior, geolocation, and Smart Insight criteria are not supported using the API at the moment.',
	},
	'segments.deleteSegment': {
		riskLevel: 'destructive',
		description:
			'Delete a Segment in the connected SAP Engagement Cloud account.',
	},
	'segments.getSegmentContactCriteria': {
		riskLevel: 'read',
		description:
			'Returns the contact criteria for the specified segment. For details on how the response body is structured, see Create a segment endpoint.',
	},
	'segments.listSegments': {
		riskLevel: 'read',
		description: 'Generates a list of segments.',
	},
	'segments.lookUpContactInSegment': {
		riskLevel: 'read',
		description:
			'Looks up a specific contact in a segment. If the segment includes the contact, returns `true`, otherwise returns `false`.',
	},
	'segments.pollStatusContactSegmentBatch': {
		riskLevel: 'read',
		description:
			'Poll this endpoint to check the status of a started segment run of multiple contacts. Once the process is completed, returns information on the contacts included in the segment. Note: Use the Run a Segment for Multiple Contacts endpoint to initiate the segment run. Note: The contact list created as a result of the segment run is available for at least 12 hours. You can find its ID in the response: `contact_list_id`.',
	},
	'segments.pollStatusContactSegmentSingle': {
		riskLevel: 'read',
		description:
			'Poll this endpoint to check the status of a started segment run of a single contact. Once the process is completed, returns whether the specified contact is included in the segment. Note: Use the Run a segment for a single contact endpoint to initiate the segment run and specify the contact.',
	},
	'segments.runContactSegmentBatch': {
		riskLevel: 'write',
		description:
			'Starts the segment calculation process and returns information on the included contacts. Important: Depending on the composition of the segment, the running time may take hours. Use the Poll the Status of a Segment Run for Multiple Contacts endpoint to check the status.',
	},
	'segments.runContactSegmentSingle': {
		riskLevel: 'write',
		description:
			'Checks whether the specified contact is included in a segment and starts the segment running process. Important: Depending on the composition of the segment, the running time may take hours. Use the Poll the status of a segment run for a single contact endpoint to check the status.',
	},
	'segments.updateContactCriteriaInSegment': {
		riskLevel: 'write',
		description:
			'Updates the contact criteria of a specific segment. For details on how the response body is structured, see Create a segment endpoint.',
	},
	'trackedLinks.createTrackedLinkInEmailCampaign': {
		riskLevel: 'write',
		description:
			'Creates a tracked link in the specified section of an email campaign. Note: Only template-based email campaigns have sections. The section identifier (`section_id`)of batch email campaigns is *1*.',
	},
	'trackedLinks.listLinkCategories': {
		riskLevel: 'read',
		description:
			'Returns the categories of links used in emails based on their type.',
	},
	'trackedLinks.listTrackedLinksInEmailCampaign': {
		riskLevel: 'read',
		description: 'Returns a list of all tracked links of an email campaign.',
	},
	'trackedLinks.updateTrackedLinkInEmailCampaign': {
		riskLevel: 'write',
		description:
			'Updates the URL parameter of a tracked link in an email campaign. Note: Template-based campaigns require that you update the section as well as the tracked link, as the link is also stored in the section.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof emarsysEndpointsNested>;
