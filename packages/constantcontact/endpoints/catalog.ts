// Generated with endpoints/operation-types.ts from ConstantContact's OpenAPI spec:
// one entry per operation in constantcontact-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { constantcontactSchemaEntry } from './openapi-schema';
import { createConstantContactOperation as op } from './operations';

export const constantcontactEndpointsNested = {
	account: {
		addEmail: op('account.addEmail'),
		addPhysicalAddress: op('account.addPhysicalAddress'),
		getCompanyLogo: op('account.getCompanyLogo'),
		getPhysicalAddress: op('account.getPhysicalAddress'),
		getSummary: op('account.getSummary'),
		getUserPrivileges: op('account.getUserPrivileges'),
		listEmails: op('account.listEmails'),
		updateCompanyLogo: op('account.updateCompanyLogo'),
		updatePhysicalAddress: op('account.updatePhysicalAddress'),
		updateSummary: op('account.updateSummary'),
	},
	activities: {
		addListMemberships: op('activities.addListMemberships'),
		addTags: op('activities.addTags'),
		deleteContacts: op('activities.deleteContacts'),
		deleteCustomFields: op('activities.deleteCustomFields'),
		deleteLists: op('activities.deleteLists'),
		deleteTags: op('activities.deleteTags'),
		downloadContactExport: op('activities.downloadContactExport'),
		exportContacts: op('activities.exportContacts'),
		get: op('activities.get'),
		importContactsCsv: op('activities.importContactsCsv'),
		importContactsJson: op('activities.importContactsJson'),
		list: op('activities.list'),
		removeListMemberships: op('activities.removeListMemberships'),
		removeTags: op('activities.removeTags'),
	},
	automations: {
		create: op('automations.create'),
		get: op('automations.get'),
		list: op('automations.list'),
		update: op('automations.update'),
	},
	campaignSchedules: {
		getPreview: op('campaignSchedules.getPreview'),
		list: op('campaignSchedules.list'),
		listSendHistory: op('campaignSchedules.listSendHistory'),
		schedule: op('campaignSchedules.schedule'),
		sendTest: op('campaignSchedules.sendTest'),
		unschedule: op('campaignSchedules.unschedule'),
	},
	campaigns: {
		create: op('campaigns.create'),
		delete: op('campaigns.delete'),
		deleteNonOpenerResend: op('campaigns.deleteNonOpenerResend'),
		get: op('campaigns.get'),
		getActivity: op('campaigns.getActivity'),
		getLegacyIdMappings: op('campaigns.getLegacyIdMappings'),
		list: op('campaigns.list'),
		listNonOpenerResends: op('campaigns.listNonOpenerResends'),
		rename: op('campaigns.rename'),
		scheduleNonOpenerResend: op('campaigns.scheduleNonOpenerResend'),
		updateActivity: op('campaigns.updateActivity'),
	},
	contactReports: {
		getActivitySummary: op('contactReports.getActivitySummary'),
		getCampaignPerformance: op('contactReports.getCampaignPerformance'),
		getOpenAndClickRates: op('contactReports.getOpenAndClickRates'),
		listTrackedActivities: op('contactReports.listTrackedActivities'),
	},
	contacts: {
		count: op('contacts.count'),
		create: op('contacts.create'),
		delete: op('contacts.delete'),
		get: op('contacts.get'),
		getLegacyIdMappings: op('contacts.getLegacyIdMappings'),
		getSmsEngagementHistory: op('contacts.getSmsEngagementHistory'),
		list: op('contacts.list'),
		resubscribe: op('contacts.resubscribe'),
		update: op('contacts.update'),
		upsertFromSignupForm: op('contacts.upsertFromSignupForm'),
	},
	customFields: {
		create: op('customFields.create'),
		delete: op('customFields.delete'),
		get: op('customFields.get'),
		list: op('customFields.list'),
		update: op('customFields.update'),
	},
	emailReports: {
		getActivitySummary: op('emailReports.getActivitySummary'),
		getCampaignSummary: op('emailReports.getCampaignSummary'),
		listActivityLinks: op('emailReports.listActivityLinks'),
		listBounces: op('emailReports.listBounces'),
		listCampaignSummaries: op('emailReports.listCampaignSummaries'),
		listClicks: op('emailReports.listClicks'),
		listForwards: op('emailReports.listForwards'),
		listNonOpeners: op('emailReports.listNonOpeners'),
		listOpens: op('emailReports.listOpens'),
		listOptOuts: op('emailReports.listOptOuts'),
		listSends: op('emailReports.listSends'),
		listUniqueOpens: op('emailReports.listUniqueOpens'),
	},
	events: {
		checkInTickets: op('events.checkInTickets'),
		copy: op('events.copy'),
		createDefault: op('events.createDefault'),
		get: op('events.get'),
		getRegistration: op('events.getRegistration'),
		list: op('events.list'),
		listRegistrations: op('events.listRegistrations'),
		undoCheckInTickets: op('events.undoCheckInTickets'),
		update: op('events.update'),
		updateRegistrationPaymentStatus: op(
			'events.updateRegistrationPaymentStatus',
		),
		updateRegistrationStatus: op('events.updateRegistrationStatus'),
	},
	landingPageReports: {
		listContactAdds: op('landingPageReports.listContactAdds'),
		listContactOpens: op('landingPageReports.listContactOpens'),
		listUniqueContactClicks: op('landingPageReports.listUniqueContactClicks'),
		listUniqueContactOpens: op('landingPageReports.listUniqueContactOpens'),
		listUniqueContactUpdates: op('landingPageReports.listUniqueContactUpdates'),
		listUniqueSmsOptIns: op('landingPageReports.listUniqueSmsOptIns'),
	},
	lists: {
		create: op('lists.create'),
		delete: op('lists.delete'),
		get: op('lists.get'),
		getLegacyIdMappings: op('lists.getLegacyIdMappings'),
		list: op('lists.list'),
		update: op('lists.update'),
	},
	segments: {
		create: op('segments.create'),
		delete: op('segments.delete'),
		get: op('segments.get'),
		list: op('segments.list'),
		rename: op('segments.rename'),
		update: op('segments.update'),
	},
	smsReports: {
		listCampaignSummaries: op('smsReports.listCampaignSummaries'),
	},
	social: {
		createPost: op('social.createPost'),
		listConnections: op('social.listConnections'),
		listHashtagGroups: op('social.listHashtagGroups'),
		listProfiles: op('social.listProfiles'),
	},
	tags: {
		create: op('tags.create'),
		delete: op('tags.delete'),
		get: op('tags.get'),
		list: op('tags.list'),
		update: op('tags.update'),
	},
} as const;

