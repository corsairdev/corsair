// Generated with endpoints/operation-types.ts from Braze's API reference and linked OpenAPI schemas:
// one entry per operation in braze-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { brazeSchemaEntry } from './openapi-schema';
import { createBrazeOperation as op } from './operations';

export const brazeEndpointsNested = {
	appGroup: {
		createSdkAuthKey: op('appGroup.createSdkAuthKey'),
		deleteSdkAuthKey: op('appGroup.deleteSdkAuthKey'),
		listSdkAuthKeys: op('appGroup.listSdkAuthKeys'),
		setPrimarySdkAuthKey: op('appGroup.setPrimarySdkAuthKey'),
	},
	apps: {
		updatePushCredential: op('apps.updatePushCredential'),
	},
	campaigns: {
		deleteTriggerSchedule: op('campaigns.deleteTriggerSchedule'),
		duplicate: op('campaigns.duplicate'),
		get: op('campaigns.get'),
		getTranslationsSource: op('campaigns.getTranslationsSource'),
		list: op('campaigns.list'),
		listDataSeries: op('campaigns.listDataSeries'),
		listTranslations: op('campaigns.listTranslations'),
		replaceTranslations: op('campaigns.replaceTranslations'),
		schedule: op('campaigns.schedule'),
		sendTrigger: op('campaigns.sendTrigger'),
		updateTriggerSchedule: op('campaigns.updateTriggerSchedule'),
	},
	canvases: {
		deleteTriggerSchedule: op('canvases.deleteTriggerSchedule'),
		duplicate: op('canvases.duplicate'),
		get: op('canvases.get'),
		getDataSummary: op('canvases.getDataSummary'),
		getTranslationsSource: op('canvases.getTranslationsSource'),
		list: op('canvases.list'),
		listDataSeries: op('canvases.listDataSeries'),
		listTranslations: op('canvases.listTranslations'),
		replaceTranslations: op('canvases.replaceTranslations'),
		schedule: op('canvases.schedule'),
		sendTrigger: op('canvases.sendTrigger'),
		updateTriggerSchedule: op('canvases.updateTriggerSchedule'),
	},
	catalogItems: {
		create: op('catalogItems.create'),
		createMany: op('catalogItems.createMany'),
		delete: op('catalogItems.delete'),
		deleteMany: op('catalogItems.deleteMany'),
		get: op('catalogItems.get'),
		list: op('catalogItems.list'),
		replace: op('catalogItems.replace'),
		replaceMany: op('catalogItems.replaceMany'),
		update: op('catalogItems.update'),
		updateMany: op('catalogItems.updateMany'),
	},
	catalogs: {
		create: op('catalogs.create'),
		createFields: op('catalogs.createFields'),
		createSelections: op('catalogs.createSelections'),
		delete: op('catalogs.delete'),
		deleteField: op('catalogs.deleteField'),
		deleteSelection: op('catalogs.deleteSelection'),
		list: op('catalogs.list'),
	},
	cdi: {
		listJobSyncStatuses: op('cdi.listJobSyncStatuses'),
		listIntegrations: op('cdi.listIntegrations'),
		sync: op('cdi.sync'),
	},
	contentBlocks: {
		create: op('contentBlocks.create'),
		get: op('contentBlocks.get'),
		getTranslationsSource: op('contentBlocks.getTranslationsSource'),
		list: op('contentBlocks.list'),
		listTranslations: op('contentBlocks.listTranslations'),
		replaceTranslations: op('contentBlocks.replaceTranslations'),
		update: op('contentBlocks.update'),
	},
	customAttributes: {
		list: op('customAttributes.list'),
	},
	dataObjects: {
		create: op('dataObjects.create'),
		createObjectRelationships: op('dataObjects.createObjectRelationships'),
		delete: op('dataObjects.delete'),
		deleteMany: op('dataObjects.deleteMany'),
		deleteObjectRelationships: op('dataObjects.deleteObjectRelationships'),
		deleteObjectRelationshipsByType: op(
			'dataObjects.deleteObjectRelationshipsByType',
		),
		deleteUserRelationshipsByType: op(
			'dataObjects.deleteUserRelationshipsByType',
		),
		get: op('dataObjects.get'),
		getType: op('dataObjects.getType'),
		linkUsers: op('dataObjects.linkUsers'),
		list: op('dataObjects.list'),
		listObjectRelationshipTypes: op('dataObjects.listObjectRelationshipTypes'),
		listObjectRelationships: op('dataObjects.listObjectRelationships'),
		listTypes: op('dataObjects.listTypes'),
		listUserRelationshipTypes: op('dataObjects.listUserRelationshipTypes'),
		listUserRelationships: op('dataObjects.listUserRelationships'),
		replace: op('dataObjects.replace'),
		replaceMany: op('dataObjects.replaceMany'),
		replaceObjectRelationships: op('dataObjects.replaceObjectRelationships'),
		replaceObjectRelationshipsByType: op(
			'dataObjects.replaceObjectRelationshipsByType',
		),
		replaceUserRelationshipsByType: op(
			'dataObjects.replaceUserRelationshipsByType',
		),
		replaceUsers: op('dataObjects.replaceUsers'),
		unlinkUsers: op('dataObjects.unlinkUsers'),
		update: op('dataObjects.update'),
		updateObjectRelationships: op('dataObjects.updateObjectRelationships'),
		updateUsers: op('dataObjects.updateUsers'),
	},
	email: {
		block: op('email.block'),
		listHardBounces: op('email.listHardBounces'),
		listUnsubscribes: op('email.listUnsubscribes'),
		removeBounce: op('email.removeBounce'),
		removeSpamReport: op('email.removeSpamReport'),
		updateStatus: op('email.updateStatus'),
	},
	events: {
		listDetails: op('events.listDetails'),
		list: op('events.list'),
		listDataSeries: op('events.listDataSeries'),
	},
	kpi: {
		listDauDataSeries: op('kpi.listDauDataSeries'),
		listMauDataSeries: op('kpi.listMauDataSeries'),
		listNewUsersDataSeries: op('kpi.listNewUsersDataSeries'),
		listUninstallsDataSeries: op('kpi.listUninstallsDataSeries'),
	},
	messages: {
		deleteSchedule: op('messages.deleteSchedule'),
		listScheduledBroadcasts: op('messages.listScheduledBroadcasts'),
		schedule: op('messages.schedule'),
		send: op('messages.send'),
		updateSchedule: op('messages.updateSchedule'),
	},
	preferenceCenter: {
		create: op('preferenceCenter.create'),
		get: op('preferenceCenter.get'),
		getUserUrl: op('preferenceCenter.getUserUrl'),
		list: op('preferenceCenter.list'),
		replace: op('preferenceCenter.replace'),
	},
	purchases: {
		listProducts: op('purchases.listProducts'),
		listQuantitySeries: op('purchases.listQuantitySeries'),
		listRevenueSeries: op('purchases.listRevenueSeries'),
	},
	segments: {
		get: op('segments.get'),
		list: op('segments.list'),
		listDataSeries: op('segments.listDataSeries'),
	},
	sends: {
		createId: op('sends.createId'),
		listDataSeries: op('sends.listDataSeries'),
	},
	sessions: {
		listDataSeries: op('sessions.listDataSeries'),
	},
	sms: {
		listInvalidPhoneNumbers: op('sms.listInvalidPhoneNumbers'),
		removeInvalidPhoneNumbers: op('sms.removeInvalidPhoneNumbers'),
	},
	subscription: {
		getStatus: op('subscription.getStatus'),
		getUserStatus: op('subscription.getUserStatus'),
		updateStatus: op('subscription.updateStatus'),
		updateStatusByIdentifier: op('subscription.updateStatusByIdentifier'),
	},
	templates: {
		createEmail: op('templates.createEmail'),
		getEmail: op('templates.getEmail'),
		getEmailTranslation: op('templates.getEmailTranslation'),
		getEmailTranslationsSource: op('templates.getEmailTranslationsSource'),
		getWebhookTranslationSource: op('templates.getWebhookTranslationSource'),
		listEmail: op('templates.listEmail'),
		listEmailTranslations: op('templates.listEmailTranslations'),
		listWebhookTranslations: op('templates.listWebhookTranslations'),
		replaceEmailTranslations: op('templates.replaceEmailTranslations'),
		replaceWebhookTranslations: op('templates.replaceWebhookTranslations'),
		updateEmail: op('templates.updateEmail'),
	},
	transactional: {
		send: op('transactional.send'),
	},
	users: {
		cancelSegmentExport: op('users.cancelSegmentExport'),
		createAliases: op('users.createAliases'),
		deleteMany: op('users.deleteMany'),
		exportGlobalControlGroup: op('users.exportGlobalControlGroup'),
		exportIds: op('users.exportIds'),
		exportSegment: op('users.exportSegment'),
		identify: op('users.identify'),
		merge: op('users.merge'),
		removeExternalIds: op('users.removeExternalIds'),
		renameExternalIds: op('users.renameExternalIds'),
		track: op('users.track'),
		trackMany: op('users.trackMany'),
		trackSync: op('users.trackSync'),
		updateAliases: op('users.updateAliases'),
	},
} as const;

export const brazeEndpointSchemas = {
	'appGroup.createSdkAuthKey': brazeSchemaEntry('appGroup.createSdkAuthKey'),
	'appGroup.deleteSdkAuthKey': brazeSchemaEntry('appGroup.deleteSdkAuthKey'),
	'appGroup.listSdkAuthKeys': brazeSchemaEntry('appGroup.listSdkAuthKeys'),
	'appGroup.setPrimarySdkAuthKey': brazeSchemaEntry(
		'appGroup.setPrimarySdkAuthKey',
	),
	'apps.updatePushCredential': brazeSchemaEntry('apps.updatePushCredential'),
	'campaigns.deleteTriggerSchedule': brazeSchemaEntry(
		'campaigns.deleteTriggerSchedule',
	),
	'campaigns.duplicate': brazeSchemaEntry('campaigns.duplicate'),
	'campaigns.get': brazeSchemaEntry('campaigns.get'),
	'campaigns.getTranslationsSource': brazeSchemaEntry(
		'campaigns.getTranslationsSource',
	),
	'campaigns.list': brazeSchemaEntry('campaigns.list'),
	'campaigns.listDataSeries': brazeSchemaEntry('campaigns.listDataSeries'),
	'campaigns.listTranslations': brazeSchemaEntry('campaigns.listTranslations'),
	'campaigns.replaceTranslations': brazeSchemaEntry(
		'campaigns.replaceTranslations',
	),
	'campaigns.schedule': brazeSchemaEntry('campaigns.schedule'),
	'campaigns.sendTrigger': brazeSchemaEntry('campaigns.sendTrigger'),
	'campaigns.updateTriggerSchedule': brazeSchemaEntry(
		'campaigns.updateTriggerSchedule',
	),
	'canvases.deleteTriggerSchedule': brazeSchemaEntry(
		'canvases.deleteTriggerSchedule',
	),
	'canvases.duplicate': brazeSchemaEntry('canvases.duplicate'),
	'canvases.get': brazeSchemaEntry('canvases.get'),
	'canvases.getDataSummary': brazeSchemaEntry('canvases.getDataSummary'),
	'canvases.getTranslationsSource': brazeSchemaEntry(
		'canvases.getTranslationsSource',
	),
	'canvases.list': brazeSchemaEntry('canvases.list'),
	'canvases.listDataSeries': brazeSchemaEntry('canvases.listDataSeries'),
	'canvases.listTranslations': brazeSchemaEntry('canvases.listTranslations'),
	'canvases.replaceTranslations': brazeSchemaEntry(
		'canvases.replaceTranslations',
	),
	'canvases.schedule': brazeSchemaEntry('canvases.schedule'),
	'canvases.sendTrigger': brazeSchemaEntry('canvases.sendTrigger'),
	'canvases.updateTriggerSchedule': brazeSchemaEntry(
		'canvases.updateTriggerSchedule',
	),
	'catalogItems.create': brazeSchemaEntry('catalogItems.create'),
	'catalogItems.createMany': brazeSchemaEntry('catalogItems.createMany'),
	'catalogItems.delete': brazeSchemaEntry('catalogItems.delete'),
	'catalogItems.deleteMany': brazeSchemaEntry('catalogItems.deleteMany'),
	'catalogItems.get': brazeSchemaEntry('catalogItems.get'),
	'catalogItems.list': brazeSchemaEntry('catalogItems.list'),
	'catalogItems.replace': brazeSchemaEntry('catalogItems.replace'),
	'catalogItems.replaceMany': brazeSchemaEntry('catalogItems.replaceMany'),
	'catalogItems.update': brazeSchemaEntry('catalogItems.update'),
	'catalogItems.updateMany': brazeSchemaEntry('catalogItems.updateMany'),
	'catalogs.create': brazeSchemaEntry('catalogs.create'),
	'catalogs.createFields': brazeSchemaEntry('catalogs.createFields'),
	'catalogs.createSelections': brazeSchemaEntry('catalogs.createSelections'),
	'catalogs.delete': brazeSchemaEntry('catalogs.delete'),
	'catalogs.deleteField': brazeSchemaEntry('catalogs.deleteField'),
	'catalogs.deleteSelection': brazeSchemaEntry('catalogs.deleteSelection'),
	'catalogs.list': brazeSchemaEntry('catalogs.list'),
	'cdi.listJobSyncStatuses': brazeSchemaEntry('cdi.listJobSyncStatuses'),
	'cdi.listIntegrations': brazeSchemaEntry('cdi.listIntegrations'),
	'cdi.sync': brazeSchemaEntry('cdi.sync'),
	'contentBlocks.create': brazeSchemaEntry('contentBlocks.create'),
	'contentBlocks.get': brazeSchemaEntry('contentBlocks.get'),
	'contentBlocks.getTranslationsSource': brazeSchemaEntry(
		'contentBlocks.getTranslationsSource',
	),
	'contentBlocks.list': brazeSchemaEntry('contentBlocks.list'),
	'contentBlocks.listTranslations': brazeSchemaEntry(
		'contentBlocks.listTranslations',
	),
	'contentBlocks.replaceTranslations': brazeSchemaEntry(
		'contentBlocks.replaceTranslations',
	),
	'contentBlocks.update': brazeSchemaEntry('contentBlocks.update'),
	'customAttributes.list': brazeSchemaEntry('customAttributes.list'),
	'dataObjects.create': brazeSchemaEntry('dataObjects.create'),
	'dataObjects.createObjectRelationships': brazeSchemaEntry(
		'dataObjects.createObjectRelationships',
	),
	'dataObjects.delete': brazeSchemaEntry('dataObjects.delete'),
	'dataObjects.deleteMany': brazeSchemaEntry('dataObjects.deleteMany'),
	'dataObjects.deleteObjectRelationships': brazeSchemaEntry(
		'dataObjects.deleteObjectRelationships',
	),
	'dataObjects.deleteObjectRelationshipsByType': brazeSchemaEntry(
		'dataObjects.deleteObjectRelationshipsByType',
	),
	'dataObjects.deleteUserRelationshipsByType': brazeSchemaEntry(
		'dataObjects.deleteUserRelationshipsByType',
	),
	'dataObjects.get': brazeSchemaEntry('dataObjects.get'),
	'dataObjects.getType': brazeSchemaEntry('dataObjects.getType'),
	'dataObjects.linkUsers': brazeSchemaEntry('dataObjects.linkUsers'),
	'dataObjects.list': brazeSchemaEntry('dataObjects.list'),
	'dataObjects.listObjectRelationshipTypes': brazeSchemaEntry(
		'dataObjects.listObjectRelationshipTypes',
	),
	'dataObjects.listObjectRelationships': brazeSchemaEntry(
		'dataObjects.listObjectRelationships',
	),
	'dataObjects.listTypes': brazeSchemaEntry('dataObjects.listTypes'),
	'dataObjects.listUserRelationshipTypes': brazeSchemaEntry(
		'dataObjects.listUserRelationshipTypes',
	),
	'dataObjects.listUserRelationships': brazeSchemaEntry(
		'dataObjects.listUserRelationships',
	),
	'dataObjects.replace': brazeSchemaEntry('dataObjects.replace'),
	'dataObjects.replaceMany': brazeSchemaEntry('dataObjects.replaceMany'),
	'dataObjects.replaceObjectRelationships': brazeSchemaEntry(
		'dataObjects.replaceObjectRelationships',
	),
	'dataObjects.replaceObjectRelationshipsByType': brazeSchemaEntry(
		'dataObjects.replaceObjectRelationshipsByType',
	),
	'dataObjects.replaceUserRelationshipsByType': brazeSchemaEntry(
		'dataObjects.replaceUserRelationshipsByType',
	),
	'dataObjects.replaceUsers': brazeSchemaEntry('dataObjects.replaceUsers'),
	'dataObjects.unlinkUsers': brazeSchemaEntry('dataObjects.unlinkUsers'),
	'dataObjects.update': brazeSchemaEntry('dataObjects.update'),
	'dataObjects.updateObjectRelationships': brazeSchemaEntry(
		'dataObjects.updateObjectRelationships',
	),
	'dataObjects.updateUsers': brazeSchemaEntry('dataObjects.updateUsers'),
	'email.block': brazeSchemaEntry('email.block'),
	'email.listHardBounces': brazeSchemaEntry('email.listHardBounces'),
	'email.listUnsubscribes': brazeSchemaEntry('email.listUnsubscribes'),
	'email.removeBounce': brazeSchemaEntry('email.removeBounce'),
	'email.removeSpamReport': brazeSchemaEntry('email.removeSpamReport'),
	'email.updateStatus': brazeSchemaEntry('email.updateStatus'),
	'events.listDetails': brazeSchemaEntry('events.listDetails'),
	'events.list': brazeSchemaEntry('events.list'),
	'events.listDataSeries': brazeSchemaEntry('events.listDataSeries'),
	'kpi.listDauDataSeries': brazeSchemaEntry('kpi.listDauDataSeries'),
	'kpi.listMauDataSeries': brazeSchemaEntry('kpi.listMauDataSeries'),
	'kpi.listNewUsersDataSeries': brazeSchemaEntry('kpi.listNewUsersDataSeries'),
	'kpi.listUninstallsDataSeries': brazeSchemaEntry(
		'kpi.listUninstallsDataSeries',
	),
	'messages.deleteSchedule': brazeSchemaEntry('messages.deleteSchedule'),
	'messages.listScheduledBroadcasts': brazeSchemaEntry(
		'messages.listScheduledBroadcasts',
	),
	'messages.schedule': brazeSchemaEntry('messages.schedule'),
	'messages.send': brazeSchemaEntry('messages.send'),
	'messages.updateSchedule': brazeSchemaEntry('messages.updateSchedule'),
	'preferenceCenter.create': brazeSchemaEntry('preferenceCenter.create'),
	'preferenceCenter.get': brazeSchemaEntry('preferenceCenter.get'),
	'preferenceCenter.getUserUrl': brazeSchemaEntry(
		'preferenceCenter.getUserUrl',
	),
	'preferenceCenter.list': brazeSchemaEntry('preferenceCenter.list'),
	'preferenceCenter.replace': brazeSchemaEntry('preferenceCenter.replace'),
	'purchases.listProducts': brazeSchemaEntry('purchases.listProducts'),
	'purchases.listQuantitySeries': brazeSchemaEntry(
		'purchases.listQuantitySeries',
	),
	'purchases.listRevenueSeries': brazeSchemaEntry(
		'purchases.listRevenueSeries',
	),
	'segments.get': brazeSchemaEntry('segments.get'),
	'segments.list': brazeSchemaEntry('segments.list'),
	'segments.listDataSeries': brazeSchemaEntry('segments.listDataSeries'),
	'sends.createId': brazeSchemaEntry('sends.createId'),
	'sends.listDataSeries': brazeSchemaEntry('sends.listDataSeries'),
	'sessions.listDataSeries': brazeSchemaEntry('sessions.listDataSeries'),
	'sms.listInvalidPhoneNumbers': brazeSchemaEntry(
		'sms.listInvalidPhoneNumbers',
	),
	'sms.removeInvalidPhoneNumbers': brazeSchemaEntry(
		'sms.removeInvalidPhoneNumbers',
	),
	'subscription.getStatus': brazeSchemaEntry('subscription.getStatus'),
	'subscription.getUserStatus': brazeSchemaEntry('subscription.getUserStatus'),
	'subscription.updateStatus': brazeSchemaEntry('subscription.updateStatus'),
	'subscription.updateStatusByIdentifier': brazeSchemaEntry(
		'subscription.updateStatusByIdentifier',
	),
	'templates.createEmail': brazeSchemaEntry('templates.createEmail'),
	'templates.getEmail': brazeSchemaEntry('templates.getEmail'),
	'templates.getEmailTranslation': brazeSchemaEntry(
		'templates.getEmailTranslation',
	),
	'templates.getEmailTranslationsSource': brazeSchemaEntry(
		'templates.getEmailTranslationsSource',
	),
	'templates.getWebhookTranslationSource': brazeSchemaEntry(
		'templates.getWebhookTranslationSource',
	),
	'templates.listEmail': brazeSchemaEntry('templates.listEmail'),
	'templates.listEmailTranslations': brazeSchemaEntry(
		'templates.listEmailTranslations',
	),
	'templates.listWebhookTranslations': brazeSchemaEntry(
		'templates.listWebhookTranslations',
	),
	'templates.replaceEmailTranslations': brazeSchemaEntry(
		'templates.replaceEmailTranslations',
	),
	'templates.replaceWebhookTranslations': brazeSchemaEntry(
		'templates.replaceWebhookTranslations',
	),
	'templates.updateEmail': brazeSchemaEntry('templates.updateEmail'),
	'transactional.send': brazeSchemaEntry('transactional.send'),
	'users.cancelSegmentExport': brazeSchemaEntry('users.cancelSegmentExport'),
	'users.createAliases': brazeSchemaEntry('users.createAliases'),
	'users.deleteMany': brazeSchemaEntry('users.deleteMany'),
	'users.exportGlobalControlGroup': brazeSchemaEntry(
		'users.exportGlobalControlGroup',
	),
	'users.exportIds': brazeSchemaEntry('users.exportIds'),
	'users.exportSegment': brazeSchemaEntry('users.exportSegment'),
	'users.identify': brazeSchemaEntry('users.identify'),
	'users.merge': brazeSchemaEntry('users.merge'),
	'users.removeExternalIds': brazeSchemaEntry('users.removeExternalIds'),
	'users.renameExternalIds': brazeSchemaEntry('users.renameExternalIds'),
	'users.track': brazeSchemaEntry('users.track'),
	'users.trackMany': brazeSchemaEntry('users.trackMany'),
	'users.trackSync': brazeSchemaEntry('users.trackSync'),
	'users.updateAliases': brazeSchemaEntry('users.updateAliases'),
} satisfies RequiredPluginEndpointSchemas<typeof brazeEndpointsNested>;