export const constantcontactEndpointSchemas = {
	'account.addEmail': constantcontactSchemaEntry('account.addEmail'),
	'account.addPhysicalAddress': constantcontactSchemaEntry(
		'account.addPhysicalAddress',
	),
	'account.getCompanyLogo': constantcontactSchemaEntry(
		'account.getCompanyLogo',
	),
	'account.getPhysicalAddress': constantcontactSchemaEntry(
		'account.getPhysicalAddress',
	),
	'account.getSummary': constantcontactSchemaEntry('account.getSummary'),
	'account.getUserPrivileges': constantcontactSchemaEntry(
		'account.getUserPrivileges',
	),
	'account.listEmails': constantcontactSchemaEntry('account.listEmails'),
	'account.updateCompanyLogo': constantcontactSchemaEntry(
		'account.updateCompanyLogo',
	),
	'account.updatePhysicalAddress': constantcontactSchemaEntry(
		'account.updatePhysicalAddress',
	),
	'account.updateSummary': constantcontactSchemaEntry('account.updateSummary'),
	'activities.addListMemberships': constantcontactSchemaEntry(
		'activities.addListMemberships',
	),
	'activities.addTags': constantcontactSchemaEntry('activities.addTags'),
	'activities.deleteContacts': constantcontactSchemaEntry(
		'activities.deleteContacts',
	),
	'activities.deleteCustomFields': constantcontactSchemaEntry(
		'activities.deleteCustomFields',
	),
	'activities.deleteLists': constantcontactSchemaEntry(
		'activities.deleteLists',
	),
	'activities.deleteTags': constantcontactSchemaEntry('activities.deleteTags'),
	'activities.downloadContactExport': constantcontactSchemaEntry(
		'activities.downloadContactExport',
	),
	'activities.exportContacts': constantcontactSchemaEntry(
		'activities.exportContacts',
	),
	'activities.get': constantcontactSchemaEntry('activities.get'),
	'activities.importContactsCsv': constantcontactSchemaEntry(
		'activities.importContactsCsv',
	),
	'activities.importContactsJson': constantcontactSchemaEntry(
		'activities.importContactsJson',
	),
	'activities.list': constantcontactSchemaEntry('activities.list'),
	'activities.removeListMemberships': constantcontactSchemaEntry(
		'activities.removeListMemberships',
	),
	'activities.removeTags': constantcontactSchemaEntry('activities.removeTags'),
	'automations.create': constantcontactSchemaEntry('automations.create'),
	'automations.get': constantcontactSchemaEntry('automations.get'),
	'automations.list': constantcontactSchemaEntry('automations.list'),
	'automations.update': constantcontactSchemaEntry('automations.update'),
	'campaignSchedules.getPreview': constantcontactSchemaEntry(
		'campaignSchedules.getPreview',
	),
	'campaignSchedules.list': constantcontactSchemaEntry(
		'campaignSchedules.list',
	),
	'campaignSchedules.listSendHistory': constantcontactSchemaEntry(
		'campaignSchedules.listSendHistory',
	),
	'campaignSchedules.schedule': constantcontactSchemaEntry(
		'campaignSchedules.schedule',
	),
	'campaignSchedules.sendTest': constantcontactSchemaEntry(
		'campaignSchedules.sendTest',
	),
	'campaignSchedules.unschedule': constantcontactSchemaEntry(
		'campaignSchedules.unschedule',
	),
	'campaigns.create': constantcontactSchemaEntry('campaigns.create'),
	'campaigns.delete': constantcontactSchemaEntry('campaigns.delete'),
	'campaigns.deleteNonOpenerResend': constantcontactSchemaEntry(
		'campaigns.deleteNonOpenerResend',
	),
	'campaigns.get': constantcontactSchemaEntry('campaigns.get'),
	'campaigns.getActivity': constantcontactSchemaEntry('campaigns.getActivity'),
	'campaigns.getLegacyIdMappings': constantcontactSchemaEntry(
		'campaigns.getLegacyIdMappings',
	),
	'campaigns.list': constantcontactSchemaEntry('campaigns.list'),
	'campaigns.listNonOpenerResends': constantcontactSchemaEntry(
		'campaigns.listNonOpenerResends',
	),
	'campaigns.rename': constantcontactSchemaEntry('campaigns.rename'),
	'campaigns.scheduleNonOpenerResend': constantcontactSchemaEntry(
		'campaigns.scheduleNonOpenerResend',
	),
	'campaigns.updateActivity': constantcontactSchemaEntry(
		'campaigns.updateActivity',
	),
	'contactReports.getActivitySummary': constantcontactSchemaEntry(
		'contactReports.getActivitySummary',
	),
	'contactReports.getCampaignPerformance': constantcontactSchemaEntry(
		'contactReports.getCampaignPerformance',
	),
	'contactReports.getOpenAndClickRates': constantcontactSchemaEntry(
		'contactReports.getOpenAndClickRates',
	),
	'contactReports.listTrackedActivities': constantcontactSchemaEntry(
		'contactReports.listTrackedActivities',
	),
	'contacts.count': constantcontactSchemaEntry('contacts.count'),
	'contacts.create': constantcontactSchemaEntry('contacts.create'),
	'contacts.delete': constantcontactSchemaEntry('contacts.delete'),
	'contacts.get': constantcontactSchemaEntry('contacts.get'),
	'contacts.getLegacyIdMappings': constantcontactSchemaEntry(
		'contacts.getLegacyIdMappings',
	),
	'contacts.getSmsEngagementHistory': constantcontactSchemaEntry(
		'contacts.getSmsEngagementHistory',
	),
	'contacts.list': constantcontactSchemaEntry('contacts.list'),
	'contacts.resubscribe': constantcontactSchemaEntry('contacts.resubscribe'),
	'contacts.update': constantcontactSchemaEntry('contacts.update'),
	'contacts.upsertFromSignupForm': constantcontactSchemaEntry(
		'contacts.upsertFromSignupForm',
	),
	'customFields.create': constantcontactSchemaEntry('customFields.create'),
	'customFields.delete': constantcontactSchemaEntry('customFields.delete'),
	'customFields.get': constantcontactSchemaEntry('customFields.get'),
	'customFields.list': constantcontactSchemaEntry('customFields.list'),
	'customFields.update': constantcontactSchemaEntry('customFields.update'),
	'emailReports.getActivitySummary': constantcontactSchemaEntry(
		'emailReports.getActivitySummary',
	),
	'emailReports.getCampaignSummary': constantcontactSchemaEntry(
		'emailReports.getCampaignSummary',
	),
	'emailReports.listActivityLinks': constantcontactSchemaEntry(
		'emailReports.listActivityLinks',
	),
	'emailReports.listBounces': constantcontactSchemaEntry(
		'emailReports.listBounces',
	),
	'emailReports.listCampaignSummaries': constantcontactSchemaEntry(
		'emailReports.listCampaignSummaries',
	),
	'emailReports.listClicks': constantcontactSchemaEntry(
		'emailReports.listClicks',
	),
	'emailReports.listForwards': constantcontactSchemaEntry(
		'emailReports.listForwards',
	),
	'emailReports.listNonOpeners': constantcontactSchemaEntry(
		'emailReports.listNonOpeners',
	),
	'emailReports.listOpens': constantcontactSchemaEntry(
		'emailReports.listOpens',
	),
	'emailReports.listOptOuts': constantcontactSchemaEntry(
		'emailReports.listOptOuts',
	),
	'emailReports.listSends': constantcontactSchemaEntry(
		'emailReports.listSends',
	),
	'emailReports.listUniqueOpens': constantcontactSchemaEntry(
		'emailReports.listUniqueOpens',
	),
	'events.checkInTickets': constantcontactSchemaEntry('events.checkInTickets'),
	'events.copy': constantcontactSchemaEntry('events.copy'),
	'events.createDefault': constantcontactSchemaEntry('events.createDefault'),
	'events.get': constantcontactSchemaEntry('events.get'),
	'events.getRegistration': constantcontactSchemaEntry(
		'events.getRegistration',
	),
	'events.list': constantcontactSchemaEntry('events.list'),
	'events.listRegistrations': constantcontactSchemaEntry(
		'events.listRegistrations',
	),
	'events.undoCheckInTickets': constantcontactSchemaEntry(
		'events.undoCheckInTickets',
	),
	'events.update': constantcontactSchemaEntry('events.update'),
	'events.updateRegistrationPaymentStatus': constantcontactSchemaEntry(
		'events.updateRegistrationPaymentStatus',
	),
	'events.updateRegistrationStatus': constantcontactSchemaEntry(
		'events.updateRegistrationStatus',
	),
	'landingPageReports.listContactAdds': constantcontactSchemaEntry(
		'landingPageReports.listContactAdds',
	),
	'landingPageReports.listContactOpens': constantcontactSchemaEntry(
		'landingPageReports.listContactOpens',
	),
	'landingPageReports.listUniqueContactClicks': constantcontactSchemaEntry(
		'landingPageReports.listUniqueContactClicks',
	),
	'landingPageReports.listUniqueContactOpens': constantcontactSchemaEntry(
		'landingPageReports.listUniqueContactOpens',
	),
	'landingPageReports.listUniqueContactUpdates': constantcontactSchemaEntry(
		'landingPageReports.listUniqueContactUpdates',
	),
	'landingPageReports.listUniqueSmsOptIns': constantcontactSchemaEntry(
		'landingPageReports.listUniqueSmsOptIns',
	),
	'lists.create': constantcontactSchemaEntry('lists.create'),
	'lists.delete': constantcontactSchemaEntry('lists.delete'),
	'lists.get': constantcontactSchemaEntry('lists.get'),
	'lists.getLegacyIdMappings': constantcontactSchemaEntry(
		'lists.getLegacyIdMappings',
	),
	'lists.list': constantcontactSchemaEntry('lists.list'),
	'lists.update': constantcontactSchemaEntry('lists.update'),
	'segments.create': constantcontactSchemaEntry('segments.create'),
	'segments.delete': constantcontactSchemaEntry('segments.delete'),
	'segments.get': constantcontactSchemaEntry('segments.get'),
	'segments.list': constantcontactSchemaEntry('segments.list'),
	'segments.rename': constantcontactSchemaEntry('segments.rename'),
	'segments.update': constantcontactSchemaEntry('segments.update'),
	'smsReports.listCampaignSummaries': constantcontactSchemaEntry(
		'smsReports.listCampaignSummaries',
	),
	'social.createPost': constantcontactSchemaEntry('social.createPost'),
	'social.listConnections': constantcontactSchemaEntry(
		'social.listConnections',
	),
	'social.listHashtagGroups': constantcontactSchemaEntry(
		'social.listHashtagGroups',
	),
	'social.listProfiles': constantcontactSchemaEntry('social.listProfiles'),
	'tags.create': constantcontactSchemaEntry('tags.create'),
	'tags.delete': constantcontactSchemaEntry('tags.delete'),
	'tags.get': constantcontactSchemaEntry('tags.get'),
	'tags.list': constantcontactSchemaEntry('tags.list'),
	'tags.update': constantcontactSchemaEntry('tags.update'),
} satisfies RequiredPluginEndpointSchemas<
	typeof constantcontactEndpointsNested