export const brazeEndpointMeta = {
	'appGroup.createSdkAuthKey': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create SDK Authentication key.',
	},
	'appGroup.deleteSdkAuthKey': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete SDK Authentication key.',
	},
	'appGroup.listSdkAuthKeys': {
		riskLevel: 'read',
		description: 'List SDK Authentication keys.',
	},
	'appGroup.setPrimarySdkAuthKey': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Set primary SDK Authentication key.',
	},
	'apps.updatePushCredential': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Update push credentials.',
	},
	'campaigns.deleteTriggerSchedule': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete scheduled API-triggered campaigns.',
	},
	'campaigns.duplicate': {
		riskLevel: 'write',
		description: 'Duplicate campaigns using the API.',
	},
	'campaigns.get': {
		riskLevel: 'read',
		description: 'Export campaign details.',
	},
	'campaigns.getTranslationsSource': {
		riskLevel: 'read',
		description:
			"View default source values for a campaign's translation tags.",
	},
	'campaigns.list': {
		riskLevel: 'read',
		description: 'Export campaigns list.',
	},
	'campaigns.listDataSeries': {
		riskLevel: 'read',
		description: 'Export campaign analytics.',
	},
	'campaigns.listTranslations': {
		riskLevel: 'read',
		description: 'View all translations for a campaign.',
	},
	'campaigns.replaceTranslations': {
		riskLevel: 'write',
		description: 'Update translation in a campaign.',
	},
	'campaigns.schedule': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Schedule API-triggered campaigns.',
	},
	'campaigns.sendTrigger': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Send campaign messages using API-triggered delivery.',
	},
	'campaigns.updateTriggerSchedule': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Update scheduled API-triggered campaigns.',
	},
	'canvases.deleteTriggerSchedule': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete scheduled API-triggered Canvases.',
	},
	'canvases.duplicate': {
		riskLevel: 'write',
		description: 'Duplicate Canvases using the API.',
	},
	'canvases.get': {
		riskLevel: 'read',
		description: 'Export Canvas details.',
	},
	'canvases.getDataSummary': {
		riskLevel: 'read',
		description: 'Export Canvas data summary analytics.',
	},
	'canvases.getTranslationsSource': {
		riskLevel: 'read',
		description: "View default source values for a canvas's translation tags.",
	},
	'canvases.list': {
		riskLevel: 'read',
		description: 'Export Canvas list in Braze.',
	},
	'canvases.listDataSeries': {
		riskLevel: 'read',
		description: 'Export Canvas data series analytics.',
	},
	'canvases.listTranslations': {
		riskLevel: 'read',
		description: 'View translation for a Canvas.',
	},
	'canvases.replaceTranslations': {
		riskLevel: 'write',
		description: 'Update translation in a Canvas.',
	},
	'canvases.schedule': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Schedule API-triggered Canvases.',
	},
	'canvases.sendTrigger': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Send Canvas messages using API-triggered delivery.',
	},
	'canvases.updateTriggerSchedule': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Update scheduled API-triggered Canvases.',
	},
	'catalogItems.create': {
		riskLevel: 'write',
		description: 'Create catalog item in Braze.',
	},
	'catalogItems.createMany': {
		riskLevel: 'write',
		description: 'Create multiple catalog items.',
	},
	'catalogItems.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a catalog item.',
	},
	'catalogItems.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete multiple catalog items.',
	},
	'catalogItems.get': {
		riskLevel: 'read',
		description: 'List catalog item details.',
	},
	'catalogItems.list': {
		riskLevel: 'read',
		description: 'List multiple catalog item details.',
	},
	'catalogItems.replace': {
		riskLevel: 'write',
		description: 'Replace catalog item.',
	},
	'catalogItems.replaceMany': {
		riskLevel: 'write',
		description: 'Replace catalog items.',
	},
	'catalogItems.update': {
		riskLevel: 'write',
		description: 'Edit catalog item in Braze.',
	},
	'catalogItems.updateMany': {
		riskLevel: 'write',
		description: 'Edit multiple catalog items.',
	},
	'catalogs.create': {
		riskLevel: 'write',
		description: 'Create catalog in Braze.',
	},
	'catalogs.createFields': {
		riskLevel: 'write',
		description: 'Create catalog fields.',
	},
	'catalogs.createSelections': {
		riskLevel: 'write',
		description: 'Create catalog selection.',
	},
	'catalogs.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete catalog in Braze.',
	},
	'catalogs.deleteField': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete catalog field.',
	},
	'catalogs.deleteSelection': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete catalog selection.',
	},
	'catalogs.list': {
		riskLevel: 'read',
		description: 'List catalogs in Braze.',
	},
	'cdi.listJobSyncStatuses': {
		riskLevel: 'read',
		description: 'List job sync status.',
	},
	'cdi.listIntegrations': {
		riskLevel: 'read',
		description: 'List integrations in Braze.',
	},
	'cdi.sync': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Trigger a sync in Braze.',
	},
	'contentBlocks.create': {
		riskLevel: 'write',
		description: 'Create a Content Block.',
	},
	'contentBlocks.get': {
		riskLevel: 'read',
		description: 'Get Content Block information.',
	},
	'contentBlocks.getTranslationsSource': {
		riskLevel: 'read',
		description:
			"View default source values for a Content Block's translation tags.",
	},
	'contentBlocks.list': {
		riskLevel: 'read',
		description: 'List available Content Blocks.',
	},
	'contentBlocks.listTranslations': {
		riskLevel: 'read',
		description: 'View all translations for a Content Block.',
	},
	'contentBlocks.replaceTranslations': {
		riskLevel: 'write',
		description: 'Update translation in a Content Block.',
	},
	'contentBlocks.update': {
		riskLevel: 'write',
		description: 'Update a Content Block.',
	},
	'customAttributes.list': {
		riskLevel: 'read',
		description: 'Export custom attributes.',
	},
	'dataObjects.create': {
		riskLevel: 'write',
		description: 'Create data object in Braze.',
	},
	'dataObjects.createObjectRelationships': {
		riskLevel: 'write',
		description: 'Create object relationship.',
	},
	'dataObjects.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete data object in Braze.',
	},
	'dataObjects.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete data objects in bulk.',
	},
	'dataObjects.deleteObjectRelationships': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete object relationship.',
	},
	'dataObjects.deleteObjectRelationshipsByType': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete object relationships in bulk.',
	},
	'dataObjects.deleteUserRelationshipsByType': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete user relationships in bulk.',
	},
	'dataObjects.get': {
		riskLevel: 'read',
		description: 'Get data object in Braze.',
	},
	'dataObjects.getType': {
		riskLevel: 'read',
		description: 'Get data object type.',
	},
	'dataObjects.linkUsers': {
		riskLevel: 'write',
		description: 'Create user relationship.',
	},
	'dataObjects.list': {
		riskLevel: 'read',
		description: 'List data objects in Braze.',
	},
	'dataObjects.listObjectRelationshipTypes': {
		riskLevel: 'read',
		description: 'List object relationship types.',
	},
	'dataObjects.listObjectRelationships': {
		riskLevel: 'read',
		description: 'List object relationships.',
	},
	'dataObjects.listTypes': {
		riskLevel: 'read',
		description: 'List data object types.',
	},
	'dataObjects.listUserRelationshipTypes': {
		riskLevel: 'read',
		description: 'List user relationship types.',
	},
	'dataObjects.listUserRelationships': {
		riskLevel: 'read',
		description: 'List user relationships.',
	},
	'dataObjects.replace': {
		riskLevel: 'write',
		description: 'Replace data object in Braze.',
	},
	'dataObjects.replaceMany': {
		riskLevel: 'write',
		description: 'Create or replace data objects in bulk.',
	},
	'dataObjects.replaceObjectRelationships': {
		riskLevel: 'write',
		description: 'Replace object relationship.',
	},
	'dataObjects.replaceObjectRelationshipsByType': {
		riskLevel: 'write',
		description: 'Create or replace object relationships in bulk.',
	},
	'dataObjects.replaceUserRelationshipsByType': {
		riskLevel: 'write',
		description: 'Create or replace user relationships in bulk.',
	},
	'dataObjects.replaceUsers': {
		riskLevel: 'write',
		description: 'Replace user relationship.',
	},
	'dataObjects.unlinkUsers': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete user relationship.',
	},
	'dataObjects.update': {
		riskLevel: 'write',
		description: 'Update data object in Braze.',
	},
	'dataObjects.updateObjectRelationships': {
		riskLevel: 'write',
		description: 'Update object relationship.',
	},
	'dataObjects.updateUsers': {
		riskLevel: 'write',
		description: 'Update user relationship.',
	},
	'email.block': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Blocklist emails in Braze.',
	},
	'email.listHardBounces': {
		riskLevel: 'read',
		description: 'Query hard bounced emails.',
	},
	'email.listUnsubscribes': {
		riskLevel: 'read',
		description: 'Query list of unsubscribed email addresses.',
	},
	'email.removeBounce': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove hard bounced emails.',
	},
	'email.removeSpamReport': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove email addresses from spam list.',
	},
	'email.updateStatus': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Change email subscription status.',
	},
	'events.listDetails': {
		riskLevel: 'read',
		description: 'Export custom events.',
	},
	'events.list': {
		riskLevel: 'read',
		description: 'Export custom events list.',
	},
	'events.listDataSeries': {
		riskLevel: 'read',
		description: 'Export custom events analytics.',
	},
	'kpi.listDauDataSeries': {
		riskLevel: 'read',
		description: 'Export daily active users by date.',
	},
	'kpi.listMauDataSeries': {
		riskLevel: 'read',
		description: 'Export monthly active users for last 30 days.',
	},
	'kpi.listNewUsersDataSeries': {
		riskLevel: 'read',
		description: 'Export daily new users by date.',
	},
	'kpi.listUninstallsDataSeries': {
		riskLevel: 'read',
		description: 'Export KPIs for daily app uninstalls by date.',
	},
	'messages.deleteSchedule': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete scheduled messages.',
	},
	'messages.listScheduledBroadcasts': {
		riskLevel: 'read',
		description: 'List upcoming scheduled campaigns and Canvases.',
	},
	'messages.schedule': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create scheduled messages.',
	},
	'messages.send': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Send messages immediately using the API only.',
	},
	'messages.updateSchedule': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Update scheduled messages.',
	},
	'preferenceCenter.create': {
		riskLevel: 'write',
		description: 'Create preference center.',
	},
	'preferenceCenter.get': {
		riskLevel: 'read',
		description: 'View details for preference center.',
	},
	'preferenceCenter.getUserUrl': {
		riskLevel: 'read',
		description: 'Generate preference center URL.',
	},
	'preferenceCenter.list': {
		riskLevel: 'read',
		description: 'List preference centers.',
	},
	'preferenceCenter.replace': {
		riskLevel: 'write',
		description: 'Update preference center.',
	},
	'purchases.listProducts': {
		riskLevel: 'read',
		description:
			'Return a paginated list of product IDs that have been recorded by your app.',
	},
	'purchases.listQuantitySeries': {
		riskLevel: 'read',
		description: 'Export number of purchases.',
	},
	'purchases.listRevenueSeries': {
		riskLevel: 'read',
		description: 'Export revenue data by time.',
	},
	'segments.get': {
		riskLevel: 'read',
		description: 'Export segment details.',
	},
	'segments.list': {
		riskLevel: 'read',
		description: 'Export segment list in Braze.',
	},
	'segments.listDataSeries': {
		riskLevel: 'read',
		description: 'Export segment analytics.',
	},
	'sends.createId': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create send IDs in Braze.',
	},
	'sends.listDataSeries': {
		riskLevel: 'read',
		description: 'Export send analytics.',
	},
	'sessions.listDataSeries': {
		riskLevel: 'read',
		description: 'Export app session by time.',
	},
	'sms.listInvalidPhoneNumbers': {
		riskLevel: 'read',
		description: 'Query invalid phone numbers.',
	},
	'sms.removeInvalidPhoneNumbers': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove invalid phone numbers.',
	},
	'subscription.getStatus': {
		riskLevel: 'read',
		description: "List user's subscription group status.",
	},
	'subscription.getUserStatus': {
		riskLevel: 'read',
		description: "List user's subscription groups.",
	},
	'subscription.updateStatus': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Update user's subscription group status.",
	},
	'subscription.updateStatusByIdentifier': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Update user's subscription group status (V2).",
	},
	'templates.createEmail': {
		riskLevel: 'write',
		description: 'Create email template.',
	},
	'templates.getEmail': {
		riskLevel: 'read',
		description: 'See email template information.',
	},
	'templates.getEmailTranslation': {
		riskLevel: 'read',
		description:
			'View a specific translation and locale for email template endpoint.',
	},
	'templates.getEmailTranslationsSource': {
		riskLevel: 'read',
		description: 'View the source translations for an email template.',
	},
	'templates.getWebhookTranslationSource': {
		riskLevel: 'read',
		description: 'View source translations for a webhook template.',
	},
	'templates.listEmail': {
		riskLevel: 'read',
		description: 'List available email templates.',
	},
	'templates.listEmailTranslations': {
		riskLevel: 'read',
		description: 'View all translations and locales for an email template.',
	},
	'templates.listWebhookTranslations': {
		riskLevel: 'read',
		description: 'View translations for a webhook template.',
	},
	'templates.replaceEmailTranslations': {
		riskLevel: 'write',
		description: 'Update translations for an email template.',
	},
	'templates.replaceWebhookTranslations': {
		riskLevel: 'write',
		description: 'Update translations for a webhook template.',
	},
	'templates.updateEmail': {
		riskLevel: 'write',
		description: 'Update existing email templates.',
	},
	'transactional.send': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Send transactional emails using API-triggered delivery.',
	},
	'users.cancelSegmentExport': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Cancel exports by segment.',
	},
	'users.createAliases': {
		riskLevel: 'write',
		description: 'Create new user alias.',
	},
	'users.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete users in Braze.',
	},
	'users.exportGlobalControlGroup': {
		riskLevel: 'read',
		description: 'Export user profile by Global Control Group.',
	},
	'users.exportIds': {
		riskLevel: 'read',
		description: 'Export user profile by identifier.',
	},
	'users.exportSegment': {
		riskLevel: 'read',
		description: 'Export user profile by segment.',
	},
	'users.identify': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'## Case sensitivity The `alias_name` field is case-sensitive.',
	},
	'users.merge': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Merge users in Braze.',
	},
	'users.removeExternalIds': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove external ID in Braze.',
	},
	'users.renameExternalIds': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'## How renaming works When you call this endpoint, it assigns a new primary `external_id` to a user profile while simultaneously converting the previous primary `external_id` into a deprecated external ID.',
	},
	'users.track': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create and update users.',
	},
	'users.trackMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create and update users (bulk).',
	},
	'users.trackSync': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create and update users (synchronous).',
	},
	'users.updateAliases': {
		riskLevel: 'write',
		description: 'Update user alias in Braze.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof brazeEndpointsNested>;