>;

export const constantcontactEndpointMeta = {
	'account.addEmail': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'POST Add an Account Email Address.',
	},
	'account.addPhysicalAddress': {
		riskLevel: 'write',
		description: 'POST the Physical Address for the Account.',
	},
	'account.getCompanyLogo': {
		riskLevel: 'read',
		description: 'GET the Company Logo for the Account.',
	},
	'account.getPhysicalAddress': {
		riskLevel: 'read',
		description: 'GET the Physical Address for the Account.',
	},
	'account.getSummary': {
		riskLevel: 'read',
		description: 'GET a Summary of Account Details.',
	},
	'account.getUserPrivileges': {
		riskLevel: 'read',
		description:
			'Use this method to return the user privileges associated with your access token as an array of objects.',
	},
	'account.listEmails': {
		riskLevel: 'read',
		description: 'GET a Collection of Account Email Addresses.',
	},
	'account.updateCompanyLogo': {
		riskLevel: 'write',
		description: 'PUT (update) the Company Logo for the Account.',
	},
	'account.updatePhysicalAddress': {
		riskLevel: 'write',
		description: 'PUT (update) the Physical Address for an Account.',
	},
	'account.updateSummary': {
		riskLevel: 'write',
		description: 'PUT (update) Account Details.',
	},
	'activities.addListMemberships': {
		riskLevel: 'write',
		description: 'Add Contacts to Lists.',
	},
	'activities.addTags': {
		riskLevel: 'write',
		description: 'Add Tags to Contacts.',
	},
	'activities.deleteContacts': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Contacts in Bulk.',
	},
	'activities.deleteCustomFields': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Custom Fields.',
	},
	'activities.deleteLists': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Contact Lists.',
	},
	'activities.deleteTags': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this method to create an asynchronous activity that deletes up to 500 tags.',
	},
	'activities.downloadContactExport': {
		riskLevel: 'read',
		description: 'Retrieve Exported Contacts File.',
	},
	'activities.exportContacts': {
		riskLevel: 'write',
		description: 'Export Contacts to a File.',
	},
	'activities.get': {
		riskLevel: 'read',
		description: 'GET an Activity Status.',
	},
	'activities.importContactsCsv': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Import Contacts using a CSV File.',
	},
	'activities.importContactsJson': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Import Contacts using a JSON Payload.',
	},
	'activities.list': {
		riskLevel: 'read',
		description: 'GET Activity Status Collection.',
	},
	'activities.removeListMemberships': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove Contacts from Lists.',
	},
	'activities.removeTags': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove Tags from Contacts.',
	},
	'automations.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create an Automation.',
	},
	'automations.get': {
		riskLevel: 'read',
		description: 'Retrieve an Automation.',
	},
	'automations.list': {
		riskLevel: 'read',
		description: 'List All Automations.',
	},
	'automations.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Update an Automation.',
	},
	'campaignSchedules.getPreview': {
		riskLevel: 'read',
		description: 'GET the HTML Preview of an Email Campaign Activity.',
	},
	'campaignSchedules.list': {
		riskLevel: 'read',
		description: 'GET an Email Campaign Activity Schedule.',
	},
	'campaignSchedules.listSendHistory': {
		riskLevel: 'read',
		description: 'GET the Send History of an Email Campaign Activity.',
	},
	'campaignSchedules.schedule': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'POST (Create) an Email Campaign Activity Schedule.',
	},
	'campaignSchedules.sendTest': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'POST Test Send an Email Campaign Activity.',
	},
	'campaignSchedules.unschedule': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'DELETE an Email Campaign Activity Schedule.',
	},
	'campaigns.create': {
		riskLevel: 'write',
		description: 'POST (Create) a New Email Campaign.',
	},
	'campaigns.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'DELETE an Email Campaign.',
	},
	'campaigns.deleteNonOpenerResend': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'DELETE a Resend to Non Openers Activity.',
	},
	'campaigns.get': {
		riskLevel: 'read',
		description: 'GET Details About a Single Email Campaign.',
	},
	'campaigns.getActivity': {
		riskLevel: 'read',
		description: 'GET a Single Email Campaign Activity.',
	},
	'campaigns.getLegacyIdMappings': {
		riskLevel: 'read',
		description:
			'GET a Collection of V2 and V3 API Email Campaign Identifiers.',
	},
	'campaigns.list': {
		riskLevel: 'read',
		description: 'GET a Collection of Email Campaigns.',
	},
	'campaigns.listNonOpenerResends': {
		riskLevel: 'read',
		description: 'GET Details for a Resend to Non-openers Campaign Activity.',
	},
	'campaigns.rename': {
		riskLevel: 'write',
		description: 'PATCH (Update) an Email Campaign Name.',
	},
	'campaigns.scheduleNonOpenerResend': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'POST a Resend to Non-openers Campaign Activity.',
	},
	'campaigns.updateActivity': {
		riskLevel: 'write',
		description: 'PUT (Update) An Email Campaign Activity.',
	},
	'contactReports.getActivitySummary': {
		riskLevel: 'read',
		description: 'GET Contact Action Summary.',
	},
	'contactReports.getCampaignPerformance': {
		riskLevel: 'read',
		description: 'GET Campaign Performance Statistics.',
	},
	'contactReports.getOpenAndClickRates': {
		riskLevel: 'read',
		description: 'GET Average Open and Click Rates.',
	},
	'contactReports.listTrackedActivities': {
		riskLevel: 'read',
		description: 'GET Contact Activity Details.',
	},
	'contacts.count': {
		riskLevel: 'read',
		description: 'GET Contact Consent Counts.',
	},
	'contacts.create': {
		riskLevel: 'write',
		description: 'POST (create) a Contact.',
	},
	'contacts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the contact identified by the contact_id path parameter.',
	},
	'contacts.get': {
		riskLevel: 'read',
		description: 'This endpoint GETs a specific contact resource (contact_id).',
	},
	'contacts.getLegacyIdMappings': {
		riskLevel: 'read',
		description: 'GET a collection of V2 and V3 API contact IDs.',
	},
	'contacts.getSmsEngagementHistory': {
		riskLevel: 'read',
		description: 'GET SMS Engagement History for a Contact.',
	},
	'contacts.list': {
		riskLevel: 'read',
		description: 'GET Contacts Collection.',
	},
	'contacts.resubscribe': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'PUT Resubscribe a Contact.',
	},
	'contacts.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'PUT (update) a Contact.',
	},
	'contacts.upsertFromSignupForm': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create or Update a Contact.',
	},
	'customFields.create': {
		riskLevel: 'write',
		description: 'POST (create) a custom_field.',
	},
	'customFields.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'DELETE a custom_field.',
	},
	'customFields.get': {
		riskLevel: 'read',
		description: 'Get details for a specified custom field.',
	},
	'customFields.list': {
		riskLevel: 'read',
		description: 'GET custom_fields Collection.',
	},
	'customFields.update': {
		riskLevel: 'write',
		description: 'Update a custom field.',
	},
	'emailReports.getActivitySummary': {
		riskLevel: 'read',
		description: 'GET an Email Campaign Activity Stats Report.',
	},
	'emailReports.getCampaignSummary': {
		riskLevel: 'read',
		description: 'GET an Email Campaign Stats Report.',
	},
	'emailReports.listActivityLinks': {
		riskLevel: 'read',
		description: 'GET an Email Links Report.',
	},
	'emailReports.listBounces': {
		riskLevel: 'read',
		description: 'GET an Email Bounces Report.',
	},
	'emailReports.listCampaignSummaries': {
		riskLevel: 'read',
		description: 'GET an Email Campaigns Summary Report.',
	},
	'emailReports.listClicks': {
		riskLevel: 'read',
		description: 'GET an Email Clicks Report.',
	},
	'emailReports.listForwards': {
		riskLevel: 'read',
		description: 'GET an Email Forwards Report.',
	},
	'emailReports.listNonOpeners': {
		riskLevel: 'read',
		description: 'GET an Email Did Not Opens Report.',
	},
	'emailReports.listOpens': {
		riskLevel: 'read',
		description: 'GET an Email Opens Report.',
	},
	'emailReports.listOptOuts': {
		riskLevel: 'read',
		description: 'GET an Email Opt-outs Report.',
	},
	'emailReports.listSends': {
		riskLevel: 'read',
		description: 'GET an Email Sends Report.',
	},
	'emailReports.listUniqueOpens': {
		riskLevel: 'read',
		description: 'GET an Email Unique Opens Report.',
	},
	'events.checkInTickets': {
		riskLevel: 'write',
		description: 'Check in event tickets.',
	},
	'events.copy': {
		riskLevel: 'write',
		description: 'POST (copy) an existing event.',
	},
	'events.createDefault': {
		riskLevel: 'write',
		description: 'POST (create) a new event.',
	},
	'events.get': {
		riskLevel: 'read',
		description: 'GET details for a single event.',
	},
	'events.getRegistration': {
		riskLevel: 'read',
		description: 'Get registration details for an event.',
	},
	'events.list': {
		riskLevel: 'read',
		description: 'GET a collection of events.',
	},
	'events.listRegistrations': {
		riskLevel: 'read',
		description: 'Get a list of registrations for an event.',
	},
	'events.undoCheckInTickets': {
		riskLevel: 'write',
		description: 'Undo event ticket check-in.',
	},
	'events.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'PATCH (update) an event.',
	},
	'events.updateRegistrationPaymentStatus': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Update payment status for event registrations.',
	},
	'events.updateRegistrationStatus': {
		riskLevel: 'write',
		description: 'Update status for event registrations.',
	},
	'landingPageReports.listContactAdds': {
		riskLevel: 'read',
		description: 'GET a Unique Contacts Adds Landing Page Report.',
	},
	'landingPageReports.listContactOpens': {
		riskLevel: 'read',
		description: 'GET a Contacts Opens Landing Page Report.',
	},
	'landingPageReports.listUniqueContactClicks': {
		riskLevel: 'read',
		description: 'GET a Unique Contacts Clicks Landing Page Report.',
	},
	'landingPageReports.listUniqueContactOpens': {
		riskLevel: 'read',
		description: 'GET a Unique Contacts Opens Landing Page Report.',
	},
	'landingPageReports.listUniqueContactUpdates': {
		riskLevel: 'read',
		description: 'GET a Unique Contacts Updates Landing Page Report.',
	},
	'landingPageReports.listUniqueSmsOptIns': {
		riskLevel: 'read',
		description: 'GET a Unique Contacts SMS Opt-In Landing Page Report.',
	},
	'lists.create': {
		riskLevel: 'write',
		description: 'POST (create) a List.',
	},
	'lists.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the specified contact list and its membership.',
	},
	'lists.get': {
		riskLevel: 'read',
		description:
			'Use this method to get details about a specific contact list (`list_id`).',
	},
	'lists.getLegacyIdMappings': {
		riskLevel: 'read',
		description: 'GET a collection of V2 and V3 API List IDs.',
	},
	'lists.list': {
		riskLevel: 'read',
		description: 'GET Lists Collection.',
	},
	'lists.update': {
		riskLevel: 'write',
		description:
			'Updates an existing contact list resource, specified by `list_id`.',
	},
	'segments.create': {
		riskLevel: 'write',
		description: 'POST (create) a Segment.',
	},
	'segments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Use this method to delete a segment from your account.',
	},
	'segments.get': {
		riskLevel: 'read',
		description: "GET a Segment's Details.",
	},
	'segments.list': {
		riskLevel: 'read',
		description:
			'Use this method to get a list of all segments associated with the account.',
	},
	'segments.rename': {
		riskLevel: 'write',
		description: 'PATCH (rename) a Segment.',
	},
	'segments.update': {
		riskLevel: 'write',
		description: 'PUT (update) a Segment.',
	},
	'smsReports.listCampaignSummaries': {
		riskLevel: 'read',
		description: 'GET an SMS Campaigns Summary Report.',
	},
	'social.createPost': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'POST (create) a social media post.',
	},
	'social.listConnections': {
		riskLevel: 'read',
		description: 'GET social network connections.',
	},
	'social.listHashtagGroups': {
		riskLevel: 'read',
		description:
			'Retrieves a paginated list of saved hashtag groups for the account.',
	},
	'social.listProfiles': {
		riskLevel: 'read',
		description: 'GET social media profiles.',
	},
	'tags.create': {
		riskLevel: 'write',
		description: 'Use this method to create a new tag.',
	},
	'tags.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this method to create an activity used to un-assign a tag from all assigned contacts and delete the tag.',
	},
	'tags.get': {
		riskLevel: 'read',
		description: 'Use this method to get tag details for a specified `tag_id`.',
	},
	'tags.list': {
		riskLevel: 'read',
		description: 'GET Details for All Tags.',
	},
	'tags.update': {
		riskLevel: 'write',
		description:
			'Use this method to rename an existing tag to a new unique tag name (`name`).',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof constantcontactEndpointsNested
>;
